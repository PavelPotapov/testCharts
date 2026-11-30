import type { CSSProperties, ReactNode } from 'react';
import {
  RechartsThemeProvider,
  ResponsiveContainer,
  useRechartsTheme,
  type RechartsTheme,
} from 'recharts';

import { formatAxisTick } from './format.js';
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
  gridDirection?: 'auto' | 'horizontal' | 'vertical' | 'both';
  gridWidth?: number;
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
