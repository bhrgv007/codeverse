import type { Metadata } from "next";
import "./globals.css";
import { CodeVerseProvider } from "@/components/providers/CodeVerseProvider";

export const metadata: Metadata = {
  title: {
    default: "CodeVerse — Learn Visually. Think in Code. Build AI.",
    template: "%s | CodeVerse",
  },
  icons: {
    icon: "/icon.svg",
    shortcut: "/icon.svg",
    apple: "/icon.svg",
  },
  description:
    "The interactive multilingual Programming, Computer Science, Python, DSA, System Design, Certifications & AI/ML learning platform. 37 animated isometric icons, 6 native languages, AI tutor, Arcade games, and a zero-dependency Rust core.",
  keywords: [
    "CodeVerse",
    "Learn programming in Telugu",
    "Python in Telugu",
    "DSA in Telugu",
    "AI ML Telugu",
    "Computer Science Telugu",
  ],
  openGraph: {
    title: "CodeVerse — Learn Visually. Think in Code. Build AI.",
    description:
      "Master Computer Science, Python, DSA, System Design, Certifications & AI in English, Telugu, Hindi, Tamil, Kannada & Malayalam.",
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
