"use client";

import { useEffect, useState } from "react";

import DashboardCard from "@/components/DashboardCard";
import ProtectedRoute from "@/components/ProtectedRoute";
import { useAuth } from "@/context/AuthContext";
import { assessTrendSignal } from "@/lib/trend-intelligence";
import { getContentIntelligenceForUser } from "@/lib/supabase/content-intelligence";
import { getCreatorContext } from "@/lib/supabase/creator-context";
import { getTodayDailyCheckIn } from "@/lib/supabase/daily-checkins";
import {
  createTrendSignal,
  deleteTrendSignal,
  getTrendSignalsForUser,
  TrendSignal,
  TrendSignalStatus,
  updateTrendSignal,
} from "@/lib/supabase/trend-signals";

type TrendForm = {
  title: string;
  summary: string;
  sourceUrl: string;
  platform: string;
  topic: string;
  trendStrength: string;
  urgency: string;
  effort: string;
};

const initialForm: TrendForm = {
  title: "",
  summary: "",
  sourceUrl: "",
  platform: "",
  topic: "",
  trendStrength: "",
  urgency: "",
  effort: "",
};

const statusOptions: TrendSignalStatus[] = [
  "new",
  "watching",
  "act_today",
  "skip",
  "used",
  "archived",
];

function optionalScore(value: string) {
  if (value === "") return null;

  return Math.max(0, Math.min(100, Number(value)));
}

function getRecommendationLabel(recommendation: string) {
  if (recommendation === "act_today") return "Act Today";
  if (recommendation === "skip") return "Skip";

  return "Watch";
}

