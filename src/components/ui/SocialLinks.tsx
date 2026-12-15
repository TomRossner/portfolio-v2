import { BsGithub, BsLinkedin } from "react-icons/bs";
import { SITE } from "@/data/site";
import { cn } from "@/lib/cn";

export function SocialLinks({ className }: { className?: string }) {
  const linkClass =
    "grid size-11 place-items-center rounded-full text-2xl text-neutral-900 transition-all hover:-translate-y-0.5 hover:bg-neutral-100 dark:text-white dark:hover:bg-neutral-800";
  return (
    <div className={cn("flex gap-2", className)}>
      <a href={SITE.github} target="_blank" rel="noreferrer noopener" aria-label="GitHub" className={linkClass}>
        <BsGithub />
      </a>
      <a href={SITE.linkedin} target="_blank" rel="noreferrer noopener" aria-label="LinkedIn" className={cn(linkClass, "hover:text-[#0a66c2] dark:hover:text-[#4c9ee8]")}>
        <BsLinkedin />
      </a>
    </div>
  );
}

/** Fixed vertical rail in the bottom-left corner on large screens. */
export function SocialRail() {
  return (
    <div className="fixed bottom-0 left-6 z-30 hidden flex-col items-center gap-4 xl:flex">
      <SocialLinks className="flex-col" />
      <span className="h-24 w-px bg-neutral-900 dark:bg-white/60" />
    </div>
  );
}
