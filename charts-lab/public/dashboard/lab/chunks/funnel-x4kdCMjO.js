import { r as o, cZ as Ce, c$ as We, i as be, d0 as Le, F as Oe, aZ as te, bw as ke, d1 as ze, c_ as _, p as T, aa as De, c as Pe, bi as Ke, z as G, s as Me, f as $e, e as Be, h as Re, l as _e, o as J, J as ae, E as re, aM as Ne, M as He, w as Ue, k as Ve, R as Ye, P as Xe, Q as Ge, T as Ze, bU as Je, n as Qe, t as je, v as we, x as Q, y as qe, L as q, I as et, H as ne, G as tt, b6 as at, g as U, K as rt, bO as nt, bj as it, N as lt, U as ot, ab as st, ad as ut, aY as dt, a0 as ct, a3 as pt, a4 as vt, a5 as ht, a8 as ft, a9 as mt, C as yt, a as gt, j as N, bM as bt } from "./dash-entry-FlI7fUkx.js";
import { u as Ot, F as Pt, a as jt, I as wt } from "./shared-pmFfC0J9.js";
var ie, le, oe, se, ue;
function de(e, t) {
  var a = Object.keys(e);
  if (Object.getOwnPropertySymbols) {
    var r = Object.getOwnPropertySymbols(e);
    t && (r = r.filter(function(n) {
      return Object.getOwnPropertyDescriptor(e, n).enumerable;
    })), a.push.apply(a, r);
  }
  return a;
}
function ce(e) {
  for (var t = 1; t < arguments.length; t++) {
    var a = arguments[t] != null ? arguments[t] : {};
    t % 2 ? de(Object(a), !0).forEach(function(r) {
      St(e, r, a[r]);
    }) : Object.getOwnPropertyDescriptors ? Object.defineProperties(e, Object.getOwnPropertyDescriptors(a)) : de(Object(a)).forEach(function(r) {
      Object.defineProperty(e, r, Object.getOwnPropertyDescriptor(a, r));
    });
  }
  return e;
}
function St(e, t, a) {
  return (t = xt(t)) in e ? Object.defineProperty(e, t, { value: a, enumerable: !0, configurable: !0, writable: !0 }) : e[t] = a, e;
}
function xt(e) {
  var t = At(e, "string");
  return typeof t == "symbol" ? t : t + "";
}
function At(e, t) {
  if (typeof e != "object" || !e) return e;
  var a = e[Symbol.toPrimitive];
  if (a !== void 0) {
    var r = a.call(e, t);
    if (typeof r != "object") return r;
    throw new TypeError("@@toPrimitive must return a primitive value.");
  }
  return (t === "string" ? String : Number)(e);
}
function K() {
  return K = Object.assign ? Object.assign.bind() : function(e) {
    for (var t = 1; t < arguments.length; t++) {
      var a = arguments[t];
      for (var r in a) ({}).hasOwnProperty.call(a, r) && (e[r] = a[r]);
    }
    return e;
  }, K.apply(null, arguments);
}
function Et(e, t) {
  return Ct(e) || It(e, t) || Ft(e, t) || Tt();
}
function Tt() {
  throw new TypeError(`Invalid attempt to destructure non-iterable instance.
In order to be iterable, non-array objects must have a [Symbol.iterator]() method.`);
}
function Ft(e, t) {
  if (e) {
    if (typeof e == "string") return pe(e, t);
    var a = {}.toString.call(e).slice(8, -1);
    return a === "Object" && e.constructor && (a = e.constructor.name), a === "Map" || a === "Set" ? Array.from(e) : a === "Arguments" || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(a) ? pe(e, t) : void 0;
  }
}
function pe(e, t) {
  (t == null || t > e.length) && (t = e.length);
  for (var a = 0, r = Array(t); a < t; a++) r[a] = e[a];
  return r;
}
function It(e, t) {
  var a = e == null ? null : typeof Symbol < "u" && e[Symbol.iterator] || e["@@iterator"];
  if (a != null) {
    var r, n, i, l, c = [], m = !0, h = !1;
    try {
      if (i = (a = a.call(e)).next, t !== 0) for (; !(m = (r = i.call(a)).done) && (c.push(r.value), c.length !== t); m = !0) ;
    } catch (u) {
      h = !0, n = u;
    } finally {
      try {
        if (!m && a.return != null && (l = a.return(), Object(l) !== l)) return;
      } finally {
        if (h) throw n;
      }
    }
    return c;
  }
}
function Ct(e) {
  if (Array.isArray(e)) return e;
}
function H(e, t) {
  return t || (t = e.slice(0)), Object.freeze(Object.defineProperties(e, { raw: { value: Object.freeze(t) } }));
}
var ve = (e, t, a, r, n) => {
  var i = a - r, l;
  return l = _(ie || (ie = H(["M ", ",", ""])), e, t), l += _(le || (le = H(["L ", ",", ""])), e + a, t), l += _(oe || (oe = H(["L ", ",", ""])), e + a - i / 2, t + n), l += _(se || (se = H(["L ", ",", ""])), e + a - i / 2 - r, t + n), l += _(ue || (ue = H(["L ", ",", " Z"])), e, t), l;
}, Wt = {
  x: 0,
  y: 0,
  upperWidth: 0,
  lowerWidth: 0,
  height: 0,
  isUpdateAnimationActive: !1,
  animationBegin: 0,
  animationDuration: 1500,
  animationEasing: "ease"
}, he = (e) => {
  var t = be(e, Wt), a = t.x, r = t.y, n = t.upperWidth, i = t.lowerWidth, l = t.height, c = t.className, m = t.animationEasing, h = t.animationDuration, u = t.animationBegin, P = t.isUpdateAnimationActive, d = o.useRef(null), j = o.useState(-1), g = Et(j, 2), b = g[0], p = g[1], A = o.useRef(n), s = o.useRef(i), O = o.useRef(l), S = o.useRef(a), v = o.useRef(r), f = Le(e, "trapezoid-");
  if (o.useEffect(() => {
    if (d.current && d.current.getTotalLength)
      try {
        var C = d.current.getTotalLength();
        C && p(C);
      } catch {
      }
  }, []), a !== +a || r !== +r || n !== +n || i !== +i || l !== +l || n === 0 && i === 0 || l === 0)
    return null;
  var x = Oe("recharts-trapezoid", c);
  if (!P)
    return /* @__PURE__ */ o.createElement("g", null, /* @__PURE__ */ o.createElement("path", K({}, te(t), {
      className: x,
      d: ve(a, r, n, i, l)
    })));
  var W = A.current, I = s.current, E = O.current, w = S.current, F = v.current, k = "0px ".concat(b === -1 ? 1 : b, "px"), Y = "".concat(b, "px ").concat(b, "px"), X = ke(["strokeDasharray"], h, typeof m == "string" ? m : "ease");
  return /* @__PURE__ */ o.createElement(ze, {
    animationId: f,
    key: f,
    canBegin: b > 0,
    duration: h,
    easing: m,
    isActive: P,
    begin: u
  }, (C) => {
    var z = T(W, n, C), M = T(I, i, C), $ = T(E, l, C), D = T(w, a, C), B = T(F, r, C);
    d.current && (A.current = z, s.current = M, O.current = $, S.current = D, v.current = B);
    var R = C > 0 ? {
      transition: X,
      strokeDasharray: Y
    } : {
      strokeDasharray: k
    };
    return /* @__PURE__ */ o.createElement("path", K({}, te(t), {
      className: x,
      d: ve(D, B, z, M, $),
      ref: d,
      style: ce(ce({}, R), t.style)
    }));
  });
}, Lt = (e) => {
  var t, a, r, n = e.fill;
  return n != null && typeof n == "object" ? /* @__PURE__ */ o.createElement(Ce, {
    fill: n,
    bounds: We(Math.max(Math.abs((t = e.upperWidth) !== null && t !== void 0 ? t : 0), Math.abs((a = e.lowerWidth) !== null && a !== void 0 ? a : 0)), Math.abs((r = e.height) !== null && r !== void 0 ? r : 0))
  }, (i) => /* @__PURE__ */ o.createElement(he, K({}, e, {
    fill: i
  }))) : /* @__PURE__ */ o.createElement(he, K({}, e, {
    fill: n
  }));
}, kt = ["option"];
function zt(e, t) {
  if (e == null) return {};
  var a, r, n = Dt(e, t);
  if (Object.getOwnPropertySymbols) {
    var i = Object.getOwnPropertySymbols(e);
    for (r = 0; r < i.length; r++) a = i[r], t.indexOf(a) === -1 && {}.propertyIsEnumerable.call(e, a) && (n[a] = e[a]);
  }
  return n;
}
function Dt(e, t) {
  if (e == null) return {};
  var a = {};
  for (var r in e) if ({}.hasOwnProperty.call(e, r)) {
    if (t.indexOf(r) !== -1) continue;
    a[r] = e[r];
  }
  return a;
}
var Se = Lt;
function Kt(e) {
  var t = e.option, a = zt(e, kt);
  return /* @__PURE__ */ o.createElement(De, {
    option: t,
    DefaultShape: Se,
    shapeProps: a
  });
}
function fe(e, t) {
  var a = Object.keys(e);
  if (Object.getOwnPropertySymbols) {
    var r = Object.getOwnPropertySymbols(e);
    t && (r = r.filter(function(n) {
      return Object.getOwnPropertyDescriptor(e, n).enumerable;
    })), a.push.apply(a, r);
  }
  return a;
}
function L(e) {
  for (var t = 1; t < arguments.length; t++) {
    var a = arguments[t] != null ? arguments[t] : {};
    t % 2 ? fe(Object(a), !0).forEach(function(r) {
      Mt(e, r, a[r]);
    }) : Object.getOwnPropertyDescriptors ? Object.defineProperties(e, Object.getOwnPropertyDescriptors(a)) : fe(Object(a)).forEach(function(r) {
      Object.defineProperty(e, r, Object.getOwnPropertyDescriptor(a, r));
    });
  }
  return e;
}
function Mt(e, t, a) {
  return (t = $t(t)) in e ? Object.defineProperty(e, t, { value: a, enumerable: !0, configurable: !0, writable: !0 }) : e[t] = a, e;
}
function $t(e) {
  var t = Bt(e, "string");
  return typeof t == "symbol" ? t : t + "";
}
function Bt(e, t) {
  if (typeof e != "object" || !e) return e;
  var a = e[Symbol.toPrimitive];
  if (a !== void 0) {
    var r = a.call(e, t);
    if (typeof r != "object") return r;
    throw new TypeError("@@toPrimitive must return a primitive value.");
  }
  return (t === "string" ? String : Number)(e);
}
var xe = (e, t) => t, Ae = Pe([Me, xe, $e], (e, t, a) => {
  var r = t.data, n = t.dataKey, i = t.nameKey, l = t.tooltipType, c = t.lastShapeType, m = t.reversed, h = t.customWidth, u = t.cells, P = t.presentationProps, d = t.indexedStyles, j = t.unthemedColors, g = t.id, b = a.chartData, p;
  r != null && r.length > 0 ? p = r : b != null && b.length > 0 && (p = b);
  var A = (s, O, S) => {
    var v = d != null && d.length > 0 ? d[S % d.length] : {};
    return j != null && (G(s) || G(O)) ? L(L({}, v), j) : v;
  };
  if (p && p.length)
    p = p.map((s, O) => {
      var S;
      return L(L(L(L({
        payload: s
      }, P), A(s, u == null || (S = u[O]) === null || S === void 0 ? void 0 : S.props, O)), s != null && typeof s == "object" ? Ke(s, s) : s), u && u[O] && u[O].props);
    });
  else if (u && u.length)
    p = u.map((s, O) => L(L(L({}, P), A(void 0, s.props, O)), s.props));
  else
    return [];
  return va({
    dataKey: n,
    nameKey: i,
    displayedData: p,
    tooltipType: l,
    lastShapeType: c,
    reversed: m,
    offset: e,
    customWidth: h,
    graphicalItemId: g
  });
}), Rt = Pe([Ae, xe], (e, t) => {
  var a = t.dataKey, r = t.legendType;
  if (!(e == null || e.length === 0))
    return e.map((n) => {
      var i = n.payload != null && typeof n.payload == "object" && "payload" in n.payload ? n.payload.payload : n.payload;
      return {
        value: Be(n.name, a),
        dataKey: a,
        color: Ee(n),
        payload: i,
        type: r
      };
    });
}), _t = ["onMouseEnter", "onClick", "onMouseLeave", "shape", "activeShape", "indexedActiveStyles"], Nt = ["id"], Ht = ["stroke", "fill", "legendType", "hide", "isAnimationActive", "animationBegin", "animationDuration", "animationEasing", "nameKey", "lastShapeType", "id", "indexedStyles", "unthemedColors", "funnelFillObject", "themeFillObjects", "hasExplicitColors"], Ut = ["id"];
function me(e, t) {
  return Gt(e) || Xt(e, t) || Yt(e, t) || Vt();
}
function Vt() {
  throw new TypeError(`Invalid attempt to destructure non-iterable instance.
In order to be iterable, non-array objects must have a [Symbol.iterator]() method.`);
}
function Yt(e, t) {
  if (e) {
    if (typeof e == "string") return ye(e, t);
    var a = {}.toString.call(e).slice(8, -1);
    return a === "Object" && e.constructor && (a = e.constructor.name), a === "Map" || a === "Set" ? Array.from(e) : a === "Arguments" || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(a) ? ye(e, t) : void 0;
  }
}
function ye(e, t) {
  (t == null || t > e.length) && (t = e.length);
  for (var a = 0, r = Array(t); a < t; a++) r[a] = e[a];
  return r;
}
function Xt(e, t) {
  var a = e == null ? null : typeof Symbol < "u" && e[Symbol.iterator] || e["@@iterator"];
  if (a != null) {
    var r, n, i, l, c = [], m = !0, h = !1;
    try {
      if (i = (a = a.call(e)).next, t !== 0) for (; !(m = (r = i.call(a)).done) && (c.push(r.value), c.length !== t); m = !0) ;
    } catch (u) {
      h = !0, n = u;
    } finally {
      try {
        if (!m && a.return != null && (l = a.return(), Object(l) !== l)) return;
      } finally {
        if (h) throw n;
      }
    }
    return c;
  }
}
function Gt(e) {
  if (Array.isArray(e)) return e;
}
function V() {
  return V = Object.assign ? Object.assign.bind() : function(e) {
    for (var t = 1; t < arguments.length; t++) {
      var a = arguments[t];
      for (var r in a) ({}).hasOwnProperty.call(a, r) && (e[r] = a[r]);
    }
    return e;
  }, V.apply(null, arguments);
}
function Z(e, t) {
  if (e == null) return {};
  var a, r, n = Zt(e, t);
  if (Object.getOwnPropertySymbols) {
    var i = Object.getOwnPropertySymbols(e);
    for (r = 0; r < i.length; r++) a = i[r], t.indexOf(a) === -1 && {}.propertyIsEnumerable.call(e, a) && (n[a] = e[a]);
  }
  return n;
}
function Zt(e, t) {
  if (e == null) return {};
  var a = {};
  for (var r in e) if ({}.hasOwnProperty.call(e, r)) {
    if (t.indexOf(r) !== -1) continue;
    a[r] = e[r];
  }
  return a;
}
function ge(e, t) {
  var a = Object.keys(e);
  if (Object.getOwnPropertySymbols) {
    var r = Object.getOwnPropertySymbols(e);
    t && (r = r.filter(function(n) {
      return Object.getOwnPropertyDescriptor(e, n).enumerable;
    })), a.push.apply(a, r);
  }
  return a;
}
function y(e) {
  for (var t = 1; t < arguments.length; t++) {
    var a = arguments[t] != null ? arguments[t] : {};
    t % 2 ? ge(Object(a), !0).forEach(function(r) {
      Jt(e, r, a[r]);
    }) : Object.getOwnPropertyDescriptors ? Object.defineProperties(e, Object.getOwnPropertyDescriptors(a)) : ge(Object(a)).forEach(function(r) {
      Object.defineProperty(e, r, Object.getOwnPropertyDescriptor(a, r));
    });
  }
  return e;
}
function Jt(e, t, a) {
  return (t = Qt(t)) in e ? Object.defineProperty(e, t, { value: a, enumerable: !0, configurable: !0, writable: !0 }) : e[t] = a, e;
}
function Qt(e) {
  var t = qt(e, "string");
  return typeof t == "symbol" ? t : t + "";
}
function qt(e, t) {
  if (typeof e != "object" || !e) return e;
  var a = e[Symbol.toPrimitive];
  if (a !== void 0) {
    var r = a.call(e, t);
    if (typeof r != "object") return r;
    throw new TypeError("@@toPrimitive must return a primitive value.");
  }
  return (t === "string" ? String : Number)(e);
}
function Ee(e) {
  if (e != null && typeof e == "object") {
    if ("fill" in e && typeof e.fill == "string")
      return e.fill;
    if ("stroke" in e && typeof e.stroke == "string")
      return e.stroke;
  }
}
var ea = /* @__PURE__ */ o.memo((e) => {
  var t = e.dataKey, a = e.nameKey, r = e.stroke, n = e.strokeWidth, i = e.fill, l = e.name, c = e.hide, m = e.tooltipType, h = e.formatter, u = e.trapezoids, P = e.id, d = {
    /*
     * Per-item tooltip payloads, like Pie: each trapezoid carries its resolved color so
     * the tooltip item matches the chart. An explicit `name` prop still overrides the
     * per-entry names, as it did before.
     */
    dataDefinedOnItem: u.map((j) => (
      /*
       * An explicit `name` prop overrides per-entry names, but only for entries whose
       * datum does not provide a name through nameKey - datum names always win.
       */
      l == null ? j.tooltipPayload : j.tooltipPayload.map((g) => U(g.payload, a) != null ? g : y(y({}, g), {}, {
        name: l
      }))
    )),
    getPosition: (j) => {
      var g;
      return (g = u[Number(j)]) === null || g === void 0 ? void 0 : g.tooltipPosition;
    },
    settings: {
      stroke: r,
      strokeWidth: n,
      fill: i,
      dataKey: t,
      name: l,
      nameKey: a,
      hide: c,
      type: m,
      color: i,
      unit: "",
      // Funnel does not have unit, why?
      formatter: h,
      graphicalItemId: P
    }
  };
  return /* @__PURE__ */ o.createElement(rt, {
    tooltipEntrySettings: d
  });
});
function ta(e) {
  var t = e.funnelSettings, a = e.fillObjects, r = Q((i) => Rt(i, t));
  if (r == null)
    return null;
  var n = r.map((i, l) => {
    var c = a[l];
    return c == null ? i : y(y({}, i), {}, {
      fill: c
    });
  });
  return /* @__PURE__ */ o.createElement(at, {
    legendPayload: n
  });
}
function aa(e) {
  var t = e.payload;
  return t != null && typeof t == "object" && "payload" in t ? t.payload : void 0;
}
function ra(e) {
  var t = e.showLabels, a = e.trapezoids, r = e.children, n = o.useMemo(() => {
    if (t)
      return a == null ? void 0 : a.map((i) => {
        var l = i.labelViewBox;
        return y(y({}, l), {}, {
          value: i.name,
          payload: i.payload,
          parentViewBox: i.parentViewBox,
          viewBox: l,
          fill: i.fill
        });
      });
  }, [t, a]);
  return /* @__PURE__ */ o.createElement(dt, {
    value: n
  }, r);
}
function na(e, t) {
  if (G(t))
    return t;
  var a = e.payload;
  return a != null && typeof a == "object" && "payload" in a ? a.payload : void 0;
}
function ia(e) {
  var t = e.trapezoids, a = e.allOtherFunnelProps, r = e.animationElapsedTime, n = e.isAnimating, i = e.isEntrance, l = Q(ct), c = a.onMouseEnter, m = a.onClick, h = a.onMouseLeave, u = a.shape, P = a.activeShape, d = a.indexedActiveStyles, j = Z(a, _t), g = je(a.children, we), b = pt(c, a.dataKey, a.id), p = vt(h), A = ht(m, a.dataKey, a.id);
  return /* @__PURE__ */ o.createElement(o.Fragment, null, t.map((s, O) => {
    var S, v, f, x, W = !!P && l === String(O), I = W ? P : u, E = W && d != null && d.length > 0 ? ft(P, d[O % d.length], na(s, (S = g[O]) === null || S === void 0 ? void 0 : S.props)) : void 0, w = y(y(y({}, s), {}, {
      fill: (v = (f = a.trapezoidPaintFills) === null || f === void 0 ? void 0 : f[O]) !== null && v !== void 0 ? v : s.fill
    }, E), {}, {
      option: I,
      isActive: W,
      stroke: (x = E == null ? void 0 : E.stroke) !== null && x !== void 0 ? x : s.stroke,
      animationElapsedTime: r,
      isAnimating: n,
      isEntrance: i
    });
    w.id;
    var F = Z(w, Nt);
    return /* @__PURE__ */ o.createElement(q, V({
      key: "trapezoid-".concat(s == null ? void 0 : s.x, "-").concat(s == null ? void 0 : s.y, "-").concat(s == null ? void 0 : s.name, "-").concat(s == null ? void 0 : s.value),
      className: "recharts-funnel-trapezoid"
    }, mt(j, s, O), {
      onMouseEnter: b(s, O),
      onMouseLeave: p(s, O),
      onClick: A(s, O)
    }), /* @__PURE__ */ o.createElement(Kt, F));
  }));
}
var la = (e, t) => e == null ? [] : t === 1 ? e.flatMap((a) => a.status === "removed" ? [] : [a.next]) : e.flatMap((a) => {
  if (a.status === "removed") return [];
  if (a.status === "matched")
    return [y(y({}, a.next), {}, {
      x: T(a.prev.x, a.next.x, t),
      y: T(a.prev.y, a.next.y, t),
      upperWidth: T(a.prev.upperWidth, a.next.upperWidth, t),
      lowerWidth: T(a.prev.lowerWidth, a.next.lowerWidth, t),
      height: T(a.prev.height, a.next.height, t)
    })];
  var r = a.next;
  return [y(y({}, r), {}, {
    x: T(r.x + r.upperWidth / 2, r.x, t),
    y: T(r.y + r.height / 2, r.y, t),
    upperWidth: T(0, r.upperWidth, t),
    lowerWidth: T(0, r.lowerWidth, t),
    height: T(0, r.height, t)
  })];
});
function oa(e) {
  var t = e.previousTrapezoidsRef, a = e.props, r = a.trapezoids, n = a.isAnimationActive, i = a.animationBegin, l = a.animationDuration, c = a.animationEasing, m = a.animationInterpolateFn, h = it(), u = lt(a.onAnimationStart, a.onAnimationEnd), P = u.isAnimating, d = u.handleAnimationStart, j = u.handleAnimationEnd;
  return h == null ? null : /* @__PURE__ */ o.createElement(ra, {
    showLabels: !P,
    trapezoids: r
  }, /* @__PURE__ */ o.createElement(ot, {
    animationInput: r,
    animationIdPrefix: "recharts-funnel-",
    items: r,
    previousItemsRef: t,
    isAnimationActive: n,
    animationBegin: i,
    animationDuration: l,
    animationEasing: c,
    onAnimationStart: d,
    onAnimationEnd: j,
    animationInterpolateFn: m,
    animationMatchBy: a.animationMatchBy,
    layout: h
  }, (g, b, p) => /* @__PURE__ */ o.createElement(q, null, /* @__PURE__ */ o.createElement(ia, {
    trapezoids: g,
    allOtherFunnelProps: a,
    animationElapsedTime: b,
    isAnimating: P || b < 1,
    isEntrance: p
  }))), /* @__PURE__ */ o.createElement(st, {
    label: a.label
  }), a.children);
}
function sa(e) {
  var t = o.useRef(void 0);
  return /* @__PURE__ */ o.createElement(oa, {
    props: e,
    previousTrapezoidsRef: t
  });
}
var ua = {
  fill: void 0,
  fillOpacity: void 0,
  stroke: void 0,
  strokeOpacity: void 0,
  strokeWidth: void 0,
  strokeDasharray: void 0
}, da = (e, t) => {
  var a = t.width, r = t.height, n = t.left, i = t.top, l = ut(e, a, a);
  return {
    realWidth: l,
    realHeight: r,
    offsetX: n,
    offsetY: i
  };
}, ca = {
  animationBegin: 400,
  animationDuration: 1500,
  animationEasing: "ease",
  animationInterpolateFn: la,
  animationMatchBy: Ve,
  fill: "#808080",
  hide: !1,
  isAnimationActive: "auto",
  lastShapeType: "triangle",
  legendType: "rect",
  nameKey: "name",
  reversed: !1,
  shape: Se,
  stroke: "#fff"
};
function pa(e) {
  var t = Je(), a = e.stroke, r = e.fill, n = e.legendType, i = e.hide, l = e.isAnimationActive, c = e.animationBegin, m = e.animationDuration, h = e.animationEasing, u = e.nameKey, P = e.lastShapeType, d = e.id, j = e.indexedStyles, g = e.unthemedColors, b = e.funnelFillObject, p = e.themeFillObjects, A = e.hasExplicitColors, s = Z(e, Ht), O = Qe(e), S = je(e.children, we), v = o.useMemo(() => ({
    dataKey: e.dataKey,
    nameKey: u,
    data: e.data,
    tooltipType: e.tooltipType,
    lastShapeType: P,
    reversed: e.reversed,
    customWidth: e.width,
    cells: S,
    presentationProps: O,
    indexedStyles: j,
    unthemedColors: g,
    legendType: e.legendType,
    id: d
  }), [e.dataKey, u, e.data, e.tooltipType, P, e.reversed, e.width, S, O, j, g, e.legendType, d]), f = Q((w) => Ae(w, v)), x = (f ?? []).map((w, F) => qe(aa(w), F, b, p, A));
  if (i || !f || !f.length || !t)
    return null;
  var W = t.height, I = t.width, E = Oe("recharts-trapezoids", e.className);
  return /* @__PURE__ */ o.createElement(o.Fragment, null, /* @__PURE__ */ o.createElement(ta, {
    funnelSettings: v,
    fillObjects: x
  }), /* @__PURE__ */ o.createElement(ea, {
    dataKey: e.dataKey,
    nameKey: e.nameKey,
    stroke: e.stroke,
    strokeWidth: e.strokeWidth,
    fill: e.fill,
    name: e.name,
    hide: e.hide,
    tooltipType: e.tooltipType,
    formatter: e.formatter,
    trapezoids: f,
    id: d
  }), /* @__PURE__ */ o.createElement(q, {
    className: E
  }, x.some((w) => w != null) && /* @__PURE__ */ o.createElement("defs", null, x.map((w, F) => {
    var k;
    return w == null ? null : /* @__PURE__ */ o.createElement(
      et,
      {
        key: F,
        id: ne(d, F),
        fillObject: w,
        color: (k = f[F]) === null || k === void 0 ? void 0 : k.fill
      }
    );
  })), /* @__PURE__ */ o.createElement(sa, V({
    trapezoidPaintFills: x.map((w, F) => w == null ? void 0 : tt(ne(d, F)))
  }, s, {
    id: d,
    stroke: a,
    fill: r,
    nameKey: u,
    lastShapeType: P,
    animationBegin: c,
    animationDuration: m,
    animationEasing: h,
    isAnimationActive: l,
    hide: i,
    legendType: n,
    height: W,
    width: I,
    trapezoids: f
  }))));
}
function va(e) {
  var t = e.dataKey, a = e.nameKey, r = e.displayedData, n = e.tooltipType, i = e.lastShapeType, l = e.reversed, c = e.offset, m = e.customWidth, h = e.graphicalItemId, u = da(m, c), P = u.realHeight, d = u.realWidth, j = u.offsetX, g = u.offsetY, b = r.map((v) => {
    var f = U(v, t, 0);
    return typeof f == "number" ? f : 0;
  }), p = Math.max.apply(null, b), A = r.length, s = P / A, O = {
    x: c.left,
    y: c.top,
    width: c.width,
    height: c.height
  }, S = r.map((v, f) => {
    var x = U(v, t, 0), W = String(U(v, a, f)), I = x, E;
    if (f !== A - 1) {
      var w = U(r[f + 1], t, 0);
      if (typeof w == "number")
        E = w;
      else if (Array.isArray(w)) {
        var F = me(w, 2), k = F[0], Y = F[1];
        typeof k == "number" && (I = k), typeof Y == "number" && (E = Y);
      }
    } else if (x instanceof Array && x.length === 2) {
      var X = me(x, 2), C = X[0], z = X[1];
      typeof C == "number" && (I = C), typeof z == "number" && (E = z);
    } else i === "rectangle" ? E = I : E = 0;
    var M = p === 0 ? j : (p - I) * d / (2 * p) + j, $ = s * f + g, D = p === 0 ? 0 : I / p * d, B = p === 0 ? 0 : E / p * d, R = Ee(v), Fe = [y({
      name: W,
      value: I,
      payload: v,
      dataKey: t,
      type: n,
      graphicalItemId: h
    }, R != null ? {
      color: R,
      fill: R
    } : {})], Ie = {
      x: M + D / 2,
      y: $ + s / 2
    }, ee = {
      x: M,
      y: $,
      upperWidth: D,
      lowerWidth: B,
      width: Math.max(D, B),
      height: s
    };
    return y(y(y({}, ee), {}, {
      name: W,
      val: I,
      tooltipPayload: Fe,
      tooltipPosition: Ie
    }, v != null && typeof v == "object" ? nt(v, ["width"]) : {}), {}, {
      payload: v,
      parentViewBox: O,
      labelViewBox: ee
    });
  });
  return l && (S = S.map((v, f) => {
    var x = {
      x: v.x - (v.lowerWidth - v.upperWidth) / 2,
      y: v.y - f * s + (A - 1 - f) * s,
      upperWidth: v.lowerWidth,
      lowerWidth: v.upperWidth,
      width: Math.max(v.lowerWidth, v.upperWidth),
      height: s
    };
    return y(y(y({}, v), x), {}, {
      tooltipPosition: y(y({}, v.tooltipPosition), {}, {
        y: v.y - f * s + (A - 1 - f) * s + s / 2
      }),
      labelViewBox: x
    });
  })), S;
}
function ha(e) {
  var t = Re(e.fill), a = t.color, r = t.fillObject, n = o.useMemo(() => y(y({}, e), {}, {
    fill: a
  }), [e, a]), i = _e((p) => ({
    graphicalItems: p.graphicalItems
  }), {}, void 0), l = G(n), c = o.useMemo(() => {
    var p = J(i == null ? void 0 : i.graphicalItems);
    return p == null || p.length === 0 ? [] : p.map((A) => y(y(y({}, ua), ae(l ? re(A) : A)), ae(n)));
  }, [n, i, l]), m = Ne(n), h = J(i == null ? void 0 : i.graphicalItems), u = o.useMemo(() => (h ?? []).map((p) => l ? re(p.active) : p.active), [h, l]), P = He(J(i == null ? void 0 : i.graphicalItems)), d = Ue(), j = be(n, ca), g = j.id, b = Z(j, Ut);
  return /* @__PURE__ */ o.createElement(Ye, {
    id: g,
    type: "funnel"
  }, (p) => /* @__PURE__ */ o.createElement(Xe, {
    value: P
  }, /* @__PURE__ */ o.createElement(Ge, {
    value: Ze
  }, /* @__PURE__ */ o.createElement(pa, V({}, b, {
    id: p,
    indexedStyles: c,
    unthemedColors: c.length > 0 ? m : void 0,
    indexedActiveStyles: u,
    funnelFillObject: r,
    themeFillObjects: d,
    hasExplicitColors: l
  })))));
}
var Te = ha;
Te.displayName = "Funnel";
var fa = ["item"], ma = /* @__PURE__ */ o.forwardRef((e, t) => /* @__PURE__ */ o.createElement(yt, {
  chartName: "FunnelChart",
  defaultTooltipEventType: "item",
  validateTooltipEventTypes: fa,
  tooltipPayloadSearcher: gt,
  categoricalChartProps: e,
  ref: t
}));
function ba({ data: e, title: t, height: a, motion: r, tooltip: n, legendPosition: i, chartTheme: l, labelPosition: c = "right", fontSize: m = 12, borderWidth: h = 1, labelField: u = "name", reversed: P = !1, labels: d = !0, lastShape: j = "rectangle" }) {
  const g = Ot(l);
  return N.jsx(Pt, { legendPosition: i, legendItems: e.map((b) => ({ label: b.name, color: b.color })), title: t, height: a, chartTheme: l, children: N.jsxs(ma, { margin: {
    top: 10,
    bottom: 10,
    left: d && c === "left" ? 95 : 16,
    right: d && c === "right" ? 95 : 16
  }, "aria-label": t, children: [N.jsx(Te, { data: e.map((b) => ({ ...b, fill: b.color })), dataKey: "value", nameKey: "name", reversed: P, lastShapeType: j, stroke: g.surface, strokeWidth: h, ...jt(r), children: d && N.jsx(bt, { dataKey: u, position: c, fill: g.text, fontSize: m }) }), N.jsx(wt, { options: n, motionEnabled: (r == null ? void 0 : r.enabled) !== !1, cursor: !1, categoryKey: "name" })] }) });
}
export {
  ba as FunnelChart
};
