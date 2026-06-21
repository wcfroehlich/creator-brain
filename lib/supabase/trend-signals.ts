import { supabase } from "./client";

export type TrendSignalStatus =
  | "new"
  | "watching"
  | "act_today"
  | "skip"
  | "used"
  | "archived";

export type TrendSourceType =
  | "manual"
  | "rss"
  | "reddit"
  | "youtube"
  | "google_trends"
  | "other";

export type TrendSignal = {
  id: string;
  user_id: string;
  title: string;
  summary: string | null;
  source_url: string | null;
  source_type: TrendSourceType;
  platform: string | null;
  topic: string | null;
  detected_at: string;
  status: TrendSignalStatus;
  trend_strength: number | null;
  audience_fit: number | null;
  brand_fit: number | null;
  platform_fit: number | null;
  urgency: number | null;
  effort: number | null;
  opportunity_score: number | null;
  recommended_action: string | null;
  rationale: string | null;
  created_at: string;
  updated_at: string;
};

export type CreateTrendSignalInput = Omit<
  TrendSignal,
  "id" | "detected_at" | "created_at" | "updated_at"
>;

export type UpdateTrendSignalInput = Partial<
  Omit<TrendSignal, "id" | "user_id" | "created_at" | "updated_at">
>;

function logTrendSignalError(label: string, error: any) {
  console.error(label, {
    message: error.message,
    details: error.details,
    hint: error.hint,
    code: error.code,
  });
}

export async function getTrendSignalsForUser(userId: string) {
  const { data, error } = await supabase
    .from("trend_signals")
    .select("*")
    .eq("user_id", userId)
    .order("detected_at", { ascending: false });

  if (error) {
    logTrendSignalError("GET TREND SIGNALS ERROR:", error);
    return [];
  }

  return data as TrendSignal[];
}

export async function createTrendSignal(input: CreateTrendSignalInput) {
  const { data, error } = await supabase
    .from("trend_signals")
    .insert([input])
    .select()
    .single();

  if (error) {
    logTrendSignalError("CREATE TREND SIGNAL ERROR:", error);
    return null;
  }

  return data as TrendSignal;
}

export async function updateTrendSignal(
  id: string,
  input: UpdateTrendSignalInput
) {
  const { data, error } = await supabase
    .from("trend_signals")
    .update({
      ...input,
      updated_at: new Date().toISOString(),
    })
    .eq("id", id)
    .select()
    .single();

  if (error) {
    logTrendSignalError("UPDATE TREND SIGNAL ERROR:", error);
    return null;
  }

  return data as TrendSignal;
}

export async function deleteTrendSignal(id: string) {
  const { error } = await supabase.from("trend_signals").delete().eq("id", id);

  if (error) {
    logTrendSignalError("DELETE TREND SIGNAL ERROR:", error);
    return false;
  }

  return true;
}
