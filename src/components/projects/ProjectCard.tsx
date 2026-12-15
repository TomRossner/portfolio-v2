import Link from "next/link";
import { IoArrowForward, IoCheckmark } from "react-icons/io5";
import type { Project } from "@/lib/content";
import { cn } from "@/lib/cn";
import { TechBadge } from "@/components/ui/TechBadge";
import { ProjectLinks } from "./ProjectLinks";
import { ProjectMedia } from "./ProjectMedia";

export function ProjectCard({ project, featured = false }: { project: Project; featured?: boolean }) {
  return (
    <article
      className={cn(
        "group flex flex-col overflow-hidden border-2 border-neutral-900 bg-white transition-all duration-300 hover:-translate-y-1 hover:shadow-[8px_8px_0_0_rgb(0_0_0)] dark:border-neutral-700 dark:bg-neutral-900 dark:hover:border-white dark:hover:shadow-[8px_8px_0_0_rgb(255_255_255/0.9)]",
        featured && "lg:col-span-2 lg:grid lg:grid-cols-[1.25fr_1fr]",
      )}
    >
      <Link href={`/projects/${project.slug}`} tabIndex={-1} aria-hidden className="block">
        <ProjectMedia
          project={project}
          variant="preview"
          priority={featured}
          sizes={featured ? "(min-width: 1024px) 55vw, 100vw" : "(min-width: 768px) 50vw, 100vw"}
          className={cn(featured && "lg:aspect-auto lg:h-full lg:min-h-80")}
        />
      </Link>

      <div className="flex flex-1 flex-col gap-4 p-5 sm:p-6">
        <header>
          <h2 className="font-display text-2xl font-bold text-neutral-900 dark:text-white">
            <Link href={`/projects/${project.slug}`} className="hover:underline hover:underline-offset-4">
              {project.name}
            </Link>
          </h2>
          <p className="mt-0.5 text-sm font-semibold tracking-wide text-neutral-500 uppercase dark:text-neutral-400">
            {project.tagline}
          </p>
        </header>

        <p className="text-neutral-700 dark:text-neutral-300">{project.summary}</p>

        {project.highlights.length > 0 && (
          <ul className="space-y-1.5 text-sm text-neutral-700 dark:text-neutral-300">
            {project.highlights.map((h) => (
              <li key={h} className="flex items-start gap-2">
                <IoCheckmark className="mt-0.5 shrink-0 text-base text-neutral-900 dark:text-white" />
                {h}
              </li>
            ))}
          </ul>
        )}

        <ul className="flex flex-wrap gap-1.5" aria-label="Technologies">
          {project.tech.map((tech) => (
            <li key={tech.name}>
              <TechBadge tech={tech} size="sm" />
            </li>
          ))}
        </ul>

        <div className="mt-auto flex flex-col gap-4 border-t border-neutral-200 pt-4 sm:flex-row sm:items-center sm:justify-between dark:border-neutral-800">
          <ProjectLinks project={project} size="sm" />
          <Link
            href={`/projects/${project.slug}`}
            className="inline-flex items-center gap-1.5 text-sm font-bold tracking-wide text-neutral-900 uppercase dark:text-white"
          >
            Details
            <IoArrowForward className="transition-transform group-hover:translate-x-1" />
          </Link>
        </div>
      </div>
    </article>
  );
}
