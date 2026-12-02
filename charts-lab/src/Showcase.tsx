import {
  Fragment,
  Suspense,
  useEffect,
  useLayoutEffect,
  useMemo,
  useRef,
  useState,
  type CSSProperties,
  type ReactNode,
} from 'react';
import type { ThemeName } from '@chart-lab/charts/theme';
import { defaultCardRadius } from '../charts/core/card-radius.js';
import {
  catalog,
  initialSettings,
  kinds,
  type Kind,
  type Settings,
} from './catalog';
// Карточки и демо-данные те же, что в галерее «Шаблоны»
import KpiPreview from './kpi/KpiPreview';
import type { KpiKind, KpiSize } from './kpi/options';
import { TrendPairCard } from './trend/TrendPairCard';
import { trendDemoMotionEnabled, trendSamples } from './trend/demo-data';
import { trendPairView } from './trend/sample-settings';
import { AreaDemoCard } from './area/focus';
import { defaultAreaAppearance } from './area/look';
import { PeriodPlanCard } from '@chart-lab/charts/period-plan';
import { periodPlanData } from './period-plan/demo-data';
import { formatPeriodPlanData } from './period-plan/demo-source';
import { compositionSamples } from './composition/demo-data';
import { compositionViews } from './composition/views';
import './showcase.css';
// Полные примеры для кнопки «Скопировать пример»: настоящие файлы, их проверяет tsc при сборке стенда
import kpiExample from './examples/kpi.tsx?raw';
import lineExample from './examples/line.tsx?raw';
import areaExample from './examples/area.tsx?raw';
import barsSource from './examples/bars.tsx?raw';
import comboExample from './examples/combo.tsx?raw';
import ringExample from './examples/ring.tsx?raw';
import sharesExample from './examples/shares.tsx?raw';

// Витрина: сверху карточки дизайн-системы в размерах рабочего стола (ячейка 250, зазор 10,
// широкая карточка 510 на 250), под каждой строка подключения и полный пример для копирования.
// Ниже простые графики Recharts с видом по умолчанию и виды, которые ещё ждут своего оформления.
// Карточки и их демо-данные те же, что в галерее «Шаблоны»: S 250 на 250 в узкой ячейке,
// M 510 на 250 в широкой. Витрина их только раскладывает.

const NB = '\u00a0';
const cell = 250;
const gap = 10;

const barsExample = barsSource.replace(
  "import { demoSales as sales } from '../period-plan/demo-data';",
  () => `\nconst sales = ${formatPeriodPlanData(periodPlanData.sales)} as const;`,
);

/** Простые графики, у которых уже вид дизайн-системы по умолчанию */
const plainKinds: Kind[] = ['line', 'area', 'bar', 'pie', 'composed'];
/** Остальные виды каталога: новый вид попадает сюда сам */
const soonKinds = kinds.filter((kind) => !plainKinds.includes(kind));

function Preview({ kind, settings }: { kind: Kind; settings: Settings }) {
  const container = useRef<HTMLDivElement>(null);
  const [ready, setReady] = useState(false);
  useEffect(() => {
    if (!container.current || typeof IntersectionObserver === 'undefined') {
      setReady(true);
      return;
    }
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setReady(true);
          observer.disconnect();
        }
      },
      { rootMargin: '160px' }
    );
    observer.observe(container.current);
    return () => observer.disconnect();
  }, []);
  return (
    <div
      className="preview-canvas"
      ref={container}
      style={{ height: settings.height }}
    >
      {ready && (
        <Suspense fallback={<span role="status">Загрузка графика…</span>}>
          {catalog[kind].render(settings)}
        </Suspense>
      )}
    </div>
  );
}

/* ---------- Карточки дизайн-системы ---------- */

