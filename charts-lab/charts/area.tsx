import {
  createContext,
  useCallback,
  useContext,
  useId,
  useMemo,
  useRef,
} from 'react';
import {
  Area,
  AreaChart as Engine,
  ComposedChart,
  DefaultZIndexes,
  Line,
  XAxis,
  YAxis,
  usePlotArea,
  useYAxisScale,
  ZIndexLayer,
  type CurveType,
} from 'recharts';
import {
  InteractiveTooltip,
  markerProps,
  type MarkerOptions,
} from './interactions.js';
import {
  cartesianDecoration,
  currentOf,
  Frame,
  FutureClip,
  HatchPattern,
  periodLabelStyle,
  periodLayout,
  hatchDefault,
  PeriodAxis,
  renderPeriodTick,
  SoftGrid,
  animation,
  margin,
  useChartStyles,
} from './shared.js';
import type { CartesianProps, HatchStyle, Row } from './shared.js';

/** Отклонение от нуля: один ряд, выше нуля цветом positive, ниже negative, ноль пунктиром с подписью. */
export interface AreaDeviation {
  positive: string;
  negative: string;
  /** Подпись нулевой линии, по умолчанию «По плану» */
  zeroLabel?: string;
}
/** Разрыв двух рядов по периодам: промежуток закрашен, где fact выше plan, цветом positive, ниже negative. */
export interface AreaGap {
  /** Ключ ряда факта, его линия цветом ряда */
  fact: string;
  /** Ключ ряда плана, его линия пунктиром цвета текста */
  plan: string;
  positive: string;
  negative: string;
  /** Подпись плана у начала линии, по умолчанию «План» */
  planLabel?: string;
}

export interface AreaChartProps extends CartesianProps, MarkerOptions {
  baseValue?: number | 'dataMin' | 'dataMax';
  gradient?: boolean;
  connectNulls?: boolean;
  valueLabels?: boolean;
  strokeWidth?: number;
  curve?: CurveType;
  opacity?: number;
  stacked?: boolean;

  // Вид «Фокус», как у столбцов и линии в карточке. Всё выключено, пока не задано.
  /** Отклонение от плана: разница выше нуля одним цветом, ниже другим */
  deviation?: AreaDeviation;
  /** Разрыв факта и плана: промежуток между линиями цветом по знаку */
  gap?: AreaGap;
  /** Выбранный период: отметка на графике, подпись на оси в плашке */
  selectedIndex?: number;
  /** Щелчок по периоду. По умолчанию доступны только периоды со значением. */
  onSelect?: (index: number) => void;
  /** Позволяет карточке показать статус месяца, за который ещё нет данных. */
  selectMissingPeriods?: boolean;
  /** Наведение: номер периода под курсором, undefined, когда курсор ушёл */
  onHover?: (index: number | undefined) => void;
  /** Текущий период: подпись жирная, будущие бледнее, заливка будущего штриховкой */
  currentIndex?: number;
  /** Будущее после текущего периода: заливка мягкой штриховкой (по умолчанию) или как прошлое */
  future?: 'hatch' | 'none';
  /** Вид штриховки будущего */
  hatch?: HatchStyle;
}

export function AreaChart(props: AreaChartProps) {
  if (props.deviation || props.gap) return <FocusArea {...props} />;
  return <PlainArea {...props} />;
}

