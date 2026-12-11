import { createContext, useContext, type ReactNode } from 'react';

import { bookThemes, defaultTheme, type BookTheme } from '@/theme';

import { useApp } from './store';

const Override = createContext<BookTheme | null>(null);

// Gives one screen its own colours, whatever book is being read.
export function ThemeOverride({ theme, children }: { theme: BookTheme; children: ReactNode }) {
  return <Override.Provider value={theme}>{children}</Override.Provider>;
}

// The colours of the book being read.
export function useTheme() {
  const { book } = useApp();
  const override = useContext(Override);
  return override ?? (book && bookThemes[book.id]) ?? defaultTheme;
}
