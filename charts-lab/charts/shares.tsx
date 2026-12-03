import {
  createContext,
  useCallback,
  useContext,
  useLayoutEffect,
  useMemo,
  useRef,
  useState,
  type CSSProperties,
  type KeyboardEvent,
  type MouseEvent,
} from 'react';
import {
  Bar,
  BarChart,
  LabelList,
  Rectangle,
  RechartsThemeProvider,
  Tooltip,
  Treemap,
  XAxis,
  YAxis,
  type BarShapeProps,
  type RechartsTheme,
  type TooltipContentProps,
} from 'recharts';
import { formatShare, groupCategories, normalizeCategories, roundShares, type CategoryInput } from './core/composition.js';
import { formatNumber } from './format.js';
import { animation, type Motion } from './shared.js';
import { ChartTooltip } from './tooltip.js';

// Полоса долей: 100% с накоплением в одну горизонтальную полосу. Надстройка над
// BarChart Recharts: layout="vertical", stackOffset="expand", одна строка данных,
// каждая часть своим Bar в общей стопке. Зазоры между частями тоже Bar, прозрачные,
// поэтому зазор ровно в пикселях и пропорции частей не съедает. Скругление и
// приглушение при наведении через shape (Rectangle Recharts).

export interface ShareInput extends CategoryInput {
  color?: string;
}
export interface SharePart {
  /** Ключ для keep и обработчиков выбора. */
  key: string;
  /** id исходной категории, если он задан. */
  id?: string;
  name: string;
  value: number;
  color: string;
  /** Процент от целого, округлён так, что в сумме ровно 100 */
  share: number;
  /** Что вошло в «Прочее» */
  members?: string[];
}
export type ShareOrder = 'desc' | 'given';
export type ShareRounding = 'parts' | 'ends';

// Цвета категорий по порядку, как у кольца (ветка chart-donut). Токены SDDS FinAI 0.2.1,
// число после запятой только запасное, если тема SDDS не подключена
export const shareColors = [
  'var(--data-blue, #199AF0)',
  'var(--data-orchid, #C46BFF)',
  'var(--data-arctic, #00AC7B)',
  'var(--data-yellow, #F3A912)',
  'var(--data-electric-blue, #528EFF)',
  'var(--data-fuchsia, #F155D7)',
  'var(--data-orange, #FF7024)',
];
// «Прочее» серым, как у кольца: серый данных, смешанный с прозрачным
export const otherColor = 'color-mix(in oklch, var(--data-gray, #8A959D) 70%, transparent)';

const sum = (values: number[]) => values.reduce((a, b) => a + b, 0);

export { roundShares };

export interface ShareOptions {
  /** Частей вместе с «Прочим». Если категорий больше, крупнейшие maxParts - 1 и «Прочее» */
  maxParts?: number;
  /** По убыванию или как в данных (статусы и другие категории со своим порядком) */
  order?: ShareOrder;
  otherLabel?: string;
  /** Знаков после запятой у процентов: 0 «45%» по умолчанию, 1 «45,4%» по выбору команды */
  digits?: 0 | 1;
  /** Ключи из keepShares в порядке показа. Для обычных категорий без id это имена. */
  keep?: string[];
}

function shareGrouping({ maxParts = 5, order, otherLabel }: ShareOptions) {
  return { maxParts: Math.max(2, maxParts), order, otherLabel };
}

/** Ключи сохраняемых категорий. Для нескольких полос передайте объединённые данные. */
export function keepShares(data: ShareInput[], o: ShareOptions = {}) {
  const { kept } = groupCategories(normalizeCategories(data), shareGrouping(o));
  return kept.map((part) => part.key);
}

/** Части полосы. Цвет категории берём по её месту в исходных данных. */
export function prepareShares(data: ShareInput[], o: ShareOptions = {}): SharePart[] {
  const colored = data.map((d, i) => ({ ...d, color: d.color ?? shareColors[i % shareColors.length] }));
  const { kept, other } = groupCategories(normalizeCategories(colored), { ...shareGrouping(o), keep: o.keep });
  const parts: Omit<SharePart, 'share'>[] = kept.map(({ id, key, name, value, color }) => ({
    key,
    ...(id !== undefined ? { id } : {}),
    name,
    value,
    color,
  }));
  if (other) parts.push({ ...other, color: otherColor });

  const shares = roundShares(parts.map((part) => part.value), o.digits);
  return parts.map((part, i) => ({ ...part, share: shares[i] }));
}

