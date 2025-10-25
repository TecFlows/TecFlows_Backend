import { useState, useEffect } from 'react';
import Layout from './Layout';
import DashboardPage from '../pages/DashboardPage';
import WorkflowPage from '../pages/WorkflowPage';
import PerformancePage from '../pages/PerformancePage';
import BottleneckPage from '../pages/BottleneckPage';
import AnalyticsPage from '../pages/AnalyticsPage';
import AIPage from '../pages/AIPage';
import ReportsPage from '../pages/ReportsPage';
import IntegrationsPage from '../pages/IntegrationsPage';
import SettingsPage from '../pages/SettingsPage';

export default function Dashboard() {
  const [activeView, setActiveView] = useState(() => {
    return localStorage.getItem('activeView') || 'dashboard';
  });

  useEffect(() => {
    localStorage.setItem('activeView', activeView);
  }, [activeView]);

  const renderPage = () => {
    switch (activeView) {
      case 'dashboard': return <DashboardPage onNavigate={setActiveView} />;
      case 'workflow': return <WorkflowPage onNavigate={setActiveView} />;
      case 'performance': return <PerformancePage onNavigate={setActiveView} />;
      case 'bottleneck': return <BottleneckPage onNavigate={setActiveView} />;
      case 'analytics': return <AnalyticsPage onNavigate={setActiveView} />;
      case 'ai': return <AIPage onNavigate={setActiveView} />;
      case 'reports': return <ReportsPage onNavigate={setActiveView} />;
      case 'integrations': return <IntegrationsPage onNavigate={setActiveView} />;
      case 'settings': return <SettingsPage onNavigate={setActiveView} />;
      default: return <DashboardPage onNavigate={setActiveView} />;
    }
  };

  return (
    <Layout activeView={activeView} setActiveView={setActiveView}>
      {renderPage()}
    </Layout>
  );
}
