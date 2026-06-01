"use client";

import DashboardCard from "@/components/DashboardCard";
import type { DailyCheckInStatus } from "@/lib/morning-briefing";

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
  value,
  onChange,
}: {
  value?: DailyCheckInStatus;
  onChange: (value: DailyCheckInStatus) => void;
}) {
  return (
    <DashboardCard title="Today&apos;s capacity">
      <div className="space-y-4">
        <p className="text-zinc-300">
          Choose how much capacity you have today. Creator Brain will adjust
          this briefing for the current session only.
        </p>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
          {options.map((option) => {
            const isSelected = value === option.value;

            return (
              <button
                key={option.value}
                type="button"
                onClick={() => onChange(option.value)}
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

        <p className="text-sm text-zinc-500">
          Local/session-only for now. Nothing is saved to the database.
        </p>
      </div>
    </DashboardCard>
  );
}
