import { useEffect, useMemo, useState } from 'react';
import { Beside, CompactBeside, Detailed, PeriodPlanState, type FocusData, type FocusLook } from './internal/period-plan-layout.js';
import type { ChartLoadProps } from './internal/chart-card-state.js';

export interface PeriodPlanPeriod {
  id: string;
  label: string;
  fullLabel?: string;
  actual: number | null;
}

export interface PeriodPlanData {
  title: string;
  periodLabel?: string;
  unit: string;
  targetPerPeriod: number;
  currentPeriodId: string;
  /** Периоды идут в порядке отображения и сравнения. */
  periods: readonly PeriodPlanPeriod[];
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

export interface PeriodPlanHeaderSelect {
  label: string;
  value: string;
  options: readonly { value: string; label: string }[];
  onChange: (value: string) => void;
}

export interface PeriodPlanAction {
  label: string;
  onClick: () => void;
}

export interface PeriodPlanCardProps extends ChartLoadProps {
  data: PeriodPlanData;
  size: PeriodPlanSize;
  headerSelect?: PeriodPlanHeaderSelect;
  action?: PeriodPlanAction;
  cardRadius?: number;
  appearance?: Partial<PeriodPlanAppearance>;
  selectedPeriodId?: string;
  onSelectedPeriodChange?: (id: string) => void;
}

export function PeriodPlanCard({ loadState = 'ready', onRetry, ...props }: PeriodPlanCardProps) {
  if (loadState === 'ready') return <ReadyPeriodPlanCard {...props} />;
  const { data, size, action, cardRadius, headerSelect, selectedPeriodId } = props;
  const period = headerSelect?.options.find(({ value }) => value === headerSelect.value)?.label ?? data.periodLabel;
  const selected = data.periods.find(({ id }) => id === (selectedPeriodId ?? data.currentPeriodId));
  const tableRows = selected?.actual != null ? (data.targetPerPeriod === 0 ? 3 : 4) : 2;
  return <PeriodPlanState title={data.title} size={size} action={action} cardRadius={cardRadius} period={period} headerSelect={Boolean(headerSelect)} tableRows={tableRows} loadState={loadState} onRetry={onRetry} />;
}

function ReadyPeriodPlanCard({
  data,
  size,
  headerSelect,
  action,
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
  const { title, periodLabel, unit, targetPerPeriod, currentPeriodId, periods, better } = data;
  const rows = useMemo(
    () => periods.map(({ id, label, fullLabel, actual }) => ({ id, label, fullLabel: fullLabel ?? label, actual })),
    [periods],
  );
  const focusData: FocusData = { title, periodLabel, unit, plan: targetPerPeriod, better, rows, categoryKey: 'label' };
  const [picked, setPicked] = useState<{ scope: string | undefined; id: string }>();
  const scope = headerSelect?.value;
  const controlled = selectedPeriodId !== undefined;
  const hasPickedPeriod = picked != null && picked.scope === scope && rows.some(({ id }) => id === picked.id);
  useEffect(() => {
    if (picked && !hasPickedPeriod) setPicked(undefined);
  }, [picked, hasPickedPeriod]);
  const selection = {
    currentPeriodId,
    selectedPeriodId: controlled ? selectedPeriodId : hasPickedPeriod ? picked.id : undefined,
    onSelectedPeriodChange: (id: string) => {
      if (!controlled) setPicked({ scope, id });
      onSelectedPeriodChange?.(id);
    },
  };
  const look: FocusLook = {
    button: 'beside',
    foot: 'progress',
    plan: 'above',
    labels,
    current: 'bold',
    headerSelect,
    action,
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
