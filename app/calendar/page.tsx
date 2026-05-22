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

export default function CalendarPage() {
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
    (item) => item.dueDate && item.dueDate < today && item.status !== "Posted"
  );

  const todayItems = items.filter(
    (item) => item.dueDate === today && item.status !== "Posted"
  );

  const upcomingItems = items.filter(
    (item) => item.dueDate && item.dueDate > today && item.status !== "Posted"
  );

  const postedItems = items.filter((item) => item.status === "Posted");

  function ItemCard({ item }: { item: ContentItem }) {
    return (
      <div className="bg-zinc-950 border border-zinc-800 rounded-xl p-4">
        <p className="font-semibold text-white">{item.title}</p>

        <p className="text-sm text-zinc-500 mt-1">
          Due: {item.dueDate || "No date"} • Priority:{" "}
          {item.priority || "Medium"} • Status: {item.status}
        </p>
      </div>
    );
  }

  return (
    <ProtectedRoute>
    <main className="min-h-screen bg-black text-white">
      <div className="max-w-6xl mx-auto space-y-6">
        <div className="mb-8">
          <p className="text-sm uppercase tracking-widest text-zinc-500 mb-2">
            Calendar
          </p>

          <h1 className="text-5xl font-bold mb-3">Creator Schedule</h1>

          <p className="text-zinc-400 text-lg max-w-2xl">
            Track what needs attention today, what is coming up next, and what
            is falling behind.
          </p>
        </div>

        <DashboardCard title="Overdue">
          {overdueItems.length === 0 ? (
            <p className="text-zinc-400">Nothing overdue right now.</p>
          ) : (
            <div className="space-y-3">
              {overdueItems.map((item) => (
                <div
                  key={item.id}
                  className="bg-red-950 border border-red-900 rounded-xl p-4"
                >
                  <p className="font-semibold text-red-200">{item.title}</p>
                  <p className="text-sm text-red-300 mt-1">
                    Overdue since {item.dueDate} • Priority:{" "}
                    {item.priority || "Medium"}
                  </p>
                </div>
              ))}
            </div>
          )}
        </DashboardCard>

        <DashboardCard title="Today">
          {todayItems.length === 0 ? (
            <p className="text-zinc-400">No content due today.</p>
          ) : (
            <div className="space-y-3">
              {todayItems.map((item) => (
                <ItemCard key={item.id} item={item} />
              ))}
            </div>
          )}
        </DashboardCard>

        <DashboardCard title="Upcoming">
          {upcomingItems.length === 0 ? (
            <p className="text-zinc-400">No upcoming content scheduled.</p>
          ) : (
            <div className="space-y-3">
              {upcomingItems.map((item) => (
                <ItemCard key={item.id} item={item} />
              ))}
            </div>
          )}
        </DashboardCard>

        <DashboardCard title="Posted">
          {postedItems.length === 0 ? (
            <p className="text-zinc-400">No posted content marked yet.</p>
          ) : (
            <div className="space-y-3">
              {postedItems.map((item) => (
                <ItemCard key={item.id} item={item} />
              ))}
            </div>
          )}
        </DashboardCard>
      </div>
    </main>
    </ProtectedRoute>
  );
}