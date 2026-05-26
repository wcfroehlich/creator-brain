import DashboardCard from "@/components/DashboardCard";

export default function TodayFocusCard({
  overdueCount,
  highPriorityCount,
  activeCount,
  connectedPlatformCount,
}: {
  overdueCount: number;
  highPriorityCount: number;
  activeCount: number;
  connectedPlatformCount: number;
}) {
  let focusMessage =
    "Your system looks stable. Keep moving content forward at a sustainable pace.";

  if (overdueCount > 0) {
    focusMessage =
      "Start with overdue content first. Clear the pressure before adding new ideas.";
  } else if (highPriorityCount > 0) {
    focusMessage =
      "Focus on high-priority content today. These items are most likely to move the creator system forward.";
  } else if (activeCount === 0) {
    focusMessage =
      "Add or plan your next content idea so Creator Brain has something to organize.";
  } else if (connectedPlatformCount === 0) {
    focusMessage =
      "Connect at least one platform so Creator Brain can start building stronger creator context.";
  }

  return (
    <DashboardCard title="Today&apos;s Creator Focus">
      <p className="text-2xl font-bold text-white mb-3">
        Recommended Focus
      </p>

      <p className="text-zinc-300">
        {focusMessage}
      </p>
    </DashboardCard>
  );
}