import { GitBranch, FileText, Sparkles, BarChart3, Settings, Users } from 'lucide-react';

interface NavTile {
  id: string;
  title: string;
  description: string;
  icon: any;
  view: string;
  color: string;
}

interface QuickNavigationTilesProps {
  onNavigate: (view: string) => void;
}

export default function QuickNavigationTiles({ onNavigate }: QuickNavigationTilesProps) {
  const tiles: NavTile[] = [
    {
      id: '1',
      title: 'Workflow Mapping',
      description: 'Visualize processes',
      icon: GitBranch,
      view: 'workflow',
      color: '#A6FF00',
    },
    {
      id: '2',
      title: 'Reports',
      description: 'Generate insights',
      icon: FileText,
      view: 'reports',
      color: '#A6FF00',
    },
    {
      id: '3',
      title: 'AI Insights',
      description: 'Smart recommendations',
      icon: Sparkles,
      view: 'ai',
      color: '#A6FF00',
    },
    {
      id: '4',
      title: 'Analytics',
      description: 'Performance metrics',
      icon: BarChart3,
      view: 'analytics',
      color: '#A6FF00',
    },
    {
      id: '5',
      title: 'Integrations',
      description: 'Connect systems',
      icon: Settings,
      view: 'integrations',
      color: '#A6FF00',
    },
    {
      id: '6',
      title: 'Team',
      description: 'Manage members',
      icon: Users,
      view: 'settings',
      color: '#A6FF00',
    },
  ];

  return (
    <div className="bg-card rounded-2xl p-4 sm:p-6 border border-border transition-all hover:border-primary/30 hover:shadow-lg hover:shadow-primary/10">
      <h3 className="text-lg font-semibold text-foreground mb-4 sm:mb-6">
        Quick Navigation
      </h3>

      {/* Responsive Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-3 sm:gap-4">
        {tiles.map((tile) => {
          const Icon = tile.icon;
          return (
            <button
              key={tile.id}
              onClick={() => onNavigate(tile.view)}
              className="flex flex-col items-center justify-center gap-2 sm:gap-3 p-4 sm:p-5 bg-background border border-border rounded-xl hover:border-primary/30 hover:shadow-lg hover:shadow-primary/10 transition-all group hover:scale-[1.03] active:scale-[0.98]"
            >
              <div
                className="p-3 sm:p-4 rounded-xl transition-transform group-hover:scale-110"
                style={{ backgroundColor: `${tile.color}20` }}
              >
                <Icon className="h-6 w-6 sm:h-7 sm:w-7" style={{ color: tile.color }} />
              </div>
              <div className="text-center">
                <div className="font-semibold text-foreground text-sm sm:text-base group-hover:text-primary transition-colors">
                  {tile.title}
                </div>
                <div className="text-xs sm:text-sm text-muted-foreground mt-1">{tile.description}</div>
              </div>
            </button>
          );
        })}
      </div>
    </div>
  );
}
