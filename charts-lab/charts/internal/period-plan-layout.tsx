import { createContext, useCallback, useContext, useLayoutEffect, useMemo, useRef, useState, type CSSProperties, type ReactNode, type RefObject } from 'react';
import { Button, Select } from '@salutejs/sdds-finai';
import { Tooltip as TooltipBeta } from '@salutejs/sdds-finai/beta';
import sdds from '@sddsjs/sdds_finai/css/sdds_finai_default.module.css';
import { BarChart, categoryAt, previousMonth, rowOfCategory, type BarChartProps, type HatchStyle } from '../bar.js';
import { chartColors, chartThemes, type ThemeName } from '../theme.js';
import { formatNumber, formatSigned, periodTitle, withUnitText } from '../format.js';
import { defaultCardRadius } from '../core/card-radius.js';
import type { PeriodPlanAction, PeriodPlanHeaderSelect, PeriodPlanSize } from '../period-plan.js';
import { CardSkeletonBlock, ChartCardState, ChartPlotSkeleton, type ChartLoadProps, type ChartLoadState } from './chart-card-state.js';
import '../period-plan.css';

// «Фокус» в каркасе карточек с числами (ветка chart-cards, charts/kpi.tsx):
// скругление 20 px, цветной отсвет, заголовок, чип периода, число и круглая кнопка.
// Четыре компоновки под слоты рабочего стола: 250 px, 510 px, 510 на 510.

export type ButtonPlace = 'foot' | 'head' | 'title' | 'hover' | 'beside';
export type CurrentMark = 'bold' | 'label' | 'line' | 'fade';
export type FootStyle = 'text' | 'action' | 'stats' | 'progress';
export type PlanPlace = 'pill' | 'above' | 'end' | 'line';

// Сведения о плане над графиком, если подвал их не показывает
const planAbove = (look: FocusLook): 'full' | 'short' | 'none' => {
  if (look.button !== 'foot') return 'full';
  const foot = look.foot ?? 'text';
  return foot === 'action' ? 'full' : foot === 'stats' ? 'short' : 'none';
};

export interface FocusLook {
  button: ButtonPlace;
  /** Где подпись плана на графике, по умолчанию плашка. */
  plan?: PlanPlace;
  foot?: FootStyle;
  /** Значения над столбцами. */
  labels?: boolean;
  current?: CurrentMark;
  hatch?: HatchStyle;
  theme?: ThemeName;
  headerSelect?: PeriodPlanHeaderSelect;
  action?: PeriodPlanAction;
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
  periodLabel?: string;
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
const accentOf = (look: Pick<FocusLook, 'theme'>) => chartColors(look.theme ?? 'light', look.theme == null).actual;
const hasAction = (look: Pick<FocusLook, 'action' | 'theme'>) => look.action != null || look.theme != null;
const OverlayPortal = createContext<RefObject<HTMLElement> | undefined>(undefined);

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
  const { title, year, periodLabel, plan } = data;
  const { labels, plan: planPlace, headerSelect } = look;
  const planLayout = useMemo(
    () => ({ rows, title, year, periodLabel, plan, labels, planPlace, headerValue: headerSelect?.value }),
    [rows, title, year, periodLabel, plan, labels, planPlace, headerSelect?.value],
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
  const fullLabel = selection && typeof row?.fullLabel === 'string' ? row.fullLabel : label;
  const previousFullLabel = selection && typeof prev?.fullLabel === 'string' ? prev.fullLabel : prevLabel;
  // Месяц ищем без учёта регистра: по редполитике на оси «янв», в чужих данных бывает «Янв»
  const monthOf = (text: string) =>
    shortMonths.findIndex((x) => x.toLowerCase() === text.toLowerCase());
  const m = selection ? -1 : monthOf(label);
  const pm = selection ? -1 : monthOf(prevLabel);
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
    period: m >= 0 ? `${fullMonths[m]} ${data.year ?? ''}`.trim() : fullLabel,
    periodShort: m >= 0 ? fullMonths[m] : fullLabel,
    toPrev: !prev ? '' : nb(pm >= 0 ? `к ${toMonths[pm]}` : `к ${previousFullLabel}`),
    genericPeriods: selection != null,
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
  look: Pick<FocusLook, 'action' | 'button' | 'cardRadius' | 'glow' | 'theme'>;
  width: number;
  height?: number;
  /** Где отсвет, рядом с кнопкой: по умолчанию правый нижний угол. */
  glowAt?: string;
  children: ReactNode;
}) {
  const portal = useRef<HTMLElement>(null);
  const c = ink[look.theme ?? 'light'];
  const accent = accentOf(look);
  const background = hasAction(look)
    ? `radial-gradient(120% 90% at ${glowAt}, ${mix(accent, look.glow * 26)} 0%, transparent 62%), ${c.card}`
    : c.card;
  const style: CSSProperties = {
    boxSizing: 'border-box',
    width,
    height,
    padding: 16,
    borderRadius: look.cardRadius ?? defaultCardRadius,
    background,
    color: c.text,
    display: 'flex',
    flexDirection: 'column',
    fontVariantNumeric: 'tabular-nums',
    overflow: look.theme ? 'hidden' : undefined,
  };
  const linked = look.button === 'title' || look.button === 'hover';
  return (
    <article
      ref={portal}
      className={['focus-card chart-lab-plan-card', look.theme && sdds[look.theme], look.button === 'hover' && 'focus-hover'].filter(Boolean).join(' ')}
      style={{ ...style, cursor: linked ? 'pointer' : undefined }}
    >
      <OverlayPortal.Provider value={look.theme ? undefined : portal}>{children}</OverlayPortal.Provider>
    </article>
  );
}