export default function TrendsPage() {
  const { user } = useAuth();

  const [form, setForm] = useState<TrendForm>(initialForm);
  const [trendSignals, setTrendSignals] = useState<TrendSignal[]>([]);
  const [creatorContext, setCreatorContext] = useState<any>(null);
  const [contentIntelligence, setContentIntelligence] = useState<any[]>([]);
  const [dailyCapacity, setDailyCapacity] = useState<
    "clear" | "limited" | "overloaded" | undefined
  >();
  const [isSaving, setIsSaving] = useState(false);
  const [statusMessage, setStatusMessage] = useState("");

  useEffect(() => {
    async function loadTrendContext() {
      if (!user) return;

      const [signals, context, intelligence, checkIn] = await Promise.all([
        getTrendSignalsForUser(user.id),
        getCreatorContext(user.id),
        getContentIntelligenceForUser(user.id),
        getTodayDailyCheckIn(user.id),
      ]);

      setTrendSignals(signals);
      setCreatorContext(context);
      setContentIntelligence(intelligence);
      setDailyCapacity(checkIn?.capacity);
    }

    loadTrendContext();
  }, [user]);

  async function addTrendSignal() {
    if (!user || !form.title.trim()) return;

    setIsSaving(true);
    setStatusMessage("");

    const assessment = assessTrendSignal({
      trend: {
        title: form.title,
        summary: form.summary || null,
        platform: form.platform || null,
        topic: form.topic || null,
        trend_strength: optionalScore(form.trendStrength),
        urgency: optionalScore(form.urgency),
        effort: optionalScore(form.effort),
      },
      creatorContext,
      contentIntelligence,
      dailyCapacity,
    });

    const savedSignal = await createTrendSignal({
      user_id: user.id,
      title: form.title,
      summary: form.summary || null,
      source_url: form.sourceUrl || null,
      source_type: "manual",
      platform: form.platform || null,
      topic: form.topic || null,
      status: "new",
      trend_strength: assessment.trend_strength,
      audience_fit: assessment.audience_fit,
      brand_fit: assessment.brand_fit,
      platform_fit: assessment.platform_fit,
      urgency: assessment.urgency,
      effort: assessment.effort,
      opportunity_score: assessment.opportunity_score,
      recommended_action: assessment.recommendation,
      rationale: assessment.rationale,
    });

    setIsSaving(false);

    if (!savedSignal) {
      setStatusMessage("Trend signal was not saved.");
      return;
    }

    setTrendSignals((current) => [savedSignal, ...current]);
    setForm(initialForm);
    setStatusMessage("Trend signal saved.");
  }

  async function changeStatus(signal: TrendSignal, status: TrendSignalStatus) {
    const updatedSignal = await updateTrendSignal(signal.id, { status });

    if (!updatedSignal) {
      setStatusMessage("Trend status was not updated.");
      return;
    }

    setTrendSignals((current) =>
      current.map((item) => (item.id === signal.id ? updatedSignal : item))
    );
    setStatusMessage("Trend status updated.");
  }

  async function removeTrendSignal(id: string) {
    const deleted = await deleteTrendSignal(id);

    if (!deleted) {
      setStatusMessage("Trend signal was not deleted.");
      return;
    }

    setTrendSignals((current) => current.filter((item) => item.id !== id));
    setStatusMessage("Trend signal deleted.");
  }

  return (
    <ProtectedRoute>
      <main className="min-h-screen bg-black text-white">
        <div className="max-w-6xl mx-auto space-y-6">
          <div className="mb-8">
            <p className="text-sm uppercase tracking-widest text-zinc-500 mb-2">
              Trend Intelligence
            </p>

            <h1 className="text-5xl font-bold mb-3">Trend Signals</h1>

            <p className="text-zinc-400 text-lg max-w-3xl">
              Track outside signals manually and let Creator Brain judge whether
              they fit your creator context, audience, platform, and capacity.
            </p>
          </div>

          {statusMessage && (
            <div className="bg-zinc-900 border border-zinc-800 rounded-xl p-4 text-zinc-300">
              {statusMessage}
            </div>
          )}

          <DashboardCard title="Add Manual Trend Signal">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
              <input
                className="bg-zinc-950 border border-zinc-800 rounded-lg p-3 text-zinc-100"
                placeholder="Title"
                value={form.title}
                onChange={(event) =>
                  setForm((current) => ({
                    ...current,
                    title: event.target.value,
                  }))
                }
              />

              <input
                className="bg-zinc-950 border border-zinc-800 rounded-lg p-3 text-zinc-100"
                placeholder="Source URL"
                value={form.sourceUrl}
                onChange={(event) =>
                  setForm((current) => ({
                    ...current,
                    sourceUrl: event.target.value,
                  }))
                }
              />

              <input
                className="bg-zinc-950 border border-zinc-800 rounded-lg p-3 text-zinc-100"
                placeholder="Platform"
                value={form.platform}
                onChange={(event) =>
                  setForm((current) => ({
                    ...current,
                    platform: event.target.value,
                  }))
                }
              />

              <input
                className="bg-zinc-950 border border-zinc-800 rounded-lg p-3 text-zinc-100"
                placeholder="Topic"
                value={form.topic}
                onChange={(event) =>
                  setForm((current) => ({
                    ...current,
                    topic: event.target.value,
                  }))
                }
              />

              <input
                type="number"
                min="0"
                max="100"
                className="bg-zinc-950 border border-zinc-800 rounded-lg p-3 text-zinc-100"
                placeholder="Trend strength 0-100"
                value={form.trendStrength}
                onChange={(event) =>
                  setForm((current) => ({
                    ...current,
                    trendStrength: event.target.value,
                  }))
                }
              />

              <input
                type="number"
                min="0"
                max="100"
                className="bg-zinc-950 border border-zinc-800 rounded-lg p-3 text-zinc-100"
                placeholder="Urgency 0-100"
                value={form.urgency}
                onChange={(event) =>
                  setForm((current) => ({
                    ...current,
                    urgency: event.target.value,
                  }))
                }
              />

              <input
                type="number"
                min="0"
                max="100"
                className="bg-zinc-950 border border-zinc-800 rounded-lg p-3 text-zinc-100"
                placeholder="Effort 0-100"
                value={form.effort}
                onChange={(event) =>
                  setForm((current) => ({
                    ...current,
                    effort: event.target.value,
                  }))
                }
              />
            </div>

            <textarea
              className="w-full h-28 bg-zinc-950 border border-zinc-800 rounded-lg p-3 text-zinc-100 mt-3"
              placeholder="Summary"
              value={form.summary}
              onChange={(event) =>
                setForm((current) => ({
                  ...current,
                  summary: event.target.value,
                }))
              }
            />

            <button
              onClick={addTrendSignal}
              disabled={isSaving || !form.title.trim()}
              className="mt-4 bg-white text-black px-5 py-3 rounded-xl font-semibold hover:bg-zinc-300 transition disabled:opacity-40"
            >
              {isSaving ? "Saving..." : "Save Trend Signal"}
            </button>
          </DashboardCard>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
            {trendSignals.map((signal) => (
              <DashboardCard key={signal.id} title={signal.title}>
                <div className="space-y-4 text-zinc-300">
                  <p className="text-sm whitespace-pre-wrap">
                    {signal.summary || "No summary saved."}
                  </p>

                  <div className="grid grid-cols-2 gap-3 text-sm">
                    <div>
                      <p className="text-zinc-500">Recommendation</p>
                      <p className="font-semibold text-white">
                        {getRecommendationLabel(
                          signal.recommended_action || "watch"
                        )}
                      </p>
                    </div>

                    <div>
                      <p className="text-zinc-500">Opportunity score</p>
                      <p className="font-semibold text-white">
                        {signal.opportunity_score ?? "Not scored"}
                      </p>
                    </div>

                    <div>
                      <p className="text-zinc-500">Platform</p>
                      <p>{signal.platform || "Not set"}</p>
                    </div>

                    <div>
                      <p className="text-zinc-500">Topic</p>
                      <p>{signal.topic || "Not set"}</p>
                    </div>
                  </div>

                  <p className="text-sm text-zinc-400">
                    {signal.rationale ||
                      "Creator Brain has not assessed this trend yet."}
                  </p>

                  <div className="flex flex-wrap gap-2">
                    <select
                      className="bg-zinc-950 border border-zinc-800 rounded-lg p-2 text-sm text-zinc-100"
                      value={signal.status}
                      onChange={(event) =>
                        changeStatus(
                          signal,
                          event.target.value as TrendSignalStatus
                        )
                      }
                    >
                      {statusOptions.map((status) => (
                        <option key={status} value={status}>
                          {status}
                        </option>
                      ))}
                    </select>

                    {signal.source_url && (
                      <a
                        href={signal.source_url}
                        target="_blank"
                        rel="noreferrer"
                        className="text-sm px-3 py-2 rounded-lg bg-zinc-800 hover:bg-zinc-700"
                      >
                        Open Source
                      </a>
                    )}

                    <button
                      onClick={() => removeTrendSignal(signal.id)}
                      className="text-sm px-3 py-2 rounded-lg bg-red-950 text-red-300 hover:bg-red-900"
                    >
                      Delete
                    </button>
                  </div>
                </div>
              </DashboardCard>
            ))}
          </div>

          {trendSignals.length === 0 && (
            <DashboardCard title="No Trend Signals Yet">
              <p className="text-zinc-400">
                Add one manual signal to start teaching Creator Brain what
                outside opportunities are worth watching.
              </p>
            </DashboardCard>
          )}
        </div>
      </main>
    </ProtectedRoute>
  );
}
