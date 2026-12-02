import { StrictMode, useEffect, useState, type ReactNode } from 'react';
import { createRoot } from 'react-dom/client';
import {
  BarChart,
  initialFocus,
  sortRows,
  type BarChartProps,
  type BarFill,
} from '@chart-lab/charts/bar';
import {
  chartColors,
  chartThemes,
  dataPaint,
  type ThemeName,
} from '@chart-lab/charts/theme';
import { monthly, ratingBars, structureBars, structureParts } from '../catalog';
import {
  FocusDesk,
  buttonPlaces,
  footStyles,
  type FootStyle,
  type PlanPlace,
  type ButtonPlace,
  type CurrentMark,
} from './focus';
import sdds from '@sddsjs/sdds_finai/css/sdds_finai_default.module.css';
import { StackDesk } from './stacks';
import './bars.css';

type Row = BarChartProps['data'][number];
type Series = BarChartProps['series'][number];

// Страница вариантов столбцов: несколько видов рядом в карточках рабочего стола,
// общие ползунки сверху, щелчок по столбцу меняет число и таблицу в карточке.

type Width = 250 | 510 | 770;
interface Global {
  set: 'focus' | 'stack' | 'new' | 'first';
  glow: number;
  button: ButtonPlace;
  foot: FootStyle;
  plan: PlanPlace;
  current: CurrentMark;
  theme: ThemeName;
  width: Width;
  bandFill: number;
  radius: number;
  muted: number;
  height: number;
  labels: boolean;
  table: boolean;
}
const initial: Global = {
  set: 'focus',
  glow: 0.35,
  button: 'head',
  foot: 'progress',
  plan: 'above',
  current: 'bold',
  theme: 'light',
  width: 510,
  bandFill: 64,
  radius: 8,
  muted: 0.28,
  height: 220,
  labels: false,
  table: true,
};
const storageKey = 'chart-bars:variants';
function load(): Global {
  try {
    const text = window.localStorage.getItem(storageKey);
    const saved: Global = text ? { ...initial, ...JSON.parse(text) } : initial;
    // Ссылка bars.html#stacks открывает стопки по времени
    const g: Global = window.location.hash === '#stacks' ? { ...saved, set: 'stack' } : saved;
    // скругление по шкале SDDS: 0, 4, 8, 12, старое сохранённое 6 становится 8
    // Подпись плана 28.11: над линией или в шапке, старые «плашка» и «за концом» становятся «над линией»
    const plan = g.plan === 'line' ? 'line' : 'above';
    return { ...g, plan, radius: Math.min(12, Math.round(g.radius / 4) * 4) };
  } catch {
    return initial;
  }
}

const grouping = { useGrouping: 'min2' } as unknown as Intl.NumberFormatOptions;
const number = new Intl.NumberFormat('ru-RU', {
  maximumFractionDigits: 1,
  ...grouping,
});
const signed = new Intl.NumberFormat('ru-RU', {
  maximumFractionDigits: 1,
  signDisplay: 'exceptZero',
  ...grouping,
});
const unit = 'млн ₽';

type Kind = 'planFact' | 'rating' | 'structure';
// Где легенда: строкой под числом, в шапке справа, переключателями над графиком,
// подписями на графике, в таблице, внизу слева, статусом в шапке.
type Legend = 'row' | 'header' | 'chips' | 'direct' | 'table' | 'bottom' | 'status';
interface Variant {
  id: string;
  name: string;
  note: string;
  kind: Kind;
  group?: 'new' | 'first';
  legend?: Legend;
  bigKpi?: boolean;
  mono?: boolean;
  rows?: Row[];
  planFill?: BarFill;
  factOnly?: boolean;
  props: Partial<BarChartProps>;
}

// План-факт с промахами: в пяти месяцах факт ниже плана.
const missPlan = [40, 44, 45, 52, 58, 66, 64, 74, 80, 82, 86, 90];
const mixed: Row[] = monthly.map((row, i) => ({ ...row, plan: missPlan[i] }));

