import { useCallback, useLayoutEffect, useMemo, useRef, useState, type CSSProperties, type ReactNode } from 'react';
import { Tooltip as TooltipBeta } from '@salutejs/sdds-finai/beta';
import sdds from '@sddsjs/sdds_finai/css/sdds_finai_default.module.css';
import { BarChart, categoryAt, previousMonth, rowOfCategory, type BarChartProps, type HatchStyle } from '@chart-lab/charts/bar';
import { chartColors, chartThemes, type ThemeName } from '@chart-lab/charts/theme';
import { formatNumber, formatSigned, periodTitle, withUnitText } from '@chart-lab/charts/format';
import { defaultCardRadius } from '../../charts/core/card-radius.js';
import { monthly } from '../data/monthly';
import './table.css';

// «Фокус» в каркасе карточек с числами (ветка chart-cards, charts/kpi.tsx):
// скругление 20 px, отсвет цвета в правом нижнем углу, шапка 15 px полужирная,
// чип периода, число 40 px, внизу разница и круглая кнопка со свечением.
// Четыре компоновки под слоты рабочего стола: 250 px, 510 px, 510 на 510.

// Где кнопка перехода: в подвале справа, маленькая в шапке, стрелка у заголовка,
// стрелка у заголовка только при наведении (вся карточка нажимается).
export type ButtonPlace = 'foot' | 'head' | 'title' | 'hover' | 'beside';
export const buttonPlaces: [ButtonPlace, string, string][] = [
  ['foot', 'В подвале справа', 'Синяя кнопка со свечением внизу, как у карточки-тренда'],
  ['head', 'В шапке', 'Маленькая светлая кнопка справа от чипа периода, как у компактной карточки'],
  ['title', 'У заголовка', 'Стрелка сразу после названия, заголовок как ссылка'],
  ['hover', 'При наведении', 'Кнопки нет, вся карточка нажимается, стрелка у заголовка появляется под курсором'],
];

// Как отметить текущий месяц: подписью «сейчас» под ним, линией «сейчас» после него,
// или без отметки, только бледным будущим и словами «текущий месяц» в карточке.
export type CurrentMark = 'bold' | 'label' | 'line' | 'fade';
export const currentMarks: [CurrentMark, string, string][] = [
  ['label', 'Подпись под месяцем', '«сейчас» под текущим месяцем, будущее контуром на уровне плана'],
  ['line', 'Линия «сейчас»', 'Пунктир после текущего месяца, будущее штриховкой на уровне плана'],
  ['fade', 'Будущее бледнее', 'Без отметки на графике, будущее светлым, в карточке «текущий месяц»'],
];

// Что слева от кнопки в подвале: исполнение плана текстом, подпись действия,
// цифры плана, полоса исполнения плана
export type FootStyle = 'text' | 'action' | 'stats' | 'progress';
export const footStyles: [FootStyle, string, string][] = [
  ['text', 'Как сейчас', 'Исполнение плана мелким текстом'],
  ['action', 'Подпись действия', 'Слева «Подробный отчёт», кнопка с подписью'],
  ['stats', 'Цифры плана', 'Слева план и отклонение двумя парами'],
  ['progress', 'Полоса исполнения', 'Слева полоса плана с процентом, как у карточек с числами'],
];
// Сведения о плане над графиком, если подвал их не показывает
const planAbove = (look: FocusLook): 'full' | 'short' | 'none' => {
  if (look.button !== 'foot') return 'full';
  const foot = look.foot ?? 'text';
  return foot === 'action' ? 'full' : foot === 'stats' ? 'short' : 'none';
};

// Где подпись плана. Решение дизайнера 28.11: над линией (основной), а если там нет места,
// в шапке как легенда, на графике только пунктир. Плашка и «за концом линии» остались в обёртке,
// в карточки и описание не берём
export type PlanPlace = 'pill' | 'above' | 'end' | 'line';
export const planPlaces: [PlanPlace, string, string][] = [
  ['above', 'Над линией', 'Текстом над пунктиром там, где столбцы ниже. Нет места, «План 70» уходит в шапку'],
  ['line', 'В шапке', 'На графике только пунктир, «План 70» рядом с годом, как легенда'],
];

export interface FocusLook {
  button: ButtonPlace;
  /** Где подпись плана на графике, по умолчанию плашка. */
  plan?: PlanPlace;
  foot?: FootStyle;
  /** Значения над столбцами. */
  labels?: boolean;
  current?: CurrentMark;
  hatch?: HatchStyle;
  theme: ThemeName;
  bandFill: number;
  radius: number;
  cardRadius?: number;
  muted: number;
  glow: number;
  table: boolean;
}

type Row = BarChartProps['data'][number];

// Числа по редполитике ДС из общих частей (charts/format.ts)
const number = { format: formatNumber };
const signed = { format: formatSigned };
const unit = 'млн ₽';
// Месяцы на оси с маленькой: «янв, фев» (редполитика, решение 28.11)
const shortMonths = ['янв', 'фев', 'мар', 'апр', 'май', 'июн', 'июл', 'авг', 'сен', 'окт', 'ноя', 'дек'];

