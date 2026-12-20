export type ExampleCategory =
  | "CS & Programming"
  | "DSA & Algorithms"
  | "System Design"
  | "LLM & RAG"
  | "Agents & ADK"
  | "Neural Networks & NLP";

export interface RealWorldExample {
  id: string;
  brand: string;
  title: string;
  genre: string;
  category: ExampleCategory;
  worldSlugs: string[];
  metric: string;
  conceptsUsed: string[];
  architectureSteps: string[];
  teluguExplanation: string;
  englishSummary: string;
  pythonSnippet: string;
}

export const REALWORLD_EXAMPLES: RealWorldExample[] = [
  // --- CS & PROGRAMMING ---
  {
    id: "rw-git-vcs",
    brand: "Git & GitHub",
    title: "Undo Mistakes with Snapshots (DAG & Hashing)",
    genre: "Developer Tools",
    category: "CS & Programming",
    worldSlugs: ["fundamentals", "python-basics", "data-structures"],
    metric: "SHA-1/256 content hash",
    conceptsUsed: ["DAG (Directed Acyclic Graph)", "Cryptographic Hashing", "Linked Pointers"],
    architectureSteps: ["Working Dir", "Staging Area", "Commit Snapshot", "SHA Hash Node", "Branch Pointer"],
    teluguExplanation:
      "Git ప్రతి save ని full file copy కాకుండా ఒక content hash (fingerprint) తో snapshot లాగా link చేస్తుంది. అందుకే branch switch లేదా undo చేయడం milliseconds లో జరుగుతుంది!",
    englishSummary:
      "Git stores commits as immutable snapshots linked into a Directed Acyclic Graph (DAG), keyed by content hashes for instant branching and deduplication.",
    pythonSnippet: `import hashlib\ncontent = b"print('hello')"\nprint("commit hash:", hashlib.sha256(content).hexdigest()[:10])`,
  },
  {
    id: "rw-vscode-ast",
    brand: "VS Code",
    title: "Instant Autocomplete & Red Squiggly Errors",
    genre: "Developer Tools",
    category: "CS & Programming",
    worldSlugs: ["fundamentals", "python-basics", "oop"],
    metric: "< 50 ms keystroke hint",
    conceptsUsed: ["AST (Abstract Syntax Tree)", "Trie Prefix Tree", "Language Server Protocol"],
    architectureSteps: ["Keystroke", "Lexer/Parser", "AST Build", "Trie Lookup", "Suggestion Popup"],
    teluguExplanation:
      "మీరు `pri` అని type చేయగానే VS Code **Trie** (prefix tree) లో search చేసి `print` suggest చేస్తుంది. Background లో **AST** parser syntax errors కి red line చూపిస్తుంది.",
    englishSummary:
      "Editors parse code incrementally into an AST for diagnostics and index symbols in a Trie-like structure for sub-50ms autocomplete suggestions.",
    pythonSnippet: `words = ["print", "prompt", "private", "list"]\nprefix = "pr"\nprint([w for w in words if w.startswith(prefix)])`,
  },
  {
    id: "rw-os-multitask",
    brand: "Android / Linux OS",
    title: "Running Music + Maps + Chat Simultaneously",
    genre: "Operating Systems",
    category: "CS & Programming",
    worldSlugs: ["operating-systems", "fundamentals"],
    metric: "~4 ms time slice",
    conceptsUsed: ["Context Switching", "Round-Robin Scheduling", "Virtual Memory"],
    architectureSteps: ["App Threads", "Ready Queue", "CPU Scheduler", "Time Slice Run", "Save/Restore State"],
    teluguExplanation:
      "ఒకే CPU core ఉన్నా, OS ప్రతి app కి milliseconds time-slice ఇచ్చి ultra-fast గా switch చేస్తుంది. మీకు అన్నీ ఒకేసారి parallel గా run అవుతున్నట్టు feel అవుతుంది!",
    englishSummary:
      "Preemptive scheduling switches CPU registers between threads rapidly while virtual memory isolates each process's address space.",
    pythonSnippet: `queue = ["Music", "Maps", "Chat"]\nfor tick in range(3):\n    print(f"Slice {tick+1}: running", queue[tick % len(queue)])`,
  },
  {
    id: "rw-compiler-py",
    brand: "Python VM & V8 JS",
    title: "Turning Human Code into CPU Instructions",
    genre: "Languages & Runtimes",
    category: "CS & Programming",
    worldSlugs: ["fundamentals", "python-basics"],
    metric: "Bytecode + JIT",
    conceptsUsed: ["Bytecode", "Interpreter vs Compiler", "Garbage Collection"],
    architectureSteps: ["Source .py/.js", "Tokenizer", "Bytecode", "Virtual Machine", "Machine Ops"],
    teluguExplanation:
      "Python ముందు code ని **bytecode** (`.pyc`) గా మార్చి line-by-line run చేస్తుంది. JavaScript V8 engine hot loops ని **JIT Compiler** తో native speed కి accelerate చేస్తుంది.",
    englishSummary:
      "Modern runtimes blend compilation to bytecode with interpretation and JIT optimization for fast startup and high peak throughput.",
    pythonSnippet: `import dis\ndef add(a, b): return a + b\ndis.dis(add)  # see bytecode ops`,
  },

  // --- DSA & ALGORITHMS ---
  {
    id: "rw-gmaps-dijkstra",
    brand: "Google Maps",
    title: "Fastest Route Avoiding Traffic",
    genre: "Navigation",
    category: "DSA & Algorithms",
    worldSlugs: ["dsa-fundamentals", "how-facebook-works"],
    metric: "O((V + E) log V)",
    conceptsUsed: ["Weighted Graph", "Dijkstra / A* Algorithm", "Priority Queue (Min-Heap)"],
    architectureSteps: ["Road Nodes", "Live Traffic Weights", "Min-Heap Pop", "Shortest Path", "Turn-by-Turn ETA"],
    teluguExplanation:
      "Prathi junction oka **Node**, prathi road oka **weighted Edge** (traffic time). **Dijkstra / A*** algorithm shortest total time route ని milliseconds లో calculate చేస్తుంది.",
    englishSummary:
      "Navigation engines model road networks as weighted directed graphs and run A*/Dijkstra with heuristic pruning and live traffic edge weights.",
    pythonSnippet: `import heapq\npq = [(5, "Road A"), (2, "Road B")]\nheapq.heapify(pq)\nprint("Pick fastest:", heapq.heappop(pq))`,
  },
  {
    id: "rw-uber-spatial",
    brand: "Uber / Ola",
    title: "Finding Nearby Cabs in Under 1 Second",
    genre: "Ride-Hailing",
    category: "DSA & Algorithms",
    worldSlugs: ["dsa-fundamentals", "system-design-pro"],
    metric: "Geohash / H3 grid",
    conceptsUsed: ["Spatial Indexing (Geohash/H3)", "Min-Heap Nearest K", "Pub/Sub Updates"],
    architectureSteps: ["Driver GPS Ping", "H3 Hex Cell", "Nearby Cells Query", "ETA Rank", "Match Offer"],
    teluguExplanation:
      "World మొత్తం drivers తో distance check చేస్తే slow అవుతుంది. కాబట్టి Uber city ని hexagonal cells (**H3/Geohash**) గా split చేసి మీ పక్క cell లోని cabs మాత్రమే check చేస్తుంది!",
    englishSummary:
      "Geo-spatial indexing partitions Earth into hierarchical cells so driver lookups inspect only adjacent buckets instead of scanning every active vehicle.",
    pythonSnippet: `cabs = [("c1", 1.2), ("c2", 0.4), ("c3", 2.1)]\nprint("Nearest:", min(cabs, key=lambda x: x[1]))`,
  },
  {
    id: "rw-spotify-trie",
    brand: "Spotify / YouTube Search",
    title: "Search-As-You-Type Song Suggestions",
    genre: "Media & Audio",
    category: "DSA & Algorithms",
    worldSlugs: ["dsa-fundamentals", "how-amazon-works"],
    metric: "O(L) prefix length",
    conceptsUsed: ["Trie (Prefix Tree)", "Top-K Min-Heap", "Redis Prefix Cache"],
    architectureSteps: ["User Types 'tel'", "Trie Node Walk", "Top-K Ranked Hits", "Cached Response"],
    teluguExplanation:
      "మీరు 3 letters (`'arr'`) type చేసిన వెంటనే popular songs (`'A.R. Rahman'`) రావడానికి **Trie** prefix tree + popularity ranking వాడతారు.",
    englishSummary:
      "Tries traverse strictly by prefix length O(L), independent of catalog size, with cached top-K popular completions stored at each node.",
    pythonSnippet: `songs = ["Naatu Naatu", "Nannaku Prematho", "Inkem Inkem"]\nprint([s for s in songs if s.lower().startswith("na")])`,
  },
  {
    id: "rw-chess-minimax",
    brand: "Chess / Game AI",
    title: "Picking the Best Move 6 Steps Ahead",
    genre: "Gaming",
    category: "DSA & Algorithms",
    worldSlugs: ["dsa-fundamentals", "ai-ml"],
    metric: "Alpha-Beta Pruning",
    conceptsUsed: ["Game Tree", "Minimax", "Alpha-Beta Pruning", "Recursion"],
    architectureSteps: ["Board State", "Generate Moves", "Simulate Depth N", "Prune Bad Branches", "Best Move"],
    teluguExplanation:
      "Opponent smart move ఆడితే ఏమవుతుందో **Recursion** తో tree explore చేసి, waste branches ని **Alpha-Beta Pruning** తో cut చేసి winning move pick చేస్తుంది.",
    englishSummary:
      "Adversarial search explores alternating move trees via Minimax and prunes provably suboptimal branches using Alpha-Beta bounds.",
    pythonSnippet: `scores = {"Move A": 2, "Move B": 7, "Move C": -1}\nprint("Best move:", max(scores, key=scores.get))`,
  },

  // --- SYSTEM DESIGN ---
  {
    id: "rw-upi-phonepe",
    brand: "PhonePe / UPI",
    title: "Zero Double-Spend Instant Payments",
    genre: "Fintech",
    category: "System Design",
    worldSlugs: ["system-design-pro", "distributed-systems", "databases"],
    metric: "ACID + Idempotent",
    conceptsUsed: ["ACID Transactions", "Idempotency Keys", "Two-Phase Ledger", "Audit Log"],
    architectureSteps: ["Pay Request", "Idempotency Check", "DB Debit + Credit Tx", "Ledger Append", "SMS/Webhook"],
    teluguExplanation:
      "Network fail అయినా డబ్బులు రెండుసార్లు కట్ అవ్వకూడదు, ఎవరి account లోనూ మాయమవ్వకూడదు. అందుకే **ACID DB Transactions** + **Idempotency Keys** + **Double-Entry Ledger** వాడతారు!",
    englishSummary:
      "Financial systems rely on atomic double-entry ledgers, strict idempotency keys, and reconciliation workers so retries never duplicate transfers.",
    pythonSnippet: `ledger = []\ndef transfer(tx_id, amt):\n    if any(r[0] == tx_id for r in ledger): return "SKIPPED"\n    ledger.append((tx_id, amt)); return "OK"\nprint(transfer("t1", 500), transfer("t1", 500))`,
  },
  {
    id: "rw-whatsapp-ws",
    brand: "WhatsApp",
    title: "Double-Tick Real-Time Messaging",
    genre: "Messaging",
    category: "System Design",
    worldSlugs: ["system-design-pro", "distributed-systems", "computer-networks"],
    metric: "< 100 ms delivery",
    conceptsUsed: ["WebSockets / Persistent TCP", "Presence Service", "Offline Queue", "E2E Encryption"],
    architectureSteps: ["Sender Device", "Persistent Socket", "Router Service", "Receiver Online?", "Push / Queue"],
    teluguExplanation:
      "HTTP లాగా ప్రతి second 'message ఉందా?' అని అడగకుండా **WebSocket** open ఉంచుతారు. Single tick = server కి వెళ్ళింది, Double tick = phone కి reach అయ్యింది!",
    englishSummary:
      "Chat apps keep lightweight stateful WebSocket connections for instant push delivery and fall back to durable queues when recipients are offline.",
    pythonSnippet: `online = {"Ravi": True, "Anu": False}\ndef status(user): return "DOUBLE TICK" if online[user] else "SINGLE TICK (queued)"\nprint(status("Ravi"), "|", status("Anu"))`,
  },
  {
    id: "rw-swiggy-kafka",
    brand: "Swiggy / Zomato",
    title: "Live Order Tracking & Event Streams",
    genre: "Logistics & FoodTech",
    category: "System Design",
    worldSlugs: ["data-engineering", "system-design-pro"],
    metric: "Kafka Event Bus",
    conceptsUsed: ["Pub/Sub Event Streaming", "State Machine", "Geo-tracking", "Fan-out"],
    architectureSteps: ["Order Placed", "Kafka Topic", "Restaurant App", "Rider Assigner", "Customer Live Map"],
    teluguExplanation:
      "ఒక order place అవ్వగానే restaurant, delivery partner, analytics & notification services అన్నీ **Kafka** event stream నుండి parallel గా updates తీసుకుంటాయి.",
    englishSummary:
      "Event-driven platforms publish order state transitions to a durable log (Kafka) so independent microservices react asynchronously without tight coupling.",
    pythonSnippet: `events = ["PLACED", "ACCEPTED", "PICKED_UP", "DELIVERED"]\nfor step, e in enumerate(events, 1):\n    print(f"Stage {step}: {e}")`,
  },
  {
    id: "rw-bookmyshow-lock",
    brand: "BookMyShow / IRCTC",
    title: "Temporary Seat Hold During Checkout",
    genre: "Ticketing",
    category: "System Design",
    worldSlugs: ["system-design-pro", "how-amazon-works", "databases"],
    metric: "Redis TTL = 10 min",
    conceptsUsed: ["Distributed Lock (Redis TTL)", "Queue Virtual Waiting Room", "Pessimistic/Optimistic Lock"],
    architectureSteps: ["Select Seat A1", "Redis SETNX TTL", "Payment Timer", "Confirm -> DB Write", "Timeout -> Release"],
    teluguExplanation:
      "మీరు cinema seat select చేయగానే Redis లో 10-minute **TTL lock** పడుతుంది. ఆ 10 minutes లో payment పూర్తి కాకపోతే auto గా release అయ్యి వేరే user కి కనిపిస్తుంది!",
    englishSummary:
      "Ticketing platforms hold inventory with expiring distributed locks (Redis SETNX + TTL) to prevent double booking while avoiding permanently stuck seats.",
    pythonSnippet: `locks = {}
def hold(seat, user):
    if seat in locks: return f"LOCKED by {locks[seat]}"
    locks[seat] = user; return f"HELD for {user}"
print(hold("A1", "Ravi"), "|", hold("A1", "Anu"))`,
  },
  {
    id: "rw-cloudflare-cdn",
    brand: "Cloudflare / Rate Limiter",
    title: "Stopping DDoS & API Abuse in Real Time",
    genre: "Security & Infra",
    category: "System Design",
    worldSlugs: ["cybersecurity", "computer-networks", "system-design-pro"],
    metric: "HTTP 429 guard",
    conceptsUsed: ["Token Bucket Algorithm", "Edge Anycast", "DDoS Mitigation"],
    architectureSteps: ["Incoming Request", "Edge Pop", "Token Bucket Check", "Pass / 429 Block"],
    teluguExplanation:
      "ఒక్క bot నిమిషానికి 10,000 requests పంపితే server పడిపోతుంది. **Token Bucket** rate limiter ప్రతి IP కి fixed quota ఇచ్చి extra requests ని edge దగ్గరే `429` తో ఆపేస్తుంది!",
    englishSummary:
      "Token bucket and sliding-window counters enforce per-client request budgets at the network edge before abusive bursts reach origin servers.",
    pythonSnippet: `tokens = 3\nfor req in range(1, 5):\n    if tokens > 0: tokens -= 1; print(f"Req {req}: 200 OK")\n    else: print(f"Req {req}: 429 TOO MANY")`,
  },

  // --- LLM & RAG ---
  {
    id: "rw-chatgpt-stream",
    brand: "ChatGPT / Claude",
    title: "Why AI Types Word-by-Word (Autoregressive Tokens)",
    genre: "Generative AI",
    category: "LLM & RAG",
    worldSlugs: ["genai", "ai-ml"],
    metric: "SSE Token Stream",
    conceptsUsed: ["Transformers", "Self-Attention", "KV Cache", "Token Streaming (SSE)"],
    architectureSteps: ["Prompt Tokens", "Attention Layers", "Next-Token Softmax", "KV Cache Reuse", "Stream to UI"],
    teluguExplanation:
      "LLM మొత్తం answer ని ఒకేసారి wait చేయకుండా ప్రతి next **token** ని predict చేసి **Server-Sent Events (SSE)** తో వెంటనే screen పై stream చేస్తుంది. **KV Cache** వల్ల repeat computation తగ్గుతుంది!",
    englishSummary:
      "Autoregressive LLMs generate one token per forward pass, caching past Key/Value attention tensors and streaming outputs over SSE for low time-to-first-token.",
    pythonSnippet: `tokens = ["Namaskaram", " CodeVerse", " learners", "!"]\nprint("Streamed:", "".join(tokens))`,
  },
  {
    id: "rw-perplexity-rag",
    brand: "Perplexity / Enterprise Q&A",
    title: "Zero-Hallucination Cited Answers (RAG)",
    genre: "Knowledge Search",
    category: "LLM & RAG",
    worldSlugs: ["genai", "data-engineering"],
    metric: "Hybrid BM25 + Vector",
    conceptsUsed: ["Chunking", "Dense Embeddings", "Vector Search", "Grounded Citations"],
    architectureSteps: ["User Question", "Hybrid Search", "Rerank Top-K", "Inject Context", "Cited Answer"],
    teluguExplanation:
      "PDF/web docs ని చిన్న chunks గా split చేసి **Vector DB** లో పెడతారు. User question రాగానే matching chunks ని **prompt context** లో ఇచ్చి citations తో accurate answer రప్పిస్తారు!",
    englishSummary:
      "Production RAG pairs lexical (BM25) and semantic vector retrieval, reranks top passages, and constrains the LLM to cite retrieved evidence.",
    pythonSnippet: `docs = {"d1": "RAM is volatile memory", "d2": "SSD is persistent"}\nprint([k for k, v in docs.items() if "RAM" in v])`,
  },
  {
    id: "rw-codeverse-tutor",
    brand: "CodeVerse Bilingual Tutor",
    title: "Teaching Tech in Telugu + English Fallback",
    genre: "EdTech AI",
    category: "LLM & RAG",
    worldSlugs: ["genai", "agentic-adk"],
    metric: "Ollama → OpenRouter",
    conceptsUsed: ["System Prompting", "Model Fallback Chain", "Zero-AI Graceful Degradation"],
    architectureSteps: ["Student Question", "Lesson Context", "Ollama / OpenRouter", "Fallback Templates", "Bilingual Reply"],
    teluguExplanation:
      "AI key configure చేస్తే local Ollama లేదా OpenRouter answer ఇస్తుంది. Key లేకపోయినా app crash అవ్వకుండా built-in bilingual fallback teaching response చూపిస్తుంది!",
    englishSummary:
      "Layered inference routes requests through local/open-weight models and falls back deterministically so core learning features stay usable offline.",
    pythonSnippet: `providers = [None, "openrouter", "builtin-fallback"]\nactive = next(p for p in providers if p)\nprint("Serving via:", active)`,
  },

  // --- AGENTS & ADK ---
  {
    id: "rw-adk-research",
    brand: "Google ADK Multi-Agent",
    title: "Research Team: Parallel Gather → Sequential Write",
    genre: "Agentic AI",
    category: "Agents & ADK",
    worldSlugs: ["agentic-adk", "genai"],
    metric: "ParallelAgent + State",
    conceptsUsed: ["LlmAgent", "ParallelAgent", "SequentialAgent", "SessionService", "MCP Tools"],
    architectureSteps: ["User Topic", "Parallel Researchers", "Shared output_key", "Fact-Check Agent", "Final Brief"],
    teluguExplanation:
      "ఒక్క AI అన్నీ చేయకుండా specialists గా divide చేస్తారు: 2 **ParallelAgents** ఒకేసారి info తెస్తాయి, తర్వాత **SequentialAgent** Telugu summary & quiz ready చేస్తుంది!",
    englishSummary:
      "Orchestrating specialist LlmAgents via ParallelAgent and SequentialAgent cuts latency while keeping multi-step workflows deterministic and observable.",
    pythonSnippet: `tasks = ["Docs Agent", "Code Agent"]\nresults = {t: f"{t} done" for t in tasks}\nprint("Merged state:", results)`,
  },
  {
    id: "rw-support-agent",
    brand: "AI Customer Support Bot",
    title: "Tool-Calling Agent Checking Real Order Status",
    genre: "Enterprise Automation",
    category: "Agents & ADK",
    worldSlugs: ["agentic-adk", "system-design-pro"],
    metric: "Function Calling + Guard",
    conceptsUsed: ["Tool Calling", "JSON Schema Validation", "Human-in-the-Loop Escalation"],
    architectureSteps: ["'Where is #42?'", "LLM Picks Tool", "get_order(42) API", "Verify Policy", "Reply or Escalate"],
    teluguExplanation:
      "Order status guess చేయకుండా agent **Tool Calling** ద్వారా real database API పిలుస్తుంది. Refund amount ₹5000 దాటితే human manager కి auto-escalate చేస్తుంది!",
    englishSummary:
      "Tool-calling agents invoke typed backend functions for live facts and enforce policy guardrails with human escalation for high-risk actions.",
    pythonSnippet: `def get_order(oid): return {"id": oid, "status": "Out for delivery"}\nprint(get_order(42))`,
  },

  // --- NEURAL NETWORKS & NLP ---
  {
    id: "rw-fraud-ml",
    brand: "Visa / UPI Fraud Guard",
    title: "Flagging Suspicious Transactions in 20 ms",
    genre: "Finance ML",
    category: "Neural Networks & NLP",
    worldSlugs: ["ai-ml", "data-engineering"],
    metric: "< 20 ms risk score",
    conceptsUsed: ["Feature Engineering", "Gradient Boosted Trees / Neural Net", "Precision-Recall Tradeoff"],
    architectureSteps: ["Tx Event", "Velocity Features", "ML Risk Model", "Score > 0.85?", "Allow / Block OTP"],
    teluguExplanation:
      "Hyderabad లో ఇప్పుడే ₹500 కట్టి 2 minutes లో Dubai నుండి ₹90,000 card swipe అయితే **ML risk model** anomaly score పెంచి instantly OTP / block trigger చేస్తుంది!",
    englishSummary:
      "Real-time fraud engines compute velocity and location features on the fly and score risk using fast tree ensembles or compact neural networks.",
    pythonSnippet: `risk = 0.91\nprint("BLOCK + OTP" if risk > 0.85 else "APPROVE")`,
  },
  {
    id: "rw-translate-nlp",
    brand: "Google Translate / IndicTrans",
    title: "Translating English ↔ Telugu Meaningfully",
    genre: "NLP & Languages",
    category: "Neural Networks & NLP",
    worldSlugs: ["ai-ml", "genai"],
    metric: "Seq2Seq Transformer",
    conceptsUsed: ["Subword Tokenization (BPE)", "Cross-Attention", "Beam Search"],
    architectureSteps: ["Telugu Sentence", "Subword Tokens", "Encoder Vectors", "Cross-Attention", "English Output"],
    teluguExplanation:
      "Word-by-word translate చేస్తే meaning చెడిపోతుంది. **Transformer Cross-Attention** మొత్తం sentence context అర్థం చేసుకుని natural translation ఇస్తుంది!",
    englishSummary:
      "Encoder-decoder transformers align source and target subwords via cross-attention, preserving grammar and idiom across agglutinative languages like Telugu.",
    pythonSnippet: `glossary = {"namaskaram": "hello", "pustakam": "book"}\nprint(" ".join(glossary.get(w, w) for w in ["namaskaram", "friend"]))`,
  },
  {
    id: "rw-vision-cnn",
    brand: "Medical X-Ray / Self-Driving",
    title: "Detecting Objects & Lanes from Pixels",
    genre: "Computer Vision",
    category: "Neural Networks & NLP",
    worldSlugs: ["ai-ml"],
    metric: "CNN / ViT inference",
    conceptsUsed: ["Convolution Filters", "Feature Maps", "Pooling / Vision Transformer"],
    architectureSteps: ["RGB Pixels", "Edge Filters", "Shape Layers", "Bounding Boxes", "Safe Decision"],
    teluguExplanation:
      "Early layers lines & edges identify చేస్తాయి; deep layers wheels, traffic lights లేదా X-ray patterns identify చేసి real-time alerts ఇస్తాయి!",
    englishSummary:
      "Convolutional layers and Vision Transformers compose local pixel patterns into hierarchical features for classification and object detection.",
    pythonSnippet: `pixels = [0, 128, 255]\nnorm = [round(p / 255, 2) for p in pixels]\nprint("Normalized:", norm)`,
  },
  {
    id: "rw-reels-feed",
    brand: "YouTube Shorts / Reels",
    title: "Predicting What Keeps You Watching",
    genre: "Social Video",
    category: "Neural Networks & NLP",
    worldSlugs: ["how-netflix-works", "how-facebook-works", "ai-ml"],
    metric: "Two-Tower Retrieval",
    conceptsUsed: ["Two-Tower Neural Net", "Watch-Time Signal", "Online Learning"],
    architectureSteps: ["User Embedding", "Candidate Tower", "ANN Top-500", "Rank Watch Prob", "Next Reel"],
    teluguExplanation:
      "మీరు video ని 1 second లో swipe చేస్తే negative signal, full చూసి replay చేస్తే strong positive signal! **Two-Tower Neural Net** వెంటనే feed adjust చేస్తుంది.",
    englishSummary:
      "Two-tower architectures encode users and videos into shared embedding space for fast approximate nearest-neighbor retrieval before deep ranking.",
    pythonSnippet: `watch_ratio = 1.4  # replayed 40%!\nprint("Boost topic!" if watch_ratio >= 0.8 else "Reduce topic")`,
  },
];

export const EXAMPLE_CATEGORIES: ExampleCategory[] = [
  "CS & Programming",
  "DSA & Algorithms",
  "System Design",
  "LLM & RAG",
  "Agents & ADK",
  "Neural Networks & NLP",
];
