import { useMemo } from 'react';
import { RingRenderer } from '../renderers/pie/ring.js';
import { CompositionCard, type CompositionCardProps, type CompositionPlotProps } from './composition-card.js';

export type { CompositionCardProps } from './composition-card.js';

const motion = { enabled: false };

function CompositionRingPlot({ parts, controls, selected, layout, width }: CompositionPlotProps) {
  const size = Math.min(layout.ring, width);
  const r = size / 2 - 5;
  const { values, keys } = useMemo(() => ({
    values: parts.map(({ value }) => value),
    keys: parts.map(({ key }) => key),
  }), [parts]);

  return (
    <RingRenderer
      size={size}
      r={r}
      th={Math.min(layout.thickness, r * 0.42)}
      values={values}
      keys={keys}
      fills={parts.map(({ key, color }) =>
        selected && key !== selected.key
          ? 'color-mix(in srgb, ' + color + ' 34%, transparent)'
          : color
      )}
      spacing={3}
      cornerRadius={4}
      motion={motion}
      controls={controls}
    />
  );
}

export function CompositionRingCard(props: CompositionCardProps) {
  return <CompositionCard {...props} renderPlot={(plot) => <CompositionRingPlot {...plot} />} />;
}
