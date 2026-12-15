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
| `NEXT_PUBLIC_API_URL` | URL of the email backend that receives `POST /send-email` from the contact form (was `REACT_APP_PRODUCTION_URL`). Defaults to `http://localhost:5005`. |
| `NEXT_PUBLIC_SITE_URL` | Public site URL, used to build absolute social-preview image URLs. |

## Project structure

```
src/
├── app/                  # Routes: /, /about, /projects, /projects/[slug], /contact
├── components/           # Layout, UI, project and contact components
├── data/
│   ├── projects.ts       # Project content: copy, features, links, cover & demo video
│   ├── tech.ts           # Tech logos and the About-page stack
│   └── site.ts           # Name, contact details, nav links
└── lib/                  # Theme script, button styles, API client
public/
├── projects/<slug>/      # cover.jpg + demo.mp4 for each project
└── tech/                 # Technology logos
```

## Adding or updating a project

1. Add an entry to `src/data/projects.ts`.
2. Put a `cover.jpg` (16:9, ~1280×720) in `public/projects/<slug>/`.
3. Optionally add a short muted screen recording as `demo.mp4` and set `media.video`. Cards play it on hover (or on scroll on touch devices); the project page shows it with controls. To keep files small:

   ```bash
   ffmpeg -i recording.mov -an -c:v libx264 -crf 27 -preset slow -pix_fmt yuv420p -movflags +faststart -vf scale=1280:-2 demo.mp4
   ```