// Без висячих предлогов и союзов (решение 28.11): после короткого слова и после числа
// неразрывный пробел, «к\u00a0плану», «120%\u00a0плана», «+14\u00a0млн\u00a0₽»
const hanging =
  /(?<=^|[\s\u00a0(«])(в|во|к|ко|и|а|но|да|или|ли|по|на|от|до|за|из|с|со|о|об|обо|у|для|без|при|про|над|под|через|после|перед|между|не|ни|как|что|чем) /giu;
export const nb = (text: string) =>
  text
    .replace(hanging, '$1\u00a0')
    .replace(/([+\-−]?\d[\d,.]*%?) (?=[^\s\d])/gu, '$1\u00a0')
    .replace(/ ₽/gu, '\u00a0₽');
const fullMonths = ['Январь', 'Февраль', 'Март', 'Апрель', 'Май', 'Июнь', 'Июль', 'Август', 'Сентябрь', 'Октябрь', 'Ноябрь', 'Декабрь'];
const toMonths = ['январю', 'февралю', 'марту', 'апрелю', 'маю', 'июню', 'июлю', 'августу', 'сентябрю', 'октябрю', 'ноябрю', 'декабрю'];

/** Данные карточки «Фокуса»: ряд по периодам, план, единица, смысл показателя. */
export interface FocusData {
  title: string;
  rows: Row[];
  /** Поле подписи периода, по умолчанию month («янв», «фев» или своё). */
  categoryKey?: string;
  /** Поле значения, по умолчанию actual. */
  valueKey?: string;
  /** План, линия плана с плашкой и «% плана». Без плана их нет. */
  plan?: number;
  unit?: string;
  year?: string | number;
  /** Больше лучше или меньше лучше. Без него цвет изменения нейтральный, как у карточек с числами. */
  better?: 'up' | 'down';
  /** Текущий период, подпись категории («ноя»). Без него текущий это последний с фактом. */
  current?: string;
}

interface FocusSelection {
  /** Идентификатор текущего периода в поле id строки. */
  currentPeriodId: string;
  selectedPeriodId?: string;
  onSelectedPeriodChange: (id: string) => void;
}

// Демо на 25.11.2026: ноябрь текущий, у декабря факта ещё нет
export const demoFocus: FocusData = {
  title: 'Продажи',
  rows: monthly.map((r) => (r.month === 'дек' ? { ...r, actual: null } : r)),
  current: 'ноя',
  plan: 70,
  unit,
  year: 2026,
  better: 'up',
};

type Tone = 'good' | 'bad' | 'neutral';
const toneOf = (delta: number | undefined, better?: 'up' | 'down'): Tone =>
  delta == null || delta === 0 || !better ? 'neutral' : delta > 0 === (better === 'up') ? 'good' : 'bad';

// Токены SDDS FinAI 0.2.1, число после запятой только запасное, если тема SDDS не подключена
const ink = {
  light: {
    text: 'var(--text-primary, #13181BF5)',
    secondary: 'var(--text-secondary, #485056B0)',
    track: 'var(--surface-transparent-secondary, #ADB9C238)',
    card: 'var(--surface-transparent-card, #FFFFFF)',
    good: 'var(--text-positive, #108E26)',
    bad: 'var(--text-negative, #E31227)',
  },
  dark: {
    text: 'var(--text-primary, #F2F5F8F5)',
    secondary: 'var(--text-secondary, #D5DFE69E)',
    track: 'var(--surface-transparent-secondary, #D5DFE624)',
    card: 'var(--surface-transparent-card, #FFFFFF0F)',
    good: 'var(--text-positive, #24B23E)',
    bad: 'var(--text-negative, #FF3D51)',
  },
};
const toneColor = (c: (typeof ink)['light'], t: Tone) =>
  t === 'good' ? c.good : t === 'bad' ? c.bad : c.secondary;
const mix = (color: string, pct: number) =>
  `color-mix(in oklch, ${color} ${Math.round(pct)}%, transparent)`;

function useFocus(look: FocusLook, data: FocusData, visibleCount?: number, selection?: FocusSelection) {
  const allRows = data.rows;
  const key = data.categoryKey ?? 'month';
  const vk = data.valueKey ?? 'actual';
  const actualOf = (row?: Row) => {
    const value = row?.[vk];
    return typeof value === 'number' && Number.isFinite(value) ? value : undefined;
  };
  const currentLabel = data.current?.toLowerCase();
  let current = selection
    ? rowOfCategory(allRows, 'id', selection.currentPeriodId) ?? -1
    : currentLabel == null ? -1 : allRows.findIndex((r) => String(r[key]).toLowerCase() === currentLabel);
  if (current < 0) {
    for (let i = allRows.length - 1; i >= 0; i--) {
      if (actualOf(allRows[i]) == null) continue;
      current = i;
      break;
    }
  }
  const [pickedPeriod, setPickedPeriod] = useState<string | number>();
  const pickedAt = selection
    ? rowOfCategory(allRows, 'id', selection.selectedPeriodId)
    : rowOfCategory(allRows, key, pickedPeriod);
  useLayoutEffect(() => {
    if (!selection && pickedPeriod != null && pickedAt == null) setPickedPeriod(undefined);
  }, [selection, pickedPeriod, pickedAt]);
  let start = 0;
  if (visibleCount != null) {
    start = Math.max(0, Math.min(allRows.length - visibleCount, current));
    if (selection && pickedAt != null) {
      // Сдвигаем окно ровно настолько, чтобы внешний выбор был виден.
      start = Math.min(start, pickedAt);
      start = Math.max(start, pickedAt - visibleCount + 1);
    }
  }
  const rows = useMemo(
    () => visibleCount == null ? allRows : allRows.slice(start, start + visibleCount),
    [allRows, start, visibleCount],
  );
  const currentIdx = current - start;
  const pickedIndex = pickedAt == null ? -1 : pickedAt - start;
  const hasPicked = pickedIndex >= 0 && pickedIndex < rows.length;
  const { title, year, plan } = data;
  const { labels, plan: planPlace } = look;
  const planLayout = useMemo(
    () => ({ rows, title, year, plan, labels, planPlace }),
    [rows, title, year, plan, labels, planPlace],
  );
  // Фиксируем запасное место подписи, так как её перенос в шапку меняет высоту графика.
  const [planFallback, setPlanFallback] = useState<typeof planLayout>();
  const reportPlanNoRoom = useCallback(() => setPlanFallback(planLayout), [planLayout]);
  const index = hasPicked ? pickedIndex : Math.max(0, currentIdx);
  const pickAbsolute = (at: number) => {
    if (selection) {
      const id = allRows[at]?.id;
      if (typeof id === 'string' && id !== selection.selectedPeriodId) selection.onSelectedPeriodChange(id);
    } else {
      setPickedPeriod(categoryAt(allRows, key, at));
    }
  };
  const row = rows[index];
  const actual = actualOf(row);
  const hasValue = actual != null;
  const value = actual ?? 0;
  const prev = selection ? allRows[start + index - 1] : previousMonth(allRows, row, key);
  const before = actualOf(prev);
  const label = String(row?.[key] ?? '');
  const prevLabel = prev ? String(prev[key]) : '';
  // Месяц ищем без учёта регистра: по редполитике на оси «янв», в чужих данных бывает «Янв»
  const monthOf = (text: string) =>
    shortMonths.findIndex((x) => x.toLowerCase() === text.toLowerCase());
  const m = monthOf(label);
  const pm = monthOf(prevLabel);
  const diff = actual != null && before != null ? actual - before : undefined;
  const planDiff = plan != null && hasValue ? value - plan : undefined;
  const done = plan != null && plan !== 0 && actual != null ? Math.round((actual / plan) * 100) : undefined;
  return {
    rows,
    index,
    pick: (at: number) => pickAbsolute(start + at),
    hasPicked,
    currentIdx,
    hasCurrent: current >= 0,
    planNoRoom: planFallback === planLayout,
    reportPlanNoRoom,
    isCurrent: index === currentIdx,
    isFuture: current >= 0 && index > currentIdx && !hasValue,
    hasValue,
    planDiff,
    goCurrent: () => pickAbsolute(current),
    row,
    value,
    diff,
    pct: diff != null && before ? (diff / before) * 100 : undefined,
    plan,
    done,
    unit: nb(data.unit ?? unit),
    period: m >= 0 ? `${fullMonths[m]} ${data.year ?? ''}`.trim() : label,
    periodShort: m >= 0 ? fullMonths[m] : label,
    toPrev: !prev ? '' : nb(pm >= 0 ? `к ${toMonths[pm]}` : `к ${prevLabel}`),
    changeTone: toneOf(diff, data.better),
    planTone: selection
      ? toneOf(planDiff, data.better)
      : toneOf(plan == null ? undefined : value - plan, data.better ?? 'up'),
  };
}
type Focus = ReturnType<typeof useFocus>;
/** Что известно о выбранном столбце: месяц, факт, план, отклонение. Для своей таблицы под «Подробной». */
export type FocusState = Focus;

function Shell({
  look,
  width,
  height,
  glowAt = '100% 100%',
  children,
}: {
  look: FocusLook;
  width: number;
  height?: number;
  /** Где отсвет, рядом с кнопкой: по умолчанию правый нижний угол. */
  glowAt?: string;
  children: ReactNode;
}) {
  const c = ink[look.theme];
  const accent = chartColors(look.theme, false).actual;
  const style: CSSProperties = {
    boxSizing: 'border-box',
    width,
    height,
    padding: 16,
    borderRadius: look.cardRadius ?? defaultCardRadius,
    background: `radial-gradient(120% 90% at ${glowAt}, ${mix(accent, look.glow * 26)} 0%, transparent 62%), ${c.card}`,
    color: c.text,
    display: 'flex',
    flexDirection: 'column',
    fontVariantNumeric: 'tabular-nums',
    overflow: 'hidden',
  };
  const linked = look.button === 'title' || look.button === 'hover';
  return (
    <article
      className={'focus-card' + (look.button === 'hover' ? ' focus-hover' : '')}
      style={{ ...style, cursor: linked ? 'pointer' : undefined }}
    >
      {children}
    </article>
  );
}

function Title({ look, text, inRow = false }: { look: FocusLook; text: string; inRow?: boolean }) {
  const accent = chartColors(look.theme, false).actual;
  if (!text) return <span />;
  const arrow = look.button === 'title' || look.button === 'hover';
  return (
    <h4
      title={text}
      style={{
        margin: 0,
        fontSize: 16,
        lineHeight: '20px',
        fontWeight: 600,
        // Не больше двух строк, дальше многоточие (решение 28.11)
        display: '-webkit-box',
        WebkitLineClamp: 2,
        WebkitBoxOrient: 'vertical',
        overflow: 'hidden',
        // Слово не режется: заголовок не уже самого длинного слова, как до обрезки в две строки.
        // С overflow hidden у элемента flex без этого минимальная ширина 0 и «Командиров / ки»
        minWidth: 'min-content',
        overflowWrap: 'break-word',
        // В шапке рядом с чипом: занимает остаток строки, но не уже самого длинного слова
        ...(inRow && { flex: '1 1 0' }),
      }}
    >
      {nb(text)}
      {arrow && (
        <span
          className={look.button === 'hover' ? 'focus-hover-arrow' : undefined}
          aria-hidden="true"
          style={{ display: 'inline-block', marginLeft: 6, color: accent, verticalAlign: '-2px' }}
        >
          <svg width="16" height="16" viewBox="0 0 16 16">
            <path d="M3 8h10M9 4l4 4-4 4" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
          </svg>
        </span>
      )}
    </h4>
  );
}

function SmallButton({ look }: { look: FocusLook }) {
  const accent = chartColors(look.theme, false).actual;
  return (
    <span
      aria-hidden="true"
      style={{
        flex: 'none',
        display: 'inline-grid',
        placeItems: 'center',
        width: 24,
        height: 24,
        borderRadius: '50%',
        color: accent,
        background: mix(accent, 16),
      }}
    >
      <svg width="12" height="12" viewBox="0 0 12 12">
        <path d="M3.5 8.5 8.5 3.5M4.5 3.5h4v4" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
      </svg>
    </span>
  );
}

function Head({
  look,
  title,
  plan,
  planInHead = false,
  planBelow = false,
  chip,
}: {
  look: FocusLook;
  title: string;
  plan?: number;
  /** Над линией нет места: подпись плана здесь, как при «в шапке». */
  planInHead?: boolean;
  /** Узкая карточка: подпись плана строкой под заголовком, рядом с ним не помещается. */
  planBelow?: boolean;
  chip?: FocusData['year'];
}) {
  const c = ink[look.theme];
  const legend = (look.plan === 'line' || planInHead) && plan != null && (
    <span style={{ display: 'inline-flex', alignItems: 'center', gap: 6, marginRight: planBelow ? 0 : 6, fontSize: 12, lineHeight: '16px', color: c.secondary, whiteSpace: 'nowrap' }}>
      <svg width="16" height="6" viewBox="0 0 16 6" aria-hidden="true">
        <path d="M0 3h4M7 3h4M14 3h2" stroke={c.text} strokeWidth="1.4" />
      </svg>
      <span>
        {'План\u00a0'}
        <b style={{ color: c.text, fontWeight: 600 }}>{number.format(plan)}</b>
      </span>
    </span>
  );
  const inlineLegend = !planBelow && legend;
  return (
    <>
      {/* Длинное слово не помещается рядом с чипом: чип и кнопка переходят строкой ниже, справа */}
      <header style={{ display: 'flex', flexWrap: 'wrap', justifyContent: 'space-between', alignItems: 'flex-start', gap: '4px 8px' }}>
        <Title look={look} text={title} inRow />
        {(chip != null || inlineLegend || look.button === 'head') && (
          <span style={{ display: 'inline-flex', alignItems: 'center', gap: 6, flex: 'none', marginLeft: 'auto' }}>
            {inlineLegend}
            {chip != null && (
              <span
                style={{
                  display: 'inline-flex',
                  alignItems: 'center',
                  gap: 4,
                  padding: '4px 10px',
                  borderRadius: 999,
                  fontSize: 12,
                  lineHeight: '16px',
                  background: c.track,
                  whiteSpace: 'nowrap',
                }}
              >
                {chip}
                <svg width="10" height="10" viewBox="0 0 10 10" aria-hidden="true">
                  <path d="M2 3.5 5 6.5 8 3.5" fill="none" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" />
                </svg>
              </span>
            )}
            {look.button === 'head' && <SmallButton look={look} />}
          </span>
        )}
      </header>
      {planBelow && legend && <div style={{ marginTop: 2 }}>{legend}</div>}
    </>
  );
}

function Big({
  look,
  value,
  size = 40,
  unit: u = unit,
}: {
  look: FocusLook;
  value: number;
  size?: number;
  unit?: string;
}) {
  return (
    <div style={{ whiteSpace: 'nowrap', letterSpacing: '-0.02em', fontSize: size, lineHeight: size + 6 + 'px' }}>
      {number.format(value)}
      <span style={{ marginLeft: 5, fontSize: 14, letterSpacing: 0, color: ink[look.theme].secondary }}>{nb(u)}</span>
    </div>
  );
}

function OpenButton({ look }: { look: FocusLook }) {
  const accent = chartColors(look.theme, false).actual;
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
        boxShadow: `0 ${4 * 0.6}px ${20 * 0.6}px ${mix(accent, 75 * 0.6)}`,
      }}
    >
      <svg width="14" height="14" viewBox="0 0 16 16">
        <path d="M3 8h10M9 4l4 4-4 4" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
      </svg>
    </span>
  );
}

