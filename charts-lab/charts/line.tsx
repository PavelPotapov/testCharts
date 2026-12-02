import { createContext, useCallback, useContext, useId, useMemo, useRef, useState, type KeyboardEvent, type ReactNode } from 'react';
import {
  Area,
  ComposedChart,
  Line,
  LineChart as Engine,
  ReferenceLine,
  XAxis,
  YAxis,
  matchByDataKey,
  usePlotArea,
  useChartHeight,
  DefaultZIndexes,
  useYAxisScale,
  useChartWidth,
  useRechartsTheme,
  ZIndexLayer,
  type CurveType,
} from 'recharts';
import {
  cartesianDecoration,
  Frame,
  FutureClip,
  HatchPattern,
  hatchDefault,
  PeriodAxis,
  renderPeriodTick,
  SoftGrid,
  animation,
  margin,
  useChartStyles,
} from './shared.js';
import type { CartesianProps, HatchStyle, Row, Series } from './shared.js';
import { exactPeriodTitle, formatAxisTick, formatNumber, shortMonthLabel } from './format.js';

import {
  markerProps,
  InteractiveTooltip,
  type MarkerOptions,
} from './interactions.js';

/** forecast: прогноз точками того же цвета, что факт; на будущем выбранном месяце точка встаёт на него */
type LineSeries = Omit<Series, 'color'> & { color?: string; dash?: string; forecast?: boolean };

/** Когда подписи месяцев не помещаются: кварталы «1 кв.» (по редполитике, с точкой) или через равный шаг */
export type LineTickMode = 'skip' | 'quarters';
/** Уровень отсчёта, как у котировок: выше линия и заливка цветом up, ниже цветом down */
export interface LineBaseline {
  value: number;
  label: string;
  up: string;
  down: string;
}

/** Штриховка будущих периодов: шаг и толщина штриха в px, насыщенность штриха и подложки 0-1. Общая, charts/shared.tsx */
export type LineHatch = HatchStyle;

/** Как отмечен выбранный период: точка с пунктиром до оси, подложка столбца, плашка со значением. */
export type LineSelectedMark = 'dot' | 'band' | 'pin';
/** Будущие периоды после текущего: штриховка столбцом до плана, штриховка всей зоной, прогноз пунктиром. */
export type LineFuture = 'hatch' | 'zone' | 'forecast' | 'none';

export interface LineChartProps
  extends Omit<CartesianProps, 'series'>,
    MarkerOptions {
  valueLabels?: boolean;
  series: LineSeries[];
  strokeWidth?: number;
  curve?: CurveType;
  connectNulls?: boolean;
  animationKey?: string;
  /** Точка на последнем значении сплошных линий, как у спарклайна карточки */
  lastDot?: boolean;

  // Вид «Фокус», как у столбцов в карточке. Всё выключено, пока не задано.
  /** Показывает точку там, где из-за пропусков у значения нет отрезка линии. */
  isolatedDots?: boolean;
  /** Выбранный период: на нём точка, подпись в плашке. Щелчок по графику вызывает onSelect. */
  selectedIndex?: number;
  onSelect?: (row: Row, index: number) => void;
  /** В режиме выбора по полосам разрешает наведение и выбор периодов после currentIndex. */
  selectFuturePeriods?: boolean;
  selectedMark?: LineSelectedMark;
  /** Подпись выбранного периода на оси в цветной плашке */
  labelChip?: boolean;
  /** Текущий период: подпись жирная, будущие бледнее. Включает вид «Фокус», как и раньше.
      С plainPeriods график остаётся простым и только отмечает текущий период */
  currentIndex?: number;
  /** Простой график с текущим периодом: подпись месяца жирным голубым, будущее штриховкой
      под линиями, без вида «Фокус». По умолчанию нет */
  plainPeriods?: boolean;
  /** Будущее после текущего периода. По умолчанию у простого графика (plainPeriods) штриховка
      под линиями, в «Фокусе» никак. hatch в «Фокусе» столбец штриховкой до плана */
  future?: LineFuture;
  hatch?: LineHatch;
  /** Заливка под линией факта, насыщенность сверху 0-1, книзу в прозрачность */
  areaFill?: number;
  /** Свечение линии факта и выбранной точки 0-1, как у спарклайна карточки */
  glow?: number;
  /** Постоянный план одной линией, подпись справа за её концом */
  target?: { value: number; label?: string };
  /** Подпись пунктирного ряда («План») справа за концом линии вместо легенды */
  endLabels?: boolean;
  /** После выбранного периода линии серые: видно, до какого дня смотрим, как в примере сравнения двух рядов */
  tail?: boolean;
  /** Подпись выбранного периода над пунктиром */
  guideLabel?: boolean;
  /** Выбор наведением: номер периода под курсором, undefined, когда курсор ушёл */
  onHover?: (index: number | undefined) => void;
  /** Подписи периодов с ровным шагом от начала, кратным числу (7 для дней) */
  tickEvery?: number;
  /** Ширина подложки и столбца штриховки в долях периода */
  bandFill?: number;
  radius?: number;

  // Выбранные дизайнером 29.11 варианты (страница вариантов 28.11), всё выключено, пока не задано
  /** Когда месяцы не помещаются: кварталы или через равный шаг. По умолчанию кварталы, правило дизайнера 30.11 для всех графиков по месяцам */
  tickMode?: LineTickMode;
  /** Запас шкалы снизу и сверху в долях размаха данных, в «Фокусе». По умолчанию 0,08 и 0,08 */
  valuePad?: [number, number];
  /** Подпись «План» над началом пунктира плана: в конце её закрывал бы выбранный месяц */
  planStartLabel?: boolean;
  /** В последнем периоде прогноз и план рядом: точка плана, кольцо прогноза и оба числа справа */
  endCompare?: boolean;
  /** Выделенный ряд, остальные серые. Наведение на линию или подпись вызывает onHighlight */
  highlight?: string;
  /** click: щелчок закрепляет ряд, наведение только показывает */
  onHighlight?: (key: string | undefined, click?: boolean) => void;
  /** Подписи рядов у концов линий вместо легенды: раздвинутые по высоте концов или ровным столбиком */
  seriesLabels?: 'spread' | 'even';
  /** Ширина колонки подписей рядов справа, px. По умолчанию зависит от текста и режима подписей. */
  seriesLabelWidth?: number;
  /** Уровень отсчёта: тонкая линия от первой точки, выше зелёное, ниже красное, подпись словами */
  baseline?: LineBaseline;
  /** Тонкие линии на наибольшем и наименьшем значении факта, числа у левого края */
  rangeLines?: boolean;
  /** Свечение под самой линией, а не только у выбранной точки. По умолчанию есть */
  lineGlow?: boolean;
}

// Цвета текста SDDS, число после запятой только запасное
const accentText = 'var(--text-accent, #0B7ECB)';
const secondaryText = 'var(--text-secondary, #485056B0)';
const tertiaryText = 'var(--text-tertiary, #707C847A)';
const trackLine = 'var(--surface-transparent-secondary, #ADB9C238)';
/** Ширина подписи шрифтом 12 px примерно: для раскладки подписей до отрисовки */
const textWidth = (text: string, size = 12) => text.length * size * 0.58;
const endLabelFontSize = 12;
const endLabelRowHeight = 16;
const endLabelGutterStart = 21;
const endLabelGutterEnd = 4;
const isValue = (value: unknown): value is number => typeof value === 'number' && Number.isFinite(value);

