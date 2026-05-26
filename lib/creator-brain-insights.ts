type ContentItem = {
    id: string;
    title: string;
    status: string;
    priority: string;
    dueDate: string;
  };
  
  type ConnectedPlatform = {
    id: string;
    platform: string;
    is_connected: boolean;
  };
  
  type Metric = {
    id: string;
    platform: string;
    metric_type: string;
    metric_value: number;
  };
  
  export function generateCreatorBrainInsights({
    items,
    metrics,
    connectedPlatforms,
    assessment,
  }: {
    items: ContentItem[];
  
    metrics: Metric[];
  
    connectedPlatforms: ConnectedPlatform[];
  
    assessment: any;
  }) {
    const insights: string[] = [];
  
    /* =========================
       CONTENT PRESSURE
    ========================= */
  
    const overdueItems = items.filter(
      (item) =>
        item.dueDate &&
        item.status !== "Posted" &&
        item.dueDate < new Date().toISOString().split("T")[0]
    );
  
    if (overdueItems.length >= 3) {
      insights.push(
        "You have multiple overdue content items. Creator pressure is beginning to stack."
      );
    }
  
    /* =========================
       HIGH PRIORITY LOAD
    ========================= */
  
    const highPriorityItems = items.filter(
      (item) =>
        item.priority === "High" &&
        item.status !== "Posted"
    );
  
    if (highPriorityItems.length >= 3) {
      insights.push(
        "Your workflow currently contains several high-priority items competing for attention."
      );
    }
  
    /* =========================
       SCHEDULING CONSISTENCY
    ========================= */
  
    const scheduledItems = items.filter(
      (item) => item.status === "Scheduled"
    );
  
    if (scheduledItems.length === 0) {
      insights.push(
        "You currently have no scheduled content. Publishing consistency may weaken soon."
      );
    }
  
    if (scheduledItems.length >= 5) {
      insights.push(
        "Your scheduling pipeline looks healthy and prepared."
      );
    }
  
    /* =========================
       PLATFORM CONNECTIONS
    ========================= */
  
    if (connectedPlatforms.length === 0) {
      insights.push(
        "No creator platforms are connected yet. Creator Brain has limited context."
      );
    }
  
    if (connectedPlatforms.length >= 3) {
      insights.push(
        "Your creator ecosystem is expanding across multiple connected platforms."
      );
    }
  
    /* =========================
       ANALYTICS SIGNALS
    ========================= */
  
    const viewsMetric = metrics.find(
      (metric) => metric.metric_type === "views"
    );
  
    const engagementMetric = metrics.find(
      (metric) => metric.metric_type === "engagement"
    );
  
    const retentionMetric = metrics.find(
      (metric) => metric.metric_type === "retention"
    );
  
    if (
      viewsMetric &&
      viewsMetric.metric_value > 10000
    ) {
      insights.push(
        "Your recent view metrics suggest increasing audience reach."
      );
    }
  
    if (
      engagementMetric &&
      engagementMetric.metric_value < 5
    ) {
      insights.push(
        "Engagement appears weaker than ideal. Consider stronger hooks or calls to action."
      );
    }
  
    if (
      retentionMetric &&
      retentionMetric.metric_value > 30
    ) {
      insights.push(
        "Retention metrics indicate strong viewer attention."
      );
    }
  
    /* =========================
       CREATOR STATE
    ========================= */
  
    if (assessment?.creator_type) {
      insights.push(
        `Creator Brain is currently optimizing for a ${assessment.creator_type} creator workflow.`
      );
    }
  
    /* =========================
       FALLBACK
    ========================= */
  
    if (insights.length === 0) {
      insights.push(
        "Creator Brain is still gathering enough data to identify meaningful creator patterns."
      );
    }
  
    return insights;
  }