// Числа по редполитике ДС, раздел «Правописание и текст в интерфейсе».
// Разряды отбиваем пробелом только с пяти цифр («5000», «10 000»), дробь
// через запятую («8,9»), процент слитно («15%»), остальные единицы через
// неразрывный пробел («5000 ₽»). Сокращения «тыс.», «млн», «млрд».
// Для 'min2' нужен lib ES2023, у проекта ES2022, поэтому тип приводим.
const grouping = { useGrouping: 'min2' } as unknown as Intl.NumberFormatOptions;

const plain = new Intl.NumberFormat('ru-RU', {
  maximumFractionDigits: 2,
  ...grouping,
});
const signed = new Intl.NumberFormat('ru-RU', {
  maximumFractionDigits: 2,
  signDisplay: 'exceptZero',
  ...grouping,
});
const compact = new Intl.NumberFormat('ru-RU', {
  notation: 'compact',
  maximumFractionDigits: 1,
});

/** «5000», «14 000», «8,9», «-12 500». */
export function formatNumber(value: number) {
  return plain.format(value);
}

/** Со знаком: «+420», «-5», «0». */
export function formatSigned(value: number) {
  return signed.format(value);
}

/**
 * Подпись деления на оси. До миллиона целиком с разрядами («14 000»),
 * с миллиона сокращённо («1,2 млн», «3 млрд»), чтобы ось оставалась узкой.
 * Не число (категория на оси) возвращаем как есть.
 */
export function formatAxisTick(value: unknown): string {
  if (typeof value !== 'number' || !Number.isFinite(value)) {
    return value == null ? '' : String(value);
  }
  return Math.abs(value) >= 1_000_000
    ? compact.format(value)
    : plain.format(value);
}

/** Число с единицей: процент слитно («15%»), остальное через неразрывный пробел («58 млн ₽»). */
export function withUnitText(text: string, unit?: string) {
  if (!unit) return text;
  return unit.startsWith('%') ? text + unit : text + ' ' + unit;
}

// Месяцы по редполитике: сокращения без точки «янв, фев», полностью с большой буквы в заголовке
const monthShort = ['янв', 'фев', 'мар', 'апр', 'май', 'июн', 'июл', 'авг', 'сен', 'окт', 'ноя', 'дек'];
const monthFull = ['Январь', 'Февраль', 'Март', 'Апрель', 'Май', 'Июнь', 'Июль', 'Август', 'Сентябрь', 'Октябрь', 'Ноябрь', 'Декабрь'];
/** Подпись месяца на оси по номеру 1–12. */
export function shortMonthLabel(month: number) {
  return monthShort[month - 1] ?? '';
}
/** Номер месяца 0-11 по подписи «янв» или «след. янв», иначе -1 */
export function monthIndex(label: unknown) {
  const word = String(label ?? '').trim().toLowerCase().split(/\s+/).pop() ?? '';
  return monthShort.indexOf(word.replace(/\.$/, ''));
}
/** Заголовок подсказки: месяц полностью с большой буквы («ноя» в «Ноябрь»), остальное как есть */
export function periodTitle(label: unknown) {
  const month = monthIndex(label);
  return month >= 0 ? monthFull[month] : String(label ?? '');
}

/** Разворачивает только отдельное сокращение месяца, сохраняя пользовательский текст. */
export function exactPeriodTitle(label: string) {
  const month = monthShort.indexOf(label);
  return month >= 0 ? monthFull[month] : label;
}
