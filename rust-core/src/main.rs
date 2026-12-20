use codeverse_core::algorithms::{binary_search_trace, cosine_similarity, LruCache};
use codeverse_core::rate_limit::TokenBucket;
use codeverse_core::sandbox::evaluate_subset;
use codeverse_core::search::InvertedIndex;
use codeverse_core::srs::{compute_next_srs, SrsRating};

fn main() {
    let args: Vec<String> = std::env::args().collect();
    let cmd = args.get(1).map(String::as_str).unwrap_or("all");

    if cmd == "serve" {
        let port = args
            .get(2)
            .cloned()
            .or_else(|| std::env::var("PORT").ok())
            .unwrap_or_else(|| "8080".to_string());
        let addr = format!("0.0.0.0:{port}");
        if let Err(err) = codeverse_core::server::serve(&addr) {
            eprintln!("Failed to start server on {addr}: {err}");
            std::process::exit(1);
        }
        return;
    }

    if cmd == "all" || cmd == "srs" {
        let s1 = compute_next_srs(None, SrsRating::Good, 0);
        let s2 = compute_next_srs(Some(s1), SrsRating::Good, 0);
        println!("[SRS] Good #1 -> {}d | Good #2 -> {}d (ease {:.2})", s1.interval_days, s2.interval_days, s2.ease);
    }

    if cmd == "all" || cmd == "search" {
        let mut idx = InvertedIndex::new();
        idx.insert("l-nflx-1", "Netflix Open Connect CDN Adaptive Bitrate Streaming");
        idx.insert("l-amzn-1", "Amazon Inverted Index Search Products Fast");
        idx.insert("l-fb-1", "Facebook Social Graph BFS Mutual Friends");
        println!("[Search] 'netflix cdn' -> {:?}", idx.query_and("netflix cdn"));
        println!("[Search] ranked 'graph friends' -> {:?}", idx.query_ranked("graph friends"));
    }

    if cmd == "all" || cmd == "algo" {
        let (trace, found) = binary_search_trace(&[10, 22, 35, 48, 59, 71, 88], 59);
        println!("[Algo] BinarySearch(59) -> index {:?} in {} steps", found, trace.len());
        let sim = cosine_similarity(&[0.8, 0.2, 0.9], &[0.7, 0.3, 0.85]).unwrap_or(0.0);
        println!("[Algo] CosineSimilarity -> {:.4}", sim);
        let mut lru = LruCache::new(2);
        lru.put("movieA", 1);
        lru.put("movieB", 2);
        lru.get(&"movieA");
        let evicted = lru.put("movieC", 3);
        println!("[Algo] LRU evicted -> {:?}, remaining -> {:?}", evicted, lru.keys_in_order());
    }

    if cmd == "all" || cmd == "rate-limit" {
        let mut bucket = TokenBucket::new(2, 1.0, 0);
        println!(
            "[RateLimit] req1={} req2={} req3={} after1s={}",
            bucket.allow(1.0, 0),
            bucket.allow(1.0, 0),
            bucket.allow(1.0, 0),
            bucket.allow(1.0, 1_000)
        );
    }

    if cmd == "all" || cmd == "sandbox" {
        let code = "total = 16\nused = 6\nfree = total - used\nprint(free)\n";
        match evaluate_subset(code, 50) {
            Ok(res) => println!("[Sandbox] stdout={:?} trace_steps={}", res.stdout, res.trace.len()),
            Err(e) => println!("[Sandbox] error={e}"),
        }
    }
}
