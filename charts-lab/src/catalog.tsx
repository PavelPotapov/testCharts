import { lazy, type ComponentType } from 'react';
import {
  chartColors,
  chartThemes,
  dataPaint,
  planToneDefault,
  type PlanTone,
  type ThemeName,
} from '@chart-lab/charts/theme';
import { channelPalette, type Channel } from './palette';
import { PieStage } from './PieStage';
import { CardStage, type CardKind } from './CardStage';
import type { LineChartProps } from '@chart-lab/charts/line';
import type { AreaChartProps } from '@chart-lab/charts/area';
import type { BarChartProps, BarFill } from '@chart-lab/charts/bar';
import { BarDemo, type BarData } from './BarDemo';
import type { PieChartProps } from '@chart-lab/charts/pie';
import type { RadarChartProps } from '@chart-lab/charts/radar';
import type { ScatterChartProps } from '@chart-lab/charts/scatter';
import type { TreemapChartProps } from '@chart-lab/charts/treemap';

import type { ComposedChartProps } from '@chart-lab/charts/composed';
import type { RadialChartProps } from '@chart-lab/charts/radial';
import type { FunnelChartProps } from '@chart-lab/charts/funnel';

export const defaults = {
  nativeDraft: '',
  nativeApplied: '',
  tooltipEnabled: true,
  trigger: 'hover' as 'hover' | 'click',
  offset: 10,
  cursorFill: '',
  extraColor1: '',
  extraColor2: '',
  delay: 0,
  xVisible: true,
  yVisible: true,
  reverseX: false,
  reverseY: false,
  xSide: 'bottom' as 'top' | 'bottom',
  ySide: 'left' as 'left' | 'right',
  axisFont: 12,
  xAngle: 0,
  gridPattern: '3 5',
  gridDirection: 'auto' as 'auto' | 'both' | 'horizontal' | 'vertical' | 'soft',
  gridWidth: 1,
  // Простые графики: сетка бледная, по кварталам, только в широком графике
  gridOpacity: 0.3,
  gridEvery: 3,
  gridMinWidth: 360,
  // Текущий месяц в демо-данных: у будущих месяцев факта нет. Пусто без отметки
  currentMonth: 'ноя',
  planTone: planToneDefault as PlanTone,
  // Простые графики во всю ширину, как раньше, или в карточках рабочего стола 250 и 510 px
  cardWidth: 'lab' as 'lab' | '250' | '510' | 'both',
  // Цвет плана: все варианты рядом
  planCompare: false,
  valueLabels: false,
  gradient: false,
  areaBase: 'zero' as 'zero' | 'dataMin' | 'dataMax',
  outerRadius: 85,
  centerX: 50,
  centerY: 50,
  clockwise: true,
  minAngle: 0,
  labelLine: true,
  cornerRadius: 0,
  borderWidth: 1,
  barGap: 4,
  minSize: 0,
  barTrack: false,
  sharedTip: true,
  connection: 'none' as 'none' | 'joint' | 'fitting',
  minArea: 25,
  spokes: true,
  scaleMax: 100,
  innerRadius: 21,
  fontSize: 14,
  labelMinWidth: 95,
  tileLabels: true,
  labelPosition: 'right' as 'left' | 'right' | 'center',
  labelField: 'name' as 'name' | 'value',
  showActual: true,
  showPlan: true,
  dotRadius: 3,
  activeRadius: 5,
  dotShape: 'circle' as NonNullable<LineChartProps['dotShape']>,
  activeDotAppearance: 'grow' as NonNullable<
    LineChartProps['activeDotAppearance']
  >,
  activeDotDuration: 250,
  tooltipPosition: 'follow' as NonNullable<
    NonNullable<LineChartProps['tooltip']>['position']
  >,
  tooltipAppearance: 'fade' as NonNullable<
    NonNullable<LineChartProps['tooltip']>['appearance']
  >,
  tooltipDuration: 250,
  tooltipSmooth: true,
  tooltipBackground: '',
  cursorStroke: '',
  gridStroke: '',
  hollowDots: false,
  lastDot: true,
  dash: '6 4',
  sweep: 300,
  track: true,
  reversed: false,
  funnelLabels: true,
  tip: 'rectangle' as 'rectangle' | 'triangle',
  color: '',
  secondary: '',
  width: 3,
  height: 310,
  grid: true,
  motion: true,
  duration: 750,
  easing: 'ease-out' as 'ease-out' | 'ease-in-out' | 'linear',
  curve: 'monotone' as Extract<LineChartProps['curve'], string>,
  dots: true,
  opacity: 0.24,
  stacked: false,
  barSize: 15,
  radius: 4,
  horizontal: false,
  hole: 52,
  gap: 3,
  startAngle: 90,
  gridType: 'polygon' as 'polygon' | 'circle',
  maxArea: 340,
  shape: 'circle' as NonNullable<ScatterChartProps['shape']>,
  ratio: 1.6,
  theme: 'light' as ThemeName,
  lineOverride: false,
  lineColor: '',
  legendPosition: 'bottom' as
    | NonNullable<LineChartProps['legendPosition']>
    | 'hidden',
  tooltipKind: 'formatted' as 'standard' | 'formatted' | 'comparison',
  lineMissing: false,
  connectNulls: false,
  period: 'initial' as 'initial' | 'shifted',
  barMixed: false,
  pieEmpty: false,
  // Кольцо
  donutLook: 'caps' as DonutLook,
  donutCompare: false,
  donutCard: 'lab' as 'lab' | '250' | '510' | 'both',
  donutData: 'structure' as 'structure' | 'channels',
  donutMax: 5,
  donutTone: 'categorical' as NonNullable<PieChartProps['tone']>,
  donutLayout: 'caps' as Exclude<NonNullable<PieChartProps['layout']>, 'legend'>,
  donutThick: 16,
  donutSpacing: 4,
  // Столбцы
  barMode: 'grouped' as NonNullable<BarChartProps['mode']>,
  barFill: 0,
  frontWidth: 0.56,
  planFill: 'solid' as BarFill,
  corners: 'end' as NonNullable<BarChartProps['corners']>,
  segmentGap: 0,
  barSort: 'none' as NonNullable<BarChartProps['sort']>,
  barFocus: 'none' as NonNullable<BarChartProps['focus']>,
  muteOthers: true,
  mutedOpacity: 0.28,
  labelChip: false,
  targetValue: 0,
  barData: 'monthly' as BarData,
  barTable: false,
};
export type Settings = typeof defaults;
export function themeOverrides(s: Settings) {
  const base = chartThemes[s.theme];
  return {
    ...(s.tooltipBackground && {
      tooltip: {
        ...base.tooltip,
        contentStyle: {
          ...base.tooltip?.contentStyle,
          background: s.tooltipBackground,
        },
      },
    }),
    ...((s.cursorStroke || s.cursorFill) && {
      cursor: {
        ...base.cursor,
        ...(s.cursorStroke && { stroke: s.cursorStroke }),
        ...(s.cursorFill && { fill: s.cursorFill }),
      },
    }),
    ...(s.gridStroke && { grid: { ...base.grid, stroke: s.gridStroke } }),
  };
}
// Месяцы с маленькой, как в редполитике: «янв, фев» (решение дизайнера 28.11)
const months = ['янв', 'фев', 'мар', 'апр', 'май', 'июн', 'июл', 'авг', 'сен', 'окт', 'ноя', 'дек'];
const sales = [38, 46, 42, 58, 54, 71, 68, 83, 76, 89, 84, 98];
const plan = [30, 32, 39, 36, 47, 50, 46, 60, 64, 61, 70, 74];
export const monthly = months.map((month, i) => ({
  month,
  actual: sales[i],
  plan: plan[i],
}));
const linePoints = [
  ...monthly,
  { month: 'след. янв', actual: 94, plan: 82 },
].map((row, index) => ({ id: index + 1, ...row }));
const periods = <T,>(rows: T[]) => ({
  initial: rows.slice(0, 12),
  shifted: rows.slice(1),
});
const lineData = {
  full: periods(linePoints),
  gap: periods(
    linePoints.map((row) =>
      row.month === 'июн' ? { ...row, actual: null } : row
    )
  ),
};
const mixedBars = monthly.map((row, index) => ({
  ...row,
  actual: [38, -16, 42, 58, -14, 0, 68, -33, 76, -29, 84, 98][index],
  plan: [30, 32, -39, 36, -27, 13, 46, 60, 64, -21, 0, 74][index],
}));
// Рейтинг регионов (выдуманные данные): факт и план, млн ₽
export const ratingBars = [
  ['Центральный регион', 98, 90],
  ['Северо-Западный регион', 84, 80],
  ['Черноземный регион', 76, 78],
  ['Приволжский регион', 71, 66],
  ['Уральский регион', 69, 64],
  ['Южный регион', 64, 70],
  ['Сибирский регион', 58, 60],
  ['Северо-Кавказский регион', 55, 52],
  ['Байкальский регион', 41, 45],
  ['Дальневосточный регион', 37, 35],
].map(([unit, actual, plan]) => ({ unit, actual, plan }));
// Структура расходов по кварталам, млн ₽
export const structureParts = [
  { key: 'payroll', label: 'Оплата труда', token: 'data-blue' },
  { key: 'it', label: 'ИТ', token: 'data-orchid' },
  { key: 'rent', label: 'Аренда', token: 'data-arctic' },
  { key: 'marketing', label: 'Маркетинг', token: 'data-yellow' },
  { key: 'other', label: 'Прочее', token: 'data-gray' },
] as const;
export const structureBars = [
  ['I кв.', 42, 18, 12, 9, 6],
  ['II кв.', 44, 21, 12, 14, 7],
  ['III кв.', 45, 24, 13, 8, 5],
  ['IV кв.', 48, 27, 13, 17, 9],
].map(([quarter, payroll, it, rent, marketing, other]) => ({
  quarter,
  payroll,
  it,
  rent,
  marketing,
  other,
}));
const segments: Channel[] = ['Поиск', 'Партнёры', 'Рассылки', 'Прямые'];
export const stages = ['Визиты', 'Заявки', 'Проверки', 'Сделки'];
const total = [42, 27, 18, 13];
const radar = [
  'Охват',
  'Скорость',
  'Качество',
  'Доступность',
  'Сервис',
  'Отклик',
].map((metric, i) => ({
  metric,
  actual: [82, 62, 76, 88, 56, 75][i],
  plan: [64, 74, 58, 71, 70, 56][i],
}));
const points = sales.map((x, i) => ({
  x,
  y: [62, 45, 54, 75, 43, 60, 81, 66, 74, 58, 88, 79][i],
  z: plan[i],
}));
const tree = segments.map((name, i) => ({ name, size: total[i] }));
const motion = (s: Settings) => ({
  enabled: s.motion,
  duration: s.duration,
  delay: s.delay,
  easing: s.easing,
});
// Демо-данные до текущего месяца: у будущих месяцев факта нет, план есть.
// Текущий месяц приходит в график свойством currentIndex. Ряды постоянные
// для одного набора и месяца: новые данные перезапускали бы анимацию
type MonthRow = { month: string; actual: number | null; plan: number };
const untilCache = new Map<object, Map<string, { rows: MonthRow[]; current?: number }>>();
export function untilCurrent<T extends MonthRow>(rows: T[], month: string) {
  let byMonth = untilCache.get(rows);
  if (!byMonth) untilCache.set(rows, (byMonth = new Map()));
  let hit = byMonth.get(month);
  if (!hit) {
    const at = month ? rows.findIndex((row) => row.month === month) : -1;
    hit =
      at < 0
        ? { rows }
        : {
            rows: rows.map((row, i) => (i > at ? { ...row, actual: null } : row)),
            current: at,
          };
    byMonth.set(month, hit);
  }
  return hit as { rows: T[]; current?: number };
}
const series = (s: Settings) => {
  const colors = chartColors(s.theme, true, s.planTone);
  return [
    { key: 'actual', label: 'Факт', color: s.color || colors.actual },
    {
      key: 'plan',
      label: 'План',
      dash: s.dash || undefined,
      color: s.secondary || colors.plan,
      strokeColor: s.secondary ? undefined : colors.planStroke,
    },
  ].filter((row) => (row.key === 'actual' ? s.showActual : s.showPlan));
};
const channelColor = (s: Settings, name: Channel) => {
  const override = {
    Поиск: s.color,
    Партнёры: s.secondary,
    Рассылки: s.extraColor1,
    Прямые: s.extraColor2,
  }[name];
  return override ? { color: override } : channelPalette(s.theme, name);
};
const markerSettings = (s: Settings) => ({
  dots: s.dots,
  dotShape: s.dotShape,
  dotRadius: s.dotRadius,
  activeRadius: s.activeRadius,
  hollowDots: s.hollowDots,
  activeDotAppearance: s.activeDotAppearance,
  activeDotDuration: s.activeDotDuration,
});
const axisSettings = (s: Settings) => ({
  xVisible: s.xVisible,
  yVisible: s.yVisible,
  reverseX: s.reverseX,
  reverseY: s.reverseY,
  xSide: s.xSide,
  ySide: s.ySide,
  fontSize: s.axisFont,
  xAngle: s.xAngle,
  gridPattern: s.gridPattern,
  gridDirection: s.gridDirection,
  gridWidth: s.gridWidth,
  gridOpacity: s.gridOpacity,
  gridEvery: s.gridEvery,
  gridMinWidth: s.gridMinWidth,
});

