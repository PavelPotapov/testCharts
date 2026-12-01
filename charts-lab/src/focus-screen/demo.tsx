import { Suspense } from 'react';
import { kpiLinearPace } from '@chart-lab/charts/kpi';
import type { ThemeName } from '@chart-lab/charts/theme';
import { FocusBeside, FocusCompactBeside, type FocusData, type FocusLook } from '../bars/focus';
import { initialLook as lineLook, variants as lineVariants } from '../line/variants';
import { initialLook as areaLook, variants as areaVariants } from '../area/focus';
import { initialLook as sharesLook, useActive, variants as sharesVariants } from '../shares/desk';
import { RingCard, compareSettings } from '../PieStage';
import { initialSettings, type DonutLook } from '../catalog';
import { FocusScreen, type FocusCell, type FocusKpi, type FocusWidget } from './FocusScreen';
import '../line/line.css';
import '../area/area.css';
import '../shares/shares.css';

// Демо экрана «В фокусе»: те же виджеты и в том же порядке, что на дашборде со всеми графиками
// (статичная страница /dashboard/ из PR #3). Данные выдуманные, на 25.11.2026: ноябрь текущий.
// Карточки линии, области, долей и кольца берутся со страниц лаборатории с их настройками по умолчанию
// и пока несут свои демо-данные внутри. Карточки с числами и «Фокус» получают данные отсюда

const RUB = 'млн ₽';
const months = ['янв', 'фев', 'мар', 'апр', 'май', 'июн', 'июл', 'авг', 'сен', 'окт', 'ноя', 'дек'];
const points = (values: number[]) => values.map((value, i) => ({ label: months[i], value }));
const pace = kpiLinearPace('2026-01-01', '2026-12-31', new Date('2026-11-25'));

/** Карточки с числами, цвет по смыслу */
export const demoKpi = {
  budgetYear: { accent: 'malachite', variant: 'compact', title: 'Бюджет на год', subtitle: 'План 2026', value: 744, unit: RUB },
  expenses: { accent: 'malachite', variant: 'compact', title: 'Расходы, ноябрь', value: 57, unit: RUB, compare: { base: 60, label: 'к октябрю' }, better: 'down' },
  people: {
    accent: 'orchid',
    variant: 'trend',
    title: 'Численность',
    subtitle: 'Ноябрь 2026',
    value: 12115,
    unit: 'чел.',
    compare: { base: 12430, label: 'к плану' },
    better: 'up',
    series: points([11980, 12010, 12040, 12065, 12080, 12095, 12070, 12090, 12105, 12110, 12115]),
    period: 'Месяц',
  },
  it: {
    accent: 'green',
    variant: 'trend',
    title: 'Расходы на ИТ',
    subtitle: 'Ноябрь 2026',
    value: 12,
    unit: RUB,
    compare: { base: 13, label: 'к октябрю' },
    better: 'down',
    series: points([14, 13, 15, 14, 15, 14, 13, 14, 14, 13, 12]),
    period: 'Месяц',
  },
  budget: { accent: 'blue', variant: 'trend', title: 'Исполнение бюджета', subtitle: 'Январь–ноябрь 2026', value: 675, unit: RUB, plan: 744, expected: pace, period: 'Год' },
  // Точки прогресса бывают только в полслота
  effect: { accent: 'electric-blue', variant: 'compact', title: 'Подтверждённый эффект', subtitle: 'Заявка, план 2026', value: 650, unit: RUB, plan: 700, expected: pace },
  // Без единицы: «452 из 520 вакансий» в 240 слипается с процентом, а вакансии уже названы в заголовке
  vacancies: { accent: 'electric-blue', variant: 'compact', title: 'Закрыто вакансий', subtitle: 'Январь–ноябрь 2026', value: 452, unit: '', plan: 520, expected: pace },
} satisfies Record<string, FocusKpi>;

/** Продажи по месяцам для «Фокуса»: у декабря факта ещё нет */
const sales = [38, 46, 42, 58, 54, 71, 68, 83, 76, 89, 84, null];
const salesPlan = [30, 32, 39, 36, 47, 50, 46, 60, 64, 61, 70, 74];
export const demoSales: FocusData = {
  title: 'Продажи',
  rows: months.map((month, i) => ({ month, actual: sales[i], plan: salesPlan[i] })),
  current: 'ноя',
  plan: 70,
  unit: RUB,
  year: 2026,
  better: 'up',
};

