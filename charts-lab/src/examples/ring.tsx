// Кольцо из капсул с итогом в центре и долями списком. Пять долей: четыре крупные и «Прочее»
import { PieChart, type Slice } from '@chart-lab/charts/pie';

const expenses: Slice[] = [
  { name: 'Оплата труда', value: 179, color: 'var(--data-blue, #199AF0)' },
  { name: 'ИТ', value: 90, color: 'var(--data-orchid, #C46BFF)' },
  { name: 'Аренда', value: 50, color: 'var(--data-fuchsia-minor, #F391E2)' },
  { name: 'Маркетинг', value: 48, color: 'var(--data-spring, #93E006)' },
  { name: 'Обучение', value: 12, color: 'var(--data-arctic, #00AC7B)' },
  { name: 'Связь', value: 9, color: 'var(--data-blue-mild, #52BAFF)' },
  { name: 'Командировки', value: 6, color: 'var(--data-malachite-minor, #00DDE0)' },
];

// Цвета берутся из CSS-переменных темы SDDS, отдельная тема графику не нужна
export function ExpensesRing() {
  return (
    <PieChart
      title="Расходы по статьям"
      data={expenses}
      layout="caps"
      tone="soft"
      unit="млн ₽"
      cornerRadius={32}
      period="2026"
      shareOf="всех расходов"
      height={186}
    />
  );
}
