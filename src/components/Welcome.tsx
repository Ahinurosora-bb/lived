import { router } from 'expo-router';
import { useState } from 'react';
import { Image, View } from 'react-native';

import { fonts, spacing } from '@/theme';

import { Body, Button, Caption, Label, LinkText, Row, Rule, Screen, Small, Title } from './ui';

const STEPS = [
  ['Morning', 'Learn one idea, write a few honest words, and get one small action.'],
  ['During the day', 'Try the action in real life.'],
  ['Evening', 'Tell Lumi how it went. Tomorrow changes to fit.'],
];

export function Welcome() {
  const [open, setOpen] = useState(false);
  return (
    <Screen
      footer={
        <>
          <Button title="Begin your journey" onPress={() => router.push('/books')} />
          <LinkText center title={open ? 'Close' : 'How it works'} onPress={() => setOpen(!open)} />
        </>
      }>
      <Row style={{ justifyContent: 'space-between' }}>
        <Title style={{ fontSize: 24, lineHeight: 28, letterSpacing: 2 }}>LIVED</Title>
        <Label>Read · Reflect · Live</Label>
      </Row>
      <Rule />
      <Title style={{ fontFamily: fonts.displayItalic, paddingTop: spacing.md }}>Some books change the way you think. Let’s change the way you live.</Title>
      <Body>Turn the ideas you read into the habits you practise, one day at a time.</Body>
      {open ? (
        STEPS.map(([when, what]) => (
          <View key={when} style={{ gap: spacing.xs }}>
            <Label>{when}</Label>
            <Small>{what}</Small>
          </View>
        ))
      ) : (
        <Row style={{ gap: spacing.md }}>
          <Image source={require('../../assets/lumi/welcome.png')} accessibilityLabel="Lumi, a small book fairy, reading" style={{ width: 111, height: 150 }} />
          <Caption style={{ flex: 1 }}>5–8 min a day · 14-day programmes</Caption>
        </Row>
      )}
    </Screen>
  );
}
