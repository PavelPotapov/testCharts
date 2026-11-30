import type { ReactNode } from 'react';

export interface SegmentControl {
  label: string;
  pressed: boolean;
  onSelect: () => void;
}

export function SegmentButton({
  label,
  pressed,
  onSelect,
  onMouseEnter,
  children,
}: SegmentControl & { onMouseEnter?: () => void; children: ReactNode }) {
  return (
    <g
      className="chart-lab-segment-button"
      role="button"
      tabIndex={0}
      aria-label={label}
      aria-pressed={pressed}
      style={{ cursor: 'pointer' }}
      onMouseEnter={onMouseEnter}
      onClick={onSelect}
      onKeyDown={(event) => {
        if (event.key === 'Enter' || event.key === ' ') {
          event.preventDefault();
          if (!event.repeat) onSelect();
        }
      }}
    >
      {children}
    </g>
  );
}
