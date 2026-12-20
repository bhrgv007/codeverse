import type { Lesson } from "@/types/codeverse";

export const AI_ENG_LESSONS: Lesson[] = [
  {
    id: "l-aie-1",
    worldSlug: "ai-ml",
    moduleTitle: "Module 4: Practical ML Engineering",
    order: 4,
    title: "Debugging Neural Networks (When Nothing Crashes)",
    slug: "debugging-neural-networks",
    level: "Intermediate",
    durationMinutes: 5,
    xpReward: 75,
    objectives: [
      "Spot the hardest ML bugs where code compiles and runs, yet predictions are wrong.",
      "Use the Overfit-1-Batch sanity check before long training runs.",
      "Diagnose flat loss, NaN gradients, and silent train/test leakage.",
    ],
    teluguExplanationParagraphs: [
      "Normal code లో bug వస్తే crash అవుతుంది. కానీ neural networks లో **code compile అవుతుంది, crash అవ్వదు, ఒక number print చేస్తుంది — కానీ ఆ number wrong**!",
      "దీన్ని catch చేయడానికి senior ML engineers ముందు **1 small batch (4–8 rows) పై overfit** చేసి చూస్తారు. Model ఒక్క చిన్న batch కూడా memorize చేయలేకపోతే, 10 గంటల training complete waste!",
      "Loss **flat** గా ఉంటే learning rate చాలా తక్కువ లేదా labels shuffled. Loss **NaN** అయితే learning rate చాలా ఎక్కువ లేదా input normalize కాలేదు.",
    ],
    englishDefinition:
      "Neural network debugging targets silent failure modes where training runs without exceptions yet fails to learn. Standard checks include overfitting a single small batch, verifying input normalization and loss scale, checking gradient norms, and auditing for train/test data leakage.",
    realLifeAnalogy: {
      title: "Chef Tasting One Spoon First",
      teluguStory:
        "1000 మందికి biryani వండే ముందు chef ఒక్క spoon taste చేస్తాడు! ఆ ఒక్క spoon లోనే ఉప్పు సరిగ్గా లేకపోతే, మొత్తం పెద్ద pot cook చేసినా waste అవుతుంది.",
      mapping: [
        { realWorld: "Tasting 1 spoon before serving 1000", programming: "Overfit 1 tiny batch first" },
        { realWorld: "Bland taste", programming: "Flat loss / lr too small / bad labels" },
        { realWorld: "Burnt pot", programming: "NaN loss / exploding gradients" },
      ],
    },
    diagramType: "neural-net",
    stepByStep: [
      { step: 1, title: "Check Input Scale", telugu: "Inputs `0..1` లేదా normalized mean=0 range లో ఉన్నాయో verify చేయండి." },
      { step: 2, title: "Overfit 1 Tiny Batch", telugu: "కేవలం 4 samples మీద train చేసి loss ~0 దగ్గరికి వస్తుందో test చేయండి." },
      { step: 3, title: "Watch Loss Curve", telugu: "Flat = lr/labels bug; NaN = lr too high / div-by-zero." },
      { step: 4, title: "Audit Leakage", telugu: "Test data accidental గా train లోకి వచ్చిందో check చేయండి (fake 99% score!)." },
    ],
    codeExample: {
      language: "python",
      code: `# Quick neural-net loss health diagnostic
losses = [2.30, 2.29, 2.30, 2.29]

if any(l != l for l in losses):
    print("BUG: NaN loss -> lower learning rate")
elif max(losses) - min(losses) < 0.05:
    print("BUG: Flat loss -> check labels / lr / grads")
else:
    print("OK: Loss is decreasing")`,
      output: "BUG: Flat loss -> check labels / lr / grads",
    },
    lineByLine: [
      { line: "4-5", code: "if any(l != l for l in losses):", telugu: "Python లో `NaN != NaN` ఎప్పుడూ True — crash లేకుండానే NaN loss detect చేయొచ్చు!" },
      { line: "6-7", code: "elif max(losses) - min(losses) < 0.05:", telugu: "Loss కదలకపోతే model ఏమీ నేర్చుకోవడం లేదని instant warning." },
    ],
    commonMistakes: [
      {
        title: "Launching a 10-hour run without a 1-batch check",
        wrongCode: "# Immediately training on 100,000 rows overnight",
        rightCode: "# First verify loss drops near 0 on 4 rows in 10 seconds",
        teluguWhy: "చిన్న bug ని 10 seconds లో catch చేయడానికి బదులు whole night GPU bill waste అవుతుంది.",
      },
    ],
    memoryNotes: {
      oneLineTelugu: "No crash != working ML! Always overfit 1 tiny batch first.",
      keyPoints: ["NaN = lr too high / unnormalized inputs", "Flat loss = bad labels / dead grads", "Fake 99% val = data leakage"],
      memoryTrick: "1 Spoon → Watch Curve → Check Leak.",
    },
    quickRevision: [
      "Always overfit one tiny batch before scaling training.",
      "Flat loss signals dead gradients, low LR, or misaligned labels.",
      "NaN loss points to high LR, unnormalized data, or unstable log/div.",
    ],
    codingChallenge: {
      title: "Detect NaN Loss",
      instructions: "Given losses = [1.2, 0.8, float('nan')], print 'NaN detected' if any value is NaN.",
      teluguHint: "l != l check use చేయండి.",
      starterCode: `losses = [1.2, 0.8, float("nan")]\n# Check for NaN\n`,
      solutionCode: `losses = [1.2, 0.8, float("nan")]\nif any(l != l for l in losses):\n    print("NaN detected")`,
      expectedOutput: "NaN detected",
    },
    interviewQuestions: [
      {
        question: "Your neural network compiles and runs with zero errors, but loss stays flat. What do you check first?",
        englishAnswer: "Try overfitting a single tiny batch first, verify label alignment and input normalization, inspect gradient norms for vanishing/zero grads, and sweep the learning rate.",
        teluguTip: "Overfit 1 batch + label alignment + learning rate — ఈ 3 ముందుగా చెప్పండి.",
      },
    ],
    practicalApplication: {
      title: "Production ML Debugging",
      telugu: "Computer Vision, Speech Recognition & Fine-tuning LLM runs అన్నీ ఈ exact sanity checks తోనే start అవుతాయి.",
      examples: ["PyTorch lightning sanity checks", "Hugging Face fine-tune warmup", "Automated training loss alerts"],
    },
    quizQuestionIds: ["q-aie-1"],
    hasAudioScript: true,
    isPublished: true,
  },
  {
    id: "l-aie-2",
    worldSlug: "agentic-adk",
    moduleTitle: "Module 3: Production Agent Safety",
    order: 3,
    title: "Agent Safety: Propose-Then-Commit (HITL)",
    slug: "agent-propose-then-commit",
    level: "Advanced",
    durationMinutes: 5,
    xpReward: 80,
    objectives: [
      "Understand why 'just approve in chat' fails for high-risk AI agent actions.",
      "Design the Propose-Then-Commit pattern with auditable pending actions.",
      "Keep read-only tools autonomous while gating destructive writes.",
    ],
    teluguExplanationParagraphs: [
      "AI agent కి `send_email()`, `refund_money()`, లేదా `delete_db()` tools ఇస్తే ఒక small hallucination తో huge damage జరుగుతుంది!",
      "Production safety pattern పేరు **Propose-Then-Commit**: Agent నేరుగా action execute చేయదు — ముందు ఒక **Proposal JSON** (exact amount, recipient, reason) save చేస్తుంది.",
      "User / Manager ఆ exact diff చూసి confirm చేసిన తర్వాతే backend **Commit** చేస్తుంది (audit log + idempotency key తో!).",
    ],
    englishDefinition:
      "Propose-Then-Commit is a human-in-the-loop agent safety pattern where mutating tool calls are persisted as structured, inspectable proposals rather than executed directly. Only after explicit approval is the exact proposal committed with auditability and idempotency.",
    realLifeAnalogy: {
      title: "Bank Cheque Draft vs Instant Cash Transfer",
      teluguStory:
        "Accountant cheque fill చేసి మీ desk మీద పెడతాడు (**Propose**). మీరు amount & name check చేసి sign చేస్తేనే (**Approve**) bank డబ్బులు send చేస్తుంది (**Commit**)!",
      mapping: [
        { realWorld: "Filled cheque waiting on desk", programming: "Pending Proposal JSON record" },
        { realWorld: "Checking payee & signing", programming: "Human approval step" },
        { realWorld: "Bank clearing transfer once", programming: "Idempotent Commit + Audit log" },
      ],
    },
    diagramType: "adk-agent",
    stepByStep: [
      { step: 1, title: "Read Tools Run Free", telugu: "Order lookup / search లాంటి safe read-only calls auto run అవుతాయి." },
      { step: 2, title: "Agent Proposes Action", telugu: "Refund / delete లాంటి writes ని `pending_actions` table లో draft గా save చేస్తుంది." },
      { step: 3, title: "Human Reviews Diff", telugu: "Exact amount, target & reason UI లో చూపించి approval తీసుకుంటుంది." },
      { step: 4, title: "Atomic Commit + Log", telugu: "Approve అయితేనే once execute చేసి immutable audit log లో record చేస్తుంది." },
    ],
    codeExample: {
      language: "python",
      code: `# Propose-Then-Commit safe agent tool
pending = []

def propose_refund(order_id, amount):
    draft = {"order_id": order_id, "amount": amount, "status": "PENDING"}
    pending.append(draft)
    return f"Proposed Rs {amount} refund for #{order_id} (awaiting approval)"

def commit_refund(draft, approved):
    if not approved:
        draft["status"] = "REJECTED"
        return "Blocked safely"
    draft["status"] = "COMMITTED"
    return f"Refund Rs {draft['amount']} executed ONCE"

print(propose_refund(42, 1200))
print(commit_refund(pending[0], approved=True))`,
      output: "Proposed Rs 1200 refund for #42 (awaiting approval)\nRefund Rs 1200 executed ONCE",
    },
    lineByLine: [
      { line: "4-7", code: "def propose_refund(...): draft = {..., 'status': 'PENDING'}", telugu: "Mutation వెంటనే చేయకుండా inspectable draft record create చేస్తున్నాం." },
      { line: "9-14", code: "if not approved: return 'Blocked safely'", telugu: "Human approval లేకపోతే side-effect అస్సలు జరగదు." },
    ],
    commonMistakes: [
      {
        title: "Letting LLM directly run destructive writes",
        wrongCode: "if llm_says_refund: bank.transfer(amount)",
        rightCode: "# Persist proposal -> human review -> idempotent commit",
        teluguWhy: "Prompt injection లేదా misunderstanding వల్ల unintended refunds/deletes జరుగుతాయి.",
      },
    ],
    memoryNotes: {
      oneLineTelugu: "Reads = auto, Writes = Propose draft → Human approve → Commit once.",
      keyPoints: ["Persist proposals as inspectable JSON", "Never trust raw LLM output for money/deletes", "Always log committed actions"],
      memoryTrick: "Draft → Sign → Clear (Bank Cheque rule).",
    },
    quickRevision: [
      "Keep read-only agent tools autonomous and fast.",
      "Persist mutating actions as structured proposals first.",
      "Commit only after explicit human approval with audit logs.",
    ],
    codingChallenge: {
      title: "Block Unapproved Action",
      instructions: "Given approved = False, print 'BLOCKED'; otherwise print 'COMMITTED'.",
      teluguHint: "Simple if/else on approved.",
      starterCode: `approved = False\n# Print BLOCKED or COMMITTED\n`,
      solutionCode: `approved = False\nprint("COMMITTED" if approved else "BLOCKED")`,
      expectedOutput: "BLOCKED",
    },
    interviewQuestions: [
      {
        question: "How do you safely allow an AI agent to perform mutating actions like refunds or database edits?",
        englishAnswer: "Use propose-then-commit: persist the structured action payload as pending, show the exact diff to an authorized human, and execute idempotently only after approval while writing an audit log.",
        teluguTip: "Propose-Then-Commit + Idempotency + Audit Log — instant senior signal!",
      },
    ],
    practicalApplication: {
      title: "Safe Coding & Ops Agents",
      telugu: "PR merge approval, production deploy gates, మరియు fintech support bots అన్నీ ఈ pattern నే వాడతాయి.",
      examples: ["Coding agent approval cards", "Fintech refund queues", "Infra change review gates"],
    },
    quizQuestionIds: ["q-aie-2"],
    hasAudioScript: true,
    isPublished: true,
  },
  {
    id: "l-aie-3",
    worldSlug: "genai",
    moduleTitle: "Module 2: Serving & Inference",
    order: 2,
    title: "vLLM, Edge Inference & Memory Bandwidth",
    slug: "vllm-edge-inference-bandwidth",
    level: "Advanced",
    durationMinutes: 5,
    xpReward: 80,
    objectives: [
      "Understand why LLM token decoding is memory-bandwidth bound, not just compute bound.",
      "Compare mobile DRAM (~50–90 GB/s) vs datacenter HBM3 (~2–3 TB/s).",
      "See how quantization & vLLM PagedAttention speed up serving.",
    ],
    teluguExplanationParagraphs: [
      "LLM ప్రతి single word (token) generate చేసేటప్పుడు billions of model weights ని memory నుండి GPU chip కి మళ్ళీ మళ్ళీ read చేయాల్సి వస్తుంది!",
      "అందుకే LLM speed ని GPU flops కంటే **Memory Bandwidth** decide చేస్తుంది. Phone DRAM = **~50–90 GB/s**; Datacenter HBM3 = **~2–3 TB/s** (30–50x faster!).",
      "**Quantization (4-bit / 8-bit)** వల్ల weights size తగ్గి bandwidth save అవుతుంది. Server side లో **vLLM (PagedAttention)** KV cache memory waste తగ్గించి 10x ఎక్కువ concurrent users ని serve చేస్తుంది!",
    ],
    englishDefinition:
      "Autoregressive LLM decoding is memory-bandwidth bound because each generated token streams model weights from memory. Quantization shrinks bytes read per token (key for edge devices), while vLLM uses PagedAttention and continuous batching to maximize datacenter throughput.",
    realLifeAnalogy: {
      title: "Narrow Door vs Stadium Exit",
      teluguStory:
        "10,000 people బయటికి రావడానికి running speed (CPU/GPU) ఎంత ఉన్నా, door చిన్నదైతే (**memory bandwidth**) slow అవుతుంది! Quantization అంటే baggage తగ్గించడం; HBM3 అంటే huge stadium gate!",
      mapping: [
        { realWorld: "Exit door width", programming: "Memory bandwidth (GB/s)" },
        { realWorld: "Packing smaller bags", programming: "4-bit / 8-bit Quantization" },
        { realWorld: "Smart bus boarding", programming: "vLLM continuous batching" },
      ],
    },
    diagramType: "system-design",
    stepByStep: [
      { step: 1, title: "Read Weights per Token", telugu: "ప్రతి next word కోసం model parameters ని memory నుండి read చేయాలి." },
      { step: 2, title: "Quantize to Fit RAM", telugu: "FP16 (16-bit) -> INT4 (4-bit) చేస్తే size ~4x తగ్గి laptop/phone లో run అవుతుంది." },
      { step: 3, title: "Reuse KV Cache", telugu: "Old prompt tokens attention తిరిగి compute చేయకుండా KV cache లో keep చేస్తారు." },
      { step: 4, title: "Batch with vLLM", telugu: "Multiple users requests ని continuous batching తో GPU idle కాకుండా serve చేస్తారు." },
    ],
    codeExample: {
      language: "python",
      code: `# Rough memory estimate for a 7B model
params_b = 7
fp16_gb = params_b * 2      # ~2 bytes per param
int4_gb = params_b * 0.5    # ~0.5 bytes per param

print(f"FP16 size: ~{fp16_gb} GB")
print(f"INT4 size: ~{int4_gb} GB (4x smaller!)")`,
      output: "FP16 size: ~14 GB\nINT4 size: ~3.5 GB (4x smaller!)",
    },
    lineByLine: [
      { line: "3-4", code: "fp16_gb = params_b * 2 / int4_gb = params_b * 0.5", telugu: "Easy mental math: 7B FP16 ≈ 14 GB, 4-bit quant ≈ 3.5 GB!" },
    ],
    commonMistakes: [
      {
        title: "Estimating only model weights and ignoring KV cache",
        wrongCode: "# Thinking a 14GB model fits inside 14GB VRAM with long context",
        rightCode: "# Always reserve extra VRAM for KV cache + runtime overhead",
        teluguWhy: "Long chat context + multiple users ఉంటే KV cache కూడా GBs తింటుంది!",
      },
    ],
    memoryNotes: {
      oneLineTelugu: "LLM decode = memory-bandwidth bound. Shrink with 4-bit; scale with vLLM.",
      keyPoints: ["7B FP16 ≈ 14 GB, INT4 ≈ 3.5 GB", "HBM3 is ~30–50x faster than mobile DRAM", "Always budget extra VRAM for KV cache"],
      memoryTrick: "Small weights (INT4) + Smart cache (KV) + Batch (vLLM).",
    },
    quickRevision: [
      "LLM token decoding is primarily memory-bandwidth bound.",
      "4-bit quantization cuts weight size ~4x for local/edge inference.",
      "vLLM uses PagedAttention & continuous batching for high throughput.",
    ],
    codingChallenge: {
      title: "Estimate 4-bit Model Size",
      instructions: "Calculate approximate INT4 GB size for an 8B parameter model (params * 0.5).",
      teluguHint: "print(8 * 0.5) print చేయండి.",
      starterCode: `params_b = 8\n# Print approximate INT4 size in GB\n`,
      solutionCode: `params_b = 8\nprint(params_b * 0.5)`,
      expectedOutput: "4.0",
    },
    interviewQuestions: [
      {
        question: "Why does LLM decode latency scale strongly with memory bandwidth rather than raw FLOPS?",
        englishAnswer: "During autoregressive decoding (batch size 1), every generated token reads all model weights from memory once for relatively few arithmetic ops, making bandwidth the dominant bottleneck.",
        teluguTip: "Bytes read per token vs FLOPS — memory-bound decode అని crisp గా చెప్పండి!",
      },
    ],
    practicalApplication: {
      title: "Self-Hosted & Local AI",
      telugu: "Ollama (laptop), llama.cpp (phone), మరియు vLLM / SGLang (production GPU servers).",
      examples: ["Ollama local Llama/Qwen", "vLLM OpenAI-compatible serving", "Edge quantization on phones"],
    },
    quizQuestionIds: ["q-aie-3"],
    hasAudioScript: true,
    isPublished: true,
  },
  {
    id: "l-sec-1",
    worldSlug: "web-backend",
    moduleTitle: "Module 2: Application Security",
    order: 2,
    title: "OWASP Top 3: SQL Injection, XSS & Broken Auth",
    slug: "owasp-top-3-essentials",
    level: "Intermediate",
    durationMinutes: 5,
    xpReward: 75,
    objectives: [
      "Stop SQL Injection using parameterized queries every single time.",
      "Prevent XSS by escaping untrusted user input before rendering HTML.",
      "Enforce server-side auth & ownership checks instead of trusting the frontend.",
    ],
    teluguExplanationParagraphs: [
      "చాలా real-world breaches fancy zero-day hacks వల్ల కాదు — **SQL Injection, XSS, మరియు Broken Auth** లాంటి basic mistakes వల్లే జరుగుతాయి!",
      "**SQL Injection:** String concatenation (`'SELECT ... ' + user`) వాడితే attacker `OR 1=1` inject చేసి మొత్తం database చదివేస్తాడు. Always use **parameterized queries (`$1` / `?`)**!",
      "**Broken Auth:** Button ని frontend లో hide చేయడం security కాదు — ప్రతి API endpoint server లో user session + row ownership verify చేయాలి (like Postgres RLS).",
    ],
    englishDefinition:
      "Prevent the most common web vulnerabilities by using parameterized SQL queries against injection, escaping/sanitizing untrusted markup against XSS, and enforcing strict server-side authentication and row-level authorization on every API request.",
    realLifeAnalogy: {
      title: "Bank Teller vs Lobby Sign",
      teluguStory:
        "Bank vault మీద 'Staff Only' board పెట్టడం frontend hiding లాంటిది. Real security అంటే ప్రతి door దగ్గర ID card & fingerprint verify చేసే server-side guard!",
      mapping: [
        { realWorld: "Paper 'Staff Only' sign", programming: "Frontend-only hidden button (unsafe!)" },
        { realWorld: "ID badge check at every door", programming: "Server-side auth + RLS check" },
        { realWorld: "Sealed envelope vs mixed note", programming: "Parameterized query vs string concat" },
      ],
    },
    diagramType: "if-else",
    stepByStep: [
      { step: 1, title: "Validate Input", telugu: "Zod / Pydantic schema తో request type & length strict గా check చేయండి." },
      { step: 2, title: "Parameterize SQL", telugu: "User input ని SQL string లో ఎప్పుడూ glue చేయకుండా placeholders (`?` / `$1`) వాడండి." },
      { step: 3, title: "Escape Output", telugu: "Raw HTML render (`dangerouslySetInnerHTML`) avoid చేసి auto-escaping rely చేయండి." },
      { step: 4, title: "Verify Ownership", telugu: "Database query లోనే `WHERE user_id = current_user` (RLS) enforce చేయండి." },
    ],
    codeExample: {
      language: "python",
      code: `# Safe parameterized pattern (conceptual)
def safe_query(email):
    sql = "SELECT id, name FROM users WHERE email = ?"
    params = (email,)
    return sql, params

print(safe_query("ravi@example.com"))`,
      output: "('SELECT id, name FROM users WHERE email = ?', ('ravi@example.com',))",
    },
    lineByLine: [
      { line: "3-4", code: "sql = '... WHERE email = ?' / params = (email,)", telugu: "Database engine SQL code & user data ని separate గా treat చేస్తుంది — injection impossible!" },
    ],
    commonMistakes: [
      {
        title: "Using f-strings for SQL queries",
        wrongCode: "f\"SELECT * FROM users WHERE email = '{email}'\"",
        rightCode: "cursor.execute('SELECT * FROM users WHERE email = ?', (email,))",
        teluguWhy: "f-string లో hacker quotes close చేసి harmful SQL run చేయగలడు.",
      },
    ],
    memoryNotes: {
      oneLineTelugu: "Never glue user input into SQL or HTML, and never trust frontend-only auth.",
      keyPoints: ["Parameterized SQL stops SQLi", "Auto-escaping stops XSS", "Server-side auth + RLS stops Broken Auth"],
      memoryTrick: "Validate → Parameterize → Escape → Verify.",
    },
    quickRevision: [
      "Parameterized queries separate SQL code from untrusted user input.",
      "Escaping untrusted HTML prevents Cross-Site Scripting (XSS).",
      "Authorization must always be enforced server-side (e.g., Postgres RLS).",
    ],
    codingChallenge: {
      title: "Spot Safe vs Unsafe SQL",
      instructions: "Print 'SAFE' if '?' is in query else 'UNSAFE'.",
      teluguHint: "Check if '?' in query.",
      starterCode: `query = "SELECT * FROM users WHERE id = ?"\n# Print SAFE or UNSAFE\n`,
      solutionCode: `query = "SELECT * FROM users WHERE id = ?"\nprint("SAFE" if "?" in query else "UNSAFE")`,
      expectedOutput: "SAFE",
    },
    interviewQuestions: [
      {
        question: "Why do parameterized queries prevent SQL Injection?",
        englishAnswer: "The database parses the SQL statement structure first and binds user values strictly as typed data parameters, so injected quotes or SQL keywords can never alter query logic.",
        teluguTip: "Code vs Data separation — ఈ single phrase తో crystal clear గా explain చేయండి.",
      },
    ],
    practicalApplication: {
      title: "Every Production Backend",
      telugu: "Fintech, SaaS, Supabase RLS & REST APIs అన్నీ ఈ 3 golden security rules మీద run అవుతాయి.",
      examples: ["Supabase Row Level Security", "FastAPI + Pydantic validation", "OWASP API Security checks"],
    },
    quizQuestionIds: ["q-sec-1"],
    hasAudioScript: true,
    isPublished: true,
  },
  {
    id: "l-de-elt-1",
    worldSlug: "data-engineering",
    moduleTitle: "Module 2: Modern Pipelines",
    order: 2,
    title: "Data Pipelines: ETL vs ELT & Streaming with Kafka",
    slug: "etl-vs-elt-and-kafka",
    level: "Intermediate",
    durationMinutes: 5,
    xpReward: 75,
    objectives: [
      "Differentiate ETL (transform before load) vs ELT (load raw, transform in warehouse).",
      "Understand when to pick batch pipelines vs streaming Kafka topics.",
      "Design idempotent consumers so replays never duplicate analytics rows.",
    ],
    teluguExplanationParagraphs: [
      "**ETL vs ELT** చాలా simple: **ETL** లో data ని clean చేసి database లో వేస్తారు. Modern cloud warehouses (BigQuery, Snowflake) cheap కాబట్టి **ELT** వాడతారు — ముందు raw data load చేసి, తర్వాత SQL తో transform చేస్తారు!",
      "Nightly sales report కోసం **Batch** చాలు. కానీ fraud alerts, Swiggy live order tracking లాంటి real-time events కి **Kafka Streaming** వాడతారు.",
    ],
    englishDefinition:
      "ETL transforms data before loading into the target store, while modern ELT loads raw data into scalable cloud warehouses first and transforms via SQL (e.g., dbt). Batch handles periodic reporting; streaming logs like Kafka power low-latency event-driven pipelines.",
    realLifeAnalogy: {
      title: "Cooking Before Fridge vs Storing Raw Veggies",
      teluguStory:
        "Vegetables cut చేసి cook చేసి fridge లో పెట్టడం **ETL**. Raw veggies safe గా store చేసి, need బట్టి biryani లేదా curry చేయడం **ELT**!",
      mapping: [
        { realWorld: "Cook first, then store", programming: "ETL (transform before load)" },
        { realWorld: "Store raw, transform anytime", programming: "ELT (cloud warehouse + SQL)" },
        { realWorld: "Conveyor belt moving live orders", programming: "Kafka event streaming topic" },
      ],
    },
    diagramType: "system-design",
    stepByStep: [
      { step: 1, title: "Extract Raw Events", telugu: "APIs, apps, లేదా Postgres CDC నుండి raw events capture చేయండి." },
      { step: 2, title: "Buffer in Kafka / Lake", telugu: "Replayable raw events ని Kafka topic లేదా Parquet data lake లో store చేయండి." },
      { step: 3, title: "Transform with SQL", telugu: "Clean, deduplicate & aggregate steps SQL/dbt/Spark లో run చేయండి." },
      { step: 4, title: "Serve Dashboards & ML", telugu: "Final trusted tables BI dashboards & ML feature stores కి feed చేయండి." },
    ],
    codeExample: {
      language: "python",
      code: `# Mini idempotent ETL/ELT deduplication
raw_events = [{"id": 1, "amt": 200}, {"id": 1, "amt": 200}, {"id": 2, "amt": 500}]
seen, total = set(), 0
for e in raw_events:
    if e["id"] not in seen:
        seen.add(e["id"])
        total += e["amt"]
print("Unique revenue:", total)`,
      output: "Unique revenue: 700",
    },
    lineByLine: [
      { line: "4-7", code: "if e['id'] not in seen: seen.add(e['id'])", telugu: "Kafka at-least-once delivery వల్ల duplicate event వచ్చినా double count జరగదు!" },
    ],
    commonMistakes: [
      {
        title: "Throwing away raw data after ETL",
        wrongCode: "# Deleting source logs right after first transform",
        rightCode: "# Keep immutable raw layer so bugs can be replayed cleanly",
        teluguWhy: "Transform logic లో bug దొరికితే raw data లేకపోతే fix చేయడం impossible!",
      },
    ],
    memoryNotes: {
      oneLineTelugu: "ELT keeps raw safe first; Kafka streams live; dedup keeps numbers honest.",
      keyPoints: ["ELT shines with cheap cloud warehouses", "Batch = nightly; Kafka = real-time", "Always make consumers idempotent"],
      memoryTrick: "Raw → Replay → Dedup.",
    },
    quickRevision: [
      "ELT loads raw data first and transforms in the warehouse with SQL.",
      "Kafka supports durable, replayable event streams for real-time apps.",
      "Idempotent consumers prevent duplicate metrics under retries.",
    ],
    codingChallenge: {
      title: "Deduplicate Event IDs",
      instructions: "Given ids = [1, 2, 2, 3, 3, 3], print the count of unique IDs.",
      teluguHint: "len(set(ids)) print చేయండి.",
      starterCode: `ids = [1, 2, 2, 3, 3, 3]\n# Print unique count\n`,
      solutionCode: `ids = [1, 2, 2, 3, 3, 3]\nprint(len(set(ids)))`,
      expectedOutput: "3",
    },
    interviewQuestions: [
      {
        question: "When would you choose ELT over traditional ETL?",
        englishAnswer: "Choose ELT when landing data in scalable cloud warehouses/lakehouses so raw history is preserved for reprocessing and teams can iterate rapidly on transformations using SQL/dbt.",
        teluguTip: "Raw history preserved + fast SQL iteration = ELT win!",
      },
    ],
    practicalApplication: {
      title: "Analytics & AI Data Backbones",
      telugu: "Swiggy order tracking, Netflix watch logs & RAG document pipelines అన్నీ ELT + streaming patterns వాడతాయి.",
      examples: ["dbt + BigQuery / Snowflake", "Kafka / Redpanda streams", "Airflow scheduled DAGs"],
    },
    quizQuestionIds: ["q-de-elt-1"],
    hasAudioScript: true,
    isPublished: true,
  },
  {
    id: "l-eval-1",
    worldSlug: "agentic-adk",
    moduleTitle: "Module 4: Reliable AI Shipping",
    order: 4,
    title: "How to Evaluate LLMs & Agents (Evals > Vibes)",
    slug: "llm-and-agent-evals",
    level: "Advanced",
    durationMinutes: 5,
    xpReward: 80,
    objectives: [
      "Understand why 'looks good on 2 prompts' breaks in production.",
      "Build a small golden dataset (20–50 cases) with deterministic + rubric checks.",
      "Measure faithfulness, tool accuracy, latency, and cost before shipping prompt edits.",
    ],
    teluguExplanationParagraphs: [
      "Prompt tweak చేసి 2 examples చూసి 'super work అవుతోంది!' అని ship చేయడాన్ని **Vibe-Checking** అంటారు — 90% AI regressions ఇక్కడే పుడతాయి!",
      "Real AI engineers ఒక **Golden Eval Set** (20–50 real questions + expected facts/tools) maintain చేస్తారు.",
      "ప్రతి prompt లేదా model update చేసినప్పుడు automated evals run చేసి **accuracy, grounded citations, latency & cost** drop కాలేదని prove చేశాకే ship చేస్తారు!",
    ],
    englishDefinition:
      "LLM evaluation replaces ad-hoc 'vibe checks' with repeatable test suites built on golden datasets. Combine deterministic assertions (JSON schema, exact tool choice, citations) with rubric-based scoring to catch regressions on every prompt or model change.",
    realLifeAnalogy: {
      title: "Pilot Checklist vs Guessing the Weather",
      teluguStory:
        "Pilot ఒక్కసారి window బయట చూసి takeoff చేయడు — ప్రతి flight కి **20-item checklist** run చేస్తాడు. AI evals కూడా మీ agent యొక్క takeoff checklist!",
      mapping: [
        { realWorld: "Pre-flight safety checklist", programming: "Golden Eval Suite (20–50 cases)" },
        { realWorld: "Fuel & engine gauge check", programming: "Latency, token cost & schema checks" },
        { realWorld: "Preventing mid-air surprises", programming: "Blocking prompt regressions in CI" },
      ],
    },
    diagramType: "adk-agent",
    stepByStep: [
      { step: 1, title: "Collect Real Failures", telugu: "Users అడిగిన tough & real-world questions 20–50 save చేయండి." },
      { step: 2, title: "Deterministic Checks", telugu: "Valid JSON, correct tool called, required keyword/citation present check చేయండి." },
      { step: 3, title: "Score Faithfulness", telugu: "Answer retrieved context నుండే వచ్చిందో hallucinate చేసిందో grade చేయండి." },
      { step: 4, title: "Gate Every Deploy", telugu: "Score drop అయితే new prompt / model change ని merge చేయకుండా block చేయండి." },
    ],
    codeExample: {
      language: "python",
      code: `# Mini deterministic LLM Eval check
golden = [
    ("What is RAM?", "volatile", "RAM is volatile working memory."),
    ("What is SSD?", "persistent", "SSD stores files permanently."),
]
passed = sum(1 for _, must_have, reply in golden if must_have in reply.lower())
print(f"Eval score: {passed}/{len(golden)}")`,
      output: "Eval score: 1/2",
    },
    lineByLine: [
      { line: "6", code: "sum(1 for _, must_have, reply in golden ...)", telugu: "Row 2 లో 'persistent' missing (wrote 'permanently') — instant regression signal!" },
    ],
    commonMistakes: [
      {
        title: "Changing prompts directly in production without evals",
        wrongCode: "# Editing system prompt and hoping older queries still work",
        rightCode: "# Re-run golden eval suite on every prompt/model change",
        teluguWhy: "ఒక question fix చేసే క్రమంలో పాత 5 questions quietly break అవ్వొచ్చు!",
      },
    ],
    memoryNotes: {
      oneLineTelugu: "Evals > Vibes: run a 20-case golden suite before shipping any prompt change.",
      keyPoints: ["Deterministic checks run free & fast", "Track accuracy + latency + cost together", "Every real user bug becomes a new eval row"],
      memoryTrick: "Collect → Check → Gate.",
    },
    quickRevision: [
      "Replace manual vibe-checking with repeatable golden eval sets.",
      "Prefer fast deterministic assertions before LLM-as-a-judge.",
      "Turn every production failure into a permanent eval test case.",
    ],
    codingChallenge: {
      title: "Compute Eval Pass Rate",
      instructions: "Given passed = 18 and total = 20, print 90.0.",
      teluguHint: "print((passed / total) * 100) print చేయండి.",
      starterCode: `passed = 18\ntotal = 20\n# Print pass percentage\n`,
      solutionCode: `passed = 18\ntotal = 20\nprint((passed / total) * 100)`,
      expectedOutput: "90.0",
    },
    interviewQuestions: [
      {
        question: "How do you prevent regressions when updating a system prompt or swapping LLM models?",
        englishAnswer: "Run an automated golden eval suite covering representative and edge-case queries, measuring deterministic constraints (schema, tool calls, citations), faithfulness, latency, and cost before promoting the change.",
        teluguTip: "Golden dataset + deterministic checks + cost/latency gates = strong answer!",
      },
    ],
    practicalApplication: {
      title: "Reliable Production AI",
      telugu: "CodeVerse AI tutor, Google ADK `adk eval`, మరియు enterprise RAG bots అన్నీ evals మీద depend అవుతాయి.",
      examples: ["adk eval automated suites", "CI prompt regression tests", "RAG faithfulness scoring"],
    },
    quizQuestionIds: ["q-eval-1"],
    hasAudioScript: true,
    isPublished: true,
  },
];
