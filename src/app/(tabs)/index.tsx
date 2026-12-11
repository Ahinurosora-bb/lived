import { router } from 'expo-router';
import { useState } from 'react';
import { Image, Pressable, Text, View } from 'react-native';

import { Body, Button, Label, Rule, Screen, Small, Title, Writing } from '@/components/ui';
import { looks } from '@/content';
import { useApp, type Status } from '@/state/store';
import { colors, radius, spacing, typography } from '@/theme';

export default function TodayScreen() {
  const { book, records, current, updateDay } = useApp();
  const [status, setStatus] = useState<Status | null>(null);

  if (!book) {
    return (
      <Screen>
        <Label>LIVED</Label>
        <Title>Some books change the way you think.</Title>
        <Body>Let’s change the way you live. Choose a book to begin.</Body>
        <Button title="Choose a book" onPress={() => router.push('/books')} />
      </Screen>
    );
  }

  const day = book.days[current - 1];
  const record = records[current] ?? {};

  return (
    <Screen>
      <View style={{ flexDirection: 'row', alignItems: 'center', gap: spacing.sm }}>
        <Image source={looks[book.id].lumi} accessibilityLabel="Lumi" style={{ width: 44, height: 44, borderRadius: 22, borderWidth: 1, borderColor: colors.ink }} />
        <Label>{`Day ${current} of 14 · ${day.stage}`}</Label>
      </View>
      <Small>{book.shortTitle}</Small>
      {record.status ? (
        <>
          <Title>{current === 14 ? 'You lived this book.' : 'That’s today done.'}</Title>
          <Body>{record.status === 'Skipped' ? 'Thanks for being honest. That’s useful.' : 'Nicely done. One small action, really lived.'}</Body>
          {current < 14 && <Small>{`Tomorrow: ${book.days[current].title}`}</Small>}
        </>
      ) : record.date ? (
        <>
          <Label>Today’s one action</Label>
          <Title>{day.action.what}</Title>
          <Small>{day.action.when}</Small>
          <Rule />
          <Body>How did it go?</Body>
          <View style={{ flexDirection: 'row', gap: spacing.sm }}>
            {(['Done', 'Partly', 'Skipped'] as const).map((s) => (
              <Pressable
                key={s}
                accessibilityRole="button"
                accessibilityState={{ selected: status === s }}
                onPress={() => setStatus(s)}
                style={{ flex: 1, minHeight: 52, alignItems: 'center', justifyContent: 'center', borderRadius: radius.default, borderWidth: status === s ? 2 : 1, borderColor: status === s ? colors.ink : colors.outlineVariant, backgroundColor: colors.surfaceRaised }}>
                <Text style={{ ...typography.bodyMd, color: colors.ink }}>{s}</Text>
              </Pressable>
            ))}
          </View>
          {status && (
            <>
              <Body>What happened?</Body>
              <Writing label="What happened?" value={record.report ?? ''} onChange={(t) => updateDay(current, { report: t })} />
              <Button title="Save my report" disabled={!record.report?.trim()} onPress={() => { updateDay(current, { status }); setStatus(null); }} />
            </>
          )}
        </>
      ) : (
        <>
          <Title>{day.title}</Title>
          <Body>{day.teaser}</Body>
          <Small>5 min</Small>
          <Button title="Start today’s lesson" onPress={() => router.push('/lesson')} />
        </>
      )}
    </Screen>
  );
}
