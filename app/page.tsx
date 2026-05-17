"use client";

import { useState } from "react";

export default function Home() {
  const [content, setContent] = useState("");

const [analysis, setAnalysis] = useState(
  "Paste a caption, script, or content idea, then click Review Content."
);
  const [isAnalyzing, setIsAnalyzing] = useState(false);

  function reviewContent() {
    if (!content.trim()) {
      setAnalysis("Add some content first so Creator Brain has something to review.");
      return;
    }
  
    setIsAnalyzing(true);
    setAnalysis("Analyzing your content...");
  
    setTimeout(() => {
      setAnalysis(
        `Creator Brain reviewed your content idea: "${content}". Your concept has potential. Strengthen the opening hook, make the emotional payoff clearer, and give the viewer a reason to comment or share.`
      );
  
      setIsAnalyzing(false);
    }, 1500);
  }

  return (
    <main className="min-h-screen bg-black text-white p-8">

      {/* Header */}
      <div className="mb-10">
        <h1 className="text-5xl font-bold mb-2">
          Creator Brain
        </h1>

        <p className="text-zinc-400 text-lg">
          AI-powered creator strategy, analytics, and optimization.
        </p>
      </div>

{/* Score Cards */}
<div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-6">
        <div className="bg-zinc-900 rounded-2xl p-6 border border-zinc-800">
          <h2 className="text-xl font-semibold mb-2">Content Score</h2>
          <p className="text-5xl font-bold text-green-400">82</p>
          <p className="text-zinc-400 mt-2">
            Strong emotional engagement and personality.
          </p>
        </div>

        <div className="bg-zinc-900 rounded-2xl p-6 border border-zinc-800">
          <h2 className="text-xl font-semibold mb-2">Hook Strength</h2>
          <p className="text-5xl font-bold text-yellow-400">74</p>
          <p className="text-zinc-400 mt-2">
            Your opening could become more curiosity-driven.
          </p>
        </div>

        <div className="bg-zinc-900 rounded-2xl p-6 border border-zinc-800">
          <h2 className="text-xl font-semibold mb-2">Retention Potential</h2>
          <p className="text-5xl font-bold text-blue-400">88</p>
          <p className="text-zinc-400 mt-2">
            Conversational pacing increases watch time potential.
          </p>
        </div>
      </div>
      
      {/* Dashboard Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">

        {/* Creator Profile */}
        <div className="bg-zinc-900 rounded-2xl p-6 border border-zinc-800">
          <h2 className="text-2xl font-semibold mb-4">
            Creator Profile
          </h2>

          <div className="space-y-3">
            <input
              className="w-full bg-zinc-800 p-3 rounded-xl"
              placeholder="Creator Name"
            />

            <input
              className="w-full bg-zinc-800 p-3 rounded-xl"
              placeholder="Main Platform"
            />

            <input
              className="w-full bg-zinc-800 p-3 rounded-xl"
              placeholder="Content Niche"
            />
          </div>
        </div>

        {/* Analytics Input */}
        <div className="bg-zinc-900 rounded-2xl p-6 border border-zinc-800">
          <h2 className="text-2xl font-semibold mb-4">
            Analytics Snapshot
          </h2>

          <textarea
            className="w-full h-40 bg-zinc-800 p-3 rounded-xl"
            placeholder="Paste analytics notes, views, engagement, retention..."
          />

          <button className="mt-4 bg-white text-black px-5 py-3 rounded-xl font-semibold hover:bg-zinc-300 transition">
            Analyze Analytics
          </button>
        </div>

        {/* Content Input */}
        <div className="bg-zinc-900 rounded-2xl p-6 border border-zinc-800">
          <h2 className="text-2xl font-semibold mb-4">
            Content Review
          </h2>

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

        {/* AI Analysis */}
        <div className="bg-zinc-900 rounded-2xl p-6 border border-zinc-800">
          <h2 className="text-2xl font-semibold mb-4">
            AI Analysis
          </h2>

          <p className="text-zinc-300">
            {analysis}
          </p>
        </div>

      </div>

    </main>
  );
}