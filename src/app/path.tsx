import { Redirect, router } from 'expo-router';

import { PathList } from '@/components/PathList';
import { Body, Button, LinkText, Screen, Title, TopBar } from '@/components/ui';
import { useApp } from '@/state/store';

// A first look at the 14 days, before Day 1.
export default function PathPreview() {
  const { book, records, current } = useApp();
  if (!book) return <Redirect href="/books" />;
  return (
    <Screen
      footer={
        <>
          <Button title="Start Day 1" onPress={() => router.replace('/')} />
          <LinkText center title="Let Lumi remind me" onPress={() => router.push('/reminders')} />
        </>
      }>
      <TopBar title={`Your path · ${book.shortTitle}`} onBack={() => router.replace('/')} />
      <Title>Fourteen small days</Title>
      <Body>The ideas stay the same for every reader. The actions change to fit you.</Body>
      <PathList book={book} records={records} current={current} />
    </Screen>
  );
}
