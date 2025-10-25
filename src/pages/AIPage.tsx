import { useState } from 'react';
import { Sparkles, Info, Check, X, Clock } from 'lucide-react';
import { useToast } from '../contexts/ToastContext';

interface Recommendation {
  id: string;
  title: string;
  description: string;
  impact: number;
  category: string;
  reasoning: string;
  steps: string[];
  status: 'new' | 'applied' | 'ignored';
  appliedAt?: string;
}

interface AIPageProps {
  onNavigate?: (view: string) => void;
}

export default function AIRecommendationsView({ onNavigate }: AIPageProps) {
  const { showToast } = useToast();
  const [selectedRec, setSelectedRec] = useState<string | null>(null);
  const [filter, setFilter] = useState<'all' | 'new' | 'applied' | 'ignored'>('all');

  const handleApplyRecommendation = (recId: string, title: string) => {
    showToast('success', 'Recommendation Applied', `"${title}" has been successfully applied to your workflow`);
  };

  const handleIgnoreRecommendation = (recId: string, title: string) => {
    showToast('info', 'Recommendation Ignored', `"${title}" has been marked as ignored`);
  };

  const recommendations: Recommendation[] = [
    {
      id: '1',
      title: 'Automate Data Collection',
      description: 'Implement automated data collection to reduce manual entry time by 67%',
      impact: 23,
      category: 'Automation',
      reasoning: 'Analysis shows that 42% of team time is spent on manual data entry. Historical data indicates that automation reduced entry time by 67% in similar workflows.',
      steps: [
        'Set up API integration with data sources',
        'Configure automated collection schedule',
        'Set up validation rules',
        'Test automation with sample data',
      ],
      status: 'new',
    },
    {
      id: '2',
      title: 'Optimize API Calls',
      description: 'Batch API requests during off-peak hours to improve response time',
      impact: 18,
      category: 'Performance',
      reasoning: 'API response times are 3x slower during peak hours (9am-5pm). Batching non-urgent requests to off-peak hours can reduce average response time by 18%.',
      steps: [
        'Identify non-urgent API calls',
        'Implement request queuing system',
        'Schedule batch processing',
        'Monitor performance improvements',
      ],
      status: 'new',
    },
    {
      id: '3',
      title: 'Enable Parallel Processing',
      description: 'Run independent workflow stages concurrently',
      impact: 31,
      category: 'Optimization',
      reasoning: 'Workflow analysis reveals 5 stages that can run in parallel. Sequential processing is causing unnecessary delays of 2.3 hours per workflow.',
      steps: [
        'Identify parallel-safe tasks',
        'Update workflow dependencies',
        'Configure concurrent execution',
        'Validate output consistency',
      ],
      status: 'applied',
      appliedAt: '2 days ago',
    },
    {
      id: '4',
      title: 'Reduce Approval Steps',
      description: 'Remove redundant approval layers in HR workflow',
      impact: 15,
      category: 'Process',
      reasoning: 'HR workflow has 4 approval steps, but data shows 98% of requests are approved at all levels. Consolidating to 2 critical approvals maintains quality while improving speed.',
      steps: [
        'Review approval requirements',
        'Update workflow configuration',
        'Train team on new process',
        'Monitor approval patterns',
      ],
      status: 'ignored',
    },
  ];

  const filteredRecs = recommendations.filter(rec =>
    filter === 'all' ? true : rec.status === filter
  );

  const selectedRecommendation = recommendations.find(rec => rec.id === selectedRec);

  const getCategoryColor = (category: string) => {
    switch (category) {
      case 'Automation':
        return '#A6FF00';
      case 'Performance':
        return '#00D4FF';
      case 'Optimization':
        return '#FF6B00';
      case 'Process':
        return '#FFD600';
      default:
        return '#666';
    }
  };

  return (
    <div className="space-y-6 sm:px-4 md:px-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3">
        <div>
          <h1 className="text-2xl sm:text-3xl font-bold text-foreground">AI Workflow Optimization</h1>
          <p className="text-sm sm:text-base text-muted-foreground mt-1">AI-powered workflow optimization recommendations and insights</p>
        </div>
      </div>

      {/* Recommendations Card */}
      <div className="bg-card rounded-2xl p-4 sm:p-6 border border-border transition-all hover:shadow-lg hover:shadow-primary/10">
        {/* Filters */}
        <div className="flex flex-wrap gap-2 mb-4 sm:mb-6">
          {['all', 'new', 'applied', 'ignored'].map((f) => (
            <button
              key={f}
              onClick={() => setFilter(f as any)}
              className={`px-3 sm:px-4 py-1 sm:py-2 rounded-lg text-xs sm:text-sm font-medium transition-all ${
                filter === f
                  ? 'text-background'
                  : 'text-muted-foreground bg-background hover:bg-background hover:text-foreground'
              }`}
              style={filter === f ? { backgroundColor: '#A6FF00' } : {}}
            >
              {f.charAt(0).toUpperCase() + f.slice(1)} ({recommendations.filter(r => f === 'all' ? true : r.status === f).length})
            </button>
          ))}
        </div>

        {/* Recommendations & Details */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-4 sm:gap-6">
          {/* Recommendation List */}
          <div className="space-y-3">
            {filteredRecs.map((rec) => (
              <div
                key={rec.id}
                onClick={() => setSelectedRec(rec.id)}
                className={`bg-background border rounded-xl p-3 sm:p-4 cursor-pointer transition-all ${
                  selectedRec === rec.id
                    ? 'border-primary/30 shadow-lg shadow-primary/10'
                    : 'border-border hover:border-primary/30'
                }`}
              >
                <div className="flex items-start gap-2 sm:gap-3">
                  <div
                    className="p-2 sm:p-3 rounded-lg"
                    style={{ backgroundColor: `${getCategoryColor(rec.category)}20` }}
                  >
                    <Sparkles className="h-4 w-4 sm:h-5 sm:w-5" style={{ color: getCategoryColor(rec.category) }} />
                  </div>
                  <div className="flex-1 min-w-0">
                    <div className="flex items-start justify-between gap-1 sm:gap-2">
                      <h4 className="font-semibold text-sm sm:text-foreground">{rec.title}</h4>
                      {rec.status === 'applied' && <Check className="h-4 w-4 sm:h-5 sm:w-5 text-primary flex-shrink-0" />}
                      {rec.status === 'ignored' && <X className="h-4 w-4 sm:h-5 sm:w-5 text-muted-foreground flex-shrink-0" />}
                    </div>
                    <p className="text-xs sm:text-sm text-muted-foreground mt-1">{rec.description}</p>
                    <div className="flex items-center gap-2 mt-2 sm:mt-3 flex-wrap">
                      <div className="bg-primary text-background text-xs font-semibold px-2 py-1 rounded">
                        +{rec.impact}% efficiency
                      </div>
                      <span
                        className="text-xs px-2 py-1 rounded"
                        style={{ backgroundColor: `${getCategoryColor(rec.category)}20`, color: getCategoryColor(rec.category) }}
                      >
                        {rec.category}
                      </span>
                    </div>
                    {rec.status === 'applied' && rec.appliedAt && (
                      <div className="flex items-center gap-1 mt-2 text-xs text-muted-foreground">
                        <Clock className="h-3 w-3" />
                        Applied {rec.appliedAt}
                      </div>
                    )}
                  </div>
                </div>
              </div>
            ))}
          </div>

          {/* Selected Recommendation Details */}
          <div className="bg-background border border-border rounded-xl p-4 sm:p-6 transition-all hover:shadow-lg hover:shadow-primary/10">
            {selectedRecommendation ? (
              <div>
                {/* Top Info */}
                <div className="flex items-start gap-3 mb-6">
                  <div
                    className="p-3 rounded-lg"
                    style={{ backgroundColor: `${getCategoryColor(selectedRecommendation.category)}20` }}
                  >
                    <Info className="h-6 w-6" style={{ color: getCategoryColor(selectedRecommendation.category) }} />
                  </div>
                  <div>
                    <h3 className="text-lg font-semibold text-foreground">{selectedRecommendation.title}</h3>
                    <p className="text-sm text-muted-foreground mt-1">{selectedRecommendation.category}</p>
                  </div>
                </div>

                {/* Reasoning */}
                <div className="mb-6">
                  <h4 className="text-sm font-semibold text-foreground mb-2">Why AI Suggested This</h4>
                  <p className="text-sm text-muted-foreground leading-relaxed">{selectedRecommendation.reasoning}</p>
                </div>

                {/* Impact */}
                <div className="mb-6">
                  <h4 className="text-sm font-semibold text-foreground mb-3">Impact Score</h4>
                  <div className="flex items-center gap-3">
                    <div className="flex-1 bg-border rounded-full h-3">
                      <div
                        className="bg-primary h-3 rounded-full transition-all duration-500"
                        style={{ width: `${selectedRecommendation.impact}%` }}
                      />
                    </div>
                    <span className="text-sm sm:text-lg font-bold text-primary">+{selectedRecommendation.impact}%</span>
                  </div>
                </div>

                {/* Steps */}
                <div className="mb-6">
                  <h4 className="text-sm font-semibold text-foreground mb-3">Implementation Steps</h4>
                  <ol className="space-y-2">
                    {selectedRecommendation.steps.map((step, index) => (
                      <li key={index} className="flex items-start gap-2 sm:gap-3">
                        <span
                          className="bg-primary text-background flex-shrink-0 w-5 h-5 sm:w-6 sm:h-6 rounded-full flex items-center justify-center text-xs font-semibold"
                        >
                          {index + 1}
                        </span>
                        <span className="text-sm text-muted-foreground pt-0.5">{step}</span>
                      </li>
                    ))}
                  </ol>
                </div>

                {/* Action Buttons */}
                {selectedRecommendation.status === 'new' && (
                  <div className="flex flex-col sm:flex-row gap-2">
                    <button
                      onClick={() => handleApplyRecommendation(selectedRecommendation.id, selectedRecommendation.title)}
                      className="bg-primary text-background flex-1 py-2 px-4 rounded-lg text-sm font-semibold transition-all hover:opacity-90"
                    >
                      Apply Recommendation
                    </button>
                    <button 
                      onClick={() => handleIgnoreRecommendation(selectedRecommendation.id, selectedRecommendation.title)}
                      className="flex-1 py-2 px-4 rounded-lg text-sm font-semibold bg-card border border-border text-foreground hover:border-primary/30 transition-all"
                    >
                      Ignore
                    </button>
                  </div>
                )}

                {selectedRecommendation.status === 'applied' && (
                  <div className="flex items-center gap-2 p-3 rounded-lg bg-primary/20 border border-primary-500 mt-2">
                    <Check className="h-5 w-5 text-primary" />
                    <span className="text-sm text-primary">Applied {selectedRecommendation.appliedAt}</span>
                  </div>
                )}
              </div>
            ) : (
              <div className="flex flex-col items-center justify-center h-full text-center py-12">
                <Sparkles className="h-10 w-10 sm:h-12 sm:w-12 text-background mb-4" />
                <p className="text-sm sm:text-base text-muted-foreground">Select a recommendation to view details</p>
              </div>
            )}
          </div>
        </div>
      </div>

      {/* AI Metrics */}
      <div className="bg-card rounded-2xl p-4 sm:p-6 border border-border">
        <div className="flex items-center gap-3 mb-6">
          <div>
            <h3 className="text-lg font-semibold text-foreground">AI Workflow Analysis Metrics</h3>
            <p className="text-sm text-muted-foreground">Track AI workflow optimization accuracy and impact</p>
          </div>
        </div>
        
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-3 sm:gap-4">
          <div className="bg-background rounded-lg p-3 sm:p-4 border border-border text-center">
            <div className="text-xl sm:text-2xl font-bold text-primary">94%</div>
            <div className="text-xs sm:text-sm text-muted-foreground">Accuracy Rate</div>
          </div>
          <div className="bg-background rounded-lg p-3 sm:p-4 border border-border text-center">
            <div className="text-xl sm:text-2xl font-bold text-primary">+23%</div>
            <div className="text-xs sm:text-sm text-muted-foreground">Avg Efficiency Gain</div>
          </div>
          <div className="bg-background rounded-lg p-3 sm:p-4 border border-border text-center">
            <div className="text-xl sm:text-2xl font-bold text-primary">87%</div>
            <div className="text-xs sm:text-sm text-muted-foreground">Implementation Rate</div>
          </div>
          <div className="bg-background rounded-lg p-3 sm:p-4 border border-border text-center">
            <div className="text-xl sm:text-2xl font-bold text-primary">2.3h</div>
            <div className="text-xs sm:text-sm text-muted-foreground">Time Saved/Day</div>
          </div>
        </div>
      </div>

      {/* Learning Progress & Automation Opportunities */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-4 sm:gap-6">
        {/* Learning Progress */}
        <div className="bg-card rounded-2xl p-4 sm:p-6 border border-border">
          <div className="flex items-center gap-3 mb-4 sm:mb-6">
            <div>
              <h3 className="text-lg font-semibold text-foreground">Workflow Learning Progress</h3>
              <p className="text-sm text-muted-foreground">AI workflow pattern recognition improvement</p>
            </div>
          </div>
          <div className="space-y-3">
            {[
              { label: 'Workflow Pattern Recognition', value: 83 },
              { label: 'Workflow Prediction Accuracy', value: 91 },
              { label: 'Workflow Optimization Detection', value: 76 },
            ].map((item, idx) => (
              <div key={idx} className="flex items-center justify-between">
                <span className="text-xs sm:text-sm text-muted-foreground">{item.label}</span>
                <div className="flex items-center gap-2">
                  <div className="w-[60%] sm:w-24 bg-border rounded-full h-2">
                    <div className="bg-primary h-2 rounded-full" style={{ width: `${item.value}%` }} />
                  </div>
                  <span className="text-xs sm:text-sm text-primary">{item.value}%</span>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Automation Opportunities */}
        <div className="bg-card rounded-2xl p-4 sm:p-6 border border-border">
          <div className="flex items-center gap-3 mb-4 sm:mb-6">
            <div>
              <h3 className="text-lg font-semibold text-foreground">Workflow Automation Opportunities</h3>
              <p className="text-sm text-muted-foreground">Workflow steps ready for automation</p>
            </div>
          </div>
          <div className="space-y-3">
            {[
              { task: 'Data Entry Tasks', percent: '42%', level: 'High', color: 'text-primary' },
              { task: 'Report Generation', percent: '28%', level: 'Medium', color: 'text-orange-400' },
              { task: 'Email Notifications', percent: '15%', level: 'High', color: 'text-primary' },
            ].map((item, idx) => (
              <div key={idx} className="bg-background rounded-lg p-3 border border-border">
                <div className="flex items-center justify-between">
                  <div>
                    <div className="text-foreground font-medium">{item.task}</div>
                    <div className="text-xs text-muted-foreground">{item.percent} of manual work</div>
                  </div>
                  <div className={`${item.color} font-semibold`}>{item.level}</div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
