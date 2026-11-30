import { e as j, b2 as s, h as l, au as D, b3 as Z, b4 as w, b5 as C, b0 as S, b6 as E, ag as r, ai as K, b7 as z, b8 as I, b9 as k, ba as O, bb as P, bc as R, aj as H, ak as L } from "./dash-entry-BlRgNdp5.js";
function T(a) {
  var e = D(), t = l.useRef(null);
  return l.useLayoutEffect(() => {
    t.current === null ? e(Z(a)) : t.current !== a && e(w({
      prev: t.current,
      next: a
    })), t.current = a;
  }, [a, e]), l.useLayoutEffect(() => () => {
    t.current && (e(C(t.current)), t.current = null);
  }, [e]), null;
}
var X = {
  zAxisId: 0,
  range: s.range,
  scale: s.scale,
  type: s.type
};
function p(a) {
  var e = j(a, X);
  return /* @__PURE__ */ l.createElement(T, {
    domain: e.domain,
    id: e.zAxisId,
    dataKey: e.dataKey,
    name: e.name,
    unit: e.unit,
    range: e.range,
    scale: e.scale,
    type: e.type,
    allowDuplicatedCategory: s.allowDuplicatedCategory,
    allowDataOverflow: s.allowDataOverflow,
    reversed: s.reversed,
    includeHidden: s.includeHidden
  });
}
p.displayName = "ZAxis";
function F({ data: a, title: e, height: t, motion: n, tooltip: o, legendPosition: x, chartTheme: c, connection: d = "none", opacity: f = 0.8, minArea: y = 25, valueLabels: b = !1, axes: m, grid: g = !0, color: i, maxArea: v = 320, shape: A = "circle" }) {
  const h = S(c), u = E(h, m, !0, !0);
  return r.jsx(K, { legendPosition: x, legendItems: [{ label: "Точки", color: i }], title: e, height: t, chartTheme: c, children: r.jsxs(z, { margin: I, children: [g && r.jsx(k, { ...u.grid }), r.jsx(O, { ...u.x, dataKey: "x", type: "number", name: "X" }), r.jsx(P, { ...u.y, width: 42, dataKey: "y", type: "number", name: "Y" }), r.jsx(p, { dataKey: "z", type: "number", name: "Z", range: [y, v] }), r.jsx(R, { data: a, fill: i, stroke: i, fillOpacity: f, line: d !== "none", lineType: d === "fitting" ? "fitting" : "joint", label: b ? { dataKey: "z", position: "top" } : !1, shape: A, ...H(n) }), r.jsx(L, { options: o, motionEnabled: (n == null ? void 0 : n.enabled) !== !1, fallbackColor: i })] }) });
}
export {
  F as ScatterChart
};
