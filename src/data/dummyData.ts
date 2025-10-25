export const efficiencyScore = 87;

export const workflows = [
  { id: 1, name: 'Order Processing', status: 'active', efficiency: 92, tasks: 45 },
  { id: 2, name: 'Customer Onboarding', status: 'active', efficiency: 78, tasks: 32 },
  { id: 3, name: 'Invoice Generation', status: 'warning', efficiency: 65, tasks: 28 },
  { id: 4, name: 'Quality Assurance', status: 'active', efficiency: 88, tasks: 51 },
  { id: 5, name: 'Inventory Management', status: 'critical', efficiency: 54, tasks: 19 },
];

export const bottleneckAlerts = [
  {
    id: 1,
    workflow: 'Invoice Generation',
    issue: 'Manual approval delays',
    severity: 'high',
    impact: '35% slowdown',
    department: 'Finance',
    timestamp: '2 hours ago'
  },
  {
    id: 2,
    workflow: 'Inventory Management',
    issue: 'Data synchronization lag',
    severity: 'critical',
    impact: '48% slowdown',
    department: 'Operations',
    timestamp: '45 minutes ago'
  },
  {
    id: 3,
    workflow: 'Customer Onboarding',
    issue: 'Document verification queue',
    severity: 'medium',
    impact: '22% slowdown',
    department: 'Sales',
    timestamp: '3 hours ago'
  },
  {
    id: 4,
    workflow: 'Order Processing',
    issue: 'Payment gateway timeout',
    severity: 'medium',
    impact: '18% slowdown',
    department: 'Operations',
    timestamp: '5 hours ago'
  },
];

export const performanceData = [
  { month: 'Jan', efficiency: 75, tasks: 320, delays: 45 },
  { month: 'Feb', efficiency: 78, tasks: 345, delays: 38 },
  { month: 'Mar', efficiency: 82, tasks: 378, delays: 32 },
  { month: 'Apr', efficiency: 79, tasks: 362, delays: 35 },
  { month: 'May', efficiency: 85, tasks: 412, delays: 28 },
  { month: 'Jun', efficiency: 87, tasks: 445, delays: 24 },
];

export const aiRecommendations = [
  {
    id: 1,
    title: 'Automate Invoice Approval',
    description: 'Implement AI-powered invoice validation to reduce manual approval time by 40%',
    impact: 'High',
    effort: 'Medium',
    savings: '$12,000/month',
    category: 'Automation'
  },
  {
    id: 2,
    title: 'Optimize Inventory Sync',
    description: 'Deploy real-time data pipeline to eliminate synchronization delays',
    impact: 'Critical',
    effort: 'High',
    savings: '$18,500/month',
    category: 'Infrastructure'
  },
  {
    id: 3,
    title: 'Streamline Document Verification',
    description: 'Use ML-based document processing to speed up verification by 60%',
    impact: 'High',
    effort: 'Low',
    savings: '$8,200/month',
    category: 'AI Enhancement'
  },
  {
    id: 4,
    title: 'Redundant Payment Gateway',
    description: 'Add failover payment processing to reduce timeout incidents',
    impact: 'Medium',
    effort: 'Medium',
    savings: '$5,400/month',
    category: 'Reliability'
  },
];

export const departmentAnalytics = [
  {
    name: 'Operations',
    efficiency: 82,
    workflows: 12,
    bottlenecks: 3,
    avgTaskTime: '2.4h',
    trend: 'up'
  },
  {
    name: 'Finance',
    efficiency: 76,
    workflows: 8,
    bottlenecks: 2,
    avgTaskTime: '3.1h',
    trend: 'down'
  },
  {
    name: 'Sales',
    efficiency: 88,
    workflows: 10,
    bottlenecks: 1,
    avgTaskTime: '1.8h',
    trend: 'up'
  },
  {
    name: 'HR',
    efficiency: 91,
    workflows: 6,
    bottlenecks: 0,
    avgTaskTime: '1.5h',
    trend: 'up'
  },
  {
    name: 'IT',
    efficiency: 85,
    workflows: 9,
    bottlenecks: 1,
    avgTaskTime: '2.2h',
    trend: 'stable'
  },
];

export const workflowNodes = [
  { id: '1', type: 'input', position: { x: 250, y: 25 }, data: { label: 'Request Initiated' } },
  { id: '2', position: { x: 250, y: 125 }, data: { label: 'Data Validation' } },
  { id: '3', position: { x: 100, y: 225 }, data: { label: 'Auto Approval' } },
  { id: '4', position: { x: 400, y: 225 }, data: { label: 'Manual Review' } },
  { id: '5', position: { x: 250, y: 325 }, data: { label: 'Processing' } },
  { id: '6', type: 'output', position: { x: 250, y: 425 }, data: { label: 'Completed' } },
];

export const workflowEdges = [
  { id: 'e1-2', source: '1', target: '2', animated: true },
  { id: 'e2-3', source: '2', target: '3', label: '80%' },
  { id: 'e2-4', source: '2', target: '4', label: '20%' },
  { id: 'e3-5', source: '3', target: '5', animated: true },
  { id: 'e4-5', source: '4', target: '5' },
  { id: 'e5-6', source: '5', target: '6', animated: true },
];
