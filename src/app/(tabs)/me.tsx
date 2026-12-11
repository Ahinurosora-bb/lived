import { View } from 'react-native';

import { Lumi } from '@/components/Lumi';
import { Body, Label, Rule, Screen, Small, Title } from '@/components/ui';
import { useApp } from '@/state/store';
import { spacing } from '@/theme';

export default function MeScreen() {
  const { book, current } = useApp();
  return (
    <Screen>
      <View style={{ alignItems: 'center', gap: spacing.md, paddingVertical: spacing.lg }}>
        <Lumi size={128} label="Your profile photo: Lumi, your mascot" />
        <Title>You & Lumi</Title>
        <Small>{book ? `Lumi is dressed for ${book.shortTitle}.` : 'Choose a book and Lumi will dress for it.'}</Small>
      </View>
      <Rule />
      <Label>Living now</Label>
      <Body>{book ? `${book.title}, day ${current} of 14` : 'No book yet'}</Body>
      <Rule />
      <Small>Your words are saved only on this phone.</Small>
    </Screen>
  );
}
