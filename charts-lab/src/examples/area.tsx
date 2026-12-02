// Отклонение накопленного эффекта от ровного темпа годового плана: выше нуля зелёным, ниже красным.
// Наведение выбирает месяц, щелчок закрепляет. Размер: s 250 на 250, m 510 на 250, l 510 на 510
import type { ThemeName } from '@chart-lab/charts/theme';
import { PaceAreaCard, type PaceAreaData } from '../area/AreaPlanCard';

// Факт по месяцам, у декабря его ещё нет
const actual = [64, 60, 55, 47, 50, 52, 48, 61, 69, 72, 74, null];

const effect = {
  title: 'Эффект к плану',
  year: 2026,
  currentMonth: 11,
  unit: 'млн ₽',
  annualPlan: 700,
  periods: actual.map((value, i) => ({ month: i + 1, actual: value })),
} satisfies PaceAreaData;

export function EffectPace({ theme }: { theme: ThemeName }) {
  // wholeDeviation: отклонение целым числом
  return <PaceAreaCard data={effect} size="m" theme={theme} wholeDeviation />;
}
