import type { Lesson } from "@/types/codeverse";

export const PRO_LESSONS: Lesson[] = [
  {
    id: "l-adk-1",
    worldSlug: "agentic-adk",
    moduleTitle: "Module 1: Google ADK Architecture",
    order: 1,
    title: "Multi-Agent Systems with Google ADK (adk-python)",
    slug: "google-adk-multi-agent",
    level: "Advanced",
    durationMinutes: 14,
    xpReward: 120,
    objectives: [
      "Build modular reasoning agents using LlmAgent and Python/MCP tools.",
      "Orchestrate deterministic workflows with SequentialAgent, ParallelAgent, and LoopAgent.",
      "Manage shared state and execution using Runner and SessionService.",
    ],
    teluguExplanationParagraphs: [
      "ఒక్క LLM prompt తో complex task చేయడం కష్టం. Google **Agent Development Kit (google/adk-python)** ద్వారా మనం team of specialist AI agents ని clean Python code తో build చేయొచ్చు!",
      "ప్రతి specialist ఒక **`LlmAgent`** — దానికి own `model`, `instruction`, `tools`, మరియు `output_key` ఉంటాయి. Independent పనులను **`ParallelAgent`** ఒకేసారి run చేస్తుంది, step-by-step pipelines కోసం **`SequentialAgent`**, quality refine చేయడానికి (Writer ↔ Critic) **`LoopAgent`** వాడతాం!",
      "**`SessionService`** అన్ని agents మధ్య shared memory/context ని save చేస్తుంది, **`Runner`** మొత్తం workflow lifecycle ని execute చేసి events route చేస్తుంది. Local testing కోసం `adk run` మరియు trace UI కోసం `adk web` ready గా ఉంటాయి.",
    ],
    englishDefinition:
      "Google ADK (Agent Development Kit) is an open-source, code-first Python framework for building, orchestrating, evaluating, and deploying multi-agent AI systems using LlmAgent units, deterministic workflow controllers (Sequential, Parallel, Loop), Runner, and SessionService.",
    realLifeAnalogy: {
      title: "Travel Agency Team (ట్రావెల్ ఏజెన్సీ టీమ్)",
      teluguStory:
        "Flight agent మరియు Hotel agent ఒకేసారి options వెతుకుతారు (**ParallelAgent**). వాళ్ళు తెచ్చిన details ని shared notepad (**SessionService**) లో రాస్తారు. ఆ తర్వాత Itinerary agent దాన్ని summarize చేస్తాడు (**SequentialAgent**).",
      mapping: [
        { realWorld: "Flight / Hotel specialist", programming: "LlmAgent + tools" },
        { realWorld: "Both searching at once", programming: "ParallelAgent" },
        { realWorld: "Step-by-step assembly", programming: "SequentialAgent" },
        { realWorld: "Shared office notepad", programming: "SessionService + output_key" },
      ],
    },
    diagramType: "adk-agent",
    stepByStep: [
      { step: 1, title: "Define Tools", telugu: "Plain Python functions (with docstrings & type hints) రాయండి." },
      { step: 2, title: "Compose LlmAgents", telugu: "Specialist agents ని `ParallelAgent` / `SequentialAgent` / `LoopAgent` తో కలపండి." },
      { step: 3, title: "Run & Trace", telugu: "`Runner` + `InMemorySessionService` తో run చేసి `adk web` లో traces inspect చేయండి." },
    ],
    codeExample: {
      language: "python",
      code: `# Google ADK (google-adk) multi-agent architecture
from google.adk.agents import LlmAgent, ParallelAgent, SequentialAgent
from google.adk.runners import Runner
from google.adk.sessions import InMemorySessionService

def fetch_flights(city: str) -> str:
    """Gets available flights to a city."""
    return f"Flight AI-101 to {city} ($500)"

flight_agent = LlmAgent(
    name="flight_agent",
    model="gemini-2.0-flash",
    tools=[fetch_flights],
    instruction="Fetch flights for the requested city.",
    output_key="flight_info",
)

root_agent = SequentialAgent(
    name="trip_pipeline",
    sub_agents=[flight_agent],
)`,
      output: "Pipeline ready: SequentialAgent(trip_pipeline) -> [flight_agent]",
    },
    lineByLine: [
      { line: "2-4", code: "from google.adk.agents import ...", telugu: "ADK లో core agent & runner classes import చేస్తున్నాం." },
      { line: "6-8", code: "def fetch_flights(city: str) -> str:", telugu: "Docstring & type hint LLM కి tool ఎలా call చేయాలో చెప్తాయి!" },
      { line: "10-16", code: "flight_agent = LlmAgent(...)", telugu: "Tool ని `output_key='flight_info'` తో session state లో save చేస్తుంది." },
      { line: "18-21", code: "root_agent = SequentialAgent(...)", telugu: "Deterministic execution order guarantee చేసే root orchestrator." },
    ],
    commonMistakes: [
      {
        title: "Missing docstrings on ADK tool functions",
        wrongCode: "def get_data(x): return x",
        rightCode: 'def get_data(city: str) -> str:\n    """Returns weather for a city."""',
        teluguWhy: "LLM tool ఎప్పుడు వాడాలో నిర్ణయించుకోవడానికి function docstring & type hints ని చదువుతుంది.",
      },
    ],
    memoryNotes: {
      oneLineTelugu: "LlmAgent = Specialist, Parallel/Sequential/Loop = Workflow, SessionService = Shared Memory.",
      keyPoints: ["Deterministic workflows beat fragile mega-prompts", "output_key shares data across agents", "adk web visualizes every event & tool call"],
      memoryTrick: "S-P-L Workflows: Sequential (→), Parallel (⇉), Loop (↻)!",
    },
    quickRevision: ["LlmAgent + tools", "Sequential / Parallel / Loop", "Runner + SessionService", "adk create / run / web"],
    codingChallenge: {
      title: "Simulate Session State Passing",
      instructions: "Store `state = {'flight_info': 'AI-101'}` and print `Itinerary: AI-101`.",
      teluguHint: "`state['flight_info']` ని f-string లో వాడండి.",
      starterCode: `state = {"flight_info": "AI-101"}\n# Print: Itinerary: AI-101\n`,
      solutionCode: `state = {"flight_info": "AI-101"}\nprint(f"Itinerary: {state['flight_info']}")`,
      expectedOutput: "Itinerary: AI-101",
    },
    interviewQuestions: [
      {
        question: "When should you use a SequentialAgent/ParallelAgent instead of letting a single LLM route everything?",
        englishAnswer: "Use deterministic workflow agents whenever the execution order or concurrency is known ahead of time — it reduces latency, lowers token cost, prevents routing mistakes, and makes evaluation reproducible.",
        teluguTip: "Predictability, latency, cost & debuggability అని 4 key benefits చెప్పండి.",
      },
    ],
    practicalApplication: {
      title: "Production Multi-Agent Apps",
      telugu: "Code review pipelines, travel planners, deep research assistants అన్నీ ADK patterns పై build చేస్తారు.",
      examples: ["Researcher → Writer → Critic loop", "Parallel RAG + Web Search", "Automated SRE incident triagers"],
    },
    quizQuestionIds: ["q-rag-1"],
    hasAudioScript: true,
    isPublished: true,
  },
  {
    id: "l-nn-1",
    worldSlug: "ai-ml",
    moduleTitle: "Module 2: Deep Learning & NLP",
    order: 2,
    title: "Neural Networks, Backpropagation & Transformers",
    slug: "neural-networks-transformers",
    level: "Advanced",
    durationMinutes: 13,
    xpReward: 105,
    objectives: [
      "Understand neurons, weights, biases, and activation functions.",
      "Build clear intuition for Forward Pass vs Backpropagation.",
      "See how Self-Attention powers modern Transformers & LLMs.",
    ],
    teluguExplanationParagraphs: [
      "**Neural Network** అనేది చిన్న math units (neurons) తో కట్టిన multi-layer team. Input layer numbers తీసుకుంటుంది, Hidden layers patterns గుర్తిస్తాయి, Output layer final prediction ఇస్తుంది.",
      "**Forward pass** లో prediction చేస్తుంది. Error (loss) ని measure చేసి, ఏ weight వల్ల ఆ error వచ్చిందో వెనక్కి trace చేస్తూ weights adjust చేయడమే **Backpropagation**!",
      "Modern NLP & LLMs (Gemini, GPT) **Transformer** architecture వాడతాయి. అందులోని **Self-Attention** ఒక sentence లో ఏ word ఏ word కి related ఉందో dynamic గా focus చేస్తుంది.",
    ],
    englishDefinition:
      "A neural network learns hierarchical representations through weighted layers and nonlinear activations, trained via forward propagation and backpropagation of gradients. Transformers use self-attention to weigh relationships across all tokens in parallel.",
    realLifeAnalogy: {
      title: "Feedback Loop for a Cricket Batsman",
      teluguStory:
        "Ball ఆడటం = **Forward Pass**. Out అవ్వడం/error తెలుసుకోవడం = **Loss**. Coach replay చూసి timing ఎలా adjust చేయాలో చెప్పడం = **Backpropagation**!",
      mapping: [
        { realWorld: "Playing the shot", programming: "Forward Pass" },
        { realWorld: "Checking mistake", programming: "Loss Function" },
        { realWorld: "Coach adjusting stance", programming: "Backpropagation + Optimizer" },
      ],
    },
    diagramType: "neural-net",
    stepByStep: [
      { step: 1, title: "Multiply & Add", telugu: "`z = w * x + b` (weights × inputs + bias)." },
      { step: 2, title: "Apply Activation (ReLU)", telugu: "Negative values ని 0 చేసి non-linearity add చేస్తుంది." },
      { step: 3, title: "Backprop & Update", telugu: "Gradient ఆధారంగా weights slowly improve అవుతాయి." },
    ],
    codeExample: {
      language: "python",
      code: `# Single neuron forward pass + ReLU activation
def relu(z):
    if z > 0:
        return z
    return 0

x = 2.0
weight = 1.5
bias = -0.5
z = weight * x + bias
print("Raw z:", z)
print("ReLU output:", relu(z))`,
      output: "Raw z: 2.5\nReLU output: 2.5",
    },
    lineByLine: [
      { line: "2-5", code: "def relu(z):", telugu: "Positive values pass అవుతాయి, negatives 0 అవుతాయి." },
      { line: "10", code: "z = weight * x + bias", telugu: "Every single neural network neuron core equation ఇదే!" },
    ],
    commonMistakes: [
      {
        title: "Skipping activation functions",
        wrongCode: "# Stacking linear layers without ReLU",
        rightCode: "# Add ReLU / GELU between hidden layers",
        teluguWhy: "Non-linear activation లేకపోతే 100 layers ఉన్నా అది ఒకే simple straight line లా పనిచేస్తుంది.",
      },
    ],
    memoryNotes: {
      oneLineTelugu: "Forward = Predict, Loss = Error, Backprop = Blame & Fix weights.",
      keyPoints: ["ReLU removes negative signals", "Self-Attention relates tokens in parallel", "Transformers replaced sequential RNN bottlenecks"],
      memoryTrick: "Attention = 'Which other words in this sentence matter right now?'",
    },
    quickRevision: ["y = activation(Wx + b)", "Backprop uses chain rule", "Self-Attention: Q, K, V"],
    codingChallenge: {
      title: "Test ReLU on Negative Input",
      instructions: "Define `relu(z)` and print `relu(-3)` (should output `0`).",
      teluguHint: "If `z > 0` return `z` else return `0`.",
      starterCode: `def relu(z):\n    if z > 0:\n        return z\n    return 0\n\nprint(relu(-3))\n`,
      solutionCode: `def relu(z):\n    if z > 0:\n        return z\n    return 0\n\nprint(relu(-3))`,
      expectedOutput: "0",
    },
    interviewQuestions: [
      {
        question: "Why did Transformers largely replace RNNs for modern NLP?",
        englishAnswer: "RNNs process tokens sequentially (slow to parallelize and struggle with long-range dependencies), whereas Transformers process all tokens in parallel using self-attention.",
        teluguTip: "Parallel training + long-range context capture అని emphasize చేయండి.",
      },
    ],
    practicalApplication: {
      title: "Powering Speech, Vision & Telugu LLMs",
      telugu: "Voice translation, medical imaging, code generation — అన్నీ deep neural networks & transformers ఏ.",
      examples: ["Gemini / GPT LLMs", "Whisper speech-to-text", "Image classification CNNs/ViTs"],
    },
    quizQuestionIds: ["q-rag-1"],
    hasAudioScript: true,
    isPublished: true,
  },
  {
    id: "l-sd-1",
    worldSlug: "system-design-pro",
    moduleTitle: "Module 1: Scalable Systems",
    order: 1,
    title: "System Design: Load Balancing, Caching & Real-Life Incidents",
    slug: "system-design-caching-incidents",
    level: "Advanced",
    durationMinutes: 14,
    xpReward: 110,
    objectives: [
      "Scale a web app from 100 to 1 million users.",
      "Apply Load Balancing, Redis Caching, Rate Limiting, and Message Queues.",
      "Debug real-life production outages calmly.",
    ],
    teluguExplanationParagraphs: [
      "మీ app viral అయ్యి ఒకేసారి 1,00,000 users వస్తే single server crash అవుతుంది! అందుకే **Load Balancer** traffic ని multiple servers కి equal గా distribute చేస్తుంది.",
      "Same database query మళ్ళీ మళ్ళీ run చేయకుండా, hot data ని fast in-memory **Cache (Redis)** లో పెడితే latency 200ms నుండి 2ms కి పడిపోతుంది!",
      "Real-life scenario: Flash sale రోజు DB overload అవుతుంటే? **Rate Limiting** bots ని block చేస్తుంది, **Message Queue (Kafka/SQS)** heavy jobs (emails, PDFs) ని background లో safely process చేస్తుంది.",
    ],
    englishDefinition:
      "Scalable system design distributes traffic across stateless servers via load balancers, serves hot reads from low-latency caches, protects capacity with rate limits, and decouples heavy async work through message queues.",
    realLifeAnalogy: {
      title: "Busy Movie Theater Opening Day",
      teluguStory:
        "Entrance manager crowd ని 4 counters కి పంపడం = **Load Balancer**. ముందే print చేసి పెట్టిన popular tickets = **Cache**. Limit per person = **Rate Limiter**.",
      mapping: [
        { realWorld: "Crowd manager", programming: "Load Balancer" },
        { realWorld: "Pre-printed tickets", programming: "Redis / CDN Cache" },
        { realWorld: "Max 4 tickets per user", programming: "Rate Limiter (429)" },
      ],
    },
    diagramType: "system-design",
    stepByStep: [
      { step: 1, title: "Add CDN + Load Balancer", telugu: "Static assets edge వద్ద cache చేసి API traffic split చేయండి." },
      { step: 2, title: "Introduce Redis Cache", telugu: "Read-heavy endpoints కి TTL తో caching add చేయండి." },
      { step: 3, title: "Offload async jobs", telugu: "Slow emails/video jobs ని background queue కి పంపండి." },
    ],
    codeExample: {
      language: "python",
      code: `# Simple rate limiter check (sliding quota concept)
def allow_request(count, limit):
    if count >= limit:
        return "429 Too Many Requests"
    return "200 OK"

print(allow_request(3, 5))
print(allow_request(5, 5))`,
      output: "200 OK\n429 Too Many Requests",
    },
    lineByLine: [
      { line: "2-5", code: "def allow_request(count, limit):", telugu: "Quota exceed అయితే server ని కాపాడడానికి 429 return చేస్తోంది." },
    ],
    commonMistakes: [
      {
        title: "Caching without expiration (TTL) or invalidation",
        wrongCode: "cache.set('price', 100)  # Stale forever!",
        rightCode: "cache.set('price', 100, ttl=60)",
        teluguWhy: "TTL లేకపోతే users కి పాత stale data ఎప్పటికీ కనిపిస్తుంది!",
      },
    ],
    memoryNotes: {
      oneLineTelugu: "LB spreads traffic, Cache cuts DB load, Queue smooths spikes, Rate Limiter blocks abuse.",
      keyPoints: ["HTTP 429 = Too Many Requests", "Cache-aside pattern", "Horizontal scaling > Vertical limit"],
      memoryTrick: "Traffic Spike? L-C-R-Q: Load Balancer, Cache, Rate Limit, Queue!",
    },
    quickRevision: ["Stateless API servers scale easily", "CDN caches static files at edge", "Always set cache TTL"],
    codingChallenge: {
      title: "Cache Hit Check",
      instructions: "Given `cache = {'user_1': 'Sai'}`, print `HIT: Sai` if `'user_1'` is in `cache`.",
      teluguHint: "`if 'user_1' in cache:` check చేసి print చేయండి.",
      starterCode: `cache = {"user_1": "Sai"}\nif "user_1" in cache:\n    print(f"HIT: {cache['user_1']}")\n`,
      solutionCode: `cache = {"user_1": "Sai"}\nif "user_1" in cache:\n    print(f"HIT: {cache['user_1']}")`,
      expectedOutput: "HIT: Sai",
    },
    interviewQuestions: [
      {
        question: "Scenario: Your API suddenly sees 10x traffic and database CPU hits 100%. What are your first three mitigations?",
        englishAnswer: "1) Enable/tune caching (Redis/CDN) for hot read queries, 2) Enforce rate limiting to shed abusive or burst traffic, and 3) Offload non-critical writes to queues and add read replicas.",
        teluguTip: "Cache + Rate Limit + Read Replicas/Queues order లో చెప్తే interviewer కి immediate clarity వస్తుంది.",
      },
    ],
    practicalApplication: {
      title: "Real Production Engineering",
      telugu: "Swiggy NYE spikes, Hotstar cricket streams, WhatsApp messages — అన్నీ ఇదే architecture తో run అవుతాయి.",
      examples: ["Flash sale checkout protection", "Streaming live sports", "High-scale AI inference APIs"],
    },
    quizQuestionIds: ["q-sql-1"],
    hasAudioScript: true,
    isPublished: true,
  },
  {
    id: "l-dp-1",
    worldSlug: "system-design-pro",
    moduleTitle: "Module 2: Classic Design Patterns",
    order: 2,
    title: "Design Patterns: Factory, Strategy & Observer",
    slug: "classic-design-patterns",
    level: "Intermediate",
    durationMinutes: 11,
    xpReward: 85,
    objectives: [
      "Replace giant if/elif chains with the Strategy pattern.",
      "Centralize object creation using the Factory pattern.",
      "Decouple notifications using the Observer pattern.",
    ],
    teluguExplanationParagraphs: [
      "**Design Patterns** అంటే software engineers decades పాటు repeatedly వచ్చిన problems కి కనుగొన్న battle-tested blueprints!",
      "**Strategy Pattern**: Payment mode (UPI / Card / NetBanking) బట్టి logic మార్చడానికి giant `if/else` రాయకుండా, interchangeable functions/classes వాడతాం.",
      "**Factory Pattern**: Object creation logic ని ఒక helper function లో centralized గా ఉంచడం. **Observer Pattern**: ఒక event జరిగితే (e.g., lesson completed) XP, Streak, Badge listeners అన్నింటికీ automatic గా notify చేయడం!",
    ],
    englishDefinition:
      "Design patterns are reusable architectural templates for recurring software problems: Factory encapsulates object creation, Strategy swaps algorithms at runtime, and Observer broadcasts state changes to subscribed listeners.",
    realLifeAnalogy: {
      title: "YouTube Subscribe Bell (Observer)",
      teluguStory:
        "YouTube channel కొత్త video upload చేయగానే subscribed fans అందరికీ automatic గా notification వెళ్తుంది — అదే **Observer Pattern**!",
      mapping: [
        { realWorld: "YouTube Channel + Bell", programming: "Observer Pattern" },
        { realWorld: "UPI / Card / Cash switcher", programming: "Strategy Pattern" },
        { realWorld: "Car assembly line", programming: "Factory Pattern" },
      ],
    },
    diagramType: "oop-blueprint",
    stepByStep: [
      { step: 1, title: "Spot repeated if/elif", telugu: "ఒకే pattern లో కొత్త cases వస్తూ ఉంటే Strategy వాడండి." },
      { step: 2, title: "Map keys to handlers", telugu: "Python dictionary లో functions map చేయండి." },
      { step: 3, title: "Keep code Open/Closed", telugu: "కొత్త feature add చేయాలంటే పాత code modify చేయకుండా extend చేయండి." },
    ],
    codeExample: {
      language: "python",
      code: `# Clean Strategy pattern using a dict dispatch
def pay_upi(amt):
    return f"Paid {amt} via UPI"

def pay_card(amt):
    return f"Paid {amt} via Card"

STRATEGIES = {"upi": pay_upi, "card": pay_card}
print(STRATEGIES["upi"](499))`,
      output: "Paid 499 via UPI",
    },
    lineByLine: [
      { line: "8", code: 'STRATEGIES = {"upi": pay_upi, "card": pay_card}', telugu: "Giant `if/elif` లేకుండా clean lookup map." },
      { line: "9", code: 'print(STRATEGIES["upi"](499))', telugu: "Runtime లో strategy pick చేసి execute చేశాం!" },
    ],
    commonMistakes: [
      {
        title: "Over-engineering tiny scripts with 5 patterns",
        wrongCode: "# AbstractSingletonFactoryProvider for Hello World",
        rightCode: "# Keep it simple first; introduce patterns when pain appears",
        teluguWhy: "Patterns complexity తగ్గించడానికి — అనవసరంగా పెంచడానికి కాదు!",
      },
    ],
    memoryNotes: {
      oneLineTelugu: "Factory = Create, Strategy = Swap behavior, Observer = Broadcast events.",
      keyPoints: ["Reduces rigid if/elif chains", "Supports Open/Closed SOLID principle", "Very clean in Python with first-class functions"],
      memoryTrick: "F-S-O: Factory makes it, Strategy swaps it, Observer shouts it!",
    },
    quickRevision: ["Strategy: interchangeable behavior", "Factory: central creator", "Observer: pub/sub notifications"],
    codingChallenge: {
      title: "Select Discount Strategy",
      instructions: "Print `VIP: 20%` using a dict `discounts = {'vip': '20%', 'new': '10%'}`.",
      teluguHint: "Lookup `discounts['vip']` and format with f-string.",
      starterCode: `discounts = {"vip": "20%", "new": "10%"}\n# Print: VIP: 20%\n`,
      solutionCode: `discounts = {"vip": "20%", "new": "10%"}\nprint(f"VIP: {discounts['vip']}")`,
      expectedOutput: "VIP: 20%",
    },
    interviewQuestions: [
      {
        question: "Give a real-world example of the Observer pattern in frontend or backend systems.",
        englishAnswer: "React state subscriptions, DOM event listeners, webhook dispatchers, and pub/sub message brokers (Kafka/Redis) all implement the Observer pattern.",
        teluguTip: "CodeVerse లో lesson complete కాగానే XP + Streak + Badges update అవ్వడం కూడా Observer pattern లాంటిదే!",
      },
    ],
    practicalApplication: {
      title: "Clean, Extensible Production Code",
      telugu: "Payment gateways, TTS voice providers, LLM adapters అన్నీ Strategy & Factory patterns వాడతాయి.",
      examples: ["Multi-provider TTS (Edge / OpenAI)", "Payment processors", "React event emitters"],
    },
    quizQuestionIds: ["q-oop-1"],
    hasAudioScript: true,
    isPublished: true,
  },
];
