import {
  addDays,
  eachDayOfInterval,
  endOfMonth,
  format,
  isSameDay as dfIsSameDay,
  parseISO,
  startOfDay,
  startOfMonth,
  startOfWeek,
} from "date-fns";

export function checkIfFastingDay(date: Date): boolean {
  const d = format(date, "EEEE");
  return d === "Monday" || d === "Thursday";
}

export function isSameDay(date1: Date, date2: Date): boolean {
  return dfIsSameDay(date1, date2);
}

export function formatDate(date: Date): string {
  return format(date, "PPP");
}

/** Short labels Sun–Sat (week starts Sunday). */
export function getWeekDays(): string[] {
  const start = startOfWeek(new Date(), { weekStartsOn: 0 });
  return eachDayOfInterval({ start, end: addDays(start, 6) }).map((d) =>
    format(d, "EEE"),
  );
}

export function getUpcomingFastingDays(count = 8): Date[] {
  const out: Date[] = [];
  let cursor = startOfDay(new Date());
  const maxScan = count * 14 + 14;
  for (let i = 0; i < maxScan && out.length < count; i++) {
    if (checkIfFastingDay(cursor)) out.push(cursor);
    cursor = addDays(cursor, 1);
  }
  return out;
}

/** Previous Monday or Thursday strictly before `date` (calendar days). */
export function getPreviousFastingDay(date: Date): Date {
  let d = startOfDay(addDays(date, -1));
  for (let i = 0; i < 14; i++) {
    if (checkIfFastingDay(d)) return d;
    d = addDays(d, -1);
  }
  return addDays(startOfDay(date), -7);
}

const DATE_KEY = "yyyy-MM-dd";

export function toDateKey(date: Date): string {
  return format(date, DATE_KEY);
}

export function parseDateKey(key: string): Date {
  return parseISO(key);
}

/**
 * Longest chain of completed Mon/Thu slots ending at the latest completed day.
 */
export function computeFastingStreak(
  completedDays: string[],
): number {
  if (completedDays.length === 0) return 0;
  const set = new Set(completedDays);
  const sorted = [...completedDays].sort();
  const latestKey = sorted[sorted.length - 1];
  let current = startOfDay(parseISO(latestKey));
  if (!set.has(format(current, DATE_KEY))) return 0;

  let streak = 0;
  while (set.has(format(current, DATE_KEY))) {
    streak += 1;
    if (streak > 365) break;
    current = getPreviousFastingDay(current);
  }
  return streak;
}

export function getMonthGrid(reference: Date): Date[] {
  const start = startOfMonth(reference);
  const end = endOfMonth(reference);
  const gridStart = startOfWeek(start, { weekStartsOn: 0 });
  const gridEnd = startOfWeek(addDays(end, 7), { weekStartsOn: 0 });
  return eachDayOfInterval({ start: gridStart, end: addDays(gridEnd, -1) });
}
