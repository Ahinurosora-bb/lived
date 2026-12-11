import { router } from 'expo-router';
import { View } from 'react-native';

import { Lumi } from '@/components/Lumi';
import { Body, Label, LinkText, Rule, Screen, Small, Title } from '@/components/ui';
import { useApp } from '@/state/store';
import { spacing } from '@/theme';

export default function MeScreen() {
  const { book, current, streak, reader, name, jumpToTomorrow } = useApp();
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
          <LinkText title={reader.profile ? 'Read or correct it' : 'Start the interview'} onPress={() => router.push(reader.profile ? '/profile' : '/interview')} />
        </>
      )}
      <Rule />
      <Label>Days in a row</Label>
      <Body>{String(streak.count)}</Body>
      <Small>{streak.freezeLeft ? 'One streak freeze is ready this week. It covers a missed day by itself.' : 'Your streak freeze covered a missed day. A new one arrives next week.'}</Small>
      <Rule />
      <Small>Your words are saved only on this phone.</Small>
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
