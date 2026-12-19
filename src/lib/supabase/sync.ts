import { createSupabaseBrowserClient } from "@/lib/supabase/client";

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
