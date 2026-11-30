import { b0 as _, b6 as H, b8 as B, ag as i, ai as J, be as Q, b9 as V, ba as Z, bb as $, al as x, bf as g, bg as A, bh as ee, aj as q, h as te, bi as ne, b1 as oe, ak as ae, bj as re, bk as le } from "./dash-entry-BlRgNdp5.js";
const ce = [10, 20, 25, 50, 100], D = [
  "insideBottomRight",
  "insideTopRight",
  "insideBottomLeft",
  "insideTopLeft"
];
function U(o) {
  if (o <= 0)
    return 1;
  const f = 10 ** Math.floor(Math.log10(o)), n = o / f;
  return (n <= 1 ? 1 : n <= 2 ? 2 : n <= 2.5 ? 2.5 : n <= 5 ? 5 : 10) * f;
}
function fe(o, f) {
  let n = { left: [0, 1], right: [0, 100], ticks: 5, score: -1 };
  for (const r of [4, 5, 6]) {
    const l = U(o / r), s = ce.find((d) => d * r >= f) ?? U(f / r), a = o / (l * r) + f / (s * r);
    a > n.score && (n = {
      left: [0, l * r],
      right: [0, s * r],
      ticks: r + 1,
      score: a
    });
  }
  return n;
}
function ie(o, f, n, r, l) {
  const s = o.length, a = Math.max(1, Math.ceil(s * 0.2)), d = 0.14, p = (y, k) => {
    const [m, h] = r[k];
    return (y - m) / (h - m || 1);
  }, u = p(l, "right"), E = (y) => {
    const k = y.endsWith("Right") ? o.slice(s - a) : o.slice(0, a), m = y.startsWith("insideBottom");
    let h = 0;
    for (const I of k)
      for (const C of f) {
        const S = I[C.key];
        if (typeof S != "number")
          continue;
        const t = p(S, n(C));
        C.kind === "bar" ? (m ? t > u : t > u - d) && (h += 1) : (m ? t > u - 0.02 && t < u + d : t < u + 0.02 && t > u - d) && (h += 1);
      }
    return h;
  };
  return D.reduce((y, k) => E(k) < E(y) ? k : y, D[0]);
}
function se({ left: o, right: f, leftPaint: n, rightPaint: r, tick: l, inset: s }) {
  const a = re(), d = le();
  if (!a || !d)
    return null;
  const p = a.y - 14;
  return i.jsxs("g", { "aria-hidden": "true", children: [o && i.jsx("text", { x: s.left, y: p, textAnchor: "start", fontSize: l.fontSize, fontFamily: l.fontFamily, fill: n ?? l.fill, children: o }), f && i.jsx("text", { x: d - s.right, y: p, textAnchor: "end", fontSize: l.fontSize, fontFamily: l.fontFamily, fill: r ?? l.fill, children: f })] });
}
function ue({ data: o, categoryKey: f, series: n, grid: r = !0, title: l, height: s, motion: a, tooltip: d, legendPosition: p, chartTheme: u, radius: E = 4, curve: y = "monotone", valueLabels: k = !1, axes: m, barSize: h = 20, bandFill: I = 0, strokeWidth: C = 3, leftUnit: S, rightAxis: t, ...X }) {
  const R = _(u), b = H(R, m), P = !!t, j = (e) => P && e.axis === "right" ? "right" : "left", O = n.filter((e) => j(e) === "left"), F = n.filter((e) => j(e) === "right"), L = (e) => Math.max(0, ...o.flatMap((G) => e.map((N) => typeof G[N.key] == "number" ? G[N.key] : 0))), c = P ? fe(L(O), Math.max(L(F), (t == null ? void 0 : t.reference) ?? 0)) : void 0, v = (e) => e ? e.kind === "line" ? e.strokeColor ?? e.color : e.color : void 0, w = t != null && t.tintTicks ? v(O[0]) : void 0, T = t != null && t.tintTicks ? v(F[0]) : void 0, M = !!(S || t), z = M ? { ...B, top: 34, right: P ? 4 : B.right } : B, W = I > 0, K = (e) => e.unit ?? (j(e) === "right" ? t == null ? void 0 : t.unit : S), Y = c && (t == null ? void 0 : t.reference) != null ? ie(o, n, j, c, t.reference) : D[0];
  return i.jsx(J, { legendPosition: p, legendItems: n.map((e) => ({
    label: e.label,
    color: v(e),
    // столбцу квадрат, линии отрезок, пунктирной линии пунктир
    shape: e.kind === "bar" ? "square" : e.dash ? "dash" : "line"
  })), title: l, height: s, chartTheme: u, children: i.jsxs(Q, { data: o, margin: z, barCategoryGap: W ? `${(100 - I) / 2}%` : void 0, "aria-label": l, children: [r && i.jsx(V, { ...b.grid, yAxisId: "left" }), i.jsx(Z, { ...b.x, dataKey: f }), i.jsx($, { ...b.y, yAxisId: "left", orientation: "left", domain: c == null ? void 0 : c.left, tickCount: c == null ? void 0 : c.ticks, allowDecimals: !0, tick: w ? { ...b.y.tick, fill: w } : b.y.tick }), P && i.jsx($, { ...b.y, yAxisId: "right", orientation: "right", domain: c == null ? void 0 : c.right, tickCount: c == null ? void 0 : c.ticks, tick: T ? { ...b.y.tick, fill: T } : b.y.tick, tickFormatter: (e) => x(g(e), t.unit) }), M && i.jsx(se, { left: S, right: t == null ? void 0 : t.unit, leftPaint: w, rightPaint: T, tick: b.y.tick, inset: { left: z.left ?? 0, right: z.right ?? 0 } }), P && (t == null ? void 0 : t.reference) != null && i.jsx(A, { yAxisId: "right", y: t.reference, stroke: T ?? R.referenceStroke, strokeDasharray: "4 4", strokeWidth: 1.5, ifOverflow: "extendDomain", label: t.referenceLabel ? {
    value: t.referenceLabel,
    position: Y,
    fill: T ?? R.text ?? "currentColor",
    fontSize: 12
  } : void 0 }), n.map((e) => e.kind === "bar" ? i.jsx(ee, { yAxisId: j(e), name: e.label, dataKey: e.key, unit: K(e), fill: e.color, radius: E, label: k, barSize: W ? void 0 : h, ...q(a) }, e.key) : te.createElement(ne, { ...oe(X, R.surface, (a == null ? void 0 : a.enabled) !== !1), key: e.key, yAxisId: j(e), name: e.label, dataKey: e.key, unit: K(e), type: y, strokeDasharray: e.dash, label: k, stroke: e.strokeColor ?? e.color, strokeWidth: C, ...q(a) })), i.jsx(ae, { options: d, motionEnabled: (a == null ? void 0 : a.enabled) !== !1, cursor: { fill: "none", strokeDasharray: "3 3" } })] }) });
}
export {
  ue as ComposedChart
};
