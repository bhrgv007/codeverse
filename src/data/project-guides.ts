import type { ProjectItem } from "@/types/codeverse";

export interface FreeResource {
  label: string;
  url: string;
  kind: "Docs" | "Course" | "Deploy" | "Tool";
  note: string;
}

export interface ProjectE2EGuide {
  setupCommands: string[];
  folderTree: string;
  phases: { title: string; telugu: string; tasks: string[] }[];
  freeResources: FreeResource[];
}

const BASE_RESOURCES: Record<ProjectItem["difficulty"], FreeResource[]> = {
  Beginner: [
    {
      label: "Official Python Tutorial (Free)",
      url: "https://docs.python.org/3/tutorial/",
      kind: "Docs",
      note: "Core variables, loops, functions, lists, dicts & files.",
    },
    {
      label: "freeCodeCamp Scientific Computing with Python",
      url: "https://www.freecodecamp.org/learn/scientific-computing-with-python/",
      kind: "Course",
      note: "Hands-on browser exercises & free certificate.",
    },
    {
      label: "Git & GitHub Free Hosting",
      url: "https://docs.github.com/en/get-started",
      kind: "Tool",
      note: "Version control, commits, and free public portfolio repos.",
    },
    {
      label: "pytest Quickstart (Free Testing)",
      url: "https://docs.pytest.org/en/stable/getting-started.html",
      kind: "Docs",
      note: "Write clean automated tests for edge cases.",
    },
  ],
  Intermediate: [
    {
      label: "FastAPI Official Docs (Free)",
      url: "https://fastapi.tiangolo.com/tutorial/",
      kind: "Docs",
      note: "Build typed REST APIs with automatic Swagger UI.",
    },
    {
      label: "Supabase Free Postgres & Auth",
      url: "https://supabase.com/docs",
      kind: "Deploy",
      note: "Free PostgreSQL database, RLS security & Auth.",
    },
    {
      label: "Vercel Free Hobby Hosting",
      url: "https://vercel.com/docs",
      kind: "Deploy",
      note: "Deploy Next.js / serverless APIs directly from GitHub.",
    },
    {
      label: "MDN Web Docs (HTTP, REST & JS)",
      url: "https://developer.mozilla.org/en-US/docs/Web/HTTP",
      kind: "Docs",
      note: "Clear guide to status codes, headers, CORS & fetch.",
    },
  ],
  Advanced: [
    {
      label: "Google ADK (google/adk-python)",
      url: "https://github.com/google/adk-python",
      kind: "Tool",
      note: "Open-source multi-agent framework with adk web tracing.",
    },
    {
      label: "The System Design Primer (GitHub)",
      url: "https://github.com/donnemartin/system-design-primer",
      kind: "Course",
      note: "Free open-source handbook for scaling, caching & queues.",
    },
    {
      label: "Hugging Face Free Courses (NLP / LLM)",
      url: "https://huggingface.co/learn",
      kind: "Course",
      note: "Free interactive courses on Transformers, RAG & Embeddings.",
    },
    {
      label: "Ollama (Run Open LLMs Locally for Free)",
      url: "https://ollama.com/",
      kind: "Tool",
      note: "Zero-cost local inference for Llama, Gemma & Qwen models.",
    },
  ],
};

