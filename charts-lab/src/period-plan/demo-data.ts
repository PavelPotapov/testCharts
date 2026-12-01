import type { PeriodPlanData } from './PeriodPlanCard';
import { monthly, months } from '../data/monthly';
export const demoSales: PeriodPlanData = {
  title: 'Продажи',
  rows: monthly.map(({ month, actual }) => ({ month, actual: month === 'дек' ? null : actual })),
  current: 'ноя',
  plan: 70,
  unit: 'млн ₽',
  year: 2026,
  better: 'up',
};

const processed = [110, 136, 97, 128, 140, 112, 0, 124, null, 108, null, null];
export const demoSupport: PeriodPlanData = {
  title: 'Обработано обращений',
  rows: months.map((period, i) => ({ period, processed: processed[i] })),
  categoryKey: 'period',
  valueKey: 'processed',
  current: 'окт',
  plan: 120,
  unit: 'шт.',
  year: 2027,
  better: 'up',
};
