import type { ThemeName } from '@chart-lab/charts/theme';
import { FocusBeside, FocusCompactBeside, FocusDetailed, type FocusData, type FocusLook } from '../bars/focus';
import { initialPeriodPlanAppearance, type PeriodPlanAppearance } from './appearance';

export type PeriodPlanData = FocusData & Required<Pick<FocusData, 'current' | 'plan' | 'unit'>>;
export const periodPlanSizes = ['s', 'm', 'l'] as const;
export type PeriodPlanSize = (typeof periodPlanSizes)[number];

export function PeriodPlanCard({
  data,
  size,
  theme,
  cardRadius,
  appearance: {
    bandFill = initialPeriodPlanAppearance.bandFill,
    radius = initialPeriodPlanAppearance.radius,
    muted = initialPeriodPlanAppearance.muted,
    labels = initialPeriodPlanAppearance.labels,
  } = {},
}: {
  data: PeriodPlanData;
  size: PeriodPlanSize;
  theme: ThemeName;
  cardRadius?: number;
  appearance?: Partial<PeriodPlanAppearance>;
}) {
  const look: FocusLook = {
    button: 'beside',
    foot: 'progress',
    plan: 'above',
    labels,
    current: 'bold',
    theme,
    bandFill,
    radius,
    cardRadius,
    muted,
    glow: 0.35,
    table: size === 'l',
  };
  if (size === 'l') return <FocusDetailed look={look} data={data} />;
  return size === 's'
    ? <FocusCompactBeside place="under" look={look} data={data} />
    : <FocusBeside place="right" look={look} data={data} />;
}
