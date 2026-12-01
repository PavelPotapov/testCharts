import type { LineChartProps, LineTickMode } from '@chart-lab/charts/line';
import { chartThemes, type ThemeName } from '@chart-lab/charts/theme';

export interface LineCardAppearance {
  curve: 'smooth' | 'straight';
  stroke: number;
  fill: number;
  glow: number;
  ticks: LineTickMode;
}

export const defaultLineCardAppearance: LineCardAppearance = {
  curve: 'smooth',
  stroke: 2.5,
  fill: 0.1,
  glow: 0.5,
  ticks: 'quarters',
};

/** Общий вид линии в карточках: без оси значений, сетки и подсказки. */
export function lineCardChartProps(theme: ThemeName, appearance: Partial<LineCardAppearance> = {}, motion = true) {
  const { curve, stroke, fill, glow, ticks } = defaultLineCardAppearance;
  return {
    chartTheme: chartThemes[theme],
    motion: { enabled: motion, duration: 700 },
    tooltip: { enabled: false },
    grid: false,
    axes: { yVisible: false, fontSize: 12 },
    curve: (appearance.curve ?? curve) === 'straight' ? 'linear' : 'monotone',
    strokeWidth: appearance.stroke ?? stroke,
    areaFill: appearance.fill ?? fill,
    lastDot: false,
    dots: false,
    glow: appearance.glow ?? glow,
    lineGlow: false,
    labelChip: true,
    tickMode: appearance.ticks ?? ticks,
  } satisfies Partial<LineChartProps>;
}
