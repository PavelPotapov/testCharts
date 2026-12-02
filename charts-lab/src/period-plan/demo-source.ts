import type { PeriodPlanData } from '@chart-lab/charts/period-plan';

export function formatPeriodPlanData(data: PeriodPlanData) {
  const rows = data.periods.map(({ id, label, actual }) =>
    `    { id: ${JSON.stringify(id)}, label: ${JSON.stringify(label)}, actual: ${JSON.stringify(actual)} },`,
  ).join('\n');

  return JSON.stringify({ ...data, periods: [] }, null, 2)
    .replace('"periods": []', () => `"periods": [\n${rows}\n  ]`);
}
