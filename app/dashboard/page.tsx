"use client";

/* =========================
   IMPORTS
========================= */

import { useEffect, useState } from "react";

import MorningBriefing from "@/components/morning-briefing/MorningBriefing";
import ProtectedRoute from "@/components/ProtectedRoute";
import { useAuth } from "@/context/AuthContext";
import { buildMorningBriefing } from "@/lib/morning-briefing";
import type { DailyCheckInStatus } from "@/lib/morning-briefing";
import { getCreatorAssessment } from "@/lib/supabase/assessments";
import { getBehaviorSnapshots } from "@/lib/supabase/behavior-snapshots";
import { getCalendarEvents } from "@/lib/supabase/calendar";
import { getContentItems } from "@/lib/supabase/content";
import { getCreatorContext } from "@/lib/supabase/creator-context";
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
  creatorContext: any;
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
    creatorContext: null,
  });

  const [loading, setLoading] = useState(true);
  const [dailyCheckIn, setDailyCheckIn] = useState<
    DailyCheckInStatus | undefined
  >();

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
        creatorContext,
      ] = await Promise.all([
        getCreatorProfile(user.id),
        getContentItems(user.id),
        getCreatorAssessment(user.id),
        getConnectedPlatforms(user.id),
        getPlatformMetrics(user.id),
        getCalendarEvents(user.id),
        getBehaviorSnapshots(user.id),
        getCreatorContext(user.id),
      ]);

      setDashboardData({
        profile,
        assessment,
        contentItems: contentItems || [],
        connectedPlatforms: connectedPlatforms || [],
        metrics: metrics || [],
        calendarEvents: calendarEvents || [],
        behaviorSnapshots: behaviorSnapshots || [],
        creatorContext,
      });

      setLoading(false);
    }

    loadDashboardData();
  }, [user]);

  const briefing = buildMorningBriefing({
    ...dashboardData,
    dailyCheckIn,
  });

  return (
    <ProtectedRoute>
      {loading ? (
        <main className="min-h-screen bg-black text-white flex items-center justify-center">
          <p className="text-zinc-400">Preparing your Morning Briefing...</p>
        </main>
      ) : (
        <MorningBriefing
          briefing={briefing}
          dailyCheckIn={dailyCheckIn}
          onDailyCheckInChange={setDailyCheckIn}
        />
      )}
    </ProtectedRoute>
  );
}
