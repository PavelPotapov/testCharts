import { useMemo, useState, type CSSProperties, type ReactNode } from 'react';
import { CardSkeletonBlock, ChartCardState, ChartPlotSkeleton, type ChartLoadProps, type ChartLoadState } from '#chart-card-state';
import { AreaChart, type AreaChartProps } from '@chart-lab/charts/area';
import { formatNumber, formatSigned, withUnitText } from '@chart-lab/charts/format';
import { chartColors, chartThemes, type ThemeName } from '@chart-lab/charts/theme';
import sdds from '@sddsjs/sdds_finai/css/sdds_finai_default.module.css';
import { defaultCardRadius } from '../../charts/core/card-radius.js';
import { defaultAreaAppearance, type AreaAppearance } from './look';
import { buildGapRows, buildPaceRows, type GapAreaData, type PaceAreaData } from '../../charts/core/area-plan';
import './card.css';

export type { GapAreaData, PaceAreaData } from '../../charts/core/area-plan';
export const areaSizes = ['s', 'm', 'l'] as const;
export type AreaSize = (typeof areaSizes)[number];

interface AreaCardOptions extends ChartLoadProps {
  size: AreaSize;
  theme: ThemeName;
  cardRadius?: number;
  appearance?: Partial<AreaAppearance>;
  motion?: boolean;
}

export interface PaceAreaCardProps extends AreaCardOptions {
  data: PaceAreaData;
  /** Округлить показанное отклонение до целого, как на финансовом дашборде. */
  wholeDeviation?: boolean;
}

export interface GapAreaCardProps extends AreaCardOptions {
  data: GapAreaData;
}

type Tone = 'positive' | 'negative' | 'accent';
type Readout = {
  value: string | null;
  status: string;
  detail?: string;
  compactStatus?: string;
  tone?: Tone;
};
type AreaPeriod = { month: number; fullLabel: string };
type Plot = Pick<AreaChartProps, 'data' | 'series' | 'deviation' | 'gap'>;

const chartHeight: Record<AreaSize, number> = { s: 132, m: 186, l: 322 };
const text = 'var(--text-primary)';
const green = 'var(--data-green)';
const red = 'var(--data-red)';

function comparisonTone(value: number, formatted: string): Tone {
  if (formatted === '0') return 'accent';
  return value > 0 ? 'positive' : 'negative';
}

function AreaCardFrame({
  size,
  theme,
  cardRadius = defaultCardRadius,
  appearance,
  title,
  year,
  children,
}: AreaCardOptions & { title: string; year?: number; children: ReactNode }) {
  const glow = appearance?.glow ?? defaultAreaAppearance.glow;
  const style = {
    borderRadius: cardRadius,
    '--area-accent': chartColors(theme, true).actual,
    '--area-glow': `${Math.round(glow * 26)}%`,
  } as CSSProperties;
  return (
    <article className={`av-card ${sdds[theme]}`} data-slot={size} style={style}>
      <header className="av-card-head">
        <h4 className="av-title" title={title}>{title}</h4>
        {year !== undefined && (
          <span className="av-card-year">
            {year}
            <svg width="10" height="10" viewBox="0 0 10 10" aria-hidden="true">
              <path d="M2 3.5 5 6.5 8 3.5" fill="none" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" />
            </svg>
          </span>
        )}
      </header>
      {children}
    </article>
  );
}

function AreaCardState({ loadState, onRetry, ...options }: AreaCardOptions & {
  title: string;
  year: number;
  loadState: Exclude<ChartLoadState, 'ready'>;
}) {
  return (
    <AreaCardFrame {...options}>
      <ChartCardState loadState={loadState} onRetry={onRetry} layout="area" size={options.size}>
        <ChartPlotSkeleton height={chartHeight[options.size]} size={options.size}>
          <CardSkeletonBlock height={options.size === 's' ? 28 : 36} width="64%" part="value" />
        </ChartPlotSkeleton>
      </ChartCardState>
    </AreaCardFrame>
  );
}

function AreaCard<Period extends AreaPeriod>({
  size,
  theme,
  cardRadius,
  appearance,
  motion = true,
  title,
  unit,
  year,
  currentMonth,
  rows,
  plot,
  empty,
  readout,
}: AreaCardOptions & {
  title: string;
  unit: string;
  year: number;
  currentMonth: number;
  rows: readonly Period[];
  plot: Plot | null;
  empty: string;
  readout: (row: Period) => Readout;
}) {
  const [pinnedMonth, setPinnedMonth] = useState<number>();
  const [hoveredMonth, setHoveredMonth] = useState<number>();
  const currentIndex = Math.max(0, rows.findIndex((row) => row.month === currentMonth));
  const activeMonth = hoveredMonth ?? pinnedMonth ?? rows[currentIndex].month;
  const selectedIndex = rows.findIndex((row) => row.month === activeMonth);
  const selected = rows[selectedIndex];
  const { value, status, detail, compactStatus = status, tone } = readout(selected);
  const { curve, stroke, fill } = { ...defaultAreaAppearance, ...appearance };

  return (
    <AreaCardFrame title={title} year={year} size={size} theme={theme} cardRadius={cardRadius} appearance={appearance}>
      <div className="av-card-body">
        <div className="av-card-plot">
          {plot ? (
            <AreaChart
              {...plot}
              title={title}
              categoryKey="label"
              chartTheme={chartThemes[theme]}
              height={chartHeight[size]}
              grid={size === 'l'}
              motion={{ enabled: motion, duration: 700 }}
              curve={curve === 'smooth' ? 'monotone' : 'linear'}
              strokeWidth={stroke}
              opacity={fill}
              currentIndex={currentIndex}
              selectedIndex={selectedIndex}
              selectMissingPeriods
              onSelect={(index) => setPinnedMonth(rows[index]?.month)}
              onHover={(index) => setHoveredMonth(index === undefined ? undefined : rows[index]?.month)}
            />
          ) : <div className="av-card-empty">{empty}</div>}
        </div>
        <div className="av-card-readout">
          <span className="av-card-period" title={`${selected.fullLabel} ${year}`}>{selected.fullLabel} {year}</span>
          <div className="av-card-value" title={value === null ? undefined : withUnitText(value, unit)}>
            <span>{value ?? '—'}</span>
            {value !== null && unit && <small>{withUnitText('', unit)}</small>}
          </div>
          <span className="av-card-status" title={status}>
            <span data-tone={tone}>{status}</span>
          </span>
          <span className="av-card-status av-card-compact-status" title={[selected.fullLabel, status, detail].filter(Boolean).join(', ')}>
            <span>{selected.fullLabel}</span>{' '}
            <span data-tone={tone}>{compactStatus}</span>
          </span>
          {detail && <span className="av-card-detail" title={detail}>{detail}</span>}
        </div>
        <span className="av-card-open" aria-hidden="true">
          <svg width="14" height="14" viewBox="0 0 16 16">
            <path d="M3 8h10M9 4l4 4-4 4" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
          </svg>
        </span>
      </div>
    </AreaCardFrame>
  );
}

