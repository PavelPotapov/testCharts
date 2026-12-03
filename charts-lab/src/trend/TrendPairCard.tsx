import { useEffect, useMemo, useState, type CSSProperties, type ReactNode } from 'react';
import { CardSkeletonBlock, ChartCardState, ChartPlotSkeleton, type ChartLoadProps } from '#chart-card-state';
import { LineChart, type LineChartProps } from '@chart-lab/charts/line';
import { formatNumber, formatSigned, withUnitText } from '@chart-lab/charts/format';
import { chartThemes, dataPaint, type ThemeName } from '@chart-lab/charts/theme';
import sdds from '@sddsjs/sdds_finai/css/sdds_finai_default.module.css';
import { defaultCardRadius } from '../../charts/core/card-radius.js';
import './card.css';

export interface TrendPairSeries {
  name: string;
  color?: string;
}

export interface TrendPairPoint {
  /** Стабильный уникальный идентификатор периода. Подписи могут совпадать. */
  id: string;
  label: string;
  values: readonly [number | null, number | null];
}

export interface TrendPairData {
  title: string;
  shortTitle?: string;
  period?: string;
  unit: string;
  series: readonly [TrendPairSeries, TrendPairSeries];
  /** Порядок на оси. Первый период задаёт базу сравнения, последний выбран по умолчанию. */
  points: readonly TrendPairPoint[];
}

export type TrendPairSize = 's' | 'm' | 'l';

export interface TrendPairAppearance {
  stroke?: number;
  curve?: 'straight' | 'smooth';
  glow?: number;
}

export interface TrendPairCardProps extends ChartLoadProps {
  data: TrendPairData;
  size: TrendPairSize;
  theme: ThemeName;
  cardRadius?: number;
  appearance?: TrendPairAppearance;
  motion?: boolean;
}

const seriesKeys = ['first', 'second'] as const;
const defaultColors = ['data-blue', 'data-orchid'] as const;
const chartHeight: Record<TrendPairSize, number> = { s: 112, m: 190, l: 300 };

function finite(value: number | null): number | null {
  return value !== null && Number.isFinite(value) ? value : null;
}

function roundToTenth(value: number) {
  return Math.abs(value) <= Number.MAX_VALUE / 10 ? Math.round(value * 10) / 10 : value;
}

function readout(value: number | null, base: number | null, baseLabel: string, unit: string, size: TrendPairSize) {
  if (value === null) return { primary: '—', status: 'Нет значения' };
  const current = formatNumber(value);
  if (base === null) return { primary: current, primaryUnit: unit, status: 'Нет базы' };
  const delta = value - base;
  if (!Number.isFinite(delta)) return { primary: current, primaryUnit: unit, status: 'Разница недоступна' };

  const absolute = formatSigned(roundToTenth(delta));
  const detail = withUnitText(absolute, unit);
  const percent = base === 0 ? null : finite((delta / base) * 100);
  const relative = percent === null ? null : `${formatSigned(roundToTenth(percent))}%`;
  const tone = delta >= 0 ? 'positive' : 'negative';
  const unavailable = base === 0 ? 'Нулевая база' : 'Процент недоступен';

  if (size === 'l') {
    return {
      primary: current,
      primaryUnit: unit,
      status: relative === null ? detail : `${relative} · ${detail}`,
      context: relative === null ? ` · ${unavailable}` : '',
      detailTone: delta === 0 ? undefined : tone,
    };
  }

  const context = baseLabel ? ` с\u00a0${baseLabel}` : '';
  if (relative === null) {
    return {
      primary: absolute,
      primaryUnit: unit,
      status: unavailable,
      title: detail + context,
      primaryTone: tone,
    };
  }

  return {
    primary: relative,
    status: detail,
    context,
    detailTone: tone,
  };
}

