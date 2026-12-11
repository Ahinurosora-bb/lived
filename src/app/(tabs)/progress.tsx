import { Text, View } from 'react-native';

import { Body, Label, Screen, Small, Title } from '@/components/ui';
import { useApp } from '@/state/store';
import { useTheme } from '@/state/useTheme';
import { spacing, typography } from '@/theme';

export default function ProgressScreen() {
  const { book, records, current } = useApp();
  const theme = useTheme();
  if (!book) return <Screen><Title>Progress</Title><Body>Your 14-day path appears here once you choose a book.</Body></Screen>;
  const all = Object.values(records);
  return (
    <Screen>
      <Label>{book.shortTitle}</Label>
      <Title>Your path</Title>
      <Small>{`${all.filter((r) => r.date).length} lessons · ${all.filter((r) => r.status === 'Done' || r.status === 'Partly').length} actions attempted`}</Small>
      {book.days.map((d) => {
        const r = records[d.day] ?? {};
        return (
          <View key={d.day} style={{ flexDirection: 'row', gap: spacing.md, paddingTop: spacing.md, borderTopWidth: 1, borderColor: theme.rule }}>
            <Text style={{ ...typography.displayLgMobile, width: spacing.marginCol, color: d.day === current ? theme.accentText : theme.muted }}>{String(d.day).padStart(2, '0')}</Text>
            <View style={{ flex: 1, gap: spacing.xs }}>
              <Text style={{ ...typography.titleSm, color: theme.text }}>{d.title}</Text>
              <Small>{`${r.action?.adjusted ? 'Adjusted · ' : ''}${d.principle} · ${r.status ?? (d.day === current ? 'Today' : d.stage)}`}</Small>
              {r.reflection ? <Body>{`“${r.reflection}”`}</Body> : null}
              {r.report ? <Body>{`“${r.report}”`}</Body> : null}
            </View>
          </View>
        );
      })}
    </Screen>
  );
}
