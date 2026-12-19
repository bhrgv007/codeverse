# Product

<!-- impeccable:product-schema 1 -->

## Platform

web

## Users

1. Complete Telugu-speaking beginners with zero programming background who want to learn computer science and upskill from scratch.
2. College CS students in India preparing for technical coding interviews (DSA, OOP, SQL, System Design) in English.
3. Self-taught Telugu developers transitioning into Software Engineering and AI/ML Engineering roles.

## Product Purpose

CodeVerse helps learners go from zero programming knowledge to Python Developer, Software Engineer, and AI/ML Engineer through gamified, bite-sized and deep interactive learning — with natural conversational explanations, audio narration, coding practice, quizzes, flashcards, projects, and AI mentorship.

## Positioning

Strict language separation paired with reel-style accessibility: the entire interface, navigation, code keywords, and interview definitions stay in crisp English (building real workplace fluency), while explanations use ~80% natural conversational Telugu + ~20% English technical terms, voiced with neural Telugu TTS (`te-IN-ShrutiNeural` / `te-IN-MohanNeural`). The curriculum and content schema are intentionally decoupled from UI components so additional native Indian languages can be added in the future without rewriting the application.

## Operating Context

- Learners study on both mobile phones (quick 60-second Concept Reels, audio listening, flashcards, revision) and desktop screens (interactive Python playground, side-by-side line-by-line code explanations, Boss Battles, Admin CMS).
- Code is hosted on GitHub (`bhrgv007/codeverse-telugu`) and deployed on Vercel (`https://codeverse-telugu.vercel.app`).
- Supports Supabase PostgreSQL (27 tables with RLS) when configured, with seamless local browser persistence (`localStorage`) for instant zero-config exploration.

## Capabilities and Constraints

- 10 Core Learning Worlds + 8 Optional Advanced Tracks; 17-part Standard Lesson Format.
- Dedicated `/reels` 60-Second Telugu micro-lesson feed and in-lesson `60s Reel Mode`.
- Microsoft Edge Neural Telugu TTS (`/api/tts`) with Web Speech API and text-only fallbacks.
- Browser-based safe Python sandbox (never executes arbitrary user code on the Next.js server); external sandbox proxy (`/api/code/execute`) ready when configured.
- AI Telugu Teacher (`/ai-tutor`) via rate-limited server route (`/api/ai/tutor`) with OpenAI support and honest bilingual fallback.
- Gamification: XP, 9-tier level ladder (`Beginner` → `Master`), streaks, 9 achievements, timed Boss Battles, privacy-respecting leaderboard.
- Admin CMS (`/admin`) decoupled from content layer to scale curriculum and future native-language packs.
- Undecided / pending configuration: Supabase production credentials, `OPENAI_API_KEY`, external code execution API key, and multi-language packs beyond Telugu.

## Brand Commitments

- Name: **CodeVerse**
- Tagline: **"Learn in Telugu. Think in Code. Build in English."**
- Voice: Warm, encouraging, conversational mentor — never formal textbook prose, never shaming beginners.

## Evidence on Hand

- Live Next.js 15 App Router web app with 34+ routes (`src/app/`), 14+ rich bilingual lessons across all 10 Core Worlds (`src/data/lessons*.ts`), 8 guided projects (`src/data/projects.ts`), 8-format quiz bank (`src/data/quizzes.ts`), revision notes & flashcards (`src/data/revision.ts`).
- SQL schema & seed data (`supabase/migrations/001_initial_schema.sql`, `supabase/seed.sql`).
- Do not fabricate real user testimonials, live student counts, or external API availability when keys are unset.

## Product Principles

1. **Understand in your native language, build in English:** Never translate code keywords or standard CS terminology; keep interview definitions in crisp English.
2. **Reel-speed intuition, engineer-level depth:** Every concept opens with a fast, relatable everyday analogy before unfolding into code, mistakes, and interview Q&As.
3. **Honest integrations:** Never fake AI, audio, or code execution status; clearly label fallback modes vs configured cloud providers.
4. **Reward mastery, not clicks:** Gamification ties XP, levels, and badges to real comprehension, challenges, and consistency.
5. **Extensible multi-language architecture:** Keep learning content decoupled from UI so future native language tracks plug into the same platform cleanly.

## Accessibility & Inclusion

- Dark-first high-contrast palette with full light-mode support (`data-theme`).
- Semantic HTML, keyboard shortcuts (`⌘K` global search, `ESC` dismiss), accessible form labels, ARIA live toast region.
- Crisp Telugu script rendering (`Noto Sans Telugu`) with comfortable line height (`1.8`) for reading while listening.
- Responsive mobile-first layout with zero horizontal overflow and touch-friendly controls.
