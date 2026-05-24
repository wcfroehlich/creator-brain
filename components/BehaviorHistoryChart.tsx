type BehaviorHistoryChartProps = {
    snapshots: any[];
  
    dataKey: string;
  
    title: string;
  
    color?: string;
  };
  
  export default function BehaviorHistoryChart({
    snapshots,
    dataKey,
    title,
    color = "bg-white",
  }: BehaviorHistoryChartProps) {
    const recentSnapshots = snapshots.slice(-10);
  
    const maxValue = Math.max(
      ...recentSnapshots.map(
        (snapshot) => snapshot[dataKey] || 0
      ),
      1
    );
  
    return (
      <div className="bg-zinc-950 border border-zinc-800 rounded-2xl p-5">
  
        <div className="mb-4">
  
          <h3 className="text-lg font-bold text-white">
            {title}
          </h3>
  
        </div>
  
        <div className="flex items-end gap-2 h-40">
  
          {recentSnapshots.map(
            (snapshot, index) => {
              const value =
                snapshot[dataKey] || 0;
  
              const heightPercent =
                (value / maxValue) * 100;
  
              return (
                <div
                  key={index}
                  className="flex-1 flex flex-col items-center gap-2"
                >
  
                  <div
                    className={`${color} w-full rounded-t-lg transition-all`}
                    style={{
                      height: `${heightPercent}%`,
                      minHeight: "6px",
                    }}
                  />
  
                  <p className="text-[10px] text-zinc-500">
                    {value}
                  </p>
  
                </div>
              );
            }
          )}
  
        </div>
  
      </div>
    );
  }