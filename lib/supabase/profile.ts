import { supabase } from "./client";

export async function getCreatorProfile(userId: string) {
  const { data, error } = await supabase
    .from("creator_profiles")
    .select("*")
    .eq("user_id", userId)
    .maybeSingle();

  if (error) {
    console.error("UPSERT ERROR:", error);
    return null;
  }

  return data;
}

export async function upsertCreatorProfile(profile: any) {
  const { data, error } = await supabase
    .from("creator_profiles")
    .upsert(profile, {
      onConflict: "user_id",
    })
    .select()
    .single();

  if (error) {
    console.error("UPSERT ERROR:", {
        message: error.message,
        details: error.details,
        hint: error.hint,
        code: error.code,
      });
    return null;
  }

  return data;
}