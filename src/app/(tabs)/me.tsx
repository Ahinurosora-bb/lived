import { Image, View } from 'react-native';

import { Body, Label, Rule, Screen, Small, Title } from '@/components/ui';
import { looks } from '@/content';
import { useApp } from '@/state/store';
import { colors, spacing } from '@/theme';

export default function MeScreen() {
  const { book, current } = useApp();
  return (
    <Screen>
      <View style={{ alignItems: 'center', gap: spacing.md, paddingVertical: spacing.lg }}>
        <Image
          source={looks[book?.id ?? 'atomic-habits'].lumi}
          accessibilityLabel="Your profile photo: Lumi, your mascot"
          style={{ width: 128, height: 128, borderRadius: 64, borderWidth: 1, borderColor: colors.ink }}
        />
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