const base = (s: Settings, title: string, unit = '', comparison = false) => ({
  title,
  height: s.height,
  motion: motion(s),
  chartTheme: { ...chartThemes[s.theme], ...themeOverrides(s) },
  legendPosition: s.legendPosition === 'hidden' ? undefined : s.legendPosition,
  tooltip: {
    enabled: s.tooltipEnabled,
    position: s.tooltipPosition,
    appearance: s.tooltipAppearance,
    duration: s.tooltipDuration,
    smoothTracking: s.tooltipSmooth,
    trigger: s.trigger,
    offset: s.offset,
    // Единица в подсказке всегда: число без единицы читается неверно.
    unit,
    compare:
      comparison && s.tooltipKind === 'comparison'
        ? (['actual', 'plan'] as [string, string])
        : undefined,
  },
});
function barProps(s: Settings): BarChartProps {
  const structure = s.barData === 'structure';
  const rating = s.barData === 'rating';
  const planFact = series(s);
  const months = untilCurrent(s.barMixed ? mixedBars : monthly, s.currentMonth);
  return {
    ...cart(s),
    ...(structure && { title: 'Структура расходов' }),
    ...(rating && { title: 'Исполнение по подразделениям' }),
    data: structure ? structureBars : rating ? ratingBars : months.rows,
    currentIndex: structure || rating ? undefined : months.current,
    categoryKey: structure ? 'quarter' : rating ? 'unit' : 'month',
    series: structure
      ? structureParts.map((part, i) => ({
          key: part.key,
          label: part.label,
          color:
            [s.color, s.secondary, s.extraColor1, s.extraColor2][i] ||
            dataPaint(s.theme, part.token),
        }))
      : planFact.map(({ strokeColor: _stroke, dash: _dash, ...row }) => row),
    // Прежняя настройка «Накопление» складывает столбцы, как раньше
    mode: s.barMode === 'grouped' && s.stacked ? 'stacked' : s.barMode,
    barGap: s.barGap,
    minPointSize: s.minSize,
    track: s.barTrack,
    valueLabels: s.valueLabels,
    tooltipShared: s.sharedTip,
    barSize: s.barSize,
    bandFill: s.barFill,
    radius: s.radius,
    corners: s.corners,
    horizontal: s.horizontal,
    frontWidth: s.frontWidth,
    fills: { plan: s.planFill },
    segmentGap: s.segmentGap,
    sort: s.barSort,
    focus: s.barFocus,
    muteOthers: s.muteOthers,
    mutedOpacity: s.mutedOpacity,
    labelChip: s.labelChip,
    target: s.targetValue > 0 ? { value: s.targetValue, label: 'План' } : undefined,
  };
}
const cart = (s: Settings) => {
  const months = untilCurrent(monthly, s.currentMonth);
  return {
    ...base(s, 'Динамика продаж', 'млн ₽', true),
    axes: axisSettings(s),
    data: months.rows,
    currentIndex: months.current,
    categoryKey: 'month',
    series: series(s),
    grid: s.grid,
  };
};
// Линия и область: свой период (январь-декабрь или со сдвигом) и пропуск в июне
const lineRows = (s: Settings) =>
  untilCurrent(lineData[s.lineMissing ? 'gap' : 'full'][s.period], s.currentMonth);

