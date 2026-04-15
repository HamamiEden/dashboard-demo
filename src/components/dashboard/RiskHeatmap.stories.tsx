import type { Meta, StoryObj } from '@storybook/react';
import { RiskHeatmap } from './RiskHeatmap';
import { ThemeProvider, CssBaseline } from '@mui/material';
import { lightTheme, darkTheme } from '../../design-system/theme/theme';
import type { HeatmapCell } from '../../api/mockData';
import { severityLevels, priorityLevels } from '../../api/mockData';

const meta: Meta<typeof RiskHeatmap> = {
  title: 'Dashboard/RiskHeatmap',
  component: RiskHeatmap,
  parameters: { layout: 'padded' },
  tags: ['autodocs'],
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

type Story = StoryObj<typeof RiskHeatmap>;

export const Default: Story = {};

// All zeros
const emptyData: HeatmapCell[] = severityLevels.flatMap((sev) =>
  priorityLevels.map((pri) => ({ severity: sev, priority: pri, count: 0 }))
);

export const Empty: Story = {
  args: { data: emptyData },
};

export const DarkMode: Story = {
  decorators: [
    (Story) => (
      <ThemeProvider theme={darkTheme}>
        <CssBaseline />
        <div style={{ padding: 32, background: '#1E293B' }}>
          <Story />
        </div>
      </ThemeProvider>
    ),
  ],
};
