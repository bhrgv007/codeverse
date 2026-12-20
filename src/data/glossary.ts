export interface GlossaryEntry {
  term: string;
  telugu: string;
  english: string;
}

export const GLOSSARY_TERMS: GlossaryEntry[] = [
  { term: "Variable", telugu: "ఒక value ని store చేసుకునే labeled container (box) లాంటిది.", english: "A named storage location in memory used to hold a value." },
  { term: "RAM", telugu: "ప్రస్తుతం run అవుతున్న apps ఉండే fast, temporary (volatile) working memory.", english: "Random Access Memory — fast volatile memory holding active programs and data." },
  { term: "CPU", telugu: "Instructions అన్నీ execute చేసే computer యొక్క brain.", english: "Central Processing Unit — executes arithmetic, logic, and control instructions." },
  { term: "Binary", telugu: "0 (OFF) మరియు 1 (ON) మాత్రమే వాడే base-2 number system.", english: "Base-2 numeral system representing electrical states inside digital hardware." },
  { term: "Interpreter", telugu: "Source code ని line-by-line translate చేస్తూ వెంటనే run చేసే engine (Python).", english: "Executes program instructions line-by-line at runtime without a separate compile step." },
  { term: "Compiler", telugu: "మొత్తం source code ని ఒకేసారి machine code గా translate చేసే tool (C, C++, Java).", english: "Translates an entire source program into machine code prior to execution." },
  { term: "Algorithm", telugu: "ఒక problem solve చేయడానికి రాసే clear step-by-step plan.", english: "A finite, unambiguous sequence of steps to solve a computational problem." },
  { term: "List", telugu: "Ordered, changeable collection (`[]`). Index 0 తో start అవుతుంది.", english: "Mutable, ordered Python sequence allowing duplicate items." },
  { term: "Tuple", telugu: "Locked list (`()`) — create చేసిన తర్వాత modify చేయలేం.", english: "Immutable, ordered Python sequence often used for fixed records." },
  { term: "Dictionary", telugu: "Key-value phonebook (`{k: v}`) — O(1) average lookup.", english: "Hash-table-backed mapping storing unique keys paired with values." },
  { term: "Loop", telugu: "ఒకే code block ని repeat చేయడానికి `for` లేదా `while` వాడతాం.", english: "Control flow construct executing a block repeatedly over a sequence or condition." },
  { term: "Function", telugu: "Input తీసుకుని output return చేసే reusable mini-machine (`def`).", english: "Named, reusable code block encapsulating a task with optional parameters and return value." },
  { term: "Recursion", telugu: "ఒక function తనని తానే smaller input తో base case వరకు call చేసుకోవడం.", english: "A function solving a problem by calling itself until reaching a terminating base case." },
  { term: "Big O", telugu: "Input size పెరిగినప్పుడు algorithm speed ఎంత తగ్గుతుందో చెప్పే scale.", english: "Asymptotic upper bound describing time or space growth relative to input size n." },
  { term: "Hash Table", telugu: "Key → Value ని average O(1) instant speed లో lookup చేసే structure.", english: "Data structure mapping keys to values via a hash function for O(1) average access." },
  { term: "Inheritance", telugu: "Parent class properties ని Child class automatically reuse చేసుకోవడం.", english: "OOP mechanism allowing a subclass to inherit attributes and methods from a superclass." },
  { term: "Polymorphism", telugu: "ఒకే method name, వేర్వేరు classes కి వేర్వేరు behavior.", english: "Ability for different objects to respond uniquely to the same interface." },
  { term: "Encapsulation", telugu: "Data ని methods లోపల safe గా ఉంచి direct tampering ఆపడం.", english: "Bundling state and behavior while restricting direct external mutation." },
  { term: "RAG", telugu: "LLM కి open-book context (retrieved docs) ఇచ్చి accurate answers రప్పించడం.", english: "Retrieval Augmented Generation — grounds LLM outputs using vector search over external docs." },
  { term: "Vector", telugu: "Text/image meaning ని represent చేసే numbers list (embeddings).", english: "Ordered numeric array representing features or semantic embeddings." },
  { term: "Backpropagation", telugu: "Error ని వెనక్కి trace చేసి neural network weights improve చేసే learning step.", english: "Computes loss gradients via the chain rule to update network weights." },
  { term: "Deadlock", telugu: "రెండు threads ఒకరి lock కోసం ఇంకొకరు forever wait చేసి freeze అవ్వడం.", english: "State where threads wait cyclically on mutually held resources." },
  { term: "Idempotency", telugu: "Same request రెండుసార్లు పంపినా ఒక్కసారే effect జరగడం (safe retries).", english: "Property where repeated identical requests yield the exact same final state." },
  { term: "CAP Theorem", telugu: "Network split వస్తే Consistency లేదా Availability ఒకటే choose చేసుకోవాలి.", english: "Under a network partition (P), a distributed store must choose CP or AP." },
  { term: "Parquet", telugu: "Columns wise data store చేసి analytics queries ని 10x fast చేసే format.", english: "Compressed binary columnar storage format enabling column pruning." },
  { term: "GIL", telugu: "CPython లో ఒకేసారి ఒక్క thread మాత్రమే bytecode run చేయనిచ్చే lock.", english: "Global Interpreter Lock — serializes Python bytecode execution per process." },
  { term: "LlmAgent", telugu: "Google ADK లో model + tools + instruction ఉన్న specialist agent unit.", english: "Core reasoning agent building block in google/adk-python." },
  { term: "ParallelAgent", telugu: "Google ADK లో independent sub-agents ని ఒకేసారి run చేసే controller.", english: "Workflow agent executing child agents concurrently to cut latency." },
  { term: "SequentialAgent", telugu: "Google ADK లో sub-agents ని strict step-by-step order లో run చేసే pipeline.", english: "Deterministic workflow agent executing child agents linearly." },
  { term: "SessionService", telugu: "Google ADK లో agents మధ్య shared memory/context save చేసే layer.", english: "Manages user sessions, history, and shared state across agent steps." },
  { term: "Cache", telugu: "Hot data ని fast memory (Redis) లో పెట్టి DB load తగ్గించే layer.", english: "Low-latency temporary store serving repeated reads quickly with TTL expiry." },
  { term: "Load Balancer", telugu: "Crowd traffic ని multiple stateless servers కి equal గా distribute చేస్తుంది.", english: "Distributes incoming traffic across healthy backend instances." },
];
