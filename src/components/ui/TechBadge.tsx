import type { Tech } from "@/data/tech";
import { cn } from "@/lib/cn";

export function TechBadge({ tech, size = "md" }: { tech: Tech; size?: "sm" | "md" }) {
  return (
    <span
      title={tech.name}
      className={cn(
        "inline-flex items-center gap-2 rounded-full border border-neutral-200 bg-white font-semibold text-neutral-800 dark:border-neutral-700 dark:bg-neutral-900 dark:text-neutral-200",
        size === "sm" ? "px-2.5 py-1 text-xs" : "px-3 py-1.5 text-sm",
      )}
    >
      {/* Logos can be uploads from the dashboard, so a plain <img> rather than next/image. */}
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img
        src={tech.logo}
        alt=""
        width={20}
        height={20}
        loading="lazy"
        className={cn("object-contain", size === "sm" ? "size-4" : "size-5", tech.mono && "dark:invert")}
      />
      {tech.name}
    </span>
  );
}
