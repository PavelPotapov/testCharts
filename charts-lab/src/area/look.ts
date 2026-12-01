import type { ThemeName } from '@chart-lab/charts/theme';

export interface AreaLook {
  theme: ThemeName;
  data: 'ok' | 'lag';
  curve: 'smooth' | 'straight';
  stroke: number;
  fill: number;
  glow: number;
}

export const initialLook: AreaLook = {
  theme: 'light', data: 'ok', curve: 'smooth', stroke: 2, fill: 0.5, glow: 0.35,
};
