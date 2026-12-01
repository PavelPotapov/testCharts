// Кольцо с итогом в центре и подписями долей. Пять долей: четыре крупные и «Прочее».
// Размер: s 250 на 250, m 510 на 250
import type { ThemeName } from '@chart-lab/charts/theme';
import { CompositionRingCard } from '../composition/CompositionRingCard';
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

export function ExpensesRing({ theme }: { theme: ThemeName }) {
  return <CompositionRingCard data={expenses} size="m" theme={theme} />;
}
