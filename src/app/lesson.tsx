import { Redirect, router } from 'expo-router';
import { useState } from 'react';
import { Pressable, Text } from 'react-native';

import { Body, Button, Label, Rule, Screen, Small, Title, Writing } from '@/components/ui';
import { looks } from '@/content';
import { today, useApp } from '@/state/store';
import { colors, spacing, typography } from '@/theme';

const STEPS = ['Learn', 'Reflect', 'Do'];

export default function Lesson() {
  const { book, current, records, updateDay } = useApp();
  const [step, setStep] = useState(0);
  if (!book) return <Redirect href="/books" />;
  const day = book.days[current - 1];
  const reflection = records[current]?.reflection ?? '';

  return (
    <Screen>
      <Pressable accessibilityRole="button" onPress={() => (step ? setStep(step - 1) : router.back())} style={{ minHeight: 44, justifyContent: 'center' }}>
        <Small>{step ? '← Back' : '← Close'}</Small>
      </Pressable>
      <Label>{`Day ${current} · ${STEPS[step]} · ${step + 1} of 3`}</Label>
      {step === 0 && (
        <>
          <Title>{day.principle}</Title>
          {day.explanation.map((p) => <Body key={p}>{p}</Body>)}
          <Label>For example</Label>
          <Small>{day.example}</Small>
          <Label>Why it matters</Label>
          <Small>{day.why}</Small>
          <Text style={{ ...typography.bodyLg, padding: spacing.sm, color: colors.ink, backgroundColor: looks[book.id].tint }}>{day.takeaway}</Text>
          <Small>{`From ${day.source}`}</Small>
          <Button title="Continue to reflect" onPress={() => setStep(1)} />
        </>
      )}
      {step === 1 && (
        <>
          <Title>{day.question}</Title>
          <Small>{day.context}</Small>
          <Writing label={day.question} value={reflection} onChange={(t) => updateDay(current, { reflection: t })} />
          <Button title="See your assignment" disabled={!reflection.trim()} onPress={() => setStep(2)} />
        </>
      )}
      {step === 2 && (
        <>
          <Title>{day.action.what}</Title>
          <Small>{day.type}</Small>
          {([['When', day.action.when], ['How', day.action.how], ['Why', day.action.why], ['Notice', day.action.notice], ['Effort', `${day.action.minutes} min`]] as const).map(([k, v]) => (
            <Text key={k} style={{ ...typography.bodyMd, color: colors.onSurface, borderTopWidth: 1, borderColor: colors.outlineVariant, paddingTop: spacing.md }}>
              <Text style={{ ...typography.labelMd, color: colors.onSurfaceVariant }}>{`${k.toUpperCase()}   `}</Text>
              {v}
            </Text>
          ))}
          <Rule />
          <Button title="I've got my assignment" onPress={() => { updateDay(current, { date: today() }); router.back(); }} />
        </>
      )}
    </Screen>
  );
}
