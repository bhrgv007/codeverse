# Goldfish Review Report — `/root/codeverse/PRODUCT.md` (Round 1)

**Reviewers:** `egm-design` (`completed`), `egm-codebase-details` (`completed`), `egm-comprehension` (`completed`)
**Target:** `/root/codeverse/PRODUCT.md` (Lines 1–65, full file)
**Round Status:** NOT CLEAN (Blockers & Majors raised)

---

## Deduplicated Findings & Proposed Resolutions

### 🔴 Blockers

1. **`R1-B1` — Stale AI Provider (`OpenAI` / `OPENAI_API_KEY` vs. Ollama / OpenRouter)** *(flagged by all 3 reviewers)*
   - **Lines:** 35, 38
   - **Issue:** `PRODUCT.md` claims OpenAI support and lists `OPENAI_API_KEY`, which contradicts the 100% open-source codebase (`env.ts`, `health/route.ts`, `tutor/route.ts`, and `tests/codeverse.test.mjs` explicitly forbids `OPENAI_API_KEY`).
   - **Action:** `PROPOSE FIX` — Update lines 35 & 38 to `OLLAMA_BASE_URL` / `OLLAMA_MODEL`, `OPENROUTER_API_KEY` / `OPENROUTER_MODEL`, and the built-in zero-AI bilingual fallback. Also note cleaning the stale word `OPENAI_API_KEY` inside fallback text if any remains.

2. **`R1-B2` — Stale Curriculum, Lesson, Project & Quiz Counts (18 vs. 20 Worlds)** *(flagged by all 3 reviewers)*
   - **Lines:** 31, 48
   - **Issue:** Claims 18 worlds (10 Core + 8 Advanced), `14+` lessons across 10 Core Worlds, and `8` projects. Actual repo has **20/20 Worlds** (including Pro Worlds 19–20: Google ADK & System Design), **33 lessons across all 20 worlds**, **11 projects (including 3 Capstones)**, **28 unique quiz questions**, **16 revision notes**, and **14 flashcards**.
   - **Action:** `PROPOSE FIX` — Update all counts and file globs (`quizzes*.ts`, `revision*.ts`, `lessons*.ts`).

3. **`R1-B3` — `/admin/*` Fails Open Without Supabase & Rejects HTTP Self-Host URLs** *(flagged by `egm-design`, `egm-comprehension`)*
   - **Lines:** 27, 37, 38
   - **Issue:** `PRODUCT.md` does not document that `src/middleware.ts` passes `/admin/*` through unauthenticated when `isSupabaseConfigured()` is false, and `src/lib/supabase/env.ts` rejects `http://` local self-hosted Supabase URLs.
   - **Action:** `PROPOSE FIX` — Explicitly document the zero-config preview vs. authenticated Supabase RBAC boundary and add a Risk/Mitigation note requiring fail-closed behavior in production when Supabase is intended.

### 🟡 Majors

4. **`R1-M1` — Missing Self-Hosted Primary TTS Provider (`INDIC_TTS_URL`)** *(all 3 reviewers)*
   - **Lines:** 21, 33, 38
   - **Issue:** Lists only `msedge-tts` (`te-IN-ShrutiNeural` / `MohanNeural`), omitting `INDIC_TTS_URL` (AI4Bharat `indic-parler-tts` / Piper Telugu) which is Tier 1 in `src/app/api/tts/route.ts`.
   - **Action:** `PROPOSE FIX` — Document the full chain (`INDIC_TTS_URL` → `msedge-tts` → Web Speech API → text-only) and attribute voice IDs to `msedge-tts`.

5. **`R1-M2` — Missing Open-Source Positioning, Shipped Capabilities & `Apache-2.0` License** *(`egm-design`, `egm-codebase-details`, `egm-comprehension`)*
   - **Lines:** 19–22, 29–39, 46–50
   - **Issue:** Omits open-source positioning, interactive clickable architecture diagrams, Play/Pause/Resume/Stop + scrubber audio controls, `/api/health`, `src/middleware.ts`, and GitHub Actions CI.
   - **Action:** `PROPOSE FIX` — Add open-source positioning and list all shipped capabilities & verified stack tools.

