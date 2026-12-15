import { cn } from "@/lib/cn";

type HeadingProps = {
  children: string;
  as?: "h1" | "h2";
  className?: string;
};

/** Section title with the large faded word behind it. */
export function Heading({ children, as: Tag = "h1", className }: HeadingProps) {
  return (
    <div className={cn("relative isolate flex items-center py-6 sm:py-8", className)}>
      <span
        aria-hidden
        className="pointer-events-none absolute -left-1 -z-10 font-bold whitespace-nowrap text-black/5 uppercase select-none text-[clamp(3rem,11vw,5.5rem)] leading-none dark:text-white/5"
      >
        {children}
      </span>
      <Tag className="font-display text-[clamp(1.875rem,5vw,2.75rem)] font-bold text-neutral-900 dark:text-white">
        {children}
      </Tag>
    </div>
  );
}
