import { useState, type ReactNode } from 'react';
import {
  Bars, Beside, CompactBeside, Detailed, Fill, Foot, Head, PeriodLine, planAbove,
  PlanLine, Shell, Title, useFocus, Value,
  type BesidePlace, type ButtonPlace, type CurrentMark, type FocusData,
  type FocusLook as LayoutLook, type FootStyle, type PlanPlace,
} from '../../lib/internal/period-plan-layout.js';
import { monthly } from '../data/monthly';

// Автономный стенд bars.html управляет темой всех своих примеров.
export type FocusLook = LayoutLook & { theme: NonNullable<LayoutLook['theme']> };

// Где кнопка перехода: в подвале справа, маленькая в шапке, стрелка у заголовка,
// стрелка у заголовка только при наведении (вся карточка нажимается).
export const buttonPlaces: [ButtonPlace, string, string][] = [
  ['foot', 'В подвале справа', 'Синяя кнопка со свечением внизу, как у карточки-тренда'],
  ['head', 'В шапке', 'Маленькая светлая кнопка справа от чипа периода, как у компактной карточки'],
  ['title', 'У заголовка', 'Стрелка сразу после названия, заголовок как ссылка'],
  ['hover', 'При наведении', 'Кнопки нет, вся карточка нажимается, стрелка у заголовка появляется под курсором'],
];

// Как отметить текущий месяц: подписью «сейчас» под ним, линией «сейчас» после него,
// или без отметки, только бледным будущим и словами «текущий месяц» в карточке.
export const currentMarks: [CurrentMark, string, string][] = [
  ['label', 'Подпись под месяцем', '«сейчас» под текущим месяцем, будущее контуром на уровне плана'],
  ['line', 'Линия «сейчас»', 'Пунктир после текущего месяца, будущее штриховкой на уровне плана'],
  ['fade', 'Будущее бледнее', 'Без отметки на графике, будущее светлым, в карточке «текущий месяц»'],
];

// Что слева от кнопки в подвале: исполнение плана текстом, подпись действия,
// цифры плана, полоса исполнения плана
export const footStyles: [FootStyle, string, string][] = [
  ['text', 'Как сейчас', 'Исполнение плана мелким текстом'],
  ['action', 'Подпись действия', 'Слева «Подробный отчёт», кнопка с подписью'],
  ['stats', 'Цифры плана', 'Слева план и отклонение двумя парами'],
  ['progress', 'Полоса исполнения', 'Слева полоса плана с процентом, как у карточек с числами'],
];

// Где подпись плана. Решение дизайнера 28.11: над линией (основной), а если там нет места,
// в шапке как легенда, на графике только пунктир. Плашка и «за концом линии» остались в обёртке,
// в карточки и описание не берём
export const planPlaces: [PlanPlace, string, string][] = [
  ['above', 'Над линией', 'Текстом над пунктиром там, где столбцы ниже. Нет места, «План 70» уходит в шапку'],
  ['line', 'В шапке', 'На графике только пунктир, «План 70» рядом с годом, как легенда'],
];

export const besidePlaces: [BesidePlace, string, string][] = [
  ['right', 'Число справа', 'Выбран основным 27.11. График слева во всю высоту, справа месяц, число и кнопка. Если месяцы не помещаются, подписи по кварталам, выбранный месяц вместо своего квартала'],
  ['under', 'Число под графиком', 'График сверху во всю ширину, под ним строка с числом и кнопкой'],
  ['after', 'За графиком', 'График чуть уже, кнопка в конце строки месяцев'],
  ['side', 'Сведения справа', 'Число над графиком, исполнение и отклонение справа, кнопка под ними'],
  ['left', 'Подвал только слева', 'Число слева, под ним полоса плана и кнопка, график во всю высоту'],
  ['row', 'В строке с числом', 'Кнопка справа от числа, график во всю ширину'],
];
export const besideCompact: [BesidePlace, string, string][] = [
  ['under', 'Число под графиком', 'Строка с числом и кнопкой под графиком'],
  ['after', 'За графиком', 'Кнопка в конце строки месяцев'],
  ['row', 'В строке с числом', 'Кнопка справа от числа'],
];

// Демо на 25.11.2026: ноябрь текущий, у декабря факта ещё нет
export const demoFocus: FocusData = {
  title: 'Продажи',
  rows: monthly.map((r) => (r.month === 'дек' ? { ...r, actual: null } : r)),
  current: 'ноя',
  plan: 70,
  unit: 'млн ₽',
  year: 2026,
  better: 'up',
};

