import type { ThemeName } from '@chart-lab/charts/theme';
import { initialPeriodPlanAppearance } from './appearance';
import { usePlanTemplateSamples } from '../planTemplateSamples';
import TemplatePeriodPlan from './TemplatePeriodPlan';

const ranges = [
  { key: 'bandFill', label: 'Ширина столбцов', min: 30, max: 90, step: 2, format: (value: number) => value + '%' },
  { key: 'radius', label: 'Скругление', min: 0, max: 12, step: 4, format: (value: number) => value + ' px' },
  { key: 'muted', label: 'Непрозрачность остальных столбцов', min: 0.1, max: 0.6, step: 0.02, format: (value: number) => Math.round(value * 100) + '%' },
] as const;

export default function PeriodPlanDetails({ theme }: { theme: ThemeName }) {
  const { appearance, setAppearance } = usePlanTemplateSamples();
  return (
    <div className="template-period-plan-detail">
      <TemplatePeriodPlan theme={theme}>
        <div className="template-plan-appearance" role="group" aria-label="Внешний вид столбцов">
          {ranges.map(({ key, label, min, max, step, format }) => (
            <label key={key} className="template-plan-range">
              <span>{label}</span>
              <input
                type="range"
                aria-label={label}
                aria-valuetext={format(appearance[key])}
                min={min}
                max={max}
                step={step}
                value={appearance[key]}
                onChange={(event) => {
                  const value = Number(event.target.value);
                  setAppearance((current) => ({ ...current, [key]: value }));
                }}
              />
              <output aria-hidden="true">{format(appearance[key])}</output>
            </label>
          ))}
          <label className="template-plan-checkbox">
            <input
              type="checkbox"
              checked={appearance.labels}
              onChange={(event) => {
                const labels = event.target.checked;
                setAppearance((current) => ({ ...current, labels }));
              }}
            />
            Значения над столбцами
          </label>
          <button type="button" className="template-plan-reset" onClick={() => setAppearance(initialPeriodPlanAppearance)}>
            Сбросить
          </button>
        </div>
      </TemplatePeriodPlan>
    </div>
  );
}
