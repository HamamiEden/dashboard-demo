import type { Meta, StoryObj } from '@storybook/react';
import Box from '@mui/material/Box';
import { Badge } from './Badge';
import { ThemeProvider, CssBaseline } from '@mui/material';
import { lightTheme, darkTheme } from '../theme/theme';

const meta: Meta<typeof Badge> = {
  title: 'Design System/Badge',
  component: Badge,
  parameters: { layout: 'centered' },
  tags: ['autodocs'],
  argTypes: {
    severity: { control: 'select', options: ['critical', 'high', 'medium', 'low'] },
    variant:  { control: 'select', options: ['filled', 'outlined', 'soft'] },
  },
  decorators: [
    (Story) => (
      <ThemeProvider theme={lightTheme}>
        <CssBaseline />
        <Story />
      </ThemeProvider>
    ),
  ],
};
export default meta;

type Story = StoryObj<typeof Badge>;

export const Critical: Story = {
  args: { severity: 'critical', label: 'Critical' },
};

export const High: Story = {
  args: { severity: 'high', label: 'High' },
};

export const Medium: Story = {
  args: { severity: 'medium', label: 'Medium' },
};

export const Low: Story = {
  args: { severity: 'low', label: 'Low' },
};

export const WithCount: Story = {
  args: { severity: 'critical', count: 42 },
};

export const Outlined: Story = {
  args: { severity: 'high', label: 'High', variant: 'outlined' },
};

export const AllSeverities: Story = {
  render: () => (
    <Box sx={{ display: 'flex', gap: 1, flexWrap: 'wrap' }}>
      <Badge severity="critical" label="Critical" />
      <Badge severity="high"     label="High" />
      <Badge severity="medium"   label="Medium" />
      <Badge severity="low"      label="Low" />
    </Box>
  ),
};

export const DarkMode: Story = {
  render: () => (
    <Box sx={{ display: 'flex', gap: 1, flexWrap: 'wrap' }}>
      <Badge severity="critical" label="Critical" />
      <Badge severity="high"     label="High" />
      <Badge severity="medium"   label="Medium" />
      <Badge severity="low"      label="Low" />
    </Box>
  ),
  decorators: [
    (Story) => (
      <ThemeProvider theme={darkTheme}>
        <CssBaseline />
        <div style={{ padding: 32, background: '#0F172A' }}>
          <Story />
        </div>
      </ThemeProvider>
    ),
  ],
};
