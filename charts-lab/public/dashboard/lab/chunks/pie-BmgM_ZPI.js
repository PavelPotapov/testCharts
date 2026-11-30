import { c as Ue, s as Gt, g as ge, r as Ve, a as Pt, b as Vt, d as Ht, e as kt, D as St, S as Et, m as Ut, u as Zt, f as Ot, h as f, R as Yt, i as qt, j as ut, k as Xe, l as Je, n as wt, C as It, o as Mt, p as Fe, q as Tt, t as He, v as Xt, w as Jt, x as nt, L as Me, y as Qt, z as ht, Z as Rt, F as en, A as ft, B as tn, E as nn, G as an, H as rn, I as ln, J as on, K as sn, M as cn, P as dn, N as un, O as hn, Q as fn, T as mn, U as pn, V as vn, W as gn, X as yn, Y as xn, _ as bn, $ as jn, a0 as An, a1 as Pn, a2 as kn, a3 as mt, a4 as Qe, a5 as Sn, a6 as En, a7 as On, a8 as wn, a9 as In, aa as Mn, ab as Be, ac as Ge, ad as Tn, ae as ze, af as Rn, ag as l, ah as Ct, ai as Cn, aj as et, ak as Ln, al as Dn, am as Q } from "./dash-entry-BlRgNdp5.js";
import { s as Wn, P as Fn, d as zn } from "./PolarChart-BS_ryGsU.js";
function pt(e, t) {
  var n = Object.keys(e);
  if (Object.getOwnPropertySymbols) {
    var a = Object.getOwnPropertySymbols(e);
    t && (a = a.filter(function(i) {
      return Object.getOwnPropertyDescriptor(e, i).enumerable;
    })), n.push.apply(n, a);
  }
  return n;
}
function vt(e) {
  for (var t = 1; t < arguments.length; t++) {
    var n = arguments[t] != null ? arguments[t] : {};
    t % 2 ? pt(Object(n), !0).forEach(function(a) {
      $n(e, a, n[a]);
    }) : Object.getOwnPropertyDescriptors ? Object.defineProperties(e, Object.getOwnPropertyDescriptors(n)) : pt(Object(n)).forEach(function(a) {
      Object.defineProperty(e, a, Object.getOwnPropertyDescriptor(n, a));
    });
  }
  return e;
}
function $n(e, t, n) {
  return (t = Kn(t)) in e ? Object.defineProperty(e, t, { value: n, enumerable: !0, configurable: !0, writable: !0 }) : e[t] = n, e;
}
function Kn(e) {
  var t = Nn(e, "string");
  return typeof t == "symbol" ? t : t + "";
}
function Nn(e, t) {
  if (typeof e != "object" || !e) return e;
  var n = e[Symbol.toPrimitive];
  if (n !== void 0) {
    var a = n.call(e, t);
    if (typeof a != "object") return a;
    throw new TypeError("@@toPrimitive must return a primitive value.");
  }
  return (t === "string" ? String : Number)(e);
}
var _n = (e, t) => t, at = Ue([Wn, _n], (e, t) => e.filter((n) => n.type === "pie").find((n) => n.id === t)), Bn = [], rt = (e, t, n) => (n == null ? void 0 : n.length) === 0 ? Bn : n, Lt = Ue([Gt, at, rt], (e, t, n) => {
  var a = e.chartData;
  if (t != null) {
    var i;
    if ((t == null ? void 0 : t.data) != null && t.data.length > 0 ? i = t.data : i = a, (!i || !i.length) && n != null && (i = n.map((r) => vt(vt({}, t.presentationProps), r.props))), i != null)
      return i;
  }
}), Gn = Ue([Lt, at, rt], (e, t, n) => {
  if (!(e == null || t == null))
    return e.map((a, i) => {
      var r, s, c, h = ge(a, t.nameKey, t.name), d = (r = (s = Ve(n == null || (c = n[i]) === null || c === void 0 ? void 0 : c.props).color) !== null && s !== void 0 ? s : Ve(a).color) !== null && r !== void 0 ? r : t.fill;
      return {
        value: Pt(h, t.dataKey),
        dataKey: t.dataKey,
        color: d,
        // @ts-expect-error Legend payload.payload says it wants objects but our data can be unknown
        payload: a,
        type: t.legendType
      };
    });
}), Vn = Ue([Lt, at, rt, Vt], (e, t, n, a) => {
  if (!(t == null || e == null))
    return va({
      offset: a,
      pieSettings: t,
      displayedData: e,
      cells: n
    });
}), Hn = ["key"], Un = ["onMouseEnter", "onClick", "onMouseLeave"], Zn = ["id", "graphicalItems", "explicitStyleProps", "pieFillObject"], Yn = ["id"];
function Ae() {
  return Ae = Object.assign ? Object.assign.bind() : function(e) {
    for (var t = 1; t < arguments.length; t++) {
      var n = arguments[t];
      for (var a in n) ({}).hasOwnProperty.call(n, a) && (e[a] = n[a]);
    }
    return e;
  }, Ae.apply(null, arguments);
}
function Ze(e, t) {
  if (e == null) return {};
  var n, a, i = qn(e, t);
  if (Object.getOwnPropertySymbols) {
    var r = Object.getOwnPropertySymbols(e);
    for (a = 0; a < r.length; a++) n = r[a], t.indexOf(n) === -1 && {}.propertyIsEnumerable.call(e, n) && (i[n] = e[n]);
  }
  return i;
}
function qn(e, t) {
  if (e == null) return {};
  var n = {};
  for (var a in e) if ({}.hasOwnProperty.call(e, a)) {
    if (t.indexOf(a) !== -1) continue;
    n[a] = e[a];
  }
  return n;
}
function gt(e, t) {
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
    t % 2 ? gt(Object(n), !0).forEach(function(a) {
      Xn(e, a, n[a]);
    }) : Object.getOwnPropertyDescriptors ? Object.defineProperties(e, Object.getOwnPropertyDescriptors(n)) : gt(Object(n)).forEach(function(a) {
      Object.defineProperty(e, a, Object.getOwnPropertyDescriptor(n, a));
    });
  }
  return e;
}
function Xn(e, t, n) {
  return (t = Jn(t)) in e ? Object.defineProperty(e, t, { value: n, enumerable: !0, configurable: !0, writable: !0 }) : e[t] = n, e;
}
function Jn(e) {
  var t = Qn(e, "string");
  return typeof t == "symbol" ? t : t + "";
}
function Qn(e, t) {
  if (typeof e != "object" || !e) return e;
  var n = e[Symbol.toPrimitive];
  if (n !== void 0) {
    var a = n.call(e, t);
    if (typeof a != "object") return a;
    throw new TypeError("@@toPrimitive must return a primitive value.");
  }
  return (t === "string" ? String : Number)(e);
}
var ea = /* @__PURE__ */ new Set(["cx", "cy", "r", "name"]);
function ta(e) {
  var t = {};
  for (var n in e)
    Object.prototype.hasOwnProperty.call(e, n) && (n === "id" || En(n) || On(n) && !ea.has(n) || (t[n] = e[n]));
  return t;
}
var tt = Et;
function Dt(e, t, n, a) {
  var i, r, s, c, h = n[t % n.length];
  if (h != null) {
    var d = e != null && typeof e == "object" ? x(x({}, e), {}, {
      fill: Ve(e).color
    }) : {}, u = x(x({}, ft(a)), ft(d)), o = He(d) || He(a);
    return {
      fill: o ? u.fill : h.fill,
      fillOpacity: (i = u.fillOpacity) !== null && i !== void 0 ? i : h.fillOpacity,
      stroke: o ? u.stroke : h.stroke,
      strokeOpacity: (r = u.strokeOpacity) !== null && r !== void 0 ? r : h.strokeOpacity,
      strokeWidth: (s = u.strokeWidth) !== null && s !== void 0 ? s : h.strokeWidth,
      strokeDasharray: (c = u.strokeDasharray) !== null && c !== void 0 ? c : h.strokeDasharray
    };
  }
}
function Wt(e) {
  return e.fill && e.fill !== "none" ? e.fill : e.stroke;
}
function na(e, t, n, a) {
  var i, r = Dt(e.payload, t, n, a);
  return r == null ? e : x(x(x({}, e), r), {}, {
    tooltipPayload: (i = e.tooltipPayload) === null || i === void 0 ? void 0 : i.map((s) => x(x({}, s), {}, {
      color: Wt(r),
      fill: r.fill
    }))
  });
}
function aa(e) {
  var t = f.useMemo(() => wt(e.children, It), [e.children]), n = Mt(), a = Fe((r) => Gn(r, e.id, t));
  if (a == null)
    return null;
  var i = a.map((r, s) => {
    var c, h = x(x({}, r.payload), t == null || (c = t[s]) === null || c === void 0 ? void 0 : c.props), d = Tt(h, s, e.pieFillObject, n, He(e.explicitStyleProps)), u = Dt(h, s, e.graphicalItems, e.explicitStyleProps);
    return u == null ? d == null ? r : x(x({}, r), {}, {
      fill: d
    }) : x(x({}, r), {}, {
      color: Wt(u),
      fill: d
    });
  });
  return /* @__PURE__ */ f.createElement(Xt, {
    legendPayload: i
  });
}
function ra(e) {
  if (!(e == null || typeof e == "boolean" || typeof e == "function")) {
    if (/* @__PURE__ */ f.isValidElement(e)) {
      var t, n = (t = e.props) === null || t === void 0 ? void 0 : t.fill;
      return typeof n == "string" ? n : void 0;
    }
    var a = e.fill;
    return typeof a == "string" ? a : void 0;
  }
}
var ia = /* @__PURE__ */ f.memo((e) => {
  var t = e.dataKey, n = e.nameKey, a = e.sectors, i = e.stroke, r = e.strokeWidth, s = e.fill, c = e.name, h = e.hide, d = e.tooltipType, u = e.formatter, o = e.id, b = e.activeShape, A = ra(b), g = a.map((m) => {
    var w = m.tooltipPayload;
    return A == null || w == null ? w : w.map((N) => x(x({}, N), {}, {
      color: A,
      fill: A
    }));
  }), O = {
    dataDefinedOnItem: g,
    getPosition: (m) => {
      var w;
      return (w = a[Number(m)]) === null || w === void 0 ? void 0 : w.tooltipPosition;
    },
    settings: {
      stroke: i,
      strokeWidth: r,
      fill: s,
      dataKey: t,
      nameKey: n,
      name: Pt(c, t),
      hide: h,
      type: d,
      color: s,
      unit: "",
      // why doesn't Pie support unit?
      formatter: u,
      graphicalItemId: o
    }
  };
  return /* @__PURE__ */ f.createElement(tn, {
    tooltipEntrySettings: O
  });
}), la = (e, t) => e > t ? "start" : e < t ? "end" : "middle", oa = (e, t, n) => typeof t == "function" ? ze(t(e), n, n * 0.8) : ze(t, n, n * 0.8), sa = (e, t, n) => {
  var a, i, r = t.top, s = t.left, c = t.width, h = t.height, d = (a = e.maxRadius) !== null && a !== void 0 ? a : Tn(c, h), u = s + ze(e.cx, c, c / 2), o = r + ze(e.cy, h, h / 2), b = ze(e.innerRadius, d, 0), A = oa(n, e.outerRadius, d), g = (i = e.maxRadius) !== null && i !== void 0 ? i : Math.sqrt(c * c + h * h) / 2;
  return {
    cx: u,
    cy: o,
    innerRadius: b,
    outerRadius: A,
    maxRadius: g
  };
}, ca = (e, t) => {
  var n = Ge(t - e), a = Math.min(Math.abs(t - e), 360);
  return n * a;
}, da = (e, t) => {
  if (/* @__PURE__ */ f.isValidElement(e))
    return /* @__PURE__ */ f.cloneElement(e, t);
  if (typeof e == "function")
    return e(t);
  var n = nt("recharts-pie-label-line", typeof e != "boolean" ? e.className : "");
  t.key;
  var a = Ze(t, Hn);
  return /* @__PURE__ */ f.createElement(wn, Ae({}, a, {
    type: "linear",
    className: n
  }));
}, ua = (e, t, n, a) => {
  if (/* @__PURE__ */ f.isValidElement(e))
    return /* @__PURE__ */ f.cloneElement(e, t);
  var i = n;
  if (typeof e == "function" && (i = e(t), /* @__PURE__ */ f.isValidElement(i)))
    return i;
  var r = nt("recharts-pie-label-text", In(e));
  return /* @__PURE__ */ f.createElement(Mn, Ae({}, t, {
    alignmentBaseline: "middle",
    className: r,
    background: a
  }), i);
};
function ha(e) {
  if (!(e == null || typeof e != "object" || /* @__PURE__ */ f.isValidElement(e) || "position" in e))
    return e;
}
function fa(e) {
  var t = e.sectors, n = e.props, a = e.showLabels, i = kn(), r = n.label, s = n.labelLine, c = n.dataKey;
  if (!a || !r || !t)
    return null;
  var h = Ot(n), d = mt(r), u = ha(r), o = mt(s), b = typeof r == "object" && "offsetRadius" in r && typeof r.offsetRadius == "number" && r.offsetRadius || 20, A = t.map((g, O) => {
    var m, w = (g.startAngle + g.endAngle) / 2, N = Qe(g.cx, g.cy, g.outerRadius + b, w), L = ta(g), p = x(x(x(x({}, h), L), {}, {
      // @ts-expect-error entry fill is a valid label color
      fill: g.fill,
      // @ts-expect-error customLabelProps is contributing unknown props
      stroke: "none"
    }, d), {}, {
      index: O,
      textAnchor: la(N.x, g.cx)
    }, N), y = Sn(i == null ? void 0 : i(O), {
      fill: u == null ? void 0 : u.fill,
      style: (m = u == null ? void 0 : u.style) !== null && m !== void 0 ? m : p.style,
      background: u == null ? void 0 : u.background
    }, p.fill), j = x(x({}, p), y), S = x(x(x(x({}, h), L), {}, {
      // @ts-expect-error customLabelLineProps is contributing unknown props
      fill: "none",
      // @ts-expect-error customLabelLineProps is contributing unknown props
      stroke: g.fill
    }, o), {}, {
      index: O,
      points: [Qe(g.cx, g.cy, g.outerRadius, w), N],
      key: "line"
    });
    return /* @__PURE__ */ f.createElement(Rt, {
      zIndex: St.label,
      key: "label-".concat(g.startAngle, "-").concat(g.endAngle, "-").concat(g.midAngle, "-").concat(O)
    }, /* @__PURE__ */ f.createElement(Me, null, s && da(s, S), ua(r, j, ge(g.payload, c, g.value), y.background)));
  });
  return /* @__PURE__ */ f.createElement(Me, {
    className: "recharts-pie-labels"
  }, A);
}
function ma(e) {
  var t = e.sectors, n = e.props, a = e.showLabels, i = n.label;
  return typeof i == "object" && i != null && "position" in i ? /* @__PURE__ */ f.createElement(Pn, {
    label: i
  }) : /* @__PURE__ */ f.createElement(fa, {
    sectors: t,
    props: n,
    showLabels: a
  });
}
function pa(e) {
  var t = e.sectors, n = e.activeShape, a = e.inactiveShape, i = e.allOtherPieProps, r = e.shape, s = e.id, c = e.animationElapsedTime, h = e.isAnimating, d = e.isEntrance, u = e.indexedActiveStyles, o = Fe(hn), b = Fe(fn), A = Fe(mn), g = i.onMouseEnter, O = i.onClick, m = i.onMouseLeave, w = Ze(i, Un), N = pn(g, i.dataKey, s), L = vn(m), p = gn(O, i.dataKey, s);
  return t == null || t.length === 0 ? null : /* @__PURE__ */ f.createElement(f.Fragment, null, t.map((y, j) => {
    var S, I;
    if ((y == null ? void 0 : y.startAngle) === 0 && (y == null ? void 0 : y.endAngle) === 0 && t.length !== 1) return null;
    var F = A == null || A === s, R = String(j) === o && (b == null || i.dataKey === b) && F, W = o ? a : null, M, Z = !1;
    R && n ? M = n === !0 ? r : n : W != null ? (M = W, Z = !0) : M = r;
    var Y = x(x({}, y), {}, {
      fill: (S = (I = i.sectorPaintFills) === null || I === void 0 ? void 0 : I[j]) !== null && S !== void 0 ? S : y.fill,
      stroke: y.stroke,
      tabIndex: -1,
      index: j,
      isActive: R,
      animationElapsedTime: c,
      isAnimating: h,
      isEntrance: d,
      [xn]: j,
      [yn]: s
    }), oe = R && !Z ? bn(M === tt ? !0 : M, u[j % u.length], y.payload) : void 0, ie = oe == null ? Y : x(x({}, Y), oe);
    return /* @__PURE__ */ f.createElement(Me, Ae({
      key: "sector-".concat(y == null ? void 0 : y.startAngle, "-").concat(y == null ? void 0 : y.endAngle, "-").concat(y.midAngle, "-").concat(j),
      tabIndex: -1,
      className: "recharts-pie-sector"
    }, jn(w, y, j), {
      onMouseEnter: N(y, j),
      onMouseLeave: L(y, j),
      onClick: p(y, j)
    }), /* @__PURE__ */ f.createElement(An, {
      option: M,
      DefaultShape: tt,
      shapeProps: ie
    }));
  }));
}
function Ce(e) {
  return Be(e) && e !== 0;
}
function va(e) {
  var t, n = e.pieSettings, a = e.displayedData, i = e.cells, r = e.offset, s = n.cornerRadius, c = n.startAngle, h = n.endAngle, d = n.dataKey, u = n.nameKey, o = n.tooltipType, b = Math.abs(n.minAngle), A = ca(c, h), g = Math.abs(A), O = a.filter((F) => Ce(ge(F, d, 0))).length, m = O <= 1 ? 0 : (t = n.paddingAngle) !== null && t !== void 0 ? t : 0, w = a.findIndex((F) => Ce(ge(F, d, 0))), N = (g >= 360 ? O : O - 1) * m, L = a.reduce((F, R) => {
    var W = ge(R, d, 0);
    return F + (Be(W) ? W : 0);
  }, 0), p = b > 0 && L > 0 && a.some((F) => {
    var R = ge(F, d, 0), W = (Be(R) ? R : 0) / L;
    return Ce(R) && W * g < b;
  }), y = p ? b : 0, j = g - O * y - N, S;
  if (L > 0) {
    var I;
    S = a.map((F, R) => {
      var W, M = ge(F, d, 0), Z = ge(F, u, R), Y = sa(n, r, F), oe = (Be(M) ? M : 0) / L, ie, ue = x(x({}, F), i && i[R] && i[R].props), Pe = x({}, ue);
      delete Pe.id;
      var ke = Ve(ue), v = (W = ke.color) !== null && W !== void 0 ? W : n.fill, P = R > 0 && R === w, T = Ce(M) && !P;
      R ? ie = I.endAngle + Ge(A) * m * (T ? 1 : 0) : ie = c;
      var z = ie + Ge(A) * ((Ce(M) ? y : 0) + oe * j), _ = (ie + z) / 2, $ = (Y.innerRadius + Y.outerRadius) / 2, q = [{
        name: Z,
        value: M,
        payload: ue,
        dataKey: d,
        type: o,
        color: v,
        fill: v,
        graphicalItemId: n.id
      }], ee = Qe(Y.cx, Y.cy, $, _);
      return I = x(x(x(x(x({}, n.presentationProps), {}, {
        percent: oe,
        cornerRadius: typeof s == "string" ? parseFloat(s) : s,
        name: Z,
        tooltipPayload: q,
        midAngle: _,
        middleRadius: $,
        tooltipPosition: ee
      }, Pe), ke.fillObject == null ? void 0 : {
        fill: v
      }), Y), {}, {
        value: M,
        dataKey: d,
        startAngle: ie,
        endAngle: z,
        payload: ue,
        paddingAngle: T ? Ge(A) * m : 0
      }), I;
    });
  }
  return S;
}
function ga(e) {
  var t = e.showLabels, n = e.sectors, a = e.children, i = f.useMemo(() => !t || !n ? [] : n.map((r) => ({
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
  })), [n, t]);
  return /* @__PURE__ */ f.createElement(un, {
    value: t ? i : void 0
  }, a);
}
var ya = (e, t) => {
  if (e == null) return [];
  var n = [], a = e.find((r) => r.status !== "removed"), i = a ? a.next.startAngle : 0;
  return e.forEach((r, s) => {
    if (r.status !== "removed")
      if (r.status === "matched") {
        var c = s > 0 ? Xe(Je(r.prev, "paddingAngle", 0), Je(r.next, "paddingAngle", 0), t) : 0, h = Xe(r.prev.endAngle - r.prev.startAngle, r.next.endAngle - r.next.startAngle, t), d = x(x({}, r.next), {}, {
          startAngle: i + c,
          endAngle: i + h + c
        });
        n.push(d), i = d.endAngle;
      } else {
        var u = s > 0 ? Je(r.next, "paddingAngle", 0) : 0, o = Xe(0, r.next.endAngle - r.next.startAngle, t), b = x(x({}, r.next), {}, {
          startAngle: i + u,
          endAngle: i + o + u
        });
        n.push(b), i = b.endAngle;
      }
  }), n;
};
function xa(e) {
  var t, n, a, i, r = e.props, s = e.previousSectorsRef, c = e.id, h = e.graphicalItems, d = e.indexedActiveStyles, u = r.sectors, o = r.activeShape, b = r.inactiveShape, A = r.animationInterpolateFn, g = nn(h), O = an(r.onAnimationStart, r.onAnimationEnd), m = O.isAnimating, w = O.handleAnimationStart, N = O.handleAnimationEnd, L = rn();
  if (L == null) return null;
  var p = u[0];
  return /* @__PURE__ */ f.createElement(ln, {
    value: g
  }, /* @__PURE__ */ f.createElement(on, {
    value: sn
  }, /* @__PURE__ */ f.createElement(ga, {
    showLabels: !m,
    sectors: u
  }, /* @__PURE__ */ f.createElement(cn, {
    animationInput: r,
    animationIdPrefix: "recharts-pie-",
    items: u,
    previousItemsRef: s,
    isAnimationActive: r.isAnimationActive,
    animationBegin: r.animationBegin,
    animationDuration: r.animationDuration,
    animationEasing: r.animationEasing,
    onAnimationStart: w,
    onAnimationEnd: N,
    animationInterpolateFn: A,
    animationMatchBy: r.animationMatchBy,
    layout: L
  }, (y, j, S) => /* @__PURE__ */ f.createElement(Me, null, /* @__PURE__ */ f.createElement(pa, {
    sectors: y,
    activeShape: o,
    inactiveShape: b,
    allOtherPieProps: r,
    shape: r.shape,
    id: c,
    indexedActiveStyles: d,
    animationElapsedTime: j,
    isAnimating: m || j < 1,
    isEntrance: S
  }))), /* @__PURE__ */ f.createElement(ma, {
    showLabels: !m,
    sectors: u,
    props: r
  }), /* @__PURE__ */ f.createElement(dn, {
    cx: (t = p == null ? void 0 : p.cx) !== null && t !== void 0 ? t : 0,
    cy: (n = p == null ? void 0 : p.cy) !== null && n !== void 0 ? n : 0,
    innerRadius: (a = p == null ? void 0 : p.innerRadius) !== null && a !== void 0 ? a : 0,
    outerRadius: (i = p == null ? void 0 : p.outerRadius) !== null && i !== void 0 ? i : 0,
    startAngle: r.startAngle,
    endAngle: r.endAngle,
    clockWise: !1
  }, r.children))));
}
var ba = {
  animationBegin: 400,
  animationDuration: 1500,
  animationEasing: "ease",
  animationInterpolateFn: ya,
  animationMatchBy: Ut,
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
  shape: tt,
  startAngle: 0,
  stroke: "#fff",
  zIndex: St.area
};
function ja(e) {
  var t = e.id, n = e.graphicalItems, a = e.explicitStyleProps, i = e.pieFillObject, r = Ze(e, Zn), s = e.hide, c = e.className, h = e.rootTabIndex, d = Mt(), u = f.useMemo(() => wt(e.children, It), [e.children]), o = He(a), b = f.useMemo(() => n.map((p) => o ? Jt(p.active) : p.active), [n, o]), A = Fe((p) => Vn(p, t, u)), g = f.useRef(null), O = nt("recharts-pie", c);
  if (s || A == null)
    return g.current = null, /* @__PURE__ */ f.createElement(Me, {
      tabIndex: h,
      className: O
    });
  var m = A.map((p, y) => na(p, y, n, a)), w = m.map((p, y) => Tt(p.payload, y, i, d, o)), N = w.map((p, y) => p == null ? void 0 : Qt(ht(t, y))), L = n.length > 0;
  return /* @__PURE__ */ f.createElement(Rt, {
    zIndex: e.zIndex
  }, /* @__PURE__ */ f.createElement(ia, {
    dataKey: e.dataKey,
    nameKey: e.nameKey,
    sectors: m,
    stroke: L ? a.stroke : e.stroke,
    strokeWidth: L ? a.strokeWidth : e.strokeWidth,
    fill: L ? a.fill : e.fill,
    name: e.name,
    hide: e.hide,
    tooltipType: e.tooltipType,
    formatter: e.formatter,
    id: t,
    activeShape: e.activeShape
  }), /* @__PURE__ */ f.createElement(Me, {
    tabIndex: h,
    className: O
  }, w.some((p) => p != null) && /* @__PURE__ */ f.createElement("defs", null, w.map((p, y) => {
    var j;
    return p == null ? null : /* @__PURE__ */ f.createElement(
      en,
      {
        key: y,
        id: ht(t, y),
        fillObject: p,
        color: (j = m[y]) === null || j === void 0 ? void 0 : j.fill
      }
    );
  })), /* @__PURE__ */ f.createElement(xa, {
    props: x(x({}, r), {}, {
      sectors: m,
      sectorPaintFills: N
    }),
    previousSectorsRef: g,
    id: t,
    graphicalItems: n,
    indexedActiveStyles: b
  })));
}
function Aa(e) {
  var t = Ht(e.fill), n = t.color, a = t.fillObject, i = x(x({}, e), {}, {
    fill: n
  }), r = kt(i, ba), s = Zt((o) => ({
    graphicalItems: o.graphicalItems
  }), {}, void 0), c = {
    fill: i.fill,
    fillOpacity: i.fillOpacity,
    stroke: i.stroke,
    strokeOpacity: i.strokeOpacity,
    strokeWidth: i.strokeWidth,
    strokeDasharray: i.strokeDasharray
  }, h = r.id, d = Ze(r, Yn), u = Ot(d);
  return /* @__PURE__ */ f.createElement(Yt, {
    id: h,
    type: "pie"
  }, (o) => {
    var b, A;
    return /* @__PURE__ */ f.createElement(f.Fragment, null, /* @__PURE__ */ f.createElement(qt, {
      type: "pie",
      id: o,
      data: d.data,
      dataKey: d.dataKey,
      hide: d.hide,
      angleAxisId: 0,
      radiusAxisId: 0,
      name: d.name,
      nameKey: d.nameKey,
      tooltipType: d.tooltipType,
      legendType: d.legendType,
      fill: d.fill,
      cx: d.cx,
      cy: d.cy,
      startAngle: d.startAngle,
      endAngle: d.endAngle,
      paddingAngle: d.paddingAngle,
      minAngle: d.minAngle,
      innerRadius: d.innerRadius,
      outerRadius: d.outerRadius,
      cornerRadius: d.cornerRadius,
      presentationProps: u,
      maxRadius: r.maxRadius
    }), /* @__PURE__ */ f.createElement(aa, Ae({}, d, {
      id: o,
      graphicalItems: (b = ut(s == null ? void 0 : s.graphicalItems)) !== null && b !== void 0 ? b : [],
      explicitStyleProps: c,
      pieFillObject: a
    })), /* @__PURE__ */ f.createElement(ja, Ae({}, d, {
      id: o,
      graphicalItems: (A = ut(s == null ? void 0 : s.graphicalItems)) !== null && A !== void 0 ? A : [],
      explicitStyleProps: c,
      pieFillObject: a
    })));
  });
}
var Ie = Aa;
Ie.displayName = "Pie";
function yt(e, t) {
  var n = Object.keys(e);
  if (Object.getOwnPropertySymbols) {
    var a = Object.getOwnPropertySymbols(e);
    t && (a = a.filter(function(i) {
      return Object.getOwnPropertyDescriptor(e, i).enumerable;
    })), n.push.apply(n, a);
  }
  return n;
}
function xt(e) {
  for (var t = 1; t < arguments.length; t++) {
    var n = arguments[t] != null ? arguments[t] : {};
    t % 2 ? yt(Object(n), !0).forEach(function(a) {
      Pa(e, a, n[a]);
    }) : Object.getOwnPropertyDescriptors ? Object.defineProperties(e, Object.getOwnPropertyDescriptors(n)) : yt(Object(n)).forEach(function(a) {
      Object.defineProperty(e, a, Object.getOwnPropertyDescriptor(n, a));
    });
  }
  return e;
}
function Pa(e, t, n) {
  return (t = ka(t)) in e ? Object.defineProperty(e, t, { value: n, enumerable: !0, configurable: !0, writable: !0 }) : e[t] = n, e;
}
function ka(e) {
  var t = Sa(e, "string");
  return typeof t == "symbol" ? t : t + "";
}
function Sa(e, t) {
  if (typeof e != "object" || !e) return e;
  var n = e[Symbol.toPrimitive];
  if (n !== void 0) {
    var a = n.call(e, t);
    if (typeof a != "object") return a;
    throw new TypeError("@@toPrimitive must return a primitive value.");
  }
  return (t === "string" ? String : Number)(e);
}
var Ea = ["item"], Oa = xt(xt({}, zn), {}, {
  layout: "centric",
  startAngle: 0,
  endAngle: 360
}), Ft = /* @__PURE__ */ f.forwardRef((e, t) => {
  var n = kt(e, Oa);
  return /* @__PURE__ */ f.createElement(Fn, {
    chartName: "PieChart",
    defaultTooltipEventType: "item",
    validateTooltipEventTypes: Ea,
    tooltipPayloadSearcher: Rn,
    categoricalChartProps: n,
    ref: t
  });
});
const bt = (e) => e > 0 && e < 0.01 ? "<1%" : Math.round(e * 100) + "%", We = Math.PI / 180;
let Le;
function ve(e, t, n, a) {
  return Le === void 0 && (Le = typeof document > "u" ? null : document.createElement("canvas").getContext("2d")), Le ? (Le.font = `${n} ${t}px ${a}`, Le.measureText(e).width) : e.length * t * 0.6;
}
function zt(e, t, n) {
  const a = e.map((r) => ({
    ...r,
    option: 0,
    text: r.options[0],
    dropped: !1,
    stuck: !1,
    split: !1
  })), i = (r) => {
    const s = r.split(" ");
    let c = 1;
    for (let h = 1; h < s.length; h++) {
      const d = s.slice(0, h).join(" ").length, u = s.slice(0, c).join(" ").length;
      Math.abs(r.length - 2 * d) < Math.abs(r.length - 2 * u) && (c = h);
    }
    return [s.slice(0, c).join(" "), s.slice(c).join(" ")];
  };
  for (let r = 0; r < 80; r++) {
    const s = a.filter((u) => !u.dropped), c = s.map((u) => u.size * 1.18);
    let h = -c.reduce((u, o) => u + o, 0) / 2, d = !1;
    for (let u = 0; u < s.length; u++) {
      const o = s[u], b = h + c[u], A = Math.max(Math.abs(h), Math.abs(b));
      if (h = b, o.stuck)
        continue;
      const g = A < t ? 2 * Math.sqrt(t * t - A * A) : 0;
      if (ve(o.text, o.size, o.weight ?? 400, n) <= g)
        continue;
      d = !0;
      const O = [...s].reverse().find((m) => m.optional);
      if (o.option < o.options.length - 1)
        o.text = o.options[++o.option];
      else if (o.size > o.min)
        o.size -= 1;
      else if (O && O !== o)
        O.dropped = !0;
      else if (o.ellipsis && !o.split && o.text.includes(" ")) {
        const m = i(o.text).map((w) => ({
          ...o,
          options: [w],
          text: w,
          split: !0
        }));
        a.splice(a.indexOf(o), 1, ...m);
      } else o.ellipsis && o.text.length > 3 ? o.text = o.text.slice(0, -2).trimEnd() + "…" : o.optional ? o.dropped = !0 : o.stuck = !0;
      break;
    }
    if (!d)
      break;
  }
  return a.filter((r) => !r.dropped).map((r) => ({
    text: r.text,
    size: r.size,
    color: r.color,
    weight: r.weight ?? 400
  }));
}
function wa(e, t, n) {
  const a = e.filter((o) => o.value > 0), i = a.filter((o) => o.name !== n).sort((o, b) => b.value - o.value), r = a.filter((o) => o.name === n), s = r.length > 0 || t > 0 && i.length > t, c = t > 0 ? s ? t - 1 : t : i.length, h = i.slice(0, Math.max(c, 1)), d = [...i.slice(Math.max(c, 1)), ...r], u = d.reduce((o, b) => o + b.value, 0);
  return {
    kept: h,
    other: u > 0 ? { name: n, value: u, members: d.map((o) => o.name) } : void 0
  };
}
const $t = "color-mix(in oklch, var(--data-gray, #8A959D) 24%, transparent)", Ia = "color-mix(in oklch, var(--data-gray, #8A959D) 70%, transparent)";
function Kt(e, t, n, a, i) {
  const { kept: r, other: s } = wa(e, t, n), c = Math.max(r.length - 1, 1), h = a === "track" ? $t : Ia;
  return [
    ...r.map((d, u) => {
      const o = i === "shades" ? `color-mix(in oklch, ${r[0].color} ${Math.round(100 - u / c * 55)}%, transparent)` : d.color;
      return { ...d, fill: o, stroke: d.strokeColor ?? "none" };
    }),
    ...s ? [{ ...s, color: h, fill: h, stroke: "none" }] : []
  ];
}
function Ma(e, t) {
  const n = e.reduce((c, h) => c + h, 0), a = e.map((c) => c / n * t), i = a.map((c) => Math.max(1, Math.floor(c)));
  let r = t - i.reduce((c, h) => c + h, 0);
  const s = a.map((c, h) => ({ i: h, rest: c - Math.floor(c) })).sort((c, h) => h.rest - c.rest);
  for (let c = 0; r > 0; c = (c + 1) % s.length, r--)
    i[s[c].i]++;
  for (let c = 0; r < 0 && c < 1e3; c++) {
    const h = i.indexOf(Math.max(...i));
    i[h]--, r++;
  }
  return i;
}
function za({ data: e, title: t, height: n, motion: a, tooltip: i, legendPosition: r, chartTheme: s, cornerRadius: c = 0, outerRadius: h = 85, sweep: d = 360, minAngle: u = 0, labels: o = !1, labelLine: b = !0, centerX: A = 50, centerY: g = 50, clockwise: O = !0, borderWidth: m = 1, hole: w = 54, gap: N = 3, startAngle: L = 90, maxSlices: p = 5, otherLabel: y = "Прочее", other: j = "gray", unit: S = "", center: I = !1, centerCaption: F, readout: R = !1, cells: W = 0, tone: M = "categorical", sliceGradient: Z = !1, outsideLabels: Y = !1, layout: oe = "legend", thickness: ie = 16, spacing: ue = 4, action: Pe, period: ke, shareOf: v = "от итога" }) {
  var ot;
  const P = "pie" + f.useId().replace(/[^a-zA-Z0-9]/g, ""), [T, z] = f.useState(null), _ = f.useRef(null), [$, q] = f.useState(0);
  f.useEffect(() => {
    const D = _.current;
    if (!D)
      return;
    const K = new ResizeObserver(([V]) => q(V.contentRect.width));
    return K.observe(D), () => K.disconnect();
  }, [e.some((D) => D.value > 0)]);
  const ee = $ > 0 && $ < 360, ne = Y && !ee, ae = f.useRef(void 0);
  f.useEffect(() => () => clearTimeout(ae.current), []);
  const E = "transparent", C = ((ot = s == null ? void 0 : s.typography) == null ? void 0 : ot.color) ?? "currentColor", B = `color-mix(in oklch, ${C} 58%, transparent)`, se = $t, { rows: U, tiles: le, overlay: re } = f.useMemo(() => {
    const D = Kt(e, p, y, j, M), K = W > 0 && D.length ? Ma(D.map((H) => H.value), W) : [], V = K.flatMap((H, X) => Array(H).fill(X)).map((H, X) => ({
      name: D[H].name,
      value: 1,
      fill: D[H].fill,
      stroke: "none",
      owner: H,
      key: X
    })), te = K.map((H, X) => ({
      name: D[X].name,
      value: H,
      fill: "transparent"
    }));
    return { rows: D, tiles: V, overlay: te };
  }, [e, p, y, j, M, W]), he = U.reduce((D, K) => D + K.value, 0);
  if (oe !== "legend")
    return l.jsx(Da, { layout: oe, data: e, title: t, height: n ?? 186, motion: a, cornerRadius: c, maxSlices: p, otherLabel: y, other: j, unit: S, tone: M, thickness: ie, spacing: ue, action: Pe, period: ke, shareOf: v });
  if (!U.length)
    return l.jsx("div", { role: "status", style: { display: "grid", placeItems: "center", height: n ?? 320 }, children: "Нет данных для отображения" });
  const fe = {
    onMouseEnter: (D, K) => {
      clearTimeout(ae.current), z(K);
    },
    onMouseLeave: () => {
      clearTimeout(ae.current), ae.current = setTimeout(() => z(null), 90);
    }
  }, me = (D) => R && T !== null && T !== D ? 0.32 : 1, Se = (D) => function(V, te) {
    const H = Number(te ?? 0), X = D(V, H), J = U[X], pe = (V.innerRadius + V.outerRadius) / 2, Oe = (Te) => ({
      x: V.cx + pe * Math.cos(-Te * We),
      y: V.cy + pe * Math.sin(-Te * We)
    }), ye = Oe(V.startAngle), xe = Oe(V.endAngle), de = Z && !!J && J.fill !== se, G = `${P}-g${H}`, { key: ce, ...qe } = V;
    return l.jsxs("g", { style: {
      opacity: me(X),
      transition: "opacity 160ms ease-out"
    }, children: [de && l.jsx("defs", { children: l.jsxs("linearGradient", { id: G, gradientUnits: "userSpaceOnUse", x1: ye.x, y1: ye.y, x2: xe.x, y2: xe.y, children: [l.jsx("stop", { offset: "0%", stopColor: `color-mix(in oklch, ${J.fill} 55%, ${E})` }), l.jsx("stop", { offset: "100%", stopColor: J.fill })] }) }), l.jsx(Et, { ...qe, fill: de ? `url(#${G})` : V.fill })] });
  }, Ee = ({ viewBox: D }) => {
    const K = D;
    if (!K || K.cx == null || K.cy == null)
      return null;
    const V = ne ? $e(K.cx, K.cy, K.outerRadius ?? 0) : null, te = K.innerRadius ?? 0;
    if (te < 26)
      return l.jsx("g", { children: V });
    const H = Math.round(Math.min(Math.max(te * 0.44, 15), 40)), X = Math.round(Math.min(Math.max(te * 0.17, 10), 14)), J = R && T !== null ? U[T] : void 0, pe = J ? [
      {
        options: [bt(J.value / he)],
        size: H,
        min: 13,
        color: C,
        weight: 600
      },
      { options: [J.name], size: X, min: 10, color: C, ellipsis: !0 },
      {
        options: S ? [Dn(Q(J.value), S), Q(J.value)] : [Q(J.value)],
        size: X,
        min: 10,
        color: B,
        optional: !0
      }
    ] : I ? [
      { options: [Q(he)], size: H, min: 13, color: C, weight: 600 },
      {
        options: F ? [F] : S ? [S + ", всего", S] : ["Всего"],
        size: X,
        min: 10,
        color: B,
        optional: !0
      }
    ] : [];
    if (!pe.length)
      return l.jsx("g", { children: V });
    const Oe = _.current ? getComputedStyle(_.current).fontFamily : "sans-serif", ye = zt(pe, te - 6, Oe), xe = ye.map((G) => G.size * 1.18);
    let de = K.cy - xe.reduce((G, ce) => G + ce, 0) / 2;
    return l.jsxs("g", { style: { pointerEvents: "none" }, children: [V, l.jsx("text", { textAnchor: "middle", style: { fontVariantNumeric: "tabular-nums" }, children: ye.map((G, ce) => (de += xe[ce], l.jsx("tspan", { x: K.cx, y: de - G.size * 0.22, style: {
      fontSize: G.size,
      fontWeight: G.weight,
      fill: G.color
    }, children: G.text }, ce))) })] });
  }, $e = (D, K, V) => {
    const te = W > 0 ? re.map((G) => G.value) : U.map((G) => G.value), H = W > 0 ? 0 : N, X = L + (O ? -d : d), J = Math.sign(X - L) * Math.min(Math.abs(X - L), 360), pe = Math.sign(J), Oe = te.reduce((G, ce) => G + ce, 0), ye = (Math.abs(J) >= 360 ? te.length : te.length - 1) * H, xe = Math.abs(J) - te.length * (W > 0 ? 0 : u) - ye;
    let de = L;
    return te.map((G, ce) => {
      const qe = (W > 0 ? 0 : u) + G / Oe * xe, Te = de + pe * qe, st = (de + Te) / 2;
      de = Te + pe * H;
      const Re = U[ce], ct = Re.value / he;
      if (ct < 0.05)
        return null;
      const dt = V + 10, Ke = D + dt * Math.cos(-st * We), _t = K + dt * Math.sin(-st * We), Bt = Ke >= D;
      return l.jsxs("text", { x: Ke, y: _t, textAnchor: Bt ? "start" : "end", style: {
        fontSize: 12,
        opacity: me(ce),
        transition: "opacity 160ms ease-out"
      }, children: [l.jsx("tspan", { x: Ke, dy: "-0.2em", style: { fill: C }, children: Re.name }), l.jsx("tspan", { x: Ke, dy: "1.25em", style: {
        fill: Re.fill === se ? B : Re.color,
        fontWeight: 600
      }, children: bt(ct) })] }, Re.name);
    });
  }, it = Y && ee ? Math.min(92 / h, 1.4) : 1, Ye = {
    outerRadius: `${Math.round(h * it)}%`,
    innerRadius: `${Math.round(w * it)}%`,
    cx: `${A}%`,
    cy: `${g}%`,
    startAngle: L,
    endAngle: L + (O ? -d : d)
  }, lt = (I || R || ne) && l.jsx(Ct, { position: "center", content: Ee }), Nt = ne ? void 0 : Y || ee && (r === "left" || r === "right") ? "bottom" : r;
  return l.jsx("div", { ref: _, style: { width: "100%", minWidth: 0 }, onMouseLeave: () => {
    clearTimeout(ae.current), z(null);
  }, children: l.jsx(Cn, { legendPosition: Nt, legendItems: U.map((D) => ({
    label: D.name,
    color: D.fill,
    shape: "square"
  })), title: t, height: n, chartTheme: s, children: l.jsxs(Ft, { children: [W > 0 ? l.jsxs(l.Fragment, { children: [l.jsx(Ie, { data: le, nameKey: "name", dataKey: "value", ...Ye, cornerRadius: c, paddingAngle: N, stroke: "none", tooltipType: "none", legendType: "none", rootTabIndex: -1, shape: Se((D) => D.payload.owner), ...et(a) }), l.jsx(Ie, { data: re, nameKey: "name", dataKey: "value", ...Ye, paddingAngle: 0, stroke: "none", tooltipType: "none", legendType: "none", isAnimationActive: !1, label: !1, labelLine: !1, ...fe, children: lt })] }) : l.jsx(Ie, { data: U, nameKey: "name", dataKey: "value", ...Ye, cornerRadius: c, minAngle: u, strokeWidth: m, label: ne ? !1 : o, labelLine: !ne && o && b, paddingAngle: N, stroke: "none", shape: Se((D, K) => K), ...fe, ...et(a), children: lt }), l.jsx(Ln, { options: i, motionEnabled: (a == null ? void 0 : a.enabled) !== !1, categoryKey: "name" })] }) }) });
}
const k = {
  ink: "var(--text-primary, #13181BF5)",
  secondary: "var(--text-secondary, #485056B0)",
  tertiary: "var(--text-tertiary, #707C847A)",
  accentText: "var(--text-accent, #0B7ECB)",
  accent: "var(--data-blue, #199AF0)",
  track: "var(--surface-transparent-secondary, #ADB9C238)",
  tip: "var(--surface-solid-default, #060A0C)",
  tipText: "var(--inverse-text-primary, #F2F5F8F5)"
}, Ta = " ";
function Ra(e) {
  const t = e.reduce((r, s) => r + s, 0), n = e.map((r) => t > 0 ? r / t * 100 : 0), a = n.map(Math.floor);
  let i = 100 - a.reduce((r, s) => r + s, 0);
  return n.map((r, s) => ({ i: s, rest: r - Math.floor(r) })).sort((r, s) => s.rest - r.rest).forEach(({ i: r }) => {
    i > 0 && t > 0 && (a[r]++, i--);
  }), a;
}
const we = (e, t, n) => Math.max(t, Math.min(n, e)), be = (e, t) => we(e, 3, t * 0.42), je = (e = !1) => ({
  color: k.secondary,
  fontSize: e ? 12 : 14,
  lineHeight: e ? "16px" : "18px"
}), Ne = {
  overflow: "hidden",
  textOverflow: "ellipsis",
  whiteSpace: "nowrap",
  minWidth: 0
};
function jt({ value: e, size: t }) {
  return l.jsx("div", { style: {
    fontSize: t,
    lineHeight: `${t + 4}px`,
    letterSpacing: "-0.02em",
    whiteSpace: "nowrap",
    color: k.ink
  }, children: e });
}
function At({ value: e, unit: t, size: n }) {
  return l.jsxs("div", { style: {
    fontSize: n,
    lineHeight: `${n + 6}px`,
    letterSpacing: "-0.02em",
    whiteSpace: "nowrap",
    color: k.ink
  }, children: [e, t && l.jsx("span", { style: {
    marginLeft: t === "%" ? 0 : 5,
    fontSize: 14,
    lineHeight: 1,
    letterSpacing: 0,
    color: k.secondary
  }, children: t })] });
}
const De = ({ children: e }) => e ? l.jsx("div", { style: { position: "absolute", right: 0, bottom: 0 }, children: e }) : null;
function Ca(e, t, n, a) {
  const i = (90 - a) * We, r = Math.sin(i), s = Math.cos(i), c = r > 0.3 ? "start" : r < -0.3 ? "end" : "middle";
  return { x: e + n * r, y: t - n * s - s * 3, anchor: c };
}
const _e = (e, t) => ({
  onMouseEnter: () => e.enter(t),
  onMouseLeave: e.leave,
  onClick: () => e.pick(t)
});
function La({ size: e, r: t, th: n, values: a, fills: i, spacing: r, cornerRadius: s, motion: c, center: h, label: d, family: u, on: o }) {
  const [b, A] = f.useState(!1), g = a.length, O = t - n, m = g > 1 ? r / (t - n / 2) * 180 / Math.PI : 0, w = a.reduce((S, I) => S + I, 0), N = 360 - g * m, L = a.map((S, I) => ({ key: I, value: S, fill: i[I] })), p = a.map((S, I) => ({ key: I, value: S / w * N + m })), y = et(c), j = ({ viewBox: S }) => {
    const I = S;
    if (!h || !I || I.cx == null || I.cy == null)
      return null;
    const F = zt(h, (I.innerRadius ?? 0) - 4, u), R = F.map((M) => M.size * 1.18);
    let W = I.cy - R.reduce((M, Z) => M + Z, 0) / 2;
    return l.jsx("text", { textAnchor: "middle", style: { pointerEvents: "none", fontVariantNumeric: "tabular-nums" }, children: F.map((M, Z) => (W += R[Z], l.jsx("tspan", { x: I.cx, y: W - M.size * 0.22, style: {
      fontSize: M.size,
      fontWeight: M.weight,
      fill: M.color,
      letterSpacing: M.size >= 24 ? "-0.02em" : void 0
    }, children: M.text }, Z))) });
  };
  return l.jsx("div", { style: { width: e, height: e, flex: "none", position: "relative", zIndex: 1 }, children: l.jsxs(Ft, { width: e, height: e, margin: { top: 0, right: 0, bottom: 0, left: 0 }, children: [l.jsx(Ie, { data: L, dataKey: "value", nameKey: "key", cx: e / 2, cy: e / 2, innerRadius: O, outerRadius: t, startAngle: 90 - m / 2, endAngle: 90 - m / 2 - 360, paddingAngle: m, cornerRadius: Math.min(s, n / 2), stroke: "none", label: d ?? !1, labelLine: !1, tooltipType: "none", legendType: "none", rootTabIndex: -1, ...y, isAnimationActive: b ? !1 : y.isAnimationActive, onAnimationEnd: () => A(!0), children: h && l.jsx(Ct, { position: "center", content: j }) }), l.jsx(Ie, { data: p, dataKey: "value", nameKey: "key", cx: e / 2, cy: e / 2, innerRadius: Math.max(1, O - 3), outerRadius: t + 3, startAngle: 90, endAngle: -270, paddingAngle: 0, fill: "transparent", stroke: "none", label: !1, labelLine: !1, tooltipType: "none", legendType: "none", rootTabIndex: -1, isAnimationActive: !1, style: { cursor: "pointer" }, onMouseEnter: (S, I) => o.enter(I), onMouseLeave: o.leave, onClick: (S, I) => o.pick(I) })] }) });
}
function Da(e) {
  const t = f.useRef(null), [n, a] = f.useState(0), [i, r] = f.useState("sans-serif");
  f.useEffect(() => {
    const v = t.current;
    if (!v)
      return;
    r(getComputedStyle(v).fontFamily);
    const P = new ResizeObserver(([T]) => a(T.contentRect.width));
    return P.observe(v), () => P.disconnect();
  }, []);
  const [s, c] = f.useState(null), [h, d] = f.useState(null), u = f.useRef(void 0);
  f.useEffect(() => () => clearTimeout(u.current), []);
  const { layout: o, height: b } = e, A = n, g = A < 360, O = g && (o === "total" || o === "list") ? Math.min(e.maxSlices > 0 ? e.maxSlices : 5, 5) : e.maxSlices, m = f.useMemo(() => Kt(e.data, O, e.otherLabel, e.other, e.tone), [e.data, O, e.otherLabel, e.other, e.tone]), w = m.map((v) => v.value), N = w.reduce((v, P) => v + P, 0), L = Ra(w), p = (v) => L[v] === 0 && w[v] > 0 ? "<1%" : L[v] + "%", y = o === "focus" || o === "total" ? 0 : null;
  let j = s ?? h ?? y;
  j !== null && j >= m.length && (j = y);
  const S = j ?? 0, I = m.map((v, P) => e.tone === "focus" ? P === S ? k.accent : k.track : e.tone === "soft" && j !== null && P !== j ? `color-mix(in oklch, ${v.fill} 34%, transparent)` : v.fill), F = {
    enter: (v) => {
      clearTimeout(u.current), c(v);
    },
    leave: () => {
      clearTimeout(u.current), u.current = setTimeout(() => c(null), 90);
    },
    pick: (v) => d((P) => P === v ? null : v)
  }, R = (v, P, T, z = {}) => l.jsx(La, { size: v, r: P, th: T, values: w, fills: I, spacing: e.spacing, cornerRadius: e.cornerRadius, motion: e.motion, family: i, on: F, ...z }), W = (v) => [
    { options: ["Всего"], size: 12, min: 10, color: k.secondary, optional: !0 },
    { options: [Q(N)], size: v, min: 14, color: k.ink },
    ...e.unit ? [{ options: [e.unit], size: 12, min: 10, color: k.secondary, optional: !0 }] : []
  ], M = (v) => l.jsx("i", { style: {
    width: 8,
    height: 8,
    borderRadius: "50%",
    flex: "none",
    background: I[v]
  } }), Z = (v, P) => m.map((T, z) => {
    const _ = z === j;
    return l.jsxs("div", { ..._e(F, z), style: {
      display: "flex",
      alignItems: "center",
      gap: 8,
      height: P,
      padding: "0 6px",
      borderRadius: 8,
      background: _ ? k.track : void 0,
      cursor: "pointer"
    }, children: [l.jsx("i", { style: {
      width: 10,
      height: 10,
      borderRadius: 4,
      flex: "none",
      background: I[z]
    } }), l.jsx("span", { style: {
      ...Ne,
      flex: 1,
      fontSize: 12,
      color: k.ink,
      fontWeight: _ ? 600 : void 0
    }, children: T.name }), l.jsx("b", { style: { fontSize: 12, fontWeight: 600, color: k.ink }, children: p(z) }), v && l.jsx("span", { style: {
      fontSize: 12,
      color: k.secondary,
      minWidth: 30,
      textAlign: "right"
    }, children: Q(T.value) })] }, T.name);
  }), Y = (v, P) => {
    let T = 0, z = 1;
    const _ = [];
    for (let $ = 0; $ < m.length; $++) {
      if ($ === j)
        continue;
      const q = ve(m[$].name + " ", 12, 400, i) + ve(p($), 12, 600, i) + 12;
      if (!(q > v)) {
        if (T + q > v) {
          if (z >= P)
            break;
          z += 1, T = 0;
        }
        T += q, _.push($);
      }
    }
    return l.jsx("div", { style: {
      display: "flex",
      flexWrap: "wrap",
      gap: "0 12px",
      fontSize: 12,
      lineHeight: "16px",
      color: k.tertiary
    }, children: _.map(($) => l.jsxs("span", { style: { whiteSpace: "nowrap" }, children: [m[$].name, " ", l.jsx("b", { style: { fontWeight: 600, color: k.secondary }, children: p($) })] }, m[$].name)) });
  }, oe = () => {
    const v = b, P = v / 2 - 24, T = be(e.thickness, P), z = g ? 4 : 3, _ = (E) => {
      const C = E.index ?? 0, B = Ca(Number(E.cx), Number(E.cy), P + 7, Number(E.midAngle));
      if (C === j) {
        const se = m[C].name, U = p(C), le = ve(se, 12, 400, i) + 6 + ve(U, 12, 600, i) + 16, re = 24, { x: he, y: fe } = $(B, le, re, Number(E.cx), Number(E.cy), P - T);
        return l.jsxs("g", { style: { pointerEvents: "none" }, children: [l.jsx("rect", { x: he, y: fe, width: le, height: re, rx: 8, style: { fill: k.tip } }), l.jsxs("text", { x: he + 8, y: fe + 16, style: { fontSize: 12, fill: k.tipText }, children: [se, l.jsx("tspan", { dx: 6, style: { fontWeight: 600 }, children: U })] })] });
      }
      return L[C] < z ? l.jsx("g", {}) : l.jsx("text", { x: B.x, y: B.y, textAnchor: B.anchor, dominantBaseline: "central", style: { fontSize: 12, fill: k.secondary, pointerEvents: "none" }, children: p(C) });
    }, $ = (E, C, B, se, U, le) => {
      const re = E.anchor === "start" ? E.x - 4 : E.anchor === "end" ? E.x - C + 4 : E.x - C / 2, he = (Ee, $e) => Math.hypot(we(se, Ee, Ee + C) - se, we(U, $e, $e + B) - U) < le + 2, fe = (Ee) => g ? Ee + B > b - 40 ? A - 40 : A : v + 12;
      let me = we(E.y - B / 2, 0, b - B), Se = we(re, 0, fe(me) - C);
      return he(Se, me) && (me = E.y < U ? 0 : b - B, Se = we(re, 0, fe(me) - C)), { x: Se, y: me };
    }, q = 2 * (P - T), ee = R(v, P, T, {
      center: W(q >= 100 ? 32 : 24),
      label: _
    });
    if (g)
      return l.jsxs(l.Fragment, { children: [ee, l.jsx(De, { children: e.action })] });
    const ne = m.length * 20, ae = Math.max(0, Math.min((b - ne) / 2, b - 36 - ne));
    return l.jsxs("div", { style: { display: "flex", gap: 16, height: "100%" }, children: [ee, l.jsx("div", { style: { flex: 1, minWidth: 0, paddingTop: ae }, children: Z(!1, 20) }), l.jsx(De, { children: e.action })] });
  }, ie = () => {
    const v = m[S];
    if (g) {
      const q = be(e.thickness, 49);
      return l.jsxs("div", { style: { display: "flex", flexDirection: "column", height: "100%" }, children: [l.jsxs("div", { style: { display: "flex", gap: 14 }, children: [R(108, 49, q, {
        center: [
          {
            options: [p(S)],
            size: 2 * (49 - q) >= 56 ? 20 : 16,
            min: 12,
            color: k.accentText,
            weight: 600
          }
        ]
      }), l.jsxs("div", { style: {
        flex: 1,
        minWidth: 0,
        display: "flex",
        flexDirection: "column",
        justifyContent: "center",
        gap: 2
      }, children: [l.jsx("div", { style: {
        ...je(),
        overflow: "hidden",
        display: "-webkit-box",
        WebkitLineClamp: 2,
        WebkitBoxOrient: "vertical",
        overflowWrap: "anywhere"
      }, children: v.name }), l.jsx(jt, { value: Q(v.value), size: 32 }), l.jsx("div", { style: je(!0), children: e.unit })] })] }), l.jsx("div", { style: { flex: 1 } }), l.jsxs("div", { style: {
        display: "flex",
        alignItems: "flex-end",
        justifyContent: "space-between",
        gap: 8
      }, children: [l.jsx("div", { style: { minWidth: 0, flex: 1 }, children: Y(A - 44, 2) }), e.action] })] });
    }
    const P = b, T = P / 2 - 5, z = be(e.thickness * 1.25, T);
    return l.jsxs("div", { style: { display: "flex", gap: 24, height: "100%" }, children: [R(P, T, z, { center: W(2 * (T - z) >= 100 ? 32 : 24) }), l.jsxs("div", { style: {
      flex: 1,
      minWidth: 0,
      display: "flex",
      flexDirection: "column",
      justifyContent: "center",
      gap: 2,
      position: "relative"
    }, children: [l.jsx("div", { style: { ...je(), ...Ne }, children: v.name }), l.jsx(At, { value: Q(v.value), unit: e.unit, size: 40 }), l.jsxs("div", { style: je(), children: [l.jsx("span", { style: { color: k.accentText, fontWeight: 600 }, children: p(S) }), " ", e.shareOf] }), l.jsx("div", { style: { minWidth: 0, margin: "10px 40px 0 0" }, children: Y(A - P - 24 - 48, 4) }), l.jsx(De, { children: e.action })] })] });
  }, ue = () => {
    const v = (E) => l.jsxs("div", { style: {
      display: "flex",
      alignItems: "flex-start",
      justifyContent: "space-between",
      gap: 8
    }, children: [l.jsxs("div", { style: { minWidth: 0 }, children: [l.jsx("div", { style: je(!0), children: g || !e.period ? "Всего" : `Всего за${Ta}${e.period}` }), l.jsx(At, { value: Q(N), unit: e.unit, size: E })] }), e.action] }), P = (E) => l.jsx("span", { style: {
      ...Ne,
      fontSize: 12,
      color: E === j ? k.ink : k.secondary,
      fontWeight: E === j && !g && m.length <= 5 ? 600 : void 0
    }, children: m[E].name }), T = (E) => ({
      options: [p(S)],
      size: E,
      min: 10,
      color: k.accentText,
      weight: 600
    });
    if (g) {
      const B = be(e.thickness * 0.8, 37), se = Math.max(...m.map((le) => ve(Q(le.value), 14, 600, i))) + 2, U = Math.min(19, Math.floor((b - 54 - 10) / m.length));
      return l.jsxs(l.Fragment, { children: [v(32), l.jsxs("div", { style: { display: "flex", gap: 10, alignItems: "center", marginTop: 10 }, children: [R(80, 37, B, { center: [T(2 * (37 - B) >= 52 ? 18 : 14)] }), l.jsx("div", { style: { flex: 1, minWidth: 0 }, children: m.map((le, re) => l.jsxs("div", { ..._e(F, re), style: {
        display: "flex",
        alignItems: "center",
        gap: 6,
        height: U,
        minWidth: 0,
        cursor: "pointer"
      }, children: [M(re), l.jsx("b", { style: {
        fontSize: 14,
        fontWeight: 600,
        flex: "none",
        width: se,
        textAlign: "right",
        color: k.ink
      }, children: Q(le.value) }), P(re)] }, le.name)) })] })] });
    }
    const z = b, _ = z / 2 - 5, $ = be(e.thickness * 1.25, _), q = 2 * (_ - $), ee = m.length > 5, ne = Math.max(...m.map((E) => ve(Q(E.value), 14, 600, i))) + 2, ae = (E, C) => l.jsxs("div", { ..._e(F, C), style: {
      display: "flex",
      alignItems: "center",
      gap: ee ? 4 : 6,
      height: 20,
      minWidth: 0,
      cursor: "pointer"
    }, children: [M(C), l.jsx("span", { style: { flex: 1, minWidth: 0, display: "flex" }, children: P(C) }), !ee && l.jsx("span", { style: {
      fontSize: 12,
      color: k.secondary,
      width: 34,
      textAlign: "right",
      flex: "none"
    }, children: p(C) }), l.jsx("b", { style: {
      fontSize: 14,
      fontWeight: 600,
      width: Math.max(ne, ee ? 0 : 30),
      textAlign: "right",
      flex: "none",
      color: k.ink
    }, children: Q(E.value) })] }, E.name);
    return l.jsxs("div", { style: { display: "flex", gap: 24, height: "100%" }, children: [R(z, _, $, {
      center: [
        T(q >= 110 ? 32 : 24),
        {
          options: [m[S].name],
          size: 12,
          min: 10,
          color: k.secondary,
          ellipsis: !0,
          optional: !0
        }
      ]
    }), l.jsxs("div", { style: {
      flex: 1,
      minWidth: 0,
      display: "flex",
      flexDirection: "column",
      justifyContent: "center"
    }, children: [v(40), l.jsx("div", { style: { marginTop: 10 }, children: ee ? l.jsx("div", { style: {
      display: "grid",
      gridTemplateColumns: "1fr 1fr",
      gridAutoFlow: "column",
      gridTemplateRows: `repeat(${Math.ceil(m.length / 2)}, 20px)`,
      gap: "0 12px"
    }, children: m.map(ae) }) : m.map(ae) })] })] });
  }, Pe = () => {
    if (g) {
      const ne = be(e.thickness * 0.75, 36), ae = Math.max(...m.map((E, C) => ve(p(C), 14, 600, i))) + 2;
      return l.jsxs(l.Fragment, { children: [l.jsxs("div", { style: { display: "flex", gap: 16, alignItems: "center" }, children: [R(80, 36, ne, { spacing: Math.min(e.spacing, 3) }), l.jsxs("div", { style: { minWidth: 0 }, children: [l.jsx("div", { style: je(!0), children: "Всего" }), l.jsx(jt, { value: Q(N), size: 32 }), l.jsx("div", { style: je(!0), children: e.unit })] })] }), l.jsx("div", { style: { marginTop: 6, paddingLeft: 6 }, children: m.map((E, C) => {
        const B = C === j;
        return l.jsxs("div", { ..._e(F, C), style: {
          display: "flex",
          alignItems: "center",
          gap: 6,
          height: 20,
          width: "max-content",
          maxWidth: "100%",
          padding: "0 8px 0 6px",
          marginLeft: -6,
          borderRadius: 8,
          background: B ? k.track : void 0,
          cursor: "pointer"
        }, children: [M(C), l.jsx("b", { style: {
          fontSize: 14,
          fontWeight: 600,
          width: ae,
          textAlign: "right",
          flex: "none",
          color: k.ink
        }, children: p(C) }), l.jsx("span", { style: {
          ...Ne,
          fontSize: 12,
          color: B ? k.ink : k.secondary
        }, children: E.name })] }, E.name);
      }) }), l.jsx(De, { children: e.action })] });
    }
    const v = b, P = v / 2 - 4, T = be(e.thickness * 1.25, P), z = j === null ? W(32) : [
      {
        options: [m[j].name],
        size: 12,
        min: 10,
        color: k.secondary,
        ellipsis: !0
      },
      { options: [Q(m[j].value)], size: 32, min: 14, color: k.ink },
      {
        options: [p(j)],
        size: 12,
        min: 10,
        color: k.accentText,
        weight: 600,
        optional: !0
      }
    ], _ = m.length * 22, $ = Math.max(0, Math.min(v - _, _ + 72 - v));
    return l.jsxs("div", { style: { display: "flex", gap: 20, height: "100%" }, children: [R(v, P, T, { center: z }), l.jsxs("div", { style: {
      flex: 1,
      minWidth: 0,
      display: "flex",
      flexDirection: "column",
      justifyContent: "center",
      position: "relative",
      paddingBottom: $
    }, children: [Z(!0, 22), l.jsx(De, { children: e.action })] })] });
  }, ke = m.length ? o === "caps" ? oe() : o === "focus" ? ie() : o === "total" ? ue() : Pe() : l.jsx("div", { role: "status", style: { display: "grid", placeItems: "center", height: "100%" }, children: "Нет данных для отображения" });
  return l.jsxs("div", { ref: t, role: "group", "aria-label": e.title, className: "pie-card-layout", onMouseLeave: () => {
    clearTimeout(u.current), c(null);
  }, style: {
    position: "relative",
    width: "100%",
    minWidth: 0,
    height: b,
    color: k.ink,
    fontVariantNumeric: "tabular-nums"
  }, children: [l.jsx("style", { children: ".pie-card-layout .recharts-surface{overflow:visible}" }), A > 0 && ke] });
}
export {
  za as PieChart
};
