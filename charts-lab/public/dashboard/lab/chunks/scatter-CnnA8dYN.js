import { r as s, aa as J, a$ as Q, c as ee, aE as ve, b0 as me, b1 as te, b2 as ae, b3 as ye, b4 as he, b5 as fe, h as xe, aI as Ae, aJ as be, aK as Ie, aL as ge, aM as Se, aN as Ee, l as Pe, i as Z, D as ie, k as Oe, aS as ne, R as ke, b6 as Ce, b7 as Te, P as De, p as K, e as le, b8 as Fe, t as je, v as we, x as re, K as _e, F as ze, b9 as Ke, Z as se, L as j, ba as Le, I as Me, aT as oe, bb as Be, bc as de, bd as Ne, be as We, bf as U, bg as C, g as L, aV as N, bh as V, bi as $e, N as Ze, bj as Re, U as Ge, ab as Je, z as Y, bk as Ue, bl as Ve, aY as Ye, Q as Xe, a3 as He, a4 as qe, a5 as Qe, bm as et, n as ue, G as X, bn as tt, d as at, H as it, ag as nt, bo as lt, ak as rt, a0 as st, a8 as ot, a6 as dt, a9 as ut, av as ct, bp as pt, bq as vt, br as mt, C as yt, a as ht, j as k, X as ft, Y as xt } from "./dash-entry-FlI7fUkx.js";
import { u as At, c as bt, F as It, m as gt, a as St, I as Et } from "./shared-pmFfC0J9.js";
import { C as Pt } from "./CartesianGrid-Cp8nCtRx.js";
var Ot = ["option"];
function W() {
  return W = Object.assign ? Object.assign.bind() : function(e) {
    for (var a = 1; a < arguments.length; a++) {
      var t = arguments[a];
      for (var i in t) ({}).hasOwnProperty.call(t, i) && (e[i] = t[i]);
    }
    return e;
  }, W.apply(null, arguments);
}
function kt(e, a) {
  if (e == null) return {};
  var t, i, n = Ct(e, a);
  if (Object.getOwnPropertySymbols) {
    var l = Object.getOwnPropertySymbols(e);
    for (i = 0; i < l.length; i++) t = l[i], a.indexOf(t) === -1 && {}.propertyIsEnumerable.call(e, t) && (n[t] = e[t]);
  }
  return n;
}
function Ct(e, a) {
  if (e == null) return {};
  var t = {};
  for (var i in e) if ({}.hasOwnProperty.call(e, i)) {
    if (a.indexOf(i) !== -1) continue;
    t[i] = e[i];
  }
  return t;
}
function H(e) {
  return /* @__PURE__ */ s.createElement(Q, e);
}
function Tt(e) {
  var a = e.option, t = kt(e, Ot);
  return typeof a == "string" ? /* @__PURE__ */ s.createElement(J, {
    option: /* @__PURE__ */ s.createElement(Q, W({
      type: a
    }, t)),
    DefaultShape: H,
    shapeProps: t
  }) : /* @__PURE__ */ s.createElement(J, {
    option: a,
    DefaultShape: H,
    shapeProps: t
  });
}
var Dt = (e, a, t, i, n, l, r) => te(e, "xAxis", a, r), Ft = (e, a, t, i, n, l, r) => ae(e, "xAxis", a, r), jt = (e, a, t, i, n, l, r) => te(e, "yAxis", t, r), wt = (e, a, t, i, n, l, r) => ae(e, "yAxis", t, r), _t = (e, a, t, i) => ye(e, "zAxis", i, !1), zt = (e, a, t, i, n) => n, Kt = (e, a, t, i, n, l) => l, Lt = (e, a, t, i, n, l, r, d) => d, Mt = (e, a, t, i, n, l, r, d, u) => u, Bt = (e, a, t, i, n, l, r, d, u, v) => v, Nt = (e, a, t, i, n, l, r) => me(e, void 0, void 0, r), Wt = ee([he, zt], (e, a) => e.filter((t) => t.type === "scatter").find((t) => t.id === a)), $t = ee([Nt, Dt, Ft, jt, wt, _t, Wt, Kt, ve, Lt, Mt, Bt], (e, a, t, i, n, l, r, d, u, v, c, p) => {
  var m = e.chartData, o = e.dataStartIndex, b = e.dataEndIndex;
  if (r != null) {
    var x;
    if ((r == null ? void 0 : r.data) != null && r.data.length > 0 ? x = r.data : x = m == null ? void 0 : m.slice(o, b + 1), !(x == null || a == null || i == null || t == null || n == null || (t == null ? void 0 : t.length) === 0 || (n == null ? void 0 : n.length) === 0))
      return la({
        displayedData: x,
        xAxis: a,
        yAxis: i,
        zAxis: l,
        scatterSettings: r,
        xAxisTicks: t,
        yAxisTicks: n,
        cells: d,
        layout: u,
        seriesFill: v,
        seriesStroke: c,
        unthemedColors: p
      });
  }
}), Zt = ["id"], Rt = ["onMouseEnter", "onClick", "onMouseLeave"], Gt = ["animationBegin", "animationDuration", "animationEasing", "hide", "isAnimationActive", "legendType", "lineJointType", "lineType", "shape", "xAxisId", "yAxisId", "zAxisId"];
function $(e, a) {
  if (e == null) return {};
  var t, i, n = Jt(e, a);
  if (Object.getOwnPropertySymbols) {
    var l = Object.getOwnPropertySymbols(e);
    for (i = 0; i < l.length; i++) t = l[i], a.indexOf(t) === -1 && {}.propertyIsEnumerable.call(e, t) && (n[t] = e[t]);
  }
  return n;
}
function Jt(e, a) {
  if (e == null) return {};
  var t = {};
  for (var i in e) if ({}.hasOwnProperty.call(e, i)) {
    if (a.indexOf(i) !== -1) continue;
    t[i] = e[i];
  }
  return t;
}
function D() {
  return D = Object.assign ? Object.assign.bind() : function(e) {
    for (var a = 1; a < arguments.length; a++) {
      var t = arguments[a];
      for (var i in t) ({}).hasOwnProperty.call(t, i) && (e[i] = t[i]);
    }
    return e;
  }, D.apply(null, arguments);
}
function q(e, a) {
  var t = Object.keys(e);
  if (Object.getOwnPropertySymbols) {
    var i = Object.getOwnPropertySymbols(e);
    a && (i = i.filter(function(n) {
      return Object.getOwnPropertyDescriptor(e, n).enumerable;
    })), t.push.apply(t, i);
  }
  return t;
}
function h(e) {
  for (var a = 1; a < arguments.length; a++) {
    var t = arguments[a] != null ? arguments[a] : {};
    a % 2 ? q(Object(t), !0).forEach(function(i) {
      Ut(e, i, t[i]);
    }) : Object.getOwnPropertyDescriptors ? Object.defineProperties(e, Object.getOwnPropertyDescriptors(t)) : q(Object(t)).forEach(function(i) {
      Object.defineProperty(e, i, Object.getOwnPropertyDescriptor(t, i));
    });
  }
  return e;
}
function Ut(e, a, t) {
  return (a = Vt(a)) in e ? Object.defineProperty(e, a, { value: t, enumerable: !0, configurable: !0, writable: !0 }) : e[a] = t, e;
}
function Vt(e) {
  var a = Yt(e, "string");
  return typeof a == "symbol" ? a : a + "";
}
function Yt(e, a) {
  if (typeof e != "object" || !e) return e;
  var t = e[Symbol.toPrimitive];
  if (t !== void 0) {
    var i = t.call(e, a);
    if (typeof i != "object") return i;
    throw new TypeError("@@toPrimitive must return a primitive value.");
  }
  return (a === "string" ? String : Number)(e);
}
var Xt = (e, a, t) => {
  var i = e.dataKey, n = e.name, l = e.fill, r = e.stroke, d = e.legendType, u = e.hide;
  return [{
    inactive: u,
    dataKey: i,
    type: d,
    /*
     * Only an explicit shape describes the points to the legend, so that the legend of a Scatter
     * with the default shape stays unchanged. The legend symbol gets the same fill and stroke as the points,
     * so that a stroke-only shape (fill="none") stays visible in the legend.
     */
    dot: typeof a == "string" ? {
      symbol: a,
      fill: l,
      stroke: r
    } : void 0,
    color: l,
    fill: t,
    value: le(n, i),
    payload: e
  }];
}, Ht = /* @__PURE__ */ s.memo((e) => {
  var a = e.dataKey, t = e.points, i = e.stroke, n = e.strokeWidth, l = e.fill, r = e.name, d = e.hide, u = e.formatter, v = e.tooltipType, c = e.id, p = {
    dataDefinedOnItem: t == null ? void 0 : t.map((m) => m.tooltipPayload),
    getPosition: (m) => {
      var o;
      return t == null || (o = t[Number(m)]) === null || o === void 0 ? void 0 : o.tooltipPosition;
    },
    settings: {
      stroke: i,
      strokeWidth: n,
      fill: l,
      nameKey: void 0,
      dataKey: a,
      name: le(r, a),
      hide: d,
      type: v,
      color: l,
      unit: "",
      // why doesn't Scatter support unit?
      formatter: u,
      graphicalItemId: c
    }
  };
  return /* @__PURE__ */ s.createElement(_e, {
    tooltipEntrySettings: p
  });
});
function qt(e) {
  var a = e.points, t = e.props, i = t.line, n = t.lineType, l = t.lineJointType;
  if (!i)
    return null;
  var r = ue(t), d = nt(i), u, v;
  if (n === "joint")
    u = a.map((g) => {
      var E, S;
      return {
        x: (E = g.cx) !== null && E !== void 0 ? E : null,
        y: (S = g.cy) !== null && S !== void 0 ? S : null
      };
    });
  else if (n === "fitting") {
    var c = lt(a), p = c.xmin, m = c.xmax, o = c.a, b = c.b, x = (g) => o * g + b;
    u = [{
      x: p,
      y: x(p)
    }, {
      x: m,
      y: x(m)
    }];
  }
  var I = h(h(h({}, r), {}, {
    // @ts-expect-error customLineProps is contributing unknown props
    fill: "none",
    // @ts-expect-error customLineProps is contributing unknown props
    stroke: r && r.fill
  }, d), {}, {
    // @ts-expect-error linePoints is used before it is assigned (???)
    points: u
  });
  return /* @__PURE__ */ s.isValidElement(i) ? v = /* @__PURE__ */ s.cloneElement(i, I) : typeof i == "function" ? v = i(I) : v = /* @__PURE__ */ s.createElement(rt, D({}, I, {
    type: l
  })), /* @__PURE__ */ s.createElement(j, {
    className: "recharts-scatter-line",
    key: "recharts-scatter-line"
  }, v);
}
function Qt(e, a, t, i) {
  var n, l, r = Y(e) && i != null ? i.fill : a, d = Y(e) && i != null ? i.stroke : t, u = e != null && typeof e == "object" && "fill" in e && typeof e.fill == "string" ? e.fill : void 0, v = e != null && typeof e == "object" && "stroke" in e && typeof e.stroke == "string" ? e.stroke : void 0;
  return (n = (l = u ?? r) !== null && l !== void 0 ? l : v) !== null && n !== void 0 ? n : d;
}
function ea(e) {
  var a = e.showLabels, t = e.points, i = e.seriesFill, n = e.seriesStroke, l = e.unthemedColors, r = e.children, d = Ve(), u = s.useMemo(() => ({
    hasFilledShapes: !1,
    getShapeColors: (c) => {
      var p;
      return de((p = t[c]) === null || p === void 0 ? void 0 : p.payload, i, n, l);
    }
  }), [t, i, n, l]), v = s.useMemo(() => t == null ? void 0 : t.map((c) => {
    var p, m, o = {
      /*
       * Scatter label uses x and y as the reference point for the label,
       * not cx and cy.
       */
      x: (p = c.x) !== null && p !== void 0 ? p : 0,
      /*
       * Scatter label uses x and y as the reference point for the label,
       * not cx and cy.
       */
      y: (m = c.y) !== null && m !== void 0 ? m : 0,
      width: c.width,
      height: c.height,
      lowerWidth: c.width,
      upperWidth: c.width
    };
    return h(h({}, o), {}, {
      /*
       * Here we put undefined because Scatter shows two values usually, one for X and one for Y.
       * LabelList will see this undefined and will use its own `dataKey` prop to determine which value to show,
       * using the payload below.
       */
      value: void 0,
      payload: c.payload,
      viewBox: o,
      parentViewBox: d,
      fill: void 0
    });
  }), [d, t]);
  return /* @__PURE__ */ s.createElement(Ye, {
    value: a ? v : void 0
  }, /* @__PURE__ */ s.createElement(Xe, {
    value: u
  }, r));
}
function ta(e) {
  var a, t = e.entry, i = e.paintFill, n = e.index, l = e.shape, r = e.activeShape, d = e.baseProps, u = e.entryStyleOverrides, v = e.themedActiveStyles, c = e.id, p = e.restOfAllOtherProps, m = e.animationElapsedTime, o = e.isAnimating, b = e.isEntrance, x = e.onMouseEnterFromContext, I = e.onMouseLeaveFromContext, g = e.onClickFromContext, E = r != null && r !== !1, S = s.useMemo(() => {
    var O = String(n);
    return (T) => E && st(T) === O;
  }, [E, n]), A = (a = re(S)) !== null && a !== void 0 ? a : !1, y = A && r != null && r !== !1 ? r : l, f = h(h(h(h(h(h({}, d.fill !== void 0 && {
    fill: d.fill
  }), d.stroke !== void 0 && {
    stroke: d.stroke
  }), d.strokeWidth !== void 0 && {
    strokeWidth: d.strokeWidth
  }), d.strokeOpacity !== void 0 && {
    strokeOpacity: d.strokeOpacity
  }), d.fillOpacity !== void 0 && {
    fillOpacity: d.fillOpacity
  }), d.strokeDasharray !== void 0 && {
    strokeDasharray: d.strokeDasharray
  }), P = h(h(h(h(h(h({}, f), u), t), i == null ? void 0 : {
    fill: i
  }), A ? ot(r, v, t) : void 0), {}, {
    isActive: A,
    index: n,
    animationElapsedTime: m,
    isAnimating: o,
    isEntrance: b,
    [dt]: String(c)
  });
  return /* @__PURE__ */ s.createElement(
    se,
    {
      zIndex: A ? ie.activeDot : void 0
    },
    /* @__PURE__ */ s.createElement(j, D({
      className: "recharts-scatter-symbol"
    }, ut(p, t, n), {
      onMouseEnter: x(t, n),
      onMouseLeave: I(t, n),
      onClick: g(t, n)
    }), /* @__PURE__ */ s.createElement(Tt, D({
      option: y
    }, P)))
  );
}
function aa(e) {
  var a = e.points, t = e.allOtherScatterProps, i = e.animationElapsedTime, n = e.isAnimating, l = e.isEntrance, r = t.shape, d = t.activeShape, u = t.dataKey, v = t.unthemedColors, c = t.themedActiveStyles, p = t.id, m = $(t, Zt), o = t.onMouseEnter, b = t.onClick, x = t.onMouseLeave, I = $(t, Rt), g = He(o, u, p), E = qe(x), S = Qe(b, u, p);
  if (!et(a))
    return null;
  var A = ue(m), y = t.fillObject == null ? A : h(h({}, A), {}, {
    fill: X(oe(p))
  });
  return /* @__PURE__ */ s.createElement(s.Fragment, null, /* @__PURE__ */ s.createElement(qt, {
    points: a,
    props: m
  }), a.map((f, P) => /* @__PURE__ */ s.createElement(ta, {
    key: "symbol-".concat(f == null ? void 0 : f.cx, "-").concat(f == null ? void 0 : f.cy, "-").concat(f == null ? void 0 : f.size, "-").concat(P),
    entry: f,
    paintFill: at(f.payload).fillObject == null ? void 0 : X(it(p, P)),
    index: P,
    shape: r,
    activeShape: d,
    baseProps: y,
    entryStyleOverrides: tt(f, v),
    themedActiveStyles: c,
    id: p,
    restOfAllOtherProps: I,
    animationElapsedTime: i,
    isAnimating: n,
    isEntrance: l,
    onMouseEnterFromContext: g,
    onMouseLeaveFromContext: E,
    onClickFromContext: S
  })));
}
var ia = (e, a) => e == null ? [] : a === 1 ? e.flatMap((t) => t.status === "removed" ? [] : [t.next]) : e.flatMap((t) => t.status === "removed" ? [] : t.status === "matched" ? [h(h({}, t.next), {}, {
  cx: t.next.cx == null ? void 0 : K(t.prev.cx, t.next.cx, a),
  cy: t.next.cy == null ? void 0 : K(t.prev.cy, t.next.cy, a),
  size: K(t.prev.size, t.next.size, a)
})] : [h(h({}, t.next), {}, {
  size: K(0, t.next.size, a)
})]);
function na(e) {
  var a = e.previousPointsRef, t = e.props, i = t.points, n = t.isAnimationActive, l = t.animationBegin, r = t.animationDuration, d = t.animationEasing, u = t.animationInterpolateFn, v = Ze(), c = v.isAnimating, p = v.handleAnimationStart, m = v.handleAnimationEnd, o = Re();
  return o == null ? null : /* @__PURE__ */ s.createElement(ea, {
    showLabels: !c,
    points: i,
    seriesFill: t.fill,
    seriesStroke: t.stroke,
    unthemedColors: t.unthemedColors
  }, /* @__PURE__ */ s.createElement(Ge, {
    animationInput: t,
    animationIdPrefix: "recharts-scatter-",
    items: i,
    previousItemsRef: a,
    isAnimationActive: n,
    animationBegin: l,
    animationDuration: r,
    animationEasing: d,
    onAnimationStart: p,
    onAnimationEnd: m,
    animationInterpolateFn: u,
    animationMatchBy: t.animationMatchBy,
    layout: o
  }, (b, x, I) => /* @__PURE__ */ s.createElement(j, null, /* @__PURE__ */ s.createElement(aa, {
    points: b,
    allOtherScatterProps: t,
    showLabels: !c,
    animationElapsedTime: x,
    isAnimating: c || x < 1,
    isEntrance: I
  }))), t.children, /* @__PURE__ */ s.createElement(Je, {
    label: t.label
  }));
}
function la(e) {
  var a = e.displayedData, t = e.xAxis, i = e.yAxis, n = e.zAxis, l = e.scatterSettings, r = e.xAxisTicks, d = e.yAxisTicks, u = e.cells, v = e.layout, c = e.seriesFill, p = e.seriesStroke, m = e.unthemedColors, o = U(l.dataKey, t.dataKey, v, "xAxis"), b = U(l.dataKey, i.dataKey, v, "yAxis"), x = n && n.dataKey, I = n ? n.range : C.range, g = I && I[0], E = t.scale.bandwidth ? t.scale.bandwidth() : 0, S = i.scale.bandwidth ? i.scale.bandwidth() : 0;
  return a.map((A, y) => {
    var f = L(A, o), P = L(A, b), O = L(A, x), T = N(O) || Ue(O) ? "-" : O, F = Qt(A, c, p, m), R = [{
      name: N(t.dataKey) ? l.name : t.name || String(o),
      unit: t.unit || "",
      // @ts-expect-error getValueByDataKey does not validate the output type
      value: f,
      payload: A,
      dataKey: o,
      type: l.tooltipType,
      graphicalItemId: l.id,
      color: F,
      fill: F
    }, {
      name: N(i.dataKey) ? l.name : i.name || String(b),
      unit: i.unit || "",
      // @ts-expect-error getValueByDataKey does not validate the output type
      value: P,
      payload: A,
      dataKey: b,
      type: l.tooltipType,
      graphicalItemId: l.id,
      color: F,
      fill: F
    }];
    T !== "-" && n != null && R.push({
      // @ts-expect-error name prop should not have dataKey in it
      name: n.name || n.dataKey,
      unit: n.unit || "",
      // @ts-expect-error getValueByDataKey does not validate the output type
      value: T,
      payload: A,
      dataKey: x,
      type: l.tooltipType,
      graphicalItemId: l.id,
      color: F,
      fill: F
    });
    var w = V({
      axis: t,
      ticks: r,
      bandSize: E,
      entry: A,
      index: y,
      dataKey: o
    }), _ = V({
      axis: i,
      ticks: d,
      bandSize: S,
      entry: A,
      index: y,
      dataKey: b
    }), B = T !== "-" && n != null ? n.scale.map(T) : g, z = B == null ? 0 : Math.sqrt(Math.max(B, 0) / Math.PI), G = typeof A == "object" && A !== null ? h({}, A) : {};
    return delete G.id, $e(h(h({}, G), {}, {
      cx: w,
      cy: _,
      x: w == null ? void 0 : w - z,
      y: _ == null ? void 0 : _ - z,
      width: 2 * z,
      height: 2 * z,
      size: B,
      node: {
        x: f,
        y: P,
        z: T
      },
      tooltipPayload: R,
      tooltipPosition: {
        x: w,
        y: _
      },
      payload: A
    }, u && u[y] && u[y].props), A);
  });
}
var ra = (e, a, t) => ({
  x: e.cx,
  y: e.cy,
  value: Number(t === "x" ? e.node.x : e.node.y),
  // @ts-expect-error getValueByDataKey does not validate the output type
  errorVal: L(e, a)
});
function sa(e) {
  var a = e.hide, t = e.points, i = e.className, n = e.needClip, l = e.xAxisId, r = e.yAxisId, d = e.id, u = e.fill, v = e.stroke, c = e.unthemedColors, p = s.useRef(null);
  if (a)
    return null;
  var m = ze("recharts-scatter", i), o = d, b = n ? "url(#clipPath-".concat(o, ")") : void 0, x = Ke(t.map((I) => I.payload));
  return /* @__PURE__ */ s.createElement(se, {
    zIndex: e.zIndex
  }, /* @__PURE__ */ s.createElement(j, {
    className: m,
    clipPath: b,
    id: d
  }, (n || e.fillObject != null || x) && /* @__PURE__ */ s.createElement("defs", null, n && /* @__PURE__ */ s.createElement(Le, {
    clipPathId: o,
    xAxisId: l,
    yAxisId: r
  }), e.fillObject != null && /* @__PURE__ */ s.createElement(Me, {
    id: oe(d),
    fillObject: e.fillObject,
    color: u
  }), x && /* @__PURE__ */ s.createElement(Be, {
    id: d,
    entries: t.map((I, g) => ({
      index: g,
      payload: I.payload,
      color: de(I.payload, u, v, c).fill
    }))
  })), /* @__PURE__ */ s.createElement(Ne, {
    xAxisId: l,
    yAxisId: r,
    data: t,
    dataPointFormatter: ra,
    errorBarOffset: 0,
    clipPath: b
  }, /* @__PURE__ */ s.createElement(j, {
    key: "recharts-scatter-symbols"
  }, /* @__PURE__ */ s.createElement(We, {
    xAxisId: l,
    yAxisId: r
  }, /* @__PURE__ */ s.createElement(na, {
    props: e,
    previousPointsRef: p
  }))))));
}
var M = {
  xAxisId: 0,
  yAxisId: 0,
  zAxisId: 0,
  label: !1,
  line: !1,
  legendType: "circle",
  lineType: "joint",
  lineJointType: "linear",
  shape: "circle",
  hide: !1,
  isAnimationActive: "auto",
  animationBegin: 0,
  animationDuration: 400,
  animationEasing: "linear",
  animationMatchBy: Oe,
  animationInterpolateFn: ia,
  zIndex: ie.scatter
};
function oa(e) {
  var a = Z(e, M), t = a.animationBegin, i = a.animationDuration, n = a.animationEasing, l = a.hide, r = a.isAnimationActive, d = a.legendType, u = a.lineJointType, v = a.lineType, c = a.shape, p = a.xAxisId, m = a.yAxisId, o = a.zAxisId, b = $(a, Gt), x = Fe(p, m), I = x.needClip, g = s.useMemo(() => je(e.children, we), [e.children]), E = ne(), S = re((A) => $t(A, p, m, o, e.id, g, E, e.fill, e.stroke, e.unthemedColors));
  return I == null || S == null ? null : /* @__PURE__ */ s.createElement(s.Fragment, null, /* @__PURE__ */ s.createElement(Ht, {
    dataKey: e.dataKey,
    points: S,
    stroke: e.stroke,
    strokeWidth: e.strokeWidth,
    fill: e.fill,
    name: e.name,
    hide: e.hide,
    formatter: e.formatter,
    tooltipType: e.tooltipType,
    id: e.id
  }), /* @__PURE__ */ s.createElement(sa, D({}, b, {
    xAxisId: p,
    yAxisId: m,
    zAxisId: o,
    lineType: v,
    lineJointType: u,
    legendType: d,
    shape: c,
    hide: l,
    isAnimationActive: r,
    animationBegin: t,
    animationDuration: i,
    animationEasing: n,
    points: S,
    needClip: I
  })));
}
function da(e) {
  var a, t, i, n, l, r, d, u, v, c = xe(e.fill), p = c.color, m = c.fillObject, o = h(h({}, e), {}, {
    fill: p
  }), b = Ae({
    dataKey: o.dataKey,
    xAxisId: (a = o.xAxisId) !== null && a !== void 0 ? a : M.xAxisId,
    yAxisId: (t = o.yAxisId) !== null && t !== void 0 ? t : M.yAxisId
  }), x = be(b, o), I = Ie(b, o), g = m ?? I, E = ge(x), S = Se(o), A = Ee(x, o), y = Pe(x, o, void 0), f = Z(h(h({}, o), {}, {
    // the legend shows the same symbol as the points, unless legendType says otherwise
    legendType: (i = o.legendType) !== null && i !== void 0 ? i : typeof o.shape == "string" ? o.shape : void 0,
    fill: (n = o.fill) !== null && n !== void 0 ? n : y == null ? void 0 : y.fill,
    fillOpacity: (l = o.fillOpacity) !== null && l !== void 0 ? l : y == null ? void 0 : y.fillOpacity,
    stroke: (r = o.stroke) !== null && r !== void 0 ? r : y == null ? void 0 : y.stroke,
    strokeOpacity: (d = o.strokeOpacity) !== null && d !== void 0 ? d : y == null ? void 0 : y.strokeOpacity,
    strokeWidth: (u = o.strokeWidth) !== null && u !== void 0 ? u : y == null ? void 0 : y.strokeWidth,
    strokeDasharray: (v = o.strokeDasharray) !== null && v !== void 0 ? v : Array.isArray(y == null ? void 0 : y.strokeDasharray) ? y.strokeDasharray.join(",") : y == null ? void 0 : y.strokeDasharray
  }), M), P = ne();
  return /* @__PURE__ */ s.createElement(ke, {
    id: f.id,
    type: "scatter"
  }, (O) => /* @__PURE__ */ s.createElement(s.Fragment, null, /* @__PURE__ */ s.createElement(Ce, {
    legendPayload: Xt(f, o.shape, g)
  }), /* @__PURE__ */ s.createElement(Te, {
    type: "scatter",
    id: O,
    data: f.data,
    xAxisId: f.xAxisId,
    yAxisId: f.yAxisId,
    zAxisId: f.zAxisId,
    dataKey: f.dataKey,
    hide: f.hide,
    name: f.name,
    tooltipType: f.tooltipType,
    isPanorama: P
  }), /* @__PURE__ */ s.createElement(De, {
    value: E
  }, /* @__PURE__ */ s.createElement(oa, D({}, f, {
    id: O,
    fillObject: g,
    unthemedColors: S,
    themedActiveStyles: A
  })))));
}
var ce = /* @__PURE__ */ s.memo(da, fe);
ce.displayName = "Scatter";
function ua(e) {
  var a = ct(), t = s.useRef(null);
  return s.useLayoutEffect(() => {
    t.current === null ? a(pt(e)) : t.current !== e && a(vt({
      prev: t.current,
      next: e
    })), t.current = e;
  }, [e, a]), s.useLayoutEffect(() => () => {
    t.current && (a(mt(t.current)), t.current = null);
  }, [a]), null;
}
var ca = {
  zAxisId: 0,
  range: C.range,
  scale: C.scale,
  type: C.type
};
function pe(e) {
  var a = Z(e, ca);
  return /* @__PURE__ */ s.createElement(ua, {
    domain: a.domain,
    id: a.zAxisId,
    dataKey: a.dataKey,
    name: a.name,
    unit: a.unit,
    range: a.range,
    scale: a.scale,
    type: a.type,
    allowDuplicatedCategory: C.allowDuplicatedCategory,
    allowDataOverflow: C.allowDataOverflow,
    reversed: C.reversed,
    includeHidden: C.includeHidden
  });
}
pe.displayName = "ZAxis";
var pa = ["item"], va = /* @__PURE__ */ s.forwardRef((e, a) => /* @__PURE__ */ s.createElement(yt, {
  chartName: "ScatterChart",
  defaultTooltipEventType: "item",
  validateTooltipEventTypes: pa,
  tooltipPayloadSearcher: ht,
  categoricalChartProps: e,
  ref: a
}));
function fa({ data: e, title: a, height: t, motion: i, tooltip: n, legendPosition: l, chartTheme: r, connection: d = "none", opacity: u = 0.8, minArea: v = 25, valueLabels: c = !1, axes: p, grid: m = !0, color: o, maxArea: b = 320, shape: x = "circle" }) {
  const I = At(r), g = bt(I, p, !0, !0);
  return k.jsx(It, { legendPosition: l, legendItems: [{ label: "Точки", color: o }], title: a, height: t, chartTheme: r, children: k.jsxs(va, { margin: gt, children: [m && k.jsx(Pt, { ...g.grid }), k.jsx(ft, { ...g.x, dataKey: "x", type: "number", name: "X" }), k.jsx(xt, { ...g.y, width: 42, dataKey: "y", type: "number", name: "Y" }), k.jsx(pe, { dataKey: "z", type: "number", name: "Z", range: [v, b] }), k.jsx(ce, { data: e, fill: o, stroke: o, fillOpacity: u, line: d !== "none", lineType: d === "fitting" ? "fitting" : "joint", label: c ? { dataKey: "z", position: "top" } : !1, shape: x, ...St(i) }), k.jsx(Et, { options: n, motionEnabled: (i == null ? void 0 : i.enabled) !== !1, fallbackColor: o })] }) });
}
export {
  fa as ScatterChart
};
