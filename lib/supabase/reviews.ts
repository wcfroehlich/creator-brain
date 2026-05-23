import { supabase } from "./client";

export async function createContentReview(review: any) {
  const { data, error } = await supabase
    .from("content_reviews")
    .insert([review])
    .select()
    .single();

  if (error) {
    console.error("CREATE REVIEW ERROR:", error);
    return null;
  }

  return data;
}

export async function getContentReviews(userId: string) {
  const { data, error } = await supabase
    .from("content_reviews")
    .select("*")
    .eq("user_id", userId)
    .order("created_at", { ascending: false });

  if (error) {
    console.error("GET REVIEWS ERROR:", error);
    return [];
  }

  return data;
}