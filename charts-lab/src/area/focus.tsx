import { useState, type CSSProperties, type ReactNode } from 'react';
import type { CurveType } from 'recharts';
import { AreaChart } from '@chart-lab/charts/area';
import { chartColors, chartThemes, type ThemeName } from '@chart-lab/charts/theme';
import { formatNumber, formatSigned } from '@chart-lab/charts/format';

// Два варианта области, отмеченные дизайнером 29.11 на эскизах (Графики/Варианты 28.11/Область.js):
// отклонение от темпа и разрыв с планом по месяцам. Каркас карточки как у столбцов «Фокус»,
// линии и карточек с числами: скругление 20 px, отсвет в правом нижнем углу, шапка 16 px
// полужирная, чип периода, круглая кнопка. В 510 на 250 число и подписи справа по центру
// высоты, кнопка в правом нижнем углу (правило дизайнера 29.11 для вытянутых виджетов)

export interface AreaLook {
  theme: ThemeName;
  data: 'ok' | 'lag';
  curve: 'smooth' | 'straight';
  stroke: number;
  fill: number;
  glow: number;
}

export const initialLook: AreaLook = {
  theme: 'light',
  data: 'ok',
  curve: 'smooth',
  stroke: 2,
  fill: 0.5,
  glow: 0.35,
};

// ?motion=0 в адресе: без анимации, чтобы проверить готовый вид в скрытом окне браузера
const motionOff = new URLSearchParams(window.location.search).get('motion') === '0';

const unit = 'млн ₽';
const NB = ' ';
const year = 2026;
// на оси строчными, как в редполитике: решение дизайнера 28.11
const months = ['янв', 'фев', 'мар', 'апр', 'май', 'июн', 'июл', 'авг', 'сен', 'окт', 'ноя', 'дек'];
const fullMonths = ['Январь', 'Февраль', 'Март', 'Апрель', 'Май', 'Июнь', 'Июль', 'Август', 'Сентябрь', 'Октябрь', 'Ноябрь', 'Декабрь'];
// Ноябрь текущий, у декабря факта ещё нет. Данные вымышленные, те же, что на эскизах
const current = 10;

// Эффект по месяцам, годовой план 700 ровным темпом. «Отстаём» придуман на эскизах: к ноябрю 572
const effect = {
  ok: [64, 60, 55, 47, 50, 52, 48, 61, 69, 72, 74, null],
  lag: [58, 52, 50, 41, 44, 47, 42, 53, 60, 62, 63, null],
};
const planYear = 700;
// Продажи по месяцам, факт и план. «Отстаём» уменьшает факт на 10%
const sales = {
  plan: [55, 55, 60, 60, 65, 65, 65, 70, 70, 75, 75, 80],
  fact: [52, 58, 57, 63, 61, 70, 66, 64, 74, 79, 84, null],
};

