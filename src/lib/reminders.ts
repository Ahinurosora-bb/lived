import { addDays, fromKey, toKey } from './date.ts';

// Decides which reminders Lumi sends. Pure logic, tested in tests/reminders.test.ts.

export type ReminderSettings = {
  on: boolean;
  morning: number;
  afternoon: number | null;
  evening: number; // minutes after midnight
  changedAt?: string;
  sent?: { date: string; kinds: Kind[] }; // already fired today, before the times were changed
};
type Kind = 'morning' | 'afternoon' | 'evening';
export type Reminder = { id: string; at: Date; title: string; body: string };

export const MAX_PER_DAY = 3;
export const DAYS_AHEAD = 7;
export const EARLIEST = 7 * 60; // quiet hours: nothing before 7:00
export const LATEST = 21 * 60 + 30; // or after 21:30

export const defaultReminders: ReminderSettings = { on: false, morning: 8 * 60, afternoon: 14 * 60, evening: 20 * 60 };

export const awake = (minutes: number) => Math.min(LATEST, Math.max(EARLIEST, minutes));

function timeOn(date: string, minutes: number) {
  const time = fromKey(date);
  time.setHours(Math.floor(awake(minutes) / 60), awake(minutes) % 60, 0, 0);
  return time;
}

// Saves new times and remembers what already fired today, so moving a time can't repeat it.
export function changeReminders(old: ReminderSettings, change: Partial<ReminderSettings>, now: Date): ReminderSettings {
  const date = toKey(now);
  const kinds = new Set(old.sent?.date === date ? old.sent.kinds : []);
  for (const kind of ['morning', 'afternoon', 'evening'] as const) {
    const minutes = old[kind];
    if (!old.on || minutes === null) continue;
    const time = timeOn(date, minutes);
    if (time <= now && time > new Date(old.changedAt ?? 0)) kinds.add(kind);
  }
  return { ...old, ...change, changedAt: now.toISOString(), sent: { date, kinds: [...kinds] } };
}

type Input = {
  now: Date;
  settings: ReminderSettings;
  name: string;
  bookTitle: string;
  lessonDone: boolean; // today
  reported: boolean; // today
  daysLeft: number; // lessons still to come after today
  pauses: Date[]; // SOS reminders already waiting, which count towards the daily maximum
};

export function planReminders({ now, settings, name, bookTitle, lessonDone, reported, daysLeft, pauses }: Input): Reminder[] {
  if (!settings.on) return [];
  const hello = name ? `${name}, ` : '';
  const start = (text: string) => (hello ? hello + text : text[0].toUpperCase() + text.slice(1));
  const plan: Reminder[] = [];

  for (let i = 0; i <= Math.min(DAYS_AHEAD - 1, daysLeft); i++) {
    const date = addDays(toKey(now), i);
    const isToday = i === 0;
    const at = (minutes: number) => timeOn(date, minutes);
    const sent = settings.sent?.date === date ? settings.sent.kinds : [];

    // In order of importance, so the nudge is the first to go when the day is full.
    const day: Reminder[] = [];
    if (!(isToday && lessonDone) && !sent.includes('morning')) {
      day.push({ id: `daily-${date}-morning`, at: at(settings.morning), title: 'Your page is ready', body: start(`five quiet minutes with ${bookTitle}?`) });
    }
    if (!(isToday && reported) && !sent.includes('evening')) {
      day.push({
        id: `daily-${date}-evening`,
        at: at(settings.evening),
        title: 'How did it go?',
        body: start('tell me about today. Done, partly or skipped, it all helps.'),
      });
    }
    if (settings.afternoon !== null && !(isToday && lessonDone) && !sent.includes('afternoon')) {
      day.push({
        id: `daily-${date}-afternoon`,
        at: at(settings.afternoon),
        title: 'Still here when you are',
        body: start('a small step still fits into today.'),
      });
    }

    const room = Math.max(0, MAX_PER_DAY - pauses.filter((p) => toKey(p) === date).length);
    plan.push(...day.slice(0, room).filter((r) => r.at > now));
  }
  return plan;
}