6. **`R1-M3` — Missing Standard Sections (`Non-Goals`, `Key Trade-offs`, `Risks & Mitigations`)** *(`egm-design`, `egm-comprehension`)*
   - **Lines:** 1–65
   - **Issue:** Against `feature-spec-standard.md`, `PRODUCT.md` omits explicit scope boundaries, rejected alternatives/trade-offs, and key risks/mitigations.
   - **Action:** `PROPOSE FIX` — Add concise `Non-Goals`, `Key Architectural Trade-offs`, and `Risks & Mitigations` sections.

7. **`R1-M4` — Unspecified Quotas, Timeouts, Sandbox Limits & Local→Cloud Migration Boundary** *(`egm-design`, `egm-comprehension`)*
   - **Lines:** 27, 33, 34, 35
   - **Issue:** Does not state how browser Python sandbox executes (core subset interpreter vs. full CPython), external sandbox engines (`Judge0 CE` / `Piston`), `/api/ai/tutor` rate limits/fallback behavior, or whether `localStorage` migrates into Supabase on login.
   - **Action:** `PROPOSE FIX` — Document each contract clearly in `Capabilities and Constraints` and `Operating Context`.

8. **`R1-M5` — Undefined Domain Terms (`17-part lesson`, `Boss Battles`, `RLS`, `leaderboard privacy`)** *(`egm-comprehension`)*
   - **Lines:** 27, 31, 36
   - **Issue:** Terms appear without crisp inline definitions for new contributors.
   - **Action:** `PROPOSE FIX` — Expand `RLS` → Row Level Security (RLS), briefly define Boss Battles, Concept Reels, and leaderboard privacy controls inline.

### 🟢 Nits

9. **`R1-N1` — CSS Line-Height Drift (`1.8` vs. `1.85`)** *(`egm-codebase-details`)* — Line 64: update to `1.85` to match `src/app/globals.css`.
10. **`R1-N2` — Platform Value (`web` vs. `web (installable PWA)`)** *(`egm-design`)* — Keep bare `web` for Impeccable schema compatibility, and note installable PWA under `Operating Context`.
11. **`R1-N3` — Separate Runtime Config from Future Roadmap** *(`egm-comprehension`)* — Line 38: split unconfigured env vars from planned multi-language roadmap.
12. **`R1-N4` — Move Anti-Fabrication Rule Out of `Evidence on Hand`** *(`egm-comprehension`)* — Line 50: move to `Product Principles`.
13. **`R1-N5` — Enumerate or Generalize `8-format quiz bank`** *(`egm-comprehension`)* — Line 48: list the 8 formats explicitly (`mcq`, `true_false`, `fill_blank`, `output_prediction`, `find_bug`, `arrange_code`, `write_code`, `scenario`).

---

## Decision Gate

Choose how to proceed:
1. **Auto accept** — Apply all proposed fixes (`R1-B1`–`R1-N5`) to `/root/codeverse/PRODUCT.md` now (and optionally fix the stale `OPENAI_API_KEY` comment/text in `supabase/migrations/001_initial_schema.sql` if noted).
2. **Interactive breakdown** — Walk through each finding one by one.
3. **Accept risk / Contest specific findings** — Tell me which IDs to drop or modify.

---

## Round 3 Results — **UNANIMOUS CLEAN ROUND**

**Reviewers:** `egm-design` (`completed`, **CLEAN**), `egm-codebase-details` (`completed`, **CLEAN**), `egm-comprehension` (`completed`, **CLEAN**)
**Findings:** 0 🔴 Blockers, 0 🟡 Majors, 4 minor 🟢 Nits (all optional wording polish; `non-HTTPS/non-localhost URL` tightened and `debugging-hero` seed drift aligned `3` → `2`).
