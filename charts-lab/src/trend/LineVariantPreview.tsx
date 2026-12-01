import { BaselineChangeExample } from '../change/BaselineChangeExample';
import { EndLabelsCard } from '../ends/EndLabelsCard';
import { endLabelsDatasets } from '../ends/demo-data';
import { ForecastExample } from '../forecast/ForecastExample';
import { RangeCard, type LineCardProps } from '../line/variants';
import type { LineSampleDatasetId, LineVariantKind } from '../line/variant-options';
import { trendDemoMotionEnabled } from './demo-data';
import '../line/line.css';

const motion = trendDemoMotionEnabled();

type LineVariantPreviewProps = Omit<LineCardProps, 'dataset'> & {
  kind: LineVariantKind;
  dataset: LineSampleDatasetId;
};

export default function LineVariantPreview({ kind, look, dataset, size }: LineVariantPreviewProps) {
  const key = dataset + '-' + look.now;
  if (kind === 'change') {
    if (dataset === 'provided' || dataset === 'external') return null;
    return <BaselineChangeExample key={dataset} look={look} dataset={dataset} size={size} />;
  }
  if (dataset === 'operating') return null;
  if (kind === 'ends') {
    if (dataset === 'provided') return null;
    const { theme, curve, stroke, ticks } = look;
    return (
      <EndLabelsCard
        key={dataset}
        data={endLabelsDatasets[dataset]}
        size={size}
        theme={theme}
        appearance={{ curve, stroke, ticks }}
        motion={motion}
      />
    );
  }
  if (kind === 'forecast') {
    return dataset === 'external' ? null : <ForecastExample key={key} look={look} dataset={dataset} size={size} />;
  }
  if (dataset === 'provided' || dataset === 'external') return null;
  return <RangeCard key={key} look={look} dataset={dataset} size={size} />;
}
