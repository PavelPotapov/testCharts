import {
  useEffect,
  useId,
  useMemo,
  useRef,
  useState,
  type CSSProperties,
  type ReactElement,
  type ReactNode,
} from 'react';
import {
  Label,
  Pie,
  PieChart as Engine,
  Sector,
  type PieLabelRenderProps,
  type PieSectorShapeProps,
} from 'recharts';
import {
  findCategoryIndex,
  formatShare,
  groupCategories,
  normalizeCategories,
  roundShares,
  type CategoryInput,
} from './core/composition.js';
import { resolvePieCardLayout, type PieCardLayout } from './core/pie-card-layout.js';
import { InteractiveTooltip } from './interactions.js';
import { Frame, animation } from './shared.js';
import { formatNumber, withUnitText } from './format.js';
import type { FrameProps } from './shared.js';
export interface Slice extends CategoryInput {
  color: string;
  strokeColor?: string;
}
/**
 * Раскладка карточки.
 * legend: кольцо и легенда Frame, как было.
 * caps: капсулы, проценты у дуг, итог в центре, название в плашке при наведении.
 * solo: капсулы без списка долей рядом с кольцом.
 * focus: цвет у одной доли, её сумма крупно рядом с кольцом.
 * total: сначала итог, ниже доли с суммами, в кольце процент выбранной.
 * list: кольцо и список долей с процентами и суммами.
 */
export type PieLayout = 'legend' | PieCardLayout;
export interface PieChartProps extends FrameProps {
  cornerRadius?: number;
  outerRadius?: number;
  sweep?: number;
  minAngle?: number;
  labels?: boolean;
  labelLine?: boolean;
  centerX?: number;
  centerY?: number;
  clockwise?: boolean;
  borderWidth?: number;
  data: Slice[];
  hole?: number;
  gap?: number;
  startAngle?: number;
  /** Сколько долей рисовать вместе с «Прочим». Если категорий больше, крупнейшие и «Прочее». 0 без сведения */
  maxSlices?: number;
  /** Точность округления долей в процентах. */
  digits?: 0 | 1;
  /** Название сводной доли */
  otherLabel?: string;
  /** «Прочее» серым или светлой дорожкой, без цвета данных */
  other?: 'gray' | 'track';
  /** Единица значений, для числа в центре и подписей: «млн ₽» */
  unit?: string;
  /** Итог числом в центре кольца */
  center?: boolean;
  /** Подпись под итогом */
  centerCaption?: string;
  /** При наведении в центре доля, название и значение вместо итога */
  readout?: boolean;
  /** Кольцо из плиток: сколько плиток на весь круг. 0 сплошные доли */
  cells?: number;
  /**
   * Цвета долей: свои у каждой, ступени одного цвета (первой доли),
   * фокус (цвет только у выбранной, остальные дорожкой) или приглушённые
   * свои цвета с яркой выбранной
   */
  tone?: 'categorical' | 'shades' | 'focus' | 'soft';
  /** Переход оттенка вдоль каждой доли */
  sliceGradient?: boolean;
  /** Подписи у дуг: название и процент */
  outsideLabels?: boolean;
  /** Раскладка карточки, по умолчанию legend */
  layout?: PieLayout;
  /** Толщина кольца в раскладках карточки, px. hole и outerRadius там не действуют: кольцо считается от высоты */
  thickness?: number;
  /** Зазор между долями в раскладках карточки, px по средней линии кольца */
  spacing?: number;
  /** Кнопка перехода карточки. Раскладка ставит её на своё место */
  action?: ReactNode;
  /** Период для подписи итога: «Всего за 2026» */
  period?: string;
  /** Чего доля, для строки «45% всех расходов» */
  shareOf?: string;
}

const percent = (share: number, digits: 0 | 1) => formatShare(share, digits, true);
const RAD = Math.PI / 180;

// Ширина строки в пикселях, чтобы подписи в центре не вылезали за отверстие.
let measurer: CanvasRenderingContext2D | null | undefined;
function textWidth(text: string, size: number, weight: number, family: string) {
  if (measurer === undefined)
    measurer =
      typeof document === 'undefined'
        ? null
        : document.createElement('canvas').getContext('2d');
  if (!measurer) return text.length * size * 0.6;
  measurer.font = `${weight} ${size}px ${family}`;
  return measurer.measureText(text).width;
}

type CenterLine = {
  /** Варианты текста от полного к короткому */
  options: string[];
  size: number;
  min: number;
  color: string;
  weight?: number;
  /** Строку можно убрать, если она не помещается */
  optional?: boolean;
  /** Длинное название обрезается многоточием */
  ellipsis?: boolean;
};
type FittedLine = { text: string; size: number; color: string; weight: number };

// Строки в центре подбираются под отверстие: сначала короткий вариант текста,
// потом шрифт мельче, потом убирается последняя необязательная строка,
// потом название переносится на две строки и только в конце обрезается
// многоточием.
function fitCenter(lines: CenterLine[], radius: number, family: string) {
  const state = lines.map((line) => ({
    ...line,
    option: 0,
    text: line.options[0],
    dropped: false,
    stuck: false,
    split: false,
  }));
  const halves = (text: string) => {
    const words = text.split(' ');
    let at = 1;
    for (let k = 1; k < words.length; k++) {
      const left = words.slice(0, k).join(' ').length;
      const best = words.slice(0, at).join(' ').length;
      if (Math.abs(text.length - 2 * left) < Math.abs(text.length - 2 * best))
        at = k;
    }
    return [words.slice(0, at).join(' '), words.slice(at).join(' ')];
  };
  for (let pass = 0; pass < 80; pass++) {
    const live = state.filter((line) => !line.dropped);
    const heights = live.map((line) => line.size * 1.18);
    let top = -heights.reduce((a, b) => a + b, 0) / 2;
    let changed = false;
    for (let i = 0; i < live.length; i++) {
      const line = live[i];
      const bottom = top + heights[i];
      const reach = Math.max(Math.abs(top), Math.abs(bottom));
      top = bottom;
      if (line.stuck) continue;
      const room =
        reach < radius ? 2 * Math.sqrt(radius * radius - reach * reach) : 0;
      if (textWidth(line.text, line.size, line.weight ?? 400, family) <= room)
        continue;
      changed = true;
      const spare = [...live].reverse().find((other) => other.optional);
      if (line.option < line.options.length - 1)
        line.text = line.options[++line.option];
      else if (line.size > line.min) line.size -= 1;
      else if (spare && spare !== line) spare.dropped = true;
      else if (line.ellipsis && !line.split && line.text.includes(' ')) {
        const parts = halves(line.text).map((text) => ({
          ...line,
          options: [text],
          text,
          split: true,
        }));
        state.splice(state.indexOf(line), 1, ...parts);
      } else if (line.ellipsis && line.text.length > 3)
        line.text = line.text.slice(0, -2).trimEnd() + '…';
      else if (line.optional) line.dropped = true;
      else line.stuck = true;
      break;
    }
    if (!changed) break;
  }
  return state
    .filter((line) => !line.dropped)
    .map<FittedLine>((line) => ({
      text: line.text,
      size: line.size,
      color: line.color,
      weight: line.weight ?? 400,
    }));
}

