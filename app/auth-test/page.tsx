"use client";

import { useAuth } from "@/context/AuthContext";

export default function AuthTestPage() {
  const { user, loading } = useAuth();

  if (loading) {
    return <p className="text-white">Loading auth...</p>;
  }

  return (
    <main className="min-h-screen bg-black text-white p-8">
      <h1 className="text-4xl font-bold mb-4">Auth Test</h1>

      {user ? (
        <p className="text-green-400">Logged in as: {user.email}</p>
      ) : (
        <p className="text-red-400">Not logged in.</p>
      )}
    </main>
  );
}