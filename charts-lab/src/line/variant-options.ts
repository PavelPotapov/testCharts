import type { ThemeName } from '@chart-lab/charts/theme';
import { defaultLineCardAppearance, type LineCardAppearance } from './appearance';

export const lineVariantOptions = {
  ends: {
    id: 'multi-ends',
    name: 'Подписи у концов линий',
    href: '#templates-line-ends',
    settings: 'Размеры и настройки подписей',
    intro: 'Наведите на линию или её подпись, чтобы выделить ряд. Щелчок закрепляет выбор.',
    datasets: {
      original: 'Продажи по каналам',
      alternate: 'Платежи по каналам',
      external: 'Обращения по неделям',
    },
  },
  forecast: {
    id: 'future-dash',
    name: 'Прогноз пунктиром',
    href: '#templates-line-forecast',
    settings: 'Размеры и настройки прогноза',
    intro: 'Пунктир показывает прогноз после текущего месяца. Карточка может взять прогноз из данных или рассчитать его по факту.',
    datasets: { original: 'Продажи', alternate: 'Новые клиенты', provided: 'Внешний прогноз' },
  },
  change: {
    id: 'num-base',
    name: 'Изменение от начала года',
    href: '#templates-line-change',
    settings: 'Размеры и настройки изменения',
    intro: 'Цвет линии показывает, выше или ниже января находится значение.',
    datasets: { original: 'Продажи', alternate: 'Объём переводов', operating: 'Операционный результат' },
  },
  scale: {
    id: 'range-data',
    name: 'Шкала по данным',
    href: '#templates-line-scale',
    settings: 'Размеры и настройки шкалы',
    intro: 'Тонкие линии отмечают минимум и максимум с января по отчётный месяц.',
    datasets: { original: 'Численность', alternate: 'Активные карты', responseTime: 'Время ответа' },
  },
} as const;

export type LineVariantKind = keyof typeof lineVariantOptions;
export const lineVariantKinds = Object.keys(lineVariantOptions) as LineVariantKind[];
export const lineVariantSizes = ['s', 'm', 'l'] as const;
type LineDatasetId<K extends LineVariantKind> = K extends LineVariantKind
  ? keyof (typeof lineVariantOptions)[K]['datasets']
  : never;
export type EndLabelsDatasetId = LineDatasetId<'ends'>;
export type ForecastDatasetId = LineDatasetId<'forecast'>;
export type BaselineChangeDatasetId = LineDatasetId<'change'>;
export type RangeScaleDatasetId = LineDatasetId<'scale'>;
export type LineSampleDatasetId = LineDatasetId<LineVariantKind>;
export type LineCardSize = (typeof lineVariantSizes)[number];

export function getLineDatasetOptions<K extends LineVariantKind>(kind: K): (readonly [LineDatasetId<K>, string])[] {
  return Object.entries(lineVariantOptions[kind].datasets) as [LineDatasetId<K>, string][];
}

export function hasLineDataset<K extends LineVariantKind>(kind: K, id: LineSampleDatasetId): id is LineDatasetId<K> {
  return Object.hasOwn(lineVariantOptions[kind].datasets, id);
}

export interface LineLook extends LineCardAppearance {
  theme: ThemeName;
  now: number;
}

export const initialLineAppearance: Omit<LineLook, 'theme'> = {
  now: 10,
  ...defaultLineCardAppearance,
};

export const initialLook: LineLook = { theme: 'light', ...initialLineAppearance };
