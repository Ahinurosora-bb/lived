import type { DayRecord } from '@/state/store';

// Lumi is never sad, angry or judgemental. Every mood comes with a kind line.
export type Mood = 'Waiting' | 'Curious' | 'Happy' | 'Thoughtful' | 'Gently concerned' | 'Celebrating';

const MILESTONES = [3, 7, 14];

export function getMood(input: { day: number; record: DayRecord; reportDue: boolean; missedYesterday: boolean }): { mood: Mood; line: string } {
  const { day, record, reportDue, missedYesterday } = input;

  if (record.status) {
    if (MILESTONES.includes(day)) {
      return {
        mood: 'Celebrating',
        line: day === 14 ? 'Fourteen days. You didn’t just read it, you lived it.' : `Day ${day}, done. That is a real milestone.`,
      };
    }
    return {
      mood: 'Happy',
      line: record.status === 'Skipped' ? 'Thank you for telling me. Tomorrow is a fresh page.' : 'Nicely done. One small action, really lived.',
    };
  }
  if (reportDue) return { mood: 'Gently concerned', line: 'No rush. A few honest words help me fit tomorrow to your real day.' };
  if (record.date) return { mood: 'Thoughtful', line: 'Your one action is set. I’ll be here this evening.' };
  if (record.reflection?.trim()) return { mood: 'Curious', line: 'You’ve started writing. Shall we carry on?' };
  if (missedYesterday) return { mood: 'Waiting', line: 'Good to see you. Let’s keep today small and simply begin again.' };
  return { mood: 'Waiting', line: 'Your page is ready whenever you are.' };
}
