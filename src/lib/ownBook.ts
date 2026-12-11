import type { Book, Day } from '@/content';

// Turns a reader's own notes into a 14-day programme.
// It only uses the notes themselves. It never claims to know the book.

export const MIN_IDEAS = 3;
export const MAX_IDEAS = 14;

// One idea per line. Bullets and numbering are removed, the words are kept.
export function readNotes(notes: string): string[] {
  const ideas = notes
    .split(/\n+/)
    .map((line) => line.replace(/^\s*(?:[-*•–>]+|\d+[.)])\s*/, '').trim())
    .filter((line) => line.length >= 8);
  return [...new Set(ideas)].slice(0, MAX_IDEAS);
}

export const shortName = (idea: string) => {
  const words = idea.split(/\s+/);
  return words.length > 6
    ? `${words
        .slice(0, 6)
        .join(' ')
        .replace(/[,.;:]$/, '')}…`
    : idea.replace(/[.;:]$/, '');
};

type Step = { stage: string; title: string; about: string; question: string; what: string; when: string; notice: string; easier: string; objective: string };

const STEPS: Step[] = [
  {
    stage: 'Recognise',
    title: 'Find it in your day',
    about: 'Before changing anything, look for where this idea already touches your life.',
    question: 'Where does this idea already show up in your day?',
    what: 'Spot one moment today where this idea applies.',
    when: 'Any time before dinner',
    notice: 'What was happening around you?',
    easier: 'Think of one moment from yesterday where it applied.',
    objective: 'Notice where the idea applies',
  },
  {
    stage: 'Recognise',
    title: 'Notice the opposite',
    about: 'It often helps to see the moments where you do the opposite, without judging them.',
    question: 'When do you tend to do the opposite?',
    what: 'Write down one moment today when you did the opposite.',
    when: 'Right after it happens',
    notice: 'What came just before it?',
    easier: 'Recall one such moment, without writing it down.',
    objective: 'Notice the situations that pull the other way',
  },
  {
    stage: 'Understand',
    title: 'Say it your way',
    about: 'An idea is easier to use once it sounds like you.',
    question: 'How would you explain this to a friend in one sentence?',
    what: 'Tell someone this idea in your own words, or say it aloud.',
    when: 'During a conversation or a walk',
    notice: 'Which part was hard to explain?',
    easier: 'Whisper your one sentence to yourself once.',
    objective: 'Put the idea in your own words',
  },
  {
    stage: 'Reflect',
    title: 'Why it matters to you',
    about: 'You kept this note for a reason. That reason is what will keep you going.',
    question: 'Why did you write this one down?',
    what: 'Put your reason somewhere you will see it tonight.',
    when: 'After you finish writing',
    notice: 'Did you look at it again?',
    easier: 'Read your reason once more before bed.',
    objective: 'Connect the idea to something you care about',
  },
  {
    stage: 'Practise',
    title: 'Try it once',
    about: 'One small try teaches more than another page of notes.',
    question: 'What is the smallest version of this you could try today?',
    what: 'Try the smallest version once.',
    when: 'After your next meal',
    notice: 'Was it easier or harder than you expected?',
    easier: 'Do only the first minute of it.',
    objective: 'Use the idea once in real life',
  },
  {
    stage: 'Practise',
    title: 'Give it a place',
    about: 'A clear time and place saves you from deciding again.',
    question: 'When and where could this fit tomorrow as well?',
    what: 'Do it at the time and place you chose.',
    when: 'At the moment you just chose',
    notice: 'Did the place remind you?',
    easier: 'Stand in that place and picture doing it.',
    objective: 'Give the idea a time and a place',
  },
  {
    stage: 'Practise',
    title: 'Make it easier',
    about: 'When something is easy to start, it needs less willpower.',
    question: 'What makes this awkward to start?',
    what: 'Remove one small obstacle, then do it.',
    when: 'Before you would normally begin',
    notice: 'What changed when the obstacle was gone?',
    easier: 'Remove the obstacle and stop there.',
    objective: 'Lower the effort it takes to begin',
  },
  {
    stage: 'Practise',
    title: 'Try it on a busy day',
    about: 'An idea that only works on quiet days is hard to keep.',
    question: 'What would a two-minute version look like?',
    what: 'Do the two-minute version.',
    when: 'In the busiest part of your day',
    notice: 'Did two minutes feel like enough?',
    easier: 'Do thirty seconds of it.',
    objective: 'Use the idea when time is short',
  },
  {
    stage: 'Practise',
    title: 'Use it with someone',
    about: 'Ideas look different when another person is there.',
    question: 'Who does this idea affect besides you?',
    what: 'Use the idea once in a conversation or shared moment.',
    when: 'The next time you are with someone',
    notice: 'How did they respond?',
    easier: 'Picture how it would go with that person.',
    objective: 'Use the idea around other people',
  },
  {
    stage: 'Practise',
    title: 'Plan for the hard part',
    about: 'If you know what usually gets in the way, you can decide now what to do then.',
    question: 'What usually gets in the way? What will you do when it does?',
    what: 'Follow your plan once when the obstacle appears.',
    when: 'When the obstacle shows up',
    notice: 'Did deciding early help?',
    easier: 'Read your plan once in the morning.',
    objective: 'Prepare for a likely obstacle',
  },
  {
    stage: 'Internalise',
    title: 'See what changed',
    about: 'Small changes are easy to miss while you are inside them.',
    question: 'What is slightly different from ten days ago?',
    what: 'Repeat the action from these days that felt most natural.',
    when: 'Whenever it fits today',
    notice: 'Did it need less thought?',
    easier: 'Name that action to yourself.',
    objective: 'Notice what has begun to change',
  },
  {
    stage: 'Internalise',
    title: 'Make it yours',
    about: 'You are allowed to change the idea so it fits your life.',
    question: 'What would you change about this idea so it suits you?',
    what: 'Try your own version once.',
    when: 'At your usual time',
    notice: 'What did your version keep from the original?',
    easier: 'Write your version in five words.',
    objective: 'Adapt the idea to your own life',
  },
  {
    stage: 'Internalise',
    title: 'Let go of something',
    about: 'You don’t have to keep everything. Choosing less makes the rest stronger.',
    question: 'Which of your notes can you let go of for now?',
    what: 'Do only the one action you most want to keep.',
    when: 'At your usual time',
    notice: 'How did it feel to do less?',
    easier: 'Choose the one you would keep.',
    objective: 'Choose what deserves to stay',
  },
  {
    stage: 'Internalise',
    title: 'What you are keeping',
    about: 'This is your own page. It becomes the last page of your programme.',
    question: 'What are you keeping from this book, and how will you live it?',
    what: 'Read your page aloud once.',
    when: 'Before bed',
    notice: 'Which line felt most true?',
    easier: 'Read one line of it.',
    objective: 'Write down what you are keeping',
  },
];

