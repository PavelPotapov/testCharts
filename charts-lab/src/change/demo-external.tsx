import { BaselineChangeCard, type BaselineChangeData } from './BaselineChangeCard';

export const operatingResult = {
  title: 'Операционный результат',
  shortTitle: 'Опер. результат',
  year: 2026,
  unit: 'млн ₽',
  label: 'Результат',
  months: [
    { month: 1, value: -20 },
    { month: 2, value: -26 },
    { month: 3, value: -14 },
    { month: 4, value: -18 },
    { month: 5, value: -28 },
    { month: 6, value: null },
    { month: 7, value: -24 },
    { month: 8, value: -8 },
    { month: 9, value: -12 },
    { month: 10, value: 4 },
    { month: 11, value: 10 },
  ],
} satisfies BaselineChangeData;

export default function OperatingResultWidget() {
  return <BaselineChangeCard data={operatingResult} currentMonth={11} size="m" theme="light" />;
}
