import { lazy } from 'react';
import type { BarChartProps } from '@chart-lab/charts/bar';
import type { Settings } from './catalog';

// Демо-данные столбцов: месяцы план-факт, рейтинг подразделений, структура расходов.
export type BarData = 'monthly' | 'rating' | 'structure';

// Столбцы и таблица под ними: щелчок по столбцу меняет строку таблицы.
// Таблица только для показа связки в лаборатории, в продукте это таблица ДС.
const BarWithTable = lazy(() => import('./BarWithTable'));

export function BarDemo(props: { settings: Settings; props: BarChartProps }) {
  return <BarWithTable {...props} />;
}
