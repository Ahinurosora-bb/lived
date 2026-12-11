import type { CoachInput, CoachOutput, TaskName } from './types.ts';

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

function adapt(input: CoachInput<'adapt'>): CoachOutput<'adapt'> {
  const { day, status, words, recent } = input;
  const hard = [...recent, { status, words }].filter((r) => r.status !== 'Done');
  const times = (o: Obstacle) => hard.filter((r) => o.words.test(r.words)).length;
  const obstacle = status === 'Done' ? undefined : OBSTACLES.find((o) => o.words.test(words));
  const note = planTomorrow(input, obstacle);

  if (obstacle && times(obstacle) > 1) note.noticing = `This has come up more than once. ${note.noticing}`;

  // Three-day calibration: what got in the way most often shapes Days 4 to 14.
  const common = day === 3 ? [...OBSTACLES].sort((a, b) => times(b) - times(a))[0] : undefined;
  return { ...note, lastingTip: common && times(common) > 0 ? common.tip : null };
}

function planTomorrow({ status, principle, tomorrow }: CoachInput<'adapt'>, obstacle?: Obstacle): Omit<CoachOutput<'adapt'>, 'lastingTip'> {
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

// ---- Discovery interview ----

const TOPICS: { words: RegExp; mention: string; question: string; pattern: string; obstacle: string }[] = [
  {
    words: /\b(phone|instagram|scroll(ing|ed)?|youtube|reels?|social media|whatsapp)\b/i,
    mention: 'your phone',
    question: 'When does it usually start?',
    pattern: 'Your phone may be filling the small gaps before you get to choose what goes there.',
    obstacle: 'A phone within reach at the moments that matter.',
  },
  {
    words: /\b(money|spen[dt](ing)?|b(uy|ought)|shopping|sav(e|ing|ings)|expensive)\b/i,
    mention: 'money',
    question: 'What was going on just before you decided?',
    pattern: 'Some spending decisions may be about a feeling more than the thing itself.',
    obstacle: 'Decisions made quickly, in the moment.',
  },
  {
    words: /\b(stud(y|ying|ies)|exams?|college|class(es)?|assignments?|work|office|deadlines?)\b/i,
    mention: 'your work or studies',
    question: 'Which part of the day feels hardest to begin?',
    pattern: 'Starting may cost you more energy than the task itself.',
    obstacle: 'Full days that leave little room for something new.',
  },
  {
    words: /\b(sleep|night|bed|late|tired|morning|wake|woke)\b/i,
    mention: 'that time of day',
    question: 'What usually happens in the half hour before?',
    pattern: 'Your energy may decide more than your intentions do.',
    obstacle: 'Being tired at the moment you planned to act.',
  },
  {
    words: /\b(friends?|famil(y|ies)|people|partner|parents?|compar(e|ing|ed)|said yes)\b/i,
    mention: 'other people',
    question: 'What did you want to say or do in that moment?',
    pattern: 'You may be giving other people’s expectations more weight than your own.',
    obstacle: 'Wanting to keep everyone comfortable.',
  },
];

// The reader's first sentence, in their own words.
function firstSentence(text: string) {
  const sentence = text.trim().split(/(?<=[.!?])\s|\n/)[0];
  return sentence.length > 160 ? `${sentence.slice(0, 157).trimEnd()}…` : sentence;
}

function followUp({ answer }: CoachInput<'followUp'>): CoachOutput<'followUp'> {
  const topic = TOPICS.find((t) => t.words.test(answer));
  return topic
    ? { question: `You mentioned ${topic.mention}. ${topic.question}`, context: 'A time, a place or a feeling is plenty.' }
    : { question: 'What usually happens just before a moment like that?', context: 'Think of where you are, who is there, or how you feel.' };
}

function profile({ whyNow, moment, followUp, progress, firstDays }: CoachInput<'profile'>): CoachOutput<'profile'> {
  const topic = TOPICS.find((t) => t.words.test(`${moment} ${followUp}`));
  return {
    whyNow: `In your words: “${firstSentence(whyNow)}”`,
    situations: `“${firstSentence(moment)}” And just around it: “${firstSentence(followUp)}”`,
    patterns: topic?.pattern ?? 'The moment itself may matter less than what happens right before it.',
    obstacles: topic?.obstacle ?? 'I don’t know yet. Your first three evening reports will tell us.',
    start: `Three small days to learn what fits: ${firstDays.join(', ')}. We’re heading towards “${firstSentence(progress)}”`,
  };
}

// ---- Weekly review ----

function weeklyReview({ name, week, days, nextFocus }: CoachInput<'weeklyReview'>): CoachOutput<'weeklyReview'> {
  const done = days.filter((d) => d.status === 'Done');
  const harder = days.filter((d) => d.status !== 'Done');
  const hello = name ? `${name}, you` : 'You';
  const principles = days.map((d) => d.principle.toLowerCase());
  const helped = days.find((d) => d.helped.trim());
  const hindered = harder.find((d) => d.hindered.trim());

  // The obstacle that came up most often, if any came up twice.
  const words = harder.map((d) => `${d.report} ${d.hindered}`);
  const counts = OBSTACLES.map((o) => ({ o, n: words.filter((w) => o.words.test(w)).length })).sort((a, b) => b.n - a.n);

  const quoteFrom = (d?: { report: string }) => (d && d.report.trim() && d.report.trim().length <= 160 ? [d.report.trim()] : []);

  return {
    explored: `${hello} spent ${week === 1 ? 'your first week' : 'this week'} with ${principles.slice(0, 2).join(', ')} and ${principles[principles.length - 1]}. You came back to report on ${days.length} days.`,
    helped: helped
      ? `You told me what helped with ${helped.principle.toLowerCase()}: “${helped.helped.trim()}”`
      : done.length
        ? `${done[done.length - 1].principle} seems to have found a place in your day.`
        : 'You kept telling me the truth, even on days that didn’t go to plan. That is what makes the next plan better.',
    hard: hindered
      ? `On ${hindered.principle.toLowerCase()}, you said this got in the way: “${hindered.hindered.trim()}”`
      : harder.length
        ? `${harder[0].principle} had less room. Nothing about that needs fixing at once.`
        : 'Nothing stood out as hard this week. Keep the actions small anyway.',
    pattern:
      counts[0].n >= 2
        ? counts[0].o.noticing
        : done.length >= 5
          ? 'Small actions seem to suit you. I would keep them small, even when you feel ready for more.'
          : 'I can’t see one clear pattern yet, and I would rather say so than guess.',
    focus: nextFocus,
    quotes: [...quoteFrom(done[0]), ...quoteFrom(harder[0])],
  };
}

export const fakeCoach: { [T in TaskName]: (input: CoachInput<T>) => CoachOutput<T> } = { adapt, followUp, profile, weeklyReview };
