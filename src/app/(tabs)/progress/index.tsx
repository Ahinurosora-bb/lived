import MaterialIcons from '@expo/vector-icons/MaterialIcons';
import { router } from 'expo-router';
import { useState } from 'react';
import { Pressable, View } from 'react-native';

import { StatusBar, ThingsDoneChart, TimeChart } from '@/components/Charts';
import { Milestones } from '@/components/Milestones';
import { PathList } from '@/components/PathList';
import { Body, Caption, Choice, Heading, Label, Row, Rule, Screen, Title } from '@/components/ui';
import { today } from '@/lib/date';
import { getEntries } from '@/lib/journal';
import { getProgress, getStamps, STAMPS } from '@/lib/progress';
import { useApp } from '@/state/store';
import { useTheme } from '@/state/useTheme';
import { spacing } from '@/theme';

export default function ProgressScreen() {
  const { book, records, current, saved, library } = useApp();
  const theme = useTheme();
  const [view, setView] = useState<'Path' | 'Graphs'>('Path');

  if (!book) {
    return (
      <Screen>
        <Title>Progress</Title>
        <Body>Your 14-day path appears here once you choose a book.</Body>
      </Screen>
    );
  }

  const entries = getEntries(saved.days, library);
  const openJournal = (day?: number) => router.push({ pathname: '/progress/journal', params: day ? { day } : {} });

  return (
    <Screen>
      <Label>{`Progress · ${book.shortTitle}`}</Label>
      <Title>{view === 'Path' ? 'Learning path' : 'Showing up & learning'}</Title>
      <Pressable
        accessibilityRole="button"
        onPress={() => openJournal()}
        style={{
          flexDirection: 'row',
          alignItems: 'center',
          gap: spacing.md,
          paddingVertical: spacing.md,
          borderTopWidth: 1,
          borderBottomWidth: 1,
          borderColor: theme.rule,
        }}>
        <MaterialIcons name="menu-book" size={22} color={theme.accentText} />
        <View style={{ flex: 1 }}>
          <Heading>Journal</Heading>
          <Caption>
            {entries.length ? `${entries.length} ${entries.length === 1 ? 'entry' : 'entries'} in your words` : 'Your first entry comes with today’s lesson'}
          </Caption>
        </View>
        <MaterialIcons name="arrow-forward" size={18} color={theme.muted} />
      </Pressable>
      <Row>
        <Choice title="Path" selected={view === 'Path'} onPress={() => setView('Path')} />
        <Choice title="Graphs" selected={view === 'Graphs'} onPress={() => setView('Graphs')} />
      </Row>
      {view === 'Path' ? <PathList book={book} records={records} current={current} onOpen={openJournal} /> : <Graphs />}
    </Screen>
  );
}

function Graphs() {
  const { book, records } = useApp();
  const theme = useTheme();
  const p = getProgress(records, today());
  const learned = book!.days.filter((d) => records[d.day]?.date);

  return (
    <View style={{ gap: spacing.lg }}>
      <Label>Showing up</Label>
      <View style={{ flexDirection: 'row', flexWrap: 'wrap', rowGap: spacing.md }}>
        <Stat value={`${p.lessons} / 14`} label="Lessons completed" />
        <Stat value={String(p.attempted)} label="Actions attempted" />
        <Stat value={String(p.entries)} label={p.entries ? `Journal entries, about ${p.wordsPerEntry} words each` : 'Journal entries'} />
        <Stat value={String(p.engaged)} label="Days engaged" />
      </View>
      <Rule />

      <Heading>Things done over days</Heading>
      <ThingsDoneChart progress={p} />
      <StatusBar progress={p} />
      <Rule />

      <View style={{ flexDirection: 'row', flexWrap: 'wrap', rowGap: spacing.md }}>
        <Stat value={`${p.completionRate}%`} label="Lessons completed, out of days so far" />
        <Stat value={`${p.attemptRate}%`} label="Actions attempted" />
        {p.returnRate !== null && <Stat value={`${p.returnRate}%`} label="Came back the day after a skip" />}
      </View>
      <Rule />

      <Heading>Time against your budget</Heading>
      <TimeChart progress={p} />
      <Rule />

      <Label>Milestones</Label>
      <Milestones records={records} />
      <Rule />

      <Label>What you’re learning</Label>
      <Caption>{STAMPS.join(' → ')}</Caption>
      {learned.length === 0 && <Body>Your first principle appears after today’s lesson.</Body>}
      {learned.map((d) => {
        const stamps = getStamps(records[d.day]);
        const earned = STAMPS.filter((_, i) => stamps[i]);
        return (
          <View
            key={d.day}
            accessible
            accessibilityLabel={`${d.principle}: ${earned.join(', ')}`}
            style={{ flexDirection: 'row', alignItems: 'center', gap: spacing.md, borderTopWidth: 1, borderTopColor: theme.rule, paddingTop: spacing.md }}>
            <View style={{ flex: 1, gap: spacing.xs }}>
              <Body>{d.principle}</Body>
              <Caption>{`${d.principleId} · ${earned[earned.length - 1]}`}</Caption>
            </View>
            <Row style={{ gap: spacing.xs }}>
              {stamps.map((on, i) => (
                <View
                  key={STAMPS[i]}
                  style={{
                    width: 12,
                    height: 12,
                    borderRadius: 6,
                    borderWidth: 1,
                    borderColor: on ? theme.accent : theme.outline,
                    backgroundColor: on ? theme.accent : 'transparent',
                  }}
                />
              ))}
            </Row>
          </View>
        );
      })}
      <Caption>Completing a task isn’t the same as a lasting habit. Keep revisiting.</Caption>
    </View>
  );
}

function Stat({ value, label }: { value: string; label: string }) {
  return (
    <View style={{ width: '50%', paddingRight: spacing.md, gap: spacing.xs }}>
      <Heading>{value}</Heading>
      <Caption>{label}</Caption>
    </View>
  );
}