type Row = Slice & { key: string; fill: string; stroke: string; share: number; members?: string[] };

// Дорожка, серое «Прочее», ступени и переход оттенка полупрозрачные: цвет
// доли смешивается с прозрачным, и сквозь него видна сама карточка (см. PieChart).
const TRACK_PAINT = 'color-mix(in oklch, var(--data-gray, #8A959D) 24%, transparent)';
const GRAY_PAINT = 'color-mix(in oklch, var(--data-gray, #8A959D) 70%, transparent)';

// Доли после сведения в «Прочее» с цветом заливки. Ступени одного цвета
// считаются здесь, фокус и приглушение зависят от выбранной доли и
// считаются при отрисовке.
function buildRows(
  data: Slice[],
  max: number,
  otherLabel: string,
  other: 'gray' | 'track',
  tone: NonNullable<PieChartProps['tone']>,
  digits: 0 | 1
): Row[] {
  const { kept, other: rest } = groupCategories(normalizeCategories(data), {
    maxParts: max,
    otherLabel,
    groupLegacyOther: true,
  });
  const steps = Math.max(kept.length - 1, 1);
  const paint = other === 'track' ? TRACK_PAINT : GRAY_PAINT;
  const rows = [
    ...kept.map((slice, i) => {
      const fill =
        tone === 'shades'
          ? `color-mix(in oklch, ${kept[0].color} ${Math.round(
              100 - (i / steps) * 55
            )}%, transparent)`
          : slice.color;
      return { ...slice, fill, stroke: slice.strokeColor ?? 'none' };
    }),
    ...(rest ? [{ ...rest, color: paint, fill: paint, stroke: 'none' }] : []),
  ];
  const shares = roundShares(rows.map((row) => row.value), digits);
  return rows.map((row, i) => ({ ...row, share: shares[i] }));
}

// Плитки делим между долями методом наибольшего остатка, у каждой доли хотя бы одна.
function cellCounts(values: number[], cells: number) {
  const total = values.reduce((a, b) => a + b, 0);
  const exact = values.map((v) => (v / total) * cells);
  const counts = exact.map((v) => Math.max(1, Math.floor(v)));
  let left = cells - counts.reduce((a, b) => a + b, 0);
  const order = exact
    .map((v, i) => ({ i, rest: v - Math.floor(v) }))
    .sort((a, b) => b.rest - a.rest);
  for (let k = 0; left > 0; k = (k + 1) % order.length, left--)
    counts[order[k].i]++;
  for (let k = 0; left < 0 && k < 1000; k++) {
    const biggest = counts.indexOf(Math.max(...counts));
    counts[biggest]--;
    left++;
  }
  return counts;
}

