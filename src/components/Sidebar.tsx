import { useState } from 'react';
import { Home, GitBranch, AlertTriangle, BarChart3, Sparkles, Settings, ChevronLeft, Plug, FileText, Activity } from 'lucide-react';

interface SidebarProps {
  activeView: string;
  setActiveView: (view: string) => void;
}

export default function Sidebar({ activeView, setActiveView }: SidebarProps) {
  const [collapsed, setCollapsed] = useState(false);

  const menuItems = [
    { id: 'dashboard', label: 'Dashboard', icon: Home },
    { id: 'workflow', label: 'Workflow Mapping', icon: GitBranch },
    { id: 'performance', label: 'Performance', icon: Activity },
    { id: 'bottleneck', label: 'Bottleneck Detection', icon: AlertTriangle },
    { id: 'analytics', label: 'Workflow Analytics', icon: BarChart3 },
    { id: 'reports', label: 'Reports', icon: FileText },
    { id: 'integrations', label: 'Integrations', icon: Plug },
    { id: 'ai', label: 'AI Recommendations', icon: Sparkles },
    { id: 'settings', label: 'Settings', icon: Settings },
  ];

  return (
    <div
      className={`h-screen bg-background border-r border-border transition-all duration-300 flex flex-col ${collapsed ? 'w-20' : 'w-64'
        }`}
    >
      <div className="p-4 flex items-center border-b border-border h-20">
        {!collapsed ? (
          <>
            <div className="flex items-center gap-3 flex-1">
              <img src="/logo.svg" alt="TecFlows Logo" className="h-10 w-auto" />
            </div>
            <button
              onClick={() => setCollapsed(!collapsed)}
              className="p-2 rounded-lg hover:bg-border transition-colors"
            >
              <ChevronLeft className="h-5 w-5 text-muted-foreground" />
            </button>
          </>
        ) : (
          <div className="flex items-center justify-center w-full gap-2">
            <img src="/fav.svg" alt="TecFlows" className="h-8 w-8" onClick={() => setCollapsed(!collapsed)} />
            {/* <button
              onClick={() => setCollapsed(!collapsed)}
              className="p-2 rounded-lg hover:bg-border transition-colors"
            >
              <ChevronRight className="h-5 w-5 text-muted-foreground" />
            </button> */}
          </div>
        )}
      </div>

      <nav className="flex-1 p-4 space-y-3">
        {menuItems.map((item) => {
          const Icon = item.icon;
          const isActive = activeView === item.id;
          return (
            <button
              key={item.id}
              onClick={() => setActiveView(item.id)}
              className={`w-full flex items-center ${collapsed ? 'justify-center' : 'gap-3'} px-2 py-3 rounded-lg transition-all ${isActive
                  ? 'text-background font-semibold shadow-lg'
                  : 'text-muted-foreground hover:bg-border hover:text-foreground'
                }`}
              style={isActive ? { backgroundColor: '#A6FF00' } : {}}
              title={collapsed ? item.label : ''}
            >
              <Icon className="h-5 w-5 flex-shrink-0" />
              {!collapsed && <span>{item.label}</span>}
            </button>
          );
        })}
      </nav>

      {/* Footer */}
      {!collapsed && (
        <div className="p-4 border-t border-border">
          <div className="text-xs text-muted-foreground text-center">
            © 2023 TecFlows
          </div>
        </div>
      )}
    </div>
  );
}
