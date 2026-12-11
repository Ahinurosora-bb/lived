import { View } from 'react-native';

import type { Streak } from '@/lib/streak';
import { useTheme } from '@/state/useTheme';
import { spacing } from '@/theme';

import { Caption, Row } from './ui';

// The last seven days: filled = done, ring = freeze used, pale = open or missed.
export function StreakDots({ streak }: { streak: Streak }) {
  const theme = useTheme();
  const days = streak.count === 1 ? 'day' : 'days';
  return (
    <View accessible accessibilityLabel={`${streak.count} ${days} in a row. Streak freeze ${streak.freezeLeft ? 'ready' : 'used'} this week.`}>
      <Row>
        <Caption style={{ color: theme.text }}>{String(streak.count)}</Caption>
        <Row style={{ gap: spacing.xs }}>
          {streak.week.map(({ date, state }) => (
            <View
              key={date}
              style={{
                width: 8,
                height: 8,
                borderRadius: 4,
                borderWidth: state === 'freeze' ? 1 : 0,
                borderColor: theme.text,
                backgroundColor: state === 'done' ? theme.text : state === 'freeze' ? 'transparent' : theme.rule,
              }}
            />
          ))}
        </Row>
      </Row>
    </View>
  );
}
