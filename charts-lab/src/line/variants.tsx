import { useMemo, useState, type CSSProperties, type ReactNode } from 'react';
import { LineChart, type LineChartProps } from '@chart-lab/charts/line';
import { chartThemes } from '@chart-lab/charts/theme';
import { formatNumber, formatSigned, periodTitle } from '@chart-lab/charts/format';
import { months } from '../data/monthly';
import { lineVariantOptions, type LineCardSize, type LineDatasetId, type LineLook } from './variant-options';
import { changeDatasets, channelDatasets, forecastDatasets, rangeDatasets } from './variant-data';
import { trendDemoMotionEnabled } from '../trend/demo-data';

export interface LineCardProps {
  look: LineLook;
  size?: LineCardSize;
  dataset?: LineDatasetId;
}

const NB = ' ';
// ?motion=0 в адресе: без анимации, чтобы проверить готовый вид в скрытом окне браузера
const motion = trendDemoMotionEnabled();
const YEAR = 2026;
const full = months.map(periodTitle);

// Токены SDDS FinAI 0.2.1, число после запятой только запасное
const T = {
  ink: 'var(--text-primary, #13181BF5)',
  secondary: 'var(--text-secondary, #485056B0)',
  accent: 'var(--data-blue, #199AF0)',
  pos: 'var(--text-positive, #108E26)',
  neg: 'var(--text-negative, #E31227)',
  green: 'var(--data-green, #24B23E)',
  red: 'var(--data-red, #FF3D51)',
  card: 'var(--surface-transparent-card, #FFFFFF)',
  onDark: 'var(--on-dark-text-primary, #F2F5F8F5)',
};
// Порядок цветов рядов, выбор дизайнера 29.11: синий, орхидея, фуксия, весна
const DATA = [
  'var(--data-blue, #199AF0)',
  'var(--data-orchid, #C46BFF)',
  'var(--data-fuchsia-minor, #F391E2)',
  'var(--data-spring, #93E006)',
];
const mix = (color: string, pct: number) => `color-mix(in oklab, ${color} ${Math.round(pct)}%, transparent)`;
const pctText = (v: number) => formatNumber(Math.round(v)) + '%';
const signedPct = (v: number) => formatSigned(Math.round(v)) + '%';
const toneOf = (v: number) => (v >= 0 ? T.pos : T.neg);

type Row = LineChartProps['data'][number];
type Series = LineChartProps['series'];

/* ---------- Карточка набора ---------- */