/** Раздвижка подписей по высоте: не ближе gap, в пределах lo-hi, порядок как у концов линий */
function spread<T extends { y: number }>(items: T[], lo: number, hi: number, gap: number) {
  const placed = items.map((item) => ({ ...item, labelY: Math.min(hi, Math.max(lo, item.y)) }));
  for (let i = 1; i < placed.length; i++) placed[i].labelY = Math.max(placed[i].labelY, placed[i - 1].labelY + gap);
  for (let i = placed.length - 1; i >= 0; i--)
    placed[i].labelY = Math.min(placed[i].labelY, i === placed.length - 1 ? hi : placed[i + 1].labelY - gap);
  return placed;
}

// Последняя строка, где у ряда есть значение: на ней ставим точку.
function lastIndexOf(data: Row[], key: string) {
  for (let i = data.length - 1; i >= 0; i--) {
    if (data[i]?.[key] != null) return i;
  }
  return -1;
}

const FORECAST = '__forecast';
const endPeriodIndex = Symbol('endPeriodIndex');
const endPeriodOf = (row: Row & { [endPeriodIndex]: number }) => row[endPeriodIndex];
const pointer = { cursor: 'pointer' };

type DotProps = { cx?: number; cy?: number; index?: number; value?: unknown };

// Подписи периодов в «Фокусе»: выбранный в плашке, текущий жирный, будущие бледнее.
// Функция подписи постоянная, а выбор приходит через контекст: Recharts хранит
// подпись оси в своих настройках, и новая функция перезапускала бы анимацию линии
interface TickInfo {
  selected?: number;
  current?: number;
  chip: boolean;
  accent?: string;
  ink: string;
  chipFill: string;
  fontSize: number;
  longest: number;
  last: number;
  /** Шаг подписей кратен этому числу и идёт от первого периода (7 для дней: 1, 8, 15 окт) */
  every?: number;
  /** Месяцы не помещаются: кварталы «1 кв.» вместо подписей через шаг */
  quarters: boolean;
  count: number;
  /** Подписи всех периодов: ширина подписи выбранного нужна соседям */
  labels: string[];
  endSeries?: boolean;
  reverse?: boolean;
  lastSelectable?: number;
  onTickHover?: (index: number | undefined) => void;
  onTickSelect?: (index: number) => void;
}
const TickContext = createContext<TickInfo | null>(null);
type TickProps = {
  x?: number | string;
  y?: number | string;
  index?: number;
  payload?: { value?: unknown; index?: number; offset?: number };
};
// Подписи периодов в «Фокусе» (решения дизайнера 29.11): выбранный голубым без подложки и виден всегда,
// текущий жирный, прошлые серые, будущие бледнее. Соседи уступают выбранному место по ширине подписи.
// Если месяцы не помещаются, кварталы «1 кв.» у начала квартала, выбранный месяц вместо своего квартала
function FocusTick(props: TickProps) {
  const info = useContext(TickContext);
  const plot = usePlotArea();
  const chartWidth = useChartWidth();
  if (!info) return null;
  const tx = Number(props.x ?? 0);
  const ty = Number(props.y ?? 0);
  const index = Number((info.endSeries ? props.payload?.value : undefined) ?? props.index ?? props.payload?.index ?? 0);
  const band = 2 * Number(props.payload?.offset ?? 0);
  const fs = info.fontSize;
  // С ровным шагом запас между подписями больше: первая сдвинута от края и ближе ко второй.
  // Месяцу нужно не меньше 30 px, как на странице эскизов: иначе «янв фев мар» стоят вплотную
  const need = info.every ? info.longest * fs * 0.58 + 14 : Math.max(30, info.longest * fs * 0.58 + 6);
  let step = band > 0 ? Math.max(1, Math.ceil(need / band)) : 1;
  // Ровный шаг от начала: подписи стоят на месте, когда наведение двигает выбор
  if (info.every) step = Math.ceil(step / info.every) * info.every;
  const left = plot?.x ?? 0;
  // Подпись может зайти правее графика, если там пусто (под подписями рядов у концов линий)
  const right = (chartWidth ?? left + (plot?.width ?? 0)) - 2;
  const center = (i: number) => tx + (i - index) * band * (info.reverse ? -1 : 1);
  const sel = info.chip ? info.selected : undefined;
  // Выбранная подпись полужирная, она шире обычной примерно на 8%
  const selHalf = sel != null ? (textWidth(info.labels[sel] ?? '', fs) * 1.08) / 2 + 2 : 0;
  const selX = sel != null ? Math.min(right - selHalf, Math.max(left + selHalf, center(sel))) : 0;
  const cur = info.current;
  const y = ty + 13;
  const selectable = info.lastSelectable == null || index <= info.lastSelectable;
  const word = (text: string, x: number, anchor: 'middle' | 'start', color: string, bold: boolean, full?: string) => (
    <text x={x} y={y} dy="0.35em" textAnchor={anchor} fontSize={fs} fill={color} fontWeight={bold ? 600 : undefined}
      pointerEvents={selectable && (info.onTickHover || info.onTickSelect) ? 'bounding-box' : undefined}
      style={selectable && info.onTickSelect ? pointer : undefined}
      onMouseEnter={selectable && info.onTickHover ? () => info.onTickHover?.(index) : undefined}
      onMouseLeave={selectable && info.lastSelectable != null && info.onTickHover ? () => info.onTickHover?.(undefined) : undefined}
      onClick={selectable && info.onTickSelect ? () => info.onTickSelect?.(index) : undefined}>
      {full && <title>{full}</title>}{text}
    </text>
  );
  const displayText = info.endSeries ? info.labels[index] ?? '' : String(props.payload?.value ?? '');
  const maxLength = info.endSeries ? Math.max(1, Math.floor((right - left) / (fs * 0.67))) : Infinity;
  const characters = Array.from(displayText);
  const text = characters.length > maxLength ? `${characters.slice(0, maxLength - 1).join('')}…` : displayText;
  const full = displayText !== text ? displayText : undefined;
  if (sel != null && index === sel) return word(text, selX, 'middle', accentText, true, full);

  if (info.quarters && !info.every && step > 1) {
    const q = Math.floor(index / 3);
    if (index % 3 !== 0 || (sel != null && Math.floor(sel / 3) === q)) return <g />;
    // Раскладка всех кварталов слева направо: подпись после выбранного месяца сдвигается за него,
    // если места нет, не пишется
    let prevRight = -Infinity;
    let mine: number | undefined;
    for (let a = 0; a < info.count; a += 3) {
      if (sel != null && Math.floor(sel / 3) === a / 3) continue;
      const w = textWidth(`${a / 3 + 1} кв.`, fs) - 6;
      let x = center(a) - band / 2 + 2;
      if (sel != null && selX < x + w && selX + selHalf + 6 > x) x = selX + selHalf + 6;
      const hit = sel != null && x < selX + selHalf + 5 && x + w > selX - selHalf - 5;
      const ok = !hit && x >= prevRight + 4 && x + w <= right;
      if (ok) prevRight = x + w;
      if (a === index) mine = ok ? x : undefined;
    }
    if (mine == null) return <g />;
    const end = Math.min(index + 2, info.count - 1);
    const isCur = cur != null && cur >= index && cur <= end;
    const isFut = cur != null && index > cur;
    return word(`${q + 1} кв.`, mine, 'start', isFut ? tertiaryText : isCur ? accentText : secondaryText, isCur);
  }

  // Через равный шаг от начала. Подписи у выбранного уступают ему место
  const isCur = cur != null && index === cur;
  const keepCurrent = info.endSeries && cur != null && sel !== cur;
  if (index % step !== 0 && !(keepCurrent && isCur)) return <g />;
  const half = textWidth(text, fs) * (keepCurrent && isCur ? 1.08 : 1) / 2;
  // Обе подписи прижаты к краю графика, сравниваем уже прижатые места
  const x = Math.min(right - half, Math.max(left + half, tx));
  if (sel != null && Math.abs(x - selX) < selHalf + half + 4) return <g />;
  if (keepCurrent && !isCur) {
    const curHalf = Math.min((right - left) / 2, textWidth(info.labels[cur], fs) * 1.08 / 2);
    const curX = Math.min(right - curHalf, Math.max(left + curHalf, center(cur)));
    if (Math.abs(x - curX) < curHalf + half + 4) return <g />;
  }
  const isFut = cur != null && index > cur;
  // Текущий жирным голубым, как выбранный (решение дизайнера 30.11)
  return word(text, x, 'middle', isFut ? tertiaryText : isCur ? accentText : secondaryText, isCur, full);
}
const renderFocusTick = (props: TickProps) => <FocusTick {...props} />;

