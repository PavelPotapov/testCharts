import { useState, type CSSProperties, type ReactNode } from 'react';
import {
  SharesBar,
  SharesColumns,
  SharesList,
  SharesMosaic,
  formatShare,
  prepareShares,
  type ShareInput,
  type ShareOrder,
  type SharePart,
} from '@chart-lab/charts/shares';
import { chartThemes, type ThemeName } from '@chart-lab/charts/theme';
import { formatNumber } from '@chart-lab/charts/format';

// Пять вариантов долей, выбранных дизайнером 29.11 по эскизам «Доли полосой»
// (Графики/Варианты 28.11). Здесь те же карточки на Recharts: полоса и столбики через BarChart,
// список через BarChart с подписями LabelList, мозаика через Treemap.
// Карточка как у карточек с числами и «Фокуса» столбцов: 250 и 510 на 250, скругление 20,
// отступ 16, чип периода, отсвет в углу, круглая кнопка со стрелкой справа внизу.

export type DataKind = 'expenses' | 'statuses';
export type Palette = 'focus' | 'tones' | 'sdds';
export interface Look {
  theme: ThemeName;
  data: DataKind;
  parts: number;
  palette: Palette;
  digits: 0 | 1;
  thick: number;
  gap: number;
  round: number;
  glow: number;
}
export const initialLook: Look = {
  theme: 'light',
  data: 'expenses',
  parts: 5,
  palette: 'sdds',
  digits: 0,
  thick: 10,
  gap: 3,
  round: 1,
  glow: 0.35,
};
export const dataKinds: [DataKind, string, string][] = [
  ['expenses', 'Статьи расходов', 'Семь статей, крупные первыми, мелкие в «Прочем»'],
  ['statuses', 'Статусы инициатив', 'Пять статусов цветом смысла, свой порядок'],
];
export const palettes: [Palette, string, string][] = [
  ['focus', 'Фокус', 'Всё серое, выбранная часть акцентом'],
  ['tones', 'Тона', 'Тона акцента от тёмного к светлому'],
  ['sdds', 'Цвета SDDS', 'Каждая часть своим цветом данных, при выборе остальные приглушённо'],
];

// Выдуманные данные, те же, что в эскизах
type Tone = 'positive' | 'warning' | 'accent' | 'gray' | 'negative';
interface Dataset {
  title: string;
  short: string;
  unit: string;
  count?: [string, string, string];
  whole: string;
  note: (parts: SharePart[], digits: 0 | 1) => ReactNode;
  order: ShareOrder;
  parts: (ShareInput & { tone?: Tone })[];
}
const statusColor: Record<Tone, string> = {
  positive: 'var(--data-green, #24B23E)',
  warning: 'var(--data-yellow-dark)',
  accent: 'var(--data-blue, #199AF0)',
  gray: 'var(--data-gray, #8A959D)',
  negative: 'var(--data-red)',
};
const statusText: Record<Tone, string> = {
  positive: 'var(--text-positive, #24B23E)',
  warning: 'var(--text-warning)',
  accent: 'var(--text-accent, #0B7ECB)',
  gray: 'var(--text-secondary, #485056B0)',
  negative: 'var(--text-negative)',
};
const datasets: Record<DataKind, Dataset> = {
  expenses: {
    title: 'Расходы по статьям',
    short: 'Расходы',
    unit: 'млн ₽',
    whole: 'всех расходов',
    note: () => '+30 млн ₽ к 2025',
    order: 'desc',
    parts: [
      { name: 'Оплата труда', value: 179 },
      { name: 'ИТ', value: 90 },
      { name: 'Аренда', value: 50 },
      { name: 'Маркетинг', value: 48 },
      { name: 'Обучение', value: 12 },
      { name: 'Связь', value: 9 },
      { name: 'Командировки', value: 6 },
    ],
  },
  statuses: {
    title: 'Инициативы по статусам',
    short: 'Инициативы',
    unit: '',
    count: ['инициатива', 'инициативы', 'инициатив'],
    whole: 'всех инициатив',
    note: (parts, digits) => (
      <>
        <b style={{ color: statusText.positive }}>{formatShare(parts[0].share, digits)}</b> согласовано
      </>
    ),
    order: 'given',
    parts: [
      { name: 'Согласовано', value: 143, tone: 'positive', color: statusColor.positive },
      { name: 'На согласовании', value: 65, tone: 'warning', color: statusColor.warning },
      { name: 'На доработке', value: 85, tone: 'accent', color: statusColor.accent },
      { name: 'Черновик', value: 54, tone: 'gray', color: statusColor.gray },
      { name: 'Отклонено', value: 32, tone: 'negative', color: statusColor.negative },
    ],
  },
};

