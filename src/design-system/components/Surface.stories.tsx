import type { Meta, StoryObj } from '@storybook/react';
import Typography from '@mui/material/Typography';
import { Surface } from './Surface';
import { Button } from './Button';
import { ThemeProvider, CssBaseline } from '@mui/material';
import { lightTheme, darkTheme } from '../theme/theme';

const meta: Meta<typeof Surface> = {
  title: 'Design System/Surface',
  component: Surface,
  parameters: { layout: 'padded' },
  tags: ['autodocs'],
  argTypes: {
    elevation: { control: 'select', options: ['flat', 'raised', 'floating'] },
    padding:   { control: 'select', options: ['none', 'sm', 'md', 'lg'] },
  },
  decorators: [
    (Story) => (
      <ThemeProvider theme={lightTheme}>
        <CssBaseline />
        <div style={{ maxWidth: 480 }}>
          <Story />
        </div>
      </ThemeProvider>
    ),
  ],
};
export default meta;

type Story = StoryObj<typeof Surface>;

export const Default: Story = {
  args: {
    title: 'Panel Title',
    children: <Typography variant="body2">Panel body content goes here.</Typography>,
  },
};

export const WithActions: Story = {
  args: {
    title: 'Panel with Actions',
    actions: <Button variant="secondary" size="sm">Export</Button>,
    children: <Typography variant="body2">Content area.</Typography>,
  },
};

export const Elevated: Story = {
  args: {
    title: 'Elevated Surface',
    elevation: 'raised',
    children: <Typography variant="body2">Raised shadow.</Typography>,
  },
};

export const NoTitle: Story = {
  args: {
    children: <Typography variant="body2">Surface without a header.</Typography>,
  },
};

export const DarkMode: Story = {
  args: {
    title: 'Dark Mode Panel',
    children: <Typography variant="body2">Dark mode surface.</Typography>,
  },
  decorators: [
    (Story) => (
      <ThemeProvider theme={darkTheme}>
        <CssBaseline />
        <div style={{ padding: 32, background: '#0F172A', maxWidth: 480 }}>
          <Story />
        </div>
      </ThemeProvider>
    ),
  ],
};
