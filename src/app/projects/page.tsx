import type { Metadata } from "next";
import { BsGithub } from "react-icons/bs";
import { ProjectCard } from "@/components/projects/ProjectCard";
import { Heading } from "@/components/ui/Heading";
import { SITE } from "@/data/site";
import { getProjects } from "@/lib/content";
import { buttonClass } from "@/lib/styles";

export const metadata: Metadata = {
  title: "Projects",
  description: `Desktop and web apps built by ${SITE.name}.`,
};

export const revalidate = 60; // seconds; keep in sync with REVALIDATE

export default async function ProjectsPage() {
  const projects = await getProjects();

  return (
    <section className="mx-auto w-full max-w-7xl px-6 py-10 sm:px-10 lg:px-16 lg:py-16">
      <Heading>Projects</Heading>
      <p className="mt-2 max-w-2xl text-lg text-neutral-600 dark:text-neutral-400">
        A selection of things I&apos;ve built. Hover a card (or scroll on mobile) to watch a short demo, or open a
        project for the full feature list.
      </p>

      <div className="mt-10 grid gap-8 md:grid-cols-2">
        {projects.length === 0 && (
          <p className="text-neutral-500 md:col-span-2">No projects yet. Check back soon!</p>
        )}
        {projects.map((project, i) => (
          <ProjectCard key={project.slug} project={project} featured={i === 0} />
        ))}
      </div>

      <div className="mt-14 flex justify-center">
        <a href={SITE.github} target="_blank" rel="noreferrer noopener" className={buttonClass("outline")}>
          <BsGithub className="text-lg" />
          See more projects on GitHub
        </a>
      </div>
    </section>
  );
}
