export interface CertificationTrack {
  id: string;
  vendor: "Anthropic" | "Google" | "Microsoft" | "NVIDIA" | "Meta";
  code: string;
  title: string;
  level: "Foundations" | "Associate" | "Professional" | "Hands-On Lab";
  focus: string;
  duration: string;
  officialUrl: string;
  examNotes: string;
  keyDomains: string[];
  linkedLessonIds: string[];
}

export const CERTIFICATIONS: CertificationTrack[] = [
  // --- Anthropic Claude Certifications ---
  {
    id: "anthropic-ccar-f",
    vendor: "Anthropic",
    code: "CCAR-F",
    title: "Claude Certified Architect – Foundations",
    level: "Foundations",
    focus: "Multi-agent pipelines, context management, MCP tool design & Claude Code workflows.",
    duration: "3–5 weeks prep",
    officialUrl: "https://www.claude.com",
    examNotes: "Scenario-based Pearson VUE exam via Anthropic Partner Academy.",
    keyDomains: [
      "Agentic loops & multi-agent orchestration",
      "Model Context Protocol (MCP) architecture",
      "Context engineering & prompt caching",
      "Tool-calling contracts & failure recovery",
    ],
    linkedLessonIds: ["l-ag-1", "l-sup-1", "l-tok-1", "l-pe-1"],
  },
  {
    id: "anthropic-ccdv-f",
    vendor: "Anthropic",
    code: "CCDV-F",
    title: "Claude Certified Developer – Foundations",
    level: "Foundations",
    focus: "Hands-on engineering with the Claude API, structured outputs, tool calling & agent loops.",
    duration: "2–4 weeks prep",
    officialUrl: "https://www.claude.com",
    examNotes: "Covers Building with the Claude API, Claude Code in Action & Intro to MCP.",
    keyDomains: [
      "Claude Messages API & streaming",
      "Strict JSON / schema-guided outputs",
      "Tool use loops & error retries",
      "Evaluation harnesses & regression tests",
    ],
    linkedLessonIds: ["l-pe-1", "l-ag-1", "l-eval-1", "l-aie-2"],
  },
  {
    id: "anthropic-ccar-p",
    vendor: "Anthropic",
    code: "CCAR-P",
    title: "Claude Certified Architect – Professional",
    level: "Professional",
    focus: "Enterprise security governance, risk controls, cost optimization & multi-cloud Bedrock/Vertex.",
    duration: "5–8 weeks prep",
    officialUrl: "https://www.claude.com",
    examNotes: "Mid-to-senior enterprise architects designing governed production AI systems.",
    keyDomains: [
      "Security, guardrails & compliance governance",
      "Token & prefix-cache cost engineering",
      "Claude on AWS Bedrock & Google Vertex AI",
      "Observability, SLAs & fallback routing",
    ],
    linkedLessonIds: ["l-sec-1", "l-tok-1", "l-sup-1", "l-vllm-1"],
  },
  {
    id: "anthropic-ccdv-p",
    vendor: "Anthropic",
    code: "CCDV-P",
    title: "Claude Certified Developer – Professional",
    level: "Professional",
    focus: "Scaling, monitoring & operating production-grade Claude agent systems at high throughput.",
    duration: "4–6 weeks prep",
    officialUrl: "https://www.claude.com",
    examNotes: "Targets senior software/AI engineers shipping reliable agentic applications.",
    keyDomains: [
      "Async queues, rate limits & resilience",
      "Automated LLM-as-a-judge eval suites",
      "RAG grounding & citation verification",
      "Production latency & throughput tuning",
    ],
    linkedLessonIds: ["l-eval-1", "l-vllm-1", "l-aie-1", "l-aie-3"],
  },
  {
    id: "anthropic-ccao-f",
    vendor: "Anthropic",
    code: "CCAO-F",
    title: "Claude Certified Associate – Foundations",
    level: "Foundations",
    focus: "AI fluency, workflow design, safe prompting & business productivity with Claude.",
    duration: "1–2 weeks prep",
    officialUrl: "https://www.claude.com",
    examNotes: "Entry credential for product managers, analysts & non-coding builders.",
    keyDomains: [
      "Core AI fluency & limitations",
      "Clear prompting patterns & verification",
      "Responsible AI & privacy hygiene",
      "Identifying high-value automation use cases",
    ],
    linkedLessonIds: ["l-pe-1", "l-sec-1"],
  },

  // --- Google Cloud AI ---
  {
    id: "google-genai-leader",
    vendor: "Google",
    code: "G-GENAI",
    title: "Google Cloud Generative AI Leader",
    level: "Foundations",
    focus: "Gemini, Vertex AI, agentic architecture concepts & enterprise AI transformation.",
    duration: "2–3 weeks prep",
    officialUrl: "https://skills.google",
    examNotes: "Free official learning paths on Google Skills + official cloud certification.",
    keyDomains: [
      "LLM foundations & multimodal Gemini",
      "Vertex AI grounding & RAG workflows",
      "Google ADK multi-agent patterns",
      "Responsible AI & business ROI",
    ],
    linkedLessonIds: ["l-aie-1", "l-aie-2", "l-ag-1"],
  },
  {
    id: "google-ml-eng",
    vendor: "Google",
    code: "G-PMLE",
    title: "Google Professional ML Engineer",
    level: "Professional",
    focus: "Production ML pipelines, feature stores, model evaluation, serving & MLOps.",
    duration: "6–10 weeks prep",
    officialUrl: "https://cloud.google.com/learn/certification/machine-learning-engineer",
    examNotes: "Industry benchmark for end-to-end production ML engineering on GCP.",
    keyDomains: [
      "Data pipelines & ELT feature stores",
      "Training, tuning & distillation",
      "Low-latency serving & autoscaling",
      "Monitoring drift & automated evals",
    ],
    linkedLessonIds: ["l-de-elt-1", "l-eff-1", "l-eval-1", "l-vllm-1"],
  },

  // --- Microsoft Azure AI ---
  {
    id: "ms-ai-901",
    vendor: "Microsoft",
    code: "AI-901",
    title: "Azure AI Fundamentals",
    level: "Foundations",
    focus: "Core AI workloads, responsible AI principles, vision/NLP & generative AI basics.",
    duration: "1–2 weeks prep",
    officialUrl: "https://learn.microsoft.com",
    examNotes: "Free self-paced modules on Microsoft Learn.",
    keyDomains: [
      "NLP, vision & generative AI overview",
      "Responsible AI safety principles",
      "Azure AI & Foundry service map",
      "Prompting basics & evaluation",
    ],
    linkedLessonIds: ["l-pe-1", "l-sec-1"],
  },
  {
    id: "ms-ai-103",
    vendor: "Microsoft",
    code: "AI-103",
    title: "Azure AI Apps & Agents Developer Associate",
    level: "Associate",
    focus: "Building generative AI & multi-agent apps using Python and Microsoft Foundry.",
    duration: "4–6 weeks prep",
    officialUrl: "https://learn.microsoft.com",
    examNotes: "Updated role-based exam centered on real agentic development.",
    keyDomains: [
      "Agent orchestration & tool APIs",
      "RAG indexing & hybrid search",
      "Prompt safety & content filters",
      "Python SDK & REST integrations",
    ],
    linkedLessonIds: ["l-ag-1", "l-aie-2", "l-sec-1", "l-eval-1"],
  },
  {
    id: "ms-ai-300",
    vendor: "Microsoft",
    code: "AI-300",
    title: "Azure MLOps & GenAIOps Specialist",
    level: "Professional",
    focus: "CI/CD for LLMs, automated evaluation gates, observability & GPU serving.",
    duration: "5–7 weeks prep",
    officialUrl: "https://learn.microsoft.com",
    examNotes: "Deep operational focus for scaling GenAI pipelines in production.",
    keyDomains: [
      "GenAIOps lifecycle & prompt versioning",
      "Continuous evaluation & guardrails",
      "High-throughput model hosting",
      "Cost & token telemetry",
    ],
    linkedLessonIds: ["l-tok-1", "l-eval-1", "l-vllm-1", "l-de-elt-1"],
  },

  // --- NVIDIA Deep Learning Institute ---
  {
    id: "nvidia-rag-agents",
    vendor: "NVIDIA",
    code: "DLI-RAG",
    title: "Building RAG Agents with LLMs",
    level: "Hands-On Lab",
    focus: "Connecting LLMs to live enterprise data using embeddings, vector stores & agent loops.",
    duration: "1–2 weeks prep",
    officialUrl: "https://learn.nvidia.com",
    examNotes: "NVIDIA DLI certificate of competency via hands-on assessment.",
    keyDomains: [
      "Semantic embeddings & chunking",
      "Vector retrieval & reranking",
      "Streaming multi-turn RAG agents",
      "Groundedness & hallucination evals",
    ],
    linkedLessonIds: ["l-aie-1", "l-aie-3", "l-ag-1", "l-eval-1"],
  },
  {
    id: "nvidia-genai-cuda",
    vendor: "NVIDIA",
    code: "DLI-GENAI",
    title: "Generative AI & Accelerated Computing",
    level: "Hands-On Lab",
    focus: "GPU throughput, KV-cache serving (vLLM/PagedAttention), quantization & CUDA basics.",
    duration: "2–4 weeks prep",
    officialUrl: "https://learn.nvidia.com",
    examNotes: "Free self-paced DLI foundations for modern GPU inference.",
    keyDomains: [
      "PagedAttention & continuous batching",
      "FP8/INT4 quantization & memory bandwidth",
      "Multi-GPU scaling fundamentals",
      "Inference latency benchmarking",
    ],
    linkedLessonIds: ["l-vllm-1", "l-eff-1", "l-tok-1"],
  },

  // --- Meta Open-Weights (Llama & PyTorch) ---
  {
    id: "meta-llama-cookbook",
    vendor: "Meta",
    code: "LLAMA-OSS",
    title: "Meta Llama Open-Weights Engineering Track",
    level: "Hands-On Lab",
    focus: "LoRA/QLoRA fine-tuning, quantization, distillation & local Ollama/Hugging Face serving.",
    duration: "3–5 weeks prep",
    officialUrl: "https://www.llama.com",
    examNotes: "Open-source portfolio track (no proctored exam) via Llama Cookbook & PyTorch.",
    keyDomains: [
      "Fine-tuning with LoRA / QLoRA",
      "Model distillation & small efficient models",
      "Local inference with Ollama & vLLM",
      "Synthetic data & open benchmarks",
    ],
    linkedLessonIds: ["l-eff-1", "l-vllm-1", "l-eval-1", "l-aie-2"],
  },
];

export const CERT_VENDORS = ["All", "Anthropic", "Google", "Microsoft", "NVIDIA", "Meta"] as const;
