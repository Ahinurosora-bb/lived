import { router } from 'expo-router';
import type { ReactNode } from 'react';
import { Pressable, ScrollView, Text, TextInput, View, type TextStyle } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

import { useTheme } from '@/state/useTheme';
import { fonts, radius, spacing, typography } from '@/theme';

// Small building blocks shared by every screen. They follow the current book's theme.

export function Screen({ children, footer, background }: { children: ReactNode; footer?: ReactNode; background?: ReactNode }) {
  const insets = useSafeAreaInsets();
  const theme = useTheme();
  return (
    <View style={{ flex: 1, backgroundColor: theme.surface }}>
      {background}
      <ScrollView
        style={{ flex: 1 }}
        automaticallyAdjustKeyboardInsets
        keyboardShouldPersistTaps="handled"
        contentContainerStyle={{
          flexGrow: 1,
          padding: spacing.pageMargin,
          paddingTop: insets.top + spacing.lg,
          paddingBottom: insets.bottom + spacing.section,
          gap: spacing.md,
        }}>
        {children}
        {footer ? <View style={{ marginTop: 'auto', paddingTop: spacing.lg, gap: spacing.sm }}>{footer}</View> : null}
      </ScrollView>
    </View>
  );
}

type TextProps = { children: ReactNode; style?: TextStyle };

export function Label({ children, style }: TextProps) {
  const theme = useTheme();
  return <Text style={[typography.labelMd, { color: theme.muted, textTransform: 'uppercase' }, style]}>{children}</Text>;
}

export function Title({ children, style }: TextProps) {
  const theme = useTheme();
  return (
    <Text accessibilityRole="header" style={[typography.headlineLg, { lineHeight: 44, color: theme.text }, style]}>
      {children}
    </Text>
  );
}

// A quieter heading for sections inside a screen.
export function Heading({ children, style }: TextProps) {
  const theme = useTheme();
  return (
    <Text accessibilityRole="header" style={[typography.headlineMd, { color: theme.text }, style]}>
      {children}
    </Text>
  );
}

export function Body({ children, style }: TextProps) {
  const theme = useTheme();
  return <Text style={[typography.bodyLg, { color: theme.text }, style]}>{children}</Text>;
}

// The reader's own words are always shown in italic.
export function Quote({ children, style }: TextProps) {
  return <Body style={{ fontFamily: fonts.readingItalic, ...style }}>{children}</Body>;
}

export function Small({ children, style }: TextProps) {
  const theme = useTheme();
  return <Text style={[typography.bodyMd, { color: theme.muted }, style]}>{children}</Text>;
}

export function Caption({ children, style }: TextProps) {
  const theme = useTheme();
  return <Text style={[typography.caption, { color: theme.muted }, style]}>{children}</Text>;
}

export function Rule() {
  const theme = useTheme();
  return <View style={{ height: 1, backgroundColor: theme.rule }} />;
}

export function Row({ children, style, ...rest }: { children: ReactNode; style?: object; accessibilityLabel?: string }) {
  return (
    <View {...rest} style={[{ flexDirection: 'row', alignItems: 'center', gap: spacing.sm }, style]}>
      {children}
    </View>
  );
}

export function Tag({ children }: { children: ReactNode }) {
  const theme = useTheme();
  return (
    <View style={{ alignSelf: 'flex-start', paddingHorizontal: spacing.sm, paddingVertical: spacing.xs, borderRadius: radius.sm, backgroundColor: theme.tint }}>
      <Text style={[typography.caption, { color: theme.onTint }]}>{children}</Text>
    </View>
  );
}

export function Button({ title, onPress, disabled }: { title: string; onPress: () => void; disabled?: boolean }) {
  const theme = useTheme();
  return (
    <Pressable
      accessibilityRole="button"
      accessibilityState={{ disabled: !!disabled }}
      disabled={disabled}
      onPress={onPress}
      style={({ pressed }) => ({
        minHeight: 52,
        paddingHorizontal: spacing.lg,
        alignItems: 'center',
        justifyContent: 'center',
        borderRadius: radius.default,
        backgroundColor: theme.button,
        opacity: disabled ? 0.4 : pressed ? 0.8 : 1,
      })}>
      <Text style={[typography.bodyMd, { color: theme.onButton }]}>{title}</Text>
    </Pressable>
  );
}

