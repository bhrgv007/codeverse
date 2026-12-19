/**
 * Safe client-side Python subset interpreter for CodeVerse's interactive playground.
 * Runs strictly in the browser (never executes arbitrary code on the Next.js server).
 * Designed for beginner & intermediate lessons: print, input, variables, arithmetic,
 * f-strings, lists, dicts, tuples, if/elif/else, for/while loops, def/return, recursion.
 */

export interface SandboxExecutionResult {
  stdout: string;
  stderr: string;
  executionMs: number;
  provider: "browser-sandbox" | "external-sandbox";
}

type PyValue =
  | number
  | string
  | boolean
  | null
  | PyValue[]
  | { [key: string]: PyValue }
  | { __pyFunc: true; name: string; params: string[]; body: string[]; env: Record<string, PyValue> };

const MAX_STEPS = 4000;
const MAX_OUTPUT_CHARS = 10000;

function isFunc(v: PyValue): v is { __pyFunc: true; name: string; params: string[]; body: string[]; env: Record<string, PyValue> } {
  return typeof v === "object" && v !== null && !Array.isArray(v) && "__pyFunc" in v;
}

function pyStr(val: PyValue): string {
  if (val === null) return "None";
  if (typeof val === "boolean") return val ? "True" : "False";
  if (typeof val === "string") return val;
  if (typeof val === "number") return Number.isInteger(val) ? String(val) : String(val);
  if (Array.isArray(val)) return `[${val.map(pyRepr).join(", ")}]`;
  if (isFunc(val)) return `<function ${val.name}>`;
  const entries = Object.entries(val).map(([k, v]) => `${pyRepr(k)}: ${pyRepr(v)}`);
  return `{${entries.join(", ")}}`;
}

function pyRepr(val: PyValue): string {
  if (typeof val === "string") return `'${val}'`;
  return pyStr(val);
}

function pyBool(val: PyValue): boolean {
  if (val === null || val === false || val === 0 || val === "") return false;
  if (Array.isArray(val)) return val.length > 0;
  if (typeof val === "object" && !isFunc(val)) return Object.keys(val).length > 0;
  return true;
}

function getIndent(line: string): number {
  let count = 0;
  for (const ch of line) {
    if (ch === " ") count += 1;
    else if (ch === "\t") count += 4;
    else break;
  }
  return count;
}

function splitTopLevel(expr: string, sep: string): string[] {
  const parts: string[] = [];
  let cur = "";
  let depth = 0;
  let quote: string | null = null;
  for (let i = 0; i < expr.length; i++) {
    const ch = expr[i];
    if (quote) {
      cur += ch;
      if (ch === quote && expr[i - 1] !== "\\") quote = null;
      continue;
    }
    if (ch === "'" || ch === '"') {
      quote = ch;
      cur += ch;
    } else if (ch === "(" || ch === "[" || ch === "{") {
      depth++;
      cur += ch;
    } else if (ch === ")" || ch === "]" || ch === "}") {
      depth--;
      cur += ch;
    } else if (depth === 0 && expr.slice(i, i + sep.length) === sep) {
      parts.push(cur.trim());
      cur = "";
      i += sep.length - 1;
    } else {
      cur += ch;
    }
  }
  if (cur.trim().length > 0) parts.push(cur.trim());
  return parts;
}

function stripInlineComment(line: string): string {
  let quote: string | null = null;
  for (let i = 0; i < line.length; i++) {
    const ch = line[i];
    if (quote) {
      if (ch === quote && line[i - 1] !== "\\") quote = null;
    } else if (ch === "'" || ch === '"') {
      quote = ch;
    } else if (ch === "#") {
      return line.slice(0, i).trimEnd();
    }
  }
  return line.trimEnd();
}

