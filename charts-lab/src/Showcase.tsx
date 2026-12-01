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
import {
  catalog,
  initialSettings,
  kinds,
  type Kind,
  type Settings,
} from './catalog';
import { CardsPreview } from './Cards';
import { RingCard } from './PieStage';
import { initialLook as lineLook, PairCard } from './line/variants';
import { initialLook as areaLook, variants as areaVariants } from './area/focus';
import {
  initialLook as sharesLook,
  variants as sharesVariants,
  VariantCards,
  type Variant,
} from './shares/desk';
import {
  demoFocus,
  FocusBeside,
  FocusCompactBeside,
  type FocusLook,
} from './bars/focus';
import './line/line.css';
import './area/area.css';
import './shares/shares.css';
import './showcase.css';

// Витрина: сверху карточки дизайн-системы в размерах рабочего стола (ячейка 250, зазор 10,
// широкая карточка 510 на 250), под каждой строка подключения. Ниже простые графики Recharts
// с видом по умолчанию и виды, которые ещё ждут своего оформления.
// Карточки и их демо-данные берутся со страниц шаблонов, витрина их только раскладывает.

const NB = '\u00a0';
const cell = 250;
const gap = 10;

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

// Столбцы «Фокус» как на экране «В фокусе»: число рядом с графиком, полоса исполнения плана
const focusLook = (theme: ThemeName): FocusLook => ({
  button: 'beside',
  foot: 'progress',
  plan: 'above',
  labels: false,
  current: 'bold',
  theme,
  bandFill: 64,
  radius: 8,
  muted: 0.28,
  glow: 0.35,
  table: false,
});

// Доли по правилу дизайнера 30.11: по умолчанию ни одна не выбрана, все своими цветами, крупно итог.
// Навели или нажали: выбранная яркая, остальные своими цветами приглушённо
const softShares = sharesVariants.find(({ key }) => key === 'soft')!;
const sharesNarrow: Variant = { ...softShares, def: 'none' };
const sharesWide: Variant = {
  ...sharesNarrow,
  render: (look, _wide, sel) => softShares.render(look, true, sel),
};
const PaceCard = areaVariants.find(({ id }) => id === 'pace')!.Card;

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

interface CardItem {
  key: string;
  /** Для чтения с экрана: что за карточка */
  name: string;
  /** Строка подключения: компонент библиотеки и свойства, которые дают этот вид.
   * Короткая, чтобы поместиться под карточкой 510: подписи, ключ категории и полный пример в лаборатории */
  code: string;
  /** Куда ведёт «Настроить»: раздел шаблонов, страница вариантов или вид в лаборатории */
  tune: string | Kind;
  /** Во всю ширину сетки, иначе в две ячейки */
  full?: boolean;
  card: (wide: boolean) => ReactNode;
}

function Item({
  item,
  wide,
  openLab,
}: {
  item: CardItem;
  wide: boolean;
  openLab: (kind: Kind) => void;
}) {
  const link = item.tune.startsWith('#') || item.tune.endsWith('.html');
  return (
    <div
      className={'vitrina-item' + (item.full ? ' full' : '')}
      role="group"
      aria-label={item.name}
    >
      {item.card(wide)}
      <div className="vitrina-meta">
        <code className="vitrina-code">
          {/* Свойство целиком в одной строке: на телефоне строка переносится только между свойствами */}
          {item.code.split(/ (?=[a-zA-Z]+=)/).map((part, i) => (
            <Fragment key={i}>
              {i > 0 && ' '}
              <span>{part}</span>
            </Fragment>
          ))}
        </code>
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
    </div>
  );
}

function useCards(theme: ThemeName): CardItem[] {
  // Вид каждой карточки постоянный между отрисовками: новый объект перезапускал бы анимацию
  return useMemo(() => {
    const skin = theme === 'dark' ? ' dark' : '';
    const line = { ...lineLook, theme };
    const area = { ...areaLook, theme };
    const shares = { ...sharesLook, theme };
    const bars = focusLook(theme);
    const ring: Settings = { ...initialSettings('pie'), theme, donutTone: 'soft' };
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
        code: '<KpiCard title="Расходы на ИТ" value={52} unit="млн ₽" series={points} />',
        tune: '#templates-kpi',
        full: true,
        card: () => <CardsPreview theme={theme} />,
      },
      {
        key: 'line',
        name: 'Линия',
        code: '<LineChart data={days} series={[retail, business]} />',
        tune: '#templates-line',
        card: (wide) => (
          <div className={'vitrina-card lv' + skin}>
            <PairCard look={line} wide={wide} />
          </div>
        ),
      },
      {
        key: 'area',
        name: 'Область',
        code: '<AreaChart data={months} deviation={colors} />',
        tune: '#templates-area',
        card: (wide) => (
          <div className={'vitrina-card av' + skin}>
            <PaceCard look={area} slot={wide ? 'm' : 's'} />
          </div>
        ),
      },
      {
        key: 'bars',
        name: 'Столбцы «Фокус»',
        code: '<BarChart data={months} focus="last" target={plan} />',
        tune: 'bars.html',
        card: (wide) =>
          wide ? (
            <FocusBeside place="right" look={bars} data={demoFocus} />
          ) : (
            <FocusCompactBeside place="under" look={bars} data={demoFocus} />
          ),
      },
      {
        key: 'combo',
        name: 'Линия и столбцы',
        code: '<ComposedChart data={months} series={barAndLine} />',
        tune: 'composed',
        card: (wide) => (
          <Frame width={wide ? 510 : 250} title={wide ? 'Факт и план по месяцам' : 'Факт и план'}>
            <Suspense fallback={<div style={{ height: 186 }} />}>
              {catalog.composed.render(combo)}
            </Suspense>
          </Frame>
        ),
      },
      {
        key: 'ring',
        name: 'Кольцо',
        code: '<PieChart data={parts} layout="caps" tone="soft" />',
        tune: 'pie',
        card: (wide) => (
          <Suspense fallback={<div style={{ width: wide ? 510 : 250, height: 250 }} />}>
            <RingCard width={wide ? 510 : 250} settings={ring} />
          </Suspense>
        ),
      },
      {
        key: 'shares',
        name: 'Доли',
        code: '<SharesBar parts={prepareShares(data)} />',
        tune: '#templates-shares',
        card: (wide) => (
          <div className={'vitrina-card sv' + skin}>
            <VariantCards variant={wide ? sharesWide : sharesNarrow} look={shares} compact />
          </div>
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
            <Item key={item.key} item={item} wide={wide} openLab={openLab} />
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
