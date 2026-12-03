import { Suspense } from 'react';
import { kpiLinearPace } from '@chart-lab/charts/kpi';
import type { ThemeName } from '@chart-lab/charts/theme';
import { initialLook as lineLook } from '../line/variant-options';
import { BaselineChangeExample } from '../change/BaselineChangeExample';
import { ForecastExample } from '../forecast/ForecastExample';
import { GapAreaCard, PaceAreaCard } from '../area/AreaPlanCard';
import { areaDemoData } from '../area/demo-data';
import { areaDemoMotionEnabled } from '../area/focus';
import { months } from '../data/monthly';
import { SalesPlan } from '../examples/bars';
import { MosaicPreview } from '../composition/CompositionPreview';
import { CompositionRingCard } from '../composition/CompositionRingCard';
import { CompositionSharesCard } from '../composition/CompositionSharesCard';
import { compositionSamples } from '../composition/demo-data';
import { TrendPairCard } from '../trend/TrendPairCard';
import { trendDemoMotionEnabled, trendSamples } from '../trend/demo-data';
import { FocusScreen, type FocusCell, type FocusKpi, type FocusWidget } from './FocusScreen';
import '../line/line.css';
import '../area/area.css';
import '../shares/shares.css';

// Демо экрана «В фокусе»: те же виджеты и в том же порядке, что на дашборде со всеми графиками
// (статичная страница /dashboard/ из PR #3). Данные выдуманные, на 25.11.2026: ноябрь текущий.
// Столбцы, области, сравнение рядов, кольца и полосы используют те же карточки и данные, что и в галерее шаблонов.

const RUB = 'млн ₽';
const points = (values: number[]) => values.map((value, i) => ({ label: months[i], value }));
const pace = kpiLinearPace('2026-01-01', '2026-12-31', new Date('2026-11-25'));
const openWidget = () => window.alert('Нажата стрелка шаблона');

// Порядок чтения сетки при тех же размерах виджетов, что в Storybook.
const orderByColumns = {
  2: ['kpi-pair', 'kpi-people', 'kpi-it', 'kpi-budget', 'kpi-dots', 'focus-s', 'focus-m', 'line-m', 'area-m', 'ring-m', 'shares-m', 'line-s', 'area-s', 'ring-s', 'shares-s', 'area-l', 'shares-m2', 'ring-m2', 'line-s2'],
  3: ['kpi-pair', 'kpi-people', 'kpi-it', 'kpi-budget', 'kpi-dots', 'focus-s', 'focus-m', 'line-s', 'line-m', 'area-s', 'area-m', 'ring-s', 'ring-m', 'shares-s', 'shares-m', 'line-s2', 'area-l', 'shares-m2', 'ring-m2'],
  4: ['kpi-pair', 'kpi-people', 'kpi-it', 'kpi-budget', 'kpi-dots', 'focus-m', 'focus-s', 'line-m', 'area-m', 'ring-m', 'shares-m', 'line-s', 'area-s', 'ring-s', 'shares-s', 'area-l', 'shares-m2', 'ring-m2', 'line-s2'],
} as const;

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

/** Виджеты экрана по порядку: сверху карточки с числами, дальше широкие графики, узкие, большая область */
export function focusDemoWidgets(theme: ThemeName): FocusWidget[] {
  const k = <Kpi extends FocusKpi>(data: Kpi) => ({ ...data, onOpen: openWidget });
  const expenses = compositionSamples.expenses;
  const { pace: paceArea, gap: gapArea } = areaDemoData.ok;
  const areaMotion = areaDemoMotionEnabled();
  return [
    { key: 'kpi-pair', kpis: [k(demoKpi.budgetYear), k(demoKpi.expenses)] },
    { key: 'kpi-people', kpi: k(demoKpi.people) },
    { key: 'kpi-it', kpi: k(demoKpi.it) },
    { key: 'kpi-budget', kpi: k(demoKpi.budget) },
    { key: 'kpi-dots', kpis: [k(demoKpi.effect), k(demoKpi.vacancies)] },
    // «Число справа» 510 на 250 и компактная 250 на 250 с числом под графиком
    { key: 'focus-m', size: 'm', card: <SalesPlan size="m" /> },
    { key: 'line-m', size: 'm', card: <TrendPairCard data={trendSamples.balances} size="m" theme={theme} motion={trendDemoMotionEnabled()} /> },
    { key: 'area-m', size: 'm', card: <PaceAreaCard data={paceArea} theme={theme} size="m" motion={areaMotion} wholeDeviation /> },
    { key: 'ring-m', size: 'm', card: <CompositionRingCard data={expenses} size="m" theme={theme} /> },
    { key: 'shares-m', size: 'm', card: <CompositionSharesCard data={expenses} size="m" theme={theme} /> },
    { key: 'focus-s', size: 's', card: <SalesPlan size="s" /> },
    { key: 'line-s', size: 's', card: <ForecastExample look={{ ...lineLook, theme }} size="s" /> },
    { key: 'area-s', size: 's', card: <GapAreaCard data={gapArea} theme={theme} size="s" motion={areaMotion} /> },
    { key: 'ring-s', size: 's', card: <CompositionRingCard data={expenses} size="s" theme={theme} /> },
    { key: 'shares-s', size: 's', card: <CompositionSharesCard data={expenses} size="s" theme={theme} /> },
    { key: 'area-l', size: 'l', card: <PaceAreaCard data={paceArea} theme={theme} size="l" motion={areaMotion} wholeDeviation /> },
    { key: 'shares-m2', size: 'm', card: (
      <Suspense fallback={<p role="status">Загрузка графика…</p>}>
        <MosaicPreview scenario="expenses" data={expenses} theme={theme} />
      </Suspense>
    ) },
    { key: 'ring-m2', size: 'm', card: <CompositionRingCard data={expenses} size="m" theme={theme} layout="list" /> },
    { key: 'line-s2', size: 's', card: <BaselineChangeExample look={{ ...lineLook, theme }} size="s" /> },
  ];
}

/** Экран «В фокусе» с демо-данными. Тема приходит от страницы, как у остальных шаблонов */
export default function FocusScreenDemo({ theme, cell = 240 }: { theme: ThemeName; cell?: FocusCell }) {
  // Ключ по теме и ячейке: при смене карточки собираются заново, выбор возвращается к текущему месяцу
  return (
    <FocusScreen
      key={theme + cell}
      theme={theme}
      cell={cell}
      widgets={focusDemoWidgets(theme)}
      orderByColumns={orderByColumns}
      onAdd={() => window.alert('Нажата кнопка «Добавить виджет»')}
      onTune={() => window.alert('Нажата кнопка «Настроить»')}
    />
  );
}
