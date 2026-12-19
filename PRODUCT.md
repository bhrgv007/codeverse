# Product

<!-- impeccable:product-schema 1 -->

## Platform

web

## Users

1. Complete Telugu-speaking beginners with zero programming background who want to learn computer science and upskill from scratch.
2. College CS students in India preparing for technical coding interviews (DSA, OOP, SQL, System Design) in English.
3. Self-taught Telugu developers transitioning into Software Engineering and AI/ML Engineering roles.

## Product Purpose

CodeVerse helps learners go from zero programming knowledge to Python Developer, Software Engineer, and AI/ML Engineer through gamified, bite-sized and deep interactive learning — with natural conversational explanations, audio narration, coding practice, quizzes, flashcards, projects, and open-source AI mentorship.

## Positioning

A **100% open-source** learning platform combining strict language separation with reel-style accessibility: the entire interface, navigation, code keywords, and interview definitions stay in crisp English (building real workplace fluency), while explanations use ~80% natural conversational Telugu + ~20% English technical terms. Curriculum content is intentionally decoupled from UI components so additional native Indian languages (`hi`, `ta`, `kn`, `ml` registered in `src/lib/locales.ts`) can plug in without rewriting application code.

## Operating Context

- **Devices & PWA:** Learners study on mobile phones (vertical 60-second Concept Reels, audio listening, flashcards, revision) and desktop screens (interactive Python playground, side-by-side line-by-line code explanations, timed Boss Battles, Admin CMS). Ships as an installable Progressive Web App (`src/app/manifest.ts`).
- **Hosting:** Source hosted on GitHub (`bhrgv007/codeverse-telugu`) with GitHub Actions CI (`.github/workflows/ci.yml`: `typecheck`, `test`, `build`) and deployed on Vercel (`https://codeverse-telugu.vercel.app`).
- **Persistence Boundary:** Supports Supabase PostgreSQL (Apache-2.0, 27 tables with Row Level Security [RLS] in `supabase/migrations/001_initial_schema.sql`) when configured. Without Supabase env vars, progress persists locally in browser `localStorage` (~5 MB quota) for zero-config exploration. Automatic migration/merge of historical `localStorage` progress upon first Supabase sign-in is **not yet implemented**; `src/lib/supabase/sync.ts` syncs incremental lesson completions and bookmarks once signed in via Supabase.

## Capabilities and Constraints