export { formatShare };

/**
 * Ширина частей в пикселях: зазоры вычтены, мелкая часть не уже minWidth,
 * её прибавка снята с остальных пропорционально.
 */
export function layoutShares(values: number[], width: number, gap: number, minWidth: number) {
  const n = values.length;
  const free = Math.max(0, width - gap * (n - 1));
  const min = Math.min(minWidth, n ? free / n : 0);
  const fixed = new Set<number>();
  for (let pass = 0; pass <= n; pass++) {
    const restValue = sum(values.filter((_, i) => !fixed.has(i)));
    const restWidth = free - fixed.size * min;
    let grew = false;
    values.forEach((v, i) => {
      if (!fixed.has(i) && restValue > 0 && (v / restValue) * restWidth < min) {
        fixed.add(i);
        grew = true;
      }
    });
    if (!grew) break;
  }
  const restValue = sum(values.filter((_, i) => !fixed.has(i)));
  const restWidth = free - fixed.size * min;
  return values.map((v, i) => (fixed.has(i) ? min : restValue > 0 ? (v / restValue) * restWidth : 0));
}

function useWidth() {
  const ref = useRef<HTMLDivElement>(null);
  const [width, setWidth] = useState(0);
  useLayoutEffect(() => {
    const el = ref.current;
    if (!el) return;
    setWidth(Math.floor(el.getBoundingClientRect().width));
    const observer = new ResizeObserver(([entry]) => setWidth(Math.floor(entry.contentRect.width)));
    observer.observe(el);
    return () => observer.disconnect();
  }, []);
  return [ref, width] as const;
}

// Наведение и скругление идут через контекст, а не через настройки Bar: иначе
// Recharts заново проигрывал бы анимацию при каждом наведении и движении ползунка
interface PartLook {
  active: string | null | undefined;
  keys: string[];
  radius: number;
  rounding: ShareRounding;
  enter: (key: string) => void;
  pick?: (key: string) => void;
  /** Поле наведения выше и ниже видимой полосы, px */
  hit: number;
  /** Бледнить остальные части при наведении */
  dim: boolean;
}
const PartContext = createContext<PartLook>({
  active: null,
  keys: [],
  radius: 0,
  rounding: 'parts',
  enter: () => {},
  hit: 0,
  dim: true,
});

function PartRect({ partKey, x, y, width, height, fill }: BarShapeProps & { partKey: string }) {
  const look = useContext(PartContext);
  const part = look.keys.indexOf(partKey);
  const h = height - look.hit * 2;
  if (part === -1 || !(width > 0) || !(h > 0)) return null;
  const r = Math.max(0, Math.min(look.radius, width / 2, h / 2));
  const first = part === 0;
  const last = part === look.keys.length - 1;
  const radius: [number, number, number, number] =
    look.rounding === 'ends'
      ? [first ? r : 0, last ? r : 0, last ? r : 0, first ? r : 0]
      : [r, r, r, r];
  const dimmed = look.dim && look.active != null && look.active !== partKey;
  return (
    <g onMouseEnter={() => look.enter(partKey)} onClick={look.pick && (() => look.pick?.(partKey))}>
      {look.hit > 0 && <rect x={x} y={y} width={width} height={height} fill="transparent" />}
      <Rectangle
        x={x}
        y={y + look.hit}
        width={width}
        height={h}
        radius={radius}
        style={{ fill, opacity: dimmed ? 0.28 : 1, transition: 'opacity 160ms ease-out, fill 160ms ease-out' }}
      />
    </g>
  );
}
const NoShape = () => <g />;
const zeroMargin = { top: 0, right: 0, bottom: 0, left: 0 };
const fullDomain = [0, 1];
const partDataKey = (key: string) => 'part:' + key;
const gapDataKey = (key: string) => 'gap:' + key;

