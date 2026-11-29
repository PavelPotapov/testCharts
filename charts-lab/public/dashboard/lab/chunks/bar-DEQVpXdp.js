import { r as xt, j as e, bT as me, bM as ut, ap as K, d2 as ye, X as pe, Y as je, bS as mt, d3 as be, bN as ge } from "./dash-entry-FlI7fUkx.js";
import { u as ke, c as ve, a as we, m as Pt, F as Se, I as Me } from "./shared-pmFfC0J9.js";
import { C as $e } from "./CartesianGrid-Cp8nCtRx.js";
const Ne = (v) => Math.round(v * 100) + "%";
function Fe(v, m, r = 5) {
  const w = Math.min(0, v), $ = Math.max(0, m), N = ($ - w || 1) / Math.max(1, r), X = 10 ** Math.floor(Math.log10(N)), B = [1, 2, 2.5, 5, 10].map((E) => E * X).find((E) => E >= N * 0.999) ?? N, U = Math.floor(w / B + 1e-9) * B, A = Math.ceil($ / B - 1e-9) * B, J = [];
  for (let E = U; E <= A + B / 2; E += B)
    J.push(+E.toFixed(10));
  return { domain: [U, A], ticks: J };
}
function Oe(v, m, r) {
  let w = 0, $ = 0;
  for (const N of v) {
    let X = 0, B = 0;
    for (const U of m) {
      const A = N[U];
      typeof A == "number" && (r ? A >= 0 ? X += A : B += A : (w = Math.min(w, A), $ = Math.max($, A)));
    }
    w = Math.min(w, B), $ = Math.max($, X);
  }
  return [w, $];
}
function Ae(v, m, r) {
  if (!m || r === "none")
    return v;
  const w = r === "desc" ? -1 : 1;
  return [...v].sort(($, N) => w * ((Number($[m]) || 0) - (Number(N[m]) || 0)));
}
function We(v, m, r) {
  if (r === "none" || !v.length)
    return -1;
  if (r === "last" || !m)
    return v.length - 1;
  let w = 0;
  return v.forEach(($, N) => {
    (Number($[m]) || 0) > (Number(v[w][m]) || 0) && (w = N);
  }), w;
}
const Be = {
  gap: 7,
  width: 2.6,
  opacity: 0.3,
  background: 0.04,
  outline: 0
};
function Tt({ id: v, color: m, look: r }) {
  return e.jsxs("pattern", { id: v, patternUnits: "userSpaceOnUse", width: r.gap, height: r.gap, patternTransform: "rotate(45)", children: [e.jsx("rect", { width: r.gap, height: r.gap, fill: m, fillOpacity: r.background }), e.jsx("rect", { width: r.width, height: r.gap, fill: m, fillOpacity: r.opacity })] });
}
function Pe({ data: v, categoryKey: m, series: r, title: w, height: $, motion: N, tooltip: X, legendPosition: B, chartTheme: U, barGap: A, minPointSize: J, track: E = !1, valueLabels: nt = !1, tooltipShared: Ut, axes: S, grid: qt = !0, barSize: yt = 16, bandFill: it = 0, radius: pt = 4, corners: Ht = "end", horizontal: o = !1, stacked: Kt = !1, mode: Xt, frontWidth: Yt = 0.56, fills: Q = {}, segmentGap: jt = 0, sort: Zt = "none", focus: I = "none", muteOthers: Gt = !0, mutedOpacity: bt = 0.28, labelChip: gt = !1, selectedIndex: _t, onSelect: lt, target: s, mutedFill: kt = "solid", selectedValue: ct = !1, endLabels: vt = !1, status: Y, selectedGlow: V = 0, surface: Jt, currentIndex: C, currentMark: Z = "none", hatch: Qt, currentText: wt = "сейчас", valueTicks: It = 5, tickEvery: z }) {
  var Ct, Et, Rt;
  const St = ke(U), x = {
    ...St,
    surface: Jt ?? St.surface
  }, G = xt.useId().replace(/:/g, ""), Mt = xt.useRef(!1), W = Xt ?? (Kt ? "stacked" : "grouped"), R = W === "stacked" || W === "percent", y = Ae(v, (Ct = r[0]) == null ? void 0 : Ct.key, Zt), [ot, Vt] = xt.useState(null), zt = We(y, (Et = r[0]) == null ? void 0 : Et.key, I), D = I === "none" ? -1 : _t ?? (ot != null && ot < y.length ? ot : zt), te = D >= 0 ? String(((Rt = y[D]) == null ? void 0 : Rt[m]) ?? "") : void 0, rt = x.referenceStroke, st = ve(x, S, o, !o), ee = y.some((t) => r.some(({ key: l }) => {
    const n = t[l];
    return typeof n == "number" && n < 0;
  })), $t = it > 0, ne = $t ? {
    barCategoryGap: `${(100 - it) / 2}%`,
    barGap: W === "overlap" ? `-${it}%` : A
  } : {
    barGap: W === "overlap" ? -yt : A
  }, ie = (t, l, n) => {
    var a;
    let i = Q[t] ?? "solid";
    if (Y && t === ((a = r[0]) == null ? void 0 : a.key)) {
      const f = y[l], h = Number(f == null ? void 0 : f[t]), c = Number(f == null ? void 0 : f[Y.planKey]);
      Number.isFinite(h) && Number.isFinite(c) && h < c && (i = Y.missed);
    }
    return n && kt === "hatch" && i === "solid" && (i = "hatch"), i;
  }, tt = { ...Be, ...Qt }, le = (t, l, n, i) => {
    const a = n ? rt : l;
    return i === "hatch" ? {
      fill: `url(#${G}-${t}-${n ? "m" : "a"})`,
      ...tt.outline > 0 && {
        stroke: a,
        strokeOpacity: tt.outline,
        strokeWidth: 1
      }
    } : i === "light" ? { fill: a, fillOpacity: n ? bt * 0.6 : 0.34 } : i === "outline" ? { fill: "none", stroke: a, strokeWidth: 1.5 } : { fill: a, fillOpacity: n ? bt : 1 };
  }, ce = (t, l, n) => (i) => {
    const { x: a, y: f, width: h, height: c, index: j } = i;
    if (!h || !c)
      return e.jsx("g", {});
    const d = i.value, b = Array.isArray(d) ? d[1] - d[0] : d, p = Gt && D >= 0 && j !== D;
    let g = Math.min(a, a + h), u = Math.min(f, f + c), k = Math.abs(h), F = Math.abs(c);
    if (W === "overlap" && n) {
      const H = Math.min(1, Math.max(0.2, Yt));
      o ? (u += F * (1 - H) / 2, F *= H) : (g += k * (1 - H) / 2, k *= H);
    }
    const O = R ? jt : 0;
    O > 0 && (o ? (g += O / 2, k = Math.max(0, k - O)) : (u += O / 2, F = Math.max(0, F - O)));
    const M = R && O === 0 ? 0 : pt, q = b >= 0, et = Ht === "all" || R && O > 0 ? [M, M, M, M] : o ? q ? [0, M, M, 0] : [M, 0, 0, M] : q ? [M, M, 0, 0] : [0, 0, M, M], L = ie(t, j, p);
    if (L === "tick") {
      const Dt = p ? rt : x.text ?? l, Lt = o ? q ? g + k - 3 : g : q ? u : u + F - 3;
      return o ? e.jsx("rect", { x: Lt, y: u - 2, width: 3, height: F + 4, rx: 1.5, fill: Dt }) : e.jsx("rect", { x: g - 2, y: Lt, width: k + 4, height: 3, rx: 1.5, fill: Dt });
    }
    const P = le(t, l, p, L), T = P.stroke ? 0.75 : 0, ht = V > 0 && j === D && !p;
    return e.jsx(ge, { filter: ht ? `url(#${G}-${t}-glow)` : void 0, x: g + T, y: u + T, width: Math.max(0, k - T * 2), height: Math.max(0, F - T * 2), radius: et, ...P, style: { cursor: I !== "none" ? "pointer" : void 0 } });
  }, Nt = r.map((t, l) => ({ s: t, front: l === 0 })).map(({ s: t, front: l }) => e.jsxs(me, { dataKey: t.key, name: t.label, fill: t.color, barSize: $t ? void 0 : yt, minPointSize: J, background: E ? { fill: x.bandFill } : !1, shape: ce(t.key, t.color, l), activeBar: !1, zIndex: W === "overlap" && l ? 310 : void 0, onClick: I !== "none" ? (n, i) => {
    Vt(i), lt == null || lt(y[i], i);
  } : void 0, ...we(N), children: [ct && l && D >= 0 && e.jsx(ut, { dataKey: t.key, content: (n) => xe(n, t.color) }), vt && e.jsx(ut, { dataKey: t.key, content: (n) => ue(n, t.label, (Q[t.key] ?? "solid") !== "tick") }), nt && (l || W !== "overlap") && e.jsx(ut, { dataKey: t.key, position: R ? "center" : o ? "right" : "top", offset: 6, fontSize: 12, fill: R ? x.surface : x.text, stroke: R ? void 0 : x.surface, strokeWidth: R ? void 0 : 3, paintOrder: "stroke", formatter: (n) => typeof n == "number" ? K(n) : String(n ?? "") })] }, t.key)), [oe, re] = Oe(y, r.map((t) => t.key), R), at = W === "percent" ? { domain: [0, 1], ticks: [0, 0.25, 0.5, 0.75, 1] } : Fe(Math.min(oe, s ? s.value : 0), Math.max(re, s ? s.value : 0), It), Ft = {
    type: "number",
    domain: at.domain,
    ticks: at.ticks,
    allowDataOverflow: !0,
    // Числа на оси дают общие части (formatAxisTick), свой формат только у 100%
    ...W === "percent" && { tickFormatter: Ne }
  }, se = o ? Math.min(240, Math.max(...y.map((t) => String(t[m] ?? "").length), 2) * ((S == null ? void 0 : S.fontSize) ?? 12) * 0.58 + 18) : 44, ae = Math.max(...y.map((t) => String(t[m] ?? "").length), 1), Ot = {
    type: "category",
    dataKey: m,
    tick: (t) => {
      var g, u, k, F, O, M, q, et;
      const l = Number(t.x ?? 0), n = Number(t.y ?? 0);
      if (!o && z) {
        const L = Number(t.index ?? ((g = t.payload) == null ? void 0 : g.index) ?? 0);
        if (L % z !== 0)
          return e.jsx("g", {});
        const P = (S == null ? void 0 : S.fontSize) ?? 12, T = C != null && L > C;
        return e.jsx("g", { transform: `translate(${l},${n})`, children: e.jsx("text", { x: -Number(((u = t.payload) == null ? void 0 : u.offset) ?? 0) + 2, y: 2 + (P + 10) / 2, dy: "0.35em", textAnchor: "start", fontSize: P, fill: x.text ?? t.fill, fillOpacity: T ? 0.4 : 0.8, children: String(((k = t.payload) == null ? void 0 : k.value) ?? "") }) });
      }
      if (!o) {
        const L = Number(t.index ?? ((F = t.payload) == null ? void 0 : F.index) ?? 0), P = 2 * Number(((O = t.payload) == null ? void 0 : O.offset) ?? 0), T = ae * ((S == null ? void 0 : S.fontSize) ?? 12) * 0.62 + 10, ht = P > 0 ? Math.max(1, Math.ceil(T / P)) : 1, H = D >= 0 ? D : y.length - 1;
        if (L !== C && (L - H) % ht !== 0)
          return e.jsx("g", {});
      }
      const i = Number(t.index ?? ((M = t.payload) == null ? void 0 : M.index) ?? -1), a = C != null && i === C, f = C != null && i > C, h = String(((q = t.payload) == null ? void 0 : q.value) ?? ""), c = (S == null ? void 0 : S.fontSize) ?? 12, j = gt && h === te, d = h.length * c * 0.6 + 14, b = c + 10, p = j ? (et = r[0]) == null ? void 0 : et.color : x.text ?? t.fill;
      return o ? e.jsxs("g", { transform: `translate(${l},${n})`, children: [j && e.jsx("rect", { x: -d + 6, y: -b / 2, width: d, height: b, rx: 8, fill: x.bandFill }), e.jsx("text", { x: 0, y: 0, dy: "0.35em", textAnchor: "end", fontSize: c, fill: p, fillOpacity: j ? 1 : 0.8, children: h })] }) : e.jsxs("g", { transform: `translate(${l},${n})`, children: [j && e.jsx("rect", { x: -d / 2, y: 2, width: d, height: b, rx: 8, fill: x.bandFill }), e.jsx("text", { x: 0, y: 2 + b / 2, dy: "0.35em", textAnchor: "middle", fontSize: c, fill: p, fillOpacity: j || a && Z === "bold" ? 1 : f ? 0.4 : 0.8, fontWeight: a && Z === "bold" ? 600 : void 0, children: h }), a && Z === "label" && e.jsx("text", { x: 0, y: 2 + b + 9, dy: "0.35em", textAnchor: "middle", fontSize: 10, fill: x.text, fillOpacity: 0.6, children: wt })] });
    },
    // Пропуск подписей решает categoryTick, Recharts рисует все.
    interval: 0
  }, _ = (s == null ? void 0 : s.place) ?? "pill", dt = nt && !o && !!s && _ === "pill", de = s ? `${s.label ?? "Цель"} ${K(s.value)}`.length * 6.9 + 18 : 0, ft = s ? Math.max(40, Math.ceil((s.label ?? "Цель").length * 7 + 14), Math.ceil(K(s.value).length * 7.6 + 14)) : 0, At = { current: Pt.top }, fe = (t, l, n, i) => {
    if (!s || y.length === 0)
      return;
    const a = n / y.length, f = at.domain[1] - s.value, h = f > 0 ? (l - At.current) / f : 0, c = y.map((d) => r.every((b, p) => {
      const g = d[b.key];
      if (typeof g != "number")
        return !0;
      const u = nt && (p === 0 || W !== "overlap");
      return (g - s.value) * h + (u ? 18 : 0) <= 5;
    })), j = Math.max(1, Math.ceil((i + 6) / a));
    for (let d = 0; d + j <= y.length; d++)
      if (c.slice(d, d + j).every(Boolean))
        return t + d * a + 4;
  }, he = (t) => {
    if (!s)
      return null;
    const l = t.viewBox ?? {}, n = l.x ?? 0, i = l.y ?? 0, a = `${s.label ?? "Цель"} ${K(s.value)}`, f = a.length * 6.9 + 18, h = 22, c = x.text ?? "#13181B", j = x.surface ?? "#FFFFFF";
    if (o)
      return e.jsxs("g", { pointerEvents: "none", children: [e.jsx("circle", { cx: n, cy: i + (l.height ?? 0), r: 3, fill: c }), e.jsx("rect", { x: n - f / 2, y: i - h - 4, width: f, height: h, rx: 8, fill: c }), e.jsx("text", { x: n, y: i - 4 - h / 2, dy: "0.35em", textAnchor: "middle", fontSize: 12, fill: j, children: a })] });
    const d = n + (l.width ?? 0), b = x.text ?? "#13181B";
    if (_ === "line")
      return e.jsxs("g", { pointerEvents: "none", children: [e.jsx("circle", { cx: n, cy: i, r: 3, fill: c }), e.jsx("circle", { cx: d, cy: i, r: 3, fill: c })] });
    if (_ === "end")
      return e.jsxs("g", { pointerEvents: "none", children: [e.jsx("circle", { cx: d, cy: i, r: 3, fill: c }), e.jsx("text", { x: d + ft - 16, y: i - 7, dy: "0.35em", textAnchor: "middle", fontSize: 12, fill: b, fillOpacity: 0.62, children: s.label ?? "Цель" }), e.jsx("text", { x: d + ft - 16, y: i + 7, dy: "0.35em", textAnchor: "middle", fontSize: 12, fontWeight: 600, fill: b, children: K(s.value) })] });
    if (_ === "above") {
      const g = a.length * 6.6, u = fe(n, i, l.width ?? 0, g);
      if (u == null && s.fallback === "line") {
        if (!Mt.current && s.onNoRoom) {
          Mt.current = !0;
          const k = s.onNoRoom;
          queueMicrotask(k);
        }
        return e.jsxs("g", { pointerEvents: "none", children: [e.jsx("circle", { cx: n, cy: i, r: 3, fill: c }), e.jsx("circle", { cx: d, cy: i, r: 3, fill: c })] });
      }
      if (u != null)
        return e.jsxs("g", { pointerEvents: "none", children: [e.jsx("circle", { cx: n, cy: i, r: 3, fill: c }), e.jsx("circle", { cx: d, cy: i, r: 3, fill: c }), e.jsxs("text", { x: u, y: i - 9, fontSize: 12, fill: b, children: [e.jsxs("tspan", { fillOpacity: 0.62, children: [s.label ?? "Цель", " "] }), e.jsx("tspan", { fontWeight: 600, children: K(s.value) })] })] });
    }
    const p = dt ? n - f - 12 : n;
    return e.jsxs("g", { pointerEvents: "none", children: [e.jsx("rect", { x: p, y: i - h / 2, width: f, height: h, rx: 8, fill: c }), e.jsx("path", { d: `M${p + f - 1},${i - 5} L${p + f + 6},${i} L${p + f - 1},${i + 5} Z`, fill: c }), e.jsx("text", { x: p + 9, y: i, dy: "0.35em", fontSize: 12, fill: j, children: a }), e.jsx("circle", { cx: dt ? n : p + f + 12, cy: i, r: 3, fill: c }), e.jsx("circle", { cx: d, cy: i, r: 3, fill: c })] });
  }, xe = (t, l) => {
    if (Number(t.index) !== D)
      return null;
    const i = Number(t.x ?? 0), a = Number(t.y ?? 0), f = Number(t.width ?? 0), h = Number(t.height ?? 0), c = Number(t.value);
    if (!Number.isFinite(c))
      return null;
    const j = K(c), d = j.length * 8.2 + 18, b = 24, p = x.text ?? "#13181B", g = x.surface ?? "#FFFFFF";
    if (o) {
      const F = i + Math.max(f, 0), O = a + h / 2;
      return e.jsxs("g", { pointerEvents: "none", children: [e.jsx("circle", { cx: F, cy: O, r: 4, fill: g, stroke: l, strokeWidth: 2 }), e.jsx("rect", { x: F + 10, y: O - b / 2, width: d, height: b, rx: 8, fill: p }), e.jsx("text", { x: F + 10 + d / 2, y: O, dy: "0.35em", textAnchor: "middle", fontSize: 14, fontWeight: 600, fill: g, children: j })] });
    }
    const u = i + f / 2, k = Math.min(a, a + h);
    return e.jsxs("g", { pointerEvents: "none", children: [e.jsx("rect", { x: u - d / 2, y: k - b - 12, width: d, height: b, rx: 8, fill: p }), e.jsx("path", { d: `M${u - 5},${k - 12.5} L${u},${k - 7} L${u + 5},${k - 12.5} Z`, fill: p }), e.jsx("text", { x: u, y: k - 12 - b / 2, dy: "0.35em", textAnchor: "middle", fontSize: 14, fontWeight: 600, fill: g, children: j }), e.jsx("circle", { cx: u, cy: k, r: 4, fill: g, stroke: l, strokeWidth: 2 })] });
  }, ue = (t, l, n) => {
    if (Number(t.index) !== y.length - 1)
      return null;
    const i = Number(t.x ?? 0), a = Number(t.y ?? 0), f = Number(t.width ?? 0), h = Number(t.height ?? 0), c = (S == null ? void 0 : S.fontSize) ?? 12;
    return o ? e.jsx("text", { x: i, y: a + h + c + 2, fontSize: c, fill: x.text, fillOpacity: 0.7, children: l }) : e.jsx("text", { x: i + f + 6, y: n ? a + h / 2 : Math.min(a, a + h), dy: "0.35em", fontSize: c, fill: x.text, fillOpacity: 0.7, children: l });
  }, Wt = {
    ...Pt,
    ...gt && !o && { bottom: 10 },
    ...Z === "label" && !o && { bottom: 22 },
    ...Z === "line" && !o && { top: 30 },
    ...ct && !o && { top: 40 },
    ...ct && o && { right: 64 },
    ...vt && { right: o ? 18 : 48 },
    ...dt && { left: Math.round(de + 16) },
    ..._ === "end" && !o && s && { right: ft }
  };
  At.current = Wt.top;
  const Bt = kt === "hatch" || (Y == null ? void 0 : Y.missed) === "hatch" ? r : r.filter((t) => Q[t.key] === "hatch");
  return e.jsx(Se, { legendPosition: B, legendItems: r.map((t) => ({
    ...t,
    shape: (Q[t.key] ?? "solid") === "tick" ? "line" : "square"
  })), title: w, height: $, chartTheme: U, children: e.jsxs(ye, { data: y, margin: Wt, layout: o ? "vertical" : "horizontal", stackOffset: W === "percent" ? "expand" : "sign", ...ne, children: [(Bt.length > 0 || V > 0) && e.jsxs("defs", { children: [Bt.map((t) => e.jsxs("g", { children: [e.jsx(Tt, { id: `${G}-${t.key}-a`, color: t.color, look: tt }), e.jsx(Tt, { id: `${G}-${t.key}-m`, color: rt, look: tt })] }, t.key)), V > 0 && r.map((t) => e.jsx("filter", { id: `${G}-${t.key}-glow`, x: "-60%", y: "-30%", width: "220%", height: "160%", children: e.jsx("feDropShadow", { dx: "0", dy: "4", stdDeviation: "6", floodColor: t.color, floodOpacity: Math.min(1, V * 1.4) }) }, t.key))] }), qt && e.jsx($e, { ...st.grid, ...z && !o && {
    vertical: !0,
    // Линии по началу каждой N-й категории и по правому краю
    verticalCoordinatesGenerator: ({ offset: t }) => {
      const l = [];
      for (let n = 0; n < y.length; n += z)
        l.push(t.left + n * t.width / y.length);
      return l.push(t.left + t.width), l;
    }
  } }), e.jsx(pe, { ...st.x, ...o ? Ft : Ot }), e.jsx(je, { ...st.y, ...o && { width: se }, ...o ? Ot : Ft }), ee && e.jsx(mt, { x: o ? 0 : void 0, y: o ? void 0 : 0, stroke: x.referenceStroke }), e.jsx(Me, { shared: Ut, options: X, motionEnabled: (N == null ? void 0 : N.enabled) !== !1, cursor: { fill: x.bandFill, stroke: "none" } }), R ? e.jsx(be, { radius: jt > 0 ? 0 : pt, children: Nt }) : Nt, Z === "line" && !o && C != null && y[C] && e.jsx(mt, { x: y[C][m], position: "end", stroke: x.text, strokeOpacity: 0.5, strokeDasharray: "2 4", zIndex: 390, label: (t) => {
    var l, n;
    return e.jsx("text", { x: Number(((l = t.viewBox) == null ? void 0 : l.x) ?? 0), y: Number(((n = t.viewBox) == null ? void 0 : n.y) ?? 0) - 10, textAnchor: "middle", fontSize: 12, fill: x.text, fillOpacity: 0.65, children: wt });
  } }), s && W !== "percent" && e.jsx(mt, { x: o ? s.value : void 0, y: o ? void 0 : s.value, stroke: x.text, strokeDasharray: "4 4", strokeWidth: 1.25, label: he, zIndex: 400 })] }) });
}
export {
  Pe as BarChart,
  We as initialFocus,
  Ae as sortRows
};
