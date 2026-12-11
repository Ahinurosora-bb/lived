import { router } from 'expo-router';
import { Pressable, Text } from 'react-native';

import { useTheme } from '@/state/useTheme';
import { radius, spacing, typography } from '@/theme';

// Quick help in the moment, worded for the book being read.
export function SOSButton({ title }: { title: string }) {
  const theme = useTheme();
  return (
    <Pressable
      accessibilityRole="button"
      accessibilityLabel={`SOS: ${title}`}
      onPress={() => router.push('/sos')}
      style={{
        maxWidth: 140,
        minHeight: 44,
        justifyContent: 'center',
        paddingHorizontal: spacing.sm,
        borderRadius: radius.default,
        borderWidth: 1,
        borderColor: theme.accentText,
      }}>
      <Text style={[typography.caption, { color: theme.accentText, textAlign: 'center' }]}>{title}</Text>
    </Pressable>
  );
}
