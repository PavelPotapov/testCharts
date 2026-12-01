import type { FocusLook } from '../bars/focus';

export type PeriodPlanAppearance = Required<Pick<FocusLook, 'bandFill' | 'radius' | 'muted' | 'labels'>>;
export const initialPeriodPlanAppearance: PeriodPlanAppearance = {
  bandFill: 64, radius: 8, muted: 0.28, labels: false,
};
