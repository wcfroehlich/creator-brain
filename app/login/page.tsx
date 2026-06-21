"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { supabase } from "@/lib/supabase/client";
import { useAuth } from "@/context/AuthContext";

export default function LoginPage() {
  const router = useRouter();
  const { user, loading: authLoading } = useAuth();

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState("");
  const [messageType, setMessageType] = useState<"success" | "error">(
    "success"
  );

  useEffect(() => {
    if (!authLoading && user) {
      router.push("/dashboard");
    }
  }, [authLoading, user, router]);

  async function signUp() {
    setLoading(true);
    setMessage("");

    const { error } = await supabase.auth.signUp({
      email,
      password,
    });

    if (error) {
      setMessageType("error");
      setMessage(error.message);
    } else {
      setMessageType("success");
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
      setMessageType("error");
      setMessage(error.message);
    } else {
      setMessageType("success");
      setMessage("Logged in successfully. Redirecting...");
      router.push("/dashboard");
    }

    setLoading(false);
  }

  async function handleLoginSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    await signIn();
  }

  async function sendPasswordReset() {
    setLoading(true);
    setMessage("");

    if (!email) {
      setMessageType("error");
      setMessage("Enter your email address first, then try password recovery.");
      setLoading(false);
      return;
    }

    const { error } = await supabase.auth.resetPasswordForEmail(email, {
      redirectTo: `${window.location.origin}/login`,
    });

    if (error) {
      setMessageType("error");
      setMessage(error.message);
    } else {
      setMessageType("success");
      setMessage(
        "Password recovery email sent. Check your inbox for the reset link."
      );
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

        <form onSubmit={handleLoginSubmit}>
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

          <button
            type="button"
            onClick={sendPasswordReset}
            disabled={loading}
            className="mt-3 text-sm text-zinc-400 hover:text-white underline underline-offset-4 disabled:opacity-50"
          >
            Forgot password?
          </button>

          <div className="flex gap-3 mt-6">
            <button
              type="submit"
              disabled={loading}
              className="flex-1 bg-white text-black px-4 py-3 rounded-xl font-semibold hover:bg-zinc-300 transition disabled:opacity-50"
            >
              Login
            </button>

            <button
              type="button"
              onClick={signUp}
              disabled={loading}
              className="flex-1 bg-zinc-800 text-white px-4 py-3 rounded-xl font-semibold hover:bg-zinc-700 transition disabled:opacity-50"
            >
              Sign Up
            </button>
          </div>
        </form>

        {message && (
          <div
            className={`mt-6 rounded-xl p-4 text-sm ${
              messageType === "success"
                ? "bg-green-950 border border-green-900 text-green-100"
                : "bg-red-950 border border-red-900 text-red-100"
            }`}
          >
            {message}
          </div>
        )}
      </div>
    </main>
  );
}
