import type { LineDatasetId } from './variant-options';

type ThroughNovember = [
  number, number, number, number, number, number,
  number, number, number, number, number,
];

interface ChannelSample {
  unit: string;
  shortTitle: string;
  shareLabel: string;
  series: { key: string; label: string; values: ThroughNovember }[];
}

interface MonthlySample {
  unit: string;
  label: string;
  values: ThroughNovember;
}

interface ForecastSample extends MonthlySample {
  plan: [...ThroughNovember, number];
}

export const channelDatasets = {
  original: {
    unit: 'млн ₽',
    shortTitle: 'По каналам',
    shareLabel: 'всех продаж',
    series: [
      { key: 'retail', label: 'Розница', values: [22, 24, 23, 26, 25, 28, 27, 26, 30, 31, 33] },
      { key: 'business', label: 'Бизнес', values: [14, 15, 15, 16, 17, 18, 17, 17, 19, 21, 22] },
      { key: 'online', label: 'Онлайн', values: [7, 9, 10, 11, 11, 13, 13, 14, 16, 17, 19] },
      { key: 'partners', label: 'Партнёры', values: [9, 10, 9, 10, 8, 11, 9, 7, 9, 10, 10] },
    ],
  },
  alternate: {
    unit: 'тыс. шт.',
    shortTitle: 'Платежи',
    shareLabel: 'всех платежей',
    series: [
      { key: 'app', label: 'Приложение', values: [74, 81, 93, 91, 103, 116, 113, 127, 132, 145, 153] },
      { key: 'web', label: 'Веб', values: [62, 64, 59, 65, 66, 71, 68, 61, 64, 70, 72] },
      { key: 'atm', label: 'Банкоматы', values: [31, 29, 33, 38, 35, 33, 37, 36, 36, 39, 38] },
      { key: 'branch', label: 'Офисы', values: [35, 33, 36, 32, 29, 28, 29, 27, 26, 27, 26] },
    ],
  },
} satisfies Record<LineDatasetId, ChannelSample>;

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
