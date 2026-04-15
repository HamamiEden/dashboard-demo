import React from 'react';
import Chip, { type ChipProps } from '@mui/material/Chip';
import { colorTokens } from '../theme/tokens';

export type BadgeSeverity = 'critical' | 'high' | 'medium' | 'low';
export type BadgeVariant = 'filled' | 'outlined' | 'soft';

export interface BadgeProps extends Omit<ChipProps, 'color' | 'variant'> {
  severity?: BadgeSeverity;
  variant?: BadgeVariant;
  count?: number;
}

const severityColors: Record<BadgeSeverity, { bg: string; text: string; border: string }> = {
  critical: {
    bg: colorTokens.severity.critical.light,
    text: colorTokens.severity.critical.dark,
    border: colorTokens.severity.critical.base,
  },
  high: {
    bg: colorTokens.severity.high.light,
    text: colorTokens.severity.high.dark,
    border: colorTokens.severity.high.base,
  },
  medium: {
    bg: colorTokens.severity.medium.light,
    text: colorTokens.severity.medium.dark,
    border: colorTokens.severity.medium.base,
  },
  low: {
    bg: colorTokens.severity.low.light,
    text: colorTokens.severity.low.dark,
    border: colorTokens.severity.low.base,
  },
};

export const Badge: React.FC<BadgeProps> = ({
  severity,
  variant = 'soft',
  count,
  label,
  sx,
  ...rest
}) => {
  const colors = severity ? severityColors[severity] : null;

  const softStyles = colors
    ? {
        backgroundColor: colors.bg,
        color: colors.text,
        border: variant === 'outlined' ? `1px solid ${colors.border}` : 'none',
        fontWeight: 600,
        fontSize: '11px',
      }
    : {};

  return (
    <Chip
      label={count !== undefined ? count : label}
      size="small"
      sx={{ borderRadius: '6px', height: '22px', ...softStyles, ...sx }}
      {...rest}
    />
  );
};

export default Badge;
