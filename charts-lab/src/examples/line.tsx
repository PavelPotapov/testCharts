// Сравнение двух рядов по дням: значение за выбранный день и изменение с первого дня.
// Наведение выбирает день, щелчок закрепляет. Размер: s 250 на 250, m 510 на 250, l 510 на 510
import type { ThemeName } from '@chart-lab/charts/theme';
import { TrendPairCard, type TrendPairData, type TrendPairPoint } from '../trend/TrendPairCard';

const retail = [54, 52.65, 51.84, 50.96, 51.37, 50.15, 48.81, 48.78, 49.31, 49.88, 50.89, 50.25, 50.52, 50.7, 49.63, 50.13, 51.25, 51.14, 50.43, 49.78, 48.79, 48.37, 49.56, 50.42, 51.08, 49.93, 50.82, 51.92, 52.98, 52.44, 52.23];
const business = [47, 45.95, 46.47, 45.78, 46.67, 47.73, 46.98, 46.66, 45.63, 44.63, 43.97, 44.62, 44.82, 44.38, 45.56, 45.65, 46.51, 47.29, 46.73, 47.37, 48.33, 48.86, 48.34, 48.42, 47.49, 48.04, 48.72, 48.99, 48.66, 49.1, 49.5];

const balances = {
  title: 'Остатки на счетах',
  shortTitle: 'Остатки',
  period: 'Октябрь',
  unit: 'млн ₽',
  series: [{ name: 'Розница' }, { name: 'Бизнес' }],
  // id периода стабильный и уникальный, первый период база сравнения, последний выбран сразу
  points: retail.map<TrendPairPoint>((value, i) => ({
    id: `2026-10-${String(i + 1).padStart(2, '0')}`,
    label: `${i + 1}\u00a0окт`,
    values: [value, business[i]],
  })),
} satisfies TrendPairData;

export function Balances({ theme }: { theme: ThemeName }) {
  return <TrendPairCard data={balances} size="m" theme={theme} />;
}
