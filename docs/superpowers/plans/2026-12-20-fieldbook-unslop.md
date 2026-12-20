# Fieldbook Unslop & Advanced Features Implementation Plan

> **Spec:** `docs/superpowers/specs/2026-12-20-fieldbook-unslop-design.md`

## Steps

1. **Fieldbook CSS tokens & global UI unslop sweep**
   - Add `.cv-dot-grid` and `.cv-stamp` in `src/app/globals.css` (Warm Paper & Obsidian Dark aware).
   - Replace legacy `violet`, `indigo`, `cyan`, and dark-only `slate-900` UI chrome across `AppShell.tsx`, `SearchModal.tsx`, `learn/page.tsx`, `learn/[courseSlug]/page.tsx`, `practice/page.tsx`, `challenges/page.tsx`, `ai-tutor/page.tsx`, `profile/page.tsx`, `login/page.tsx`, `leaderboard/page.tsx`, `dashboard/page.tsx`, `admin/page.tsx`, and `worlds.ts` (preserving intentional dark code editors/media framing).

2. **Interactive Skill Graph / Mastery Map (`/learn`)**
   - Create `src/components/learn/SkillGraph.tsx` organizing all 23 worlds into 5 progressive tracks (*Foundations → Core Coding & DSA → Databases & Systems → Big Tech Teardowns → AI / RAG / Agents*) with live completion percentages from `progress.completedLessonIds` and direct links to each world.
   - Render `SkillGraph` cleanly at the top of `src/app/learn/page.tsx`.

3. **SM-2 Spaced-Repetition Due Queue (`/revision` + `/dashboard`)**
   - Create `src/lib/srs.ts` implementing SM-2 interval scheduling (`again | good | easy`), `loadSrsMap`, `saveSrsMap`, `recordReview`, and `getDueFlashcards` persisted under `localStorage["codeverse_srs_v1"]`.
   - Wire `Again / Good / Easy` review buttons + live due count into `src/app/revision/page.tsx`.
   - Show live due-card count badge/link inside the Upcoming Revision card on `src/app/dashboard/page.tsx`.

4. **Line-by-Line Python Variable Tracer (`/playground`)**
   - Create `src/components/playground/VariableTracer.tsx` to parse and trace simple variable assignments/updates client-side alongside stdout inside `src/app/playground/page.tsx` (zero server execution, honest scope note).

5. **Weak-Spot Drill Generator (`/practice`)**
   - Add a **Drill Weak Spots (5 Qs)** button in `src/app/practice/page.tsx` that computes lowest-accuracy topics from `progress.quizAttempts` and builds a 5-question drill (defaulting to Real-World Teardown questions for Worlds 21–23 when no misses exist).

6. **Verification, Git & Vercel Deploy**
   - Add assertions in `tests/codeverse.test.mjs` for `srs.ts`, `SkillGraph.tsx`, `VariableTracer.tsx`, and zero leftover `bg-violet-600`/`from-violet-` UI chrome.
   - Run `npm test`, `impeccable detect --json src/`, `npm run typecheck`, and `npm run build`.
   - Commit, push to GitHub `main`, and deploy to Vercel production.
