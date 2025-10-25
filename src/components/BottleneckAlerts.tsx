import { AlertTriangle, Clock, TrendingUp } from 'lucide-react';
import { useToast } from '../contexts/ToastContext';

interface Bottleneck {
  id: string;
  title: string;
  severity: 'high' | 'medium' | 'low';
  description: string;
  detectedAt: string;
  impact: string;
}

interface BottleneckAlertsProps {
  onNavigate?: (view: string) => void;
}

export default function BottleneckAlerts({ onNavigate }: BottleneckAlertsProps) {
  const { showToast } = useToast();

  const handleViewAllBottlenecks = () => {
    showToast(
      'info',
      'Bottleneck Analysis',
      'Found 4 active bottlenecks: 2 critical, 1 medium, 1 low priority. Detailed analysis available.'
    );
  };

  const bottlenecks: Bottleneck[] = [
    {
      id: '1',
      title: 'API Response Delay',
      severity: 'high',
      description: 'External API calls taking 3x longer than baseline',
      detectedAt: '5 min ago',
      impact: '23% efficiency drop',
    },
    {
      id: '2',
      title: 'Manual Approval Queue',
      severity: 'medium',
      description: 'Pending approvals causing workflow delays',
      detectedAt: '12 min ago',
      impact: '15% efficiency drop',
    },
    {
      id: '3',
      title: 'Data Sync Issues',
      severity: 'high',
      description: 'Database synchronization failures detected',
      detectedAt: '18 min ago',
      impact: '31% efficiency drop',
    },
    {
      id: '4',
      title: 'Resource Allocation',
      severity: 'low',
      description: 'Uneven task distribution across teams',
      detectedAt: '25 min ago',
      impact: '8% efficiency drop',
    },
  ];

  const getSeverityColor = (severity: string) => {
    switch (severity) {
      case 'high':
        return { bg: 'bg-red-900/30', border: 'border-red-500', text: 'text-red-400' };
      case 'medium':
        return { bg: 'bg-orange-900/30', border: 'border-orange-500', text: 'text-orange-400' };
      case 'low':
        return { bg: 'bg-yellow-900/30', border: 'border-yellow-500', text: 'text-yellow-400' };
      default:
        return { bg: 'bg-gray-900/30', border: 'border-gray-500', text: 'text-gray-400' };
    }
  };

  return (
    <div className="bg-card rounded-2xl p-4 sm:p-6 border border-border hover:border-primary/30 transition-all hover:shadow-lg hover:shadow-primary/10">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2 mb-4 sm:mb-6">
        <h3 className="text-lg font-semibold text-foreground">
          Bottleneck Detection
        </h3>
        <div className="flex items-center gap-2 text-xs sm:text-sm">
          <div className="w-2 h-2 rounded-full bg-red-500 animate-pulse"></div>
          <span className="text-muted-foreground">
            {bottlenecks.filter((b) => b.severity === 'high').length} Critical
          </span>
        </div>
      </div>

      {/* Bottleneck List */}
      <div className="space-y-3 sm:space-y-4">
        {bottlenecks.map((bottleneck) => {
          const colors = getSeverityColor(bottleneck.severity);
          return (
            <div
              key={bottleneck.id}
              className={`${colors.bg} border ${colors.border} rounded-xl p-3 sm:p-4 hover:scale-[1.02] transition-transform cursor-pointer`}
            >
              <div className="flex items-start gap-3 sm:gap-4">
                <div className={`p-2 rounded-lg flex-shrink-0 ${colors.bg}`}>
                  <AlertTriangle className={`h-4 w-4 sm:h-5 sm:w-5 ${colors.text}`} />
                </div>
                <div className="flex-1 min-w-0">
                  <div className="flex flex-wrap items-start justify-between gap-2">
                    <h4 className="font-semibold text-foreground text-sm sm:text-base break-words">
                      {bottleneck.title}
                    </h4>
                    <span
                      className={`text-[10px] sm:text-xs font-medium ${colors.text} uppercase px-2 py-1 rounded ${colors.bg} flex-shrink-0`}
                    >
                      {bottleneck.severity}
                    </span>
                  </div>
                  <p className="text-xs sm:text-sm text-muted-foreground mt-1 break-words">
                    {bottleneck.description}
                  </p>
                  <div className="flex flex-wrap items-center gap-3 sm:gap-4 mt-3 text-[10px] sm:text-xs text-muted-foreground">
                    <div className="flex items-center gap-1">
                      <Clock className="h-3 w-3" />
                      <span>{bottleneck.detectedAt}</span>
                    </div>
                    <div className="flex items-center gap-1">
                      <TrendingUp className="h-3 w-3" />
                      <span className={colors.text}>{bottleneck.impact}</span>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          );
        })}
      </div>

      {/* View All Button */}
      <button
        onClick={handleViewAllBottlenecks}
        className="w-full mt-5 sm:mt-6 py-2 sm:py-2.5 px-4 rounded-lg text-xs sm:text-sm font-semibold transition-all hover:opacity-90 bg-primary text-background"
      >
        View All Bottlenecks
      </button>
    </div>
  );
}
