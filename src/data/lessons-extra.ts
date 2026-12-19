import type { Lesson } from "@/types/codeverse";

export const EXTRA_LESSONS: Lesson[] = [
  {
    id: "l-web-1",
    worldSlug: "web-backend",
    moduleTitle: "Module 1: How the Web Works",
    order: 1,
    title: "HTTP, REST APIs & JSON",
    slug: "http-rest-apis-json",
    level: "Intermediate",
    durationMinutes: 10,
    xpReward: 75,
    objectives: [
      "Understand Request/Response cycle (Client ↔ Server).",
      "Know GET, POST, PUT, DELETE HTTP methods.",
      "Read and write clean JSON payloads.",
    ],
    teluguExplanationParagraphs: [
      "మీరు browser లో `codeverse.app` open చేసినప్పుడు మీ phone (Client) ఒక request పంపుతుంది, Server data తిరిగి పంపుతుంది. ఈ communication జరిగే rules ఏ **HTTP/HTTPS**!",
      "**REST API** అంటే restaurant లో waiter లాంటిది: మీరు menu (endpoint) లో order (request) చెప్తే, kitchen (database/server) నుండి food (JSON response) తీసుకొచ్చి ఇస్తుంది.",
      "**JSON** అనేది almost Python Dictionary లాంటి lightweight text format — web, mobile, మరియు AI apps అన్నీ data exchange కోసం JSON నే వాడతాయి.",
    ],
    englishDefinition:
      "HTTP is a stateless request-response protocol for web communication. A REST API exposes resources over HTTP methods (GET, POST, PUT, DELETE), commonly returning structured JSON payloads.",
    realLifeAnalogy: {
      title: "Restaurant Waiter Analogy",
      teluguStory:
        "మీరు (Client) direct గా kitchen (Database) లోకి వెళ్ళరు కదా! Waiter (API) మీ order తీసుకుని kitchen కి చెప్పి, dish (JSON Response) తిరిగి తీసుకొస్తాడు.",
      mapping: [
        { realWorld: "Customer at table", programming: "Frontend / Mobile App (Client)" },
        { realWorld: "Waiter taking order", programming: "REST API Endpoint" },
        { realWorld: "Kitchen preparing food", programming: "Backend Server + Database" },
        { realWorld: "Delivered plate", programming: "JSON Response (200 OK)" },
      ],
    },
    diagramType: "compiler-interpreter",
    stepByStep: [
      { step: 1, title: "Pick HTTP Method", telugu: "Read -> GET, Create -> POST, Update -> PUT, Remove -> DELETE." },
      { step: 2, title: "Check Status Code", telugu: "200 = OK, 201 = Created, 404 = Not Found, 500 = Server Error." },
      { step: 3, title: "Parse JSON", telugu: "Response ని Python dictionary లాగా read చేయండి." },
    ],
    codeExample: {
      language: "python",
      code: `# Simulating an API JSON response in Python
response = {
    "status": 200,
    "data": {"lesson": "REST APIs", "xp": 75}
}
print("Status:", response["status"])
print("Lesson:", response["data"]["lesson"])`,
      output: "Status: 200\nLesson: REST APIs",
    },
    lineByLine: [
      { line: "2-5", code: "response = {...}", telugu: "Server నుండి వచ్చే JSON response ని dict గా చూపించాం." },
      { line: "6", code: 'print("Status:", response["status"])', telugu: "200 అంటే request successful!" },
      { line: "7", code: 'print("Lesson:", response["data"]["lesson"])', telugu: "Nested key access తో exact value తీశాం." },
    ],
    commonMistakes: [
      {
        title: "Using GET for creating or deleting data",
        wrongCode: "GET /users/delete?id=5",
        rightCode: "DELETE /users/5",
        teluguWhy: "GET ఎప్పుడూ read-only & safe ఉండాలి. Data modify చేయాలంటే POST/PUT/DELETE వాడాలి.",
      },
    ],
    memoryNotes: {
      oneLineTelugu: "GET = Read, POST = Create, PUT = Update, DELETE = Remove. 200 = OK, 404 = Missing.",
      keyPoints: ["HTTP is stateless", "JSON mirrors Python dict/list", "Always validate POST payloads"],
      memoryTrick: "2xx = Success, 4xx = Your Mistake, 5xx = Server Mistake!",
    },
    quickRevision: ["Client ↔ Server", "CRUD maps to POST/GET/PUT/DELETE", "JSON is universal API format"],
    codingChallenge: {
      title: "Read API Payload",
      instructions: "Given `payload = {'user': 'Sai', 'role': 'dev'}`, print `Sai - dev`.",
      teluguHint: "f-string లో `payload['user']` మరియు `payload['role']` వాడండి.",
      starterCode: `payload = {"user": "Sai", "role": "dev"}\n# print: Sai - dev\n`,
      solutionCode: `payload = {"user": "Sai", "role": "dev"}\nprint(f"{payload['user']} - {payload['role']}")`,
      expectedOutput: "Sai - dev",
    },
    interviewQuestions: [
      {
        question: "What is the difference between PUT and PATCH?",
        englishAnswer: "PUT replaces the entire target resource, whereas PATCH applies a partial update to only the provided fields.",
        teluguTip: "Full update = PUT, Partial update = PATCH.",
      },
    ],
    practicalApplication: {
      title: "Every Modern App Uses APIs",
      telugu: "UPI payments, weather apps, OpenAI calls, Supabase database queries — అన్నీ REST APIs ఏ.",
      examples: ["OpenAI Chat Completions API", "Razorpay/Stripe payments", "GitHub REST API"],
    },
    quizQuestionIds: ["q-sql-1"],
    hasAudioScript: true,
    isPublished: true,
  },
  {
    id: "l-se-1",
    worldSlug: "software-engineering",
    moduleTitle: "Module 1: Developer Workflows",
    order: 1,
    title: "Git, GitHub & Version Control",
    slug: "git-github-version-control",
    level: "Beginner",
    durationMinutes: 9,
    xpReward: 65,
    objectives: [
      "Understand why Git saves developers from losing work.",
      "Master add, commit, push, pull, and branches.",
      "Distinguish local Git from cloud GitHub.",
    ],
    teluguExplanationParagraphs: [
      "మనం document edit చేసినప్పుడు `final.doc`, `final_v2.doc`, `final_REAL.doc` అని save చేస్తాం కదా? ఆ headache ని పూర్తిగా solve చేసేదే **Git**!",
      "**Git** మీ laptop లో ఉండే time-machine లాంటిది — ప్రతి checkpoint ని **commit** గా save చేస్తుంది. **GitHub** అంటే ఆ repository ని cloud లో host చేసే website, సో mobile లేదా ఏ computer నుండైనా access చేయొచ్చు.",
    ],
    englishDefinition:
      "Git is a distributed version control system that tracks changes to source code over time using commits and branches. GitHub is a cloud platform for hosting Git repositories and collaborating.",
    realLifeAnalogy: {
      title: "Video Game Save Points",
      teluguStory:
        "Game లో boss fight ముందు save point పెడితే, ఓడిపోతే మళ్ళీ అక్కడి నుండి start చేయొచ్చు కదా? Git **commit** సరిగ్గా అదే — మీ code కి save point!",
      mapping: [
        { realWorld: "Save checkpoint", programming: "git commit" },
        { realWorld: "Cloud game backup", programming: "git push (GitHub)" },
        { realWorld: "Parallel test world", programming: "git branch" },
      ],
    },
    diagramType: "flowchart",
    stepByStep: [
      { step: 1, title: "Stage changes", telugu: "`git add .` తో save చేయాల్సిన files select చేయండి." },
      { step: 2, title: "Commit snapshot", telugu: '`git commit -m "clear message"` తో checkpoint create చేయండి.' },
      { step: 3, title: "Push to cloud", telugu: "`git push` తో GitHub లో upload చేయండి." },
    ],
    codeExample: {
      language: "python",
      code: `# Core daily Git workflow checklist
commands = [
    "git status",
    "git add .",
    'git commit -m "feat: add lesson"',
    "git push origin main",
]
for step in commands:
    print("->", step)`,
      output: '-> git status\n-> git add .\n-> git commit -m "feat: add lesson"\n-> git push origin main',
    },
    lineByLine: [
      { line: "3", code: "git status", telugu: "ఏ files change అయ్యాయో check చేస్తుంది." },
      { line: "4", code: "git add .", telugu: "Modified files ని staging area లో పెడుతుంది." },
      { line: "5", code: 'git commit -m "..."', telugu: "Permanent snapshot create చేస్తుంది." },
      { line: "6", code: "git push origin main", telugu: "GitHub cloud repo కి upload చేస్తుంది." },
    ],
    commonMistakes: [
      {
        title: "Committing .env secrets to GitHub",
        wrongCode: "git add .env.local  # Exposes API keys!",
        rightCode: "# Add .env* to .gitignore BEFORE committing",
        teluguWhy: "API keys ఒకసారి public GitHub లోకి వెళ్తే bots కొన్ని seconds లోనే వాటిని steal చేస్తాయి.",
      },
    ],
    memoryNotes: {
      oneLineTelugu: "Git = Local Time Machine, GitHub = Cloud Backup & Collaboration.",
      keyPoints: ["Never commit .env secrets", "Write meaningful commit messages", "Use branches for new features"],
      memoryTrick: "Status → Add → Commit → Push!",
    },
    quickRevision: ["git init", "git add .", "git commit -m", "git push / git pull"],
    codingChallenge: {
      title: "Print Your First Commit",
      instructions: "Store `msg = 'feat: learn git'` and print `Commit: feat: learn git`.",
      teluguHint: "f-string తో `print(f'Commit: {msg}')`.",
      starterCode: `msg = "feat: learn git"\n# Print formatted commit message\n`,
      solutionCode: `msg = "feat: learn git"\nprint(f"Commit: {msg}")`,
      expectedOutput: "Commit: feat: learn git",
    },
    interviewQuestions: [
      {
        question: "What is the difference between `git fetch` and `git pull`?",
        englishAnswer: "`git fetch` downloads remote changes without modifying your working branch, while `git pull` fetches and immediately merges them.",
        teluguTip: "Safe preview కావాలంటే `fetch`, direct update కావాలంటే `pull`.",
      },
    ],
    practicalApplication: {
      title: "CI/CD & Automatic Vercel Deploys",
      telugu: "మీరు GitHub కి `git push` చేసిన వెంటనే Vercel automatically build & deploy చేస్తుంది!",
      examples: ["Vercel Git integration", "Team Pull Requests", "Rollback to safe commits"],
    },
    quizQuestionIds: ["q-fund-3"],
    hasAudioScript: true,
    isPublished: true,
  },
  {
    id: "l-math-1",
    worldSlug: "math-for-ai",
    moduleTitle: "Module 1: Intuition Over Formulas",
    order: 1,
    title: "Mean, Vectors & Gradients for AI",
    slug: "math-for-ai-intuition",
    level: "Intermediate",
    durationMinutes: 11,
    xpReward: 80,
    objectives: [
      "Compute mean (average) and understand variance.",
      "See how text & images become numeric vectors.",
      "Build intuition for gradients and gradient descent.",
    ],
    teluguExplanationParagraphs: [
      "AI models కి Telugu లేదా English words నేరుగా అర్థం కావు — వాటికి **Numbers** మాత్రమే అర్థమవుతాయి! ఒక word లేదా photo ని list of numbers గా మార్చితే దాన్నే **Vector** అంటారు.",
      "**Mean (Average)** అంటే overall center value. **Variance** అంటే numbers center నుండి ఎంత దూరం spread అయి ఉన్నాయో చెప్తుంది.",
      "**Gradient** అంటే కొండపై (hill) ఏ దిశలో దిగితే bottom (minimum error) కి త్వరగా చేరుతామో చూపే compass! Machine learning training లో models error తగ్గించుకోవడానికి **Gradient Descent** వాడతాయి.",
    ],
    englishDefinition:
      "A vector is an ordered list of numbers representing features or embeddings. A gradient is the vector of partial derivatives indicating the direction of steepest ascent; gradient descent moves opposite to minimize loss.",
    realLifeAnalogy: {
      title: "Walking Down a Mountain in Fog",
      teluguStory:
        "మంచులో కొండపై ఉన్నామనుకోండి. కనిపించదు కాబట్టి పాదాల కింద slope ఏ వైపు దిగుతుందో చూసుకుంటూ చిన్న అడుగులు వేస్తూ valley (lowest error) కి చేరుతాం — అదే **Gradient Descent**!",
      mapping: [
        { realWorld: "Your height on mountain", programming: "Model Loss / Error" },
        { realWorld: "Slope under your feet", programming: "Gradient" },
        { realWorld: "Size of each step", programming: "Learning Rate" },
      ],
    },
    diagramType: "big-o",
    stepByStep: [
      { step: 1, title: "Measure error (Loss)", telugu: "Prediction కి real answer కి ఉన్న difference calculate చేయండి." },
      { step: 2, title: "Compute gradient", telugu: "Error తగ్గడానికి weight ఏ వైపు మార్చాలో gradient చెప్తుంది." },
      { step: 3, title: "Take small step", telugu: "Learning rate తో weights కొంచెం కొంచెం update చేయండి." },
    ],
    codeExample: {
      language: "python",
      code: `# Computing mean and one gradient descent step
scores = [70, 80, 90]
mean_score = sum(scores) / len(scores)
print("Mean score:", mean_score)

# Simple optimization: minimize (x - 5)^2
x = 0.0
lr = 0.1
for i in range(5):
    grad = 2 * (x - 5)
    x = x - lr * grad
print("x after 5 steps:", round(x, 2))`,
      output: "Mean score: 80\nx after 5 steps: 3.36",
    },
    lineByLine: [
      { line: "2-3", code: "mean_score = sum(scores) / len(scores)", telugu: "Total sum / count = Mean (80)." },
      { line: "9-11", code: "grad = 2 * (x - 5) / x = x - lr * grad", telugu: "ప్రతి step లో `x` slowly target `5` దగ్గరకు వెళ్తోంది!" },
    ],
    commonMistakes: [
      {
        title: "Setting learning rate too huge",
        wrongCode: "lr = 10.0  # Overshoots target forever!",
        rightCode: "lr = 0.01  # Smooth, steady convergence",
        teluguWhy: "పెద్ద step వేస్తే valley ని దాటి అవతలికి ఎగిరిపోతాం.",
      },
    ],
    memoryNotes: {
      oneLineTelugu: "Vector = numbers list. Gradient = slope direction. Small lr = smooth learning.",
      keyPoints: ["Embeddings are high-dimensional vectors", "Loss measures error", "Gradient descent minimizes loss"],
      memoryTrick: "Slope down = Less Error = Better AI!",
    },
    quickRevision: ["Mean = sum / count", "Vector = [x1, x2, ...]", "Gradient Descent minimizes loss"],
    codingChallenge: {
      title: "Compute Average",
      instructions: "Calculate the mean of `[10, 20, 30, 40]` and print it.",
      teluguHint: "`sum(vals) / len(vals)`",
      starterCode: `vals = [10, 20, 30, 40]\nprint(sum(vals) / len(vals))\n`,
      solutionCode: `vals = [10, 20, 30, 40]\nprint(sum(vals) / len(vals))`,
      expectedOutput: "25",
    },
    interviewQuestions: [
      {
        question: "What happens if the learning rate is too high or too low?",
        englishAnswer: "Too high causes oscillation or divergence past the minimum; too low makes training painfully slow and prone to getting stuck.",
        teluguTip: "Overshoot vs Slow convergence అనే two keywords వాడండి.",
      },
    ],
    practicalApplication: {
      title: "Training Neural Networks & LLMs",
      telugu: "ChatGPT నుండి YouTube recommendations వరకు ప్రతి AI model training లో gradient descent run అవుతుంది.",
      examples: ["PyTorch backpropagation", "Linear regression fitting", "Semantic embedding vectors"],
    },
    quizQuestionIds: ["q-dsa-1"],
    hasAudioScript: true,
    isPublished: true,
  },
  {
    id: "l-ml-1",
    worldSlug: "ai-ml",
    moduleTitle: "Module 1: Core ML Concepts",
    order: 1,
    title: "AI vs ML vs Deep Learning",
    slug: "ai-vs-ml-vs-deep-learning",
    level: "Advanced",
    durationMinutes: 10,
    xpReward: 90,
    objectives: [
      "Clearly differentiate AI, Machine Learning, and Deep Learning.",
      "Compare Supervised, Unsupervised, and Reinforcement Learning.",
      "Understand overfitting vs underfitting.",
    ],
    teluguExplanationParagraphs: [
      "**AI (Artificial Intelligence)** అనేది పెద్ద umbrella — machines మనుషుల్లా ఆలోచించే ఏ system అయినా AI ఏ (simple chess rules కూడా!).",
      "**ML (Machine Learning)** అనేది AI లో ఒక subset — మనం hard-coded `if/else` rules రాయకుండా, **data** చూసి patterns స్వయంగా నేర్చుకునే algorithms.",
      "**Deep Learning** అనేది ML లో మరో subset — human brain neurons లాంటి multi-layer **Neural Networks** వాడి photos, voice, Telugu text ని అర్థం చేసుకుంటుంది (LLMs & ChatGPT ఇక్కడి నుండే వచ్చాయి!).",
    ],
    englishDefinition:
      "AI is the broad field of creating intelligent machines. Machine Learning is a subset of AI that learns patterns from data. Deep Learning is a subset of ML utilizing multi-layered artificial neural networks.",
    realLifeAnalogy: {
      title: "3 Concentric Circles (Nested Boxes)",
      teluguStory:
        "పెద్ద box = **AI**. దాని లోపల చిన్న box = **ML**. దాని లోపల super-powered engine = **Deep Learning**!",
      mapping: [
        { realWorld: "Spam rules written by human", programming: "Classical AI" },
        { realWorld: "Model learns spam from emails", programming: "Machine Learning" },
        { realWorld: "Model understands Telugu speech", programming: "Deep Learning (Neural Nets)" },
      ],
    },
    diagramType: "rag-flow",
    stepByStep: [
      { step: 1, title: "Split Train & Test Data", telugu: "80% data తో train చేసి, 20% unseen data తో test చేయండి." },
      { step: 2, title: "Pick Learning Type", telugu: "Labels ఉంటే Supervised; లేకపోతే Unsupervised." },
      { step: 3, title: "Avoid Overfitting", telugu: "Exam answers బట్టీ పట్టకుండా (memorize) general patterns నేర్పించండి." },
    ],
    codeExample: {
      language: "python",
      code: `# Simple supervised rule intuition
def predict_pass(hours_studied):
    if hours_studied >= 4:
        return "Likely Pass"
    return "Needs Practice"

print("2 hrs ->", predict_pass(2))
print("5 hrs ->", predict_pass(5))`,
      output: "2 hrs -> Needs Practice\n5 hrs -> Likely Pass",
    },
    lineByLine: [
      { line: "2-5", code: "def predict_pass(hours_studied):", telugu: "Feature (`hours_studied`) తీసుకుని label predict చేస్తోంది." },
      { line: "7-8", code: "print(...)", telugu: "రెండు test inputs కి model predictions చూశాం." },
    ],
    commonMistakes: [
      {
        title: "Evaluating model only on training data",
        wrongCode: "# 99% accuracy on training data = Overfitting risk!",
        rightCode: "# Always measure accuracy on held-out TEST data",
        teluguWhy: "ముందే చూసిన questions కి 100/100 రావడం గొప్ప కాదు; కొత్త questions solve చేస్తేనే true intelligence!",
      },
    ],
    memoryNotes: {
      oneLineTelugu: "AI ⊃ ML ⊃ Deep Learning. Always evaluate on unseen Test Data!",
      keyPoints: ["Supervised = labeled data", "Unsupervised = clustering patterns", "RL = rewards & penalties"],
      memoryTrick: "Overfitting = mugging up. Good fit = understanding!",
    },
    quickRevision: ["AI > ML > DL", "Train/Test split prevents cheating", "Features = inputs, Label = answer"],
    codingChallenge: {
      title: "Simple Threshold Classifier",
      instructions: "Given `score = 88`, print `Approved` if `score >= 70` else `Review`.",
      teluguHint: "Basic `if/else` decision boundary.",
      starterCode: `score = 88\n# print Approved or Review\n`,
      solutionCode: `score = 88\nif score >= 70:\n    print("Approved")\nelse:\n    print("Review")`,
      expectedOutput: "Approved",
    },
    interviewQuestions: [
      {
        question: "What is overfitting and how can you reduce it?",
        englishAnswer: "Overfitting occurs when a model memorizes noise in training data and generalizes poorly to unseen data. Reduce it with more data, regularization, dropout, simpler models, and cross-validation.",
        teluguTip: "Train accuracy high + Test accuracy low = Overfitting!",
      },
    ],
    practicalApplication: {
      title: "Real-World ML Products",
      telugu: "Spam filters, credit fraud alerts, movie recommendations, voice assistants అన్నీ ML/DL పైనే పనిచేస్తాయి.",
      examples: ["Swiggy delivery ETA prediction", "YouTube video recommendations", "Medical scan detection"],
    },
    quizQuestionIds: ["q-rag-1"],
    hasAudioScript: true,
    isPublished: true,
  },
];
