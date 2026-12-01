import type { CompositionData } from './data';

export const compositionSamples = {
  expenses: {
    title: 'Расходы по статьям',
    shortTitle: 'Расходы',
    period: '2026',
    unit: 'млн ₽',
    previousTotal: 364,
    comparisonLabel: 'к 2025',
    items: [
      { id: 'payroll', name: 'Оплата труда', value: 179 },
      { id: 'it', name: 'ИТ', value: 90 },
      { id: 'rent', name: 'Аренда', value: 50 },
      { id: 'marketing', name: 'Маркетинг', value: 48 },
      { id: 'training', name: 'Обучение', value: 12 },
      { id: 'telecom', name: 'Связь', value: 9 },
      { id: 'travel', name: 'Командировки', value: 6 },
    ],
  },
  support: {
    title: 'Обращения по каналам',
    shortTitle: 'Обращения',
    period: 'Ноябрь',
    unit: 'шт.',
    previousTotal: 1100,
    comparisonLabel: 'к октябрю',
    items: [
      { id: 'chat', name: 'Чат', value: 540 },
      { id: 'phone', name: 'Телефон', value: 300 },
      { id: 'email', name: 'Почта', value: 180 },
      { id: 'portal', name: 'Портал', value: 120 },
      { id: 'office', name: 'Офис', value: 60 },
    ],
  },
} satisfies Record<string, CompositionData>;

export type CompositionScenario = keyof typeof compositionSamples;
