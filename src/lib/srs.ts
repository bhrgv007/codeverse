export type SrsRating = "again" | "good" | "easy";

export interface SrsEntry {
  intervalDays: number;
  ease: number;
  reps: number;
  dueAt: number; // epoch ms
}

export type SrsMap = Record<string, SrsEntry>;

const STORAGE_KEY = "codeverse_srs_v1";
const DAY_MS = 24 * 60 * 60 * 1000;

export function loadSrsMap(): SrsMap {
  if (typeof window === "undefined") return {};
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    return raw ? (JSON.parse(raw) as SrsMap) : {};
  } catch {
    return {};
  }
}

export function saveSrsMap(map: SrsMap): void {
  if (typeof window === "undefined") return;
  try {
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify(map));
  } catch {
    // Ignore storage quota errors
  }
}

export function computeNextSrs(prev: SrsEntry | undefined, rating: SrsRating, now = Date.now()): SrsEntry {
  const ease = prev?.ease ?? 2.5;
  const reps = prev?.reps ?? 0;
  const interval = prev?.intervalDays ?? 0;

  if (rating === "again") {
    return {
      intervalDays: 0,
      ease: Math.max(1.3, ease - 0.2),
      reps: 0,
      dueAt: now + 10 * 60 * 1000, // retry in 10 minutes
    };
  }

  if (rating === "easy") {
    const nextInterval = reps === 0 ? 4 : Math.max(2, Math.round(interval * ease * 1.3));
    return {
      intervalDays: nextInterval,
      ease: Math.min(3.0, ease + 0.15),
      reps: reps + 1,
      dueAt: now + nextInterval * DAY_MS,
    };
  }

  // "good"
  const nextInterval = reps === 0 ? 1 : reps === 1 ? 3 : Math.max(2, Math.round(interval * ease));
  return {
    intervalDays: nextInterval,
    ease,
    reps: reps + 1,
    dueAt: now + nextInterval * DAY_MS,
  };
}

export function countDueFlashcards(cardIds: string[], map: SrsMap, now = Date.now()): number {
  return cardIds.filter((id) => {
    const entry = map[id];
    return !entry || entry.dueAt <= now;
  }).length;
}
