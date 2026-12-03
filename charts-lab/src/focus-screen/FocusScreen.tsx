import { useLayoutEffect, useRef, useState, type CSSProperties, type ReactNode } from 'react';
import { KpiCard, type KpiCardProps } from '@chart-lab/charts/kpi';
import type { ThemeName } from '@chart-lab/charts/theme';
import './focus-screen.css';

// Экран «В фокусе»: сетка виджетов рабочего стола, заголовок и кнопки над ней.
// Сетка как в кадре Pixso: колонки по 240, зазор 12, широкий виджет M в две колонки, L два на два.
// Для сравнения с гайдом ячейка 250 и зазор 10, тогда карточки лаборатории стоят в своём размере.
// Колонок столько, сколько влезает по ширине, от двух (широкому виджету нужны две) до четырёх.
// Когда две колонки шире окна, прокручивается только сетка.
// Экран только раскладывает карточки: данные и вид каждой приходят в списке widgets

export type FocusSlotSize = 's' | 'm' | 'l';
export type FocusCell = 240 | 250;

/** Карточка с числом в ячейке S: свойства KpiCard без темы и ширины, их задаёт экран. */
export type FocusKpi = Omit<KpiCardProps, 'theme' | 'width'>;

export type FocusWidget =
  /** Карточка графика, нарисованная под размер лаборатории: S 250 на 250, M 510 на 250, L 510 на 510.
   * В сетке 240 уменьшается целиком, пропорции и подписи те же. */
  | { key: string; size: FocusSlotSize; card: ReactNode }
  /** Одна карточка с числом на всю ячейку S. */
  | { key: string; kpi: FocusKpi }
  /** Две компактные карточки с числами одинаковой высоты в одной ячейке S. */
  | { key: string; kpis: [FocusKpi, FocusKpi] };

export interface FocusScreenProps {
  theme: ThemeName;
  widgets: FocusWidget[];
  /** Заголовок над сеткой, по умолчанию «В фокусе». */
  title?: string;
  /** Ячейка 240 и зазор 12 как в Pixso или 250 и зазор 10 как в гайде. По умолчанию 240. */
  cell?: FocusCell;
  /** Порядок карточек по ширине контейнера. Ключи вне списка идут следом. */
  orderByColumns?: Partial<Record<2 | 3 | 4, readonly string[]>>;
  /** Кнопки настройки и «Добавить виджет» справа от заголовка, по умолчанию есть. */
  tools?: boolean;
  onAdd?: () => void;
  onTune?: () => void;
}

/** Размер карточек графиков в лаборатории */
const labSize: Record<FocusSlotSize, [number, number]> = { s: [250, 250], m: [510, 250], l: [510, 510] };
const span: Record<FocusSlotSize, [number, number]> = { s: [1, 1], m: [2, 1], l: [2, 2] };

const sizeOf = (w: FocusWidget): FocusSlotSize => ('size' in w ? w.size : 's');

function TuneIcon() {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" aria-hidden="true">
      <path d="M4 8h10M18 8h2M4 16h2M10 16h10" />
      <circle cx="16" cy="8" r="2" />
      <circle cx="8" cy="16" r="2" />
    </svg>
  );
}

function Slot({ widget, theme, cell, gap }: { widget: FocusWidget; theme: ThemeName; cell: number; gap: number }) {
  const size = sizeOf(widget);
  const [cols, rows] = span[size];
  const w = cols * cell + (cols - 1) * gap;
  const h = rows * cell + (rows - 1) * gap;
  const style: CSSProperties = { gridColumn: `span ${cols}`, gridRow: `span ${rows}` };
  let body: ReactNode;
  if ('card' in widget) {
    const [lw, lh] = labSize[size];
    const k = [w / lw, h / lh];
    body = (
      <div
        className="focus-screen-fit"
        style={{ width: lw, height: lh, transform: k[0] === 1 && k[1] === 1 ? undefined : `scale(${k[0].toFixed(4)}, ${k[1].toFixed(4)})` }}
      >
        {widget.card}
      </div>
    );
  } else if ('kpi' in widget) {
    body = (
      <div className="focus-screen-kpi">
        <KpiCard {...widget.kpi} theme={theme} width={cell} />
      </div>
    );
  } else {
    body = (
      <div className="focus-screen-stack">
        {widget.kpis.map((p, i) => (
          <div key={i} className="focus-screen-kpi">
            <KpiCard {...p} theme={theme} width={cell} />
          </div>
        ))}
      </div>
    );
  }
  return (
    <div className="focus-screen-slot" style={style}>
      {body}
    </div>
  );
}

export function FocusScreen({ theme, widgets, title = 'В фокусе', cell = 240, orderByColumns, tools = true, onAdd, onTune }: FocusScreenProps) {
  const gap = cell === 250 ? 10 : 12;
  const ref = useRef<HTMLElement>(null);
  const [width, setWidth] = useState<number>();
  const cols = width === undefined || width >= 4 * cell + 3 * gap ? 4 : width >= 3 * cell + 2 * gap ? 3 : 2;
  const order = orderByColumns?.[cols];
  const positions = new Map(order?.map((key, index) => [key, index]));
  const orderedWidgets = order ? [...widgets].sort(
    (left, right) => (positions.get(left.key) ?? order.length) - (positions.get(right.key) ?? order.length),
  ) : widgets;
  const narrow = width !== undefined && width < 2 * cell + gap;
  useLayoutEffect(() => {
    const el = ref.current;
    if (!el) return;
    const update = () => setWidth(el.clientWidth);
    update();
    const ro = new ResizeObserver(update);
    ro.observe(el);
    return () => ro.disconnect();
  }, []);
  const vars = {
    '--focus-cell': cell + 'px',
    '--focus-gap': gap + 'px',
    '--focus-cols': cols,
  } as CSSProperties;
  return (
    <section ref={ref} className={'focus-screen' + (theme === 'dark' ? ' dark' : '') + (narrow ? ' narrow' : '')} style={vars} aria-label={title}>
      <div className="focus-screen-in">
        <div className="focus-screen-head">
          <h2>{title}</h2>
          {tools && (
            <span className="focus-screen-tools">
              <button type="button" className="round" aria-label="Настроить" onClick={onTune}>
                <TuneIcon />
              </button>
              <span className="vdiv" />
              <button type="button" className="add" onClick={onAdd}>
                Добавить виджет
              </button>
            </span>
          )}
        </div>
        <div
          className="focus-screen-grid"
          role={narrow ? 'region' : undefined}
          aria-label={narrow ? 'Сетка виджетов' : undefined}
          tabIndex={narrow ? 0 : undefined}
        >
          {orderedWidgets.map((w) => (
            <Slot key={w.key} widget={w} theme={theme} cell={cell} gap={gap} />
          ))}
        </div>
      </div>
    </section>
  );
}
