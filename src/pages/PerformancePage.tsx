import { useState } from 'react';
import { Activity, Clock, Users, Target, TrendingUp } from 'lucide-react';
import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
} from 'recharts';
import AnalyticsCharts from '../components/AnalyticsCharts';
import DepartmentAnalytics from '../components/DepartmentAnalytics';
import { useToast } from '../contexts/ToastContext';

const performanceData = [
  { time: '9AM', efficiency: 65, throughput: 45 },
  { time: '10AM', efficiency: 72, throughput: 52 },
  { time: '11AM', efficiency: 85, throughput: 68 },
  { time: '12PM', efficiency: 78, throughput: 61 },
  { time: '1PM', efficiency: 70, throughput: 55 },
  { time: '2PM', efficiency: 92, throughput: 78 },
  { time: '3PM', efficiency: 88, throughput: 72 },
  { time: '4PM', efficiency: 95, throughput: 82 },
];

interface PerformancePageProps {
  onNavigate?: (view: string) => void;
}

export default function PerformancePage({ onNavigate }: PerformancePageProps) {
  const { showToast } = useToast();
  const [timeRange, setTimeRange] = useState('today');

  const handleTimeRangeChange = (range: string) => {
    setTimeRange(range);
    showToast('info', 'Time Range Updated', `Performance data updated for: ${range}`);
  };

  return (
    <div className="space-y-6 sm:px-4 md:px-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3">
        <div>
          <h1 className="text-2xl sm:text-3xl font-bold text-foreground">
            Workflow Performance
          </h1>
          <p className="text-sm sm:text-base text-muted-foreground mt-1">
            Real-time workflow execution monitoring and bottleneck detection
          </p>
        </div>
        <select
          value={timeRange}
          onChange={(e) => handleTimeRangeChange(e.target.value)}
          className="bg-card border border-border rounded-lg px-3 py-2 text-foreground text-sm focus:outline-none focus:ring-2 focus:ring-primary w-full sm:w-auto"
        >
          <option value="today">Today</option>
          <option value="week">This Week</option>
          <option value="month">This Month</option>
        </select>
      </div>

      {/* Performance KPIs */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6">
        {[
          {
            icon: <Activity className="h-5 w-5 text-primary" />,
            value: '94%',
            label: 'Workflow Efficiency',
            change: '+12% from last week',
          },
          {
            icon: <Clock className="h-5 w-5 text-primary" />,
            value: '2.1h',
            label: 'Avg Workflow Time',
            change: '-18% improvement',
          },
          {
            icon: <Users className="h-5 w-5 text-primary" />,
            value: '89%',
            label: 'Workflow Utilization',
            change: '+7% from target',
          },
          {
            icon: <Target className="h-5 w-5 text-primary" />,
            value: '1,247',
            label: 'Workflow Steps Completed',
            change: '+23% this month',
          },
        ].map((item, i) => (
          <div
            key={i}
            className="bg-card rounded-2xl p-4 sm:p-6 border border-border hover:border-primary/30 transition-all hover:shadow-lg hover:shadow-primary/10"
          >
            <div className="flex items-center gap-3 mb-4">
              <div className="p-2 rounded-lg bg-border">{item.icon}</div>
              <div>
                <div className="text-xl sm:text-2xl font-bold text-foreground">{item.value}</div>
                <div className="text-sm text-muted-foreground">{item.label}</div>
              </div>
            </div>
            <div className="text-xs text-primary">{item.change}</div>
          </div>
        ))}
      </div>

      {/* Real-time Performance Chart */}
      <div className="bg-card rounded-2xl p-4 sm:p-6 border border-border hover:border-primary/30 transition-all hover:shadow-lg hover:shadow-primary/10">
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2 mb-4 sm:mb-6">
          <div className="flex items-center gap-2">
            {/* <TrendingUp className="h-5 w-5 text-primary hidden sm:block" /> */}
            <div>
              <h3 className="text-lg font-semibold text-foreground">
                Real-time Workflow Performance
              </h3>
              <p className="text-xs sm:text-sm text-muted-foreground">
                Workflow efficiency and throughput patterns throughout the day
              </p>
            </div>
          </div>
        </div>

        <div className="w-full h-[200px] sm:h-[250px] md:h-[300px]">
          <ResponsiveContainer width="100%" height="100%">
            <LineChart data={performanceData} margin={{ top: 10, right: 20, left: -10, bottom: 0 }}>
              <CartesianGrid strokeDasharray="3 3" stroke="#333" />
              <XAxis dataKey="time" stroke="#666" style={{ fontSize: '12px' }} />
              <YAxis stroke="#666" style={{ fontSize: '12px' }} />
              <Tooltip
                contentStyle={{
                  backgroundColor: '#202020',
                  border: '1px solid #666',
                  borderRadius: '8px',
                }}
                labelStyle={{ color: '#fff' }}
              />
              <Line
                type="monotone"
                dataKey="efficiency"
                stroke="#A6FF00"
                strokeWidth={3}
                dot={{ fill: '#A6FF00', r: 3 }}
              />
              <Line
                type="monotone"
                dataKey="throughput"
                stroke="#00D4FF"
                strokeWidth={3}
                dot={{ fill: '#00D4FF', r: 3 }}
              />
            </LineChart>
          </ResponsiveContainer>
        </div>
      </div>

      {/* Workflow Performance Charts */}
      <div className="w-full overflow-x-auto">
        <AnalyticsCharts />
      </div>

      {/* Department Performance Analytics */}
      <div className="w-full overflow-x-auto">
        <DepartmentAnalytics />
      </div>
    </div>
  );
}
