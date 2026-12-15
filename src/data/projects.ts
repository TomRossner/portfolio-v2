import type { TechKey } from "./tech";

/*
 * Projects come from the content API and are edited in the admin dashboard at
 * admin.tomrossner.dev: everything on the card and the project page, including
 * the cover image and demo video.
 *
 * The data below is only a built-in fallback:
 * - `fallbackProjects` + `projectDetails` when the API can't be reached at
 *   build time (or in local development without the API running);
 * - `projectDetails` alone for a content API older than the project page
 *   fields, keyed by slug (the name lower-cased, with spaces as dashes:
 *   "KtivApp" -> "ktivapp").
 * The content API was seeded with these details, so editing them here doesn't
 * change the live site: edit projects in the dashboard instead.
 */

export type FeatureGroup = {
  title: string;
  items: string[];
};

export type ProjectMedia = {
  /** Still image used as the card background and video poster. */
  cover?: string;
  /** Optional short muted screen recording that walks through the key features. */
  video?: string;
};

export type ProjectDetails = {
  /** Longer description shown on the project page (defaults to the API description). */
  description?: string[];
  platform?: string;
  /** e.g. "Desktop app" or "Web app" */
  type?: string;
  /** Short selling points shown on the card. */
  highlights?: string[];
  features?: FeatureGroup[];
  media?: ProjectMedia;
};

export const projectDetails: Record<string, ProjectDetails> = {
  strimz: {
    description: [
      "Strimz lets you open a .torrent file, paste a magnet link or pick a movie from the built-in library, and playback starts as soon as enough of it has arrived. It registers itself as a .torrent handler, so double-clicking a torrent opens it straight in the player.",
      "Under the hood an Electron shell launches a local Node.js + WebTorrent backend that streams pieces to a React player over a token-protected local API. FFmpeg converts audio codecs the player can't decode, and transcodes 4K/HDR movies on the fly for Chromecast, using the GPU encoder when one is available.",
    ],
    platform: "Windows",
    type: "Desktop app",
    highlights: [
      "Instant playback from torrents & magnet links",
      "Cast to Chromecast with on-the-fly transcoding",
      "Auto-synced subtitles in any language",
    ],
    features: [
      {
        title: "Browse & discover",
        items: [
          "Movie library with search, genre/quality/rating/year filters and sorting",
          "Home rails: In theatres, Trending, Because you watched…, Continue watching",
          "Movie pages with trailer, cast, quality tags and torrent health",
          "Favorites, watch list, custom lists and watch history",
        ],
      },
      {
        title: "Streaming & casting",
        items: [
          "Stream from the library, a .torrent file or a magnet link",
          "Resume where you left off, play-next overlay and keyboard shortcuts",
          "Chromecast discovery and full remote control from the app",
          "4K → 1080p and DTS/TrueHD → AC3 conversion so any TV can play it",
        ],
      },
      {
        title: "Subtitles",
        items: [
          "Automatic OpenSubtitles search, best matches first",
          "Audio-based auto-sync with frame-rate correction and manual delay",
          "Correct right-to-left rendering for Hebrew and Arabic",
        ],
      },
      {
        title: "Downloads & app",
        items: [
          "Downloads manager with pause, queue, resume after restart and disk-space checks",
          "Popcorn Catch: a mini-game to play while a movie loads",
          "Auto-updates from GitHub releases with an in-app changelog, system tray",
        ],
      },
    ],
    media: {
      cover: "/projects/strimz/cover.jpg",
    },
  },
  ktivapp: {
    description: [
      "Typing Arabic on a Hebrew keyboard is slow. KtivApp lets you write Arabic phonetically with Hebrew letters and transcribes it into Arabic script in real time, including letters that don't exist in Hebrew (e.g. ⁧ח'⁩ → ⁧خ⁩, ⁧ע'⁩ → ⁧غ⁩) and vowel marks via Alt shortcuts.",
      "The transcription engine matches two-character combinations before single letters, flags characters it doesn't recognise, and reads from a dictionary you can extend or override. Your settings and custom entries are saved locally, and the app updates itself from GitHub releases.",
    ],
    platform: "Windows · macOS · Linux",
    type: "Desktop app",
    highlights: [
      "Real-time transcription as you type",
      "Editable dictionary with custom overrides",
      "Arabic fonts, font size and dark mode",
    ],
    features: [
      {
        title: "Transcription",
        items: [
          "Live auto-transcribe, or transcribe on demand",
          "Multi-character mappings (e.g. ⁧ת'⁩ → ⁧ث⁩) and vowel marks with Alt shortcuts",
          "Warns about characters that have no mapping",
          "One-click copy of the Arabic output",
        ],
      },
      {
        title: "Dictionary",
        items: [
          "Built-in reference of every letter and vowel mapping",
          "Add, edit and delete custom entries that override the defaults",
          "Custom dictionary persisted between sessions",
        ],
      },
      {
        title: "Personalisation",
        items: [
          "Arabic fonts: Calibri, Times New Roman, Gulzar, IBM Plex Sans Arabic",
          "Adjustable default font size",
          "Light and dark themes, responsive right-to-left layout",
        ],
      },
    ],
    media: {
      cover: "/projects/ktivapp/cover.jpg",
      video: "/projects/ktivapp/demo.mp4",
    },
  },
  wordle: {
    description: [
      "Each guess is scored with a two-pass algorithm: exact matches are marked green first, then misplaced letters are marked yellow from the letters that remain, so repeated letters are always scored correctly.",
      "Guesses are validated against a word list, invalid or short words shake the row, and the on-screen keyboard mirrors every hint so you can play with a mouse, touch or a physical keyboard.",
    ],
    platform: "Browser",
    type: "Web app",
    highlights: [
      "Accurate scoring for repeated letters",
      "Physical & on-screen keyboard support",
      "Animations, sounds and end-of-game modal",
    ],
    features: [
      {
        title: "Gameplay",
        items: [
          "Random secret word every game, 6 attempts",
          "Green / yellow / gray hints with flip animations",
          "Word-list validation with shake feedback",
        ],
      },
      {
        title: "Experience",
        items: [
          "On-screen keyboard that reflects every hint",
          "Keyboard input: letters, Enter and Backspace",
          "Sound effects and a win / game-over modal with replay",
        ],
      },
    ],
    media: {
      cover: "/projects/wordle/cover.jpg",
      video: "/projects/wordle/demo.mp4",
    },
  },
  duffle: {
    description: [
      "Duffle keeps a group trip in one place. Create a trip with dates and a home currency, invite the people who are going by email or with a join link, and everyone sees the same plan: destinations, flights, stays, the day-by-day schedule, the weather, documents, packing and who owes what.",
      "Flights are filled in from a flight number and date, split into legs when a flight stops on the way, and rechecked against the airline's schedule so everyone on board is notified when times or terminals change. Optional AI features read passports and insurance policies from an upload and suggest what to pack from your closet, the forecast and the day's plans.",
    ],
    platform: "Browser",
    type: "Web app",
    highlights: [
      "Shared trips with invites, schedule and map",
      "Split expenses, budgets and settle-up",
      "Flight lookup with schedule-change alerts",
    ],
    features: [
      {
        title: "Plan together",
        items: [
          "Invite travelers by email or share a join link, with in-app notifications when a trip changes",
          "Destinations with Google Maps place search, shown on a trip map",
          "Schedule as a timeline or calendar board, with all-day and repeating plans",
          "Stays with check-in times, addresses and booking details",
        ],
      },
      {
        title: "Flights & weather",
        items: [
          "Airport and airline autocomplete, and flight lookup by number and date",
          "Multi-leg flights with stops and layovers shown in the schedule",
          "Automatic schedule-change checks that notify everyone on the flight",
          "Daily forecast per destination, or typical weather for dates further out",
        ],
      },
      {
        title: "Money",
        items: [
          "Shared expenses in any currency, converted to the trip currency",
          "Split equally, by exact amounts or by percent",
          "Settle-up with the fewest payments, and recorded settlements",
          "Budget sheets for flights, lodging and cars, with Excel import",
        ],
      },
      {
        title: "Documents & packing",
        items: [
          "Passports and personal documents on your account, attached to trips as needed",
          "Insurance policies and trip files shared with the group, read from uploads by AI",
          "A closet of clothes with packing suggestions from the forecast and your plans",
          "Bags and a shared group list to check items off",
        ],
      },
    ],
    media: {
      cover: "/projects/duffle/cover.jpg",
      video: "/projects/duffle/demo.mp4",
    },
  },
};

