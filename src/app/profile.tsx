import { Redirect, router, useLocalSearchParams } from 'expo-router';
import { useState } from 'react';
import { View } from 'react-native';

import type { Profile } from '@/coach/types';
import { Body, Button, Field, goBack, Label, LinkText, Row, Screen, Tag, Title, TopBar, Writing } from '@/components/ui';
import { useApp } from '@/state/store';
import { useTheme } from '@/state/useTheme';
import { spacing } from '@/theme';

const SECTIONS: { key: keyof Profile; title: string }[] = [
  { key: 'whyNow', title: 'Why now' },
  { key: 'situations', title: 'Situations that come up' },
  { key: 'patterns', title: 'Possible patterns' },
  { key: 'obstacles', title: 'Obstacles' },
  { key: 'start', title: 'Where we’ll start' },
];

// What Lumi understood. Every line can be corrected by the reader.
export default function ReaderProfile() {
  const { book, reader, name, setName, updateReader } = useApp();
  const theme = useTheme();
  const { first } = useLocalSearchParams<{ first?: string }>();
  const [editing, setEditing] = useState<string | null>(null);
  const profile = reader.profile;
  if (!book || !profile) return <Redirect href="/" />;

  return (
    <Screen footer={<Button title={first ? 'Looks right, build my path' : 'Looks right'} onPress={() => (first ? router.replace('/path') : goBack())} />}>
      <TopBar title={`Field notes · ${book.shortTitle}`} onBack={first ? () => router.replace('/') : goBack} />
      <Title>Here’s what I understood</Title>
      {!first && <Field label="Your name" value={name} onChange={setName} placeholder="What should Lumi call you?" />}
      {SECTIONS.map(({ key, title }) => (
        <View key={key} style={{ borderTopWidth: 1, borderTopColor: theme.rule, paddingTop: spacing.sm, gap: spacing.sm }}>
          <Row style={{ justifyContent: 'space-between' }}>
            <Row style={{ flex: 1, flexWrap: 'wrap' }}>
              <Label>{title}</Label>
              {key === 'patterns' && <Tag>My guesses</Tag>}
            </Row>
            <LinkText title={editing === key ? 'Done' : 'Not quite?'} onPress={() => setEditing(editing === key ? null : key)} />
          </Row>
          {editing === key ? (
            <Writing label={title} lines={3} value={profile[key]} onChange={(text) => updateReader({ profile: { ...profile, [key]: text } })} />
          ) : (
            <Body>{profile[key] || 'Left empty by you.'}</Body>
          )}
        </View>
      ))}
    </Screen>
  );
}
