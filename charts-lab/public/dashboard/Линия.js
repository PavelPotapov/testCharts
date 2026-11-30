/* Варианты линии 29.11: продажи факт и план, несколько рядов, численность.
   Общая основа kit/, правила в README.md рядом. Разделы от сильных к экспериментальным.
   Открытые вопросы из Графики/Линия/СТАТУС.md сделаны вариантами: вид выбранного месяца, будущее, план,
   выбор наведением или щелчком, подписи у концов линий */
(function () {
  'use strict';
  const { card, big, open, fmt, signed, pct, mix, nb, c, data } = Kit;
  const NB = ' ';
  const clamp = (v, a, b) => Math.max(a, Math.min(b, v));
  const r1 = (n) => Math.round(n * 10) / 10;
  const N = 12;
  const MON = data.months;
  const FULL = data.monthsFull;
  const UNIT = data.unit;
  const S = data.sales;
  const RW = 150; // колонка «Число справа» в 510
  const S2 = ['s', 'm'];
  const S3 = ['s', 'm', 'l'];
  const GREEN = c.token('data-green');
  const RED = c.token('data-red');
  const MUTED = mix(c.gray, 60);
  /* Крупное число плотнее к подписи под ним: строка по размеру шрифта ( 29.11) */
  const bigT = (value, unit, size) => big(value, unit, size).replace(/line-height:\d+px/, `line-height:${size + 2}px`);
  /* Кнопка цветом графика, если график не акцентный ( 29.11) */
  const openC = (color) => (color ? open().replace('class="kit-open"', `class="kit-open" style="background:${color};box-shadow:0 2px 12px ${mix(color, 45)}"`) : open());
  /* Подписи времени, когда месяцы не помещаются: кварталы или через один, переключатель страницы */
  let TICKS = 'quarters';

  /* ---------- Данные продаж: «Сейчас» переключателем, в августе будущего четыре месяца ---------- */
  function sales(ctx) {
    const now = +(ctx.v.now ?? data.current);
    const fact = S.fact.map((v, i) => (i <= now ? v : null));
    /* прогноз: план, умноженный на среднее исполнение трёх последних месяцев */
    /* прогноз по тренду шести последних месяцев, а не от плана: прогноз и план могут разойтись, это и сравниваем ( 29.11) */
    const ys = [0, 1, 2, 3, 4, 5].map((k) => fact[now - 5 + k]);
    const my = ys.reduce((a, b) => a + b, 0) / 6;
    const slope = ys.reduce((a, v, k) => a + (k - 2.5) * (v - my), 0) / 17.5;
    const fc = S.plan.map((p, i) => (i < now ? null : Math.round(fact[now] + slope * (i - now))));
    const vals = [...fact.filter((v) => v != null), ...S.plan, ...fc.filter((v) => v != null)];
    return { now, fact, plan: S.plan, fc, lo: Math.min(...vals), hi: Math.max(...vals) };
  }
  const selOf = (ctx, max) => clamp(ctx.sel ?? max, 0, max);
  function salesText(M, sel) {
    const f = M.fact[sel] ?? M.fc[sel];
    const p = M.plan[sel];
    const done = Math.round((f / p) * 100);
    const cls = done >= 100 ? 'kit-pos' : 'kit-neg';
    const future = M.fact[sel] == null;
    return {
      num: (future ? '≈' + NB : '') + fmt(f),
      capS: `${future ? 'прогноз' : FULL[sel]} · <span class="${cls}">${pct(done)} плана</span>`,
      side: `<div class="kit-cap">${future ? FULL[sel] + ', прогноз' : FULL[sel] + ' ' + data.year}</div>${bigT((future ? '≈' + NB : '') + fmt(f), UNIT, 40)}
        <div class="kit-cap"><span class="${cls}">${pct(done)} плана</span></div>
        <div class="kit-cap small">${signed(f - p)} ${UNIT} к${NB}плану</div>`,
    };
  }

  /* ---------- Раскладка: 250 число под графиком, 510 «Число справа», 510 на 510 число под графиком ---------- */
  function layout(ctx, o) {
    const title = ctx.wide ? o.title : o.short || o.title;
    const chipText = o.chip ?? '2026';
    const glowColor = o.color || null;
    const btn = openC(o.color);
    if (ctx.tall) {
      const ch = ctx.h - 32 - 28 - (o.sideH ?? 128);
      const body = `<div style="margin-top:8px">${o.chart(ctx.w - 32, ch)}</div><div class="kit-spacer"></div>
        <div class="kit-row"><div style="min-width:0;display:flex;flex-direction:column;gap:2px">${o.sideTall ?? o.side}</div>${btn}</div>`;
      return card(ctx, { title, body, chipText, glowColor });
    }
    if (!ctx.wide) {
      const low = o.bottom ?? `${bigT(o.num, o.unit ?? UNIT, 32)}<div class="kit-cap small kit-ellipsis">${o.capS}</div>`;
      /* Высота графика задана для 250; в карточке ниже (240 в кадре) график короче на разницу, подпись не заходит в нижний отступ */
      const body = `<div style="margin-top:8px">${o.chart(ctx.w - 32, (o.chS ?? 124) - (250 - ctx.h))}</div><div class="kit-spacer" style="min-height:8px"></div>
        <div class="kit-row"><div style="min-width:0">${low}</div>${btn}</div>`;
      return card(ctx, { title, body, chipText, glowColor });
    }
    const body = `<div style="display:flex;gap:16px;flex:1;min-height:0;margin-top:8px">
        <div style="flex:1;min-width:0">${o.chart(ctx.w - 32 - RW - 16, ctx.h - 32 - 28)}</div>
        <div style="width:${RW}px;flex:none;display:flex;flex-direction:column;justify-content:center;min-width:0;position:relative"><div style="flex:none;display:flex;flex-direction:column;gap:2px">${o.side}</div><div style="position:absolute;right:0;bottom:0">${btn}</div></div></div>`;
    return card(ctx, { title, body, chipText, glowColor });
  }

  /* ---------- Основа графика: месяц занимает свою полосу, точка в середине полосы, как у столбцов ---------- */
  /* Шкала по данным, не от нуля: линия читается положением, а не длиной */
  function frame(cw, ch, lo, hi, { top = 20, labelH = 22, n = N, padLo = 0.25, padHi = 0.08 } = {}) {
    const span = hi - lo || 1;
    const a = lo - span * padLo;
    const b = hi + span * padHi;
    const base = ch - labelH;
    const slot = cw / n;
    const y = (v) => base - ((v - a) / (b - a)) * (base - top);
    return { cw, ch, top, base, slot, n, y, xs: (i) => slot * i, xc: (i) => slot * (i + 0.5) };
  }
  /* Плавная кривая без выбросов (monotone, как в Recharts) или ломаная */
  function curve(pts, sm) {
    const P = pts.map(([x, y]) => [r1(x), r1(y)]);
    if (!P.length) return '';
    if (!sm || P.length < 3) return 'M' + P.map((p) => p.join(',')).join('L');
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
  const lineTo = (pts, sm) => curve(pts, sm).replace(/^M/, 'L');
  const bandD = (upper, lower, sm) => curve(upper, sm) + lineTo([...lower].reverse(), sm) + 'Z';
  const ptsOf = (F, arr, from = 0, to = arr.length - 1, x = F.xc) => {
    const p = [];
    for (let i = from; i <= to; i++) if (arr[i] != null) p.push([x(i), F.y(arr[i])]);
    return p;
  };
  const smooth = (ctx) => ctx.v.curve !== 'straight';
  const stroke = (ctx, color, k = 1, dash = '') =>
    `fill:none;stroke:${color};stroke-width:${r1(ctx.v.line * k)};stroke-linecap:round;stroke-linejoin:round${dash ? ';stroke-dasharray:' + dash : ''}`;
  const svg = (cw, ch, D, inner) =>
    `<svg width="${r1(cw)}" height="${r1(ch)}" viewBox="0 0 ${r1(cw)} ${r1(ch)}">${D.length ? `<defs>${D.join('')}</defs>` : ''}${inner}</svg>`;
  function clipRect(D, x, y, w, h) {
    const id = Kit.uid('clip');
    D.push(`<clipPath id="${id}"><rect x="${r1(x)}" y="${r1(y)}" width="${r1(Math.max(0, w))}" height="${r1(Math.max(0, h))}"/></clipPath>`);
    return `clip-path="url(#${id})"`;
  }
  function under(ctx, F, pts, color, sm = smooth(ctx)) {
    if (!ctx.v.fill || pts.length < 2) return '';
    const d = curve(pts, sm) + `L${r1(pts[pts.length - 1][0])},${r1(F.base)}L${r1(pts[0][0])},${r1(F.base)}Z`;
    return `<path d="${d}" style="fill:${mix(color, ctx.v.fill * 100)}"/>`;
  }
  /* Точка со свечением: сила свечения ползунком */
  function dot(ctx, x, y, color = c.accent, r = 4) {
    const g = ctx.v.glow;
    const halo = g > 0 ? `<circle cx="${r1(x)}" cy="${r1(y)}" r="${r1(r + 3 + 7 * g)}" style="fill:${mix(color, 10 + 26 * g)}"/>` : '';
    return `${halo}<circle cx="${r1(x)}" cy="${r1(y)}" r="${r}" style="fill:${color};stroke:${c.surface};stroke-width:1.5"/>`;
  }
  const ring = (x, y, color = c.accent, r = 4.5) =>
    `<circle cx="${r1(x)}" cy="${r1(y)}" r="${r}" style="fill:${c.surface};stroke:${color};stroke-width:2"/>`;
  const guide = (x, y1, y2, color = c.accent) =>
    `<line x1="${r1(x)}" x2="${r1(x)}" y1="${r1(y1)}" y2="${r1(y2)}" style="stroke:${color};stroke-width:1;stroke-dasharray:2 3"/>`;
  const label = (x, y, text, { anchor = 'start', color = c.secondary, weight = 400, size = 12 } = {}) =>
    `<text x="${r1(x)}" y="${r1(y)}" text-anchor="${anchor}" font-size="${size}" style="fill:${color};font-weight:${weight}">${text}</text>`;
  const textW = (s, size = 12) => String(s).length * size * 0.58;

  /* Месяцы под графиком: выбранный голубым без подложки ( 29.11), текущий жирным, будущее бледным */
  /* Кварталы, когда месяцы не помещаются ( 29.11). Выбранный месяц голубым вместо своего квартала */
  function quartersRow(F, sel, now, preview) {
    let s = '';
    const Q = [];
    for (let q = 0; q * 3 < F.n; q++) Q.push([q * 3, Math.min(q * 3 + 2, F.n - 1)]);
    const inQ = ([a, b], i) => i != null && i >= a && i <= b;
    /* выбранный месяц и предпросмотр: их место главное, подписи кварталов уступают */
    const plaques = [];
    Q.forEach((r) => {
      if (inQ(r, sel)) plaques.push({ r, i: sel, on: true });
      else if (inQ(r, preview)) plaques.push({ r, i: preview, on: false });
    });
    plaques.forEach((p) => {
      p.hw = textW(MON[p.i]) / 2 + 2;
      p.x = clamp(F.xc(p.i), p.hw, F.cw - p.hw);
      s += label(p.x, F.base + 17, MON[p.i], { anchor: 'middle', color: c.accentText, weight: p.on ? 600 : 400 });
    });
    /* «кв.» с точкой по редполитике (раздел «Сокращения»). Подпись у начала квартала;
       если слева выбран последний месяц прошлого квартала, подпись сдвигается за неё, а если места нет, не пишется */
    let prevRight = -Infinity;
    Q.forEach((r, q) => {
      if (plaques.some((p) => p.r === r)) return;
      const [a, b] = r;
      const text = `${q + 1}${NB}кв.`;
      const w = textW(text) - 6;
      let x = F.xs(a) + 2;
      plaques.forEach((p) => { if (p.x < x + w && p.x + p.hw + 6 > x) x = p.x + p.hw + 6; });
      const hit = plaques.some((p) => x < p.x + p.hw + 5 && x + w > p.x - p.hw - 5);
      if (hit || x < prevRight + 4 || x + w > (F.rowMax ?? F.cw)) return;
      prevRight = x + w;
      const cur = now >= a && now <= b;
      s += label(x, F.base + 17, text, { anchor: 'start', color: a > now ? c.tertiary : cur ? c.ink : c.secondary, weight: cur ? 600 : 400 });
    });
    return s;
  }
  function monthsRow(F, sel, now, { preview = null } = {}) {
    const every = Math.max(1, Math.ceil(30 / F.slot));
    if (every > 1 && TICKS === 'quarters') return quartersRow(F, sel, now, preview);
    let s = '';
    for (let i = 0; i < F.n; i++) {
      const on = i === sel;
      const pv = i === preview && !on;
      if (!on && !pv && (i % every !== 0 || (sel != null && Math.abs(i - sel) < every))) continue;
      const x = clamp(F.xc(i), 14, F.cw - 14);
      const color = on || pv ? c.accentText : i > now ? c.tertiary : i === now ? c.ink : c.secondary;
      s += label(x, F.base + 17, MON[i], { anchor: 'middle', color, weight: on || (i === now && !pv) ? 600 : 400 });
    }
    return s;
  }
  const hits = (F, max) =>
    Array.from({ length: max + 1 }, (_, i) => `<rect data-i="${i}" x="${r1(F.xs(i))}" y="0" width="${r1(F.slot)}" height="${r1(F.ch)}" style="fill:transparent"/>`).join('');

  /* План: нейтральный пунктир цвета текста, как у столбцов «Фокус» */
  const PLAN_STYLE = `fill:none;stroke:${c.ink};stroke-width:1.4;stroke-dasharray:3 4;stroke-linecap:round`;
  function planMonths(ctx, F, M, { text = true } = {}) {
    const p = ptsOf(F, M.plan);
    /* подпись в начале линии: в конце её закрывает выбранный месяц */
    return `<path d="${curve(p, smooth(ctx))}" style="${PLAN_STYLE}"/>${text ? label(0, p[0][1] - 9, 'План') : ''}`;
  }
  function planLevel(F, v) {
    const y = F.y(v);
    return `<line x1="0" x2="${r1(F.cw)}" y1="${r1(y)}" y2="${r1(y)}" style="${PLAN_STYLE}"/>
      <circle cx="${r1(F.cw)}" cy="${r1(y)}" r="3" style="fill:${c.ink}"/>${label(0, y - 6, `План ${fmt(v)}`)}`;
  }
  /* Будущее: столбцы штриховкой до плана, как у столбцов «Фокус» */
  function futureCols(F, M) {
    const w = Math.min(28, F.slot * 0.62);
    let s = '';
    for (let i = M.now + 1; i < F.n; i++) {
      const y = F.y(M.plan[i]);
      s += `<rect x="${r1(F.xc(i) - w / 2)}" y="${r1(y)}" width="${r1(w)}" height="${r1(F.base - y)}" rx="${r1(Math.min(w / 2, 8))}" style="fill:${Kit.hatch.gray}"/>`;
    }
    return s;
  }
  function futureZone(F, M) {
    const x = F.xs(M.now + 1) + 2;
    return `<rect x="${r1(x)}" y="${r1(F.top - 12)}" width="${r1(F.cw - x)}" height="${r1(F.base - F.top + 12)}" rx="8" style="fill:${Kit.hatch.gray}"/>`;
  }
  /* Значение плашкой над точкой */
  function tag(F, x, y, text, { fill = c.accent, color = c.onDark } = {}) {
    const w = textW(text, 12) + 16;
    const above = y - 30 > 0;
    const ty = above ? y - 30 : y + 10;
    const tx = clamp(x - w / 2, 0, F.cw - w);
    return `<rect x="${r1(tx)}" y="${r1(ty)}" width="${r1(w)}" height="20" rx="10" style="fill:${fill}"/>
      ${label(tx + w / 2, ty + 14, text, { anchor: 'middle', color, weight: 600 })}`;
  }

  /* ---------- Продажи одним графиком, детали вариантов настройками ----------
     mark: dot (точка со свечением), band (подложка месяца), tag (значение плашкой), stems (линия на ножках)
     plan: months, level, corridor, none · future: cols, zone, dash, none · tail: серое после выбранного · preview: наведение без выбора */
  function salesChart(ctx, M, sel, o = {}) {
    const mark = o.mark || 'dot';
    const planKind = o.plan || 'months';
    const fut = o.future || 'cols';
    return (cw, ch) => {
      const F = frame(cw, ch, M.lo, M.hi, { top: mark === 'tag' ? 30 : 20 });
      const D = [];
      const sm = smooth(ctx);
      const fp = ptsOf(F, M.fact, 0, M.now);
      const x = F.xc(sel);
      const v = M.fact[sel] ?? M.fc[sel];
      const y = F.y(v);
      let back = '';
      let line = '';
      let front = '';
      /* будущее */
      if (fut === 'cols') back += futureCols(F, M);
      if (fut === 'zone') back += futureZone(F, M);
      /* план */
      if (planKind === 'months') back += planMonths(ctx, F, M);
      if (planKind === 'level') front += planLevel(F, M.plan[Math.min(sel, N - 1)]);
      if (planKind === 'corridor') {
        const up = M.plan.map((p, i) => [F.xc(i), F.y(p * 1.05)]);
        const dn = M.plan.map((p, i) => [F.xc(i), F.y(p * 0.95)]);
        back += `<path d="${bandD(up, dn, sm)}" style="fill:${c.track}"/>`;
        back += `<path d="${curve(ptsOf(F, M.plan), sm)}" style="${PLAN_STYLE};opacity:.55"/>`;
        back += label(0, up[0][1] - 6, 'План ±5%');
      }
      /* линия факта */
      const lineColor = mark === 'band' ? MUTED : c.accent;
      if (mark === 'stems') {
        const w = Math.min(8, F.slot * 0.3);
        M.fact.forEach((f, i) => {
          if (f == null) return;
          const yy = F.y(f);
          back += `<rect x="${r1(F.xc(i) - w / 2)}" y="${r1(yy)}" width="${r1(w)}" height="${r1(F.base - yy)}" rx="${r1(w / 2)}" style="fill:${i === sel ? mix(c.accent, 40) : c.track}"/>`;
        });
      }
      if (o.tail && sel < M.now) {
        const L = clipRect(D, -10, -10, x + 10, ch + 20);
        const R = clipRect(D, x, -10, cw, ch + 20);
        line += `<g ${L}>${under(ctx, F, fp, c.accent)}<path d="${curve(fp, sm)}" style="${stroke(ctx, c.accent)}"/></g>
          <path d="${curve(fp, sm)}" ${R} style="${stroke(ctx, MUTED)}"/>`;
      } else {
        line += `${mark === 'band' ? '' : under(ctx, F, fp, c.accent)}<path d="${curve(fp, sm)}" style="${stroke(ctx, lineColor)}"/>`;
      }
      if (fut === 'dash') {
        const fc = ptsOf(F, M.fc, M.now);
        line += `<path d="${curve(fc, sm)}" style="${stroke(ctx, c.accent, 1, '1 6')}"/>`;
        /* в декабре прогноз и план рядом: видно, насколько они расходятся */
        const e = fc[fc.length - 1];
        const pe = F.y(M.plan[N - 1]);
        const hiF = e[1] <= pe;
        front += `<circle cx="${r1(e[0])}" cy="${r1(pe)}" r="3" style="fill:${c.ink}"/>`;
        if (sel !== N - 1) front += ring(e[0], e[1]);
        front += label(F.cw, hiF ? e[1] - 10 : e[1] + 18, '≈' + NB + fmt(M.fc[N - 1]), { anchor: 'end', color: c.accentText, weight: 600 });
        front += label(F.cw, hiF ? pe + 18 : pe - 10, fmt(M.plan[N - 1]), { anchor: 'end', color: c.ink, weight: 600 });
      }
      /* выбранный месяц */
      if (mark === 'band') {
        back = `<rect x="${r1(F.xs(sel) + 1)}" y="${r1(F.top - 12)}" width="${r1(F.slot - 2)}" height="${r1(F.base - F.top + 12)}" rx="${r1(Math.min(12, F.slot / 2 - 1))}" style="fill:${mix(c.accent, 10)}"/>` + back;
        const one = clipRect(D, x - F.slot / 2, -10, F.slot, ch + 20);
        line += `<path d="${curve(fp, sm)}" ${one} style="${stroke(ctx, c.accent, 1.2)}"/>`;
        front += `<circle cx="${r1(x)}" cy="${r1(y)}" r="4" style="fill:${c.accent};stroke:${c.surface};stroke-width:1.5"/>`;
      } else if (mark === 'tag') {
        front += `<circle cx="${r1(x)}" cy="${r1(y)}" r="4" style="fill:${c.accent};stroke:${c.surface};stroke-width:1.5"/>` + tag(F, x, y, (M.fact[sel] == null ? '≈' + NB : '') + fmt(v));
      } else {
        front += guide(x, y + 6, F.base) + dot(ctx, x, y, c.accent);
      }
      if (o.preview != null && o.preview !== sel && o.preview <= M.now) {
        const px = F.xc(o.preview);
        front += guide(px, F.top - 10, F.base, mix(c.accent, 50)) + ring(px, F.y(M.fact[o.preview]), mix(c.accent, 70), 4);
      }
      if (planKind === 'corridor') {
        M.fact.forEach((f, i) => {
          if (f == null || i === sel) return;
          const out = f > M.plan[i] * 1.05 ? GREEN : f < M.plan[i] * 0.95 ? RED : null;
          if (out) front += `<circle cx="${r1(F.xc(i))}" cy="${r1(F.y(f))}" r="3" style="fill:${out}"/>`;
        });
      }
      const rows = monthsRow(F, sel, M.now, { preview: o.preview });
      return svg(cw, ch, D, back + line + front + rows + hits(F, o.selMax ?? M.now));
    };
  }
  function salesCard(ctx, o = {}) {
    const M = sales(ctx);
    const max = o.selMax === 'all' ? N - 1 : M.now;
    /* без выбора текущий месяц, даже если можно выбрать будущие */
    let sel = clamp(ctx.sel ?? M.now, 0, max);
    let preview = null;
    if (o.pick === 'hover') sel = ctx.hovering ? clamp(ctx.sel, 0, max) : M.now;
    if (o.pick === 'click') {
      sel = clamp(ctx.pinned ?? M.now, 0, max);
      preview = ctx.hovering ? ctx.sel : null;
    }
    const t = salesText(M, sel);
    return layout(ctx, {
      title: S.title,
      chart: salesChart(ctx, M, sel, { ...o, selMax: max, preview }),
      num: t.num,
      capS: t.capS,
      side: t.side + (o.extra ? o.extra(M, sel) : ''),
    });
  }

  /* Прогноз против плана на конец года одной строкой ( 29.11: хочется сопоставить) */
  function dashNote(M, sel) {
    if (M.fact[sel] == null) return '';
    const d = M.fc[N - 1] - M.plan[N - 1];
    const cls = d >= 0 ? 'kit-pos' : 'kit-neg';
    return `<div class="kit-cap small" style="margin-top:6px">В${NB}декабре прогноз ${fmt(M.fc[N - 1])}, план ${fmt(M.plan[N - 1])}, <span class="${cls}">${signed(d)}</span></div>`;
  }
  /* Сноска коридора: в коридоре, выше или ниже */
  function corridorNote(M, sel) {
    const f = M.fact[sel];
    const p = M.plan[sel];
    const s = f > p * 1.05 ? '<span class="kit-pos">выше коридора</span>' : f < p * 0.95 ? '<span class="kit-neg">ниже коридора</span>' : 'в коридоре плана';
    return `<div class="kit-cap small">${s}</div>`;
  }

  const sections = [];

  /* =====================================================================
     Раздел 1. Фокус для линии: цвет только у главного, вид выбранного месяца
     ===================================================================== */
  sections.push({
    id: 'focus',
    title: 'Фокус для линии: как показать выбранный месяц',
    note: nb('Одна компоновка, отличается только выбранный месяц. План по месяцам тёмным пунктиром, декабрь штриховкой, как у столбцов. Наведение показывает, щелчок закрепляет'),
    variants: [
      {
        id: 'focus-dot',
        name: 'Точка со свечением',
        why: 'Точка и пунктир до месяца: значение видно на линии, как у спарклайна карточки с числом',
        from: 'спарклайн карточки с числами, выбор 24.11; Робинхуд и котировки',
        recharts: 'легко: Line, activeDot своим слоем, ReferenceLine',
        slots: S3,
        render: (ctx) => salesCard(ctx, { mark: 'dot' }),
      },
      {
        id: 'focus-band',
        name: 'Подложка месяца',
        why: 'Линия серая, выбранный месяц полосой и цветом. Тот же язык, что у столбцов «Фокус»',
        from: 'столбцы «Фокус», выбор 25-27.11',
        recharts: 'средне: ReferenceArea и второй Line с обрезкой',
        slots: S3,
        render: (ctx) => salesCard(ctx, { mark: 'band' }),
      },
      {
        id: 'focus-tag',
        name: 'Значение плашкой',
        why: 'Число прямо над точкой, глазу не нужно ходить к подписи',
        from: 'Нафлик, «Сторителлинг на данных»: подпись у данных',
        recharts: 'легко: LabelList у одной точки своим слоем',
        slots: S3,
        render: (ctx) => salesCard(ctx, { mark: 'tag' }),
      },
      {
        id: 'focus-stems',
        name: 'Линия на ножках',
        why: 'Под каждой точкой серая ножка, выбранная цветом. Линия и столбцы говорят одним языком',
        from: 'точечные столбцы, FT Visual Vocabulary; столбцы «Фокус»',
        recharts: 'средне: ComposedChart, узкий Bar и Line',
        slots: S2,
        render: (ctx) => salesCard(ctx, { mark: 'stems' }),
      },
    ],
  });

  /* =====================================================================
     Раздел 2. План
     ===================================================================== */
  sections.push({
    id: 'plan',
    title: 'План: по месяцам, уровнем или коридором',
    note: nb('План всегда нейтральным пунктиром цвета текста, как у столбцов «Фокус». По месяцам показано в первом разделе, здесь два других способа'),
    variants: [
      {
        id: 'plan-level',
        name: 'План уровнем',
        why: 'Одна черта плана выбранного месяца, как у столбцов. Видно, выше линия или ниже',
        from: 'столбцы «Фокус»; Стивен Фью, линия цели',
        recharts: 'легко: ReferenceLine по выбранному месяцу',
        slots: S2,
        render: (ctx) => salesCard(ctx, { plan: 'level' }),
      },
      {
        id: 'plan-corridor',
        name: 'Коридор плана',
        why: 'Серая полоса ±5% вокруг плана. Цветом только месяцы вне коридора: зелёный выше, красный ниже',
        from: 'контрольные карты Шухарта; UNHCR, полоса допуска',
        recharts: 'средне: Area с диапазоном [низ, верх], точки своим слоем',
        slots: S3,
        render: (ctx) => salesCard(ctx, { plan: 'corridor', extra: corridorNote }),
      },
    ],
  });

  /* =====================================================================
     Раздел 3. Будущее
     ===================================================================== */
  sections.push({
    id: 'future',
    title: 'Будущие месяцы',
    note: nb('Переключатель «Сейчас» сверху: в августе будущего четыре месяца, так разница виднее'),
    variants: [
      {
        id: 'future-cols',
        name: 'Столбцы штриховкой',
        why: 'План будущих месяцев столбцами, как у столбцов «Фокус». На одном дашборде будущее выглядит одинаково',
        from: 'столбцы «Фокус», штриховка основы',
        recharts: 'средне: ComposedChart, Bar с узором',
        slots: S2,
        render: (ctx) => salesCard(ctx, { future: 'cols' }),
      },
      {
        id: 'future-zone',
        name: 'Зона штриховкой',
        why: 'Всё будущее одной зоной, план идёт сквозь неё. Граница «сейчас» читается сразу',
        from: 'Клаус Уилке, выделение периода фоном',
        recharts: 'легко: ReferenceArea с узором',
        slots: S2,
        render: (ctx) => salesCard(ctx, { future: 'zone' }),
      },
      {
        id: 'future-dash',
        name: 'Прогноз пунктиром',
        why: 'Прогноз по тренду точками, план пунктиром. В декабре оба числа рядом: видно, насколько расходятся',
        from: 'FT Visual Vocabulary, прогноз; котировки',
        recharts: 'средне: второй Line с пунктиром, ряд режет обёртка',
        slots: S2,
        render: (ctx) => salesCard(ctx, { future: 'dash', selMax: 'all', extra: dashNote }),
      },
    ],
  });

  /* =====================================================================
     Раздел. Как выбирать месяц: наведением или щелчком
     ===================================================================== */
  sections.push({
    id: 'pick',
    title: 'Выбор месяца: наведением или щелчком',
    note: nb('Одна и та же карточка, отличается только поведение. Попробуйте провести курсором по графику и уйти с него'),
    variants: [
      {
        id: 'pick-hover',
        name: 'Наведением, как в примере',
        why: 'Курсор ушёл, месяц вернулся к текущему. После выбранного месяца линия серая: видно, до какого места смотрим',
        from: 'пример 27.11, сравнение двух рядов',
        recharts: 'легко: onMouseMove и onMouseLeave, серый хвост вторым Line',
        slots: S2,
        render: (ctx) => salesCard(ctx, { pick: 'hover', tail: true }),
      },
      {
        id: 'pick-click',
        name: 'Щелчком, как у столбцов',
        why: 'Наведение только подсказывает рамкой, число меняется по щелчку. Случайное движение мыши ничего не сбивает',
        from: 'столбцы «Фокус», выбор 25-27.11',
        recharts: 'легко: onClick, подсказка наведения своим слоем',
        slots: S2,
        render: (ctx) => salesCard(ctx, { pick: 'click' }),
      },
    ],
  });

  /* =====================================================================
     Раздел. Число главное
     ===================================================================== */
  function vNumEnd(ctx) {
    const M = sales(ctx);
    const sel = selOf(ctx, M.now);
    const t = salesText(M, sel);
    const size = ctx.wide ? 40 : 32;
    const NW = ctx.wide ? 96 : 62;
    const cw = ctx.w - 32;
    const ch = ctx.h - 32 - 28 - 44;
    const F = frame(cw - NW, ch, M.lo, M.hi, { n: M.now + 1, top: 16 });
    const sm = smooth(ctx);
    const fp = ptsOf(F, M.fact, 0, M.now);
    const x = F.xc(sel);
    const y = F.y(M.fact[sel]);
    const ny = clamp(y, F.top + size * 0.35, F.base - 22);
    const tx = F.cw + 12;
    const num = `<text x="${r1(tx)}" y="${r1(ny + size * 0.35)}" font-size="${size}" style="fill:${c.ink};letter-spacing:-0.02em">${fmt(M.fact[sel])}</text>
      ${label(tx + 1, ny + size * 0.35 + 16, UNIT)}`;
    const link = `<path d="M${r1(x + 7)},${r1(y)}L${r1(F.cw + 4)},${r1(ny)}" style="stroke:${mix(c.accent, 45)};stroke-width:1;stroke-dasharray:2 3"/>`;
    const chart = svg(cw, ch, [], `${under(ctx, F, fp, c.accent)}<path d="${curve(ptsOf(F, M.plan, 0, M.now), sm)}" style="${PLAN_STYLE}"/>
      <path d="${curve(fp, sm)}" style="${stroke(ctx, c.accent)}"/>${link}${dot(ctx, x, y)}${num}${monthsRow(F, sel, M.now)}${hits(F, M.now)}`);
    const body = `<div style="margin-top:8px">${chart}</div><div class="kit-spacer"></div>
      <div class="kit-row" style="align-items:center"><div class="kit-cap small kit-ellipsis">${t.capS}${ctx.wide ? ` · ${signed(M.fact[sel] - M.plan[sel])} ${UNIT} к${NB}плану` : ''}</div>${open()}</div>`;
    return card(ctx, { title: S.title, body });
  }
  function vNumBase(ctx) {
    const M = sales(ctx);
    const sel = selOf(ctx, M.now);
    const b = M.fact[0];
    const f = M.fact[sel];
    const up = f >= b;
    const col = up ? GREEN : RED;
    const cls = up ? 'kit-pos' : 'kit-neg';
    const chg = Math.round((f / b - 1) * 100);
    const chart = (cw, ch) => {
      const F = frame(cw, ch, Math.min(M.lo, b), M.hi, { n: M.now + 1, top: 16, padLo: 0.35 });
      const D = [];
      const sm = smooth(ctx);
      const fp = ptsOf(F, M.fact, 0, M.now);
      const yb = F.y(b);
      const x0 = F.xc(0);
      const U = clipRect(D, -10, -10, cw + 20, yb + 10);
      const L = clipRect(D, -10, yb, cw + 20, ch);
      const area = curve(fp, sm) + `L${r1(fp[fp.length - 1][0])},${r1(yb)}L${r1(fp[0][0])},${r1(yb)}Z`;
      const k = Math.max(ctx.v.fill, 0.08) * 100;
      const x = F.xc(sel);
      const y = F.y(f);
      /* уровень января тонкой линией от январской точки, подпись словами под ней ( 29.11: «Январь 52» было непонятно) */
      return svg(cw, ch, D, `<path d="${area}" ${U} style="fill:${mix(GREEN, k)}"/><path d="${area}" ${L} style="fill:${mix(RED, k)}"/>
        <line x1="${r1(x0)}" x2="${r1(F.cw)}" y1="${r1(yb)}" y2="${r1(yb)}" style="stroke:${c.tertiary};stroke-width:1"/>
        ${label(x0 - 4, yb + 16, `Уровень января, ${fmt(b)}`)}
        <path d="${curve(fp, sm)}" ${U} style="${stroke(ctx, GREEN)}"/><path d="${curve(fp, sm)}" ${L} style="${stroke(ctx, RED)}"/>
        ${sel ? ring(x0, yb, c.secondary, 3.5) : ''}${guide(x, y + 6, F.base, col)}${dot(ctx, x, y, col)}${monthsRow(F, sel, M.now)}${hits(F, M.now)}`);
    };
    return layout(ctx, {
      title: S.title,
      chart,
      color: col,
      num: fmt(f),
      capS: `${FULL[sel]} · <span class="${cls}">${signed(f - b)} к${NB}январю</span>`,
      side: `<div class="kit-cap">${FULL[sel]} ${data.year}</div>${bigT(fmt(f), UNIT, 40)}
        <div class="kit-cap"><span class="${cls}">${signed(f - b)} ${UNIT} к${NB}январю</span></div>
        <div class="kit-cap small">в${NB}январе ${fmt(b)}, ${up ? 'рост' : 'спад'}${NB}${pct(Math.abs(chg))}</div>`,
    });
  }
  sections.push({
    id: 'number',
    title: 'Число главное',
    note: nb('Крупное число прямо на графике или изменение к точке отсчёта, как у котировок'),
    variants: [
      {
        id: 'num-end',
        name: 'Число у конца линии',
        why: 'Число стоит на высоте выбранной точки, глаз идёт по линии прямо к нему. Отдельного блока нет, графику больше места',
        from: 'прямые подписи, Клаус Уилке; FT, подпись последнего значения',
        recharts: 'средне: Label у последней точки своим слоем',
        slots: S2,
        render: vNumEnd,
      },
      {
        id: 'num-base',
        name: 'От начала года, как котировки',
        why: 'Тонкая линия на уровне января: выше зелёным, ниже красным. Кнопка цветом графика',
        from: 'котировки акций: Робинхуд, Apple «Акции»',
        recharts: 'сложно: заливка по знаку разницы считается в обёртке',
        slots: S2,
        render: vNumBase,
      },
    ],
  });

  /* =====================================================================
     Раздел. Несколько рядов, цвета в общем порядке Kit.c.data
     ===================================================================== */
  /* Продажи по каналам, в сумме дают продажи из общих данных */
  const CUR = data.current;
  const CH = [
    { name: 'Розница', values: [22, 24, 23, 26, 25, 28, 27, 26, 30, 31, 33, null] },
    { name: 'Бизнес', values: [14, 15, 15, 16, 17, 18, 17, 17, 19, 21, 22, null] },
    { name: 'Онлайн', values: [7, 9, 10, 11, 11, 13, 13, 14, 16, 17, 19, null] },
    { name: 'Партнёры', values: [9, 10, 9, 10, 8, 11, 9, 7, 9, 10, 10, null] },
  ];
  /* Продажи по регионам: шесть рядов для фокуса на одном */
  const REG = [['Центр', 40, 0.3, 2.5], ['Северо-Запад', 24, 0.55, 2], ['Юг', 21, 0.08, 2], ['Урал', 17, 0.3, 1.6], ['Сибирь', 15, -0.12, 1.4], ['Волга', 11, 0.7, 1]].map(
    ([name, b, t, a], k) => ({ name, values: Array.from({ length: N }, (_, i) => (i > CUR ? null : Math.round(b * (1 + (t * i) / 10) + a * Math.sin(i * 0.9 + k * 1.7)))) }),
  );
  /* Два ряда по дням октября, как в примере: остатки на счетах, млн ₽ */
  function walk(seed, start, vol, drift) {
    let s = seed;
    const rnd = () => (s = (s * 16807) % 2147483647) / 2147483647;
    let v = start;
    return Array.from({ length: 31 }, (_, i) => (i ? (v += (rnd() - 0.5) * vol + drift) : v));
  }
  const PAIR = [
    { name: 'Розница', values: walk(32, 54, 2.6, -0.05) },
    { name: 'Бизнес', values: walk(28, 47, 2.3, 0.1) },
  ];
  /* Раздвижка подписей у концов линий */
  function spread(items, lo, hi, gap) {
    items.sort((a, b) => a.y - b.y);
    items.forEach((it) => (it.ly = clamp(it.y, lo, hi)));
    for (let i = 1; i < items.length; i++) items[i].ly = Math.max(items[i].ly, items[i - 1].ly + gap);
    for (let i = items.length - 1; i >= 0; i--) items[i].ly = Math.min(items[i].ly, i === items.length - 1 ? hi : items[i + 1].ly - gap);
    return items;
  }
  const lineHit = (i, d) => `<path data-i="${i}" d="${d}" style="fill:none;stroke:transparent;stroke-width:14"/>`;
  const chgPct = (a, b) => Math.round((b / a - 1) * 100);

  /* Пример 27.11 в стиле набора (её комментарий 29.11): заголовок и чип периода, числа справа,
     ряды подписаны точкой своего цвета, выбранный день голубым, кнопка. Наведение показывает, щелчок закрепляет */
  function vPair(ctx) {
    const n = 31;
    const last = n - 1;
    const sel = clamp(ctx.sel ?? last, 0, last);
    const info = PAIR.map((s, k) => {
      const d = s.values[sel] - s.values[0];
      return { name: s.name, color: c.data[k], d, p: (d / s.values[0]) * 100, cls: d >= 0 ? 'kit-pos' : 'kit-neg' };
    });
    const nameRow = (it) =>
      `<div class="kit-cap small kit-ellipsis" style="display:flex;gap:6px;align-items:center"><span style="width:8px;height:8px;border-radius:50%;background:${it.color};flex:none"></span>${it.name}</div>`;
    const chart = (cw, ch) => {
      const all = PAIR.flatMap((s) => s.values);
      const F = frame(cw, ch, Math.min(...all), Math.max(...all), { n, top: 12, padLo: 0.08, padHi: 0.08 });
      const D = [];
      const x = F.xc(sel);
      const L = clipRect(D, -10, -10, x + 10, ch + 20);
      const R = clipRect(D, x, -10, cw, ch + 20);
      let lines = '';
      let dots = '';
      PAIR.forEach((s, k) => {
        const d = curve(ptsOf(F, s.values), false);
        lines += `<path d="${d}" ${R} style="${stroke(ctx, MUTED, 0.8)}"/><path d="${d}" ${L} style="${stroke(ctx, c.data[k], 0.8)}"/>`;
        dots += dot(ctx, x, F.y(s.values[sel]), c.data[k], 4);
      });
      const wideC = cw > 250;
      let dates = '';
      /* выбранный день голубым без подложки ( 29.11), опорные даты уступают ему место по ширине подписи */
      const sx = clamp(x, 20, cw - 20);
      const sw = textW(`${sel + 1} окт`) / 2;
      (wideC ? [0, 7, 14, 21, 28] : [0, 14, 28]).forEach((i) => {
        const dx = clamp(F.xc(i), 18, cw - 18);
        if (i === sel || Math.abs(dx - sx) < sw + textW(`${i + 1} окт`) / 2 + 2) return;
        dates += label(dx, F.base + 17, `${i + 1}${NB}окт`, { anchor: 'middle', color: c.secondary });
      });
      dates += label(sx, F.base + 17, `${sel + 1}${NB}окт`, { anchor: 'middle', color: c.accentText, weight: 600 });
      const hitsD = Array.from({ length: n }, (_, i) => `<rect data-i="${i}" x="${r1(F.xs(i))}" y="0" width="${r1(F.slot)}" height="${r1(ch)}" style="fill:transparent"/>`).join('');
      return svg(cw, ch, D, `${lines}${guide(x, F.top - 8, F.base, c.tertiary)}${dots}${dates}${hitsD}`);
    };
    const side = info
      .map((it, k) => `<div style="${k ? 'margin-top:10px' : ''}">${nameRow(it)}${bigT(Kit.signedPct(it.p, 1), '', 32)}
        <div class="kit-cap small"><span class="${it.cls}">${signed(it.d, 1)} ${UNIT}</span> с${NB}1${NB}окт</div></div>`)
      .join('');
    const bottom = `<div style="display:flex;gap:14px">${info
      .map((it) => `<div style="min-width:0">${nameRow(it)}${bigT(Kit.signedPct(it.p, 1), '', 24)}<div class="kit-cap small kit-ellipsis"><span class="${it.cls}">${signed(it.d, 1)} ${UNIT}</span></div></div>`)
      .join('')}</div>`;
    return layout(ctx, { title: 'Остатки на счетах', short: 'Остатки', chip: 'Октябрь', chart, chS: 112, bottom, side });
  }

  function vEnds(ctx) {
    const sel = ctx.sel;
    const totalOf = (i) => CH.reduce((a, s) => a + s.values[i], 0);
    const chart = (cw, ch) => {
      const LW = 92;
      const all = CH.flatMap((s) => s.values.filter((v) => v != null));
      const F = frame(cw - LW, ch, Math.min(...all), Math.max(...all), { n: CUR + 1, top: 10, padLo: 0.08, padHi: 0.06 });
      F.rowMax = cw - 4; /* нижний ряд под подписями рядов свободен, квартал может зайти туда */
      const sm = smooth(ctx);
      const order = CH.map((_, k) => k).sort((a, b) => (a === sel) - (b === sel));
      let s = '';
      let hitsS = '';
      order.forEach((k) => {
        const on = sel == null || sel === k;
        const d = curve(ptsOf(F, CH[k].values, 0, CUR), sm);
        s += `<path d="${d}" style="${stroke(ctx, on ? c.data[k] : MUTED, sel === k ? 1.1 : 0.85)}"/>`;
        hitsS += lineHit(k, d);
      });
      const items = spread(CH.map((ser, k) => ({ k, y: F.y(ser.values[CUR]) })), F.top + 4, F.base - 4, 16);
      /* в 250 подписи ровным столбиком с одинаковым шагом, порядок как у концов линий */
      if (!ctx.wide) items.forEach((it, j) => (it.ly = F.top + 4 + (j * (F.base - F.top - 8)) / (items.length - 1)));
      const lx = F.cw + 10;
      items.forEach((it) => {
        const ser = CH[it.k];
        const on = sel == null || sel === it.k;
        const ex = F.xc(CUR);
        const ey = F.y(ser.values[CUR]);
        s += `<circle cx="${r1(ex)}" cy="${r1(ey)}" r="3.5" style="fill:${on ? c.data[it.k] : MUTED}"/>`;
        hitsS += `<g data-i="${it.k}"><circle cx="${r1(lx + 3)}" cy="${r1(it.ly)}" r="3" style="fill:${on ? c.data[it.k] : MUTED}"/>${label(lx + 11, it.ly + 4, `<tspan style="fill:${on ? c.ink : c.tertiary};font-weight:600">${fmt(ser.values[CUR])}</tspan> ${ser.name}`, { color: on ? c.secondary : c.tertiary })}</g>`;
      });
      return svg(cw, ch, [], s + monthsRow(F, null, CUR) + hitsS);
    };
    const v = sel == null ? totalOf(CUR) : CH[sel].values[CUR];
    const from = sel == null ? totalOf(0) : CH[sel].values[0];
    const cls = v >= from ? 'kit-pos' : 'kit-neg';
    const who = sel == null ? 'все каналы' : CH[sel].name;
    return layout(ctx, {
      title: 'Продажи по каналам',
      short: 'По каналам',
      chart,
      num: fmt(v),
      capS: `${who} · <span class="${cls}">${Kit.signedPct(chgPct(from, v))}</span> с${NB}января`,
      side: `<div class="kit-cap">${FULL[CUR]}, ${who}</div>${bigT(fmt(v), UNIT, 40)}
        <div class="kit-cap"><span class="${cls}">${Kit.signedPct(chgPct(from, v))}</span> с${NB}января</div>
        ${sel == null ? '' : `<div class="kit-cap small">${pct(Math.round((v / totalOf(CUR)) * 100))} всех продаж</div>`}`,
    });
  }

  function vMany(ctx) {
    const sel = clamp(ctx.sel ?? 1, 0, REG.length - 1);
    const r = REG[sel];
    const v = r.values[CUR];
    const chg = chgPct(r.values[0], v);
    const cls = chg >= 0 ? 'kit-pos' : 'kit-neg';
    const rank = [...REG].sort((a, b) => b.values[CUR] - a.values[CUR]).indexOf(r) + 1;
    const chart = (cw, ch) => {
      const LW = ctx.wide ? 96 : 0;
      const all = REG.flatMap((s) => s.values.filter((x) => x != null));
      const F = frame(cw - LW, ch, Math.min(...all), Math.max(...all), { n: CUR + 1, top: 10, padLo: 0.06, padHi: 0.06 });
      const sm = smooth(ctx);
      let s = '';
      let hitsS = '';
      REG.forEach((ser, k) => {
        const d = curve(ptsOf(F, ser.values, 0, CUR), sm);
        hitsS += lineHit(k, d);
        if (k !== sel) s += `<path d="${d}" style="${stroke(ctx, MUTED, 0.7)}"/>`;
      });
      const p = ptsOf(F, r.values, 0, CUR);
      const e = p[p.length - 1];
      s += `<path d="${curve(p, sm)}" style="${stroke(ctx, c.accent, 1.1)}"/>${dot(ctx, e[0], e[1])}`;
      if (LW) s += label(F.cw + 12, e[1] + 4, r.name, { color: c.accentText, weight: 600 });
      return svg(cw, ch, [], s + monthsRow(F, null, CUR) + hitsS);
    };
    return layout(ctx, {
      title: 'Продажи по регионам',
      short: 'По регионам',
      chart,
      num: fmt(v),
      capS: `${r.name} · <span class="${cls}">${Kit.signedPct(chg)}</span>`,
      side: `<div class="kit-cap kit-ellipsis">${r.name}</div>${bigT(fmt(v), UNIT, 40)}
        <div class="kit-cap"><span class="${cls}">${Kit.signedPct(chg)}</span> с${NB}января</div>
        <div class="kit-cap small">${rank}-е место из${NB}${REG.length}</div>`,
    });
  }

  function vSmall(ctx) {
    const sel = clamp(ctx.sel ?? 2, 0, CH.length - 1);
    const all = CH.flatMap((s) => s.values.filter((x) => x != null));
    const lo = Math.min(...all);
    const hi = Math.max(...all);
    const cols = ctx.wide ? 4 : 2;
    const pad = ctx.wide ? 8 : 6;
    const pw = Math.floor((ctx.w - 32 - (cols - 1) * 8) / cols) - pad * 2;
    const sh = ctx.wide ? 70 : 40;
    const sm = smooth(ctx);
    const panels = CH.map((s, k) => {
      const on = k === sel;
      const F = frame(pw, sh, lo, hi, { labelH: 0, top: 5, padLo: 0.04, padHi: 0.04 });
      const p = ptsOf(F, s.values, 0, CUR, (i) => 5 + ((pw - 10) * i) / CUR);
      const e = p[p.length - 1];
      const line = `<svg width="${pw}" height="${sh}" viewBox="0 0 ${pw} ${sh}">${on ? under(ctx, { base: sh }, p, c.accent, sm) : ''}
        <path d="${curve(p, sm)}" style="${stroke(ctx, on ? c.accent : MUTED, 0.8)}"/><circle cx="${r1(e[0])}" cy="${r1(e[1])}" r="3" style="fill:${on ? c.accent : MUTED}"/></svg>`;
      const v = s.values[CUR];
      const head = ctx.wide
        ? `<div class="kit-cap small kit-ellipsis">${s.name}</div><div style="font-size:20px;line-height:24px">${fmt(v)}</div>`
        : `<div style="display:flex;justify-content:space-between;gap:6px;font-size:12px;line-height:16px"><span class="kit-ellipsis" style="color:${c.secondary}">${s.name}</span><strong style="font-weight:600">${fmt(v)}</strong></div>`;
      return `<div data-i="${k}" style="padding:${pad}px;border-radius:12px;background:${on ? mix(c.accent, 9) : 'transparent'};min-width:0">${head}<div style="margin-top:4px">${line}</div></div>`;
    }).join('');
    const s = CH[sel];
    const chg = chgPct(s.values[0], s.values[CUR]);
    const body = `<div style="display:grid;grid-template-columns:repeat(${cols},1fr);gap:4px 8px;margin-top:8px">${panels}</div><div class="kit-spacer"></div>
      <div class="kit-row" style="align-items:center"><div class="kit-cap small kit-ellipsis">${s.name} · <span class="${chg >= 0 ? 'kit-pos' : 'kit-neg'}">${Kit.signedPct(chg)}</span> с${NB}января${ctx.wide ? ', шкала общая' : ''}</div>${open()}</div>`;
    return card(ctx, { title: ctx.wide ? 'Продажи по каналам' : 'По каналам', body });
  }

  function vSlope(ctx) {
    const sel = clamp(ctx.sel ?? 2, 0, CH.length - 1);
    const s0 = CH[sel];
    const a = s0.values[0];
    const b = s0.values[CUR];
    const chg = chgPct(a, b);
    const cls = chg >= 0 ? 'kit-pos' : 'kit-neg';
    const chart = (cw, ch) => {
      const LL = 30;
      const RL = 84;
      const x0 = LL;
      const x1 = cw - RL;
      const vals = CH.flatMap((s) => [s.values[0], s.values[CUR]]);
      const F = frame(cw, ch, Math.min(...vals), Math.max(...vals), { labelH: 0, top: 26, padLo: 0.05, padHi: 0.04 });
      const order = CH.map((_, k) => k).sort((p, q) => (p === sel) - (q === sel));
      let s = label(x0, 12, MON[0], { anchor: 'middle', color: c.tertiary }) + label(x1, 12, MON[CUR], { anchor: 'middle', color: c.ink, weight: 600 });
      let hitsS = '';
      order.forEach((k) => {
        const on = k === sel;
        const col = on ? c.accent : MUTED;
        const ya = F.y(CH[k].values[0]);
        const yb = F.y(CH[k].values[CUR]);
        const d = `M${x0},${r1(ya)}L${r1(x1)},${r1(yb)}`;
        s += `<path d="${d}" style="${stroke(ctx, col, on ? 1 : 0.8)}"/><circle cx="${x0}" cy="${r1(ya)}" r="3.5" style="fill:${col}"/><circle cx="${r1(x1)}" cy="${r1(yb)}" r="3.5" style="fill:${col}"/>`;
        hitsS += lineHit(k, d);
      });
      spread(CH.map((ser, k) => ({ k, y: F.y(ser.values[0]) })), F.top, F.base, 15).forEach((it) => {
        s += label(x0 - 9, it.ly + 4, fmt(CH[it.k].values[0]), { anchor: 'end', color: it.k === sel ? c.ink : c.tertiary, weight: it.k === sel ? 600 : 400 });
      });
      spread(CH.map((ser, k) => ({ k, y: F.y(ser.values[CUR]) })), F.top, F.base, 15).forEach((it) => {
        const on = it.k === sel;
        hitsS += `<g data-i="${it.k}">${label(x1 + 9, it.ly + 4, `<tspan style="fill:${on ? c.ink : c.tertiary};font-weight:600">${fmt(CH[it.k].values[CUR])}</tspan> ${CH[it.k].name}`, { color: on ? c.accentText : c.tertiary, weight: on ? 600 : 400 })}</g>`;
      });
      return svg(cw, ch, [], s + hitsS);
    };
    return layout(ctx, {
      title: 'Продажи по каналам',
      short: 'По каналам',
      chart,
      num: fmt(b),
      capS: `${s0.name} · <span class="${cls}">${Kit.signedPct(chg)}</span> за${NB}год`,
      side: `<div class="kit-cap">${s0.name}</div>${bigT(fmt(b), UNIT, 40)}
        <div class="kit-cap"><span class="${cls}">${Kit.signedPct(chg)}</span> с${NB}января</div>
        <div class="kit-cap small">было ${fmt(a)} в${NB}январе</div>`,
    });
  }

  /* по примеру, который понравился: этот раздел вторым, сразу после «Фокуса» */
  sections.splice(1, 0, {
    id: 'multi',
    title: 'Несколько рядов',
    note: nb('Цвета рядов в общем порядке набора: синий, орхидея, фуксия, весна. Наведение на линию или подпись выделяет ряд, щелчок закрепляет'),
    variants: [
      {
        id: 'multi-pair',
        name: 'Два ряда, как в примере',
        why: 'Пример, который понравился, в стиле набора: числа справа, ряды подписаны точкой своего цвета, выбранный день голубым',
        from: 'пример 27.11, доработан по её комментарию 29.11',
        recharts: 'средне: два Line, серый хвост обрезкой, числа справа своей вёрсткой',
        slots: S2,
        render: vPair,
      },
      {
        id: 'multi-ends',
        name: 'Подписи у концов линий',
        why: 'Вместо легенды имя и значение у конца каждой линии. В 250 подписи ровным столбиком, время кварталами',
        from: 'прямые подписи: Клаус Уилке, Нафлик',
        recharts: 'средне: раздвижку подписей считает обёртка',
        slots: S2,
        render: vEnds,
      },
      {
        id: 'multi-focus',
        name: 'Фокус на одном ряде из многих',
        why: 'Шесть линий серым, одна цветом. Видно и общую картину, и выбранный регион, без шести цветов',
        from: 'FT Visual Vocabulary; Клаус Уилке, выделение одного ряда',
        recharts: 'легко: цвет Line по выбору, наведение на линию',
        slots: S2,
        render: vMany,
      },
      {
        id: 'multi-small',
        name: 'Малые множители',
        why: 'Каждый ряд в своей клетке, шкала общая. Линии не путаются, размер честный',
        from: 'Эдвард Тафти, small multiples; From Data to Viz',
        recharts: 'легко: четыре маленьких LineChart с общим domain',
        slots: S2,
        render: vSmall,
      },
      {
        id: 'multi-slope',
        name: 'Было и стало',
        why: 'Когда важны только начало и конец: наклон показывает рост, подписи с обеих сторон',
        from: 'slope chart: FT Visual Vocabulary, Стивен Фью',
        recharts: 'легко: LineChart из двух точек, подписи LabelList',
        slots: S2,
        render: vSlope,
      },
    ],
  });

  /* =====================================================================
     Раздел. Узкий диапазон: численность
     ===================================================================== */
  const HEAD = [11980, 11995, 12010, 12002, 12030, 12045, 12060, 12041, 12070, 12095, 12115, null];
  function vRangeData(ctx) {
    const sel = selOf(ctx, CUR);
    const vals = HEAD.slice(0, CUR + 1);
    const lo = Math.min(...vals);
    const hi = Math.max(...vals);
    const chart = (cw, ch) => {
      const F = frame(cw, ch, lo, hi, { top: 22, padLo: 0.45, padHi: 0.1 });
      const sm = smooth(ctx);
      const fp = ptsOf(F, HEAD, 0, CUR);
      const x = F.xc(sel);
      const y = F.y(HEAD[sel]);
      const iMin = vals.indexOf(lo);
      const iMax = vals.indexOf(hi);
      /* самое большое и самое малое значения ровными тонкими линиями во всю ширину, подписи столбиком у левого края:
         большее над своей линией, меньшее под своей. Справа стоит выбранный месяц, там подписи мешали ( 29.11) */
      const lvl = (v, below) => {
        const yy = F.y(v);
        return `<line x1="0" x2="${r1(cw)}" y1="${r1(yy)}" y2="${r1(yy)}" style="stroke:${c.track};stroke-width:1"/>` +
          label(0, below ? yy + 15 : yy - 5, fmt(v), { color: c.secondary });
      };
      const marks = lvl(hi, false) + lvl(lo, true);
      return svg(cw, ch, [], `${marks}${under(ctx, F, fp, c.accent)}<path d="${curve(fp, sm)}" style="${stroke(ctx, c.accent)}"/>
        ${guide(x, y + 6, F.base)}${dot(ctx, x, y)}${monthsRow(F, sel, CUR)}${hits(F, CUR)}`);
    };
    const m = sel ? HEAD[sel] - HEAD[sel - 1] : 0;
    return layout(ctx, {
      title: 'Численность',
      chart,
      num: fmt(HEAD[sel]),
      unit: 'чел',
      capS: `${FULL[sel]} · ${signed(m)} за${NB}месяц`,
      side: `<div class="kit-cap">${FULL[sel]} ${data.year}</div>${bigT(fmt(HEAD[sel]), 'чел', 32)}
        <div class="kit-cap">${signed(m)} за${NB}месяц</div>
        <div class="kit-cap small">${signed(HEAD[sel] - HEAD[0])} с${NB}января</div>`,
    });
  }
  function vRangeDelta(ctx) {
    const sel = selOf(ctx, CUR);
    const d = HEAD.map((v) => (v == null ? null : v - HEAD[0]));
    const dv = d.slice(0, CUR + 1);
    const chart = (cw, ch) => {
      const F = frame(cw, ch, Math.min(0, ...dv), Math.max(...dv), { top: 18, padLo: 0.12, padHi: 0.08 });
      const sm = smooth(ctx);
      const fp = ptsOf(F, d, 0, CUR);
      const z = F.y(0);
      const area = curve(fp, sm) + `L${r1(fp[fp.length - 1][0])},${r1(z)}L${r1(fp[0][0])},${r1(z)}Z`;
      const x = F.xc(sel);
      const y = F.y(d[sel]);
      return svg(cw, ch, [], `<path d="${area}" style="fill:${mix(c.accent, Math.max(ctx.v.fill, 0.06) * 100)}"/>
        <line x1="0" x2="${r1(cw)}" y1="${r1(z)}" y2="${r1(z)}" style="stroke:${c.tertiary};stroke-width:1.2;stroke-dasharray:3 4"/>
        ${label(cw, z - 6, `Январь ${fmt(HEAD[0])}`, { anchor: 'end' })}
        <path d="${curve(fp, sm)}" style="${stroke(ctx, c.accent)}"/>${guide(x, y + 6, F.base)}${dot(ctx, x, y)}${monthsRow(F, sel, CUR)}${hits(F, CUR)}`);
    };
    return layout(ctx, {
      title: 'Численность',
      chart,
      num: signed(d[sel]),
      unit: 'чел',
      capS: `с${NB}января · всего ${fmt(HEAD[sel])}`,
      side: `<div class="kit-cap">${FULL[sel]} ${data.year}</div>${bigT(signed(d[sel]), 'чел', 40)}
        <div class="kit-cap">с${NB}начала года</div>
        <div class="kit-cap small">всего ${fmt(HEAD[sel])} чел</div>`,
    });
  }
  sections.push({
    id: 'range',
    title: 'Узкий диапазон: численность',
    note: nb('Численность меняется на доли процента. Шкала от нуля положила бы линию полосой у верха, поэтому шкала по данным или изменение от января'),
    variants: [
      {
        id: 'range-data',
        name: 'Шкала по данным',
        why: 'Шкала от самого малого до самого большого значения, оба уровня тонкими линиями с подписью. Колебания видны',
        from: 'Клаус Уилке, шкала по данным для линии; Стивен Фью',
        recharts: 'легко: domain по данным, подписи двух точек',
        slots: S2,
        render: vRangeData,
      },
      {
        id: 'range-delta',
        name: 'Изменение от января',
        why: 'Главное число сразу ответ: «+135 человек с начала года». Линия от нуля января, вопрос шкалы снят',
        from: 'индекс к базе, FT Visual Vocabulary',
        recharts: 'легко: ряд разниц считает обёртка, ReferenceLine на нуле',
        slots: S2,
        render: vRangeDelta,
      },
    ],
  });

  sections.forEach((sec) =>
    sec.variants.forEach((vr) => {
      const r = vr.render;
      vr.render = (ctx) => {
        TICKS = ctx.v.ticks || 'quarters';
        return r(ctx);
      };
    }),
  );

  Kit.page({
    id: 'liniya',
    title: 'Линия',
    lead: nb('Оставлены варианты, отмеченные 29.11, и доработаны по её комментариям. Наведите на месяц, щелчок закрепляет'),
    /* отметки 29.11, остальные 15 вариантов остаются в коде */
    chosen: ['multi-pair', 'multi-ends', 'future-dash', 'num-base', 'range-data'],
    controls: [
      { id: 'now', label: 'Сейчас', type: 'seg', options: [['10', 'Ноябрь'], ['7', 'Август']], value: '10' },
      { id: 'curve', label: 'Линия', type: 'seg', options: [['smooth', 'Плавная'], ['straight', 'Ломаная']], value: 'smooth' },
      { id: 'line', label: 'Толщина', type: 'range', min: 1.5, max: 4, step: 0.5, value: 2.5, unit: 'px' },
      { id: 'fill', label: 'Заливка', type: 'range', min: 0, max: 0.3, step: 0.05, value: 0.1, unit: '%' },
      { id: 'glow', label: 'Свечение', type: 'range', min: 0, max: 1, step: 0.1, value: 0.5, unit: '%' },
      { id: 'ticks', label: 'Когда месяцы не помещаются', type: 'seg', options: [['quarters', 'Кварталы'], ['skip', 'Через один']], value: 'quarters' },
    ],
    sections,
  });
})();
