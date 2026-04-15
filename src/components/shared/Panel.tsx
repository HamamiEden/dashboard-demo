import React from 'react';
import Box from '@mui/material/Box';
import Typography from '@mui/material/Typography';
import IconButton from '@mui/material/IconButton';
import OpenInNewIcon from '@mui/icons-material/OpenInNew';
import { colorTokens, radiusTokens, spacingTokens } from '../../design-system/theme/tokens';

export interface PanelProps {
  title?: React.ReactNode;
  count?: number;
  /** If true, renders an external-link icon button next to the title */
  expandable?: boolean;
  onExpand?: () => void;
  /** Slot for controls rendered after the title (e.g. LLM/Agentic tabs) */
  headerExtra?: React.ReactNode;
  children: React.ReactNode;
  minHeight?: number | string;
  noPadding?: boolean;
}

export const Panel: React.FC<PanelProps> = ({
  title,
  count,
  expandable = false,
  onExpand,
  headerExtra,
  children,
  minHeight,
  noPadding = false,
}) => {
  return (
    <Box
      sx={(theme) => ({
        background: theme.palette.background.paper,
        border: `1px solid ${theme.palette.divider}`,
        borderRadius: radiusTokens.lg,
        display: 'flex',
        flexDirection: 'column',
        minHeight,
        overflow: 'hidden',
      })}
    >
      {(title !== undefined || headerExtra) && (
        <Box
          sx={(theme) => ({
            display: 'flex',
            alignItems: 'center',
            gap: 1,
            px: spacingTokens[4],
            py: spacingTokens[3],
            borderBottom: `1px solid ${theme.palette.divider}`,
          })}
        >
          {typeof title === 'string' ? (
            <Typography variant="body1" sx={{ fontWeight: 600, flex: 1 }}>
              {title}
            </Typography>
          ) : (
            <Box sx={{ flex: 1 }}>{title}</Box>
          )}

          {count !== undefined && (
            <Box
              sx={{
                minWidth: 22,
                height: 22,
                borderRadius: radiusTokens.sm,
                backgroundColor: colorTokens.neutral[100],
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                px: '6px',
              }}
            >
              <Typography variant="caption" sx={{ fontWeight: 600 }} color="text.secondary">
                {count}
              </Typography>
            </Box>
          )}

          {expandable && (
            <IconButton size="small" onClick={onExpand} sx={{ p: 0.25 }}>
              <OpenInNewIcon sx={{ fontSize: 14, color: colorTokens.neutral[400] }} />
            </IconButton>
          )}

          {headerExtra}
        </Box>
      )}

      <Box sx={{ flex: 1, p: noPadding ? 0 : spacingTokens[4] }}>
        {children}
      </Box>
    </Box>
  );
};

export default Panel;
