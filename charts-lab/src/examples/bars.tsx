// Столбцы «Фокус»: выбранный месяц ярким, остальные приглушённо, план линией,
// у будущего месяца пустой столбец штриховкой до плана
import { useState } from 'react';
import { BarChart, type BarTarget } from '@chart-lab/charts/bar';
import { chartColors, chartThemes, type ThemeName } from '@chart-lab/charts/theme';

const months = ['янв', 'фев', 'мар', 'апр', 'май', 'июн', 'июл', 'авг', 'сен', 'окт', 'ноя', 'дек'];
const actual = [38, 46, 42, 58, 54, 71, 68, 83, 76, 89, 84, null];
const current = 10;
const plan: BarTarget = { value: 70, label: 'План', place: 'above', fallback: 'line' };
const sales = months.map((month, i) => ({
  month,
  actual: actual[i],
  future: i > current ? plan.value : null,
}));

export function SalesFocus({ theme }: { theme: ThemeName }) {
  const [selected, setSelected] = useState(current);
  const color = chartColors(theme, true).actual;
  const series = [
    { key: 'actual', label: 'Факт', color },
    { key: 'future', label: 'План', color },
  ];
  return (
    <BarChart
      title="Продажи"
      data={sales}
      categoryKey="month"
      series={series}
      focus="last"
      target={plan}
      selectedIndex={selected}
      onSelect={(_row, i) => setSelected(i)}
      currentIndex={current}
      mode="overlap"
      frontWidth={1}
      fills={{ future: 'hatch' }}
      labelChip
      corners="all"
      bandFill={64}
      radius={8}
      selectedGlow={0.35}
      grid={false}
      axes={{ yVisible: false }}
      tooltip={{ unit: 'млн ₽' }}
      height={186}
      chartTheme={chartThemes[theme]}
    />
  );
}
