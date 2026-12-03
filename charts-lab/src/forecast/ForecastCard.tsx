import { useMemo } from 'react';
import { LineChart, type LineChartProps } from '@chart-lab/charts/line';
import { formatNumber, formatSigned, periodTitle, shortMonthLabel, withUnitText } from '@chart-lab/charts/format';
import { dataPaint, type ThemeName } from '@chart-lab/charts/theme';
import { buildForecastRows, type ForecastData } from '../../charts/forecast-model.js';
import { lineCardChartProps, type LineCardAppearance } from '../line/appearance';
import { Big, Layout, LineCardState, NB, T, Tone, capStyle, pctText, smallStyle, usePick, type LineCardSize } from '../line/card';
import type { ChartLoadProps } from '#chart-card-state';

export type { ForecastData } from '../../charts/forecast-model.js';
export type ForecastAppearance = Partial<LineCardAppearance>;

export interface ForecastCardProps extends ChartLoadProps {
  data: ForecastData;
  size?: LineCardSize;
  theme: ThemeName;
  cardRadius?: number;
  appearance?: ForecastAppearance;
  motion?: boolean;
}

function planStatus(value: number | null, plan: number | null, future: boolean) {
  if (value === null) return future ? 'Нет прогноза' : 'Нет факта';
  if (plan === null) return 'Нет плана';
  if (plan === 0) return 'Нулевой план';
  const done = (value / plan) * 100;
  if (!Number.isFinite(done)) return 'Процент недоступен';
  return <Tone value={value - plan}>{pctText(done)} плана</Tone>;
}

export function ForecastCard({ loadState = 'ready', onRetry, ...props }: ForecastCardProps) {
  if (loadState === 'ready') return <ReadyForecastCard {...props} />;
  const { data, theme, size, cardRadius } = props;
  return <LineCardState title={data.title} year={data.year} theme={theme} size={size} cardRadius={cardRadius} loadState={loadState} onRetry={onRetry} />;
}

function ReadyForecastCard({ data, size = 's', theme, cardRadius, appearance, motion }: ForecastCardProps) {
  // Recharts считает новый массив новыми данными и заново рисует линии.
  const { rows, chartRows, showForecast } = useMemo(() => {
    const rows = buildForecastRows(data);
    const showForecast = rows.some(({ month, fc }) => month > data.currentMonth && fc !== null);
    const chartRows = rows.map((row) => ({ ...row, label: shortMonthLabel(row.month) }));
    return { rows, chartRows, showForecast };
  }, [data]);
  const accent = dataPaint(theme, 'data-blue');
  const series = useMemo<LineChartProps['series']>(() => {
    const items: LineChartProps['series'] = [
      { key: 'fact', label: data.actualLabel ?? 'Факт', color: accent },
      { key: 'plan', label: 'План', color: T.ink, dash: '3 4' },
    ];
    if (showForecast) items.push({ key: 'fc', label: 'Прогноз', color: accent, dash: '1 6', forecast: true });
    return items;
  }, [accent, data.actualLabel, showForecast]);

  const now = rows.findIndex(({ month }) => month === data.currentMonth);
  const { sel, onHover, onSelect } = usePick(Math.max(0, now), rows.length - 1);
  const selected = rows[sel];
  const future = selected.month > data.currentMonth;
  const value = future ? selected.fc : selected.fact;
  const forecast = future && value !== null;
  const month = periodTitle(chartRows[sel].label);
  const num = value === null ? '—' : `${forecast ? '≈' + NB : ''}${formatNumber(value)}`;
  const unit = value === null ? undefined : data.unit;
  const status = planStatus(value, selected.plan, future);
  const delta = value !== null && selected.plan !== null ? value - selected.plan : null;

  const december = rows[rows.length - 1];
  const yearEndForecast = showForecast && december.month > data.currentMonth ? december.fc : null;
  const yearEndDelta = yearEndForecast !== null && december.plan !== null ? yearEndForecast - december.plan : null;

  return (
    <Layout
      size={size}
      cardRadius={cardRadius}
      theme={theme}
      year={data.year}
      title={data.title}
      solidBackground
      chart={(height) => (
        <LineChart
          title={data.title}
          data={chartRows}
          categoryKey="label"
          series={series}
          height={height}
          {...lineCardChartProps(theme, appearance, motion)}
          currentIndex={now}
          selectedIndex={sel}
          onHover={onHover}
          onSelect={onSelect}
          selectedMark="dot"
          isolatedDots
          valuePad={[0.25, 0.08]}
          planStartLabel={rows[0].plan !== null}
          endCompare={yearEndForecast !== null && december.plan !== null}
        />
      )}
      num={num}
      unit={unit}
      cap={<>{forecast ? 'прогноз' : month} · {status}</>}
      side={
        <>
          <div style={capStyle}>{forecast ? `${month}, прогноз` : `${month} ${data.year}`}</div>
          <Big value={num} unit={unit} size={40} />
          <div style={capStyle}>{status}</div>
          {delta !== null && Number.isFinite(delta) && (
            <div style={smallStyle}>{withUnitText(formatSigned(delta), data.unit)} к{NB}плану</div>
          )}
          {!future && yearEndForecast !== null && (
            <div style={{ ...smallStyle, marginTop: 6 }}>
              В{NB}декабре прогноз {formatNumber(yearEndForecast)}
              {december.plan !== null && `, план ${formatNumber(december.plan)}`}
              {yearEndDelta !== null && Number.isFinite(yearEndDelta) && (
                <>{', '}<Tone value={yearEndDelta}>{formatSigned(yearEndDelta)}</Tone></>
              )}
            </div>
          )}
        </>
      }
    />
  );
}
