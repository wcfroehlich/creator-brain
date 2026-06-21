export type CreatorStateLevel = "low" | "moderate" | "high" | "critical";

export type CapacityStatus = "clear" | "limited" | "overloaded" | "unknown";

export type RecommendedMode =
  | "execute"
  | "focus"
  | "reduce_pressure"
  | "recover"
  | "setup_context"
  | "plan_next_move";

export type ReasonCode =
  | "creator_context_missing"
  | "daily_capacity_overloaded"
  | "daily_capacity_limited"
  | "low_weekly_capacity"
  | "overdue_content"
  | "high_priority_load"
  | "too_many_active_items"
  | "missed_calendar_events"
  | "upcoming_calendar_pressure"
  | "primary_platform_mismatch"
  | "no_connected_platforms"
  | "content_direction_missing"
  | "trend_opportunity_available"
  | "trend_chasing_risk"
  | "burnout_trigger_present"
  | "no_active_content";

export type CreatorState = {
  workload_pressure: CreatorStateLevel;
  capacity_status: CapacityStatus;
  burnout_risk: CreatorStateLevel;
  calendar_pressure: CreatorStateLevel;
  mission_focus: {
    label: string;
    detail: string;
    primary_goal?: string | null;
    primary_platform?: string | null;
  };
  recommended_mode: RecommendedMode;
  reason_codes: ReasonCode[];
  recommended_first_action: {
    title: string;
    detail: string;
    itemId?: string;
    href?: string;
  };
  actions_to_defer: string[];
  signals: {
    activeCount: number;
    overdueCount: number;
    highPriorityCount: number;
    upcomingDeadlineCount: number;
    missedCalendarCount: number;
    upcomingCalendarCount: number;
    activeContentMissingCreativeDirection: number;
    actionableTrendCount: number;
    highFitTrendCount: number;
    realisticWeeklyHours: number | null;
    hasCreatorContext: boolean;
  };
};

type BuildCreatorStateInput = {
  profile: any;
  assessment: any;
  creatorContext?: any;
  contentItems: any[];
  contentIntelligence?: any[];
  assessedTrendSignals?: any[];
  connectedPlatforms: any[];
  calendarEvents?: any[];
  dailyCheckIn?: "clear" | "limited" | "overloaded";
  savedDailyCheckIn?: {
    capacity: "clear" | "limited" | "overloaded";
    notes: string | null;
  } | null;
};

type NormalizedContentItem = {
  id: string;
  title: string;
  status: string;
  priority: string;
  dueDate: string;
  platform: string | null;
};

function getToday() {
  return new Date().toISOString().split("T")[0];
}

function normalizeContentItem(item: any): NormalizedContentItem {
  return {
    id: item.id,
    title: item.title || "Untitled content",
    status: item.status || "Ideas",
    priority: item.priority || "Medium",
    dueDate: item.dueDate || item.due_date || "",
    platform: item.platform || null,
  };
}

function addReason(reasons: ReasonCode[], reason: ReasonCode) {
  if (!reasons.includes(reason)) {
    reasons.push(reason);
  }
}

function getWorkloadPressure({
  activeCount,
  overdueCount,
  highPriorityCount,
}: {
  activeCount: number;
  overdueCount: number;
  highPriorityCount: number;
}): CreatorStateLevel {
  if (activeCount >= 20 || overdueCount >= 5 || highPriorityCount >= 6) {
    return "critical";
  }

  if (activeCount >= 12 || overdueCount >= 3 || highPriorityCount >= 4) {
    return "high";
  }

  if (activeCount >= 6 || overdueCount >= 1 || highPriorityCount >= 2) {
    return "moderate";
  }

  return "low";
}

function getCapacityStatus({
  savedDailyCheckIn,
  dailyCheckIn,
  realisticWeeklyHours,
}: {
  savedDailyCheckIn?: {
    capacity: "clear" | "limited" | "overloaded";
    notes: string | null;
  } | null;
  dailyCheckIn?: "clear" | "limited" | "overloaded";
  realisticWeeklyHours: number | null;
}): CapacityStatus {
  if (savedDailyCheckIn?.capacity === "overloaded") return "overloaded";
  if (savedDailyCheckIn?.capacity === "limited") return "limited";
  if (savedDailyCheckIn?.capacity === "clear") return "clear";
  if (dailyCheckIn === "overloaded") return "overloaded";
  if (dailyCheckIn === "limited") return "limited";
  if (realisticWeeklyHours !== null && realisticWeeklyHours <= 5) {
    return "limited";
  }
  if (dailyCheckIn === "clear") return "clear";

  return "unknown";
}

