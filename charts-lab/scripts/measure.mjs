import { readFileSync, realpathSync, writeFileSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import { gzipSync } from 'node:zlib';
import { build } from 'vite';

const normalizePath = (path) => path.replaceAll('\\', '/');
const root = realpathSync(fileURLToPath(new URL('../', import.meta.url)));
const rootPrefix = normalizePath(root) + '/';
const manifest = JSON.parse(readFileSync(new URL('../package.json', import.meta.url), 'utf8'));

const charts = [
  { entry: 'line', component: 'LineChart', engines: ['ComposedChart', 'LineChart'] },
  { entry: 'area', component: 'AreaChart', engines: ['AreaChart', 'ComposedChart'] },
  { entry: 'bar', component: 'BarChart', engines: ['BarChart'] },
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

const widgets = [
  {
    entry: 'widgets/composition-ring',
    mode: 'composition-ring',
    component: 'CompositionRingCard',
    engines: ['PieChart'],
    allowedModules: [
      'widgets/composition-ring.js',
      'widgets/composition-card.js',
      'renderers/pie/ring.js',
      'renderers/segment-button.js',
      'core/composition.js',
      'composition-colors.js',
      'format.js',
      'shared.js',
      'theme.js', // Табличные токены, используемые в shared.js.
    ],
  },
  {
    entry: 'widgets/composition-bar',
    mode: 'composition-bar',
    component: 'CompositionBarCard',
    engines: ['BarChart'],
    dependencies: ['SharesBar'],
    allowedModules: [
      'widgets/composition-bar.js',
      'widgets/composition-card.js',
      'renderers/segment-button.js',
      'core/composition.js',
      'composition-colors.js',
      'format.js',
      'shares.js',
      'shared.js',
      'theme.js',
      'tooltip.js',
    ],
  },
];
const components = [...charts, ...widgets];

const adapterEntries = [...new Set(components.map(({ entry }) => entry))];
const engineEntries = [...new Set(components.flatMap(({ engines }) => engines))];
const knownExports = [...adapterEntries, 'theme', 'format'].map((entry) => './' + entry);
if (knownExports.sort().join() !== Object.keys(manifest.exports).sort().join()) {
  throw new Error('Update measurement scenarios to match package exports');
}

const moduleId = (entry) => rootPrefix + manifest.exports['./' + entry].import.slice(2);
const packageEntry = (entry) => manifest.name + '/' + entry;

const scenarios = [
  { mode: 'react', selected: [] },
  ...components.map((chart) => ({ mode: chart.mode ?? chart.entry, selected: [chart] })),
  { mode: 'format', selected: [], format: true },
  { mode: 'all', selected: components },
];

const results = [];
for (const { mode, selected, format } of scenarios) {
  const componentImports = selected.map(({ entry, component }) =>
    `import { ${component} } from '${packageEntry(entry)}';`
  );
  const withTheme = selected.some(({ allowedModules }) => !allowedModules);
  const themeImport = withTheme
    ? `import { chartThemes } from '${packageEntry('theme')}';`
    : '';
  const formatImport = format ? `import { formatNumber } from '${packageEntry('format')}';` : '';
  const chartProps = withTheme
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
  const modules = new Map(
    chunks.flatMap((chunk) =>
      Object.entries(chunk.modules)
        .filter(([, module]) => module.renderedLength > 0)
        .map(([id, module]) => [normalizePath(id), module])
    )
  );
  const standalone = [...modules.keys()]
    .map((id) => id.startsWith(rootPrefix) ? id.slice(rootPrefix.length) : null)
    .filter((path) => path && !path.startsWith('lib/') && !path.startsWith('node_modules/'));
  if (standalone.length > 0) {
    throw new Error(`Unexpected standalone modules for ${mode}: ${standalone.join(', ')}`);
  }

  const expectedComponents = new Set(
    selected.flatMap(({ component, dependencies = [] }) => [component, ...dependencies])
  );
  const expectedEntries = new Set(
    components.filter(({ component }) => expectedComponents.has(component)).map(({ entry }) => entry)
  );
  const wrappers = adapterEntries.filter((entry) => modules.has(moduleId(entry)));
  const expectedWrappers = adapterEntries.filter((entry) => expectedEntries.has(entry));
  if (wrappers.join() !== expectedWrappers.join()) {
    throw new Error(`Unexpected wrappers for ${mode}: ${wrappers.join(', ')}`);
  }
  const renderedCharts = components.filter(({ entry, component }) =>
    modules.get(moduleId(entry))?.renderedExports.includes(component)
  );
  if (renderedCharts.length !== expectedComponents.size ||
      renderedCharts.some(({ component }) => !expectedComponents.has(component))) {
    throw new Error(`Unexpected chart components for ${mode}: ${renderedCharts.map(({ component }) => component).join(', ')}`);
  }
  const allowed = selected.length === 1 ? selected[0].allowedModules : undefined;
  if (allowed) {
    const libPrefix = rootPrefix + 'lib/';
    const localModules = [...modules.keys()]
      .filter((id) => id.startsWith(libPrefix))
      .map((id) => id.slice(libPrefix.length));
    const unexpectedModules = localModules.filter((path) => !allowed.includes(path));
    if (unexpectedModules.length > 0) {
      throw new Error(`Unexpected library modules for ${mode}: ${unexpectedModules.join(', ')}`);
    }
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
  const expectedEngines = [...new Set(selected.flatMap(({ engines }) => engines))].sort();
  const chartEngines = engines.filter((engine) => engineEntries.includes(engine));
  if (chartEngines.join() !== expectedEngines.join()) {
    throw new Error(`Unexpected chart engines for ${mode}: ${chartEngines.join(', ')}`);
  }

  results.push({
    mode,
    bytes: chunks.reduce((n, chunk) => n + Buffer.byteLength(chunk.code), 0),
    gzip: chunks.reduce((n, chunk) => n + gzipSync(chunk.code).length, 0),
    wrappers,
    engines,
  });
}
writeFileSync(
  new URL('../src/sizes.json', import.meta.url),
  JSON.stringify(results, null, 2) + '\n'
);
console.table(
  results.map(({ mode, bytes, gzip, wrappers }) => ({
    mode,
    bytes,
    gzip,
    adapters: wrappers.length,
  }))
);
