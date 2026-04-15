import type { Meta, StoryObj } from '@storybook/react';
import { TopAgentsTable } from './TopAgentsTable';
import { ThemeProvider, CssBaseline } from '@mui/material';
import { lightTheme, darkTheme } from '../../design-system/theme/theme';

const meta: Meta<typeof TopAgentsTable> = {
  title: 'Dashboard/TopAgentsTable',
  component: TopAgentsTable,
  parameters: { layout: 'padded' },
  tags: ['autodocs'],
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

type Story = StoryObj<typeof TopAgentsTable>;

export const Default: Story = {};

export const Empty: Story = {
  args: { agents: [] },
};

export const SingleRow: Story = {
  args: {
    agents: [{ id: 'a1', name: 'CodeReview Agent', requests: 9999 }],
  },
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
