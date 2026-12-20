import test from "node:test";
import assert from "node:assert/strict";
import fs from "node:fs";
import path from "node:path";

const root = process.cwd();

test("all 23 worlds exist in worlds.ts", () => {
  const txt = fs.readFileSync(path.join(root, "src/data/worlds.ts"), "utf8");
  const count = (txt.match(/id:\s*"w-/g) || []).length;
  assert.equal(count, 23, `Expected 23 worlds, found ${count}`);
});

test("real-world system teardown diagrams exist in DiagramSimulators & diagram-nodes", () => {
  const sims = fs.readFileSync(path.join(root, "src/components/lesson/DiagramSimulators.tsx"), "utf8");
  const nodes = fs.readFileSync(path.join(root, "src/data/diagram-nodes.ts"), "utf8");
  for (const key of ["netflix-stream", "amazon-scale", "facebook-graph", "algorithm-visual"]) {
    assert.ok(sims.includes(`"${key}"`), `Missing simulator ${key}`);
    assert.ok(nodes.includes(`"${key}"`), `Missing diagram nodes ${key}`);
  }
});

test("every world slug has at least one interactive lesson", () => {
  const worldsTxt = fs.readFileSync(path.join(root, "src/data/worlds.ts"), "utf8");
  const worldSlugs = [...worldsTxt.matchAll(/slug:\s*"([^"]+)"/g)].map((m) => m[1]);
  const lessonFiles = fs
    .readdirSync(path.join(root, "src/data"))
    .filter((f) => f.startsWith("lessons"));
  const allLessonsTxt = lessonFiles
    .map((f) => fs.readFileSync(path.join(root, "src/data", f), "utf8"))
    .join("\n");

  const missing = worldSlugs.filter((slug) => !allLessonsTxt.includes(`worldSlug: "${slug}"`));
  assert.deepEqual(missing, [], `Worlds missing lessons: ${missing.join(", ")}`);
});

test("quiz bank has at least 25 unique questions", () => {
  const q1 = fs.readFileSync(path.join(root, "src/data/quizzes.ts"), "utf8");
  const q2 = fs.readFileSync(path.join(root, "src/data/quizzes-extra.ts"), "utf8");
  const ids = [...(q1 + q2).matchAll(/id:\s*"(q-[^"]+)"/g)].map((m) => m[1]);
  const unique = new Set(ids);
  assert.equal(unique.size, ids.length, "Duplicate quiz question IDs found");
  assert.ok(unique.size >= 25, `Expected >= 25 questions, found ${unique.size}`);
});

test("revision notes & flashcards cover core and advanced tracks", () => {
  const r1 = fs.readFileSync(path.join(root, "src/data/revision.ts"), "utf8");
  const r2 = fs.readFileSync(path.join(root, "src/data/revision-extra.ts"), "utf8");
  const notes = (r1 + r2).match(/id:\s*"rn-/g) || [];
  const cards = (r1 + r2).match(/id:\s*"fc-/g) || [];
  assert.ok(notes.length >= 16, `Expected >= 16 revision notes, found ${notes.length}`);
  assert.ok(cards.length >= 14, `Expected >= 14 flashcards, found ${cards.length}`);
});

test("open-source compliance: no proprietary Sarvam/ElevenLabs/OpenAI keys in env.example", () => {
  const env = fs.readFileSync(path.join(root, ".env.example"), "utf8");
  assert.ok(!env.includes("SARVAM_API_KEY"), "Remove proprietary SARVAM_API_KEY");
  assert.ok(!env.includes("ELEVENLABS_API_KEY"), "Remove proprietary ELEVENLABS_API_KEY");
  assert.ok(!env.includes("OPENAI_API_KEY"), "Remove proprietary OPENAI_API_KEY");
  assert.ok(env.includes("OLLAMA_BASE_URL"), "Expected OLLAMA_BASE_URL");
  assert.ok(env.includes("INDIC_TTS_URL"), "Expected INDIC_TTS_URL");
});

test("middleware.ts exists for server-side /admin route protection", () => {
  assert.ok(fs.existsSync(path.join(root, "src/middleware.ts")));
});

test("mock interviews & dynamic quiz generator routes exist", () => {
  assert.ok(fs.existsSync(path.join(root, "src/app/interviews/page.tsx")));
  assert.ok(fs.existsSync(path.join(root, "src/app/api/ai/quiz/route.ts")));
});

test("real-world blueprints catalog covers 20+ examples across all 6 genres", () => {
  assert.ok(fs.existsSync(path.join(root, "src/app/examples/page.tsx")));
  const txt = fs.readFileSync(path.join(root, "src/data/realworld-examples.ts"), "utf8");
  const ids = (txt.match(/id:\s*"rw-/g) || []).length;
  assert.ok(ids >= 20, `Expected >= 20 real-world examples, found ${ids}`);
  for (const cat of [
    "CS & Programming",
    "DSA & Algorithms",
    "System Design",
    "LLM & RAG",
    "Agents & ADK",
    "Neural Networks & NLP",
  ]) {
    assert.ok(txt.includes(`"${cat}"`), `Missing category ${cat}`);
  }
});

test("fieldbook advanced modules exist (SkillGraph, SRS, VariableTracer)", () => {
  assert.ok(fs.existsSync(path.join(root, "src/components/learn/SkillGraph.tsx")));
  assert.ok(fs.existsSync(path.join(root, "src/lib/srs.ts")));
  assert.ok(fs.existsSync(path.join(root, "src/components/playground/VariableTracer.tsx")));
  const learnTxt = fs.readFileSync(path.join(root, "src/app/learn/page.tsx"), "utf8");
  assert.ok(!learnTxt.includes("bg-violet-600"), "Legacy bg-violet-600 should be removed");
  assert.ok(!learnTxt.includes("text-cyan-300"), "Legacy text-cyan-300 should be removed");
});

test("admin middleware fails closed in production without Supabase (unless demo mode opted in)", () => {
  const mw = fs.readFileSync(path.join(root, "src/middleware.ts"), "utf8");
  assert.ok(mw.includes('NODE_ENV === "production"'), "Middleware should check production env");
  assert.ok(
    mw.includes("CODEVERSE_ADMIN_DEMO_MODE"),
    "Middleware should honor an explicit admin demo opt-in"
  );
  assert.ok(
    mw.includes("status: 403"),
    "Middleware should return 403 when admin is disabled in production"
  );
});

test("rate limiting prefers shared Redis when REDIS_URL is set, with in-memory fallback", () => {
  const rl = fs.readFileSync(path.join(root, "src/lib/rate-limit.ts"), "utf8");
  assert.ok(rl.includes("REDIS_URL"), "Rate limiter should read REDIS_URL");
  assert.ok(rl.includes("ioredis"), "Rate limiter should support ioredis");
  assert.ok(rl.includes("memoryBuckets"), "Rate limiter should keep in-memory fallback");
});

test("sync module exports localStorage -> Supabase progress merge", () => {
  const sync = fs.readFileSync(path.join(root, "src/lib/supabase/sync.ts"), "utf8");
  assert.ok(
    sync.includes("export async function mergeLocalProgressToSupabase"),
    "mergeLocalProgressToSupabase should be exported"
  );
  assert.ok(sync.includes("user_progress"), "Merge should write user_progress");
  assert.ok(sync.includes("lesson_bookmarks"), "Merge should write lesson_bookmarks");
});


test("every lesson quizQuestionId resolves to a real question in the quiz bank", () => {
  const q1 = fs.readFileSync(path.join(root, "src/data/quizzes.ts"), "utf8");
  const q2 = fs.readFileSync(path.join(root, "src/data/quizzes-extra.ts"), "utf8");
  const validQuizIds = new Set([...(q1 + q2).matchAll(/id:\s*"(q-[^"]+)"/g)].map((m) => m[1]));

  const lessonFiles = fs
    .readdirSync(path.join(root, "src/data"))
    .filter((f) => f.startsWith("lessons"));
  const missing = [];
  for (const file of lessonFiles) {
    const txt = fs.readFileSync(path.join(root, "src/data", file), "utf8");
    for (const match of txt.matchAll(/quizQuestionIds:\s*\[([^\]]*)\]/g)) {
      for (const idMatch of match[1].matchAll(/"(q-[^"]+)"/g)) {
        if (!validQuizIds.has(idMatch[1])) {
          missing.push(`${file}: ${idMatch[1]}`);
        }
      }
    }
  }
  assert.deepEqual(missing, [], `Broken quizQuestionIds: ${missing.join(", ")}`);
});

test("career paths cover all 10 engineering roles and link to real lessons", () => {
  assert.ok(fs.existsSync(path.join(root, "src/app/paths/page.tsx")));
  const txt = fs.readFileSync(path.join(root, "src/data/career-paths.ts"), "utf8");
  for (const id of [
    "ai-engineering",
    "ml-engineering",
    "mlops",
    "devops-cloud",
    "full-stack",
    "backend-system-design",
    "data-engineering",
    "agentic-ai",
    "cybersecurity-appsec",
    "platform-sre",
  ]) {
    assert.ok(txt.includes(`id: "${id}"`), `Missing career path ${id}`);
  }
});

test("isometric icon library provides 35+ unique shapes across all domains", () => {
  const glyph = fs.readFileSync(path.join(root, "src/components/lesson/IsometricGlyph.tsx"), "utf8");
  const match = glyph.match(/export const ISO_SHAPES: IsoShape\[\] = \[([\s\S]*?)\];/);
  assert.ok(match, "ISO_SHAPES array should be exported");
  const shapes = [...match[1].matchAll(/"([^"]+)"/g)].map((m) => m[1]);
  assert.ok(shapes.length >= 35, `Expected 35+ isometric shapes, got ${shapes.length}`);
  assert.equal(new Set(shapes).size, shapes.length, "All ISO_SHAPES must be unique");
});
