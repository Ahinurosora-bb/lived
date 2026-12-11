import MaterialIcons from '@expo/vector-icons/MaterialIcons';
import { Pressable, Text, View } from 'react-native';

import type { Book } from '@/content';
import type { Records } from '@/state/store';
import { useTheme } from '@/state/useTheme';
import { spacing, typography } from '@/theme';

import { Caption, Heading, Label } from './ui';

// The 14-day path. Finished days can be opened; nobody can skip ahead.
export function PathList({ book, records, current, onOpen }: { book: Book; records: Records; current?: number; onOpen?: (day: number) => void }) {
  const theme = useTheme();
  return (
    <View>
      {book.days.map((day, i) => {
        const record = records[day.day] ?? {};
        const finished = !!record.status;
        const isCurrent = day.day === current && !finished;
        const newStage = book.days[i - 1]?.stage !== day.stage;
        const inStage = book.days.filter((d) => d.stage === day.stage);
        const range = inStage.length > 1 ? `Days ${inStage[0].day}–${inStage[inStage.length - 1].day}` : `Day ${day.day}`;
        return (
          <View key={day.day}>
            {newStage && (
              <View
                style={{
                  flexDirection: 'row',
                  justifyContent: 'space-between',
                  paddingVertical: spacing.sm,
                  marginTop: i ? spacing.md : 0,
                  borderBottomWidth: 1,
                  borderBottomColor: theme.rule,
                }}>
                <Label style={isCurrent ? { color: theme.accentText } : undefined}>{day.stage}</Label>
                <Caption>{range}</Caption>
              </View>
            )}
            <Pressable
              accessibilityRole={finished && onOpen ? 'button' : undefined}
              disabled={!finished || !onOpen}
              onPress={() => onOpen?.(day.day)}
              style={{
                flexDirection: 'row',
                gap: spacing.md,
                paddingVertical: spacing.md,
                borderBottomWidth: 1,
                borderBottomColor: theme.rule,
                borderLeftWidth: isCurrent ? 2 : 0,
                borderLeftColor: theme.accent,
                paddingLeft: isCurrent ? spacing.sm : 0,
              }}>
              <View style={{ width: 62 }}>
                <Text style={[typography.displayLgMobile, { color: isCurrent ? theme.accentText : theme.muted }]}>{String(day.day).padStart(2, '0')}</Text>
                {record.action?.adjusted && <Caption style={{ color: theme.accentText, letterSpacing: 0 }}>Adjusted</Caption>}
              </View>
              <View style={{ flex: 1, gap: spacing.xs }}>
                {isCurrent ? (
                  <>
                    <Label style={{ color: theme.accentText }}>Today</Label>
                    <Heading>{day.title}</Heading>
                  </>
                ) : (
                  <Text style={[typography.titleSm, { color: finished ? theme.text : theme.muted }]}>{day.title}</Text>
                )}
                <Caption>{`${day.principle} · ${day.principleId}`}</Caption>
              </View>
              {finished && (
                <MaterialIcons name={record.status === 'Skipped' ? 'remove' : 'check'} size={18} color={theme.muted} accessibilityLabel={record.status} />
              )}
              {isCurrent && <MaterialIcons name="bookmark" size={18} color={theme.accent} />}
            </Pressable>
          </View>
        );
      })}
    </View>
  );
}
