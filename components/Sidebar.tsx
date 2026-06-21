"use client";

/* =========================
   IMPORTS
========================= */

import Link from "next/link";

import { supabase } from "@/lib/supabase/client";

import { useAuth } from "@/context/AuthContext";

/* =========================
   SIDEBAR COMPONENT
========================= */

export default function Sidebar() {
  /* =========================
     AUTH
  ========================= */

  const { user } = useAuth();

  /* =========================
     LOGOUT
  ========================= */

  async function handleLogout() {
    await supabase.auth.signOut();

    window.location.href = "/login";
  }

  /* =========================
     RENDER
  ========================= */

  return (
    <aside className="w-48 min-h-screen bg-zinc-900 border-r border-zinc-800 p-4 hidden md:block">
      {/* =========================
         SIDEBAR HEADER
      ========================= */}

      <div className="mb-6">
        <p className="text-xs uppercase tracking-widest text-zinc-500">
          Workspace
        </p>
      </div>

      {/* =========================
         MAIN WORKSPACE NAVIGATION
      ========================= */}

      <div className="space-y-2">
        <Link
          href="/content-board"
          className="block rounded-xl px-3 py-2 text-zinc-300 hover:bg-zinc-900 hover:text-white"
        >
          Content Board
        </Link>

        <Link
          href="/calendar"
          className="block rounded-xl px-3 py-2 text-zinc-300 hover:bg-zinc-900 hover:text-white"
        >
          Calendar
        </Link>

        <Link
          href="/connected-platforms"
          className="block rounded-xl px-3 py-2 text-zinc-300 hover:bg-zinc-900 hover:text-white"
        >
          Connected Platforms
        </Link>

        <Link
          href="/trends"
          className="block rounded-xl px-3 py-2 text-zinc-300 hover:bg-zinc-900 hover:text-white"
        >
          Trends
        </Link>

        <Link
  href="/creator-assessment"
  className="block rounded-xl px-3 py-2 text-zinc-300 hover:bg-zinc-900 hover:text-white"
>
  Creator Assessment
</Link>

<Link
  href="/creator-coach"
  className="block rounded-xl px-3 py-2 text-zinc-300 hover:bg-zinc-900 hover:text-white"
>
  Creator Coach
</Link>

<Link href="/settings/connections">
  Connections
</Link>

        <Link
          href="/notifications"
          className="block rounded-xl px-3 py-2 text-zinc-300 hover:bg-zinc-900 hover:text-white"
        >
          Notifications
        </Link>
      </div>

      {/* =========================
         CREATOR TOOLS NAVIGATION
      ========================= */}

      <div className="space-y-2 mt-6">
        <Link
          href="/content-review"
          className="block rounded-xl px-3 py-2 text-zinc-300 hover:bg-zinc-900 hover:text-white"
        >
          Content Review
        </Link>

        <Link
          href="/analytics"
          className="block rounded-xl px-3 py-2 text-zinc-300 hover:bg-zinc-900 hover:text-white"
        >
          Analytics
        </Link>

        <Link
          href="/creator-profile"
          className="block rounded-xl px-3 py-2 text-zinc-300 hover:bg-zinc-900 hover:text-white"
        >
          Creator Profile
        </Link>

        <Link
          href="/creator-context"
          className="block rounded-xl px-3 py-2 text-zinc-300 hover:bg-zinc-900 hover:text-white"
        >
          Creator Context
        </Link>

        <Link
          href="/settings"
          className="block rounded-xl px-3 py-2 text-zinc-300 hover:bg-zinc-900 hover:text-white"
        >
          Settings
        </Link>
      </div>

      {/* =========================
         FUTURE TOOLS
      ========================= */}

      <div className="mt-8">
        <p className="text-xs uppercase tracking-widest text-zinc-500 mb-2">
          Future Tools
        </p>

        <div className="space-y-2">
          <p className="rounded-xl px-3 py-2 text-zinc-600">
            Idea Vault
          </p>

          <p className="rounded-xl px-3 py-2 text-zinc-600">
            Content Calendar
          </p>

          <p className="rounded-xl px-3 py-2 text-zinc-600">
            Comment Inbox
          </p>

          <p className="rounded-xl px-3 py-2 text-zinc-600">
            Creator Coach
          </p>
        </div>
      </div>

      {/* =========================
         LOGOUT BUTTON
      ========================= */}

      <button
        onClick={handleLogout}
        className="mt-8 w-full rounded-xl px-3 py-2 bg-zinc-800 text-zinc-300 hover:bg-zinc-700 hover:text-white text-left"
      >
        Logout
      </button>
    </aside>
  );
}
