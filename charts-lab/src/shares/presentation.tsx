import type { CSSProperties, ReactNode } from 'react';
import { formatNumber } from '@chart-lab/charts/format';
import { formatShare, type SharePart } from '@chart-lab/charts/shares';
import type { ThemeName } from '@chart-lab/charts/theme';
import sdds from '@sddsjs/sdds_finai/css/sdds_finai_default.module.css';
import { defaultCardRadius } from '../../charts/core/card-radius.js';
import './card.css';

export const mutedShareColor = (color: string) => `color-mix(in oklch, ${color} 34%, transparent)`;

export function ShareCaption({ name, children }: { name: string; children: ReactNode }) {
  return <span className="sv-caption-parts"><span>{name}</span>{' '}{children}</span>;
}

export function SharesCardFrame({
  wide,
  title,
  period,
  children,
  glow = 0.35,
  cardRadius = defaultCardRadius,
  theme,
  periodControl,
  onClick,
}: {
  wide: boolean;
  title: string;
  period?: string;
  children: ReactNode;
  glow?: number;
  cardRadius?: number;
  theme?: ThemeName;
  periodControl?: ReactNode;
  onClick?: () => void;
}) {
  const style = {
    width: wide ? 510 : 250,
    height: 250,
    borderRadius: cardRadius,
    '--glow': Math.round(glow * 26) + '%',
  } as CSSProperties;
  return (
    <article className={theme ? `sv-card ${sdds[theme]}` : 'sv-card'} style={style} onClick={onClick} data-shares-theme={theme}>
      <header className="sv-head">
        <h3>{title}</h3>
        {periodControl ?? (period && (
          <span className="sv-period">
            {period}
            <svg width="10" height="10" viewBox="0 0 10 10" aria-hidden="true">
              <path d="M2 3.5 5 6.5 8 3.5" fill="none" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" />
            </svg>
          </span>
        ))}
      </header>
      <div className="sv-body">{children}</div>
    </article>
  );
}

export function SharesOpen({ action }: { action?: { label: string; onClick: () => void } } = {}) {
  const icon = (
      <svg width="14" height="14" viewBox="0 0 16 16" aria-hidden="true">
        <path d="M3 8h10M9 4l4 4-4 4" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
      </svg>
  );
  return action
    ? <button className="sv-open" type="button" aria-label={action.label} onClick={action.onClick}>{icon}</button>
    : <span className="sv-open" aria-hidden="true">{icon}</span>;
}

export function SharesValue({ value, unit, size }: { value: number; unit: string; size: number }) {
  return (
    <span className="sv-num" style={{ fontSize: size, lineHeight: size + 6 + 'px' }}>
      {formatNumber(value)}
      {unit && <small>{unit}</small>}
    </span>
  );
}

export function SharesDots({
  parts,
  active,
  grid = false,
  digits,
  activeTextColor,
  pinned,
  onHover,
  onPick,
}: {
  parts: SharePart[];
  active: string | null;
  grid?: boolean;
  digits: 0 | 1;
  activeTextColor?: (key: string) => string;
  pinned?: string | null;
  onHover: (key: string | null) => void;
  onPick?: (key: string) => void;
}) {
  return (
    <div className={'sv-dots' + (grid ? ' grid' : '')} onMouseLeave={() => onHover(null)}>
      {parts.map((part) => {
        const on = part.key === active;
        const props = {
          className: 'sv-dot-item' + (on ? ' on' : ''),
          onMouseEnter: () => onHover(part.key),
          title: part.members?.join(', '),
        };
        const label = (
          <>
            <i style={{ background: part.color }} />
            <span className="sv-clip">{part.name}</span>
            <b style={{ color: on ? activeTextColor?.(part.key) : undefined }}>{formatShare(part.share, digits, part.value > 0)}</b>
          </>
        );
        return onPick ? (
          <button
            {...props}
            key={part.key}
            type="button"
            aria-pressed={pinned === part.key}
            onFocus={() => onHover(part.key)}
            onBlur={() => onHover(null)}
            onClick={() => onPick(part.key)}
          >
            {label}
          </button>
        ) : (
          <span {...props} key={part.key}>{label}</span>
        );
      })}
    </div>
  );
}
