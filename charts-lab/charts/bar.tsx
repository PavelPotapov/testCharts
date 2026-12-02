import { useEffect, useId, useLayoutEffect, useMemo, useRef, useState, type MutableRefObject, type ReactElement, type ReactNode } from 'react';
import {
  Bar,
  BarChart as Engine,
  BarStack,
  CartesianGrid,
  LabelList,
  Rectangle,
  ReferenceLine,
  XAxis,
  YAxis,
  type BarShapeProps,
  type LabelProps,
} from 'recharts';
import { formatNumber } from './format.js';
import { categoryAt, rowOfCategory } from './core/bars.js';
import { InteractiveTooltip } from './interactions.js';
import {
  accentText,
  cartesianDecoration,
  currentOf,
  Frame,
  PeriodAxis,
  renderPeriodTick,
  HatchPattern,
  hatchDefault,
  animation,
  margin,
  SoftGrid,
  useChartStyles,
} from './shared.js';
import type { CartesianProps, HatchStyle, Row } from './shared.js';
export type { HatchStyle } from './shared.js';
export { categoryAt, percentChange, previousMonth, rowOfCategory } from './core/bars.js';

// Раскладка рядов в категории: рядом, позади (первый ряд поверх второго),
// накопление и 100%.
export type BarMode = 'grouped' | 'overlap' | 'stacked' | 'percent';
// Заливка ряда: сплошная, светлая, штриховка, контур, отметка (черта на уровне значения).
export type BarFill = 'solid' | 'light' | 'hatch' | 'outline' | 'tick';
// Какой столбец выделен цветом, остальные приглушены.
export type BarFocus = 'none' | 'last' | 'max';

export interface BarTarget {
  value: number;
  label?: string;
  /**
   * Где подпись линии плана:
   * pill тёмная плашка в начале линии (со значениями над столбцами уходит левее графика),
   * above текстом над линией там, где столбцы и их значения ниже линии,
   * end справа за концом линии в две строки, узкое поле,
   * line без подписи, только линия (подпись даёт карточка).
   */
  place?: 'pill' | 'above' | 'end' | 'line';
  /** Если над линией нет места: pill плашка (по умолчанию) или line только линия, подпись даёт карточка. */
  fallback?: 'pill' | 'line';
  /** Сообщает карточке, что над линией места нет и подпись пора показать в шапке. */
  onNoRoom?: () => void;
}

function ReportNoRoom({ sent, onNoRoom }: { sent: MutableRefObject<boolean>; onNoRoom: () => void }) {
  useLayoutEffect(() => {
    if (sent.current) return;
    sent.current = true;
    onNoRoom();
  }, [sent, onNoRoom]);
  return null;
}

/** Подсказка над столбцом по атому Tooltip дизайн-системы. */
export interface BarTooltipAbove {
  /** Optional tooltip anchored to the actual SVG bar, e.g. the host design system's tooltip. */
  renderTarget?: (target: ReactElement, row: Row, seriesKey: string) => ReactElement;
  /** Заголовок по подписи категории. По умолчанию месяц полностью с большой буквы («ноя» в «Ноябрь»), остальное как есть */
  label?: (category: string) => string;
  /** Единица значений */
  unit?: string;
}

