import { router } from 'expo-router';
import { View } from 'react-native';

import { Welcome } from '@/components/Welcome';
import { Lumi } from '@/components/Lumi';
import { SOSButton } from '@/components/SOSButton';
import { StreakDots } from '@/components/StreakDots';
import { Body, Button, Caption, Choice, Heading, Label, LinkText, Row, Screen, Small, Tag, Title } from '@/components/ui';
import { now, shortDate, today } from '@/lib/date';
import { getMood } from '@/lib/mood';
import { actionFor, useApp, type Status } from '@/state/store';
import { useTheme } from '@/state/useTheme';
import { fonts, spacing, typography } from '@/theme';

const CHOICES: Status[] = ['Done', 'Partly', 'Skipped'];

export default function TodayScreen() {
  const { book, records, current, isEvening, streak, missedYesterday, name } = useApp();
  const theme = useTheme();

  if (!book) return <Welcome />;

  const day = book.days[current - 1];
  const record = records[current] ?? {};
  const action = actionFor(book, records, current, missedYesterday);
  const hour = now().getHours();
  const greeting = hour < 12 ? 'Good morning' : hour < 17 ? 'Good afternoon' : 'Good evening';
  // Ask in the evening, or at any time if the lesson was from an earlier day.
  const reportDue = !!record.date && !record.status && (isEvening || record.date !== today());
  const { mood, line } = getMood({ day: current, record, reportDue, missedYesterday });
  const noteDay = record.note ? current : records[current - 1]?.note ? current - 1 : null;

  return (
    <Screen>
      <Row style={{ justifyContent: 'space-between' }}>
        <View style={{ flex: 1, gap: spacing.xs }}>
          <Label>{`${shortDate(today())} · Day ${current} of 14`}</Label>
          <StreakDots streak={streak} />
        </View>
        <SOSButton title={book.sos.button} />
      </Row>
      <Title style={{ fontFamily: fonts.displayItalic }}>{name ? `${greeting}, ${name}.` : `${greeting}.`}</Title>
      <Row style={{ gap: spacing.md }}>
        <Lumi size={48} mood={mood} />
        <Small style={{ flex: 1 }}>{line}</Small>
      </Row>

      <View style={{ flexDirection: 'row', gap: spacing.md, borderTopWidth: 1, borderTopColor: theme.rule, paddingTop: spacing.lg }}>
        <View style={{ width: 44, alignItems: 'center', gap: spacing.md }}>
          <Heading style={{ color: theme.accentText }}>{String(current).padStart(2, '0')}</Heading>
          <View style={{ width: 1, flex: 1, backgroundColor: theme.rule }} />
        </View>

        <View style={{ flex: 1, gap: spacing.md }}>
          <Row style={{ justifyContent: 'space-between' }}>
            <Label style={{ color: theme.accentText, flexShrink: 1 }}>{day.principle}</Label>
            <Caption>{day.stage}</Caption>
          </Row>

          {record.status ? (
            <>
              <Title>{current === 14 ? 'You lived this book.' : 'That’s today done.'}</Title>
              {current < 14 && <Body style={{ color: theme.muted }}>{`Tomorrow: ${book.days[current].title}`}</Body>}
            </>
          ) : record.date ? (
            <>
              <Tag>{record.date === today() ? 'Assigned this morning' : `Assigned ${shortDate(record.date)}`}</Tag>
              <Title>{action.what}</Title>
              <Body style={{ color: theme.muted }}>{action.when}</Body>
              {reportDue ? (
                <>
                  <Row style={{ justifyContent: 'space-between', paddingTop: spacing.md }}>
                    <Heading>How did it go?</Heading>
                    <Caption>2 min</Caption>
                  </Row>
                  <Row>
                    {CHOICES.map((status) => (
                      <Choice key={status} title={status} selected={false} onPress={() => router.push({ pathname: '/report', params: { status } })} />
                    ))}
                  </Row>
                </>
              ) : (
                <>
                  <Small>This evening, tell Lumi how it went.</Small>
                  <LinkText title="Already done? Report now" onPress={() => router.push('/report')} />
                </>
              )}
            </>
          ) : (
            <>
              <Title>{day.title}</Title>
              <Body style={{ color: theme.muted }}>{day.teaser}</Body>
              <Caption>5 min</Caption>
              <Button title="Start today’s lesson" onPress={() => router.push('/lesson')} />
              <LinkText title="Short on time? 2 min" onPress={() => router.push({ pathname: '/lesson', params: { short: 'yes' } })} />
            </>
          )}

          {current === 14 && !!record.status && (
            <LinkText title={book.outcome} onPress={() => router.push({ pathname: '/outcome', params: { book: book.id } })} />
          )}
          {!!record.status && current % 7 === 0 && (
            <Button
              title={`Read your Week ${current / 7} letter`}
              onPress={() => router.push({ pathname: '/progress/review', params: { week: current / 7 } })}
            />
          )}

          {noteDay && (
            <View
              style={{
                flexDirection: 'row',
                alignItems: 'center',
                justifyContent: 'space-between',
                borderTopWidth: 1,
                borderTopColor: theme.rule,
                paddingTop: spacing.sm,
              }}>
              <LinkText title="Coach’s note" onPress={() => router.push({ pathname: '/note', params: { day: noteDay } })} />
              {action.adjusted && noteDay === current - 1 && <Caption style={{ color: theme.accentText }}>{`Adjusted from Day ${noteDay}`}</Caption>}
            </View>
          )}
        </View>
      </View>
      <View style={{ height: typography.caption.lineHeight }} />
    </Screen>
  );
}
