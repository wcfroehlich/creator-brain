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

function getGreeting(name?: string) {
  const hour = new Date().getHours();
  const timeGreeting =
    hour < 12 ? "Good morning" : hour < 18 ? "Good afternoon" : "Good evening";

  return `${timeGreeting}${name ? `, ${name}` : ""}. Here is what matters today.`;
}

function getCurrentMission(profile: any, assessment: any, creatorContext?: any) {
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
}: {
  overdueItems: BriefingContentItem[];
  highPriorityItems: BriefingContentItem[];
  activeItems: BriefingContentItem[];
  connectedPlatforms: any[];
  dailyCheckIn?: DailyCheckInStatus;
  creatorContext?: any;
}) {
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
}: {
  overdueItems: BriefingContentItem[];
  highPriorityItems: BriefingContentItem[];
  upcomingItems: BriefingContentItem[];
  dailyCheckIn?: DailyCheckInStatus;
  creatorContext?: any;
}) {
  const priorities: MorningBriefingPriority[] = [
    ...overdueItems.map((item) => ({
      id: `overdue-${item.id}`,
      title: item.title,
      reason:
        dailyCheckIn === "overloaded"
          ? `Pressure relief target. Overdue since ${item.dueDate}`
          : `Overdue since ${item.dueDate}`,
      urgency: "High" as const,
    })),
    ...highPriorityItems.map((item) => ({
      id: `priority-${item.id}`,
      title: item.title,
      reason:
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
  creatorContext,
}: {
  overdueCount: number;
  highPriorityCount: number;
  behaviorSnapshots: any[];
  dailyCheckIn?: DailyCheckInStatus;
  creatorContext?: any;
}): MorningBriefingListItem[] {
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

  if (dailyCheckIn) {
    signals.push({
      id: "signal-capacity",
      title: "Capacity check-in received",
      detail: `Today's capacity is ${getCapacityLabel(dailyCheckIn)}.`,
      tone: dailyCheckIn === "clear" ? "good" : "warning",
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
  creatorContext,
}: {
  activeCount: number;
  overdueCount: number;
  highPriorityCount: number;
  upcomingDeadlineCount: number;
  connectedPlatformCount: number;
  recommendedFocus: { title: string; detail: string };
  dailyCheckIn?: DailyCheckInStatus;
  creatorContext?: any;
}): MorningBriefingExecutiveSummary {
  const capacity = getCapacityLabel(dailyCheckIn);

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
  });

  const upcomingDeadlines = getUpcomingDeadlines(upcomingItems);

  const watchList: MorningBriefingWatchItem[] = [
    ...(dailyCheckIn
      ? [
          {
            label: "Today's capacity",
            detail:
              dailyCheckIn === "clear"
                ? "Clear"
                : dailyCheckIn === "limited"
                ? "Limited"
                : "Overloaded",
            tone:
              dailyCheckIn === "clear"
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

  return {
    greeting: getGreeting(profile?.creator_name),
    currentMission: getCurrentMission(profile, assessment, creatorContext),
    executiveSummary: getExecutiveSummary({
      activeCount,
      overdueCount: overdueItems.length,
      highPriorityCount: highPriorityItems.length,
      upcomingDeadlineCount: upcomingDeadlines.length,
      connectedPlatformCount: connectedPlatforms.length,
      recommendedFocus,
      dailyCheckIn,
      creatorContext,
    }),
    recommendedDecision: recommendedFocus,
    recentSignals: getRecentSignals({
      overdueCount: overdueItems.length,
      highPriorityCount: highPriorityItems.length,
      behaviorSnapshots,
      dailyCheckIn,
      creatorContext,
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
