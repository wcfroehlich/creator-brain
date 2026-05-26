import DashboardCard from "@/components/DashboardCard";

type PlatformStatus = {
  platform: string;
  connected: boolean;
};

export default function PlatformStatusCard({
  platformStatus,
}: {
  platformStatus: PlatformStatus[];
}) {
  return (
    <DashboardCard title="Platform Status">
      {platformStatus.length === 0 ? (
        <p className="text-zinc-400">
          No platforms connected yet. Add at least one platform so Creator Brain
          can begin tracking creator context.
        </p>
      ) : (
        <div className="space-y-3">
          {platformStatus.map((platform) => (
            <div
              key={platform.platform}
              className="bg-zinc-950 border border-zinc-800 rounded-xl p-4 flex items-center justify-between"
            >
              <p className="font-semibold text-white">{platform.platform}</p>

              <p
                className={
                  platform.connected
                    ? "text-green-400 text-sm"
                    : "text-zinc-500 text-sm"
                }
              >
                {platform.connected ? "Connected" : "Not connected"}
              </p>
            </div>
          ))}
        </div>
      )}
    </DashboardCard>
  );
}