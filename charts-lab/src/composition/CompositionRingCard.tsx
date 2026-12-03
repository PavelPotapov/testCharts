import { lazy, Suspense, useMemo } from 'react';
import { CardSkeletonBlock, ChartCardState, type ChartLoadProps, type ChartLoadState } from '#chart-card-state';
import type { PieChartProps } from '@chart-lab/charts/pie';
import { dataPaint, type ThemeName } from '@chart-lab/charts/theme';
import sdds from '@sddsjs/sdds_finai/css/sdds_finai_default.module.css';
import { defaultCardRadius } from '../../charts/core/card-radius.js';
import { groupCategories, normalizeCategories } from '../../charts/core/composition';
import { resolvePieCardLayout } from '../../charts/core/pie-card-layout';
import { visibleParts, type CompositionData } from './data';
import { donutPaint } from './ringPalette';
import { compositionPieLayout, type CompositionRingLayout } from './ring-layout';

const PieChart = lazy(async () => ({
  default: (await import('@chart-lab/charts/pie')).PieChart,
}));

const widths = { s: 250, m: 510 };
const track = 'var(--surface-transparent-secondary, #ADB9C238)';
const ringHeight = 186;
const ringThickness = 16;
const ringPadding = 16;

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

type RingChartProps = Omit<PieChartProps, 'title' | 'height' | 'action' | 'period'>;
type RingLoadingLayout = ReturnType<typeof compositionPieLayout>;

function RingLegendSkeleton({ count, rowHeight }: { count: number; rowHeight: number }) {
  return (
    <div className="chart-state-ring-legend" data-skeleton-part="ring-legend">
      {Array.from({ length: count }, (_, index) => (
        <div key={index} className="chart-state-ring-row" style={{ height: rowHeight }}>
          <CardSkeletonBlock width="78%" height={10} />
        </div>
      ))}
    </div>
  );
}

function RingLoading({ width, layout, count }: { width: number; layout: RingLoadingLayout; count: number }) {
  const { compact, centered, solo, ringSize, ringInset, gap } = resolvePieCardLayout(layout, width - ringPadding * 2, ringHeight, count);
  const diameter = ringSize - 2 * ringInset;
  const thickness = compact ? layout === 'list' ? ringThickness * .75 : ringThickness
    : layout === 'list' || layout === 'focus' ? ringThickness * 1.25 : ringThickness;
  const ring = (
    <div className="chart-state-ring" style={{ width: ringSize, height: ringSize }} data-skeleton-part="ring-frame">
      <div
        style={{
          width: diameter,
          height: diameter,
          maskImage: `radial-gradient(circle closest-side, transparent calc(100% - ${thickness}px), black calc(100% - ${thickness - .5}px))`,
        }}
      >
        <CardSkeletonBlock width={diameter} height={diameter} roundness={250} part="ring" />
      </div>
      {(!compact || layout !== 'list') && (
        <div className="chart-state-ring-center" style={{ width: diameter - thickness * 2 }} data-skeleton-part="ring-center">
          <CardSkeletonBlock width="73%" height={compact && layout === 'focus' ? 16 : 24} />
        </div>
      )}
    </div>
  );
  if (solo) return <div data-ring-mode="solo" style={{ alignSelf: centered ? 'center' : 'flex-start' }}>{ring}</div>;

  const summary = (
    <div className="chart-state-ring-summary chart-state-readout" data-skeleton-part="ring-summary">
      <CardSkeletonBlock width="68%" height={compact ? 27 : 36} />
    </div>
  );
  if (compact) {
    return (
      <div className="chart-state-ring-compact" data-ring-mode={layout}>
        <div className="chart-state-ring-row" style={{ gap }}>{ring}{summary}</div>
        {layout === 'list' && <RingLegendSkeleton count={count} rowHeight={20} />}
        {layout === 'focus' && count > 1 && (
          <div className="chart-state-ring-other" data-skeleton-part="ring-other">
            <CardSkeletonBlock width="78%" height={10} />
          </div>
        )}
      </div>
    );
  }
  const rowHeight = layout === 'list' ? 22 : 20;
  const legendHeight = count * rowHeight;
  const top = layout === 'caps'
    ? Math.max(0, Math.min((ringHeight - legendHeight) / 2, ringHeight - 36 - legendHeight))
    : Math.max(0, (ringHeight - legendHeight - Math.max(0, Math.min(ringHeight - legendHeight, legendHeight + 72 - ringHeight))) / 2);
  return (
    <div className="chart-state-ring-row" style={{ gap, alignItems: 'stretch' }} data-ring-mode={layout}>
      {ring}
      {layout === 'focus' ? summary : (
        <div style={{ flex: 1, minWidth: 0, paddingTop: top }}>
          <RingLegendSkeleton count={count} rowHeight={rowHeight} />
        </div>
      )}
    </div>
  );
}

