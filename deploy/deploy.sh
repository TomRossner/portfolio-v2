#!/usr/bin/env bash
# Deploys (or updates) the portfolio on an Ubuntu/Debian server that may already
# host other sites. Run as root:
#
#   curl -fsSL https://raw.githubusercontent.com/TomRossner/portfolio-v2/main/deploy/deploy.sh \
#     | bash -s -- tomrossner.dev
#
# Options (after the domain):
#   --replace     an nginx site already serves this domain: disable it (backed up) and use this one
#   --no-www      don't also serve www.<domain>
#   --port N      local port for the app (default 3100)
#   --rollback    undo the last nginx switch: re-enable the configs it replaced and stop the app
#
# What it does, without touching other apps:
#   - installs a private Node.js 22 in /opt/node-22 (the system Node, if any, is left alone)
#   - clones/updates the repo in /opt/portfolio-v2 and builds it as the `portfolio` user
#   - runs it as the systemd service `portfolio-v2` on 127.0.0.1:<port>
#   - adds an nginx site for the domain and gets a Let's Encrypt certificate with certbot
#
# Settings live in /etc/portfolio-v2.env (mode 640), e.g.
#   CONTENT_API_URL=http://127.0.0.1:5006       content API from TomRossner/portfolio-panel
#   NEXT_PUBLIC_API_URL=https://api.example.com  email backend for the contact form
#   NEXT_PUBLIC_SITE_URL=https://tomrossner.dev
# Projects, the About text, tech stack and resume are read from the content API at
# runtime (refreshed every minute), and /api/public, /api/resume and /uploads are
# proxied to it by the app itself, so nginx needs no extra rules for them.
# Re-run the same command to deploy the latest `main`.
set -euo pipefail

REPO="https://github.com/TomRossner/portfolio-v2.git"
BRANCH="main"
APP="portfolio-v2"
APP_DIR="/opt/$APP"
APP_USER="portfolio"
NODE_VERSION="22"
NODE_DIR="/opt/node-$NODE_VERSION"
ENV_FILE="/etc/$APP.env"
PORT=3100
REPLACE=0
WWW=1
ROLLBACK=0

log() { printf '\n\033[1;32m==> %s\033[0m\n' "$*"; }
warn() { printf '\033[1;33m!! %s\033[0m\n' "$*"; }
die() { printf '\033[1;31mxx %s\033[0m\n' "$*" >&2; exit 1; }

DOMAIN="${1:-}"
[[ -n "$DOMAIN" && "$DOMAIN" != --* ]] || die "Usage: deploy.sh <domain> [--replace] [--no-www] [--port N]"
shift
while [[ $# -gt 0 ]]; do
  case "$1" in
    --replace) REPLACE=1 ;;
    --no-www) WWW=0 ;;
    --port) PORT="${2:?--port needs a value}"; shift ;;
    --rollback) ROLLBACK=1 ;;
    *) die "Unknown option: $1" ;;
  esac
  shift
done

[[ $EUID -eq 0 ]] || die "Run as root (or with sudo)."