function getCalendarPressure({
  missedCalendarCount,
  upcomingCalendarCount,
  realisticWeeklyHours,
}: {
  missedCalendarCount: number;
  upcomingCalendarCount: number;
  realisticWeeklyHours: number | null;
}): CreatorStateLevel {
  if (
    missedCalendarCount >= 5 ||
    (upcomingCalendarCount >= 10 &&
      realisticWeeklyHours !== null &&
      realisticWeeklyHours <= 5)
  ) {
    return "critical";
  }

  if (missedCalendarCount >= 3 || upcomingCalendarCount >= 7) {
    return "high";
  }

  if (missedCalendarCount >= 1 || upcomingCalendarCount >= 4) {
    return "moderate";
  }

  return "low";
}

function getBurnoutRisk({
  capacityStatus,
  workloadPressure,
  missedCalendarCount,
  realisticWeeklyHours,
  activeCount,
  hasBurnoutTriggers,
}: {
  capacityStatus: CapacityStatus;
  workloadPressure: CreatorStateLevel;
  missedCalendarCount: number;
  realisticWeeklyHours: number | null;
  activeCount: number;
  hasBurnoutTriggers: boolean;
}): CreatorStateLevel {
  if (
    (capacityStatus === "overloaded" &&
      (workloadPressure === "high" || workloadPressure === "critical")) ||
    missedCalendarCount >= 5
  ) {
    return "critical";
  }

  if (
    (hasBurnoutTriggers &&
      (workloadPressure === "high" || workloadPressure === "critical")) ||
    (realisticWeeklyHours !== null &&
      realisticWeeklyHours <= 5 &&
      activeCount >= 8)
  ) {
    return "high";
  }

  if (
    capacityStatus === "limited" ||
    workloadPressure === "moderate" ||
    missedCalendarCount >= 2
  ) {
    return "moderate";
  }

  return "low";
}

function getMissionFocus({
  profile,
  assessment,
  creatorContext,
}: {
  profile: any;
  assessment: any;
  creatorContext?: any;
}) {
  const primaryGoal =
    creatorContext?.primary_goal || assessment?.primary_goal || profile?.goals;
  const primaryPlatform = creatorContext?.primary_platform || null;

  if (primaryGoal && primaryPlatform) {
    return {
      label: primaryGoal,
      detail: `Move toward ${primaryGoal} through ${primaryPlatform} without exceeding realistic capacity.`,
      primary_goal: primaryGoal,
      primary_platform: primaryPlatform,
    };
  }

  if (primaryGoal) {
    return {
      label: primaryGoal,
      detail: `Keep today's work pointed at ${primaryGoal}.`,
      primary_goal: primaryGoal,
      primary_platform: primaryPlatform,
    };
  }

  if (profile?.niche) {
    return {
      label: profile.niche,
      detail: `Build steady momentum around ${profile.niche}.`,
      primary_goal: null,
      primary_platform: primaryPlatform,
    };
  }

  return {
    label: "Clarify the next move",
    detail: "Clarify the next valuable creator move.",
    primary_goal: null,
    primary_platform: primaryPlatform,
  };
}

function getRecommendedMode({
  hasCreatorContext,
  burnoutRisk,
  capacityStatus,
  workloadPressure,
  calendarPressure,
  activeCount,
}: {
  hasCreatorContext: boolean;
  burnoutRisk: CreatorStateLevel;
  capacityStatus: CapacityStatus;
  workloadPressure: CreatorStateLevel;
  calendarPressure: CreatorStateLevel;
  activeCount: number;
}): RecommendedMode {
  if (!hasCreatorContext) return "setup_context";
  if (burnoutRisk === "critical" || capacityStatus === "overloaded") {
    return "recover";
  }
  if (
    workloadPressure === "critical" ||
    workloadPressure === "high" ||
    calendarPressure === "critical" ||
    calendarPressure === "high"
  ) {
    return "reduce_pressure";
  }
  if (capacityStatus === "limited") return "focus";
  if (activeCount === 0) return "plan_next_move";

  return "execute";
}

