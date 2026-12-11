import MaterialIcons from '@expo/vector-icons/MaterialIcons';
import { router, useLocalSearchParams } from 'expo-router';
import { useState, type ReactNode } from 'react';
import { Pressable, Text, TextInput, View } from 'react-native';

import { DotGrid, Garland, HexNote, Wreath } from '@/components/JournalArt';
import { Lumi } from '@/components/Lumi';
import { Body, Button, Caption, Heading, Label, LinkText, Quote, Row, Screen, Small, Title, Writing } from '@/components/ui';
import { clock, shortDate, weekday } from '@/lib/date';
import { dateHeading, ENTRY_TYPES, getEntries, matches, type Entry, type EntryType } from '@/lib/journal';
import { actionFor, useApp, type DayRecord } from '@/state/store';
import { useTheme } from '@/state/useTheme';
import { colors, fonts, radius, spacing, typography } from '@/theme';

// Based on design/stitch/s10_journal: a bullet-journal day, then every entry.
export default function Journal() {
  const { book, records, saved, library, reviews } = useApp();
  const params = useLocalSearchParams<{ day?: string }>();
  const written = Object.keys(records)
    .map(Number)
    .filter((d) => records[d].date || records[d].reflection?.trim());
  const [chosen, setChosen] = useState<number | null>(null);
  const day = chosen ?? (Number(params.day) || written[written.length - 1]);
  const entries = getEntries(saved.days, library);

  return (
    <Screen background={<DotGrid />}>
      <Pressable
        accessibilityRole="button"
        onPress={() => (router.canGoBack() ? router.back() : router.replace('/progress'))}
        hitSlop={8}
        style={{ minHeight: 44, justifyContent: 'center' }}>
        <Small>← Progress</Small>
      </Pressable>
      {book && records[day] ? (
        <>
          <DaySpread day={day} record={records[day]} />
          <Row style={{ justifyContent: 'space-between' }}>
            <View>{written.includes(day - 1) && <LinkText title={`← Day ${day - 1}`} onPress={() => setChosen(day - 1)} />}</View>
            <View>{written.includes(day + 1) && <LinkText title={`Day ${day + 1} →`} onPress={() => setChosen(day + 1)} />}</View>
          </Row>
          <AddNote key={day} day={day} />
          <LinkText title="See the whole week" onPress={() => router.push({ pathname: '/progress/week', params: { week: day > 7 ? 2 : 1 } })} />
        </>
      ) : (
        <Title>Journal</Title>
      )}
      {Object.keys(reviews).map((week) => (
        <Pressable
          key={week}
          accessibilityRole="button"
          onPress={() => router.push({ pathname: '/progress/review', params: { week } })}
          style={{ borderWidth: 1, borderColor: colors.mutedGold, borderRadius: radius.default, padding: spacing.md, gap: spacing.xs }}>
          <Label>{`A letter from Lumi · Week ${week}`}</Label>
          <Quote>{reviews[Number(week)].explored}</Quote>
        </Pressable>
      ))}
      <AllEntries entries={entries} />
    </Screen>
  );
}

