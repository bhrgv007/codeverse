# CodeVerse

> **"Learn in Telugu. Think in Code. Build in English."**

CodeVerse is a **100% open-source**, Telugu-first Computer Science, Python, DSA, System Design, Google ADK, and AI Engineering learning platform built with **Next.js (App Router)**, **React**, **TypeScript**, **Tailwind CSS**, **Framer Motion**, and **Supabase PostgreSQL** (Apache-2.0).

## Highlights

- **Strict Language Separation**: English UI, navigation, settings, code keywords, and interview definitions paired with ~80% natural conversational Telugu explanations.
- **20 / 20 Worlds Complete**:
  - Core Worlds 1–10: CS Fundamentals, Python, OOP, DSA, Databases/SQL, Web & Backend, Software Engineering, Math for AI, AI/ML, Generative AI
  - Advanced Worlds 11–18: OS Internals, Computer Networks, Computer Architecture, Functional Programming, Concurrency/Python GIL, Cloud Architecture, Distributed Systems (CAP/Idempotency), Data Engineering (ELT/Parquet)
  - Pro Worlds 19–20: **Google ADK Multi-Agent Systems (`google/adk-python`)** & **System Design / Real-Life Production Incidents**
- **Concept Reels (`/reels`) & 60s Reel Mode**: Vertical bite-sized Telugu explanations with everyday analogy, 3-line code snippet, interview definition, and voiceover.
- **Interactive Clickable Architecture Diagrams**: Click any block inside a lesson diagram to inspect its Telugu + English explanation live.
- **Open-Source Voiceover (`/api/tts`)**: Supports self-hosted **AI4Bharat `indic-parler-tts` / Piper Telugu** (`INDIC_TTS_URL`), free zero-key **Microsoft Edge Neural Telugu** (`msedge-tts`, MIT), and Web Speech / text-only fallbacks — with full **Play / Pause / Resume / Stop** and seekable scrubber controls.
- **Open-Source AI Tutor (`/ai-tutor`)**: Supports self-hosted **Ollama / vLLM / llama.cpp** (`OLLAMA_BASE_URL`), **OpenRouter open-weight models** (`OPENROUTER_API_KEY`), and a **built-in zero-AI bilingual engine** so every feature works with or without an LLM key.
- **11 Hands-On Projects** including 3 portfolio-grade Capstones (Google ADK Research Team, Scalable URL Shortener, Telugu Voice-First RAG App).
- **28+ Quiz Questions, 16+ Revision Notes, 14+ Spaced-Repetition Flashcards** covering all 20 Worlds.
- **Security & PWA**: Server-side `/admin/*` protection (`src/middleware.ts`), Supabase Row Level Security (`supabase/migrations/001_initial_schema.sql`), browser-only Python sandbox (never executes user code on the Next.js server), `/api/health` live integration status, and installable PWA `manifest.ts`.

## Local Development

```bash
npm install
cp .env.example .env.local
npm run dev
```

## Verification & Tests

```bash
npm run typecheck
npm test
npm run build
```

GitHub Actions CI (`.github/workflows/ci.yml`) runs `typecheck`, `test`, and `build` automatically on every push to `main`.

## Open-Source Environment Variables

See `.env.example` for full details:

| Variable | Purpose |
| --- | --- |
| `NEXT_PUBLIC_SUPABASE_URL` / `NEXT_PUBLIC_SUPABASE_ANON_KEY` | Cloud or self-hosted Supabase Auth, PostgreSQL & Storage (Apache-2.0) |
| `OLLAMA_BASE_URL` / `OLLAMA_MODEL` | Self-hosted open-source LLM (`Ollama`, `vLLM`, `llama.cpp`) |
| `OPENROUTER_API_KEY` / `OPENROUTER_MODEL` | Optional open-weight models via OpenRouter (`meta-llama/llama-3.3-70b-instruct:free`) |
| `INDIC_TTS_URL` | Optional self-hosted native Telugu TTS (`AI4Bharat indic-parler-tts` or `Piper Telugu`) |
| `CODE_EXECUTION_API_URL` / `CODE_EXECUTION_API_KEY` | Optional isolated open-source code sandbox (`Judge0 CE` / `Piston`) |

## Supabase Setup

1. Create a project at [supabase.com](https://supabase.com) (or self-host Supabase).
2. Run `supabase/migrations/001_initial_schema.sql` (27 tables, UUID PKs, FKs, indexes, RLS).
3. Run `supabase/seed.sql` to populate worlds and achievements.
4. Add your Supabase env vars to `.env.local` and Vercel Project Settings.
