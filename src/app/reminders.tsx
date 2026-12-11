import { useState } from 'react';
import { Pressable, View } from 'react-native';

import { Lumi } from '@/components/Lumi';
import { Body, Button, Caption, Heading, Label, LinkText, Row, Screen, Small, Title, TopBar } from '@/components/ui';
import { canNotify } from '@/lib/notifications';
import { awake, EARLIEST, LATEST, MAX_PER_DAY } from '@/lib/reminders';
import { useApp } from '@/state/store';
import { useTheme } from '@/state/useTheme';
import { radius, spacing } from '@/theme';

const time = (minutes: number) => {
  const h = Math.floor(minutes / 60);
  return `${h % 12 || 12}:${String(minutes % 60).padStart(2, '0')} ${h < 12 ? 'am' : 'pm'}`;
};

export default function Reminders() {
  const { reminders, setReminders: change } = useApp();
  const [blocked, setBlocked] = useState(false);

  const turnOn = async () => {
    const allowed = await canNotify(true).catch(() => false);
    setBlocked(!allowed);
    if (allowed) change({ on: true });
  };

  return (
    <Screen>
      <TopBar title="Reminders" backLabel="Back" />
      <Row style={{ gap: spacing.md }}>
        <View style={{ flex: 1 }}>
          <Title>A quiet word from Lumi</Title>
        </View>
        <Lumi size={64} />
      </Row>
      <Body>{`At most ${MAX_PER_DAY} a day, never before ${time(EARLIEST)} or after ${time(LATEST)}. Once something is done, its reminder disappears.`}</Body>
      {reminders.on ? (
        <>
          <Time label="Morning lesson" value={reminders.morning} onChange={(morning) => change({ morning })} />
          {reminders.afternoon === null ? (
            <LinkText title="Add an afternoon nudge" onPress={() => change({ afternoon: 14 * 60 })} />
          ) : (
            <>
              <Time label="Afternoon nudge, only if needed" value={reminders.afternoon} onChange={(afternoon) => change({ afternoon })} />
              <LinkText title="No afternoon nudge" onPress={() => change({ afternoon: null })} />
            </>
          )}
          <Time label="Evening report" value={reminders.evening} onChange={(evening) => change({ evening })} />
          <LinkText title="Turn all reminders off" onPress={() => change({ on: false })} />
          <Caption>Reminders are planned a week ahead, so open LIVED now and then.</Caption>
        </>
      ) : (
        <>
          <Button title="Turn on reminders" onPress={turnOn} />
          {blocked && (
            <Small>Notifications are off for this app. In Expo Go, open your phone’s Settings, choose Expo Go, then Notifications, and allow them.</Small>
          )}
        </>
      )}
    </Screen>
  );
}

function Time({ label, value, onChange }: { label: string; value: number; onChange: (minutes: number) => void }) {
  const theme = useTheme();
  const step = (by: number, sign: string, words: string) => (
    <Pressable
      accessibilityRole="button"
      accessibilityLabel={`${label}: ${words}`}
      onPress={() => onChange(awake(value + by))}
      style={{
        width: 48,
        height: 48,
        alignItems: 'center',
        justifyContent: 'center',
        borderWidth: 1,
        borderColor: theme.outline,
        borderRadius: radius.default,
        backgroundColor: theme.raised,
      }}>
      <Body>{sign}</Body>
    </Pressable>
  );
  return (
    <View style={{ gap: spacing.sm, borderTopWidth: 1, borderTopColor: theme.rule, paddingTop: spacing.md }}>
      <Label>{label}</Label>
      <Row style={{ justifyContent: 'space-between' }}>
        <Heading>{time(value)}</Heading>
        <Row>
          {step(-30, '–', '30 minutes earlier')}
          {step(30, '+', '30 minutes later')}
        </Row>
      </Row>
    </View>
  );
}
