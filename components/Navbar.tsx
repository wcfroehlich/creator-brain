"use client";

import Link from "next/link";

export default function Navbar() {
  return (
    <nav className="flex gap-4 p-4 bg-zinc-900 border-b border-zinc-800">
      <Link href="/" className="text-zinc-300 hover:text-white">
        Dashboard
      </Link>

      <Link
        href="/content-review"
        className="text-zinc-300 hover:text-white"
      >
        Content Review
      </Link>

      <Link
        href="/analytics"
        className="text-zinc-300 hover:text-white"
      >
        Analytics
      </Link>

      <Link
        href="/creator-profile"
        className="text-zinc-300 hover:text-white"
      >
        Creator Profile
      </Link>

      <Link
        href="/settings"
        className="text-zinc-300 hover:text-white"
      >
        Settings
      </Link>
    </nav>
  );
}