import { Redirect, useLocalSearchParams } from 'expo-router';
import { View } from 'react-native';

import { Lumi } from '@/components/Lumi';
import { Milestones } from '@/components/Milestones';
import { Body, Button, Caption, goBack, Label, Quote, Row, Rule, Screen, Title, TopBar } from '@/components/ui';
import { shortDate } from '@/lib/date';
import { useApp } from '@/state/store';
import { spacing } from '@/theme';

// The final document of a finished book, made only from the reader's own words.
export default function Outcome() {
  const { library, saved, name } = useApp();
  const { book: id } = useLocalSearchParams<{ book?: string }>();
  const book = library.find((b) => b.id === id);
  const records = (book && saved.days[book.id]) || {};
  if (!book || !records[14]?.status) return <Redirect href="/books" />;

  const lived = book.days.filter((d) => records[d.day]?.status === 'Done');
  const helped = book.days.flatMap((d) => records[d.day]?.reportExtras?.['What helped?']?.trim() || []);

  return (
    <Screen footer={<Button title="Done" onPress={goBack} />}>
      <TopBar title={`${book.shortTitle} · ${shortDate(records[14].date!)}`} />
      <Row style={{ justifyContent: 'space-between' }}>
        <Title style={{ flex: 1 }}>{book.outcome}</Title>
        <Lumi size={64} mood="Celebrating" />
      </Row>
      <Caption>{`Written by ${name || 'you'}, over fourteen days`}</Caption>
      <Rule />
      {records[14].reflection?.trim() ? <Quote>{records[14].reflection}</Quote> : <Body>You kept the last day short, so this page is open. Your journal still holds the rest.</Body>}
      {records[1]?.reflection?.trim() ? (
        <>
          <Rule />
          <Label>Where it began</Label>
          <Quote>{records[1].reflection}</Quote>
        </>
      ) : null}
      {lived.length > 0 && (
        <>
          <Rule />
          <Label>What I really did</Label>
          {lived.map((d) => (
            <View key={d.day} style={{ gap: spacing.xs }}>
              <Body>{records[d.day].action?.what ?? d.action.what}</Body>
              <Caption>{`Day ${d.day} · ${d.principle}`}</Caption>
            </View>
          ))}
        </>
      )}
      {helped.length > 0 && (
        <>
          <Rule />
          <Label>What helped</Label>
          {helped.map((text, i) => (
            <Quote key={i}>{text}</Quote>
          ))}
        </>
      )}
      <Rule />
      <Milestones records={records} />
      <Caption>Finishing a programme isn’t the same as a lasting habit. Come back to this page when life changes.</Caption>
    </Screen>
  );
}
