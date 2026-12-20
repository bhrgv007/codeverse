export interface ExamQuestion {
  id: string;
  scenario: string;
  options: string[];
  correctIndex: number;
  explanation: string;
  domain: string;
}

export interface ExamLabModule {
  title: string;
  objective: string;
  theoryPoints: string[];
  codeTitle: string;
  code: string;
}

export interface CertificationPrepPack {
  certId: string;
  passingScore: string;
  format: string;
  modules: ExamLabModule[];
  practiceQuestions: ExamQuestion[];
  checklist: string[];
}

export const CERTIFICATION_PREP: Record<string, CertificationPrepPack> = {
  "anthropic-ccar-f": {
    certId: "anthropic-ccar-f",
    passingScore: "~75% scenario accuracy",
    format: "Proctored scenario-based multiple choice (Pearson VUE)",
    modules: [
      {
        title: "1. Multi-Agent Orchestration & Bounded Loops",
        objective: "Design reliable orchestrator-worker and handoff architectures with clear stop conditions.",
        theoryPoints: [
          "Prefer deterministic sequential/router pipelines before open-ended autonomous swarms.",
          "Always enforce max_turns, token budgets, and schema validation on every tool return.",
          "Separate planner/researcher agents from executor agents with least-privilege tool access.",
        ],
        codeTitle: "orchestrator_guardrail.py",
        code: `def run_agent(task: str, max_turns: int = 6):
    state = {"turns": 0, "done": False, "evidence": []}
    while state["turns"] < max_turns and not state["done"]:
        state["turns"] += 1
        # Route -> Call scoped tool -> Validate JSON schema -> Append trace
        if state["turns"] == 2:
            state["done"] = True
    return {"status": "ok" if state["done"] else "budget_exhausted", "turns": state["turns"]}`,
      },
      {
        title: "2. Model Context Protocol (MCP) Architecture",
        objective: "Expose external tools, resources & prompts cleanly over MCP with explicit safety contracts.",
        theoryPoints: [
          "Tools = actions with side effects; Resources = read-only data; Prompts = reusable templates.",
          "Use clear JSON schemas with narrow enums and strict parameter descriptions to minimize tool errors.",
          "Return structured, actionable error messages (not stack traces) so the model can self-recover.",
        ],
        codeTitle: "mcp_tool_contract.json",
        code: `{
  "name": "search_policy_docs",
  "description": "Search approved HR/engineering policy chunks by topic.",
  "inputSchema": {
    "type": "object",
    "properties": {
      "query": { "type": "string", "minLength": 2 },
      "top_k": { "type": "integer", "minimum": 1, "maximum": 5 }
    },
    "required": ["query"]
  }
}`,
      },
      {
        title: "3. Context Engineering & Prompt Caching",
        objective: "Cut latency and token spend 50–85% while keeping accuracy high in long sessions.",
        theoryPoints: [
          "Put stable system prompt, tool schemas, and reference docs FIRST; dynamic user turn & timestamp LAST.",
          "Compact old tool outputs into concise summaries rather than replaying 50KB raw JSON every turn.",
          "Pass explicit citations back into context so downstream reviewers can verify every claim.",
        ],
        codeTitle: "cache_friendly_order.py",
        code: `messages_prefix = [
    {"role": "system", "content": STATIC_POLICY_AND_RULES},
    {"role": "user", "content": STATIC_SCHEMA_REFERENCE},
]
# Dynamic turn always goes LAST so prefix KV cache stays warm!
request = messages_prefix + [{"role": "user", "content": user_query}]`,
      },
    ],
    practiceQuestions: [
      {
        id: "ccar-f-q1",
        domain: "Context & Caching",
        scenario: "Your enterprise agent prepends the current UTC timestamp on line 1 of the system prompt. After scaling traffic, latency and token costs unexpectedly spike. What is the root cause?",
        options: [
          "The timestamp exceeds the model context window",
          "Dynamic text at the start invalidates the entire prefix KV cache on every request",
          "JSON schemas cannot be used alongside timestamps",
          "Tool descriptions must be placed after the user message",
        ],
        correctIndex: 1,
        explanation: "Prompt/prefix caching matches tokens sequentially from index 0. Putting a changing timestamp on line 1 busts the cache for every single call. Move dynamic metadata to the end.",
      },
      {
        id: "ccar-f-q2",
        domain: "MCP & Tool Safety",
        scenario: "An MCP tool fails because a customer ID is missing. What should the tool server return so the agent recovers gracefully?",
        options: [
          "Kill the MCP server process immediately",
          "Return an empty HTTP 200 string",
          "Return a structured error describing the missing field and valid format",
          "Dump the full internal database stack trace",
        ],
        correctIndex: 2,
        explanation: "Actionable, structured error messages (without leaking internal secrets/stack traces) let the agent fix its arguments or ask the user clearly.",
      },
      {
        id: "ccar-f-q3",
        domain: "Orchestration",
        scenario: "You need an agent to refund payments up to ₹5,000 automatically, but require human review above ₹5,000. Which architectural control is strongest?",
        options: [
          "Ask the model nicely in the system prompt not to refund over ₹5,000",
          "Enforce the ₹5,000 check deterministically inside the tool/backend code and pause for approval",
          "Increase model temperature so it becomes more cautious",
          "Add two more identical LLM agents to vote on it",
        ],
        correctIndex: 1,
        explanation: "Never rely purely on prompt text for financial or security limits. Enforce hard invariants deterministically in server/tool code.",
      },
    ],
    checklist: [
      "Can draw orchestrator-worker vs router vs sequential agent flows",
      "Understand MCP Tools vs Resources vs Prompts",
      "Can spot and fix prompt-caching prefix invalidation",
      "Enforce hard guardrails & max_turns in code, not just prompts",
      "Know how to compact large tool outputs to control context bloat",
    ],
  },

  "anthropic-ccdv-f": {
    certId: "anthropic-ccdv-f",
    passingScore: "~75% scenario accuracy",
    format: "Proctored developer scenario exam (Pearson VUE)",
    modules: [
      {
        title: "1. Reliable Messages API & Structured Outputs",
        objective: "Build predictable backend integrations with strict JSON schemas, streaming, and retries.",
        theoryPoints: [
          "Use exponential backoff with jitter on 429/529 responses and idempotency keys on side effects.",
          "Validate every model JSON payload with Zod/Pydantic before writing to a database.",
          "Stream partial tokens to UX for perceived latency, but commit parsed state only on completion.",
        ],
        codeTitle: "safe_structured_call.py",
        code: `import json, time

def parse_or_retry(raw_json: str, required_keys: set[str]):
    data = json.loads(raw_json)
    missing = required_keys - set(data.keys())
    if missing:
        raise ValueError(f"Missing required keys: {sorted(missing)}")
    return data`,
      },
      {
        title: "2. Tool-Use Loops & Eval Harnesses",
        objective: "Write clean tool loops and verify quality with repeatable automated tests.",
        theoryPoints: [
          "Track tool_use_id carefully so each tool_result pairs with the exact invocation.",
          "Separate golden unit tests (deterministic schema/logic checks) from LLM-as-judge rubric evals.",
          "Version prompts like code and block merges if eval pass rate regresses.",
        ],
        codeTitle: "mini_eval_harness.py",
        code: `CASES = [
    {"input": "O(log n) search?", "must_contain": "Binary Search"},
    {"input": "KV cache fix?", "must_contain": "static"},
]
def score(run_fn):
    hits = sum(c["must_contain"].lower() in run_fn(c["input"]).lower() for c in CASES)
    return hits / len(CASES)`,
      },
    ],
    practiceQuestions: [
      {
        id: "ccdv-f-q1",
        domain: "Reliability",
        scenario: "Your API wrapper receives HTTP 429 Rate Limit errors during a spike. What is the best retry strategy?",
        options: [
          "Retry immediately in a tight while-True loop",
          "Exponential backoff with random jitter and respect Retry-After headers",
          "Disable rate limits on the client side",
          "Fail permanently without logging",
        ],
        correctIndex: 1,
        explanation: "Exponential backoff with jitter prevents thundering-herd retry storms while honoring the server's Retry-After signal.",
      },
      {
        id: "ccdv-f-q2",
        domain: "Evaluation",
        scenario: "You refactored a system prompt to cut tokens by 30%. How do you verify quality did not regress?",
        options: [
          "Manually read 2 sample replies and ship immediately",
          "Run a versioned automated eval suite covering edge cases and compare pass rates",
          "Ask the same model if its new prompt feels better",
          "Wait for user complaints in production",
        ],
        correctIndex: 1,
        explanation: "Automated regression evals over representative + edge-case datasets give objective confidence before deploying prompt changes.",
      },
    ],
    checklist: [
      "Implement exponential backoff + jitter for 429/5xx errors",
      "Validate all structured LLM outputs with Pydantic/Zod",
      "Correlate tool_use_id with tool_result safely",
      "Maintain a versioned eval dataset in CI",
    ],
  },
};

