// Доли одной полосой: пять частей своими цветами, при наведении остальные бледнеют
import { useState } from 'react';
import { SharesBar, prepareShares } from '@chart-lab/charts/shares';
import { chartThemes, type ThemeName } from '@chart-lab/charts/theme';

const expenses = [
  { name: 'Оплата труда', value: 179 },
  { name: 'ИТ', value: 90 },
  { name: 'Аренда', value: 50 },
  { name: 'Маркетинг', value: 48 },
  { name: 'Обучение', value: 12 },
  { name: 'Связь', value: 9 },
  { name: 'Командировки', value: 6 },
];
// Четыре крупные статьи и «Прочее», проценты в сумме ровно 100
const parts = prepareShares(expenses, { maxParts: 5 });

export function ExpensesShares({ theme }: { theme: ThemeName }) {
  const [active, setActive] = useState<string | null>(null);
  return (
    <SharesBar
      title="Расходы по статьям"
      parts={parts}
      height={10}
      gap={3}
      radius={5}
      hit={6}
      activeKey={active}
      onActiveChange={setActive}
      chartTheme={chartThemes[theme]}
    />
  );
}
