import { lazy, useLayoutEffect, useRef, useState } from 'react';
import { catalog, donutLooks, type DonutLook, type Settings } from './catalog';
import { settingOptions } from './settingOptions';

const PieChart = lazy(async () => ({
  default: (await import('@chart-lab/charts/pie')).PieChart,
}));

// Четыре варианта, которые дизайнер выбрал 29.11 на странице эскизов.
const compared: DonutLook[] = ['caps', 'focus', 'soft', 'list'];

// Кнопка перехода и чип периода как на странице эскизов 28.11. Общий каркас
// карточки графика ещё ждёт решения дизайнера, здесь он повторяет эскиз,
// чтобы варианты можно было сверить один к одному.
const accent = 'var(--data-blue, #199AF0)';
const track = 'var(--surface-transparent-secondary, #ADB9C238)';
function OpenButton() {
  return (
    <span
      aria-hidden="true"
      style={{
        flex: 'none',
        display: 'inline-grid',
        placeItems: 'center',
        width: 32,
        height: 32,
        borderRadius: '50%',
        color: 'var(--on-dark-text-primary, #F2F5F8F5)',
        background: accent,
        boxShadow: `0 2px 12px color-mix(in oklab, ${accent} 45%, transparent)`,
      }}
    >
      <svg width="14" height="14" viewBox="0 0 16 16">
        <path
          d="M3 8h10M9 4l4 4-4 4"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.6"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </svg>
    </span>
  );
}
function PeriodChip() {
  return (
    <span
      style={{
        flex: 'none',
        display: 'inline-flex',
        alignItems: 'center',
        gap: 4,
        padding: '4px 10px',
        borderRadius: 999,
        fontSize: 12,
        lineHeight: '16px',
        background: track,
        whiteSpace: 'nowrap',
      }}
    >
      2026
      <svg width="10" height="10" viewBox="0 0 10 10" aria-hidden="true">
        <path
          d="M2 3.5 5 6.5 8 3.5"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.4"
          strokeLinecap="round"
        />
      </svg>
    </span>
  );
}

// Карточка рабочего стола 250 на 250 или 510 на 250: отступ 16, скругление 20,
// полупрозрачная поверхность SDDS с отсветом акцента в углу, шапка 24 px,
// тело графика 186 px. Заголовок короче в одну колонку.
export function RingCard({ width, settings }: { width: number; settings: Settings }) {
  const structure = settings.donutData === 'structure';
  const title =
    width < 360
      ? structure
        ? 'Расходы'
        : 'Продажи'
      : structure
      ? 'Расходы по статьям'
      : 'Источники продаж';
  return (
    <article
      style={{
        boxSizing: 'border-box',
        width,
        height: 250,
        padding: 16,
        borderRadius: 20,
        background: `radial-gradient(120% 90% at 100% 100%, color-mix(in oklab, ${accent} 9%, transparent) 0%, transparent 62%), var(--surface-transparent-card, var(--surface))`,
        color: 'var(--text-primary, var(--ink))',
        display: 'flex',
        flexDirection: 'column',
        overflow: 'hidden',
      }}
    >
      {/* Шапка блоками div: стили лаборатории для header внутри .plot красят его фоном */}
      <div
        style={{
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'flex-start',
          gap: 8,
        }}
      >
        <div style={{ fontSize: 16, lineHeight: '20px', fontWeight: 600 }}>{title}</div>
        <PeriodChip />
      </div>
      <div style={{ marginTop: 8 }}>
        <PieChart
          {...catalog.pie.props(settings)}
          title={title}
          height={186}
          action={<OpenButton />}
        />
      </div>
    </article>
  );
}

// Кольцо в лаборатории: во всю ширину или в карточках рабочего стола (одна
// колонка 250 px, две 510 px). В режиме сравнения четыре выбранных варианта
// друг под другом, у каждого обе карточки, как на странице эскизов.
// Шрифты по шкале SDDS: заголовок карточки 16 (body-m), подпись варианта 14 (body-s).
// В сравнении у каждого варианта своя раскладка. Цвет свой только у фокуса и
// приглушённых цветов, у капсул и списка цвет из настроек, как переключатель
// «Цвет» на странице эскизов. Толщина, зазор, скругление, данные и число
// долей общие для всех.
export function compareSettings(s: Settings, look: DonutLook): Settings {
  const own = donutLooks[look].settings;
  const fixedTone = look === 'focus' || look === 'soft';
  return {
    ...s,
    donutLook: look,
    donutLayout: own.donutLayout,
    donutTone: fixedTone
      ? own.donutTone
      : s.donutTone === 'soft'
      ? 'categorical'
      : s.donutTone,
  };
}

export function PieStage({ settings: s }: { settings: Settings }) {
  // На витрине у графика окно высотой 218 px: там одно кольцо первого
  // варианта во всю ширину окна, без карточек сравнения.
  const root = useRef<HTMLDivElement>(null);
  const [preview, setPreview] = useState(false);
  useLayoutEffect(() => {
    setPreview(!!root.current?.closest('.preview-canvas'));
  }, []);
  const looks = s.donutCompare
    ? compared.map((look) => ({ look, s: compareSettings(s, look) }))
    : [{ look: s.donutLook, s }];
  if (preview)
    return (
      <div ref={root}>
        <PieChart {...catalog.pie.props(compareSettings(s, compared[0]))} />
      </div>
    );
  if (s.donutCard === 'lab' && !s.donutCompare)
    return (
      <div ref={root}>
        <PieChart {...catalog.pie.props(s)} />
      </div>
    );
  const widths =
    s.donutCard === '250' ? [250] : s.donutCard === '510' ? [510] : [250, 510];
  return (
    <div
      ref={root}
      style={{
        display: 'flex',
        flexDirection: 'column',
        gap: 28,
        padding: 20,
        borderRadius: 12,
        background: 'var(--background-primary, var(--page))',
      }}
    >
      {looks.map(({ look, s: cardSettings }) => (
        <figure key={look} style={{ margin: 0 }}>
          {s.donutCompare && (
            <figcaption style={{ marginBottom: 10, fontSize: 14, maxWidth: 780 }}>
              <strong>
                {settingOptions.donutLook.find(([v]) => v === look)?.[1]}
              </strong>
              <br />
              <span style={{ opacity: 0.7 }}>{donutLooks[look].note}</span>
            </figcaption>
          )}
          <div
            style={{
              display: 'flex',
              flexWrap: 'wrap',
              gap: 20,
              alignItems: 'flex-start',
            }}
          >
            {widths.map((width) => (
              <RingCard key={width} width={width} settings={cardSettings} />
            ))}
          </div>
        </figure>
      ))}
    </div>
  );
}
