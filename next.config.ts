import type { NextConfig } from "next";

/** The content API (TomRossner/portfolio-panel) on the same server. */
const CONTENT_API_URL = (process.env.CONTENT_API_URL ?? "http://127.0.0.1:5006").replace(/\/$/, "");

const nextConfig: NextConfig = {
  images: {
    formats: ["image/avif", "image/webp"],
  },
  // Logos uploaded in the dashboard (/uploads/...) and the public API are served
  // through this site, so they work on the same domain without extra nginx rules.
  async rewrites() {
    return [
      { source: "/uploads/:path*", destination: `${CONTENT_API_URL}/uploads/:path*` },
      { source: "/api/public/:path*", destination: `${CONTENT_API_URL}/api/public/:path*` },
      { source: "/api/resume", destination: `${CONTENT_API_URL}/api/resume` },
    ];
  },
};

export default nextConfig;
