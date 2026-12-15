export type Tech = {
  name: string;
  logo: string;
  /** Logo is black: invert it in dark mode so it stays visible. */
  mono?: boolean;
};

const tech = (name: string, file: string, mono = false): Tech => ({ name, logo: `/tech/${file}.svg`, mono });

/** Logos that are black (by technology name), inverted in dark mode. Also applies to API logos. */
const MONO_LOGOS = new Set(["next.js", "nextjs", "express", "express.js", "socket.io", "cursor", "cursor ai"]);
export const isMonoLogo = (name: string) => MONO_LOGOS.has(name.trim().toLowerCase());

/** Every technology that can be referenced from the stack or a project. */
export const TECH = {
  nextjs: tech("Next.js", "nextjs", true),
  electron: tech("Electron", "electron"),
  react: tech("React", "react"),
  redux: tech("Redux", "redux"),
  typescript: tech("TypeScript", "typescript"),
  javascript: tech("JavaScript", "javascript"),
  nodejs: tech("Node.js", "nodejs"),
  html: tech("HTML5", "html"),
  tailwind: tech("Tailwind CSS", "tailwindcss"),
  sass: tech("SASS", "sass"),
  css: tech("CSS3", "css3"),
  mysql: tech("MySQL", "mysql"),
  postgresql: tech("PostgreSQL", "postgresql"),
  mongodb: tech("MongoDB", "mongodb"),
  firebase: tech("Firebase", "firebase"),
  express: tech("Express.js", "expressjs", true),
  socketio: tech("Socket.io", "socketio", true),
  git: tech("Git", "git"),
  docker: tech("Docker", "docker"),
  cursor: tech("Cursor AI", "cursor", true),
  vite: tech("Vite.js", "vite"),
  nginx: tech("NGINX", "nginx"),
} satisfies Record<string, Tech>;

export type TechKey = keyof typeof TECH;

/** Tech stack shown on the About page, in display order. */
export const STACK: TechKey[] = [
  "nextjs",
  "electron",
  "react",
  "redux",
  "typescript",
  "javascript",
  "nodejs",
  "html",
  "tailwind",
  "sass",
  "css",
  "mysql",
  "postgresql",
  "mongodb",
  "firebase",
  "express",
  "socketio",
  "git",
  "docker",
  "cursor",
  "vite",
  "nginx",
];
