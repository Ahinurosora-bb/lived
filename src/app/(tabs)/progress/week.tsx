import { router, useLocalSearchParams } from 'expo-router';
import { Pressable, Text, View } from 'react-native';

import { DotGrid } from '@/components/JournalArt';
import { Body, Button, Caption, LinkText, Row, Screen, Small, Title, TopBar } from '@/components/ui';
import { fromKey, shortDate, weekday } from '@/lib/date';
import { useApp, type DayRecord } from '@/state/store';
import { useTheme } from '@/state/useTheme';
import { colors, fonts, spacing, typography } from '@/theme';

// The weekly diary spread (design/stitch/s11b_weekly_diary_spread).
export default function Week() {
  const { book, records, current } = useApp();
  const theme = useTheme();
  const params = useLocalSearchParams<{ week?: string }>();
  const week = Number(params.week) === 2 ? 2 : 1;
  if (!book)
    return (
      <Screen>
        <TopBar title="Weekly diary" backLabel="Back" />
        <Body>Choose a book and your week will fill in here.</Body>
      </Screen>
    );

  const days = book.days.slice((week - 1) * 7, week * 7);
  const written = days.map((d) => records[d.day] ?? {});
  const dates = written.flatMap((r) => (r.date ? [r.date] : []));
  const count = (status: string) => written.filter((r) => r.status === status).length;
  const ready = written.every((r) => r.status);

  return (
    <Screen
      background={<DotGrid />}
      footer={
        ready ? (
          <Button title={`Read Week ${week} mentor letter`} onPress={() => router.push({ pathname: '/progress/review', params: { week } })} />
        ) : (
          <Small style={{ textAlign: 'center' }}>{`Lumi’s letter arrives after the Day ${week * 7} report.`}</Small>
        )
      }>
      <TopBar title={`Weekly diary${dates.length ? ` · ${shortDate(dates[0])} – ${shortDate(dates[dates.length - 1])}` : ''}`} backLabel="Back" />
      <Row style={{ justifyContent: 'space-between' }}>
        <Title style={{ flex: 1, fontFamily: fonts.displayItalic }}>Your week, as it fills</Title>
        <View style={{ backgroundColor: colors.mutedGold, paddingHorizontal: spacing.sm, paddingVertical: spacing.xs }}>
          <Text style={[typography.caption, { color: colors.ink }]}>{`WEEK 0${week}`}</Text>
        </View>
      </Row>

      <View style={{ flexDirection: 'row', flexWrap: 'wrap', borderTopWidth: 1, borderLeftWidth: 1, borderColor: theme.rule, backgroundColor: theme.raised }}>
        {days.map((d, i) => (
          <DayCell key={d.day} day={d.day} principle={d.principle} record={written[i]} isNow={d.day === current} />
        ))}
        <View
          style={{ width: '50%', minHeight: 140, padding: spacing.sm, gap: spacing.xs, borderRightWidth: 1, borderBottomWidth: 1, borderColor: theme.rule }}>
          <Caption style={{ color: theme.accentText }}>BEHAVIOUR</Caption>
          <Text style={[typography.headlineMd, { color: theme.text }]}>{`${count('Done') + count('Partly')}/7`}</Text>
          <Caption>{`${count('Done')} Done · ${count('Partly')} Partly · ${count('Skipped')} Skipped`}</Caption>
        </View>
      </View>
      {(week === 2 || current > 7) && <LinkText title={week === 1 ? 'Week 2 →' : '← Week 1'} onPress={() => router.setParams({ week: week === 1 ? 2 : 1 })} />}
    </Screen>
  );
}

function DayCell({ day, principle, record, isNow }: { day: number; principle: string; record: DayRecord; isNow: boolean }) {
  const theme = useTheme();
  const words = record.report?.trim() || record.reflection?.trim();
  const name = record.date ? `${weekday(record.date).slice(0, 3)} ${String(fromKey(record.date).getDate()).padStart(2, '0')}` : `Day ${day}`;
  return (
    <Pressable
      accessibilityRole={words ? 'button' : undefined}
      accessibilityLabel={`${name}, ${principle}. ${record.status ?? 'Open'}. ${words ?? ''}`}
      disabled={!words}
      onPress={() => router.push({ pathname: '/progress/journal', params: { day } })}
      style={{
        width: '50%',
        minHeight: 140,
        padding: spacing.sm,
        gap: spacing.xs,
        borderRightWidth: 1,
        borderBottomWidth: 1,
        borderColor: theme.rule,
        backgroundColor: isNow && !theme.dark ? colors.surface : undefined,
      }}>
      <Row style={{ justifyContent: 'space-between' }}>
        <Caption style={{ color: theme.text }}>{`${name.toUpperCase()}${isNow ? ' · NOW' : ''}`}</Caption>
        <View
          style={{
            width: 10,
            height: 10,
            borderRadius: 5,
            borderWidth: 1,
            borderStyle: record.status ? 'solid' : 'dashed',
            borderColor: record.status ? theme.accent : theme.outline,
            backgroundColor: record.status === 'Done' ? theme.accent : record.status === 'Partly' ? theme.tint : 'transparent',
          }}
        />
      </Row>
      <Caption style={{ color: words ? theme.accentText : theme.muted }}>{principle}</Caption>
      {words ? (
        <Text numberOfLines={4} style={{ fontFamily: fonts.reading, fontSize: 15, lineHeight: 20, color: theme.text }}>
          {words}
        </Text>
      ) : (
        <Small style={{ marginTop: 'auto' }}>Open</Small>
      )}
    </Pressable>
  );
}
