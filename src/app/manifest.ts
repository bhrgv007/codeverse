import type { MetadataRoute } from "next";

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: "CodeVerse — Telugu-First CS & AI",
    short_name: "CodeVerse",
    description:
      "Learn in Telugu. Think in Code. Build in English. 20 Worlds covering Python, DSA, System Design, Google ADK, and AI Engineering.",
    start_url: "/dashboard",
    display: "standalone",
    background_color: "#090b10",
    theme_color: "#5b6ef5",
    icons: [],
  };
}
