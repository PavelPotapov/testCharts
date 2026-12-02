import type { PeriodPlanData } from '@chart-lab/charts/period-plan';
import { monthly, months } from '../data/monthly';

const monthId = (year: number, index: number) => `${year}-${String(index + 1).padStart(2, '0')}`;

export const demoSales: PeriodPlanData = {
  title: 'Продажи',
  year: 2026,
  unit: 'млн ₽',
  targetPerPeriod: 70,
  currentPeriodId: '2026-11',
  periods: monthly.map(({ month, actual }, index) => ({
    id: monthId(2026, index),
    label: month,
    actual: month === 'дек' ? null : actual,
  })),
  better: 'up',
};

const processed = [110, 136, 97, 128, 140, 112, 0, 124, null, 108, null, null];
const demoSupport: PeriodPlanData = {
  title: 'Обработано обращений',
  year: 2027,
  unit: 'шт.',
  targetPerPeriod: 120,
  currentPeriodId: '2027-10',
  periods: months.map((label, index) => ({ id: monthId(2027, index), label, actual: processed[index] })),
  better: 'up',
};

export const periodPlanData = { sales: demoSales, support: demoSupport };
export const periodPlanScenarios = [
  ['sales', 'Продажи'],
  ['support', 'Обращения поддержки'],
] as const satisfies readonly (readonly [keyof typeof periodPlanData, string])[];
