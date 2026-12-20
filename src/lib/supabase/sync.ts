import { createSupabaseBrowserClient } from "@/lib/supabase/client";
import { LESSONS } from "@/data/lessons";

/**
 * Safe Supabase persistence helpers.
 * All helpers no-op cleanly when Supabase is not configured (localStorage mode).
 */
export async function syncLessonCompletionToSupabase(
  userId: string,
  lessonId: string,
  xpReward: number
): Promise<boolean> {
  const supabase = createSupabaseBrowserClient();
  if (!supabase || userId.startsWith("local-")) return false;

  try {
    await supabase.from("user_progress").upsert(
      {
        user_id: userId,
        lesson_id: lessonId,
        status: "completed",
        completed_at: new Date().toISOString(),
      },
      { onConflict: "user_id,lesson_id" }
    );

    await supabase.from("user_xp").insert({
      user_id: userId,
      amount: xpReward,
      source: "lesson_completed",
      source_id: lessonId,
    });

    return true;
  } catch {
    return false;
  }
}

export async function syncBookmarkToSupabase(
  userId: string,
  lessonId: string,
  bookmarked: boolean
): Promise<boolean> {
  const supabase = createSupabaseBrowserClient();
  if (!supabase || userId.startsWith("local-")) return false;

  try {
    if (bookmarked) {
      await supabase
        .from("lesson_bookmarks")
        .upsert({ user_id: userId, lesson_id: lessonId }, { onConflict: "user_id,lesson_id" });
    } else {
      await supabase
        .from("lesson_bookmarks")
        .delete()
        .eq("user_id", userId)
        .eq("lesson_id", lessonId);
    }
    return true;
  } catch {
    return false;
  }
}

const LOCAL_PROGRESS_KEY = "codeverse_progress_v1";
const LOCAL_SYNCED_FLAG = "codeverse_supabase_progress_synced_v1";

function getLocalProgress(): { completedLessonIds: string[]; bookmarkedLessonIds: string[] } {
  if (typeof window === "undefined") {
    return { completedLessonIds: [], bookmarkedLessonIds: [] };
  }
  try {
    const raw = window.localStorage.getItem(LOCAL_PROGRESS_KEY);
    if (!raw) return { completedLessonIds: [], bookmarkedLessonIds: [] };
    const parsed = JSON.parse(raw);
    return {
      completedLessonIds: Array.isArray(parsed?.completedLessonIds) ? parsed.completedLessonIds : [],
      bookmarkedLessonIds: Array.isArray(parsed?.bookmarkedLessonIds) ? parsed.bookmarkedLessonIds : [],
    };
  } catch {
    return { completedLessonIds: [], bookmarkedLessonIds: [] };
  }
}

/**
 * One-time merge of browser `localStorage` progress into Supabase for a signed-in user.
 *
 * Matches local lessons to Supabase rows by `slug`, then upserts `user_progress`
 * and `lesson_bookmarks`. XP is inserted once (guarded by a local flag) to avoid
 * duplicating `user_xp` rows on repeat merges.
 *
 * Returns { synced, skipped } counts of lessons matched to Supabase.
 */
export async function mergeLocalProgressToSupabase(
  userId: string
): Promise<{ synced: number; skipped: number }> {
  const supabase = createSupabaseBrowserClient();
  if (!supabase || userId.startsWith("local-")) {
    return { synced: 0, skipped: 0 };
  }

  const { completedLessonIds, bookmarkedLessonIds } = getLocalProgress();
  if (completedLessonIds.length === 0 && bookmarkedLessonIds.length === 0) {
    return { synced: 0, skipped: 0 };
  }

  // Build slug -> Supabase lesson uuid map (curriculum content is small).
  let slugToLessonId = new Map<string, string>();
  try {
    const { data: lessons, error } = await supabase.from("lessons").select("id, slug");
    if (!error && lessons) {
      for (const row of lessons) {
        slugToLessonId.set(row.slug, row.id);
      }
    }
  } catch {
    // fall through; slugs won't be matched
  }

  let synced = 0;
  let skipped = 0;

  const now = new Date().toISOString();

  // 1. Upsert completed lessons (idempotent via user_id, lesson_id unique constraint).
  for (const lessonId of completedLessonIds) {
    const lesson = LESSONS.find((l) => l.id === lessonId);
    const slug = lesson?.slug;
    const supabaseLessonId = slug ? slugToLessonId.get(slug) : null;
    if (!supabaseLessonId) {
      skipped += 1;
      continue;
    }
    try {
      const xpReward = lesson?.xpReward ?? 0;
      await supabase.from("user_progress").upsert(
        {
          user_id: userId,
          lesson_id: supabaseLessonId,
          status: "completed",
          completed_at: now,
        },
        { onConflict: "user_id, lesson_id" }
      );
      synced += 1;
      // Insert XP once per merge (guarded by flag below) for this lesson.
      const alreadySynced =
        typeof window !== "undefined" &&
        window.localStorage.getItem(LOCAL_SYNCED_FLAG) === "true";
      if (!alreadySynced) {
        await supabase.from("user_xp").insert({
          user_id: userId,
          amount: xpReward,
          source: "lesson_completed",
          source_id: lessonId,
        });
      }
    } catch {
      skipped += 1;
    }
  }

  // 2. Upsert bookmarks (idempotent).
  for (const lessonId of bookmarkedLessonIds) {
    const lesson = LESSONS.find((l) => l.id === lessonId);
    const slug = lesson?.slug;
    const supabaseLessonId = slug ? slugToLessonId.get(slug) : null;
    if (!supabaseLessonId) {
      skipped += 1;
      continue;
    }
    try {
      await supabase.from("lesson_bookmarks").upsert(
        { user_id: userId, lesson_id: supabaseLessonId },
        { onConflict: "user_id, lesson_id" }
      );
    } catch {
      // ignore individual bookmark failures
    }
  }

  // Mark first-time merge complete so XP isn't re-inserted on subsequent merges.
  if (synced > 0 && typeof window !== "undefined") {
    try {
      window.localStorage.setItem(LOCAL_SYNCED_FLAG, "true");
    } catch {
      // ignore storage errors
    }
  }

  return { synced, skipped };
}
