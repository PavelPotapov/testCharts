import { EndLabelsCard, type EndLabelsData } from './EndLabelsCard';

export const externalEndLabelsData = {
  title: 'Обращения по неделям',
  shortTitle: 'Обращения',
  year: 2027,
  unit: 'шт.',
  periods: ['Нед. 1', 'Нед. 2', 'Нед. 3', 'Нед. 4', 'Нед. 5', 'Нед. 6'],
  series: [
    { id: 'help', label: 'Чат с оператором поддержки', values: [71, 74, 83, 91, 94, 101] },
    { id: 'phone', label: 'Телефонная линия поддержки', values: [84, 79, null, 86, 97, 99] },
    { id: 'office', label: 'Отделения для частных клиентов', values: [91, 95, 92, 96, 93, 98] },
    { id: 'business', label: 'Мобильный кабинет для бизнеса', values: [66, 78, 93, 88, 98, 100] },
  ],
  totalLabel: 'все каналы',
  shareLabel: 'всех обращений',
  comparisonLabel: 'к первой неделе',
} satisfies EndLabelsData;

export default function WeeklySupport() {
  return <EndLabelsCard data={externalEndLabelsData} size="m" theme="light" />;
}
