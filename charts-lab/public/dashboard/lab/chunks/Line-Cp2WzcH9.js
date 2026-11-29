import { r as s, ak as J, bV as H, c as N, aE as F, b0 as ee, b1 as $, b2 as z, b4 as te, aC as ae, aD as R, b5 as ne, u as ie, aI as re, aJ as le, aL as oe, l as se, aM as de, aN as ue, i as V, D as ce, aP as pe, bW as ve, aS as M, aQ as he, R as me, b6 as ye, b7 as fe, P as xe, Q as ge, p as O, e as U, aR as Ae, K as Pe, aw as be, b8 as Ie, bU as De, bX as Ee, x as Le, F as ke, bY as Se, bZ as Ce, Z as Oe, L as we, ba as Te, bd as Ne, be as je, aU as Re, g as G, bh as W, aV as K, N as We, U as Ke, ab as Be, aY as Fe, aZ as $e, aa as ze, n as Ve, a_ as Me } from "./dash-entry-FlI7fUkx.js";
var Ue = ["animationElapsedTime", "isAnimating", "isEntrance", "visibleLength", "strokeDasharray", "connectNulls"];
function T() {
  return T = Object.assign ? Object.assign.bind() : function(e) {
    for (var t = 1; t < arguments.length; t++) {
      var n = arguments[t];
      for (var a in n) ({}).hasOwnProperty.call(n, a) && (e[a] = n[a]);
    }
    return e;
  }, T.apply(null, arguments);
}
function Ge(e, t) {
  if (e == null) return {};
  var n, a, i = Ze(e, t);
  if (Object.getOwnPropertySymbols) {
    var r = Object.getOwnPropertySymbols(e);
    for (a = 0; a < r.length; a++) n = r[a], t.indexOf(n) === -1 && {}.propertyIsEnumerable.call(e, n) && (i[n] = e[n]);
  }
  return i;
}
function Ze(e, t) {
  if (e == null) return {};
  var n = {};
  for (var a in e) if ({}.hasOwnProperty.call(e, a)) {
    if (t.indexOf(a) !== -1) continue;
    n[a] = e[a];
  }
  return n;
}
function _e(e) {
  try {
    return e && e.getTotalLength && e.getTotalLength() || 0;
  } catch {
    return 0;
  }
}
function Z(e, t) {
  return "".concat(t, "px ").concat(e, "px");
}
function Ye(e) {
  return e.length % 2 !== 0 ? [...e, ...e] : e;
}
function Xe(e, t) {
  for (var n = [], a = 0; a < t; ++a)
    n.push(...e);
  return n;
}
function Qe(e, t, n) {
  var a = Ye(n), i = a.reduce((o, y) => o + y, 0);
  if (!i)
    return Z(t, e);
  for (var r = Math.floor(e / i), d = e % i, l = [], u = 0, c = 0; u < a.length; c += (h = a[u]) !== null && h !== void 0 ? h : 0, ++u) {
    var h, m = a[u];
    if (m != null && c + m > d) {
      l = [...a.slice(0, u), d - c];
      break;
    }
  }
  var f = l.length % 2 === 0 ? [0, t] : [t];
  return [...Xe(a, r), ...l, ...f].map((o) => "".concat(o, "px")).join(", ");
}
function qe(e, t, n) {
  if (e) {
    var a = "".concat(e).split(/[,\s]+/gim).map((i) => parseFloat(i));
    return Qe(n, t, a);
  }
  return Z(t, n);
}
function Je(e) {
  e.animationElapsedTime, e.isAnimating, e.isEntrance;
  var t = e.visibleLength, n = e.strokeDasharray, a = e.connectNulls, i = Ge(e, Ue), r = a ?? !1, d;
  if (t != null) {
    var l, u = i.pathRef, c = _e((l = u == null ? void 0 : u.current) !== null && l !== void 0 ? l : null);
    d = qe(n, c, t);
  } else n != null && (d = String(n));
  return /* @__PURE__ */ s.createElement(J, T({}, i, {
    connectNulls: r,
    strokeDasharray: d
  }));
}
function He(e) {
  var t = s.useRef(0), n = s.useRef(0), a = s.useRef(!1), i = s.useRef(e);
  return i.current !== e && (t.current = n.current, i.current = e), s.useCallback((r, d) => {
    if (a.current)
      return null;
    var l = Math.min(H(t.current + r * d), d);
    return r > 0 && d > 0 && (n.current = Math.max(n.current, l), l >= d) ? (a.current = !0, null) : l;
  }, []);
}
var _ = (e, t, n, a) => $(e, "xAxis", t, a), Y = (e, t, n, a) => z(e, "xAxis", t, a), X = (e, t, n, a) => $(e, "yAxis", n, a), Q = (e, t, n, a) => z(e, "yAxis", n, a), et = N([F, _, X, Y, Q], (e, t, n, a, i) => ae(e, "xAxis") ? R(t, a, !1) : R(n, i, !1)), tt = (e, t, n, a, i) => i;
function at(e) {
  return e.type === "line";
}
var nt = N([te, tt], (e, t) => e.filter(at).find((n) => n.id === t)), it = N([F, _, X, Y, Q, nt, et, ee], (e, t, n, a, i, r, d, l) => {
  var u = l.chartData, c = l.dataStartIndex, h = l.dataEndIndex;
  if (!(r == null || t == null || n == null || a == null || i == null || a.length === 0 || i.length === 0 || d == null || e !== "horizontal" && e !== "vertical")) {
    var m = r.dataKey, f = r.data, o;
    if (f != null && f.length > 0 ? o = f : o = u == null ? void 0 : u.slice(c, h + 1), o != null)
      return kt({
        layout: e,
        xAxis: t,
        yAxis: n,
        xAxisTicks: a,
        yAxisTicks: i,
        dataKey: m,
        bandSize: d,
        displayedData: o
      });
  }
}), rt = ["id"], lt = ["type", "layout", "connectNulls", "needClip", "shape", "strokeDasharray"], ot = ["activeDot", "animateNewValues", "animationBegin", "animationDuration", "animationEasing", "connectNulls", "dot", "hide", "isAnimationActive", "label", "legendType", "xAxisId", "yAxisId", "id"];
function w() {
  return w = Object.assign ? Object.assign.bind() : function(e) {
    for (var t = 1; t < arguments.length; t++) {
      var n = arguments[t];
      for (var a in n) ({}).hasOwnProperty.call(n, a) && (e[a] = n[a]);
    }
    return e;
  }, w.apply(null, arguments);
}
function j(e, t) {
  if (e == null) return {};
  var n, a, i = st(e, t);
  if (Object.getOwnPropertySymbols) {
    var r = Object.getOwnPropertySymbols(e);
    for (a = 0; a < r.length; a++) n = r[a], t.indexOf(n) === -1 && {}.propertyIsEnumerable.call(e, n) && (i[n] = e[n]);
  }
  return i;
}
function st(e, t) {
  if (e == null) return {};
  var n = {};
  for (var a in e) if ({}.hasOwnProperty.call(e, a)) {
    if (t.indexOf(a) !== -1) continue;
    n[a] = e[a];
  }
  return n;
}
function B(e, t) {
  var n = Object.keys(e);
  if (Object.getOwnPropertySymbols) {
    var a = Object.getOwnPropertySymbols(e);
    t && (a = a.filter(function(i) {
      return Object.getOwnPropertyDescriptor(e, i).enumerable;
    })), n.push.apply(n, a);
  }
  return n;
}
function x(e) {
  for (var t = 1; t < arguments.length; t++) {
    var n = arguments[t] != null ? arguments[t] : {};
    t % 2 ? B(Object(n), !0).forEach(function(a) {
      dt(e, a, n[a]);
    }) : Object.getOwnPropertyDescriptors ? Object.defineProperties(e, Object.getOwnPropertyDescriptors(n)) : B(Object(n)).forEach(function(a) {
      Object.defineProperty(e, a, Object.getOwnPropertyDescriptor(n, a));
    });
  }
  return e;
}
function dt(e, t, n) {
  return (t = ut(t)) in e ? Object.defineProperty(e, t, { value: n, enumerable: !0, configurable: !0, writable: !0 }) : e[t] = n, e;
}
function ut(e) {
  var t = ct(e, "string");
  return typeof t == "symbol" ? t : t + "";
}
function ct(e, t) {
  if (typeof e != "object" || !e) return e;
  var n = e[Symbol.toPrimitive];
  if (n !== void 0) {
    var a = n.call(e, t);
    if (typeof a != "object") return a;
    throw new TypeError("@@toPrimitive must return a primitive value.");
  }
  return (t === "string" ? String : Number)(e);
}
function pt(e) {
  try {
    return e && e.getTotalLength && e.getTotalLength() || 0;
  } catch {
    return 0;
  }
}
function vt(e) {
  var t = 0, n = 0;
  for (var a of e)
    a.status === "matched" && a.prev.x != null && a.next.x != null && (t += a.next.x - a.prev.x, n++);
  return n > 0 ? t / n : 0;
}
var ht = (e, t) => {
  if (e == null)
    return [];
  if (t === 1) return e.flatMap((l) => l.status === "removed" ? [] : [l.next]);
  var n = vt(e), a = [];
  for (var i of e)
    if (i.status === "matched")
      a.push(x(x({}, i.next), {}, {
        x: O(i.prev.x, i.next.x, t),
        y: O(i.prev.y, i.next.y, t)
      }));
    else if (i.status === "added")
      if (i.next.x != null) {
        var r = i.next.x - n;
        a.push(x(x({}, i.next), {}, {
          x: O(r, i.next.x, t),
          y: i.next.y
        }));
      } else
        a.push(i.next);
    else if (i.status === "removed" && i.prev.x != null) {
      var d = i.prev.x + n;
      a.push(x(x({}, i.prev), {}, {
        x: O(i.prev.x, d, t),
        y: i.prev.y
      }));
    }
  return a;
}, mt = {
  fill: "#fff",
  stroke: "#3182bd",
  strokeWidth: 1
}, k = {
  activeDot: !0,
  animateNewValues: !0,
  animationBegin: 0,
  animationDuration: 1500,
  animationEasing: "ease",
  animationInterpolateFn: ht,
  animationMatchBy: pe,
  connectNulls: !1,
  dot: !0,
  hide: !1,
  isAnimationActive: "auto",
  label: !1,
  legendType: "line",
  shape: Je,
  xAxisId: 0,
  yAxisId: 0,
  zIndex: ce.line,
  type: "linear"
};
function yt(e, t) {
  return e && e !== "none" ? e : t;
}
var ft = (e, t, n) => {
  var a = e.dataKey, i = e.name, r = e.stroke, d = e.fill, l = e.legendType, u = e.hide, c = e.dot;
  return [{
    inactive: u,
    dataKey: a,
    type: l,
    // the same colors as the dots get in LineDotsWrapper
    dot: Ae(c, {
      fill: t ?? d,
      stroke: r
    }, n),
    color: r,
    value: U(i, a),
    payload: e
  }];
}, xt = /* @__PURE__ */ s.memo((e) => {
  var t = e.dataKey, n = e.data, a = e.stroke, i = e.strokeWidth, r = e.fill, d = e.name, l = e.hide, u = e.unit, c = e.formatter, h = e.tooltipType, m = e.id, f = {
    dataDefinedOnItem: n,
    getPosition: be,
    settings: {
      stroke: a,
      strokeWidth: i,
      fill: r,
      dataKey: t,
      nameKey: void 0,
      name: U(d, t),
      hide: l,
      type: h,
      color: a,
      unit: u,
      formatter: c,
      graphicalItemId: m,
      ignoreDataEntryColors: !0
    }
  };
  return /* @__PURE__ */ s.createElement(Pe, {
    tooltipEntrySettings: f
  });
});
function gt(e) {
  var t = e.clipPathId, n = e.points, a = e.props, i = a.dot, r = a.dataKey, d = a.dotFill, l = a.needClip, u = a.unthemedColors;
  a.id;
  var c = j(a, rt), h = Ve(c);
  return /* @__PURE__ */ s.createElement(Me, {
    points: n,
    dot: i,
    className: "recharts-line-dots",
    dotClassName: "recharts-line-dot",
    dataKey: r,
    baseProps: x(x({}, h), {}, {
      fill: d ?? h.fill
    }),
    unthemedColors: u,
    needClip: l,
    clipPathId: t
  });
}
function At(e) {
  var t = e.showLabels, n = e.children, a = e.points, i = s.useMemo(() => a == null ? void 0 : a.map((r) => {
    var d, l, u = {
      x: (d = r.x) !== null && d !== void 0 ? d : 0,
      y: (l = r.y) !== null && l !== void 0 ? l : 0,
      width: 0,
      lowerWidth: 0,
      upperWidth: 0,
      height: 0
    };
    return x(x({}, u), {}, {
      value: r.value,
      payload: r.payload,
      viewBox: u,
      /*
       * Line is not passing parentViewBox to the LabelList so the labels can escape - looks like a bug, should we pass parentViewBox?
       * Or should this just be the root chart viewBox?
       */
      parentViewBox: void 0,
      fill: void 0
    });
  }), [a]);
  return /* @__PURE__ */ s.createElement(Fe, {
    value: t ? i : void 0
  }, n);
}
function Pt(e) {
  var t = e.clipPathId, n = e.pathRef, a = e.points, i = e.props, r = e.animationElapsedTime, d = e.isAnimating, l = e.isEntrance, u = e.visibleLength, c = i.type, h = i.layout, m = i.connectNulls, f = i.needClip, o = i.shape, y = i.strokeDasharray, A = j(i, lt), g = x(x({}, $e(A)), {}, {
    fill: "none",
    className: "recharts-line-curve",
    clipPath: f ? "url(#clipPath-".concat(t, ")") : void 0,
    points: a,
    type: c,
    layout: h,
    connectNulls: m,
    strokeDasharray: y ?? i.strokeDasharray,
    pathRef: n,
    animationElapsedTime: r,
    isAnimating: d,
    isEntrance: i.animateNewValues ? l : !1,
    visibleLength: u
  });
  return /* @__PURE__ */ s.createElement(s.Fragment, null, (a == null ? void 0 : a.length) > 1 && /* @__PURE__ */ s.createElement(ze, {
    option: o,
    DefaultShape: k.shape,
    shapeProps: g
  }), /* @__PURE__ */ s.createElement(gt, {
    points: a,
    clipPathId: t,
    props: i
  }));
}
function bt(e) {
  var t = e.clipPathId, n = e.props, a = e.pathRef, i = e.previousPointsRef, r = n.points, d = n.isAnimationActive, l = n.animationBegin, u = n.animationDuration, c = n.animationEasing, h = n.animationMatchBy, m = n.animationInterpolateFn, f = n.layout, o = pt(a.current), y = We(n.onAnimationStart, n.onAnimationEnd), A = y.isAnimating, g = y.handleAnimationStart, D = y.handleAnimationEnd, v = !A, P = He(r), I = s.useCallback((b) => b > 0 && o > 0, [o]);
  return /* @__PURE__ */ s.createElement(At, {
    points: r,
    showLabels: v
  }, n.children, /* @__PURE__ */ s.createElement(Ke, {
    animationInput: r,
    animationIdPrefix: "recharts-line-",
    items: r,
    previousItemsRef: i,
    isAnimationActive: d,
    animationBegin: l,
    animationDuration: u,
    animationEasing: c,
    onAnimationStart: g,
    onAnimationEnd: D,
    animationInterpolateFn: m,
    animationMatchBy: h,
    shouldUpdatePreviousRef: I,
    layout: f
  }, (b, p, E) => {
    var L = A || p < 1, S = L ? P(p, o) : null;
    return /* @__PURE__ */ s.createElement(Pt, {
      props: n,
      points: b,
      clipPathId: t,
      pathRef: a,
      animationElapsedTime: p,
      isAnimating: L,
      isEntrance: E,
      visibleLength: S
    });
  }), /* @__PURE__ */ s.createElement(Be, {
    label: n.label
  }));
}
function It(e) {
  var t = e.clipPathId, n = e.props, a = s.useRef(null), i = s.useRef(null);
  return /* @__PURE__ */ s.createElement(bt, {
    props: n,
    clipPathId: t,
    previousPointsRef: a,
    pathRef: i
  });
}
var Dt = (e, t) => {
  var n, a;
  return {
    x: (n = e.x) !== null && n !== void 0 ? n : void 0,
    y: (a = e.y) !== null && a !== void 0 ? a : void 0,
    value: e.value,
    // getValueByDataKey does not validate the output type
    errorVal: G(e.payload, t)
  };
};
class Et extends s.Component {
  render() {
    var t = this.props, n = t.hide, a = t.dot, i = t.points, r = t.className, d = t.xAxisId, l = t.yAxisId, u = t.top, c = t.left, h = t.width, m = t.height, f = t.id, o = t.needClip, y = t.zIndex;
    if (n)
      return null;
    var A = ke("recharts-line", r), g = f, D = Se(a), v = D.r, P = D.strokeWidth, I = Ce(a), b = v * 2 + P, p = o ? "url(#clipPath-".concat(I ? "" : "dots-").concat(g, ")") : void 0;
    return /* @__PURE__ */ s.createElement(Oe, {
      zIndex: y
    }, /* @__PURE__ */ s.createElement(we, {
      className: A
    }, o && /* @__PURE__ */ s.createElement("defs", null, /* @__PURE__ */ s.createElement(Te, {
      clipPathId: g,
      xAxisId: d,
      yAxisId: l
    }), !I && /* @__PURE__ */ s.createElement("clipPath", {
      id: "clipPath-dots-".concat(g)
    }, /* @__PURE__ */ s.createElement("rect", {
      x: c - b / 2,
      y: u - b / 2,
      width: h + b,
      height: m + b
    }))), /* @__PURE__ */ s.createElement(Ne, {
      xAxisId: d,
      yAxisId: l,
      data: i,
      dataPointFormatter: Dt,
      errorBarOffset: 0,
      clipPath: o ? "url(#clipPath-".concat(g, ")") : void 0
    }, /* @__PURE__ */ s.createElement(je, {
      xAxisId: d,
      yAxisId: l
    }, /* @__PURE__ */ s.createElement(It, {
      props: this.props,
      clipPathId: g
    })))), /* @__PURE__ */ s.createElement(Re, {
      activeDot: this.props.activeDot,
      points: i,
      mainColor: this.props.stroke,
      itemDataKey: this.props.dataKey,
      clipPath: p,
      themedActiveStyles: this.props.themedActiveStyles
    }));
  }
}
function Lt(e) {
  var t = V(e, k), n = t.activeDot, a = t.animateNewValues, i = t.animationBegin, r = t.animationDuration, d = t.animationEasing, l = t.connectNulls, u = t.dot, c = t.hide, h = t.isAnimationActive, m = t.label, f = t.legendType, o = t.xAxisId, y = t.yAxisId, A = t.id, g = j(t, ot), D = Ie(o, y), v = D.needClip, P = De(), I = Ee(), b = M(), p = Le((q) => it(q, o, y, b, A));
  if (I !== "horizontal" && I !== "vertical" || p == null || P == null)
    return null;
  var E = P.height, L = P.width, S = P.x, C = P.y;
  return /* @__PURE__ */ s.createElement(Et, w({}, g, {
    id: A,
    connectNulls: l,
    dot: u,
    activeDot: n,
    animateNewValues: a,
    animationBegin: i,
    animationDuration: r,
    animationEasing: d,
    isAnimationActive: h,
    hide: c,
    label: m,
    legendType: f,
    xAxisId: o,
    yAxisId: y,
    points: p,
    layout: I,
    height: E,
    width: L,
    left: S,
    top: C,
    needClip: v
  }));
}
function kt(e) {
  var t = e.layout, n = e.xAxis, a = e.yAxis, i = e.xAxisTicks, r = e.yAxisTicks, d = e.dataKey, l = e.bandSize, u = e.displayedData;
  return u.map((c, h) => {
    var m = G(c, d);
    if (t === "horizontal") {
      var f = W({
        axis: n,
        ticks: i,
        bandSize: l,
        entry: c,
        index: h
      }), o = K(m) ? null : a.scale.map(m);
      return {
        x: f,
        y: o ?? null,
        value: m,
        payload: c
      };
    }
    var y = K(m) ? null : n.scale.map(m), A = W({
      axis: a,
      ticks: r,
      bandSize: l,
      entry: c,
      index: h
    });
    return {
      x: y ?? null,
      y: A,
      value: m,
      payload: c
    };
  }).filter(Boolean);
}
function St(e) {
  var t, n, a, i, r, d, l, u, c, h, m, f = e.fill, o = x(x({}, e), {}, {
    fill: f != null && typeof f == "object" ? f.color : f
  }), y = ie(), A = re({
    dataKey: o.dataKey,
    xAxisId: (t = o.xAxisId) !== null && t !== void 0 ? t : k.xAxisId,
    yAxisId: (n = o.yAxisId) !== null && n !== void 0 ? n : k.yAxisId
  }), g = le(A, o), D = oe(g), v = se(g, o, mt), P = v == null ? void 0 : v.strokeDasharray, I = de(o), b = ue(g, o), p = V(x(x({}, o), {}, {
    dataKey: A,
    activeDot: o.activeDot,
    // with a theme, a line without dots has no dot in its legend icon either
    legendType: (a = o.legendType) !== null && a !== void 0 ? a : ve((i = o.dot) !== null && i !== void 0 ? i : k.dot, y != null),
    fill: (r = o.fill) !== null && r !== void 0 ? r : v == null ? void 0 : v.fill,
    fillOpacity: (d = o.fillOpacity) !== null && d !== void 0 ? d : v == null ? void 0 : v.fillOpacity,
    stroke: (l = o.stroke) !== null && l !== void 0 ? l : v == null ? void 0 : v.stroke,
    strokeOpacity: (u = o.strokeOpacity) !== null && u !== void 0 ? u : v == null ? void 0 : v.strokeOpacity,
    strokeWidth: (c = o.strokeWidth) !== null && c !== void 0 ? c : v == null ? void 0 : v.strokeWidth,
    strokeDasharray: (h = o.strokeDasharray) !== null && h !== void 0 ? h : Array.isArray(P) ? P.join(",") : P
  }), k), E = (m = o.fill) !== null && m !== void 0 ? m : y == null ? p.fill : yt(p.stroke, v == null ? void 0 : v.fill), L = M(), S = he(p.stroke);
  return /* @__PURE__ */ s.createElement(me, {
    id: p.id,
    type: "line"
  }, (C) => /* @__PURE__ */ s.createElement(s.Fragment, null, /* @__PURE__ */ s.createElement(ye, {
    legendPayload: ft(p, E, y != null)
  }), /* @__PURE__ */ s.createElement(xt, {
    dataKey: p.dataKey,
    data: p.data,
    stroke: p.stroke,
    strokeWidth: p.strokeWidth,
    fill: p.fill,
    name: p.name,
    hide: p.hide,
    unit: p.unit,
    formatter: p.formatter,
    tooltipType: p.tooltipType,
    id: C
  }), /* @__PURE__ */ s.createElement(fe, {
    type: "line",
    id: C,
    data: p.data,
    xAxisId: p.xAxisId,
    yAxisId: p.yAxisId,
    zAxisId: 0,
    dataKey: p.dataKey,
    hide: p.hide,
    isPanorama: L
  }), /* @__PURE__ */ s.createElement(xe, {
    value: D
  }, /* @__PURE__ */ s.createElement(ge, {
    value: S
  }, /* @__PURE__ */ s.createElement(Lt, w({}, p, {
    id: C,
    dotFill: E,
    unthemedColors: I,
    themedActiveStyles: b
  }))))));
}
var Ct = /* @__PURE__ */ s.memo(St, ne);
Ct.displayName = "Line";
export {
  Ct as L
};