export function getProjectE2EGuide(project: ProjectItem): ProjectE2EGuide {
  const folder = project.slug.replace(/[^a-z0-9-]/gi, "-").toLowerCase();
  const isAdvanced = project.difficulty === "Advanced";
  const isIntermediate = project.difficulty === "Intermediate";

  const setupCommands = isAdvanced
    ? [
        `mkdir ${folder} && cd ${folder}`,
        `python3 -m venv .venv && source .venv/bin/activate`,
        `pip install fastapi uvicorn pydantic pytest python-dotenv`,
        `git init && touch README.md .env.example .gitignore`,
      ]
    : isIntermediate
      ? [
          `mkdir ${folder} && cd ${folder}`,
          `python3 -m venv .venv && source .venv/bin/activate`,
          `pip install fastapi uvicorn pytest`,
          `git init && touch app.py test_app.py README.md`,
        ]
      : [
          `mkdir ${folder} && cd ${folder}`,
          `python3 --version  # ensure Python 3.10+`,
          `touch main.py test_main.py README.md`,
          `python3 main.py`,
        ];

  const folderTree = isAdvanced
    ? `${folder}/\n├── src/\n│   ├── main.py          # API / runner entrypoint\n│   ├── core.py          # Business / AI / pipeline logic\n│   └── schemas.py       # Pydantic input/output validation\n├── tests/\n│   └── test_core.py     # Unit & edge-case tests\n├── .env.example         # Placeholder env keys (never commit secrets!)\n├── requirements.txt\n└── README.md`
    : isIntermediate
      ? `${folder}/\n├── app.py               # Main API / app routes\n├── service.py           # Clean reusable logic\n├── test_app.py          # Automated verification tests\n├── .env.example\n└── README.md`
      : `${folder}/\n├── main.py              # Clean CLI / core logic\n├── test_main.py         # Simple assert / pytest checks\n└── README.md            # What it does & how to run`;

  const phases: ProjectE2EGuide["phases"] = [
    {
      title: "Phase 1 · Setup & Core Data Model",
      telugu: "ముందు project folder create చేసి virtual environment / starter code run చేయండి. ఒక్కో requirement ని clear function గా design చేయండి.",
      tasks: [
        `Create the project folder (${folder}/) and initialize Git.`,
        "Copy the starter code below and verify it runs cleanly locally.",
        "Define clean input/output types before adding extra features.",
      ],
    },
    {
      title: "Phase 2 · Build End-to-End Flow",
      telugu: "Architecture flow follow అవుతూ input → processing → storage/cache → output loop మొత్తం connect చేయండి.",
      tasks: project.requirements.slice(0, 3),
    },
    {
      title: "Phase 3 · Error Handling & Automated Tests",
      telugu: "Empty input, wrong types, duplicate clicks లాంటి edge cases handle చేసి pytest తో verify చేయండి.",
      tasks:
        project.testingChecklist.length > 0
          ? project.testingChecklist.slice(0, 3)
          : ["Verify happy path input.", "Handle invalid/empty inputs gracefully.", "Confirm zero hardcoded secrets."],
    },
    {
      title: "Phase 4 · Document & Deploy Free",
      telugu: "README.md లో screenshots + steps రాసి GitHub లో push చేయండి. Portfolio link share చేయడానికి free tier లో deploy చేయండి!",
      tasks: [
        "Write clear setup & run instructions in README.md.",
        "Push to a public GitHub repository (check .gitignore excludes .env).",
        isAdvanced
          ? "Deploy frontend/API on Vercel or Render free tier (or run Ollama locally)."
          : "Record a 60-second demo GIF/video and link the repo on your resume.",
      ],
    },
  ];

  const extraResources: FreeResource[] = [];
  if (project.worldSlug === "agentic-adk" || project.title.toLowerCase().includes("agent")) {
    extraResources.push({
      label: "Google ADK Quickstart Docs",
      url: "https://google.github.io/adk-docs/",
      kind: "Docs",
      note: "Step-by-step official guide for LlmAgent, tools & adk web.",
    });
  }
  if (project.title.toLowerCase().includes("rag") || project.title.toLowerCase().includes("document")) {
    extraResources.push({
      label: "pgvector (Free Open-Source Vector Search)",
      url: "https://github.com/pgvector/pgvector",
      kind: "Tool",
      note: "Store embeddings right inside PostgreSQL / Supabase.",
    });
  }

  return {
    setupCommands,
    folderTree,
    phases,
    freeResources: [...extraResources, ...BASE_RESOURCES[project.difficulty]],
  };
}
