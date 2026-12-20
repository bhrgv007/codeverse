/// Pure-Rust, zero-dependency certification readiness & XP scoring engine.
/// Designed with clean data contracts so it can be wrapped as an MCP tool
/// or mounted inside Anthropic Rattle / agent runtimes without rewriting logic.

#[derive(Debug, Clone, PartialEq, Eq)]
pub struct ReadinessReport {
    pub correct: usize,
    pub total: usize,
    pub accuracy_pct: usize,
    pub xp_awarded: usize,
    pub exam_ready: bool,
    pub band: &'static str,
}

pub fn score_exam(correct: usize, total: usize) -> ReadinessReport {
    let safe_total = total.max(1);
    let safe_correct = correct.min(safe_total);
    let accuracy_pct = (safe_correct * 100) / safe_total;
    let xp_awarded = safe_correct * 20;
    let (exam_ready, band) = if accuracy_pct >= 80 {
        (true, "ready")
    } else if accuracy_pct >= 60 {
        (false, "almost-ready")
    } else {
        (false, "needs-review")
    };

    ReadinessReport {
        correct: safe_correct,
        total: safe_total,
        accuracy_pct,
        xp_awarded,
        exam_ready,
        band,
    }
}

#[cfg(test)]
mod tests {
    use super::*;

    #[test]
    fn scores_passing_exam() {
        let r = score_exam(4, 5);
        assert_eq!(r.accuracy_pct, 80);
        assert_eq!(r.xp_awarded, 80);
        assert!(r.exam_ready);
        assert_eq!(r.band, "ready");
    }

    #[test]
    fn clamps_overflow_and_zero_total() {
        let r = score_exam(5, 0);
        assert_eq!(r.total, 1);
        assert_eq!(r.correct, 1);
        assert_eq!(r.accuracy_pct, 100);
    }
}
