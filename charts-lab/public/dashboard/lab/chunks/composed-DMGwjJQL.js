import { r as D, C as _, a as H, j as f, X as J, Y as X, ao as Q, bR as V, bS as Z, bT as g, bU as A, bE as ee } from "./dash-entry-FlI7fUkx.js";
import { u as te, c as ne, F as oe, m as B, a as Y, b as ae, I as re } from "./shared-pmFfC0J9.js";
import { C as le } from "./CartesianGrid-Cp8nCtRx.js";
import { L as ce } from "./Line-Cp2WzcH9.js";
var ie = ["axis"], fe = /* @__PURE__ */ D.forwardRef((n, r) => /* @__PURE__ */ D.createElement(_, {
  chartName: "ComposedChart",
  defaultTooltipEventType: "axis",
  validateTooltipEventTypes: ie,
  tooltipPayloadSearcher: H,
  categoricalChartProps: n,
  ref: r
}));
const se = [10, 20, 25, 50, 100], F = [
  "insideBottomRight",
  "insideTopRight",
  "insideBottomLeft",
  "insideTopLeft"
];
function $(n) {
  if (n <= 0)
    return 1;
  const r = 10 ** Math.floor(Math.log10(n)), o = n / r;
  return (o <= 1 ? 1 : o <= 2 ? 2 : o <= 2.5 ? 2.5 : o <= 5 ? 5 : 10) * r;
}
function de(n, r) {
  let o = { left: [0, 1], right: [0, 100], ticks: 5, score: -1 };
  for (const l of [4, 5, 6]) {
    const c = $(n / l), s = se.find((d) => d * l >= r) ?? $(r / l), a = n / (c * l) + r / (s * l);
    a > o.score && (o = {
      left: [0, c * l],
      right: [0, s * l],
      ticks: l + 1,
      score: a
    });
  }
  return o;
}
function ue(n, r, o, l, c) {
  const s = n.length, a = Math.max(1, Math.ceil(s * 0.2)), d = 0.14, k = (y, p) => {
    const [h, b] = l[p];
    return (y - h) / (b - h || 1);
  }, u = k(c, "right"), v = (y) => {
    const p = y.endsWith("Right") ? n.slice(s - a) : n.slice(0, a), h = y.startsWith("insideBottom");
    let b = 0;
    for (const P of p)
      for (const T of r) {
        const C = P[T.key];
        if (typeof C != "number")
          continue;
        const t = k(C, o(T));
        T.kind === "bar" ? (h ? t > u : t > u - d) && (b += 1) : (h ? t > u - 0.02 && t < u + d : t < u + 0.02 && t > u - d) && (b += 1);
      }
    return b;
  };
  return F.reduce((y, p) => v(p) < v(y) ? p : y, F[0]);
}
function ye({ left: n, right: r, leftPaint: o, rightPaint: l, tick: c, inset: s }) {
  const a = A(), d = ee();
  if (!a || !d)
    return null;
  const k = a.y - 14;
  return f.jsxs("g", { "aria-hidden": "true", children: [n && f.jsx("text", { x: s.left, y: k, textAnchor: "start", fontSize: c.fontSize, fontFamily: c.fontFamily, fill: o ?? c.fill, children: n }), r && f.jsx("text", { x: d - s.right, y: k, textAnchor: "end", fontSize: c.fontSize, fontFamily: c.fontFamily, fill: l ?? c.fill, children: r })] });
}
function be({ data: n, categoryKey: r, series: o, grid: l = !0, title: c, height: s, motion: a, tooltip: d, legendPosition: k, chartTheme: u, radius: v = 4, curve: y = "monotone", valueLabels: p = !1, axes: h, barSize: b = 20, bandFill: P = 0, strokeWidth: T = 3, leftUnit: C, rightAxis: t, ...q }) {
  const R = te(u), m = ne(R, h), j = !!t, S = (e) => j && e.axis === "right" ? "right" : "left", L = o.filter((e) => S(e) === "left"), O = o.filter((e) => S(e) === "right"), M = (e) => Math.max(0, ...n.flatMap((G) => e.map((U) => typeof G[U.key] == "number" ? G[U.key] : 0))), i = j ? de(M(L), Math.max(M(O), (t == null ? void 0 : t.reference) ?? 0)) : void 0, I = (e) => e ? e.kind === "line" ? e.strokeColor ?? e.color : e.color : void 0, w = t != null && t.tintTicks ? I(L[0]) : void 0, E = t != null && t.tintTicks ? I(O[0]) : void 0, W = !!(C || t), z = W ? { ...B, top: 34, right: j ? 4 : B.right } : B, K = P > 0, N = (e) => e.unit ?? (S(e) === "right" ? t == null ? void 0 : t.unit : C), x = i && (t == null ? void 0 : t.reference) != null ? ue(n, o, S, i, t.reference) : F[0];
  return f.jsx(oe, { legendPosition: k, legendItems: o.map((e) => ({
    label: e.label,
    color: I(e),
    // столбцу квадрат, линии отрезок, пунктирной линии пунктир
    shape: e.kind === "bar" ? "square" : e.dash ? "dash" : "line"
  })), title: c, height: s, chartTheme: u, children: f.jsxs(fe, { data: n, margin: z, barCategoryGap: K ? `${(100 - P) / 2}%` : void 0, "aria-label": c, children: [l && f.jsx(le, { ...m.grid, yAxisId: "left" }), f.jsx(J, { ...m.x, dataKey: r }), f.jsx(X, { ...m.y, yAxisId: "left", orientation: "left", domain: i == null ? void 0 : i.left, tickCount: i == null ? void 0 : i.ticks, allowDecimals: !0, tick: w ? { ...m.y.tick, fill: w } : m.y.tick }), j && f.jsx(X, { ...m.y, yAxisId: "right", orientation: "right", domain: i == null ? void 0 : i.right, tickCount: i == null ? void 0 : i.ticks, tick: E ? { ...m.y.tick, fill: E } : m.y.tick, tickFormatter: (e) => Q(V(e), t.unit) }), W && f.jsx(ye, { left: C, right: t == null ? void 0 : t.unit, leftPaint: w, rightPaint: E, tick: m.y.tick, inset: { left: z.left ?? 0, right: z.right ?? 0 } }), j && (t == null ? void 0 : t.reference) != null && f.jsx(Z, { yAxisId: "right", y: t.reference, stroke: E ?? R.referenceStroke, strokeDasharray: "4 4", strokeWidth: 1.5, ifOverflow: "extendDomain", label: t.referenceLabel ? {
    value: t.referenceLabel,
    position: x,
    fill: E ?? R.text ?? "currentColor",
    fontSize: 12
  } : void 0 }), o.map((e) => e.kind === "bar" ? f.jsx(g, { yAxisId: S(e), name: e.label, dataKey: e.key, unit: N(e), fill: e.color, radius: v, label: p, barSize: K ? void 0 : b, ...Y(a) }, e.key) : D.createElement(ce, { ...ae(q, R.surface, (a == null ? void 0 : a.enabled) !== !1), key: e.key, yAxisId: S(e), name: e.label, dataKey: e.key, unit: N(e), type: y, strokeDasharray: e.dash, label: p, stroke: e.strokeColor ?? e.color, strokeWidth: T, ...Y(a) })), f.jsx(re, { options: d, motionEnabled: (a == null ? void 0 : a.enabled) !== !1, cursor: { fill: "none", strokeDasharray: "3 3" } })] }) });
}
export {
  be as ComposedChart
};
