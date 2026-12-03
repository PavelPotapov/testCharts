import type { BaselineChangeDatasetId, LineCardSize, LineLook } from '../line/variant-options';
import type { ChartLoadProps } from '#chart-card-state';
import { trendDemoMotionEnabled } from '../trend/demo-data';
import { BaselineChangeCard } from './BaselineChangeCard';
import { baselineChangeDatasets } from './demo-data';

const motion = trendDemoMotionEnabled();

export function BaselineChangeExample({ look, dataset = 'original', size = 's', cardRadius, ...load }: ChartLoadProps & {
  look: LineLook;
  dataset?: BaselineChangeDatasetId;
  size?: LineCardSize;
  cardRadius?: number;
}) {
  const { theme, now, ...appearance } = look;
  return (
    <BaselineChangeCard
      {...load}
      data={baselineChangeDatasets[dataset]}
      currentMonth={now + 1}
      theme={theme}
      size={size}
      cardRadius={cardRadius}
      appearance={appearance}
      motion={motion}
    />
  );
}
