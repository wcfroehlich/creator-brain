"use client";

/* =========================
   IMPORTS
========================= */

import { useEffect, useState } from "react";
import Link from "next/link";

import DashboardCard from "@/components/DashboardCard";
import ScoreCard from "@/components/ScoreCard";
import ProtectedRoute from "@/components/ProtectedRoute";

import { useAuth } from "@/context/AuthContext";

import { getCreatorProfile } from "@/lib/supabase/profile";
import { getContentItems } from "@/lib/supabase/content";
import { getConnectedPlatforms } from "@/lib/supabase/platforms";
import { getCreatorAssessment } from "@/lib/supabase/assessments";

import {
  getCreatorHealthStatus,
  getWorkflowPressureAnalysis,
  getSuggestedActions,
  getPlatformStatus,
} from "@/lib/dashboard-intelligence";

/* =========================
   TYPES
========================= */

type ContentStatus = "Ideas" | "Drafting" | "Editing" | "Scheduled" | "Posted";

type ContentItem = {
  id: string;
  title: string;
  status: ContentStatus;
  priority: "Low" | "Medium" | "High";
  dueDate: string;
};

type ConnectedPlatform = {
  id: string;
  platform: string;
  is_connected: boolean;
};

/* =========================
   PAGE COMPONENT
========================= */

