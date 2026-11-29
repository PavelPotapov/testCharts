/* Варианты кольца, 28.11. Доли целого круглыми формами на общей основе kit/.
   Разделы от сильных к экспериментальным. У каждого варианта слоты 250 и 510, у некоторых 510 на 510 */
(function () {
  'use strict';
  const { card, big, open, fmt, signed, pct, mix, nb, esc, c, data } = Kit;
  const NB = ' ';
  const TAU = Math.PI * 2;

  /* ---------- Цвет ---------- */
  /* смесь двух токенов в OKLCH, по умолчанию с фоном графика: сплошной тон без прозрачности */
  const blend = (a, p, b = 'var(--chart-surface)') => `color-mix(in oklab, ${a} ${Math.round(p)}%, ${b})`;
  const STATUS = {
    positive: 'var(--data-green)',
    warning: 'var(--data-yellow-dark)',
    accent: c.accent,
    gray: c.gray,
    negative: 'var(--data-red)',
  };
  const TONES = [100, 74, 56, 42, 32, 24];

  /* ---------- Порядок цветов ----------
     24 цвета данных SDDS без серого: серый остаётся для «Прочего». Порядок общий для всех колец страницы
     в режиме «Цвета SDDS» и в варианте «яркая только выбранная». Свой порядок хранится в браузере */
  const ORDERS = {
    nika: {
      name: 'Выбор',
      why: 'Порядок, который собрала руками 29.11 на основе порядка из набора. Он основной: в нём кольца страницы по умолчанию',
      /* с 29.11 общий порядок всех страниц, источник в kit/kit.js */
      list: [...Kit.c.dataOrder],
    },
    kit: {
      name: 'Как сейчас в наборе',
      why: 'Первые семь как сейчас в общем наборе, дальше продолжение. Зелёный и красный в конце: у них свой смысл, хорошо и плохо',
      list: ['blue', 'orchid', 'arctic', 'yellow', 'electric-blue', 'fuchsia', 'orange', 'malachite', 'pink', 'spring', 'blue-mild', 'yellow-dark',
        'orchid-minor', 'arctic-minor', 'orange-minor', 'electric-blue-minor', 'fuchsia-minor', 'malachite-minor', 'yellow-minor', 'red-minor', 'green-minor', 'red', 'green', 'blue-minor'],
    },
    warm: {
      name: 'Холодный и тёплый по очереди',
      why: 'Холодный, тёплый, снова холодный: соседние доли никогда не сливаются, при этом цвета не кричат',
      list: ['blue', 'orange', 'arctic', 'fuchsia', 'electric-blue', 'yellow', 'malachite', 'pink', 'orchid', 'yellow-dark', 'blue-mild', 'spring',
        'electric-blue-minor', 'orange-minor', 'arctic-minor', 'fuchsia-minor', 'malachite-minor', 'red-minor', 'orchid-minor', 'yellow-minor', 'green-minor', 'red', 'green', 'blue-minor'],
    },
    gap: {
      name: 'В самый большой просвет',
      why: 'Каждый следующий цвет встаёт туда, где на круге оттенков больше всего свободного места. Первые три-четыре цвета самые разные',
      list: ['blue', 'orange', 'arctic', 'orchid', 'yellow', 'malachite', 'fuchsia', 'spring', 'electric-blue', 'pink', 'yellow-dark', 'blue-mild',
        'orange-minor', 'malachite-minor', 'orchid-minor', 'arctic-minor', 'fuchsia-minor', 'yellow-minor', 'electric-blue-minor', 'red-minor', 'green-minor', 'red', 'green', 'blue-minor'],
    },
    wheel: {
      name: 'По кругу оттенков',
      why: 'От синего через фиолетовый к тёплым и зелёным, шаг около шестой части круга. Кольцо выглядит цельной радугой, соседи всё равно разные',
      list: ['blue', 'orchid', 'pink', 'orange', 'yellow', 'spring', 'arctic', 'malachite', 'electric-blue', 'fuchsia', 'yellow-dark', 'blue-mild',
        'electric-blue-minor', 'orchid-minor', 'fuchsia-minor', 'red-minor', 'orange-minor', 'yellow-minor', 'arctic-minor', 'malachite-minor', 'green-minor', 'red', 'green', 'blue-minor'],
    },
  };
  const ORDER_KEY = 'variants28:koltso:order';
  function loadOrder() {
    try {
      const o = JSON.parse(localStorage.getItem(ORDER_KEY) || 'null');
      if (o && Array.isArray(o.list) && o.list.length === 24 && new Set(o.list).size === 24) {
        /* свой порядок, совпавший с готовым, показываем под его именем */
        const same = Object.keys(ORDERS).find((k) => ORDERS[k].list.join() === o.list.join());
        return same ? { base: same, list: [...ORDERS[same].list] } : o;
      }
    } catch (e) {}
    return { base: 'nika', list: [...ORDERS.nika.list] };
  }
  let ORDER = loadOrder();
  function saveOrder() {
    try {
      localStorage.setItem(ORDER_KEY, JSON.stringify(ORDER));
    } catch (e) {}
  }
  const lc = (t) => t[0].toLowerCase() + t.slice(1);
  const dataCol = (i) => `var(--data-${ORDER.list[i % 24]})`;
  /* mode: focus, tones, sdds, soft. other: цвет невыбранных в фокусе */
  function paint(P, mode, sel, { other = c.track } = {}) {
    const f = sel ?? 0;
    return P.list.map((p, i) => {
      const base = P.status ? STATUS[p.tone] : p.other ? c.gray : dataCol(i);
      if (mode === 'focus') return i === f ? c.accent : other;
      if (mode === 'tones') return p.other ? c.grayMinor : blend(c.accent, TONES[Math.min(i, TONES.length - 1)]);
      if (mode === 'soft') return sel == null || i === sel ? base : blend(base, 34);
      return base;
    });
  }

  /* ---------- Данные ---------- */
  /* Расходы 2025 по тем же статьям, итог 364 как в Kit.data.expenses.lastYear */
  const LAST = { 'Оплата труда': 168, ИТ: 78, Аренда: 50, Маркетинг: 42, Обучение: 12, Связь: 8, Командировки: 6 };
  function parts(ctx, force, cap = 9) {
    const st = force ? force === 'status' : ctx.v.data === 'status';
    if (st) {
      const src = data.statuses;
      const total = src.parts.reduce((a, p) => a + p.value, 0);
      const sh = Kit.shares(src.parts.map((p) => p.value));
      return {
        status: true,
        title: ctx.wide ? src.title : 'Инициативы',
        total,
        unit: 'инициатив',
        partUnit: 'из' + NB + fmt(total),
        whole: 'всех инициатив',
        list: src.parts.map((p, i) => ({ ...p, pct: sh[i] })),
        note: `<span class="kit-pos">${pct(sh[0])}</span> согласовано`,
      };
    }
    const src = data.expenses;
    const list = Kit.topParts(src.parts, Math.min(ctx.v.n, cap));
    const total = list.reduce((a, p) => a + p.value, 0);
    const sh = Kit.shares(list.map((p) => p.value));
    return {
      status: false,
      title: ctx.wide ? src.title : 'Расходы',
      total,
      unit: data.unit,
      partUnit: data.unit,
      whole: 'всех расходов',
      list: list.map((p, i) => ({ ...p, pct: sh[i], last: p.other ? p.of.reduce((a, n) => a + LAST[n], 0) : LAST[p.name] })),
      lastTotal: src.lastYear,
      note: `${signed(total - src.lastYear)} ${data.unit} к${NB}2025`,
    };
  }

  /* ---------- Геометрия ---------- */
  const r2 = (n) => Math.round(n * 100) / 100;
  const pt = (cx, cy, r, a) => [cx + r * Math.sin(a), cy - r * Math.cos(a)];
  const P2 = (cx, cy, r, a) => pt(cx, cy, r, a).map(r2).join(' ');
  const clamp = (v, a, b) => Math.max(a, Math.min(b, v));
  const clampTh = (th, R) => clamp(th, 3, R * 0.42);
  /* ширина текста с запасом, чтобы ничего не вылезало: 12 px кириллица */
  function tw(s, size = 12) {
    let w = 0;
    for (const ch of String(s)) w += ch === ' ' || ch === NB ? 0.3 : /[0-9]/.test(ch) ? 0.6 : ch === '%' ? 0.85 : /[А-ЯЁA-Z]/.test(ch) ? 0.72 : 0.6;
    return w * size;
  }

  /* Доля кольца: внутренний r0, внешний r1, углы по часовой от верха, скругление углов cr */
  function sector(cx, cy, r0, r1, a0, a1, cr = 0) {
    const span = a1 - a0;
    if (span <= 0.0005) return '';
    cr = Math.max(0, Math.min(cr, (r1 - r0) / 2, ((span * r0) / 2) * 0.96));
    const dO = cr / r1;
    const dI = cr / r0;
    const lO = span - 2 * dO > Math.PI ? 1 : 0;
    const lI = span - 2 * dI > Math.PI ? 1 : 0;
    const p = (r, a) => P2(cx, cy, r, a);
    return (
      `M${p(r1 - cr, a0)}Q${p(r1, a0)} ${p(r1, a0 + dO)}A${r2(r1)} ${r2(r1)} 0 ${lO} 1 ${p(r1, a1 - dO)}Q${p(r1, a1)} ${p(r1 - cr, a1)}` +
      `L${p(r0 + cr, a1)}Q${p(r0, a1)} ${p(r0, a1 - dI)}A${r2(r0)} ${r2(r0)} 0 ${lI} 0 ${p(r0, a0 + dI)}Q${p(r0, a0)} ${p(r0 + cr, a0)}Z`
    );
  }
  /* Дуга линией с круглыми или прямыми концами: для колец прогресса */
  function arcPath(cx, cy, r, a0, a1) {
    const span = Math.min(a1 - a0, TAU - 0.0001);
    if (span <= 0) return '';
    return `M${P2(cx, cy, r, a0)}A${r2(r)} ${r2(r)} 0 ${span > Math.PI ? 1 : 0} 1 ${P2(cx, cy, r, a0 + span)}`;
  }

  /* Кольцо из долей: R внешний радиус, th толщина. Возвращает svg и углы долей.
     Кольцо статичное: при наведении меняется только цвет, доли не сдвигаются (отметка 28.11).
     Под долями невидимые сектора без зазоров: наведение переходит с доли на долю, не проваливаясь в зазор */
  function ring(ctx, P, o) {
    const { cx, cy, r, th, colors, values } = o;
    const start = o.start ?? 0;
    const sweep = (o.end ?? TAU) - start;
    const vals = values || P.list.map((p) => p.value);
    const total = vals.reduce((a, b) => a + b, 0);
    const r0 = r - th;
    const gap = o.gap ?? ctx.v.gap;
    const ga = vals.length > 1 ? gap / (r - th / 2) : 0;
    const cr = (o.round ?? ctx.v.round) * (th / 2);
    const hitIn = Math.max(1, r0 - 3);
    const hitOut = r + 3;
    let a = start;
    let hit = '';
    let svg = '';
    const geo = [];
    vals.forEach((val, i) => {
      const span = (val / total) * sweep;
      const mid = a + span / 2;
      geo.push({ a0: a, a1: a + span, mid });
      const a0 = a + ga / 2;
      const a1 = Math.max(a0 + 0.002, a + span - ga / 2);
      hit += `<path d="${sector(cx, cy, hitIn, hitOut, a, a + span, 0)}" data-i="${i}" style="fill:transparent"/>`;
      svg += `<path d="${sector(cx, cy, r0, r, a0, a1, cr)}" style="fill:${colors[i]};pointer-events:none"/>`;
      a += span;
    });
    return { svg: hit + svg, geo };
  }

  /* ---------- Кусочки ---------- */
  const BH = (ctx) => ctx.h - 32 - 24 - 8;
  const IW = (ctx) => ctx.w - 32;
  const body = (inner, style = '') => `<div style="flex:1;min-height:0;margin-top:8px;position:relative;display:flex;flex-direction:column;${style}">${inner}</div>`;
  const openAbs = () => `<div style="position:absolute;right:0;bottom:0">${open()}</div>`;
  const num = (v, size) => `<div class="kit-big" style="font-size:${size}px;line-height:${size + 4}px">${v}</div>`;
  const smallCap = (t, extra = '') => `<div class="kit-cap small" style="${extra}">${t}</div>`;
  /* Коробка с кольцом: svg, центр поверх, слой поверх центра (плашка) */
  function box(w, h, svg, center = '', over = '', style = '') {
    return `<div style="position:relative;width:${w}px;height:${h}px;flex:none;${style}">
      <svg width="${w}" height="${h}" viewBox="0 0 ${w} ${h}">${svg}</svg>
      ${center ? `<div style="position:absolute;inset:0;display:flex;flex-direction:column;align-items:center;justify-content:center;text-align:center;pointer-events:none">${center}</div>` : ''}
      ${over ? `<svg width="${w}" height="${h}" viewBox="0 0 ${w} ${h}" style="position:absolute;left:0;top:0;pointer-events:none">${over}</svg>` : ''}
    </div>`;
  }
  const totalCenter = (P, size, cap = 'Всего') => `${smallCap(cap)}${num(fmt(P.total), size)}${smallCap(esc(P.unit))}`;
  function partCenter(P, i, size, maxW) {
    const p = P.list[i];
    return `<div class="kit-cap small kit-ellipsis" style="max-width:${maxW}px">${esc(p.name)}</div>${num(fmt(p.value), size)}${smallCap(`<span class="kit-acc">${pct(p.pct)}</span>`)}`;
  }
  /* Тихая строка остальных долей. Не выбирается наведением: иначе выбор прыгает по соседям */
  function quiet(P, cols, sel, { width, lines = 1, dots = false } = {}) {
    let lineW = 0;
    let line = 1;
    const items = [];
    for (const [i, p] of P.list.entries()) {
      if (i === sel) continue;
      const w = tw(p.name + ' ' + pct(p.pct)) + (dots ? 12 : 0) + 12;
      if (w > width) continue;
      if (lineW + w > width) {
        if (line >= lines) break;
        line += 1;
        lineW = 0;
      }
      lineW += w;
      items.push(
        `<span style="white-space:nowrap;display:inline-flex;align-items:center;gap:4px">${
          dots ? `<i style="width:8px;height:8px;border-radius:50%;flex:none;background:${cols[i]}"></i>` : ''
        }${esc(p.name)} <b style="font-weight:600;color:var(--text-secondary)">${pct(p.pct)}</b></span>`,
      );
    }
    return `<div class="kit-cap small" style="display:flex;flex-wrap:wrap;gap:0 12px;color:var(--text-tertiary)">${items.join('')}</div>`;
  }
  /* Строки списка: метка, название, процент, сумма. Выбранная строка на нейтральной плашке: доли цветные, акцентная плашка спорила бы с цветом доли */
  function rows(P, cols, sel, { sums = true, mark = 'square', rowH = 22, max = 99 } = {}) {
    return P.list
      .slice(0, max)
      .map((p, i) => {
        const on = i === sel;
        const m =
          mark === 'square'
            ? `<i style="width:10px;height:10px;border-radius:3px;flex:none;background:${cols[i]}"></i>`
            : `<i style="width:8px;height:8px;border-radius:50%;flex:none;background:${cols[i]}"></i>`;
        return `<div data-i="${i}" style="display:flex;align-items:center;gap:8px;height:${rowH}px;padding:0 6px;border-radius:8px;${on ? `background:${c.track}` : ''}">
          ${m}<span class="kit-ellipsis" style="flex:1;font-size:12px;color:${c.ink};${on ? 'font-weight:600' : ''}">${esc(p.name)}</span>
          <b style="font-size:12px;font-weight:600;${on ? `color:${c.ink}` : ''}">${pct(p.pct)}</b>
          ${sums ? `<span style="font-size:12px;color:${c.secondary};min-width:30px;text-align:right">${fmt(p.value)}</span>` : ''}
        </div>`;
      })
      .join('');
  }
  /* Процент выбранной доли: у статусов цветом смысла, у остальных акцентом */
  const accCls = (P, i) => (P.status ? { positive: 'kit-pos', negative: 'kit-neg', warning: 'kit-warn' }[P.list[i].tone] || 'kit-acc' : 'kit-acc');
  /* Колонка «Число справа» для слота 510: название доли, крупное число, процент, тихая строка и кнопка */
  function numberRight(ctx, P, i, cols, { width, dots = false, extra = '' } = {}) {
    const p = P.list[i];
    /* колонка по центру высоты, кнопка отдельно в правом нижнем углу: общее правило 510, 29.11 */
    return `<div style="flex:1;min-width:0;display:flex;flex-direction:column;justify-content:center;gap:2px;position:relative">
      <div class="kit-cap kit-ellipsis">${esc(p.name)}</div>
      ${big(fmt(p.value), P.partUnit, 40)}
      <div class="kit-cap"><span class="${accCls(P, i)}">${pct(p.pct)}</span> ${P.whole}</div>
      ${extra}
      <div style="min-width:0;margin:10px 40px 0 0">${quiet(P, cols, i, { width: width - 48, lines: 4, dots })}</div>
      <div style="position:absolute;right:0;bottom:0">${open()}</div>
    </div>`;
  }
  /* Процент снаружи доли: одинаковый зазор от дуги, якорь по стороне */
  function outLabel(cx, cy, r, a) {
    const s = Math.sin(a);
    const co = Math.cos(a);
    const anchor = s > 0.3 ? 'start' : s < -0.3 ? 'end' : 'middle';
    return { x: cx + r * s, y: cy - r * co - co * 3, anchor };
  }
  /* Тёмная плашка у доли, как в примере */
  function tip(L, label, value, W, H) {
    const w = tw(label) + tw(value) + 22;
    const h = 24;
    let x = L.anchor === 'start' ? L.x - 4 : L.anchor === 'end' ? L.x - w + 4 : L.x - w / 2;
    x = clamp(x, 0, W - w);
    const y = clamp(L.y - h / 2, 0, H - h);
    return `<rect x="${r2(x)}" y="${r2(y)}" width="${r2(w)}" height="${h}" rx="8" style="fill:var(--surface-solid-default)"/>
      <text x="${r2(x + 8)}" y="${r2(y + 16)}" font-size="12" style="fill:var(--chart-surface)">${esc(label)}<tspan dx="6" font-weight="600">${value}</tspan></text>`;
  }

  /* ---------- Варианты ---------- */

  /* Капсулы с зазорами, проценты снаружи, итог в центре, плашка у доли. Развитие примера */
  function capsOut(ctx) {
    const P = parts(ctx);
    const sel = ctx.sel;
    const cols = paint(P, ctx.v.palette, sel);
    const bh = BH(ctx);
    const size = bh;
    const pad = 24;
    const R = size / 2 - pad;
    const th = clampTh(ctx.v.thick, R);
    const cx = size / 2;
    const cy = size / 2;
    const g = ring(ctx, P, { cx, cy, r: R, th, colors: cols, sel });
    const minPct = ctx.wide ? 3 : 4;
    let labels = '';
    P.list.forEach((p, i) => {
      if (i === sel || p.pct < minPct) return;
      const L = outLabel(cx, cy, R + 7, g.geo[i].mid);
      labels += `<text data-i="${i}" x="${r2(L.x)}" y="${r2(L.y)}" text-anchor="${L.anchor}" dominant-baseline="central" font-size="12" style="fill:${c.secondary}">${pct(p.pct)}</text>`;
    });
    const over = sel != null ? tip(outLabel(cx, cy, R + 7, g.geo[sel].mid), P.list[sel].name, pct(P.list[sel].pct), size, size) : '';
    const hole = 2 * (R - th);
    const center = totalCenter(P, hole >= 100 ? 32 : 24);
    const ringBox = box(size, size, g.svg + labels, center, over);
    if (!ctx.wide) return card(ctx, { title: P.title, body: body(ringBox + openAbs()) });
    /* легенда по центру высоты кольца, но не ниже кнопки: при семи строках поднимается чуть выше центра.
       Крупной версии 510 на 510 нет: 29.11 попросила её не добавлять */
    const listH = P.list.length * 20;
    const top = Math.max(0, Math.min((bh - listH) / 2, bh - 36 - listH));
    const list = `<div style="flex:1;min-width:0;padding-top:${r2(top)}px">${rows(P, cols, sel, { sums: false, rowH: 20 })}</div>`;
    return card(ctx, { title: P.title, body: body(ringBox + list + openAbs(), 'flex-direction:row;gap:16px') });
  }

  /* Стопка в центре: плашка с процентом, название, сумма крупно, «из итога» */
  function stackCenter(ctx) {
    const P = parts(ctx);
    const sel = ctx.sel ?? 0;
    const cols = paint(P, ctx.v.palette, sel);
    const bh = BH(ctx);
    const size = ctx.tall ? 400 : ctx.wide ? bh : bh - 8;
    const R = size / 2 - 5;
    const th = clampTh(ctx.v.thick, R * 0.5);
    const g = ring(ctx, P, { cx: size / 2, cy: size / 2, r: R, th, colors: cols, sel });
    const p = P.list[sel];
    const hole = 2 * (R - th);
    const fs = ctx.tall ? 48 : hole >= 130 ? 32 : 24;
    const center = `<span style="display:inline-block;padding:2px 8px;border-radius:999px;background:${c.track};font-size:12px;line-height:16px;font-weight:600;margin-bottom:6px">${pct(p.pct)}</span>
      <div class="kit-cap small kit-ellipsis" style="max-width:${hole * 0.8}px">${esc(p.name)}</div>
      ${num(fmt(p.value), fs)}
      ${smallCap(`из${NB}${fmt(P.total)}${P.status ? '' : ' ' + esc(P.unit)}`)}`;
    const ringBox = box(size, size, g.svg, center);
    if (!ctx.wide) return card(ctx, { title: P.title, body: body(`<div style="margin-left:4px">${ringBox}</div>${openAbs()}`) });
    if (ctx.tall) return card(ctx, { title: P.title, body: body(`<div style="display:flex;justify-content:center">${ringBox}</div>${openAbs()}`) });
    const right = `<div style="flex:1;min-width:0;display:flex;flex-direction:column;gap:2px">
      <div class="kit-cap">Всего за${NB}${data.year}</div>${big(fmt(P.total), P.unit, 40)}<div class="kit-cap">${P.note}</div>
      <div class="kit-spacer"></div><div style="align-self:flex-end">${open()}</div></div>`;
    return card(ctx, { title: P.title, body: body(ringBox + right, 'flex-direction:row;gap:24px') });
  }

  /* Подписи у долей выносками в две колонки вместо легенды */
  function callouts(ctx) {
    const P = parts(ctx);
    const sel = ctx.sel;
    const cols = paint(P, ctx.v.palette, sel);
    const W = IW(ctx);
    const H = BH(ctx);
    const R = ctx.tall ? 96 : 74;
    const th = clampTh(ctx.v.thick, R);
    const cx = W / 2;
    const cy = ctx.tall ? H / 2 - 30 : H / 2;
    const g = ring(ctx, P, { cx, cy, r: R, th, colors: cols, sel });
    const side = { left: [], right: [] };
    P.list.forEach((p, i) => {
      const a = g.geo[i].mid;
      side[Math.sin(a) >= 0 ? 'right' : 'left'].push({ i, a, y: cy - (R + 10) * Math.cos(a) });
    });
    const gapY = 34;
    let svg = g.svg;
    for (const [name, list] of Object.entries(side)) {
      list.sort((a, b) => a.y - b.y);
      const maxY = name === 'right' ? H - 52 : (ctx.tall ? H - 60 : H - 18);
      list.forEach((l, k) => (l.y = Math.max(l.y, k ? list[k - 1].y + gapY : 18)));
      for (let k = list.length - 1; k >= 0; k--) list[k].y = Math.min(list[k].y, k < list.length - 1 ? list[k + 1].y - gapY : maxY);
      list.forEach((l) => (l.y = Math.max(l.y, 18)));
      const dir = name === 'right' ? 1 : -1;
      const lx = cx + dir * (R + 28);
      const ex = cx + dir * (R + 16);
      list.forEach(({ i, a, y }) => {
        const p = P.list[i];
        const on = i === sel;
        const [ax, ay] = pt(cx, cy, R + 3, a);
        svg += `<path d="M${r2(ax)} ${r2(ay)}L${r2(ex)} ${r2(y)}L${r2(lx - dir * 4)} ${r2(y)}" style="fill:none;stroke:${on ? c.accent : mix(c.ink, 28)};stroke-width:1"/>`;
        svg += `<g data-i="${i}"><text x="${r2(lx)}" y="${r2(y - 5)}" text-anchor="${dir > 0 ? 'start' : 'end'}" font-size="12" style="fill:${on ? c.ink : c.secondary}">${esc(p.name)}</text>
          <text x="${r2(lx)}" y="${r2(y + 12)}" text-anchor="${dir > 0 ? 'start' : 'end'}" font-size="14" style="fill:${c.ink}"><tspan font-weight="600">${pct(p.pct)}</tspan><tspan dx="6" font-size="12" style="fill:${c.secondary}">${fmt(p.value)}</tspan></text></g>`;
      });
    }
    const hole = 2 * (R - th);
    const center = `<div style="position:absolute;left:${cx - hole / 2}px;top:${cy - hole / 2}px;width:${hole}px;height:${hole}px;display:flex;flex-direction:column;align-items:center;justify-content:center;pointer-events:none;text-align:center">${num(fmt(P.total), hole >= 100 ? 32 : 24)}${smallCap(esc(P.unit))}</div>`;
    const foot = ctx.tall ? `<div style="position:absolute;left:0;bottom:4px" class="kit-cap">${P.note}</div>` : '';
    return card(ctx, { title: P.title, body: body(`<div style="position:relative;width:${W}px;height:${H}px"><svg width="${W}" height="${H}" viewBox="0 0 ${W} ${H}">${svg}</svg>${center}${foot}</div>${openAbs()}`) });
  }

  /* Сначала итог, потом разбивка: сколько всего, затем на что. Так смотрят расходы (отметка 29.11).
     Итог крупно рядом с кнопкой, ниже строки долей с суммами, в кольце процент выбранной доли */
  function totalFirst(ctx, P, mode) {
    const sel = ctx.sel ?? 0;
    const cols = paint(P, mode, sel);
    const p = P.list[sel];
    const n = P.list.length;
    const head = (size) =>
      `<div class="kit-row" style="align-items:flex-start"><div style="min-width:0">${smallCap(ctx.wide ? `Всего за${NB}${data.year}` : 'Всего')}${big(fmt(P.total), P.unit, size)}</div>${open()}</div>`;
    const dot = (i) => `<i style="width:8px;height:8px;border-radius:50%;flex:none;background:${cols[i]}"></i>`;
    /* выбранная доля основным цветом текста, в 510 ещё и полужирным: в 250 полужирное название не помещается */
    const nameEl = (q, i) => `<span class="kit-ellipsis" style="font-size:12px;color:${i === sel ? c.ink : c.secondary};${i === sel && ctx.wide ? 'font-weight:600' : ''}">${esc(q.name)}</span>`;
    if (!ctx.wide) {
      /* в 250: сумма первой, название сразу за ней, как в кольце со списком */
      const size = 80;
      const R = size / 2 - 3;
      const g = ring(ctx, P, { cx: size / 2, cy: size / 2, r: R, th: clampTh(ctx.v.thick * 0.8, R), colors: cols, sel });
      const center = num(`<span class="${accCls(P, sel)}">${pct(p.pct)}</span>`, 2 * (R - 0.8 * ctx.v.thick) >= 52 ? 18 : 14);
      const sumW = Math.max(...P.list.map((q) => tw(fmt(q.value), 13))) + 2;
      const rowH = Math.min(19, Math.floor((size + 10) / n));
      const list = P.list
        .map((q, i) => `<div data-i="${i}" style="display:flex;align-items:center;gap:6px;height:${rowH}px;min-width:0">${dot(i)}<b style="font-size:13px;font-weight:600;flex:none;width:${r2(sumW)}px;text-align:right">${fmt(q.value)}</b>${nameEl(q, i)}</div>`)
        .join('');
      const b = `${head(32)}<div style="display:flex;gap:10px;align-items:center;margin-top:10px">${box(size, size, g.svg, center)}<div style="flex:1;min-width:0">${list}</div></div>`;
      return card(ctx, { title: P.title, body: body(b) });
    }
    const size = BH(ctx);
    const R = size / 2 - 5;
    const th = clampTh(ctx.v.thick * 1.25, R);
    const g = ring(ctx, P, { cx: size / 2, cy: size / 2, r: R, th, colors: cols, sel });
    const hole = 2 * (R - th);
    const center = `${num(`<span class="${accCls(P, sel)}">${pct(p.pct)}</span>`, hole >= 110 ? 32 : 24)}<div class="kit-cap small kit-ellipsis" style="max-width:${r2(hole * 0.8)}px">${esc(p.name)}</div>`;
    /* до пяти долей одной колонкой с процентом и суммой, больше пяти двумя колонками с суммой */
    const two = n > 5;
    const rowH = 20;
    const rowHtml = (q, i) =>
      `<div data-i="${i}" style="display:flex;align-items:center;gap:6px;height:${rowH}px;min-width:0">${dot(i)}<span style="flex:1;min-width:0;display:flex">${nameEl(q, i)}</span>${
        two ? '' : `<span style="font-size:12px;color:${c.secondary};width:34px;text-align:right;flex:none">${pct(q.pct)}</span>`
      }<b style="font-size:13px;font-weight:600;width:30px;text-align:right;flex:none">${fmt(q.value)}</b></div>`;
    const list = two
      ? `<div style="display:grid;grid-template-columns:1fr 1fr;grid-auto-flow:column;grid-template-rows:repeat(${Math.ceil(n / 2)}, ${rowH}px);gap:0 16px">${P.list.map(rowHtml).join('')}</div>`
      : P.list.map(rowHtml).join('');
    const right = `<div style="flex:1;min-width:0;display:flex;flex-direction:column;justify-content:center">${head(40)}<div style="margin-top:10px">${list}</div></div>`;
    return card(ctx, { title: P.title, body: body(box(size, size, g.svg, center) + right, 'flex-direction:row;gap:24px') });
  }

  /* Компоновка «Фокус на доле»: кольцо, процент выбранной, её сумма крупно, остальные тихой строкой.
     Остальные варианты раздела про цвет начинают с итога, см. totalFirst */
  function colorLayout(ctx, P, mode, { other = c.track } = {}) {
    if (mode !== 'focus') return totalFirst(ctx, P, mode);
    const sel = ctx.sel ?? 0;
    const cols = paint(P, mode, sel, { other });
    const dots = mode !== 'focus';
    const p = P.list[sel];
    if (!ctx.wide) {
      /* В 250 как в 510: кольцо слева, число справа. Процент доли в отверстии, остальные тихой строкой снизу */
      const size = 108;
      const R = size / 2 - 5;
      const th = clampTh(ctx.v.thick, R);
      const g = ring(ctx, P, { cx: size / 2, cy: size / 2, r: R, th, colors: cols, sel });
      const center = num(`<span class="${accCls(P, sel)}">${pct(p.pct)}</span>`, 2 * (R - th) >= 56 ? 20 : 16);
      const right = `<div style="flex:1;min-width:0;display:flex;flex-direction:column;justify-content:center;gap:2px">
        <div class="kit-cap" style="overflow:hidden;display:-webkit-box;-webkit-line-clamp:2;-webkit-box-orient:vertical;overflow-wrap:anywhere">${esc(p.name)}</div>
        ${num(fmt(p.value), 32)}${smallCap(esc(P.partUnit))}</div>`;
      const b = `<div style="display:flex;gap:14px">${box(size, size, g.svg, center)}${right}</div>
        <div class="kit-spacer"></div>
        <div class="kit-row" style="align-items:flex-end"><div style="min-width:0;flex:1">${quiet(P, cols, sel, { width: IW(ctx) - 44, lines: 2, dots })}</div>${open()}</div>`;
      return card(ctx, { title: P.title, body: body(b) });
    }
    const size = BH(ctx);
    const R = size / 2 - 5;
    const th = clampTh(ctx.v.thick * 1.25, R);
    const g = ring(ctx, P, { cx: size / 2, cy: size / 2, r: R, th, colors: cols, sel });
    const center = totalCenter(P, 2 * (R - th) >= 100 ? 32 : 24);
    const width = IW(ctx) - size - 24;
    return card(ctx, { title: P.title, body: body(box(size, size, g.svg, center) + numberRight(ctx, P, sel, cols, { width, dots }), 'flex-direction:row;gap:24px') });
  }

  /* Тонкий обод вокруг крупного итога */
  function rim(ctx) {
    const P = parts(ctx);
    const sel = ctx.sel;
    const cols = paint(P, ctx.v.palette, sel);
    const th = clamp(Math.round(ctx.v.thick / 3), 3, 10);
    if (!ctx.wide) {
      const size = 148;
      const R = size / 2 - 4;
      const g = ring(ctx, P, { cx: size / 2, cy: size / 2, r: R, th, colors: cols, sel, gap: ctx.v.gap * 0.75 });
      const center = sel == null ? `${num(fmt(P.total), 40)}${smallCap(esc(P.unit))}` : partCenter(P, sel, 32, size * 0.7);
      const b = `<div style="display:flex;justify-content:center">${box(size, size, g.svg, center)}</div><div class="kit-spacer"></div>
        <div class="kit-row"><div class="kit-cap small">${P.note}</div>${open()}</div>`;
      return card(ctx, { title: P.title, body: body(b) });
    }
    const size = BH(ctx);
    const R = size / 2 - 4;
    const g = ring(ctx, P, { cx: size / 2, cy: size / 2, r: R, th, colors: cols, sel, gap: ctx.v.gap * 0.75 });
    const center = `${smallCap('Всего')}${num(fmt(P.total), 48)}${smallCap(esc(P.unit))}`;
    const i = sel ?? 0;
    const dots = ctx.v.palette !== 'focus';
    return card(ctx, { title: P.title, body: body(box(size, size, g.svg, center) + numberRight(ctx, P, i, cols, { width: IW(ctx) - size - 24, dots }), 'flex-direction:row;gap:24px') });
  }

  /* Кольцо прогресса одной доли: «45% расходов на оплату труда» */
  function progressRing(size, th, share, color, ctx, center) {
    const cx = size / 2;
    const R = size / 2 - th / 2 - 1;
    const cap = ctx.v.round >= 0.5 ? 'round' : 'butt';
    const svg = `<circle cx="${cx}" cy="${cx}" r="${r2(R)}" style="fill:none;stroke:${c.track};stroke-width:${th}"/>
      <path d="${arcPath(cx, cx, R, 0, share * TAU)}" style="fill:none;stroke:${color};stroke-width:${th};stroke-linecap:${cap}"/>`;
    return box(size, size, svg, center);
  }
  function progressOne(ctx) {
    const P = parts(ctx);
    const sel = ctx.sel ?? 0;
    const p = P.list[sel];
    const cols = paint(P, 'focus', sel);
    const pick = P.list
      .map((q, i) => `<span data-i="${i}" style="padding:2px 8px;border-radius:999px;font-size:12px;line-height:16px;white-space:nowrap;${i === sel ? `background:${mix(c.accent, 12)};color:${c.accentText};font-weight:600` : `color:${c.secondary}`}">${esc(q.name)}</span>`);
    if (!ctx.wide) {
      const size = 116;
      const th = clamp(ctx.v.thick, 6, 22);
      const ringHtml = progressRing(size, th, p.pct / 100, c.accent, ctx, num(pct(p.pct), 32));
      /* выбор доли подписями в одну строку: сколько поместится */
      let w = 0;
      const fit = [];
      pick.forEach((h, i) => {
        const ww = tw(P.list[i].name) + 18;
        if (w + ww <= IW(ctx) - 4) {
          fit.push(h);
          w += ww;
        }
      });
      const b = `<div style="display:flex;justify-content:center">${ringHtml}</div>
        <div style="display:flex;margin-top:8px">${fit.join('')}</div><div class="kit-spacer"></div>
        <div class="kit-row"><div style="min-width:0"><div class="kit-cap kit-ellipsis" style="color:${c.ink}">${esc(p.name)}</div><div class="kit-cap small">${fmt(p.value)} из${NB}${fmt(P.total)}${P.status ? '' : ' ' + esc(P.unit)}</div></div>${open()}</div>`;
      return card(ctx, { title: P.title, body: body(b) });
    }
    const size = BH(ctx);
    const th = clamp(ctx.v.thick * 1.25, 8, 30);
    const ringHtml = progressRing(size, th, p.pct / 100, c.accent, ctx, `${num(pct(p.pct), 48)}${smallCap(P.whole)}`);
    const width = IW(ctx) - size - 24;
    let line = 1;
    let lw = 0;
    const fit = [];
    pick.forEach((h, i) => {
      const ww = tw(P.list[i].name) + 18;
      if (lw + ww > width) {
        line += 1;
        lw = 0;
      }
      if (line <= 3) {
        fit.push(h);
        lw += ww;
      }
    });
    const right = `<div style="flex:1;min-width:0;display:flex;flex-direction:column;gap:2px">
      <div class="kit-cap">${esc(p.name)}</div>${big(fmt(p.value), P.partUnit, 40)}
      <div style="display:flex;flex-wrap:wrap;gap:4px 0;margin-top:10px">${fit.join('')}</div>
      <div class="kit-spacer"></div><div style="align-self:flex-end">${open()}</div></div>`;
    return card(ctx, { title: P.title, body: body(ringHtml + right, 'flex-direction:row;gap:24px') });
  }

  /* Маленькие кольца: каждая доля своим кольцом от целого */
  function miniRings(ctx) {
    const P = parts(ctx);
    const sel = ctx.sel ?? 0;
    const k = ctx.wide ? Math.min(P.list.length, 5) : 3;
    const cell = ctx.wide ? IW(ctx) / 5 : IW(ctx) / 3;
    const size = ctx.wide ? 76 : 62;
    const th = clamp(ctx.v.thick * 0.5, 4, 10);
    const cells = P.list
      .slice(0, k)
      .map((p, i) => {
        const col = i === sel ? c.accent : blend(c.gray, 55);
        return `<div data-i="${i}" style="width:${cell}px;display:flex;flex-direction:column;align-items:center;gap:4px">
        ${progressRing(size, th, p.pct / 100, col, ctx, `<b style="font-size:14px;font-weight:600">${pct(p.pct)}</b>`)}
        <div class="kit-cap small" style="max-width:${cell - 6}px;text-align:center;overflow:hidden;display:-webkit-box;-webkit-line-clamp:2;-webkit-box-orient:vertical;hyphens:auto;overflow-wrap:anywhere;${i === sel ? `color:${c.accentText}` : ''}">${esc(p.name)}</div></div>`;
      })
      .join('');
    const rest = P.list.slice(k);
    const restPct = rest.reduce((a, p) => a + p.pct, 0);
    const restLine = rest.length && !ctx.wide ? `<div class="kit-cap small">Остальное${NB}${pct(restPct)}</div>` : `<div class="kit-cap small">${P.note}</div>`;
    const b = `<div style="display:flex">${cells}</div><div class="kit-spacer"></div>
      <div class="kit-row"><div>${big(fmt(P.total), P.unit, ctx.wide ? 40 : 32)}${restLine}</div>${open()}</div>`;
    return card(ctx, { title: P.title, body: body(b) });
  }

  /* Полукольцо во всю ширину */
  function half(ctx) {
    const P = parts(ctx);
    const sel = ctx.sel;
    const cols = paint(P, ctx.v.palette, sel);
    const W = ctx.wide ? 300 : IW(ctx);
    const R = W / 2 - 2;
    const th = clampTh(ctx.v.thick * 1.25, R * 0.5);
    const H = R + 6;
    const g = ring(ctx, P, { cx: W / 2, cy: R + 2, r: R, th, colors: cols, sel, start: -Math.PI / 2, end: Math.PI / 2 });
    const inner = sel == null ? `${smallCap('Всего')}${num(fmt(P.total), 32)}` : `<div class="kit-cap small kit-ellipsis" style="max-width:${R}px">${esc(P.list[sel].name)}</div>${num(fmt(P.list[sel].value), 32)}`;
    const center = `<div style="position:absolute;left:0;right:0;bottom:0;display:flex;flex-direction:column;align-items:center;pointer-events:none">${inner}${smallCap(sel == null ? esc(P.unit) : `<span class="kit-acc">${pct(P.list[sel].pct)}</span>`)}</div>`;
    const arc = `<div style="position:relative;width:${W}px;height:${H + 16}px;flex:none"><svg width="${W}" height="${H}" viewBox="0 0 ${W} ${H}">${g.svg}</svg>${center}</div>`;
    const dots = ctx.v.palette !== 'focus';
    if (!ctx.wide) {
      const b = `${arc}<div class="kit-spacer"></div><div class="kit-row"><div style="min-width:0;flex:1">${quiet(P, cols, sel, { width: IW(ctx) - 48, lines: 2, dots })}</div>${open()}</div>`;
      return card(ctx, { title: P.title, body: body(b) });
    }
    return card(ctx, { title: P.title, body: body(`<div style="display:flex;align-items:center">${arc}</div>` + numberRight(ctx, P, sel ?? 0, cols, { width: IW(ctx) - W - 24, dots }), 'flex-direction:row;gap:24px') });
  }

  /* Кольцо из ста точек: точка это один процент */
  function dots100(ctx) {
    const P = parts(ctx);
    const sel = ctx.sel;
    const cols = paint(P, ctx.v.palette, sel, { other: c.grayMinor });
    const size = ctx.wide ? BH(ctx) : 172;
    const R = size / 2 - 6;
    const cx = size / 2;
    const r = ctx.v.dot;
    let svg = ring(ctx, P, { cx, cy: cx, r: R + 4, th: 4 * r + 10, colors: P.list.map(() => 'transparent'), gap: 0 }).svg;
    let k = 0;
    /* два ряда по пятьдесят: точки крупнее, каждая по-прежнему один процент */
    const rowGap = r * 2 + 2;
    P.list.forEach((p, i) => {
      for (let j = 0; j < p.pct; j++, k++) {
        const [x, y] = pt(cx, cx, R - r - (k % 2) * rowGap, ((Math.floor(k / 2) + 0.5) / 50) * TAU);
        svg += `<circle data-i="${i}" cx="${r2(x)}" cy="${r2(y)}" r="${r2(r)}" style="fill:${cols[i]}"/>`;
      }
    });
    const center = sel == null ? totalCenter(P, 32) : partCenter(P, sel, 32, size * 0.6);
    if (!ctx.wide) return card(ctx, { title: P.title, body: body(`<div style="margin-left:${(IW(ctx) - size) / 2}px">${box(size, size, svg, center)}</div>${openAbs()}`) });
    const dotsLegend = ctx.v.palette !== 'focus';
    return card(ctx, { title: P.title, body: body(box(size, size, svg, center) + numberRight(ctx, P, sel ?? 0, cols, { width: IW(ctx) - size - 24, dots: dotsLegend }), 'flex-direction:row;gap:24px') });
  }

  /* Концентрические кольца: каждая доля своей дорожкой, три четверти круга это 100% */
  function concentric(ctx) {
    const P = parts(ctx, null, 5);
    const sel = ctx.sel ?? 0;
    const cols = paint(P, ctx.v.palette, sel, { other: blend(c.gray, 55) });
    const W = ctx.wide ? 290 : IW(ctx);
    const R = ctx.wide ? 90 : 84;
    const cx = W - R - 2;
    const cy = R + 2;
    const n = P.list.length;
    const step = (R - 10) / n;
    const th = clamp(step - clamp(ctx.v.gap, 2, step - 4), 4, 20);
    const cap = ctx.v.round >= 0.5 ? 'round' : 'butt';
    const FULL = TAU * 0.75;
    let svg = '';
    P.list.forEach((p, i) => {
      const r = R - i * step - th / 2;
      svg += `<path d="${arcPath(cx, cy, r, 0, FULL)}" style="fill:none;stroke:${c.track};stroke-width:${r2(th)};stroke-linecap:${cap}"/>`;
      svg += `<path data-i="${i}" d="${arcPath(cx, cy, r, 0, (p.pct / 100) * FULL)}" style="fill:none;stroke:${cols[i]};stroke-width:${r2(th)};stroke-linecap:${cap}"/>`;
      let name = p.name;
      const room = cx - 10 - tw(' ' + pct(p.pct));
      while (tw(name) > room && name.length > 3) name = name.slice(0, -2) + '…';
      svg += `<text data-i="${i}" x="${r2(cx - 10)}" y="${r2(cy - r)}" text-anchor="end" dominant-baseline="central" font-size="12" style="fill:${i === sel ? c.ink : c.secondary}">${esc(name)}<tspan dx="4" font-weight="600" style="fill:${c.ink}">${pct(p.pct)}</tspan></text>`;
    });
    const rb = `<svg width="${W}" height="${2 * R + 4}" viewBox="0 0 ${W} ${2 * R + 4}" style="flex:none">${svg}</svg>`;
    if (!ctx.wide) return card(ctx, { title: P.title, body: body(rb + openAbs()) });
    return card(ctx, { title: P.title, body: body(rb + numberRight(ctx, P, sel, cols, { width: IW(ctx) - W - 24 }), 'flex-direction:row;gap:24px') });
  }

  /* Два кольца год к году: снаружи 2026, внутри 2025 */
  function yoy(ctx) {
    const P = parts(ctx, 'exp');
    const sel = ctx.sel;
    const cols = paint(P, ctx.v.palette, sel);
    const inner = cols.map((col) => (col === c.track ? c.track : blend(col, 45)));
    const size = ctx.wide ? BH(ctx) : 160;
    const R = size / 2 - 5;
    const th = clampTh(ctx.v.thick, R * 0.5);
    const R2 = R - th - 5;
    const th2 = Math.max(4, th * 0.55);
    const a = ring(ctx, P, { cx: size / 2, cy: size / 2, r: R, th, colors: cols, sel });
    const b = ring(ctx, P, { cx: size / 2, cy: size / 2, r: R2, th: th2, colors: inner, sel, values: P.list.map((p) => p.last) });
    const hole = 2 * (R2 - th2);
    const fs = hole >= 100 ? 32 : 24;
    const center =
      sel == null
        ? `${num(fmt(P.total), fs)}${smallCap(esc(P.unit))}${smallCap(`${signed(Math.round(((P.total - P.lastTotal) / P.lastTotal) * 100))}% к${NB}2025`)}`
        : `<div class="kit-cap small kit-ellipsis" style="max-width:${hole * 0.85}px">${esc(P.list[sel].name)}</div>${num(fmt(P.list[sel].value), fs)}${smallCap(`${fmt(P.list[sel].last)} в${NB}2025`)}`;
    const ringHtml = box(size, size, a.svg + b.svg, center);
    const legend = `<div class="kit-cap small" style="color:var(--text-tertiary)">Снаружи ${data.year}, внутри 2025</div>`;
    if (!ctx.wide) return card(ctx, { title: P.title, body: body(`<div style="display:flex;justify-content:center">${ringHtml}</div><div style="margin-top:6px">${legend}</div>${openAbs()}`) });
    const i = sel ?? 0;
    const p = P.list[i];
    const d = p.value - p.last;
    const right = `<div style="flex:1;min-width:0;display:flex;flex-direction:column;gap:2px">
      <div class="kit-cap kit-ellipsis">${esc(p.name)}</div>${big(fmt(p.value), P.unit, 40)}
      <div class="kit-cap">${d === 0 ? 'Как в' + NB + '2025' : `<b style="font-weight:600;color:${c.ink}">${signed(d)}</b> к${NB}2025, было ${fmt(p.last)}`}</div>
      <div class="kit-spacer"></div><div class="kit-row">${legend}${open()}</div></div>`;
    return card(ctx, { title: P.title, body: body(ringHtml + right, 'flex-direction:row;gap:24px') });
  }

  /* Кольцо слева, список справа с суммами */
  function listRight(ctx) {
    const P = parts(ctx, null, ctx.wide ? 9 : 5);
    const sel = ctx.sel;
    const cols = paint(P, ctx.v.palette, sel);
    if (!ctx.wide) {
      /* Процент первым, название сразу за ним: строки не тянутся к правому краю, поэтому не кажутся обрезанными */
      const size = 80;
      const R = size / 2 - 4;
      const g = ring(ctx, P, { cx: size / 2, cy: size / 2, r: R, th: clampTh(ctx.v.thick * 0.75, R), colors: cols, sel, gap: Math.min(ctx.v.gap, 3) });
      const top = `<div style="display:flex;gap:16px;align-items:center">${box(size, size, g.svg)}<div style="min-width:0">${smallCap('Всего')}${num(fmt(P.total), 32)}${smallCap(esc(P.unit))}</div></div>`;
      const pctW = Math.max(...P.list.map((p) => tw(pct(p.pct), 13))) + 2;
      const list = P.list
        .map((p, i) => {
          const on = i === sel;
          return `<div data-i="${i}" style="display:flex;align-items:center;gap:6px;height:20px;width:max-content;max-width:100%;padding:0 8px 0 6px;margin-left:-6px;border-radius:8px;${on ? `background:${c.track}` : ''}">
            <i style="width:8px;height:8px;border-radius:50%;flex:none;background:${cols[i]}"></i>
            <b style="font-size:13px;font-weight:600;width:${r2(pctW)}px;text-align:right;flex:none;${on ? `color:${c.ink}` : ''}">${pct(p.pct)}</b>
            <span class="kit-ellipsis" style="font-size:12px;color:${on ? c.ink : c.secondary}">${esc(p.name)}</span></div>`;
        })
        .join('');
      const b = `${top}<div style="margin-top:6px;padding-left:6px">${list}</div>${openAbs()}`;
      return card(ctx, { title: P.title, body: body(b) });
    }
    const size = BH(ctx);
    const R = size / 2 - 4;
    const g = ring(ctx, P, { cx: size / 2, cy: size / 2, r: R, th: clampTh(ctx.v.thick * 1.25, R), colors: cols, sel });
    const center = sel == null ? totalCenter(P, 32) : partCenter(P, sel, 32, size * 0.5);
    /* по центру высоты; длинный список поднимается, чтобы не налезать на кнопку в углу */
    const lh = P.list.length * 22;
    const pb = Math.max(0, Math.min(size - lh, lh + 72 - size));
    const list = `<div style="flex:1;min-width:0;display:flex;flex-direction:column;justify-content:center;position:relative;padding-bottom:${pb}px">${rows(P, cols, sel, { sums: true, rowH: 22 })}<div style="position:absolute;right:0;bottom:0">${open()}</div></div>`;
    return card(ctx, { title: P.title, body: body(box(size, size, g.svg, center) + list, 'flex-direction:row;gap:20px') });
  }

  /* Замена кольца строками с капсулами: длину сравнить легче, чем угол.
     Процент сразу за концом строки, в 510 названия ровной колонкой и строки начинаются с одной линии */
  function bars(ctx) {
    const P = parts(ctx, null, ctx.wide ? 9 : 5);
    const sel = ctx.sel ?? 0;
    const cols = paint(P, ctx.v.palette, sel);
    const n = P.list.length;
    const maxV = Math.max(...P.list.map((p) => p.value));
    const pctW = Math.max(...P.list.map((p) => tw(pct(p.pct)))) + 2;
    const h = ctx.wide ? clamp(Math.round(ctx.v.thick * 0.75), 6, 14) : clamp(Math.round(ctx.v.thick * 0.5), 4, 8);
    const radius = ctx.v.round * (h / 2);
    const bar = (p, i) => {
      const on = i === sel;
      return `<div style="display:flex;align-items:center;gap:6px;min-width:0">
        <div style="height:${h}px;width:calc((100% - ${r2(pctW + 6)}px) * ${r2(p.value / maxV)});min-width:${h}px;flex:none;border-radius:${r2(radius)}px;background:${cols[i]}"></div>
        <b style="font-size:12px;font-weight:600;white-space:nowrap;${on ? `color:${c.ink}` : ''}">${pct(p.pct)}</b></div>`;
    };
    const nameCss = (on) => `font-size:12px;line-height:16px;color:${on ? c.ink : c.secondary};${on ? 'font-weight:600;' : ''}`;
    if (!ctx.wide) {
      /* в 250 итог не помещается под пятью строками: строки на всю высоту, кнопка в углу */
      const rowH = Math.floor(BH(ctx) / n);
      const list = P.list
        .map((p, i) => `<div data-i="${i}" style="height:${rowH}px;display:flex;flex-direction:column;justify-content:center"><div class="kit-ellipsis" style="${nameCss(i === sel)};line-height:14px">${esc(p.name)}</div><div style="margin-top:2px;line-height:14px">${bar(p, i)}</div></div>`)
        .join('');
      return card(ctx, { title: P.title, body: body(`<div>${list}</div>${openAbs()}`) });
    }
    const bh = BH(ctx);
    const rowH = Math.min(30, Math.floor(bh / n));
    const list = P.list
      .map((p, i) => `<div data-i="${i}" style="display:grid;grid-template-columns:104px 1fr;gap:12px;align-items:center;height:${rowH}px"><span class="kit-ellipsis" style="${nameCss(i === sel)}">${esc(p.name)}</span>${bar(p, i)}</div>`)
      .join('');
    const p = P.list[sel];
    const right = `<div style="width:150px;flex:none;display:flex;flex-direction:column;gap:2px">
      <div class="kit-cap kit-ellipsis">${esc(p.name)}</div>${big(fmt(p.value), P.partUnit, 40)}<div class="kit-cap"><span class="${accCls(P, sel)}">${pct(p.pct)}</span> ${P.whole}</div>
      <div class="kit-spacer"></div><div style="align-self:flex-end">${open()}</div></div>`;
    return card(ctx, { title: P.title, body: body(`<div style="flex:1;min-width:0">${list}</div>${right}`, 'flex-direction:row;gap:24px') });
  }

  /* Кольцо, развёрнутое в полосу: те же капсулы с зазорами, доли сравниваются по длине.
     Сверху выбранная доля крупно, под полосой проценты и названия, где помещаются */
  function strip(ctx) {
    const P = parts(ctx);
    const sel = ctx.sel ?? 0;
    const cols = paint(P, ctx.v.palette, sel);
    const W = IW(ctx);
    const n = P.list.length;
    const gap = ctx.v.gap;
    const h = clamp(Math.round(ctx.v.thick * 1.25), 8, 40);
    const radius = ctx.v.round * (h / 2);
    const room = W - gap * (n - 1);
    const sum = P.list.reduce((a, p) => a + p.value, 0);
    const segs = P.list
      .map((p, i) => {
        const w = Math.max(h, (p.value / sum) * room);
        const on = i === sel;
        const pc = pct(p.pct);
        const showPct = tw(pc) + 2 <= w;
        const showName = ctx.wide && tw(p.name) + 2 <= w;
        return `<div data-i="${i}" style="flex:${r2(w)} 1 0;min-width:0;padding-right:${i < n - 1 ? gap : 0}px">
          <div style="height:${h}px;border-radius:${r2(radius)}px;background:${cols[i]}"></div>
          <div style="margin-top:6px;font-size:12px;line-height:16px;white-space:nowrap;overflow:hidden">${showPct ? `<b style="font-weight:600;${on ? `color:${c.ink}` : ''}">${pc}</b>` : '&nbsp;'}</div>
          ${ctx.wide ? `<div class="kit-ellipsis" style="font-size:12px;line-height:16px;color:${on ? c.ink : c.secondary}">${showName ? esc(p.name) : '&nbsp;'}</div>` : ''}</div>`;
      })
      .join('');
    const p = P.list[sel];
    const head = `<div class="kit-cap kit-ellipsis">${esc(p.name)}</div>${big(fmt(p.value), P.partUnit, ctx.wide ? 40 : 32)}
      <div class="kit-cap"><span class="${accCls(P, sel)}">${pct(p.pct)}</span> ${P.whole}</div>`;
    const b = `<div>${head}</div><div style="display:flex;margin-top:12px">${segs}</div>${openAbs()}`;
    return card(ctx, { title: P.title, body: body(b) });
  }

  /* ---------- Сборка своего порядка цветов ---------- */
  function orderTool(ctx) {
    const btn = (key, label) =>
      `<button type="button" class="kit-button${ORDER.base === key ? ' primary' : ''}" data-ord-base="${key}" aria-pressed="${ORDER.base === key}">${esc(label)}</button>`;
    const base = ORDERS[ORDER.base];
    const sw = ORDER.list
      .map(
        (t, k) => `<div data-ord-i="${k}" draggable="true" style="min-width:0;cursor:grab;user-select:none" title="${esc('data-' + t)}">
          <div style="height:40px;border-radius:10px;background:var(--data-${t})"></div>
          <div style="height:10px;border-radius:5px;margin-top:4px;background:${blend(`var(--data-${t})`, 34)}"></div>
          <div class="kit-cap small" data-ord-name style="margin-top:4px;line-height:14px;overflow-wrap:anywhere">${esc(t)}</div></div>`,
      )
      .join('');
    const fake = { ...ctx, sel: ctx.sel, v: { ...ctx.v, palette: 'sdds' } };
    const previews = `<div style="display:flex;flex-wrap:wrap;gap:16px">${capsOut(fake)}${colorLayout({ ...fake, sel: ctx.sel ?? 0 }, parts(fake, null, 9), 'soft')}</div>`;
    return `<div data-ord-root style="width:1036px;max-width:calc(100vw - 64px);display:flex;flex-direction:column;gap:14px">
      <div style="display:flex;flex-wrap:wrap;gap:8px;align-items:center">
        ${Object.entries(ORDERS).map(([k, o]) => btn(k, o.name)).join('')}
        ${ORDER.base === 'own' ? btn('own', 'Свой') : ''}
        <span style="flex:1"></span>
        <button type="button" class="kit-button" data-ord-copy>Скопировать порядок</button>
      </div>
      <div class="kit-cap">${esc(nb(ORDER.base === 'own' ? 'Свой порядок. Основа: ' + lc(ORDERS[ORDER.prev]?.name || ORDERS.nika.name) : base.why))}</div>
      <div style="display:grid;grid-template-columns:repeat(12, minmax(0, 1fr));gap:16px 12px">${sw}</div>
      <div class="kit-cap small" style="color:var(--text-tertiary)">${nb('Сверху цвет как есть, под ним приглушённый, как у невыбранных долей. Перетащите цвет или щёлкните по двум, чтобы поменять их местами. Подпись цветом предупреждения, если цвет похож на соседа слева')}</div>
      ${previews}
    </div>`;
  }
  /* Похожие соседи: разница в OKLab меньше порога. Цвета берём у токенов в текущей теме */
  function markNeighbours() {
    const root = document.querySelector('[data-ord-root]');
    if (!root) return;
    const probe = document.createElement('i');
    root.appendChild(probe);
    const lab = (t) => {
      probe.style.color = `var(--data-${t})`;
      const m = getComputedStyle(probe).color.match(/[\d.]+/g).map(Number);
      const lin = (x) => ((x /= 255) <= 0.04045 ? x / 12.92 : ((x + 0.055) / 1.055) ** 2.4);
      const [r, g, b] = m.slice(0, 3).map(lin);
      const l = Math.cbrt(0.4122214708 * r + 0.5363325363 * g + 0.0514459929 * b);
      const mm = Math.cbrt(0.2119034982 * r + 0.6806995451 * g + 0.1073969566 * b);
      const s2 = Math.cbrt(0.0883024619 * r + 0.2817188376 * g + 0.6299787005 * b);
      return [0.2104542553 * l + 0.793617785 * mm - 0.0040720468 * s2, 1.9779984951 * l - 2.428592205 * mm + 0.4505937099 * s2, 0.0259040371 * l + 0.7827717662 * mm - 0.808675766 * s2];
    };
    const L = ORDER.list.map(lab);
    probe.remove();
    root.querySelectorAll('[data-ord-i]').forEach((el) => {
      const k = +el.dataset.ordI;
      const d = k === 0 ? 1 : Math.hypot(...L[k].map((x, j) => x - L[k - 1][j]));
      const name = el.querySelector('[data-ord-name]');
      name.style.color = d < 0.08 ? 'var(--text-warning)' : '';
      el.title = 'data-' + ORDER.list[k] + (d < 0.08 ? ', похож на соседа слева' : '');
    });
  }
  /* Перерисовать всю страницу: тот же путь, что у переключателя цвета сверху */
  function refreshAll() {
    saveOrder();
    const b = document.querySelector('[data-ctl="palette"] button[aria-pressed="true"]');
    if (b) b.click();
  }
  function moveOrder(from, to, swap) {
    if (from === to) return;
    const list = [...ORDER.list];
    if (swap) [list[from], list[to]] = [list[to], list[from]];
    else list.splice(to, 0, list.splice(from, 1)[0]);
    ORDER = { base: 'own', prev: ORDER.base === 'own' ? ORDER.prev : ORDER.base, list };
    refreshAll();
  }
  let picked = null;
  document.addEventListener('click', (e) => {
    const baseBtn = e.target.closest('[data-ord-base]');
    if (baseBtn) {
      const k = baseBtn.dataset.ordBase;
      if (k !== 'own') ORDER = { base: k, list: [...ORDERS[k].list] };
      picked = null;
      refreshAll();
      return;
    }
    const copy = e.target.closest('[data-ord-copy]');
    if (copy) {
      const head = ORDER.base === 'own' ? 'свой, основа ' + lc(ORDERS[ORDER.prev]?.name || ORDERS.nika.name) : lc(ORDERS[ORDER.base].name);
      const text = `ПОРЯДОК ЦВЕТОВ · Кольцо · ${head}\n` + ORDER.list.map((t, k) => `${k + 1} data-${t}`).join('\n');
      navigator.clipboard?.writeText(text).then(() => {
        copy.textContent = 'Скопировано';
        setTimeout(() => (copy.textContent = 'Скопировать порядок'), 1600);
      });
      return;
    }
    const sw = e.target.closest('[data-ord-i]');
    if (!sw) return;
    const k = +sw.dataset.ordI;
    if (picked == null) {
      picked = k;
      sw.firstElementChild.style.outline = '2px solid var(--text-primary)';
      sw.firstElementChild.style.outlineOffset = '2px';
    } else {
      const from = picked;
      picked = null;
      if (from === k) refreshAll();
      else moveOrder(from, k, true);
    }
  });
  document.addEventListener('dragstart', (e) => {
    const sw = e.target.closest?.('[data-ord-i]');
    if (!sw) return;
    e.dataTransfer.setData('text/plain', sw.dataset.ordI);
    e.dataTransfer.effectAllowed = 'move';
  });
  document.addEventListener('dragover', (e) => {
    if (e.target.closest?.('[data-ord-i]')) e.preventDefault();
  });
  document.addEventListener('drop', (e) => {
    const sw = e.target.closest?.('[data-ord-i]');
    if (!sw) return;
    e.preventDefault();
    const from = +e.dataTransfer.getData('text/plain');
    if (Number.isFinite(from)) moveOrder(from, +sw.dataset.ordI, false);
  });
  /* после каждой перерисовки страницы подписать похожих соседей */
  new MutationObserver(() => {
    const root = document.querySelector('[data-ord-root]');
    if (root && !root.dataset.marked) {
      root.dataset.marked = '1';
      markNeighbours();
    }
  }).observe(document.body, { childList: true, subtree: true });

  /* ---------- Страница ---------- */
  /* 29.11: основа это цветные доли, голубое кольцо в один цвет не подходит.
     Цвет по умолчанию «Цвета SDDS»; у тех, кто уже открывал страницу, один раз переключаем сохранённый выбор */
  try {
    const KS = 'variants28:koltso:settings';
    const FLAG = 'variants28:koltso:sdds-2911';
    if (!localStorage.getItem(FLAG)) {
      const st = JSON.parse(localStorage.getItem(KS) || 'null');
      if (st && st.ctl) {
        st.ctl.palette = 'sdds';
        localStorage.setItem(KS, JSON.stringify(st));
      }
      localStorage.setItem(FLAG, '1');
    }
  } catch (e) {}
  const both = ['s', 'm'];
  Kit.page({
    id: 'koltso',
    title: 'Кольцо',
    /* выбор 29.11, с правками по её комментариям 28.11. Остальные варианты остались в коде, чтобы вернуть, убрать из списка */
    chosen: ['caps-out', 'focus-lift', 'soft', 'list-right'],
    lead: nb(
      'Доли целого круглыми формами. Наведите на долю, щелчок закрепляет выбор. Цвет, толщина, зазор и скругление сверху меняют все варианты, кроме раздела про цвет: там цвет у каждого свой, чтобы сравнить принципы на одной компоновке',
    ),
    controls: [
      { id: 'data', label: 'Данные', type: 'seg', options: [['exp', 'Статьи расходов'], ['status', 'Статусы инициатив']], value: 'exp' },
      { id: 'n', label: 'Частей с «Прочим»', type: 'range', min: 3, max: 7, value: 5 },
      { id: 'palette', label: 'Цвет', type: 'seg', options: [['sdds', 'Цвета SDDS'], ['focus', 'Фокус'], ['tones', 'Тона']], value: 'sdds' },
      { id: 'thick', label: 'Толщина', type: 'range', min: 6, max: 32, value: 16, unit: 'px' },
      { id: 'gap', label: 'Зазор', type: 'range', min: 0, max: 12, value: 4, unit: 'px' },
      { id: 'round', label: 'Скругление', type: 'range', min: 0, max: 1, step: 0.1, value: 1, unit: '%' },
      { id: 'dot', label: 'Точка', type: 'range', min: 2, max: 4.4, step: 0.2, value: 3.4, unit: 'px' },
    ],
    sections: [
      {
        id: 'primer',
        title: 'Как в примере, который понравился',
        note: nb('Капсулы с зазорами, итог в центре, подписи у самих долей. Проценты стоят на одном расстоянии от дуги, мелкие доли без подписи, название в плашке при наведении'),
        variants: [
          {
            id: 'caps-out',
            name: 'Капсулы и проценты снаружи',
            why: 'Процент рядом с долей, глаз не бегает к легенде. Итог в центре крупно, название доли в тёмной плашке при наведении. Кольцо не двигается, меняется только цвет. В 510 легенда по центру высоты',
            from: 'пример «Проценты вокруг кольца и плашка при наведении» 27.11',
            recharts: 'средне: Pie с cornerRadius и paddingAngle, проценты своей подписью label, плашка своей вёрсткой по углу доли',
            slots: both,
            render: capsOut,
          },
          {
            id: 'stack-center',
            name: 'Стопка в центре',
            why: 'Всё о выбранной доле в одном месте: процент на плашке, название, сумма крупно и «из итога». Кольцо крупное, подписи не нужны',
            from: 'центр из того же примера, «Сторителлинг на данных» Нафлик: один главный вывод',
            recharts: 'легко: Pie и центр своей вёрсткой поверх, активная доля через activeIndex',
            slots: ['s', 'm', 'l'],
            defaultSel: 0,
            render: stackCenter,
          },
          {
            id: 'callouts',
            name: 'Подписи выносками',
            why: 'Название, процент и сумма прямо у доли, две ровные колонки. Легенда не нужна',
            from: 'FT Visual Vocabulary, раздел «Части целого»; Уилке, «Подписывай данные напрямую»',
            recharts: 'средне: Pie с labelLine и своей подписью, разводку подписей по высоте считать самим',
            slots: ['m', 'l'],
            render: callouts,
          },
        ],
      },
      {
        id: 'cvet',
        title: 'Цвет только там, где он нужен',
        note: nb('Четыре способа покрасить. Фокус на доле показывает одну долю, остальные три начинают с итога: сколько всего, потом на что потрачено'),
        variants: [
          {
            id: 'focus-lift',
            name: 'Фокус на доле',
            why: 'Серое кольцо, цвет только у выбранной доли. Как столбцы «Фокус»: цвет только у главного. В 250 кольцо слева, число справа',
            from: 'столбцы «Фокус», выбор; Нафлик, «Цвет как прожектор»',
            recharts: 'легко: Pie, цвет ячейки Cell по выбранной доле',
            defaultSel: 0,
            slots: both,
            render: (ctx) => colorLayout(ctx, parts(ctx), 'focus'),
          },
          {
            id: 'tones',
            name: 'Тона одного цвета',
            why: 'Доли синим от насыщенного к светлому по убыванию, «Прочее» серым. Цвета не спорят, порядок виден сразу',
            from: 'Few, «Practical Rules for Using Color in Charts»: последовательная шкала для упорядоченных долей',
            recharts: 'легко: Cell со смесью токена с фоном в OKLCH',
            defaultSel: 0,
            slots: both,
            render: (ctx) => colorLayout(ctx, parts(ctx, null, ctx.wide ? 9 : 5), 'tones'),
          },
          {
            id: 'soft',
            name: 'Цвета SDDS, яркая только выбранная',
            why: 'Каждая доля своим цветом, но приглушённым, насыщенный только у выбранной. Сначала итог крупно, ниже разбивка с суммами, в кольце процент выбранной доли',
            from: 'UNHCR Data Visualization Guidelines: приглушать фон, выделять главное',
            recharts: 'легко: Cell с fillOpacity или смесью по выбранной доле',
            defaultSel: 0,
            slots: both,
            render: (ctx) => colorLayout(ctx, parts(ctx, null, ctx.wide ? 9 : 5), 'soft'),
          },
          {
            id: 'statuses',
            name: 'Статусы цветом смысла',
            why: 'Согласовано зелёным, отклонено красным, черновик серым. Цвет сам говорит, хорошо или плохо. Порядок статусов свой, по размеру не сортируется',
            from: 'карточка «Статус инициатив» рабочего стола; Few: цвет со смыслом только там, где смысл есть',
            recharts: 'легко: Cell с цветом по статусу',
            defaultSel: 0,
            slots: both,
            render: (ctx) => colorLayout(ctx, parts(ctx, 'status'), 'sdds'),
          },
        ],
      },
      {
        id: 'poryadok',
        title: 'Свой порядок цветов',
        note: nb('24 цвета данных SDDS без серого, серый остаётся для «Прочего». Порядок сразу меняет все кольца страницы в цветах SDDS и вариант, где яркая только выбранная. Так всегда известно, какой цвет у графика второй, третий и дальше'),
        variants: [
          {
            id: 'order-tool',
            name: 'Порядок из 24 цветов',
            why: 'Основной порядок выбрала 29.11, рядом четыре принципа для сравнения. Цвета можно двигать руками. Ниже два кольца в этом порядке: все яркие и яркая одна',
            from: 'отметка к варианту «яркая только выбранная» 28.11; Few, «Practical Rules for Using Color in Charts»',
            recharts: 'легко: массив цветов по порядку, Cell берёт цвет по номеру доли',
            slots: ['m'],
            render: orderTool,
          },
        ],
      },
      {
        id: 'ramka',
        title: 'Кольцо вокруг числа',
        note: nb('Главное это число, кольцо его обрамляет и подсказывает долю'),
        variants: [
          {
            id: 'rim',
            name: 'Тонкий обод вокруг итога',
            why: 'Итог крупно, кольцо тонкой рамкой. При наведении в центре доля. В двух колонках справа выбранная доля крупно',
            from: 'карточки с числами, выбор; пример «Приложение питания»: крупное число в кольце',
            recharts: 'легко: Pie с тонким кольцом innerRadius близко к outerRadius',
            slots: both,
            render: rim,
          },
          {
            id: 'progress-one',
            name: 'Одна доля прогрессом',
            why: 'Читается как фраза: 45% расходов на оплату труда. Подписи снизу переключают долю',
            from: 'пример «Приложение питания», кольца прогресса; Нафлик: одно число с контекстом',
            recharts: 'легко: RadialBar с фоном или Pie из двух долей',
            defaultSel: 0,
            slots: both,
            render: progressOne,
          },
          {
            id: 'mini-rings',
            name: 'Маленькие кольца по доле',
            why: 'Каждая крупная доля своим кольцом от целого. Процент в центре, сравнивать соседей легко, цвета не нужны',
            from: 'Few и Tufte, малые множества; FT Visual Vocabulary',
            recharts: 'средне: по RadialBar на долю, сетка своей вёрсткой',
            defaultSel: 0,
            slots: both,
            render: miniRings,
          },
        ],
      },
      {
        id: 'forma',
        title: 'Другие круглые формы',
        note: nb('Полукольцо, точки, дорожки и два года. Каждая форма решает свою задачу'),
        variants: [
          {
            id: 'half',
            name: 'Полукольцо во всю ширину',
            why: 'Дуга занимает всю ширину карточки, итог в отверстии. Кольцо крупнее, место под подписи остаётся',
            from: 'пример «Success Rate» 24.11',
            recharts: 'легко: Pie со startAngle 180 и endAngle 0',
            slots: both,
            render: half,
          },
          {
            id: 'dots100',
            name: 'Кольцо из ста точек',
            why: 'Одна точка это один процент, два ряда по пятьдесят. Долю можно сосчитать. Родня карточки с точками, которая понравилась',
            from: 'карточка с точками, выбор 24.11; From Data to Viz, вафельная диаграмма',
            recharts: 'своей вёрсткой: сто кругов по окружности, Recharts не нужен',
            slots: both,
            render: dots100,
          },
          {
            id: 'concentric',
            name: 'Дорожки по долям',
            why: 'Каждая доля своей дорожкой, название у начала. Не больше пяти дорожек. Внешняя дорожка длиннее внутренней, поэтому процент подписан',
            from: 'пример «Приложение питания»; Cleveland и McGill: длина дуги читается хуже прямой',
            recharts: 'легко: RadialBarChart с background и endAngle на три четверти',
            defaultSel: 0,
            slots: both,
            render: concentric,
          },
          {
            id: 'yoy',
            name: 'Два года кольцами',
            why: 'Снаружи этот год, внутри прошлый. Видно, какая доля выросла. Только для статей расходов',
            from: 'FT Visual Vocabulary, «Изменение состава»',
            recharts: 'легко: два Pie с разными радиусами в одном PieChart',
            slots: both,
            render: yoy,
          },
        ],
      },
      {
        id: 'zamena',
        title: 'Когда кольцо лучше уменьшить или заменить',
        note: nb('Если важно точно сравнить доли, длина читается лучше угла. Кольцо остаётся значком или уступает строкам'),
        variants: [
          {
            id: 'list-right',
            name: 'Кольцо и список с суммами',
            why: 'Кольцо даёт форму целого, список даёт точные числа. Наведение связывает строку и долю',
            from: 'пример «Карточка, итог в центре и легенда справа» 27.11',
            recharts: 'легко: Pie и список своей вёрсткой, общий activeIndex',
            slots: both,
            render: listRight,
          },
          {
            id: 'bars',
            name: 'Строки вместо кольца',
            why: 'Доли строками с капсулами, по убыванию, процент сразу за концом строки. В 510 названия ровной колонкой. Самая точная форма для сравнения долей',
            from: 'Cleveland и McGill, точность восприятия: длина лучше угла; Few, «Save the Pies for Dessert»',
            recharts: 'легко: BarChart layout vertical с radius, или своей вёрсткой',
            defaultSel: 0,
            slots: both,
            render: bars,
          },
          {
            id: 'strip',
            name: 'Полоса из капсул',
            why: 'Кольцо, развёрнутое в линию: те же капсулы с зазорами, но длину читать легче угла. Выбранная доля крупно сверху, под полосой проценты',
            from: 'карточка «Статус инициатив» рабочего стола, полоса долей; Cleveland и McGill: длина лучше угла',
            recharts: 'легко: BarChart layout vertical со stackId и radius, или своей вёрсткой',
            defaultSel: 0,
            slots: both,
            render: strip,
          },
        ],
      },
    ],
  });
})();
