import DashboardCard from "@/components/DashboardCard";
import ScoreCard from "@/components/ScoreCard";

export default function Home() {
  return (
    <main className="min-h-screen bg-black text-white">
      <div className="mb-10">
        <p className="text-sm uppercase tracking-widest text-zinc-500 mb-2">
          Dashboard
        </p>

        <h1 className="text-5xl font-bold mb-2">Welcome back</h1>

        <p className="text-zinc-400 text-lg">
          Here is your creator snapshot for today.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-6">
        <ScoreCard
          title="Content Score"
          score={82}
          feedback="Your content ideas show strong audience value."
          color="text-green-400"
        />

        <ScoreCard
          title="Hook Strength"
          score={74}
          feedback="Your openings are improving but need sharper tension."
          color="text-yellow-400"
        />

        <ScoreCard
          title="Retention Potential"
          score={88}
          feedback="Your pacing and payoff structure look strong."
          color="text-green-400"
        />
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <DashboardCard title="Content Pipeline">
          <p className="text-zinc-300 mb-4">
            3 drafts in progress, 1 post scheduled, and 1 idea needs review.
          </p>

          <button className="bg-white text-black px-4 py-2 rounded-xl font-semibold hover:bg-zinc-300 transition">
            Open Content Board
          </button>
        </DashboardCard>

        <DashboardCard title="Performance Snapshot">
          <div className="space-y-2 text-zinc-300">
            <p>Views this week: 42,000</p>
            <p>Likes: 3,420</p>
            <p>Comments: 286</p>
            <p>Shares: 740</p>
          </div>
        </DashboardCard>

        <DashboardCard title="Action Center">
          <div className="space-y-2 text-zinc-300">
            <p>12 comments may need replies.</p>
            <p>2 drafts are overdue.</p>
            <p>1 analytics review is waiting.</p>
          </div>
        </DashboardCard>

        <DashboardCard title="Creator Brain Check-In">
          <p className="text-zinc-300 mb-4">
            You are building momentum. Your strongest opportunity right now is
            improving your first 3 seconds and turning good ideas into repeatable
            formats.
          </p>

          <p className="text-zinc-400">
            Burnout check: keep the pace sustainable. Consistency matters, but
            recovery protects creativity.
          </p>
        </DashboardCard>
      </div>
    </main>
  );
}