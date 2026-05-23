export function isCreatorProfileComplete(profile: any) {
  return !!(
    profile &&
    profile.creator_name &&
    profile.platforms &&
    profile.niche
  );
}

export function isConnectedPlatformsComplete(platforms: any[]) {
  return platforms && platforms.length > 0;
}

export function isCreatorAssessmentComplete(assessment: any) {
  return !!(
    assessment &&
    assessment.experience_level &&
    assessment.primary_goal
  );
}

export function getOnboardingProgress({
  profile,
  platforms,
  assessment,
}: {
  profile: any;
  platforms: any[];
  assessment: any;
}) {
  let completedSteps = 0;

  if (isCreatorProfileComplete(profile)) {
    completedSteps += 1;
  }

  if (isConnectedPlatformsComplete(platforms)) {
    completedSteps += 1;
  }

  if (isCreatorAssessmentComplete(assessment)) {
    completedSteps += 1;
  }

  return {
    completedSteps,
    totalSteps: 3,
    percentage: Math.round((completedSteps / 3) * 100),
  };
}