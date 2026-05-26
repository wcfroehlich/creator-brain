import DashboardCard from "@/components/DashboardCard";

type ContentItem = {
  id: string;
  title: string;
  status: string;
  priority: string;
  dueDate: string;
};

export default function NeedsAttentionCard({
  overdueItems,
  highPriorityItems,
}: {
  overdueItems: ContentItem[];
  highPriorityItems: ContentItem[];
}) {
  return (
    <DashboardCard title="Needs Attention">
      {overdueItems.length === 0 && highPriorityItems.length === 0 ? (
        <p className="text-zinc-400">
          Nothing urgent right now.
        </p>
      ) : (
        <div className="space-y-3">
          {overdueItems.map((item) => (
            <div
              key={`overdue-${item.id}`}
              className="bg-red-950 border border-red-900 rounded-xl p-4"
            >
              <p className="font-semibold text-red-200">
                {item.title}
              </p>

              <p className="text-sm text-red-300 mt-1">
                Overdue since {item.dueDate}
              </p>
            </div>
          ))}

          {highPriorityItems.map((item) => (
            <div
              key={`priority-${item.id}`}
              className="bg-zinc-950 border border-yellow-800 rounded-xl p-4"
            >
              <p className="font-semibold text-white">
                {item.title}
              </p>

              <p className="text-sm text-yellow-400 mt-1">
                High priority • {item.status}
              </p>
            </div>
          ))}
        </div>
      )}
    </DashboardCard>
  );
}