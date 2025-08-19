# Features

## Core Features

### 1. JSON Input Processing

- **JSON Validation**: Validates that input conforms to the expected graph data structure
- **Error Handling**: Provides clear error messages when JSON parsing fails or structure is invalid
- **Data Processing**: Processes raw JSON data into the application's internal graph model

### 2. Graph Visualization

- **Node Rendering**: Distinct visual representation for different node types:
  - Start nodes (green with play icon)
  - Activity nodes (blue with circle icon)
  - Condition nodes (yellow minimal style)
  - End nodes (red with X icon)
- **Edge Rendering**: Directed edges with arrow markers indicating flow direction
- **Automatic Layout**: Hierarchical layout algorithm that positions nodes based on their connections:
  - Start nodes at the top
  - Dependent nodes positioned in subsequent levels
  - Horizontal spacing to minimize edge overlaps

### 3. Interactive Controls

- **Node Dragging**: Ability to reposition nodes manually to improve layout
- **Zoom Controls**: Zoom in/out functionality with UI controls and mouse wheel
- **Panning**: Navigate large graphs by clicking and dragging the canvas
- **View Fitting**: Automatically fit the graph to the viewport

### 4. Responsive Design

- **Adaptive Layout**: Responsive container that adapts to different screen sizes
- **Mobile-friendly UI**: Touch interaction support for mobile devices
- **Tailwind Styling**: Clean, modern UI with consistent styling

## Technical Features

### 1. React Flow Integration

- Leverages React Flow library for efficient graph rendering
- Customized node types and styling for workflow-specific visualization
- Optimized handling of large graphs with many nodes

### 2. TypeScript Type Safety

- Strongly typed interface definitions for graph data structures
- Type checking during development to prevent common errors
- Improved code documentation through type definitions

### 3. State Management

- React hooks-based state management for application data
- Efficient updates and re-rendering when graph data changes
- Clean separation of concerns between data management and visualization 