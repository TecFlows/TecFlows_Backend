import { useCallback } from 'react';
import ReactFlow, {
  Background,
  Controls,
  MiniMap,
  useNodesState,
  useEdgesState,
} from 'reactflow';
import 'reactflow/dist/style.css';
import { workflowNodes, workflowEdges } from '../data/dummyData';

const nodeStyles = {
  background: '#1A1F0D',
  color: '#fff',
  border: '1px solid #232B12',
  borderRadius: '8px',
  padding: '10px 16px',
  fontSize: '14px',
  fontWeight: '500',
};

const initialNodes = workflowNodes.map(node => ({
  ...node,
  style: nodeStyles,
}));

const initialEdges = workflowEdges.map(edge => ({
  ...edge,
  style: { stroke: '#A6FF00', strokeWidth: 2 },
  labelStyle: { fill: '#A6FF00', fontSize: 12, fontWeight: 500 },
  labelBgStyle: { fill: '#111A00', fillOpacity: 0.9 },
}));

export default function WorkflowMap() {
  const [nodes, setNodes, onNodesChange] = useNodesState(initialNodes);
  const [edges, setEdges, onEdgesChange] = useEdgesState(initialEdges);

  const onConnect = useCallback(
    (params: any) => setEdges((eds) => [...eds, params]),
    [setEdges]
  );

  return (
    <div className="bg-card rounded-2xl p-4 sm:p-6 border border-border hover:border-primary/30 transition-all hover:shadow-lg hover:shadow-primary/10">
      {/* Header */}
      <h3 className="text-lg font-semibold text-foreground mb-3 sm:mb-4 text-left">
        Workflow Map
      </h3>

      {/* React Flow Container */}
      <div className="h-[300px] sm:h-[400px] bg-background rounded-lg overflow-hidden border border-primary/10">
        <ReactFlow
          nodes={nodes}
          edges={edges}
          onNodesChange={onNodesChange}
          onEdgesChange={onEdgesChange}
          onConnect={onConnect}
          fitView
          className="bg-background"
          proOptions={{ hideAttribution: true }}
        >
          <Background color="#232B12" gap={16} />
          <Controls className="bg-card border-border sm:block hidden" />
          <MiniMap
            nodeColor="#A6FF00"
            maskColor="rgba(17, 26, 0, 0.8)"
            className="bg-card border border-border sm:block hidden"
          />
        </ReactFlow>
      </div>

      {/* Status Indicators */}
      <div className="mt-3 sm:mt-4 flex flex-col sm:flex-row items-center justify-center sm:justify-start gap-3 sm:gap-6 text-xs sm:text-sm text-muted-foreground">
        <div className="flex items-center gap-2">
          <div className="w-3 h-3 rounded-full bg-primary animate-pulse"></div>
          <span>Active Flow</span>
        </div>
        <div className="flex items-center gap-2">
          <div className="w-3 h-3 rounded-full bg-border"></div>
          <span>Completed</span>
        </div>
      </div>
    </div>
  );
}
