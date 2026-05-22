"use client";

import { useEffect, useState } from "react";
import Link from "next/link";

import DashboardCard from "@/components/DashboardCard";
import ProtectedRoute from "@/components/ProtectedRoute";

type ContentStatus = "Ideas" | "Drafting" | "Editing" | "Scheduled" | "Posted";

type ContentItem = {
  id: number;
  title: string;
  status: ContentStatus;
  platform: string;
  hook: string;
  cta: string;
  notes: string;
  aiAnalysis: string;
  dueDate: string;
  priority: "Low" | "Medium" | "High";
};

const statuses: ContentStatus[] = [
  "Ideas",
  "Drafting",
  "Editing",
  "Scheduled",
  "Posted",
];

function getNextStatus(status: ContentStatus) {
  const currentIndex = statuses.indexOf(status);
  return statuses[Math.min(currentIndex + 1, statuses.length - 1)];
}

function getPreviousStatus(status: ContentStatus) {
  const currentIndex = statuses.indexOf(status);
  return statuses[Math.max(currentIndex - 1, 0)];
}

export default function ContentBoardPage() {
  const [newIdea, setNewIdea] = useState("");
  const [items, setItems] = useState<ContentItem[]>([]);
  const [expandedItemId, setExpandedItemId] = useState<number | null>(null);
  const [hasLoadedSavedData, setHasLoadedSavedData] = useState(false);

  useEffect(() => {
    const savedItems = localStorage.getItem("contentBoardItems");

    if (savedItems) {
      try {
        setItems(JSON.parse(savedItems));
      } catch {
        setItems([]);
      }
    } else {
      setItems([
        {
          id: 1,
          title: "TikTok hook testing experiment",
          status: "Ideas",
          platform: "TikTok",
          hook: "I tested 30 hooks in 7 days...",
          cta: "Comment HOOKS if you want the list.",
          notes: "Good candidate for Content Review.",
          dueDate: "",
priority: "Medium",
        },
        {
          id: 2,
          title: "How to build trust through short-form video",
          status: "Drafting",
          platform: "TikTok / YouTube Shorts",
          hook: "Polished content is not always what builds trust.",
          cta: "Follow for more creator strategy.",
          notes: "Make this feel personal and creator-focused.",
          dueDate: "",
          priority: "Medium",
        },
        {
          id: 3,
          title: "Retention tips for the first 3 seconds",
          status: "Editing",
          platform: "TikTok",
          hook: "Your video is losing people before it even starts.",
          cta: "Save this before your next post.",
          notes: "Needs fast pacing and examples.",
          dueDate: "",
          priority: "Medium",
        },
      ]);
    }

    setHasLoadedSavedData(true);
  }, []);

  useEffect(() => {
    if (!hasLoadedSavedData) return;

    localStorage.setItem("contentBoardItems", JSON.stringify(items));
  }, [items, hasLoadedSavedData]);

  function addIdea() {
    if (!newIdea.trim()) return;

    const newItem: ContentItem = {
      id: Date.now(),
      title: newIdea,
      status: "Ideas",
      platform: "",
      hook: "",
      cta: "",
      notes: "",
      dueDate: "",
      priority: "Medium",
    };

    setItems((currentItems) => [newItem, ...currentItems]);
    setNewIdea("");
  }

  function moveItem(id: number, direction: "forward" | "backward") {
    setItems((currentItems) =>
      currentItems.map((item) => {
        if (item.id !== id) return item;

        return {
          ...item,
          status:
            direction === "forward"
              ? getNextStatus(item.status)
              : getPreviousStatus(item.status),
        };
      })
    );
  }

  function updateItem(
    id: number,
    field: "platform" | "hook" | "cta" | "notes" | "dueDate" | "priority",
    value: string
  ) {
    setItems((currentItems) =>
      currentItems.map((item) => {
        if (item.id !== id) return item;

        return {
          ...item,
          [field]: value,
        };
      })
    );
  }

  function deleteItem(id: number) {
    setItems((currentItems) =>
      currentItems.filter((item) => item.id !== id)
    );
  }

  return (
    <ProtectedRoute>
    <main className="min-h-screen bg-black text-white">
      <div className="max-w-6xl mx-auto space-y-6">
        <div className="mb-8">
          <p className="text-sm uppercase tracking-widest text-zinc-500 mb-2">
            Content Board
          </p>

          <h1 className="text-5xl font-bold mb-3">Creator Workflow</h1>

          <p className="text-zinc-400 text-lg max-w-2xl">
            Manage content from idea to published post while building a workflow
            that protects momentum and creativity.
          </p>
        </div>

        <DashboardCard title="Workflow Tips">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4 text-zinc-300">
            <div>
              <h3 className="font-semibold text-white mb-2">Batch Ideas</h3>
              <p>Capture raw ideas quickly. Refine them later.</p>
            </div>

            <div>
              <h3 className="font-semibold text-white mb-2">Protect Energy</h3>
              <p>
                Move work through stages instead of trying to finish everything
                at once.
              </p>
            </div>

            <div>
              <h3 className="font-semibold text-white mb-2">
                Review Before Posting
              </h3>
              <p>Run strong ideas through Content Review before scheduling.</p>
            </div>
          </div>
        </DashboardCard>

        <DashboardCard title="Quick Add Idea">
          <textarea
            className="w-full h-32 bg-zinc-950 border border-zinc-800 p-4 rounded-xl text-zinc-100"
            placeholder="Quickly capture a content idea, hook, trend, or draft note..."
            value={newIdea}
            onChange={(e) => setNewIdea(e.target.value)}
          />

          <button
            onClick={addIdea}
            className="mt-4 bg-white text-black px-5 py-3 rounded-xl font-semibold hover:bg-zinc-300 transition"
          >
            Save Idea
          </button>
        </DashboardCard>

        <div className="grid grid-cols-1 lg:grid-cols-5 gap-4">
          {statuses.map((status) => (
            <div
              key={status}
              className="bg-zinc-950 border border-zinc-800 rounded-2xl p-4"
            >
              <h2 className="text-lg font-bold mb-4">{status}</h2>

              <div className="space-y-3">
                {items
                  .filter((item) => item.status === status)
                  .map((item) => (
                    <div
                      key={item.id}
                      className="bg-zinc-900 border border-zinc-800 rounded-xl p-3 text-zinc-300"
                    >
                      <button
                        onClick={() =>
                          setExpandedItemId(
                            expandedItemId === item.id ? null : item.id
                          )
                        }
                        className="text-left w-full"
                      >
                        <p className="font-semibold text-white">{item.title}</p>

                        {item.platform && (
                          <p className="text-xs text-zinc-500 mt-1">
                            {item.platform}
                          </p>
                        )}
                      </button>

                      {expandedItemId === item.id && (
                        <div className="mt-4 space-y-3">
                          <input
                            className="w-full bg-zinc-950 border border-zinc-800 p-2 rounded-lg text-sm text-zinc-100"
                            placeholder="Platform"
                            value={item.platform || ""}
                            onChange={(e) =>
                              updateItem(item.id, "platform", e.target.value)
                            }
                          />

                          <input
                            className="w-full bg-zinc-950 border border-zinc-800 p-2 rounded-lg text-sm text-zinc-100"
                            placeholder="Hook"
                            value={item.hook || ""}
                            onChange={(e) =>
                              updateItem(item.id, "hook", e.target.value)
                            }
                          />

                          <input
                            className="w-full bg-zinc-950 border border-zinc-800 p-2 rounded-lg text-sm text-zinc-100"
                            placeholder="CTA"
                            value={item.cta || ""}
                            onChange={(e) =>
                              updateItem(item.id, "cta", e.target.value)
                            }
                          />
<div className="space-y-3">
  <input
    type="date"
    className="w-full bg-zinc-950 border border-zinc-800 p-2 rounded-lg text-sm text-zinc-100"
    value={item.dueDate || ""}
    onChange={(e) =>
      updateItem(item.id, "dueDate", e.target.value)
    }
  />

  <select
    className="w-full bg-zinc-950 border border-zinc-800 p-2 rounded-lg text-sm text-zinc-100"
    value={item.priority || "Medium"}
    onChange={(e) =>
      updateItem(item.id, "priority", e.target.value)
    }
  >
    <option value="Low">Low Priority</option>
    <option value="Medium">Medium Priority</option>
    <option value="High">High Priority</option>
  </select>
</div>

                          <textarea
                            className="w-full h-24 bg-zinc-950 border border-zinc-800 p-2 rounded-lg text-sm text-zinc-100"
                            placeholder="Notes"
                            value={item.notes || ""}
                            onChange={(e) =>
                              updateItem(item.id, "notes", e.target.value)
                            }
                          />

<div className="bg-zinc-950 border border-zinc-800 rounded-lg p-3 text-sm">
  <p className="text-zinc-500 mb-2">Saved AI Analysis</p>

  <p className="text-zinc-300 whitespace-pre-wrap">
    {item.aiAnalysis || "No AI analysis saved yet."}
  </p>
</div>
                        </div>
                      )}

                      <div className="flex flex-wrap gap-2 mt-3">
                        <Link
                          href={`/content-review?id=${item.id}&idea=${encodeURIComponent(
                            item.title
                          )}`}
                          className="text-xs px-3 py-1 rounded-lg bg-white text-black hover:bg-zinc-300"
                        >
                          Review
                        </Link>

                        <button
                          onClick={() => moveItem(item.id, "backward")}
                          disabled={item.status === "Ideas"}
                          className="text-xs px-3 py-1 rounded-lg bg-zinc-800 hover:bg-zinc-700 disabled:opacity-30"
                        >
                          Back
                        </button>

                        <button
                          onClick={() => moveItem(item.id, "forward")}
                          disabled={item.status === "Posted"}
                          className="text-xs px-3 py-1 rounded-lg bg-zinc-800 hover:bg-zinc-700 disabled:opacity-30"
                        >
                          Next
                        </button>

                        <button
                          onClick={() => deleteItem(item.id)}
                          className="text-xs px-3 py-1 rounded-lg bg-red-950 text-red-300 hover:bg-red-900"
                        >
                          Delete
                        </button>
                      </div>
                    </div>
                  ))}

                {items.filter((item) => item.status === status).length === 0 && (
                  <p className="text-sm text-zinc-600">No items yet.</p>
                )}
              </div>
            </div>
          ))}
        </div>
      </div>
    </main>
    </ProtectedRoute>
  );
}