function Foot({
  look,
  f,
  extra,
  short = false,
}: {
  look: FocusLook;
  f: Focus;
  extra?: ReactNode;
  short?: boolean;
}) {
  const c = ink[look.theme];
  const accent = chartColors(look.theme, false).actual;
  const style = look.button === 'foot' ? look.foot ?? 'text' : 'text';
  let left: ReactNode = (
    <>
      <PlanLine look={look} f={f} short={short} />
      {extra}
    </>
  );
  if (style === 'action')
    left = <span style={{ color: c.text, fontSize: 14, fontWeight: 500 }}>{nb('Подробный отчёт')}</span>;
  if (style === 'stats') {
    const pair = (label: string, value: ReactNode, color?: string) => (
      <span style={{ display: 'flex', flexDirection: 'column' }}>
        <span style={{ fontSize: 12, lineHeight: '16px' }}>{label}</span>
        <span style={{ fontSize: 14, lineHeight: '18px', fontWeight: 500, color: color ?? c.text, whiteSpace: 'nowrap' }}>
          {value}
        </span>
      </span>
    );
    left = (
      <span style={{ display: 'flex', gap: 16 }}>
        {f.plan != null && pair('План', number.format(f.plan) + '\u00a0' + f.unit)}
        {f.planDiff != null
          ? pair('Отклонение', signed.format(f.planDiff) + '\u00a0' + f.unit, toneColor(c, f.planTone))
          : pair('Факт', 'ещё нет')}
      </span>
    );
  }
  if (style === 'progress') {
    const share = f.done != null ? Math.min(100, f.done) : 0;
    left = (
      <span style={{ display: 'flex', flexDirection: 'column', gap: 6, flex: 1, minWidth: 0 }}>
        <span>
          <PlanLine look={look} f={f} short={short} />
        </span>
        <span style={{ position: 'relative', height: 6, borderRadius: 999, background: c.track }}>
          <span
            style={{
              position: 'absolute',
              inset: 0,
              width: share + '%',
              borderRadius: 999,
              background: accent,
            }}
          />
        </span>
      </span>
    );
  }
  return (
    <footer
      style={{
        paddingTop: 8,
        display: 'flex',
        justifyContent: 'space-between',
        alignItems: style === 'action' ? 'center' : 'flex-end',
        gap: 16,
        fontSize: 12,
        lineHeight: '16px',
        color: c.secondary,
      }}
    >
      {style === 'progress' ? left : <span>{left}</span>}
      {look.button === 'foot' ? <OpenButton look={look} /> : <span style={{ height: 32 }} />}
    </footer>
  );
}

