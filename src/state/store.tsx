import AsyncStorage from '@react-native-async-storage/async-storage';
import { createContext, useContext, useEffect, useRef, useState, type ReactNode } from 'react';
import { AppState } from 'react-native';

import type { CoachOutput, PlannedAction, Profile, Status, WeeklyReview } from '@/coach/types';
import { books, type Book } from '@/content';
import { addDays, now, setDayOffset, today } from '@/lib/date';
import { cancelAll } from '@/lib/notifications';
import { changeReminders, defaultReminders, type ReminderSettings } from '@/lib/reminders';
import { getStreak } from '@/lib/streak';

export type { Status };

export type DayRecord = {
  date?: string; // the day the lesson was finished
  reflection?: string;
  reflectedAt?: string;
  optional?: Record<string, string>; // answers to the optional questions
  action?: PlannedAction & { adjusted: boolean }; // what was really assigned
  status?: Status;
  report?: string;
  reportedAt?: string;
  reportExtras?: Record<string, string>;
  note?: CoachOutput<'adapt'>;
  notes?: { date: string; at: string; text: string; applied: boolean }[]; // extra journal notes
  seconds?: number; // time spent in the lesson and report
};
export type Records = Record<number, DayRecord>;

// What the reader told Lumi before starting a book.
export type Reader = {
  answers: Record<string, string>;
  followUp?: CoachOutput<'followUp'>;
  profile?: Profile;
  skipped?: boolean;
};

// A 24-hour wait, started from the SOS screen.
export type Pause = { at: string; until: string; item: string; price: string };

type Saved = {
  bookId: string | null;
  days: Record<string, Records>;
  name?: string;
  readers?: Record<string, Reader>;
  reviews?: Record<string, Record<number, WeeklyReview>>; // by book, then week
  reminders?: ReminderSettings;
  ownBooks?: Book[]; // made from the reader's notes
  pauses?: Pause[];
  testDayOffset?: number; // testing only, see the Me tab
};

const KEY = 'lived-v1';
const empty: Saved = { bookId: null, days: {} };

// What the reader is asked to do on a day, after any adjustment from the day before.
export function actionFor(book: Book, records: Records, day: number, afterMiss = false) {
  const done = records[day]?.action;
  if (done) return done;
  const changed = records[day - 1]?.note?.nextAction;
  if (changed) return { ...changed, adjusted: true };
  const { action, easier } = book.days[day - 1];
  // "Never miss twice": after a missed day, the next action is the smaller one.
  if (afterMiss) return { ...easier, how: 'Keep it tiny. Beginning again is the whole goal.', adjusted: true };
  return { what: action.what, when: action.when, how: action.how, adjusted: false };
}

// The day moves on once it has been reported and a new date has begun.
export function dayFor(records: Records) {
  let day = 1;
  while (day < 14 && records[day]?.status && records[day]?.date !== today()) day++;
  return day;
}

