import { supabase } from "./client";

/* =========================
   GET CONNECTED PLATFORMS
========================= */

export async function getConnectedPlatforms(
  userId: string
) {
  const { data, error } = await supabase
    .from("connected_platforms")
    .select("*")
    .eq("user_id", userId)
    .order("created_at", {
      ascending: false,
    });

  if (error) {
    console.error(
      "GET CONNECTED PLATFORMS ERROR:",
      error
    );

    return [];
  }

  return data;
}

/* =========================
   CONNECT PLATFORM
========================= */

export async function connectPlatform({
  user_id,
  platform_name,
}: {
  user_id: string;

  platform_name: string;
}) {
  const { data, error } = await supabase
    .from("connected_platforms")
    .insert([
      {
        user_id,

        // Legacy required column
        platform: platform_name,

        // New architecture column
        platform_name,

        platform_status: "connected",

        is_connected: true,
      },
    ])
    .select()
    .single();

  if (error) {
    console.error(
      "CONNECT PLATFORM ERROR:",
      {
        message: error.message,
        details: error.details,
        hint: error.hint,
        code: error.code,
      }
    );

    return null;
  }

  return data;
}

/* =========================
   DISCONNECT PLATFORM
========================= */

export async function disconnectPlatform(
  platformId: string
) {
  const { error } = await supabase
    .from("connected_platforms")
    .delete()
    .eq("id", platformId);

  if (error) {
    console.error(
      "DISCONNECT PLATFORM ERROR:",
      error
    );

    return false;
  }

  return true;
}

/* =========================
   CREATE PLATFORM
========================= */

export async function createConnectedPlatform(
  platform: any
) {
  const { data, error } = await supabase
    .from("connected_platforms")
    .insert([platform])
    .select()
    .single();

  if (error) {
    console.error(
      "CREATE CONNECTED PLATFORM ERROR:",
      error
    );

    return null;
  }

  return data;
}

/* =========================
   UPDATE PLATFORM
========================= */

export async function updateConnectedPlatform(
  id: string,
  updates: any
) {
  const { data, error } = await supabase
    .from("connected_platforms")
    .update(updates)
    .eq("id", id)
    .select()
    .single();

  if (error) {
    console.error(
      "UPDATE CONNECTED PLATFORM ERROR:",
      error
    );

    return null;
  }

  return data;
}

/* =========================
   DELETE PLATFORM
========================= */

export async function deleteConnectedPlatform(
  id: string
) {
  const { error } = await supabase
    .from("connected_platforms")
    .delete()
    .eq("id", id);

  if (error) {
    console.error(
      "DELETE CONNECTED PLATFORM ERROR:",
      error
    );

    return false;
  }

  return true;
}