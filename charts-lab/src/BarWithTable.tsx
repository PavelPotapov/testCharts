import { useEffect, useState, type CSSProperties } from 'react';
import {
  BarChart,
  categoryAt,
  initialFocus,
  percentChange,
  previousMonth,
  rowOfCategory,
  sortRows,
  type BarChartProps,
} from '@chart-lab/charts/bar';
import type { Settings } from './catalog';

// Числа по редполитике ДС: разряды с пяти цифр, запятая, процент без пробела.
const grouping = { useGrouping: 'min2' } as unknown as Intl.NumberFormatOptions;
const number = new Intl.NumberFormat('ru-RU', {
  maximumFractionDigits: 1,
  ...grouping,
});
const signed = new Intl.NumberFormat('ru-RU', {
  maximumFractionDigits: 1,
  signDisplay: 'exceptZero',
  ...grouping,
});

const tone = {
  light: { positive: '#108E26', negative: '#E31227', secondary: '#485056B0' },
  dark: { positive: '#24B23E', negative: '#FF3D51', secondary: '#D5DFE69E' },
};

export default function BarWithTable({
  settings: s,
  props,
}: {
  settings: Settings;
  props: BarChartProps;
}) {
  const firstKey = props.series[0]?.key;
  const data = sortRows(props.data, firstKey, props.sort ?? 'none');
  const [picked, setPicked] = useState<string | number>();
  const catKey = props.categoryKey;
  const pickedAt = rowOfCategory(data, catKey, picked);
  useEffect(() => {
    if (picked != null && pickedAt == null) setPicked(undefined);
  }, [picked, pickedAt]);
  const focus = props.focus ?? 'none';
  const fallback =
    focus === 'none' ? data.length - 1 : initialFocus(data, firstKey, focus);
  const selected = pickedAt ?? fallback;
  const row = data[selected];
  const previous = s.barData === 'monthly' ? previousMonth(props.data, row, catKey) : undefined;
  const colors = tone[s.theme];
  const unit = 'млн ₽';
  const value = (key: string) => {
    const raw = row?.[key];
    return typeof raw === 'number' && Number.isFinite(raw) ? raw : undefined;
  };
  const change = (key: string) => percentChange(row?.[key], previous?.[key]) ?? '—';

  type Line = { name: string; value: string; note?: number | string };
  let lines: Line[] = [];
  let noteTitle = '';
  if (s.barData === 'structure') {
    const total = props.series.reduce((sum, p) => sum + (value(p.key) ?? 0), 0);
    noteTitle = 'Доля';
    lines = props.series.map((p) => ({
      name: p.label,
      value: number.format(value(p.key) ?? 0) + ' ' + unit,
      note: total ? Math.round(((value(p.key) ?? 0) / total) * 100) + '%' : '',
    }));
    lines.push({ name: 'Итого', value: number.format(total) + ' ' + unit });
  } else {
    const actual = value('actual');
    const plan = value('plan');
    noteTitle = s.barData === 'monthly' ? 'К прошлому месяцу' : '';
    lines = [
      { name: 'Факт', value: actual == null ? 'нет данных' : number.format(actual) + ' ' + unit, note: change('actual') },
      { name: 'План', value: plan == null ? 'нет данных' : number.format(plan) + ' ' + unit, note: change('plan') },
    ];
    if (actual != null && plan != null) {
      lines.push({
        name: 'Отклонение от плана',
        value: signed.format(actual - plan) + ' ' + unit,
      });
      if (plan !== 0)
        lines.push({
          name: 'Исполнение плана',
          value: Math.round((actual / plan) * 100) + '%',
        });
    }
  }

  // Таблица ДС в виде clean (TableCanvas appearance.variant = 'clean'):
  // без линий, строка 32 px, текст 14 px, шапка 12 px полужирная серая.
  const cell: CSSProperties = {
    height: 32,
    padding: '0 6px',
    fontSize: 14,
  };
  const numeric: CSSProperties = {
    ...cell,
    textAlign: 'right',
    fontVariantNumeric: 'tabular-nums',
    paddingLeft: 16,
    whiteSpace: 'nowrap',
  };
  const head: CSSProperties = {
    height: 33,
    padding: '0 6px',
    fontSize: 12,
    fontWeight: 600,
    color: colors.secondary,
    textAlign: 'left',
    background: 'none',
    border: 'none',
  };

  return (
    <>
      <BarChart
        {...props}
        selectedIndex={focus === 'none' ? undefined : selected}
        onSelect={(_row, index) => setPicked(categoryAt(data, catKey, index))}
      />
      {s.barTable && row && (
        <table
          aria-live="polite"
          style={{
            width: '100%',
            borderCollapse: 'collapse',
            marginTop: 16,
            color: 'var(--ink)',
          }}
        >
          <thead style={{ background: 'none' }}>
            <tr>
              <th style={head}>{String(row[props.categoryKey])}</th>
              <th style={{ ...head, textAlign: 'right' }}>Значение</th>
              {noteTitle && (
                <th style={{ ...head, textAlign: 'right' }}>{noteTitle}</th>
              )}
            </tr>
          </thead>
          <tbody>
            {lines.map((line) => (
              <tr key={line.name}>
                <td style={cell}>{line.name}</td>
                <td style={numeric}>{line.value}</td>
                {noteTitle && (
                  <td
                    style={{
                      ...numeric,
                      color:
                        typeof line.note === 'number'
                          ? line.note >= 0
                            ? colors.positive
                            : colors.negative
                          : undefined,
                    }}
                  >
                    {typeof line.note === 'number'
                      ? signed.format(Math.round(line.note)) + '%'
                      : line.note ?? ''}
                  </td>
                )}
              </tr>
            ))}
          </tbody>
        </table>
      )}
    </>
  );
}
