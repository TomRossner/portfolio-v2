import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { IoArrowBack, IoArrowForward, IoCheckmark } from "react-icons/io5";
import { ProjectLinks } from "@/components/projects/ProjectLinks";
import { ProjectMedia } from "@/components/projects/ProjectMedia";
import { TechBadge } from "@/components/ui/TechBadge";
import { getProject, projects } from "@/data/projects";
import { TECH } from "@/data/tech";

type Params = { params: Promise<{ slug: string }> };

export const dynamicParams = false;

export function generateStaticParams() {
  return projects.map(({ slug }) => ({ slug }));
}

export async function generateMetadata({ params }: Params): Promise<Metadata> {
  const project = getProject((await params).slug);
  if (!project) return {};
  return {
    title: project.name,
    description: project.summary,
    openGraph: { images: [project.media.cover] },
  };
}

export default async function ProjectPage({ params }: Params) {
  const { slug } = await params;
  const project = getProject(slug);
  if (!project) notFound();

  const index = projects.indexOf(project);
  const next = projects[(index + 1) % projects.length];

  return (
    <article className="mx-auto w-full max-w-6xl px-6 py-8 sm:px-10 lg:py-12">
      <Link
        href="/projects"
        className="inline-flex items-center gap-2 text-sm font-semibold tracking-wide text-neutral-500 uppercase hover:text-neutral-900 dark:hover:text-white"
      >
        <IoArrowBack /> All projects
      </Link>

      <header className="mt-6 flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
        <div className="relative isolate">
          <span
            aria-hidden
            className="pointer-events-none absolute -top-[0.45em] -left-1 -z-10 font-bold whitespace-nowrap text-black/5 uppercase select-none text-[clamp(3.5rem,12vw,7rem)] leading-none dark:text-white/5"
          >
            {project.name}
          </span>
          <h1 className="font-display text-[clamp(2.25rem,6vw,3.5rem)] leading-tight font-bold">{project.name}</h1>
          <p className="mt-1 text-lg text-neutral-600 dark:text-neutral-400">{project.tagline}</p>
          <div className="mt-3 flex flex-wrap gap-2 text-xs font-semibold">
            <span className="rounded-full bg-neutral-900 px-3 py-1 text-white dark:bg-white dark:text-neutral-900">
              {project.type}
            </span>
            <span className="rounded-full border border-neutral-300 px-3 py-1 dark:border-neutral-700">
              {project.platform}
            </span>
          </div>
        </div>
        <ProjectLinks project={project} />
      </header>

      <div className="mt-8 border-2 border-neutral-900 shadow-[8px_8px_0_0_rgb(0_0_0)] dark:border-white dark:shadow-[8px_8px_0_0_rgb(255_255_255/0.9)]">
        <ProjectMedia project={project} variant="showcase" priority sizes="(min-width: 1152px) 1100px, 100vw" />
      </div>
      {project.media.video && (
        <p className="mt-4 text-center text-sm text-neutral-500">A short walkthrough of {project.name}&apos;s key features.</p>
      )}

      <div className="mt-12 grid gap-12 lg:grid-cols-[minmax(0,1fr)_18rem]">
        <div>
          <h2 className="text-sm font-bold tracking-widest text-neutral-500 uppercase">Overview</h2>
          <div className="mt-3 space-y-4 text-lg leading-relaxed text-neutral-700 dark:text-neutral-300">
            {project.description.map((p) => (
              <p key={p.slice(0, 32)}>{p}</p>
            ))}
          </div>

          <h2 className="mt-12 text-sm font-bold tracking-widest text-neutral-500 uppercase">Key features</h2>
          <div className="mt-4 grid gap-4 sm:grid-cols-2">
            {project.features.map((group) => (
              <section
                key={group.title}
                className="border border-neutral-200 bg-neutral-50 p-5 dark:border-neutral-800 dark:bg-neutral-900"
              >
                <h3 className="font-display text-lg font-bold">{group.title}</h3>
                <ul className="mt-3 space-y-2 text-neutral-700 dark:text-neutral-300">
                  {group.items.map((item) => (
                    <li key={item} className="flex items-start gap-2">
                      <IoCheckmark className="mt-1 shrink-0 text-neutral-900 dark:text-white" />
                      {item}
                    </li>
                  ))}
                </ul>
              </section>
            ))}
          </div>
        </div>

        <aside className="lg:sticky lg:top-28 lg:self-start">
          <h2 className="text-sm font-bold tracking-widest text-neutral-500 uppercase">Built with</h2>
          <ul className="mt-4 flex flex-wrap gap-2">
            {project.tech.map((key) => (
              <li key={key}>
                <TechBadge tech={TECH[key]} />
              </li>
            ))}
          </ul>
        </aside>
      </div>

      {next.slug !== project.slug && (
        <Link
          href={`/projects/${next.slug}`}
          className="group mt-16 flex items-center justify-between border-t-2 border-neutral-900 pt-6 dark:border-white"
        >
          <span>
            <span className="block text-sm font-semibold tracking-widest text-neutral-500 uppercase">Next project</span>
            <span className="font-display text-2xl font-bold sm:text-3xl">{next.name}</span>
          </span>
          <IoArrowForward className="text-3xl transition-transform group-hover:translate-x-2" />
        </Link>
      )}
    </article>
  );
}
