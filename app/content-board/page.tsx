"use client";

/* =========================
   IMPORTS
========================= */

import { useEffect, useState } from "react";
import Link from "next/link";

import DashboardCard from "@/components/DashboardCard";
import ProtectedRoute from "@/components/ProtectedRoute";
import { useAuth } from "@/context/AuthContext";

import {
  getContentItems,
  createContentItem,
  updateContentItem,
  deleteContentItem,
} from "@/lib/supabase/content";
import {
  getContentIntelligenceForUser,
  upsertContentIntelligence,
} from "@/lib/supabase/content-intelligence";
import type {
  ContentIntelligence,
  ContentReadinessStatus,
  CreatorConfidence,
} from "@/lib/supabase/content-intelligence";

/* =========================
   TYPES
========================= */

type ContentStatus = "Ideas" | "Drafting" | "Editing" | "Scheduled" | "Posted";

type ContentItem = {
  id: string;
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

type IntelligenceField =
  | "viewer_promise"
  | "target_audience"
  | "content_format"
  | "readiness_status"
  | "creator_confidence";

type IntelligenceSaveStatus = {
  state: "idle" | "saving" | "saved" | "error";
  message: string;
};

/* =========================
   CONSTANTS
========================= */

const statuses: ContentStatus[] = [
  "Ideas",
  "Drafting",
  "Editing",
  "Scheduled",
  "Posted",
];

const readinessOptions: {
  value: ContentReadinessStatus;
  label: string;
}[] = [
  { value: "needs_direction", label: "Needs Direction" },
  { value: "ready_to_draft", label: "Ready to Draft" },
  { value: "ready_to_edit", label: "Ready to Edit" },
  { value: "ready_to_publish", label: "Ready to Publish" },
];

const confidenceOptions: {
  value: CreatorConfidence;
  label: string;
}[] = [
  { value: "low", label: "Low Confidence" },
  { value: "medium", label: "Medium Confidence" },
  { value: "high", label: "High Confidence" },
];

/* =========================
   STATUS HELPERS
========================= */

function getNextStatus(status: ContentStatus) {
  const currentIndex = statuses.indexOf(status);
  return statuses[Math.min(currentIndex + 1, statuses.length - 1)];
}

function getPreviousStatus(status: ContentStatus) {
  const currentIndex = statuses.indexOf(status);
  return statuses[Math.max(currentIndex - 1, 0)];
}

/* =========================
   PAGE COMPONENT
========================= */

export default function ContentBoardPage() {
  /* =========================
     AUTH
  ========================= */

  const { user } = useAuth();

  /* =========================
     STATE
  ========================= */

  const [newIdea, setNewIdea] = useState("");
  const [items, setItems] = useState<ContentItem[]>([]);
  const [expandedItemId, setExpandedItemId] = useState<string | null>(null);
  const [contentIntelligence, setContentIntelligence] = useState<
    Record<string, ContentIntelligence>
  >({});
  const [intelligenceSaveStatus, setIntelligenceSaveStatus] = useState<
    Record<string, IntelligenceSaveStatus>
  >({});
  

  /* =========================
     DATA LOADING
  ========================= */

  

  /* =========================
     CLOUD DATA LOADING
  ========================= */

  useEffect(() => {
    async function loadItems() {
      if (!user) return;

      const [data, intelligenceData] = await Promise.all([
        getContentItems(user.id),
        getContentIntelligenceForUser(user.id),
      ]);

      setContentIntelligence(
        Object.fromEntries(
          intelligenceData.map((intelligence) => [
            intelligence.content_item_id,
            intelligence,
          ])
        )
      );

      if (data && data.length > 0) {
        const formattedItems = data.map((item: any) => ({
          id: item.id,
          title: item.title,
          status: item.status,
          platform: item.platform || "",
          hook: item.hook || "",
          cta: item.cta || "",
          notes: item.notes || "",
          aiAnalysis: item.ai_analysis || "",
          dueDate: item.due_date || "",
          priority: item.priority || "Medium",
        }));
        
        setItems(formattedItems);
      } else {
        setItems([]);
      }
    }

    loadItems();
  }, [user]);

  /* =========================
     LOCAL PERSISTENCE
  ========================= */

 

  /* =========================
     CONTENT ACTIONS
  ========================= */

  async function addIdea() {
    if (!newIdea.trim()) return;
    if (!user) return;
  
    const savedItem = await createContentItem({
      user_id: user.id,
      title: newIdea,
      status: "Ideas",
      platform: "",
      hook: "",
      cta: "",
      notes: "",
      ai_analysis: "",
      due_date: null,
      priority: "Medium",
    });
  
    if (!savedItem) return;
  
    const formattedItem: ContentItem = {
      id: savedItem.id,
      title: savedItem.title,
      status: savedItem.status,
      platform: savedItem.platform || "",
      hook: savedItem.hook || "",
      cta: savedItem.cta || "",
      notes: savedItem.notes || "",
      aiAnalysis: savedItem.ai_analysis || "",
      dueDate: savedItem.due_date || "",
      priority: savedItem.priority || "Medium",
    };
    
    setItems((currentItems) => [formattedItem, ...currentItems]);
  }

  async function moveItem(id: string, direction: "forward" | "backward") {
    const itemToMove = items.find((item) => item.id === id);
  
    if (!itemToMove) return;
  
    const updatedStatus =
      direction === "forward"
        ? getNextStatus(itemToMove.status)
        : getPreviousStatus(itemToMove.status);
  
    setItems((currentItems) =>
      currentItems.map((item) => {
        if (item.id !== id) return item;
  
        return {
          ...item,
          status: updatedStatus,
        };
      })
    );
  
    await updateContentItem(id, {
      status: updatedStatus,
    });
  }
  
  async function updateItem(
    id: string,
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
  
    const dbFieldMap: Record<string, string> = {
      platform: "platform",
      hook: "hook",
      cta: "cta",
      notes: "notes",
      dueDate: "due_date",
      priority: "priority",
    };
  
    await updateContentItem(id, {
      [dbFieldMap[field]]: field === "dueDate" && value === "" ? null : value,
    });
  }

  async function updateContentDirection(
    itemId: string,
    field: IntelligenceField,
    value: string
  ) {
    if (!user) return;

    const currentIntelligence = contentIntelligence[itemId];
    const nextIntelligence: ContentIntelligence = {
      ...currentIntelligence,
      user_id: user.id,
      content_item_id: itemId,
      viewer_promise: currentIntelligence?.viewer_promise || null,
      target_audience: currentIntelligence?.target_audience || null,
      content_format: currentIntelligence?.content_format || null,
      readiness_status: currentIntelligence?.readiness_status || null,
      creator_confidence: currentIntelligence?.creator_confidence || null,
      brain_notes: currentIntelligence?.brain_notes || null,
      [field]: value || null,
    };

    setContentIntelligence((current) => ({
      ...current,
      [itemId]: nextIntelligence,
    }));
    setIntelligenceSaveStatus((current) => ({
      ...current,
      [itemId]: {
        state: "saving",
        message: "Saving creative direction...",
      },
    }));

    const savedIntelligence = await upsertContentIntelligence(nextIntelligence);

    if (!savedIntelligence) {
      setIntelligenceSaveStatus((current) => ({
        ...current,
        [itemId]: {
          state: "error",
          message: "Could not save creative direction.",
        },
      }));

      return;
    }

    setContentIntelligence((current) => ({
      ...current,
      [itemId]: savedIntelligence,
    }));
    setIntelligenceSaveStatus((current) => ({
      ...current,
      [itemId]: {
        state: "saved",
        message: "Creative direction saved.",
      },
    }));
  }

  async function deleteItem(id: string) {
    setItems((currentItems) => currentItems.filter((item) => item.id !== id));
  
    await deleteContentItem(id);
  }

  /* =========================
     RENDER
  ========================= */

  return (
    <ProtectedRoute>
      <main className="min-h-screen bg-black text-white">
        <div className="max-w-6xl mx-auto space-y-6">
          {/* =========================
             PAGE HEADER
          ========================= */}

          <div className="mb-8">
            <p className="text-sm uppercase tracking-widest text-zinc-500 mb-2">
              Content Board
            </p>

            <h1 className="text-5xl font-bold mb-3">Creator Workflow</h1>

            <p className="text-zinc-400 text-lg max-w-2xl">
              Manage content from idea to published post while building a
              workflow that protects momentum and creativity.
            </p>
          </div>

          {/* =========================
             WORKFLOW TIPS
          ========================= */}

          <DashboardCard title="Workflow Tips">
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4 text-zinc-300">
              <div>
                <h3 className="font-semibold text-white mb-2">Batch Ideas</h3>
                <p>Capture raw ideas quickly. Refine them later.</p>
              </div>

              <div>
                <h3 className="font-semibold text-white mb-2">
                  Protect Energy
                </h3>
                <p>
                  Move work through stages instead of trying to finish
                  everything at once.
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

          {/* =========================
             QUICK ADD IDEA
          ========================= */}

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

          {/* =========================
             CONTENT BOARD COLUMNS
          ========================= */}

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
                    .map((item) => {
                      const intelligence = contentIntelligence[item.id];
                      const saveStatus = intelligenceSaveStatus[item.id];

                      return (
                      <div
                        key={item.id}
                        className="bg-zinc-900 border border-zinc-800 rounded-xl p-3 text-zinc-300"
                      >
                        {/* =========================
                           CARD HEADER
                        ========================= */}

                        <button
                          onClick={() =>
                            setExpandedItemId(
                              expandedItemId === item.id ? null : item.id
                            )
                          }
                          className="text-left w-full"
                        >
                          <p className="font-semibold text-white">
                            {item.title}
                          </p>

                          {item.platform && (
                            <p className="text-xs text-zinc-500 mt-1">
                              {item.platform}
                            </p>
                          )}
                        </button>

                        {/* =========================
                           EXPANDED CARD DETAILS
                        ========================= */}

                        {expandedItemId === item.id && (
                          <div className="mt-4 space-y-3">
                            <input
                              className="w-full bg-zinc-950 border border-zinc-800 p-2 rounded-lg text-sm text-zinc-100"
                              placeholder="Platform"
                              value={item.platform || ""}
                              onChange={(e) =>
                                updateItem(
                                  item.id,
                                  "platform",
                                  e.target.value
                                )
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
                                  updateItem(
                                    item.id,
                                    "dueDate",
                                    e.target.value
                                  )
                                }
                              />

                              <select
                                className="w-full bg-zinc-950 border border-zinc-800 p-2 rounded-lg text-sm text-zinc-100"
                                value={item.priority || "Medium"}
                                onChange={(e) =>
                                  updateItem(
                                    item.id,
                                    "priority",
                                    e.target.value
                                  )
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

                            {/* =========================
                               CREATIVE DIRECTION
                            ========================= */}

                            <div className="bg-zinc-950 border border-zinc-800 rounded-lg p-3 space-y-3">
                              <div className="flex items-center justify-between gap-3">
                                <p className="text-sm font-semibold text-white">
                                  Creative Direction
                                </p>

                                {saveStatus && (
                                  <p
                                    className={`text-xs ${
                                      saveStatus.state === "error"
                                        ? "text-red-300"
                                        : saveStatus.state === "saved"
                                        ? "text-emerald-300"
                                        : "text-zinc-500"
                                    }`}
                                  >
                                    {saveStatus.message}
                                  </p>
                                )}
                              </div>

                              <textarea
                                className="w-full h-20 bg-black border border-zinc-800 p-2 rounded-lg text-sm text-zinc-100"
                                placeholder="Viewer promise"
                                value={intelligence?.viewer_promise || ""}
                                onChange={(e) =>
                                  updateContentDirection(
                                    item.id,
                                    "viewer_promise",
                                    e.target.value
                                  )
                                }
                              />

                              <input
                                className="w-full bg-black border border-zinc-800 p-2 rounded-lg text-sm text-zinc-100"
                                placeholder="Target audience"
                                value={intelligence?.target_audience || ""}
                                onChange={(e) =>
                                  updateContentDirection(
                                    item.id,
                                    "target_audience",
                                    e.target.value
                                  )
                                }
                              />

                              <input
                                className="w-full bg-black border border-zinc-800 p-2 rounded-lg text-sm text-zinc-100"
                                placeholder="Content format"
                                value={intelligence?.content_format || ""}
                                onChange={(e) =>
                                  updateContentDirection(
                                    item.id,
                                    "content_format",
                                    e.target.value
                                  )
                                }
                              />

                              <div className="grid grid-cols-1 gap-3">
                                <select
                                  className="w-full bg-black border border-zinc-800 p-2 rounded-lg text-sm text-zinc-100"
                                  value={intelligence?.readiness_status || ""}
                                  onChange={(e) =>
                                    updateContentDirection(
                                      item.id,
                                      "readiness_status",
                                      e.target.value
                                    )
                                  }
                                >
                                  <option value="">Readiness status</option>
                                  {readinessOptions.map((option) => (
                                    <option
                                      key={option.value}
                                      value={option.value}
                                    >
                                      {option.label}
                                    </option>
                                  ))}
                                </select>

                                <select
                                  className="w-full bg-black border border-zinc-800 p-2 rounded-lg text-sm text-zinc-100"
                                  value={intelligence?.creator_confidence || ""}
                                  onChange={(e) =>
                                    updateContentDirection(
                                      item.id,
                                      "creator_confidence",
                                      e.target.value
                                    )
                                  }
                                >
                                  <option value="">Creator confidence</option>
                                  {confidenceOptions.map((option) => (
                                    <option
                                      key={option.value}
                                      value={option.value}
                                    >
                                      {option.label}
                                    </option>
                                  ))}
                                </select>
                              </div>
                            </div>

                            {/* =========================
                               SAVED AI ANALYSIS
                            ========================= */}

                            <div className="bg-zinc-950 border border-zinc-800 rounded-lg p-3 text-sm">
                              <p className="text-zinc-500 mb-2">
                                Saved AI Analysis
                              </p>

                              <p className="text-zinc-300 whitespace-pre-wrap">
                                {item.aiAnalysis ||
                                  "No AI analysis saved yet."}
                              </p>
                            </div>
                          </div>
                        )}

                        {/* =========================
                           CARD ACTIONS
                        ========================= */}

                        <div className="flex flex-wrap gap-2 mt-3">
                          <Link
                            href={`/content-review?id=${
                              item.id
                            }&idea=${encodeURIComponent(item.title)}`}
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
                      );
                    })}

                  {/* =========================
                     EMPTY COLUMN STATE
                  ========================= */}

                  {items.filter((item) => item.status === status).length ===
                    0 && (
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
