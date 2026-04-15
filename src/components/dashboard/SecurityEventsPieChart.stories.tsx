import type { Meta, StoryObj } from '@storybook/react';
import { SecurityEventsPieChart } from './SecurityEventsPieChart';
import { ThemeProvider, CssBaseline } from '@mui/material';
import { lightTheme, darkTheme } from '../../design-system/theme/theme';
import type { SecurityEventSlice } from '../../api/mockData';

const meta: Meta<typeof SecurityEventsPieChart> = {
  title: 'Dashboard/SecurityEventsPieChart',
  component: SecurityEventsPieChart,
  parameters: { layout: 'padded' },
  tags: ['autodocs'],
  argTypes: {
    height: { control: { type: 'range', min: 150, max: 400, step: 20 } },
  },
  decorators: [
    (Story) => (
      <ThemeProvider theme={lightTheme}>
        <CssBaseline />
        <div style={{ width: 480 }}>
          <Story />
        </div>
      </ThemeProvider>
    ),
  ],
};
export default meta;

type Story = StoryObj<typeof SecurityEventsPieChart>;

export const Default: Story = {};

export const Compact: Story = {
  args: { height: 180 },
};

const singleSlice: SecurityEventSlice[] = [
  { id: 'a1', name: 'A1', value: 100 },
];

export const SingleSlice: Story = {
  args: { llmData: singleSlice },
};

export const DarkMode: Story = {
  decorators: [
    (Story) => (
      <ThemeProvider theme={darkTheme}>
        <CssBaseline />
        <div style={{ padding: 32, background: '#1E293B', width: 480 }}>
          <Story />
        </div>
      </ThemeProvider>
    ),
  ],
};