function useStore() {
  const [saved, setSaved] = useState<Saved>(empty);
  const [loaded, setLoaded] = useState(false);
  const [, refresh] = useState(0);
  const latest = useRef(saved);
  latest.current = saved;

  useEffect(() => {
    AsyncStorage.getItem(KEY)
      .then(async (raw) => {
        if (!raw) return;
        try {
          const data: Saved = { ...empty, ...JSON.parse(raw) };
          setDayOffset(data.testDayOffset ?? 0);
          setSaved(data);
        } catch {
          // Never throw away the reader's words: keep the unreadable copy.
          await AsyncStorage.setItem(`${KEY}-backup`, raw);
        }
      })
      .catch(console.warn)
      .finally(() => setLoaded(true));
  }, []);

  // Save shortly after each change, but never before the old data has been read.
  useEffect(() => {
    if (!loaded) return;
    const timer = setTimeout(() => {
      AsyncStorage.setItem(KEY, JSON.stringify(saved)).catch(console.warn);
    }, 300);
    return () => clearTimeout(timer);
  }, [saved, loaded]);

  // Save at once when leaving the app, and check the date when coming back.
  useEffect(() => {
    const sub = AppState.addEventListener('change', (state) => {
      if (state === 'active') refresh((n) => n + 1);
      else if (loaded) AsyncStorage.setItem(KEY, JSON.stringify(latest.current)).catch(console.warn);
    });
    const minute = setInterval(() => refresh((n) => n + 1), 60_000);
    return () => {
      sub.remove();
      clearInterval(minute);
    };
  }, [loaded]);

  const library = [...books, ...(saved.ownBooks ?? [])];
  const book = library.find((b) => b.id === saved.bookId) ?? null;
  const records: Records = (book && saved.days[book.id]) || {};

  const current = dayFor(records);

  // The streak belongs to the reader, so it counts every book.
  const allRecords = Object.values(saved.days).flatMap((days) => Object.values(days));
  const streak = getStreak(
    allRecords.flatMap((r) => (r.date && (r.status === 'Done' || r.status === 'Partly') ? [r.date] : [])),
    today(),
  );

  // Something was started before, but nothing happened yesterday.
  const dates = allRecords.flatMap((r) => (r.date ? [r.date] : []));
  const missedYesterday = dates.length > 0 && !dates.includes(today()) && !dates.includes(addDays(today(), -1));

  const updateDay = (day: number, change: DayRecord) =>
    setSaved((s) => {
      if (!s.bookId) return s;
      const days = s.days[s.bookId] ?? {};
      return { ...s, days: { ...s.days, [s.bookId]: { ...days, [day]: { ...days[day], ...change } } } };
    });

  // Real-life observations, added from the Journal.
  const addNote = (day: number, text: string, applied: boolean) =>
    updateDay(day, {
      notes: [...(records[day]?.notes ?? []), { date: today(), at: now().toISOString(), text, applied }],
    });

  const addTime = (day: number, seconds: number) =>
    setSaved((s) => {
      if (!s.bookId || seconds < 1) return s;
      const days = s.days[s.bookId] ?? {};
      const record = { ...days[day], seconds: (days[day]?.seconds ?? 0) + seconds };
      return { ...s, days: { ...s.days, [s.bookId]: { ...days, [day]: record } } };
    });

  const reader: Reader = (book && saved.readers?.[book.id]) || { answers: {} };
  const updateReader = (change: Partial<Reader>) =>
    setSaved((s) => {
      if (!s.bookId) return s;
      const before = s.readers?.[s.bookId] ?? { answers: {} };
      return { ...s, readers: { ...s.readers, [s.bookId]: { ...before, ...change } } };
    });

  return {
    loaded,
    saved,
    reader,
    updateReader,
    name: saved.name?.trim() ?? '',
    setName: (name: string) => setSaved((s) => ({ ...s, name })),
    book,
    library,
    addBook: (own: Book) => setSaved((s) => ({ ...s, ownBooks: [...(s.ownBooks ?? []), own], bookId: own.id })),
    removeBook: (id: string) => setSaved((s) => ({ ...s, ownBooks: s.ownBooks?.filter((b) => b.id !== id), bookId: s.bookId === id ? null : s.bookId })),
    records,
    current,
    streak,
    missedYesterday,
    isEvening: now().getHours() >= 17,
    chooseBook: (bookId: string) => setSaved((s) => ({ ...s, bookId })),
    updateDay,
    addTime,
    addNote,
    reviews: (book && saved.reviews?.[book.id]) || {},
    saveReview: (week: number, review: WeeklyReview) =>
      setSaved((s) => (s.bookId ? { ...s, reviews: { ...s.reviews, [s.bookId]: { ...s.reviews?.[s.bookId], [week]: review } } } : s)),
    reminders: saved.reminders ?? defaultReminders,
    setReminders: (change: Partial<ReminderSettings>) =>
      setSaved((s) => ({ ...s, reminders: changeReminders(s.reminders ?? defaultReminders, change, new Date()) })),
    addPause: (pause: Pause) => setSaved((s) => ({ ...s, pauses: [...(s.pauses ?? []), pause] })),
    // Removes everything: journal, profile, own books and waiting reminders.
    deleteEverything: async () => {
      setDayOffset(0);
      setSaved(empty);
      await Promise.all([AsyncStorage.multiRemove([KEY, `${KEY}-backup`]), cancelAll('sos-')]).catch(console.warn);
    },
    jumpToTomorrow: () => {
      const testDayOffset = (saved.testDayOffset ?? 0) + 1;
      setDayOffset(testDayOffset);
      setSaved((s) => ({ ...s, testDayOffset }));
    },
  };
}

const Context = createContext<ReturnType<typeof useStore> | null>(null);

export function StoreProvider({ children }: { children: ReactNode }) {
  const store = useStore();
  // Wait for saved data so the app never flashes an empty state.
  return <Context.Provider value={store}>{store.loaded ? children : null}</Context.Provider>;
}

export function useApp() {
  const value = useContext(Context);
  if (!value) throw new Error('useApp must be used inside StoreProvider');
  return value;
}
