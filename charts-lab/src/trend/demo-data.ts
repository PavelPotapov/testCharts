import type { TrendPairData, TrendPairPoint } from './TrendPairCard';

const NB = ' ';

function walk(seed: number, start: number, volatility: number, drift: number) {
  let state = seed;
  let value = start;
  return Array.from({ length: 31 }, (_, index) => {
    if (index > 0) {
      state = (state * 16807) % 2147483647;
      value += (state / 2147483647 - 0.5) * volatility + drift;
    }
    return value;
  });
}

const retail = walk(32, 54, 2.6, -0.05);
const business = walk(28, 47, 2.3, 0.1);

export const trendSamples = {
  balances: {
    title: 'Остатки на счетах',
    shortTitle: 'Остатки',
    period: 'Октябрь',
    unit: 'млн ₽',
    series: [{ name: 'Розница' }, { name: 'Бизнес' }],
    points: retail.map<TrendPairPoint>((value, index) => ({
      id: `2026-10-${String(index + 1).padStart(2, '0')}`,
      label: `${index + 1}${NB}окт`,
      values: [value, business[index]],
    })),
  },
  support: {
    title: 'Входящие и обработанные обращения',
    shortTitle: 'Обращения поддержки',
    period: 'Ноябрь',
    unit: 'шт.',
    series: [{ name: 'Входящие' }, { name: 'Обработанные' }],
    points: [
      { id: '2026-11-16', label: `16${NB}ноя`, values: [27, 0] },
      { id: '2026-11-17', label: `17${NB}ноя`, values: [33, 29] },
      { id: '2026-11-18', label: `18${NB}ноя`, values: [38, 30] },
      { id: '2026-11-19', label: `19${NB}ноя`, values: [31, null] },
      { id: '2026-11-20', label: `20${NB}ноя`, values: [34, 35] },
      { id: '2026-11-21', label: `21${NB}ноя`, values: [21, 23] },
      { id: '2026-11-22', label: `22${NB}ноя`, values: [18, 20] },
    ],
  },
} satisfies Record<string, TrendPairData>;

export type TrendScenario = keyof typeof trendSamples;

export function trendDemoMotionEnabled() {
  return new URLSearchParams(window.location.search).get('motion') !== '0';
}