function PlainArea({
  data,
  categoryKey,
  series,
  title,
  height,
  motion,
  tooltip,
  legendPosition,
  chartTheme,
  baseValue,
  gradient = false,
  connectNulls = false,
  valueLabels = false,
  axes,
  grid = true,
  strokeWidth = 3,
  curve = 'monotone',
  opacity = 0.2,
  stacked = false,
  deviation: _deviation,
  gap: _gap,
  selectedIndex: _selectedIndex,
  onSelect: _onSelect,
  onHover: _onHover,
  currentIndex,
  future = 'hatch',
  hatch,
  ...markers
}: AreaChartProps) {
  const gradientId = useId();
  const uid = gradientId.replace(/:/g, '');
  const styles = useChartStyles(chartTheme);
  const decoration = cartesianDecoration(styles, axes);
  const current = currentOf(data, currentIndex);
  // Заливка до текущего периода как обычно, после него штриховкой цветом ряда
  const plainFuture = future === 'hatch' && current != null && current < data.length - 1;
  const hatchLook = { ...hatchDefault, ...hatch };
  const valueKeys = useMemo(() => series.map((s) => s.key), [series]);
  return (
    <Frame
      legendPosition={legendPosition}
      // Значок легенды как ряд на графике: пунктирный ряд отрезком пунктира,
      // залитый квадратом. Цвет берём у линии ряда, а не у бледной заливки.
      legendItems={series.map((s) => ({
        label: s.label,
        color: s.strokeColor ?? s.color,
        shape: s.dash ? ('dash' as const) : ('square' as const),
      }))}
      title={title}
      height={height}
      chartTheme={chartTheme}
    >
      <PeriodAxis data={data} categoryKey={categoryKey} current={current} fontSize={axes?.fontSize} band={false} ink={styles.text}>
      <Engine data={data} margin={margin}>
        {grid && <SoftGrid styles={styles} axes={axes} count={data.length} band={false} />}
        <XAxis
          {...decoration.x}
          dataKey={categoryKey}
          {...(current != null && { tick: renderPeriodTick, interval: 0 as const })}
        />
        <YAxis {...decoration.y} />
        <InteractiveTooltip
          options={tooltip}
          motionEnabled={motion?.enabled !== false}
          cursor={{ fill: 'none', strokeDasharray: '3 3' }}
          valueKeys={valueKeys}
          stackTop={stacked}
        />
        {plainFuture && (
          <defs>
            {series.map((s, i) => (
              <HatchPattern key={s.key} id={`${uid}-hatch-${i}`} color={s.strokeColor ?? s.color} look={hatchLook} />
            ))}
          </defs>
        )}
        {plainFuture && <FutureClip id={uid} count={data.length} current={current} band={false} />}
        {gradient && (
          <defs>
            {series.map((s, i) => (
              <linearGradient
                key={s.key}
                id={gradientId + '-' + i}
                x1="0"
                y1="0"
                x2="0"
                y2="1"
              >
                <stop offset="0%" stopColor={s.color} />
                <stop offset="100%" stopColor={s.color} stopOpacity={0.1} />
              </linearGradient>
            ))}
          </defs>
        )}
        {series.map((s, i) => (
          <Area
            {...markerProps(markers, styles.surface, motion?.enabled !== false)}
            key={s.key}
            dataKey={s.key}
            name={s.label}
            type={curve}
            stroke={s.strokeColor ?? s.color}
            strokeWidth={strokeWidth}
            fill={gradient ? `url(#${gradientId}-${i})` : s.color}
            baseValue={baseValue}
            connectNulls={connectNulls}
            label={valueLabels}
            strokeDasharray={s.dash}
            fillOpacity={opacity}
            stackId={stacked ? 'total' : undefined}
            className={plainFuture ? `${uid}-past` : undefined}
            {...animation(motion)}
          />
        ))}
        {/* Копия заливки после текущего периода штриховкой, без линии и подсказки */}
        {plainFuture &&
          series.map((s, i) => (
            <Area
              key={s.key + '-future'}
              dataKey={s.key}
              type={curve}
              stroke="none"
              fill={`url(#${uid}-hatch-${i})`}
              fillOpacity={1}
              baseValue={baseValue}
              connectNulls={connectNulls}
              stackId={stacked ? 'future' : undefined}
              className={`${uid}-future`}
              activeDot={false}
              dot={false}
              tooltipType="none"
              legendType="none"
              {...animation(motion)}
            />
          ))}
      </Engine>
      </PeriodAxis>
    </Frame>
  );
}

