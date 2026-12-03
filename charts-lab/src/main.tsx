import {
  lazy,
  Suspense,
  useEffect,
  useRef,
  useState,
  useSyncExternalStore,
} from 'react';
import { createRoot } from 'react-dom/client';
import {
  catalog,
  initialSettings,
  kinds,
  themeOverrides,
  type Kind,
  type Settings,
} from './catalog';
import { PlanTemplateSamplesProvider } from './planTemplateSamples';
import { TemplateLoadProvider } from './TemplateLoadState';
import { CompositionSampleProvider } from './composition/sample-settings';
import { compositionViews } from './composition/views';
import { kpiKinds, kpiOptions } from './kpi/options';
import { KpiSamplesProvider } from './kpi/sample-settings';
import { lineVariantKinds, lineVariantOptions } from './line/variant-options';
import { TrendSamplesProvider, trendPairView } from './trend/sample-settings';

const NativeEditor = lazy(() => import('./NativeEditor'));
const Showcase = lazy(() =>
  import('./Showcase').then((m) => ({ default: m.Showcase }))
);
const Capabilities = lazy(() =>
  import('./Capabilities').then((m) => ({ default: m.Capabilities }))
);
const Templates = lazy(() => import('./Templates'));
const templateDetails = [
  { hash: trendPairView.href, title: trendPairView.title, back: '#templates-trend', View: lazy(() => import('./trend/TrendPairDetails')) },
  ...lineVariantKinds.map((kind) => ({
    hash: lineVariantOptions[kind].href,
    title: lineVariantOptions[kind].name,
    back: '#templates-trend',
    View: lazy(() => import('./trend/LineVariantDetails').then(({ default: LineVariantDetails }) => ({
      default: function LineVariantView({ theme }: { theme: Settings['theme'] }) {
        return <LineVariantDetails kind={kind} theme={theme} />;
      },
    }))),
  })),
  { hash: '#templates-area', title: 'Варианты областей', back: '#templates-plan', View: lazy(() => import('./area/main')) },
  { hash: '#templates-period-plan', title: 'Размеры и настройки столбцов', back: '#templates-plan', View: lazy(() => import('./period-plan/PeriodPlanDetails')) },
  {
    hash: compositionViews.ring.href,
    title: compositionViews.ring.detailTitle,
    back: '#templates-structure',
    View: lazy(() => import('./composition/CompositionDetails').then(({ RingDetails }) => ({ default: RingDetails }))),
  },
  {
    hash: compositionViews.bars.href,
    title: compositionViews.bars.detailTitle,
    back: '#templates-structure',
    View: lazy(() => import('./composition/CompositionDetails').then(({ BarsDetails }) => ({ default: BarsDetails }))),
  },
  {
    hash: compositionViews.mosaic.href,
    title: compositionViews.mosaic.detailTitle,
    back: '#templates-structure',
    View: lazy(() => import('./composition/CompositionDetails').then(({ MosaicDetails }) => ({ default: MosaicDetails }))),
  },
  { hash: '#templates-shares', title: 'Варианты долей', back: '#templates-structure', View: lazy(() => import('./shares/main')) },
  ...kpiKinds.map((kind) => ({
    hash: kpiOptions[kind].href,
    title: kpiOptions[kind].title,
    back: '#templates-indicators',
    View: lazy(() => import('./kpi/KpiDetails').then(({ default: KpiDetails }) => ({
      default: function KpiDetailView({ theme }: { theme: Settings['theme'] }) {
        return <KpiDetails kind={kind} theme={theme} />;
      },
    }))),
  })),
  { hash: '#templates-kpi', title: 'Карточки KPI', back: '#templates-indicators', View: lazy(() => import('./Cards').then((m) => ({ default: m.Cards }))) },
  { hash: '#templates-focus', title: 'В фокусе', back: '#templates', View: lazy(() => import('./focus-screen/TemplateFocus')) },
] as const;
import { Controls } from './Controls';
import { PresetBar } from './PresetBar';
import { loadSaved, saveSettings, type ByKind } from './presets';
import { tableStyle } from './palette';
import sizes from './sizes.json';
import styles from '@sddsjs/sdds_finai/css/sdds_finai_default.module.css';
import './style.css';
import './templates.css';

