import type { Meta, StoryObj } from '@storybook/react';
import { TokenChart } from './TokenChart';
import { ThemeProvider, CssBaseline } from '@mui/material';
import { lightTheme, darkTheme } from '../../design-system/theme/theme';
import type { TokenTrendPoint } from '../../api/mockData';

const meta: Meta<typeof TokenChart> = {
  title: 'Dashboard/TokenChart',
  component: TokenChart,
  parameters: { layout: 'padded' },
  tags: ['autodocs'],
  argTypes: {
    height: { control: { type: 'range', min: 100, max: 400, step: 20 } },
  },
  decorators: [
    (Story) => (
      <ThemeProvider theme={lightTheme}>
        <CssBaseline />
        <div style={{ width: 600 }}>
          <Story />
        </div>
      </ThemeProvider>
    ),
  ],
};
export default meta;

type Story = StoryObj<typeof TokenChart>;

export const Default: Story = {
  args: { height: 200 },
};

export const Compact: Story = {
  args: { height: 120 },
};

const flatData: TokenTrendPoint[] = Array.from({ length: 12 }, (_, i) => ({
  date: `${String(i + 1).padStart(2, '0')}/04`,
  tokens: 0,
}));

export const Empty: Story = {
  args: { data: flatData, height: 160 },
};

export const DarkMode: Story = {
  args: { height: 200 },
  decorators: [
    (Story) => (
      <ThemeProvider theme={darkTheme}>
        <CssBaseline />
        <div style={{ padding: 32, background: '#1E293B', width: 600 }}>
          <Story />
        </div>
      </ThemeProvider>
    ),
  ],
};