const fresh: Variant[] = [
  {
    id: 'air',
    name: 'Воздух',
    note: 'Легенда в шапке справа, остальные месяцы штриховкой, значение плашкой',
    kind: 'planFact',
    group: 'new',
    legend: 'header',
    bigKpi: true,
    rows: mixed,
    planFill: 'tick',
    props: {
      mode: 'overlap',
      frontWidth: 0.8,
      focus: 'last',
      mutedFill: 'hatch',
      selectedValue: true,
      corners: 'all',
      labelChip: true,
      axes: { yVisible: false },
    },
  },
  {
    id: 'direct',
    name: 'Подписи на графике',
    note: 'Без легенды, названия рядов у последнего месяца',
    kind: 'planFact',
    group: 'new',
    legend: 'direct',
    rows: mixed,
    planFill: 'tick',
    props: {
      mode: 'overlap',
      frontWidth: 0.72,
      focus: 'last',
      muteOthers: false,
      labelChip: true,
      endLabels: true,
      grid: false,
      axes: { yVisible: false },
    },
  },
  {
    id: 'chips',
    name: 'Переключатели',
    note: 'Легенда чипами над графиком, щелчок прячет ряд',
    kind: 'planFact',
    group: 'new',
    legend: 'chips',
    rows: mixed,
    planFill: 'light',
    props: {
      mode: 'grouped',
      barGap: 2,
      focus: 'last',
      muteOthers: false,
      labelChip: true,
      axes: { ySide: 'right' },
    },
  },
  {
    id: 'table',
    name: 'Таблица как легенда',
    note: 'Без легенды над графиком, метки рядов в строках таблицы',
    kind: 'planFact',
    group: 'new',
    legend: 'table',
    rows: mixed,
    planFill: 'hatch',
    props: { mode: 'overlap', focus: 'last', muteOthers: false, labelChip: true },
  },
  {
    id: 'status',
    name: 'Выполнен ли план',
    note: 'Месяцы ниже плана контуром, легенда статусом в шапке',
    kind: 'planFact',
    group: 'new',
    legend: 'status',
    rows: mixed,
    planFill: 'tick',
    props: {
      mode: 'overlap',
      frontWidth: 0.72,
      focus: 'last',
      muteOthers: false,
      labelChip: true,
      status: { planKey: 'plan', missed: 'outline' },
      grid: false,
      axes: { yVisible: false },
    },
  },
  {
    id: 'mono',
    name: 'Монохром',
    note: 'Без цвета: факт тёмный, план светло-серый, легенда внизу слева',
    kind: 'planFact',
    group: 'new',
    legend: 'bottom',
    mono: true,
    rows: mixed,
    planFill: 'light',
    props: {
      mode: 'overlap',
      frontWidth: 0.6,
      focus: 'last',
      muteOthers: false,
      labelChip: true,
      grid: false,
      axes: { ySide: 'right' },
    },
  },
];

const variants: Variant[] = [
  {
    id: 'focus',
    name: 'Фокус',
    note: 'Один показатель, выбранный месяц цветом, линия плана',
    kind: 'planFact',
    factOnly: true,
    props: {
      focus: 'last',
      labelChip: true,
      corners: 'all',
      target: { value: 70, label: 'План' },
      grid: false,
      axes: { yVisible: false },
    },
  },
  {
    id: 'behind',
    name: 'План позади',
    note: 'План штриховкой за фактом',
    kind: 'planFact',
    planFill: 'hatch',
    props: { mode: 'overlap', focus: 'last', muteOthers: false, labelChip: true },
  },
  {
    id: 'tick',
    name: 'Отметка плана',
    note: 'План чертой на уровне плана',
    kind: 'planFact',
    planFill: 'tick',
    props: {
      mode: 'overlap',
      frontWidth: 0.72,
      focus: 'last',
      muteOthers: false,
      labelChip: true,
    },
  },
  {
    id: 'side',
    name: 'Рядом',
    note: 'Факт и светлый план рядом, точное сравнение по оси',
    kind: 'planFact',
    planFill: 'light',
    props: {
      mode: 'grouped',
      barGap: 2,
      focus: 'last',
      muteOthers: false,
      labelChip: true,
    },
  },
  {
    id: 'quiet',
    name: 'Тихий',
    note: 'Без оси и сетки, выбранный месяц цветом, план отметкой',
    kind: 'planFact',
    planFill: 'tick',
    props: {
      mode: 'overlap',
      frontWidth: 0.72,
      focus: 'last',
      labelChip: true,
      grid: false,
      axes: { yVisible: false },
    },
  },
  {
    id: 'rating-behind',
    name: 'Рейтинг, план позади',
    note: 'По убыванию факта, план штриховкой',
    kind: 'rating',
    planFill: 'hatch',
    props: {
      horizontal: true,
      sort: 'desc',
      mode: 'overlap',
      focus: 'max',
      muteOthers: false,
      labelChip: true,
      valueLabels: true,
    },
  },
  {
    id: 'rating-tick',
    name: 'Рейтинг, отметка плана',
    note: 'Выбранное подразделение цветом, план чертой',
    kind: 'rating',
    planFill: 'tick',
    props: {
      horizontal: true,
      sort: 'desc',
      mode: 'overlap',
      frontWidth: 0.72,
      focus: 'max',
      labelChip: true,
      grid: false,
      axes: { xVisible: false },
      valueLabels: true,
    },
  },
  {
    id: 'stack',
    name: 'Накопление',
    note: 'Части с зазором, итог по кварталу',
    kind: 'structure',
    props: { mode: 'stacked', segmentGap: 3, focus: 'last', muteOthers: false, labelChip: true },
  },
  {
    id: 'percent',
    name: '100%',
    note: 'Доли частей в квартале',
    kind: 'structure',
    props: { mode: 'percent', segmentGap: 3, focus: 'last', muteOthers: false, labelChip: true },
  },
];