// Каркас карточки простого графика, как в лаборатории (CardStage): отступ 16, скругление 20,
// полупрозрачная поверхность SDDS с отсветом акцента в углу, шапка 20 px
const accent = 'var(--data-blue, #199AF0)';
function Frame({ width, title, children }: { width: number; title: string; children: ReactNode }) {
  return (
    <article
      className="vitrina-frame"
      style={{
        width,
        background: `radial-gradient(120% 90% at 100% 100%, color-mix(in oklab, ${accent} 9%, transparent) 0%, transparent 62%), var(--surface-transparent-card, var(--surface))`,
      }}
    >
      <div className="vitrina-frame-title">{title}</div>
      <div style={{ marginTop: 8 }}>{children}</div>
    </article>
  );
}

type Size = 's' | 'm';

interface CardItem {
  key: string;
  /** Для чтения с экрана: что за карточка */
  name: string;
  /** Строка даёт карточку целиком, иначе только график внутри карточки */
  whole?: boolean;
  /** Строка подключения для показанного размера: все обязательные свойства, данные переменными.
   * Собирается внутри полного примера вместо его вызова */
  code: (size: Size) => string;
  /** Полный пример: импорты, данные и вызов, который даёт показанный вид */
  example: string;
  /** Куда ведёт «Настроить»: страница вариантов в оболочке или вид в лаборатории */
  tune: string | Kind;
  /** Во всю ширину сетки, иначе в две ячейки */
  full?: boolean;
  card: (size: Size) => ReactNode;
}

// Пример в буфер обмена. Без доступа к буферу (страница не по https) через скрытое поле
function CopyExample({ text, name }: { text: string; name: string }) {
  const [copied, setCopied] = useState(false);
  useEffect(() => {
    if (!copied) return;
    const timer = window.setTimeout(() => setCopied(false), 1600);
    return () => window.clearTimeout(timer);
  }, [copied]);
  const copy = async () => {
    let done = true;
    try {
      await navigator.clipboard.writeText(text);
    } catch {
      const area = document.createElement('textarea');
      area.value = text;
      area.setAttribute('readonly', '');
      area.style.position = 'fixed';
      area.style.opacity = '0';
      document.body.append(area);
      area.select();
      done = document.execCommand('copy');
      area.remove();
    }
    if (done) setCopied(true);
  };
  return (
    <button
      type="button"
      className="vitrina-tune vitrina-copy"
      onClick={copy}
      aria-label={copied ? 'Скопировано' : 'Скопировать пример: ' + name}
      aria-live="polite"
    >
      {/* Обе надписи в одной клетке: ширина кнопки не прыгает, «Настроить» стоит на месте */}
      <span aria-hidden={copied}>Скопировать пример</span>
      <span aria-hidden={!copied}>Скопировано</span>
    </button>
  );
}

function Item({
  item,
  size,
  openLab,
}: {
  item: CardItem;
  size: Size;
  openLab: (kind: Kind) => void;
}) {
  const link = item.tune.startsWith('#');
  return (
    <div
      className={'vitrina-item' + (item.full ? ' full' : '')}
      role="group"
      aria-label={item.name}
    >
      {item.card(size)}
      <div className="vitrina-meta">
        <div className="vitrina-actions">
          <span className="vitrina-scope">{item.whole ? 'Карточка целиком' : 'График'}</span>
          <CopyExample text={forCopy(item, size)} name={item.name} />
          {link ? (
            <a className="vitrina-tune" href={item.tune} aria-label={'Настроить: ' + item.name}>
              Настроить
            </a>
          ) : (
            <button
              type="button"
              className="vitrina-tune"
              onClick={() => openLab(item.tune as Kind)}
              aria-label={'Настроить: ' + item.name}
            >
              Настроить
            </button>
          )}
        </div>
        <code className="vitrina-code">
          {/* Свойство целиком в одной строке: строка переносится только между свойствами */}
          {item.code(size).split(/ (?=[a-zA-Z]+(?:=|\s*\/>))/).map((part, i) => (
            <Fragment key={i}>
              {i > 0 && ' '}
              <span>{part}</span>
            </Fragment>
          ))}
        </code>
      </div>
    </div>
  );
}

