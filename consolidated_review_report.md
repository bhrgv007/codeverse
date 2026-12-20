# CodeVerse — Consolidated Multi-Persona Review Report

**Review Method:** `/egm:egm-review` (3 independent Goldfish subagents, fresh contexts, no conversation bias)
**Target:** `/root/codeverse` @ `cc04b9b` (`https://codeverse-telugu.vercel.app` & `https://codeverse-core-rust.vercel.app`)
**Personas:**
1. **Developer & Principal Architect** (`egm-design`)
2. **First-Time Learner — UI/UX, Experience & Content (Hindi / Kannada / Telugu)** (`egm-comprehension`)
3. **Skeptical Product Owner & Judge** (`egm-zoom-out`)

---

## Executive Verdict

- **What holds up:** Warm Paper UI system, 23-world curriculum structure, `src/app/api/tts/route.ts` (`Indic TTS → msedge-tts` with prosody cleanup), `src/middleware.ts` fail-closed `/admin` guard, and `IsometricGlyph.tsx` icon variety (37 shapes).
- **What is broken or overstated:**
  1. Real Supabase logins never sync to the cloud (`login/page.tsx` calls `loginDemo`).
  2. Arcade tab conditional renders **AlgoDash** above **CacheGuard** and **PromptChef**.
  3. Failed `/api/translate` error messages are permanently cached in `localStorage` and read aloud by TTS.
  4. **11 of 13 certifications** silently fall back to the same single generic module and single generic RAG question.
  5. `rust-core/` is decoupled toy data, has DoS/UTF-8 protocol bugs, and claims `"mcpReady": true` without MCP JSON-RPC.
  6. `README.md` claims Next.js 16 while `package.json` installs `"next": "^15.2.0"`.

---

## 🔴 Blockers (Fix First)

| ID | Finding | Evidence | Reported By |
| :--- | :--- | :--- | :--- |
| **B1** | **Supabase logins disable cloud sync.** `signInWithPassword` success calls `loginDemo()`, hardcoding `id: "local-student-1"`, which causes all `sync.ts` helpers to bail out immediately. | `src/app/login/page.tsx:33-46`, `src/lib/supabase/sync.ts:14,43,96`, `src/components/providers/CodeVerseProvider.tsx:467-474` | Architect |
| **B2** | **Failed translations are permanently cached as lesson content.** On `503`/error, `page.tsx` stores `data.message` (English error text) in `cv_i18n_v1:<lang>:<lessonId>` and skips future retries, even feeding the error to TTS. | `src/app/lesson/[lessonId]/page.tsx:67-108,122-125,459`, `src/app/api/translate/route.ts:118-128` | Learner |
| **B3** | **Arcade tab bug.** `gameTab === "runner" ? (...) : (<AlgoDash />)` renders AlgoDash *alongside* CacheGuard and PromptChef. | `src/app/arcade/page.tsx:381-433` | Learner |
| **B4** | **11 of 13 certifications are identical boilerplate.** Only `anthropic-ccar-f` and `anthropic-ccdv-f` have bespoke content; the other 11 silently serve the same 4-line `eval_baseline.py` and single RAG question. | `src/data/certification-prep.ts:221-262`, `src/data/certifications.ts:16-259` | Learner, Judge |
| **B5** | **Hardcoded Telugu leaks into all deep practice tabs** regardless of selected language (`hi`/`kn`/`ta`/`ml`/`en`). | `src/app/lesson/[lessonId]/page.tsx:502-664` | Learner |
| **B6** | **Redis rate limiter reconnects per request and resets TTL on every hit.** | `src/lib/rate-limit.ts:46-66` | Architect, Judge |
| **B7** | **`rust-core` server DoS, UTF-8, auth, and fake MCP manifest.** Unbounded `thread::spawn`, no socket timeouts, fixed 8KB read, single global rate-limit bucket, `Access-Control-Allow-Origin: *`, broken `url_decode` for Indic UTF-8, `body.contains("again")` SRS parsing, missing control-char JSON escaping, root Dockerfile, and `/v1/manifest` lists REST paths instead of MCP JSON-RPC. | `rust-core/src/server.rs:15-40,54-65,74,184-209,284,297-305`, `rust-core/Dockerfile:7-10` | Architect, Judge |
| **B8** | **Certification XP can be farmed infinitely on refresh.** Answers sit in ephemeral `useState({})`; checklist is `localStorage`-only. | `src/app/certifications/[id]/page.tsx:22-70` | Judge |

