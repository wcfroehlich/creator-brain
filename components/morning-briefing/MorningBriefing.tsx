import DashboardCard from "@/components/DashboardCard";
import type { MorningBriefing as MorningBriefingData } from "@/lib/morning-briefing";

function getUrgencyClass(urgency: string) {
  if (urgency === "High") return "border-red-900 bg-red-950 text-red-100";
  if (urgency === "Medium") return "border-yellow-800 bg-zinc-950 text-yellow-100";

  return "border-zinc-800 bg-zinc-950 text-zinc-200";
}

function getToneClass(tone: string) {
  if (tone === "good") return "text-green-400";
  if (tone === "warning") return "text-yellow-400";

  return "text-zinc-400";
}

export default function MorningBriefing({
  briefing,
}: {
  briefing: MorningBriefingData;
}) {
  return (
    <main className="min-h-screen bg-black text-white">
      <div className="max-w-6xl mx-auto space-y-6">
        <div className="mb-8">
          <p className="text-sm uppercase tracking-widest text-zinc-500 mb-2">
            Morning Briefing
          </p>

          <h1 className="text-5xl font-bold mb-3">
            {briefing.greeting}
          </h1>

          <p className="text-zinc-400 text-lg max-w-3xl">
            Creator Brain is sorting today&apos;s work by mission, pressure, and
            momentum.
          </p>
        </div>

        <DashboardCard title="Current Mission">
          <p className="text-2xl font-bold text-white">
            {briefing.currentMission}
          </p>
        </DashboardCard>

        <DashboardCard title="Today&apos;s Recommended Focus">
          <p className="text-3xl font-bold text-white mb-3">
            {briefing.recommendedFocus.title}
          </p>

          <p className="text-zinc-300">
            {briefing.recommendedFocus.detail}
          </p>
        </DashboardCard>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <DashboardCard title="Priority Stack">
            {briefing.priorityStack.length === 0 ? (
              <p className="text-zinc-400">
                No urgent priorities today. Keep the workload simple and
                sustainable.
              </p>
            ) : (
              <div className="space-y-3">
                {briefing.priorityStack.map((priority) => (
                  <div
                    key={priority.id}
                    className={`border rounded-xl p-4 ${getUrgencyClass(
                      priority.urgency
                    )}`}
                  >
                    <div className="flex items-start justify-between gap-4">
                      <div>
                        <p className="font-semibold">
                          {priority.title}
                        </p>

                        <p className="text-sm opacity-80 mt-1">
                          {priority.reason}
                        </p>
                      </div>

                      <p className="text-xs uppercase tracking-widest opacity-70">
                        {priority.urgency}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </DashboardCard>

          <DashboardCard title="Watch List">
            <div className="space-y-3">
              {briefing.watchList.map((item) => (
                <div
                  key={item.label}
                  className="bg-zinc-950 border border-zinc-800 rounded-xl p-4"
                >
                  <div className="flex items-start justify-between gap-4">
                    <p className="font-semibold text-white">
                      {item.label}
                    </p>

                    <p className={`text-sm ${getToneClass(item.tone)}`}>
                      {item.detail}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </DashboardCard>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <DashboardCard title="Momentum">
            <p className="text-4xl font-bold text-white mb-3">
              {briefing.momentum.label}
            </p>

            <p className="text-zinc-400">
              {briefing.momentum.detail}
            </p>
          </DashboardCard>

          <DashboardCard title="Anything Changed?">
            <textarea
              disabled
              value=""
              placeholder={briefing.anythingChangedPrompt}
              className="w-full min-h-32 resize-none rounded-xl border border-zinc-800 bg-zinc-950 p-4 text-zinc-400 placeholder:text-zinc-600 disabled:cursor-not-allowed"
            />

            <p className="text-sm text-zinc-500 mt-3">
              Local-only placeholder for v1. Nothing is saved yet.
            </p>
          </DashboardCard>
        </div>
      </div>
    </main>
  );
}
