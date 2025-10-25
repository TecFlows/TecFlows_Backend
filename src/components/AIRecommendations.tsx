import { Sparkles, TrendingUp, Zap, Target } from 'lucide-react';
import { useToast } from '../contexts/ToastContext';

interface Recommendation {
  id: string;
  title: string;
  description: string;
  impact: string;
  icon: any;
  category: string;
}

interface AIRecommendationsProps {
  onNavigate?: (view: string) => void;
}

export default function AIRecommendations({ onNavigate }: AIRecommendationsProps) {
  const { showToast } = useToast();

  const handleGenerateInsights = () => {
    showToast(
      'success',
      'AI Analysis Complete',
      'Generated 3 new optimization recommendations based on recent workflow data'
    );
  };

  const recommendations: Recommendation[] = [
    {
      id: '1',
      title: 'Automate Data Collection',
      description:
        'Implement automated data collection to reduce manual entry time by 67%',
      impact: '+23% efficiency',
      icon: Zap,
      category: 'Automation',
    },
    {
      id: '2',
      title: 'Optimize API Calls',
      description:
        'Batch API requests during off-peak hours to improve response time',
      impact: '+18% speed',
      icon: Sparkles,
      category: 'Performance',
    },
    {
      id: '3',
      title: 'Parallel Processing',
      description:
        'Enable parallel task execution for independent workflow stages',
      impact: '+31% throughput',
      icon: TrendingUp,
      category: 'Optimization',
    },
    {
      id: '4',
      title: 'Resource Reallocation',
      description:
        'Redistribute team resources based on workload analysis',
      impact: '+15% capacity',
      icon: Target,
      category: 'Resource Management',
    },
  ];

  return (
    <div className="bg-card rounded-2xl p-4 sm:p-6 border border-border hover:border-primary/30 transition-all hover:shadow-lg hover:shadow-primary/10">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2 sm:gap-3 mb-4 sm:mb-6">
        <div>
          <h3 className="text-lg font-semibold text-foreground">
            AI-Powered Recommendations
          </h3>
          <p className="text-xs sm:text-sm text-muted-foreground">
            Intelligent insights to optimize your workflow
          </p>
        </div>
      </div>

      {/* Recommendations list */}
      <div className="space-y-3">
        {recommendations.map((rec) => {
          const Icon = rec.icon || Sparkles;
          return (
            <div
              key={rec.id}
              className="bg-background border border-border rounded-xl p-3 sm:p-4 hover:border-primary/10 hover:shadow-lg hover:shadow-primary/10 transition-all group"
            >
              <div className="flex flex-col sm:flex-row sm:items-start gap-3 sm:gap-4">
                {/* Icon */}
                <div className="p-2 sm:p-3 rounded-lg bg-card group-hover:bg-primary/10 transition-colors flex-shrink-0 self-start">
                  <Icon className="h-5 w-5 sm:h-6 sm:w-6 text-primary" />
                </div>

                {/* Text */}
                <div className="flex-1 min-w-0">
                  <div className="flex flex-col sm:flex-row sm:items-start sm:justify-between gap-2">
                    <h4 className="font-semibold text-sm sm:text-base text-foreground group-hover:text-primary transition-colors leading-snug">
                      {rec.title}
                    </h4>
                    <span className="text-[10px] sm:text-xs font-medium px-2 py-1 rounded bg-primary/10 text-primary flex-shrink-0 text-center">
                      {rec.category}
                    </span>
                  </div>
                  <p className="text-xs sm:text-sm text-muted-foreground mt-2 leading-relaxed">
                    {rec.description}
                  </p>
                  <div className="flex items-center gap-2 mt-3">
                    <div className="text-[10px] sm:text-xs font-semibold px-2 py-1 rounded bg-primary text-card">
                      {rec.impact}
                    </div>
                  </div>
                </div>
              </div>
            </div>
          );
        })}
      </div>

      {/* Button */}
      <button
        onClick={handleGenerateInsights}
        className="bg-primary text-background w-full mt-4 py-2.5 sm:py-3 px-3 sm:px-4 rounded-lg text-sm sm:text-base font-semibold transition-all hover:opacity-90 flex items-center justify-center gap-2"
      >
        Generate More Insights
      </button>
    </div>
  );
}