export function PieChart({
  data,
  title,
  height,
  motion,
  tooltip,
  legendPosition,
  chartTheme,
  cornerRadius = 0,
  outerRadius = 85,
  sweep = 360,
  minAngle = 0,
  labels = false,
  labelLine = true,
  centerX = 50,
  centerY = 50,
  clockwise = true,
  borderWidth = 1,
  hole = 54,
  gap = 3,
  startAngle = 90,
  maxSlices = 5,
  digits = 0,
  otherLabel = 'Прочее',
  other = 'gray',
  unit = '',
  center = false,
  centerCaption,
  readout = false,
  cells = 0,
  tone = 'categorical',
  sliceGradient = false,
  outsideLabels = false,
  layout = 'legend',
  thickness = 16,
  spacing = 4,
  action,
  period,
  shareOf = 'от итога',
}: PieChartProps) {
  const id = 'pie' + useId().replace(/[^a-zA-Z0-9]/g, '');
  const [activeKey, setActive] = useState<string | null>(null);
  // Замок: в узкой карточке (одна колонка дашборда) легенда снизу, подписей у дуг нет.
  const box = useRef<HTMLDivElement>(null);
  const [width, setWidth] = useState(0);
  useEffect(() => {
    const node = box.current;
    if (!node) return;
    const observer = new ResizeObserver(([entry]) =>
      setWidth(entry.contentRect.width)
    );
    observer.observe(node);
    return () => observer.disconnect();
  }, [data.some((slice) => slice.value > 0 && Number.isFinite(slice.value))]);
  const compact = width > 0 && width < 360;
  const labelsOutside = outsideLabels && !compact;
  const leave = useRef<ReturnType<typeof setTimeout> | undefined>(undefined);
  useEffect(() => () => clearTimeout(leave.current), []);
  // Дорожка, серое «Прочее», ступени и переход оттенка полупрозрачные: цвет
  // доли смешивается с прозрачным, и сквозь него видна сама карточка. Так
  // оттенки одинаково читаются на сплошной и на полупрозрачной карточке SDDS
  // в обеих темах. Смешивать с цветом карточки нельзя: у полупрозрачной
  // карточки в тёмной теме видимый цвет светлее сплошного, и дорожка пропадает.
  const surface = 'transparent';
  const ink = (chartTheme?.typography?.color as string | undefined) ?? 'currentColor';
  const muted = `color-mix(in oklch, ${ink} 58%, transparent)`;
  const trackPaint = TRACK_PAINT;

  // Данные долей и плиток не пересобираем при наведении, иначе Recharts
  // заново запускает анимацию и подписи мигают.
  const { rows, tiles, overlay } = useMemo(() => {
    const rows = buildRows(data, maxSlices, otherLabel, other, tone, digits);
    const counts =
      cells > 0 && rows.length
        ? cellCounts(rows.map((r) => r.value), cells)
        : [];
    const tiles = counts
      .flatMap((count, index) => Array<number>(count).fill(index))
      .map((index, k) => ({
        name: rows[index].name,
        value: 1,
        fill: rows[index].fill,
        stroke: 'none',
        owner: index,
        key: k,
      }));
    const overlay = counts.map((count, index) => ({
      key: rows[index].key,
      name: rows[index].name,
      value: count,
      fill: 'transparent',
    }));
    return { rows, tiles, overlay };
  }, [data, maxSlices, otherLabel, other, tone, digits, cells]);
  const total = rows.reduce((sum, row) => sum + row.value, 0);
  const active = findCategoryIndex(rows, activeKey);
  useEffect(() => {
    if (active === null && activeKey !== null) setActive(null);
  }, [active, activeKey]);
  if (layout !== 'legend')
    return (
      <CardLayout
        layout={layout}
        data={data}
        title={title}
        height={height ?? 186}
        motion={motion}
        cornerRadius={cornerRadius}
        maxSlices={maxSlices}
        digits={digits}
        otherLabel={otherLabel}
        other={other}
        unit={unit}
        tone={tone}
        thickness={thickness}
        spacing={spacing}
        action={action}
        period={period}
        shareOf={shareOf}
      />
    );
  if (!rows.length) {
    return (
      <div
        role="status"
        style={{ display: 'grid', placeItems: 'center', height: height ?? 320 }}
      >
        Нет данных для отображения
      </div>
    );
  }

  const hover = {
    onMouseEnter: (_: unknown, index: number) => {
      clearTimeout(leave.current);
      setActive(rows[index]?.key ?? null);
    },
    onMouseLeave: () => {
      clearTimeout(leave.current);
      leave.current = setTimeout(() => setActive(null), 90);
    },
  };
  const dimmed = (index: number) =>
    readout && active !== null && active !== index ? 0.32 : 1;

  // Своя фигура доли: приглушение соседних долей и переход оттенка вдоль дуги.
  const shape = (rowIndex: (props: PieSectorShapeProps, i: number) => number) =>
    function SliceShape(props: PieSectorShapeProps, at?: string | number) {
      const i = Number(at ?? 0);
      const index = rowIndex(props, i);
      const row = rows[index];
      const mid = (props.innerRadius + props.outerRadius) / 2;
      const point = (angle: number) => ({
        x: props.cx + mid * Math.cos(-angle * RAD),
        y: props.cy + mid * Math.sin(-angle * RAD),
      });
      const from = point(props.startAngle);
      const to = point(props.endAngle);
      const gradient = sliceGradient && !!row && row.fill !== trackPaint;
      const gid = `${id}-g${i}`;
      // Recharts кладёт key в свойства фигуры, дальше его передавать нельзя.
      const { key: _key, ...sector } = props as PieSectorShapeProps & {
        key?: unknown;
      };
      return (
        <g
          style={{
            opacity: dimmed(index),
            transition: 'opacity 160ms ease-out',
          }}
        >
          {gradient && (
            <defs>
              <linearGradient
                id={gid}
                gradientUnits="userSpaceOnUse"
                x1={from.x}
                y1={from.y}
                x2={to.x}
                y2={to.y}
              >
                <stop
                  offset="0%"
                  stopColor={`color-mix(in oklch, ${row.fill} 55%, ${surface})`}
                />
                <stop offset="100%" stopColor={row.fill} />
              </linearGradient>
            </defs>
          )}
          <Sector {...sector} fill={gradient ? `url(#${gid})` : props.fill} />
        </g>
      );
    };

  const centerContent = ({ viewBox }: { viewBox?: unknown }): ReactElement | null => {
    const hole = viewBox as {
      cx?: number;
      cy?: number;
      innerRadius?: number;
      outerRadius?: number;
    };
    if (!hole || hole.cx == null || hole.cy == null) return null;
    const labelsLayer = labelsOutside
      ? outsideLabelsLayer(hole.cx, hole.cy, hole.outerRadius ?? 0)
      : null;
    const r = hole.innerRadius ?? 0;
    if (r < 26) return <g>{labelsLayer}</g>;
    const big = Math.round(Math.min(Math.max(r * 0.44, 15), 40));
    const small = Math.round(Math.min(Math.max(r * 0.17, 10), 14));
    const row = readout && active !== null ? rows[active] : undefined;
    const plan: CenterLine[] = row
      ? [
          {
            options: [percent(row.share, digits)],
            size: big,
            min: 13,
            color: ink,
            weight: 600,
          },
          { options: [row.name], size: small, min: 10, color: ink, ellipsis: true },
          {
            options: unit
              ? [withUnitText(formatNumber(row.value), unit), formatNumber(row.value)]
              : [formatNumber(row.value)],
            size: small,
            min: 10,
            color: muted,
            optional: true,
          },
        ]
      : center
      ? [
          { options: [formatNumber(total)], size: big, min: 13, color: ink, weight: 600 },
          {
            options: centerCaption
              ? [centerCaption]
              : unit
              ? [unit + ', всего', unit]
              : ['Всего'],
            size: small,
            min: 10,
            color: muted,
            optional: true,
          },
        ]
      : [];
    if (!plan.length) return <g>{labelsLayer}</g>;
    const family = box.current
      ? getComputedStyle(box.current).fontFamily
      : 'sans-serif';
    // Запас 6 px от края отверстия, чтобы текст не касался долей.
    const lines = fitCenter(plan, r - 6, family);
    const heights = lines.map((line) => line.size * 1.18);
    let y = hole.cy - heights.reduce((a, b) => a + b, 0) / 2;
    return (
      <g style={{ pointerEvents: 'none' }}>
      {labelsLayer}
      <text
        textAnchor="middle"
        style={{ fontVariantNumeric: 'tabular-nums' }}
      >
        {lines.map((line, i) => {
          y += heights[i];
          return (
            <tspan
              key={i}
              x={hole.cx}
              y={y - line.size * 0.22}
              style={{
                fontSize: line.size,
                fontWeight: line.weight,
                fill: line.color,
              }}
            >
              {line.text}
            </tspan>
          );
        })}
      </text>
      </g>
    );
  };

  // Подписи у дуг: название и процент цветом доли, мелкие доли без подписи.
  // Подписи у дуг рисуем сами по тем же углам, что считает Recharts:
  // подписи библиотеки прячутся на время анимации и мигают при наведении.
  const outsideLabelsLayer = (cx: number, cy: number, radius: number) => {
    const values = cells > 0 ? overlay.map((o) => o.value) : rows.map((r) => r.value);
    const padding = cells > 0 ? 0 : gap;
    const end = startAngle + (clockwise ? -sweep : sweep);
    const delta = Math.sign(end - startAngle) * Math.min(Math.abs(end - startAngle), 360);
    const sign = Math.sign(delta);
    const sum = values.reduce((a, b) => a + b, 0);
    const pads = (Math.abs(delta) >= 360 ? values.length : values.length - 1) * padding;
    const real = Math.abs(delta) - values.length * (cells > 0 ? 0 : minAngle) - pads;
    let from = startAngle;
    return values.map((value, index) => {
      const angle = (cells > 0 ? 0 : minAngle) + (value / sum) * real;
      const to = from + sign * angle;
      const mid = (from + to) / 2;
      from = to + sign * padding;
      const row = rows[index];
      const share = row.value / total;
      if (share < 0.05) return null;
      const r = radius + 10;
      const x = cx + r * Math.cos(-mid * RAD);
      const y = cy + r * Math.sin(-mid * RAD);
      const right = x >= cx;
      return (
        <text
          key={row.key}
          x={x}
          y={y}
          textAnchor={right ? 'start' : 'end'}
          style={{
            fontSize: 12,
            opacity: dimmed(index),
            transition: 'opacity 160ms ease-out',
          }}
        >
          <tspan x={x} dy="-0.2em" style={{ fill: ink }}>
            {row.name}
          </tspan>
          <tspan
            x={x}
            dy="1.25em"
            style={{
              fill: row.fill === trackPaint ? muted : row.color,
              fontWeight: 600,
            }}
          >
            {percent(row.share, digits)}
          </tspan>
        </text>
      );
    });
  };

  // Подписи у дуг спрятаны в узкой карточке: кольцо занимает их место.
  const grow = outsideLabels && compact ? Math.min(92 / outerRadius, 1.4) : 1;
  const geometry = {
    outerRadius: `${Math.round(outerRadius * grow)}%`,
    innerRadius: `${Math.round(hole * grow)}%`,
    cx: `${centerX}%`,
    cy: `${centerY}%`,
    startAngle,
    endAngle: startAngle + (clockwise ? -sweep : sweep),
  };
  const centerLabel = (center || readout || labelsOutside) && (
    <Label position="center" content={centerContent} />
  );

  const legendSide =
    labelsOutside
      ? undefined
      : outsideLabels
      ? 'bottom'
      : compact && (legendPosition === 'left' || legendPosition === 'right')
      ? 'bottom'
      : legendPosition;
  return (
    <div
      ref={box}
      style={{ width: '100%', minWidth: 0 }}
      onMouseLeave={() => {
        clearTimeout(leave.current);
        setActive(null);
      }}
    >
    <Frame
      legendPosition={legendSide}
      legendItems={rows.map((row) => ({
        label: row.name,
        color: row.fill,
        shape: 'square' as const,
      }))}
      title={title}
      height={height}
      chartTheme={chartTheme}
    >
      <Engine>
        {cells > 0 ? (
          <>
            <Pie
              data={tiles}
              nameKey="name"
              dataKey="value"
              {...geometry}
              cornerRadius={cornerRadius}
              paddingAngle={gap}
              stroke="none"
              tooltipType="none"
              legendType="none"
              rootTabIndex={-1}
              shape={shape((props) => (props.payload as { owner: number }).owner)}
              {...animation(motion)}
            />
            {/* Прозрачные доли поверх плиток: наведение без мигания в зазорах */}
            <Pie
              data={overlay}
              nameKey="name"
              dataKey="value"
              {...geometry}
              paddingAngle={0}
              stroke="none"
              tooltipType="none"
              legendType="none"
              isAnimationActive={false}
              label={false}
              labelLine={false}
              {...hover}
            >
              {centerLabel}
            </Pie>
          </>
        ) : (
          <Pie
            data={rows}
            nameKey="name"
            dataKey="value"
            {...geometry}
            cornerRadius={cornerRadius}
            minAngle={minAngle}
            strokeWidth={borderWidth}
            label={labelsOutside ? false : labels}
            labelLine={!labelsOutside && labels && labelLine}
            paddingAngle={gap}
            stroke="none"
            shape={shape((_, i) => i)}
            {...hover}
            {...animation(motion)}
          >
            {centerLabel}
          </Pie>
        )}
        <InteractiveTooltip
          options={tooltip}
          motionEnabled={motion?.enabled !== false}
          categoryKey="name"
        />
      </Engine>
    </Frame>
    </div>
  );
}

