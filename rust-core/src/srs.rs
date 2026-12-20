#[derive(Debug, Clone, Copy, PartialEq, Eq)]
pub enum SrsRating {
    Again,
    Good,
    Easy,
}

#[derive(Debug, Clone, Copy, PartialEq)]
pub struct SrsEntry {
    pub interval_days: u32,
    pub ease: f64,
    pub reps: u32,
    pub due_at_ms: u64,
}

const DAY_MS: u64 = 24 * 60 * 60 * 1000;
const TEN_MIN_MS: u64 = 10 * 60 * 1000;

/// Compute the next SM-2 spaced repetition state matching `src/lib/srs.ts`.
pub fn compute_next_srs(prev: Option<SrsEntry>, rating: SrsRating, now_ms: u64) -> SrsEntry {
    let ease = prev.map_or(2.5, |p| p.ease);
    let reps = prev.map_or(0, |p| p.reps);
    let interval = prev.map_or(0, |p| p.interval_days);

    match rating {
        SrsRating::Again => SrsEntry {
            interval_days: 0,
            ease: (ease - 0.2).max(1.3),
            reps: 0,
            due_at_ms: now_ms.saturating_add(TEN_MIN_MS),
        },
        SrsRating::Easy => {
            let next_interval = if reps == 0 {
                4
            } else {
                ((interval as f64) * ease * 1.3).round().max(2.0) as u32
            };
            SrsEntry {
                interval_days: next_interval,
                ease: (ease + 0.15).min(3.0),
                reps: reps + 1,
                due_at_ms: now_ms.saturating_add(next_interval as u64 * DAY_MS),
            }
        }
        SrsRating::Good => {
            let next_interval = match reps {
                0 => 1,
                1 => 3,
                _ => ((interval as f64) * ease).round().max(2.0) as u32,
            };
            SrsEntry {
                interval_days: next_interval,
                ease,
                reps: reps + 1,
                due_at_ms: now_ms.saturating_add(next_interval as u64 * DAY_MS),
            }
        }
    }
}

pub fn count_due(entries: &[Option<SrsEntry>], now_ms: u64) -> usize {
    entries
        .iter()
        .filter(|e| match e {
            None => true,
            Some(item) => item.due_at_ms <= now_ms,
        })
        .count()
}

#[cfg(test)]
mod tests {
    use super::*;

    #[test]
    fn again_resets_reps_and_schedules_10_minutes() {
        let now = 1_000_000;
        let next = compute_next_srs(None, SrsRating::Again, now);
        assert_eq!(next.reps, 0);
        assert_eq!(next.interval_days, 0);
        assert_eq!(next.due_at_ms, now + TEN_MIN_MS);
    }

    #[test]
    fn good_progresses_1_to_3_to_scaled() {
        let now = 0;
        let r1 = compute_next_srs(None, SrsRating::Good, now);
        assert_eq!(r1.interval_days, 1);
        let r2 = compute_next_srs(Some(r1), SrsRating::Good, now);
        assert_eq!(r2.interval_days, 3);
        let r3 = compute_next_srs(Some(r2), SrsRating::Good, now);
        assert_eq!(r3.interval_days, 8);
    }

    #[test]
    fn easy_starts_at_4_days_and_boosts_ease() {
        let r1 = compute_next_srs(None, SrsRating::Easy, 0);
        assert_eq!(r1.interval_days, 4);
        assert!((r1.ease - 2.65).abs() < 1e-9);
    }
}
