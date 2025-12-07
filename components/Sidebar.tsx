// components/Sidebar.tsx
'use client';
import React from 'react';
import type { NodeType } from '../types';

const items: { type: NodeType; label: string }[] = [
  { type: 'start', label: 'Start' },
  { type: 'task', label: 'Task' },
  { type: 'approval', label: 'Approval' },
  { type: 'automated', label: 'Automated' },
  { type: 'end', label: 'End' }
];

export default function Sidebar() {
  function onDragStart(e: React.DragEvent, type: NodeType) {
    e.dataTransfer.setData('application/reactflow', type);
    e.dataTransfer.effectAllowed = 'move';
  }

  return (
    <div className="space-y-2 bg-white p-3 rounded shadow">
      <h3 className="font-medium mb-2">Nodes</h3>
      {items.map(i => (
        <div
          key={i.type}
          draggable
          onDragStart={(e) => onDragStart(e, i.type)}
          className="p-2 border rounded cursor-grab hover:bg-gray-50"
        >
          {i.label}
        </div>
      ))}
      <p className="text-xs text-gray-500 mt-2">Drag into canvas</p>
    </div>
  );
}
