import DashboardCard from "@/components/DashboardCard";

type WorkflowPressure = {
  overdueCount: number;
  highPriorityCount: number;
  draftingCount: number;
  editingCount: number;
};

export default function WorkflowPressureCard({
  workflowPressure,
}: {
  workflowPressure: WorkflowPressure;
}) {
  return (
    <DashboardCard title="Workflow Pressure">
      <div className="grid grid-cols-2 gap-4 text-zinc-300">
        <div className="bg-zinc-950 border border-zinc-800 rounded-xl p-4">
          <p className="text-sm text-zinc-500">Overdue</p>

          <p className="text-3xl font-bold text-white">
            {workflowPressure.overdueCount}
          </p>
        </div>

        <div className="bg-zinc-950 border border-zinc-800 rounded-xl p-4">
          <p className="text-sm text-zinc-500">
            High Priority
          </p>

          <p className="text-3xl font-bold text-white">
            {workflowPressure.highPriorityCount}
          </p>
        </div>

        <div className="bg-zinc-950 border border-zinc-800 rounded-xl p-4">
          <p className="text-sm text-zinc-500">
            Drafting
          </p>

          <p className="text-3xl font-bold text-white">
            {workflowPressure.draftingCount}
          </p>
        </div>

        <div className="bg-zinc-950 border border-zinc-800 rounded-xl p-4">
          <p className="text-sm text-zinc-500">
            Editing
          </p>

          <p className="text-3xl font-bold text-white">
            {workflowPressure.editingCount}
          </p>
        </div>
      </div>
    </DashboardCard>
  );
}