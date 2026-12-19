import type { ProjectItem } from "@/types/codeverse";

export const PROJECTS: ProjectItem[] = [
  {
    id: "p-1",
    slug: "smart-calculator",
    title: "CLI Smart Calculator",
    difficulty: "Beginner",
    worldSlug: "python",
    estimatedHours: 2,
    xpReward: 150,
    summary: "Build a clean Python calculator supporting +, -, *, /, division-by-zero checks, and history.",
    skills: ["Variables", "Functions", "Conditions", "Error Handling"],
    requirements: [
      "Accept two numbers and an operator (+, -, *, /).",
      "Handle invalid division by zero safely without crashing.",
      "Wrap operations inside clean reusable functions.",
    ],
    architecture: ["Input Parser", "Operation Functions", "Safe Division Guard", "Output Formatter"],
    teluguSteps: [
      "మొదట add, subtract, multiply, divide అనే 4 small functions రాయండి.",
      "divide function లో b == 0 అయితే crash కాకుండా error message return చేయండి.",
      "user దగ్గర నుండి numbers తీసుకుని float() లో convert చేసి calculate చేయండి.",
      "clean f-string తో result print చేయండి.",
    ],
    starterCode: `def calculate(a, b, op):
    if op == "+":
        return a + b
    elif op == "-":
        return a - b
    elif op == "*":
        return a * b
    elif op == "/":
        if b == 0:
            return "Error: cannot divide by zero"
        return a / b
    return "Unknown operator"

print(calculate(12, 4, "+"))
print(calculate(12, 0, "/"))
`,
    challenges: ["Add exponent (**) and modulo (%) operators.", "Store the last 5 calculations in a list."],
    testingChecklist: ["Addition works for positive & negative numbers", "Division by zero returns safe message", "Unknown operator handled cleanly"],
    finalExplanationTelugu: "ఈ project తో functions, if/elif/else branching, మరియు defensive error handling ఒకే real program లో ఎలా పనిచేస్తాయో నేర్చుకుంటారు.",
  },
  {
    id: "p-2",
    slug: "number-guessing-game",
    title: "Number Guessing Game",
    difficulty: "Beginner",
    worldSlug: "fundamentals",
    estimatedHours: 2,
    xpReward: 160,
    summary: "Create an interactive game that guides players with 'Too High / Too Low' hints until they guess the secret number.",
    skills: ["Loops", "Conditions", "Counters", "Game Logic"],
    requirements: [
      "Track the number of attempts.",
      "Print 'Too high' or 'Too low' hints after each guess.",
      "Congratulate the player with total attempts used.",
    ],
    architecture: ["Secret Target", "Guess Loop", "Hint Engine", "Attempt Counter"],
    teluguSteps: [
      "secret number ఒక variable లో పెట్టండి (e.g., 42).",
      "guesses list లేదా loop తో ఒక్కో guess ని check చేయండి.",
      "guess > secret అయితే 'Too high', guess < secret అయితే 'Too low' print చేయండి.",
      "match అయితే break చేసి attempts count చూపించండి.",
    ],
    starterCode: `secret = 42
guesses = [20, 60, 42]
attempts = 0

for guess in guesses:
    attempts += 1
    if guess < secret:
        print(f"Guess {guess}: Too low!")
    elif guess > secret:
        print(f"Guess {guess}: Too high!")
    else:
        print(f"Correct! Found {secret} in {attempts} attempts.")
        break
`,
    challenges: ["Add a max limit of 5 attempts.", "Show the player's score based on remaining tries."],
    testingChecklist: ["Low guesses print hint", "High guesses print hint", "Exact match exits loop"],
    finalExplanationTelugu: "ఈ game Binary Search intuition కి first step — ప్రతి guess లో range తగ్గించుకోవడం నేర్చుకుంటారు.",
  },
  {
    id: "p-3",
    slug: "todo-list-manager",
    title: "Task & To-Do List Manager",
    difficulty: "Beginner",
    worldSlug: "python",
    estimatedHours: 3,
    xpReward: 180,
    summary: "Manage daily tasks with add, list, complete, and delete operations using Python lists and dictionaries.",
    skills: ["Lists", "Dictionaries", "Functions", "Loops"],
    requirements: [
      "Add a task with title and completed status.",
      "Mark tasks as completed by index.",
      "Display clean summary of pending vs completed tasks.",
    ],
    architecture: ["Task Store (List of Dicts)", "CRUD Functions", "Renderer"],
    teluguSteps: [
      "ప్రతి task ని dict గా store చేయండి: {'title': ..., 'done': False}.",
      "add_task, complete_task, show_tasks functions రాయండి.",
      "for loop తో అన్ని tasks ని clean checkbox style లో print చేయండి.",
    ],
    starterCode: `tasks = []

def add_task(title):
    tasks.append({"title": title, "done": False})

def complete_task(index):
    if 0 <= index < len(tasks):
        tasks[index]["done"] = True

def show_tasks():
    for i in range(len(tasks)):
        t = tasks[i]
        status = "DONE" if t["done"] else "TODO"
        print(f"{i + 1}. [{status}] {t['title']}")

add_task("Learn Python Lists")
add_task("Practice Loops")
complete_task(0)
show_tasks()
`,
    challenges: ["Add priority levels (High/Medium/Low).", "Filter only pending tasks."],
    testingChecklist: ["Tasks append properly", "Invalid index does not crash", "Completed status toggles"],
    finalExplanationTelugu: "CRUD (Create, Read, Update, Delete) concept — ప్రతి software app కి ఇదే foundation.",
  },
  {
    id: "p-4",
    slug: "expense-tracker",
    title: "Personal Expense Tracker",
    difficulty: "Beginner",
    worldSlug: "python",
    estimatedHours: 3,
    xpReward: 200,
    summary: "Track monthly spending by category, calculate totals, and identify your top expense category.",
    skills: ["Dictionaries", "Aggregation", "Loops", "Formatting"],
    requirements: [
      "Record expenses with amount and category.",
      "Compute overall total and category-wise totals.",
      "Warn when total exceeds monthly budget.",
    ],
    architecture: ["Expense Ledger", "Category Aggregator", "Budget Alert"],
    teluguSteps: [
      "expenses list లో amount మరియు category store చేయండి.",
      "dict ఉపయోగించి ప్రతి category కి total sum calculate చేయండి.",
      "budget దాటితే alert message print చేయండి.",
    ],
    starterCode: `expenses = [
    {"item": "Lunch", "category": "Food", "amount": 250},
    {"item": "Metro", "category": "Travel", "amount": 80},
    {"item": "Dinner", "category": "Food", "amount": 320}
]

total = 0
by_cat = {}
for e in expenses:
    total += e["amount"]
    c = e["category"]
    by_cat[c] = by_cat.get(c, 0) + e["amount"]

print("Total:", total)
print("By category:", by_cat)
`,
    challenges: ["Find the highest spending category.", "Add savings percentage calculation."],
    testingChecklist: ["Category aggregation matches manual sum", "Budget warning triggers correctly"],
    finalExplanationTelugu: "Real-world data aggregation pattern ఇది — analytics dashboards అన్నీ ఇదే logic వాడతాయి.",
  },
  {
    id: "p-5",
    slug: "student-management-system",
    title: "Student Management System (OOP)",
    difficulty: "Intermediate",
    worldSlug: "oop",
    estimatedHours: 5,
    xpReward: 260,
    summary: "Design a modular Student & Classroom system using OOP classes, encapsulation, and grade reports.",
    skills: ["Classes", "Objects", "Encapsulation", "Reporting"],
    requirements: [
      "Student class storing name, roll number, and marks.",
      "Calculate average and assign grade (A/B/C).",
      "Classroom registry supporting search by roll number.",
    ],
    architecture: ["Student Entity", "Grade Calculator", "Registry Manager"],
    teluguSteps: [
      "Student class లో __init__ ద్వారా name, marks initialize చేయండి.",
      "average() మరియు grade() methods రాయండి.",
      "Multiple student objects create చేసి topper ని find చేయండి.",
    ],
    starterCode: `# Paste into Python 3 / external sandbox for full OOP support
class Student:
    def __init__(self, name, marks):
        self.name = name
        self.marks = marks

    def average(self):
        return sum(self.marks) / len(self.marks)

    def grade(self):
        avg = self.average()
        if avg >= 85:
            return "A"
        elif avg >= 70:
            return "B"
        return "C"

s1 = Student("Haritha", [88, 92, 85])
print(s1.name, s1.average(), s1.grade())
`,
    challenges: ["Add attendance tracking.", "Export report cards as JSON."],
    testingChecklist: ["Average computes accurately", "Grade boundaries verified", "Search handles missing roll numbers"],
    finalExplanationTelugu: "Real enterprise systems లో entities ని clean classes గా design చేయడం నేర్చుకుంటారు.",
  },
  {
    id: "p-6",
    slug: "fastapi-rest-api",
    title: "Production REST API (FastAPI)",
    difficulty: "Intermediate",
    worldSlug: "web-backend",
    estimatedHours: 6,
    xpReward: 320,
    summary: "Build a validated REST API with FastAPI, Pydantic models, CRUD endpoints, and OpenAPI docs.",
    skills: ["HTTP", "REST APIs", "JSON", "Validation", "FastAPI"],
    requirements: [
      "GET /items, POST /items, PUT /items/{id}, DELETE /items/{id}.",
      "Strict request validation with Pydantic schemas.",
      "Proper HTTP status codes (200, 201, 404, 422).",
    ],
    architecture: ["Client", "FastAPI Router", "Pydantic Validator", "PostgreSQL / In-Memory Store"],
    teluguSteps: [
      "FastAPI app మరియు Pydantic Item model define చేయండి.",
      "CRUD routes రాసి 404 HTTPException handle చేయండి.",
      "/docs open చేసి Swagger UI లో ప్రతి endpoint test చేయండి.",
    ],
    starterCode: `from fastapi import FastAPI, HTTPException
from pydantic import BaseModel

app = FastAPI()

class Item(BaseModel):
    title: str
    done: bool = False

db = []

@app.get("/items")
def list_items():
    return db

@app.post("/items", status_code=201)
def create_item(item: Item):
    db.append(item.model_dump())
    return {"id": len(db) - 1, **item.model_dump()}
`,
    challenges: ["Connect SQLAlchemy + PostgreSQL.", "Add JWT Bearer authentication."],
    testingChecklist: ["201 returned on POST", "404 returned for missing ID", "Invalid payload returns 422"],
    finalExplanationTelugu: "Modern Python backends (AI APIs కూడా!) చాలా వరకు FastAPI పైనే నడుస్తాయి.",
  },
  {
    id: "p-7",
    slug: "rag-telugu-chatbot",
    title: "RAG Document Q&A Chatbot",
    difficulty: "Advanced",
    worldSlug: "genai",
    estimatedHours: 10,
    xpReward: 480,
    summary: "Architect a Retrieval Augmented Generation chatbot that answers questions from your own PDFs in conversational Telugu.",
    skills: ["Embeddings", "Vector DB", "Prompt Engineering", "RAG", "LLM Safety"],
    requirements: [
      "Chunk uploaded documents with overlapping windows.",
      "Generate embeddings and store in a vector index.",
      "Retrieve top-k chunks and ground the LLM response with citations.",
    ],
    architecture: ["Document Loader", "Text Chunker", "Embedding Model", "Vector Store", "LLM Prompt Builder"],
    teluguSteps: [
      "Documents ని 500-token chunks గా split చేయండి (50-token overlap తో).",
      "ప్రతి chunk కి embedding vector create చేసి vector DB లో store చేయండి.",
      "User question ని embed చేసి cosine similarity తో top 3 chunks retrieve చేయండి.",
      "ఆ chunks ని context గా ఇచ్చి Telugu లో accurate answer రాయమని LLM కి prompt ఇవ్వండి.",
    ],
    starterCode: `def build_rag_prompt(question: str, chunks: list[str]) -> str:
    context = "\\n---\\n".join(chunks)
    return f"""Answer in conversational Telugu using English technical terms.
Use ONLY the context below. If missing, say you do not have that information.

Context:
{context}

Question: {question}
"""

sample = build_rag_prompt(
    "What is RAM?",
    ["RAM is fast volatile working memory used while programs run."]
)
print(sample)
`,
    challenges: ["Add source page citations.", "Implement hybrid keyword + semantic search."],
    testingChecklist: ["Answers stay grounded in retrieved context", "Missing info triggers honest refusal", "Latency under 3 seconds"],
    finalExplanationTelugu: "AI Engineering interviews లో అత్యంత అడిగే architecture ఇది — RAG pipeline end-to-end build చేయడం నేర్చుకుంటారు.",
  },
  {
    id: "p-8",
    slug: "ai-coding-agent",
    title: "AI Personal Coding Agent",
    difficulty: "Advanced",
    worldSlug: "genai",
    estimatedHours: 12,
    xpReward: 550,
    summary: "Build a tool-calling AI agent workflow that reads errors, searches documentation, and proposes verified fixes.",
    skills: ["AI Agents", "Tool Calling", "Evaluation", "Safety Guardrails"],
    requirements: [
      "Define structured tool schemas (search_docs, explain_error, generate_quiz).",
      "Implement step-limit guardrails to avoid infinite agent loops.",
      "Log every tool call transparently for debugging and evaluation.",
    ],
    architecture: ["Planner LLM", "Tool Registry", "Execution Guardrail", "Trace Logger"],
    teluguSteps: [
      "Agent కి అవసరమైన tools ని JSON schema తో define చేయండి.",
      "Loop లో LLM decision తీసుకుని tool call చేస్తుందో లేదో check చేయండి.",
      "max_steps = 5 పెట్టి infinite loops ఆపండి.",
      "Final verified answer user కి stream చేయండి.",
    ],
    starterCode: `TOOLS = {
    "define_term": lambda term: f"Definition lookup for: {term}",
}

def simple_agent(task: str):
    if "define" in task.lower():
        term = task.split()[-1]
        return TOOLS["define_term"](term)
    return "Direct explanation ready."

print(simple_agent("Please define recursion"))
`,
    challenges: ["Add human-in-the-loop approval for destructive actions.", "Evaluate agent accuracy on 20 test tasks."],
    testingChecklist: ["Tool schema validates strictly", "Step limit stops runaway loops", "Audit log records every step"],
    finalExplanationTelugu: "Modern AI systems simple chatbots కాదు — tools వాడే autonomous agents! ఈ project మిమ్మల్ని AI Engineer level కి తీసుకెళ్తుంది.",
  },
  {
    id: "p-9",
    slug: "capstone-google-adk-research-team",
    title: "Capstone: Multi-Agent Research & Travel Team (Google ADK)",
    difficulty: "Advanced",
    worldSlug: "agentic-adk",
    estimatedHours: 16,
    xpReward: 700,
    summary: "Ship a production multi-agent app using open-source google/adk-python (LlmAgent, ParallelAgent, SequentialAgent, Runner, SessionService) + OpenRouter/Gemini.",
    skills: ["Google ADK", "ParallelAgent", "SequentialAgent", "MCP Tools", "SessionService"],
    requirements: [
      "Run two specialist LlmAgents (flights & hotels or docs & benchmarks) concurrently via ParallelAgent.",
      "Share results through SessionService output_key into a Summarizer LlmAgent.",
      "Include an adk web trace evaluation suite and max_steps guardrails.",
    ],
    architecture: ["Runner", "SequentialAgent", "ParallelAgent (2 Specialists)", "SessionService", "Summarizer LlmAgent"],
    teluguSteps: [
      "`pip install google-adk` చేసి `adk create research_team` తో project scaffold చేయండి.",
      "Docstrings & type hints తో pure Python tool functions define చేయండి.",
      "Independent tools ని ParallelAgent లో, final synthesis ని SequentialAgent లో wire చేయండి.",
      "`adk web` run చేసి every event, tool call, latency trace ని browser లో inspect చేయండి.",
    ],
    starterCode: `# Open-source stack: google-adk + FastAPI
from google.adk.agents import LlmAgent, ParallelAgent, SequentialAgent

researcher = LlmAgent(name="researcher", model="gemini-2.0-flash", output_key="facts")
critic = LlmAgent(name="critic", model="gemini-2.0-flash", output_key="review")

parallel_step = ParallelAgent(name="gather", sub_agents=[researcher, critic])
writer = LlmAgent(name="writer", model="gemini-2.0-flash", instruction="Use facts & review.")

root_agent = SequentialAgent(name="capstone_team", sub_agents=[parallel_step, writer])
`,
    challenges: ["Expose the agent behind a FastAPI streaming endpoint.", "Add a LoopAgent for automated fact-check revision."],
    testingChecklist: ["Parallel sub-agents complete faster than sequential", "output_key flows cleanly into summarizer", "Zero unguarded infinite loops"],
    finalExplanationTelugu: "Resume లో 'Built deterministic multi-agent system with Google ADK & MCP tools' అని చెప్తే AI Engineer interviews లో instant stand-out!",
  },
  {
    id: "p-10",
    slug: "capstone-distributed-url-shortener",
    title: "Capstone: Scalable URL Shortener & Analytics (FastAPI + Redis)",
    difficulty: "Advanced",
    worldSlug: "system-design-pro",
    estimatedHours: 14,
    xpReward: 650,
    summary: "Engineer a production-ready short-link service demonstrating caching, rate limiting (429), idempotent creation, and PostgreSQL persistence.",
    skills: ["System Design", "FastAPI", "Redis Cache", "Rate Limiting", "PostgreSQL"],
    requirements: [
      "POST /shorten with Base62 short codes and idempotency key support.",
      "GET /{code} serving 302 redirects from Redis cache in <5ms with DB fallback.",
      "Sliding-window rate limiter returning HTTP 429 on bursts.",
    ],
    architecture: ["Client", "Rate Limiter (429)", "FastAPI", "Redis Cache (TTL)", "PostgreSQL + Async Analytics Queue"],
    teluguSteps: [
      "Base62 encoding helper రాసి unique short code generate చేయండి.",
      "Redis cache-aside pattern add చేసి DB load 90% తగ్గించండి (explicit TTL తో).",
      "Click analytics ని redirect path block చేయకుండా background queue లో log చేయండి.",
      "Docker Compose తో FastAPI + Redis + Postgres local గా run చేసి load-test చేయండి.",
    ],
    starterCode: `ALPHABET = "0123456789abcdefghijklmnopqrstuvwxyzABCDEFGHIJKLMNOPQRSTUVWXYZ"

def encode_base62(num: int) -> str:
    if num == 0:
        return ALPHABET[0]
    chars = []
    while num > 0:
        chars.append(ALPHABET[num % 62])
        num //= 62
    return "".join(reversed(chars))

print("Short code for ID 12543:", encode_base62(12543))
`,
    challenges: ["Add custom expiration timestamps.", "Handle cache stampede with locking/jitter."],
    testingChecklist: ["Cache hit skips DB query", "Duplicate idempotency key returns same code", "Burst exceeding limit returns 429"],
    finalExplanationTelugu: "Backend & System Design interviews లో అత్యంత classic question — దీన్ని end-to-end build చేస్తే confidence skyrocket అవుతుంది!",
  },
  {
    id: "p-11",
    slug: "capstone-telugu-voice-rag-tutor",
    title: "Capstone: Telugu Voice-First RAG Study App (OpenRouter + Edge TTS)",
    difficulty: "Advanced",
    worldSlug: "genai",
    estimatedHours: 18,
    xpReward: 750,
    summary: "Build a zero-cost open-source bilingual study app combining PDF chunking, vector search, OpenRouter free-tier models, and Edge Neural Telugu TTS.",
    skills: ["OpenRouter", "RAG", "Edge TTS", "Next.js", "PostgreSQL pgvector"],
    requirements: [
      "Ingest PDF/Markdown notes into overlapping chunks stored in Supabase pgvector (or SQLite/Chroma).",
      "Query OpenRouter (`google/gemini-2.0-flash-exp:free` or Llama 3.3 free tier) with strict Telugu+English grounding prompt.",
      "Synthesize spoken Telugu explanations via Microsoft Edge TTS (`te-IN-ShrutiNeural`).",
    ],
    architecture: ["PDF/MD Loader", "Chunker + Embeddings", "pgvector / Chroma", "OpenRouter LLM", "Edge Neural Telugu TTS"],
    teluguSteps: [
      "OpenRouter API key (free tier) setup చేసి server route ద్వారా call చేయండి.",
      "Notes ని 400–600 token chunks గా split చేసి pgvector / ChromaDB లో index చేయండి.",
      "Answers ఎప్పుడూ retrieved source chunks కి grounded గా ఉండేలా prompt guardrails రాయండి.",
      "Edge TTS తో spoken Telugu MP3 stream చేసి mobile users కి hands-free learning ఇవ్వండి.",
    ],
    starterCode: `# Grounded Telugu + English RAG system prompt template
def make_prompt(context: str, question: str) -> str:
    return f"""You are a friendly Telugu CS teacher.
Answer in ~80% conversational Telugu + 20% English technical terms.
Use ONLY the context below.

Context:
{context}

Question: {question}
"""

print(make_prompt("CAP theorem forces CP or AP on network partition.", "What is CAP?"))
`,
    challenges: ["Add clickable source citations.", "Support Hindi & Tamil language toggle using the same decoupled pipeline."],
    testingChecklist: ["Missing facts produce honest refusal", "Audio fallback works when TTS fails", "No API keys exposed to client"],
    finalExplanationTelugu: "Zero-budget open-source AI stack తో real users కోసం complete product ship చేయడం నేర్చుకుంటారు!",
  },
];
