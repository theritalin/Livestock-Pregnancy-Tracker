import { DefaultTheme } from 'react-native-paper';

export const theme = {
  ...DefaultTheme,
  colors: {
    ...DefaultTheme.colors,
    primary: '#2E7D32', // Nature green
    secondary: '#FFA000', // Amber
    background: '#F5F5F6',
    surface: '#FFFFFF',
    error: '#B00020',
    onPrimary: '#FFFFFF',
    onSecondary: '#000000',
    onBackground: '#1E1E1E',
    onSurface: '#1E1E1E',
  },
  roundness: 12,
};
