import type { CreatorState, ReasonCode } from "@/lib/creator-state";

export type BriefingContentStatus =
  | "Ideas"
  | "Drafting"
  | "Editing"
  | "Scheduled"
  | "Posted";

export type BriefingContentItem = {
  id: string;
  title: string;
  status: BriefingContentStatus;
  priority: "Low" | "Medium" | "High";
  dueDate: string;
  platform?: string | null;
};

export type DailyCheckInStatus = "clear" | "limited" | "overloaded";

export type MorningBriefingPriority = {
  id: string;
  title: string;
  reason: string;
  urgency: "High" | "Medium" | "Low";
};

export type MorningBriefingWatchItem = {
  label: string;
  detail: string;
  tone: "good" | "warning" | "neutral";
};

export type MorningBriefingListItem = {
  id: string;
  title: string;
  detail: string;
  tone: "good" | "warning" | "neutral";
};

export type MorningBriefingExecutiveSummary = {
  situation: string;
  changed: string;
  matters: string;
  recommendation: string;
  ask: string;
};

export type MorningBriefing = {
  greeting: string;
  currentMission: string;
  executiveSummary: MorningBriefingExecutiveSummary;
  recommendedDecision: {
    title: string;
    detail: string;
  };
  recentSignals: MorningBriefingListItem[];
  upcomingDeadlines: MorningBriefingListItem[];
  calendarAwareness: MorningBriefingListItem[];
  platformAwareness: MorningBriefingListItem[];
  recommendedFocus: {
    title: string;
    detail: string;
  };
  priorityStack: MorningBriefingPriority[];
  watchList: MorningBriefingWatchItem[];
  momentum: {
    label: string;
    detail: string;
  };
  anythingChangedPrompt: string;
};

type BuildMorningBriefingInput = {
  profile: any;
  assessment: any;
  creatorContext?: any;
  contentItems: any[];
  connectedPlatforms: any[];
  metrics: any[];
  calendarEvents?: any[];
  behaviorSnapshots?: any[];
  dailyCheckIn?: DailyCheckInStatus;
  savedDailyCheckIn?: {
    capacity: DailyCheckInStatus;
    notes: string | null;
  } | null;
  creatorState?: CreatorState;
};

function normalizeContentItem(item: any): BriefingContentItem {
  return {
    id: item.id,
    title: item.title || "Untitled content",
    status: item.status || "Ideas",
    priority: item.priority || "Medium",
    dueDate: item.dueDate || item.due_date || "",
    platform: item.platform || null,
  };
}

function getToday() {
  return new Date().toISOString().split("T")[0];
}

function getCapacityLabel(dailyCheckIn?: DailyCheckInStatus) {
  if (dailyCheckIn === "clear") return "clear";
  if (dailyCheckIn === "limited") return "limited";
  if (dailyCheckIn === "overloaded") return "overloaded";

  return "not set";
}

function getEffectiveCapacity({
  savedDailyCheckIn,
  dailyCheckIn,
}: {
  savedDailyCheckIn?: { capacity: DailyCheckInStatus; notes: string | null } | null;
  dailyCheckIn?: DailyCheckInStatus;
}) {
  return savedDailyCheckIn?.capacity || dailyCheckIn;
}

