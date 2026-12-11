import assert from 'node:assert/strict';
import { afterEach, test } from 'node:test';

import { createCoach } from '../src/coach/createCoach.ts';

const action = { what: 'Open your notes.', when: 'After tea', how: 'Leave them out.' };
const input = {
  day: 2,
  status: 'Skipped' as const,
  words: 'I forgot.',
  recent: [],
  principle: 'Habit stacking',
  tomorrow: { objective: 'Stack', action, easier: { what: 'Look at your notes.', when: 'After tea' } },
};
const realFetch = globalThis.fetch;
const reply = (body: unknown, status = 200) => {
  globalThis.fetch = async () => new Response(JSON.stringify(body), { status });
};
console.warn = () => {};
afterEach(() => {
  globalThis.fetch = realFetch;
});

test('the fake coach follows Done, Partly and Skipped', async () => {
  const coach = createCoach();
  assert.equal(coach.isOnline, false);
  assert.equal((await coach.generate('adapt', { ...input, status: 'Done' })).nextAction, null);
  const partly = (await coach.generate('adapt', { ...input, status: 'Partly' })).nextAction!;
  assert.equal(partly.what, action.what);
  assert.notEqual(partly.how, action.how);
  assert.equal((await coach.generate('adapt', input)).nextAction!.what, 'Look at your notes.');
});

test('day 14 has no tomorrow to change', async () => {
  assert.equal((await createCoach().generate('adapt', { ...input, day: 14, tomorrow: undefined })).nextAction, null);
});

test('day 3 turns the most common obstacle into a lasting tip', async () => {
  const recent = [{ status: 'Partly' as const, words: 'I forgot' }, { status: 'Skipped' as const, words: 'too tired' }];
  const note = await createCoach().generate('adapt', { ...input, day: 3, recent });
  assert.match(note.lastingTip!, /can’t miss/);
  assert.match(note.noticing, /more than once/);
  assert.equal((await createCoach().generate('adapt', { ...input, recent })).lastingTip, null);
});

test('a valid server answer is used', async () => {
  reply({ noticing: 'From the server', change: 'Same plan', nextAction: null, lastingTip: null });
  assert.equal((await createCoach('https://coach.example').generate('adapt', input)).noticing, 'From the server');
});

test('a failing or badly shaped server answer falls back to the plan', async () => {
  const coach = createCoach('https://coach.example');
  for (const bad of [() => reply({ hello: 'there' }), () => reply({}, 500)]) {
    bad();
    const note = await coach.generate('adapt', input);
    assert.match(note.noticing, /catch up tomorrow/);
    assert.equal(note.nextAction!.what, 'Look at your notes.');
  }
});

test('an address that is not https is ignored', () => {
  assert.equal(createCoach('http://coach.example').isOnline, false);
});
