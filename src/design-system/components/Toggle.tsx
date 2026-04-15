import React from 'react';
import FormControlLabel from '@mui/material/FormControlLabel';
import Switch from '@mui/material/Switch';
import { styled } from '@mui/material/styles';
import { colorTokens } from '../theme/tokens';

export interface ToggleProps {
  checked: boolean;
  onChange: (checked: boolean) => void;
  label?: string;
  labelPlacement?: 'start' | 'end';
  size?: 'sm' | 'md';
  disabled?: boolean;
  icon?: React.ReactNode;
}

const StyledSwitch = styled(Switch)(({ theme }) => ({
  '& .MuiSwitch-switchBase.Mui-checked': {
    color: colorTokens.brand.primary,
    '&:hover': { backgroundColor: `${colorTokens.brand.primaryLight}` },
  },
  '& .MuiSwitch-switchBase.Mui-checked + .MuiSwitch-track': {
    backgroundColor: colorTokens.brand.primary,
  },
  '& .MuiSwitch-track': {
    backgroundColor: theme.palette.mode === 'dark' ? colorTokens.neutral[600] : colorTokens.neutral[300],
  },
}));

export const Toggle: React.FC<ToggleProps> = ({
  checked,
  onChange,
  label,
  labelPlacement = 'end',
  size = 'md',
  disabled = false,
  icon,
}) => {
  const switchEl = (
    <StyledSwitch
      checked={checked}
      onChange={(e) => onChange(e.target.checked)}
      size={size === 'sm' ? 'small' : 'medium'}
      disabled={disabled}
    />
  );

  if (!label && !icon) return switchEl;

  return (
    <FormControlLabel
      control={switchEl}
      label={
        <span style={{ display: 'flex', alignItems: 'center', gap: 4 }}>
          {icon}
          {label}
        </span>
      }
      labelPlacement={labelPlacement}
      sx={{ margin: 0, gap: 0.5 }}
    />
  );
};

export default Toggle;
