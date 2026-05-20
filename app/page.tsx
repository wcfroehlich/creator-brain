"use client";

import { useState, useEffect } from "react";
import Navbar from "../components/Navbar";

type ScoreCardProps = {
  title: string;
  score: number;
  feedback: string;
  color: string;
};

function ScoreCard({
  title,
  score,
  feedback,
  color,
}: ScoreCardProps) {
  return (
    <div className="bg-zinc-900 rounded-2xl p-6 border border-zinc-800">
      <h2 className="text-xl font-semibold mb-2">
        {title}
      </h2>

      <p className={`text-5xl font-bold ${color}`}>
        {score}
      </p>

      <p className="text-zinc-400 mt-2">
        {feedback}
      </p>
    </div>
  );
}

export default function Home() {
  // =========================
  // STATE VARIABLES
  // These store information React needs to remember.
  // =========================

  const [content, setContent] = useState("");

  const [analytics, setAnalytics] = useState("");
  const [creatorName, setCreatorName] = useState("");
  const [mainPlatform, setMainPlatform] = useState("");
  const [contentNiche, setContentNiche] = useState("");

  const [analysis, setAnalysis] = useState(
    "Paste a caption, script, or content idea, then click Review Content."
  );

  const [isAnalyzing, setIsAnalyzing] = useState(false);

  const [contentScore, setContentScore] = useState(82);
  const [hookScore, setHookScore] = useState(74);
  const [retentionScore, setRetentionScore] = useState(88);

  // =========================
  // HELPER FUNCTIONS
  // These turn scores into readable feedback or colors.
  // =========================

  function getHookFeedback(score: number) {
    if (score >= 90) {
      return "Excellent hook. Strong curiosity and emotional pull.";
    }

    if (score >= 75) {
      return "Solid hook, but could create more urgency.";
    }

    return "Hook needs a stronger opening and clearer payoff.";
  }

  function getRetentionFeedback(score: number) {
    if (score >= 90) {
      return "High retention potential with strong pacing.";
    }

    if (score >= 75) {
      return "Good pacing, but some sections may lose attention.";
    }

    return "Content pacing may struggle to hold viewers.";
  }

  function getContentFeedback(score: number) {
    if (score >= 90) {
      return "Excellent emotional engagement and creator identity.";
    }

    if (score >= 75) {
      return "Strong emotional engagement and personality.";
    }

    return "Content could feel more emotionally engaging.";
  }

  function getScoreColor(score: number) {
    if (score >= 90) {
      return "text-green-400";
    }

    if (score >= 75) {
      return "text-yellow-400";
    }

    return "text-red-400";
  }

  // =========================
  // MAIN ACTION FUNCTION
  // Runs when the user clicks Review Content.
  // =========================

  function reviewContent() {
    if (!content.trim()) {
      setAnalysis("Add some content first so Creator Brain has something to review.");
      return;
    }

    setIsAnalyzing(true);
    setAnalysis("Analyzing your content...");

    setTimeout(() => {
      const randomContentScore = Math.floor(Math.random() * 30) + 70;
      const randomHookScore = Math.floor(Math.random() * 30) + 65;
      const randomRetentionScore = Math.floor(Math.random() * 25) + 75;

      setContentScore(randomContentScore);
      setHookScore(randomHookScore);
      setRetentionScore(randomRetentionScore);

      setAnalysis(
        `Creator Brain reviewed your content idea: "${content}". Your concept has potential. Strengthen the opening hook, make the emotional payoff clearer, and give the viewer a reason to comment or share.`
      );

      setIsAnalyzing(false);
    }, 1500);
  }

  function analyzeAnalytics() {
    if (!analytics.trim()) {
      setAnalysis("Add some analytics first so Creator Brain can review performance data.");
      return;
    }
  
    setIsAnalyzing(true);
    setAnalysis("Analyzing your analytics snapshot...");
  
    setTimeout(() => {
      const randomContentScore = Math.floor(Math.random() * 25) + 70;
      const randomHookScore = Math.floor(Math.random() * 25) + 65;
      const randomRetentionScore = Math.floor(Math.random() * 25) + 70;
  
      setContentScore(randomContentScore);
      setHookScore(randomHookScore);
      setRetentionScore(randomRetentionScore);
  
      setAnalysis(
        `Creator Brain reviewed your analytics: "${analytics}". Your performance suggests you should double down on content with clear hooks, strong personality, and repeatable formats. Look for patterns in saves, comments, and watch time.`
      );
  
      setIsAnalyzing(false);
    }, 1500);
  }

  // =========================
// LOAD SAVED PROFILE
// Runs once when page loads
// =========================

useEffect(() => {
  const savedCreatorName = localStorage.getItem("creatorName");
  const savedPlatform = localStorage.getItem("mainPlatform");
  const savedNiche = localStorage.getItem("contentNiche");

  if (savedCreatorName) {
    setCreatorName(savedCreatorName);
  }

  if (savedPlatform) {
    setMainPlatform(savedPlatform);
  }

  if (savedNiche) {
    setContentNiche(savedNiche);
  }
}, []);


// =========================
// SAVE PROFILE CHANGES
// Runs whenever values change
// =========================

useEffect(() => {
  localStorage.setItem("creatorName", creatorName);

  localStorage.setItem("mainPlatform", mainPlatform);

  localStorage.setItem("contentNiche", contentNiche);

}, [creatorName, mainPlatform, contentNiche]);
  // =========================
  // PAGE UI
  // Everything inside return() is what appears on the page.
  // =========================

  return (
    <>
        
      <main className="min-h-screen bg-black text-white p-8">
      {/* =========================
          HEADER SECTION
      ========================= */}

      <div className="mb-10">
        <h1 className="text-5xl font-bold mb-2">Creator Brain</h1>

        <p className="text-zinc-400 text-lg">
          AI-powered creator strategy, analytics, and optimization.
        </p>
      </div>

      {/* =========================
          SCORE CARDS SECTION
      ========================= */}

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

      {/* =========================
          MAIN DASHBOARD GRID
      ========================= */}

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {/* =========================
            CREATOR PROFILE CARD
        ========================= */}

        <div className="bg-zinc-900 rounded-2xl p-6 border border-zinc-800">
          <h2 className="text-2xl font-semibold mb-4">Creator Profile</h2>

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
        </div>

        {/* =========================
            ANALYTICS SNAPSHOT CARD
        ========================= */}

        <div className="bg-zinc-900 rounded-2xl p-6 border border-zinc-800">
          <h2 className="text-2xl font-semibold mb-4">Analytics Snapshot</h2>

          <textarea
           className="w-full h-40 bg-zinc-800 p-3 rounded-xl"
           placeholder="Paste analytics notes, views, engagement, retention..."
           value={analytics}
           onChange={(e) => setAnalytics(e.target.value)}
           />

          <button
           onClick={analyzeAnalytics}
           className="mt-4 bg-white text-black px-5 py-3 rounded-xl font-semibold hover:bg-zinc-300 transition"
>
           {isAnalyzing ? "Analyzing..." : "Analyze Analytics"}
          </button>
        </div>

        {/* =========================
            CONTENT REVIEW CARD
        ========================= */}

        <div className="bg-zinc-900 rounded-2xl p-6 border border-zinc-800">
          <h2 className="text-2xl font-semibold mb-4">Content Review</h2>

          <textarea
            className="w-full h-40 bg-zinc-800 p-3 rounded-xl"
            placeholder="Paste caption, script, or content idea..."
            value={content}
            onChange={(e) => setContent(e.target.value)}
          />

          <button
            onClick={reviewContent}
            className="mt-4 bg-white text-black px-5 py-3 rounded-xl font-semibold hover:bg-zinc-300 transition"
          >
            {isAnalyzing ? "Analyzing..." : "Review Content"}
          </button>
        </div>

        {/* =========================
            AI ANALYSIS CARD
        ========================= */}

        <div className="bg-zinc-900 rounded-2xl p-6 border border-zinc-800">
          <h2 className="text-2xl font-semibold mb-4">AI Analysis</h2>

          <p className="text-zinc-300">{analysis}</p>
        </div>
      </div>
      </main>
  </>
  );
}