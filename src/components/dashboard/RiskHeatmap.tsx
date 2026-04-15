import React from 'react';
import Box from '@mui/material/Box';
import Typography from '@mui/material/Typography';
import {
  mockHeatmap,
  severityLevels,
  priorityLevels,
  type SeverityLevel,
  type PriorityLevel,
} from '../../api/mockData';
import { colorTokens, radiusTokens, typographyTokens } from '../../design-system/theme/tokens';

// ---------------------------------------------------------------------------
// Colour scale: intensity depends on combined severity + priority index
// ---------------------------------------------------------------------------
const SEVERITY_IDX: Record<SeverityLevel, number> = {
  Critical: 3,
  High: 2,
  Medium: 1,
  Low: 0,
};

const PRIORITY_IDX: Record<PriorityLevel, number> = {
  Critical: 3,
  High: 2,
  Medium: 1,
  Low: 0,
};

type CellStyle = {
  background: string;
  text: string;
};

function getCellStyle(severity: SeverityLevel, priority: PriorityLevel, count: number): CellStyle {
  const combined = SEVERITY_IDX[severity] + PRIORITY_IDX[priority]; // 0–6

  if (count === 0) {
    const pastels: Record<SeverityLevel, string> = {
      Critical: colorTokens.severity.critical.light,
      High: colorTokens.severity.high.light,
      Medium: colorTokens.severity.medium.light,
      Low: colorTokens.severity.low.light,
    };
    return { background: pastels[severity], text: colorTokens.neutral[400] };
  }

  if (combined >= 5) return { background: colorTokens.severity.critical.base, text: '#fff' };
  if (combined >= 4) return { background: colorTokens.severity.critical.medium, text: colorTokens.severity.critical.dark };
  if (combined >= 3) return { background: colorTokens.severity.high.medium, text: colorTokens.severity.high.dark };
  if (combined >= 2) return { background: colorTokens.severity.medium.medium, text: colorTokens.severity.medium.dark };
  return { background: colorTokens.severity.low.medium, text: colorTokens.severity.low.dark };
}

function buildIndex(data: typeof mockHeatmap) {
  const map: Record<string, number> = {};
  data.forEach((d) => {
    map[`${d.severity}|${d.priority}`] = d.count;
  });
  return map;
}

const LEGEND: { label: string; color: string }[] = [
  { label: 'Critical', color: colorTokens.severity.critical.base },
  { label: 'High',     color: colorTokens.severity.high.base },
  { label: 'Medium',   color: colorTokens.severity.medium.base },
  { label: 'Low',      color: colorTokens.severity.low.base },
];

export interface RiskHeatmapProps {
  data?: typeof mockHeatmap;
}

export const RiskHeatmap: React.FC<RiskHeatmapProps> = ({ data = mockHeatmap }) => {
  const index = buildIndex(data);
  const CELL_SIZE = 70;

  return (
    <Box sx={{ display: 'flex', alignItems: 'flex-start', gap: 3 }}>
      {/* Y-axis label */}
      <Box
        sx={{
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          writingMode: 'vertical-rl',
          transform: 'rotate(180deg)',
          minHeight: severityLevels.length * (CELL_SIZE + 8),
        }}
      >
        <Typography variant="caption" color="text.secondary" sx={{ fontWeight: 600, letterSpacing: 0.5 }}>
          Severity
        </Typography>
      </Box>

      <Box>
        {/* Grid */}
        <Box
          sx={{
            display: 'grid',
            gridTemplateColumns: `repeat(${priorityLevels.length}, ${CELL_SIZE}px)`,
            gap: 1,
          }}
        >
          {severityLevels.map((sev) =>
            priorityLevels.map((pri) => {
              const count = index[`${sev}|${pri}`] ?? 0;
              const { background, text } = getCellStyle(sev, pri, count);
              return (
                <Box
                  key={`${sev}-${pri}`}
                  sx={{
                    width: CELL_SIZE,
                    height: CELL_SIZE - 8,
                    background,
                    borderRadius: radiusTokens.sm,
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    transition: 'transform 0.15s',
                    cursor: 'default',
                    '&:hover': { transform: 'scale(1.06)', zIndex: 1 },
                  }}
                >
                  <Typography sx={{ fontSize: typographyTokens.fontSize.md, fontWeight: 700, color: text }}>
                    {count}
                  </Typography>
                </Box>
              );
            })
          )}
        </Box>

        {/* X-axis labels */}
        <Box
          sx={{
            display: 'grid',
            gridTemplateColumns: `repeat(${priorityLevels.length}, ${CELL_SIZE}px)`,
            gap: 1,
            mt: 1,
          }}
        >
          {priorityLevels.map((p) => (
            <Typography key={p} variant="caption" sx={{ fontWeight: 600, textAlign: 'center' }} color="text.secondary">
              {p}
            </Typography>
          ))}
        </Box>
        <Typography variant="caption" color="text.secondary" sx={{ fontWeight: 600, textAlign: 'center', display: 'block', mt: 0.5 }}>
          Business Priority
        </Typography>
      </Box>

      {/* Y-axis row labels + legend */}
      <Box sx={{ display: 'flex', flexDirection: 'column', gap: 1, ml: 1 }}>
        {severityLevels.map((sev, i) => (
          <Box key={sev} sx={{ display: 'flex', alignItems: 'center', gap: 1, height: CELL_SIZE - 8 }}>
            <Box
              sx={{
                width: 8,
                height: 8,
                borderRadius: '50%',
                backgroundColor: LEGEND[i].color,
                flexShrink: 0,
              }}
            />
            <Typography variant="caption" color="text.secondary">
              {sev}
            </Typography>
          </Box>
        ))}
      </Box>
    </Box>
  );
};

export default RiskHeatmap;
