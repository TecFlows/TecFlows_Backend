import { CheckCircle, Clock, XCircle } from 'lucide-react';
import { useToast } from '../contexts/ToastContext';

interface IntegrationsPageProps {
  onNavigate?: (view: string) => void;
}

export default function IntegrationsPage({ onNavigate }: IntegrationsPageProps) {
  const { showToast } = useToast();

  const handleConnect = (integration: string) => {
    showToast('success', 'Connection Initiated', `Connecting to ${integration}...`);
  };

  const handleTestConnection = () => {
    showToast('info', 'Testing Connection', 'Connection test in progress...');
  };

  const handleManualSync = () => {
    showToast('info', 'Sync Started', 'Manual synchronization initiated');
  };

  const syncLogs = [
    { id: 1, integration: 'Jira Integration', message: 'Sync completed successfully', timestamp: '2 min ago', status: 'success' },
    { id: 2, integration: 'Slack Integration', message: 'Imported 45 tasks', timestamp: '2 min ago', status: 'success' },
    { id: 3, integration: 'Asana Integration', message: 'Sync failed - API key expired', timestamp: '1 hour ago', status: 'error' }
  ];

  return (
    <div className="space-y-6 sm:px-4 md:px-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl sm:text-3xl font-bold text-foreground">Integrations</h1>
          <p className="text-sm sm:text-base text-muted-foreground mt-1">
           Connect external systems to TecFlows
          </p>
        </div>
      </div>

      {/* Available Integrations Grid */}
      <div className="bg-card rounded-2xl p-4 sm:p-6 border border-border hover:border-primary/30 transition-all hover:shadow-lg hover:shadow-primary/10">
        <h3 className="text-lg font-semibold text-foreground mb-4">Available Integrations</h3>
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4">
          {[
            { icon: '📋', name: 'Jira', desc: 'Project management integration' },
            { icon: '💬', name: 'Slack', desc: 'Team communication sync' },
            { icon: '📝', name: 'Asana', desc: 'Task management integration' },
            { icon: '📊', name: 'Trello', desc: 'Board management sync' },
            { icon: '🏢', name: 'ERP Systems', desc: 'Enterprise resource planning' },
            { icon: '👥', name: 'CRM', desc: 'Customer relationship management' },
          ].map((intg) => (
            <div
              key={intg.name}
              className="bg-background rounded-lg p-4 border border-border hover:border-primary/30 transition-colors cursor-pointer flex flex-col items-start"
            >
              <div className="text-2xl mb-2">{intg.icon}</div>
              <h4 className="text-foreground font-semibold">{intg.name}</h4>
              <p className="text-muted-foreground text-sm">{intg.desc}</p>
              <button
                onClick={() => handleConnect(intg.name)}
                className="mt-3 w-full sm:w-auto bg-primary text-background px-3 py-1 rounded text-xs font-semibold"
              >
                Connect
              </button>
            </div>
          ))}
        </div>
      </div>

      {/* Connection Setup Panel */}
      <div className="bg-card rounded-2xl p-4 sm:p-6 border border-border hover:border-primary/30 transition-all hover:shadow-lg hover:shadow-primary/10">
        <h3 className="text-lg font-semibold text-foreground mb-4">Connection Setup Panel</h3>
        <div className="space-y-4">
          <div>
            <label className="block text-foreground text-sm mb-2">API Key</label>
            <input 
              type="password"
              placeholder="Enter your API key"
              className="w-full bg-background border border-border rounded-lg px-3 py-2 text-foreground focus:outline-none focus:ring-2 focus:ring-primary"
            />
          </div>
          <div>
            <label className="block text-foreground text-sm mb-2">Endpoint URL</label>
            <input 
              type="url"
              placeholder="https://your-instance.atlassian.net"
              className="w-full bg-background border border-border rounded-lg px-3 py-2 text-foreground focus:outline-none focus:ring-2 focus:ring-primary"
            />
          </div>
          <button 
            onClick={handleTestConnection}
            className="w-full sm:w-auto bg-primary text-background px-4 py-2 rounded-lg font-semibold hover:opacity-90 transition-all"
          >
            Test Connection
          </button>
        </div>
      </div>

      {/* Sync Status & Logs */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Sync Status Indicators */}
        <div className="bg-card rounded-2xl p-4 sm:p-6 border border-border hover:border-primary/30 transition-all hover:shadow-lg hover:shadow-primary/10">
          <h3 className="text-lg font-semibold text-foreground mb-4">Sync Status Indicators</h3>
          <div className="space-y-3">
            {[
              { name: 'Jira Integration', connected: true },
              { name: 'Slack Integration', connected: false }
            ].map((status) => (
              <div key={status.name} className="flex items-center justify-between">
                <span className="text-foreground">{status.name}</span>
                <div className="flex items-center space-x-2">
                  <div className={`w-3 h-3 rounded-full ${status.connected ? 'bg-primary' : 'bg-red-500'}`}></div>
                  <span className={`${status.connected ? 'text-primary' : 'text-red-400'} text-sm`}>
                    {status.connected ? 'Connected' : 'Disconnected'}
                  </span>
                </div>
              </div>
            ))}
            <button 
              onClick={handleManualSync}
              className="w-full bg-primary text-background px-4 py-2 rounded-lg hover:opacity-90 transition-all font-semibold mt-2"
            >
              ⚙️ Manual Sync
            </button>
          </div>
        </div>

        {/* Sync Logs */}
        <div className="bg-card rounded-2xl p-4 sm:p-6 border border-border hover:border-primary/30 transition-all hover:shadow-lg hover:shadow-primary/10">
          <h3 className="text-lg font-semibold text-foreground mb-4">Sync Logs</h3>
          <div className="space-y-2">
            {syncLogs.map((log) => (
              <div
                key={log.id}
                className="flex flex-col sm:flex-row items-start sm:items-center justify-between p-3 bg-background border border-border rounded-lg"
              >
                <div className="flex items-center gap-3 w-full sm:w-auto">
                  {log.status === 'success' ? (
                    <CheckCircle className="h-5 w-5 text-primary" />
                  ) : (
                    <XCircle className="h-5 w-5 text-red-400" />
                  )}
                  <div>
                    <div className="text-sm font-medium text-foreground">{log.integration}</div>
                    <div className="text-xs text-muted-foreground">{log.message}</div>
                  </div>
                </div>
                <div className="flex items-center gap-1 text-xs text-muted-foreground mt-2 sm:mt-0">
                  <Clock className="h-3 w-3" />
                  {log.timestamp}
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
