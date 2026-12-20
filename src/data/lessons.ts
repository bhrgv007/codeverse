import type { Lesson } from "@/types/codeverse";
import { EXTRA_LESSONS } from "@/data/lessons-extra";
import { ADVANCED_LESSONS } from "@/data/lessons-advanced";
import { PRO_LESSONS } from "@/data/lessons-pro";
import { SYSTEMS_LESSONS } from "@/data/lessons-systems";
import { REALWORLD_LESSONS } from "@/data/lessons-realworld";
import { AI_ENG_LESSONS } from "@/data/lessons-ai-eng";
import { AGENTIC_PRO_LESSONS } from "@/data/lessons-agentic-pro";

const CORE_LESSONS: Lesson[] = [
  {
    id: "l-fund-1",
    worldSlug: "fundamentals",
    moduleTitle: "Module 1: How Computers Think",
    order: 1,
    title: "What is a Computer? CPU, RAM & Storage",
    slug: "what-is-a-computer",
    level: "Beginner",
    durationMinutes: 8,
    xpReward: 50,
    objectives: [
      "Understand Hardware vs Software in simple terms.",
      "Know the exact role of CPU, RAM, ROM, and Storage.",
      "Trace what happens when you open an app on your phone or laptop.",
    ],
    teluguExplanationParagraphs: [
      "Computer అంటే ఒక super-fast instruction follower మాత్రమే! దానికి సొంత brain లేదా feelings ఉండవు. మనం ఇచ్చే clear steps (instructions) ని lightning speed లో follow చేస్తుంది.",
      "Computer లో రెండు main parts ఉంటాయి: Hardware అంటే మనం touch చేయగలిగే physical parts (keyboard, screen, CPU chip). Software అంటే మనం touch చేయలేని programs మరియు apps (YouTube, Python, VS Code).",
      "CPU అనేది computer యొక్క brain — అన్ని calculations మరియు decisions ఇక్కడే జరుగుతాయి. RAM అంటే temporary working memory — ప్రస్తుతం run అవుతున్న app data RAM లో ఉంటుంది. Storage (SSD/HDD) అంటే permanent memory — power off అయినా photos, files, code safe గా ఉంటాయి.",
      "ROM (Read-Only Memory) లో computer start అవ్వడానికి అవసరమైన basic boot instructions store చేసి ఉంటాయి. అందుకే మీరు power button నొక్కగానే computer ఎలా ON అవ్వాలో ROM చెప్తుంది.",
    ],
    englishDefinition:
      "A computer is a programmable electronic device that receives input, processes data via the CPU using RAM as volatile working memory, stores data persistently in non-volatile storage, and produces output.",
    realLifeAnalogy: {
      title: "The Kitchen Analogy (వంటగది ఉదాహరణ)",
      teluguStory:
        "ఒక chef వంట చేస్తున్నాడని imagine చేసుకోండి. Chef ఏమో CPU (పని చేసేవారు). ప్రస్తుతం cutting board మీద పెట్టుకున్న vegetables ఏమో RAM (వేగంగా వాడుకునే space). Fridge మరియు cupboard ఏమో Storage (అన్ని ingredients permanently ఉండే చోటు).",
      mapping: [
        { realWorld: "Chef cooking", programming: "CPU executing instructions" },
        { realWorld: "Kitchen countertop", programming: "RAM (fast, temporary)" },
        { realWorld: "Fridge & Pantry", programming: "SSD / HDD Storage (permanent)" },
        { realWorld: "Recipe book", programming: "Software / Program" },
      ],
    },
    diagramType: "cpu-ram",
    stepByStep: [
      { step: 1, title: "Click the App Icon", telugu: "మీరు app icon పై click చేసినప్పుడు input OS కి వెళ్తుంది." },
      { step: 2, title: "Load from Storage to RAM", telugu: "SSD లో permanently ఉన్న app files ని వేగం కోసం RAM లోకి load చేస్తుంది." },
      { step: 3, title: "CPU Executes Instructions", telugu: "CPU ఒక్కో instruction ని RAM నుండి తీసుకుని execute చేస్తుంది." },
      { step: 4, title: "Output on Screen", telugu: "Final result మీ screen పై display అవుతుంది." },
    ],
    codeExample: {
      language: "python",
      code: `# Simulating RAM vs CPU calculation
storage_file = "codeverse_notes.txt"
ram_value_a = 25
ram_value_b = 17
cpu_result = ram_value_a + ram_value_b

print("Loaded from:", storage_file)
print("CPU computed:", cpu_result)`,
      output: "Loaded from: codeverse_notes.txt\nCPU computed: 42",
    },
    lineByLine: [
      { line: "1", code: "# Simulating RAM vs CPU calculation", telugu: "ఇది comment — Python దీన్ని ignore చేస్తుంది, humans కి అర్థం కావడానికి రాస్తాం." },
      { line: "2", code: 'storage_file = "codeverse_notes.txt"', telugu: "ఒక file name ని string గా store చేశాం." },
      { line: "3-4", code: "ram_value_a = 25 / ram_value_b = 17", telugu: "RAM లో రెండు numbers temporary గా store అయ్యాయి." },
      { line: "5", code: "cpu_result = ram_value_a + ram_value_b", telugu: "CPU ఆ రెండు numbers ని add చేసి 42 result ఇచ్చింది." },
      { line: "7-8", code: "print(...)", telugu: "Output ని screen పై చూపిస్తున్నాం." },
    ],
    commonMistakes: [
      {
        title: "Confusing RAM with Storage",
        wrongCode: "# Thinking 'My laptop has 16GB storage'",
        rightCode: "# 16GB is RAM (working speed), 512GB SSD is Storage (files)",
        teluguWhy: "RAM పెరిగితే multitasking smooth అవుతుంది; Storage పెరిగితే ఎక్కువ files save చేసుకోవచ్చు.",
      },
    ],
    memoryNotes: {
      oneLineTelugu: "CPU = Chef, RAM = Countertop (temporary), Storage = Fridge (permanent).",
      keyPoints: ["Hardware = physical, Software = programs", "RAM is volatile", "Storage is non-volatile"],
      memoryTrick: "Power OFF అయితే RAM empty, Storage safe!",
    },
    quickRevision: [
      "CPU executes instructions.",
      "RAM holds currently active apps and data.",
      "SSD/HDD holds files permanently.",
      "ROM holds startup boot instructions.",
    ],
    codingChallenge: {
      title: "Memory Budget Calculator",
      instructions: "Store total_ram = 16 and used_ram = 6. Calculate free_ram and print: Free RAM: 10 GB",
      teluguHint: "free_ram = total_ram - used_ram అని రాసి, f-string తో print చేయండి.",
      starterCode: `total_ram = 16\nused_ram = 6\n# Calculate free_ram and print below\n`,
      solutionCode: `total_ram = 16\nused_ram = 6\nfree_ram = total_ram - used_ram\nprint(f"Free RAM: {free_ram} GB")`,
      expectedOutput: "Free RAM: 10 GB",
    },
    interviewQuestions: [
      {
        question: "What is the difference between RAM and ROM?",
        englishAnswer: "RAM is volatile read-write memory used for active programs, while ROM is non-volatile read-only memory storing firmware and boot instructions.",
        teluguTip: "Volatile అంటే power off అయితే erase అవుతుంది అనే keyword తప్పకుండా చెప్పండి.",
      },
    ],
    practicalApplication: {
      title: "Why Your Code Gets Faster",
      telugu: "మంచి programmer ఎప్పుడూ unnecessary data RAM లో pettakunda clean code రాస్తాడు — అప్పుడే apps smooth గా run అవుతాయి.",
      examples: ["Mobile apps managing memory", "Cloud servers choosing RAM sizes", "AI models needing GPU VRAM"],
    },
    quizQuestionIds: ["q-fund-1"],
    hasAudioScript: true,
    isPublished: true,
  },
  {
    id: "l-fund-2",
    worldSlug: "fundamentals",
    moduleTitle: "Module 1: How Computers Think",
    order: 2,
    title: "Binary Numbers (0s & 1s)",
    slug: "binary-numbers",
    level: "Beginner",
    durationMinutes: 9,
    xpReward: 50,
    objectives: [
      "Understand why computers only use 0 and 1.",
      "Convert small decimal numbers into binary.",
      "Recognize bits and bytes.",
    ],
    teluguExplanationParagraphs: [
      "మనం daily life లో 0 నుండి 9 వరకు 10 digits (Decimal system) వాడతాం. కానీ computer inside లో electricity మాత్రమే ఉంటుంది — Switch ON అయితే 1, Switch OFF అయితే 0!",
      "ఈ 0 మరియు 1 ని Bit (Binary Digit) అంటారు. 8 bits కలిస్తే 1 Byte అవుతుంది. మీ phone లోని ప్రతి photo, Telugu song, Instagram reel అంతా billions of 0s and 1s గానే store అవుతుంది.",
      "Binary లో place values right నుండి left కి double అవుతాయి: 1, 2, 4, 8, 16... ఉదాహరణకి 5 కావాలంటే 4 + 1 = 5 కాబట్టి binary లో 101 అని రాస్తాం.",
    ],
    englishDefinition:
      "Binary is a base-2 numeral system using only two symbols (0 and 1) to represent data and electrical states inside digital computers.",
    realLifeAnalogy: {
      title: "Light Switches Row",
      teluguStory:
        "మీ room లో 3 light switches వరుసగా ఉన్నాయి అనుకోండి (4W, 2W, 1W). 5 watts వెలుతురు కావాలంటే 4W ON (1), 2W OFF (0), 1W ON (1). అదే `101`!",
      mapping: [
        { realWorld: "Switch OFF", programming: "0 (Low voltage)" },
        { realWorld: "Switch ON", programming: "1 (High voltage)" },
        { realWorld: "Row of 8 switches", programming: "1 Byte (8 bits)" },
      ],
    },
    diagramType: "binary",
    stepByStep: [
      { step: 1, title: "Write powers of 2", telugu: "Right నుండి left కి 8, 4, 2, 1 రాసుకోండి." },
      { step: 2, title: "Pick weights that sum to target", telugu: "Number 5 కి 4 మరియు 1 సరిపోతాయి." },
      { step: 3, title: "Put 1 where used, 0 otherwise", telugu: "4 కి 1, 2 కి 0, 1 కి 1 -> Binary: 101." },
    ],
    codeExample: {
      language: "python",
      code: `# Python makes binary conversion easy!
num = 5
print("Decimal:", num)
print("Binary :", 101)
# Check place values:
print("4 + 0 + 1 =", 4 + 0 + 1)`,
      output: "Decimal: 5\nBinary : 101\n4 + 0 + 1 = 5",
    },
    lineByLine: [
      { line: "2", code: "num = 5", telugu: "Decimal number 5 ని store చేశాం." },
      { line: "3-4", code: "print(...)", telugu: "Decimal మరియు దాని binary form చూపించాం." },
      { line: "6", code: 'print("4 + 0 + 1 =", 4 + 0 + 1)', telugu: "Place values sum చేసి verify చేశాం." },
    ],
    commonMistakes: [
      {
        title: "Reading 101 as 'one hundred and one'",
        wrongCode: "101 == 101 (decimal)",
        rightCode: "101 (binary) == 5 (decimal)",
        teluguWhy: "Binary లో ప్రతి digit value 10x కాదు, 2x పెరుగుతుంది!",
      },
    ],
    memoryNotes: {
      oneLineTelugu: "Binary = ON (1) & OFF (0) switches language. 8 bits = 1 Byte.",
      keyPoints: ["Base-2 system", "Right-to-left weights: 1, 2, 4, 8, 16", "1 Byte = 8 bits"],
      memoryTrick: "5 = 4 + 1 = 101, 7 = 4 + 2 + 1 = 111.",
    },
    quickRevision: ["Bit = 0 or 1", "Byte = 8 bits", "101₂ = 5₁₀", "1000₂ = 8₁₀"],
    codingChallenge: {
      title: "Calculate Decimal from Binary 1101",
      instructions: "Compute the decimal value of binary 1101 using weights (8, 4, 2, 1) and print it.",
      teluguHint: "8 + 4 + 0 + 1 ని calculate చేసి print చేయండి.",
      starterCode: `decimal_value = 0 # replace with weights sum\nprint(decimal_value)\n`,
      solutionCode: `decimal_value = 8 + 4 + 0 + 1\nprint(decimal_value)`,
      expectedOutput: "13",
    },
    interviewQuestions: [
      {
        question: "How many unique values can be represented using 1 byte (8 bits)?",
        englishAnswer: "2⁸ = 256 unique values, ranging from 0 to 255 for unsigned integers.",
        teluguTip: "Formula 2^n గుర్తుపెట్టుకోండి — 3 bits = 8, 8 bits = 256.",
      },
    ],
    practicalApplication: {
      title: "Colors & Permissions",
      telugu: "Web colors (RGB 0-255) మరియు Linux file permissions అన్నీ binary లోనే పనిచేస్తాయి.",
      examples: ["RGB pixel values", "Unicode/UTF-8 Telugu characters", "Bitwise flags"],
    },
    quizQuestionIds: ["q-fund-2"],
    hasAudioScript: true,
    isPublished: true,
  },
  {
    id: "l-fund-3",
    worldSlug: "fundamentals",
    moduleTitle: "Module 2: Thinking Like a Programmer",
    order: 3,
    title: "Compiler vs Interpreter, Algorithms & Flowcharts",
    slug: "compiler-vs-interpreter",
    level: "Beginner",
    durationMinutes: 10,
    xpReward: 55,
    objectives: [
      "Distinguish between a compiler and an interpreter.",
      "Write a simple step-by-step algorithm.",
      "Understand why source code needs translation.",
    ],
    teluguExplanationParagraphs: [
      "మనం ఇంగ్లీష్‌లో రాసే code ని Source Code అంటారు. కానీ computer కి binary (0s and 1s) మాత్రమే అర్థమవుతుంది. అందుకే మన code ని translate చేయడానికి Compiler లేదా Interpreter వాడతాం.",
      "Compiler మొత్తం program ని ఒకేసారి check చేసి machine code గా మారుస్తుంది (C, C++, Java). Interpreter line-by-line గా translate చేస్తూ వెంటనే run చేస్తుంది (Python, JavaScript).",
      "Algorithm అంటే ఒక problem solve చేయడానికి రాసే clear step-by-step plan — tea పెట్టే recipe లాగా! ఆ steps ని boxes మరియు arrows తో గీస్తే దాన్నే Flowchart అంటారు.",
    ],
    englishDefinition:
      "A compiler translates the entire source program into machine code before execution, whereas an interpreter translates and executes source code line-by-line at runtime.",
    realLifeAnalogy: {
      title: "Book Translator vs Live Interpreter",
      teluguStory:
        "ఒక Telugu book మొత్తాన్ని ముందే English లోకి translate చేసి print చేస్తే అది Compiler. Stage మీద speaker మాట్లాడుతుంటే వెంటవెంటనే line by line translate చేస్తే అది Interpreter!",
      mapping: [
        { realWorld: "Full book translation", programming: "Compiler (fast execution)" },
        { realWorld: "Live sentence translator", programming: "Interpreter (easy debugging)" },
        { realWorld: "Tea recipe steps", programming: "Algorithm" },
      ],
    },
    diagramType: "compiler-interpreter",
    stepByStep: [
      { step: 1, title: "Write Algorithm", telugu: "మొదట simple English/Telugu లో steps ఆలోచించండి." },
      { step: 2, title: "Write Source Code", telugu: "ఆ steps ని Python code గా రాయండి." },
      { step: 3, title: "Translate & Run", telugu: "Interpreter line by line execute చేసి output ఇస్తుంది." },
    ],
    codeExample: {
      language: "python",
      code: `# Algorithm: Make tea check
water_boiled = True
if water_boiled:
    print("Step 1: Add tea powder")
    print("Step 2: Pour milk and sugar")
    print("Tea is ready!")`,
      output: "Step 1: Add tea powder\nStep 2: Pour milk and sugar\nTea is ready!",
    },
    lineByLine: [
      { line: "2", code: "water_boiled = True", telugu: "నీళ్ళు మరిగాయా లేదా అనే boolean value." },
      { line: "3", code: "if water_boiled:", telugu: "Condition True అయితే లోపలి steps run అవుతాయి." },
      { line: "4-6", code: "print(...)", telugu: "Step-by-step instructions output అవుతున్నాయి." },
    ],
    commonMistakes: [
      {
        title: "Jumping into code before thinking",
        wrongCode: "# Writing random syntax without steps",
        rightCode: "# Step 1: Understand input  Step 2: Logic  Step 3: Output",
        teluguWhy: "Algorithm ముందే clear అయితే code రాయడం 10x easy అవుతుంది.",
      },
    ],
    memoryNotes: {
      oneLineTelugu: "Compiler = all at once, Interpreter = line by line (Python!).",
      keyPoints: ["Source code is human-readable", "Algorithm = step-by-step logic", "Flowchart = visual algorithm"],
      memoryTrick: "C = Compiler (whole), P = Python (Piece-by-piece).",
    },
    quickRevision: ["Compiler translates whole program", "Interpreter executes line by line", "Python is interpreted"],
    codingChallenge: {
      title: "Morning Algorithm Output",
      instructions: "Print three lines: '1. Wake up', '2. Code Python', '3. Repeat'.",
      teluguHint: "మూడు `print()` statements వాడండి.",
      starterCode: `# Write 3 print statements below\n`,
      solutionCode: `print("1. Wake up")\nprint("2. Code Python")\nprint("3. Repeat")`,
      expectedOutput: "1. Wake up\n2. Code Python\n3. Repeat",
    },
    interviewQuestions: [
      {
        question: "Why is Python considered beginner-friendly compared to compiled languages?",
        englishAnswer: "Python's clean English-like syntax and interpreted execution provide immediate feedback and easier debugging without manual compilation steps.",
        teluguTip: "Readability, dynamic typing, and rapid prototyping అని mention చేయండి.",
      },
    ],
    practicalApplication: {
      title: "Writing Bug-Free Features",
      telugu: "Big tech companies లో engineers code రాసే ముందు ఎప్పుడూ flowchart లేదా pseudocode draw చేస్తారు.",
      examples: ["Payment flow diagrams", "API request flowcharts", "Interview whiteboarding"],
    },
    quizQuestionIds: ["q-fund-3"],
    hasAudioScript: true,
    isPublished: true,
  },
  {
    id: "l-fund-4",
    worldSlug: "fundamentals",
    moduleTitle: "Module 3: Core Building Blocks",
    order: 4,
    title: "Variables, Data Types & Operators",
    slug: "variables-data-types",
    level: "Beginner",
    durationMinutes: 10,
    xpReward: 60,
    objectives: [
      "Create and reassign variables cleanly in Python.",
      "Identify int, float, str, and bool data types.",
      "Perform arithmetic and comparison operations.",
    ],
    teluguExplanationParagraphs: [
      "Variable అంటే ఒక value ని store చేసుకునే container లాంటిది. మనం ఒక box లో వస్తువు పెట్టినట్టే, programming లో variable లో data store చేస్తాం!",
      "ప్రతి box మీద ఒక clear label పెడితేనే అది లోపల ఏముందో గుర్తు ఉంటుంది — ఆ label ఏ Variable Name (`student_name`, `age`, `score`).",
      "Python లో main Data Types నాలుగు: `int` (whole numbers like 21), `float` (decimal numbers like 92.5), `str` (text in quotes like \"Hyderabad\"), `bool` (`True` లేదా `False`).",
    ],
    englishDefinition:
      "A variable is a named storage location used to hold a value. Data types classify the kind of value stored and determine what operations can be performed on it.",
    realLifeAnalogy: {
      title: "Labeled Kitchen Jars",
      teluguStory:
        "Kitchen లో 'Sugar', 'Tea', 'Salt' అని label ఉన్న jars ఉంటాయి కదా? ఆ jar label ఏ Variable name. లోపల ఉన్న sugar ఏ Value!",
      mapping: [
        { realWorld: "Jar with label 'sugar'", programming: 'sugar = "500g"' },
        { realWorld: "Refilling the jar", programming: "Reassigning a variable" },
        { realWorld: "Solid vs Liquid item", programming: "Data type (int, str, float)" },
      ],
    },
    diagramType: "memory-box",
    stepByStep: [
      { step: 1, title: "Pick a clear name", telugu: "Meaningful name ఇవ్వండి (`age`, not `x`)." },
      { step: 2, title: "Use `=` to assign", telugu: "`=` అంటే store చేయి అని అర్థం (compare కాదు!)." },
      { step: 3, title: "Reuse or update", telugu: "ఆ name ని ఎక్కడైనా print లేదా calculate చేయడానికి వాడండి." },
    ],
    codeExample: {
      language: "python",
      code: `student_name = "Ananya"
age = 20
gpa = 9.1
is_enrolled = True

print(student_name, "is", age, "years old")
print("Next year age:", age + 1)
print("Type of gpa:", type(gpa))`,
      output: "Ananya is 20 years old\nNext year age: 21\nType of gpa: <class 'float'>",
    },
    lineByLine: [
      { line: "1", code: 'student_name = "Ananya"', telugu: "Quotes లో ఉన్న text కాబట్టి ఇది `str` type variable." },
      { line: "2", code: "age = 20", telugu: "Whole number కాబట్టి ఇది `int` type variable." },
      { line: "3", code: "gpa = 9.1", telugu: "Decimal number కాబట్టి ఇది `float` type variable." },
      { line: "4", code: "is_enrolled = True", telugu: "Capital T తో `True` రాస్తే అది `bool` type." },
      { line: "7", code: "print('Next year age:', age + 1)", telugu: "పాత `age` కి 1 add చేసి print చేశాం." },
    ],
    commonMistakes: [
      {
        title: "Using quotes around numbers you want to add",
        wrongCode: 'print("5" + "5")  # prints 55!',
        rightCode: "print(5 + 5)      # prints 10",
        teluguWhy: "Quotes లో పెడితే Python దాన్ని text (string) అనుకుంటుంది, number అనుకోదు.",
      },
      {
        title: "Writing true instead of True",
        wrongCode: "is_active = true",
        rightCode: "is_active = True",
        teluguWhy: "Python case-sensitive — `True` మరియు `False` లో మొదటి letter capital ఉండాలి.",
      },
    ],
    memoryNotes: {
      oneLineTelugu: "Variable = Labeled Box. Data type = లోపల ఉన్న value category.",
      keyPoints: ["str uses quotes", "int is whole number", "float has decimal", "bool is True/False"],
      memoryTrick: "No spaces in variable names — use underscore `my_score`.",
    },
    quickRevision: ["= assigns value", "type(x) checks data type", "snake_case is Python standard"],
    codingChallenge: {
      title: "Update Your XP",
      instructions: "Create `xp = 100`. Add 50 to `xp`, then print `Total XP: 150`.",
      teluguHint: "`xp = xp + 50` రాసి f-string వాడండి.",
      starterCode: `xp = 100\n# Add 50 to xp and print result\n`,
      solutionCode: `xp = 100\nxp = xp + 50\nprint(f"Total XP: {xp}")`,
      expectedOutput: "Total XP: 150",
    },
    interviewQuestions: [
      {
        question: "What is dynamic typing in Python?",
        englishAnswer: "In Python, you do not declare variable types explicitly; types are associated with values and checked at runtime.",
        teluguTip: "Same variable ని తర్వాత వేరే type value కి reassign చేయవచ్చు అని explain చేయండి.",
      },
    ],
    practicalApplication: {
      title: "Every App Runs on Variables",
      telugu: "Swiggy cart total, WhatsApp unread count, Netflix user name — అన్నీ variables ఏ!",
      examples: ["Shopping cart prices", "User profile state", "Game scores & health bars"],
    },
    quizQuestionIds: ["q-var-1"],
    hasAudioScript: true,
    isPublished: true,
  },
  // World 2: Python Programming
  {
    id: "l-py-1",
    worldSlug: "python",
    moduleTitle: "Module 1: Python Basics",
    order: 1,
    title: "Python Syntax, Indentation & Strings",
    slug: "python-syntax-strings",
    level: "Beginner",
    durationMinutes: 9,
    xpReward: 55,
    objectives: [
      "Understand why indentation matters in Python.",
      "Use f-strings for clean output formatting.",
      "Apply string methods like .upper(), .lower(), and .strip().",
    ],
    teluguExplanationParagraphs: [
      "C, Java లాంటి languages లో code blocks కోసం curly braces `{}` వాడతారు. కానీ Python లో clean గా కనిపించడానికి **Indentation (4 spaces)** వాడతారు!",
      "Text data ని Python లో Strings అంటారు. Single quotes లేదా double quotes రెండిట్లోనూ రాయవచ్చు. String లో variables mix చేయడానికి `f\"...\"` (f-string) అనే super shortcut ఉంది.",
    ],
    englishDefinition:
      "Python uses significant whitespace (indentation) to define code blocks. Strings are immutable sequences of Unicode characters supporting slicing, formatting, and built-in methods.",
    realLifeAnalogy: {
      title: "Paragraph Bullet Indentation",
      teluguStory:
        "Notebook లో main heading కింద sub-points ని కొంచెం లోపలికి రాస్తాం కదా? Python indentation సరిగ్గా అదే — ఏ lines ఒక block కి చెందుతాయో clear గా చూపిస్తుంది.",
      mapping: [
        { realWorld: "Sub-bullets under heading", programming: "4-space indented block" },
        { realWorld: "Fill-in-the-blank template", programming: 'f"Hello {name}"' },
      ],
    },
    diagramType: "memory-box",
    stepByStep: [
      { step: 1, title: "Store text in quotes", telugu: 'name = "codeverse telugu"' },
      { step: 2, title: "Transform with methods", telugu: "`name.upper()` లేదా `name.title()` call చేయండి." },
      { step: 3, title: "Format with f-string", telugu: '`f"Welcome to {name.title()}"`' },
    ],
    codeExample: {
      language: "python",
      code: `name = "  codeverse  "
clean = name.strip().title()
lang = "Telugu"

print(f"Welcome to {clean}!")
print(f"Learn in {lang}, build in English.")`,
      output: "Welcome to Codeverse!\nLearn in Telugu, build in English.",
    },
    lineByLine: [
      { line: "1", code: 'name = "  codeverse  "', telugu: "Extra spaces తో ఉన్న string." },
      { line: "2", code: "clean = name.strip().title()", telugu: "`strip()` spaces తీస్తుంది, `title()` first letter capital చేస్తుంది." },
      { line: "5", code: 'print(f"Welcome to {clean}!")', telugu: "f-string లోపల `{clean}` value automatically insert అవుతుంది." },
    ],
    commonMistakes: [
      {
        title: "Forgetting the `f` before quotes",
        wrongCode: 'print("Hello {name}")',
        rightCode: 'print(f"Hello {name}")',
        teluguWhy: "`f` లేకపోతే `{name}` literal text గానే print అవుతుంది.",
      },
    ],
    memoryNotes: {
      oneLineTelugu: "Python uses 4 spaces for blocks and f-strings for clean text formatting.",
      keyPoints: ["Indentation defines scope", "Strings are immutable", "f-strings embed variables cleanly"],
      memoryTrick: "f = Format! Always check `f\"...\"`.",
    },
    quickRevision: ["4 spaces = 1 indent", ".strip() removes outer spaces", ".upper() / .lower() change case"],
    codingChallenge: {
      title: "Format a Greeting",
      instructions: "Given `city = 'hyderabad'`, print: `Hello from HYDERABAD` using `.upper()` and an f-string.",
      teluguHint: '`f"Hello from {city.upper()}"` వాడండి.',
      starterCode: `city = "hyderabad"\n# print formatted greeting\n`,
      solutionCode: `city = "hyderabad"\nprint(f"Hello from {city.upper()}")`,
      expectedOutput: "Hello from HYDERABAD",
    },
    interviewQuestions: [
      {
        question: "Are Python strings mutable or immutable?",
        englishAnswer: "Strings are immutable; methods like `.upper()` return a new string rather than modifying the original string in place.",
        teluguTip: "Immutable అంటే create చేసిన తర్వాత అదే object ని modify చేయలేం.",
      },
    ],
    practicalApplication: {
      title: "Cleaning User Input",
      telugu: "Login forms లో emails ని `.strip().lower()` తో clean చేయడం ప్రతి real app లో చేస్తారు.",
      examples: ["Email normalization", "Generating AI prompts dynamically", "Log formatting"],
    },
    quizQuestionIds: ["q-fund-3"],
    hasAudioScript: true,
    isPublished: true,
  },
  {
    id: "l-py-2",
    worldSlug: "python",
    moduleTitle: "Module 2: Collections",
    order: 2,
    title: "Lists, Tuples, Sets & Dictionaries",
    slug: "python-collections",
    level: "Beginner",
    durationMinutes: 12,
    xpReward: 70,
    objectives: [
      "Store multiple items in Lists and access them with 0-based indexing.",
      "Choose between List, Tuple, Set, and Dictionary.",
      "Modify lists with .append() and read dict values by key.",
    ],
    teluguExplanationParagraphs: [
      "100 students marks store చేయడానికి 100 variables రాయలేం కదా! అందుకే Python Collections వాడతాం.",
      "**List** `[]` అనేది ordered, changeable collection (shopping list లాగా). **Tuple** `()` అనేది locked list — change చేయలేం (coordinates లాగా).",
      "**Dictionary** `{key: value}` అనేది phonebook లాంటిది — name (key) ఇస్తే instant గా phone number (value) దొరుకుతుంది!",
    ],
    englishDefinition:
      "Python provides four primary built-in collections: Lists (ordered, mutable), Tuples (ordered, immutable), Sets (unordered, unique), and Dictionaries (key-value mappings).",
    realLifeAnalogy: {
      title: "Everyday Storage Helpers",
      teluguStory:
        "Grocery list మార్చుకోవచ్చు = **List**. Birth date మార్చలేం = **Tuple**. Phonebook (Name -> Number) = **Dictionary**.",
      mapping: [
        { realWorld: "Shopping list", programming: "List ['milk', 'bread']" },
        { realWorld: "Fixed GPS location", programming: "Tuple (17.38, 78.48)" },
        { realWorld: "Phone contacts", programming: 'Dict {"Sai": "9848..."}' },
      ],
    },
    diagramType: "list-grid",
    stepByStep: [
      { step: 1, title: "Remember 0-based indexing", telugu: "First item ఎప్పుడూ index `0` లో ఉంటుంది." },
      { step: 2, title: "Add items with append", telugu: "`items.append('new')` list చివరలో add చేస్తుంది." },
      { step: 3, title: "Lookup by key in dict", telugu: "`student['name']` తో value direct గా వస్తుంది." },
    ],
    codeExample: {
      language: "python",
      code: `fruits = ["mango", "banana", "apple"]
fruits.append("orange")
print("Second fruit:", fruits[1])
print("Total fruits:", len(fruits))

student = {"name": "Kavya", "score": 94}
print("Student:", student["name"], "-", student["score"])`,
      output: "Second fruit: banana\nTotal fruits: 4\nStudent: Kavya - 94",
    },
    lineByLine: [
      { line: "1", code: 'fruits = ["mango", "banana", "apple"]', telugu: "3 items ఉన్న List create చేశాం." },
      { line: "2", code: 'fruits.append("orange")', telugu: "చివరలో 'orange' add అయ్యింది." },
      { line: "3", code: "print('Second fruit:', fruits[1])", telugu: "Index 0 = mango, Index 1 = banana." },
      { line: "6", code: 'student = {"name": "Kavya", "score": 94}', telugu: "Key-value pairs తో Dictionary create చేశాం." },
    ],
    commonMistakes: [
      {
        title: "Using index 1 for the first item",
        wrongCode: "fruits[1]  # Expecting 'mango'",
        rightCode: "fruits[0]  # Gives 'mango'",
        teluguWhy: "Programming లో counting ఎప్పుడూ 0 నుండే మొదలవుతుంది!",
      },
    ],
    memoryNotes: {
      oneLineTelugu: "List = [], Tuple = (), Dict = {k: v}. Indexing starts at 0.",
      keyPoints: ["Lists are mutable", "Tuples are immutable", "Dicts map keys to values"],
      memoryTrick: "First element = [0], Last element = [-1].",
    },
    quickRevision: ["len(x) counts items", ".append() adds to list", "dict keys must be unique"],
    codingChallenge: {
      title: "Add & Print Last Score",
      instructions: "Given `scores = [70, 85]`, append `95`, then print the last score using `scores[-1]`.",
      teluguHint: "`scores.append(95)` తర్వాత `print(scores[-1])`.",
      starterCode: `scores = [70, 85]\n# append 95 and print last score\n`,
      solutionCode: `scores = [70, 85]\nscores.append(95)\nprint(scores[-1])`,
      expectedOutput: "95",
    },
    interviewQuestions: [
      {
        question: "What is the key difference between a list and a tuple?",
        englishAnswer: "Lists are mutable (can be modified after creation), whereas tuples are immutable and generally slightly faster and safer for fixed data.",
        teluguTip: "Hashable/dictionary keys గా tuple వాడవచ్చు, list వాడలేం అని bonus point చెప్పండి.",
      },
    ],
    practicalApplication: {
      title: "JSON APIs Are Lists + Dicts",
      telugu: "Web & AI apps లో server నుండి వచ్చే JSON data Python లో Lists మరియు Dictionaries గానే handle అవుతుంది.",
      examples: ["User profiles from database", "Product catalogs", "LLM chat message arrays"],
    },
    quizQuestionIds: ["q-py-1"],
    hasAudioScript: true,
    isPublished: true,
  },
  {
    id: "l-py-3",
    worldSlug: "python",
    moduleTitle: "Module 3: Control Flow",
    order: 3,
    title: "Conditional Statements (if, elif, else)",
    slug: "python-conditionals",
    level: "Beginner",
    durationMinutes: 9,
    xpReward: 60,
    objectives: [
      "Control program flow using if, elif, and else.",
      "Combine conditions with and, or, and not.",
      "Avoid common comparison bugs (= vs ==).",
    ],
    teluguExplanationParagraphs: [
      "Real life లో మనం ప్రతి నిమిషం decisions తీసుకుంటాం — వర్షం పడితే umbrella తీసుకుంటాం, లేదంటే లేదు. Programming లో ఇదే పని `if / elif / else` చేస్తుంది.",
      "Python top నుండి bottom కి conditions check చేస్తుంది. ఏ condition మొదటిసారి `True` అవుతుందో ఆ block మాత్రమే run అవుతుంది, మిగిలినవి skip అవుతాయి.",
    ],
    englishDefinition:
      "Conditional statements execute different code blocks depending on whether specified Boolean expressions evaluate to True or False.",
    realLifeAnalogy: {
      title: "Traffic Signal Decision",
      teluguStory:
        "`if` light Red -> Stop! `elif` light Yellow -> Slow down! `else` -> Go!",
      mapping: [
        { realWorld: "Check Red", programming: 'if signal == "red":' },
        { realWorld: "Else check Yellow", programming: 'elif signal == "yellow":' },
        { realWorld: "Otherwise", programming: "else:" },
      ],
    },
    diagramType: "if-else",
    stepByStep: [
      { step: 1, title: "Write condition with ==", telugu: "Equality check కోసం ఎప్పుడూ `==` వాడండి." },
      { step: 2, title: "End with colon :", telugu: "Header చివర `:` తప్పనిసరి." },
      { step: 3, title: "Indent body 4 spaces", telugu: "ఆ condition లోపల run అవ్వాల్సిన lines indent చేయండి." },
    ],
    codeExample: {
      language: "python",
      code: `marks = 82

if marks >= 90:
    print("Grade: A+")
elif marks >= 75:
    print("Grade: A")
else:
    print("Grade: B")`,
      output: "Grade: A",
    },
    lineByLine: [
      { line: "1", code: "marks = 82", telugu: "Student marks 82 store చేశాం." },
      { line: "3", code: "if marks >= 90:", telugu: "82 >= 90 False కాబట్టి skip అవుతుంది." },
      { line: "5", code: "elif marks >= 75:", telugu: "82 >= 75 True! లోపలి `print` run అవుతుంది." },
      { line: "7", code: "else:", telugu: "ఇప్పటికే match దొరికింది కాబట్టి `else` skip అవుతుంది." },
    ],
    commonMistakes: [
      {
        title: "Using single `=` inside `if`",
        wrongCode: "if age = 18:",
        rightCode: "if age == 18:",
        teluguWhy: "`=` assignment కి, `==` comparison కి వాడతాం.",
      },
    ],
    memoryNotes: {
      oneLineTelugu: "if = first check, elif = backup check, else = fallback.",
      keyPoints: ["Only first True branch runs", "Use == for equality", "and requires both True, or requires one True"],
      memoryTrick: "Ask a Yes/No question -> get True/False -> branch!",
    },
    quickRevision: ["if -> elif -> else", "Colon + 4 spaces required", "Use == not ="],
    codingChallenge: {
      title: "Even or Odd Checker",
      instructions: "Given `num = 14`, print `Even` if `num % 2 == 0` else print `Odd`.",
      teluguHint: "Modulo `%` operator reminder ఇస్తుంది. `14 % 2` is `0`.",
      starterCode: `num = 14\n# Check even or odd below\n`,
      solutionCode: `num = 14\nif num % 2 == 0:\n    print("Even")\nelse:\n    print("Odd")`,
      expectedOutput: "Even",
    },
    interviewQuestions: [
      {
        question: "What is the difference between `if...if` and `if...elif`?",
        englishAnswer: "Separate `if` statements are all evaluated independently, while `elif` executes only if all preceding `if`/`elif` conditions were False.",
        teluguTip: "Mutual exclusion (ఒకే branch run అవ్వాలి) కావాలంటే `elif` వాడండి.",
      },
    ],
    practicalApplication: {
      title: "Auth & Access Checks",
      telugu: "User login అయ్యాడా? Admin role ఉందా? Balance సరిపోతుందా? ప్రతి validation `if/else` ఏ!",
      examples: ["Coupon validation", "Password strength checks", "Role-based access"],
    },
    quizQuestionIds: ["q-py-2", "q-bug-1"],
    hasAudioScript: true,
    isPublished: true,
  },
  {
    id: "l-py-4",
    worldSlug: "python",
    moduleTitle: "Module 3: Control Flow",
    order: 4,
    title: "Loops (for & while)",
    slug: "python-loops",
    level: "Beginner",
    durationMinutes: 11,
    xpReward: 65,
    objectives: [
      "Repeat tasks cleanly with for loops and range().",
      "Use while loops for condition-based repetition.",
      "Control loops using break and accumulators.",
    ],
    teluguExplanationParagraphs: [
      "1 నుండి 100 వరకు numbers print చేయాలంటే 100 సార్లు `print()` రాస్తామా? అస్సలు కాదు! ఒకే పనిని repeat చేయడానికి **Loops** వాడతాం.",
      "ఎన్ని సార్లు repeat చేయాలో ముందే తెలిస్తే (లేదా list లోని ప్రతి item మీద వెళ్ళాలంటే) **`for` loop** best. ఒక condition True ఉన్నంత వరకు run చేయాలంటే **`while` loop** వాడతాం.",
    ],
    englishDefinition:
      "Loops allow a block of code to execute repeatedly. `for` loops iterate over sequences, while `while` loops repeat as long as a condition evaluates to True.",
    realLifeAnalogy: {
      title: "Playlist Repeat Mode",
      teluguStory:
        "ఒక 5-song playlist లో ప్రతి పాట play చేయడం `for` loop. Battery > 10% ఉన్నంత వరకు music play చేయడం `while` loop!",
      mapping: [
        { realWorld: "Play each song in album", programming: "for song in album:" },
        { realWorld: "Play while battery > 10%", programming: "while battery > 10:" },
      ],
    },
    diagramType: "loop",
    stepByStep: [
      { step: 1, title: "Initialize accumulator", telugu: "Sum కావాలంటే `total = 0` ముందుగా పెట్టండి." },
      { step: 2, title: "Write loop header", telugu: "`for i in range(1, 6):` (1 నుండి 5 వరకు)." },
      { step: 3, title: "Update inside loop", telugu: "`total += i` ప్రతి round లో add చేస్తుంది." },
    ],
    codeExample: {
      language: "python",
      code: `total = 0
for i in range(1, 6):
    total += i
    print("Round", i, "-> total:", total)

print("Final Sum:", total)`,
      output: "Round 1 -> total: 1\nRound 2 -> total: 3\nRound 3 -> total: 6\nRound 4 -> total: 10\nRound 5 -> total: 15\nFinal Sum: 15",
    },
    lineByLine: [
      { line: "1", code: "total = 0", telugu: "Sum store చేయడానికి starting value 0." },
      { line: "2", code: "for i in range(1, 6):", telugu: "`i` value 1, 2, 3, 4, 5 అవుతుంది (6 excluded!)." },
      { line: "3", code: "total += i", telugu: "`total = total + i` కి short form." },
      { line: "6", code: "print('Final Sum:', total)", telugu: "Loop అయిపోయాక final sum 15 print అవుతుంది." },
    ],
    commonMistakes: [
      {
        title: "Forgetting range() excludes stop value",
        wrongCode: "range(1, 5)  # Expecting 5 to be included",
        rightCode: "range(1, 6)  # Produces 1, 2, 3, 4, 5",
        teluguWhy: "Python లో `range(start, stop)` ఎప్పుడూ `stop - 1` దగ్గరే ఆగుతుంది.",
      },
    ],
    memoryNotes: {
      oneLineTelugu: "Know count -> `for`. Condition-based -> `while`. `range(1, 6)` stops at 5.",
      keyPoints: ["range(start, stop) excludes stop", "break exits early", "Prevent infinite while loops"],
      memoryTrick: "Stop means 'stop BEFORE this number'.",
    },
    quickRevision: ["for x in list", "range(n) gives 0..n-1", "while condition:"],
    codingChallenge: {
      title: "Sum 1 to 10",
      instructions: "Use a `for` loop with `range(1, 11)` to compute and print the sum of 1 through 10 (55).",
      teluguHint: "`total = 0` పెట్టుకుని ప్రతి `n` ని add చేయండి.",
      starterCode: `total = 0\nfor n in range(1, 11):\n    # add n to total\n    pass\nprint(total)\n`,
      solutionCode: `total = 0\nfor n in range(1, 11):\n    total += n\nprint(total)`,
      expectedOutput: "55",
    },
    interviewQuestions: [
      {
        question: "What causes an infinite loop and how do you prevent it?",
        englishAnswer: "An infinite loop occurs when the termination condition never becomes False. Ensure loop state variables progress toward the exit condition.",
        teluguTip: "`while` loop లో counter increment చేయడం మర్చిపోవద్దు!",
      },
    ],
    practicalApplication: {
      title: "Processing Thousands of Records",
      telugu: "Emails పంపడం, AI training epochs run చేయడం, CSV rows read చేయడం — అన్నీ loops ఏ.",
      examples: ["Batch processing data", "Rendering feeds", "ML training epochs"],
    },
    quizQuestionIds: ["q-py-3"],
    hasAudioScript: true,
    isPublished: true,
  },
  {
    id: "l-py-5",
    worldSlug: "python",
    moduleTitle: "Module 4: Reusable Code",
    order: 5,
    title: "Functions, Parameters & Return Values",
    slug: "python-functions",
    level: "Beginner",
    durationMinutes: 11,
    xpReward: 70,
    objectives: [
      "Define reusable functions with `def`.",
      "Pass parameters and receive outputs using `return`.",
      "Know the crucial difference between `print()` and `return`.",
    ],
    teluguExplanationParagraphs: [
      "ఒకే logic ని program లో 10 చోట్ల మళ్ళీ మళ్ళీ copy-paste చేస్తే bugs వస్తాయి. దానికి solution **Function**!",
      "Function అంటే ఒక mini-machine: దానికి input (**parameters**) ఇస్తే, లోపల work చేసి output (**return value**) తిరిగి ఇస్తుంది. ఒక్కసారి రాసి ఎన్నిసార్లైనా call చేసుకోవచ్చు.",
    ],
    englishDefinition:
      "A function is a named, reusable block of code designed to perform a specific task, accept input parameters, and optionally return a value to its caller.",
    realLifeAnalogy: {
      title: "Mixer Grinder Machine",
      teluguStory:
        "Fruits (arguments) ని mixer (function) లో వేస్తే, grind చేసి juice (return value) ఇస్తుంది. ప్రతిసారి కొత్త machine కొనక్కర్లేదు — మళ్ళీ మళ్ళీ reuse చేస్తాం!",
      mapping: [
        { realWorld: "Fruits put in", programming: "Parameters / Arguments" },
        { realWorld: "Blending work", programming: "Function body" },
        { realWorld: "Juice received", programming: "return value" },
      ],
    },
    diagramType: "function",
    stepByStep: [
      { step: 1, title: "Define with `def`", telugu: "`def greet(name):`" },
      { step: 2, title: "Compute & return", telugu: "`return f'Hi {name}'`" },
      { step: 3, title: "Call the function", telugu: "`msg = greet('Sai')` అని use చేయండి." },
    ],
    codeExample: {
      language: "python",
      code: `def calculate_discount(price, percent):
    saved = price * (percent / 100)
    return price - saved

final_price = calculate_discount(1000, 15)
print("Final price:", final_price)`,
      output: "Final price: 850",
    },
    lineByLine: [
      { line: "1", code: "def calculate_discount(price, percent):", telugu: "2 parameters తీసుకునే function define చేశాం." },
      { line: "2", code: "saved = price * (percent / 100)", telugu: "Discount amount calculate చేశాం." },
      { line: "3", code: "return price - saved", telugu: "Final amount ని బయటికి return చేస్తున్నాం." },
      { line: "5", code: "final_price = calculate_discount(1000, 15)", telugu: "Function ని call చేసి result store చేశాం." },
    ],
    commonMistakes: [
      {
        title: "Using print() when caller expects return",
        wrongCode: "def add(a, b):\n    print(a + b)\nx = add(2, 3)  # x is None!",
        rightCode: "def add(a, b):\n    return a + b\nx = add(2, 3)  # x is 5!",
        teluguWhy: "Value ని వేరే calculation లో వాడాలంటే `return` తప్పనిసరి.",
      },
    ],
    memoryNotes: {
      oneLineTelugu: "Function = Write once, call anywhere. Always prefer `return` for reusable logic.",
      keyPoints: ["DRY: Don't Repeat Yourself", "return exits the function", "print displays only"],
      memoryTrick: "print = show on TV, return = hand over cash.",
    },
    quickRevision: ["def name(params):", "return sends value back", "Call with name(args)"],
    codingChallenge: {
      title: "Square Function",
      instructions: "Write a function `square(n)` that returns `n * n`, then print `square(7)`.",
      teluguHint: "`def square(n): return n * n`",
      starterCode: `def square(n):\n    # return square of n\n    pass\n\nprint(square(7))\n`,
      solutionCode: `def square(n):\n    return n * n\n\nprint(square(7))`,
      expectedOutput: "49",
    },
    interviewQuestions: [
      {
        question: "Difference between parameters and arguments?",
        englishAnswer: "Parameters are the variable names listed in the function definition; arguments are the actual values passed when calling the function.",
        teluguTip: "Definition లో ఉండేవి Parameters, Call లో ఇచ్చేవి Arguments.",
      },
    ],
    practicalApplication: {
      title: "Modular Software Engineering",
      telugu: "Clean apps అన్నీ చిన్న, readable, testable functions తోనే తయారవుతాయి.",
      examples: ["Tax calculators", "API helper utilities", "Reusable ML preprocessing steps"],
    },
    quizQuestionIds: ["q-py-4"],
    hasAudioScript: true,
    isPublished: true,
  },
  // Flagship Lessons across OOP, DSA, Databases, and GenAI
  {
    id: "l-oop-1",
    worldSlug: "oop",
    moduleTitle: "Module 1: OOP Foundations",
    order: 1,
    title: "Classes, Objects, Constructors & self",
    slug: "oop-classes-objects",
    level: "Intermediate",
    durationMinutes: 12,
    xpReward: 80,
    objectives: [
      "Understand Class vs Object with real-world blueprints.",
      "Initialize state using `__init__`.",
      "Explain why `self` is passed to instance methods.",
    ],
    teluguExplanationParagraphs: [
      "**Class** అనేది ఒక house blueprint (design). **Object** అనేది ఆ blueprint ఉపయోగించి కట్టిన real house! ఒకే blueprint నుండి 10 వేర్వేరు houses కట్టొచ్చు.",
      "Python లో object create అయిన వెంటనే `__init__` (constructor) automatically run అయ్యి ఆ object data ని setup చేస్తుంది. **`self`** అంటే 'ఇది ప్రస్తుత object' అని refer చేసే handle.",
    ],
    englishDefinition:
      "A class is a blueprint defining attributes and methods, while an object is an instance created from that class. `self` references the current instance inside methods.",
    realLifeAnalogy: {
      title: "Car Blueprint vs Real Cars",
      teluguStory:
        "Car design paper (Class) లో color, speed ఉంటాయి. ఆ design తో తయారైన Red Car & Blue Car రెండు separate Objects!",
      mapping: [
        { realWorld: "Car Blueprint", programming: "class Car:" },
        { realWorld: "Red Car, Blue Car", programming: "car1, car2 instances" },
        { realWorld: "This specific car", programming: "self" },
      ],
    },
    diagramType: "oop-blueprint",
    stepByStep: [
      { step: 1, title: "Define class", telugu: "`class Student:` Capital letter తో start చేయండి." },
      { step: 2, title: "Add __init__", telugu: "Attributes ని `self.name = name` అని set చేయండి." },
      { step: 3, title: "Create objects", telugu: "`s1 = Student('Sai')`." },
    ],
    codeExample: {
      language: "python",
      code: `# Standard Python 3 OOP Example (run in external sandbox or local Python)
class Student:
    def __init__(self, name, track):
        self.name = name
        self.track = track

    def intro(self):
        return f"Hi, I am {self.name} learning {self.track}"

s1 = Student("Haritha", "Python")
print(s1.intro())`,
      output: "Hi, I am Haritha learning Python",
    },
    lineByLine: [
      { line: "2", code: "class Student:", telugu: "Student అనే blueprint define చేశాం." },
      { line: "3", code: "def __init__(self, name, track):", telugu: "Constructor — object create కాగానే run అవుతుంది." },
      { line: "4-5", code: "self.name = name", telugu: "ఆ object కి own data attach చేశాం." },
      { line: "10", code: 's1 = Student("Haritha", "Python")', telugu: "Real object instance create చేశాం." },
    ],
    commonMistakes: [
      {
        title: "Forgetting `self` in method definition",
        wrongCode: "def intro(): return self.name",
        rightCode: "def intro(self): return self.name",
        teluguWhy: "Instance method లో first parameter ఎప్పుడూ `self` ఉండాలి.",
      },
    ],
    memoryNotes: {
      oneLineTelugu: "Class = Blueprint, Object = Real Instance, self = Current Object.",
      keyPoints: ["4 OOP pillars: Encapsulation, Inheritance, Polymorphism, Abstraction", "__init__ runs automatically"],
      memoryTrick: "Cookie cutter = Class, Cookies = Objects.",
    },
    quickRevision: ["class Name:", "def __init__(self, ...)", "self binds instance state"],
    codingChallenge: {
      title: "Concept Check in Python",
      instructions: "Simulate an object using a dictionary `student = {'name': 'Ravi', 'track': 'OOP'}` and print `Ravi - OOP`.",
      teluguHint: "`print(student['name'], '-', student['track'])`",
      starterCode: `student = {"name": "Ravi", "track": "OOP"}\n# Print: Ravi - OOP\n`,
      solutionCode: `student = {"name": "Ravi", "track": "OOP"}\nprint(f"{student['name']} - {student['track']}")`,
      expectedOutput: "Ravi - OOP",
    },
    interviewQuestions: [
      {
        question: "What are the four pillars of OOP?",
        englishAnswer: "Encapsulation, Inheritance, Polymorphism, and Abstraction.",
        teluguTip: "ప్రతి pillar కి ఒక simple real-life example (e.g., ATM for Abstraction) సిద్ధంగా ఉంచండి.",
      },
    ],
    practicalApplication: {
      title: "Clean Enterprise Architecture",
      telugu: "Django, FastAPI models, PyTorch `nn.Module` అన్నీ OOP classes పైనే build చేశారు.",
      examples: ["PyTorch neural networks", "Game characters & enemies", "E-commerce User/Order models"],
    },
    quizQuestionIds: ["q-oop-1"],
    hasAudioScript: true,
    isPublished: true,
  },
  {
    id: "l-dsa-1",
    worldSlug: "dsa",
    moduleTitle: "Module 1: Complexity Analysis",
    order: 1,
    title: "Time Complexity & Big O Notation",
    slug: "big-o-notation",
    level: "Intermediate",
    durationMinutes: 12,
    xpReward: 85,
    objectives: [
      "Measure how code scales as input size `n` grows.",
      "Recognize O(1), O(log n), O(n), and O(n²).",
      "Understand why Binary Search beats Linear Search.",
    ],
    teluguExplanationParagraphs: [
      "రెండు programs ఒకే output ఇచ్చినా, 10 లక్షల users ఉన్నప్పుడు ఏది fast గా పనిచేస్తుందో చెప్పే scale ఏ **Big O Notation**!",
      "**O(1)** అంటే instant. **O(log n)** అంటే ప్రతి step లో సగం work తగ్గిపోతుంది (dictionary లో word వెతకడం లాగా). **O(n)** అంటే ప్రతి item check చేయాలి. **O(n²)** అంటే nested loops — large data కి slow!",
    ],
    englishDefinition:
      "Big O notation mathematically characterizes the worst-case growth rate of an algorithm's execution time or memory usage as input size `n` approaches infinity.",
    realLifeAnalogy: {
      title: "Finding a Name in a Phonebook",
      teluguStory:
        "మొదటి page నుండి ఒక్కో పేరు చూస్తే O(n). పుస్తకాన్ని middle లో తెరిచి సగం-సగం skip చేస్తూ వెతికితే O(log n)!",
      mapping: [
        { realWorld: "Check page 1 directly", programming: "O(1)" },
        { realWorld: "Open middle & halve", programming: "O(log n) Binary Search" },
        { realWorld: "Scan every single name", programming: "O(n) Linear Search" },
      ],
    },
    diagramType: "big-o",
    stepByStep: [
      { step: 1, title: "Count loops over n", telugu: "Single loop -> O(n). Nested loop -> O(n²)." },
      { step: 2, title: "Drop constants", telugu: "O(2n) ని ఎప్పుడూ O(n) గానే simplify చేస్తాం." },
      { step: 3, title: "Optimize lookup", telugu: "Repeated searches కోసం Hash Map (dict) వాడితే O(1)!" },
    ],
    codeExample: {
      language: "python",
      code: `def binary_search(arr, target):
    low = 0
    high = len(arr) - 1
    while low <= high:
        mid = (low + high) // 2
        if arr[mid] == target:
            return mid
        elif arr[mid] < target:
            low = mid + 1
        else:
            high = mid - 1
    return -1

nums = [10, 20, 30, 40, 50, 60, 70]
print("Found at index:", binary_search(nums, 50))`,
      output: "Found at index: 4",
    },
    lineByLine: [
      { line: "2-3", code: "low = 0 / high = len(arr) - 1", telugu: "Search space start & end pointers." },
      { line: "5", code: "mid = (low + high) // 2", telugu: "Exact middle index calculate చేస్తున్నాం." },
      { line: "8-11", code: "low = mid + 1 / high = mid - 1", telugu: "ప్రతి step లో సగం array ని skip చేస్తున్నాం!" },
    ],
    commonMistakes: [
      {
        title: "Using Binary Search on an unsorted list",
        wrongCode: "binary_search([5, 1, 9, 2], 9)",
        rightCode: "binary_search([1, 2, 5, 9], 9)",
        teluguWhy: "Array sorted లేకపోతే middle comparison logic పనిచేయదు!",
      },
    ],
    memoryNotes: {
      oneLineTelugu: "O(1) instant < O(log n) super fast < O(n) linear < O(n²) slow.",
      keyPoints: ["Binary search requires sorted data", "Dict lookup is O(1) average", "Drop constants in Big O"],
      memoryTrick: "Halving every step = log n!",
    },
    quickRevision: ["O(1): array[0]", "O(log n): binary search", "O(n): 1 loop", "O(n²): nested loops"],
    codingChallenge: {
      title: "Find Index of 70",
      instructions: "Run binary search style logic or loop to print the index of `70` in `[10, 30, 50, 70, 90]`.",
      teluguHint: "index `0, 1, 2, 3, 4` -> 70 is at index 3.",
      starterCode: `nums = [10, 30, 50, 70, 90]\ntarget = 70\nfor i in range(len(nums)):\n    if nums[i] == target:\n        print(i)\n`,
      solutionCode: `nums = [10, 30, 50, 70, 90]\ntarget = 70\nfor i in range(len(nums)):\n    if nums[i] == target:\n        print(i)`,
      expectedOutput: "3",
    },
    interviewQuestions: [
      {
        question: "Why is O(n log n) better than O(n²)?",
        englishAnswer: "As n grows large (e.g., 100,000 items), n log n grows much slower (~1.7M ops) compared to n² (10B ops).",
        teluguTip: "Small n వద్ద కాదు, large scale వద్ద Big O difference HUGE గా ఉంటుంది.",
      },
    ],
    practicalApplication: {
      title: "Scalable Backend Engineering",
      telugu: "Databases indexes (B-Trees) O(log n) లో search చేస్తాయి కాబట్టే millions of rows milliseconds లో వస్తాయి.",
      examples: ["Database indexing", "Autocomplete tries", "Route finding (GPS)"],
    },
    quizQuestionIds: ["q-dsa-1"],
    hasAudioScript: true,
    isPublished: true,
  },
  {
    id: "l-db-1",
    worldSlug: "databases",
    moduleTitle: "Module 1: Relational SQL",
    order: 1,
    title: "SQL SELECT, WHERE & JOINS",
    slug: "sql-joins-fundamentals",
    level: "Intermediate",
    durationMinutes: 10,
    xpReward: 75,
    objectives: [
      "Understand tables, primary keys, and foreign keys.",
      "Filter rows using WHERE and sort with ORDER BY.",
      "Combine tables with INNER JOIN and LEFT JOIN.",
    ],
    teluguExplanationParagraphs: [
      "Database అంటే organized digital Excel sheets లాంటి tables group. ప్రతి row ని uniquely identify చేసే column ఏ **Primary Key** (e.g., `user_id`).",
      "రెండు tables ని connect చేయాలంటే **Foreign Key** వాడతాం. ఆ connected tables నుండి common data combine చేసి తెచ్చుకోవడమే **SQL JOIN**!",
    ],
    englishDefinition:
      "SQL JOIN clauses combine rows from two or more relational tables based on a related column (typically matching a foreign key to a primary key).",
    realLifeAnalogy: {
      title: "Students Table & Marks Table",
      teluguStory:
        "ఒక sheet లో roll_no -> Name ఉంది. ఇంకో sheet లో roll_no -> Marks ఉంది. Roll_no తో ఆ రెండు sheets కలపడమే INNER JOIN!",
      mapping: [
        { realWorld: "Unique Roll Number", programming: "PRIMARY KEY" },
        { realWorld: "Roll No in Marks sheet", programming: "FOREIGN KEY" },
        { realWorld: "Matching both sheets", programming: "INNER JOIN" },
      ],
    },
    diagramType: "sql-join",
    stepByStep: [
      { step: 1, title: "SELECT columns", telugu: "ఏ data కావాలో specify చేయండి." },
      { step: 2, title: "JOIN ON key", telugu: "Match అయ్యే ID columns ని `ON` తో link చేయండి." },
      { step: 3, title: "Filter with WHERE", telugu: "అవసరమైన rows మాత్రమే filter చేయండి." },
    ],
    codeExample: {
      language: "sql",
      code: `SELECT s.name, p.xp_total
FROM students s
INNER JOIN progress p ON s.id = p.student_id
WHERE p.xp_total >= 500
ORDER BY p.xp_total DESC;`,
      output: "name        | xp_total\n------------+---------\nSai Kiran   | 640\nHaritha     | 580",
    },
    lineByLine: [
      { line: "1", code: "SELECT s.name, p.xp_total", telugu: "Student name & XP columns మాత్రమే fetch చేస్తున్నాం." },
      { line: "3", code: "INNER JOIN progress p ON s.id = p.student_id", telugu: "రెండు tables లో common ID ఉన్న rows join అవుతాయి." },
      { line: "4-5", code: "WHERE ... ORDER BY ... DESC", telugu: "500+ XP ఉన్నవాళ్ళని top-to-bottom sort చేశాం." },
    ],
    commonMistakes: [
      {
        title: "Using SELECT * in production APIs",
        wrongCode: "SELECT * FROM users;",
        rightCode: "SELECT id, name, email FROM users;",
        teluguWhy: "Sensitive columns (password hashes) మరియు unnecessary data leak కాకుండా explicit columns వాడండి.",
      },
    ],
    memoryNotes: {
      oneLineTelugu: "INNER JOIN = match in both tables. LEFT JOIN = all from left + matches from right.",
      keyPoints: ["Primary key is unique", "Foreign key links tables", "Indexes speed up WHERE/JOIN"],
      memoryTrick: "Always index your foreign keys!",
    },
    quickRevision: ["SELECT / FROM / WHERE", "INNER vs LEFT JOIN", "ACID transactions"],
    codingChallenge: {
      title: "Python Query Simulation",
      instructions: "Print names of students with `xp >= 500` from the list of dicts.",
      teluguHint: "Loop through `rows` and check `if r['xp'] >= 500:`.",
      starterCode: `rows = [{"name": "Sai", "xp": 640}, {"name": "Teja", "xp": 290}]\nfor r in rows:\n    # print name if xp >= 500\n    pass\n`,
      solutionCode: `rows = [{"name": "Sai", "xp": 640}, {"name": "Teja", "xp": 290}]\nfor r in rows:\n    if r["xp"] >= 500:\n        print(r["name"])`,
      expectedOutput: "Sai",
    },
    interviewQuestions: [
      {
        question: "What is the difference between INNER JOIN and LEFT JOIN?",
        englishAnswer: "INNER JOIN returns only matching rows from both tables. LEFT JOIN returns all rows from the left table and matched rows (or NULL) from the right table.",
        teluguTip: "NULL values ఎప్పుడు వస్తాయో explain చేస్తే interviewer impressed అవుతారు.",
      },
    ],
    practicalApplication: {
      title: "Supabase & PostgreSQL Power",
      telugu: "CodeVerse database లో కూడా users, progress, lessons అన్నీ relational tables & foreign keys తోనే connect అయి ఉంటాయి.",
      examples: ["E-commerce orders + customers", "Analytics dashboards", "Auth & RBAC policies"],
    },
    quizQuestionIds: ["q-sql-1"],
    hasAudioScript: true,
    isPublished: true,
  },
  {
    id: "l-genai-1",
    worldSlug: "genai",
    moduleTitle: "Module 1: Modern AI Engineering",
    order: 1,
    title: "LLMs, Embeddings & RAG Architecture",
    slug: "rag-architecture",
    level: "Advanced",
    durationMinutes: 14,
    xpReward: 100,
    objectives: [
      "Understand tokens, embeddings, and vector databases.",
      "Design a complete Retrieval Augmented Generation (RAG) pipeline.",
      "Know when to use RAG vs Fine-Tuning.",
    ],
    teluguExplanationParagraphs: [
      "LLM (Large Language Model) trained data లో ఉన్న knowledge ఆధారంగా next token predict చేస్తుంది. కానీ మీ company private PDFs లేదా latest 2026 updates దానికి తెలియవు!",
      "అందుకే మనం **RAG (Retrieval Augmented Generation)** వాడతాం — అంటే exam లో LLM కి open-book reference ఇస్తున్నట్టే! ముందు మన documents ని vectors (embeddings) గా మార్చి Vector DB లో పెడతాం.",
      "User question అడిగినప్పుడు, semantic search ద్వారా most relevant 3 chunks ని తెచ్చి, ఆ context ని LLM prompt లో కలిపి accurate, grounded answer రప్పిస్తాం.",
    ],
    englishDefinition:
      "Retrieval Augmented Generation (RAG) is an AI architecture that retrieves relevant external documents using vector similarity search and supplies them as context to an LLM before generating a response.",
    realLifeAnalogy: {
      title: "Open-Book Exam Helper",
      teluguStory:
        "Memory తో answer రాయడం = Base LLM. ముందు textbook లో exact page వెతికి, అది చదివి answer రాయడం = RAG!",
      mapping: [
        { realWorld: "Textbook index", programming: "Vector Database" },
        { realWorld: "Relevant paragraphs found", programming: "Top-K retrieved chunks" },
        { realWorld: "Writing final answer", programming: "LLM generation" },
      ],
    },
    diagramType: "rag-flow",
    stepByStep: [
      { step: 1, title: "Chunk & Embed Docs", telugu: "Documents ని చిన్న chunks గా split చేసి vectors గా store చేయండి." },
      { step: 2, title: "Retrieve Top-K", telugu: "User query ని embed చేసి similar chunks fetch చేయండి." },
      { step: 3, title: "Generate Grounded Answer", telugu: "Chunks + Question ని LLM కి ఇచ్చి citations తో answer రాయండి." },
    ],
    codeExample: {
      language: "python",
      code: `def build_rag_prompt(context, question):
    return f"Context: {context}\\nQuestion: {question}\\nAnswer clearly:"

doc_chunk = "RAM is fast volatile working memory."
print(build_rag_prompt(doc_chunk, "What is RAM?"))`,
      output: "Context: RAM is fast volatile working memory.\nQuestion: What is RAM?\nAnswer clearly:",
    },
    lineByLine: [
      { line: "1-2", code: "def build_rag_prompt(...)", telugu: "Retrieved context మరియు user question కలిపే prompt helper." },
      { line: "4", code: "doc_chunk = ...", telugu: "Vector DB నుండి వచ్చిన sample knowledge chunk." },
      { line: "5", code: "print(...)", telugu: "LLM కి పంపే final grounded prompt preview." },
    ],
    commonMistakes: [
      {
        title: "Fine-tuning just to add changing facts",
        wrongCode: "# Re-training model every day for new PDFs",
        rightCode: "# Use RAG for dynamic knowledge; fine-tune for style/behavior",
        teluguWhy: "Facts మారుతూ ఉంటే RAG cheap, instant & accurate. Style/tone కోసం మాత్రమే fine-tune చేయండి.",
      },
    ],
    memoryNotes: {
      oneLineTelugu: "RAG = Search first (Vector DB), then Generate (LLM).",
      keyPoints: ["Reduces hallucinations", "Enables citations", "No expensive retraining"],
      memoryTrick: "R = Retrieve, A = Augment prompt, G = Generate answer.",
    },
    quickRevision: ["Tokens = text pieces", "Embeddings = meaning vectors", "RAG grounds LLM answers"],
    codingChallenge: {
      title: "Filter Relevant Chunk",
      instructions: "Given two chunks, print the one that contains the word `RAM`.",
      teluguHint: "Check `if 'RAM' in chunk:` inside a loop.",
      starterCode: `chunks = ["SSD stores files permanently.", "RAM is volatile working memory."]\nfor c in chunks:\n    if "RAM" in c:\n        print(c)\n`,
      solutionCode: `chunks = ["SSD stores files permanently.", "RAM is volatile working memory."]\nfor c in chunks:\n    if "RAM" in c:\n        print(c)`,
      expectedOutput: "RAM is volatile working memory.",
    },
    interviewQuestions: [
      {
        question: "When should you choose RAG over fine-tuning?",
        englishAnswer: "Choose RAG when you need up-to-date, private, or citable factual knowledge. Choose fine-tuning to adapt tone, format, or specialized task behavior.",
        teluguTip: "Dynamic knowledge vs Behavior change — ఈ contrast clear గా చెప్పండి.",
      },
    ],
    practicalApplication: {
      title: "Enterprise AI Assistants",
      telugu: "Customer support bots, legal PDF analyzers, మరియు CodeVerse AI Tutor అన్నీ RAG architecture వాడతాయి.",
      examples: ["Document Q&A bots", "Codebase search assistants", "Medical/Legal knowledge search"],
    },
    quizQuestionIds: ["q-rag-1"],
    hasAudioScript: true,
    isPublished: true,
  },
];

export const LESSONS: Lesson[] = [
  ...CORE_LESSONS,
  ...EXTRA_LESSONS,
  ...ADVANCED_LESSONS,
  ...PRO_LESSONS,
  ...SYSTEMS_LESSONS,
  ...REALWORLD_LESSONS,
  ...AI_ENG_LESSONS,
  ...AGENTIC_PRO_LESSONS,
];

export function getLessonById(id: string): Lesson | undefined {
  return LESSONS.find((l) => l.id === id);
}

export function getLessonsByWorld(worldSlug: string): Lesson[] {
  return LESSONS.filter((l) => l.worldSlug === worldSlug).sort((a, b) => a.order - b.order);
}
