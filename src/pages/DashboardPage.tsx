import EfficiencyScore from '../components/EfficiencyScore';
import BottleneckAlerts from '../components/BottleneckAlerts';
import AIRecommendations from '../components/AIRecommendations';
import QuickNavigationTiles from '../components/QuickNavigationTiles';
import WorkflowHealthMeter from '../components/WorkflowHealthMeter';
import WorkflowPerformance from '../components/WorkflowPerformance';

interface DashboardPageProps {
  onNavigate?: (view: string) => void;
}

export default function DashboardPage({ onNavigate }: DashboardPageProps) {
  const handleNavigate = (view: string) => {
    onNavigate?.(view);
  };

  return (
    <div className="space-y-8 sm:px-4 md:px-6">
      {/* Header Section */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2">
        <div>
          <h1 className="text-2xl sm:text-3xl font-bold text-foreground">
            Dashboard Overview
          </h1>
          <p className="text-muted-foreground mt-1 text-sm sm:text-base">
            Real-time workflow analytics and insights
          </p>
        </div>
        {/* Optional Timestamp */}
        {/* <div className="text-right">
          <div className="text-xs text-gray-400">Last updated</div>
          <div className="text-foreground font-semibold text-sm">Just now</div>
        </div> */}
      </div>

      {/* Section 1: Quick Navigation */}
      <div className="w-full">
        <QuickNavigationTiles onNavigate={handleNavigate} />
      </div>

      {/* Section 2 & 3: Efficiency Score and Health Meter */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <EfficiencyScore score={84} />
        <WorkflowHealthMeter health={84} />
      </div>

      {/* Section 4 & 5: Bottleneck Alerts and AI Recommendations */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <BottleneckAlerts onNavigate={handleNavigate} />
        <AIRecommendations onNavigate={handleNavigate} />
      </div>

      {/* Section 6: Workflow Performance */}
      <div className="w-full">
        <WorkflowPerformance />
      </div>
    </div>
  );
}
