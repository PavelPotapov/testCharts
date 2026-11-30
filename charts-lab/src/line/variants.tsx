import { useMemo, useState, type CSSProperties, type ReactNode } from 'react';
import { LineChart, type LineChartProps } from '@chart-lab/charts/line';
import { chartThemes, type ThemeName } from '@chart-lab/charts/theme';
import { formatNumber, formatSigned } from '@chart-lab/charts/format';

// Пять вариантов линии, которые дизайнер выбрал 29.11 на странице эскизов
// (Графики/Варианты 28.11/Линия.*), теперь на Recharts через обёртку charts/line.tsx.
// Карточка набора: скругление 20, отступ 16, шапка 16 полужирная и чип периода,
// отсвет у кнопки, круглая кнопка справа внизу. В 250 число под графиком,
// в 510 число справа колонкой 150 px. Наведение показывает, щелчок закрепляет

export interface LineLook {
  theme: ThemeName;
  /** Текущий месяц: ноябрь (10) или август (7), в августе будущего четыре месяца */
  now: number;
  curve: 'smooth' | 'straight';
  stroke: number;
  fill: number;
  glow: number;
  ticks: 'quarters' | 'skip';
}

export const initialLook: LineLook = {
  theme: 'light',
  now: 10,
  curve: 'smooth',
  stroke: 2.5,
  fill: 0.1,
  glow: 0.5,
  ticks: 'quarters',
};

const NB = ' ';
// ?motion=0 в адресе: без анимации, чтобы проверить готовый вид в скрытом окне браузера
const motionOff = new URLSearchParams(window.location.search).get('motion') === '0';
const UNIT = 'млн ₽';
const YEAR = 2026;
const months = ['янв', 'фев', 'мар', 'апр', 'май', 'июн', 'июл', 'авг', 'сен', 'окт', 'ноя', 'дек'];
const full = ['Январь', 'Февраль', 'Март', 'Апрель', 'Май', 'Июнь', 'Июль', 'Август', 'Сентябрь', 'Октябрь', 'Ноябрь', 'Декабрь'];
/** Текущий месяц у данных, которые от «Сейчас» не зависят (каналы, численность) */
const CUR = 10;

