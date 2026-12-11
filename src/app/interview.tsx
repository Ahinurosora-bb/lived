import { Redirect, router } from 'expo-router';
import { useState } from 'react';
import { View } from 'react-native';

import { coach } from '@/coach';
import { SupportLine } from '@/components/SupportLine';
import { Button, Field, goBack, LinkText, Screen, Small, Title, TopBar, Writing } from '@/components/ui';
import { useApp } from '@/state/store';
import { useTheme } from '@/state/useTheme';

type Question = { id: string; question: string; context: string };

const WHY: Question = { id: 'whyNow', question: 'Why did you choose this book now?', context: 'There’s no right answer. A few honest sentences are enough.' };
const MOMENT: Question = {
  id: 'moment',
  question: 'Describe a recent moment you wish you’d handled differently.',
  context: 'Small moments are the most useful ones.',
};
const PROGRESS: Question = {
  id: 'progress',
  question: 'What would real progress look like in an ordinary day?',
  context: 'Not a perfect day. Just a normal one that went a little better.',
};
const DEFAULT_FOLLOW_UP = { question: 'What usually happens just before a moment like that?', context: 'A time, a place or a feeling is plenty.' };

export default function Interview() {
  const { book, reader, name, setName, updateReader } = useApp();
  const theme = useTheme();
  // Ask for a name only once, on the first book.
  const [askName] = useState(!name);
  const [step, setStep] = useState(0);
  const [busy, setBusy] = useState(false);
  if (!book) return <Redirect href="/books" />;

  const questions: Question[] = [WHY, MOMENT, { id: 'followUp', ...(reader.followUp ?? DEFAULT_FOLLOW_UP) }, PROGRESS];
  const total = questions.length + (askName ? 1 : 0);
  const onName = askName && step === 0;
  const question = questions[step - (askName ? 1 : 0)];
  const answer = onName ? '' : (reader.answers[question.id] ?? '');
  const last = step === total - 1;

  const next = async () => {
    setBusy(true);
    try {
      if (!onName && question.id === 'moment') {
        updateReader({ followUp: await coach.generate('followUp', { bookTitle: book.title, answer }) });
      }
      if (last) {
        const { whyNow, moment, followUp, progress } = reader.answers;
        const firstDays = book.days.slice(0, 3).map((d) => d.title.toLowerCase());
        updateReader({ profile: await coach.generate('profile', { bookTitle: book.title, whyNow, moment, followUp, progress, firstDays }) });
        router.replace({ pathname: '/profile', params: { first: 'yes' } });
        return;
      }
    } catch (error) {
      console.warn(error); // the default follow-up is used instead
      if (last) {
        updateReader({ skipped: true });
        router.replace('/');
        return;
      }
    }
    setBusy(false);
    setStep(step + 1);
  };

  const skip = () => {
    updateReader({ skipped: true });
    router.replace('/');
  };

  return (
    <Screen
      key={step}
      footer={
        <>
          <Button
            title={busy ? 'Lumi is reading…' : last ? 'See what Lumi understood' : 'Continue'}
            disabled={busy || (!onName && !answer.trim())}
            onPress={next}
          />
          <LinkText center title="Skip the interview" onPress={skip} />
        </>
      }>
      <TopBar
        title={`Discovery · ${book.shortTitle}`}
        right={`${step + 1} of ${total}`}
        backLabel={step ? 'Back' : 'Close'}
        onBack={step ? () => setStep(step - 1) : goBack}
      />
      <View style={{ height: 3, backgroundColor: theme.rule }}>
        <View style={{ height: 3, width: `${((step + 1) / total) * 100}%`, backgroundColor: theme.accent }} />
      </View>
      {onName ? (
        <>
          <Title>What should Lumi call you?</Title>
          <Small>A first name or nickname. You can leave this empty.</Small>
          <Field label="Your name" value={name} onChange={setName} />
        </>
      ) : (
        <>
          <Title>{question.question}</Title>
          <Small>{question.context}</Small>
          {coach.isOnline && <Small>Your answers are sent to your coach’s server to write your profile.</Small>}
          <Writing label={question.question} value={answer} onChange={(text) => updateReader({ answers: { ...reader.answers, [question.id]: text } })} />
          <SupportLine text={answer} />
        </>
      )}
    </Screen>
  );
}
