# Design: Deccan Engineering Fieldbook (UI Unslop + Advanced Learning Features)

**Date:** 2026-12-20  
**Status:** Draft — Pending Approval  
**Project:** `/root/codeverse` (currently branded *CodeVerse*; ready for future rename once chosen)

---

## 1. Intent & Why

CodeVerse already has strong curriculum depth (**23 worlds**, **22 Real-World Blueprints**, **11 live interactive diagram simulators**, **open-source AI & TTS fallback stack**), and recently adopted a Warm Paper editorial notebook default (`#F4EBE0` / `#F9F2E8` / `#1D1B18` / `#D0683A` / `#CFE3B2`).

However, **96 leftover `violet` / `cyan` / `indigo` / `slate-900` classes** remain across 15+ files, creating a split visual identity—half human-crafted editorial notebook, half generic dark-purple AI template. This design unifies the entire platform under one unmistakable aesthetic (**Deccan Engineering Fieldbook**) and adds differentiating, zero-key-required advanced features.

## 2. Goals, Non-Goals & Anti-Goals

### Goals
1. **Zero legacy AI-slop classes:** Eliminate all hardcoded `violet`, `indigo`, `cyan`, and dark-slate UI chrome across interactive pages (preserving intentional dark code editors/media modal framing).
2. **Tactile Fieldbook visual language:** Add subtle dot-grid headers, ink-hairline borders, ruled index accents, stamped completion marks, and crisp Warm Paper / Obsidian Dark parity using `globals.css` CSS custom properties.
3. **Interactive Skill Graph / Mastery Map (`/learn`):** Visual prerequisite & mastery overview connecting core CS → Python → DSA → System Design → Big Tech Teardowns (Netflix/Amazon/Facebook) → AI/ML → RAG → Google ADK.
4. **SM-2 Spaced-Repetition Due Queue (`/revision` + `/dashboard`):** Track review intervals (`again / hard / good / easy`), surface live due-card counts on `/dashboard`, and persist in `CodeVerseProvider` local/Supabase state.
5. **Line-by-Line Python Variable Tracer (`/playground`):** Lightweight, browser-only execution trace panel showing each variable assignment step-by-step alongside stdout (using existing `src/lib/python-sandbox.ts` safely — zero server-side code execution).
6. **Weak-Spot Drill Generator (`/practice`):** One-click 5-question focused quiz built dynamically from the learner's missed quiz topics (plus real-world teardown questions).

### Non-Goals
- **No product rename yet:** Wait until the user explicitly chooses a replacement brand name (e.g., *TarkaLab*, *SutraStack*, *Marga*, *Darpan*).
- **No proprietary APIs or paid services:** Maintain 100% open-source compliance (no OpenAI, Sarvam, or ElevenLabs keys).
- **No arbitrary server-side Python execution:** Keep tracing strictly client-side in the sandbox.

### Anti-Goals (Failure Conditions)
- Introducing new purple/blue neon gradients or glassmorphism slop.
- Breaking Warm Paper light or Obsidian dark contrast on any page.
- Adding fake progress/mock success states that aren't backed by `CodeVerseProvider` state.
- Breaking any of the existing **9/9** `tests/codeverse.test.mjs` checks, `impeccable detect`, or `npm run typecheck`.

## 3. Constraints
- Next.js 15 App Router + React + TypeScript + Tailwind CSS v4.
- Strict language separation: **English** UI/nav/buttons/code/interview definitions; **~80% natural conversational Telugu + ~20% English tech terms** for teaching explanations.
- Mobile-first responsiveness (`375px` safe, `min-w-0` on grid/flex containers holding code blocks).
- `impeccable detect --json src/` must return `[]` (0 findings).

## 4. Approaches Considered

| Approach | Summary | Trade-off | Decision |
| --- | --- | --- | --- |
| **A. Deccan Engineering Fieldbook** | Full Warm Paper + tactile notebook sweep (remove all 96 legacy violet/cyan/slate classes) + Skill Graph + SM-2 Due Queue + Python Variable Tracer + Weak-Spot Drill. | Higher scope (~15 UI files + 4 features), maximum differentiation and cohesion. | **Selected** |
| **B. Clean Minimal Studio** | Only strip legacy color classes to flat hairlines; no new advanced features. | Fast, low risk, but fails to differentiate or add advanced learning tools. | Rejected |
| **C. Split Dark-IDE + Editorial** | Dark IDE styling for coding/challenges paired with Warm Paper for lessons. | Dramatic for devs, but preserves the split-identity problem we're fixing. | Rejected |

## 5. Architecture & Builder Decisions

1. **Design Tokens (`src/app/globals.css`):**
   - Add subtle reusable utility classes: `.cv-dot-grid` (light/dark-aware CSS radial dot background for hero/header strips), `.cv-stamp` (ink-bordered completion stamp), and ensure `--accent`, `--accent-soft`, `--accent-text`, `--sage`, `--sage-ink`, `--border-subtle`, `--border-strong` cover every UI state.
   - Sweep remaining `violet`/`cyan`/`indigo`/`slate-900` classes in `AppShell.tsx`, `SearchModal.tsx`, `learn/page.tsx`, `learn/[courseSlug]/page.tsx`, `practice/page.tsx`, `challenges/page.tsx`, `ai-tutor/page.tsx`, `profile/page.tsx`, `login/page.tsx`, `leaderboard/page.tsx`, `admin/page.tsx`, and `worlds.ts` accent gradients.
2. **Skill Graph / Mastery Map (`src/components/learn/SkillGraph.tsx`):**
   - SVG/card progression map rendered cleanly inside `/learn` showing 5 learning tracks (*Foundations → Core Coding & DSA → Databases & Systems → Big Tech Teardowns → AI / RAG / Agents*) with live completion percentages from `progress.completedLessonIds` and direct links to each world.
3. **SM-2 Spaced-Repetition Due Queue (`src/app/revision/page.tsx` + `src/app/dashboard/page.tsx`):**
   - Add lightweight flashcard review schedule helper (`src/lib/srs.ts`) storing `{ intervalDays, dueAt, ease }` per flashcard ID in `localStorage` (keyed cleanly under `codeverse_srs_v1` so we avoid breaking existing Supabase/local progress schemas) and expose due-card count on `/dashboard` + rating buttons (`Again`, `Good`, `Easy`) on `/revision`.
4. **Line-by-Line Python Variable Tracer (`src/components/playground/VariableTracer.tsx`):**
   - Pure client-side line tracer that inspects assignments (`x = 10`, `total += x`, `a, b = 1, 2`) and prints a step-by-step state table next to the playground editor inside `/playground`—zero external deps, honest scope label (*"Tracks variable assignments & loop state"*).
5. **Weak-Spot Drill Generator (`src/app/practice/page.tsx`):**
   - Add a **"Drill Weak Spots (5 Qs)"** button that prioritizes questions from topics where the user has the lowest accuracy in `progress.quizAttempts` (falling back to Real-World Teardown questions for Worlds 21–23 if no misses exist yet).

## 6. Verification Plan
- `npm test` (add assertions for `src/lib/srs.ts`, `SkillGraph`, `VariableTracer`, and verify zero legacy `bg-violet-`/`from-violet-`/`text-cyan-300` UI chrome).
- `.gemini/skills/impeccable/scripts/impeccable detect --json src/` returns `[]`.
- `npm run typecheck` exits `0`.
- `npm run build` succeeds cleanly.
- Commit, push to GitHub `main`, and deploy to Vercel production (`https://codeverse-telugu.vercel.app`).