// Токены SDDS FinAI 0.2.1, число после запятой только запасное, если тема SDDS не подключена
const ink = {
  light: {
    text: 'var(--text-primary, #13181BF5)',
    secondary: 'var(--text-secondary, #485056B0)',
    track: 'var(--surface-transparent-secondary, #ADB9C238)',
    card: 'var(--surface-transparent-card, #FFFFFF)',
    good: 'var(--text-positive, #108E26)',
    bad: 'var(--text-negative, #E31227)',
    accentText: 'var(--text-accent, #0B7ECB)',
    green: 'var(--data-green, #24B23E)',
    red: 'var(--data-red, #FF3D51)',
  },
  dark: {
    text: 'var(--text-primary, #F2F5F8F5)',
    secondary: 'var(--text-secondary, #D5DFE69E)',
    track: 'var(--surface-transparent-secondary, #D5DFE624)',
    card: 'var(--surface-transparent-card, #FFFFFF0F)',
    good: 'var(--text-positive, #24B23E)',
    bad: 'var(--text-negative, #FF3D51)',
    accentText: 'var(--text-accent, #199AF0)',
    green: 'var(--data-green, #108E26)',
    red: 'var(--data-red, #E31227)',
  },
};
// Смесь в OKLab: в OKLCH серый и прозрачный теряют оттенок и розовеют
const mix = (color: string, pct: number) => `color-mix(in oklab, ${color} ${Math.round(pct)}%, transparent)`;
// Неразрывный пробел после коротких слов: предлог или союз не остаётся в конце строки (правило 28.11)
export const nb = (text: string) => text.replace(/(^|[\s(«])([а-яёА-ЯЁ]{1,2})\s/g, `$1$2${NB}`).replace(/(^|[\s(«])([а-яёА-ЯЁ]{1,2})\s/g, `$1$2${NB}`);
const curveOf = (look: AreaLook): CurveType => (look.curve === 'smooth' ? 'monotone' : 'linear');

type Slot = 's' | 'm' | 'l';
const size: Record<Slot, [number, number]> = { s: [250, 250], m: [510, 250], l: [510, 510] };

function Shell({ look, slot, children }: { look: AreaLook; slot: Slot; children: ReactNode }) {
  const c = ink[look.theme];
  const accent = chartColors(look.theme, true).actual;
  const [width, height] = size[slot];
  const style: CSSProperties = {
    boxSizing: 'border-box',
    flex: 'none',
    width,
    height,
    padding: 16,
    borderRadius: 20,
    background:
      look.glow > 0
        ? `radial-gradient(120% 90% at 100% 100%, ${mix(accent, look.glow * 26)} 0%, transparent 62%), ${c.card}`
        : c.card,
    color: c.text,
    display: 'flex',
    flexDirection: 'column',
    fontVariantNumeric: 'tabular-nums',
    overflow: 'hidden',
  };
  return (
    <article className="av-card" data-slot={slot} style={style}>
      {children}
    </article>
  );
}

function Head({ look, title }: { look: AreaLook; title: string }) {
  const c = ink[look.theme];
  return (
    <header style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', gap: 8, flex: 'none' }}>
      <h4 className="av-title" style={{ margin: 0, fontSize: 16, lineHeight: '20px', fontWeight: 600, minWidth: 0 }}>
        {title}
      </h4>
      <span
        style={{
          flex: 'none',
          display: 'inline-flex',
          alignItems: 'center',
          gap: 4,
          padding: '4px 10px',
          borderRadius: 999,
          fontSize: 12,
          lineHeight: '16px',
          background: c.track,
          whiteSpace: 'nowrap',
        }}
      >
        {year}
        <svg width="10" height="10" viewBox="0 0 10 10" aria-hidden="true">
          <path d="M2 3.5 5 6.5 8 3.5" fill="none" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" />
        </svg>
      </span>
    </header>
  );
}

function OpenButton({ look }: { look: AreaLook }) {
  const accent = chartColors(look.theme, true).actual;
  return (
    <span
      aria-hidden="true"
      style={{
        flex: 'none',
        display: 'inline-grid',
        placeItems: 'center',
        width: 32,
        height: 32,
        borderRadius: '50%',
        color: 'var(--on-dark-text-primary, #F2F5F8F5)',
        background: accent,
        boxShadow: `0 2px 12px ${mix(accent, 45)}`,
      }}
    >
      <svg width="14" height="14" viewBox="0 0 16 16">
        <path d="M3 8h10M9 4l4 4-4 4" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
      </svg>
    </span>
  );
}

// Крупное число, единица мелким серым. Единица со своей строкой 1, иначе раздувает строку числа (правка дизайнера 30.11)
function Big({ look, value, size: px }: { look: AreaLook; value: string; size: number }) {
  const c = ink[look.theme];
  return (
    <div style={{ whiteSpace: 'nowrap', letterSpacing: '-0.02em', fontSize: px, lineHeight: px + 6 + 'px' }}>
      {value}
      <span style={{ marginLeft: 5, fontSize: 14, lineHeight: 1, letterSpacing: 0, color: c.secondary }}>{unit}</span>
    </div>
  );
}

const cap: CSSProperties = { fontSize: 14, lineHeight: '18px' };
const capSmall: CSSProperties = { fontSize: 12, lineHeight: '16px' };

// Что показать в карточке: заголовок, график, число и подписи
interface CardModel {
  title: string;
  chart: (height: number) => ReactNode;
  value: string;
  /** Подпись под числом в 250: месяц и оценка в одну строку */
  short: ReactNode;
  /** Строки под числом в 510: оценка и подробность */
  lines: ReactNode[];
  period: string;
}

function Card({ look, slot, model }: { look: AreaLook; slot: Slot; model: CardModel }) {
  const c = ink[look.theme];
  if (slot === 's') {
    return (
      <Shell look={look} slot={slot}>
        <Head look={look} title={model.title} />
        <div style={{ marginTop: 8, flex: 'none' }}>{model.chart(132)}</div>
        <div style={{ flex: 1, minHeight: 0 }} />
        <div style={{ display: 'flex', alignItems: 'flex-end', justifyContent: 'space-between', gap: 8 }}>
          <div style={{ minWidth: 0 }}>
            <Big look={look} value={model.value} size={32} />
            <div className="av-ellipsis" style={{ ...capSmall, color: c.secondary }}>
              {model.short}
            </div>
          </div>
          <OpenButton look={look} />
        </div>
      </Shell>
    );
  }
  const side = (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 2 }}>
      <div style={{ ...cap, color: c.secondary }}>{model.period}</div>
      <Big look={look} value={model.value} size={40} />
      {model.lines.map((line, i) => (
        <div key={i} style={{ ...(i === 0 ? cap : capSmall), color: c.secondary }}>
          {line}
        </div>
      ))}
    </div>
  );
  if (slot === 'l') {
    // 510 на 510: график сверху, число под ним, кнопка справа
    return (
      <Shell look={look} slot={slot}>
        <Head look={look} title={model.title} />
        <div style={{ marginTop: 8, flex: 'none' }}>{model.chart(510 - 32 - 28 - 128)}</div>
        <div style={{ flex: 1, minHeight: 0 }} />
        <div style={{ display: 'flex', alignItems: 'flex-end', justifyContent: 'space-between', gap: 8 }}>
          <div style={{ minWidth: 0 }}>{side}</div>
          <OpenButton look={look} />
        </div>
      </Shell>
    );
  }
  // 510 на 250: график слева во всю высоту, справа колонка 150 px по центру высоты, кнопка в углу
  return (
    <Shell look={look} slot={slot}>
      <Head look={look} title={model.title} />
      <div style={{ display: 'flex', gap: 16, flex: 1, minHeight: 0, marginTop: 8 }}>
        <div style={{ flex: 1, minWidth: 0 }}>{model.chart(250 - 32 - 28)}</div>
        <div
          className="av-side"
          style={{ width: 150, flex: 'none', display: 'flex', flexDirection: 'column', justifyContent: 'center', minWidth: 0, position: 'relative' }}
        >
          {side}
          <span style={{ position: 'absolute', right: 0, bottom: 0 }}>
            <OpenButton look={look} />
          </span>
        </div>
      </div>
    </Shell>
  );
}