// 1. Строкой: число и сведения о месяце в одну строку, столбцы до низа
function Stack({ look, data = demoFocus }: { look: FocusLook; data?: FocusData }) {
  const f = useFocus(look, data);
  return (
    <Shell look={look} width={510} height={250}>
      <Head look={look} title={data.title} plan={data.plan} planInHead={f.planNoRoom} chip={data.year} />
      <div style={{ display: 'flex', alignItems: 'center', gap: 14, marginTop: 8 }}>
        <Value look={look} f={f} />
        <div style={{ flex: 1, minWidth: 0, fontSize: 12, lineHeight: '16px' }}>
          <PeriodLine look={look} f={f} />
          <PlanLine look={look} f={f} />
        </div>
      </div>
      <Fill fallback={look.button === 'foot' ? 98 : 136} style={{ marginTop: 4 }}>
        {(h) => <Bars look={look} f={f} data={data} height={h} />}
      </Fill>
      {look.button === 'foot' && <Foot look={look} f={f} />}
    </Shell>
  );
}

// 2. Число слева, столбцы справа во всю высоту
function Split({ look, data = demoFocus }: { look: FocusLook; data?: FocusData }) {
  const f = useFocus(look, data);
  return (
    <Shell look={look} width={510} height={250}>
      <div style={{ display: 'flex', gap: 12, flex: 1 }}>
        <div style={{ width: 156, flex: 'none', display: 'flex', flexDirection: 'column' }}>
          <Title look={look} text={data.title} />
          <PeriodLine look={look} f={f} style={{ marginTop: 2 }} />
          <div style={{ marginTop: 12 }}>
            <Value look={look} f={f} />
          </div>
          {planAbove(look) !== 'none' && (
            <p style={{ margin: '4px 0 0', fontSize: 12, lineHeight: '16px' }}>
              <PlanLine look={look} f={f} short={planAbove(look) === 'short'} />
            </p>
          )}
        </div>
        <div style={{ flex: 1, minWidth: 0, display: 'flex', flexDirection: 'column' }}>
          <div style={{ display: 'flex', justifyContent: 'flex-end', gap: 8, alignItems: 'center' }}>
            <Head look={look} title="" plan={data.plan} planInHead={f.planNoRoom} chip={data.year} />
          </div>
          <Fill fallback={look.button === 'foot' ? 136 : 168}>
            {(h) => <Bars look={look} f={f} data={data} height={h} />}
          </Fill>
        </div>
      </div>
      {look.button === 'foot' && <Foot look={look} f={f} />}
    </Shell>
  );
}

// 4. Компактная в один слот: шесть месяцев, включая текущий. Месяц и процент плана справа от числа
function Compact({ look, data = demoFocus }: { look: FocusLook; data?: FocusData }) {
  const f = useFocus(look, data, 6);
  const foot = look.button === 'foot';
  return (
    <Shell look={look} width={250} height={250}>
      <Head look={look} title={data.title} chip={data.year} />
      <div style={{ display: 'flex', alignItems: 'center', gap: 10, marginTop: 6 }}>
        <Value look={look} f={f} size={32} />
        <div style={{ minWidth: 0, fontSize: 12, lineHeight: '16px' }}>
          <PeriodLine look={look} f={f} compact />
          {planAbove(look) !== 'none' && <PlanLine look={look} f={f} short />}
        </div>
      </div>
      <Fill fallback={foot ? 96 : 150}>
        {(h) => <Bars look={look} f={f} data={data} height={h} pill={false} />}
      </Fill>
      {foot && <Foot look={look} f={f} short />}
    </Shell>
  );
}

function FocusBeside({ data = demoFocus, ...props }: Omit<Parameters<typeof Beside>[0], 'data'> & { data?: FocusData }) {
  return <Beside {...props} data={data} />;
}

function FocusCompactBeside({ data = demoFocus, ...props }: Omit<Parameters<typeof CompactBeside>[0], 'data'> & { data?: FocusData }) {
  return <CompactBeside {...props} data={data} />;
}

function FocusDetailed({ data = demoFocus, ...props }: Omit<Parameters<typeof Detailed>[0], 'data'> & { data?: FocusData }) {
  return <Detailed {...props} data={data} />;
}

// Варианты одного вопроса переключателем: видна одна карточка (широкая и компактная рядом), а не сетка.
// Выбор каждого ряда помнится в браузере
type Choice = { key: string; name: string; note: string; cards: ReactNode };
const tabsKey = 'chart-bars:focus-tabs';
function readTabs(): Record<string, string> {
  try {
    return JSON.parse(window.localStorage.getItem(tabsKey) ?? '{}');
  } catch {
    return {};
  }
}

