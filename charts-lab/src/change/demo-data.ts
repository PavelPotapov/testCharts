import { forecastDatasets } from '../line/variant-data';
import { lineVariantOptions, type BaselineChangeDatasetId } from '../line/variant-options';
import type { BaselineChangeData } from './BaselineChangeCard';
import { operatingResult } from './demo-external';

const toMonths = (values: readonly number[]) => values.map((value, index) => ({ month: index + 1, value }));

export const baselineChangeDatasets = {
  original: {
    title: lineVariantOptions.change.datasets.original,
    year: 2026,
    unit: forecastDatasets.original.unit,
    label: forecastDatasets.original.label,
    months: toMonths(forecastDatasets.original.values),
  },
  alternate: {
    title: lineVariantOptions.change.datasets.alternate,
    year: 2026,
    unit: 'млрд ₽',
    label: 'Переводы',
    months: toMonths([39, 37, 38, 42, 44, 41, 43, 40, 38, 36, 37]),
  },
  operating: operatingResult,
} satisfies Record<BaselineChangeDatasetId, BaselineChangeData>;
