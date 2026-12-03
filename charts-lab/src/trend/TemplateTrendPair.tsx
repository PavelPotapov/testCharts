import type { ThemeName } from '@chart-lab/charts/theme';
import { TemplateLoadSelect, useTemplateLoadState } from '../TemplateLoadState';
import { TrendPairCard } from './TrendPairCard';
import { trendDemoMotionEnabled, trendSamples } from './demo-data';
import { trendScenarios } from './sample-options';
import { trendPairSizes, trendPairView, useTrendSamples } from './sample-settings';

export default function TemplateTrendPair({ theme }: { theme: ThemeName }) {
  const { sample: { scenario, size, cardRadius, stroke, curve }, setSample } = useTrendSamples();
  const { title, href, settings } = trendPairView;
  const { loadState, onRetry, onChange } = useTemplateLoadState(trendPairView.href);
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
              const scenario = trendScenarios.find(([id]) => id === event.target.value)?.[0];
              if (scenario) setSample((sample) => ({ ...sample, scenario }));
            }}
          >
            {trendScenarios.map(([id, label]) => <option key={id} value={id}>{label}</option>)}
          </select>
        </label>
        <label className="template-variant">
          <span>Размер</span>
          <select
            aria-label={title + ' — размер'}
            value={size}
            onChange={(event) => {
              const size = trendPairSizes.find((size) => size === event.target.value);
              if (size) setSample((sample) => ({ ...sample, size }));
            }}
          >
            {trendPairSizes.map((size) => <option key={size} value={size}>{size.toUpperCase()}</option>)}
          </select>
        </label>
        <TemplateLoadSelect label={title} loadState={loadState} onChange={onChange} />
      </div>
      <div className="template-sample template-plan-sample" role="region" aria-label={title} tabIndex={0}>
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
      </div>
      <div className="template-actions">
        <a href={href}>{settings}</a>
      </div>
    </div>
  );
}
