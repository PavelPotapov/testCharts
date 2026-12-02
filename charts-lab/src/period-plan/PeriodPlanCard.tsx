import { useEffect, useMemo, useState } from 'react';
import type { ThemeName } from '@chart-lab/charts/theme';
import { FocusBeside, FocusCompactBeside, FocusDetailed, type FocusData, type FocusLook } from '../bars/focus';
import { initialPeriodPlanAppearance, type PeriodPlanAppearance } from './appearance';

export interface PeriodPlanData {
  title: string;
  year: string | number;
  unit: string;
  targetPerPeriod: number;
  currentPeriodId: string;
  periods: readonly { id: string; label: string; actual: number | null }[];
  better?: 'up' | 'down';
}

export const periodPlanSizes = ['s', 'm', 'l'] as const;
export type PeriodPlanSize = (typeof periodPlanSizes)[number];

export function PeriodPlanCard({
  data,
  size,
  theme,
  cardRadius,
  selectedPeriodId,
  onSelectedPeriodChange,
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
  selectedPeriodId?: string;
  onSelectedPeriodChange?: (id: string) => void;
}) {
  const { title, year, unit, targetPerPeriod, currentPeriodId, periods, better } = data;
  const rows = useMemo(
    () => periods.map(({ id, label, actual }) => ({ id, month: label, actual })),
    [periods],
  );
  const focusData: FocusData = { title, year, unit, plan: targetPerPeriod, better, rows };
  const [pickedPeriodId, setPickedPeriodId] = useState<string>();
  const controlled = selectedPeriodId !== undefined;
  const hasPickedPeriod = pickedPeriodId == null || rows.some(({ id }) => id === pickedPeriodId);
  useEffect(() => {
    if (!hasPickedPeriod) setPickedPeriodId(undefined);
  }, [hasPickedPeriod]);
  const selection = {
    currentPeriodId,
    selectedPeriodId: controlled ? selectedPeriodId : pickedPeriodId,
    onSelectedPeriodChange: (id: string) => {
      if (!controlled) setPickedPeriodId(id);
      onSelectedPeriodChange?.(id);
    },
  };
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
  if (size === 'l') return <FocusDetailed look={look} data={focusData} selection={selection} />;
  return size === 's'
    ? <FocusCompactBeside place="under" look={look} data={focusData} selection={selection} />
    : <FocusBeside place="right" look={look} data={focusData} selection={selection} />;
}