export function getPrepForCert(certId: string): CertificationPrepPack {
  if (CERTIFICATION_PREP[certId]) return CERTIFICATION_PREP[certId];
  return {
    certId,
    passingScore: "~70–75% exam benchmark",
    format: "Official theory + hands-on scenario assessment",
    modules: [
      {
        title: "1. Core Architecture & Production Trade-offs",
        objective: "Master the foundational blueprint, evaluation metrics, and real-world constraints.",
        theoryPoints: [
          "Design for groundedness (RAG), strict tool contracts, and measurable latency/cost budgets.",
          "Prefer open, reproducible eval harnesses and automated CI checks over ad-hoc manual testing.",
          "Enforce security, least privilege, and rate limits deterministically at the API boundary.",
        ],
        codeTitle: "eval_baseline.py",
        code: `def check_grounded(answer: str, cited_doc_ids: list[str]) -> bool:
    return bool(answer.strip()) and len(cited_doc_ids) >= 1

print("Grounded:", check_grounded("Uses Redis TTL caching.", ["doc-12"]))`,
      },
    ],
    practiceQuestions: [
      {
        id: `${certId}-q1`,
        domain: "Production AI",
        scenario: "Your AI assistant frequently invents outdated internal policy details. What is the single highest-impact fix?",
        options: [
          "Increase temperature to 1.2 for creativity",
          "Add grounded RAG retrieval with mandatory source citations and eval checks",
          "Remove the system prompt completely",
          "Switch to a longer greeting message",
        ],
        correctIndex: 1,
        explanation: "Grounding answers in retrieved authoritative documents (RAG) with citation checks drastically reduces hallucination compared to prompt tweaking alone.",
      },
    ],
    checklist: [
      "Reviewed all mapped interactive CodeVerse micro-lessons",
      "Practiced architecture diagram trade-offs & latency math",
      "Ran hands-on code lab and verified output",
      "Scored 100% on the practice scenario questions",
    ],
  };
}
