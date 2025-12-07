// components/SandboxPanel.tsx
'use client';
import React, { useState } from 'react';
import { useWorkflow } from '../context/WorkflowProvider';

export default function SandboxPanel() {
  const { state } = useWorkflow();
  const [log, setLog] = useState<any[] | null>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  function validate() {
    const nodes = state.nodes;
    if (!nodes.find(n => n.type === 'start')) return 'Missing Start node.';
    if (!nodes.find(n => n.type === 'end')) return 'Missing End node.';
    // basic cycle detection left as improvement
    return null;
  }

  async function runSimulation() {
    setError(null);
    const v = validate();
    if (v) {
      setError(v);
      return;
    }
    setLoading(true);
    try {
      const res = await fetch('/api/simulate', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ nodes: state.nodes, edges: state.edges })
      });
      const json = await res.json();
      if (!res.ok) {
        setError(json?.error || 'Simulation failed');
      } else {
        setLog(json.steps || []);
      }
    } catch (e: any) {
      setError(e.message);
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="bg-white p-3 rounded shadow">
      <h3 className="font-medium">Sandbox / Test</h3>
      <p className="text-sm text-gray-600">Validate and simulate your workflow.</p>

      <div className="mt-3 flex gap-2">
        <button className="px-3 py-1 bg-green-600 text-white rounded" onClick={runSimulation} disabled={loading}>
          {loading ? 'Running...' : 'Run Simulation'}
        </button>
        <button className="px-3 py-1 bg-gray-200 rounded" onClick={() => { setLog(null); setError(null); }}>
          Clear
        </button>
      </div>

      {error && <div className="mt-3 text-red-600">{error}</div>}

      {log && (
        <div className="mt-3">
          <h4 className="font-semibold">Execution Log</h4>
          <ol className="list-decimal ml-6 mt-2 space-y-1 text-sm">
            {log.map((s, idx) => (
              <li key={idx}>
                <div><strong>{s.title || s.nodeId}</strong> — {s.type}</div>
                <div className="text-gray-600 text-xs">{s.result}</div>
              </li>
            ))}
          </ol>
        </div>
      )}
    </div>
  );
}
