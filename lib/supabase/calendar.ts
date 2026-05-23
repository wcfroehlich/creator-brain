import { supabase } from "@/lib/supabase/client";

/* =========================
   GET CALENDAR EVENTS
========================= */

export async function getCalendarEvents(userId: string) {
  const { data, error } = await supabase
    .from("calendar_events")
    .select("*")
    .eq("user_id", userId)
    .order("scheduled_date", { ascending: true });

  if (error) {
    console.error(error);
    return [];
  }

  return data || [];
}

/* =========================
   CREATE CALENDAR EVENT
========================= */

export async function createCalendarEvent(eventData: any) {
  const { data, error } = await supabase
    .from("calendar_events")
    .insert(eventData)
    .select()
    .single();

  if (error) {
    console.error(error);
    return null;
  }

  return data;
}

/* =========================
   UPDATE CALENDAR EVENT
========================= */

export async function updateCalendarEvent(
  eventId: string,
  updates: any
) {
  const { data, error } = await supabase
    .from("calendar_events")
    .update({
      ...updates,
      updated_at: new Date().toISOString(),
    })
    .eq("id", eventId)
    .select()
    .single();

  if (error) {
    console.error(error);
    return null;
  }

  return data;
}

/* =========================
   DELETE CALENDAR EVENT
========================= */

export async function deleteCalendarEvent(
  eventId: string
) {
  const { error } = await supabase
    .from("calendar_events")
    .delete()
    .eq("id", eventId);

  if (error) {
    console.error(error);
    return false;
  }

  return true;
}