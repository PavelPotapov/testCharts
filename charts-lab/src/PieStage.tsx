import { lazy, useLayoutEffect, useRef, useState } from 'react';
import { catalog, donutLooks, type DonutLook, type Settings } from './catalog';
import { RingCardFrame } from './composition/CompositionRingCard';
import { settingOptions } from './settingOptions';

const PieChart = lazy(async () => ({
  default: (await import('@chart-lab/charts/pie')).PieChart,
}));

// Четыре варианта, которые дизайнер выбрал 29.11 на странице эскизов.
const compared: DonutLook[] = ['caps', 'focus', 'soft', 'list'];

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
  const { period, ...chart } = catalog.pie.props(settings);
  return <RingCardFrame width={width} theme={settings.theme} title={title} period={period} chart={chart} />;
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
