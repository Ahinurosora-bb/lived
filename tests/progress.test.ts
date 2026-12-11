import assert from 'node:assert/strict';
import { test } from 'node:test';

import { getProgress, getStamps } from '../src/lib/progress.ts';

const records = {
  1: { date: '2026-12-01', status: 'Done', reflection: 'one two three', report: 'four', seconds: 240 },
  2: { date: '2026-12-02', status: 'Skipped', reflection: 'a', report: 'b', seconds: 480 },
  3: { date: '2026-12-03', status: 'Partly', report: 'c' },
  4: { date: '2026-12-05' },
} as const;

test('rates follow the definitions in plan.md section 10', () => {
  const p = getProgress(records as never, '2026-12-05');
  assert.equal(p.lessons, 4);
  assert.equal(p.completionRate, 80); // 4 lessons over 5 days
  assert.equal(p.attemptRate, 67); // 2 of 3 reported
  assert.equal(p.returnRate, 100); // came back the day after the skip
  assert.equal(p.averageMinutes, 6);
  assert.deepEqual(p.average.map((a) => Number(a.value.toFixed(2))), [1, 0.5, 0.5]);
});

test('is calm when nothing has happened yet', () => {
  const p = getProgress({}, '2026-12-05');
  assert.equal(p.completionRate, 0);
  assert.equal(p.attemptRate, 0);
  assert.equal(p.returnRate, null);
});

test('the rolling average only looks at seven days', () => {
  const many = Object.fromEntries(
    Array.from({ length: 8 }, (_, i) => [i + 1, { date: `2026-12-0${i + 1}`, status: i === 0 ? 'Skipped' : 'Done' }]),
  );
  assert.equal(getProgress(many as never, '2026-12-08').average[7].value, 1);
});

test('stamps are earned one by one', () => {
  assert.deepEqual(getStamps({ date: '2026-12-01', reflection: 'x', status: 'Skipped' }), [true, true, false, false, false]);
});
