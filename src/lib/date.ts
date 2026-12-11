// Dates are stored as local "YYYY-MM-DD" strings, so a day ends at the reader's midnight.

// Testing only: lets the app pretend it is a later day.
let offsetDays = 0;
export const setDayOffset = (days: number) => {
  offsetDays = days;
};

export function now() {
  const d = new Date();
  d.setDate(d.getDate() + offsetDays);
  return d;
}

export function toKey(d: Date) {
  return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`;
}

// Noon avoids surprises when the clocks change.
export const fromKey = (key: string) => new Date(`${key}T12:00:00`);

export const today = () => toKey(now());

export function addDays(key: string, days: number) {
  const d = fromKey(key);
  d.setDate(d.getDate() + days);
  return toKey(d);
}

const WEEKDAYS = ['Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'];
const MONTHS = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];

export const weekday = (key: string) => WEEKDAYS[fromKey(key).getDay()];
export const shortDate = (key: string) => `${fromKey(key).getDate()} ${MONTHS[fromKey(key).getMonth()]}`;

export function clock(iso: string) {
  const d = new Date(iso);
  const h = d.getHours();
  return `${h % 12 || 12}:${String(d.getMinutes()).padStart(2, '0')} ${h < 12 ? 'am' : 'pm'}`;
}