function example<P extends { title: string; data: object[] }>(
  name: string,
  label: string,
  note: string,
  docs: string,
  load: () => Promise<ComponentType<P>>,
  props: (s: Settings) => P
) {
  const Chart = lazy(async () => {
    const Adapter = await load();
    return {
      default: ({ settings }: { settings: Settings }) => (
        <Adapter {...props(settings)} />
      ),
    };
  });
  return {
    name,
    label,
    note,
    docs,
    props,
    render: (s: Settings) => <Chart settings={s} />,
  };
}
// Порядок цветов долей кольца: 24 цвета данных SDDS, дизайнер собрал его
// 29.11 на странице эскизов и выбрала для кольца в лаборатории 30.11.
// Серый data-gray вне порядка, он у «Прочего». Зелёный и красный в конце:
// у них свой смысл. Запасные значения из @sddsjs/sdds_finai 0.2.1. Общая тема
// charts/theme.ts пока со своими цветами, перенос порядка туда решает главная сессия.
const donutOrder = {
  'data-blue': { light: '#199AF0', dark: '#0B7ECB' },
  'data-orchid': { light: '#C46BFF', dark: '#A139E5' },
  'data-fuchsia-minor': { light: '#F391E2', dark: '#8A2178' },
  'data-spring': { light: '#93E006', dark: '#567D0C' },
  'data-arctic': { light: '#00AC7B', dark: '#197D61' },
  'data-blue-mild': { light: '#52BAFF', dark: '#0C72B6' },
  'data-malachite-minor': { light: '#00DDE0', dark: '#0C585A' },
  'data-yellow-minor': { light: '#FFD37A', dark: '#493203' },
  'data-yellow': { light: '#F3A912', dark: '#A16B00' },
  'data-electric-blue': { light: '#528EFF', dark: '#2969E3' },
  'data-fuchsia': { light: '#F155D7', dark: '#C427AA' },
  'data-orange': { light: '#FF7024', dark: '#E85702' },
  'data-malachite': { light: '#04C6C9', dark: '#007D80' },
  'data-pink': { light: '#FF8FBC', dark: '#9B0D46' },
  'data-blue-minor': { light: '#CFECFF', dark: '#0D3B59' },
  'data-orchid-minor': { light: '#DEB7F7', dark: '#722BA1' },
  'data-arctic-minor': { light: '#14CC98', dark: '#0E5944' },
  'data-orange-minor': { light: '#FD9C68', dark: '#85380C' },
  'data-electric-blue-minor': { light: '#8BB2FC', dark: '#1549AB' },
  'data-red-minor': { light: '#FF8F9A', dark: '#9C1422' },
  'data-green-minor': { light: '#28D247', dark: '#0D8523' },
  'data-red': { light: '#FF3D51', dark: '#E31227' },
  'data-yellow-dark': { light: '#CC8800', dark: '#BB7F07' },
  'data-green': { light: '#24B23E', dark: '#108E26' },
} as const;
const donutTokens = Object.keys(donutOrder) as (keyof typeof donutOrder)[];
const donutPaint = (theme: ThemeName, i: number) => {
  const token = donutTokens[i % donutTokens.length];
  return `var(--${token}, ${donutOrder[token][theme]})`;
};
// Кольцо: структура расходов на год, млн ₽, статьи от большей к меньшей.
const expenseParts = [
  ['Оплата труда', 179],
  ['ИТ', 90],
  ['Аренда', 50],
  ['Маркетинг', 48],
  ['Обучение', 12],
  ['Связь', 9],
  ['Командировки', 6],
] as const;
// Четыре варианта кольца, которые дизайнер выбрал 29.11. Прежние направления
// 24.11 (как было, плитки, дуги, оттенки) убраны из лаборатории по её слову
// 30.11. Обёртка их возможности сохраняет: ими пользуются дашборды.
export type DonutLook = 'caps' | 'focus' | 'soft' | 'list';
type DonutKeys =
  | 'cornerRadius'
  | 'legendPosition'
  | 'tooltipEnabled'
  | 'donutTone'
  | 'donutLayout'
  | 'donutThick'
  | 'donutSpacing';
