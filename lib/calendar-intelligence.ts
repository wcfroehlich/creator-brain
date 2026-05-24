/* =========================
   CONSISTENCY SCORE
========================= */

export function getConsistencyScore(
    calendarEvents: any[]
  ) {
    if (calendarEvents.length === 0) {
      return 0;
    }
  
    const completed = calendarEvents.filter(
      (event) => event.was_completed
    ).length;
  
    return Math.round(
      (completed / calendarEvents.length) * 100
    );
  }
  
  /* =========================
     MISSED SCHEDULE COUNT
  ========================= */
  
  export function getMissedScheduleCount(
    calendarEvents: any[]
  ) {
    const today =
      new Date().toISOString().split("T")[0];
  
    return calendarEvents.filter(
      (event) =>
        !event.was_completed &&
        event.scheduled_date < today
    ).length;
  }
  
  /* =========================
     WORKLOAD PRESSURE
  ========================= */
  
  export function getSchedulePressure(
    calendarEvents: any[],
    availableHours: number
  ) {
    const upcoming = calendarEvents.filter(
      (event) => !event.was_completed
    ).length;
  
    if (availableHours <= 5 && upcoming >= 10) {
      return {
        level: "Critical",
        message:
          "Current schedule may be unrealistic for available creator hours.",
      };
    }
  
    if (upcoming >= 7) {
      return {
        level: "High",
        message:
          "Schedule pressure is increasing.",
      };
    }
  
    if (upcoming >= 4) {
      return {
        level: "Moderate",
        message:
          "Manage workload carefully.",
      };
    }
  
    return {
      level: "Healthy",
      message:
        "Current schedule appears manageable.",
      };
    }
  
  /* =========================
     CREATOR MOMENTUM
  ========================= */
  
  export function getCreatorMomentum(
    consistencyScore: number
  ) {
    if (consistencyScore >= 80) {
      return "Strong Momentum";
    }
  
    if (consistencyScore >= 60) {
      return "Stable Progress";
    }
  
    if (consistencyScore >= 40) {
      return "Inconsistent";
    }
  
    return "Needs Recovery";
  }