import { monthIndex, shortMonthLabel } from '../format.js';

import type { Row } from '../shared.js';

export function rowOfCategory(
  data: readonly Row[],
  categoryKey: string,
  category: Row[string] | undefined
): number | undefined {
  if (category == null) return undefined;
  const index = data.findIndex((row) => row[categoryKey] === category);
  return index >= 0 ? index : undefined;
}

export function categoryAt(
  data: readonly Row[],
  categoryKey: string,
  index: number
): string | number | undefined {
  return data[index]?.[categoryKey] ?? undefined;
}

function calendarMonth(label: unknown): number {
  const text = String(label ?? '').trim().toLowerCase().replace(/\.$/, '');
  const index = monthIndex(text);
  return index >= 0 && shortMonthLabel(index + 1) === text ? index : -1;
}

/** Короткие подписи одного года позволяют найти прошлый месяц при любом порядке строк. */
export function previousMonth<T extends Row>(
  source: readonly T[],
  row: T | undefined,
  categoryKey: string
): T | undefined {
  if (!row) return undefined;
  const label = row[categoryKey];
  const index = rowOfCategory(source, categoryKey, label);
  if (index == null) return undefined;
  const month = calendarMonth(label);
  if (month === 0) return undefined;
  if (month > 0) return source.find((item) => calendarMonth(item[categoryKey]) === month - 1);
  // Для произвольных подписей периодов используется исходный порядок.
  return source[index - 1];
}

export function percentChange(value: unknown, previous: unknown): number | undefined {
  if (typeof value !== 'number' || !Number.isFinite(value)) return undefined;
  if (typeof previous !== 'number' || !Number.isFinite(previous) || previous === 0) return undefined;
  return ((value - previous) / Math.abs(previous)) * 100;
}

/** Верх категории в единицах оси, включая нормированную до 1 стопку. */
export function tooltipPeak(values: readonly number[], stack: boolean | 'share' = false): number {
  const shown = values.filter((value) => Number.isFinite(value));
  if (stack === 'share') {
    // Recharts expand нормирует по сумме со знаком. При сумме 0 остаются исходные сегменты.
    let sum = 0;
    let peak = 0;
    for (const value of shown) {
      sum += value;
      peak = Math.max(peak, sum);
    }
    return sum === 0 ? Math.min(1, peak) : 1;
  }
  if (stack) return shown.filter((value) => value > 0).reduce((sum, value) => sum + value, 0);
  return Math.max(0, ...shown);
}

export function clampToPlot(top: number, plot?: { y: number; height: number }): number {
  if (!plot) return top;
  return Math.min(Math.max(top, plot.y), plot.y + plot.height);
}