function Title({ look, text, inRow = false }: { look: Pick<FocusLook, 'button' | 'theme'>; text: string; inRow?: boolean }) {
  const accent = accentOf(look);
  if (!text) return <span />;
  const arrow = look.button === 'title' || look.button === 'hover';
  return (
    <h4
      className="chart-lab-plan-title"
      title={text}
      style={{
        margin: 0,
        // Не больше двух строк, дальше многоточие (решение 28.11)
        display: '-webkit-box',
        WebkitLineClamp: 2,
        WebkitBoxOrient: 'vertical',
        overflow: 'hidden',
        minWidth: inRow ? 0 : 'min-content',
        overflowWrap: inRow ? 'anywhere' : 'break-word',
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

const detailedChartHeight = 172;

export function PeriodPlanState({ title, size, action, cardRadius, period, headerSelect, tableRows, loadState, onRetry }: Pick<FocusLook, 'action' | 'cardRadius'> & {
  title: string;
  size: PeriodPlanSize;
  period?: string;
  headerSelect: boolean;
  tableRows: number;
  loadState: Exclude<ChartLoadState, 'ready'>;
  onRetry?: ChartLoadProps['onRetry'];
}) {
  const look = { button: 'beside', glow: 0.35, action, cardRadius } as const;
  return (
    <Shell look={look} width={size === 's' ? 250 : 510} height={size === 'l' ? 510 : 250}>
      <header style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', gap: 8, minHeight: size === 's' && loadState === 'loading' ? 40 : undefined }}>
        <Title look={look} text={title} inRow />
        {period && <span className="chart-state-period-chip" data-select-height={headerSelect || undefined}>{period}</span>}
      </header>
      <ChartCardState loadState={loadState} onRetry={onRetry} layout="period" size={size}>
        {size === 'l' ? (
          <>
            <div className="chart-state-readout" data-skeleton-part="readout">
              <CardSkeletonBlock height={36} width="27%" part="value" />
            </div>
            <div className="chart-state-period-plot">
              <CardSkeletonBlock height={detailedChartHeight} roundness={12} part="plot" />
            </div>
            <div className="chart-state-period-table" data-skeleton-part="table">
              {Array.from({ length: tableRows + 1 }, (_, index) => (
                <div key={index} data-skeleton-part="table-row">
                  <CardSkeletonBlock width="78%" height={12} />
                </div>
              ))}
            </div>
          </>
        ) : (
          <ChartPlotSkeleton height="fill" size={size} sideWidth={140}>
            <CardSkeletonBlock height={size === 's' ? 26 : 30} width={size === 's' ? '57%' : '80%'} part="value" />
          </ChartPlotSkeleton>
        )}
      </ChartCardState>
    </Shell>
  );
}

function SmallButton({ look }: { look: FocusLook }) {
  const accent = accentOf(look);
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
  const portal = useContext(OverlayPortal);
  const c = ink[look.theme ?? 'light'];
  const select = look.headerSelect;
  const legend = (look.plan === 'line' || planInHead) && plan != null && (
    <span style={{ display: 'inline-flex', alignItems: 'center', gap: 6, marginRight: planBelow ? 0 : 6, color: c.secondary, whiteSpace: 'nowrap' }}>
      <svg width="16" height="6" viewBox="0 0 16 6" aria-hidden="true">
        <path d="M0 3h4M7 3h4M14 3h2" stroke={c.text} strokeWidth="1.4" />
      </svg>
      <span>
        {'План\u00a0'}
        <b className="chart-lab-plan-caption-bold" style={{ color: c.text }}>{number.format(plan)}</b>
      </span>
    </span>
  );
  const inlineLegend = !planBelow && legend;
  return (
    <>
      {/* Длинное слово не помещается рядом с чипом: чип и кнопка переходят строкой ниже, справа */}
      <header style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', gap: 8 }}>
        <Title look={look} text={title} inRow />
        {(select || chip != null || inlineLegend || look.button === 'head') && (
          <div className="chart-lab-plan-header-controls">
            {inlineLegend}
            {select ? (
              <div className="chart-lab-plan-header-select">
                <Select
                  label={select.label}
                  target="button-like"
                  size="xs"
                  view="secondary"
                  mode="radio"
                  items={[...select.options]}
                  value={select.value}
                  onChange={select.onChange}
                  placement="bottom"
                  listWidth="max-content"
                  listMaxHeight="240px"
                  portal={portal}
                  flip
                  shift
                />
              </div>
            ) : chip != null && (
              <span
                style={{
                  display: 'inline-flex',
                  alignItems: 'center',
                  gap: 4,
                  padding: '4px 10px',
                  borderRadius: 999,
                  background: c.track,
                  whiteSpace: 'nowrap',
                }}
              >
                {chip}
                {look.theme && <svg width="10" height="10" viewBox="0 0 10 10" aria-hidden="true">
                  <path d="M2 3.5 5 6.5 8 3.5" fill="none" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" />
                </svg>}
              </span>
            )}
            {look.button === 'head' && <SmallButton look={look} />}
          </div>
        )}
      </header>
      {planBelow && legend && <div style={{ marginTop: 2 }}>{legend}</div>}
    </>
  );
}

type ValueSize = 32 | 40;

function Big({
  look,
  value,
  size = 40,
  unit: u = unit,
}: {
  look: FocusLook;
  value: number;
  size?: ValueSize;
  unit?: string;
}) {
  return (
    <div className={size === 32 ? 'chart-lab-plan-value-compact' : 'chart-lab-plan-value'}>
      {number.format(value)}
      <span className="chart-lab-plan-unit" style={{ marginLeft: 5, color: ink[look.theme ?? 'light'].secondary }}>{nb(u)}</span>
    </div>
  );
}

function OpenButton({ look }: { look: FocusLook }) {
  const accent = accentOf(look);
  const arrow = (
    <svg width="14" height="14" viewBox="0 0 16 16" aria-hidden="true">
      <path d="M3 8h10M9 4l4 4-4 4" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
  if (look.action) {
    return (
      <Button
        aria-label={look.action.label}
        className="chart-lab-plan-action"
        contentLeft={arrow}
        onClick={look.action.onClick}
        pin="circle-circle"
        size="xs"
        square
        type="button"
        view="accent"
      />
    );
  }
  if (!look.theme) return null;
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
      {arrow}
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
  const c = ink[look.theme ?? 'light'];
  const accent = accentOf(look);
  const style = look.button === 'foot' ? look.foot ?? 'text' : 'text';
  let left: ReactNode = (
    <>
      <PlanLine look={look} f={f} short={short} />
      {extra}
    </>
  );
  if (style === 'action')
    left = <span className="chart-lab-plan-stat" style={{ color: c.text }}>{nb('Подробный отчёт')}</span>;
  if (style === 'stats') {
    const pair = (label: string, value: ReactNode, color?: string) => (
      <span style={{ display: 'flex', flexDirection: 'column' }}>
        <span>{label}</span>
        <span className="chart-lab-plan-stat" style={{ color: color ?? c.text, whiteSpace: 'nowrap' }}>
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
  const c = ink[look.theme ?? 'light'];
  const accent = accentOf(look);
  const fade = look.current === 'fade';
  return (
    <p
      style={{
        margin: 0,
        color: c.secondary,
        display: 'flex',
        flexWrap: 'wrap',
        alignItems: 'center',
        gap: '2px 8px',
        ...style,
      }}
    >
      <span className="chart-lab-plan-period">
        {nb((compact ? f.periodShort : f.period) + (fade && f.isCurrent ? `, текущий${compact ? '' : f.genericPeriods ? ' период' : ' месяц'}` : ''))}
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
          {nb(compact ? 'к текущему' : f.genericPeriods ? 'к текущему периоду' : 'к текущему месяцу')}
        </button>
      )}
    </p>
  );
}

// Что известно о выбранном месяце: исполнение плана и отклонение, у будущего только план
function PlanLine({ look, f, short = false }: { look: FocusLook; f: Focus; short?: boolean }) {
  const c = ink[look.theme ?? 'light'];
  if (f.isFuture || !f.hasValue)
    return <span style={{ color: c.secondary }}>{nb('факта ещё нет')}</span>;
  if (f.done == null) return null;
  return (
    <span style={{ color: c.secondary }}>
      <b className="chart-lab-plan-caption-medium" style={{ color: toneColor(c, f.planTone) }}>{nb(`${f.done}% плана`)}</b>
      {!short && f.planDiff != null && ' ' + nb(`${signed.format(f.planDiff)} ${f.unit} к плану`)}
    </span>
  );
}

// Класс темы задаёт токены в портале. У тела и хвоста должен быть один цвет Tooltip Beta.
const tooltipStyle = {
  background: 'var(--plasma-tooltip-background-color)',
  color: 'var(--plasma-tooltip-color)',
};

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
  const portal = useContext(OverlayPortal);
  const theme = look.theme ?? 'light';
  const colors = chartColors(theme, true);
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
  const chart = (
    <BarChart
      title={data.title}
      data={withGhost}
      categoryKey={f.genericPeriods ? 'id' : ck}
      categoryLabelKey={f.genericPeriods ? ck : undefined}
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
      chartTheme={chartThemes[theme]}
      height={height}
      motion={{ enabled: !f.hasPicked, duration: 500 }}
      tooltip={{ enabled: true, unit: f.unit }}
      tooltipAbove={{
        renderTarget: (target, row, key) => (
          <TooltipBeta
            target={target}
            size="m"
            placement="top"
            trigger="hover"
            flip
            shift
            portal={portal}
            className={look.theme ? sdds[look.theme] : undefined}
            style={tooltipStyle}
          >
            {(f.genericPeriods ? String(row.fullLabel ?? row[ck] ?? '') : periodTitle(row[ck])) + ' · ' +
              (key === ghostKey ? 'План ' : 'Факт ') + withUnitText(formatNumber(Number(row[key])), f.unit)}
          </TooltipBeta>
        ),
      }}
      focus="last"
      labelChip
      corners="all"
      grid={false}
      axes={{ yVisible: false }}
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
  if (!f.genericPeriods) return chart;
  return (
    <div onKeyDown={(event) => {
      const { target, key, altKey, ctrlKey, metaKey, shiftKey } = event;
      if (!(target instanceof SVGSVGElement) || target.getAttribute('role') !== 'application') return;
      if (altKey || ctrlKey || metaKey || shiftKey) return;
      if (key !== 'ArrowLeft' && key !== 'ArrowRight') return;
      event.preventDefault();
      // Recharts обрабатывает событие на внутренней обёртке до этого вызова.
      // Индекс может выйти из окна S: pick переводит его в индекс всего ряда.
      f.pick(f.index + (key === 'ArrowLeft' ? -1 : 1));
    }}>
      {chart}
    </div>
  );
}

function CleanTable({ look, f }: { look: FocusLook; f: Focus }) {
  const c = ink[look.theme ?? 'light'];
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
    <table className="chart-lab-plan-table" style={{ marginTop: 4 }}>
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
function Value({ look, f, size = 40 }: { look: FocusLook; f: Focus; size?: ValueSize }) {
  if (f.hasValue) return <Big look={look} value={f.value} unit={f.unit} size={size} />;
  return (
    <div style={{ color: ink[look.theme ?? 'light'].secondary }}>
      <Big look={look} value={f.plan ?? 0} unit={f.unit + ', план'} size={size} />
    </div>
  );
}

// 3. Подробная на два слота: число, столбцы, таблица ДС clean, подвал.
// table: своя таблица под графиком (в Storybook настоящая TableCanvas), без неё общая таблица CleanTable
function Detailed({
  look,
  data,
  selection,
  table,
}: {
  look: FocusLook;
  data: FocusData;
  selection?: FocusSelection;
  table?: (f: FocusState) => ReactNode;
}) {
  const f = useFocus(look, data, undefined, selection);
  return (
    <Shell look={look} width={510} height={510}>
      <Head look={look} title={data.title} plan={data.plan} planInHead={f.planNoRoom} chip={data.periodLabel ?? data.year} />
      <PeriodLine look={look} f={f} style={{ marginTop: 10 }} />
      <Value look={look} f={f} />
      <div style={{ marginTop: 4 }}>
        <Bars look={look} f={f} data={data} height={detailedChartHeight} />
      </div>
      {table ? table(f) : look.table && <CleanTable look={look} f={f} />}
      <div style={{ flex: 1 }} />
      {look.button === 'beside'
        ? hasAction(look) && <footer style={{ display: 'flex', justifyContent: 'flex-end' }}><OpenButton look={look} /></footer>
        : <Foot look={look} f={f} />}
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
function Pair({
  look,
  label,
  value,
  color,
}: {
  look: FocusLook;
  label: string;
  value: ReactNode;
  color?: string;
}) {
  const c = ink[look.theme ?? 'light'];
  return (
    <span style={{ display: 'flex', flexDirection: 'column' }}>
      <span style={{ color: c.secondary }}>{label}</span>
      <span className="chart-lab-plan-stat-prominent" style={{ color: color ?? c.text, whiteSpace: 'nowrap' }}>
        {value}
      </span>
    </span>
  );
}

function Progress({ look, f }: { look: FocusLook; f: Focus }) {
  const c = ink[look.theme ?? 'light'];
  const accent = accentOf(look);
  const share = f.done != null ? Math.min(100, f.done) : 0;
  return (
    <span style={{ position: 'relative', display: 'block', height: 6, borderRadius: 999, background: c.track }}>
      <span style={{ position: 'absolute', inset: 0, width: share + '%', borderRadius: 999, background: accent }} />
    </span>
  );
}

// Число и сведения о месяце в одну строку, как у «Строкой»
function NumberRow({ look, f, end, compact = false }: { look: FocusLook; f: Focus; end?: ReactNode; compact?: boolean }) {
  const stacked = compact && f.genericPeriods;
  return (
    <div style={{
      display: stacked ? 'grid' : 'flex',
      gridTemplateColumns: stacked ? 'minmax(0, 1fr) auto' : undefined,
      alignItems: 'center', gap: stacked ? '0 8px' : compact ? 10 : 14, marginTop: compact ? 6 : 8,
      // Месяц, ссылка возврата и подпись «факта ещё нет» в узком слоте занимают до четырёх строк.
      minHeight: compact ? 'calc(4 * var(--plasma-typo-text-xs-line-height) + 2px)' : undefined,
    }}>
      <Value look={look} f={f} size={compact ? 32 : 40} />
      <div style={stacked
        ? { gridColumn: '1 / -1', gridRow: 2, display: 'flex', flexWrap: 'wrap', alignItems: 'center', columnGap: 8 }
        : { flex: 1, minWidth: 0 }}>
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
  data,
  selection,
}: {
  place: BesidePlace;
  look: FocusLook;
  data: FocusData;
  selection?: FocusSelection;
}) {
  const look: FocusLook = { ...base, button: 'beside' };
  const f = useFocus(look, data, undefined, selection);
  const c = ink[look.theme ?? 'light'];
  const bars = (height: number) => <Bars look={look} f={f} data={data} height={height} />;

  // Строка с числом под графиком, кнопка в её конце, в правом нижнем углу, как у карточек с числами
  if (place === 'under')
    return (
      <Shell look={look} width={510} height={250}>
        <Head look={look} title={data.title} plan={data.plan} planInHead={f.planNoRoom} chip={data.periodLabel ?? data.year} />
        <Fill fallback={136} style={{ marginTop: 4 }}>
          {(h) => bars(h)}
        </Fill>
        <NumberRow look={look} f={f} end={<OpenButton look={look} />} />
      </Shell>
    );

  if (place === 'after' || place === 'row')
    return (
      <Shell look={look} width={510} height={250} glowAt={place === 'row' ? '100% 20%' : undefined}>
        <Head look={look} title={data.title} plan={data.plan} planInHead={f.planNoRoom} chip={data.periodLabel ?? data.year} />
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
        <Head look={look} title={data.title} plan={data.plan} planInHead={f.planNoRoom} chip={data.periodLabel ?? data.year} />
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
            {hasAction(look) && <span style={{ marginTop: 'auto', alignSelf: 'flex-end' }}>
              <OpenButton look={look} />
            </span>}
          </div>
          </>
          )}
        </Fill>
      </Shell>
    );

  if (place === 'right')
    return (
      <Shell look={look} width={510} height={250}>
        <Head look={look} title={data.title} plan={data.plan} planInHead={f.planNoRoom} chip={data.periodLabel ?? data.year} />
        <Fill fallback={186} style={{ marginTop: 8, display: 'flex', gap: 16 }}>
          {(h) => (
          <>
          <div style={{ flex: 1, minWidth: 0 }}>{bars(h)}</div>
          <div style={{ width: 140, flex: 'none', display: 'flex', flexDirection: 'column', paddingTop: 4 }}>
            <PeriodLine look={look} f={f} compact />
            <div style={{ marginTop: 4 }}>
              <Value look={look} f={f} size={32} />
            </div>
            <p style={{ margin: '4px 0 0', color: c.secondary }}>
              <PlanLine look={look} f={f} short />
              {f.planDiff != null && (
                <>
                  <br />
                  {nb(`${signed.format(f.planDiff)} ${f.unit} к плану`)}
                </>
              )}
            </p>
            {hasAction(look) && <span style={{ marginTop: 'auto', alignSelf: 'flex-end' }}>
              <OpenButton look={look} />
            </span>}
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
            <span style={{ flex: 1, minWidth: 0, display: 'flex', flexDirection: 'column', gap: 6 }}>
              <PlanLine look={look} f={f} short />
              {f.plan != null && <Progress look={look} f={f} />}
            </span>
            <OpenButton look={look} />
          </div>
        </div>
        <div style={{ flex: 1, minWidth: 0, display: 'flex', flexDirection: 'column' }}>
          <div style={{ display: 'flex', justifyContent: 'flex-end' }}>
            <Head look={look} title="" plan={data.plan} planInHead={f.planNoRoom} chip={data.periodLabel ?? data.year} />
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
  data,
  selection,
}: {
  place: BesidePlace;
  look: FocusLook;
  data: FocusData;
  selection?: FocusSelection;
}) {
  const look: FocusLook = { ...base, button: 'beside' };
  const f = useFocus(look, data, 6, selection);
  if (place === 'under')
    return (
      <Shell look={look} width={250} height={250}>
        <Head look={look} title={data.title} plan={data.plan} planInHead={f.planNoRoom} planBelow chip={data.periodLabel ?? data.year} />
        <Fill fallback={150}>
          {(h) => <Bars look={look} f={f} data={data} height={h} />}
        </Fill>
        <NumberRow look={look} f={f} compact end={<OpenButton look={look} />} />
      </Shell>
    );
  return (
    <Shell look={look} width={250} height={250} glowAt={place === 'row' ? '100% 20%' : undefined}>
      <Head look={look} title={data.title} chip={data.periodLabel ?? data.year} />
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

export { Bars, Beside, Big, CompactBeside, Detailed, Fill, Foot, Head, OpenButton, PeriodLine, planAbove, PlanLine, Shell, Title, useFocus, Value };
export const focusInk = (theme: ThemeName) => ink[theme];