// Какой месяц выбран: название, отметка «сейчас» или ссылка «к текущему»
function PeriodLine({
  look,
  f,
  style,
  compact = false,
}: {
  look: FocusLook;
  f: Focus;
  style?: CSSProperties;
  compact?: boolean;
}) {
  const c = ink[look.theme];
  const accent = chartColors(look.theme, false).actual;
  const fade = look.current === 'fade';
  return (
    <p
      style={{
        margin: 0,
        fontSize: 12,
        lineHeight: '16px',
        color: c.secondary,
        display: 'flex',
        flexWrap: 'wrap',
        alignItems: 'center',
        gap: '2px 8px',
        ...style,
      }}
    >
      <span>
        {nb((compact ? f.periodShort : f.period) + (fade && f.isCurrent ? (compact ? ', текущий' : ', текущий месяц') : ''))}
      </span>
      {!f.isCurrent && f.hasCurrent && (
        <button
          type="button"
          onClick={f.goCurrent}
          style={{
            border: 0,
            padding: 0,
            background: 'none',
            font: 'inherit',
            color: accent,
            cursor: 'pointer',
          }}
        >
          {nb(compact ? 'к текущему' : 'к текущему месяцу')}
        </button>
      )}
    </p>
  );
}

// Что известно о выбранном месяце: исполнение плана и отклонение, у будущего только план
function PlanLine({ look, f, short = false }: { look: FocusLook; f: Focus; short?: boolean }) {
  const c = ink[look.theme];
  if (f.isFuture || !f.hasValue)
    return <span style={{ color: c.secondary }}>{nb('факта ещё нет')}</span>;
  if (f.done == null) return null;
  return (
    <span style={{ color: c.secondary }}>
      <b style={{ color: toneColor(c, f.planTone), fontWeight: 500 }}>{nb(`${f.done}% плана`)}</b>
      {!short && f.planDiff != null && ' ' + nb(`${signed.format(f.planDiff)} ${f.unit} к плану`)}
    </span>
  );
}