---

## 🟡 Majors

| ID | Finding | Evidence | Reported By |
| :--- | :--- | :--- | :--- |
| **M1** | **LLM routes lack timeouts (`AbortController`), swallow HTTP status codes, and return misleading 200/503 fallbacks.** `tutor` and `quiz` also lack the model fallback array used by `translate`. | `src/app/api/translate/route.ts`, `src/app/api/ai/tutor/route.ts`, `src/app/api/ai/quiz/route.ts` | Architect |
| **M2** | **Non-Telugu AI Tutor & Quiz fallbacks ignore active locale.** System prompts and deterministic fallbacks remain Telugu-only. | `src/app/api/ai/tutor/route.ts:12-70`, `src/app/api/ai/quiz/route.ts:19-65`, `src/data/career-paths.ts:31` | Judge |
| **M3** | **Misleading fake vector math in `ConceptDiagram`.** `vecA`/`vecB`/`Match` numbers are generated from `activeStep` and `type.length` even for Variables, Loops, and SQL Joins. | `src/components/lesson/ConceptDiagram.tsx:38-44,244-281` | Learner |
| **M4** | **Dynamic translation translates wrong source text & burns rate limit.** Sends `objectives[step]` instead of `steps[step]`, repeats hook in Takeaway, and fires 2 requests per step change. | `src/app/lesson/[lessonId]/page.tsx:78-90,133,444,500` | Learner |
| **M5** | **Landing, Arcade, and Certifications pages ignore `getUIStrings`.** Mobile language selector (`max-w-[78px]`) truncates native names; `"60s Reel"` is hidden on mobile. | `src/app/page.tsx`, `src/app/arcade/page.tsx`, `src/app/certifications/page.tsx`, `src/app/lesson/[lessonId]/page.tsx:279-295` | Learner |
| **M6** | **ByteRunner SVG crops edges on narrow screens (`xMidYMax slice`) and blocks scroll on `touchStart`.** | `src/app/arcade/page.tsx:283-347` | Learner |
| **M7** | **Duplicate logic & zero runtime integration with `rust-core`.** SM-2, rate limit, binary search, and tracer exist in both Rust and TS. | `rust-core/src/`, `src/lib/srs.ts`, `src/lib/rate-limit.ts` | Architect, Judge |
| **M8** | **Scope creep & heavy lesson recycling across 23 worlds / 10 paths / 13 certs / 4 games.** | `src/data/career-paths.ts`, `src/data/certifications.ts`, `src/app/arcade/page.tsx` | Judge |
| **M9** | **Test suite is 100% static regex checks.** Zero behavioral tests execute API routes, SRS math, sync, or Rust TCP framing. | `tests/codeverse.test.mjs:1-178` | Architect, Judge |
| **M10** | **Missing Next.js error boundaries** (`error.tsx`, `global-error.tsx`, `not-found.tsx`). | `src/app/` | Architect |
| **M11** | **Unmemoized root provider + oversized monolithic client files.** `arcade/page.tsx` (685 lines; re-binds `keydown` every frame & SSR random hydration mismatch), `DiagramSimulators.tsx` (662 lines), `IsometricGlyph.tsx` (650 lines), `CodeVerseProvider.tsx` (570 lines). | `src/components/providers/CodeVerseProvider.tsx`, `src/app/arcade/page.tsx:89,161` | Architect |
| **M12** | **Certifications link to generic homepages** (`claude.com`, `learn.microsoft.com`, `llama.com`) and show `"~70–75% exam benchmark"` even on Meta Llama (no exam). | `src/data/certifications.ts`, `src/data/certification-prep.ts` | Learner, Judge |
| **M13** | **Spoofable `x-forwarded-for` rate-limit key & unbounded `memoryBuckets` Map.** | `src/lib/rate-limit.ts:6,95-124`, `src/app/api/*/route.ts` | Architect |
| **M14** | **`rust-core/src/sandbox.rs` oversells Python support** (no `*`, `/`, loops, conditionals, lists, dicts). | `rust-core/src/sandbox.rs:19-119` | Judge |

