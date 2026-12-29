import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  experimental: {
    // Cross-fade navigations (home ↔ case study) via the View Transitions API.
    viewTransition: true,
  },
  async redirects() {
    return [
      // Case study removed 2026-12; old links land on the home page.
      { source: "/work/whatsapp-assistant", destination: "/", permanent: false },
    ];
  },
};

export default nextConfig;
