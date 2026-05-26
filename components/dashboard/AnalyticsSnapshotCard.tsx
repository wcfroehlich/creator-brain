import DashboardCard from "@/components/DashboardCard";

type Metric = {
  id: string;
  platform: string;
  metric_type: string;
  metric_value: number;
};

function getLatestMetric(
  metrics: Metric[],
  metricType: string,
  fallback: string
) {
  const metric = metrics.find(
    (item) => item.metric_type === metricType
  );

  if (!metric) return fallback;

  return String(metric.metric_value);
}

export default function AnalyticsSnapshotCard({
  metrics,
}: {
  metrics: Metric[];
}) {
  const views = getLatestMetric(metrics, "views", "0");

  const engagement = getLatestMetric(
    metrics,
    "engagement",
    "0"
  );

  const retention = getLatestMetric(
    metrics,
    "retention",
    "0"
  );

  const followers = getLatestMetric(
    metrics,
    "followers",
    "0"
  );

  return (
    <DashboardCard title="Analytics Snapshot">
      <div className="grid grid-cols-2 gap-4">
        <div className="bg-zinc-950 border border-zinc-800 rounded-xl p-4">
          <p className="text-sm text-zinc-500">
            Views
          </p>

          <p className="text-3xl font-bold text-white">
            {views}
          </p>
        </div>

        <div className="bg-zinc-950 border border-zinc-800 rounded-xl p-4">
          <p className="text-sm text-zinc-500">
            Engagement
          </p>

          <p className="text-3xl font-bold text-white">
            {engagement}
          </p>
        </div>

        <div className="bg-zinc-950 border border-zinc-800 rounded-xl p-4">
          <p className="text-sm text-zinc-500">
            Retention
          </p>

          <p className="text-3xl font-bold text-white">
            {retention}
          </p>
        </div>

        <div className="bg-zinc-950 border border-zinc-800 rounded-xl p-4">
          <p className="text-sm text-zinc-500">
            Followers
          </p>

          <p className="text-3xl font-bold text-white">
            {followers}
          </p>
        </div>
      </div>
    </DashboardCard>
  );
}