const sections: { kind: Kind; title: string; group?: 'new' }[] = [
  { kind: 'planFact', title: 'План и факт, новые направления 25.11', group: 'new' },
  { kind: 'planFact', title: 'План и факт по месяцам' },
  { kind: 'rating', title: 'Рейтинг подразделений' },
  { kind: 'structure', title: 'Структура' },
];

const source: Record<Kind, { rows: Row[]; key: string; title: string; sub: string }> = {
  planFact: { rows: monthly, key: 'month', title: 'Продажи', sub: 'Факт и план 2026, млн ₽' },
  rating: {
    rows: ratingBars,
    key: 'unit',
    title: 'Исполнение плана',
    sub: 'Регионы, млн ₽',
  },
  structure: {
    rows: structureBars,
    key: 'quarter',
    title: 'Расходы',
    sub: 'По кварталам 2026, млн ₽',
  },
};

function seriesFor(v: Variant, theme: ThemeName): Series[] {
  const colors = chartColors(theme, true);
  if (v.kind === 'structure')
    return structureParts.map((p) => ({
      key: p.key,
      label: p.label,
      color: dataPaint(theme, p.token),
    }));
  const fact = {
    key: 'actual',
    label: 'Факт',
    color: v.mono ? 'var(--ink)' : colors.actual,
  };
  const plan = {
    key: 'plan',
    label: 'План',
    color: v.mono ? dataPaint(theme, 'data-gray') : colors.plan,
  };
  return v.factOnly ? [fact] : [fact, plan];
}

function Marker({ fill, color }: { fill: BarFill | 'target'; color: string }) {
  if (fill === 'tick' || fill === 'target')
    return (
      <svg width="14" height="10" aria-hidden="true">
        <line
          x1="1"
          x2="13"
          y1="5"
          y2="5"
          stroke="var(--ink)"
          strokeWidth={fill === 'tick' ? 3 : 1.5}
          strokeDasharray={fill === 'target' ? '3 2' : undefined}
          strokeLinecap="round"
        />
      </svg>
    );
  return (
    <svg width="10" height="10" aria-hidden="true">
      <defs>
        <pattern
          id={'legend-hatch-' + color.length}
          patternUnits="userSpaceOnUse"
          width="4"
          height="4"
          patternTransform="rotate(45)"
        >
          <rect width="4" height="4" fill={color} fillOpacity="0.16" />
          <rect width="1.6" height="4" fill={color} fillOpacity="0.7" />
        </pattern>
      </defs>
      {fill === 'outline' ? (
        <rect x="0.75" y="0.75" width="8.5" height="8.5" rx="2.5" fill="none" stroke={color} strokeWidth="1.5" />
      ) : (
        <rect
          width="10"
          height="10"
          rx="3"
          fill={fill === 'hatch' ? `url(#legend-hatch-${color.length})` : color}
          fillOpacity={fill === 'light' ? 0.34 : 1}
        />
      )}
    </svg>
  );
}

