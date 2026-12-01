import type { CSSProperties } from 'react';
import {
  Symbols,
  Tooltip,
  useActiveTooltipCoordinate,
  useActiveTooltipDataPoints,
  usePlotArea,
  useYAxisScale,
  type ActiveDotProps,
  type TooltipProps,
} from 'recharts';
import { ChartTooltip, type TooltipOptions } from './tooltip.js';
import { clampToPlot, tooltipPeak } from './core/bars.js';

export type MarkerShape = 'circle' | 'diamond' | 'square' | 'triangle';
export type MarkerAppearance = 'none' | 'grow' | 'fade' | 'pulse';
export interface InteractiveTooltipOptions extends Partial<TooltipOptions> {
  enabled?: boolean;
  trigger?: 'hover' | 'click';
  offset?: number;
  /** above: над точкой или столбцом с хвостиком вниз, как атом Tooltip дизайн-системы.
      Встаёт над наибольшим значением категории, не закрывает его */
  position?:
    | 'follow'
    | 'above'
    | 'top-left'
    | 'top-right'
    | 'bottom-left'
    | 'bottom-right';
  appearance?: 'none' | 'fade' | 'rise';
  duration?: number;
  smoothTracking?: boolean;
}

// Keep motion with the line entry point so consumers do not need the laboratory stylesheet.
// Рамка фокуса только при переходе с клавиатуры (.chart-frame у Frame): щелчок мышью
// по столбцу или точке выбирает период, рамка вокруг графика тут лишняя.
// Слой доступности Recharts работает как раньше
export const hoverStyles = `
  .chart-frame :focus:not(:focus-visible) { outline: none }
  @keyframes chart-lab-line-fade { from { opacity: 0 } }
  @keyframes chart-lab-line-grow { from { transform: scale(.3); opacity: .35 } }
  @keyframes chart-lab-line-pulse { 0% { transform: scale(.65) } 55% { transform: scale(1.55) } }
  @keyframes chart-lab-line-rise { from { transform: translateY(8px); opacity: 0 } }
  @media (prefers-reduced-motion: no-preference) {
    .chart-lab-line-enter {
      animation-timing-function: ease-out;
      transform-box: fill-box;
      transform-origin: center;
    }
    .chart-lab-line-enter[data-appearance="fade"] { animation-name: chart-lab-line-fade }
    .chart-lab-line-enter[data-appearance="grow"] { animation-name: chart-lab-line-grow }
    .chart-lab-line-enter[data-appearance="pulse"] { animation-name: chart-lab-line-pulse }
    .chart-lab-line-enter[data-appearance="rise"] { animation-name: chart-lab-line-rise }
  }
`;

export function ActiveMarker({
  point,
  radius,
  shape,
  appearance,
  duration,
  outline,
}: {
  point: ActiveDotProps;
  radius: number;
  shape: MarkerShape;
  appearance: MarkerAppearance;
  duration: number;
  outline?: string;
}) {
  return (
    <g
      className="chart-lab-line-enter"
      data-appearance={appearance}
      style={{ animationDuration: duration + 'ms' }}
      pointerEvents="none"
    >
      <Symbols
        type={shape}
        cx={point.cx}
        cy={point.cy}
        size={radius * 2}
        sizeType="diameter"
        fill={point.fill}
        stroke={outline}
        strokeWidth={2}
        strokeDasharray="none"
      />
    </g>
  );
}

export function InteractiveTooltip({
  options,
  motionEnabled,
  cursor = { fill: 'none' },
  shared,
  categoryKey,
  fallbackColor,
  defaultUnit = '',
  stackTop = false,
  valueKeys,
}: {
  options?: InteractiveTooltipOptions;
  motionEnabled: boolean;
  cursor?: TooltipProps['cursor'];
  shared?: boolean;
  categoryKey?: string;
  fallbackColor?: string;
  defaultUnit?: string;
  /** У стопок подсказка над всей стопкой: верх считается суммой значений. 'share' стопка в долях (режим 100%), верх 1 */
  stackTop?: boolean | 'share';
  /** Ключи рядов: по ним подсказка над значением находит верх категории */
  valueKeys?: string[];
}) {
  const plot = usePlotArea();
  const asked = options?.position ?? 'follow';
  const position = asked === 'above' && !valueKeys?.length ? 'follow' : asked;
  let pinned: CSSProperties | undefined;
  if (position !== 'follow') {
    const right = position.endsWith('right');
    const bottom = position.startsWith('bottom');
    const inset = 6;
    pinned = {
      left: plot
        ? plot.x + (right ? plot.width - inset : inset)
        : right
        ? 'calc(100% - 6px)'
        : inset,
      top: plot
        ? plot.y + (bottom ? plot.height - inset : inset)
        : bottom
        ? 'calc(100% - 6px)'
        : inset,
      transform: `translate(${right ? '-100%' : '0'}, ${
        bottom ? '-100%' : '0'
      })`,
      maxWidth: plot
        ? Math.max(0, plot.width - 2 * inset)
        : 'calc(100% - 12px)',
      width: 'max-content',
    };
  }
  const appearance = motionEnabled ? options?.appearance ?? 'none' : 'none';
  if (options?.enabled === false) return null;
  // Над значением можно встать только у графика, который знает свои ряды
  if (position === 'above' && valueKeys?.length)
    return (
      <TooltipAbove
        options={options}
        cursor={cursor}
        shared={shared}
        categoryKey={categoryKey}
        fallbackColor={fallbackColor}
        defaultUnit={defaultUnit}
        stackTop={stackTop}
        valueKeys={valueKeys}
      />
    );
  return (
    <Tooltip
      cursor={cursor}
      shared={shared}
      trigger={options?.trigger}
      offset={options?.offset}
      wrapperStyle={pinned}
      isAnimationActive={
        motionEnabled &&
        position === 'follow' &&
        options?.smoothTracking !== false
          ? 'auto'
          : false
      }
      animationDuration={options?.duration}
      content={(props) =>
        props.active && props.payload.length > 0 ? (
          <div
            className="chart-lab-line-enter"
            data-appearance={appearance}
            style={{ animationDuration: (options?.duration ?? 240) + 'ms' }}
          >
            <ChartTooltip
              {...props}
              categoryKey={categoryKey}
              fallbackColor={fallbackColor}
              options={{
                unit: options?.unit ?? defaultUnit,
                compare: options?.compare,
                title: options?.title,
              }}
            />
          </div>
        ) : null
      }
    />
  );
}