function getReasonSignal(reason: ReasonCode): MorningBriefingListItem {
  const signals: Record<ReasonCode, MorningBriefingListItem> = {
    creator_context_missing: {
      id: "reason-creator-context-missing",
      title: "Creator context needed",
      detail:
        "Recommendations will improve after setup because Creator Brain will know your ambition, constraints, capacity, and success definition.",
      tone: "warning",
    },
    daily_capacity_overloaded: {
      id: "reason-daily-capacity-overloaded",
      title: "Capacity is overloaded",
      detail: "Today should favor recovery and pressure relief over output.",
      tone: "warning",
    },
    daily_capacity_limited: {
      id: "reason-daily-capacity-limited",
      title: "Capacity is limited",
      detail: "The day should be scoped around one finishable move.",
      tone: "warning",
    },
    low_weekly_capacity: {
      id: "reason-low-weekly-capacity",
      title: "Weekly capacity is tight",
      detail: "Recommendations should protect focus and avoid expansion.",
      tone: "warning",
    },
    overdue_content: {
      id: "reason-overdue-content",
      title: "Overdue work detected",
      detail: "Overdue content is creating the clearest operating pressure.",
      tone: "warning",
    },
    high_priority_load: {
      id: "reason-high-priority-load",
      title: "High-priority load is active",
      detail: "Multiple high-priority items are competing for attention.",
      tone: "warning",
    },
    too_many_active_items: {
      id: "reason-too-many-active-items",
      title: "Active workload is heavy",
      detail: "Too many active items can weaken focus and follow-through.",
      tone: "warning",
    },
    missed_calendar_events: {
      id: "reason-missed-calendar-events",
      title: "Missed calendar pressure",
      detail: "Past scheduled work is not fully complete.",
      tone: "warning",
    },
    upcoming_calendar_pressure: {
      id: "reason-upcoming-calendar-pressure",
      title: "Calendar pressure is building",
      detail: "Upcoming scheduled commitments may compress creator capacity.",
      tone: "warning",
    },
    primary_platform_mismatch: {
      id: "reason-primary-platform-mismatch",
      title: "Primary platform mismatch",
      detail: "Active work is not clearly aligned to the primary platform.",
      tone: "warning",
    },
    no_connected_platforms: {
      id: "reason-no-connected-platforms",
      title: "Platform context missing",
      detail: "Connect a platform to make operating guidance more specific.",
      tone: "warning",
    },
    content_direction_missing: {
      id: "reason-content-direction-missing",
      title: "Content direction needed",
      detail: "Some active content needs a clearer viewer promise.",
      tone: "warning",
    },
    trend_opportunity_available: {
      id: "reason-trend-opportunity-available",
      title: "Trend opportunity available",
      detail:
        "At least one trend signal matches your creator context and current capacity.",
      tone: "good",
    },
    trend_chasing_risk: {
      id: "reason-trend-chasing-risk",
      title: "Trend-chasing risk",
      detail:
        "A trend signal looks too effort-heavy for the current operating state.",
      tone: "warning",
    },
    burnout_trigger_present: {
      id: "reason-burnout-trigger-present",
      title: "Burnout risk context available",
      detail: "Known pressure triggers should shape today's pace.",
      tone: "warning",
    },
    no_active_content: {
      id: "reason-no-active-content",
      title: "No active content",
      detail: "The next useful move is to choose or add one concrete item.",
      tone: "neutral",
    },
  };

  return signals[reason];
}

function getModeLabel(mode: CreatorState["recommended_mode"]) {
  const labels: Record<CreatorState["recommended_mode"], string> = {
    execute: "Execute",
    focus: "Focus",
    reduce_pressure: "Reduce pressure",
    recover: "Recover",
    setup_context: "Set up context",
    plan_next_move: "Plan next move",
  };

  return labels[mode];
}

function getStatePriorityLimit(creatorState?: CreatorState) {
  if (!creatorState) return null;
  if (creatorState.recommended_mode === "recover") return 2;
  if (creatorState.recommended_mode === "focus") return 3;
  if (creatorState.capacity_status === "limited") return 3;
  if (creatorState.capacity_status === "overloaded") return 2;

  return 5;
}

function getGreeting(name?: string) {
  const hour = new Date().getHours();
  const timeGreeting =
    hour < 12 ? "Good morning" : hour < 18 ? "Good afternoon" : "Good evening";

  return `${timeGreeting}${name ? `, ${name}` : ""}. Here is what matters today.`;
}

function getCurrentMission(
  profile: any,
  assessment: any,
  creatorContext?: any,
  creatorState?: CreatorState
) {
  if (creatorState) {
    return creatorState.mission_focus.detail;
  }

  if (creatorContext?.primary_goal && creatorContext?.success_definition) {
    return `Move toward ${creatorContext.primary_goal} without losing sight of what success actually means: ${creatorContext.success_definition}.`;
  }

  if (creatorContext?.primary_goal) {
    return `Keep today's work pointed at ${creatorContext.primary_goal}.`;
  }

  if (assessment?.primary_goal) {
    return `Keep today's work pointed at ${assessment.primary_goal}.`;
  }

  if (profile?.niche) {
    return `Build steady momentum around ${profile.niche}.`;
  }

  return "Clarify the highest-value creator work and keep the day manageable.";
}

