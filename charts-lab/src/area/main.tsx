import { useId } from 'react';
import type { ThemeName } from '@chart-lab/charts/theme';
import { PlanTemplateDetails, TemplateRange, TemplateReset, TemplateSegment, TemplateSizePreviews } from '../PlanTemplateDetails';
import { usePlanTemplateSamples } from '../planTemplateSamples';
import { areaScenarios, variants } from './focus';
import { initialLook, type AreaLook } from './look';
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
  const { areaLook, setAreaLook: setLook } = usePlanTemplateSamples();
  const headingId = useId();
  const look = { ...areaLook, theme };
  const set = <K extends keyof Omit<AreaLook, 'theme'>>(key: K, value: AreaLook[K]) =>
    setLook((prev) => ({ ...prev, [key]: value }));
  // При смене темы или линии выбор возвращается к текущему месяцу, анимация проигрывается заново.
  const chartKey = `${look.theme}-${look.curve}`;
  return (
    <PlanTemplateDetails
      intro={nb('Сравните накопленный эффект с годовым планом и продажи с планом по месяцам.')}
      controls={
        <>
          <TemplateSegment
            label="Данные"
            value={look.data}
            options={areaScenarios}
            onChange={(data) => set('data', data)}
          />
          <TemplateSegment
            label="Линия"
            value={look.curve}
            options={[
              ['smooth', 'Плавная'],
              ['straight', 'Ломаная'],
            ]}
            onChange={(v) => set('curve', v)}
          />
          {ranges.map(({ key, ...range }) => (
            <TemplateRange key={key} {...range} value={look[key]} onChange={(value) => set(key, value)} />
          ))}
          <TemplateReset onReset={() => setLook(initialLook)} />
        </>
      }
    >
      {variants.map(({ id, name, note, slots, Card }) => (
        <section key={id} className="template-size-section" aria-labelledby={headingId + id}>
          <h2 id={headingId + id}>{name}</h2>
          <p>{nb(note)}</p>
          <TemplateSizePreviews
            sizes={slots}
            render={(slot) => <Card key={chartKey} look={look} slot={slot} />}
          />
        </section>
      ))}
    </PlanTemplateDetails>
  );
}