// Токены SDDS FinAI 0.2.1, число после запятой только запасное
const T = {
  ink: 'var(--text-primary, #13181BF5)',
  secondary: 'var(--text-secondary, #485056B0)',
  accent: 'var(--data-blue, #199AF0)',
  pos: 'var(--text-positive, #108E26)',
  neg: 'var(--text-negative, #E31227)',
  green: 'var(--data-green, #24B23E)',
  red: 'var(--data-red, #FF3D51)',
  track: 'var(--surface-transparent-secondary, #ADB9C238)',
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
const round1 = (v: number) => Math.round(v * 10) / 10;
const pctText = (v: number) => formatNumber(Math.round(v)) + '%';
const signedPct = (v: number, digits = 0) => formatSigned(digits ? round1(v) : Math.round(v)) + '%';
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

function Card({ width, title, chip, glow, children }: { width: number; title: string; chip: string; glow: string; children: ReactNode }) {
  return (
    <article
      className="lc-card"
      style={{ width, background: `radial-gradient(120% 90% at 100% 100%, ${mix(glow, 0.35 * 26)} 0%, transparent 62%), ${T.card}` }}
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
  wide: boolean;
  title: string;
  short?: string;
  chip?: string;
  /** Цвет кнопки и отсвета: акцент, а у котировок цвет смысла, как у графика */
  color?: string;
  chart: (height: number) => ReactNode;
  /** Высота графика в 250 */
  chartSmall?: number;
  num?: string;
  unit?: string;
  cap?: ReactNode;
  /** Свой низ карточки 250 вместо числа с подписью */
  bottom?: ReactNode;
  side: ReactNode;
}
function Layout(o: LayoutProps) {
  const color = o.color ?? T.accent;
  const button = <OpenButton color={color} />;
  if (!o.wide)
    return (
      <Card width={250} title={o.short ?? o.title} chip={o.chip ?? String(YEAR)} glow={color}>
        <div style={{ marginTop: 8 }}>{o.chart(o.chartSmall ?? 124)}</div>
        <div style={{ flex: 1, minHeight: 8 }} />
        <div style={{ display: 'flex', alignItems: 'flex-end', justifyContent: 'space-between', gap: 8 }}>
          <div style={{ minWidth: 0 }}>
            {o.bottom ?? (
              <>
                <Big value={o.num} unit={o.unit ?? UNIT} size={32} />
                <div style={{ ...smallStyle, ...ellipsis }}>{o.cap}</div>
              </>
            )}
          </div>
          {button}
        </div>
      </Card>
    );
  return (
    <Card width={510} title={o.title} chip={o.chip ?? String(YEAR)} glow={color}>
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
    motion: { enabled: !motionOff, duration: 700 },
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

/* ---------- Два ряда, как в примере: остатки по дням октября ---------- */

const days = Array.from({ length: 31 }, (_, i) => `${i + 1}${NB}окт`);
function walk(seed: number, start: number, vol: number, drift: number) {
  let s = seed;
  const rnd = () => (s = (s * 16807) % 2147483647) / 2147483647;
  let v = start;
  return days.map((_, i) => (i ? (v += (rnd() - 0.5) * vol + drift) : v));
}
const PAIR = [
  { key: 'retail', name: 'Розница', values: walk(32, 54, 2.6, -0.05) },
  { key: 'business', name: 'Бизнес', values: walk(28, 47, 2.3, 0.1) },
];
const pairRows: Row[] = days.map((day, i) => ({ day, retail: PAIR[0].values[i], business: PAIR[1].values[i] }));
const pairSeries: Series = PAIR.map((s, k) => ({ key: s.key, label: s.name, color: DATA[k] }));

function NameDot({ name, color }: { name: string; color: string }) {
  return (
    <div style={{ ...smallStyle, ...ellipsis, display: 'flex', gap: 6, alignItems: 'center' }}>
      <span style={{ width: 8, height: 8, borderRadius: '50%', background: color, flex: 'none' }} />
      {name}
    </div>
  );
}

export function PairCard({ look, wide }: { look: LineLook; wide: boolean }) {
  const last = days.length - 1;
  const p = usePick(last, last);
  const info = PAIR.map((s, k) => {
    const d = s.values[p.sel] - s.values[0];
    return { name: s.name, color: DATA[k], d, pct: (d / s.values[0]) * 100 };
  });
  return (
    <Layout
      wide={wide}
      title="Остатки на счетах"
      short="Остатки"
      chip="Октябрь"
      chartSmall={112}
      chart={(height) => (
        <LineChart
          title="Остатки на счетах"
          data={pairRows}
          categoryKey="day"
          series={pairSeries}
          height={height}
          {...base(look)}
          strokeWidth={look.stroke * 0.8}
          curve="linear"
          tickEvery={7}
          selectedIndex={p.sel}
          onHover={p.onHover}
          onSelect={p.onSelect}
          selectedMark="dot"
          tail
        />
      )}
      side={info.map((it, k) => (
        <div key={it.name} style={{ marginTop: k ? 10 : 0 }}>
          <NameDot name={it.name} color={it.color} />
          <Big value={signedPct(it.pct, 1)} size={32} />
          <div style={smallStyle}>
            <Tone value={it.d}>
              {formatSigned(round1(it.d))} {UNIT}
            </Tone>{' '}
            с{NB}1{NB}окт
          </div>
        </div>
      ))}
      bottom={
        <div style={{ display: 'flex', gap: 14 }}>
          {info.map((it) => (
            <div key={it.name} style={{ minWidth: 0 }}>
              <NameDot name={it.name} color={it.color} />
              <Big value={signedPct(it.pct, 1)} size={24} />
              <div style={{ ...smallStyle, ...ellipsis }}>
                <Tone value={it.d}>
                  {formatSigned(round1(it.d))} {UNIT}
                </Tone>
              </div>
            </div>
          ))}
        </div>
      }
    />
  );
}

/* ---------- Подписи у концов линий: продажи по каналам, в сумме продажи ---------- */

const CH = [
  { key: 'retail', name: 'Розница', values: [22, 24, 23, 26, 25, 28, 27, 26, 30, 31, 33] },
  { key: 'business', name: 'Бизнес', values: [14, 15, 15, 16, 17, 18, 17, 17, 19, 21, 22] },
  { key: 'online', name: 'Онлайн', values: [7, 9, 10, 11, 11, 13, 13, 14, 16, 17, 19] },
  { key: 'partners', name: 'Партнёры', values: [9, 10, 9, 10, 8, 11, 9, 7, 9, 10, 10] },
];
const chRows: Row[] = months.slice(0, CUR + 1).map((month, i) => ({ month, ...Object.fromEntries(CH.map((s) => [s.key, s.values[i]])) }));
const chSeries: Series = CH.map((s, k) => ({ key: s.key, label: s.name, color: DATA[k] }));
const totalOf = (i: number) => CH.reduce((a, s) => a + s.values[i], 0);

export function EndsCard({ look, wide }: { look: LineLook; wide: boolean }) {
  const [hover, setHover] = useState<string>();
  const [pin, setPin] = useState<string>();
  const sel = hover ?? pin;
  const ser = CH.find((s) => s.key === sel);
  const v = ser ? ser.values[CUR] : totalOf(CUR);
  const from = ser ? ser.values[0] : totalOf(0);
  const chg = (v / from - 1) * 100;
  const who = ser ? ser.name : 'все каналы';
  return (
    <Layout
      wide={wide}
      title="Продажи по каналам"
      short="По каналам"
      chart={(height) => (
        <LineChart
          title="Продажи по каналам"
          data={chRows}
          categoryKey="month"
          series={chSeries}
          height={height}
          {...base(look)}
          strokeWidth={look.stroke * 0.85}
          currentIndex={CUR}
          valuePad={[0.08, 0.06]}
          highlight={sel}
          onHighlight={(key, click) => (click ? setPin((p) => (p === key ? undefined : key)) : setHover(key))}
          seriesLabels={wide ? 'spread' : 'even'}
        />
      )}
      num={formatNumber(v)}
      cap={
        <>
          {who} · <Tone value={chg}>{signedPct(chg)}</Tone> с{NB}января
        </>
      }
      side={
        <>
          <div style={capStyle}>
            {full[CUR]}, {who}
          </div>
          <Big value={formatNumber(v)} unit={UNIT} size={40} />
          <div style={capStyle}>
            <Tone value={chg}>{signedPct(chg)}</Tone> с{NB}января
          </div>
          {ser && <div style={smallStyle}>{pctText((v / totalOf(CUR)) * 100)} всех продаж</div>}
        </>
      }
    />
  );
}

/* ---------- Продажи: факт, план по месяцам, прогноз по тренду ---------- */

const salesPlan = [55, 55, 60, 60, 65, 65, 65, 70, 70, 75, 75, 80];
const salesFact = [52, 58, 57, 63, 61, 70, 66, 64, 74, 79, 84, null];
/** Прогноз по тренду шести последних месяцев, а не от плана: прогноз и план могут разойтись (дизайнер 29.11) */
function sales(now: number) {
  const fact = salesFact.map((v, i) => (i <= now ? v : null));
  const ys = [0, 1, 2, 3, 4, 5].map((k) => Number(fact[now - 5 + k]));
  const my = ys.reduce((a, b) => a + b, 0) / 6;
  const slope = ys.reduce((a, v, k) => a + (k - 2.5) * (v - my), 0) / 17.5;
  const fc = salesPlan.map((_, i) => (i < now ? null : Math.round(Number(fact[now]) + slope * (i - now))));
  const rows: Row[] = months.map((month, i) => ({ month, fact: fact[i], plan: salesPlan[i], fc: fc[i] }));
  return { now, fact, fc, rows };
}
const salesSeries: Series = [
  { key: 'fact', label: 'Факт', color: T.accent },
  { key: 'plan', label: 'План', color: T.ink, dash: '3 4' },
  { key: 'fc', label: 'Прогноз', color: T.accent, dash: '1 6', forecast: true },
];

export function ForecastCard({ look, wide }: { look: LineLook; wide: boolean }) {
  // Данные постоянные между наведениями: новый массив Recharts считает новыми данными и заново рисует линию
  const M = useMemo(() => sales(look.now), [look.now]);
  const p = usePick(M.now, 11);
  const future = M.fact[p.sel] == null;
  const f = Number(M.fact[p.sel] ?? M.fc[p.sel]);
  const plan = salesPlan[p.sel];
  const done = (f / plan) * 100;
  const num = (future ? '≈' + NB : '') + formatNumber(f);
  const dec = Number(M.fc[11]) - salesPlan[11];
  return (
    <Layout
      wide={wide}
      title="Продажи"
      chart={(height) => (
        <LineChart
          title="Продажи"
          data={M.rows}
          categoryKey="month"
          series={salesSeries}
          height={height}
          {...base(look)}
          areaFill={look.fill}
          currentIndex={M.now}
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
      cap={
        <>
          {future ? 'прогноз' : full[p.sel]} · <Tone value={done - 100}>{pctText(done)} плана</Tone>
        </>
      }
      side={
        <>
          <div style={capStyle}>{future ? `${full[p.sel]}, прогноз` : `${full[p.sel]} ${YEAR}`}</div>
          <Big value={num} unit={UNIT} size={40} />
          <div style={capStyle}>
            <Tone value={done - 100}>{pctText(done)} плана</Tone>
          </div>
          <div style={smallStyle}>
            {formatSigned(f - plan)} {UNIT} к{NB}плану
          </div>
          {!future && (
            <div style={{ ...smallStyle, marginTop: 6 }}>
              В{NB}декабре прогноз {formatNumber(Number(M.fc[11]))}, план {formatNumber(salesPlan[11])},{' '}
              <Tone value={dec}>{formatSigned(dec)}</Tone>
            </div>
          )}
        </>
      }
    />
  );
}

/* ---------- От начала года, как котировки ---------- */

const factSeries: Series = [{ key: 'fact', label: 'Факт', color: T.accent }];

export function QuotesCard({ look, wide }: { look: LineLook; wide: boolean }) {
  const now = look.now;
  const rows = useMemo<Row[]>(() => months.slice(0, now + 1).map((month, i) => ({ month, fact: salesFact[i] })), [now]);
  const p = usePick(now, now);
  const b = Number(salesFact[0]);
  const f = Number(salesFact[p.sel]);
  const up = f >= b;
  const color = up ? T.green : T.red;
  const chg = (f / b - 1) * 100;
  return (
    <Layout
      wide={wide}
      title="Продажи"
      color={color}
      chart={(height) => (
        <LineChart
          title="Продажи"
          data={rows}
          categoryKey="month"
          series={factSeries}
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
          <Big value={formatNumber(f)} unit={UNIT} size={40} />
          <div style={capStyle}>
            <Tone value={f - b}>
              {formatSigned(f - b)} {UNIT} к{NB}январю
            </Tone>
          </div>
          <div style={smallStyle}>
            в{NB}январе {formatNumber(b)}, {up ? 'рост' : 'спад'}
            {NB}
            {pctText(Math.abs(chg))}
          </div>
        </>
      }
    />
  );
}

/* ---------- Узкий диапазон: численность, шкала по данным ---------- */

const HEAD = [11980, 11995, 12010, 12002, 12030, 12045, 12060, 12041, 12070, 12095, 12115, null];
const headRows: Row[] = months.map((month, i) => ({ month, head: HEAD[i] }));
const headSeries: Series = [{ key: 'head', label: 'Численность', color: T.accent }];

export function RangeCard({ look, wide }: { look: LineLook; wide: boolean }) {
  const p = usePick(CUR, CUR);
  const v = Number(HEAD[p.sel]);
  const m = p.sel ? v - Number(HEAD[p.sel - 1]) : 0;
  return (
    <Layout
      wide={wide}
      title="Численность"
      chart={(height) => (
        <LineChart
          title="Численность"
          data={headRows}
          categoryKey="month"
          series={headSeries}
          height={height}
          {...base(look)}
          areaFill={look.fill}
          currentIndex={CUR}
          selectedIndex={p.sel}
          onHover={p.onHover}
          onSelect={p.onSelect}
          selectedMark="dot"
          valuePad={[0.45, 0.1]}
          rangeLines
        />
      )}
      num={formatNumber(v)}
      unit="чел"
      cap={
        <>
          {full[p.sel]} · {formatSigned(m)} за{NB}месяц
        </>
      }
      side={
        <>
          <div style={capStyle}>
            {full[p.sel]} {YEAR}
          </div>
          <Big value={formatNumber(v)} unit="чел" size={32} />
          <div style={capStyle}>
            {formatSigned(m)} за{NB}месяц
          </div>
          <div style={smallStyle}>
            {formatSigned(v - Number(HEAD[0]))} с{NB}января
          </div>
        </>
      }
    />
  );
}

/* ---------- Список вариантов страницы ---------- */

export const variants: { id: string; name: string; why: string; Card: (p: { look: LineLook; wide: boolean }) => ReactNode }[] = [
  {
    id: 'multi-pair',
    name: 'Два ряда остатков',
    why: 'Числа справа, ряды подписаны точкой своего цвета, после выбранного дня линии серые, выбранный день голубым',
    Card: PairCard,
  },
  {
    id: 'multi-ends',
    name: 'Подписи у концов линий',
    why: 'Вместо легенды имя и значение у конца каждой линии. Наведите на линию или подпись. В 250 подписи ровным столбиком',
    Card: EndsCard,
  },
  {
    id: 'future-dash',
    name: 'Прогноз пунктиром',
    why: 'Прогноз по тренду точками, план пунктиром. В декабре оба числа рядом: видно, насколько расходятся',
    Card: ForecastCard,
  },
  {
    id: 'num-base',
    name: 'Изменение от начала года',
    why: 'Тонкая линия на уровне января: выше зелёным, ниже красным. Кнопка цветом графика',
    Card: QuotesCard,
  },
  {
    id: 'range-data',
    name: 'Шкала по данным',
    why: 'Численность меняется на доли процента. Шкала от самого малого до самого большого значения, оба уровня тонкими линиями',
    Card: RangeCard,
  },
];
