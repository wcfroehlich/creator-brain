import type { DailyCheckInCapacity } from "@/lib/supabase/daily-checkins";
import type { TrendSignal } from "@/lib/supabase/trend-signals";

export type TrendRecommendation = "act_today" | "watch" | "skip";

export type TrendReasonCode =
  | "strong_trend_signal"
  | "audience_match"
  | "brand_match"
  | "platform_match"
  | "urgent"
  | "high_effort"
  | "capacity_limited"
  | "capacity_overloaded"
  | "low_fit";

export type TrendAssessment = {
  trend_strength: number;
  audience_fit: number;
  brand_fit: number;
  platform_fit: number;
  urgency: number;
  effort: number;
  opportunity_score: number;
  recommendation: TrendRecommendation;
  reason_codes: TrendReasonCode[];
  rationale: string;
};

type AssessTrendSignalInput = {
  trend: Partial<TrendSignal>;
  creatorContext?: any;
  contentIntelligence?: any[];
  dailyCapacity?: DailyCheckInCapacity;
};

function clampScore(score: number) {
  return Math.max(0, Math.min(100, Math.round(score)));
}

function normalize(value?: string | null) {
  return (value || "").toLowerCase().trim();
}

function hasTextMatch(text: string, candidate?: string | null) {
  const normalizedCandidate = normalize(candidate);

  if (!text || !normalizedCandidate) return false;

  return normalizedCandidate
    .split(/[\s,|/]+/)
    .filter((part) => part.length >= 4)
    .some((part) => text.includes(part));
}

function getManualOrDefault(score: number | null | undefined, fallback: number) {
  return typeof score === "number" ? clampScore(score) : fallback;
}

function addReason(reasons: TrendReasonCode[], reason: TrendReasonCode) {
  if (!reasons.includes(reason)) {
    reasons.push(reason);
  }
}

export function assessTrendSignal({
  trend,
  creatorContext,
  contentIntelligence = [],
  dailyCapacity,
}: AssessTrendSignalInput): TrendAssessment {
  const trendText = normalize(
    `${trend.title || ""} ${trend.summary || ""} ${trend.topic || ""} ${trend.platform || ""}`
  );

  let trendStrength = getManualOrDefault(trend.trend_strength, 50);
  let audienceFit = getManualOrDefault(trend.audience_fit, 45);
  let brandFit = getManualOrDefault(trend.brand_fit, 45);
  let platformFit = getManualOrDefault(trend.platform_fit, 45);
  const urgency = getManualOrDefault(trend.urgency, 45);
  const effort = getManualOrDefault(trend.effort, 50);
  const reasons: TrendReasonCode[] = [];

  if (trendStrength >= 70) addReason(reasons, "strong_trend_signal");
  if (urgency >= 70) addReason(reasons, "urgent");

  if (hasTextMatch(trendText, creatorContext?.creator_type)) {
    brandFit += 15;
    addReason(reasons, "brand_match");
  }

  if (hasTextMatch(trendText, creatorContext?.primary_goal)) {
    brandFit += 15;
    addReason(reasons, "brand_match");
  }

  if (hasTextMatch(trendText, creatorContext?.primary_platform)) {
    platformFit += 20;
    addReason(reasons, "platform_match");
  }

  if (
    normalize(trend.platform) &&
    normalize(trend.platform) === normalize(creatorContext?.primary_platform)
  ) {
    platformFit += 20;
    addReason(reasons, "platform_match");
  }

  if (
    contentIntelligence.some((intelligence) =>
      hasTextMatch(trendText, intelligence.target_audience)
    )
  ) {
    audienceFit += 20;
    addReason(reasons, "audience_match");
  }

  if (
    contentIntelligence.some((intelligence) =>
      hasTextMatch(trendText, intelligence.viewer_promise)
    )
  ) {
    brandFit += 10;
    addReason(reasons, "brand_match");
  }

  trendStrength = clampScore(trendStrength);
  audienceFit = clampScore(audienceFit);
  brandFit = clampScore(brandFit);
  platformFit = clampScore(platformFit);

  if (audienceFit < 35 || brandFit < 35) addReason(reasons, "low_fit");
  if (effort >= 70) addReason(reasons, "high_effort");
  if (dailyCapacity === "limited") addReason(reasons, "capacity_limited");
  if (dailyCapacity === "overloaded") addReason(reasons, "capacity_overloaded");

  let opportunityScore =
    trendStrength * 0.2 +
    audienceFit * 0.25 +
    brandFit * 0.25 +
    platformFit * 0.15 +
    urgency * 0.15;

  if (dailyCapacity === "limited" && effort >= 70) opportunityScore -= 15;
  if (dailyCapacity === "overloaded" && effort >= 60) opportunityScore -= 30;
  if (effort >= 85) opportunityScore -= 10;

  const score = clampScore(opportunityScore);
  let recommendation: TrendRecommendation = "watch";

  if (audienceFit < 35 || brandFit < 35) {
    recommendation = "skip";
  } else if (dailyCapacity === "overloaded" && effort >= 60) {
    recommendation = "skip";
  } else if (
    score >= 70 &&
    urgency >= 65 &&
    effort <= 65 &&
    audienceFit >= 60 &&
    brandFit >= 60
  ) {
    recommendation = "act_today";
  }

  const rationale =
    recommendation === "act_today"
      ? "Strong enough fit, urgency, and effort level to consider acting today."
      : recommendation === "skip"
      ? "The fit or current capacity does not justify chasing this trend."
      : "Worth watching, but not strong enough to override existing priorities.";

  return {
    trend_strength: trendStrength,
    audience_fit: audienceFit,
    brand_fit: brandFit,
    platform_fit: platformFit,
    urgency,
    effort,
    opportunity_score: score,
    recommendation,
    reason_codes: reasons,
    rationale,
  };
}
