import { cn } from "./cn";

type Variant = "solid" | "outline";

/** Square, bold, uppercase buttons used across the site. */
export const buttonClass = (variant: Variant = "outline", extra?: string) =>
  cn(
    "inline-flex items-center justify-center gap-2 border-2 px-5 py-2 text-sm font-semibold uppercase tracking-wide transition-all duration-200 active:scale-[0.98] disabled:pointer-events-none disabled:opacity-50",
    variant === "solid"
      ? "border-neutral-900 bg-neutral-900 text-white hover:bg-neutral-700 hover:border-neutral-700 dark:border-white dark:bg-white dark:text-neutral-900 dark:hover:bg-neutral-200 dark:hover:border-neutral-200"
      : "border-neutral-900 bg-white text-neutral-900 hover:bg-neutral-900 hover:text-white dark:border-white dark:bg-transparent dark:text-white dark:hover:bg-white dark:hover:text-neutral-900",
    extra,
  );
