import assert from 'node:assert/strict';
import { test } from 'node:test';

import { toKey } from '../src/lib/date.ts';
import { changeReminders, defaultReminders, planReminders } from '../src/lib/reminders.ts';

const base = {
  now: new Date(2026, 11, 11, 6, 0),
  settings: { ...defaultReminders, on: true },
  name: 'Meera',
  bookTitle: 'Atomic Habits',
  lessonDone: false,
  reported: false,
  daysLeft: 13,
  pauses: [] as Date[],
};
const onDay = (plan: ReturnType<typeof planReminders>, key: string) => plan.filter((r) => toKey(r.at) === key).map((r) => r.id.split('-').pop());

test('never more than three a day, for a week', () => {
  const plan = planReminders(base);
  assert.equal(plan.length, 21);
  assert.equal(onDay(plan, '2026-12-11').length, 3);
  assert.equal(new Set(plan.map((r) => r.id)).size, 21);
});

test('off means off', () => {
  assert.equal(planReminders({ ...base, settings: { ...base.settings, on: false } }).length, 0);
});

test('finished steps are not reminded today, but tomorrow is untouched', () => {
  const plan = planReminders({ ...base, lessonDone: true });
  assert.deepEqual(onDay(plan, '2026-12-11'), ['evening']);
  assert.equal(onDay(plan, '2026-12-12').length, 3);
  assert.deepEqual(onDay(planReminders({ ...base, lessonDone: true, reported: true }), '2026-12-11'), []);
});

test('times already past are skipped', () => {
  assert.deepEqual(onDay(planReminders({ ...base, now: new Date(2026, 11, 11, 15, 0) }), '2026-12-11'), ['evening']);
});

test('an SOS reminder takes the place of the afternoon nudge', () => {
  const plan = planReminders({ ...base, pauses: [new Date(2026, 11, 12, 10, 0)] });
  assert.deepEqual(onDay(plan, '2026-12-12'), ['morning', 'evening']);
});

test('quiet hours are respected', () => {
  const plan = planReminders({ ...base, settings: { on: true, morning: 5 * 60, afternoon: null, evening: 23 * 60 } });
  assert.ok(plan.every((r) => r.at.getHours() >= 7 && r.at.getHours() * 60 + r.at.getMinutes() <= 21 * 60 + 30));
});

test('stops when the programme ends', () => {
  assert.equal(planReminders({ ...base, daysLeft: 0, lessonDone: true, reported: true }).length, 0);
});

test('moving a time after it fired does not send it twice', () => {
  const now = new Date(2026, 11, 11, 9, 0);
  const settings = changeReminders({ ...base.settings, changedAt: new Date(2026, 11, 10).toISOString() }, { morning: 15 * 60 }, now);
  const plan = planReminders({ ...base, now, settings });
  assert.deepEqual(onDay(plan, '2026-12-11'), ['evening', 'afternoon']);
  assert.equal(onDay(plan, '2026-12-12').length, 3);
});

test('turning reminders on late does not count the past as sent', () => {
  const on = changeReminders(defaultReminders, { on: true }, new Date(2026, 11, 11, 20, 5));
  const settings = changeReminders(on, { evening: 20 * 60 + 30 }, new Date(2026, 11, 11, 20, 6));
  assert.deepEqual(onDay(planReminders({ ...base, now: new Date(2026, 11, 11, 20, 6), settings }), '2026-12-11'), ['evening']);
});
