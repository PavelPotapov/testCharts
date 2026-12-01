// Полосы долей: пять частей своими цветами, наведение или щелчок выделяет долю, остальные бледнеют.
// Размер: s 250 на 250 одной полосой, m 510 на 250 со списком
import type { ThemeName } from '@chart-lab/charts/theme';
import { CompositionSharesCard } from '../composition/CompositionSharesCard';
import type { CompositionData } from '../composition/data';

const expenses = {
  title: 'Расходы по статьям',
  shortTitle: 'Расходы',
  period: '2026',
  unit: 'млн ₽',
  previousTotal: 364,
  comparisonLabel: 'к 2025',
  items: [
    { id: 'payroll', name: 'Оплата труда', value: 179 },
    { id: 'it', name: 'ИТ', value: 90 },
    { id: 'rent', name: 'Аренда', value: 50 },
    { id: 'marketing', name: 'Маркетинг', value: 48 },
    { id: 'training', name: 'Обучение', value: 12 },
    { id: 'telecom', name: 'Связь', value: 9 },
    { id: 'travel', name: 'Командировки', value: 6 },
  ],
} satisfies CompositionData;

export function ExpensesShares({ theme }: { theme: ThemeName }) {
  return <CompositionSharesCard data={expenses} size="m" theme={theme} />;
}
