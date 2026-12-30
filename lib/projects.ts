/**
 * Typed content model for portfolio work.
 * Add a project = add an entry here + drop images into /public/work/<slug>/.
 *
 * `published: false` hides an entry from every page, its direct URL included.
 * It does NOT keep it secret: this file ships in the client bundle and the repo
 * is public, so work that still needs a client's permission stays out of here.
 */

export type Screenshot = {
  src: string;
  alt: string;
  /** Visual frame to render the shot in. */
  frame?: "browser" | "phone" | "none";
  /** The same screen from a narrow window, served on phones. */
  phoneSrc?: string;
  /**
   * Set to true once a real asset exists at `src`. Until then a branded
   * placeholder renders in its place (so there are no broken images).
   */
  ready?: boolean;
  /** This shot shows invented data, while the project's other shots are real. */
  demoData?: true;
};

export type Project = {
  slug: string;
  title: string;
  /** Short label shown on the card, e.g. "AI wellness platform". */
  kicker: string;
  tagline: string;
  /** The home card's line, where the tagline is too long or too technical for it. */
  cardLine?: string;
  year: string;
  role: string;
  /** Show `role` on the case study. Off where the wording isn't settled yet. */
  showRole?: true;
  /** Which group of cards on the home page it is in. */
  group: "client" | "own";
  /** All the screenshots show invented data; the card and the case study say so. */
  demoData?: true;
  /** Lines of a terminal motif, the hero of a project with no screenshots. */
  terminal?: string[];
  /** Live/repo links shown on the case study. */
  links?: { label: string; href: string }[];
  stack: string[];
  published: boolean;
  problem: string;
  build: string[];
  impact: string[];
  screenshots: Screenshot[];
  /**
   * Optional looping video preview for the home card (reference-style "the
   * product is alive" animation). Rendered muted + looping; `poster` (a still)
   * shows before load and under reduced-motion. `webm` is an optional smaller
   * source tried before the `mp4` fallback.
   */
  preview?: { mp4: string; webm?: string; poster: string; alt: string };
  /**
   * Home-card screens for a mobile app: shown as a floating phone that slides
   * through them (a single phone would crop in the wide card). All entries must
   * share one aspect ratio. When set, the card uses this instead of `preview`;
   * `preview` still drives the larger case-study hero.
   */
  cardShots?: { src: string; alt: string }[];
  /**
   * A close crop for the home card, for a desktop screen whose text is too
   * small to read at card size. Used instead of `preview` on the card only.
   */
  cardImage?: { src: string; alt: string; demoData?: true };
};