export function PaceAreaCard({ loadState = 'ready', onRetry, ...props }: PaceAreaCardProps) {
  return loadState === 'ready'
    ? <ReadyPaceAreaCard {...props} />
    : <AreaCardState {...props} title={props.data.title} year={props.data.year} loadState={loadState} onRetry={onRetry} />;
}

function ReadyPaceAreaCard({ data, wholeDeviation = false, ...options }: PaceAreaCardProps) {
  const rows = useMemo(() => buildPaceRows(data), [data]);
  const chartData = useMemo(() => rows.map(({ label, gap }) => ({ label, gap })), [rows]);
  const plot: Plot | null = rows.some(({ gap }) => gap !== null) ? {
    data: chartData,
    series: [{ key: 'gap', label: 'Отклонение от темпа', color: green }],
    deviation: { positive: green, negative: red },
  } : null;

  return (
    <AreaCard
      {...options}
      key={data.year}
      title={data.title}
      unit={data.unit}
      year={data.year}
      currentMonth={data.currentMonth}
      rows={rows}
      plot={plot}
      empty="Нет данных для расчёта темпа"
      readout={({ actual, cumulative, gap }) => {
        if (cumulative === null) {
          return {
            value: null,
            status: actual === null ? 'Нет факта' : 'Нет накопленного факта',
            compactStatus: actual === null ? undefined : 'Нет накопления',
            detail: actual === null ? undefined : 'Факт за месяц есть, накопление недоступно',
          };
        }
        if (gap === null) {
          return {
            value: null,
            status: Number.isFinite(data.annualPlan) ? 'Отклонение недоступно' : 'Нет годового плана',
            detail: `накоплено ${withUnitText(formatNumber(cumulative), data.unit)}`,
          };
        }
        const value = formatSigned(wholeDeviation ? Math.round(gap) : gap);
        const tone = comparisonTone(gap, value);
        const status = {
          accent: 'идём по\u00a0плану',
          positive: 'опережаем план',
          negative: 'отстаём от\u00a0плана',
        }[tone];
        return {
          value,
          status,
          tone,
          detail: `накоплено ${formatNumber(cumulative)} из\u00a0${formatNumber(data.annualPlan)}`,
        };
      }}
    />
  );
}

export function GapAreaCard({ loadState = 'ready', onRetry, ...props }: GapAreaCardProps) {
  return loadState === 'ready'
    ? <ReadyGapAreaCard {...props} />
    : <AreaCardState {...props} title={props.data.title} year={props.data.year} loadState={loadState} onRetry={onRetry} />;
}

function ReadyGapAreaCard({ data, ...options }: GapAreaCardProps) {
  const rows = useMemo(() => buildGapRows(data), [data]);
  const chartData = useMemo(() => rows.map(({ label, actual, plan }) => ({ label, actual, plan })), [rows]);
  const plot: Plot | null = rows.some(({ actual, plan }) => actual !== null || plan !== null) ? {
    data: chartData,
    series: [
      { key: 'actual', label: 'Факт', color: chartColors(options.theme, true).actual },
      { key: 'plan', label: 'План', color: text, dash: '3 4' },
    ],
    gap: { fact: 'actual', plan: 'plan', positive: green, negative: red },
  } : null;

  return (
    <AreaCard
      {...options}
      key={data.year}
      title={data.title}
      unit={data.unit}
      year={data.year}
      currentMonth={data.currentMonth}
      rows={rows}
      plot={plot}
      empty={'Нет факта и\u00a0плана'}
      readout={({ actual, plan, delta, percent }) => {
        if (actual === null) {
          const planDetail = plan === null ? undefined : `план ${withUnitText(formatNumber(plan), data.unit)}`;
          return {
            value: null,
            status: 'Нет факта',
            compactStatus: planDetail,
            detail: planDetail,
          };
        }
        const value = formatNumber(actual);
        if (delta === null) return { value, status: plan === null ? 'Нет плана' : 'Разница недоступна' };
        const difference = formatSigned(delta);
        const absolute = `${withUnitText(difference, data.unit)} к\u00a0плану`;
        const tone = comparisonTone(delta, difference);
        if (percent === null) return { value, status: absolute, tone };
        return {
          value,
          status: `${formatNumber(Math.round(percent) || 0)}% плана`,
          detail: absolute,
          tone,
        };
      }}
    />
  );
}