function getRecommendedFocus({
  overdueItems,
  highPriorityItems,
  activeItems,
  connectedPlatforms,
  dailyCheckIn,
  creatorContext,
  creatorState,
}: {
  overdueItems: BriefingContentItem[];
  highPriorityItems: BriefingContentItem[];
  activeItems: BriefingContentItem[];
  connectedPlatforms: any[];
  dailyCheckIn?: DailyCheckInStatus;
  creatorContext?: any;
  creatorState?: CreatorState;
}) {
  if (creatorState) {
    return {
      title: creatorState.recommended_first_action.title,
      detail: creatorState.recommended_first_action.detail,
    };
  }

  const lowRealityCapacity =
    creatorContext?.realistic_weekly_hours &&
    creatorContext.realistic_weekly_hours <= 5;

  if (dailyCheckIn === "overloaded") {
    return {
      title: "Reduce pressure first",
      detail:
        overdueItems.length > 0
          ? "Do the smallest useful step on the oldest overdue item. Do not add new work today."
          : "Keep today's creator work intentionally light. Finish or simplify one thing before adding anything new.",
    };
  }

  if (lowRealityCapacity) {
    return {
      title: "Protect realistic capacity",
      detail:
        "Your available weekly hours are tight. Choose the smallest useful step that supports your main goal without expanding the workload.",
    };
  }

  if (dailyCheckIn === "limited") {
    return {
      title: "Choose one finishable task",
      detail:
        "Your capacity is limited today. Pick one small task that moves the business forward without expanding the workload.",
    };
  }

  if (overdueItems.length > 0) {
    return {
      title: "Clear overdue pressure",
      detail:
        "Start by resolving the oldest overdue item before adding anything new.",
    };
  }

  if (highPriorityItems.length > 0) {
    return {
      title: "Advance the highest-priority content",
      detail:
        "Move one high-priority piece forward so the most important work gets daylight first.",
    };
  }

  if (activeItems.length === 0) {
    return {
      title: "Choose the next content move",
      detail:
        "Add or select one content idea so Creator Brain has a real workflow to organize.",
    };
  }

  if (connectedPlatforms.length === 0) {
    return {
      title: "Connect creator context",
      detail:
        "Connect at least one platform so future recommendations can become more specific.",
    };
  }

  if (creatorContext?.primary_platform) {
    const platformItem = activeItems.find(
      (item) =>
        item.platform?.toLowerCase() ===
        creatorContext.primary_platform.toLowerCase()
    );

    if (platformItem) {
      return {
        title: `Move ${creatorContext.primary_platform} forward`,
        detail: `Prioritize "${platformItem.title}" because it supports your primary platform focus.`,
      };
    }
  }

  return {
    title: "Maintain sustainable momentum",
    detail:
      "Your system looks manageable. Finish one active item before expanding the workload.",
  };
}

function getPriorityStack({
  overdueItems,
  highPriorityItems,
  upcomingItems,
  dailyCheckIn,
  creatorContext,
  creatorState,
}: {
  overdueItems: BriefingContentItem[];
  highPriorityItems: BriefingContentItem[];
  upcomingItems: BriefingContentItem[];
  dailyCheckIn?: DailyCheckInStatus;
  creatorContext?: any;
  creatorState?: CreatorState;
}) {
  const priorities: MorningBriefingPriority[] = [
    ...overdueItems.map((item) => ({
      id: `overdue-${item.id}`,
      title: item.title,
      reason:
        creatorState?.recommended_mode === "recover"
          ? `Recovery-mode pressure relief target. Overdue since ${item.dueDate}`
          : creatorState?.recommended_mode === "reduce_pressure"
          ? `Operating pressure target. Overdue since ${item.dueDate}`
          :
        dailyCheckIn === "overloaded"
          ? `Pressure relief target. Overdue since ${item.dueDate}`
          : `Overdue since ${item.dueDate}`,
      urgency: "High" as const,
    })),
    ...highPriorityItems.map((item) => ({
      id: `priority-${item.id}`,
      title: item.title,
      reason:
        creatorState?.recommended_mode === "focus"
          ? `Focus-mode next step for high-priority ${item.status.toLowerCase()} work`
          :
        creatorContext?.primary_platform &&
        item.platform === creatorContext.primary_platform
          ? `Supports your primary platform focus: ${creatorContext.primary_platform}`
          : creatorContext?.realistic_weekly_hours &&
            creatorContext.realistic_weekly_hours <= 5
          ? `Keep this to the smallest useful next step`
          : dailyCheckIn === "limited"
          ? `Smallest next step on high-priority ${item.status.toLowerCase()} work`
          : `${item.status} content marked high priority`,
      urgency: "Medium" as const,
    })),
    ...upcomingItems.map((item) => ({
      id: `upcoming-${item.id}`,
      title: item.title,
      reason: `Due ${item.dueDate}`,
      urgency: "Low" as const,
    })),
  ];

  const stateLimit = getStatePriorityLimit(creatorState);
  if (stateLimit !== null) return priorities.slice(0, stateLimit);

  if (dailyCheckIn === "overloaded") return priorities.slice(0, 2);
  if (dailyCheckIn === "limited") return priorities.slice(0, 3);
  if (
    creatorContext?.realistic_weekly_hours &&
    creatorContext.realistic_weekly_hours <= 5
  ) {
    return priorities.slice(0, 3);
  }

  return priorities.slice(0, 5);
}

