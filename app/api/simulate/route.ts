// app/api/simulate/route.ts
import { NextResponse } from 'next/server';

export async function POST(request: Request) {
  const payload = await request.json();
  // payload: { nodes, edges }
  const nodes = payload.nodes || [];
  const edges = payload.edges || [];

  // Build adjacency map
  const adjacency: Record<string, string[]> = {};
  edges.forEach((e: any) => {
    adjacency[e.source] = adjacency[e.source] || [];
    adjacency[e.source].push(e.target);
  });

  // Find start node
  const start = nodes.find((n: any) => n.type === 'start');
  if (!start) {
    return NextResponse.json({ ok: false, error: 'Start node required' }, { status: 400 });
  }

  // Simple BFS-ish traversal (no complex parallel handling)
  const visited = new Set<string>();
  const log: any[] = [];
  const queue = [start.id];

  while (queue.length) {
    const nid = queue.shift()!;
    if (visited.has(nid)) continue;
    visited.add(nid);
    const node = nodes.find((n: any) => n.id === nid);
    log.push({
      nodeId: nid,
      type: node.type,
      title: node.data?.title || '',
      result: `Mock executed ${node.type}`
    });
    const outs = adjacency[nid] || [];
    outs.forEach((t: string) => queue.push(t));
  }

  return NextResponse.json({ ok: true, steps: log });
}
