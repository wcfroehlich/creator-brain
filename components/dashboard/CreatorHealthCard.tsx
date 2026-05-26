import DashboardCard from "@/components/DashboardCard";

type CreatorHealth = {
  status: string;
  message: string;
};

export default function CreatorHealthCard({
  creatorHealth,
}: {
  creatorHealth: CreatorHealth;
}) {
  return (
    <DashboardCard title="Creator Health Status">
      <div className="space-y-3">
        <p className="text-3xl font-bold text-white">
          {creatorHealth.status}
        </p>

        <p className="text-zinc-400">
          {creatorHealth.message}
        </p>

        <p className="text-sm text-zinc-500">
          Based on current workload, overdue items,
          priority pressure, and creator capacity.
        </p>
      </div>
    </DashboardCard>
  );
}