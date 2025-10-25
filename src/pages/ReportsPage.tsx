import { useState } from 'react';
import { FileText, Download, Eye, Clock } from 'lucide-react';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';
import ExportReports from '../components/ExportReports';
import { useToast } from '../contexts/ToastContext';

const previewData = [
  { metric: 'Efficiency', value: 84 },
  { metric: 'Completion', value: 92 },
  { metric: 'Quality', value: 88 },
  { metric: 'Speed', value: 76 },
];

interface ReportHistory {
  id: string;
  name: string;
  type: string;
  date: string;
  size: string;
}

interface ReportsPageProps {
  onNavigate?: (view: string) => void;
}

export default function ReportsView({ onNavigate }: ReportsPageProps) {
  const { showToast } = useToast();
  const [reportType, setReportType] = useState('comprehensive');
  const [dateRange, setDateRange] = useState('last30');
  const [department, setDepartment] = useState('all');

  const handlePreviewReport = () => {
    showToast(
      'info',
      'Report Preview',
      `Generating ${reportType} report for ${dateRange} - ${department} department(s)`
    );
  };

  const handleExportReport = (format: string) => {
    showToast('success', 'Export Started', `Report is being exported as ${format.toUpperCase()}`);
  };

  const handleDownloadHistory = (reportName: string) => {
    showToast('success', 'Download Started', `Downloading: ${reportName}`);
  };

  const reportHistory: ReportHistory[] = [
    { id: '1', name: 'Monthly Workflow Analysis - October 2025', type: 'Comprehensive', date: 'Oct 13, 2025', size: '3.2 MB' },
    { id: '2', name: 'Weekly Performance Report', type: 'Performance', date: 'Oct 12, 2025', size: '1.8 MB' },
    { id: '3', name: 'Bottleneck Analysis - IT Department', type: 'Bottleneck', date: 'Oct 10, 2025', size: '2.1 MB' },
    { id: '4', name: 'Q3 2025 Efficiency Trends', type: 'Analytics', date: 'Oct 1, 2025', size: '4.5 MB' },
  ];

  const aiSummary = `Based on the last 30 days of workflow data across all departments, overall efficiency has improved by 12% compared to the previous period. Key achievements include a 23% reduction in API response delays and 18% faster task completion in the Sales department. However, the HR department shows a 8% increase in approval queue times, suggesting the need for workflow optimization. The IT department maintains the highest efficiency at 95%, while automated data collection has reduced manual entry time by 67%.`;

  return (
    <div className="space-y-6 sm:px-4 md:px-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3">
        <div>
          <h1 className="text-2xl sm:text-3xl font-bold text-foreground">Reports</h1>
          <p className="text-muted-foreground mt-1 text-sm sm:text-base">
            Generate and export workflow intelligence reports
          </p>
        </div>
      </div>

      {/* Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Report Builder */}
        <div className="lg:col-span-1 bg-card rounded-2xl p-4 sm:p-6 border border-border hover:border-primary/30 transition-all hover:shadow-lg hover:shadow-primary/10">
          <h3 className="text-lg font-semibold text-foreground mb-6">Report Builder</h3>
          <div className="space-y-4">
            {/* Report Type */}
            <div>
              <label className="block text-sm font-medium text-muted-foreground mb-2">Report Type</label>
              <select
                value={reportType}
                onChange={(e) => setReportType(e.target.value)}
                className="w-full bg-background border border-border rounded-lg px-4 py-2 text-foreground text-sm focus:outline-none focus:ring-2"
                style={{ '--tw-ring-color': '#A6FF00' } as any}
              >
                <option value="comprehensive">Comprehensive Analysis</option>
                <option value="performance">Performance Metrics</option>
                <option value="bottleneck">Bottleneck Analysis</option>
                <option value="efficiency">Efficiency Trends</option>
                <option value="department">Department Comparison</option>
              </select>
            </div>

            {/* Date Range */}
            <div>
              <label className="block text-sm font-medium text-muted-foreground mb-2">Date Range</label>
              <select
                value={dateRange}
                onChange={(e) => setDateRange(e.target.value)}
                className="w-full bg-background border border-border rounded-lg px-4 py-2 text-foreground text-sm focus:outline-none focus:ring-2"
                style={{ '--tw-ring-color': '#A6FF00' } as any}
              >
                <option value="last7">Last 7 days</option>
                <option value="last30">Last 30 days</option>
                <option value="last90">Last 90 days</option>
                <option value="custom">Custom range</option>
              </select>
            </div>

            {/* Department */}
            <div>
              <label className="block text-sm font-medium text-muted-foreground mb-2">Department</label>
              <select
                value={department}
                onChange={(e) => setDepartment(e.target.value)}
                className="w-full bg-background border border-border rounded-lg px-4 py-2 text-foreground text-sm focus:outline-none focus:ring-2"
                style={{ '--tw-ring-color': '#A6FF00' } as any}
              >
                <option value="all">All Departments</option>
                <option value="it">IT</option>
                <option value="operations">Operations</option>
                <option value="sales">Sales</option>
                <option value="hr">HR</option>
                <option value="finance">Finance</option>
              </select>
            </div>

            {/* Include Sections */}
            <div>
              <label className="block text-sm font-medium text-muted-foreground mb-2">Include Sections</label>
              <div className="space-y-2">
                {['Executive Summary', 'Efficiency Metrics', 'Bottleneck Analysis', 'AI Recommendations'].map((section) => (
                  <label key={section} className="flex items-center gap-2">
                    <input
                      type="checkbox"
                      defaultChecked
                      className="w-4 h-4 rounded border-border bg-background focus:ring-2 focus:ring-primary accent-primary"
                      style={{ accentColor: '#A6FF00' } as any}
                    />
                    <span className="text-sm text-muted-foreground">{section}</span>
                  </label>
                ))}
              </div>
            </div>

            <button
              onClick={handlePreviewReport}
              className="bg-primary text-background w-full py-3 px-4 rounded-lg text-sm font-semibold transition-all hover:opacity-90 flex items-center justify-center gap-2"
            >
              <Eye className="h-4 w-4" />
              Preview Report
            </button>
          </div>
        </div>

        {/* Report History */}
        <div className="lg:col-span-2 bg-card rounded-2xl p-4 sm:p-6 border border-border hover:border-primary/30 transition-all hover:shadow-lg hover:shadow-primary/10">
          <h3 className="text-lg font-semibold text-foreground mb-3 sm:mb-4">Report History</h3>
          <div className="space-y-2">
            {reportHistory.map((report) => (
              <div
                key={report.id}
                className="flex flex-col sm:flex-row items-start sm:items-center justify-between p-3 bg-background border border-border rounded-lg hover:border-primary/30 transition-all cursor-pointer"
              >
                <div className="flex items-center gap-3 w-full sm:w-auto">
                  <div className="p-2 rounded-lg bg-card">
                    <FileText className="h-5 w-5 text-primary" />
                  </div>
                  <div>
                    <div className="text-sm font-medium text-foreground">{report.name}</div>
                    <div className="flex flex-wrap items-center gap-2 text-xs text-muted-foreground mt-1">
                      <span>{report.type}</span>
                      <span>•</span>
                      <span className="flex items-center gap-1">
                        <Clock className="h-3 w-3" />
                        {report.date}
                      </span>
                      <span>•</span>
                      <span>{report.size}</span>
                    </div>
                  </div>
                </div>
                <button 
                  onClick={() => handleDownloadHistory(report.name)}
                  className="p-2 mt-2 sm:mt-0 transition-colors"
                >
                  <Download className="h-4 w-4 text-muted-foreground hover:text-primary" />
                </button>
              </div>
            ))}
          </div>
        </div>

        {/* Report Preview */}
        <div className="lg:col-span-3 bg-card rounded-2xl p-4 sm:p-6 border border-border hover:border-primary/30 transition-all hover:shadow-lg hover:shadow-primary/10">
          <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between mb-6 gap-4 sm:gap-0">
            <h3 className="text-lg font-semibold text-foreground">Report Preview</h3>
            <div className="flex flex-wrap gap-2">
              <button 
                onClick={() => handleExportReport('pdf')}
                className="py-2 px-3 rounded-lg text-xs font-semibold bg-background border border-border text-foreground hover:border-primary/30 transition-all flex items-center gap-1"
              >
                <Download className="h-3 w-3" />
                PDF
              </button>
              <button 
                onClick={() => handleExportReport('csv')}
                className="py-2 px-3 rounded-lg text-xs font-semibold bg-background border border-border text-foreground hover:border-primary/30 transition-all flex items-center gap-1"
              >
                <Download className="h-3 w-3" />
                CSV
              </button>
              <button 
                onClick={() => handleExportReport('excel')}
                className="py-2 px-3 rounded-lg text-xs font-semibold bg-background border border-border text-foreground hover:border-primary/30 transition-all flex items-center gap-1"
              >
                <Download className="h-3 w-3" />
                Excel
              </button>
            </div>
          </div>

          <div className="bg-background rounded-xl p-6 border border-border">
            <div className="mb-6">
              <h2 className="sm:text-lg text-base font-bold text-foreground mb-2">Comprehensive Workflow Analysis</h2>
              <p className="text-sm text-muted-foreground">October 2025 - All Departments</p>
            </div>

            <div className="mb-6">
              <h3 className="sm:text-lg text-base font-semibold text-foreground mb-3">Key Metrics</h3>
              <ResponsiveContainer width="100%" height={200}>
                <BarChart data={previewData} margin={{ top: 10, right: 20, left: -10, bottom: 0 }}>
                  <CartesianGrid strokeDasharray="3 3" stroke="#333" />
                  <XAxis dataKey="metric" stroke="#666" style={{ fontSize: '12px' }} />
                  <YAxis stroke="#666" style={{ fontSize: '12px' }} />
                  <Tooltip contentStyle={{ backgroundColor: '#202020', border: '1px solid #666', borderRadius: '8px' }} />
                  <Bar dataKey="value" fill="#A6FF00" radius={[8, 8, 0, 0]} />
                </BarChart>
              </ResponsiveContainer>
            </div>

            <div className="mb-6">
              <h3 className="text-lg font-semibold text-foreground mb-3">AI-Generated Summary</h3>
              <div className="bg-card rounded-lg p-4 border border-border">
                <p className="text-sm text-muted-foreground leading-relaxed">{aiSummary}</p>
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-4">
              {[
                { label: 'Overall Efficiency', value: '84%', trend: '+12%' },
                { label: 'Tasks Completed', value: '1,247', trend: '+23%' },
                { label: 'Avg Response Time', value: '2.1h', trend: '-18%' },
                { label: 'Active Workflows', value: '89', trend: '+7%' },
              ].map((stat) => (
                <div key={stat.label} className="bg-card rounded-lg p-4 border border-border">
                  <div className="text-xs text-muted-foreground mb-1">{stat.label}</div>
                  <div className="text-2xl font-bold text-foreground">{stat.value}</div>
                  <div className="text-xs text-primary mt-1">{stat.trend}</div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
      {/* Export Reports Component */}
      <ExportReports />
    </div>
  );
}
