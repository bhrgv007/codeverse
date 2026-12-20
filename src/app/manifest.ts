import type { MetadataRoute } from "next";

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: "CodeVerse — Multilingual CS & AI",
    short_name: "CodeVerse",
    description:
      "Learn Visually. Think in Code. Build AI. 23 Worlds, 37 animated isometric icons, AI Certifications Hub, 4 Arcade games, 6 native languages & zero-dependency Rust core.",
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
