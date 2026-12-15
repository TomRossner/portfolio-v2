import Link from "next/link";
import { buttonClass } from "@/lib/styles";

export default function NotFound() {
  return (
    <section className="mx-auto flex min-h-[60vh] max-w-xl flex-col items-center justify-center gap-6 px-6 text-center">
      <p className="font-display text-8xl font-bold text-black/10 dark:text-white/10">404</p>
      <h1 className="font-display text-3xl font-bold">Page not found</h1>
      <p className="text-neutral-600 dark:text-neutral-400">The page you&apos;re looking for doesn&apos;t exist.</p>
      <Link href="/" className={buttonClass("solid")}>
        Back home
      </Link>
    </section>
  );
}
