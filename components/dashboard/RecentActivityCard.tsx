import DashboardCard from "@/components/DashboardCard";

type ContentItem = {
  id: string;
  title: string;
  status: string;
  priority: string;
  dueDate: string;
};

export default function RecentActivityCard({
  items,
}: {
  items: ContentItem[];
}) {
  const recentItems = items.slice(0, 5);

  return (
    <DashboardCard title="Recent Activity">
      {recentItems.length === 0 ? (
        <p className="text-zinc-400">
          No creator activity yet.
        </p>
      ) : (
        <div className="space-y-3">
          {recentItems.map((item) => (
            <div
              key={item.id}
              className="bg-zinc-950 border border-zinc-800 rounded-xl p-4"
            >
              <div className="flex items-center justify-between">
                <p className="font-semibold text-white">
                  {item.title}
                </p>

                <p className="text-sm text-zinc-500">
                  {item.status}
                </p>
              </div>

              <p className="text-sm text-zinc-400 mt-2">
                Priority: {item.priority}
              </p>
            </div>
          ))}
        </div>
      )}
    </DashboardCard>
  );
}