"use client";

/* =========================
   IMPORTS
========================= */

import { useEffect, useState } from "react";

import DashboardCard from "@/components/DashboardCard";
import ProtectedRoute from "@/components/ProtectedRoute";

import { useAuth } from "@/context/AuthContext";

import {
  getCreatorProfile,
  upsertCreatorProfile,
} from "@/lib/supabase/profile";

/* =========================
   PAGE COMPONENT
========================= */

export default function CreatorProfilePage() {
  /* =========================
     AUTH
  ========================= */

  const { user } = useAuth();

  /* =========================
     STATE
  ========================= */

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

  const [isSaving, setIsSaving] = useState(false);
  const [saveMessage, setSaveMessage] = useState("");

  /* =========================
     CLOUD PROFILE LOADING
  ========================= */

  useEffect(() => {
    async function loadProfile() {
      if (!user) return;

      const profile = await getCreatorProfile(user.id);

      if (!profile) return;

      setCreatorName(profile.creator_name || "");
      setPlatforms(profile.platforms || "");
      setContentNiche(profile.niche || "");
      setBrandVoice(profile.creator_voice || "");
      setTargetAudience(profile.target_audience || "");
      setBrandColors(profile.brand_colors || "");
      setAssetLink(profile.asset_link || "");
      setCanvaLink(profile.canva_link || "");
      setContentPillars(profile.content_pillars || "");
      setCreatorGoals(profile.goals || "");
      setNotes(profile.notes || "");
    }

    loadProfile();
  }, [user]);

  /* =========================
     PROFILE ACTIONS
  ========================= */

  async function saveProfile() {
    if (!user) return;

    setIsSaving(true);
    setSaveMessage("");

    const savedProfile = await upsertCreatorProfile({
      user_id: user.id,
      creator_name: creatorName,
      platforms,
      niche: contentNiche,
      creator_voice: brandVoice,
      target_audience: targetAudience,
      brand_colors: brandColors,
      asset_link: assetLink,
      canva_link: canvaLink,
      content_pillars: contentPillars,
      goals: creatorGoals,
      notes,
    });

    setIsSaving(false);

    if (!savedProfile) {
      setSaveMessage("Something went wrong. Profile was not saved.");
      return;
    }

    setSaveMessage("Profile saved.");
  }

  /* =========================
     RENDER
  ========================= */

  return (
    <ProtectedRoute>
      <main className="min-h-screen bg-black text-white">
        <div className="max-w-5xl mx-auto space-y-6">
          {/* =========================
             PAGE HEADER
          ========================= */}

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

          {/* =========================
             CORE CREATOR DETAILS
          ========================= */}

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

          {/* =========================
             BRAND IDENTITY
          ========================= */}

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
                placeholder="Target Audience"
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

          {/* =========================
             ASSETS AND LINKS
          ========================= */}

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

          {/* =========================
             CONTENT STRATEGY
          ========================= */}

          <DashboardCard title="Content Strategy">
            <div className="space-y-4">
              <textarea
                className="w-full h-32 bg-zinc-950 border border-zinc-800 p-4 rounded-xl text-zinc-100"
                placeholder="Content Pillars"
                value={contentPillars}
                onChange={(e) => setContentPillars(e.target.value)}
              />

              <textarea
                className="w-full h-32 bg-zinc-950 border border-zinc-800 p-4 rounded-xl text-zinc-100"
                placeholder="Creator Goals"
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

          {/* =========================
             SAVE PROFILE
          ========================= */}

          <DashboardCard title="Save Creator Profile">
            <button
              onClick={saveProfile}
              disabled={isSaving}
              className="bg-white text-black px-5 py-3 rounded-xl font-semibold hover:bg-zinc-300 transition disabled:opacity-50"
            >
              {isSaving ? "Saving..." : "Save Profile"}
            </button>

            {saveMessage && (
              <p className="text-sm text-zinc-400 mt-3">{saveMessage}</p>
            )}
          </DashboardCard>

          {/* =========================
             CONTEXT SUMMARY
          ========================= */}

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