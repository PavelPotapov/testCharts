import { readFileSync, realpathSync, writeFileSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import { gzipSync } from 'node:zlib';
import { build } from 'vite';

const normalizePath = (path) => path.replaceAll('\\', '/');
const root = realpathSync(fileURLToPath(new URL('../', import.meta.url)));
const rootPrefix = normalizePath(root) + '/';
const manifest = JSON.parse(readFileSync(new URL('../package.json', import.meta.url), 'utf8'));

const bar = { entry: 'bar', component: 'BarChart', engines: ['BarChart'] };
const periodPlan = {
  entry: 'period-plan', component: 'PeriodPlanCard', engines: [], dependencies: [bar],
};
const charts = [
  { entry: 'line', component: 'LineChart', engines: ['ComposedChart', 'LineChart'] },
  { entry: 'area', component: 'AreaChart', engines: ['AreaChart', 'ComposedChart'] },
  bar,
  periodPlan,
  { entry: 'pie', component: 'PieChart', engines: ['PieChart'] },
  { entry: 'radar', component: 'RadarChart', engines: ['RadarChart'] },
  { entry: 'scatter', component: 'ScatterChart', engines: ['ScatterChart'] },
  { entry: 'treemap', component: 'TreemapChart', engines: ['Treemap'] },
  { entry: 'composed', component: 'ComposedChart', engines: ['ComposedChart'] },
  { entry: 'radial', component: 'RadialChart', engines: ['RadialBarChart'] },
  { entry: 'funnel', component: 'FunnelChart', engines: ['FunnelChart'] },
  { entry: 'kpi', component: 'KpiCard', engines: ['AreaChart', 'BarChart', 'ScatterChart'] },
  { entry: 'shares', mode: 'shares-bar', component: 'SharesBar', engines: ['BarChart'] },
  { entry: 'shares', mode: 'shares-list', component: 'SharesList', engines: ['BarChart'] },
  { entry: 'shares', mode: 'shares-columns', component: 'SharesColumns', engines: ['BarChart'] },
  { entry: 'shares', mode: 'shares-mosaic', component: 'SharesMosaic', engines: ['Treemap'] },
];

const adapterEntries = [...new Set(charts.map(({ entry }) => entry))];
const chartInternals = ['CartesianChart', 'CategoricalChart', 'PolarChart', 'RechartsWrapper'];
const knownExports = [...adapterEntries, 'theme', 'format'].map((entry) => './' + entry);
if (knownExports.sort().join() !== Object.keys(manifest.exports).sort().join()) {
  throw new Error('Update measurement scenarios to match package exports');
}

const moduleId = (entry) => rootPrefix + manifest.exports['./' + entry].import.slice(2);
const packageEntry = (entry) => manifest.name + '/' + entry;

const scenarios = [
  { mode: 'react', selected: [] },
  ...charts.map((chart) => ({ mode: chart.mode ?? chart.entry, selected: [chart] })),
  { mode: 'format', selected: [], format: true },
  { mode: 'all', selected: charts },
];

const results = [];
for (const { mode, selected, format } of scenarios) {
  const componentImports = selected.map(({ entry, component }) =>
    `import { ${component} } from '${packageEntry(entry)}';`
  );
  const usesChartTheme = selected.some((chart) => chart !== periodPlan);
  const themeImport = usesChartTheme
    ? `import { chartThemes } from '${packageEntry('theme')}';`
    : '';
  const formatImport = format ? `import { formatNumber } from '${packageEntry('format')}';` : '';
  const chartProps = usesChartTheme
    ? '{ ...window.exampleProps, chartTheme: chartThemes[window.theme] }'
    : 'window.exampleProps';
  const formattedValue = format ? ', formatNumber(window.exampleProps?.value ?? 1000)' : '';
  const entry = `
    ${componentImports.join('\n')}
    ${themeImport}
    ${formatImport}
    import { createRoot } from 'react-dom/client';
    import { createElement } from 'react';
    const charts = [${selected.map(({ component }) => component).join(',')}];
    const component = charts[window.exampleIndex] || charts[0] || 'div';
    createRoot(document.body).render(createElement(component, ${chartProps}${formattedValue}));`;
  const result = await build({
    root,
    configFile: false,
    logLevel: 'silent',
    plugins: [
      {
        name: 'consumer',
        resolveId: (id) => (id === 'consumer' ? '\0consumer' : null),
        load: (id) => (id === '\0consumer' ? entry : null),
      },
    ],
    build: { write: false, rollupOptions: { input: 'consumer' } },
  });
  const chunks = result.output.filter((output) => output.type === 'chunk');
  const css = result.output.filter((output) => output.type === 'asset' && output.fileName.endsWith('.css'));
  const modules = new Map(
    chunks.flatMap((chunk) =>
      Object.entries(chunk.modules)
        .filter(([, module]) => module.renderedLength > 0)
        .map(([id, module]) => [normalizePath(id), module])
    )
  );
  const unexpectedModules = [...modules.keys()]
    .map((id) => id.startsWith(rootPrefix) ? id.slice(rootPrefix.length) : null)
    .filter((path) => path && !path.startsWith('node_modules/'))
    .filter((path) => !path.startsWith('lib/') || /demo|sample/i.test(path));
  if (unexpectedModules.length > 0) {
    throw new Error(`Unexpected app or demo modules for ${mode}: ${unexpectedModules.join(', ')}`);
  }

  const expectedCharts = [...new Set(selected.flatMap((chart) => [chart, ...(chart.dependencies ?? [])]))];
  const wrappers = adapterEntries.filter((entry) => modules.has(moduleId(entry)));
  const expectedWrappers = adapterEntries.filter((entry) => expectedCharts.some((chart) => chart.entry === entry));
  if (wrappers.join() !== expectedWrappers.join()) {
    throw new Error(`Unexpected wrappers for ${mode}: ${wrappers.join(', ')}`);
  }
  const renderedCharts = charts.filter(({ entry, component }) =>
    modules.get(moduleId(entry))?.renderedExports.includes(component)
  );
  if (renderedCharts.length !== expectedCharts.length || renderedCharts.some((chart) => !expectedCharts.includes(chart))) {
    throw new Error(`Unexpected chart components for ${mode}: ${renderedCharts.map(({ component }) => component).join(', ')}`);
  }
  if (format && !modules.get(moduleId('format'))?.renderedExports.includes('formatNumber')) {
    throw new Error('The format scenario must include formatNumber');
  }

  const engines = [
    ...new Set(
      [...modules.keys()]
        .map((id) => id.match(/\/recharts\/es6\/chart\/([^/]+)\.js$/)?.[1])
        .filter(Boolean)
    ),
  ].sort();
  const expectedEngines = [...new Set(expectedCharts.flatMap(({ engines }) => engines))].sort();
  const chartEngines = engines.filter((engine) => !chartInternals.includes(engine));
  if (chartEngines.join() !== expectedEngines.join()) {
    throw new Error(`Unexpected chart engines for ${mode}: ${chartEngines.join(', ')}`);
  }
  if (selected.includes(periodPlan) && !css.some((asset) => Buffer.from(asset.source).includes('.chart-lab-plan-table'))) {
    throw new Error(`Missing period-plan table styles for ${mode}`);
  }

  results.push({
    mode,
    bytes: chunks.reduce((n, chunk) => n + Buffer.byteLength(chunk.code), 0),
    gzip: chunks.reduce((n, chunk) => n + gzipSync(chunk.code).length, 0),
    cssBytes: css.reduce((n, asset) => n + Buffer.byteLength(asset.source), 0),
    cssGzip: css.reduce((n, asset) => n + gzipSync(asset.source).length, 0),
    wrappers,
    engines,
  });
}
writeFileSync(
  new URL('../src/sizes.json', import.meta.url),
  JSON.stringify(results, null, 2) + '\n'
);
console.table(
  results.map(({ mode, bytes, gzip, cssBytes, cssGzip, wrappers }) => ({
    mode,
    bytes,
    gzip,
    cssBytes,
    cssGzip,
    adapters: wrappers.length,
  }))
);
