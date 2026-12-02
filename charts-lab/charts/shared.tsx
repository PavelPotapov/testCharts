import {
  createContext,
  useCallback,
  useContext,
  useMemo,
  type CSSProperties,
  type ReactNode,
} from 'react';
import {
  CartesianGrid,
  RechartsThemeProvider,
  ResponsiveContainer,
  useChartWidth,
  useActiveTooltipCoordinate,
  useActiveTooltipLabel,
  usePlotArea,
  useRechartsTheme,
  useXAxisTicks,
  type RechartsTheme,
} from 'recharts';

import { formatAxisTick, monthIndex } from './format.js';
export { monthIndex, periodTitle } from './format.js';
import { hoverStyles, type InteractiveTooltipOptions } from './interactions.js';
import { dataTokens, tableTokens } from './theme.js';

export type Row = Record<string, string | number | null>;
export interface Series {
  key: string;
  label: string;
  color: string;
  strokeColor?: string;
  dash?: string;
}
export interface Motion {
  enabled?: boolean;
  duration?: number;
  delay?: number;
  easing?: 'linear' | 'ease-in-out' | 'ease-out';
}
export interface FrameProps {
  height?: number;
  title: string;
  motion?: Motion;
  chartTheme?: RechartsTheme;
  tooltip?: InteractiveTooltipOptions;
  legendPosition?: 'top' | 'bottom' | 'left' | 'right';
}
export interface AxesOptions {
  xVisible?: boolean;
  yVisible?: boolean;
  reverseX?: boolean;
  reverseY?: boolean;
  xSide?: 'top' | 'bottom';
  ySide?: 'left' | 'right';
  fontSize?: number;
  xAngle?: number;
  gridPattern?: string;
  /** soft: редкая в обе стороны, вертикальные линии у каждой gridEvery-й категории.
      Это вид простых графиков по умолчанию. Остальные значения как раньше */
  gridDirection?: 'auto' | 'horizontal' | 'vertical' | 'both' | 'soft';
  gridWidth?: number;
  /** Насыщенность линий сетки, 0–1. У простых графиков по умолчанию 0,3: сетка едва видна */
  gridOpacity?: number;
  /** При gridDirection 'soft': вертикальные линии у каждой N-й категории. По умолчанию 3, по кварталам */
  gridEvery?: number;
  /** Сетка только в графике не уже этого, px. У простых графиков по умолчанию 360:
      в карточке в одну колонку (250 px) сетки нет, в две колонки (510 px) есть */
  gridMinWidth?: number;
}
export function cartesianDecoration(
  styles: ReturnType<typeof useChartStyles>,
  options: AxesOptions = {},
  vertical = false,
  horizontal = true
) {
  const tick = { ...styles.axis.tick, fontSize: options.fontSize ?? 12 };
  const direction = options.gridDirection ?? 'auto';
  return {
    x: {
      ...styles.axis,
      tick,
      // Числа на оси по редполитике («14 000», «1,2 млн»), категории как есть.
      tickFormatter: formatAxisTick,
      hide: options.xVisible === false,
      reversed: options.reverseX,
      orientation: options.xSide,
      angle: options.xAngle,
      height: options.xAngle ? 48 : undefined,
    },
    y: {
      ...styles.axis,
      tick,
      tickFormatter: formatAxisTick,
      // Ширина по самой длинной подписи: при 42 px пятизначные числа обрезались.
      width: 'auto' as const,
      hide: options.yVisible === false,
      reversed: options.reverseY,
      orientation: options.ySide,
    },
    grid: {
      stroke: styles.gridStroke,
      strokeDasharray: options.gridPattern ?? '3 5',
      strokeWidth: options.gridWidth,
      vertical: direction === 'auto' ? vertical : direction !== 'horizontal',
      horizontal: direction === 'auto' ? horizontal : direction !== 'vertical',
    },
  };
}
export interface CartesianProps extends FrameProps {
  data: Row[];
  categoryKey: string;
  axes?: AxesOptions;
  series: Series[];
  grid?: boolean;
}