function getRecommendedFirstAction({
  recommendedMode,
  overdueItems,
  highPriorityItems,
  upcomingItems,
  activeItems,
  primaryPlatform,
}: {
  recommendedMode: RecommendedMode;
  overdueItems: NormalizedContentItem[];
  highPriorityItems: NormalizedContentItem[];
  upcomingItems: NormalizedContentItem[];
  activeItems: NormalizedContentItem[];
  primaryPlatform?: string | null;
}) {
  if (recommendedMode === "setup_context") {
    return {
      title: "Complete Creator Context",
      detail:
        "Give Creator Brain the operating context it needs to balance ambition, capacity, constraints, and success.",
      href: "/creator-context",
    };
  }

  if (recommendedMode === "plan_next_move") {
    return {
      title: "Choose the next content move",
      detail:
        "Add or select one content idea so Creator Brain has something concrete to organize.",
      href: "/content-board",
    };
  }

  const oldestOverdue = overdueItems[0];
  if (oldestOverdue) {
    return {
      title:
        recommendedMode === "recover"
          ? "Take the smallest pressure-relief step"
          : "Clear overdue pressure",
      detail: `Start with "${oldestOverdue.title}" because it is overdue and creating operating drag.`,
      itemId: oldestOverdue.id,
      href: "/content-board",
    };
  }

  if (primaryPlatform) {
    const platformPriority = highPriorityItems.find(
      (item) => item.platform?.toLowerCase() === primaryPlatform.toLowerCase()
    );

    if (platformPriority) {
      return {
        title: `Move ${primaryPlatform} forward`,
        detail: `Prioritize "${platformPriority.title}" because it supports the primary platform focus.`,
        itemId: platformPriority.id,
        href: "/content-board",
      };
    }
  }

  const highPriority = highPriorityItems[0];
  if (highPriority) {
    return {
      title: "Advance the highest-priority content",
      detail: `Move "${highPriority.title}" forward before adding anything new.`,
      itemId: highPriority.id,
      href: "/content-board",
    };
  }

  const upcoming = upcomingItems[0];
  if (upcoming) {
    return {
      title: "Protect the next deadline",
      detail: `Move "${upcoming.title}" forward before its ${upcoming.dueDate} deadline.`,
      itemId: upcoming.id,
      href: "/content-board",
    };
  }

  const active = activeItems[0];
  if (active) {
    return {
      title: "Finish one active item",
      detail: `Move "${active.title}" one stage forward before expanding the workload.`,
      itemId: active.id,
      href: "/content-board",
    };
  }

  return {
    title: "Review the creator system",
    detail: "No concrete first action is visible yet.",
    href: "/dashboard",
  };
}

function getActionsToDefer({
  recommendedMode,
  primaryPlatform,
  workloadPressure,
  burnoutRisk,
}: {
  recommendedMode: RecommendedMode;
  primaryPlatform?: string | null;
  workloadPressure: CreatorStateLevel;
  burnoutRisk: CreatorStateLevel;
}) {
  const actions: string[] = [];

  if (workloadPressure === "high" || workloadPressure === "critical") {
    actions.push("Starting new content ideas");
    actions.push("Deep analytics review");
  }

  if (burnoutRisk === "moderate" || burnoutRisk === "high" || burnoutRisk === "critical") {
    actions.push("Increasing posting cadence");
  }

  if (recommendedMode === "recover") {
    actions.push("Expanding the workload");
  }

  if (primaryPlatform) {
    actions.push(`Non-${primaryPlatform} platform expansion`);
  }

  return actions;
}

