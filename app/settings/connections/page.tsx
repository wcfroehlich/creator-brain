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
    connectPlatform,
    disconnectPlatform,
  } from "@/lib/supabase/platforms";

/* =========================
   TYPES
========================= */

type ConnectedPlatform = {
  id: string;

  platform_name: string;

  platform_username: string | null;

  platform_status: string;
};

/* =========================
   PAGE
========================= */

export default function ConnectionsPage() {
  const { user } = useAuth();

  const [platforms, setPlatforms] =
    useState<ConnectedPlatform[]>([]);

  const [loading, setLoading] =
    useState(true);

  /* =========================
     LOAD PLATFORMS
  ========================= */

  useEffect(() => {
    async function loadPlatforms() {
      if (!user) return;

      const data =
        await getConnectedPlatforms(user.id);

      setPlatforms(data || []);

      setLoading(false);
    }

    loadPlatforms();
  }, [user]);

  /* =========================
     AVAILABLE PLATFORMS
  ========================= */

  const availablePlatforms = [
    "YouTube",
    "Twitch",
    "TikTok",
    "Instagram",
    "X / Twitter",
    "Discord",
    "Google Calendar",
    "Notion",
  ];

  /* =========================
     HELPERS
  ========================= */

  async function handleConnect(platformName: string) {
    if (!user) return;
  
    const result = await connectPlatform({
      user_id: user.id,
      platform_name: platformName,
    });
  
    if (!result) return;
  
    setPlatforms((current) => [...current, result]);
  }
  
  async function handleDisconnect(platformName: string) {
    const platform = platforms.find(
      (item) => item.platform_name === platformName
    );
  
    if (!platform) return;
  
    const success = await disconnectPlatform(platform.id);
  
    if (!success) return;
  
    setPlatforms((current) =>
      current.filter((item) => item.id !== platform.id)
    );
  }

  function isConnected(
    platformName: string
  ) {
    return platforms.some(
      (platform) =>
        platform.platform_name ===
        platformName
    );
  }

  /* =========================
     RENDER
  ========================= */

  if (loading) {
    return (
      <ProtectedRoute>
        <main className="min-h-screen bg-black text-white flex items-center justify-center">
          <p className="text-zinc-400">
            Loading connections...
          </p>
        </main>
      </ProtectedRoute>
    );
  }

  return (
    <ProtectedRoute>
      <main className="min-h-screen bg-black text-white">

        <div className="max-w-6xl mx-auto space-y-6">

          {/* =========================
             HEADER
          ========================= */}

          <div className="mb-8">

            <p className="text-sm uppercase tracking-widest text-zinc-500 mb-2">
              Settings
            </p>

            <h1 className="text-5xl font-bold mb-3">
              Platform Connections
            </h1>

            <p className="text-zinc-400 text-lg max-w-3xl">
              Connect creator platforms to unlock
              analytics, AI guidance, automation,
              scheduling, and platform intelligence.
            </p>

          </div>

          {/* =========================
             PLATFORM GRID
          ========================= */}

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">

            {availablePlatforms.map(
              (platformName) => {

                const connected =
                  isConnected(platformName);

                return (
                  <DashboardCard
                    key={platformName}
                    title={platformName}
                  >

                    <div className="space-y-4">

                    <div className="space-y-2">

<div>

  <p className="text-sm text-zinc-500 mb-1">
    Status
  </p>

  <p
    className={`font-semibold ${
      connected
        ? "text-green-400"
        : "text-zinc-400"
    }`}
  >
    {connected
      ? "Connected"
      : "Not Connected"}
  </p>

</div>

{connected && (

  <div className="space-y-1 text-sm">

    <p className="text-zinc-400">

      Username:
      {" "}
      <span className="text-white">
        @creator
      </span>

    </p>

    <p className="text-zinc-400">

      Sync Status:
      {" "}
      <span className="text-green-400">
        Ready
      </span>

    </p>

    <p className="text-zinc-500">

      Analytics sync infrastructure prepared.

    </p>

  </div>

)}

</div>

                      <button
  onClick={() =>
    connected
      ? handleDisconnect(platformName)
      : handleConnect(platformName)
  }
  className={`px-5 py-3 rounded-xl font-semibold transition ${
    connected
      ? "bg-red-900 text-red-100 hover:bg-red-800"
      : "bg-white text-black hover:bg-zinc-300"
  }`}
>
  {connected ? "Disconnect" : "Connect"}
</button>

                    </div>

                  </DashboardCard>
                );
              }
            )}

          </div>

        </div>

      </main>
    </ProtectedRoute>
  );
}