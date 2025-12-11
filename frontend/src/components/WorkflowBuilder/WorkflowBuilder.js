import React, { useState } from 'react';
import { v4 as uuid } from 'uuid';

export default function WorkflowBuilder({ workflow, onChange }) {
  const [draggedNode, setDraggedNode] = useState(null);

  const nodeTypes = [
    { id: 'trigger', label: 'Trigger', color: 'bg-green-100 border-green-500', description: 'Start workflow' },
    { id: 'condition', label: 'Condition', color: 'bg-blue-100 border-blue-500', description: 'Branch logic' },
    { id: 'action', label: 'Action', color: 'bg-purple-100 border-purple-500', description: 'Execute action' },
    { id: 'delay', label: 'Delay', color: 'bg-orange-100 border-orange-500', description: 'Wait time' }
  ];

  const addNode = (nodeType) => {
    const newNode = {
      id: `node-${uuid()}`,
      type: nodeType,
      name: `${nodeType} Node`,
      config: {},
      position: { x: Math.random() * 400, y: Math.random() * 400 }
    };
    onChange({
      ...workflow,
      nodes: [...workflow.nodes, newNode]
    });
  };

  const removeNode = (nodeId) => {
    onChange({
      ...workflow,
      nodes: workflow.nodes.filter(n => n.id !== nodeId),
      connections: workflow.connections.filter(
        c => c.source !== nodeId && c.target !== nodeId
      )
    });
  };

  const updateNode = (nodeId, updates) => {
    onChange({
      ...workflow,
      nodes: workflow.nodes.map(n => n.id === nodeId ? { ...n, ...updates } : n)
    });
  };

  return (
    <div className="grid grid-cols-4 gap-4">
      {/* Node Palette */}
      <div className="card col-span-1 h-fit">
        <h3 className="text-lg font-bold mb-4 text-gray-800">Nodes</h3>
        <div className="space-y-2">
          {nodeTypes.map((nodeType) => (
            <button
              key={nodeType.id}
              onClick={() => addNode(nodeType.id)}
              className={`w-full p-3 rounded border-2 ${nodeType.color} hover:shadow-md transition-shadow text-left`}
            >
              <div className="font-semibold text-sm">{nodeType.label}</div>
              <div className="text-xs text-gray-600">{nodeType.description}</div>
            </button>
          ))}
        </div>

        <h3 className="text-lg font-bold mb-4 mt-6 text-gray-800">Properties</h3>
        <div className="form-group">
          <label className="form-label">Workflow Name</label>
          <input
            type="text"
            className="form-input text-sm"
            value={workflow.name}
            onChange={(e) => onChange({ ...workflow, name: e.target.value })}
          />
        </div>
        <div className="form-group">
          <label className="form-label">Active</label>
          <label className="flex items-center">
            <input
              type="checkbox"
              checked={workflow.isActive || false}
              onChange={(e) => onChange({ ...workflow, isActive: e.target.checked })}
              className="mr-2"
            />
            <span>Enable this workflow</span>
          </label>
        </div>
      </div>

      {/* Canvas */}
      <div className="col-span-3 card" style={{ minHeight: '600px', position: 'relative', overflow: 'auto' }}>
        <h3 className="text-lg font-bold mb-4 text-gray-800">Canvas</h3>
        {workflow.nodes.length === 0 ? (
          <div className="flex items-center justify-center h-96 text-gray-500">
            <p>Drag nodes from the left panel to start building</p>
          </div>
        ) : (
          <div style={{ position: 'relative', width: '100%', height: '500px', border: '1px dashed #ccc', borderRadius: '8px' }}>
            {workflow.nodes.map((node) => (
              <div
                key={node.id}
                style={{
                  position: 'absolute',
                  left: `${node.position.x}px`,
                  top: `${node.position.y}px`,
                  cursor: 'move'
                }}
                className="p-3 bg-white border-2 border-gray-300 rounded shadow hover:shadow-lg transition-shadow"
                draggable
              >
                <div className="flex justify-between items-start min-w-fit">
                  <div>
                    <div className="font-semibold text-sm text-gray-800">{node.name}</div>
                    <div className="text-xs text-gray-600 mt-1">{node.type}</div>
                  </div>
                  <button
                    onClick={() => removeNode(node.id)}
                    className="text-red-600 hover:text-red-800 ml-2"
                  >
                    ×
                  </button>
                </div>
                <input
                  type="text"
                  value={node.name}
                  onChange={(e) => updateNode(node.id, { name: e.target.value })}
                  className="form-input text-xs mt-2"
                  placeholder="Node name"
                />
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
