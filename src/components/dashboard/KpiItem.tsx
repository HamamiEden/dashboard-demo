import React from 'react';
import Box from '@mui/material/Box';
import Typography from '@mui/material/Typography';
import LinearProgress from '@mui/material/LinearProgress';
import IconButton from '@mui/material/IconButton';
import OpenInNewIcon from '@mui/icons-material/OpenInNew';
import { colorTokens, typographyTokens } from '../../design-system/theme/tokens';

export interface KpiItemProps {
  label: string;
  value: string | number;
  /** If provided, renders a progress bar beneath the value */
  progress?: { value: number; max: number; label: string };
  expandable?: boolean;
  onExpand?: () => void;
}

export const KpiItem: React.FC<KpiItemProps> = ({
  label,
  value,
  progress,
  expandable = false,
  onExpand,
}) => {
  return (
    <Box sx={{ display: 'flex', flexDirection: 'column', gap: 0.5, minWidth: 0 }}>
      <Box sx={{ display: 'flex', alignItems: 'center', gap: 0.5 }}>
        <Typography
          variant="caption"
          sx={{ color: colorTokens.neutral[500], fontWeight: typographyTokens.fontWeight.medium }}
        >
          {label}
        </Typography>
        {expandable && (
          <IconButton size="small" onClick={onExpand} sx={{ p: 0.1 }}>
            <OpenInNewIcon sx={{ fontSize: 12, color: colorTokens.neutral[400] }} />
          </IconButton>
        )}
      </Box>

      <Typography
        variant="h3"
        sx={{ fontWeight: typographyTokens.fontWeight.bold, lineHeight: 1.1 }}
      >
        {value}
      </Typography>

      {progress && (
        <Box sx={{ mt: 0.5 }}>
          <LinearProgress
            variant="determinate"
            value={progress.value}
            sx={{
              height: 6,
              borderRadius: 3,
              backgroundColor: colorTokens.neutral[200],
              '& .MuiLinearProgress-bar': {
                backgroundColor: colorTokens.brand.primary,
                borderRadius: 3,
              },
            }}
          />
          <Typography variant="caption" color="text.secondary" sx={{ mt: 0.25, display: 'block' }}>
            {progress.label}
          </Typography>
        </Box>
      )}
    </Box>
  );
};

export default KpiItem;