export function RingCardFrame({
  width,
  theme,
  title,
  period,
  chart,
  cardRadius = defaultCardRadius,
  loadState,
  onRetry,
  loadingLayout,
  loadingRows,
}: {
  width: number;
  theme: ThemeName;
  title: string;
  period?: string;
  cardRadius?: number;
} & (
  { chart: RingChartProps; loadState?: 'ready'; onRetry?: never; loadingLayout?: never; loadingRows?: never }
  | { chart?: never; loadState: Exclude<ChartLoadState, 'ready'>; onRetry?: ChartLoadProps['onRetry']; loadingLayout: RingLoadingLayout; loadingRows: number }
)) {
  const accent = dataPaint(theme, 'data-blue');
  return (
    <article
      className={sdds[theme]}
      style={{
        boxSizing: 'border-box',
        width,
        height: 250,
        padding: ringPadding,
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
        <h4
          title={title}
          style={{
            margin: 0,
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
        </h4>
        {period && <PeriodChip period={period} />}
      </div>
      {chart ? (
          <div style={{ marginTop: 8 }}>
            <Suspense fallback={null}>
              <PieChart
                {...chart}
                title={title}
                period={period}
                height={ringHeight}
                action={<OpenButton accent={accent} />}
              />
            </Suspense>
          </div>
        ) : (
          <ChartCardState loadState={loadState} onRetry={onRetry} layout="ring" size={width === widths.s ? 's' : 'm'}>
            <RingLoading width={width} layout={loadingLayout} count={loadingRows} />
          </ChartCardState>
        )}
    </article>
  );
}

export interface CompositionRingCardProps extends ChartLoadProps {
  data: CompositionData;
  size: keyof typeof widths;
  theme: ThemeName;
  digits?: 0 | 1;
  maxParts?: number;
  layout?: CompositionRingLayout;
  cardRadius?: number;
}

export function CompositionRingCard({ loadState = 'ready', onRetry, ...props }: CompositionRingCardProps) {
  if (loadState === 'ready') return <ReadyCompositionRingCard {...props} />;
  const { data, size, theme, cardRadius, layout = 'auto', maxParts } = props;
  const loadingLayout = compositionPieLayout(layout);
  const { max } = resolvePieCardLayout(loadingLayout, widths[size] - ringPadding * 2, ringHeight, visibleParts(maxParts));
  const categories = loadState === 'loading'
    ? groupCategories(normalizeCategories(data.items), { maxParts: max, groupLegacyOther: true })
    : undefined;
  const loadingRows = ((categories?.kept.length ?? 0) + Number(Boolean(categories?.other))) || max;
  return (
    <RingCardFrame
      width={widths[size]}
      theme={theme}
      title={size === 's' ? data.shortTitle ?? data.title : data.title}
      period={data.period}
      cardRadius={cardRadius}
      loadState={loadState}
      onRetry={onRetry}
      loadingLayout={loadingLayout}
      loadingRows={loadingRows}
    />
  );
}

function ReadyCompositionRingCard({
  data,
  size,
  theme,
  digits = 0,
  maxParts,
  layout = 'auto',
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
        layout: compositionPieLayout(layout),
        tone: layout === 'focus' ? 'focus' : 'soft',
        cornerRadius: 32,
        thickness: ringThickness,
        spacing: 4,
        digits,
        maxSlices: visibleParts(maxParts),
      }}
    />
  );
}