export function buildCreatorState({
  profile,
  assessment,
  creatorContext,
  contentItems,
  contentIntelligence = [],
  assessedTrendSignals = [],
  connectedPlatforms,
  calendarEvents = [],
  dailyCheckIn,
  savedDailyCheckIn,
}: BuildCreatorStateInput): CreatorState {
  const today = getToday();
  const items = contentItems.map(normalizeContentItem);
  const activeItems = items.filter((item) => item.status !== "Posted");
  const overdueItems = activeItems
    .filter((item) => item.dueDate && item.dueDate < today)
    .sort((a, b) => a.dueDate.localeCompare(b.dueDate));
  const highPriorityItems = activeItems.filter(
    (item) => item.priority === "High"
  );
  const upcomingItems = activeItems
    .filter((item) => item.dueDate && item.dueDate >= today)
    .sort((a, b) => a.dueDate.localeCompare(b.dueDate));
  const intelligenceByContentItemId = new Map(
    contentIntelligence.map((intelligence) => [
      intelligence.content_item_id,
      intelligence,
    ])
  );
  const activeContentMissingCreativeDirection = activeItems.filter((item) => {
    const intelligence = intelligenceByContentItemId.get(item.id);

    return !intelligence || !intelligence.viewer_promise;
  }).length;
  const activeTrendAssessments = assessedTrendSignals.filter(
    ({ trend }) => trend.status !== "archived" && trend.status !== "used"
  );
  const actionableTrendCount = activeTrendAssessments.filter(
    ({ assessment }) => assessment.recommendation === "act_today"
  ).length;
  const highFitTrendCount = activeTrendAssessments.filter(
    ({ assessment }) =>
      assessment.audience_fit >= 60 &&
      assessment.brand_fit >= 60 &&
      assessment.opportunity_score >= 65
  ).length;
  const trendChasingRisk = activeTrendAssessments.some(
    ({ assessment }) =>
      assessment.effort >= 70 &&
      (assessment.recommendation === "skip" ||
        assessment.reason_codes.includes("capacity_overloaded"))
  );

  const missedCalendarCount = calendarEvents.filter(
    (event) =>
      event.scheduled_date &&
      event.scheduled_date < today &&
      !event.was_completed
  ).length;

  const upcomingCalendarCount = calendarEvents.filter(
    (event) =>
      event.scheduled_date &&
      event.scheduled_date >= today &&
      !event.was_completed
  ).length;

  const realisticWeeklyHours =
    creatorContext?.realistic_weekly_hours ??
    assessment?.hours_per_week ??
    null;

  const reasonCodes: ReasonCode[] = [];
  const hasCreatorContext = !!creatorContext;
  const effectiveDailyCheckIn = savedDailyCheckIn?.capacity || dailyCheckIn;

  if (!hasCreatorContext) addReason(reasonCodes, "creator_context_missing");
  if (effectiveDailyCheckIn === "overloaded") addReason(reasonCodes, "daily_capacity_overloaded");
  if (effectiveDailyCheckIn === "limited") addReason(reasonCodes, "daily_capacity_limited");
  if (realisticWeeklyHours !== null && realisticWeeklyHours <= 5) {
    addReason(reasonCodes, "low_weekly_capacity");
  }
  if (overdueItems.length > 0) addReason(reasonCodes, "overdue_content");
  if (highPriorityItems.length >= 2) addReason(reasonCodes, "high_priority_load");
  if (activeItems.length >= 12) addReason(reasonCodes, "too_many_active_items");
  if (missedCalendarCount > 0) addReason(reasonCodes, "missed_calendar_events");
  if (upcomingCalendarCount >= 4) addReason(reasonCodes, "upcoming_calendar_pressure");
  if (connectedPlatforms.length === 0) addReason(reasonCodes, "no_connected_platforms");
  if (activeContentMissingCreativeDirection > 0) {
    addReason(reasonCodes, "content_direction_missing");
  }
  if (actionableTrendCount > 0) {
    addReason(reasonCodes, "trend_opportunity_available");
  }
  if (trendChasingRisk) {
    addReason(reasonCodes, "trend_chasing_risk");
  }
  if (creatorContext?.burnout_triggers) addReason(reasonCodes, "burnout_trigger_present");
  if (activeItems.length === 0) addReason(reasonCodes, "no_active_content");

  const primaryPlatform = creatorContext?.primary_platform || null;
  if (
    primaryPlatform &&
    activeItems.length > 0 &&
    !activeItems.some(
      (item) => item.platform?.toLowerCase() === primaryPlatform.toLowerCase()
    )
  ) {
    addReason(reasonCodes, "primary_platform_mismatch");
  }

  const workloadPressure = getWorkloadPressure({
    activeCount: activeItems.length,
    overdueCount: overdueItems.length,
    highPriorityCount: highPriorityItems.length,
  });

  const capacityStatus = getCapacityStatus({
    savedDailyCheckIn,
    dailyCheckIn,
    realisticWeeklyHours,
  });

  const calendarPressure = getCalendarPressure({
    missedCalendarCount,
    upcomingCalendarCount,
    realisticWeeklyHours,
  });

  const burnoutRisk = getBurnoutRisk({
    capacityStatus,
    workloadPressure,
    missedCalendarCount,
    realisticWeeklyHours,
    activeCount: activeItems.length,
    hasBurnoutTriggers: !!creatorContext?.burnout_triggers,
  });

  const missionFocus = getMissionFocus({
    profile,
    assessment,
    creatorContext,
  });

  const recommendedMode = getRecommendedMode({
    hasCreatorContext,
    burnoutRisk,
    capacityStatus,
    workloadPressure,
    calendarPressure,
    activeCount: activeItems.length,
  });

  return {
    workload_pressure: workloadPressure,
    capacity_status: capacityStatus,
    burnout_risk: burnoutRisk,
    calendar_pressure: calendarPressure,
    mission_focus: missionFocus,
    recommended_mode: recommendedMode,
    reason_codes: reasonCodes,
    recommended_first_action: getRecommendedFirstAction({
      recommendedMode,
      overdueItems,
      highPriorityItems,
      upcomingItems,
      activeItems,
      primaryPlatform,
    }),
    actions_to_defer: getActionsToDefer({
      recommendedMode,
      primaryPlatform,
      workloadPressure,
      burnoutRisk,
    }),
    signals: {
      activeCount: activeItems.length,
      overdueCount: overdueItems.length,
      highPriorityCount: highPriorityItems.length,
      upcomingDeadlineCount: upcomingItems.length,
      missedCalendarCount,
      upcomingCalendarCount,
      activeContentMissingCreativeDirection,
      actionableTrendCount,
      highFitTrendCount,
      realisticWeeklyHours,
      hasCreatorContext,
    },
  };
}