function getMomentum({
  activeCount,
  postedCount,
  scheduledCount,
  overdueCount,
  dailyCheckIn,
}: {
  activeCount: number;
  postedCount: number;
  scheduledCount: number;
  overdueCount: number;
  dailyCheckIn?: DailyCheckInStatus;
}) {
  if (dailyCheckIn === "overloaded") {
    return {
      label: "Recovery mode",
      detail:
        "Today's capacity is overloaded, so momentum means reducing pressure rather than increasing output.",
    };
  }

  if (dailyCheckIn === "limited") {
    return {
      label: "Protected pace",
      detail:
        "Capacity is limited today. A smaller completed step is better than stacking more work.",
    };
  }

  if (overdueCount >= 3) {
    return {
      label: "Under pressure",
      detail: "Overdue work is stacking up. Today should be about reducing load.",
    };
  }

  if (postedCount >= 5 && overdueCount === 0) {
    return {
      label: "Strong momentum",
      detail: "Recent completed work suggests your creator system is moving.",
    };
  }

  if (scheduledCount >= 3) {
    return {
      label: "Prepared",
      detail: "Scheduled content gives you some room to work ahead deliberately.",
    };
  }

  if (activeCount === 0) {
    return {
      label: "Needs activation",
      detail: "There is no active content in motion yet.",
    };
  }

  return {
    label: "Stable",
    detail: "The current workload appears manageable for a focused day.",
  };
}

function getUpcomingDeadlines(
  upcomingItems: BriefingContentItem[]
): MorningBriefingListItem[] {
  return upcomingItems.slice(0, 4).map((item) => ({
    id: `deadline-${item.id}`,
    title: item.title,
    detail: `Due ${item.dueDate}. Priority: ${item.priority}.`,
    tone: item.priority === "High" ? "warning" : "neutral",
  }));
}

function getCalendarAwareness(
  calendarEvents: any[],
  today: string
): MorningBriefingListItem[] {
  const upcomingEvents = calendarEvents
    .filter((event) => event.scheduled_date && event.scheduled_date >= today)
    .sort((a, b) => a.scheduled_date.localeCompare(b.scheduled_date));

  const missedEvents = calendarEvents.filter(
    (event) =>
      event.scheduled_date &&
      event.scheduled_date < today &&
      !event.was_completed
  );

  const awareness: MorningBriefingListItem[] = [];

  if (missedEvents.length > 0) {
    awareness.push({
      id: "calendar-missed",
      title: "Missed schedule pressure",
      detail: `${missedEvents.length} past event${missedEvents.length === 1 ? "" : "s"} not marked complete.`,
      tone: "warning",
    });
  }

  awareness.push(
    ...upcomingEvents.slice(0, 3).map((event) => ({
      id: `calendar-${event.id}`,
      title: event.title || "Scheduled work",
      detail: `Scheduled for ${event.scheduled_date}${event.scheduled_time ? ` at ${event.scheduled_time}` : ""}.`,
      tone: "neutral" as const,
    }))
  );

  if (awareness.length === 0) {
    awareness.push({
      id: "calendar-empty",
      title: "No upcoming calendar events",
      detail: "There is no calendar pressure currently visible.",
      tone: "neutral",
    });
  }

  return awareness;
}

