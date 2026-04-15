// src/pages/AgenticPage.tsx
//
// Placeholder page for the "Agentic" nav item.
// Shows that header + sidebar persist while only this content area changes.

import React from 'react';
import Box from '@mui/material/Box';
import Typography from '@mui/material/Typography';
import SmartToyOutlinedIcon from '@mui/icons-material/SmartToyOutlined';
import { colorTokens } from '../design-system/theme/tokens';

export const AgenticPage: React.FC = () => {
  return (
    <Box
      sx={{
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        justifyContent: 'center',
        height: '100%',
        gap: 2,
        color: colorTokens.neutral[400],
        userSelect: 'none',
      }}
    >
      <SmartToyOutlinedIcon sx={{ fontSize: 56, opacity: 0.35 }} />
      <Typography
        variant="h6"
        sx={{ fontWeight: 600, color: colorTokens.neutral[500], letterSpacing: 0.5 }}
      >
        Agentic
      </Typography>
      <Typography variant="body2" sx={{ color: colorTokens.neutral[400] }}>
        This page is under construction — header &amp; sidebar are shared.
      </Typography>
    </Box>
  );
};

export default AgenticPage;