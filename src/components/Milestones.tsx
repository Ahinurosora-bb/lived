import MaterialIcons from '@expo/vector-icons/MaterialIcons';
import { View } from 'react-native';

import type { Records } from '@/state/store';
import { useTheme } from '@/state/useTheme';
import { spacing } from '@/theme';

import { Caption } from './ui';

const STAMPS = [
  { day: 3, name: 'Three days' },
  { day: 7, name: 'One week' },
  { day: 14, name: 'Lived' },
];

// Small stamps for days 3, 7 and 14. `small` shows only the earned ones.
export function Milestones({ records, small }: { records: Records; small?: boolean }) {
  const theme = useTheme();
  const shown = STAMPS.filter((s) => !small || records[s.day]?.status);
  if (shown.length === 0) return null;
  const size = small ? 22 : 64;
  return (
    <View style={{ flexDirection: 'row', gap: small ? spacing.xs : spacing.lg }}>
      {shown.map(({ day, name }) => {
        const earned = !!records[day]?.status;
        return (
          <View key={day} accessible accessibilityLabel={`${name}: ${earned ? 'earned' : 'not yet'}`} style={{ alignItems: 'center', gap: spacing.xs }}>
            <View
              style={{
                width: size,
                height: size,
                borderRadius: size / 2,
                borderWidth: 1,
                borderStyle: earned ? 'solid' : 'dashed',
                borderColor: earned ? theme.accent : theme.outline,
                backgroundColor: earned ? theme.tint : 'transparent',
                alignItems: 'center',
                justifyContent: 'center',
              }}>
              {earned ? <MaterialIcons name="auto-awesome" size={size * 0.45} color={theme.onTint} /> : <Caption>{`Day ${day}`}</Caption>}
            </View>
            {!small && <Caption>{name}</Caption>}
          </View>
        );
      })}
    </View>
  );
}
