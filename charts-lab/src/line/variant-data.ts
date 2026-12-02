import type { LineDatasetId } from './variant-options';

type ThroughNovember = [
  number, number, number, number, number, number,
  number, number, number, number, number,
];

interface MonthlySample {
  unit: string;
  label: string;
  values: ThroughNovember;
}

interface ForecastSample extends MonthlySample {
  plan: [...ThroughNovember, number];
}

export const forecastDatasets = {
  original: {
    unit: 'млн ₽',
    label: 'Факт',
    values: [52, 58, 57, 63, 61, 70, 66, 64, 74, 79, 84],
    plan: [55, 55, 60, 60, 65, 65, 65, 70, 70, 75, 75, 80],
  },
  alternate: {
    unit: 'тыс. чел.',
    label: 'Привлечено',
    values: [31, 33, 37, 39, 43, 44, 43, 45, 47, 45, 49],
    plan: [32, 34, 36, 39, 41, 43, 45, 46, 49, 51, 54, 57],
  },
} satisfies Record<LineDatasetId, ForecastSample>;

export const changeDatasets = {
  original: forecastDatasets.original,
  alternate: {
    unit: 'млрд ₽',
    label: 'Переводы',
    values: [39, 37, 38, 42, 44, 41, 43, 40, 38, 36, 37],
  },
} satisfies Record<LineDatasetId, MonthlySample>;

export const rangeDatasets = {
  original: {
    unit: 'чел',
    label: 'Численность',
    values: [11980, 11995, 12010, 12002, 12030, 12045, 12060, 12041, 12070, 12095, 12115],
  },
  alternate: {
    unit: 'тыс. шт.',
    label: 'Активные карты',
    values: [794.8, 795.2, 794.1, 796, 795.7, 797.1, 796.8, 795.8, 794.7, 795.1, 796.4],
  },
} satisfies Record<LineDatasetId, MonthlySample>;
