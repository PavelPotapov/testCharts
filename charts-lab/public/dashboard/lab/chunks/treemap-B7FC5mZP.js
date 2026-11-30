import { b0 as E, ag as e, ai as I, bd as R, ak as S, aj as W } from "./dash-entry-BlRgNdp5.js";
function z({ data: i, title: g, height: h, motion: a, tooltip: m, legendPosition: f, chartTheme: l, radius: j = 0, labels: u = !0, fontSize: o = 14, labelMinWidth: k = 95, color: r, ratio: y = 1.6, strokeWidth: b = 3 }) {
  const s = E(l);
  return e.jsx(I, { legendPosition: f, legendItems: i.map((t) => ({
    label: t.name,
    color: t.color ?? r
  })), title: g, height: h, chartTheme: l, children: e.jsx(R, { data: i, dataKey: "size", nameKey: "name", aspectRatio: y, content: ({ x: t, y: x, width: c, height: d, name: K, value: T, depth: C, children: n, color: p }) => C === 0 || n != null && n.length ? e.jsx("g", {}) : e.jsxs("g", { children: [e.jsx("rect", { x: t, y: x, width: c, height: d, className: "treemap-cell", rx: j, fill: typeof p == "string" ? p : r, stroke: s.surface, strokeWidth: b }), u && c > k && d > o * 2.5 && e.jsxs("text", { x: t + 12, y: x + 25, fill: s.text ?? "white", fontSize: o, stroke: s.text ? s.surface : void 0, strokeWidth: 4, strokeLinejoin: "round", paintOrder: "stroke", children: [String(K), " · ", T] })] }), ...W(a), children: e.jsx(S, { options: m, motionEnabled: (a == null ? void 0 : a.enabled) !== !1, categoryKey: "name", fallbackColor: r }) }) });
}
export {
  z as TreemapChart
};