// ——— Сетка простых графиков ———
// Тонкая сплошная, горизонтальная и вертикальная, редкая и очень бледная.
// Только в широком графике: в узкой карточке она шумит
export const softGrid = {
  pattern: '',
  direction: 'soft' as const,
  opacity: 0.3,
  every: 3,
  minWidth: 360,
};
export function SoftGrid({
  styles,
  axes = {},
  count,
  band,
  categoryLines = true,
  layout = 'horizontal',
}: {
  styles: ReturnType<typeof useChartStyles>;
  axes?: AxesOptions;
  /** Число категорий: вертикальные линии у каждой N-й */
  count: number;
  /** Категории полосами (столбцы) или точками (линия, область) */
  band: boolean;
  /** Линии по категориям. У горизонтальных столбцов только по значениям */
  categoryLines?: boolean;
  /** vertical у горизонтальных столбцов: категории по вертикали */
  layout?: 'horizontal' | 'vertical';
}) {
  const width = useChartWidth();
  const every = Math.max(1, Math.round(axes.gridEvery ?? softGrid.every));
  const direction = axes.gridDirection ?? softGrid.direction;
  // soft: в обе стороны, линии по категориям редкие. Остальные значения как в
  // cartesianDecoration: auto только по значениям, both, horizontal, vertical у каждой категории
  const sparse = direction === 'soft';
  const across =
    sparse || direction === 'both' || direction === 'vertical' || (direction === 'auto' && layout === 'vertical');
  const along =
    sparse || direction === 'both' || direction === 'horizontal' || (direction === 'auto' && layout === 'horizontal');
  // Линии по категориям между полосами (у столбцов) или на точках (у линии),
  // у краёв графика линий нет: там ось
  const points = useCallback(
    (start: number, size: number) => {
      const xs: number[] = [];
      const step = band ? size / Math.max(1, count) : size / Math.max(1, count - 1);
      for (let i = every; i < count; i += every) {
        const at = start + i * step;
        if (at > start + 1 && at < start + size - 1) xs.push(at);
      }
      return xs;
    },
    [band, count, every]
  );
  const vertical = useCallback(
    ({ offset }: { offset: { left?: number; width?: number } }) =>
      points(offset.left ?? 0, offset.width ?? 0),
    [points]
  );
  const horizontal = useCallback(
    ({ offset }: { offset: { top?: number; height?: number } }) =>
      points(offset.top ?? 0, offset.height ?? 0),
    [points]
  );
  if (width != null && width < (axes.gridMinWidth ?? softGrid.minWidth)) return null;
  // Линии по значениям: горизонтальные, у горизонтальных столбцов вертикальные.
  // По категориям наоборот, их можно выключить
  return (
    <CartesianGrid
      stroke={styles.gridStroke}
      strokeDasharray={axes.gridPattern ?? softGrid.pattern}
      strokeWidth={axes.gridWidth}
      strokeOpacity={axes.gridOpacity ?? softGrid.opacity}
      vertical={layout === 'vertical' || !sparse ? across : categoryLines && across}
      horizontal={layout === 'horizontal' || !sparse ? along : categoryLines && along}
      {...(sparse &&
        categoryLines &&
        (layout === 'vertical'
          ? { horizontalCoordinatesGenerator: horizontal }
          : { verticalCoordinatesGenerator: vertical }))}
    />
  );
}

// ——— Текущий период и будущее ———
// Как у столбцов «Фокус» (выбор дизайнера 25.11): текущий период жирной подписью
// на оси, будущие периоды бледнее и мягкой штриховкой

/** Вид штриховки: шаг и толщина штриха в px, насыщенность штриха и подложки, контур, 0–1 */
export interface HatchStyle {
  gap?: number;
  width?: number;
  opacity?: number;
  background?: number;
  outline?: number;
}
/** «Мягкая широкая» без контура */
export const hatchDefault: Required<HatchStyle> = {
  gap: 7,
  width: 2.6,
  opacity: 0.3,
  background: 0.04,
  outline: 0,
};
export function HatchPattern({
  id,
  color,
  look = hatchDefault,
}: {
  id: string;
  color: string;
  look?: Required<HatchStyle>;
}) {
  return (
    <pattern
      id={id}
      patternUnits="userSpaceOnUse"
      width={look.gap}
      height={look.gap}
      patternTransform="rotate(45)"
    >
      <rect width={look.gap} height={look.gap} fill={color} fillOpacity={look.background} />
      <rect width={look.width} height={look.gap} fill={color} fillOpacity={look.opacity} />
    </pattern>
  );
}
/** Текущий период в пределах данных или undefined */
export function currentOf(data: Row[], currentIndex?: number) {
  return currentIndex != null && currentIndex >= 0 && currentIndex < data.length
    ? currentIndex
    : undefined;
}

