/// Production Token Bucket Rate Limiter modeled on the Cloudflare / API Guard teardown.
#[derive(Debug, Clone)]
pub struct TokenBucket {
    capacity: f64,
    tokens: f64,
    refill_per_sec: f64,
    last_refill_ms: u64,
}

impl TokenBucket {
    pub fn new(capacity: u32, refill_per_sec: f64, now_ms: u64) -> Self {
        let cap = capacity as f64;
        Self {
            capacity: cap,
            tokens: cap,
            refill_per_sec,
            last_refill_ms: now_ms,
        }
    }

    fn refill(&mut self, now_ms: u64) {
        if now_ms > self.last_refill_ms {
            let elapsed_sec = (now_ms - self.last_refill_ms) as f64 / 1000.0;
            self.tokens = (self.tokens + elapsed_sec * self.refill_per_sec).min(self.capacity);
            self.last_refill_ms = now_ms;
        }
    }

    /// Returns `true` when the request is allowed (HTTP 200), `false` when rate-limited (HTTP 429).
    pub fn allow(&mut self, cost: f64, now_ms: u64) -> bool {
        self.refill(now_ms);
        if self.tokens >= cost {
            self.tokens -= cost;
            true
        } else {
            false
        }
    }

    pub fn remaining(&self) -> f64 {
        self.tokens
    }
}

#[cfg(test)]
mod tests {
    use super::*;

    #[test]
    fn allows_burst_then_blocks_until_refill() {
        let mut bucket = TokenBucket::new(2, 1.0, 0);
        assert!(bucket.allow(1.0, 0));
        assert!(bucket.allow(1.0, 0));
        assert!(!bucket.allow(1.0, 0));
        // After 1 second, 1 token is refilled
        assert!(bucket.allow(1.0, 1_000));
    }
}