// В примерах размерных карточек меняем вызов на показанный размер.
// Относительные импорты приводим к путям от папки charts-lab.
const forCopy = (item: CardItem, size: Size) => item.example
  .replace(`return ${item.code('m')};`, `return ${item.code(size)};`)
  .replaceAll("from '../", "from './src/");

// Карточки с числами раскладкой рабочего стола, как на странице «Карточки KPI»:
// две XS в ячейке S, мини-график и план в S, они же парой XS
function KpiDesk({ theme }: { theme: ThemeName }) {
  const tile = (kind: KpiKind, size: KpiSize) => (
    <KpiPreview kind={kind} size={size} dataset="original" theme={theme} />
  );
  return (
    <div className="vitrina-kpi">
      <div className="vitrina-kpi-pair" role="group" aria-label="Две карточки XS в ячейке S">
        {tile('number', 'xs')}
        {tile('delta', 'xs')}
      </div>
      {tile('spark', 's')}
      {tile('progress', 's')}
      <div className="vitrina-kpi-pair" role="group" aria-label="Мини-график и план в двух карточках XS">
        {tile('spark', 'xs')}
        {tile('progress', 'xs')}
      </div>
    </div>
  );
}

const RingCard = compositionViews.ring.Card;
const SharesCard = compositionViews.bars.Card;
const slot = (size: Size) => ({ width: size === 'm' ? 510 : 250, height: 250 });

function useCards(theme: ThemeName): CardItem[] {
  return useMemo(() => {
    const combo: Settings = {
      ...initialSettings('composed'),
      theme,
      height: 186,
      cardWidth: 'lab',
    };
    return [
      {
        key: 'kpi',
        name: 'Карточки с числами',
        whole: true,
        code: () => '<KpiCard theme={theme} title="Расходы на ИТ" value={52} unit={kpiUnits.rubMln} series={expenses} />',
        example: kpiExample,
        tune: '#templates-kpi',
        full: true,
        card: () => <KpiDesk theme={theme} />,
      },
      {
        key: 'line',
        name: trendPairView.title,
        whole: true,
        code: (size) => `<TrendPairCard data={balances} size="${size}" theme={theme} />`,
        example: lineExample,
        tune: trendPairView.href,
        card: (size) => (
          <TrendPairCard data={trendSamples.balances} size={size} theme={theme} motion={trendDemoMotionEnabled()} />
        ),
      },
      {
        key: 'area',
        name: 'Отклонение от темпа',
        whole: true,
        code: (size) => `<PaceAreaCard data={effect} size="${size}" theme={theme} wholeDeviation />`,
        example: areaExample,
        tune: '#templates-area',
        card: (size) => (
          <AreaDemoCard variant="pace" scenario="ok" size={size} theme={theme} appearance={defaultAreaAppearance} cardRadius={defaultCardRadius} />
        ),
      },
      {
        key: 'bars',
        name: 'Факт по месяцам и общий план',
        whole: true,
        code: (size) => `<PeriodPlanCard data={sales} size="${size}" theme={theme} />`,
        example: barsExample,
        tune: '#templates-period-plan',
        card: (size) => <PeriodPlanCard data={periodPlanData.sales} size={size} theme={theme} />,
      },
      {
        key: 'combo',
        name: 'Линия и столбцы',
        code: () => '<ComposedChart title="Факт и план по месяцам" data={sales} categoryKey="month" series={series} currentIndex={10} />',
        example: comboExample,
        tune: 'composed',
        card: (size) => (
          <Frame width={slot(size).width} title={size === 'm' ? 'Факт и план по месяцам' : 'Факт и план'}>
            <Suspense fallback={<div style={{ height: 186 }} />}>
              {catalog.composed.render(combo)}
            </Suspense>
          </Frame>
        ),
      },
      {
        key: 'ring',
        name: compositionViews.ring.title,
        whole: true,
        code: (size) => `<CompositionRingCard data={expenses} size="${size}" theme={theme} />`,
        example: ringExample,
        tune: compositionViews.ring.href,
        card: (size) => (
          <Suspense fallback={<div style={slot(size)} />}>
            <RingCard data={compositionSamples.expenses} size={size} theme={theme} />
          </Suspense>
        ),
      },
      {
        key: 'shares',
        name: compositionViews.bars.title,
        whole: true,
        code: (size) => `<CompositionSharesCard data={expenses} size="${size}" theme={theme} />`,
        example: sharesExample,
        tune: compositionViews.bars.href,
        card: (size) => (
          <Suspense fallback={<div style={slot(size)} />}>
            <SharesCard data={compositionSamples.expenses} size={size} theme={theme} />
          </Suspense>
        ),
      },
    ];
  }, [theme]);
}

