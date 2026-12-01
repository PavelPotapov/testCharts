import type { ThemeName } from '@chart-lab/charts/theme';
import { PlanTemplateDetails, TemplateCheckbox, TemplateRange, TemplateReset, TemplateSegment, TemplateSizePreviews } from '../PlanTemplateDetails';
import { usePlanTemplateSamples } from '../planTemplateSamples';
import { initialPeriodPlanAppearance } from './appearance';
import { periodPlanData, periodPlanScenarios } from './demo-data';
import { PeriodPlanCard, periodPlanSizes } from './PeriodPlanCard';

const ranges = [
  { key: 'bandFill', label: 'Ширина столбцов', min: 30, max: 90, step: 2, format: (value: number) => value + '%' },
  { key: 'radius', label: 'Скругление', min: 0, max: 12, step: 4, format: (value: number) => value + ' px' },
  { key: 'muted', label: 'Непрозрачность остальных столбцов', min: 0.1, max: 0.6, step: 0.02, format: (value: number) => Math.round(value * 100) + '%' },
] as const;

export default function PeriodPlanDetails({ theme }: { theme: ThemeName }) {
  const { periodPlan: { scenario }, setPeriodPlan, appearance, setAppearance } = usePlanTemplateSamples();
  const data = periodPlanData[scenario];
  return (
    <PlanTemplateDetails
      controls={
        <>
          <TemplateSegment
            label="Данные"
            value={scenario}
            options={periodPlanScenarios}
            onChange={(scenario) => setPeriodPlan((current) => ({ ...current, scenario }))}
          />
          {ranges.map(({ key, ...range }) => (
            <TemplateRange
              key={key}
              {...range}
              value={appearance[key]}
              onChange={(value) => setAppearance((current) => ({ ...current, [key]: value }))}
            />
          ))}
          <TemplateCheckbox
            label="Значения над столбцами"
            checked={appearance.labels}
            onChange={(labels) => setAppearance((current) => ({ ...current, labels }))}
          />
          <TemplateReset onReset={() => {
            setPeriodPlan((current) => ({ ...current, scenario: 'sales' }));
            setAppearance(initialPeriodPlanAppearance);
          }} />
        </>
      }
    >
      <TemplateSizePreviews
        sizes={periodPlanSizes}
        render={(size) => <PeriodPlanCard key={scenario} data={data} size={size} theme={theme} appearance={appearance} />}
      />
    </PlanTemplateDetails>
  );
}