function Switcher({ id, title, choices }: { id: string; title: string; choices: Choice[] }) {
  const [key, setKey] = useState(() => readTabs()[id]);
  const current = choices.find((c) => c.key === key) ?? choices[0];
  const choose = (next: string) => {
    setKey(next);
    try {
      window.localStorage.setItem(tabsKey, JSON.stringify({ ...readTabs(), [id]: next }));
    } catch {
      // без хранилища выбор живёт до перезагрузки
    }
  };
  const step = (by: number) => {
    const i = choices.indexOf(current);
    choose(choices[(i + by + choices.length) % choices.length].key);
  };
  return (
    <div className="bars-section">
      <h2>{title}</h2>
      <div className="bars-switch">
        <span
          className="bars-seg"
          role="group"
          aria-label={title}
          onKeyDown={(e) => {
            if (e.key === 'ArrowRight' || e.key === 'ArrowLeft') {
              e.preventDefault();
              step(e.key === 'ArrowRight' ? 1 : -1);
            }
          }}
        >
          {choices.map((c) => (
            <button key={c.key} aria-pressed={c.key === current.key} onClick={() => choose(c.key)}>
              {c.name}
            </button>
          ))}
        </span>
        <span className="bars-switch-note">{current.note}</span>
      </div>
      <div className="bars-switch-cards" key={current.key}>
        {current.cards}
      </div>
    </div>
  );
}

// Кнопка рядом с графиком: широкая карточка и, где есть, компактная рядом
function BesideRow({ look }: { look: FocusLook }) {
  const compact = new Set(besideCompact.map(([place]) => place));
  return (
    <Switcher
      id="beside"
      title="Кнопка рядом с графиком, карточка не выше"
      choices={besidePlaces.map(([place, name, note]) => ({
        key: place,
        name,
        note,
        cards: (
          <>
            <FocusBeside place={place} look={look} />
            {compact.has(place) && <FocusCompactBeside place={place} look={look} />}
          </>
        ),
      }))}
    />
  );
}

// Подпись плана: четыре места на карточке «За графиком»
function PlanRow({ look }: { look: FocusLook }) {
  return (
    <Switcher
      id="plan"
      title="Подпись плана без лишнего отступа"
      choices={planPlaces.map(([plan, name, note]) => ({
        key: plan,
        name,
        note,
        cards: <FocusBeside place="after" look={{ ...look, plan }} />,
      }))}
    />
  );
}

// Подвал с кнопкой: что слева её уравновешивает
function FootRow({ look }: { look: FocusLook }) {
  return (
    <Switcher
      id="foot"
      title="Кнопка в подвале: что слева"
      choices={footStyles.map(([foot, name, note]) => ({
        key: foot,
        name,
        note,
        cards: (
          <>
            <Split look={{ ...look, button: 'foot', foot }} />
            <Compact look={{ ...look, button: 'foot', foot }} />
          </>
        ),
      }))}
    />
  );
}

function ButtonRow({ look }: { look: FocusLook }) {
  return (
    <Switcher
      id="button"
      title="Где кнопка перехода"
      choices={buttonPlaces.map(([place, name, note]) => ({
        key: place,
        name,
        note,
        cards: (
          <>
            <Split look={{ ...look, button: place }} />
            <Compact look={{ ...look, button: place }} />
          </>
        ),
      }))}
    />
  );
}

export function FocusDesk({ look }: { look: FocusLook }) {
  return (
    <>
      <BesideRow look={look} />
      <PlanRow look={look} />
      <FootRow look={look} />
      <ButtonRow look={look} />
      <Switcher
        id="layout"
        title="Все компоновки с выбранным местом кнопки"
        choices={[
          { key: 'stack', name: 'Строкой', note: 'Число и разница в одну строку, столбцы до низа. Слот 2 колонки', cards: <Stack look={look} /> },
          { key: 'split', name: 'Число слева', note: 'Число и план слева, столбцы во всю высоту справа. Слот 2 колонки', cards: <Split look={look} /> },
          { key: 'compact', name: 'Компактная', note: 'Последние полгода, без плашки плана. Слот 1 колонка', cards: <Compact look={look} /> },
          { key: 'detailed', name: 'Подробная', note: 'С таблицей ДС clean. Слот 2 на 2', cards: <FocusDetailed look={look} /> },
        ]}
      />
    </>
  );
}

export { FocusBeside, FocusCompactBeside, FocusDetailed, Stack as FocusStack, Split as FocusSplit, Compact as FocusCompact, Switcher };
export { Big as FocusBig, OpenButton as FocusButton, Fill as FocusFill, Head as FocusHead, Shell as FocusShell, focusInk, nb }
  from '../../lib/internal/period-plan-layout.js';
export type { BesidePlace, ButtonPlace, CurrentMark, FocusData, FocusState, FootStyle, PlanPlace }
  from '../../lib/internal/period-plan-layout.js';
