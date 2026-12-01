import { useMemo, useState } from 'react';
import { LineChart, type LineChartProps } from '@chart-lab/charts/line';
import { formatNumber, formatSigned, periodTitle } from '@chart-lab/charts/format';
import { months } from '../data/monthly';
import { lineVariantOptions, type LineCardSize, type LineDatasetId, type LineLook } from './variant-options';
import { changeDatasets, channelDatasets, rangeDatasets } from './variant-data';
import { trendDemoMotionEnabled } from '../trend/demo-data';
import { Big, Layout, NB, T, Tone, capStyle, pctText, smallStyle, usePick } from './card';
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

// Порядок цветов рядов, выбор дизайнера 29.11: синий, орхидея, фуксия, весна
const DATA = [
  'var(--data-blue, #199AF0)',
  'var(--data-orchid, #C46BFF)',
  'var(--data-fuchsia-minor, #F391E2)',
  'var(--data-spring, #93E006)',
];
const signedPct = (v: number) => formatSigned(Math.round(v)) + '%';

type Row = LineChartProps['data'][number];
type Series = LineChartProps['series'];

/* ---------- Подписи у концов линий: продажи по каналам, в сумме продажи ---------- */

export function EndsCard({ look, size = 's', dataset = 'original' }: LineCardProps) {
  const sample = channelDatasets[dataset];
  const title = lineVariantOptions.ends.datasets[dataset];
  const now = sample.series[0].values.length - 1;
  const rows = useMemo<Row[]>(
    () => months.slice(0, now + 1).map((month, i) => ({
      month,
      ...Object.fromEntries(sample.series.map((s) => [s.key, s.values[i]])),
    })),
    [sample, now]
  );
  const series = useMemo<Series>(
    () => sample.series.map((s, i) => ({ key: s.key, label: s.label, color: DATA[i] })),
    [sample]
  );
  const totalOf = (i: number) => sample.series.reduce((sum, s) => sum + s.values[i], 0);
  const [hover, setHover] = useState<string>();
  const [pin, setPin] = useState<string>();
  const ser = sample.series.find((s) => s.key === (hover ?? pin));
  const v = ser ? ser.values[now] : totalOf(now);
  const from = ser ? ser.values[0] : totalOf(0);
  const chg = (v / from - 1) * 100;
  const who = ser?.label ?? 'все каналы';
  return (
    <Layout
      size={size}
      year={YEAR}
      theme={look.theme}
      title={title}
      short={sample.shortTitle}
      chart={(height) => (
        <LineChart
          title={title}
          data={rows}
          categoryKey="month"
          series={series}
          height={height}
          {...lineCardChartProps(look.theme, look, motion)}
          strokeWidth={look.stroke * 0.85}
          areaFill={0}
          currentIndex={now}
          valuePad={[0.08, 0.06]}
          highlight={ser?.key}
          onHighlight={(key, click) => (click ? setPin((p) => (p === key ? undefined : key)) : setHover(key))}
          seriesLabels={size === 's' ? 'even' : 'spread'}
          seriesLabelWidth={dataset === 'alternate' ? 120 : undefined}
        />
      )}
      num={formatNumber(v)}
      unit={sample.unit}
      cap={
        <>
          {who} · <Tone value={chg}>{signedPct(chg)}</Tone> с{NB}января
        </>
      }
      side={
        <>
          <div style={capStyle}>
            {full[now]}, {who}
          </div>
          <Big value={formatNumber(v)} unit={sample.unit} size={40} />
          <div style={capStyle}>
            <Tone value={chg}>{signedPct(chg)}</Tone> с{NB}января
          </div>
          {ser && <div style={smallStyle}>{pctText((v / totalOf(now)) * 100)} {sample.shareLabel}</div>}
        </>
      }
    />
  );
}

/* ---------- От начала года, как котировки ---------- */

export function QuotesCard({ look, size = 's', dataset = 'original' }: LineCardProps) {
  const sample = changeDatasets[dataset];
  const title = lineVariantOptions.change.datasets[dataset];
  const now = Math.max(0, Math.min(look.now, sample.values.length - 1));
  const rows = useMemo<Row[]>(
    () => months.slice(0, now + 1).map((month, i) => ({ month, fact: sample.values[i] })),
    [sample, now]
  );
  const series = useMemo<Series>(() => [{ key: 'fact', label: sample.label, color: T.accent }], [sample.label]);
  const p = usePick(now, now);
  const b = sample.values[0];
  const f = sample.values[p.sel];
  const up = f >= b;
  const color = up ? T.green : T.red;
  const chg = (f / b - 1) * 100;
  return (
    <Layout
      size={size}
      year={YEAR}
      theme={look.theme}
      title={title}
      color={color}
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
          valuePad={[0.35, 0.08]}
          baseline={{ value: b, label: `Уровень января, ${formatNumber(b)}`, up: T.green, down: T.red }}
        />
      )}
      num={formatNumber(f)}
      unit={sample.unit}
      cap={
        <>
          {full[p.sel]} · <Tone value={f - b}>{formatSigned(f - b)} к{NB}январю</Tone>
        </>
      }
      side={
        <>
          <div style={capStyle}>
            {full[p.sel]} {YEAR}
          </div>
          <Big value={formatNumber(f)} unit={sample.unit} size={40} />
          <div style={capStyle}>
            <Tone value={f - b}>
              {formatSigned(f - b)} {sample.unit} к{NB}январю
            </Tone>
          </div>
          <div style={smallStyle}>
            в{NB}январе {formatNumber(b)}, {f === b ? 'без изменений' : `${up ? 'рост' : 'спад'}${NB}${pctText(Math.abs(chg))}`}
          </div>
        </>
      }
    />
  );
}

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