// ?motion=0 в адресе: без анимации, чтобы проверить готовый вид в скрытом окне браузера
const motionOff = new URLSearchParams(window.location.search).get('motion') === '0';
const motion = { enabled: !motionOff, duration: 700 };

const sum = (values: number[]) => values.reduce((a, b) => a + b, 0);
function plural(n: number, [one, few, many]: [string, string, string]) {
  const a = n % 10;
  const b = n % 100;
  if (a === 1 && b !== 11) return one;
  if (a >= 2 && a <= 4 && (b < 12 || b > 14)) return few;
  return many;
}

/* ---------- Цвет: только токены SDDS ---------- */
const accent = 'var(--data-blue, #199AF0)';
const track = 'var(--surface-transparent-secondary, #ADB9C238)';
const onDark = 'var(--on-dark-text-primary, #FFFFFF)';
const onLight = 'var(--on-light-text-primary)';
const ink = 'var(--text-primary, #13181BF5)';
// Приглушаем прозрачностью, а не смесью с фоном: карточка полупрозрачная, в тёмной теме смесь с фоном почти чёрная
const blend = (color: string, p: number) => `color-mix(in oklch, ${color} ${p}%, transparent)`;
const TONES = [100, 74, 56, 42, 32, 24];
type Mode = Palette | 'soft';
/** Цвет части по выбранной палитре. soft: цвета SDDS, яркая только выбранная */
function paint(parts: SharePart[], mode: Mode, active: string | null): SharePart[] {
  const focus = active ?? parts[0]?.key;
  return parts.map((p, i) => {
    const base = p.color;
    let color = base;
    if (mode === 'focus') color = p.key === focus ? accent : track;
    else if (mode === 'tones') color = p.members ? 'var(--data-gray-minor)' : blend(accent, TONES[Math.min(i, 5)]);
    // Цвета SDDS: ничего не выбрано, все своими цветами; выбрана часть, остальные приглушённо своими цветами, не серым
    else if (mode === 'soft' || mode === 'sdds') color = active == null || p.key === active ? base : blend(base, 34);
    return { ...p, color };
  });
}
/** Цвет текста на залитой плитке мозаики */
function inkOn(parts: SharePart[], mode: Mode, active: string | null, statuses: boolean) {
  const focus = active ?? parts[0]?.key;
  return (p: SharePart) => {
    const i = parts.findIndex((q) => q.key === p.key);
    if (mode === 'focus') return p.key === focus ? onDark : ink;
    if (mode === 'tones') return !p.members && TONES[Math.min(i, 5)] >= 74 ? onDark : ink;
    if ((mode === 'soft' || mode === 'sdds') && active != null && p.key !== active) return ink;
    if (statuses) return p.name === 'На согласовании' ? onLight : onDark;
    return !p.members && [2, 3, 6].includes(i) ? onLight : onDark;
  };
}

/* ---------- Данные карточки ---------- */
interface Prepared {
  d: Dataset;
  parts: SharePart[];
  total: number;
  statuses: boolean;
  title: (wide: boolean) => string;
  unitOf: (n: number) => string;
  partUnit: string;
  toneOf: (key: string) => Tone;
}
function prepare(look: Look): Prepared {
  const d = datasets[look.data];
  const statuses = look.data === 'statuses';
  const parts = prepareShares(d.parts, { maxParts: statuses ? 9 : look.parts, order: d.order, digits: look.digits });
  const total = sum(parts.map((p) => p.value));
  return {
    d,
    parts,
    total,
    statuses,
    title: (wide) => (wide ? d.title : d.short),
    unitOf: (n) => (d.count ? plural(n, d.count) : d.unit),
    partUnit: statuses ? 'из ' + formatNumber(total) : d.unit,
    toneOf: (key) => d.parts.find((p) => p.name === key)?.tone ?? 'accent',
  };
}
const shareText = (P: Prepared, part: SharePart, digits: 0 | 1) => (
  <b style={{ color: P.statuses ? statusText[P.toneOf(part.key)] : 'var(--text-accent, #0B7ECB)' }}>{formatShare(part.share, digits)}</b>
);

