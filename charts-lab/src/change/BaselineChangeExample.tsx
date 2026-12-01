import type { BaselineChangeDatasetId, LineCardSize, LineLook } from '../line/variant-options';
import { trendDemoMotionEnabled } from '../trend/demo-data';
import { BaselineChangeCard } from './BaselineChangeCard';
import { baselineChangeDatasets } from './demo-data';

const motion = trendDemoMotionEnabled();

export function BaselineChangeExample({ look, dataset = 'original', size = 's' }: {
  look: LineLook;
  dataset?: BaselineChangeDatasetId;
  size?: LineCardSize;
}) {
  const { theme, now, ...appearance } = look;
  return (
    <BaselineChangeCard
      data={baselineChangeDatasets[dataset]}
      currentMonth={now + 1}
      theme={theme}
      size={size}
      appearance={appearance}
      motion={motion}
    />
  );
}
