import { useEffect, useRef } from 'react';
import { AppState } from 'react-native';

import { useApp } from './store';

const LONGEST_SITTING = 15 * 60; // a phone left open on a desk isn't reading time

// Adds the time this screen was open to the day it belongs to.
export function useTimeSpent(day: number) {
  const { addTime } = useApp();
  const add = useRef(addTime);
  add.current = addTime;

  useEffect(() => {
    let since: number | null = Date.now();
    const stop = () => {
      if (since) add.current(day, Math.min(LONGEST_SITTING, Math.round((Date.now() - since) / 1000)));
      since = null;
    };
    const sub = AppState.addEventListener('change', (state) => {
      if (state === 'active') since ??= Date.now();
      else stop();
    });
    return () => {
      stop();
      sub.remove();
    };
    // The day is fixed when the screen opens.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);
}
