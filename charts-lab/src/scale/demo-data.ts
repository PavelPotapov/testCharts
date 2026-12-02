import { lineVariantOptions, type RangeScaleDatasetId } from '../line/variant-options';
import type { RangeScaleData } from './RangeScaleCard';
import { responseTime } from './demo-external';

const toMonths = (values: readonly number[]) => values.map((value, index) => ({ month: index + 1, value }));

export const rangeScaleDatasets = {
  original: {
    title: lineVariantOptions.scale.datasets.original,
    year: 2026,
    unit: 'чел',
    label: 'Численность',
    months: toMonths([11980, 11995, 12010, 12002, 12030, 12045, 12060, 12041, 12070, 12095, 12115]),
  },
  alternate: {
    title: lineVariantOptions.scale.datasets.alternate,
    year: 2026,
    unit: 'тыс. шт.',
    label: 'Активные карты',
    months: toMonths([794.8, 795.2, 794.1, 796, 795.7, 797.1, 796.8, 795.8, 794.7, 795.1, 796.4]),
  },
  responseTime,
} satisfies Record<RangeScaleDatasetId, RangeScaleData>;
