import { useMemo } from 'react';
import type { LineCardSize, LineLook, LineSampleDatasetId } from '../line/variant-options';
import { trendDemoMotionEnabled } from '../trend/demo-data';
import { getForecastDemoData } from './demo-data';
import { ForecastCard } from './ForecastCard';

const motion = trendDemoMotionEnabled();

export function ForecastExample({ look, dataset = 'original', size = 's' }: {
  look: LineLook;
  dataset?: LineSampleDatasetId;
  size?: LineCardSize;
}) {
  const { theme, now, ...appearance } = look;
  const data = useMemo(() => getForecastDemoData(dataset, now), [dataset, now]);
  return <ForecastCard data={data} size={size} theme={theme} appearance={appearance} motion={motion} />;
}