function Card({ v, g }: { v: Variant; g: Global }) {
  const src = { ...source[v.kind], rows: v.rows ?? source[v.kind].rows };
  const [hidden, setHidden] = useState<string[]>([]);
  const allSeries = seriesFor(v, g.theme);
  const series = allSeries.filter((s, i) => i === 0 || !hidden.includes(s.key));
  const first = series[0].key;
  const data = sortRows(src.rows, first, v.props.sort ?? 'none');
  const [picked, pick] = useState<number>();
  const fallback = initialFocus(data, first, v.props.focus ?? 'last');
  const index = picked ?? (fallback >= 0 ? fallback : data.length - 1);
  const row = data[index];
  const prev = data[index - 1];
  const num = (r: Row | undefined, key: string) =>
    typeof r?.[key] === 'number' ? (r[key] as number) : undefined;
  const narrow = g.width < 400;

  let kpi: ReactNode;
  let head: string[] = [];
  let lines: ReactNode[][] = [];
  if (v.kind === 'structure') {
    const total = (r?: Row) =>
      series.reduce((sum, s) => sum + (num(r, s.key) ?? 0), 0);
    const now = total(row);
    const before = prev ? total(prev) : undefined;
    const change = before ? ((now - before) / before) * 100 : undefined;
    kpi = (
      <>
        <b>{number.format(now)}</b>
        <small>{unit}</small>
        {change != null && (
          <span className={'bars-chip ' + (change >= 0 ? 'up' : 'down')}>
            {signed.format(Math.round(change))}%
          </span>
        )}
        <small>{String(row[src.key])}</small>
      </>
    );
    head = [String(row[src.key]), 'Сумма', 'Доля'];
    lines = series.map((s) => [
      s.label,
      number.format(num(row, s.key) ?? 0) + ' ' + unit,
      now ? Math.round(((num(row, s.key) ?? 0) / now) * 100) + '%' : '',
    ]);
  } else {
    const fact = num(row, 'actual') ?? 0;
    const plan = num(row, 'plan') ?? 0;
    const done = plan ? Math.round((fact / plan) * 100) : undefined;
    const factPrev = num(prev, 'actual');
    const change =
      v.kind === 'planFact' && factPrev ? ((fact - factPrev) / factPrev) * 100 : undefined;
    kpi = (
      <>
        <b>{number.format(fact)}</b>
        <small>{unit}</small>
        {change != null ? (
          <>
            <span className={'bars-chip ' + (change >= 0 ? 'up' : 'down')}>
              {signed.format(Math.round(change))}%
            </span>
            <small>к {String(prev?.[src.key]).toLowerCase()}</small>
          </>
        ) : (
          done != null && (
            <span className={'bars-chip ' + (done >= 100 ? 'up' : 'down')}>
              {done}% плана
            </span>
          )
        )}
      </>
    );
    head = [String(row[src.key]), 'Значение'];
    lines = [
      ['Факт', number.format(fact) + ' ' + unit],
      ['План', number.format(plan) + ' ' + unit],
      [
        'Отклонение',
        <span className={fact - plan >= 0 ? 'up' : 'down'}>
          {signed.format(fact - plan) + ' ' + unit}
        </span>,
      ],
      ['Исполнение', done != null ? done + '%' : 'нет данных'],
    ];
  }

  const fills: Partial<Record<string, BarFill>> = v.planFill ? { plan: v.planFill } : {};
  const legend = allSeries.map((s) => (
    <span key={s.key}>
      <Marker fill={fills[s.key] ?? 'solid'} color={s.color} />
      {s.label}
    </span>
  ));
  if (v.props.target)
    legend.push(
      <span key="target">
        <Marker fill="target" color="" />
        {v.props.target.label} {number.format(v.props.target.value)}
      </span>
    );

  return (
    <section className="bars-variant" style={{ width: g.width }}>
      <header>
        <strong>{v.name}</strong>
        <span>{v.note}</span>
      </header>
      <div className="bars-card">
        <div className="bars-card-head">
          <div>
            <div className="bars-card-title">{src.title}</div>
            <div className="bars-card-sub">{src.sub}</div>
          </div>
          <div className="bars-head-side">
            {v.legend === 'header' && (
              <div className="bars-legend bars-legend-head">{legend}</div>
            )}
            <span className="bars-dots" aria-hidden="true">
              •••
            </span>
          </div>
        </div>
        <div className={'bars-kpi' + (v.bigKpi ? ' big' : '')}>{kpi}</div>
        {(v.legend ?? 'row') === 'row' && <div className="bars-legend">{legend}</div>}
        {v.legend === 'status' && (
          <div className="bars-legend">
            <span>
              <Marker fill="solid" color={allSeries[0].color} />
              План выполнен
            </span>
            <span>
              <Marker fill="outline" color={allSeries[0].color} />
              Не выполнен
            </span>
            <span>
              <Marker fill="tick" color="" />
              План
            </span>
          </div>
        )}
        {v.legend === 'chips' && (
          <div className="bars-chips">
            {allSeries.map((s, i) => {
              const on = i === 0 || !hidden.includes(s.key);
              return (
                <button
                  key={s.key}
                  aria-pressed={on}
                  disabled={i === 0}
                  onClick={() =>
                    setHidden((h) =>
                      h.includes(s.key) ? h.filter((k) => k !== s.key) : [...h, s.key]
                    )
                  }
                >
                  <Marker fill={fills[s.key] ?? 'solid'} color={s.color} />
                  {s.label}
                </button>
              );
            })}
          </div>
        )}
        <BarChart
          title={src.title}
          data={src.rows}
          categoryKey={src.key}
          series={series}
          chartTheme={{
            ...chartThemes[g.theme],
            grid: { stroke: `var(--data-gray-light, ${g.theme === 'light' ? '#E8EEF2' : '#23292D'})` },
          }}
          height={
            v.kind === 'rating' ? Math.max(g.height, src.rows.length * 30) : g.height
          }
          motion={{ enabled: true, duration: 500 }}
          tooltip={{ enabled: true, unit }}
          tooltipShared
          bandFill={g.bandFill}
          radius={g.radius}
          mutedOpacity={g.muted}
          fills={fills}
          {...v.props}
          axes={{ fontSize: 12, ...v.props.axes }}
          valueLabels={v.props.valueLabels ?? g.labels}
          selectedIndex={index}
          onSelect={(_r, i) => pick(i)}
        />
        {v.legend === 'bottom' && (
          <div className="bars-legend bars-legend-bottom">{legend}</div>
        )}
        {g.table && (
          <table className="chart-lab-plan-table">
            <thead>
              <tr>
                {head
                  .slice(0, narrow && head.length > 2 ? 2 : head.length)
                  .map((h, i) => (
                    <th key={h + i} className={i ? 'num' : undefined}>
                      {h}
                    </th>
                  ))}
              </tr>
            </thead>
            <tbody>
              {lines.map((line, r) => (
                <tr key={r}>
                  {line
                    .slice(0, narrow && line.length > 2 ? 2 : line.length)
                    .map((cell, i) => (
                      <td key={i} className={i ? 'num' : undefined}>
                        {i === 0 && v.legend === 'table' && allSeries[r] ? (
                          <span className="bars-cell-mark">
                            <Marker
                              fill={fills[allSeries[r].key] ?? 'solid'}
                              color={allSeries[r].color}
                            />
                            {cell}
                          </span>
                        ) : (
                          cell
                        )}
                      </td>
                    ))}
                </tr>
              ))}
            </tbody>
          </table>
        )}
      </div>
    </section>
  );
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
    <span className="bars-seg" role="group" aria-label={label}>
      {options.map(([v, name]) => (
        <button key={String(v)} aria-pressed={v === value} onClick={() => onChange(v)}>
          {name}
        </button>
      ))}
    </span>
  );
}

