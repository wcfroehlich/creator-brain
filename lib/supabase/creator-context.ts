import { supabase } from "./client";

export type CreatorContext = {
  id?: string;
  user_id: string;
  creator_type: string | null;
  primary_goal: string | null;
  realistic_weekly_hours: number | null;
  best_work_time: string | null;
  primary_platform: string | null;
  life_constraints: string | null;
  burnout_triggers: string | null;
  success_definition: string | null;
};

export async function getCreatorContext(userId: string) {
  const { data, error } = await supabase
    .from("creator_context")
    .select("*")
    .eq("user_id", userId)
    .maybeSingle();

  if (error) {
    if (error.code === "PGRST116") {
      return null;
    }

    console.error("GET CREATOR CONTEXT ERROR:", {
      message: error.message,
      details: error.details,
      hint: error.hint,
      code: error.code,
    });

    return null;
  }

  return data;
}

export async function upsertCreatorContext(context: CreatorContext) {
  const { data, error } = await supabase
    .from("creator_context")
    .upsert(
      {
        ...context,
        updated_at: new Date().toISOString(),
      },
      {
        onConflict: "user_id",
      }
    )
    .select()
    .single();

  if (error) {
    console.error("UPSERT CREATOR CONTEXT ERROR:", {
      message: error.message,
      details: error.details,
      hint: error.hint,
      code: error.code,
    });

    return null;
  }

  return data;
}
