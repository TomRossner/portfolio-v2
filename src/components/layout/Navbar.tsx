"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { NAV_LINKS } from "@/data/site";
import { cn } from "@/lib/cn";
import { Logo } from "@/components/ui/Logo";
import { ThemeToggle } from "@/components/ui/ThemeToggle";
import { ResumeButton } from "@/components/ui/ResumeButton";
import { SocialLinks } from "@/components/ui/SocialLinks";

const isActive = (pathname: string, href: string) =>
  href === "/" ? pathname === "/" : pathname === href || pathname.startsWith(`${href}/`);

export function Navbar() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  // Close the mobile menu whenever the route changes.
  useEffect(() => setOpen(false), [pathname]);

  // Lock page scroll and allow Escape while the mobile menu is open.
  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", onKey);
    };
  }, [open]);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header
      className={cn(
        "sticky top-0 z-50 w-full border-b bg-white/85 backdrop-blur-md transition-colors dark:bg-ink/85",
        scrolled || open ? "border-neutral-200 dark:border-neutral-800" : "border-transparent",
      )}
    >
      <div className="mx-auto flex h-16 w-full max-w-7xl items-center gap-4 px-4 sm:px-6 lg:h-20 lg:px-10">
        {/* Hamburger (mobile) */}
        <button
          type="button"
          onClick={() => setOpen((o) => !o)}
          aria-label={open ? "Close menu" : "Open menu"}
          aria-expanded={open}
          aria-controls="mobile-menu"
          className="relative z-10 grid size-10 place-items-center lg:hidden"
        >
          <span className="relative block h-4 w-6">
            {[0, 1, 2].map((i) => (
              <span
                key={i}
                className={cn(
                  "absolute left-0 block h-0.5 w-6 rounded bg-neutral-900 transition-all duration-300 dark:bg-white",
                  i === 0 && (open ? "top-[7px] rotate-45" : "top-0"),
                  i === 1 && (open ? "top-[7px] opacity-0" : "top-[7px]"),
                  i === 2 && (open ? "top-[7px] -rotate-45" : "top-[14px]"),
                )}
              />
            ))}
          </span>
        </button>

        <div className="flex flex-1 justify-center lg:flex-none lg:justify-start">
          <Logo />
        </div>

        {/* Desktop links */}
        <nav aria-label="Main" className="hidden flex-1 justify-center lg:flex">
          <ul className="flex items-center gap-8">
            {NAV_LINKS.map(({ href, label }) => {
              const active = isActive(pathname, href);
              return (
                <li key={href}>
                  <Link
                    href={href}
                    aria-current={active ? "page" : undefined}
                    className={cn(
                      "relative py-1 font-semibold tracking-wide text-neutral-600 uppercase transition-colors hover:text-neutral-900 dark:text-neutral-400 dark:hover:text-white",
                      "after:absolute after:inset-x-0 after:-bottom-0.5 after:h-0.5 after:origin-left after:scale-x-0 after:bg-current after:transition-transform after:duration-300 hover:after:scale-x-100",
                      active && "text-neutral-900 after:scale-x-100 dark:text-white",
                    )}
                  >
                    {label}
                  </Link>
                </li>
              );
            })}
          </ul>
        </nav>

        <div className="flex items-center gap-3">
          <div className="hidden lg:block">
            <ResumeButton />
          </div>
          <ThemeToggle />
        </div>
      </div>

      {/* Mobile menu */}
      <div
        id="mobile-menu"
        className={cn(
          "fixed inset-x-0 top-16 bottom-0 flex h-[calc(100dvh-4rem)] flex-col bg-white transition-all duration-300 lg:hidden dark:bg-ink",
          open ? "visible translate-x-0 opacity-100" : "invisible -translate-x-full opacity-0",
        )}
      >
        <nav aria-label="Mobile" className="flex flex-1 flex-col items-center justify-center gap-2">
          {NAV_LINKS.map(({ href, label }, i) => {
            const active = isActive(pathname, href);
            return (
              <Link
                key={href}
                href={href}
                onClick={() => setOpen(false)}
                aria-current={active ? "page" : undefined}
                style={{ transitionDelay: open ? `${80 + i * 50}ms` : "0ms" }}
                className={cn(
                  "font-display text-4xl font-bold uppercase transition-all duration-300",
                  open ? "translate-y-0 opacity-100" : "translate-y-3 opacity-0",
                  active ? "text-neutral-900 dark:text-white" : "text-neutral-400 hover:text-neutral-900 dark:text-neutral-500 dark:hover:text-white",
                )}
              >
                {label}
              </Link>
            );
          })}
          <ResumeButton className="mt-8" />
        </nav>
        <div className="flex flex-col items-center gap-2 pb-10">
          <p className="text-sm font-semibold tracking-widest text-neutral-500 uppercase">Find me on</p>
          <SocialLinks />
        </div>
      </div>
    </header>
  );
}
