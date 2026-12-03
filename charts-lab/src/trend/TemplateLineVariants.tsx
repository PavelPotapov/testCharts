import { lazy, Suspense } from 'react';
import type { ThemeName } from '@chart-lab/charts/theme';
import { TemplateLoadSelect, useTemplateLoadState } from '../TemplateLoadState';
import { getLineDatasetOptions, lineVariantKinds, lineVariantOptions, lineVariantSizes, type LineVariantKind } from '../line/variant-options';
import { useLineSample } from './sample-settings';

const LineVariantPreview = lazy(() => import('./LineVariantPreview'));

function LineVariantTile({ kind, theme }: { kind: LineVariantKind; theme: ThemeName }) {
  const { id, name, href, settings } = lineVariantOptions[kind];
  const { loadState, onRetry, onChange } = useTemplateLoadState(href);
  const datasetOptions = getLineDatasetOptions(kind);
  const { sample: { dataset, size, cardRadius, look }, setSample } = useLineSample(kind);
  return (
    <div className="template-example" data-size={size} data-variant={id}>
      <h3>{name}</h3>
      <div className="template-plan-options">
        <label className="template-variant">
          <span>Данные</span>
          <select
            aria-label={name + ' — данные'}
            value={dataset}
            onChange={(event) => {
              const next = datasetOptions.find(([dataset]) => dataset === event.target.value)?.[0];
              if (next) setSample((sample) => ({ ...sample, dataset: next }));
            }}
          >
            {datasetOptions.map(([id, label]) => <option key={id} value={id}>{label}</option>)}
          </select>
        </label>
        <label className="template-variant">
          <span>Размер</span>
          <select
            aria-label={name + ' — размер'}
            value={size}
            onChange={(event) => {
              const next = lineVariantSizes.find((size) => size === event.target.value);
              if (next) setSample((sample) => ({ ...sample, size: next }));
            }}
          >
            {lineVariantSizes.map((size) => <option key={size} value={size}>{size.toUpperCase()}</option>)}
          </select>
        </label>
        <TemplateLoadSelect label={name} loadState={loadState} onChange={onChange} />
      </div>
      <div
        className={'template-sample template-plan-sample lv' + (theme === 'dark' ? ' dark' : '')}
        role="region"
        aria-label={name}
        tabIndex={0}
      >
        <Suspense fallback={<p role="status">Загрузка графика…</p>}>
          <LineVariantPreview loadState={loadState} onRetry={onRetry} kind={kind} look={{ ...look, theme }} dataset={dataset} size={size} cardRadius={cardRadius} />
        </Suspense>
      </div>
      <div className="template-actions">
        <a href={href}>{settings}</a>
      </div>
    </div>
  );
}

export default function TemplateLineVariants({ theme }: { theme: ThemeName }) {
  return lineVariantKinds.map((kind) => <LineVariantTile key={kind} kind={kind} theme={theme} />);
}
