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

export type MorningBriefing = {
  greeting: string;
  currentMission: string;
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
  contentItems: any[];
  connectedPlatforms: any[];
  metrics: any[];
  calendarEvents?: any[];
  behaviorSnapshots?: any[];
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

function getGreeting(name?: string) {
  const hour = new Date().getHours();
  const timeGreeting =
    hour < 12 ? "Good morning" : hour < 18 ? "Good afternoon" : "Good evening";

  return `${timeGreeting}${name ? `, ${name}` : ""}. Here is what matters today.`;
}

function getCurrentMission(profile: any, assessment: any) {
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
}: {
  overdueItems: BriefingContentItem[];
  highPriorityItems: BriefingContentItem[];
  activeItems: BriefingContentItem[];
  connectedPlatforms: any[];
}) {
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
}: {
  overdueItems: BriefingContentItem[];
  highPriorityItems: BriefingContentItem[];
  upcomingItems: BriefingContentItem[];
}) {
  const priorities: MorningBriefingPriority[] = [
    ...overdueItems.map((item) => ({
      id: `overdue-${item.id}`,
      title: item.title,
      reason: `Overdue since ${item.dueDate}`,
      urgency: "High" as const,
    })),
    ...highPriorityItems.map((item) => ({
      id: `priority-${item.id}`,
      title: item.title,
      reason: `${item.status} content marked high priority`,
      urgency: "Medium" as const,
    })),
    ...upcomingItems.map((item) => ({
      id: `upcoming-${item.id}`,
      title: item.title,
      reason: `Due ${item.dueDate}`,
      urgency: "Low" as const,
    })),
  ];

  return priorities.slice(0, 5);
}

function getMomentum({
  activeCount,
  postedCount,
  scheduledCount,
  overdueCount,
}: {
  activeCount: number;
  postedCount: number;
  scheduledCount: number;
  overdueCount: number;
}) {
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

export function buildMorningBriefing({
  profile,
  assessment,
  contentItems,
  connectedPlatforms,
  metrics,
  calendarEvents = [],
  behaviorSnapshots = [],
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

  const watchList: MorningBriefingWatchItem[] = [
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
    currentMission: getCurrentMission(profile, assessment),
    recommendedFocus: getRecommendedFocus({
      overdueItems,
      highPriorityItems,
      activeItems,
      connectedPlatforms,
    }),
    priorityStack: getPriorityStack({
      overdueItems,
      highPriorityItems,
      upcomingItems,
    }),
    watchList,
    momentum: getMomentum({
      activeCount,
      postedCount,
      scheduledCount,
      overdueCount: overdueItems.length,
    }),
    anythingChangedPrompt:
      "Local-only for v1. Soon you will be able to tell Creator Brain what changed since the last briefing.",
  };
}