// ——— «Фокус»: отклонение от плана и разрыв с планом ———
// Месяц занимает свою полосу, как столбец у столбцов. Ось времени числовая:
// у отклонения накопленное стоит на конце месяца и линия идёт от нуля с начала года,
// у разрыва значения месяца в середине полосы. Оси значений и сетки нет.
// Подписи месяцев, нулевая линия, выбранный месяц и полосы выбора своим слоем
// по шкалам графика: всё, что уходит в настройки Recharts, постоянное, иначе
// выбор месяца заново проигрывал бы анимацию области

const GAP = '__gap';
const X = '__x';
const num = (v: unknown) => (typeof v === 'number' && Number.isFinite(v) ? v : undefined);

interface TickInfo {
  labels: string[];
  selected?: number;
  current?: number;
  ink: string;
}
const TickContext = createContext<TickInfo | null>(null);
type TickProps = {
  x?: number | string;
  y?: number | string;
  index?: number;
  payload?: { value?: unknown; index?: number };
};
// Подписи месяцев общей раскладкой (charts/shared.tsx): выбранный и текущий жирным голубым
// без подложки, будущие бледнее. Если месяцы не помещаются, кварталы, выбранный месяц
// (он же месяц под курсором) встаёт вместо подписи своего квартала
function FocusTick(props: TickProps) {
  const info = useContext(TickContext);
  const plot = usePlotArea();
  if (!info || !plot) return null;
  const index = Math.floor(Number(props.payload?.value ?? 0));
  const layout = periodLayout({
    labels: info.labels,
    spacing: plot.width / Math.max(1, info.labels.length),
    current: info.current,
    selected: info.selected,
  });
  const label = layout.get(index);
  if (!label) return <g />;
  const half = (label.text.length * 12 * 0.62) / 2;
  const x = Math.min(plot.x + plot.width - half, Math.max(plot.x + half, Number(props.x ?? 0)));
  const y = Number(props.y ?? 0);
  const look = periodLabelStyle(label, info.ink);
  return (
    <text x={x} y={y + 13} textAnchor="middle" fontSize={12} {...look} fillOpacity={look.fillOpacity ?? 0.62}>
      {label.text}
    </text>
  );
}
const renderFocusTick = (props: TickProps) => <FocusTick {...props} />;

interface LayerProps {
  mode: 'deviation' | 'gap';
  /** Значения по месяцам: отклонение или факт */
  values: (number | undefined)[];
  /** План по месяцам, только у разрыва */
  plans: (number | undefined)[];
  selected?: number;
  positive: string;
  negative: string;
  accent: string;
  ink: string;
  fill: number;
  uid: string;
  label: string;
  hover: (i: number | undefined) => void;
  select: (i: number) => void;
  interactive: boolean;
  selectMissingPeriods: boolean;
}
// Где по ширине стоит значение месяца, в долях полосы от левого края графика
const at = (mode: LayerProps['mode'], i: number) => (mode === 'deviation' ? i + 1 : i + 0.5);

