use std::collections::{HashMap, VecDeque};
use std::hash::Hash;

#[derive(Debug, Clone, PartialEq, Eq)]
pub struct BinarySearchStep {
    pub low: usize,
    pub mid: usize,
    pub high: usize,
    pub value: i64,
}

/// Returns the step-by-step trace and optional found index for Binary Search (`O(log n)`).
pub fn binary_search_trace(nums: &[i64], target: i64) -> (Vec<BinarySearchStep>, Option<usize>) {
    let mut trace = Vec::new();
    if nums.is_empty() {
        return (trace, None);
    }
    let mut low: usize = 0;
    let mut high: usize = nums.len() - 1;
    while low <= high {
        let mid = low + (high - low) / 2;
        let value = nums[mid];
        trace.push(BinarySearchStep {
            low,
            mid,
            high,
            value,
        });
        if value == target {
            return (trace, Some(mid));
        } else if value < target {
            low = mid + 1;
        } else if mid == 0 {
            break;
        } else {
            high = mid - 1;
        }
    }
    (trace, None)
}

/// Cosine similarity between two numeric vectors (used in Netflix/Spotify/RAG engines).
pub fn cosine_similarity(a: &[f64], b: &[f64]) -> Option<f64> {
    if a.len() != b.len() || a.is_empty() {
        return None;
    }
    let mut dot = 0.0;
    let mut mag_a = 0.0;
    let mut mag_b = 0.0;
    for (&x, &y) in a.iter().zip(b.iter()) {
        dot += x * y;
        mag_a += x * x;
        mag_b += y * y;
    }
    let denom = mag_a.sqrt() * mag_b.sqrt();
    if denom == 0.0 {
        None
    } else {
        Some(dot / denom)
    }
}

/// Compact LRU Cache modeled on Redis / CDN edge eviction.
#[derive(Debug)]
pub struct LruCache<K, V> {
    capacity: usize,
    order: VecDeque<K>,
    map: HashMap<K, V>,
}

impl<K: Eq + Hash + Clone, V> LruCache<K, V> {
    pub fn new(capacity: usize) -> Self {
        Self {
            capacity,
            order: VecDeque::new(),
            map: HashMap::new(),
        }
    }

    fn touch(&mut self, key: &K) {
        self.order.retain(|k| k != key);
        self.order.push_back(key.clone());
    }

    pub fn get(&mut self, key: &K) -> Option<&V> {
        if self.map.contains_key(key) {
            self.touch(key);
            self.map.get(key)
        } else {
            None
        }
    }

    /// Inserts key/value, returning the evicted key (if capacity was exceeded).
    pub fn put(&mut self, key: K, value: V) -> Option<K> {
        if self.capacity == 0 {
            return None;
        }
        let mut evicted = None;
        if self.map.contains_key(&key) {
            self.touch(&key);
        } else {
            if self.map.len() >= self.capacity {
                if let Some(old) = self.order.pop_front() {
                    self.map.remove(&old);
                    evicted = Some(old);
                }
            }
            self.order.push_back(key.clone());
        }
        self.map.insert(key, value);
        evicted
    }

    pub fn keys_in_order(&self) -> Vec<K> {
        self.order.iter().cloned().collect()
    }
}

#[cfg(test)]
mod tests {
    use super::*;

    #[test]
    fn binary_search_finds_target_with_trace() {
        let nums = [10, 22, 35, 48, 59, 71, 88];
        let (trace, found) = binary_search_trace(&nums, 59);
        assert_eq!(found, Some(4));
        assert_eq!(trace.len(), 3);
    }

    #[test]
    fn cosine_similarity_scores_identical_vectors_as_one() {
        let sim = cosine_similarity(&[0.8, 0.2, 0.9], &[0.8, 0.2, 0.9]).unwrap();
        assert!((sim - 1.0).abs() < 1e-9);
    }

    #[test]
    fn lru_evicts_least_recently_used_item() {
        let mut cache = LruCache::new(2);
        assert_eq!(cache.put("movieA", 1), None);
        assert_eq!(cache.put("movieB", 2), None);
        assert_eq!(cache.get(&"movieA"), Some(&1));
        assert_eq!(cache.put("movieC", 3), Some("movieB"));
        assert_eq!(cache.keys_in_order(), vec!["movieA", "movieC"]);
    }
}
