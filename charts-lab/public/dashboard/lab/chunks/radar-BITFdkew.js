import { c as S, h as be, l as re, aq as $e, ar as _e, as as Ne, i as Q, D as xe, x as $, at as ae, ad as Fe, r as o, Z as te, n as _, F as z, ae as L, au as Ke, av as Be, O as Pe, aw as Ae, ax as We, ay as Me, L as K, V as ze, az as Ve, aA as Ge, ag as Ue, a9 as Ze, al as He, am as Qe, aB as Xe, f as Ye, aC as qe, aD as se, aE as Je, aF as er, aG as rr, aH as ar, u as tr, aI as nr, aJ as ir, aK as lr, aL as or, aM as sr, aN as ur, aO as cr, aP as dr, aQ as vr, R as fr, S as yr, B as mr, P as pr, Q as gr, p as Z, e as Oe, aR as hr, K as br, aS as xr, I as Pr, aT as je, aU as Ar, g as ue, aV as ce, aW as Or, aX as jr, N as kr, U as Er, ab as Rr, aY as wr, G as Ir, aZ as Sr, a_ as Lr, a as Dr, j as N } from "./dash-entry-FlI7fUkx.js";
import { i as ke, d as Ee, u as Tr, F as Cr, a as $r, b as _r, I as Nr } from "./shared-pmFfC0J9.js";
import { s as Fr, P as Kr, d as Br } from "./PolarChart-CdmS8T01.js";
import { s as Wr, a as X, b as ne, P as Mr } from "./PolarAngleAxis-DssAvB2i.js";
import { P as zr } from "./Polygon-awYoQUGt.js";
var Vr = (e, a) => Wr(e, "angleAxis", a, !1), Gr = S([Vr], (e) => {
  if (e)
    return e.map((a) => a.coordinate);
}), Ur = (e, a) => X(e, "radiusAxis", a, !1), Zr = S([Ur], (e) => {
  if (e)
    return e.map((a) => a.coordinate);
}), Hr = ["gridType", "radialLines", "angleAxisId", "radiusAxisId", "cx", "cy", "innerRadius", "outerRadius", "polarAngles", "polarRadius", "zIndex"];
function Qr(e, a) {
  if (e == null) return {};
  var r, t, n = Xr(e, a);
  if (Object.getOwnPropertySymbols) {
    var i = Object.getOwnPropertySymbols(e);
    for (t = 0; t < i.length; t++) r = i[t], a.indexOf(r) === -1 && {}.propertyIsEnumerable.call(e, r) && (n[r] = e[r]);
  }
  return n;
}
function Xr(e, a) {
  if (e == null) return {};
  var r = {};
  for (var t in e) if ({}.hasOwnProperty.call(e, t)) {
    if (a.indexOf(t) !== -1) continue;
    r[t] = e[t];
  }
  return r;
}
function R() {
  return R = Object.assign ? Object.assign.bind() : function(e) {
    for (var a = 1; a < arguments.length; a++) {
      var r = arguments[a];
      for (var t in r) ({}).hasOwnProperty.call(r, t) && (e[t] = r[t]);
    }
    return e;
  }, R.apply(null, arguments);
}
function de(e, a) {
  var r = Object.keys(e);
  if (Object.getOwnPropertySymbols) {
    var t = Object.getOwnPropertySymbols(e);
    a && (t = t.filter(function(n) {
      return Object.getOwnPropertyDescriptor(e, n).enumerable;
    })), r.push.apply(r, t);
  }
  return r;
}
function I(e) {
  for (var a = 1; a < arguments.length; a++) {
    var r = arguments[a] != null ? arguments[a] : {};
    a % 2 ? de(Object(r), !0).forEach(function(t) {
      Yr(e, t, r[t]);
    }) : Object.getOwnPropertyDescriptors ? Object.defineProperties(e, Object.getOwnPropertyDescriptors(r)) : de(Object(r)).forEach(function(t) {
      Object.defineProperty(e, t, Object.getOwnPropertyDescriptor(r, t));
    });
  }
  return e;
}
function Yr(e, a, r) {
  return (a = qr(a)) in e ? Object.defineProperty(e, a, { value: r, enumerable: !0, configurable: !0, writable: !0 }) : e[a] = r, e;
}
function qr(e) {
  var a = Jr(e, "string");
  return typeof a == "symbol" ? a : a + "";
}
function Jr(e, a) {
  if (typeof e != "object" || !e) return e;
  var r = e[Symbol.toPrimitive];
  if (r !== void 0) {
    var t = r.call(e, a);
    if (typeof t != "object") return t;
    throw new TypeError("@@toPrimitive must return a primitive value.");
  }
  return (a === "string" ? String : Number)(e);
}
var ea = (e, a, r, t) => {
  var n = "";
  return t.forEach((i, l) => {
    var s = L(a, r, e, i);
    l ? n += "L ".concat(s.x, ",").concat(s.y) : n += "M ".concat(s.x, ",").concat(s.y);
  }), n += "Z", n;
}, ra = (e) => {
  var a = e.cx, r = e.cy, t = e.innerRadius, n = e.outerRadius, i = e.polarAngles, l = e.radialLines;
  if (!i || !i.length || !l)
    return null;
  var s = I({}, _(e));
  return /* @__PURE__ */ o.createElement("g", {
    className: "recharts-polar-grid-angle"
  }, i.map((u) => {
    var d = L(a, r, t, u), g = L(a, r, n, u);
    return /* @__PURE__ */ o.createElement("line", R({
      key: "line-".concat(u)
    }, s, {
      x1: d.x,
      y1: d.y,
      x2: g.x,
      y2: g.y
    }));
  }));
}, ve = (e) => {
  var a = e.cx, r = e.cy, t = e.radius, n = I({}, _(e));
  return (
    // @ts-expect-error wrong SVG element type
    /* @__PURE__ */ o.createElement("circle", R({}, n, {
      className: z("recharts-polar-grid-concentric-circle", e.className),
      cx: a,
      cy: r,
      r: t
    }))
  );
}, fe = (e) => {
  var a = e.radius, r = I({}, _(e));
  return /* @__PURE__ */ o.createElement("path", R({}, r, {
    className: z("recharts-polar-grid-concentric-polygon", e.className),
    d: ea(a, e.cx, e.cy, e.polarAngles)
  }));
}, aa = (e) => {
  var a = e.polarRadius, r = e.gridType;
  if (!a || !a.length)
    return null;
  var t = Math.max(...a), n = e.fill && e.fill !== "none";
  return /* @__PURE__ */ o.createElement("g", {
    className: "recharts-polar-grid-concentric"
  }, n && r === "circle" && /* @__PURE__ */ o.createElement(ve, R({}, e, {
    radius: t
  })), n && r !== "circle" && /* @__PURE__ */ o.createElement(fe, R({}, e, {
    radius: t
  })), a.map((i, l) => {
    var s = l;
    return r === "circle" ? /* @__PURE__ */ o.createElement(ve, R({
      key: s
    }, e, {
      fill: "none",
      radius: i
    })) : /* @__PURE__ */ o.createElement(fe, R({
      key: s
    }, e, {
      fill: "none",
      radius: i
    }));
  }));
}, ta = {
  stroke: "#ccc",
  strokeWidth: 1,
  fill: "none"
}, na = {
  angleAxisId: 0,
  radiusAxisId: 0,
  gridType: "polygon",
  radialLines: !0,
  zIndex: xe.grid
}, Re = (e) => {
  var a, r, t, n, i, l, s, u, d, g = I(I({}, e), {}, {
    fill: be(e.fill).color
  }), m = re((w) => $e(w.grid), g, ta), p = _e((w) => w.grid), f = Ne((a = e.fill) !== null && a !== void 0 ? a : p, m.fill, "recharts-polar-grid-fill"), c = I(I(I({}, g), m), {}, {
    // the background paints with the definition
    fill: f.paint
  }), y = Q(c, na), x = y.gridType, A = y.radialLines, O = y.angleAxisId, k = y.radiusAxisId, P = y.cx, v = y.cy, D = y.innerRadius, T = y.outerRadius, C = y.polarAngles, V = y.polarRadius, h = y.zIndex, G = Qr(y, Hr), j = $(ae), F = $((w) => Gr(w, O)), Ce = $((w) => Zr(w, k)), U = Array.isArray(C) ? C : F, oe = Array.isArray(V) ? V : Ce;
  if (U == null || oe == null)
    return null;
  var Y = (r = (t = j == null ? void 0 : j.outerRadius) !== null && t !== void 0 ? t : T) !== null && r !== void 0 ? r : 0;
  if (Y <= 0)
    return null;
  var q = oe.map((w) => Fe(w, Y)), J = I({
    cx: (n = (i = j == null ? void 0 : j.cx) !== null && i !== void 0 ? i : P) !== null && n !== void 0 ? n : 0,
    cy: (l = (s = j == null ? void 0 : j.cy) !== null && s !== void 0 ? s : v) !== null && l !== void 0 ? l : 0,
    innerRadius: (u = (d = j == null ? void 0 : j.innerRadius) !== null && d !== void 0 ? d : D) !== null && u !== void 0 ? u : 0,
    outerRadius: Y,
    polarAngles: U,
    polarRadius: q,
    zIndex: h
  }, G);
  return /* @__PURE__ */ o.createElement(te, {
    zIndex: J.zIndex
  }, /* @__PURE__ */ o.createElement("g", {
    className: "recharts-polar-grid"
  }, f.definition != null && /* @__PURE__ */ o.createElement("defs", null, f.definition), /* @__PURE__ */ o.createElement(aa, R({
    gridType: x,
    radialLines: A
  }, J, {
    polarAngles: U,
    polarRadius: q
  })), /* @__PURE__ */ o.createElement(ra, R({
    gridType: x,
    radialLines: A
  }, J, {
    polarAngles: U,
    polarRadius: q
  }))));
};
Re.displayName = "PolarGrid";
function ie(e) {
  return Array.isArray(e) ? e : Array.from(e);
}
function ia(e, a = ke) {
  if (e == null) return;
  const r = ie(e);
  if (r.length === 0) return;
  const t = Ee(a);
  let n, i;
  for (let l = 0; l < r.length; l++) {
    const s = r[l], u = t(s);
    u == null || Number.isNaN(u) || typeof u == "symbol" || (i === void 0 || u > i) && (i = u, n = s);
  }
  return n;
}
function la(e, a = ke) {
  if (e == null) return;
  const r = ie(e);
  if (r.length === 0) return;
  const t = Ee(a);
  let n, i;
  for (let l = 0; l < r.length; l++) {
    const s = r[l], u = t(s);
    u == null || Number.isNaN(u) || typeof u == "symbol" || (i === void 0 || u < i) && (i = u, n = s);
  }
  return n;
}
var oa = ["type"], sa = ["cx", "cy", "angle", "axisLine"], ua = ["angle", "tickFormatter", "stroke", "tick"];
function B() {
  return B = Object.assign ? Object.assign.bind() : function(e) {
    for (var a = 1; a < arguments.length; a++) {
      var r = arguments[a];
      for (var t in r) ({}).hasOwnProperty.call(r, t) && (e[t] = r[t]);
    }
    return e;
  }, B.apply(null, arguments);
}
function ye(e, a) {
  var r = Object.keys(e);
  if (Object.getOwnPropertySymbols) {
    var t = Object.getOwnPropertySymbols(e);
    a && (t = t.filter(function(n) {
      return Object.getOwnPropertyDescriptor(e, n).enumerable;
    })), r.push.apply(r, t);
  }
  return r;
}
function E(e) {
  for (var a = 1; a < arguments.length; a++) {
    var r = arguments[a] != null ? arguments[a] : {};
    a % 2 ? ye(Object(r), !0).forEach(function(t) {
      ca(e, t, r[t]);
    }) : Object.getOwnPropertyDescriptors ? Object.defineProperties(e, Object.getOwnPropertyDescriptors(r)) : ye(Object(r)).forEach(function(t) {
      Object.defineProperty(e, t, Object.getOwnPropertyDescriptor(r, t));
    });
  }
  return e;
}
function ca(e, a, r) {
  return (a = da(a)) in e ? Object.defineProperty(e, a, { value: r, enumerable: !0, configurable: !0, writable: !0 }) : e[a] = r, e;
}
function da(e) {
  var a = va(e, "string");
  return typeof a == "symbol" ? a : a + "";
}
function va(e, a) {
  if (typeof e != "object" || !e) return e;
  var r = e[Symbol.toPrimitive];
  if (r !== void 0) {
    var t = r.call(e, a);
    if (typeof t != "object") return t;
    throw new TypeError("@@toPrimitive must return a primitive value.");
  }
  return (a === "string" ? String : Number)(e);
}
function le(e, a) {
  if (e == null) return {};
  var r, t, n = fa(e, a);
  if (Object.getOwnPropertySymbols) {
    var i = Object.getOwnPropertySymbols(e);
    for (t = 0; t < i.length; t++) r = i[t], a.indexOf(r) === -1 && {}.propertyIsEnumerable.call(e, r) && (n[r] = e[r]);
  }
  return n;
}
function fa(e, a) {
  if (e == null) return {};
  var r = {};
  for (var t in e) if ({}.hasOwnProperty.call(e, t)) {
    if (a.indexOf(t) !== -1) continue;
    r[t] = e[t];
  }
  return r;
}
var ya = "radiusAxis", ma = {
  stroke: "#ccc"
};
function pa(e) {
  var a = Be(), r = Pe(), t = o.useMemo(() => {
    var n = e.type, i = le(e, oa), l = Ge(r, "radiusAxis", n);
    if (l != null)
      return E(E({}, i), {}, {
        type: l
      });
  }, [e, r]);
  return o.useEffect(() => t == null ? Ae : (a(We(t)), () => {
    a(Me(t));
  }), [a, t]), null;
}
var ga = (e, a, r, t) => {
  var n = e.coordinate;
  return L(r, t, n, a);
}, ha = (e) => {
  var a;
  switch (e) {
    case "left":
      a = "end";
      break;
    case "right":
      a = "start";
      break;
    default:
      a = "middle";
      break;
  }
  return a;
}, ba = (e, a, r, t) => {
  var n = ia(t, (l) => l.coordinate || 0), i = la(t, (l) => l.coordinate || 0);
  return {
    cx: a,
    cy: r,
    startAngle: e,
    endAngle: e,
    innerRadius: (i == null ? void 0 : i.coordinate) || 0,
    outerRadius: (n == null ? void 0 : n.coordinate) || 0,
    clockWise: !1
  };
}, xa = (e, a) => {
  var r = e.cx, t = e.cy, n = e.angle, i = e.axisLine, l = le(e, sa), s = a.reduce((m, p) => [Math.min(m[0], p.coordinate), Math.max(m[1], p.coordinate)], [1 / 0, -1 / 0]), u = L(r, t, s[0], n), d = L(r, t, s[1], n), g = E(E(E({}, _(l)), {}, {
    fill: "none"
  }, _(i)), {}, {
    x1: u.x,
    y1: u.y,
    x2: d.x,
    y2: d.y
  });
  return /* @__PURE__ */ o.createElement("line", B({
    className: "recharts-polar-radius-axis-line"
  }, g));
}, Pa = (e, a, r) => {
  var t;
  return /* @__PURE__ */ o.isValidElement(e) ? t = /* @__PURE__ */ o.cloneElement(e, a) : typeof e == "function" ? t = e(a) : t = /* @__PURE__ */ o.createElement(Qe, B({}, a, {
    className: "recharts-polar-radius-axis-tick-value"
  }), r), t;
}, Aa = (e, a) => {
  var r = e.angle, t = e.tickFormatter, n = e.stroke, i = e.tick, l = le(e, ua), s = ha(e.orientation), u = _(l), d = Ue(i), g = a.map((m, p) => {
    var f = ga(m, e.angle, e.cx, e.cy), c = E(E(E(E({
      textAnchor: s,
      transform: "rotate(".concat(90 - r, ", ").concat(f.x, ", ").concat(f.y, ")")
    }, u), {}, {
      stroke: "none",
      fill: n
    }, d), {}, {
      index: p
    }, f), {}, {
      payload: m
    });
    return /* @__PURE__ */ o.createElement(K, B({
      className: z("recharts-polar-radius-axis-tick", He(i)),
      key: "tick-".concat(m.coordinate)
    }, Ze(e, m, p)), Pa(i, c, t ? t(m.value, p) : m.value));
  });
  return /* @__PURE__ */ o.createElement(K, {
    className: "recharts-polar-radius-axis-ticks"
  }, g);
}, Oa = (e) => {
  var a = e.radiusAxisId, r = re((d) => d.axis, {
    stroke: e.stroke,
    strokeWidth: e.strokeWidth,
    strokeOpacity: e.strokeOpacity,
    strokeDasharray: e.strokeDasharray
  }, ma), t = $(ae), n = $((d) => ne(d, "radiusAxis", a)), i = $((d) => X(d, "radiusAxis", a, !1));
  if (t == null || !i || !i.length || n == null)
    return null;
  var l = E(E(E({}, e), r), {}, {
    scale: n
  }, t), s = l.tick, u = l.axisLine;
  return /* @__PURE__ */ o.createElement(te, {
    zIndex: l.zIndex
  }, /* @__PURE__ */ o.createElement(K, {
    className: z("recharts-polar-radius-axis", ya, l.className)
  }, u && xa(l, i), s && Aa(l, i), /* @__PURE__ */ o.createElement(ze, ba(l.angle, l.cx, l.cy, i), /* @__PURE__ */ o.createElement(Ve, {
    label: l.label
  }), l.children)));
};
function we(e) {
  var a, r = Q(e, Ke);
  return /* @__PURE__ */ o.createElement(o.Fragment, null, /* @__PURE__ */ o.createElement(pa, {
    domain: r.domain,
    id: r.radiusAxisId,
    scale: r.scale,
    type: r.type,
    dataKey: r.dataKey,
    unit: void 0,
    name: r.name,
    allowDuplicatedCategory: r.allowDuplicatedCategory,
    allowDataOverflow: r.allowDataOverflow,
    reversed: r.reversed,
    includeHidden: r.includeHidden,
    allowDecimals: r.allowDecimals,
    niceTicks: (a = r.niceTicks) !== null && a !== void 0 ? a : "auto",
    ticks: r.ticks,
    tickCount: r.tickCount,
    tick: r.tick
  }), /* @__PURE__ */ o.createElement(Oa, r));
}
we.displayName = "PolarRadiusAxis";
function ja(e) {
  return e[e.length - 1];
}
function ka(e) {
  if (!(!Xe(e) || e.length === 0))
    return ja(ie(e));
}
function me(e, a) {
  var r = Object.keys(e);
  if (Object.getOwnPropertySymbols) {
    var t = Object.getOwnPropertySymbols(e);
    a && (t = t.filter(function(n) {
      return Object.getOwnPropertyDescriptor(e, n).enumerable;
    })), r.push.apply(r, t);
  }
  return r;
}
function H(e) {
  for (var a = 1; a < arguments.length; a++) {
    var r = arguments[a] != null ? arguments[a] : {};
    a % 2 ? me(Object(r), !0).forEach(function(t) {
      Ea(e, t, r[t]);
    }) : Object.getOwnPropertyDescriptors ? Object.defineProperties(e, Object.getOwnPropertyDescriptors(r)) : me(Object(r)).forEach(function(t) {
      Object.defineProperty(e, t, Object.getOwnPropertyDescriptor(r, t));
    });
  }
  return e;
}
function Ea(e, a, r) {
  return (a = Ra(a)) in e ? Object.defineProperty(e, a, { value: r, enumerable: !0, configurable: !0, writable: !0 }) : e[a] = r, e;
}
function Ra(e) {
  var a = wa(e, "string");
  return typeof a == "symbol" ? a : a + "";
}
function wa(e, a) {
  if (typeof e != "object" || !e) return e;
  var r = e[Symbol.toPrimitive];
  if (r !== void 0) {
    var t = r.call(e, a);
    if (typeof t != "object") return t;
    throw new TypeError("@@toPrimitive must return a primitive value.");
  }
  return (a === "string" ? String : Number)(e);
}
var Ie = (e, a) => ne(e, "radiusAxis", a), Ia = S([Ie], (e) => {
  if (e != null)
    return {
      scale: e
    };
}), Sa = S([ar, Ie], (e, a) => {
  if (!(e == null || a == null))
    return H(H({}, e), {}, {
      scale: a
    });
}), La = (e, a, r, t) => X(e, "radiusAxis", a, t), Se = (e, a, r) => er(e, r), Le = (e, a, r) => ne(e, "angleAxis", r), Da = S([Se, Le], (e, a) => {
  if (!(e == null || a == null))
    return H(H({}, e), {}, {
      scale: a
    });
}), Ta = (e, a, r, t) => X(e, "angleAxis", r, t), Ca = (e, a, r) => rr(e, r), $a = S([Se, Le, ae, Ca], (e, a, r, t) => {
  if (!(r == null || a == null || t == null))
    return {
      scale: a,
      type: e.type,
      dataKey: e.dataKey,
      cx: r.cx,
      cy: r.cy,
      range: t
    };
}), _a = (e, a, r, t, n) => n, Na = S([Je, Sa, La, Da, Ta], (e, a, r, t, n) => qe(e, "radiusAxis") ? se(a, r, !1) : se(t, n, !1)), Fa = S([Fr, _a], (e, a) => {
  if (e != null) {
    var r = e.find((t) => t.type === "radar" && a === t.id);
    return r == null ? void 0 : r.dataKey;
  }
}), Ka = S([Ia, $a, Ye, Fa, Na], (e, a, r, t, n) => {
  var i = r.chartData, l = r.dataStartIndex, s = r.dataEndIndex;
  if (!(e == null || a == null || i == null || n == null || t == null)) {
    var u = i.slice(l, s + 1);
    return Qa({
      radiusAxis: e,
      angleAxis: a,
      displayedData: u,
      dataKey: t,
      bandSize: n
    });
  }
}), Ba = ["id", "dotFill", "unthemedColors"], Wa = ["shape", "isRange", "connectNulls", "dotFill", "fillObject"];
function W() {
  return W = Object.assign ? Object.assign.bind() : function(e) {
    for (var a = 1; a < arguments.length; a++) {
      var r = arguments[a];
      for (var t in r) ({}).hasOwnProperty.call(r, t) && (e[t] = r[t]);
    }
    return e;
  }, W.apply(null, arguments);
}
function pe(e, a) {
  var r = Object.keys(e);
  if (Object.getOwnPropertySymbols) {
    var t = Object.getOwnPropertySymbols(e);
    a && (t = t.filter(function(n) {
      return Object.getOwnPropertyDescriptor(e, n).enumerable;
    })), r.push.apply(r, t);
  }
  return r;
}
function b(e) {
  for (var a = 1; a < arguments.length; a++) {
    var r = arguments[a] != null ? arguments[a] : {};
    a % 2 ? pe(Object(r), !0).forEach(function(t) {
      Ma(e, t, r[t]);
    }) : Object.getOwnPropertyDescriptors ? Object.defineProperties(e, Object.getOwnPropertyDescriptors(r)) : pe(Object(r)).forEach(function(t) {
      Object.defineProperty(e, t, Object.getOwnPropertyDescriptor(r, t));
    });
  }
  return e;
}
function Ma(e, a, r) {
  return (a = za(a)) in e ? Object.defineProperty(e, a, { value: r, enumerable: !0, configurable: !0, writable: !0 }) : e[a] = r, e;
}
function za(e) {
  var a = Va(e, "string");
  return typeof a == "symbol" ? a : a + "";
}
function Va(e, a) {
  if (typeof e != "object" || !e) return e;
  var r = e[Symbol.toPrimitive];
  if (r !== void 0) {
    var t = r.call(e, a);
    if (typeof t != "object") return t;
    throw new TypeError("@@toPrimitive must return a primitive value.");
  }
  return (a === "string" ? String : Number)(e);
}
function De(e, a) {
  if (e == null) return {};
  var r, t, n = Ga(e, a);
  if (Object.getOwnPropertySymbols) {
    var i = Object.getOwnPropertySymbols(e);
    for (t = 0; t < i.length; t++) r = i[t], a.indexOf(r) === -1 && {}.propertyIsEnumerable.call(e, r) && (n[r] = e[r]);
  }
  return n;
}
function Ga(e, a) {
  if (e == null) return {};
  var r = {};
  for (var t in e) if ({}.hasOwnProperty.call(e, t)) {
    if (a.indexOf(t) !== -1) continue;
    r[t] = e[t];
  }
  return r;
}
function M(e, a) {
  return e && e !== "none" ? e : a;
}
var Ua = (e, a, r) => {
  var t = e.dataKey, n = e.name, i = e.stroke, l = e.fill, s = e.legendType, u = e.hide, d = e.dot;
  return [{
    inactive: u,
    dataKey: t,
    type: s,
    // the same colors as the dots get in RadarDotsWrapper
    // Radar keeps its default legend icons with a theme too, only a dot symbol changes them
    dot: hr(d, {
      fill: a ?? l,
      stroke: i
    }, !1),
    color: M(i, l),
    fill: r,
    value: Oe(n, t),
    payload: e
  }];
}, Za = /* @__PURE__ */ o.memo((e) => {
  var a = e.dataKey, r = e.stroke, t = e.strokeWidth, n = e.fill, i = e.name, l = e.hide, s = e.tooltipType, u = e.id, d = {
    /*
     * I suppose this here _could_ return props.points
     * because while Radar does not support item tooltip mode, it _could_ support it.
     * But when I actually do return the points here, a defaultIndex test starts failing.
     * So, undefined it is.
     */
    dataDefinedOnItem: void 0,
    getPosition: Ae,
    settings: {
      stroke: r,
      strokeWidth: t,
      fill: n,
      nameKey: void 0,
      // RadarChart does not have nameKey unfortunately
      dataKey: a,
      name: Oe(i, a),
      hide: l,
      type: s,
      color: M(r, n),
      unit: "",
      // why doesn't Radar support unit?
      graphicalItemId: u,
      ignoreDataEntryColors: !0
    }
  };
  return /* @__PURE__ */ o.createElement(br, {
    tooltipEntrySettings: d
  });
});
function Ha(e) {
  var a = e.points, r = e.props, t = r.dot, n = r.dataKey;
  r.id;
  var i = r.dotFill, l = r.unthemedColors, s = De(r, Ba), u = _(s);
  return /* @__PURE__ */ o.createElement(Lr, {
    points: a,
    dot: t,
    className: "recharts-radar-dots",
    dotClassName: "recharts-radar-dot",
    dataKey: n,
    baseProps: b(b({}, u), {}, {
      fill: i ?? u.fill
    }),
    unthemedColors: l
  });
}
function Qa(e) {
  var a = e.radiusAxis, r = e.angleAxis, t = e.displayedData, n = e.dataKey, i = e.bandSize, l = r.cx, s = r.cy, u = !1, d = [], g = r.range[0] > r.range[1], m = r.type !== "number" && g ? i ?? 0 : 0;
  t.forEach((f, c) => {
    var y, x, A = ue(f, r.dataKey, c), O = ue(f, n), k = ((y = r.scale.map(A)) !== null && y !== void 0 ? y : 0) + m, P = Array.isArray(O) ? ka(O) : O, v = ce(P) ? NaN : (x = a.scale.map(P)) !== null && x !== void 0 ? x : 0;
    Array.isArray(O) && O.length >= 2 && (u = !0), d.push(b(b({}, L(l, s, v, k)), {}, {
      // getValueByDataKey does not validate the output type
      name: A,
      // getValueByDataKey does not validate the output type
      value: O,
      cx: l,
      cy: s,
      radius: v,
      angle: k,
      payload: f
    }));
  });
  var p = [];
  return u && d.forEach((f) => {
    if (Array.isArray(f.value)) {
      var c, y = f.value[0], x = ce(y) ? NaN : (c = a.scale.map(y)) !== null && c !== void 0 ? c : 0;
      p.push(b(b({}, f), {}, {
        radius: x
      }, L(l, s, x, f.angle)));
    } else
      p.push(f);
  }), {
    points: d,
    isRange: u,
    baseLinePoints: p
  };
}
function Xa(e) {
  var a = e.showLabels, r = e.points, t = e.children, n = r.map((i) => {
    var l, s = {
      x: i.x,
      y: i.y,
      width: 0,
      lowerWidth: 0,
      upperWidth: 0,
      height: 0
    };
    return b(b({}, s), {}, {
      value: (l = i.value) !== null && l !== void 0 ? l : "",
      payload: i.payload,
      parentViewBox: void 0,
      viewBox: s,
      fill: void 0
    });
  });
  return /* @__PURE__ */ o.createElement(wr, {
    value: a ? n : void 0
  }, t);
}
function Ya(e) {
  var a = e.points, r = e.baseLinePoints, t = e.props;
  if (a == null)
    return null;
  var n = t.shape, i = t.isRange, l = t.connectNulls;
  t.dotFill;
  var s = t.fillObject, u = De(t, Wa), d = s == null ? t.fill : Ir(je(t.id)), g = (f) => {
    var c = t.onMouseEnter;
    c && c(t, f);
  }, m = (f) => {
    var c = t.onMouseLeave;
    c && c(t, f);
  }, p;
  return /* @__PURE__ */ o.isValidElement(n) ? p = /* @__PURE__ */ o.cloneElement(n, b(b({}, u), {}, {
    fill: d,
    points: a
  })) : typeof n == "function" ? p = n(b(b({}, u), {}, {
    fill: d,
    points: a
  })) : p = /* @__PURE__ */ o.createElement(zr, W({}, Sr(t), {
    fill: d,
    onMouseEnter: g,
    onMouseLeave: m,
    points: a,
    baseLinePoints: i ? r : void 0,
    connectNulls: l
  })), /* @__PURE__ */ o.createElement(K, {
    className: "recharts-radar-polygon"
  }, p, /* @__PURE__ */ o.createElement(Ha, {
    props: t,
    points: a
  }));
}
var qa = (e, a) => e == null ? [] : a === 1 ? e.flatMap((r) => r.status === "removed" ? [] : [r.next]) : e.flatMap((r) => r.status === "removed" ? [] : r.status === "matched" ? [b(b({}, r.next), {}, {
  x: Z(r.prev.x, r.next.x, a),
  y: Z(r.prev.y, r.next.y, a)
})] : [b(b({}, r.next), {}, {
  x: Z(r.next.cx, r.next.x, a),
  y: Z(r.next.cy, r.next.y, a)
})]);
function Ja(e) {
  var a = e.props, r = e.previousPointsRef, t = e.previousBaseLinePointsRef, n = a.points, i = a.baseLinePoints, l = a.isAnimationActive, s = a.animationBegin, u = a.animationDuration, d = a.animationEasing, g = a.animationMatchBy, m = a.animationInterpolateFn, p = a.onAnimationStart, f = a.onAnimationEnd, c = Or(a, t), y = c.startValue, x = jr(y ?? null, i, g), A = kr(p, f), O = A.isAnimating, k = A.handleAnimationStart, P = A.handleAnimationEnd, v = Pe();
  return v == null ? null : /* @__PURE__ */ o.createElement(Xa, {
    showLabels: !O,
    points: n
  }, /* @__PURE__ */ o.createElement(Er, {
    animationInput: a,
    animationIdPrefix: "recharts-radar-",
    items: n,
    previousItemsRef: r,
    isAnimationActive: l,
    animationBegin: s,
    animationDuration: u,
    animationEasing: d,
    onAnimationStart: k,
    onAnimationEnd: P,
    animationInterpolateFn: m,
    animationMatchBy: g,
    layout: v
  }, (D, T) => {
    var C = T === 1 ? i : m(x, T, v);
    return c.syncStepValue(C, T), /* @__PURE__ */ o.createElement(Ya, {
      points: D,
      baseLinePoints: C,
      props: a
    });
  }), /* @__PURE__ */ o.createElement(Rr, {
    label: a.label
  }), a.children);
}
function et(e) {
  var a = o.useRef(void 0), r = o.useRef(void 0);
  return /* @__PURE__ */ o.createElement(Ja, {
    props: e,
    previousPointsRef: a,
    previousBaseLinePointsRef: r
  });
}
var ee = {
  activeDot: !0,
  angleAxisId: 0,
  animationBegin: 0,
  animationDuration: 1500,
  animationEasing: "ease",
  animationMatchBy: dr,
  animationInterpolateFn: qa,
  dot: !1,
  hide: !1,
  isAnimationActive: "auto",
  label: !1,
  legendType: "rect",
  radiusAxisId: 0,
  zIndex: xe.area
};
function rt(e) {
  var a = e.hide, r = e.className, t = e.points;
  if (a)
    return null;
  var n = z("recharts-radar", r);
  return /* @__PURE__ */ o.createElement(te, {
    zIndex: e.zIndex
  }, /* @__PURE__ */ o.createElement(K, {
    className: n
  }, e.fillObject != null && /* @__PURE__ */ o.createElement("defs", null, /* @__PURE__ */ o.createElement(Pr, {
    id: je(e.id),
    fillObject: e.fillObject,
    color: e.fill
  })), /* @__PURE__ */ o.createElement(et, e)), /* @__PURE__ */ o.createElement(Ar, {
    points: t,
    mainColor: M(e.stroke, e.fill),
    itemDataKey: e.dataKey,
    activeDot: e.activeDot,
    themedActiveStyles: e.themedActiveStyles
  }));
}
function at(e) {
  var a = xr(), r = $((t) => Ka(t, e.radiusAxisId, e.angleAxisId, a, e.id));
  return (r == null ? void 0 : r.points) == null ? null : /* @__PURE__ */ o.createElement(rt, W({}, e, {
    points: r == null ? void 0 : r.points,
    baseLinePoints: r == null ? void 0 : r.baseLinePoints,
    isRange: r == null ? void 0 : r.isRange
  }));
}
function Te(e) {
  var a, r, t, n, i, l, s, u, d, g, m = be(e.fill), p = m.color, f = m.fillObject, c = b(b({}, e), {}, {
    fill: p
  }), y = tr(), x = nr({
    dataKey: c.dataKey,
    angleAxisId: (a = c.angleAxisId) !== null && a !== void 0 ? a : ee.angleAxisId,
    radiusAxisId: (r = c.radiusAxisId) !== null && r !== void 0 ? r : ee.radiusAxisId
  }), A = ir(x, c), O = lr(x, c), k = f ?? O, P = or(A), v = re(A, c, void 0), D = v == null ? void 0 : v.strokeDasharray, T = sr(c), C = ur(A, c), V = b(b({}, c), {}, {
    dataKey: x,
    activeDot: c.activeDot,
    // the legend shows the same symbol as the dots, unless legendType says otherwise
    legendType: (t = c.legendType) !== null && t !== void 0 ? t : cr(c.dot),
    fill: (n = c.fill) !== null && n !== void 0 ? n : v == null ? void 0 : v.fill,
    fillOpacity: (i = c.fillOpacity) !== null && i !== void 0 ? i : v == null ? void 0 : v.fillOpacity,
    stroke: (l = c.stroke) !== null && l !== void 0 ? l : v == null ? void 0 : v.stroke,
    strokeOpacity: (s = c.strokeOpacity) !== null && s !== void 0 ? s : v == null ? void 0 : v.strokeOpacity,
    strokeWidth: (u = c.strokeWidth) !== null && u !== void 0 ? u : v == null ? void 0 : v.strokeWidth,
    strokeDasharray: (d = c.strokeDasharray) !== null && d !== void 0 ? d : Array.isArray(D) ? D.join(",") : D
  }), h = Q(V, ee), G = (g = c.fill) !== null && g !== void 0 ? g : y == null ? h.fill : M(h.stroke, v == null ? void 0 : v.fill), j = vr(M(h.stroke, h.fill));
  return /* @__PURE__ */ o.createElement(fr, {
    id: h.id,
    type: "radar"
  }, (F) => /* @__PURE__ */ o.createElement(o.Fragment, null, /* @__PURE__ */ o.createElement(yr, {
    type: "radar",
    id: F,
    data: void 0,
    dataKey: h.dataKey,
    hide: h.hide,
    angleAxisId: h.angleAxisId,
    radiusAxisId: h.radiusAxisId
  }), /* @__PURE__ */ o.createElement(mr, {
    legendPayload: Ua(h, G, k)
  }), /* @__PURE__ */ o.createElement(Za, {
    dataKey: h.dataKey,
    stroke: h.stroke,
    strokeWidth: h.strokeWidth,
    fill: h.fill,
    name: h.name,
    hide: h.hide,
    tooltipType: h.tooltipType,
    id: F
  }), /* @__PURE__ */ o.createElement(pr, {
    value: P
  }, /* @__PURE__ */ o.createElement(gr, {
    value: j
  }, /* @__PURE__ */ o.createElement(at, W({}, h, {
    id: F,
    dotFill: G,
    fillObject: k,
    unthemedColors: T,
    themedActiveStyles: C
  }))))));
}
Te.displayName = "Radar";
function ge(e, a) {
  var r = Object.keys(e);
  if (Object.getOwnPropertySymbols) {
    var t = Object.getOwnPropertySymbols(e);
    a && (t = t.filter(function(n) {
      return Object.getOwnPropertyDescriptor(e, n).enumerable;
    })), r.push.apply(r, t);
  }
  return r;
}
function he(e) {
  for (var a = 1; a < arguments.length; a++) {
    var r = arguments[a] != null ? arguments[a] : {};
    a % 2 ? ge(Object(r), !0).forEach(function(t) {
      tt(e, t, r[t]);
    }) : Object.getOwnPropertyDescriptors ? Object.defineProperties(e, Object.getOwnPropertyDescriptors(r)) : ge(Object(r)).forEach(function(t) {
      Object.defineProperty(e, t, Object.getOwnPropertyDescriptor(r, t));
    });
  }
  return e;
}
function tt(e, a, r) {
  return (a = nt(a)) in e ? Object.defineProperty(e, a, { value: r, enumerable: !0, configurable: !0, writable: !0 }) : e[a] = r, e;
}
function nt(e) {
  var a = it(e, "string");
  return typeof a == "symbol" ? a : a + "";
}
function it(e, a) {
  if (typeof e != "object" || !e) return e;
  var r = e[Symbol.toPrimitive];
  if (r !== void 0) {
    var t = r.call(e, a);
    if (typeof t != "object") return t;
    throw new TypeError("@@toPrimitive must return a primitive value.");
  }
  return (a === "string" ? String : Number)(e);
}
var lt = ["axis"], ot = he(he({}, Br), {}, {
  layout: "centric",
  startAngle: 90,
  endAngle: -270
}), st = /* @__PURE__ */ o.forwardRef((e, a) => {
  var r = Q(e, ot);
  return /* @__PURE__ */ o.createElement(Kr, {
    chartName: "RadarChart",
    defaultTooltipEventType: "axis",
    validateTooltipEventTypes: lt,
    tooltipPayloadSearcher: Dr,
    categoricalChartProps: r,
    ref: a
  });
});
function yt({ data: e, categoryKey: a, series: r, title: t, height: n, motion: i, tooltip: l, legendPosition: s, chartTheme: u, outerRadius: d = 78, startAngle: g = 90, spokes: m = !0, scaleMax: p, valueLabels: f = !1, grid: c = !0, opacity: y = 0.2, strokeWidth: x = 2, gridType: A = "polygon", ...O }) {
  const k = Tr(u);
  return N.jsx(Cr, { legendPosition: s, legendItems: r, title: t, height: n, chartTheme: u, children: N.jsxs(st, { data: e, outerRadius: `${d}%`, startAngle: g, endAngle: g - 360, children: [c && N.jsx(Re, { gridType: A, radialLines: m, stroke: k.gridStroke }), N.jsx(Mr, { dataKey: a, tick: k.axis.tick }), N.jsx(we, { domain: p ? [0, p] : void 0, axisLine: !1, tick: !1 }), r.map((P) => o.createElement(Te, { ..._r(O, k.surface, (i == null ? void 0 : i.enabled) !== !1), key: P.key, name: P.label, dataKey: P.key, stroke: P.strokeColor ?? P.color, fill: P.color, fillOpacity: y, strokeDasharray: P.dash, label: f, strokeWidth: x, ...$r(i) })), N.jsx(Nr, { options: l, motionEnabled: (i == null ? void 0 : i.enabled) !== !1, cursor: { fill: "none", strokeDasharray: "3 3" } })] }) });
}
export {
  yt as RadarChart
};
