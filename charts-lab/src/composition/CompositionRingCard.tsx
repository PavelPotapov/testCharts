import { lazy, Suspense, useMemo } from 'react';
import type { PieChartProps } from '@chart-lab/charts/pie';
import { dataPaint, type ThemeName } from '@chart-lab/charts/theme';
import sdds from '@sddsjs/sdds_finai/css/sdds_finai_default.module.css';
import { defaultCardRadius } from '../../charts/core/card-radius.js';
import { visibleParts, type CompositionData } from './data';
import { donutPaint } from './ringPalette';

const PieChart = lazy(async () => ({
  default: (await import('@chart-lab/charts/pie')).PieChart,
}));

const widths = { s: 250, m: 510 };
const track = 'var(--surface-transparent-secondary, #ADB9C238)';

function OpenButton({ accent }: { accent: string }) {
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
        color: 'var(--on-dark-text-primary, #F2F5F8F5)',
        background: accent,
        boxShadow: `0 2px 12px color-mix(in oklab, ${accent} 45%, transparent)`,
      }}
    >
      <svg width="14" height="14" viewBox="0 0 16 16">
        <path
          d="M3 8h10M9 4l4 4-4 4"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.6"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </svg>
    </span>
  );
}

function PeriodChip({ period }: { period: string }) {
  return (
    <span
      title={period}
      style={{
        flex: 'none',
        display: 'inline-flex',
        alignItems: 'center',
        gap: 4,
        maxWidth: '45%',
        padding: '4px 10px',
        borderRadius: 999,
        fontSize: 12,
        lineHeight: '16px',
        background: track,
        whiteSpace: 'nowrap',
      }}
    >
      <span style={{ overflow: 'hidden', textOverflow: 'ellipsis' }}>{period}</span>
      <svg width="10" height="10" viewBox="0 0 10 10" aria-hidden="true" style={{ flex: 'none' }}>
        <path
          d="M2 3.5 5 6.5 8 3.5"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.4"
          strokeLinecap="round"
        />
      </svg>
    </span>
  );
}

export function RingCardFrame({
  width,
  theme,
  title,
  period,
  chart,
  cardRadius = defaultCardRadius,
}: {
  width: number;
  theme: ThemeName;
  title: string;
  period?: string;
  chart: Omit<PieChartProps, 'title' | 'height' | 'action' | 'period'>;
  cardRadius?: number;
}) {
  const accent = dataPaint(theme, 'data-blue');
  return (
    <article
      className={sdds[theme]}
      style={{
        boxSizing: 'border-box',
        width,
        height: 250,
        padding: 16,
        borderRadius: cardRadius,
        background: `radial-gradient(120% 90% at 100% 100%, color-mix(in oklab, ${accent} 9%, transparent) 0%, transparent 62%), var(--surface-transparent-card, var(--surface-solid-card))`,
        color: 'var(--text-primary)',
        display: 'flex',
        flexDirection: 'column',
        overflow: 'hidden',
      }}
    >
      <div
        style={{
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'flex-start',
          minHeight: 24,
          gap: 8,
        }}
      >
        <div
          title={title}
          style={{
            minWidth: 0,
            overflow: 'hidden',
            textOverflow: 'ellipsis',
            whiteSpace: 'nowrap',
            fontSize: 16,
            lineHeight: '20px',
            fontWeight: 600,
          }}
        >
          {title}
        </div>
        {period && <PeriodChip period={period} />}
      </div>
      <div style={{ marginTop: 8 }}>
        <Suspense fallback={null}>
          <PieChart
            {...chart}
            title={title}
            period={period}
            height={186}
            action={<OpenButton accent={accent} />}
          />
        </Suspense>
      </div>
    </article>
  );
}

export interface CompositionRingCardProps {
  data: CompositionData;
  size: keyof typeof widths;
  theme: ThemeName;
  digits?: 0 | 1;
  maxParts?: number;
  layout?: 'caps' | 'list';
  cardRadius?: number;
}

export function CompositionRingCard({
  data,
  size,
  theme,
  digits = 0,
  maxParts,
  layout = 'caps',
  cardRadius,
}: CompositionRingCardProps) {
  const slices = useMemo(
    () => data.items.map((item, index) => ({ ...item, color: item.color ?? donutPaint(theme, index) })),
    [data.items, theme],
  );
  return (
    <RingCardFrame
      width={widths[size]}
      theme={theme}
      title={size === 's' ? data.shortTitle ?? data.title : data.title}
      period={data.period}
      cardRadius={cardRadius}
      chart={{
        data: slices,
        unit: data.unit,
        layout,
        tone: 'soft',
        cornerRadius: 32,
        thickness: 16,
        spacing: 4,
        digits,
        maxSlices: visibleParts(maxParts),
      }}
    />
  );
}
