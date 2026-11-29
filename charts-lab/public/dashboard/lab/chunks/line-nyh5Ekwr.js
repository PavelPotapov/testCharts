import { r as o, C as N, a as W, u as X, m as Y, j as e, X as G, Y as K } from "./dash-entry-FlI7fUkx.js";
import { u as O, c as $, a as q, F as z, m as H, I as J, b as Q } from "./shared-pmFfC0J9.js";
import { C as U } from "./CartesianGrid-Cp8nCtRx.js";
import { L as V } from "./Line-Cp2WzcH9.js";
var Z = ["axis"], _ = /* @__PURE__ */ o.forwardRef((t, n) => /* @__PURE__ */ o.createElement(N, {
  chartName: "LineChart",
  defaultTooltipEventType: "axis",
  validateTooltipEventTypes: Z,
  tooltipPayloadSearcher: W,
  categoricalChartProps: t,
  ref: n
}));
function aa(t, n) {
  var i;
  for (let r = t.length - 1; r >= 0; r--)
    if (((i = t[r]) == null ? void 0 : i[n]) != null)
      return r;
  return -1;
}
function oa({ data: t, categoryKey: n, series: i, title: r, height: b, motion: c, grid: g = !0, strokeWidth: E = 3, curve: T = "monotone", connectNulls: D = !1, tooltip: v, legendPosition: w, chartTheme: h, valueLabels: I = !1, axes: L, animationKey: m, lastDot: P = !0, ...p }) {
  const x = O(h), S = X(), f = h ?? S, y = $(x, L), A = o.useMemo(() => m ? Y(m) : void 0, [m]), M = q(c), k = (c == null ? void 0 : c.enabled) !== !1, [R, C] = o.useState(!0), B = o.useCallback(() => C(!1), []), F = o.useCallback(() => C(!0), []), j = i.map((a, d) => {
    var l, u;
    return {
      ...a,
      color: a.color ?? ((u = (l = f == null ? void 0 : f.graphicalItems) == null ? void 0 : l[d]) == null ? void 0 : u.stroke)
    };
  });
  return e.jsx(z, { title: r, height: b, chartTheme: h, legendPosition: w, legendItems: j.map((a) => ({
    label: a.label,
    color: a.color,
    shape: a.dash ? "dash" : "line"
  })), children: e.jsxs(_, { data: t, margin: H, "aria-label": r, children: [g && e.jsx(U, { ...y.grid }), e.jsx(G, { ...y.x, dataKey: n }), e.jsx(K, { ...y.y, domain: ["auto", "auto"] }), e.jsx(J, { cursor: { fill: "none", strokeDasharray: "3 3" }, options: v, motionEnabled: k }), j.map((a) => {
    const d = Q(p, x.surface, k), l = aa(t, a.key), u = !p.dots && P && !a.dash && l >= 0 && R ? (s) => s.index === l && s.cx != null && s.cy != null ? e.jsx("circle", { cx: s.cx, cy: s.cy, r: 4.5, fill: a.color, stroke: x.surface, strokeWidth: 2 }, s.index) : e.jsx("g", {}, s.index) : d.dot;
    return e.jsx(V, { dataKey: a.key, name: a.label, type: T, stroke: a.color, label: I, strokeWidth: E, strokeDasharray: a.dash, ...d, dot: u, connectNulls: D, animationMatchBy: A, ...M, onAnimationStart: B, onAnimationEnd: F }, a.key);
  })] }) });
}
export {
  oa as LineChart
};