// Заливка и линия цветом по знаку. Отклонение: граница цвета на нуле, по высоте.
// Разрыв: граница в точках пересечения факта и плана, по ширине
function Paint(p: LayerProps) {
  const plot = usePlotArea();
  const yScale = useYAxisScale();
  if (!plot || !yScale) return null;
  const pos = p.positive;
  const neg = p.negative;
  if (p.mode === 'deviation') {
    const z = Math.min(1, Math.max(0, (Number(yScale(0)) - plot.y) / plot.height));
    const vertical = (id: string, a: number, b: number) => (
      <linearGradient id={id} gradientUnits="userSpaceOnUse" x1={0} x2={0} y1={plot.y} y2={plot.y + plot.height}>
        <stop offset={0} stopColor={pos} stopOpacity={a} />
        <stop offset={z} stopColor={pos} stopOpacity={a} />
        <stop offset={z} stopColor={neg} stopOpacity={b} />
        <stop offset={1} stopColor={neg} stopOpacity={b} />
      </linearGradient>
    );
    return (
      <defs>
        {vertical(`${p.uid}-fill`, Math.min(1, 0.48 * p.fill), Math.min(1, 0.4 * p.fill))}
        {vertical(`${p.uid}-stroke`, 1, 1)}
      </defs>
    );
  }
  // Пересечения факта и плана между соседними месяцами, по прямой между точками
  const n = p.values.length;
  const diff = p.values.map((f, i) => {
    const pl = p.plans[i];
    return f != null && pl != null ? f - pl : undefined;
  });
  const alpha = (color: string) => Math.min(1, (color === pos ? 0.6 : 0.52) * p.fill);
  const stops: { at: number; color: string }[] = [];
  let side: number | undefined;
  diff.forEach((d, i) => {
    if (d == null) return;
    const s = d >= 0 ? 1 : -1;
    if (side != null && s !== side) {
      const prev = diff[i - 1];
      // После разрыва цвет меняется в начале нового отрезка.
      const t = prev == null ? 1 : prev / (prev - d);
      const x = at('gap', i - 1 + t) / n;
      stops.push({ at: x, color: side > 0 ? pos : neg }, { at: x, color: s > 0 ? pos : neg });
    }
    side = s;
  });
  const first = diff.find((d) => d != null);
  const start = first != null && first >= 0 ? pos : neg;
  const end = side != null && side > 0 ? pos : neg;
  return (
    <defs>
      <linearGradient id={`${p.uid}-fill`} gradientUnits="userSpaceOnUse" x1={plot.x} x2={plot.x + plot.width} y1={0} y2={0}>
        <stop offset={0} stopColor={start} stopOpacity={alpha(start)} />
        {stops.map((s, i) => (
          <stop key={i} offset={s.at} stopColor={s.color} stopOpacity={alpha(s.color)} />
        ))}
        <stop offset={1} stopColor={end} stopOpacity={alpha(end)} />
      </linearGradient>
    </defs>
  );
}

// Нулевая линия «По плану» или подпись плана у начала его линии
function Back(p: LayerProps) {
  const plot = usePlotArea();
  const yScale = useYAxisScale();
  if (!plot || !yScale) return null;
  const text = { fontSize: 12, fill: p.ink, fillOpacity: 0.62 };
  if (p.mode === 'deviation') {
    const y0 = Number(yScale(0));
    // Подпись под линией, если год начался выше плана, иначе над ней
    const early = p.values.slice(0, 3).reduce<number>((s, v) => s + (v ?? 0), 0);
    return (
      <g pointerEvents="none">
        <line x1={plot.x} x2={plot.x + plot.width} y1={y0} y2={y0} stroke={p.ink} strokeWidth={1.4} strokeDasharray="3 4" />
        <text x={plot.x} y={early >= 0 ? y0 + 15 : y0 - 6} {...text}>
          {p.label}
        </text>
      </g>
    );
  }
  const plan0 = p.plans[0];
  if (plan0 == null) return null;
  return (
    <text x={plot.x} y={Number(yScale(plan0)) - 10} pointerEvents="none" {...text}>
      {p.label}
    </text>
  );
}

