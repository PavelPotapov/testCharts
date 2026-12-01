export const lineVariantOptions = {
  ends: { id: 'multi-ends', name: 'Подписи у концов линий' },
  forecast: { id: 'future-dash', name: 'Прогноз пунктиром' },
  change: { id: 'num-base', name: 'Изменение от начала года' },
  scale: { id: 'range-data', name: 'Шкала по данным' },
} as const;

export type LineVariantOption = (typeof lineVariantOptions)[keyof typeof lineVariantOptions]['id'];
