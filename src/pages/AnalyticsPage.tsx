import { useState } from 'react';
import { Calendar, Filter, TrendingUp } from 'lucide-react';
import {
  BarChart,
  Bar,
  PieChart,
  Pie,
  Cell,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  AreaChart,
  Area
} from 'recharts';
import { useToast } from '../contexts/ToastContext';

const efficiencyTrendsData = [
  { date: 'Jan 1', efficiency: 72 },
  { date: 'Jan 8', efficiency: 75 },
  { date: 'Jan 15', efficiency: 78 },
  { date: 'Jan 22', efficiency: 81 },
  { date: 'Jan 29', efficiency: 84 },
  { date: 'Feb 5', efficiency: 87 },
  { date: 'Feb 12', efficiency: 85 },
];

const timeAllocationData = [
  { name: 'Planning', value: 25, color: '#A6FF00' },
  { name: 'Execution', value: 40, color: '#00D4FF' },
  { name: 'Review', value: 20, color: '#FF6B00' },
  { name: 'Communication', value: 15, color: '#FFD600' },
];

const departmentPerformanceData = [
  { department: 'IT', efficiency: 95 },
  { department: 'Operations', efficiency: 92 },
  { department: 'Sales', efficiency: 89 },
  { department: 'HR', efficiency: 78 },
  { department: 'Finance', efficiency: 85 },
];

interface Correlation {
  id: string;
  title: string;
  description: string;
  confidence: number;
}

interface AnalyticsPageProps {
  onNavigate?: (view: string) => void;
}

