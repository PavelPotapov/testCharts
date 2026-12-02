import { months } from '../data/monthly';
import { lineVariantOptions, type EndLabelsDatasetId } from '../line/variant-options';
import type { EndLabelsData } from './EndLabelsCard';
import { externalEndLabelsData } from './demo-external';

const channelPeriods = months.slice(0, 11);

export const endLabelsDatasets = {
  original: {
    title: lineVariantOptions.ends.datasets.original,
    shortTitle: 'По каналам',
    year: 2026,
    unit: 'млн ₽',
    periods: channelPeriods,
    totalLabel: 'все каналы',
    shareLabel: 'всех продаж',
    comparisonLabel: 'с января',
    series: [
      { id: 'retail', label: 'Розница', values: [22, 24, 23, 26, 25, 28, 27, 26, 30, 31, 33] },
      { id: 'business', label: 'Бизнес', values: [14, 15, 15, 16, 17, 18, 17, 17, 19, 21, 22] },
      { id: 'online', label: 'Онлайн', values: [7, 9, 10, 11, 11, 13, 13, 14, 16, 17, 19] },
      { id: 'partners', label: 'Партнёры', values: [9, 10, 9, 10, 8, 11, 9, 7, 9, 10, 10] },
    ],
  },
  alternate: {
    title: lineVariantOptions.ends.datasets.alternate,
    shortTitle: 'Платежи',
    year: 2026,
    unit: 'тыс. шт.',
    periods: channelPeriods,
    totalLabel: 'все каналы',
    shareLabel: 'всех платежей',
    comparisonLabel: 'с января',
    series: [
      { id: 'app', label: 'Приложение', values: [74, 81, 93, 91, 103, 116, 113, 127, 132, 145, 153] },
      { id: 'web', label: 'Веб', values: [62, 64, 59, 65, 66, 71, 68, 61, 64, 70, 72] },
      { id: 'atm', label: 'Банкоматы', values: [31, 29, 33, 38, 35, 33, 37, 36, 36, 39, 38] },
      { id: 'branch', label: 'Офисы', values: [35, 33, 36, 32, 29, 28, 29, 27, 26, 27, 26] },
    ],
  },
  external: externalEndLabelsData,
} satisfies Record<EndLabelsDatasetId, EndLabelsData>;
