"use client";

/* =========================
   IMPORTS
========================= */

import { useEffect, useState } from "react";

import DashboardCard from "@/components/DashboardCard";
import ProtectedRoute from "@/components/ProtectedRoute";

import { useAuth } from "@/context/AuthContext";

import { getCalendarEvents } from "@/lib/supabase/calendar";
import { getContentItems } from "@/lib/supabase/content";
import { getCreatorAssessment } from "@/lib/supabase/assessments";

import {
  createBehaviorSnapshot,
  getBehaviorSnapshots,
} from "@/lib/supabase/behavior-snapshots";

import {
  getConsistencyScore,
  getMissedScheduleCount,
  getSchedulePressure,
  getCreatorMomentum,
} from "@/lib/calendar-intelligence";

import { getCreatorRecommendations } from "@/lib/creator-recommendations";

import {
  getAverageConsistency,
  getMomentumTrend,
  getBurnoutTrend,
} from "@/lib/behavior-history";

import BehaviorHistoryChart from "@/components/BehaviorHistoryChart";

import {
  getPredictedBurnoutRisk,
  getPredictedConsistencyDirection,
} from "@/lib/predictive-intelligence";

import { getAdaptiveStrategy } from "@/lib/adaptive-strategy";

import { getContentBottlenecks } from "@/lib/content-bottlenecks";

import { getPlatformStrategy } from "@/lib/platform-strategy";

import { getConnectedPlatforms } from "@/lib/supabase/platforms";

import { getCreatorEnergyState } from "@/lib/creator-energy";

import { getRecoveryRecommendation } from "@/lib/recovery-recommendations";

/* =========================
   PAGE
========================= */

