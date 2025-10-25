import { useState } from 'react';
import { Building2, Users, TrendingUp, Clock } from 'lucide-react';

interface Department {
  id: string;
  name: string;
  icon: any;
  efficiency: number;
  tasks: number;
  active: number;
  avgTime: string;
}

export default function DepartmentAnalytics() {
  const [activeTab, setActiveTab] = useState('all');

  const departments: Department[] = [
    { id: 'sales', name: 'Sales', icon: TrendingUp, efficiency: 89, tasks: 124, active: 8, avgTime: '2.3h' },
    { id: 'operations', name: 'Operations', icon: Building2, efficiency: 92, tasks: 98, active: 12, avgTime: '1.8h' },
    { id: 'hr', name: 'Human Resources', icon: Users, efficiency: 78, tasks: 56, active: 5, avgTime: '3.1h' },
    { id: 'it', name: 'IT Support', icon: Building2, efficiency: 95, tasks: 142, active: 15, avgTime: '1.5h' },
  ];

  const tabs = [
    { id: 'all', label: 'All Departments' },
    { id: 'sales', label: 'Sales' },
    { id: 'operations', label: 'Operations' },
    { id: 'hr', label: 'HR' },
    { id: 'it', label: 'IT' },
  ];

  const filteredDepts = activeTab === 'all'
    ? departments
    : departments.filter(d => d.id === activeTab);

  return (
    <div className="bg-card rounded-2xl p-4 sm:p-6 border border-border hover:border-primary/30 transition-all hover:shadow-lg hover:shadow-primary/10">
      <h3 className="text-lg font-semibold text-foreground mb-4 sm:mb-6">Multi-Department Analytics</h3>

      {/* Tabs */}
      <div className="flex flex-wrap gap-2 mb-4 sm:mb-6">
        {tabs.map((tab) => (
          <button
            key={tab.id}
            onClick={() => setActiveTab(tab.id)}
            className={`px-3 sm:px-4 py-2 rounded-lg text-xs sm:text-sm font-medium transition-all whitespace-nowrap ${
              activeTab === tab.id
                ? 'text-background shadow-lg'
                : 'text-muted-foreground bg-background hover:bg-border hover:text-foreground'
            }`}
            style={activeTab === tab.id ? { backgroundColor: '#A6FF00' } : {}}
          >
            {tab.label}
          </button>
        ))}
      </div>

      {/* Department Cards */}
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
        {filteredDepts.map((dept) => {
          const Icon = dept.icon;
          return (
            <div
              key={dept.id}
              className="bg-background border border-border rounded-xl p-4 sm:p-5 hover:border-primary/30 hover:shadow-lg hover:shadow-primary/10 transition-all"
            >
              {/* Header */}
              <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between mb-4">
                <div className="flex items-center gap-2 sm:gap-3 mb-2 sm:mb-0">
                  <div className="p-2 rounded-lg bg-border">
                    <Icon className="h-5 w-5 text-primary" />
                  </div>
                  <h4 className="font-semibold text-foreground text-sm sm:text-base">{dept.name}</h4>
                </div>
                <div className="text-xl sm:text-2xl font-bold text-foreground">{dept.efficiency}%</div>
              </div>

              {/* Efficiency Bar */}
              <div className="w-full bg-card rounded-full h-2 mb-4">
                <div
                  className="h-2 rounded-full transition-all duration-500 bg-primary"
                  style={{ width: `${dept.efficiency}%` }}
                ></div>
              </div>

              {/* Stats */}
              <div className="grid grid-cols-3 gap-2 sm:gap-3 text-xs sm:text-sm">
                <div className="text-center">
                  <div className="text-sm sm:text-base font-bold text-foreground">{dept.tasks}</div>
                  <div className="text-muted-foreground">Total Tasks</div>
                </div>
                <div className="text-center">
                  <div className="text-sm sm:text-base font-bold text-primary">{dept.active}</div>
                  <div className="text-muted-foreground">Active</div>
                </div>
                <div className="text-center">
                  <div className="text-sm sm:text-base font-bold text-foreground">{dept.avgTime}</div>
                  <div className="text-muted-foreground">Avg Time</div>
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
