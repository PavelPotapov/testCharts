import { useMemo, useState, type ReactNode } from 'react';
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
import { defaultCardRadius } from '../../charts/core/card-radius.js';
import { compositionSamples } from '../composition/demo-data';
import { mutedShareColor, ShareCaption, SharesCardFrame, SharesDots, SharesOpen as Open, SharesValue as Big } from './presentation';

// Пять вариантов долей, выбранных дизайнером 29.11 по эскизам «Доли полосой»
// (Графики/Варианты 28.11). Здесь те же карточки на Recharts: полоса и столбики через BarChart,
// список через BarChart с подписями LabelList, мозаика через Treemap.
// Карточка как у карточек с числами и «Фокуса» столбцов: 250 и 510 на 250, скругление по умолчанию 20,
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
  cardRadius: number;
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
  cardRadius: defaultCardRadius,
};
export const dataKinds: [DataKind, string, string][] = [
  ['expenses', 'Статьи расходов', 'Семь статей, крупные первыми, мелкие в «Прочем»'],
  ['statuses', 'Статусы инициатив', 'Пять статусов цветом смысла, свой порядок'],
];
export const palettes: [Palette, string, string][] = [
  ['focus', 'Фокус', 'Всё серое, выбранная часть акцентом'],
  ['tones', 'Тона', 'Тона акцента от тёмного к светлому'],
  ['sdds', 'Цвета SDDS', 'Каждая часть своим цветом, при выборе остальные приглушены'],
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
    parts: compositionSamples.expenses.items.map(({ name, value }) => ({ name, value })),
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
/** Цвет части по выбранной палитре. */
function paint(parts: SharePart[], mode: Palette, active: string | null): SharePart[] {
  return parts.map((p, i) => {
    const base = p.color;
    let color = base;
    if (mode === 'focus') color = p.key === active ? accent : track;
    else if (mode === 'tones') color = p.members ? 'var(--data-gray-minor)' : blend(accent, TONES[Math.min(i, 5)]);
    else if (active !== null && p.key !== active) color = mutedShareColor(base);
    return { ...p, color };
  });
}
/** Цвет текста на залитой плитке мозаики */
function inkOn(parts: SharePart[], mode: Palette, active: string | null, statuses: boolean) {
  return (p: SharePart) => {
    const i = parts.findIndex((q) => q.key === p.key);
    if (mode === 'focus') return p.key === active ? onDark : ink;
    if (mode === 'tones') return !p.members && TONES[Math.min(i, 5)] >= 74 ? onDark : ink;
    if (active !== null && p.key !== active) return ink;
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
function prepare(look: Pick<Look, 'data' | 'digits' | 'parts'>): Prepared {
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
  <b style={{ color: P.statuses ? statusText[P.toneOf(part.key)] : 'var(--text-accent, #0B7ECB)' }}>{formatShare(part.share, digits, part.value > 0)}</b>
);

/* ---------- Кусочки карточки ---------- */
function Card({ look, wide, title, children, onClick }: { look: Look; wide: boolean; title: string; children: ReactNode; onClick?: () => void }) {
  return (
    <SharesCardFrame wide={wide} title={title} period="2026" glow={look.glow} cardRadius={look.cardRadius} onClick={onClick}>
      {children}
    </SharesCardFrame>
  );
}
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
const partNote = (P: Prepared, part: SharePart, digits: 0 | 1) => (
  <ShareCaption name={part.name}>{shareText(P, part, digits)}</ShareCaption>
);

function TotalRight({ P, digits }: { P: Prepared; digits: 0 | 1 }) {
  return (
    <div className="sv-right">
      <span className="sv-cap">Всего 2026</span>
      <Big value={P.total} unit={P.unitOf(P.total)} size={40} />
      <span className="sv-cap">{P.d.note(P.parts, digits)}</span>
      <span className="sv-spacer" />
      <span className="sv-right-open">
        <Open />
      </span>
    </div>
  );
}

/** Выбор части: наведение показывает, щелчок закрепляет. Общий для узкой и широкой карточки варианта */
export function useActive() {
  const [hover, setHover] = useState<string | null>(null);
  const [pinned, setPinned] = useState<string | null>(null);
  return {
    setHover,
    pin: () => setPinned(hover ?? pinned),
    pick: (parts: SharePart[]) => {
      const keys = parts.map((p) => p.key);
      const k = [hover, pinned].find((x) => x != null && keys.includes(x));
      return k ?? null;
    },
  };
}
type Sel = ReturnType<typeof useActive>;

/* ---------- Тонкие капсулы и точки (второй пример дизайнера), цвета SDDS с яркой выбранной ---------- */
function CapsCard({ look, wide, sel, soft }: { look: Look; wide: boolean; sel: Sel; soft: boolean }) {
  const P = prepare(look);
  const active = sel.pick(P.parts);
  const parts = paint(P.parts, soft ? 'sdds' : look.palette, active);
  const part = P.parts.find((p) => p.key === active);
  const height = Math.max(4, Math.min(look.thick, wide ? 20 : 12));
  const size = wide ? 40 : 32;
  return (
    <Card look={look} wide={wide} title={P.title(wide)} onClick={sel.pin}>
      <div className="sv-headline-col">
        {part ? <Big value={part.value} unit={P.partUnit} size={size} /> : <Big value={P.total} unit={P.unitOf(P.total)} size={size} />}
        <span className="sv-note">{part ? partNote(P, part, look.digits) : P.d.note(P.parts, look.digits)}</span>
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
      <SharesDots
        parts={parts}
        active={active}
        grid={!wide && P.statuses}
        digits={look.digits}
        activeTextColor={P.statuses ? (key) => statusText[P.toneOf(key)] : undefined}
        onHover={sel.setHover}
      />
      <span className="sv-corner">
        <Open />
      </span>
    </Card>
  );
}

/* ---------- Список с полосами ---------- */
function ListCard({ look, wide, sel }: { look: Look; wide: boolean; sel: Sel }) {
  const { data, digits, parts: limit } = look;
  const P = useMemo(() => prepare({ data, digits, parts: limit }), [data, digits, limit]);
  const active = sel.pick(P.parts);
  const parts = paint(P.parts, look.palette, active);
  const avail = wide ? 186 : 186 - 62;
  const rowHeight = Math.max(16, Math.min(28, Math.floor(avail / parts.length)));
  const barHeight = Math.max(4, Math.min(look.thick, rowHeight - 6));
  const list = (
    <SharesList
      key={look.data + P.parts.length}
      parts={P.parts}
      colorOf={(_part, i) => parts[i].color}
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
        <TotalRight P={P} digits={look.digits} />
      </div>
    </Card>
  );
}

/* ---------- Полоса из столбиков и мозаика: график слева или сверху, итог или число выбранной части ---------- */
function PartCard({ look, wide, sel, kind }: { look: Look; wide: boolean; sel: Sel; kind: 'columns' | 'mosaic' }) {
  const P = prepare(look);
  const active = sel.pick(P.parts);
  const parts = paint(P.parts, look.palette, active);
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
        <Foot
          value={part?.value ?? P.total}
          unit={part ? P.partUnit : P.unitOf(P.total)}
          note={part ? partNote(P, part, look.digits) : P.d.note(P.parts, look.digits)}
        />
      </Card>
    );
  return (
    <Card look={look} wide title={P.title(true)} onClick={sel.pin}>
      <div className="sv-row">
        <div className="sv-left">{chart}</div>
        {part ? <Right P={P} part={part} look={look} /> : <TotalRight P={P} digits={look.digits} />}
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
  render: (look: Look, wide: boolean, sel: Sel) => ReactNode;
}
export const variants: Variant[] = [
  {
    key: 'caps',
    name: 'Тонкие капсулы и точки',
    why: 'Крупный итог, тонкая полоса капсулами, подписи точками «название серым, процент основным». Наведение меняет число на сумму части, щелчок закрепляет',
    recharts: 'BarChart layout vertical, stackOffset expand, части Bar в одной стопке, капсула через shape',
    render: (look, wide, sel) => <CapsCard look={look} wide={wide} sel={sel} soft={false} />,
  },
  {
    key: 'list',
    name: 'Список с полосами',
    why: 'Строка на часть, полосы от общего начала: длины сравниваются точнее, чем куски одной полосы. Выбранная строка цветом, итог крупно',
    recharts: 'BarChart layout vertical, одна Bar, названия и проценты через LabelList',
    render: (look, wide, sel) => <ListCard look={look} wide={wide} sel={sel} />,
  },
  {
    key: 'soft',
    name: 'Цвета SDDS с выделением части',
    why: 'Каждая часть своим цветом SDDS. При выборе остальные части приглушены. Переключатель цвета сверху на этот вариант не действует',
    recharts: 'то же, что капсулы: цвет части считает страница по выбранной части',
    render: (look, wide, sel) => <CapsCard look={look} wide={wide} sel={sel} soft />,
  },
  {
    key: 'columns',
    name: 'Полоса из столбиков',
    why: 'Каждая часть столбиком высотой доли, как столбцы «Фокус». Соседние доли сравниваются по высоте, проценты под столбиками',
    recharts: 'BarChart, одна Bar, проценты подписями оси X со своим tick',
    render: (look, wide, sel) => <PartCard look={look} wide={wide} sel={sel} kind="columns" />,
  },
  {
    key: 'mosaic',
    name: 'Мозаика',
    why: 'Части плитками площадью доли. Места под подписи больше, чем в полосе, крупная часть видна сразу',
    recharts: 'Treemap со своим content: скругление, зазор и подписи на плитках',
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
  const sel = useActive();
  return (
    <>
      {variant.render(look, false, sel)}
      {!compact && variant.render(look, true, sel)}
    </>
  );
}
