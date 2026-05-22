import { supabase } from "./client";

export async function getContentItems(userId: string) {
  const { data, error } = await supabase
    .from("content_items")
    .select("*")
    .eq("user_id", userId)
    .order("created_at", { ascending: false });

  if (error) {
    console.error(error);
    return [];
  }

  return data;
}

export async function createContentItem(item: any) {
  const { data, error } = await supabase
    .from("content_items")
    .insert([item])
    .select();

  if (error) {
    console.error(error);
    return null;
  }

  return data[0];
}

export async function updateContentItem(
  id: string,
  updates: any
) {
  const { data, error } = await supabase
    .from("content_items")
    .update(updates)
    .eq("id", id)
    .select();

  if (error) {
    console.error(error);
    return null;
  }

  return data[0];
}

export async function deleteContentItem(id: string) {
  const { error } = await supabase
    .from("content_items")
    .delete()
    .eq("id", id);

  if (error) {
    console.error(error);
  }
}