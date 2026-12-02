import type { KpiNoChart } from '@chart-lab/charts/kpi';
import { defaultCardRadius } from '../../charts/core/card-radius.js';

export const kpiOptions = {
  number: {
    href: '#templates-kpi-number',
    title: 'Одно число',
    intro: 'Карточка для показателя, который достаточно прочитать как текущее значение.',
    datasets: { original: 'Плановая численность', alternate: 'Доля автоответов' },
  },
  delta: {
    href: '#templates-kpi-delta',
    title: 'Изменение показателя',
    intro: 'Карточка показывает текущее значение, разницу с базой и изменение в процентах.',
    datasets: { original: 'Финансовый эффект', alternate: 'Доступность сервисов' },
  },
  spark: {
    href: '#templates-kpi-spark',
    title: 'Показатель с мини-графиком',
    intro: 'Мини-график показывает динамику показателя, а сравнение относится к предыдущему месяцу.',
    datasets: { original: 'Расходы на ИТ', alternate: 'Заявки в поддержку' },
  },
  progress: {
    href: '#templates-kpi-progress',
    title: 'Выполнение плана',
    intro: 'Полоса показывает долю выполненного плана, а отметка темпа — сколько нужно было выполнить к отчётной дате.',
    datasets: { original: 'Подтверждённый эффект', alternate: 'Обновление терминалов' },
  },
} as const;

export type KpiKind = keyof typeof kpiOptions;
export const kpiKinds = ['number', 'delta', 'spark', 'progress'] as const satisfies readonly KpiKind[];

export const kpiDatasetIds = ['original', 'alternate'] as const;
export type KpiDatasetId = (typeof kpiDatasetIds)[number];

export const kpiSizes = ['xs', 's'] as const;
export type KpiSize = (typeof kpiSizes)[number];

export const kpiSizeOptions = {
  xs: { width: 250, height: 120, variant: 'compact' },
  s: { width: 250, height: 250, variant: 'trend' },
} as const;

export interface KpiAppearance {
  cardRadius: number;
  glow: number;
  pointGlow: number;
  fill: number;
  noChart: KpiNoChart;
  showExpected: boolean;
}

export const initialKpiAppearance: KpiAppearance = {
  cardRadius: defaultCardRadius,
  glow: 0.35,
  pointGlow: 0.15,
  fill: 0.15,
  noChart: 'plain',
  showExpected: true,
};
