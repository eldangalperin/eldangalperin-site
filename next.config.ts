import type { NextConfig } from "next";

/** A link inside the site: it keeps the language of the page it is on. */
const fromThisSite = { type: "header", key: "sec-fetch-site", value: "same-origin" } as const;
const pickedLanguage = { type: "cookie", key: "lang_choice" } as const;

const nextConfig: NextConfig = {
  // The footer's "last updated" month, fixed at build time.
  env: { BUILD_MONTH: new Date().toISOString().slice(0, 7) },
  experimental: {
    // Cross-fade navigations (home ↔ case study) via the View Transitions API.
    viewTransition: true,
    // Two root layouts (English, Hebrew), so no single layout can host a 404.
    globalNotFound: true,
  },
  async redirects() {
    return [
      // Case studies removed 2026-12; old links land on the home page.
      { source: "/work/whatsapp-assistant", destination: "/", permanent: false },
      { source: "/work/spaceship-simulator-jarvis", destination: "/", permanent: false },
      { source: "/he/work/spaceship-simulator-jarvis", destination: "/he", permanent: false },
      // Arriving at the home page only: whoever picked Hebrew (on this site or the old one), or
      // has it first in the browser, gets /he. Picking English always wins.
      { source: "/", has: [{ type: "cookie", key: "lang_choice", value: "he" }], missing: [fromThisSite], destination: "/he", permanent: false },
      { source: "/", has: [{ type: "cookie", key: "locale", value: "he" }], missing: [pickedLanguage, fromThisSite], destination: "/he", permanent: false },
      { source: "/", has: [{ type: "header", key: "accept-language", value: "(?:he|iw)(?:[-,;].*)?" }], missing: [pickedLanguage, fromThisSite], destination: "/he", permanent: false },
    ];
  },
};

export default nextConfig;
