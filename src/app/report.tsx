import { Redirect, router, useLocalSearchParams } from 'expo-router';
import { useState } from 'react';
import { View } from 'react-native';

import { coach } from '@/coach';
import { SupportLine } from '@/components/SupportLine';
import { Button, Caption, Choice, Heading, Label, LinkText, Row, Screen, Small, Title, TopBar, Writing } from '@/components/ui';
import { now } from '@/lib/date';
import { actionFor, useApp, type DayRecord, type Status } from '@/state/store';
import { useTimeSpent } from '@/state/useTimeSpent';
import { spacing } from '@/theme';

const CHOICES: Status[] = ['Done', 'Partly', 'Skipped'];
const EXTRAS = ['What helped?', 'What got in the way?', 'What surprised you?'];

const allWords = (r: DayRecord) => [r.report, ...Object.values(r.reportExtras ?? {})].filter(Boolean).join(' ');

export default function Report() {
  const { book, current, records, updateDay } = useApp();
  useTimeSpent(current);
  const params = useLocalSearchParams<{ status?: Status }>();
  const [status, setStatus] = useState<Status | undefined>(params.status);
  const [open, setOpen] = useState<string[]>([]);
  const [sending, setSending] = useState(false);

  const record = records[current];
  if (!book || !record?.date || (record.status && !sending)) return <Redirect href="/" />;

  const words = record.report ?? '';
  const next = book.days[current];

  const send = async () => {
    if (!status) return;
    setSending(true);
    // The report is saved first, so nothing is lost if the coach can't answer.
    const reported = { status, reportedAt: now().toISOString() };
    updateDay(current, reported);
    try {
      const note = await coach.generate('adapt', {
        day: current,
        status,
        words: allWords(record),
        recent: [records[current - 2], records[current - 1]].flatMap((r) => (r?.status ? [{ status: r.status, words: allWords(r) }] : [])),
        principle: book.days[current - 1].principle,
        tomorrow: next && { objective: next.objective, action: next.action, easier: next.easier },
      });
      updateDay(current, { note });
      router.replace({ pathname: '/note', params: { day: current } });
    } catch (error) {
      console.warn(error);
      router.replace('/');
    }
  };

  return (
    <Screen footer={<Button title={sending ? 'Lumi is reading…' : 'Send to Lumi'} disabled={!status || !words.trim() || sending} onPress={send} />}>
      <TopBar title={`Evening report · Day ${current}`} right="2 min" />
      <Title>How did it go?</Title>
      <Small>{actionFor(book, records, current).what}</Small>
      <Row>
        {CHOICES.map((choice) => (
          <Choice key={choice} title={choice} selected={status === choice} onPress={() => setStatus(choice)} />
        ))}
      </Row>
      <Caption>{status === 'Skipped' ? 'Thanks for being honest. That’s useful.' : 'Honest answers make tomorrow better.'}</Caption>

      <Heading style={{ paddingTop: spacing.md }}>What happened?</Heading>
      <Writing label="What happened?" lines={4} value={words} onChange={(report) => updateDay(current, { report })} />

      <SupportLine text={allWords(record)} />
      {coach.isOnline && <Caption>Lumi reads this report and your last two to plan tomorrow. They are sent to your coach’s server.</Caption>}
      <Label>Optional</Label>
      {EXTRAS.map((question) =>
        open.includes(question) || record.reportExtras?.[question] ? (
          <View key={question} style={{ gap: spacing.sm }}>
            <Small>{question}</Small>
            <Writing
              label={question}
              lines={2}
              value={record.reportExtras?.[question] ?? ''}
              onChange={(text) => updateDay(current, { reportExtras: { ...record.reportExtras, [question]: text } })}
            />
          </View>
        ) : (
          <LinkText key={question} title={question} onPress={() => setOpen([...open, question])} />
        ),
      )}
    </Screen>
  );
}