/** Same shape as the content API's projects, with technologies by key. */
export type FallbackProject = {
  name: string;
  shortDesc: string;
  description: string;
  repoLink: string;
  webPage?: string;
  technologies: TechKey[];
};

export const fallbackProjects: FallbackProject[] = [
  {
    name: "Strimz",
    shortDesc: "Stream movies straight from torrents",
    description:
      "A desktop app for browsing movies and streaming them directly from torrent files or magnet links, on your computer or on a Chromecast TV, without waiting for the download to finish.",
    repoLink: "https://github.com/TomRossner/strimz",
    webPage: "https://github.com/TomRossner/strimz/releases/latest",
    technologies: ["electron", "typescript", "react", "redux", "nodejs", "express", "socketio", "tailwind"],
  },
  {
    name: "Duffle",
    shortDesc: "Shared trip planner",
    description:
      "A web app for planning a trip with the people you travel with: schedule, flights, stays, weather, documents, packing and shared expenses in one place.",
    repoLink: "https://github.com/TomRossner/duffle",
    webPage: "https://duffle.tomrossner.dev",
    technologies: ["nextjs", "react", "typescript", "postgresql", "tailwind"],
  },
  {
    name: "KtivApp",
    shortDesc: "Hebrew-to-Arabic transcription tool",
    description:
      "A desktop app that turns Arabic typed with Hebrew letters into Arabic script as you type, with a fully customizable transcription dictionary.",
    repoLink: "https://github.com/TomRossner/ktivapp",
    webPage: "https://github.com/TomRossner/ktivapp/releases/latest",
    technologies: ["electron", "typescript", "react", "vite", "tailwind"],
  },
  {
    name: "Wordle",
    shortDesc: "Word guessing game",
    description:
      "A take on the classic word game: find the secret 5-letter word in 6 attempts, with color-coded hints, an on-screen keyboard and sound effects.",
    repoLink: "https://github.com/TomRossner/wordlev2",
    webPage: "https://tomrossner.github.io/wordlev2",
    technologies: ["react", "typescript", "css"],
  },
];
