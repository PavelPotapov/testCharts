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
};

export type CompositionKind = keyof typeof compositionViews;
