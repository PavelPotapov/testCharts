/* Варианты долей целого прямыми формами, 28.11: полоса, точки, списки, плитки на общей основе kit/.
   Круглые формы на странице «Кольцо». Разделы от сильных к экспериментальным */
(function () {
  'use strict';
  const { card, big, open, fmt, signed, pct, mix, nb, esc, c, data } = Kit;
  const NB = ' ';
  const r2 = (n) => Math.round(n * 100) / 100;
  const clamp = (v, a, b) => Math.max(a, Math.min(b, v));

  /* ---------- Цвет ---------- */
  /* смесь токена с фоном графика: сплошной тон без прозрачности */
  const blend = (a, p, b = 'var(--chart-surface)') => `color-mix(in oklab, ${a} ${Math.round(p)}%, ${b})`;
  const STATUS = { positive: 'var(--data-green)', warning: 'var(--data-yellow-dark)', accent: c.accent, gray: c.gray, negative: 'var(--data-red)' };
  const TONE_TEXT = { positive: c.positive, warning: c.warning, negative: c.negative, accent: c.accentText, gray: c.secondary };
  const TONES = [100, 74, 56, 42, 32, 24];
  const ON_DARK = 'var(--on-dark-text-primary)';
  const ON_LIGHT = 'var(--on-light-text-primary)';
  const baseOf = (P, i) => (P.status ? STATUS[P.list[i].tone] : P.list[i].other ? c.gray : c.data[i]);
  /* mode: focus, tones, sdds, soft (цвета SDDS, яркая только выбранная). other: цвет невыбранных в фокусе */
  function paint(P, mode, sel, { other = c.track } = {}) {
    const f = sel ?? 0;
    return P.list.map((p, i) => {
      const base = baseOf(P, i);
      if (mode === 'focus') return i === f ? c.accent : other;
      if (mode === 'tones') return p.other ? c.grayMinor : blend(c.accent, TONES[Math.min(i, 5)]);
      if (mode === 'soft') return sel == null || i === sel ? base : blend(base, 34);
      return base;
    });
  }
  /* Цвет текста поверх залитой части */
  function inkOn(P, mode, i, sel) {
    const p = P.list[i];
    if (mode === 'focus') return i === (sel ?? 0) ? ON_DARK : c.ink;
    if (mode === 'tones') return !p.other && TONES[Math.min(i, 5)] >= 74 ? ON_DARK : c.ink;
    if (mode === 'soft' && sel != null && i !== sel) return c.ink;
    if (P.status) return p.tone === 'warning' ? ON_LIGHT : ON_DARK;
    return !p.other && [2, 3, 6].includes(i) ? ON_LIGHT : ON_DARK;
  }

  /* ---------- Данные ---------- */
  /* Расходы 2025 по тем же статьям, итог 364 как в Kit.data.expenses.lastYear */
  const LAST = { 'Оплата труда': 168, ИТ: 78, Аренда: 50, Маркетинг: 42, Обучение: 12, Связь: 8, Командировки: 6 };
  function parts(ctx, force) {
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
    const list = Kit.topParts(src.parts, ctx.v.n);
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
      note: `${signed(total - src.lastYear)} ${data.unit} к${NB}2025`,
    };
  }
  const pick = (ctx, P, def = 0) => (ctx.sel != null && ctx.sel < P.list.length ? ctx.sel : def);
  const lc = (s) => (/^[А-ЯЁ][а-яё]/.test(s) ? s[0].toLowerCase() + s.slice(1) : s);

  /* ---------- Размеры ---------- */
  const IW = (ctx) => ctx.w - 32;
  const BH = (ctx) => ctx.h - 32 - 24 - 8;
  const RW = 156; // колонка «Число справа» в 510
  const GW = (ctx) => IW(ctx) - RW - 24;
  const thickOf = (ctx, k = 3) => clamp(Math.round(ctx.v.thick * k), 6, 64);
  /* ширина текста с запасом, кириллица */
  function tw(s, size = 12) {
    let w = 0;
    for (const ch of String(s)) w += ch === ' ' || ch === NB ? 0.3 : /[0-9]/.test(ch) ? 0.6 : ch === '%' ? 0.85 : /[А-ЯЁA-Z]/.test(ch) ? 0.72 : 0.6;
    return w * size;
  }

  /* ---------- Кусочки ---------- */
  const body = (inner, style = '') => `<div style="flex:1;min-height:0;margin-top:8px;position:relative;display:flex;flex-direction:column;${style}">${inner}</div>`;
  const svgBox = (w, h, inner, style = '') => `<svg width="${r2(w)}" height="${r2(h)}" viewBox="0 0 ${r2(w)} ${r2(h)}" style="${style}">${inner}</svg>`;
  const accCls = (P, i) => (P.status ? { positive: 'kit-pos', negative: 'kit-neg', warning: 'kit-warn' }[P.list[i].tone] || 'kit-acc' : 'kit-acc');
  const selCap = (P, i) => `${esc(P.list[i].name)} · <span class="${accCls(P, i)}">${pct(P.list[i].pct)}</span>`;
  /* Число под графиком в 250: сумма выбранной части и подпись */
  function foot(P, i, { value, unit, cap, size = 32 } = {}) {
    const v = value ?? fmt(P.list[i].value);
    return `<div class="kit-row"><div style="min-width:0;flex:1">${big(v, unit ?? P.partUnit, size)}<div class="kit-cap small kit-ellipsis">${cap ?? selCap(P, i)}</div></div>${open()}</div>`;
  }
  const totalFoot = (P, size = 32) => foot(P, 0, { value: fmt(P.total), unit: P.unit, cap: P.note, size });
  /* Тихая строка остальных частей. Не выбирается наведением: иначе выбор прыгает по соседям */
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
  /* Колонка «Число справа» для 510: название части, крупная сумма, доля, тихая строка и кнопка */
  function numberRight(ctx, P, i, cols, { width = RW, quietLine = true, dots = false, extra = '' } = {}) {
    const p = P.list[i];
    /* колонка по центру высоты, кнопка отдельно в правом нижнем углу: общее правило 510, 29.11 */
    return `<div style="width:${width}px;flex:none;min-width:0;display:flex;flex-direction:column;justify-content:center;gap:2px;position:relative">
      <div class="kit-cap kit-ellipsis">${esc(p.name)}</div>
      ${big(fmt(p.value), P.partUnit, 40)}
      <div class="kit-cap"><span class="${accCls(P, i)}">${pct(p.pct)}</span> ${P.whole}</div>
      ${extra}
      ${quietLine ? `<div style="min-width:0;margin:10px 40px 0 0">${quiet(P, cols, i, { width: width - 44, lines: 3, dots })}</div>` : ''}
      <div style="position:absolute;right:0;bottom:0">${open()}</div>
    </div>`;
  }
  const ofTotal = (P) => (P.status ? '' : `<div class="kit-cap small">из${NB}${fmt(P.total)} ${esc(P.unit)}</div>`);
  const row510 = (ctx, P, left, right) => card(ctx, { title: P.title, body: body(left + right, 'flex-direction:row;gap:24px') });

  /* ---------- Полоса ---------- */
  /* Ширины частей с ровным зазором и самой узкой частью не меньше minW */
  function layout(vals, W, gap, minW = 3) {
    const n = vals.length;
    const total = vals.reduce((a, b) => a + b, 0) || 1;
    const avail = Math.max(0, W - gap * (n - 1));
    let ws = vals.map((v) => (v / total) * avail);
    const small = ws.map((w) => w < minW);
    const add = ws.reduce((a, w, i) => a + (small[i] ? minW - w : 0), 0);
    const rest = ws.reduce((a, w, i) => a + (small[i] ? 0 : w), 0) || 1;
    ws = ws.map((w, i) => (small[i] ? minW : w - add * (w / rest)));
    let x = 0;
    return ws.map((w) => {
      const g = { x, w };
      x += w + gap;
      return g;
    });
  }
  /* Полоса в svg: части с зазором и скруглением, у каждой части полоса наведения выше и ниже */
  function bar(ctx, P, { W, H, cols, y = 0, x0 = 0, vals, gap = ctx.v.gap, round = ctx.v.round, hit = 6, minW = 3 }) {
    const g = layout(vals || P.list.map((p) => p.value), W, gap, minW).map((r) => ({ x: r.x + x0, w: r.w }));
    let svg = '';
    g.forEach((r, i) => {
      const rx = Math.min(r.w / 2, H / 2, 16) * round;
      svg += `<rect x="${r2(r.x)}" y="${r2(y)}" width="${r2(r.w)}" height="${H}" rx="${r2(rx)}" style="fill:${cols[i]}"/>`;
      const hx = Math.max(x0, r.x - gap / 2);
      const hw = Math.min(x0 + W, r.x + r.w + gap / 2) - hx;
      svg += `<rect data-i="${i}" x="${r2(hx)}" y="${r2(Math.max(0, y - hit))}" width="${r2(hw)}" height="${r2(H + hit * 2)}" style="fill:transparent"/>`;
    });
    return { svg, geo: g };
  }
  /* Подписи под частями, как месяцы у столбцов: выбранная на плашке, остальные если помещаются */
  function labelsUnder(P, geo, sel, y, W, { names = false, plate = mix(c.accent, 12), selColor = c.accentText } = {}) {
    const order = sel != null ? [sel, ...P.list.map((_, i) => i).filter((i) => i !== sel)] : P.list.map((_, i) => i);
    const used = [];
    let s = '';
    for (const i of order) {
      const p = P.list[i];
      const r = geo[i];
      const on = i === sel;
      const t = pct(p.pct);
      const showName = names && (on || tw(p.name) <= r.w);
      const lw = Math.max(tw(t), showName ? tw(p.name) : 0) + (on ? 16 : 0);
      if (!on && tw(t) > r.w + 2) continue;
      const x = clamp(r.x + r.w / 2, lw / 2, W - lw / 2);
      const a = x - lw / 2 - 4;
      const b = x + lw / 2 + 4;
      if (used.some(([ua, ub]) => a < ub && ua < b)) continue;
      used.push([a, b]);
      if (on) s += `<rect x="${r2(x - lw / 2)}" y="${y}" width="${r2(lw)}" height="${showName ? 34 : 18}" rx="8" style="fill:${plate}"/>`;
      s += `<text data-i="${i}" x="${r2(x)}" y="${y + 13}" text-anchor="middle" font-size="12" style="fill:${on ? selColor : names ? c.ink : c.secondary};font-weight:${on || names ? 600 : 400}">${t}</text>`;
      if (showName)
        s += `<text data-i="${i}" x="${r2(x)}" y="${y + 29}" text-anchor="middle" font-size="12" style="fill:${on ? selColor : c.secondary}">${esc(p.name)}</text>`;
    }
    return s;
  }
  /* Легенда точками: название серым, процент основным, как во втором примере */
  /* grid: в 250 две ровные колонки, длинные названия с многоточием */
  function dotLegend(P, cols, sel, { pcts = true, grid = false } = {}) {
    const wrap = grid ? 'display:grid;grid-template-columns:1fr 1fr;gap:4px 12px' : 'display:flex;flex-wrap:wrap;gap:4px 14px';
    return `<div style="${wrap}">${P.list
      .map(
        (q, i) => `<span data-i="${i}" style="display:${grid ? 'flex' : 'inline-flex'};min-width:0;align-items:center;gap:6px;white-space:nowrap;font-size:12px;line-height:18px">
        <i style="width:8px;height:8px;border-radius:50%;flex:none;background:${cols[i]}"></i><span class="${grid ? 'kit-ellipsis' : ''}" style="color:${i === sel ? c.ink : c.secondary};${i === sel ? 'font-weight:600' : ''}">${esc(q.name)}</span>${
          pcts ? `<b style="flex:none;font-weight:600;color:${i === sel ? c.accentText : c.ink}">${pct(q.pct)}</b>` : ''
        }</span>`,
      )
      .join('')}</div>`;
  }

  /* ========== Варианты ========== */

  /* Фокус на доле: полоса серым, выбранная часть цветом, её сумма крупно, проценты под частями */
  function focusBar(ctx) {
    const P = parts(ctx);
    const sel = pick(ctx, P);
    const cols = paint(P, ctx.v.palette, sel);
    const W = ctx.wide ? GW(ctx) : IW(ctx);
    const H = thickOf(ctx, ctx.wide ? 3.6 : 3);
    const b = bar(ctx, P, { W, H, cols });
    const svgH = H + 6 + (ctx.wide ? 36 : 20);
    const svg = svgBox(W, svgH, b.svg + labelsUnder(P, b.geo, sel, H + 6, W, { names: ctx.wide }));
    if (!ctx.wide) return card(ctx, { title: P.title, body: body(`<div style="margin-top:14px">${svg}</div><div class="kit-spacer"></div>${foot(P, sel)}`) });
    return row510(ctx, P, `<div style="width:${W}px;flex:none;padding-top:${Math.max(0, (BH(ctx) - svgH) / 2 - 16)}px">${svg}</div>`, numberRight(ctx, P, sel, cols, { quietLine: false, extra: ofTotal(P) }));
  }

  /* Одна доля против остального: полоса из двух частей, переключатель частей чипами */
  function oneVsRest(ctx) {
    const P = parts(ctx);
    const sel = pick(ctx, P);
    const p = P.list[sel];
    const mode = ctx.v.palette;
    const fill = mode === 'focus' ? c.accent : paint(P, mode === 'soft' ? 'sdds' : mode, sel)[sel];
    const ink = mode === 'focus' ? ON_DARK : inkOn(P, mode === 'soft' ? 'sdds' : mode, sel, sel);
    const W = ctx.wide ? GW(ctx) : IW(ctx);
    const H = ctx.wide ? thickOf(ctx, 3) : Math.min(26, thickOf(ctx, 3));
    const gap = Math.max(2, ctx.v.gap);
    const w1 = clamp(((W - gap) * p.pct) / 100, Math.min(H, 16), W - gap - 16);
    const rx = Math.min(H / 2, 16) * ctx.v.round;
    const inside = (t, w, color) => (H >= 18 && tw(t) + 20 <= w ? `<span style="font-size:12px;font-weight:600;white-space:nowrap;color:${color};padding:0 10px">${t}</span>` : '');
    const barHtml = `<div style="display:flex;gap:${gap}px;height:${H}px;margin-top:14px">
      <div style="width:${r2(w1)}px;flex:none;border-radius:${r2(Math.min(rx, w1 / 2))}px;background:${fill};display:flex;align-items:center">${inside(pct(p.pct), w1, ink)}</div>
      <div style="flex:1;border-radius:${r2(rx)}px;background:${c.track};display:flex;align-items:center;justify-content:flex-end">${inside('остальное ' + pct(100 - p.pct), W - gap - w1, c.secondary)}</div></div>`;
    const chips = `<div style="display:flex;flex-wrap:wrap;gap:6px">${P.list
      .map((q, i) => {
        const on = i === sel;
        return `<span data-i="${i}" style="padding:${ctx.wide ? '4px 10px' : '3px 8px'};border-radius:999px;font-size:12px;line-height:16px;white-space:nowrap;background:${on ? mix(c.accent, 14) : c.track};color:${on ? c.accentText : c.secondary};${on ? 'font-weight:600' : ''}">${esc(q.name)}</span>`;
      })
      .join('')}</div>`;
    if (!ctx.wide)
      return card(ctx, { title: P.title, body: body(`${chips}${barHtml}<div class="kit-spacer"></div>${foot(P, sel, { cap: `<span class="${accCls(P, sel)}">${pct(p.pct)}</span> ${P.whole}` })}`) });
    return row510(ctx, P, `<div style="width:${W}px;flex:none">${chips}${barHtml}</div>`, numberRight(ctx, P, sel, [], { quietLine: false, extra: ofTotal(P) }));
  }

  /* Число едет за долей: тонкая линия от выбранной части к её сумме */
  function followNumber(ctx) {
    const P = parts(ctx);
    const sel = pick(ctx, P);
    const p = P.list[sel];
    const cols = paint(P, ctx.v.palette, sel);
    const W = IW(ctx);
    const Hb = BH(ctx);
    const H = clamp(ctx.v.thick, 4, 20);
    const by = ctx.wide ? 22 : 6;
    const b = bar(ctx, P, { W, H, cols, y: by });
    let above = '';
    if (ctx.wide)
      P.list.forEach((q, i) => {
        const r = b.geo[i];
        const t = pct(q.pct);
        if (r.w >= tw(t) + 6)
          above += `<text data-i="${i}" x="${r2(r.x + r.w / 2)}" y="${by - 8}" text-anchor="middle" font-size="12" style="fill:${i === sel ? c.accentText : c.tertiary};font-weight:${i === sel ? 600 : 400}">${t}</text>`;
      });
    const r = b.geo[sel];
    const x0 = r.x + r.w / 2;
    const size = ctx.wide ? 40 : 32;
    const val = fmt(p.value);
    const bw = Math.min(W - 44, Math.max(tw(val, size) + 5 + tw(P.partUnit, 14), tw(p.name + ' · ' + pct(p.pct))) + 6);
    const top = Hb - (size + 6 + 16);
    const x = clamp(x0 - 12, 0, W - 44 - bw);
    const xb = clamp(x0, x + 6, x + bw - 6);
    const yE = top - 14;
    const line = `<path d="M${r2(x0)} ${by + H + 4}V${r2(yE)}H${r2(xb)}V${top - 4}" style="fill:none;stroke:${mix(c.ink, 45)};stroke-width:1"/>
      <circle cx="${r2(x0)}" cy="${by + H + 4}" r="2.5" style="fill:${c.ink}"/>`;
    const num = `<div style="position:absolute;left:${r2(x)}px;top:${top}px;width:${r2(bw)}px">${big(val, P.partUnit, size)}<div class="kit-cap small kit-ellipsis">${selCap(P, sel)}</div></div>`;
    return card(ctx, {
      title: P.title,
      body: body(`<div style="position:relative;height:${Hb}px">${svgBox(W, Hb, above + b.svg + line, 'position:absolute;left:0;top:0')}${num}<div style="position:absolute;right:0;bottom:0">${open()}</div></div>`),
    });
  }

  /* Список с полосами от общего начала: строка на часть, самая крупная цветом */
  function listBars(ctx) {
    const P = parts(ctx);
    const sel = pick(ctx, P);
    const cols = paint(P, ctx.v.palette, sel);
    const W = ctx.wide ? GW(ctx) : IW(ctx);
    const n = P.list.length;
    const avail = ctx.wide ? BH(ctx) : BH(ctx) - 62;
    const rowH = clamp(Math.floor(avail / n), 16, 28);
    const nameW = ctx.wide ? 104 : 92;
    const pctW = 32;
    const sumW = ctx.wide ? 30 : 0;
    const barW = W - nameW - pctW - sumW - (ctx.wide ? 24 : 16);
    const max = Math.max(...P.list.map((p) => p.pct));
    const bh = clamp(ctx.v.thick, 4, rowH - 6);
    const rx = (bh / 2) * ctx.v.round;
    const rows = P.list
      .map((p, i) => {
        const on = i === sel;
        const w = Math.max(bh, (p.pct / max) * barW);
        return `<div data-i="${i}" style="display:flex;align-items:center;gap:8px;height:${rowH}px">
        <span class="kit-ellipsis" style="width:${nameW}px;flex:none;font-size:12px;color:${on ? c.ink : c.secondary};${on ? 'font-weight:600' : ''}">${esc(p.name)}</span>
        <span style="width:${r2(barW)}px;flex:none;height:${bh}px;position:relative"><i style="position:absolute;left:0;top:0;height:100%;width:${r2(w)}px;border-radius:${r2(rx)}px;background:${cols[i]}"></i></span>
        <b style="width:${pctW}px;flex:none;text-align:right;font-size:12px;font-weight:600;color:${on ? c.accentText : c.ink}">${pct(p.pct)}</b>
        ${sumW ? `<span style="width:${sumW}px;flex:none;text-align:right;font-size:12px;color:${c.secondary}">${fmt(p.value)}</span>` : ''}</div>`;
      })
      .join('');
    const list = `<div style="display:flex;flex-direction:column;justify-content:center;${ctx.wide ? 'height:100%' : ''}">${rows}</div>`;
    if (!ctx.wide) return card(ctx, { title: P.title, body: body(`${list}<div class="kit-spacer"></div>${totalFoot(P)}`) });
    const right = `<div style="width:${RW}px;flex:none;display:flex;flex-direction:column;justify-content:center;gap:2px;position:relative">
      <div class="kit-cap">Всего ${data.year}</div>${big(fmt(P.total), P.unit, 40)}<div class="kit-cap">${P.note}</div>
      <div style="position:absolute;right:0;bottom:0">${open()}</div></div>`;
    return row510(ctx, P, `<div style="width:${W}px;flex:none">${list}</div>`, right);
  }

  /* Толстая полоса в подложке и таблица в две колонки: первый пример, доведённый до стиля */
  function tableBar(ctx) {
    const P = parts(ctx);
    const sel = pick(ctx, P);
    const cols = paint(P, ctx.v.palette, sel, { other: mix(c.gray, 34) });
    const n = P.list.length;
    const L = ctx.tall;
    const M = ctx.wide && !ctx.tall;
    const W = M ? IW(ctx) - 150 - 24 : IW(ctx);
    const H = L ? thickOf(ctx, 4.4) : M ? Math.min(36, thickOf(ctx, 2.6)) : Math.min(26, thickOf(ctx, 2.2));
    const pad = 4;
    const g = layout(P.list.map((p) => p.value), W - pad * 2, Math.max(2, ctx.v.gap), 4);
    const rx = Math.min(H / 2, 12) * ctx.v.round;
    const barHtml = `<div style="position:relative;flex:none;height:${H + pad * 2}px;border-radius:${r2(rx + pad)}px;background:${c.track}">${g
      .map((r, i) => `<div data-i="${i}" style="position:absolute;left:${r2(pad + r.x)}px;top:${pad}px;width:${r2(r.w)}px;height:${H}px;border-radius:${r2(Math.min(rx, r.w / 2))}px;background:${cols[i]}"></div>`)
      .join('')}</div>`;
    const rowsN = Math.ceil(n / 2);
    const full = L || (M && rowsN <= 3);
    const cell = (i) => {
      const q = P.list[i];
      const on = i === sel;
      return `<div data-i="${i}" style="display:flex;align-items:center;gap:8px;min-width:0;height:${full ? 36 : 20}px">
        <i style="width:3px;height:${full ? 30 : 14}px;border-radius:2px;flex:none;background:${on && ctx.v.palette === 'focus' ? c.accent : cols[i]}"></i>
        <div style="flex:1;min-width:0"><div class="kit-ellipsis" style="font-size:12px;line-height:16px;color:${on ? c.ink : c.secondary};${on && !full ? 'font-weight:600' : ''}">${esc(q.name)}</div>${
          full ? `<div style="font-size:14px;line-height:18px;${on ? 'font-weight:600' : ''}">${fmt(q.value)}</div>` : ''
        }</div>
        <span style="flex:none;font-size:12px;line-height:16px;font-weight:600;padding:1px ${on ? 6 : 0}px;border-radius:8px;${on ? `background:${mix(c.accent, 12)};color:${c.accentText}` : ''}">${pct(q.pct)}</span></div>`;
    };
    const table = `<div style="display:grid;grid-template-columns:1fr 1fr;grid-template-rows:repeat(${rowsN},auto);grid-auto-flow:column;column-gap:${full ? 16 : 12}px;row-gap:${full ? 6 : 2}px;margin-top:${full ? 14 : 10}px">${P.list.map((_, i) => cell(i)).join('')}</div>`;
    const top2 = P.list
      .map((q, i) => i)
      .filter((i) => !P.list[i].other)
      .sort((a, b) => P.list[b].value - P.list[a].value)
      .slice(0, 2)
      .map((i) => P.list[i]);
    const phrase = `<span style="color:${c.ink}">${esc(top2[0].name)}</span> и <span style="color:${c.ink}">${esc(lc(top2[1].name))}</span> вместе дают <span class="kit-acc">${pct(top2[0].pct + top2[1].pct)}</span> ${P.whole}`;
    if (L)
      return card(ctx, {
        title: P.title,
        body: body(`${big(fmt(P.total), P.unit, 48)}<div class="kit-cap">${P.note}</div><div class="kit-cap" style="font-size:16px;line-height:22px;margin-top:12px;max-width:380px">${nb(phrase)}</div>
          <div class="kit-spacer"></div>${barHtml}${table}<div style="display:flex;justify-content:flex-end;margin-top:12px">${open()}</div>`),
      });
    if (M)
      return row510(
        ctx,
        P,
        `<div style="width:150px;flex:none;display:flex;flex-direction:column;gap:2px">${big(fmt(P.total), P.unit, 40)}<div class="kit-cap" style="margin-top:6px">${nb(phrase)}</div><div class="kit-spacer"></div><div>${open()}</div></div>`,
        `<div style="flex:1;min-width:0;display:flex;flex-direction:column;justify-content:center">${barHtml}${table}</div>`,
      );
    return card(ctx, { title: P.title, body: body(`${barHtml}${table}<div class="kit-spacer"></div>${totalFoot(P)}`) });
  }

  /* Крупный итог, тонкие капсулы и легенда точками: второй пример. force задаёт цвет для раздела про цвет */
  function capsLegend(ctx, force) {
    const P = parts(ctx);
    const mode = force || ctx.v.palette;
    const sel = pick(ctx, P, force === 'soft' ? 0 : null);
    const cols = paint(P, mode, sel);
    const W = IW(ctx);
    const H = clamp(ctx.v.thick, 4, ctx.wide ? 20 : 12);
    const b = bar(ctx, P, { W, H, cols, y: 6 });
    const size = ctx.wide ? 40 : 32;
    const head =
      sel != null
        ? `${big(fmt(P.list[sel].value), P.partUnit, size)}<div class="kit-cap small kit-ellipsis">${selCap(P, sel)}</div>`
        : `${big(fmt(P.total), P.unit, size)}<div class="kit-cap small">${P.note}</div>`;
    return card(ctx, {
      title: P.title,
      body: body(`${head}<div style="margin-top:8px">${svgBox(W, H + 12, b.svg)}</div><div style="margin-top:4px">${dotLegend(P, cols, sel, { grid: !ctx.wide && P.status })}</div>
        <div style="position:absolute;right:0;bottom:0">${open()}</div>`),
    });
  }

  /* Сто точек, каждая 1%. order col: части вертикальными полосами по столбцам, row: строками */
  function dotGrid(ctx, P, cols, { nc, nr, px, py = px, order = 'col' }) {
    const owner = [];
    P.list.forEach((p, i) => {
      for (let k = 0; k < p.pct; k++) owner.push(i);
    });
    const d = Math.min(px, py) * ctx.v.dot;
    const rx = (d / 2) * ctx.v.round;
    let cells = '';
    let dots = '';
    for (let k = 0; k < 100; k++) {
      const i = owner[k] ?? P.list.length - 1;
      const cx = order === 'col' ? Math.floor(k / nr) : k % nc;
      const cy = order === 'col' ? k % nr : Math.floor(k / nc);
      cells += `<rect data-i="${i}" x="${r2(cx * px)}" y="${r2(cy * py)}" width="${r2(px)}" height="${r2(py)}" style="fill:transparent"/>`;
      dots += `<rect data-i="${i}" x="${r2(cx * px + (px - d) / 2)}" y="${r2(cy * py + (py - d) / 2)}" width="${r2(d)}" height="${r2(d)}" rx="${r2(rx)}" style="fill:${cols[i]}"/>`;
    }
    return cells + dots;
  }
  function dotsColumns(ctx) {
    const P = parts(ctx);
    const sel = pick(ctx, P);
    const cols = paint(P, ctx.v.palette, sel);
    const W = ctx.wide ? GW(ctx) : IW(ctx);
    const nc = 20;
    const nr = 5;
    const px = W / nc;
    const gh = px * nr;
    let cum = 0;
    const geo = P.list.map((p) => {
      const g = { x: (cum / nr) * px, w: (p.pct / nr) * px };
      cum += p.pct;
      return g;
    });
    const svgH = gh + 8 + (ctx.wide ? 36 : 20);
    const svg = svgBox(W, svgH, dotGrid(ctx, P, cols, { nc, nr, px }) + labelsUnder(P, geo, sel, gh + 8, W, { names: ctx.wide }));
    if (!ctx.wide) return card(ctx, { title: P.title, body: body(`<div style="margin-top:8px">${svg}</div><div class="kit-spacer"></div>${foot(P, sel)}`) });
    return row510(ctx, P, `<div style="width:${W}px;flex:none;padding-top:${Math.max(0, (BH(ctx) - svgH) / 2 - 8)}px">${svg}</div>`, numberRight(ctx, P, sel, cols, { quietLine: false, extra: ofTotal(P) }));
  }
  /* Квадрат 10 на 10: процент выбранной части крупно */
  function waffle(ctx) {
    const P = parts(ctx);
    const sel = pick(ctx, P);
    const p = P.list[sel];
    const cols = paint(P, ctx.v.palette, sel);
    if (!ctx.wide) {
      const S = BH(ctx) - 46;
      const grid = svgBox(S, S, dotGrid(ctx, P, cols, { nc: 10, nr: 10, px: S / 10, order: 'row' }));
      return card(ctx, {
        title: P.title,
        body: body(`<div style="display:flex;align-items:baseline;gap:8px;min-width:0">${big(pct(p.pct), '', 32)}<span class="kit-cap kit-ellipsis">${esc(p.name)}</span></div>
        <div style="display:flex;gap:12px;margin-top:8px;flex:1;min-height:0">${grid}<div style="flex:1;min-width:0;display:flex;flex-direction:column;align-items:flex-end;text-align:right">
        <div class="kit-cap small">${fmt(p.value)}<br>${esc(P.partUnit)}</div><div class="kit-spacer"></div>${open()}</div></div>`),
      });
    }
    const S = BH(ctx);
    const grid = svgBox(S, S, dotGrid(ctx, P, cols, { nc: 10, nr: 10, px: S / 10, order: 'row' }));
    return row510(ctx, P, grid, numberRight(ctx, P, sel, cols, { width: IW(ctx) - S - 24, dots: true }));
  }

  /* Подписи внутри частей: высокая полоса, название и процент прямо на ней, мелкие части строкой ниже */
  function inside(ctx) {
    const P = parts(ctx);
    const sel = pick(ctx, P);
    const mode = ctx.v.palette;
    const W = IW(ctx);
    const H = clamp(ctx.v.thick * 6, 40, ctx.wide ? 88 : 72);
    const g = layout(P.list.map((p) => p.value), W, Math.max(2, ctx.v.gap), 4);
    const rx = Math.min(H / 2, 12) * ctx.v.round;
    const tones = paint(P, 'tones', sel);
    const fillOf = (i) => (mode === 'focus' ? (i === sel ? c.accent : c.track) : mode === 'tones' ? tones[i] : i === sel ? baseOf(P, i) : blend(baseOf(P, i), 22));
    const textOf = (i) => (mode === 'focus' ? (i === sel ? ON_DARK : c.ink) : mode === 'tones' ? inkOn(P, 'tones', i, sel) : i === sel ? inkOn(P, 'sdds', i, sel) : c.ink);
    const small = [];
    const tiles = P.list
      .map((p, i) => {
        const r = g[i];
        const t = pct(p.pct);
        const showP = r.w >= tw(t, 14) + 14;
        const showN = showP && r.w >= 52 && H >= 40;
        if (!showP) small.push(i);
        return `<div data-i="${i}" style="position:absolute;left:${r2(r.x)}px;top:0;width:${r2(r.w)}px;height:${H}px;box-sizing:border-box;padding:0 ${showP ? 8 : 0}px;border-radius:${r2(Math.min(rx, r.w / 2))}px;background:${fillOf(i)};color:${textOf(i)};display:flex;flex-direction:column;justify-content:center;overflow:hidden">${
          showP ? `<b style="font-size:14px;line-height:18px;font-weight:600">${t}</b>` : ''
        }${showN ? `<span class="kit-ellipsis" style="font-size:12px;line-height:16px">${esc(p.name)}</span>` : ''}</div>`;
      })
      .join('');
    const smallLine = small.length
      ? `<div class="kit-cap small" style="margin-top:6px;color:${c.tertiary}">${small
          .map((i) => `<span data-i="${i}" style="white-space:nowrap;${i === sel ? `color:${c.accentText};font-weight:600` : ''}">${esc(P.list[i].name)} ${pct(P.list[i].pct)}</span>`)
          .join(', ')}</div>`
      : '';
    const barHtml = `<div style="position:relative;height:${H}px;flex:none;margin-top:${ctx.wide ? 10 : 6}px">${tiles}</div>${smallLine}`;
    return card(ctx, { title: P.title, body: body(`${barHtml}<div class="kit-spacer"></div>${foot(P, sel, { size: ctx.wide ? 40 : 32 })}`) });
  }

  /* Подписи лесенкой: от каждой части вниз тонкая линия, процент и название у её конца */
  function ladder(ctx) {
    const P = parts(ctx);
    const sel = pick(ctx, P);
    const cols = paint(P, ctx.v.palette, sel);
    const W = IW(ctx);
    const H = clamp(ctx.v.thick, 4, 16);
    const b = bar(ctx, P, { W, H, cols, y: 2 });
    const y0 = H + 2 + 10;
    const LH = 32;
    const levels = ctx.wide ? 2 : 3;
    const placed = [];
    let s = '';
    const order = [sel, ...P.list.map((_, i) => i).filter((i) => i !== sel)];
    for (const i of order) {
      const r = b.geo[i];
      const p = P.list[i];
      const on = i === sel;
      const lw = Math.max(tw(pct(p.pct), 13), tw(p.name));
      const inset = Math.min(6, r.w / 2);
      const side = r.x + inset + 6 + lw <= W ? 1 : r.x + r.w - inset - 6 - lw >= 0 ? -1 : 0;
      if (!side) continue;
      /* линия у начала части, подпись вправо; у правого края линия у конца части, подпись влево */
      const x = side > 0 ? r.x + inset : r.x + r.w - inset;
      const a = side > 0 ? x : x - 6 - lw;
      const bb = side > 0 ? x + 6 + lw : x;
      let L = -1;
      for (let k = 0; k < levels; k++) {
        const clash = placed.some(
          (q) => (q.L === k && q.a < bb + 8 && a < q.b + 8) || (q.L < k && q.a - 3 < x && x < q.b + 3) || (q.L > k && a - 3 < q.x && q.x < bb + 3),
        );
        if (!clash) {
          L = k;
          break;
        }
      }
      if (L < 0) continue;
      placed.push({ L, a, b: bb, x });
      const ly = y0 + L * LH;
      const tx = side > 0 ? x + 6 : x - 6;
      const anchor = side > 0 ? 'start' : 'end';
      s += `<line x1="${r2(x)}" x2="${r2(x)}" y1="${H + 5}" y2="${ly + 28}" style="stroke:${on ? c.accent : mix(c.ink, 25)};stroke-width:${on ? 1.5 : 1}"/>
        <text data-i="${i}" x="${r2(tx)}" y="${ly + 12}" text-anchor="${anchor}" font-size="13" style="fill:${on ? c.accentText : c.ink};font-weight:600">${pct(p.pct)}</text>
        <text data-i="${i}" x="${r2(tx)}" y="${ly + 27}" text-anchor="${anchor}" font-size="12" style="fill:${on ? c.ink : c.secondary}">${esc(p.name)}</text>`;
    }
    const used = Math.max(0, ...placed.map((q) => q.L)) + 1;
    const svgH = y0 + used * LH;
    return card(ctx, { title: P.title, body: body(`<div style="margin-top:6px">${svgBox(W, svgH, b.svg + s)}</div><div class="kit-spacer"></div>${foot(P, sel)}`) });
  }

  /* Статусы цветом смысла: свой порядок, по убыванию не сортируются */
  function statusMeaning(ctx) {
    const P = parts(ctx, 'status');
    const sel = pick(ctx, P);
    const cols = P.list.map((p) => STATUS[p.tone]);
    const W = ctx.wide ? GW(ctx) : IW(ctx);
    const H = ctx.wide ? thickOf(ctx, 2.4) : Math.min(28, thickOf(ctx, 2));
    const b = bar(ctx, P, { W, H, cols });
    const t = P.list[sel].tone;
    const svg = svgBox(W, H + 26, b.svg + labelsUnder(P, b.geo, sel, H + 6, W, { plate: mix(STATUS[t], 16), selColor: TONE_TEXT[t] }));
    const legend = `<div style="margin-top:6px">${dotLegend(P, cols, sel, { pcts: false, grid: !ctx.wide })}</div>`;
    if (!ctx.wide) return card(ctx, { title: P.title, body: body(`<div style="margin-top:6px">${svg}</div>${legend}<div class="kit-spacer"></div>${foot(P, sel)}`) });
    return row510(ctx, P, `<div style="width:${W}px;flex:none;padding-top:24px">${svg}${legend}</div>`, numberRight(ctx, P, sel, cols, { quietLine: false }));
  }

  /* Плитки статусов, как на рабочем столе, и маленькая полоса состава над ними */
  function statusTiles(ctx) {
    const P = parts(ctx, 'status');
    const sel = ctx.sel != null && ctx.sel < P.list.length ? ctx.sel : null;
    const base = P.list.map((p) => STATUS[p.tone]);
    const cols = base.map((col, i) => (sel == null || i === sel ? col : blend(col, 34)));
    const W = IW(ctx);
    const b = bar(ctx, P, { W, H: 6, cols, gap: 2, hit: 4, y: 4 });
    const tile = (p, i, h) => {
      const on = i === sel;
      return `<div data-i="${i}" style="min-width:0;height:${h}px;box-sizing:border-box;padding:6px ${ctx.wide ? 8 : 10}px;border-radius:12px;background:${on ? mix(base[i], 16) : c.track}">
        <div style="display:flex;align-items:center;gap:6px;font-size:12px;line-height:16px;color:${c.secondary}"><i style="width:8px;height:8px;border-radius:50%;flex:none;background:${base[i]}"></i><span class="kit-ellipsis">${esc(p.name)}</span></div>
        <div style="font-size:20px;line-height:24px;margin-top:2px;white-space:nowrap">${fmt(p.value)}<span style="font-size:12px;color:${on ? TONE_TEXT[p.tone] : c.secondary};margin-left:6px;font-weight:${on ? 600 : 400}">${pct(p.pct)}</span></div></div>`;
    };
    if (!ctx.wide) {
      const th = Math.floor((BH(ctx) - 14 - 12 - 12) / 3);
      const tiles = P.list.map((p, i) => tile(p, i, th)).join('');
      return card(ctx, {
        title: P.title,
        body: body(`${svgBox(W, 14, b.svg)}<div style="display:grid;grid-template-columns:1fr 1fr;gap:6px;margin-top:6px">${tiles}<div style="display:flex;align-items:flex-end;justify-content:flex-end">${open()}</div></div>`),
      });
    }
    const p = sel != null ? P.list[sel] : null;
    const head = `<div class="kit-row" style="align-items:flex-start"><div>${big(fmt(p ? p.value : P.total), p ? P.partUnit : P.unit, 32)}<div class="kit-cap small">${
      p ? selCap(P, sel) : P.note
    }</div></div>${open()}</div>`;
    const tiles = P.list.map((q, i) => tile(q, i, 56)).join('');
    return card(ctx, {
      title: P.title,
      body: body(`${head}<div class="kit-spacer"></div>${svgBox(W, 14, b.svg)}<div style="display:grid;grid-template-columns:repeat(${P.list.length},1fr);gap:6px;margin-top:6px">${tiles}</div>`),
    });
  }

  /* Несколько полос с общим порядком частей, выбранная часть связана полосой-лентой между строками */
  const QW = [0.23, 0.25, 0.25, 0.27];
  function compare(ctx, kind) {
    const P = parts(ctx, 'exp');
    const sel = pick(ctx, P);
    const p = P.list[sel];
    const cols = paint(P, ctx.v.palette, sel);
    const rowsData =
      kind === 'years'
        ? [
            { label: '2025', vals: P.list.map((q) => q.last) },
            { label: '2026', vals: P.list.map((q) => q.value) },
          ]
        : QW.map((w, k) => ({ label: `${k + 1}${NB}кв.`, vals: P.list.map((q, i) => q.value * w * (1 + 0.22 * Math.sin(1.3 * i + 1.9 * k + 0.5))) }));
    const W = ctx.wide ? GW(ctx) : IW(ctx);
    const LW = 40;
    const PW = 34;
    const BW = W - LW - PW;
    const H = clamp(ctx.v.thick, 4, 16);
    const n = rowsData.length;
    const step = kind === 'years' ? (ctx.wide ? 64 : 48) : ctx.wide ? 42 : 30;
    const band = mix(ctx.v.palette === 'focus' ? c.accent : cols[sel], 16);
    let s = '';
    let prev = null;
    let first = null;
    let last = null;
    rowsData.forEach((row, k) => {
      const y = 2 + k * step;
      const sh = Kit.shares(row.vals);
      const b = bar(ctx, P, { W: BW, H, cols, y, x0: LW, vals: row.vals, hit: 4 });
      if (prev) {
        const a = prev[sel];
        const q = b.geo[sel];
        s += `<path d="M${r2(a.x)} ${y - step + H + 2}L${r2(a.x + a.w)} ${y - step + H + 2}L${r2(q.x + q.w)} ${y - 2}L${r2(q.x)} ${y - 2}Z" style="fill:${band}"/>`;
      }
      s += b.svg;
      const now = k === n - 1;
      s += `<text x="0" y="${y + H / 2 + 4}" font-size="12" style="fill:${now ? c.ink : c.secondary};font-weight:${now ? 600 : 400}">${row.label}</text>
        <text x="${W}" y="${y + H / 2 + 4}" text-anchor="end" font-size="12" style="fill:${now ? c.accentText : c.secondary};font-weight:600">${pct(sh[sel])}</text>`;
      prev = b.geo;
      if (k === 0) first = sh[sel];
      last = sh[sel];
    });
    const svgH = 2 + (n - 1) * step + H + 4;
    const svg = svgBox(W, svgH, s);
    const shift = `доля с${NB}${fmt(first)} до${NB}${pct(last)}`;
    if (!ctx.wide)
      return card(ctx, { title: P.title, body: body(`<div style="margin-top:8px">${svg}</div><div class="kit-spacer"></div>${foot(P, sel, { cap: `${esc(p.name)} · ${kind === 'years' ? 'в' + NB + '2025' : 'в' + NB + '1' + NB + 'кв.'} ${pct(first)}` })}`) });
    const extra =
      kind === 'years'
        ? `<div class="kit-cap small">${signed(p.value - p.last)} ${data.unit} к${NB}2025</div>`
        : `<div class="kit-cap small">${shift} за${NB}год</div>`;
    return row510(ctx, P, `<div style="width:${W}px;flex:none;padding-top:${Math.max(0, (BH(ctx) - svgH) / 2 - 8)}px">${svg}</div>`, numberRight(ctx, P, sel, cols, { quietLine: false, extra }));
  }

  /* Полоса из столбиков: каждая часть столбиком высотой доли, как столбцы «Фокус» */
  function columnStrip(ctx) {
    const P = parts(ctx);
    const sel = pick(ctx, P);
    const cols = paint(P, ctx.v.palette, sel);
    const W = ctx.wide ? GW(ctx) : IW(ctx);
    const Hc = ctx.wide ? BH(ctx) : BH(ctx) - 62;
    const n = P.list.length;
    const slot = W / n;
    const cw = Math.min(ctx.wide ? 36 : 28, slot * 0.66);
    const base = Hc - 24;
    const top = 6;
    const max = Math.max(...P.list.map((p) => p.pct));
    const rx = Math.min(cw / 2, 8) * ctx.v.round;
    let s = '';
    P.list.forEach((p, i) => {
      const h = Math.max(4, (p.pct / max) * (base - top));
      const x = slot * (i + 0.5) - cw / 2;
      s += `<rect x="${r2(x)}" y="${r2(base - h)}" width="${r2(cw)}" height="${r2(h)}" rx="${r2(Math.min(rx, h / 2))}" style="fill:${cols[i]}"/>
        <rect data-i="${i}" x="${r2(slot * i)}" y="0" width="${r2(slot)}" height="${Hc}" style="fill:transparent"/>`;
    });
    const geo = P.list.map((_, i) => ({ x: slot * i, w: slot }));
    const svg = svgBox(W, Hc, s + labelsUnder(P, geo, sel, base + 4, W));
    if (!ctx.wide) return card(ctx, { title: P.title, body: body(`${svg}<div class="kit-spacer"></div>${foot(P, sel)}`) });
    return row510(ctx, P, `<div style="width:${W}px;flex:none">${svg}</div>`, numberRight(ctx, P, sel, cols, { quietLine: false, extra: ofTotal(P) }));
  }

  /* Мозаика: части прямоугольниками площадью доли, деление по длинной стороне */
  function mosaic(ctx) {
    const P = parts(ctx);
    const sel = pick(ctx, P);
    const mode = ctx.v.palette;
    const cols = paint(P, mode, sel);
    const W = ctx.wide ? GW(ctx) : IW(ctx);
    const Hm = ctx.wide ? BH(ctx) : BH(ctx) - 62;
    const gap = Math.max(2, ctx.v.gap);
    const vals = P.list.map((p) => p.value);
    let rest = vals.reduce((a, b) => a + b, 0);
    let X = -gap / 2;
    let Y = -gap / 2;
    let w = W + gap;
    let h = Hm + gap;
    const rects = vals.map((v, i) => {
      if (i === vals.length - 1) return { x: X, y: Y, w, h };
      const f = v / rest;
      rest -= v;
      if (w >= h) {
        const ww = w * f;
        X += ww;
        w -= ww;
        return { x: X - ww, y: Y, w: ww, h };
      }
      const hh = h * f;
      Y += hh;
      h -= hh;
      return { x: X, y: Y - hh, w, h: hh };
    });
    const rr = 8 * ctx.v.round;
    const tiles = rects
      .map((r, i) => {
        const p = P.list[i];
        const x = r.x + gap / 2;
        const y = r.y + gap / 2;
        const ww = Math.max(1, r.w - gap);
        const hh = Math.max(1, r.h - gap);
        const showP = ww >= tw(pct(p.pct), 14) + 12 && hh >= 22;
        const showN = showP && ww >= 48 && hh >= 42;
        return `<div data-i="${i}" style="position:absolute;left:${r2(x)}px;top:${r2(y)}px;width:${r2(ww)}px;height:${r2(hh)}px;box-sizing:border-box;padding:${showP ? '6px 8px' : 0};border-radius:${r2(Math.min(rr, ww / 2, hh / 2))}px;background:${cols[i]};color:${inkOn(P, mode, i, sel)};overflow:hidden;display:flex;flex-direction:column;justify-content:flex-end">${
          showN ? `<span class="kit-ellipsis" style="font-size:12px;line-height:16px">${esc(p.name)}</span>` : ''
        }${showP ? `<b style="font-size:14px;line-height:18px;font-weight:600">${pct(p.pct)}</b>` : ''}</div>`;
      })
      .join('');
    const box = `<div style="position:relative;width:${W}px;height:${Hm}px;flex:none">${tiles}</div>`;
    if (!ctx.wide) return card(ctx, { title: P.title, body: body(`${box}<div class="kit-spacer"></div>${foot(P, sel)}`) });
    return row510(ctx, P, box, numberRight(ctx, P, sel, cols, { quietLine: false, extra: ofTotal(P) }));
  }

  /* ========== Страница ========== */
  const both = ['s', 'm'];
  Kit.page({
    id: 'doli',
    title: 'Доли полосой',
    /* выбор 29.11. Остальные варианты остались в коде, чтобы вернуть, убрать из списка */
    chosen: ['caps-legend', 'list-bars', 'soft', 'column-strip', 'mosaic'],
    lead: nb('Доли целого прямыми формами: полоса, точки, списки, плитки. Наведите на часть, щелчок закрепляет выбор. Круглые формы на странице «Кольцо». Толщина у толстых полос в 2-4 раза больше, чем на ползунке'),
    controls: [
      { id: 'data', label: 'Данные', type: 'seg', options: [['exp', 'Статьи расходов'], ['status', 'Статусы инициатив']], value: 'exp' },
      { id: 'n', label: 'Частей с «Прочим»', type: 'range', min: 3, max: 7, value: 5 },
      { id: 'palette', label: 'Цвет', type: 'seg', options: [['focus', 'Фокус'], ['tones', 'Тона'], ['sdds', 'Цвета SDDS']], value: 'focus' },
      { id: 'thick', label: 'Толщина', type: 'range', min: 4, max: 20, value: 10, unit: 'px' },
      { id: 'gap', label: 'Зазор', type: 'range', min: 0, max: 8, value: 3, unit: 'px' },
      { id: 'round', label: 'Скругление', type: 'range', min: 0, max: 1, step: 0.1, value: 1, unit: '%' },
      { id: 'dot', label: 'Точка', type: 'range', min: 0.4, max: 1, step: 0.05, value: 0.7, unit: '%' },
    ],
    sections: [
      {
        id: 'focus',
        title: 'Цвет только у главного',
        note: nb('Как у столбцов «Фокус»: всё серое, выбранная часть акцентом, её сумма крупно. Пять цветов больше не спорят'),
        variants: [
          {
            id: 'focus-bar',
            name: 'Фокус на доле',
            why: 'Полоса серым, выбранная часть цветом, проценты под частями как месяцы под столбцами. В 510 под частями ещё и названия, легенда не нужна',
            from: 'столбцы «Фокус», Нафлик «Сторителлинг на данных»: серый для всего, цвет для главного',
            recharts: 'легко: BarChart layout vertical, stackOffset expand, цвет в Cell, подписи LabelList',
            defaultSel: 0,
            slots: both,
            render: focusBar,
          },
          {
            id: 'one-vs-rest',
            name: 'Одна доля против остального',
            why: 'Полоса из двух частей: выбранная и всё остальное. Сравнить одну долю с целым проще всего. Чипы сверху переключают часть',
            from: 'FT Visual Vocabulary, part-to-whole; приём «одна против всех» у Уилке',
            recharts: 'легко: стопка из двух Bar, чипы своей вёрсткой',
            defaultSel: 0,
            slots: both,
            render: oneVsRest,
          },
          {
            id: 'follow-number',
            name: 'Число едет за долей',
            why: 'Тонкая линия от выбранной части к её сумме: видно, какое число к какой части, без легенды. Число двигается вслед за наведением',
            from: 'выноски в UNHCR Data Visualization Guidelines: подпись у данных, а не в легенде',
            recharts: 'средне: тонкая полоса Bar, линия и число своей вёрсткой поверх по координатам части',
            defaultSel: 0,
            slots: both,
            render: followNumber,
          },
        ],
      },
      {
        id: 'lists',
        title: 'Список вместо легенды',
        note: nb('Названия и проценты в строках рядом с цветом, глаз не бегает между легендой и полосой. Оба примера здесь'),
        variants: [
          {
            id: 'list-bars',
            name: 'Список с полосами',
            why: 'Строка на часть, полосы от общего начала: длины сравниваются точнее, чем куски одной полосы. Самая крупная цветом, итог крупно',
            from: 'Cleveland и McGill: положение на общей шкале точнее длины в стопке; Стивен Фью',
            recharts: 'легко: BarChart layout vertical, YAxis с названиями, LabelList с процентами',
            defaultSel: 0,
            slots: both,
            render: listBars,
          },
          {
            id: 'table-bar',
            name: 'Толстая полоса и таблица',
            why: 'Первый пример: полоса в подложке, под ней таблица в две колонки. Процент на плашке только у выбранной. В 510 вывод одной фразой',
            from: 'пример 1, телефон; страница направлений 27.11',
            recharts: 'легко: полоса как у «Фокуса», таблица своей вёрсткой',
            defaultSel: 0,
            slots: ['s', 'm', 'l'],
            render: tableBar,
          },
          {
            id: 'caps-legend',
            name: 'Тонкие капсулы и точки',
            why: 'Второй пример: крупный итог, тонкая полоса капсулами, легенда точками «название серым, процент основным». Наведение меняет число на сумму части',
            from: 'пример 2, карточка; страница направлений 27.11',
            recharts: 'легко: тонкий Bar с зазорами, легенда своей вёрсткой',
            slots: both,
            render: (ctx) => capsLegend(ctx),
          },
        ],
      },
      {
        id: 'dots',
        title: 'Сотня точек',
        note: nb('Каждая точка 1%: долю можно сосчитать. Родня карточки с точками, которая понравилась'),
        variants: [
          {
            id: 'dots-columns',
            name: 'Точки по столбцам',
            why: 'Сетка 20 на 5, части вертикальными полосами по столбцам. Читается как полоса, но из точек, процент виден по числу столбцов',
            from: 'From Data to Viz, waffle; карточка с точками, выбор 24.11',
            recharts: 'своей вёрсткой: сетка svg, в Recharts такого вида нет',
            defaultSel: 0,
            slots: both,
            render: dotsColumns,
          },
          {
            id: 'waffle',
            name: 'Квадрат 10 на 10',
            why: 'Сто клеток строками, процент выбранной части крупно рядом. Хорош, когда главное именно доля, а не сумма',
            from: 'FT Visual Vocabulary, waffle chart; UNHCR: точки вместо круга',
            recharts: 'своей вёрсткой: сетка svg или CSS grid',
            defaultSel: 0,
            slots: both,
            render: waffle,
          },
        ],
      },
      {
        id: 'labels',
        title: 'Подписи на самой полосе',
        note: nb('Без легенды совсем: название и процент там, где часть'),
        variants: [
          {
            id: 'inside',
            name: 'Подписи внутри частей',
            why: 'Высокая полоса, в каждой части процент и название. Мелкие части, куда текст не входит, строкой под полосой',
            from: 'Клаус Уилке, «Fundamentals of Data Visualization»: подписи прямо на частях вместо легенды',
            recharts: 'средне: LabelList с content, который прячет текст в узких частях',
            defaultSel: 0,
            slots: both,
            render: inside,
          },
          {
            id: 'ladder',
            name: 'Подписи лесенкой',
            why: 'От каждой части вниз тонкая линия, у её конца процент и название. Соседние подписи уходят на ступень ниже и не налезают',
            from: 'аннотации FT и The Economist; выноски в UNHCR Data Visualization Guidelines',
            recharts: 'своей вёрсткой: тонкий Bar и подписи svg по координатам частей',
            defaultSel: 0,
            slots: both,
            render: ladder,
          },
        ],
      },
      {
        id: 'color',
        title: 'Тот же вид, другой цвет',
        note: nb('Тонкие капсулы и точки с заданным цветом, чтобы сравнить только цвет. Переключатель цвета сверху на этот раздел не действует'),
        variants: [
          {
            id: 'tones',
            name: 'Тона одного цвета',
            why: 'Части тонами акцента от тёмного к светлому, «Прочее» серым. Порядок читается, но ничего не кричит',
            from: 'Клаус Уилке: последовательная шкала для упорядоченных частей; Нафлик',
            recharts: 'легко: цвета Cell из смеси токена акцента с фоном',
            slots: both,
            render: (ctx) => capsLegend(ctx, 'tones'),
          },
          {
            id: 'soft',
            name: 'Цвета SDDS, яркая только выбранная',
            why: 'Каждая часть своим цветом SDDS, но приглушённым. Ярко только выбранная: цвета есть, а спора нет',
            from: 'страница направлений 27.11, жалоба «пять цветов спорят»',
            recharts: 'легко: цвет Cell по выбранной части',
            defaultSel: 0,
            slots: both,
            render: (ctx) => capsLegend(ctx, 'soft'),
          },
        ],
      },
      {
        id: 'status',
        title: 'Статусы цветом смысла',
        note: nb('Для статусов цвет значит «хорошо или плохо», порядок свой, по убыванию не сортируем. Данные здесь всегда статусы'),
        variants: [
          {
            id: 'status-meaning',
            name: 'Полоса статусов',
            why: 'Зелёный согласовано, жёлтый ждёт, синий в работе, серый черновик, красный отказ. Процент выбранного на плашке его цвета',
            from: 'рабочий стол: статусы инициатив; Стивен Фью о цвете со значением',
            recharts: 'легко: стопка Bar в заданном порядке, цвет Cell по статусу',
            defaultSel: 0,
            slots: both,
            render: statusMeaning,
          },
          {
            id: 'status-tiles',
            name: 'Плитки статусов',
            why: 'Плитка на статус с числом, как на рабочем столе, над ними маленькая полоса состава. Наведение на плитку выделяет её часть',
            from: 'рабочий стол, плитки статусов',
            recharts: 'своей вёрсткой: плитки CSS grid, полоса из Bar',
            slots: both,
            render: statusTiles,
          },
        ],
      },
      {
        id: 'compare',
        title: 'Несколько полос для сравнения',
        note: nb('Общий порядок частей во всех строках, выбранная часть связана лентой: видно, как менялась её доля. Данные здесь всегда статьи расходов'),
        variants: [
          {
            id: 'years',
            name: '2025 и 2026',
            why: 'Две полосы друг под другом, лента показывает, выросла доля выбранной статьи или нет. Справа её процент в каждом году',
            from: 'Клаус Уилке: сравнение состава стопками рядом; пример 2, две полосы в карточке',
            recharts: 'средне: BarChart с двумя строками, stackOffset expand, лента своей вёрсткой',
            defaultSel: 0,
            slots: both,
            render: (ctx) => compare(ctx, 'years'),
          },
          {
            id: 'quarters',
            name: 'По кварталам',
            why: 'Четыре тонкие полосы и лента через них: заметно, в каком квартале доля статьи выросла. Поквартальные суммы придуманы на странице',
            from: 'FT Visual Vocabulary, change over time для состава',
            recharts: 'средне: BarChart с четырьмя строками, лента своей вёрсткой',
            defaultSel: 0,
            slots: both,
            render: (ctx) => compare(ctx, 'quarters'),
          },
        ],
      },
      {
        id: 'other',
        title: 'Другие прямые формы',
        note: nb('Когда одной полосы мало'),
        variants: [
          {
            id: 'column-strip',
            name: 'Полоса из столбиков',
            why: 'Каждая часть столбиком высотой доли, как столбцы «Фокус». Соседние доли сравниваются по высоте, а не по куску полосы',
            from: 'Cleveland и McGill: высота на общей шкале точнее длины в стопке',
            recharts: 'легко: BarChart, как столбцы «Фокус», по оси названия частей',
            defaultSel: 0,
            slots: both,
            render: columnStrip,
          },
          {
            id: 'mosaic',
            name: 'Мозаика',
            why: 'Части прямоугольниками, площадь как доля. Места под подписи больше, чем в полосе, крупная часть видна сразу',
            from: 'FT Visual Vocabulary и From Data to Viz, treemap',
            recharts: 'средне: Treemap с content для подписей и скругления',
            defaultSel: 0,
            slots: both,
            render: mosaic,
          },
        ],
      },
    ],
  });
})();
