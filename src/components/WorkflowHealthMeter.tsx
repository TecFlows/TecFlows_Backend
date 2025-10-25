export default function WorkflowHealthMeter({ health }: { health: number }) {
  const getHealthColor = (health: number) => {
    if (health >= 80) return '#A6FF00';
    if (health >= 60) return '#FFA500';
    return '#FF4444';
  };

  const getHealthLabel = (health: number) => {
    if (health >= 80) return 'Optimized';
    if (health >= 60) return 'Moderate';
    return 'Bottleneck Detected';
  };

  const angle = (health / 100) * 180;
  const rotation = -90 + angle;

  return (
    <div className="bg-card rounded-2xl p-6 border border-border hover:border-primary/30 transition-all hover:shadow-lg hover:shadow-primary/10">
      <h3 className="text-lg font-semibold text-foreground mb-6">Workflow Health Meter</h3>

      <div className="flex flex-col items-center">
        <div className="relative md:w-64 w-52 h-32">
          <svg viewBox="0 0 200 100" className="w-full h-full">
            <path
              d="M 20 90 A 80 80 0 0 1 180 90"
              fill="none"
              stroke="#333"
              strokeWidth="20"
              strokeLinecap="round"
            />
            <path
              d="M 20 90 A 80 80 0 0 1 180 90"
              fill="none"
              stroke={getHealthColor(health)}
              strokeWidth="20"
              strokeLinecap="round"
              strokeDasharray={`${(health / 100) * 251.2} 251.2`}
              className="transition-all duration-1000"
            />
            <circle cx="100" cy="90" r="8" fill="#333" />
            <line
              x1="100"
              y1="90"
              x2="100"
              y2="30"
              stroke={getHealthColor(health)}
              strokeWidth="3"
              strokeLinecap="round"
              transform={`rotate(${rotation} 100 90)`}
              className="transition-all duration-1000"
            />
          </svg>
        </div>

        <div className="text-center mt-4">
          <div className="text-4xl font-bold text-foreground">{health}%</div>
          <div
            className="text-sm font-semibold mt-1"
            style={{ color: getHealthColor(health) }}
          >
            {getHealthLabel(health)}
          </div>
        </div>

        <div className="w-full mt-6 grid grid-cols-1 md:grid-cols-3 gap-4 text-center">
          <div>
            <div className="text-xs text-muted-foreground mb-1">Active Tasks</div>
            <div className="text-lg font-bold text-foreground">124</div>
          </div>
          <div>
            <div className="text-xs text-muted-foreground mb-1">Delayed</div>
            <div className="text-lg font-bold text-red-400">8</div>
          </div>
          <div>
            <div className="text-xs text-muted-foreground mb-1">Optimized</div>
            <div className="text-lg font-bold text-primary">116</div>
          </div>
        </div>
      </div>
    </div>
  );
}