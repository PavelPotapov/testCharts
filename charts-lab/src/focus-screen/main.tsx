import { StrictMode, useEffect, useState } from 'react';
import { createRoot } from 'react-dom/client';
import type { ThemeName } from '@chart-lab/charts/theme';
import sdds from '@sddsjs/sdds_finai/css/sdds_finai_default.module.css';
import FocusScreenDemo from './demo';
import type { FocusCell } from './FocusScreen';
import './page.css';

// Страница экрана «В фокусе»: сверху тема и размер ячейки, ниже экран на белом фоне с отсветом,
// как на рабочем столе. ?theme=dark и ?cell=250 в адресе задают вид для снимков

type View = { theme: ThemeName; cell: FocusCell };
const storageKey = 'focus-screen:view';
function load(): View {
  let view: View = { theme: 'light', cell: 240 };
  try {
    const text = window.localStorage.getItem(storageKey);
    if (text) view = { ...view, ...JSON.parse(text) };
  } catch {
    // без хранилища вид живёт до перезагрузки
  }
  const ask = new URLSearchParams(window.location.search);
  const theme = ask.get('theme');
  if (theme === 'light' || theme === 'dark') view.theme = theme;
  const cell = Number(ask.get('cell'));
  if (cell === 240 || cell === 250) view.cell = cell;
  if (view.cell !== 250) view.cell = 240;
  return view;
}

function Seg<T extends string | number>({ label, value, options, onChange }: { label: string; value: T; options: [T, string][]; onChange: (v: T) => void }) {
  return (
    <span>
      {label}{' '}
      <span className="fs-seg" role="group" aria-label={label}>
        {options.map(([v, name]) => (
          <button key={String(v)} type="button" aria-pressed={v === value} onClick={() => onChange(v)}>
            {name}
          </button>
        ))}
      </span>
    </span>
  );
}

function App() {
  const [view, setView] = useState<View>(load);
  useEffect(() => {
    try {
      window.localStorage.setItem(storageKey, JSON.stringify(view));
    } catch {
      // без хранилища вид живёт до перезагрузки
    }
  }, [view]);
  return (
    <div className={`fs-page ${view.theme === 'dark' ? 'dark ' : ''}${sdds[view.theme]}`}>
      <div className="fs-bar">
        <strong>Экран «В фокусе»</strong>
        <Seg label="Тема" value={view.theme} options={[['light', 'Светлая'], ['dark', 'Тёмная']]} onChange={(theme) => setView((v) => ({ ...v, theme }))} />
        <Seg label="Карточки" value={view.cell} options={[[240, '240, как в Pixso'], [250, '250, как в гайде']]} onChange={(cell) => setView((v) => ({ ...v, cell }))} />
        <a href="./">Стенд графиков</a>
      </div>
      <div className="fs-glow" />
      <main className="fs-main">
        <FocusScreenDemo theme={view.theme} cell={view.cell} />
      </main>
    </div>
  );
}

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <App />
  </StrictMode>,
);