if [[ $ROLLBACK -eq 1 ]]; then
  BACKUP_DIR=$(find /root -maxdepth 1 -type d -name 'nginx-backup-*' | sort | tail -1)
  [[ -n "$BACKUP_DIR" ]] || die "No backup found in /root/nginx-backup-*."
  log "Restoring nginx from $BACKUP_DIR"
  rm -f "/etc/nginx/sites-enabled/$APP"
  for f in /etc/nginx/sites-enabled/*.disabled-by-"$APP" /etc/nginx/conf.d/*.disabled-by-"$APP"; do
    [[ -e "$f" ]] && mv "$f" "${f%.disabled-by-$APP}"
  done
  if [[ -f "$BACKUP_DIR/links" ]]; then
    while IFS=$'\t' read -r link target; do ln -sfn "$target" "$link"; done < "$BACKUP_DIR/links"
  fi
  nginx -t || die "nginx config test failed after restoring; check $BACKUP_DIR."
  systemctl reload nginx
  systemctl disable --now "$APP" 2>/dev/null || true
  log "Rolled back: nginx serves the previous site again, and the $APP service is stopped."
  exit 0
fi
command -v apt-get >/dev/null || die "This script expects Ubuntu or Debian."

SERVER_NAMES="$DOMAIN"
[[ $WWW -eq 1 ]] && SERVER_NAMES="$DOMAIN www.$DOMAIN"

# ---------------------------------------------------------------- packages
log "Checking base packages (git, curl, xz-utils)"
missing=()
for pkg in git curl xz-utils ca-certificates; do
  dpkg -s "$pkg" >/dev/null 2>&1 || missing+=("$pkg")
done
if [[ ${#missing[@]} -gt 0 ]]; then
  apt-get update -qq
  apt-get install -y -qq "${missing[@]}"
fi

# ---------------------------------------------------------------- node
if [[ ! -x "$NODE_DIR/bin/node" ]]; then
  log "Installing a private Node.js $NODE_VERSION in $NODE_DIR"
  case "$(uname -m)" in
    x86_64) arch=x64 ;;
    aarch64) arch=arm64 ;;
    *) die "Unsupported CPU: $(uname -m)" ;;
  esac
  tarball=$(curl -fsSL "https://nodejs.org/dist/latest-v$NODE_VERSION.x/SHASUMS256.txt" \
    | awk -v a="linux-$arch.tar.xz" '$2 ~ a"$" {print $2}')
  [[ -n "$tarball" ]] || die "Could not find the Node.js $NODE_VERSION download."
  tmp=$(mktemp -d)
  curl -fsSL "https://nodejs.org/dist/latest-v$NODE_VERSION.x/$tarball" -o "$tmp/$tarball"
  curl -fsSL "https://nodejs.org/dist/latest-v$NODE_VERSION.x/SHASUMS256.txt" \
    | grep " $tarball\$" | (cd "$tmp" && sha256sum -c -) >/dev/null || die "Node.js checksum mismatch."
  mkdir -p "$NODE_DIR"
  tar -xJf "$tmp/$tarball" -C "$NODE_DIR" --strip-components=1
  rm -rf "$tmp"
fi
export PATH="$NODE_DIR/bin:$PATH"
log "Using Node $(node -v), npm $(npm -v)"

# ---------------------------------------------------------------- user & code
if ! id "$APP_USER" >/dev/null 2>&1; then
  log "Creating system user $APP_USER"
  useradd --system --home "$APP_DIR" --shell /usr/sbin/nologin "$APP_USER"
fi

if [[ -d "$APP_DIR/.git" ]]; then
  log "Updating $APP_DIR to the latest $BRANCH"
  runuser -u "$APP_USER" -- git -C "$APP_DIR" fetch --depth 1 origin "$BRANCH"
  runuser -u "$APP_USER" -- git -C "$APP_DIR" reset --hard "origin/$BRANCH"
else
  log "Cloning $REPO into $APP_DIR"
  [[ -e "$APP_DIR" && -n "$(ls -A "$APP_DIR" 2>/dev/null)" ]] && die "$APP_DIR exists and is not this app's checkout."
  mkdir -p "$APP_DIR"
  chown "$APP_USER:$APP_USER" "$APP_DIR"
  runuser -u "$APP_USER" -- git clone --depth 1 --branch "$BRANCH" "$REPO" "$APP_DIR"
fi

if [[ ! -f "$ENV_FILE" ]]; then
  log "Creating $ENV_FILE (edit it, then re-run to rebuild)"
  cat > "$ENV_FILE" <<EOF
# Settings for $APP. Re-run deploy.sh after changing them.
# Content API (portfolio-panel) that serves projects, About text, tech stack and resume:
CONTENT_API_URL=http://127.0.0.1:5006
# Email backend that receives POST /send-email from the contact form:
#NEXT_PUBLIC_API_URL=https://api.example.com
NEXT_PUBLIC_SITE_URL=https://$DOMAIN
EOF
fi
chown root:"$APP_USER" "$ENV_FILE"
chmod 640 "$ENV_FILE"
content_api=$(grep -E '^CONTENT_API_URL=' "$ENV_FILE" | tail -1 | cut -d= -f2-)
content_api=${content_api:-http://127.0.0.1:5006}
if curl -fsS -o /dev/null "$content_api/api/public/projects"; then
  log "Content API reachable at $content_api"
else
  warn "Content API not reachable at $content_api: the site will use its built-in content until it is."
fi
grep -q '^NEXT_PUBLIC_API_URL=' "$ENV_FILE" || warn "NEXT_PUBLIC_API_URL is not set in $ENV_FILE: the contact form will not send email."

# ---------------------------------------------------------------- build
log "Installing dependencies and building"
build_env=(env "PATH=$PATH" "HOME=$APP_DIR" "NEXT_TELEMETRY_DISABLED=1")
while IFS= read -r line; do
  [[ "$line" =~ ^[A-Z_][A-Z0-9_]*= ]] && build_env+=("$line")
done < "$ENV_FILE"
cd "$APP_DIR"
runuser -u "$APP_USER" -- "${build_env[@]}" npm ci --no-audit --no-fund
runuser -u "$APP_USER" -- "${build_env[@]}" npm run build

# ---------------------------------------------------------------- service
if ss -ltnH "sport = :$PORT" | grep -q . && ! systemctl is-active --quiet "$APP"; then
  die "Port $PORT is already used by another program. Re-run with --port <free port>."
fi

log "Installing systemd service $APP on 127.0.0.1:$PORT"
cat > "/etc/systemd/system/$APP.service" <<EOF
[Unit]
Description=Tom Rossner portfolio (Next.js)
After=network.target

[Service]
Type=simple
User=$APP_USER
WorkingDirectory=$APP_DIR
EnvironmentFile=$ENV_FILE
Environment=NODE_ENV=production NEXT_TELEMETRY_DISABLED=1
ExecStart=$NODE_DIR/bin/node $APP_DIR/node_modules/next/dist/bin/next start -H 127.0.0.1 -p $PORT
Restart=always
RestartSec=3
NoNewPrivileges=true
ProtectSystem=full
PrivateTmp=true

[Install]
WantedBy=multi-user.target
EOF
systemctl daemon-reload
systemctl enable --quiet "$APP"
systemctl restart "$APP"

for _ in $(seq 1 30); do
  curl -fsS -o /dev/null "http://127.0.0.1:$PORT/" && break
  sleep 1
done
curl -fsS -o /dev/null "http://127.0.0.1:$PORT/" || { journalctl -u "$APP" -n 40 --no-pager; die "The app did not start."; }
log "App is up on 127.0.0.1:$PORT"

# ---------------------------------------------------------------- nginx
if ! command -v nginx >/dev/null; then
  if ss -ltnH 'sport = :80' | grep -q .; then
    warn "Something other than nginx already listens on port 80:"
    ss -ltnpH 'sport = :80' || true
    warn "Point that reverse proxy at http://127.0.0.1:$PORT for $SERVER_NAMES. Stopping here."
    exit 0
  fi
  log "Installing nginx"
  apt-get update -qq
  apt-get install -y -qq nginx
fi

SITE="/etc/nginx/sites-available/$APP"
BACKUP_DIR="/root/nginx-backup-$(date +%Y%m%d-%H%M%S)"

# Other enabled configs that already claim this domain.
conflicts=()
for name in $SERVER_NAMES; do
  while IFS= read -r f; do
    [[ "$(readlink -f "$f")" == "$(readlink -f "$SITE")" ]] && continue
    conflicts+=("$f")
  done < <(grep -lsE "server_name[^;]*[[:space:]]$name([[:space:]]|;)" /etc/nginx/sites-enabled/* /etc/nginx/conf.d/*.conf 2>/dev/null || true)
done
mapfile -t conflicts < <(printf '%s\n' "${conflicts[@]}" | sort -u | sed '/^$/d')

if [[ ${#conflicts[@]} -gt 0 ]]; then
  warn "These nginx configs already serve $SERVER_NAMES:"
  printf '   %s\n' "${conflicts[@]}"
  if [[ $REPLACE -ne 1 ]]; then
    warn "The app is running on 127.0.0.1:$PORT but nginx was not changed."
    warn "Re-run with --replace to disable those configs (they are backed up) and serve the portfolio instead."
    exit 0
  fi
  # Only replace files that serve nothing but this domain: a file that also serves,
  # say, admin.$DOMAIN must be edited by hand, or that other site would go down.
  ours=(-e "_")
  for n in $SERVER_NAMES; do ours+=(-e "$n"); done
  for f in "${conflicts[@]}"; do
    others=$(grep -hoE 'server_name[^;]*' "$f" | sed 's/server_name//' | tr -s ' \t' '\n' | sed '/^$/d' | sort -u \
      | grep -vxF "${ours[@]}" || true)
    if [[ -n "$others" ]]; then
      die "$f also serves: $(echo "$others" | tr '\n' ' ')- not replacing it. Move the $DOMAIN server blocks out of it, then re-run."
    fi
  done
  log "Routes in the configs being replaced (the app itself serves /, /api/public, /api/resume and /uploads):"
  grep -hE '^\s*location' "${conflicts[@]}" | sed 's/^\s*/   /' | sort -u || true
