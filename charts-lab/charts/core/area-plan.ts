interface AreaPeriod {
  month: number;
  actual: number | null;
}

interface AreaData {
  title: string;
  unit: string;
  year: number;
  /** Номер календарного месяца от 1 до 12. */
  currentMonth: number;
}

export interface PaceAreaData extends AreaData {
  periods: readonly AreaPeriod[];
  annualPlan: number;
}

export interface GapAreaData extends AreaData {
  periods: readonly (AreaPeriod & { plan: number | null })[];
}

interface AreaRow extends AreaPeriod {
  label: string;
  fullLabel: string;
}

export interface PaceAreaRow extends AreaRow {
  cumulative: number | null;
  gap: number | null;
}

export interface GapAreaRow extends AreaRow {
  plan: number | null;
  delta: number | null;
  /** Исполнение плана в процентах. При факте, равном плану, значение равно 100. */
  percent: number | null;
}

const calendar = [
  'Январь', 'Февраль', 'Март', 'Апрель', 'Май', 'Июнь',
  'Июль', 'Август', 'Сентябрь', 'Октябрь', 'Ноябрь', 'Декабрь',
].map((fullLabel, index) => ({
  month: index + 1,
  label: fullLabel.slice(0, 3).toLowerCase(),
  fullLabel,
}));

function finiteValue(value: number | null | undefined): number | null {
  return typeof value === 'number' && Number.isFinite(value) ? value : null;
}

export function buildPaceRows(data: PaceAreaData): PaceAreaRow[] {
  const periods = new Map(data.periods.map((period) => [period.month, period]));
  const annualPlan = finiteValue(data.annualPlan);
  let cumulative: number | null = 0;

  return calendar.map((entry) => {
    const { month } = entry;
    const actual = month <= data.currentMonth ? finiteValue(periods.get(month)?.actual) : null;
    // Для накопленного итога нужен факт за каждый месяц с начала года.
    cumulative = cumulative === null || actual === null ? null : finiteValue(cumulative + actual);
    const expected = annualPlan === null ? null : annualPlan * (month / calendar.length);
    const gap = cumulative === null || expected === null ? null : finiteValue(cumulative - expected);

    return { ...entry, actual, cumulative, gap };
  });
}

export function buildGapRows(data: GapAreaData): GapAreaRow[] {
  const periods = new Map(data.periods.map((period) => [period.month, period]));

  return calendar.map((entry) => {
    const { month } = entry;
    const period = periods.get(month);
    const actual = month <= data.currentMonth ? finiteValue(period?.actual) : null;
    const plan = finiteValue(period?.plan);
    const delta = actual === null || plan === null ? null : finiteValue(actual - plan);
    const percent = actual === null || plan === null || plan === 0 ? null : finiteValue((actual / plan) * 100);

    return { ...entry, actual, plan, delta, percent };
  });
}
