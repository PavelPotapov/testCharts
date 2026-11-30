import { SharesBar } from '../shares.js';
import { CompositionCard, type CompositionCardProps } from './composition-card.js';

export type { CompositionCardProps } from './composition-card.js';

export function CompositionBarCard(props: CompositionCardProps) {
  return (
    <CompositionCard
      {...props}
      renderPlot={({ parts, controls, selected, layout }) => (
        <div style={{ width: '100%', minWidth: 0 }}>
          <SharesBar
            title={props.title}
            height={layout.bar}
            radius={5}
            parts={parts}
            activeKey={selected?.key}
            partControls={controls}
            motion={{ enabled: false }}
          />
        </div>
      )}
    />
  );
}