/* ---------- Кусочки карточки ---------- */
function Card({ look, wide, title, children, onClick }: { look: Look; wide: boolean; title: string; children: ReactNode; onClick?: () => void }) {
  const style = { width: wide ? 510 : 250, height: 250, '--glow': Math.round(look.glow * 26) + '%' } as CSSProperties;
  return (
    <article className="sv-card" style={style} onClick={onClick}>
      <header className="sv-head">
        <h3>{title}</h3>
        <span className="sv-period">
          2026
          <svg width="10" height="10" viewBox="0 0 10 10" aria-hidden="true">
            <path d="M2 3.5 5 6.5 8 3.5" fill="none" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" />
          </svg>
        </span>
      </header>
      <div className="sv-body" style={wide ? undefined : undefined}>
        {children}
      </div>
    </article>
  );
}
const Open = () => (
  <span className="sv-open" aria-hidden="true">
    <svg width="14" height="14" viewBox="0 0 16 16">
      <path d="M3 8h10M9 4l4 4-4 4" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  </span>
);
const Big = ({ value, unit, size }: { value: number; unit: string; size: number }) => (
  <span className="sv-num" style={{ fontSize: size, lineHeight: size + 6 + 'px' }}>
    {formatNumber(value)}
    {unit && <small>{unit}</small>}
  </span>
);
/** Число под графиком в 250: крупно и подпись строкой, кнопка справа */
function Foot({ value, unit, note }: { value: number; unit: string; note: ReactNode }) {
  return (
    <div className="sv-foot">
      <div className="sv-foot-num">
        <Big value={value} unit={unit} size={32} />
        <span className="sv-note">{note}</span>
      </div>
      <Open />
    </div>
  );
}
/** Колонка «Число справа» в 510: название части, сумма крупно, её доля, из какого итога */
function Right({ P, part, look }: { P: Prepared; part: SharePart; look: Look }) {
  return (
    <div className="sv-right">
      <span className="sv-cap sv-clip">{part.name}</span>
      <Big value={part.value} unit={P.partUnit} size={40} />
      <span className="sv-cap">
        {shareText(P, part, look.digits)} {P.d.whole}
      </span>
      {!P.statuses && (
        <span className="sv-note">
          из {formatNumber(P.total)} {P.d.unit}
        </span>
      )}
      <span className="sv-spacer" />
      <span className="sv-right-open">
        <Open />
      </span>
    </div>
  );
}
// Пункты подписи не разделяем точкой: между ними пустое место, при нехватке места перенос
const partNote = (P: Prepared, part: SharePart, digits: 0 | 1) => (
  <span style={{ display: 'inline-flex', flexWrap: 'wrap', columnGap: 12 }}>
    <span>{part.name}</span>
    {shareText(P, part, digits)}
  </span>
);
/** Правая колонка широкой карточки, когда ни одна часть не выбрана: итог, как у списка */
function TotalRight({ P, look }: { P: Prepared; look: Look }) {
  return (
    <div className="sv-right">
      <span className="sv-cap">Всего 2026</span>
      <Big value={P.total} unit={P.unitOf(P.total)} size={40} />
      <span className="sv-cap">{P.d.note(P.parts, look.digits)}</span>
      <span className="sv-spacer" />
      <span className="sv-right-open">
        <Open />
      </span>
    </div>
  );
}

/** Выбор части: наведение показывает, щелчок закрепляет. Общий для узкой и широкой карточки варианта */
export function useActive(def: 'first' | 'none') {
  const [hover, setHover] = useState<string | null>(null);
  const [pinned, setPinned] = useState<string | null>(null);
  return {
    hover,
    setHover,
    pin: () => setPinned(hover ?? pinned),
    pick: (parts: SharePart[]) => {
      const keys = parts.map((p) => p.key);
      const k = [hover, pinned].find((x) => x != null && keys.includes(x));
      return k ?? (def === 'first' ? parts[0]?.key ?? null : null);
    },
  };
}
type Sel = ReturnType<typeof useActive>;

