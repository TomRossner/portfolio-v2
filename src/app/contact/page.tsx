import type { Metadata } from "next";
import { BsGithub, BsLinkedin, BsTelephone } from "react-icons/bs";
import { IoMailOutline } from "react-icons/io5";
import { ContactForm } from "@/components/contact/ContactForm";
import { CopyEmail } from "@/components/contact/CopyEmail";
import { Heading } from "@/components/ui/Heading";
import { SITE } from "@/data/site";
import { buttonClass } from "@/lib/styles";

export const metadata: Metadata = {
  title: "Contact",
  description: `Get in touch with ${SITE.name}.`,
};

export default function ContactPage() {
  return (
    <section className="mx-auto w-full max-w-7xl px-6 py-10 sm:px-10 lg:px-16 lg:py-16">
      <Heading>Contact me</Heading>

      <div className="mt-6 grid gap-10 lg:grid-cols-[minmax(0,1fr)_22rem] lg:gap-16">
        <div>
          <p className="mb-8 max-w-2xl text-lg text-neutral-700 dark:text-neutral-300">
            I&apos;d love to hear from you! Feel free to get in touch using the form below or by sending an email
            directly to{" "}
            <a href={`mailto:${SITE.email}`} className="font-semibold text-neutral-900 underline underline-offset-4 dark:text-white">
              {SITE.email}
            </a>
            .
          </p>
          <ContactForm />
        </div>

        <aside className="h-fit border-2 border-neutral-900 bg-neutral-50 p-6 dark:border-neutral-700 dark:bg-neutral-900">
          <h2 className="font-display text-2xl font-bold">{SITE.name}</h2>
          <ul className="mt-5 space-y-3 text-neutral-700 dark:text-neutral-300">
            <li className="flex items-center gap-3">
              <BsTelephone className="shrink-0 text-lg" />
              <a href={`tel:${SITE.phone.replace(/-/g, "")}`} className="hover:underline">
                {SITE.phone}
              </a>
            </li>
            <li className="flex items-center gap-3">
              <IoMailOutline className="shrink-0 text-lg" />
              <a href={`mailto:${SITE.email}`} className="min-w-0 truncate hover:underline">
                {SITE.email}
              </a>
              <CopyEmail email={SITE.email} />
            </li>
          </ul>
          <div className="mt-6 flex flex-wrap gap-3">
            <a href={SITE.linkedin} target="_blank" rel="noreferrer noopener" className={buttonClass("outline", "px-4")}>
              <BsLinkedin className="text-base" /> LinkedIn
            </a>
            <a href={SITE.github} target="_blank" rel="noreferrer noopener" className={buttonClass("outline", "px-4")}>
              <BsGithub className="text-base" /> GitHub
            </a>
          </div>
        </aside>
      </div>
    </section>
  );
}
