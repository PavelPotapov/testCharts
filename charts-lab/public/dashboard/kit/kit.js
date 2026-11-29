/* Общая основа страниц вариантов 28.11.
   Страница вызывает Kit.page({...}) с разделами и вариантами. Основа рисует верх с переключателями,
   варианты с подписями, кнопку «Нравится» и комментарий у каждого варианта, хранит отметки в браузере
   и собирает их кнопкой «Скопировать отмеченные». Как пользоваться, в README.md рядом. */
(function () {
  'use strict';

  const PREFIX = 'variants28:';
  const store = {
    get(key, fallback) {
      try {
        const raw = localStorage.getItem(PREFIX + key);
        return raw == null ? fallback : JSON.parse(raw);
      } catch (e) {
        return fallback;
      }
    },
    set(key, value) {
      try {
        localStorage.setItem(PREFIX + key, JSON.stringify(value));
      } catch (e) {
        /* без хранилища страница работает, отметки живут до перезагрузки */
      }
    },
  };

  /* ---------- Числа по редполитике ДС: разряды с пяти цифр, запятая в дробях, «15%» без пробела ---------- */
  const nfCache = {};
  function fmt(n, digits = 0) {
    if (n == null || Number.isNaN(n)) return '–';
    const key = String(digits);
    if (!nfCache[key])
      nfCache[key] = new Intl.NumberFormat('ru-RU', {
        useGrouping: 'min2',
        minimumFractionDigits: digits,
        maximumFractionDigits: digits,
      });
    return nfCache[key].format(n);
  }
  const signed = (n, digits = 0) => (n > 0 ? '+' : '') + fmt(n, digits);
  const pct = (n, digits = 0) => fmt(n, digits) + '%';
  const signedPct = (n, digits = 0) => signed(n, digits) + '%';
  /* Неразрывный пробел после однобуквенных предлогов и союзов */
  function nb(text) {
    return String(text).replace(/(^|[\s(«])([вксуоиаяВКСУОИАЯ])\s/g, '$1$2 ').replace(/(^|[\s(«])([вксуоиаяВКСУОИАЯ])\s/g, '$1$2 ');
  }
  const esc = (s) => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');

  /* Проценты частей, которые в сумме дают ровно 100 (метод наибольшего остатка) */
  function shares(values, digits = 0) {
    const total = values.reduce((a, b) => a + b, 0) || 1;
    const k = Math.pow(10, digits);
    const raw = values.map((v) => (v / total) * 100 * k);
    const floor = raw.map(Math.floor);
    let rest = 100 * k - floor.reduce((a, b) => a + b, 0);
    raw
      .map((r, i) => [r - floor[i], i])
      .sort((a, b) => b[0] - a[0])
      .forEach(([, i]) => {
        if (rest > 0) {
          floor[i] += 1;
          rest -= 1;
        }
      });
    return floor.map((f) => f / k);
  }
  /* Первые n-1 частей по убыванию и «Прочее» из остальных (не меньше двух) */
  function topParts(parts, n) {
    const sorted = [...parts].sort((a, b) => b.value - a.value);
    if (sorted.length <= n) return sorted;
    const head = sorted.slice(0, n - 1);
    const tail = sorted.slice(n - 1);
    return [...head, { name: 'Прочее', value: tail.reduce((a, p) => a + p.value, 0), other: true, of: tail.map((p) => p.name) }];
  }

  /* ---------- Цвета: только токены SDDS ---------- */
  const v = (name) => `var(--${name})`;
  const DATA_ORDER = ['blue', 'orchid', 'fuchsia-minor', 'spring', 'arctic', 'blue-mild', 'malachite-minor', 'yellow-minor', 'yellow', 'electric-blue', 'fuchsia', 'orange',
    'malachite', 'pink', 'blue-minor', 'orchid-minor', 'arctic-minor', 'orange-minor', 'electric-blue-minor', 'red-minor', 'green-minor', 'red', 'yellow-dark', 'green'];
  /* OKLab, а не OKLCH: у серых при смешивании в OKLCH Chrome теряет оттенок и рисует их розоватыми (нашла сессия «Область» 28.11) */
  const mix = (color, p) => `color-mix(in oklab, ${color} ${Math.round(p)}%, transparent)`;
  const c = {
    accent: v('data-blue'),
    accentText: v('text-accent'),
    track: v('surface-transparent-secondary'),
    ink: v('text-primary'),
    secondary: v('text-secondary'),
    tertiary: v('text-tertiary'),
    positive: v('text-positive'),
    negative: v('text-negative'),
    warning: v('text-warning'),
    surface: v('chart-surface'),
    onDark: v('on-dark-text-primary'),
    /* Порядок цветов категорий, выбор 29.11 (собран руками на странице кольца): 24 цвета данных SDDS.
       Серый data-gray вне порядка, он для «Прочего». Зелёный и красный в конце: у них свой смысл */
    dataOrder: DATA_ORDER,
    data: DATA_ORDER.map((name) => v('data-' + name)),
    gray: v('data-gray'),
    grayMinor: v('data-gray-minor'),
    token: v,
  };

  /* ---------- Вымышленные данные, общие для всех страниц ---------- */
  /* на оси строчными, как в редполитике: решение 28.11 */
  const months = ['янв', 'фев', 'мар', 'апр', 'май', 'июн', 'июл', 'авг', 'сен', 'окт', 'ноя', 'дек'];
  const monthsFull = ['Январь', 'Февраль', 'Март', 'Апрель', 'Май', 'Июнь', 'Июль', 'Август', 'Сентябрь', 'Октябрь', 'Ноябрь', 'Декабрь'];
  const data = {
    year: 2026,
    months,
    monthsFull,
    /* Ноябрь текущий, у декабря факта ещё нет */
    current: 10,
    unit: 'млн ₽',
    /* Продажи по месяцам: факт и план */
    sales: {
      title: 'Продажи',
      plan: [55, 55, 60, 60, 65, 65, 65, 70, 70, 75, 75, 80],
      fact: [52, 58, 57, 63, 61, 70, 66, 64, 74, 79, 84, null],
    },
    /* Эффект по месяцам, годовой план 700: для накопления */
    effect: {
      title: 'Финансовый эффект',
      fact: [64, 60, 55, 47, 50, 52, 48, 61, 69, 72, 74, null],
      planYear: 700,
    },
    /* Расходы по статьям за год, всего 394 */
    expenses: {
      title: 'Расходы по статьям',
      parts: [
        { name: 'Оплата труда', value: 179 },
        { name: 'ИТ', value: 90 },
        { name: 'Аренда', value: 50 },
        { name: 'Маркетинг', value: 48 },
        { name: 'Обучение', value: 12 },
        { name: 'Связь', value: 9 },
        { name: 'Командировки', value: 6 },
      ],
      lastYear: 364,
    },
    /* Статусы инициатив, части сходятся с итогом 379. Свой порядок, по убыванию не сортировать */
    statuses: {
      title: 'Инициативы по статусам',
      unit: 'инициатив',
      parts: [
        { name: 'Согласовано', value: 143, tone: 'positive' },
        { name: 'На согласовании', value: 65, tone: 'warning' },
        { name: 'На доработке', value: 85, tone: 'accent' },
        { name: 'Черновик', value: 54, tone: 'gray' },
        { name: 'Отклонено', value: 32, tone: 'negative' },
      ],
    },
    /* Подразделения: бюджет, исполнение плана, численность */
    departments: [
      { name: 'Казначейство', budget: 120, done: 97, people: 210 },
      { name: 'Бухгалтерия', budget: 96, done: 104, people: 160 },
      { name: 'Налоги', budget: 74, done: 88, people: 90 },
      { name: 'Отчётность', budget: 63, done: 92, people: 85 },
      { name: 'Закупки', budget: 58, done: 110, people: 70 },
      { name: 'Планирование', budget: 41, done: 76, people: 55 },
      { name: 'Контроль', budget: 33, done: 99, people: 40 },
      { name: 'Аналитика', budget: 27, done: 85, people: 35 },
    ],
    /* Воронка инициатив */
    funnel: {
      title: 'Путь инициатив',
      unit: 'инициатив',
      stages: [
        { name: 'Идеи', value: 420 },
        { name: 'Заявки', value: 286 },
        { name: 'Согласование', value: 190 },
        { name: 'В работе', value: 143 },
        { name: 'Эффект подтверждён', value: 96 },
      ],
    },
    /* Расходы подразделений по статьям, для дерева */
    tree: {
      title: 'Расходы подразделений',
      groups: [
        { name: 'Казначейство', children: [{ name: 'Оплата труда', value: 62 }, { name: 'ИТ', value: 38 }, { name: 'Аренда', value: 14 }, { name: 'Прочее', value: 6 }] },
        { name: 'Бухгалтерия', children: [{ name: 'Оплата труда', value: 51 }, { name: 'ИТ', value: 24 }, { name: 'Аренда', value: 13 }, { name: 'Прочее', value: 8 }] },
        { name: 'Налоги', children: [{ name: 'Оплата труда', value: 38 }, { name: 'ИТ', value: 19 }, { name: 'Аренда', value: 11 }, { name: 'Прочее', value: 6 }] },
        { name: 'Отчётность', children: [{ name: 'Оплата труда', value: 33 }, { name: 'ИТ', value: 17 }, { name: 'Прочее', value: 13 }] },
        { name: 'Закупки', children: [{ name: 'Оплата труда', value: 29 }, { name: 'ИТ', value: 16 }, { name: 'Прочее', value: 13 }] },
        { name: 'Планирование', children: [{ name: 'Оплата труда', value: 24 }, { name: 'ИТ', value: 11 }, { name: 'Прочее', value: 6 }] },
      ],
    },
    /* Оценка по критериям от 0 до 10: текущая и средняя по направлению */
    criteria: {
      title: 'Оценка инициативы',
      unit: 'балла',
      axes: ['Срок', 'Бюджет', 'Качество', 'Риски', 'Команда', 'Эффект'],
      series: [
        { name: 'Оценка', values: [8.2, 6.1, 8.9, 5.4, 7.3, 8.0] },
        { name: 'Среднее', values: [7.1, 7.0, 7.4, 6.2, 7.0, 6.5] },
      ],
    },
    /* Исполнение плана по направлениям, % */
    directions: [
      { name: 'Продажи', value: 92 },
      { name: 'Расходы', value: 78 },
      { name: 'Эффект', value: 64 },
      { name: 'Численность', value: 101 },
    ],
    /* От плана к факту, млн ₽ */
    bridge: {
      title: 'От плана к факту',
      start: { name: 'План', value: 700 },
      steps: [
        { name: 'Продажи', value: 42 },
        { name: 'Цены', value: -18 },
        { name: 'Расходы', value: -35 },
        { name: 'Курс', value: 12 },
        { name: 'Прочее', value: -4 },
      ],
      end: { name: 'Факт', value: 697 },
    },
  };

  /* ---------- Кусочки карточки ---------- */
  let uidCounter = 0;
  const uid = (p = 'k') => p + ++uidCounter;
  const chevron =
    '<svg width="10" height="10" viewBox="0 0 10 10" aria-hidden="true"><path d="M2 3.5 5 6.5 8 3.5" fill="none" stroke="currentColor" stroke-width="1.4" stroke-linecap="round"/></svg>';
  const arrow =
    '<svg width="14" height="14" viewBox="0 0 16 16" aria-hidden="true"><path d="M3 8h10M9 4l4 4-4 4" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"/></svg>';
  const chip = (text = '2026') => `<span class="kit-chip">${esc(text)}${chevron}</span>`;
  const open = () => `<span class="kit-open" aria-hidden="true">${arrow}</span>`;
  /* Крупное число с единицей мелким серым. size из шкалы SDDS: 24, 32, 40 (h1 на узких), 48 */
  const big = (value, unit = '', size = 40) =>
    `<div class="kit-big" style="font-size:${size}px;line-height:${size + 6}px">${value}${unit ? `<span class="u">${esc(unit)}</span>` : ''}</div>`;
  /* Карточка в слоте: шапка, тело, отсвет в углу цветом акцента */
  function card(ctx, { title = '', sub = '', chipText = '2026', head = null, body = '', glowAt = '100% 100%', glowColor = null } = {}) {
    const glow = ctx.glow ?? 0.35;
    const g = glowColor || c.accent;
    const bg = glow > 0 ? `radial-gradient(120% 90% at ${glowAt}, ${mix(g, glow * 26)} 0%, transparent 62%), var(--card)` : 'var(--card)';
    const header =
      head ??
      `<header class="kit-card-head"><div style="min-width:0"><h4 class="kit-card-title">${esc(title)}</h4>${
        sub ? `<div class="kit-card-sub">${esc(sub)}</div>` : ''
      }</div>${chipText ? chip(chipText) : ''}</header>`;
    return `<article class="kit-card" style="width:${ctx.w}px;height:${ctx.h}px;background:${bg}">${header}${body}</article>`;
  }
  /* Штриховка будущего, как у столбцов: шаг 7, штрих 2,6, 30%, подложка 4%. Узоры кладутся на страницу один раз */
  const hatch = { gray: 'url(#kit-hatch)', accent: 'url(#kit-hatch-accent)' };
  function hatchDefs(root) {
    /* узоры внутри .kit, иначе переменные темы до них не доходят */
    if (root.querySelector('#kit-defs')) return;
    const box = document.createElement('div');
    box.innerHTML = `<svg id="kit-defs" width="0" height="0" style="position:absolute" aria-hidden="true"><defs>
      <pattern id="kit-hatch" patternUnits="userSpaceOnUse" width="7" height="7" patternTransform="rotate(45)">
        <rect width="7" height="7" style="fill:${mix(c.ink, 4)}"/><rect width="2.6" height="7" style="fill:${mix(c.gray, 30)}"/></pattern>
      <pattern id="kit-hatch-accent" patternUnits="userSpaceOnUse" width="7" height="7" patternTransform="rotate(45)">
        <rect width="7" height="7" style="fill:${mix(c.accent, 6)}"/><rect width="2.6" height="7" style="fill:${mix(c.accent, 40)}"/></pattern>
    </defs></svg>`;
    root.appendChild(box.firstChild);
  }

  /* ---------- Страница ---------- */
  const SLOTS = {
    s: { w: 250, h: 250, label: '1 колонка, 250' },
    m: { w: 510, h: 250, label: '2 колонки, 510' },
    l: { w: 510, h: 510, label: '2 на 2, 510 на 510' },
  };
  let P = null; // описание страницы
  let S = null; // состояние
  const variants = new Map();

  function page(def) {
    /* chosen: только выбранные варианты. Остальные остаются в коде страницы, но не показываются */
    if (Array.isArray(def.chosen)) {
      def = {
        ...def,
        sections: (def.sections || [])
          .map((s) => ({ ...s, variants: s.variants.filter((vr) => def.chosen.includes(vr.id)) }))
          .filter((s) => s.variants.length),
      };
    }
    P = def;
    const id = def.id;
    const saved = store.get(id + ':settings', {});
    S = {
      theme: saved.theme || 'light',
      slots: saved.slots || def.slots || ['s', 'm'],
      glow: saved.glow ?? 0.35,
      only: false,
      ctl: Object.assign({}, ...(def.controls || []).map((k) => ({ [k.id]: k.value })), saved.ctl || {}),
      marks: store.get(id + ':marks', {}),
      sel: {},
      hov: {},
    };
    (def.sections || []).forEach((s) => s.variants.forEach((vr) => variants.set(vr.id, { ...vr, section: s })));
    registerPage();
    build();
  }

  function registerPage() {
    const all = store.get('pages', {});
    all[P.id] = { title: P.title, count: variants.size, href: location.pathname.split('/').pop() };
    store.set('pages', all);
    /* названия вариантов для общего списка отметок на сводной странице */
    store.set(P.id + ':names', Object.fromEntries([...variants].map(([id, vr]) => [id, vr.section.title + ' · ' + vr.name])));
  }
  const saveSettings = () => store.set(P.id + ':settings', { theme: S.theme, slots: S.slots, glow: S.glow, ctl: S.ctl });
  const saveMarks = () => store.set(P.id + ':marks', S.marks);

  function seg(name, options, current, multi = false) {
    return `<span class="kit-group">${name ? esc(name) : ''}<span class="kit-seg" data-seg="${esc(name)}">${options
      .map(([val, label]) => {
        const on = multi ? current.includes(val) : current === val;
        return `<button type="button" data-val="${esc(val)}" aria-pressed="${on}">${esc(label)}</button>`;
      })
      .join('')}</span></span>`;
  }

  function topHtml() {
    const ctl = (P.controls || [])
      .map((k) => {
        if (k.type === 'seg')
          return seg(k.label, k.options, S.ctl[k.id]).replace('data-seg=', `data-ctl="${k.id}" data-seg=`);
        if (k.type === 'check')
          return `<label class="kit-check"><input type="checkbox" data-ctl="${k.id}" ${S.ctl[k.id] ? 'checked' : ''}>${esc(k.label)}</label>`;
        return `<label class="kit-group kit-range">${esc(k.label)}<input type="range" data-ctl="${k.id}" min="${k.min}" max="${k.max}" step="${k.step ?? 1}" value="${S.ctl[k.id]}"><output>${fmtCtl(k, S.ctl[k.id])}</output></label>`;
      })
      .join('');
    return `<div class="kit-top">
      <h1>${esc(P.title)}</h1>
      ${P.lead ? `<p class="kit-lead">${P.lead}</p>` : ''}
      <div class="kit-controls">
        ${seg('Тема', [['light', 'Светлая'], ['dark', 'Тёмная']], S.theme).replace('data-seg=', 'data-top="theme" data-seg=')}
        ${seg('Слот', Object.entries(SLOTS).map(([k, s]) => [k, s.label]), S.slots, true).replace('data-seg=', 'data-top="slots" data-seg=')}
        <label class="kit-group kit-range">Отсвет<input type="range" data-top="glow" min="0" max="0.6" step="0.05" value="${S.glow}"><output>${Math.round(S.glow * 100)}%</output></label>
        ${ctl}
        <span class="kit-marks">
          <label class="kit-check"><input type="checkbox" data-top="only">Только отмеченные</label>
          <span data-count></span>
          <button type="button" class="kit-button primary" data-top="copy">Скопировать отмеченные</button>
          <button type="button" class="kit-button" data-top="reset">Сбросить вид</button>
        </span>
      </div>
    </div>`;
  }
  function fmtCtl(k, val) {
    if (k.format) return k.format(val);
    if (k.unit === '%') return Math.round(val * (k.max <= 1 ? 100 : 1)) + '%';
    return fmt(val, String(k.step || 1).includes('.') ? 1 : 0) + (k.unit ? ' ' + k.unit : '');
  }

  function build() {
    let root = document.querySelector('.kit');
    if (!root) {
      root = document.createElement('div');
      document.body.appendChild(root);
    }
    root.className = 'kit' + (S.theme === 'dark' ? ' dark' : '');
    document.body.style.background = 'var(--page)';
    const sections = (P.sections || [])
      .map(
        (s) => `<section class="kit-section" id="${esc(s.id)}">
        <h2>${esc(s.title)}</h2>${s.note ? `<p>${s.note}</p>` : ''}
        <div class="kit-grid">${s.variants.map((vr) => `<div class="kit-variant" data-variant="${esc(vr.id)}"></div>`).join('')}</div>
      </section>`,
      )
      .join('');
    root.innerHTML = topHtml() + sections;
    hatchDefs(root);
    root.classList.toggle('kit-only-liked', S.only);
    variants.forEach((_, id) => renderVariant(id));
    updateCount();
  }

  function ctxFor(vr, slot) {
    const sz = SLOTS[slot];
    const eff = S.hov[vr.id] ?? S.sel[vr.id] ?? vr.defaultSel ?? null;
    return {
      w: sz.w,
      h: sz.h,
      slot,
      wide: sz.w > 300,
      tall: sz.h > 300,
      theme: S.theme,
      glow: S.glow,
      v: S.ctl,
      sel: eff,
      pinned: S.sel[vr.id] ?? vr.defaultSel ?? null,
      hovering: S.hov[vr.id] != null,
      data,
      c,
    };
  }

  function renderVariant(id) {
    const vr = variants.get(id);
    const el = document.querySelector(`[data-variant="${CSS.escape(id)}"]`);
    if (!vr || !el) return;
    const slots = S.slots.length ? S.slots : ['m'];
    const supported = vr.slots || ['s', 'm', 'l'];
    const use = slots.filter((s) => supported.includes(s));
    const shown = use.length ? use : [supported[0]];
    let cards = '';
    for (const slot of shown) {
      try {
        cards += vr.render(ctxFor(vr, slot));
      } catch (e) {
        cards += `<article class="kit-card" style="width:${SLOTS[slot].w}px;height:${SLOTS[slot].h}px;color:var(--text-negative)">Ошибка: ${esc(e.message)}</article>`;
        console.error(id, e);
      }
    }
    const mark = S.marks[id] || {};
    const sameHead = el.querySelector('.kit-variant-head');
    el.classList.toggle('liked', !!mark.like);
    if (sameHead) {
      el.querySelector('.kit-cards').innerHTML = cards;
      const like = el.querySelector('.kit-like');
      like.setAttribute('aria-pressed', !!mark.like);
      like.innerHTML = likeLabel(mark.like);
      return;
    }
    el.innerHTML = `<div class="kit-variant-head"><strong>${esc(vr.name)}</strong>${vr.why ? `<span>${esc(nb(vr.why))}</span>` : ''}${
      vr.from ? `<span class="kit-tech">Откуда: ${esc(nb(vr.from))}</span>` : ''
    }${vr.recharts ? `<span class="kit-tech">В Recharts: ${esc(nb(vr.recharts))}</span>` : ''}</div>
      <div class="kit-cards">${cards}</div>
      <div class="kit-mark"><button type="button" class="kit-like" aria-pressed="${!!mark.like}">${likeLabel(mark.like)}</button>
      <input class="kit-note" placeholder="Комментарий" value="${esc(mark.note || '')}"></div>`;
    const head = el.querySelector('.kit-variant-head');
    head.style.width = el.querySelector('.kit-cards').scrollWidth + 'px';
  }
  const likeLabel = (on) => (on ? '♥ Нравится' : '♡ Нравится');

  function updateCount() {
    const n = Object.values(S.marks).filter((m) => m.like).length;
    const el = document.querySelector('[data-count]');
    if (el) el.textContent = `Отмечено ${n} из ${variants.size}`;
  }

  function marksText(pageTitle, marks, list) {
    const liked = list.filter((vr) => marks[vr.id]?.like);
    const noted = list.filter((vr) => !marks[vr.id]?.like && marks[vr.id]?.note);
    const line = (vr) => `- ${vr.section ? vr.section + ' · ' : ''}${vr.name}${marks[vr.id]?.note ? ': ' + marks[vr.id].note : ''}`;
    let t = `${pageTitle} · отмечено ${liked.length}\n` + liked.map(line).join('\n');
    if (noted.length) t += `\nКомментарии без отметки\n` + noted.map(line).join('\n');
    return t;
  }

  /* ---------- События ---------- */
  document.addEventListener('pointerover', (e) => {
    if (!S) return;
    const vEl = e.target.closest('[data-variant]');
    const cardEl = e.target.closest('.kit-card');
    if (!vEl || !cardEl) {
      for (const id of Object.keys(S.hov)) {
        if (S.hov[id] != null) {
          S.hov[id] = null;
          renderVariant(id);
        }
      }
      return;
    }
    const id = vEl.dataset.variant;
    const iEl = e.target.closest('[data-i]');
    const idx = iEl ? +iEl.dataset.i : null;
    if ((S.hov[id] ?? null) !== idx) {
      S.hov[id] = idx;
      renderVariant(id);
    }
  });
  document.addEventListener('click', (e) => {
    if (!S) return;
    const t = e.target;
    const top = t.closest('[data-top]');
    const segBtn = t.closest('[data-seg] button');
    if (segBtn) {
      const segEl = segBtn.closest('[data-seg]');
      const val = segBtn.dataset.val;
      if (segEl.dataset.top === 'theme') S.theme = val;
      else if (segEl.dataset.top === 'slots') {
        const has = S.slots.includes(val);
        S.slots = has ? S.slots.filter((s) => s !== val) : [...S.slots, val].sort((a, b) => 'sml'.indexOf(a) - 'sml'.indexOf(b));
        if (!S.slots.length) S.slots = [val];
      } else if (segEl.dataset.ctl) S.ctl[segEl.dataset.ctl] = val;
      saveSettings();
      build();
      return;
    }
    if (top?.dataset.top === 'copy') {
      const list = [...variants.values()].map((vr) => ({ ...vr, section: vr.section.title }));
      const text = 'ОТМЕТКИ ВАРИАНТОВ · ' + marksText(P.title, S.marks, list);
      navigator.clipboard?.writeText(text).then(
        () => (top.textContent = 'Скопировано'),
        () => prompt('Скопируйте текст', text),
      );
      setTimeout(() => (top.textContent = 'Скопировать отмеченные'), 1600);
      return;
    }
    if (top?.dataset.top === 'reset') {
      S.theme = 'light';
      S.slots = P.slots || ['s', 'm'];
      S.glow = 0.35;
      S.ctl = Object.assign({}, ...(P.controls || []).map((k) => ({ [k.id]: k.value })));
      S.sel = {};
      saveSettings();
      build();
      return;
    }
    const like = t.closest('.kit-like');
    if (like) {
      const id = like.closest('[data-variant]').dataset.variant;
      const m = (S.marks[id] = S.marks[id] || {});
      m.like = !m.like;
      saveMarks();
      renderVariant(id);
      updateCount();
      return;
    }
    const iEl = t.closest('.kit-card [data-i]');
    if (iEl) {
      const id = iEl.closest('[data-variant]').dataset.variant;
      S.sel[id] = +iEl.dataset.i;
      renderVariant(id);
    }
  });
  document.addEventListener('input', (e) => {
    if (!S) return;
    const t = e.target;
    if (t.classList.contains('kit-note')) {
      const id = t.closest('[data-variant]').dataset.variant;
      const m = (S.marks[id] = S.marks[id] || {});
      m.note = t.value;
      saveMarks();
      return;
    }
    if (t.dataset.top === 'glow') {
      S.glow = +t.value;
      t.nextElementSibling.textContent = Math.round(S.glow * 100) + '%';
    } else if (t.dataset.top === 'only') {
      S.only = t.checked;
      document.querySelector('.kit').classList.toggle('kit-only-liked', S.only);
      return;
    } else if (t.dataset.ctl) {
      const k = (P.controls || []).find((x) => x.id === t.dataset.ctl);
      S.ctl[k.id] = t.type === 'checkbox' ? t.checked : +t.value;
      if (t.type === 'range') t.nextElementSibling.textContent = fmtCtl(k, S.ctl[k.id]);
    } else return;
    saveSettings();
    variants.forEach((_, id) => renderVariant(id));
  });

  window.Kit = {
    page,
    card,
    chip,
    open,
    big,
    hatch,
    mix,
    nb,
    esc,
    fmt,
    signed,
    pct,
    signedPct,
    shares,
    topParts,
    uid,
    c,
    data,
    store,
    marksText,
    SLOTS,
  };
})();
