"use client";

import { useState } from "react";

import DashboardCard from "@/components/DashboardCard";
import type { DailyCheckInStatus } from "@/lib/morning-briefing";
import {
  DailyCheckIn as SavedDailyCheckIn,
  upsertTodayDailyCheckIn,
} from "@/lib/supabase/daily-checkins";

const options: {
  value: DailyCheckInStatus;
  label: string;
  description: string;
}[] = [
  {
    value: "clear",
    label: "Clear",
    description: "Normal capacity for focused creator work.",
  },
  {
    value: "limited",
    label: "Limited",
    description: "Lower time or energy. Keep the day smaller.",
  },
  {
    value: "overloaded",
    label: "Overloaded",
    description: "Protect capacity and reduce pressure first.",
  },
];

export default function DailyCheckIn({
  userId,
  value,
  notes,
  onChange,
  onNotesChange,
  onSaved,
}: {
  userId?: string;
  value?: DailyCheckInStatus;
  notes: string;
  onChange: (value: DailyCheckInStatus) => void;
  onNotesChange: (value: string) => void;
  onSaved: (value: SavedDailyCheckIn) => void;
}) {
  const [isSaving, setIsSaving] = useState(false);
  const [saveMessage, setSaveMessage] = useState("");
  const [saveStatus, setSaveStatus] = useState<"success" | "error" | "">("");

  async function saveCheckIn(capacity: DailyCheckInStatus, nextNotes: string) {
    if (!userId) return;

    setIsSaving(true);
    setSaveMessage("");
    setSaveStatus("");

    const savedCheckIn = await upsertTodayDailyCheckIn({
      user_id: userId,
      capacity,
      notes: nextNotes,
    });

    if (savedCheckIn) {
      onSaved(savedCheckIn);
      setSaveStatus("success");
      setSaveMessage("Daily check-in saved.");
    } else {
      setSaveStatus("error");
      setSaveMessage(
        "Daily check-in could not be saved. This session still uses your selection."
      );
    }

    setIsSaving(false);
  }

  async function handleCapacityChange(capacity: DailyCheckInStatus) {
    onChange(capacity);
    await saveCheckIn(capacity, notes);
  }

  async function handleNotesBlur() {
    if (!value) return;

    await saveCheckIn(value, notes);
  }

  return (
    <DashboardCard title="Today&apos;s capacity">
      <div className="space-y-4">
        <p className="text-zinc-300">
          Choose how much capacity you have today. Creator Brain will adjust
          and remember this briefing context for today.
        </p>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
          {options.map((option) => {
            const isSelected = value === option.value;

            return (
              <button
                key={option.value}
                type="button"
                onClick={() => handleCapacityChange(option.value)}
                disabled={isSaving}
                className={`text-left rounded-xl border p-4 transition ${
                  isSelected
                    ? "border-white bg-white text-black"
                    : "border-zinc-800 bg-zinc-950 text-zinc-300 hover:border-zinc-600"
                }`}
              >
                <p className="font-semibold">
                  {option.label}
                </p>

                <p
                  className={`text-sm mt-2 ${
                    isSelected ? "text-zinc-700" : "text-zinc-500"
                  }`}
                >
                  {option.description}
                </p>
              </button>
            );
          })}
        </div>

        <textarea
          value={notes}
          onChange={(event) => onNotesChange(event.target.value)}
          onBlur={handleNotesBlur}
          placeholder="Anything I should know today?"
          className="w-full min-h-24 resize-none rounded-xl border border-zinc-800 bg-zinc-950 p-4 text-zinc-100 placeholder:text-zinc-600"
        />

        <div className="min-h-5">
          {isSaving && (
            <p className="text-sm text-zinc-500">Saving daily check-in...</p>
          )}

          {!isSaving && saveMessage && (
            <p
              className={
                saveStatus === "success"
                  ? "text-sm text-green-400"
                  : "text-sm text-yellow-400"
              }
            >
              {saveMessage}
            </p>
          )}
        </div>
      </div>
    </DashboardCard>
  );
}
