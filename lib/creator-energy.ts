export function getCreatorEnergyState({
    pressureLevel,
    activeContent,
    missedScheduleCount,
    consistencyScore,
  }: {
    pressureLevel: string;
  
    activeContent: number;
  
    missedScheduleCount: number;
  
    consistencyScore: number;
  }) {
    let energyScore = 100;
  
    /* =========================
       PRESSURE IMPACT
    ========================= */
  
    if (pressureLevel === "High") {
      energyScore -= 25;
    }
  
    if (pressureLevel === "Critical") {
      energyScore -= 40;
    }
  
    /* =========================
       ACTIVE CONTENT LOAD
    ========================= */
  
    if (activeContent >= 10) {
      energyScore -= 20;
    }
  
    if (activeContent >= 15) {
      energyScore -= 15;
    }
  
    /* =========================
       MISSED SCHEDULE IMPACT
    ========================= */
  
    energyScore -= missedScheduleCount * 5;
  
    /* =========================
       CONSISTENCY BONUS
    ========================= */
  
    if (consistencyScore >= 75) {
      energyScore += 10;
    }
  
    energyScore = Math.max(
      0,
      Math.min(100, energyScore)
    );
  
    /* =========================
       STATE LABEL
    ========================= */
  
    if (energyScore >= 75) {
      return {
        score: energyScore,
        state: "High Energy",
  
        guidance:
          "Your current creator pacing appears sustainable.",
      };
    }
  
    if (energyScore >= 50) {
      return {
        score: energyScore,
        state: "Moderate Energy",
  
        guidance:
          "Your workload appears manageable, but recovery and pacing should still be monitored.",
      };
    }
  
    if (energyScore >= 25) {
      return {
        score: energyScore,
        state: "Fatigued",
  
        guidance:
          "Your creator workload may be approaching unhealthy levels. Simplifying production could help.",
      };
    }
  
    return {
      score: energyScore,
      state: "Burnout Risk",
  
      guidance:
        "Current creator behavior suggests significant overload risk and reduced sustainability.",
    };
  }