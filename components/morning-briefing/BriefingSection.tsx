import type { MorningBriefingListItem } from "@/lib/morning-briefing";

function getToneClass(tone: string) {
  if (tone === "good") return "text-green-400";
  if (tone === "warning") return "text-yellow-400";

  return "text-zinc-400";
}

export default function BriefingSection({
  title,
  items,
}: {
  title: string;
  items: MorningBriefingListItem[];
}) {
  return (
    <section className="border-t border-zinc-800 pt-5">
      <h2 className="text-sm uppercase tracking-widest text-zinc-500 mb-4">
        {title}
      </h2>

      {items.length === 0 ? (
        <p className="text-sm text-zinc-400">
          Nothing urgent here right now.
        </p>
      ) : (
        <div className="space-y-4">
          {items.map((item) => (
            <div key={item.id}>
              <div className="flex items-start justify-between gap-4">
                <p className="font-semibold text-white">
                  {item.title}
                </p>

                <p className={`text-sm ${getToneClass(item.tone)}`}>
                  {item.tone}
                </p>
              </div>

              <p className="text-sm text-zinc-400 mt-1">
                {item.detail}
              </p>
            </div>
          ))}
        </div>
      )}
    </section>
  );
}
