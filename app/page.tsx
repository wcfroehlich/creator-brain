"use client";

import { useEffect, useState } from "react";
import ScoreCard from "../components/ScoreCard";
import DashboardCard from "../components/DashboardCard";
import {
  scoreContentIdea,
  getHookFeedback,
  getRetentionFeedback,
  getContentFeedback,
  getScoreColor,
} from "../lib/scoring";
import { generateContentAnalysis, generateAnalyticsAnalysis } from "../lib/analysis";
import ReactMarkdown from "react-markdown";

export default function Home() {
  const [content, setContent] = useState("");
  const [analytics, setAnalytics] = useState("");

  const [creatorName, setCreatorName] = useState("");
  const [mainPlatform, setMainPlatform] = useState("");
  const [contentNiche, setContentNiche] = useState("");

  const [contentAnalysis, setContentAnalysis] = useState(
    "Paste a caption, script, or content idea, then click Review Content."
  );

  const [analyticsAnalysis, setAnalyticsAnalysis] = useState(
    "Paste analytics notes, then click Analyze Analytics."
  );

  const [isAnalyzing, setIsAnalyzing] = useState(false);

  const [contentScore, setContentScore] = useState(82);
  const [hookScore, setHookScore] = useState(74);
  const [retentionScore, setRetentionScore] = useState(88);

  const [hasLoadedSavedData, setHasLoadedSavedData] = useState(false);

  useEffect(() => {
    const savedCreatorName = localStorage.getItem("creatorName");
    const savedPlatform = localStorage.getItem("mainPlatform");
    const savedNiche = localStorage.getItem("contentNiche");
    const savedContentAnalysis = localStorage.getItem("contentAnalysis");
    const savedAnalyticsAnalysis = localStorage.getItem("analyticsAnalysis");

    if (savedCreatorName) setCreatorName(savedCreatorName);
    if (savedPlatform) setMainPlatform(savedPlatform);
    if (savedNiche) setContentNiche(savedNiche);
    if (savedContentAnalysis) setContentAnalysis(savedContentAnalysis);
    if (savedAnalyticsAnalysis) setAnalyticsAnalysis(savedAnalyticsAnalysis);

    setHasLoadedSavedData(true);
  }, []);

  useEffect(() => {
    if (!hasLoadedSavedData) return;

    localStorage.setItem("creatorName", creatorName);
    localStorage.setItem("mainPlatform", mainPlatform);
    localStorage.setItem("contentNiche", contentNiche);
    localStorage.setItem("contentAnalysis", contentAnalysis);
    localStorage.setItem("analyticsAnalysis", analyticsAnalysis);
  }, [
    creatorName,
    mainPlatform,
    contentNiche,
    contentAnalysis,
    analyticsAnalysis,
    hasLoadedSavedData,
  ]);

  async function reviewContent() {
    if (!content.trim()) {
      setContentAnalysis(
        "Add some content first so Creator Brain has something to review."
      );
      return;
    }
  
    setIsAnalyzing(true);
    setContentAnalysis("Analyzing your content with AI...");
  
    try {
      const scores = scoreContentIdea(content);
  
      setContentScore(scores.contentScore);
      setHookScore(scores.hookScore);
      setRetentionScore(scores.retentionScore);
  
      const response = await fetch("/api/analyze", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          content,
        }),
      });
  
      const data = await response.json();
  
      if (!response.ok) {
        throw new Error(data.error || "AI analysis failed.");
      }
  
      setContentAnalysis(data.analysis);
    } catch (error) {
      console.error(error);
  
      const scores = scoreContentIdea(content);
      const fallbackAnalysis = generateContentAnalysis(content, scores);
  
      setContentAnalysis(
        `${fallbackAnalysis} Note: AI analysis could not be reached, so Creator Brain used local scoring instead.`
      );
    }
  
    setIsAnalyzing(false);
  }

  function analyzeAnalytics() {
    if (!analytics.trim()) {
      setAnalyticsAnalysis(
        "Add some analytics first so Creator Brain can review performance data."
      );
      return;
    }

    setIsAnalyzing(true);
    setAnalyticsAnalysis("Analyzing your analytics snapshot...");

    setTimeout(() => {
      const scores = scoreContentIdea(analytics);

      setContentScore(scores.contentScore);
      setHookScore(scores.hookScore);
      setRetentionScore(scores.retentionScore);

      const newAnalysis = generateAnalyticsAnalysis(analytics);

      setAnalyticsAnalysis(newAnalysis);
      setIsAnalyzing(false);
    }, 1000);
  }

  return (
    <main className="min-h-screen bg-black text-white p-8">
      <div className="mb-10">
        <h1 className="text-5xl font-bold mb-2">Creator Brain</h1>
        <p className="text-zinc-400 text-lg">
          AI-powered creator strategy, analytics, and optimization.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-6">
        <ScoreCard
          title="Content Score"
          score={contentScore}
          feedback={getContentFeedback(contentScore)}
          color={getScoreColor(contentScore)}
        />

        <ScoreCard
          title="Hook Strength"
          score={hookScore}
          feedback={getHookFeedback(hookScore)}
          color={getScoreColor(hookScore)}
        />

        <ScoreCard
          title="Retention Potential"
          score={retentionScore}
          feedback={getRetentionFeedback(retentionScore)}
          color={getScoreColor(retentionScore)}
        />
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <DashboardCard title="Creator Profile">
          <div className="space-y-3">
            <input
              className="w-full bg-zinc-800 p-3 rounded-xl"
              placeholder="Creator Name"
              value={creatorName}
              onChange={(e) => setCreatorName(e.target.value)}
            />

            <input
              className="w-full bg-zinc-800 p-3 rounded-xl"
              placeholder="Main Platform"
              value={mainPlatform}
              onChange={(e) => setMainPlatform(e.target.value)}
            />

            <input
              className="w-full bg-zinc-800 p-3 rounded-xl"
              placeholder="Content Niche"
              value={contentNiche}
              onChange={(e) => setContentNiche(e.target.value)}
            />
          </div>
        </DashboardCard>

        <DashboardCard title="Analytics Snapshot">
          <textarea
            className="w-full h-40 bg-zinc-800 p-3 rounded-xl"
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

        <DashboardCard title="Content Review">
          <textarea
            className="w-full h-40 bg-zinc-800 p-3 rounded-xl"
            placeholder="Paste caption, script, or content idea..."
            value={content}
            onChange={(e) => setContent(e.target.value)}
          />

          <button
            onClick={reviewContent}
            disabled={isAnalyzing}
            className="mt-4 bg-white text-black px-5 py-3 rounded-xl font-semibold hover:bg-zinc-300 transition disabled:opacity-50"
          >
            {isAnalyzing ? "Analyzing..." : "Review Content"}
          </button>
        </DashboardCard>

        <DashboardCard title="Content Review Result">
        <div className="prose prose-invert max-w-none">
         <ReactMarkdown>
           {contentAnalysis}
         </ReactMarkdown>
        </div>
        </DashboardCard>

        <DashboardCard title="Analytics Result">
        <div className="prose prose-invert max-w-none">
         <ReactMarkdown>
           {analyticsAnalysis}
         </ReactMarkdown>
        </div>
        </DashboardCard>
      </div>
    </main>
  );
}