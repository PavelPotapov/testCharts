import { useId, useMemo } from 'react';
import {
  Bar,
  Cell,
  ComposedChart as Engine,
  Line,
  XAxis,
  YAxis,
  type CurveType,
} from 'recharts';
import {
  cartesianDecoration,
  currentOf,
  Frame,
  HatchPattern,
  hatchDefault,
  PeriodAxis,
  renderPeriodTick,
  SoftGrid,
  animation,
  margin,
  useChartStyles,
  type CartesianProps,
  type HatchStyle,
  type Row,
  type Series,
} from './shared.js';
import {
  InteractiveTooltip,
  markerProps,
  type MarkerOptions,
} from './interactions.js';
export interface ComposedChartProps
  extends Omit<CartesianProps, 'series'>,
    MarkerOptions {
  radius?: number;
  curve?: CurveType;
  valueLabels?: boolean;
  series: (Series & { kind: 'bar' | 'line' })[];
  barSize?: number;
  strokeWidth?: number;
  /** Текущий период, номер строки в data: подпись на оси жирная, будущие периоды бледнее.
      Без него периоды не отмечаются */
  currentIndex?: number;
  /** Будущее после текущего периода, как у столбцов «Фокус»: столбцы мягкой штриховкой,
      а где у столбца значения нет, пустой столбец штриховкой до первой линии (плана).
      По умолчанию hatch, none как прошлое */
  future?: 'hatch' | 'none';
  /** Вид штриховки будущего */
  hatch?: HatchStyle;
}
const GHOST = '__ghost-';
export function ComposedChart({
  data,
  categoryKey,
  series,
  grid = true,
  title,
  height,
  motion,
  tooltip,
  legendPosition,
  chartTheme,
  radius = 4,
  curve = 'monotone',
  valueLabels = false,
  axes,
  barSize = 20,
  strokeWidth = 3,
  currentIndex,
  future = 'hatch',
  hatch,
  ...markers
}: ComposedChartProps) {
  const styles = useChartStyles(chartTheme);
  const decoration = cartesianDecoration(styles, axes);
  const uid = useId().replace(/:/g, '');
  const current = currentOf(data, currentIndex);
  const plainFuture = future === 'hatch' && current != null && current < data.length - 1;
  const hatchLook = { ...hatchDefault, ...hatch };
  const colorOf = (s: Series & { kind: 'bar' | 'line' }) =>
    s.kind === 'line' ? s.strokeColor ?? s.color : s.color;
  // Пустые столбцы будущего: значение первой линии там, где у столбца значения нет.
  // Пересчёт только при смене данных, иначе анимация начнётся заново
  const planKey = series.find((s) => s.kind === 'line')?.key;
  const valueKeys = useMemo(() => series.map((s) => s.key), [series]);
  const barKeys = series.filter((s) => s.kind === 'bar').map((s) => s.key).join('|');
  const rows = useMemo(() => {
    if (!plainFuture || !planKey) return data;
    const keys = barKeys.split('|');
    return data.map((row, i) => {
      if (i <= current!) return row;
      const ghost: Row = { ...row };
      for (const key of keys)
        ghost[GHOST + key] = row[key] == null && typeof row[planKey] === 'number' ? row[planKey] : null;
      return ghost;
    });
  }, [data, plainFuture, planKey, barKeys, current]);
  return (
    <Frame
      legendPosition={legendPosition}
      legendItems={series.map((s) => ({
        ...s,
        color: s.kind === 'line' ? s.strokeColor ?? s.color : s.color,
      }))}
      title={title}
      height={height}
      chartTheme={chartTheme}
    >
      <PeriodAxis data={data} categoryKey={categoryKey} current={current} fontSize={axes?.fontSize} band ink={styles.text}>
      <Engine data={rows} margin={margin} aria-label={title}>
        {plainFuture && (
          <defs>
            {series.map((s, i) => (
              <HatchPattern key={s.key} id={`${uid}-hatch-${i}`} color={colorOf(s)} look={hatchLook} />
            ))}
          </defs>
        )}
        {grid && <SoftGrid styles={styles} axes={axes} count={data.length} band />}
        <XAxis
          {...decoration.x}
          dataKey={categoryKey}
          {...(current != null && { tick: renderPeriodTick, interval: 0 as const })}
        />
        <YAxis {...decoration.y} />
        {series.map((s, i) =>
          s.kind === 'bar' ? (
            <Bar
              key={s.key}
              name={s.label}
              dataKey={s.key}
              fill={s.color}
              radius={radius}
              label={valueLabels}
              barSize={barSize}
              // Пустой столбец будущего встаёт на место своего столбца
              stackId={plainFuture && planKey ? s.key : undefined}
              {...animation(motion)}
            >
              {/* Будущие столбцы штриховкой: значения там ожидаемые, не факт */}
              {plainFuture &&
                data.map((_, j) => (
                  <Cell key={j} fill={j > current! ? `url(#${uid}-hatch-${i})` : s.color} />
                ))}
            </Bar>
          ) : null
        )}
        {plainFuture &&
          planKey &&
          series.map((s, i) =>
            s.kind === 'bar' ? (
              <Bar
                key={s.key + '-ghost'}
                dataKey={GHOST + s.key}
                fill={`url(#${uid}-hatch-${i})`}
                radius={radius}
                barSize={barSize}
                stackId={s.key}
                tooltipType="none"
                legendType="none"
                {...animation(motion)}
              />
            ) : null
          )}
        {series.map((s) =>
          s.kind === 'bar' ? null : (
            <Line
              {...markerProps(
                markers,
                styles.surface,
                motion?.enabled !== false
              )}
              key={s.key}
              name={s.label}
              dataKey={s.key}
              type={curve}
              strokeDasharray={s.dash}
              label={valueLabels}
              stroke={s.strokeColor ?? s.color}
              strokeWidth={strokeWidth}
              {...animation(motion)}
            />
          )
        )}
        <InteractiveTooltip
          options={tooltip}
          motionEnabled={motion?.enabled !== false}
          cursor={{ fill: 'none', strokeDasharray: '3 3' }}
          valueKeys={valueKeys}
        />
      </Engine>
      </PeriodAxis>
    </Frame>
  );
}
