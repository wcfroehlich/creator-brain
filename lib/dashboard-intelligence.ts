/* =========================
   TYPES
========================= */

type DashboardIntelligenceInput = {
    assessment: any;
    contentItems: any[];
    connectedPlatforms: any[];
  };
  
  /* =========================
     CREATOR HEALTH STATUS
  ========================= */
  
  export function getCreatorHealthStatus(
    assessment: any,
    contentItems: any[]
  ) {
    if (!assessment) {
      return {
        status: "Unknown",
        message: "Creator assessment not completed yet.",
      };
    }
  
    const overdueItems = contentItems.filter(
      (item) =>
        item.status !== "Posted" &&
        item.dueDate &&
        item.dueDate < new Date().toISOString().split("T")[0]
    );
  
    const highPriorityItems = contentItems.filter(
      (item) =>
        item.priority === "High" &&
        item.status !== "Posted"
    );
  
    const activeItems = contentItems.filter(
      (item) => item.status !== "Posted"
    );
  
    const availableHours =
      assessment.hours_per_week || 0;
  
    /* =========================
       CRITICAL OVERLOAD
    ========================= */
  
    if (
      overdueItems.length >= 5 ||
      highPriorityItems.length >= 6 ||
      activeItems.length >= 20
    ) {
      return {
        status: "Critical Overload",
        message:
          "Creator workload appears unsustainable. Reduce active pressure immediately.",
      };
    }
  
    /* =========================
       BURNOUT RISK
    ========================= */
  
    if (
      overdueItems.length >= 3 ||
      highPriorityItems.length >= 4 ||
      availableHours <= 5
    ) {
      return {
        status: "Burnout Risk",
        message:
          "Creator strain indicators detected. Reduce output pressure and simplify workflow.",
      };
    }
  
    /* =========================
       MODERATE STRAIN
    ========================= */
  
    if (
      overdueItems.length >= 1 ||
      highPriorityItems.length >= 2
    ) {
      return {
        status: "Moderate Strain",
        message:
          "Workflow pressure is increasing. Prioritize strongest content ideas.",
      };
    }
  
    /* =========================
       HEALTHY PACE
    ========================= */
  
    return {
      status: "Healthy Pace",
      message:
        "Creator workload currently appears manageable.",
    };
  }
  
  /* =========================
     WORKFLOW PRESSURE ANALYSIS
  ========================= */
  
  export function getWorkflowPressureAnalysis(
    contentItems: any[]
  ) {
    const overdueItems = contentItems.filter(
      (item) =>
        item.status !== "Posted" &&
        item.dueDate &&
        item.dueDate < new Date().toISOString().split("T")[0]
    );
  
    const draftingItems = contentItems.filter(
      (item) => item.status === "Drafting"
    );
  
    const editingItems = contentItems.filter(
      (item) => item.status === "Editing"
    );
  
    const highPriorityItems = contentItems.filter(
      (item) =>
        item.priority === "High" &&
        item.status !== "Posted"
    );
  
    return {
      overdueCount: overdueItems.length,
      draftingCount: draftingItems.length,
      editingCount: editingItems.length,
      highPriorityCount: highPriorityItems.length,
    };
  }
  
  /* =========================
     AI SUGGESTED ACTIONS
  ========================= */
  
  export function getSuggestedActions(
    assessment: any,
    contentItems: any[],
    connectedPlatforms: any[]
  ) {
    const suggestions: string[] = [];
  
    const ideaItems = contentItems.filter(
      (item) => item.status === "Ideas"
    );
  
    const overdueItems = contentItems.filter(
      (item) =>
        item.status !== "Posted" &&
        item.dueDate &&
        item.dueDate < new Date().toISOString().split("T")[0]
    );
  
    const activeItems = contentItems.filter(
      (item) => item.status !== "Posted"
    );
  
    /* =========================
       WORKFLOW SUGGESTIONS
    ========================= */
  
    if (ideaItems.length >= 5) {
      suggestions.push(
        "Move at least 2 ideas into drafting."
      );
    }
  
    if (overdueItems.length >= 3) {
      suggestions.push(
        "Reduce posting pressure and focus on recovery."
      );
    }
  
    if (activeItems.length >= 15) {
      suggestions.push(
        "Too many active items detected. Archive weaker concepts."
      );
    }
  
    /* =========================
       PLATFORM SUGGESTIONS
    ========================= */
  
    if (connectedPlatforms.length === 0) {
      suggestions.push(
        "Connect at least one creator platform."
      );
    }
  
    /* =========================
       TIME MANAGEMENT
    ========================= */
  
    if (
      assessment?.hours_per_week &&
      assessment.hours_per_week <= 5
    ) {
      suggestions.push(
        "Focus on short-form content with lower editing requirements."
      );
    }
  
    /* =========================
       DEFAULT FALLBACK
    ========================= */
  
    if (suggestions.length === 0) {
      suggestions.push(
        "Workflow currently appears balanced."
      );
    }
  
    return suggestions;
  }
  
  /* =========================
     PLATFORM STATUS
  ========================= */
  
  export function getPlatformStatus(
    connectedPlatforms: any[]
  ) {
    return connectedPlatforms.map((platform) => ({
      platform: platform.platform,
      connected: platform.is_connected,
    }));
  }