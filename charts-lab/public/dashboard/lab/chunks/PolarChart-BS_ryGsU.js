import { c as i, bX as T, bQ as w, bK as P, bY as R, bZ as G, b_ as l, aD as u, bM as n, b$ as N, c0 as K, c1 as _, c2 as h, c3 as M, c4 as B, s as g, c5 as V, c6 as z, c7 as L, c8 as O, c9 as W, ca as q, cb as U, cc as $, cd as F, ce as Q, cf as X, cg as Y, ch as Z, bl as H, ci as D, cj as J, ck as ee, g as v, cl as ae, au as te, h as c, cm as re, e as se, cn as ie, co as oe, cp as ce, cq as ne, cr as le, cs as ue, ct as pe } from "./dash-entry-BlRgNdp5.js";
var S = (e) => e.graphicalItems.polarItems, k = i([n, X], Q), p = i([S, l, k], W), me = i([p], F), d = i([me, g], B), de = i([d, l, p, u, n], N);
i([d, l, p, u, n], (e, a, t, r, s) => t.length > 0 ? e.flatMap((o) => t.flatMap((f) => {
  var m = v(o, ae(f.dataKey, a.dataKey, r, s));
  return {
    value: m,
    errorDomain: []
    // polar charts do not have error bars
  };
})).filter(Boolean) : (a == null ? void 0 : a.dataKey) != null ? e.map((o) => ({
  value: v(o, a.dataKey),
  errorDomain: []
})) : e.map((o) => ({
  value: o,
  errorDomain: []
})));
var fe = () => {
}, A = i([p], (e) => e.filter($)), ye = i([A, g, U], q), ve = i([ye, A, h, M], _), be = i([ve, H, n, O, D], Z, {
  memoizeOptions: {
    resultEqualityCheck: Y
  }
}), Pe = i([d, l, p, D, n, ee, u], J), he = i([l, L, O, be, Pe, fe, u, n], z), ge = i([h, S, k], V), x = i([l, u, d, de, ge, n, he], G), Oe = i([x, w, P], T), De = i([l, x, Oe, n], K), Ge = i([P, De], R);
function Se(e) {
  var a = te();
  return c.useEffect(() => {
    a(re(e));
  }, [a, e]), null;
}
var ke = ["layout"];
function y() {
  return y = Object.assign ? Object.assign.bind() : function(e) {
    for (var a = 1; a < arguments.length; a++) {
      var t = arguments[a];
      for (var r in t) ({}).hasOwnProperty.call(t, r) && (e[r] = t[r]);
    }
    return e;
  }, y.apply(null, arguments);
}
function Ae(e, a) {
  if (e == null) return {};
  var t, r, s = xe(e, a);
  if (Object.getOwnPropertySymbols) {
    var o = Object.getOwnPropertySymbols(e);
    for (r = 0; r < o.length; r++) t = o[r], a.indexOf(t) === -1 && {}.propertyIsEnumerable.call(e, t) && (s[t] = e[t]);
  }
  return s;
}
function xe(e, a) {
  if (e == null) return {};
  var t = {};
  for (var r in e) if ({}.hasOwnProperty.call(e, r)) {
    if (a.indexOf(r) !== -1) continue;
    t[r] = e[r];
  }
  return t;
}
function b(e, a) {
  var t = Object.keys(e);
  if (Object.getOwnPropertySymbols) {
    var r = Object.getOwnPropertySymbols(e);
    a && (r = r.filter(function(s) {
      return Object.getOwnPropertyDescriptor(e, s).enumerable;
    })), t.push.apply(t, r);
  }
  return t;
}
function Ce(e) {
  for (var a = 1; a < arguments.length; a++) {
    var t = arguments[a] != null ? arguments[a] : {};
    a % 2 ? b(Object(t), !0).forEach(function(r) {
      Ee(e, r, t[r]);
    }) : Object.getOwnPropertyDescriptors ? Object.defineProperties(e, Object.getOwnPropertyDescriptors(t)) : b(Object(t)).forEach(function(r) {
      Object.defineProperty(e, r, Object.getOwnPropertyDescriptor(t, r));
    });
  }
  return e;
}
function Ee(e, a, t) {
  return (a = je(a)) in e ? Object.defineProperty(e, a, { value: t, enumerable: !0, configurable: !0, writable: !0 }) : e[a] = t, e;
}
function je(e) {
  var a = Ie(e, "string");
  return typeof a == "symbol" ? a : a + "";
}
function Ie(e, a) {
  if (typeof e != "object" || !e) return e;
  var t = e[Symbol.toPrimitive];
  if (t !== void 0) {
    var r = t.call(e, a);
    if (typeof r != "object") return r;
    throw new TypeError("@@toPrimitive must return a primitive value.");
  }
  return (a === "string" ? String : Number)(e);
}
var Te = {
  top: 5,
  right: 5,
  bottom: 5,
  left: 5
}, we = Ce({
  accessibilityLayer: !0,
  stackOffset: "none",
  barCategoryGap: "10%",
  barGap: 4,
  margin: Te,
  reverseStackOrder: !1,
  syncMethod: "index",
  layout: "radial",
  responsive: !1,
  cx: "50%",
  cy: "50%",
  innerRadius: 0,
  outerRadius: "80%"
}, pe), Ne = /* @__PURE__ */ c.forwardRef(function(a, t) {
  var r, s = se(a.categoricalChartProps, we), o = s.layout, f = Ae(s, ke), m = a.chartName, C = a.defaultTooltipEventType, E = a.validateTooltipEventTypes, j = a.tooltipPayloadSearcher, I = {
    chartName: m,
    defaultTooltipEventType: C,
    validateTooltipEventTypes: E,
    tooltipPayloadSearcher: j,
    eventEmitter: void 0
  };
  return /* @__PURE__ */ c.createElement(ie, {
    preloadedState: {
      options: I
    },
    reduxStoreName: (r = s.id) !== null && r !== void 0 ? r : m
  }, /* @__PURE__ */ c.createElement(oe, {
    chartData: s.data
  }), /* @__PURE__ */ c.createElement(ce, {
    layout: o,
    margin: s.margin
  }), /* @__PURE__ */ c.createElement(ne, {
    throttleDelay: s.throttleDelay,
    throttledEvents: s.throttledEvents
  }), /* @__PURE__ */ c.createElement(le, {
    baseValue: void 0,
    accessibilityLayer: s.accessibilityLayer,
    barCategoryGap: s.barCategoryGap,
    maxBarSize: s.maxBarSize,
    stackOffset: s.stackOffset,
    barGap: s.barGap,
    barSize: s.barSize,
    syncId: s.syncId,
    syncMethod: s.syncMethod,
    className: s.className,
    reverseStackOrder: s.reverseStackOrder
  }), /* @__PURE__ */ c.createElement(Se, {
    cx: s.cx,
    cy: s.cy,
    startAngle: s.startAngle,
    endAngle: s.endAngle,
    innerRadius: s.innerRadius,
    outerRadius: s.outerRadius
  }), /* @__PURE__ */ c.createElement(ue, y({}, f, {
    ref: t
  })));
});
export {
  Ne as P,
  ve as a,
  Oe as b,
  Ge as c,
  we as d,
  de as e,
  S as s
};
