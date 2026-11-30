import { useEffect, useState } from 'react';
import type { ThemeName } from '@chart-lab/charts/theme';
import { initialLook, variants, type LineLook } from './variants';
import './line.css';

const storageKey = 'chart-line:chosen';
function load(): LineLook {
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

export default function LineDetails({ theme }: { theme: ThemeName }) {
  const [savedLook, setLook] = useState<LineLook>(load);
  const look = { ...savedLook, theme };
  useEffect(() => {
    try {
      window.localStorage.setItem(storageKey, JSON.stringify(savedLook));
    } catch {
      // без хранилища настройки живут до перезагрузки
    }
  }, [savedLook]);
  const set = <K extends keyof Omit<LineLook, 'theme'>>(key: K, value: LineLook[K]) => setLook((prev) => ({ ...prev, [key]: value }));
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
    <div className={'template-detail lv' + (theme === 'dark' ? ' dark' : '')}>
      <div className="lv-top">
        <p className="lv-lead">Наведите на график, чтобы посмотреть значение. Щелчок закрепляет выбор.</p>
        <div className="lv-controls">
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
          <button className="lv-reset" onClick={() => setLook(initialLook)}>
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
