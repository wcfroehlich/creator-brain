import { supabase } from "./client";

export type ContentReadinessStatus =
  | "needs_direction"
  | "ready_to_draft"
  | "ready_to_edit"
  | "ready_to_publish";

export type CreatorConfidence = "low" | "medium" | "high";

export type ContentIntelligence = {
  id?: string;
  user_id: string;
  content_item_id: string;
  viewer_promise: string | null;
  target_audience: string | null;
  content_format: string | null;
  readiness_status: ContentReadinessStatus | null;
  creator_confidence: CreatorConfidence | null;
  brain_notes: string | null;
  created_at?: string;
  updated_at?: string;
};

export async function getContentIntelligenceForUser(userId: string) {
  const { data, error } = await supabase
    .from("content_intelligence")
    .select("*")
    .eq("user_id", userId)
    .order("updated_at", { ascending: false });

  if (error) {
    console.error("GET CONTENT INTELLIGENCE FOR USER ERROR:", {
      message: error.message,
      details: error.details,
      hint: error.hint,
      code: error.code,
    });

    return [];
  }

  return data as ContentIntelligence[];
}

export async function getContentIntelligenceForItem(contentItemId: string) {
  const { data, error } = await supabase
    .from("content_intelligence")
    .select("*")
    .eq("content_item_id", contentItemId)
    .maybeSingle();

  if (error) {
    if (error.code === "PGRST116") {
      return null;
    }

    console.error("GET CONTENT INTELLIGENCE FOR ITEM ERROR:", {
      message: error.message,
      details: error.details,
      hint: error.hint,
      code: error.code,
    });

    return null;
  }

  return data as ContentIntelligence | null;
}

export async function upsertContentIntelligence(
  intelligence: ContentIntelligence
) {
  const { data, error } = await supabase
    .from("content_intelligence")
    .upsert(
      {
        ...intelligence,
        updated_at: new Date().toISOString(),
      },
      {
        onConflict: "content_item_id",
      }
    )
    .select()
    .single();

  if (error) {
    console.error("UPSERT CONTENT INTELLIGENCE ERROR:", {
      message: error.message,
      details: error.details,
      hint: error.hint,
      code: error.code,
    });

    return null;
  }

  return data as ContentIntelligence;
}
