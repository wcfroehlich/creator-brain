type RecommendationInput = {
    consistencyScore: number;
  
    missedScheduleCount: number;
  
    pressureLevel: string;
  
    momentum: string;
  
    availableHours: number;
  };
  
  export function getCreatorRecommendations(
    input: RecommendationInput
  ) {
    const recommendations: string[] = [];
  
    /* =========================
       CONSISTENCY
    ========================= */
  
    if (input.consistencyScore < 40) {
      recommendations.push(
        "Your posting consistency is struggling. Reduce schedule pressure and focus on sustainable output."
      );
    }
  
    if (input.consistencyScore >= 80) {
      recommendations.push(
        "Your creator consistency is strong right now. Maintain your current momentum carefully."
      );
    }
  
    /* =========================
       MISSED SCHEDULES
    ========================= */
  
    if (input.missedScheduleCount >= 3) {
      recommendations.push(
        "Several scheduled items were missed. Consider simplifying your content pipeline."
      );
    }
  
    /* =========================
       PRESSURE
    ========================= */
  
    if (input.pressureLevel === "Critical") {
      recommendations.push(
        "Your current workload may exceed your available creator hours."
      );
    }
  
    if (input.pressureLevel === "High") {
      recommendations.push(
        "Your workload pressure is increasing. Prioritize your strongest content ideas first."
      );
    }
  
    /* =========================
       MOMENTUM
    ========================= */
  
    if (input.momentum === "Needs Recovery") {
      recommendations.push(
        "Momentum appears unstable right now. Focus on rebuilding consistency before increasing output."
      );
    }
  
    /* =========================
       AVAILABLE HOURS
    ========================= */
  
    if (input.availableHours <= 5) {
      recommendations.push(
        "Limited creator hours detected. Focus on high-efficiency content formats."
      );
    }
  
    /* =========================
       FALLBACK
    ========================= */
  
    if (recommendations.length === 0) {
      recommendations.push(
        "Your creator workflow currently appears stable."
      );
    }
  
    return recommendations;
  }