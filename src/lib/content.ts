import { FALLBACK_ABOUT } from "@/data/about";
import {
  fallbackProjects,
  projectDetails,
  type FeatureGroup,
  type ProjectDetails,
  type ProjectMedia,
} from "@/data/projects";
import { isMonoLogo, STACK, TECH, type Tech } from "@/data/tech";

/*
 * Server-side access to the content API (TomRossner/portfolio-panel), which
 * serves what's edited in the admin dashboard. Pages using it are regenerated
 * at most every REVALIDATE seconds, so dashboard edits show up within a minute
 * without rebuilding the site.
 */

/** Where the Next.js server reaches the content API. */
export const CONTENT_API_URL = (process.env.CONTENT_API_URL ?? "http://127.0.0.1:5006").replace(/\/$/, "");

export const REVALIDATE = 60;

type ApiTechnology = { id?: string; name: string; logo: string };

type ApiProject = {
  id: string;
  name: string;
  shortDesc: string;
  description: string;
  repoLink: string;
  webPage?: string;
  technologies: ApiTechnology[];
  // Project page details, edited in the dashboard. Content APIs older than these
  // fields don't send them; the built-in `projectDetails` are used then.
  overview?: string[];
  platform?: string;
  type?: string;
  highlights?: string[];
  features?: FeatureGroup[];
  cover?: string;
  video?: string;
};

export type Project = {
  slug: string;
  name: string;
  tagline: string;
  summary: string;
  /** Paragraphs for the project page. */
  description: string[];
  platform?: string;
  type?: string;
  highlights: string[];
  features: FeatureGroup[];
  tech: Tech[];
  links: { repo: string; live?: string; download?: string };
  media?: ProjectMedia;
};

/** A paragraph as text segments; `bold` segments were wrapped in **…**. */
export type Paragraph = { text: string; bold: boolean }[];

async function getJSON<T>(path: string): Promise<T> {
  const res = await fetch(`${CONTENT_API_URL}${path}`, { next: { revalidate: REVALIDATE } });
  if (!res.ok) throw new Error(`Content API ${path} answered ${res.status}`);
  return (await res.json()) as T;
}

/**
 * Loads from the API. If it can't be reached:
 * - while building, or in development: uses the built-in content, so the site
 *   still builds and runs without the API;
 * - while the live site regenerates a page: rethrows, so Next.js keeps serving
 *   the last good version of the page instead of replacing it.
 */
async function load<T>(what: string, fromApi: () => Promise<T>, fallback: () => T): Promise<T> {
  try {
    return await fromApi();
  } catch (err) {
    const building = process.env.NEXT_PHASE === "phase-production-build";
    if (building || process.env.NODE_ENV !== "production") {
      console.warn(`[content] ${what}: content API unavailable (${(err as Error).message}); using built-in content.`);
      return fallback();
    }
    throw err;
  }
}

export const slugify = (name: string) =>
  name
    .trim()
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "");

const toTech = ({ name, logo }: ApiTechnology): Tech => ({ name, logo, mono: isMonoLogo(name) });

/** The project page details from the API, or the built-in ones when it sends none. */
function detailsOf(p: Omit<ApiProject, "id">, slug: string): ProjectDetails {
  if (!Array.isArray(p.highlights)) return projectDetails[slug] ?? {};
  return {
    description: p.overview?.length ? p.overview : undefined,
    platform: p.platform,
    type: p.type,
    highlights: p.highlights,
    features: p.features,
    media: p.cover || p.video ? { cover: p.cover, video: p.video } : undefined,
  };
}

/** Turns an API project (or a built-in fallback one) into what the pages render. */
function toProject(p: Omit<ApiProject, "id">): Project {
  const slug = slugify(p.name);
  const details = detailsOf(p, slug);
  // A GitHub releases page is a download link; anything else is a live app.
  const isDownload = !!p.webPage && /\/releases(\/|$)/.test(p.webPage);

  return {
    slug,
    name: p.name,
    tagline: p.shortDesc,
    summary: p.description,
    description: details.description ?? [p.description],
    platform: details.platform,
    type: details.type,
    highlights: details.highlights ?? [],
    features: details.features ?? [],
    tech: p.technologies.map(toTech),
    links: {
      repo: p.repoLink,
      live: isDownload ? undefined : p.webPage,
      download: isDownload ? p.webPage : undefined,
    },
    media: details.media,
  };
}

const fallbackProjectList = () =>
  fallbackProjects.map((p) => toProject({ ...p, technologies: p.technologies.map((key) => TECH[key]) }));

export async function getProjects(): Promise<Project[]> {
  return load(
    "projects",
    async () => (await getJSON<ApiProject[]>("/api/public/projects")).map(toProject),
    fallbackProjectList,
  );
}

export async function getProject(slug: string): Promise<Project | undefined> {
  return (await getProjects()).find((p) => p.slug === slug);
}

/** Technologies shown on the About page, in dashboard order. */
export async function getStack(): Promise<Tech[]> {
  return load(
    "technologies",
    async () => (await getJSON<ApiTechnology[]>("/api/public/technologies")).map(toTech),
    () => STACK.map((key) => TECH[key]),
  );
}

export const parseAbout = (text: string): Paragraph[] =>
  text
    .split(/\n\s*\n/)
    .map((p) => p.trim())
    .filter(Boolean)
    .map((p) => p.split("**").map((part, i) => ({ text: part, bold: i % 2 === 1 })));

export async function getAbout(): Promise<Paragraph[]> {
  return load(
    "about",
    async () => parseAbout((await getJSON<{ text: string }>("/api/public/about")).text),
    () => parseAbout(FALLBACK_ABOUT),
  );
}
