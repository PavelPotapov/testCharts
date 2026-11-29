import { c as je, g as X, d as Oe, e as lt, s as Et, f as jt, h as St, i as it, D as ot, k as It, l as kt, n as st, r as v, R as wt, S as Mt, o as qe, p as Te, q as Re, t as ct, v as ut, w as dt, x as fe, y as vt, z as Ee, B as Tt, E as Rt, F as Ce, L as ie, G as Lt, H as He, Z as mt, I as Dt, J as Ye, K as Ct, M as Ft, N as $t, O as Kt, P as _t, Q as Nt, T as Wt, U as zt, V as Bt, W as Pe, _ as xe, $ as Gt, a0 as Ut, a1 as Vt, a2 as Zt, a3 as qt, a4 as Ht, a5 as Yt, a6 as Jt, a7 as Qt, a8 as Xt, a9 as ea, aa as ta, ab as aa, ac as na, ad as he, ae as Le, af as ra, ag as Je, ah as la, ai as ia, aj as oa, ak as sa, al as ca, am as ua, a as da, j as E, an as va, ao as ma, ap as ye } from "./dash-entry-FlI7fUkx.js";
import { S as pt, F as pa, a as Qe, I as fa } from "./shared-pmFfC0J9.js";
import { s as ha, P as ga, d as ya } from "./PolarChart-CdmS8T01.js";
function Xe(e, t) {
  var a = Object.keys(e);
  if (Object.getOwnPropertySymbols) {
    var n = Object.getOwnPropertySymbols(e);
    t && (n = n.filter(function(l) {
      return Object.getOwnPropertyDescriptor(e, l).enumerable;
    })), a.push.apply(a, n);
  }
  return a;
}
function et(e) {
  for (var t = 1; t < arguments.length; t++) {
    var a = arguments[t] != null ? arguments[t] : {};
    t % 2 ? Xe(Object(a), !0).forEach(function(n) {
      ba(e, n, a[n]);
    }) : Object.getOwnPropertyDescriptors ? Object.defineProperties(e, Object.getOwnPropertyDescriptors(a)) : Xe(Object(a)).forEach(function(n) {
      Object.defineProperty(e, n, Object.getOwnPropertyDescriptor(a, n));
    });
  }
  return e;
}
function ba(e, t, a) {
  return (t = Pa(t)) in e ? Object.defineProperty(e, t, { value: a, enumerable: !0, configurable: !0, writable: !0 }) : e[t] = a, e;
}
function Pa(e) {
  var t = xa(e, "string");
  return typeof t == "symbol" ? t : t + "";
}
function xa(e, t) {
  if (typeof e != "object" || !e) return e;
  var a = e[Symbol.toPrimitive];
  if (a !== void 0) {
    var n = a.call(e, t);
    if (typeof n != "object") return n;
    throw new TypeError("@@toPrimitive must return a primitive value.");
  }
  return (t === "string" ? String : Number)(e);
}
var Aa = (e, t) => t, Fe = je([ha, Aa], (e, t) => e.filter((a) => a.type === "pie").find((a) => a.id === t)), Oa = [], $e = (e, t, a) => (a == null ? void 0 : a.length) === 0 ? Oa : a, ft = je([jt, Fe, $e], (e, t, a) => {
  var n = e.chartData;
  if (t != null) {
    var l;
    if ((t == null ? void 0 : t.data) != null && t.data.length > 0 ? l = t.data : l = n, (!l || !l.length) && a != null && (l = a.map((r) => et(et({}, t.presentationProps), r.props))), l != null)
      return l;
  }
}), Ea = je([ft, Fe, $e], (e, t, a) => {
  if (!(e == null || t == null))
    return e.map((n, l) => {
      var r, s, o, u = X(n, t.nameKey, t.name), c = (r = (s = Oe(a == null || (o = a[l]) === null || o === void 0 ? void 0 : o.props).color) !== null && s !== void 0 ? s : Oe(n).color) !== null && r !== void 0 ? r : t.fill;
      return {
        value: lt(u, t.dataKey),
        dataKey: t.dataKey,
        color: c,
        // @ts-expect-error Legend payload.payload says it wants objects but our data can be unknown
        payload: n,
        type: t.legendType
      };
    });
}), ja = je([ft, Fe, $e, Et], (e, t, a, n) => {
  if (!(t == null || e == null))
    return Ya({
      offset: n,
      pieSettings: t,
      displayedData: e,
      cells: a
    });
}), Sa = ["key"], Ia = ["onMouseEnter", "onClick", "onMouseLeave"], ka = ["id", "graphicalItems", "explicitStyleProps", "pieFillObject"], wa = ["id"];
function le() {
  return le = Object.assign ? Object.assign.bind() : function(e) {
    for (var t = 1; t < arguments.length; t++) {
      var a = arguments[t];
      for (var n in a) ({}).hasOwnProperty.call(a, n) && (e[n] = a[n]);
    }
    return e;
  }, le.apply(null, arguments);
}
function Se(e, t) {
  if (e == null) return {};
  var a, n, l = Ma(e, t);
  if (Object.getOwnPropertySymbols) {
    var r = Object.getOwnPropertySymbols(e);
    for (n = 0; n < r.length; n++) a = r[n], t.indexOf(a) === -1 && {}.propertyIsEnumerable.call(e, a) && (l[a] = e[a]);
  }
  return l;
}
function Ma(e, t) {
  if (e == null) return {};
  var a = {};
  for (var n in e) if ({}.hasOwnProperty.call(e, n)) {
    if (t.indexOf(n) !== -1) continue;
    a[n] = e[n];
  }
  return a;
}
function tt(e, t) {
  var a = Object.keys(e);
  if (Object.getOwnPropertySymbols) {
    var n = Object.getOwnPropertySymbols(e);
    t && (n = n.filter(function(l) {
      return Object.getOwnPropertyDescriptor(e, l).enumerable;
    })), a.push.apply(a, n);
  }
  return a;
}
function m(e) {
  for (var t = 1; t < arguments.length; t++) {
    var a = arguments[t] != null ? arguments[t] : {};
    t % 2 ? tt(Object(a), !0).forEach(function(n) {
      Ta(e, n, a[n]);
    }) : Object.getOwnPropertyDescriptors ? Object.defineProperties(e, Object.getOwnPropertyDescriptors(a)) : tt(Object(a)).forEach(function(n) {
      Object.defineProperty(e, n, Object.getOwnPropertyDescriptor(a, n));
    });
  }
  return e;
}
function Ta(e, t, a) {
  return (t = Ra(t)) in e ? Object.defineProperty(e, t, { value: a, enumerable: !0, configurable: !0, writable: !0 }) : e[t] = a, e;
}
function Ra(e) {
  var t = La(e, "string");
  return typeof t == "symbol" ? t : t + "";
}
function La(e, t) {
  if (typeof e != "object" || !e) return e;
  var a = e[Symbol.toPrimitive];
  if (a !== void 0) {
    var n = a.call(e, t);
    if (typeof n != "object") return n;
    throw new TypeError("@@toPrimitive must return a primitive value.");
  }
  return (t === "string" ? String : Number)(e);
}
var Da = /* @__PURE__ */ new Set(["cx", "cy", "r", "name"]);
function Ca(e) {
  var t = {};
  for (var a in e)
    Object.prototype.hasOwnProperty.call(e, a) && (a === "id" || ia(a) || oa(a) && !Da.has(a) || (t[a] = e[a]));
  return t;
}
var De = pt;
function ht(e, t, a, n) {
  var l, r, s, o, u = a[t % a.length];
  if (u != null) {
    var c = e != null && typeof e == "object" ? m(m({}, e), {}, {
      fill: Oe(e).color
    }) : {}, d = m(m({}, Ye(n)), Ye(c)), i = Ee(c) || Ee(n);
    return {
      fill: i ? d.fill : u.fill,
      fillOpacity: (l = d.fillOpacity) !== null && l !== void 0 ? l : u.fillOpacity,
      stroke: i ? d.stroke : u.stroke,
      strokeOpacity: (r = d.strokeOpacity) !== null && r !== void 0 ? r : u.strokeOpacity,
      strokeWidth: (s = d.strokeWidth) !== null && s !== void 0 ? s : u.strokeWidth,
      strokeDasharray: (o = d.strokeDasharray) !== null && o !== void 0 ? o : u.strokeDasharray
    };
  }
}
function gt(e) {
  return e.fill && e.fill !== "none" ? e.fill : e.stroke;
}
function Fa(e, t, a, n) {
  var l, r = ht(e.payload, t, a, n);
  return r == null ? e : m(m(m({}, e), r), {}, {
    tooltipPayload: (l = e.tooltipPayload) === null || l === void 0 ? void 0 : l.map((s) => m(m({}, s), {}, {
      color: gt(r),
      fill: r.fill
    }))
  });
}
function $a(e) {
  var t = v.useMemo(() => ct(e.children, ut), [e.children]), a = dt(), n = fe((r) => Ea(r, e.id, t));
  if (n == null)
    return null;
  var l = n.map((r, s) => {
    var o, u = m(m({}, r.payload), t == null || (o = t[s]) === null || o === void 0 ? void 0 : o.props), c = vt(u, s, e.pieFillObject, a, Ee(e.explicitStyleProps)), d = ht(u, s, e.graphicalItems, e.explicitStyleProps);
    return d == null ? c == null ? r : m(m({}, r), {}, {
      fill: c
    }) : m(m({}, r), {}, {
      color: gt(d),
      fill: c
    });
  });
  return /* @__PURE__ */ v.createElement(Tt, {
    legendPayload: l
  });
}
function Ka(e) {
  if (!(e == null || typeof e == "boolean" || typeof e == "function")) {
    if (/* @__PURE__ */ v.isValidElement(e)) {
      var t, a = (t = e.props) === null || t === void 0 ? void 0 : t.fill;
      return typeof a == "string" ? a : void 0;
    }
    var n = e.fill;
    return typeof n == "string" ? n : void 0;
  }
}
var _a = /* @__PURE__ */ v.memo((e) => {
  var t = e.dataKey, a = e.nameKey, n = e.sectors, l = e.stroke, r = e.strokeWidth, s = e.fill, o = e.name, u = e.hide, c = e.tooltipType, d = e.formatter, i = e.id, g = e.activeShape, y = Ka(g), h = n.map((b) => {
    var A = b.tooltipPayload;
    return y == null || A == null ? A : A.map((L) => m(m({}, L), {}, {
      color: y,
      fill: y
    }));
  }), P = {
    dataDefinedOnItem: h,
    getPosition: (b) => {
      var A;
      return (A = n[Number(b)]) === null || A === void 0 ? void 0 : A.tooltipPosition;
    },
    settings: {
      stroke: l,
      strokeWidth: r,
      fill: s,
      dataKey: t,
      nameKey: a,
      name: lt(o, t),
      hide: u,
      type: c,
      color: s,
      unit: "",
      // why doesn't Pie support unit?
      formatter: d,
      graphicalItemId: i
    }
  };
  return /* @__PURE__ */ v.createElement(Ct, {
    tooltipEntrySettings: P
  });
}), Na = (e, t) => e > t ? "start" : e < t ? "end" : "middle", Wa = (e, t, a) => typeof t == "function" ? he(t(e), a, a * 0.8) : he(t, a, a * 0.8), za = (e, t, a) => {
  var n, l, r = t.top, s = t.left, o = t.width, u = t.height, c = (n = e.maxRadius) !== null && n !== void 0 ? n : na(o, u), d = s + he(e.cx, o, o / 2), i = r + he(e.cy, u, u / 2), g = he(e.innerRadius, c, 0), y = Wa(a, e.outerRadius, c), h = (l = e.maxRadius) !== null && l !== void 0 ? l : Math.sqrt(o * o + u * u) / 2;
  return {
    cx: d,
    cy: i,
    innerRadius: g,
    outerRadius: y,
    maxRadius: h
  };
}, Ba = (e, t) => {
  var a = xe(t - e), n = Math.min(Math.abs(t - e), 360);
  return a * n;
}, Ga = (e, t) => {
  if (/* @__PURE__ */ v.isValidElement(e))
    return /* @__PURE__ */ v.cloneElement(e, t);
  if (typeof e == "function")
    return e(t);
  var a = Ce("recharts-pie-label-line", typeof e != "boolean" ? e.className : "");
  t.key;
  var n = Se(t, Sa);
  return /* @__PURE__ */ v.createElement(sa, le({}, n, {
    type: "linear",
    className: a
  }));
}, Ua = (e, t, a, n) => {
  if (/* @__PURE__ */ v.isValidElement(e))
    return /* @__PURE__ */ v.cloneElement(e, t);
  var l = a;
  if (typeof e == "function" && (l = e(t), /* @__PURE__ */ v.isValidElement(l)))
    return l;
  var r = Ce("recharts-pie-label-text", ca(e));
  return /* @__PURE__ */ v.createElement(ua, le({}, t, {
    alignmentBaseline: "middle",
    className: r,
    background: n
  }), l);
};
function Va(e) {
  if (!(e == null || typeof e != "object" || /* @__PURE__ */ v.isValidElement(e) || "position" in e))
    return e;
}
function Za(e) {
  var t = e.sectors, a = e.props, n = e.showLabels, l = ra(), r = a.label, s = a.labelLine, o = a.dataKey;
  if (!n || !r || !t)
    return null;
  var u = st(a), c = Je(r), d = Va(r), i = Je(s), g = typeof r == "object" && "offsetRadius" in r && typeof r.offsetRadius == "number" && r.offsetRadius || 20, y = t.map((h, P) => {
    var b, A = (h.startAngle + h.endAngle) / 2, L = Le(h.cx, h.cy, h.outerRadius + g, A), S = Ca(h), f = m(m(m(m({}, u), S), {}, {
      // @ts-expect-error entry fill is a valid label color
      fill: h.fill,
      // @ts-expect-error customLabelProps is contributing unknown props
      stroke: "none"
    }, c), {}, {
      index: P,
      textAnchor: Na(L.x, h.cx)
    }, L), p = la(l == null ? void 0 : l(P), {
      fill: d == null ? void 0 : d.fill,
      style: (b = d == null ? void 0 : d.style) !== null && b !== void 0 ? b : f.style,
      background: d == null ? void 0 : d.background
    }, f.fill), O = m(m({}, f), p), F = m(m(m(m({}, u), S), {}, {
      // @ts-expect-error customLabelLineProps is contributing unknown props
      fill: "none",
      // @ts-expect-error customLabelLineProps is contributing unknown props
      stroke: h.fill
    }, i), {}, {
      index: P,
      points: [Le(h.cx, h.cy, h.outerRadius, A), L],
      key: "line"
    });
    return /* @__PURE__ */ v.createElement(mt, {
      zIndex: ot.label,
      key: "label-".concat(h.startAngle, "-").concat(h.endAngle, "-").concat(h.midAngle, "-").concat(P)
    }, /* @__PURE__ */ v.createElement(ie, null, s && Ga(s, F), Ua(r, O, X(h.payload, o, h.value), p.background)));
  });
  return /* @__PURE__ */ v.createElement(ie, {
    className: "recharts-pie-labels"
  }, y);
}
function qa(e) {
  var t = e.sectors, a = e.props, n = e.showLabels, l = a.label;
  return typeof l == "object" && l != null && "position" in l ? /* @__PURE__ */ v.createElement(aa, {
    label: l
  }) : /* @__PURE__ */ v.createElement(Za, {
    sectors: t,
    props: a,
    showLabels: n
  });
}
function Ha(e) {
  var t = e.sectors, a = e.activeShape, n = e.inactiveShape, l = e.allOtherPieProps, r = e.shape, s = e.id, o = e.animationElapsedTime, u = e.isAnimating, c = e.isEntrance, d = e.indexedActiveStyles, i = fe(Ut), g = fe(Vt), y = fe(Zt), h = l.onMouseEnter, P = l.onClick, b = l.onMouseLeave, A = Se(l, Ia), L = qt(h, l.dataKey, s), S = Ht(b), f = Yt(P, l.dataKey, s);
  return t == null || t.length === 0 ? null : /* @__PURE__ */ v.createElement(v.Fragment, null, t.map((p, O) => {
    var F, B;
    if ((p == null ? void 0 : p.startAngle) === 0 && (p == null ? void 0 : p.endAngle) === 0 && t.length !== 1) return null;
    var D = y == null || y === s, k = String(O) === i && (g == null || l.dataKey === g) && D, w = i ? n : null, $, ee = !1;
    k && a ? $ = a === !0 ? r : a : w != null ? ($ = w, ee = !0) : $ = r;
    var _ = m(m({}, p), {}, {
      fill: (F = (B = l.sectorPaintFills) === null || B === void 0 ? void 0 : B[O]) !== null && F !== void 0 ? F : p.fill,
      stroke: p.stroke,
      tabIndex: -1,
      index: O,
      isActive: k,
      animationElapsedTime: o,
      isAnimating: u,
      isEntrance: c,
      [Qt]: O,
      [Jt]: s
    }), te = k && !ee ? Xt($ === De ? !0 : $, d[O % d.length], p.payload) : void 0, N = te == null ? _ : m(m({}, _), te);
    return /* @__PURE__ */ v.createElement(ie, le({
      key: "sector-".concat(p == null ? void 0 : p.startAngle, "-").concat(p == null ? void 0 : p.endAngle, "-").concat(p.midAngle, "-").concat(O),
      tabIndex: -1,
      className: "recharts-pie-sector"
    }, ea(A, p, O), {
      onMouseEnter: L(p, O),
      onMouseLeave: S(p, O),
      onClick: f(p, O)
    }), /* @__PURE__ */ v.createElement(ta, {
      option: $,
      DefaultShape: De,
      shapeProps: N
    }));
  }));
}
function me(e) {
  return Pe(e) && e !== 0;
}
function Ya(e) {
  var t, a = e.pieSettings, n = e.displayedData, l = e.cells, r = e.offset, s = a.cornerRadius, o = a.startAngle, u = a.endAngle, c = a.dataKey, d = a.nameKey, i = a.tooltipType, g = Math.abs(a.minAngle), y = Ba(o, u), h = Math.abs(y), P = n.filter((D) => me(X(D, c, 0))).length, b = P <= 1 ? 0 : (t = a.paddingAngle) !== null && t !== void 0 ? t : 0, A = n.findIndex((D) => me(X(D, c, 0))), L = (h >= 360 ? P : P - 1) * b, S = n.reduce((D, k) => {
    var w = X(k, c, 0);
    return D + (Pe(w) ? w : 0);
  }, 0), f = g > 0 && S > 0 && n.some((D) => {
    var k = X(D, c, 0), w = (Pe(k) ? k : 0) / S;
    return me(k) && w * h < g;
  }), p = f ? g : 0, O = h - P * p - L, F;
  if (S > 0) {
    var B;
    F = n.map((D, k) => {
      var w, $ = X(D, c, 0), ee = X(D, d, k), _ = za(a, r, D), te = (Pe($) ? $ : 0) / S, N, Z = m(m({}, D), l && l[k] && l[k].props), ae = m({}, Z);
      delete ae.id;
      var oe = Oe(Z), se = (w = oe.color) !== null && w !== void 0 ? w : a.fill, ce = k > 0 && k === A, q = me($) && !ce;
      k ? N = B.endAngle + xe(y) * b * (q ? 1 : 0) : N = o;
      var H = N + xe(y) * ((me($) ? p : 0) + te * O), Y = (N + H) / 2, J = (_.innerRadius + _.outerRadius) / 2, ue = [{
        name: ee,
        value: $,
        payload: Z,
        dataKey: c,
        type: i,
        color: se,
        fill: se,
        graphicalItemId: a.id
      }], ne = Le(_.cx, _.cy, J, Y);
      return B = m(m(m(m(m({}, a.presentationProps), {}, {
        percent: te,
        cornerRadius: typeof s == "string" ? parseFloat(s) : s,
        name: ee,
        tooltipPayload: ue,
        midAngle: Y,
        middleRadius: J,
        tooltipPosition: ne
      }, ae), oe.fillObject == null ? void 0 : {
        fill: se
      }), _), {}, {
        value: $,
        dataKey: c,
        startAngle: N,
        endAngle: H,
        payload: Z,
        paddingAngle: q ? xe(y) * b : 0
      }), B;
    });
  }
  return F;
}
function Ja(e) {
  var t = e.showLabels, a = e.sectors, n = e.children, l = v.useMemo(() => !t || !a ? [] : a.map((r) => ({
    value: r.value,
    payload: r.payload,
    clockWise: !1,
    parentViewBox: void 0,
    viewBox: {
      cx: r.cx,
      cy: r.cy,
      innerRadius: r.innerRadius,
      outerRadius: r.outerRadius,
      startAngle: r.startAngle,
      endAngle: r.endAngle,
      clockWise: !1
    },
    fill: r.fill
  })), [a, t]);
  return /* @__PURE__ */ v.createElement(Gt, {
    value: t ? l : void 0
  }, n);
}
var Qa = (e, t) => {
  if (e == null) return [];
  var a = [], n = e.find((r) => r.status !== "removed"), l = n ? n.next.startAngle : 0;
  return e.forEach((r, s) => {
    if (r.status !== "removed")
      if (r.status === "matched") {
        var o = s > 0 ? Te(Re(r.prev, "paddingAngle", 0), Re(r.next, "paddingAngle", 0), t) : 0, u = Te(r.prev.endAngle - r.prev.startAngle, r.next.endAngle - r.next.startAngle, t), c = m(m({}, r.next), {}, {
          startAngle: l + o,
          endAngle: l + u + o
        });
        a.push(c), l = c.endAngle;
      } else {
        var d = s > 0 ? Re(r.next, "paddingAngle", 0) : 0, i = Te(0, r.next.endAngle - r.next.startAngle, t), g = m(m({}, r.next), {}, {
          startAngle: l + d,
          endAngle: l + i + d
        });
        a.push(g), l = g.endAngle;
      }
  }), a;
};
function Xa(e) {
  var t, a, n, l, r = e.props, s = e.previousSectorsRef, o = e.id, u = e.graphicalItems, c = e.indexedActiveStyles, d = r.sectors, i = r.activeShape, g = r.inactiveShape, y = r.animationInterpolateFn, h = Ft(u), P = $t(r.onAnimationStart, r.onAnimationEnd), b = P.isAnimating, A = P.handleAnimationStart, L = P.handleAnimationEnd, S = Kt();
  if (S == null) return null;
  var f = d[0];
  return /* @__PURE__ */ v.createElement(_t, {
    value: h
  }, /* @__PURE__ */ v.createElement(Nt, {
    value: Wt
  }, /* @__PURE__ */ v.createElement(Ja, {
    showLabels: !b,
    sectors: d
  }, /* @__PURE__ */ v.createElement(zt, {
    animationInput: r,
    animationIdPrefix: "recharts-pie-",
    items: d,
    previousItemsRef: s,
    isAnimationActive: r.isAnimationActive,
    animationBegin: r.animationBegin,
    animationDuration: r.animationDuration,
    animationEasing: r.animationEasing,
    onAnimationStart: A,
    onAnimationEnd: L,
    animationInterpolateFn: y,
    animationMatchBy: r.animationMatchBy,
    layout: S
  }, (p, O, F) => /* @__PURE__ */ v.createElement(ie, null, /* @__PURE__ */ v.createElement(Ha, {
    sectors: p,
    activeShape: i,
    inactiveShape: g,
    allOtherPieProps: r,
    shape: r.shape,
    id: o,
    indexedActiveStyles: c,
    animationElapsedTime: O,
    isAnimating: b || O < 1,
    isEntrance: F
  }))), /* @__PURE__ */ v.createElement(qa, {
    showLabels: !b,
    sectors: d,
    props: r
  }), /* @__PURE__ */ v.createElement(Bt, {
    cx: (t = f == null ? void 0 : f.cx) !== null && t !== void 0 ? t : 0,
    cy: (a = f == null ? void 0 : f.cy) !== null && a !== void 0 ? a : 0,
    innerRadius: (n = f == null ? void 0 : f.innerRadius) !== null && n !== void 0 ? n : 0,
    outerRadius: (l = f == null ? void 0 : f.outerRadius) !== null && l !== void 0 ? l : 0,
    startAngle: r.startAngle,
    endAngle: r.endAngle,
    clockWise: !1
  }, r.children))));
}
var en = {
  animationBegin: 400,
  animationDuration: 1500,
  animationEasing: "ease",
  animationInterpolateFn: Qa,
  animationMatchBy: It,
  cx: "50%",
  cy: "50%",
  dataKey: "value",
  endAngle: 360,
  fill: "#808080",
  hide: !1,
  innerRadius: 0,
  isAnimationActive: "auto",
  label: !1,
  labelLine: !0,
  legendType: "rect",
  minAngle: 0,
  nameKey: "name",
  outerRadius: "80%",
  paddingAngle: 0,
  rootTabIndex: 0,
  shape: De,
  startAngle: 0,
  stroke: "#fff",
  zIndex: ot.area
};
function tn(e) {
  var t = e.id, a = e.graphicalItems, n = e.explicitStyleProps, l = e.pieFillObject, r = Se(e, ka), s = e.hide, o = e.className, u = e.rootTabIndex, c = dt(), d = v.useMemo(() => ct(e.children, ut), [e.children]), i = Ee(n), g = v.useMemo(() => a.map((f) => i ? Rt(f.active) : f.active), [a, i]), y = fe((f) => ja(f, t, d)), h = v.useRef(null), P = Ce("recharts-pie", o);
  if (s || y == null)
    return h.current = null, /* @__PURE__ */ v.createElement(ie, {
      tabIndex: u,
      className: P
    });
  var b = y.map((f, p) => Fa(f, p, a, n)), A = b.map((f, p) => vt(f.payload, p, l, c, i)), L = A.map((f, p) => f == null ? void 0 : Lt(He(t, p))), S = a.length > 0;
  return /* @__PURE__ */ v.createElement(mt, {
    zIndex: e.zIndex
  }, /* @__PURE__ */ v.createElement(_a, {
    dataKey: e.dataKey,
    nameKey: e.nameKey,
    sectors: b,
    stroke: S ? n.stroke : e.stroke,
    strokeWidth: S ? n.strokeWidth : e.strokeWidth,
    fill: S ? n.fill : e.fill,
    name: e.name,
    hide: e.hide,
    tooltipType: e.tooltipType,
    formatter: e.formatter,
    id: t,
    activeShape: e.activeShape
  }), /* @__PURE__ */ v.createElement(ie, {
    tabIndex: u,
    className: P
  }, A.some((f) => f != null) && /* @__PURE__ */ v.createElement("defs", null, A.map((f, p) => {
    var O;
    return f == null ? null : /* @__PURE__ */ v.createElement(
      Dt,
      {
        key: p,
        id: He(t, p),
        fillObject: f,
        color: (O = b[p]) === null || O === void 0 ? void 0 : O.fill
      }
    );
  })), /* @__PURE__ */ v.createElement(Xa, {
    props: m(m({}, r), {}, {
      sectors: b,
      sectorPaintFills: L
    }),
    previousSectorsRef: h,
    id: t,
    graphicalItems: a,
    indexedActiveStyles: g
  })));
}
function an(e) {
  var t = St(e.fill), a = t.color, n = t.fillObject, l = m(m({}, e), {}, {
    fill: a
  }), r = it(l, en), s = kt((i) => ({
    graphicalItems: i.graphicalItems
  }), {}, void 0), o = {
    fill: l.fill,
    fillOpacity: l.fillOpacity,
    stroke: l.stroke,
    strokeOpacity: l.strokeOpacity,
    strokeWidth: l.strokeWidth,
    strokeDasharray: l.strokeDasharray
  }, u = r.id, c = Se(r, wa), d = st(c);
  return /* @__PURE__ */ v.createElement(wt, {
    id: u,
    type: "pie"
  }, (i) => {
    var g, y;
    return /* @__PURE__ */ v.createElement(v.Fragment, null, /* @__PURE__ */ v.createElement(Mt, {
      type: "pie",
      id: i,
      data: c.data,
      dataKey: c.dataKey,
      hide: c.hide,
      angleAxisId: 0,
      radiusAxisId: 0,
      name: c.name,
      nameKey: c.nameKey,
      tooltipType: c.tooltipType,
      legendType: c.legendType,
      fill: c.fill,
      cx: c.cx,
      cy: c.cy,
      startAngle: c.startAngle,
      endAngle: c.endAngle,
      paddingAngle: c.paddingAngle,
      minAngle: c.minAngle,
      innerRadius: c.innerRadius,
      outerRadius: c.outerRadius,
      cornerRadius: c.cornerRadius,
      presentationProps: d,
      maxRadius: r.maxRadius
    }), /* @__PURE__ */ v.createElement($a, le({}, c, {
      id: i,
      graphicalItems: (g = qe(s == null ? void 0 : s.graphicalItems)) !== null && g !== void 0 ? g : [],
      explicitStyleProps: o,
      pieFillObject: n
    })), /* @__PURE__ */ v.createElement(tn, le({}, c, {
      id: i,
      graphicalItems: (y = qe(s == null ? void 0 : s.graphicalItems)) !== null && y !== void 0 ? y : [],
      explicitStyleProps: o,
      pieFillObject: n
    })));
  });
}
var Ae = an;
Ae.displayName = "Pie";
function at(e, t) {
  var a = Object.keys(e);
  if (Object.getOwnPropertySymbols) {
    var n = Object.getOwnPropertySymbols(e);
    t && (n = n.filter(function(l) {
      return Object.getOwnPropertyDescriptor(e, l).enumerable;
    })), a.push.apply(a, n);
  }
  return a;
}
function nt(e) {
  for (var t = 1; t < arguments.length; t++) {
    var a = arguments[t] != null ? arguments[t] : {};
    t % 2 ? at(Object(a), !0).forEach(function(n) {
      nn(e, n, a[n]);
    }) : Object.getOwnPropertyDescriptors ? Object.defineProperties(e, Object.getOwnPropertyDescriptors(a)) : at(Object(a)).forEach(function(n) {
      Object.defineProperty(e, n, Object.getOwnPropertyDescriptor(a, n));
    });
  }
  return e;
}
function nn(e, t, a) {
  return (t = rn(t)) in e ? Object.defineProperty(e, t, { value: a, enumerable: !0, configurable: !0, writable: !0 }) : e[t] = a, e;
}
function rn(e) {
  var t = ln(e, "string");
  return typeof t == "symbol" ? t : t + "";
}
function ln(e, t) {
  if (typeof e != "object" || !e) return e;
  var a = e[Symbol.toPrimitive];
  if (a !== void 0) {
    var n = a.call(e, t);
    if (typeof n != "object") return n;
    throw new TypeError("@@toPrimitive must return a primitive value.");
  }
  return (t === "string" ? String : Number)(e);
}
var on = ["item"], sn = nt(nt({}, ya), {}, {
  layout: "centric",
  startAngle: 0,
  endAngle: 360
}), cn = /* @__PURE__ */ v.forwardRef((e, t) => {
  var a = it(e, sn);
  return /* @__PURE__ */ v.createElement(ga, {
    chartName: "PieChart",
    defaultTooltipEventType: "item",
    validateTooltipEventTypes: on,
    tooltipPayloadSearcher: da,
    categoricalChartProps: a,
    ref: t
  });
});
const rt = (e) => e > 0 && e < 0.01 ? "<1%" : Math.round(e * 100) + "%", be = Math.PI / 180;
let pe;
function un(e, t, a, n) {
  return pe === void 0 && (pe = typeof document > "u" ? null : document.createElement("canvas").getContext("2d")), pe ? (pe.font = `${a} ${t}px ${n}`, pe.measureText(e).width) : e.length * t * 0.6;
}
function dn(e, t, a) {
  const n = e.map((r) => ({
    ...r,
    option: 0,
    text: r.options[0],
    dropped: !1,
    stuck: !1,
    split: !1
  })), l = (r) => {
    const s = r.split(" ");
    let o = 1;
    for (let u = 1; u < s.length; u++) {
      const c = s.slice(0, u).join(" ").length, d = s.slice(0, o).join(" ").length;
      Math.abs(r.length - 2 * c) < Math.abs(r.length - 2 * d) && (o = u);
    }
    return [s.slice(0, o).join(" "), s.slice(o).join(" ")];
  };
  for (let r = 0; r < 80; r++) {
    const s = n.filter((d) => !d.dropped), o = s.map((d) => d.size * 1.18);
    let u = -o.reduce((d, i) => d + i, 0) / 2, c = !1;
    for (let d = 0; d < s.length; d++) {
      const i = s[d], g = u + o[d], y = Math.max(Math.abs(u), Math.abs(g));
      if (u = g, i.stuck)
        continue;
      const h = y < t ? 2 * Math.sqrt(t * t - y * y) : 0;
      if (un(i.text, i.size, i.weight ?? 400, a) <= h)
        continue;
      c = !0;
      const P = [...s].reverse().find((b) => b.optional);
      if (i.option < i.options.length - 1)
        i.text = i.options[++i.option];
      else if (i.size > i.min)
        i.size -= 1;
      else if (P && P !== i)
        P.dropped = !0;
      else if (i.ellipsis && !i.split && i.text.includes(" ")) {
        const b = l(i.text).map((A) => ({
          ...i,
          options: [A],
          text: A,
          split: !0
        }));
        n.splice(n.indexOf(i), 1, ...b);
      } else i.ellipsis && i.text.length > 3 ? i.text = i.text.slice(0, -2).trimEnd() + "…" : i.optional ? i.dropped = !0 : i.stuck = !0;
      break;
    }
    if (!c)
      break;
  }
  return n.filter((r) => !r.dropped).map((r) => ({
    text: r.text,
    size: r.size,
    color: r.color,
    weight: r.weight ?? 400
  }));
}
function vn(e, t, a) {
  const n = e.filter((i) => i.value > 0), l = n.filter((i) => i.name !== a).sort((i, g) => g.value - i.value), r = n.filter((i) => i.name === a), s = r.length > 0 || t > 0 && l.length > t, o = t > 0 ? s ? t - 1 : t : l.length, u = l.slice(0, Math.max(o, 1)), c = [...l.slice(Math.max(o, 1)), ...r], d = c.reduce((i, g) => i + g.value, 0);
  return {
    kept: u,
    other: d > 0 ? { name: a, value: d, members: c.map((i) => i.name) } : void 0
  };
}
function mn(e, t) {
  const a = e.reduce((o, u) => o + u, 0), n = e.map((o) => o / a * t), l = n.map((o) => Math.max(1, Math.floor(o)));
  let r = t - l.reduce((o, u) => o + u, 0);
  const s = n.map((o, u) => ({ i: u, rest: o - Math.floor(o) })).sort((o, u) => u.rest - o.rest);
  for (let o = 0; r > 0; o = (o + 1) % s.length, r--)
    l[s[o].i]++;
  for (let o = 0; r < 0 && o < 1e3; o++) {
    const u = l.indexOf(Math.max(...l));
    l[u]--, r++;
  }
  return l;
}
function gn({ data: e, title: t, height: a, motion: n, tooltip: l, legendPosition: r, chartTheme: s, cornerRadius: o = 0, outerRadius: u = 85, sweep: c = 360, minAngle: d = 0, labels: i = !1, labelLine: g = !0, centerX: y = 50, centerY: h = 50, clockwise: P = !0, borderWidth: b = 1, hole: A = 54, gap: L = 3, startAngle: S = 90, maxSlices: f = 5, otherLabel: p = "Прочее", other: O = "gray", unit: F = "", center: B = !1, centerCaption: D, readout: k = !1, cells: w = 0, tone: $ = "categorical", sliceGradient: ee = !1, outsideLabels: _ = !1 }) {
  var Ge;
  const te = "pie" + v.useId().replace(/[^a-zA-Z0-9]/g, ""), [N, Z] = v.useState(null), ae = v.useRef(null), [oe, se] = v.useState(0);
  v.useEffect(() => {
    const x = ae.current;
    if (!x)
      return;
    const j = new ResizeObserver(([T]) => se(T.contentRect.width));
    return j.observe(x), () => j.disconnect();
  }, [e.some((x) => x.value > 0)]);
  const ce = oe > 0 && oe < 360, q = _ && !ce, H = v.useRef(void 0);
  v.useEffect(() => () => clearTimeout(H.current), []);
  const Y = "transparent", J = ((Ge = s == null ? void 0 : s.typography) == null ? void 0 : Ge.color) ?? "currentColor", ue = `color-mix(in oklch, ${J} 58%, transparent)`, ne = `color-mix(in oklch, var(--data-gray, #8A959D) 24%, ${Y})`, Ie = `color-mix(in oklch, var(--data-gray, #8A959D) 70%, ${Y})`, { rows: Q, tiles: yt, overlay: Ke } = v.useMemo(() => {
    const { kept: x, other: j } = vn(e, f, p), T = Math.max(x.length - 1, 1), R = [
      ...x.map((I, K) => {
        const U = $ === "shades" ? `color-mix(in oklch, ${x[0].color} ${Math.round(100 - K / T * 55)}%, ${Y})` : I.color;
        return { ...I, fill: U, stroke: I.strokeColor ?? "none" };
      }),
      ...j ? [
        {
          ...j,
          color: O === "track" ? ne : Ie,
          fill: O === "track" ? ne : Ie,
          stroke: "none"
        }
      ] : []
    ], W = w > 0 && R.length ? mn(R.map((I) => I.value), w) : [], z = W.flatMap((I, K) => Array(I).fill(K)).map((I, K) => ({
      name: R[I].name,
      value: 1,
      fill: R[I].fill,
      stroke: "none",
      owner: I,
      key: K
    })), C = W.map((I, K) => ({
      name: R[K].name,
      value: I,
      fill: "transparent"
    }));
    return { rows: R, tiles: z, overlay: C };
  }, [e, f, p, O, $, Y, w, ne, Ie]), ke = Q.reduce((x, j) => x + j.value, 0);
  if (!Q.length)
    return E.jsx("div", { role: "status", style: { display: "grid", placeItems: "center", height: a ?? 320 }, children: "Нет данных для отображения" });
  const _e = {
    onMouseEnter: (x, j) => {
      clearTimeout(H.current), Z(j);
    },
    onMouseLeave: () => {
      clearTimeout(H.current), H.current = setTimeout(() => Z(null), 90);
    }
  }, Ne = (x) => k && N !== null && N !== x ? 0.32 : 1, We = (x) => function(T, R) {
    const W = Number(R ?? 0), z = x(T, W), C = Q[z], I = (T.innerRadius + T.outerRadius) / 2, K = (de) => ({
      x: T.cx + I * Math.cos(-de * be),
      y: T.cy + I * Math.sin(-de * be)
    }), U = K(T.startAngle), re = K(T.endAngle), V = ee && !!C && C.fill !== ne, M = `${te}-g${W}`, { key: G, ...Me } = T;
    return E.jsxs("g", { style: {
      opacity: Ne(z),
      transition: "opacity 160ms ease-out"
    }, children: [V && E.jsx("defs", { children: E.jsxs("linearGradient", { id: M, gradientUnits: "userSpaceOnUse", x1: U.x, y1: U.y, x2: re.x, y2: re.y, children: [E.jsx("stop", { offset: "0%", stopColor: `color-mix(in oklch, ${C.fill} 55%, ${Y})` }), E.jsx("stop", { offset: "100%", stopColor: C.fill })] }) }), E.jsx(pt, { ...Me, fill: V ? `url(#${M})` : T.fill })] });
  }, bt = ({ viewBox: x }) => {
    const j = x;
    if (!j || j.cx == null || j.cy == null)
      return null;
    const T = q ? Pt(j.cx, j.cy, j.outerRadius ?? 0) : null, R = j.innerRadius ?? 0;
    if (R < 26)
      return E.jsx("g", { children: T });
    const W = Math.round(Math.min(Math.max(R * 0.44, 15), 40)), z = Math.round(Math.min(Math.max(R * 0.17, 10), 14)), C = k && N !== null ? Q[N] : void 0, I = C ? [
      {
        options: [rt(C.value / ke)],
        size: W,
        min: 13,
        color: J,
        weight: 600
      },
      { options: [C.name], size: z, min: 10, color: J, ellipsis: !0 },
      {
        options: F ? [ma(ye(C.value), F), ye(C.value)] : [ye(C.value)],
        size: z,
        min: 10,
        color: ue,
        optional: !0
      }
    ] : B ? [
      { options: [ye(ke)], size: W, min: 13, color: J, weight: 600 },
      {
        options: D ? [D] : F ? [F + ", всего", F] : ["Всего"],
        size: z,
        min: 10,
        color: ue,
        optional: !0
      }
    ] : [];
    if (!I.length)
      return E.jsx("g", { children: T });
    const K = ae.current ? getComputedStyle(ae.current).fontFamily : "sans-serif", U = dn(I, R - 6, K), re = U.map((M) => M.size * 1.18);
    let V = j.cy - re.reduce((M, G) => M + G, 0) / 2;
    return E.jsxs("g", { style: { pointerEvents: "none" }, children: [T, E.jsx("text", { textAnchor: "middle", style: { fontVariantNumeric: "tabular-nums" }, children: U.map((M, G) => (V += re[G], E.jsx("tspan", { x: j.cx, y: V - M.size * 0.22, style: {
      fontSize: M.size,
      fontWeight: M.weight,
      fill: M.color
    }, children: M.text }, G))) })] });
  }, Pt = (x, j, T) => {
    const R = w > 0 ? Ke.map((M) => M.value) : Q.map((M) => M.value), W = w > 0 ? 0 : L, z = S + (P ? -c : c), C = Math.sign(z - S) * Math.min(Math.abs(z - S), 360), I = Math.sign(C), K = R.reduce((M, G) => M + G, 0), U = (Math.abs(C) >= 360 ? R.length : R.length - 1) * W, re = Math.abs(C) - R.length * (w > 0 ? 0 : d) - U;
    let V = S;
    return R.map((M, G) => {
      const Me = (w > 0 ? 0 : d) + M / K * re, de = V + I * Me, Ue = (V + de) / 2;
      V = de + I * W;
      const ve = Q[G], Ve = ve.value / ke;
      if (Ve < 0.05)
        return null;
      const Ze = T + 10, ge = x + Ze * Math.cos(-Ue * be), At = j + Ze * Math.sin(-Ue * be), Ot = ge >= x;
      return E.jsxs("text", { x: ge, y: At, textAnchor: Ot ? "start" : "end", style: {
        fontSize: 12,
        opacity: Ne(G),
        transition: "opacity 160ms ease-out"
      }, children: [E.jsx("tspan", { x: ge, dy: "-0.2em", style: { fill: J }, children: ve.name }), E.jsx("tspan", { x: ge, dy: "1.25em", style: {
        fill: ve.fill === ne ? ue : ve.color,
        fontWeight: 600
      }, children: rt(Ve) })] }, ve.name);
    });
  }, ze = _ && ce ? Math.min(92 / u, 1.4) : 1, we = {
    outerRadius: `${Math.round(u * ze)}%`,
    innerRadius: `${Math.round(A * ze)}%`,
    cx: `${y}%`,
    cy: `${h}%`,
    startAngle: S,
    endAngle: S + (P ? -c : c)
  }, Be = (B || k || q) && E.jsx(va, { position: "center", content: bt }), xt = q ? void 0 : _ || ce && (r === "left" || r === "right") ? "bottom" : r;
  return E.jsx("div", { ref: ae, style: { width: "100%", minWidth: 0 }, onMouseLeave: () => {
    clearTimeout(H.current), Z(null);
  }, children: E.jsx(pa, { legendPosition: xt, legendItems: Q.map((x) => ({
    label: x.name,
    color: x.fill,
    shape: "square"
  })), title: t, height: a, chartTheme: s, children: E.jsxs(cn, { children: [w > 0 ? E.jsxs(E.Fragment, { children: [E.jsx(Ae, { data: yt, nameKey: "name", dataKey: "value", ...we, cornerRadius: o, paddingAngle: L, stroke: "none", tooltipType: "none", legendType: "none", rootTabIndex: -1, shape: We((x) => x.payload.owner), ...Qe(n) }), E.jsx(Ae, { data: Ke, nameKey: "name", dataKey: "value", ...we, paddingAngle: 0, stroke: "none", tooltipType: "none", legendType: "none", isAnimationActive: !1, label: !1, labelLine: !1, ..._e, children: Be })] }) : E.jsx(Ae, { data: Q, nameKey: "name", dataKey: "value", ...we, cornerRadius: o, minAngle: d, strokeWidth: b, label: q ? !1 : i, labelLine: !q && i && g, paddingAngle: L, stroke: "none", shape: We((x, j) => j), ..._e, ...Qe(n), children: Be }), E.jsx(fa, { options: l, motionEnabled: (n == null ? void 0 : n.enabled) !== !1, categoryKey: "name" })] }) }) });
}
export {
  gn as PieChart
};