// Общее у четырёх: капсулы, толщина 16, зазор 4, без легенды и подсказки Recharts.
const cardLook = {
  cornerRadius: 32,
  legendPosition: 'hidden',
  tooltipEnabled: false,
  donutThick: 16,
  donutSpacing: 4,
} as const;
// Названия вариантов в settingOptions.donutLook, здесь описание и параметры.
export const donutLooks: Record<
  DonutLook,
  { note: string; settings: Pick<Settings, DonutKeys> }
> = {
  caps: {
    note: 'Процент у самой доли, итог в центре, название в тёмной плашке при наведении. Кольцо не двигается. В две колонки список справа по центру высоты',
    settings: { ...cardLook, donutTone: 'categorical', donutLayout: 'caps' },
  },
  focus: {
    note: 'Серое кольцо, цвет только у выбранной доли, её сумма крупно. В одну колонку кольцо слева, число справа',
    settings: { ...cardLook, donutTone: 'focus', donutLayout: 'focus' },
  },
  soft: {
    note: 'Сначала итог, ниже разбивка с суммами. Доли своими цветами, но приглушёнными, яркая только выбранная, её процент в кольце',
    settings: { ...cardLook, donutTone: 'soft', donutLayout: 'total' },
  },
  list: {
    note: 'Кольцо даёт форму целого, список даёт точные числа. В одну колонку процент первым, название сразу за ним',
    settings: { ...cardLook, donutTone: 'categorical', donutLayout: 'list' },
  },
};
function pieProps(s: Settings): PieChartProps {
  const structure = s.donutData === 'structure';
  const overrides = [s.color, s.secondary, s.extraColor1, s.extraColor2];
  const data = structure
    ? expenseParts.map(([name, value], i) => ({
        name,
        value: s.pieEmpty ? 0 : value,
        color: overrides[i] || donutPaint(s.theme, i),
      }))
    : segments.map((name, i) => ({
        name,
        value: s.pieEmpty ? 0 : total[i],
        color: overrides[i] || donutPaint(s.theme, i),
      }));
  return {
    ...base(
      s,
      structure ? 'Структура расходов' : 'Источники продаж',
      structure ? 'млн ₽' : '%'
    ),
    cornerRadius: s.cornerRadius,
    outerRadius: s.outerRadius,
    centerX: s.centerX,
    centerY: s.centerY,
    clockwise: s.clockwise,
    minAngle: s.minAngle,
    borderWidth: s.borderWidth,
    sweep: s.sweep,
    labels: s.valueLabels,
    labelLine: s.labelLine,
    data,
    hole: s.hole,
    gap: s.gap,
    startAngle: s.startAngle,
    maxSlices: s.donutMax,
    unit: structure ? 'млн ₽' : '%',
    tone: s.donutTone,
    layout: s.donutLayout,
    thickness: s.donutThick,
    spacing: s.donutSpacing,
    period: '2026',
    shareOf: structure ? 'всех расходов' : 'всех продаж',
  };
}

