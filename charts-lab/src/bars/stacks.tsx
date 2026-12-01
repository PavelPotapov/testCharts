// Стопки по времени: из чего складывается сумма за каждый час или день.
// Пример дизайнера 27.11 (экранное время по часам): тонкие столбцы стопкой, подписи через 6 часов,
// ось справа, легенда цветными словами. Данные выдуманные, без внутренних названий.
import { useState, type ReactNode } from 'react';
import { BarChart } from '@chart-lab/charts/bar';
import { chartThemes, dataPaint, type ThemeName } from '@chart-lab/charts/theme';
import { formatNumber } from '@chart-lab/charts/format';
import { FocusBig, FocusButton, FocusFill, FocusHead, FocusShell, Switcher, focusInk, nb, type FocusLook } from './focus';

type Period = 'hours' | 'days';
type Row = Record<string, string | number | null>;

const parts = [
  { key: 'suppliers', label: 'Поставщикам', bar: 'data-blue', word: 'accent' },
  { key: 'taxes', label: 'Налоги', bar: 'data-arctic', word: 'inverse-data-arctic' },
  { key: 'transfers', label: 'Переводы', bar: 'data-yellow', word: 'inverse-data-yellow' },
  { key: 'other', label: 'Прочее', bar: 'data-gray', word: 'secondary' },
] as const;
const unit = nb('млн ₽');

// Сутки по часам: сейчас 19:00, дальше пусто
const hourly = {
  suppliers: [0, 0, 0, 0, 0, 0.1, 0.3, 0.7, 1.5, 2.6, 3.0, 3.1, 2.2, 1.9, 2.8, 3.4, 3.0, 2.3, 1.2, 0.6],
  taxes: [0, 0, 0, 0, 0, 0, 0, 0, 0.4, 0.9, 1.8, 1.2, 0.4, 0.3, 0.9, 2.1, 1.0, 0.4, 0.2, 0],
  transfers: [0, 0, 0, 0, 0, 0.2, 0.4, 0.6, 0.9, 1.3, 1.4, 2.0, 1.6, 1.3, 1.6, 1.4, 1.9, 1.7, 1.1, 0.8],
  other: [0.1, 0, 0, 0, 0.1, 0.1, 0.2, 0.3, 0.4, 0.6, 0.6, 1.1, 0.9, 0.7, 0.8, 0.9, 1.0, 0.8, 0.6, 0.4],
};
const hourRows: Row[] = Array.from({ length: 24 }, (_, h) => {
  const row: Row = { at: `${h}:00` };
  for (const p of parts) row[p.key] = h < hourly[p.key].length ? hourly[p.key][h] : null;
  return row;
});

// Ноябрь по дням: 1 ноября воскресенье, сегодня 27-е, налоги к 25-му
const dayRows: Row[] = Array.from({ length: 30 }, (_, i) => {
  const day = i + 1;
  const weekend = i % 7 === 0 || i % 7 === 6;
  const wave = (k: number) => ((i * 37 + k * 11) % 10) / 10;
  const row: Row = { at: String(day) };
  const done = day <= 27;
  row.suppliers = done ? (weekend ? 2 : 10 + wave(1) * 6) : null;
  row.taxes = done ? (day === 25 ? 18 : weekend ? 0 : wave(2) * 3) : null;
  row.transfers = done ? (weekend ? 1 : 4 + wave(3) * 4) : null;
  row.other = done ? (weekend ? 0.6 : 2 + wave(4) * 2) : null;
  for (const p of parts) if (typeof row[p.key] === 'number') row[p.key] = Math.round((row[p.key] as number) * 10) / 10;
  return row;
});

const sets = {
  hours: { rows: hourRows, current: 19, every: 6, chip: 'Сегодня', span: (i: number) => `${i}:00-${i + 1}:00`, total: 'за сегодня к 19:00' },
  days: { rows: dayRows, current: 26, every: 7, chip: 'Ноябрь', span: (i: number) => `${i + 1} ноября`, total: 'за ноябрь к 27-му' },
};

const sum = (row: Row) => parts.reduce((s, p) => s + (typeof row[p.key] === 'number' ? (row[p.key] as number) : 0), 0);

function wordColor(theme: ThemeName, word: (typeof parts)[number]['word']) {
  if (word === 'accent') return 'var(--text-accent, ' + (theme === 'light' ? '#0B7ECB' : '#199AF0') + ')';
  if (word === 'secondary') return focusInk(theme).secondary;
  return dataPaint(theme, word);
}

// Легенда цветными словами, как в примере. Со значениями, если выбран столбец.
// columns: четыре части в две колонки по две (решение 28.11 для «Фокуса на часе»)
function Words({ look, row, columns = false }: { look: FocusLook; row?: Row; columns?: boolean }) {
  return (
    <span
      style={{
        display: columns ? 'grid' : 'flex',
        gridTemplateColumns: columns ? 'auto auto' : undefined,
        justifyContent: columns ? 'start' : undefined,
        flexWrap: 'wrap',
        gap: '2px 14px',
        fontSize: 12,
        lineHeight: '16px',
        minWidth: 0,
      }}
    >
      {parts.map((p) => (
        <span key={p.key} style={{ color: wordColor(look.theme, p.word), whiteSpace: 'nowrap' }}>
          {p.label}
          {row && typeof row[p.key] === 'number' && (
            <b style={{ fontWeight: 600, marginLeft: 4 }}>{formatNumber(row[p.key] as number)}</b>
          )}
        </span>
      ))}
    </span>
  );
}