export default function CreatorCoachPage() {
  const { user } = useAuth();

  const [events, setEvents] = useState<any[]>([]);
  const [contentItems, setContentItems] = useState<any[]>([]);
  const [assessment, setAssessment] = useState<any>(null);
  const [snapshots, setSnapshots] = useState<any[]>([]);

  const [loading, setLoading] = useState(true);
  const [hasSavedSnapshot, setHasSavedSnapshot] = useState(false);

  const [connectedPlatforms, setConnectedPlatforms] =
  useState<any[]>([]);
  

  /* =========================
     LOAD DATA
  ========================= */

  useEffect(() => {
    async function loadData() {
      if (!user) return;

      const [
        calendarData,
        contentData,
        assessmentData,
        snapshotData,
        platformData,
      ] = await Promise.all([
        getCalendarEvents(user.id),
        getContentItems(user.id),
        getCreatorAssessment(user.id),
        getBehaviorSnapshots(user.id),
        getConnectedPlatforms(user.id),
      ]);

      setEvents(calendarData || []);
      setContentItems(contentData || []);
      setAssessment(assessmentData);
      setSnapshots(snapshotData || []);
      setConnectedPlatforms(platformData || []);

      setLoading(false);
    }

    loadData();
  }, [user]);

  /* =========================
     INTELLIGENCE
  ========================= */

  const consistencyScore = getConsistencyScore(events);

  const missedScheduleCount = getMissedScheduleCount(events);

  const schedulePressure = getSchedulePressure(
    events,
    assessment?.hours_per_week || 0
  );

  const creatorMomentum = getCreatorMomentum(consistencyScore);

  const recommendations = getCreatorRecommendations({
    consistencyScore,
    missedScheduleCount,
    pressureLevel: schedulePressure.level,
    momentum: creatorMomentum,
    availableHours: assessment?.hours_per_week || 0,
  });

  /* =========================
     DERIVED STATS
  ========================= */

  const activeContent = contentItems.filter(
    (item) => item.status !== "Posted"
  ).length;

  const postedContent = contentItems.filter(
    (item) => item.status === "Posted"
  ).length;

  /* =========================
     HISTORY ANALYSIS
  ========================= */

  const averageConsistency = getAverageConsistency(snapshots);

  const momentumTrend = getMomentumTrend(snapshots);

  const burnoutTrend = getBurnoutTrend(snapshots);

  /* =========================
   PREDICTIVE ANALYSIS
========================= */

const predictedBurnout =
getPredictedBurnoutRisk(snapshots);

const predictedConsistency =
getPredictedConsistencyDirection(
  snapshots
);

/* =========================
   ADAPTIVE STRATEGY
========================= */

const adaptiveStrategy = getAdaptiveStrategy({
  consistencyScore,

  pressureLevel: schedulePressure.level,

  activeContent,

  momentum: momentumTrend,
});

/* =========================
   CREATOR ENERGY
========================= */

const creatorEnergy =
  getCreatorEnergyState({
    pressureLevel:
      schedulePressure.level,

    activeContent,

    missedScheduleCount,

    consistencyScore,
  });

/* =========================
   RECOVERY RECOMMENDATIONS
========================= */

const recoveryRecommendation =
  getRecoveryRecommendation({
    energyState:
      creatorEnergy.state,

    pressureLevel:
      schedulePressure.level,

    missedScheduleCount,
  });

/* =========================
   CONTENT BOTTLENECKS
========================= */

const contentBottleneck =
  getContentBottlenecks(contentItems);

/* =========================
   PLATFORM STRATEGY
========================= */

const platformStrategy =
  getPlatformStrategy(
    connectedPlatforms,
    contentItems
  );

  /* =========================
     SNAPSHOT MEMORY
  ========================= */

  useEffect(() => {
    async function saveSnapshot() {
      if (!user || !assessment || loading || hasSavedSnapshot) return;

      const today = new Date().toISOString().split("T")[0];

      const savedSnapshot = await createBehaviorSnapshot({
        user_id: user.id,
        consistency_score: consistencyScore,
        missed_schedule_count: missedScheduleCount,
        pressure_level: schedulePressure.level,
        creator_momentum: creatorMomentum,
        active_content_count: activeContent,
        posted_content_count: postedContent,
        snapshot_date: today,
      });

      if (savedSnapshot) {
        setSnapshots((currentSnapshots) => [
          ...currentSnapshots,
          savedSnapshot,
        ]);
      }

      setHasSavedSnapshot(true);
    }

    saveSnapshot();
  }, [
    user,
    assessment,
    loading,
    hasSavedSnapshot,
    consistencyScore,
    missedScheduleCount,
    schedulePressure.level,
    creatorMomentum,
    activeContent,
    postedContent,
  ]);

  /* =========================
     LOADING
  ========================= */

  if (loading) {
    return (
      <ProtectedRoute>
        <main className="min-h-screen bg-black text-white flex items-center justify-center">
          <p className="text-zinc-400">Loading Creator Coach...</p>
        </main>
      </ProtectedRoute>
    );
  }

  /* =========================
     RENDER
  ========================= */

  return (
    <ProtectedRoute>
      <main className="min-h-screen bg-black text-white">
        <div className="max-w-6xl mx-auto space-y-6">
          {/* =========================
             HEADER
          ========================= */}

          <div className="mb-8">
            <p className="text-sm uppercase tracking-widest text-zinc-500 mb-2">
              Creator Coach
            </p>

            <h1 className="text-5xl font-bold mb-3">AI Creator Guidance</h1>

            <p className="text-zinc-400 text-lg max-w-3xl">
              Personalized creator workflow guidance powered by your schedule,
              workload, consistency, and creator behavior.
            </p>
          </div>

          {/* =========================
             OVERVIEW CARDS
          ========================= */}

          <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
            <DashboardCard title="Consistency">
              <p className="text-4xl font-bold text-white">
                {consistencyScore}%
              </p>
            </DashboardCard>

            <DashboardCard title="Momentum">
              <p className="text-2xl font-bold text-white">
                {creatorMomentum}
              </p>
            </DashboardCard>

            <DashboardCard title="Pressure">
              <p className="text-2xl font-bold text-white">
                {schedulePressure.level}
              </p>
            </DashboardCard>

            <DashboardCard title="Missed">
              <p className="text-4xl font-bold text-white">
                {missedScheduleCount}
              </p>
            </DashboardCard>
          </div>

          {/* =========================
             RECOMMENDATIONS
          ========================= */}

          <DashboardCard title="Creator Brain Recommendations">
            <div className="space-y-4">
              {recommendations.map((recommendation, index) => (
                <div
                  key={index}
                  className="bg-zinc-950 border border-zinc-800 rounded-xl p-4"
                >
                  <p className="text-zinc-200">{recommendation}</p>
                </div>
              ))}
            </div>
          </DashboardCard>

          {/* =========================
             HISTORY TRENDS
          ========================= */}

          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <DashboardCard title="Average Consistency">
              <p className="text-4xl font-bold text-white">
                {averageConsistency}%
              </p>

              <p className="text-zinc-400 text-sm mt-2">
                Historical creator consistency average.
              </p>
            </DashboardCard>

            <DashboardCard title="Momentum Trend">
              <p className="text-2xl font-bold text-white">
                {momentumTrend}
              </p>

              <p className="text-zinc-400 text-sm mt-2">
                Direction of creator consistency over time.
              </p>
            </DashboardCard>

            <DashboardCard title="Burnout Trend">
              <p className="text-2xl font-bold text-white">
                {burnoutTrend}
              </p>

              <p className="text-zinc-400 text-sm mt-2">
                Historical workload pressure analysis.
              </p>
            </DashboardCard>
          </div>

{/* =========================
   HISTORY CHARTS
========================= */}

<div className="grid grid-cols-1 md:grid-cols-2 gap-6">

  <BehaviorHistoryChart
    snapshots={snapshots}
    dataKey="consistency_score"
    title="Consistency History"
    color="bg-green-500"
  />

  <BehaviorHistoryChart
    snapshots={snapshots}
    dataKey="missed_schedule_count"
    title="Missed Schedule History"
    color="bg-red-500"
  />

</div>

{/* =========================
   PREDICTIVE INTELLIGENCE
========================= */}

<div className="grid grid-cols-1 md:grid-cols-2 gap-6">

  <DashboardCard title="Predicted Burnout Risk">

    <div className="space-y-3">

      <p className="text-3xl font-bold text-white">
        {predictedBurnout.risk}
      </p>

      <p className="text-zinc-400">
        {predictedBurnout.message}
      </p>

    </div>

  </DashboardCard>

  <DashboardCard title="Predicted Consistency Direction">

    <div className="space-y-3">

      <p className="text-3xl font-bold text-white">
        {predictedConsistency.direction}
      </p>

      <p className="text-zinc-400">
        {predictedConsistency.message}
      </p>

    </div>

  </DashboardCard>

</div>

{/* =========================
   ADAPTIVE STRATEGY
========================= */}

<DashboardCard title="Adaptive Creator Strategy">
  <div className="space-y-3">
    <p className="text-3xl font-bold text-white">
      {adaptiveStrategy.strategy}
    </p>

    <p className="text-zinc-400">
      {adaptiveStrategy.recommendation}
    </p>
  </div>
</DashboardCard>

{/* =========================
   CONTENT BOTTLENECKS
========================= */}

<DashboardCard title="Content Pipeline Intelligence">

  <div className="space-y-3">

    <p className="text-3xl font-bold text-white">
      {contentBottleneck.bottleneck}
    </p>

    <p className="text-zinc-400">
      {contentBottleneck.recommendation}
    </p>

  </div>

</DashboardCard>



{/* =========================
   PLATFORM STRATEGY
========================= */}

<DashboardCard title="Platform Strategy Intelligence">

  <div className="space-y-3">

    <p className="text-3xl font-bold text-white">
      {platformStrategy.strategy}
    </p>

    <p className="text-zinc-400">
      {platformStrategy.recommendation}
    </p>

  </div>

</DashboardCard>

{/* =========================
   CREATOR ENERGY
========================= */}

<DashboardCard title="Creator Energy State">

  <div className="space-y-4">

    <div>

      <p className="text-5xl font-bold text-white">
        {creatorEnergy.score}
      </p>

      <p className="text-zinc-500 text-sm mt-1">
        Energy Score
      </p>

    </div>

    <div>

      <p className="text-2xl font-bold text-white">
        {creatorEnergy.state}
      </p>

    </div>

    <p className="text-zinc-400">
      {creatorEnergy.guidance}
    </p>

  </div>

</DashboardCard>

{/* =========================
   RECOVERY RECOMMENDATIONS
========================= */}

<DashboardCard title="Recovery Intelligence">

  <div className="space-y-4">

    <div>

      <p className="text-3xl font-bold text-white">
        {recoveryRecommendation.recoveryMode}
      </p>

    </div>

    <p className="text-zinc-400">
      {recoveryRecommendation.recommendation}
    </p>

  </div>

</DashboardCard>

          {/* =========================
             WORKLOAD SNAPSHOT
          ========================= */}

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <DashboardCard title="Creator Workload">
              <div className="space-y-3">
                <div className="flex items-center justify-between">
                  <p className="text-zinc-400">Available Hours</p>

                  <p className="font-semibold text-white">
                    {assessment?.hours_per_week || 0}
                  </p>
                </div>

                <div className="flex items-center justify-between">
                  <p className="text-zinc-400">Active Content</p>

                  <p className="font-semibold text-white">{activeContent}</p>
                </div>

                <div className="flex items-center justify-between">
                  <p className="text-zinc-400">Posted Content</p>

                  <p className="font-semibold text-white">{postedContent}</p>
                </div>
              </div>
            </DashboardCard>

            <DashboardCard title="Creator Wellness">
              <div className="space-y-4">
                <div>
                  <p className="text-zinc-500 text-sm mb-1">Burnout Risk</p>

                  <p className="text-white font-semibold">
                    {schedulePressure.level === "Critical"
                      ? "High Burnout Risk"
                      : schedulePressure.level === "High"
                      ? "Moderate Burnout Risk"
                      : "Currently Stable"}
                  </p>
                </div>

                <div>
                  <p className="text-zinc-500 text-sm mb-1">Guidance</p>

                  <p className="text-zinc-300">
                    Sustainable creator growth comes from consistency and
                    realistic scheduling, not overload.
                  </p>
                </div>
              </div>
            </DashboardCard>
          </div>
        </div>
      </main>
    </ProtectedRoute>
  );
}