- **Curriculum (20 / 20 Worlds Complete):** 10 Core Learning Worlds (`w-1`–`w-10`) + 10 Advanced/Pro Worlds (`w-11`–`w-20`, including World 19: Google ADK Multi-Agent Systems & World 20: System Design / Real-Life Production Incidents).
- **17-Part Standard Lesson Format:** Objectives, Telugu explanation, English definition, real-life analogy, interactive clickable architecture diagram (`ConceptDiagram.tsx`), step-by-step guide, code example & output, line-by-line Telugu breakdown, common mistakes, memory notes, quick revision, coding challenge, inline quiz, interview Q&As, practical application, audio narration, and XP completion action.
- **Concept Reels:** Dedicated `/reels` vertical micro-lesson feed and in-lesson `60s Reel Mode` modal (Hook → Everyday Analogy → 3-Line Code → English Interview Takeaway + voiceover).
- **Open-Source Telugu Audio (`/api/tts`):** 3-tier fallback chain — (1) self-hosted AI4Bharat `indic-parler-tts` / Piper Telugu via `INDIC_TTS_URL` (`X-TTS-Provider: indic-tts`), (2) MIT-licensed `msedge-tts` (`te-IN-ShrutiNeural` / `te-IN-MohanNeural`), (3) browser Web Speech API / text-only fallback. Player supports Play, Pause, Resume, Stop, seekable scrubber (`currentTime / duration`), `0.75x–1.5x` speed, and transcript sync. Audio is synthesized on demand with 24h HTTP cache headers and in-memory client blob caching; 15s synthesis timeout and 25 req/min IP rate limit apply.
- **Code Execution (`/playground` & `/api/code/execute`):** Safe client-side Python subset interpreter (`src/lib/python-sandbox.ts`, step-capped at 4,000 steps; supports core syntax, loops, lists, dicts, functions, recursion, **not** full CPython stdlib, `class`, `import`, or `try/except`). Arbitrary user code is **never** executed on the Next.js server. Optional external isolated sandbox proxy (`/api/code/execute`, e.g. `Judge0 CE` / `Piston`, 8s timeout, 10 req/min IP rate limit) returns HTTP `503` when `CODE_EXECUTION_API_URL` / `CODE_EXECUTION_API_KEY` are unset.
- **Open-Source AI Tutor (`/ai-tutor` & `/api/ai/tutor`):** Rate-limited server route (15 req/min per IP, Zod-validated 1–2,000 char prompts, 750-token cap). Priority chain: (1) self-hosted Ollama / vLLM / llama.cpp (`OLLAMA_BASE_URL`, `OLLAMA_MODEL`), (2) OpenRouter open-weight models (`OPENROUTER_API_KEY`, default `meta-llama/llama-3.3-70b-instruct:free`), (3) built-in zero-AI bilingual rule-based tutor (`local-fallback`). UI badge explicitly labels which provider answered.
- **Gamification:** XP earned on completions, 9-tier level ladder (`Beginner` → `Master`), daily/longest streaks, 9 achievements (`src/data/gamification.ts`), timed **Boss Battles** (countdown end-of-module quizzes requiring ≥60% to pass), and a leaderboard with `public` / `friends` / `private` visibility controls (hides user completely when `private`).
- **Admin CMS & Security (`/admin/*`):** Decoupled content management screens protected by `src/middleware.ts` (checks Supabase Auth + `profiles.role === "admin"`). **Important preview-mode caveat:** when `isSupabaseConfigured()` is false (missing, placeholder, or non-HTTPS Supabase URL), `src/middleware.ts` passes `/admin/*` requests through unauthenticated so reviewers can explore local demo mode.
- **Observability:** `GET /api/health` returns safe boolean integration flags only (never exposes secret values), surfaced in `/settings`.

### Optional Runtime Integrations (`.env.example`)
- Supabase: `NEXT_PUBLIC_SUPABASE_URL` (requires `https://`), `NEXT_PUBLIC_SUPABASE_ANON_KEY`, `SUPABASE_SERVICE_ROLE_KEY`
- Open-Source AI: `OLLAMA_BASE_URL` / `OLLAMA_MODEL`, `OPENROUTER_API_KEY` / `OPENROUTER_MODEL`
- Open-Source TTS: `INDIC_TTS_URL`
- Isolated Code Sandbox: `CODE_EXECUTION_API_URL`, `CODE_EXECUTION_API_KEY`

### Open Product Decisions / Future Scope
- Multi-language lesson content packs beyond Telugu (`hi`, `ta`, `kn`, `ml` slots defined in `src/lib/locales.ts`).
- Full in-browser CPython WebAssembly runtime (Pyodide) for `numpy`/OOP/generators.
- Historical `localStorage` → Supabase migration flow on first sign-in.

## Brand Commitments

- Name: **CodeVerse**
- Tagline: **"Learn in Telugu. Think in Code. Build in English."**
- Voice: Warm, encouraging, conversational mentor — never formal textbook prose, never shaming beginners.
- Ecosystem: 100% open-source plugins, frameworks, and optional self-hostable integrations.

## Evidence on Hand

