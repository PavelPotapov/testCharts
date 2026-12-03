import { useMemo } from 'react';
import { formatNumber, formatSigned, periodTitle, shortMonthLabel } from '@chart-lab/charts/format';
import { LineChart, type LineChartProps } from '@chart-lab/charts/line';
import type { ThemeName } from '@chart-lab/charts/theme';
import { buildCalendarWindow, calendarDelta, type CalendarMonth } from '../../charts/core/calendar-window.js';
import { lineCardChartProps, type LineCardAppearance } from '../line/appearance';
import { Big, Layout, LineCardState, NB, T, capStyle, smallStyle, type LineCardSize } from '../line/card';
import type { ChartLoadProps } from '#chart-card-state';
import { useReportMonth } from '../line/useReportMonth';

export interface RangeScaleData {
  title: string;
  shortTitle?: string;
  year: number;
  label: string;
  unit: string;
  /** Календарные месяцы 1–12. Пропущенный месяц равнозначен значению null. */
  months: readonly CalendarMonth[];
}

export interface RangeScaleCardProps extends ChartLoadProps {
  data: RangeScaleData;
  theme: ThemeName;
  size?: LineCardSize;
  cardRadius?: number;
  /** Конец отчётного окна, 1–12. По умолчанию последний переданный календарный месяц. */
  currentMonth?: number;
  appearance?: Partial<LineCardAppearance>;
  motion?: boolean;
}

export function RangeScaleCard({ loadState = 'ready', onRetry, ...props }: RangeScaleCardProps) {
  if (loadState === 'ready') return <ReadyRangeScaleCard {...props} />;
  const { data, theme, size, cardRadius } = props;
  return <LineCardState title={data.title} shortTitle={data.shortTitle} year={data.year} theme={theme} size={size} cardRadius={cardRadius} loadState={loadState} onRetry={onRetry} />;
}

function ReadyRangeScaleCard({ data, theme, size = 's', cardRadius, currentMonth, appearance, motion }: RangeScaleCardProps) {
  const { title, shortTitle, year, label, unit, months } = data;
  const { rows, currentIndex, hasValues } = useMemo(() => {
    const calendar = buildCalendarWindow(months, currentMonth);
    return {
      currentIndex: calendar.currentIndex,
      hasValues: calendar.rows.some(({ value }) => value !== null),
      rows: calendar.rows.map(({ month, value }) => ({ month: shortMonthLabel(month), value })),
    };
  }, [months, currentMonth]);
  const series = useMemo<LineChartProps['series']>(() => [{ key: 'value', label, color: T.accent }], [label]);

  const { selectedIndex, onHover, onSelect } = useReportMonth(year, currentIndex);
  const selected = rows[selectedIndex];
  const month = selected ? periodTitle(selected.month) : undefined;
  const value = selected?.value ?? null;
  const previous = rows[selectedIndex - 1]?.value ?? null;
  const january = rows[0].value;
  const monthlyDelta = calendarDelta(value, previous);
  const januaryDelta = calendarDelta(value, january);

  const num = value === null ? '—' : formatNumber(value);
  const numUnit = value === null ? undefined : unit;
  const monthlyChange = !hasValues ? 'Нет данных'
    : value === null ? 'Нет значения'
    : selectedIndex === 0 ? 'Нет данных за декабрь'
    : previous === null ? 'Нет данных за прошлый месяц'
    : monthlyDelta === null ? 'Изменение за месяц недоступно'
    : `${formatSigned(monthlyDelta)} за${NB}месяц`;
  const januaryChange = value === null ? undefined
    : january === null ? 'Нет данных за январь'
    : januaryDelta === null ? 'Изменение с января недоступно'
    : `${formatSigned(januaryDelta)} с${NB}января`;

  return (
    <Layout
      solidBackground
      size={size}
      cardRadius={cardRadius}
      year={year}
      theme={theme}
      title={title}
      short={shortTitle}
      chart={(height) => (
        <LineChart
          title={title}
          data={rows}
          categoryKey="month"
          series={series}
          height={height}
          {...lineCardChartProps(theme, appearance, motion)}
          currentIndex={currentIndex}
          selectedIndex={selectedIndex}
          selectFuturePeriods={false}
          onHover={onHover}
          onSelect={onSelect}
          selectedMark="dot"
          isolatedDots
          valuePad={[0.45, 0.1]}
          rangeLines
        />
      )}
      num={num}
      unit={numUnit}
      cap={<>{month && `${month} · `}{monthlyChange}</>}
      side={
        <>
          {month && <div style={capStyle}>{month} {year}</div>}
          <Big value={num} unit={numUnit} size={32} />
          <div style={capStyle}>{monthlyChange}</div>
          {januaryChange && <div style={smallStyle}>{januaryChange}</div>}
        </>
      }
    />
  );
}
