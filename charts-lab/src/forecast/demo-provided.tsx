import { ForecastCard, type ForecastData } from './ForecastCard';

export const providedForecastData = {
  title: 'Обращения поддержки',
  year: 2027,
  unit: 'шт.',
  currentMonth: 8,
  forecastMode: 'provided',
  periods: [
    { month: 5, actual: 68, plan: 70 },
    { month: 6, actual: 74, plan: 72 },
    { month: 7, actual: 81, plan: 84 },
    { month: 8, actual: 92, plan: 90 },
    { month: 9, forecast: 97, plan: 95 },
    { month: 10, plan: 100 },
    { month: 11, forecast: 108, plan: 0 },
    { month: 12, forecast: 113, plan: 115 },
  ],
} satisfies ForecastData;

export default function SupportForecast() {
  return <ForecastCard data={providedForecastData} size="m" theme="light" />;
}