function DaySpread({ day, record }: { day: number; record: DayRecord }) {
  const { book, records } = useApp();
  const theme = useTheme();
  const lesson = book!.days[day - 1];
  const action = actionFor(book!, records, day);
  const date = record.date ?? record.reflectedAt?.slice(0, 10);
  const attempted = record.status === 'Done' || record.status === 'Partly';

  return (
    <>
      <Row style={{ justifyContent: 'space-between' }}>
        <Label>{`Bullet journal${date ? ` · ${shortDate(date)}` : ''}`}</Label>
        <Caption style={{ color: theme.accentText }}>{`DAY ${String(day).padStart(2, '0')}`}</Caption>
      </Row>

      <Row style={{ justifyContent: 'space-between' }}>
        <Wreath>
          <Text accessibilityRole="header" style={{ fontFamily: fonts.displayItalic, fontSize: 30, lineHeight: 36, color: theme.text }}>
            {date ? weekday(date).toLowerCase() : 'today'}
          </Text>
          <Caption>{`ENTRY ${String(day).padStart(2, '0')}`}</Caption>
        </Wreath>
        <View style={{ flex: 1, borderWidth: 1, borderColor: theme.outline, backgroundColor: theme.raised, padding: spacing.sm, gap: 6 }}>
          <Text
            style={{ fontFamily: fonts.displayItalic, fontSize: 19, lineHeight: 24, color: theme.text, borderBottomWidth: 1, borderBottomColor: theme.rule }}>
            Today’s stack
          </Text>
          <Check on={!!record.date}>Learn</Check>
          <Check on={!!record.reflection?.trim()}>Reflect</Check>
          <Check on={attempted}>{record.status === 'Partly' ? 'Act, partly' : 'Act'}</Check>
          <Check on={!!record.status}>Report</Check>
        </View>
      </Row>

      <View style={{ flexDirection: 'row', gap: spacing.md }}>
        <View style={{ flex: 1, gap: spacing.sm }}>
          <Swipe color={colors.mutedGold}>the action</Swipe>
          <Check on={attempted}>{action.what}</Check>
          <Garland />
          <Swipe color={colors.mutedSage}>to keep</Swipe>
          <Small style={{ color: theme.text }}>{lesson.takeaway}</Small>
        </View>
        <View style={{ width: 140, alignItems: 'center', gap: spacing.sm }}>
          <HexNote>
            <Text style={[typography.caption, { color: colors.ink }]}>THE CUE</Text>
            <Text numberOfLines={4} style={{ fontFamily: fonts.ui, fontSize: 13, lineHeight: 16, textAlign: 'center', color: colors.ink }}>
              {action.when}
            </Text>
          </HexNote>
        </View>
      </View>

      <Cutout>
        <Row style={{ justifyContent: 'space-between' }}>
          <Text style={{ flex: 1, fontFamily: fonts.displayItalic, fontSize: 28, lineHeight: 32, color: theme.accentText }}>Today’s reflection</Text>
          <Lumi size={40} />
        </Row>
        <Caption>{lesson.question}</Caption>
        <Body>{record.reflection?.trim() ? record.reflection : 'Nothing written for this day.'}</Body>
        {record.report?.trim() ? (
          <>
            <Caption>{`In the evening · ${record.status ?? 'not sent yet'}`}</Caption>
            <Body>{record.report}</Body>
          </>
        ) : null}
        {record.note && (
          <View style={{ flexDirection: 'row', gap: spacing.sm, borderTopWidth: 1, borderTopColor: theme.rule, paddingTop: spacing.sm }}>
            <Caption style={{ color: theme.accentText }}>LUMI:</Caption>
            <Quote style={{ flex: 1, fontSize: 15, lineHeight: 22, color: theme.muted }}>{record.note.noticing}</Quote>
          </View>
        )}
      </Cutout>
    </>
  );
}

function Check({ on, children }: { on: boolean; children: string }) {
  const theme = useTheme();
  return (
    <View accessible accessibilityLabel={`${children}: ${on ? 'done' : 'open'}`} style={{ flexDirection: 'row', gap: spacing.sm }}>
      <View
        style={{
          marginTop: 3,
          width: 15,
          height: 15,
          borderRadius: 8,
          borderWidth: 1,
          borderColor: theme.text,
          backgroundColor: on ? theme.text : 'transparent',
          alignItems: 'center',
          justifyContent: 'center',
        }}>
        {on && <MaterialIcons name="check" size={11} color={theme.surface} />}
      </View>
      <Small style={{ flex: 1, color: on ? theme.text : theme.muted }}>{children}</Small>
    </View>
  );
}

// A highlighter stroke behind a short heading.
function Swipe({ color, children }: { color: string; children: string }) {
  return (
    <View style={{ alignSelf: 'flex-start', paddingHorizontal: spacing.sm, borderRadius: radius.sm, backgroundColor: color }}>
      <Text style={{ fontFamily: fonts.displayItalic, fontSize: 19, lineHeight: 25, color: colors.ink }}>{children}</Text>
    </View>
  );
}

// The cut-out card with a puzzle tab and a hard ink edge.
function Cutout({ children }: { children: ReactNode }) {
  const theme = useTheme();
  const edge = theme.dark ? theme.accent : colors.ink;
  return (
    <View style={{ marginLeft: 12, marginRight: 3, marginBottom: 3 }}>
      <View style={{ position: 'absolute', left: 3, right: -3, top: 3, bottom: -3, backgroundColor: edge, borderRadius: radius.sm }} />
      <View
        style={{
          position: 'absolute',
          left: -12,
          top: '45%',
          width: 14,
          height: 28,
          borderTopLeftRadius: 14,
          borderBottomLeftRadius: 14,
          borderWidth: 2,
          borderColor: edge,
          backgroundColor: colors.mutedGold,
        }}
      />
      <View style={{ borderWidth: 2, borderColor: edge, borderRadius: radius.sm, backgroundColor: theme.raised, padding: spacing.md, gap: spacing.sm }}>
        {children}
      </View>
    </View>
  );
}

