import { Redirect, router, useLocalSearchParams } from 'expo-router';
import { useEffect } from 'react';
import { View } from 'react-native';

import { coach } from '@/coach';
import { Lumi } from '@/components/Lumi';
import { Body, Button, Caption, Label, Quote, Row, Rule, Screen, Small, Title, TopBar } from '@/components/ui';
import { useApp } from '@/state/store';
import { useTheme } from '@/state/useTheme';
import { spacing } from '@/theme';

// Lumi's weekly letter. It is written once, then kept.
export default function Review() {
  const { book, records, reviews, saveReview, name } = useApp();
  const theme = useTheme();
  const week = Number(useLocalSearchParams<{ week?: string }>().week) === 2 ? 2 : 1;

  const days = book?.days.slice((week - 1) * 7, week * 7) ?? [];
  const ready = days.length > 0 && days.every((d) => records[d.day]?.status);
  const review = reviews[week];
  const next = book?.days[week * 7];

  useEffect(() => {
    if (!ready || review) return;
    let open = true;
    coach
      .generate('weeklyReview', {
        name,
        week,
        days: days.map((d) => {
          const r = records[d.day];
          return {
            principle: d.principle,
            status: r.status!,
            report: r.report ?? '',
            helped: r.reportExtras?.['What helped?'] ?? '',
            hindered: r.reportExtras?.['What got in the way?'] ?? '',
          };
        }),
        nextFocus: next ? `${next.principle}. ${next.objective}.` : 'Keep the two or three actions that felt most like you.',
      })
      .then((letter) => open && saveReview(week, letter))
      .catch(console.warn);
    return () => {
      open = false;
    };
    // Written once, when the week is complete.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [ready, !!review]);

  if (!book || !ready) return <Redirect href="/progress" />;

  // A pull quote is only shown if the reader really wrote it.
  const reports = days.map((d) => records[d.day].report ?? '');
  const quotes = (review?.quotes ?? []).filter((q) => reports.some((r) => r.includes(q)));
  const practised = days.filter((d) => records[d.day].status !== 'Skipped').length;

  return (
    <Screen footer={<Button title="Back to Today" onPress={() => router.navigate('/')} />}>
      <TopBar title={`Weekly review · Week ${week}`} backLabel="Back" />
      <Row style={{ justifyContent: 'space-between' }}>
        <Title style={{ flex: 1 }}>{`Week ${week}, in your words`}</Title>
        <Lumi mood="Thoughtful" />
      </Row>
      {!review ? (
        <Body>Lumi is writing your letter…</Body>
      ) : (
        <>
          <Part title="What you explored" text={review.explored} />
          {quotes[0] && <PullQuote text={quotes[0]} />}
          <Rule />
          <Part title="What helped" text={review.helped} />
          <Part title="What was hard" text={review.hard} />
          {quotes[1] && <PullQuote text={quotes[1]} />}
          <Rule />
          <Part title="A pattern · my interpretation" text={review.pattern} />
          <Part title={week === 1 ? 'Next week’s focus' : 'From here'} text={review.focus} accent />
          <Rule />
          <Row style={{ justifyContent: 'space-between' }}>
            <Small>7-day rhythm</Small>
            <Row style={{ gap: spacing.xs }}>
              {days.map((d) => {
                const status = records[d.day].status;
                return (
                  <View
                    key={d.day}
                    accessible
                    accessibilityLabel={`Day ${d.day}: ${status}`}
                    style={{
                      width: 14,
                      height: 14,
                      borderRadius: 4,
                      borderWidth: 1,
                      borderColor: theme.accent,
                      backgroundColor: status === 'Done' ? theme.accent : status === 'Partly' ? theme.tint : 'transparent',
                    }}
                  />
                );
              })}
            </Row>
          </Row>
          <Caption>{`${practised} principles practised`}</Caption>
        </>
      )}
    </Screen>
  );
}

function Part({ title, text, accent }: { title: string; text: string; accent?: boolean }) {
  const theme = useTheme();
  return (
    <View style={{ gap: spacing.xs }}>
      <Label style={accent ? { color: theme.accentText } : undefined}>{title}</Label>
      <Body>{text}</Body>
    </View>
  );
}

function PullQuote({ text }: { text: string }) {
  const theme = useTheme();
  return (
    <View style={{ borderLeftWidth: 2, borderLeftColor: theme.accent, paddingLeft: spacing.md }}>
      <Quote>{`“${text}”`}</Quote>
    </View>
  );
}
