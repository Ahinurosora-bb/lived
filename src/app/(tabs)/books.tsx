import { router } from 'expo-router';
import { Pressable, Text, View } from 'react-native';

import { Milestones } from '@/components/Milestones';
import { Body, Caption, Label, LinkText, Screen, Small, Title } from '@/components/ui';
import type { Book } from '@/content';
import { dayFor, useApp } from '@/state/store';
import { useTheme } from '@/state/useTheme';
import { fonts, radius, spacing, themeFor, typography } from '@/theme';

export default function BooksScreen() {
  const { book, library, saved } = useApp();
  const theme = useTheme();
  const isFinished = (b: Book) => !!saved.days[b.id]?.[14]?.status;
  const reading = book && !isFinished(book) ? book : null;
  const finished = library.filter(isFinished);
  const others = library.filter((b) => b !== reading && !isFinished(b));

  return (
    <Screen>
      <Title>{book ? 'Your shelf' : 'What are you reading?'}</Title>
      {reading && (
        <>
          <Label>Reading now</Label>
          <BookRow book={reading} />
        </>
      )}
      {others.length > 0 && <Label style={{ paddingTop: spacing.md }}>{book ? 'Up next' : 'Tap a book to live it'}</Label>}
      {others.map((b) => (
        <BookRow key={b.id} book={b} />
      ))}
      {finished.length > 0 && <Label style={{ paddingTop: spacing.md }}>Finished</Label>}
      {finished.map((b) => (
        <FinishedRow key={b.id} book={b} />
      ))}
      <Pressable
        accessibilityRole="button"
        onPress={() => router.push('/add-book')}
        style={{
          marginTop: spacing.md,
          minHeight: 56,
          alignItems: 'center',
          justifyContent: 'center',
          borderWidth: 1,
          borderStyle: 'dashed',
          borderColor: theme.outline,
          borderRadius: radius.default,
        }}>
        <Body>+ Add your own book</Body>
      </Pressable>
    </Screen>
  );
}

function Cover({ book, small }: { book: Book; small?: boolean }) {
  const { cover, onCover } = themeFor(book.id);
  return (
    <View style={{ width: small ? 48 : 84, height: small ? 72 : 122, padding: spacing.sm, borderRadius: radius.sm, backgroundColor: cover }}>
      {!small && (
        <Text numberOfLines={5} style={{ fontFamily: fonts.display, fontSize: 14, lineHeight: 16, color: onCover }}>
          {book.shortTitle}
        </Text>
      )}
    </View>
  );
}

function BookRow({ book }: { book: Book }) {
  const { book: open, saved, chooseBook, removeBook } = useApp();
  const theme = useTheme();
  const records = saved.days[book.id] ?? {};
  const started = Object.keys(records).length > 0;
  const day = dayFor(records);
  const selected = book.id === open?.id;

  const choose = () => {
    chooseBook(book.id);
    // A new book starts with a short interview. A book in progress opens on Today.
    const reader = saved.readers?.[book.id];
    if (started || reader?.profile || reader?.skipped) router.navigate('/');
    else router.push('/interview');
  };

  return (
    <View style={{ borderTopWidth: 1, borderColor: theme.rule, paddingTop: spacing.md }}>
      <Pressable accessibilityRole="button" accessibilityState={{ selected }} onPress={choose} style={{ flexDirection: 'row', gap: spacing.md }}>
        <Cover book={book} />
        <View style={{ flex: 1, gap: spacing.xs }}>
          <Text style={[typography.titleSm, { color: theme.text }]}>{book.title}</Text>
          <Caption>{book.author}</Caption>
          {selected || started ? (
            <>
              <Caption>{`Day ${day} of 14 · ${book.days[day - 1].stage}`}</Caption>
              <View style={{ height: 4, backgroundColor: theme.rule }}>
                <View style={{ height: 4, width: `${(day / 14) * 100}%`, backgroundColor: theme.accent }} />
              </View>
              <Small>{`Now: ${book.days[day - 1].title}`}</Small>
              <Milestones small records={records} />
            </>
          ) : (
            <>
              <Small>{book.description}</Small>
              <Caption>14 days · 5–8 min a day</Caption>
            </>
          )}
        </View>
      </Pressable>
      {book.id.startsWith('own-') && !started && <LinkText title="Remove this book" onPress={() => removeBook(book.id)} />}
    </View>
  );
}

function FinishedRow({ book }: { book: Book }) {
  const { saved } = useApp();
  const theme = useTheme();
  return (
    <View style={{ flexDirection: 'row', gap: spacing.md, borderTopWidth: 1, borderColor: theme.rule, paddingTop: spacing.md }}>
      <Cover book={book} small />
      <View style={{ flex: 1 }}>
        <Text style={[typography.titleSm, { color: theme.text }]}>{book.title}</Text>
        <LinkText title={book.outcome} onPress={() => router.push({ pathname: '/outcome', params: { book: book.id } })} />
        <Milestones small records={saved.days[book.id]} />
      </View>
    </View>
  );
}
