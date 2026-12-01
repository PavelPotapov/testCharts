// Два ряда по дням: после выбранного дня линии серые, наведение выбирает день
import { useState } from 'react';
import { LineChart } from '@chart-lab/charts/line';
import { chartThemes, type ThemeName } from '@chart-lab/charts/theme';

const retail = [54, 52.7, 51.8, 51, 51.4, 50.1, 48.8, 48.8, 49.3, 49.9, 50.9, 50.3, 50.5, 50.7, 49.6, 50.1, 51.2, 51.1, 50.4, 49.8, 48.8, 48.4, 49.6, 50.4, 51.1, 49.9, 50.8, 51.9, 53, 52.4, 52.2];
const business = [47, 46, 46.5, 45.8, 46.7, 47.7, 47, 46.7, 45.6, 44.6, 44, 44.6, 44.8, 44.4, 45.6, 45.7, 46.5, 47.3, 46.7, 47.4, 48.3, 48.9, 48.3, 48.4, 47.5, 48, 48.7, 49, 48.7, 49.1, 49.5];
const balances = retail.map((value, i) => ({ day: `${i + 1} окт`, retail: value, business: business[i] }));
const series = [
  { key: 'retail', label: 'Розница', color: 'var(--data-blue, #199AF0)' },
  { key: 'business', label: 'Бизнес', color: 'var(--data-orchid, #C46BFF)' },
];
const last = balances.length - 1;

export function Balances({ theme }: { theme: ThemeName }) {
  const [hover, setHover] = useState<number>();
  const [pinned, setPinned] = useState(last);
  return (
    <LineChart
      title="Остатки на счетах"
      data={balances}
      categoryKey="day"
      series={series}
      tail
      selectedIndex={hover ?? pinned}
      onHover={setHover}
      onSelect={(_row, i) => setPinned(i)}
      labelChip
      tickEvery={7}
      curve="linear"
      strokeWidth={2}
      glow={0.5}
      lineGlow={false}
      lastDot={false}
      grid={false}
      axes={{ yVisible: false }}
      tooltip={{ enabled: false }}
      height={190}
      chartTheme={chartThemes[theme]}
    />
  );
}
