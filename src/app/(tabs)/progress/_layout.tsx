import { Stack } from 'expo-router';

import { useTheme } from '@/state/useTheme';

// The Journal opens inside this tab, so Progress stays highlighted.
export const unstable_settings = { initialRouteName: 'index' };

export default function ProgressLayout() {
  const theme = useTheme();
  return <Stack screenOptions={{ headerShown: false, contentStyle: { backgroundColor: theme.surface } }} />;
}
