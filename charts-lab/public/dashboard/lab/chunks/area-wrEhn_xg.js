import { r as i, j as e, A as $, X as F, Y as G, b as K } from "./dash-entry-FlI7fUkx.js";
import { u as O, c as P, F as X, m as Y, I as q, a as v, b as N } from "./shared-pmFfC0J9.js";
import { C as R } from "./CartesianGrid-Cp8nCtRx.js";
function W({ data: p, categoryKey: f, series: s, title: x, height: h, motion: r, tooltip: y, legendPosition: u, chartTheme: o, baseValue: j, gradient: n = !1, connectNulls: k = !1, valueLabels: m = !1, axes: b, grid: C = !0, strokeWidth: g = 3, curve: A = "monotone", opacity: I = 0.2, stacked: E = !1, ...D }) {
  const c = i.useId(), d = O(o), t = P(d, b);
  return e.jsx(X, {
    legendPosition: u,
    // Значок легенды как ряд на графике: пунктирный ряд отрезком пунктира,
    // залитый квадратом. Цвет берём у линии ряда, а не у бледной заливки.
    legendItems: s.map((a) => ({
      label: a.label,
      color: a.strokeColor ?? a.color,
      shape: a.dash ? "dash" : "square"
    })),
    title: x,
    height: h,
    chartTheme: o,
    children: e.jsxs($, { data: p, margin: Y, children: [C && e.jsx(R, { ...t.grid }), e.jsx(F, { ...t.x, dataKey: f }), e.jsx(G, { ...t.y }), e.jsx(q, { options: y, motionEnabled: (r == null ? void 0 : r.enabled) !== !1, cursor: { fill: "none", strokeDasharray: "3 3" } }), n && e.jsx("defs", { children: s.map((a, l) => e.jsxs("linearGradient", { id: c + "-" + l, x1: "0", y1: "0", x2: "0", y2: "1", children: [e.jsx("stop", { offset: "0%", stopColor: a.color }), e.jsx("stop", { offset: "100%", stopColor: a.color, stopOpacity: 0.1 })] }, a.key)) }), s.map((a, l) => i.createElement(K, { ...N(D, d.surface, (r == null ? void 0 : r.enabled) !== !1), key: a.key, dataKey: a.key, name: a.label, type: A, stroke: a.strokeColor ?? a.color, strokeWidth: g, fill: n ? `url(#${c}-${l})` : a.color, baseValue: j, connectNulls: k, label: m, strokeDasharray: a.dash, fillOpacity: I, stackId: E ? "total" : void 0, ...v(r) }))] })
  });
}
export {
  W as AreaChart
};
