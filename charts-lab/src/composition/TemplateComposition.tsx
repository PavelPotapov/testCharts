import { Suspense } from 'react';
import type { ThemeName } from '@chart-lab/charts/theme';
import { compositionSamples } from './demo-data';
import { compositionScenarios, compositionSizes, useCompositionSample } from './sample-settings';
import { compositionViews } from './views';

export default function TemplateComposition({ theme, openPie }: { theme: ThemeName; openPie: () => void }) {
  const { sample: { scenario, size, digits, maxParts }, setSample } = useCompositionSample();
  const data = compositionSamples[scenario];
  return (
    <>
      <div className="template-plan-options template-composition-options">
        <label className="template-variant">
          <span>Данные</span>
          <select
            aria-label="Состав целого — данные"
            value={scenario}
            onChange={(event) => {
              const next = compositionScenarios.find(([id]) => id === event.target.value);
              if (next) setSample((sample) => ({ ...sample, scenario: next[0] }));
            }}
          >
            {compositionScenarios.map(([id, title]) => <option key={id} value={id}>{title}</option>)}
          </select>
        </label>
        <label className="template-variant">
          <span>Размер</span>
          <select
            aria-label="Состав целого — размер"
            value={size}
            onChange={(event) => {
              const next = compositionSizes.find((size) => size === event.target.value);
              if (next) setSample((sample) => ({ ...sample, size: next }));
            }}
          >
            {compositionSizes.map((size) => <option key={size} value={size}>{size.toUpperCase()}</option>)}
          </select>
        </label>
      </div>
      <div className="template-plan-grid">
        {Object.entries(compositionViews).map(([kind, { title, href, settings, Card }]) => (
          <div className="template-example" key={kind} data-size={size}>
            <h3>{title}</h3>
            <div className="template-sample template-plan-sample" role="region" aria-label={title} tabIndex={0}>
              <Suspense fallback={<p role="status">Загрузка графика…</p>}>
                <Card key={scenario} data={data} size={size} theme={theme} digits={digits} maxParts={maxParts} />
              </Suspense>
            </div>
            <div className="template-actions template-composition-actions">
              <a href={href}>{settings}</a>
              {kind === 'ring' ? (
                <button type="button" className="template-text-button" onClick={openPie}>Кольцо в лаборатории</button>
              ) : (
                <a href="#templates-shares">Примеры оформления долей</a>
              )}
            </div>
          </div>
        ))}
      </div>
    </>
  );
}