function Bars({
  look,
  f,
  data,
  height,
  pill = true,
}: {
  look: FocusLook;
  f: Focus;
  data: FocusData;
  height: number;
  pill?: boolean;
}) {
  const colors = chartColors(look.theme, true);
  const { rows } = f;
  const ck = data.categoryKey ?? 'month';
  const vk = data.valueKey ?? 'actual';
  const ghostBase = vk + 'PlanGhost';
  const ghostKey = ghostBase === ck ? ghostBase + '_' : ghostBase;
  // У будущих месяцев факта нет: рисуем пустой столбец на уровне плана.
  // Пропуск в прошлом остаётся пустым, штриховка только у будущего
  const withGhost = useMemo(() => rows.map((r, i) => ({
    ...r,
    [ghostKey]: r[vk] == null && f.hasCurrent && i > f.currentIdx ? f.plan ?? null : null,
  })), [rows, vk, ghostKey, f.hasCurrent, f.currentIdx, f.plan]);
  const mark = look.current ?? 'bold';
  return (
    <BarChart
      title={data.title}
      data={withGhost}
      categoryKey={ck}
      series={[
        { key: vk, label: 'Факт', color: colors.actual },
        { key: ghostKey, label: 'План', color: colors.actual },
      ]}
      mode="overlap"
      frontWidth={1}
      fills={{ [ghostKey]: 'hatch' }}
      minPointSize={4}
      valueLabels={look.labels}
      hatch={look.hatch}
      currentIndex={f.currentIdx}
      currentMark={mark === 'fade' ? 'none' : mark === 'label' || mark === 'line' ? mark : 'bold'}
      chartTheme={chartThemes[look.theme]}
      height={height}
      motion={{ enabled: !f.hasPicked, duration: 500 }}
      tooltip={{ enabled: true, unit: f.unit }}
      tooltipAbove={{
        renderTarget: (target, row, key) => (
          <TooltipBeta target={target} size="m" placement="top" trigger="hover" flip shift
            className={sdds[look.theme]}>
            {periodTitle(row[ck]) + ' · ' +
              (key === ghostKey ? 'План ' : 'Факт ') + withUnitText(formatNumber(Number(row[key])), f.unit)}
          </TooltipBeta>
        ),
      }}
      focus="last"
      labelChip
      corners="all"
      grid={false}
      axes={{ yVisible: false, fontSize: 12 }}
      bandFill={look.bandFill}
      radius={look.radius}
      mutedOpacity={look.muted}
      selectedGlow={look.glow}
      target={
        pill && f.plan != null
          ? {
              value: f.plan,
              label: 'План',
              place: f.planNoRoom ? 'line' : look.plan ?? 'above',
              fallback: 'line',
              onNoRoom: f.reportPlanNoRoom,
            }
          : undefined
      }
      selectedIndex={f.index}
      onSelect={(_r, i) => f.pick(i)}
    />
  );
}

function CleanTable({ look, f }: { look: FocusLook; f: Focus }) {
  const c = ink[look.theme];
  const rows: [string, ReactNode][] = [
    ['Факт', f.hasValue ? withUnitText(number.format(f.value), f.unit) : 'ещё нет'],
  ];
  if (f.plan != null) rows.push(['План', withUnitText(number.format(f.plan), f.unit)]);
  if (f.planDiff != null) {
    rows.push([
      'Отклонение',
      <span style={{ color: toneColor(c, f.planTone) }}>
        {withUnitText(signed.format(f.planDiff), f.unit)}
      </span>,
    ]);
  }
  if (f.done != null) rows.push(['Исполнение', f.done + '%']);
  return (
    <table className="bars-table" style={{ marginTop: 4 }}>
      <thead>
        <tr>
          <th scope="col" style={{ background: 'transparent', color: c.secondary }}>{f.periodShort}</th>
          <th scope="col" className="num" style={{ background: 'transparent', color: c.secondary }}>
            Значение
          </th>
        </tr>
      </thead>
      <tbody>
        {rows.map(([name, value]) => (
          <tr key={name}>
            <th scope="row">{name}</th>
            <td className="num">{value}</td>
          </tr>
        ))}
      </tbody>
    </table>
  );
}

// Число выбранного месяца; у будущего месяца план серым
function Value({ look, f, size = 40 }: { look: FocusLook; f: Focus; size?: number }) {
  if (f.hasValue) return <Big look={look} value={f.value} unit={f.unit} size={size} />;
  return (
    <div style={{ color: ink[look.theme].secondary }}>
      <Big look={look} value={f.plan ?? 0} unit={f.unit + ', план'} size={size} />
    </div>
  );
}

// 1. Строкой: число и сведения о месяце в одну строку, столбцы до низа
function Stack({ look, data = demoFocus }: { look: FocusLook; data?: FocusData }) {
  const f = useFocus(look, data);
  return (
    <Shell look={look} width={510} height={250}>
      <Head look={look} title={data.title} plan={data.plan} planInHead={f.planNoRoom} chip={data.year} />
      <div style={{ display: 'flex', alignItems: 'center', gap: 14, marginTop: 8 }}>
        <Value look={look} f={f} />
        <div style={{ flex: 1, minWidth: 0, fontSize: 12, lineHeight: '16px' }}>
          <PeriodLine look={look} f={f} />
          <PlanLine look={look} f={f} />
        </div>
      </div>
      <Fill fallback={look.button === 'foot' ? 98 : 136} style={{ marginTop: 4 }}>
        {(h) => <Bars look={look} f={f} data={data} height={h} />}
      </Fill>
      {look.button === 'foot' && <Foot look={look} f={f} />}
    </Shell>
  );
}

// 2. Число слева, столбцы справа во всю высоту
function Split({ look, data = demoFocus }: { look: FocusLook; data?: FocusData }) {
  const f = useFocus(look, data);
  return (
    <Shell look={look} width={510} height={250}>
      <div style={{ display: 'flex', gap: 12, flex: 1 }}>
        <div style={{ width: 156, flex: 'none', display: 'flex', flexDirection: 'column' }}>
          <Title look={look} text={data.title} />
          <PeriodLine look={look} f={f} style={{ marginTop: 2 }} />
          <div style={{ marginTop: 12 }}>
            <Value look={look} f={f} />
          </div>
          {planAbove(look) !== 'none' && (
            <p style={{ margin: '4px 0 0', fontSize: 12, lineHeight: '16px' }}>
              <PlanLine look={look} f={f} short={planAbove(look) === 'short'} />
            </p>
          )}
        </div>
        <div style={{ flex: 1, minWidth: 0, display: 'flex', flexDirection: 'column' }}>
          <div style={{ display: 'flex', justifyContent: 'flex-end', gap: 8, alignItems: 'center' }}>
            <Head look={look} title="" plan={data.plan} planInHead={f.planNoRoom} chip={data.year} />
          </div>
          <Fill fallback={look.button === 'foot' ? 136 : 168}>
            {(h) => <Bars look={look} f={f} data={data} height={h} />}
          </Fill>
        </div>
      </div>
      {look.button === 'foot' && <Foot look={look} f={f} />}
    </Shell>
  );
}

