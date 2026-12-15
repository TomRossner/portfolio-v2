import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { Heading } from "@/components/ui/Heading";
import { ResumeButton } from "@/components/ui/ResumeButton";
import { TechBadge } from "@/components/ui/TechBadge";
import { SITE } from "@/data/site";
import { STACK, TECH } from "@/data/tech";
import { buttonClass } from "@/lib/styles";

export const metadata: Metadata = {
  title: "About",
  description: `About ${SITE.name}, ${SITE.role}.`,
};

export default function AboutPage() {
  return (
    <section className="mx-auto w-full max-w-7xl px-6 py-10 sm:px-10 lg:px-16 lg:py-16">
      <Heading>About me</Heading>

      <div className="mt-6 grid gap-12 lg:grid-cols-[minmax(0,1fr)_minmax(0,26rem)] lg:gap-16">
        <div className="space-y-5 text-lg leading-relaxed text-neutral-700 dark:text-neutral-300">
          <p>
            Hello, I&apos;m {SITE.name}, a Full Stack developer with a passion for creating robust and innovative
            web applications. Proficient in technologies such as{" "}
            <strong className="font-semibold text-neutral-900 dark:text-white">
              React &amp; Redux, Next.js, Node.js, Electron, MongoDB and Express
            </strong>
            , I specialize in developing dynamic and user-friendly solutions.
          </p>
          <p>
            With my strong attention to detail and focus on writing clean and maintainable code, I ensure that every
            aspect of the development process is thoroughly considered, resulting in seamless and efficient
            applications.
          </p>
          <p>Being a problem solver by nature, I enjoy tackling complex challenges and finding creative solutions.</p>
          <p>
            In my professional journey, I have successfully completed projects that demanded a diverse range of
            technical expertise, providing me with a well-rounded skill set. This allows me to contribute effectively
            to all stages of development.
          </p>
          <p>
            I&apos;m excited to collaborate with forward-thinking individuals and organizations to bring their ideas
            to life. Feel free to explore my portfolio and get in touch with me to discuss potential opportunities.
            Let&apos;s create something exceptional together!
          </p>

          <div className="flex flex-wrap gap-3 pt-4">
            <Link href="/projects" className={buttonClass("outline")}>
              Check out my projects
            </Link>
            <Link href="/contact" className={buttonClass("outline")}>
              Get in touch
            </Link>
            <ResumeButton />
          </div>
        </div>

        <div className="flex flex-col items-center gap-10">
          <div className="relative w-56 sm:w-64">
            <div aria-hidden className="absolute inset-0 -translate-x-3 translate-y-3 border-2 border-neutral-900 dark:border-white" />
            <Image
              src="/images/profile.webp"
              alt={`Portrait of ${SITE.name}`}
              width={926}
              height={946}
              sizes="256px"
              className="relative h-auto w-full object-cover"
            />
          </div>

          <div className="w-full">
            <h2 className="mb-4 text-center text-sm font-bold tracking-widest text-neutral-500 uppercase lg:text-left">
              Tech stack
            </h2>
            <ul className="flex flex-wrap justify-center gap-2 lg:justify-start">
              {STACK.map((key) => (
                <li key={key}>
                  <TechBadge tech={TECH[key]} />
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
}
