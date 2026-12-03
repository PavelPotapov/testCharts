import { PlanTemplateDetails, TemplateCardRadius, TemplateCheckbox, TemplateRange, TemplateReset, TemplateSegment, TemplateSizePreviews } from '../PlanTemplateDetails';
import { TemplateLoadSegment, useTemplateLoadState } from '../TemplateLoadState';
import { TemplateCodeExample } from '../TemplateCodeExample';
import { initialPeriodPlanLook, usePlanTemplateSamples } from '../planTemplateSamples';
import { periodPlanDemos, periodPlanScenarios } from './demo-data';
import { usePeriodPlanDemo } from './demo-external';
import { formatPeriodPlanExample } from './demo-source';
import { PeriodPlanCard, periodPlanSizes } from '@chart-lab/charts/period-plan';

const ranges = [
  { key: 'bandFill', label: 'Ширина столбцов', min: 30, max: 90, step: 2, format: (value: number) => value + '%' },
  { key: 'radius', label: 'Скругление столбцов', min: 0, max: 12, step: 4, format: (value: number) => value + ' px' },
  { key: 'muted', label: 'Непрозрачность остальных столбцов', min: 0.1, max: 0.6, step: 0.02, format: (value: number) => Math.round(value * 100) + '%' },
] as const;

export default function PeriodPlanDetails() {
  const { loadState, onRetry, onChange } = useTemplateLoadState('#templates-period-plan');
  const { periodPlan: { scenario, size, selection }, setPeriodPlan, periodPlanLook, setPeriodPlanLook } = usePlanTemplateSamples();
  const { cardRadius, ...appearance } = periodPlanLook;
  const demo = periodPlanDemos[scenario];
  const { cardProps, report } = usePeriodPlanDemo(
    demo,
    selection,
    (selection) => setPeriodPlan((current) => ({ ...current, selection })),
  );
  const selectScenario = (scenario: keyof typeof periodPlanDemos) => {
    setPeriodPlan((current) => ({ ...current, scenario, selection: undefined }));
  };

  return (
    <PlanTemplateDetails
      controls={
        <>
          <TemplateLoadSegment loadState={loadState} onChange={onChange} />
          <TemplateSegment
            label="Данные"
            value={scenario}
            options={periodPlanScenarios}
            onChange={(next) => { if (next !== scenario) selectScenario(next); }}
          />
          <label className="template-variant">
            <span>Выбранный период</span>
            <select
              disabled={loadState !== 'ready'}
              value={cardProps.selectedPeriodId}
              onChange={(event) => cardProps.onSelectedPeriodChange(event.target.value)}
            >
              {cardProps.data.periods.map(({ id, label, fullLabel }) => (
                <option key={id} value={id}>{fullLabel ?? label}</option>
              ))}
            </select>
          </label>
          <TemplateCardRadius
            value={cardRadius}
            onChange={(cardRadius) => setPeriodPlanLook((current) => ({ ...current, cardRadius }))}
          />
          {ranges.map(({ key, ...range }) => (
            <TemplateRange
              key={key}
              {...range}
              value={appearance[key]}
              onChange={(value) => setPeriodPlanLook((current) => ({ ...current, [key]: value }))}
            />
          ))}
          <TemplateCheckbox
            label="Значения над столбцами"
            checked={appearance.labels}
            onChange={(labels) => setPeriodPlanLook((current) => ({ ...current, labels }))}
          />
          <TemplateReset onReset={() => {
            onChange('ready');
            selectScenario('sales');
            setPeriodPlanLook(initialPeriodPlanLook);
          }} />
        </>
      }
    >
      <TemplateSizePreviews
        sizes={periodPlanSizes}
        render={(size) => (
          <PeriodPlanCard loadState={loadState} onRetry={onRetry} {...cardProps} size={size} cardRadius={cardRadius} appearance={appearance} />
        )}
      />
      {loadState === 'ready' && report}
      <TemplateCodeExample
        title="Пример со своими данными"
        source={formatPeriodPlanExample(demo, { size, selection, cardRadius, appearance })}
      >
        <p>
          Выбор года или недели в <code>headerSelect</code> меняет факты и план во всех размерах.
          У каждого периода свой стабильный <code>id</code>, короткая подпись <code>label</code> и полная подпись <code>fullLabel</code>.
          Свойство <code>currentPeriodId</code> отмечает отчётный период, а <code>selectedPeriodId</code> связывает карточку со списком.
          Кнопка <code>action</code> открывает отчёт с фактом и планом за выбранный период.
        </p>
        <p>
          В обращениях 24 ноября показано 0 обработанных заявок, а <code>null</code> 18 ноября означает пропуск данных.
          Факт за дни 26–29 ноября тоже равен <code>null</code>, поскольку они идут после отчётного дня.
        </p>
      </TemplateCodeExample>
    </PlanTemplateDetails>
  );
}
