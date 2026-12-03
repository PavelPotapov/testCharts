import type { ThemeName } from '@chart-lab/charts/theme';
import { TemplateLoadSegment, useTemplateLoadState } from '../TemplateLoadState';
import { PlanTemplateDetails, TemplateCardRadius, TemplateRange, TemplateReset, TemplateSegment, TemplateSizePreviews } from '../PlanTemplateDetails';
import { TrendPairCard } from './TrendPairCard';
import { trendDemoMotionEnabled, trendSamples } from './demo-data';
import { trendScenarios } from './sample-options';
import { initialTrendPairSample, trendPairSizes, trendPairView, useTrendSamples } from './sample-settings';

const curveOptions = [
  ['straight', 'Ломаная'],
  ['smooth', 'Плавная'],
] as const;

export default function TrendPairDetails({ theme }: { theme: ThemeName }) {
  const { loadState, onRetry, onChange } = useTemplateLoadState(trendPairView.href);
  const { sample: { scenario, cardRadius, stroke, curve }, setSample } = useTrendSamples();
  return (
    <PlanTemplateDetails
      controls={
        <>
          <TemplateLoadSegment loadState={loadState} onChange={onChange} />
          <TemplateSegment
            label="Данные"
            value={scenario}
            options={trendScenarios}
            onChange={(scenario) => setSample((sample) => ({ ...sample, scenario }))}
          />
          <TemplateSegment
            label="Линия"
            value={curve}
            options={curveOptions}
            onChange={(curve) => setSample((sample) => ({ ...sample, curve }))}
          />
          <TemplateRange
            label="Толщина линии"
            value={stroke}
            min={1.5}
            max={4}
            step={0.5}
            format={(value) => value.toLocaleString('ru-RU') + ' px'}
            onChange={(stroke) => setSample((sample) => ({ ...sample, stroke }))}
          />
          <TemplateCardRadius
            value={cardRadius}
            onChange={(cardRadius) => setSample((sample) => ({ ...sample, cardRadius }))}
          />
          <TemplateReset onReset={() => {
            onChange('ready');
            setSample((sample) => ({ ...initialTrendPairSample, size: sample.size }));
          }} />
        </>
      }
    >
      <TemplateSizePreviews
        sizes={trendPairSizes}
        render={(size) => (
          <TrendPairCard
            loadState={loadState}
            onRetry={onRetry}
            key={scenario}
            data={trendSamples[scenario]}
            size={size}
            theme={theme}
            cardRadius={cardRadius}
            appearance={{ stroke, curve }}
            motion={trendDemoMotionEnabled()}
          />
        )}
      />
    </PlanTemplateDetails>
  );
}
