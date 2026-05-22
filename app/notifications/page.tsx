"use client";

import { useEffect, useState } from "react";

import DashboardCard from "@/components/DashboardCard";
import ProtectedRoute from "@/components/ProtectedRoute";
type ContentStatus = "Ideas" | "Drafting" | "Editing" | "Scheduled" | "Posted";

type ContentItem = {
  id: number;
  title: string;
  status: ContentStatus;
  priority?: "Low" | "Medium" | "High";
  dueDate?: string;
};

export default function NotificationsPage() {
  const [items, setItems] = useState<ContentItem[]>([]);

  useEffect(() => {
    const savedItems = localStorage.getItem("contentBoardItems");

    if (savedItems) {
      try {
        setItems(JSON.parse(savedItems));
      } catch {
        setItems([]);
      }
    }
  }, []);

  const today = new Date().toISOString().split("T")[0];

  const overdueItems = items.filter(
    (item) =>
      item.dueDate &&
      item.dueDate < today &&
      item.status !== "Posted"
  );

  const highPriorityItems = items.filter(
    (item) =>
      item.priority === "High" &&
      item.status !== "Posted"
  );

  const scheduledItems = items.filter(
    (item) => item.status === "Scheduled"
  );

  const draftingItems = items.filter(
    (item) => item.status === "Drafting"
  );

  const editingItems = items.filter(
    (item) => item.status === "Editing"
  );

  return (
    <ProtectedRoute>
    <main className="min-h-screen bg-black text-white">
      <div className="max-w-6xl mx-auto space-y-6">
        <div className="mb-8">
          <p className="text-sm uppercase tracking-widest text-zinc-500 mb-2">
            Notifications
          </p>

          <h1 className="text-5xl font-bold mb-3">
            Creator Attention Center
          </h1>

          <p className="text-zinc-400 text-lg max-w-2xl">
            Surface workflow problems, overdue content,
            bottlenecks, and creator pacing issues before
            they hurt momentum.
          </p>
        </div>

        <DashboardCard title="Urgent Notifications">
          <div className="space-y-3">
            {overdueItems.length > 0 ? (
              <div className="bg-red-950 border border-red-900 rounded-xl p-4">
                <p className="font-semibold text-red-200">
                  {overdueItems.length} overdue content item
                  {overdueItems.length > 1 ? "s" : ""}
                </p>

                <p className="text-sm text-red-300 mt-1">
                  Some content has missed its intended deadline.
                </p>
              </div>
            ) : (
              <div className="bg-zinc-950 border border-zinc-800 rounded-xl p-4">
                <p className="text-zinc-300">
                  No overdue content right now.
                </p>
              </div>
            )}

            {highPriorityItems.length > 0 ? (
              <div className="bg-yellow-950 border border-yellow-800 rounded-xl p-4">
                <p className="font-semibold text-yellow-300">
                  {highPriorityItems.length} high-priority item
                  {highPriorityItems.length > 1 ? "s" : ""}
                </p>

                <p className="text-sm text-yellow-400 mt-1">
                  Review high-priority content before less important tasks.
                </p>
              </div>
            ) : (
              <div className="bg-zinc-950 border border-zinc-800 rounded-xl p-4">
                <p className="text-zinc-300">
                  No high-priority alerts right now.
                </p>
              </div>
            )}
          </div>
        </DashboardCard>

        <DashboardCard title="Workflow Bottlenecks">
          <div className="space-y-3">
            {draftingItems.length >= 3 && (
              <div className="bg-zinc-950 border border-zinc-800 rounded-xl p-4">
                <p className="font-semibold text-white">
                  Too many items in Drafting
                </p>

                <p className="text-sm text-zinc-400 mt-1">
                  You may be generating ideas faster than finishing them.
                </p>
              </div>
            )}

            {editingItems.length >= 3 && (
              <div className="bg-zinc-950 border border-zinc-800 rounded-xl p-4">
                <p className="font-semibold text-white">
                  Editing backlog detected
                </p>

                <p className="text-sm text-zinc-400 mt-1">
                  Editing workload may be slowing content publishing.
                </p>
              </div>
            )}

            {draftingItems.length < 3 &&
              editingItems.length < 3 && (
                <div className="bg-zinc-950 border border-zinc-800 rounded-xl p-4">
                  <p className="text-zinc-300">
                    No major workflow bottlenecks detected.
                  </p>
                </div>
              )}
          </div>
        </DashboardCard>

        <DashboardCard title="Scheduling Intelligence">
          <div className="space-y-3">
            {scheduledItems.length === 0 ? (
              <div className="bg-zinc-950 border border-zinc-800 rounded-xl p-4">
                <p className="font-semibold text-white">
                  No scheduled content upcoming
                </p>

                <p className="text-sm text-zinc-400 mt-1">
                  Consider scheduling content ahead to reduce pressure.
                </p>
              </div>
            ) : (
              <div className="bg-zinc-950 border border-zinc-800 rounded-xl p-4">
                <p className="font-semibold text-white">
                  {scheduledItems.length} scheduled content item
                  {scheduledItems.length > 1 ? "s" : ""}
                </p>

                <p className="text-sm text-zinc-400 mt-1">
                  Your publishing pipeline currently has scheduled momentum.
                </p>
              </div>
            )}
          </div>
        </DashboardCard>

        <DashboardCard title="Creator Brain Check-In">
          <div className="space-y-3 text-zinc-300">
            <p>
              Consistency matters more than perfection.
              Avoid overwhelming your workflow with too
              many simultaneous priorities.
            </p>

            <p className="text-zinc-400">
              If overdue items continue stacking up,
              simplify your production process or reduce
              publishing pressure temporarily.
            </p>
          </div>
        </DashboardCard>
      </div>
    </main>
    </ProtectedRoute>
  );
}