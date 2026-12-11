import { router } from 'expo-router';
import { useState } from 'react';
import { View } from 'react-native';

import { Body, Button, Caption, Field, Label, LinkText, Row, Screen, Small, Title, TopBar, Writing } from '@/components/ui';
import { buildOwnBook, MAX_IDEAS, MIN_IDEAS, readNotes } from '@/lib/ownBook';
import { useApp } from '@/state/store';
import { useTheme } from '@/state/useTheme';
import { radius, spacing } from '@/theme';

// Step 1: title and notes. Step 2: check every idea before it becomes a programme.
export default function AddBook() {
  const { addBook } = useApp();
  const theme = useTheme();
  const [title, setTitle] = useState('');
  const [author, setAuthor] = useState('');
  const [notes, setNotes] = useState('');
  const [ideas, setIdeas] = useState<string[] | null>(null);
  const found = readNotes(notes);
  const clean = (ideas ?? []).map((i) => i.trim()).filter(Boolean);

  const coverage = (
    <View style={{ backgroundColor: theme.tint, padding: spacing.sm, borderRadius: radius.sm, gap: spacing.xs }}>
      <Caption style={{ color: theme.onTint }}>Notes only: partial coverage</Caption>
      <Small style={{ color: theme.onTint }}>LIVED only teaches what’s in your material. It doesn’t know the rest of the book.</Small>
    </View>
  );

  const start = () => {
    addBook(buildOwnBook(`own-${Date.now()}`, title.trim(), author.trim(), clean));
    router.replace('/interview');
  };

  if (!ideas) {
    return (
      <Screen key="notes" footer={<Button title="Check my ideas" disabled={!title.trim() || found.length < MIN_IDEAS} onPress={() => setIdeas(found)} />}>
        <TopBar title="New programme" />
        <Title>Add your own book</Title>
        <Field label="Title" value={title} onChange={setTitle} />
        <Field label="Author" value={author} onChange={setAuthor} placeholder="Optional" />
        <Label style={{ paddingTop: spacing.md }}>Your notes or highlights</Label>
        <Small>{`Type or paste them, one idea per line. At least ${MIN_IDEAS}, at most ${MAX_IDEAS}.`}</Small>
        <Writing
          label="Your notes or highlights"
          lines={8}
          value={notes}
          onChange={setNotes}
          saved={`${found.length} ${found.length === 1 ? 'idea' : 'ideas'} found`}
        />
        {coverage}
      </Screen>
    );
  }

  const replace = (i: number, text: string) => setIdeas(ideas.map((idea, n) => (n === i ? text : idea)));
  const moveUp = (i: number) => setIdeas(ideas.map((idea, n) => (n === i - 1 ? ideas[i] : n === i ? ideas[i - 1] : idea)));

  return (
    <Screen key="ideas" footer={<Button title="Build my programme" disabled={clean.length < MIN_IDEAS} onPress={start} />}>
      <TopBar title="New programme" backLabel="Back to my notes" onBack={() => setIdeas(null)} />
      <Title>{title.trim()}</Title>
      <Body>Here is what I found. Change, reorder or remove anything. Your ideas come back through the fourteen days.</Body>
      {coverage}
      {ideas.map((idea, i) => (
        <View key={i} style={{ borderTopWidth: 1, borderTopColor: theme.rule, paddingTop: spacing.sm }}>
          <Field label={`Idea ${i + 1} · from your material`} value={idea} onChange={(text) => replace(i, text)} />
          <Row style={{ gap: spacing.lg }}>
            {i > 0 && <LinkText title="Move up" onPress={() => moveUp(i)} />}
            <LinkText title="Remove" onPress={() => setIdeas(ideas.filter((_, n) => n !== i))} />
          </Row>
        </View>
      ))}
      {clean.length < MIN_IDEAS && <Small>{`Keep at least ${MIN_IDEAS} ideas.`}</Small>}
    </Screen>
  );
}
