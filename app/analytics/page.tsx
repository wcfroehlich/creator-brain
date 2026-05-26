"use client";

/* =========================
   IMPORTS
========================= */

import { useEffect, useState } from "react";
import ReactMarkdown from "react-markdown";

import DashboardCard from "@/components/DashboardCard";
import ProtectedRoute from "@/components/ProtectedRoute";

import { useAuth } from "@/context/AuthContext";

import { generateAnalyticsAnalysis } from "@/lib/analysis";

import {
  getPlatformMetrics,
  createPlatformMetric,
} from "@/lib/supabase/platform-metrics";

/* =========================
   COMPONENTS
========================= */

function MetricRow({
  icon,
  title,
  description,
  value,
  status,
}: {
  icon: string;
  title: string;
  description: string;
  value: string;
  status: string;
}) {
  return (
    <div className="flex items-center justify-between bg-zinc-900 border border-zinc-800 rounded-2xl p-6">
      <div className="flex items-center gap-5">
        <div className="flex h-16 w-16 items-center justify-center rounded-full bg-zinc-800 text-3xl">
          {icon}
        </div>

        <div>
          <h2 className="text-2xl font-bold">{title}</h2>
          <p className="text-zinc-400">{description}</p>
        </div>
      </div>

      <div className="text-right">
        <p className="text-4xl font-bold text-green-400">{value}</p>
        <p className="text-sm text-zinc-400 mt-1">{status}</p>
      </div>
    </div>
  );
}

/* =========================
   PAGE
========================= */