/** Сколько ячеек 250 помещается: 4, 2 или 1. При трёх широкая карточка оставила бы дыру */
function useColumns() {
  const ref = useRef<HTMLDivElement>(null);
  const [cols, setCols] = useState(4);
  useLayoutEffect(() => {
    const el = ref.current;
    if (!el) return;
    const update = () => {
      const fit = Math.floor((el.clientWidth + gap) / (cell + gap));
      setCols(fit >= 4 ? 4 : fit >= 2 ? 2 : 1);
    };
    update();
    if (typeof ResizeObserver === 'undefined') return;
    const observer = new ResizeObserver(update);
    observer.observe(el);
    return () => observer.disconnect();
  }, []);
  return [ref, cols] as const;
}

function Panel({
  kind,
  theme,
  openLab,
}: {
  kind: Kind;
  theme: Settings['theme'];
  openLab: (kind: Kind) => void;
}) {
  const item = catalog[kind];
  const settings = { ...initialSettings(kind), theme, height: 218 };
  return (
    <article className="vitrina-panel" aria-labelledby={'preview-' + kind}>
      <header>
        <h3 id={'preview-' + kind}>{item.label}</h3>
        <button
          type="button"
          className="vitrina-tune"
          onClick={() => openLab(kind)}
          aria-label={'Настроить график «' + item.label + '»'}
        >
          Настроить
        </button>
      </header>
      <Preview kind={kind} settings={settings} />
    </article>
  );
}

export function Showcase({
  theme,
  openLab,
}: {
  theme: Settings['theme'];
  openLab: (kind: Kind) => void;
}) {
  const cards = useCards(theme);
  const [ref, cols] = useColumns();
  const wide = cols > 1;
  const size: Size = wide ? 'm' : 's';
  const style = {
    '--vitrina-cols': cols,
    '--vitrina-width': cols > 1 ? cols * cell + (cols - 1) * gap + 'px' : '100%',
  } as CSSProperties;
  return (
    <div
      ref={ref}
      className={'vitrina' + (wide ? '' : ' narrow') + (theme === 'dark' ? ' dark' : '')}
      style={style}
    >
      <section className="vitrina-section" aria-labelledby="vitrina-cards">
        <h2 id="vitrina-cards">Карточки для{NB}дашбордов</h2>
        <div className="vitrina-grid">
          {cards.map((item) => (
            <Item key={item.key} item={item} size={size} openLab={openLab} />
          ))}
        </div>
      </section>
      <section className="vitrina-section" aria-labelledby="vitrina-plain">
        <h2 id="vitrina-plain">Простые графики Recharts</h2>
        <div className="vitrina-panels">
          {plainKinds.map((kind) => (
            <Panel key={kind} kind={kind} theme={theme} openLab={openLab} />
          ))}
        </div>
      </section>
      <section className="vitrina-section" aria-labelledby="vitrina-soon">
        <h2 id="vitrina-soon">Скоро в{NB}нашем виде</h2>
        <div className="vitrina-panels">
          {soonKinds.map((kind) => (
            <Panel key={kind} kind={kind} theme={theme} openLab={openLab} />
          ))}
        </div>
      </section>
    </div>
  );
}
