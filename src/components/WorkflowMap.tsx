import { useEffect, useState } from 'react';

interface Node {
  id: string;
  label: string;
  x: number;
  y: number;
  status: 'active' | 'warning' | 'complete';
}

export default function WorkflowMap() {
  const [animatedNodes, setAnimatedNodes] = useState<Set<string>>(new Set());

  const nodes: Node[] = [
    { id: '1', label: 'Start', x: 50, y: 150, status: 'complete' },
    { id: '2', label: 'Data Collection', x: 150, y: 150, status: 'complete' },
    { id: '3', label: 'Processing', x: 250, y: 100, status: 'active' },
    { id: '4', label: 'Analysis', x: 250, y: 200, status: 'warning' },
    { id: '5', label: 'Review', x: 350, y: 150, status: 'active' },
    { id: '6', label: 'Deploy', x: 450, y: 150, status: 'active' },
  ];

  const connections = [
    { from: '1', to: '2' },
    { from: '2', to: '3' },
    { from: '2', to: '4' },
    { from: '3', to: '5' },
    { from: '4', to: '5' },
    { from: '5', to: '6' },
  ];

  useEffect(() => {
    const interval = setInterval(() => {
      const randomNode = nodes[Math.floor(Math.random() * nodes.length)].id;
      setAnimatedNodes((prev) => {
        const newSet = new Set(prev);
        newSet.add(randomNode);
        setTimeout(() => {
          setAnimatedNodes((current) => {
            const updated = new Set(current);
            updated.delete(randomNode);
            return updated;
          });
        }, 1000);
        return newSet;
      });
    }, 2000);

    return () => clearInterval(interval);
  }, []);

  const getNodeColor = (status: string) => {
    switch (status) {
      case 'complete':
        return '#4CAF50';
      case 'warning':
        return '#FFA500';
      case 'active':
        return '#A6FF00';
      default:
        return '#666';
    }
  };

  const getNodeFromCoords = (id: string) => {
    return nodes.find((n) => n.id === id);
  };

  return (
    <div className="bg-dark-background rounded-2xl p-6 border border-border hover:border-primary/30 transition-all hover:shadow-lg hover:shadow-primary/10">
      <div className="flex items-center justify-between mb-6">
        <h3 className="text-lg font-semibold text-foreground">Workflow Map</h3>
        <div className="flex items-center gap-4 text-xs">
          <div className="flex items-center gap-2">
            <div className="w-3 h-3 rounded-full bg-[#4CAF50]"></div>
            <span className="text-muted-foreground">Complete</span>
          </div>
          <div className="flex items-center gap-2">
            <div className="w-3 h-3 rounded-full bg-[#A6FF00]"></div>
            <span className="text-muted-foreground">Active</span>
          </div>
          <div className="flex items-center gap-2">
            <div className="w-3 h-3 rounded-full bg-[#FFA500]"></div>
            <span className="text-muted-foreground">Warning</span>
          </div>
        </div>
      </div>

      <div className="relative bg-[#111A00] rounded-xl p-8 overflow-hidden" style={{ minHeight: '300px' }}>
        <svg className="absolute inset-0 w-full h-full">
          {connections.map((conn, idx) => {
            const fromNode = getNodeFromCoords(conn.from);
            const toNode = getNodeFromCoords(conn.to);
            if (!fromNode || !toNode) return null;

            return (
              <g key={idx}>
                <line
                  x1={fromNode.x}
                  y1={fromNode.y}
                  x2={toNode.x}
                  y2={toNode.y}
                  stroke="#333"
                  strokeWidth="2"
                />
                <circle
                  cx={(fromNode.x + toNode.x) / 2}
                  cy={(fromNode.y + toNode.y) / 2}
                  r="3"
                  fill="#A6FF00"
                  className="animate-pulse"
                />
              </g>
            );
          })}
        </svg>

        {nodes.map((node) => (
          <div
            key={node.id}
            className={`absolute transform -translate-x-1/2 -translate-y-1/2 transition-all duration-300 ${
              animatedNodes.has(node.id) ? 'scale-110' : ''
            }`}
            style={{ left: node.x, top: node.y }}
          >
            <div
              className="w-16 h-16 rounded-full flex items-center justify-center shadow-lg cursor-pointer hover:scale-110 transition-transform"
              style={{
                backgroundColor: getNodeColor(node.status),
                boxShadow: `0 0 20px ${getNodeColor(node.status)}40`,
              }}
            >
              <span className="text-xs font-semibold text-background">{node.id}</span>
            </div>
            <div className="absolute top-full mt-2 left-1/2 transform -translate-x-1/2 whitespace-nowrap">
              <span className="text-xs text-muted-foreground bg-dark-background px-2 py-1 rounded">
                {node.label}
              </span>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
