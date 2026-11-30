import { StrictMode, useEffect, useState } from 'react';
import { createRoot } from 'react-dom/client';
import type { ThemeName } from '@chart-lab/charts/theme';
import sdds from '@sddsjs/sdds_finai/css/sdds_finai_default.module.css';
import { AreaDesk, nb, type AreaLook } from './focus';
import './area.css';

// Страница вариантов области в стиле страниц столбцов и линии: два варианта,
// отмеченные дизайнером 29.11 на эскизах, общие настройки сверху

const initial: AreaLook = {
  theme: 'light',
  data: 'ok',
  curve: 'smooth',
  stroke: 2,
  fill: 0.5,
  glow: 0.35,
};
const storageKey = 'chart-area:variants';
function load(): AreaLook {
  try {
    const text = window.localStorage.getItem(storageKey);
    return text ? { ...initial, ...JSON.parse(text) } : initial;
  } catch {
    return initial;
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

function App() {
  const [look, setLook] = useState<AreaLook>(load);
  useEffect(() => {
    try {
      window.localStorage.setItem(storageKey, JSON.stringify(look));
    } catch {
      // без хранилища настройки живут до перезагрузки
    }
  }, [look]);
  const set = <K extends keyof AreaLook>(key: K, value: AreaLook[K]) =>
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
    <div className={`av ${look.theme === 'dark' ? 'dark ' : ''}${sdds[look.theme]}`}>
      <div className="av-top">
        <h1>Область, варианты</h1>
        <p className="av-lead">
          {nb('Два варианта, выбранные на эскизах 29.11, перенесены на Recharts: накопленный эффект к годовому плану и продажи к плану по месяцам')}
        </p>
        <div className="av-controls">
          <Seg<ThemeName>
            label="Тема"
            value={look.theme}
            options={[
              ['light', 'Светлая'],
              ['dark', 'Тёмная'],
            ]}
            onChange={(v) => set('theme', v)}
          />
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
          <button className="av-reset" onClick={() => setLook({ ...initial, theme: look.theme })}>
            Сбросить
          </button>
        </div>
      </div>
      <AreaDesk look={look} />
    </div>
  );
}

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <App />
  </StrictMode>
);