// Подсказка над точкой или столбцом: по середине категории, над наибольшим значением,
// хвостик вниз. Без анимации следования, она встаёт сразу на место
function TooltipAbove({
  options,
  cursor,
  shared,
  categoryKey,
  fallbackColor,
  defaultUnit,
  stackTop,
  valueKeys,
}: {
  options?: InteractiveTooltipOptions;
  cursor?: TooltipProps['cursor'];
  shared?: boolean;
  categoryKey?: string;
  fallbackColor?: string;
  defaultUnit: string;
  stackTop: boolean | 'share';
  valueKeys: string[];
}) {
  const coordinate = useActiveTooltipCoordinate();
  const points = useActiveTooltipDataPoints<Record<string, unknown>>();
  const scale = useYAxisScale();
  const plot = usePlotArea();
  const row = points?.[0];
  const shown = row
    ? valueKeys.map((key) => row[key]).filter((v): v is number => typeof v === 'number' && Number.isFinite(v))
    : [];
  const peak = tooltipPeak(shown, stackTop);
  const raw = shown.length && scale ? Number(scale(peak)) : undefined;
  // Подсказка не уходит за область графика, даже если шкала оси не совпала с данными
  const top = raw != null && Number.isFinite(raw) ? clampToPlot(raw, plot) : undefined;
  return (
    <Tooltip
      cursor={cursor}
      shared={shared}
      trigger={options?.trigger}
      position={coordinate && top != null && Number.isFinite(top) ? { x: coordinate.x, y: top } : undefined}
      isAnimationActive={false}
      allowEscapeViewBox={{ x: true, y: true }}
      wrapperStyle={{ zIndex: 20, pointerEvents: 'none' }}
      content={(props) =>
        props.active && props.payload.length > 0 && top != null ? (
          <div style={{ transform: 'translate(-50%, calc(-100% - 6px))' }}>
            <ChartTooltip
              {...props}
              tail
              categoryKey={categoryKey}
              fallbackColor={fallbackColor}
              options={{
                unit: options?.unit ?? defaultUnit,
                compare: options?.compare,
                title: options?.title,
              }}
            />
          </div>
        ) : null
      }
    />
  );
}

export interface MarkerOptions {
  dots?: boolean;
  dotShape?: MarkerShape;
  activeDotAppearance?: MarkerAppearance;
  activeDotDuration?: number;
  dotRadius?: number;
  activeRadius?: number;
  hollowDots?: boolean;
}
export function markerProps(
  {
    dots = false,
    dotShape = 'circle',
    activeDotAppearance = 'none',
    activeDotDuration = 240,
    dotRadius = 3,
    activeRadius = 5,
    hollowDots = false,
  }: MarkerOptions,
  surface: string | undefined,
  animate: boolean
) {
  const dot = dots
    ? {
        symbol: dotShape === 'circle' ? undefined : dotShape,
        r: dotRadius,
        strokeWidth: hollowDots ? 2 : 0,
        strokeDasharray: 'none',
        ...(hollowDots ? { fill: surface } : {}),
      }
    : false;
  const activeDot =
    activeRadius <= 0
      ? false
      : animate && activeDotAppearance !== 'none'
      ? (point: ActiveDotProps) => (
          <ActiveMarker
            key={point.index}
            point={point}
            shape={dotShape}
            radius={activeRadius}
            outline={surface}
            appearance={activeDotAppearance}
            duration={activeDotDuration}
          />
        )
      : {
          symbol: dotShape === 'circle' ? undefined : dotShape,
          r: activeRadius,
          stroke: surface,
          strokeWidth: 2,
          strokeDasharray: 'none',
        };
  return { dot, activeDot };
}