// 3. Подробная на два слота: число, столбцы, таблица ДС clean, подвал.
// table: своя таблица под графиком (в Storybook настоящая TableCanvas), без неё CleanTable лаборатории
function Detailed({
  look,
  data = demoFocus,
  selection,
  table,
}: {
  look: FocusLook;
  data?: FocusData;
  selection?: FocusSelection;
  table?: (f: FocusState) => ReactNode;
}) {
  const f = useFocus(look, data, undefined, selection);
  return (
    <Shell look={look} width={510} height={510}>
      <Head look={look} title={data.title} plan={data.plan} planInHead={f.planNoRoom} chip={data.year} />
      <PeriodLine look={look} f={f} style={{ marginTop: 10 }} />
      <Value look={look} f={f} />
      <div style={{ marginTop: 4 }}>
        <Bars look={look} f={f} data={data} height={172} />
      </div>
      {table ? table(f) : look.table && <CleanTable look={look} f={f} />}
      <div style={{ flex: 1 }} />
      {look.button === 'beside'
        ? <footer style={{ display: 'flex', justifyContent: 'flex-end' }}><OpenButton look={look} /></footer>
        : <Foot look={look} f={f} />}
    </Shell>
  );
}

// 4. Компактная в один слот: шесть месяцев, включая текущий. Месяц и процент плана справа от числа
function Compact({ look, data = demoFocus }: { look: FocusLook; data?: FocusData }) {
  const f = useFocus(look, data, 6);
  const foot = look.button === 'foot';
  return (
    <Shell look={look} width={250} height={250}>
      <Head look={look} title={data.title} chip={data.year} />
      <div style={{ display: 'flex', alignItems: 'center', gap: 10, marginTop: 6 }}>
        <Value look={look} f={f} size={32} />
        <div style={{ minWidth: 0, fontSize: 12, lineHeight: '16px' }}>
          <PeriodLine look={look} f={f} compact />
          {planAbove(look) !== 'none' && <PlanLine look={look} f={f} short />}
        </div>
      </div>
      <Fill fallback={foot ? 96 : 150}>
        {(h) => <Bars look={look} f={f} data={data} height={h} pill={false} />}
      </Fill>
      {foot && <Foot look={look} f={f} short />}
    </Shell>
  );
}

// Место под график в карточке постоянной высоты: высота по факту, а не числом.
// Заголовок в две строки делает график ниже, а не выталкивает число и кнопку за край
function Fill({
  fallback,
  style,
  children,
}: {
  fallback: number;
  style?: CSSProperties;
  children: (height: number) => ReactNode;
}) {
  const ref = useRef<HTMLDivElement>(null);
  // Пока место не измерено, график не рисуем: Recharts запоминает первую высоту
  const [height, setHeight] = useState<number | null>(null);
  useLayoutEffect(() => {
    const el = ref.current;
    if (!el) return;
    const update = () => {
      const h = Math.floor(el.clientHeight);
      setHeight(h > 40 ? h : fallback);
    };
    update();
    const ro = new ResizeObserver(update);
    ro.observe(el);
    return () => ro.disconnect();
  }, [fallback]);
  return (
    <div ref={ref} style={{ flex: 1, minHeight: 0, ...style }}>
      {height != null && children(height)}
    </div>
  );
}

// Кнопка рядом с графиком, без подвала: карточка той же высоты, что и без кнопки.
// 27.11 дизайнер: для основных столбцов (слот 2 колонки) берём «Число справа»
// Число под графиком, за графиком, сведения справа, число справа, подвал только у левой колонки, в строке с числом
export type BesidePlace = 'under' | 'after' | 'side' | 'right' | 'left' | 'row';
export const besidePlaces: [BesidePlace, string, string][] = [
  ['right', 'Число справа', 'Выбран основным 27.11. График слева во всю высоту, справа месяц, число и кнопка. Если месяцы не помещаются, подписи по кварталам, выбранный месяц вместо своего квартала'],
  ['under', 'Число под графиком', 'График сверху во всю ширину, под ним строка с числом и кнопкой'],
  ['after', 'За графиком', 'График чуть уже, кнопка в конце строки месяцев'],
  ['side', 'Сведения справа', 'Число над графиком, исполнение и отклонение справа, кнопка под ними'],
  ['left', 'Подвал только слева', 'Число слева, под ним полоса плана и кнопка, график во всю высоту'],
  ['row', 'В строке с числом', 'Кнопка справа от числа, график во всю ширину'],
];
export const besideCompact: [BesidePlace, string, string][] = [
  ['under', 'Число под графиком', 'Строка с числом и кнопкой под графиком'],
  ['after', 'За графиком', 'Кнопка в конце строки месяцев'],
  ['row', 'В строке с числом', 'Кнопка справа от числа'],
];

function Pair({
  look,
  label,
  value,
  color,
  size = 16,
}: {
  look: FocusLook;
  label: string;
  value: ReactNode;
  color?: string;
  size?: number;
}) {
  const c = ink[look.theme];
  return (
    <span style={{ display: 'flex', flexDirection: 'column' }}>
      <span style={{ fontSize: 12, lineHeight: '16px', color: c.secondary }}>{label}</span>
      <span style={{ fontSize: size, lineHeight: size + 6 + 'px', fontWeight: 500, color: color ?? c.text, whiteSpace: 'nowrap' }}>
        {value}
      </span>
    </span>
  );
}

function Progress({ look, f }: { look: FocusLook; f: Focus }) {
  const c = ink[look.theme];
  const accent = chartColors(look.theme, false).actual;
  const share = f.done != null ? Math.min(100, f.done) : 0;
  return (
    <span style={{ position: 'relative', display: 'block', height: 6, borderRadius: 999, background: c.track }}>
      <span style={{ position: 'absolute', inset: 0, width: share + '%', borderRadius: 999, background: accent }} />
    </span>
  );
}

// Число и сведения о месяце в одну строку, как у «Строкой»
function NumberRow({ look, f, end, compact = false }: { look: FocusLook; f: Focus; end?: ReactNode; compact?: boolean }) {
  return (
    <div style={{
      display: 'flex', alignItems: 'center', gap: compact ? 10 : 14, marginTop: compact ? 6 : 8,
      // Месяц, ссылка возврата и подпись «факта ещё нет» в узком слоте занимают до четырёх строк.
      minHeight: compact ? 4 * 16 + 2 : undefined,
    }}>
      <Value look={look} f={f} size={compact ? 32 : 40} />
      <div style={{ flex: 1, minWidth: 0, fontSize: 12, lineHeight: '16px' }}>
        <PeriodLine look={look} f={f} compact={compact} />
        <PlanLine look={look} f={f} short={compact} />
      </div>
      {end}
    </div>
  );
}

