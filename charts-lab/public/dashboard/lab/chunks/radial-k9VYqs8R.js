import { S as Ce, h as l, a0 as De, c as I, s as we, bl as Te, aD as F, aq as ze, aB as Le, aC as $, bm as Me, bn as Fe, bo as Ke, aE as $e, aG as Ne, bp as We, bq as ce, br as Ge, bs as _e, bt as Ue, bu as Ve, aV as Ze, d as qe, aI as He, aJ as Je, aK as Ye, aL as Qe, aM as Xe, aN as ea, u as ue, e as me, D as J, m as aa, R as ta, i as ra, bv as ve, I as ia, k as U, n as fe, C as pe, p as Y, bw as na, bx as be, v as la, B as sa, av as oa, x as Q, by as da, Z as X, L as V, F as ca, aT as he, bz as ua, bA as ge, bB as ma, bC as va, g as fa, bD as re, bE as pa, a as ba, a3 as ha, bF as ga, bG as ya, $ as ye, G as Aa, H as xa, M as Pa, f as Sa, y as ie, O as Oa, U as ka, V as Ia, W as Ea, bH as Ba, r as ja, z as Ra, _ as Ca, a1 as Da, N as wa, J as Ta, ac as Z, af as za, b0 as La, ag as K, ai as Ma, aj as Fa, ak as Ka } from "./dash-entry-BlRgNdp5.js";
import { s as Ae, a as ne, P as $a, d as Na } from "./PolarChart-BS_ryGsU.js";
import { a as Wa, c as Ga, b as xe, P as _a } from "./PolarAngleAxis-CHS8ZKuG.js";
var Ua = ["option"];
function Va(e, a) {
  if (e == null) return {};
  var t, r, i = Za(e, a);
  if (Object.getOwnPropertySymbols) {
    var n = Object.getOwnPropertySymbols(e);
    for (r = 0; r < n.length; r++) t = n[r], a.indexOf(t) === -1 && {}.propertyIsEnumerable.call(e, t) && (i[t] = e[t]);
  }
  return i;
}
function Za(e, a) {
  if (e == null) return {};
  var t = {};
  for (var r in e) if ({}.hasOwnProperty.call(e, r)) {
    if (a.indexOf(r) !== -1) continue;
    t[r] = e[r];
  }
  return t;
}
var Pe = Ce;
function Se(e) {
  return typeof e == "string" ? parseInt(e, 10) : e;
}
function q(e) {
  var a = e.option, t = Va(e, Ua);
  return /* @__PURE__ */ l.createElement(De, {
    option: a,
    DefaultShape: Pe,
    shapeProps: t
  });
}
function le(e, a) {
  var t = Object.keys(e);
  if (Object.getOwnPropertySymbols) {
    var r = Object.getOwnPropertySymbols(e);
    a && (r = r.filter(function(i) {
      return Object.getOwnPropertyDescriptor(e, i).enumerable;
    })), t.push.apply(t, r);
  }
  return t;
}
function N(e) {
  for (var a = 1; a < arguments.length; a++) {
    var t = arguments[a] != null ? arguments[a] : {};
    a % 2 ? le(Object(t), !0).forEach(function(r) {
      qa(e, r, t[r]);
    }) : Object.getOwnPropertyDescriptors ? Object.defineProperties(e, Object.getOwnPropertyDescriptors(t)) : le(Object(t)).forEach(function(r) {
      Object.defineProperty(e, r, Object.getOwnPropertyDescriptor(t, r));
    });
  }
  return e;
}
function qa(e, a, t) {
  return (a = Ha(a)) in e ? Object.defineProperty(e, a, { value: t, enumerable: !0, configurable: !0, writable: !0 }) : e[a] = t, e;
}
function Ha(e) {
  var a = Ja(e, "string");
  return typeof a == "symbol" ? a : a + "";
}
function Ja(e, a) {
  if (typeof e != "object" || !e) return e;
  var t = e[Symbol.toPrimitive];
  if (t !== void 0) {
    var r = t.call(e, a);
    if (typeof r != "object") return r;
    throw new TypeError("@@toPrimitive must return a primitive value.");
  }
  return (a === "string" ? String : Number)(e);
}
var Ya = (e, a) => Ne(e, a), Qa = (e, a) => xe(e, "radiusAxis", a), W = I([Ya, Qa], (e, a) => {
  if (!(e == null || a == null))
    return N(N({}, e), {}, {
      scale: a
    });
}), ee = (e, a) => Ga(e, "radiusAxis", a, !1), Xa = (e, a, t) => $e(e, t), et = (e, a, t) => xe(e, "angleAxis", t), G = I([Xa, et], (e, a) => {
  if (!(e == null || a == null))
    return N(N({}, e), {}, {
      scale: a
    });
}), ae = (e, a, t) => Wa(e, "angleAxis", t, !1), at = (e, a, t, r) => r, te = I([Ae, at], (e, a) => {
  if (e.some((t) => t.type === "radialBar" && a.dataKey === t.dataKey && a.stackId === t.stackId))
    return a;
}), Oe = I([F, W, ee, G, ae], (e, a, t, r, i) => Le(e, "radiusAxis") ? $(a, t, !1) : $(r, i, !1)), tt = I([G, W, F], (e, a, t) => {
  var r = t === "radial" ? e : a;
  if (!(r == null || r.scale == null))
    return Me({
      numericAxis: r
    });
}), rt = (e, a, t, r, i) => i, it = (e, a, t, r, i) => t, nt = (e, a, t, r, i) => a, ke = (e, a, t, r, i) => r.maxBarSize, lt = (e) => e.type === "radialBar", st = I([F, Ae, it, nt], (e, a, t, r) => a.filter((i) => e === "centric" ? i.angleAxisId === t : i.radiusAxisId === r).filter((i) => i.hide === !1).filter(lt)), ot = () => {
}, dt = I([st, Ve, ot], Ue), ct = I([F, ce, G, ae, W, ee, ke], (e, a, t, r, i, n, v) => {
  var o, d, s = Ze(v) ? a : v;
  if (e === "centric") {
    var c, f;
    return (c = (f = $(t, r, !0)) !== null && f !== void 0 ? f : s) !== null && c !== void 0 ? c : 0;
  }
  return (o = (d = $(i, n, !0)) !== null && d !== void 0 ? d : s) !== null && o !== void 0 ? o : 0;
}), ut = I([dt, ce, Ge, _e, ct, Oe, ke], We), mt = I([ut, te], Fe), vt = (e, a, t) => {
  var r = F(e);
  return r === "centric" ? ne(e, "radiusAxis", a) : ne(e, "angleAxis", t);
}, ft = I([vt, te], Ke), pt = I([G, ae, W, ee, Te, te, Oe, F, tt, ze, rt, mt, ft], (e, a, t, r, i, n, v, o, d, s, c, f, u) => {
  var g = i.chartData, b = i.dataStartIndex, k = i.dataEndIndex;
  if (n == null || t == null || e == null || g == null || v == null || f == null || o !== "centric" && o !== "radial" || r == null || s == null)
    return [];
  var P = n.dataKey, R = n.minAngle, C = n.minPointSize, w = s.cx, y = s.cy, h = s.startAngle, E = s.endAngle, T = g.slice(b, k + 1), S = o === "centric" ? t : e, m = u ? S.scale.domain() : null;
  return zt({
    angleAxis: e,
    angleAxisTicks: a,
    bandSize: v,
    baseValue: d,
    cells: c,
    cx: w,
    cy: y,
    dataKey: P,
    dataStartIndex: b,
    displayedData: T,
    endAngle: E,
    layout: o,
    minAngle: R,
    minPointSize: C,
    pos: f,
    radiusAxis: t,
    radiusAxisTicks: r,
    stackedData: u,
    stackedDomain: m,
    startAngle: h
  });
}), bt = I([we, (e, a) => a], (e, a) => {
  var t = e.chartData, r = e.dataStartIndex, i = e.dataEndIndex;
  if (t == null)
    return [];
  var n = t.slice(r, i + 1);
  return n.length === 0 ? [] : n.map((v) => ({
    type: a,
    // @ts-expect-error we need a better typing for our data inputs
    value: v.name,
    // @ts-expect-error Legend payload.payload says it wants objects but our data can be unknown
    payload: v
  }));
}), ht = ["shape", "activeShape", "cornerRadius", "id", "unthemedColors", "themedActiveStyles", "fillObject"], gt = ["onMouseEnter", "onClick", "onMouseLeave"], yt = ["value", "background"];
function M() {
  return M = Object.assign ? Object.assign.bind() : function(e) {
    for (var a = 1; a < arguments.length; a++) {
      var t = arguments[a];
      for (var r in t) ({}).hasOwnProperty.call(t, r) && (e[r] = t[r]);
    }
    return e;
  }, M.apply(null, arguments);
}
function se(e, a) {
  var t = Object.keys(e);
  if (Object.getOwnPropertySymbols) {
    var r = Object.getOwnPropertySymbols(e);
    a && (r = r.filter(function(i) {
      return Object.getOwnPropertyDescriptor(e, i).enumerable;
    })), t.push.apply(t, r);
  }
  return t;
}
function p(e) {
  for (var a = 1; a < arguments.length; a++) {
    var t = arguments[a] != null ? arguments[a] : {};
    a % 2 ? se(Object(t), !0).forEach(function(r) {
      At(e, r, t[r]);
    }) : Object.getOwnPropertyDescriptors ? Object.defineProperties(e, Object.getOwnPropertyDescriptors(t)) : se(Object(t)).forEach(function(r) {
      Object.defineProperty(e, r, Object.getOwnPropertyDescriptor(t, r));
    });
  }
  return e;
}
function At(e, a, t) {
  return (a = xt(a)) in e ? Object.defineProperty(e, a, { value: t, enumerable: !0, configurable: !0, writable: !0 }) : e[a] = t, e;
}
function xt(e) {
  var a = Pt(e, "string");
  return typeof a == "symbol" ? a : a + "";
}
function Pt(e, a) {
  if (typeof e != "object" || !e) return e;
  var t = e[Symbol.toPrimitive];
  if (t !== void 0) {
    var r = t.call(e, a);
    if (typeof r != "object") return r;
    throw new TypeError("@@toPrimitive must return a primitive value.");
  }
  return (a === "string" ? String : Number)(e);
}
function H(e, a) {
  if (e == null) return {};
  var t, r, i = St(e, a);
  if (Object.getOwnPropertySymbols) {
    var n = Object.getOwnPropertySymbols(e);
    for (r = 0; r < n.length; r++) t = n[r], a.indexOf(t) === -1 && {}.propertyIsEnumerable.call(e, t) && (i[t] = e[t]);
  }
  return i;
}
function St(e, a) {
  if (e == null) return {};
  var t = {};
  for (var r in e) if ({}.hasOwnProperty.call(e, r)) {
    if (a.indexOf(r) !== -1) continue;
    t[r] = e[r];
  }
  return t;
}
var Ie = [];
function Ot(e) {
  var a = e.showLabels, t = e.sectors, r = e.fill, i = e.stroke, n = e.unthemedColors, v = e.children, o = l.useMemo(() => ({
    hasFilledShapes: !0,
    getShapeColors: (s) => ge(t[s], r, i, n)
  }), [t, r, i, n]), d = t.map((s) => ({
    value: s.value,
    payload: s.payload,
    parentViewBox: void 0,
    clockWise: !1,
    viewBox: {
      cx: s.cx,
      cy: s.cy,
      innerRadius: s.innerRadius,
      outerRadius: s.outerRadius,
      startAngle: s.startAngle,
      endAngle: s.endAngle,
      clockWise: !1
    },
    fill: s.fill
  }));
  return /* @__PURE__ */ l.createElement(wa, {
    value: a ? d : void 0
  }, /* @__PURE__ */ l.createElement(Ta, {
    value: o
  }, v));
}
function kt(e) {
  var a = e.sectors, t = e.allOtherRadialBarProps, r = e.showLabels, i = e.animationElapsedTime, n = e.isAnimating, v = e.isEntrance, o = t.shape, d = t.activeShape, s = t.cornerRadius, c = t.id, f = t.unthemedColors, u = t.themedActiveStyles, g = t.fillObject, b = H(t, ht), k = Sa(b), P = g == null ? k : p(p({}, k), {}, {
    fill: ie(he(c))
  }), R = Y(Oa), C = t.onMouseEnter, w = t.onClick, y = t.onMouseLeave, h = H(t, gt), E = ka(C, t.dataKey, c), T = Ia(y), S = Ea(w, t.dataKey, c);
  return a == null ? null : /* @__PURE__ */ l.createElement(Ot, {
    showLabels: r,
    sectors: a,
    fill: b.fill,
    stroke: b.stroke,
    unthemedColors: f
  }, a.map((m, A) => {
    var O = !!(d && R === String(A)), x = E(m, A), z = T(m, A), D = S(m, A), j = p(p(p(p(p(p(p({}, P), {}, {
      cornerRadius: Se(s)
    }, Ba(m, f)), m), ja(m.payload).fillObject == null ? void 0 : {
      fill: ie(Ra(c, A))
    }), O ? Ca(d, u, m) : void 0), ye(h, m, A)), {}, {
      onMouseEnter: x,
      onMouseLeave: z,
      onClick: D,
      className: Q("recharts-radial-bar-sector", m.className),
      forceCornerRadius: b.forceCornerRadius,
      cornerIsExternal: b.cornerIsExternal,
      animationElapsedTime: i,
      isAnimating: n,
      isEntrance: v,
      isActive: O,
      option: O && d != null ? d : o,
      index: A
    });
    return O ? /* @__PURE__ */ l.createElement(X, {
      zIndex: J.activeBar,
      key: "sector-".concat(m.cx, "-").concat(m.cy, "-").concat(m.innerRadius, "-").concat(m.outerRadius, "-").concat(m.startAngle, "-").concat(m.endAngle, "-").concat(A)
    }, /* @__PURE__ */ l.createElement(q, j)) : /* @__PURE__ */ l.createElement(q, M({
      key: "sector-".concat(m.cx, "-").concat(m.cy, "-").concat(m.innerRadius, "-").concat(m.outerRadius, "-").concat(m.startAngle, "-").concat(m.endAngle, "-").concat(A)
    }, j));
  }), /* @__PURE__ */ l.createElement(Da, {
    label: t.label
  }), t.children);
}
var It = (e, a) => e == null ? [] : a === 1 ? e.flatMap((t) => t.status === "removed" ? [] : [t.next]) : e.flatMap((t) => t.status === "removed" ? [] : t.status === "matched" ? [p(p({}, t.next), {}, {
  startAngle: U(t.prev.startAngle, t.next.startAngle, a),
  endAngle: U(t.prev.endAngle, t.next.endAngle, a)
})] : [p(p({}, t.next), {}, {
  endAngle: U(t.next.startAngle, t.next.endAngle, a)
})]);
function Et(e) {
  var a = e.props, t = e.previousSectorsRef, r = a.sectors, i = a.isAnimationActive, n = a.animationBegin, v = a.animationDuration, o = a.animationEasing, d = a.onAnimationStart, s = a.onAnimationEnd, c = Aa(d, s), f = c.isAnimating, u = c.handleAnimationStart, g = c.handleAnimationEnd, b = xa();
  return b == null ? null : /* @__PURE__ */ l.createElement(Pa, {
    animationInput: a,
    animationIdPrefix: "recharts-radialbar-",
    items: r,
    previousItemsRef: t,
    isAnimationActive: i,
    animationBegin: n,
    animationDuration: v,
    animationEasing: o,
    onAnimationStart: u,
    onAnimationEnd: g,
    animationInterpolateFn: a.animationInterpolateFn,
    animationMatchBy: a.animationMatchBy,
    layout: b
  }, (k, P, R) => /* @__PURE__ */ l.createElement(kt, {
    sectors: k,
    allOtherRadialBarProps: a,
    showLabels: !f,
    animationElapsedTime: P,
    isAnimating: f || P < 1,
    isEntrance: R
  }));
}
function Bt(e) {
  var a = l.useRef(null);
  return /* @__PURE__ */ l.createElement(Et, {
    props: e,
    previousSectorsRef: a
  });
}
function jt(e) {
  var a = e.legendType, t = e.fill, r = e.stroke, i = e.unthemedColors, n = e.fillObject, v = e.children, o = l.useMemo(() => fe(v, pe), [v]), d = Y((c) => bt(c, a)), s = d == null ? void 0 : d.map((c, f) => {
    var u, g = p(p({}, c.payload), (u = o[f]) === null || u === void 0 ? void 0 : u.props);
    return p(p({}, c), {}, {
      color: be(g, t, r, i),
      fill: na(g, n)
    });
  });
  return /* @__PURE__ */ l.createElement(la, {
    legendPayload: s ?? []
  });
}
var Rt = /* @__PURE__ */ l.memo((e) => {
  var a = e.dataKey, t = e.sectors, r = e.stroke, i = e.strokeWidth, n = e.name, v = e.hide, o = e.fill, d = e.tooltipType, s = e.formatter, c = e.id, f = e.unthemedColors, u = {
    dataDefinedOnItem: t,
    getPosition: oa,
    // The tooltip data are the sectors, so the entry here already includes the props of its Cell.
    getEntryColor: (g) => be(g, o, r, f),
    settings: {
      graphicalItemId: c,
      stroke: r,
      strokeWidth: i,
      fill: o,
      nameKey: void 0,
      // RadialBar does not have nameKey, why?
      dataKey: a,
      name: ba(n, a),
      hide: v,
      type: d,
      color: o,
      unit: "",
      // Why does RadialBar not support unit?
      formatter: s
    }
  };
  return /* @__PURE__ */ l.createElement(sa, {
    tooltipEntrySettings: u
  });
}), Ct = {
  fill: "#eee"
};
function Dt(e) {
  var a = e.sectors, t = e.allOtherRadialBarProps, r = t.cornerRadius, i = t.background, n = ha(i), v = ue((o) => o.barBackground, n ?? {}, Ct);
  return a == null ? null : /* @__PURE__ */ l.createElement(X, {
    zIndex: ga(i, J.barBackground)
  }, a.map((o, d) => {
    o.value;
    var s = o.background, c = H(o, yt);
    if (!s)
      return null;
    var f = p(p(p(p(p(p({
      cornerRadius: Se(r)
    }, ya(c)), v), s), n), ye(t, o, d)), {}, {
      index: d,
      className: Q("recharts-radial-bar-background-sector", (n == null ? void 0 : n.className) == null ? void 0 : String(n.className)),
      // A custom element or function draws the background; `true` and objects draw the default sector
      option: /* @__PURE__ */ l.isValidElement(i) || typeof i == "function" ? i : s,
      isActive: !1
    });
    return /* @__PURE__ */ l.createElement(q, M({
      key: "background-".concat(c.cx, "-").concat(c.cy, "-").concat(c.innerRadius, "-").concat(c.outerRadius, "-").concat(c.startAngle, "-").concat(c.endAngle, "-").concat(d)
    }, f));
  }));
}
class wt extends l.PureComponent {
  renderBackground(a) {
    return /* @__PURE__ */ l.createElement(Dt, {
      sectors: a,
      allOtherRadialBarProps: this.props
    });
  }
  render() {
    var a = this.props, t = a.hide, r = a.sectors, i = a.className, n = a.background, v = a.fillObject, o = a.id, d = a.fill, s = a.stroke, c = a.unthemedColors;
    if (t)
      return null;
    var f = Q("recharts-area", i), u = da(r.map((g) => g.payload));
    return /* @__PURE__ */ l.createElement(X, {
      zIndex: this.props.zIndex
    }, /* @__PURE__ */ l.createElement(V, {
      className: f
    }, (v != null || u) && /* @__PURE__ */ l.createElement("defs", null, v != null && /* @__PURE__ */ l.createElement(ca, {
      id: he(o),
      fillObject: v,
      color: d
    }), u && /* @__PURE__ */ l.createElement(ua, {
      id: o,
      entries: r.map((g, b) => ({
        index: b,
        payload: g.payload,
        color: ge(g.payload, d, s, c).fill
      }))
    })), n && /* @__PURE__ */ l.createElement(V, {
      className: "recharts-radial-bar-background"
    }, this.renderBackground(r)), /* @__PURE__ */ l.createElement(V, {
      className: "recharts-radial-bar-sectors"
    }, /* @__PURE__ */ l.createElement(Bt, this.props))));
  }
}
function Tt(e) {
  var a, t = l.useMemo(() => fe(e.children, pe), [e.children]), r = l.useMemo(() => ({
    data: void 0,
    hide: !1,
    id: e.id,
    dataKey: e.dataKey,
    minAngle: e.minAngle,
    minPointSize: e.minPointSize,
    stackId: ve(e.stackId),
    maxBarSize: e.maxBarSize,
    barSize: e.barSize,
    type: "radialBar",
    angleAxisId: e.angleAxisId,
    radiusAxisId: e.radiusAxisId
  }), [e.id, e.dataKey, e.minAngle, e.minPointSize, e.stackId, e.maxBarSize, e.barSize, e.angleAxisId, e.radiusAxisId]), i = (a = Y((n) => pt(n, e.radiusAxisId, e.angleAxisId, r, t))) !== null && a !== void 0 ? a : Ie;
  return /* @__PURE__ */ l.createElement(l.Fragment, null, /* @__PURE__ */ l.createElement(Rt, {
    dataKey: e.dataKey,
    sectors: i,
    stroke: e.stroke,
    strokeWidth: e.strokeWidth,
    name: e.name,
    hide: e.hide,
    fill: e.fill,
    tooltipType: e.tooltipType,
    formatter: e.formatter,
    id: e.id,
    unthemedColors: e.unthemedColors
  }), /* @__PURE__ */ l.createElement(wt, M({}, e, {
    sectors: i
  })));
}
var L = {
  angleAxisId: 0,
  animationBegin: 0,
  animationDuration: 1500,
  animationEasing: "ease",
  animationMatchBy: aa,
  animationInterpolateFn: It,
  background: !1,
  cornerIsExternal: !1,
  cornerRadius: 0,
  forceCornerRadius: !1,
  hide: !1,
  isAnimationActive: "auto",
  label: !1,
  legendType: "rect",
  minAngle: 0,
  minPointSize: 0,
  radiusAxisId: 0,
  shape: Pe,
  zIndex: J.bar
};
function zt(e) {
  var a = e.displayedData, t = e.stackedData, r = e.dataStartIndex, i = e.stackedDomain, n = e.dataKey, v = e.baseValue, o = e.layout, d = e.radiusAxis, s = e.radiusAxisTicks, c = e.bandSize, f = e.pos, u = e.angleAxis, g = e.minAngle, b = e.minPointSize, k = e.cx, P = e.cy, R = e.angleAxisTicks, C = e.cells, w = e.startAngle, y = e.endAngle;
  return R == null || s == null ? Ie : (a ?? []).map((h, E) => {
    var T = h != null && typeof h == "object" ? ma(h, ["id"]) : h, S, m, A, O, x, z;
    if (t ? S = va(t[r + E], i) : (S = fa(h, n), Array.isArray(S) || (S = [v, S])), o === "radial") {
      var D;
      O = (D = u.scale.map(S[0])) !== null && D !== void 0 ? D : w;
      var j = u.scale.map(S[1]);
      if (x = j ?? O, m = re({
        axis: d,
        ticks: s,
        bandSize: c,
        offset: f.offset,
        entry: h,
        index: E
      }), m != null && x != null && O != null) {
        A = m + f.size;
        var B = x - O;
        if (j != null && Math.abs(b) > 0 && Math.abs(B) < Math.abs(b)) {
          var Be = Z(B || b) * (Math.abs(b) - Math.abs(B));
          x += Be, B = x - O;
        }
        if (Math.abs(g) > 0 && B !== 0 && Math.abs(B) < Math.abs(g)) {
          var je = Z(B) * (Math.abs(g) - Math.abs(B));
          x += je;
        }
        z = {
          background: {
            cx: k,
            cy: P,
            innerRadius: m,
            outerRadius: A,
            startAngle: w,
            endAngle: y
          }
        };
      }
    } else if (m = d.scale.map(S[0]), A = d.scale.map(S[1]), O = re({
      axis: u,
      ticks: R,
      bandSize: c,
      offset: f.offset,
      entry: h,
      index: E
    }), m != null && A != null && O != null) {
      x = O + f.size;
      var _ = A - m;
      if (Math.abs(b) > 0 && Math.abs(_) < Math.abs(b)) {
        var Re = Z(_ || b) * (Math.abs(b) - Math.abs(_));
        A += Re;
      }
    }
    return pa(p(p(p({}, T), z), {}, {
      payload: h,
      value: t ? S : S[1],
      cx: k,
      cy: P,
      innerRadius: m,
      outerRadius: A,
      startAngle: O,
      // @ts-expect-error endAngle is used before assigned (?)
      endAngle: x
    }, C && C[E] && C[E].props), h);
  });
}
function Ee(e) {
  var a, t, r, i, n, v, o, d, s = qe(e.fill), c = s.color, f = s.fillObject, u = p(p({}, e), {}, {
    fill: c
  }), g = He({
    dataKey: u.dataKey,
    angleAxisId: (a = u.angleAxisId) !== null && a !== void 0 ? a : L.angleAxisId,
    radiusAxisId: (t = u.radiusAxisId) !== null && t !== void 0 ? t : L.radiusAxisId
  }), b = Je(g, u), k = Ye(g, u), P = f ?? k, R = Qe(b), C = Xe(u), w = ea(b, u), y = ue(b, u, void 0), h = me(p(p({}, u), {}, {
    dataKey: g
  }), L), E = (r = u.fill) !== null && r !== void 0 ? r : y == null ? void 0 : y.fill, T = (i = u.stroke) !== null && i !== void 0 ? i : y == null ? void 0 : y.stroke, S = (n = u.strokeWidth) !== null && n !== void 0 ? n : y == null ? void 0 : y.strokeWidth, m = (v = u.strokeOpacity) !== null && v !== void 0 ? v : y == null ? void 0 : y.strokeOpacity, A = (o = u.strokeDasharray) !== null && o !== void 0 ? o : y == null ? void 0 : y.strokeDasharray, O = (d = u.fillOpacity) !== null && d !== void 0 ? d : y == null ? void 0 : y.fillOpacity, x = {};
  return E !== void 0 && (x.fill = E), T !== void 0 && (x.stroke = T), S !== void 0 && (x.strokeWidth = S), m !== void 0 && (x.strokeOpacity = m), A !== void 0 && (x.strokeDasharray = A), O !== void 0 && (x.fillOpacity = O), /* @__PURE__ */ l.createElement(ta, {
    id: h.id,
    type: "radialBar"
  }, (z) => {
    var D, j, B;
    return /* @__PURE__ */ l.createElement(l.Fragment, null, /* @__PURE__ */ l.createElement(ra, {
      type: "radialBar",
      id: z,
      data: void 0,
      dataKey: h.dataKey,
      hide: (D = h.hide) !== null && D !== void 0 ? D : L.hide,
      angleAxisId: (j = h.angleAxisId) !== null && j !== void 0 ? j : L.angleAxisId,
      radiusAxisId: (B = h.radiusAxisId) !== null && B !== void 0 ? B : L.radiusAxisId,
      stackId: ve(h.stackId),
      barSize: h.barSize,
      minAngle: h.minAngle,
      minPointSize: h.minPointSize,
      maxBarSize: h.maxBarSize
    }), /* @__PURE__ */ l.createElement(jt, {
      legendType: h.legendType,
      fill: x.fill,
      stroke: x.stroke,
      unthemedColors: C,
      fillObject: P
    }, h.children), /* @__PURE__ */ l.createElement(ia, {
      value: R
    }, /* @__PURE__ */ l.createElement(Tt, M({}, h, x, {
      id: z,
      fillObject: P,
      unthemedColors: C,
      themedActiveStyles: w
    }))));
  });
}
Ee.displayName = "RadialBar";
function oe(e, a) {
  var t = Object.keys(e);
  if (Object.getOwnPropertySymbols) {
    var r = Object.getOwnPropertySymbols(e);
    a && (r = r.filter(function(i) {
      return Object.getOwnPropertyDescriptor(e, i).enumerable;
    })), t.push.apply(t, r);
  }
  return t;
}
function de(e) {
  for (var a = 1; a < arguments.length; a++) {
    var t = arguments[a] != null ? arguments[a] : {};
    a % 2 ? oe(Object(t), !0).forEach(function(r) {
      Lt(e, r, t[r]);
    }) : Object.getOwnPropertyDescriptors ? Object.defineProperties(e, Object.getOwnPropertyDescriptors(t)) : oe(Object(t)).forEach(function(r) {
      Object.defineProperty(e, r, Object.getOwnPropertyDescriptor(t, r));
    });
  }
  return e;
}
function Lt(e, a, t) {
  return (a = Mt(a)) in e ? Object.defineProperty(e, a, { value: t, enumerable: !0, configurable: !0, writable: !0 }) : e[a] = t, e;
}
function Mt(e) {
  var a = Ft(e, "string");
  return typeof a == "symbol" ? a : a + "";
}
function Ft(e, a) {
  if (typeof e != "object" || !e) return e;
  var t = e[Symbol.toPrimitive];
  if (t !== void 0) {
    var r = t.call(e, a);
    if (typeof r != "object") return r;
    throw new TypeError("@@toPrimitive must return a primitive value.");
  }
  return (a === "string" ? String : Number)(e);
}
var Kt = ["axis", "item"], $t = de(de({}, Na), {}, {
  layout: "radial",
  startAngle: 0,
  endAngle: 360
}), Nt = /* @__PURE__ */ l.forwardRef((e, a) => {
  var t = me(e, $t);
  return /* @__PURE__ */ l.createElement($a, {
    chartName: "RadialBarChart",
    defaultTooltipEventType: "axis",
    validateTooltipEventTypes: Kt,
    tooltipPayloadSearcher: za,
    categoricalChartProps: t,
    ref: a
  });
});
function Ut({ data: e, title: a, height: t, motion: r, tooltip: i, legendPosition: n, chartTheme: v, cornerRadius: o = 5, startAngle: d = 90, innerRadius: s = 21, outerRadius: c = 92, valueLabels: f = !1, sweep: u = 300, thickness: g = 15, track: b = !0 }) {
  const k = La(v);
  return K.jsx(Ma, { legendPosition: n, legendItems: e.map((P) => ({ label: P.name, color: P.color })), title: a, height: t, chartTheme: v, children: K.jsxs(Nt, { data: e.map((P) => ({ ...P, fill: P.color })), innerRadius: `${s}%`, outerRadius: `${c}%`, startAngle: d, endAngle: d - u, barSize: g, "aria-label": a, children: [K.jsx(_a, { type: "number", domain: [0, 100], tick: !1, axisLine: !1 }), K.jsx(Ee, { dataKey: "value", cornerRadius: o, label: f ? { position: "insideEnd", fill: k.text } : !1, background: b ? { fill: k.bandFill } : !1, ...Fa(r) }), K.jsx(Ka, { options: i, motionEnabled: (r == null ? void 0 : r.enabled) !== !1, cursor: !1, shared: !1, categoryKey: "name", defaultUnit: "%" })] }) });
}
export {
  Ut as RadialChart
};
