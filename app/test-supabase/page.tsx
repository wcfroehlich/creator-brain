"use client";

import { useEffect, useState } from "react";
import { supabase } from "@/lib/supabase/client";

export default function TestSupabasePage() {
  const [message, setMessage] = useState("Testing Supabase...");

  useEffect(() => {
    async function testConnection() {
      const { data, error } = await supabase.auth.getSession();

      if (error) {
        setMessage(`Supabase error: ${error.message}`);
        return;
      }

      setMessage(
        `Supabase connected. Session exists: ${data.session ? "yes" : "no"}`
      );
    }

    testConnection();
  }, []);

  return (
    <main className="min-h-screen bg-black text-white flex items-center justify-center">
      <div className="bg-zinc-900 border border-zinc-800 rounded-2xl p-8">
        <h1 className="text-3xl font-bold mb-4">Supabase Test</h1>
        <p className="text-zinc-300">{message}</p>
      </div>
    </main>
  );
}