// The plot and its date labels share the same category bands, including when
// the dashboard scales the widget. Native SVG hit testing handles that scale.
function PeriodHits({ data: rows, onHover, onSelect, reverse, lastSelectable }: Pick<LineChartProps, 'data' | 'onHover' | 'onSelect'> & { reverse?: boolean; lastSelectable?: number }) {
  const plot = usePlotArea();
  const height = useChartHeight();
  if (!plot || !height || !rows.length) return null;
  const band = plot.width / rows.length;
  return (
    <g style={{ cursor: 'pointer' }} onMouseLeave={() => onHover?.(undefined)}>
      {rows.map((row, i) => (lastSelectable == null || i <= lastSelectable) && (
        <rect key={i} x={plot.x + (reverse ? rows.length - 1 - i : i) * band} y={plot.y} width={band} height={height - plot.y}
          fill="transparent" onMouseEnter={() => onHover?.(i)} onClick={() => onSelect?.(row, i)} />
      ))}
    </g>
  );
}

// Подложка выбранного периода, пунктир до него, штриховка будущего.
// Свой слой по шкалам графика, а не ReferenceArea: те попадают в настройки шкалы,
// и щелчок по месяцу заново проигрывал бы анимацию линии
interface FocusLayerProps {
  count: number;
  selected?: number;
  mark: LineSelectedMark;
  future: LineFuture;
  futureFrom?: number;
  plans: (number | undefined)[];
  bandFill: number;
  radius: number;
  hatchId: string;
  bandColor: string;
  accent?: string;
  tail: boolean;
  clipId: string;
  label?: string;
  ink: string;
  /** Значение в выбранном периоде: пунктир идёт от точки вниз, а не во всю высоту */
  guideValue?: number;
  guideColor?: string;
  /** Первое значение плана: над ним подпись «План» */
  planStart?: number;
  baseline?: LineBaseline;
  baseIds?: { line: string; fill: string };
  fillOpacity: number;
}
// Градиенты по знаку: выше уровня цвет up, ниже down. Координаты в пикселях графика,
// поэтому ровный участок линии тоже окрашивается (у градиента по рамке линии высота ноль)
function BaselineDefs({ p, y }: { p: FocusLayerProps; y: number }) {
  if (!p.baseline || !p.baseIds) return null;
  const stops = (opacity: number) => (
    <>
      <stop offset="0" stopColor={p.baseline!.up} stopOpacity={opacity} />
      <stop offset="0.5" stopColor={p.baseline!.up} stopOpacity={opacity} />
      <stop offset="0.5" stopColor={p.baseline!.down} stopOpacity={opacity} />
      <stop offset="1" stopColor={p.baseline!.down} stopOpacity={opacity} />
    </>
  );
  return (
    <defs>
      <linearGradient id={p.baseIds.line} gradientUnits="userSpaceOnUse" x1={0} x2={0} y1={y - 0.5} y2={y + 0.5}>
        {stops(1)}
      </linearGradient>
      <linearGradient id={p.baseIds.fill} gradientUnits="userSpaceOnUse" x1={0} x2={0} y1={y - 0.5} y2={y + 0.5}>
        {stops(p.fillOpacity)}
      </linearGradient>
    </defs>
  );
}
function FocusLayer(p: FocusLayerProps) {
  const plot = usePlotArea();
  const yScale = useYAxisScale();
  if (!plot || p.count === 0) return null;
  const band = plot.width / p.count;
  const left = (i: number) => plot.x + i * band;
  const bottom = plot.y + plot.height;
  const column = (i: number, share: number, top: number, fill: string, key: string) => {
    const w = band * share;
    return (
      <rect key={key} x={left(i) + (band - w) / 2} y={top} width={w} height={Math.max(0, bottom - top)} rx={p.radius} fill={fill} />
    );
  };
  const from = p.futureFrom;
  // Граница цветной части линий: середина выбранного периода, без выбора весь график
  const cut = p.selected != null ? left(p.selected) + band / 2 : plot.x + plot.width + 40;
  return (
    <g pointerEvents="none">
      {p.tail && (
        <>
          <clipPath id={p.clipId}>
            <rect x={plot.x - 40} y={plot.y - 40} width={Math.max(0, cut - plot.x + 40)} height={plot.height + 80} />
          </clipPath>
          {/* Recharts не передаёт clipPath линии, обрезаем саму кривую через класс */}
          <style>{`.${p.clipId} .recharts-line-curve,.${p.clipId} .recharts-area-area{clip-path:url(#${p.clipId})}`}</style>
        </>
      )}
      {p.label && p.selected != null && (
        <text x={cut} y={plot.y - 10} textAnchor="middle" fontSize={12} fill={p.ink} fillOpacity={0.62}>
          {p.label}
        </text>
      )}
      {p.selected != null && p.mark === 'band' && column(p.selected, Math.min(1, p.bandFill + 0.15), plot.y, p.bandColor, 'band')}
      {p.future === 'zone' && from != null && from < p.count && (
        <rect x={left(from)} y={plot.y} width={(p.count - from) * band} height={plot.height} rx={p.radius} fill={`url(#${p.hatchId})`} />
      )}
      {p.future === 'hatch' &&
        from != null &&
        yScale &&
        p.plans.map((v, i) => {
          const top = i >= from && v != null ? Number(yScale(v)) : NaN;
          return Number.isFinite(top) ? column(i, p.bandFill, top, `url(#${p.hatchId})`, 'h' + i) : null;
        })}
      {p.selected != null && p.mark === 'dot' && (
        <line
          x1={left(p.selected) + band / 2}
          x2={left(p.selected) + band / 2}
          y1={!p.tail && p.guideValue != null && yScale ? Number(yScale(p.guideValue)) + 6 : plot.y}
          y2={bottom}
          stroke={p.tail ? p.ink : p.guideColor ?? p.accent}
          strokeDasharray="2 3"
          strokeOpacity={p.tail ? 0.4 : 0.6}
        />
      )}
      {p.planStart != null && yScale && (
        <text x={plot.x} y={Number(yScale(p.planStart)) - 9} fontSize={12} fill={secondaryText}>
          План
        </text>
      )}
      {p.baseline && yScale && (() => {
        const y = Number(yScale(p.baseline.value));
        const x0 = plot.x + band / 2;
        return (
          <>
            <BaselineDefs p={p} y={y} />
            <line x1={x0} x2={plot.x + plot.width} y1={y} y2={y} stroke={tertiaryText} strokeWidth={1} />
            <text x={x0 - 4} y={y + 16} fontSize={12} fill={secondaryText}>
              {p.baseline.label}
            </text>
          </>
        );
      })()}
    </g>
  );
}

// Верхний слой поверх линий: сравнение прогноза и плана в конце, кольцо у точки отсчёта,
// точки у концов рядов и их подписи. Слой Recharts (ZIndexLayer), координаты по шкалам графика
interface SeriesEnd {
  key: string;
  name: string;
  color: string;
  at: number;
  period: string;
  value: number;
}

