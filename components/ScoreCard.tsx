type ScoreCardProps = {
    title: string;
    score: number;
    feedback: string;
    color: string;
  };
  
  export default function ScoreCard({
    title,
    score,
    feedback,
    color,
  }: ScoreCardProps) {
    return (
      <div className="bg-zinc-900 rounded-2xl p-6 border border-zinc-800">
        <h2 className="text-xl font-semibold mb-2">{title}</h2>
  
        <p className={`text-5xl font-bold ${color}`}>
          {score}
        </p>
  
        <p className="text-zinc-400 mt-2">
          {feedback}
        </p>
      </div>
    );
  }