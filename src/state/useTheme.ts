import { bookThemes, defaultTheme } from '@/theme';

import { useApp } from './store';

// The colours of the book being read.
export function useTheme() {
  const { book } = useApp();
  return (book && bookThemes[book.id]) ?? defaultTheme;
}
