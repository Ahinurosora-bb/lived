import { router } from 'expo-router';
import { Pressable, Text, View } from 'react-native';

import { Label, Screen, Small, Title } from '@/components/ui';
import { books, looks } from '@/content';
import { useApp } from '@/state/store';
import { colors, radius, spacing, typography } from '@/theme';

export default function BooksScreen() {
  const { book, current, chooseBook } = useApp();
  return (
    <Screen>
      <Title>Your shelf</Title>
      <Label>Tap a book to live it</Label>
      {books.map((b) => (
        <Pressable
          key={b.id}
          accessibilityRole="button"
          accessibilityState={{ selected: b.id === book?.id }}
          onPress={() => { chooseBook(b.id); router.navigate('/'); }}
          style={{ flexDirection: 'row', gap: spacing.md, paddingTop: spacing.md, borderTopWidth: 1, borderColor: colors.outlineVariant }}>
          <View style={{ width: 72, height: 108, padding: spacing.sm, borderRadius: radius.sm, backgroundColor: looks[b.id].cover }}>
            <Text style={{ fontFamily: typography.headlineMd.fontFamily, fontSize: 15, lineHeight: 17, color: looks[b.id].onCover }}>{b.shortTitle}</Text>
          </View>
          <View style={{ flex: 1, gap: spacing.xs }}>
            <Text style={{ ...typography.titleSm, color: colors.ink }}>{b.title}</Text>
            <Small>{b.author}</Small>
            <Small>{b.description}</Small>
            <Text style={{ ...typography.caption, color: colors.onSurfaceVariant }}>{b.id === book?.id ? `Reading now · Day ${current} of 14` : '14 days · 5–8 min a day'}</Text>
          </View>
        </Pressable>
      ))}
    </Screen>
  );
}
