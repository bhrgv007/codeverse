use std::collections::{BTreeSet, HashMap};

/// Fast in-memory Inverted Index modeled on the Amazon Search teardown.
#[derive(Debug, Default)]
pub struct InvertedIndex {
    postings: HashMap<String, BTreeSet<String>>,
}

impl InvertedIndex {
    pub fn new() -> Self {
        Self::default()
    }

    fn tokenize(text: &str) -> Vec<String> {
        text.to_lowercase()
            .split(|c: char| !c.is_alphanumeric() && c != '_' && c != '-')
            .filter(|t| !t.is_empty())
            .map(str::to_string)
            .collect()
    }

    pub fn insert(&mut self, doc_id: &str, text: &str) {
        for token in Self::tokenize(text) {
            self.postings
                .entry(token)
                .or_default()
                .insert(doc_id.to_string());
        }
    }

    /// Returns document IDs containing ALL query tokens via posting-list intersection.
    pub fn query_and(&self, query: &str) -> Vec<String> {
        let tokens = Self::tokenize(query);
        if tokens.is_empty() {
            return Vec::new();
        }
        let mut iter = tokens.into_iter().filter_map(|t| self.postings.get(&t));
        let Some(first) = iter.next() else {
            return Vec::new();
        };
        let mut acc: BTreeSet<String> = first.clone();
        for set in iter {
            acc = acc.intersection(set).cloned().collect();
            if acc.is_empty() {
                break;
            }
        }
        acc.into_iter().collect()
    }

    /// Returns `(doc_id, matched_token_count)` sorted descending by relevance score.
    pub fn query_ranked(&self, query: &str) -> Vec<(String, usize)> {
        let mut scores: HashMap<String, usize> = HashMap::new();
        for token in Self::tokenize(query) {
            if let Some(ids) = self.postings.get(&token) {
                for id in ids {
                    *scores.entry(id.clone()).or_insert(0) += 1;
                }
            }
        }
        let mut out: Vec<(String, usize)> = scores.into_iter().collect();
        out.sort_by(|a, b| b.1.cmp(&a.1).then_with(|| a.0.cmp(&b.0)));
        out
    }
}

#[cfg(test)]
mod tests {
    use super::*;

    #[test]
    fn intersects_multi_word_queries() {
        let mut idx = InvertedIndex::new();
        idx.insert("101", "Sony Wireless Earbuds");
        idx.insert("102", "Wired Earbuds Basic");
        idx.insert("103", "Wireless Gaming Mouse");
        assert_eq!(idx.query_and("wireless earbuds"), vec!["101"]);
    }

    #[test]
    fn ranks_by_matching_term_count() {
        let mut idx = InvertedIndex::new();
        idx.insert("a", "Python loops and functions");
        idx.insert("b", "Python dictionary hash map");
        let ranked = idx.query_ranked("python dictionary");
        assert_eq!(ranked[0].0, "b");
        assert_eq!(ranked[0].1, 2);
    }
}