export interface SharesBarProps {
  parts: SharePart[];
  /** Для чтения с экрана */
  title: string;
  /** Толщина полосы, px */
  height?: number;
  /** Зазор между частями, px */
  gap?: number;
  /** Скругление, px. Больше половины толщины не бывает: дальше капсула */
  radius?: number;
  /** Скругление у каждой части или только у концов полосы */
  rounding?: ShareRounding;
  /** Самая узкая часть, px */
  minWidth?: number;
  /** Подложка вокруг полосы, как в телефонном примере */
  track?: boolean;
  /** Поле наведения выше и ниже полосы, px: тонкую полосу легче поймать курсором */
  hit?: number;
  /** Бледнить остальные части при наведении. Выключить, если цвет выбранной части задаёт страница */
  dim?: boolean;
  activeKey?: string | null;
  /** Ключ SharePart или null, когда выбор снят. Исходный id доступен в части. */
  onActiveChange?: (key: string | null) => void;
  /** Щелчок по сегменту, включая поле hit. */
  onPartClick?: (key: string) => void;
  /** Подсказка Recharts у курсора: сумма и доля */
  tooltip?: false | { unit?: string; digits?: 0 | 1 };
  motion?: Motion;
  chartTheme?: RechartsTheme;
}

export function SharesBar({
  parts,
  title,
  height = 16,
  gap = 2,
  radius = 4,
  rounding = 'parts',
  minWidth = 4,
  track = false,
  hit = 0,
  dim = true,
  activeKey,
  onActiveChange,
  onPartClick,
  tooltip = false,
  motion,
  chartTheme,
}: SharesBarProps) {
  const full = height + hit * 2;
  const [ref, width] = useWidth();
  const n = parts.length;
  const values = parts.map((p) => p.value);
  const widths = useMemo(
    () => layoutShares(values, width, gap, minWidth),
    // eslint-disable-next-line react-hooks/exhaustive-deps
    [values.join(), width, gap, minWidth]
  );
  // Одна строка. Ширины в пикселях, expand приводит их к 100%. Цвета не меняют данные стопки.
  const keySignature = JSON.stringify(parts.map((p) => p.key));
  const data = useMemo(() => {
    const keys: string[] = JSON.parse(keySignature);
    const row: Record<string, string | number> = { row: title };
    widths.forEach((w, i) => {
      const key = keys[i];
      row[partDataKey(key)] = w;
      if (i < n - 1) row[gapDataKey(key)] = gap;
    });
    return [row];
  }, [widths, gap, n, title, keySignature]);
  const shapes = useMemo(() => {
    const keys: string[] = JSON.parse(keySignature);
    return keys.map((partKey) => (props: BarShapeProps) => <PartRect {...props} partKey={partKey} />);
  }, [keySignature]);
  const onActiveRef = useRef(onActiveChange);
  onActiveRef.current = onActiveChange;
  const enter = useCallback((key: string) => onActiveRef.current?.(key), []);
  const look = useMemo<PartLook>(
    () => {
      const keys = parts.map((p) => p.key);
      const active = activeKey != null && keys.includes(activeKey) ? activeKey : null;
      return { active, keys, radius, rounding, enter, pick: onPartClick, hit, dim };
    },
    [activeKey, parts, radius, rounding, enter, onPartClick, hit, dim]
  );
  const partsRef = useRef(parts);
  partsRef.current = parts;
  const tipRef = useRef(tooltip);
  tipRef.current = tooltip;
  const content = useCallback((props: TooltipContentProps) => {
    const item = props.payload?.[0];
    const part = item && partsRef.current.find((p) => partDataKey(p.key) === item.dataKey);
    const tip = tipRef.current;
    if (!props.active || !item || !part || !tip) return null;
    const label = part.members ? `${part.name}: ${part.members.join(', ')}` : part.name;
    return (
      <ChartTooltip
        {...props}
        label={label}
        payload={[
          { ...item, name: 'Сумма', value: part.value, unit: tip.unit, color: part.color },
          {
            ...item,
            dataKey: 'share',
            name: 'Доля',
            value: part.share,
            unit: '%',
            color: part.color,
          },
        ]}
      />
    );
  }, []);
  const motionProps = animation(motion);
  const pad = track ? Math.max(2, Math.floor(height / 8)) : 0;
  const frame: CSSProperties = track
    ? {
        padding: pad,
        borderRadius: Math.min(radius, height / 2) + pad,
        background: 'var(--surface-transparent-secondary, #ADB9C238)',
      }
    : {};
  const chart = (
    <div style={frame} onMouseLeave={() => onActiveChange?.(null)}>
      <div ref={ref} style={{ width: '100%', height: full }}>
        {width > 0 && n > 0 && (
          <PartContext.Provider value={look}>
            <BarChart
              width={width}
              height={full}
              data={data}
              layout="vertical"
              stackOffset="expand"
              margin={zeroMargin}
              barCategoryGap={0}
              accessibilityLayer
              title={title}
              style={{ overflow: 'visible' }}
            >
              <XAxis type="number" hide domain={fullDomain} />
              <YAxis type="category" dataKey="row" hide />
              {tooltip && (
                <Tooltip
                  shared={false}
                  cursor={false}
                  isAnimationActive={false}
                  content={content}
                  allowEscapeViewBox={{ x: true, y: true }}
                  wrapperStyle={{ zIndex: 10 }}
                />
              )}
              {parts.flatMap((p, i) => {
                const bars = [
                  <Bar
                    key={partDataKey(p.key)}
                    dataKey={partDataKey(p.key)}
                    name={p.name}
                    stackId="s"
                    fill={p.color}
                    shape={shapes[i]}
                    legendType="none"
                    {...motionProps}
                  />,
                ];
                if (i < n - 1 && gap > 0)
                  bars.push(
                    <Bar
                      key={gapDataKey(p.key)}
                      dataKey={gapDataKey(p.key)}
                      stackId="s"
                      fill="transparent"
                      shape={NoShape}
                      tooltipType="none"
                      legendType="none"
                      {...motionProps}
                    />
                  );
                return bars;
              })}
            </BarChart>
          </PartContext.Provider>
        )}
      </div>
    </div>
  );
  return chartTheme ? <RechartsThemeProvider value={chartTheme}>{chart}</RechartsThemeProvider> : chart;
}

