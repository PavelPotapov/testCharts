import { useState } from 'react';
import { PeriodPlanCard, type PeriodPlanData } from '@chart-lab/charts/period-plan';
import { demoSales as data } from './demo-data';

const theme = 'light';

export function PeriodPlanMonth({ periods, selectedPeriodId, onSelectedPeriodChange, className }: {
  periods: PeriodPlanData['periods'];
  selectedPeriodId: string;
  onSelectedPeriodChange: (id: string) => void;
  className?: string;
}) {
  return (
    <label className={className}>
      <span>Выбранный месяц</span>
      <select value={selectedPeriodId} onChange={(event) => onSelectedPeriodChange(event.target.value)}>
        {periods.map(({ id, label }) => <option key={id} value={id}>{label}</option>)}
      </select>
    </label>
  );
}

export function PeriodPlanExample() {
  const [selectedPeriodId, setSelectedPeriodId] = useState(data.currentPeriodId);
  const selection = { selectedPeriodId, onSelectedPeriodChange: setSelectedPeriodId };

  return (
    <>
      <PeriodPlanMonth periods={data.periods} {...selection} />
      <PeriodPlanCard data={data} size="m" theme={theme} {...selection} />
    </>
  );
}
