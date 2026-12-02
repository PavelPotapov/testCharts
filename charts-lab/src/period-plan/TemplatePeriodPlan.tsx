import type { ThemeName } from '@chart-lab/charts/theme';
import { usePlanTemplateSamples } from '../planTemplateSamples';
import { PeriodPlanCard, periodPlanSizes } from '@chart-lab/charts/period-plan';
import { periodPlanData, periodPlanScenarios } from './demo-data';

export default function TemplatePeriodPlan({ theme }: { theme: ThemeName }) {
  const { periodPlan: { scenario, size }, setPeriodPlan, periodPlanLook } = usePlanTemplateSamples();
  const { cardRadius, ...appearance } = periodPlanLook;
  return (
    <div className="template-example" data-size={size}>
      <h3>Факт по месяцам и общий план</h3>
      <div className="template-plan-options">
        <label className="template-variant">
          <span>Данные</span>
          <select
            aria-label="Столбцы — данные"
            value={scenario}
            onChange={(event) => {
              const scenario = periodPlanScenarios.find(([id]) => id === event.target.value)?.[0];
              if (scenario) setPeriodPlan((current) => ({ ...current, scenario }));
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
      </div>
      <div className="template-sample template-plan-sample" role="region" aria-label="График факта и плана" tabIndex={0}>
        <PeriodPlanCard key={scenario} data={periodPlanData[scenario]} size={size} theme={theme} cardRadius={cardRadius} appearance={appearance} />
      </div>
      <div className="template-actions">
        <a href="#templates-period-plan">Размеры и настройки столбцов</a>
      </div>
    </div>
  );
}