// Выбранный месяц. Отклонение: отрезок от точки до нуля цветом знака.
// Разрыв: пунктир от точки вниз, как у линии. Точка с мягким ореолом.
// Сверху прозрачные полосы месяцев: наведение показывает месяц, щелчок закрепляет
function Front(p: LayerProps) {
  const plot = usePlotArea();
  const yScale = useYAxisScale();
  if (!plot || !yScale) return null;
  const n = p.values.length;
  const band = plot.width / n;
  const v = p.selected != null ? p.values[p.selected] : undefined;
  let mark = null;
  if (v != null && p.selected != null) {
    const x = plot.x + at(p.mode, p.selected) * band;
    const y = Number(yScale(v));
    const color = p.mode === 'gap' ? p.accent : v >= 0 ? p.positive : p.negative;
    mark = (
      <g pointerEvents="none">
        {p.mode === 'deviation' ? (
          <line x1={x} x2={x} y1={y} y2={Number(yScale(0))} stroke={color} strokeWidth={2} />
        ) : (
          <line x1={x} x2={x} y1={y} y2={plot.y + plot.height} stroke={color} strokeDasharray="2 3" />
        )}
        <circle cx={x} cy={y} r={8} fill={color} fillOpacity={0.22} />
        <circle cx={x} cy={y} r={4} fill={color} />
      </g>
    );
  }
  return (
    <>
      {mark}
      {p.interactive && (
        <g onMouseLeave={() => p.hover(undefined)}>
          {p.values.map((value, i) =>
            value == null && !p.selectMissingPeriods ? null : (
              <rect
                key={i}
                className="area-focus-hit"
                x={plot.x + i * band}
                y={plot.y}
                width={band}
                height={plot.height + 24}
                fill="transparent"
                style={{ cursor: 'pointer' }}
                onMouseEnter={() => p.hover(i)}
                onClick={() => p.select(i)}
              />
            )
          )}
        </g>
      )}
    </>
  );
}

const focusMargin = { top: 10, right: 0, bottom: 0, left: 0 };