export function LinkText({ title, onPress, center }: { title: string; onPress: () => void; center?: boolean }) {
  const theme = useTheme();
  return (
    <Pressable accessibilityRole="button" onPress={onPress} style={{ minHeight: 44, justifyContent: 'center', alignSelf: center ? 'center' : 'flex-start' }}>
      <Text style={[typography.bodyMd, { color: theme.text, textDecorationLine: 'underline', textDecorationColor: theme.outline }]}>{title}</Text>
    </Pressable>
  );
}

// One choice out of several. Selection shows as a thicker border and tint, not colour alone.
export function Choice({ title, selected, onPress }: { title: string; selected: boolean; onPress: () => void }) {
  const theme = useTheme();
  return (
    <Pressable
      accessibilityRole="button"
      accessibilityState={{ selected }}
      onPress={onPress}
      style={{
        flex: 1,
        minHeight: 52,
        alignItems: 'center',
        justifyContent: 'center',
        borderRadius: radius.default,
        borderWidth: selected ? 2 : 1,
        borderColor: selected ? theme.accent : theme.rule,
        backgroundColor: selected ? theme.tint : theme.raised,
      }}>
      <Text style={[typography.bodyMd, { color: selected ? theme.onTint : theme.text }]}>{title}</Text>
    </Pressable>
  );
}

export function goBack() {
  if (router.canGoBack()) router.back();
  else router.replace('/');
}

export function TopBar({ title, onBack = goBack, backLabel = 'Close', right }: { title: string; onBack?: () => void; backLabel?: string; right?: string }) {
  const theme = useTheme();
  return (
    <View style={{ gap: spacing.sm, borderBottomWidth: 1, borderBottomColor: theme.rule, paddingBottom: spacing.md }}>
      <Pressable accessibilityRole="button" onPress={onBack} hitSlop={8} style={{ minHeight: 44, justifyContent: 'center', alignSelf: 'flex-start' }}>
        <Small>{`← ${backLabel}`}</Small>
      </Pressable>
      <Row style={{ justifyContent: 'space-between' }}>
        <Label style={{ flexShrink: 1 }}>{title}</Label>
        {right ? <Caption>{right}</Caption> : null}
      </Row>
    </View>
  );
}

// A single line of text.
export function Field({
  label,
  value,
  onChange,
  placeholder,
  keyboard,
}: {
  label: string;
  value: string;
  onChange: (text: string) => void;
  placeholder?: string;
  keyboard?: 'numeric';
}) {
  const theme = useTheme();
  return (
    <View style={{ gap: spacing.xs }}>
      <Label>{label}</Label>
      <TextInput
        value={value}
        onChangeText={onChange}
        accessibilityLabel={label}
        placeholder={placeholder}
        placeholderTextColor={theme.muted}
        keyboardType={keyboard}
        style={{ fontFamily: fonts.reading, fontSize: 18, minHeight: 44, color: theme.text, borderBottomWidth: 1, borderBottomColor: theme.outline }}
      />
    </View>
  );
}

const LINE = 32;

// Lined paper for writing on. The parent saves every change.
export function Writing({
  value,
  onChange,
  label,
  lines = 6,
  saved,
}: {
  value: string;
  onChange: (text: string) => void;
  label: string;
  lines?: number;
  saved?: string;
}) {
  const theme = useTheme();
  return (
    <View style={{ borderWidth: 1, borderColor: theme.rule, borderRadius: radius.default, backgroundColor: theme.raised, padding: spacing.md }}>
      <View>
        <View pointerEvents="none" style={{ position: 'absolute', left: 0, right: 0, top: 0, bottom: 0, overflow: 'hidden' }}>
          {Array.from({ length: 40 }, (_, i) => (
            <View key={i} style={{ height: LINE, borderBottomWidth: 1, borderBottomColor: theme.rule }} />
          ))}
        </View>
        <TextInput
          multiline
          scrollEnabled={false}
          value={value}
          onChangeText={onChange}
          accessibilityLabel={label}
          placeholder="Write here..."
          placeholderTextColor={theme.muted}
          style={{
            fontFamily: fonts.reading,
            fontSize: typography.bodyLg.fontSize,
            lineHeight: LINE,
            minHeight: LINE * lines,
            padding: 0,
            textAlignVertical: 'top',
            color: theme.text,
          }}
        />
      </View>
      <Caption style={{ textAlign: 'right', paddingTop: spacing.sm }}>{value ? (saved ?? 'Saved on this phone') : 'Your words stay yours'}</Caption>
    </View>
  );
}