// ---------- Раскладки карточки: caps, focus, total, list ----------
// Четыре варианта, которые дизайнер выбрал 29.11 на странице эскизов.
// Кольцо рисует Recharts: Pie с зазором и скруглением, проценты у дуг и
// плашка через label, итог в центре через Label. Текст рядом с кольцом
// обычной вёрсткой. Размеры считаются от тела карточки: 218 на 186 в одну
// колонку рабочего стола, 478 на 186 в две.

const ui = {
  ink: 'var(--text-primary, #13181BF5)',
  secondary: 'var(--text-secondary, #485056B0)',
  tertiary: 'var(--text-tertiary, #707C847A)',
  accentText: 'var(--text-accent, #0B7ECB)',
  accent: 'var(--data-blue, #199AF0)',
  track: 'var(--surface-transparent-secondary, #ADB9C238)',
  tip: 'var(--surface-solid-default, #060A0C)',
  tipText: 'var(--inverse-text-primary, #F2F5F8F5)',
};
const NBSP = ' ';

const clamp = (v: number, a: number, b: number) => Math.max(a, Math.min(b, v));
// Толщина кольца не больше 42% радиуса, иначе отверстие пропадает.
const clampTh = (th: number, r: number) => clamp(th, 3, r * 0.42);

const cap = (small = false): CSSProperties => ({
  color: ui.secondary,
  fontSize: small ? 12 : 14,
  lineHeight: small ? '16px' : '18px',
});
const ellipsis: CSSProperties = {
  overflow: 'hidden',
  textOverflow: 'ellipsis',
  whiteSpace: 'nowrap',
  minWidth: 0,
};
function Num({ value, size }: { value: string; size: number }) {
  return (
    <div
      style={{
        fontSize: size,
        lineHeight: `${size + 4}px`,
        letterSpacing: '-0.02em',
        whiteSpace: 'nowrap',
        color: ui.ink,
      }}
    >
      {value}
    </div>
  );
}
// Крупное число и единица мелким серым рядом: «394 млн ₽».
function Big({ value, unit, size }: { value: string; unit: string; size: number }) {
  return (
    <div
      style={{
        fontSize: size,
        lineHeight: `${size + 6}px`,
        letterSpacing: '-0.02em',
        whiteSpace: 'nowrap',
        color: ui.ink,
      }}
    >
      {value}
      {unit && (
        <span
          style={{
            marginLeft: unit === '%' ? 0 : 5,
            fontSize: 14,
            lineHeight: 1,
            letterSpacing: 0,
            color: ui.secondary,
          }}
        >
          {unit}
        </span>
      )}
    </div>
  );
}
const Corner = ({ children }: { children?: ReactNode }) =>
  children ? (
    <div style={{ position: 'absolute', right: 0, bottom: 0 }}>{children}</div>
  ) : null;

// Подпись снаружи доли: одинаковый зазор от дуги, якорь по стороне кольца.
// Угол Recharts считает от 3 часов против часовой, здесь он переводится в
// угол от 12 часов по часовой.
function outLabel(cx: number, cy: number, r: number, midAngle: number) {
  const a = (90 - midAngle) * RAD;
  const s = Math.sin(a);
  const co = Math.cos(a);
  const anchor: 'start' | 'end' | 'middle' =
    s > 0.3 ? 'start' : s < -0.3 ? 'end' : 'middle';
  return { x: cx + r * s, y: cy - r * co - co * 3, anchor };
}

type Hover = {
  enter: (i: number) => void;
  leave: () => void;
  pick: (i: number) => void;
};
const hoverProps = (on: Hover, i: number) => ({
  onMouseEnter: () => on.enter(i),
  onMouseLeave: on.leave,
  onClick: () => on.pick(i),
});
const focusProps = (on: Hover, i: number) => ({
  onFocus: () => on.enter(i),
  onBlur: on.leave,
});

