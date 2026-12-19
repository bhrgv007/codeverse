import type { QuizQuestion } from "@/types/codeverse";

export const EXTRA_QUIZ_QUESTIONS: QuizQuestion[] = [
  {
    id: "q-os-1",
    lessonId: "l-os-1",
    worldSlug: "operating-systems",
    topic: "OS Internals",
    type: "scenario",
    difficulty: "Hard",
    prompt: "Two threads each need lock_A and lock_B. Thread 1 acquires lock_A then lock_B; Thread 2 acquires lock_B then lock_A. What risk occurs and how do you fix it?",
    options: [
      "Deadlock — fix by acquiring locks in the exact same global order",
      "Cache miss — fix by increasing font size",
      "SyntaxError — fix by using single quotes",
      "No risk because Python threads share RAM safely",
    ],
    correctAnswer: "Deadlock — fix by acquiring locks in the exact same global order",
    teluguExplanation:
      "Opposite order లో locks తీసుకుంటే circular wait జరిగి **Deadlock** వస్తుంది. ఎప్పుడూ `sorted([lock_A, lock_B])` లాగా consistent order లో acquire చేయండి!",
    englishExplanation:
      "Acquiring multiple locks in inconsistent orders creates circular wait, causing deadlock. Enforce a strict global acquisition order (and timeouts) to eliminate it.",
    xp: 45,
  },
  {
    id: "q-net-1",
    lessonId: "l-net-1",
    worldSlug: "computer-networks",
    topic: "Networking",
    type: "mcq",
    difficulty: "Medium",
    prompt: "Why does HTTP Keep-Alive / connection pooling drastically reduce API tail latency?",
    options: [
      "It reuses open connections and skips repeated TCP + TLS handshakes",
      "It disables all encryption on HTTPS",
      "It replaces PostgreSQL with HTML",
      "It avoids DNS entirely by hardcoding localhost",
    ],
    correctAnswer: "It reuses open connections and skips repeated TCP + TLS handshakes",
    teluguExplanation:
      "ప్రతి API call కి కొత్త TCP + TLS handshake open చేస్తే ~65–150ms waste అవుతుంది. Connection pooling ఆ overhead ని eliminate చేస్తుంది!",
    englishExplanation:
      "Reusing established sockets avoids repeated TCP 3-way handshake and TLS negotiation round-trips per request, cutting latency and socket exhaustion.",
    xp: 35,
  },
  {
    id: "q-arch-1",
    lessonId: "l-arch-1",
    worldSlug: "computer-architecture",
    topic: "Computer Architecture",
    type: "true_false",
    difficulty: "Medium",
    prompt: "True or False: On real CPUs, iterating a contiguous array is usually much faster than iterating a linked list even though both are O(n).",
    options: ["True", "False"],
    correctAnswer: "True",
    teluguExplanation:
      "True! Array elements RAM లో పక్కపక్కనే ఉంటాయి కాబట్టి CPU L1/L2 cache line prefetching awesome గా పనిచేస్తుంది (**Cache Locality**).",
    englishExplanation:
      "True. Contiguous memory layout gives arrays far better spatial cache locality, dramatically reducing expensive RAM cache misses (~100 ns vs ~1 ns L1).",
    xp: 35,
  },
  {
    id: "q-fp-1",
    lessonId: "l-fp-1",
    worldSlug: "functional-programming",
    topic: "Functional Programming",
    type: "find_bug",
    difficulty: "Medium",
    prompt: "What subtle bug exists in this Python function definition?",
    codeSnippet: "def add_item(item, bucket=[]):\n    bucket.append(item)\n    return bucket",
    options: [
      "Default list `[]` is created once and shared across all calls",
      "`append()` only works on tuples",
      "Missing semicolon at line 2",
      "Python forbids returning lists",
    ],
    correctAnswer: "Default list `[]` is created once and shared across all calls",
    teluguExplanation:
      "Python mutable default argument (`bucket=[]`) function definition వద్ద ఒక్కసారే create అవుతుంది — తర్వాత అన్ని calls లో పాత values accumulate అవుతాయి! Fix: `bucket=None` వాడండి.",
    englishExplanation:
      "Mutable default arguments in Python persist across invocations. Always default to `None` and initialize a new list inside the function body.",
    xp: 40,
  },
  {
    id: "q-conc-1",
    lessonId: "l-conc-1",
    worldSlug: "concurrency",
    topic: "Concurrency & GIL",
    type: "scenario",
    difficulty: "Hard",
    prompt: "You need to make 20 concurrent HTTP calls to an open-source LLM API from Python FastAPI. Which approach fits best?",
    options: [
      "asyncio with async HTTP client (non-blocking I/O)",
      "Calling time.sleep(5) inside async def",
      "One blocking for-loop waiting sequentially",
      "Disabling UTF-8 encoding",
    ],
    correctAnswer: "asyncio with async HTTP client (non-blocking I/O)",
    teluguExplanation:
      "LLM API calls **I/O-bound** network waits! `asyncio` single thread మీదనే 20 calls ని concurrent గా handle చేసి total wait time ని massively తగ్గిస్తుంది.",
    englishExplanation:
      "Network requests are I/O-bound; `asyncio` yields control during HTTP waits, enabling high concurrency without spawning heavy OS processes.",
    xp: 45,
  },
  {
    id: "q-cloud-1",
    lessonId: "l-cloud-1",
    worldSlug: "cloud-architecture",
    topic: "Cloud Architecture",
    type: "mcq",
    difficulty: "Medium",
    prompt: "Where should user-uploaded profile images or Telugu audio files be stored in a serverless app like Vercel?",
    options: [
      "Object Storage (e.g., Supabase Storage / S3 / R2)",
      "Local `/tmp` folder inside the serverless function",
      "Inside a React component state variable",
      "Inside `.gitignore`",
    ],
    correctAnswer: "Object Storage (e.g., Supabase Storage / S3 / R2)",
    teluguExplanation:
      "Serverless containers ephemeral — cold start తర్వాత `/tmp` wipe అవుతుంది! Files ఎప్పుడూ Object Storage లోనే store చేయాలి.",
    englishExplanation:
      "Serverless filesystems are ephemeral and non-shared across instances. Durable user media belongs in object storage (Supabase Storage, S3, or R2).",
    xp: 35,
  },
  {
    id: "q-dist-1",
    lessonId: "l-dist-1",
    worldSlug: "distributed-systems",
    topic: "Distributed Systems",
    type: "mcq",
    difficulty: "Hard",
    prompt: "Why do payment APIs require an idempotency key on `POST /charge` requests?",
    options: [
      "To ensure network retries never double-charge the same customer",
      "To make CSS animations smoother",
      "To skip database transactions entirely",
      "To disable HTTPS certificates",
    ],
    correctAnswer: "To ensure network retries never double-charge the same customer",
    teluguExplanation:
      "Network timeout వల్ల user లేదా client retry చేసినా, unique `idempotency_key` చెక్ చేసి **ఒక్కసారే** charge చేయడానికి idempotency వాడతాం!",
    englishExplanation:
      "An idempotency key uniquely identifies a logical mutation so retried requests return the original result without duplicating side effects like double charges.",
    xp: 50,
  },
  {
    id: "q-de-1",
    lessonId: "l-de-1",
    worldSlug: "data-engineering",
    topic: "Data Engineering",
    type: "mcq",
    difficulty: "Medium",
    prompt: "Why is Apache Parquet dramatically faster and cheaper than CSV for analytics queries like `SUM(revenue)`?",
    options: [
      "It is a compressed columnar format so queries read only the needed column",
      "It removes all numbers from the dataset",
      "It runs only inside web browsers",
      "It stores every row as a PNG image",
    ],
    correctAnswer: "It is a compressed columnar format so queries read only the needed column",
    teluguExplanation:
      "CSV లో entire row read చేయాలి. **Parquet (Columnar)** లో `revenue` column మాత్రమే scan చేస్తుంది కాబట్టి 10x fast & much cheaper!",
    englishExplanation:
      "Parquet's binary columnar storage enables column pruning, strong compression, embedded schema types, and predicate pushdown for analytical workloads.",
    xp: 40,
  },
  {
    id: "q-web-1",
    lessonId: "l-web-1",
    worldSlug: "web-backend",
    topic: "REST APIs & HTTP",
    type: "mcq",
    difficulty: "Easy",
    prompt: "Which HTTP status code correctly signals that a client exceeded the API rate limit?",
    options: ["200 OK", "201 Created", "404 Not Found", "429 Too Many Requests"],
    correctAnswer: "429 Too Many Requests",
    teluguExplanation:
      "`429` అంటే rate limit exceed అయ్యింది — client కొంచెం wait చేసి retry చేయాలి అని server clear గా చెప్తుంది.",
    englishExplanation:
      "HTTP 429 (Too Many Requests) indicates the user sent too many requests in a given window and should back off before retrying.",
    xp: 25,
  },
  {
    id: "q-se-1",
    lessonId: "l-se-1",
    worldSlug: "software-engineering",
    topic: "Git & GitHub",
    type: "mcq",
    difficulty: "Easy",
    prompt: "Which file prevents API keys like `.env.local` from accidentally being committed to GitHub?",
    options: [".gitignore", "README.md", "package.json", "sitemap.ts"],
    correctAnswer: ".gitignore",
    teluguExplanation:
      "`.gitignore` లో `.env.local` పెడితే secrets ఎప్పుడూ public GitHub లోకి commit అవ్వకుండా safe గా ఉంటాయి!",
    englishExplanation:
      "`.gitignore` lists patterns for untracked files (secrets, build outputs, `node_modules`) that Git should exclude from staging and commits.",
    xp: 25,
  },
  {
    id: "q-math-1",
    lessonId: "l-math-1",
    worldSlug: "math-for-ai",
    topic: "Math for AI",
    type: "mcq",
    difficulty: "Medium",
    prompt: "During gradient descent, what happens if the learning rate is set way too high?",
    options: [
      "The optimizer can overshoot the minimum and diverge",
      "The model automatically gains 100% accuracy",
      "Vectors turn into HTML strings",
      "Training stops using CPU/GPU completely",
    ],
    correctAnswer: "The optimizer can overshoot the minimum and diverge",
    teluguExplanation:
      "పెద్ద అడుగులు వేస్తే valley (minimum error) ని దాటి అవతలికి ఎగిరిపోతాం — అందుకే small steady learning rate వాడాలి!",
    englishExplanation:
      "An overly large learning rate causes weight updates to overshoot the loss minimum, leading to oscillation or divergence instead of convergence.",
    xp: 35,
  },
  {
    id: "q-ml-1",
    lessonId: "l-ml-1",
    worldSlug: "ai-ml",
    topic: "Machine Learning",
    type: "scenario",
    difficulty: "Medium",
    prompt: "Your model scores 99% accuracy on training data but only 58% on unseen test data. What is happening?",
    options: [
      "Overfitting (memorizing training noise instead of generalizing)",
      "Underfitting",
      "SQL Injection",
      "DNS Timeout",
    ],
    correctAnswer: "Overfitting (memorizing training noise instead of generalizing)",
    teluguExplanation:
      "Train score high + Test score low = **Overfitting**! Model answers బట్టీ పట్టింది, real concept నేర్చుకోలేదు.",
    englishExplanation:
      "High training accuracy paired with poor validation/test accuracy is the classic signature of overfitting, mitigated via regularization, dropout, simpler models, or more data.",
    xp: 35,
  },
];
