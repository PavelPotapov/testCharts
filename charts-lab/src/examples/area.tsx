// Отклонение накопленного эффекта от ровного темпа плана: выше нуля зелёным, ниже красным
import { useState } from 'react';
import { AreaChart } from '@chart-lab/charts/area';
import { chartThemes, type ThemeName } from '@chart-lab/charts/theme';

const months = ['янв', 'фев', 'мар', 'апр', 'май', 'июн', 'июл', 'авг', 'сен', 'окт', 'ноя', 'дек'];
// Накоплено минус годовой план 700 ровным темпом, у декабря факта ещё нет
const gap = [5.7, 7.3, 4, -7.3, -15.7, -22, -32.3, -29.7, -19, -5.3, 10.3, null];
const effect = months.map((month, i) => ({ month, gap: gap[i] }));
const green = 'var(--data-green, #24B23E)';
const series = [{ key: 'gap', label: 'Отклонение от плана', color: green }];
const deviation = { positive: green, negative: 'var(--data-red, #FF3D51)' };
const current = 10;

export function EffectPace({ theme }: { theme: ThemeName }) {
  const [hover, setHover] = useState<number>();
  const [pinned, setPinned] = useState(current);
  return (
    <AreaChart
      title="Эффект к плану"
      data={effect}
      categoryKey="month"
      series={series}
      deviation={deviation}
      currentIndex={current}
      selectedIndex={hover ?? pinned}
      onHover={setHover}
      onSelect={setPinned}
      strokeWidth={2}
      opacity={0.5}
      height={190}
      chartTheme={chartThemes[theme]}
    />
  );
}
