import { useState, type ReactNode } from 'react';
import { KpiCard, type KpiCardProps, type KpiNoChart } from '@chart-lab/charts/kpi';
import type { ThemeName } from '@chart-lab/charts/theme';
import styles from '@sddsjs/sdds_finai/css/sdds_finai_default.module.css';
import betaStyles from '@sddsjs/sdds_finai/css/sdds_finai_beta_core.module.css';
import { originalKpiDemos, type KpiDemo } from './kpi/demo-data';
import { kpiKinds, type KpiKind } from './kpi/options';
import { defaultCardRadius } from '../charts/core/card-radius.js';
import { TemplateCardRadius } from './PlanTemplateDetails';
import './cards.css';

type View = 'desk' | 'kinds';
type CardVariant = NonNullable<KpiCardProps['variant']>;

const kindLabels: Record<KpiKind, string> = {
  number: 'Число',
  delta: 'Число и разница',
  spark: 'Число и спарклайн',
  progress: 'Число и полоска плана',
};
const fmtPct = (n: number) => Math.round(n * 100) + '%';

// Сколько данных пришло. Мало: ряд за два последних месяца и план без темпа.
// Только число: ни ряда, ни сравнения, ни плана. Нет данных: значения нет совсем
type DataMode = 'full' | 'few' | 'number' | 'none';
const dataLabels: Record<DataMode, string> = {
  full: 'Полные',
  few: 'Мало',
  number: 'Только число',
  none: 'Нет данных',
};
function withData(d: KpiDemo, mode: DataMode): KpiDemo {
  if (mode === 'few') return { ...d, series: d.series?.slice(-2), expected: undefined };
  if (mode === 'number')
    return { ...d, series: undefined, compare: undefined, better: undefined, plan: undefined, expected: undefined };
  if (mode === 'none') return { ...d, value: null };
  return d;
}
const noChartLabels: Record<KpiNoChart, string> = {
  plain: 'Как сейчас',
  big: 'Крупное число',
  bars: 'Было и стало',
  delta: 'Изменение крупно',
};

function KpiDesk({ card }: { card: (kind: KpiKind, variant: CardVariant) => ReactNode }) {
  return (
    <div className="kpi-desk">
      <div className="kpi-stack" role="group" aria-label="Две карточки XS в ячейке S">
        {card('number', 'compact')}
        {card('delta', 'compact')}
      </div>
      {card('spark', 'trend')}
      {card('progress', 'trend')}
      <div className="kpi-stack" role="group" aria-label="Мини-график и план в двух карточках XS">
        {card('spark', 'compact')}
        {card('progress', 'compact')}
      </div>
    </div>
  );
}