/** Сумма части с единицей: «179 млн ₽», без единицы просто «143» */
export function formatPartValue(value: number, unit?: string) {
  return unit ? formatNumber(value) + ' ' + unit : formatNumber(value);
}

// ---------- Другие виды долей: список с полосами, полоса из столбиков, мозаика ----------
// Выбор дизайнера 29.11 по эскизам «Доли полосой» (Графики/Варианты 28.11). Всё на Recharts:
// список и столбики через BarChart, мозаика через Treemap. Цвет частей задаёт страница
// в part.color, обёртка только рисует и сообщает, на какую часть навели

/** Ширина текста с запасом, кириллица 12 px: чтобы обрезать подпись, не меряя её в DOM */
export function textWidth(text: string, size = 12) {
  let w = 0;
  for (const ch of text)
    w += ch === ' ' || ch === ' ' ? 0.3 : /[0-9]/.test(ch) ? 0.6 : ch === '%' ? 0.85 : /[А-ЯЁA-Z]/.test(ch) ? 0.72 : 0.6;
  return w * size;
}
/** Подпись не шире max: лишнее многоточием */
export function clipText(text: string, max: number, size = 12) {
  if (textWidth(text, size) <= max) return text;
  let out = text;
  while (out.length > 1 && textWidth(out + '…', size) > max) out = out.slice(0, -1);
  return out.trimEnd() + '…';
}

const ink = 'var(--text-primary, var(--ink, #13181bf5))';
const secondary = 'var(--text-secondary, var(--secondary, #485056b0))';
const accentText = 'var(--text-accent, var(--accent, #0b7ecb))';
const accentPlate = 'color-mix(in oklch, var(--data-blue, #199AF0) 12%, transparent)';

