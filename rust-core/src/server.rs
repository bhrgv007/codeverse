use std::io::{Read, Write};
use std::net::{TcpListener, TcpStream};
use std::sync::atomic::{AtomicUsize, Ordering};
use std::sync::{Arc, Mutex};
use std::thread;
use std::time::{Duration, SystemTime, UNIX_EPOCH};

use crate::algorithms::binary_search_trace;
use crate::certs::score_exam;
use crate::rag::RagStore;
use crate::rate_limit::TokenBucket;
use crate::sandbox::evaluate_subset;
use crate::search::InvertedIndex;
use crate::srs::{compute_next_srs, SrsRating};

pub struct AppState {
    pub index: InvertedIndex,
    pub rag: RagStore,
    pub bucket: Mutex<TokenBucket>,
}

fn now_ms() -> u64 {
    SystemTime::now()
        .duration_since(UNIX_EPOCH)
        .map(|d| d.as_millis() as u64)
        .unwrap_or(0)
}

fn json_escape(s: &str) -> String {
    let mut out = String::with_capacity(s.len());
    for ch in s.chars() {
        match ch {
            '"' => out.push_str("\\\""),
            '\\' => out.push_str("\\\\"),
            '\n' => out.push_str("\\n"),
            '\r' => out.push_str("\\r"),
            '\t' => out.push_str("\\t"),
            c if (c as u32) < 0x20 => out.push_str(&format!("\\u{:04x}", c as u32)),
            c => out.push(c),
        }
    }
    out
}

fn extract_query_param<'a>(path: &'a str, key: &str) -> Option<String> {
    let (_, query) = path.split_once('?')?;
    for pair in query.split('&') {
        if let Some((k, v)) = pair.split_once('=') {
            if k == key {
                return Some(url_decode(v));
            }
        }
    }
    None
}

fn url_decode(s: &str) -> String {
    let mut raw: Vec<u8> = Vec::with_capacity(s.len());
    let mut bytes = s.bytes();
    while let Some(b) = bytes.next() {
        if b == b'+' {
            raw.push(b' ');
        } else if b == b'%' {
            let h1 = bytes.next().unwrap_or(b'0');
            let h2 = bytes.next().unwrap_or(b'0');
            let hex = [h1, h2];
            if let Ok(hex_str) = std::str::from_utf8(&hex) {
                if let Ok(val) = u8::from_str_radix(hex_str, 16) {
                    raw.push(val);
                }
            }
        } else {
            raw.push(b);
        }
    }
    String::from_utf8_lossy(&raw).into_owned()
}

fn respond(stream: &mut TcpStream, status: &str, body: &str) {
    let resp = format!(
        "HTTP/1.1 {status}\r\nContent-Type: application/json\r\nAccess-Control-Allow-Origin: *\r\nContent-Length: {}\r\nConnection: close\r\n\r\n{body}",
        body.len()
    );
    let _ = stream.write_all(resp.as_bytes());
    let _ = stream.flush();
}

