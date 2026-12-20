import type { MetadataRoute } from "next";

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: "CodeVerse — Telugu-First CS & AI",
    short_name: "CodeVerse",
    description:
      "Learn in Telugu. Think in Code. Build in English. 23 Worlds covering Python, DSA, System Design, Netflix/Amazon/Facebook Teardowns, Google ADK, and AI Engineering.",
    start_url: "/dashboard",
    display: "standalone",
    background_color: "#f4ebe0",
    theme_color: "#d0683a",
    icons: [
      {
        src: "/icon.svg",
        sizes: "any",
        type: "image/svg+xml",
        purpose: "any",
      },
    ],
  };
}
