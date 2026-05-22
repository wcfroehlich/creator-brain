"use client";

import { useEffect, useState } from "react";

import DashboardCard from "@/components/DashboardCard";
import ProtectedRoute from "@/components/ProtectedRoute";
export default function CreatorProfilePage() {
  const [creatorName, setCreatorName] = useState("");
  const [platforms, setPlatforms] = useState("");
  const [contentNiche, setContentNiche] = useState("");
  const [brandVoice, setBrandVoice] = useState("");
  const [targetAudience, setTargetAudience] = useState("");
  const [brandColors, setBrandColors] = useState("");
  const [assetLink, setAssetLink] = useState("");
  const [canvaLink, setCanvaLink] = useState("");
  const [contentPillars, setContentPillars] = useState("");
  const [creatorGoals, setCreatorGoals] = useState("");
  const [notes, setNotes] = useState("");

  const [hasLoadedSavedData, setHasLoadedSavedData] = useState(false);

  useEffect(() => {
    const savedCreatorName = localStorage.getItem("creatorName");
    const savedPlatforms =
      localStorage.getItem("platforms") ||
      localStorage.getItem("mainPlatform");
    const savedNiche = localStorage.getItem("contentNiche");
    const savedBrandVoice = localStorage.getItem("brandVoice");
    const savedTargetAudience = localStorage.getItem("targetAudience");
    const savedBrandColors = localStorage.getItem("brandColors");
    const savedAssetLink = localStorage.getItem("assetLink");
    const savedCanvaLink = localStorage.getItem("canvaLink");
    const savedContentPillars = localStorage.getItem("contentPillars");
    const savedCreatorGoals = localStorage.getItem("creatorGoals");
    const savedNotes = localStorage.getItem("creatorNotes");

    if (savedCreatorName) setCreatorName(savedCreatorName);
    if (savedPlatforms) setPlatforms(savedPlatforms);
    if (savedNiche) setContentNiche(savedNiche);
    if (savedBrandVoice) setBrandVoice(savedBrandVoice);
    if (savedTargetAudience) setTargetAudience(savedTargetAudience);
    if (savedBrandColors) setBrandColors(savedBrandColors);
    if (savedAssetLink) setAssetLink(savedAssetLink);
    if (savedCanvaLink) setCanvaLink(savedCanvaLink);
    if (savedContentPillars) setContentPillars(savedContentPillars);
    if (savedCreatorGoals) setCreatorGoals(savedCreatorGoals);
    if (savedNotes) setNotes(savedNotes);

    setHasLoadedSavedData(true);
  }, []);

  useEffect(() => {
    if (!hasLoadedSavedData) return;

    localStorage.setItem("creatorName", creatorName);
    localStorage.setItem("platforms", platforms);
    localStorage.setItem("contentNiche", contentNiche);
    localStorage.setItem("brandVoice", brandVoice);
    localStorage.setItem("targetAudience", targetAudience);
    localStorage.setItem("brandColors", brandColors);
    localStorage.setItem("assetLink", assetLink);
    localStorage.setItem("canvaLink", canvaLink);
    localStorage.setItem("contentPillars", contentPillars);
    localStorage.setItem("creatorGoals", creatorGoals);
    localStorage.setItem("creatorNotes", notes);
  }, [
    creatorName,
    platforms,
    contentNiche,
    brandVoice,
    targetAudience,
    brandColors,
    assetLink,
    canvaLink,
    contentPillars,
    creatorGoals,
    notes,
    hasLoadedSavedData,
  ]);

  return (
    <ProtectedRoute>
    <main className="min-h-screen bg-black text-white">
      <div className="max-w-5xl mx-auto space-y-6">
        <div className="mb-8">
          <p className="text-sm uppercase tracking-widest text-zinc-500 mb-2">
            Creator Profile
          </p>

          <h1 className="text-5xl font-bold mb-3">Creator Identity</h1>

          <p className="text-zinc-400 text-lg max-w-2xl">
            Build the brand profile Creator Brain will eventually use to
            personalize strategy, analytics, hooks, and creator coaching.
          </p>
        </div>

        <DashboardCard title="Core Creator Details">
          <div className="space-y-4">
            <input
              className="w-full bg-zinc-950 border border-zinc-800 p-4 rounded-xl text-zinc-100"
              placeholder="Creator Name"
              value={creatorName}
              onChange={(e) => setCreatorName(e.target.value)}
            />

            <input
              className="w-full bg-zinc-950 border border-zinc-800 p-4 rounded-xl text-zinc-100"
              placeholder="Platforms: TikTok, YouTube, Twitch, Instagram..."
              value={platforms}
              onChange={(e) => setPlatforms(e.target.value)}
            />

            <input
              className="w-full bg-zinc-950 border border-zinc-800 p-4 rounded-xl text-zinc-100"
              placeholder="Content Niche"
              value={contentNiche}
              onChange={(e) => setContentNiche(e.target.value)}
            />
          </div>
        </DashboardCard>

        <DashboardCard title="Brand Identity">
          <div className="space-y-4">
            <textarea
              className="w-full h-32 bg-zinc-950 border border-zinc-800 p-4 rounded-xl text-zinc-100"
              placeholder="Brand Voice: funny, direct, luxury, chaotic but helpful, dramatic, educational..."
              value={brandVoice}
              onChange={(e) => setBrandVoice(e.target.value)}
            />

            <textarea
              className="w-full h-32 bg-zinc-950 border border-zinc-800 p-4 rounded-xl text-zinc-100"
              placeholder="Target Audience: who they are, what they care about, what they struggle with..."
              value={targetAudience}
              onChange={(e) => setTargetAudience(e.target.value)}
            />

            <input
              className="w-full bg-zinc-950 border border-zinc-800 p-4 rounded-xl text-zinc-100"
              placeholder="Brand Colors / Palette"
              value={brandColors}
              onChange={(e) => setBrandColors(e.target.value)}
            />
          </div>
        </DashboardCard>

        <DashboardCard title="Assets & Links">
          <div className="space-y-4">
            <input
              className="w-full bg-zinc-950 border border-zinc-800 p-4 rounded-xl text-zinc-100"
              placeholder="Logo / Brand Assets Link"
              value={assetLink}
              onChange={(e) => setAssetLink(e.target.value)}
            />

            <input
              className="w-full bg-zinc-950 border border-zinc-800 p-4 rounded-xl text-zinc-100"
              placeholder="Canva Brand Kit / Design Folder Link"
              value={canvaLink}
              onChange={(e) => setCanvaLink(e.target.value)}
            />
          </div>
        </DashboardCard>

        <DashboardCard title="Content Strategy">
          <div className="space-y-4">
            <textarea
              className="w-full h-32 bg-zinc-950 border border-zinc-800 p-4 rounded-xl text-zinc-100"
              placeholder="Content Pillars: education, storytime, reviews, behind-the-scenes, tutorials..."
              value={contentPillars}
              onChange={(e) => setContentPillars(e.target.value)}
            />

            <textarea
              className="w-full h-32 bg-zinc-950 border border-zinc-800 p-4 rounded-xl text-zinc-100"
              placeholder="Creator Goals: grow followers, increase watch time, build trust, sell products, get sponsorships..."
              value={creatorGoals}
              onChange={(e) => setCreatorGoals(e.target.value)}
            />

            <textarea
              className="w-full h-32 bg-zinc-950 border border-zinc-800 p-4 rounded-xl text-zinc-100"
              placeholder="Notes"
              value={notes}
              onChange={(e) => setNotes(e.target.value)}
            />
          </div>
        </DashboardCard>

        <DashboardCard title="Creator Brain Context Summary">
          <div className="space-y-2 text-zinc-300">
            <p>
              <span className="text-zinc-500">Creator:</span>{" "}
              {creatorName || "Not set yet"}
            </p>
            <p>
              <span className="text-zinc-500">Platforms:</span>{" "}
              {platforms || "Not set yet"}
            </p>
            <p>
              <span className="text-zinc-500">Niche:</span>{" "}
              {contentNiche || "Not set yet"}
            </p>
            <p>
              <span className="text-zinc-500">Brand Voice:</span>{" "}
              {brandVoice || "Not set yet"}
            </p>
            <p>
              <span className="text-zinc-500">Audience:</span>{" "}
              {targetAudience || "Not set yet"}
            </p>
            <p>
              <span className="text-zinc-500">Colors:</span>{" "}
              {brandColors || "Not set yet"}
            </p>
            <p>
              <span className="text-zinc-500">Content Pillars:</span>{" "}
              {contentPillars || "Not set yet"}
            </p>
            <p>
              <span className="text-zinc-500">Goals:</span>{" "}
              {creatorGoals || "Not set yet"}
            </p>
          </div>
        </DashboardCard>
      </div>
    </main>
    </ProtectedRoute>
  );
}