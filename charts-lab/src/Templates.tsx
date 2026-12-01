import { lazy, Suspense } from 'react';
import type { Settings } from './catalog';
import TemplateLineVariants from './trend/TemplateLineVariants';

const TemplatePeriodPlan = lazy(() => import('./period-plan/TemplatePeriodPlan'));
const TemplateArea = lazy(() => import('./area/TemplateArea'));
const TemplateComposition = lazy(() => import('./composition/TemplateComposition'));
const TemplateTrendPair = lazy(() => import('./trend/TemplateTrendPair'));
const TemplateKpis = lazy(() => import('./kpi/TemplateKpis'));

const scenarios = [
  ['#templates', 'Все шаблоны'],
  ['#templates-trend', 'Динамика'],
  ['#templates-plan', 'Факт и план'],
  ['#templates-structure', 'Состав целого'],
  ['#templates-indicators', 'Показатели KPI'],
] as const;

export default function Templates({
  theme,
  hash,
}: {
  theme: Settings['theme'];
  hash: string;
}) {
  const scenario = scenarios.find(([href]) => href === hash)?.[0] ?? '#templates';
  const showAll = scenario === '#templates';
  const showStructure = showAll || scenario === '#templates-structure';
  const groupsClass = 'template-groups' + (
    showAll ? ' template-groups-all' :
    scenario === '#templates-plan' ? ' template-groups-plan' :
    scenario === '#templates-trend' ? ' template-groups-trend' : ''
  );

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
            <section className="template-trend" aria-labelledby="templates-trend-title">
              <h2 id="templates-trend-title">Динамика</h2>
              <div className="template-plan-grid">
                <Suspense fallback={<p role="status">Загрузка графика…</p>}>
                  <TemplateTrendPair theme={theme} />
                </Suspense>
                <TemplateLineVariants theme={theme} />
              </div>
            </section>
          )}
          {(showAll || scenario === '#templates-plan') && (
            <section className="template-plan" aria-labelledby="templates-plan-title">
              <h2 id="templates-plan-title">Факт и план</h2>
              <div className="template-plan-grid">
                <Suspense fallback={<p role="status">Загрузка столбцов…</p>}>
                  <TemplatePeriodPlan theme={theme} />
                </Suspense>
                <Suspense fallback={<p role="status">Загрузка областей…</p>}>
                  <TemplateArea theme={theme} />
                </Suspense>
              </div>
            </section>
          )}
          {showStructure && (
            <section className="template-composition" aria-labelledby="templates-structure-title">
              <h2 id="templates-structure-title">Состав целого</h2>
              <Suspense fallback={<p role="status">Загрузка шаблонов состава…</p>}>
                <TemplateComposition theme={theme} />
              </Suspense>
            </section>
          )}
        </div>
      )}
      {(showAll || scenario === '#templates-indicators') && (
        <Suspense fallback={<p role="status">Загрузка KPI…</p>}>
          <TemplateKpis theme={theme} />
        </Suspense>
      )}
    </section>
  );
}
