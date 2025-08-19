import React, { useState } from 'react';
import { Graph } from './components/Graph';
import { GraphData } from './types';

function App() {
  const [graphData, setGraphData] = useState<GraphData | null>(null);
  const [jsonInput, setJsonInput] = useState('');
  const [error, setError] = useState<string | null>(null);

  const handleJsonInput = (e: React.ChangeEvent<HTMLTextAreaElement>) => {
    setJsonInput(e.target.value);
    setError(null);
  };

  const handleSubmit = () => {
    // Clear existing graph first
    setGraphData(null);

    try {
      const parsedData = JSON.parse(jsonInput);
      
      // Validate the structure
      if (!Array.isArray(parsedData.nodes) || !Array.isArray(parsedData.edges)) {
        throw new Error('Invalid graph data structure. Must contain nodes and edges arrays.');
      }

      // Set new graph data in the next render cycle
      setTimeout(() => {
        setGraphData(parsedData);
      }, 0);
      
      setError(null);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Invalid JSON format');
      setGraphData(null);
    }
  };

  return (
    <div className="min-h-screen bg-gray-100 p-8">
      <div className="max-w-7xl mx-auto space-y-8">
        <h1 className="text-3xl font-bold text-gray-900">Graph Visualization</h1>
        
        <div className="bg-white rounded-lg shadow-lg p-6">
          <div className="space-y-4">
            <label className="block">
              <span className="text-gray-700 font-medium">JSON Input</span>
              <textarea
                className="mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-blue-500 focus:ring focus:ring-blue-200 focus:ring-opacity-50 h-48 font-mono"
                value={jsonInput}
                onChange={handleJsonInput}
                placeholder="Paste your graph JSON here..."
              />
            </label>
            
            <div className="flex items-center gap-4">
              <button
                onClick={handleSubmit}
                className="px-4 py-2 bg-blue-600 text-white rounded-md hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2"
              >
                Render Graph
              </button>
              
              {error && (
                <p className="text-red-600 text-sm">{error}</p>
              )}
            </div>
          </div>
        </div>

        {graphData && (
          <div className="bg-white rounded-lg shadow-lg p-6">
            <Graph data={graphData} />
          </div>
        )}
      </div>
    </div>
  );
}

export default App;