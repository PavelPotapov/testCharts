import { lazy } from 'react';

export const compositionViews = {
  ring: {
    title: 'Кольцо',
    href: '#templates-composition-ring',
    settings: 'Размеры и настройки кольца',
    Card: lazy(() => import('./CompositionRingCard').then(({ CompositionRingCard }) => ({ default: CompositionRingCard }))),
  },
  bars: {
    title: 'Полосы долей',
    href: '#templates-composition-bars',
    settings: 'Размеры и настройки полос',
    Card: lazy(() => import('./CompositionSharesCard').then(({ CompositionSharesCard }) => ({ default: CompositionSharesCard }))),
  },
};
