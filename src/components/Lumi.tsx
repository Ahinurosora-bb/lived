import MaterialIcons from '@expo/vector-icons/MaterialIcons';
import type { ComponentProps } from 'react';
import { Image, View } from 'react-native';

import { outfitFor } from '@/content';
import type { Mood } from '@/lib/mood';
import { useApp } from '@/state/store';
import { useTheme } from '@/state/useTheme';

// The artwork has one portrait per outfit, so a small badge shows the mood.
const BADGES: Record<Mood, ComponentProps<typeof MaterialIcons>['name']> = {
  Waiting: 'hourglass-empty',
  Curious: 'search',
  Happy: 'sentiment-satisfied',
  Thoughtful: 'lightbulb-outline',
  'Gently concerned': 'favorite-border',
  Celebrating: 'auto-awesome',
};

// Lumi's portrait, dressed for the book being read.
export function Lumi({ size = 44, mood, label = 'Lumi' }: { size?: number; mood?: Mood; label?: string }) {
  const { book } = useApp();
  const theme = useTheme();
  const border = theme.dark ? theme.accent : theme.text;
  const badge = Math.max(18, size * 0.28);
  return (
    <View accessible accessibilityRole="image" accessibilityLabel={mood ? `${label}, ${mood.toLowerCase()}` : label} style={{ width: size, height: size }}>
      <Image source={outfitFor(book?.id)} style={{ width: size, height: size, borderRadius: size / 2, borderWidth: 1, borderColor: border }} />
      {mood && (
        <View
          style={{
            position: 'absolute',
            right: -4,
            bottom: -4,
            width: badge,
            height: badge,
            borderRadius: badge / 2,
            alignItems: 'center',
            justifyContent: 'center',
            backgroundColor: theme.raised,
            borderWidth: 1,
            borderColor: border,
          }}>
          <MaterialIcons name={BADGES[mood]} size={badge * 0.65} color={theme.text} />
        </View>
      )}
    </View>
  );
}
