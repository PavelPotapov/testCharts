import { RangeScaleCard, type RangeScaleData } from './RangeScaleCard';

export const responseTime = {
  title: 'Время ответа',
  year: 2026,
  unit: 'мс',
  label: 'Среднее время ответа',
  months: [
    { month: 1, value: 41.8 },
    { month: 2, value: 41.7 },
    { month: 3, value: 42.05 },
    { month: 4, value: 41.95 },
    { month: 5, value: 42.3 },
    { month: 6, value: null },
    { month: 7, value: 42.1 },
    { month: 8, value: 41.85 },
    { month: 9, value: 41.75 },
    { month: 10, value: 42.2 },
    { month: 11, value: 42.45 },
  ],
} satisfies RangeScaleData;

export default function ResponseTimeWidget() {
  return <RangeScaleCard data={responseTime} currentMonth={11} size="m" theme="light" />;
}