const capStyle: CSSProperties = { fontSize: 14, lineHeight: '18px', color: T.secondary };
const smallStyle: CSSProperties = { fontSize: 12, lineHeight: '16px', color: T.secondary };
const ellipsis: CSSProperties = { whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis' };

function Tone({ value, children }: { value: number; children: ReactNode }) {
  return <span style={{ color: toneOf(value), fontWeight: 600 }}>{children}</span>;
}

/** Крупное число с единицей мелким серым, строка на 2 px выше кегля */
function Big({ value, unit, size }: { value: ReactNode; unit?: string; size: number }) {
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

function Card({ size, title, chip, glow, children }: { size: LineCardSize; title: string; chip: string; glow: string; children: ReactNode }) {
  return (
    <article
      className={size === 'l' ? 'lc-card lc-card--large' : 'lc-card'}
      style={{ width: size === 's' ? 250 : 510, background: `radial-gradient(120% 90% at 100% 100%, ${mix(glow, 0.35 * 26)} 0%, transparent 62%), ${T.card}` }}
    >
      <header className="lc-head">
        <h4>{title}</h4>
        <span className="lc-chip">
          {chip}
          <svg width="10" height="10" viewBox="0 0 10 10" aria-hidden="true">
            <path d="M2 3.5 5 6.5 8 3.5" fill="none" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" />
          </svg>
        </span>
      </header>
      {children}
    </article>
  );
}

interface LayoutProps {
  size: LineCardSize;
  title: string;
  short?: string;
  /** Цвет кнопки и отсвета: акцент, а у котировок цвет смысла, как у графика */
  color?: string;
  chart: (height: number) => ReactNode;
  num: string;
  unit: string;
  cap: ReactNode;
  side: ReactNode;
}
function Layout(o: LayoutProps) {
  const color = o.color ?? T.accent;
  const chip = String(YEAR);
  const button = <OpenButton color={color} />;
  if (o.size === 's')
    return (
      <Card size={o.size} title={o.short ?? o.title} chip={chip} glow={color}>
        <div style={{ marginTop: 8 }}>{o.chart(124)}</div>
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
      <Card size={o.size} title={o.title} chip={chip} glow={color}>
        <div className="lc-large-plot">{o.chart(310)}</div>
        <div className="lc-large-footer">
          <div className="lc-large-readout">{o.side}</div>
          {button}
        </div>
      </Card>
    );
  return (
    <Card size={o.size} title={o.title} chip={chip} glow={color}>
      <div style={{ display: 'flex', gap: 16, flex: 1, minHeight: 0, marginTop: 8 }}>
        <div style={{ flex: 1, minWidth: 0 }}>{o.chart(250 - 32 - 28)}</div>
        <div style={{ width: 150, flex: 'none', display: 'flex', flexDirection: 'column', justifyContent: 'center', minWidth: 0, position: 'relative' }}>
          <div style={{ display: 'flex', flexDirection: 'column', gap: 2 }}>{o.side}</div>
          <div style={{ position: 'absolute', right: 0, bottom: 0 }}>{button}</div>
        </div>
      </div>
    </Card>
  );
}

/** Общие настройки линии во всех вариантах: без осей, сетки и подсказки, выбранный месяц голубым */
function base(look: LineLook) {
  return {
    chartTheme: chartThemes[look.theme],
    motion: { enabled: motion, duration: 700 },
    tooltip: { enabled: false },
    grid: false,
    axes: { yVisible: false, fontSize: 12 },
    curve: look.curve === 'straight' ? ('linear' as const) : ('monotone' as const),
    strokeWidth: look.stroke,
    lastDot: false,
    dots: false,
    glow: look.glow,
    lineGlow: false,
    labelChip: true,
    tickMode: look.ticks,
  };
}

/** Наведение показывает, щелчок закрепляет, без них выбран def */
function usePick(def: number, max: number) {
  const [hover, setHover] = useState<number>();
  const [pin, setPin] = useState<number>();
  const clamp = (i: number | undefined) => (i == null ? undefined : Math.min(max, Math.max(0, i)));
  return {
    sel: clamp(hover) ?? clamp(pin) ?? def,
    onHover: (i: number | undefined) => setHover(clamp(i)),
    onSelect: (_row: Row, i: number) => setPin(clamp(i)),
  };
}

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
      title={title}
      short={sample.shortTitle}
      chart={(height) => (
        <LineChart
          title={title}
          data={rows}
          categoryKey="month"
          series={series}
          height={height}
          {...base(look)}
          strokeWidth={look.stroke * 0.85}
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

/* ---------- Продажи: факт, план по месяцам, прогноз по тренду ---------- */

/** Прогноз по тренду шести последних месяцев */
function projectForecast(sample: (typeof forecastDatasets)[LineDatasetId], now: number) {
  const fact = months.map((_, i) => (i <= now ? sample.values[i] : null));
  const recent = sample.values.slice(Math.max(0, now - 5), now + 1);
  const center = (recent.length - 1) / 2;
  const mean = recent.reduce((sum, v) => sum + v, 0) / recent.length;
  const variance = recent.reduce((sum, _, i) => sum + (i - center) ** 2, 0);
  const slope = recent.reduce((sum, v, i) => sum + (i - center) * (v - mean), 0) / (variance || 1);
  const fc = months.map((_, i) => (i < now ? null : Math.round(sample.values[now] + slope * (i - now))));
  const rows: Row[] = months.map((month, i) => ({ month, fact: fact[i], plan: sample.plan[i], fc: fc[i] }));
  return { fact, fc, rows };
}

export function ForecastCard({ look, size = 's', dataset = 'original' }: LineCardProps) {
  const sample = forecastDatasets[dataset];
  const title = lineVariantOptions.forecast.datasets[dataset];
  const now = Math.max(0, Math.min(look.now, sample.values.length - 1));
  // Данные постоянные между наведениями: новый массив Recharts считает новыми данными и заново рисует линию
  const { fact, fc, rows } = useMemo(() => projectForecast(sample, now), [sample, now]);
  const series = useMemo<Series>(() => [
    { key: 'fact', label: sample.label, color: T.accent },
    { key: 'plan', label: 'План', color: T.ink, dash: '3 4' },
    { key: 'fc', label: 'Прогноз', color: T.accent, dash: '1 6', forecast: true },
  ], [sample.label]);
  const end = sample.plan.length - 1;
  const p = usePick(now, end);
  const future = fact[p.sel] == null;
  const f = Number(fact[p.sel] ?? fc[p.sel]);
  const plan = sample.plan[p.sel];
  const done = (f / plan) * 100;
  const num = (future ? '≈' + NB : '') + formatNumber(f);
  const dec = Number(fc[end]) - sample.plan[end];
  return (
    <Layout
      size={size}
      title={title}
      chart={(height) => (
        <LineChart
          title={title}
          data={rows}
          categoryKey="month"
          series={series}
          height={height}
          {...base(look)}
          areaFill={look.fill}
          currentIndex={now}
          selectedIndex={p.sel}
          onHover={p.onHover}
          onSelect={p.onSelect}
          selectedMark="dot"
          valuePad={[0.25, 0.08]}
          planStartLabel
          endCompare
        />
      )}
      num={num}
      unit={sample.unit}
      cap={
        <>
          {future ? 'прогноз' : full[p.sel]} · <Tone value={done - 100}>{pctText(done)} плана</Tone>
        </>
      }
      side={
        <>
          <div style={capStyle}>{future ? `${full[p.sel]}, прогноз` : `${full[p.sel]} ${YEAR}`}</div>
          <Big value={num} unit={sample.unit} size={40} />
          <div style={capStyle}>
            <Tone value={done - 100}>{pctText(done)} плана</Tone>
          </div>
          <div style={smallStyle}>
            {formatSigned(f - plan)} {sample.unit} к{NB}плану
          </div>
          {!future && (
            <div style={{ ...smallStyle, marginTop: 6 }}>
              В{NB}декабре прогноз {formatNumber(Number(fc[end]))}, план {formatNumber(sample.plan[end])},{' '}
              <Tone value={dec}>{formatSigned(dec)}</Tone>
            </div>
          )}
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
      title={title}
      color={color}
      chart={(height) => (
        <LineChart
          title={title}
          data={rows}
          categoryKey="month"
          series={series}
          height={height}
          {...base(look)}
          areaFill={look.fill}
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
      title={title}
      chart={(height) => (
        <LineChart
          title={title}
          data={rows}
          categoryKey="month"
          series={series}
          height={height}
          {...base(look)}
          areaFill={look.fill}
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
