import type { MetadataRoute } from "next";
import { WORLDS } from "@/data/worlds";
import { LESSONS } from "@/data/lessons";

export default function sitemap(): MetadataRoute.Sitemap {
  const baseUrl = process.env.NEXT_PUBLIC_APP_URL || "https://codeverse-learn.vercel.app";

  const staticRoutes = [
    "",
    "/features",
    "/curriculum",
    "/certifications",
    "/login",
    "/signup",
    "/dashboard",
    "/paths",
    "/learn",
    "/examples",
    "/explore",
    "/arcade",
    "/mistakes",
    "/portfolio",
    "/teacher",
    "/jobs",
    "/reels",
    "/practice",
    "/interviews",
    "/playground",
    "/challenges",
    "/revision",
    "/ai-tutor",
    "/projects",
    "/leaderboard",
    "/achievements",
  ].map((route) => ({
    url: `${baseUrl}${route}`,
    lastModified: new Date(),
    changeFrequency: "weekly" as const,
    priority: route === "" ? 1 : 0.8,
  }));

  const worldRoutes = WORLDS.map((w) => ({
    url: `${baseUrl}/learn/${w.slug}`,
    lastModified: new Date(),
    changeFrequency: "weekly" as const,
    priority: 0.7,
  }));

  const lessonRoutes = LESSONS.map((l) => ({
    url: `${baseUrl}/lesson/${l.id}`,
    lastModified: new Date(),
    changeFrequency: "monthly" as const,
    priority: 0.7,
  }));

  return [...staticRoutes, ...worldRoutes, ...lessonRoutes];
}