function FocusArea({
  data,
  categoryKey,
  series,
  title,
  height,
  motion,
  chartTheme,
  // В «Фокусе» сетки по умолчанию нет. В большой карточке её включают свойством grid
  grid = false,
  axes,
  strokeWidth = 2,
  curve = 'monotone',
  opacity = 0.5,
  deviation,
  gap,
  selectedIndex,
  onSelect,
  onHover,
  currentIndex,
  selectMissingPeriods = false,
}: AreaChartProps) {
  const styles = useChartStyles(chartTheme);
  const uid = useId().replace(/:/g, '');
  const mode = deviation ? 'deviation' : 'gap';
  const valueKey = deviation ? series[0]?.key ?? '' : gap!.fact;
  const planKey = gap?.plan;
  const ink = String(styles.text ?? '#13181B');
  const factSeries = series.find((s) => s.key === valueKey);
  const accent = factSeries?.strokeColor ?? factSeries?.color ?? ink;
  const positive = (deviation ?? gap)!.positive;
  const negative = (deviation ?? gap)!.negative;
  const n = data.length;

  // Ряды для Recharts. Отклонение: точка нуля в начале года, дальше значение на конце месяца.
  // Разрыв: значение в середине месяца, область между планом и фактом парой [низ, верх]
  const rows = useMemo(() => {
    if (mode === 'deviation')
      return [{ [X]: 0, [valueKey]: 0 } as Row, ...data.map((r, i) => ({ ...r, [X]: i + 1 }))];
    return data.map((r, i) => {
      const f = num(r[valueKey]);
      const pl = num(r[planKey ?? '']);
      return { ...r, [X]: i + 0.5, [GAP]: f != null && pl != null ? ([pl, f] as unknown as number) : null };
    });
  }, [data, mode, valueKey, planKey]);
  const values = useMemo(() => data.map((r) => num(r[valueKey])), [data, valueKey]);
  const plans = useMemo(() => data.map((r) => num(r[planKey ?? ''])), [data, planKey]);
  const labels = useMemo(() => data.map((r) => String(r[categoryKey] ?? '')), [data, categoryKey]);
  const xDomain = useMemo<[number, number]>(() => [0, n], [n]);
  const xTicks = useMemo(() => Array.from({ length: n }, (_, i) => i + 0.5), [n]);

  // Шкала по данным с запасом: у отклонения ноль всегда внутри
  const domain = useMemo<[number, number]>(() => {
    const vals = (mode === 'deviation' ? values : [...values, ...plans]).filter((v): v is number => v != null);
    if (!vals.length) return [0, 1];
    if (mode === 'deviation') {
      const lo = Math.min(0, ...vals);
      const hi = Math.max(0, ...vals);
      const pad = (hi - lo) * 0.18 + 2;
      return [lo - pad, hi + pad];
    }
    const lo = Math.min(...vals);
    const hi = Math.max(...vals);
    const pad = (hi - lo) * 0.2 || 1;
    return [lo - pad * 1.6, hi + pad];
  }, [mode, values, plans]);

  const selected = selectedIndex != null && selectedIndex >= 0 && selectedIndex < n
    && (selectMissingPeriods || values[selectedIndex] != null) ? selectedIndex : undefined;
  const current = currentIndex != null && currentIndex >= 0 && currentIndex < n ? currentIndex : undefined;

  const tickInfo = useMemo<TickInfo>(
    () => ({
      labels,
      selected,
      current,
      ink,
    }),
    [labels, selected, current, ink]
  );

  const ref = useRef({ onSelect, onHover });
  ref.current = { onSelect, onHover };
  const hover = useCallback((i: number | undefined) => ref.current.onHover?.(i), []);
  const select = useCallback((i: number) => ref.current.onSelect?.(i), []);

  const layer: LayerProps = {
    mode,
    values,
    plans,
    selected,
    positive,
    negative,
    accent,
    ink,
    fill: opacity,
    uid,
    label: deviation ? deviation.zeroLabel ?? 'По плану' : gap?.planLabel ?? 'План',
    hover,
    select,
    interactive: !!(onSelect || onHover),
    selectMissingPeriods,
  };
  const motionProps = animation(motion);

  return (
    <Frame title={title} height={height} chartTheme={chartTheme}>
      <TickContext.Provider value={tickInfo}>
        <ComposedChart data={rows} margin={focusMargin} aria-label={title}>
          <XAxis
            type="number"
            dataKey={X}
            domain={xDomain}
            ticks={xTicks}
            interval={0}
            axisLine={false}
            tickLine={false}
            tickMargin={4}
            height={24}
            tick={renderFocusTick}
          />
          <YAxis hide domain={domain} />
          {/* Сетка только по свойству grid: бледная, по кварталам, в графике шире 360 px */}
          {grid && <SoftGrid styles={styles} axes={axes} count={n} band />}
          <Paint {...layer} />
          <Back {...layer} />
          {mode === 'deviation' ? (
            <Area
              dataKey={valueKey}
              name={factSeries?.label ?? valueKey}
              type={curve}
              baseValue={0}
              fill={`url(#${uid}-fill)`}
              fillOpacity={1}
              stroke={`url(#${uid}-stroke)`}
              strokeWidth={strokeWidth}
              strokeLinecap="round"
              strokeLinejoin="round"
              dot={false}
              activeDot={false}
              legendType="none"
              {...motionProps}
            />
          ) : (
            <>
              <Area
                dataKey={GAP}
                type={curve}
                fill={`url(#${uid}-fill)`}
                fillOpacity={1}
                stroke="none"
                dot={false}
                activeDot={false}
                legendType="none"
                tooltipType="none"
                {...motionProps}
              />
              <Line
                dataKey={planKey}
                name="План"
                type={curve}
                stroke={ink}
                strokeWidth={1.4}
                strokeDasharray="3 4"
                dot={false}
                activeDot={false}
                legendType="none"
                {...motionProps}
              />
              <Line
                dataKey={valueKey}
                name={factSeries?.label ?? valueKey}
                type={curve}
                stroke={accent}
                strokeWidth={strokeWidth}
                strokeLinecap="round"
                strokeLinejoin="round"
                dot={false}
                activeDot={false}
                legendType="none"
                {...motionProps}
              />
            </>
          )}
          <ZIndexLayer zIndex={DefaultZIndexes.label + 1}>
            <Front {...layer} />
          </ZIndexLayer>
        </ComposedChart>
      </TickContext.Provider>
    </Frame>
  );
}
