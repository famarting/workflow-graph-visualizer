# Usage Guide

## Getting Started

### Installation and Setup

1. Clone the repository
2. Install dependencies:
   ```bash
   npm install
   ```
3. Start the development server:
   ```bash
   npm run dev
   ```
4. Open your browser to the displayed URL (typically http://localhost:5173)

### Building for Production

To create a production build:
```bash
npm run build
```

To preview the production build:
```bash
npm run preview
```

## Using the Application

### Preparing Graph Data

The application expects JSON data in the following format:

```json
{
  "nodes": [
    {
      "id": "start:workflow",
      "metadata": {
        "kind": "start",
        "name": "Start Workflow"
      }
    },
    {
      "id": "activity:process_data",
      "metadata": {
        "kind": "activity",
        "name": "Process Data"
      }
    },
    {
      "id": "end:complete",
      "metadata": {
        "kind": "end",
        "name": "Complete"
      }
    }
  ],
  "edges": [
    {
      "id": "edge-1",
      "source": "start:workflow",
      "target": "activity:process_data",
      "metadata": {}
    },
    {
      "id": "edge-2",
      "source": "activity:process_data",
      "target": "end:complete",
      "metadata": {}
    }
  ],
  "updatedAt": "2023-04-03T10:00:00Z"
}
```

Key requirements:
- Node IDs should follow the format `type:identifier` (e.g., `start:workflow`)
- Supported node types: `start`, `activity`, `condition`, `end`
- Edges must reference valid node IDs in their `source` and `target` properties

### Rendering a Graph

1. Paste your graph JSON into the text area
2. Click the "Render Graph" button
3. If your JSON is valid, the graph will be displayed below the input area
4. If there are any errors, an error message will be displayed

### Interacting with the Graph

- **Pan**: Click and drag on the empty space of the graph
- **Zoom**: Use the mouse wheel or the zoom controls in the bottom right
- **Move Nodes**: Click and drag on any node to reposition it
- **Reset View**: Use the "Fit View" button in the controls panel to reset the view

### Node Types and Visualization

The application visualizes different node types with distinct styles:

- **Start Nodes**: Green rectangles with a play icon
- **Activity Nodes**: Blue rectangles with a circle icon
- **Condition Nodes**: Small yellow dots
- **End Nodes**: Red rectangles with an X icon

Edges are displayed as straight lines with arrows indicating the direction of flow.

## Example Workflows

### Simple Linear Workflow

```json
{
  "nodes": [
    {"id": "start:process", "metadata": {"kind": "start", "name": "Start Process"}},
    {"id": "activity:step1", "metadata": {"kind": "activity", "name": "Step 1"}},
    {"id": "activity:step2", "metadata": {"kind": "activity", "name": "Step 2"}},
    {"id": "end:process", "metadata": {"kind": "end", "name": "End Process"}}
  ],
  "edges": [
    {"id": "e1", "source": "start:process", "target": "activity:step1", "metadata": {}},
    {"id": "e2", "source": "activity:step1", "target": "activity:step2", "metadata": {}},
    {"id": "e3", "source": "activity:step2", "target": "end:process", "metadata": {}}
  ],
  "updatedAt": "2023-04-03T10:00:00Z"
}
```

### Branching Workflow with Conditions

```json
{
  "nodes": [
    {"id": "start:process", "metadata": {"kind": "start", "name": "Start Process"}},
    {"id": "activity:initial", "metadata": {"kind": "activity", "name": "Initial Step"}},
    {"id": "condition:check", "metadata": {"kind": "condition", "name": "Check Condition"}},
    {"id": "activity:pathA", "metadata": {"kind": "activity", "name": "Path A"}},
    {"id": "activity:pathB", "metadata": {"kind": "activity", "name": "Path B"}},
    {"id": "end:process", "metadata": {"kind": "end", "name": "End Process"}}
  ],
  "edges": [
    {"id": "e1", "source": "start:process", "target": "activity:initial", "metadata": {}},
    {"id": "e2", "source": "activity:initial", "target": "condition:check", "metadata": {}},
    {"id": "e3", "source": "condition:check", "target": "activity:pathA", "metadata": {"label": "True"}},
    {"id": "e4", "source": "condition:check", "target": "activity:pathB", "metadata": {"label": "False"}},
    {"id": "e5", "source": "activity:pathA", "target": "end:process", "metadata": {}},
    {"id": "e6", "source": "activity:pathB", "target": "end:process", "metadata": {}}
  ],
  "updatedAt": "2023-04-03T10:00:00Z"
}
``` 