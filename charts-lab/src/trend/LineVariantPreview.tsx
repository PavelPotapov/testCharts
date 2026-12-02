import { BaselineChangeExample } from '../change/BaselineChangeExample';
import { EndLabelsCard } from '../ends/EndLabelsCard';
import { endLabelsDatasets } from '../ends/demo-data';
import { ForecastExample } from '../forecast/ForecastExample';
import { hasLineDataset, type LineCardSize, type LineLook, type LineSampleDatasetId, type LineVariantKind } from '../line/variant-options';
import { RangeScaleCard } from '../scale/RangeScaleCard';
import { rangeScaleDatasets } from '../scale/demo-data';
import { trendDemoMotionEnabled } from './demo-data';
import '../line/line.css';

const motion = trendDemoMotionEnabled();

type LineVariantPreviewProps = {
  kind: LineVariantKind;
  dataset: LineSampleDatasetId;
  look: LineLook;
  size: LineCardSize;
};

export default function LineVariantPreview({ kind, look, dataset, size }: LineVariantPreviewProps) {
  switch (kind) {
    case 'change':
      if (!hasLineDataset(kind, dataset)) return null;
      return <BaselineChangeExample key={dataset} look={look} dataset={dataset} size={size} />;
    case 'ends': {
      if (!hasLineDataset(kind, dataset)) return null;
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
    case 'forecast':
      if (!hasLineDataset(kind, dataset)) return null;
      return <ForecastExample key={dataset + '-' + look.now} look={look} dataset={dataset} size={size} />;
    case 'scale': {
      if (!hasLineDataset(kind, dataset)) return null;
      const { theme, now, ...appearance } = look;
      return (
        <RangeScaleCard
          key={dataset}
          data={rangeScaleDatasets[dataset]}
          currentMonth={now + 1}
          size={size}
          theme={theme}
          appearance={appearance}
          motion={motion}
        />
      );
    }
  }
}
