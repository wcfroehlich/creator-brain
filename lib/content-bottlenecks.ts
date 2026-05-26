export function getContentBottlenecks(
    contentItems: any[]
  ) {
    const ideas = contentItems.filter(
      (item) => item.status === "Ideas"
    ).length;
  
    const drafting = contentItems.filter(
      (item) => item.status === "Drafting"
    ).length;
  
    const editing = contentItems.filter(
      (item) => item.status === "Editing"
    ).length;
  
    const scheduled = contentItems.filter(
      (item) => item.status === "Scheduled"
    ).length;
  
    /* =========================
       IDEA OVERLOAD
    ========================= */
  
    if (ideas >= 10) {
      return {
        bottleneck: "Idea Overload",
  
        recommendation:
          "You are generating significantly more ideas than you are executing. Focus on completing existing concepts before creating more.",
      };
    }
  
    /* =========================
       DRAFTING STALL
    ========================= */
  
    if (drafting >= 8) {
      return {
        bottleneck: "Drafting Bottleneck",
  
        recommendation:
          "A large amount of content is getting stuck in drafting. Reduce perfectionism and prioritize finishing.",
      };
    }
  
    /* =========================
       EDITING STALL
    ========================= */
  
    if (editing >= 6) {
      return {
        bottleneck: "Editing Bottleneck",
  
        recommendation:
          "Content appears to be stalling during editing. Simplifying production may improve consistency.",
      };
    }
  
    /* =========================
       SCHEDULING STALL
    ========================= */
  
    if (scheduled >= 10) {
      return {
        bottleneck: "Scheduling Delay",
  
        recommendation:
          "You have a large amount of completed content waiting to publish. Posting consistency may need improvement.",
      };
    }
  
    return {
      bottleneck: "No Major Bottleneck",
  
      recommendation:
        "Your content pipeline currently appears relatively balanced.",
    };
  }