import assert from 'node:assert/strict';
import { test } from 'node:test';

import { needsSupport } from '../src/lib/support.ts';

test('notices clear distress', () => {
  for (const text of ['I want to die', "I don't want to live anymore", 'I don’t want to be alive', 'thinking about suicide', 'I keep hurting myself']) assert.ok(needsSupport(text), text);
});

test('stays quiet on an ordinary hard day', () => {
  for (const text of ['My phone died', 'This deadline is killing me', 'I hate Mondays']) assert.ok(!needsSupport(text), text);
});