interface EndLabelsLayerProps {
  items: SeriesEnd[];
  mode: NonNullable<LineChartProps['seriesLabels']>;
  count: number;
  reverse?: boolean;
  ink: string;
  highlight?: string;
  onEnter?: (key: string) => void;
  onClick?: (key: string) => void;
}

function EndLabelsLayer({ items, mode, count, reverse, ink, highlight, onEnter, onClick }: EndLabelsLayerProps) {
  const plot = usePlotArea();
  const yScale = useYAxisScale();
  const chartWidth = useChartWidth();
  if (!plot || !yScale || !chartWidth || count === 0 || !items.length) return null;

  const halfRow = endLabelRowHeight / 2;
  const top = plot.y + halfRow;
  const bottom = plot.y + plot.height - halfRow;
  const right = plot.x + plot.width;
  const textWidthAvailable = Math.max(0, chartWidth - right - endLabelGutterStart - endLabelGutterEnd);
  const points = items.map((item) => ({
    ...item,
    x: plot.x + ((reverse ? count - 1 - item.at : item.at) + 0.5) * plot.width / count,
    y: Number(yScale(item.value)),
    title: [item.name, formatNumber(item.value), item.period].filter(Boolean).join(' · '),
  })).sort((a, b) => a.y - b.y);

  // Пока места хватает, подписываем каждый ряд. При нехватке места оставляем
  // точки всех рядов и отдаём одну из видимых строк выделенному ряду.
  const capacity = textWidthAvailable > 0 ? Math.max(0, Math.floor((bottom - top) / endLabelRowHeight) + 1) : 0;
  let visible = points;
  if (capacity === 0) {
    visible = [];
  } else if (points.length > capacity) {
    const indices = Array.from({ length: capacity }, (_, i) =>
      capacity === 1 ? 0 : Math.round(i * (points.length - 1) / (capacity - 1))
    );
    const active = points.findIndex((point) => point.key === highlight);
    if (active >= 0 && !indices.includes(active)) {
      const nearest = indices.reduce((best, index, i) =>
        Math.abs(index - active) < Math.abs(indices[best] - active) ? i : best, 0
      );
      indices[nearest] = active;
    }
    visible = indices.map((index) => points[index]);
  }
  const placed = spread(visible, top, bottom, endLabelRowHeight);
  if (mode === 'even' && placed.length > 1) {
    placed.forEach((point, index) => {
      point.labelY = top + index * (bottom - top) / (placed.length - 1);
    });
  }

  const labelKeys = new Set(placed.map((point) => point.key));
  const colorOf = (point: SeriesEnd) => highlight == null || highlight === point.key ? point.color : tertiaryText;
  const hit = (point: SeriesEnd, title: string) => ({
    style: onClick ? pointer : undefined,
    role: onClick ? 'button' : undefined,
    'aria-label': title,
    onMouseEnter: onEnter && (() => onEnter(point.key)),
    onClick: onClick && (() => onClick(point.key)),
    onKeyDown: onClick && ((event: KeyboardEvent) => {
      if (event.key !== 'Enter' && event.key !== ' ') return;
      event.preventDefault();
      onClick(point.key);
    }),
  });
  return (
    <g>
      {points.map((point) => (
        <g key={point.key} className="series-end-point" {...hit(point, point.title)}
          tabIndex={onClick && !labelKeys.has(point.key) ? 0 : undefined}>
          <title>{point.title}</title>
          {onClick && <circle cx={point.x} cy={point.y} r={6} fill="transparent" />}
          <circle cx={point.x} cy={point.y} r={3.5} fill={colorOf(point)} />
        </g>
      ))}
      {placed.map((point) => {
        const dim = highlight != null && highlight !== point.key;
        const value = formatNumber(point.value);
        const displayValue = textWidth(value) > textWidthAvailable - 12 ? formatAxisTick(point.value) : value;
        return (
          <g key={point.key} className="series-end-label" {...hit(point, point.title)} tabIndex={onClick ? 0 : undefined}>
            <title>{point.title}</title>
            <rect x={right + 6} y={point.labelY - halfRow} width={chartWidth - right - 6}
              height={endLabelRowHeight} fill="transparent" />
            <circle cx={right + 13} cy={point.labelY} r={3} fill={colorOf(point)} />
            <foreignObject x={right + endLabelGutterStart} y={point.labelY - halfRow}
              width={textWidthAvailable} height={endLabelRowHeight} pointerEvents="none">
              <div style={{ display: 'flex', gap: 4, fontSize: endLabelFontSize, lineHeight: `${endLabelRowHeight}px`, whiteSpace: 'nowrap' }}>
                <span style={{ overflow: 'hidden', textOverflow: 'ellipsis', color: dim ? tertiaryText : ink, fontWeight: 600 }}>
                  {displayValue}
                </span>
                <span style={{ flex: '1 1 0', minWidth: 0, overflow: 'hidden', textOverflow: 'ellipsis', color: dim ? tertiaryText : secondaryText }}>
                  {point.name}
                </span>
              </div>
            </foreignObject>
          </g>
        );
      })}
    </g>
  );
}

interface TopLayerProps {
  count: number;
  selected?: number;
  ink: string;
  paper: string;
  accent: string;
  compare?: { forecast: number; plan: number };
  baseRing?: { value: number; color: string };
}
function TopLayer(p: TopLayerProps) {
  const plot = usePlotArea();
  const yScale = useYAxisScale();
  if (!plot || !yScale || p.count === 0) return null;
  const band = plot.width / p.count;
  const xc = (i: number) => plot.x + (i + 0.5) * band;
  const yv = (v: number) => Number(yScale(v));
  const right = plot.x + plot.width;
  const out: ReactNode[] = [];
  if (p.compare) {
    const i = p.count - 1;
    const yf = yv(p.compare.forecast);
    const yp = yv(p.compare.plan);
    const high = yf <= yp;
    out.push(<circle key="pd" cx={xc(i)} cy={yp} r={3} fill={p.ink} />);
    if (p.selected !== i)
      out.push(<circle key="fr" cx={xc(i)} cy={yf} r={4.5} fill={p.paper} stroke={p.accent} strokeWidth={2} />);
    out.push(
      <text key="ft" x={right} y={high ? yf - 10 : yf + 18} textAnchor="end" fontSize={12} fontWeight={600} fill={accentText}>
        ≈ {formatNumber(p.compare.forecast)}
      </text>,
      <text key="pt" x={right} y={high ? yp + 18 : yp - 10} textAnchor="end" fontSize={12} fontWeight={600} fill={p.ink}>
        {formatNumber(p.compare.plan)}
      </text>
    );
  }
  if (p.baseRing && p.selected !== 0)
    out.push(
      <circle key="br" cx={xc(0)} cy={yv(p.baseRing.value)} r={3.5} fill={p.paper} stroke={p.baseRing.color} strokeWidth={2} />
    );
  return <g>{out}</g>;
}

