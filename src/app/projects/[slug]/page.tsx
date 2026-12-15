import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { IoArrowBack, IoArrowForward, IoCheckmark } from "react-icons/io5";
import { ProjectLinks } from "@/components/projects/ProjectLinks";
import { ProjectMedia } from "@/components/projects/ProjectMedia";
import { TechBadge } from "@/components/ui/TechBadge";
import { getProject, getProjects } from "@/lib/content";

type Params = { params: Promise<{ slug: string }> };

// Projects added in the dashboard after the build are rendered on first visit.
export const dynamicParams = true;
export const revalidate = 60;

export async function generateStaticParams() {
  return (await getProjects()).map(({ slug }) => ({ slug }));
}

export async function generateMetadata({ params }: Params): Promise<Metadata> {
  const project = await getProject((await params).slug);
  if (!project) return {};
  return {
    title: project.name,
    description: project.summary,
    openGraph: project.media?.cover ? { images: [project.media.cover] } : undefined,
  };
}

export default async function ProjectPage({ params }: Params) {
  const { slug } = await params;
  const projects = await getProjects();
  const project = projects.find((p) => p.slug === slug);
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
          {(project.type || project.platform) && (
            <div className="mt-3 flex flex-wrap gap-2 text-xs font-semibold">
              {project.type && (
                <span className="rounded-full bg-neutral-900 px-3 py-1 text-white dark:bg-white dark:text-neutral-900">
                  {project.type}
                </span>
              )}
              {project.platform && (
                <span className="rounded-full border border-neutral-300 px-3 py-1 dark:border-neutral-700">
                  {project.platform}
                </span>
              )}
            </div>
          )}
        </div>
        <ProjectLinks project={project} />
      </header>

      <div className="mt-8 border-2 border-neutral-900 shadow-[8px_8px_0_0_rgb(0_0_0)] dark:border-white dark:shadow-[8px_8px_0_0_rgb(255_255_255/0.9)]">
        <ProjectMedia project={project} variant="showcase" priority sizes="(min-width: 1152px) 1100px, 100vw" />
      </div>
      {project.media?.video && (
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

          {project.features.length > 0 && (
            <h2 className="mt-12 text-sm font-bold tracking-widest text-neutral-500 uppercase">Key features</h2>
          )}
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
            {project.tech.map((tech) => (
              <li key={tech.name}>
                <TechBadge tech={tech} />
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
