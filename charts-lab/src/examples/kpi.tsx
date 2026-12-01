// Карточки с числами на рабочем столе: S 250 на 250 (variant trend), XS 250 на 120 (variant compact),
// две карточки XS с зазором 10 занимают одну ячейку S
import type { CSSProperties } from 'react';
import { KpiCard, kpiLinearPace, kpiUnits, type KpiCardProps } from '@chart-lab/charts/kpi';
import type { ThemeName } from '@chart-lab/charts/theme';

type Kpi = Omit<KpiCardProps, 'theme' | 'variant'>;

const months = ['янв', 'фев', 'мар', 'апр', 'май', 'июн', 'июл', 'авг', 'сен', 'окт', 'ноя'];
const expenses = [61, 60, 62, 59, 58, 57, 56, 57, 55, 55, 52].map((value, i) => ({ label: months[i], value }));
// Темп плана на дату отчёта: сколько нужно было выполнить к этому дню
const reportDate = new Date('2026-11-25');

const headcount: Kpi = {
  title: 'Плановая численность',
  subtitle: 'на 01.01.2027',
  value: 1318,
  unit: 'ПШЕ',
  note: '14 подразделений',
  accent: 'orchid',
  period: 'Месяц',
};
const effect: Kpi = {
  title: 'Финансовый эффект',
  subtitle: 'Заявка, план 2026',
  value: 740,
  unit: kpiUnits.rubMln,
  compare: { base: 650, label: 'к БП 2026' },
  better: 'up',
  accent: 'blue',
  period: 'Месяц',
};
const itCosts: Kpi = {
  title: 'Расходы на ИТ',
  subtitle: 'Ноябрь 2026',
  value: 52,
  unit: kpiUnits.rubMln,
  compare: { base: 55, label: 'к октябрю' },
  better: 'down',
  series: expenses,
  accent: 'malachite',
  toneColor: true,
  period: 'Месяц',
};
const confirmed: Kpi = {
  title: 'Подтверждённый эффект',
  subtitle: 'Заявка, план 2026',
  value: 650,
  unit: kpiUnits.rubMln,
  plan: 700,
  expected: kpiLinearPace('2026-01-01', '2026-12-31', reportDate),
  accent: 'electric-blue',
  period: 'Месяц',
};

const desk: CSSProperties = { display: 'grid', gridTemplateColumns: 'repeat(auto-fill, 250px)', gridAutoRows: 250, gap: 10 };
const pair: CSSProperties = { display: 'grid', gridTemplateRows: '120px 120px', gap: 10 };

export function KpiDesk({ theme }: { theme: ThemeName }) {
  return (
    <div style={desk}>
      <div style={pair}>
        <KpiCard theme={theme} variant="compact" {...headcount} />
        <KpiCard theme={theme} variant="compact" {...effect} />
      </div>
      <KpiCard theme={theme} {...itCosts} />
      <KpiCard theme={theme} {...confirmed} />
      <div style={pair}>
        <KpiCard theme={theme} variant="compact" {...itCosts} />
        <KpiCard theme={theme} variant="compact" {...confirmed} />
      </div>
    </div>
  );
}