fi

log "Writing nginx site $SITE"
mkdir -p "$BACKUP_DIR"
[[ -f "$SITE" ]] && cp -a "$SITE" "$BACKUP_DIR/"
: > "$BACKUP_DIR/links"
for f in "${conflicts[@]}"; do
  cp -aL "$f" "$BACKUP_DIR/"
  if [[ -L "$f" ]]; then
    # Remember where the link pointed so a rollback recreates it exactly.
    printf '%s\t%s\n' "$f" "$(readlink "$f")" >> "$BACKUP_DIR/links"
    rm "$f"
  else
    mv "$f" "$f.disabled-by-$APP"
  fi
done

proxy_block() {
  cat <<EOF
    client_max_body_size 5m;

    location / {
        proxy_pass http://127.0.0.1:$PORT;
        proxy_http_version 1.1;
        proxy_set_header Host \$host;
        proxy_set_header X-Real-IP \$remote_addr;
        proxy_set_header X-Forwarded-For \$proxy_add_x_forwarded_for;
        proxy_set_header X-Forwarded-Proto \$scheme;
        proxy_set_header Upgrade \$http_upgrade;
        proxy_set_header Connection "upgrade";
    }
EOF
}

# Reuse an existing Let's Encrypt certificate when it covers every name and isn't
# about to expire, so the site stays on HTTPS throughout the switch. Otherwise
# serve HTTP first and let certbot add HTTPS below.
CERT_DIR="/etc/letsencrypt/live/$DOMAIN"
HAVE_CERT=0
if [[ -f "$CERT_DIR/fullchain.pem" && -f "$CERT_DIR/privkey.pem" ]]; then
  sans=$(openssl x509 -in "$CERT_DIR/fullchain.pem" -noout -ext subjectAltName 2>/dev/null || true)
  HAVE_CERT=1
  for name in $SERVER_NAMES; do
    grep -qE "DNS:${name//./\\.}(,|$)" <<<"$sans" || HAVE_CERT=0
  done
  openssl x509 -in "$CERT_DIR/fullchain.pem" -noout -checkend 86400 >/dev/null || HAVE_CERT=0
