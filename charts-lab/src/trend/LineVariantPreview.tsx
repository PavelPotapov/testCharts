import { ForecastExample } from '../forecast/ForecastExample';
import { EndsCard, QuotesCard, RangeCard, type LineCardProps } from '../line/variants';
import type { LineSampleDatasetId, LineVariantKind } from '../line/variant-options';
import '../line/line.css';

const cards = {
  ends: EndsCard,
  change: QuotesCard,
  scale: RangeCard,
};

type LineVariantPreviewProps = Omit<LineCardProps, 'dataset'> & {
  kind: LineVariantKind;
  dataset: LineSampleDatasetId;
};

export default function LineVariantPreview({ kind, look, dataset, size }: LineVariantPreviewProps) {
  const key = dataset + '-' + look.now;
  if (kind === 'forecast') return <ForecastExample key={key} look={look} dataset={dataset} size={size} />;
  if (dataset === 'provided') return null;
  const Card = cards[kind];
  return <Card key={key} look={look} dataset={dataset} size={size} />;
}
