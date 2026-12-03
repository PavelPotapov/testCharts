import { useEffect, useId, useState, type CSSProperties, type ReactNode } from 'react';
import { Area, AreaChart, Bar, BarChart, ReferenceDot, ReferenceLine, Scatter, ScatterChart, XAxis, YAxis } from 'recharts';
import { formatNumber, formatSigned, withUnitText } from './format.js';
import { dataPaint, type ThemeName } from './theme.js';
import { defaultCardRadius } from './core/card-radius.js';
import { CardSkeletonBlock, ChartCardState, type ChartLoadProps } from './internal/chart-card-state.js';

// Карточка с числом для дашборда. Два вида: компактная (полслота, 120 px)
// и крупный тренд (слот 250 на 250). Что внутри, решают данные: plan даёт полоску
// плана, series даёт спарклайн, compare даёт разницу, без них просто число

/** Запись рубля задаётся только здесь. «млн ₽» или «млн руб.» выберут по виду позже */
export const kpiUnits = { rubMln: 'млн ₽', rubBln: 'млрд ₽' } as const;

export type KpiVariant = 'compact' | 'trend';
export type KpiNoChart = 'plain' | 'big' | 'bars' | 'delta';
/** Сколько точек нужно спарклайну. Меньше: карточка без графика */
export const kpiMinSpark = 3;
export type KpiAccent =
  | 'blue'
  | 'electric-blue'
  | 'malachite'
  | 'arctic'
  | 'green'
  | 'spring'
  | 'yellow'
  | 'orange'
  | 'red'
  | 'pink'
  | 'fuchsia'
  | 'orchid'
  | 'gray';

export interface KpiPoint {
  label: string;
  value: number;
}
export interface KpiCompare {
  /** Значение базы: план, прошлый период */
  base: number;
  /** Как назвать базу: «к БП 2026», «к октябрю» */
  label: string;
}

export interface KpiCardProps extends ChartLoadProps {
  theme: ThemeName;
  /** compact занимает половину слота S по высоте (XS), trend занимает весь S. По умолчанию trend. */
  variant?: KpiVariant;
  title: string;
  /** Период и разрез: «Заявка, план 2026» */
  subtitle?: string;
  /** Главное число. null: данных нет, карточка показывает «Нет данных» */
  value: number | null;
  unit?: string;
  /** Знаков после запятой у главного числа, по умолчанию 0 */
  digits?: number;
  /** Сравнение с планом или прошлым периодом */
  compare?: KpiCompare;
  /** Смысл показателя для цвета разницы. Без него разница серая */
  better?: 'up' | 'down';
  /** Спарклайн, последняя точка равна value. Меньше трёх точек: спарклайна нет,
   * одна точка выглядит ошибкой, а две рисуют прямую, похожую на тренд */
  series?: KpiPoint[];
  /** Вид спарклайна в компактной карточке, по умолчанию линия. Линия и точки идут по узкой
   * шкале от минимума до максимума: значение читается по положению, поэтому ноль не нужен,
   * а тренд виден даже при близких значениях. Столбики из точек всегда от нуля */
  sparkShape?: 'columns' | 'dots' | 'line';
  /** План для полоски исполнения, полная длина полоски равна плану */
  plan?: number;
  /** Доля плана, которая должна быть выполнена к сегодняшнему дню, 0-1.
   * По датам считает kpiLinearPace. С ней процент плана красится по темпу:
   * не отстаём, зелёный; отстаём до 10 п.п., «внимание»; больше, красный */
  expected?: number;
  /** Подпись внизу крупной карточки с одним числом */
  note?: string;
  /** Цвет карточки из группы data */
  accent?: KpiAccent;
  /** Цвет линии, точек и кнопки по смыслу: хорошо зелёный, внимание оранжевый,
   * плохо красный. Без смысла остаётся accent. По умолчанию выключено */
  toneColor?: boolean;
  /** Текст переключателя периода в крупной карточке. Без него переключателя нет */
  period?: string;
  /** Свечение карточки, линии и точек 0-1, по умолчанию 0,35 */
  glow?: number;
  /** Свечение под круглой кнопкой 0-1, по умолчанию 0,6 */
  buttonGlow?: number;
  /** Свечение последней точки спарклайна 0-1, по умолчанию 0,15 */
  pointGlow?: number;
  /** Заливка под линией 0-1, по умолчанию 0,15 */
  fill?: number;
  /** Скругление карточки, по умолчанию 20 */
  cardRadius?: number;
  /** Прежнее имя свойства cardRadius. */
  radius?: number;
  /** Ширина карточки, по умолчанию 250 */
  width?: number;
  /** Анимация появления, по умолчанию выключена */
  motion?: boolean;
  /** Крупная карточка без графика, варианты на выбор 26.11: plain как было,
   * big число крупно по центру, bars база и сейчас полосками от нуля,
   * delta разница вторым крупным числом. bars и delta без compare становятся big */
  noChart?: KpiNoChart;
  onOpen?: () => void;
  onPeriodClick?: () => void;
}

