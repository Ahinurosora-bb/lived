import { router } from 'expo-router';
import { useState } from 'react';
import { View } from 'react-native';

import { coach } from '@/coach';
import { Lumi } from '@/components/Lumi';
import { Body, Label, LinkText, Rule, Screen, Small, Title } from '@/components/ui';
import { useApp } from '@/state/store';
import { spacing } from '@/theme';

export default function MeScreen() {
  const { book, current, streak, reader, name, reminders, jumpToTomorrow, deleteEverything } = useApp();
  const [confirming, setConfirming] = useState(false);
  return (
    <Screen>
      <View style={{ alignItems: 'center', gap: spacing.md, paddingVertical: spacing.lg }}>
        <Lumi size={128} label="Your profile photo: Lumi, your mascot" />
        <Title>{name ? `${name} & Lumi` : 'You & Lumi'}</Title>
        <Small>{book ? `Lumi is dressed for ${book.shortTitle}.` : 'Choose a book and Lumi will dress for it.'}</Small>
      </View>
      <Rule />
      <Label>Living now</Label>
      <Body>{book ? `${book.title}, day ${current} of 14` : 'No book yet'}</Body>
      {book && (
        <>
          <Rule />
          <Label>Reader profile</Label>
          <Small>{reader.profile ? 'What Lumi understood about you, for this book.' : 'A few questions help Lumi fit the book to your life.'}</Small>
          <LinkText
            title={reader.profile ? 'Read or correct it' : 'Start the interview'}
            onPress={() => router.push(reader.profile ? '/profile' : '/interview')}
          />
        </>
      )}
      <Rule />
      <Label>Reminders</Label>
      <Small>{reminders.on ? 'On. Lumi sends at most three a day.' : 'Off. Lumi can send a quiet word, at most three a day.'}</Small>
      <LinkText title={reminders.on ? 'Change the times' : 'Set up reminders'} onPress={() => router.push('/reminders')} />
      <Rule />
      <Label>Days in a row</Label>
      <Body>{String(streak.count)}</Body>
      <Small>
        {streak.freezeLeft
          ? 'One streak freeze is ready this week. It covers a missed day by itself.'
          : 'Your streak freeze covered a missed day. A new one arrives next week.'}
      </Small>
      <Rule />
      <Small>
        {coach.isOnline
          ? 'Your journal is saved on this phone. Your interview answers and recent reports are sent to your coach when Lumi writes to you.'
          : 'Your words are saved only on this phone.'}
      </Small>
      {confirming ? (
        <>
          <Body>Delete your journal, profile and progress from this phone? This can’t be undone.</Body>
          <LinkText
            title="Yes, delete everything"
            onPress={() => {
              setConfirming(false);
              deleteEverything();
              router.navigate('/');
            }}
          />
          <LinkText title="Keep my words" onPress={() => setConfirming(false)} />
        </>
      ) : (
        <LinkText title="Delete all my data" onPress={() => setConfirming(true)} />
      )}
      {__DEV__ && (
        <>
          <Rule />
          <Label>Testing only</Label>
          <LinkText title="Jump to tomorrow" onPress={jumpToTomorrow} />
        </>
      )}
    </Screen>
  );
}
