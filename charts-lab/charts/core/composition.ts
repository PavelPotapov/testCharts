export interface CategoryInput {
  id?: string;
  name: string;
  value: number;
}

type Category<T extends CategoryInput> = T & { key: string };
export type CategoryOrder = 'desc' | 'given';

const shareFormats = [0, 1].map((digits) => new Intl.NumberFormat('ru-RU', {
  minimumFractionDigits: digits,
  maximumFractionDigits: digits,
}));

/** Малая положительная категория может получить ноль при округлении долей до 100%. */
export function formatShare(share: number, digits: 0 | 1 = 0, positive = false) {
  if (positive && share === 0) return digits ? '<0,1%' : '<1%';
  return shareFormats[digits].format(share) + '%';
}

const keyPrefix = '@chart-lab/category/';
export const otherCategoryKey = 'other';

function categoryKey({ id, name }: CategoryInput) {
  if (id !== undefined) return keyPrefix + 'id/' + id;
  if (name === otherCategoryKey || name.startsWith(keyPrefix)) return keyPrefix + 'name/' + name;
  return name;
}

/** Повторные id или имена без id описывают одну категорию. Подпись и оформление берём из первой положительной строки. */
export function normalizeCategories<T extends CategoryInput>(data: readonly T[]): Category<T>[] {
  const categories = new Map<string, Category<T>>();
  for (const row of data) {
    if (!(row.value > 0 && Number.isFinite(row.value))) continue;
    const key = categoryKey(row);
    const existing = categories.get(key);
    if (existing) existing.value += row.value;
    else categories.set(key, { ...row, key });
  }
  return [...categories.values()];
}

interface CompositionOptions {
  maxParts: number;
  order?: CategoryOrder;
  keep?: readonly string[];
  otherLabel?: string;
  groupLegacyOther?: boolean;
}

export function groupCategories<T extends CategoryInput>(
  categories: readonly Category<T>[],
  { maxParts, order, keep, otherLabel = 'Прочее', groupLegacyOther }: CompositionOptions
) {
  let kept: Category<T>[];
  if (keep) {
    const byKey = new Map(categories.map((row) => [row.key, row]));
    const legacyOther = byKey.get(keyPrefix + 'name/' + otherCategoryKey);
    const requested = keep.map((key) => key === otherCategoryKey ? legacyOther : byKey.get(key));
    kept = [...new Set(requested.filter((row) => row !== undefined))];
  } else {
    const named = groupLegacyOther
      ? categories.filter((row) => row.id !== undefined || row.name !== otherLabel)
      : categories;
    const ranked = [...named].sort((a, b) => b.value - a.value);
    const hasOther = named.length < categories.length || named.length > maxParts;
    const top = maxParts > 0 && hasOther ? ranked.slice(0, Math.max(1, maxParts - 1)) : ranked;
    const topRows = new Set(top);
    kept = order === 'given' ? named.filter((row) => topRows.has(row)) : top;
  }

  const keptKeys = new Set(kept.map((row) => row.key));
  const rest = categories.filter((row) => !keptKeys.has(row.key));
  return {
    kept,
    other: rest.length
      ? {
          key: otherCategoryKey,
          name: otherLabel,
          value: rest.reduce((total, row) => total + row.value, 0),
          members: rest.map((row) => row.name),
        }
      : undefined,
  };
}

/** Индекс нужен отрисовщику. Отсутствующий ключ не указывает на другую категорию. */
export function findCategoryIndex(rows: readonly { key: string }[], key: string | null) {
  if (key === null) return null;
  const index = rows.findIndex((row) => row.key === key);
  return index === -1 ? null : index;
}

/** Проценты методом наибольшего остатка, с сохранением порядка при равных остатках. */
export function roundShares(values: number[], digits: 0 | 1 = 0) {
  let weights = values.map((value) => (Number.isFinite(value) && value > 0 ? value : 0));
  let total = weights.reduce((sum, value) => sum + value, 0);
  if (!total) return weights;

  // При очень больших величинах сумма может переполниться, хотя доли определены.
  if (!Number.isFinite(total)) {
    const largest = weights.reduce((max, value) => Math.max(max, value), 0);
    weights = weights.map((value) => value / largest);
    total = weights.reduce((sum, value) => sum + value, 0);
  }

  const scale = 10 ** digits;
  const units = 100 * scale;
  const exact = weights.map((value) => (value / total) * units);
  const rounded = exact.map(Math.floor);
  const remainder = units - rounded.reduce((sum, value) => sum + value, 0);
  const byRemainder = exact
    .map((value, i) => ({ i, rest: value - rounded[i] }))
    .sort((a, b) => b.rest - a.rest);
  for (const { i } of byRemainder.slice(0, remainder)) rounded[i]++;
  return rounded.map((value) => value / scale);
}
