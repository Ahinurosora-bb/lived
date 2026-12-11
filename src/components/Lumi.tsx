import { Image } from 'react-native';

import { outfitFor } from '@/content';
import { useApp } from '@/state/store';
import { useTheme } from '@/state/useTheme';

// Lumi's portrait, dressed for the book being read.
export function Lumi({ size = 44, label = 'Lumi' }: { size?: number; label?: string }) {
  const { book } = useApp();
  const theme = useTheme();
  return (
    <Image
      source={outfitFor(book?.id)}
      accessibilityLabel={label}
      style={{ width: size, height: size, borderRadius: size / 2, borderWidth: 1, borderColor: theme.dark ? theme.accent : theme.text }}
    />
  );
}
