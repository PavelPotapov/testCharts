import { useEffect, useMemo, useState } from 'react';
import { exactPeriodTitle, formatNumber, formatSigned } from '@chart-lab/charts/format';
import { LineChart, type LineChartProps } from '@chart-lab/charts/line';
import type { ThemeName } from '@chart-lab/charts/theme';
import { lineCardChartProps, type LineCardAppearance } from '../line/appearance';
import { Big, Layout, LineCardState, NB, Tone, capStyle, pctText, smallStyle, type LineCardSize } from '../line/card';
import type { ChartLoadProps } from '#chart-card-state';

export interface EndLabelsData {
  title: string;
  shortTitle?: string;
  year: number;
  unit: string;
  /** Первый период задаёт базу сравнения, последний считается текущим. */
  periods: readonly string[];
  series: readonly {
    /** Уникальный идентификатор ряда, сохраняется при перестановке. */
    id: string;
    label: string;
    values: readonly (number | null)[];
    color?: string;
  }[];
  totalLabel?: string;
  shareLabel?: string;
  comparisonLabel?: string;
}

export interface EndLabelsCardProps extends ChartLoadProps {
  data: EndLabelsData;
  size?: LineCardSize;
  theme: ThemeName;
  cardRadius?: number;
  appearance?: Partial<Pick<LineCardAppearance, 'curve' | 'stroke' | 'ticks'>>;
  motion?: boolean;
}

const defaultColors = [
  'var(--data-blue, #199AF0)',
  'var(--data-orchid, #C46BFF)',
  'var(--data-fuchsia-minor, #F391E2)',
  'var(--data-spring, #93E006)',
];

type Row = LineChartProps['data'][number];

function finite(value: unknown): number | null {
  return typeof value === 'number' && Number.isFinite(value) ? value : null;
}

function chartKey(id: string) {
  // Recharts трактует точки и скобки в ключах как путь к вложенному полю.
  return `series_${id.replace(/[^A-Za-z0-9]/gu, (char) => `_${char.codePointAt(0)!.toString(16)}_`)}`;
}

function totalOf(values: readonly (number | null)[]) {
  if (!values.length) return null;
  let total = 0;
  for (const value of values) {
    if (value === null) return null;
    total += value;
  }
  return finite(total);
}

export function EndLabelsCard({ loadState = 'ready', onRetry, ...props }: EndLabelsCardProps) {
  if (loadState === 'ready') return <ReadyEndLabelsCard {...props} />;
  const { data, theme, size, cardRadius } = props;
  return <LineCardState title={data.title} shortTitle={data.shortTitle} year={data.year} theme={theme} size={size} cardRadius={cardRadius} loadState={loadState} onRetry={onRetry} />;
}

function ReadyEndLabelsCard({ data, size = 's', theme, cardRadius, appearance, motion }: EndLabelsCardProps) {
  const [hoveredId, setHoveredId] = useState<string>();
  const [pinnedId, setPinnedId] = useState<string>();
  const series = useMemo(() => data.series.map(({ id, label, color }, index) => ({
    id,
    key: chartKey(id),
    label,
    color: color ?? defaultColors[index % defaultColors.length],
  })), [data.series]);
  const rows = useMemo<Row[]>(() => data.periods.map((period, index) => ({
    period,
    ...Object.fromEntries(series.map(({ key }, i) => [key, finite(data.series[i].values[index])])),
  })), [data.periods, data.series, series]);

  useEffect(() => {
    const ids = new Set(series.map(({ id }) => id));
    setHoveredId((id) => id !== undefined && ids.has(id) ? id : undefined);
    setPinnedId((id) => id !== undefined && ids.has(id) ? id : undefined);
  }, [series]);

  function highlight(key: string | undefined, click?: boolean) {
    const id = key === undefined ? undefined : series.find((item) => item.key === key)?.id;
    if (!click) setHoveredId(id);
    else if (id !== undefined) setPinnedId((pinned) => pinned === id ? undefined : id);
  }

  const selected = series.find(({ id }) => id === hoveredId) ?? series.find(({ id }) => id === pinnedId);
  const currentIndex = rows.length - 1;
  const current = rows[currentIndex];
  const currentValues = series.map(({ key }) => finite(current?.[key]));
  const total = totalOf(currentValues);
  const value = selected ? finite(current?.[selected.key]) : total;
  const base = selected ? finite(rows[0]?.[selected.key]) : totalOf(series.map(({ key }) => finite(rows[0]?.[key])));
  const change = value !== null && base !== null && base !== 0 ? finite((value - base) / Math.abs(base) * 100) : null;
  const share = selected && value !== null && total !== null && total > 0 && currentValues.every((v) => v !== null && v >= 0)
    ? value / total * 100
    : null;
  const hasReadings = rows.some((row) => series.some(({ key }) => row[key] !== null));
  const chartProps = lineCardChartProps(theme, appearance, motion);
  const period = data.periods[currentIndex];
  const currentLabel = exactPeriodTitle(period ?? '');
  const who = selected?.label ?? data.totalLabel ?? 'Итого';
  const readoutLabel = currentLabel ? `${currentLabel}, ${who}` : who;
  const num = value === null ? '—' : formatNumber(value);
  const unit = value === null ? undefined : data.unit;
  const comparisonLabel = (data.comparisonLabel ?? 'с начала периода').replace(/^с /, `с${NB}`);
  const comparison = change === null ? undefined : (
    <><Tone value={change}>{formatSigned(Math.round(change))}%</Tone>{comparisonLabel && ` ${comparisonLabel}`}</>
  );
  const status = value === null ? (hasReadings ? 'Нет значения' : 'Нет данных') : comparison;

  return (
    <Layout
      solidBackground
      size={size}
      cardRadius={cardRadius}
      year={data.year}
      theme={theme}
      title={data.title}
      short={data.shortTitle}
      chart={(height) => hasReadings ? (
        <LineChart
          title={data.title}
          data={rows}
          categoryKey="period"
          series={series}
          height={height}
          {...chartProps}
          strokeWidth={chartProps.strokeWidth * 0.85}
          areaFill={0}
          currentIndex={currentIndex}
          valuePad={[0.08, 0.06]}
          isolatedDots
          highlight={selected?.key}
          onHighlight={highlight}
          seriesLabels={size === 's' ? 'even' : 'spread'}
        />
      ) : <div style={{ height }} />}
      num={num}
      unit={unit}
      cap={hasReadings ? <>{who}{status && <> · {status}</>}</> : status}
      side={
        <>
          {hasReadings && (
            <div style={{ ...capStyle, overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }} title={readoutLabel}>
              {readoutLabel}
            </div>
          )}
          <Big value={num} unit={unit} size={40} />
          {status && <div style={capStyle}>{status}</div>}
          {share !== null && <div style={smallStyle}>{pctText(share)} {data.shareLabel ?? 'от суммы'}</div>}
        </>
      }
    />
  );
}
