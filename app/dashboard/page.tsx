"use client";

/* =========================
   IMPORTS
========================= */

import { useEffect, useState } from "react";

import MorningBriefing from "@/components/morning-briefing/MorningBriefing";
import ProtectedRoute from "@/components/ProtectedRoute";
import { useAuth } from "@/context/AuthContext";
import { buildCreatorState } from "@/lib/creator-state";
import { buildMorningBriefing } from "@/lib/morning-briefing";
import { assessTrendSignal } from "@/lib/trend-intelligence";
import type { DailyCheckInStatus } from "@/lib/morning-briefing";
import { getCreatorAssessment } from "@/lib/supabase/assessments";
import { getBehaviorSnapshots } from "@/lib/supabase/behavior-snapshots";
import { getCalendarEvents } from "@/lib/supabase/calendar";
import {
  ContentIntelligence,
  getContentIntelligenceForUser,
} from "@/lib/supabase/content-intelligence";
import { getContentItems } from "@/lib/supabase/content";
import { getCreatorContext } from "@/lib/supabase/creator-context";
import {
  DailyCheckIn,
  getTodayDailyCheckIn,
} from "@/lib/supabase/daily-checkins";
import { getConnectedPlatforms } from "@/lib/supabase/platforms";
import { getPlatformMetrics } from "@/lib/supabase/platform-metrics";
import { getCreatorProfile } from "@/lib/supabase/profile";
import {
  getTrendSignalsForUser,
  TrendSignal,
} from "@/lib/supabase/trend-signals";

/* =========================
   TYPES
========================= */

type DashboardData = {
  profile: any;
  assessment: any;
  contentItems: any[];
  contentIntelligence: ContentIntelligence[];
  trendSignals: TrendSignal[];
  connectedPlatforms: any[];
  metrics: any[];
  calendarEvents: any[];
  behaviorSnapshots: any[];
  creatorContext: any;
  savedDailyCheckIn: DailyCheckIn | null;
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
    contentIntelligence: [],
    trendSignals: [],
    connectedPlatforms: [],
    metrics: [],
    calendarEvents: [],
    behaviorSnapshots: [],
    creatorContext: null,
    savedDailyCheckIn: null,
  });

  const [loading, setLoading] = useState(true);
  const [dailyCheckIn, setDailyCheckIn] = useState<
    DailyCheckInStatus | undefined
  >();
  const [dailyCheckInNotes, setDailyCheckInNotes] = useState("");

  useEffect(() => {
    async function loadDashboardData() {
      if (!user) return;

      setLoading(true);

      const [
        profile,
        contentItems,
        contentIntelligence,
        trendSignals,
        assessment,
        connectedPlatforms,
        metrics,
        calendarEvents,
        behaviorSnapshots,
        creatorContext,
        savedDailyCheckIn,
      ] = await Promise.all([
        getCreatorProfile(user.id),
        getContentItems(user.id),
        getContentIntelligenceForUser(user.id),
        getTrendSignalsForUser(user.id),
        getCreatorAssessment(user.id),
        getConnectedPlatforms(user.id),
        getPlatformMetrics(user.id),
        getCalendarEvents(user.id),
        getBehaviorSnapshots(user.id),
        getCreatorContext(user.id),
        getTodayDailyCheckIn(user.id),
      ]);

      setDashboardData({
        profile,
        assessment,
        contentItems: contentItems || [],
        contentIntelligence: contentIntelligence || [],
        trendSignals: trendSignals || [],
        connectedPlatforms: connectedPlatforms || [],
        metrics: metrics || [],
        calendarEvents: calendarEvents || [],
        behaviorSnapshots: behaviorSnapshots || [],
        creatorContext,
        savedDailyCheckIn,
      });

      if (savedDailyCheckIn) {
        setDailyCheckIn(savedDailyCheckIn.capacity);
        setDailyCheckInNotes(savedDailyCheckIn.notes || "");
      }

      setLoading(false);
    }

    loadDashboardData();
  }, [user]);

  const assessedTrendSignals = dashboardData.trendSignals.map((trend) => ({
    trend,
    assessment: assessTrendSignal({
      trend,
      creatorContext: dashboardData.creatorContext,
      contentIntelligence: dashboardData.contentIntelligence,
      dailyCapacity:
        dashboardData.savedDailyCheckIn?.capacity || dailyCheckIn,
    }),
  }));

  const creatorState = buildCreatorState({
    ...dashboardData,
    assessedTrendSignals,
    dailyCheckIn,
    savedDailyCheckIn: dashboardData.savedDailyCheckIn,
  });

  const briefing = buildMorningBriefing({
    ...dashboardData,
    dailyCheckIn,
    savedDailyCheckIn: dashboardData.savedDailyCheckIn,
    creatorState,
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
          userId={user?.id}
          dailyCheckIn={dailyCheckIn}
          dailyCheckInNotes={dailyCheckInNotes}
          onDailyCheckInChange={setDailyCheckIn}
          onDailyCheckInNotesChange={setDailyCheckInNotes}
          onDailyCheckInSaved={(savedCheckIn) =>
            setDashboardData((currentData) => ({
              ...currentData,
              savedDailyCheckIn: savedCheckIn,
            }))
          }
        />
      )}
    </ProtectedRoute>
  );
}
