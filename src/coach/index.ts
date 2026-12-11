import { fakeCoach } from './fakeCoach';
import { outputSchemas, type CoachInput, type CoachOutput, type TaskName } from './types';

// The only door to the coach. Screens never know which coach is behind it.
export const coach = {
  async generate<T extends TaskName>(task: T, input: CoachInput<T>): Promise<CoachOutput<T>> {
    return outputSchemas[task].parse(fakeCoach[task](input));
  },
};