function getPlatformAwareness({
  connectedPlatforms,
  metrics,
  activeItems,
}: {
  connectedPlatforms: any[];
  metrics: any[];
  activeItems: BriefingContentItem[];
}): MorningBriefingListItem[] {
  const itemsWithoutPlatform = activeItems.filter((item) => !item.platform);

  const awareness: MorningBriefingListItem[] = [
    {
      id: "platform-connections",
      title:
        connectedPlatforms.length > 0
          ? "Platform context connected"
          : "Platform context missing",
      detail:
        connectedPlatforms.length > 0
          ? `${connectedPlatforms.length} platform${connectedPlatforms.length === 1 ? "" : "s"} connected.`
          : "Connect a platform to make recommendations more specific.",
      tone: connectedPlatforms.length > 0 ? "good" : "warning",
    },
  ];

  if (itemsWithoutPlatform.length > 0) {
    awareness.push({
      id: "platform-unassigned",
      title: "Content needs platform context",
      detail: `${itemsWithoutPlatform.length} active item${itemsWithoutPlatform.length === 1 ? "" : "s"} without a platform.`,
      tone: "warning",
    });
  }

  awareness.push({
    id: "platform-metrics",
    title: metrics.length > 0 ? "Metrics available" : "Metrics not available",
    detail:
      metrics.length > 0
        ? `${metrics.length} saved metric${metrics.length === 1 ? "" : "s"} can inform future guidance.`
        : "No saved platform metrics yet.",
    tone: metrics.length > 0 ? "good" : "neutral",
  });

  return awareness;
}

function getRecentSignals({
  overdueCount,
  highPriorityCount,
  behaviorSnapshots,
  dailyCheckIn,
  savedDailyCheckIn,
  creatorContext,
  creatorState,
}: {
  overdueCount: number;
  highPriorityCount: number;
  behaviorSnapshots: any[];
  dailyCheckIn?: DailyCheckInStatus;
  savedDailyCheckIn?: {
    capacity: DailyCheckInStatus;
    notes: string | null;
  } | null;
  creatorContext?: any;
  creatorState?: CreatorState;
}): MorningBriefingListItem[] {
  if (creatorState) {
    const signals = creatorState.reason_codes.map(getReasonSignal);
    const topSignals = signals.slice(0, 4);
    const directionSignal = getReasonSignal("content_direction_missing");
    const needsDirectionSignal =
      creatorState.signals.activeContentMissingCreativeDirection > 0 &&
      !topSignals.some((signal) => signal.id === directionSignal.id);
    const trendSignal = getReasonSignal("trend_opportunity_available");
    const needsTrendSignal =
      creatorState.signals.actionableTrendCount > 0 &&
      !topSignals.some((signal) => signal.id === trendSignal.id);

    if (topSignals.length > 0) {
      if (needsTrendSignal) {
        return [...topSignals.slice(0, 3), trendSignal];
      }

      return needsDirectionSignal
        ? [...topSignals.slice(0, 3), directionSignal]
        : topSignals;
    }
  }

  const signals: MorningBriefingListItem[] = [];

  if (!creatorContext) {
    signals.push({
      id: "signal-context-needed",
      title: "Creator context needed",
      detail:
        "Recommendations will improve after setup because Creator Brain will know your ambition, constraints, capacity, and success definition.",
      tone: "warning",
    });
  }

  const effectiveCapacity = getEffectiveCapacity({
    savedDailyCheckIn,
    dailyCheckIn,
  });

  if (effectiveCapacity) {
    signals.push({
      id: "signal-capacity",
      title: "Capacity check-in received",
      detail: savedDailyCheckIn?.notes
        ? `Today's capacity is ${effectiveCapacity}. Note: ${savedDailyCheckIn.notes}`
        : `Today's capacity is ${effectiveCapacity}.`,
      tone: effectiveCapacity === "clear" ? "good" : "warning",
    });
  }

  if (overdueCount > 0) {
    signals.push({
      id: "signal-overdue",
      title: "Overdue work detected",
      detail: `${overdueCount} active item${overdueCount === 1 ? "" : "s"} are overdue.`,
      tone: "warning",
    });
  }

  if (highPriorityCount > 0) {
    signals.push({
      id: "signal-priority",
      title: "High-priority work is active",
      detail: `${highPriorityCount} high-priority item${highPriorityCount === 1 ? "" : "s"} need attention.`,
      tone: "warning",
    });
  }

  if (behaviorSnapshots.length > 0) {
    signals.push({
      id: "signal-memory",
      title: "Behavior memory available",
      detail: `${behaviorSnapshots.length} behavior snapshot${behaviorSnapshots.length === 1 ? "" : "s"} can inform trend reads.`,
      tone: "good",
    });
  }

  if (creatorContext?.burnout_triggers) {
    signals.push({
      id: "signal-burnout-triggers",
      title: "Burnout risk context available",
      detail: "Today's recommendation should respect your known pressure triggers.",
      tone: "warning",
    });
  }

  if (signals.length === 0) {
    signals.push({
      id: "signal-stable",
      title: "No major pressure changes visible",
      detail: "The current system does not show a new urgent signal.",
      tone: "neutral",
    });
  }

  return signals.slice(0, 4);
}

