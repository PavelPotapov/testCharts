export interface AreaAppearance {
  curve: 'smooth' | 'straight';
  stroke: number;
  fill: number;
  glow: number;
}

export const defaultAreaAppearance: AreaAppearance = {
  curve: 'smooth', stroke: 2, fill: 0.5, glow: 0.35,
};
