import React, { useState } from 'react';
import Box from '@mui/material/Box';
import Typography from '@mui/material/Typography';
import IconButton from '@mui/material/IconButton';
import Tooltip from '@mui/material/Tooltip';
import DashboardOutlinedIcon from '@mui/icons-material/DashboardOutlined';
import SmartToyOutlinedIcon from '@mui/icons-material/SmartToyOutlined';
import SecurityOutlinedIcon from '@mui/icons-material/SecurityOutlined';
import ShieldOutlinedIcon from '@mui/icons-material/ShieldOutlined';
import NotificationsNoneOutlinedIcon from '@mui/icons-material/NotificationsNoneOutlined';
import ArticleOutlinedIcon from '@mui/icons-material/ArticleOutlined';
import ChevronLeftIcon from '@mui/icons-material/ChevronLeft';
import ChevronRightIcon from '@mui/icons-material/ChevronRight';
import { colorTokens, radiusTokens, typographyTokens } from '../../design-system/theme/tokens';

export type NavItemId = 'overview' | 'agentic' | 'ai-guardrails' | 'ai-security-posture' | 'security-events' | 'logs';

export interface NavItem {
  id: NavItemId;
  label: string;
  icon: React.ReactNode;
}

const NAV_ITEMS: NavItem[] = [
  { id: 'overview',            label: 'Overview',            icon: <DashboardOutlinedIcon fontSize="small" /> },
  { id: 'agentic',             label: 'Agentic',             icon: <SmartToyOutlinedIcon fontSize="small" /> },
  { id: 'ai-guardrails',       label: 'AI Guardrails',       icon: <SecurityOutlinedIcon fontSize="small" /> },
  { id: 'ai-security-posture', label: 'AI-Security Posture', icon: <ShieldOutlinedIcon fontSize="small" /> },
  { id: 'security-events',     label: 'Security Events',     icon: <NotificationsNoneOutlinedIcon fontSize="small" /> },
  { id: 'logs',                label: 'Logs',                icon: <ArticleOutlinedIcon fontSize="small" /> },
];

const EXPANDED_WIDTH = 200;
const COLLAPSED_WIDTH = 56;

export interface SidebarProps {
  activeItem?: NavItemId;
  onNavigate?: (id: NavItemId) => void;
}

export const Sidebar: React.FC<SidebarProps> = ({
  activeItem = 'overview',
  onNavigate,
}) => {
  const [collapsed, setCollapsed] = useState(false);

  return (
    <Box
      component="nav"
      sx={(theme) => ({
        width: collapsed ? COLLAPSED_WIDTH : EXPANDED_WIDTH,
        flexShrink: 0,
        height: '100%',
        background: theme.palette.background.paper,
        borderRight: `1px solid ${theme.palette.divider}`,
        display: 'flex',
        flexDirection: 'column',
        transition: 'width 0.2s ease',
        overflow: 'hidden',
        position: 'relative',
      })}
    >
      {/* Collapse toggle */}
      <Box sx={{ display: 'flex', justifyContent: collapsed ? 'center' : 'flex-end', p: 0.75 }}>
        <IconButton
          size="small"
          onClick={() => setCollapsed((c) => !c)}
          sx={{
            backgroundColor: colorTokens.brand.primary,
            color: '#fff',
            width: 24,
            height: 24,
            '&:hover': { backgroundColor: colorTokens.brand.primaryHover },
          }}
        >
          {collapsed ? <ChevronRightIcon sx={{ fontSize: 16 }} /> : <ChevronLeftIcon sx={{ fontSize: 16 }} />}
        </IconButton>
      </Box>

      {/* Nav items */}
      <Box sx={{ display: 'flex', flexDirection: 'column', gap: 0.5, px: 0.75, flex: 1 }}>
        {NAV_ITEMS.map((item) => {
          const isActive = item.id === activeItem;
          return (
            <Tooltip key={item.id} title={collapsed ? item.label : ''} placement="right">
              <Box
                onClick={() => onNavigate?.(item.id)}
                sx={{
                  display: 'flex',
                  alignItems: 'center',
                  gap: 1,
                  px: 1,
                  py: 0.75,
                  borderRadius: radiusTokens.md,
                  cursor: 'pointer',
                  backgroundColor: isActive ? colorTokens.brand.primaryLight : 'transparent',
                  color: isActive ? colorTokens.brand.primary : colorTokens.neutral[600],
                  '&:hover': {
                    backgroundColor: isActive
                      ? colorTokens.brand.primaryLight
                      : colorTokens.neutral[100],
                  },
                  transition: 'background-color 0.15s',
                  overflow: 'hidden',
                  whiteSpace: 'nowrap',
                }}
              >
                <Box
                  sx={{
                    display: 'flex',
                    alignItems: 'center',
                    flexShrink: 0,
                    color: isActive ? colorTokens.brand.primary : colorTokens.neutral[500],
                  }}
                >
                  {item.icon}
                </Box>
                {!collapsed && (
                  <Typography
                    sx={{
                      fontSize: typographyTokens.fontSize.sm,
                      fontWeight: isActive ? typographyTokens.fontWeight.semibold : typographyTokens.fontWeight.medium,
                    }}
                  >
                    {item.label}
                  </Typography>
                )}
              </Box>
            </Tooltip>
          );
        })}
      </Box>
    </Box>
  );
};

export default Sidebar;
