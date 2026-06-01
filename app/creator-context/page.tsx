"use client";

import { useEffect, useState } from "react";

import CreatorContextIntake from "@/components/creator-context/CreatorContextIntake";
import ProtectedRoute from "@/components/ProtectedRoute";
import { useAuth } from "@/context/AuthContext";
import {
  CreatorContext,
  getCreatorContext,
  upsertCreatorContext,
} from "@/lib/supabase/creator-context";

export default function CreatorContextPage() {
  const { user } = useAuth();

  const [creatorContext, setCreatorContext] =
    useState<CreatorContext | null>(null);
  const [isSaving, setIsSaving] = useState(false);
  const [statusMessage, setStatusMessage] = useState("");

  useEffect(() => {
    async function loadCreatorContext() {
      if (!user) return;

      const context = await getCreatorContext(user.id);

      setCreatorContext(context as CreatorContext | null);
    }

    loadCreatorContext();
  }, [user]);

  async function saveCreatorContext(
    context: Omit<CreatorContext, "user_id">
  ) {
    if (!user) return;

    setIsSaving(true);
    setStatusMessage("");

    const savedContext = await upsertCreatorContext({
      ...context,
      user_id: user.id,
    });

    setIsSaving(false);

    if (!savedContext) {
      setStatusMessage("Creator context was not saved.");
      return;
    }

    setCreatorContext(savedContext as CreatorContext);
    setStatusMessage("Creator context saved.");
  }

  return (
    <ProtectedRoute>
      <main className="min-h-screen bg-black text-white">
        <div className="max-w-5xl mx-auto space-y-6">
          <div className="mb-8">
            <p className="text-sm uppercase tracking-widest text-zinc-500 mb-2">
              Creator Context
            </p>

            <h1 className="text-5xl font-bold mb-3">
              Reality-Aware Assistant Setup
            </h1>

            <p className="text-zinc-400 text-lg max-w-3xl">
              Give Creator Brain the operating context it needs to balance your
              ambition with your real capacity, constraints, and definition of
              success.
            </p>
          </div>

          {statusMessage && (
            <div className="bg-zinc-900 border border-zinc-800 rounded-xl p-4 text-zinc-300">
              {statusMessage}
            </div>
          )}

          <CreatorContextIntake
            initialContext={creatorContext}
            onSave={saveCreatorContext}
            isSaving={isSaving}
          />
        </div>
      </main>
    </ProtectedRoute>
  );
}