export function runPythonInBrowserSandbox(code: string, sampleInput = ""): SandboxExecutionResult {
  const start = performance.now();
  const outputLines: string[] = [];
  const inputQueue = sampleInput.split(/\r?\n/);
  let inputIdx = 0;
  let steps = 0;

  const globalEnv: Record<string, PyValue> = {};

  function tick() {
    steps += 1;
    if (steps > MAX_STEPS) {
      throw new Error("ExecutionTimeoutError: Step limit exceeded (possible infinite loop).");
    }
  }

  function appendOutput(text: string) {
    outputLines.push(text);
    const total = outputLines.join("\n").length;
    if (total > MAX_OUTPUT_CHARS) {
      throw new Error("OutputLimitError: Output exceeded maximum safe size.");
    }
  }

  function evalExpr(raw: string, env: Record<string, PyValue>): PyValue {
    tick();
    const expr = raw.trim();
    if (!expr) return null;

    // Parenthesized grouping
    if (expr.startsWith("(") && expr.endsWith(")")) {
      let depth = 0;
      let wrapsAll = true;
      let quote: string | null = null;
      for (let i = 0; i < expr.length; i++) {
        const ch = expr[i];
        if (quote) {
          if (ch === quote && expr[i - 1] !== "\\") quote = null;
        } else if (ch === "'" || ch === '"') quote = ch;
        else if (ch === "(") depth++;
        else if (ch === ")") {
          depth--;
          if (depth === 0 && i < expr.length - 1) {
            wrapsAll = false;
            break;
          }
        }
      }
      if (wrapsAll) {
        const inner = expr.slice(1, -1).trim();
        const items = splitTopLevel(inner, ",");
        if (items.length > 1) return items.map((x) => evalExpr(x, env));
        return evalExpr(inner, env);
      }
    }

    // f-string
    if ((expr.startsWith('f"') && expr.endsWith('"')) || (expr.startsWith("f'") && expr.endsWith("'"))) {
      const inner = expr.slice(2, -1);
      return inner.replace(/\{([^{}]+)\}/g, (_, codePart: string) => {
        return pyStr(evalExpr(codePart, env));
      });
    }

    // String literal
    if (
      (expr.startsWith('"') && expr.endsWith('"') && expr.indexOf('"', 1) === expr.length - 1) ||
      (expr.startsWith("'") && expr.endsWith("'") && expr.indexOf("'", 1) === expr.length - 1)
    ) {
      return expr.slice(1, -1).replace(/\\n/g, "\n").replace(/\\t/g, "\t");
    }

    // Literals
    if (expr === "True") return true;
    if (expr === "False") return false;
    if (expr === "None") return null;
    if (/^-?\d+(\.\d+)?$/.test(expr)) return Number(expr);

    // List literal
    if (expr.startsWith("[") && expr.endsWith("]")) {
      const inner = expr.slice(1, -1).trim();
      if (!inner) return [];
      return splitTopLevel(inner, ",").map((item) => evalExpr(item, env));
    }

    // Dict literal
    if (expr.startsWith("{") && expr.endsWith("}")) {
      const inner = expr.slice(1, -1).trim();
      if (!inner) return {};
      const obj: Record<string, PyValue> = {};
      for (const pair of splitTopLevel(inner, ",")) {
        const [k, v] = splitTopLevel(pair, ":");
        if (k === undefined || v === undefined) {
          throw new Error(`SyntaxError: Invalid dictionary entry '${pair}'`);
        }
        obj[pyStr(evalExpr(k, env))] = evalExpr(v, env);
      }
      return obj;
    }

    // Logical ops: or, and, not
    const orParts = splitTopLevel(expr, " or ");
    if (orParts.length > 1) {
      for (const p of orParts) {
        const v = evalExpr(p, env);
        if (pyBool(v)) return v;
      }
      return evalExpr(orParts[orParts.length - 1], env);
    }

    const andParts = splitTopLevel(expr, " and ");
    if (andParts.length > 1) {
      let last: PyValue = true;
      for (const p of andParts) {
        last = evalExpr(p, env);
        if (!pyBool(last)) return last;
      }
      return last;
    }

    if (expr.startsWith("not ")) {
      return !pyBool(evalExpr(expr.slice(4), env));
    }

    // Comparisons
    for (const op of ["==", "!=", "<=", ">=", " in ", "<", ">"]) {
      const parts = splitTopLevel(expr, op);
      if (parts.length === 2) {
        const left = evalExpr(parts[0], env);
        const right = evalExpr(parts[1], env);
        switch (op) {
          case "==": return pyStr(left) === pyStr(right) && typeof left === typeof right;
          case "!=": return !(pyStr(left) === pyStr(right) && typeof left === typeof right);
          case "<=": return Number(left) <= Number(right);
          case ">=": return Number(left) >= Number(right);
          case "<": return Number(left) < Number(right);
          case ">": return Number(left) > Number(right);
          case " in ":
            if (typeof right === "string") return right.includes(pyStr(left));
            if (Array.isArray(right)) return right.some((item) => pyStr(item) === pyStr(left));
            if (right && typeof right === "object" && !isFunc(right)) return pyStr(left) in right;
            return false;
        }
      }
    }

    // Addition / Subtraction (scan right to left outside parens/quotes)
    for (const op of ["+", "-"]) {
      let depth = 0;
      let quote: string | null = null;
      for (let i = expr.length - 1; i > 0; i--) {
        const ch = expr[i];
        if (quote) {
          if (ch === quote && expr[i - 1] !== "\\") quote = null;
          continue;
        }
        if (ch === "'" || ch === '"') quote = ch;
        else if (ch === ")" || ch === "]" || ch === "}") depth++;
        else if (ch === "(" || ch === "[" || ch === "{") depth--;
        else if (depth === 0 && ch === op) {
          const prev = expr[i - 1];
          if (["+", "-", "*", "/", "%", "=", "<", ">", "(", "[", ",", " "].includes(prev) && expr.slice(0, i).trim() === "") {
            continue;
          }
          const leftStr = expr.slice(0, i).trim();
          const rightStr = expr.slice(i + 1).trim();
          if (!leftStr || ["*", "/", "%", "**", "+", "-"].some((t) => leftStr.endsWith(t))) continue;
          const l = evalExpr(leftStr, env);
          const r = evalExpr(rightStr, env);
          if (op === "+") {
            if (typeof l === "string" || typeof r === "string") return pyStr(l) + pyStr(r);
            if (Array.isArray(l) && Array.isArray(r)) return [...l, ...r];
            return Number(l) + Number(r);
          }
          return Number(l) - Number(r);
        }
      }
    }

    // Multiplication / Division / Modulo
    for (const op of ["//", "**", "*", "/", "%"]) {
      const parts = splitTopLevel(expr, op);
      if (parts.length > 1) {
        let acc = evalExpr(parts[0], env);
        for (let i = 1; i < parts.length; i++) {
          const r = evalExpr(parts[i], env);
          if (op === "*") {
            if (typeof acc === "string" && typeof r === "number") acc = acc.repeat(Math.max(0, r));
            else acc = Number(acc) * Number(r);
          } else if (op === "/") {
            if (Number(r) === 0) throw new Error("ZeroDivisionError: division by zero");
            acc = Number(acc) / Number(r);
          } else if (op === "//") {
            if (Number(r) === 0) throw new Error("ZeroDivisionError: integer division by zero");
            acc = Math.floor(Number(acc) / Number(r));
          } else if (op === "%") {
            acc = Number(acc) % Number(r);
          } else if (op === "**") {
            acc = Math.pow(Number(acc), Number(r));
          }
        }
        return acc;
      }
    }

    // Indexing e.g. arr[0] or d["key"]
    const idxMatch = expr.match(/^([a-zA-Z_]\w*)\[(.+)\]$/);
    if (idxMatch) {
      const target = env[idxMatch[1]] ?? globalEnv[idxMatch[1]];
      if (target === undefined) throw new Error(`NameError: name '${idxMatch[1]}' is not defined`);
      const key = evalExpr(idxMatch[2], env);
      if (Array.isArray(target)) {
        const idx = Number(key);
        const resolved = idx < 0 ? target.length + idx : idx;
        if (resolved < 0 || resolved >= target.length) throw new Error("IndexError: list index out of range");
        return target[resolved];
      }
      if (typeof target === "string") {
        const idx = Number(key);
        const resolved = idx < 0 ? target.length + idx : idx;
        return target[resolved] ?? "";
      }
      if (target && typeof target === "object" && !Array.isArray(target) && !isFunc(target)) {
        const k = pyStr(key);
        if (!(k in target)) throw new Error(`KeyError: '${k}'`);
        return target[k];
      }
    }

    // Method call e.g. items.append(x) or name.upper()
    const methodMatch = expr.match(/^(.+)\.([a-zA-Z_]\w*)\((.*)\)$/);
    if (methodMatch) {
      const target = evalExpr(methodMatch[1], env);
      const method = methodMatch[2];
      const args = methodMatch[3].trim()
        ? splitTopLevel(methodMatch[3], ",").map((a) => evalExpr(a, env))
        : [];
      if (typeof target === "string") {
        if (method === "upper") return target.toUpperCase();
        if (method === "lower") return target.toLowerCase();
        if (method === "strip") return target.trim();
        if (method === "title") return target.replace(/\b\w/g, (c) => c.toUpperCase());
        if (method === "split") return args[0] ? target.split(pyStr(args[0])) : target.split(/\s+/);
        if (method === "replace") return target.replaceAll(pyStr(args[0]), pyStr(args[1] ?? ""));
      }
      if (Array.isArray(target)) {
        if (method === "append") {
          target.push(args[0]);
          return null;
        }
        if (method === "pop") return target.pop() ?? null;
        if (method === "sort") {
          target.sort((a, b) => Number(a) - Number(b));
          return null;
        }
      }
      if (target && typeof target === "object" && !Array.isArray(target) && !isFunc(target)) {
        if (method === "keys") return Object.keys(target);
        if (method === "values") return Object.values(target);
        if (method === "get") return target[pyStr(args[0])] ?? args[1] ?? null;
      }
      throw new Error(`AttributeError: unsupported method '${method}'`);
    }

    // Function call
    const callMatch = expr.match(/^([a-zA-Z_]\w*)\((.*)\)$/);
    if (callMatch) {
      const fnName = callMatch[1];
      const argsRaw = callMatch[2].trim();
      const args = argsRaw ? splitTopLevel(argsRaw, ",").map((a) => evalExpr(a, env)) : [];

      // Built-ins
      switch (fnName) {
        case "print":
          appendOutput(args.map(pyStr).join(" "));
          return null;
        case "input": {
          const val = inputQueue[inputIdx] ?? "";
          inputIdx += 1;
          return val;
        }
        case "len": {
          const v = args[0];
          if (typeof v === "string" || Array.isArray(v)) return v.length;
          if (v && typeof v === "object" && !isFunc(v)) return Object.keys(v).length;
          throw new Error("TypeError: object has no len()");
        }
        case "int": return Math.trunc(Number(args[0]));
        case "float": return Number(args[0]);
        case "str": return pyStr(args[0]);
        case "bool": return pyBool(args[0]);
        case "abs": return Math.abs(Number(args[0]));
        case "round": return Number(Number(args[0]).toFixed(args[1] !== undefined ? Number(args[1]) : 0));
        case "sum": return Array.isArray(args[0]) ? args[0].reduce<number>((a, b) => a + Number(b), 0) : 0;
        case "min": {
          const arr = Array.isArray(args[0]) ? args[0] : args;
          return Math.min(...arr.map(Number));
        }
        case "max": {
          const arr = Array.isArray(args[0]) ? args[0] : args;
          return Math.max(...arr.map(Number));
        }
        case "sorted": {
          const arr = Array.isArray(args[0]) ? [...args[0]] : [];
          return arr.sort((a, b) => Number(a) - Number(b));
        }
        case "range": {
          const nums = args.map(Number);
          let rStart = 0;
          let rStop = 0;
          let rStep = 1;
          if (nums.length === 1) rStop = nums[0];
          else if (nums.length === 2) { rStart = nums[0]; rStop = nums[1]; }
          else if (nums.length >= 3) { rStart = nums[0]; rStop = nums[1]; rStep = nums[2] || 1; }
          const res: number[] = [];
          if (rStep > 0) for (let i = rStart; i < rStop; i += rStep) res.push(i);
          else for (let i = rStart; i > rStop; i += rStep) res.push(i);
          return res;
        }
        case "type": {
          const v = args[0];
          if (v === null) return "<class 'NoneType'>";
          if (typeof v === "boolean") return "<class 'bool'>";
          if (typeof v === "number") return Number.isInteger(v) ? "<class 'int'>" : "<class 'float'>";
          if (typeof v === "string") return "<class 'str'>";
          if (Array.isArray(v)) return "<class 'list'>";
          return "<class 'dict'>";
        }
      }

      // User-defined function
      const fnVal = env[fnName] ?? globalEnv[fnName];
      if (fnVal && isFunc(fnVal)) {
        const localEnv: Record<string, PyValue> = { ...globalEnv, ...fnVal.env };
        fnVal.params.forEach((p, idx) => {
          localEnv[p] = args[idx] ?? null;
        });
        const res = execBlock(fnVal.body, localEnv);
        return res.returned ? res.value : null;
      }

      throw new Error(`NameError: name '${fnName}' is not defined`);
    }

    // Variable lookup
    if (/^[a-zA-Z_]\w*$/.test(expr)) {
      if (expr in env) return env[expr];
      if (expr in globalEnv) return globalEnv[expr];
      throw new Error(`NameError: name '${expr}' is not defined`);
    }

    throw new Error(`SyntaxError: Unable to evaluate expression '${expr}' in browser sandbox.`);
  }

  function execBlock(
    lines: string[],
    env: Record<string, PyValue>
  ): { returned: boolean; value: PyValue; broken?: boolean } {
    let i = 0;
    while (i < lines.length) {
      tick();
      const raw = lines[i];
      const cleaned = stripInlineComment(raw);
      if (!cleaned.trim()) {
        i++;
        continue;
      }
      const indent = getIndent(cleaned);
      const stmt = cleaned.trim();

      const collectBody = (startIdx: number): { body: string[]; nextIdx: number } => {
        const body: string[] = [];
        let j = startIdx;
        while (j < lines.length) {
          const nextClean = stripInlineComment(lines[j]);
          if (!nextClean.trim()) {
            j++;
            continue;
          }
          if (getIndent(nextClean) > indent) {
            body.push(lines[j]);
            j++;
          } else {
            break;
          }
        }
        return { body, nextIdx: j };
      };

      if (stmt === "pass") {
        i++;
        continue;
      }
      if (stmt === "break") {
        return { returned: false, value: null, broken: true };
      }
      if (stmt.startsWith("return")) {
        const valExpr = stmt.slice(6).trim();
        return { returned: true, value: valExpr ? evalExpr(valExpr, env) : null };
      }

      // Function def
      const defMatch = stmt.match(/^def\s+([a-zA-Z_]\w*)\(([^)]*)\):$/);
      if (defMatch) {
        const name = defMatch[1];
        const params = defMatch[2].trim() ? defMatch[2].split(",").map((p) => p.trim()) : [];
        const { body, nextIdx } = collectBody(i + 1);
        env[name] = { __pyFunc: true, name, params, body, env: { ...env } };
        if (env === globalEnv) globalEnv[name] = env[name];
        i = nextIdx;
        continue;
      }

      // if / elif / else
      if (stmt.startsWith("if ") && stmt.endsWith(":")) {
        const branches: { cond: string | null; body: string[] }[] = [];
        const firstCond = stmt.slice(3, -1).trim();
        const first = collectBody(i + 1);
        branches.push({ cond: firstCond, body: first.body });
        let cursor = first.nextIdx;

        while (cursor < lines.length) {
          const nextClean = stripInlineComment(lines[cursor]);
          if (!nextClean.trim()) {
            cursor++;
            continue;
          }
          if (getIndent(nextClean) !== indent) break;
          const nextStmt = nextClean.trim();
          if (nextStmt.startsWith("elif ") && nextStmt.endsWith(":")) {
            const c = nextStmt.slice(5, -1).trim();
            const b = collectBody(cursor + 1);
            branches.push({ cond: c, body: b.body });
            cursor = b.nextIdx;
          } else if (nextStmt === "else:") {
            const b = collectBody(cursor + 1);
            branches.push({ cond: null, body: b.body });
            cursor = b.nextIdx;
            break;
          } else {
            break;
          }
        }

        for (const br of branches) {
          if (br.cond === null || pyBool(evalExpr(br.cond, env))) {
            const res = execBlock(br.body, env);
            if (res.returned || res.broken) return res;
            break;
          }
        }
        i = cursor;
        continue;
      }

      // for loop
      const forMatch = stmt.match(/^for\s+([a-zA-Z_]\w*)\s+in\s+(.+):$/);
      if (forMatch) {
        const varName = forMatch[1];
        const iterable = evalExpr(forMatch[2], env);
        const { body, nextIdx } = collectBody(i + 1);
        const items: PyValue[] = Array.isArray(iterable)
          ? iterable
          : typeof iterable === "string"
            ? iterable.split("")
            : [];
        for (const item of items) {
          env[varName] = item;
          const res = execBlock(body, env);
          if (res.returned) return res;
          if (res.broken) break;
        }
        i = nextIdx;
        continue;
      }

      // while loop
      const whileMatch = stmt.match(/^while\s+(.+):$/);
      if (whileMatch) {
        const cond = whileMatch[1];
        const { body, nextIdx } = collectBody(i + 1);
        while (pyBool(evalExpr(cond, env))) {
          tick();
          const res = execBlock(body, env);
          if (res.returned) return res;
          if (res.broken) break;
        }
        i = nextIdx;
        continue;
      }

      // Augmented assignment
      const augMatch = stmt.match(/^([a-zA-Z_]\w*)\s*(\+=|-=|\*=)\s*(.+)$/);
      if (augMatch) {
        const name = augMatch[1];
        const op = augMatch[2];
        const cur = Number(env[name] ?? globalEnv[name] ?? 0);
        const rhs = Number(evalExpr(augMatch[3], env));
        env[name] = op === "+=" ? cur + rhs : op === "-=" ? cur - rhs : cur * rhs;
        i++;
        continue;
      }

      // Assignment (variable = expr)
      const assignMatch = stmt.match(/^([a-zA-Z_]\w*)\s*=(?!=)\s*(.+)$/);
      if (assignMatch) {
        const name = assignMatch[1];
        const val = evalExpr(assignMatch[2], env);
        env[name] = val;
        i++;
        continue;
      }

      // Expression statement
      evalExpr(stmt, env);
      i++;
    }
    return { returned: false, value: null };
  }

  try {
    execBlock(code.split(/\r?\n/), globalEnv);
    return {
      stdout: outputLines.join("\n"),
      stderr: "",
      executionMs: Math.round(performance.now() - start),
      provider: "browser-sandbox",
    };
  } catch (err) {
    return {
      stdout: outputLines.join("\n"),
      stderr: err instanceof Error ? err.message : "Unknown execution error",
      executionMs: Math.round(performance.now() - start),
      provider: "browser-sandbox",
    };
  }
}