export default function WorkflowAnalyticsView({ onNavigate }: AnalyticsPageProps) {
  const { showToast } = useToast();
  const [dateRange, setDateRange] = useState('last30');
  const [selectedDept, setSelectedDept] = useState('all');

  const handleApplyFilters = () => {
    showToast('success', 'Filters Applied', `Date Range: ${dateRange}, Department: ${selectedDept}`);
  };

  const correlations: Correlation[] = [
    {
      id: '1',
      title: 'Task Complexity vs. Completion Time',
      description: 'Complex tasks (8+ subtasks) take 2.3x longer on average',
      confidence: 94,
    },
    {
      id: '2',
      title: 'Team Size vs. Communication Overhead',
      description: 'Teams larger than 8 members show 35% more communication delays',
      confidence: 87,
    },
    {
      id: '3',
      title: 'Approval Steps vs. Efficiency',
      description: 'Each additional approval step reduces efficiency by 12%',
      confidence: 91,
    },
  ];

  return (
    <div className="space-y-6 sm:px-4 md:px-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl sm:text-3xl font-bold text-foreground">Workflow Analytics</h1>
          <p className="text-sm sm:text-base text-muted-foreground mt-1">
            AI-powered analysis of internal workflow patterns and efficiency
          </p>
        </div>
      </div>

      {/* Filters */}
      <div className="bg-card rounded-2xl p-4 sm:p-6 border border-border hover:border-primary/30 transition-all hover:shadow-lg hover:shadow-primary/10">
        <div className="flex flex-col sm:flex-row flex-wrap items-start sm:items-center gap-3 sm:gap-4">
          <div className="flex items-center gap-2 w-full sm:w-auto">
            <Calendar className="h-5 w-5 text-muted-foreground" />
            <select
              value={dateRange}
              onChange={(e) => setDateRange(e.target.value)}
              className="bg-background border border-border rounded-lg px-4 py-2 text-foreground text-sm w-full sm:w-auto focus:outline-none focus:ring-2"
              style={{ '--tw-ring-color': '#A6FF00' } as any}
            >
              <option value="last7">Last 7 days</option>
              <option value="last30">Last 30 days</option>
              <option value="last90">Last 90 days</option>
              <option value="custom">Custom range</option>
            </select>
          </div>

          <div className="flex items-center gap-2 w-full sm:w-auto">
            <Filter className="h-5 w-5 text-muted-foreground" />
            <select
              value={selectedDept}
              onChange={(e) => setSelectedDept(e.target.value)}
              className="bg-background border border-border rounded-lg px-4 py-2 text-foreground text-sm w-full sm:w-auto focus:outline-none focus:ring-2"
              style={{ '--tw-ring-color': '#A6FF00' } as any}
            >
              <option value="all">All Departments</option>
              <option value="it">IT</option>
              <option value="operations">Operations</option>
              <option value="sales">Sales</option>
              <option value="hr">HR</option>
            </select>
          </div>

          <button
            onClick={handleApplyFilters}
            className="w-full sm:w-auto py-2 px-4 rounded-lg text-sm font-semibold bg-primary border border-border text-background hover:opacity-90 transition-all"
          >
            Apply Filters
          </button>
        </div>
      </div>

      {/* Efficiency Trends */}
      <div className="bg-card rounded-2xl p-4 sm:p-6 border border-border hover:border-primary/30 transition-all hover:shadow-lg hover:shadow-primary/10">
        <h3 className="text-lg font-semibold text-foreground mb-4 sm:mb-6">Workflow Efficiency Trends</h3>
        <div className="w-full h-[200px] sm:h-[250px] md:h-[300px]">
          <ResponsiveContainer width="100%" height="100%">
            <AreaChart data={efficiencyTrendsData} margin={{ top: 10, right: 20, left: -10, bottom: 0 }}>
              <defs>
                <linearGradient id="colorEfficiency" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor="#A6FF00" stopOpacity={0.3} />
                  <stop offset="95%" stopColor="#A6FF00" stopOpacity={0} />
                </linearGradient>
              </defs>
              <CartesianGrid strokeDasharray="3 3" stroke="#333" />
              <XAxis dataKey="date" stroke="#666" style={{ fontSize: '12px' }} />
              <YAxis stroke="#666" style={{ fontSize: '12px' }} />
              <Tooltip
                contentStyle={{ backgroundColor: '#202020', border: '1px solid #666', borderRadius: '8px' }}
                labelStyle={{ color: '#fff' }}
              />
              <Area type="monotone" dataKey="efficiency" stroke="#A6FF00" strokeWidth={3} fill="url(#colorEfficiency)" />
            </AreaChart>
          </ResponsiveContainer>
        </div>
      </div>

      {/* Time Allocation & Department Performance */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <div className="bg-card rounded-2xl p-4 sm:p-6 border border-border hover:border-primary/30 transition-all hover:shadow-lg hover:shadow-primary/10">
          <h3 className="text-lg font-semibold text-foreground mb-4 sm:mb-6">Workflow Time Allocation</h3>
          <div className="w-full h-[200px] sm:h-[250px] md:h-[300px]">
            <ResponsiveContainer width="100%" height="100%">
              <PieChart margin={{ top: 0, right: 2, left: 0, bottom: 0 }}>
                <Pie
                  data={timeAllocationData}
                  cx="50%"
                  cy="50%"
                  labelLine={false}
                  label={(props: any) => `${props.name}: ${(props.percent * 100).toFixed(0)}%`}
                  outerRadius={80}
                  fill="#8884d8"
                  dataKey="value"
                >
                  {timeAllocationData.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={entry.color} />
                  ))}
                </Pie>
                <Tooltip
                  contentStyle={{ backgroundColor: '#202020', border: '1px solid #666', borderRadius: '8px' }}
                  labelStyle={{ color: '#fff' }}
                />
              </PieChart>
            </ResponsiveContainer>
          </div>
        </div>

        <div className="bg-card rounded-2xl p-4 sm:p-6 border border-border hover:border-primary/30 transition-all hover:shadow-lg hover:shadow-primary/10">
          <h3 className="text-lg font-semibold text-foreground mb-4 sm:mb-6">Department Workflow Efficiency</h3>
          <div className="w-full h-[200px] sm:h-[250px] md:h-[300px]">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={departmentPerformanceData} layout="vertical" margin={{ top: 10, right: 20, left: -10, bottom: 0 }}>
                <CartesianGrid strokeDasharray="3 3" stroke="#333" />
                <XAxis type="number" stroke="#666" style={{ fontSize: '12px' }} />
                <YAxis dataKey="department" type="category" stroke="#666" style={{ fontSize: '12px' }} width={80} />
                <Tooltip
                  contentStyle={{ backgroundColor: '#202020', border: '1px solid #666', borderRadius: '8px' }}
                  labelStyle={{ color: '#fff' }}
                />
                <Bar dataKey="efficiency" fill="#A6FF00" radius={[0, 8, 8, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>
      </div>

      {/* AI Workflow Correlations */}
      <div className="bg-card rounded-2xl p-4 sm:p-6 border border-border hover:border-primary/30 transition-all hover:shadow-lg hover:shadow-primary/10">
        <div className="flex flex-col sm:flex-row items-start sm:items-center gap-3 mb-4 sm:mb-6">
          {/* <TrendingUp className="h-5 w-5 text-primary flex-shrink-0" /> */}
          <div>
            <h3 className="text-lg font-semibold text-foreground">AI Workflow Correlation Insights</h3>
            <p className="text-sm text-muted-foreground">AI-discovered patterns in workflow dependencies and bottlenecks</p>
          </div>
        </div>

        <div className="space-y-3">
          {correlations.map((correlation) => (
            <div
              key={correlation.id}
              className="bg-background border border-border rounded-xl p-4 hover:border-primary/30 transition-all"
            >
              <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3">
                <div className="flex-1">
                  <h4 className="font-semibold text-foreground mb-2">{correlation.title}</h4>
                  <p className="text-sm text-muted-foreground break-words">{correlation.description}</p>
                </div>
                <div className="text-center flex-shrink-0 mt-2 sm:mt-0">
                  <div className="text-2xl font-bold text-primary">{correlation.confidence}%</div>
                  <div className="text-xs text-muted-foreground">Confidence</div>
                </div>
              </div>
              <div className="mt-3 w-full bg-border rounded-full h-2">
                <div
                  className="bg-primary h-2 rounded-full transition-all duration-500"
                  style={{ width: `${correlation.confidence}%` }}
                ></div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
