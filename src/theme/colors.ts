export const lightTheme = {
  background: '#FFFFFF',
  surface: '#F8F9FA',
  surfaceSecondary: '#F1F3F4',
  primary: '#007AFF',
  primaryLight: '#E3F2FD',
  text: '#1D1D1F',
  textSecondary: '#8E8E93',
  textTertiary: '#C7C7CC',
  border: '#E5E5EA',
  borderLight: '#F2F2F7',
  success: '#34C759',
  warning: '#FF9500',
  error: '#FF3B30',
  shadow: 'rgba(0, 0, 0, 0.1)',
};

export const darkTheme = {
  background: '#000000',
  surface: '#1C1C1E',
  surfaceSecondary: '#2C2C2E',
  primary: '#0A84FF',
  primaryLight: '#1E3A5F',
  text: '#FFFFFF',
  textSecondary: '#8E8E93',
  textTertiary: '#48484A',
  border: '#38383A',
  borderLight: '#2C2C2E',
  success: '#30D158',
  warning: '#FF9F0A',
  error: '#FF453A',
  shadow: 'rgba(0, 0, 0, 0.3)',
};

export type Theme = typeof lightTheme;
