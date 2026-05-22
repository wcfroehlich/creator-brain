"use client";

import { useState } from "react";
import { supabase } from "@/lib/supabase/client";

export default function LoginPage() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState("");

  async function signUp() {
    setLoading(true);
    setMessage("");

    const { error } = await supabase.auth.signUp({
      email,
      password,
    });

    if (error) {
      setMessage(error.message);
    } else {
      setMessage("Signup successful. Check your email.");
    }

    setLoading(false);
  }

  async function signIn() {
    setLoading(true);
    setMessage("");

    const { error } = await supabase.auth.signInWithPassword({
      email,
      password,
    });

    if (error) {
      setMessage(error.message);
    } else {
      setMessage("Logged in successfully.");
    }

    setLoading(false);
  }

  return (
    <main className="min-h-screen bg-black text-white flex items-center justify-center px-6">
      <div className="w-full max-w-md bg-zinc-900 border border-zinc-800 rounded-3xl p-8">
        <p className="text-sm uppercase tracking-widest text-zinc-500 mb-2">
          Creator Brain
        </p>

        <h1 className="text-4xl font-bold mb-3">
          Login / Signup
        </h1>

        <p className="text-zinc-400 mb-8">
          Begin syncing your creator workspace across devices.
        </p>

        <div className="space-y-4">
          <input
            type="email"
            placeholder="Email"
            className="w-full bg-zinc-950 border border-zinc-800 p-4 rounded-xl text-zinc-100"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
          />

          <input
            type="password"
            placeholder="Password"
            className="w-full bg-zinc-950 border border-zinc-800 p-4 rounded-xl text-zinc-100"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
          />
        </div>

        <div className="flex gap-3 mt-6">
          <button
            onClick={signIn}
            disabled={loading}
            className="flex-1 bg-white text-black px-4 py-3 rounded-xl font-semibold hover:bg-zinc-300 transition disabled:opacity-50"
          >
            Login
          </button>

          <button
            onClick={signUp}
            disabled={loading}
            className="flex-1 bg-zinc-800 text-white px-4 py-3 rounded-xl font-semibold hover:bg-zinc-700 transition disabled:opacity-50"
          >
            Sign Up
          </button>
        </div>

        {message && (
          <div className="mt-6 bg-zinc-950 border border-zinc-800 rounded-xl p-4 text-sm text-zinc-300">
            {message}
          </div>
        )}
      </div>
    </main>
  );
}