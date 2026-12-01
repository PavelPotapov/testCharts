import { useEffect, useState } from 'react';
import type { ThemeName } from '@chart-lab/charts/theme';
import { AreaDesk, initialLook, nb, type AreaLook } from './focus';
import './area.css';

const storageKey = 'chart-area:variants';
function load(): AreaLook {
  try {
    const text = window.localStorage.getItem(storageKey);
    return text ? { ...initialLook, ...JSON.parse(text) } : initialLook;
  } catch {
    return initialLook;
  }
}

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
  const [savedLook, setLook] = useState<AreaLook>(load);
  const look = { ...savedLook, theme };
  useEffect(() => {
    try {
      window.localStorage.setItem(storageKey, JSON.stringify(savedLook));
    } catch {
      // без хранилища настройки живут до перезагрузки
    }
  }, [savedLook]);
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
            options={[
              ['ok', 'Успеваем'],
              ['lag', 'Отстаём'],
            ]}
            onChange={(v) => set('data', v)}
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
