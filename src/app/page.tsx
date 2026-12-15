import Image from "next/image";
import Link from "next/link";
import { SITE } from "@/data/site";
import { buttonClass } from "@/lib/styles";

export default function HomePage() {
  return (
    <section className="mx-auto flex min-h-[calc(100dvh-4rem-4.5rem)] w-full max-w-7xl flex-col-reverse items-center justify-center gap-10 px-6 py-12 sm:px-10 lg:min-h-[calc(100dvh-5rem-4.5rem)] lg:flex-row lg:justify-between lg:gap-16 lg:px-16">
      <div className="flex w-full flex-col items-center text-center lg:items-start lg:text-left">
        <div className="relative isolate animate-fade-up">
          <span
            aria-hidden
            className="pointer-events-none absolute -top-[0.55em] left-1/2 -z-10 -translate-x-1/2 font-bold whitespace-nowrap text-black/5 uppercase select-none text-[clamp(3.5rem,13vw,6rem)] leading-none lg:left-[-0.04em] lg:translate-x-0 dark:text-white/5"
          >
            Hi, I&apos;m Tom
          </span>
          <h1 className="font-display text-[clamp(2.25rem,7vw,3.75rem)] leading-tight font-bold text-neutral-900 dark:text-white">
            Hi, I&apos;m Tom
          </h1>
        </div>
        <p className="mt-3 animate-fade-up font-display text-[clamp(1.5rem,4.5vw,2.75rem)] leading-tight font-bold text-neutral-900 [animation-delay:120ms] dark:text-white">
          I&apos;m a <span className="text-neutral-400 dark:text-neutral-500">{SITE.role}</span>
        </p>
        <p className="mt-5 max-w-xl animate-fade-up text-lg text-neutral-600 [animation-delay:220ms] dark:text-neutral-400">
          I build fast, polished web and desktop apps, from React and Next.js front ends to Node.js back ends and Electron.
        </p>
        <div className="mt-8 flex animate-fade-up flex-wrap justify-center gap-4 [animation-delay:320ms] lg:justify-start">
          <Link href="/projects" className={buttonClass("solid", "hover:animate-pulse-ring")}>
            My projects
          </Link>
          <Link href="/about" className={buttonClass("outline")}>
            About me
          </Link>
        </div>
      </div>

      <div className="relative w-48 shrink-0 animate-fade-up sm:w-60 lg:w-80">
        <div aria-hidden className="absolute inset-0 translate-x-3 translate-y-3 border-2 border-neutral-900 dark:border-white" />
        <Image
          src="/images/profile.webp"
          alt={`Portrait of ${SITE.name}`}
          width={926}
          height={946}
          priority
          sizes="(min-width: 1024px) 320px, (min-width: 640px) 240px, 192px"
          className="relative h-auto w-full object-cover grayscale-[15%]"
        />
      </div>
    </section>
  );
}