---

## 🟢 Nits

- **N1:** `IsometricGlyph.tsx:211-227` renders literal `"CPU"` inside `gpu-chip` even for GPU/TPU/NPU.
- **N2:** `README.md:53` says `Next.js 16`; `package.json:19` uses `"next": "^15.2.0"`.
- **N3:** `src/app/page.tsx:29-61` TTS sample button fails silently on non-200 response.
- **N4:** `ConceptDiagram.tsx:49` and `certifications/[id]/page.tsx:103` hardcode light `#f4ebe0` paper slabs in dark mode.
- **N5:** `src/app/api/ai/tutor/route.ts:9,117` validates `lessonTitle` but ignores it.
- **N6:** `src/app/layout.tsx:41-48` uses raw Google Fonts `<link>` instead of `next/font/google`.
- **N7:** `src/app/api/tts/route.ts:179` sets `Cache-Control: public, max-age=86400` on a `POST` response.
- **N8:** `src/lib/i18n.ts` calls `.toUpperCase()` on English terms inside Indic strings; minor script inconsistency (`60s रील` vs `60సె రీల్`).

---

## Top 6 Highest-ROI Remediation Order

1. **Fix live user-facing bugs first (1 PR):**
   - Fix `arcade/page.tsx` tab conditional (`gameTab === "binary" &&`), `keydown` deps, SSR `Math.random()` hydration, and `preserveAspectRatio="xMidYMid meet"`.
   - Stop caching failed `/api/translate` error strings in `localStorage`; translate real `steps[step]` text; fix `gpu-chip` label.
   - Fix `login/page.tsx` to store the real Supabase `user.id` + `authMode: "supabase"` so cloud sync actually runs.
2. **Harden backend & AI routes:**
   - Singleton Redis client + `EXPIRE ... NX` in `src/lib/rate-limit.ts` + TTL eviction on `memoryBuckets`.
   - Add `AbortController` timeouts, HTTP status logging, honest `502`/`503` error reporting, and locale-aware prompts + model fallback arrays to `translate`, `ai/tutor`, and `ai/quiz`.
3. **Fix credibility on Certifications:**
   - Mark the 11 stub tracks as `"Syllabus Preview"` (no fake mock quiz fallback) until each has real questions + exact official exam URLs; deduplicate quiz XP per `questionId`.
4. **Clean up `ConceptDiagram` honesty:**
   - Show the `"input / state / Match"` vector bar **only** on ML/embedding/RAG/transformer diagrams, not Variables/Loops/SQL.
5. **Decide `rust-core` direction:**
   - Either keep it clearly labeled as an optional standalone companion (and fix UTF-8 decode, timeouts, max body size, JSON control-char escape, per-IP bucket, real JSON parsing, non-root Dockerfile), or build a real MCP JSON-RPC bridge consuming `src/data/` at build time.
6. **Add real behavioral tests & error boundaries:**
   - Add `error.tsx`, `global-error.tsx`, `not-found.tsx`, fix `README.md` Next.js version, and add runtime tests for `srs.ts`, `rate-limit.ts`, and `CERTIFICATION_PREP`.