// Кольцо карточки. Доли не двигаются при наведении: меняется только цвет
// (дизайнер, 28.11). Поверх долей второй прозрачный Pie без зазоров, на нём
// наведение: курсор переходит с доли на долю, не проваливаясь в зазор.
// Анимация только при появлении: Recharts перезапускает её на каждой
// отрисовке и прячет подписи на время анимации, наведение мигало бы ими.
function Ring({
  size,
  r,
  th,
  values,
  keys,
  fills,
  spacing,
  cornerRadius,
  motion,
  center,
  label,
  family,
  on,
}: {
  size: number;
  r: number;
  th: number;
  values: number[];
  keys: string[];
  fills: string[];
  spacing: number;
  cornerRadius: number;
  motion: PieChartProps['motion'];
  center?: CenterLine[];
  label?: (props: PieLabelRenderProps) => ReactElement;
  family: string;
  on: Hover;
}) {
  const [entered, setEntered] = useState(false);
  const n = values.length;
  const inner = r - th;
  // Зазор задан в пикселях по средней линии кольца, Recharts ждёт градусы.
  const pad = n > 1 ? ((spacing / (r - th / 2)) * 180) / Math.PI : 0;
  const sum = values.reduce((a, b) => a + b, 0);
  const real = 360 - n * pad;
  const parts = values.map((value, i) => ({ key: keys[i], value, fill: fills[i] }));
  // Зоны наведения от середины зазора до середины следующего.
  const hits = useMemo(
    () => values.map((value, i) => ({ key: keys[i], value: (value / sum) * real + pad })),
    [keys, pad, real, sum, values]
  );
  const motionProps = animation(motion);
  const centerContent = ({ viewBox }: { viewBox?: unknown }): ReactElement | null => {
    const hole = viewBox as { cx?: number; cy?: number; innerRadius?: number };
    if (!center || !hole || hole.cx == null || hole.cy == null) return null;
    const lines = fitCenter(center, (hole.innerRadius ?? 0) - 4, family);
    const heights = lines.map((line) => line.size * 1.18);
    let y = hole.cy - heights.reduce((a, b) => a + b, 0) / 2;
    return (
      <text
        textAnchor="middle"
        style={{ pointerEvents: 'none', fontVariantNumeric: 'tabular-nums' }}
      >
        {lines.map((line, i) => {
          y += heights[i];
          return (
            <tspan
              key={i}
              x={hole.cx}
              y={y - line.size * 0.22}
              style={{
                fontSize: line.size,
                fontWeight: line.weight,
                fill: line.color,
                letterSpacing: line.size >= 24 ? '-0.02em' : undefined,
              }}
            >
              {line.text}
            </tspan>
          );
        })}
      </text>
    );
  };
  return (
    <div style={{ width: size, height: size, flex: 'none', position: 'relative', zIndex: 1 }}>
      <Engine
        width={size}
        height={size}
        margin={{ top: 0, right: 0, bottom: 0, left: 0 }}
        accessibilityLayer={false}
      >
        <Pie
          data={parts}
          dataKey="value"
          nameKey="key"
          cx={size / 2}
          cy={size / 2}
          innerRadius={inner}
          outerRadius={r}
          startAngle={90 - pad / 2}
          endAngle={90 - pad / 2 - 360}
          paddingAngle={pad}
          cornerRadius={Math.min(cornerRadius, th / 2)}
          stroke="none"
          label={label ?? false}
          labelLine={false}
          tooltipType="none"
          legendType="none"
          rootTabIndex={-1}
          {...motionProps}
          isAnimationActive={entered ? false : motionProps.isAnimationActive}
          onAnimationEnd={() => setEntered(true)}
        >
          {center && <Label position="center" content={centerContent} />}
        </Pie>
        <Pie
          data={hits}
          dataKey="value"
          nameKey="key"
          cx={size / 2}
          cy={size / 2}
          innerRadius={Math.max(1, inner - 3)}
          outerRadius={r + 3}
          startAngle={90}
          endAngle={-270}
          paddingAngle={0}
          fill="transparent"
          stroke="none"
          label={false}
          labelLine={false}
          tooltipType="none"
          legendType="none"
          rootTabIndex={-1}
          isAnimationActive={false}
          style={{ cursor: 'pointer' }}
          onMouseEnter={(_, i) => on.enter(i)}
          onMouseLeave={on.leave}
          onClick={(_, i) => on.pick(i)}
        />
      </Engine>
    </div>
  );
}

type CardLayoutProps = Required<
  Pick<
    PieChartProps,
    | 'data'
    | 'cornerRadius'
    | 'maxSlices'
    | 'digits'
    | 'otherLabel'
    | 'other'
    | 'unit'
    | 'tone'
    | 'thickness'
    | 'spacing'
    | 'shareOf'
  >
> &
  Pick<PieChartProps, 'title' | 'motion' | 'action' | 'period'> & {
    layout: Exclude<PieLayout, 'legend'>;
    height: number;
  };

