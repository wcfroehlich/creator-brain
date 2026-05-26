import DashboardCard from "@/components/DashboardCard";

type ContentItem = {
  id: string;
  title: string;
  status: string;
  priority: string;
  dueDate: string;
};

export default function ContentPipelineSnapshotCard({
  items,
}: {
  items: ContentItem[];
}) {
  const statuses = [
    "Ideas",
    "Drafting",
    "Editing",
    "Scheduled",
    "Posted",
  ];

  return (
    <DashboardCard title="Content Pipeline Snapshot">
      <div className="grid grid-cols-1 md:grid-cols-5 gap-3">
        {statuses.map((status) => {
          const count = items.filter(
            (item) => item.status === status
          ).length;

          return (
            <div
              key={status}
              className="bg-zinc-950 border border-zinc-800 rounded-xl p-4"
            >
              <p className="text-sm text-zinc-500">
                {status}
              </p>

              <p className="text-3xl font-bold text-white mt-2">
                {count}
              </p>
            </div>
          );
        })}
      </div>
    </DashboardCard>
  );
}