interface ShareRow {
  key: string;
  name: string;
  share: number;
  value: number;
  color: string;
  [field: string]: string | number;
}
const rowsOf = (parts: SharePart[]): ShareRow[] =>
  parts.map((p) => ({ key: p.key, name: p.name, share: p.share, value: p.value, color: p.color }));

/** Наведение по всей строке или столбцу, а не только по самой полосе: индекс берём у подсказки Recharts */
function useRowHover(parts: SharePart[], onActiveChange?: (key: string | null) => void) {
  const onRef = useRef(onActiveChange);
  onRef.current = onActiveChange;
  const partsRef = useRef(parts);
  partsRef.current = parts;
  return {
    onMouseMove: (state: { activeTooltipIndex?: number | string | null }) => {
      const i = state?.activeTooltipIndex;
      const part = i == null || i === '' ? undefined : partsRef.current[Number(i)];
      if (part) onRef.current?.(part.key);
    },
    onMouseLeave: () => onRef.current?.(null),
  };
}
const NoTip = () => null;

interface LabelSlot {
  x?: number | string;
  y?: number | string;
  width?: number | string;
  height?: number | string;
  value?: unknown;
}
const num = (v: number | string | undefined) => Number(v ?? 0);

export interface SharesListProps {
  /** Цвет строки с учётом наведения. Смена цвета сохраняет геометрию полос и подписи. */
  colorOf?: (part: SharePart, index: number) => string;
  parts: SharePart[];
  title: string;
  /** Высота строки, px */
  rowHeight?: number;
  /** Толщина полосы в строке, px */
  barHeight?: number;
  /** Скругление полосы, px. Больше половины толщины не бывает */
  radius?: number;
  /** Колонка названий, px */
  nameWidth?: number;
  /** Колонка сумм справа от процента (для широкой карточки) */
  showValues?: boolean;
  digits?: 0 | 1;
  activeKey?: string | null;
  /** Закреплённая строка для состояния кнопки. */
  pinnedKey?: string | null;
  /** Ключ SharePart или null, когда выбор снят. Исходный id доступен в части. */
  onActiveChange?: (key: string | null) => void;
  /** Щелчок по любой точке строки. Название строки также доступно с клавиатуры. */
  onPartClick?: (key: string) => void;
  motion?: Motion;
  chartTheme?: RechartsTheme;
}

interface ListLook {
  byKey: Map<string, { part: SharePart; index: number }>;
  width: number;
  nameWidth: number;
  valueWidth: number;
  barHeight: number;
  radius: number;
  digits: 0 | 1;
  activeKey: SharesListProps['activeKey'];
  pinnedKey: SharesListProps['pinnedKey'];
  colorOf: SharesListProps['colorOf'];
  onActiveChange: SharesListProps['onActiveChange'];
  onPartClick: SharesListProps['onPartClick'];
}
const ListContext = createContext<ListLook | null>(null);

function ListRect({ payload, x, y, width, height }: BarShapeProps) {
  const look = useContext(ListContext);
  const key = (payload as ShareRow | undefined)?.key;
  // Recharts может дорисовывать прежний набор строк после изменения состава.
  const item = key === undefined ? undefined : look?.byKey.get(key);
  if (!look || !item) return null;
  const { part, index } = item;
  const w = Math.max(width ?? 0, look.barHeight);
  const radius = Math.min(look.radius, look.barHeight / 2, w / 2);
  return (
    <Rectangle
      x={x}
      y={y}
      width={w}
      height={height}
      radius={radius}
      style={{ fill: look.colorOf?.(part, index) ?? part.color }}
      onClick={look.onPartClick && ((event) => {
        event.stopPropagation();
        look.onPartClick?.(part.key);
      })}
    />
  );
}

