export default function CreatorBrainInsightsCard({
    insights,
  }: {
    insights: string[];
  }) {
    return (
      <div className="relative overflow-hidden rounded-3xl border border-zinc-800 bg-gradient-to-br from-zinc-950 via-black to-zinc-950 p-8">
  
        {/* Background Glow */}
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_right,rgba(120,119,198,0.15),transparent_35%)] pointer-events-none" />
  
        {/* Header */}
        <div className="relative z-10 flex items-center justify-between mb-8">
  
          <div>
            <p className="text-xs uppercase tracking-[0.3em] text-zinc-500 mb-3">
              Creator Brain
            </p>
  
            <h2 className="text-4xl font-bold text-white">
              Intelligence Feed
            </h2>
          </div>
  
          <div className="h-14 w-14 rounded-2xl bg-white/10 border border-white/10 flex items-center justify-center text-2xl backdrop-blur-sm">
            🧠
          </div>
        </div>
  
        {/* Insights */}
        <div className="relative z-10 space-y-4">
          {insights.map((insight, index) => (
            <div
              key={index}
              className="bg-white/[0.03] border border-white/10 backdrop-blur-sm rounded-2xl p-5 hover:bg-white/[0.05] transition"
            >
              <p className="text-zinc-200 leading-relaxed text-[15px]">
                {insight}
              </p>
            </div>
          ))}
        </div>
  
        {/* Footer */}
        <div className="relative z-10 mt-8 flex items-center justify-between border-t border-white/10 pt-5">
  
          <p className="text-sm text-zinc-500">
            Cross-platform creator intelligence analysis
          </p>
  
          <div className="flex items-center gap-2 text-sm text-green-400">
            <div className="h-2 w-2 rounded-full bg-green-400 animate-pulse" />
  
            Active
          </div>
        </div>
      </div>
    );
  }