import type { Book } from '@/content';
import type { Records } from '@/state/store';

import { fromKey, shortDate, toKey, weekday } from './date';

export const ENTRY_TYPES = ['Guided reflection', 'Observation', 'Post-experiment'] as const;
export type EntryType = (typeof ENTRY_TYPES)[number];

export type Entry = {
  id: string;
  bookId: string;
  bookTitle: string;
  day: number;
  principle: string;
  type: EntryType;
  prompt: string;
  text: string;
  at?: string;
  date: string;
  coach?: string;
};

// Every piece of writing from every book, newest first. The reader's words are never changed.
export function getEntries(allDays: Record<string, Records>, books: Book[]): Entry[] {
  const entries: Entry[] = [];
  for (const [bookId, records] of Object.entries(allDays)) {
    const book = books.find((b) => b.id === bookId);
    if (!book) continue;
    for (const [key, record] of Object.entries(records)) {
      const day = book.days[Number(key) - 1];
      const add = (type: EntryType, prompt: string, text: string | undefined, at: string | undefined, coach?: string) => {
        if (!text?.trim()) return;
        const date = (at && toKey(new Date(at))) ?? record.date;
        if (!date) return;
        entries.push({
          id: `${bookId}-${key}-${prompt}-${at ?? ''}`,
          bookId,
          bookTitle: book.shortTitle,
          day: day.day,
          principle: day.principle,
          type,
          prompt,
          text,
          at,
          date,
          coach,
        });
      };
      add('Guided reflection', day.question, record.reflection, record.reflectedAt);
      for (const [question, text] of Object.entries(record.optional ?? {})) add('Guided reflection', question, text, record.reflectedAt);
      add('Post-experiment', 'What happened?', record.report, record.reportedAt ?? record.reflectedAt, record.note?.noticing);
      for (const [question, text] of Object.entries(record.reportExtras ?? {})) add('Post-experiment', question, text, record.reportedAt ?? record.reflectedAt);
      for (const note of record.notes ?? []) add('Observation', note.applied ? 'Used in real life' : 'A note', note.text, note.at);
    }
  }
  return entries.sort((a, b) => (b.at ?? b.date).localeCompare(a.at ?? a.date));
}

export const dateHeading = (date: string) => `${weekday(date)}, ${shortDate(date)}`;

// Matches the words, the principle, the book or the date.
export function matches(entry: Entry, search: string) {
  const haystack = [
    entry.text,
    entry.prompt,
    entry.principle,
    entry.bookTitle,
    dateHeading(entry.date),
    `day ${entry.day}`,
    String(fromKey(entry.date).getFullYear()),
  ];
  return haystack.join(' ').toLowerCase().includes(search.trim().toLowerCase());
}
