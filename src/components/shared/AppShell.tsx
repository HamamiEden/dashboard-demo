// src/components/shared/AppShell.tsx
//
// The single source of truth for the app frame.
// Renders the top header + sidebar; children go into the scrollable main area.
// Nothing here knows about pages – it only handles chrome.

import React, { useState } from 'react';
import Box from '@mui/material/Box';
import Typography from '@mui/material/Typography';
import DarkModeOutlinedIcon from '@mui/icons-material/DarkModeOutlined';
import LightModeOutlinedIcon from '@mui/icons-material/LightModeOutlined';

import { Sidebar, type NavItemId } from './Sidebar';
import { Toggle } from '../../design-system/components/Toggle';
import { typographyTokens } from '../../design-system/theme/tokens';

export interface AppShellProps {
  /** Which nav item is highlighted. Controlled by the router / App. */
  activeNav: NavItemId;
  /** Called when the user clicks a nav item. App updates its state + swaps the page. */
  onNavigate: (id: NavItemId) => void;
  darkMode: boolean;
  onToggleDark: (val: boolean) => void;
  children: React.ReactNode;
}

export const AppShell: React.FC<AppShellProps> = ({
  activeNav,
  onNavigate,
  darkMode,
  onToggleDark,
  children,
}) => {
  return (
    <Box
      sx={{ display: 'flex', flexDirection: 'column', height: '100vh', overflow: 'hidden' }}
    >
      {/* ── Top header ─────────────────────────────────────────────────── */}
      <Box
        component="header"
        sx={(theme) => ({
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          position: 'relative',
          px: 3,
          py: 1.25,
          borderBottom: `1px solid ${theme.palette.divider}`,
          background: theme.palette.background.paper,
          flexShrink: 0,
          zIndex: 10,
        })}
      >
        <Typography
          sx={{
            fontWeight: typographyTokens.fontWeight.bold,
            fontSize: typographyTokens.fontSize.lg,
            letterSpacing: 2,
            textTransform: 'uppercase',
          }}
        >
          Radware Agentic Protection
        </Typography>

        <Box sx={{ position: 'absolute', right: 24, display: 'flex', alignItems: 'center' }}>
          <Toggle
            checked={darkMode}
            onChange={onToggleDark}
            label="Dark mode"
            labelPlacement="end"
            icon={
              darkMode
                ? <DarkModeOutlinedIcon sx={{ fontSize: 14 }} />
                : <LightModeOutlinedIcon sx={{ fontSize: 14 }} />
            }
            size="sm"
          />
        </Box>
      </Box>

      {/* ── Body: sidebar + scrollable main ────────────────────────────── */}
      <Box sx={{ display: 'flex', flex: 1, overflow: 'hidden' }}>
        <Sidebar activeItem={activeNav} onNavigate={onNavigate} />

        {/*
          The <main> element:
          - flex: 1        → takes all remaining horizontal space
          - overflow: auto → only THIS area scrolls; header + sidebar stay fixed
          - Children are responsible for their own internal layout/padding
        */}
        <Box
          component="main"
          sx={(theme) => ({
            flex: 1,
            overflow: 'auto',
            background: theme.palette.background.default,
            // Prevent any child from accidentally breaking out
            minWidth: 0,
          })}
        >
          {children}
        </Box>
      </Box>
    </Box>
  );
};

export default AppShell;