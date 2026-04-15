// src/pages/DashboardPage.tsx
//
// Pure content page – owns ONLY the subheader (title + KPIs + filter bar)
// and the dashboard grid below it.
// Header, sidebar, dark-mode toggle → AppShell (see App.tsx).

import React, { useState } from 'react';
import Box from '@mui/material/Box';
import Typography from '@mui/material/Typography';

import { KpiItem }               from '../components/dashboard/KpiItem';
import { RiskHeatmap }           from '../components/dashboard/RiskHeatmap';
import { TokenChart }            from '../components/dashboard/TokenChart';
import { TopAgentsTable }        from '../components/dashboard/TopAgentsTable';
import { SecurityEventsPieChart} from '../components/dashboard/SecurityEventsPieChart';
import { FilterBar, type QuickRange } from '../components/dashboard/FilterBar';
import { Panel }                 from '../components/shared/Panel';
import { mockKpi, mockCycleLabel } from '../api/mockData';
import { colorTokens }           from '../design-system/theme/tokens';

// No props needed – dark mode is managed by AppShell now.
export const DashboardPage: React.FC = () => {
  const [quickRange, setQuickRange] = useState<QuickRange>('7D');

  return (
    // This Box fills the <main> element provided by AppShell.
    // display:flex + flexDirection:column lets the subheader stay sticky-ish
    // while the grid below it scrolls naturally inside <main>.
    <Box sx={{ display: 'flex', flexDirection: 'column', minHeight: '100%' }}>

      {/* ── Subheader ──────────────────────────────────────────────────── */}
      <Box
        sx={(theme) => ({
          background: theme.palette.background.paper,
          borderBottom: `1px solid ${theme.palette.divider}`,
          flexShrink: 0,
        })}
      >
        {/* Page title + cycle label */}
        <Box sx={{ display: 'flex', alignItems: 'center', gap: 1.5, px: 3, pt: 2, pb: 1 }}>
          <Typography sx={{ fontWeight: 700 }} variant="body1">
            Overview
          </Typography>
          <Typography
            variant="caption"
            sx={{
              backgroundColor: colorTokens.neutral[100],
              px: 1,
              py: 0.25,
              borderRadius: 1,
              color: colorTokens.neutral[500],
              fontWeight: 500,
            }}
          >
            {mockCycleLabel}
          </Typography>
        </Box>

        {/* KPI strip */}
        <Box
          sx={(theme) => ({
            display: 'grid',
            gridTemplateColumns: 'repeat(4, 1fr)',
            gap: 0,
            px: 3,
            pb: 2,
            '& > *:not(:last-child)': {
              borderRight: `1px solid ${theme.palette.divider}`,
              pr: 3,
              mr: 3,
            },
          })}
        >
          <KpiItem label="Protected Agents" value={mockKpi.protectedAgents} expandable />
          <KpiItem label="Total Risks"       value={mockKpi.totalRisks} />
          <KpiItem label="Security Events"   value={mockKpi.securityEvents} />
          <KpiItem
            label="Token Usage"
            value={`${mockKpi.tokenUsage.percent}%`}
            progress={{
              value: mockKpi.tokenUsage.percent,
              max: 100,
              label: `${mockKpi.tokenUsage.used.toLocaleString()} / ${mockKpi.tokenUsage.total.toLocaleString()}`,
            }}
          />
        </Box>

        {/* Filter bar */}
        <FilterBar quickRange={quickRange} onQuickRangeChange={setQuickRange} />
      </Box>

      {/* ── Dashboard grid ─────────────────────────────────────────────── */}
      <Box
        sx={{
          display: 'grid',
          gridTemplateColumns: '1fr 1fr',
          gap: 2,
          p: 2,
          flex: 1, // fill remaining height if the grid is shorter than the viewport
        }}
      >
        <Panel title="Incident by Severity × Business Priority Matrix" count={0} expandable>
          <RiskHeatmap />
        </Panel>

        <Panel title="Token Usage Trends" expandable>
          <TokenChart height={200} />
        </Panel>

        <Panel title="Top Used Agents">
          <TopAgentsTable />
        </Panel>

        <Panel title="Security Events" count={0} expandable>
          <SecurityEventsPieChart />
        </Panel>
      </Box>
    </Box>
  );
};

export default DashboardPage;