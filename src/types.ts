export interface GraphNode {
  id: string;
  metadata: {
    kind: string;
    name: string;
    startEvent?: {
      date: string;
      eventId: string;
      eventType: string;
      metadata: Record<string, unknown>;
      input?: string;
    };
    completeEvent?: {
      date: string;
      eventId: string;
      eventType: string;
      metadata: Record<string, unknown>;
      output?: string;
    };
    execution?: {
      status: string;
      previousStatus: string;
      appId: string;
      workflowId: string;
      name: string;
      startAt: string;
      endAt: string;
      input: string;
      output: string;
    };
  };
}

export interface GraphEdge {
  id: string;
  source: string;
  target: string;
  metadata: {
    navigated?: boolean;
  };
}

export interface GraphData {
  nodes: GraphNode[];
  edges: GraphEdge[];
  updatedAt: string;
}