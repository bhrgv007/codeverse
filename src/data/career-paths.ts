export interface CareerPath {
  id: string;
  title: string;
  shortTitle: string;
  tagline: string;
  level: "Beginner → Pro" | "Intermediate → Pro" | "Advanced Track";
  estimatedWeeks: number;
  weeklyWork: string[];
  fitSummary: string;
  teluguFit: string;
  portfolioProof: string[];
  worldSlugs: string[];
  lessonIds: string[];
  projectIds: string[];
  freeResources: { label: string; url: string }[];
}

export const CAREER_PATHS: CareerPath[] = [
  {
    id: "ai-engineering",
    title: "AI Engineering",
    shortTitle: "AI Engineer",
    tagline: "Build, evaluate, and ship reliable LLM, RAG & multi-agent apps.",
    level: "Intermediate → Pro",
    estimatedWeeks: 10,
    weeklyWork: [
      "Prompt, context, and RAG retrieval engineering with citations",
      "Tool-calling & multi-agent workflows (Google ADK / MCP)",
      "Eval harnesses, guardrails & propose-then-commit HITL safety",
      "Latency/cost tuning across Ollama, OpenRouter & vLLM",
    ],
    fitSummary: "Best if you love building real software products around foundation models rather than training models from scratch.",
    teluguFit: "Scratch నుండి model train చేయడం కంటే LLMs, RAG, Google ADK agents తో real useful apps build చేయాలనుకునే వారికి ఇది best path!",
    portfolioProof: [
      "Telugu Voice-First RAG App with source citations",
      "Google ADK Multi-Agent Research Team with eval logs",
      "Support bot using propose-then-commit safety guardrails",
    ],
    worldSlugs: ["python", "genai", "agentic-adk", "system-design-pro"],
    lessonIds: ["l-gen-1", "l-aie-2", "l-aie-3", "l-nflx-2", "l-amzn-1", "l-uber-1"],
    projectIds: ["p-9", "p-10", "p-11"],
    freeResources: [
      { label: "Google ADK (adk-python)", url: "https://github.com/google/adk-python" },
      { label: "Hugging Face LLM Course", url: "https://huggingface.co/learn" },
      { label: "Ollama Local Models", url: "https://ollama.com/" },
    ],
  },
  {
    id: "ml-engineering",
    title: "ML Engineering",
    shortTitle: "ML Engineer",
    tagline: "Go from math intuition & features to debugging neural networks.",
    level: "Intermediate → Pro",
    estimatedWeeks: 12,
    weeklyWork: [
      "Feature engineering, data splits & leakage-free baselines",
      "Training classical ML & neural networks with proper metrics",
      "Debugging silent bugs (bad labels, flat loss, exploding grads)",
      "Shipping offline-trained models into low-latency online serving",
    ],
    fitSummary: "Best if you enjoy data, experimentation, evaluation metrics, and turning notebooks into production predictors.",
    teluguFit: "Data patterns, metrics, neural networks & silent ML bugs debug చేయడం enjoy చేసే వారికి ఈ path perfect!",
    portfolioProof: [
      "End-to-end churn/fraud classifier with precision-recall analysis",
      "Two-stage recommender prototype (candidate gen + ranking)",
      "Neural network debugging checklist & overfitting benchmark",
    ],
    worldSlugs: ["python", "math-for-ai", "ai-ml", "how-netflix-works"],
    lessonIds: ["l-aie-1", "l-nflx-2", "l-algo-1"],
    projectIds: ["p-8", "p-9"],
    freeResources: [
      { label: "Scikit-learn User Guide", url: "https://scikit-learn.org/stable/user_guide.html" },
      { label: "PyTorch Tutorials", url: "https://pytorch.org/tutorials/" },
      { label: "Kaggle Free Micro-Courses", url: "https://www.kaggle.com/learn" },
    ],
  },
  {
    id: "mlops",
    title: "MLOps & LLM Serving",
    shortTitle: "MLOps",
    tagline: "Serve models fast, monitor drift, cut GPU costs & automate pipelines.",
    level: "Advanced Track",
    estimatedWeeks: 8,
    weeklyWork: [
      "Self-hosted LLM serving with vLLM / Ollama / quantization",
      "Tracking memory bandwidth, KV cache & TTFT/throughput",
      "Dataset pipelines, model registries & automated eval gates",
      "Canary rollouts, fallback routing & incident recovery",
    ],
    fitSummary: "Best if you love reliability, infrastructure, GPUs, observability, and squeezing real latency out of inference.",
    teluguFit: "GPU serving, vLLM, memory bandwidth, Docker & production reliability మీద work చేయాలనుకుంటే MLOps choose చేయండి!",
    portfolioProof: [
      "Containerized inference service with health checks & rate limiting",
      "Fallback router (Ollama → OpenRouter → deterministic backup)",
      "Load-test report comparing batch sizes & token throughput",
    ],
    worldSlugs: ["cloud-architecture", "data-engineering", "ai-ml", "system-design-pro"],
    lessonIds: ["l-aie-3", "l-amzn-2", "l-uber-1"],
    projectIds: ["p-7", "p-11"],
    freeResources: [
      { label: "vLLM Documentation", url: "https://docs.vllm.ai/" },
      { label: "Docker Official Get Started", url: "https://docs.docker.com/get-started/" },
      { label: "System Design Primer", url: "https://github.com/donnemartin/system-design-primer" },
    ],
  },
  {
    id: "devops-cloud",
    title: "DevOps & Cloud",
    shortTitle: "DevOps",
    tagline: "Automate CI/CD, containers, scaling, security & 99.99% uptime.",
    level: "Intermediate → Pro",
    estimatedWeeks: 9,
    weeklyWork: [
      "CI/CD pipelines (lint, typecheck, tests, preview deploys)",
      "Linux OS internals, networking, DNS, TLS & load balancing",
      "Dockerizing services (like our live Rust container on Vercel!)",
      "Rate limiting, circuit breakers, secrets & zero-downtime rollbacks",
    ],
    fitSummary: "Best if you enjoy automating deployments, debugging outages, optimizing cloud cost, and keeping apps rock-solid.",
    teluguFit: "CI/CD, Docker containers, Linux, cloud auto-scaling & outage debugging ఇష్టమైతే DevOps best fit!",
    portfolioProof: [
      "Multi-stage Docker microservice deployed with CI gates",
      "Health check + rate limiter + automated rollback workflow",
      "Incident postmortem doc with root cause & prevention checklist",
    ],
    worldSlugs: ["operating-systems", "computer-networks", "cloud-architecture", "distributed-systems"],
    lessonIds: ["l-fund-1", "l-nflx-1", "l-amzn-2", "l-uber-1"],
    projectIds: ["p-6", "p-7"],
    freeResources: [
      { label: "GitHub Actions Docs", url: "https://docs.github.com/en/actions" },
      { label: "Cloudflare Learning Center", url: "https://www.cloudflare.com/learning/" },
      { label: "roadmap.sh DevOps", url: "https://roadmap.sh/devops" },
    ],
  },
  {
    id: "full-stack",
    title: "Full-Stack Engineering",
    shortTitle: "Full-Stack",
    tagline: "Ship complete web apps from responsive UI to Postgres APIs & auth.",
    level: "Beginner → Pro",
    estimatedWeeks: 12,
    weeklyWork: [
      "Responsive accessible UI components, state & forms",
      "REST APIs, input validation, auth sessions & RLS policies",
      "Relational schema design, SQL joins, indexes & caching",
      "End-to-end testing, SEO metadata & Vercel deployment",
    ],
    fitSummary: "Best if you want to take an idea from blank screen to a live product users can open on mobile and desktop.",
    teluguFit: "Blank screen నుండి mobile-responsive UI, API, Database & live deployment వరకు అన్నీ సొంతంగా build చేయాలంటే Full-Stack!",
    portfolioProof: [
      "Auth-protected CRUD app with PostgreSQL Row Level Security",
      "Searchable dashboard with keyboard navigation & dark/light themes",
      "REST API backend with validated inputs & automated tests",
    ],
    worldSlugs: ["fundamentals", "python", "oop", "databases", "web-backend", "software-engineering"],
    lessonIds: ["l-fund-1", "l-amzn-1", "l-amzn-2"],
    projectIds: ["p-1", "p-4", "p-5", "p-6"],
    freeResources: [
      { label: "Next.js Learn Course", url: "https://nextjs.org/learn" },
      { label: "MDN Web Docs", url: "https://developer.mozilla.org/" },
      { label: "Supabase Free Docs", url: "https://supabase.com/docs" },
    ],
  },
  {
    id: "backend-system-design",
    title: "Backend & System Design",
    shortTitle: "Backend & SD",
    tagline: "Master DSA, concurrency, databases & Big Tech scale teardowns.",
    level: "Intermediate → Pro",
    estimatedWeeks: 10,
    weeklyWork: [
      "Solving DSA patterns (Hash Maps, Binary Search, Graphs, LRU)",
      "Designing APIs, ACID transactions, indexes & idempotency keys",
      "Scaling reads/writes with CDNs, Redis caching & hybrid fan-out",
      "Leading architecture design reviews & trade-off discussions",
    ],
    fitSummary: "Best if you are targeting backend/SDE interviews at product companies and love systems trade-offs.",
    teluguFit: "Product-company SDE / Backend interviews crack చేసి Netflix, Amazon, Facebook scale architectures అర్థం చేసుకోవాలంటే ఇది best path!",
    portfolioProof: [
      "Scalable URL shortener / rate limiter with Redis + Postgres",
      "Flash-sale inventory reservation service with zero overselling",
      "Written design docs covering Netflix, Amazon, Facebook & Uber",
    ],
    worldSlugs: ["dsa", "databases", "concurrency", "distributed-systems", "how-netflix-works", "how-amazon-works", "how-facebook-works", "system-design-pro"],
    lessonIds: ["l-nflx-1", "l-amzn-1", "l-amzn-2", "l-fb-1", "l-fb-2", "l-algo-1", "l-uber-1"],
    projectIds: ["p-6", "p-7", "p-11"],
    freeResources: [
      { label: "System Design Primer", url: "https://github.com/donnemartin/system-design-primer" },
      { label: "PostgreSQL Tutorial", url: "https://www.postgresql.org/docs/current/tutorial.html" },
      { label: "roadmap.sh Backend", url: "https://roadmap.sh/backend" },
    ],
  },
];
