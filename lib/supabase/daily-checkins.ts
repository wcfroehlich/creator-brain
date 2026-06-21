import { supabase } from "./client";

export type DailyCheckInCapacity = "clear" | "limited" | "overloaded";

export type DailyCheckIn = {
  id: string;
  user_id: string;
  capacity: DailyCheckInCapacity;
  notes: string | null;
  created_at: string;
};

type UpsertTodayDailyCheckInInput = {
  user_id: string;
  capacity: DailyCheckInCapacity;
  notes?: string | null;
};

function getTodayRange() {
  const start = new Date();
  start.setHours(0, 0, 0, 0);

  const end = new Date(start);
  end.setDate(end.getDate() + 1);

  return {
    start: start.toISOString(),
    end: end.toISOString(),
  };
}

export async function getTodayDailyCheckIn(userId: string) {
  const { start, end } = getTodayRange();

  const { data, error } = await supabase
    .from("daily_checkins")
    .select("*")
    .eq("user_id", userId)
    .gte("created_at", start)
    .lt("created_at", end)
    .order("created_at", { ascending: false })
    .limit(1)
    .maybeSingle();

  if (error) {
    if (error.code === "PGRST116") {
      return null;
    }

    console.error("GET TODAY DAILY CHECK-IN ERROR:", {
      message: error.message,
      details: error.details,
      hint: error.hint,
      code: error.code,
    });

    return null;
  }

  return data as DailyCheckIn | null;
}

export async function getLatestDailyCheckIn(userId: string) {
  const { data, error } = await supabase
    .from("daily_checkins")
    .select("*")
    .eq("user_id", userId)
    .order("created_at", { ascending: false })
    .limit(1)
    .maybeSingle();

  if (error) {
    if (error.code === "PGRST116") {
      return null;
    }

    console.error("GET LATEST DAILY CHECK-IN ERROR:", {
      message: error.message,
      details: error.details,
      hint: error.hint,
      code: error.code,
    });

    return null;
  }

  return data as DailyCheckIn | null;
}

export async function upsertTodayDailyCheckIn(
  input: UpsertTodayDailyCheckInInput
) {
  const existingCheckIn = await getTodayDailyCheckIn(input.user_id);

  if (existingCheckIn) {
    const { data, error } = await supabase
      .from("daily_checkins")
      .update({
        capacity: input.capacity,
        notes: input.notes || null,
      })
      .eq("id", existingCheckIn.id)
      .select()
      .single();

    if (error) {
      console.error("UPDATE TODAY DAILY CHECK-IN ERROR:", {
        message: error.message,
        details: error.details,
        hint: error.hint,
        code: error.code,
      });

      return null;
    }

    return data as DailyCheckIn;
  }

  const { data, error } = await supabase
    .from("daily_checkins")
    .insert([
      {
        user_id: input.user_id,
        capacity: input.capacity,
        notes: input.notes || null,
      },
    ])
    .select()
    .single();

  if (error) {
    console.error("CREATE TODAY DAILY CHECK-IN ERROR:", {
      message: error.message,
      details: error.details,
      hint: error.hint,
      code: error.code,
    });

    return null;
  }

  return data as DailyCheckIn;
}