export interface BarChartProps extends CartesianProps {
  /** Подписи категорий, если categoryKey хранит устойчивые идентификаторы. */
  categoryLabelKey?: string;
  barGap?: number;
  minPointSize?: number;
  track?: boolean;
  valueLabels?: boolean;
  tooltipShared?: boolean;
  /** Ширина столбца в px. Не действует, если задан bandFill. */
  barSize?: number;
  /** Доля ширины категории под столбцами, %. Столбцы тянутся вместе с карточкой. */
  bandFill?: number;
  radius?: number;
  /** Скругление: только у конца столбца или все углы. */
  corners?: 'end' | 'all';
  horizontal?: boolean;
  /** Устаревшее: то же, что mode="stacked". */
  stacked?: boolean;
  mode?: BarMode;
  /** В режиме «позади»: ширина переднего ряда от ширины заднего, 0–1. */
  frontWidth?: number;
  /** Заливка по ключу ряда. По умолчанию сплошная. */
  fills?: Partial<Record<string, BarFill>>;
  /** Зазор между частями стопки, px. При зазоре скругляется каждая часть. */
  segmentGap?: number;
  sort?: 'none' | 'desc' | 'asc';
  focus?: BarFocus;
  /** Приглушать невыбранные столбцы. */
  muteOthers?: boolean;
  /** Насыщенность приглушённых столбцов, 0–1. */
  mutedOpacity?: number;
  /** Подпись выбранной категории жирным голубым, без подложки (решение дизайнера 30.11: текущее и
      выбранное подложкой не выделяем). true и 'text' действуют одинаково. */
  labelChip?: boolean | 'text';
  /** Выбранная категория, если выбором управляет приложение. */
  selectedIndex?: number;
  onSelect?: (row: Row, index: number) => void;
  target?: BarTarget;
  /** Как рисовать приглушённые столбцы: сплошные или штриховкой. */
  mutedFill?: 'solid' | 'hatch';
  /** Плашка со значением над выбранным столбцом. */
  selectedValue?: boolean;
  /** Названия рядов прямо на графике, справа от последней категории, вместо легенды. */
  endLabels?: boolean;
  /** Вид штриховки. */
  hatch?: HatchStyle;
  /** Текущий период, номер строки в data: подпись на оси жирная, будущие периоды бледнее
      и мягкой штриховкой. Без него периоды не отмечаются, у сортированных столбцов не действует. */
  currentIndex?: number;
  /** Будущие периоды после currentIndex: столбцы мягкой штриховкой (по умолчанию) или как прошлые. */
  future?: 'hatch' | 'none';
  /** Как отметить текущий период: жирной подписью (по умолчанию), подписью под месяцем или линией после него. */
  currentMark?: 'bold' | 'label' | 'line' | 'none';
  /** Текст отметки, по умолчанию «сейчас». */
  currentText?: string;
  /** Цвет поверхности под графиком для текста на тёмных плашках, если фон графика прозрачный. */
  surface?: string;
  /** Свечение выбранного столбца, 0–1, как у точек и кнопок карточек с числами. */
  selectedGlow?: number;
  /** Подсказка над столбцом с хвостиком вниз, атом Tooltip дизайн-системы. У вертикальных столбцов
      так и по умолчанию, если tooltip.position не задан; свойство задаёт заголовок и единицу. */
  tooltipAbove?: BarTooltipAbove;
  /** Статус: столбцы первого ряда ниже плана рисуются другой заливкой. */
  status?: { planKey: string; missed: BarFill };
  /** Примерное число делений оси значений. С ним, с планом (target) и в режиме 100% ось своя: от нуля
      до круглого числа, по ней считается место для подписи плана. Без них деления как у Recharts. */
  valueTicks?: number;
  /** Подпись и вертикальная линия сетки у каждой N-й категории, подпись от начала категории.
      Для времени: часы через 6, дни через 7. */
  tickEvery?: number;
}

const percent = (value: number) => Math.round(value * 100) + '%';

// Замок: ось значений всегда включает ноль и кончается круглым числом.
// Шаг 1, 2, 2,5 или 5 с нужной степенью десяти, около пяти делений.
function niceScale(lo: number, hi: number, parts = 5) {
  const low = Math.min(0, lo);
  const high = Math.max(0, hi);
  const raw = (high - low || 1) / Math.max(1, parts);
  const pow = 10 ** Math.floor(Math.log10(raw));
  const step =
    [1, 2, 2.5, 5, 10].map((m) => m * pow).find((v) => v >= raw * 0.999) ?? raw;
  const from = Math.floor(low / step + 1e-9) * step;
  const to = Math.ceil(high / step - 1e-9) * step;
  const ticks: number[] = [];
  for (let v = from; v <= to + step / 2; v += step) ticks.push(+v.toFixed(10));
  return { domain: [from, to] as [number, number], ticks };
}

function valueExtent(data: Row[], keys: string[], stack: boolean) {
  let lo = 0;
  let hi = 0;
  for (const row of data) {
    let pos = 0;
    let neg = 0;
    for (const key of keys) {
      const v = row[key];
      if (typeof v !== 'number') continue;
      if (stack) {
        if (v >= 0) pos += v;
        else neg += v;
      } else {
        lo = Math.min(lo, v);
        hi = Math.max(hi, v);
      }
    }
    lo = Math.min(lo, neg);
    hi = Math.max(hi, pos);
  }
  return [lo, hi] as const;
}

export function sortRows(data: Row[], key: string | undefined, sort: string) {
  if (!key || sort === 'none') return data;
  const sign = sort === 'desc' ? -1 : 1;
  return [...data].sort(
    (a, b) => sign * ((Number(a[key]) || 0) - (Number(b[key]) || 0))
  );
}

export function initialFocus(data: Row[], key: string | undefined, focus: BarFocus) {
  if (focus === 'none' || !data.length) return -1;
  if (focus === 'last' || !key) return data.length - 1;
  let best = 0;
  data.forEach((row, i) => {
    if ((Number(row[key]) || 0) > (Number(data[best][key]) || 0)) best = i;
  });
  return best;
}

// Узор штриховки и светлая заливка задаются у формы столбца, а не у ряда,
// чтобы метка ряда в подсказке и легенде осталась цветом. Узор общий, charts/shared.tsx