/* ---------- Тонкие капсулы и точки (второй пример дизайнера), цвета SDDS с яркой выбранной ---------- */
function Dots({ P, parts, active, sel, grid, digits }: { P: Prepared; parts: SharePart[]; active: string | null; sel: Sel; grid: boolean; digits: 0 | 1 }) {
  return (
    <div className={'sv-dots' + (grid ? ' grid' : '')} onMouseLeave={() => sel.setHover(null)}>
      {parts.map((p) => {
        const on = p.key === active;
        return (
          <span key={p.key} className={'sv-dot-item' + (on ? ' on' : '')} onMouseEnter={() => sel.setHover(p.key)} title={p.members?.join(', ')}>
            <i style={{ background: p.color }} />
            <span className="sv-clip">{p.name}</span>
            <b style={on && P.statuses ? { color: statusText[P.toneOf(p.key)] } : undefined}>{formatShare(p.share, digits)}</b>
          </span>
        );
      })}
    </div>
  );
}
function CapsCard({ look, wide, sel, soft }: { look: Look; wide: boolean; sel: Sel; soft: boolean }) {
  const P = prepare(look);
  const active = sel.pick(P.parts);
  const parts = paint(P.parts, soft ? 'soft' : look.palette, active);
  const part = P.parts.find((p) => p.key === active);
  const height = Math.max(4, Math.min(look.thick, wide ? 20 : 12));
  const size = wide ? 40 : 32;
  return (
    <Card look={look} wide={wide} title={P.title(wide)} onClick={sel.pin}>
      <div className="sv-headline-col">
        {part ? <Big value={part.value} unit={P.partUnit} size={size} /> : <Big value={P.total} unit={P.unitOf(P.total)} size={size} />}
        <span className="sv-note sv-clip">{part ? partNote(P, part, look.digits) : P.d.note(P.parts, look.digits)}</span>
      </div>
      <div style={{ marginTop: 2 }}>
        <SharesBar
          key={look.data + P.parts.length}
          parts={parts}
          title={P.d.title}
          height={height}
          gap={look.gap}
          radius={(height / 2) * look.round}
          minWidth={4}
          hit={6}
          dim={false}
          activeKey={active}
          onActiveChange={sel.setHover}
          motion={motion}
          chartTheme={chartThemes[look.theme]}
        />
      </div>
      <Dots P={P} parts={parts} active={active} sel={sel} grid={!wide && P.statuses} digits={look.digits} />
      <span className="sv-corner">
        <Open />
      </span>
    </Card>
  );
}

/* ---------- Список с полосами ---------- */
function ListCard({ look, wide, sel }: { look: Look; wide: boolean; sel: Sel }) {
  const P = prepare(look);
  const active = sel.pick(P.parts);
  const parts = paint(P.parts, look.palette, active);
  const avail = wide ? 186 : 186 - 62;
  const rowHeight = Math.max(16, Math.min(28, Math.floor(avail / parts.length)));
  const barHeight = Math.max(4, Math.min(look.thick, rowHeight - 6));
  const list = (
    <SharesList
      key={look.data + P.parts.length}
      parts={parts}
      title={P.d.title}
      rowHeight={rowHeight}
      barHeight={barHeight}
      radius={(barHeight / 2) * look.round}
      nameWidth={wide ? 104 : 96}
      showValues={wide}
      digits={look.digits}
      activeKey={active}
      onActiveChange={sel.setHover}
      motion={motion}
      chartTheme={chartThemes[look.theme]}
    />
  );
  if (!wide)
    return (
      <Card look={look} wide={false} title={P.title(false)} onClick={sel.pin}>
        {list}
        <span className="sv-spacer" />
        <Foot value={P.total} unit={P.unitOf(P.total)} note={P.d.note(P.parts, look.digits)} />
      </Card>
    );
  return (
    <Card look={look} wide title={P.title(true)} onClick={sel.pin}>
      <div className="sv-row">
        <div className="sv-left sv-center">{list}</div>
        <div className="sv-right">
          <span className="sv-cap">Всего 2026</span>
          <Big value={P.total} unit={P.unitOf(P.total)} size={40} />
          <span className="sv-cap">{P.d.note(P.parts, look.digits)}</span>
          <span className="sv-spacer" />
          <span className="sv-right-open">
            <Open />
          </span>
        </div>
      </div>
    </Card>
  );
}

