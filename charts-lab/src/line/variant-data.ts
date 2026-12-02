import type { ForecastDatasetId } from './variant-options';

type ThroughNovember = [
  number, number, number, number, number, number,
  number, number, number, number, number,
];

interface ForecastSample {
  unit: string;
  label: string;
  values: ThroughNovember;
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
} satisfies Record<Exclude<ForecastDatasetId, 'provided'>, ForecastSample>;