// ——— Подписи месяцев на оси ———
// Решения дизайнера 30.11 для всех графиков по месяцам. Текущий и выбранный месяц
// жирным голубым текстом, без подложки. Если все месяцы не помещаются, подписи
// по кварталам «1 кв.», а месяц под курсором или выбранный встаёт вместо подписи
// своего квартала. Квартал с текущим месяцем жирный голубой
/** Цвет текущего и выбранного периода */
export const accentText = 'var(--text-accent, #0B7ECB)';

export type PeriodMark = 'current' | 'selected' | 'hover' | 'quarter' | 'month';
export interface PeriodLabel {
  text: string;
  mark: PeriodMark;
  /** Будущий период или квартал целиком в будущем */
  future: boolean;
}
/**
 * Какие подписи видны на оси категорий и под каким периодом. spacing расстояние
 * между соседними периодами в px. Ключ номер периода, под которым стоит подпись
 */
export function periodLayout({
  labels,
  spacing,
  fontSize = 12,
  current,
  selected,
  hover,
}: {
  labels: string[];
  spacing: number;
  fontSize?: number;
  current?: number;
  selected?: number;
  hover?: number;
}) {
  const out = new Map<number, PeriodLabel>();
  const count = labels.length;
  if (!count) return out;
  // Ширина подписи шрифтом SB Sans Text примерно: «1 кв.» около 26 px при 12 px
  const textWidth = (text: string, bold: boolean) => text.length * fontSize * (bold ? 0.6 : 0.55);
  const longest = labels.reduce((n, t) => Math.max(n, t.length), 1);
  const fits = spacing >= longest * fontSize * 0.62 + 8;
  const months = labels.map(monthIndex);
  const isMonths = months.every((m) => m >= 0);
  const future = (i: number) => current != null && i > current;
  // Месяц под курсором выделяется только в кварталах, где он встаёт вместо подписи квартала
  const markOf = (i: number): PeriodMark =>
    i === selected ? 'selected' : i === current ? 'current' : !fits && i === hover ? 'hover' : 'month';
  // Кандидаты по важности, ставим по очереди и пропускаем те, что наезжают на уже поставленные
  const wanted: { at: number; label: PeriodLabel }[] = [];
  const month = (i: number) => ({ at: i, label: { text: labels[i], mark: markOf(i), future: future(i) } });
  if (fits) {
    for (let i = 0; i < count; i++) wanted.push(month(i));
  } else if (isMonths) {
    // Кварталы подряд идущими группами: у периода со сдвигом в конце снова «1 кв.»
    const groups: [number, number][] = [];
    for (let i = 0; i < count; i++) {
      const last = groups[groups.length - 1];
      if (last && Math.floor(months[i] / 3) === Math.floor(months[last[1]] / 3) && months[i] > months[last[1]]) last[1] = i;
      else groups.push([i, i]);
    }
    for (const i of [selected, hover]) if (i != null && i >= 0 && i < count) wanted.push(month(i));
    // Квартал с текущим месяцем ставим первым: он виден всегда
    const now = (g: [number, number]) => current != null && current >= g[0] && current <= g[1];
    groups.sort((x, y) => Number(now(y)) - Number(now(x)));
    for (const [a, b] of groups) {
      const shown = [selected, hover].some((i) => i != null && i >= a && i <= b);
      if (shown) continue;
      const mark: PeriodMark = current != null && current >= a && current <= b ? 'current' : 'quarter';
      wanted.push({
        at: Math.floor((a + b) / 2),
        label: { text: `${Math.floor(months[a] / 3) + 1} кв.`, mark, future: future(a) },
      });
    }
  } else {
    // Не месяцы: через равный шаг от текущего, текущий и выбранный всегда
    const step = Math.max(1, Math.ceil((longest * fontSize * 0.62 + 8) / Math.max(1, spacing)));
    const anchor = selected ?? current ?? count - 1;
    for (const i of [selected, current]) if (i != null && i >= 0 && i < count) wanted.push(month(i));
    for (let i = 0; i < count; i++) if ((i - anchor) % step === 0) wanted.push(month(i));
  }
  const taken: [number, number][] = [];
  for (const { at, label } of wanted) {
    if (out.has(at)) continue;
    const half = textWidth(label.text, label.mark !== 'month' && label.mark !== 'quarter') / 2 + 2;
    const from = at * spacing - half;
    const to = at * spacing + half;
    if (taken.some(([l, r]) => from < r && to > l)) continue;
    taken.push([from, to]);
    out.set(at, label);
  }
  return out;
}
/** Вид подписи периода: текущий и выбранный жирным голубым, под курсором жирным, будущее бледнее */
export function periodLabelStyle(label: PeriodLabel, ink?: string) {
  const strong = label.mark === 'current' || label.mark === 'selected';
  return {
    fill: strong ? accentText : ink,
    fillOpacity: strong || label.mark === 'hover' ? 1 : label.future ? 0.45 : undefined,
    fontWeight: strong || label.mark === 'hover' ? 600 : undefined,
  };
}

