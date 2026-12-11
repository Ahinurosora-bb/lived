import type { ReactNode } from 'react';
import { Pressable, ScrollView, StyleSheet, Text, TextInput, View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

import { colors, fonts, radius, spacing, typography } from '@/theme';

export function Screen({ children }: { children: ReactNode }) {
  const insets = useSafeAreaInsets();
  return (
    <ScrollView
      style={{ flex: 1, backgroundColor: colors.surface }}
      automaticallyAdjustKeyboardInsets
      keyboardShouldPersistTaps="handled"
      contentContainerStyle={{
        padding: spacing.pageMargin,
        paddingTop: insets.top + spacing.lg,
        paddingBottom: insets.bottom + spacing.section,
        gap: spacing.md,
      }}>
      {children}
    </ScrollView>
  );
}

export const Label = ({ children }: { children: ReactNode }) => <Text style={text.label}>{children}</Text>;
export const Title = ({ children }: { children: ReactNode }) => (
  <Text style={text.title} accessibilityRole="header">{children}</Text>
);
export const Body = ({ children }: { children: ReactNode }) => <Text style={text.body}>{children}</Text>;
export const Small = ({ children }: { children: ReactNode }) => <Text style={text.small}>{children}</Text>;
export const Rule = () => <View style={{ height: 1, backgroundColor: colors.outlineVariant }} />;

export function Button({ title, onPress, disabled }: { title: string; onPress: () => void; disabled?: boolean }) {
  return (
    <Pressable
      accessibilityRole="button"
      accessibilityState={{ disabled: !!disabled }}
      disabled={disabled}
      onPress={onPress}
      style={({ pressed }) => [styles.button, { opacity: disabled ? 0.4 : pressed ? 0.8 : 1 }]}>
      <Text style={{ ...typography.bodyMd, color: colors.onPrimary }}>{title}</Text>
    </Pressable>
  );
}

export function Writing({ value, onChange, label }: { value: string; onChange: (t: string) => void; label: string }) {
  return (
    <TextInput
      multiline
      value={value}
      onChangeText={onChange}
      accessibilityLabel={label}
      placeholder="Write here. It saves as you type."
      placeholderTextColor={colors.onSurfaceVariant}
      style={styles.writing}
    />
  );
}

const text = StyleSheet.create({
  label: { ...typography.labelMd, color: colors.onSurfaceVariant, textTransform: 'uppercase' },
  title: { ...typography.headlineLg, lineHeight: 44, fontFamily: fonts.displayItalic, color: colors.onSurface },
  body: { ...typography.bodyLg, color: colors.onSurface },
  small: { ...typography.bodyMd, color: colors.onSurfaceVariant },
});

const styles = StyleSheet.create({
  button: {
    minHeight: 52,
    alignItems: 'center',
    justifyContent: 'center',
    borderRadius: radius.default,
    backgroundColor: colors.primary,
  },
  writing: {
    ...typography.bodyLg,
    minHeight: 160,
    padding: spacing.md,
    textAlignVertical: 'top',
    color: colors.onSurface,
    backgroundColor: colors.surfaceRaised,
    borderWidth: 1,
    borderColor: colors.outlineVariant,
    borderRadius: radius.default,
  },
});