pub fn handle_request(method: &str, path: &str, body: &str, state: &Arc<AppState>) -> (&'static str, String) {
    let route = path.split('?').next().unwrap_or(path);

    if method == "OPTIONS" {
        return ("204 No Content", String::new());
    }

    if route == "/health" {
        return (
            "200 OK",
            r#"{"ok":true,"service":"codeverse-core","runtime":"rust-std"}"#.to_string(),
        );
    }

    if method == "GET" && route == "/v1/manifest" {
        return (
            "200 OK",
            r#"{"service":"codeverse-core","runtime":"rust-std","protocol":"rest-json","mcpReady":false,"note":"REST companion service; wrap via MCP adapter for Rattle/Claude Code","tools":["/v1/rag","/v1/search","/v1/algo/binary-search","/v1/srs","/v1/rate-limit","/v1/sandbox","/v1/certs/score"]}"#.to_string(),
        );
    }

    if method == "GET" && route == "/v1/certs/score" {
        let correct: usize = extract_query_param(path, "correct")
            .and_then(|v| v.parse().ok())
            .unwrap_or(0);
        let total: usize = extract_query_param(path, "total")
            .and_then(|v| v.parse().ok())
            .unwrap_or(1);
        let r = score_exam(correct, total);
        return (
            "200 OK",
            format!(
                r#"{{"correct":{},"total":{},"accuracyPct":{},"xpAwarded":{},"examReady":{},"band":"{}"}}"#,
                r.correct, r.total, r.accuracy_pct, r.xp_awarded, r.exam_ready, r.band
            ),
        );
    }

    if method == "GET" && route == "/v1/search" {
        let q = extract_query_param(path, "q").unwrap_or_default();
        let ranked = state.index.query_ranked(&q);
        let items: Vec<String> = ranked
            .iter()
            .map(|(id, score)| format!(r#"{{"id":"{}","score":{score}}}"#, json_escape(id)))
            .collect();
        return (
            "200 OK",
            format!(r#"{{"query":"{}","results":[{}]}}"#, json_escape(&q), items.join(",")),
        );
    }

    if method == "GET" && route == "/v1/rag" {
        let q = extract_query_param(path, "q").unwrap_or_default();
        let k: usize = extract_query_param(path, "k")
            .and_then(|v| v.parse().ok())
            .unwrap_or(3)
            .clamp(1, 10);
        let hits = state.rag.retrieve(&q, k);
        let items: Vec<String> = hits
            .iter()
            .map(|h| {
                format!(
                    r#"{{"id":"{}","title":"{}","score":{:.4},"snippet":"{}"}}"#,
                    json_escape(&h.id),
                    json_escape(&h.title),
                    h.score,
                    json_escape(&h.snippet)
                )
            })
            .collect();
        return (
            "200 OK",
            format!(
                r#"{{"query":"{}","topK":{k},"hits":[{}]}}"#,
                json_escape(&q),
                items.join(",")
            ),
        );
    }

    if method == "GET" && route == "/v1/algo/binary-search" {
        let target: i64 = extract_query_param(path, "target")
            .and_then(|v| v.parse().ok())
            .unwrap_or(59);
        let nums = [10, 22, 35, 48, 59, 71, 88];
        let (trace, found) = binary_search_trace(&nums, target);
        let steps: Vec<String> = trace
            .iter()
            .map(|s| {
                format!(
                    r#"{{"low":{},"mid":{},"high":{},"value":{}}}"#,
                    s.low, s.mid, s.high, s.value
                )
            })
            .collect();
        let found_json = found.map(|i| i.to_string()).unwrap_or_else(|| "null".to_string());
        return (
            "200 OK",
            format!(
                r#"{{"target":{target},"found":{found_json},"steps":[{}]}}"#,
                steps.join(",")
            ),
        );
    }

    if method == "POST" && route == "/v1/rate-limit" {
        let allowed = state
            .bucket
            .lock()
            .map(|mut b| b.allow(1.0, now_ms()))
            .unwrap_or(false);
        let status = if allowed { "200 OK" } else { "429 Too Many Requests" };
        return (status, format!(r#"{{"allowed":{allowed}}}"#));
    }

    if method == "POST" && route == "/v1/srs" {
        let rating = if body.contains("again") {
            SrsRating::Again
        } else if body.contains("easy") {
            SrsRating::Easy
        } else {
            SrsRating::Good
        };
        let next = compute_next_srs(None, rating, now_ms());
        return (
            "200 OK",
            format!(
                r#"{{"intervalDays":{},"ease":{:.2},"reps":{},"dueAt":{}}}"#,
                next.interval_days, next.ease, next.reps, next.due_at_ms
            ),
        );
    }

    if method == "POST" && route == "/v1/sandbox" {
        match evaluate_subset(body, 200) {
            Ok(res) => {
                let out: Vec<String> = res
                    .stdout
                    .iter()
                    .map(|l| format!(r#""{}""#, json_escape(l)))
                    .collect();
                let trace: Vec<String> = res
                    .trace
                    .iter()
                    .map(|t| {
                        format!(
                            r#"{{"line":{},"variable":"{}","op":"{}","value":"{}"}}"#,
                            t.line,
                            json_escape(&t.variable),
                            json_escape(&t.op),
                            json_escape(&t.value)
                        )
                    })
                    .collect();
                return (
                    "200 OK",
                    format!(
                        r#"{{"stdout":[{}],"trace":[{}],"stepsUsed":{}}}"#,
                        out.join(","),
                        trace.join(","),
                        res.steps_used
                    ),
                );
            }
            Err(err) => {
                return (
                    "400 Bad Request",
                    format!(r#"{{"error":"{}"}}"#, json_escape(&err)),
                );
            }
        }
    }

    ("404 Not Found", r#"{"error":"Not found"}"#.to_string())
}

pub fn build_default_state() -> Arc<AppState> {
    let mut index = InvertedIndex::new();
    index.insert("l-fund-1", "Computer CPU RAM Storage Kitchen Analogy");
    index.insert("l-nflx-1", "Netflix Open Connect CDN Adaptive Bitrate Streaming");
    index.insert("l-nflx-2", "Netflix Collaborative Filtering Cosine Similarity Recommendation");
    index.insert("l-amzn-1", "Amazon Inverted Index Search Millions Products");
    index.insert("l-amzn-2", "Amazon Flash Sale Atomic Locking Idempotency");
    index.insert("l-fb-1", "Facebook Social Graph BFS Mutual Friends");
    index.insert("l-fb-2", "Facebook News Feed Hybrid Fan-out Push Pull");
    index.insert("l-algo-1", "DSA Binary Search LRU Cache Big Tech");

    let mut rag = RagStore::new();
    rag.add_doc("l-fund-1", "Computer CPU, RAM & Storage", "CPU executes instructions; RAM holds active apps (volatile); SSD stores files permanently.");
    rag.add_doc("l-nflx-1", "Netflix CDN & ABR", "Open Connect CDN caches video chunks near ISPs; Adaptive Bitrate switches 360p to 4K smoothly.");
    rag.add_doc("l-amzn-2", "Amazon Flash Sale Locks", "Atomic SQL updates (WHERE stock > 0) and idempotency keys prevent overselling and double charges.");
    rag.add_doc("l-fb-1", "Facebook Social Graph BFS", "Social graphs use adjacency lists and BFS queues to find mutual friends and shortest hop distance.");
    rag.add_doc("l-tok-1", "Token Optimization & Prompt Caching", "Put static system prompts first and dynamic user messages last to maximize prefix KV cache hits.");
    rag.add_doc("l-vllm-1", "vLLM Serving", "PagedAttention removes KV cache fragmentation while continuous batching maximizes GPU throughput.");
    rag.add_doc("l-aie-2", "Agent Safety: Propose-Then-Commit", "Persist destructive agent actions as inspectable proposals and commit idempotently after human approval.");

    Arc::new(AppState {
        index,
        rag,
        bucket: Mutex::new(TokenBucket::new(60, 1.0, now_ms())),
    })
}

pub fn serve(addr: &str) -> std::io::Result<()> {
    let state = build_default_state();
    let active = Arc::new(AtomicUsize::new(0));
    const MAX_CONCURRENT: usize = 64;
    let listener = TcpListener::bind(addr)?;
    println!("codeverse-core HTTP server listening on http://{addr}");

    for incoming in listener.incoming() {
        let Ok(mut stream) = incoming else { continue };
        if active.load(Ordering::Relaxed) >= MAX_CONCURRENT {
            respond(&mut stream, "503 Service Unavailable", r#"{"error":"Server busy"}"#);
            continue;
        }
        let _ = stream.set_read_timeout(Some(Duration::from_secs(5)));
        let _ = stream.set_write_timeout(Some(Duration::from_secs(5)));
        let st = Arc::clone(&state);
        let counter = Arc::clone(&active);
        counter.fetch_add(1, Ordering::Relaxed);
        thread::spawn(move || {
            let mut buf = [0u8; 16384];
            let res = stream.read(&mut buf);
            if let Ok(n) = res {
                if n > 0 {
                    let raw = String::from_utf8_lossy(&buf[..n]);
                    let (head, body) = raw.split_once("\r\n\r\n").unwrap_or((&raw, ""));
                    let mut first = head.lines().next().unwrap_or("").split_whitespace();
                    let method = first.next().unwrap_or("GET");
                    let path = first.next().unwrap_or("/");
                    let (status, resp_body) = handle_request(method, path, body, &st);
                    respond(&mut stream, status, &resp_body);
                }
            }
            counter.fetch_sub(1, Ordering::Relaxed);
        });
    }
    Ok(())
}

#[cfg(test)]
mod tests {
    use super::*;

    #[test]
    fn health_and_search_routes_work() {
        let st = build_default_state();
        let (status, body) = handle_request("GET", "/health", "", &st);
        assert_eq!(status, "200 OK");
        assert!(body.contains("codeverse-core"));

        let (s2, b2) = handle_request("GET", "/v1/search?q=netflix+cdn", "", &st);
        assert_eq!(s2, "200 OK");
        assert!(b2.contains("l-nflx-1"));
    }

    #[test]
    fn sandbox_route_evaluates_code() {
        let st = build_default_state();
        let (status, body) = handle_request("POST", "/v1/sandbox", "x = 4\ny = 6\nprint(x + y)", &st);
        assert_eq!(status, "200 OK");
        assert!(body.contains("\"10\""));
    }
}
