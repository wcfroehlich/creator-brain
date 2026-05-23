"use client";

/* =========================
   IMPORTS
========================= */

import { useEffect, useState } from "react";

import { useRouter, usePathname } from "next/navigation";

import { useAuth } from "@/context/AuthContext";

import { getCreatorProfile } from "@/lib/supabase/profile";

import { getConnectedPlatforms } from "@/lib/supabase/platforms";

import { getCreatorAssessment } from "@/lib/supabase/assessments";

import {
  isCreatorProfileComplete,
  isConnectedPlatformsComplete,
  isCreatorAssessmentComplete,
} from "@/lib/onboarding";

/* =========================
   ONBOARDING GATE
========================= */

export default function OnboardingGate({
  children,
}: {
  children: React.ReactNode;
}) {
  /* =========================
     ROUTER
  ========================= */

  const router = useRouter();

  const pathname = usePathname();

  /* =========================
     AUTH
  ========================= */

  const { user } = useAuth();

  /* =========================
     STATE
  ========================= */

  const [isChecking, setIsChecking] = useState(true);

  /* =========================
     CHECK ONBOARDING
  ========================= */

  useEffect(() => {
    async function checkOnboarding() {
      if (!user) return;

      const profile = await getCreatorProfile(user.id);

      const platforms = await getConnectedPlatforms(user.id);

      const assessment = await getCreatorAssessment(user.id);

      const profileComplete =
        isCreatorProfileComplete(profile);

      const platformsComplete =
        isConnectedPlatformsComplete(platforms || []);

      const assessmentComplete =
        isCreatorAssessmentComplete(assessment);

      /* =========================
         REDIRECT ORDER
      ========================= */

      if (
        !profileComplete &&
        pathname !== "/creator-profile"
      ) {
        router.push("/creator-profile");
        return;
      }

      if (
        !platformsComplete &&
        pathname !== "/connected-platforms"
      ) {
        router.push("/connected-platforms");
        return;
      }

      if (
        !assessmentComplete &&
        pathname !== "/creator-assessment"
      ) {
        router.push("/creator-assessment");
        return;
      }

      setIsChecking(false);
    }

    checkOnboarding();
  }, [user, pathname, router]);

  /* =========================
     LOADING
  ========================= */

  if (isChecking) {
    return (
      <div className="min-h-screen bg-black text-white flex items-center justify-center">
        <p className="text-zinc-400">
          Preparing Creator Brain...
        </p>
      </div>
    );
  }

  /* =========================
     RENDER
  ========================= */

  return <>{children}</>;
}