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
    intro: 'Тонкие линии отмечают минимум и максимум ряда.',
    datasets: { original: 'Численность', alternate: 'Активные карты' },
  },
} as const;

export type LineVariantKind = keyof typeof lineVariantOptions;
export const lineVariantKinds = Object.keys(lineVariantOptions) as LineVariantKind[];
const lineDatasetIds = ['original', 'alternate'] as const;
export const lineVariantSizes = ['s', 'm', 'l'] as const;
export type LineDatasetId = (typeof lineDatasetIds)[number];
export type EndLabelsDatasetId = keyof typeof lineVariantOptions.ends.datasets;
export type ForecastDatasetId = keyof typeof lineVariantOptions.forecast.datasets;
export type BaselineChangeDatasetId = keyof typeof lineVariantOptions.change.datasets;
export type LineSampleDatasetId = EndLabelsDatasetId | ForecastDatasetId | BaselineChangeDatasetId;
export type LineCardSize = (typeof lineVariantSizes)[number];

export function getLineDatasetOptions(kind: LineVariantKind): (readonly [LineSampleDatasetId, string])[] {
  const { datasets } = lineVariantOptions[kind];
  const options = lineDatasetIds.map((id) => [id, datasets[id]] as const);
  if (kind === 'ends') return [...options, ['external', lineVariantOptions.ends.datasets.external]];
  if (kind === 'forecast') return [...options, ['provided', lineVariantOptions.forecast.datasets.provided]];
  if (kind === 'change') return [...options, ['operating', lineVariantOptions.change.datasets.operating]];
  return options;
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
