export interface CalendarMonth {
  month: number;
  value: number | null;
}

const monthCount = 12;

function isMonth(month: number | undefined): month is number {
  return month !== undefined && Number.isInteger(month) && month >= 1 && month <= monthCount;
}

export function buildCalendarWindow(months: readonly CalendarMonth[], currentMonth?: number) {
  const values = new Map<number, number | null>();
  for (const { month, value } of months) {
    if (isMonth(month)) values.set(month, Number.isFinite(value) ? value : null);
  }

  const end = isMonth(currentMonth) ? currentMonth : Math.max(0, ...values.keys());
  const rows = Array.from({ length: monthCount }, (_, index) => {
    const month = index + 1;
    return { month, value: month <= end ? values.get(month) ?? null : null };
  });
  return { rows, currentIndex: end - 1 };
}

export function calendarDelta(value: number | null, reference: number | null) {
  if (value === null || reference === null) return null;
  const delta = value - reference;
  return Number.isFinite(delta) ? delta : null;
}
