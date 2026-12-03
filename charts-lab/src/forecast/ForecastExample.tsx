import { useMemo } from 'react';
import type { ChartLoadProps } from '#chart-card-state';
import type { ForecastDatasetId, LineCardSize, LineLook } from '../line/variant-options';
import { trendDemoMotionEnabled } from '../trend/demo-data';
import { getForecastDemoData } from './demo-data';
import { ForecastCard } from './ForecastCard';

const motion = trendDemoMotionEnabled();

export function ForecastExample({ look, dataset = 'original', size = 's', cardRadius, ...load }: ChartLoadProps & {
  look: LineLook;
  dataset?: ForecastDatasetId;
  size?: LineCardSize;
  cardRadius?: number;
}) {
  const { theme, now, ...appearance } = look;
  const data = useMemo(() => getForecastDemoData(dataset, now), [dataset, now]);
  return (
    <ForecastCard {...load} data={data} size={size} theme={theme} cardRadius={cardRadius} appearance={appearance} motion={motion} />
  );
}
