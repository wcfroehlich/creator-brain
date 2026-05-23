import { supabase } from "./client";

export async function getCreatorAssessment(userId: string) {
  const { data, error } = await supabase
    .from("creator_assessments")
    .select("*")
    .eq("user_id", userId)
    .order("created_at", { ascending: false })
    .limit(1)
    .maybeSingle();

  if (error) {
    console.error("GET CREATOR ASSESSMENT ERROR:", error);
    return null;
  }

  return data;
}

export async function createCreatorAssessment(assessment: any) {
  const { data, error } = await supabase
    .from("creator_assessments")
    .insert([assessment])
    .select()
    .single();

  if (error) {
    console.error("CREATE CREATOR ASSESSMENT ERROR:", error);
    return null;
  }

  return data;
}

export async function updateCreatorAssessment(id: string, updates: any) {
  const { data, error } = await supabase
    .from("creator_assessments")
    .update(updates)
    .eq("id", id)
    .select()
    .single();

  if (error) {
    console.error("UPDATE CREATOR ASSESSMENT ERROR:", error);
    return null;
  }

  return data;
}