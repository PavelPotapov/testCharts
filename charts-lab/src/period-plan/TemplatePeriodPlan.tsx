import type { ReactNode } from 'react';
import type { ThemeName } from '@chart-lab/charts/theme';
import { usePlanTemplateSamples } from '../planTemplateSamples';
import { PeriodPlanCard } from './PeriodPlanCard';
import { demoSales, demoSupport } from './demo-data';

export default function TemplatePeriodPlan({ theme, gallery, children }: {
  theme: ThemeName;
  gallery?: boolean;
  children?: ReactNode;
}) {
  const { periodPlan: { scenario, size }, setPeriodPlan, appearance } = usePlanTemplateSamples();
  const data = scenario === 'sales' ? demoSales : demoSupport;
  return (
    <div className="template-example" data-size={size}>
      {gallery && <h3>Факт по месяцам и общий план</h3>}
      <div className="template-plan-options">
        <label className="template-variant">
          <span>Данные</span>
          <select
            aria-label="Столбцы — данные"
            value={scenario}
            onChange={(event) => {
              const scenario = event.target.value === 'support' ? 'support' : 'sales';
              setPeriodPlan({ scenario, size });
            }}
          >
            <option value="sales">Продажи</option>
            <option value="support">Обращения поддержки</option>
          </select>
        </label>
        <label className="template-variant">
          <span>Размер</span>
          <select
            aria-label="Столбцы — размер"
            value={size}
            onChange={(event) => {
              const size = event.target.value === 'm' ? 'm' : 's';
              setPeriodPlan({ scenario, size });
            }}
          >
            <option value="s">S</option>
            <option value="m">M</option>
          </select>
        </label>
      </div>
      {children}
      <div className="template-sample template-plan-sample" role="region" aria-label="График факта и плана" tabIndex={0}>
        <PeriodPlanCard key={scenario} data={data} size={size} theme={theme} appearance={appearance} />
      </div>
      {gallery && (
        <div className="template-actions">
          <a href="#templates-period-plan">Размеры и настройки столбцов</a>
        </div>
      )}
    </div>
  );
}
