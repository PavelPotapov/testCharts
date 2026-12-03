import type { PieCardLayout } from '../../charts/core/pie-card-layout';

export const compositionRingLayouts = [
  ['auto', 'Авто'],
  ['solo', 'Только кольцо'],
  ['list', 'Кольцо со списком'],
  ['focus', 'В фокусе'],
] as const;

export type CompositionRingLayout = (typeof compositionRingLayouts)[number][0] | 'caps';

export function compositionPieLayout(layout: CompositionRingLayout): Exclude<PieCardLayout, 'total'> {
  return layout === 'auto' ? 'caps' : layout;
}
