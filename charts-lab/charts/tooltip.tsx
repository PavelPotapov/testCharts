import type { CSSProperties, ReactNode } from 'react';
import { useRechartsTheme, type TooltipContentProps } from 'recharts';
import { formatNumber, formatSigned } from './format.js';
import { periodTitle } from './format.js';

export interface TooltipOptions {
  unit: string;
  compare?: [actualKey: string, planKey: string];
  /** Заголовок по подписи категории. По умолчанию месяц полностью с большой буквы («ноя» в «Ноябрь»), остальное как есть */
  title?: (category: string) => string;
}

// Атом Tooltip дизайн-системы, размер M (решение дизайнера 30.11: подсказка только этим атомом).
// Инверсная поверхность (тёмная в светлой теме, светлая в тёмной), отступы 11 и 14,
// высота от 40, скругление 10, шрифт Body S 14/18, тень атома, хвостик 20 на 8
export const tooltipAtom = {
  surface: 'var(--inverse-surface-solid-card-brightness, #111C22)',
  text: 'var(--inverse-text-primary, #F2F5F8F5)',
  secondary: 'var(--inverse-text-secondary, #D5DFE69E)',
  style: {
    boxSizing: 'border-box',
    minHeight: 40,
    padding: '11px 14px',
    borderRadius: 10,
    fontSize: 14,
    lineHeight: '18px',
    letterSpacing: '-0.02em',
    boxShadow: '0 4px 12px rgb(0 0 0 / 16%), 0 1px 4px rgb(0 0 0 / 8%)',
  } satisfies CSSProperties,
};

// Числа по редполитике ДС, правила в format.ts. Единица ряда бывает
// не строкой (ReactNode у Recharts), поэтому склейка здесь своя.
const withUnit = (text: string, unit?: ReactNode) =>
  unit == null || unit === '' || typeof unit === 'boolean' ? (
    text
  ) : typeof unit === 'string' && unit.startsWith('%') ? (
    text + unit
  ) : (
    <>
      {text}
      {' '}
      {unit}
    </>
  );

/** Хвостик атома снизу по центру, смотрит на точку или столбец */
function Tail({ color }: { color: string }) {
  return (
    <svg
      width={20}
      height={8}
      viewBox="0 11.83 20 8"
      aria-hidden="true"
      style={{ display: 'block', margin: '-0.5px auto 0' }}
    >
      <path d="m0.17,11.83l20,0c-5.52,0 -10,3.59 -10,8c0,-4.41 -4.48,-8 -10,-8z" fill={color} />
    </svg>
  );
}

export function ChartTooltip({
  active,
  label,
  payload,
  accessibilityLayer,
  options,
  categoryKey,
  fallbackColor,
  tail = false,
}: TooltipContentProps & {
  options?: TooltipOptions;
  categoryKey?: string;
  fallbackColor?: string;
  /** Хвостик снизу: у подсказки над точкой или столбцом */
  tail?: boolean;
}) {
  const theme = useRechartsTheme();
  const items = payload.filter(
    (item) => item.type !== 'none' && item.value != null && !item.hide
  );
  if (!active || !items.length) return null;
  const valueOf = (key: string) =>
    items.find((item) => item.dataKey === key)?.value;
  const actual = options?.compare && valueOf(options.compare[0]);
  const plan = options?.compare && valueOf(options.compare[1]);
  // Тема может задать свой фон и цвет (настройка лаборатории «Фон карточки подсказки»)
  const look: CSSProperties = {
    background: tooltipAtom.surface,
    color: tooltipAtom.text,
    ...tooltipAtom.style,
    ...theme?.tooltip?.contentStyle,
    // С хвостиком тень общая на рамку и хвостик, её даёт обёртка
    ...(tail && { boxShadow: 'none' }),
  };
  const title =
    label == null || label === ''
      ? ''
      : options?.title
      ? options.title(String(label))
      : periodTitle(label);
  // Один ряд под заголовком: только число, как в атоме. Без заголовка (у секторов, воронки
  // и дерева Recharts его не передаёт) и у нескольких рядов: точка цвета, название, число
  const single = items.length === 1 && !options?.compare && title !== '';
  const box = (
    <div
      className="chart-tooltip"
      role={accessibilityLayer ? 'status' : undefined}
      aria-atomic={accessibilityLayer || undefined}
      style={{
        maxWidth: 'min(280px, 75vw)',
        pointerEvents: 'none',
        ...look,
      }}
    >
      {title && <div style={{ fontWeight: 600 }}>{title}</div>}
      {items.map((item, index) => {
        const row = item.payload;
        const color =
          (categoryKey && row?.color) ||
          fallbackColor ||
          item.color ||
          item.fill ||
          item.stroke ||
          'currentColor';
        const name = (categoryKey && row?.[categoryKey]) ?? item.name;
        const value = Array.isArray(item.value)
          ? item.value.join('–')
          : typeof item.value === 'number'
          ? formatNumber(item.value)
          : item.value;
        // Единица ряда важнее общей: у процента на второй оси своя единица.
        const unit = item.unit || options?.unit;
        const key = item.graphicalItemId + '-' + String(item.dataKey) + '-' + index;
        if (single)
          return (
            <div key={key} style={{ fontVariantNumeric: 'tabular-nums' }}>
              {withUnit(String(value), unit)}
            </div>
          );
        return (
          <div
            key={key}
            style={{
              display: 'grid',
              gridTemplateColumns: '8px 1fr auto',
              gap: 8,
              alignItems: 'center',
            }}
          >
            <span
              className="chart-tooltip-dot"
              aria-hidden="true"
              style={{ width: 8, height: 8, borderRadius: '50%', background: color }}
            />
            <span style={{ color: tooltipAtom.secondary }}>
              {name ?? item.dataKey?.toString()}
            </span>
            <span style={{ fontVariantNumeric: 'tabular-nums' }}>
              {withUnit(String(value), unit)}
            </span>
          </div>
        );
      })}
      {options?.compare && (
        <div
          style={{
            display: 'flex',
            justifyContent: 'space-between',
            gap: 12,
          }}
        >
          <span style={{ color: tooltipAtom.secondary }}>Отклонение от плана</span>
          <span style={{ fontVariantNumeric: 'tabular-nums' }}>
            {typeof actual === 'number' && typeof plan === 'number'
              ? withUnit(formatSigned(actual - plan), options.unit)
              : 'нет данных'}
          </span>
        </div>
      )}
    </div>
  );
  if (!tail) return box;
  return (
    <div style={{ filter: 'drop-shadow(0 4px 6px rgb(0 0 0 / 16%)) drop-shadow(0 1px 2px rgb(0 0 0 / 8%))' }}>
      {box}
      <Tail color={String(look.background ?? tooltipAtom.surface)} />
    </div>
  );
}
