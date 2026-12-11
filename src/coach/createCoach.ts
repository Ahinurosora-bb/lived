import { fakeCoach } from './fakeCoach.ts';
import { outputSchemas, type CoachInput, type CoachOutput, type TaskName } from './types.ts';

const TIMEOUT = 15_000;

export function createCoach(url?: string) {
  const online = !!url && url.startsWith('https://');

  async function askServer(task: TaskName, input: unknown): Promise<unknown> {
    const controller = new AbortController();
    const timer = setTimeout(() => controller.abort(), TIMEOUT);
    try {
      const response = await fetch(url!, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ task, input }),
        signal: controller.signal,
      });
      if (!response.ok) throw new Error(`Coach server answered ${response.status}`);
      return await response.json();
    } finally {
      clearTimeout(timer);
    }
  }

  return {
    isOnline: online,

    async generate<T extends TaskName>(task: T, input: CoachInput<T>): Promise<CoachOutput<T>> {
      const schema = outputSchemas[task];
      if (online) {
        try {
          return schema.parse(await askServer(task, input));
        } catch (error) {
          // Offline, too slow, or an answer in the wrong shape: the plan's own content takes over.
          console.warn('Coach unavailable', error);
          const backup = schema.parse(fakeCoach[task](input));
          return task === 'adapt' ? { ...backup, noticing: 'Your report is saved. Your coach will catch up tomorrow.' } : backup;
        }
      }
      return schema.parse(fakeCoach[task](input));
    },
  };
}
