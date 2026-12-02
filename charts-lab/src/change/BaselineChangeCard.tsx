import { useMemo, useState } from 'react';
import { formatNumber, formatSigned, periodTitle, shortMonthLabel } from '@chart-lab/charts/format';
import { LineChart, type LineChartProps } from '@chart-lab/charts/line';
import type { ThemeName } from '@chart-lab/charts/theme';
import { buildBaselineChangeRows, compareToJanuary, type BaselineMonth } from '../../charts/core/baseline-change.js';
import { lineCardChartProps, type LineCardAppearance } from '../line/appearance';
import { Big, Layout, NB, T, Tone, capStyle, pctText, smallStyle, type LineCardSize } from '../line/card';

export interface BaselineChangeData {
  title: string;
  shortTitle?: string;
  year: number;
  unit: string;
  label: string;
  /** Календарные месяцы 1–12. Пропущенный месяц равнозначен значению null. */
  months: readonly BaselineMonth[];
}

export interface BaselineChangeCardProps {
  data: BaselineChangeData;
  theme: ThemeName;
  size?: LineCardSize;
  /** Конец отчётного окна, 1–12. По умолчанию последний переданный календарный месяц. */
  currentMonth?: number;
  appearance?: Partial<LineCardAppearance>;
  motion?: boolean;
}

export function BaselineChangeCard({ data, theme, size = 's', currentMonth, appearance, motion }: BaselineChangeCardProps) {
  const { year, title, shortTitle, unit, label, months } = data;
  const rows = useMemo(() => buildBaselineChangeRows(months, currentMonth).map(({ month, value }) => ({
    month: shortMonthLabel(month),
    value,
  })), [months, currentMonth]);
  const series = useMemo<LineChartProps['series']>(() => [{ key: 'value', label, color: T.accent }], [label]);

  const currentIndex = rows.length - 1;
  const [pick, setPick] = useState<{ year: number; hovered?: number; pinned?: number }>({ year });
  const active = pick.year === year ? pick : { year };
  const withinWindow = (index?: number) => index !== undefined && index <= currentIndex ? index : undefined;
  const hovered = withinWindow(active.hovered);
  const pinned = withinWindow(active.pinned);
  // Сброс сразу при смене года или окна, чтобы старый выбор не вернулся при расширении.
  if (pick.year !== year || pick.hovered !== hovered || pick.pinned !== pinned) setPick({ year, hovered, pinned });

  const selectedIndex = hovered ?? pinned ?? currentIndex;
  const selected = rows[selectedIndex];
  const january = rows[0]?.value ?? null;
  const value = selected?.value ?? null;
  const hasValues = rows.some((row) => row.value !== null);
  const month = hasValues && selected ? periodTitle(selected.month) : undefined;
  const num = value === null ? '—' : formatNumber(value);
  const numUnit = value === null ? undefined : unit;
  const { delta, percent } = compareToJanuary(value, january);
  const color = delta === null ? undefined : delta >= 0 ? T.green : T.red;
  const status = !hasValues ? 'Нет данных'
    : value === null ? 'Нет значения'
    : january === null ? 'Нет данных за январь'
    : 'Сравнение недоступно';
  const comparison = (change: number, withUnit: boolean) => (
    <Tone value={change}>{formatSigned(change)}{withUnit && unit && ` ${unit}`} к{NB}январю</Tone>
  );
  const direction = delta === 0 ? 'без изменений'
    : delta !== null && percent !== null ? `${delta > 0 ? 'рост' : 'спад'}${NB}${pctText(Math.abs(percent))}`
    : undefined;

  return (
    <Layout
      solidBackground
      size={size}
      year={year}
      theme={theme}
      title={title}
      short={shortTitle}
      color={color}
      chart={(height) => hasValues ? (
        <LineChart
          title={title}
          data={rows}
          categoryKey="month"
          series={series}
          height={height}
          {...lineCardChartProps(theme, appearance, motion)}
          currentIndex={currentIndex}
          selectedIndex={selectedIndex}
          onHover={(index) => setPick((previous) => ({ ...previous, hovered: index }))}
          onSelect={(_row, index) => setPick((previous) => ({ ...previous, pinned: index }))}
          selectedMark="dot"
          isolatedDots
          valuePad={[0.35, 0.08]}
          baseline={january === null ? undefined : { value: january, label: `Уровень января, ${formatNumber(january)}`, up: T.green, down: T.red }}
        />
      ) : <div style={{ height }} />}
      num={num}
      unit={numUnit}
      cap={<>{month && `${month} · `}{delta === null ? status : comparison(delta, false)}</>}
      side={
        <>
          {month && <div style={capStyle}>{month} {year}</div>}
          <Big value={num} unit={numUnit} size={40} />
          <div style={capStyle}>{delta === null ? status : comparison(delta, true)}</div>
          {delta !== null && january !== null && (
            <div style={smallStyle}>
              в{NB}январе {formatNumber(january)}{direction && `, ${direction}`}
            </div>
          )}
        </>
      }
    />
  );
}
