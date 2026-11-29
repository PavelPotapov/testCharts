import { c as i, cu as T, cn as w, ch as P, cv as R, cw as G, cx as l, aE as u, cj as n, cy as N, cz as K, cA as _, cB as h, cC as B, cD as M, f as g, cE as V, cF as z, cG as L, cH as O, cI as W, cJ as U, cK as q, cL as F, cM as Q, cN as H, cO as J, cP as X, cQ as Y, b_ as $, cR as D, cS as Z, cT as ee, g as v, bf as ae, av as te, r as o, cU as re, i as se, bz as ie, cV as ce, cW as oe, bB as ne, cX as le, cY as ue, bQ as pe } from "./dash-entry-FlI7fUkx.js";
var S = (e) => e.graphicalItems.polarItems, A = i([n, J], H), p = i([S, l, A], W), me = i([p], Q), d = i([me, g], M), de = i([d, l, p, u, n], N);
i([d, l, p, u, n], (e, a, t, r, s) => t.length > 0 ? e.flatMap((c) => t.flatMap((f) => {
  var m = v(c, ae(f.dataKey, a.dataKey, r, s));
  return {
    value: m,
    errorDomain: []
    // polar charts do not have error bars
  };
})).filter(Boolean) : (a == null ? void 0 : a.dataKey) != null ? e.map((c) => ({
  value: v(c, a.dataKey),
  errorDomain: []
})) : e.map((c) => ({
  value: c,
  errorDomain: []
})));
var fe = () => {
}, k = i([p], (e) => e.filter(F)), ye = i([k, g, q], U), ve = i([ye, k, h, B], _), be = i([ve, $, n, O, D], Y, {
  memoizeOptions: {
    resultEqualityCheck: X
  }
}), Pe = i([d, l, p, D, n, ee, u], Z), he = i([l, L, O, be, Pe, fe, u, n], z), ge = i([h, S, A], V), x = i([l, u, d, de, ge, n, he], G), Oe = i([x, w, P], T), De = i([l, x, Oe, n], K), Ge = i([P, De], R);
function Se(e) {
  var a = te();
  return o.useEffect(() => {
    a(re(e));
  }, [a, e]), null;
}
var Ae = ["layout"];
function y() {
  return y = Object.assign ? Object.assign.bind() : function(e) {
    for (var a = 1; a < arguments.length; a++) {
      var t = arguments[a];
      for (var r in t) ({}).hasOwnProperty.call(t, r) && (e[r] = t[r]);
    }
    return e;
  }, y.apply(null, arguments);
}
function ke(e, a) {
  if (e == null) return {};
  var t, r, s = xe(e, a);
  if (Object.getOwnPropertySymbols) {
    var c = Object.getOwnPropertySymbols(e);
    for (r = 0; r < c.length; r++) t = c[r], a.indexOf(t) === -1 && {}.propertyIsEnumerable.call(e, t) && (s[t] = e[t]);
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
function Ee(e) {
  for (var a = 1; a < arguments.length; a++) {
    var t = arguments[a] != null ? arguments[a] : {};
    a % 2 ? b(Object(t), !0).forEach(function(r) {
      Ce(e, r, t[r]);
    }) : Object.getOwnPropertyDescriptors ? Object.defineProperties(e, Object.getOwnPropertyDescriptors(t)) : b(Object(t)).forEach(function(r) {
      Object.defineProperty(e, r, Object.getOwnPropertyDescriptor(t, r));
    });
  }
  return e;
}
function Ce(e, a, t) {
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
}, we = Ee({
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
}, pe), Ne = /* @__PURE__ */ o.forwardRef(function(a, t) {
  var r, s = se(a.categoricalChartProps, we), c = s.layout, f = ke(s, Ae), m = a.chartName, E = a.defaultTooltipEventType, C = a.validateTooltipEventTypes, j = a.tooltipPayloadSearcher, I = {
    chartName: m,
    defaultTooltipEventType: E,
    validateTooltipEventTypes: C,
    tooltipPayloadSearcher: j,
    eventEmitter: void 0
  };
  return /* @__PURE__ */ o.createElement(ie, {
    preloadedState: {
      options: I
    },
    reduxStoreName: (r = s.id) !== null && r !== void 0 ? r : m
  }, /* @__PURE__ */ o.createElement(ce, {
    chartData: s.data
  }), /* @__PURE__ */ o.createElement(oe, {
    layout: c,
    margin: s.margin
  }), /* @__PURE__ */ o.createElement(ne, {
    throttleDelay: s.throttleDelay,
    throttledEvents: s.throttledEvents
  }), /* @__PURE__ */ o.createElement(le, {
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
  }), /* @__PURE__ */ o.createElement(Se, {
    cx: s.cx,
    cy: s.cy,
    startAngle: s.startAngle,
    endAngle: s.endAngle,
    innerRadius: s.innerRadius,
    outerRadius: s.outerRadius
  }), /* @__PURE__ */ o.createElement(ue, y({}, f, {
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
