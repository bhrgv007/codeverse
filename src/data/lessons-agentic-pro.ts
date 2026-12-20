import type { Lesson } from "@/types/codeverse";

export const AGENTIC_PRO_LESSONS: Lesson[] = [
  {
    id: "l-pe-1",
    worldSlug: "genai",
    moduleTitle: "Module 3: Prompting & Context Mastery",
    order: 3,
    title: "Prompt Engineering Shortcuts: Role, Few-Shot & JSON",
    slug: "prompt-engineering-shortcuts",
    level: "Beginner",
    durationMinutes: 5,
    xpReward: 75,
    objectives: [
      "Master the 4-part prompt template: Role, Context, Task, Output Format.",
      "Know when to use Zero-Shot, Few-Shot (2–3 examples), and Chain-of-Thought.",
      "Force reliable structured JSON outputs for real software apps.",
    ],
    teluguExplanationParagraphs: [
      "LLM కి vague prompt ఇస్తే generic answer వస్తుంది. **4-part shortcut** వాడితే answer quality వెంటనే 5x jump అవుతుంది: **Role + Context + Examples (Few-Shot) + Exact Format**!",
      "**Few-Shot** అంటే rule వివరించే బదులు 2 చిన్న input→output examples చూపించడం — model ఆ pattern instant గా copy చేస్తుంది.",
      "App లో parse చేయాలంటే ఎప్పుడూ **strict JSON schema** అడగండి & temperature తగ్గించండి (`0.0–0.3`).",
    ],
    englishDefinition:
      "Effective prompt engineering combines explicit role/context framing, concise few-shot examples to anchor output patterns, step-by-step reasoning cues for hard logic, and strict structured output schemas (JSON/Pydantic) for reliable software parsing.",
    realLifeAnalogy: {
      title: "Briefing a Smart Intern",
      teluguStory:
        "Intern కి 'report చేయి' అనకుండా: 'నువ్వు Senior Analyst (Role), ఇది Q3 data (Context), ఇలా 2 bullets రాయ్ (Few-Shot), table లో ఇవ్వు (Format)' అంటే first try లోనే exact result వస్తుంది!",
      mapping: [
        { realWorld: "Clear job role", programming: "System prompt role framing" },
        { realWorld: "Showing 2 sample reports", programming: "Few-shot examples" },
        { realWorld: "Required table template", programming: "JSON / Pydantic schema" },
      ],
    },
    diagramType: "transformer",
    stepByStep: [
      { step: 1, title: "Assign Role & Goal", telugu: "Model కి exact expertise & single clear goal చెప్పండి." },
      { step: 2, title: "Add Context & Limits", telugu: "Audience, max words & 'do not invent facts' rule పెట్టండి." },
      { step: 3, title: "Show 2 Few-Shot Pairs", telugu: "Input → Output examples ఇస్తే tone & structure lock అవుతుంది." },
      { step: 4, title: "Require Structured JSON", telugu: "App లో safe గా parse చేయడానికి exact keys specify చేయండి." },
    ],
    codeExample: {
      language: "python",
      code: `# Reusable 4-part prompt builder
def build_prompt(role, task, examples, schema):
    ex = "\\n".join(f"In: {i} -> Out: {o}" for i, o in examples)
    return f"Role: {role}\\nTask: {task}\\nExamples:\\n{ex}\\nReturn JSON: {schema}"

p = build_prompt(
    "CS Tutor",
    "Classify difficulty",
    [("for loop", "Easy"), ("Dijkstra", "Hard")],
    '{"level": "Easy|Medium|Hard"}'
)
print(p)`,
      output: 'Role: CS Tutor\nTask: Classify difficulty\nExamples:\nIn: for loop -> Out: Easy\nIn: Dijkstra -> Out: Hard\nReturn JSON: {"level": "Easy|Medium|Hard"}',
    },
    lineByLine: [
      { line: "2-4", code: "def build_prompt(role, task, examples, schema):", telugu: "Messy string prompts బదులు reusable function తో consistent prompts build చేస్తాం." },
    ],
    commonMistakes: [
      {
        title: "Asking too many things in one messy paragraph",
        wrongCode: "# 'Explain RAG, write an app, translate, and make a quiz all at once'",
        rightCode: "# Break into small focused steps or explicit numbered output keys",
        teluguWhy: "Prompt focused గా ఉంటే hallucinations తగ్గి JSON validity పెరుగుతుంది.",
      },
    ],
    memoryNotes: {
      oneLineTelugu: "Good Prompt = Role + Context + 2 Examples (Few-Shot) + Exact Format.",
      keyPoints: ["2–3 few-shot examples beat long rules", "Use low temp (0–0.2) for extraction/JSON", "Add explicit fallback: 'Say unknown if missing'"],
      memoryTrick: "R-C-E-F: Role, Context, Examples, Format.",
    },
    quickRevision: [
      "Role + Context + Few-Shot examples + Format anchors LLM output.",
      "Use structured JSON/Pydantic outputs for software integration.",
      "Lower temperature for deterministic extraction and classification.",
    ],
    codingChallenge: {
      title: "Format a Few-Shot Pair",
      instructions: "Given inp='RAM' and out='volatile', print 'In: RAM -> Out: volatile'.",
      teluguHint: "f-string use చేయండి: f'In: {inp} -> Out: {out}'.",
      starterCode: `inp = "RAM"\nout = "volatile"\n# Print formatted few-shot line\n`,
      solutionCode: `inp = "RAM"\nout = "volatile"\nprint(f"In: {inp} -> Out: {out}")`,
      expectedOutput: "In: RAM -> Out: volatile",
    },
    interviewQuestions: [
      {
        question: "When should you use Few-Shot prompting instead of Zero-Shot prompting?",
        englishAnswer: "Use few-shot prompting whenever strict tone, formatting, domain classification labels, or edge-case handling must be demonstrated rather than merely described in prose.",
        teluguTip: "Show > Tell: examples lock down format better than paragraphs of rules!",
      },
    ],
    practicalApplication: {
      title: "Production Prompts Everywhere",
      telugu: "Support ticket routing, resume parsing, SQL generation & CodeVerse quiz generator అన్నీ ఇదే template వాడతాయి.",
      examples: ["JSON extraction pipelines", "Customer support auto-tagging", "AI tutor system prompts"],
    },
    quizQuestionIds: ["q-pe-1"],
    hasAudioScript: true,
    isPublished: true,
  },
  {
    id: "l-ag-1",
    worldSlug: "agentic-adk",
    moduleTitle: "Module 1: Core Agent Architecture",
    order: 1,
    title: "How AI Agents Work: The ReAct Loop & Tool Calling",
    slug: "how-agents-work-tool-calling",
    level: "Intermediate",
    durationMinutes: 5,
    xpReward: 80,
    objectives: [
      "Understand the difference between a plain chatbot and a tool-calling agent.",
      "Trace the ReAct loop: Thought → Tool Call → Observation → Final Answer.",
      "Always set max_steps so an agent never loops forever burning tokens.",
    ],
    teluguExplanationParagraphs: [
      "Plain chatbot కేవలం text reply మాత్రమే ఇస్తుంది. **AI Agent** అంటే LLM + **Tools (APIs, DB, Calculator)** + **Loop**!",
      "Agent **ReAct Loop** లో పనిచేస్తుంది: ముందు think చేస్తుంది → real tool call చేస్తుంది (e.g., `get_weather('Hyd')`) → tool result (Observation) చదువుతుంది → exact final answer ఇస్తుంది!",
      "Golden rule: ప్రతి agent loop కి **`max_steps`** cap పెట్టండి, లేదంటే error loop లో tokens మొత్తం burn అయిపోతాయి!",
    ],
    englishDefinition:
      "An AI agent wraps an LLM in a bounded loop with typed tool definitions. Through the ReAct pattern (Reason → Act via tool call → Observe result), it fetches live facts or executes safe actions before producing a grounded final response.",
    realLifeAnalogy: {
      title: "Chef Using Appliances",
      teluguStory:
        "Chatbot = recipe చెప్పే friend. Agent = kitchen లోపలికి వెళ్ళి oven, blender, timer (Tools) వాడి hot food table మీద పెట్టే chef!",
      mapping: [
        { realWorld: "Chef brain deciding next step", programming: "LLM reasoning step" },
        { realWorld: "Blender / Oven / Timer", programming: "Typed Tool / Function Call" },
        { realWorld: "Checking if cake baked", programming: "Observation fed back to LLM" },
      ],
    },
    diagramType: "adk-agent",
    stepByStep: [
      { step: 1, title: "User Goal Arrives", telugu: "e.g., 'What is 18% GST on ₹2,400?'" },
      { step: 2, title: "LLM Picks Tool", telugu: "Guess చేయకుండా `calc_gst(2400, 18)` JSON call emit చేస్తుంది." },
      { step: 3, title: "Backend Runs Tool", telugu: "Python function exact number `432` return చేస్తుంది." },
      { step: 4, title: "Observe & Answer", telugu: "LLM ఆ exact observation చదివి crisp answer ఇస్తుంది (within max_steps!)." },
    ],
    codeExample: {
      language: "python",
      code: `# Minimal ReAct Tool-Calling Agent
def calc_gst(amount, rate):
    return round(amount * rate / 100, 2)

tools = {"calc_gst": calc_gst}
action = {"tool": "calc_gst", "args": {"amount": 2400, "rate": 18}}

observation = tools[action["tool"]](**action["args"])
print("Observation:", observation)
print("Final Answer: GST is Rs", observation)`,
      output: "Observation: 432.0\nFinal Answer: GST is Rs 432.0",
    },
    lineByLine: [
      { line: "5-8", code: "observation = tools[action['tool']](**action['args'])", telugu: "Real backend executes the LLM's requested function and feeds the exact result back." },
    ],
    commonMistakes: [
      {
        title: "No max_steps guard on agent loops",
        wrongCode: "while not done: llm.step()",
        rightCode: "for step in range(MAX_STEPS): ...",
        teluguWhy: "Tool fail అవుతూ ఉంటే infinite loop అయ్యి massive API bill వస్తుంది.",
      },
    ],
    memoryNotes: {
      oneLineTelugu: "Agent = LLM + Typed Tools + Bounded ReAct Loop (max_steps!).",
      keyPoints: ["LLMs emit JSON tool args; your code executes them", "Always cap max_steps & timeouts", "Prefer narrow typed tools over raw shell"],
      memoryTrick: "Think → Call → Observe → Stop.",
    },
    quickRevision: [
      "Tool calling lets LLMs invoke typed backend functions instead of guessing.",
      "ReAct iterates Reason → Act → Observe until the goal is met.",
      "Always enforce max_steps and schema validation on tool arguments.",
    ],
    codingChallenge: {
      title: "Dispatch a Tool Call",
      instructions: "Call add(10, 15) from tools = {'add': lambda a, b: a + b} and print the result.",
      teluguHint: "print(tools['add'](10, 15)) వాడండి.",
      starterCode: `tools = {"add": lambda a, b: a + b}\n# Call tool and print\n`,
      solutionCode: `tools = {"add": lambda a, b: a + b}\nprint(tools["add"](10, 15))`,
      expectedOutput: "25",
    },
    interviewQuestions: [
      {
        question: "Does the LLM itself execute the Python tool function during tool calling?",
        englishAnswer: "No. The LLM outputs a structured JSON request naming the tool and arguments. Your application runtime validates the arguments, executes the function safely, and sends the observation back to the LLM.",
        teluguTip: "LLM asks, YOUR backend executes — essential security boundary!",
      },
    ],
    practicalApplication: {
      title: "Modern AI Workflows",
      telugu: "Google ADK, coding agents, support bots & database copilots అన్నీ ఇదే ReAct + Tool loop వాడతాయి.",
      examples: ["Google ADK LlmAgent", "Coding agent file/edit tools", "Live API lookup bots"],
    },
    quizQuestionIds: ["q-ag-1"],
    hasAudioScript: true,
    isPublished: true,
  },
  {
    id: "l-tok-1",
    worldSlug: "genai",
    moduleTitle: "Module 4: Cost & Speed Optimization",
    order: 4,
    title: "Token Optimization & Prompt Caching (Save 60–80%)",
    slug: "token-optimization-prompt-caching",
    level: "Intermediate",
    durationMinutes: 5,
    xpReward: 75,
    objectives: [
      "Understand how LLM tokens map to cost and latency.",
      "Use Prompt Caching by putting static instructions BEFORE dynamic user input.",
      "Trim chat history, compress RAG chunks & route easy tasks to smaller models.",
    ],
    teluguExplanationParagraphs: [
      "LLM bills words మీద కాదు — **tokens** (approx 0.75 words/token) మీద charge అవుతాయి. Big context పంపితే **slow + expensive** రెండూ అవుతాయి!",
      "**Top 3 Token Shortcuts:**\n1. **Prefix Prompt Caching:** Static system prompt + docs ని TOP లో ఉంచండి, changing user query ని BOTTOM లో — repeated prefix free/90% cheaper అవుతుంది!\n2. **Sliding Window History:** పాత 50 messages బదులు summary + last 4 messages మాత్రమే పంపండి.\n3. **Model Routing:** Simple tasks కి fast 7B/8B model, tough reasoning కి మాత్రమే big 70B model!",
    ],
    englishDefinition:
      "Token optimization cuts LLM cost and latency via prefix prompt caching (static system/context first, dynamic query last), context pruning/summarization, compact JSON outputs, and tiered model routing based on task complexity.",
    realLifeAnalogy: {
      title: "Photocopying the Whole Book vs Sticky Note",
      teluguStory:
        "ప్రతి question కి 500-page textbook మళ్ళీ Xerox తీసి పంపడం waste! Static pages ని **desk మీద cache** చేసి, కొత్త question ని చిన్న sticky note లో పంపడమే **Prompt Caching**!",
      mapping: [
        { realWorld: "Keeping textbook open on desk", programming: "Cached static system prefix" },
        { realWorld: "Small sticky note question", programming: "Dynamic user query at the end" },
        { realWorld: "Using bicycle for nearby shop", programming: "Small model routing for easy tasks" },
      ],
    },
    diagramType: "big-o",
    stepByStep: [
      { step: 1, title: "Static Prefix First", telugu: "System instructions & shared docs ఎప్పుడూ prompt start లో ఉంచండి." },
      { step: 2, title: "Dynamic Query Last", telugu: "Timestamp, user ID & new question చివరలో పెడితే cache HIT అవుతుంది." },
      { step: 3, title: "Prune & Summarize", telugu: "Old chat history ని concise summary గా compress చేయండి." },
      { step: 4, title: "Route by Complexity", telugu: "Easy classification -> small fast model; complex coding -> big model." },
    ],
    codeExample: {
      language: "python",
      code: `# Estimate savings with prefix prompt caching (90% off cached prefix)
cached_prefix = 2000
dynamic_query = 150
uncached_cost = cached_prefix + dynamic_query
cached_cost = int(cached_prefix * 0.1) + dynamic_query
savings = round((1 - cached_cost / uncached_cost) * 100)
print(f"Uncached: {uncached_cost} | Effective: {cached_cost} | Saved: {savings}%")`,
      output: "Uncached: 2150 | Effective: 350 | Saved: 84%",
    },
    lineByLine: [
      { line: "4-6", code: "cached_cost = int(cached_prefix * 0.1) + dynamic_query", telugu: "Static prefix cache hit అయితే effective token bill 84% వరకు పడిపోతుంది!" },
    ],
    commonMistakes: [
      {
        title: "Putting current timestamp at line 1 of the system prompt",
        wrongCode: 'system = f"Now: {time.time()} You are a tutor..."',
        rightCode: 'system = "You are a tutor..."  # append timestamp at end!',
        teluguWhy: "మొదటి line మారితే **prefix cache 100% miss** అవుతుంది!",
      },
    ],
    memoryNotes: {
      oneLineTelugu: "Static first, dynamic last = huge cache hits; prune history; route small models.",
      keyPoints: ["Never put timestamps at the top of system prompts", "Keep only last N turns + summary", "Cap max_tokens for short tasks"],
      memoryTrick: "Prefix Stable → History Short → Model Small.",
    },
    quickRevision: [
      "Place static instructions and shared docs before dynamic inputs for cache hits.",
      "Summarize old conversation turns instead of resending raw history.",
      "Route simple tasks to smaller, faster open-weight models.",
    ],
    codingChallenge: {
      title: "Calculate Token Savings",
      instructions: "Given before = 1000 and after = 250, print the percentage saved (75).",
      teluguHint: "print(round((1 - after / before) * 100)) వాడండి.",
      starterCode: `before = 1000\nafter = 250\n# Print integer % saved\n`,
      solutionCode: `before = 1000\nafter = 250\nprint(round((1 - after / before) * 100))`,
      expectedOutput: "75",
    },
    interviewQuestions: [
      {
        question: "Why does placing a live timestamp at the start of a system prompt hurt LLM cost and latency?",
        englishAnswer: "Prefix prompt caching hashes from token 0 forward. Any changing token at the start invalidates the entire cached KV prefix for every subsequent token.",
        teluguTip: "Token 0 invalidation = 0% cache hit! Dynamic values always go last.",
      },
    ],
    practicalApplication: {
      title: "Scaling AI Affordably",
      telugu: "High-traffic chatbots, coding agents & batch document extraction అన్నీ caching + routing తో cost తగ్గిస్తాయి.",
      examples: ["vLLM prefix caching", "OpenRouter/Ollama model routing", "Sliding-window chat memory"],
    },
    quizQuestionIds: ["q-tok-1"],
    hasAudioScript: true,
    isPublished: true,
  },
  {
    id: "l-eff-1",
    worldSlug: "ai-ml",
    moduleTitle: "Module 5: Efficient Models",
    order: 5,
    title: "Build Efficient Models: Quantization, LoRA & Distillation",
    slug: "efficient-models-lora-quant-distillation",
    level: "Advanced",
    durationMinutes: 5,
    xpReward: 80,
    objectives: [
      "Know the Big 3 efficiency levers: Quantization, LoRA, and Knowledge Distillation.",
      "Understand why LoRA freezes base weights and trains tiny low-rank adapter matrices.",
      "Choose free open-source Hugging Face + PEFT workflows over full pretraining.",
    ],
    teluguExplanationParagraphs: [
      "Billion-dollar GPU cluster లేకుండానే custom efficient models build చేయడానికి **3 magic tricks** ఉన్నాయి (all free on **Hugging Face**!):",
      "1. **Quantization (INT4/INT8):** Weights precision తగ్గించి model size **4x smaller** చేస్తుంది.\n2. **LoRA Fine-Tuning:** Base model ని freeze చేసి, కేవలం **<1% tiny adapter weights** మాత్రమే train చేస్తుంది (runs on 1 laptop/Colab GPU!).\n3. **Distillation:** Big teacher model (70B) answers తో small student model (3B) ని train చేసి **same quality, 10x speed**!",
    ],
    englishDefinition:
      "Efficient model engineering compresses and adapts foundation models without full retraining: Quantization reduces weight bit-width, LoRA fine-tunes tiny frozen-base low-rank adapters, and Distillation trains a fast student model on outputs from a larger teacher.",
    realLifeAnalogy: {
      title: "Master Chef Teaching an Apprentice",
      teluguStory:
        "పెద్ద restaurant secret recipes (70B teacher) తో fast young cook (3B student) కి training ఇవ్వడం **Distillation**! Existing suit కి చిన్న tailoring patch వేయడం **LoRA**!",
      mapping: [
        { realWorld: "Zipping a giant file", programming: "Quantization (FP16 -> INT4)" },
        { realWorld: "Adding a tailored patch", programming: "LoRA (<1% trainable params)" },
        { realWorld: "Apprentice learning from master", programming: "Knowledge Distillation" },
      ],
    },
    diagramType: "neural-net",
    stepByStep: [
      { step: 1, title: "Start with Open Base", telugu: "Hugging Face నుండి Llama / Qwen / Gemma open-weight model pick చేయండి." },
      { step: 2, title: "Adapt with LoRA", telugu: "PEFT LoRA తో domain dataset పై <1% params మాత్రమే fine-tune చేయండి." },
      { step: 3, title: "Distill if Needed", telugu: "High traffic tasks కోసం big teacher outputs -> small fast student model." },
      { step: 4, title: "Quantize & Serve", telugu: "GGUF / AWQ 4-bit export చేసి Ollama లేదా vLLM లో deploy చేయండి." },
    ],
    codeExample: {
      language: "python",
      code: `# Compare full fine-tune vs LoRA trainable parameters (conceptual)
base_params = 8_000_000_000  # 8B model
lora_params = 40_000_000     # ~0.5% adapter!
pct = round((lora_params / base_params) * 100, 2)
print(f"LoRA trains only {pct}% of weights!")`,
      output: "LoRA trains only 0.5% of weights!",
    },
    lineByLine: [
      { line: "2-4", code: "lora_params / base_params", telugu: "Base model safe గా freeze అవుతుంది — LoRA tiny adapters swap చేసుకుంటే 1 GPU లో 10 custom models run అవుతాయి!" },
    ],
    commonMistakes: [
      {
        title: "Fine-tuning when RAG or prompting already solves it",
        wrongCode: "# Jumping straight into GPU training for static FAQ docs",
        rightCode: "# Ladder: Prompt -> RAG -> LoRA -> Full fine-tune",
        teluguWhy: "Prompt/RAG cheaper & live updatable; LoRA ని style/format/domain behavior కి మాత్రమే వాడండి.",
      },
    ],
    memoryNotes: {
      oneLineTelugu: "Quantize = smaller bytes; LoRA = train <1% patch; Distill = teacher → fast student.",
      keyPoints: ["Climb: Prompt → RAG → LoRA → Distill", "All supported free via Hugging Face PEFT", "Quantize to 4-bit GGUF/AWQ for cheap serving"],
      memoryTrick: "Shrink (Quant) · Patch (LoRA) · Teach (Distill).",
    },
    quickRevision: [
      "Quantization lowers precision (e.g. FP16 to INT4) to shrink memory ~4x.",
      "LoRA freezes base weights and trains tiny low-rank adapter matrices.",
      "Distillation transfers behavior from a large teacher to a small student.",
    ],
    codingChallenge: {
      title: "Calculate Adapter Ratio",
      instructions: "Given base = 1000 and adapter = 5, print '0.5%'.",
      teluguHint: "f'{(adapter / base) * 100}%' use చేయండి.",
      starterCode: `base = 1000\nadapter = 5\n# Print percentage\n`,
      solutionCode: `base = 1000\nadapter = 5\nprint(f"{(adapter / base) * 100}%")`,
      expectedOutput: "0.5%",
    },
    interviewQuestions: [
      {
        question: "Why is LoRA much cheaper and more scalable than full fine-tuning?",
        englishAnswer: "LoRA freezes the base model and trains only low-rank update matrices (~0.1–1% of parameters), slashing optimizer VRAM and letting a single base model serve many hot-swappable task adapters.",
        teluguTip: "Frozen base + tiny swappable adapters = massive VRAM savings!",
      },
    ],
    practicalApplication: {
      title: "Free Hugging Face Ecosystem",
      telugu: "Hugging Face `transformers`, `peft`, `trl` & `llama.cpp` అన్నీ free open-source tools తో laptop/Colab లోనే run అవుతాయి.",
      examples: ["Hugging Face PEFT LoRA", "QLoRA 4-bit training", "GGUF quantization for Ollama"],
    },
    quizQuestionIds: ["q-eff-1"],
    hasAudioScript: true,
    isPublished: true,
  },
  {
    id: "l-sup-1",
    worldSlug: "agentic-adk",
    moduleTitle: "Module 5: Plugins, Skills & Super Agents",
    order: 5,
    title: "Super Agents: Building Plugins, Skills & MCP Servers",
    slug: "super-agents-plugins-skills-mcp",
    level: "Advanced",
    durationMinutes: 5,
    xpReward: 85,
    objectives: [
      "Differentiate Skills (reusable markdown playbooks), MCP Tools (live capabilities), and Plugins (bundles).",
      "Design a minimal skill file (`SKILL.md`) with clear trigger description & steps.",
      "Compose specialist sub-agents into a reliable Super Agent orchestrator.",
    ],
    teluguExplanationParagraphs: [
      "Modern **Super Agent** ని ఒక్క gigantic prompt గా రాయరు! దాన్ని **3 clean modular building blocks** గా split చేస్తారు:",
      "1. **Skill (`SKILL.md`):** On-demand instructions playbook (agent need ఉన్నప్పుడే load చేస్తుంది — saves tokens!).\n2. **MCP Server / Tool:** Live external capability (GitHub, Postgres, Vercel, Search).\n3. **Plugin / Framework:** Skills + MCP tools + sub-agents ని bundle చేసి reuse చేసే package (like Google ADK!).",
    ],
    englishDefinition:
      "Super agents stay reliable and token-efficient by separating on-demand procedural Skills (`SKILL.md`), typed external capabilities (MCP tools), and reusable Plugins/frameworks that compose specialized sub-agents under a coordinator.",
    realLifeAnalogy: {
      title: "Swiss Army Knife + Field Manuals",
      teluguStory:
        "Engineer తన bag లో అన్ని textbooks మోయడు — small **Skill cards** (when needed open), sharp **Tools** (MCP), & a clean **Toolbox** (Plugin) వాడి ఏ job అయినా fast గా పూర్తి చేస్తాడు!",
      mapping: [
        { realWorld: "Short pocket checklist card", programming: "Skill (`SKILL.md`)" },
        { realWorld: "Power drill / screwdriver", programming: "MCP Tool / API" },
        { realWorld: "Complete organized toolbox", programming: "Agent Plugin / Framework" },
      ],
    },
    diagramType: "adk-agent",
    stepByStep: [
      { step: 1, title: "Write Focused SKILL.md", telugu: "Short frontmatter (`name`, `description`) + clear step-by-step instructions." },
      { step: 2, title: "Expose Typed MCP Tools", telugu: "Read/write actions ని strict JSON input schemas తో wrap చేయండి." },
      { step: 3, title: "Load On-Demand", telugu: "All skills upfront paste చేయకుండా relevant task వచ్చినప్పుడే load చేయండి." },
      { step: 4, title: "Orchestrate Sub-Agents", telugu: "Coordinator task split చేసి specialist sub-agents కి delegate చేస్తుంది." },
    ],
    codeExample: {
      language: "python",
      code: `# On-demand Skill Router (saves context tokens!)
skills = {
    "deploy": "Run tests -> build -> trigger Vercel deploy",
    "debug": "Reproduce bug -> inspect logs -> minimal fix",
}
task = "debug"
print("Loaded skill:", skills[task])`,
      output: "Loaded skill: Reproduce bug -> inspect logs -> minimal fix",
    },
    lineByLine: [
      { line: "2-7", code: "skills[task]", telugu: "Task కి match అయ్యే single skill మాత్రమే load అవ్వడం వల్ల context window clean & fast ఉంటుంది!" },
    ],
    commonMistakes: [
      {
        title: "Stuffing 50 pages of instructions into every prompt",
        wrongCode: "# Putting every team rule in one giant system prompt",
        rightCode: "# Split into small triggered SKILL.md modules loaded on demand",
        teluguWhy: "Prompt పెద్దదైతే cost పెరిగి agent middle instructions ని ignore చేస్తుంది ('lost in the middle').",
      },
    ],
    memoryNotes: {
      oneLineTelugu: "Skill = playbook (on-demand), MCP = live tool, Plugin = bundle, Super Agent = coordinator.",
      keyPoints: ["Short YAML frontmatter enables smart triggering", "MCP standardizes tool connections across agents", "Always isolate sub-agent contexts"],
      memoryTrick: "Playbook + Tool + Bundle.",
    },
    quickRevision: [
      "Skills are concise procedural playbooks loaded only when relevant.",
      "MCP standardizes typed tool discovery and invocation across clients.",
      "Plugins bundle skills, tools, rules, and sub-agents into reusable units.",
    ],
    codingChallenge: {
      title: "Match a Skill Trigger",
      instructions: "Given query='fix test error' and trigger='test', print 'LOAD'.",
      teluguHint: "if trigger in query check వాడండి.",
      starterCode: `query = "fix test error"\ntrigger = "test"\n# Print LOAD if matched\n`,
      solutionCode: `query = "fix test error"\ntrigger = "test"\nif trigger in query:\n    print("LOAD")`,
      expectedOutput: "LOAD",
    },
    interviewQuestions: [
      {
        question: "Why use on-demand Skills + MCP instead of one giant monolithic system prompt?",
        englishAnswer: "Modular skills load only relevant instructions to prevent context bloat and instruction drift, while MCP exposes reusable, strictly typed tool contracts across multiple agent frameworks.",
        teluguTip: "Lower token cost + higher instruction accuracy + reusable across tools!",
      },
    ],
    practicalApplication: {
      title: "Extensible Agent Platforms",
      telugu: "Google ADK, MCP servers, IDE extensions & autonomous team workflows అన్నీ ఇదే modular architecture వాడతాయి.",
      examples: ["SKILL.md playbooks", "Model Context Protocol servers", "Multi-agent coordinator graphs"],
    },
    quizQuestionIds: ["q-sup-1"],
    hasAudioScript: true,
    isPublished: true,
  },
  {
    id: "l-vllm-1",
    worldSlug: "genai",
    moduleTitle: "Module 5: Build & Serve Your Own vLLM",
    order: 5,
    title: "Build Your Own vLLM Server with Free Hugging Face Models",
    slug: "build-your-own-vllm-server",
    level: "Advanced",
    durationMinutes: 5,
    xpReward: 85,
    objectives: [
      "Launch an OpenAI-compatible open-weight LLM server using vLLM in 3 commands.",
      "Understand PagedAttention & Continuous Batching conceptually (zero complex math).",
      "Connect your Next.js / Python app cleanly via `OLLAMA_BASE_URL` or vLLM URL.",
    ],
    teluguExplanationParagraphs: [
      "Own server లో **OpenAI-compatible LLM API** run చేయడానికి **vLLM** industry standard (100% open-source, free Hugging Face models!).",
      "**Two secrets that make vLLM crazy fast:**\n1. **PagedAttention:** OS virtual memory లాగా KV cache ని small pages గా store చేసి **waste memory eliminate** చేస్తుంది.\n2. **Continuous Batching:** ఒక request finish కాగానే wait చేయకుండా వెంటనే next user request ని GPU batch లోకి pull చేస్తుంది!",
    ],
    englishDefinition:
      "vLLM is an open-source LLM serving engine that exposes an OpenAI-compatible HTTP API for Hugging Face models. It achieves high throughput via PagedAttention (eliminating KV cache fragmentation) and continuous batching.",
    realLifeAnalogy: {
      title: "Smart Restaurant Table Turnover",
      teluguStory:
        "Old serving = group లో అందరూ తిన్నాకే next group కి table. **vLLM Continuous Batching** = ఒక్క chair ఖాళీ అవ్వగానే waiting list లోని next person కూర్చుంటాడు — GPU ఎప్పుడూ idle కాదు!",
      mapping: [
        { realWorld: "Paging memory blocks without gaps", programming: "PagedAttention KV cache" },
        { realWorld: "Filling empty seats instantly", programming: "Continuous batching" },
        { realWorld: "Standard menu card format", programming: "OpenAI-compatible `/v1/chat/completions`" },
      ],
    },
    diagramType: "system-design",
    stepByStep: [
      { step: 1, title: "Install vLLM (Free)", telugu: "`pip install vllm` on any Linux GPU box (or use Ollama on CPU/laptop)." },
      { step: 2, title: "Serve Hugging Face Model", telugu: "`vllm serve Qwen/Qwen2.5-3B-Instruct --port 8000` run చేయండి." },
      { step: 3, title: "Hit Standard Endpoint", telugu: "`POST /v1/chat/completions` తో CodeVerse / any app direct గా connect అవుతుంది!" },
      { step: 4, title: "Tune Max Context", telugu: "`--max-model-len` cap పెట్టి OOM crashes & huge KV cache bills avoid చేయండి." },
    ],
    codeExample: {
      language: "python",
      code: `# Standard OpenAI-compatible payload for vLLM or Ollama
payload = {
    "model": "Qwen/Qwen2.5-3B-Instruct",
    "messages": [{"role": "user", "content": "Explain RAG in 1 line"}],
    "temperature": 0.2,
    "max_tokens": 80,
}
print("Ready endpoint: /v1/chat/completions | model:", payload["model"])`,
      output: "Ready endpoint: /v1/chat/completions | model: Qwen/Qwen2.5-3B-Instruct",
    },
    lineByLine: [
      { line: "2-7", code: "payload = { 'model': ..., 'messages': [...] }", telugu: "Same exact payload works across **vLLM**, **Ollama**, **SGLang**, and **OpenRouter**!" },
    ],
    commonMistakes: [
      {
        title: "Leaving max-model-len unbounded on small GPUs",
        wrongCode: "# vllm serve model (reserves huge default context -> OOM!)",
        rightCode: "# vllm serve model --max-model-len 4096 --gpu-memory-utilization 0.9",
        teluguWhy: "KV cache memory control చేస్తే 16GB/24GB GPU లో కూడా super smooth గా serve అవుతుంది!",
      },
    ],
    memoryNotes: {
      oneLineTelugu: "vLLM = PagedAttention (no wasted RAM) + Continuous Batching (no idle GPU).",
      keyPoints: ["100% open-source with Hugging Face models", "Drop-in `/v1/chat/completions` API", "Always cap `--max-model-len` to prevent OOM"],
      memoryTrick: "Pages + Instant Seat Fill + Standard API.",
    },
    quickRevision: [
      "PagedAttention manages KV cache in non-contiguous pages like OS virtual memory.",
      "Continuous batching schedules new requests as soon as slots finish.",
      "vLLM serves Hugging Face models behind an OpenAI-compatible API.",
    ],
    codingChallenge: {
      title: "Check Safe Context Cap",
      instructions: "Given ctx = 8192 and limit = 4096, print 'CLAMP' if ctx > limit.",
      teluguHint: "if ctx > limit: print('CLAMP').",
      starterCode: `ctx = 8192\nlimit = 4096\n# Print CLAMP if over limit\n`,
      solutionCode: `ctx = 8192\nlimit = 4096\nif ctx > limit:\n    print("CLAMP")`,
      expectedOutput: "CLAMP",
    },
    interviewQuestions: [
      {
        question: "How does PagedAttention improve LLM serving throughput?",
        englishAnswer: "It stores KV cache tensors in fixed-size non-contiguous memory blocks inspired by OS virtual memory paging, eliminating fragmentation and enabling shared prefixes across requests so larger batches fit on the same GPU.",
        teluguTip: "OS Virtual Memory paging for KV cache — instant high-signal analogy!",
      },
    ],
    practicalApplication: {
      title: "Production Open-Weight Serving",
      telugu: "Self-hosted enterprise copilots, low-cost SaaS backends & local dev servers అన్నీ vLLM / Ollama వాడతాయి.",
      examples: ["vLLM on cloud GPUs", "Hugging Face free open models", "Ollama for local laptops"],
    },
    quizQuestionIds: ["q-vllm-1"],
    hasAudioScript: true,
    isPublished: true,
  },
];
