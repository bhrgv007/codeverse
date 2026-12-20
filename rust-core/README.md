# `codeverse-core` (Rust Core Engines)

Zero-dependency, pure-Rust core crate powering the high-throughput and safety-critical primitives behind CodeVerse. Designed to stay completely **extensible and decoupled** from the Next.js UI so it can later be:

1. Compiled to **WebAssembly** (`wasm-bindgen` / `wasm32-unknown-unknown`) for zero-latency browser execution, OR
2. Wrapped in an **Axum HTTP microservice** behind `CODE_EXECUTION_API_URL` / search endpoints for multi-user scale.

## Modules

| Module | Purpose | Mirrors / Extends |
| --- | --- | --- |
| `src/srs.rs` | SM-2 spaced-repetition scheduler (`Again`, `Good`, `Easy`) | `src/lib/srs.ts` |
| `src/search.rs` | Inverted index (`query_and`, `query_ranked`) | Amazon Search teardown & global search |
| `src/sandbox.rs` | Bounded, zero-`unsafe` Python-subset evaluator & variable tracer | `src/components/playground/VariableTracer.tsx` |
| `src/rate_limit.rs` | Token Bucket rate limiter (`HTTP 200` / `429` guard) | Cloudflare / Rate Limiter teardown |
| `src/algorithms.rs` | `binary_search_trace`, `cosine_similarity`, generic `LruCache<K, V>` | Netflix, Amazon & Facebook DSA engines |
| `src/server.rs` | Zero-dependency multi-threaded HTTP/1.1 JSON server | Next.js bridge via `RUST_CORE_URL` |

## HTTP API Endpoints (`codeverse-core serve 8080`)

- `GET /health` — liveness & runtime check
- `GET /v1/search?q=netflix+cdn` — ranked Inverted Index search
- `GET /v1/algo/binary-search?target=59` — step-by-step `O(log n)` trace
- `POST /v1/rate-limit` — Token Bucket check (`200` / `429`)
- `POST /v1/srs` — SM-2 next review interval calculator
- `POST /v1/sandbox` — bounded Python-subset evaluator & variable trace

## Deploy Container (Fly.io / Render / Railway / Cloud Run)

```bash
cd rust-core
docker build -t codeverse-core .
docker run -p 8080:8080 codeverse-core
```

Then set `RUST_CORE_URL=https://<your-rust-service>` in Vercel environment variables. Next.js calls it automatically via `src/lib/rust-client.ts` (`/api/rust/health`) with seamless TypeScript fallback when unset.

## Run & Test

```bash
cd rust-core
cargo test
cargo run -- all
```

## Extending Later

- **Add HTTP API:** Add `axum`, `tokio`, and `serde` to `Cargo.toml` and expose `/v1/search`, `/v1/sandbox`, and `/v1/srs` over JSON.
- **Add WebAssembly:** Add `wasm-bindgen`, tag public entrypoints with `#[wasm_bindgen]`, and build with `wasm-pack build --target web`.
- **Add Persistent Storage:** Plug PostgreSQL (`sqlx`) or SQLite (`rusqlite`) behind a repository trait without changing the core engine modules.
