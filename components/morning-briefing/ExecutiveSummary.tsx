import type { MorningBriefingExecutiveSummary } from "@/lib/morning-briefing";

export default function ExecutiveSummary({
  summary,
}: {
  summary: MorningBriefingExecutiveSummary;
}) {
  return (
    <section className="rounded-2xl border border-zinc-800 bg-zinc-950 p-6 md:p-8">
      <div className="mb-6">
        <p className="text-sm uppercase tracking-widest text-zinc-500 mb-2">
          Executive Briefing
        </p>

        <h2 className="text-3xl font-bold text-white">
          Here is what matters today.
        </h2>
      </div>

      <div className="space-y-5 text-zinc-300">
        <div>
          <p className="text-sm uppercase tracking-widest text-zinc-500 mb-1">
            What changed
          </p>

          <p className="text-xl text-white">
            {summary.changed}
          </p>
        </div>

        <div>
          <p className="text-sm uppercase tracking-widest text-zinc-500 mb-1">
            Current situation
          </p>

          <p>{summary.situation}</p>
        </div>

        <div>
          <p className="text-sm uppercase tracking-widest text-zinc-500 mb-1">
            Why it matters
          </p>

          <p>{summary.matters}</p>
        </div>

        <div className="border-t border-zinc-800 pt-5">
          <p className="text-sm uppercase tracking-widest text-zinc-500 mb-1">
            What I recommend
          </p>

          <p className="text-lg font-semibold text-white">
            {summary.recommendation}
          </p>
        </div>

        <div className="rounded-xl border border-zinc-800 bg-black p-4">
          <p className="text-sm uppercase tracking-widest text-zinc-500 mb-1">
            What I need from you
          </p>

          <p>{summary.ask}</p>
        </div>
      </div>
    </section>
  );
}
