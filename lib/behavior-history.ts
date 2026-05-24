export function getAverageConsistency(
    snapshots: any[]
  ) {
    if (snapshots.length === 0) {
      return 0;
    }
  
    const total = snapshots.reduce(
      (sum, snapshot) =>
        sum + snapshot.consistency_score,
      0
    );
  
    return Math.round(total / snapshots.length);
  }
  
  export function getMomentumTrend(
    snapshots: any[]
  ) {
    if (snapshots.length < 2) {
      return "Not enough data";
    }
  
    const latest =
      snapshots[snapshots.length - 1];
  
    const previous =
      snapshots[snapshots.length - 2];
  
    if (
      latest.consistency_score >
      previous.consistency_score
    ) {
      return "Improving";
    }
  
    if (
      latest.consistency_score <
      previous.consistency_score
    ) {
      return "Declining";
    }
  
    return "Stable";
  }
  
  export function getBurnoutTrend(
    snapshots: any[]
  ) {
    const criticalCount = snapshots.filter(
      (snapshot) =>
        snapshot.pressure_level ===
        "Critical"
    ).length;
  
    if (criticalCount >= 5) {
      return "High Burnout Trend";
    }
  
    if (criticalCount >= 2) {
      return "Moderate Burnout Trend";
    }
  
    return "Stable";
  }