export function BarChart({
  data: rawData,
  categoryKey,
  categoryLabelKey,
  series,
  title,
  height,
  motion,
  tooltip,
  legendPosition,
  chartTheme,
  barGap,
  minPointSize,
  track = false,
  valueLabels = false,
  tooltipShared,
  axes,
  grid = true,
  barSize = 16,
  bandFill = 0,
  radius = 4,
  corners = 'end',
  horizontal = false,
  stacked = false,
  mode: modeProp,
  frontWidth = 0.56,
  fills = {},
  segmentGap = 0,
  sort = 'none',
  focus = 'none',
  muteOthers = true,
  mutedOpacity = 0.28,
  labelChip = false,
  selectedIndex,
  onSelect,
  target,
  mutedFill = 'solid',
  selectedValue = false,
  endLabels = false,
  status,
  selectedGlow = 0,
  surface,
  currentIndex: currentProp,
  currentMark = 'bold',
  future = 'hatch',
  hatch: hatchProp,
  currentText = 'сейчас',
  valueTicks,
  tickEvery,
  tooltipAbove,
}: BarChartProps) {
  const themed = useChartStyles(chartTheme);
  const styles = {
    ...themed,
    surface: surface ?? themed.surface,
  };
  const uid = useId().replace(/:/g, '');
  const noRoomSent = useRef(false);
  const mode: BarMode = modeProp ?? (stacked ? 'stacked' : 'grouped');
  const isStack = mode === 'stacked' || mode === 'percent';
  const data = sortRows(rawData, series[0]?.key, sort);
  // Текущий период только у категорий по порядку: у сортированного рейтинга его нет
  const currentIndex = sort === 'none' ? currentOf(data, currentProp) : undefined;
  const futureHatch = future === 'hatch' && currentIndex != null && currentIndex < data.length - 1;
  const [picked, pick] = useState<string | number>();
  const pickedAt = rowOfCategory(data, categoryKey, picked);
  useEffect(() => {
    if (picked != null && pickedAt == null) pick(undefined);
  }, [picked, pickedAt]);
  const fallback = initialFocus(data, series[0]?.key, focus);
  const selected = focus === 'none' ? -1 : selectedIndex ?? pickedAt ?? fallback;
  const muted = styles.referenceStroke;
  const decoration = cartesianDecoration(styles, axes, horizontal, !horizontal);
  const hasNegativeValues = data.some((row) =>
    series.some(({ key }) => {
      const value = row[key];
      return typeof value === 'number' && value < 0;
    })
  );

  const relative = bandFill > 0;
  const sizing = relative
    ? {
        barCategoryGap: `${(100 - bandFill) / 2}%`,
        barGap: mode === 'overlap' ? `-${bandFill}%` : barGap,
      }
    : {
        barGap: mode === 'overlap' ? -barSize : barGap,
      };

  const kindOf = (key: string, index: number, isMuted: boolean): BarFill => {
    let kind = fills[key] ?? 'solid';
    if (status && key === series[0]?.key) {
      const row = data[index];
      const v = Number(row?.[key]);
      const plan = Number(row?.[status.planKey]);
      if (Number.isFinite(v) && Number.isFinite(plan) && v < plan) kind = status.missed;
    }
    if (isMuted && mutedFill === 'hatch' && kind === 'solid') kind = 'hatch';
    // Будущее мягкой штриховкой, как у «Фокуса»: значения там ожидаемые, не факт
    if (futureHatch && index > currentIndex! && (kind === 'solid' || kind === 'light')) kind = 'hatch';
    return kind;
  };
  const hatchLook = { ...hatchDefault, ...hatchProp };
  type Look = {
    fill: string;
    fillOpacity?: number;
    stroke?: string;
    strokeOpacity?: number;
    strokeWidth?: number;
  };
  const paint = (key: string, color: string, isMuted: boolean, kind: BarFill): Look => {
    const base = isMuted ? muted : color;
    if (kind === 'hatch')
      return {
        fill: `url(#${uid}-${key}-${isMuted ? 'm' : 'a'})`,
        ...(hatchLook.outline > 0 && {
          stroke: base,
          strokeOpacity: hatchLook.outline,
          strokeWidth: 1,
        }),
      };
    if (kind === 'light') return { fill: base, fillOpacity: isMuted ? mutedOpacity * 0.6 : 0.34 };
    if (kind === 'outline')
      return { fill: 'none', stroke: base, strokeWidth: 1.5 };
    return { fill: base, fillOpacity: isMuted ? mutedOpacity : 1 };
  };

  const shapeFor =
    (key: string, color: string, front: boolean) => (props: BarShapeProps) => {
      const { x, y, width, height, originalDataIndex: index } = props;
      // Минимальная высота даёт место для выбора нуля, а пропуск остаётся пустым.
      if (!width || !height || (minPointSize != null && data[index]?.[key] == null)) return <g />;
      const raw = props.value;
      const value = Array.isArray(raw) ? raw[1] - raw[0] : raw;
      const isMuted = muteOthers && selected >= 0 && index !== selected;
      let left = Math.min(x, x + width);
      let top = Math.min(y, y + height);
      let w = Math.abs(width);
      let h = Math.abs(height);
      if (mode === 'overlap' && front) {
        const k = Math.min(1, Math.max(0.2, frontWidth));
        if (horizontal) {
          top += (h * (1 - k)) / 2;
          h *= k;
        } else {
          left += (w * (1 - k)) / 2;
          w *= k;
        }
      }
      const gap = isStack ? segmentGap : 0;
      if (gap > 0) {
        if (horizontal) {
          left += gap / 2;
          w = Math.max(0, w - gap);
        } else {
          top += gap / 2;
          h = Math.max(0, h - gap);
        }
      }
      const r = isStack && gap === 0 ? 0 : radius;
      const positive = value >= 0;
      const corner: [number, number, number, number] =
        corners === 'all' || (isStack && gap > 0)
          ? [r, r, r, r]
          : horizontal
          ? positive
            ? [0, r, r, 0]
            : [r, 0, 0, r]
          : positive
          ? [r, r, 0, 0]
          : [0, 0, r, r];
      const kind = kindOf(key, index, isMuted);
      if (kind === 'tick') {
        // Отметка: черта на уровне значения во всю ширину ряда.
        const t = 3;
        const ink = isMuted ? muted : styles.text ?? color;
        const at = horizontal
          ? positive
            ? left + w - t
            : left
          : positive
          ? top
          : top + h - t;
        return horizontal ? (
          <rect x={at} y={top - 2} width={t} height={h + 4} rx={1.5} fill={ink} />
        ) : (
          <rect x={left - 2} y={at} width={w + 4} height={t} rx={1.5} fill={ink} />
        );
      }
      const look = paint(key, color, isMuted, kind);
      const inset = look.stroke ? 0.75 : 0;
      const glowing = selectedGlow > 0 && index === selected && !isMuted;
      const rectangle = (
        <Rectangle
          filter={glowing ? `url(#${uid}-${key}-glow)` : undefined}
          x={left + inset}
          y={top + inset}
          width={Math.max(0, w - inset * 2)}
          height={Math.max(0, h - inset * 2)}
          radius={corner}
          {...look}
          style={{ cursor: focus !== 'none' ? 'pointer' : undefined }}
        />
      );
      return tooltipAbove?.renderTarget && tooltip?.enabled !== false
        ? tooltipAbove.renderTarget(<g>{rectangle}</g>, data[index], key)
        : rectangle;
    };

  // В режиме «позади» первый ряд рисуется поверх второго.
  const ordered = series.map((s, i) => ({ s, front: i === 0 }));
  const bars = ordered.map(({ s, front }) => (
    <Bar
      key={s.key}
      dataKey={s.key}
      name={s.label}
      fill={s.color}
      barSize={relative ? undefined : barSize}
      minPointSize={minPointSize}
      background={track ? { fill: styles.bandFill } : false}
      shape={shapeFor(s.key, s.color, front)}
      activeBar={false}
      zIndex={mode === 'overlap' && front ? 310 : undefined}
      onClick={
        focus !== 'none'
          ? (_entry: unknown, index: number) => {
              pick(categoryAt(data, categoryKey, index));
              onSelect?.(data[index], index);
            }
          : undefined
      }
      {...animation(motion)}
    >
      {selectedValue && front && selected >= 0 && (
        <LabelList
          dataKey={s.key}
          content={(p: LabelProps) => valuePin(p, s.color)}
        />
      )}
      {endLabels && (
        <LabelList
          dataKey={s.key}
          content={(p: LabelProps) =>
            seriesName(p, s.label, (fills[s.key] ?? 'solid') !== 'tick')
          }
        />
      )}
      {valueLabels && (front || mode !== 'overlap') && (
        <LabelList
          dataKey={s.key}
          position={isStack ? 'center' : horizontal ? 'right' : 'top'}
          offset={6}
          fontSize={12}
          fill={isStack ? styles.surface : styles.text}
          stroke={isStack ? undefined : styles.surface}
          strokeWidth={isStack ? undefined : 3}
          paintOrder="stroke"
          formatter={(v: unknown) =>
            typeof v === 'number' ? formatNumber(v) : String(v ?? '')
          }
        />
      )}
    </Bar>
  ));

  const [lo, hi] = valueExtent(
    data,
    series.map((s) => s.key),
    isStack
  );
  const targetValue = target?.value ?? 0;
  // Recharts пересоздаёт SVG-столбцы и их открытые подсказки при смене ссылок на domain и ticks.
  const scale = useMemo(
    () => mode === 'percent'
      ? { domain: [0, 1] as [number, number], ticks: [0, 0.25, 0.5, 0.75, 1] }
      : niceScale(
          Math.min(lo, targetValue),
          Math.max(hi, targetValue),
          valueTicks ?? 5
        ),
    [mode, lo, hi, targetValue, valueTicks]
  );
  const ownScale = mode === 'percent' || valueTicks != null || target != null;
  const valueAxis = {
    type: 'number' as const,
    ...(ownScale && { domain: scale.domain, ticks: scale.ticks, allowDataOverflow: true }),
    // Числа на оси дают общие части (formatAxisTick), свой формат только у 100%
    ...(mode === 'percent' && { tickFormatter: percent }),
  };
  const labelKey = categoryLabelKey ?? categoryKey;
  const labelWidth = horizontal
    ? Math.min(
        240,
        Math.max(
          ...data.map((row) => String(row[labelKey] ?? '').length),
          2
        ) *
          (axes?.fontSize ?? 12) *
          0.58 +
          18
      )
    : 44;
  const longest = Math.max(
    ...data.map((row) => String(row[labelKey] ?? '').length),
    1
  );
  const categoryTick = (props: {
    x?: number | string;
    y?: number | string;
    index?: number;
    payload?: { value?: unknown; index?: number; offset?: number };
    fill?: string;
  }): ReactNode => {
    const tx = Number(props.x ?? 0);
    const ty = Number(props.y ?? 0);
    // Время: подпись у каждой N-й категории от её начала, у вертикальной линии сетки
    if (!horizontal && tickEvery) {
      const index = Number(props.index ?? props.payload?.index ?? 0);
      if (index % tickEvery !== 0) return <g />;
      const fontSize = axes?.fontSize ?? 12;
      const future = currentIndex != null && index > currentIndex;
      return (
        <g transform={`translate(${tx},${ty})`}>
          <text
            x={-Number(props.payload?.offset ?? 0) + 2}
            y={2 + (fontSize + 10) / 2}
            dy="0.35em"
            textAnchor="start"
            fontSize={fontSize}
            fill={styles.text ?? props.fill}
            fillOpacity={future ? 0.4 : 0.8}
          >
            {String(categoryLabelKey ? data[index]?.[labelKey] ?? '' : props.payload?.value ?? '')}
          </text>
        </g>
      );
    }
    // Если подписи не помещаются, показываем через равный шаг от выбранной
    // категории (или последней), чтобы выбранная подпись была видна всегда.
    if (!horizontal) {
      const index = Number(props.index ?? props.payload?.index ?? 0);
      const band = 2 * Number(props.payload?.offset ?? 0);
      const need = longest * (axes?.fontSize ?? 12) * 0.62 + 10;
      const step = band > 0 ? Math.max(1, Math.ceil(need / band)) : 1;
      // Шаг подписей от выбранной категории, без неё от текущей: обе видны всегда
      const anchor = selected >= 0 ? selected : currentIndex ?? data.length - 1;
      if (index !== currentIndex && (index - anchor) % step !== 0) return <g />;
    }
    const tickIndex = Number(props.index ?? props.payload?.index ?? -1);
    const isCurrent = currentIndex != null && tickIndex === currentIndex;
    const isFuture = currentIndex != null && tickIndex > currentIndex;
    const text = String(categoryLabelKey ? data[tickIndex]?.[labelKey] ?? '' : props.payload?.value ?? '');
    const fontSize = axes?.fontSize ?? 12;
    const active = !!labelChip && selected >= 0 && props.payload?.value === data[selected]?.[categoryKey];
    // Подложку у выбранной подписи больше не рисуем, только жирный голубой текст
    const chip = false;
    const width = text.length * fontSize * 0.6 + 14;
    const chipHeight = fontSize + 10;
    const color = active || (isCurrent && currentMark === 'bold') ? accentText : styles.text ?? props.fill;
    if (horizontal) {
      return (
        <g transform={`translate(${tx},${ty})`}>
          {chip && (
            <rect
              x={-width + 6}
              y={-chipHeight / 2}
              width={width}
              height={chipHeight}
              rx={8}
              fill={styles.bandFill}
            />
          )}
          <text
            x={0}
            y={0}
            dy="0.35em"
            textAnchor="end"
            fontSize={fontSize}
            fill={color}
            fillOpacity={active ? 1 : 0.8}
          >
            {text}
          </text>
        </g>
      );
    }
    return (
      <g transform={`translate(${tx},${ty})`}>
        {chip && (
          <rect
            x={-width / 2}
            y={2}
            width={width}
            height={chipHeight}
            rx={8}
            fill={styles.bandFill}
          />
        )}
        <text
          x={0}
          y={2 + chipHeight / 2}
          dy="0.35em"
          textAnchor="middle"
          fontSize={fontSize}
          fill={color}
          fillOpacity={active || (isCurrent && currentMark === 'bold') ? 1 : isFuture ? 0.4 : 0.8}
          fontWeight={(active && !chip) || (isCurrent && currentMark === 'bold') ? 600 : undefined}
        >
          {text}
        </text>
        {isCurrent && currentMark === 'label' && (
          <text
            x={0}
            y={2 + chipHeight + 9}
            dy="0.35em"
            textAnchor="middle"
            fontSize={10}
            fill={styles.text}
            fillOpacity={0.6}
          >
            {currentText}
          </text>
        )}
      </g>
    );
  };
  const periodTicks = !horizontal && !tickEvery && (currentIndex == null || currentMark === 'bold');
  const categoryAxis = {
    type: 'category' as const,
    dataKey: categoryKey,
    // Подписи месяцев общие (charts/shared.tsx): кварталы, когда месяцы не помещаются.
    // Своя подпись у горизонтальных, у подписей через N категорий и у отметки «сейчас»
    tick: periodTicks ? renderPeriodTick : categoryTick,
    // Пропуск подписей решают сами подписи, Recharts рисует все.
    interval: 0 as const,
  };

  const targetPlace = target?.place ?? 'pill';
  useLayoutEffect(() => {
    // Уведомление относится к попытке разместить подпись над линией.
    if (targetPlace !== 'above') noRoomSent.current = false;
  }, [targetPlace]);
  const pillOutside = valueLabels && !horizontal && !!target && targetPlace === 'pill';
  const pillWidth = target
    ? `${target.label ?? 'Цель'} ${formatNumber(target.value)}`.length * 6.9 + 18
    : 0;
  // Справа за линией: название и число в две строки, поле по самой длинной
  // Поле не уже 40 px, чтобы подпись стояла в одной колонке с круглой кнопкой 32 px
  const endGutter = target
    ? Math.max(40, Math.ceil((target.label ?? 'Цель').length * 7 + 14), Math.ceil(formatNumber(target.value).length * 7.6 + 14))
    : 0;
  const chartTop = { current: margin.top };
  // Подпись над линией: первая слева полоса категорий, где столбцы и их значения ниже линии.
  // Перевод значения в пиксели берём по самой линии: от верха поля до линии
  // помещается (верх шкалы - план) единиц.
  const aboveSpot = (x: number, y: number, width: number, w: number) => {
    if (!target || data.length === 0) return undefined;
    const band = width / data.length;
    const top = scale.domain[1] - target.value;
    const perUnit = top > 0 ? (y - chartTop.current) / top : 0;
    // Текст занимает полосу от 21 до 6 px над линией. Столбец свободен, если его вершина
    // (а со значениями и число над ней, ещё 18 px) поднимается над линией не выше 5 px
    const free = data.map((row) =>
      series.every((s, i) => {
        const v = row[s.key];
        if (typeof v !== 'number') return true;
        const labelled = valueLabels && (i === 0 || mode !== 'overlap');
        return (v - target.value) * perUnit + (labelled ? 18 : 0) <= 5;
      })
    );
    const need = Math.max(1, Math.ceil((w + 6) / band));
    for (let i = 0; i + need <= data.length; i++)
      if (free.slice(i, i + need).every(Boolean)) return x + i * band + 4;
    return undefined;
  };
  const targetLabel = (props: {
    viewBox?: { x?: number; y?: number; width?: number; height?: number };
  }) => {
    if (!target) return null;
    const box = props.viewBox ?? {};
    const x = box.x ?? 0;
    const y = box.y ?? 0;
    const text = `${target.label ?? 'Цель'} ${formatNumber(target.value)}`;
    const w = text.length * 6.9 + 18;
    const h = 22;
    const ink = styles.text ?? '#13181B';
    const paper = styles.surface ?? '#FFFFFF';
    if (horizontal) {
      return (
        <g pointerEvents="none">
          <circle cx={x} cy={y + (box.height ?? 0)} r={3} fill={ink} />
          <rect x={x - w / 2} y={y - h - 4} width={w} height={h} rx={8} fill={ink} />
          <text x={x} y={y - 4 - h / 2} dy="0.35em" textAnchor="middle" fontSize={12} fill={paper}>
            {text}
          </text>
        </g>
      );
    }
    const right = x + (box.width ?? 0);
    const soft = styles.text ?? '#13181B';
    if (targetPlace === 'line')
      return (
        <g pointerEvents="none">
          <circle cx={x} cy={y} r={3} fill={ink} />
          <circle cx={right} cy={y} r={3} fill={ink} />
        </g>
      );
    if (targetPlace === 'end')
      return (
        <g pointerEvents="none">
          <circle cx={right} cy={y} r={3} fill={ink} />
          <text x={right + endGutter - 16} y={y - 7} dy="0.35em" textAnchor="middle" fontSize={12} fill={soft} fillOpacity={0.62}>
            {target.label ?? 'Цель'}
          </text>
          <text x={right + endGutter - 16} y={y + 7} dy="0.35em" textAnchor="middle" fontSize={12} fontWeight={600} fill={soft}>
            {formatNumber(target.value)}
          </text>
        </g>
      );
    if (targetPlace === 'above') {
      const tw = text.length * 6.6;
      const at = aboveSpot(x, y, box.width ?? 0, tw);
      if (at == null && target.fallback === 'line') {
        // Места нет: только линия, карточка показывает «План 70» в шапке
        return (
          <g pointerEvents="none">
            {target.onNoRoom && <ReportNoRoom sent={noRoomSent} onNoRoom={target.onNoRoom} />}
            <circle cx={x} cy={y} r={3} fill={ink} />
            <circle cx={right} cy={y} r={3} fill={ink} />
          </g>
        );
      }
      if (at != null)
        return (
          <g pointerEvents="none">
            <circle cx={x} cy={y} r={3} fill={ink} />
            <circle cx={right} cy={y} r={3} fill={ink} />
            <text x={at} y={y - 9} fontSize={12} fill={soft}>
              <tspan fillOpacity={0.62}>{target.label ?? 'Цель'} </tspan>
              <tspan fontWeight={600}>{formatNumber(target.value)}</tspan>
            </text>
          </g>
        );
    }
    // Со значениями над столбцами плашка стоит левее графика, чтобы не закрывать числа
    const px = pillOutside ? x - w - 12 : x;
    return (
      <g pointerEvents="none">
        <rect x={px} y={y - h / 2} width={w} height={h} rx={8} fill={ink} />
        <path d={`M${px + w - 1},${y - 5} L${px + w + 6},${y} L${px + w - 1},${y + 5} Z`} fill={ink} />
        <text x={px + 9} y={y} dy="0.35em" fontSize={12} fill={paper}>
          {text}
        </text>
        <circle cx={pillOutside ? x : px + w + 12} cy={y} r={3} fill={ink} />
        <circle cx={right} cy={y} r={3} fill={ink} />
      </g>
    );
  };

  // Плашка значения над выбранным столбцом: тёмная, как плашка линии плана.
  const valuePin = (p: LabelProps, color: string): ReactElement | null => {
    const index = Number(p.index);
    if (index !== selected) return null;
    const x = Number(p.x ?? 0);
    const y = Number(p.y ?? 0);
    const w = Number(p.width ?? 0);
    const h = Number(p.height ?? 0);
    const value = Number(p.value);
    if (!Number.isFinite(value)) return null;
    const text = formatNumber(value);
    const pw = text.length * 8.2 + 18;
    const ph = 24;
    const ink = styles.text ?? '#13181B';
    const paper = styles.surface ?? '#FFFFFF';
    if (horizontal) {
      const ex = x + Math.max(w, 0);
      const cy = y + h / 2;
      return (
        <g pointerEvents="none">
          <circle cx={ex} cy={cy} r={4} fill={paper} stroke={color} strokeWidth={2} />
          <rect x={ex + 10} y={cy - ph / 2} width={pw} height={ph} rx={8} fill={ink} />
          <text x={ex + 10 + pw / 2} y={cy} dy="0.35em" textAnchor="middle" fontSize={14} fontWeight={600} fill={paper}>
            {text}
          </text>
        </g>
      );
    }
    const cx = x + w / 2;
    const top = Math.min(y, y + h);
    return (
      <g pointerEvents="none">
        <rect x={cx - pw / 2} y={top - ph - 12} width={pw} height={ph} rx={8} fill={ink} />
        <path d={`M${cx - 5},${top - 12.5} L${cx},${top - 7} L${cx + 5},${top - 12.5} Z`} fill={ink} />
        <text x={cx} y={top - 12 - ph / 2} dy="0.35em" textAnchor="middle" fontSize={14} fontWeight={600} fill={paper}>
          {text}
        </text>
        <circle cx={cx} cy={top} r={4} fill={paper} stroke={color} strokeWidth={2} />
      </g>
    );
  };
  // Название ряда справа от последней категории, на уровне значения.
  // Заливку подписываем у середины столбца, отметку на её уровне, чтобы не налезали.
  const seriesName = (
    p: LabelProps,
    label: string,
    middle: boolean
  ): ReactElement | null => {
    if (Number(p.index) !== data.length - 1) return null;
    const x = Number(p.x ?? 0);
    const y = Number(p.y ?? 0);
    const w = Number(p.width ?? 0);
    const h = Number(p.height ?? 0);
    const fontSize = axes?.fontSize ?? 12;
    if (horizontal) {
      return (
        <text x={x} y={y + h + fontSize + 2} fontSize={fontSize} fill={styles.text} fillOpacity={0.7}>
          {label}
        </text>
      );
    }
    return (
      <text
        x={x + w + 6}
        y={middle ? y + h / 2 : Math.min(y, y + h)}
        dy="0.35em"
        fontSize={fontSize}
        fill={styles.text}
        fillOpacity={0.7}
      >
        {label}
      </text>
    );
  };

  const chartMargin = {
    ...margin,
    ...(target && !horizontal && { left: Math.max(margin.left, 4) }),
    ...(labelChip && !horizontal && { bottom: 10 }),
    ...(currentMark === 'label' && !horizontal && { bottom: 22 }),
    ...(currentMark === 'line' && !horizontal && { top: 30 }),
    ...(selectedValue && !horizontal && { top: 40 }),
    ...(selectedValue && horizontal && { right: 64 }),
    ...(endLabels && { right: horizontal ? 18 : 48 }),
    ...(pillOutside && { left: Math.round(pillWidth + 16) }),
    ...(targetPlace === 'end' && !horizontal && target && { right: endGutter }),
  };
  chartTop.current = chartMargin.top;

  // В режиме 100% подсказка у курсора по умолчанию. Явное положение «над»
  // привязывает её к верху стопки вертикальных столбцов.
  const askedAbove = tooltip?.position === 'above';
  const above =
    !horizontal &&
    (askedAbove || (mode !== 'percent' && (!!tooltipAbove || tooltip?.position == null)));
  const tipOptions = useMemo(
    () => ({
      ...tooltip,
      ...(above ? { position: 'above' as const } : askedAbove && { position: 'follow' as const }),
      ...(tooltipAbove?.unit != null && { unit: tooltipAbove.unit }),
      ...(tooltipAbove?.label && { title: tooltipAbove.label }),
    }),
    // eslint-disable-next-line react-hooks/exhaustive-deps
    [tooltip, above, askedAbove, tooltipAbove?.unit, tooltipAbove?.label]
  );
  const tipCursor = useMemo(() => ({ fill: styles.bandFill, stroke: 'none' }), [styles.bandFill]);
  const tipKeys = useMemo(() => series.map((s) => s.key), [series]);
  const hatched =
    mutedFill === 'hatch' || status?.missed === 'hatch' || futureHatch
      ? series
      : series.filter((s) => fills[s.key] === 'hatch');
  return (
    <Frame
      legendPosition={legendPosition}
      legendItems={series.map((s) => ({
        ...s,
        shape: (fills[s.key] ?? 'solid') === 'tick' ? ('line' as const) : ('square' as const),
      }))}
      title={title}
      height={height}
      chartTheme={chartTheme}
    >
      <PeriodAxis
        data={data}
        categoryKey={categoryKey}
        labelKey={categoryLabelKey}
        current={currentIndex}
        selected={labelChip && selected >= 0 ? selected : undefined}
        fontSize={axes?.fontSize ?? 12}
        band
        ink={styles.text}
        offset={labelChip ? 7 : 0}
      >
      <Engine
        data={data}
        margin={chartMargin}
        layout={horizontal ? 'vertical' : 'horizontal'}
        stackOffset={mode === 'percent' ? 'expand' : 'sign'}
        {...sizing}
      >
        {(hatched.length > 0 || selectedGlow > 0) && (
          <defs>
            {hatched.map((s) => (
              <g key={s.key}>
                <HatchPattern id={`${uid}-${s.key}-a`} color={s.color} look={hatchLook} />
                <HatchPattern id={`${uid}-${s.key}-m`} color={muted} look={hatchLook} />
              </g>
            ))}
            {selectedGlow > 0 &&
              series.map((s) => (
                <filter
                  key={s.key}
                  id={`${uid}-${s.key}-glow`}
                  x="-60%"
                  y="-30%"
                  width="220%"
                  height="160%"
                >
                  <feDropShadow
                    dx="0"
                    dy="4"
                    stdDeviation="6"
                    floodColor={s.color}
                    floodOpacity={Math.min(1, selectedGlow * 1.4)}
                  />
                </filter>
              ))}
          </defs>
        )}
        {grid &&
          (tickEvery && !horizontal ? (
            <CartesianGrid
              {...decoration.grid}
              vertical
              // Линии по началу каждой N-й категории и по правому краю
              verticalCoordinatesGenerator={({ offset }: { offset: { left: number; width: number } }) => {
                const xs: number[] = [];
                for (let i = 0; i < data.length; i += tickEvery)
                  xs.push(offset.left + (i * offset.width) / data.length);
                xs.push(offset.left + offset.width);
                return xs;
              }}
            />
          ) : (
            <SoftGrid
              styles={styles}
              axes={axes}
              count={data.length}
              band
              categoryLines={!horizontal}
              layout={horizontal ? 'vertical' : 'horizontal'}
            />
          ))}
        <XAxis {...decoration.x} {...(horizontal ? valueAxis : categoryAxis)} />
        <YAxis
          {...decoration.y}
          {...(horizontal && { width: labelWidth })}
          {...(horizontal ? categoryAxis : valueAxis)}
        />
        {hasNegativeValues && (
          <ReferenceLine
            x={horizontal ? 0 : undefined}
            y={horizontal ? undefined : 0}
            stroke={styles.referenceStroke}
          />
        )}
        <InteractiveTooltip
          shared={tooltipShared}
          options={tooltipAbove?.renderTarget ? { ...tipOptions, enabled: false } : tipOptions}
          motionEnabled={motion?.enabled !== false}
          cursor={tipCursor}
          valueKeys={tipKeys}
          stackTop={mode === 'percent' ? 'share' : mode === 'stacked'}
        />
        {isStack ? (
          <BarStack radius={segmentGap > 0 ? 0 : radius}>{bars}</BarStack>
        ) : (
          bars
        )}
        {currentMark === 'line' && !horizontal && currentIndex != null && data[currentIndex] && (
          <ReferenceLine
            x={data[currentIndex][categoryKey] as string}
            position="end"
            stroke={styles.text}
            strokeOpacity={0.5}
            strokeDasharray="2 4"
            zIndex={390}
            label={(p: { viewBox?: { x?: number; y?: number } }) => (
              <text
                x={Number(p.viewBox?.x ?? 0)}
                y={Number(p.viewBox?.y ?? 0) - 10}
                textAnchor="middle"
                fontSize={12}
                fill={styles.text}
                fillOpacity={0.65}
              >
                {currentText}
              </text>
            )}
          />
        )}
        {target && mode !== 'percent' && (
          <ReferenceLine
            x={horizontal ? target.value : undefined}
            y={horizontal ? undefined : target.value}
            stroke={styles.text}
            strokeDasharray="4 4"
            strokeWidth={1.25}
            label={targetLabel}
            zIndex={400}
          />
        )}
      </Engine>
      </PeriodAxis>
    </Frame>
  );
}
