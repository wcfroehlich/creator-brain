"use client";

/* =========================
   IMPORTS
========================= */

import { useEffect, useState } from "react";

import DashboardCard from "@/components/DashboardCard";
import ProtectedRoute from "@/components/ProtectedRoute";
import { useAuth } from "@/context/AuthContext";

import {
  getConnectedPlatforms,
  createConnectedPlatform,
  deleteConnectedPlatform,
} from "@/lib/supabase/platforms";

/* =========================
   TYPES
========================= */

type ConnectedPlatform = {
  id: string;
  user_id: string;
  platform: string;
  platform_username: string | null;
  platform_user_id: string | null;
  profile_url: string | null;
  is_connected: boolean;
};

/* =========================
   PLATFORM OPTIONS
========================= */

const defaultPlatforms = [
  "TikTok",
  "YouTube",
  "Twitch",
  "Instagram",
  "X / Twitter",
  "Discord",
];

/* =========================
   PAGE COMPONENT
========================= */

export default function ConnectedPlatformsPage() {
  /* =========================
     AUTH
  ========================= */

  const { user } = useAuth();

  /* =========================
     STATE
  ========================= */

  const [platforms, setPlatforms] = useState<ConnectedPlatform[]>([]);

  const [selectedPlatform, setSelectedPlatform] = useState("TikTok");

  const [customPlatform, setCustomPlatform] = useState("");

  const [username, setUsername] = useState("");

  const [profileUrl, setProfileUrl] = useState("");

  const [isLoading, setIsLoading] = useState(false);

  const [statusMessage, setStatusMessage] = useState("");

  /* =========================
     LOAD CONNECTED PLATFORMS
  ========================= */

  useEffect(() => {
    async function loadPlatforms() {
      if (!user) return;

      const data = await getConnectedPlatforms(user.id);

      setPlatforms(data as ConnectedPlatform[]);
    }

    loadPlatforms();
  }, [user]);

  /* =========================
     HELPERS
  ========================= */

  function normalizePlatformName(name: string) {
    return name.trim().toLowerCase();
  }

  function isPlatformConnected(platformName: string) {
    return platforms.some(
      (item) =>
        normalizePlatformName(item.platform) ===
        normalizePlatformName(platformName)
    );
  }

  /* =========================
     PLATFORM ACTIONS
  ========================= */

  async function addPlatform(platformName?: string) {
    if (!user) return;

    const finalPlatform =
      platformName || customPlatform.trim() || selectedPlatform;

    if (!finalPlatform.trim()) {
      setStatusMessage("Platform name is required.");
      return;
    }

    const duplicateExists = isPlatformConnected(finalPlatform);

    if (duplicateExists) {
      setStatusMessage(`${finalPlatform} is already connected.`);
      return;
    }

    setIsLoading(true);

    const savedPlatform = await createConnectedPlatform({
      user_id: user.id,
      platform: finalPlatform,
      platform_username: username || null,
      platform_user_id: null,
      profile_url: profileUrl || null,
      is_connected: true,
    });

    if (savedPlatform) {
      setPlatforms((currentPlatforms) => [
        savedPlatform as ConnectedPlatform,
        ...currentPlatforms,
      ]);

      setStatusMessage(`${finalPlatform} connected successfully.`);

      setCustomPlatform("");
      setUsername("");
      setProfileUrl("");
    } else {
      setStatusMessage("Failed to connect platform.");
    }

    setIsLoading(false);
  }

  async function removePlatform(id: string) {
    const success = await deleteConnectedPlatform(id);

    if (success) {
      setPlatforms((currentPlatforms) =>
        currentPlatforms.filter((platform) => platform.id !== id)
      );

      setStatusMessage("Platform removed.");
    }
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
              Creator Platforms
            </p>

            <h1 className="text-5xl font-bold mb-3">
              Connected Platforms
            </h1>

            <p className="text-zinc-400 text-lg max-w-2xl">
              Track the creator platforms connected to this account.
              Later, these will power analytics, historical content
              review, posting patterns, and AI memory.
            </p>
          </div>

          {/* =========================
             STATUS MESSAGE
          ========================= */}

          {statusMessage && (
            <div className="bg-zinc-900 border border-zinc-800 rounded-xl p-4 text-zinc-300">
              {statusMessage}
            </div>
          )}

          {/* =========================
             AVAILABLE PLATFORMS
          ========================= */}

          <DashboardCard title="Available Platforms">
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              {defaultPlatforms.map((platform) => {
                const connected = isPlatformConnected(platform);

                return (
                  <div
                    key={platform}
                    className="bg-zinc-950 border border-zinc-800 rounded-xl p-4"
                  >
                    <div className="flex items-center justify-between gap-3">
                      <div>
                        <p className="font-semibold text-white">
                          {platform}
                        </p>

                        <p
                          className={`text-sm mt-1 ${
                            connected
                              ? "text-green-400"
                              : "text-zinc-500"
                          }`}
                        >
                          {connected
                            ? "Connected"
                            : "Not connected"}
                        </p>
                      </div>

                      <button
                        onClick={() => {
                            setSelectedPlatform(platform);
                          
                            document
                              .getElementById("platform-details")
                              ?.scrollIntoView({
                                behavior: "smooth",
                                block: "start",
                              });
                          }}

                        disabled={connected || isLoading}
                        className="text-xs px-3 py-2 rounded-lg bg-white text-black font-semibold hover:bg-zinc-300 disabled:opacity-30"
                      >
                        {connected ? "Added" : "Add"}
                      </button>
                    </div>
                  </div>
                );
              })}
            </div>
          </DashboardCard>

          {/* =========================
             PLATFORM DETAILS
          ========================= */}

          <div id="platform-details">
  <DashboardCard title="Platform Details">
            <div className="space-y-4">
              <select
                className="w-full bg-zinc-950 border border-zinc-800 p-4 rounded-xl text-zinc-100"
                value={selectedPlatform}
                onChange={(e) =>
                  setSelectedPlatform(e.target.value)
                }
              >
                {defaultPlatforms.map((platform) => (
                  <option key={platform} value={platform}>
                    {platform}
                  </option>
                ))}
              </select>

              <input
                className="w-full bg-zinc-950 border border-zinc-800 p-4 rounded-xl text-zinc-100"
                placeholder="Username or handle"
                value={username}
                onChange={(e) => setUsername(e.target.value)}
              />

              <input
                className="w-full bg-zinc-950 border border-zinc-800 p-4 rounded-xl text-zinc-100"
                placeholder="Profile URL"
                value={profileUrl}
                onChange={(e) => setProfileUrl(e.target.value)}
              />

              <button
                onClick={() => addPlatform()}
                disabled={isLoading}
                className="bg-white text-black px-5 py-3 rounded-xl font-semibold hover:bg-zinc-300 transition disabled:opacity-50"
              >
                {isLoading ? "Saving..." : "Save Platform"}
              </button>
            </div>
            </DashboardCard>
            </div>

          {/* =========================
             OTHER PLATFORM
          ========================= */}

          <DashboardCard title="Other Platform">
            <div className="space-y-4">
              <input
                className="w-full bg-zinc-950 border border-zinc-800 p-4 rounded-xl text-zinc-100"
                placeholder="Kick, Pinterest, Facebook, LinkedIn..."
                value={customPlatform}
                onChange={(e) =>
                  setCustomPlatform(e.target.value)
                }
              />

              <button
                onClick={() => addPlatform(customPlatform)}
                disabled={
                  isLoading || !customPlatform.trim()
                }
                className="bg-zinc-800 text-white px-5 py-3 rounded-xl font-semibold hover:bg-zinc-700 transition disabled:opacity-50"
              >
                Add Other Platform
              </button>
            </div>
          </DashboardCard>

          {/* =========================
             CONNECTED PLATFORM LIST
          ========================= */}

          <DashboardCard title="Currently Connected">
            {platforms.length === 0 ? (
              <p className="text-zinc-400">
                No platforms connected yet.
              </p>
            ) : (
              <div className="space-y-3">
                {platforms.map((platform) => (
                  <div
                    key={platform.id}
                    className="bg-zinc-950 border border-zinc-800 rounded-xl p-4 flex items-center justify-between gap-4"
                  >
                    <div>
                      <p className="font-semibold text-white">
                        {platform.platform}
                      </p>

                      <p className="text-sm text-zinc-500 mt-1">
                        {platform.platform_username ||
                          "No username saved"}
                      </p>

                      {platform.profile_url && (
                        <a
                          href={platform.profile_url}
                          target="_blank"
                          rel="noreferrer"
                          className="text-sm text-blue-400 hover:underline mt-1 inline-block"
                        >
                          Open profile
                        </a>
                      )}
                    </div>

                    <button
                      onClick={() =>
                        removePlatform(platform.id)
                      }
                      className="text-xs px-3 py-2 rounded-lg bg-red-950 text-red-300 hover:bg-red-900"
                    >
                      Remove
                    </button>
                  </div>
                ))}
              </div>
            )}
          </DashboardCard>
        </div>
      </main>
    </ProtectedRoute>
  );
}