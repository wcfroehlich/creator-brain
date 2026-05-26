import { supabase } from "./client";

/* =========================
   GET PLATFORM METRICS
========================= */

export async function getPlatformMetrics(
  userId: string
) {
  const { data, error } = await supabase
    .from("creator_platform_metrics")
    .select("*")
    .eq("user_id", userId)
    .order("recorded_at", {
      ascending: false,
    });

  if (error) {
    console.error(
      "GET PLATFORM METRICS ERROR:",
      error
    );

    return [];
  }

  return data;
}

/* =========================
   CREATE PLATFORM METRIC
========================= */

export async function createPlatformMetric({
  user_id,
  platform,
  metric_type,
  metric_value,
}: {
  user_id: string;

  platform: string;

  metric_type: string;

  metric_value: number;
}) {
  const { data, error } = await supabase
    .from("creator_platform_metrics")
    .insert([
      {
        user_id,

        platform,

        metric_type,

        metric_value,
      },
    ])
    .select()
    .single();

  if (error) {
    console.error(
      "CREATE PLATFORM METRIC ERROR:",
      error
    );

    return null;
  }

  return data;
}