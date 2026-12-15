import Image from "next/image";
import Link from "next/link";
import { SITE } from "@/data/site";

export function Logo({ onClick }: { onClick?: () => void }) {
  return (
    <Link href="/" onClick={onClick} className="group flex items-center gap-2" aria-label="Home">
      <Image src="/images/logo-dark.png" alt="" width={36} height={36} className="size-9 dark:hidden" priority />
      <Image src="/images/logo-light.png" alt="" width={36} height={36} className="hidden size-9 dark:block" priority />
      <span className="font-display text-base font-bold tracking-wider whitespace-nowrap sm:text-lg text-neutral-900 uppercase dark:text-white">
        {SITE.name}
      </span>
    </Link>
  );
}
