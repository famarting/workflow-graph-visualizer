import { useMemo, useState, useCallback } from 'react';
import ReactFlow, {
  Background,
  Controls,
  Edge,
  Node,
  NodeChange,
  applyNodeChanges,
} from 'reactflow';
import 'reactflow/dist/style.css';
import { GraphData } from '../types';
import { Activity, Condition, Start, End } from './Nodes';

const nodeTypes = {
  activity: Activity,
  condition: Condition,
  start: Start,
  end: End,
};

interface GraphProps {
  data: GraphData | null;
}

export function Graph({ data }: GraphProps) {
  if (!data?.nodes || !data?.edges) {
    return null;
  }

  const [nodes, setNodes] = useState<Node[]>(() => {
    // Create a map to track node levels
    const nodeLevels = new Map<string, number>();
    const startNodes = data.nodes.filter(n => n.id.startsWith('start:'));
    
    // Initialize with start nodes
    startNodes.forEach(node => {
      nodeLevels.set(node.id, 0);
    });

    // If no start nodes found, initialize with the first node
    if (startNodes.length === 0 && data.nodes.length > 0) {
      nodeLevels.set(data.nodes[0].id, 0);
    }

    // Calculate levels for all nodes with a maximum number of iterations
    const MAX_ITERATIONS = data.nodes.length * 2;
    let iterations = 0;
    
    while (iterations < MAX_ITERATIONS) {
      let levelUpdated = false;
      
      data.edges.forEach(edge => {
        const sourceLevel = nodeLevels.get(edge.source);
        if (sourceLevel !== undefined) {
          const currentTargetLevel = nodeLevels.get(edge.target);
          const newTargetLevel = sourceLevel + 1;
          
          if (currentTargetLevel === undefined || currentTargetLevel < newTargetLevel) {
            nodeLevels.set(edge.target, newTargetLevel);
            levelUpdated = true;
          }
        }
      });

      if (!levelUpdated) break;
      iterations++;
    }

    // Handle any remaining nodes
    data.nodes.forEach(node => {
      if (!nodeLevels.has(node.id)) {
        const incomingEdges = data.edges.filter(e => e.target === node.id);
        const level = Math.max(
          0,
          ...incomingEdges.map(e => (nodeLevels.get(e.source) ?? 0) + 1)
        );
        nodeLevels.set(node.id, level);
      }
    });

    // Count nodes at each level for horizontal positioning
    const levelCounts = new Map<number, number>();
    const nodePositions = new Map<number, number>();
    
    nodeLevels.forEach((level) => {
      levelCounts.set(level, (levelCounts.get(level) || 0) + 1);
      nodePositions.set(level, 0);
    });

    return data.nodes.map((node) => {
      const level = nodeLevels.get(node.id) || 0;
      const position = nodePositions.get(level) || 0;
      const totalNodesAtLevel = levelCounts.get(level) || 1;
      
      nodePositions.set(level, position + 1);

      const xOffset = (position - (totalNodesAtLevel - 1) / 2) * 300;
      
      const type = node.id.split(':')[0];
      const nodeType = type === 'event' ? 'activity' : type;

      return {
        id: node.id,
        type: nodeType,
        position: { 
          x: xOffset,
          y: level * 200
        },
        data: { 
          label: node.metadata.name || node.id.split(':')[0].toUpperCase(),
          metadata: node.metadata
        },
        draggable: true,
        connectable: false,
      };
    });
  });

  const edges: Edge[] = useMemo(() => {
    return data.edges.map((edge) => ({
      id: edge.id,
      source: edge.source,
      target: edge.target,
      type: 'straight',
      style: { 
        strokeWidth: 2,
        stroke: edge.metadata.navigated ? '#3b82f6' : '#94a3b8'
      },
      animated: edge.metadata.navigated || false,
      markerEnd: {
        type: 'arrow',
        width: 20,
        height: 20,
      },
    }));
  }, [data.edges]);

  const onNodesChange = useCallback(
    (changes: NodeChange[]) => {
      setNodes((nds) => applyNodeChanges(changes, nds));
    },
    []
  );

  return (
    <div className="w-full h-[800px]">
      <ReactFlow
        nodes={nodes}
        edges={edges}
        nodeTypes={nodeTypes}
        onNodesChange={onNodesChange}
        fitView
        fitViewOptions={{ 
          padding: 0.5,
          includeHiddenNodes: true,
        }}
        className="bg-gray-50"
        minZoom={0.1}
        maxZoom={1.5}
        defaultViewport={{ x: 0, y: 0, zoom: 0.8 }}
        nodesDraggable={true}
        nodesConnectable={false}
        elementsSelectable={true}
      >
        <Background />
        <Controls />
      </ReactFlow>
    </div>
  );
}