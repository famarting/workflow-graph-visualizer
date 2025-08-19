# Architecture

## System Architecture

The Bolt Workflow Graph application follows a simple, component-based architecture:

```
┌─────────────────────────────────────┐
│               App                   │
│  ┌─────────────────────────────┐    │
│  │        JSON Input           │    │
│  └─────────────────────────────┘    │
│                 │                    │
│                 ▼                    │
│  ┌─────────────────────────────┐    │
│  │          Graph              │    │
│  │  ┌─────────┐  ┌─────────┐   │    │
│  │  │  Nodes  │  │  Edges  │   │    │
│  │  └─────────┘  └─────────┘   │    │
│  └─────────────────────────────┘    │
└─────────────────────────────────────┘
```

## Component Structure

1. **App Component**: The main application container that:
   - Manages state for the graph data
   - Handles JSON input and validation
   - Renders the input form and graph visualization

2. **Graph Component**: Responsible for:
   - Transforming raw graph data into React Flow node and edge objects
   - Computing node positions using a level-based layout algorithm
   - Rendering the interactive graph with proper styling

3. **Node Components**: Custom node renderers for different node types:
   - Start: Entry points for workflows (green)
   - Activity: Standard workflow steps (blue)
   - Condition: Decision points (yellow)
   - End: Termination points (red)

## Data Flow

1. User inputs JSON data containing nodes and edges
2. App component validates the JSON structure
3. Data is passed to the Graph component
4. Graph component processes data:
   - Calculates node levels based on edge connections
   - Positions nodes in a hierarchical layout
   - Creates styled node and edge objects
5. ReactFlow renders the interactive graph visualization

## Data Model

The application uses three primary data structures:

```typescript
interface GraphNode {
  id: string;
  metadata: {
    kind: string;
    name: string;
  };
}

interface GraphEdge {
  id: string;
  source: string;
  target: string;
  metadata: Record<string, unknown>;
}

interface GraphData {
  nodes: GraphNode[];
  edges: GraphEdge[];
  updatedAt: string;
}
```

These structures are transformed into React Flow's internal node and edge representations for rendering. 