export const projects: Project[] = [
  {
    slug: "stayyoung",
    title: "StayYoung",
    kicker: "AI wellness app",
    tagline:
      "A live wellness app with an AI coach. I led development, from the member experience to the system behind it.",
    cardLine: "A wellness app with an AI coach, on the App Store and Google Play.",
    year: "2025–26",
    role: "Lead developer",
    showRole: true,
    links: [
      { label: "App Store", href: "https://apps.apple.com/us/app/stayyoung/id6759099350" },
      { label: "Google Play", href: "https://play.google.com/store/apps/details?id=stayyoung.app.lovable" },
    ],
    stack: [
      "React",
      "Next.js",
      "TypeScript",
      "Supabase",
      "PostgreSQL / RLS",
      "MongoDB",
      "MySQL",
      "Edge Functions",
      "Node.js / Express",
      "OpenAI",
      "Tailwind",
    ],
    group: "client",
    published: true,
    problem:
      "Wellness guidance is generic and easy to drop. StayYoung set out to deliver a personalised, conversational experience that meets people in Hebrew, on mobile, and adapts over time — answering their questions in the moment, not after a search. That meant building a real product, not a landing page.",
    build: [
      "Led development of the member app, Tovi and the subscription system.",
      "Built Tovi, the AI coach: scoped prompts, streaming Hebrew replies, per-member context persisted across MongoDB + MySQL, and guardrails that keep answers safe and on-brand.",
      "Designed a Hebrew-first, RTL-correct UI system on React + Tailwind + shadcn that stays fast on a mid-range phone.",
      "Modelled the data in PostgreSQL with row-level security and SECURITY DEFINER RPCs; auth, OTP, and notification flows run through Supabase Edge Functions.",
    ],
    impact: [
      "Live on the App Store and Google Play, with real members using it daily in Hebrew.",
      "Tovi answers around the clock, with hard cost and rate limits.",
      "An RTL-first design system keeps the mobile experience fast and consistent.",
    ],
    // Media re-captured 2026-07-16 at true 3x from the real app (localhost:8080,
    // owner's account) in MEMBER VIEW: dev tools ("צפה כמשתמש רגיל") + the dev-only
    // hammer button hidden, so these match what a real member sees — no admin
    // edit-pencils, no dev chrome. `-v2` suffix cache-busts the earlier admin-build
    // stills. The card plays the `preview` loop; these stills are the case-study gallery.
    // The hero loop is Tovi (the AI coach) answering a wellness question live —
    // the app's differentiator. The stills carry the rest of the breadth, so
    // the static Tovi shot is dropped (the video covers it).
    screenshots: [
      { src: "/work/stayyoung/home-v2.png", alt: "StayYoung app — personalised home with challenge progress and daily tasks", frame: "phone", ready: true },
      { src: "/work/stayyoung/library-v2.png", alt: "StayYoung app — the course & content library", frame: "phone", ready: true },
      { src: "/work/stayyoung/challenges-v2.png", alt: "StayYoung app — time-boxed fitness challenges with day-by-day progress", frame: "phone", ready: true },
      { src: "/work/stayyoung/recipes-v2.png", alt: "StayYoung app — the recipe library, filtered by diet, time, and course", frame: "phone", ready: true },
    ],
    // Filename is versioned (tovi-loop, not the reused app-loop) so browsers that
    // cached the earlier clip re-fetch it. Cropped to drop the generic app-header
    // bar, so the card leads with the "Tovi · AI · 24/7" coach header + answer.
    preview: {
      mp4: "/work/stayyoung/tovi-loop.mp4",
      webm: "/work/stayyoung/tovi-loop.webm",
      poster: "/work/stayyoung/tovi-loop-poster.png",
      alt: "Tovi, the in-app AI coach, thinking through and answering a wellness question in Hebrew",
    },
    // Home card = a floating phone sliding through several real screens (not just
    // Tovi), so it fits the wide card and mirrors the platform card's slide.
    cardShots: [
      { src: "/work/stayyoung/home-v2.png", alt: "The StayYoung app — home, Tovi the AI coach, challenges, and recipes" },
      { src: "/work/stayyoung/tovi-v2.png", alt: "Tovi, the in-app AI coach, answering in Hebrew" },
      { src: "/work/stayyoung/challenges-v2.png", alt: "StayYoung challenges" },
      { src: "/work/stayyoung/recipes-v2.png", alt: "StayYoung recipe library" },
    ],
  },
  {
    slug: "stayyoung-platform",
    title: "StayYoung Platform",
    kicker: "business & growth hub",
    tagline:
      "The internal platform that runs the business — sales funnels, subscription billing, AI agents, finance, and bookings, in one Next.js app.",
    cardLine: "The system that runs the business: sales, subscriptions, billing and AI agents in one place.",
    year: "2026",
    role: "Lead developer",
    showRole: true,
    stack: [
      "Next.js 16",
      "React 19",
      "TypeScript",
      "Vercel Postgres",
      "NextAuth",
      "Vercel AI SDK",
      "PayPlus",
    ],
    group: "client",
    published: true,
    problem:
      "Running a subscription business means juggling funnels, payments, dunning, ads, finance, and support — usually across a dozen disconnected SaaS tools. This platform pulls all of it into one place, custom-built for how the business actually operates.",
    build: [
      "Built the subscription billing on PayPlus: recurring charges, automatic retries, reminders by email, SMS and WhatsApp, and scheduled reconciliation. Also the migration from WooCommerce.",
      "Built the finance dashboard: cashflow, P&L, VAT and forecasts.",
      "Developed the funnel engine with the team: a visual step builder, from the opt-in page to the thank-you page, with AI-assisted editing.",
    ],
    impact: [
      "Runs a live subscription business, from the sales page to the monthly charge.",
      "Keeps the money-critical path running unattended — recurring billing, dunning, retries, and reconciliation.",
      "Funnels, ads, finance, and bookings live in one place, built around how the business actually operates.",
    ],
    // Media re-captured 2026-07-19 from the live hub (hub.stayyoung.live) in
    // MEMBER/operator view — dev "Report Bug / Suggest Feature" buttons hidden,
    // no customer-PII screens (subscriptions/finance/billing/meet skipped). Leads
    // with the two builders (they're the differentiators): the AI funnel editor
    // (chat + live preview) and the visual automation canvas. The automation shot
    // uses a production automation (POST → broadcast.stayyoung.live), NOT a
    // localhost/test one. Card + hero are a held-still slide carousel through
    // editor → automation → fleet → launcher (a horizontal slide at a *fixed*
    // zoom — "flipping through the platform"); no pan/drag (it read as aimless).
    screenshots: [
      { src: "/work/stayyoung-platform/recovery.png", phoneSrc: "/work/stayyoung-platform/card-recovery.png", alt: "StayYoung platform — failed payments: who will be charged again, who got a reminder, and how much was recovered", frame: "browser", ready: true, demoData: true },
      { src: "/work/stayyoung-platform/ai-funnel-editor.png", alt: "StayYoung platform — the AI funnel editor: describe a change in chat and see it applied live on the sales page", frame: "browser", ready: true },
      { src: "/work/stayyoung-platform/automation-builder.png", alt: "StayYoung platform — the automation builder: a visual trigger → webhook → exit workflow on a flow canvas", frame: "browser", ready: true },
      { src: "/work/stayyoung-platform/fleet.png", alt: "StayYoung platform — the agents screen: a chart of the agents and their roles", frame: "browser", ready: true },
      { src: "/work/stayyoung-platform/launcher.png", alt: "StayYoung platform — the app suite: funnels, AI, finance, and bookings in one place", frame: "browser", ready: true },
    ],
    // The recovery screen on invented customers, rendered outside the hub
    // (.demo/recovery). Its four figures stay readable at card size.
    cardImage: {
      src: "/work/stayyoung-platform/card-recovery.png",
      alt: "Failed-payment recovery: subscriptions at risk, recovered, and the recovery rate",
      demoData: true,
    },
    preview: {
      mp4: "/work/stayyoung-platform/platform-tour-v2.mp4",
      webm: "/work/stayyoung-platform/platform-tour-v2.webm",
      poster: "/work/stayyoung-platform/platform-tour-v2-poster.png",
      alt: "A tour of the StayYoung platform — the AI funnel editor, the automation builder, the agents screen, and the app suite",
    },
  },
  {
    slug: "apartment-finder",
    title: "Apartment Finder",
    kicker: "Rentals, with the noise around them",
    tagline:
      "Shows every rental on a map with the noise and construction around it, and sends a message when a good match comes up.",
    year: "2026",
    role: "Solo build",
    showRole: true,
    group: "own",
    demoData: true,
    stack: ["Python", "Claude", "Leaflet", "OpenStreetMap", "Telegram"],
    published: true,
    problem:
      "A listing won’t tell you there’s a building site across the street or a main road under the window. And good apartments go fast.",
    build: [
      "A map of roads, schools, building sites and permits, with a noise score for every apartment. The score is an estimate based on distance, not a measurement.",
      "A check of the asking price against similar apartments in the area.",
      "An instant message for a strong match, and one evening summary for the rest.",
      "It learns what I like from my ratings, and from what I write back to the bot.",
    ],
    impact: ["Built for my own apartment search in autumn 2026. A personal tool, not a public service."],
    // Captured 2026-12-29: the tool's own map page and message template, with an
    // invented neighbourhood and invented apartments.
    screenshots: [
      { src: "/work/apartment-finder/map.png", phoneSrc: "/work/apartment-finder/map-phone.png", alt: "The map: apartments by price, with noisy areas marked around them", frame: "browser", ready: true },
      { src: "/work/apartment-finder/alert.png", alt: "Alerts for two apartments: price, noise, match and what’s good about them", frame: "phone", ready: true },
      { src: "/work/apartment-finder/summary.png", alt: "The evening summary: five apartments on one line each", frame: "phone", ready: true },
    ],
    cardImage: { src: "/work/apartment-finder/card-map.png", alt: "The noise map: areas around roads, building sites and a school, with a score on every apartment" },
  },
  {
    slug: "dani",
    title: "Dani",
    kicker: "AI chief of staff",
    tagline:
      "An agent that gathers my business’s decisions, leads and content in one place, and asks before it writes or publishes.",
    year: "2026",
    role: "Solo build",
    showRole: true,
    group: "own",
    demoData: true,
    stack: ["Python", "Claude Code", "SQLite", "Telegram", "PWA"],
    published: true,
    problem:
      "Running a business alone scatters decisions across WhatsApp, notes and memory. I wanted one place that tells me what’s waiting today and does nothing behind my back.",
    build: [
      "Hebrew chat in Telegram and in a mobile app, over the same data.",
      "Scheduled tasks that can each be switched on or off.",
      "An approval screen that shows exactly what will be published before I approve.",
      "An isolation check before install, confirming the agent can’t reach files outside its scope.",
    ],
    impact: [
      "In active development. Some of the secretary and content tasks are switched on, such as call prep, follow-ups and post writing. Sales and paid ads are built but not switched on yet.",
    ],
    // Captured 2026-12-29 from Dani's local dev server with invented data. The
    // on/off states on the tasks screen match the real ones.
    screenshots: [
      { src: "/work/dani/home.png", alt: "Dani’s home screen: what’s waiting today", frame: "phone", ready: true },
      { src: "/work/dani/decision.png", alt: "Approval screen: the full post, before it’s approved", frame: "phone", ready: true },
      { src: "/work/dani/tasks.png", alt: "Dani’s scheduled tasks, each with its own switch", frame: "phone", ready: true },
    ],
    cardShots: [{ src: "/work/dani/home.png", alt: "Dani’s home screen: what’s waiting today" }],
  },
  {
    slug: "brain",
    title: "The Brain",
    kicker: "My business’s memory, in Obsidian",
    tagline:
      "Calls, decisions and projects in one place, which I read from and so do my agents.",
    year: "2026",
    role: "Solo build",
    showRole: true,
    group: "own",
    stack: ["Obsidian", "Markdown", "Claude Code", "Codex", "Python", "Git"],
    published: true,
    problem:
      "What was agreed on a call stays in someone’s head, and what I decided with one agent never reaches the next. Every new chat with AI starts from zero.",
    build: [
      "A call becomes a summary, and then a proposal: what to change, in which note, and why.",
      "Nothing from a call is written without my approval. Only the status of my projects updates by itself, from the code.",
      "Over 400 linked notes in Obsidian. The map below is their real structure, with the names removed.",
      "Claude Code, Codex and Dani read the same notes, so I don’t have to explain everything again.",
      "I also built the same idea as a plugin for Claude Code, called mind.",
    ],
    impact: ["In use every day. A personal tool, not a public service."],
    // Captured 2026-12-30. The map: Obsidian's graph of a copy that holds only
    // the links between notes, no names or text. The two notes are invented.
    screenshots: [
      { src: "/work/brain/graph.png", phoneSrc: "/work/brain/graph-phone.png", alt: "The map of notes in Obsidian: hundreds of dots colored by folder, with the links between them", frame: "browser", ready: true },
      { src: "/work/brain/proposal.png", phoneSrc: "/work/brain/proposal-phone.png", alt: "A proposal after a call: two changes to notes, each with what was agreed and a box to approve", frame: "browser", ready: true, demoData: true },
      { src: "/work/brain/note.png", phoneSrc: "/work/brain/note-phone.png", alt: "A client note: what was agreed, what’s still open, and links to related notes", frame: "browser", ready: true, demoData: true },
    ],
    cardImage: {
      src: "/work/brain/card.png",
      alt: "Part of the map of notes: colored dots and the links between them",
    },
  },
  {
    slug: "bookkeeping-agent",
    title: "Bookkeeping Agent",
    kicker: "From a receipt to an accountant-ready package",
    tagline:
      "Snap a receipt or get it by email, and at month’s end there’s a tidy package for the accountant.",
    year: "2026",
    role: "Solo build",
    showRole: true,
    group: "own",
    demoData: true,
    stack: ["TypeScript", "React", "Supabase", "PostgreSQL", "Edge Functions", "Claude API", "Telegram", "Gmail API"],
    published: true,
    problem:
      "Receipts arrive on paper, by email and from websites. At month’s end someone has to find, sort and send them all.",
    build: [
      "Intake from a Telegram photo, a Gmail scan or a manual upload.",
      "Claude reads the vendor, amount, VAT and category. Anything that needs checking waits for approval.",
      "A Hebrew dashboard: VAT status, income against expenses, and what’s missing to close the month.",
      "A monthly package with the documents and an Excel file.",
    ],
    impact: ["Running for my own business since July 2026. It doesn’t issue invoices."],
    // Captured 2026-12-29 from the dashboard running locally against a mock
    // server: every name and amount is invented.
    screenshots: [
      { src: "/work/bookkeeping-agent/overview.png", phoneSrc: "/work/bookkeeping-agent/overview-phone.png", alt: "Monthly overview: VAT status, income against expenses, and what’s missing", frame: "browser", ready: true },
      { src: "/work/bookkeeping-agent/documents.png", phoneSrc: "/work/bookkeeping-agent/documents-phone.png", alt: "The document list, with vendor, amount and category", frame: "browser", ready: true },
      { src: "/work/bookkeeping-agent/packages.png", phoneSrc: "/work/bookkeeping-agent/packages-phone.png", alt: "The monthly packages for the accountant", frame: "browser", ready: true },
    ],
    // The same overview in a narrow window, so the sums are legible on the card.
    cardImage: {
      src: "/work/bookkeeping-agent/card.png",
      alt: "Monthly overview of income, expenses and VAT",
    },
  },
  {
    slug: "shopping-agent",
    title: "Shopping Agent",
    kicker: "Finds clothes in my size and taste",
    tagline:
      "You tell it what you’re after, and it comes back with a suggested cart: price, size, link, and why each item suits you.",
    year: "2026",
    role: "Solo build",
    showRole: true,
    group: "own",
    demoData: true,
    stack: ["Python", "Claude Agent SDK", "Playwright", "SQLite", "Telegram"],
    published: true,
    problem:
      "Buying clothes online is mostly searching: which shop, which size, and whether it goes with what’s already in the closet.",
    build: [
      "A getting-to-know-you chat about style, colors and sizes, plus reading clothing labels from a photo.",
      "A suggested cart with a reason for every item. Prices come only from the product page, and anything it couldn’t verify is marked.",
      "A weekly pick of up to three items, and an alert when the price of something I liked drops.",
      "The agent never buys. It opens pages and reads them, and I do the buying.",
    ],
    impact: ["Running for me since December 2026. A personal tool, not a public service."],
    // Captured 2026-12-29: the agent's own message templates with invented
    // products and an invented shop, in a plain chat frame.
    screenshots: [
      { src: "/work/shopping-agent/cart.png", alt: "A request for summer clothes, and the suggested cart with prices, sizes and reasons", frame: "phone", ready: true },
      { src: "/work/shopping-agent/label.png", alt: "A photo of a jeans label, and the agent saving the size and cut", frame: "phone", ready: true },
      { src: "/work/shopping-agent/price.png", alt: "A price-drop alert, then a question about how the item fits", frame: "phone", ready: true },
    ],
    cardShots: [
      { src: "/work/shopping-agent/cart.png", alt: "A request for summer clothes, and the suggested cart with prices, sizes and reasons" },
      { src: "/work/shopping-agent/label.png", alt: "A photo of a jeans label, and the agent saving the size and cut" },
      { src: "/work/shopping-agent/price.png", alt: "A price-drop alert, then a question about how the item fits" },
    ],
  },
];

export const publishedProjects = projects.filter((p) => p.published);

/** Published projects only, so a hidden entry 404s on its direct URL too. */
export function getProject(slug: string, list: Project[] = projects): Project | undefined {
  return list.find((p) => p.published && p.slug === slug);
}
