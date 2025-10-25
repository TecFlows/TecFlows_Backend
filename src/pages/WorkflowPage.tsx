import { useState } from 'react';
import WorkFlowMap from '../components/FlowMap';
import { useToast } from '../contexts/ToastContext';

interface WorkflowPageProps {
  onNavigate?: (view: string) => void;
}

export default function WorkflowPage({ onNavigate }: WorkflowPageProps) {
  const { showToast } = useToast();
  const [sourceTask, setSourceTask] = useState('');
  const [targetTask, setTargetTask] = useState('');
  const [connectionType, setConnectionType] = useState('');
  const [exportOptions, setExportOptions] = useState({
    teamAssignments: true,
    performanceMetrics: true,
    aiRecommendations: false
  });

  const handleAddConnection = () => {
    if (sourceTask && targetTask && connectionType) {
      showToast('success', 'Connection Added', `${sourceTask} → ${targetTask} (${connectionType})`);
      setSourceTask('');
      setTargetTask('');
      setConnectionType('');
    } else {
      showToast('error', 'Missing Fields', 'Please fill all connection fields');
    }
  };

  const handleSimulateOptimization = () => {
    showToast('info', 'Simulation Running', 'AI path optimization simulation in progress...');
  };

  const handleApplyOptimization = () => {
    showToast('success', 'Optimization Applied', 'AI workflow optimization has been successfully applied');
  };

  const handleExport = (format: string) => {
    const options = Object.entries(exportOptions)
      .filter(([_, enabled]) => enabled)
      .map(([key, _]) => key.replace(/([A-Z])/g, ' $1').toLowerCase())
      .join(', ');
    showToast('success', 'Export Started', `Exporting workflow as ${format.toUpperCase()}${options ? ` with: ${options}` : ''}`);
  };

  return (
    <div className="space-y-6 sm:px-4 md:px-6">
      <h1 className="text-2xl sm:text-3xl font-bold text-foreground">Workflow Mapping</h1>
      <p className="text-muted-foreground text-sm sm:text-base">Visualize company's internal processes and dependencies</p>

      {/* Interactive Workflow Map */}
      <div className="overflow-x-auto rounded-2xl">
        <WorkFlowMap />
      </div>

      {/* Connection Panel */}
      <div className="bg-card rounded-2xl p-4 sm:p-6 border border-border hover:border-primary/30 transition-all hover:shadow-lg hover:shadow-primary/10">
        <h3 className="text-lg font-semibold text-foreground mb-4">Connection Panel</h3>
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {/* Active Connections */}
          <div>
            <h4 className="text-foreground font-medium mb-3">Active Connections</h4>
            <div className="space-y-2">
              {[
                { from: 'Task A', to: 'Task B', type: 'Sequential' },
                { from: 'Task C', to: 'Task D', type: 'Parallel' },
                { from: 'Task E', to: 'Task F', type: 'Conditional' }
              ].map((c, i) => (
                <div key={i} className="flex flex-wrap items-center justify-between gap-2 p-3 bg-background rounded-lg border border-border">
                  <div className="flex items-center gap-3">
                    <div className="w-3 h-3 bg-primary rounded-full" />
                    <span className="text-foreground text-sm">{c.from} → {c.to}</span>
                  </div>
                  <span className="text-muted-foreground text-xs">{c.type}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Add New Connection */}
          <div>
            <h4 className="text-foreground font-medium mb-3">Add New Connection</h4>
            <div className="space-y-3">
              {[
                { label: 'Select Source Task', value: sourceTask, setter: setSourceTask, options: ['Data Collection', 'Processing', 'Validation'] },
                { label: 'Select Target Task', value: targetTask, setter: setTargetTask, options: ['Analysis', 'Reporting', 'Export'] },
                { label: 'Connection Type', value: connectionType, setter: setConnectionType, options: ['Sequential', 'Parallel', 'Conditional'] }
              ].map((field, i) => (
                <select
                  key={i}
                  value={field.value}
                  onChange={(e) => field.setter(e.target.value)}
                  className="w-full bg-background rounded-lg border border-border px-3 py-2 text-foreground text-sm focus:ring-2 focus:ring-primary"
                >
                  <option value="">{field.label}</option>
                  {field.options.map(opt => <option key={opt} value={opt}>{opt}</option>)}
                </select>
              ))}

              <button
                onClick={handleAddConnection}
                className="w-full bg-primary text-background px-4 py-2 rounded-lg font-semibold hover:opacity-90 transition"
              >
                Add Connection
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Team Activity Overlay */}
      <div className="bg-card rounded-2xl p-4 sm:p-6 border border-border hover:border-primary/30 transition-all hover:shadow-lg hover:shadow-primary/10">
        <h3 className="text-lg font-semibold text-foreground mb-4">Team Activity Overlay</h3>
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {/* Active Members */}
          <div>
            <h4 className="text-foreground font-medium mb-3">Active Team Members</h4>
            <div className="space-y-3">
              {[
                { name: 'John Doe', status: 'Working on Data Processing', initials: 'JD' },
                { name: 'Sarah Miller', status: 'Reviewing Analysis Results', initials: 'SM' },
                { name: 'Alex Lee', status: 'Idle - Available', initials: 'AL' }
              ].map((m, i) => (
                <div key={i} className="flex flex-wrap items-center gap-3 p-3 bg-background rounded-lg border border-border">
                  <div className="w-10 h-10 bg-primary rounded-full flex items-center justify-center text-sm font-semibold text-background">{m.initials}</div>
                  <div className="flex-1 min-w-[150px]">
                    <div className="text-foreground font-medium">{m.name}</div>
                    <div className="text-xs text-muted-foreground">{m.status}</div>
                  </div>
                  <div className="w-3 h-3 bg-primary rounded-full"></div>
                </div>
              ))}
            </div>
          </div>

          {/* Task Assignments */}
          <div>
            <h4 className="text-foreground font-medium mb-3">Task Assignments</h4>
            <div className="space-y-2">
              <div className="flex flex-wrap items-center justify-between p-2 bg-background rounded border border-border gap-2">
                <span className="text-foreground text-sm">Data Collection</span>
                <div className="flex -space-x-2">
                  <div className="w-6 h-6 bg-primary rounded-full border-2 border-border flex items-center justify-center text-xs font-semibold text-background">J</div>
                  <div className="w-6 h-6 bg-primary rounded-full border-2 border-border flex items-center justify-center text-xs font-semibold text-background">S</div>
                </div>
              </div>
              <div className="flex flex-wrap items-center justify-between p-2 bg-background rounded border border-border gap-2">
                <span className="text-foreground text-sm">Analysis</span>
                <div className="w-6 h-6 bg-primary rounded-full border-2 border-border flex items-center justify-center text-xs font-semibold text-background">A</div>
              </div>
              <div className="flex flex-wrap items-center justify-between p-2 bg-background rounded border border-border gap-2">
                <span className="text-foreground text-sm">Reporting</span>
                <span className="text-muted-foreground text-xs">Unassigned</span>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* AI Optimization & Export */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* AI Path Optimization */}
        <div className="bg-card rounded-2xl p-4 sm:p-6 border border-border hover:border-primary/30 transition-all hover:shadow-lg hover:shadow-primary/10">
          <h3 className="text-lg font-semibold text-foreground mb-4">AI Path Optimization</h3>
          <div className="space-y-4">
            <div className="bg-background rounded-lg p-4 border border-border">
              <h4 className="text-foreground font-medium mb-2">Current Path Efficiency</h4>
              <div className="flex items-center gap-3">
                <div className="flex-1 bg-border rounded-full h-2">
                  <div className="w-3/4 bg-orange-400 h-2 rounded-full"></div>
                </div>
                <span className="text-orange-400 font-semibold">74%</span>
              </div>
            </div>

            <div className="bg-background rounded-lg p-4 border border-border">
              <h4 className="text-foreground font-medium mb-2">Optimized Path Efficiency</h4>
              <div className="flex items-center gap-3">
                <div className="flex-1 bg-border rounded-full h-2">
                  <div className="w-11/12 bg-primary h-2 rounded-full"></div>
                </div>
                <span className="text-primary font-semibold">91%</span>
              </div>
            </div>

            <div className="space-y-2">
              <button onClick={handleSimulateOptimization} className="w-full bg-primary text-background px-4 py-2 rounded-lg font-semibold hover:opacity-90">
                Simulate Optimization
              </button>
              <button onClick={handleApplyOptimization} className="w-full bg-background border border-border text-foreground px-4 py-2 rounded-lg hover:opacity-90">
                Apply Optimization
              </button>
            </div>
          </div>
        </div>

        {/* Export Section */}
        <div className="bg-card rounded-2xl p-4 sm:p-6 border border-border hover:border-primary/30 transition-all hover:shadow-lg hover:shadow-primary/10">
          <h3 className="text-lg font-semibold text-foreground mb-4">Export Workflow Map</h3>
          <div className="space-y-4">
            <div className="bg-background rounded-lg p-4 border border-border">
              <h4 className="text-foreground font-medium mb-2">Export Options</h4>
              <div className="space-y-2">
                {[
                  { key: 'teamAssignments', label: 'Include team assignments' },
                  { key: 'performanceMetrics', label: 'Include performance metrics' },
                  { key: 'aiRecommendations', label: 'Include AI recommendations' }
                ].map(opt => (
                  <label key={opt.key} className="flex items-center gap-2">
                    <input
                      type="checkbox"
                      checked={(exportOptions as any)[opt.key]}
                      onChange={(e) =>
                        setExportOptions((prev) => ({ ...prev, [opt.key]: e.target.checked }))
                      }
                      className="mt-1 w-4 h-4 rounded border-border bg-background accent-primary focus:ring-2 focus:ring-primary"
                      style={{ accentColor: '#A6FF00' } as any}
                    />
                    <span className="text-sm text-muted-foreground">{opt.label}</span>
                  </label>
                ))}
              </div>
            </div>

            <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
              {['png', 'pdf', 'svg', 'json'].map(fmt => (
                <button
                  key={fmt}
                  onClick={() => handleExport(fmt)}
                  className="bg-background border border-border hover:opacity-90 text-foreground px-3 py-2 rounded-lg text-sm"
                >
                  Export {fmt.toUpperCase()}
                </button>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}