import type { ThemeName } from '@chart-lab/charts/theme';
import type { ChartLoadProps } from '#chart-card-state';
import { GapAreaCard, PaceAreaCard, type AreaSize } from './AreaPlanCard';
import { areaDemoData, type AreaScenario } from './demo-data';
import type { AreaAppearance } from './look';

export const areaVariants = [
  {
    id: 'pace',
    name: 'Отклонение от темпа',
    note: 'Разница накопленного с ровным темпом плана. Выше нуля зелёным, ниже красным: видно, где отставали и когда догнали. Наведите на месяц, щелчок закрепляет',
  },
  {
    id: 'gap',
    name: 'Разрыв с планом по месяцам',
    note: 'План и факт по месяцам. Промежуток выше плана закрашен зелёным, ниже плана — красным. Одна заливка, цвета не смешиваются',
  },
] as const;

export type AreaVariant = (typeof areaVariants)[number]['id'];

// Снимки демо можно делать сразу после отрисовки, добавив ?motion=0.
export function areaDemoMotionEnabled() {
  return new URLSearchParams(window.location.search).get('motion') !== '0';
}

export function AreaDemoCard({ variant, scenario, size, theme, cardRadius, appearance, ...load }: ChartLoadProps & {
  variant: AreaVariant;
  scenario: AreaScenario;
  size: AreaSize;
  theme: ThemeName;
  cardRadius: number;
  appearance: AreaAppearance;
}) {
  const { pace, gap } = areaDemoData[scenario];
  const props = { ...load, size, theme, cardRadius, appearance, motion: areaDemoMotionEnabled() };
  return variant === 'pace'
    ? <PaceAreaCard {...props} data={pace} wholeDeviation={scenario !== 'support'} />
    : <GapAreaCard {...props} data={gap} />;
}