- Live **Next.js 15** (`^15.2.0`) + **React 19** + **TypeScript** + **Tailwind CSS v4** App Router web app with 34+ routes (`src/app/`).
- **33 bilingual lessons** covering all **20 worlds** (`src/data/lessons*.ts`).
- **11 guided projects** including 3 Capstones (`src/data/projects.ts`).
- **28 unique quiz questions** across 8 formats: `mcq`, `true_false`, `fill_blank`, `output_prediction`, `find_bug`, `arrange_code`, `write_code`, `scenario` (`src/data/quizzes*.ts`).
- **16 revision notes** and **14 spaced-repetition flashcards** (`src/data/revision*.ts`).
- SQL schema & seed data (`supabase/migrations/001_initial_schema.sql`, `supabase/seed.sql`).
- Verification suite: `npm test` (`tests/codeverse.test.mjs`, `node --test`), `npm run typecheck`, GitHub Actions CI (`.github/workflows/ci.yml`), and Impeccable static checks (`impeccable detect`).

## Product Principles

1. **Understand in your native language, build in English:** Never translate code keywords or standard CS terminology; keep interview definitions in crisp English.
2. **Reel-speed intuition, engineer-level depth:** Every concept opens with a fast, relatable everyday analogy before unfolding into interactive diagrams, code, mistakes, and interview Q&As.
3. **Honest integrations:** Never fabricate user testimonials, live student counts, or external AI/audio/sandbox availability when keys are unset; clearly label fallback modes vs. connected cloud providers.
4. **Reward mastery, not clicks:** Gamification ties XP, levels, and badges to real comprehension, challenges, and consistency.
5. **Extensible multi-language & open-source architecture:** Keep learning content decoupled from UI and avoid proprietary vendor lock-in.

## Non-Goals

- Executing arbitrary untrusted user code directly on the Next.js server.
- Locking core learning flows behind paid proprietary AI or TTS SaaS APIs.
- Shipping unverified multi-language translations before native-speaker review.

## Key Architectural Trade-offs

- **Open-source AI/TTS chain (`Ollama` / `OpenRouter` / `INDIC_TTS_URL` / `msedge-tts`) over proprietary APIs:** Keeps platform self-hostable and free-tier friendly; trades guaranteed commercial SLA for flexibility and zero vendor lock-in.
- **Browser Python subset + optional `Judge0 CE` / `Piston` proxy over server-side `exec`:** Eliminates remote-code-execution risk on Vercel serverless; trades full stdlib/NumPy support in zero-config mode for immediate safe execution.
- **Dual `localStorage` + Supabase architecture over mandatory login:** Enables instant zero-config exploration; trades automatic cross-device sync for frictionless onboarding until Supabase credentials are set.

## Risks & Mitigations

- **`/admin/*` fail-open without Supabase:** If deployed to production without valid HTTPS Supabase env vars, admin routes remain accessible. *Mitigation:* Set production Supabase env vars before public launch; future hardening should fail closed when `NODE_ENV === "production"` unless an explicit demo flag is set.
- **`msedge-tts` availability (unofficial endpoint):** Upstream throttling or breaking changes could degrade Tier-2 voiceover. *Mitigation:* Support self-hosted `INDIC_TTS_URL` (AI4Bharat `indic-parler-tts` / Piper) as Tier 1 and gracefully fall back to browser Web Speech / text-only mode.
- **In-memory rate limiting on serverless:** `src/lib/rate-limit.ts` uses per-instance memory, which resets across cold starts on Vercel. *Mitigation:* Acceptable for initial Hobby/MVP load; move rate-limit buckets to Redis/Valkey for high-scale production.

## Accessibility & Inclusion

- Dark-first high-contrast palette with manual light/dark toggle persisted via `data-theme` (`dark` default).
- Semantic HTML, keyboard shortcuts (`⌘K` global search, `ESC` dismiss), `:focus-visible` outlines, accessible form labels, ARIA live toast region.
- Crisp Telugu script rendering (`Noto Sans Telugu`) paired with `DM Sans` and `JetBrains Mono` at comfortable Telugu line height (`1.85`).
- Responsive mobile-first layout with zero horizontal overflow, scrollable code blocks, and touch-friendly controls.
