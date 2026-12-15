import { CONTENT_API_URL } from "@/lib/content";

// Always ask the API, so a resume replaced in the dashboard is served right away.
export const dynamic = "force-dynamic";

/**
 * Serves the resume uploaded in the dashboard. If none was uploaded or the API
 * is unreachable, sends visitors to the copy bundled with the site.
 */
export async function GET() {
  try {
    const res = await fetch(`${CONTENT_API_URL}/api/resume`, { cache: "no-store" });
    if (res.ok && res.body) {
      return new Response(res.body, {
        headers: {
          "Content-Type": "application/pdf",
          "Content-Disposition": 'attachment; filename="Tom_Rossner.pdf"',
          "Cache-Control": "no-cache",
        },
      });
    }
  } catch {
    // Fall through to the bundled copy.
  }
  return new Response(null, { status: 307, headers: { Location: "/Tom_Rossner.pdf" } });
}