/** Карточка 510 на 250 с кнопкой рядом с графиком. */
function Beside({
  place,
  look: base,
  data = demoFocus,
  selection,
}: {
  place: BesidePlace;
  look: FocusLook;
  data?: FocusData;
  selection?: FocusSelection;
}) {
  const look: FocusLook = { ...base, button: 'beside' };
  const f = useFocus(look, data, undefined, selection);
  const c = ink[look.theme];
  const bars = (height: number) => <Bars look={look} f={f} data={data} height={height} />;

  // Строка с числом под графиком, кнопка в её конце, в правом нижнем углу, как у карточек с числами
  if (place === 'under')
    return (
      <Shell look={look} width={510} height={250}>
        <Head look={look} title={data.title} plan={data.plan} planInHead={f.planNoRoom} chip={data.year} />
        <Fill fallback={136} style={{ marginTop: 4 }}>
          {(h) => bars(h)}
        </Fill>
        <NumberRow look={look} f={f} end={<OpenButton look={look} />} />
      </Shell>
    );

  if (place === 'after' || place === 'row')
    return (
      <Shell look={look} width={510} height={250} glowAt={place === 'row' ? '100% 20%' : undefined}>
        <Head look={look} title={data.title} plan={data.plan} planInHead={f.planNoRoom} chip={data.year} />
        <NumberRow look={look} f={f} end={place === 'row' ? <OpenButton look={look} /> : undefined} />
        {place === 'after' && look.plan === 'end' && f.plan != null ? (
          // Подпись плана и кнопка в одной узкой колонке справа от графика
          <Fill fallback={136} style={{ marginTop: 4, position: 'relative' }}>
            {(h) => (
              <>
                {bars(h)}
                <span style={{ position: 'absolute', right: 0, bottom: 0 }}>
                  <OpenButton look={look} />
                </span>
              </>
            )}
          </Fill>
        ) : (
          <Fill fallback={136} style={{ marginTop: 4, display: 'flex', alignItems: 'flex-end', gap: 10 }}>
            {(h) => (
              <>
                <div style={{ flex: 1, minWidth: 0 }}>{bars(h)}</div>
                {place === 'after' && <OpenButton look={look} />}
              </>
            )}
          </Fill>
        )}
      </Shell>
    );

  if (place === 'side')
    return (
      <Shell look={look} width={510} height={250}>
        <Head look={look} title={data.title} plan={data.plan} planInHead={f.planNoRoom} chip={data.year} />
        <div style={{ display: 'flex', alignItems: 'center', gap: 14, marginTop: 8 }}>
          <Value look={look} f={f} />
          <PeriodLine look={look} f={f} style={{ flex: 1, minWidth: 0 }} />
        </div>
        <Fill fallback={136} style={{ marginTop: 4, display: 'flex', gap: 16 }}>
          {(h) => (
          <>
          <div style={{ flex: 1, minWidth: 0 }}>{bars(h)}</div>
          <div style={{ width: 104, flex: 'none', display: 'flex', flexDirection: 'column', gap: 10, paddingTop: 6 }}>
            {f.hasValue && f.done != null ? (
              <>
                <Pair look={look} label="Исполнение" value={f.done + '%'} color={toneColor(c, f.planTone)} />
                {f.planDiff != null && (
                  <Pair look={look} label="К плану" value={signed.format(f.planDiff) + ' ' + f.unit} />
                )}
              </>
            ) : (
              <Pair look={look} label="Факт" value="ещё нет" color={c.secondary} />
            )}
            <span style={{ marginTop: 'auto', alignSelf: 'flex-end' }}>
              <OpenButton look={look} />
            </span>
          </div>
          </>
          )}
        </Fill>
      </Shell>
    );

  if (place === 'right')
    return (
      <Shell look={look} width={510} height={250}>
        <Head look={look} title={data.title} plan={data.plan} planInHead={f.planNoRoom} chip={data.year} />
        <Fill fallback={186} style={{ marginTop: 8, display: 'flex', gap: 16 }}>
          {(h) => (
          <>
          <div style={{ flex: 1, minWidth: 0 }}>{bars(h)}</div>
          <div style={{ width: 140, flex: 'none', display: 'flex', flexDirection: 'column', paddingTop: 4 }}>
            <PeriodLine look={look} f={f} compact />
            <div style={{ marginTop: 4 }}>
              <Value look={look} f={f} size={32} />
            </div>
            <p style={{ margin: '4px 0 0', fontSize: 12, lineHeight: '16px', color: c.secondary }}>
              <PlanLine look={look} f={f} short />
              {f.planDiff != null && (
                <>
                  <br />
                  {nb(`${signed.format(f.planDiff)} ${f.unit} к плану`)}
                </>
              )}
            </p>
            <span style={{ marginTop: 'auto', alignSelf: 'flex-end' }}>
              <OpenButton look={look} />
            </span>
          </div>
          </>
          )}
        </Fill>
      </Shell>
    );

  // left: число слева, внизу левой колонки полоса плана и кнопка
  return (
    <Shell look={look} width={510} height={250} glowAt="0% 100%">
      <div style={{ display: 'flex', gap: 12, flex: 1 }}>
        <div style={{ width: 156, flex: 'none', display: 'flex', flexDirection: 'column' }}>
          <Title look={look} text={data.title} />
          <PeriodLine look={look} f={f} style={{ marginTop: 2 }} />
          <div style={{ marginTop: 12 }}>
            <Value look={look} f={f} />
          </div>
          <div style={{ marginTop: 'auto', display: 'flex', alignItems: 'flex-end', gap: 10 }}>
            <span style={{ flex: 1, minWidth: 0, display: 'flex', flexDirection: 'column', gap: 6, fontSize: 12, lineHeight: '16px' }}>
              <PlanLine look={look} f={f} short />
              {f.plan != null && <Progress look={look} f={f} />}
            </span>
            <OpenButton look={look} />
          </div>
        </div>
        <div style={{ flex: 1, minWidth: 0, display: 'flex', flexDirection: 'column' }}>
          <div style={{ display: 'flex', justifyContent: 'flex-end' }}>
            <Head look={look} title="" plan={data.plan} planInHead={f.planNoRoom} chip={data.year} />
          </div>
          <Fill fallback={186}>{(h) => bars(h)}</Fill>
        </div>
      </div>
    </Shell>
  );
}