export default function DashboardPage() {
  /* =========================
     AUTH
  ========================= */

  const { user } = useAuth();

  /* =========================
     STATE
  ========================= */

  const [creatorName, setCreatorName] = useState("");
  const [items, setItems] = useState<ContentItem[]>([]);
  const [assessment, setAssessment] = useState<any>(null);
  const [connectedPlatforms, setConnectedPlatforms] = useState<
    ConnectedPlatform[]
  >([]);

  /* =========================
     CLOUD DASHBOARD DATA
  ========================= */

  useEffect(() => {
    async function loadDashboardData() {
      if (!user) return;

      const profileData = await getCreatorProfile(user.id);
      const contentData = await getContentItems(user.id);
      const assessmentData = await getCreatorAssessment(user.id);
      const platformData = await getConnectedPlatforms(user.id);

      if (profileData?.creator_name) {
        setCreatorName(profileData.creator_name);
      }

      const formattedItems: ContentItem[] = contentData.map((item: any) => ({
        id: item.id,
        title: item.title,
        status: item.status,
        priority: item.priority || "Medium",
        dueDate: item.due_date || "",
      }));

      setItems(formattedItems);
      setAssessment(assessmentData);
      setConnectedPlatforms(platformData as ConnectedPlatform[]);
    }

    loadDashboardData();
  }, [user]);

  /* =========================
     DATE HELPERS
  ========================= */

  const today = new Date().toISOString().split("T")[0];

  /* =========================
     DASHBOARD DERIVED DATA
  ========================= */

  const overdueItems = items.filter(
    (item) => item.dueDate && item.dueDate < today && item.status !== "Posted"
  );

  const upcomingItems = items
    .filter(
      (item) => item.dueDate && item.dueDate >= today && item.status !== "Posted"
    )
    .slice(0, 5);

  const highPriorityItems = items.filter(
    (item) => item.priority === "High" && item.status !== "Posted"
  );

  const scheduledCount = items.filter(
    (item) => item.status === "Scheduled"
  ).length;

  const postedCount = items.filter((item) => item.status === "Posted").length;

  const activeCount = items.filter((item) => item.status !== "Posted").length;

  /* =========================
     INTELLIGENCE DATA
  ========================= */

  const creatorHealth = getCreatorHealthStatus(assessment, items);

  const workflowPressure = getWorkflowPressureAnalysis(items);

  const suggestedActions = getSuggestedActions(
    assessment,
    items,
    connectedPlatforms
  );

  const platformStatus = getPlatformStatus(connectedPlatforms);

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
              Dashboard
            </p>

            <h1 className="text-5xl font-bold mb-3">
              Welcome back{creatorName ? `, ${creatorName}` : ""}
            </h1>

            <p className="text-zinc-400 text-lg">
              Here is your creator intelligence snapshot for today.
            </p>
          </div>

          {/* =========================
             SCORE CARDS
          ========================= */}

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

          {/* =========================
             INTELLIGENCE OVERVIEW
          ========================= */}

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <DashboardCard title="Creator Health Status">
              <div className="space-y-3">
                <p className="text-3xl font-bold text-white">
                  {creatorHealth.status}
                </p>

                <p className="text-zinc-400">{creatorHealth.message}</p>

                <p className="text-sm text-zinc-500">
                  Based on current workload, overdue items, priority pressure,
                  and creator capacity.
                </p>
              </div>
            </DashboardCard>

            <DashboardCard title="Workflow Pressure">
              <div className="grid grid-cols-2 gap-4 text-zinc-300">
                <div className="bg-zinc-950 border border-zinc-800 rounded-xl p-4">
                  <p className="text-sm text-zinc-500">Overdue</p>
                  <p className="text-3xl font-bold text-white">
                    {workflowPressure.overdueCount}
                  </p>
                </div>

                <div className="bg-zinc-950 border border-zinc-800 rounded-xl p-4">
                  <p className="text-sm text-zinc-500">High Priority</p>
                  <p className="text-3xl font-bold text-white">
                    {workflowPressure.highPriorityCount}
                  </p>
                </div>

                <div className="bg-zinc-950 border border-zinc-800 rounded-xl p-4">
                  <p className="text-sm text-zinc-500">Drafting</p>
                  <p className="text-3xl font-bold text-white">
                    {workflowPressure.draftingCount}
                  </p>
                </div>

                <div className="bg-zinc-950 border border-zinc-800 rounded-xl p-4">
                  <p className="text-sm text-zinc-500">Editing</p>
                  <p className="text-3xl font-bold text-white">
                    {workflowPressure.editingCount}
                  </p>
                </div>
              </div>
            </DashboardCard>
          </div>

          {/* =========================
             DASHBOARD DETAILS
          ========================= */}

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <DashboardCard title="AI Suggested Actions">
              <div className="space-y-3">
                {suggestedActions.map((action, index) => (
                  <div
                    key={index}
                    className="bg-zinc-950 border border-zinc-800 rounded-xl p-4"
                  >
                    <p className="text-zinc-300">{action}</p>
                  </div>
                ))}
              </div>
            </DashboardCard>

            <DashboardCard title="Platform Status">
              {platformStatus.length === 0 ? (
                <p className="text-zinc-400">
                  No platforms connected yet. Add at least one platform so
                  Creator Brain can begin tracking creator context.
                </p>
              ) : (
                <div className="space-y-3">
                  {platformStatus.map((platform) => (
                    <div
                      key={platform.platform}
                      className="bg-zinc-950 border border-zinc-800 rounded-xl p-4 flex items-center justify-between"
                    >
                      <p className="font-semibold text-white">
                        {platform.platform}
                      </p>

                      <p
                        className={
                          platform.connected
                            ? "text-green-400 text-sm"
                            : "text-zinc-500 text-sm"
                        }
                      >
                        {platform.connected ? "Connected" : "Not connected"}
                      </p>
                    </div>
                  ))}
                </div>
              )}
            </DashboardCard>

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
                        Due: {item.dueDate} • Priority: {item.priority}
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
                You currently have {activeCount} active content items.
              </p>

              <p className="text-zinc-400 mb-4">
                Current health read: {creatorHealth.status}. Use this as a
                workload signal, not a judgment. The goal is sustainable creator
                momentum.
              </p>

              <p className="text-zinc-500 text-sm">
                Future versions will combine this with calendar behavior,
                platform analytics, content performance, and wellness logs.
              </p>
            </DashboardCard>

            <DashboardCard title="Quick Actions">
              <div className="flex flex-wrap gap-3">
                <Link
                  href="/content-board"
                  className="bg-white text-black px-4 py-2 rounded-xl font-semibold hover:bg-zinc-300 transition"
                >
                  Open Content Board
                </Link>

                <Link
                  href="/content-review"
                  className="bg-zinc-800 text-white px-4 py-2 rounded-xl font-semibold hover:bg-zinc-700 transition"
                >
                  Review Content
                </Link>

                <Link
                  href="/connected-platforms"
                  className="bg-zinc-800 text-white px-4 py-2 rounded-xl font-semibold hover:bg-zinc-700 transition"
                >
                  Connected Platforms
                </Link>

                <Link
                  href="/creator-assessment"
                  className="bg-zinc-800 text-white px-4 py-2 rounded-xl font-semibold hover:bg-zinc-700 transition"
                >
                  Creator Assessment
                </Link>
              </div>
            </DashboardCard>
          </div>
        </div>
      </main>
    </ProtectedRoute>
  );
}