// Стабильный тип компонента сохраняет узел подписи между нажатием и отпусканием мыши.
function ListLabels(slot: LabelSlot) {
  const look = useContext(ListContext);
  const part = typeof slot.value === 'string' ? look?.byKey.get(slot.value)?.part : undefined;
  if (!look || !part) return null;
  const { nameWidth, valueWidth, width, digits, activeKey, pinnedKey, onActiveChange, onPartClick } = look;
  const on = part.key === activeKey;
  const y = num(slot.y) + num(slot.height) / 2;
  const share = formatShare(part.share, digits, part.value > 0);
  const interaction = onPartClick && {
    role: 'button',
    tabIndex: 0,
    'aria-label': `${part.name}, ${share}`,
    'aria-pressed': pinnedKey === part.key,
    onFocus: () => onActiveChange?.(part.key),
    onBlur: () => onActiveChange?.(null),
    onClick: (event: MouseEvent<SVGTextElement>) => {
      event.stopPropagation();
      onPartClick(part.key);
    },
    onKeyDown: (event: KeyboardEvent<SVGTextElement>) => {
      if (event.key === 'Enter' || event.key === ' ') {
        event.preventDefault();
        onPartClick(part.key);
      }
    },
  };
  return (
    <g>
      <text {...interaction} x={0} y={y} dy="0.35em" fontSize={12} style={{ fill: on ? ink : secondary, fontWeight: on ? 600 : 400 }}>
        {clipText(part.name, nameWidth - 4)}
      </text>
      <text x={width - valueWidth} y={y} dy="0.35em" textAnchor="end" fontSize={12} style={{ fill: on ? accentText : ink, fontWeight: 600 }}>
        {share}
      </text>
      {valueWidth > 0 && (
        <text x={width} y={y} dy="0.35em" textAnchor="end" fontSize={12} style={{ fill: secondary }}>
          {formatNumber(part.value)}
        </text>
      )}
    </g>
  );
}

/**
 * Список с полосами: строка на часть, полосы от общего начала, самая длинная во всю ширину.
 * Длины сравниваются точнее, чем куски одной полосы. Название слева, процент справа ровной колонкой
 */
export function SharesList({
  parts,
  colorOf,
  title,
  rowHeight = 24,
  barHeight = 8,
  radius = 4,
  nameWidth = 92,
  showValues = false,
  digits = 0,
  activeKey,
  pinnedKey,
  onActiveChange,
  onPartClick,
  motion,
  chartTheme,
}: SharesListProps) {
  const [ref, width] = useWidth();
  const data = useMemo(() => rowsOf(parts), [parts]);
  const byKey = useMemo(() => new Map(parts.map((part, index) => [part.key, { part, index }])), [parts]);
  const pctW = digits ? 44 : 36;
  const valueWidth = showValues ? 34 : 0;
  const height = rowHeight * parts.length;
  const max = Math.max(1, ...parts.map((p) => p.share));
  const partAt = (event: MouseEvent<HTMLDivElement>) => {
    const bounds = event.currentTarget.getBoundingClientRect();
    // Учитываем масштаб карточки: измеряем видимую высоту всего списка.
    const index = Math.floor((event.clientY - bounds.top) * parts.length / bounds.height);
    return parts[index]?.key;
  };
  const look = { byKey, width, nameWidth, valueWidth, barHeight, radius, digits, activeKey, pinnedKey, colorOf, onActiveChange, onPartClick };
  const chart = (
    <div
      ref={ref}
      style={{ width: '100%', height }}
      onMouseMove={onActiveChange && ((event) => onActiveChange(partAt(event) ?? null))}
      onMouseLeave={onActiveChange && (() => onActiveChange(null))}
      onClick={onPartClick && ((event) => {
        const key = partAt(event);
        if (key !== undefined) onPartClick(key);
      })}
    >
      {width > 0 && parts.length > 0 && (
        <ListContext.Provider value={look}>
          <BarChart
            width={width}
            height={height}
            data={data}
            layout="vertical"
            margin={{ top: 0, bottom: 0, left: nameWidth, right: pctW + valueWidth + 8 }}
            barSize={barHeight}
            accessibilityLayer
            title={title}
            style={{ overflow: 'visible' }}
          >
            <XAxis type="number" hide domain={[0, max]} />
            <YAxis type="category" dataKey="key" hide />
            <Tooltip content={NoTip} cursor={false} isAnimationActive={false} />
            <Bar dataKey="share" shape={ListRect} legendType="none" {...animation(motion)}>
              <LabelList dataKey="key" content={ListLabels} />
            </Bar>
          </BarChart>
        </ListContext.Provider>
      )}
    </div>
  );
  return chartTheme ? <RechartsThemeProvider value={chartTheme}>{chart}</RechartsThemeProvider> : chart;
}

