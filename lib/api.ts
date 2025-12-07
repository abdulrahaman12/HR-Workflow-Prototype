// lib/api.ts
export async function fetchAutomations() {
  const res = await fetch('/api/automations');
  if (!res.ok) throw new Error('Failed to load automations');
  return res.json();
}

export async function simulateWorkflow(payload: any) {
  const res = await fetch('/api/simulate', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(payload)
  });
  if (!res.ok) {
    const text = await res.text();
    throw new Error(`Simulation failed: ${text}`);
  }
  return res.json();
}
