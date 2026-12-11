import { Linking, View } from 'react-native';

import { needsSupport } from '@/lib/support';
import { useTheme } from '@/state/useTheme';
import { radius, spacing } from '@/theme';

import { Body, LinkText } from './ui';

// Shown only when the reader's words clearly signal real distress. Nothing is sent anywhere.
export function SupportLine({ text }: { text: string }) {
  const theme = useTheme();
  if (!needsSupport(text)) return null;
  return (
    <View style={{ borderWidth: 1, borderColor: theme.outline, borderRadius: radius.default, backgroundColor: theme.raised, padding: spacing.md }}>
      <Body>That sounds really heavy, and you don’t have to carry it alone. A real person can listen right now. If you are in danger, please call your local emergency number.</Body>
      <LinkText title="Find a free helpline near you" onPress={() => Linking.openURL('https://findahelpline.com').catch(console.warn)} />
    </View>
  );
}
