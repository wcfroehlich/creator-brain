"use client";

import Link from "next/link";

export default function Navbar() {
  return (
    <nav className="flex items-center justify-between bg-zinc-950 border-b border-zinc-800 px-6 py-4">
      <div className="flex items-center gap-2">
        <Link href="/" className="text-white font-bold text-xl">
          Creator Brain
        </Link>
      </div>

      <div className="flex items-center gap-4 text-sm">
        <Link href="/" className="text-zinc-300 hover:text-white">
          Landing
        </Link>

        <Link href="/dashboard" className="text-zinc-300 hover:text-white">
          Dashboard
        </Link>

        <Link href="/content-review" className="text-zinc-300 hover:text-white">
          Content
        </Link>

        <Link href="/analytics" className="text-zinc-300 hover:text-white">
          Analytics
        </Link>

        <Link href="/content-board" className="text-zinc-300 hover:text-white">
          Content Board
        </Link>

        <Link href="/calendar" className="text-zinc-300 hover:text-white">
          Calendar
        </Link>

        <Link href="/creator-profile" className="text-zinc-300 hover:text-white">
          Profile
        </Link>

        <Link href="/creator-context" className="text-zinc-300 hover:text-white">
          Context
        </Link>

        <Link href="/settings" className="text-zinc-300 hover:text-white">
          Settings
        </Link>
      </div>
    </nav>
  );
}
