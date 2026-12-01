// Логика столбцов без React: выбор по категории, прошлый период, верх подсказки.
// Вынесена отдельно, чтобы её можно было проверить тестами без отрисовки.

type Row = Record<string, unknown>;

/** Номер строки с этой категорией. Нет категории или строки с ней, тогда undefined */
export function rowOfCategory(
  data: readonly Row[],
  categoryKey: string,
  category: string | null | undefined
): number | undefined {
  if (category == null) return undefined;
  const index = data.findIndex((row) => String(row[categoryKey] ?? '') === category);
  return index >= 0 ? index : undefined;
}

/** Категория строки по её номеру, чтобы выбор держался за категорию, а не за позицию */
export function categoryAt(
  data: readonly Row[],
  categoryKey: string,
  index: number
): string | undefined {
  const row = data[index];
  return row == null ? undefined : String(row[categoryKey] ?? '');
}

/**
 * Прошлый период для строки: та, что стоит перед ней в исходном порядке данных,
 * а не в отсортированном. У первого периода прошлого нет, тогда undefined
 */
export function previousInOrder<T extends Row>(
  source: readonly T[],
  row: T | undefined,
  categoryKey: string
): T | undefined {
  if (row == null) return undefined;
  const index = source.findIndex((r) => String(r[categoryKey] ?? '') === String(row[categoryKey] ?? ''));
  return index > 0 ? source[index - 1] : undefined;
}

/**
 * Верх категории для подсказки над столбцом, в единицах оси значений.
 * Обычные столбцы: наибольшее значение. Стопка: сумма положительных.
 * Стопка в долях (режим 100%): ось от 0 до 1, верх всегда 1
 */
export function tooltipPeak(values: readonly number[], stack: boolean | 'share' = false): number {
  const shown = values.filter((v) => Number.isFinite(v));
  if (stack === 'share') return shown.some((v) => v > 0) ? 1 : 0;
  if (stack) return shown.filter((v) => v > 0).reduce((a, b) => a + b, 0);
  return Math.max(0, ...shown);
}

/** Точка подсказки по вертикали в границах области графика */
export function clampToPlot(top: number, plot?: { y: number; height: number }): number {
  if (!plot) return top;
  return Math.min(Math.max(top, plot.y), plot.y + plot.height);
}
