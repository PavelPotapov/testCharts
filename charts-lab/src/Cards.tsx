import { useState, type CSSProperties } from 'react';
import { KpiCard, kpiLinearPace, kpiUnits, type KpiCardProps, type KpiNoChart } from '@chart-lab/charts/kpi';
import type { ThemeName } from '@chart-lab/charts/theme';
import styles from '@sddsjs/sdds_finai/css/sdds_finai_default.module.css';
import betaStyles from '@sddsjs/sdds_finai/css/sdds_finai_beta_core.module.css';
import './cards.css';

type Kind = 'number' | 'delta' | 'spark' | 'progress';
type View = 'desk' | 'kinds';
type Demo = Omit<KpiCardProps, 'theme' | 'variant'>;

const RUB = kpiUnits.rubMln;
const months = ['янв', 'фев', 'мар', 'апр', 'май', 'июн', 'июл', 'авг', 'сен', 'окт', 'ноя'];
const expenses = [61, 60, 62, 59, 58, 57, 56, 57, 55, 55, 52];
// Демо считает темп на фиксированную дату, чтобы картинка не менялась день ото дня
const demoToday = new Date('2026-11-25');

// Цвета по решению 25.11: родственные показатели в одном семействе (оба «эффекта» синие,
// люди фиолетовые), расходы по смыслу (падают зелёным, растут красным). Жёлтый в графиках
// это план, зелёный, красный и оранжевый это статусы, поэтому как цвет карточки их не берём
const demos: Record<Kind, Demo> = {
  number: {
    title: 'Плановая численность',
    subtitle: 'на 01.01.2027',
    value: 1318,
    unit: 'ПШЕ',
    note: '14 подразделений',
    accent: 'orchid',
    period: 'Месяц',
  },
  delta: {
    title: 'Финансовый эффект',
    subtitle: 'Заявка, план 2026',
    value: 740,
    unit: RUB,
    compare: { base: 650, label: 'к БП 2026' },
    better: 'up',
    accent: 'blue',
    period: 'Месяц',
  },
  spark: {
    title: 'Расходы на ИТ',
    subtitle: 'Ноябрь 2026',
    value: 52,
    unit: RUB,
    compare: { base: 55, label: 'к октябрю' },
    better: 'down',
    series: months.map((label, i) => ({ label, value: expenses[i] })),
    accent: 'malachite',
    toneColor: true,
    period: 'Месяц',
  },
  progress: {
    title: 'Подтверждённый эффект',
    subtitle: 'Заявка, план 2026',
    value: 650,
    unit: RUB,
    plan: 700,
    expected: kpiLinearPace('2026-01-01', '2026-12-31', demoToday),
    accent: 'electric-blue',
    period: 'Месяц',
  },
};
const kindLabels: Record<Kind, string> = {
  number: 'Число',
  delta: 'Число и разница',
  spark: 'Число и спарклайн',
  progress: 'Число и полоска плана',
};
const kindOrder: Kind[] = ['number', 'delta', 'spark', 'progress'];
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
function withData(d: Demo, mode: DataMode): Demo {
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

export function Cards() {
  const [view, setView] = useState<View>('desk');
  const [radius, setRadius] = useState(20);
  const [glow, setGlow] = useState(0.35);
  const [buttonGlow, setButtonGlow] = useState(0.6);
  const [pointGlow, setPointGlow] = useState(0.15);
  const [fill, setFill] = useState(0.15);
  const [motion, setMotion] = useState(false);
  const [run, setRun] = useState(0);
  const [tokens, setTokens] = useState<'default' | 'beta'>('default');
  const [data, setData] = useState<DataMode>('full');
  const [noChart, setNoChart] = useState<KpiNoChart>('plain');

  const card = (theme: ThemeName, kind: Kind, variant: 'compact' | 'trend') => (
    <KpiCard
      key={kind + variant + run}
      {...withData(demos[kind], data)}
      theme={theme}
      variant={variant}
      noChart={noChart}
      glow={glow}
      buttonGlow={buttonGlow}
      pointGlow={pointGlow}
      fill={fill}
      radius={radius}
      motion={motion}
    />
  );

  const settings: string[] = [];
  if (radius !== 20) settings.push(`radius={${radius}}`);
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
    '  theme="light"',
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
    '  theme="light"',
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
        Компактная (полслота, 120 px) и крупный тренд (слот 250 на 250), вид «Свечение». Внутри карточки решают данные: plan даёт полоску плана с отметкой темпа, series спарклайн (от трёх точек), compare разницу, без них просто число. «Данные» показывают карточки, когда данных мало или нет совсем, «Крупная без графика» три варианта крупной карточки, у которой нечего рисовать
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
        <label>
          Скругление
          <input type="range" min={8} max={28} value={radius} onChange={(e) => setRadius(+e.target.value)} />
          <output>{radius} px</output>
        </label>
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
      <div className={'kpi-themes kpi-themes-' + view}>
        {(['light', 'dark'] as const).map((theme) => (
          <div
            key={theme}
            className={'kpi-stage ' + (tokens === 'beta' ? betaStyles : styles)[theme]}
            style={{ '--kpi-radius': radius + 'px' } as CSSProperties}
          >
            <h3>{theme === 'light' ? 'Светлая тема' : 'Тёмная тема'}</h3>
            {view === 'desk' ? (
              <div className="kpi-desk">
                <div className="kpi-stack">
                  {card(theme, 'number', 'compact')}
                  {card(theme, 'delta', 'compact')}
                </div>
                {card(theme, 'spark', 'trend')}
                {card(theme, 'progress', 'trend')}
                <div className="kpi-stack">
                  {card(theme, 'spark', 'compact')}
                  {card(theme, 'progress', 'compact')}
                </div>
              </div>
            ) : (
              (['compact', 'trend'] as const).map((variant) => (
                <div key={variant} className="kpi-group">
                  <h4>{variant === 'compact' ? 'Компактная, полслота' : 'Крупный тренд'}</h4>
                  <div className="kpi-grid">
                    {kindOrder.map((kind) => (
                      <figure key={kind} className="kpi-cell">
                        <figcaption>{kindLabels[kind]}</figcaption>
                        {card(theme, kind, variant)}
                      </figure>
                    ))}
                  </div>
                </div>
              ))
            )}
          </div>
        ))}
      </div>
      <h3 className="kpi-code-title">Пример кода</h3>
      <pre className="kpi-code">{code}</pre>
    </section>
  );
}
