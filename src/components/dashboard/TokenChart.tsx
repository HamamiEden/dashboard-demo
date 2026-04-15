import React from 'react';
import {
  ResponsiveContainer,
  LineChart,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
} from 'recharts';
import Box from '@mui/material/Box';
import Typography from '@mui/material/Typography';
import Paper from '@mui/material/Paper';
import { useTheme } from '@mui/material/styles';
import { mockTokenTrend, type TokenTrendPoint } from '../../api/mockData';
import { colorTokens, typographyTokens } from '../../design-system/theme/tokens';

interface TooltipEntry { value?: number }
interface ChartTooltipProps { active?: boolean; payload?: TooltipEntry[]; label?: string }

const CustomTooltip: React.FC<ChartTooltipProps> = ({ active, payload, label }) => {
  if (!active || !payload?.length) return null;
  const val = payload[0].value ?? 0;
  return (
    <Paper sx={{ p: 1, fontSize: typographyTokens.fontSize.sm }}>
      <Typography variant="caption" sx={{ display: 'block', fontWeight: 600 }}>{label}</Typography>
      <Typography variant="caption">{(val / 1_000).toFixed(0)}K tokens</Typography>
    </Paper>
  );
};

export interface TokenChartProps {
  data?: TokenTrendPoint[];
  height?: number;
}

export const TokenChart: React.FC<TokenChartProps> = ({
  data = mockTokenTrend,
  height = 160,
}) => {
  const theme = useTheme();
  const isDark = theme.palette.mode === 'dark';
  const gridColor = isDark ? colorTokens.neutral[700] : colorTokens.neutral[200];
  const axisColor = isDark ? colorTokens.neutral[500] : colorTokens.neutral[400];

  return (
    <Box sx={{ width: '100%', height }}>
      <ResponsiveContainer width="100%" height="100%">
        <LineChart data={data} margin={{ top: 4, right: 8, bottom: 0, left: -20 }}>
          <CartesianGrid strokeDasharray="3 3" stroke={gridColor} vertical={false} />
          <XAxis
            dataKey="date"
            tick={{ fontSize: typographyTokens.fontSize.xs, fill: axisColor }}
            axisLine={false}
            tickLine={false}
          />
          <YAxis
            tick={{ fontSize: typographyTokens.fontSize.xs, fill: axisColor }}
            axisLine={false}
            tickLine={false}
            tickFormatter={(v) => (v >= 1_000_000 ? `${v / 1_000_000}M` : v >= 1_000 ? `${v / 1_000}K` : String(v))}
            width={40}
          />
          <Tooltip content={(p) => <CustomTooltip {...(p as unknown as ChartTooltipProps)} />} />
          <Line
            type="monotone"
            dataKey="tokens"
            stroke={colorTokens.brand.primary}
            strokeWidth={2}
            dot={false}
            activeDot={{ r: 4, fill: colorTokens.brand.primary }}
          />
        </LineChart>
      </ResponsiveContainer>
    </Box>
  );
};

export default TokenChart;