function AddNote({ day }: { day: number }) {
  const { addNote } = useApp();
  const [open, setOpen] = useState(false);
  const [text, setText] = useState('');
  const [applied, setApplied] = useState(false);
  if (!open) return <LinkText title="+ Add an observation" onPress={() => setOpen(true)} />;

  const save = () => {
    addNote(day, text.trim(), applied);
    setText('');
    setApplied(false);
    setOpen(false);
  };
  return (
    <View style={{ gap: spacing.sm }}>
      <Heading>What did you notice?</Heading>
      <Writing label="What did you notice?" lines={3} value={text} onChange={setText} saved="Not saved yet" />
      <Pressable
        accessibilityRole="checkbox"
        accessibilityState={{ checked: applied }}
        onPress={() => setApplied(!applied)}
        style={{ minHeight: 44, justifyContent: 'center' }}>
        <Check on={applied}>I used this idea in real life</Check>
      </Pressable>
      <Button title="Save observation" disabled={!text.trim()} onPress={save} />
    </View>
  );
}

function AllEntries({ entries }: { entries: Entry[] }) {
  const theme = useTheme();
  const [type, setType] = useState<EntryType | null>(null);
  const [bookTitle, setBookTitle] = useState<string | null>(null);
  const [search, setSearch] = useState('');
  const titles = [...new Set(entries.map((e) => e.bookTitle))];
  const shown = entries.filter((e) => (!type || e.type === type) && (!bookTitle || e.bookTitle === bookTitle) && matches(e, search));

  if (entries.length === 0) return <Body>Your first entry will appear here after today’s lesson.</Body>;

  return (
    <View style={{ gap: spacing.md, borderTopWidth: 1, borderTopColor: theme.rule, paddingTop: spacing.lg }}>
      <Title>All entries</Title>
      <TextInput
        value={search}
        onChangeText={setSearch}
        accessibilityLabel="Search your journal"
        placeholder="Search a word, principle or date"
        placeholderTextColor={theme.muted}
        style={[typography.bodyMd, { lineHeight: undefined, minHeight: 44, color: theme.text, borderBottomWidth: 1, borderBottomColor: theme.outline }]}
      />
      <Chips options={ENTRY_TYPES} value={type} onChange={setType} />
      {titles.length > 1 && <Chips options={titles} value={bookTitle} onChange={setBookTitle} />}
      {shown.length === 0 && <Body>Nothing matches yet. Try fewer filters.</Body>}
      {shown.map((entry, i) => (
        <View key={entry.id} style={{ gap: spacing.sm }}>
          {shown[i - 1]?.date !== entry.date && <Heading style={{ paddingTop: spacing.md }}>{dateHeading(entry.date)}</Heading>}
          <EntryRow entry={entry} />
        </View>
      ))}
    </View>
  );
}

function Chips<T extends string>({ options, value, onChange }: { options: readonly T[]; value: T | null; onChange: (value: T | null) => void }) {
  const theme = useTheme();
  return (
    <Row style={{ flexWrap: 'wrap' }}>
      {options.map((option) => (
        <Pressable
          key={option}
          accessibilityRole="button"
          accessibilityState={{ selected: value === option }}
          onPress={() => onChange(value === option ? null : option)}
          style={{ minHeight: 44, justifyContent: 'center' }}>
          <View
            style={{
              paddingHorizontal: spacing.sm,
              paddingVertical: spacing.xs,
              borderRadius: radius.sm,
              borderWidth: 1,
              borderColor: value === option ? theme.accent : theme.rule,
              backgroundColor: value === option ? theme.tint : theme.raised,
            }}>
            <Caption style={{ color: value === option ? theme.onTint : theme.muted }}>{`${value === option ? '✓ ' : ''}${option}`}</Caption>
          </View>
        </Pressable>
      ))}
    </Row>
  );
}

function EntryRow({ entry }: { entry: Entry }) {
  const theme = useTheme();
  const [open, setOpen] = useState(false);
  const long = entry.text.length > 220;
  return (
    <View style={{ flexDirection: 'row', gap: spacing.md, borderTopWidth: 1, borderTopColor: theme.rule, paddingTop: spacing.md }}>
      <View style={{ width: 62 }}>
        <Caption style={{ letterSpacing: 0 }}>{entry.at ? clock(entry.at) : ''}</Caption>
      </View>
      <View style={{ flex: 1, gap: spacing.xs }}>
        <Label style={{ color: theme.accentText }}>{entry.type}</Label>
        <Caption>{`Day ${entry.day} · ${entry.principle}`}</Caption>
        <Small>{entry.prompt}</Small>
        <Body>{long && !open ? `${entry.text.slice(0, 200).trimEnd()}…` : entry.text}</Body>
        {long && <LinkText title={open ? 'Read less' : 'Read more'} onPress={() => setOpen(!open)} />}
        {entry.coach && (
          <View style={{ borderLeftWidth: 2, borderLeftColor: theme.accent, paddingLeft: spacing.sm }}>
            <Caption style={{ color: theme.accentText }}>Coach · my interpretation</Caption>
            <Small>{entry.coach}</Small>
          </View>
        )}
      </View>
    </View>
  );
}