const fallback = {
  light: {
    text: '#13181BF5',
    secondary: '#485056B0',
    tertiary: '#707C847A',
    card: '#FFFFFF',
    solidCard: '#FFFFFF',
    track: '#ADB9C238',
    positive: '#108E26',
    negative: '#E31227',
    warning: '#FA5F05',
  },
  dark: {
    text: '#F2F5F8F5',
    secondary: '#D5DFE69E',
    tertiary: '#D5DFE64D',
    card: '#FFFFFF0F',
    solidCard: '#060A0C',
    track: '#D5DFE624',
    positive: '#24B23E',
    negative: '#FF3D51',
    warning: '#FF7024',
  },
};

function ui(theme: ThemeName) {
  const f = fallback[theme];
  return {
    text: `var(--text-primary, ${f.text})`,
    secondary: `var(--text-secondary, ${f.secondary})`,
    tertiary: `var(--text-tertiary, ${f.tertiary})`,
    card: `var(--surface-transparent-card, ${f.card})`,
    solidCard: `var(--surface-solid-card, ${f.solidCard})`,
    track: `var(--surface-transparent-secondary, ${f.track})`,
    good: `var(--text-positive, ${f.positive})`,
    bad: `var(--text-negative, ${f.negative})`,
    warn: `var(--text-warning, ${f.warning})`,
  };
}

// Группа data, значения по умолчанию из Beta (@sddsjs/sdds_finai, sdds_finai_beta_core):
// светлый цвет, его тёмная пара inverse, яркий цвет тёмной темы. Переменные SDDS на странице важнее
const accents: Record<Exclude<KpiAccent, 'blue'>, [string, string, string]> = {
  'electric-blue': ['#5792FF', '#2067EC', '#5792FF'],
  malachite: ['#00ABAE', '#008385', '#00ABAE'],
  arctic: ['#00B087', '#0F8667', '#00B087'],
  green: ['#20B43A', '#1C892D', '#20B43A'],
  spring: ['#70AA00', '#548200', '#70AA00'],
  yellow: ['#C88700', '#9A6700', '#C88700'],
  orange: ['#F3621C', '#BF4500', '#F3621C'],
  red: ['#FF4B59', '#D60033', '#FF4B59'],
  pink: ['#FE4381', '#D1005E', '#FE4381'],
  fuchsia: ['#E74ACE', '#C000A9', '#E74ACE'],
  orchid: ['#BF62FD', '#9E28DF', '#BF62FD'],
  gray: ['#8B98A2', '#66757F', '#8B98A2'],
};

function paints(theme: ThemeName, accent: KpiAccent) {
  if (accent === 'blue') {
    const blue = dataPaint(theme, 'data-blue');
    return { fill: blue, stroke: blue };
  }
  // Один цвет на карточку: линия, заливка, точки и кнопка одной краской.
  // В светлой теме обычный токен data, в тёмной его яркая пара inverse, чтобы свечение было видно
  const [light, , darkBright] = accents[accent];
  const color =
    theme === 'dark' ? `var(--inverse-data-${accent}, ${darkBright})` : `var(--data-${accent}, ${light})`;
  return { fill: color, stroke: color };
}

const mix = (color: string, pct: number) =>
  `color-mix(in oklch, ${color} ${Math.round(pct)}%, transparent)`;

// Числа по редполитике ДС берём из общего charts/format.ts. Своё только фиксированное
// число знаков после запятой: в карточках «5,0%», а не «5%», чтобы соседние числа совпадали
const fixedFormats = new Map<number, Intl.NumberFormat>();
function fixed(digits: number) {
  let f = fixedFormats.get(digits);
  if (!f) {
    f = new Intl.NumberFormat('ru-RU', {
      useGrouping: 'min2',
      minimumFractionDigits: digits,
      maximumFractionDigits: digits,
    } as unknown as Intl.NumberFormatOptions);
    fixedFormats.set(digits, f);
  }
  return f;
}

/** Число для карточки: «5000», «14 000», с digits ровно столько знаков: «9,4», «5,0» */
export function formatKpiNumber(n: number, digits = 0) {
  return digits === 0 ? formatNumber(Math.round(n)) : fixed(digits).format(n);
}
const fmt = formatKpiNumber;
function signed(n: number, digits = 0) {
  if (digits === 0) return formatSigned(Math.round(n));
  return (n > 0 ? '+' : n < 0 ? '-' : '') + fixed(digits).format(Math.abs(n));
}

/** Ожидаемая доля плана к дате при равномерном темпе: 25 ноября в годовом плане это 0,9 */
export function kpiLinearPace(start: string | Date, end: string | Date, today: Date = new Date()) {
  const a = new Date(start).getTime();
  const b = new Date(end).getTime();
  return Math.max(0, Math.min(1, (today.getTime() - a) / (b - a)));
}

