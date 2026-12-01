// Факт столбцами и план линией по месяцам, текущий месяц жирным, будущее штриховкой
import { ComposedChart } from '@chart-lab/charts/composed';
import { chartColors, chartThemes, type ThemeName } from '@chart-lab/charts/theme';

const months = ['янв', 'фев', 'мар', 'апр', 'май', 'июн', 'июл', 'авг', 'сен', 'окт', 'ноя', 'дек'];
const actual = [38, 46, 42, 58, 54, 71, 68, 83, 76, 89, 84, null];
const planned = [30, 32, 39, 36, 47, 50, 46, 60, 64, 61, 70, 74];
const sales = months.map((month, i) => ({ month, actual: actual[i], plan: planned[i] }));

export function SalesPlan({ theme }: { theme: ThemeName }) {
  const colors = chartColors(theme, true);
  const series = [
    { key: 'actual', label: 'Факт', color: colors.actual, kind: 'bar' as const },
    { key: 'plan', label: 'План', color: colors.plan, strokeColor: colors.planStroke, kind: 'line' as const },
  ];
  return (
    <ComposedChart
      title="Факт и план по месяцам"
      data={sales}
      categoryKey="month"
      series={series}
      currentIndex={10}
      barSize={15}
      legendPosition="bottom"
      tooltip={{ unit: 'млн ₽' }}
      height={186}
      chartTheme={chartThemes[theme]}
    />
  );
}
