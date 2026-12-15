export const SITE = {
  name: "Tom Rossner",
  title: "Tom Rossner | Portfolio",
  role: "Full Stack Developer",
  description:
    "Tom Rossner is a Full Stack developer building web and desktop applications with React, Next.js, Node.js and Electron.",
  email: "tomrossner2@gmail.com",
  phone: "058-4844789",
  github: "https://github.com/TomRossner/",
  linkedin: "https://www.linkedin.com/in/tom-rossner/",
  /** Latest resume from the dashboard; falls back to /Tom_Rossner.pdf (see app/resume/route.ts). */
  resume: "/resume",
};

export const NAV_LINKS = [
  { href: "/", label: "Home" },
  { href: "/projects", label: "Projects" },
  { href: "/about", label: "About" },
  { href: "/contact", label: "Contact" },
] as const;
