export function getPredictedBurnoutRisk(
    snapshots: any[]
  ) {
    if (snapshots.length < 3) {
      return {
        risk: "Not enough data",
  
        message:
          "More behavior history is needed before predicting burnout risk.",
      };
    }
  
    const recentSnapshots =
      snapshots.slice(-3);
  
    const criticalOrHighCount =
      recentSnapshots.filter(
        (snapshot) =>
          snapshot.pressure_level ===
            "Critical" ||
          snapshot.pressure_level ===
            "High"
      ).length;
  
    const missedTotal =
      recentSnapshots.reduce(
        (sum, snapshot) =>
          sum +
          (snapshot.missed_schedule_count ||
            0),
        0
      );
  
    if (
      criticalOrHighCount >= 2 ||
      missedTotal >= 6
    ) {
      return {
        risk: "Elevated",
  
        message:
          "Recent behavior suggests creator overload may be increasing.",
      };
    }
  
    return {
      risk: "Low",
  
      message:
        "Recent behavior does not currently suggest elevated burnout risk.",
    };
  }
  
  export function getPredictedConsistencyDirection(
    snapshots: any[]
  ) {
    if (snapshots.length < 3) {
      return {
        direction: "Not enough data",
  
        message:
          "More consistency history is needed before forecasting direction.",
      };
    }
  
    const recentSnapshots =
      snapshots.slice(-3);
  
    const first =
      recentSnapshots[0]
        ?.consistency_score || 0;
  
    const last =
      recentSnapshots[
        recentSnapshots.length - 1
      ]?.consistency_score || 0;
  
    if (last > first) {
      return {
        direction: "Improving",
  
        message:
          "Recent consistency appears to be trending upward.",
      };
    }
  
    if (last < first) {
      return {
        direction: "Declining",
  
        message:
          "Recent consistency appears to be trending downward.",
      };
    }
  
    return {
      direction: "Stable",
  
      message:
        "Recent consistency appears mostly stable.",
    };
  }