function CardLayout(p: CardLayoutProps) {
  const box = useRef<HTMLDivElement>(null);
  const [width, setWidth] = useState(0);
  const [family, setFamily] = useState('sans-serif');
  useEffect(() => {
    const node = box.current;
    if (!node) return;
    setFamily(getComputedStyle(node).fontFamily);
    const observer = new ResizeObserver(([entry]) =>
      setWidth(entry.contentRect.width)
    );
    observer.observe(node);
    return () => observer.disconnect();
  }, []);
  // Наведение выбирает долю, щелчок закрепляет выбор, второй щелчок снимает.
  const [hovered, setHovered] = useState<string | null>(null);
  const [pinned, setPinned] = useState<string | null>(null);
  const leave = useRef<ReturnType<typeof setTimeout> | undefined>(undefined);
  useEffect(() => () => clearTimeout(leave.current), []);
  const { layout, height: H } = p;
  const W = width;
  // В одну колонку у «Сначала итог» и списка не больше пяти долей, иначе строки не помещаются.
  const { compact, centered, solo, max, ringSize, ringInset, gap } = resolvePieCardLayout(layout, W, H, p.maxSlices);
  const rows = useMemo(
    () => buildRows(p.data, max, p.otherLabel, p.other, p.tone, p.digits),
    [p.data, max, p.otherLabel, p.other, p.tone, p.digits]
  );
  const { values, keys } = useMemo(
    () => ({ values: rows.map((row) => row.value), keys: rows.map((row) => row.key) }),
    [rows]
  );
  const total = values.reduce((a, b) => a + b, 0);
  const pctText = (i: number) => percent(rows[i].share, p.digits);
  const hoveredIndex = findCategoryIndex(rows, hovered);
  const pinnedIndex = findCategoryIndex(rows, pinned);
  useEffect(() => {
    if (hoveredIndex === null && hovered !== null) setHovered(null);
    if (pinnedIndex === null && pinned !== null) setPinned(null);
  }, [hoveredIndex, hovered, pinnedIndex, pinned]);
  const fallback = rows.length > 0 && (layout === 'focus' || layout === 'total') ? 0 : null;
  const sel = hoveredIndex ?? pinnedIndex ?? fallback;
  const focusAt = sel ?? 0;
  const categoryLabel = (row: Row, i: number) =>
    `${row.name}, ${pctText(i)}, ${withUnitText(formatNumber(row.value), p.unit)}`;
  const fills = rows.map((row, i) =>
    p.tone === 'focus'
      ? i === focusAt
        ? ui.accent
        : ui.track
      : p.tone === 'soft' && sel !== null && i !== sel
      ? `color-mix(in oklch, ${row.fill} 34%, transparent)`
      : row.fill
  );
  const on: Hover = {
    enter: (i) => {
      clearTimeout(leave.current);
      setHovered(rows[i]?.key ?? null);
    },
    leave: () => {
      clearTimeout(leave.current);
      leave.current = setTimeout(() => setHovered(null), 90);
    },
    pick: (i) => {
      const key = rows[i]?.key;
      if (key !== undefined) setPinned((current) => (current === key ? null : key));
    },
  };
  const ring = (
    size: number,
    r: number,
    th: number,
    extra: Partial<Parameters<typeof Ring>[0]> = {}
  ) => (
    <Ring
      size={size}
      r={r}
      th={th}
      values={values}
      keys={keys}
      fills={fills}
      spacing={p.spacing}
      cornerRadius={p.cornerRadius}
      motion={p.motion}
      family={family}
      on={on}
      {...extra}
    />
  );
  const totalCenter = (size: number): CenterLine[] => [
    { options: ['Всего'], size: 12, min: 10, color: ui.secondary, optional: true },
    { options: [formatNumber(total)], size, min: 14, color: ui.ink },
    ...(p.unit
      ? [{ options: [p.unit], size: 12, min: 10, color: ui.secondary, optional: true }]
      : []),
  ];
  const dot = (i: number) => (
    <i
      style={{
        width: 8,
        height: 8,
        borderRadius: '50%',
        flex: 'none',
        background: fills[i],
      }}
    />
  );

  // Строки списка: метка, название, процент, сумма. Выбранная строка на
  // нейтральной плашке: доли цветные, акцентная плашка спорила бы с цветом доли.
  const listRows = (sums: boolean, rowH: number) =>
    rows.map((row, i) => {
      const active = i === sel;
      return (
        <button
          key={row.key}
          type="button"
          aria-label={categoryLabel(row, i)}
          aria-pressed={i === pinnedIndex}
          {...hoverProps(on, i)}
          {...focusProps(on, i)}
          style={{
            display: 'flex',
            alignItems: 'center',
            gap: 8,
            height: rowH,
            width: '100%',
            padding: '0 6px',
            border: 0,
            borderRadius: 8,
            background: active ? ui.track : 'transparent',
            font: 'inherit',
            textAlign: 'left',
            cursor: 'pointer',
          }}
        >
          <i
            style={{
              width: 10,
              height: 10,
              borderRadius: 4,
              flex: 'none',
              background: fills[i],
            }}
          />
          <span
            style={{
              ...ellipsis,
              flex: 1,
              fontSize: 12,
              color: ui.ink,
              fontWeight: active ? 600 : undefined,
            }}
          >
            {row.name}
          </span>
          <b style={{ fontSize: 12, fontWeight: 600, color: ui.ink }}>{pctText(i)}</b>
          {sums && (
            <span
              style={{
                fontSize: 12,
                color: ui.secondary,
                minWidth: 30,
                textAlign: 'right',
              }}
            >
              {formatNumber(row.value)}
            </span>
          )}
        </button>
      );
    });

  // Тихая строка остальных долей. Наведением не выбирается: иначе выбор
  // прыгал бы между соседними долями.
  const quiet = (room: number, lines: number) => {
    let lineW = 0;
    let line = 1;
    const items: number[] = [];
    for (let i = 0; i < rows.length; i++) {
      if (i === sel) continue;
      const w =
        textWidth(rows[i].name + ' ', 12, 400, family) +
        textWidth(pctText(i), 12, 600, family) +
        12;
      if (w > room) continue;
      if (lineW + w > room) {
        if (line >= lines) break;
        line += 1;
        lineW = 0;
      }
      lineW += w;
      items.push(i);
    }
    return (
      <div
        style={{
          display: 'flex',
          flexWrap: 'wrap',
          gap: '0 12px',
          fontSize: 12,
          lineHeight: '16px',
          color: ui.tertiary,
        }}
      >
        {items.map((i) => (
          <span key={rows[i].key} style={{ whiteSpace: 'nowrap' }}>
            {rows[i].name}{' '}
            <b style={{ fontWeight: 600, color: ui.secondary }}>{pctText(i)}</b>
          </span>
        ))}
      </div>
    );
  };

  const caps = () => {
    const size = ringSize;
    const r = size / 2 - ringInset;
    const th = clampTh(p.thickness, r);
    // Мелкие доли без процента у дуги, их видно в плашке и списке.
    const minPct = compact ? 4 : 3;
    const label = (lp: PieLabelRenderProps) => {
      // Recharts на один кадр оставляет геометрию предыдущего набора.
      const key = lp.payload?.key;
      const i = typeof key === 'string' ? findCategoryIndex(rows, key) : null;
      if (i === null) return <g />;
      const row = rows[i];
      const at = outLabel(Number(lp.cx), Number(lp.cy), r + 7, Number(lp.midAngle));
      const value = pctText(i);
      const labelWidth = textWidth(value, 12, 400, family);
      const left = at.anchor === 'end' ? labelWidth : at.anchor === 'middle' ? labelWidth / 2 : 0;
      const x = clamp(at.x, left - 8, (compact ? W : size + 12) - (labelWidth - left));
      const percentageLabel = (hidden: boolean) => (
        <text
          x={x}
          y={at.y}
          textAnchor={at.anchor}
          dominantBaseline="central"
          {...hoverProps(on, i)}
          style={{
            fontSize: 12,
            fill: hidden ? 'transparent' : ui.secondary,
            cursor: 'pointer',
            pointerEvents: 'all',
          }}
        >
          {value}
        </text>
      );
      if (i === sel) {
        // Тёмная плашка с названием и процентом на месте подписи.
        const fullName = row.name;
        const room = (compact ? W - 40 : size + 12) - textWidth(value, 12, 600, family) - 22;
        let name = fullName;
        if (textWidth(name, 12, 400, family) > room) {
          let length = name.length;
          while (length > 0 && textWidth(name.slice(0, length) + '…', 12, 400, family) > room) length--;
          name = name.slice(0, length).trimEnd() + '…';
        }
        const w = textWidth(name, 12, 400, family) + 6 + textWidth(value, 12, 600, family) + 16;
        const h = 24;
        const { x, y } = placeTip(at, w, h, Number(lp.cx), Number(lp.cy), r - th);
        return (
          <g>
            {row.share >= minPct && percentageLabel(true)}
            <g {...hoverProps(on, i)} style={{ cursor: 'pointer' }}>
              <rect x={x} y={y} width={w} height={h} rx={8} style={{ fill: ui.tip }} />
              <text x={x + 8} y={y + 16} style={{ fontSize: 12, fill: ui.tipText }}>
                {name}
                <tspan dx={6} style={{ fontWeight: 600 }}>
                  {value}
                </tspan>
              </text>
            </g>
          </g>
        );
      }
      if (row.share < minPct) return <g />;
      return percentageLabel(false);
    };
    // Плашка ищет место: у подписи доли, а если там она закрыла бы итог в
    // центре, то в свободной полосе над кольцом или под ним. Кольцо стоит в
    // левом верхнем углу тела карточки, плашка может выйти за его квадрат.
    const placeTip = (
      at: ReturnType<typeof outLabel>,
      w: number,
      h: number,
      cx: number,
      cy: number,
      hole: number
    ) => {
      const fromAnchor =
        at.anchor === 'start' ? at.x - 4 : at.anchor === 'end' ? at.x - w + 4 : at.x - w / 2;
      const covers = (x: number, y: number) =>
        Math.hypot(clamp(cx, x, x + w) - cx, clamp(cy, y, y + h) - cy) < hole + 2;
      // В одну колонку справа от кольца пусто, кроме кнопки перехода в
      // правом нижнем углу. В две колонки справа список, плашка его не закрывает.
      const right = (y: number) =>
        !compact ? size + 12 : y + h > H - 40 ? W - 40 : W;
      let y = clamp(at.y - h / 2, 0, H - h);
      let x = clamp(fromAnchor, 0, right(y) - w);
      if (covers(x, y)) {
        y = at.y < cy ? 0 : H - h;
        x = clamp(fromAnchor, 0, right(y) - w);
      }
      return { x, y };
    };
    const hole = 2 * (r - th);
    const el = ring(size, r, th, {
      center: totalCenter(hole >= 100 ? 32 : 24),
      label,
    });
    if (solo)
      return (
        <>
          {centered ? <div style={{ display: 'grid', justifyItems: 'center' }}>{el}</div> : el}
          {/* HTML-кнопки сохраняют фокус, когда Recharts перерисовывает SVG. */}
          {rows.map((row, i) => (
            <button
              key={row.key}
              type="button"
              className="pie-card-keyboard-control"
              aria-pressed={i === pinnedIndex}
              onClick={() => on.pick(i)}
              {...focusProps(on, i)}
            >
              {categoryLabel(row, i)}
            </button>
          ))}
          <Corner>{p.action}</Corner>
        </>
      );
    // Легенда по центру высоты кольца, но не ниже кнопки в углу.
    const listH = rows.length * 20;
    const top = Math.max(0, Math.min((H - listH) / 2, H - 36 - listH));
    return (
      <div style={{ display: 'flex', gap, height: '100%' }}>
        {el}
        <div style={{ flex: 1, minWidth: 0, paddingTop: top }}>
          {listRows(false, 20)}
        </div>
        <Corner>{p.action}</Corner>
      </div>
    );
  };

  const focus = () => {
    const row = rows[focusAt];
    if (compact) {
      // Кольцо слева, справа название доли и крупное число, остальные доли тихой строкой снизу.
      const size = ringSize;
      const r = size / 2 - ringInset;
      const th = clampTh(p.thickness, r);
      return (
        <div style={{ display: 'flex', flexDirection: 'column', height: '100%' }}>
          <div style={{ display: 'flex', gap }}>
            {ring(size, r, th, {
              center: [
                {
                  options: [pctText(focusAt)],
                  size: 2 * (r - th) >= 56 ? 20 : 16,
                  min: 12,
                  color: ui.accentText,
                  weight: 600,
                },
              ],
            })}
            <div
              style={{
                flex: 1,
                minWidth: 0,
                display: 'flex',
                flexDirection: 'column',
                justifyContent: 'center',
                gap: 2,
              }}
            >
              <div
                style={{
                  ...cap(),
                  overflow: 'hidden',
                  display: '-webkit-box',
                  WebkitLineClamp: 2,
                  WebkitBoxOrient: 'vertical',
                  overflowWrap: 'anywhere',
                }}
              >
                {row.name}
              </div>
              <Num value={formatNumber(row.value)} size={32} />
              <div style={cap(true)}>{p.unit}</div>
            </div>
          </div>
          <div style={{ flex: 1 }} />
          <div
            style={{
              display: 'flex',
              alignItems: 'flex-end',
              justifyContent: 'space-between',
              gap: 8,
            }}
          >
            <div style={{ minWidth: 0, flex: 1 }}>{quiet(W - 44, 2)}</div>
            {p.action}
          </div>
        </div>
      );
    }
    // В две колонки итог в кольце, справа выбранная доля крупно, колонка по центру высоты.
    const size = ringSize;
    const r = size / 2 - ringInset;
    const th = clampTh(p.thickness * 1.25, r);
    return (
      <div style={{ display: 'flex', gap, height: '100%' }}>
        {ring(size, r, th, { center: totalCenter(2 * (r - th) >= 100 ? 32 : 24) })}
        <div
          style={{
            flex: 1,
            minWidth: 0,
            display: 'flex',
            flexDirection: 'column',
            justifyContent: 'center',
            gap: 2,
            position: 'relative',
          }}
        >
          <div style={{ ...cap(), ...ellipsis }}>{row.name}</div>
          <Big value={formatNumber(row.value)} unit={p.unit} size={40} />
          <div style={cap()}>
            <span style={{ color: ui.accentText, fontWeight: 600 }}>{pctText(focusAt)}</span>{' '}
            {p.shareOf}
          </div>
          <div style={{ minWidth: 0, margin: '10px 40px 0 0' }}>
            {quiet(W - size - 24 - 48, 4)}
          </div>
          <Corner>{p.action}</Corner>
        </div>
      </div>
    );
  };

  // Сначала итог, потом разбивка: сколько всего, затем на что (дизайнер, 29.11).
  const totalFirst = () => {
    const head = (size: number) => (
      <div
        style={{
          display: 'flex',
          alignItems: 'flex-start',
          justifyContent: 'space-between',
          gap: 8,
        }}
      >
        <div style={{ minWidth: 0 }}>
          <div style={cap(true)}>
            {compact || !p.period ? 'Всего' : `Всего за${NBSP}${p.period}`}
          </div>
          <Big value={formatNumber(total)} unit={p.unit} size={size} />
        </div>
        {p.action}
      </div>
    );
    // Выбранная доля основным цветом текста. Полужирным только в широкой
    // карточке одной колонкой: в 250 и в двух колонках длинное название не помещается.
    const nameEl = (i: number) => (
      <span
        style={{
          ...ellipsis,
          fontSize: 12,
          color: i === sel ? ui.ink : ui.secondary,
          fontWeight: i === sel && !compact && rows.length <= 5 ? 600 : undefined,
        }}
      >
        {rows[i].name}
      </span>
    );
    const selCenter = (size: number): CenterLine => ({
      options: [pctText(focusAt)],
      size,
      min: 10,
      color: ui.accentText,
      weight: 600,
    });
    if (compact) {
      // Сумма первой, название сразу за ней.
      const size = ringSize;
      const r = size / 2 - ringInset;
      const th = clampTh(p.thickness * 0.8, r);
      const sumW =
        Math.max(...rows.map((q) => textWidth(formatNumber(q.value), 14, 600, family))) + 2;
      const rowH = Math.min(19, Math.floor((H - 54 - 10) / rows.length));
      return (
        <>
          {head(32)}
          <div style={{ display: 'flex', gap, alignItems: 'center', marginTop: 10 }}>
            {ring(size, r, th, { center: [selCenter(2 * (r - th) >= 52 ? 18 : 14)] })}
            <div style={{ flex: 1, minWidth: 0 }}>
              {rows.map((q, i) => (
                <div
                  key={q.key}
                  {...hoverProps(on, i)}
                  style={{
                    display: 'flex',
                    alignItems: 'center',
                    gap: 6,
                    height: rowH,
                    minWidth: 0,
                    cursor: 'pointer',
                  }}
                >
                  {dot(i)}
                  <b
                    style={{
                      fontSize: 14,
                      fontWeight: 600,
                      flex: 'none',
                      width: sumW,
                      textAlign: 'right',
                      color: ui.ink,
                    }}
                  >
                    {formatNumber(q.value)}
                  </b>
                  {nameEl(i)}
                </div>
              ))}
            </div>
          </div>
        </>
      );
    }
    const size = ringSize;
    const r = size / 2 - ringInset;
    const th = clampTh(p.thickness * 1.25, r);
    const hole = 2 * (r - th);
    // До пяти долей одной колонкой с процентом и суммой, больше пяти двумя колонками с суммой.
    const two = rows.length > 5;
    // Ширина сумм по самой длинной: в две колонки иначе обрезаются названия.
    const sumW =
      Math.max(...rows.map((q) => textWidth(formatNumber(q.value), 14, 600, family))) + 2;
    const row = (q: Row, i: number) => (
      <div
        key={q.key}
        {...hoverProps(on, i)}
        style={{
          display: 'flex',
          alignItems: 'center',
          gap: two ? 4 : 6,
          height: 20,
          minWidth: 0,
          cursor: 'pointer',
        }}
      >
        {dot(i)}
        <span style={{ flex: 1, minWidth: 0, display: 'flex' }}>{nameEl(i)}</span>
        {!two && (
          <span
            style={{
              fontSize: 12,
              color: ui.secondary,
              width: 34,
              textAlign: 'right',
              flex: 'none',
            }}
          >
            {pctText(i)}
          </span>
        )}
        <b
          style={{
            fontSize: 14,
            fontWeight: 600,
            width: Math.max(sumW, two ? 0 : 30),
            textAlign: 'right',
            flex: 'none',
            color: ui.ink,
          }}
        >
          {formatNumber(q.value)}
        </b>
      </div>
    );
    return (
      <div style={{ display: 'flex', gap, height: '100%' }}>
        {ring(size, r, th, {
          center: [
            selCenter(hole >= 110 ? 32 : 24),
            {
              options: [rows[focusAt].name],
              size: 12,
              min: 10,
              color: ui.secondary,
              ellipsis: true,
              optional: true,
            },
          ],
        })}
        <div
          style={{
            flex: 1,
            minWidth: 0,
            display: 'flex',
            flexDirection: 'column',
            justifyContent: 'center',
          }}
        >
          {head(40)}
          <div style={{ marginTop: 10 }}>
            {two ? (
              <div
                style={{
                  display: 'grid',
                  gridTemplateColumns: '1fr 1fr',
                  gridAutoFlow: 'column',
                  gridTemplateRows: `repeat(${Math.ceil(rows.length / 2)}, 20px)`,
                  gap: '0 12px',
                }}
              >
                {rows.map(row)}
              </div>
            ) : (
              rows.map(row)
            )}
          </div>
        </div>
      </div>
    );
  };

  // Кольцо даёт форму целого, список даёт точные числа.
  const list = () => {
    if (compact) {
      // Процент первым, название сразу за ним: строки не тянутся к правому краю.
      const size = ringSize;
      const r = size / 2 - ringInset;
      const th = clampTh(p.thickness * 0.75, r);
      const pctW =
        Math.max(...rows.map((_, i) => textWidth(pctText(i), 14, 600, family))) + 2;
      return (
        <>
          <div style={{ display: 'flex', gap, alignItems: 'center' }}>
            {ring(size, r, th, { spacing: Math.min(p.spacing, 3) })}
            <div style={{ minWidth: 0 }}>
              <div style={cap(true)}>Всего</div>
              <Num value={formatNumber(total)} size={32} />
              <div style={cap(true)}>{p.unit}</div>
            </div>
          </div>
          <div style={{ marginTop: 6, paddingLeft: 6 }}>
            {rows.map((q, i) => {
              const active = i === sel;
              return (
                <button
                  key={q.key}
                  type="button"
                  aria-label={categoryLabel(q, i)}
                  aria-pressed={i === pinnedIndex}
                  {...hoverProps(on, i)}
                  {...focusProps(on, i)}
                  style={{
                    display: 'flex',
                    alignItems: 'center',
                    gap: 6,
                    height: 20,
                    width: 'max-content',
                    maxWidth: '100%',
                    padding: '0 8px 0 6px',
                    marginLeft: -6,
                    border: 0,
                    borderRadius: 8,
                    background: active ? ui.track : 'transparent',
                    font: 'inherit',
                    cursor: 'pointer',
                  }}
                >
                  {dot(i)}
                  <b
                    style={{
                      fontSize: 14,
                      fontWeight: 600,
                      width: pctW,
                      textAlign: 'right',
                      flex: 'none',
                      color: ui.ink,
                    }}
                  >
                    {pctText(i)}
                  </b>
                  <span
                    style={{
                      ...ellipsis,
                      fontSize: 12,
                      color: active ? ui.ink : ui.secondary,
                    }}
                  >
                    {q.name}
                  </span>
                </button>
              );
            })}
          </div>
          <Corner>{p.action}</Corner>
        </>
      );
    }
    const size = ringSize;
    const r = size / 2 - ringInset;
    const th = clampTh(p.thickness * 1.25, r);
    const center: CenterLine[] =
      sel === null
        ? totalCenter(32)
        : [
            {
              options: [rows[sel].name],
              size: 12,
              min: 10,
              color: ui.secondary,
              ellipsis: true,
            },
            { options: [formatNumber(rows[sel].value)], size: 32, min: 14, color: ui.ink },
            {
              options: [pctText(sel)],
              size: 12,
              min: 10,
              color: ui.accentText,
              weight: 600,
              optional: true,
            },
          ];
    // Список по центру высоты, длинный поднимается, чтобы не налезать на кнопку.
    const lh = rows.length * 22;
    const pb = Math.max(0, Math.min(size - lh, lh + 72 - size));
    return (
      <div style={{ display: 'flex', gap, height: '100%' }}>
        {ring(size, r, th, { center })}
        <div
          style={{
            flex: 1,
            minWidth: 0,
            display: 'flex',
            flexDirection: 'column',
            justifyContent: 'center',
            position: 'relative',
            paddingBottom: pb,
          }}
        >
          {listRows(true, 22)}
          <Corner>{p.action}</Corner>
        </div>
      </div>
    );
  };

  const content = !rows.length ? (
    <div role="status" style={{ display: 'grid', placeItems: 'center', height: '100%' }}>
      Нет данных для отображения
    </div>
  ) : layout === 'caps' || layout === 'solo' ? (
    caps()
  ) : layout === 'focus' ? (
    focus()
  ) : layout === 'total' ? (
    totalFirst()
  ) : (
    list()
  );
  return (
    <div
      ref={box}
      role="group"
      aria-label={p.title}
      className="pie-card-layout"
      onMouseLeave={() => {
        clearTimeout(leave.current);
        setHovered(null);
      }}
      style={{
        position: 'relative',
        width: '100%',
        minWidth: 0,
        height: H,
        color: ui.ink,
        fontVariantNumeric: 'tabular-nums',
      }}
    >
      {/* Проценты у дуг выходят за квадрат кольца в свободное место карточки */}
      <style>{`
        .pie-card-layout .recharts-surface { overflow: visible }
        .pie-card-keyboard-control {
          position: absolute;
          z-index: 2;
          bottom: 0;
          left: 0;
          max-width: calc(100% - 40px);
          padding: 3px 6px;
          overflow: hidden;
          border: 0;
          border-radius: 6px;
          background: var(--surface-solid-card, #fff);
          color: inherit;
          font: inherit;
          font-size: 12px;
          text-overflow: ellipsis;
          white-space: nowrap
        }
        .pie-card-keyboard-control:not(:focus) {
          width: 1px;
          height: 1px;
          padding: 0;
          clip-path: inset(50%)
        }
      `}</style>
      {W > 0 && content}
    </div>
  );
}
