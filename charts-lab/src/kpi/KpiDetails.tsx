import type { ThemeName } from '@chart-lab/charts/theme';
import { TemplateLoadSegment, useTemplateLoadState } from '../TemplateLoadState';
import {
  PlanTemplateDetails,
  TemplateCardRadius,
  TemplateCheckbox,
  TemplateRange,
  TemplateReset,
  TemplateSegment,
  TemplateSizePreviews,
} from '../PlanTemplateDetails';
import KpiPreview from './KpiPreview';
import { kpiDatasetIds, kpiOptions, kpiSizes, type KpiAppearance, type KpiKind } from './options';
import { initialKpiSample, useKpiSample } from './sample-settings';

const deltaViews = [
  ['plain', 'Изменение в подписи'],
  ['bars', 'Было и стало'],
  ['delta', 'Изменение крупно'],
] as const;

const formatPercent = (value: number) => `${Math.round(value * 100)}%`;

export default function KpiDetails({ kind, theme }: { kind: KpiKind; theme: ThemeName }) {
  const { intro, datasets } = kpiOptions[kind];
  const { loadState, onRetry, onChange } = useTemplateLoadState(kpiOptions[kind].href);
  const { sample: { dataset, appearance }, setSample } = useKpiSample(kind);
  const setAppearance = (changes: Partial<KpiAppearance>) => setSample((sample) => ({
    ...sample,
    appearance: { ...sample.appearance, ...changes },
  }));

  return (
    <PlanTemplateDetails
      className="template-kpi-detail"
      intro={intro}
      controls={
        <>
          <TemplateLoadSegment loadState={loadState} onChange={onChange} />
          <TemplateSegment
            label="Данные"
            value={dataset}
            options={kpiDatasetIds.map((id) => [id, datasets[id]] as const)}
            onChange={(dataset) => setSample((sample) => ({ ...sample, dataset }))}
          />
          <TemplateCardRadius value={appearance.cardRadius} onChange={(cardRadius) => setAppearance({ cardRadius })} />
          <TemplateRange
            label="Свечение"
            value={appearance.glow}
            min={0}
            max={1}
            step={0.05}
            format={formatPercent}
            onChange={(glow) => setAppearance({ glow })}
          />
          {kind === 'number' && (
            <TemplateCheckbox
              label="Крупное число в S"
              checked={appearance.noChart === 'big'}
              onChange={(checked) => setAppearance({ noChart: checked ? 'big' : 'plain' })}
            />
          )}
          {kind === 'delta' && (
            <TemplateSegment
              label="Сравнение в S"
              options={deltaViews}
              value={appearance.noChart === 'big' ? 'plain' : appearance.noChart}
              onChange={(noChart) => setAppearance({ noChart })}
            />
          )}
          {kind === 'spark' && (
            <>
              <TemplateRange
                label="Заливка под линией"
                value={appearance.fill}
                min={0}
                max={0.8}
                step={0.05}
                format={formatPercent}
                onChange={(fill) => setAppearance({ fill })}
              />
              <TemplateRange
                label="Свечение точки в S"
                value={appearance.pointGlow}
                min={0}
                max={1}
                step={0.05}
                format={formatPercent}
                onChange={(pointGlow) => setAppearance({ pointGlow })}
              />
            </>
          )}
          {kind === 'progress' && (
            <TemplateCheckbox
              label="Отметка планового темпа"
              checked={appearance.showExpected}
              onChange={(showExpected) => setAppearance({ showExpected })}
            />
          )}
          <TemplateReset onReset={() => {
            onChange('ready');
            setSample((sample) => ({ ...initialKpiSample, size: sample.size }));
          }} />
        </>
      }
    >
      <TemplateSizePreviews
        sizes={kpiSizes}
        render={(size) => <KpiPreview loadState={loadState} onRetry={onRetry} kind={kind} theme={theme} dataset={dataset} size={size} appearance={appearance} />}
      />
    </PlanTemplateDetails>
  );
}
