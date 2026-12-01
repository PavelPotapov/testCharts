import type { ThemeName } from '@chart-lab/charts/theme';
import { usePlanTemplateSamples } from '../planTemplateSamples';
import { areaScenarios, variants } from './focus';
import './area.css';

export default function TemplateArea({ theme }: { theme: ThemeName }) {
  const { area, setArea, areaLook, setAreaLook } = usePlanTemplateSamples();
  const { id, Card, slots } = variants.find(({ id }) => id === area.variant) ?? variants[0];
  const look = { ...areaLook, theme };
  return (
    <div className="template-example template-area-example" data-size={area.size}>
      <h3>Области</h3>
      <div className="template-plan-options template-area-options">
        <label className="template-variant">
          <span>Вариант</span>
          <select
            aria-label="Области — вариант"
            value={id}
            onChange={(event) => {
              const next = variants.find(({ id }) => id === event.target.value);
              if (!next) return;
              const size = next.slots.find((slot) => slot === area.size) ?? next.slots[next.slots.length - 1];
              setArea({ ...area, variant: next.id, size });
            }}
          >
            {variants.map(({ id, name }) => <option key={id} value={id}>{name}</option>)}
          </select>
        </label>
        <label className="template-variant">
          <span>Данные</span>
          <select
            aria-label="Области — данные"
            value={look.data}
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
              const size = slots.find((slot) => slot === event.target.value);
              if (size) setArea({ ...area, size });
            }}
          >
            {slots.map((size) => <option key={size} value={size}>{size.toUpperCase()}</option>)}
          </select>
        </label>
      </div>
      <div
        className={'template-sample template-plan-sample av' + (theme === 'dark' ? ' dark' : '')}
        role="region"
        aria-label="График с областями"
        tabIndex={0}
      >
        <Card key={id} look={look} slot={area.size} />
      </div>
      <div className="template-actions">
        <a href="#templates-area">Размеры и настройки областей</a>
      </div>
    </div>
  );
}
