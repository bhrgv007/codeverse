import type { Metadata } from "next";
import "./globals.css";
import { CodeVerseProvider } from "@/components/providers/CodeVerseProvider";

const APP_URL = process.env.NEXT_PUBLIC_APP_URL || "https://codeverse-learn.vercel.app";

export const metadata: Metadata = {
  metadataBase: new URL(APP_URL),
  alternates: {
    canonical: "/",
  },
  title: {
    default: "CodeVerse — Learn to code in your language",
    template: "%s | CodeVerse",
  },
  icons: {
    icon: "/icon.svg",
    shortcut: "/icon.svg",
    apple: "/icon.svg",
  },
  description:
    "Learn Python, data structures and AI with narration in English, Telugu, Hindi, Tamil, Kannada, and Malayalam. Write code in your browser, get stuck, get hints, and build small projects. Free.",
  keywords: [
    "CodeVerse",
    "Learn programming in Telugu",
    "Python in Telugu",
    "DSA in Telugu",
    "AI ML Telugu",
    "Computer Science Telugu",
  ],
  openGraph: {
    title: "CodeVerse — Learn to code in your language",
    description:
      "Learn Python, data structures and AI with narration in 6 languages. Write code in your browser and build small projects.",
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
        <a
          href="#main-content"
          className="sr-only focus:not-sr-only focus:fixed focus:top-2 focus:left-2 focus:z-[100] focus:rounded-lg focus:bg-[var(--accent)] focus:px-4 focus:py-2 focus:text-xs focus:font-bold focus:text-white focus:shadow-lg"
        >
          Skip to main content
        </a>
        <CodeVerseProvider>
          <div id="main-content">{children}</div>
        </CodeVerseProvider>
      </body>
    </html>
  );
}