export default function AnalyticsPage() {
  const { user } = useAuth();

  const [analytics, setAnalytics] = useState("");
  const [analyticsAnalysis, setAnalyticsAnalysis] = useState(
    "Paste analytics notes to begin performance analysis."
  );

  const [isAnalyzing, setIsAnalyzing] = useState(false);
  const [hasLoadedSavedData, setHasLoadedSavedData] = useState(false);

  const [metrics, setMetrics] = useState<any[]>([]);
  const [isLoadingMetrics, setIsLoadingMetrics] = useState(true);

  const [metricPlatform, setMetricPlatform] = useState("YouTube");
  const [metricType, setMetricType] = useState("views");
  const [metricValue, setMetricValue] = useState("");
  const [isSavingMetric, setIsSavingMetric] = useState(false);
  const [metricStatusMessage, setMetricStatusMessage] = useState("");

  useEffect(() => {
    const savedAnalyticsAnalysis = localStorage.getItem("analyticsAnalysis");

    if (savedAnalyticsAnalysis) {
      setAnalyticsAnalysis(savedAnalyticsAnalysis);
    }

    setHasLoadedSavedData(true);
  }, []);

  useEffect(() => {
    if (!hasLoadedSavedData) return;

    localStorage.setItem("analyticsAnalysis", analyticsAnalysis);
  }, [analyticsAnalysis, hasLoadedSavedData]);

  useEffect(() => {
    async function loadMetrics() {
      if (!user) return;

      const data = await getPlatformMetrics(user.id);

      setMetrics(data || []);
      setIsLoadingMetrics(false);
    }

    loadMetrics();
  }, [user]);

  function getLatestMetric(metricType: string, fallback: string) {
    const metric = metrics.find((item) => item.metric_type === metricType);

    if (!metric) return fallback;

    return String(metric.metric_value);
  }

  function getPlatformMetricCount(platform: string) {
    return metrics.filter((item) => item.platform === platform).length;
  }

  const viewsValue = getLatestMetric("views", "42K");
  const engagementValue = getLatestMetric("engagement", "12%");
  const retentionValue = getLatestMetric("retention", "7.8s");
  const followersValue = getLatestMetric("followers", "0");

  const recentMetrics = metrics.slice(0, 8);

  async function handleSaveMetric() {
    if (!user) return;

    if (!metricValue.trim()) {
      setMetricStatusMessage("Enter a metric value first.");
      return;
    }

    const numericValue = Number(metricValue);

    if (Number.isNaN(numericValue)) {
      setMetricStatusMessage("Metric value must be a number.");
      return;
    }

    setIsSavingMetric(true);
    setMetricStatusMessage("Saving metric...");

    const savedMetric = await createPlatformMetric({
      user_id: user.id,
      platform: metricPlatform,
      metric_type: metricType,
      metric_value: numericValue,
    });

    if (!savedMetric) {
      setMetricStatusMessage("Failed to save metric.");
      setIsSavingMetric(false);
      return;
    }

    setMetrics((current) => [savedMetric, ...current]);
    setMetricValue("");
    setMetricStatusMessage("Metric saved successfully.");
    setIsSavingMetric(false);
  }

  async function analyzeAnalytics() {
    if (!analytics.trim()) {
      setAnalyticsAnalysis(
        "Add some analytics first so Creator Brain can review performance data."
      );

      return;
    }

    setIsAnalyzing(true);
    setAnalyticsAnalysis("Analyzing your analytics snapshot...");

    setTimeout(() => {
      const newAnalysis = generateAnalyticsAnalysis(analytics);

      setAnalyticsAnalysis(newAnalysis);
      setIsAnalyzing(false);
    }, 1000);
  }

  return (
    <ProtectedRoute>
      <main className="min-h-screen bg-black text-white">
        <div className="max-w-5xl mx-auto space-y-6">
          <div className="mb-8">
            <p className="text-sm uppercase tracking-widest text-zinc-500 mb-2">
              Analytics
            </p>

            <h1 className="text-5xl font-bold mb-3">
              Creator Performance Intelligence
            </h1>

            <p className="text-zinc-400 text-lg max-w-2xl">
              Turn views, comments, saves, shares, and retention notes into clear
              creator strategy.
            </p>
          </div>

          {isLoadingMetrics && (
            <p className="text-zinc-500 text-sm">
              Loading saved platform metrics...
            </p>
          )}

          <MetricRow
            icon="👀"
            title="Views"
            description="Content reach and discovery momentum"
            value={viewsValue}
            status={metrics.length > 0 ? "Loaded from platform metrics" : "Fallback estimate"}
          />

          <MetricRow
            icon="💬"
            title="Engagement"
            description="Comments, likes, saves, and shares"
            value={engagementValue}
            status={metrics.length > 0 ? "Loaded from platform metrics" : "Fallback estimate"}
          />

          <MetricRow
            icon="⏱️"
            title="Retention"
            description="How long viewers are staying"
            value={retentionValue}
            status={metrics.length > 0 ? "Loaded from platform metrics" : "Fallback estimate"}
          />

          <MetricRow
            icon="👥"
            title="Followers"
            description="Audience growth and subscriber momentum"
            value={followersValue}
            status={metrics.length > 0 ? "Loaded from platform metrics" : "No follower data yet"}
          />

          <DashboardCard title="Save Platform Metric">
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              <select
                className="bg-zinc-950 border border-zinc-800 p-4 rounded-xl text-zinc-100"
                value={metricPlatform}
                onChange={(e) => setMetricPlatform(e.target.value)}
              >
                <option value="YouTube">YouTube</option>
                <option value="TikTok">TikTok</option>
                <option value="Twitch">Twitch</option>
                <option value="Instagram">Instagram</option>
              </select>

              <select
                className="bg-zinc-950 border border-zinc-800 p-4 rounded-xl text-zinc-100"
                value={metricType}
                onChange={(e) => setMetricType(e.target.value)}
              >
                <option value="views">Views</option>
                <option value="engagement">Engagement</option>
                <option value="retention">Retention</option>
                <option value="followers">Followers</option>
              </select>

              <input
                className="bg-zinc-950 border border-zinc-800 p-4 rounded-xl text-zinc-100"
                placeholder="Metric value"
                value={metricValue}
                onChange={(e) => setMetricValue(e.target.value)}
              />
            </div>

            <button
              onClick={handleSaveMetric}
              disabled={isSavingMetric}
              className="mt-4 bg-white text-black px-5 py-3 rounded-xl font-semibold hover:bg-zinc-300 transition disabled:opacity-50"
            >
              {isSavingMetric ? "Saving..." : "Save Metric"}
            </button>

            {metricStatusMessage && (
              <p className="text-zinc-400 text-sm mt-3">
                {metricStatusMessage}
              </p>
            )}
          </DashboardCard>

          <DashboardCard title="Platform Breakdown">
            <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
              {["YouTube", "TikTok", "Twitch", "Instagram"].map((platform) => (
                <div
                  key={platform}
                  className="bg-zinc-950 border border-zinc-800 rounded-xl p-4"
                >
                  <p className="text-white font-semibold">{platform}</p>
                  <p className="text-3xl font-bold mt-2">
                    {getPlatformMetricCount(platform)}
                  </p>
                  <p className="text-zinc-500 text-sm mt-1">
                    saved metrics
                  </p>
                </div>
              ))}
            </div>
          </DashboardCard>

          <DashboardCard title="Recent Metrics">
            {recentMetrics.length === 0 ? (
              <p className="text-zinc-400">
                No saved metrics yet.
              </p>
            ) : (
              <div className="space-y-3">
                {recentMetrics.map((metric) => (
                  <div
                    key={metric.id}
                    className="flex items-center justify-between bg-zinc-950 border border-zinc-800 rounded-xl p-4"
                  >
                    <div>
                      <p className="font-semibold text-white">
                        {metric.platform}
                      </p>
                      <p className="text-sm text-zinc-500">
                        {metric.metric_type}
                      </p>
                    </div>

                    <div className="text-right">
                      <p className="text-2xl font-bold text-green-400">
                        {metric.metric_value}
                      </p>
                      <p className="text-xs text-zinc-500">
                        {metric.recorded_at
                          ? new Date(metric.recorded_at).toLocaleDateString()
                          : "Recently saved"}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </DashboardCard>

          <DashboardCard title="Analytics Input">
            <textarea
              className="w-full h-44 bg-zinc-950 border border-zinc-800 p-4 rounded-xl text-zinc-100"
              placeholder="Paste analytics notes, views, engagement, retention..."
              value={analytics}
              onChange={(e) => setAnalytics(e.target.value)}
            />

            <button
              onClick={analyzeAnalytics}
              disabled={isAnalyzing}
              className="mt-4 bg-white text-black px-5 py-3 rounded-xl font-semibold hover:bg-zinc-300 transition disabled:opacity-50"
            >
              {isAnalyzing ? "Analyzing..." : "Analyze Analytics"}
            </button>
          </DashboardCard>

          <DashboardCard title="Creator Brain Insights">
            <div className="prose prose-invert max-w-none prose-headings:text-white prose-h2:text-2xl prose-h2:font-bold prose-h2:mt-8 prose-h2:mb-3 prose-ul:space-y-2 prose-li:text-zinc-300 prose-p:text-zinc-300">
              <ReactMarkdown>{analyticsAnalysis}</ReactMarkdown>
            </div>
          </DashboardCard>
        </div>
      </main>
    </ProtectedRoute>
  );
}