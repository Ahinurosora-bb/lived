import AsyncStorage from '@react-native-async-storage/async-storage';
import { createContext, useContext, useEffect, useState, type ReactNode } from 'react';

import { books } from '@/content';

export type Status = 'Done' | 'Partly' | 'Skipped';
export type DayRecord = { date?: string; reflection?: string; status?: Status; report?: string };
type Saved = { bookId: string | null; days: Record<string, Record<number, DayRecord>> };

const KEY = 'lived-v1';
const empty: Saved = { bookId: null, days: {} };

export const today = () => {
  const d = new Date();
  return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`;
};

function useStore() {
  const [saved, setSaved] = useState<Saved>(empty);
  const [loaded, setLoaded] = useState(false);

  useEffect(() => {
    AsyncStorage.getItem(KEY)
      .then((raw) => raw && setSaved({ ...empty, ...JSON.parse(raw) }))
      .catch(console.warn)
      .finally(() => setLoaded(true));
  }, []);

  // Save after every change, but never before the old data has been read.
  useEffect(() => {
    if (loaded) AsyncStorage.setItem(KEY, JSON.stringify(saved)).catch(console.warn);
  }, [saved, loaded]);

  const book = books.find((b) => b.id === saved.bookId) ?? null;
  const records = (book && saved.days[book.id]) || {};

  // The day moves on once it has been reported and a new date has begun.
  let current = 1;
  while (current < 14 && records[current]?.status && records[current]?.date !== today()) current++;

  return {
    loaded,
    book,
    records,
    current,
    chooseBook: (bookId: string) => setSaved((s) => ({ ...s, bookId })),
    updateDay: (day: number, change: DayRecord) =>
      setSaved((s) => {
        if (!s.bookId) return s;
        const days = s.days[s.bookId] ?? {};
        return { ...s, days: { ...s.days, [s.bookId]: { ...days, [day]: { ...days[day], ...change } } } };
      }),
  };
}

const Context = createContext<ReturnType<typeof useStore> | null>(null);

export function StoreProvider({ children }: { children: ReactNode }) {
  return <Context.Provider value={useStore()}>{children}</Context.Provider>;
}

export function useApp() {
  const value = useContext(Context);
  if (!value) throw new Error('useApp must be used inside StoreProvider');
  return value;
}
