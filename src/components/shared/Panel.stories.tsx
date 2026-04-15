import type { Meta, StoryObj } from '@storybook/react';
import Typography from '@mui/material/Typography';
import Button from '@mui/material/Button';
import { Panel } from './Panel';
import { ThemeProvider, CssBaseline } from '@mui/material';
import { lightTheme, darkTheme } from '../../design-system/theme/theme';

const meta: Meta<typeof Panel> = {
  title: 'Shared/Panel',
  component: Panel,
  parameters: { layout: 'padded' },
  tags: ['autodocs'],
  decorators: [
    (Story) => (
      <ThemeProvider theme={lightTheme}>
        <CssBaseline />
        <div style={{ maxWidth: 520 }}>
          <Story />
        </div>
      </ThemeProvider>
    ),
  ],
};
export default meta;

type Story = StoryObj<typeof Panel>;

export const Default: Story = {
  args: {
    title: 'Panel Title',
    children: <Typography variant="body2">Panel body content goes here.</Typography>,
  },
};

export const WithCount: Story = {
  args: {
    title: 'Security Events',
    count: 8,
    children: <Typography variant="body2">Content.</Typography>,
  },
};

export const Expandable: Story = {
  args: {
    title: 'Token Usage Trends',
    expandable: true,
    children: <Typography variant="body2">Content.</Typography>,
  },
};

export const WithHeaderExtra: Story = {
  args: {
    title: 'Events',
    headerExtra: (
      <Button size="small" variant="outlined" sx={{ textTransform: 'none', fontSize: 12 }}>
        Export
      </Button>
    ),
    children: <Typography variant="body2">Content.</Typography>,
  },
};

export const NoHeader: Story = {
  args: {
    children: <Typography variant="body2">Panel without a header section.</Typography>,
  },
};

export const DarkMode: Story = {
  args: {
    title: 'Dark Panel',
    count: 3,
    children: <Typography variant="body2">Dark mode content.</Typography>,
  },
  decorators: [
    (Story) => (
      <ThemeProvider theme={darkTheme}>
        <CssBaseline />
        <div style={{ padding: 32, background: '#0F172A', maxWidth: 520 }}>
          <Story />
        </div>
      </ThemeProvider>
    ),
  ],
};