export function LineChart({
  data,
  categoryKey,
  series,
  title,
  height,
  motion,
  grid = true,
  strokeWidth = 3,
  curve = 'monotone',
  connectNulls = false,
  tooltip,
  legendPosition,
  chartTheme,
  valueLabels = false,
  axes,
  animationKey,
  lastDot = true,
  isolatedDots = false,
  selectedIndex,
  onSelect,
  selectFuturePeriods = true,
  selectedMark = 'dot',
  labelChip = false,
  currentIndex,
  plainPeriods = false,
  future: futureProp,
  hatch: hatchProp,
  areaFill: requestedAreaFill,
  glow = 0,
  target,
  endLabels = false,
  tail = false,
  guideLabel = false,
  onHover,
  tickEvery,
  bandFill = 0.6,
  radius = 8,
  tickMode = 'quarters',
  valuePad,
  planStartLabel = false,
  endCompare = false,
  highlight,
  onHighlight,
  seriesLabels,
  seriesLabelWidth,
  baseline,
  rangeLines = false,
  lineGlow = true,
  ...markers
}: LineChartProps) {
  const areaFill = requestedAreaFill ?? (baseline ? 0.08 : 0);
  const styles = useChartStyles(chartTheme);
  const inheritedTheme = useRechartsTheme();
  const theme = chartTheme ?? inheritedTheme;
  const decoration = cartesianDecoration(styles, axes);
  const uid = useId().replace(/:/g, '');
  const matchPoints = useMemo(
    () => (animationKey ? matchByDataKey(animationKey) : undefined),
    [animationKey]
  );
  const lineMotion = animation(motion);
  const animate = motion?.enabled !== false;
  // Точка на конце появляется, когда линия до неё дорисовалась
  const [drawn, setDrawn] = useState(true);
  // Обработчики постоянные: новые на каждой отрисовке перезапускают анимацию
  const hideEndDot = useCallback(() => setDrawn(false), []);
  const showEndDot = useCallback(() => setDrawn(true), []);
  // Цвет ряда задаём явно, чтобы общая легенда и линия совпадали.
  const lines = series.map((s, index) => ({
    ...s,
    color: s.color ?? theme?.graphicalItems?.[index]?.stroke,
  }));
  const fact = lines.find((s) => !s.dash && !s.forecast) ?? lines[0];
  // Ключи рядов для подсказки над точкой
  const valueKeys = useMemo(() => series.map((s) => s.key), [series]);
  const planLine = lines.find((s) => s.dash && !s.forecast);
  const forecastLine = lines.find((s) => s.forecast);
  const accent = fact?.color ?? styles.text;
  const ink = styles.text ?? '#13181B';
  const paper = styles.surface ?? '#FFFFFF';

  const selected =
    selectedIndex != null && selectedIndex >= 0 && selectedIndex < data.length
      ? selectedIndex
      : undefined;
  const hasCurrent = currentIndex != null && currentIndex >= 0 && currentIndex < data.length;
  // «Фокус»: периоды полосами, точки в серединах полос. Подписи рядов также используют полосы.
  const focus = !!seriesLabels || selected != null || (hasCurrent && !plainPeriods);
  const future = futureProp ?? (focus ? 'none' : 'hatch');
  const hasFuture = hasCurrent && currentIndex! < data.length - 1;
  const futureMode = focus && hasFuture ? future : 'none';
  // Простой график: будущее штриховкой под линиями, текущий месяц жирным на оси
  const plainFuture = !focus && hasFuture && future !== 'none';

  // План на каждом периоде: из пунктирного ряда или постоянный
  const planAt = (row: Row) => {
    const v = planLine ? row[planLine.key] : target?.value;
    return typeof v === 'number' ? v : undefined;
  };
  // Свои поля данных: продолжение факта прогнозом до плана и уровень плана
  // для подписи. Пересчёт только при смене данных, иначе анимация начнётся заново
  const rows = useMemo<Row[]>(() => {
    if (futureMode !== 'forecast' || !fact || !hasCurrent) return data;
    return data.map((row, i) => {
      if (i < currentIndex!) return { ...row, [FORECAST]: null };
      if (i === currentIndex) return { ...row, [FORECAST]: row[fact.key] ?? null };
      return { ...row, [FORECAST]: row[fact.key] ?? planAt(row) ?? null };
    });
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [data, futureMode, currentIndex, fact?.key, planLine?.key, target?.value]);
  // Recharts размещает категории по уникальному ключу. Даже одинаковые подписи
  // периодов должны занимать разные места, поэтому для подписей рядов ключом служит индекс.
  const chartRows = useMemo(() => seriesLabels
    ? rows.map((row, index) => ({ ...row, [endPeriodIndex]: index }))
    : rows, [rows, seriesLabels]);

  // Подписи периодов на оси: что выбрано и что текущее, через контекст
  const fontSize = axes?.fontSize ?? 12;
  const periodHits = focus && !onHighlight && !!(onHover || onSelect);
  const lastSelectable = periodHits && hasCurrent && !selectFuturePeriods ? currentIndex : undefined;
  // Квартальная подпись объединяет несколько месяцев. В этой области месяц выбирается по координате.
  const longest = useMemo(
    () => data.reduce((n, row) => Math.max(n, String(row[categoryKey] ?? '').length), 1),
    [data, categoryKey]
  );
  const periodLabels = useMemo(() => data.map((row) => String(row[categoryKey] ?? '')), [data, categoryKey]);
  const chartTooltip = seriesLabels && tooltip?.enabled !== false ? {
    ...tooltip,
    title: (index: string) => {
      const label = periodLabels[Number(index)] ?? '';
      return label ? (tooltip?.title ?? exactPeriodTitle)(label) : '';
    },
  } : tooltip;
  const quarterTicks = tickMode === 'quarters' && (!seriesLabels || (
    !axes?.reverseX && periodLabels.length <= 12 && periodLabels.every((label, index) => label === shortMonthLabel(index + 1))
  ));
  const selectableTicks = periodHits && !quarterTicks;
  const tickInfo = useMemo<TickInfo>(
    () => ({
      selected,
      current: hasCurrent ? currentIndex : undefined,
      chip: labelChip,
      accent,
      ink,
      chipFill: styles.bandFill,
      fontSize,
      longest,
      last: data.length - 1,
      every: tickEvery,
      quarters: quarterTicks,
      count: data.length,
      labels: periodLabels,
      endSeries: !!seriesLabels,
      reverse: !!seriesLabels && axes?.reverseX,
      lastSelectable,
      onTickHover: selectableTicks ? onHover : undefined,
      onTickSelect: selectableTicks && onSelect ? (i) => onSelect(data[i], i) : undefined,
    }),
    // eslint-disable-next-line react-hooks/exhaustive-deps
    [selected, hasCurrent, currentIndex, labelChip, accent, ink, styles.bandFill, fontSize, longest, data.length, periodLabels, tickEvery, quarterTicks, seriesLabels, axes?.reverseX, selectableTicks, lastSelectable, onHover, onSelect]
  );
  const plans = useMemo(
    () => data.map((row) => planAt(row)),
    // eslint-disable-next-line react-hooks/exhaustive-deps
    [data, planLine?.key, target?.value]
  );

  // Подпись плана справа за концом линии: название и число в две строки
  const planName = target?.label ?? planLine?.label ?? 'План';
  const lastPlan = planLine ? lastIndexOf(data, planLine.key) : -1;
  const planEndValue = target?.value ?? (lastPlan >= 0 ? planAt(data[lastPlan]) : undefined);
  const showEnd = (endLabels && !!planLine) || !!target;
  const endGutter = showEnd
    ? Math.max(40, Math.ceil(planName.length * 7 + 14), Math.ceil(formatNumber(planEndValue ?? 0).length * 7.6 + 14))
    : 0;
  const seriesEnds: SeriesEnd[] = [];
  if (seriesLabels) {
    for (const line of lines) {
      if (line.dash || line.forecast) continue;
      for (let at = hasCurrent ? Math.floor(currentIndex!) : data.length - 1; at >= 0; at--) {
        const value = data[at][line.key];
        if (!isValue(value)) continue;
        seriesEnds.push({ key: line.key, name: line.label, value, at, period: periodLabels[at], color: line.color ?? ink });
        break;
      }
    }
  }
  const widestSeriesLabel = seriesEnds.reduce((width, item) =>
    Math.max(width, textWidth(`${formatNumber(item.value)} ${item.name}`, endLabelFontSize)), 0);
  const labelGutter = seriesEnds.length ? seriesLabelWidth ?? Math.min(
    seriesLabels === 'even' ? 124 : 170,
    Math.max(92, Math.ceil(widestSeriesLabel) + endLabelGutterStart + endLabelGutterEnd)
  ) : undefined;
  const endLabel = (x: number, y: number) => (
    <g pointerEvents="none">
      <text x={x + endGutter / 2 + 4} y={y - 7} dy="0.35em" textAnchor="middle" fontSize={12} fill={ink} fillOpacity={0.62}>
        {planName}
      </text>
      {planEndValue != null && (
        <text x={x + endGutter / 2 + 4} y={y + 7} dy="0.35em" textAnchor="middle" fontSize={12} fontWeight={600} fill={ink}>
          {formatNumber(planEndValue)}
        </text>
      )}
    </g>
  );

  // Выбранная точка: свечение, кольцо цветом карточки, плашка со значением сверху
  const selectedDot = (p: DotProps, color: string | undefined, value: unknown): ReactNode => {
    const cx = Number(p.cx);
    const cy = Number(p.cy);
    const pin = selectedMark === 'pin' && typeof value === 'number';
    const text = pin ? formatNumber(value as number) : '';
    const pw = text.length * 8.2 + 18;
    const ph = 24;
    return (
      <g key={p.index} pointerEvents="none">
        {glow > 0 && (
          <circle cx={cx} cy={cy} r={12} fill={color} opacity={glow * 0.9} filter={`url(#${uid}-blur)`} />
        )}
        <circle cx={cx} cy={cy} r={4.5} fill={color} stroke={paper} strokeWidth={2} />
        {pin && (
          <>
            <rect x={cx - pw / 2} y={cy - ph - 12} width={pw} height={ph} rx={8} fill={ink} />
            <path d={`M${cx - 5},${cy - 12.5} L${cx},${cy - 7} L${cx + 5},${cy - 12.5} Z`} fill={ink} />
            <text x={cx} y={cy - 12 - ph / 2} dy="0.35em" textAnchor="middle" fontSize={14} fontWeight={600} fill={paper}>
              {text}
            </text>
          </>
        )}
      </g>
    );
  };

  // Всё, что уходит в Recharts, постоянное между отрисовками: новые поля или функции
  // перезапускают анимацию линии, и точка выбранного месяца не появляется
  const pinTop = selected != null && selectedMark === 'pin';
  const chartMargin = useMemo(
    () => ({
      ...margin,
      ...(focus && { left: 0, right: 0 }),
      ...(labelChip && { bottom: 10 }),
      ...(pinTop && { top: 40 }),
      ...(showEnd && { right: endGutter + 4 }),
      ...(guideLabel && { top: 28 }),
      ...(labelGutter != null && { right: labelGutter }),
    }),
    [focus, labelChip, pinTop, showEnd, endGutter, guideLabel, labelGutter]
  );
  const selectRef = useRef({ data, onSelect, onHover, onHighlight });
  selectRef.current = { data, onSelect, onHover, onHighlight };
  // Наведение и щелчок по ряду: обработчики постоянные, ряд берётся из ключа
  const highlightEnter = useCallback((key: string) => selectRef.current.onHighlight?.(key), []);
  const highlightClick = useCallback((key: string) => selectRef.current.onHighlight?.(key, true), []);
  const seriesKeys = series.map((s) => s.key).join('|');
  const enterHandlers = useMemo(
    () => Object.fromEntries(seriesKeys.split('|').map((key) => [key, () => highlightEnter(key)])),
    [seriesKeys, highlightEnter]
  );
  const clickHandlers = useMemo(
    () => Object.fromEntries(seriesKeys.split('|').map((key) => [key, () => highlightClick(key)])),
    [seriesKeys, highlightClick]
  );
  const handleMove = useCallback((state: { activeTooltipIndex?: unknown; activeIndex?: unknown }) => {
    const i = Number(state?.activeTooltipIndex ?? state?.activeIndex);
    if (Number.isInteger(i) && selectRef.current.data[i]) selectRef.current.onHover?.(i);
  }, []);
  const handleLeave = useCallback(() => {
    selectRef.current.onHover?.(undefined);
    selectRef.current.onHighlight?.(undefined);
  }, []);
  const handleClick = useCallback((state: { activeTooltipIndex?: unknown; activeIndex?: unknown }) => {
    const { data: rowsNow, onSelect: select } = selectRef.current;
    const i = Number(state?.activeTooltipIndex ?? state?.activeIndex);
    if (select && Number.isInteger(i) && rowsNow[i]) select(rowsNow[i], i);
  }, []);

  // В «Фокусе» оси значений нет, шкала по данным с небольшим запасом сверху и снизу.
  // Низ шкалы известен, от него идёт столбец штриховки, как столбец у столбцов
  const [low, high] = useMemo(() => {
    let lo = Infinity;
    let hi = -Infinity;
    const keys = series.map((s) => s.key);
    for (const row of data)
      for (const key of keys) {
        const v = row[key];
        if (isValue(v)) {
          lo = Math.min(lo, v);
          hi = Math.max(hi, v);
        }
      }
    if (target) {
      lo = Math.min(lo, target.value);
      hi = Math.max(hi, target.value);
    }
    if (baseline) {
      lo = Math.min(lo, baseline.value);
      hi = Math.max(hi, baseline.value);
    }
    if (!Number.isFinite(lo)) return [0, 1];
    const span = hi - lo || Math.abs(hi) || 1;
    const [padLo, padHi] = valuePad ?? [0.08, 0.08];
    const paddedLo = Math.max(-Number.MAX_VALUE, lo - span * padLo);
    const paddedHi = Math.min(Number.MAX_VALUE, hi + span * padHi);
    return Number.isFinite(paddedHi - paddedLo) ? [paddedLo, paddedHi] : [lo, hi];
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [data, series.map((s) => s.key).join(), target?.value, baseline?.value, valuePad?.[0], valuePad?.[1]]);
  const valueDomain = useMemo(() => (focus ? [low, high] : ['auto', 'auto']), [focus, low, high]);
  const hatchLook = { ...hatchDefault, ...hatchProp };
  // Заливку под линией рисует Area, её LineChart не показывает, поэтому в «Фокусе» ComposedChart
  const Chart = focus || areaFill > 0 || plainFuture ? ComposedChart : Engine;
  // Подписи плана за концом линии и у постоянного плана
  const end = endLabels && planLine && lastPlan >= 0 ? lastPlan : undefined;
  const planEndLabel = useCallback(
    (p: { index?: number; x?: number | string; y?: number | string }) =>
      p.index === end ? <g key="end">{endLabel(Number(p.x), Number(p.y))}</g> : <g key={p.index} />,
    // eslint-disable-next-line react-hooks/exhaustive-deps
    [end, endGutter, planName, planEndValue, ink]
  );
  const targetLabel = useCallback(
    (p: { viewBox?: { x?: number; y?: number; width?: number } }) => {
      const x = Number(p.viewBox?.x ?? 0);
      const y = Number(p.viewBox?.y ?? 0);
      const right = x + Number(p.viewBox?.width ?? 0);
      return (
        <g>
          <circle cx={x} cy={y} r={3} fill={ink} pointerEvents="none" />
          <circle cx={right} cy={y} r={3} fill={ink} pointerEvents="none" />
          {endLabel(right, y)}
        </g>
      );
    },
    // eslint-disable-next-line react-hooks/exhaustive-deps
    [endGutter, planName, planEndValue, ink]
  );

  // Значение выбранного периода: факт, в будущем прогноз. От него пунктир вниз и цвет точки у котировок
  const factAtSelected = selected != null && fact != null && typeof data[selected]?.[fact.key] === 'number';
  const selValue =
    selected == null
      ? undefined
      : factAtSelected
        ? Number(data[selected][fact!.key])
        : forecastLine && typeof data[selected]?.[forecastLine.key] === 'number'
          ? Number(data[selected][forecastLine.key])
          : undefined;
  const signColor =
    baseline && selValue != null ? (selValue >= baseline.value ? baseline.up : baseline.down) : undefined;
  // Конец года: прогноз и план рядом
  const lastRow = data[data.length - 1];
  const compare =
    endCompare && forecastLine && planLine && typeof lastRow?.[forecastLine.key] === 'number' && typeof lastRow?.[planLine.key] === 'number'
      ? { forecast: Number(lastRow[forecastLine.key]), plan: Number(lastRow[planLine.key]) }
      : undefined;
  // Наибольшее и наименьшее значение факта, для тонких линий у численности
  const range = useMemo(() => {
    if (!rangeLines || !fact) return undefined;
    const vals = data.map((row) => row[fact.key]).filter((v): v is number => typeof v === 'number');
    return vals.length ? { lo: Math.min(...vals), hi: Math.max(...vals) } : undefined;
  }, [rangeLines, data, fact?.key]);
  // Подписи у левого края: большее над своей линией, меньшее под своей. Функции постоянные
  const rangeHighLabel = useCallback(
    (p: { viewBox?: { x?: number; y?: number } }) => (
      <text x={Number(p.viewBox?.x ?? 0)} y={Number(p.viewBox?.y ?? 0) - 5} fontSize={12} fill={secondaryText} pointerEvents="none">
        {formatNumber(range?.hi ?? 0)}
      </text>
    ),
    [range?.hi]
  );
  const rangeLowLabel = useCallback(
    (p: { viewBox?: { x?: number; y?: number } }) => (
      <text x={Number(p.viewBox?.x ?? 0)} y={Number(p.viewBox?.y ?? 0) + 15} fontSize={12} fill={secondaryText} pointerEvents="none">
        {formatNumber(range?.lo ?? 0)}
      </text>
    ),
    [range?.lo]
  );

  if (rangeLines && !Number.isFinite(high - low)) {
    return (
      <Frame title={title} height={height} chartTheme={chartTheme}>
        <span>Диапазон значений слишком велик для шкалы</span>
      </Frame>
    );
  }
  return (
    <Frame
      title={title}
      height={height}
      chartTheme={chartTheme}
      legendPosition={legendPosition}
      legendItems={lines.map((s) => ({
        label: s.label,
        color: s.color,
        shape: s.dash ? ('dash' as const) : ('line' as const),
      }))}
    >
      <TickContext.Provider value={tickInfo}>
      <PeriodAxis data={data} categoryKey={categoryKey} current={hasCurrent ? currentIndex : undefined} fontSize={fontSize} band={false} ink={ink}>
      <Chart
        data={chartRows}
        margin={chartMargin}
        aria-label={title}
        style={onSelect && lastSelectable == null ? pointer : undefined}
        onClick={periodHits ? undefined : onSelect ? handleClick : onHover ? handleMove : undefined}
        onMouseMove={onHover && !periodHits ? handleMove : undefined}
        onMouseLeave={onHover || onHighlight ? handleLeave : undefined}
      >
        <defs>
          {(futureMode === 'hatch' || futureMode === 'zone') && (
            <HatchPattern id={`${uid}-hatch`} color={accent ?? ink} look={hatchLook} />
          )}
          {plainFuture &&
            lines.map((s, i) => (
              <HatchPattern key={s.key} id={`${uid}-hatch-${i}`} color={s.color ?? ink} look={hatchLook} />
            ))}
          {areaFill > 0 && (
            <linearGradient id={`${uid}-fill`} x1="0" y1="0" x2="0" y2="1">
              <stop offset="0" stopColor={accent} stopOpacity={Math.min(1, areaFill)} />
              <stop offset="1" stopColor={accent} stopOpacity={0} />
            </linearGradient>
          )}
          {glow > 0 && (
            <>
              {lines.map((s, i) => (
                <filter key={s.key} id={`${uid}-glow-${i}`} x="-0.2" y="-1" width="1.4" height="3">
                  <feDropShadow dx="0" dy="3" stdDeviation="3" floodColor={s.color} floodOpacity={glow * 0.9} />
                </filter>
              ))}
              <filter id={`${uid}-blur`} x="-2" y="-2" width="5" height="5">
                <feGaussianBlur stdDeviation="5" />
              </filter>
            </>
          )}
        </defs>
        {grid && <SoftGrid styles={styles} axes={axes} count={data.length} band={focus} />}
        <XAxis
          {...decoration.x}
          dataKey={seriesLabels ? endPeriodOf : categoryKey}
          {...(focus && { scale: 'band' as const, tick: renderFocusTick, interval: 0 as const })}
          {...(!focus && hasCurrent && { tick: renderPeriodTick, interval: 0 as const })}
        />
        {/* Шкала по данным: у линии значение читается по положению точки,
            ноль на шкале не обязателен. Ширину и формат чисел даёт общая ось */}
        <YAxis {...decoration.y} domain={valueDomain as [number, number]} />
        {focus && (
          <FocusLayer
            count={data.length}
            selected={selected}
            mark={selectedMark}
            future={futureMode}
            futureFrom={hasCurrent ? currentIndex! + 1 : undefined}
            plans={plans}
            bandFill={bandFill}
            radius={radius}
            hatchId={`${uid}-hatch`}
            bandColor={styles.bandFill}
            accent={accent}
            tail={tail}
            clipId={`${uid}-past`}
            label={guideLabel && selected != null ? String(data[selected]?.[categoryKey] ?? '') : undefined}
            ink={ink}
            guideValue={selValue}
            guideColor={signColor}
            planStart={planStartLabel && planLine ? plans.find((v) => v != null) : undefined}
            baseline={baseline}
            baseIds={{ line: `${uid}-base-line`, fill: `${uid}-base-fill` }}
            fillOpacity={areaFill}
          />
        )}
        {rangeLines && range && (
          <ReferenceLine y={range.hi} stroke={trackLine} strokeWidth={1} label={rangeHighLabel} />
        )}
        {rangeLines && range && range.lo !== range.hi && (
          <ReferenceLine y={range.lo} stroke={trackLine} strokeWidth={1} label={rangeLowLabel} />
        )}
        <InteractiveTooltip
          cursor={{ fill: 'none', strokeDasharray: '3 3' }}
          options={chartTooltip}
          motionEnabled={animate}
          valueKeys={valueKeys}
        />
        {areaFill > 0 && fact && (
          <Area
            dataKey={fact.key}
            type={curve}
            stroke="none"
            // У котировок заливка между линией и уровнем отсчёта: выше зелёная, ниже красная
            baseValue={baseline?.value}
            fill={baseline ? `url(#${uid}-base-fill)` : `url(#${uid}-fill)`}
            className={tail ? `${uid}-past` : undefined}
            activeDot={false}
            dot={false}
            tooltipType="none"
            legendType="none"
            connectNulls={connectNulls}
            {...lineMotion}
          />
        )}
        {plainFuture && <FutureClip id={uid} count={data.length} current={currentIndex} band={false} />}
        {plainFuture &&
          lines.map((s, i) => (
            <Area
              key={s.key + '-future'}
              dataKey={s.key}
              type={curve}
              stroke="none"
              fill={`url(#${uid}-hatch-${i})`}
              fillOpacity={1}
              className={`${uid}-future`}
              activeDot={false}
              dot={false}
              tooltipType="none"
              legendType="none"
              connectNulls={connectNulls}
              {...lineMotion}
            />
          ))}
        {target && (
          <ReferenceLine
            y={target.value}
            stroke={ink}
            strokeDasharray="4 4"
            strokeWidth={1.25}
            label={targetLabel}
          />
        )}
        {futureMode === 'forecast' && fact && (
          <Line
            dataKey={FORECAST}
            name="Прогноз"
            type={curve}
            stroke={accent}
            strokeWidth={Math.max(1.5, strokeWidth - 1)}
            strokeDasharray="2 5"
            strokeLinecap="round"
            dot={false}
            activeDot={false}
            tooltipType="none"
            legendType="none"
            {...lineMotion}
          />
        )}
        {/* Серая линия целиком под цветной: цветная обрезана по выбранному периоду */}
        {tail &&
          lines.map((s) => (
            <Line
              key={s.key + '-rest'}
              dataKey={s.key}
              type={curve}
              stroke={styles.text}
              strokeOpacity={0.28}
              strokeWidth={s.dash && focus ? 1.25 : strokeWidth}
              strokeDasharray={s.dash}
              dot={false}
              activeDot={false}
              tooltipType="none"
              legendType="none"
              connectNulls={connectNulls}
              {...lineMotion}
            />
          ))}
        {lines.map((s, lineIndex) => {
          const marks = markerProps(markers, styles.surface, animate);
          const last = lastIndexOf(data, s.key);
          const isFact = s === fact;
          let dot: unknown = marks.dot;
          if (focus && drawn && (selected != null || isolatedDots)) {
            const valueAt = (index: number) => rows[index]?.[s.key];
            const hasValueAt = (index: number) => isValue(valueAt(index));
            const endPoint = seriesLabels ? seriesEnds.find((item) => item.key === s.key)?.at : undefined;
            const singleValue = isolatedDots && connectNulls && rows.findIndex((_, i) => hasValueAt(i)) === last;
            dot = (p: DotProps): ReactNode => {
              const { index, cx, cy } = p;
              if (index == null || cx == null || cy == null || (isolatedDots && !hasValueAt(index))) return <g key={index} />;
              if (index === selected) {
                if (s.forecast)
                  return factAtSelected ? <g key={index} /> : selectedDot(p, s.color ?? accent, undefined);
                if (!s.dash) return selectedDot(p, (isFact && signColor) || s.color || accent, isFact ? valueAt(index) : undefined);
                if (!endCompare)
                  return <circle key={index} cx={cx} cy={cy} r={3.5} fill={paper} stroke={s.color} strokeWidth={2} />;
              }
              const isolated = isolatedDots && (connectNulls ? singleValue : !hasValueAt(index - 1) && !hasValueAt(index + 1));
              const forecastAnchor = s.forecast && fact && valueAt(index) === rows[index]?.[fact.key];
              const compared = compare && index === rows.length - 1 && (s === planLine || s === forecastLine);
              if (!isolated || forecastAnchor || compared || index === endPoint) return <g key={index} />;
              const value = valueAt(index);
              let pointColor = s.color;
              if (seriesLabels && highlight != null && s.key !== highlight) pointColor = tertiaryText;
              if (isFact && baseline && isValue(value)) pointColor = value >= baseline.value ? baseline.up : baseline.down;
              return (
                <circle
                  key={index}
                  cx={cx}
                  cy={cy}
                  r={3}
                  fill={s.forecast ? paper : pointColor}
                  stroke={s.forecast ? s.color : undefined}
                  strokeWidth={s.forecast ? 1.5 : undefined}
                  pointerEvents={seriesLabels && onHighlight ? undefined : 'none'}
                  style={seriesLabels && onHighlight ? pointer : undefined}
                  onMouseEnter={seriesLabels ? enterHandlers[s.key] : undefined}
                  onClick={seriesLabels ? clickHandlers[s.key] : undefined}
                />
              );
            };
          } else if (focus) {
            dot = false;
          } else if (!markers.dots && lastDot && !s.dash && last >= 0 && drawn) {
            dot = (point: DotProps) =>
              point.index === last && point.cx != null && point.cy != null ? (
                <circle key={point.index} cx={point.cx} cy={point.cy} r={4.5} fill={s.color} stroke={styles.surface} strokeWidth={2} />
              ) : (
                <g key={point.index} />
              );
          }
          // Выделен другой ряд: этот серый и тоньше
          const dim = highlight != null && !s.dash && !s.forecast && s.key !== highlight;
          const stroke = baseline && isFact ? `url(#${uid}-base-line)` : dim ? tertiaryText : s.color;
          const width = s.forecast
            ? strokeWidth
            : s.dash && focus
              ? 1.25
              : highlight != null && s.key === highlight
                ? strokeWidth * 1.3
                : strokeWidth;
          const glowLine = lineGlow && !s.dash && !s.forecast && !dim && !(baseline && isFact) && glow > 0;
          return (
            <Line
              key={s.key}
              dataKey={s.key}
              name={s.label}
              type={curve}
              stroke={stroke}
              strokeLinecap={s.forecast ? 'round' : undefined}
              // Вид значка задан явно: иначе Recharts выводит его из dot, и смена точки
              // после анимации меняла бы настройки графика и запускала анимацию заново
              legendType="line"
              label={s === planLine && end != null ? planEndLabel : valueLabels && { pointerEvents: 'none' }}
              strokeWidth={width}
              strokeDasharray={s.dash}
              filter={glowLine ? `url(#${uid}-glow-${lineIndex})` : undefined}
              className={tail ? `${uid}-past` : undefined}
              {...marks}
              // В «Фокусе» точку под курсором не ставим: выбранный период отмечен своей точкой
              {...(focus && { activeDot: false })}
              dot={dot as never}
              connectNulls={connectNulls}
              animationMatchBy={matchPoints}
              {...lineMotion}
              onAnimationStart={hideEndDot}
              onAnimationEnd={showEndDot}
            />
          );
        })}
        {/* Широкие прозрачные линии поверх рядов: наведение на ряд выделяет его */}
        {onHighlight &&
          lines
            .filter((s) => !s.dash && !s.forecast)
            .map((s) => (
              <Line
                key={s.key + '-hit'}
                dataKey={s.key}
                type={curve}
                stroke="transparent"
                strokeWidth={14}
                dot={false}
                activeDot={false}
                tooltipType="none"
                legendType="none"
                connectNulls={connectNulls}
                isAnimationActive={false}
                onMouseEnter={enterHandlers[s.key]}
                onClick={clickHandlers[s.key]}
                style={pointer}
              />
            ))}
        {focus && (compare || baseline) && (
          <ZIndexLayer zIndex={1300}>
            <TopLayer
              count={data.length}
              selected={selected}
              ink={ink}
              paper={paper}
              accent={accent ?? ink}
              compare={compare}
              baseRing={baseline ? { value: baseline.value, color: secondaryText } : undefined}
            />
          </ZIndexLayer>
        )}
        {seriesLabels && seriesEnds.length > 0 && (
          <ZIndexLayer zIndex={1300}>
            <EndLabelsLayer items={seriesEnds} mode={seriesLabels} count={data.length} reverse={axes?.reverseX}
              ink={ink} highlight={highlight} onEnter={onHighlight && highlightEnter} onClick={onHighlight && highlightClick} />
          </ZIndexLayer>
        )}
        {periodHits && (
          <ZIndexLayer zIndex={DefaultZIndexes.label + (selectableTicks ? -1 : 1)}>
            <PeriodHits data={data} reverse={axes?.reverseX} lastSelectable={lastSelectable} onHover={onHover} onSelect={onSelect} />
          </ZIndexLayer>
        )}
      </Chart>
      </PeriodAxis>
      </TickContext.Provider>
    </Frame>
  );
}
