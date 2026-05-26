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

import PlatformStatusCard from "@/components/dashboard/PlatformStatusCard";
import UpcomingContentCard from "@/components/dashboard/UpcomingContentCard";
import QuickActionsCard from "@/components/dashboard/QuickActionsCard";
import CreatorHealthCard from "@/components/dashboard/CreatorHealthCard";
import WorkflowPressureCard from "@/components/dashboard/WorkflowPressureCard";
import SuggestedActionsCard from "@/components/dashboard/SuggestedActionsCard";
import NeedsAttentionCard from "@/components/dashboard/NeedsAttentionCard";
import CreatorCheckInCard from "@/components/dashboard/CreatorCheckInCard";
import AnalyticsSnapshotCard from "@/components/dashboard/AnalyticsSnapshotCard";
import { getPlatformMetrics } from "@/lib/supabase/platform-metrics";
import TodayFocusCard from "@/components/dashboard/TodayFocusCard";
import ContentPipelineSnapshotCard from "@/components/dashboard/ContentPipelineSnapshotCard";
import SystemReadinessCard from "@/components/dashboard/SystemReadinessCard";
import MomentumSignalCard from "@/components/dashboard/MomentumSignalCard";
import CreatorOSHubCard from "@/components/dashboard/CreatorOSHubCard";
import RecentActivityCard from "@/components/dashboard/RecentActivityCard";
import CreatorBrainInsightsCard from "@/components/dashboard/CreatorBrainInsightsCard";

import { generateCreatorBrainInsights } from "@/lib/creator-brain-insights";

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
  const [metrics, setMetrics] = useState<any[]>([]);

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
      const metricsData = await getPlatformMetrics(user.id);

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
      setMetrics(metricsData || []);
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

  const connectedPlatformCount = connectedPlatforms.length;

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

  const creatorBrainInsights =
  generateCreatorBrainInsights({
    items,
    metrics,
    connectedPlatforms,
    assessment,
  });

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

          <TodayFocusCard
  overdueCount={overdueItems.length}
  highPriorityCount={highPriorityItems.length}
  activeCount={activeCount}
  connectedPlatformCount={connectedPlatformCount}
/>

          {/* =========================
             INTELLIGENCE OVERVIEW
          ========================= */}

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <CreatorHealthCard
  creatorHealth={creatorHealth}
/>

<WorkflowPressureCard
  workflowPressure={workflowPressure}
/>

          </div>

         
{/* =========================
   DASHBOARD DETAILS
========================= */}

<div className="space-y-6">

<CreatorBrainInsightsCard
  insights={creatorBrainInsights}
/>

  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
    <MomentumSignalCard
      activeCount={activeCount}
      postedCount={postedCount}
      scheduledCount={scheduledCount}
      overdueCount={overdueItems.length}
    />

    <AnalyticsSnapshotCard metrics={metrics} />
  </div>

  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
    <CreatorOSHubCard />

    <SuggestedActionsCard
      suggestedActions={suggestedActions}
    />
  </div>

  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
    <NeedsAttentionCard
      overdueItems={overdueItems}
      highPriorityItems={highPriorityItems}
    />

    <UpcomingContentCard
      upcomingItems={upcomingItems}
    />
  </div>

  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
    <ContentPipelineSnapshotCard
      items={items}
    />

    <QuickActionsCard />
  </div>

</div>

        </div>
      </main>
    </ProtectedRoute>
  );
}