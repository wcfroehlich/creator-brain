import Link from "next/link";

import DashboardCard from "@/components/DashboardCard";

const hubItems = [
  {
    title: "Content Board",
    description: "Manage ideas, drafts, editing, scheduling, and posted content.",
    href: "/content-board",
  },
  {
    title: "Creator Coach",
    description: "Review behavior, workload, pressure, momentum, and guidance.",
    href: "/creator-coach",
  },
  {
    title: "Analytics",
    description: "Track performance metrics and analyze creator growth.",
    href: "/analytics",
  },
  {
    title: "Connections",
    description: "Manage connected platforms and future integrations.",
    href: "/settings/connections",
  },
];

export default function CreatorOSHubCard() {
  return (
    <DashboardCard title="Creator OS Hub">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {hubItems.map((item) => (
          <Link
            key={item.title}
            href={item.href}
            className="bg-zinc-950 border border-zinc-800 rounded-xl p-4 hover:border-zinc-600 transition"
          >
            <p className="font-semibold text-white mb-1">
              {item.title}
            </p>

            <p className="text-sm text-zinc-400">
              {item.description}
            </p>
          </Link>
        ))}
      </div>
    </DashboardCard>
  );
}