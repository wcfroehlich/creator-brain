"use client";

import { useEffect, useState } from "react";
import ReactMarkdown from "react-markdown";

import DashboardCard from "@/components/DashboardCard";
import { generateAnalyticsAnalysis } from "@/lib/analysis";
import ProtectedRoute from "@/components/ProtectedRoute";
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

export default function AnalyticsPage() {
  const [analytics, setAnalytics] = useState("");

  const [analyticsAnalysis, setAnalyticsAnalysis] = useState(
    "Paste analytics notes to begin performance analysis."
  );

  const [isAnalyzing, setIsAnalyzing] = useState(false);
  const [hasLoadedSavedData, setHasLoadedSavedData] = useState(false);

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

        <MetricRow
          icon="👀"
          title="Views"
          description="Content reach and discovery momentum"
          value="42K"
          status="Strong week"
        />

        <MetricRow
          icon="💬"
          title="Engagement"
          description="Comments, likes, saves, and shares"
          value="12%"
          status="Healthy interaction"
        />

        <MetricRow
          icon="⏱️"
          title="Retention"
          description="How long viewers are staying"
          value="7.8s"
          status="Improving"
        />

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