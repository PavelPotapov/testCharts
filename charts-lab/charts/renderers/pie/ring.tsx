import { createContext, memo, useContext, useState, type ReactElement, type ReactNode } from 'react';
import { Pie, PieChart, Sector, type PieLabelRenderProps, type PieSectorShapeProps } from 'recharts';
import { animation, type Motion } from '../../shared.js';
import { SegmentButton, type SegmentControl } from '../segment-button.js';

interface RingRendererProps {
  size: number;
  r: number;
  th: number;
  values: number[];
  keys: string[];
  fills: string[];
  spacing: number;
  cornerRadius: number;
  motion?: Motion;
  label?: (props: PieLabelRenderProps) => ReactElement;
  on?: {
    enter: (i: number) => void;
    leave: () => void;
    pick: (i: number) => void;
  };
  controls?: ReadonlyMap<string, SegmentControl>;
  children?: ReactNode;
}

const RingPresentation = createContext<Pick<RingRendererProps, 'fills' | 'controls'>>({ fills: [] });

function PaintShape(sector: PieSectorShapeProps) {
  const { fills } = useContext(RingPresentation);
  return <Sector {...sector} fill={fills[sector.index]} />;
}

function HitShape({ payload, ...sector }: PieSectorShapeProps) {
  const { controls } = useContext(RingPresentation);
  const key = (payload as { key?: string } | undefined)?.key;
  const control = key === undefined ? undefined : controls?.get(key);
  return control ? (
    <SegmentButton {...control}>
      <Sector {...sector} />
    </SegmentButton>
  ) : <Sector {...sector} />;
}

type SectorWithKey = PieSectorShapeProps & { key?: unknown };
const paintShape = ({ key: _key, ...props }: SectorWithKey) => <PaintShape {...props} />;
const hitShape = ({ key: _key, ...props }: SectorWithKey) => <HitShape {...props} />;

// Recharts обновляет ключ анимации при новых свойствах Pie даже без анимации.
// Цвет и aria-pressed идут в фигуры через контекст, чтобы сохранялся фокус.
const RingChart = memo(function RingChart({
  size,
  r,
  th,
  values,
  keys,
  fills,
  spacing,
  cornerRadius,
  motion,
  label,
  on,
  interactive,
  children,
}: Omit<RingRendererProps, 'controls' | 'fills'> & { interactive: boolean; fills?: string[] }) {
  const [entered, setEntered] = useState(false);
  const n = values.length;
  const inner = r - th;
  const requestedPad = n > 1 ? ((spacing / (r - th / 2)) * 180) / Math.PI : 0;
  const pad = interactive ? Math.min(requestedPad, 180 / n) : requestedPad;
  const total = values.reduce((sum, value) => sum + value, 0);
  const real = 360 - n * pad;
  const parts = values.map((value, i) => ({ key: keys[i], value, fill: fills?.[i] }));
  const hits = values.map((value, i) => ({ key: keys[i], value: (value / total) * real + pad }));
  const motionProps = animation(motion);

  return (
    <div style={{ width: size, height: size, flex: 'none', position: 'relative', zIndex: 1 }}>
      <PieChart
        width={size}
        height={size}
        accessibilityLayer={interactive ? false : undefined}
        margin={{ top: 0, right: 0, bottom: 0, left: 0 }}
      >
        <Pie
          data={parts}
          dataKey="value"
          nameKey="key"
          cx={size / 2}
          cy={size / 2}
          innerRadius={inner}
          outerRadius={r}
          startAngle={90 - pad / 2}
          endAngle={90 - pad / 2 - 360}
          paddingAngle={pad}
          cornerRadius={Math.min(cornerRadius, th / 2)}
          stroke="none"
          label={label ?? false}
          shape={interactive ? paintShape : undefined}
          labelLine={false}
          tooltipType="none"
          legendType="none"
          rootTabIndex={-1}
          {...motionProps}
          isAnimationActive={entered ? false : motionProps.isAnimationActive}
          onAnimationEnd={() => setEntered(true)}
        >
          {children}
        </Pie>
        {/* Прозрачный Pie задаёт непрерывные зоны выбора вдоль кольца. */}
        <Pie
          data={hits}
          dataKey="value"
          nameKey="key"
          cx={size / 2}
          cy={size / 2}
          innerRadius={Math.max(1, inner - 3)}
          outerRadius={r + 3}
          startAngle={90}
          endAngle={-270}
          paddingAngle={0}
          fill="transparent"
          stroke="none"
          label={false}
          labelLine={false}
          tooltipType="none"
          legendType="none"
          rootTabIndex={-1}
          isAnimationActive={false}
          shape={interactive ? hitShape : undefined}
          style={{ cursor: 'pointer' }}
          onMouseEnter={on && ((_, i) => on.enter(i))}
          onMouseLeave={on?.leave}
          onClick={on && ((_, i) => on.pick(i))}
        />
      </PieChart>
    </div>
  );
});

export function RingRenderer({ fills, controls, ...geometry }: RingRendererProps) {
  return (
    <RingPresentation.Provider value={{ fills, controls }}>
      <RingChart {...geometry} fills={controls ? undefined : fills} interactive={controls !== undefined} />
    </RingPresentation.Provider>
  );
}
