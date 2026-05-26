import Link from "next/link";

import DashboardCard from "@/components/DashboardCard";

export default function QuickActionsCard() {
  return (
    <DashboardCard title="Quick Actions">
      <div className="flex flex-wrap gap-3">
        <Link
          href="/content-board"
          className="bg-white text-black px-4 py-2 rounded-xl font-semibold hover:bg-zinc-300 transition"
        >
          Open Content Board
        </Link>

        <Link
          href="/content-review"
          className="bg-zinc-800 text-white px-4 py-2 rounded-xl font-semibold hover:bg-zinc-700 transition"
        >
          Review Content
        </Link>

        <Link
          href="/connected-platforms"
          className="bg-zinc-800 text-white px-4 py-2 rounded-xl font-semibold hover:bg-zinc-700 transition"
        >
          Connected Platforms
        </Link>

        <Link
          href="/creator-assessment"
          className="bg-zinc-800 text-white px-4 py-2 rounded-xl font-semibold hover:bg-zinc-700 transition"
        >
          Creator Assessment
        </Link>
      </div>
    </DashboardCard>
  );
}