import { Suspense } from 'react';
import type { ThemeName } from '@chart-lab/charts/theme';
import { TemplateLoadSegment, useTemplateLoadState } from '../TemplateLoadState';
import {
  PlanTemplateDetails,
  TemplateCardRadius,
  TemplateRange,
  TemplateReset,
  TemplateSegment,
  TemplateSizePreviews,
} from '../PlanTemplateDetails';
import { compositionSamples } from './demo-data';
import { compositionPartLimit } from './data';
import { compositionRingLayouts } from './ring-layout';
import { compositionScenarios, sizesForComposition, initialCompositionSample, useCompositionSample } from './sample-settings';
import { compositionViews, type CompositionKind } from './views';
import { CompositionPreview } from './CompositionPreview';

const precisionOptions = [[0, '45%'], [1, '45,4%']] as const;

function CompositionDetails({ theme, kind }: { theme: ThemeName; kind: CompositionKind }) {
  const { loadState, onRetry, onChange } = useTemplateLoadState(compositionViews[kind].href);
  const { sample: { scenario, digits, maxParts, cardRadius, layout }, setSample } = useCompositionSample(kind);
  const data = compositionSamples[scenario];
  return (
    <PlanTemplateDetails
      controls={
        <>
          <TemplateLoadSegment loadState={loadState} onChange={onChange} />
          {kind === 'ring' && (
            <TemplateSegment
              label="Компоновка"
              options={compositionRingLayouts}
              value={layout}
              onChange={(layout) => setSample((sample) => ({ ...sample, layout }))}
            />
          )}
          <TemplateSegment
            label="Данные"
            value={scenario}
            options={compositionScenarios}
            onChange={(scenario) => setSample((sample) => ({ ...sample, scenario }))}
          />
          <TemplateSegment
            label="Проценты"
            value={digits}
            options={precisionOptions}
            onChange={(digits) => setSample((sample) => ({ ...sample, digits }))}
          />
          <TemplateRange
            label="Максимум частей с «Прочим»"
            value={maxParts}
            min={compositionPartLimit.min}
            max={compositionPartLimit.max}
            step={1}
            format={String}
            onChange={(maxParts) => setSample((sample) => ({ ...sample, maxParts }))}
          />
          <TemplateCardRadius
            value={cardRadius}
            onChange={(cardRadius) => setSample((sample) => ({ ...sample, cardRadius }))}
          />
          <TemplateReset onReset={() => {
            onChange('ready');
            setSample((sample) => ({ ...initialCompositionSample, size: sample.size }));
          }} />
        </>
      }
    >
      <Suspense fallback={<p role="status">Загрузка графика…</p>}>
        <TemplateSizePreviews
          sizes={sizesForComposition(kind)}
          render={(size) => (
            <CompositionPreview
              kind={kind}
              layout={layout}
              scenario={scenario}
              loadState={loadState}
              onRetry={onRetry}
              key={scenario}
              data={data}
              size={size}
              theme={theme}
              digits={digits}
              maxParts={maxParts}
              cardRadius={cardRadius}
            />
          )}
        />
      </Suspense>
    </PlanTemplateDetails>
  );
}

export function RingDetails({ theme }: { theme: ThemeName }) {
  return <CompositionDetails theme={theme} kind="ring" />;
}

export function BarsDetails({ theme }: { theme: ThemeName }) {
  return <CompositionDetails theme={theme} kind="bars" />;
}

export function MosaicDetails({ theme }: { theme: ThemeName }) {
  return <CompositionDetails theme={theme} kind="mosaic" />;
}
