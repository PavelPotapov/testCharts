import { useEffect, useId, useMemo, useRef, useState, type ReactNode } from 'react';
import { compositionColors } from '../composition-colors.js';
import { normalizeCategories, roundShares } from '../core/composition.js';
import { formatNumber, withUnitText } from '../format.js';
import type { SegmentControl } from '../renderers/segment-button.js';

export interface CompositionCardProps {
  data: readonly { id: string; label: string; value: number; color?: string }[];
  title: string;
  size: 's' | 'm' | 'l';
  unit?: string;
  legend?: false | { position: 'bottom' | 'right' };
  selectedId?: string | null;
  defaultSelectedId?: string | null;
  onSelectionChange?: (id: string | null) => void;
}

const layouts = {
  s: { padding: 14, ring: 100, thickness: 12, bar: 12, valueSize: 27 },
  m: { padding: 18, ring: 128, thickness: 15, bar: 16, valueSize: 33 },
  l: { padding: 22, ring: 158, thickness: 18, bar: 20, valueSize: 40 },
};

const ink = 'var(--text-primary, CanvasText)';
const secondary = 'var(--text-secondary, color-mix(in srgb, CanvasText 65%, transparent))';
const outline = 'var(--outline-solid-primary, color-mix(in srgb, CanvasText 18%, transparent))';
const selectedSurface = 'var(--surface-accent-minor, color-mix(in srgb, #199af0 12%, transparent))';

export function prepareComposition(data: CompositionCardProps['data']) {
  const categories = normalizeCategories(data.map(({ label, ...row }) => ({ ...row, name: label })));
  const shares = roundShares(categories.map(({ value }) => value));
  return categories.map((row, index) => ({
    ...row,
    color: row.color ?? compositionColors[index % compositionColors.length],
    share: shares[index],
  }));
}

type Part = ReturnType<typeof prepareComposition>[number];

export interface CompositionPlotProps {
  parts: Part[];
  controls: ReadonlyMap<string, SegmentControl>;
  selected: Part | undefined;
  layout: (typeof layouts)[keyof typeof layouts];
  width: number;
}

const percent = (part: Part) => part.share ? part.share + '%' : '<1%';
const valueText = (value: number, unit?: string) => withUnitText(formatNumber(value), unit);
const focusRule = '.chart-lab-composition .chart-lab-segment-button:focus-visible{outline:none}' +
  '.chart-lab-composition .chart-lab-segment-button:focus-visible :is(.recharts-sector,.recharts-rectangle)' +
  '{stroke:var(--text-primary,CanvasText);stroke-width:2px;stroke-linejoin:round}';

export function CompositionCard({
  data,
  title,
  size,
  unit,
  legend = { position: 'bottom' },
  selectedId,
  defaultSelectedId = null,
  onSelectionChange,
  renderPlot,
}: CompositionCardProps & { renderPlot: (props: CompositionPlotProps) => ReactNode }) {
  const headingId = useId();
  const box = useRef<HTMLElement>(null);
  const [width, setWidth] = useState(0);
  const [internalId, setInternalId] = useState(defaultSelectedId);
  const parts = useMemo(() => prepareComposition(data), [data]);
  const controlled = selectedId !== undefined;
  const selected = parts.find(({ id }) => id === (controlled ? selectedId : internalId));
  useEffect(() => {
    if (!controlled && internalId !== null && !selected) setInternalId(null);
  }, [controlled, internalId, selected]);
  useEffect(() => {
    const node = box.current;
    if (!node) return;
    const observer = new ResizeObserver(([entry]) => setWidth(entry.contentRect.width));
    observer.observe(node);
    return () => observer.disconnect();
  }, []);

  function pick(id: string) {
    const next = selected?.id === id ? null : id;
    if (!controlled) setInternalId(next);
    onSelectionChange?.(next);
  }

  const layout = layouts[size];
  const right = legend && legend.position === 'right' && width >= 290;
  const legendWidth = right ? Math.floor(width * 0.45) : 0;
  const plotWidth = Math.max(0, Math.floor(width - (right ? legendWidth + 16 : 0)));
  const controls = new Map(parts.map((part) => [
    part.key,
    {
      label: [part.name, valueText(part.value, unit), percent(part)].join(', '),
      pressed: selected?.id === part.id,
      onSelect: () => pick(part.id),
    },
  ]));
  const total = parts.reduce((sum, part) => sum + part.value, 0);

  return (
    <section
      aria-labelledby={headingId}
      className="chart-lab-composition"
      ref={box}
      style={{
        width: '100%',
        boxSizing: 'border-box',
        minWidth: 0,
        padding: layout.padding,
        border: '1px solid ' + outline,
        borderRadius: 16,
        background: 'var(--surface-solid-card, Canvas)',
        color: ink,
        fontVariantNumeric: 'tabular-nums',
      }}
    >
      <style>{focusRule}</style>
      <h3 id={headingId} style={{ margin: '0 0 10px', fontSize: 15, lineHeight: 1.3, overflowWrap: 'anywhere' }}>
        {title}
      </h3>
      {parts.length === 0 ? (
        <p role="status" style={{ color: secondary, margin: '16px 0' }}>Нет данных для отображения</p>
      ) : (
        <>
          <div aria-live="polite" style={{ marginBottom: 14, overflowWrap: 'anywhere' }}>
            <span style={{ display: 'block', fontSize: 13, color: secondary }}>
              {selected?.name ?? 'Всего'}
            </span>
            <strong style={{ fontSize: layout.valueSize, lineHeight: 1.14, letterSpacing: '-0.035em' }}>
              {valueText(selected?.value ?? total, unit)}
            </strong>
            {selected && (
              <span style={{ display: 'block', fontSize: 13, color: secondary }}>
                {percent(selected)} от итога
              </span>
            )}
          </div>
          <div style={{ display: 'flex', flexDirection: right ? 'row' : 'column', alignItems: right ? 'center' : 'stretch', gap: 16 }}>
            <div role="group" aria-label="Диаграмма долей" style={{ display: 'grid', minWidth: 0, justifyItems: 'center', flex: '1 1 0' }}>
              {plotWidth >= 24 && renderPlot({ parts, controls, selected, layout, width: plotWidth })}
            </div>
            {legend && (
              <ul
                aria-label="Легенда"
                style={{
                  listStyle: 'none',
                  margin: 0,
                  padding: 0,
                  minWidth: 0,
                  flex: right ? '0 0 ' + legendWidth + 'px' : undefined,
                }}
              >
                {parts.map((part) => {
                  const control = controls.get(part.key)!;
                  return (
                    <li key={part.key}>
                      <button
                        type="button"
                        aria-pressed={control.pressed}
                        onClick={control.onSelect}
                        style={{
                          display: 'grid',
                          gridTemplateColumns: '8px minmax(0, 1fr) auto',
                          alignItems: 'center',
                          width: '100%',
                          gap: 8,
                          padding: '5px 6px',
                          border: 0,
                          borderRadius: 6,
                          background: control.pressed ? selectedSurface : 'transparent',
                          color: ink,
                          font: 'inherit',
                          fontSize: 13,
                          lineHeight: 1.3,
                          textAlign: 'left',
                          cursor: 'pointer',
                        }}
                      >
                        <span aria-hidden="true" style={{ width: 8, height: 8, borderRadius: 3, background: part.color }} />
                        <span style={{ overflowWrap: 'anywhere' }}>{part.name}</span>
                        <span style={{ color: secondary }}>{percent(part)}</span>
                      </button>
                    </li>
                  );
                })}
              </ul>
            )}
          </div>
        </>
      )}
    </section>
  );
}
