import type { ThemeName } from '@chart-lab/charts/theme';

// Порядок цветов SDDS из макета кольца. Серый зарезервирован для «Прочего».
const donutOrder = {
  'data-blue': { light: '#199AF0', dark: '#0B7ECB' },
  'data-orchid': { light: '#C46BFF', dark: '#A139E5' },
  'data-fuchsia-minor': { light: '#F391E2', dark: '#8A2178' },
  'data-spring': { light: '#93E006', dark: '#567D0C' },
  'data-arctic': { light: '#00AC7B', dark: '#197D61' },
  'data-blue-mild': { light: '#52BAFF', dark: '#0C72B6' },
  'data-malachite-minor': { light: '#00DDE0', dark: '#0C585A' },
  'data-yellow-minor': { light: '#FFD37A', dark: '#493203' },
  'data-yellow': { light: '#F3A912', dark: '#A16B00' },
  'data-electric-blue': { light: '#528EFF', dark: '#2969E3' },
  'data-fuchsia': { light: '#F155D7', dark: '#C427AA' },
  'data-orange': { light: '#FF7024', dark: '#E85702' },
  'data-malachite': { light: '#04C6C9', dark: '#007D80' },
  'data-pink': { light: '#FF8FBC', dark: '#9B0D46' },
  'data-blue-minor': { light: '#CFECFF', dark: '#0D3B59' },
  'data-orchid-minor': { light: '#DEB7F7', dark: '#722BA1' },
  'data-arctic-minor': { light: '#14CC98', dark: '#0E5944' },
  'data-orange-minor': { light: '#FD9C68', dark: '#85380C' },
  'data-electric-blue-minor': { light: '#8BB2FC', dark: '#1549AB' },
  'data-red-minor': { light: '#FF8F9A', dark: '#9C1422' },
  'data-green-minor': { light: '#28D247', dark: '#0D8523' },
  'data-red': { light: '#FF3D51', dark: '#E31227' },
  'data-yellow-dark': { light: '#CC8800', dark: '#BB7F07' },
  'data-green': { light: '#24B23E', dark: '#108E26' },
} as const;
const donutTokens = Object.keys(donutOrder) as (keyof typeof donutOrder)[];
export const donutPaint = (theme: ThemeName, i: number) => {
  const token = donutTokens[i % donutTokens.length];
  return `var(--${token}, ${donutOrder[token][theme]})`;
};
