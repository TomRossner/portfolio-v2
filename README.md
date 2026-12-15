# Tom Rossner — Portfolio

Personal portfolio built with **Next.js (App Router)**, **TypeScript** and **Tailwind CSS v4**. Every page is statically pre-rendered.

## Getting started

```bash
npm install
npm run dev     # http://localhost:3000
npm run build   # production build
npm start       # serve the production build
npm run lint    # type-check
```

## Environment variables

Copy `.env.example` to `.env.local`:

| Variable | Purpose |
| --- | --- |
| `CONTENT_API_URL` | Content API from [portfolio-panel](https://github.com/TomRossner/portfolio-panel) (server-side only). Defaults to `http://127.0.0.1:5006`. |
| `NEXT_PUBLIC_API_URL` | URL of the email backend that receives `POST /send-email` from the contact form (was `REACT_APP_PRODUCTION_URL`). Defaults to `http://localhost:5005`. |
| `NEXT_PUBLIC_SITE_URL` | Public site URL, used to build absolute social-preview image URLs. |

## Project structure

```
src/
├── app/                  # Routes: /, /about, /projects, /projects/[slug], /contact
├── components/           # Layout, UI, project and contact components
├── data/
│   ├── projects.ts       # Per-project features, covers & demo videos; fallback projects
│   ├── about.ts          # Fallback About text
│   ├── tech.ts           # Built-in tech logos (fallback stack)
│   └── site.ts           # Name, contact details, nav links
└── lib/                  # Content API client, theme script, styles, email API client
public/
├── projects/<slug>/      # cover.jpg + demo.mp4 for each project
└── tech/                 # Technology logos
```

## Content

Projects, the About text, the tech stack and the resume are edited in the admin dashboard
(**admin.tomrossner.dev**, repo `TomRossner/portfolio-panel`) and read from its content API:

- Pages are regenerated at most every **60 seconds**, so edits show up within a minute, with no rebuild.
- If the API is down, the live site keeps serving the last good version of each page.
- If it can't be reached while building (or in local development), the built-in content in `src/data/` is used.
- `/uploads/*` (logos), `/api/public/*` and `/api/resume` are proxied to the API by `next.config.ts`; `/resume`
  downloads the latest resume and falls back to `public/Tom_Rossner.pdf`.

For local development, run the API from portfolio-panel (`cd api && npm run dev`, port 5006) next to `npm run dev`.

### Project pages: features, covers and demo videos

The API has no fields for these, so they're in `projectDetails` in `src/data/projects.ts`, keyed by the project's
slug (its name lower-cased, spaces as dashes: "KtivApp" → `ktivapp`). A project added in the dashboard without an
entry there is shown with a typographic cover and its dashboard description. To give it the full treatment:

1. Add an entry to `projectDetails` (description paragraphs, platform, type, highlights, features, media).
2. Put a `cover.jpg` (16:9, ~1280×720) in `public/projects/<slug>/`.
3. Optionally add a short muted screen recording as `demo.mp4` and set `media.video`. Cards play it on hover (or on scroll on touch devices); the project page shows it with controls. To keep files small:

   ```bash
   ffmpeg -i recording.mov -an -c:v libx264 -crf 27 -preset slow -pix_fmt yuv420p -movflags +faststart -vf scale=1280:-2 demo.mp4
   ```
