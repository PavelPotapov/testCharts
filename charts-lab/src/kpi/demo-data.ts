import { kpiLinearPace, kpiUnits, type KpiCardProps } from '@chart-lab/charts/kpi';
import { kpiOptions, type KpiDatasetId, type KpiKind } from './options';

export type KpiDemo = Omit<KpiCardProps, 'theme' | 'variant'>;

const months = ['янв', 'фев', 'мар', 'апр', 'май', 'июн', 'июл', 'авг', 'сен', 'окт', 'ноя'];
const expenses = [61, 60, 62, 59, 58, 57, 56, 57, 55, 55, 52];
const supportRequests = [78, 82, 81, 87, 85, 89, 87, 91, 94, 89, 96];

// Демонстрация рассчитывает темп на дату отчёта, чтобы он не менялся день ото дня.
const reportDate = new Date('2026-11-25');

// Родственные показатели используют одно семейство цветов. Расходы окрашиваются по смыслу изменения.
export const originalKpiDemos: Record<KpiKind, KpiDemo> = {
  number: {
    title: kpiOptions.number.datasets.original,
    subtitle: 'на 01.01.2027',
    value: 1318,
    unit: 'ПШЕ',
    note: '14 подразделений',
    accent: 'orchid',
    period: 'Месяц',
  },
  delta: {
    title: kpiOptions.delta.datasets.original,
    subtitle: 'Заявка, план 2026',
    value: 740,
    unit: kpiUnits.rubMln,
    compare: { base: 650, label: 'к БП 2026' },
    better: 'up',
    accent: 'blue',
    period: 'Месяц',
  },
  spark: {
    title: kpiOptions.spark.datasets.original,
    subtitle: 'Ноябрь 2026',
    value: 52,
    unit: kpiUnits.rubMln,
    compare: { base: 55, label: 'к октябрю' },
    better: 'down',
    series: months.map((label, index) => ({ label, value: expenses[index] })),
    accent: 'malachite',
    toneColor: true,
    period: 'Месяц',
  },
  progress: {
    title: kpiOptions.progress.datasets.original,
    subtitle: 'Заявка, план 2026',
    value: 650,
    unit: kpiUnits.rubMln,
    plan: 700,
    expected: kpiLinearPace('2026-01-01', '2026-12-31', reportDate),
    accent: 'electric-blue',
    period: 'Месяц',
  },
};

const alternateKpiDemos: Record<KpiKind, KpiDemo> = {
  number: {
    title: kpiOptions.number.datasets.alternate,
    subtitle: 'Ноябрь 2026',
    value: 78.4,
    unit: '%',
    digits: 1,
    note: 'По обращениям в поддержку',
    accent: 'orchid',
    period: 'Месяц',
  },
  delta: {
    title: kpiOptions.delta.datasets.alternate,
    subtitle: 'Ноябрь 2026',
    value: 99.3,
    unit: '%',
    digits: 1,
    compare: { base: 99.8, label: 'к октябрю' },
    better: 'up',
    accent: 'blue',
    period: 'Месяц',
  },
  spark: {
    title: kpiOptions.spark.datasets.alternate,
    subtitle: 'Ноябрь 2026',
    value: 96,
    unit: 'шт.',
    compare: { base: 89, label: 'к октябрю' },
    better: 'down',
    series: months.map((label, index) => ({ label, value: supportRequests[index] })),
    accent: 'malachite',
    toneColor: true,
    period: 'Месяц',
  },
  progress: {
    title: kpiOptions.progress.datasets.alternate,
    subtitle: 'План на IV квартал',
    value: 164,
    plan: 400,
    expected: kpiLinearPace('2026-10-01', '2026-12-31', reportDate),
    accent: 'electric-blue',
    period: 'Квартал',
  },
};

export const kpiDemos: Record<KpiDatasetId, Record<KpiKind, KpiDemo>> = {
  original: originalKpiDemos,
  alternate: alternateKpiDemos,
};
