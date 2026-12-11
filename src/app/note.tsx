import { Redirect, router, useLocalSearchParams } from 'expo-router';
import type { ReactNode } from 'react';
import { View } from 'react-native';

import { Lumi } from '@/components/Lumi';
import { SupportLine } from '@/components/SupportLine';
import { Body, Button, Caption, Label, Quote, Row, Screen, Small, Title, TopBar } from '@/components/ui';
import { useApp } from '@/state/store';
import { useTheme } from '@/state/useTheme';
import { radius, spacing } from '@/theme';

// The Coach's Note: what you said, what Lumi thinks, and what changes.
export default function Note() {
  const { book, records } = useApp();
  const theme = useTheme();
  const number = Number(useLocalSearchParams<{ day: string }>().day);
  const record = records[number];
  if (!book || !record?.note) return <Redirect href="/" />;

  const { note } = record;
  const lesson = book.days[number] ?? book.days[number - 1];

  return (
    <Screen footer={<Button title="Got it" onPress={() => router.replace('/')} />}>
      <TopBar title={`Coach’s note · Day ${number}`} right={record.status} />

      <Section margin={<Title style={{ color: theme.accentText }}>“</Title>}>
        <Label>You reported</Label>
        <Quote>{record.report ?? ''}</Quote>
      </Section>

      <SupportLine text={[record.reflection, record.report, ...Object.values(record.reportExtras ?? {})].join(' ')} />

      <Section line margin={<Lumi mood="Thoughtful" />}>
        <Row style={{ justifyContent: 'space-between', flexWrap: 'wrap' }}>
          <Label>What I’m noticing</Label>
          <Caption style={{ color: theme.accentText }}>My interpretation</Caption>
        </Row>
        <Body>{note.noticing}</Body>
      </Section>

      <Section line margin={<Body style={{ color: theme.accentText }}>→</Body>}>
        <Label>{number < 14 ? 'What changes tomorrow' : 'What comes next'}</Label>
        <Body>{note.change}</Body>
      </Section>

      {note.lastingTip && (
        <Section line margin={<Body style={{ color: theme.accentText }}>3</Body>}>
          <Label>From your first three days</Label>
          <Body>{note.lastingTip}</Body>
          <Caption>I’ll keep this beside every action from here.</Caption>
        </Section>
      )}

      <View
        style={{
          borderWidth: 1,
          borderColor: theme.outline,
          borderRadius: radius.default,
          backgroundColor: theme.raised,
          padding: spacing.md,
          gap: spacing.xs,
        }}>
        <Label style={{ color: theme.accentText }}>Unchanged objective</Label>
        <Small style={{ color: theme.text }}>{`${lesson.objective}.`}</Small>
      </View>
    </Screen>
  );
}

function Section({ margin, children, line }: { margin: ReactNode; children: ReactNode; line?: boolean }) {
  const theme = useTheme();
  return (
    <View
      style={{
        flexDirection: 'row',
        gap: spacing.md,
        paddingTop: line ? spacing.lg : 0,
        paddingBottom: spacing.sm,
        borderTopWidth: line ? 1 : 0,
        borderTopColor: theme.rule,
      }}>
      <View style={{ width: spacing.marginCol }}>{margin}</View>
      <View style={{ flex: 1, gap: spacing.sm }}>{children}</View>
    </View>
  );
}
