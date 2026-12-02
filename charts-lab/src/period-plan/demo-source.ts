import type { PeriodPlanCardProps, PeriodPlanData } from '@chart-lab/charts/period-plan';
import type { PeriodPlanDemo, PeriodPlanDemoSelection } from './demo-external';
import source from './demo-external.tsx?raw';

function formatData(data: PeriodPlanData) {
  const rows = data.periods.map((period) => `    ${JSON.stringify(period)},`).join('\n');

  return JSON.stringify({ ...data, periods: [] }, null, 2)
    .replace('"periods": []', () => `"periods": [\n${rows}\n  ]`);
}

export function formatPeriodPlanExample(
  demo: PeriodPlanDemo,
  { size = 'm', selection, cardRadius, appearance }: Partial<
    Pick<PeriodPlanCardProps, 'size' | 'cardRadius' | 'appearance'> & { selection: PeriodPlanDemoSelection }
  > = {},
) {
  const datasets = demo.datasets.map(({ value, label, data }) => [
    '    {',
    `      value: ${JSON.stringify(value)},`,
    `      label: ${JSON.stringify(label)},`,
    `      data: ${formatData(data).replaceAll('\n', '\n      ')},`,
    '    },',
  ].join('\n')).join('\n');

  return source
    .replace("import { periodPlanDemos } from './demo-data';", () => [
      '',
      'const demoData = {',
      `  selectLabel: ${JSON.stringify(demo.selectLabel)},`,
      '  datasets: [',
      datasets,
      '  ],',
      '} satisfies PeriodPlanDemo;',
    ].join('\n'))
    .replace('demo = periodPlanDemos.sales', 'demo = demoData')
    .replace("size = 'm'", `size = '${size}'`)
    .replace('  initialSelection,', selection ? `  initialSelection = ${JSON.stringify(selection)},` : '  initialSelection,')
    .replace('  cardRadius,', cardRadius === undefined ? '  cardRadius,' : `  cardRadius = ${cardRadius},`)
    .replace('  appearance,', appearance === undefined ? '  appearance,' : `  appearance = ${JSON.stringify(appearance)},`)
    .trim();
}
