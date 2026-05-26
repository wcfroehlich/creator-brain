export function getAdaptiveStrategy({
    consistencyScore,
    pressureLevel,
    activeContent,
    momentum,
  }: {
    consistencyScore: number;
  
    pressureLevel: string;
  
    activeContent: number;
  
    momentum: string;
  }) {
    /* =========================
       OVERLOAD DETECTION
    ========================= */
  
    if (
      pressureLevel === "Critical" ||
      activeContent >= 15
    ) {
      return {
        strategy: "Reduce Output",
  
        recommendation:
          "Your current workload suggests possible creator overload. Focus on finishing and simplifying instead of increasing production.",
      };
    }
  
    /* =========================
       LOW CONSISTENCY
    ========================= */
  
    if (consistencyScore < 50) {
      return {
        strategy: "Stabilize Schedule",
  
        recommendation:
          "Reduce complexity and focus on building repeatable creator habits before scaling output.",
      };
    }
  
    /* =========================
       MOMENTUM BUILDING
    ========================= */
  
    if (
      momentum === "Improving" &&
      consistencyScore >= 70
    ) {
      return {
        strategy: "Scale Momentum",
  
        recommendation:
          "Your creator consistency is improving. This may be a strong time to increase content cadence carefully.",
      };
    }
  
    /* =========================
       DEFAULT
    ========================= */
  
    return {
      strategy: "Maintain Stability",
  
      recommendation:
        "Your current creator workload appears relatively stable. Focus on consistency and sustainable pacing.",
    };
  }