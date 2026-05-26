import DashboardCard from "@/components/DashboardCard";

type ContentItem = {
  id: string;
  title: string;
  status: string;
  priority: string;
  dueDate: string;
};

export default function UpcomingContentCard({
  upcomingItems,
}: {
  upcomingItems: ContentItem[];
}) {
  return (
    <DashboardCard title="Upcoming Content">
      {upcomingItems.length === 0 ? (
        <p className="text-zinc-400">
          No upcoming due dates yet.
        </p>
      ) : (
        <div className="space-y-3">
          {upcomingItems.map((item) => (
            <div
              key={item.id}
              className="bg-zinc-950 border border-zinc-800 rounded-xl p-4"
            >
              <p className="font-semibold text-white">
                {item.title}
              </p>

              <p className="text-sm text-zinc-500 mt-1">
                Due: {item.dueDate} • Priority: {item.priority}
              </p>
            </div>
          ))}
        </div>
      )}
    </DashboardCard>
  );
}