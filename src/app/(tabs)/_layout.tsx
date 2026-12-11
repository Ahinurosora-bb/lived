import MaterialIcons from '@expo/vector-icons/MaterialIcons';
import { Tabs } from 'expo-router';
import type { ComponentProps } from 'react';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

import { useTheme } from '@/state/useTheme';
import { spacing, typography } from '@/theme';

type IconName = ComponentProps<typeof MaterialIcons>['name'];

const TABS: { name: string; title: string; icon: IconName }[] = [
  { name: 'index', title: 'Today', icon: 'wb-twilight' },
  { name: 'books', title: 'Books', icon: 'library-books' },
  { name: 'progress', title: 'Progress', icon: 'timeline' },
  { name: 'me', title: 'Me', icon: 'person-outline' },
];

const BAR_HEIGHT = 64;

export default function TabLayout() {
  const insets = useSafeAreaInsets();
  const theme = useTheme();

  return (
    <Tabs
      screenOptions={{
        headerShown: false,
        sceneStyle: { backgroundColor: theme.surface },
        tabBarActiveTintColor: theme.tabActive,
        tabBarInactiveTintColor: theme.muted,
        tabBarLabelPosition: 'below-icon',
        tabBarLabelStyle: typography.caption,
        tabBarStyle: {
          height: BAR_HEIGHT + insets.bottom,
          paddingTop: spacing.xs,
          backgroundColor: theme.raised,
          borderTopWidth: 1,
          borderTopColor: theme.rule,
          elevation: 0,
        },
      }}>
      {TABS.map(({ name, title, icon }) => (
        <Tabs.Screen
          key={name}
          name={name}
          options={{
            title,
            tabBarIcon: ({ color }) => <MaterialIcons name={icon} size={22} style={{ color }} />,
          }}
        />
      ))}
    </Tabs>
  );
}
