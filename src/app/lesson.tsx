import { Redirect, router, useLocalSearchParams } from 'expo-router';
import { useState } from 'react';
import { Pressable, View } from 'react-native';

import { Lumi } from '@/components/Lumi';
import { SupportLine } from '@/components/SupportLine';
import { Body, Button, Caption, Label, Row, Screen, Small, Tag, Title, TopBar, Writing } from '@/components/ui';
import { clock, now, today } from '@/lib/date';
import { actionFor, useApp } from '@/state/store';
import { useTimeSpent } from '@/state/useTimeSpent';
import { useTheme } from '@/state/useTheme';
import { spacing, typography } from '@/theme';

const STEPS = ['Learn', 'Reflect', 'Do'] as const;
const MINUTES = ['1 min', '2 min', '1 min'];

export default function Lesson() {
  const { book, current, records, missedYesterday, updateDay } = useApp();
  useTimeSpent(current);
  const theme = useTheme();
  // Short on time: the summary and a smaller action, about two minutes.
  const short = useLocalSearchParams<{ short?: string }>().short === 'yes';
  const [step, setStep] = useState(0);
  const [showOptional, setShowOptional] = useState(false);
  if (!book) return <Redirect href="/books" />;

  const day = book.days[current - 1];
  const record = records[current] ?? {};
  const reflection = record.reflection ?? '';
  const planned = actionFor(book, records, current, missedYesterday);
  const action = short && !record.action ? { ...day.easier, how: 'Keep it tiny. A small day still counts.', adjusted: true } : planned;

  const tip = records[3]?.note?.lastingTip; // learned during the first three days

  const finish = () => {
    updateDay(current, { date: today(), action });
    router.replace('/');
  };

  const footer =
    step === 0 ? (
      <Button title={short ? 'See today’s small action' : 'Continue to reflect'} onPress={() => setStep(short ? 2 : 1)} />
    ) : step === 1 ? (
      <Button title="See your assignment" disabled={!reflection.trim()} onPress={() => setStep(2)} />
    ) : (
      <Button title="I’ve got my assignment" onPress={finish} />
    );

  return (
    <Screen key={step} footer={footer}>
      <TopBar
        title={short ? `Day ${current} · Short version` : `Day ${current} · ${STEPS.join(' · ')}`}
        right={MINUTES[step]}
        backLabel={step === 0 ? 'Close' : short ? 'Learn' : STEPS[step - 1]}
        onBack={step ? () => setStep(short ? 0 : step - 1) : undefined}
      />
      <Row accessibilityLabel={short ? `Step ${step ? 2 : 1} of 2` : `Step ${step + 1} of 3`}>
        {STEPS.map((name, i) =>
          short && i === 1 ? null : <View key={name} style={{ flex: 1, height: 2, backgroundColor: i <= step ? theme.accent : theme.rule }} />,
        )}
      </Row>

      {step === 0 && (
        <>
          <Row style={{ justifyContent: 'space-between' }}>
            <View style={{ flex: 1, gap: spacing.xs }}>
              <Label style={{ color: theme.accentText }}>{`Principle · ${day.principleId}`}</Label>
              <Title>{day.principle}</Title>
            </View>
            <Lumi mood="Curious" />
          </Row>
          {(short ? day.explanation.slice(0, 1) : day.explanation).map((paragraph) => (
            <Body key={paragraph}>{paragraph}</Body>
          ))}
          {!short && (
            <>
              <View style={{ borderLeftWidth: 2, borderLeftColor: theme.accent, paddingLeft: spacing.md, gap: spacing.xs }}>
                <Label>For example</Label>
                <Small>{day.example}</Small>
              </View>
              <Label>Why it matters</Label>
              <Small style={{ color: theme.text }}>{day.why}</Small>
            </>
          )}
          <View style={{ backgroundColor: theme.tint, padding: spacing.sm, borderRadius: 4 }}>
            <Body style={{ color: theme.onTint }}>{day.takeaway}</Body>
          </View>
          <Caption>{`From ${day.source}`}</Caption>
        </>
      )}

      {step === 1 && (
        <>
          <Title>{day.question}</Title>
          <Small>{day.context}</Small>
          <Writing
            label={day.question}
            value={reflection}
            saved={record.reflectedAt && `Saved · ${clock(record.reflectedAt)}`}
            onChange={(reflection) => updateDay(current, { reflection, reflectedAt: now().toISOString() })}
          />
          <SupportLine text={[reflection, ...Object.values(record.optional ?? {})].join(' ')} />
          <Pressable
            accessibilityRole="button"
            accessibilityState={{ expanded: showOptional }}
            onPress={() => setShowOptional(!showOptional)}
            style={{
              minHeight: 44,
              flexDirection: 'row',
              alignItems: 'center',
              justifyContent: 'space-between',
              borderTopWidth: 1,
              borderBottomWidth: 1,
              borderColor: theme.rule,
            }}>
            <Small>Optional: 2 more questions</Small>
            <Small>{showOptional ? '–' : '+'}</Small>
          </Pressable>
          {showOptional &&
            day.optional.map((question) => (
              <View key={question} style={{ gap: spacing.sm }}>
                <Body>{question}</Body>
                <Writing
                  label={question}
                  lines={2}
                  value={record.optional?.[question] ?? ''}
                  onChange={(text) => updateDay(current, { optional: { ...record.optional, [question]: text } })}
                />
              </View>
            ))}
        </>
      )}

      {step === 2 && (
        <>
          <Row style={{ justifyContent: 'space-between' }}>
            <Label style={{ color: theme.accentText }}>Today’s one action</Label>
            <Tag>{short ? 'Short version' : action.adjusted ? 'Adjusted by Lumi' : day.type}</Tag>
          </Row>
          <Title>{action.what}</Title>
          <ActionRow label="When" text={action.when} />
          <ActionRow label="How" text={action.how} />
          {current > 3 && tip && tip !== action.how && <ActionRow label="For you" text={tip} />}
          <ActionRow label="Why" text={day.action.why} />
          <ActionRow label="Notice" text={day.action.notice} />
          <ActionRow label="Effort" text={`Up to ${day.action.minutes} min`} />
        </>
      )}
    </Screen>
  );
}

function ActionRow({ label, text }: { label: string; text: string }) {
  const theme = useTheme();
  return (
    <View style={{ flexDirection: 'row', gap: spacing.md, borderTopWidth: 1, borderTopColor: theme.rule, paddingTop: spacing.md }}>
      <Label style={{ width: 72, lineHeight: typography.bodyMd.lineHeight }}>{label}</Label>
      <Small style={{ flex: 1, color: theme.text }}>{text}</Small>
    </View>
  );
}