function useCount(target: number, motion: boolean) {
  const [value, setValue] = useState(motion ? 0 : target);
  useEffect(() => {
    if (!motion) {
      setValue(target);
      return;
    }
    let raf = 0;
    const start = performance.now();
    const tick = (now: number) => {
      const k = Math.max(0, Math.min(1, (now - start) / 900));
      setValue(target * (1 - Math.pow(1 - k, 3)));
      if (k < 1) raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [target, motion]);
  return value;
}

function Arrow({ up, diagonal, size = 14 }: { up: boolean; diagonal?: boolean; size?: number }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 16 16"
      aria-hidden="true"
      style={{ transform: up ? undefined : 'scaleY(-1)', flex: 'none' }}
    >
      <path
        d={diagonal ? 'M4 12 12 4M6 4h6v6' : 'M8 13V3M4 7l4-4 4 4'}
        fill="none"
        stroke="currentColor"
        strokeWidth="1.6"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

const button: CSSProperties = {
  border: 0,
  padding: 0,
  margin: 0,
  font: 'inherit',
  cursor: 'pointer',
  display: 'grid',
  placeItems: 'center',
  flex: 'none',
};

function DotColumns({ series, color, glow, motion }: { series: KpiPoint[]; color: string; glow: number; motion: boolean }) {
  const id = useId().replace(/:/g, '');
  const last = series.length - 1;
  return (
    <BarChart width={66} height={44} data={series} margin={{ top: 2, right: 2, bottom: 0, left: 2 }} barCategoryGap="12%">
      <defs>
        <filter id={'d' + id} x="-1" y="-1" width="3" height="3">
          <feDropShadow dx="0" dy="0" stdDeviation="1.5" floodColor={color} floodOpacity={glow * 0.9} />
        </filter>
      </defs>
      <XAxis dataKey="label" hide />
      <YAxis hide domain={[0, 'dataMax']} />
      <Bar
        dataKey="value"
        isAnimationActive={motion}
        animationDuration={900}
        shape={(p: unknown) => {
          const { x = 0, y = 0, width: w = 0, height: h = 0, index = 0 } = p as Record<string, number>;
          const cell = Math.min(w / 2, 3);
          const r = cell - 0.4;
          const step = cell * 2 + 0.6;
          const count = Math.max(1, Math.round(h / step));
          return (
            <g key={index} filter={glow > 0 ? `url(#d${id})` : undefined} opacity={index === last ? 1 : 0.92}>
              {Array.from({ length: count }, (_, i) => (
                <circle key={i} cx={x + w / 2} cy={y + h - step / 2 - i * step} r={r} fill={color} />
              ))}
            </g>
          );
        }}
      />
    </BarChart>
  );
}

function MiniSpark({
  series,
  color,
  glow,
  fill,
  shape,
  motion,
}: {
  series: KpiPoint[];
  color: string;
  glow: number;
  fill: number;
  shape: 'dots' | 'line';
  motion: boolean;
}) {
  const id = useId().replace(/:/g, '');
  const last = series.length - 1;
  const pad = 8;
  return (
    <div style={{ margin: -pad }}>
      <AreaChart
        width={72 + pad * 2}
        height={44 + pad * 2}
        data={series}
        margin={{ top: 4 + pad, right: 4 + pad, bottom: 4 + pad, left: pad }}
      >
        <defs>
          <linearGradient id={'m' + id} x1="0" y1="0" x2="0" y2="1">
            <stop offset="0" stopColor={color} stopOpacity={Math.min(1, fill * 1.4)} />
            <stop offset="1" stopColor={color} stopOpacity={0} />
          </linearGradient>
          <filter id={'n' + id} x="-1" y="-1" width="3" height="3">
            <feDropShadow dx="0" dy="0" stdDeviation="1.5" floodColor={color} floodOpacity={glow * 0.9} />
          </filter>
        </defs>
        <XAxis dataKey="label" hide />
        <YAxis hide domain={['dataMin', 'dataMax']} />
        <Area
          type="monotone"
          dataKey="value"
          stroke={shape === 'line' ? color : 'none'}
          strokeWidth={2}
          fill={shape === 'line' ? `url(#m${id})` : 'none'}
          isAnimationActive={motion}
          animationDuration={900}
          activeDot={false}
          dot={(p: { cx?: number; cy?: number; index?: number }) => {
            const isLast = p.index === last;
            if (shape === 'line' && !isLast) return <g key={p.index} />;
            return (
              <circle
                key={p.index}
                cx={p.cx}
                cy={p.cy}
                r={isLast ? 3.5 : 2.4}
                fill={color}
                opacity={isLast ? 1 : 0.85}
                filter={isLast && glow > 0 ? `url(#n${id})` : undefined}
              />
            );
          }}
        />
      </AreaChart>
    </div>
  );
}

function DotProgress({
  share,
  color,
  track,
  glow,
  width,
  expected,
  tick,
}: {
  share: number;
  color: string;
  track: string;
  glow: number;
  width: number;
  expected?: number;
  tick: string;
}) {
  const id = useId().replace(/:/g, '');
  const total = 20;
  const filled = Math.round(Math.min(share, 1) * total);
  // Каждая точка 5% плана. Точки рисует Recharts: точечный график по номеру точки, ось X от 0 до 19.
  // Recharts не даёт svg выходить за край, поэтому вокруг запас под свечение и отметку темпа,
  // а сам блок сдвинут назад: точки стоят там же, где без запаса
  const data = Array.from({ length: total }, (_, i) => ({ i, y: 0, on: i < filled }));
  const pad = 6;
  return (
    <div aria-hidden="true" style={{ margin: -pad, height: 12 + pad * 2 }}>
      <ScatterChart
        width={width + pad * 2}
        height={12 + pad * 2}
        margin={{ top: pad, right: 6 + pad, bottom: pad, left: 6 + pad }}
      >
        <defs>
          <filter id={'p' + id} x="-1" y="-1" width="3" height="3">
            <feDropShadow dx="0" dy="0" stdDeviation="1.5" floodColor={color} floodOpacity={glow * 0.9} />
          </filter>
        </defs>
        <XAxis type="number" dataKey="i" domain={[0, total - 1]} hide />
        <YAxis type="number" dataKey="y" domain={[-1, 1]} hide />
        <Scatter
          data={data}
          isAnimationActive={false}
          shape={(p: unknown) => {
            const { cx = 0, cy = 0, payload } = p as { cx?: number; cy?: number; payload?: { on?: boolean } };
            const on = !!payload?.on;
            return <circle cx={cx} cy={cy} r={4} fill={on ? color : track} filter={on && glow > 0 ? `url(#p${id})` : undefined} />;
          }}
        />
        {expected != null && (
          <ReferenceLine
            x={expected * (total - 1)}
            ifOverflow="visible"
            shape={(p: unknown) => {
              // Recharts отдаёт концы снизу вверх, поэтому верх и низ берём по меньшему и большему
              const { x1 = 0, y1 = 0, y2 = 0 } = p as Record<string, number>;
              const top = Math.min(y1, y2);
              const bottom = Math.max(y1, y2);
              return <line x1={x1} x2={x1} y1={top - 3} y2={bottom + 3} stroke={tick} strokeWidth={1.5} strokeLinecap="round" />;
            }}
          />
        )}
      </ScatterChart>
    </div>
  );
}

function TrendArea({
  series,
  color,
  ring,
  glow,
  pointGlow,
  fill,
  motion,
  width,
}: {
  series: KpiPoint[];
  color: string;
  ring: string;
  glow: number;
  pointGlow: number;
  fill: number;
  motion: boolean;
  width: number;
}) {
  const id = useId().replace(/:/g, '');
  const last = series.length - 1;
  const top = Math.min(1, fill * 1.4);
  // Recharts не даёт svg выходить за край, поэтому вокруг графика прозрачный запас
  // под свечение, а сам блок сдвинут назад: линия стоит там же, где без запаса
  const pad = 16;
  return (
    <div style={{ margin: -pad }}>
    <AreaChart
      width={width + pad * 2}
      height={64 + pad * 2}
      data={series}
      margin={{ top: 12 + pad, right: 10 + pad, bottom: 2 + pad, left: pad }}
    >
      <defs>
        <linearGradient id={'f' + id} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor={color} stopOpacity={top} />
          <stop offset="1" stopColor={color} stopOpacity={0} />
        </linearGradient>
        <filter id={'g' + id} x="-0.2" y="-1" width="1.4" height="3">
          <feDropShadow dx="0" dy="3" stdDeviation="3" floodColor={color} floodOpacity={glow * 0.9} />
        </filter>
        <filter id={'b' + id} x="-2" y="-2" width="5" height="5">
          <feGaussianBlur stdDeviation="5" />
        </filter>
      </defs>
      <XAxis dataKey="label" hide />
      <YAxis hide domain={['dataMin - 6', 'dataMax']} />
      <ReferenceLine x={series[last]?.label} stroke={color} strokeDasharray="2 3" strokeOpacity={0.6} />
      {glow > 0 && (
        <Area
          type="monotone"
          dataKey="value"
          stroke={color}
          strokeWidth={2}
          fill="none"
          filter={`url(#g${id})`}
          isAnimationActive={motion}
          animationDuration={900}
          activeDot={false}
          dot={false}
        />
      )}
      <Area
        type="monotone"
        dataKey="value"
        stroke={color}
        strokeWidth={2}
        fill={`url(#f${id})`}
        isAnimationActive={motion}
        animationDuration={900}
        activeDot={false}
        dot={false}
      />
      <ReferenceDot
        x={series[last]?.label}
        y={series[last]?.value}
        r={4}
        ifOverflow="visible"
        shape={(p: { cx?: number; cy?: number }) => (
          <g>
            {pointGlow > 0 && (
              <circle cx={p.cx} cy={p.cy} r={12} fill={color} opacity={pointGlow * 0.9} filter={`url(#b${id})`} />
            )}
            <circle cx={p.cx} cy={p.cy} r={4.5} fill={color} stroke={ring} strokeWidth={2} />
          </g>
        )}
      />
    </AreaChart>
    </div>
  );
}

function TrendBar({
  share,
  color,
  track,
  ring,
  glow,
  motion,
  expected,
  tick,
  width,
}: {
  share: number;
  color: string;
  track: string;
  ring: string;
  glow: number;
  motion: boolean;
  expected?: number;
  tick: string;
  width: number;
}) {
  const id = useId().replace(/:/g, '');
  const value = Math.min(share, 1) * 100;
  // Доля плана полосой от нуля, бегунок на конце, отметка темпа на сегодня. Полосу рисует Recharts:
  // одна строка BarChart в горизонтальной раскладке, шкала 0-100%, серая дорожка через background.
  // Вокруг запас под свечение, бегунок и отметку, сам блок сдвинут назад
  const h = 10;
  const pad = 16;
  return (
    <div style={{ margin: -pad, height: h + pad * 2 }}>
      <BarChart
        layout="vertical"
        width={width + pad * 2}
        height={h + pad * 2}
        data={[{ k: 'plan', value }]}
        // Строка на 2 px выше полосы: если столбик занимает строку целиком, Recharts ужимает его до 90%
        margin={{ top: pad - 1, right: pad, bottom: pad - 1, left: pad }}
        barCategoryGap="0%"
      >
        <defs>
          <linearGradient id={'t' + id} x1="0" y1="0" x2="1" y2="0">
            <stop offset="0" style={{ stopColor: mix(color, 18) }} />
            <stop offset="1" style={{ stopColor: color }} />
          </linearGradient>
          <filter id={'h' + id} x="-0.5" y="-3" width="2" height="7">
            <feDropShadow dx="0" dy="0" stdDeviation={9 * glow} floodColor={color} floodOpacity={0.7 * glow} />
          </filter>
          <filter id={'k' + id} x="-2" y="-2" width="5" height="5">
            <feDropShadow dx="0" dy="0" stdDeviation={7 * glow} floodColor={color} floodOpacity={0.8 * glow} />
          </filter>
        </defs>
        <XAxis type="number" domain={[0, 100]} hide />
        <YAxis type="category" dataKey="k" hide />
        <Bar
          dataKey="value"
          barSize={h}
          background={{ fill: track, radius: h / 2 }}
          isAnimationActive={motion}
          animationDuration={900}
          animationEasing="ease-out"
          shape={(p: unknown) => {
            const { x = 0, y = 0, width: w = 0, height: bh = 0 } = p as Record<string, number>;
            return (
              <g>
                <rect
                  x={x}
                  y={y}
                  width={Math.max(0, w)}
                  height={bh}
                  rx={bh / 2}
                  fill={`url(#t${id})`}
                  filter={glow > 0 ? `url(#h${id})` : undefined}
                />
                <circle
                  cx={x + Math.max(0, w)}
                  cy={y + bh / 2}
                  r={6}
                  fill={color}
                  stroke={ring}
                  strokeWidth={2}
                  filter={glow > 0 ? `url(#k${id})` : undefined}
                />
              </g>
            );
          }}
        />
        {expected != null && (
          <ReferenceLine
            x={expected * 100}
            ifOverflow="visible"
            shape={(p: unknown) => {
              const { x1 = 0, y1 = 0, y2 = 0 } = p as Record<string, number>;
              const top = Math.min(y1, y2);
              return (
                <rect x={x1 - 1} y={top - 4} width={2} height={Math.abs(y2 - y1) + 8} fill={tick}>
                  <title>Темп на сегодня</title>
                </rect>
              );
            }}
          />
        )}
      </BarChart>
    </div>
  );
}

// Было и стало: две полоски от нуля, как любые столбики. Шкала общая, по большему значению.
// Полоску рисует Recharts: у каждой строки свой BarChart в горизонтальной раскладке с общей шкалой 0-max,
// подпись и значение над полоской обычным текстом
function CompareBars({
  rows,
  text,
  width,
}: {
  rows: { label: string; value: number; text: string; color: string }[];
  text: string;
  width: number;
}) {
  const max = Math.max(...rows.map((r) => Math.abs(r.value))) || 1;
  const h = 8;
  return (
    <div style={{ display: 'grid', gap: 10 }}>
      {rows.map((r) => (
        <div key={r.label}>
          <div
            style={{ display: 'flex', justifyContent: 'space-between', fontSize: 12, lineHeight: '16px', color: text, marginBottom: 4 }}
          >
            <span>{r.label}</span>
            <span>{r.text}</span>
          </div>
          {/* Строка на 2 px выше полоски и сдвинута назад: если столбик занимает строку целиком, Recharts ужимает его до 90% */}
          <div style={{ margin: '-1px 0' }}>
          <BarChart
            layout="vertical"
            width={width}
            height={h + 2}
            data={[{ k: r.label, value: Math.max(0, r.value) }]}
            margin={{ top: 0, right: 0, bottom: 0, left: 0 }}
            barCategoryGap="0%"
          >
            <XAxis type="number" domain={[0, max]} hide />
            <YAxis type="category" dataKey="k" hide />
            <Bar dataKey="value" barSize={h} radius={h / 2} fill={r.color} isAnimationActive={false} />
          </BarChart>
          </div>
        </div>
      ))}
    </div>
  );
}

function kpiFrameStyles({ compact, width, cardRadius, fill, glow, colors }: {
  compact: boolean;
  width: number;
  cardRadius: number;
  fill: string;
  glow: number;
  colors: ReturnType<typeof ui>;
}) {
  const card: CSSProperties = {
    boxSizing: 'border-box',
    width,
    minHeight: compact ? 120 : 250,
    padding: compact ? '12px 16px' : 16,
    borderRadius: cardRadius,
    background: `radial-gradient(120% 90% at 100% 100%, ${mix(fill, glow * 26)} 0%, transparent 62%), ${colors.card}`,
    color: colors.text,
    display: 'flex',
    flexDirection: 'column',
    justifyContent: compact ? 'space-between' : undefined,
    gap: compact ? 6 : undefined,
    fontVariantNumeric: 'tabular-nums',
    overflow: 'hidden',
  };
  const titleStyle: CSSProperties = {
    margin: 0,
    fontSize: compact ? 14 : 16,
    lineHeight: compact ? '18px' : '20px',
    fontWeight: 600,
  };
  return { card, titleStyle };
}

function kpiContentKind({ plan, series, compare }: Pick<KpiCardProps, 'plan' | 'series' | 'compare'>) {
  if (plan) return 'progress';
  if ((series?.length ?? 0) >= kpiMinSpark) return 'spark';
  return compare ? 'delta' : 'number';
}

function kpiNumberLayout({ compact, kind, noChart, compare }: {
  compact: boolean;
  kind: ReturnType<typeof kpiContentKind>;
  noChart: KpiNoChart;
  compare: KpiCompare | undefined;
}): KpiNoChart {
  if (compact || kind === 'progress' || kind === 'spark' || noChart === 'plain') return 'plain';
  return noChart === 'big' || !compare ? 'big' : noChart;
}

function KpiLoading({ variant, subtitle, note, series, plan, compare, unit, noChart = 'plain', sparkShape }: KpiCardProps) {
  const compact = variant === 'compact';
  const kind = kpiContentKind({ plan, series, compare });
  const bare = kpiNumberLayout({ compact, kind, noChart, compare });
  const value = <CardSkeletonBlock width={compact && (kind === 'spark' || kind === 'progress') ? '83%' : '44%'} height={compact ? 24 : 38} part="value" />;
  if (compact) {
    const hasCaption = kind !== 'progress' && Boolean(compare || subtitle || note);
    return (
      <div className="chart-state-kpi-compact" data-kpi-layout={kind}>
        <div className="chart-state-kpi-row">
          <div className="chart-state-kpi-summary" data-has-caption={hasCaption}>{value}</div>
          {kind === 'spark' && <CardSkeletonBlock width={sparkShape === 'columns' ? 66 : 72} height={44} part="spark" />}
        </div>
        {kind === 'progress' && <CardSkeletonBlock height={12} part="progress" />}
      </div>
    );
  }
  return (
    <div className="chart-state-kpi-wide" data-kpi-layout={bare === 'plain' ? kind : bare} data-kpi-subtitle={Boolean(subtitle)}>
      {subtitle && <div className="chart-state-kpi-subtitle" />}
      {bare !== 'big' && <div className="chart-state-kpi-value" style={{ minHeight: unit ? 55 : 46 }}>{value}</div>}
      <div className="chart-state-kpi-middle">
        {kind === 'spark' && <CardSkeletonBlock height={64} roundness={12} part="spark" />}
        {kind === 'progress' && <CardSkeletonBlock height={10} part="progress" />}
        {bare === 'big' && <CardSkeletonBlock width="71%" height={48} part="value" />}
        {bare === 'delta' && <CardSkeletonBlock width="56%" height={30} part="delta" />}
        {bare === 'bars' && (
          <div className="chart-state-kpi-bars" data-skeleton-part="comparison-bars">
            {['100%', '76%'].map((width) => (
              <div key={width}>
                <CardSkeletonBlock width={width} height={8} roundness={4} />
              </div>
            ))}
          </div>
        )}
      </div>
      <div className="chart-state-kpi-footer" />
    </div>
  );
}

export function KpiCard({ loadState = 'ready', onRetry, ...props }: KpiCardProps) {
  if (loadState === 'ready') return <ReadyKpiCard {...props} />;
  const { theme, title, variant, width = 250, radius = defaultCardRadius, cardRadius = radius, accent = 'blue', glow = 0.35 } = props;
  const compact = variant === 'compact';
  const { card, titleStyle } = kpiFrameStyles({ compact, width, cardRadius, fill: paints(theme, accent).fill, glow, colors: ui(theme) });
  return (
    <article style={card}>
      <header style={loadState === 'loading' ? { minHeight: compact ? 28 : undefined, display: 'flex', justifyContent: 'space-between', alignItems: compact ? 'center' : 'flex-start', gap: 8 } : undefined}>
        <h4 style={titleStyle}>{title}</h4>
        {loadState === 'loading' && !compact && props.period && <span className="chart-state-period-chip">{props.period}</span>}
      </header>
      <ChartCardState loadState={loadState} onRetry={onRetry} layout="metric" size={compact ? 'xs' : 's'}>
        <KpiLoading {...props} />
      </ChartCardState>
    </article>
  );
}

function ReadyKpiCard({
  theme,
  variant = 'trend',
  title,
  subtitle,
  value,
  unit = '',
  digits = 0,
  compare: compareIn,
  better,
  series,
  sparkShape = 'line',
  plan,
  expected,
  note,
  accent = 'blue',
  toneColor = false,
  period,
  glow = 0.35,
  buttonGlow = 0.6,
  pointGlow = 0.15,
  fill = 0.15,
  radius = defaultCardRadius,
  cardRadius = radius,
  width = 250,
  motion = false,
  noChart = 'plain',
  onOpen,
  onPeriodClick,
}: KpiCardProps) {
  const c = ui(theme);
  // Нет значения: «Нет данных», без сравнения, графика и цвета карточки
  const empty = value == null || !Number.isFinite(value);
  const val = empty ? 0 : (value as number);
  const compare = empty ? undefined : compareIn;
  const shown = useCount(val, motion && !empty);
  const inner = width - 32;
  const kind = empty ? 'number' : kpiContentKind({ plan, series, compare });
  const share = plan ? val / plan : 0;
  const gap = expected != null ? share - expected : null;
  type State = 'good' | 'warn' | 'bad' | 'neutral';
  const planState: State = gap == null ? (share >= 1 ? 'good' : 'neutral') : gap >= 0 ? 'good' : gap >= -0.1 ? 'warn' : 'bad';
  const diff = compare ? val - compare.base : 0;
  const diffState: State = !compare || !better || diff === 0 ? 'neutral' : diff > 0 === (better === 'up') ? 'good' : 'bad';
  const toneOf: Record<State, string> = { good: c.good, warn: c.warn, bad: c.bad, neutral: c.secondary };
  const tone = toneOf[diffState];
  const planTone = planState === 'neutral' ? c.text : toneOf[planState];
  const state = kind === 'progress' ? planState : diffState;
  const stateAccent: Record<State, KpiAccent> = { good: 'green', warn: 'orange', bad: 'red', neutral: accent };
  const p = paints(theme, empty ? 'gray' : toneColor ? stateAccent[state] : accent);
  const cardGlow = empty ? 0 : glow;
  const ownButtonGlow = empty ? 0 : buttonGlow;
  const pct = compare ? signed((diff / compare.base) * 100, 1) + '%' : '';
  // Процент пишем без пробела (редполитика ДС). Разница двух процентов это процентные пункты
  const pctUnit = unit.trim() === '%';
  const withUnit = (text: string) => withUnitText(text, unit);
  const diffText = compare ? `${withUnitText(signed(diff, digits), pctUnit ? 'п.п.' : unit)} ${compare.label}` : '';
  const compact = variant === 'compact';
  // Вид крупной карточки без графика. bars и delta строятся из compare, без него крупное число
  const bare = empty ? 'plain' : kpiNumberLayout({ compact, kind, noChart, compare });

  const { card, titleStyle } = kpiFrameStyles({ compact, width, cardRadius, fill: p.fill, glow: cardGlow, colors: c });
  const small: CSSProperties = { margin: 0, fontSize: 12, lineHeight: '16px', color: c.secondary };
  const unitText = plan && compact ? `из ${withUnit(fmt(plan, digits))}` : unit;
  const numberText = fmt(motion && !empty ? Math.round(shown * 10 ** digits) / 10 ** digits : val, digits);
  const numberAt = (size: number, lineHeight: string, unitSize = 14) => (
    <div style={{ whiteSpace: 'nowrap', letterSpacing: '-0.02em', fontSize: size, lineHeight }}>
      {numberText}
      {unitText && (
        <span style={{ marginLeft: pctUnit && !(plan && compact) ? 1 : 5, fontSize: unitSize, letterSpacing: 0, color: c.secondary }}>{unitText}</span>
      )}
    </div>
  );
  const noData = <div style={{ fontSize: 16, lineHeight: compact ? '34px' : '20px', color: c.secondary }}>Нет данных</div>;
  const number = empty ? noData : numberAt(compact ? 28 : 40, compact ? '34px' : '46px');
  // Крупное число по центру: до четырёх цифр 56 px, длиннее 44 px, чтобы влезло в 218 px
  const bigSize = numberText.replace(/\D/g, '').length <= 4 ? 56 : 44;
  const arrowNext = (size = 14, top = 6) =>
    compare && (
      <span style={{ color: tone, alignSelf: 'flex-start', marginTop: top }}>
        <Arrow up={diff >= 0} diagonal size={size} />
      </span>
    );
  const OpenTag = onOpen ? 'button' : 'span';
  const openStyle = onOpen ? button : { ...button, cursor: 'default' };
  const openButton = (
    <OpenTag
      {...(onOpen ? { type: 'button' as const, 'aria-label': 'Подробнее', onClick: onOpen } : { 'aria-hidden': true })}
      style={
        compact
          ? { ...openStyle, width: 28, height: 28, borderRadius: '50%', color: p.fill, background: mix(p.fill, 16) }
          : {
              ...openStyle,
              width: 32,
              height: 32,
              borderRadius: '50%',
              color: 'var(--on-dark-text-primary, #F2F5F8F5)',
              background: p.fill,
              boxShadow:
                ownButtonGlow > 0
                  ? `0 ${4 * ownButtonGlow}px ${20 * ownButtonGlow}px ${mix(p.fill, 75 * ownButtonGlow)}`
                  : undefined,
            }
      }
    >
      {compact ? (
        <Arrow up diagonal />
      ) : (
        <svg width="14" height="14" viewBox="0 0 16 16" aria-hidden="true">
          <path d="M3 8h10M9 4l4 4-4 4" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      )}
    </OpenTag>
  );

  if (compact) {
    let second: ReactNode = subtitle ?? note;
    if (kind === 'spark' && compare)
      second = (
        <>
          <span style={{ color: tone, display: 'inline-flex', alignItems: 'center', gap: 2 }}>
            <Arrow up={diff >= 0} size={13} />
            {pct}
          </span>{' '}
          {compare.label}
        </>
      );
    else if (compare) second = diffText;
    return (
      <article style={card}>
        <header style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: 8 }}>
          <h4 style={titleStyle}>{title}</h4>
          {openButton}
        </header>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-end', gap: 8 }}>
          <div style={{ minWidth: 0 }}>
            <div style={{ display: 'flex', alignItems: 'baseline', gap: 8 }}>
              {number}
              {compare && kind !== 'spark' && (
                <span style={{ color: tone, display: 'inline-flex', alignItems: 'center', gap: 2, fontSize: 14, lineHeight: '18px' }}>
                  <Arrow up={diff >= 0} />
                  {pct}
                </span>
              )}
            </div>
            {kind !== 'progress' && <p style={{ ...small, whiteSpace: 'nowrap' }}>{second}</p>}
          </div>
          {kind === 'spark' &&
            series &&
            (sparkShape === 'columns' ? (
              <DotColumns series={series} color={p.fill} glow={glow} motion={motion} />
            ) : (
              <MiniSpark series={series} color={p.fill} glow={glow} fill={fill} shape={sparkShape} motion={motion} />
            ))}
          {kind === 'progress' && <span style={{ fontSize: 16, lineHeight: '34px', fontWeight: 500, color: planTone }}>{fmt(share * 100)}%</span>}
        </div>
        {kind === 'progress' && <DotProgress share={share} color={p.fill} track={c.track} glow={glow} width={inner} expected={expected} tick={c.secondary} />}
      </article>
    );
  }

  let foot: ReactNode = note;
  if (compare && bare !== 'delta')
    foot = (
      <>
        <b style={{ color: tone, fontWeight: 500 }}>{pct}</b> {diffText}
      </>
    );
  if (plan)
    foot = (
      <>
        <b style={{ fontWeight: 500, color: planTone }}>{fmt(share * 100)}% плана</b> из {withUnit(fmt(plan, digits))}
        {expected != null && <>, по темпу {fmt(expected * 100)}%</>}
      </>
    );
  if (empty) foot = null;
  const PeriodTag = onPeriodClick ? 'button' : 'span';
  return (
    <article style={card}>
      <header style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', gap: 8 }}>
        <h4 style={titleStyle}>{title}</h4>
        {period && (
          <PeriodTag
            {...(onPeriodClick && { type: 'button' as const, onClick: onPeriodClick })}
            style={{
              ...button,
              cursor: onPeriodClick ? 'pointer' : 'default',
              display: 'inline-flex',
              alignItems: 'center',
              gap: 4,
              padding: '4px 10px',
              borderRadius: 999,
              fontSize: 12,
              lineHeight: '16px',
              color: c.text,
              background: c.track,
              whiteSpace: 'nowrap',
            }}
          >
            {period}
            {onPeriodClick && (
              <svg width="10" height="10" viewBox="0 0 10 10" aria-hidden="true">
                <path d="M2 3.5 5 6.5 8 3.5" fill="none" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" />
              </svg>
            )}
          </PeriodTag>
        )}
      </header>
      {subtitle && <p style={{ ...small, marginTop: 10 }}>{subtitle}</p>}
      {!empty && bare !== 'big' && (
        <div style={{ display: 'flex', alignItems: 'baseline', gap: 8 }}>
          {number}
          {bare !== 'delta' && arrowNext()}
        </div>
      )}
      <div style={{ flex: 1, display: 'flex', flexDirection: 'column', justifyContent: 'center', minHeight: 0 }}>
        {empty && <div style={{ textAlign: 'center' }}>{noData}</div>}
        {bare === 'big' && (
          <div style={{ display: 'flex', alignItems: 'baseline', gap: 8 }}>
            {numberAt(bigSize, bigSize + 4 + 'px', 16)}
            {arrowNext(18, 10)}
          </div>
        )}
        {bare === 'bars' && compare && (
          <CompareBars
            rows={[
              { label: 'Сейчас', value: val, text: withUnit(fmt(val, digits)), color: p.fill },
              { label: 'База', value: compare.base, text: withUnit(fmt(compare.base, digits)), color: c.tertiary },
            ]}
            text={c.secondary}
            width={inner}
          />
        )}
        {bare === 'delta' && compare && (
          <div>
            <div style={{ display: 'flex', alignItems: 'center', gap: 6, color: tone, whiteSpace: 'nowrap' }}>
              <Arrow up={diff >= 0} diagonal size={20} />
              <span style={{ fontSize: 28, lineHeight: '32px', letterSpacing: '-0.02em' }}>{signed(diff, digits)}</span>
              <span style={{ fontSize: 14, lineHeight: '18px', alignSelf: 'flex-end', marginBottom: 3 }}>{pctUnit ? 'п.п.' : unit}</span>
            </div>
            <p style={{ ...small, marginTop: 4 }}>
              <b style={{ color: tone, fontWeight: 500 }}>{pct}</b> {compare.label}
            </p>
          </div>
        )}
        {kind === 'spark' && series && (
          <TrendArea
            series={series}
            color={p.stroke}
            ring={c.solidCard}
            glow={glow}
            pointGlow={pointGlow}
            fill={fill}
            motion={motion}
            width={inner}
          />
        )}
        {kind === 'progress' && (
          <TrendBar
            share={share}
            color={p.fill}
            track={c.track}
            ring={c.solidCard}
            glow={glow}
            motion={motion}
            expected={expected}
            tick={c.secondary}
            width={inner}
          />
        )}
      </div>
      <footer
        style={{
          paddingTop: 8,
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'flex-end',
          gap: 12,
          fontSize: 12,
          lineHeight: '16px',
          color: c.secondary,
        }}
      >
        <span>{foot}</span>
        {openButton}
      </footer>
    </article>
  );
}
