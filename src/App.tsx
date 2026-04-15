// src/App.tsx
//
// Lightweight "router":
//  - activeNav state drives which page component is rendered
//  - AppShell wraps everything so header + sidebar are never re-mounted
//  - Adding a new page = add a case to PAGE_MAP, nothing else

import React, { useState, useMemo } from 'react';
import { ThemeProvider, CssBaseline } from '@mui/material';
import { lightTheme, darkTheme } from './design-system/theme/theme';

import { type NavItemId } from './components/shared/Sidebar';

// ── Pages ────────────────────────────────────────────────────────────────────
import { AgenticPage }   from './pages/AgenticPage';
import DashboardPage from './pages/DashboardPage';
import AppShell from './components/shared/AppShell';
// Future pages:
// import { AIGuardrailsPage }      from './pages/AIGuardrailsPage';
// import { AISecurityPosturePage } from './pages/AISecurityPosturePage';
// import { SecurityEventsPage }    from './pages/SecurityEventsPage';
// import { LogsPage }              from './pages/LogsPage';

// ── Page registry ─────────────────────────────────────────────────────────────
// Map every NavItemId to a React element.
// Because DashboardPage no longer owns the shell, it only renders its own
// content (subheader + grid). The darkMode props it used for the toggle are
// gone – the toggle now lives entirely inside AppShell.
const buildPageMap = (): Record<NavItemId, React.ReactNode> => ({
  'overview':            <DashboardPage />,
  'agentic':             <AgenticPage />,
  'ai-guardrails':       <PlaceholderPage title="AI Guardrails" />,
  'ai-security-posture': <PlaceholderPage title="AI Security Posture" />,
  'security-events':     <PlaceholderPage title="Security Events" />,
  'logs':                <PlaceholderPage title="Logs" />,
});

// ── Fallback placeholder (inline, no extra file needed) ───────────────────────
function PlaceholderPage({ title }: { title: string }) {
  return (
    <div
      style={{
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        height: '100%',
        color: '#9ca3af',
        fontSize: 18,
        fontWeight: 500,
        letterSpacing: 0.5,
      }}
    >
      {title} — coming soon
    </div>
  );
}

// ── App ───────────────────────────────────────────────────────────────────────
const App: React.FC = () => {
  const [darkMode, setDarkMode]   = useState(false);
  const [activeNav, setActiveNav] = useState<NavItemId>('overview');

  const theme   = useMemo(() => (darkMode ? darkTheme : lightTheme), [darkMode]);
  const pageMap = useMemo(buildPageMap, []); // stable references; re-create if needed

  return (
    <ThemeProvider theme={theme}>
      <CssBaseline />
      <AppShell
        activeNav={activeNav}
        onNavigate={setActiveNav}
        darkMode={darkMode}
        onToggleDark={setDarkMode}
      >
        {pageMap[activeNav]}
      </AppShell>
    </ThemeProvider>
  );
};

export default App;