function getExecutiveSummary({
  activeCount,
  overdueCount,
  highPriorityCount,
  upcomingDeadlineCount,
  connectedPlatformCount,
  recommendedFocus,
  dailyCheckIn,
  savedDailyCheckIn,
  creatorContext,
  creatorState,
}: {
  activeCount: number;
  overdueCount: number;
  highPriorityCount: number;
  upcomingDeadlineCount: number;
  connectedPlatformCount: number;
  recommendedFocus: { title: string; detail: string };
  dailyCheckIn?: DailyCheckInStatus;
  savedDailyCheckIn?: {
    capacity: DailyCheckInStatus;
    notes: string | null;
  } | null;
  creatorContext?: any;
  creatorState?: CreatorState;
}): MorningBriefingExecutiveSummary {
  const effectiveCapacity = getEffectiveCapacity({
    savedDailyCheckIn,
    dailyCheckIn,
  });

  if (creatorState) {
    const topSignal = creatorState.reason_codes[0];
    const changed = topSignal
      ? getReasonSignal(topSignal).detail
      : "Recent signals look stable; no urgent change is standing out.";

    return {
      situation: `Creator Brain reads the current operating mode as ${getModeLabel(
        creatorState.recommended_mode
      ).toLowerCase()}. Workload pressure is ${
        creatorState.workload_pressure
      }, calendar pressure is ${creatorState.calendar_pressure}, and burnout risk is ${
        creatorState.burnout_risk
      }.`,
      changed,
      matters:
        creatorState.recommended_mode === "recover"
          ? "This matters because pushing output today would increase strain. The best move is pressure relief."
          : creatorState.recommended_mode === "reduce_pressure"
          ? "This matters because the operating condition is asking for simplification before expansion."
          : creatorState.recommended_mode === "focus"
          ? "This matters because capacity is constrained, so a smaller finished step is more valuable than a bigger plan."
          : creatorState.recommended_mode === "setup_context"
          ? "This matters because stronger recommendations need the creator's real operating context."
          : creatorState.recommended_mode === "plan_next_move"
          ? "This matters because the system needs one concrete item to organize around."
          : "This matters because the system is stable enough to execute without adding unnecessary complexity.",
      recommendation: creatorState.recommended_first_action.detail,
      ask:
        creatorState.recommended_mode === "setup_context"
          ? "Complete Creator Context so I can balance ambition with real capacity and constraints."
          : savedDailyCheckIn
          ? savedDailyCheckIn.notes
            ? `I am using today's saved capacity as ${savedDailyCheckIn.capacity}. I will account for this note: ${savedDailyCheckIn.notes}`
            : `I am using today's saved capacity as ${savedDailyCheckIn.capacity}.`
          : effectiveCapacity
          ? `I am treating today's capacity as ${effectiveCapacity}.`
          : "Tell me today's capacity so I can tune the briefing.",
    };
  }

  const capacity = effectiveCapacity || "not set";

  const situation =
    activeCount === 0
      ? "There is no active content in motion right now."
      : `There are ${activeCount} active content item${activeCount === 1 ? "" : "s"} in the system.`;

  const changed =
    overdueCount > 0
      ? `${overdueCount} overdue item${overdueCount === 1 ? "" : "s"} are creating the clearest pressure.`
      : highPriorityCount > 0
      ? `${highPriorityCount} high-priority item${highPriorityCount === 1 ? "" : "s"} are competing for attention.`
      : upcomingDeadlineCount > 0
      ? `${upcomingDeadlineCount} upcoming deadline${upcomingDeadlineCount === 1 ? "" : "s"} are visible.`
      : "Recent signals look stable; no urgent change is standing out.";

  const matters =
    !creatorContext
      ? "Creator Brain is missing your operating context, so today's recommendation is based mostly on content and schedule signals."
      : creatorContext.realistic_weekly_hours &&
        creatorContext.realistic_weekly_hours <= 5
      ? "Your realistic weekly capacity is tight, so recommendations should protect focus and avoid unnecessary expansion."
      : creatorContext.burnout_triggers
      ? "Your known burnout triggers should shape the pace and size of today's work."
      : dailyCheckIn === "overloaded"
      ? "Because capacity is overloaded, the win today is pressure relief, not more output."
      : dailyCheckIn === "limited"
      ? "Because capacity is limited, the day should be scoped around one finishable move."
      : connectedPlatformCount === 0
      ? "Platform context is still thin, so recommendations stay broad until a platform is connected."
      : "The best use of today is to protect focus and move the highest-leverage work forward.";

  return {
    situation,
    changed,
    matters,
    recommendation: recommendedFocus.detail,
    ask:
      !creatorContext
        ? "Complete Creator Context so I can balance ambition with your real capacity and constraints."
        : savedDailyCheckIn
        ? savedDailyCheckIn.notes
          ? `I am using today's saved capacity as ${savedDailyCheckIn.capacity}. I will account for this note: ${savedDailyCheckIn.notes}`
          : `I am using today's saved capacity as ${savedDailyCheckIn.capacity}.`
        : capacity === "not set"
        ? "Tell me today's capacity so I can tune the briefing."
        : creatorContext.best_work_time
        ? `I am treating today's capacity as ${capacity}. If possible, protect your ${creatorContext.best_work_time.toLowerCase()} work window.`
        : `I am treating today's capacity as ${capacity}.`,
  };
}

