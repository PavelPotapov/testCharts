import { useState } from 'react';
import type { ThemeName } from '@chart-lab/charts/theme';
import { PlanTemplateDetails, TemplateCardRadius, TemplateCheckbox, TemplateRange, TemplateReset, TemplateSegment, TemplateSizePreviews } from '../PlanTemplateDetails';
import { TemplateCodeExample } from '../TemplateCodeExample';
import { initialPeriodPlanLook, usePlanTemplateSamples } from '../planTemplateSamples';
import { periodPlanData, periodPlanScenarios } from './demo-data';
import { PeriodPlanMonth } from './demo-external';
import exampleSource from './demo-external.tsx?raw';
import { formatPeriodPlanData } from './demo-source';
import { PeriodPlanCard, periodPlanSizes, type PeriodPlanData } from './PeriodPlanCard';

const ranges = [
  { key: 'bandFill', label: 'Ширина столбцов', min: 30, max: 90, step: 2, format: (value: number) => value + '%' },
  { key: 'radius', label: 'Скругление столбцов', min: 0, max: 12, step: 4, format: (value: number) => value + ' px' },
  { key: 'muted', label: 'Непрозрачность остальных столбцов', min: 0.1, max: 0.6, step: 0.02, format: (value: number) => Math.round(value * 100) + '%' },
] as const;

function formatExample(data: PeriodPlanData, selectedPeriodId: string, theme: ThemeName) {
  const initialSelection = selectedPeriodId === data.currentPeriodId ? 'data.currentPeriodId' : JSON.stringify(selectedPeriodId);

  return exampleSource
    .replace("'./PeriodPlanCard'", "'./src/period-plan/PeriodPlanCard'")
    .replace("import { demoSales as data } from './demo-data';", () => `\nconst data = ${formatPeriodPlanData(data)} satisfies PeriodPlanData;`)
    .replace("const theme = 'light';", `const theme = ${JSON.stringify(theme)};`)
    .replace('useState(data.currentPeriodId)', () => `useState(${initialSelection})`)
    .trim();
}

export default function PeriodPlanDetails({ theme }: { theme: ThemeName }) {
  const { periodPlan: { scenario }, setPeriodPlan, periodPlanLook, setPeriodPlanLook } = usePlanTemplateSamples();
  const { cardRadius, ...appearance } = periodPlanLook;
  const data = periodPlanData[scenario];
  const [selectedPeriodId, setSelectedPeriodId] = useState(data.currentPeriodId);
  const selection = { selectedPeriodId, onSelectedPeriodChange: setSelectedPeriodId };
  const selectScenario = (scenario: keyof typeof periodPlanData) => {
    setPeriodPlan((current) => ({ ...current, scenario }));
    setSelectedPeriodId(periodPlanData[scenario].currentPeriodId);
  };

  return (
    <PlanTemplateDetails
      controls={
        <>
          <TemplateSegment
            label="Данные"
            value={scenario}
            options={periodPlanScenarios}
            onChange={(next) => { if (next !== scenario) selectScenario(next); }}
          />
          <PeriodPlanMonth className="template-variant" periods={data.periods} {...selection} />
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
            selectScenario('sales');
            setPeriodPlanLook(initialPeriodPlanLook);
          }} />
        </>
      }
    >
      <TemplateSizePreviews
        sizes={periodPlanSizes}
        render={(size) => (
          <PeriodPlanCard key={scenario} data={data} size={size} theme={theme} cardRadius={cardRadius} appearance={appearance} {...selection} />
        )}
      />
      <TemplateCodeExample title="Пример со своими данными" source={formatExample(data, selectedPeriodId, theme)}>
        <p>
          Передайте стабильный <code>id</code> и подпись каждого месяца. <code>currentPeriodId</code> отмечает отчётный месяц.
          Свойства <code>selectedPeriodId</code> и <code>onSelectedPeriodChange</code> связывают карточку со списком месяцев.
        </p>
        <p>
          В примере поддержки июль показывает 0 обращений. <code>null</code> в сентябре означает пропуск данных.
          Ноябрь и декабрь ещё впереди, поэтому факт за эти месяцы тоже равен <code>null</code>.
        </p>
      </TemplateCodeExample>
    </PlanTemplateDetails>
  );
}
