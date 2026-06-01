"use client";

import { useEffect, useState } from "react";

import DashboardCard from "@/components/DashboardCard";
import type { CreatorContext } from "@/lib/supabase/creator-context";

const creatorTypes = [
  "Educator",
  "Entertainer",
  "Streamer",
  "Reviewer",
  "Coach",
  "Builder",
  "Lifestyle",
  "Other",
];

const goalOptions = [
  "Grow audience",
  "Increase consistency",
  "Monetize",
  "Launch offer",
  "Improve quality",
  "Reduce overwhelm",
];

const workTimes = [
  "Morning",
  "Afternoon",
  "Evening",
  "Late night",
  "Varies",
];

function numberOrNull(value: string) {
  return value ? Number(value) : null;
}

export default function CreatorContextIntake({
  initialContext,
  onSave,
  isSaving,
}: {
  initialContext: CreatorContext | null;
  onSave: (context: Omit<CreatorContext, "user_id">) => Promise<void>;
  isSaving: boolean;
}) {
  const [creatorType, setCreatorType] = useState("");
  const [primaryGoal, setPrimaryGoal] = useState("");
  const [realisticWeeklyHours, setRealisticWeeklyHours] = useState("");
  const [bestWorkTime, setBestWorkTime] = useState("");
  const [primaryPlatform, setPrimaryPlatform] = useState("");
  const [lifeConstraints, setLifeConstraints] = useState("");
  const [burnoutTriggers, setBurnoutTriggers] = useState("");
  const [successDefinition, setSuccessDefinition] = useState("");

  useEffect(() => {
    if (!initialContext) return;

    setCreatorType(initialContext.creator_type || "");
    setPrimaryGoal(initialContext.primary_goal || "");
    setRealisticWeeklyHours(
      initialContext.realistic_weekly_hours?.toString() || ""
    );
    setBestWorkTime(initialContext.best_work_time || "");
    setPrimaryPlatform(initialContext.primary_platform || "");
    setLifeConstraints(initialContext.life_constraints || "");
    setBurnoutTriggers(initialContext.burnout_triggers || "");
    setSuccessDefinition(initialContext.success_definition || "");
  }, [initialContext]);

  async function handleSave() {
    await onSave({
      id: initialContext?.id,
      creator_type: creatorType || null,
      primary_goal: primaryGoal || null,
      realistic_weekly_hours: numberOrNull(realisticWeeklyHours),
      best_work_time: bestWorkTime || null,
      primary_platform: primaryPlatform || null,
      life_constraints: lifeConstraints || null,
      burnout_triggers: burnoutTriggers || null,
      success_definition: successDefinition || null,
    });
  }

  return (
    <div className="space-y-6">
      <DashboardCard title="Assistant Operating Context">
        <div className="space-y-4">
          <select
            className="w-full bg-zinc-950 border border-zinc-800 p-4 rounded-xl text-zinc-100"
            value={creatorType}
            onChange={(event) => setCreatorType(event.target.value)}
          >
            <option value="">Creator type</option>
            {creatorTypes.map((type) => (
              <option key={type} value={type}>
                {type}
              </option>
            ))}
          </select>

          <select
            className="w-full bg-zinc-950 border border-zinc-800 p-4 rounded-xl text-zinc-100"
            value={primaryGoal}
            onChange={(event) => setPrimaryGoal(event.target.value)}
          >
            <option value="">Primary goal</option>
            {goalOptions.map((goal) => (
              <option key={goal} value={goal}>
                {goal}
              </option>
            ))}
          </select>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <input
              type="number"
              min="0"
              className="w-full bg-zinc-950 border border-zinc-800 p-4 rounded-xl text-zinc-100"
              placeholder="Realistic weekly hours"
              value={realisticWeeklyHours}
              onChange={(event) =>
                setRealisticWeeklyHours(event.target.value)
              }
            />

            <select
              className="w-full bg-zinc-950 border border-zinc-800 p-4 rounded-xl text-zinc-100"
              value={bestWorkTime}
              onChange={(event) => setBestWorkTime(event.target.value)}
            >
              <option value="">Best work time</option>
              {workTimes.map((time) => (
                <option key={time} value={time}>
                  {time}
                </option>
              ))}
            </select>
          </div>

          <input
            className="w-full bg-zinc-950 border border-zinc-800 p-4 rounded-xl text-zinc-100"
            placeholder="Primary platform right now"
            value={primaryPlatform}
            onChange={(event) => setPrimaryPlatform(event.target.value)}
          />
        </div>
      </DashboardCard>

      <DashboardCard title="Reality Check">
        <div className="space-y-4">
          <textarea
            className="w-full h-28 bg-zinc-950 border border-zinc-800 p-4 rounded-xl text-zinc-100"
            placeholder="Life constraints Creator Brain should respect"
            value={lifeConstraints}
            onChange={(event) => setLifeConstraints(event.target.value)}
          />

          <textarea
            className="w-full h-28 bg-zinc-950 border border-zinc-800 p-4 rounded-xl text-zinc-100"
            placeholder="Burnout triggers or pressure patterns to avoid"
            value={burnoutTriggers}
            onChange={(event) => setBurnoutTriggers(event.target.value)}
          />

          <textarea
            className="w-full h-28 bg-zinc-950 border border-zinc-800 p-4 rounded-xl text-zinc-100"
            placeholder="What would make the next 90 days feel successful?"
            value={successDefinition}
            onChange={(event) => setSuccessDefinition(event.target.value)}
          />
        </div>
      </DashboardCard>

      <DashboardCard title="Save Creator Context">
        <button
          onClick={handleSave}
          disabled={isSaving}
          className="bg-white text-black px-5 py-3 rounded-xl font-semibold hover:bg-zinc-300 transition disabled:opacity-50"
        >
          {isSaving ? "Saving..." : "Save Creator Context"}
        </button>

        <p className="text-sm text-zinc-500 mt-3">
          This is not your brand profile. This is the operating context Creator
          Brain uses to balance ambition with reality.
        </p>
      </DashboardCard>
    </div>
  );
}