interface PeriodInfo {
  labels: string[];
  categories: string[];
  current?: number;
  selected?: number;
  fontSize: number;
  band: boolean;
  ink?: string;
  /** Сдвиг подписей вниз, px */
  offset: number;
}
const PeriodContext = createContext<PeriodInfo | null>(null);
/** Сведения для подписей периодов. Оборачивает график целиком */
export function PeriodAxis({
  data,
  categoryKey,
  labelKey,
  current,
  selected,
  fontSize = 12,
  band,
  ink,
  offset = 0,
  children,
}: {
  data: Row[];
  categoryKey: string;
  labelKey?: string;
  current?: number;
  /** Выбранный период: жирным голубым, в кварталах встаёт вместо подписи своего квартала */
  selected?: number;
  fontSize?: number;
  band: boolean;
  ink?: string;
  offset?: number;
  children: ReactNode;
}) {
  const labels = useMemo(
    () => data.map((row) => String(row[labelKey ?? categoryKey] ?? '')),
    [data, categoryKey, labelKey]
  );
  const value = useMemo(
    () => ({
      labels,
      categories: labelKey == null ? labels : data.map((row) => String(row[categoryKey] ?? '')),
      current, selected, fontSize, band, ink, offset,
    }),
    [labels, data, categoryKey, labelKey, current, selected, fontSize, band, ink, offset]
  );
  return <PeriodContext.Provider value={value}>{children}</PeriodContext.Provider>;
}
type TickProps = {
  x?: number | string;
  y?: number | string;
  index?: number;
  fill?: string;
  payload?: { value?: unknown; index?: number };
};
// Функция подписи постоянная, сведения из контекста: новая функция в настройках
// оси перезапускала бы анимацию графика
function PeriodTick(props: TickProps) {
  const info = useContext(PeriodContext);
  const plot = usePlotArea();
  const chartWidth = useChartWidth();
  const activeLabel = useActiveTooltipLabel();
  const activeX = useActiveTooltipCoordinate()?.x;
  const ticks = useXAxisTicks();
  if (!info) return null;
  const index = Number(props.index ?? props.payload?.index ?? 0);
  const width = plot?.width ?? 0;
  const count = info.labels.length;
  const spacing = info.band ? width / Math.max(1, count) : width / Math.max(1, count - 1);
  const hovered = activeLabel == null ? undefined : String(activeLabel);
  let hoverAt = hovered == null ? -1 : info.categories.indexOf(hovered);
  if (hovered != null && hoverAt >= 0 && activeX != null && info.categories.lastIndexOf(hovered) !== hoverAt) {
    // У одинаковых подписей позиция подсказки указывает на нужный период.
    let nearest = Infinity;
    ticks?.forEach((tick, tickIndex) => {
      const at = tick.index ?? tickIndex;
      const distance = Math.abs(tick.coordinate - activeX);
      if (info.categories[at] === hovered && distance < nearest) {
        nearest = distance;
        hoverAt = at;
      }
    });
  }
  const layout = periodLayout({
    labels: info.labels,
    spacing,
    fontSize: info.fontSize,
    current: info.current,
    selected: info.selected,
    hover: hoverAt >= 0 ? hoverAt : undefined,
  });
  const label = layout.get(index);
  if (!label) return <g />;
  // Подпись может выйти за поле графика, но не за край самого графика
  const half = (label.text.length * info.fontSize * 0.62) / 2;
  const left = half + 1;
  const right = (chartWidth ?? (plot?.x ?? 0) + width) - half - 1;
  const x = Math.min(Math.max(Number(props.x ?? 0), left), Math.max(left, right));
  const look = periodLabelStyle(label, props.fill ?? info.ink);
  return (
    <text
      x={x}
      y={Number(props.y ?? 0) + info.offset}
      dy="0.71em"
      textAnchor="middle"
      fontSize={info.fontSize}
      {...look}
    >
      {label.text}
    </text>
  );
}
/** Подпись периода на оси категорий: tick={renderPeriodTick} и interval={0} внутри PeriodAxis */
export const renderPeriodTick = (props: TickProps) => <PeriodTick {...props} />;

