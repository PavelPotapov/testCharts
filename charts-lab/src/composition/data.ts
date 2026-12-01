import type { CategoryInput } from '../../charts/core/composition';

export const compositionPartLimit = { min: 2, max: 6, initial: 5 } as const;

export function visibleParts(maxParts: number = compositionPartLimit.initial): number {
  const { min, max, initial } = compositionPartLimit;
  return Number.isFinite(maxParts) ? Math.min(max, Math.max(min, Math.trunc(maxParts))) : initial;
}

export interface CompositionData {
  title: string;
  shortTitle?: string;
  period?: string;
  unit: string;
  items: (CategoryInput & { id: string; color?: string })[];
  previousTotal?: number;
  comparisonLabel?: string;
}
