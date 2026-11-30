import { Suspense, useEffect, useState, type ReactNode } from 'react';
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

const groups = [
  ['#templates-trend', 'Динамика'],
  ['#templates-plan', 'Факт и план'],
  ['#templates-structure', 'Состав целого'],
  ['#templates-indicators', 'Показатели KPI'],
] as const;

function Example({
  title,
  choices,
  preview,
  skin = '',
  details,
}: {
  title: string;
  choices: readonly string[];
  preview: (index: number) => ReactNode;
  skin?: string;
  details: ReactNode;
}) {
  const [index, setIndex] = useState(0);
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
  useEffect(() => {
    if (groups.some(([href]) => href === hash)) {
      document.getElementById(hash.slice(1))?.scrollIntoView();
    }
  }, [hash]);

  const skin = theme === 'dark' ? ' dark' : '';
  return (
    <section className="template-gallery" aria-label="Примеры графиков и карточек">
      <nav className="template-jumps" aria-label="Сценарии шаблонов">
        {groups.map(([href, label]) => (
          <a key={href} href={href} aria-current={hash === href ? 'location' : undefined}>{label}</a>
        ))}
      </nav>
      <div className="template-groups">
        <section id="templates-trend" aria-labelledby="templates-trend-title">
          <h2 id="templates-trend-title">Динамика</h2>
          <Example
            title="Линии"
            choices={lines.map(({ name }) => name)}
            skin={'lv' + skin}
            preview={(index) => {
              const { id, Card } = lines[index];
              return <Card key={id} look={{ ...initialLine, theme }} wide={false} />;
            }}
            details={<a href="#templates-line">Размеры и настройки линий</a>}
          />
        </section>
        <section id="templates-plan" aria-labelledby="templates-plan-title">
          <h2 id="templates-plan-title">Факт и план</h2>
          <Example
            title="Области"
            choices={areas.map(({ name }) => name)}
            skin={'av' + skin}
            preview={(index) => {
              const { id, Card } = areas[index];
              return <Card key={id} look={{ ...initialArea, theme }} slot="s" />;
            }}
            details={<a href="#templates-area">Размеры и настройки областей</a>}
          />
        </section>
        <section className="template-composition" id="templates-structure" aria-labelledby="templates-structure-title">
          <h2 id="templates-structure-title">Состав целого</h2>
          <div className="template-composition-grid">
            <Example
              title="Кольцо"
              choices={settingOptions.donutLook.map(([, label]) => label)}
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
              skin={'sv' + skin}
              preview={(index) => {
                const variant = shares[index];
                return <VariantCards key={variant.key} variant={variant} look={{ ...initialShares, theme }} compact />;
              }}
              details={<a href="#templates-shares">Размеры и настройки долей</a>}
            />
          </div>
        </section>
      </div>
      <p className="template-grid-note">
        Столбики на этой странице показывают доли. Вариант «Фокус» для продаж есть на{' '}
        <a href="https://tomb-raider.github.io/testCharts/dashboard/" target="_blank" rel="noreferrer">отдельном демо Вероники</a>,{' '}
        в этот раздел он ещё не перенесён.
      </p>
      <section className="template-kpis" id="templates-indicators" aria-labelledby="templates-indicators-title">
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
    </section>
  );
}
