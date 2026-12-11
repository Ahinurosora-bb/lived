import { addDays } from './date.ts';

// A day counts when its report was Done or Partly.
// One freeze is available in each 7-day week since the first day, and is used by itself.

export type DotState = 'done' | 'freeze' | 'missed' | 'open';
export type Streak = { count: number; freezeLeft: boolean; week: { date: string; state: DotState }[] };

export function getStreak(countedDates: string[], today: string): Streak {
  const counted = new Set(countedDates.filter((d) => d <= today));
  const first = [...counted].sort()[0];
  const states: Record<string, DotState> = {};
  let count = 0;
  let freezeLeft = true;

  if (first) {
    let index = 0;
    for (let date = first; date <= today; date = addDays(date, 1), index++) {
      if (index % 7 === 0) freezeLeft = true; // a new week brings a new freeze
      if (counted.has(date)) {
        count++;
        states[date] = 'done';
      } else if (date === today) {
        states[date] = 'open'; // today isn't over, so it can't be missed yet
      } else if (freezeLeft && count > 0) {
        freezeLeft = false;
        states[date] = 'freeze';
      } else {
        count = 0;
        states[date] = 'missed';
      }
    }
  }

  const week = Array.from({ length: 7 }, (_, i) => {
    const date = addDays(today, i - 6);
    return { date, state: states[date] ?? ('open' as const) };
  });
  return { count, freezeLeft, week };
}
