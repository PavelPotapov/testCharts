/* Варианты области 28.11: накопительный итог к годовому плану («успеваем ли к плану»)
   и другие задачи, где в лаборатории берут область: прошлый год, план по месяцам, состав слоями.
   Общая основа kit/, правила в README.md рядом. Разделы от сильных к экспериментальным */
(function () {
  'use strict';
  const { card, big, open, fmt, signed, pct, mix, nb, c, data } = Kit;
  const NB = ' ';
  const clamp = (v, a, b) => Math.max(a, Math.min(b, v));
  const r1 = (n) => Math.round(n * 10) / 10;
  const N = 12;
  const CUR = data.current;
  const PLAN = data.effect.planYear;
  const UNIT = data.unit;
  const FULL = data.monthsFull;
  const GEN = ['января', 'февраля', 'марта', 'апреля', 'мая', 'июня', 'июля', 'августа', 'сентября', 'октября', 'ноября', 'декабря'];
  const GREEN = 'var(--data-green)';
  const RED = 'var(--data-red)';
  const RW = 150; // колонка «Число справа» в 510
  const S2 = ['s', 'm'];
  const S3 = ['s', 'm', 'l'];

  /* ---------- Данные ---------- */
  /* «Успеваем» из общих данных, «Отстаём» придуман здесь: к ноябрю 572 из 700 */
  const SETS = { ok: data.effect.fact, lag: [58, 52, 50, 41, 44, 47, 42, 53, 60, 62, 63, null] };
  /* Эффект 2025 по месяцам, итог 672: к ноябрю 600, между «Успеваем» и «Отстаём» */
  const Y2025 = [48, 50, 56, 47, 51, 53, 49, 56, 60, 64, 66, 72];
  const PREP = ['январе', 'феврале', 'марте', 'апреле', 'мае', 'июне', 'июле', 'августе', 'сентябре', 'октябре', 'ноябре', 'декабре'];
  /* Статьи эффекта: доля автоматизации растёт за год */
  const SOURCES = ['Снижение затрат', 'Новые продукты', 'Автоматизация'];
  const cumOf = (arr) => {
    let s = 0;
    return arr.map((v) => (v == null ? null : (s += v)));
  };

  function model(ctx) {
    const month = SETS[ctx.v.data] || SETS.ok;
    const cum = cumOf(month);
    const pace = month.map((_, i) => (PLAN * (i + 1)) / N);
    const now = cum[CUR];
    const recent = month.slice(CUR - 5, CUR + 1);
    const avg = month.slice(CUR - 2, CUR + 1).reduce((a, b) => a + b, 0) / 3;
    const src = month.map((v, i) => {
      if (v == null) return null;
      const t = i / (N - 1);
      const a = Math.round(v * (0.52 - 0.14 * t));
      const z = Math.round(v * (0.14 + 0.22 * t));
      return [a, v - a - z, z];
    });
    return { month, cum, pace, now, avg, fc: now + avg, lo: now + Math.min(...recent), hi: now + Math.max(...recent), src, last: cumOf(Y2025) };
  }
  const selOf = (ctx, max = CUR) => clamp(ctx.sel ?? CUR, 0, max);
  const gapOf = (M, i) => Math.round(M.cum[i] - M.pace[i]);
  const donePct = (v) => Math.round((v / PLAN) * 100);

  /* ---------- Тексты ---------- */
  function stat(g, long = false) {
    if (g === 0) return `<span class="kit-acc">идём по${NB}плану</span>`;
    const u = long ? NB + UNIT : '';
    return `<span class="${g > 0 ? 'kit-pos' : 'kit-neg'}">${g > 0 ? 'опережаем' : 'отстаём'} на${NB}${fmt(Math.abs(g))}${u}</span>`;
  }
  const capS = (M, sel) => `${FULL[sel]} · ${stat(gapOf(M, sel))}`;
  function sideStd(M, sel, extra = '') {
    return `<div class="kit-cap">${FULL[sel]} ${data.year}</div>${big(fmt(M.cum[sel]), UNIT, 40)}
      <div class="kit-cap"><span class="kit-acc">${pct(donePct(M.cum[sel]))}</span> годового плана</div>
      <div class="kit-cap small">${stat(gapOf(M, sel), true)}</div>${extra}`;
  }

  /* ---------- Раскладка карточки: 250 число под графиком, 510 число справа по центру высоты (решение 29.11), 510 на 510 число под графиком ---------- */
  function layout(ctx, o) {
    const title = ctx.wide ? o.title : o.short || o.title;
    const chipText = o.chip ?? '2026';
    if (ctx.tall) {
      const ch = ctx.h - 32 - 28 - (o.sideH ?? 128);
      const body = `<div style="margin-top:8px">${o.chart(ctx.w - 32, ch)}</div><div class="kit-spacer"></div>
        <div class="kit-row"><div style="min-width:0;display:flex;flex-direction:column;gap:2px">${o.sideTall ?? o.side}</div>${open()}</div>`;
      return card(ctx, { title, body, chipText });
    }
    if (!ctx.wide) {
      /* Высота графика задана для 250; в карточке ниже (240 в кадре) график короче на разницу, подпись не заходит в нижний отступ */
      const body = `<div style="margin-top:8px">${o.chart(ctx.w - 32, (o.chS ?? 132) - (250 - ctx.h))}</div><div class="kit-spacer"></div>
        <div class="kit-row"><div style="min-width:0">${big(o.num, o.unit ?? UNIT, 32)}<div class="kit-cap small kit-ellipsis">${o.capS}</div></div>${open()}</div>`;
      return card(ctx, { title, body, chipText });
    }
    const body = `<div style="display:flex;gap:16px;flex:1;min-height:0;margin-top:8px">
        <div style="flex:1;min-width:0">${o.chart(ctx.w - 32 - RW - 16, ctx.h - 32 - 28)}</div>
        <div style="width:${RW}px;flex:none;display:flex;flex-direction:column;justify-content:center;min-width:0;position:relative"><div style="flex:none;display:flex;flex-direction:column;gap:2px">${o.side}</div><div style="position:absolute;right:0;bottom:0">${open()}</div></div></div>`;
    return card(ctx, { title, body, chipText });
  }

  /* ---------- Основа графика: время слева направо, месяц занимает свою полосу, накопленное на конец месяца ---------- */
  function frame(cw, ch, yMax, { top = 24, labelH = 22, yMin = 0 } = {}) {
    const base = ch - labelH;
    const slot = cw / N;
    const y = (v) => base - ((v - yMin) / (yMax - yMin)) * (base - top);
    return { cw, ch, top, base, slot, y, xs: (i) => slot * i, xe: (i) => slot * (i + 1), xc: (i) => slot * (i + 0.5) };
  }
  /* Плавная кривая без выбросов (monotone, как в Recharts) или ломаная */
  function curve(pts, smooth) {
    const P = pts.map(([x, y]) => [r1(x), r1(y)]);
    if (!smooth || P.length < 3) return 'M' + P.map((p) => p.join(',')).join('L');
    const n = P.length;
    const dx = [];
    const m = [];
    for (let i = 0; i < n - 1; i++) {
      dx[i] = P[i + 1][0] - P[i][0];
      m[i] = dx[i] ? (P[i + 1][1] - P[i][1]) / dx[i] : 0;
    }
    const t = [m[0]];
    for (let i = 1; i < n - 1; i++) {
      t[i] = m[i - 1] * m[i] <= 0 ? 0 : (3 * (dx[i - 1] + dx[i])) / ((2 * dx[i] + dx[i - 1]) / m[i - 1] + (dx[i] + 2 * dx[i - 1]) / m[i]);
    }
    t[n - 1] = m[n - 2];
    let d = `M${P[0][0]},${P[0][1]}`;
    for (let i = 0; i < n - 1; i++) {
      const h = dx[i] / 3;
      d += `C${r1(P[i][0] + h)},${r1(P[i][1] + h * t[i])} ${r1(P[i + 1][0] - h)},${r1(P[i + 1][1] - h * t[i + 1])} ${P[i + 1][0]},${P[i + 1][1]}`;
    }
    return d;
  }
  const lineTo = (pts, smooth) => curve(pts, smooth).replace(/^M/, 'L');
  function areaD(pts, smooth, by) {
    const a = pts[0];
    const b = pts[pts.length - 1];
    return curve(pts, smooth) + `L${r1(b[0])},${r1(by)}L${r1(a[0])},${r1(by)}Z`;
  }
  const bandD = (upper, lower, smooth) => curve(upper, smooth) + lineTo([...lower].reverse(), smooth) + 'Z';
  const cumPts = (F, vals, upto) => [[0, F.y(0)], ...vals.slice(0, upto + 1).map((v, i) => [F.xe(i), F.y(v)])];
  const smoothOf = (ctx) => ctx.v.curve !== 'straight';
  /* Скругление углов ломаной: у ступеней и шкалы */
  function roundedPoly(pts, r) {
    let d = `M${r1(pts[0][0])},${r1(pts[0][1])}`;
    for (let i = 1; i < pts.length - 1; i++) {
      const [px, py] = pts[i - 1];
      const [x, y] = pts[i];
      const [nx, ny] = pts[i + 1];
      const l1 = Math.hypot(x - px, y - py);
      const l2 = Math.hypot(nx - x, ny - y);
      const rr = Math.min(r, l1 / 2, l2 / 2);
      if (!l1 || !l2 || rr < 0.5) {
        d += `L${r1(x)},${r1(y)}`;
        continue;
      }
      d += `L${r1(x + ((px - x) / l1) * rr)},${r1(y + ((py - y) / l1) * rr)}Q${r1(x)},${r1(y)} ${r1(x + ((nx - x) / l2) * rr)},${r1(y + ((ny - y) / l2) * rr)}`;
    }
    const z = pts[pts.length - 1];
    return d + `L${r1(z[0])},${r1(z[1])}`;
  }
  function topRounded(x, y, w, h, r) {
    const rr = Math.max(0, Math.min(r, w / 2, h));
    return `M${r1(x)},${r1(y + h)}L${r1(x)},${r1(y + rr)}Q${r1(x)},${r1(y)} ${r1(x + rr)},${r1(y)}L${r1(x + w - rr)},${r1(y)}Q${r1(x + w)},${r1(y)} ${r1(x + w)},${r1(y + rr)}L${r1(x + w)},${r1(y + h)}Z`;
  }

  /* Заливка с плотностью из ползунка, ровная или тает книзу */
  function soft(ctx, color, base, F, D, { flat = false } = {}) {
    const p = clamp(base * ctx.v.fill * 2, 0, 100);
    if (flat || ctx.v.fade !== 'fade') return mix(color, p);
    const id = Kit.uid('grad');
    D.push(`<linearGradient id="${id}" gradientUnits="userSpaceOnUse" x1="0" x2="0" y1="${r1(F.top)}" y2="${r1(F.base)}">
      <stop offset="0" style="stop-color:${mix(color, Math.min(100, p * 1.6))}"/><stop offset="1" style="stop-color:${mix(color, 0)}"/></linearGradient>`);
    return `url(#${id})`;
  }
  const stroke = (ctx, color, k = 1) => `fill:none;stroke:${color};stroke-width:${r1(ctx.v.line * k)};stroke-linecap:round;stroke-linejoin:round`;
  const svg = (cw, ch, D, inner) =>
    `<svg width="${r1(cw)}" height="${r1(ch)}" viewBox="0 0 ${r1(cw)} ${r1(ch)}">${D.length ? `<defs>${D.join('')}</defs>` : ''}${inner}</svg>`;
  function clipRect(D, x, y, w, h) {
    const id = Kit.uid('clip');
    D.push(`<clipPath id="${id}"><rect x="${r1(x)}" y="${r1(y)}" width="${r1(Math.max(0, w))}" height="${r1(Math.max(0, h))}"/></clipPath>`);
    return `clip-path="url(#${id})"`;
  }
  function clipD(D, d) {
    const id = Kit.uid('clip');
    D.push(`<clipPath id="${id}"><path d="${d}"/></clipPath>`);
    return `clip-path="url(#${id})"`;
  }
  const dot = (x, y, color = c.accent) =>
    `<circle cx="${r1(x)}" cy="${r1(y)}" r="8" style="fill:${mix(color, 22)}"/><circle cx="${r1(x)}" cy="${r1(y)}" r="4" style="fill:${color}"/>`;
  const guide = (x, y1, y2, color = c.accent) =>
    `<line x1="${r1(x)}" x2="${r1(x)}" y1="${r1(y1)}" y2="${r1(y2)}" style="stroke:${color};stroke-width:1;stroke-dasharray:2 3"/>`;
  const label = (x, y, text, { anchor = 'start', color = c.secondary, weight = 400 } = {}) =>
    `<text x="${r1(x)}" y="${r1(y)}" text-anchor="${anchor}" font-size="12" style="fill:${color};font-weight:${weight}">${text}</text>`;

  /* План ровным темпом: от нуля в начале года до 700 в конце */
  function paceLine(F, { text = true } = {}) {
    const y2 = F.y(PLAN);
    return `<line x1="0" y1="${r1(F.y(0))}" x2="${r1(F.cw)}" y2="${r1(y2)}" style="stroke:${c.ink};stroke-width:1.4;stroke-dasharray:3 4"/>
      <circle cx="${r1(F.cw)}" cy="${r1(y2)}" r="3" style="fill:${c.ink}"/>${text ? label(F.cw, y2 - 8, `План ${fmt(PLAN)}`, { anchor: 'end' }) : ''}`;
  }
  /* План уровнем, как у столбцов «Фокус» */
  function levelLine(F, v, text) {
    const y = F.y(v);
    return `<line x1="0" x2="${r1(F.cw)}" y1="${r1(y)}" y2="${r1(y)}" style="stroke:${c.ink};stroke-width:1.4;stroke-dasharray:3 4"/>
      <circle cx="${r1(F.cw)}" cy="${r1(y)}" r="3" style="fill:${c.ink}"/>${label(0, y - 6, text)}`;
  }
  /* Декабрь штриховкой: сколько нужно добрать до плана */
  const futureHatch = (F, now, gx = 0) => {
    const x = F.xe(CUR) + gx;
    return `<path d="M${r1(x)},${r1(F.base)}L${r1(x)},${r1(F.y(now))}L${r1(F.cw)},${r1(F.y(PLAN))}L${r1(F.cw)},${r1(F.base)}Z" style="fill:${Kit.hatch.gray}"/>`;
  };
  /* Месяцы под графиком: выбранный на плашке, текущий жирным, будущее бледным */
  function monthsRow(F, sel) {
    const every = F.slot >= 34 ? 1 : 2;
    let s = '';
    for (let i = 0; i < N; i++) {
      const on = i === sel;
      if (!on && (i % every !== 0 || (sel != null && Math.abs(i - sel) < every))) continue;
      const x = clamp(F.xc(i), 17, F.cw - 17);
      const color = on ? c.accentText : i > CUR ? c.tertiary : i === CUR ? c.ink : c.secondary;
      if (on) s += `<rect x="${r1(x - 17)}" y="${r1(F.base + 4)}" width="34" height="18" rx="8" style="fill:${mix(c.accent, 12)}"/>`;
      s += label(x, F.base + 17, data.months[i], { anchor: 'middle', color, weight: on || i === CUR ? 600 : 400 });
    }
    return s;
  }
  const hits = (F, max = CUR) =>
    Array.from({ length: max + 1 }, (_, i) => `<rect data-i="${i}" x="${r1(F.xs(i))}" y="0" width="${r1(F.slot)}" height="${r1(F.ch)}" style="fill:transparent"/>`).join('');

  /* =====================================================================
     Раздел 1. Цвет только у главного
     ===================================================================== */
  function vSlices(ctx) {
    const M = model(ctx);
    const sel = selOf(ctx);
    const chart = (cw, ch) => {
      const F = frame(cw, ch, Math.max(PLAN, M.now) * 1.02);
      const D = [];
      const d = areaD(cumPts(F, M.cum, CUR), smoothOf(ctx), F.base);
      const g = 2;
      const rest = Kit.uid('clip');
      let rects = '';
      for (let i = 0; i <= CUR; i++) if (i !== sel) rects += `<rect x="${r1(F.xs(i) + g / 2)}" y="0" width="${r1(F.slot - g)}" height="${r1(ch)}"/>`;
      D.push(`<clipPath id="${rest}">${rects}</clipPath>`);
      const one = clipRect(D, F.xs(sel) + g / 2, 0, F.slot - g, ch);
      return svg(cw, ch, D, `<path d="${d}" clip-path="url(#${rest})" style="fill:${soft(ctx, c.gray, 30, F, D)}"/>
        <path d="${d}" ${one} style="fill:${c.accent}"/>
        ${futureHatch(F, M.now, g / 2)}${paceLine(F)}${monthsRow(F, sel)}${hits(F)}`);
    };
    return layout(ctx, {
      title: data.effect.title,
      short: 'Эффект',
      chart,
      num: fmt(M.cum[sel]),
      capS: capS(M, sel),
      side: sideStd(M, sel, `<div class="kit-cap small">+${fmt(M.month[sel])} за${NB}месяц</div>`),
    });
  }

  function vProgress(ctx) {
    const M = model(ctx);
    const sel = selOf(ctx);
    const chart = (cw, ch) => {
      const F = frame(cw, ch, Math.max(PLAN, M.now) * 1.02);
      const D = [];
      const pts = cumPts(F, M.cum, CUR);
      const sm = smoothOf(ctx);
      const a = areaD(pts, sm, F.base);
      const l = curve(pts, sm);
      const xs = F.xe(sel);
      const y = F.y(M.cum[sel]);
      const L = clipRect(D, -10, -10, xs + 10, ch + 20);
      const R = clipRect(D, xs, -10, cw, ch + 20);
      return svg(cw, ch, D, `<path d="${a}" ${R} style="fill:${soft(ctx, c.gray, 22, F, D)}"/>
        <path d="${l}" ${R} style="${stroke(ctx, c.gray)}"/>
        <path d="${a}" ${L} style="fill:${soft(ctx, c.accent, 28, F, D)}"/>
        <path d="${l}" ${L} style="${stroke(ctx, c.accent)}"/>
        ${futureHatch(F, M.now)}${paceLine(F)}${guide(xs, y, F.base)}${dot(xs, y)}${monthsRow(F, sel)}${hits(F)}`);
    };
    return layout(ctx, { title: data.effect.title, short: 'Эффект', chart, num: fmt(M.cum[sel]), capS: capS(M, sel), side: sideStd(M, sel) });
  }

  /* =====================================================================
     Раздел 2. Ответ на вопрос «успеваем ли»
     ===================================================================== */
  function vGap(ctx) {
    const M = model(ctx);
    const sel = selOf(ctx);
    const g = M.cum.slice(0, CUR + 1).map((v, i) => v - M.pace[i]);
    const gs = Math.round(g[sel]);
    const word = (long) =>
      gs === 0
        ? `<span class="kit-acc">идём по${NB}плану</span>`
        : `<span class="${gs > 0 ? 'kit-pos' : 'kit-neg'}">${gs > 0 ? 'опережаем план' : 'отстаём от плана'}${long ? ' на' + NB + fmt(Math.abs(gs)) + NB + UNIT : ''}</span>`;
    const chart = (cw, ch) => {
      const lo = Math.min(0, ...g);
      const hi = Math.max(0, ...g);
      const pad = (hi - lo) * 0.18 + 2;
      const F = frame(cw, ch, hi + pad, { yMin: lo - pad, top: 10 });
      const D = [];
      const pts = [[0, F.y(0)], ...g.map((v, i) => [F.xe(i), F.y(v)])];
      const sm = smoothOf(ctx);
      const z = F.y(0);
      const a = areaD(pts, sm, z);
      const l = curve(pts, sm);
      const up = clipRect(D, -10, -10, cw + 20, z + 10);
      const dn = clipRect(D, -10, z, cw + 20, ch);
      const x = F.xe(sel);
      const y = F.y(g[sel]);
      const col = g[sel] >= 0 ? GREEN : RED;
      const early = g[0] + g[1] + g[2];
      return svg(cw, ch, D, `<path d="${a}" ${up} style="fill:${soft(ctx, GREEN, 24, F, D, { flat: true })}"/>
        <path d="${a}" ${dn} style="fill:${soft(ctx, RED, 20, F, D, { flat: true })}"/>
        <line x1="0" x2="${r1(cw)}" y1="${r1(z)}" y2="${r1(z)}" style="stroke:${c.ink};stroke-width:1.4;stroke-dasharray:3 4"/>
        ${label(0, early >= 0 ? z + 15 : z - 6, 'По плану')}
        <path d="${l}" ${up} style="${stroke(ctx, GREEN)}"/><path d="${l}" ${dn} style="${stroke(ctx, RED)}"/>
        <line x1="${r1(x)}" x2="${r1(x)}" y1="${r1(y)}" y2="${r1(z)}" style="stroke:${col};stroke-width:2"/>
        ${dot(x, y, col)}${monthsRow(F, sel)}${hits(F)}`);
    };
    return layout(ctx, {
      title: 'Эффект к плану',
      short: 'Эффект к плану',
      chip: '2026',
      chart,
      num: signed(gs),
      capS: `${FULL[sel]} · ${word(false)}`,
      side: `<div class="kit-cap">${FULL[sel]} ${data.year}</div>${big(signed(gs), UNIT, 40)}
        <div class="kit-cap">${word(false)}</div>
        <div class="kit-cap small">накоплено ${fmt(M.cum[sel])} из${NB}${fmt(PLAN)}</div>`,
    });
  }

  /* Прогноз, сделанный в выбранном месяце: средний темп трёх последних месяцев, конус от худшего до лучшего месяца за полгода */
  function forecastAt(M, s) {
    const now = M.cum[s];
    const left = N - 1 - s;
    const back = M.month.slice(Math.max(0, s - 2), s + 1);
    const wide = M.month.slice(Math.max(0, s - 5), s + 1);
    const avg = back.reduce((a, b) => a + b, 0) / back.length;
    return { now, left, avg, fc: now + avg * left, lo: now + Math.min(...wide) * left, hi: now + Math.max(...wide) * left };
  }
  function vForecast(ctx) {
    const M = model(ctx);
    const sel = selOf(ctx);
    const P = forecastAt(M, sel);
    const fc = Math.round(P.fc);
    const top = Math.max(PLAN, ...M.cum.slice(0, CUR + 1).map((_, s) => forecastAt(M, s).hi));
    const chart = (cw, ch) => {
      const F = frame(cw, ch, top * 1.03, { top: 18 });
      const D = [];
      const pts = cumPts(F, M.cum, CUR);
      const sm = smoothOf(ctx);
      const a = areaD(pts, sm, F.base);
      const l = curve(pts, sm);
      const x0 = F.xe(sel);
      const y0 = F.y(P.now);
      const L = clipRect(D, -10, -10, x0 + 10, ch + 20);
      const R = clipRect(D, x0, -10, cw, ch + 20);
      const yf = F.y(P.fc);
      return svg(cw, ch, D, `<path d="${l}" ${R} style="${stroke(ctx, c.gray, 0.75)}"/>
        <path d="${a}" ${L} style="fill:${soft(ctx, c.accent, 26, F, D)}"/>
        <path d="${l}" ${L} style="${stroke(ctx, c.accent)}"/>
        ${P.left ? `<path d="M${r1(x0)},${r1(y0)}L${r1(cw)},${r1(F.y(P.hi))}L${r1(cw)},${r1(F.y(P.lo))}Z" style="fill:${mix(c.accent, 10)}"/><path d="M${r1(x0)},${r1(y0)}L${r1(cw)},${r1(F.y(P.hi))}L${r1(cw)},${r1(F.y(P.lo))}Z" style="fill:${Kit.hatch.accent}"/>` : ''}
        <line x1="${r1(x0)}" y1="${r1(y0)}" x2="${r1(cw)}" y2="${r1(yf)}" style="${stroke(ctx, c.accent)};stroke-dasharray:3 4;stroke-linecap:butt"/>
        ${levelLine(F, PLAN, `План ${fmt(PLAN)}`)}<circle cx="${r1(x0)}" cy="${r1(y0)}" r="3.5" style="fill:${c.accent}"/>
        ${dot(cw, yf)}${monthsRow(F, sel)}${hits(F)}`);
    };
    const cls = fc >= PLAN ? 'kit-pos' : 'kit-neg';
    const need = Math.max(0, Math.round((PLAN - P.now) / Math.max(1, P.left)));
    return layout(ctx, {
      title: 'Финансовый эффект',
      short: 'Эффект',
      chart,
      num: fmt(fc),
      capS: `Прогноз · <span class="${cls}">${pct(donePct(fc))} плана</span>`,
      side: `<div class="kit-cap">Прогноз в${NB}${PREP[sel]}</div>${big(fmt(fc), UNIT, 40)}
        <div class="kit-cap"><span class="${cls}">${pct(donePct(fc))} плана</span></div>
        <div class="kit-cap small">${nb(`нужно ${fmt(need)} в месяц, выходит ${fmt(Math.round(P.avg))}`)}</div>`,
    });
  }

  /* Исполнение плана к выбранному месяцу в процентах, коридор ±5% */
  function vCorridor(ctx) {
    const M = model(ctx);
    const sel = selOf(ctx);
    const k = 5;
    const r = M.cum.slice(0, CUR + 1).map((v, i) => (v / M.pace[i]) * 100);
    const rs = r[sel];
    const where = rs > 100 + k ? ['kit-pos', 'выше коридора'] : rs < 100 - k ? ['kit-neg', 'ниже коридора'] : ['kit-acc', 'в коридоре'];
    const chart = (cw, ch) => {
      const lo = Math.min(100 - k, ...r) - 2;
      const hi = Math.max(100 + k, ...r) + 2;
      const F = frame(cw, ch, hi, { yMin: lo, top: 8 });
      const D = [];
      const yu = F.y(100 + k);
      const yl = F.y(100 - k);
      const above = clipRect(D, -10, -10, cw + 20, yu + 10);
      const below = clipRect(D, -10, yl, cw + 20, ch);
      const pts = r.map((v, i) => [F.xe(i), F.y(v)]);
      const l = curve(pts, smoothOf(ctx));
      const x = F.xe(sel);
      const y = F.y(rs);
      const col = where[0] === 'kit-pos' ? GREEN : where[0] === 'kit-neg' ? RED : c.accent;
      const early = r[0] + r[1] + r[2] >= 300;
      return svg(cw, ch, D, `<rect x="0" y="${r1(yu)}" width="${r1(cw)}" height="${r1(yl - yu)}" rx="${r1(Math.min(8, (yl - yu) / 2) * ctx.v.round)}" style="fill:${soft(ctx, c.gray, 30, F, D, { flat: true })}"/>
        <line x1="0" x2="${r1(cw)}" y1="${r1(F.y(100))}" y2="${r1(F.y(100))}" style="stroke:${c.ink};stroke-width:1.4;stroke-dasharray:3 4"/>
        ${label(0, early ? yl + 14 : yu - 6, 'План ±5%')}
        <path d="${l}" style="${stroke(ctx, c.accent)}"/>
        <path d="${l}" ${above} style="${stroke(ctx, GREEN)}"/><path d="${l}" ${below} style="${stroke(ctx, RED)}"/>
        ${dot(x, y, col)}${monthsRow(F, sel)}${hits(F)}`);
    };
    return layout(ctx, {
      title: 'Исполнение плана',
      short: 'Эффект к плану',
      chart,
      num: pct(Math.round(rs)),
      unit: 'плана',
      capS: `${FULL[sel]} · <span class="${where[0]}">${where[1]}</span>`,
      side: `<div class="kit-cap">${FULL[sel]} ${data.year}</div>${big(pct(Math.round(rs)), 'плана', 40)}
        <div class="kit-cap"><span class="${where[0]}">${where[1]}</span></div>
        <div class="kit-cap small">${nb(`факт ${fmt(M.cum[sel])}, план ${fmt(Math.round(M.pace[sel]))}`)}</div>`,
    });
  }

  function vBurn(ctx) {
    const M = model(ctx);
    const sel = selOf(ctx);
    const rem = M.cum.map((v) => (v == null ? null : Math.max(0, PLAN - v)));
    const chart = (cw, ch) => {
      const F = frame(cw, ch, PLAN * 1.02, { top: 22 });
      const D = [];
      const pts = [[0, F.y(PLAN)], ...rem.slice(0, CUR + 1).map((v, i) => [F.xe(i), F.y(v)])];
      const sm = smoothOf(ctx);
      const x = F.xe(sel);
      const y = F.y(rem[sel]);
      const xn = F.xe(CUR);
      return svg(cw, ch, D, `<path d="${areaD(pts, sm, F.base)}" style="fill:${soft(ctx, c.accent, 24, F, D)}"/>
        <path d="${curve(pts, sm)}" style="${stroke(ctx, c.accent)}"/>
        <path d="M${r1(xn)},${r1(F.base)}L${r1(xn)},${r1(F.y(rem[CUR]))}L${r1(cw)},${r1(F.base)}Z" style="fill:${Kit.hatch.gray}"/>
        <line x1="0" y1="${r1(F.y(PLAN))}" x2="${r1(cw)}" y2="${r1(F.base)}" style="stroke:${c.ink};stroke-width:1.4;stroke-dasharray:3 4"/>
        <circle cx="0" cy="${r1(F.y(PLAN))}" r="3" style="fill:${c.ink}"/>${label(8, F.y(PLAN) - 8, `План ${fmt(PLAN)}`)}
        ${guide(x, y, F.base)}${dot(x, y)}${monthsRow(F, sel)}${hits(F)}`);
    };
    return layout(ctx, {
      title: 'Осталось до плана',
      short: 'Осталось',
      chart,
      num: fmt(rem[sel]),
      capS: capS(M, sel),
      side: `<div class="kit-cap">После ${GEN[sel]}</div>${big(fmt(rem[sel]), UNIT, 40)}
        <div class="kit-cap"><span class="kit-acc">${pct(100 - donePct(M.cum[sel]))}</span> годового плана</div>
        <div class="kit-cap small">${stat(gapOf(M, sel), true)}</div>`,
    });
  }

  /* =====================================================================
     Раздел 3. Месяцы отдельно, как у столбцов
     ===================================================================== */
  function vCols(ctx) {
    const M = model(ctx);
    const sel = selOf(ctx);
    const chart = (cw, ch) => {
      const F = frame(cw, ch, Math.max(PLAN, M.now) * 1.02);
      const colW = Math.min(28, F.slot * 0.62);
      const rx = Math.min(colW / 2, 8) * ctx.v.round;
      let s = '';
      for (let i = 0; i < N; i++) {
        const x = F.xc(i) - colW / 2;
        if (i > CUR) {
          const y = F.y(PLAN);
          s += `<rect x="${r1(x)}" y="${r1(y)}" width="${r1(colW)}" height="${r1(F.base - y)}" rx="${r1(rx)}" style="fill:${Kit.hatch.gray}"/>`;
          continue;
        }
        const y = F.y(M.cum[i]);
        if (i !== sel) {
          s += `<rect x="${r1(x)}" y="${r1(y)}" width="${r1(colW)}" height="${r1(F.base - y)}" rx="${r1(rx)}" style="fill:${c.track}"/>`;
          continue;
        }
        const yi = F.y(M.cum[i] - M.month[i]);
        s += `<rect x="${r1(x)}" y="${r1(y)}" width="${r1(colW)}" height="${r1(F.base - y)}" rx="${r1(rx)}" style="fill:${mix(c.accent, 28)}"/>
          <path d="${topRounded(x, y, colW, yi - y, rx)}" style="fill:${c.accent}"/>`;
      }
      const pp = M.pace.map((q, i) => `${r1(F.xc(i))},${r1(F.y(q))}`).join(' ');
      const ye = F.y(PLAN);
      s += `<polyline points="${pp}" style="fill:none;stroke:${c.ink};stroke-width:1.4;stroke-dasharray:3 4"/>
        <circle cx="${r1(F.xc(N - 1))}" cy="${r1(ye)}" r="3" style="fill:${c.ink}"/>${label(cw, ye - 8, `План ${fmt(PLAN)}`, { anchor: 'end' })}`;
      return svg(cw, ch, [], s + monthsRow(F, sel) + hits(F));
    };
    return layout(ctx, {
      title: data.effect.title,
      short: 'Эффект',
      chart,
      num: fmt(M.cum[sel]),
      capS: capS(M, sel),
      side: sideStd(M, sel, `<div class="kit-cap small">+${fmt(M.month[sel])} за${NB}месяц</div>`),
    });
  }

  function vSteps(ctx) {
    const M = model(ctx);
    const sel = selOf(ctx);
    const chart = (cw, ch) => {
      const F = frame(cw, ch, Math.max(PLAN, M.now) * 1.02);
      const D = [];
      const r = 6 * ctx.v.round;
      const pts = [[0, F.base]];
      for (let i = 0; i <= CUR; i++) {
        const y = F.y(M.cum[i]);
        pts.push([F.xs(i), y], [F.xe(i), y]);
      }
      pts.push([F.xe(CUR), F.base]);
      const d = roundedPoly(pts, r) + 'Z';
      const one = clipRect(D, F.xs(sel), 0, F.slot, ch);
      const ye = F.y(PLAN);
      const dec = roundedPoly([[F.xe(CUR) + 2, F.base], [F.xe(CUR) + 2, ye], [cw, ye], [cw, F.base]], r) + 'Z';
      return svg(cw, ch, D, `<path d="${d}" style="fill:${soft(ctx, c.gray, 30, F, D)}"/>
        <path d="${d}" ${one} style="fill:${c.accent}"/>
        <path d="${dec}" style="fill:${Kit.hatch.gray}"/>
        ${paceLine(F)}${monthsRow(F, sel)}${hits(F)}`);
    };
    return layout(ctx, {
      title: data.effect.title,
      short: 'Эффект',
      chart,
      num: fmt(M.cum[sel]),
      capS: capS(M, sel),
      side: sideStd(M, sel, `<div class="kit-cap small">+${fmt(M.month[sel])} за${NB}месяц</div>`),
    });
  }

  function vDotArea(ctx) {
    const M = model(ctx);
    const sel = selOf(ctx);
    const rows = 10;
    const step = PLAN / rows;
    const chart = (cw, ch) => {
      const F = frame(cw, ch, PLAN, { top: 22 });
      const pitch = (F.base - F.top) / rows;
      const size = Math.max(3, Math.min(pitch, F.slot) * 0.68);
      const rx = (size / 2) * ctx.v.round;
      let s = '';
      for (let i = 0; i < N; i++) {
        const n = i > CUR ? rows : Math.round(M.cum[i] / step);
        const fill = i > CUR ? mix(c.gray, 18) : i === sel ? c.accent : mix(c.gray, clamp(70 * ctx.v.fill, 10, 70));
        for (let k = 0; k < n; k++) {
          const cy = F.base - pitch * (k + 0.5);
          s += `<rect x="${r1(F.xc(i) - size / 2)}" y="${r1(cy - size / 2)}" width="${r1(size)}" height="${r1(size)}" rx="${r1(rx)}" style="fill:${fill}"/>`;
        }
      }
      const pp = M.pace.map((q, i) => `${r1(F.xc(i))},${r1(F.y(q))}`).join(' ');
      const ye = F.y(PLAN);
      s += `<polyline points="0,${r1(F.base)} ${pp}" style="fill:none;stroke:${c.ink};stroke-width:1.4;stroke-dasharray:3 4"/>
        ${label(cw, ye - 8, `План ${fmt(PLAN)}`, { anchor: 'end' })}`;
      return svg(cw, ch, [], s + monthsRow(F, sel) + hits(F));
    };
    return layout(ctx, {
      title: data.effect.title,
      short: 'Эффект',
      chart,
      num: fmt(M.cum[sel]),
      capS: capS(M, sel),
      side: sideStd(M, sel, `<div class="kit-cap small">точка 10% плана</div>`),
    });
  }

  /* =====================================================================
     Раздел 4. Шкала к цели вместо графика
     ===================================================================== */
  function topRow(ctx, M, sel) {
    if (!ctx.wide) return `<div style="margin-top:10px">${big(fmt(M.cum[sel]), `из ${fmt(PLAN)} ${UNIT}`, 32)}</div>`;
    return `<div class="kit-row" style="margin-top:10px"><div>${big(fmt(M.cum[sel]), `из ${fmt(PLAN)} ${UNIT}`, 40)}</div>
      <div class="kit-cap" style="text-align:right;padding-bottom:4px">${FULL[sel]} ${data.year}<br>${stat(gapOf(M, sel), true)}</div></div>`;
  }
  function bottomRow(ctx, M, sel, wideText) {
    const t = ctx.wide ? wideText : capS(M, sel);
    return `<div class="kit-row"><div class="kit-cap small kit-ellipsis">${t}</div>${open()}</div>`;
  }

  function vGoalBar(ctx) {
    const M = model(ctx);
    const sel = selOf(ctx);
    const W = ctx.w - 32;
    const H = ctx.wide ? 36 : 28;
    const top = 20;
    const total = Math.max(PLAN, M.now);
    const X = (v) => (v / total) * W;
    const g = 2;
    const D = [];
    const cl = clipD(D, roundedPoly([[0, top + H / 2], [0, top], [W, top], [W, top + H], [0, top + H], [0, top + H / 2]], (H / 2) * ctx.v.round));
    let segs = '';
    let marks = '';
    let prev = 0;
    for (let i = 0; i <= CUR; i++) {
      const a = X(prev) + (i ? g / 2 : 0);
      const b = X(M.cum[i]) - g / 2;
      const fill = i === sel ? c.accent : i < sel ? mix(c.accent, 34) : c.track;
      segs += `<rect data-i="${i}" x="${r1(a)}" y="${top}" width="${r1(Math.max(1, b - a))}" height="${H}" style="fill:${fill}"/>`;
      const cx = clamp((a + b) / 2, 17, W - 17);
      const on = i === sel;
      if (on) marks += `<rect x="${r1(cx - 17)}" y="${top + H + 4}" width="34" height="18" rx="8" style="fill:${mix(c.accent, 12)}"/>`;
      if (on || (ctx.wide && Math.abs(i - sel) > 0)) {
        const color = on ? c.accentText : i === CUR ? c.ink : c.secondary;
        marks += label(cx, top + H + 17, data.months[i], { anchor: 'middle', color, weight: on || i === CUR ? 600 : 400 });
      }
      prev = M.cum[i];
    }
    const xr = X(M.now) + g / 2;
    segs += `<rect x="${r1(xr)}" y="${top}" width="${r1(Math.max(0, W - xr))}" height="${H}" style="fill:${Kit.hatch.gray}"/>`;
    const xp = clamp(X(M.pace[sel]), 1, W - 1);
    const tick = `<line x1="${r1(xp)}" x2="${r1(xp)}" y1="${top - 5}" y2="${top + H + 5}" style="stroke:${c.ink};stroke-width:1.6;stroke-linecap:round"/>`;
    const planText = label(W, top - 8, `План ${fmt(PLAN)}`, { anchor: 'end' });
    const bar = svg(W, top + H + 24, D, `<g ${cl}>${segs}</g>${tick}${planText}${marks}`);
    const left = Math.max(0, PLAN - M.cum[sel]);
    const body = `${topRow(ctx, M, sel)}<div class="kit-spacer"></div><div style="margin-bottom:8px">${bar}</div>
      ${bottomRow(ctx, M, sel, `<span class="kit-acc">${pct(donePct(M.cum[sel]))}</span> годового плана · осталось ${fmt(left)}${NB}${UNIT}`)}`;
    return card(ctx, { title: ctx.wide ? data.effect.title : 'Эффект', body });
  }

  function vDots(ctx) {
    const M = model(ctx);
    const sel = selOf(ctx);
    const total = PLAN / 10;
    const rows = 5;
    const cols = total / rows;
    const bounds = M.cum.map((v) => (v == null ? null : Math.round(v / 10)));
    const grid = (W, gap) => {
      const size = Math.floor((W - gap * (cols - 1)) / cols);
      const rx = (size / 2) * ctx.v.round;
      let s = '';
      for (let j = 0; j < total; j++) {
        const col = Math.floor(j / rows);
        const row = j % rows;
        let m = -1;
        for (let i = 0; i <= CUR; i++)
          if (j < bounds[i]) {
            m = i;
            break;
          }
        const fill = m < 0 ? c.track : m < sel ? mix(c.accent, 38) : m === sel ? c.accent : mix(c.gray, 40);
        s += `<rect ${m >= 0 ? `data-i="${m}" ` : ''}x="${col * (size + gap)}" y="${row * (size + gap)}" width="${size}" height="${size}" rx="${r1(rx)}" style="fill:${fill}"/>`;
      }
      const gw = cols * size + (cols - 1) * gap;
      const gh = rows * size + (rows - 1) * gap;
      return `<svg width="${gw}" height="${gh}" viewBox="0 0 ${gw} ${gh}">${s}</svg>`;
    };
    if (ctx.wide)
      return layout(ctx, {
        title: data.effect.title,
        chart: (cw, ch) => `<div style="height:${ch}px;display:flex;flex-direction:column;justify-content:center;gap:10px">${grid(cw, 5)}
          <div class="kit-cap small">Каждая точка 10${NB}${UNIT}, ярче вклад ${GEN[sel]}</div></div>`,
        side: sideStd(M, sel),
      });
    const body = `${topRow(ctx, M, sel)}<div class="kit-spacer"></div>
      <div style="margin-bottom:12px">${grid(ctx.w - 32, 4)}</div>${bottomRow(ctx, M, sel, '')}`;
    return card(ctx, { title: 'Эффект', body });
  }

  function vTime(ctx) {
    const M = model(ctx);
    const sel = selOf(ctx);
    const chart = (cw, ch) => {
      const H = ctx.wide ? 14 : 12;
      const rx = (H / 2) * ctx.v.round;
      const done = Math.min(1, M.cum[sel] / PLAN);
      const time = (sel + 1) / N;
      let s = '';
      let y = 14;
      s += label(0, y, 'Набрано плана') + label(cw, y, pct(Math.round(done * 100)), { anchor: 'end', color: c.accentText, weight: 600 });
      const y1 = y + 6;
      s += `<rect x="0" y="${y1}" width="${r1(cw)}" height="${H}" rx="${r1(rx)}" style="fill:${c.track}"/>
        <rect x="0" y="${y1}" width="${r1(done * cw)}" height="${H}" rx="${r1(rx)}" style="fill:${c.accent}"/>`;
      y = y1 + H + 22;
      s += label(0, y, 'Прошло года') + label(cw, y, pct(Math.round(time * 100)), { anchor: 'end', color: c.ink, weight: 600 });
      const y2 = y + 6;
      const g = 2;
      const sw = cw / N;
      let marks = '';
      for (let i = 0; i < N; i++) {
        const x = sw * i + (i ? g / 2 : 0);
        const w = sw - (i ? g / 2 : 0) - (i < N - 1 ? g / 2 : 0);
        const fill = i > CUR ? Kit.hatch.gray : i < sel ? mix(c.gray, 45) : i === sel ? c.gray : c.track;
        const rr = Math.min(rx, w / 2);
        s += `<rect ${i <= CUR ? `data-i="${i}" ` : ''}x="${r1(x)}" y="${y2}" width="${r1(w)}" height="${H}" rx="${r1(rr)}" style="fill:${fill}"/>`;
        if (i === sel) {
          const cx = clamp(sw * (i + 0.5), 17, cw - 17);
          marks += `<rect x="${r1(cx - 17)}" y="${y2 + H + 4}" width="34" height="18" rx="8" style="fill:${mix(c.accent, 12)}"/>${label(cx, y2 + H + 17, data.months[i], { anchor: 'middle', color: c.accentText, weight: 600 })}`;
        }
      }
      const xt = clamp(time * cw, 1, cw - 1);
      for (const yy of [y1, y2]) s += `<line x1="${r1(xt)}" x2="${r1(xt)}" y1="${yy - 4}" y2="${yy + H + 4}" style="stroke:${c.ink};stroke-width:1.6;stroke-linecap:round"/>`;
      return `<div style="height:${ch}px;display:flex;align-items:center">${svg(cw, y2 + H + 24, [], s + marks)}</div>`;
    };
    return layout(ctx, { title: data.effect.title, short: 'Эффект', chart, num: fmt(M.cum[sel]), capS: capS(M, sel), side: sideStd(M, sel) });
  }

  /* =====================================================================
     Раздел 5. Число главное
     ===================================================================== */
  function vBg(ctx) {
    const M = model(ctx);
    const sel = selOf(ctx);
    const W = ctx.w - 32;
    const H = ctx.h - 32 - 28;
    const F = frame(W, H, Math.max(PLAN, M.now) / 0.6, { top: 0, labelH: 0 });
    const D = [];
    const pts = cumPts(F, M.cum, CUR);
    const sm = smoothOf(ctx);
    const x = F.xe(sel);
    const y = F.y(M.cum[sel]);
    const art = svg(W, H, D, `<path d="${areaD(pts, sm, F.base)}" style="fill:${soft(ctx, c.accent, 22, F, D)}"/>
      <path d="${curve(pts, sm)}" style="${stroke(ctx, c.accent)}"/>
      <line x1="0" y1="${r1(F.base)}" x2="${r1(W)}" y2="${r1(F.y(PLAN))}" style="stroke:${c.ink};stroke-width:1.2;stroke-dasharray:3 4;opacity:.5"/>
      ${dot(x, y)}${hits(F)}`);
    const body = `<div style="position:relative;flex:1;min-height:0;margin-top:8px">
        <div style="position:absolute;inset:0">${art}</div>
        <div style="position:relative;height:100%;display:flex;flex-direction:column;pointer-events:none">
          ${big(fmt(M.cum[sel]), UNIT, ctx.wide ? 48 : 40)}
          <div class="kit-cap small">${FULL[sel]} · ${stat(gapOf(M, sel), ctx.wide)}</div>
          <div class="kit-cap small"><span class="kit-acc">${pct(donePct(M.cum[sel]))}</span> годового плана</div>
          <div class="kit-spacer"></div>
          <div style="align-self:flex-end;pointer-events:auto">${open()}</div>
        </div></div>`;
    return card(ctx, { title: ctx.wide ? data.effect.title : 'Эффект', body });
  }

  function vEnd(ctx) {
    const M = model(ctx);
    const sel = selOf(ctx);
    const cw = ctx.w - 32;
    const ch = ctx.h - 32 - 28 - 44;
    const F = frame(cw, ch, Math.max(PLAN, M.now), { top: 34 });
    const D = [];
    const pts = cumPts(F, M.cum, CUR);
    const sm = smoothOf(ctx);
    const x = F.xe(sel);
    const y = F.y(M.cum[sel]);
    const t = fmt(M.cum[sel]);
    const pw = t.length * 7.5 + 16;
    const px = clamp(x - pw / 2, 0, cw - pw);
    const plate = `<rect x="${r1(px)}" y="${r1(y - 34)}" width="${r1(pw)}" height="22" rx="${r1(8 * ctx.v.round)}" style="fill:${c.accent}"/>
      ${label(px + pw / 2, y - 19, t, { anchor: 'middle', color: c.onDark, weight: 600 })}`;
    const art = svg(cw, ch, D, `<path d="${areaD(pts, sm, F.base)}" style="fill:${soft(ctx, c.accent, 26, F, D)}"/>
      <path d="${curve(pts, sm)}" style="${stroke(ctx, c.accent)}"/>
      ${futureHatch(F, M.now)}${levelLine(F, PLAN, `План ${fmt(PLAN)}`)}${guide(x, y, F.base)}${dot(x, y)}${plate}${monthsRow(F, sel)}${hits(F)}`);
    const text = ctx.wide
      ? `${FULL[sel]} ${data.year} · <span class="kit-acc">${pct(donePct(M.cum[sel]))}</span> годового плана · ${stat(gapOf(M, sel), true)}`
      : `${FULL[sel]} · ${stat(gapOf(M, sel))}`;
    const body = `<div style="margin-top:8px">${art}</div><div class="kit-spacer"></div>
      <div class="kit-row"><div class="kit-cap small kit-ellipsis" style="padding-bottom:6px">${text}</div>${open()}</div>`;
    return card(ctx, { title: ctx.wide ? 'Финансовый эффект, млн ₽' : 'Эффект, млн ₽', body });
  }

  /* =====================================================================
     Раздел 6. Сравнение
     ===================================================================== */
  function vYears(ctx) {
    const M = model(ctx);
    const sel = selOf(ctx);
    const L = M.last;
    const diff = M.cum[sel] - L[sel];
    const dCls = diff >= 0 ? 'kit-pos' : 'kit-neg';
    const chart = (cw, ch) => {
      const F = frame(cw, ch, Math.max(L[N - 1], M.now) * 1.04, { top: 20 });
      const D = [];
      const sm = smoothOf(ctx);
      const p25 = cumPts(F, L, N - 1);
      const p26 = cumPts(F, M.cum, CUR);
      const x = F.xe(sel);
      const y6 = F.y(M.cum[sel]);
      const y5 = F.y(L[sel]);
      const col = diff >= 0 ? GREEN : RED;
      return svg(cw, ch, D, `<path d="${areaD(p26, sm, F.base)}" style="fill:${soft(ctx, c.accent, 24, F, D)}"/>
        <path d="${curve(p25, sm)}" style="${stroke(ctx, c.gray, 0.85)}"/>
        <path d="${curve(p26, sm)}" style="${stroke(ctx, c.accent)}"/>
        ${M.cum[6] >= L[6] ? label(F.xe(6) + 2, F.y(L[6]) + 18, '2025') : label(F.xe(6) - 2, F.y(L[6]) - 8, '2025', { anchor: 'end' })}
        <line x1="${r1(x)}" x2="${r1(x)}" y1="${r1(y5)}" y2="${r1(y6)}" style="stroke:${col};stroke-width:2"/>
        <circle cx="${r1(x)}" cy="${r1(y5)}" r="3.5" style="fill:${c.gray}"/>${dot(x, y6)}${monthsRow(F, sel)}${hits(F)}`);
    };
    return layout(ctx, {
      title: data.effect.title,
      short: 'Эффект',
      chart,
      num: fmt(M.cum[sel]),
      capS: `${FULL[sel]} · <span class="${dCls}">${signed(diff)} к${NB}2025</span>`,
      side: `<div class="kit-cap">${FULL[sel]} ${data.year}</div>${big(fmt(M.cum[sel]), UNIT, 40)}
        <div class="kit-cap"><span class="${dCls}">${signed(diff)}${NB}${UNIT}</span> к${NB}2025</div>
        <div class="kit-cap small">в 2025 к${NB}${GEN[sel]} ${fmt(L[sel])}</div>`,
    });
  }

  function vBand(ctx) {
    const s = data.sales;
    const fact = ctx.v.data === 'lag' ? s.fact.map((v) => (v == null ? null : Math.round(v * 0.9))) : s.fact;
    const sel = selOf(ctx);
    const f = fact[sel];
    const p = s.plan[sel];
    const done = Math.round((f / p) * 100);
    const cls = done >= 100 ? 'kit-pos' : 'kit-neg';
    const chart = (cw, ch) => {
      const vals = [...fact.filter((v) => v != null), ...s.plan];
      const lo = Math.min(...vals);
      const hi = Math.max(...vals);
      const pad = (hi - lo) * 0.2;
      const F = frame(cw, ch, hi + pad, { yMin: lo - pad * 1.6, top: 10 });
      const D = [];
      const sm = smoothOf(ctx);
      const fp = fact.slice(0, CUR + 1).map((v, i) => [F.xc(i), F.y(v)]);
      const pp = s.plan.map((v, i) => [F.xc(i), F.y(v)]);
      const pc = pp.slice(0, CUR + 1);
      const band = bandD(fp, pc, sm);
      const x0 = r1(F.xc(0));
      const xn = r1(F.xc(CUR));
      const above = clipD(D, curve(pc, sm) + `L${xn},-10L${x0},-10Z`);
      const below = clipD(D, curve(pc, sm) + `L${xn},${r1(ch + 10)}L${x0},${r1(ch + 10)}Z`);
      const x = F.xc(sel);
      const y = F.y(f);
      return svg(cw, ch, D, `<path d="${band}" ${above} style="fill:${soft(ctx, GREEN, 30, F, D, { flat: true })}"/>
        <path d="${band}" ${below} style="fill:${soft(ctx, RED, 26, F, D, { flat: true })}"/>
        <path d="${curve(pp, sm)}" style="fill:none;stroke:${c.ink};stroke-width:1.4;stroke-dasharray:3 4"/>
        ${label(0, F.y(s.plan[0]) - 10, 'План')}
        <path d="${curve(fp, sm)}" style="${stroke(ctx, c.accent)}"/>
        ${guide(x, y, F.base)}${dot(x, y)}${monthsRow(F, sel)}${hits(F)}`);
    };
    return layout(ctx, {
      title: s.title,
      chart,
      num: fmt(f),
      capS: `${FULL[sel]} · <span class="${cls}">${pct(done)} плана</span>`,
      side: `<div class="kit-cap">${FULL[sel]} ${data.year}</div>${big(fmt(f), UNIT, 40)}
        <div class="kit-cap"><span class="${cls}">${pct(done)} плана</span></div>
        <div class="kit-cap small">${signed(f - p)} ${UNIT} к${NB}плану</div>`,
    });
  }

  /* =====================================================================
     Раздел 7. Состав
     ===================================================================== */
  const layerFill = (ctx, k, sel) => (k === sel ? c.accent : mix(c.gray, clamp((k % 2 ? 44 : 26) * ctx.v.fill * 2, 8, 80)));
  function sourceList(values, sel, fmtv) {
    return values
      .map(
        (v, k) => `<div data-i="${k}" class="kit-cap small" style="display:flex;justify-content:space-between;gap:8px;${k === sel ? 'color:var(--text-accent);font-weight:600' : ''}">
        <span class="kit-ellipsis">${SOURCES[k]}</span><span>${fmtv(v)}</span></div>`,
      )
      .join('');
  }

  function vStack(ctx) {
    const M = model(ctx);
    const sel = clamp(ctx.sel ?? 2, 0, 2);
    const layers = [0, 1, 2].map((k) => cumOf(M.src.map((s) => (s == null ? null : s[k]))));
    const vals = layers.map((l) => l[CUR]);
    const total = vals.reduce((a, b) => a + b, 0);
    const sh = Kit.shares(vals);
    const chart = (cw, ch) => {
      const F = frame(cw, ch, Math.max(PLAN, M.now) * 1.02);
      const D = [];
      const sm = smoothOf(ctx);
      const bounds = [Array(CUR + 1).fill(0)];
      for (let k = 0; k < 3; k++) bounds.push(bounds[k].map((b, i) => b + layers[k][i]));
      const pts = bounds.map((b) => [[0, F.y(0)], ...b.map((v, i) => [F.xe(i), F.y(v)])]);
      let s = '';
      for (let k = 0; k < 3; k++)
        s += `<path data-i="${k}" d="${bandD(pts[k + 1], pts[k], sm)}" style="fill:${layerFill(ctx, k, sel)};stroke:${c.surface};stroke-width:1.5;stroke-linejoin:round"/>`;
      return svg(cw, ch, D, s + futureHatch(F, M.now, 2) + paceLine(F) + monthsRow(F, null));
    };
    const head = (big) => `<div class="kit-cap kit-ellipsis">${SOURCES[sel]}</div>${big}
      <div class="kit-cap"><span class="kit-acc">${pct(sh[sel])}</span> эффекта</div>`;
    return layout(ctx, {
      title: 'Эффект по статьям',
      short: 'Эффект',
      chart,
      num: fmt(vals[sel]),
      capS: `${SOURCES[sel]} · ${pct(sh[sel])}`,
      side: head(big(fmt(vals[sel]), UNIT, 40)) + `<div style="margin-top:8px">${sourceList(vals, sel, fmt)}</div>`,
      sideTall: `<div style="display:flex;gap:32px;align-items:flex-end"><div style="min-width:150px">${head(big(fmt(vals[sel]), UNIT, 40))}</div>
        <div style="width:180px">${sourceList(vals, sel, fmt)}<div class="kit-cap small" style="display:flex;justify-content:space-between;padding-top:2px"><span>Всего</span><span>${fmt(total)}</span></div></div></div>`,
      sideH: 120,
    });
  }

  function vShare(ctx) {
    const M = model(ctx);
    const sel = clamp(ctx.sel ?? 2, 0, 2);
    const shares = M.src.slice(0, CUR + 1).map((s) => Kit.shares(s));
    const first = shares[0][sel];
    const last = shares[CUR][sel];
    const chart = (cw, ch) => {
      const F = frame(cw, ch, 100, { top: 0 });
      const D = [];
      const sm = smoothOf(ctx);
      const bounds = [Array(CUR + 1).fill(0)];
      for (let k = 0; k < 3; k++) bounds.push(bounds[k].map((b, i) => b + (M.src[i][k] / M.month[i]) * 100));
      const xe = F.xe(CUR);
      const pts = bounds.map((b) => [[0, F.y(b[0])], ...b.map((v, i) => [F.xc(i), F.y(v)]), [xe, F.y(b[CUR])]]);
      let s = '';
      for (let k = 0; k < 3; k++)
        s += `<path data-i="${k}" d="${bandD(pts[k + 1], pts[k], sm)}" style="fill:${layerFill(ctx, k, sel)};stroke:${c.surface};stroke-width:1.5;stroke-linejoin:round"/>`;
      const mid = (i) => F.y((bounds[sel][i] + bounds[sel + 1][i]) / 2) + 4;
      const thick = (i) => F.y(bounds[sel][i]) - F.y(bounds[sel + 1][i]);
      if (thick(0) >= 16) s += label(6, mid(0), pct(first), { color: c.onDark, weight: 600 });
      if (thick(CUR) >= 16) s += label(xe - 6, mid(CUR), pct(last), { anchor: 'end', color: c.onDark, weight: 600 });
      s += `<rect x="${r1(xe + 2)}" y="${r1(F.top)}" width="${r1(cw - xe - 2)}" height="${r1(F.base - F.top)}" rx="${r1(4 * ctx.v.round)}" style="fill:${Kit.hatch.gray}"/>`;
      return svg(cw, ch, D, s + monthsRow(F, null));
    };
    const vals = shares[CUR];
    return layout(ctx, {
      title: 'Доли статей эффекта',
      short: 'Доли эффекта',
      chart,
      num: pct(last),
      unit: 'в ноябре',
      capS: `${SOURCES[sel]} · было ${pct(first)}`,
      side: `<div class="kit-cap kit-ellipsis">${SOURCES[sel]}</div>${big(pct(last), 'в ноябре', 40)}
        <div class="kit-cap">в январе ${pct(first)}</div><div style="margin-top:8px">${sourceList(vals, sel, pct)}</div>`,
    });
  }

  /* =====================================================================
     Страница
     ===================================================================== */
  Kit.page({
    id: 'oblast',
    title: 'Область',
    lead: nb(
      'Оставлены варианты, отмеченные 29.11, и доработаны по её комментариям. Отклонение от плана: опережаем или отстаём. Наведите на месяц, щелчок закрепляет выбор',
    ),
    /* отметки 29.11, остальные 16 вариантов остаются в коде.
       Переключатели «Заливка тает книзу» (fade) и «Скругление» (round, 0-1) убраны: на двух оставленных они не действуют.
       Если вернуть скрытые варианты, вернуть и их */
    chosen: ['pace-gap', 'gap-band'],
    controls: [
      { id: 'data', label: 'Данные', type: 'seg', options: [['ok', 'Успеваем'], ['lag', 'Отстаём']], value: 'ok' },
      { id: 'curve', label: 'Линия', type: 'seg', options: [['smooth', 'Плавная'], ['straight', 'Ломаная']], value: 'smooth' },
      { id: 'line', label: 'Толщина линии', type: 'range', min: 1, max: 4, step: 0.5, value: 2, unit: 'px' },
      { id: 'fill', label: 'Плотность заливки', type: 'range', min: 0.1, max: 1, step: 0.05, value: 0.5, unit: '%' },
    ],
    sections: [
      {
        id: 'focus',
        title: 'Цвет только у главного',
        note: nb('Как у столбцов «Фокус»: всё серое, выбранный месяц цветом, план пунктиром, декабрь штриховкой, накопленное крупно. Две линии на сетке и жёлтый план больше не нужны'),
        variants: [
          {
            id: 'slices',
            name: 'Фокус-область',
            why: 'Область разрезана на месяцы, выбранный цветом: видно и накопленное, и вклад месяца. Ближе всего к «Фокусу»',
            from: 'столбцы «Фокус», выбор 25-27.11. Нафлик: серый для всего, цвет для главного',
            recharts: 'средне: Area серым, поверх та же Area цветом с clipPath по ширине месяца, зазоры clipPath из полос',
            defaultSel: CUR,
            slots: S3,
            render: vSlices,
          },
          {
            id: 'progress',
            name: 'Цвет до выбранного месяца',
            why: 'До выбранного месяца область цветом, после серая. Здесь заранее выбран август, чтобы был виден серый хвост',
            from: 'пример с двумя рядами 27.11: после выбранного дня всё серое. Серый хвост уже есть в ветке линии',
            recharts: 'легко: Area с linearGradient, у которого жёсткая смена цвета на выбранном месяце',
            defaultSel: 7,
            slots: S2,
            render: vProgress,
          },
        ],
      },
      {
        id: 'answer',
        title: 'Ответ на вопрос «успеваем ли»',
        note: nb('Не только сколько набрали, но и хватит ли до плана: разница с ровным темпом, прогноз, коридор допуска, остаток'),
        variants: [
          {
            id: 'pace-gap',
            name: 'Отклонение от темпа',
            why: 'Вместо двух линий сама разница с планом. Выше нуля зелёным, ниже красным: видно, где отставали и когда догнали',
            from: 'FT Visual Vocabulary, раздел «Отклонение»',
            recharts: 'легко: Area от нуля, цвет по знаку градиентом с границей на нуле, как в примере Recharts',
            defaultSel: CUR,
            slots: S3,
            render: vGap,
          },
          {
            id: 'forecast',
            name: 'Прогноз конусом',
            why: 'Прогноз до декабря штриховым конусом, от худшего месяца до лучшего. Наведите на июль: казалось, не успеем',
            from: 'Клаус Уилке, «Основы визуализации данных»: неопределённость полосой',
            recharts: 'средне: Area диапазоном [мин, макс] для конуса, пунктирная Line прогноза, ReferenceLine плана',
            defaultSel: CUR,
            slots: S2,
            render: vForecast,
          },
          {
            id: 'corridor',
            name: 'Коридор плана',
            why: 'Исполнение плана к месяцу в процентах, план полосой ±5%. Мелкие отклонения не пугают, выход окрашен',
            from: 'контрольные карты, допуск вокруг цели. UNHCR: выделять только то, что требует внимания',
            recharts: 'легко: ReferenceArea для коридора, Line исполнения, цвет вне коридора градиентом по высоте',
            defaultSel: CUR,
            slots: S2,
            render: vCorridor,
          },
          {
            id: 'burn',
            name: 'Сколько осталось',
            why: 'Обратный отсчёт: остаток плана тает к декабрю. Главное число то, что ещё нужно набрать',
            from: 'диаграмма сгорания из гибкой разработки (burn-down)',
            recharts: 'легко: Area с остатком, пунктир от плана к нулю через ReferenceLine segment',
            defaultSel: CUR,
            slots: S2,
            render: vBurn,
          },
        ],
      },
      {
        id: 'months',
        title: 'Месяцы отдельно, как у столбцов',
        note: nb('Накопление по ступеням: у каждого месяца своя фигура, её выбирают, как столбец'),
        variants: [
          {
            id: 'cum-cols',
            name: 'Столбцы нарастающим итогом',
            why: 'Столбцы «Фокус» с накопленной высотой. У выбранного цветом вклад месяца, бледнее всё, что было до него',
            from: 'столбцы «Фокус», FT Visual Vocabulary: накопление по времени',
            recharts: 'легко: BarChart с накоплением из двух рядов (было и добавилось), цвет в Cell, план Line',
            defaultSel: CUR,
            slots: S2,
            render: vCols,
          },
          {
            id: 'steps',
            name: 'Ступени к плану',
            why: 'Каждый месяц ступенька, высота подъёма показывает его вклад. Читается как лестница к цели',
            from: 'ступенчатая область, From Data to Viz: area chart',
            recharts: 'легко: Area type stepAfter, выбранный месяц той же Area с clipPath, скругление углов своей формой',
            defaultSel: CUR,
            slots: S2,
            render: vSteps,
          },
          {
            id: 'dot-area',
            name: 'Область из точек',
            why: 'Накопление столбиками точек, каждая точка 10% годового плана. Родня карточки с точками, долю можно сосчитать',
            from: 'карточка с точками, выбор 24.11. Точечные диаграммы из FT Visual Vocabulary',
            recharts: 'своей вёрсткой, в Recharts только через Scatter со своей формой точки',
            defaultSel: CUR,
            slots: S2,
            render: vDotArea,
          },
        ],
      },
      {
        id: 'goal',
        title: 'Шкала к цели вместо графика',
        note: nb('Если вопрос только «успеваем ли к плану», месяцы можно не раскладывать по времени: год полосой или точками до плана'),
        variants: [
          {
            id: 'goal-bar',
            name: 'Шкала к цели',
            why: 'Год полосой до плана, месяцы отрезками, остаток штриховкой. Черта показывает, где нужно быть по плану',
            from: 'пулевая диаграмма Стивена Фью: показатель, цель и отметка на одной полосе',
            recharts: 'легко: BarChart layout vertical с накоплением, по отрезку на месяц, ReferenceLine для черты',
            defaultSel: CUR,
            slots: S2,
            render: vGoalBar,
          },
          {
            id: 'dots-goal',
            name: 'Точки к цели',
            why: '70 точек, каждая 10 млн ₽. Набранное цветом, выбранный месяц ярче, остаток бледным',
            from: 'карточка с точками, выбор 24.11',
            recharts: 'без Recharts, своей вёрсткой',
            defaultSel: CUR,
            slots: S2,
            render: vDots,
          },
          {
            id: 'time-vs-done',
            name: 'Год и план двумя полосами',
            why: 'Сколько набрано плана и сколько прошло года, одна полоса под другой. Если верхняя длиннее, успеваем',
            from: 'Стивен Фью, «Information Dashboard Design»: сравнение с целью на общей шкале',
            recharts: 'легко: два BarChart layout vertical или своей вёрсткой',
            defaultSel: CUR,
            slots: S2,
            render: vTime,
          },
        ],
      },
      {
        id: 'number',
        title: 'Число главное',
        note: nb('Область без подписей только показывает рост, всё сказано числом. Или число прямо на графике у точки месяца'),
        variants: [
          {
            id: 'bg',
            name: 'Область фоном под числом',
            why: 'Крупное число, под ним мягкая область во всю карточку. Самая спокойная карточка, ближе всего к карточке с числом',
            from: 'карточки с числами и спарклайном, выбор 24.11',
            recharts: 'легко: AreaChart без осей и сетки, число своим слоем поверх',
            defaultSel: CUR,
            slots: S2,
            render: vBg,
          },
          {
            id: 'end-label',
            name: 'Число на графике',
            why: 'Накопленное плашкой прямо над точкой месяца, плашка едет за наведением. План уровнем, без отдельного блока с числом',
            from: 'вариант линии «Значение плашкой» 27.11. UNHCR: подписи прямо у данных',
            recharts: 'средне: своя метка у активной точки через activeDot или Customized, ReferenceLine для плана',
            defaultSel: CUR,
            slots: S2,
            render: vEnd,
          },
        ],
      },
      {
        id: 'compare',
        title: 'Сравнение',
        note: nb('Другие задачи, где в лаборатории берут область: прошлый год рядом и план по месяцам. Переключатель «Отстаём» у продаж уменьшает факт на 10%'),
        variants: [
          {
            id: 'two-years',
            name: 'Два года',
            why: '2025 серой линией, 2026 областью цветом, заливка одна. Черта в выбранном месяце показывает разницу',
            from: 'Нафлик, «Сторителлинг на данных»: прошлый период серым, текущий цветом',
            recharts: 'легко: две Area, черта разницы ReferenceLine segment',
            defaultSel: CUR,
            slots: S3,
            render: vYears,
          },
          {
            id: 'gap-band',
            name: 'Разрыв с планом по месяцам',
            why: 'План и факт продаж по месяцам, промежуток закрашен: выше плана зелёным, ниже красным. Одна заливка',
            from: 'FT Visual Vocabulary: отклонение. Замечание к области 24.11: две заливки смешивают цвета',
            recharts: 'сложно: Area с диапазоном [план, факт], смену цвета в точке пересечения считаем сами',
            defaultSel: CUR,
            slots: S2,
            render: vBand,
          },
        ],
      },
      {
        id: 'stack',
        title: 'Состав',
        note: nb('Области слоями, как в примере лаборатории: несколько статей, выбранная цветом, остальные серым. Наведите на слой или строку списка'),
        variants: [
          {
            id: 'stack',
            name: 'Состав стопкой',
            why: 'Эффект нарастающим итогом по трём статьям. Выбранная цветом, остальные серым, верхний край против плана',
            from: 'пример лаборатории «накопление слоями». Нафлик: один цвет на главное',
            recharts: 'легко: Area с stackId, цвет выбранного слоя, зазоры обводкой цветом фона',
            defaultSel: 2,
            slots: S3,
            render: vStack,
          },
          {
            id: 'share',
            name: 'Доли во времени',
            why: 'Не суммы, а доли статей по месяцам: видно, что автоматизация растёт. Доли в начале и в конце прямо на слое',
            from: 'Клаус Уилке: доли во времени слоями до 100%. Cleveland и McGill: точно читаются только нижний и верхний слой',
            recharts: 'легко: AreaChart со stackOffset expand',
            defaultSel: 2,
            slots: S2,
            render: vShare,
          },
        ],
      },
    ],
  });
})();