const kib = (n: number) =>
  (n / 1024).toLocaleString('ru-RU', { maximumFractionDigits: 1 });
const typeLabel: Record<Kind | 'kpi' | 'period-plan' | 'shares-bar' | 'shares-list' | 'shares-columns' | 'shares-mosaic' | 'format', string> = {
  kpi: 'Карточка KPI',
  'period-plan': 'Карточка «Факт и план»',
  'shares-bar': 'Доли одной полосой',
  'shares-list': 'Список долей',
  'shares-columns': 'Доли столбиками',
  'shares-mosaic': 'Мозаика долей',
  format: 'Форматирование числа',
  composed: 'Комбинированная диаграмма',
  radial: 'Радиальная диаграмма',
  funnel: 'Воронка',
  line: 'Линейный график',
  area: 'График с областями',
  bar: 'Столбчатая диаграмма',
  pie: 'Круговая диаграмма',
  scatter: 'Точечная диаграмма',
  radar: 'Радарная диаграмма',
  treemap: 'Карта дерева',
};

function Bundle() {
  return (
    <section className="panel reading">
      <h2>Стоимость импорта</h2>
      <p>
        Количество независимых production-сборок Vite — {sizes.length}. Каждая
        включает React 18.3.1 и React DOM. В таблице показаны размеры
        минифицированных JavaScript и CSS до и после gzip. Каждый файл сжимается отдельно.
      </p>
      <div className="scroll">
        <table>
          <thead>
            <tr>
              <th>Вход потребителя</th>
              <th>JS, КиБ</th>
              <th>JS gzip, КиБ</th>
              <th>JS сверх React, gzip КиБ</th>
              <th>CSS, КиБ</th>
              <th>CSS gzip, КиБ</th>
              <th>Модулей графиков</th>
            </tr>
          </thead>
          <tbody>
            {sizes.map((r) => (
              <tr key={r.mode}>
                <th>
                  {r.mode === 'react'
                    ? 'React и React DOM'
                    : r.mode === 'all'
                    ? 'Все компоненты'
                    : typeLabel[r.mode as keyof typeof typeLabel]}
                </th>
                <td>{kib(r.bytes)}</td>
                <td>{kib(r.gzip)}</td>
                <td>{kib(r.gzip - sizes[0].gzip)}</td>
                <td>{kib(r.cssBytes)}</td>
                <td>{kib(r.cssGzip)}</td>
                <td>{r.wrappers.length}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      <h3>Что попало в импорт линии</h3>
      <p>
        В сборке с <code>@chart-lab/charts/line</code> осталась одна обёртка.
        Среди модулей каталога Recharts <code>chart/</code> сборщик сохранил{' '}
        {sizes.find((r) => r.mode === 'line')?.engines.join(', ')}. Шкалы,
        состояние, оси и подсказка дают заметную общую стоимость уже у первого
        графика.
      </p>
      <p>
        Импорт <code>@chart-lab/charts/period-plan</code> включает карточку
        «Факт и план» и её обёртку столбчатой диаграммы. В CSS входят стили
        карточки и темы SDDS FinAI.
      </p>
      <p>
        В лаборатории <code>React.lazy</code> загружает выбранный вид. На
        витрине графики подгружаются по мере прокрутки. Для обычного экрана
        достаточно статического импорта нужного вида. Для загрузки по открытию
        экрана используйте динамический импорт.
      </p>
      <pre>
        {
          "const Line = lazy(() => import('@chart-lab/charts/line')\n  .then(({ LineChart }) => ({ default: LineChart })));"
        }
      </pre>
      <p>
        Воспроизведение в каталоге <code>charts-lab</code> —{' '}
        <code>pnpm measure</code>. Размер по сети зависит от сборщика
        приложения, кеша и сжатия на сервере.
      </p>
    </section>
  );
}
function DataTable({ data }: { data: object[] }) {
  const keys = [...new Set(data.flatMap((row) => Object.keys(row)))];
  return (
    <div className="scroll">
      <table>
        <thead>
          <tr>
            {keys.map((k) => (
              <th key={k}>{k}</th>
            ))}
          </tr>
        </thead>
        <tbody>
          {data.map((row, i) => (
            <tr key={i}>
              {keys.map((key) => {
                const value = (row as Record<string, unknown>)[key];
                return <td key={key}>{value == null ? '—' : String(value)}</td>;
              })}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
const sections = [
  { hash: '#showcase', label: 'Витрина' },
  { hash: '#templates', label: 'Шаблоны' },
  { hash: '#lab', label: 'Лаборатория' },
  { hash: '#capabilities', label: 'Возможности' },
  { hash: '#sizes', label: 'Размер импорта' },
] as const;

function subscribeToSection(notify: () => void) {
  const onHashChange = (event: HashChangeEvent) => {
    if (event.newURL === window.location.href) {
      const previousHash = new URL(event.oldURL).hash;
      recordDetailSource(previousHash === '' || previousHash === '#showcase');
    }
    notify();
  };
  window.addEventListener('hashchange', onHashChange);
  window.addEventListener('popstate', notify);
  return () => {
    window.removeEventListener('hashchange', onHashChange);
    window.removeEventListener('popstate', notify);
  };
}

function currentHash() {
  return window.location.hash;
}

function templateHashFor(hash: string) {
  return hash === '#cards' ? '#templates-kpi'
    : hash === '#templates-line' ? '#templates-trend'
    : hash;
}

function currentFromShowcase() {
  return window.history.state?.fromShowcase === true;
}

// Новый переход по якорю создаёт запись без состояния. При возврате читаем сохранённый источник.
function recordDetailSource(fromShowcase: boolean) {
  const state = window.history.state;
  const hash = templateHashFor(currentHash());
  if (typeof state?.fromShowcase !== 'boolean' && templateDetails.some((detail) => detail.hash === hash)) {
    window.history.replaceState({ ...state, fromShowcase }, '');
  }
}

// Тема системы, если сохранённой темы ещё нет (первое открытие стенда).
// Сохранённая тема по-прежнему главнее
function systemTheme(): Settings['theme'] {
  return window.matchMedia?.('(prefers-color-scheme: dark)').matches ? 'dark' : 'light';
}

function Lab() {
  const [saved] = useState(loadSaved);
  const [kind, setKind] = useState<Kind>('line');
  const [theme, setTheme] = useState<Settings['theme']>(() => saved.theme ?? systemTheme());
  const [byKind, setByKind] = useState<ByKind>(saved.byKind);
  useEffect(() => saveSettings(theme, byKind), [theme, byKind]);
  const s = { ...(byKind[kind] ?? initialSettings(kind)), theme };
  const set = (next: Settings) =>
    setByKind((previous) => ({ ...previous, [kind]: next }));
  const hash = useSyncExternalStore(subscribeToSection, currentHash);
  const fromShowcase = useSyncExternalStore(subscribeToSection, currentFromShowcase);
  const templateHash = templateHashFor(hash);
  const detail = templateDetails.find(({ hash }) => hash === templateHash);
  const inTemplates = templateHash === '#templates' || templateHash.startsWith('#templates-');
  const page = inTemplates ? '#templates' : sections.find((section) => section.hash === hash)?.hash ?? '#showcase';
  useEffect(() => {
    if (detail) window.scrollTo(0, 0);
  }, [detail]);
  const [tab, setTab] = useState('Пример кода');
  const [repeat, replay] = useState(0);
  const labTab = useRef<HTMLButtonElement>(null);
  function openLab(next: Kind) {
    setKind(next);
    window.location.hash = '#lab';
    labTab.current?.focus();
  }
  const item = catalog[kind];
  const { data, chartTheme: _theme, ...props } = item.props(s);
  const overrides = Object.entries(themeOverrides(s));
  const baseTheme = 'chartThemes.' + s.theme;
  const themeCode = overrides.length
    ? [
        '{',
        '      ...' + baseTheme + ',',
        ...overrides.map(
          ([key, value]) =>
            '      ' +
            key +
            ': ' +
            JSON.stringify(value, null, 2).replaceAll('\n', '\n      ') +
            ','
        ),
        '    }',
      ].join('\n')
    : baseTheme;
  const code =
    'import { ' +
    item.name +
    " } from '@chart-lab/charts/" +
    kind +
    "';\n" +
    "import { chartThemes } from '@chart-lab/charts/theme';\n\n" +
    'export function Example() {\n  return <' +
    item.name +
    '\n    data={data}\n' +
    '    chartTheme={' +
    themeCode +
    '}\n' +
    Object.entries(props)
      .filter(([, value]) => value !== undefined)
      .map(
        ([key, value]) =>
          '    ' +
          key +
          '={' +
          JSON.stringify(value, null, 2).replaceAll('\n', '\n    ') +
          '}'
      )
      .join('\n') +
    '\n  />;\n}\n\n' +
    'const data = [\n' +
    data.map((row) => '  ' + JSON.stringify(row)).join(',\n') +
    '\n];';
  return (
    <div className={`lab ${styles[s.theme]}`} style={tableStyle(s.theme)}>
      <header className="mast">
        <div className="wrap mastin">
          <div className="brand">
            <span className="mark" aria-hidden="true">
              <i />
              <i />
              <i />
              <i />
            </span>
            Атлас графиков
          </div>
          <div className="mast-actions">
            <label>
              Тема{' '}
              <select
                aria-label="Тема таблицы и графика"
                value={s.theme}
                onChange={(e) =>
                  setTheme(e.target.value === 'dark' ? 'dark' : 'light')
                }
              >
                <option value="light">Светлая</option>
                <option value="dark">Тёмная</option>
              </select>
            </label>
            <a href="https://github.com/PavelPotapov/testCharts">GitHub</a>
          </div>
        </div>
      </header>
      <main className="wrap">
        <header className="hero">
          <div>
            {page !== '#showcase' && <div className="eyebrow">RECHARTS / 3.11.0</div>}
            <h1>
              {detail?.title ?? (page === '#showcase'
                ? 'Витрина графиков'
                : page === '#templates'
                ? 'Шаблоны графиков'
                : 'Лаборатория графиков')}
            </h1>
            {!detail && <p>
              {page === '#showcase'
                ? 'Графики дизайн-системы на\u00a0Recharts 3.11, данные передаются свойствами'
                : page === '#templates'
                ? 'Выберите вариант и наведите на график, чтобы посмотреть значения.'
                : 'Настройте график, посмотрите код и оцените стоимость импорта.'}
            </p>}
          </div>
        </header>
        <nav className="nav" aria-label="Разделы">
          {sections.map(({ hash, label }) => (
            <button
              key={hash}
              ref={hash === '#lab' ? labTab : undefined}
              aria-pressed={page === hash}
              onClick={() => {
                window.location.hash = hash;
              }}
            >
              {label}
            </button>
          ))}
        </nav>
        {page === '#showcase' ? (
          <Suspense fallback={<p role="status">Загрузка витрины…</p>}>
            <Showcase theme={s.theme} openLab={openLab} />
          </Suspense>
        ) : page === '#templates' ? (
          <PlanTemplateSamplesProvider>
            <Suspense fallback={<p role="status">Загрузка шаблонов…</p>}>
              {detail ? (
                <>
                  <a className="template-back" href={fromShowcase ? '#showcase' : detail.back}>
                    {fromShowcase ? '← К витрине'
                      : detail.back === '#templates-structure' ? '← К составу целого'
                      : detail.back === '#templates-indicators' ? '← К показателям KPI'
                      : '← К шаблонам'}
                  </a>
                  <detail.View theme={s.theme} />
                </>
              ) : <Templates theme={s.theme} hash={templateHash} />}
            </Suspense>
          </PlanTemplateSamplesProvider>
        ) : page === '#lab' ? (
          <>
            <div className="types" aria-label="Вид графика">
              {kinds.map((k) => (
                <button
                  key={k}
                  aria-pressed={k === kind}
                  onClick={() => setKind(k)}
                >
                  {catalog[k].label}
                </button>
              ))}
            </div>
            <PresetBar
              kind={kind}
              theme={s.theme}
              byKind={byKind}
              onImport={(nextTheme, imported, first) => {
                setByKind((previous) => ({ ...previous, ...imported }));
                if (nextTheme) setTheme(nextTheme);
                if (first && !imported[kind]) setKind(first);
              }}
            />
            <div className="workspace">
              <div className="viewer">
                <section className="panel plot">
                  <header>
                    <div>
                      <div className="eyebrow">{typeLabel[kind]}</div>
                      <h2>{props.title}</h2>
                      <p>{item.note}</p>
                    </div>
                    <button
                      className="replay"
                      disabled={!s.motion || (kind === 'pie' && s.pieEmpty)}
                      onClick={() => replay((r) => r + 1)}
                    >
                      Повторить анимацию
                    </button>
                  </header>
                  <div className="canvas" key={kind + repeat}>
                    <Suspense
                      fallback={
                        <p role="status" style={{ height: s.height }}>
                          Загрузка графика…
                        </p>
                      }
                    >
                      {item.render(s)}
                    </Suspense>
                  </div>
                </section>
                <section className="panel details">
                  <header>
                    <div className="subtabs">
                      {['Пример кода', 'Данные', 'Редактор Recharts'].map(
                        (t) => (
                          <button
                            key={t}
                            aria-pressed={tab === t}
                            onClick={() => setTab(t)}
                          >
                            {t}
                          </button>
                        )
                      )}
                    </div>
                    <div className="details-links">
                      <a
                        href={
                          'https://github.com/PavelPotapov/testCharts/blob/main/charts-lab/charts/' +
                          kind +
                          '.tsx'
                        }
                      >
                        Код адаптера
                      </a>
                      <a
                        href={
                          'https://recharts.github.io/en-US/api/' +
                          item.docs +
                          '/'
                        }
                      >
                        API Recharts
                      </a>
                    </div>
                  </header>
                  {tab === 'Пример кода' ? (
                    <pre>{code}</pre>
                  ) : tab === 'Редактор Recharts' ? (
                    <Suspense
                      fallback={<p role="status">Загрузка редактора…</p>}
                    >
                      <NativeEditor
                        key={kind}
                        kind={kind}
                        settings={s}
                        data={data}
                        onChange={set}
                      />
                    </Suspense>
                  ) : (
                    <DataTable data={data} />
                  )}
                </section>
              </div>
              <Controls kind={kind} settings={s} onChange={set} />
            </div>
          </>
        ) : page === '#capabilities' ? (
          <Suspense
            fallback={<p role="status">Загрузка карты возможностей…</p>}
          >
            <Capabilities initial={kind} openLab={openLab} />
          </Suspense>
        ) : (
          <Bundle />
        )}
      </main>
    </div>
  );
}
recordDetailSource(false);
createRoot(document.getElementById('root')!).render(
  <CompositionSampleProvider>
    <TrendSamplesProvider>
      <KpiSamplesProvider>
        <TemplateLoadProvider>
          <Lab />
        </TemplateLoadProvider>
      </KpiSamplesProvider>
    </TrendSamplesProvider>
  </CompositionSampleProvider>
);
