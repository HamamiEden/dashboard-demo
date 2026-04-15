import type { Meta, StoryObj } from '@storybook/react';
import DarkModeOutlinedIcon from '@mui/icons-material/DarkModeOutlined';
import { Toggle } from './Toggle';
import { ThemeProvider, CssBaseline } from '@mui/material';
import { lightTheme, darkTheme } from '../theme/theme';

const meta: Meta<typeof Toggle> = {
  title: 'Design System/Toggle',
  component: Toggle,
  parameters: { layout: 'centered' },
  tags: ['autodocs'],
  argTypes: {
    checked:        { control: 'boolean' },
    disabled:       { control: 'boolean' },
    labelPlacement: { control: 'select', options: ['start', 'end'] },
    size:           { control: 'select', options: ['sm', 'md'] },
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

type Story = StoryObj<typeof Toggle>;

export const Default: Story = {
  args: { checked: false, label: 'Enable feature', onChange: () => {} },
};

export const Checked: Story = {
  args: { checked: true, label: 'Feature enabled', onChange: () => {} },
};

export const WithIcon: Story = {
  args: {
    checked: true,
    label: 'Dark mode',
    icon: <DarkModeOutlinedIcon sx={{ fontSize: 14 }} />,
    onChange: () => {},
  },
};

export const Disabled: Story = {
  args: { checked: false, label: 'Disabled', disabled: true, onChange: () => {} },
};

export const Small: Story = {
  args: { checked: true, label: 'Small toggle', size: 'sm', onChange: () => {} },
};

export const DarkMode: Story = {
  args: { checked: true, label: 'Dark mode', onChange: () => {} },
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
