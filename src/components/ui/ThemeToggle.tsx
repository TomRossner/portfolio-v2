"use client";

import { IoMoonSharp, IoSunnySharp } from "react-icons/io5";
import { useTheme } from "@/components/ThemeProvider";

export function ThemeToggle() {
  const { toggleTheme } = useTheme();

  return (
    <button
      type="button"
      onClick={toggleTheme}
      aria-label="Toggle dark mode"
      title="Toggle dark mode"
      className="relative grid size-10 shrink-0 place-items-center overflow-hidden rounded-full text-xl text-neutral-900 transition-colors hover:bg-neutral-100 dark:text-white dark:hover:bg-neutral-800"
    >
      {/* Both icons render; CSS picks one so there is no hydration mismatch. */}
      <IoMoonSharp className="absolute transition-all duration-500 dark:-translate-y-8 dark:rotate-90 dark:opacity-0" />
      <IoSunnySharp className="absolute translate-y-8 -rotate-90 opacity-0 transition-all duration-500 dark:translate-y-0 dark:rotate-0 dark:opacity-100" />
    </button>
  );
}
