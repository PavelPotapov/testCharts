import type { ThemeName } from '@chart-lab/charts/theme';
import { TemplateLoadSegment, useTemplateLoadState } from '../TemplateLoadState';
import { BaselineChangeUsage } from '../change/demo-usage';
import { EndLabelsUsage } from '../ends/demo-usage';
import { ForecastUsage } from '../forecast/demo-usage';
import { getLineDatasetOptions, lineVariantOptions, lineVariantSizes, type LineVariantKind } from '../line/variant-options';
import { PlanTemplateDetails, TemplateCardRadius, TemplateRange, TemplateReset, TemplateSegment, TemplateSizePreviews } from '../PlanTemplateDetails';
import { RangeScaleUsage } from '../scale/demo-usage';
import LineVariantPreview from './LineVariantPreview';
import { initialLineSample, useLineSample } from './sample-settings';

const monthOptions = [[10, 'Ноябрь'], [7, 'Август']] as const;
const curveOptions = [['smooth', 'Плавная'], ['straight', 'Ломаная']] as const;
const tickOptions = [['quarters', 'Кварталы'], ['skip', 'С интервалом']] as const;
const percent = (value: number) => Math.round(value * 100) + '%';

export default function LineVariantDetails({ kind, theme }: { kind: LineVariantKind; theme: ThemeName }) {
  const { id, intro } = lineVariantOptions[kind];
  const { loadState, onRetry, onChange } = useTemplateLoadState(lineVariantOptions[kind].href);
  const { sample: { dataset, cardRadius, look }, setSample } = useLineSample(kind);
  const datasetOptions = getLineDatasetOptions(kind);
  const setLook = <K extends keyof typeof look>(key: K, value: (typeof look)[K]) => {
    setSample((sample) => ({ ...sample, look: { ...sample.look, [key]: value } }));
  };
  return (
    <PlanTemplateDetails
      className={'template-detail lv' + (theme === 'dark' ? ' dark' : '')}
      intro={intro}
      controls={
        <>
          <TemplateLoadSegment loadState={loadState} onChange={onChange} />
          <TemplateSegment
            label="Данные"
            value={dataset}
            options={datasetOptions}
            onChange={(dataset) => setSample((sample) => ({ ...sample, dataset }))}
          />
          {(kind === 'scale' || kind === 'change' || (kind === 'forecast' && dataset !== 'provided')) && (
            <TemplateSegment
              label="Сейчас"
              value={look.now}
              options={monthOptions}
              onChange={(now) => setLook('now', now)}
            />
          )}
          <TemplateSegment
            label="Линия"
            value={look.curve}
            options={curveOptions}
            onChange={(curve) => setLook('curve', curve)}
          />
          {dataset !== 'external' && (
            <TemplateSegment
              label="Когда месяцы не помещаются"
              value={look.ticks}
              options={tickOptions}
              onChange={(ticks) => setLook('ticks', ticks)}
            />
          )}
          <TemplateRange
            label="Толщина линии"
            value={look.stroke}
            min={1.5}
            max={4}
            step={0.5}
            format={(value) => value.toLocaleString('ru-RU') + ' px'}
            onChange={(stroke) => setLook('stroke', stroke)}
          />
          {kind !== 'ends' && (
            <>
              <TemplateRange
                label="Заливка"
                value={look.fill}
                min={0}
                max={0.3}
                step={0.05}
                format={percent}
                onChange={(fill) => setLook('fill', fill)}
              />
              <TemplateRange
                label="Свечение"
                value={look.glow}
                min={0}
                max={1}
                step={0.05}
                format={percent}
                onChange={(glow) => setLook('glow', glow)}
              />
            </>
          )}
          <TemplateCardRadius
            value={cardRadius}
            onChange={(cardRadius) => setSample((sample) => ({ ...sample, cardRadius }))}
          />
          <TemplateReset onReset={() => {
            onChange('ready');
            setSample((sample) => ({ ...initialLineSample, size: sample.size }));
          }} />
        </>
      }
    >
      <section className="template-size-section" aria-label="Размеры шаблона" data-variant={id}>
        <TemplateSizePreviews
          sizes={lineVariantSizes}
          render={(size) => (
            <LineVariantPreview loadState={loadState} onRetry={onRetry} kind={kind} look={{ ...look, theme }} dataset={dataset} size={size} cardRadius={cardRadius} />
          )}
        />
      </section>
      {kind === 'ends' && <EndLabelsUsage />}
      {kind === 'forecast' && <ForecastUsage />}
      {kind === 'change' && <BaselineChangeUsage />}
      {kind === 'scale' && <RangeScaleUsage />}
    </PlanTemplateDetails>
  );
}
