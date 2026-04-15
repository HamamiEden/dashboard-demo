// ---------------------------------------------------------------------------
// Mock API — all data is static. Replace individual exports with real API
// calls when the backend is ready.
// ---------------------------------------------------------------------------

export interface KpiData {
  protectedAgents: number;
  totalRisks: number;
  securityEvents: number;
  tokenUsage: { used: number; total: number; percent: number };
}

export const mockKpi: KpiData = {
  protectedAgents: 14,
  totalRisks: 37,
  securityEvents: 8,
  tokenUsage: { used: 3_200_000, total: 10_000_000, percent: 32 },
};

// ---------------------------------------------------------------------------
// Heatmap: Severity (rows) × Business Priority (columns)
// ---------------------------------------------------------------------------
export type SeverityLevel = 'Critical' | 'High' | 'Medium' | 'Low';
export type PriorityLevel = 'Low' | 'Medium' | 'High' | 'Critical';

export interface HeatmapCell {
  severity: SeverityLevel;
  priority: PriorityLevel;
  count: number;
}

export const severityLevels: SeverityLevel[] = ['Critical', 'High', 'Medium', 'Low'];
export const priorityLevels: PriorityLevel[] = ['Low', 'Medium', 'High', 'Critical'];

export const mockHeatmap: HeatmapCell[] = [
  // Critical severity
  { severity: 'Critical', priority: 'Low',      count: 1 },
  { severity: 'Critical', priority: 'Medium',   count: 3 },
  { severity: 'Critical', priority: 'High',     count: 7 },
  { severity: 'Critical', priority: 'Critical', count: 5 },
  // High severity
  { severity: 'High',     priority: 'Low',      count: 2 },
  { severity: 'High',     priority: 'Medium',   count: 4 },
  { severity: 'High',     priority: 'High',     count: 3 },
  { severity: 'High',     priority: 'Critical', count: 8 },
  // Medium severity
  { severity: 'Medium',   priority: 'Low',      count: 4 },
  { severity: 'Medium',   priority: 'Medium',   count: 2 },
  { severity: 'Medium',   priority: 'High',     count: 1 },
  { severity: 'Medium',   priority: 'Critical', count: 0 },
  // Low severity
  { severity: 'Low',      priority: 'Low',      count: 6 },
  { severity: 'Low',      priority: 'Medium',   count: 3 },
  { severity: 'Low',      priority: 'High',     count: 2 },
  { severity: 'Low',      priority: 'Critical', count: 1 },
];

// ---------------------------------------------------------------------------
// Token Usage Trend — daily data points for the last 12 days
// ---------------------------------------------------------------------------
export interface TokenTrendPoint {
  date: string; // "MM/DD"
  tokens: number;
}

export const mockTokenTrend: TokenTrendPoint[] = [
  { date: '07/04', tokens: 0 },
  { date: '08/04', tokens: 120_000 },
  { date: '09/04', tokens: 80_000 },
  { date: '10/04', tokens: 310_000 },
  { date: '11/04', tokens: 240_000 },
  { date: '12/04', tokens: 450_000 },
  { date: '13/04', tokens: 380_000 },
  { date: '14/04', tokens: 620_000 },
  { date: '15/04', tokens: 510_000 },
  { date: '16/04', tokens: 700_000 },
  { date: '17/04', tokens: 590_000 },
  { date: '18/04', tokens: 320_000 },
];

// ---------------------------------------------------------------------------
// Top Used Agents
// ---------------------------------------------------------------------------
export interface AgentUsage {
  id: string;
  name: string;
  requests: number;
}

export const mockTopAgents: AgentUsage[] = [
  { id: 'a1', name: 'CodeReview Agent',       requests: 1_842 },
  { id: 'a2', name: 'SecurityScan Agent',     requests: 1_203 },
  { id: 'a3', name: 'DataPipeline Agent',     requests: 987 },
  { id: 'a4', name: 'Compliance Monitor',     requests: 754 },
  { id: 'a5', name: 'Threat Intelligence',    requests: 612 },
];

// ---------------------------------------------------------------------------
// Security Events Pie — LLM vs Agentic breakdown
// ---------------------------------------------------------------------------
export interface SecurityEventSlice {
  id: string;
  name: string;
  value: number;
}

export const mockSecurityEventsLLM: SecurityEventSlice[] = [
  { id: 'a1', name: 'A1', value: 18 },
  { id: 'a2', name: 'A2', value: 14 },
  { id: 'a3', name: 'A3', value: 22 },
  { id: 'a4', name: 'A4', value: 9 },
  { id: 'a5', name: 'A5', value: 17 },
  { id: 'a6', name: 'A6', value: 11 },
  { id: 'a7', name: 'A7', value: 5 },
  { id: 'a8', name: 'A8', value: 8 },
  { id: 'a9', name: 'A9', value: 13 },
  { id: 'a10', name: 'A10', value: 3 },
];

export const mockSecurityEventsAgentic: SecurityEventSlice[] = [
  { id: 'a1', name: 'A1', value: 30 },
  { id: 'a2', name: 'A2', value: 12 },
  { id: 'a3', name: 'A3', value: 8 },
  { id: 'a4', name: 'A4', value: 25 },
  { id: 'a5', name: 'A5', value: 15 },
  { id: 'a6', name: 'A6', value: 4 },
  { id: 'a7', name: 'A7', value: 19 },
  { id: 'a8', name: 'A8', value: 7 },
  { id: 'a9', name: 'A9', value: 11 },
  { id: 'a10', name: 'A10', value: 6 },
];

// ---------------------------------------------------------------------------
// Date range
// ---------------------------------------------------------------------------
export const mockCycleLabel = 'Cycle 01/04 - 01/05';
export const mockTimeRange = { start: '07/04/26 16:02', end: '14/04/26 16:02' };
