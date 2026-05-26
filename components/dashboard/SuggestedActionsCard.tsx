import DashboardCard from "@/components/DashboardCard";

export default function SuggestedActionsCard({
  suggestedActions,
}: {
  suggestedActions: string[];
}) {
  return (
    <DashboardCard title="AI Suggested Actions">
      <div className="space-y-3">
        {suggestedActions.map((action, index) => (
          <div
            key={index}
            className="bg-zinc-950 border border-zinc-800 rounded-xl p-4"
          >
            <p className="text-zinc-300">{action}</p>
          </div>
        ))}
      </div>
    </DashboardCard>
  );
}