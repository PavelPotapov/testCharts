import type { ThemeName } from '@chart-lab/charts/theme';
import { usePlanTemplateSamples } from '../planTemplateSamples';
import { areaScenarios, AreaDesk, initialLook, nb, type AreaLook } from './focus';
import './area.css';

function Seg<T extends string>({
  value,
  options,
  onChange,
  label,
}: {
  value: T;
  options: [T, string][];
  onChange: (v: T) => void;
  label: string;
}) {
  return (
    <span className="av-group">
      <span className="av-label">{label}</span>
      <span className="av-seg" role="group" aria-label={label}>
        {options.map(([v, name]) => (
          <button key={v} aria-pressed={v === value} onClick={() => onChange(v)}>
            {name}
          </button>
        ))}
      </span>
    </span>
  );
}

export default function AreaDetails({ theme }: { theme: ThemeName }) {
  const { areaLook, setAreaLook: setLook } = usePlanTemplateSamples();
  const look = { ...areaLook, theme };
  const set = <K extends keyof Omit<AreaLook, 'theme'>>(key: K, value: AreaLook[K]) =>
    setLook((prev) => ({ ...prev, [key]: value }));
  const range = (
    key: 'stroke' | 'fill' | 'glow',
    label: string,
    min: number,
    max: number,
    step: number,
    show: (v: number) => string
  ) => (
    <label className="av-range">
      {label}
      <input
        type="range"
        min={min}
        max={max}
        step={step}
        value={look[key]}
        onChange={(e) => set(key, Number(e.target.value))}
      />
      <output>{show(look[key])}</output>
    </label>
  );
  const percent = (v: number) => Math.round(v * 100) + '%';
  return (
    <div className={'template-detail av' + (theme === 'dark' ? ' dark' : '')}>
      <div className="av-top">
        <p className="av-lead">
          {nb('Сравните накопленный эффект с годовым планом и продажи с планом по месяцам.')}
        </p>
        <div className="av-controls">
          <Seg
            label="Данные"
            value={look.data}
            options={areaScenarios}
            onChange={(data) => set('data', data)}
          />
          <Seg
            label="Линия"
            value={look.curve}
            options={[
              ['smooth', 'Плавная'],
              ['straight', 'Ломаная'],
            ]}
            onChange={(v) => set('curve', v)}
          />
          {range('stroke', 'Толщина линии', 1, 4, 0.5, (v) => String(v).replace('.', ',') + ' px')}
          {range('fill', 'Плотность заливки', 0.1, 1, 0.05, percent)}
          {range('glow', 'Отсвет', 0, 1, 0.05, percent)}
          <button className="av-reset" onClick={() => setLook(initialLook)}>
            Сбросить
          </button>
        </div>
      </div>
      <AreaDesk look={look} />
    </div>
  );
}
