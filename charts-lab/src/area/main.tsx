import { useId } from 'react';
import type { ThemeName } from '@chart-lab/charts/theme';
import { TemplateLoadSegment, useTemplateLoadState } from '../TemplateLoadState';
import { PlanTemplateDetails, TemplateCardRadius, TemplateRange, TemplateReset, TemplateSegment, TemplateSizePreviews } from '../PlanTemplateDetails';
import { initialAreaLook, usePlanTemplateSamples } from '../planTemplateSamples';
import { areaSizes } from './AreaPlanCard';
import { areaScenarios } from './demo-data';
import { AreaDemoCard, areaVariants } from './focus';
import './area.css';

// Неразрывный пробел после коротких слов (правило дизайнера 28.11).
const nb = (text: string) => text.replace(/(^|[\s(«])([а-яёА-ЯЁ]{1,2})\s/g, '$1$2 ').replace(/(^|[\s(«])([а-яёА-ЯЁ]{1,2})\s/g, '$1$2 ');

const percent = (value: number) => Math.round(value * 100) + '%';
const ranges = [
  { key: 'stroke', label: 'Толщина линии', min: 1, max: 4, step: 0.5, format: (value: number) => String(value).replace('.', ',') + ' px' },
  { key: 'fill', label: 'Плотность заливки', min: 0.1, max: 1, step: 0.05, format: percent },
  { key: 'glow', label: 'Отсвет', min: 0, max: 1, step: 0.05, format: percent },
] as const;

export default function AreaDetails({ theme }: { theme: ThemeName }) {
  const { loadState, onRetry, onChange } = useTemplateLoadState('#templates-area');
  const { areaLook, setAreaLook } = usePlanTemplateSamples();
  const headingId = useId();
  const { data: scenario, cardRadius, ...appearance } = areaLook;
  const set = <K extends keyof typeof areaLook>(key: K, value: (typeof areaLook)[K]) =>
    setAreaLook((current) => ({ ...current, [key]: value }));
  // При смене темы или линии выбор возвращается к текущему месяцу, анимация проигрывается заново.
  const chartKey = `${theme}-${appearance.curve}`;
  const intro = scenario === 'support'
    ? 'Сравните число обработанных обращений с годовым планом и с планом по месяцам.'
    : 'Сравните накопленный эффект с годовым планом и продажи с планом по месяцам.';
  return (
    <PlanTemplateDetails
      intro={nb(intro)}
      controls={
        <>
          <TemplateLoadSegment loadState={loadState} onChange={onChange} />
          <TemplateSegment
            label="Данные"
            value={scenario}
            options={areaScenarios}
            onChange={(data) => set('data', data)}
          />
          <TemplateSegment
            label="Линия"
            value={appearance.curve}
            options={[
              ['smooth', 'Плавная'],
              ['straight', 'Ломаная'],
            ]}
            onChange={(v) => set('curve', v)}
          />
          <TemplateCardRadius value={cardRadius} onChange={(value) => set('cardRadius', value)} />
          {ranges.map(({ key, ...range }) => (
            <TemplateRange key={key} {...range} value={appearance[key]} onChange={(value) => set(key, value)} />
          ))}
          <TemplateReset onReset={() => {
            onChange('ready');
            setAreaLook(initialAreaLook);
          }} />
        </>
      }
    >
      {areaVariants.map(({ id, name, note }) => (
        <section key={id} className="template-size-section" aria-labelledby={headingId + id}>
          <h2 id={headingId + id}>{name}</h2>
          <p>{nb(note)}</p>
          <TemplateSizePreviews
            sizes={areaSizes}
            render={(size) => (
              <AreaDemoCard loadState={loadState} onRetry={onRetry} key={chartKey} variant={id} scenario={scenario} size={size} theme={theme} cardRadius={cardRadius} appearance={appearance} />
            )}
          />
        </section>
      ))}
    </PlanTemplateDetails>
  );
}
