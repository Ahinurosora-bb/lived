import { z } from 'zod';

export type Status = 'Done' | 'Partly' | 'Skipped';

export const actionSchema = z.object({
  what: z.string().min(1),
  when: z.string().min(1),
  how: z.string().min(1),
});
export type PlannedAction = z.infer<typeof actionSchema>;

// The Coach's Note. `nextAction` is null when tomorrow's plan stays as it is.
export const adaptSchema = z.object({
  noticing: z.string().min(1),
  change: z.string().min(1),
  nextAction: actionSchema.nullable(),
});

export type CoachTasks = {
  adapt: {
    input: {
      status: Status;
      words: string;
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
};
