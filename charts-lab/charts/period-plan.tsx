import { useEffect, useMemo, useState } from 'react';
import type { ThemeName } from './theme.js';
import { Beside, CompactBeside, Detailed, type FocusData, type FocusLook } from './internal/period-plan-layout.js';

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

export interface PeriodPlanAppearance {
  bandFill: number;
  radius: number;
  muted: number;
  labels: boolean;
}

export const initialPeriodPlanAppearance: PeriodPlanAppearance = {
  bandFill: 64,
  radius: 8,
  muted: 0.28,
  labels: false,
};

export interface PeriodPlanCardProps {
  data: PeriodPlanData;
  size: PeriodPlanSize;
  theme: ThemeName;
  cardRadius?: number;
  appearance?: Partial<PeriodPlanAppearance>;
  selectedPeriodId?: string;
  onSelectedPeriodChange?: (id: string) => void;
}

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
}: PeriodPlanCardProps) {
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
  if (size === 'l') return <Detailed look={look} data={focusData} selection={selection} />;
  return size === 's'
    ? <CompactBeside place="under" look={look} data={focusData} selection={selection} />
    : <Beside place="right" look={look} data={focusData} selection={selection} />;
}
