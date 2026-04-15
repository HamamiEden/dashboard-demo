import React from 'react';
import Box from '@mui/material/Box';
import Typography from '@mui/material/Typography';
import Chip from '@mui/material/Chip';
import AccessTimeIcon from '@mui/icons-material/AccessTime';
import CalendarTodayIcon from '@mui/icons-material/CalendarToday';
import { colorTokens, typographyTokens } from '../../design-system/theme/tokens';
import { mockTimeRange } from '../../api/mockData';

export type QuickRange = '1D' | '7D' | '30D' | '90D';

export interface FilterBarProps {
  quickRange?: QuickRange;
  onQuickRangeChange?: (range: QuickRange) => void;
  timeRange?: { start: string; end: string };
  onClearAll?: () => void;
}

const QUICK_RANGES: QuickRange[] = ['1D', '7D', '30D', '90D'];

export const FilterBar: React.FC<FilterBarProps> = ({
  quickRange = '7D',
  onQuickRangeChange,
  timeRange = mockTimeRange,
  onClearAll,
}) => {
  return (
    <Box
      sx={(theme) => ({
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'flex-end',
        gap: 1.5,
        px: 2,
        py: 1,
        borderBottom: `1px solid ${theme.palette.divider}`,
        flexWrap: 'wrap',
      })}
    >
      {/* Clear all */}
      <Typography
        variant="body2"
        color="text.secondary"
        sx={{ cursor: 'pointer', '&:hover': { color: colorTokens.brand.primary } }}
        onClick={onClearAll}
      >
        Clear All
      </Typography>

      {/* Quick range pills */}
      <Box sx={{ display: 'flex', alignItems: 'center', gap: 0.5 }}>
        <AccessTimeIcon sx={{ fontSize: 14, color: colorTokens.neutral[400] }} />
        <Typography variant="caption" color="text.secondary" sx={{ mr: 0.25 }}>
          Quick Range
        </Typography>
        {QUICK_RANGES.map((r) => (
          <Chip
            key={r}
            label={r}
            size="small"
            onClick={() => onQuickRangeChange?.(r)}
            sx={{
              height: 22,
              fontSize: typographyTokens.fontSize.xs,
              fontWeight: typographyTokens.fontWeight.semibold,
              cursor: 'pointer',
              backgroundColor: r === quickRange ? colorTokens.brand.primary : 'transparent',
              color: r === quickRange ? '#fff' : colorTokens.neutral[500],
              border: r === quickRange ? 'none' : `1px solid ${colorTokens.neutral[300]}`,
              '&:hover': {
                backgroundColor: r === quickRange ? colorTokens.brand.primaryHover : colorTokens.neutral[100],
              },
            }}
          />
        ))}
      </Box>

      {/* Time range */}
      <Box sx={{ display: 'flex', alignItems: 'center', gap: 0.5 }}>
        <CalendarTodayIcon sx={{ fontSize: 14, color: colorTokens.neutral[400] }} />
        <Typography variant="caption" color="text.secondary">
          Time Range
        </Typography>
        <Typography
          variant="caption"
          sx={{ fontWeight: typographyTokens.fontWeight.semibold, whiteSpace: 'nowrap' }}
          color="primary"
        >
          {timeRange.start} - {timeRange.end}
        </Typography>
      </Box>
    </Box>
  );
};

export default FilterBar;
