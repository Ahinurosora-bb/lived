import { z } from 'zod';

export type Status = 'Done' | 'Partly' | 'Skipped';

export const actionSchema = z.object({
  what: z.string().min(1),
  when: z.string().min(1),
  how: z.string().min(1),
});
export type PlannedAction = z.infer<typeof actionSchema>;

// The Coach's Note. `nextAction` is null when tomorrow's plan stays as it is.
// `lastingTip` is set after Day 3 (the calibration) and shown on Days 4 to 14.
export const adaptSchema = z.object({
  noticing: z.string().min(1),
  change: z.string().min(1),
  nextAction: actionSchema.nullable(),
  lastingTip: z.string().min(1).nullable(),
});

// One extra interview question that picks up on an answer.
export const followUpSchema = z.object({ question: z.string().min(1), context: z.string().min(1) });

// The Reader Profile. `patterns` are always shown as guesses.
export const profileSchema = z.object({
  whyNow: z.string().min(1),
  situations: z.string().min(1),
  patterns: z.string().min(1),
  obstacles: z.string().min(1),
  start: z.string().min(1),
});
export type Profile = z.infer<typeof profileSchema>;

// The weekly mentor letter. `quotes` must be the reader's exact words.
export const weeklyReviewSchema = z.object({
  explored: z.string().min(1),
  helped: z.string().min(1),
  hard: z.string().min(1),
  pattern: z.string().min(1),
  focus: z.string().min(1),
  quotes: z.array(z.string()).max(2),
});
export type WeeklyReview = z.infer<typeof weeklyReviewSchema>;

export type CoachTasks = {
  weeklyReview: {
    input: {
      name: string;
      week: number;
      days: { principle: string; status: Status; report: string; helped: string; hindered: string }[];
      nextFocus: string;
    };
    output: WeeklyReview;
  };
  followUp: {
    input: { bookTitle: string; answer: string };
    output: z.infer<typeof followUpSchema>;
  };
  profile: {
    input: { bookTitle: string; whyNow: string; moment: string; followUp: string; progress: string; firstDays: string[] };
    output: Profile;
  };
  adapt: {
    input: {
      day: number;
      status: Status;
      words: string;
      recent: { status: Status; words: string }[]; // the last few reports, never the whole journal
      principle: string;
      // Missing on day 14, when there is no tomorrow to adjust.
      tomorrow?: { objective: string; action: PlannedAction; easier: { what: string; when: string } };
    };
    output: z.infer<typeof adaptSchema>;
  };
};

export type TaskName = keyof CoachTasks;
export type CoachInput<T extends TaskName> = CoachTasks[T]['input'];
export type CoachOutput<T extends TaskName> = CoachTasks[T]['output'];

export const outputSchemas: { [T in TaskName]: z.ZodType<CoachOutput<T>> } = {
  adapt: adaptSchema,
  followUp: followUpSchema,
  profile: profileSchema,
  weeklyReview: weeklyReviewSchema,
};
