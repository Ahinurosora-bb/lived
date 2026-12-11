import { router } from 'expo-router';
import { Pressable, Text, View } from 'react-native';

import { Caption, Label, Screen, Small, Title } from '@/components/ui';
import { books } from '@/content';
import { useApp } from '@/state/store';
import { useTheme } from '@/state/useTheme';
import { bookThemes, fonts, radius, spacing, typography } from '@/theme';

export default function BooksScreen() {
  const { book, current, chooseBook } = useApp();
  const theme = useTheme();
  return (
    <Screen>
      <Title>Your shelf</Title>
      <Label>Tap a book to live it</Label>
      {books.map((b) => (
        <Pressable
          key={b.id}
          accessibilityRole="button"
          accessibilityState={{ selected: b.id === book?.id }}
          onPress={() => {
            chooseBook(b.id);
            router.navigate('/');
          }}
          style={{ flexDirection: 'row', gap: spacing.md, paddingTop: spacing.md, borderTopWidth: 1, borderColor: theme.rule }}>
          <View style={{ width: 76, height: 114, padding: spacing.sm, borderRadius: radius.sm, backgroundColor: bookThemes[b.id].cover }}>
            <Text style={{ fontFamily: fonts.display, fontSize: 14, lineHeight: 16, color: bookThemes[b.id].onCover }}>{b.shortTitle}</Text>
          </View>
          <View style={{ flex: 1, gap: spacing.xs }}>
            <Text style={[typography.titleSm, { color: theme.text }]}>{b.title}</Text>
            <Caption>{b.author}</Caption>
            <Small>{b.description}</Small>
            <Caption>{b.id === book?.id ? `Reading now · Day ${current} of 14` : '14 days · 5–8 min a day'}</Caption>
          </View>
        </Pressable>
      ))}
    </Screen>
  );
}