export type StackKind = 'like' | 'focus' | 'total';
type Kind = StackKind;

/** Карточка стопок по времени 510 на 250: сутки по часам или месяц по дням. */
export function StackCard({ kind, period, look }: { kind: Kind; period: Period; look: FocusLook }) {
  const set = sets[period];
  const [picked, pick] = useState(set.current);
  const c = focusInk(look.theme);
  const series = parts.map((p) => ({ key: p.key, label: p.label, color: dataPaint(look.theme, p.bar) }));
  const chart = (height: number, extra: Partial<Parameters<typeof BarChart>[0]>) => (
    <BarChart
      title="Платежи"
      data={set.rows}
      categoryKey="at"
      series={series}
      mode="stacked"
      chartTheme={chartThemes[look.theme]}
      height={height}
      motion={{ enabled: true, duration: 500 }}
      tooltip={{ enabled: true, unit }}
      tooltipShared
      currentIndex={set.current}
      tickEvery={set.every}
      bandFill={period === 'hours' ? 56 : 62}
      radius={4}
      {...extra}
    />
  );

  if (kind === 'like')
    return (
      <FocusShell look={look} width={510} height={250}>
        <FocusHead look={look} title="Платежи" chip={set.chip} />
        <div style={{ flex: 1, minHeight: 0, marginTop: 8 }}>
          {chart(154, {
            focus: 'none',
            // 28.11: без рамки и сетки на фоне, ось справа осталась
            grid: false,
            valueTicks: 2,
            axes: { ySide: 'right', fontSize: 12 },
          })}
        </div>
        <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
          <Words look={look} />
          <span style={{ marginLeft: 'auto', fontSize: 12, color: c.secondary, whiteSpace: 'nowrap' }}>{unit}</span>
          <FocusButton look={look} />
        </div>
      </FocusShell>
    );

  if (kind === 'focus') {
    const row = set.rows[picked];
    return (
      <FocusShell look={look} width={510} height={250}>
        <FocusHead look={look} title="Платежи" chip={set.chip} />
        <FocusFill fallback={120} style={{ marginTop: 4 }}>
          {(h) => chart(h, {
            focus: 'last',
            selectedIndex: picked,
            onSelect: (_r, i) => pick(i),
            mutedOpacity: look.muted,
            corners: 'all',
            grid: false,
            tooltip: { enabled: false },
            axes: { yVisible: false, fontSize: 12 },
          })}
        </FocusFill>
        <div style={{ display: 'flex', alignItems: 'center', gap: 14, marginTop: 6 }}>
          <FocusBig look={look} value={Math.round(sum(row) * 10) / 10} size={32} />
          <span style={{ flex: 1, minWidth: 0, display: 'flex', flexDirection: 'column', fontSize: 12, lineHeight: '16px' }}>
            <span style={{ color: c.secondary }}>{nb(set.span(picked) + (picked === set.current ? ', сейчас' : ''))}</span>
            <Words look={look} row={row} columns />
          </span>
          <FocusButton look={look} />
        </div>
      </FocusShell>
    );
  }

  const total = Math.round(set.rows.reduce((s, r) => s + sum(r), 0));
  return (
    <FocusShell look={look} width={510} height={250} glowAt="100% 20%">
      <FocusHead look={look} title="Платежи" chip={set.chip} />
      <div style={{ display: 'flex', alignItems: 'center', gap: 14, marginTop: 6 }}>
        <FocusBig look={look} value={total} size={32} />
        <span style={{ flex: 1, fontSize: 12, lineHeight: '16px', color: c.secondary }}>{nb(set.total)}</span>
        <FocusButton look={look} />
      </div>
      <FocusFill fallback={124} style={{ marginTop: 4 }}>
        {(h) => chart(h, {
          focus: 'none',
          segmentGap: 2,
          corners: 'all',
          grid: false,
          axes: { yVisible: false, fontSize: 12 },
        })}
      </FocusFill>
      <Words look={look} />
    </FocusShell>
  );
}

// 28.11 дизайнер: основной «Фокус на часе», «Как в примере» оставить без рамки и сетки
const kinds: [Kind, string, string][] = [
  ['focus', 'Фокус на часе', 'Основной. Стопки серые, выбранная цветом, под графиком её сумма и разбивка в две колонки'],
  ['like', 'Как в примере', 'Все стопки цветом, ось справа, подписи через 6 часов или 7 дней, легенда цветными словами'],
  ['total', 'Итог сверху', 'Сумма за период крупно, части стопки с зазором, без оси и сетки'],
];

export function StackDesk({ look }: { look: FocusLook }): ReactNode {
  return (
    <Switcher
      id="stacks"
      title="Стопки по времени: из чего складывается сумма"
      choices={kinds.map(([kind, name, note]) => ({
        key: kind,
        name,
        note,
        cards: (
          <>
            <StackCard kind={kind} period="hours" look={look} />
            <StackCard kind={kind} period="days" look={look} />
          </>
        ),
      }))}
    />
  );
}
