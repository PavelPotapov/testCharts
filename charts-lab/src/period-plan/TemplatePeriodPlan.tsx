import { useState } from 'react';
import type { ThemeName } from '@chart-lab/charts/theme';
import { PeriodPlanCard, type PeriodPlanSize } from './PeriodPlanCard';
import { demoSales, demoSupport } from './demo-data';

export default function TemplatePeriodPlan({ theme }: { theme: ThemeName }) {
  const [scenario, setScenario] = useState<'sales' | 'support'>('sales');
  const [size, setSize] = useState<PeriodPlanSize>('s');
  const data = scenario === 'sales' ? demoSales : demoSupport;
  return (
    <div className="template-example">
      <h3>Факт по месяцам и общий план</h3>
      <div className="template-plan-options">
        <label className="template-variant">
          <span>Данные</span>
          <select value={scenario} onChange={(event) => setScenario(event.target.value === 'support' ? 'support' : 'sales')}>
            <option value="sales">Продажи</option>
            <option value="support">Обращения поддержки</option>
          </select>
        </label>
        <label className="template-variant">
          <span>Размер</span>
          <select value={size} onChange={(event) => setSize(event.target.value === 'm' ? 'm' : 's')}>
            <option value="s">S</option>
            <option value="m">M</option>
          </select>
        </label>
      </div>
      <div className="template-sample template-plan-sample" role="region" aria-label="График факта и плана" tabIndex={0}>
        <PeriodPlanCard key={scenario} data={data} size={size} theme={theme} />
      </div>
    </div>
  );
}