/** Столбцы «Фокус» как на странице столбцов по умолчанию, кнопка рядом с графиком, без таблицы */
const barsLook = (theme: ThemeName): FocusLook => ({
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

// Вид карточек линии и области как на их страницах по умолчанию
function Line({ id, theme, wide }: { id: string; theme: ThemeName; wide: boolean }) {
  const v = lineVariants.find((x) => x.id === id);
  return v ? <v.Card look={{ ...lineLook, theme }} wide={wide} /> : null;
}
function Area({ id, theme, slot }: { id: 'pace' | 'gap'; theme: ThemeName; slot: 's' | 'm' | 'l' }) {
  const v = areaVariants.find((x) => x.id === id);
  return v ? <v.Card look={{ ...areaLook, theme }} slot={slot} /> : null;
}
function Shares({ id, theme, wide, def }: { id: string; theme: ThemeName; wide: boolean; def?: 'first' | 'none' }) {
  const v = sharesVariants.find((x) => x.key === id);
  const sel = useActive(def ?? v?.def ?? 'first');
  return v ? <>{v.render({ ...sharesLook, theme }, wide, sel)}</> : null;
}
// Доли по правилу дизайнера 30.11: по умолчанию ни одна не выбрана, все своими цветами, в центре итог.
// Навели или нажали: выбранная яркая, остальные своими цветами, но приглушённо (тон soft), а не серым

/** Кольцо: вариант со страницы сравнения кольца, данные и настройки лаборатории по умолчанию. PieChart грузится лениво */
function Ring({ look, theme, wide }: { look: DonutLook; theme: ThemeName; wide: boolean }) {
  const settings = compareSettings({ ...initialSettings('pie'), theme }, look);
  return (
    <Suspense fallback={null}>
      <RingCard width={wide ? 510 : 250} settings={{ ...settings, donutTone: 'soft' }} />
    </Suspense>
  );
}

/** Виджеты экрана по порядку: сверху карточки с числами, дальше широкие графики, узкие, большая область */
export function focusDemoWidgets(theme: ThemeName): FocusWidget[] {
  const k = demoKpi;
  return [
    { key: 'kpi-pair', kpis: [k.budgetYear, k.expenses] },
    { key: 'kpi-people', kpi: k.people },
    { key: 'kpi-it', kpi: k.it },
    { key: 'kpi-budget', kpi: k.budget },
    { key: 'kpi-dots', kpis: [k.effect, k.vacancies], fit: true },
    // «Число справа» 510 на 250 и компактная 250 на 250 с числом под графиком
    { key: 'focus-m', size: 'm', card: <FocusBeside place="right" look={barsLook(theme)} data={demoSales} /> },
    { key: 'line-m', size: 'm', card: <Line id="multi-pair" theme={theme} wide /> },
    { key: 'area-m', size: 'm', card: <Area id="pace" theme={theme} slot="m" /> },
    { key: 'ring-m', size: 'm', card: <Ring look="caps" theme={theme} wide /> },
    { key: 'shares-m', size: 'm', card: <Shares id="list" theme={theme} wide /> },
    { key: 'focus-s', size: 's', card: <FocusCompactBeside place="under" look={barsLook(theme)} data={demoSales} /> },
    { key: 'line-s', size: 's', card: <Line id="future-dash" theme={theme} wide={false} /> },
    { key: 'area-s', size: 's', card: <Area id="gap" theme={theme} slot="s" /> },
    // Маленькое кольцо с итогом в центре: у вида «фокус» всегда выбрана первая доля
    { key: 'ring-s', size: 's', card: <Ring look="caps" theme={theme} wide={false} /> },
    // Капсулы «Цвета SDDS, яркая только выбранная», но без выбора по умолчанию: виден итог
    { key: 'shares-s', size: 's', card: <Shares id="soft" def="none" theme={theme} wide={false} /> },
    { key: 'area-l', size: 'l', card: <Area id="pace" theme={theme} slot="l" /> },
    { key: 'shares-m2', size: 'm', card: <Shares id="mosaic" theme={theme} wide /> },
    { key: 'ring-m2', size: 'm', card: <Ring look="list" theme={theme} wide /> },
    { key: 'line-s2', size: 's', card: <Line id="num-base" theme={theme} wide={false} /> },
  ];
}

/** Экран «В фокусе» с демо-данными. Тема приходит от страницы, как у остальных шаблонов */
export default function FocusScreenDemo({ theme, cell = 240 }: { theme: ThemeName; cell?: FocusCell }) {
  // Ключ по теме и ячейке: при смене карточки собираются заново, выбор возвращается к текущему месяцу
  return <FocusScreen key={theme + cell} theme={theme} cell={cell} widgets={focusDemoWidgets(theme)} />;
}
