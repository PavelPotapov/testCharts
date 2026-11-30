import { useState } from 'react';
import {
  CompositionRingCard,
  type CompositionCardProps,
} from '@chart-lab/charts/widgets/composition-ring';
import { CompositionBarCard } from '@chart-lab/charts/widgets/composition-bar';
import './composition-examples.css';

const expenses = {
  title: 'Расходы по статьям',
  unit: 'млн ₽',
  data: [
    { id: 'people', label: 'Персонал', value: 65 },
    { id: 'services', label: 'Услуги', value: 24 },
    { id: 'equipment', label: 'Оборудование', value: 11 },
  ],
};

const statuses = {
  title: 'Инициативы по статусам',
  data: [
    { id: 'done', label: 'Завершены', value: 18 },
    { id: 'in-progress', label: 'В работе', value: 11 },
    { id: 'planned', label: 'В плане', value: 7 },
    { id: 'paused', label: 'На паузе', value: 3 },
  ],
};

type Size = CompositionCardProps['size'];
type LegendPosition = 'bottom' | 'right' | 'hidden';
const exampleWidths: Record<Size, number> = { s: 250, m: 492, l: 510 };

function ExamplePair({
  example,
  size,
  legend,
  synchronized = false,
}: {
  example: Pick<CompositionCardProps, 'title' | 'data' | 'unit'>;
  size: Size;
  legend: CompositionCardProps['legend'];
  synchronized?: boolean;
}) {
  const [selectedId, setSelectedId] = useState<string | null>(null);
  const selection = synchronized
    ? { selectedId, onSelectionChange: setSelectedId }
    : {};

  return (
    <div className="composition-example-grid">
      <div role="group" aria-label="Кольцо" style={{ maxWidth: exampleWidths[size] }}>
        <h4 aria-hidden="true">Кольцо</h4>
        <CompositionRingCard {...example} size={size} legend={legend} {...selection} />
      </div>
      <div role="group" aria-label="Полоса" style={{ maxWidth: exampleWidths[size] }}>
        <h4 aria-hidden="true">Полоса</h4>
        <CompositionBarCard {...example} size={size} legend={legend} {...selection} />
      </div>
    </div>
  );
}

function exampleCode(size: Size, legend: LegendPosition) {
  const legendCode = legend === 'hidden' ? 'false' : '{ position: ' + JSON.stringify(legend) + ' }';
  const props = [
    'title=' + JSON.stringify(expenses.title),
    'size=' + JSON.stringify(size),
    'unit=' + JSON.stringify(expenses.unit),
    'data={expenses}',
    'legend={' + legendCode + '}',
    'selectedId={selectedId}',
    'onSelectionChange={setSelectedId}',
  ];
  const renderCard = (name: string) => [
    '      <' + name,
    ...props.map((prop) => '        ' + prop),
    '      />',
  ];
  return [
    "import { useState } from 'react';",
    "import { CompositionRingCard } from '@chart-lab/charts/widgets/composition-ring';",
    "import { CompositionBarCard } from '@chart-lab/charts/widgets/composition-bar';",
    '',
    'const expenses = [',
    ...expenses.data.map(({ id, label, value }) =>
      '  { id: ' + JSON.stringify(id) + ', label: ' + JSON.stringify(label) + ', value: ' + value + ' },'
    ),
    '];',
    '',
    'export function Expenses() {',
    '  const [selectedId, setSelectedId] = useState<string | null>(null);',
    '  return (',
    '    <>',
    ...renderCard('CompositionRingCard'),
    ...renderCard('CompositionBarCard'),
    '    </>',
    '  );',
    '}',
  ].join('\n');
}

export default function CompositionExamples() {
  const [size, setSize] = useState<Size>('m');
  const [legendPosition, setLegend] = useState<LegendPosition>('bottom');
  const [copyStatus, setCopyStatus] = useState('');
  const legend = legendPosition === 'hidden' ? false : { position: legendPosition } as const;
  const code = exampleCode(size, legendPosition);

  async function copy() {
    try {
      await navigator.clipboard.writeText(code);
      setCopyStatus('Код скопирован.');
    } catch {
      setCopyStatus('Можно выделить и скопировать код вручную.');
    }
  }

  return (
    <section className="panel reading composition-examples" aria-labelledby="composition-example-title">
      <h2 id="composition-example-title">Карточки долей</h2>
      <div className="composition-example-controls">
        <label>
          Размер карточек
          <select value={size} onChange={(event) => setSize(event.target.value as Size)}>
            <option value="s">S</option>
            <option value="m">M</option>
            <option value="l">L</option>
          </select>
        </label>
        <label>
          Легенда
          <select value={legendPosition} onChange={(event) => setLegend(event.target.value as LegendPosition)}>
            <option value="bottom">Снизу</option>
            <option value="right">Справа</option>
            <option value="hidden">Скрыта</option>
          </select>
        </label>
      </div>
      <section aria-label={expenses.title}>
        <h3>{expenses.title}</h3>
        <p>Выбор статьи связан между кольцом и полосой.</p>
        <ExamplePair example={expenses} size={size} legend={legend} synchronized />
      </section>
      <section aria-label={statuses.title}>
        <h3>{statuses.title}</h3>
        <ExamplePair example={statuses} size={size} legend={legend} />
      </section>
      <div className="composition-example-code">
        <h3>Код примера с расходами</h3>
        <div className="composition-example-controls">
          <button type="button" className="replay" onClick={copy}>Скопировать код</button>
          <span aria-live="polite">{copyStatus}</span>
        </div>
        <pre><code>{code}</code></pre>
      </div>
    </section>
  );
}
