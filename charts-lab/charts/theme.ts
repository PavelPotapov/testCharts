import type { RechartsTheme } from 'recharts';

export type ThemeName = 'light' | 'dark';

// @sddsjs/sdds_finai 0.2.1, css/sdds_finai_default__{light,dark}.css

export const dataTokens = {
  light: {
    'data-blue': '#199AF0',
    'data-yellow': '#F3A912',
    'inverse-data-yellow': '#A16B00',
    'data-yellow-dark': '#CC8800',
    'data-orchid': '#C46BFF',
    'inverse-data-orchid': '#A139E5',
    'data-arctic': '#00AC7B',
    'inverse-data-arctic': '#197D61',
    'data-gray': '#8A959D',
  },
  dark: {
    'data-blue': '#0B7ECB',
    'data-yellow': '#A16B00',
    'inverse-data-yellow': '#F3A912',
    'data-yellow-dark': '#BB7F07',
    'data-orchid': '#A139E5',
    'inverse-data-orchid': '#C46BFF',
    'data-arctic': '#197D61',
    'inverse-data-arctic': '#00AC7B',
    'data-gray': '#707C84',
  },
};

// Ключи и значения из TABLE_STATE_COLORS, темы light и dark.

export const tableTokens = {
  light: {
    bgCell: '#FFFFFF',
    bgRowHovered: '#F5F7F9',
    bgHeader: '#ECF6FC',
    bgEditableCell: '#FFF6E5',
    textDark: '#13181BF5',
    borderColor: '#D5DFE6',
    accentColor: '#0B7ECB',
  },
  dark: {
    bgCell: '#060A0C',
    bgRowHovered: '#0C1013',
    bgHeader: '#071A26',
    bgEditableCell: '#211807',
    textDark: '#F2F5F8F5',
    borderColor: '#23292D',
    accentColor: '#199AF0',
  },
};

export function dataPaint(
  theme: ThemeName,
  key: keyof typeof dataTokens.light
) {
  return `var(--${key}, ${dataTokens[theme][key]})`;
}

// Цвет плана, жёлтые токены SDDS. План заливкой (столбец, область) и план линией.
// deep: прежний вид. Заливка data-yellow, линия в светлой теме inverse-data-yellow,
//   в тёмной data-yellow. В светлой теме линия тёмно-жёлтая #A16B00, в тёмной и столбец,
//   и линия #A16B00
// gold: в светлой теме линия золотая data-yellow-dark (#CC8800), на белом она читается
//   лучше яркой; в тёмной и заливка, и линия ярко-жёлтые #F3A912
// bright: яркий жёлтый #F3A912 и заливкой, и линией в обеих темах
export type PlanTone = 'deep' | 'gold' | 'bright';
// По умолчанию gold: без тёмно-жёлтого, который на графиках выглядит коричневым
export const planToneDefault: PlanTone = 'gold';
type DataToken = keyof typeof dataTokens.light;
const planTokens: Record<PlanTone, Record<ThemeName, { fill: DataToken; line: DataToken }>> = {
  deep: {
    light: { fill: 'data-yellow', line: 'inverse-data-yellow' },
    dark: { fill: 'data-yellow', line: 'data-yellow' },
  },
  gold: {
    light: { fill: 'data-yellow', line: 'data-yellow-dark' },
    dark: { fill: 'inverse-data-yellow', line: 'inverse-data-yellow' },
  },
  bright: {
    light: { fill: 'data-yellow', line: 'data-yellow' },
    dark: { fill: 'inverse-data-yellow', line: 'inverse-data-yellow' },
  },
};

export function chartColors(
  theme: ThemeName,
  cssVariables = false,
  planTone: PlanTone = planToneDefault
) {
  const color = (key: DataToken) =>
    cssVariables ? dataPaint(theme, key) : dataTokens[theme][key];
  const plan = planTokens[planTone][theme];
  const planLineToken = plan.line;
  return {
    actual: color('data-blue'),
    plan: color(plan.fill),
    planStroke: color(planLineToken),
    planLineToken,
    custom: color(theme === 'light' ? 'inverse-data-orchid' : 'data-orchid'),
  };
}

function createTheme(name: ThemeName): RechartsTheme {
  const ui = tableTokens[name];
  const colors = chartColors(name, true);
  return {
    graphicalItems: [
      { stroke: colors.actual, fill: colors.actual },
      { stroke: colors.planStroke, fill: colors.plan },
    ],
    // Фон графика прозрачный, цвет и скругление даёт карточка. Сплошной фон
    // давал тёмный прямоугольник на полупрозрачной карточке в тёмной теме.
    chart: {
      backgroundColor: 'transparent',
    },
    typography: { color: `var(--text-primary, ${ui.textDark})` },
    axis: { stroke: `var(--text-primary, ${ui.textDark})` },
    grid: { stroke: dataPaint(name, 'data-gray') },
    cursor: {
      stroke: `var(--outline-accent, ${ui.accentColor})`,
      fill: `var(--surface-accent-minor, ${ui.bgHeader})`,
    },
    reference: { stroke: dataPaint(name, 'data-gray') },
    legend: { labelStyle: { color: `var(--text-primary, ${ui.textDark})` } },
    // Подсказка атомом Tooltip дизайн-системы, размер M: инверсная поверхность и текст
    // (тёмная в светлой теме, светлая в тёмной), скругление 10, Body S, тень атома
    tooltip: {
      contentStyle: {
        background: `var(--inverse-surface-solid-card-brightness, ${name === 'light' ? '#111C22' : '#FFFFFF'})`,
        borderRadius: 10,
        color: `var(--inverse-text-primary, ${tableTokens[name === 'light' ? 'dark' : 'light'].textDark})`,
        fontSize: 14,
        lineHeight: '18px',
        boxShadow: '0 4px 12px rgb(0 0 0 / 16%), 0 1px 4px rgb(0 0 0 / 8%)',
      },
    },
  };
}

export const chartThemes = {
  light: createTheme('light'),
  dark: createTheme('dark'),
};
