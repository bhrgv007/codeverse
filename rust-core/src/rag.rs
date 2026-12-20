use std::collections::{HashMap, HashSet};

#[derive(Debug, Clone)]
pub struct RagDoc {
    pub id: String,
    pub title: String,
    pub text: String,
}

#[derive(Debug, Clone, PartialEq)]
pub struct RagHit {
    pub id: String,
    pub title: String,
    pub score: f64,
    pub snippet: String,
}

/// Zero-dependency pure-Rust RAG Retriever using TF cosine similarity over tokenized text.
/// Designed to swap seamlessly with dense vector embeddings (`pgvector` / ONNX) later.
#[derive(Debug, Default)]
pub struct RagStore {
    docs: Vec<RagDoc>,
    vocab_vecs: Vec<HashMap<String, f64>>,
}

impl RagStore {
    pub fn new() -> Self {
        Self::default()
    }

    fn tokenize(text: &str) -> Vec<String> {
        let stop: HashSet<&str> = ["the", "is", "a", "an", "of", "to", "in", "and", "for", "on", "with", "how"]
            .into_iter()
            .collect();
        text.to_lowercase()
            .split(|c: char| !c.is_alphanumeric() && c != '_' && c != '-')
            .filter(|t| t.len() > 1 && !stop.contains(t))
            .map(str::to_string)
            .collect()
    }

    fn term_freq(text: &str) -> HashMap<String, f64> {
        let mut counts: HashMap<String, f64> = HashMap::new();
        for tok in Self::tokenize(text) {
            *counts.entry(tok).or_insert(0.0) += 1.0;
        }
        counts
    }

    fn sparse_cosine(a: &HashMap<String, f64>, b: &HashMap<String, f64>) -> f64 {
        let mut dot = 0.0;
        let mut mag_a = 0.0;
        let mut mag_b = 0.0;
        for (k, &va) in a {
            mag_a += va * va;
            if let Some(&vb) = b.get(k) {
                dot += va * vb;
            }
        }
        for &vb in b.values() {
            mag_b += vb * vb;
        }
        let denom = mag_a.sqrt() * mag_b.sqrt();
        if denom == 0.0 {
            0.0
        } else {
            dot / denom
        }
    }

    pub fn add_doc(&mut self, id: &str, title: &str, text: &str) {
        let combined = format!("{title} {text}");
        let vec = Self::term_freq(&combined);
        self.docs.push(RagDoc {
            id: id.to_string(),
            title: title.to_string(),
            text: text.to_string(),
        });
        self.vocab_vecs.push(vec);
    }

    pub fn retrieve(&self, query: &str, top_k: usize) -> Vec<RagHit> {
        let qvec = Self::term_freq(query);
        let mut hits: Vec<RagHit> = self
            .docs
            .iter()
            .zip(self.vocab_vecs.iter())
            .filter_map(|(doc, dvec)| {
                let score = Self::sparse_cosine(&qvec, dvec);
                if score > 0.0 {
                    Some(RagHit {
                        id: doc.id.clone(),
                        title: doc.title.clone(),
                        score,
                        snippet: doc.text.clone(),
                    })
                } else {
                    None
                }
            })
            .collect();
        hits.sort_by(|a, b| b.score.partial_cmp(&a.score).unwrap_or(std::cmp::Ordering::Equal));
        hits.truncate(top_k);
        hits
    }
}

#[cfg(test)]
mod tests {
    use super::*;

    #[test]
    fn retrieves_most_relevant_chunks() {
        let mut store = RagStore::new();
        store.add_doc("l-nflx-1", "Netflix CDN", "Open Connect CDN caches video chunks near ISP for ABR.");
        store.add_doc("l-amzn-2", "Amazon Locks", "Atomic SQL updates prevent overselling in flash sales.");
        store.add_doc("l-vllm-1", "vLLM Serving", "PagedAttention manages KV cache and continuous batching.");

        let hits = store.retrieve("kv cache pagedattention vllm", 2);
        assert_eq!(hits[0].id, "l-vllm-1");
        assert!(hits[0].score > 0.5);
    }
}
