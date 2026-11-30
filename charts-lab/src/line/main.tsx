import { StrictMode, useEffect, useState } from 'react';
import { createRoot } from 'react-dom/client';
import type { ThemeName } from '@chart-lab/charts/theme';
import sdds from '@sddsjs/sdds_finai/css/sdds_finai_default.module.css';
import { variants, type LineLook } from './variants';
import './line.css';

// Страница вариантов линии: пять вариантов, выбранных дизайнером 29.11, на Recharts.
// Узкая карточка 250 и широкая 510 рядом, общие настройки сверху

const initial: LineLook = {
  theme: 'light',
  now: 10,
  curve: 'smooth',
  stroke: 2.5,
  fill: 0.1,
  glow: 0.5,
  ticks: 'quarters',
};
const storageKey = 'chart-line:chosen';
function load(): LineLook {
  try {
    const text = window.localStorage.getItem(storageKey);
    return text ? { ...initial, ...JSON.parse(text) } : initial;
  } catch {
    return initial;
  }
}

function Seg<T extends string | number>({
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
    <span className="lv-group">
      {label}
      <span className="lv-seg" role="group" aria-label={label}>
        {options.map(([v, name]) => (
          <button key={String(v)} aria-pressed={v === value} onClick={() => onChange(v)}>
            {name}
          </button>
        ))}
      </span>
    </span>
  );
}

function App() {
  const [look, setLook] = useState<LineLook>(load);
  useEffect(() => {
    try {
      window.localStorage.setItem(storageKey, JSON.stringify(look));
    } catch {
      // без хранилища настройки живут до перезагрузки
    }
  }, [look]);
  const set = <K extends keyof LineLook>(key: K, value: LineLook[K]) => setLook((prev) => ({ ...prev, [key]: value }));
  const range = (key: 'stroke' | 'fill' | 'glow', label: string, min: number, max: number, step: number, show: (v: number) => string) => (
    <label className="lv-range">
      {label}
      <input type="range" min={min} max={max} step={step} value={look[key]} onChange={(e) => set(key, Number(e.target.value))} />
      <output>{show(look[key])}</output>
    </label>
  );
  const percent = (v: number) => Math.round(v * 100) + '%';
  // Ключ по виду: при смене данных выбор возвращается к текущему месяцу, анимация проигрывается заново
  const k = `${look.theme}-${look.now}-${look.curve}`;
  return (
    <div className={`lv ${look.theme === 'dark' ? 'dark ' : ''}${sdds[look.theme]}`}>
      <div className="lv-top">
        <h1>Линия, выбранные варианты</h1>
        <p className="lv-lead">Пять выбранных вариантов на Recharts. Наведите на месяц, щелчок закрепляет</p>
        <div className="lv-controls">
          <Seg<ThemeName>
            label="Тема"
            value={look.theme}
            options={[
              ['light', 'Светлая'],
              ['dark', 'Тёмная'],
            ]}
            onChange={(v) => set('theme', v)}
          />
          <Seg<number>
            label="Сейчас"
            value={look.now}
            options={[
              [10, 'Ноябрь'],
              [7, 'Август'],
            ]}
            onChange={(v) => set('now', v)}
          />
          <Seg<LineLook['curve']>
            label="Линия"
            value={look.curve}
            options={[
              ['smooth', 'Плавная'],
              ['straight', 'Ломаная'],
            ]}
            onChange={(v) => set('curve', v)}
          />
          <Seg<LineLook['ticks']>
            label="Когда месяцы не помещаются"
            value={look.ticks}
            options={[
              ['quarters', 'Кварталы'],
              ['skip', 'Через один'],
            ]}
            onChange={(v) => set('ticks', v)}
          />
          {range('stroke', 'Толщина', 1.5, 4, 0.5, (v) => String(v).replace('.', ',') + ' px')}
          {range('fill', 'Заливка', 0, 0.3, 0.05, percent)}
          {range('glow', 'Свечение', 0, 1, 0.05, percent)}
          <button className="lv-reset" onClick={() => setLook({ ...initial, theme: look.theme })}>
            Сбросить
          </button>
        </div>
      </div>
      {variants.map((v) => (
        <section key={v.id} className="lv-section" data-variant={v.id}>
          <h2>{v.name}</h2>
          <p className="lv-why">{v.why}</p>
          <div className="lv-cards">
            <v.Card key={k + 's'} look={look} wide={false} />
            <v.Card key={k + 'm'} look={look} wide />
          </div>
        </section>
      ))}
    </div>
  );
}

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <App />
  </StrictMode>
);