// Граница прошлого и будущего для заливок линии и области. Своим слоем по полю
// графика: ReferenceArea попадала бы в настройки шкалы и перезапускала анимацию.
// Заливка ряда с классом `${id}-past` видна до текущего периода, с `${id}-future` после.
// Recharts не передаёт clipPath заливке, поэтому обрезка через класс
export function FutureClip({
  id,
  count,
  current,
  band,
}: {
  id: string;
  count: number;
  current?: number;
  band: boolean;
}) {
  const plot = usePlotArea();
  if (!plot || current == null || count < 2) return null;
  // У точек граница на текущем периоде (там кончается факт), у полос после него
  const at = band
    ? plot.x + ((current + 1) * plot.width) / count
    : plot.x + (current * plot.width) / (count - 1);
  const top = plot.y - 40;
  const height = plot.height + 80;
  return (
    <g pointerEvents="none">
      <defs>
        <clipPath id={id + '-past'}>
          <rect x={plot.x - 40} y={top} width={Math.max(0, at - plot.x + 40)} height={height} />
        </clipPath>
        <clipPath id={id + '-future'}>
          <rect x={at} y={top} width={Math.max(0, plot.x + plot.width + 40 - at)} height={height} />
        </clipPath>
      </defs>
      <style>{`.${id}-past .recharts-area-area{clip-path:url(#${id}-past)}.${id}-future .recharts-area-area{clip-path:url(#${id}-future)}`}</style>
    </g>
  );
}
// Значок ряда в легенде по виду ряда: столбцу и доле квадрат, линии отрезок,
// плану пунктир. Без shape остаётся прежний прямоугольник 10 на 5.
export type LegendShape = 'square' | 'line' | 'dash';
export interface LegendItem {
  label: string;
  color?: string;
  shape?: LegendShape;
}
function LegendMarker({ shape, color }: { shape?: LegendShape; color?: string }) {
  const box = { marginRight: 6, verticalAlign: 'middle' } as const;
  if (shape === 'square') {
    return (
      <svg aria-hidden="true" width={10} height={10} style={box}>
        <rect width={10} height={10} rx={2} fill={color} />
      </svg>
    );
  }
  if (shape === 'line' || shape === 'dash') {
    return (
      <svg aria-hidden="true" width={16} height={10} style={box}>
        <line
          x1={1}
          y1={5}
          x2={15}
          y2={5}
          stroke={color}
          strokeWidth={2}
          strokeLinecap="round"
          strokeDasharray={shape === 'dash' ? '3 4' : undefined}
        />
      </svg>
    );
  }
  return (
    <i
      aria-hidden="true"
      style={{
        display: 'inline-block',
        width: 10,
        height: 5,
        marginRight: 4,
        background: color,
      }}
    />
  );
}
export function Frame({
  title,
  height = 320,
  chartTheme,
  children,
  legendItems = [],
  legendPosition,
}: FrameProps & {
  children: ReactNode;
  legendItems?: LegendItem[];
}) {
  const side = legendPosition === 'left' || legendPosition === 'right';
  const legend = legendPosition && legendItems.length > 0 && (
    <div
      aria-label="Легенда"
      className="chart-frame-legend"
      style={{
        display: 'flex',
        flexDirection: side ? 'column' : 'row',
        flexWrap: 'wrap',
        justifyContent: 'center',
        gap: '4px 12px',
        fontSize: 12, // body-xs SDDS, как подписи осей
        padding: 4,
        maxWidth: side ? '32%' : undefined,
        overflowWrap: 'anywhere',
      }}
    >
      {legendItems.map((entry, i) => (
        <span key={i}>
          <LegendMarker shape={entry.shape} color={entry.color} />
          {entry.label}
        </span>
      ))}
    </div>
  );
  const chart = (
    <div
      role="group"
      aria-label={title}
      className="chart-frame"
      style={{
        width: '100%',
        height,
        minWidth: 0,
        display: 'flex',
        flexDirection: side ? 'row' : 'column',
      }}
    >
      <style>{hoverStyles}</style>
      {(legendPosition === 'top' || legendPosition === 'left') && legend}
      <div style={{ flex: '1 1 0%', minWidth: 0, minHeight: 0 }}>
        <ResponsiveContainer width="100%" height="100%">
          {children}
        </ResponsiveContainer>
      </div>
      {(legendPosition === 'bottom' || legendPosition === 'right') && legend}
    </div>
  );
  return chartTheme ? (
    <RechartsThemeProvider value={chartTheme}>{chart}</RechartsThemeProvider>
  ) : (
    chart
  );
}
export function animation(motion?: Motion) {
  return {
    isAnimationActive: motion?.enabled === false ? false : ('auto' as const),
    animationBegin: motion?.delay,
    animationDuration: motion?.duration ?? 650,
    animationEasing: motion?.easing ?? ('ease-out' as const),
  };
}
export const axis = {
  axisLine: false,
  tickLine: false,
  tickMargin: 9,
  tick: {
    fill: `var(--chart-axis, ${tableTokens.light.textDark})`,
    fontSize: 12,
  },
};
export const gridColor = `var(--chart-grid, ${tableTokens.light.borderColor})`;
export const margin = { top: 18, right: 18, bottom: 6, left: 2 };

