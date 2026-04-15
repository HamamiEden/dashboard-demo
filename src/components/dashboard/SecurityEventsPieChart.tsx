import React, { useState } from 'react';
import {
  ResponsiveContainer,
  PieChart,
  Pie,
  Cell,
  Tooltip,
  Legend,
} from 'recharts';
import Box from '@mui/material/Box';
import ToggleButton from '@mui/material/ToggleButton';
import ToggleButtonGroup from '@mui/material/ToggleButtonGroup';
import Typography from '@mui/material/Typography';
import Paper from '@mui/material/Paper';
import {
  mockSecurityEventsLLM,
  mockSecurityEventsAgentic,
  type SecurityEventSlice,
} from '../../api/mockData';
import { colorTokens, typographyTokens } from '../../design-system/theme/tokens';

type Mode = 'LLM' | 'Agentic';

interface PieTooltipEntry { name?: string; value?: number }
interface PieTooltipProps { active?: boolean; payload?: PieTooltipEntry[] }

const CustomTooltip: React.FC<PieTooltipProps> = ({ active, payload }) => {
  if (!active || !payload?.length) return null;
  return (
    <Paper sx={{ p: 1, fontSize: typographyTokens.fontSize.sm }}>
      <Typography variant="caption" sx={{ display: 'block', fontWeight: 600 }}>{payload[0].name}</Typography>
      <Typography variant="caption">{payload[0].value} events</Typography>
    </Paper>
  );
};

export interface SecurityEventsPieChartProps {
  llmData?: SecurityEventSlice[];
  agenticData?: SecurityEventSlice[];
  height?: number;
}

export const SecurityEventsPieChart: React.FC<SecurityEventsPieChartProps> = ({
  llmData = mockSecurityEventsLLM,
  agenticData = mockSecurityEventsAgentic,
  height = 260,
}) => {
  const [mode, setMode] = useState<Mode>('LLM');
  const data = mode === 'LLM' ? llmData : agenticData;

  return (
    <Box>
      <Box sx={{ display: 'flex', justifyContent: 'flex-end', mb: 1 }}>
        <ToggleButtonGroup
          exclusive
          value={mode}
          onChange={(_, val) => val && setMode(val)}
          size="small"
          sx={{
            '& .MuiToggleButton-root': {
              fontSize: typographyTokens.fontSize.sm,
              fontWeight: typographyTokens.fontWeight.medium,
              px: 1.5,
              py: 0.25,
              textTransform: 'none',
              borderColor: colorTokens.neutral[300],
              color: colorTokens.neutral[500],
              '&.Mui-selected': {
                color: colorTokens.brand.primary,
                backgroundColor: colorTokens.brand.primaryLight,
              },
            },
          }}
        >
          <ToggleButton value="LLM">LLM</ToggleButton>
          <ToggleButton value="Agentic">Agentic</ToggleButton>
        </ToggleButtonGroup>
      </Box>

      <Box sx={{ height }}>
        <ResponsiveContainer width="100%" height="100%">
          <PieChart>
            <Pie
              data={data}
              dataKey="value"
              nameKey="name"
              cx="50%"
              cy="50%"
              outerRadius={90}
              innerRadius={0}
              strokeWidth={1}
              stroke="transparent"
            >
              {data.map((_, index) => (
                <Cell key={index} fill={colorTokens.chart[index % colorTokens.chart.length]} />
              ))}
            </Pie>
            <Tooltip content={(p) => <CustomTooltip {...(p as unknown as PieTooltipProps)} />} />
            <Legend
              layout="horizontal"
              verticalAlign="bottom"
              iconType="circle"
              iconSize={8}
              formatter={(value) => (
                <span style={{ fontSize: typographyTokens.fontSize.xs, color: colorTokens.neutral[500] }}>
                  {value}
                </span>
              )}
            />
          </PieChart>
        </ResponsiveContainer>
      </Box>
    </Box>
  );
};

export default SecurityEventsPieChart;
