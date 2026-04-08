export const mockMetrics = {
  dates: Array.from({ length: 14 }, (_, i) => `Apr ${i + 1}`),
  series: {
    dau: [10100, 10250, 10400, 10300, 10600, 10800, 11000, 11500, 12100, 12500, 12400, 12200, 12100, 12050],
    retentionD7: [45.2, 45.5, 45.1, 44.8, 45.0, 44.9, 45.2, 44.5, 43.2, 42.1, 41.5, 41.0, 41.2, 41.5],
    crashRate: [0.12, 0.11, 0.15, 0.14, 0.12, 0.13, 0.15, 0.45, 0.85, 1.2, 1.5, 1.4, 1.45, 1.5],
    apiLatencyP95: [120, 115, 125, 122, 118, 120, 125, 250, 450, 650, 850, 820, 840, 850],
    supportTickets: [45, 42, 48, 50, 45, 40, 55, 85, 120, 150, 190, 210, 205, 200],
    churn: [2.1, 2.0, 2.1, 2.2, 2.1, 2.0, 2.1, 2.3, 2.6, 2.9, 3.2, 3.4, 3.5, 3.5]
  }
};

export const mockFeedback = [
  { id: "FB-001", sentiment: "positive", text: "The new PurpleMerit reporting dashboard is incredibly intuitive. Saves me hours.", time: "10 mins ago" },
  { id: "FB-002", sentiment: "negative", text: "Why is the app so slow today? Taking 5 seconds to load a simple chart.", time: "15 mins ago" },
  { id: "FB-003", sentiment: "negative", text: "Crashed twice while trying to export the new PDF reports. Unusable.", time: "22 mins ago" },
  { id: "FB-004", sentiment: "neutral", text: "I see the new feature, but where did the old export button go?", time: "35 mins ago" },
  { id: "FB-005", sentiment: "positive", text: "Love the dark mode and the new data visualizations!", time: "1 hour ago" },
  { id: "FB-006", sentiment: "negative", text: "API is timing out constantly on the /v2/reports endpoint.", time: "1 hour ago" },
  { id: "FB-007", sentiment: "negative", text: "Getting a 500 error when applying multiple filters.", time: "1.5 hours ago" },
  { id: "FB-008", sentiment: "positive", text: "Great update, the new metrics are exactly what we needed.", time: "2 hours ago" },
  { id: "FB-009", sentiment: "neutral", text: "Is there documentation for the new API endpoints?", time: "2.5 hours ago" },
  { id: "FB-010", sentiment: "negative", text: "Latency is unacceptable. We are missing our SLAs because of your API.", time: "3 hours ago" },
  { id: "FB-011", sentiment: "negative", text: "Rolling back to the previous version until you fix these crashes.", time: "3.5 hours ago" },
  { id: "FB-012", sentiment: "positive", text: "The UI refresh is gorgeous. Good job design team.", time: "4 hours ago" },
  { id: "FB-013", sentiment: "neutral", text: "Can we get role-based access for the new dashboard?", time: "4.5 hours ago" },
  { id: "FB-014", sentiment: "negative", text: "Support is taking forever to respond to my crash reports.", time: "5 hours ago" },
  { id: "FB-015", sentiment: "negative", text: "Data seems to be out of sync by about 5 minutes.", time: "5.5 hours ago" },
  { id: "FB-016", sentiment: "positive", text: "Finally, real-time updates! This is a game changer.", time: "6 hours ago" },
  { id: "FB-017", sentiment: "negative", text: "The app freezes completely when I load more than 1000 rows.", time: "6.5 hours ago" },
  { id: "FB-018", sentiment: "neutral", text: "Are you planning to add CSV export back?", time: "7 hours ago" },
  { id: "FB-019", sentiment: "negative", text: "P95 latency is through the roof. Please investigate.", time: "7.5 hours ago" },
  { id: "FB-020", sentiment: "positive", text: "Setup was a breeze, integrated perfectly with our stack.", time: "8 hours ago" }
];

export const mockReleaseNotes = {
  version: "v2.4.0 (PurpleMerit Feature Rollout)",
  changes: [
    "Introduced new Real-time Reporting Dashboard",
    "Migrated core analytics database to new indexing structure",
    "Added dark mode support across all UI components",
    "Deprecated legacy /v1/export endpoints"
  ],
  knownRisks: [
    "Potential latency spikes during initial database index warming",
    "Legacy export scripts may fail if not updated to /v2",
    "High memory usage on client-side when rendering >5000 data points"
  ]
};

import rawWarRoomOutput from '../../backend/war_room_output.json';

// War Room Simulation Output — dynamically imported from war_room.py execution
export const mockStructuredOutput = {
  decision: rawWarRoomOutput.decision || "PAUSE",
  rationale: rawWarRoomOutput.rationale || [],
  riskRegister: rawWarRoomOutput.risk_register || [],
  actionPlan: rawWarRoomOutput.action_plan_24_48h || [],
  communicationPlan: rawWarRoomOutput.communication_plan || {
    internal: "...",
    external: "..."
  },
  confidenceScore: rawWarRoomOutput.confidence_score || 0,
  confidenceNotes: "Automatically imported from python simulation engine."
};

// Real execution trace from war_room.py — normalise JSON field names
// JSON uses: timestamp, agent, message, tool_called
// UI expects: time,      agent, action,  tool
export const mockAgentTraces: { time: string; agent: string; action: string; tool: string | null }[] =
  (rawWarRoomOutput.trace_log || []).map((t: { timestamp: string; agent: string; message: string; tool_called?: string | null }) => ({
    time:   t.timestamp,
    agent:  t.agent,
    action: t.message,
    tool:   t.tool_called || null,
  }));