export function buildMorningBriefing({
  profile,
  assessment,
  creatorContext,
  contentItems,
  connectedPlatforms,
  metrics,
  calendarEvents = [],
  behaviorSnapshots = [],
  dailyCheckIn,
  savedDailyCheckIn,
  creatorState,
}: BuildMorningBriefingInput): MorningBriefing {
  const items = contentItems.map(normalizeContentItem);
  const today = getToday();

  const activeItems = items.filter((item) => item.status !== "Posted");
  const overdueItems = activeItems.filter(
    (item) => item.dueDate && item.dueDate < today
  );
  const highPriorityItems = activeItems.filter(
    (item) => item.priority === "High"
  );
  const upcomingItems = activeItems
    .filter((item) => item.dueDate && item.dueDate >= today)
    .sort((a, b) => a.dueDate.localeCompare(b.dueDate));

  const scheduledCount = items.filter((item) => item.status === "Scheduled").length;
  const postedCount = items.filter((item) => item.status === "Posted").length;
  const activeCount = activeItems.length;
  const recommendedFocus = getRecommendedFocus({
    overdueItems,
    highPriorityItems,
    activeItems,
    connectedPlatforms,
    dailyCheckIn,
    creatorContext,
    creatorState,
  });

  const upcomingDeadlines = getUpcomingDeadlines(upcomingItems);
  const effectiveCapacity = getEffectiveCapacity({
    savedDailyCheckIn,
    dailyCheckIn,
  });

  const watchList: MorningBriefingWatchItem[] = [
    ...(effectiveCapacity
      ? [
          {
            label: "Today's capacity",
            detail:
              effectiveCapacity === "clear"
                ? "Clear"
                : effectiveCapacity === "limited"
                ? "Limited"
                : "Overloaded",
            tone:
              effectiveCapacity === "clear"
                ? ("good" as const)
                : ("warning" as const),
          },
        ]
      : []),
    {
      label: "Workflow pressure",
      detail:
        overdueItems.length > 0
          ? `${overdueItems.length} overdue item${overdueItems.length === 1 ? "" : "s"}`
          : "No overdue content",
      tone: overdueItems.length > 0 ? "warning" : "good",
    },
    {
      label: "Platform context",
      detail:
        connectedPlatforms.length > 0
          ? `${connectedPlatforms.length} platform${connectedPlatforms.length === 1 ? "" : "s"} connected`
          : "No platforms connected",
      tone: connectedPlatforms.length > 0 ? "good" : "warning",
    },
    {
      label: "Analytics context",
      detail:
        metrics.length > 0
          ? `${metrics.length} saved metric${metrics.length === 1 ? "" : "s"}`
          : "No saved metrics yet",
      tone: metrics.length > 0 ? "good" : "neutral",
    },
    {
      label: "Schedule context",
      detail:
        calendarEvents.length > 0
          ? `${calendarEvents.length} calendar event${calendarEvents.length === 1 ? "" : "s"} tracked`
          : "No calendar events yet",
      tone: calendarEvents.length > 0 ? "good" : "neutral",
    },
  ];

  if (behaviorSnapshots.length > 0) {
    watchList.push({
      label: "Behavior memory",
      detail: `${behaviorSnapshots.length} behavior snapshot${behaviorSnapshots.length === 1 ? "" : "s"} saved`,
      tone: "good",
    });
  }

  if (
    creatorState &&
    creatorState.signals.activeContentMissingCreativeDirection > 0
  ) {
    const missingCount =
      creatorState.signals.activeContentMissingCreativeDirection;

    watchList.push({
      label: "Content direction",
      detail: `${missingCount} active item${missingCount === 1 ? "" : "s"} need clearer viewer promise.`,
      tone: "warning",
    });
  }

  if (creatorState && creatorState.signals.actionableTrendCount > 0) {
    const trendCount = creatorState.signals.actionableTrendCount;

    watchList.push({
      label: "Trend opportunity",
      detail: `${trendCount} trend${trendCount === 1 ? "" : "s"} match your creator context and capacity.`,
      tone: "good",
    });
  }

  if (creatorState) {
    watchList.unshift(
      {
        label: "Operating mode",
        detail: getModeLabel(creatorState.recommended_mode),
        tone:
          creatorState.recommended_mode === "recover" ||
          creatorState.recommended_mode === "reduce_pressure"
            ? "warning"
            : "neutral",
      },
      {
        label: "Burnout risk",
        detail: creatorState.burnout_risk,
        tone:
          creatorState.burnout_risk === "high" ||
          creatorState.burnout_risk === "critical"
            ? "warning"
            : "neutral",
      }
    );
  }

  return {
    greeting: getGreeting(profile?.creator_name),
    currentMission: getCurrentMission(
      profile,
      assessment,
      creatorContext,
      creatorState
    ),
    executiveSummary: getExecutiveSummary({
      activeCount,
      overdueCount: overdueItems.length,
      highPriorityCount: highPriorityItems.length,
      upcomingDeadlineCount: upcomingDeadlines.length,
      connectedPlatformCount: connectedPlatforms.length,
      recommendedFocus,
      dailyCheckIn,
      savedDailyCheckIn,
      creatorContext,
      creatorState,
    }),
    recommendedDecision: recommendedFocus,
    recentSignals: getRecentSignals({
      overdueCount: overdueItems.length,
      highPriorityCount: highPriorityItems.length,
      behaviorSnapshots,
      dailyCheckIn,
      savedDailyCheckIn,
      creatorContext,
      creatorState,
    }),
    upcomingDeadlines,
    calendarAwareness: getCalendarAwareness(calendarEvents, today),
    platformAwareness: getPlatformAwareness({
      connectedPlatforms,
      metrics,
      activeItems,
    }),
    recommendedFocus,
    priorityStack: getPriorityStack({
      overdueItems,
      highPriorityItems,
      upcomingItems,
      dailyCheckIn,
      creatorContext,
      creatorState,
    }),
    watchList,
    momentum: getMomentum({
      activeCount,
      postedCount,
      scheduledCount,
      overdueCount: overdueItems.length,
      dailyCheckIn,
    }),
    anythingChangedPrompt:
      "Local-only for v1. Soon you will be able to tell Creator Brain what changed since the last briefing.",
  };
}