export interface SharesColumnsProps {
  parts: SharePart[];
  title: string;
  /** Высота графика вместе с подписями, px */
  height: number;
  /** Самый широкий столбик, px */
  columnWidth?: number;
  radius?: number;
  digits?: 0 | 1;
  activeKey?: string | null;
  /** Ключ SharePart или null, когда выбор снят. Исходный id доступен в части. */
  onActiveChange?: (key: string | null) => void;
  motion?: Motion;
  chartTheme?: RechartsTheme;
}

/**
 * Полоса из столбиков: каждая часть столбиком высотой доли, как столбцы «Фокус».
 * Под столбиками проценты, выбранный на плашке, как месяц у столбцов
 */
export function SharesColumns({
  parts,
  title,
  height,
  columnWidth = 28,
  radius = 8,
  digits = 0,
  activeKey,
  onActiveChange,
  motion,
  chartTheme,
}: SharesColumnsProps) {
  const [ref, width] = useWidth();
  const hover = useRowHover(parts, onActiveChange);
  const data = useMemo(() => rowsOf(parts), [parts]);
  const max = Math.max(1, ...parts.map((p) => p.share));
  const activeIndex = parts.findIndex((p) => p.key === activeKey);
  const shape = useCallback(
    (props: BarShapeProps) => {
      const r = Math.min(radius, (props.width ?? 0) / 2, (props.height ?? 0) / 2);
      return <Rectangle x={props.x} y={props.y} width={props.width} height={props.height} radius={[r, r, r, r]} style={{ fill: (props.payload as ShareRow).color }} />;
    },
    [radius]
  );
  const tick = (t: { x?: number | string; y?: number | string; index?: number }) => {
    const i = t.index ?? 0;
    const on = i === activeIndex;
    const text = formatShare(data[i]?.share ?? 0, digits);
    const w = textWidth(text) + 16;
    const x = num(t.x);
    const y = num(t.y);
    return (
      <g>
        {on && <rect x={x - w / 2} y={y + 2} width={w} height={18} rx={8} style={{ fill: accentPlate }} />}
        <text x={x} y={y + 15} textAnchor="middle" fontSize={12} style={{ fill: on ? accentText : secondary, fontWeight: on ? 600 : 400 }}>
          {text}
        </text>
      </g>
    );
  };
  const chart = (
    <div ref={ref} style={{ width: '100%', height }}>
      {width > 0 && parts.length > 0 && (
        <BarChart
          width={width}
          height={height}
          data={data}
          margin={{ top: 4, bottom: 0, left: 0, right: 0 }}
          maxBarSize={columnWidth}
          barCategoryGap="34%"
          accessibilityLayer
          title={title}
          style={{ overflow: 'visible' }}
          {...hover}
        >
          <XAxis dataKey="key" axisLine={false} tickLine={false} interval={0} height={24} tick={tick} />
          <YAxis hide domain={[0, max]} />
          <Tooltip content={NoTip} cursor={false} isAnimationActive={false} />
          <Bar dataKey="share" shape={shape} minPointSize={4} legendType="none" {...animation(motion)} />
        </BarChart>
      )}
    </div>
  );
  return chartTheme ? <RechartsThemeProvider value={chartTheme}>{chart}</RechartsThemeProvider> : chart;
}

export interface SharesMosaicProps {
  parts: SharePart[];
  title: string;
  height: number;
  /** Зазор между плитками, px */
  gap?: number;
  radius?: number;
  digits?: 0 | 1;
  /** Цвет текста на плитке: на насыщенной светлый, на бледной основной */
  textColor?: (part: SharePart) => string;
  /** Пропорции плиток для раскладки Treemap */
  aspectRatio?: number;
  activeKey?: string | null;
  /** Ключ SharePart или null, когда выбор снят. Исходный id доступен в части. */
  onActiveChange?: (key: string | null) => void;
  onPartClick?: (key: string) => void;
  pinnedKey?: string | null;
  partLabel?: (part: SharePart) => string;
  motion?: Motion;
  chartTheme?: RechartsTheme;
}

