import { useState } from 'react';
import type { ComponentProps } from 'react';
import { compositionViews, type CompositionKind } from './views';
import type { CompositionScenario } from './demo-data';
import type { TreemapCardProps } from './TreemapCard';

type Props = Omit<ComponentProps<typeof compositionViews.ring.Card>, 'layout'> & {
  kind: CompositionKind;
  layout?: ComponentProps<typeof compositionViews.ring.Card>['layout'];
  scenario: CompositionScenario;
};

const periods = {
  expenses: [{ value: 'current', label: '2026' }, { value: 'previous', label: '2025' }],
  support: [{ value: 'current', label: 'Ноябрь' }, { value: 'previous', label: 'Октябрь' }],
};

export function MosaicPreview({ scenario, data, ...props }: TreemapCardProps & { scenario: CompositionScenario }) {
  const [period, setPeriod] = useState('current');
  const currentTotal = data.items.reduce((sum, item) => sum + item.value, 0);
  const ratio = currentTotal > 0 ? (data.previousTotal ?? currentTotal) / currentTotal : 1;
  const report = period === 'current' ? data : {
    ...data,
    previousTotal: undefined,
    items: data.items.map((item) => ({ ...item, value: Math.round(item.value * ratio) })),
  };
  const Card = compositionViews.mosaic.Card;
  return (
    <Card
      {...props}
      key={period}
      data={report}
      headerSelect={{ label: 'Период для мозаики', value: period, options: periods[scenario], onChange: setPeriod }}
      action={{ label: 'Подробнее', onClick: () => window.alert('Нажата стрелка шаблона') }}
    />
  );
}

export function CompositionPreview({ kind, layout, scenario, size, ...props }: Props) {
  if (kind === 'mosaic') return <MosaicPreview {...props} scenario={scenario} />;
  if (kind === 'ring') return <compositionViews.ring.Card {...props} size={size} layout={layout} />;
  return <compositionViews.bars.Card {...props} size={size} />;
}
