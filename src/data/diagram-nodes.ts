import type { Lesson } from "@/types/codeverse";

export interface DiagramNodeInfo {
  label: string;
  stat: string;
  telugu: string;
  english: string;
  example: string;
}

export const NODE_DETAILS: Record<string, DiagramNodeInfo[]> = {
  "cpu-ram": [
    { label: "SSD Storage", stat: "512 GB · ~100k ns", telugu: "Power off అయినా files, OS, code permanently ఉండే cupboard.", english: "Non-volatile persistent storage.", example: "Photos, Python files, installed apps" },
    { label: "RAM Memory", stat: "16 GB · ~100 ns", telugu: "ప్రస్తుతం open చేసిన apps ఉండే fast temporary working desk.", english: "Like a chef's prep counter right beside the stove — instant reach, cleared at closing.", example: "Chrome tabs, running game state" },
    { label: "CPU Brain", stat: "3.2 GHz · ~1 ns", telugu: "Instructions fetch → decode → execute చేసే core engine.", english: "Executes instructions from L1 cache & registers.", example: "25 + 17 = 42 in nanoseconds" },
  ],
  "memory-box": [
    { label: "Variable Name", stat: "label", telugu: "Value కి మనం పెట్టే friendly sticker name (e.g. `age`).", english: "Symbolic identifier referencing memory.", example: "user_age = 21" },
    { label: "RAM Box", stat: "typed slot", telugu: "RAM లో value store అయ్యే tiny box (int, str, bool).", english: "Allocated memory address storing the value.", example: "0x7f1a -> 21" },
    { label: "Reassign / Read", stat: "O(1) access", telugu: "Name పిలిచి వెంటనే value read లేదా update చేయవచ్చు.", english: "Constant-time lookup or update.", example: "user_age = user_age + 1 -> 22" },
  ],
  "binary": [
    { label: "Bit Switch", stat: "0 or 1", telugu: "Transistor OFF = 0, ON = 1 — computer language యొక్క atom.", english: "Smallest unit of digital information.", example: "Light switch off/on" },
    { label: "Place Weights", stat: "8 · 4 · 2 · 1", telugu: "ప్రతి position value double అవుతూ left కి వెళ్తుంది.", english: "Base-2 powers of two.", example: "2³=8, 2²=4, 2¹=2, 2⁰=1" },
    { label: "Byte & Text", stat: "8 bits = 1 byte", telugu: "8 bits కలిపి letters, emojis & pixels represent చేస్తాయి.", english: "Encodings like ASCII and UTF-8.", example: "01000001 -> 'A' (65)" },
  ],
  "compiler-interpreter": [
    { label: "Source Code", stat: "human-readable", telugu: "మనం రాసే Python / C / JS code.", english: "High-level programming language text.", example: "print('Namaskaram')" },
    { label: "Translator", stat: "compile / exec", telugu: "Compiler మొత్తం ఒకేసారి translate చేస్తుంది; Interpreter line-by-line.", english: "Converts source to machine/bytecode.", example: "Python VM vs GCC" },
    { label: "CPU Output", stat: "machine ops", telugu: "Final binary instructions CPU run చేసి output చూపిస్తుంది.", english: "Executable result on screen.", example: "Namaskaram" },
  ],
  "flowchart": [
    { label: "Start / Input", stat: "entry", telugu: "Problem లో మనకు వచ్చే raw data / inputs.", english: "Initial inputs and preconditions.", example: "bill_amount = 1000" },
    { label: "Decision", stat: "yes / no", telugu: "Condition check చేసి path A లేదా path B pick చేస్తాం.", english: "Conditional branch diamond.", example: "is_member?" },
    { label: "Process / End", stat: "result", telugu: "Action పూర్తి చేసి clear final output ఇస్తాం.", english: "Termination with computed output.", example: "final_bill = 850" },
  ],
  "if-else": [
    { label: "Condition", stat: "True / False", telugu: "Question ask చేసి Boolean answer తెచ్చుకుంటాం.", english: "Boolean expression evaluated at runtime.", example: "marks >= 40" },
    { label: "if Branch", stat: "when True", telugu: "Condition True అయితే ఈ block run అవుతుంది.", english: "Executed when predicate holds.", example: "print('Pass')" },
    { label: "else Branch", stat: "fallback", telugu: "Condition False అయితే ఈ safe backup block run అవుతుంది.", english: "Fallback path when predicate is false.", example: "print('Retry')" },
  ],
  "loop": [
    { label: "Initialize", stat: "i = 0", telugu: "Starting counter లేదా collection first item set చేస్తాం.", english: "Sets initial loop state.", example: "for item in cart:" },
    { label: "Check & Body", stat: "repeat × N", telugu: "Condition True ఉన్నంతసేపు work repeat అవుతుంది.", english: "Executes loop body per iteration.", example: "total += item.price" },
    { label: "Exit", stat: "done", telugu: "Condition False అవ్వగానే loop clean గా stop అవుతుంది.", english: "Avoids infinite loops cleanly.", example: "print(total)" },
  ],
  "function": [
    { label: "Parameters", stat: "inputs", telugu: "Function కి పంపే ingredients (arguments).", english: "Input values passed by caller.", example: "def add(a, b):" },
    { label: "Reusable Body", stat: "DRY logic", telugu: "ఒక్కసారి రాసి వంద సార్లు reuse చేసే mini-machine.", english: "Encapsulated, testable logic unit.", example: "return a + b" },
    { label: "Return Value", stat: "output", telugu: "Computed result caller కి తిరిగి వెళ్తుంది.", english: "Value handed back to call site.", example: "sum_val = add(4, 6)" },
  ],
  "list-grid": [
    { label: "Contiguous Slots", stat: "index 0..n-1", telugu: "Train coaches లాగా వరుసగా numbered boxes.", english: "Ordered, indexed mutable sequence.", example: "['a', 'b', 'c']" },
    { label: "Direct Lookup", stat: "O(1) by index", telugu: "Index number ఇస్తే straight గా jump చేసి తెస్తుంది.", english: "Constant-time random access.", example: "items[1] -> 'b'" },
    { label: "Search / Insert", stat: "O(n) scan", telugu: "మధ్యలో insert లేదా linear search చేస్తే items shift అవుతాయి.", english: "Linear time in worst case.", example: "if 'x' in items:" },
  ],
  "dict-map": [
    { label: "Key", stat: "unique label", telugu: "Phone contact name లాంటి unique identifier.", english: "Immutable hashable key.", example: "'ravi'" },
    { label: "Hash Function", stat: "O(1) jump", telugu: "Key ని instant memory slot number గా మారుస్తుంది.", english: "Maps key directly to bucket index.", example: "hash('ravi') -> slot 7" },
    { label: "Value", stat: "instant fetch", telugu: "Loop లేకుండానే million items లో కూడా instantaneous read!", english: "Direct value retrieval.", example: "contacts['ravi']" },
  ],
  "oop-blueprint": [
    { label: "Class Blueprint", stat: "design plan", telugu: "House architectural plan లాంటి reusable template.", english: "Defines attributes and methods.", example: "class Phone:" },
    { label: "Object Instances", stat: "new copy", telugu: "ఒకే plan నుండి కట్టిన separate phones/houses.", english: "Concrete runtime instances.", example: "p1 = Phone('Pixel')" },
    { label: "Methods & State", stat: "encapsulated", telugu: "Data + behavior రెండూ ఒకే object లో clean గా ఉంటాయి.", english: "Bundled state and operations.", example: "p1.call('Amma')" },
  ],
  "big-o": [
    { label: "O(1) Constant", stat: "1 step", telugu: "List ఎంత పెద్దదైనా ఒకే single step!", english: "Independent of input size n.", example: "dict[key] lookup" },
    { label: "O(log n) Binary", stat: "~10 steps @ 1K", telugu: "ప్రతి step లో search space సగం అవుతుంది.", english: "Halves remaining work each step.", example: "Binary Search" },
    { label: "O(n) Linear", stat: "1,000 steps @ 1K", telugu: "ప్రతి item ని ఒకసారి check చేస్తుంది.", english: "Grows proportionally with n.", example: "Single for loop" },
    { label: "O(n²) Nested", stat: "1M steps @ 1K", telugu: "Loop inside loop — large data లో slow అవుతుంది.", english: "Quadratic growth — watch out!", example: "Nested loops" },
  ],
  "sql-join": [
    { label: "Left Table", stat: "users", telugu: "Primary table (e.g. Users with `user_id`).", english: "Source relation with primary key.", example: "users(id, name)" },
    { label: "Match Key", stat: "ON u.id = o.uid", telugu: "రెండు tables ని link చేసే common ID column.", english: "Foreign-key join predicate.", example: "u.id = o.user_id" },
    { label: "Joined Output", stat: "combined rows", telugu: "Matching user + order details ఒకే clean table లో!", english: "INNER keeps matches; LEFT keeps all users.", example: "Ravi | Order #42" },
  ],
  "netflix-stream": [
    { label: "Play Click (AWS)", stat: "15,000 titles", telugu: "Control Plane: 15,000 titles నుండి ~500 candidates pick చేసి, auth & nearest CDN URLs ఇస్తుంది.", english: "Control plane handles catalog, auth & CDN routing.", example: "15,000 -> 500 -> 40 rows (<200ms)" },
    { label: "Open Connect CDN", stat: "~8 ms edge", telugu: "మీ ISP (Jio/Airtel) లోపలే cached ఉన్న movie shelf నుండి bytes వస్తాయి — USA వెళ్ళదు!", english: "Edge servers inside ISPs eliminate cross-ocean latency.", example: "Pre-cached overnight at 3 AM" },
    { label: "2s Video Chunks", stat: "360p → 4K", telugu: "Movie ని ఒకే 4GB file కాకుండా 2–4 second chunks గా multi-quality లో store చేస్తారు.", english: "HLS/DASH segmented bitrate ladder.", example: "chunk_014_1080p.m4s" },
    { label: "ABR Player Switch", stat: "0 rebuffers", telugu: "Network slow అయితే next chunk ని auto గా 360p కి మార్చి playback smooth గా ఉంచుతుంది.", english: "Adaptive Bitrate reacts to real-time bandwidth & buffer.", example: "4G drops -> auto 360p" },
  ],
  "amazon-scale": [
    { label: "Search Query", stat: "100M+ items", telugu: "User 'wireless earbuds' type చేస్తే full table scan (O(N)) చేయదు!", english: "Incoming multi-word product query.", example: "100M items -> 240 matched" },
    { label: "Inverted Index", stat: "240 hits · 15ms", telugu: "Book వెనక index లాగా ప్రతి word -> product IDs Hash Map లో ready గా ఉంటుంది.", english: "Just like a library card catalog — jump straight to the right shelf instead of scanning every book.", example: "{'earbuds': [101, 205]}" },
    { label: "Atomic Stock Lock", stat: "1 lock · 0 bugs", telugu: "Flash sale లో 1 phone కి 10k clicks వచ్చినా `WHERE stock > 0` single winner ని pick చేస్తుంది.", english: "Conditional atomic update prevents race conditions.", example: "stock = 1 -> 1 winner, 9,999 Sold Out" },
    { label: "Idempotent + Queue", stat: "async safe", telugu: "Retry అయినా double charge అవ్వదు; email/shipping background queue లో run అవుతాయి.", english: "Idempotency keys guard payments; queues decouple fulfillment.", example: "SQS -> Warehouse -> SMS" },
  ],
  "facebook-graph": [
    { label: "Social Graph", stat: "2B+ nodes", telugu: "ప్రతి user ఒక Node, ప్రతి friendship ఒక Edge — Adjacency List లో save చేస్తారు.", english: "Undirected sparse graph stored as neighbor sets.", example: "You -> {Ravi, Anu}" },
    { label: "BFS Mutual Hops", stat: "2nd degree", telugu: "Queue తో ring-by-ring traverse చేసి common friends count (People You May Know) తీస్తారు.", english: "Level-order BFS finds shortest path & mutuals.", example: "Kiran: 2 mutual friends" },
    { label: "Hybrid Fan-out", stat: "Push + Pull", telugu: "Normal users posts = Push cache; Celebrities (50M followers) = Pull on read!", english: "Avoids write amplification on viral celebrity posts.", example: "Friends push, Stars pull" },
    { label: "TAO Graph Cache", stat: "~3 ms read", telugu: "Hot feeds & friend graphs distributed memory cache లో milliseconds లో serve అవుతాయి.", english: "Write-through graph cache absorbs read storms.", example: "Feed load < 200ms" },
  ],
  "algorithm-visual": [
    { label: "Sorted Array", stat: "n = 7 items", telugu: "Binary Search కోసం elements ఎప్పుడూ sorted order లో ఉండాలి.", english: "Monotonic sorted sequence enables halving.", example: "[10, 22, 35, 48, 59, 71, 88]" },
    { label: "Pick Middle", stat: "O(log n)", telugu: "Middle value (`mid`) ని target తో compare చేసి half discard చేస్తాం.", english: "mid = (low + high) // 2.", example: "1M items -> max 20 steps!" },
    { label: "LRU Cache", stat: "O(1) evict", telugu: "Memory full అయితే చాలా కాలంగా వాడని old item ని evict చేస్తుంది (Redis / CDN).", english: "Hash Map + Doubly Linked List.", example: "Evict oldest untouched movie" },
  ],
  "adk-agent": [
    { label: "Runner", stat: "1 orchestrator", telugu: "User prompt తీసుకుని మొత్తం multi-agent lifecycle ని drive చేసే engine.", english: "Executes root agent & streams events.", example: "runner.run_async(prompt)" },
    { label: "Parallel / LlmAgent", stat: "2+ concurrent", telugu: "Specialist agents ఒకేసారి concurrent గా పనిచేస్తాయి.", english: "Runs independent LlmAgents in parallel.", example: "Researcher + FactChecker" },
    { label: "SequentialAgent", stat: "deterministic", telugu: "Outputs ని strict order లో Summarizer కి pass చేస్తుంది.", english: "Guarantees predictable step ordering.", example: "Draft -> Review -> Publish" },
    { label: "SessionService", stat: "shared state", telugu: "అన్ని agents share చేసుకునే memory (`output_key`).", english: "Stores history, state, & adk web traces.", example: "state['telugu_summary']" },
  ],
  "neural-net": [
    { label: "Input Layer (x)", stat: "features vector", telugu: "Raw features లేదా text embeddings numbers గా లోపలికి వస్తాయి.", english: "Normalized numeric feature vector.", example: "[age, income, watch_hrs]" },
    { label: "Hidden Layer (ReLU)", stat: "Wx + b → max(0,z)", telugu: "Non-linear patterns నేర్చుకుంటుంది.", english: "Weighted sum + nonlinear activation.", example: "Combines pixel edges -> face" },
    { label: "Output (ŷ) & Loss", stat: "error score", telugu: "Prediction బయటికి వచ్చి error measure అవుతుంది.", english: "Compares prediction against target.", example: "Predicted 0.8 vs True 1.0" },
    { label: "Backpropagation", stat: "∇W update", telugu: "Error తగ్గేలా ప్రతి weight update అవుతుంది.", english: "Chain rule gradients for optimizer.", example: "W = W - lr * gradient" },
  ],
  "transformer": [
    { label: "Tokens", stat: "subwords", telugu: "Sentence ని smaller token pieces & integer IDs గా split చేస్తుంది.", english: "BPE tokenization into vocabulary IDs.", example: "'CodeVerse' -> ['Code', 'Verse']" },
    { label: "Embeddings", stat: "dense vector", telugu: "ప్రతి word meaning ని hundreds of numbers లో capture చేస్తుంది.", english: "Semantic vectors in embedding space.", example: "King ≈ Queen direction" },
    { label: "Self-Attention", stat: "Q · Kᵀ / √d", telugu: "Sentence లో ఏ word ఏ word కి connect అయిందో attention weights తో నేర్చుకుంటుంది.", english: "Parallel context mixing across all tokens.", example: "'it' attends to 'server'" },
    { label: "Next Token", stat: "softmax", telugu: "Highest probability next word ని predict చేసి response stream చేస్తుంది.", english: "Autoregressive sampling loop.", example: "P('works') = 0.84" },
  ],
  "system-design": [
    { label: "Users", stat: "100k+ req/s", telugu: "Web & mobile traffic incoming.", english: "Global client requests.", example: "Mobile app, Browser" },
    { label: "Load Balancer", stat: "429 guard", telugu: "Traffic split చేసి abusive bursts block చేస్తుంది.", english: "Like cricket stadium turnstiles spreading 80,000 fans evenly across gates and blocking ticketless rushes.", example: "Nginx / Cloudflare" },
    { label: "API Servers", stat: "stateless × N", telugu: "Auto-scale అవుతూ logic execute చేస్తాయి.", english: "Horizontally scalable compute.", example: "Node / FastAPI pods" },
    { label: "Redis Cache", stat: "~2 ms HIT", telugu: "Hot queries ని fast memory లో serve చేస్తుంది.", english: "In-memory cache with TTL expiry.", example: "Top 100 products" },
    { label: "Postgres + Queue", stat: "ACID + async", telugu: "Persistent data + background job queue.", english: "Durable store & decoupled workers.", example: "Orders DB + Kafka/SQS" },
  ],
  "rag-flow": [
    { label: "User Query", stat: "raw prompt", telugu: "User అడిగిన Telugu / English question.", english: "Incoming natural-language query.", example: "'Explain RAM in Telugu'" },
    { label: "Embed Vector", stat: "768–1536 dims", telugu: "Question meaning ని numbers array గా మారుస్తుంది.", english: "Dense semantic representation.", example: "[0.12, -0.44, 0.91, ...]" },
    { label: "Vector DB", stat: "top-k = 3", telugu: "Meaning తో similar chunks retrieve చేస్తుంది.", english: "Nearest-neighbor similarity search.", example: "Matches Lesson 1 chunk" },
    { label: "LLM + Context", stat: "grounded", telugu: "Retrieved chunks తో accurate answer రాస్తుంది.", english: "Like Sherlock Holmes verifying clues before deducing — grounded facts prevent confident guesses.", example: "Cited, accurate reply" },
  ],
};

export function getNodesForType(type: Lesson["diagramType"]): DiagramNodeInfo[] {
  if (NODE_DETAILS[type]) return NODE_DETAILS[type];
  return [
    { label: "Input / State", stat: "step 1", telugu: "Program తీసుకునే raw values.", english: "Initial inputs or arguments.", example: "x = 10" },
    { label: "Core Logic", stat: "step 2", telugu: "Condition, loop, లేదా function transformation.", english: "Executes main algorithm.", example: "result = x * 2" },
    { label: "Output / Result", stat: "step 3", telugu: "Result print లేదా caller కి return అవుతుంది.", english: "Verified final output.", example: "20" },
  ];
}

