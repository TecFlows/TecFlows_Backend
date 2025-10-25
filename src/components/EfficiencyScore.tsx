export default function EfficiencyScore({ score }: { score: number }) {
  const circumference = 2 * Math.PI * 70;
  const strokeDashoffset = circumference - (score / 100) * circumference;

  const getScoreColor = (score: number) => {
    if (score >= 80) return '#A6FF00';
    if (score >= 60) return '#FFA500';
    return '#FF4444';
  };

  return (
    <div className="bg-card rounded-2xl p-6 border border-border hover:border-primary/30 transition-all hover:shadow-lg hover:shadow-primary/10">
      <h3 className="text-lg font-semibold text-foreground mb-6">Real-Time Efficiency Score</h3>

      <div className="flex items-center justify-center">
        <div className="relative">
          <svg className="transform -rotate-90 w-48 h-48">
            <circle
              cx="96"
              cy="96"
              r="70"
              stroke="#333"
              strokeWidth="12"
              fill="none"
            />
            <circle
              cx="96"
              cy="96"
              r="70"
              stroke={getScoreColor(score)}
              strokeWidth="12"
              fill="none"
              strokeDasharray={circumference}
              strokeDashoffset={strokeDashoffset}
              className="transition-all duration-1000 ease-out"
              strokeLinecap="round"
            />
          </svg>
          <div className="absolute inset-0 flex flex-col items-center justify-center">
            <span className="text-5xl font-bold text-foreground">{score}</span>
            <span className="text-sm text-muted-foreground mt-1">Overall Score</span>
          </div>
        </div>
      </div>

      <div className="mt-6 grid grid-cols-1 md:grid-cols-3 gap-4">
        <div className="text-center">
          <div className="text-2xl font-bold text-foreground">94</div>
          <div className="text-xs text-muted-foreground mt-1">Performance</div>
        </div>
        <div className="text-center">
          <div className="text-2xl font-bold text-foreground">81</div>
          <div className="text-xs text-muted-foreground mt-1">Quality</div>
        </div>
        <div className="text-center">
          <div className="text-2xl font-bold text-foreground">76</div>
          <div className="text-xs text-muted-foreground mt-1">Speed</div>
        </div>
      </div>
    </div>
  );
}
