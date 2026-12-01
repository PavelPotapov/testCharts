import { useMemo } from 'react';
import { LineChart, type LineChartProps } from '@chart-lab/charts/line';
import { formatNumber, formatSigned, periodTitle } from '@chart-lab/charts/format';
import { months } from '../data/monthly';
import { lineVariantOptions, type LineCardSize, type LineDatasetId, type LineLook } from './variant-options';
import { rangeDatasets } from './variant-data';
import { trendDemoMotionEnabled } from '../trend/demo-data';
import { Big, Layout, NB, T, capStyle, smallStyle, usePick } from './card';
import { lineCardChartProps } from './appearance';

export interface LineCardProps {
  look: LineLook;
  size?: LineCardSize;
  dataset?: LineDatasetId;
}

// ?motion=0 в адресе: без анимации, чтобы проверить готовый вид в скрытом окне браузера
const motion = trendDemoMotionEnabled();
const YEAR = 2026;
const full = months.map(periodTitle);

type Row = LineChartProps['data'][number];
type Series = LineChartProps['series'];

/* ---------- Узкий диапазон: численность, шкала по данным ---------- */

export function RangeCard({ look, size = 's', dataset = 'original' }: LineCardProps) {
  const sample = rangeDatasets[dataset];
  const title = lineVariantOptions.scale.datasets[dataset];
  const now = sample.values.length - 1;
  const rows = useMemo<Row[]>(() => months.map((month, i) => ({ month, head: sample.values[i] ?? null })), [sample]);
  const series = useMemo<Series>(() => [{ key: 'head', label: sample.label, color: T.accent }], [sample.label]);
  const p = usePick(now, now);
  const v = sample.values[p.sel];
  const monthlyChange = p.sel === 0
    ? 'Нет данных за декабрь'
    : `${formatSigned(v - sample.values[p.sel - 1])} за${NB}месяц`;
  return (
    <Layout
      size={size}
      year={YEAR}
      theme={look.theme}
      title={title}
      chart={(height) => (
        <LineChart
          title={title}
          data={rows}
          categoryKey="month"
          series={series}
          height={height}
          {...lineCardChartProps(look.theme, look, motion)}
          currentIndex={now}
          selectedIndex={p.sel}
          onHover={p.onHover}
          onSelect={p.onSelect}
          selectedMark="dot"
          valuePad={[0.45, 0.1]}
          rangeLines
        />
      )}
      num={formatNumber(v)}
      unit={sample.unit}
      cap={
        <>
          {full[p.sel]} · {monthlyChange}
        </>
      }
      side={
        <>
          <div style={capStyle}>
            {full[p.sel]} {YEAR}
          </div>
          <Big value={formatNumber(v)} unit={sample.unit} size={32} />
          <div style={capStyle}>
            {monthlyChange}
          </div>
          <div style={smallStyle}>
            {formatSigned(v - sample.values[0])} с{NB}января
          </div>
        </>
      }
    />
  );
}
