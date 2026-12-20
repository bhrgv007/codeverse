import type { Metadata } from "next";
import "./globals.css";
import { CodeVerseProvider } from "@/components/providers/CodeVerseProvider";

export const metadata: Metadata = {
  title: {
    default: "CodeVerse — Learn in Telugu. Think in Code. Build in English.",
    template: "%s | CodeVerse",
  },
  icons: {
    icon: "/icon.svg",
    shortcut: "/icon.svg",
    apple: "/icon.svg",
  },
  description:
    "The complete Telugu-first Programming, Computer Science, Python, DSA, Software Engineering, and AI/ML learning platform. Gamified lessons, interactive Python playground, Telugu audio explanations, and AI tutor.",
  keywords: [
    "CodeVerse",
    "Learn programming in Telugu",
    "Python in Telugu",
    "DSA in Telugu",
    "AI ML Telugu",
    "Computer Science Telugu",
  ],
  openGraph: {
    title: "CodeVerse — Learn in Telugu. Think in Code. Build in English.",
    description:
      "Master Computer Science, Python, DSA, Software Engineering & AI in conversational Telugu with English technical definitions.",
    type: "website",
    locale: "en_IN",
    siteName: "CodeVerse",
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" data-theme="light" suppressHydrationWarning>
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link
          href="https://fonts.googleapis.com/css2?family=DM+Sans:ital,opsz,wght@0,9..40,400..800;1,9..40,400..700&family=JetBrains+Mono:wght@400;600;700&family=Noto+Sans+Telugu:wght@400;500;600;700&display=swap"
          rel="stylesheet"
        />
      </head>
      <body className="min-h-screen antialiased selection:bg-[var(--accent-soft)] selection:text-[var(--text-primary)]">
        <CodeVerseProvider>{children}</CodeVerseProvider>
      </body>
    </html>
  );
}
