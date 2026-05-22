"use client";

import { useEffect, useState } from "react";

import DashboardCard from "@/components/DashboardCard";
import ScoreCard from "@/components/ScoreCard";
import ProtectedRoute from "@/components/ProtectedRoute";

type ContentStatus = "Ideas" | "Drafting" | "Editing" | "Scheduled" | "Posted";

type ContentItem = {
  id: number;
  title: string;
  status: ContentStatus;
  priority?: "Low" | "Medium" | "High";
  dueDate?: string;
};

export default function DashboardPage() {
  const [creatorName, setCreatorName] = useState("");
  const [items, setItems] = useState<ContentItem[]>([]);

  useEffect(() => {
    const savedCreatorName = localStorage.getItem("creatorName");
    const savedItems = localStorage.getItem("contentBoardItems");

    if (savedCreatorName) {
      setCreatorName(savedCreatorName);
    }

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
    (item) => item.dueDate && item.dueDate < today && item.status !== "Posted"
  );

  const upcomingItems = items
    .filter((item) => item.dueDate && item.dueDate >= today && item.status !== "Posted")
    .slice(0, 5);

  const highPriorityItems = items.filter(
    (item) => item.priority === "High" && item.status !== "Posted"
  );

  const scheduledCount = items.filter((item) => item.status === "Scheduled").length;
  const postedCount = items.filter((item) => item.status === "Posted").length;
  const activeCount = items.filter((item) => item.status !== "Posted").length;

  return (
    <ProtectedRoute>
    <main className="min-h-screen bg-black text-white">
      <div className="max-w-6xl mx-auto space-y-6">
        <div className="mb-8">
          <p className="text-sm uppercase tracking-widest text-zinc-500 mb-2">
            Dashboard
          </p>

          <h1 className="text-5xl font-bold mb-3">
            Welcome back{creatorName ? `, ${creatorName}` : ""}
          </h1>

          <p className="text-zinc-400 text-lg">
            Here is your creator snapshot for today.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <ScoreCard
            title="Active Content"
            score={activeCount}
            feedback="Content items currently moving through your workflow."
            color="text-green-400"
          />

          <ScoreCard
            title="Scheduled"
            score={scheduledCount}
            feedback="Posts currently prepared for publishing."
            color="text-yellow-400"
          />

          <ScoreCard
            title="Posted"
            score={postedCount}
            feedback="Content pieces marked as completed."
            color="text-green-400"
          />
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <DashboardCard title="Upcoming Content">
            {upcomingItems.length === 0 ? (
              <p className="text-zinc-400">No upcoming due dates yet.</p>
            ) : (
              <div className="space-y-3">
                {upcomingItems.map((item) => (
                  <div
                    key={item.id}
                    className="bg-zinc-950 border border-zinc-800 rounded-xl p-4"
                  >
                    <p className="font-semibold text-white">{item.title}</p>
                    <p className="text-sm text-zinc-500 mt-1">
                      Due: {item.dueDate} • Priority: {item.priority || "Medium"}
                    </p>
                  </div>
                ))}
              </div>
            )}
          </DashboardCard>

          <DashboardCard title="Needs Attention">
            {overdueItems.length === 0 && highPriorityItems.length === 0 ? (
              <p className="text-zinc-400">Nothing urgent right now.</p>
            ) : (
              <div className="space-y-3">
                {overdueItems.map((item) => (
                  <div
                    key={`overdue-${item.id}`}
                    className="bg-red-950 border border-red-900 rounded-xl p-4"
                  >
                    <p className="font-semibold text-red-200">{item.title}</p>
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
                    <p className="font-semibold text-white">{item.title}</p>
                    <p className="text-sm text-yellow-400 mt-1">
                      High priority • {item.status}
                    </p>
                  </div>
                ))}
              </div>
            )}
          </DashboardCard>

          <DashboardCard title="Creator Brain Check-In">
            <p className="text-zinc-300 mb-4">
              You currently have {activeCount} active content items. Keep moving
              ideas through the board instead of letting them pile up in one stage.
            </p>

            <p className="text-zinc-400">
              Burnout check: if too many items become high priority or overdue,
              reduce output pressure and focus on your strongest concepts first.
            </p>
          </DashboardCard>

          <DashboardCard title="Quick Actions">
            <div className="flex flex-wrap gap-3">
              <a
                href="/content-board"
                className="bg-white text-black px-4 py-2 rounded-xl font-semibold hover:bg-zinc-300 transition"
              >
                Open Content Board
              </a>

              <a
                href="/content-review"
                className="bg-zinc-800 text-white px-4 py-2 rounded-xl font-semibold hover:bg-zinc-700 transition"
              >
                Review Content
              </a>

              <a
                href="/analytics"
                className="bg-zinc-800 text-white px-4 py-2 rounded-xl font-semibold hover:bg-zinc-700 transition"
              >
                Analyze Analytics
              </a>
            </div>
          </DashboardCard>
          </div>
        </div>
      </main>
    </ProtectedRoute>
  );
}