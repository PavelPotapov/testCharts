import { useState, type CSSProperties, type ReactNode } from 'react';
import { formatNumber } from '@chart-lab/charts/format';
import type { LineChartProps } from '@chart-lab/charts/line';
import type { ThemeName } from '@chart-lab/charts/theme';
import sdds from '@sddsjs/sdds_finai/css/sdds_finai_default.module.css';
import { CardSkeletonBlock, ChartCardState, ChartPlotSkeleton, type ChartLoadProps, type ChartLoadState } from '#chart-card-state';
import { defaultCardRadius } from '../../charts/core/card-radius.js';
import './card.css';

export type LineCardSize = 's' | 'm' | 'l';
const plotHeight = { s: 124, m: 190, l: 310 } as const;
export const NB = ' ';
export const pctText = (value: number) => formatNumber(Math.round(value)) + '%';
type Row = LineChartProps['data'][number];

// Токены SDDS FinAI 0.2.1, число после запятой только запасное
export const T = {
  ink: 'var(--text-primary, var(--lc-ink))',
  secondary: 'var(--text-secondary, var(--lc-secondary))',
  accent: 'var(--data-blue, var(--lc-accent))',
  pos: 'var(--text-positive, #108E26)',
  neg: 'var(--text-negative, #E31227)',
  green: 'var(--data-green, #24B23E)',
  red: 'var(--data-red, #FF3D51)',
  card: 'var(--surface-transparent-card, var(--lc-card-background))',
  onDark: 'var(--on-dark-text-primary, #F2F5F8F5)',
};
const mix = (color: string, pct: number) => `color-mix(in oklab, ${color} ${Math.round(pct)}%, transparent)`;
const toneOf = (v: number) => (v >= 0 ? T.pos : T.neg);

/* ---------- Карточка набора ---------- */

