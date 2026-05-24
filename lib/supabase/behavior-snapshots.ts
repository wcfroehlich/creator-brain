import { supabase } from "@/lib/supabase/client";

/* =========================
   CREATE SNAPSHOT
========================= */

export async function createBehaviorSnapshot(
  snapshot: any
) {
  const { data, error } =
    await supabase
      .from("creator_behavior_snapshots")
      .insert(snapshot)
      .select()
      .single();

  if (error) {
    console.error(error);

    return null;
  }

  return data;
}

/* =========================
   GET SNAPSHOTS
========================= */

export async function getBehaviorSnapshots(
  userId: string
) {
  const { data, error } =
    await supabase
      .from("creator_behavior_snapshots")
      .select("*")
      .eq("user_id", userId)
      .order("snapshot_date", {
        ascending: true,
      });

  if (error) {
    console.error(error);

    return [];
  }

  return data;
}