fi

if [[ $HAVE_CERT -eq 1 ]]; then
  log "Reusing the existing certificate in $CERT_DIR"
  {
    cat <<EOF
server {
    listen 80;
    listen [::]:80;
    server_name $SERVER_NAMES;
    return 301 https://\$host\$request_uri;
}

server {
    listen 443 ssl;
    listen [::]:443 ssl;
    server_name $SERVER_NAMES;

    ssl_certificate $CERT_DIR/fullchain.pem;
    ssl_certificate_key $CERT_DIR/privkey.pem;
EOF
    [[ -f /etc/letsencrypt/options-ssl-nginx.conf ]] && echo "    include /etc/letsencrypt/options-ssl-nginx.conf;"
    [[ -f /etc/letsencrypt/ssl-dhparams.pem ]] && echo "    ssl_dhparam /etc/letsencrypt/ssl-dhparams.pem;"
    echo
    proxy_block
    echo "}"
  } > "$SITE"
else
  {
    cat <<EOF
server {
    listen 80;
    listen [::]:80;
    server_name $SERVER_NAMES;

EOF
    proxy_block
    echo "}"
  } > "$SITE"
fi
ln -sf "$SITE" "/etc/nginx/sites-enabled/$APP"

restore_nginx() {
  warn "nginx rejected the new config; restoring the previous state from $BACKUP_DIR"
  rm -f "/etc/nginx/sites-enabled/$APP"
  if [[ -f "$BACKUP_DIR/$APP" ]]; then cp -a "$BACKUP_DIR/$APP" "$SITE"; else rm -f "$SITE"; fi
  for f in "${conflicts[@]}"; do
    if [[ -e "$f.disabled-by-$APP" ]]; then mv "$f.disabled-by-$APP" "$f"; fi
  done
  while IFS=$'\t' read -r link target; do
    ln -sfn "$target" "$link"
  done < "$BACKUP_DIR/links"
  nginx -t && systemctl reload nginx
}
if ! nginx -t 2>/tmp/$APP-nginx-test.log; then
  cat /tmp/$APP-nginx-test.log >&2
  restore_nginx
  die "nginx config test failed; nothing was changed."
fi
systemctl reload nginx
log "nginx now serves $SERVER_NAMES (backups in $BACKUP_DIR)"

# ---------------------------------------------------------------- https
if [[ $HAVE_CERT -eq 1 ]]; then
  log "Done: https://$DOMAIN (certbot's renewal timer keeps renewing the certificate)"
  exit 0
fi
if ! command -v certbot >/dev/null; then
  log "Installing certbot"
  apt-get install -y -qq certbot python3-certbot-nginx
fi
cert_args=(--nginx --non-interactive --agree-tos --redirect --keep-until-expiring)
for name in $SERVER_NAMES; do cert_args+=(-d "$name"); done
if [[ -d /etc/letsencrypt/accounts ]] && [[ -n "$(ls -A /etc/letsencrypt/accounts 2>/dev/null)" ]]; then
  :
else
  cert_args+=(--register-unsafely-without-email)
fi
log "Requesting a Let's Encrypt certificate for $SERVER_NAMES"
if certbot "${cert_args[@]}"; then
  log "Done: https://$DOMAIN"
else
  warn "certbot failed (does $SERVER_NAMES resolve to this server, and is port 80 open?)."
  warn "The site is served over http://$DOMAIN; re-run this script once DNS and port 80 are right."
fi
