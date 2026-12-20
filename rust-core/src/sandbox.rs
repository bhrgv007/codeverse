use std::collections::BTreeMap;

#[derive(Debug, Clone, PartialEq)]
pub struct TraceEntry {
    pub line: usize,
    pub variable: String,
    pub op: String,
    pub value: String,
}

#[derive(Debug, Clone, PartialEq)]
pub struct SandboxResult {
    pub stdout: Vec<String>,
    pub variables: BTreeMap<String, String>,
    pub trace: Vec<TraceEntry>,
    pub steps_used: usize,
}

/// Safe, zero-`unsafe`, bounded Python-subset evaluator for variable tracing & micro-snippets.
/// Supports integer/string assignments (`=`, `+=`, `-=`), comments, and `print(...)`.
pub fn evaluate_subset(code: &str, max_steps: usize) -> Result<SandboxResult, String> {
    let mut vars: BTreeMap<String, String> = BTreeMap::new();
    let mut stdout: Vec<String> = Vec::new();
    let mut trace: Vec<TraceEntry> = Vec::new();
    let mut steps = 0;

    for (idx, raw) in code.lines().enumerate() {
        let line_no = idx + 1;
        let line = raw.trim();
        if line.is_empty() || line.starts_with('#') {
            continue;
        }
        steps += 1;
        if steps > max_steps {
            return Err(format!("Step limit exceeded ({max_steps} steps)"));
        }

        if let Some(inner) = line.strip_prefix("print(").and_then(|s| s.strip_suffix(')')) {
            let trimmed = inner.trim();
            let rendered = eval_expr(trimmed, &vars);
            stdout.push(rendered);
            continue;
        }

        for op in ["+=", "-=", "="] {
            if let Some((lhs, rhs)) = line.split_once(op) {
                let var = lhs.trim();
                let rhs = rhs.trim();
                if is_ident(var) && !rhs.starts_with('=') {
                    let next_val = if op == "+=" || op == "-=" {
                        let cur = vars
                            .get(var)
                            .and_then(|v| v.parse::<i64>().ok())
                            .unwrap_or(0);
                        let delta = eval_int(rhs, &vars).unwrap_or(0);
                        let res = if op == "+=" { cur + delta } else { cur - delta };
                        res.to_string()
                    } else {
                        eval_expr(rhs, &vars)
                    };
                    trace.push(TraceEntry {
                        line: line_no,
                        variable: var.to_string(),
                        op: op.to_string(),
                        value: next_val.clone(),
                    });
                    vars.insert(var.to_string(), next_val);
                    break;
                }
            }
        }
    }

    Ok(SandboxResult {
        stdout,
        variables: vars,
        trace,
        steps_used: steps,
    })
}

fn is_ident(s: &str) -> bool {
    let mut chars = s.chars();
    match chars.next() {
        Some(c) if c.is_ascii_alphabetic() || c == '_' => {
            chars.all(|ch| ch.is_ascii_alphanumeric() || ch == '_')
        }
        _ => false,
    }
}

fn eval_int(expr: &str, vars: &BTreeMap<String, String>) -> Option<i64> {
    if let Ok(n) = expr.parse::<i64>() {
        return Some(n);
    }
    if let Some(v) = vars.get(expr) {
        return v.parse::<i64>().ok();
    }
    if let Some((a, b)) = expr.split_once('+') {
        return Some(eval_int(a.trim(), vars)? + eval_int(b.trim(), vars)?);
    }
    if let Some((a, b)) = expr.split_once('-') {
        return Some(eval_int(a.trim(), vars)? - eval_int(b.trim(), vars)?);
    }
    None
}

fn eval_expr(expr: &str, vars: &BTreeMap<String, String>) -> String {
    if (expr.starts_with('"') && expr.ends_with('"'))
        || (expr.starts_with('\'') && expr.ends_with('\''))
    {
        return expr[1..expr.len() - 1].to_string();
    }
    if let Some(n) = eval_int(expr, vars) {
        return n.to_string();
    }
    if let Some(v) = vars.get(expr) {
        return v.clone();
    }
    expr.to_string()
}

#[cfg(test)]
mod tests {
    use super::*;

    #[test]
    fn traces_assignments_and_prints_output() {
        let code = r#"
ram = 16
used = 6
free = ram - used
used += 2
print(free)
"#;
        let res = evaluate_subset(code, 100).unwrap();
        assert_eq!(res.stdout, vec!["10"]);
        assert_eq!(res.variables.get("used").map(String::as_str), Some("8"));
        assert_eq!(res.trace.len(), 4);
    }

    #[test]
    fn enforces_step_limit() {
        let err = evaluate_subset("a = 1\nb = 2\nc = 3", 2).unwrap_err();
        assert!(err.contains("Step limit exceeded"));
    }
}