export const catalog = {
  line: example<LineChartProps>(
    'LineChart',
    'Линия',
    'Продажи по месяцам · млн ₽',
    'Line',
    async () => (await import('@chart-lab/charts/line')).LineChart,
    (s) => ({
      ...cart(s),
      data: lineRows(s).rows,
      currentIndex: lineRows(s).current,
      plainPeriods: true,
      series: [
        {
          key: 'actual',
          label: 'Факт',
          color: s.lineOverride
            ? s.lineColor || chartColors(s.theme, true).custom
            : !s.showPlan
            ? chartColors(s.theme, true).actual
            : undefined,
        },
        {
          key: 'plan',
          label: 'План',
          dash: s.dash || undefined,
          color: s.secondary || chartColors(s.theme, true, s.planTone).planStroke,
        },
      ].filter((row) => (row.key === 'actual' ? s.showActual : s.showPlan)),
      ...markerSettings(s),
      valueLabels: s.valueLabels,
      strokeWidth: s.width,
      curve: s.curve,
      dots: s.dots,
      lastDot: s.lastDot,
      connectNulls: s.lineMissing && s.connectNulls,
      animationKey: 'id',
    })
  ),
  area: example<AreaChartProps>(
    'AreaChart',
    'Область',
    'Продажи по месяцам · млн ₽',
    'Area',
    async () => (await import('@chart-lab/charts/area')).AreaChart,
    (s) => ({
      ...cart(s),
      ...markerSettings(s),
      data: lineRows(s).rows,
      currentIndex: lineRows(s).current,
      connectNulls: s.connectNulls,
      gradient: s.gradient,
      baseValue: s.areaBase === 'zero' ? 0 : s.areaBase,
      valueLabels: s.valueLabels,
      strokeWidth: s.width,
      curve: s.curve,
      opacity: s.opacity,
      stacked: s.stacked,
    })
  ),
  bar: example<BarChartProps>(
    'BarChart',
    'Столбцы',
    'Продажи по месяцам · млн ₽',
    'Bar',
    async () => (await import('@chart-lab/charts/bar')).BarChart,
    barProps
  ),
  pie: {
    ...example<PieChartProps>(
      'PieChart',
      'Секторы',
      'Доля статей · млн ₽',
      'Pie',
      async () => (await import('@chart-lab/charts/pie')).PieChart,
      pieProps
    ),
    render: (s: Settings) => <PieStage settings={s} />,
  },
  radar: example<RadarChartProps>(
    'RadarChart',
    'Радар',
    'Оценка по шести критериям · баллы',
    'Radar',
    async () => (await import('@chart-lab/charts/radar')).RadarChart,
    (s) => ({
      ...base(s, 'Профиль сервиса', 'балл.', true),
      ...markerSettings(s),
      outerRadius: s.outerRadius,
      startAngle: s.startAngle,
      spokes: s.spokes,
      scaleMax: s.scaleMax,
      valueLabels: s.valueLabels,
      data: radar,
      categoryKey: 'metric',
      series: series(s),
      opacity: s.opacity,
      strokeWidth: s.width,
      grid: s.grid,
      gridType: s.gridType,
    })
  ),
  scatter: example<ScatterChartProps>(
    'ScatterChart',
    'Точки',
    'X — охват, Y — оценка, Z — объём',
    'Scatter',
    async () => (await import('@chart-lab/charts/scatter')).ScatterChart,
    (s) => ({
      ...base(s, 'Сравнение каналов'),
      axes: axisSettings(s),
      connection: s.connection,
      minArea: s.minArea,
      opacity: s.opacity,
      valueLabels: s.valueLabels,
      data: points,
      color: s.color || chartColors(s.theme, true).actual,
      grid: s.grid,
      maxArea: s.maxArea,
      shape: s.shape,
    })
  ),
  treemap: example<TreemapChartProps>(
    'TreemapChart',
    'Дерево',
    'Доля каналов · %',
    'Treemap',
    async () => (await import('@chart-lab/charts/treemap')).TreemapChart,
    (s) => ({
      ...base(s, 'Структура продаж', '%'),
      radius: s.cornerRadius,
      labels: s.tileLabels,
      fontSize: s.fontSize,
      labelMinWidth: s.labelMinWidth,
      data: tree.map((tile) => ({
        ...tile,
        color: channelColor(s, tile.name).color,
      })),
      color: s.color || chartColors(s.theme, true).actual,
      ratio: s.ratio,
      strokeWidth: s.width,
    })
  ),
  composed: example<ComposedChartProps>(
    'ComposedChart',
    'Линия и столбцы',
    'Факт и план · млн ₽',
    'ComposedChart',
    async () => (await import('@chart-lab/charts/composed')).ComposedChart,
    (s) => ({
      ...cart(s),
      ...markerSettings(s),
      radius: s.radius,
      curve: s.curve,
      valueLabels: s.valueLabels,
      series: series(s).map((row) => ({
        ...row,
        kind: row.key === 'actual' ? 'bar' : 'line',
      })),
      barSize: s.barSize,
      strokeWidth: s.width,
    })
  ),
  radial: example<RadialChartProps>(
    'RadialChart',
    'Радиальные полосы',
    'Выполнение цели по каналам · %',
    'RadialBar',
    async () => (await import('@chart-lab/charts/radial')).RadialChart,
    (s) => ({
      ...base(s, 'Выполнение цели', '%'),
      cornerRadius: s.cornerRadius,
      startAngle: s.startAngle,
      innerRadius: s.innerRadius,
      outerRadius: s.outerRadius,
      valueLabels: s.valueLabels,
      data: segments.map((name, i) => ({
        name,
        value: [82, 68, 54, 39][i],
        color: channelColor(s, name).color,
      })),
      sweep: s.sweep,
      thickness: s.barSize,
      track: s.track,
    })
  ),
  funnel: example<FunnelChartProps>(
    'FunnelChart',
    'Воронка',
    'Переходы между этапами · количество',
    'Funnel',
    async () => (await import('@chart-lab/charts/funnel')).FunnelChart,
    (s) => ({
      ...base(s, 'Путь до сделки', 'шт.'),
      fontSize: s.fontSize,
      borderWidth: s.borderWidth,
      labelPosition: s.labelPosition,
      labelField: s.labelField,
      data: segments.map((key, i) => ({
        name: stages[i],
        value: [1200, 860, 540, 280][i],
        color: channelColor(s, key).color,
      })),
      reversed: s.reversed,
      labels: s.funnelLabels,
      lastShape: s.tip,
    })
  ),
};
// Простые графики в карточках рабочего стола 250 и 510 px, во всю ширину как раньше
const plainRender = {
  line: catalog.line.render,
  area: catalog.area.render,
  bar: (s: Settings) => <BarDemo settings={s} props={barProps(s)} />,
  composed: catalog.composed.render,
};
for (const kind of Object.keys(plainRender) as CardKind[])
  catalog[kind].render = (s: Settings) => (
    <CardStage kind={kind} settings={s} plain={plainRender[kind]} />
  );