const themedAxis = { ...axis, tick: { fontSize: 12 } };

type ChartStyles = {
  axis: typeof axis | typeof themedAxis;
  gridStroke: string | undefined;
  referenceStroke: string;
  bandFill: string;
  surface: CSSProperties['backgroundColor'];
  text: CSSProperties['color'];
};

export function useChartStyles(chartTheme?: RechartsTheme): ChartStyles {
  const inheritedTheme = useRechartsTheme();
  const theme = chartTheme ?? inheritedTheme;
  return {
    axis: theme ? themedAxis : axis,
    gridStroke: theme ? undefined : gridColor,
    referenceStroke: theme?.reference?.stroke ?? dataTokens.light['data-gray'],
    bandFill:
      typeof theme?.cursor?.fill === 'string' && theme.cursor.fill !== 'none'
        ? theme.cursor.fill
        : tableTokens.light.bgHeader,
    // Цвет под точками и между долями. Фон графика теперь прозрачный (цвет даёт
    // карточка), поэтому берём цвет карточки: --chart-surface, если карточка
    // его задала, иначе сплошную карточку SDDS.
    surface:
      theme?.chart?.backgroundColor &&
      theme.chart.backgroundColor !== 'transparent'
        ? theme.chart.backgroundColor
        : `var(--chart-surface, var(--surface-solid-card, ${tableTokens.light.bgCell}))`,
    text: theme?.typography?.color,
  };
}
