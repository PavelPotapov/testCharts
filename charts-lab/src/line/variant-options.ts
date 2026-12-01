import type { ThemeName } from '@chart-lab/charts/theme';

export const lineVariantOptions = {
  ends: {
    id: 'multi-ends',
    name: 'Подписи у концов линий',
    href: '#templates-line-ends',
    settings: 'Размеры и настройки подписей',
    intro: 'Наведите на линию или её подпись, чтобы выделить ряд. Щелчок закрепляет выбор.',
    datasets: { original: 'Продажи по каналам', alternate: 'Платежи по каналам' },
  },
  forecast: {
    id: 'future-dash',
    name: 'Прогноз пунктиром',
    href: '#templates-line-forecast',
    settings: 'Размеры и настройки прогноза',
    intro: 'Прогноз продолжает тренд последних шести месяцев. В декабре показаны прогноз и план.',
    datasets: { original: 'Продажи', alternate: 'Новые клиенты' },
  },
  change: {
    id: 'num-base',
    name: 'Изменение от начала года',
    href: '#templates-line-change',
    settings: 'Размеры и настройки изменения',
    intro: 'Цвет линии показывает, выше или ниже января находится значение.',
    datasets: { original: 'Продажи', alternate: 'Объём переводов' },
  },
  scale: {
    id: 'range-data',
    name: 'Шкала по данным',
    href: '#templates-line-scale',
    settings: 'Размеры и настройки шкалы',
    intro: 'Тонкие линии отмечают минимум и максимум ряда.',
    datasets: { original: 'Численность', alternate: 'Активные карты' },
  },
} as const;

export type LineVariantKind = keyof typeof lineVariantOptions;
export const lineVariantKinds = Object.keys(lineVariantOptions) as LineVariantKind[];
export const lineDatasetIds = ['original', 'alternate'] as const;
export const lineVariantSizes = ['s', 'm', 'l'] as const;
export type LineDatasetId = (typeof lineDatasetIds)[number];
export type LineCardSize = (typeof lineVariantSizes)[number];

export interface LineLook {
  theme: ThemeName;
  now: number;
  curve: 'smooth' | 'straight';
  stroke: number;
  fill: number;
  glow: number;
  ticks: 'quarters' | 'skip';
}

export const initialLineAppearance: Omit<LineLook, 'theme'> = {
  now: 10,
  curve: 'smooth',
  stroke: 2.5,
  fill: 0.1,
  glow: 0.5,
  ticks: 'quarters',
};

export const initialLook: LineLook = { theme: 'light', ...initialLineAppearance };
