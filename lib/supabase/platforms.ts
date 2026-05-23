import { supabase } from "./client";

export async function getConnectedPlatforms(userId: string) {
  const { data, error } = await supabase
    .from("connected_platforms")
    .select("*")
    .eq("user_id", userId)
    .order("created_at", { ascending: false });

  if (error) {
    console.error("GET CONNECTED PLATFORMS ERROR:", error);
    return [];
  }

  return data;
}

export async function createConnectedPlatform(platform: any) {
  const { data, error } = await supabase
    .from("connected_platforms")
    .insert([platform])
    .select()
    .single();

  if (error) {
    console.error("CREATE CONNECTED PLATFORM ERROR:", error);
    return null;
  }

  return data;
}

export async function updateConnectedPlatform(id: string, updates: any) {
  const { data, error } = await supabase
    .from("connected_platforms")
    .update(updates)
    .eq("id", id)
    .select()
    .single();

  if (error) {
    console.error("UPDATE CONNECTED PLATFORM ERROR:", error);
    return null;
  }

  return data;
}

export async function deleteConnectedPlatform(id: string) {
  const { error } = await supabase
    .from("connected_platforms")
    .delete()
    .eq("id", id);

  if (error) {
    console.error("DELETE CONNECTED PLATFORM ERROR:", error);
    return false;
  }

  return true;
}