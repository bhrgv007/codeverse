<p align="center">
  <img src="public/logo.svg" alt="CodeVerse Logo" width="84" />
</p>

<h1 align="center">CodeVerse — Multilingual CS, System Design &amp; AI Learning Platform</h1>

<p align="center">
  <strong>Learn Visually. Think in Code. Build AI.</strong><br/>
  English-first UI with <strong>6 native languages</strong> (English, Telugu, Hindi, Tamil, Kannada &amp; Malayalam), <strong>37 animated isometric icons</strong>, <strong>AI Certifications Exam Prep Lab</strong>, <strong>4 Domain Arcade Games</strong>, and a <strong>zero-dependency Rust Core</strong>.
</p>

<p align="center">
  <a href="https://codeverse-telugu.vercel.app"><strong>🌐 Live Web App</strong></a> ·
  <a href="https://codeverse-core-rust.vercel.app/v1/manifest"><strong>🦀 Live Rust Core Manifest</strong></a> ·
  <a href="https://codeverse-telugu.vercel.app/certifications"><strong>🏆 AI Certifications Hub</strong></a> ·
  <a href="https://codeverse-telugu.vercel.app/arcade"><strong>🎮 CodeVerse Arcade</strong></a>
</p>

---

## ✨ What's Inside

- 🧊 **37 Animated Isometric Icons &amp; MLCrunch-Style Diagrams** — Warm Paper diamond-grid interactive stages with floating active icons, flowing dashed connectors, live KPI strips, and inner vector inspector cards (`IsometricGlyph.tsx`, `ConceptDiagram.tsx`).
- 🌍 **6 Native Teaching Languages** — Full UI string dictionary (`src/lib/i18n.ts`) + reel-creator style AI re-explanations (`OpenRouter` / `Ollama`) + expressive `msedge-tts` / `Indic Parler-TTS` prosody across **English, Telugu, Hindi, Tamil, Kannada &amp; Malayalam**.
- 🏆 **AI Certifications Hub &amp; Exam Prep Lab (`/certifications`)** — Dedicated blueprints, copyable Python/MCP code labs, scenario-based mock questions (+20 XP), and persisted readiness checklists for:
  - **Anthropic Claude:** `CCAR-F`, `CCDV-F`, `CCAR-P`, `CCDV-P`, `CCAO-F`
  - **Google Cloud AI:** Generative AI Leader, Professional ML Engineer
  - **Microsoft Azure AI:** `AI-901`, `AI-103`, `AI-300`
  - **NVIDIA DLI:** Building RAG Agents with LLMs, Accelerated Computing
  - **Meta Open-Weights:** Llama Cookbook &amp; PyTorch Track
- 🎮 **4 Domain Arcade Games (`/arcade`)** — Larger mobile-responsive **ByteRunner** (CS/debugging platformer + quiz revive), **AlgoDash** (Binary Search), **CacheGuard** (System Design router), and **PromptChef** (AI Prompt &amp; KV-cache builder).
- 🧭 **23 Worlds · 10 Career Paths · 34+ Real-World Blueprints** — From variables &amp; DSA to Netflix, Amazon, Uber, Facebook, Google ADK, RAG, Transformers, vLLM, and Agentic AI.
- 🦀 **Zero-Dependency Rust Core (`rust-core/`)** — Pure `rust-std` HTTP/1.1 service deployed as a Vercel container (`codeverse-core-rust`), designed to wrap cleanly as an **MCP / Anthropic Rattle** tool server:
  - `GET /health` — runtime health check
  - `GET /v1/manifest` — MCP / Rattle-ready tool descriptor list
  - `GET /v1/rag?q=...&k=3` — TF cosine similarity RAG retriever
  - `GET /v1/search?q=...` — inverted index search
  - `GET /v1/algo/binary-search?target=...` — step-by-step binary search trace
  - `GET /v1/certs/score?correct=...&total=...` — exam readiness &amp; XP scorer
  - `POST /v1/srs` — SM-2 spaced repetition scheduler
  - `POST /v1/rate-limit` — token-bucket rate limiter
  - `POST /v1/sandbox` — safe Python-subset evaluator

---

## 🛠️ Tech Stack (100% Open-Source)

- **Web App:** Next.js 15, React 19, TypeScript, Tailwind CSS v4, Framer Motion
- **Core Engine:** Rust (`std` only, zero crates, Alpine Docker container)
- **Database &amp; Auth:** Supabase (PostgreSQL + RLS + Auth)
- **AI &amp; Voice:** OpenRouter (`google/gemma-4-31b-it:free` fallback), self-hosted Ollama, `msedge-tts` / AI4Bharat `indic-parler-tts`

---

## 🚀 Local Development

```bash
npm install
npm run dev          # http://localhost:3000
npm test             # 16 unit & integrity tests
npm run typecheck    # tsc --noEmit
```

### Rust Core

```bash
cd rust-core
cargo test
cargo run -- serve   # http://127.0.0.1:8080
```

See [`.env.example`](.env.example) for environment variables (never commit real secrets).

---

## 📄 License

MIT © CodeVerse Contributors
