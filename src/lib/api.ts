const API_BASE = 'http://localhost:8000';

export interface TraceEntry {
  time: string;
  agent: string;
  action: string;
  tool: string | null;
}

export interface WarRoomResult {
  decision: string;
  confidence_score: number;
  rationale: string[];
  risk_register: { risk: string; severity: string; mitigation: string }[];
  action_plan_24_48h: { action: string; owner: string; priority: string }[];
  communication_plan: { internal: string; external: string };
  trace_log: { timestamp: string; agent: string; message: string; tool_called?: string | null }[];
}

export async function checkApiStatus(): Promise<boolean> {
  try {
    const r = await fetch(`${API_BASE}/status`, { signal: AbortSignal.timeout(2000) });
    return r.ok;
  } catch { return false; }
}

export async function runSimulation(): Promise<WarRoomResult> {
  const r = await fetch(`${API_BASE}/run`, { method: 'POST' });
  if (!r.ok) {
    const err = await r.json();
    throw new Error(err.detail || 'Simulation failed');
  }
  return r.json();
}

export async function getLatestResult(): Promise<WarRoomResult> {
  const r = await fetch(`${API_BASE}/result`);
  if (!r.ok) throw new Error('No result available');
  return r.json();
}

/** Download content as a file */
export function downloadJSON(data: object, filename = 'war_room_output.json') {
  const blob = new Blob([JSON.stringify(data, null, 2)], { type: 'application/json' });
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url; a.download = filename; a.click();
  URL.revokeObjectURL(url);
}
