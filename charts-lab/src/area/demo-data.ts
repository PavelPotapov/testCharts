import type { GapAreaData, PaceAreaData } from './AreaPlanCard';

const financial = { year: 2026, currentMonth: 11, unit: 'млн ₽' };
const support = { year: 2027, currentMonth: 10, unit: 'шт.' };

const toPeriods = (values: readonly (number | null)[]) =>
  values.map((actual, index) => ({ month: index + 1, actual }));

const pace = { ...financial, title: 'Эффект к плану', annualPlan: 700 };
const gap = { ...financial, title: 'Продажи' };
const salesActual = [52, 58, 57, 63, 61, 70, 66, 64, 74, 79, 84, null];
const salesPlan = [55, 55, 60, 60, 65, 65, 65, 70, 70, 75, 75, 80];
const salesPeriods = toPeriods(salesActual).map((period, index) => ({ ...period, plan: salesPlan[index] }));

const supportActual = [110, 136, 97, 128, 140, 112, 0, 124, 105, 108, null, null];
const supportPlan = [100, 110, 100, 110, 110, 110, 110, 0, 110, 120, 110, 110];
// В сводном отчёте итог сентября известен, в помесячной выгрузке пропущен.
const supportGapPeriods = toPeriods(supportActual).map((period, index) => ({
  ...period,
  actual: period.month === 9 ? null : period.actual,
  plan: supportPlan[index],
}));

export const areaDemoData = {
  ok: {
    pace: { ...pace, periods: toPeriods([64, 60, 55, 47, 50, 52, 48, 61, 69, 72, 74, null]) },
    gap: { ...gap, periods: salesPeriods },
  },
  lag: {
    pace: { ...pace, periods: toPeriods([58, 52, 50, 41, 44, 47, 42, 53, 60, 62, 63, null]) },
    gap: {
      ...gap,
      periods: salesPeriods.map(({ actual, ...period }) => ({
        ...period,
        actual: actual === null ? null : Math.round(actual * 0.9),
      })),
    },
  },
  support: {
    pace: { ...support, title: 'Темп поддержки', annualPlan: 1200, periods: toPeriods(supportActual) },
    gap: { ...support, title: 'Обращения', periods: supportGapPeriods },
  },
} satisfies Record<string, { pace: PaceAreaData; gap: GapAreaData }>;

export type AreaScenario = keyof typeof areaDemoData;

export const areaScenarios = [
  ['ok', 'Успеваем'],
  ['lag', 'Отстаём'],
  ['support', 'Обращения поддержки'],
] as const satisfies readonly (readonly [AreaScenario, string])[];
