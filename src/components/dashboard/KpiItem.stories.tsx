import type { Meta, StoryObj } from '@storybook/react';
import Box from '@mui/material/Box';
import { KpiItem } from './KpiItem';
import { ThemeProvider, CssBaseline } from '@mui/material';
import { lightTheme, darkTheme } from '../../design-system/theme/theme';

const meta: Meta<typeof KpiItem> = {
  title: 'Dashboard/KpiItem',
  component: KpiItem,
  parameters: { layout: 'padded' },
  tags: ['autodocs'],
  decorators: [
    (Story) => (
      <ThemeProvider theme={lightTheme}>
        <CssBaseline />
        <div style={{ width: 220 }}>
          <Story />
        </div>
      </ThemeProvider>
    ),
  ],
};
export default meta;

type Story = StoryObj<typeof KpiItem>;

export const SimpleCount: Story = {
  args: { label: 'Protected Agents', value: 14, expandable: true },
};

export const WithProgress: Story = {
  args: {
    label: 'Token Usage',
    value: '32%',
    progress: { value: 32, max: 100, label: '3,200,000 / 10,000,000' },
  },
};

export const ZeroState: Story = {
  args: { label: 'Total Risks', value: 0 },
};

export const AllKpis: Story = {
  render: () => (
    <Box sx={{ display: 'flex', gap: 4, flexWrap: 'wrap' }}>
      <KpiItem label="Protected Agents" value={14} expandable />
      <KpiItem label="Total Risks"      value={37} />
      <KpiItem label="Security Events"  value={8} />
      <KpiItem
        label="Token Usage"
        value="32%"
        progress={{ value: 32, max: 100, label: '3,200,000 / 10,000,000' }}
      />
    </Box>
  ),
};

export const DarkMode: Story = {
  args: { label: 'Protected Agents', value: 14 },
  decorators: [
    (Story) => (
      <ThemeProvider theme={darkTheme}>
        <CssBaseline />
        <div style={{ padding: 32, background: '#1E293B', width: 220 }}>
          <Story />
        </div>
      </ThemeProvider>
    ),
  ],
};
