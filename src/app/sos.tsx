import { Redirect } from 'expo-router';
import { StatusBar } from 'expo-status-bar';
import { useState } from 'react';
import { Text, View } from 'react-native';

import { Body, Button, Caption, Choice, Field, goBack, Row, Screen, Small, Title, TopBar } from '@/components/ui';
import type { Book } from '@/content';
import { canNotify, schedule } from '@/lib/notifications';
import { useApp } from '@/state/store';
import { ThemeOverride, useTheme } from '@/state/useTheme';
import { colors, radius, sosTheme, spacing, typography } from '@/theme';

export default function SOS() {
  const { book } = useApp();
  if (!book) return <Redirect href="/" />;
  return (
    <ThemeOverride theme={sosTheme}>
      <StatusBar style="light" />
      <Questions book={book} />
    </ThemeOverride>
  );
}

type Answer = 'yes' | 'no';

function Questions({ book }: { book: Book }) {
  const { addPause } = useApp();
  const theme = useTheme();
  const { sos } = book;
  const [answers, setAnswers] = useState<Record<number, Answer>>({});
  const [item, setItem] = useState('');
  const [price, setPrice] = useState('');
  const [message, setMessage] = useState('');

  const finished = sos.questions.every((_, i) => answers[i]);
  const pause = sos.questions.some((q, i) => answers[i] === q.pauseIf);
  const step = pause ? sos.pause : sos.proceed;
  const offerReminder = pause && sos.remindTomorrow;

  const remind = async () => {
    const at = new Date(Date.now() + 24 * 60 * 60 * 1000);
    addPause({ at: new Date().toISOString(), until: at.toISOString(), item: item.trim(), price: price.trim() });
    try {
      if (!(await canNotify(true))) {
        setMessage('Your pause is saved. Notifications are off, so I can’t remind you. You can allow them in your phone’s settings.');
        return;
      }
      await schedule(
        `sos-${at.getTime()}`,
        at,
        'Your 24 hours are up',
        item.trim() ? `Do you still want ${item.trim()}? You decide.` : 'Do you still want it? You decide.',
      );
      setMessage('Set. I’ll remind you this time tomorrow.');
    } catch (error) {
      console.warn(error);
      setMessage('Your pause is saved, but the reminder could not be set.');
    }
  };

  return (
    <Screen>
      <TopBar title={`SOS · ${book.shortTitle}`} />
      <Title>{sos.title}</Title>
      <Small>{sos.intro}</Small>
      {sos.asksForItem && (
        <Row style={{ gap: spacing.md }}>
          <View style={{ flex: 2 }}>
            <Field label="Item" value={item} onChange={setItem} placeholder="Optional" />
          </View>
          <View style={{ flex: 1 }}>
            <Field label="Price" value={price} onChange={setPrice} placeholder="Optional" keyboard="numeric" />
          </View>
        </Row>
      )}
      {sos.questions.map((q, i) => (
        <View key={q.text} style={{ gap: spacing.sm, borderTopWidth: 1, borderTopColor: theme.rule, paddingTop: spacing.md }}>
          <Body>{q.text}</Body>
          <Caption>{q.source}</Caption>
          <Row>
            <Choice title="Yes" selected={answers[i] === 'yes'} onPress={() => setAnswers({ ...answers, [i]: 'yes' })} />
            <Choice title="No" selected={answers[i] === 'no'} onPress={() => setAnswers({ ...answers, [i]: 'no' })} />
          </Row>
        </View>
      ))}
      {finished && (
        <View
          accessibilityLiveRegion="polite"
          style={{ marginTop: spacing.md, padding: spacing.md, gap: spacing.sm, borderRadius: radius.default, backgroundColor: colors.mutedGold }}>
          <Text style={[typography.labelMd, { color: colors.ink }]}>NEXT STEP</Text>
          <Text accessibilityRole="header" style={[typography.headlineMd, { color: colors.ink }]}>
            {step.title}
          </Text>
          <Text style={[typography.bodyMd, { color: colors.ink }]}>{step.body}</Text>
          <Text style={[typography.caption, { color: colors.ink }]}>{step.source}</Text>
          {message ? <Text style={[typography.bodyMd, { color: colors.ink }]}>{message}</Text> : null}
          {offerReminder && !message ? <Button title="Set 24-hour pause" onPress={remind} /> : <Button title="Back to my day" onPress={goBack} />}
        </View>
      )}
    </Screen>
  );
}
