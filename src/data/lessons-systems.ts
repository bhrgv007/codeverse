import type { Lesson } from "@/types/codeverse";

export const SYSTEMS_LESSONS: Lesson[] = [
  {
    id: "l-os-1",
    worldSlug: "operating-systems",
    moduleTitle: "Module 1: OS Internals Engineers Actually Need",
    order: 1,
    title: "Processes, Threads, Deadlocks & Virtual Memory",
    slug: "os-processes-threads-memory",
    level: "Advanced",
    durationMinutes: 12,
    xpReward: 100,
    objectives: [
      "Distinguish Process (isolated memory) vs Thread (shared memory).",
      "Spot the 4 deadlock conditions and prevent them in production.",
      "Understand Virtual Memory, paging, and why OOM kills happen.",
    ],
    teluguExplanationParagraphs: [
      "**Process** అంటే independent program (own private RAM space — Chrome tab crash అయితే VS Code crash కాదు!). **Thread** అంటే ఆ process లోపల parallel గా నడిచే worker — అన్ని threads same RAM share చేస్తాయి, అందుకే fast కానీ race conditions risk ఎక్కువ!",
      "**Deadlock** అంటే రెండు threads ఒకరి lock కోసం ఇంకొకరు forever wait చేయడం — narrow bridge మీద రెండు cars ఎదురుగా ఆగిపోయినట్టు! Fix: ఎప్పుడూ locks ని **same consistent order** లో acquire చేయండి.",
      "**Virtual Memory** ప్రతి app కి 'నీ దగ్గర giant continuous RAM ఉంది' అని illusion ఇస్తుంది (page tables ద్వారా physical RAM & SSD swap కి map చేస్తుంది). Physical RAM అయిపోతే Linux OOM killer process ని terminate చేస్తుంది!",
    ],
    englishDefinition:
      "A process is an isolated execution unit with its own virtual address space. A thread is a lightweight execution unit sharing memory within a process. Deadlock occurs when threads wait cyclically on mutually held locks.",
    realLifeAnalogy: {
      title: "Two Kitchens vs Two Chefs in One Kitchen",
      teluguStory:
        "రెండు separate restaurants = **Processes** (one fire won't burn the other). ఒకే kitchen లో ఇద్దరు chefs = **Threads** (same knife/pan share చేస్తారు — coordinate చేయకపోతే collision!).",
      mapping: [
        { realWorld: "Separate restaurants", programming: "Processes (isolated memory)" },
        { realWorld: "Two chefs, one counter", programming: "Threads (shared memory)" },
        { realWorld: "Both waiting for other's pan", programming: "Deadlock" },
      ],
    },
    diagramType: "cpu-ram",
    stepByStep: [
      { step: 1, title: "Isolate heavy failures", telugu: "CPU-bound or crash-prone tasks కోసం separate processes వాడండి." },
      { step: 2, title: "Order your locks", telugu: "Lock A → Lock B ఎప్పుడూ same order లో తీసుకోండి (deadlock prevention)." },
      { step: 3, title: "Watch RSS vs Swap", telugu: "Container memory limits దాటితే OOMKilled (exit 137) వస్తుంది." },
    ],
    codeExample: {
      language: "python",
      code: `# Production lock-ordering rule simulation
def acquire_locks(first, second):
    ordered = sorted([first, second])
    print("Acquired safely in order:", ordered)

acquire_locks("lock_B", "lock_A")
acquire_locks("lock_A", "lock_B")`,
      output: "Acquired safely in order: ['lock_A', 'lock_B']\nAcquired safely in order: ['lock_A', 'lock_B']",
    },
    lineByLine: [
      { line: "3", code: "ordered = sorted([first, second])", telugu: "Global lock ordering వల్ల circular wait impossible అవుతుంది!" },
    ],
    commonMistakes: [
      {
        title: "Ignoring Docker exit code 137 (OOMKilled)",
        wrongCode: "# Assuming app crashed due to a Python syntax error",
        rightCode: "# Check memory limits & streaming instead of loading 4GB files into RAM",
        teluguWhy: "Exit 137 అంటే OS memory అయిపోయి process ని kill చేసిందని అర్థం.",
      },
    ],
    memoryNotes: {
      oneLineTelugu: "Process = Isolated, Thread = Shared RAM, Consistent Lock Order = No Deadlock.",
      keyPoints: ["Context switching processes is heavier than threads", "Deadlock requires circular wait", "OOMKilled = exit code 137"],
      memoryTrick: "Always sort your locks before grabbing them!",
    },
    quickRevision: ["Process vs Thread", "4 Coffman deadlock conditions", "Virtual memory & paging"],
    codingChallenge: {
      title: "Sort Locks Consistently",
      instructions: "Sort `locks = ['db', 'cache']` and print `locks[0]` (`cache`).",
      teluguHint: "`print(sorted(locks)[0])`",
      starterCode: `locks = ["db", "cache"]\nprint(sorted(locks)[0])\n`,
      solutionCode: `locks = ["db", "cache"]\nprint(sorted(locks)[0])`,
      expectedOutput: "cache",
    },
    interviewQuestions: [
      {
        question: "What causes a deadlock and what is the most practical way to prevent it in application code?",
        englishAnswer: "Deadlock requires mutual exclusion, hold-and-wait, no preemption, and circular wait. Break circular wait by enforcing a strict global lock acquisition order and adding timeouts.",
        teluguTip: "Lock ordering + timeouts అనే రెండు concrete fixes చెప్పండి.",
      },
    ],
    practicalApplication: {
      title: "Debugging High-Traffic Servers",
      telugu: "Workers freeze అవ్వడం, high memory leaks, Kubernetes OOMKilled — అన్నీ OS internals తెలిస్తే 5 minutes లో debug చేయొచ్చు.",
      examples: ["Gunicorn/Uvicorn worker tuning", "Docker memory limits", "Database row-lock deadlocks"],
    },
    quizQuestionIds: ["q-fund-1"],
    hasAudioScript: true,
    isPublished: true,
  },
  {
    id: "l-net-1",
    worldSlug: "computer-networks",
    moduleTitle: "Module 1: Real-World Networking",
    order: 1,
    title: "TCP vs UDP, DNS & TLS Handshake",
    slug: "tcp-udp-dns-tls",
    level: "Advanced",
    durationMinutes: 11,
    xpReward: 95,
    objectives: [
      "Trace every millisecond from typing a URL to receiving HTML.",
      "Choose TCP (reliable) vs UDP (low-latency) correctly.",
      "Understand TLS encryption and connection pooling.",
    ],
    teluguExplanationParagraphs: [
      "Browser లో URL type చేయగానే 4 steps జరుగుతాయి: **DNS** (domain → IP lookup) → **TCP 3-way handshake** (SYN, SYN-ACK, ACK) → **TLS handshake** (encryption keys) → **HTTP Request/Response**!",
      "**TCP** ప్రతి packet arrive అయ్యిందా లేదా verify చేసి exact order లో ఇస్తుంది (Payments, APIs, SSH). **UDP** verify చేయదు — super fast (Video calls, Gaming, DNS lookups).",
      "Production insight: ప్రతి API call కి కొత్త TCP+TLS connection open చేస్తే 150ms waste అవుతుంది! అందుకే **HTTP Keep-Alive / Connection Pooling** వాడతాం.",
    ],
    englishDefinition:
      "TCP provides reliable, ordered, connection-oriented byte streams via a 3-way handshake. UDP offers connectionless, low-overhead datagrams prioritizing speed over guaranteed delivery.",
    realLifeAnalogy: {
      title: "Registered Speed Post vs Live Phone Call",
      teluguStory:
        "Signature తో confirm అయ్యే Speed Post = **TCP**. Live phone call లో ఒక second cut అయినా మళ్ళీ వెనక్కి వెళ్ళం = **UDP**!",
      mapping: [
        { realWorld: "Phonebook lookup", programming: "DNS Resolution" },
        { realWorld: "Signed courier delivery", programming: "TCP (reliable)" },
        { realWorld: "Live cricket stream", programming: "UDP (fast, low latency)" },
      ],
    },
    diagramType: "system-design",
    stepByStep: [
      { step: 1, title: "DNS resolves domain to IP", telugu: "`codeverse.vercel.app` → server IP address." },
      { step: 2, title: "TCP + TLS handshake", telugu: "Secure encrypted tunnel setup అవుతుంది." },
      { step: 3, title: "Reuse via Keep-Alive", telugu: "Same connection pool reuse చేసి latency తగ్గించండి." },
    ],
    codeExample: {
      language: "python",
      code: `# Simulated URL request latency breakdown (ms)
dns_ms = 20
tcp_tls_ms = 65
http_api_ms = 40

cold_total = dns_ms + tcp_tls_ms + http_api_ms
pooled_total = http_api_ms
print("Cold request (ms):", cold_total)
print("Pooled request (ms):", pooled_total)`,
      output: "Cold request (ms): 125\nPooled request (ms): 40",
    },
    lineByLine: [
      { line: "6-7", code: "cold_total vs pooled_total", telugu: "Connection pooling ఒక్కటే latency ని 3x తగ్గిస్తుంది!" },
    ],
    commonMistakes: [
      {
        title: "Creating a new HTTP client per request inside loops",
        wrongCode: "# requests.get(url) 1000 times without Session()",
        rightCode: "# Reuse a shared HTTP Session / connection pool",
        teluguWhy: "ప్రతి call కి fresh TCP+TLS handshake జరిగి latency పెరిగి, server sockets exhaust అవుతాయి.",
      },
    ],
    memoryNotes: {
      oneLineTelugu: "DNS → TCP (SYN/ACK) → TLS → HTTP. Reliable = TCP, Fast = UDP.",
      keyPoints: ["HTTP/3 runs over QUIC (UDP)", "Always reuse HTTP/DB connections", "Set request timeouts explicitly"],
      memoryTrick: "Payments = TCP, Video Calls = UDP!",
    },
    quickRevision: ["TCP 3-way handshake", "TCP vs UDP tradeoffs", "TLS & Keep-Alive pooling"],
    codingChallenge: {
      title: "Calculate Latency Savings",
      instructions: "Print how many ms are saved when `cold = 125` and `pooled = 40`.",
      teluguHint: "`print(cold - pooled)`",
      starterCode: `cold = 125\npooled = 40\nprint(cold - pooled)\n`,
      solutionCode: `cold = 125\npooled = 40\nprint(cold - pooled)`,
      expectedOutput: "85",
    },
    interviewQuestions: [
      {
        question: "Why is connection pooling critical for microservices calling databases or external APIs?",
        englishAnswer: "It eliminates repeated DNS/TCP/TLS handshake overhead per request and prevents ephemeral port and file-descriptor exhaustion under high concurrency.",
        teluguTip: "Latency reduction + preventing socket exhaustion రెండూ చెప్పండి.",
      },
    ],
    practicalApplication: {
      title: "Fixing Slow Production APIs",
      telugu: "90% 'API is slow' tickets లో root cause missing timeouts, unpooled connections, లేదా chatty round-trips ఏ.",
      examples: ["WebRTC video calls (UDP)", "REST/gRPC APIs (TCP/HTTP2)", "CDN DNS routing"],
    },
    quizQuestionIds: ["q-sd-1"],
    hasAudioScript: true,
    isPublished: true,
  },
  {
    id: "l-arch-1",
    worldSlug: "computer-architecture",
    moduleTitle: "Module 1: Hardware Sympathy",
    order: 1,
    title: "CPU Cache Hierarchy, Locality & Why GPUs Dominate AI",
    slug: "cpu-cache-gpu-ai",
    level: "Advanced",
    durationMinutes: 10,
    xpReward: 90,
    objectives: [
      "Understand L1/L2/L3 cache vs RAM latency gap (100x difference!).",
      "Know why contiguous arrays beat linked lists in real CPUs.",
      "Explain why GPUs accelerate matrix math for AI/LLMs.",
    ],
    teluguExplanationParagraphs: [
      "CPU register / **L1 cache** read = **~1 ns**. **RAM** read = **~100 ns** (100x slower!). అందుకే modern CPUs data ని 64-byte cache lines లో fetch చేస్తాయి.",
      "Big O లో రెండూ O(n) అయినా, **Array** loop **Linked List** loop కంటే 10x fast — ఎందుకంటే array elements RAM లో పక్కపక్కనే (contiguous) ఉంటాయి (Cache Locality!).",
      "**CPU** లో కొన్ని super-smart cores ఉంటాయి (complex branching కోసం). **GPU** లో వేల చిన్న cores ఉంటాయి — AI matrix multiplications అన్ని ఒకేసారి parallel (SIMD) గా చేయడానికి GPU perfect!",
    ],
    englishDefinition:
      "CPUs optimize low-latency sequential execution using multi-level caches (L1/L2/L3) exploiting spatial locality. GPUs prioritize massive parallel throughput with thousands of cores ideal for matrix operations in deep learning.",
    realLifeAnalogy: {
      title: "Pocket vs Shelf vs Warehouse",
      teluguStory:
        "L1 Cache = జేబులో ఉన్న pen (instant). RAM = పక్క room లో shelf. SSD = ఊరి చివర warehouse. అందుకే **GPUs** (1000 hands) AI math ని నిమిషాల్లో చేస్తాయి!",
      mapping: [
        { realWorld: "Pen in your pocket", programming: "L1 Cache (~1 ns)" },
        { realWorld: "Bookshelf across room", programming: "RAM (~100 ns)" },
        { realWorld: "1000 simple workers", programming: "GPU Tensor Cores" },
      ],
    },
    diagramType: "cpu-ram",
    stepByStep: [
      { step: 1, title: "Prefer contiguous memory", telugu: "Hot loops లో NumPy arrays / Python lists > pointer-heavy objects." },
      { step: 2, title: "Batch AI ops on GPU", telugu: "Single item పంపకుండా batch size 32/64 పంపండి." },
    ],
    codeExample: {
      language: "python",
      code: `# Latency hierarchy ratios (normalized to L1 = 1)
latency = {"L1": 1, "L2": 4, "L3": 15, "RAM": 100}
for tier in ["L1", "L2", "L3", "RAM"]:
    print(f"{tier}: {latency[tier]}x relative cost")`,
      output: "L1: 1x relative cost\nL2: 4x relative cost\nL3: 15x relative cost\nRAM: 100x relative cost",
    },
    lineByLine: [
      { line: "2", code: 'latency = {"L1": 1, ... "RAM": 100}', telugu: "RAM access L1 కంటే దాదాపు 100 రెట్లు slow!" },
    ],
    commonMistakes: [
      {
        title: "Relying only on Big O and ignoring cache locality",
        wrongCode: "# Assuming linked list and array loops have identical real speed",
        rightCode: "# Contiguous arrays trigger CPU prefetching & L1 cache hits",
        teluguWhy: "Hardware sympathy ఉన్న engineers реаль-world benchmarks లో 5–10x faster code రాస్తారు.",
      },
    ],
    memoryNotes: {
      oneLineTelugu: "L1 (1ns) << RAM (100ns). Arrays win on locality; GPUs win on parallel matrix math.",
      keyPoints: ["Spatial locality matters", "GPUs excel at SIMD/matrix multiply", "Batching maximizes GPU utilization"],
      memoryTrick: "CPU = Ferrari (fast turns), GPU = Freight Train (massive parallel load)!",
    },
    quickRevision: ["L1/L2/L3 vs RAM latency", "Contiguous memory > scattered pointers", "GPU batching for AI"],
    codingChallenge: {
      title: "RAM vs L1 Ratio",
      instructions: "Given `l1 = 1` and `ram = 100`, print `ram // l1`.",
      teluguHint: "`print(ram // l1)`",
      starterCode: `l1 = 1\nram = 100\nprint(ram // l1)\n`,
      solutionCode: `l1 = 1\nram = 100\nprint(ram // l1)`,
      expectedOutput: "100",
    },
    interviewQuestions: [
      {
        question: "Why do GPUs outperform CPUs when training LLMs?",
        englishAnswer: "Training LLMs consists primarily of massive, highly parallel matrix multiplications. GPUs dedicate far more die area to thousands of parallel ALUs and high-bandwidth memory (HBM) compared to CPU branch prediction and large caches.",
        teluguTip: "Parallel throughput + HBM memory bandwidth highlight చేయండి.",
      },
    ],
    practicalApplication: {
      title: "AI Inference Cost Optimization",
      telugu: "Batching & quantization (FP16/INT8) cache fits పెంచి cloud GPU bill ని సగం చేస్తాయి.",
      examples: ["PyTorch CUDA tensors", "vLLM batched inference", "NumPy vectorized math"],
    },
    quizQuestionIds: ["q-fund-1"],
    hasAudioScript: true,
    isPublished: true,
  },
  {
    id: "l-fp-1",
    worldSlug: "functional-programming",
    moduleTitle: "Module 1: Clean, Bug-Free Data Transforms",
    order: 1,
    title: "Pure Functions, Immutability & Higher-Order Functions",
    slug: "functional-programming-pure-immutable",
    level: "Intermediate",
    durationMinutes: 10,
    xpReward: 80,
    objectives: [
      "Write deterministic pure functions with zero hidden side effects.",
      "Avoid subtle mutation bugs using immutable data transforms.",
      "Compose pipelines cleanly with map/filter style helpers.",
    ],
    teluguExplanationParagraphs: [
      "**Pure Function** కి two rules: (1) Same input ఇస్తే ఎప్పుడూ same output రావాలి. (2) బయట ఉన్న variables/DB ని silently modify (side effect) చేయకూడదు! అందుకే unit testing super easy.",
      "**Immutability** అంటే existing list/object ని direkt మార్చకుండా, కొత్త updated copy return చేయడం. React state updates bug-free గా పనిచేయడానికి కారణం ఇదే!",
    ],
    englishDefinition:
      "A pure function always produces the same output for the same inputs with no observable side effects. Immutability prevents in-place state mutation by creating new values on change.",
    realLifeAnalogy: {
      title: "Calculator vs Shared Whiteboard",
      teluguStory:
        "`2 + 3 = 5` అనే calculator pure function — ఎన్నిసార్లు నొక్కినా 5 ఏ. కానీ బయట shared whiteboard మీద ఎవరో number erase చేస్తే unexpected bugs వస్తాయి!",
      mapping: [
        { realWorld: "2 + 3 always gives 5", programming: "Pure Function" },
        { realWorld: "Photocopy & edit copy", programming: "Immutability" },
      ],
    },
    diagramType: "function",
    stepByStep: [
      { step: 1, title: "Pass inputs explicitly", telugu: "Hidden globals వాడకండి." },
      { step: 2, title: "Return new collections", telugu: "Input list ని `.append()` చేసి mutate చేయకుండా కొత్త list return చేయండి." },
    ],
    codeExample: {
      language: "python",
      code: `# Pure immutable transform (does not touch original list!)
def add_bonus(scores, bonus):
    result = []
    for s in scores:
        result.append(s + bonus)
    return result

orig = [70, 80]
updated = add_bonus(orig, 5)
print("Original:", orig)
print("Updated :", updated)`,
      output: "Original: [70, 80]\nUpdated : [75, 85]",
    },
    lineByLine: [
      { line: "2-6", code: "def add_bonus(scores, bonus):", telugu: "`orig` list touch చేయకుండా కొత్త `result` return చేస్తోంది." },
    ],
    commonMistakes: [
      {
        title: "Using mutable default arguments in Python",
        wrongCode: "def add(item, bucket=[]):  # Shared across ALL calls!",
        rightCode: "def add(item, bucket=None): bucket = [] if bucket is None else bucket",
        teluguWhy: "Python default list ఒకేసారి function definition వద్ద create అయ్యి అన్ని calls కి leak అవుతుంది!",
      },
    ],
    memoryNotes: {
      oneLineTelugu: "Pure = Same input → Same output, No side effects. Immutable = Don't mutate original!",
      keyPoints: ["Easier unit testing", "Prevents spooky action at a distance", "Core to React & Spark"],
      memoryTrick: "Never mutate what you didn't create!",
    },
    quickRevision: ["Pure functions", "Immutability", "Avoid bucket=[] gotcha"],
    codingChallenge: {
      title: "Pure Double",
      instructions: "Write a pure function `add_ten(x)` returning `x + 10`, and print `add_ten(25)`.",
      teluguHint: "`return x + 10`",
      starterCode: `def add_ten(x):\n    return x + 10\n\nprint(add_ten(25))\n`,
      solutionCode: `def add_ten(x):\n    return x + 10\n\nprint(add_ten(25))`,
      expectedOutput: "35",
    },
    interviewQuestions: [
      {
        question: "Why are pure functions essential in React state and distributed data pipelines?",
        englishAnswer: "Pure functions enable reliable change detection, safe retries, parallel execution without race conditions, and deterministic unit testing.",
        teluguTip: "Safe retries + zero race conditions highlights చేయండి.",
      },
    ],
    practicalApplication: {
      title: "React, Redux & PySpark",
      telugu: "Modern UI frameworks మరియు big-data transforms అన్నీ functional immutability పైనే నడుస్తాయి.",
      examples: ["React reducers", "PySpark DataFrames", "Serverless idempotent handlers"],
    },
    quizQuestionIds: ["q-py-4"],
    hasAudioScript: true,
    isPublished: true,
  },
  {
    id: "l-conc-1",
    worldSlug: "concurrency",
    moduleTitle: "Module 1: Python Async & Parallelism",
    order: 1,
    title: "Async/Await, Threads vs Processes & the Python GIL",
    slug: "python-async-gil-concurrency",
    level: "Advanced",
    durationMinutes: 12,
    xpReward: 100,
    objectives: [
      "Choose correctly between asyncio, threading, and multiprocessing.",
      "Explain Python's GIL (Global Interpreter Lock) in one clear sentence.",
      "Avoid blocking the async event loop.",
    ],
    teluguExplanationParagraphs: [
      "Python లో classic mistake: CPU-heavy math కోసం threads వాడితే speed పెరగదు! ఎందుకంటే CPython లో **GIL (Global Interpreter Lock)** ఒకేసారి ఒక్క thread ని మాత్రమే Python bytecode execute చేయనిస్తుంది.",
      "So golden rule: **I/O-bound** (API calls, DB queries, LLM streaming) → **`asyncio`**. **CPU-bound** (image processing, ML math) → **`multiprocessing`** (separate CPU cores)!",
      "Danger: `async def` function లోపల `time.sleep(5)` లాంటి blocking call రాస్తే మొత్తం event loop freeze అవుతుంది — ఎప్పుడూ `await asyncio.sleep(5)` వాడాలి.",
    ],
    englishDefinition:
      "Concurrency structures overlapping tasks (e.g., asyncio for I/O-bound waits), while parallelism executes tasks simultaneously across multiple CPU cores (e.g., multiprocessing to bypass CPython's GIL).",
    realLifeAnalogy: {
      title: "Chef Waiting for Water to Boil",
      teluguStory:
        "నీళ్ళు మరుగుతుండగా ఖాళీగా నిలబడకుండా onions cut చేయడం = **Asyncio (Concurrency)**. 4 chefs ఒకేసారి 4 dishes వండటం = **Multiprocessing (Parallelism)**!",
      mapping: [
        { realWorld: "Chop veggies while water boils", programming: "asyncio (I/O-bound)" },
        { realWorld: "4 chefs in 4 kitchens", programming: "multiprocessing (CPU-bound)" },
        { realWorld: "Only 1 stove key", programming: "Python GIL" },
      ],
    },
    diagramType: "if-else",
    stepByStep: [
      { step: 1, title: "Identify bottleneck", telugu: "Network/DB wait అయితే I/O-bound; heavy math అయితే CPU-bound." },
      { step: 2, title: "Pick right tool", telugu: "I/O → `asyncio.gather()`, CPU → `ProcessPoolExecutor`." },
    ],
    codeExample: {
      language: "python",
      code: `# Decision helper for Python concurrency
def pick_strategy(workload):
    if workload == "io":
        return "Use asyncio (fast non-blocking waits)"
    if workload == "cpu":
        return "Use multiprocessing (bypasses GIL)"
    return "Keep it simple & synchronous"

print("LLM API calls:", pick_strategy("io"))
print("Video encoding:", pick_strategy("cpu"))`,
      output: "LLM API calls: Use asyncio (fast non-blocking waits)\nVideo encoding: Use multiprocessing (bypasses GIL)",
    },
    lineByLine: [
      { line: "2-7", code: "def pick_strategy(workload):", telugu: "Real-world interviews లో ఇదే exact tradeoff అడుగుతారు!" },
    ],
    commonMistakes: [
      {
        title: "Calling blocking code inside `async def`",
        wrongCode: "async def api(): time.sleep(5)  # Freezes ALL users!",
        rightCode: "async def api(): await asyncio.sleep(5)",
        teluguWhy: "One blocking call freezes the entire single-threaded event loop.",
      },
    ],
    memoryNotes: {
      oneLineTelugu: "I/O-bound → asyncio. CPU-bound → multiprocessing. Never block the event loop!",
      keyPoints: ["GIL limits CPU parallelism in threads", "asyncio scales thousands of concurrent I/O calls", "NumPy/PyTorch release GIL inside C/CUDA"],
      memoryTrick: "Waiting? Async! Crunching? Multiprocess!",
    },
    quickRevision: ["Concurrency vs Parallelism", "Python GIL tradeoff", "Never use time.sleep in async def"],
    codingChallenge: {
      title: "Pick Concurrency Mode",
      instructions: "Store `task = 'io'` and print `asyncio` if `task == 'io'` else `multiprocessing`.",
      teluguHint: "Use a simple `if/else`.",
      starterCode: `task = "io"\nif task == "io":\n    print("asyncio")\nelse:\n    print("multiprocessing")\n`,
      solutionCode: `task = "io"\nif task == "io":\n    print("asyncio")\nelse:\n    print("multiprocessing")`,
      expectedOutput: "asyncio",
    },
    interviewQuestions: [
      {
        question: "Why does calling multiple LLM APIs concurrently work well with `asyncio` despite the Python GIL?",
        englishAnswer: "LLM API calls are I/O-bound network waits; while waiting for HTTP responses, the event loop switches to other coroutines, achieving high concurrency on a single thread.",
        teluguTip: "I/O-bound network wait అని స్పష్టంగా చెప్పండి.",
      },
    ],
    practicalApplication: {
      title: "FastAPI & AI Agent Fan-Out",
      telugu: "Parallel RAG queries, tool calls, మరియు streaming chat responses అన్నీ `asyncio` పైనే నడుస్తాయి.",
      examples: ["FastAPI async routes", "Google ADK ParallelAgent", "Concurrent webhook dispatchers"],
    },
    quizQuestionIds: ["q-adk-1"],
    hasAudioScript: true,
    isPublished: true,
  },
  {
    id: "l-cloud-1",
    worldSlug: "cloud-architecture",
    moduleTitle: "Module 1: Modern Cloud Tradeoffs",
    order: 1,
    title: "Serverless vs Containers, Cold Starts & Observability",
    slug: "cloud-serverless-vs-containers",
    level: "Advanced",
    durationMinutes: 11,
    xpReward: 95,
    objectives: [
      "Decide between Serverless Functions (Vercel/Lambda) vs Containers (Docker/K8s).",
      "Mitigate cold starts and manage IAM least privilege.",
      "Apply the 3 pillars of observability: Logs, Metrics, Traces.",
    ],
    teluguExplanationParagraphs: [
      "**Serverless (Vercel Functions / AWS Lambda)**: zero idle cost, auto-scales from 0 → 10,000, కానీ request రాగానే container wake అయ్యే small **cold start** latency ఉంటుంది!",
      "**Containers (Docker / Cloud Run / Kubernetes)**: always-warm workers, long-running WebSockets/GPUs, full OS control — కానీ idle ఉన్నా compute bill వస్తుంది.",
      "Production rule: **Logs** (what happened), **Metrics** (how often/how slow), **Traces** (which exact step was slow across microservices) — ఈ మూడు లేకుండా cloud deploy చేయడం blind driving లాంటిదే!",
    ],
    englishDefinition:
      "Serverless abstracts server management with scale-to-zero pay-per-use execution, whereas containers package applications and dependencies for consistent, long-running, always-warm deployments. Observability combines logs, metrics, and distributed traces.",
    realLifeAnalogy: {
      title: "Uber Ride vs Owning a Car",
      teluguStory:
        "ఎప్పుడో ఒకసారి వాడే trip కి Uber (Serverless) cheap — కానీ pickup wait (cold start) ఉంటుంది. రోజూ heavy travel కి own car (Container) instant!",
      mapping: [
        { realWorld: "Uber on demand", programming: "Serverless (scale to zero)" },
        { realWorld: "Your own car parked outside", programming: "Always-warm Container" },
        { realWorld: "Dashboard + GPS + Black Box", programming: "Metrics + Traces + Logs" },
      ],
    },
    diagramType: "system-design",
    stepByStep: [
      { step: 1, title: "Start serverless for APIs", telugu: "Next.js routes & webhooks Vercel లో cheapest & fastest." },
      { step: 2, title: "Use containers for GPU/workers", telugu: "Long-lived ML workers & video jobs containers లో run చేయండి." },
    ],
    codeExample: {
      language: "python",
      code: `# Rough monthly cost intuition (idle vs busy)
serverless_idle = 0
container_idle = 35  # USD/mo approx minimum VM
print("Idle serverless ($):", serverless_idle)
print("Idle container ($):", container_idle)`,
      output: "Idle serverless ($): 0\nIdle container ($): 35",
    },
    lineByLine: [
      { line: "2-3", code: "serverless_idle = 0", telugu: "Side projects & spiky traffic కి serverless huge money saver." },
    ],
    commonMistakes: [
      {
        title: "Storing user uploads on serverless local disk (/tmp)",
        wrongCode: "open('/tmp/avatar.png', 'w')  # Lost on next cold start!",
        rightCode: "# Always store files in Object Storage (S3 / R2 / Supabase Storage)",
        teluguWhy: "Serverless containers ephemeral — files ఎప్పుడూ object storage లోనే save చేయండి.",
      },
    ],
    memoryNotes: {
      oneLineTelugu: "Serverless = Scale-to-zero APIs. Containers = Always-warm/GPU. Never trust local disk!",
      keyPoints: ["Least-privilege IAM keys", "Logs + Metrics + Traces", "Use object storage for persistence"],
      memoryTrick: "Ephemeral disk = Temporary scratchpad!",
    },
    quickRevision: ["Cold starts", "Serverless vs Containers", "Logs, Metrics, Traces"],
    codingChallenge: {
      title: "Check Storage Target",
      instructions: "Print `Use Object Storage` when `env = 'serverless'`.",
      teluguHint: "Check `if env == 'serverless':`.",
      starterCode: `env = "serverless"\nif env == "serverless":\n    print("Use Object Storage")\n`,
      solutionCode: `env = "serverless"\nif env == "serverless":\n    print("Use Object Storage")`,
      expectedOutput: "Use Object Storage",
    },
    interviewQuestions: [
      {
        question: "What are the three pillars of observability?",
        englishAnswer: "Logs (discrete timestamped event records), Metrics (aggregated numeric measurements over time like p95 latency/error rate), and Distributed Traces (end-to-end request lifecycle across services).",
        teluguTip: "p95/p99 latency mention చేస్తే senior-level signal ఇస్తుంది.",
      },
    ],
    practicalApplication: {
      title: "Real Vercel + Supabase Architecture",
      telugu: "CodeVerse itself serverless Next.js (Vercel) + managed PostgreSQL (Supabase) pattern వాడుతోంది!",
      examples: ["Vercel Functions", "AWS Lambda / Cloud Run", "OpenTelemetry tracing"],
    },
    quizQuestionIds: ["q-sd-1"],
    hasAudioScript: true,
    isPublished: true,
  },
  {
    id: "l-dist-1",
    worldSlug: "distributed-systems",
    moduleTitle: "Module 1: Reliability at Scale",
    order: 1,
    title: "CAP Theorem, Idempotency & Retries with Backoff",
    slug: "cap-theorem-idempotency-retries",
    level: "Advanced",
    durationMinutes: 12,
    xpReward: 110,
    objectives: [
      "Understand why network partitions force a CP vs AP choice (CAP Theorem).",
      "Prevent double-charging users using Idempotency Keys.",
      "Avoid retry storms using exponential backoff + jitter.",
    ],
    teluguExplanationParagraphs: [
      "**CAP Theorem**: Network split (**P**artition) జరిగినప్పుడు, system ఒకే decision తీసుకోగలదు — **C**onsistency (error చూపి అయినా latest accurate data ఇవ్వడం, e.g., Bank balance) లేదా **A**vailability (slightly stale data అయినా respond అవ్వడం, e.g., Social feed!).",
      "**Idempotency** production payments లో #1 life-saver: user 'Pay ₹500' button ని network slow వల్ల 2 సార్లు press చేసినా, unique **`idempotency_key`** చెక్ చేసి **ఒక్కసారే** charge చేయాలి!",
      "Service down ఉన్నప్పుడు immediate tight retries చేస్తే **retry storm** వచ్చి recovery ఆగిపోతుంది. ఎప్పుడూ **exponential backoff + jitter** (1s, 2s, 4s + random ms) వాడండి.",
    ],
    englishDefinition:
      "The CAP theorem states that under a network partition (P), a distributed data store must choose between Consistency (C) and Availability (A). Idempotency ensures repeated identical requests produce the exact same final state as a single request.",
    realLifeAnalogy: {
      title: "Elevator Button vs Bank Transfer",
      teluguStory:
        "Elevator button ని 5 సార్లు నొక్కినా 5 elevators రావు — అది **Idempotent**! UPI payment retry లో కూడా అదే safety కావాలి.",
      mapping: [
        { realWorld: "Pressing elevator button 5x", programming: "Idempotent operation" },
        { realWorld: "Unique transaction token", programming: "Idempotency Key" },
        { realWorld: "Waiting longer each retry", programming: "Exponential Backoff" },
      ],
    },
    diagramType: "system-design",
    stepByStep: [
      { step: 1, title: "Attach idempotency key", telugu: "POST /pay కి client-generated UUID పంపండి." },
      { step: 2, title: "Check key before charging", telugu: "Already processed అయితే saved receipt తిరిగి return చేయండి." },
    ],
    codeExample: {
      language: "python",
      code: `# Idempotent payment guard
processed = {}

def charge(key, amount):
    if key in processed:
        return processed[key]
    receipt = f"CHARGED:{amount}"
    processed[key] = receipt
    return receipt

print("1st call:", charge("tx-99", 500))
print("Retry   :", charge("tx-99", 500))`,
      output: "1st call: CHARGED:500\nRetry   : CHARGED:500",
    },
    lineByLine: [
      { line: "5-6", code: "if key in processed: return processed[key]", telugu: "Double-charge ని zero risk తో stop చేస్తోంది!" },
    ],
    commonMistakes: [
      {
        title: "Retrying non-idempotent POST requests blindly",
        wrongCode: "# retry_on_timeout(charge_card) without idempotency key",
        rightCode: "# Always pair retries with unique idempotency keys & jitter",
        teluguWhy: "Timeout అయినా server ఇప్పటికే charge చేసి ఉండొచ్చు!",
      },
    ],
    memoryNotes: {
      oneLineTelugu: "Partition forces CP or AP. Idempotency key prevents double charges.",
      keyPoints: ["CP: banking/inventory", "AP: social feeds/analytics", "Exponential backoff + jitter stops retry storms"],
      memoryTrick: "Same key twice = One effect!",
    },
    quickRevision: ["CAP Theorem", "Idempotency Keys", "Exponential backoff + jitter"],
    codingChallenge: {
      title: "Detect Duplicate Event",
      instructions: "Given `seen = ['ev1', 'ev2']`, print `Skip` if `'ev1'` is in `seen`.",
      teluguHint: "Check `if 'ev1' in seen:`.",
      starterCode: `seen = ["ev1", "ev2"]\nif "ev1" in seen:\n    print("Skip")\n`,
      solutionCode: `seen = ["ev1", "ev2"]\nif "ev1" in seen:\n    print("Skip")`,
      expectedOutput: "Skip",
    },
    interviewQuestions: [
      {
        question: "Why add random jitter to exponential backoff?",
        englishAnswer: "Without jitter, thousands of failing clients retry at the exact same synchronized intervals (thundering herd), knocking the recovering service back down.",
        teluguTip: "Thundering herd problem అని name చేస్తే interview score skyrocket అవుతుంది!",
      },
    ],
    practicalApplication: {
      title: "Payments, Webhooks & Distributed Jobs",
      telugu: "Stripe, Razorpay, AWS SQS, Kafka consumers — అన్నీ idempotency పైనే rely అవుతాయి.",
      examples: ["UPI / Stripe payments", "At-least-once queue consumers", "Webhook retries"],
    },
    quizQuestionIds: ["q-dp-1"],
    hasAudioScript: true,
    isPublished: true,
  },
  {
    id: "l-de-1",
    worldSlug: "data-engineering",
    moduleTitle: "Module 1: Pipelines That Don't Break",
    order: 1,
    title: "ETL vs ELT, Idempotent Pipelines & Columnar Storage",
    slug: "data-engineering-etl-elt-parquet",
    level: "Advanced",
    durationMinutes: 11,
    xpReward: 95,
    objectives: [
      "Contrast traditional ETL vs modern cloud ELT.",
      "Design backfill-safe, idempotent daily pipelines.",
      "Explain why Parquet (columnar) crushes CSV for analytics.",
    ],
    teluguExplanationParagraphs: [
      "**ETL** (Extract → Transform → Load): old-school approach — warehouse లోకి వేసే ముందే transform చేస్తారు. **ELT** (Extract → Load → Transform): modern cloud approach — raw data ని BigQuery/Snowflake/Iceberg లో load చేసి SQL/dbt తో transform చేస్తారు!",
      "Analytics కోసం **CSV** వాడితే ఒక్క `SUM(price)` కోసం entire row read చేయాలి. **Parquet (Columnar)** వాడితే `price` column మాత్రమే read చేసి **10x faster & 80% cheaper** అవుతుంది!",
      "Golden rule: **Idempotent Pipelines** — ఒక daily job fail అయ్యి మళ్ళీ run చేస్తే duplicate rows రాకూడదు (`MERGE` / partition overwrite వాడండి).",
    ],
    englishDefinition:
      "ELT loads raw data into scalable cloud storage/warehouses before transforming it in place. Columnar formats like Parquet store values by column to enable compression, predicate pushdown, and dramatically faster analytical queries.",
    realLifeAnalogy: {
      title: "Checking One Column of Marks",
      teluguStory:
        "100 students CSV rows లో Maths marks sum చేయాలంటే అన్ని names/addresses కూడా చదవాలి. **Parquet** లో Maths marks అన్నీ separate register లో ఉంటాయి — instant read!",
      mapping: [
        { realWorld: "Read full row just for 1 field", programming: "CSV / Row-based" },
        { realWorld: "Read only target column", programming: "Parquet (Columnar)" },
        { realWorld: "Safe re-run after failure", programming: "Partition Overwrite (Idempotent)" },
      ],
    },
    diagramType: "rag-flow",
    stepByStep: [
      { step: 1, title: "Land raw immutable data", telugu: "Raw layer ఎప్పుడూ backup లా keep చేయండి." },
      { step: 2, title: "Store analytics in Parquet", telugu: "Compression + fast column scans." },
      { step: 3, title: "Make runs backfill-safe", telugu: "Date partition overwrite వాడితే duplicates zero!" },
    ],
    codeExample: {
      language: "python",
      code: `# Columnar aggregation pattern (summing only needed field)
amounts = [199, 499, 299]
total = sum(amounts)
print("Daily revenue:", total)`,
      output: "Daily revenue: 997",
    },
    lineByLine: [
      { line: "2-3", code: "amounts = [199, 499, 299]", telugu: "Columnar scan కేవలం అవసరమైన column మాత్రమే touch చేస్తుంది." },
    ],
    commonMistakes: [
      {
        title: "Using append-only inserts for retryable batch jobs",
        wrongCode: "# INSERT INTO daily_sales ... (duplicates on retry!)",
        rightCode: "# Use MERGE/UPSERT or overwrite partition by date",
        teluguWhy: "Retry చేసినప్పుడల్లా revenue double అవుతుంది — executives panic అవుతారు!",
      },
    ],
    memoryNotes: {
      oneLineTelugu: "ELT = Load raw then transform. Parquet = Columnar speed. Always backfill-safe!",
      keyPoints: ["Parquet compresses & skips unused columns", "Partition by event_date", "Idempotent writes prevent duplicates"],
      memoryTrick: "Row DB for OLTP apps, Columnar Parquet for OLAP analytics!",
    },
    quickRevision: ["ETL vs ELT", "CSV vs Parquet", "Partition overwrite idempotency"],
    codingChallenge: {
      title: "Sum Partition Revenue",
      instructions: "Print the sum of `sales = [100, 250, 150]`.",
      teluguHint: "`print(sum(sales))`",
      starterCode: `sales = [100, 250, 150]\nprint(sum(sales))\n`,
      solutionCode: `sales = [100, 250, 150]\nprint(sum(sales))`,
      expectedOutput: "500",
    },
    interviewQuestions: [
      {
        question: "Why is Parquet preferred over CSV/JSON in data lakes and RAG analytics pipelines?",
        englishAnswer: "Parquet is a binary columnar format with strong compression, embedded schema/types, and predicate pushdown—queries read only needed columns and bytes, cutting I/O cost and latency drastically.",
        teluguTip: "Schema enforcement + compression + column pruning అని 3 reasons చెప్పండి.",
      },
    ],
    practicalApplication: {
      title: "Modern Data Stack & AI Training Data",
      telugu: "Hugging Face datasets, Snowflake, BigQuery, Iceberg — అన్నీ Parquet మీదే run అవుతాయి.",
      examples: ["Hugging Face LLM datasets", "dbt / BigQuery analytics", "Kafka → Iceberg streaming"],
    },
    quizQuestionIds: ["q-sql-1"],
    hasAudioScript: true,
    isPublished: true,
  },
];