// Выбор месяца: наведение показывает, щелчок закрепляет. Ушёл курсор, виден закреплённый
function usePick() {
  const [pinned, pin] = useState(current);
  const [hover, setHover] = useState<number>();
  return { sel: hover ?? pinned, pin, setHover };
}

const cumOf = (arr: (number | null)[]) => {
  let s = 0;
  return arr.map((v) => (v == null ? null : (s += v)));
};

// ——— Отклонение от темпа: накопленное минус ровный темп плана ———
function PaceCard({ look, slot }: { look: AreaLook; slot: Slot }) {
  const c = ink[look.theme];
  const { sel, pin, setHover } = usePick();
  const month = effect[look.data];
  const cum = cumOf(month);
  const pace = months.map((_, i) => (planYear * (i + 1)) / 12);
  const [rows] = useState(() => new Map<string, { month: string; gap: number | null }[]>());
  // Ряд постоянный для набора данных: новый массив на каждой отрисовке перезапускал бы анимацию
  const key = look.data;
  if (!rows.has(key)) rows.set(key, months.map((m, i) => ({ month: m, gap: cum[i] == null ? null : cum[i]! - pace[i] })));
  const data = rows.get(key)!;
  const g = Math.round(cum[sel]! - pace[sel]);
  const word =
    g === 0 ? (
      <b style={{ color: c.accentText, fontWeight: 600 }}>идём по{NB}плану</b>
    ) : (
      <b style={{ color: g > 0 ? c.good : c.bad, fontWeight: 600 }}>{g > 0 ? 'опережаем план' : `отстаём от${NB}плана`}</b>
    );
  const model: CardModel = {
    title: 'Эффект к плану',
    period: `${fullMonths[sel]} ${year}`,
    value: formatSigned(g),
    short: (
      <>
        <Apart>
          <span>{fullMonths[sel]}</span>
          {word}
        </Apart>
      </>
    ),
    lines: [word, `накоплено ${formatNumber(cum[sel]!)} из${NB}${formatNumber(planYear)}`],
    chart: (height) => (
      <AreaChart
        title="Эффект к плану"
        data={data}
        categoryKey="month"
        series={[{ key: 'gap', label: 'Отклонение от плана', color: c.green }]}
        chartTheme={chartThemes[look.theme]}
        height={height}
        motion={{ enabled: !motionOff, duration: 700 }}
        deviation={{ positive: c.green, negative: c.red }}
        grid={slot === 'l'}
        curve={curveOf(look)}
        strokeWidth={look.stroke}
        opacity={look.fill}
        selectedIndex={sel}
        currentIndex={current}
        onSelect={pin}
        onHover={setHover}
      />
    ),
  };
  return <Card look={look} slot={slot} model={model} />;
}

