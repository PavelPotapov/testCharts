import { bE as ae, bF as ne, d4 as le, d5 as B, h as oe, W as z, i as se, D as ce, aS as ue, x as N, d6 as de, d7 as he, r as c, d8 as W, l as fe, aq as ve, ar as ye, as as xe, bG as K, d9 as M, Z as ge, da as O, db as _, dc as J, dd as Q, de as U, df as me, n as pe } from "./dash-entry-FlI7fUkx.js";
var Pe = ["x1", "y1", "x2", "y2", "key"], Ae = ["offset"], we = ["xAxisId", "yAxisId"], ke = ["xAxisId", "yAxisId"];
function X(e, t) {
  var i = Object.keys(e);
  if (Object.getOwnPropertySymbols) {
    var r = Object.getOwnPropertySymbols(e);
    t && (r = r.filter(function(n) {
      return Object.getOwnPropertyDescriptor(e, n).enumerable;
    })), i.push.apply(i, r);
  }
  return i;
}
function f(e) {
  for (var t = 1; t < arguments.length; t++) {
    var i = arguments[t] != null ? arguments[t] : {};
    t % 2 ? X(Object(i), !0).forEach(function(r) {
      ze(e, r, i[r]);
    }) : Object.getOwnPropertyDescriptors ? Object.defineProperties(e, Object.getOwnPropertyDescriptors(i)) : X(Object(i)).forEach(function(r) {
      Object.defineProperty(e, r, Object.getOwnPropertyDescriptor(i, r));
    });
  }
  return e;
}
function ze(e, t, i) {
  return (t = Se(t)) in e ? Object.defineProperty(e, t, { value: i, enumerable: !0, configurable: !0, writable: !0 }) : e[t] = i, e;
}
function Se(e) {
  var t = Ie(e, "string");
  return typeof t == "symbol" ? t : t + "";
}
function Ie(e, t) {
  if (typeof e != "object" || !e) return e;
  var i = e[Symbol.toPrimitive];
  if (i !== void 0) {
    var r = i.call(e, t);
    if (typeof r != "object") return r;
    throw new TypeError("@@toPrimitive must return a primitive value.");
  }
  return (t === "string" ? String : Number)(e);
}
function w() {
  return w = Object.assign ? Object.assign.bind() : function(e) {
    for (var t = 1; t < arguments.length; t++) {
      var i = arguments[t];
      for (var r in i) ({}).hasOwnProperty.call(i, r) && (e[r] = i[r]);
    }
    return e;
  }, w.apply(null, arguments);
}
function T(e, t) {
  if (e == null) return {};
  var i, r, n = Oe(e, t);
  if (Object.getOwnPropertySymbols) {
    var l = Object.getOwnPropertySymbols(e);
    for (r = 0; r < l.length; r++) i = l[r], t.indexOf(i) === -1 && {}.propertyIsEnumerable.call(e, i) && (n[i] = e[i]);
  }
  return n;
}
function Oe(e, t) {
  if (e == null) return {};
  var i = {};
  for (var r in e) if ({}.hasOwnProperty.call(e, r)) {
    if (t.indexOf(r) !== -1) continue;
    i[r] = e[r];
  }
  return i;
}
var Ee = (e) => {
  var t = e.fill;
  if (!t || t === "none")
    return null;
  var i = e.fillOpacity, r = e.x, n = e.y, l = e.width, u = e.height, o = e.ry;
  return /* @__PURE__ */ c.createElement("rect", {
    x: r,
    y: n,
    ry: o,
    width: l,
    height: u,
    stroke: "none",
    fill: t,
    fillOpacity: i,
    className: "recharts-cartesian-grid-bg"
  });
};
function R(e) {
  var t = e.option, i = e.lineItemProps, r;
  if (/* @__PURE__ */ c.isValidElement(t))
    r = /* @__PURE__ */ c.cloneElement(t, i);
  else if (typeof t == "function")
    r = t(i);
  else {
    var n, l = i.x1, u = i.y1, o = i.x2, a = i.y2, v = i.key, d = T(i, Pe), x = (n = pe(d)) !== null && n !== void 0 ? n : {};
    x.offset;
    var s = T(x, Ae), h = Array.isArray(s.strokeDasharray) ? s.strokeDasharray.join(",") : s.strokeDasharray;
    r = /* @__PURE__ */ c.createElement("line", w({}, s, {
      strokeDasharray: h,
      x1: l,
      y1: u,
      x2: o,
      y2: a,
      fill: "none",
      key: v
    }));
  }
  return r;
}
function be(e) {
  var t = e.x, i = e.width, r = e.horizontal, n = r === void 0 ? !0 : r, l = e.horizontalPoints;
  if (!n || !l || !l.length)
    return null;
  e.xAxisId, e.yAxisId;
  var u = T(e, we), o = l.map((a, v) => {
    var d = f(f({}, u), {}, {
      x1: t,
      y1: a,
      x2: t + i,
      y2: a,
      key: "line-".concat(v),
      index: v
    });
    return /* @__PURE__ */ c.createElement(R, {
      key: "line-".concat(v),
      option: n,
      lineItemProps: d
    });
  });
  return /* @__PURE__ */ c.createElement("g", {
    className: "recharts-cartesian-grid-horizontal"
  }, o);
}
function Ce(e) {
  var t = e.y, i = e.height, r = e.vertical, n = r === void 0 ? !0 : r, l = e.verticalPoints;
  if (!n || !l || !l.length)
    return null;
  e.xAxisId, e.yAxisId;
  var u = T(e, ke), o = l.map((a, v) => {
    var d = f(f({}, u), {}, {
      x1: a,
      y1: t,
      x2: a,
      y2: t + i,
      key: "line-".concat(v),
      index: v
    });
    return /* @__PURE__ */ c.createElement(R, {
      option: n,
      lineItemProps: d,
      key: "line-".concat(v)
    });
  });
  return /* @__PURE__ */ c.createElement("g", {
    className: "recharts-cartesian-grid-vertical"
  }, o);
}
function Ge(e) {
  var t = e.horizontalFill, i = e.fillOpacity, r = e.x, n = e.y, l = e.width, u = e.height, o = e.horizontalPoints, a = e.horizontal, v = a === void 0 ? !0 : a;
  if (!v || !t || !t.length || o == null)
    return null;
  var d = o.map((s) => Math.round(s + n - n)).sort((s, h) => s - h);
  n !== d[0] && d.unshift(0);
  var x = d.map((s, h) => {
    var g = d[h + 1], k = g == null, m = k ? n + u - s : g - s;
    if (m <= 0)
      return null;
    var p = h % t.length;
    return /* @__PURE__ */ c.createElement("rect", {
      key: "react-".concat(h),
      y: s,
      x: r,
      height: m,
      width: l,
      stroke: "none",
      fill: t[p],
      fillOpacity: i,
      className: "recharts-cartesian-grid-bg"
    });
  });
  return /* @__PURE__ */ c.createElement("g", {
    className: "recharts-cartesian-gridstripes-horizontal"
  }, x);
}
function Te(e) {
  var t = e.vertical, i = t === void 0 ? !0 : t, r = e.verticalFill, n = e.fillOpacity, l = e.x, u = e.y, o = e.width, a = e.height, v = e.verticalPoints;
  if (!i || !r || !r.length)
    return null;
  var d = v.map((s) => Math.round(s + l - l)).sort((s, h) => s - h);
  l !== d[0] && d.unshift(0);
  var x = d.map((s, h) => {
    var g = d[h + 1], k = g == null, m = k ? l + o - s : g - s;
    if (m <= 0)
      return null;
    var p = h % r.length;
    return /* @__PURE__ */ c.createElement("rect", {
      key: "react-".concat(h),
      x: s,
      y: u,
      width: m,
      height: a,
      stroke: "none",
      fill: r[p],
      fillOpacity: n,
      className: "recharts-cartesian-grid-bg"
    });
  });
  return /* @__PURE__ */ c.createElement("g", {
    className: "recharts-cartesian-gridstripes-vertical"
  }, x);
}
function ee(e) {
  if (e == null || typeof e != "object" || /* @__PURE__ */ c.isValidElement(e))
    return {};
  var t = "fontSize" in e && e.fontSize != null ? "".concat(e.fontSize).replace(/^(\d+(\.\d+)?)$/, "$1px") : void 0, i = "letterSpacing" in e && e.letterSpacing != null ? String(e.letterSpacing) : void 0;
  return {
    fontSize: t,
    letterSpacing: i
  };
}
var je = (e, t) => {
  var i = e.xAxis, r = e.width, n = e.height, l = e.offset, u = ee(i == null ? void 0 : i.tick), o = u.fontSize, a = u.letterSpacing;
  return _(J(f(f(f({}, U), i), {}, {
    ticks: Q(i),
    viewBox: {
      x: 0,
      y: 0,
      width: r,
      height: n
    }
  }), o, a), l.left, l.left + l.width, t);
}, Fe = (e, t) => {
  var i = e.yAxis, r = e.width, n = e.height, l = e.offset, u = ee(i == null ? void 0 : i.tick), o = u.fontSize, a = u.letterSpacing;
  return _(J(f(f(f({}, U), i), {}, {
    ticks: Q(i),
    viewBox: {
      x: 0,
      y: 0,
      width: r,
      height: n
    }
  }), o, a), l.top, l.top + l.height, t);
};
function De(e, t, i) {
  return e === t ? !0 : i == null ? !1 : me(e, t);
}
function Y(e, t) {
  return e === t ? !0 : e == null || t == null ? !1 : e.angle === t.angle && e.axisType === t.axisType && e.interval === t.interval && e.isCategorical === t.isCategorical && e.minTickGap === t.minTickGap && e.orientation === t.orientation && e.realScaleType === t.realScaleType && e.tick === t.tick && e.tickCount === t.tickCount && e.tickFormatter === t.tickFormatter && e.type === t.type && e.unit === t.unit && O(e.categoricalDomain, t.categoricalDomain) && O(e.duplicateDomain, t.duplicateDomain) && O(e.niceTicks, t.niceTicks) && O(e.range, t.range) && O(e.ticks, t.ticks) && De(e.scale, t.scale, e.realScaleType);
}
var Ne = {
  horizontal: !0,
  vertical: !0,
  // The ordinates of horizontal grid lines
  horizontalPoints: [],
  // The abscissas of vertical grid lines
  verticalPoints: [],
  // The fill of colors of grid lines
  verticalFill: [],
  horizontalFill: [],
  xAxisId: 0,
  yAxisId: 0,
  syncWithTicks: !1,
  zIndex: ce.grid
}, Le = {
  fill: "none",
  stroke: "#ccc"
};
function Ve(e) {
  var t, i = ae(), r = ne(), n = le(), l = B(e.horizontalFill, "recharts-cartesian-grid-horizontal-fill"), u = B(e.verticalFill, "recharts-cartesian-grid-vertical-fill"), o = f(f({}, e), {}, {
    fill: oe(e.fill).color,
    horizontalFill: e.horizontalFill == null ? void 0 : l.paints,
    verticalFill: e.verticalFill == null ? void 0 : u.paints
  }), a = f(f({}, se(o, Ne)), {}, {
    x: z(o.x) ? o.x : n.left,
    y: z(o.y) ? o.y : n.top,
    width: z(o.width) ? o.width : n.width,
    height: z(o.height) ? o.height : n.height
  }), v = a.xAxisId, d = a.yAxisId, x = a.x, s = a.y, h = a.width, g = a.height, k = a.syncWithTicks, m = a.horizontalValues, p = a.verticalValues, E = ue(), L = N(de), V = he(), te = c.useCallback((y) => W(y, "xAxis", v, E), [E, v]), ie = c.useCallback((y) => W(y, "yAxis", d, E), [E, d]), S = N(te, Y), I = N(ie, Y), b = fe((y) => ve(y.grid), a, Le), re = ye((y) => y.grid), j = xe((t = e.fill) !== null && t !== void 0 ? t : re, b.fill, "recharts-cartesian-grid-fill");
  if (!K(h) || !K(g) || !z(x) || !z(s))
    return null;
  var H = a.verticalCoordinatesGenerator || je, $ = a.horizontalCoordinatesGenerator || Fe, P = a.horizontalPoints, A = a.verticalPoints;
  if ((!P || !P.length) && typeof $ == "function") {
    var q = m && m.length, C = $({
      yAxis: I ? f(f({}, I), {}, {
        ticks: q ? m : I.ticks
      }) : void 0,
      width: i ?? h,
      height: r ?? g,
      offset: n
    }, q ? !0 : k);
    M(Array.isArray(C), "horizontalCoordinatesGenerator should return Array but instead it returned [".concat(typeof C, "]")), Array.isArray(C) && (P = C);
  }
  if ((!A || !A.length) && typeof H == "function") {
    var Z = p && p.length, G = H({
      xAxis: S ? f(f({}, S), {}, {
        ticks: Z ? p : S.ticks
      }) : void 0,
      width: i ?? h,
      height: r ?? g,
      offset: n
    }, Z ? !0 : k);
    M(Array.isArray(G), "verticalCoordinatesGenerator should return Array but instead it returned [".concat(typeof G, "]")), Array.isArray(G) && (A = G);
  }
  if (L) {
    var F, D;
    P = (F = P) === null || F === void 0 ? void 0 : F.filter((y) => y >= s - 0.5 && y <= s + g + 0.5), A = (D = A) === null || D === void 0 ? void 0 : D.filter((y) => y >= x - 0.5 && y <= x + h + 0.5);
  }
  return /* @__PURE__ */ c.createElement(ge, {
    zIndex: a.zIndex
  }, /* @__PURE__ */ c.createElement("g", {
    className: "recharts-cartesian-grid",
    clipPath: L && V != null ? "url(#".concat(V, ")") : void 0
  }, (j.definition != null || l.definitions != null || u.definitions != null) && /* @__PURE__ */ c.createElement("defs", null, j.definition, l.definitions, u.definitions), /* @__PURE__ */ c.createElement(Ee, {
    fill: j.paint,
    fillOpacity: b.fillOpacity,
    x: a.x,
    y: a.y,
    width: a.width,
    height: a.height,
    ry: a.ry
  }), /* @__PURE__ */ c.createElement(Ge, w({}, a, {
    horizontalPoints: P
  })), /* @__PURE__ */ c.createElement(Te, w({}, a, {
    verticalPoints: A
  })), /* @__PURE__ */ c.createElement(be, w({}, a, b, {
    offset: n,
    horizontalPoints: P,
    xAxis: S,
    yAxis: I
  })), /* @__PURE__ */ c.createElement(Ce, w({}, a, b, {
    offset: n,
    verticalPoints: A,
    xAxis: S,
    yAxis: I
  }))));
}
Ve.displayName = "CartesianGrid";
export {
  Ve as C
};
