import MaterialIcons from '@expo/vector-icons/MaterialIcons';
import { Tabs } from 'expo-router';
import type { ComponentProps } from 'react';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

import { bookThemes, colors, spacing, typography } from '@/theme';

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

  return (
    <Tabs
      screenOptions={{
        headerShown: false,
        sceneStyle: { backgroundColor: colors.surface },
        // Later this will follow the book being read.
        tabBarActiveTintColor: bookThemes.atomicHabits.accent,
        tabBarInactiveTintColor: colors.onSurfaceVariant,
        tabBarLabelPosition: 'below-icon',
        tabBarLabelStyle: typography.caption,
        tabBarStyle: {
          height: BAR_HEIGHT + insets.bottom,
          paddingTop: spacing.xs,
          backgroundColor: colors.surfaceRaised,
          borderTopWidth: 1,
          borderTopColor: colors.outlineVariant,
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
