import DashboardCard from "@/components/DashboardCard";

export default function MomentumSignalCard({
  activeCount,
  postedCount,
  scheduledCount,
  overdueCount,
}: {
  activeCount: number;
  postedCount: number;
  scheduledCount: number;
  overdueCount: number;
}) {
  let momentum = "Stable";
  let color = "text-blue-400";

  if (postedCount >= 5 && overdueCount === 0) {
    momentum = "Strong Momentum";
    color = "text-green-400";
  } else if (overdueCount >= 3) {
    momentum = "Under Pressure";
    color = "text-red-400";
  } else if (scheduledCount >= 3) {
    momentum = "Prepared";
    color = "text-yellow-400";
  } else if (activeCount === 0) {
    momentum = "Inactive";
    color = "text-zinc-500";
  }

  return (
    <DashboardCard title="Creator Momentum Signal">
      <p className={`text-4xl font-bold mb-3 ${color}`}>
        {momentum}
      </p>

      <p className="text-zinc-400">
        Creator Brain is analyzing workload balance,
        publishing activity, scheduling consistency,
        and overdue pressure.
      </p>
    </DashboardCard>
  );
}