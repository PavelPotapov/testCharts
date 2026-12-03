import type { ThemeName } from '@chart-lab/charts/theme';
import { TemplateLoadSelect, useTemplateLoadState } from '../TemplateLoadState';
import KpiPreview from './KpiPreview';
import { kpiDatasetIds, kpiKinds, kpiOptions, kpiSizes, type KpiKind } from './options';
import { useKpiSample } from './sample-settings';

function KpiTile({ kind, theme }: { kind: KpiKind; theme: ThemeName }) {
  const { title, href, datasets } = kpiOptions[kind];
  const { loadState, onRetry, onChange } = useTemplateLoadState(href);
  const { sample: { dataset, size, appearance }, setSample } = useKpiSample(kind);
  return (
    <article className="template-example" data-kpi-kind={kind} data-size={size}>
      <h3>{title}</h3>
      <div className="template-plan-options">
        <label className="template-variant">
          <span>Данные</span>
          <select
            aria-label={`${title} — данные`}
            value={dataset}
            onChange={(event) => {
              const next = kpiDatasetIds.find((id) => id === event.target.value);
              if (next) setSample((sample) => ({ ...sample, dataset: next }));
            }}
          >
            {kpiDatasetIds.map((id) => <option key={id} value={id}>{datasets[id]}</option>)}
          </select>
        </label>
        <label className="template-variant">
          <span>Размер</span>
          <select
            aria-label={`${title} — размер`}
            value={size}
            onChange={(event) => {
              const next = kpiSizes.find((size) => size === event.target.value);
              if (next) setSample((sample) => ({ ...sample, size: next }));
            }}
          >
            {kpiSizes.map((size) => <option key={size} value={size}>{size.toUpperCase()}</option>)}
          </select>
        </label>
        <TemplateLoadSelect label={title} loadState={loadState} onChange={onChange} />
      </div>
      <div className="template-sample template-plan-sample" role="region" aria-label={title} tabIndex={0}>
        <KpiPreview
          loadState={loadState}
          onRetry={onRetry}
          kind={kind}
          theme={theme}
          dataset={dataset}
          size={size}
          appearance={appearance}
          onOpen={() => { window.location.hash = href; }}
        />
      </div>
      <div className="template-actions">
        <a href={href} aria-label={`Размеры и настройки шаблона «${title}»`}>Размеры и настройки</a>
      </div>
    </article>
  );
}

export default function TemplateKpis({ theme }: { theme: ThemeName }) {
  return (
    <section className="template-kpis" aria-labelledby="templates-indicators-title">
      <div className="template-kpis-header">
        <div>
          <h2 id="templates-indicators-title">Показатели KPI</h2>
          <p>Две карточки XS (250 × 120 px) с зазором 10 px занимают одну ячейку S (250 × 250 px).</p>
        </div>
        <a href="#templates-kpi">Примеры компоновки KPI</a>
      </div>
      <div className="template-kpi-grid">
        {kpiKinds.map((kind) => <KpiTile key={kind} kind={kind} theme={theme} />)}
      </div>
    </section>
  );
}
