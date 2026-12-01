import { lazy, Suspense, useState, type ReactNode } from 'react';
import { CardsPreview } from './Cards';
import { RingCard } from './PieStage';
import { donutLooks, initialSettings, type Settings } from './catalog';
import { initialLook as initialLine, variants as lines } from './line/variants';
import { initialLook as initialArea, variants as areas } from './area/focus';
import { initialLook as initialShares, variants as shares, VariantCards } from './shares/desk';
import { settingOptions } from './settingOptions';
import './line/line.css';
import './area/area.css';
import './shares/shares.css';

const TemplatePeriodPlan = lazy(() => import('./period-plan/TemplatePeriodPlan'));

const scenarios = [
  ['#templates', 'Все шаблоны'],
  ['#templates-trend', 'Динамика'],
  ['#templates-plan', 'Факт и план'],
  ['#templates-structure', 'Состав целого'],
  ['#templates-indicators', 'Показатели KPI'],
] as const;

function Example({
  title,
  choices,
  selection,
  preview,
  skin = '',
  details,
}: {
  title: string;
  choices: readonly string[];
  selection: readonly [index: number, setIndex: (index: number) => void];
  preview: (index: number) => ReactNode;
  skin?: string;
  details: ReactNode;
}) {
  const [index, setIndex] = selection;
  return (
    <div className="template-example">
      <h3>{title}</h3>
      <label className="template-variant">
        <span>Вариант</span>
        <select
          aria-label={title + ' — вариант'}
          value={index}
          onChange={(event) => setIndex(Number(event.target.value))}
        >
          {choices.map((name, i) => <option key={name} value={i}>{name}</option>)}
        </select>
      </label>
      <div className={'template-sample ' + skin}>
        <Suspense fallback={<p role="status">Загрузка графика…</p>}>
          {preview(index)}
        </Suspense>
      </div>
      <div className="template-actions">{details}</div>
    </div>
  );
}

export default function Templates({
  theme,
  hash,
  openPie,
}: {
  theme: Settings['theme'];
  hash: string;
  openPie: () => void;
}) {
  const lineSelection = useState(0);
  const areaSelection = useState(0);
  const ringSelection = useState(0);
  const sharesSelection = useState(0);
  const scenario = scenarios.find(([href]) => href === hash)?.[0] ?? '#templates';
  const showAll = scenario === '#templates';
  const showStructure = showAll || scenario === '#templates-structure';
  const groupsClass = 'template-groups' + (
    showAll ? ' template-groups-all' :
    scenario === '#templates-plan' ? ' template-groups-plan' :
    scenario === '#templates-structure' ? ' template-groups-structure' : ''
  );

  const skin = theme === 'dark' ? ' dark' : '';
  return (
    <section className="template-gallery" aria-label="Примеры графиков и карточек">
      <nav className="template-filters" aria-label="Сценарии шаблонов">
        {scenarios.map(([href, label]) => (
          <a key={href} href={href} aria-current={scenario === href ? 'location' : undefined}>{label}</a>
        ))}
      </nav>
      {showAll && (
        <a className="template-focus-entry" href="#templates-focus">
          <strong>В фокусе</strong>
          <span>Готовый дашборд с графиками и карточками KPI</span>
        </a>
      )}
      {scenario !== '#templates-indicators' && (
        <div className={groupsClass}>
          {(showAll || scenario === '#templates-trend') && (
            <section aria-labelledby="templates-trend-title">
              <h2 id="templates-trend-title">Динамика</h2>
              <Example
                title="Линии"
                choices={lines.map(({ name }) => name)}
                selection={lineSelection}
                skin={'lv' + skin}
                preview={(index) => {
                  const { id, Card } = lines[index];
                  return <Card key={id} look={{ ...initialLine, theme }} wide={false} />;
                }}
                details={<a href="#templates-line">Размеры и настройки линий</a>}
              />
            </section>
          )}
          {(showAll || scenario === '#templates-plan') && (
            <section aria-labelledby="templates-plan-title">
              <h2 id="templates-plan-title">Факт и план</h2>
              <div className="template-plan-grid">
                <Suspense fallback={<p role="status">Загрузка столбцов…</p>}>
                  <TemplatePeriodPlan theme={theme} />
                </Suspense>
                <Example
                  title="Области"
                  choices={areas.map(({ name }) => name)}
                  selection={areaSelection}
                  skin={'av' + skin}
                  preview={(index) => {
                    const { id, Card } = areas[index];
                    return <Card key={id} look={{ ...initialArea, theme }} slot="s" />;
                  }}
                  details={<a href="#templates-area">Размеры и настройки областей</a>}
                />
              </div>
            </section>
          )}
          {showStructure && (
            <section className="template-composition" aria-labelledby="templates-structure-title">
              <h2 id="templates-structure-title">Состав целого</h2>
              <div className="template-composition-grid">
                <Example
                  title="Кольцо"
                  choices={settingOptions.donutLook.map(([, label]) => label)}
                  selection={ringSelection}
                  preview={(index) => {
                    const [look] = settingOptions.donutLook[index];
                    const settings = { ...initialSettings('pie'), ...donutLooks[look].settings, theme };
                    return <RingCard key={look} width={250} settings={settings} />;
                  }}
                  details={<button className="template-text-button" onClick={openPie}>Настройки кольца в лаборатории</button>}
                />
                <Example
                  title="Доли"
                  choices={shares.map(({ name }) => name)}
                  selection={sharesSelection}
                  skin={'sv' + skin}
                  preview={(index) => {
                    const variant = shares[index];
                    return <VariantCards key={variant.key} variant={variant} look={{ ...initialShares, theme }} compact />;
                  }}
                  details={<a href="#templates-shares">Размеры и настройки долей</a>}
                />
              </div>
            </section>
          )}
        </div>
      )}
      {(showAll || scenario === '#templates-indicators') && (
        <section className="template-kpis" aria-labelledby="templates-indicators-title">
          <div className="template-kpis-header">
            <div>
              <h2 id="templates-indicators-title">Показатели KPI</h2>
              <p>Две компактные карточки высотой по 120 px и зазор 10 px помещаются в одну ячейку 250 × 250 px.</p>
              <p>В сетке Pixso ячейки S и M занимают 240 × 240 и 492 × 240 px с зазором 12 px. На этом стенде их размеры 250 × 250 и 510 × 250 px с зазором 10 px.</p>
            </div>
            <a href="#templates-kpi">Виды и настройки KPI</a>
          </div>
          <div className="kpi-stage">
            <CardsPreview theme={theme} />
          </div>
        </section>
      )}
    </section>
  );
}
