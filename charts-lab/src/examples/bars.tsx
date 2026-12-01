// Факт по месяцам и общий план: текущий месяц ярким, план линией, у будущего месяца пустой столбец.
// Щелчок по столбцу выбирает месяц. Размер: s 250 на 250, m 510 на 250, l 510 на 510 с таблицей
import type { ThemeName } from '@chart-lab/charts/theme';
import { PeriodPlanCard, type PeriodPlanData } from '../period-plan/PeriodPlanCard';

const months = ['янв', 'фев', 'мар', 'апр', 'май', 'июн', 'июл', 'авг', 'сен', 'окт', 'ноя', 'дек'];
// У декабря факта ещё нет
const actual = [38, 46, 42, 58, 54, 71, 68, 83, 76, 89, 84, null];

const sales = {
  title: 'Продажи',
  rows: months.map((month, i) => ({ month, actual: actual[i] })),
  current: 'ноя',
  plan: 70,
  unit: 'млн ₽',
  year: 2026,
  better: 'up',
} satisfies PeriodPlanData;

export function SalesPlan({ theme }: { theme: ThemeName }) {
  return <PeriodPlanCard data={sales} size="m" theme={theme} />;
}
