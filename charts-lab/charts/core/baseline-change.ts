export interface BaselineMonth {
  month: number;
  value: number | null;
}

function isMonth(month: number | undefined): month is number {
  return month !== undefined && Number.isInteger(month) && month >= 1 && month <= 12;
}

export function buildBaselineChangeRows(months: readonly BaselineMonth[], currentMonth?: number): BaselineMonth[] {
  const values = new Map<number, number | null>();
  for (const { month, value } of months) {
    if (isMonth(month)) values.set(month, Number.isFinite(value) ? value : null);
  }

  const end = isMonth(currentMonth) ? currentMonth : Math.max(0, ...values.keys());
  return Array.from({ length: end }, (_, index) => {
    const month = index + 1;
    return { month, value: values.get(month) ?? null };
  });
}

export function compareToJanuary(value: number | null, january: number | null) {
  if (value === null || january === null) return { delta: null, percent: null };
  const delta = value - january;
  if (!Number.isFinite(delta)) return { delta: null, percent: null };
  const percent = january === 0 ? null : (delta / Math.abs(january)) * 100;
  return { delta, percent: percent !== null && Number.isFinite(percent) ? percent : null };
}
