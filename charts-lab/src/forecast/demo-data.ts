import { forecastDatasets } from '../line/variant-data';
import { lineVariantOptions, type LineSampleDatasetId } from '../line/variant-options';
import type { ForecastData } from './ForecastCard';
import { providedForecastData } from './demo-provided';

export function getForecastDemoData(dataset: LineSampleDatasetId, now: number): ForecastData {
  if (dataset === 'provided') return providedForecastData;

  const sample = forecastDatasets[dataset];
  const currentMonth = Math.min(sample.values.length, Math.max(1, now + 1));
  return {
    title: lineVariantOptions.forecast.datasets[dataset],
    year: 2026,
    unit: sample.unit,
    currentMonth,
    actualLabel: sample.label,
    periods: sample.plan.map((plan, index) => ({
      month: index + 1,
      actual: sample.values[index],
      plan,
    })),
  };
}