export const capStyle: CSSProperties = { fontSize: 14, lineHeight: '18px', color: T.secondary };
export const smallStyle: CSSProperties = { fontSize: 12, lineHeight: '16px', color: T.secondary };
const ellipsis: CSSProperties = { whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis' };

export function Tone({ value, children }: { value: number; children: ReactNode }) {
  return <span style={{ color: toneOf(value), fontWeight: 600 }}>{children}</span>;
}

/** Крупное число с единицей мелким серым, строка на 2 px выше кегля */
export function Big({ value, unit, size }: { value: ReactNode; unit?: string; size: number }) {
  return (
    <div style={{ fontSize: size, lineHeight: size + 2 + 'px', letterSpacing: '-0.02em', whiteSpace: 'nowrap' }}>
      {value}
      {unit && (
        <span style={{ marginLeft: 5, fontSize: 14, lineHeight: 1, letterSpacing: 0, color: T.secondary }}>{unit}</span>
      )}
    </div>
  );
}

function OpenButton({ color }: { color: string }) {
  return (
    <span
      aria-hidden="true"
      style={{
        flex: 'none',
        display: 'inline-grid',
        placeItems: 'center',
        width: 32,
        height: 32,
        borderRadius: '50%',
        color: T.onDark,
        background: color,
        boxShadow: `0 2px 12px ${mix(color, 45)}`,
      }}
    >
      <svg width="14" height="14" viewBox="0 0 16 16">
        <path d="M3 8h10M9 4l4 4-4 4" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
      </svg>
    </span>
  );
}

interface CardProps {
  size: LineCardSize;
  title: string;
  year?: number;
  theme: ThemeName;
  cardRadius?: number;
  glow: string;
  solidBackground?: boolean;
  children: ReactNode;
}

function Card({ size, title, year, theme, cardRadius = defaultCardRadius, glow, solidBackground, children }: CardProps) {
  const gradient = `radial-gradient(120% 90% at 100% 100%, ${mix(glow, 9)} 0%, transparent 62%)`;
  const surface = solidBackground
    ? `linear-gradient(${T.card}, ${T.card}), var(--chart-surface)`
    : T.card;
  return (
    <article
      className={`lc-card ${sdds[theme]}`}
      data-line-theme={theme}
      data-line-size={size}
      style={{ background: `${gradient}, ${surface}`, borderRadius: cardRadius }}
    >
      <header className="lc-head">
        <h4 title={title}>{title}</h4>
        {year !== undefined && <span className="lc-chip">
          {year}
          <svg width="10" height="10" viewBox="0 0 10 10" aria-hidden="true">
            <path d="M2 3.5 5 6.5 8 3.5" fill="none" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" />
          </svg>
        </span>}
      </header>
      {children}
    </article>
  );
}

export function LineCardState({
  title, shortTitle, year, size = 's', theme, cardRadius, loadState, onRetry,
}: Pick<CardProps, 'title' | 'theme' | 'cardRadius' | 'year'> & {
  shortTitle?: string;
  size?: LineCardSize;
  loadState: Exclude<ChartLoadState, 'ready'>;
  onRetry?: ChartLoadProps['onRetry'];
}) {
  return (
    <Card title={size === 's' ? shortTitle ?? title : title} size={size} theme={theme} year={year} cardRadius={cardRadius} glow={T.accent} solidBackground>
      <ChartCardState loadState={loadState} onRetry={onRetry} layout="line" size={size}>
        <ChartPlotSkeleton height={plotHeight[size]} size={size}>
          <CardSkeletonBlock height={size === 's' ? 25 : 34} width="66%" part="value" />
        </ChartPlotSkeleton>
      </ChartCardState>
    </Card>
  );
}

interface LayoutProps extends Pick<CardProps, 'size' | 'title' | 'year' | 'theme' | 'cardRadius' | 'solidBackground'> {
  short?: string;
  /** Цвет кнопки и отсвета: акцент, а у котировок цвет смысла, как у графика */
  color?: string;
  chart: (height: number) => ReactNode;
  num: string;
  unit?: string;
  cap: ReactNode;
  side: ReactNode;
}
export function Layout(o: LayoutProps) {
  const color = o.color ?? T.accent;
  const card = {
    size: o.size,
    year: o.year,
    theme: o.theme,
    cardRadius: o.cardRadius,
    glow: color,
    solidBackground: o.solidBackground,
  };
  const button = <OpenButton color={color} />;
  if (o.size === 's')
    return (
      <Card {...card} title={o.short ?? o.title}>
        <div style={{ marginTop: 8 }}>{o.chart(plotHeight.s)}</div>
        <div style={{ flex: 1, minHeight: 8 }} />
        <div style={{ display: 'flex', alignItems: 'flex-end', justifyContent: 'space-between', gap: 8 }}>
          <div style={{ minWidth: 0 }}>
            <Big value={o.num} unit={o.unit} size={32} />
            <div style={{ ...smallStyle, ...ellipsis }}>{o.cap}</div>
          </div>
          {button}
        </div>
      </Card>
    );
  if (o.size === 'l')
    return (
      <Card {...card} title={o.title}>
        <div className="lc-large-plot">{o.chart(plotHeight.l)}</div>
        <div className="lc-large-footer">
          <div className="lc-large-readout">{o.side}</div>
          {button}
        </div>
      </Card>
    );
  return (
    <Card {...card} title={o.title}>
      <div style={{ display: 'flex', gap: 16, flex: 1, minHeight: 0, marginTop: 8 }}>
        <div style={{ flex: 1, minWidth: 0 }}>{o.chart(plotHeight.m)}</div>
        <div style={{ width: 150, flex: 'none', display: 'flex', flexDirection: 'column', justifyContent: 'center', minWidth: 0, position: 'relative' }}>
          <div style={{ display: 'flex', flexDirection: 'column', gap: 2 }}>{o.side}</div>
          <div style={{ position: 'absolute', right: 0, bottom: 0 }}>{button}</div>
        </div>
      </div>
    </Card>
  );
}

/** Наведение показывает, щелчок закрепляет, без них выбран def */
export function usePick(def: number, max: number) {
  const [hover, setHover] = useState<number>();
  const [pin, setPin] = useState<number>();
  const clamp = (i: number | undefined) => (i == null ? undefined : Math.min(max, Math.max(0, i)));
  return {
    sel: clamp(hover) ?? clamp(pin) ?? def,
    onHover: (i: number | undefined) => setHover(clamp(i)),
    onSelect: (_row: Row, i: number) => setPin(clamp(i)),
  };
}
