import assert from 'node:assert/strict';
import { test } from 'node:test';

import { buildOwnBook, readNotes } from '../src/lib/ownBook.ts';

test('reads one idea per line and keeps the words', () => {
  assert.deepEqual(readNotes('- Block deep hours\n\n2. Quit weak tools\nok\n• Block deep hours'), ['Block deep hours', 'Quit weak tools']);
});

test('three ideas fill fourteen days, all from the notes', () => {
  const ideas = ['First idea here', 'Second idea here', 'Third idea here'];
  const book = buildOwnBook('own-1', 'My book', '', ideas);
  assert.deepEqual(book.days.map((d) => d.day), Array.from({ length: 14 }, (_, i) => i + 1));
  assert.ok(book.days.every((d) => ideas.includes(d.principle) && d.type === 'LIVED exercise'));
});