/** Компактная 250 на 250 с кнопкой рядом с графиком или в строке с числом. */
function CompactBeside({
  place,
  look: base,
  data = demoFocus,
  selection,
}: {
  place: BesidePlace;
  look: FocusLook;
  data?: FocusData;
  selection?: FocusSelection;
}) {
  const look: FocusLook = { ...base, button: 'beside' };
  const f = useFocus(look, data, 6, selection);
  if (place === 'under')
    return (
      <Shell look={look} width={250} height={250}>
        <Head look={look} title={data.title} plan={data.plan} planInHead={f.planNoRoom} planBelow chip={data.year} />
        <Fill fallback={150}>
          {(h) => <Bars look={look} f={f} data={data} height={h} />}
        </Fill>
        <NumberRow look={look} f={f} compact end={<OpenButton look={look} />} />
      </Shell>
    );
  return (
    <Shell look={look} width={250} height={250} glowAt={place === 'row' ? '100% 20%' : undefined}>
      <Head look={look} title={data.title} chip={data.year} />
      <NumberRow look={look} f={f} compact end={place === 'row' ? <OpenButton look={look} /> : undefined} />
      <Fill fallback={150} style={{ display: 'flex', alignItems: 'flex-end', gap: 8 }}>
        {(h) => (
          <>
            <div style={{ flex: 1, minWidth: 0 }}>
              <Bars look={look} f={f} data={data} height={h} pill={false} />
            </div>
            {place === 'after' && <OpenButton look={look} />}
          </>
        )}
      </Fill>
    </Shell>
  );
}

// Варианты одного вопроса переключателем: видна одна карточка (широкая и компактная рядом), а не сетка.
// Выбор каждого ряда помнится в браузере
type Choice = { key: string; name: string; note: string; cards: ReactNode };
const tabsKey = 'chart-bars:focus-tabs';
function readTabs(): Record<string, string> {
  try {
    return JSON.parse(window.localStorage.getItem(tabsKey) ?? '{}');
  } catch {
    return {};
  }
}

function Switcher({ id, title, choices }: { id: string; title: string; choices: Choice[] }) {
  const [key, setKey] = useState(() => readTabs()[id]);
  const current = choices.find((c) => c.key === key) ?? choices[0];
  const choose = (next: string) => {
    setKey(next);
    try {
      window.localStorage.setItem(tabsKey, JSON.stringify({ ...readTabs(), [id]: next }));
    } catch {
      // без хранилища выбор живёт до перезагрузки
    }
  };
  const step = (by: number) => {
    const i = choices.indexOf(current);
    choose(choices[(i + by + choices.length) % choices.length].key);
  };
  return (
    <div className="bars-section">
      <h2>{title}</h2>
      <div className="bars-switch">
        <span
          className="bars-seg"
          role="group"
          aria-label={title}
          onKeyDown={(e) => {
            if (e.key === 'ArrowRight' || e.key === 'ArrowLeft') {
              e.preventDefault();
              step(e.key === 'ArrowRight' ? 1 : -1);
            }
          }}
        >
          {choices.map((c) => (
            <button key={c.key} aria-pressed={c.key === current.key} onClick={() => choose(c.key)}>
              {c.name}
            </button>
          ))}
        </span>
        <span className="bars-switch-note">{current.note}</span>
      </div>
      <div className="bars-switch-cards" key={current.key}>
        {current.cards}
      </div>
    </div>
  );
}

// Кнопка рядом с графиком: широкая карточка и, где есть, компактная рядом
function BesideRow({ look }: { look: FocusLook }) {
  const compact = new Set(besideCompact.map(([place]) => place));
  return (
    <Switcher
      id="beside"
      title="Кнопка рядом с графиком, карточка не выше"
      choices={besidePlaces.map(([place, name, note]) => ({
        key: place,
        name,
        note,
        cards: (
          <>
            <Beside place={place} look={look} />
            {compact.has(place) && <CompactBeside place={place} look={look} />}
          </>
        ),
      }))}
    />
  );
}

// Подпись плана: четыре места на карточке «За графиком»
function PlanRow({ look }: { look: FocusLook }) {
  return (
    <Switcher
      id="plan"
      title="Подпись плана без лишнего отступа"
      choices={planPlaces.map(([plan, name, note]) => ({
        key: plan,
        name,
        note,
        cards: <Beside place="after" look={{ ...look, plan }} />,
      }))}
    />
  );
}

// Подвал с кнопкой: что слева её уравновешивает
function FootRow({ look }: { look: FocusLook }) {
  return (
    <Switcher
      id="foot"
      title="Кнопка в подвале: что слева"
      choices={footStyles.map(([foot, name, note]) => ({
        key: foot,
        name,
        note,
        cards: (
          <>
            <Split look={{ ...look, button: 'foot', foot }} />
            <Compact look={{ ...look, button: 'foot', foot }} />
          </>
        ),
      }))}
    />
  );
}

function ButtonRow({ look }: { look: FocusLook }) {
  return (
    <Switcher
      id="button"
      title="Где кнопка перехода"
      choices={buttonPlaces.map(([place, name, note]) => ({
        key: place,
        name,
        note,
        cards: (
          <>
            <Split look={{ ...look, button: place }} />
            <Compact look={{ ...look, button: place }} />
          </>
        ),
      }))}
    />
  );
}

export function FocusDesk({ look }: { look: FocusLook }) {
  return (
    <>
      <BesideRow look={look} />
      <PlanRow look={look} />
      <FootRow look={look} />
      <ButtonRow look={look} />
      <Switcher
        id="layout"
        title="Все компоновки с выбранным местом кнопки"
        choices={[
          { key: 'stack', name: 'Строкой', note: 'Число и разница в одну строку, столбцы до низа. Слот 2 колонки', cards: <Stack look={look} /> },
          { key: 'split', name: 'Число слева', note: 'Число и план слева, столбцы во всю высоту справа. Слот 2 колонки', cards: <Split look={look} /> },
          { key: 'compact', name: 'Компактная', note: 'Последние полгода, без плашки плана. Слот 1 колонка', cards: <Compact look={look} /> },
          { key: 'detailed', name: 'Подробная', note: 'С таблицей ДС clean. Слот 2 на 2', cards: <Detailed look={look} /> },
        ]}
      />
    </>
  );
}

// Компоновки для дашбордов: данные, название, план и единица приходят снаружи (data)
// Каркас карточки, шапка, число и переключатель вариантов для других страниц столбцов (стопки по времени)
export { Shell as FocusShell, Head as FocusHead, Big as FocusBig, OpenButton as FocusButton, Fill as FocusFill, Switcher };
export const focusInk = (theme: ThemeName) => ink[theme];

export {
  Stack as FocusStack,
  Split as FocusSplit,
  Compact as FocusCompact,
  Detailed as FocusDetailed,
  Beside as FocusBeside,
  CompactBeside as FocusCompactBeside,
};
