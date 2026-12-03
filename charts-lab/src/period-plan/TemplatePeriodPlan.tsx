import { usePlanTemplateSamples } from '../planTemplateSamples';
import { TemplateLoadSelect, useTemplateLoadState } from '../TemplateLoadState';
import { PeriodPlanCard, periodPlanSizes } from '@chart-lab/charts/period-plan';
import { periodPlanDemos, periodPlanScenarios } from './demo-data';
import { usePeriodPlanDemo } from './demo-external';

export default function TemplatePeriodPlan() {
  const { loadState, onRetry, onChange } = useTemplateLoadState('#templates-period-plan');
  const { periodPlan: { scenario, size, selection }, setPeriodPlan, periodPlanLook } = usePlanTemplateSamples();
  const { cardRadius, ...appearance } = periodPlanLook;
  const { cardProps, report } = usePeriodPlanDemo(
    periodPlanDemos[scenario],
    selection,
    (selection) => setPeriodPlan((current) => ({ ...current, selection })),
  );
  return (
    <div className="template-example" data-size={size}>
      <h3>Факт по периодам и общий план</h3>
      <div className="template-plan-options">
        <label className="template-variant">
          <span>Данные</span>
          <select
            aria-label="Столбцы — данные"
            value={scenario}
            onChange={(event) => {
              const scenario = periodPlanScenarios.find(([id]) => id === event.target.value)?.[0];
              if (scenario) setPeriodPlan((current) => ({ ...current, scenario, selection: undefined }));
            }}
          >
            {periodPlanScenarios.map(([id, label]) => <option key={id} value={id}>{label}</option>)}
          </select>
        </label>
        <label className="template-variant">
          <span>Размер</span>
          <select
            aria-label="Столбцы — размер"
            value={size}
            onChange={(event) => {
              const size = periodPlanSizes.find((size) => size === event.target.value);
              if (size) setPeriodPlan((current) => ({ ...current, size }));
            }}
          >
            {periodPlanSizes.map((size) => <option key={size} value={size}>{size.toUpperCase()}</option>)}
          </select>
        </label>
        <TemplateLoadSelect label="Факт по периодам и общий план" loadState={loadState} onChange={onChange} />
      </div>
      <div className="template-sample template-plan-sample" role="region" aria-label="График факта и плана" tabIndex={0}>
        <PeriodPlanCard loadState={loadState} onRetry={onRetry} {...cardProps} size={size} cardRadius={cardRadius} appearance={appearance} />
      </div>
      {loadState === 'ready' && report}
      <div className="template-actions">
        <a href="#templates-period-plan">Размеры и настройки столбцов</a>
      </div>
    </div>
  );
}
