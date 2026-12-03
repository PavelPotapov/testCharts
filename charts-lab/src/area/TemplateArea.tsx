import type { ThemeName } from '@chart-lab/charts/theme';
import { TemplateLoadSelect, useTemplateLoadState } from '../TemplateLoadState';
import { usePlanTemplateSamples } from '../planTemplateSamples';
import { areaSizes } from './AreaPlanCard';
import { areaScenarios } from './demo-data';
import { AreaDemoCard, areaVariants } from './focus';
import './area.css';

export default function TemplateArea({ theme }: { theme: ThemeName }) {
  const { loadState, onRetry, onChange } = useTemplateLoadState('#templates-area');
  const { area, setArea, areaLook, setAreaLook } = usePlanTemplateSamples();
  const { data: scenario, cardRadius, ...appearance } = areaLook;
  return (
    <div className="template-example template-area-example" data-size={area.size}>
      <h3>Области</h3>
      <div className="template-plan-options template-area-options">
        <label className="template-variant">
          <span>Вариант</span>
          <select
            aria-label="Области — вариант"
            value={area.variant}
            onChange={(event) => {
              const next = areaVariants.find(({ id }) => id === event.target.value);
              if (next) setArea((current) => ({ ...current, variant: next.id }));
            }}
          >
            {areaVariants.map(({ id, name }) => <option key={id} value={id}>{name}</option>)}
          </select>
        </label>
        <label className="template-variant">
          <span>Данные</span>
          <select
            aria-label="Области — данные"
            value={scenario}
            onChange={(event) => {
              const data = areaScenarios.find(([id]) => id === event.target.value)?.[0];
              if (data) setAreaLook((current) => ({ ...current, data }));
            }}
          >
            {areaScenarios.map(([id, name]) => <option key={id} value={id}>{name}</option>)}
          </select>
        </label>
        <label className="template-variant">
          <span>Размер</span>
          <select
            aria-label="Области — размер"
            value={area.size}
            onChange={(event) => {
              const size = areaSizes.find((size) => size === event.target.value);
              if (size) setArea((current) => ({ ...current, size }));
            }}
          >
            {areaSizes.map((size) => <option key={size} value={size}>{size.toUpperCase()}</option>)}
          </select>
        </label>
        <TemplateLoadSelect label="Области" loadState={loadState} onChange={onChange} />
      </div>
      <div
        className={'template-sample template-plan-sample av' + (theme === 'dark' ? ' dark' : '')}
        role="region"
        aria-label="График с областями"
        tabIndex={0}
      >
        <AreaDemoCard loadState={loadState} onRetry={onRetry} variant={area.variant} scenario={scenario} size={area.size} theme={theme} cardRadius={cardRadius} appearance={appearance} />
      </div>
      <div className="template-actions">
        <a href="#templates-area">Размеры и настройки областей</a>
      </div>
    </div>
  );
}
