import DashboardCard from "@/components/DashboardCard";

export default function SystemReadinessCard({
  activeCount,
  connectedPlatformCount,
  hasAssessment,
  metricsCount,
}: {
  activeCount: number;
  connectedPlatformCount: number;
  hasAssessment: boolean;
  metricsCount: number;
}) {
  const readinessItems = [
    {
      label: "Content Added",
      ready: activeCount > 0,
    },
    {
      label: "Platform Connected",
      ready: connectedPlatformCount > 0,
    },
    {
      label: "Creator Assessment Complete",
      ready: hasAssessment,
    },
    {
      label: "Analytics Metrics Saved",
      ready: metricsCount > 0,
    },
  ];

  const completedCount = readinessItems.filter((item) => item.ready).length;

  return (
    <DashboardCard title="Creator OS Readiness">
      <p className="text-4xl font-bold text-white mb-4">
        {completedCount}/4
      </p>

      <div className="space-y-3">
        {readinessItems.map((item) => (
          <div
            key={item.label}
            className="flex items-center justify-between bg-zinc-950 border border-zinc-800 rounded-xl p-4"
          >
            <p className="text-zinc-300">
              {item.label}
            </p>

            <p
              className={
                item.ready
                  ? "text-green-400 text-sm"
                  : "text-zinc-500 text-sm"
              }
            >
              {item.ready ? "Ready" : "Needed"}
            </p>
          </div>
        ))}
      </div>
    </DashboardCard>
  );
}