// ——— Разрыв с планом по месяцам: факт и план продаж, промежуток цветом по знаку ———
function GapCard({ look, slot }: { look: AreaLook; slot: Slot }) {
  const c = ink[look.theme];
  const { sel, pin, setHover } = usePick();
  const accent = chartColors(look.theme, true).actual;
  const [rows] = useState(() => new Map<string, { month: string; fact: number | null; plan: number }[]>());
  const key = look.data;
  if (!rows.has(key))
    rows.set(
      key,
      months.map((m, i) => {
        const f = sales.fact[i];
        return { month: m, fact: f == null ? null : look.data === 'lag' ? Math.round(f * 0.9) : f, plan: sales.plan[i] };
      })
    );
  const data = rows.get(key)!;
  const f = data[sel].fact!;
  const p = data[sel].plan;
  const done = Math.round((f / p) * 100);
  const mark = <b style={{ color: done >= 100 ? c.good : c.bad, fontWeight: 600 }}>{done}% плана</b>;
  const model: CardModel = {
    title: 'Продажи',
    period: `${fullMonths[sel]} ${year}`,
    value: formatNumber(f),
    short: (
      <>
        <Apart>
          <span>{fullMonths[sel]}</span>
          {mark}
        </Apart>
      </>
    ),
    lines: [mark, `${formatSigned(f - p)} ${unit} к${NB}плану`],
    chart: (height) => (
      <AreaChart
        title="Продажи"
        data={data}
        categoryKey="month"
        series={[
          { key: 'fact', label: 'Факт', color: accent },
          { key: 'plan', label: 'План', color: c.text, dash: '3 4' },
        ]}
        chartTheme={chartThemes[look.theme]}
        height={height}
        motion={{ enabled: !motionOff, duration: 700 }}
        gap={{ fact: 'fact', plan: 'plan', positive: c.green, negative: c.red }}
        curve={curveOf(look)}
        strokeWidth={look.stroke}
        opacity={look.fill}
        selectedIndex={sel}
        currentIndex={current}
        onSelect={pin}
        onHover={setHover}
      />
    ),
  };
  return <Card look={look} slot={slot} model={model} />;
}

// Пункты подписи не разделяем точкой: между ними пустое место, при нехватке места перенос
function Apart({ children }: { children: ReactNode }) {
  return <span style={{ display: 'inline-flex', flexWrap: 'wrap', columnGap: 12 }}>{children}</span>;
}

function Section({ title, note, children }: { title: string; note: string; children: ReactNode }) {
  return (
    <section className="av-section">
      <h2>{title}</h2>
      <p className="av-note">{note}</p>
      <div className="av-cards">{children}</div>
    </section>
  );
}

export const variants = [
  {
    id: 'pace',
    name: 'Отклонение от темпа',
    note: 'Разница накопленного с ровным темпом плана. Выше нуля зелёным, ниже красным: видно, где отставали и когда догнали. Наведите на месяц, щелчок закрепляет',
    slots: ['s', 'm', 'l'],
    Card: PaceCard,
  },
  {
    id: 'gap',
    name: 'Разрыв с планом по месяцам',
    note: 'План и факт продаж по месяцам, промежуток закрашен: выше плана зелёным, ниже красным. Одна заливка, цвета не смешиваются',
    slots: ['s', 'm'],
    Card: GapCard,
  },
] as const;

export function AreaDesk({ look }: { look: AreaLook }) {
  // Ключ по виду: при смене темы или линии выбор возвращается к текущему месяцу, анимация проигрывается заново
  const k = `${look.theme}-${look.curve}`;
  return variants.map(({ id, name, note, slots, Card }) => (
    <Section key={id} title={name} note={nb(note)}>
      {slots.map((slot) => <Card key={k + slot} look={look} slot={slot} />)}
    </Section>
  ));
}
