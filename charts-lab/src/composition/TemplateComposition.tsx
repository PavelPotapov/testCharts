import { Suspense } from 'react';
import type { ThemeName } from '@chart-lab/charts/theme';
import { compositionSamples } from './demo-data';
import { compositionScenarios, compositionSizes, useCompositionSample } from './sample-settings';
import { compositionViews, type CompositionKind } from './views';

const compositionKinds = Object.keys(compositionViews) as CompositionKind[];

function CompositionTile({ theme, kind }: { theme: ThemeName; kind: CompositionKind }) {
  const { title, href, settings, Card } = compositionViews[kind];
  const { sample: { scenario, size, digits, maxParts, cardRadius }, setSample } = useCompositionSample(kind);
  return (
    <div className="template-example" data-size={size}>
      <h3>{title}</h3>
      <div className="template-plan-options">
        <label className="template-variant">
          <span>Данные</span>
          <select
            aria-label={title + ' — данные'}
            value={scenario}
            onChange={(event) => {
              const scenario = compositionScenarios.find(([id]) => id === event.target.value)?.[0];
              if (scenario) setSample((sample) => ({ ...sample, scenario }));
            }}
          >
            {compositionScenarios.map(([id, title]) => <option key={id} value={id}>{title}</option>)}
          </select>
        </label>
        <label className="template-variant">
          <span>Размер</span>
          <select
            aria-label={title + ' — размер'}
            value={size}
            onChange={(event) => {
              const size = compositionSizes.find((size) => size === event.target.value);
              if (size) setSample((sample) => ({ ...sample, size }));
            }}
          >
            {compositionSizes.map((size) => <option key={size} value={size}>{size.toUpperCase()}</option>)}
          </select>
        </label>
      </div>
      <div className="template-sample template-plan-sample" role="region" aria-label={title} tabIndex={0}>
        <Suspense fallback={<p role="status">Загрузка графика…</p>}>
          <Card
            key={scenario}
            data={compositionSamples[scenario]}
            size={size}
            theme={theme}
            digits={digits}
            maxParts={maxParts}
            cardRadius={cardRadius}
          />
        </Suspense>
      </div>
      <div className="template-actions">
        <a href={href}>{settings}</a>
      </div>
    </div>
  );
}

export default function TemplateComposition({ theme }: { theme: ThemeName }) {
  return (
    <div className="template-plan-grid">
      {compositionKinds.map((kind) => <CompositionTile key={kind} theme={theme} kind={kind} />)}
    </div>
  );
}
