import type { PeriodPlanData } from '@chart-lab/charts/period-plan';

const months = ['янв', 'фев', 'мар', 'апр', 'май', 'июн', 'июл', 'авг', 'сен', 'окт', 'ноя', 'дек'];
const fullMonths = ['Январь', 'Февраль', 'Март', 'Апрель', 'Май', 'Июнь', 'Июль', 'Август', 'Сентябрь', 'Октябрь', 'Ноябрь', 'Декабрь'];
const weekdays = ['пн', 'вт', 'ср', 'чт', 'пт', 'сб', 'вс'];
const monthId = (year: number, month: number) => `${year}-${String(month).padStart(2, '0')}`;

function salesYear(year: number, targetPerPeriod: number, currentMonth: number, actuals: (number | null)[]) {
  const label = String(year);
  const data: PeriodPlanData = {
    title: 'Продажи',
    periodLabel: label,
    unit: 'млн ₽',
    targetPerPeriod,
    currentPeriodId: monthId(year, currentMonth),
    periods: actuals.map((actual, index) => ({
      id: monthId(year, index + 1),
      label: months[index],
      fullLabel: `${fullMonths[index]} ${year}`,
      actual,
    })),
    better: 'up',
  };
  return { label, value: label, data };
}

function supportWeek(firstDay: number, targetPerPeriod: number, currentDay: number, actuals: (number | null)[]) {
  const id = (day: number) => `2026-11-${day}`;
  const label = `${firstDay}–${firstDay + 6} нояб.`;
  const data: PeriodPlanData = {
    title: 'Обработано обращений',
    periodLabel: label,
    unit: 'шт.',
    targetPerPeriod,
    currentPeriodId: id(currentDay),
    periods: actuals.map((actual, index) => ({
      id: id(firstDay + index),
      label: weekdays[index],
      fullLabel: `${firstDay + index} ноября 2026`,
      actual,
    })),
    better: 'up',
  };
  return { label, value: id(firstDay), data };
}

export const periodPlanDemos = {
  sales: {
    selectLabel: 'Год продаж',
    datasets: [
      salesYear(2026, 70, 11, [38, 46, 42, 58, 54, 71, 68, 83, 76, 89, 84, null]),
      salesYear(2025, 65, 12, [42, 51, 47, 53, 61, 58, 64, 69, 73, 70, 66, 75]),
    ],
  },
  support: {
    selectLabel: 'Неделя обращений',
    datasets: [
      supportWeek(23, 120, 25, [110, 0, 108, null, null, null, null]),
      supportWeek(16, 105, 22, [92, 116, null, 104, 127, 81, 109]),
    ],
  },
} as const;

export const periodPlanScenarios = [
  ['sales', 'Продажи'],
  ['support', 'Обращения поддержки'],
] as const satisfies readonly (readonly [keyof typeof periodPlanDemos, string])[];
