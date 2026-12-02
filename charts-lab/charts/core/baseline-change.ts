import { buildCalendarWindow, calendarDelta, type CalendarMonth } from './calendar-window.js';

export type BaselineMonth = CalendarMonth;

export function buildBaselineChangeRows(months: readonly BaselineMonth[], currentMonth?: number): BaselineMonth[] {
  const { rows, currentIndex } = buildCalendarWindow(months, currentMonth);
  return rows.slice(0, currentIndex + 1);
}

export function compareToJanuary(value: number | null, january: number | null) {
  const delta = calendarDelta(value, january);
  if (delta === null || january === null) return { delta: null, percent: null };
  const percent = january === 0 ? null : (delta / Math.abs(january)) * 100;
  return { delta, percent: percent !== null && Number.isFinite(percent) ? percent : null };
}
