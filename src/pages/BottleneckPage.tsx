import { AlertTriangle, Clock, Wrench, Download } from 'lucide-react';
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';
import { useToast } from '../contexts/ToastContext';

const responseTimeData = [
  { time: 'Mon', hr: 2.3, sales: 1.8, ops: 2.1, it: 1.5 },
  { time: 'Tue', hr: 2.5, sales: 1.9, ops: 2.3, it: 1.6 },
  { time: 'Wed', hr: 3.1, sales: 2.2, ops: 2.8, it: 1.8 },
  { time: 'Thu', hr: 2.8, sales: 2.0, ops: 2.5, it: 1.7 },
  { time: 'Fri', hr: 2.4, sales: 1.7, ops: 2.2, it: 1.5 },
];

interface Bottleneck {
  id: string;
  task: string;
  department: string;
  severity: 'high' | 'medium' | 'low';
  duration: string;
  impact: string;
  affected: number;
}

interface DetectionLog {
  id: string;
  timestamp: string;
  event: string;
  status: 'detected' | 'resolved' | 'monitoring';
}

interface BottleneckPageProps {
  onNavigate?: (view: string) => void;
}

export default function BottleneckDetectionView({ onNavigate }: BottleneckPageProps) {
  const { showToast } = useToast();

  const handleExportReport = () => {
    showToast('success', 'Export Started', 'Bottleneck detection report is being generated');
  };

  const handleResolveBottleneck = (bottleneckId: string, task: string) => {
    showToast('success', 'Bottleneck Resolved', `"${task}" has been marked as resolved`);
  };

  const handleApplyOptimization = (suggestion: string) => {
    showToast('success', 'Optimization Applied', `"${suggestion}" has been successfully applied`);
  };

  const bottlenecks: Bottleneck[] = [
    { id: '1', task: 'API Response Delay', department: 'IT', severity: 'high', duration: '2 hours', impact: '23% efficiency drop', affected: 45 },
    { id: '2', task: 'Manual Approval Queue', department: 'HR', severity: 'medium', duration: '4 hours', impact: '15% efficiency drop', affected: 12 },
    { id: '3', task: 'Data Sync Issues', department: 'Operations', severity: 'high', duration: '1 hour', impact: '31% efficiency drop', affected: 28 },
  ];

  const detectionLogs: DetectionLog[] = [
    { id: '1', timestamp: '10:42 AM', event: 'API Response Delay detected in IT department', status: 'detected' },
    { id: '2', timestamp: '09:15 AM', event: 'Manual queue optimization applied to HR workflow', status: 'resolved' },
    { id: '3', timestamp: '08:30 AM', event: 'Monitoring elevated response times in Operations', status: 'monitoring' },
  ];

  const getSeverityColor = (severity: string) => {
    switch (severity) {
      case 'high': return { bg: 'bg-red-900/30', border: 'border-red-500', text: 'text-red-400' };
      case 'medium': return { bg: 'bg-orange-900/30', border: 'border-orange-500', text: 'text-orange-400' };
      case 'low': return { bg: 'bg-yellow-900/30', border: 'border-yellow-500', text: 'text-yellow-400' };
      default: return { bg: 'bg-gray-900/30', border: 'border-gray-500', text: 'text-gray-400' };
    }
  };

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'detected': return 'text-red-400';
      case 'resolved': return 'text-[#A6FF00]';
      case 'monitoring': return 'text-orange-400';
      default: return 'text-gray-400';
    }
  };

  return (
    <div className="space-y-6 sm:px-4 md:px-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl sm:text-3xl font-bold text-foreground">Bottleneck Detection</h1>
          <p className="text-muted-foreground mt-1 text-sm sm:text-base">Real-time workflow issue monitoring and resolution</p>
        </div>
        <button
          onClick={handleExportReport}
          className="bg-primary text-background py-2 px-4 rounded-lg text-sm font-semibold flex items-center gap-2 w-full sm:w-auto hover:opacity-90 transition-all"
        >
          <Download className="h-4 w-4" />
          Export Report
        </button>
      </div>

      {/* Active Bottlenecks */}
      <div className="bg-card rounded-2xl p-4 sm:p-6 border border-border hover:border-primary/30 transition-all hover:shadow-lg hover:shadow-primary/10 overflow-x-auto">
        <div className="flex items-center justify-between mb-4 sm:mb-6">
          <h3 className="text-lg font-semibold text-foreground">Active Bottlenecks</h3>
          <div className="flex items-center gap-2">
            <div className="w-2 h-2 rounded-full bg-red-500 animate-pulse"></div>
            <span className="text-sm text-muted-foreground">{bottlenecks.filter(b => b.severity === 'high').length} Critical</span>
          </div>
        </div>

        <table className="min-w-full">
          <thead>
            <tr className="border-b border-border">
              <th className="text-left py-2 px-2 sm:py-3 sm:px-4 text-sm font-semibold text-muted-foreground">Task</th>
              <th className="text-left py-2 px-2 sm:py-3 sm:px-4 text-sm font-semibold text-muted-foreground">Department</th>
              <th className="text-left py-2 px-2 sm:py-3 sm:px-4 text-sm font-semibold text-muted-foreground">Severity</th>
              <th className="hidden md:table-cell py-2 px-4 text-sm font-semibold text-muted-foreground">Duration</th>
              <th className="hidden md:table-cell py-2 px-4 text-sm font-semibold text-muted-foreground">Impact</th>
              <th className="hidden md:table-cell py-2 px-4 text-sm font-semibold text-muted-foreground">Affected</th>
              <th className="text-left py-2 px-2 sm:py-3 sm:px-4 text-sm font-semibold text-muted-foreground">Action</th>
            </tr>
          </thead>
          <tbody>
            {bottlenecks.map((bottleneck) => {
              const colors = getSeverityColor(bottleneck.severity);
              return (
                <tr key={bottleneck.id} className="border-b border-border hover:bg-[#111A00] transition-colors">
                  <td className="py-2 px-2 sm:py-4 sm:px-4 break-words">
                    <div className="flex items-center gap-2">
                      <AlertTriangle className={`h-4 w-4 ${colors.text}`} />
                      <span className="text-foreground font-medium">{bottleneck.task}</span>
                    </div>
                  </td>
                  <td className="py-2 px-2 sm:py-4 sm:px-4 text-muted-foreground">{bottleneck.department}</td>
                  <td className="py-2 px-2 sm:py-4 sm:px-4">
                    <span className={`text-xs font-medium px-3 py-1 rounded-full ${colors.bg} ${colors.text} uppercase`}>
                      {bottleneck.severity}
                    </span>
                  </td>
                  <td className="hidden md:table-cell py-2 px-4 text-muted-foreground">{bottleneck.duration}</td>
                  <td className="hidden md:table-cell py-2 px-4">
                    <span className={colors.text}>{bottleneck.impact}</span>
                  </td>
                  <td className="hidden md:table-cell py-2 px-4 text-muted-foreground">{bottleneck.affected} tasks</td>
                  <td className="py-2 px-2 sm:py-4 sm:px-4">
                    <button
                      onClick={() => handleResolveBottleneck(bottleneck.id, bottleneck.task)}
                      className="text-primary hover:opacity-90 text-sm font-medium w-full sm:w-auto"
                    >
                      Resolve
                    </button>
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>

      {/* Response Time Tracker */}
      <div className="bg-card rounded-2xl p-4 sm:p-6 border border-border hover:border-primary/30 transition-all hover:shadow-lg hover:shadow-primary/10">
        <h3 className="text-lg font-semibold text-foreground mb-4 sm:mb-6">Response Time Tracker</h3>
        <div className="w-full h-[200px] sm:h-[250px] md:h-[300px]">
          <ResponsiveContainer width="100%" height="100%">
            <LineChart data={responseTimeData} margin={{ top: 10, right: 20, left: -10, bottom: 0 }}>
              <CartesianGrid strokeDasharray="3 3" stroke="#333" />
              <XAxis dataKey="time" stroke="#666" style={{ fontSize: '12px' }} />
              <YAxis stroke="#666" style={{ fontSize: '12px' }} label={{ value: 'Hours', angle: -90, position: 'insideLeft', fill: '#666' }} />
              <Tooltip contentStyle={{ backgroundColor: '#202020', border: '1px solid #666', borderRadius: '8px' }} labelStyle={{ color: '#fff' }} />
              <Line type="monotone" dataKey="hr" stroke="#A6FF00" strokeWidth={2} name="HR" />
              <Line type="monotone" dataKey="sales" stroke="#00D4FF" strokeWidth={2} name="Sales" />
              <Line type="monotone" dataKey="ops" stroke="#FF6B00" strokeWidth={2} name="Operations" />
              <Line type="monotone" dataKey="it" stroke="#FFD600" strokeWidth={2} name="IT" />
            </LineChart>
          </ResponsiveContainer>
        </div>
      </div>

      {/* AI Detection Log & Optimization Suggestions */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Detection Log */}
        <div className="bg-card rounded-2xl p-4 sm:p-6 border border-border hover:border-primary/30 transition-all hover:shadow-lg hover:shadow-primary/10">
          <h3 className="text-lg font-semibold text-foreground mb-4 sm:mb-6">AI Detection Log</h3>
          <div className="space-y-3">
            {detectionLogs.map((log) => (
              <div key={log.id} className="bg-background border border-border rounded-lg p-3 sm:p-4">
                <div className="flex items-start justify-between">
                  <div className="flex-1">
                    <p className="text-sm text-foreground">{log.event}</p>
                    <div className="flex items-center gap-2 mt-2">
                      <Clock className="h-3 w-3 text-muted-foreground" />
                      <span className="text-xs text-muted-foreground">{log.timestamp}</span>
                      <span className={`text-xs font-medium ${getStatusColor(log.status)} uppercase`}>{log.status}</span>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Optimization Suggestions */}
        <div className="bg-card rounded-2xl p-4 sm:p-6 border border-border hover:border-primary/30 transition-all hover:shadow-lg hover:shadow-primary/10">
          <h3 className="text-lg font-semibold text-foreground mb-4 sm:mb-6">Optimization Suggestions</h3>
          <div className="space-y-3">
            {['Enable Parallel Processing', 'Automate Approval Flow'].map((suggestion, idx) => (
              <div key={idx} className="bg-background border border-border rounded-lg p-3 sm:p-4 hover:border-primary/30 transition-all">
                <div className="flex items-start gap-3">
                  <div className="p-2 rounded-lg bg-border">
                    <Wrench className="h-5 w-5 text-primary" />
                  </div>
                  <div className="flex-1">
                    <h4 className="font-semibold text-foreground text-sm">{suggestion}</h4>
                    <p className="text-sm text-muted-foreground mt-1">
                      {suggestion === 'Enable Parallel Processing'
                        ? 'Process API calls concurrently to reduce delay by 65%'
                        : 'Set up auto-approval for routine HR requests'}
                    </p>
                    <button
                      onClick={() => handleApplyOptimization(suggestion)}
                      className="bg-primary text-background mt-3 py-1.5 px-3 rounded-lg text-xs font-semibold w-full sm:w-auto"
                    >
                      Apply Now
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
