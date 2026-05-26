export function getRecoveryRecommendation({
    energyState,
    pressureLevel,
    missedScheduleCount,
  }: {
    energyState: string;
  
    pressureLevel: string;
  
    missedScheduleCount: number;
  }) {
    if (
      energyState === "Burnout Risk" ||
      pressureLevel === "Critical"
    ) {
      return {
        recoveryMode: "Recovery Needed",
  
        recommendation:
          "Reduce planned output, avoid adding new ideas, and focus only on the highest-value content already in progress.",
      };
    }
  
    if (
      energyState === "Fatigued" ||
      missedScheduleCount >= 3
    ) {
      return {
        recoveryMode: "Slow Down",
  
        recommendation:
          "Your system may need a lighter production cycle. Consider finishing fewer items with less pressure.",
      };
    }
  
    if (energyState === "Moderate Energy") {
      return {
        recoveryMode: "Monitor Pace",
  
        recommendation:
          "Your current pace is manageable, but avoid stacking too many tasks into the same week.",
      };
    }
  
    return {
      recoveryMode: "Stable",
  
      recommendation:
        "Your current creator energy appears stable. Maintain consistent pacing and avoid unnecessary overload.",
    };
  }