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
];