interface TileProps {
  x?: number;
  y?: number;
  width?: number;
  height?: number;
  depth?: number;
  index?: number;
  key?: string;
  children?: unknown[];
}

/**
 * Мозаика: части плитками площадью доли (Treemap Recharts). Подписи прямо на плитках,
 * на мелкой плитке только процент или ничего
 */
export function SharesMosaic({
  parts,
  title,
  height,
  gap = 3,
  radius = 8,
  digits = 0,
  textColor = () => ink,
  aspectRatio = 4 / 3,
  activeKey,
  onActiveChange,
  onPartClick,
  pinnedKey,
  partLabel,
  motion,
  chartTheme,
}: SharesMosaicProps) {
  const [ref, width] = useWidth();
  const data = useMemo(() => parts.map((p) => ({ key: p.key, name: p.name, size: p.value, color: p.color })), [parts]);
  const onRef = useRef(onActiveChange);
  onRef.current = onActiveChange;
  const byKey = useMemo(() => new Map(parts.map((p) => [p.key, p])), [parts]);
  const tile = (t: TileProps) => {
    const part = t.key != null ? byKey.get(String(t.key)) : undefined;
    if (!part || t.depth === 0 || t.children?.length) return <g />;
    const x = (t.x ?? 0) + gap / 2;
    const y = (t.y ?? 0) + gap / 2;
    const w = Math.max(1, (t.width ?? 0) - gap);
    const h = Math.max(1, (t.height ?? 0) - gap);
    const pct = formatShare(part.share, digits);
    const showShare = w >= textWidth(pct, 14) + 12 && h >= 22;
    const showName = showShare && w >= 48 && h >= 42;
    const color = textColor(part);
    const interaction = onPartClick ? {
      role: 'button',
      tabIndex: 0,
      'aria-label': partLabel?.(part) ?? part.name,
      'aria-pressed': pinnedKey === part.key,
      onFocus: () => onRef.current?.(part.key),
      onBlur: () => onRef.current?.(null),
      onClick: () => onPartClick(part.key),
      onKeyDown: (event: import('react').KeyboardEvent<SVGGElement>) => {
        if (event.key !== 'Enter' && event.key !== ' ') return;
        event.preventDefault();
        onPartClick(part.key);
      },
      style: { cursor: 'pointer' },
    } : undefined;
    return (
      <g {...interaction}>
        <rect x={x} y={y} width={w} height={h} rx={Math.min(radius, w / 2, h / 2)} style={{ fill: part.color, transition: 'fill 160ms ease-out' }} />
        {showName && (
          <text x={x + 8} y={y + h - 28} fontSize={12} style={{ fill: color, pointerEvents: 'none' }}>
            {clipText(part.name, w - 16)}
          </text>
        )}
        {showShare && (
          <text x={x + 8} y={y + h - 9} fontSize={14} style={{ fill: color, fontWeight: 600, pointerEvents: 'none' }}>
            {pct}
          </text>
        )}
      </g>
    );
  };
  const chart = (
    <div ref={ref} role={onPartClick ? 'group' : 'img'} aria-label={title} style={{ width: '100%', height }} onMouseLeave={() => onRef.current?.(null)}>
      {width > 0 && parts.length > 0 && (
        <Treemap
          width={width}
          height={height}
          data={data}
          dataKey="size"
          nameKey="name"
          aspectRatio={aspectRatio}
          content={tile as never}
          onMouseEnter={(node) => {
            const key = (node as unknown as { key?: string }).key;
            if (key != null) onRef.current?.(String(key));
          }}
          {...animation(motion)}
        />
      )}
    </div>
  );
  return chartTheme ? <RechartsThemeProvider value={chartTheme}>{chart}</RechartsThemeProvider> : chart;
}
