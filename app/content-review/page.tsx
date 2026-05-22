"use client";

import { useEffect, useState } from "react";
import { useSearchParams } from "next/navigation";
import ReactMarkdown from "react-markdown";
import ProtectedRoute from "@/components/ProtectedRoute";
import DashboardCard from "@/components/DashboardCard";

import {
  scoreContentIdea,
  getHookFeedback,
  getRetentionFeedback,
  getContentFeedback,
  getScoreColor,
} from "@/lib/scoring";

function ScoreRow({
  icon,
  title,
  description,
  score,
  feedback,
}: {
  icon: string;
  title: string;
  description: string;
  score: number;
  feedback: string;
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
        <p className={`text-5xl font-bold ${getScoreColor(score)}`}>
          {score}
        </p>
        <p className="text-sm text-zinc-400 mt-1">{feedback}</p>
      </div>
    </div>
  );
}

export default function ContentReviewPage() {
  const [content, setContent] = useState("");
  const searchParams = useSearchParams();
  const boardItemId = searchParams.get("id");

  useEffect(() => {
    const ideaFromBoard = searchParams.get("idea");
  
    if (ideaFromBoard) {
      setContent(ideaFromBoard);
    }
  }, [searchParams]);
  const [contentAnalysis, setContentAnalysis] = useState(
    "Paste a content idea to begin analysis."
  );

  const [isAnalyzing, setIsAnalyzing] = useState(false);

  const [contentScore, setContentScore] = useState(82);
  const [hookScore, setHookScore] = useState(74);
  const [retentionScore, setRetentionScore] = useState(88);

  const [hasLoadedSavedData, setHasLoadedSavedData] = useState(false);

  useEffect(() => {
    const savedContentAnalysis = localStorage.getItem("contentAnalysis");

    if (savedContentAnalysis) {
      setContentAnalysis(savedContentAnalysis);
    }

    setHasLoadedSavedData(true);
  }, []);

  useEffect(() => {
    if (!hasLoadedSavedData) return;

    localStorage.setItem("contentAnalysis", contentAnalysis);
  }, [contentAnalysis, hasLoadedSavedData]);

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

if (boardItemId) {
  const savedItems = localStorage.getItem("contentBoardItems");

  if (savedItems) {
    const parsedItems = JSON.parse(savedItems);

    const updatedItems = parsedItems.map((item: any) => {
      if (String(item.id) !== boardItemId) {
        return item;
      }

      return {
        ...item,
        aiAnalysis: data.analysis,
      };
    });

    localStorage.setItem(
      "contentBoardItems",
      JSON.stringify(updatedItems)
    );
  }
}
    } catch (error) {
      console.error(error);
      setContentAnalysis("Creator Brain could not complete the AI analysis.");
    }

    setIsAnalyzing(false);
  }

  return (
    <ProtectedRoute>
    <main className="min-h-screen bg-black text-white">
      <div className="max-w-5xl mx-auto space-y-6">
        <div className="mb-8">
          <p className="text-sm uppercase tracking-widest text-zinc-500 mb-2">
            Content Review
          </p>

          <h1 className="text-5xl font-bold mb-3">Content Review</h1>

          <p className="text-zinc-400 text-lg max-w-2xl">
            Analyze hooks, retention, emotional engagement, and creator
            psychology.
          </p>
        </div>

        <ScoreRow
          icon="⭐"
          title="Content Score"
          description="Overall strength and audience value"
          score={contentScore}
          feedback={getContentFeedback(contentScore)}
        />

        <ScoreRow
          icon="🎣"
          title="Hook Strength"
          description="How attention-grabbing your opening is"
          score={hookScore}
          feedback={getHookFeedback(hookScore)}
        />

        <ScoreRow
          icon="📈"
          title="Retention Potential"
          description="Likelihood of keeping viewers watching"
          score={retentionScore}
          feedback={getRetentionFeedback(retentionScore)}
        />

        <DashboardCard title="Content Input">
          <textarea
            className="w-full h-44 bg-zinc-950 border border-zinc-800 p-4 rounded-xl text-zinc-100"
            placeholder="Paste a caption, script, or content idea..."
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

        <DashboardCard title="Creator Brain Analysis">
        <div className="prose prose-invert max-w-none
  prose-headings:text-white
  prose-h2:text-2xl
  prose-h2:font-bold
  prose-h2:mt-8
  prose-h2:mb-3
  prose-ul:space-y-2
  prose-li:text-zinc-300
  prose-p:text-zinc-300
">
  <ReactMarkdown>{contentAnalysis}</ReactMarkdown>
</div>
        </DashboardCard>
      </div>
    </main>
    </ProtectedRoute>
  );
}