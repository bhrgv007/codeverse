# CodeVerse

> **"Learn in Telugu. Think in Code. Build in English."**

CodeVerse is a Telugu-first Computer Science, Python, DSA, Software Engineering, and AI/ML learning platform built with **Next.js (App Router)**, **React**, **TypeScript**, **Tailwind CSS**, **Framer Motion**, and **Supabase PostgreSQL**.

## Core Features

- **Strict Language Separation**: English UI, navigation, settings, and technical terminology; ~80% natural conversational Telugu explanations paired with interview-ready English definitions.
- **10 Core Learning Worlds + 8 Optional Advanced Tracks**: CS Fundamentals, Python, OOP, DSA, Databases/SQL, Web & Backend, Software Engineering, Math for AI, AI/ML, and Generative AI & AI Engineering.
- **Standard 17-Part Lesson Format**: Objectives, Telugu narration & audio sync, English definition, real-life analogy, inline SVG diagrams, step-by-step breakdown, code + output, line-by-line Telugu explanation, common mistakes, memory notes, quick revision, interactive coding challenge, quiz, interview Q&As, practical application, and completion XP.
- **Telugu Audio Engine**: Play/Pause, Replay, speed selector (0.75x–1.5x), paragraph highlighting, transcript drawer, resume position saving, and honest text-only fallback.
- **Interactive Python Playground**: Browser-based safe sandbox with line numbers, stdin/stdout/stderr, expected output verification, and a server-side proxy route (`/api/code/execute`) ready for external sandbox providers.
- **AI Telugu Teacher (`/ai-tutor`)**: Secure server-side `/api/ai/tutor` endpoint with rate limiting and Zod validation, backed by OpenAI when `OPENAI_API_KEY` is configured and an honest bilingual fallback otherwise.
- **Gamification Engine**: XP, 9-tier Level ladder (`Beginner` → `Master`), streaks, 9 unlockable achievements, timed Boss Battles, and privacy-respecting Leaderboards.
- **Revision Center & Flashcards**: 2-minute notes, bookmarks, search, spaced-repetition flashcards, and downloadable Markdown revision sheets.
- **Project-Based Learning**: Guided Beginner, Intermediate, and Advanced projects including a RAG Telugu Chatbot and AI Coding Agent.
- **Admin CMS (`/admin`)**: Worlds, courses, Markdown lesson editor, question bank, and learner analytics.

## Local Development

```bash
npm install
cp .env.example .env.local
npm run dev
```

Open [http://localhost:3000](http://localhost:3000). The app works immediately in local browser mode (with `localStorage` persistence) even before external API keys are configured.

## Environment Variables

See `.env.example` for all supported variables:

| Variable | Scope | Purpose |
| --- | --- | --- |
| `NEXT_PUBLIC_SUPABASE_URL` | Public | Supabase project URL |
| `NEXT_PUBLIC_SUPABASE_ANON_KEY` | Public | Supabase anonymous key |
| `SUPABASE_SERVICE_ROLE_KEY` | Server only | Admin server operations (never expose to client) |
| `OPENAI_API_KEY` | Server only | Live OpenAI responses for `/api/ai/tutor` |
| `OPENAI_MODEL` | Server only | Optional model override (default `gpt-4o-mini`) |
| `TTS_API_KEY` | Server only | Optional cloud Telugu Text-to-Speech provider key |
| `CODE_EXECUTION_API_URL` | Server only | External isolated sandbox endpoint |
| `CODE_EXECUTION_API_KEY` | Server only | External sandbox API key |
| `NEXT_PUBLIC_APP_URL` | Public | Production URL for SEO sitemap/robots |

## Supabase Setup

1. Create a new project at [supabase.com](https://supabase.com).
2. Open the **SQL Editor** and run `supabase/migrations/001_initial_schema.sql` to create all 27 tables, indexes, triggers, and Row Level Security policies.
3. Run `supabase/seed.sql` to populate the 10 Core Worlds and 9 Achievements.
4. Enable **Email/Password** authentication under **Authentication → Providers**.
5. Create a private Storage bucket named `lesson-audio` for uploaded Telugu audio narrations.
6. Copy your Project URL and anon key into `.env.local` (and Vercel project environment variables).

## Deploying to Vercel

1. Push this repository to GitHub.
2. Import the repository in [Vercel](https://vercel.com/new).
3. Add the environment variables listed above in **Project Settings → Environment Variables**.
4. Deploy with the default Next.js preset (`npm run build`).
5. Update `NEXT_PUBLIC_APP_URL` and Supabase **Redirect URLs** to your production domain.