export function Cards({ theme }: { theme: ThemeName }) {
  const [view, setView] = useState<View>('desk');
  const [cardRadius, setCardRadius] = useState(defaultCardRadius);
  const [glow, setGlow] = useState(0.35);
  const [buttonGlow, setButtonGlow] = useState(0.6);
  const [pointGlow, setPointGlow] = useState(0.15);
  const [fill, setFill] = useState(0.15);
  const [motion, setMotion] = useState(false);
  const [run, setRun] = useState(0);
  const [tokens, setTokens] = useState<'default' | 'beta'>('default');
  const [data, setData] = useState<DataMode>('full');
  const [noChart, setNoChart] = useState<KpiNoChart>('plain');

  const card = (kind: KpiKind, variant: CardVariant) => (
    <KpiCard
      key={kind + variant + run}
      {...withData(originalKpiDemos[kind], data)}
      theme={theme}
      variant={variant}
      noChart={noChart}
      glow={glow}
      buttonGlow={buttonGlow}
      pointGlow={pointGlow}
      fill={fill}
      cardRadius={cardRadius}
      motion={motion}
    />
  );

  const settings: string[] = [];
  if (cardRadius !== defaultCardRadius) settings.push(`cardRadius={${cardRadius}}`);
  if (glow !== 0.35) settings.push(`glow={${glow}}`);
  if (buttonGlow !== 0.6) settings.push(`buttonGlow={${buttonGlow}}`);
  if (pointGlow !== 0.15) settings.push(`pointGlow={${pointGlow}}`);
  if (fill !== 0.15) settings.push(`fill={${fill}}`);
  if (motion) settings.push('motion');
  if (noChart !== 'plain') settings.push(`noChart="${noChart}"`);
  const code = [
    "import { KpiCard, kpiLinearPace, kpiUnits } from '@chart-lab/charts/kpi';",
    '',
    '<KpiCard',
    `  theme="${theme}"`,
    '  variant="trend"',
    '  title="Расходы на ИТ"',
    '  subtitle="Ноябрь 2026"',
    '  value={52}',
    '  unit={kpiUnits.rubMln}',
    "  compare={{ base: 55, label: 'к октябрю' }}",
    '  better="down"',
    "  series={[{ label: 'янв', value: 61 }, /* … */ { label: 'ноя', value: 52 }]}",
    '  accent="malachite"',
    '  toneColor',
    '  period="Месяц"',
    ...settings.map((s) => '  ' + s),
    '/>',
    '',
    '<KpiCard',
    `  theme="${theme}"`,
    '  variant="compact"',
    '  title="Подтверждённый эффект"',
    '  value={650}',
    '  unit={kpiUnits.rubMln}',
    '  plan={700}',
    "  expected={kpiLinearPace('2026-01-01', '2026-12-31')}",
    '  accent="electric-blue"',
    '/>',
  ].join('\n');

  return (
    <section className="kpi-page">
      <p className="kpi-hint">
        XS занимает половину ячейки S по высоте. Две карточки 250 × 120 px с зазором 10 px помещаются в ячейку 250 × 250 px.
      </p>
      <div className="kpi-controls">
        <div className="kpi-seg" role="group" aria-label="Показ">
          <button aria-pressed={view === 'desk'} onClick={() => setView('desk')}>
            Как на рабочем столе
          </button>
          <button aria-pressed={view === 'kinds'} onClick={() => setView('kinds')}>
            По видам
          </button>
        </div>
        <div className="kpi-seg" role="group" aria-label="Данные">
          {(Object.keys(dataLabels) as DataMode[]).map((m) => (
            <button key={m} aria-pressed={data === m} onClick={() => setData(m)}>
              {dataLabels[m]}
            </button>
          ))}
        </div>
        <div className="kpi-seg" role="group" aria-label="Крупная без графика">
          {(Object.keys(noChartLabels) as KpiNoChart[]).map((m) => (
            <button key={m} aria-pressed={noChart === m} onClick={() => setNoChart(m)}>
              {noChartLabels[m]}
            </button>
          ))}
        </div>
        <TemplateCardRadius value={cardRadius} onChange={setCardRadius} />
        <label>
          Свечение
          <input type="range" min={0} max={1} step={0.05} value={glow} onChange={(e) => setGlow(+e.target.value)} />
          <output>{fmtPct(glow)}</output>
        </label>
        <label>
          Свечение кнопок
          <input type="range" min={0} max={1} step={0.05} value={buttonGlow} onChange={(e) => setButtonGlow(+e.target.value)} />
          <output>{fmtPct(buttonGlow)}</output>
        </label>
        <label>
          Свечение точки
          <input type="range" min={0} max={1} step={0.05} value={pointGlow} onChange={(e) => setPointGlow(+e.target.value)} />
          <output>{fmtPct(pointGlow)}</output>
        </label>
        <label>
          Заливка под линией
          <input type="range" min={0} max={0.8} step={0.05} value={fill} onChange={(e) => setFill(+e.target.value)} />
          <output>{fmtPct(fill)}</output>
        </label>
        <label>
          <input
            type="checkbox"
            checked={motion}
            onChange={(e) => {
              setMotion(e.target.checked);
              setRun((r) => r + 1);
            }}
          />
          Анимация появления
        </label>
        <button className="kpi-replay" disabled={!motion} onClick={() => setRun((r) => r + 1)}>
          Повторить
        </button>
        <div className="kpi-seg" role="group" aria-label="Токены">
          <button aria-pressed={tokens === 'default'} onClick={() => setTokens('default')}>
            Токены FinAI 0.2.1
          </button>
          <button aria-pressed={tokens === 'beta'} onClick={() => setTokens('beta')}>
            Токены Beta
          </button>
        </div>
      </div>
      <div className={'kpi-stage ' + (tokens === 'beta' ? betaStyles : styles)[theme]}>
        {view === 'desk' ? <KpiDesk card={card} /> : (
          (['compact', 'trend'] as const).map((variant) => (
            <div key={variant} className="kpi-group">
              <h3>{variant === 'compact' ? 'XS · 250 × 120 px' : 'S · 250 × 250 px'}</h3>
              <div className="kpi-grid">
                {kpiKinds.map((kind) => (
                  <figure key={kind} className="kpi-cell">
                    <figcaption>{kindLabels[kind]}</figcaption>
                    {card(kind, variant)}
                  </figure>
                ))}
              </div>
            </div>
          ))
        )}
      </div>
      <h3 className="kpi-code-title">Пример кода</h3>
      <pre className="kpi-code">{code}</pre>
    </section>
  );
}
