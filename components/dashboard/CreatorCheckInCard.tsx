import DashboardCard from "@/components/DashboardCard";

type CreatorHealth = {
  status: string;
};

export default function CreatorCheckInCard({
  activeCount,
  creatorHealth,
}: {
  activeCount: number;
  creatorHealth: CreatorHealth;
}) {
  return (
    <DashboardCard title="Creator Brain Check-In">
      <p className="text-zinc-300 mb-4">
        You currently have {activeCount} active content items.
      </p>

      <p className="text-zinc-400 mb-4">
        Current health read: {creatorHealth.status}. Use this as a
        workload signal, not a judgment. The goal is sustainable
        creator momentum.
      </p>

      <p className="text-zinc-500 text-sm">
        Future versions will combine this with calendar behavior,
        platform analytics, content performance, and wellness logs.
      </p>
    </DashboardCard>
  );
}