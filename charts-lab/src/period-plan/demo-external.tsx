import { useId, useRef, useState } from 'react';
import { PeriodPlanCard, type PeriodPlanCardProps, type PeriodPlanData } from '@chart-lab/charts/period-plan';
import { periodPlanDemos } from './demo-data';

type Dataset = { value: string; label: string; data: PeriodPlanData };

export interface PeriodPlanDemo {
  selectLabel: string;
  datasets: readonly [Dataset, ...Dataset[]];
}

export interface PeriodPlanDemoSelection {
  value: string;
  periodId?: string;
}

const number = new Intl.NumberFormat('ru-RU');

export function usePeriodPlanDemo(
  demo: PeriodPlanDemo,
  selection: PeriodPlanDemoSelection | undefined,
  onSelectionChange: (selection: PeriodPlanDemoSelection) => void,
) {
  const { data, value } = demo.datasets.find((dataset) => dataset.value === selection?.value) ?? demo.datasets[0];
  const period = data.periods.find(({ id }) => id === selection?.periodId)
    ?? data.periods.find(({ id }) => id === data.currentPeriodId);
  const selectedPeriodId = period?.id ?? data.currentPeriodId;
  const headingId = useId();
  const dialog = useRef<HTMLDialogElement>(null);
  const formatMetric = (metric: number) => `${number.format(metric)}\u00a0${data.unit}`;
  const cardProps = {
    data,
    selectedPeriodId,
    onSelectedPeriodChange: (periodId: string) => onSelectionChange({ value, periodId }),
    headerSelect: {
      label: demo.selectLabel,
      value,
      options: demo.datasets.map(({ value, label }) => ({ value, label })),
      onChange: (value: string) => onSelectionChange({ value }),
    },
    action: {
      label: `Открыть отчёт «${data.title}»`,
      onClick: () => dialog.current?.showModal(),
    },
  } satisfies Omit<PeriodPlanCardProps, 'size'>;

  const report = (
    <dialog
      ref={dialog}
      aria-labelledby={headingId}
      style={{
        color: 'var(--text-primary, CanvasText)',
        background: 'var(--surface-solid-card, Canvas)',
        border: '1px solid var(--outline-solid-secondary, GrayText)',
        borderRadius: 12,
        padding: 20,
      }}
    >
      <h2 id={headingId}>{data.title}</h2>
      <p>{period?.fullLabel ?? period?.label ?? data.periodLabel}</p>
      <dl>
        <dt>Факт</dt>
        <dd>{period?.actual == null ? 'Данных нет' : formatMetric(period.actual)}</dd>
        <dt>План</dt>
        <dd>{formatMetric(data.targetPerPeriod)}</dd>
      </dl>
      <button type="button" onClick={() => dialog.current?.close()}>Закрыть отчёт</button>
    </dialog>
  );
  return { cardProps, report };
}

type ExampleProps = Pick<PeriodPlanCardProps, 'cardRadius' | 'appearance'> & {
  demo?: PeriodPlanDemo;
  size?: PeriodPlanCardProps['size'];
  initialSelection?: PeriodPlanDemoSelection;
};

export function PeriodPlanExample({
  demo = periodPlanDemos.sales,
  size = 'm',
  initialSelection,
  cardRadius,
  appearance,
}: ExampleProps) {
  const [selection, setSelection] = useState(initialSelection);
  const { cardProps, report } = usePeriodPlanDemo(demo, selection, setSelection);
  return (
    <>
      <PeriodPlanCard {...cardProps} size={size} cardRadius={cardRadius} appearance={appearance} />
      {report}
    </>
  );
}
