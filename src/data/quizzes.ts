import type { QuizQuestion } from "@/types/codeverse";
import { EXTRA_QUIZ_QUESTIONS } from "@/data/quizzes-extra";

const CORE_QUIZ_QUESTIONS: QuizQuestion[] = [
  {
    id: "q-fund-1",
    lessonId: "l-fund-1",
    worldSlug: "fundamentals",
    topic: "CPU & RAM",
    type: "mcq",
    difficulty: "Easy",
    prompt: "Which component acts as the temporary working memory while programs are currently running?",
    options: ["Hard Disk / SSD", "RAM (Random Access Memory)", "Monitor", "Keyboard"],
    correctAnswer: "RAM (Random Access Memory)",
    teluguExplanation:
      "RAM అనేది computer యొక్క study table లాంటిది. ప్రస్తుతం run అవుతున్న apps మరియు data RAM లో temporary గా ఉంటాయి. Power off అయితే RAM లోని data clear అవుతుంది.",
    englishExplanation:
      "RAM (Random Access Memory) is volatile primary memory that stores data and instructions currently in use by the CPU for fast access.",
    xp: 20,
  },
  {
    id: "q-fund-2",
    lessonId: "l-fund-2",
    worldSlug: "fundamentals",
    topic: "Binary Numbers",
    type: "fill_blank",
    difficulty: "Easy",
    prompt: "Fill in the blank: The decimal number 5 written in 3-bit binary is ____.",
    correctAnswer: "101",
    teluguExplanation:
      "Binary లో places values 4, 2, 1. 4 + 0 + 1 = 5 కాబట్టి binary లో 5 ని 101 అని రాస్తాం.",
    englishExplanation:
      "In base-2 (binary), 101 represents (1 × 2²) + (0 × 2¹) + (1 × 2⁰) = 4 + 0 + 1 = 5.",
    xp: 25,
  },
  {
    id: "q-fund-3",
    lessonId: "l-fund-3",
    worldSlug: "fundamentals",
    topic: "Compiler vs Interpreter",
    type: "true_false",
    difficulty: "Easy",
    prompt: "True or False: Python executes code primarily through an interpreter, running line by line.",
    options: ["True", "False"],
    correctAnswer: "True",
    teluguExplanation:
      "సరిగ్గా! Python ఒక interpreted language. Code ని ఒకేసారి మొత్తం translate చేయకుండా, line-by-line గా execute చేస్తుంది — అందుకే errors త్వరగా దొరుకుతాయి.",
    englishExplanation:
      "True. CPython compiles source code to bytecode and executes it via the Python Virtual Machine line-by-line at runtime.",
    xp: 20,
  },
  {
    id: "q-var-1",
    lessonId: "l-fund-4",
    worldSlug: "fundamentals",
    topic: "Variables",
    type: "output_prediction",
    difficulty: "Easy",
    prompt: "What will this Python code print?",
    codeSnippet: "score = 10\nscore = score + 5\nprint(score)",
    options: ["10", "5", "15", "score + 5"],
    correctAnswer: "15",
    teluguExplanation:
      "మొదట score లో 10 store అయ్యింది. తర్వాతి line లో పాత score (10) కి 5 కలిపి 15 ని మళ్ళీ అదే variable లో store చేశాం. కాబట్టి print(score) output 15.",
    englishExplanation:
      "The right-hand expression evaluates first (10 + 5 = 15), and then the variable `score` is reassigned to 15.",
    xp: 25,
  },
  {
    id: "q-py-1",
    lessonId: "l-py-2",
    worldSlug: "python",
    topic: "Lists",
    type: "output_prediction",
    difficulty: "Easy",
    prompt: "What is the output of the following Python snippet?",
    codeSnippet: "fruits = ['mango', 'banana', 'apple']\nprint(fruits[1])",
    options: ["mango", "banana", "apple", "IndexError"],
    correctAnswer: "banana",
    teluguExplanation:
      "Python list indexing ఎప్పుడూ 0 తో start అవుతుంది! fruits[0] అంటే 'mango', fruits[1] అంటే 'banana'.",
    englishExplanation:
      "Python uses zero-based indexing, so index 1 retrieves the second element in the list ('banana').",
    xp: 25,
  },
  {
    id: "q-py-2",
    lessonId: "l-py-3",
    worldSlug: "python",
    topic: "Conditions",
    type: "scenario",
    difficulty: "Medium",
    prompt: "A student gets marks = 72. Which branch runs?",
    codeSnippet: "marks = 72\nif marks >= 90:\n    print('A')\nelif marks >= 70:\n    print('B')\nelse:\n    print('C')",
    options: ["A", "B", "C", "B and C"],
    correctAnswer: "B",
    teluguExplanation:
      "72 >= 90 False అవుతుంది. కాబట్టి Python elif check చేస్తుంది. 72 >= 70 True కాబట్టి 'B' print అవుతుంది, else skip అవుతుంది.",
    englishExplanation:
      "In an if-elif-else chain, Python executes only the first condition that evaluates to True (`marks >= 70`).",
    xp: 30,
  },
  {
    id: "q-py-3",
    lessonId: "l-py-4",
    worldSlug: "python",
    topic: "Loops",
    type: "arrange_code",
    difficulty: "Medium",
    prompt: "Arrange these lines in the correct order to print numbers 1 to 3.",
    arrangeLines: [
      "    print(i)",
      "for i in range(1, 4):",
    ],
    correctAnswer: ["for i in range(1, 4):", "    print(i)"],
    teluguExplanation:
      "మొదట `for` loop header రాసి colon `:` పెట్టాలి. తర్వాతి line ని 4 spaces indent చేసి loop body రాయాలి.",
    englishExplanation:
      "Python requires the loop header first, followed by an indented body block representing the statements to repeat.",
    xp: 30,
  },
  {
    id: "q-py-4",
    lessonId: "l-py-5",
    worldSlug: "python",
    topic: "Functions",
    type: "write_code",
    difficulty: "Medium",
    prompt: "Write a Python function `double(n)` that returns `n * 2`, then print `double(6)`.",
    starterCode: "def double(n):\n    # return n multiplied by 2\n    pass\n\nprint(double(6))\n",
    expectedOutput: "12",
    correctAnswer: "12",
    teluguExplanation:
      "Function లోపల `return n * 2` రాస్తే, call చేసినప్పుడు value బయటికి వస్తుంది. `double(6)` -> `12`.",
    englishExplanation:
      "Using the `return` keyword sends the computed value back to the caller so `print(double(6))` outputs `12`.",
    xp: 40,
  },
  {
    id: "q-bug-1",
    lessonId: "l-py-3",
    worldSlug: "python",
    topic: "Debugging",
    type: "find_bug",
    difficulty: "Easy",
    prompt: "Find the bug in this `if` statement.",
    codeSnippet: "age = 20\nif age = 20:\n    print('Adult')",
    options: [
      "Use `==` for comparison instead of `=`",
      "Missing parentheses around `age`",
      "`print` should be capitalized",
      "No bug in this code",
    ],
    correctAnswer: "Use `==` for comparison instead of `=`",
    teluguExplanation:
      "Single `=` అనేది value store చేయడానికి (assignment). రెండు values సమానమా అని check చేయాలంటే ఎప్పుడూ double equals `==` వాడాలి!",
    englishExplanation:
      "In Python, `=` is the assignment operator. Comparison inside a condition requires `==` to avoid a SyntaxError.",
    xp: 30,
  },
  {
    id: "q-oop-1",
    lessonId: "l-oop-1",
    worldSlug: "oop",
    topic: "OOP & Classes",
    type: "mcq",
    difficulty: "Medium",
    prompt: "What is the role of `self` inside a Python class method?",
    options: [
      "It refers to the current object instance",
      "It imports external modules",
      "It deletes the class after execution",
      "It creates a global variable",
    ],
    correctAnswer: "It refers to the current object instance",
    teluguExplanation:
      "`self` అంటే 'ఇది నా own object' అని చెప్పే pointer లాంటిది. ఒక class నుండి 10 objects create చేస్తే, ప్రతి object తన own data ని `self.name` ద్వారా access చేస్తుంది.",
    englishExplanation:
      "`self` is the explicit reference to the instance on which a method is invoked, allowing access to instance attributes and methods.",
    xp: 35,
  },
  {
    id: "q-dsa-1",
    lessonId: "l-dsa-1",
    worldSlug: "dsa",
    topic: "Big O Notation",
    type: "mcq",
    difficulty: "Medium",
    prompt: "What is the time complexity of Binary Search on a sorted array of size n?",
    options: ["O(n)", "O(log n)", "O(n²)", "O(1)"],
    correctAnswer: "O(log n)",
    teluguExplanation:
      "Binary Search ప్రతి step లో search space ని సగానికి (half) తగ్గిస్తుంది. 1000 items ఉన్నా 10 steps లోనే దొరుకుతుంది — అదే O(log n) power!",
    englishExplanation:
      "Binary Search halves the remaining search interval on every comparison, yielding logarithmic time complexity O(log n).",
    xp: 35,
  },
  {
    id: "q-sql-1",
    lessonId: "l-db-1",
    worldSlug: "databases",
    topic: "SQL Joins",
    type: "mcq",
    difficulty: "Medium",
    prompt: "Which SQL JOIN returns only the rows that have matching values in BOTH tables?",
    options: ["LEFT JOIN", "RIGHT JOIN", "INNER JOIN", "CROSS JOIN"],
    correctAnswer: "INNER JOIN",
    teluguExplanation:
      "INNER JOIN రెండు tables లోనూ match అయ్యే common records మాత్రమే చూపిస్తుంది — Venn diagram లో middle intersection లాగా.",
    englishExplanation:
      "INNER JOIN filters the result set to include only rows where the join condition matches in both joined tables.",
    xp: 35,
  },
  {
    id: "q-rag-1",
    lessonId: "l-genai-1",
    worldSlug: "genai",
    topic: "RAG Architecture",
    type: "scenario",
    difficulty: "Hard",
    prompt: "Why do production AI apps use Retrieval Augmented Generation (RAG) instead of only relying on a base LLM?",
    options: [
      "To ground answers in up-to-date private documents and reduce hallucinations",
      "To make the font size larger in the UI",
      "To completely remove the need for prompts",
      "To avoid using databases forever",
    ],
    correctAnswer: "To ground answers in up-to-date private documents and reduce hallucinations",
    teluguExplanation:
      "RAG అంటే exam లో open-book reference లాంటిది. LLM కి ముందే అన్ని latest/private facts తెలియవు. Vector DB నుండి exact documents తెచ్చి context గా ఇస్తే accurate answers వస్తాయి.",
    englishExplanation:
      "RAG retrieves relevant external or private knowledge chunks at query time and injects them into the prompt, improving factual accuracy and reducing hallucinations.",
    xp: 45,
  },
  {
    id: "q-adk-1",
    lessonId: "l-adk-1",
    worldSlug: "agentic-adk",
    topic: "Google ADK",
    type: "scenario",
    difficulty: "Hard",
    prompt: "In Google ADK (adk-python), you need to fetch flight options and hotel options simultaneously before passing both to a summarizer agent. Which composition fits best?",
    options: [
      "ParallelAgent inside a SequentialAgent",
      "A single while-True prompt loop",
      "Three nested LoopAgents with no exit",
      "Hard-coding responses inside SessionService",
    ],
    correctAnswer: "ParallelAgent inside a SequentialAgent",
    teluguExplanation:
      "Flights మరియు Hotels రెండూ independent tasks కాబట్టి **ParallelAgent** ఒకేసారి fetch చేస్తుంది. ఆ తర్వాత Summarizer run అవ్వాలి కాబట్టి మొత్తాన్ని **SequentialAgent** లో wrap చేస్తాం!",
    englishExplanation:
      "ParallelAgent runs independent sub-agents concurrently to cut latency, and wrapping it before the summarizer inside a SequentialAgent guarantees deterministic ordering.",
    xp: 50,
  },
  {
    id: "q-sd-1",
    lessonId: "l-sd-1",
    worldSlug: "system-design-pro",
    topic: "System Design",
    type: "scenario",
    difficulty: "Hard",
    prompt: "During a flash sale, your read-heavy API sees 10x traffic and database CPU spikes to 100%. What is the fastest high-impact mitigation?",
    options: [
      "Add Redis/CDN caching for hot reads and enable rate limiting",
      "Rename all variables to camelCase",
      "Remove all database indexes",
      "Increase font size on the frontend",
    ],
    correctAnswer: "Add Redis/CDN caching for hot reads and enable rate limiting",
    teluguExplanation:
      "Hot read queries ని Redis cache లో పెడితే DB మీద load 90% తగ్గుతుంది, Rate Limiting abusive bursts ని 429 తో block చేస్తుంది!",
    englishExplanation:
      "Caching offloads repeated reads from the database while rate limiting protects capacity by shedding excess or abusive requests (HTTP 429).",
    xp: 45,
  },
  {
    id: "q-dp-1",
    lessonId: "l-dp-1",
    worldSlug: "system-design-pro",
    topic: "Design Patterns",
    type: "mcq",
    difficulty: "Medium",
    prompt: "Which design pattern lets you broadcast an event (like 'lesson completed') to XP, Streak, and Badge listeners independently?",
    options: ["Observer Pattern", "Singleton Pattern", "Prototype Pattern", "Adapter Pattern"],
    correctAnswer: "Observer Pattern",
    teluguExplanation:
      "YouTube Subscribe bell లాగా — ఒక event జరిగితే అన్ని subscribed listeners కి automatic గా notify చేసేదే **Observer Pattern**!",
    englishExplanation:
      "The Observer pattern establishes a one-to-many dependency so that when a subject changes state, all registered subscribers are notified automatically.",
    xp: 35,
  },
];

export const QUIZ_QUESTIONS: QuizQuestion[] = [
  ...CORE_QUIZ_QUESTIONS,
  ...EXTRA_QUIZ_QUESTIONS,
];

export function getQuestionsByIds(ids: string[]): QuizQuestion[] {
  return QUIZ_QUESTIONS.filter((q) => ids.includes(q.id));
}