function TrendPairFrame({ data, size, theme, cardRadius = defaultCardRadius, period, children }: Pick<TrendPairCardProps, 'data' | 'size' | 'theme' | 'cardRadius'> & {
  period?: string;
  children: ReactNode;
}) {
  const title = size === 's' ? data.shortTitle ?? data.title : data.title;
  const style = { '--trend-pair-accent': dataPaint(theme, 'data-blue'), borderRadius: cardRadius } as CSSProperties;
  return (
    <article className={`trend-pair-card ${sdds[theme]}`} data-slot={size} style={style}>
      <header className="trend-pair-head">
        <h4 title={data.title}>{title}</h4>
        {period && (
          <span className="trend-pair-chip" title={period}>
            <span>{period}</span>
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

export function TrendPairCard({ loadState = 'ready', onRetry, ...props }: TrendPairCardProps) {
  if (loadState === 'ready') return <ReadyTrendPairCard {...props} />;
  const { data, size, theme, cardRadius } = props;
  return (
    <TrendPairFrame data={data} size={size} theme={theme} cardRadius={cardRadius} period={data.period}>
      <ChartCardState loadState={loadState} onRetry={onRetry} layout="trend" size={size}>
        <ChartPlotSkeleton height={chartHeight[size]} size={size}>
          <div className="chart-state-pair">
            {[0, 1].map((series) => (
              <div key={series} className="chart-state-readout" data-skeleton-part="series-summary">
                <CardSkeletonBlock height={size === 's' ? 22 : 30} width="72%" />
              </div>
            ))}
          </div>
        </ChartPlotSkeleton>
      </ChartCardState>
    </TrendPairFrame>
  );
}

function ReadyTrendPairCard({ data, size, theme, cardRadius, appearance, motion = true }: TrendPairCardProps) {
  const [hoveredId, setHoveredId] = useState<string>();
  const [pinnedId, setPinnedId] = useState<string>();
  const { rows, indexById } = useMemo(() => {
    const indexById = new Map<string, number>();
    const rows = data.points.map((point, index) => {
      indexById.set(point.id, index);
      return {
        pointId: point.id,
        dateLabel: point.label,
        first: finite(point.values[0]),
        second: finite(point.values[1]),
      };
    });
    return { rows, indexById };
  }, [data.points]);

  useEffect(() => {
    setHoveredId((id) => id !== undefined && indexById.has(id) ? id : undefined);
    setPinnedId((id) => id !== undefined && indexById.has(id) ? id : undefined);
  }, [indexById]);

  const series = useMemo<LineChartProps['series']>(() => seriesKeys.map((key, index) => ({
    key,
    label: data.series[index].name,
    color: data.series[index].color ?? dataPaint(theme, defaultColors[index]),
  })), [data.series, theme]);
  const hoverIndex = hoveredId === undefined ? undefined : indexById.get(hoveredId);
  const pinIndex = pinnedId === undefined ? undefined : indexById.get(pinnedId);
  const selectedIndex = hoverIndex ?? pinIndex ?? rows.length - 1;
  const selected = rows[selectedIndex];
  const baseline = rows[0];

  return (
    <TrendPairFrame data={data} size={size} theme={theme} cardRadius={cardRadius} period={data.period}>
      <div className="trend-pair-body">
        <div className="trend-pair-plot">
          {selected ? (
            <LineChart
              title={data.title}
              data={rows}
              categoryKey="dateLabel"
              series={series}
              height={chartHeight[size]}
              chartTheme={chartThemes[theme]}
              motion={{ enabled: motion, duration: 700 }}
              tooltip={{ enabled: false }}
              grid={false}
              axes={{ yVisible: false, fontSize: 12 }}
              strokeWidth={appearance?.stroke ?? 2}
              curve={appearance?.curve === 'smooth' ? 'monotone' : 'linear'}
              lastDot={false}
              dots={false}
              glow={appearance?.glow ?? 0.5}
              lineGlow={false}
              labelChip
              tickMode="skip"
              tickEvery={rows.length > 5 ? Math.ceil(rows.length / 5) : undefined}
              animationKey="pointId"
              selectedIndex={selectedIndex}
              onHover={(index) => setHoveredId(index === undefined ? undefined : rows[index]?.pointId)}
              onSelect={(_, index) => setPinnedId(rows[index]?.pointId)}
              selectedMark="dot"
              tail
            />
          ) : <div className="trend-pair-empty" style={{ height: chartHeight[size] }}>Нет данных</div>}
        </div>
        <div className="trend-pair-readout">
          {selected && (
            <div className="trend-pair-readout-head">
              <div className="trend-pair-period" title={selected.dateLabel}>{selected.dateLabel}</div>
              {size === 'l' && baseline?.dateLabel && (
                <div className="trend-pair-baseline" title={`Изменение с ${baseline.dateLabel}`}>
                  Изменение с&nbsp;{baseline.dateLabel}
                </div>
              )}
            </div>
          )}
          <div className="trend-pair-series-list">
            {seriesKeys.map((key, index) => {
              const { label, color } = series[index];
              const { primary, primaryUnit, primaryTone, status, title, context = '', detailTone } = readout(
                selected?.[key] ?? null, baseline?.[key] ?? null, baseline?.dateLabel ?? '', data.unit, size,
              );
              return (
                <div className="trend-pair-series" key={key}>
                  <div className="trend-pair-series-name" title={label}>
                    <span aria-hidden="true" style={{ backgroundColor: color }} />
                    <span>{label}</span>
                  </div>
                  <div className="trend-pair-value" data-tone={primaryTone} title={title ?? withUnitText(primary, primaryUnit)}>
                    <span>{primary}</span>
                    {primaryUnit && <small>{withUnitText('', primaryUnit)}</small>}
                  </div>
                  <div className="trend-pair-detail" title={status + context}>
                    <span data-tone={detailTone}>{status}</span>
                    {size !== 's' && context}
                  </div>
                </div>
              );
            })}
          </div>
        </div>
        <span className="trend-pair-open" aria-hidden="true">
          <svg width="14" height="14" viewBox="0 0 16 16">
            <path d="M3 8h10M9 4l4 4-4 4" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
          </svg>
        </span>
      </div>
    </TrendPairFrame>
  );
}
