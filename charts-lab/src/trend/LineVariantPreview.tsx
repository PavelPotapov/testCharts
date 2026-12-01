import { EndsCard, ForecastCard, QuotesCard, RangeCard, type LineCardProps } from '../line/variants';
import type { LineVariantKind } from '../line/variant-options';
import '../line/line.css';

const cards = {
  ends: EndsCard,
  forecast: ForecastCard,
  change: QuotesCard,
  scale: RangeCard,
};

export default function LineVariantPreview({ kind, look, dataset, size }: LineCardProps & { kind: LineVariantKind }) {
  const Card = cards[kind];
  return <Card key={dataset + '-' + look.now} look={look} dataset={dataset} size={size} />;
}
