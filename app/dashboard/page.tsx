"use client";

/* =========================
   IMPORTS
========================= */

import { useEffect, useState } from "react";

import MorningBriefing from "@/components/morning-briefing/MorningBriefing";
import ProtectedRoute from "@/components/ProtectedRoute";
import { useAuth } from "@/context/AuthContext";
import { buildMorningBriefing } from "@/lib/morning-briefing";
import { getCreatorAssessment } from "@/lib/supabase/assessments";
import { getBehaviorSnapshots } from "@/lib/supabase/behavior-snapshots";
import { getCalendarEvents } from "@/lib/supabase/calendar";
import { getContentItems } from "@/lib/supabase/content";
import { getConnectedPlatforms } from "@/lib/supabase/platforms";
import { getPlatformMetrics } from "@/lib/supabase/platform-metrics";
import { getCreatorProfile } from "@/lib/supabase/profile";

/* =========================
   TYPES
========================= */

type DashboardData = {
  profile: any;
  assessment: any;
  contentItems: any[];
  connectedPlatforms: any[];
  metrics: any[];
  calendarEvents: any[];
  behaviorSnapshots: any[];
};

/* =========================
   PAGE COMPONENT
========================= */

export default function DashboardPage() {
  const { user } = useAuth();

  const [dashboardData, setDashboardData] = useState<DashboardData>({
    profile: null,
    assessment: null,
    contentItems: [],
    connectedPlatforms: [],
    metrics: [],
    calendarEvents: [],
    behaviorSnapshots: [],
  });

  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function loadDashboardData() {
      if (!user) return;

      setLoading(true);

      const [
        profile,
        contentItems,
        assessment,
        connectedPlatforms,
        metrics,
        calendarEvents,
        behaviorSnapshots,
      ] = await Promise.all([
        getCreatorProfile(user.id),
        getContentItems(user.id),
        getCreatorAssessment(user.id),
        getConnectedPlatforms(user.id),
        getPlatformMetrics(user.id),
        getCalendarEvents(user.id),
        getBehaviorSnapshots(user.id),
      ]);

      setDashboardData({
        profile,
        assessment,
        contentItems: contentItems || [],
        connectedPlatforms: connectedPlatforms || [],
        metrics: metrics || [],
        calendarEvents: calendarEvents || [],
        behaviorSnapshots: behaviorSnapshots || [],
      });

      setLoading(false);
    }

    loadDashboardData();
  }, [user]);

  const briefing = buildMorningBriefing(dashboardData);

  return (
    <ProtectedRoute>
      {loading ? (
        <main className="min-h-screen bg-black text-white flex items-center justify-center">
          <p className="text-zinc-400">Preparing your Morning Briefing...</p>
        </main>
      ) : (
        <MorningBriefing briefing={briefing} />
      )}
    </ProtectedRoute>
  );
}
