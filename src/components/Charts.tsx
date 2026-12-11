import { useState } from 'react';
import { View } from 'react-native';
import Svg, { Line, Polyline, Rect, Text as SvgText } from 'react-native-svg';

import { BUDGET_MINUTES, type getProgress } from '@/lib/progress';
import { useTheme } from '@/state/useTheme';
import { fonts, radius, spacing } from '@/theme';

import { Caption, Row } from './ui';

type Progress = ReturnType<typeof getProgress>;

const WIDTH = 308;
const BASE = 68;
const BAR = 14;
const x = (day: number) => 4 + (day - 1) * 22;

function Frame({ children, label }: { children: React.ReactNode; label: string }) {
  const theme = useTheme();
  return (
    <View style={{ borderWidth: 1, borderColor: theme.rule, borderRadius: radius.default, backgroundColor: theme.raised, padding: spacing.md }}>
      <Svg width="100%" viewBox={`0 0 ${WIDTH} 86`} style={{ aspectRatio: WIDTH / 86 }} accessibilityLabel={label}>
        <Line x1={0} x2={WIDTH} y1={BASE} y2={BASE} stroke={theme.rule} strokeWidth={1} />
        {children}
        {[1, 7, 14].map((day) => (
          <SvgText key={day} x={x(day) + BAR / 2} y={82} textAnchor="middle" fontFamily={fonts.mono} fontSize={10} fill={theme.muted}>
            {`D${day}`}
          </SvgText>
        ))}
      </Svg>
    </View>
  );
}

// An invisible column, much wider than the bar, so a day is easy to tap.
function Tap({ day, onPress }: { day: number; onPress: (day: number) => void }) {
  return <Rect x={x(day) - 4} y={0} width={22} height={86} fill="transparent" onPress={() => onPress(day)} />;
}

export function ThingsDoneChart({ progress }: { progress: Progress }) {
  const theme = useTheme();
  const [picked, setPicked] = useState<number | null>(null);
  const day = progress.days.find((d) => d.day === picked);
  const TOP = 10;
  const y = (value: number) => BASE - value * (BASE - TOP);

  return (
    <View style={{ gap: spacing.sm }}>
      <Frame label={`Actions over 14 days: ${progress.done} done, ${progress.partly} partly, ${progress.skipped} skipped.`}>
        {progress.days.map((d) => {
          const height = d.value ? BASE - y(d.value) : 4;
          return (
            <Rect
              key={d.day}
              x={x(d.day)}
              y={BASE - height}
              width={BAR}
              height={height}
              rx={2}
              fill={d.status === 'Done' ? theme.accent : d.status === 'Partly' ? theme.tint : d.status ? theme.raised : theme.rule}
              stroke={d.status ? theme.accent : undefined}
              strokeWidth={d.status ? 1 : 0}
            />
          );
        })}
        {/* A pale outline under the line keeps it visible on top of dark bars. */}
        {progress.average.length > 1 &&
          [
            { color: theme.raised, width: 5 },
            { color: theme.text, width: 2 },
          ].map(({ color, width }) => (
            <Polyline
              key={width}
              points={progress.average.map((a) => `${x(a.day) + BAR / 2},${y(a.value)}`).join(' ')}
              fill="none"
              stroke={color}
              strokeWidth={width}
              strokeLinejoin="round"
              strokeLinecap="round"
            />
          ))}
        {progress.days.map((d) => (
          <Tap key={d.day} day={d.day} onPress={setPicked} />
        ))}
      </Frame>
      <Caption>{day ? `Day ${day.day}: ${day.status ?? 'not reported yet'}` : 'Bars are days. The line is your 7-day average. Tap a day.'}</Caption>
    </View>
  );
}

export function TimeChart({ progress }: { progress: Progress }) {
  const theme = useTheme();
  const [picked, setPicked] = useState<number | null>(null);
  const most = Math.max(BUDGET_MINUTES * 1.25, ...progress.days.map((d) => d.minutes));
  const height = (minutes: number) => (minutes / most) * (BASE - 6);
  const budget = BASE - height(BUDGET_MINUTES);
  const day = progress.days.find((d) => d.day === picked);

  return (
    <View style={{ gap: spacing.sm }}>
      <Frame label={`Minutes in the app per day. Average ${progress.averageMinutes.toFixed(1)} of ${BUDGET_MINUTES}.`}>
        {progress.days.map((d) => {
          const h = Math.max(2, height(d.minutes));
          return <Rect key={d.day} x={x(d.day)} y={BASE - h} width={BAR} height={h} rx={2} fill={d.minutes ? theme.accent : theme.rule} />;
        })}
        <Line x1={0} x2={WIDTH} y1={budget} y2={budget} stroke={theme.text} strokeWidth={1} strokeDasharray="3 3" />
        <SvgText x={WIDTH} y={budget - 4} textAnchor="end" fontFamily={fonts.mono} fontSize={10} fill={theme.muted}>
          {`${BUDGET_MINUTES} min budget`}
        </SvgText>
        {progress.days.map((d) => (
          <Tap key={d.day} day={d.day} onPress={setPicked} />
        ))}
      </Frame>
      <Caption>
        {day
          ? `Day ${day.day}: ${day.minutes ? `${day.minutes.toFixed(1)} min` : 'no time yet'}`
          : progress.averageMinutes >= 0.1
            ? `About ${progress.averageMinutes.toFixed(1)} min on the days you opened a lesson. Tap a day.`
            : 'Your time appears here after a lesson.'}
      </Caption>
    </View>
  );
}

// Done, Partly and Skipped as parts of one bar, always with the numbers beside it.
export function StatusBar({ progress }: { progress: Progress }) {
  const theme = useTheme();
  const parts = [
    { name: 'Done', count: progress.done, fill: theme.accent },
    { name: 'Partly', count: progress.partly, fill: theme.tint },
    { name: 'Skipped', count: progress.skipped, fill: theme.raised },
  ];
  return (
    <View style={{ gap: spacing.sm }}>
      <View style={{ flexDirection: 'row', height: 10, gap: 2 }}>
        {parts.some((p) => p.count) ? (
          parts
            .filter((p) => p.count)
            .map((p) => <View key={p.name} style={{ flex: p.count, borderRadius: 2, borderWidth: 1, borderColor: theme.accent, backgroundColor: p.fill }} />)
        ) : (
          <View style={{ flex: 1, borderRadius: 2, backgroundColor: theme.rule }} />
        )}
      </View>
      <Row style={{ gap: spacing.md, flexWrap: 'wrap' }}>
        {parts.map((p) => (
          <Row key={p.name} style={{ gap: spacing.xs }}>
            <View style={{ width: 10, height: 10, borderRadius: 2, borderWidth: 1, borderColor: theme.accent, backgroundColor: p.fill }} />
            <Caption>{`${p.count} ${p.name}`}</Caption>
          </Row>
        ))}
      </Row>
    </View>
  );
}
