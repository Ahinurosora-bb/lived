import type { Records } from '../state/store.tsx';

import { addDays, fromKey } from './date.ts';

// Plain arithmetic on the saved days. No AI here.

export const BUDGET_MINUTES = 8;
const VALUE = { Done: 1, Partly: 0.5, Skipped: 0 } as const;

const percent = (part: number, whole: number) => (whole ? Math.round((part / whole) * 100) : 0);
const words = (text = '') => text.trim().split(/\s+/).filter(Boolean).length;

export function getProgress(records: Records, today: string) {
  const days = Array.from({ length: 14 }, (_, i) => ({ day: i + 1, ...records[i + 1] }));
  const reported = days.filter((d) => d.status);
  const lessons = days.filter((d) => d.date);
  const count = (status: keyof typeof VALUE) => reported.filter((d) => d.status === status).length;
  const attempted = count('Done') + count('Partly');

  const first = lessons.map((d) => d.date!).sort()[0];
  const elapsed = first ? Math.round((fromKey(today).getTime() - fromKey(first).getTime()) / 86_400_000) + 1 : 0;

  // Mean of the last seven reported days, up to and including each day.
  const average = reported.map((d, i) => {
    const recent = reported.slice(Math.max(0, i - 6), i + 1);
    return { day: d.day, value: recent.reduce((sum, r) => sum + VALUE[r.status!], 0) / recent.length };
  });

  const dates = new Set(lessons.map((d) => d.date!));
  const pastSkips = reported.filter((d) => d.status === 'Skipped' && d.date! < today);
  const cameBack = pastSkips.filter((d) => dates.has(addDays(d.date!, 1))).length;

  const entries = days.flatMap((d) => [d.reflection, d.report].filter((t) => t?.trim()));
  const timed = days.filter((d) => d.seconds);

  return {
    days: days.map((d) => ({ day: d.day, status: d.status, value: d.status ? VALUE[d.status] : 0, minutes: (d.seconds ?? 0) / 60 })),
    average,
    lessons: lessons.length,
    attempted,
    done: count('Done'),
    partly: count('Partly'),
    skipped: count('Skipped'),
    engaged: dates.size,
    entries: entries.length,
    wordsPerEntry: entries.length ? Math.round(entries.reduce((sum, t) => sum + words(t), 0) / entries.length) : 0,
    // Lessons can be caught up on one date, so never show more than 100%.
    completionRate: Math.min(100, percent(lessons.length, Math.min(elapsed, 14))),
    attemptRate: percent(attempted, reported.length),
    returnRate: pastSkips.length ? percent(cameBack, pastSkips.length) : null,
    averageMinutes: timed.length ? timed.reduce((sum, d) => sum + d.seconds! / 60, 0) / timed.length : 0,
  };
}

// Which of the five stamps a principle has earned.
export const STAMPS = ['Introduced', 'Reflected', 'Practised', 'Revisited', 'Applied'] as const;

export function getStamps(record: Records[number] = {}) {
  const attempted = record.status === 'Done' || record.status === 'Partly';
  const notes = record.notes ?? [];
  return [
    !!record.date,
    !!record.date && !!record.reflection?.trim(),
    attempted,
    notes.some((n) => record.date && n.date > record.date),
    notes.some((n) => n.applied),
  ];
}
