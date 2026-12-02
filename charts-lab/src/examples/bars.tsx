// Факт по месяцам и общий план: текущий месяц ярким, план линией, у будущего месяца пустой столбец.
// Щелчок по столбцу выбирает месяц. Размер: s 250 на 250, m 510 на 250, l 510 на 510 с таблицей
import type { ThemeName } from '@chart-lab/charts/theme';
import { PeriodPlanCard } from '@chart-lab/charts/period-plan';
import { demoSales as sales } from '../period-plan/demo-data';

export function SalesPlan({ theme }: { theme: ThemeName }) {
  return <PeriodPlanCard data={sales} size="m" theme={theme} />;
}
