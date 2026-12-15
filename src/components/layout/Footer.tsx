import { SITE } from "@/data/site";

export function Footer() {
  return (
    <footer className="border-t border-neutral-200 py-6 text-center text-sm text-neutral-500 dark:border-neutral-800 dark:text-neutral-400">
      Portfolio by {SITE.name} &copy; {new Date().getFullYear()} | All rights reserved
    </footer>
  );
}
