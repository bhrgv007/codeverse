import type { Lesson } from "@/types/codeverse";

export const ADVANCED_LESSONS: Lesson[] = [
  {
    id: "l-py-6",
    worldSlug: "python",
    moduleTitle: "Module 5: Pythonic Code & Safety",
    order: 6,
    title: "List Comprehensions & Exception Handling",
    slug: "python-comprehensions-exceptions",
    level: "Intermediate",
    durationMinutes: 10,
    xpReward: 75,
    objectives: [
      "Write concise, readable list comprehensions.",
      "Protect programs from crashing using try/except.",
      "Know when to keep a normal for loop for readability.",
    ],
    teluguExplanationParagraphs: [
      "ఒక list నుండి ఇంకో కొత్త list create చేయడానికి 4 lines `for` loop రాయకుండా, Python లో **ఒకే line** లో రాయొచ్చు — దాన్నే **List Comprehension** అంటారు!",
      "Program run అవుతున్నప్పుడు division by zero లేదా missing key వస్తే app crash అవుతుంది. ఆ crash ని gracefully handle చేయడానికి **`try / except`** వాడతాం — cricket లో safety net లాగా!",
    ],
    englishDefinition:
      "A list comprehension provides a concise syntax to build a new list from an iterable. Exception handling (`try/except`) catches runtime errors so a program can recover gracefully instead of crashing.",
    realLifeAnalogy: {
      title: "Safety Net in a Circus",
      teluguStory:
        "`try` అంటే acrobatic trick చేయడం. పొరపాటున జారిపడినా (error), కింద ఉన్న `except` safety net మనల్ని catch చేసి show ఆగిపోకుండా కాపాడుతుంది!",
      mapping: [
        { realWorld: "Performing the trick", programming: "try: block" },
        { realWorld: "Safety net catching fall", programming: "except: block" },
        { realWorld: "Packing items in 1 sweep", programming: "[x*2 for x in nums]" },
      ],
    },
    diagramType: "list-grid",
    stepByStep: [
      { step: 1, title: "Start with expression", telugu: "కొత్త list లో ఏ value కావాలో `[x * 2 ...]` రాయండి." },
      { step: 2, title: "Add loop & optional if", telugu: "`for x in nums if x > 0` అని filter కూడా చేయవచ్చు." },
      { step: 3, title: "Wrap risky ops in try", telugu: "Division, file read, API calls ని ఎప్పుడూ `try/except` లో పెట్టండి." },
    ],
    codeExample: {
      language: "python",
      code: `nums = [1, 2, 3, 4, 5]
squares = []
for n in nums:
    squares.append(n * n)
print("Squares:", squares)

# Safe division guard
def safe_div(a, b):
    if b == 0:
        return "Cannot divide by zero"
    return a / b

print("10 / 0 ->", safe_div(10, 0))`,
      output: "Squares: [1, 4, 9, 16, 25]\n10 / 0 -> Cannot divide by zero",
    },
    lineByLine: [
      { line: "2-4", code: "squares.append(n * n)", telugu: "ప్రతి number ని square చేసి కొత్త list లో add చేస్తున్నాం." },
      { line: "8-11", code: "def safe_div(a, b):", telugu: "ZeroDivisionError రాకుండా ముందే guard check చేశాం." },
    ],
    commonMistakes: [
      {
        title: "Using bare `except:` everywhere",
        wrongCode: "except: pass  # Hides real bugs!",
        rightCode: "except ZeroDivisionError: print('Cannot divide by 0')",
        teluguWhy: "Specific error name catch చేస్తేనే genuine bugs దాగిపోకుండా ఉంటాయి.",
      },
    ],
    memoryNotes: {
      oneLineTelugu: "Comprehension = 1-line list builder. try/except = crash guard.",
      keyPoints: ["Keep comprehensions short and readable", "Catch specific exceptions", "Use finally for cleanup"],
      memoryTrick: "try risky code → except safe fallback → finally cleanup!",
    },
    quickRevision: ["[expr for x in items if cond]", "try / except / finally", "Never swallow errors silently"],
    codingChallenge: {
      title: "Build Doubled List",
      instructions: "Double every number in `[2, 4, 6]` into `doubled` and print `[4, 8, 12]`.",
      teluguHint: "Loop over `nums` and append `n * 2` to `doubled`.",
      starterCode: `nums = [2, 4, 6]\ndoubled = []\nfor n in nums:\n    # append n * 2\n    pass\nprint(doubled)\n`,
      solutionCode: `nums = [2, 4, 6]\ndoubled = []\nfor n in nums:\n    doubled.append(n * 2)\nprint(doubled)`,
      expectedOutput: "[4, 8, 12]",
    },
    interviewQuestions: [
      {
        question: "Why should you avoid a bare `except:` block in Python?",
        englishAnswer: "A bare `except:` catches system-exiting exceptions like `KeyboardInterrupt` and hides unexpected bugs, making debugging difficult.",
        teluguTip: "Always catch specific exceptions like `ValueError` or `ZeroDivisionError`.",
      },
    ],
    practicalApplication: {
      title: "Production APIs & Data Pipelines",
      telugu: "Network timeouts, invalid JSON, missing files — అన్నీ `try/except` తో handle చేస్తేనే apps 24/7 reliable గా ఉంటాయి.",
      examples: ["FastAPI error handlers", "CSV data cleaning", "Retry logic for AI API calls"],
    },
    quizQuestionIds: ["q-bug-1"],
    hasAudioScript: true,
    isPublished: true,
  },
  {
    id: "l-oop-2",
    worldSlug: "oop",
    moduleTitle: "Module 2: The 4 Pillars of OOP",
    order: 2,
    title: "Inheritance, Polymorphism & Encapsulation",
    slug: "oop-pillars-inheritance-polymorphism",
    level: "Intermediate",
    durationMinutes: 12,
    xpReward: 85,
    objectives: [
      "Reuse logic using parent-child Inheritance.",
      "Understand Polymorphism (same method name, different behavior).",
      "Protect sensitive object state with Encapsulation.",
    ],
    teluguExplanationParagraphs: [
      "**Inheritance** అంటే Parent class లో ఉన్న attributes మరియు methods ని Child class automatically reuse చేసుకోవడం — తండ్రి నుండి characteristics వచ్చినట్టే!",
      "**Polymorphism** అంటే 'ఒకే name, అనేక రూపాలు'. ఉదాహరణకి `speak()` method ని Dog call చేస్తే 'Bark', Cat call చేస్తే 'Meow' అంటుంది.",
      "**Encapsulation** అంటే medicine capsule లాగా — data & methods ని ఒకే చోట ఉంచి, sensitive fields (`_balance`) ని direct tamper చేయకుండా methods ద్వారా protect చేయడం.",
    ],
    englishDefinition:
      "Inheritance lets a subclass reuse and extend a superclass. Polymorphism allows different classes to respond uniquely to the same method interface. Encapsulation bundles data and methods while restricting direct access to internal state.",
    realLifeAnalogy: {
      title: "Smartphones Family",
      teluguStory:
        "Phone (Parent) కి `call()` ఉంది. Smartphone (Child) దాన్ని inherit చేసుకుని extra `camera()` & `apps()` add చేస్తుంది. అదే **Inheritance**!",
      mapping: [
        { realWorld: "Basic Phone → Smartphone", programming: "Inheritance (Reuse + Extend)" },
        { realWorld: "Same 'Play' button for Music/Video", programming: "Polymorphism" },
        { realWorld: "ATM PIN hides raw vault balance", programming: "Encapsulation" },
      ],
    },
    diagramType: "oop-blueprint",
    stepByStep: [
      { step: 1, title: "Create Base Class", telugu: "Common logic అంతా parent class లో రాయండి." },
      { step: 2, title: "Extend in Child Class", telugu: "`class Dog(Animal):` అని inherit చేయండి." },
      { step: 3, title: "Override where needed", telugu: "Child కి unique behavior కావాలంటే same method name తో rewrite చేయండి." },
    ],
    codeExample: {
      language: "python",
      code: `# Standard Python 3 Inheritance & Polymorphism
class Animal:
    def speak(self):
        return "Some sound"

class Dog(Animal):
    def speak(self):
        return "Woof!"

class Cat(Animal):
    def speak(self):
        return "Meow!"

for pet in [Dog(), Cat()]:
    print(pet.speak())`,
      output: "Woof!\nMeow!",
    },
    lineByLine: [
      { line: "2-4", code: "class Animal:", telugu: "Base/Parent class — common interface defines `speak()`." },
      { line: "6-8", code: "class Dog(Animal):", telugu: "Animal నుండి inherit చేసి `speak()` ని override చేసింది." },
      { line: "14-15", code: "for pet in [Dog(), Cat()]:", telugu: "ఒకే `pet.speak()` call వేర్వేరు outputs ఇస్తోంది — అదే Polymorphism!" },
    ],
    commonMistakes: [
      {
        title: "Overusing deep inheritance trees",
        wrongCode: "# 6 levels of GrandParent->Parent->Child classes",
        rightCode: "# Prefer composition ('has-a') when relationships get complex",
        teluguWhy: "Simple 'is-a' relationships కి మాత్రమే inheritance వాడండి; లేదంటే code maintain చేయడం కష్టం.",
      },
    ],
    memoryNotes: {
      oneLineTelugu: "Inheritance = Reuse, Polymorphism = Same name different action, Encapsulation = Protect data.",
      keyPoints: ["Method overriding enables polymorphism", "Use `super()` to call parent methods", "Prefix private state with `_`"],
      memoryTrick: "A-P-I-E: Abstraction, Polymorphism, Inheritance, Encapsulation!",
    },
    quickRevision: ["class Child(Parent):", "Override for polymorphism", "Encapsulate state behind methods"],
    codingChallenge: {
      title: "Polymorphic Sound Map",
      instructions: "Given `sounds = {'dog': 'Woof', 'cat': 'Meow'}`, print `dog: Woof`.",
      teluguHint: "Dictionary key `'dog'` access చేసి f-string లో print చేయండి.",
      starterCode: `sounds = {"dog": "Woof", "cat": "Meow"}\n# print: dog: Woof\n`,
      solutionCode: `sounds = {"dog": "Woof", "cat": "Meow"}\nprint(f"dog: {sounds['dog']}")`,
      expectedOutput: "dog: Woof",
    },
    interviewQuestions: [
      {
        question: "What is the difference between Composition and Inheritance?",
        englishAnswer: "Inheritance models an 'is-a' relationship (Dog is an Animal). Composition models a 'has-a' relationship (Car has an Engine) and is generally more flexible.",
        teluguTip: "Interviewers LOVE 'Favor composition over inheritance'!",
      },
    ],
    practicalApplication: {
      title: "UI Frameworks & Game Engines",
      telugu: "React components, Django models, PyTorch custom layers — అన్నీ base classes నుండి extend అవుతాయి.",
      examples: ["PyTorch nn.Module subclasses", "FastAPI custom exceptions", "Payment gateway adapters"],
    },
    quizQuestionIds: ["q-oop-1"],
    hasAudioScript: true,
    isPublished: true,
  },
  {
    id: "l-dsa-2",
    worldSlug: "dsa",
    moduleTitle: "Module 2: Core Data Structures",
    order: 2,
    title: "Stacks, Queues & Hash Tables (Two Sum)",
    slug: "stacks-queues-hash-tables",
    level: "Intermediate",
    durationMinutes: 12,
    xpReward: 90,
    objectives: [
      "Contrast LIFO Stack vs FIFO Queue.",
      "Use Hash Tables (Python dicts) for O(1) lookups.",
      "Solve the classic Two Sum interview problem in O(n).",
    ],
    teluguExplanationParagraphs: [
      "**Stack** అంటే plates దొంతర లాంటిది — చివరలో పెట్టిందే మొదట తీస్తాం (**LIFO**: Last In, First Out). Browser Back button & Undo feature Stacks వాడతాయి!",
      "**Queue** అంటే movie ticket line లాంటిది — మొదట వచ్చినవాళ్ళకే మొదట ticket (**FIFO**: First In, First Out).",
      "**Hash Table (Python Dict)** coding interviews లో మీ superhero weapon! Search time O(n) నుండి **O(1)** కి పడిపోతుంది — అందుకే **Two Sum** problem ఒక్క loop లోనే solve అవుతుంది.",
    ],
    englishDefinition:
      "A Stack is a LIFO linear structure, a Queue is a FIFO linear structure, and a Hash Table stores key-value pairs for O(1) average-time lookup, insertion, and deletion.",
    realLifeAnalogy: {
      title: "Undo Button vs Ticket Line",
      teluguStory:
        "Ctrl+Z (Undo) last action ని reverse చేస్తుంది = **Stack**. Bus stand queue లో first person first boards = **Queue**. Dictionary phone lookup = **Hash Table**!",
      mapping: [
        { realWorld: "Stack of plates / Undo", programming: "Stack (LIFO)" },
        { realWorld: "Ticket counter line", programming: "Queue (FIFO)" },
        { realWorld: "Instant contact lookup", programming: "Hash Table O(1)" },
      ],
    },
    diagramType: "list-grid",
    stepByStep: [
      { step: 1, title: "Create empty dict `seen`", telugu: "ఇప్పటివరకు చూసిన numbers & indices ని `seen` లో store చేయండి." },
      { step: 2, title: "Compute complement", telugu: "`need = target - num` calculate చేయండి." },
      { step: 3, title: "Check in O(1)", telugu: "`need in seen` అయితే వెంటనే pair దొరికింది!" },
    ],
    codeExample: {
      language: "python",
      code: `# Classic Two Sum in O(n) time using a Hash Table
def two_sum(nums, target):
    seen = {}
    for i in range(len(nums)):
        num = nums[i]
        need = target - num
        if need in seen:
            return [seen[need], i]
        seen[num] = i
    return []

print("Indices:", two_sum([2, 7, 11, 15], 9))`,
      output: "Indices: [0, 1]",
    },
    lineByLine: [
      { line: "3", code: "seen = {}", telugu: "Number → Index mapping కోసం hash table." },
      { line: "6", code: "need = target - num", telugu: "Target రావాలంటే ఇంకా ఎంత number కావాలో calc చేస్తున్నాం." },
      { line: "7-8", code: "if need in seen: return [seen[need], i]", telugu: "O(1) lookup లో instant గా answer దొరికింది!" },
    ],
    commonMistakes: [
      {
        title: "Using nested loops O(n²) for Two Sum",
        wrongCode: "# for i ... for j ... -> Too slow on large input",
        rightCode: "# Use a dict (Hash Table) for O(n) time",
        teluguWhy: "Time complexity O(n²) → O(n) కి drop చేయడం interview లో game changer.",
      },
    ],
    memoryNotes: {
      oneLineTelugu: "Stack = LIFO (Undo), Queue = FIFO (Line), Hash Table = O(1) lookup.",
      keyPoints: ["stack.append() / stack.pop() are O(1)", "Two Sum uses complement + dict", "Space-time tradeoff"],
      memoryTrick: "LIFO = Last Plate First. FIFO = First Person First.",
    },
    quickRevision: ["Stack: LIFO", "Queue: FIFO", "Dict lookup: O(1) avg"],
    codingChallenge: {
      title: "Stack Pop Demo",
      instructions: "Push `10`, `20`, `30` to `stack`, pop once, and print the popped value (`30`).",
      teluguHint: "`stack.pop()` removes and returns the last item.",
      starterCode: `stack = [10, 20, 30]\n# pop and print the top element\n`,
      solutionCode: `stack = [10, 20, 30]\nprint(stack.pop())`,
      expectedOutput: "30",
    },
    interviewQuestions: [
      {
        question: "How do you trade space for time in the Two Sum problem?",
        englishAnswer: "By storing previously seen numbers in a hash map (O(n) extra space), we reduce lookup time from O(n) per element to O(1), bringing total runtime from O(n²) down to O(n).",
        teluguTip: "O(n) time & O(n) space complexity స్పష్టంగా చెప్పండి.",
      },
    ],
    practicalApplication: {
      title: "Real Systems Built on Them",
      telugu: "Function call stack (recursion), Kafka job queues, Redis caches — అన్నీ ఇవే 3 structures!",
      examples: ["Browser history & Undo/Redo", "Background job queues", "In-memory caches (Redis)"],
    },
    quizQuestionIds: ["q-dsa-1"],
    hasAudioScript: true,
    isPublished: true,
  },
  {
    id: "l-genai-2",
    worldSlug: "genai",
    moduleTitle: "Module 2: Agentic AI Engineering",
    order: 2,
    title: "Prompt Engineering, Tool Calling & AI Agents",
    slug: "prompt-engineering-ai-agents",
    level: "Advanced",
    durationMinutes: 13,
    xpReward: 100,
    objectives: [
      "Structure clear system prompts with role, rules, and format.",
      "Understand how LLMs perform Tool Calling.",
      "Add safety guardrails (step limits & validation) to AI agents.",
    ],
    teluguExplanationParagraphs: [
      "**Prompt Engineering** అంటే AI కి crystal-clear instructions ఇవ్వడం — role, context, rules, మరియు output format స్పష్టంగా చెప్తేనే awesome answers వస్తాయి.",
      "Simple chatbot కి live weather లేదా database data తెలియదు. కానీ **Tool Calling** ఇస్తే, LLM JSON parameters generate చేసి మన external functions (search, calculator, DB query) ని call చేయగలదు!",
      "ఆ tool-calling LLM ఒక loop లో plan → act → observe చేసుకుంటూ task పూర్తి చేస్తే, దాన్నే **AI Agent** అంటారు. ఎప్పుడూ `max_steps` & validation guardrails పెట్టాలి!",
    ],
    englishDefinition:
      "Prompt engineering designs structured instructions to steer LLM behavior. Tool calling lets an LLM emit structured function arguments for host execution. An AI agent iterates over planning, tool execution, and observation to accomplish a goal.",
    realLifeAnalogy: {
      title: "Smart Intern With Approved Tools",
      teluguStory:
        "Chatbot = room లో కూర్చుని మాట్లాడే intern. **AI Agent** = calculator, Google Search, & company email access ఉన్న intern — కానీ dangerous actions కి మీ approval అడగాలి!",
      mapping: [
        { realWorld: "Clear job instructions", programming: "System Prompt" },
        { realWorld: "Calculator / Search tool", programming: "Tool Schema (JSON)" },
        { realWorld: "Max work budget", programming: "max_steps Guardrail" },
      ],
    },
    diagramType: "rag-flow",
    stepByStep: [
      { step: 1, title: "Write crisp System Prompt", telugu: "Role + Language Rules + Output Format స్పష్టంగా ఇవ్వండి." },
      { step: 2, title: "Register safe Tools", telugu: "Strict schema validation తో allowed tools మాత్రమే register చేయండి." },
      { step: 3, title: "Bound the loop", telugu: "`max_steps = 5` పెట్టి infinite cost loops ని ఆపండి." },
    ],
    codeExample: {
      language: "python",
      code: `# Minimal safe AI agent tool-dispatch pattern
def get_xp_level(xp):
    if xp >= 600:
        return "Coder"
    return "Explorer"

def agent_step(tool_name, value):
    if tool_name == "get_xp_level":
        return get_xp_level(value)
    return "Tool not allowed"

print("Agent result:", agent_step("get_xp_level", 750))`,
      output: "Agent result: Coder",
    },
    lineByLine: [
      { line: "2-5", code: "def get_xp_level(xp):", telugu: "Agent call చేయగల safe, deterministic tool function." },
      { line: "7-10", code: "def agent_step(tool_name, value):", telugu: "Allowlist check — unknown tools ని safely reject చేస్తోంది." },
    ],
    commonMistakes: [
      {
        title: "Running agent loops without max_steps or validation",
        wrongCode: "while not done: call_llm()  # Infinite bill risk!",
        rightCode: "for step in range(max_steps): ...",
        teluguWhy: "Guardrails లేకపోతే API bill భారీగా రావచ్చు లేదా prompt injection risks పెరుగుతాయి.",
      },
    ],
    memoryNotes: {
      oneLineTelugu: "Prompt = Clear briefing. Tool Calling = Action hands. Agent = Plan → Tool → Observe loop.",
      keyPoints: ["Always validate tool inputs with Zod/Pydantic", "Set max_steps & timeouts", "Require approval for destructive actions"],
      memoryTrick: "P-T-O Loop: Plan → Tool → Observe (with Guardrails!).",
    },
    quickRevision: ["Role + Rules + Format", "Allowlist tools only", "Log & evaluate every trace"],
    codingChallenge: {
      title: "Guard an Agent Tool Call",
      instructions: "Print `Blocked` when `tool = 'delete_db'` is not in `allowed = ['search', 'calc']`.",
      teluguHint: "Check `if tool in allowed:` else print `'Blocked'`.",
      starterCode: `allowed = ["search", "calc"]\ntool = "delete_db"\nif tool in allowed:\n    print("Allowed")\nelse:\n    print("Blocked")\n`,
      solutionCode: `allowed = ["search", "calc"]\ntool = "delete_db"\nif tool in allowed:\n    print("Allowed")\nelse:\n    print("Blocked")`,
      expectedOutput: "Blocked",
    },
    interviewQuestions: [
      {
        question: "What are the key safety risks when deploying tool-calling AI agents?",
        englishAnswer: "Prompt injection, unauthorized tool execution, infinite loops/runaway API costs, and data leakage. Mitigate with allowlists, strict schema validation, step limits, and human-in-the-loop approvals.",
        teluguTip: "Prompt injection + Allowlist + Human-in-the-loop keywords తప్పకుండా చెప్పండి.",
      },
    ],
    practicalApplication: {
      title: "Next-Gen Developer Tools",
      telugu: "Coding assistants, automated support triagers, research agents అన్నీ ఇదే pattern పై build చేశారు.",
      examples: ["Autonomous coding agents", "Customer refund workflows", "Multi-step research pipelines"],
    },
    quizQuestionIds: ["q-rag-1"],
    hasAudioScript: true,
    isPublished: true,
  },
];