export function buildOwnBook(id: string, title: string, author: string, ideas: string[]): Book {
  const days: Day[] = STEPS.map((step, i) => {
    const n = i % ideas.length;
    const idea = ideas[n];
    return {
      day: i + 1,
      stage: step.stage,
      principleId: `MY-P${String(n + 1).padStart(2, '0')}`,
      principle: shortName(idea),
      title: step.title,
      teaser: step.about,
      explanation: [`Your note says: “${idea}”`, step.about],
      example: 'You know best where this fits. Today’s question helps you find your own example.',
      why: 'You chose this idea yourself, so it already matters to you.',
      takeaway: idea,
      question: step.question,
      context: 'One honest sentence is enough.',
      optional: ['What might make this difficult?', 'What would make it feel worth it?'],
      objective: step.objective,
      action: { what: step.what, when: step.when, how: `Keep this in mind: “${shortName(idea)}”`, why: step.about, notice: step.notice, minutes: 2 },
      easier: { what: step.easier, when: step.when },
      source: 'your own notes',
      type: 'LIVED exercise',
    };
  });

  return {
    id,
    title,
    shortTitle: title,
    author: author || 'Author not given',
    description: 'Made from your own notes. Partial coverage of the book.',
    outcome: 'What I’m keeping',
    sos: {
      button: 'A quick pause',
      title: 'A quick pause.',
      intro: 'Three questions, then one small step.',
      asksForItem: false,
      questions: [
        { text: 'Are you rushing this?', source: 'LIVED exercise', pauseIf: 'yes' },
        { text: 'Would you choose this again tomorrow?', source: 'LIVED exercise', pauseIf: 'no' },
        { text: 'Does it fit what you wrote in your notes?', source: 'LIVED exercise', pauseIf: 'no' },
      ],
      pause: { title: 'Wait ten minutes.', body: 'Take a slow breath and read one of your notes. Then choose again.', source: 'LIVED exercise' },
      proceed: { title: 'Go ahead, calmly.', body: 'It fits what you said matters. Take the first small step.', source: 'LIVED exercise' },
      remindTomorrow: false,
    },
    days,
  };
}
