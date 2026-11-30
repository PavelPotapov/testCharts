import { StrictMode, useEffect, useState } from 'react';
import { createRoot } from 'react-dom/client';
import type { ThemeName } from '@chart-lab/charts/theme';
import sdds from '@sddsjs/sdds_finai/css/sdds_finai_default.module.css';
import { VariantCards, dataKinds, initialLook, palettes, variants, type Look } from './desk';
import './shares.css';

// Доли полосой: пять вариантов, выбранных дизайнером 29.11, на Recharts.
// Сверху общие переключатели, у каждого варианта карточки 250 и 510 на 250

const storageKey = 'chart-shares:chosen';
function load(): Look {
  try {
    const text = window.localStorage.getItem(storageKey);
    return text ? { ...initialLook, ...JSON.parse(text) } : initialLook;
  } catch {
    return initialLook;
  }
}

function Seg<T extends string | number>({
  value,
  options,
  onChange,
  label,
}: {
  value: T;
  options: readonly (readonly [T, string, string?])[];
  onChange: (v: T) => void;
  label: string;
}) {
  return (
    <span className="sv-field">
      {label}
      <span className="sv-seg" role="group" aria-label={label}>
        {options.map(([v, name, note]) => (
          <button key={String(v)} title={note} aria-pressed={v === value} onClick={() => onChange(v)}>
            {name}
          </button>
        ))}
      </span>
    </span>
  );
}

function Range({
  label,
  value,
  min,
  max,
  step = 1,
  show,
  onChange,
  disabled = false,
}: {
  label: string;
  value: number;
  min: number;
  max: number;
  step?: number;
  show: (v: number) => string;
  onChange: (v: number) => void;
  disabled?: boolean;
}) {
  return (
    <label className="sv-range" aria-disabled={disabled}>
      {label}
      <input type="range" min={min} max={max} step={step} value={value} disabled={disabled} onChange={(e) => onChange(Number(e.target.value))} />
      <output>{show(value)}</output>
    </label>
  );
}
const px = (v: number) => v + ' px';
const percent = (v: number) => Math.round(v * 100) + '%';

function App() {
  const [look, setLook] = useState<Look>(load);
  useEffect(() => {
    try {
      window.localStorage.setItem(storageKey, JSON.stringify(look));
    } catch {
      // без хранилища настройки живут до перезагрузки
    }
  }, [look]);
  const set = <K extends keyof Look>(key: K, value: Look[K]) => setLook((prev) => ({ ...prev, [key]: value }));
  return (
    <div className={`sv ${look.theme === 'dark' ? 'dark ' : ''}${sdds[look.theme]}`}>
      <div className="sv-top">
        <h1>Доли полосой</h1>
        <p className="sv-lead">Пять вариантов, выбранных 29.11, на Recharts. Наведите на часть, щелчок закрепляет выбор</p>
        <div className="sv-controls">
          <Seg<ThemeName>
            label="Тема"
            value={look.theme}
            options={[
              ['light', 'Светлая'],
              ['dark', 'Тёмная'],
            ]}
            onChange={(v) => set('theme', v)}
          />
          <Seg label="Данные" value={look.data} options={dataKinds} onChange={(v) => set('data', v)} />
          <Range
            label="Частей с «Прочим»"
            value={look.parts}
            min={3}
            max={7}
            show={String}
            disabled={look.data === 'statuses'}
            onChange={(v) => set('parts', v)}
          />
          <Seg label="Цвет" value={look.palette} options={palettes} onChange={(v) => set('palette', v)} />
          <Seg
            label="Проценты"
            value={look.digits}
            options={[
              [0, '45%'],
              [1, '45,4%'],
            ]}
            onChange={(v) => set('digits', v)}
          />
          <Range label="Толщина" value={look.thick} min={4} max={20} show={px} onChange={(v) => set('thick', v)} />
          <Range label="Зазор" value={look.gap} min={0} max={8} show={px} onChange={(v) => set('gap', v)} />
          <Range label="Скругление" value={look.round} min={0} max={1} step={0.1} show={percent} onChange={(v) => set('round', v)} />
          <Range label="Отсвет" value={look.glow} min={0} max={0.6} step={0.05} show={percent} onChange={(v) => set('glow', v)} />
          <button className="sv-reset" onClick={() => setLook({ ...initialLook, theme: look.theme })}>
            Сбросить
          </button>
        </div>
      </div>
      {variants.map((v) => (
        <section key={v.key} className="sv-section" data-variant={v.key}>
          <h2>{v.name}</h2>
          <p className="sv-section-note">{v.why}</p>
          <p className="sv-section-tech">В Recharts: {v.recharts}</p>
          <div className="sv-cards">
            <VariantCards variant={v} look={look} />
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
