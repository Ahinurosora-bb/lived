import { useEffect } from 'react';

import { today } from '@/lib/date';
import { cancelAll, canNotify, schedule } from '@/lib/notifications';
import { planReminders } from '@/lib/reminders';

import { useApp } from './store';

// One change at a time, so two quick updates can't schedule everything twice.
let queue = Promise.resolve();

// Keeps the waiting reminders in step with what the reader has done.
export function useReminders() {
  const { book, records, current, reminders, name, saved } = useApp();
  const record = records[current] ?? {};
  const date = today();
  const key = JSON.stringify([book?.id, current, !!record.date, !!record.status, reminders, name, date, saved.pauses?.length]);

  useEffect(() => {
    const plan = book
      ? planReminders({
          now: new Date(),
          settings: reminders,
          name,
          bookTitle: book.shortTitle,
          lessonDone: !!record.date,
          reported: !!record.status,
          daysLeft: 14 - current,
          pauses: (saved.pauses ?? []).map((p) => new Date(p.until)),
        })
      : [];
    queue = queue
      .then(async () => {
        await cancelAll('daily-');
        if (plan.length === 0 || !(await canNotify())) return;
        for (const r of plan) await schedule(r.id, r.at, r.title, r.body);
      })
      .catch(console.warn);
    // `key` holds everything that matters here.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [key]);
}
