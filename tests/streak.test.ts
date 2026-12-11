import assert from 'node:assert/strict';
import { test } from 'node:test';

import { getStreak } from '../src/lib/streak.ts';

const states = (dates: string[], today: string) => getStreak(dates, today).week.map((d) => d.state);

test('starts at zero', () => {
  assert.equal(getStreak([], '2026-12-11').count, 0);
});

test('counts days in a row and does not punish an unfinished today', () => {
  const s = getStreak(['2026-12-09', '2026-12-10'], '2026-12-11');
  assert.equal(s.count, 2);
  assert.equal(s.week[6].state, 'open');
});

test('one missed day uses the freeze and keeps the streak', () => {
  const s = getStreak(['2026-12-08', '2026-12-10', '2026-12-11'], '2026-12-11');
  assert.equal(s.count, 3);
  assert.equal(s.freezeLeft, false);
  assert.equal(states(['2026-12-08', '2026-12-10', '2026-12-11'], '2026-12-11')[4], 'freeze');
});

test('a second miss in the same week ends the streak', () => {
  assert.equal(getStreak(['2026-12-06', '2026-12-08', '2026-12-10'], '2026-12-10').count, 1);
});

test('the freeze comes back in the next week', () => {
  const days = ['2026-12-01', '2026-12-03', '2026-12-04', '2026-12-05', '2026-12-06', '2026-12-07', '2026-12-08', '2026-12-10'];
  assert.equal(getStreak(days, '2026-12-10').count, 8);
});

test('works across a month end', () => {
  assert.equal(getStreak(['2026-11-30', '2026-12-01'], '2026-12-01').count, 2);
});
