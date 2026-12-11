import type { CoachInput, CoachOutput, TaskName } from './types';

// A stand-in for the AI coach: simple keyword rules, no network.
// It always answers in the same shape the real coach will use.

type Obstacle = { words: RegExp; noticing: string; tip: string };

const OBSTACLES: Obstacle[] = [
  {
    words: /\b(forgot|forget|remember(ed)?|slipped my mind)\b/i,
    noticing: 'The reminder was the weak part, not you. Your cue may need to be easier to see.',
    tip: 'Leave yourself something you can’t miss, like a note on your bag or your cup.',
  },
  {
    words: /\b(time|busy|late|rush(ed)?|deadline|exams?|work)\b/i,
    noticing: 'The day was full, so the action had to compete for space.',
    tip: 'Do the first two minutes, then stop. Half still counts.',
  },
  {
    words: /\b(tired|sleep(y)?|exhausted|ill|sick|headache)\b/i,
    noticing: 'You were running low. It may help to place this earlier, while you still have energy.',
    tip: 'Do it earlier in the day than you planned, and keep it small.',
  },
  {
    words: /\b(hostel|travel(l)?(ing|ed)?|train|bus|trip|away|mess|office)\b/i,
    noticing: 'Your routine seems to depend on where you are. A new place can quietly remove the cue.',
    tip: 'Choose a cue that travels with you, like sitting down or finishing a meal.',
  },
  {
    words: /\b(phone|instagram|scroll(ing|ed)?|youtube|reels?)\b/i,
    noticing: 'Your phone seems to have reached the moment before you did.',
    tip: 'Put your phone in another spot before you begin.',
  },
];

function adapt({ status, words, principle, tomorrow }: CoachInput<'adapt'>): CoachOutput<'adapt'> {
  const obstacle = OBSTACLES.find((o) => o.words.test(words));

  if (status === 'Done') {
    return {
      noticing: `You took “${principle.toLowerCase()}” off the page and into your day. That part is yours now.`,
      change: tomorrow
        ? 'Nothing needs to change. Tomorrow’s plan stays just as it is.'
        : 'This was the last day. Keep the parts that felt most like you.',
      nextAction: null,
    };
  }

  const noticing =
    obstacle?.noticing ??
    (status === 'Partly'
      ? 'You started, and starting is the harder half. I can’t see a clear pattern yet.'
      : 'Today didn’t have room for it, and that tells us something useful about the plan.');

  if (!tomorrow) {
    return { noticing, change: 'There is nothing to make up. Keep the smallest version of what helped.', nextAction: null };
  }

  if (status === 'Partly') {
    const how = obstacle?.tip ?? 'Do the first two minutes, then decide. Half still counts.';
    return {
      noticing,
      change: `Tomorrow’s action stays the same, with one change to how you do it. ${how}`,
      nextAction: { ...tomorrow.action, how },
    };
  }

  return {
    noticing,
    change: `Let’s make tomorrow smaller: ${tomorrow.easier.what}`,
    nextAction: { ...tomorrow.easier, how: obstacle?.tip ?? 'Keep it tiny. Doing a small version is the whole goal.' },
  };
}

export const fakeCoach: { [T in TaskName]: (input: CoachInput<T>) => CoachOutput<T> } = { adapt };
