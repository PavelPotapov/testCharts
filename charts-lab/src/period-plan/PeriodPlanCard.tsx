import type { ThemeName } from '@chart-lab/charts/theme';
import { FocusBeside, FocusCompactBeside, type FocusData, type FocusLook } from '../bars/focus';

export type PeriodPlanData = FocusData & Required<Pick<FocusData, 'current' | 'plan' | 'unit'>>;
export type PeriodPlanSize = 's' | 'm';

export function PeriodPlanCard({
  data,
  size,
  theme,
}: {
  data: PeriodPlanData;
  size: PeriodPlanSize;
  theme: ThemeName;
}) {
  const look: FocusLook = {
    button: 'beside',
    foot: 'progress',
    plan: 'above',
    labels: false,
    current: 'bold',
    theme,
    bandFill: 64,
    radius: 8,
    muted: 0.28,
    glow: 0.35,
    table: false,
  };
  return size === 's'
    ? <FocusCompactBeside place="under" look={look} data={data} />
    : <FocusBeside place="right" look={look} data={data} />;
}