/* ---------- Полоса из столбиков и мозаика: график слева или сверху, число выбранной части ---------- */
function PartCard({ look, wide, sel, kind }: { look: Look; wide: boolean; sel: Sel; kind: 'columns' | 'mosaic' }) {
  const P = prepare(look);
  const active = sel.pick(P.parts);
  const parts = paint(P.parts, look.palette, active);
  // Ничего не выбрано: число итога, как у списка. Навели или нажали: число части
  const part = P.parts.find((p) => p.key === active);
  const height = wide ? 186 : 186 - 62;
  const chart =
    kind === 'columns' ? (
      <SharesColumns
        key={look.data + P.parts.length}
        parts={parts}
        title={P.d.title}
        height={height}
        columnWidth={wide ? 36 : 28}
        radius={8 * look.round}
        digits={look.digits}
        activeKey={active}
        onActiveChange={sel.setHover}
        motion={motion}
        chartTheme={chartThemes[look.theme]}
      />
    ) : (
      <SharesMosaic
        key={look.data + P.parts.length}
        parts={parts}
        title={P.d.title}
        height={height}
        gap={Math.max(2, look.gap)}
        radius={8 * look.round}
        digits={look.digits}
        textColor={inkOn(parts, look.palette, active, P.statuses)}
        aspectRatio={wide ? 1.2 : 1}
        activeKey={active}
        onActiveChange={sel.setHover}
        motion={motion}
        chartTheme={chartThemes[look.theme]}
      />
    );
  if (!wide)
    return (
      <Card look={look} wide={false} title={P.title(false)} onClick={sel.pin}>
        {chart}
        <span className="sv-spacer" />
        {part ? (
          <Foot value={part.value} unit={P.partUnit} note={partNote(P, part, look.digits)} />
        ) : (
          <Foot value={P.total} unit={P.unitOf(P.total)} note={P.d.note(P.parts, look.digits)} />
        )}
      </Card>
    );
  return (
    <Card look={look} wide title={P.title(true)} onClick={sel.pin}>
      <div className="sv-row">
        <div className="sv-left">{chart}</div>
        {part ? <Right P={P} part={part} look={look} /> : <TotalRight P={P} look={look} />}
      </div>
    </Card>
  );
}

/* ---------- Варианты страницы ---------- */
export interface Variant {
  key: string;
  name: string;
  why: string;
  recharts: string;
  def: 'first' | 'none';
  render: (look: Look, wide: boolean, sel: Sel) => ReactNode;
}
export const variants: Variant[] = [
  {
    key: 'caps',
    name: 'Тонкие капсулы и точки',
    why: 'Крупный итог, тонкая полоса капсулами, подписи точками «название серым, процент основным». Наведение меняет число на сумму части, щелчок закрепляет',
    recharts: 'BarChart layout vertical, stackOffset expand, части Bar в одной стопке, капсула через shape',
    def: 'none',
    render: (look, wide, sel) => <CapsCard look={look} wide={wide} sel={sel} soft={false} />,
  },
  {
    key: 'list',
    name: 'Список с полосами',
    why: 'Строка на часть, полосы от общего начала: длины сравниваются точнее, чем куски одной полосы. Выбранная строка цветом, итог крупно',
    recharts: 'BarChart layout vertical, одна Bar, названия и проценты через LabelList',
    def: 'none',
    render: (look, wide, sel) => <ListCard look={look} wide={wide} sel={sel} />,
  },
  {
    key: 'soft',
    name: 'Цвета SDDS, яркая только выбранная',
    why: 'Каждая часть своим цветом SDDS, но приглушённым, ярко только выбранная. Цвета есть, а спора нет. Переключатель цвета сверху на этот вариант не действует',
    recharts: 'то же, что капсулы: цвет части считает страница по выбранной части',
    def: 'none',
    render: (look, wide, sel) => <CapsCard look={look} wide={wide} sel={sel} soft />,
  },
  {
    key: 'columns',
    name: 'Полоса из столбиков',
    why: 'Каждая часть столбиком высотой доли, как столбцы «Фокус». Соседние доли сравниваются по высоте, проценты под столбиками',
    recharts: 'BarChart, одна Bar, проценты подписями оси X со своим tick',
    def: 'none',
    render: (look, wide, sel) => <PartCard look={look} wide={wide} sel={sel} kind="columns" />,
  },
  {
    key: 'mosaic',
    name: 'Мозаика',
    why: 'Части плитками площадью доли. Места под подписи больше, чем в полосе, крупная часть видна сразу',
    recharts: 'Treemap со своим content: скругление, зазор и подписи на плитках',
    def: 'none',
    render: (look, wide, sel) => <PartCard look={look} wide={wide} sel={sel} kind="mosaic" />,
  },
];

export function VariantCards({
  variant,
  look,
  compact = false,
}: {
  variant: Variant;
  look: Look;
  compact?: boolean;
}) {
  const sel = useActive(variant.def);
  return (
    <>
      {variant.render(look, false, sel)}
      {!compact && variant.render(look, true, sel)}
    </>
  );
}