export type Kind = keyof typeof catalog;
export const kinds = Object.keys(catalog) as Kind[];

export function initialSettings(kind: Kind): Settings {
  const result = { ...defaults };
  // Вид простых графиков (решения дизайнера 30.11): сетка тонкими сплошными линиями
  // в обе стороны, редкая и бледная, только в широкой карточке
  if (['line', 'area', 'bar', 'composed'].includes(kind)) {
    result.gridPattern = '';
    result.gridDirection = 'soft';
  }
  // Линия: точка только на последнем значении, как у спарклайна карточки
  if (kind === 'line') result.dots = false;
  if (kind !== 'line') {
    result.activeDotAppearance = 'none';
    result.dots = false;
    result.dash = '';
  }
  if (kind === 'pie') {
    result.sweep = 360;
    // Кольцо открывается четырьмя вариантами, которые дизайнер выбрал 29.11,
    // каждый в карточке в одну и в две колонки, как на странице эскизов.
    Object.assign(result, donutLooks.caps.settings);
    result.donutLook = 'caps';
    result.donutCompare = true;
    result.donutCard = 'both';
  }
  if (kind === 'radar') result.outerRadius = 78;
  if (kind === 'radial') {
    result.cornerRadius = 5;
    result.outerRadius = 92;
  }
  if (kind === 'scatter') {
    result.opacity = 0.8;
    result.legendPosition = 'hidden';
  }
  if (kind === 'funnel') result.fontSize = 12;
  // Столбцы шириной в долях категории: в карточке 250 px столбцы не слипаются
  // Подсказка над столбцом, атом Tooltip с хвостиком вниз (решение дизайнера 30.11)
  if (kind === 'bar') result.tooltipPosition = 'above';
  return result;
}