function App() {
  const [g, setG] = useState<Global>(load);
  useEffect(() => {
    try {
      window.localStorage.setItem(storageKey, JSON.stringify(g));
    } catch {
      // без хранилища настройки живут до перезагрузки
    }
  }, [g]);
  const set = <K extends keyof Global>(key: K, value: Global[K]) =>
    setG((prev) => ({ ...prev, [key]: value }));
  const range = (
    key:
      | 'bandFill'
      | 'radius'
      | 'muted'
      | 'height'
      | 'glow',
    label: string,
    min: number,
    max: number,
    step = 1,
    suffix = ''
  ) => (
    <label className="bars-range">
      {label}
      <input
        type="range"
        min={min}
        max={max}
        step={step}
        value={g[key]}
        onChange={(e) => set(key, Number(e.target.value))}
      />
      <output>
        {key === 'muted' || key === 'glow'
          ? Math.round(g[key] * 100) + '%'
          : g[key] + suffix}
      </output>
    </label>
  );
  return (
    <div className={`bars ${g.theme === 'dark' ? 'dark ' : ''}${sdds[g.theme]}`}>
      <div className="bars-top">
        <h1>Столбцы, варианты</h1>
        <div className="bars-controls">
          <Seg
            label="Набор"
            value={g.set}
            options={[
              ['focus', 'Фокус, компоновки'],
              ['stack', 'Стопки по времени'],
              ['new', 'Новые направления'],
              ['first', 'Первые варианты'],
            ]}
            onChange={(v) => set('set', v)}
          />
          {g.set === 'focus' && (
            <Seg
              label="План на графике"
              value={g.plan ?? 'above'}
              options={[
                ['above', 'План над линией'],
                ['line', 'План в шапке'],
              ]}
              onChange={(v) => set('plan', v)}
            />
          )}
          {g.set === 'focus' && g.button === 'foot' && (
            <Seg
              label="Подвал"
              value={g.foot}
              options={footStyles.map(([v, name]) => [v, name] as [FootStyle, string])}
              onChange={(v) => set('foot', v)}
            />
          )}
          {g.set === 'focus' && (
            <Seg
              label="Кнопка"
              value={g.button}
              options={buttonPlaces.map(([v, name]) => [v, name] as [ButtonPlace, string])}
              onChange={(v) => set('button', v)}
            />
          )}
          <Seg
            label="Тема"
            value={g.theme}
            options={[
              ['light', 'Светлая'],
              ['dark', 'Тёмная'],
            ]}
            onChange={(v) => set('theme', v)}
          />
          {g.set !== 'focus' && g.set !== 'stack' && (
            <Seg
              label="Ширина карточки"
              value={g.width}
              options={[
                [250, '1 колонка'],
                [510, '2 колонки'],
                [770, '3 колонки'],
              ]}
              onChange={(v) => set('width', v)}
            />
          )}
          {range('bandFill', 'Ширина столбцов', 30, 90, 2, '%')}
          {range('radius', 'Скругление столбцов', 0, 12, 4, ' px')}
          {range('muted', 'Насыщенность серого', 0.1, 0.6, 0.02)}
          {g.set === 'focus' || g.set === 'stack'
            ? range('glow', 'Свечение', 0, 1, 0.05)
            : range('height', 'Высота графика', 140, 320, 10, ' px')}
          <label className="bars-check">
            <input
              type="checkbox"
              checked={g.labels}
              onChange={(e) => set('labels', e.target.checked)}
            />
            Значения над столбцами
          </label>
          <label className="bars-check">
            <input
              type="checkbox"
              checked={g.table}
              onChange={(e) => set('table', e.target.checked)}
            />
            Таблица
          </label>
          <button
            className="bars-seg"
            style={{ border: 0, font: 'inherit', padding: '5px 10px', cursor: 'pointer', color: 'var(--secondary)' }}
            onClick={() => setG({ ...initial, theme: g.theme })}
          >
            Сбросить
          </button>
        </div>
      </div>
      {g.set === 'focus' && (
        <FocusDesk
          look={{
            button: g.button,
            foot: g.foot,
            plan: g.plan ?? 'above',
            labels: g.labels,
            current: 'bold',
            theme: g.theme,
            bandFill: g.bandFill,
            radius: g.radius,
            muted: g.muted,
            glow: g.glow,
            table: g.table,
          }}
        />
      )}
      {g.set === 'stack' && (
        <StackDesk
          look={{
            button: 'beside',
            theme: g.theme,
            bandFill: g.bandFill,
            radius: g.radius,
            muted: g.muted,
            glow: g.glow,
            table: false,
          }}
        />
      )}
      {sections
        .filter((section) => g.set !== 'focus' && g.set !== 'stack' && (section.group === 'new') === (g.set === 'new'))
        .map((section) => (
        <div className="bars-section" key={section.title}>
          <h2>{section.title}</h2>
          <div className="bars-grid">
            {(section.group === 'new' ? fresh : variants)
              .filter((v) => v.kind === section.kind)
              .map((v) => (
                <Card key={v.id + g.theme} v={v} g={g} />
              ))}
          </div>
        </div>
      ))}
    </div>
  );
}

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <App />
  </StrictMode>
);
