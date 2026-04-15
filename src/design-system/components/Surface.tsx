import React from 'react';
import Paper, { type PaperProps } from '@mui/material/Paper';
import Box from '@mui/material/Box';
import Typography from '@mui/material/Typography';
import { radiusTokens, shadowTokens, spacingTokens } from '../theme/tokens';

export type SurfaceElevation = 'flat' | 'raised' | 'floating';

export interface SurfaceProps extends Omit<PaperProps, 'elevation' | 'title'> {
  elevation?: SurfaceElevation;
  /** Optional panel title rendered in the header area */
  title?: React.ReactNode;
  /** Optional actions rendered at the top-right */
  actions?: React.ReactNode;
  /** Inner padding size */
  padding?: 'none' | 'sm' | 'md' | 'lg';
  children?: React.ReactNode;
}

const shadowMap: Record<SurfaceElevation, string> = {
  flat: 'none',
  raised: shadowTokens.md,
  floating: shadowTokens.lg,
};

const paddingMap: Record<NonNullable<SurfaceProps['padding']>, string> = {
  none: spacingTokens[0],
  sm: spacingTokens[3],
  md: spacingTokens[4],
  lg: spacingTokens[6],
};

export const Surface: React.FC<SurfaceProps> = ({
  elevation = 'flat',
  title,
  actions,
  padding = 'md',
  children,
  sx,
  ...rest
}) => {
  const hasHeader = title !== undefined || actions !== undefined;

  return (
    <Paper
      sx={{
        borderRadius: radiusTokens.lg,
        boxShadow: shadowMap[elevation],
        overflow: 'hidden',
        ...sx,
      }}
      {...rest}
    >
      {hasHeader && (
        <Box
          sx={(theme) => ({
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            px: paddingMap[padding],
            py: spacingTokens[3],
            borderBottom: `1px solid ${theme.palette.divider}`,
          })}
        >
          {typeof title === 'string' ? (
            <Typography variant="body1" sx={{ fontWeight: 600 }}>
              {title}
            </Typography>
          ) : (
            title
          )}
          {actions && <Box sx={{ display: 'flex', gap: 1 }}>{actions}</Box>}
        </Box>
      )}
      <Box sx={{ p: paddingMap[padding] }}>{children}</Box>
    </Paper>
  );
};

export default Surface;
