import { lazy } from 'react';

export const compositionViews = {
  ring: {
    title: 'Кольцо',
    href: '#templates-composition-ring',
    detailTitle: 'Состав целого — кольцо',
    settings: 'Размеры и настройки кольца',
    Card: lazy(() => import('./CompositionRingCard').then(({ CompositionRingCard }) => ({ default: CompositionRingCard }))),
  },
  bars: {
    title: 'Полосы долей',
    href: '#templates-composition-bars',
    detailTitle: 'Состав целого — полосы долей',
    settings: 'Размеры и настройки полос',
    Card: lazy(() => import('./CompositionSharesCard').then(({ CompositionSharesCard }) => ({ default: CompositionSharesCard }))),
  },
  mosaic: {
    title: 'Мозаика',
    href: '#templates-composition-mosaic',
    detailTitle: 'Состав целого — мозаика',
    settings: 'Размер и настройки мозаики',
    Card: lazy(() => import('./TreemapCard').then(({ TreemapCard }) => ({ default: TreemapCard }))),
  },
};

export type CompositionKind = keyof typeof compositionViews;
