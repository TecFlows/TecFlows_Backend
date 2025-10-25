import { Download, FileText, FileSpreadsheet, Calendar } from 'lucide-react';
import { useToast } from '../contexts/ToastContext';

export default function ExportReports() {
  const { showToast } = useToast();
  
  const reports = [
    { id: '1', name: 'Daily Workflow Report', date: '2025-10-13', format: 'PDF', size: '2.4 MB' },
    { id: '2', name: 'Weekly Analytics', date: '2025-10-12', format: 'CSV', size: '1.1 MB' },
    { id: '3', name: 'Bottleneck Analysis', date: '2025-10-11', format: 'PDF', size: '3.2 MB' },
  ];

  const handleExportPDF = () => {
    showToast('success', 'PDF Export Started', 'Comprehensive analysis report is being generated');
  };

  const handleExportCSV = () => {
    showToast('success', 'CSV Export Started', 'Raw data export is being prepared');
  };

  const handleScheduleReport = () => {
    showToast('info', 'Schedule Setup', 'Automated report delivery configuration opened');
  };

  const handleDownloadReport = (reportName: string) => {
    showToast('success', 'Download Started', `Downloading ${reportName}`);
  };

  const handleGenerateReport = () => {
    showToast('info', 'Report Generation', 'New report generation wizard opened');
  };

  return (
    <div className="bg-card rounded-2xl p-6 border border-border hover:border-primary/30 transition-all hover:shadow-lg hover:shadow-primary/10">
      <h3 className="text-lg font-semibold text-foreground mb-6">Exportable Reports</h3>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-6">
        <button 
          onClick={handleExportPDF}
          className="flex flex-col items-center gap-3 p-4 bg-background border border-border rounded-xl hover:border-primary/30 hover:shadow-lg hover:shadow-primary/10 transition-all group"
        >
          <div className="p-3 rounded-lg bg-card group-hover:bg-primary/10 transition-colors">
            <FileText className="h-6 w-6 text-primary" />
          </div>
          <div className="text-center">
            <div className="font-semibold text-foreground text-sm">PDF Report</div>
            <div className="text-xs text-muted-foreground mt-1">Comprehensive analysis</div>
          </div>
        </button>

        <button 
          onClick={handleExportCSV}
          className="flex flex-col items-center gap-3 p-4 bg-background border border-border rounded-xl hover:border-primary/30 hover:shadow-lg hover:shadow-primary/10 transition-all group"
        >
          <div className="p-3 rounded-lg bg-card group-hover:bg-primary/10 transition-colors">
            <FileSpreadsheet className="h-6 w-6 text-primary" />
          </div>
          <div className="text-center">
            <div className="font-semibold text-foreground text-sm">CSV Export</div>
            <div className="text-xs text-muted-foreground mt-1">Raw data export</div>
          </div>
        </button>

        <button 
          onClick={handleScheduleReport}
          className="flex flex-col items-center gap-3 p-4 bg-background border border-border rounded-xl hover:border-primary/30 hover:shadow-lg hover:shadow-primary/10 transition-all group"
        >
          <div className="p-3 rounded-lg bg-card group-hover:bg-primary/10 transition-colors">
            <Calendar className="h-6 w-6 text-primary" />
          </div>
          <div className="text-center">
            <div className="font-semibold text-foreground text-sm">Schedule Report</div>
            <div className="text-xs text-muted-foreground mt-1">Automated delivery</div>
          </div>
        </button>
      </div>

      <div className="space-y-2">
        <h4 className="text-sm font-semibold text-muted-foreground mb-3">Recent Exports</h4>
        {reports.map((report) => (
          <div
            key={report.id}
            className="flex items-center justify-between p-3 bg-background border border-border rounded-lg hover:border-primary/30 transition-all"
          >
            <div className="flex items-center gap-3">
              <div className="p-2 rounded bg-dark-background">
                {report.format === 'PDF' ? (
                  <FileText className="h-4 w-4 text-primary" />
                ) : (
                  <FileSpreadsheet className="h-4 w-4 text-primary" />
                )}
              </div>
              <div>
                <div className="text-sm font-medium text-foreground">{report.name}</div>
                <div className="text-xs text-muted-foreground">{report.date} • {report.size}</div>
              </div>
            </div>
            <button 
              onClick={() => handleDownloadReport(report.name)}
              className="p-2 transition-colors"
            >
              <Download className="h-4 w-4 text-muted-foreground hover:text-primary" />
            </button>
          </div>
        ))}
      </div>

      <button
        onClick={handleGenerateReport}
        className="bg-primary text-background w-full mt-4 py-3 px-4 rounded-lg text-sm font-semibold transition-all hover:opacity-90 flex items-center justify-center gap-2"
      >
        <Download className="h-4 w-4" />
        Generate New Report
      </button>
    </div>
  );
}
