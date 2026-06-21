import BriefingSection from "@/components/morning-briefing/BriefingSection";
import DailyCheckIn from "@/components/morning-briefing/DailyCheckIn";
import ExecutiveSummary from "@/components/morning-briefing/ExecutiveSummary";
import type {
  DailyCheckInStatus,
  MorningBriefing as MorningBriefingData,
} from "@/lib/morning-briefing";
import type { DailyCheckIn as SavedDailyCheckIn } from "@/lib/supabase/daily-checkins";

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
  userId,
  dailyCheckIn,
  dailyCheckInNotes,
  onDailyCheckInChange,
  onDailyCheckInNotesChange,
  onDailyCheckInSaved,
}: {
  briefing: MorningBriefingData;
  userId?: string;
  dailyCheckIn?: DailyCheckInStatus;
  dailyCheckInNotes: string;
  onDailyCheckInChange: (value: DailyCheckInStatus) => void;
  onDailyCheckInNotesChange: (value: string) => void;
  onDailyCheckInSaved: (value: SavedDailyCheckIn) => void;
}) {
  return (
    <main className="min-h-screen bg-black text-white">
      <div className="max-w-6xl mx-auto space-y-8">
        <div className="mb-8">
          <p className="text-sm uppercase tracking-widest text-zinc-500 mb-2">
            Executive Briefing
          </p>

          <h1 className="text-5xl font-bold mb-3">
            {briefing.greeting}
          </h1>

          <p className="text-zinc-400 text-lg max-w-3xl">
            Here is what changed, what matters today, what I recommend, and
            what I need from you.
          </p>
        </div>

        <DailyCheckIn
          userId={userId}
          value={dailyCheckIn}
          notes={dailyCheckInNotes}
          onChange={onDailyCheckInChange}
          onNotesChange={onDailyCheckInNotesChange}
          onSaved={onDailyCheckInSaved}
        />

        <ExecutiveSummary summary={briefing.executiveSummary} />

        <section className="grid grid-cols-1 md:grid-cols-[1.4fr_1fr] gap-8">
          <div className="space-y-6">
            <section className="border-t border-zinc-800 pt-5">
              <p className="text-sm uppercase tracking-widest text-zinc-500 mb-3">
                Recommended Decision
              </p>

              <h2 className="text-3xl font-bold text-white mb-3">
                {briefing.recommendedDecision.title}
              </h2>

              <p className="text-zinc-300">
                {briefing.recommendedDecision.detail}
              </p>
            </section>

            <section className="border-t border-zinc-800 pt-5">
              <p className="text-sm uppercase tracking-widest text-zinc-500 mb-4">
                Priority Stack
              </p>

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
            </section>
          </div>

          <div className="space-y-6">
            <section className="border-t border-zinc-800 pt-5">
              <p className="text-sm uppercase tracking-widest text-zinc-500 mb-3">
                Current Mission
              </p>

              <p className="text-xl font-semibold text-white">
                {briefing.currentMission}
              </p>
            </section>

            <section className="border-t border-zinc-800 pt-5">
              <p className="text-sm uppercase tracking-widest text-zinc-500 mb-3">
                Momentum
              </p>

              <p className="text-3xl font-bold text-white mb-3">
                {briefing.momentum.label}
              </p>

              <p className="text-zinc-400">
                {briefing.momentum.detail}
              </p>
            </section>
          </div>
        </section>

        <section className="grid grid-cols-1 md:grid-cols-2 gap-8">
          <BriefingSection
            title="Recent signals"
            items={briefing.recentSignals}
          />

          <BriefingSection
            title="Upcoming deadlines"
            items={briefing.upcomingDeadlines}
          />

          <BriefingSection
            title="Calendar awareness"
            items={briefing.calendarAwareness}
          />

          <BriefingSection
            title="Platform awareness"
            items={briefing.platformAwareness}
          />
        </section>

        <section className="grid grid-cols-1 md:grid-cols-2 gap-8">
          <section className="border-t border-zinc-800 pt-5">
            <p className="text-sm uppercase tracking-widest text-zinc-500 mb-4">
              Watch List
            </p>

            <div className="space-y-4">
              {briefing.watchList.map((item) => (
                <div key={item.label}>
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
          </section>

          <section className="border-t border-zinc-800 pt-5">
            <p className="text-sm uppercase tracking-widest text-zinc-500 mb-4">
              Anything Changed?
            </p>

            <textarea
              disabled
              value=""
              placeholder={briefing.anythingChangedPrompt}
              className="w-full min-h-32 resize-none rounded-xl border border-zinc-800 bg-zinc-950 p-4 text-zinc-400 placeholder:text-zinc-600 disabled:cursor-not-allowed"
            />

            <p className="text-sm text-zinc-500 mt-3">
              Local-only placeholder for v1. Nothing is saved yet.
            </p>
          </section>
        </section>
      </div>
    </main>
  );
}
