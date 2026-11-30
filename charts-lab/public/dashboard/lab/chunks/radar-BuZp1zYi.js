import { c as S, d as be, u as ae, an as Ce, ao as _e, ap as Ne, e as J, D as xe, p as C, aq as re, ae as Fe, h as o, Z as te, f as _, x as z, a4 as L, ar as Pe, as as Ae, at as Ke, au as Be, H as Oe, av as je, aw as We, ax as Me, L as K, P as ze, ay as Ve, az as Ge, a3 as Ue, $ as Ze, a9 as He, aa as Je, aA as Xe, s as Ye, aB as qe, aC as se, aD as Qe, aE as ea, aF as aa, aG as ra, aH as ta, aI as na, aJ as ia, aK as la, aL as oa, aM as sa, aN as ua, aO as ca, aP as da, aQ as va, R as fa, i as ya, v as ma, I as pa, J as ga, k as Z, a as ke, aR as ha, B as ba, aS as xa, F as Pa, aT as Ee, aU as Aa, g as ue, aV as ce, aW as Oa, aX as ja, G as ka, M as Ea, a1 as Ra, aY as wa, y as Ia, aZ as Sa, a_ as La, a$ as Da, af as Ta, b0 as $a, ag as N, ai as Ca, aj as _a, b1 as Na, ak as Fa } from "./dash-entry-BlRgNdp5.js";
import { s as Ka, P as Ba, d as Wa } from "./PolarChart-BS_ryGsU.js";
import { s as Ma, a as X, b as ne, P as za } from "./PolarAngleAxis-CHS8ZKuG.js";
var Va = (e, r) => Ma(e, "angleAxis", r, !1), Ga = S([Va], (e) => {
  if (e)
    return e.map((r) => r.coordinate);
}), Ua = (e, r) => X(e, "radiusAxis", r, !1), Za = S([Ua], (e) => {
  if (e)
    return e.map((r) => r.coordinate);
}), Ha = ["gridType", "radialLines", "angleAxisId", "radiusAxisId", "cx", "cy", "innerRadius", "outerRadius", "polarAngles", "polarRadius", "zIndex"];
function Ja(e, r) {
  if (e == null) return {};
  var a, t, n = Xa(e, r);
  if (Object.getOwnPropertySymbols) {
    var i = Object.getOwnPropertySymbols(e);
    for (t = 0; t < i.length; t++) a = i[t], r.indexOf(a) === -1 && {}.propertyIsEnumerable.call(e, a) && (n[a] = e[a]);
  }
  return n;
}
function Xa(e, r) {
  if (e == null) return {};
  var a = {};
  for (var t in e) if ({}.hasOwnProperty.call(e, t)) {
    if (r.indexOf(t) !== -1) continue;
    a[t] = e[t];
  }
  return a;
}
function R() {
  return R = Object.assign ? Object.assign.bind() : function(e) {
    for (var r = 1; r < arguments.length; r++) {
      var a = arguments[r];
      for (var t in a) ({}).hasOwnProperty.call(a, t) && (e[t] = a[t]);
    }
    return e;
  }, R.apply(null, arguments);
}
function de(e, r) {
  var a = Object.keys(e);
  if (Object.getOwnPropertySymbols) {
    var t = Object.getOwnPropertySymbols(e);
    r && (t = t.filter(function(n) {
      return Object.getOwnPropertyDescriptor(e, n).enumerable;
    })), a.push.apply(a, t);
  }
  return a;
}
function I(e) {
  for (var r = 1; r < arguments.length; r++) {
    var a = arguments[r] != null ? arguments[r] : {};
    r % 2 ? de(Object(a), !0).forEach(function(t) {
      Ya(e, t, a[t]);
    }) : Object.getOwnPropertyDescriptors ? Object.defineProperties(e, Object.getOwnPropertyDescriptors(a)) : de(Object(a)).forEach(function(t) {
      Object.defineProperty(e, t, Object.getOwnPropertyDescriptor(a, t));
    });
  }
  return e;
}
function Ya(e, r, a) {
  return (r = qa(r)) in e ? Object.defineProperty(e, r, { value: a, enumerable: !0, configurable: !0, writable: !0 }) : e[r] = a, e;
}
function qa(e) {
  var r = Qa(e, "string");
  return typeof r == "symbol" ? r : r + "";
}
function Qa(e, r) {
  if (typeof e != "object" || !e) return e;
  var a = e[Symbol.toPrimitive];
  if (a !== void 0) {
    var t = a.call(e, r);
    if (typeof t != "object") return t;
    throw new TypeError("@@toPrimitive must return a primitive value.");
  }
  return (r === "string" ? String : Number)(e);
}
var er = (e, r, a, t) => {
  var n = "";
  return t.forEach((i, l) => {
    var s = L(r, a, e, i);
    l ? n += "L ".concat(s.x, ",").concat(s.y) : n += "M ".concat(s.x, ",").concat(s.y);
  }), n += "Z", n;
}, ar = (e) => {
  var r = e.cx, a = e.cy, t = e.innerRadius, n = e.outerRadius, i = e.polarAngles, l = e.radialLines;
  if (!i || !i.length || !l)
    return null;
  var s = I({}, _(e));
  return /* @__PURE__ */ o.createElement("g", {
    className: "recharts-polar-grid-angle"
  }, i.map((u) => {
    var d = L(r, a, t, u), g = L(r, a, n, u);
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
  var r = e.cx, a = e.cy, t = e.radius, n = I({}, _(e));
  return (
    // @ts-expect-error wrong SVG element type
    /* @__PURE__ */ o.createElement("circle", R({}, n, {
      className: z("recharts-polar-grid-concentric-circle", e.className),
      cx: r,
      cy: a,
      r: t
    }))
  );
}, fe = (e) => {
  var r = e.radius, a = I({}, _(e));
  return /* @__PURE__ */ o.createElement("path", R({}, a, {
    className: z("recharts-polar-grid-concentric-polygon", e.className),
    d: er(r, e.cx, e.cy, e.polarAngles)
  }));
}, rr = (e) => {
  var r = e.polarRadius, a = e.gridType;
  if (!r || !r.length)
    return null;
  var t = Math.max(...r), n = e.fill && e.fill !== "none";
  return /* @__PURE__ */ o.createElement("g", {
    className: "recharts-polar-grid-concentric"
  }, n && a === "circle" && /* @__PURE__ */ o.createElement(ve, R({}, e, {
    radius: t
  })), n && a !== "circle" && /* @__PURE__ */ o.createElement(fe, R({}, e, {
    radius: t
  })), r.map((i, l) => {
    var s = l;
    return a === "circle" ? /* @__PURE__ */ o.createElement(ve, R({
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
}, tr = {
  stroke: "#ccc",
  strokeWidth: 1,
  fill: "none"
}, nr = {
  angleAxisId: 0,
  radiusAxisId: 0,
  gridType: "polygon",
  radialLines: !0,
  zIndex: xe.grid
}, Re = (e) => {
  var r, a, t, n, i, l, s, u, d, g = I(I({}, e), {}, {
    fill: be(e.fill).color
  }), m = ae((w) => Ce(w.grid), g, tr), p = _e((w) => w.grid), f = Ne((r = e.fill) !== null && r !== void 0 ? r : p, m.fill, "recharts-polar-grid-fill"), c = I(I(I({}, g), m), {}, {
    // the background paints with the definition
    fill: f.paint
  }), y = J(c, nr), x = y.gridType, A = y.radialLines, O = y.angleAxisId, k = y.radiusAxisId, P = y.cx, v = y.cy, D = y.innerRadius, T = y.outerRadius, $ = y.polarAngles, V = y.polarRadius, h = y.zIndex, G = Ja(y, Ha), j = C(re), F = C((w) => Ga(w, O)), $e = C((w) => Za(w, k)), U = Array.isArray($) ? $ : F, oe = Array.isArray(V) ? V : $e;
  if (U == null || oe == null)
    return null;
  var Y = (a = (t = j == null ? void 0 : j.outerRadius) !== null && t !== void 0 ? t : T) !== null && a !== void 0 ? a : 0;
  if (Y <= 0)
    return null;
  var q = oe.map((w) => Fe(w, Y)), Q = I({
    cx: (n = (i = j == null ? void 0 : j.cx) !== null && i !== void 0 ? i : P) !== null && n !== void 0 ? n : 0,
    cy: (l = (s = j == null ? void 0 : j.cy) !== null && s !== void 0 ? s : v) !== null && l !== void 0 ? l : 0,
    innerRadius: (u = (d = j == null ? void 0 : j.innerRadius) !== null && d !== void 0 ? d : D) !== null && u !== void 0 ? u : 0,
    outerRadius: Y,
    polarAngles: U,
    polarRadius: q,
    zIndex: h
  }, G);
  return /* @__PURE__ */ o.createElement(te, {
    zIndex: Q.zIndex
  }, /* @__PURE__ */ o.createElement("g", {
    className: "recharts-polar-grid"
  }, f.definition != null && /* @__PURE__ */ o.createElement("defs", null, f.definition), /* @__PURE__ */ o.createElement(rr, R({
    gridType: x,
    radialLines: A
  }, Q, {
    polarAngles: U,
    polarRadius: q
  })), /* @__PURE__ */ o.createElement(ar, R({
    gridType: x,
    radialLines: A
  }, Q, {
    polarAngles: U,
    polarRadius: q
  }))));
};
Re.displayName = "PolarGrid";
function ie(e) {
  return Array.isArray(e) ? e : Array.from(e);
}
function ir(e, r = Pe) {
  if (e == null) return;
  const a = ie(e);
  if (a.length === 0) return;
  const t = Ae(r);
  let n, i;
  for (let l = 0; l < a.length; l++) {
    const s = a[l], u = t(s);
    u == null || Number.isNaN(u) || typeof u == "symbol" || (i === void 0 || u > i) && (i = u, n = s);
  }
  return n;
}
function lr(e, r = Pe) {
  if (e == null) return;
  const a = ie(e);
  if (a.length === 0) return;
  const t = Ae(r);
  let n, i;
  for (let l = 0; l < a.length; l++) {
    const s = a[l], u = t(s);
    u == null || Number.isNaN(u) || typeof u == "symbol" || (i === void 0 || u < i) && (i = u, n = s);
  }
  return n;
}
var or = ["type"], sr = ["cx", "cy", "angle", "axisLine"], ur = ["angle", "tickFormatter", "stroke", "tick"];
function B() {
  return B = Object.assign ? Object.assign.bind() : function(e) {
    for (var r = 1; r < arguments.length; r++) {
      var a = arguments[r];
      for (var t in a) ({}).hasOwnProperty.call(a, t) && (e[t] = a[t]);
    }
    return e;
  }, B.apply(null, arguments);
}
function ye(e, r) {
  var a = Object.keys(e);
  if (Object.getOwnPropertySymbols) {
    var t = Object.getOwnPropertySymbols(e);
    r && (t = t.filter(function(n) {
      return Object.getOwnPropertyDescriptor(e, n).enumerable;
    })), a.push.apply(a, t);
  }
  return a;
}
function E(e) {
  for (var r = 1; r < arguments.length; r++) {
    var a = arguments[r] != null ? arguments[r] : {};
    r % 2 ? ye(Object(a), !0).forEach(function(t) {
      cr(e, t, a[t]);
    }) : Object.getOwnPropertyDescriptors ? Object.defineProperties(e, Object.getOwnPropertyDescriptors(a)) : ye(Object(a)).forEach(function(t) {
      Object.defineProperty(e, t, Object.getOwnPropertyDescriptor(a, t));
    });
  }
  return e;
}
function cr(e, r, a) {
  return (r = dr(r)) in e ? Object.defineProperty(e, r, { value: a, enumerable: !0, configurable: !0, writable: !0 }) : e[r] = a, e;
}
function dr(e) {
  var r = vr(e, "string");
  return typeof r == "symbol" ? r : r + "";
}
function vr(e, r) {
  if (typeof e != "object" || !e) return e;
  var a = e[Symbol.toPrimitive];
  if (a !== void 0) {
    var t = a.call(e, r);
    if (typeof t != "object") return t;
    throw new TypeError("@@toPrimitive must return a primitive value.");
  }
  return (r === "string" ? String : Number)(e);
}
function le(e, r) {
  if (e == null) return {};
  var a, t, n = fr(e, r);
  if (Object.getOwnPropertySymbols) {
    var i = Object.getOwnPropertySymbols(e);
    for (t = 0; t < i.length; t++) a = i[t], r.indexOf(a) === -1 && {}.propertyIsEnumerable.call(e, a) && (n[a] = e[a]);
  }
  return n;
}
function fr(e, r) {
  if (e == null) return {};
  var a = {};
  for (var t in e) if ({}.hasOwnProperty.call(e, t)) {
    if (r.indexOf(t) !== -1) continue;
    a[t] = e[t];
  }
  return a;
}
var yr = "radiusAxis", mr = {
  stroke: "#ccc"
};
function pr(e) {
  var r = Be(), a = Oe(), t = o.useMemo(() => {
    var n = e.type, i = le(e, or), l = Ge(a, "radiusAxis", n);
    if (l != null)
      return E(E({}, i), {}, {
        type: l
      });
  }, [e, a]);
  return o.useEffect(() => t == null ? je : (r(We(t)), () => {
    r(Me(t));
  }), [r, t]), null;
}
var gr = (e, r, a, t) => {
  var n = e.coordinate;
  return L(a, t, n, r);
}, hr = (e) => {
  var r;
  switch (e) {
    case "left":
      r = "end";
      break;
    case "right":
      r = "start";
      break;
    default:
      r = "middle";
      break;
  }
  return r;
}, br = (e, r, a, t) => {
  var n = ir(t, (l) => l.coordinate || 0), i = lr(t, (l) => l.coordinate || 0);
  return {
    cx: r,
    cy: a,
    startAngle: e,
    endAngle: e,
    innerRadius: (i == null ? void 0 : i.coordinate) || 0,
    outerRadius: (n == null ? void 0 : n.coordinate) || 0,
    clockWise: !1
  };
}, xr = (e, r) => {
  var a = e.cx, t = e.cy, n = e.angle, i = e.axisLine, l = le(e, sr), s = r.reduce((m, p) => [Math.min(m[0], p.coordinate), Math.max(m[1], p.coordinate)], [1 / 0, -1 / 0]), u = L(a, t, s[0], n), d = L(a, t, s[1], n), g = E(E(E({}, _(l)), {}, {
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
}, Pr = (e, r, a) => {
  var t;
  return /* @__PURE__ */ o.isValidElement(e) ? t = /* @__PURE__ */ o.cloneElement(e, r) : typeof e == "function" ? t = e(r) : t = /* @__PURE__ */ o.createElement(Je, B({}, r, {
    className: "recharts-polar-radius-axis-tick-value"
  }), a), t;
}, Ar = (e, r) => {
  var a = e.angle, t = e.tickFormatter, n = e.stroke, i = e.tick, l = le(e, ur), s = hr(e.orientation), u = _(l), d = Ue(i), g = r.map((m, p) => {
    var f = gr(m, e.angle, e.cx, e.cy), c = E(E(E(E({
      textAnchor: s,
      transform: "rotate(".concat(90 - a, ", ").concat(f.x, ", ").concat(f.y, ")")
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
    }, Ze(e, m, p)), Pr(i, c, t ? t(m.value, p) : m.value));
  });
  return /* @__PURE__ */ o.createElement(K, {
    className: "recharts-polar-radius-axis-ticks"
  }, g);
}, Or = (e) => {
  var r = e.radiusAxisId, a = ae((d) => d.axis, {
    stroke: e.stroke,
    strokeWidth: e.strokeWidth,
    strokeOpacity: e.strokeOpacity,
    strokeDasharray: e.strokeDasharray
  }, mr), t = C(re), n = C((d) => ne(d, "radiusAxis", r)), i = C((d) => X(d, "radiusAxis", r, !1));
  if (t == null || !i || !i.length || n == null)
    return null;
  var l = E(E(E({}, e), a), {}, {
    scale: n
  }, t), s = l.tick, u = l.axisLine;
  return /* @__PURE__ */ o.createElement(te, {
    zIndex: l.zIndex
  }, /* @__PURE__ */ o.createElement(K, {
    className: z("recharts-polar-radius-axis", yr, l.className)
  }, u && xr(l, i), s && Ar(l, i), /* @__PURE__ */ o.createElement(ze, br(l.angle, l.cx, l.cy, i), /* @__PURE__ */ o.createElement(Ve, {
    label: l.label
  }), l.children)));
};
function we(e) {
  var r, a = J(e, Ke);
  return /* @__PURE__ */ o.createElement(o.Fragment, null, /* @__PURE__ */ o.createElement(pr, {
    domain: a.domain,
    id: a.radiusAxisId,
    scale: a.scale,
    type: a.type,
    dataKey: a.dataKey,
    unit: void 0,
    name: a.name,
    allowDuplicatedCategory: a.allowDuplicatedCategory,
    allowDataOverflow: a.allowDataOverflow,
    reversed: a.reversed,
    includeHidden: a.includeHidden,
    allowDecimals: a.allowDecimals,
    niceTicks: (r = a.niceTicks) !== null && r !== void 0 ? r : "auto",
    ticks: a.ticks,
    tickCount: a.tickCount,
    tick: a.tick
  }), /* @__PURE__ */ o.createElement(Or, a));
}
we.displayName = "PolarRadiusAxis";
function jr(e) {
  return e[e.length - 1];
}
function kr(e) {
  if (!(!Xe(e) || e.length === 0))
    return jr(ie(e));
}
function me(e, r) {
  var a = Object.keys(e);
  if (Object.getOwnPropertySymbols) {
    var t = Object.getOwnPropertySymbols(e);
    r && (t = t.filter(function(n) {
      return Object.getOwnPropertyDescriptor(e, n).enumerable;
    })), a.push.apply(a, t);
  }
  return a;
}
function H(e) {
  for (var r = 1; r < arguments.length; r++) {
    var a = arguments[r] != null ? arguments[r] : {};
    r % 2 ? me(Object(a), !0).forEach(function(t) {
      Er(e, t, a[t]);
    }) : Object.getOwnPropertyDescriptors ? Object.defineProperties(e, Object.getOwnPropertyDescriptors(a)) : me(Object(a)).forEach(function(t) {
      Object.defineProperty(e, t, Object.getOwnPropertyDescriptor(a, t));
    });
  }
  return e;
}
function Er(e, r, a) {
  return (r = Rr(r)) in e ? Object.defineProperty(e, r, { value: a, enumerable: !0, configurable: !0, writable: !0 }) : e[r] = a, e;
}
function Rr(e) {
  var r = wr(e, "string");
  return typeof r == "symbol" ? r : r + "";
}
function wr(e, r) {
  if (typeof e != "object" || !e) return e;
  var a = e[Symbol.toPrimitive];
  if (a !== void 0) {
    var t = a.call(e, r);
    if (typeof t != "object") return t;
    throw new TypeError("@@toPrimitive must return a primitive value.");
  }
  return (r === "string" ? String : Number)(e);
}
var Ie = (e, r) => ne(e, "radiusAxis", r), Ir = S([Ie], (e) => {
  if (e != null)
    return {
      scale: e
    };
}), Sr = S([ra, Ie], (e, r) => {
  if (!(e == null || r == null))
    return H(H({}, e), {}, {
      scale: r
    });
}), Lr = (e, r, a, t) => X(e, "radiusAxis", r, t), Se = (e, r, a) => ea(e, a), Le = (e, r, a) => ne(e, "angleAxis", a), Dr = S([Se, Le], (e, r) => {
  if (!(e == null || r == null))
    return H(H({}, e), {}, {
      scale: r
    });
}), Tr = (e, r, a, t) => X(e, "angleAxis", a, t), $r = (e, r, a) => aa(e, a), Cr = S([Se, Le, re, $r], (e, r, a, t) => {
  if (!(a == null || r == null || t == null))
    return {
      scale: r,
      type: e.type,
      dataKey: e.dataKey,
      cx: a.cx,
      cy: a.cy,
      range: t
    };
}), _r = (e, r, a, t, n) => n, Nr = S([Qe, Sr, Lr, Dr, Tr], (e, r, a, t, n) => qe(e, "radiusAxis") ? se(r, a, !1) : se(t, n, !1)), Fr = S([Ka, _r], (e, r) => {
  if (e != null) {
    var a = e.find((t) => t.type === "radar" && r === t.id);
    return a == null ? void 0 : a.dataKey;
  }
}), Kr = S([Ir, Cr, Ye, Fr, Nr], (e, r, a, t, n) => {
  var i = a.chartData, l = a.dataStartIndex, s = a.dataEndIndex;
  if (!(e == null || r == null || i == null || n == null || t == null)) {
    var u = i.slice(l, s + 1);
    return Jr({
      radiusAxis: e,
      angleAxis: r,
      displayedData: u,
      dataKey: t,
      bandSize: n
    });
  }
}), Br = ["id", "dotFill", "unthemedColors"], Wr = ["shape", "isRange", "connectNulls", "dotFill", "fillObject"];
function W() {
  return W = Object.assign ? Object.assign.bind() : function(e) {
    for (var r = 1; r < arguments.length; r++) {
      var a = arguments[r];
      for (var t in a) ({}).hasOwnProperty.call(a, t) && (e[t] = a[t]);
    }
    return e;
  }, W.apply(null, arguments);
}
function pe(e, r) {
  var a = Object.keys(e);
  if (Object.getOwnPropertySymbols) {
    var t = Object.getOwnPropertySymbols(e);
    r && (t = t.filter(function(n) {
      return Object.getOwnPropertyDescriptor(e, n).enumerable;
    })), a.push.apply(a, t);
  }
  return a;
}
function b(e) {
  for (var r = 1; r < arguments.length; r++) {
    var a = arguments[r] != null ? arguments[r] : {};
    r % 2 ? pe(Object(a), !0).forEach(function(t) {
      Mr(e, t, a[t]);
    }) : Object.getOwnPropertyDescriptors ? Object.defineProperties(e, Object.getOwnPropertyDescriptors(a)) : pe(Object(a)).forEach(function(t) {
      Object.defineProperty(e, t, Object.getOwnPropertyDescriptor(a, t));
    });
  }
  return e;
}
function Mr(e, r, a) {
  return (r = zr(r)) in e ? Object.defineProperty(e, r, { value: a, enumerable: !0, configurable: !0, writable: !0 }) : e[r] = a, e;
}
function zr(e) {
  var r = Vr(e, "string");
  return typeof r == "symbol" ? r : r + "";
}
function Vr(e, r) {
  if (typeof e != "object" || !e) return e;
  var a = e[Symbol.toPrimitive];
  if (a !== void 0) {
    var t = a.call(e, r);
    if (typeof t != "object") return t;
    throw new TypeError("@@toPrimitive must return a primitive value.");
  }
  return (r === "string" ? String : Number)(e);
}
function De(e, r) {
  if (e == null) return {};
  var a, t, n = Gr(e, r);
  if (Object.getOwnPropertySymbols) {
    var i = Object.getOwnPropertySymbols(e);
    for (t = 0; t < i.length; t++) a = i[t], r.indexOf(a) === -1 && {}.propertyIsEnumerable.call(e, a) && (n[a] = e[a]);
  }
  return n;
}
function Gr(e, r) {
  if (e == null) return {};
  var a = {};
  for (var t in e) if ({}.hasOwnProperty.call(e, t)) {
    if (r.indexOf(t) !== -1) continue;
    a[t] = e[t];
  }
  return a;
}
function M(e, r) {
  return e && e !== "none" ? e : r;
}
var Ur = (e, r, a) => {
  var t = e.dataKey, n = e.name, i = e.stroke, l = e.fill, s = e.legendType, u = e.hide, d = e.dot;
  return [{
    inactive: u,
    dataKey: t,
    type: s,
    // the same colors as the dots get in RadarDotsWrapper
    // Radar keeps its default legend icons with a theme too, only a dot symbol changes them
    dot: ha(d, {
      fill: r ?? l,
      stroke: i
    }, !1),
    color: M(i, l),
    fill: a,
    value: ke(n, t),
    payload: e
  }];
}, Zr = /* @__PURE__ */ o.memo((e) => {
  var r = e.dataKey, a = e.stroke, t = e.strokeWidth, n = e.fill, i = e.name, l = e.hide, s = e.tooltipType, u = e.id, d = {
    /*
     * I suppose this here _could_ return props.points
     * because while Radar does not support item tooltip mode, it _could_ support it.
     * But when I actually do return the points here, a defaultIndex test starts failing.
     * So, undefined it is.
     */
    dataDefinedOnItem: void 0,
    getPosition: je,
    settings: {
      stroke: a,
      strokeWidth: t,
      fill: n,
      nameKey: void 0,
      // RadarChart does not have nameKey unfortunately
      dataKey: r,
      name: ke(i, r),
      hide: l,
      type: s,
      color: M(a, n),
      unit: "",
      // why doesn't Radar support unit?
      graphicalItemId: u,
      ignoreDataEntryColors: !0
    }
  };
  return /* @__PURE__ */ o.createElement(ba, {
    tooltipEntrySettings: d
  });
});
function Hr(e) {
  var r = e.points, a = e.props, t = a.dot, n = a.dataKey;
  a.id;
  var i = a.dotFill, l = a.unthemedColors, s = De(a, Br), u = _(s);
  return /* @__PURE__ */ o.createElement(Da, {
    points: r,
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
function Jr(e) {
  var r = e.radiusAxis, a = e.angleAxis, t = e.displayedData, n = e.dataKey, i = e.bandSize, l = a.cx, s = a.cy, u = !1, d = [], g = a.range[0] > a.range[1], m = a.type !== "number" && g ? i ?? 0 : 0;
  t.forEach((f, c) => {
    var y, x, A = ue(f, a.dataKey, c), O = ue(f, n), k = ((y = a.scale.map(A)) !== null && y !== void 0 ? y : 0) + m, P = Array.isArray(O) ? kr(O) : O, v = ce(P) ? NaN : (x = r.scale.map(P)) !== null && x !== void 0 ? x : 0;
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
      var c, y = f.value[0], x = ce(y) ? NaN : (c = r.scale.map(y)) !== null && c !== void 0 ? c : 0;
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
function Xr(e) {
  var r = e.showLabels, a = e.points, t = e.children, n = a.map((i) => {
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
  return /* @__PURE__ */ o.createElement(wa, {
    value: r ? n : void 0
  }, t);
}
function Yr(e) {
  var r = e.points, a = e.baseLinePoints, t = e.props;
  if (r == null)
    return null;
  var n = t.shape, i = t.isRange, l = t.connectNulls;
  t.dotFill;
  var s = t.fillObject, u = De(t, Wr), d = s == null ? t.fill : Ia(Ee(t.id)), g = (f) => {
    var c = t.onMouseEnter;
    c && c(t, f);
  }, m = (f) => {
    var c = t.onMouseLeave;
    c && c(t, f);
  }, p;
  return /* @__PURE__ */ o.isValidElement(n) ? p = /* @__PURE__ */ o.cloneElement(n, b(b({}, u), {}, {
    fill: d,
    points: r
  })) : typeof n == "function" ? p = n(b(b({}, u), {}, {
    fill: d,
    points: r
  })) : p = /* @__PURE__ */ o.createElement(Sa, W({}, La(t), {
    fill: d,
    onMouseEnter: g,
    onMouseLeave: m,
    points: r,
    baseLinePoints: i ? a : void 0,
    connectNulls: l
  })), /* @__PURE__ */ o.createElement(K, {
    className: "recharts-radar-polygon"
  }, p, /* @__PURE__ */ o.createElement(Hr, {
    props: t,
    points: r
  }));
}
var qr = (e, r) => e == null ? [] : r === 1 ? e.flatMap((a) => a.status === "removed" ? [] : [a.next]) : e.flatMap((a) => a.status === "removed" ? [] : a.status === "matched" ? [b(b({}, a.next), {}, {
  x: Z(a.prev.x, a.next.x, r),
  y: Z(a.prev.y, a.next.y, r)
})] : [b(b({}, a.next), {}, {
  x: Z(a.next.cx, a.next.x, r),
  y: Z(a.next.cy, a.next.y, r)
})]);
function Qr(e) {
  var r = e.props, a = e.previousPointsRef, t = e.previousBaseLinePointsRef, n = r.points, i = r.baseLinePoints, l = r.isAnimationActive, s = r.animationBegin, u = r.animationDuration, d = r.animationEasing, g = r.animationMatchBy, m = r.animationInterpolateFn, p = r.onAnimationStart, f = r.onAnimationEnd, c = Oa(r, t), y = c.startValue, x = ja(y ?? null, i, g), A = ka(p, f), O = A.isAnimating, k = A.handleAnimationStart, P = A.handleAnimationEnd, v = Oe();
  return v == null ? null : /* @__PURE__ */ o.createElement(Xr, {
    showLabels: !O,
    points: n
  }, /* @__PURE__ */ o.createElement(Ea, {
    animationInput: r,
    animationIdPrefix: "recharts-radar-",
    items: n,
    previousItemsRef: a,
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
    var $ = T === 1 ? i : m(x, T, v);
    return c.syncStepValue($, T), /* @__PURE__ */ o.createElement(Yr, {
      points: D,
      baseLinePoints: $,
      props: r
    });
  }), /* @__PURE__ */ o.createElement(Ra, {
    label: r.label
  }), r.children);
}
function et(e) {
  var r = o.useRef(void 0), a = o.useRef(void 0);
  return /* @__PURE__ */ o.createElement(Qr, {
    props: e,
    previousPointsRef: r,
    previousBaseLinePointsRef: a
  });
}
var ee = {
  activeDot: !0,
  angleAxisId: 0,
  animationBegin: 0,
  animationDuration: 1500,
  animationEasing: "ease",
  animationMatchBy: da,
  animationInterpolateFn: qr,
  dot: !1,
  hide: !1,
  isAnimationActive: "auto",
  label: !1,
  legendType: "rect",
  radiusAxisId: 0,
  zIndex: xe.area
};
function at(e) {
  var r = e.hide, a = e.className, t = e.points;
  if (r)
    return null;
  var n = z("recharts-radar", a);
  return /* @__PURE__ */ o.createElement(te, {
    zIndex: e.zIndex
  }, /* @__PURE__ */ o.createElement(K, {
    className: n
  }, e.fillObject != null && /* @__PURE__ */ o.createElement("defs", null, /* @__PURE__ */ o.createElement(Pa, {
    id: Ee(e.id),
    fillObject: e.fillObject,
    color: e.fill
  })), /* @__PURE__ */ o.createElement(et, e)), /* @__PURE__ */ o.createElement(Aa, {
    points: t,
    mainColor: M(e.stroke, e.fill),
    itemDataKey: e.dataKey,
    activeDot: e.activeDot,
    themedActiveStyles: e.themedActiveStyles
  }));
}
function rt(e) {
  var r = xa(), a = C((t) => Kr(t, e.radiusAxisId, e.angleAxisId, r, e.id));
  return (a == null ? void 0 : a.points) == null ? null : /* @__PURE__ */ o.createElement(at, W({}, e, {
    points: a == null ? void 0 : a.points,
    baseLinePoints: a == null ? void 0 : a.baseLinePoints,
    isRange: a == null ? void 0 : a.isRange
  }));
}
function Te(e) {
  var r, a, t, n, i, l, s, u, d, g, m = be(e.fill), p = m.color, f = m.fillObject, c = b(b({}, e), {}, {
    fill: p
  }), y = ta(), x = na({
    dataKey: c.dataKey,
    angleAxisId: (r = c.angleAxisId) !== null && r !== void 0 ? r : ee.angleAxisId,
    radiusAxisId: (a = c.radiusAxisId) !== null && a !== void 0 ? a : ee.radiusAxisId
  }), A = ia(x, c), O = la(x, c), k = f ?? O, P = oa(A), v = ae(A, c, void 0), D = v == null ? void 0 : v.strokeDasharray, T = sa(c), $ = ua(A, c), V = b(b({}, c), {}, {
    dataKey: x,
    activeDot: c.activeDot,
    // the legend shows the same symbol as the dots, unless legendType says otherwise
    legendType: (t = c.legendType) !== null && t !== void 0 ? t : ca(c.dot),
    fill: (n = c.fill) !== null && n !== void 0 ? n : v == null ? void 0 : v.fill,
    fillOpacity: (i = c.fillOpacity) !== null && i !== void 0 ? i : v == null ? void 0 : v.fillOpacity,
    stroke: (l = c.stroke) !== null && l !== void 0 ? l : v == null ? void 0 : v.stroke,
    strokeOpacity: (s = c.strokeOpacity) !== null && s !== void 0 ? s : v == null ? void 0 : v.strokeOpacity,
    strokeWidth: (u = c.strokeWidth) !== null && u !== void 0 ? u : v == null ? void 0 : v.strokeWidth,
    strokeDasharray: (d = c.strokeDasharray) !== null && d !== void 0 ? d : Array.isArray(D) ? D.join(",") : D
  }), h = J(V, ee), G = (g = c.fill) !== null && g !== void 0 ? g : y == null ? h.fill : M(h.stroke, v == null ? void 0 : v.fill), j = va(M(h.stroke, h.fill));
  return /* @__PURE__ */ o.createElement(fa, {
    id: h.id,
    type: "radar"
  }, (F) => /* @__PURE__ */ o.createElement(o.Fragment, null, /* @__PURE__ */ o.createElement(ya, {
    type: "radar",
    id: F,
    data: void 0,
    dataKey: h.dataKey,
    hide: h.hide,
    angleAxisId: h.angleAxisId,
    radiusAxisId: h.radiusAxisId
  }), /* @__PURE__ */ o.createElement(ma, {
    legendPayload: Ur(h, G, k)
  }), /* @__PURE__ */ o.createElement(Zr, {
    dataKey: h.dataKey,
    stroke: h.stroke,
    strokeWidth: h.strokeWidth,
    fill: h.fill,
    name: h.name,
    hide: h.hide,
    tooltipType: h.tooltipType,
    id: F
  }), /* @__PURE__ */ o.createElement(pa, {
    value: P
  }, /* @__PURE__ */ o.createElement(ga, {
    value: j
  }, /* @__PURE__ */ o.createElement(rt, W({}, h, {
    id: F,
    dotFill: G,
    fillObject: k,
    unthemedColors: T,
    themedActiveStyles: $
  }))))));
}
Te.displayName = "Radar";
function ge(e, r) {
  var a = Object.keys(e);
  if (Object.getOwnPropertySymbols) {
    var t = Object.getOwnPropertySymbols(e);
    r && (t = t.filter(function(n) {
      return Object.getOwnPropertyDescriptor(e, n).enumerable;
    })), a.push.apply(a, t);
  }
  return a;
}
function he(e) {
  for (var r = 1; r < arguments.length; r++) {
    var a = arguments[r] != null ? arguments[r] : {};
    r % 2 ? ge(Object(a), !0).forEach(function(t) {
      tt(e, t, a[t]);
    }) : Object.getOwnPropertyDescriptors ? Object.defineProperties(e, Object.getOwnPropertyDescriptors(a)) : ge(Object(a)).forEach(function(t) {
      Object.defineProperty(e, t, Object.getOwnPropertyDescriptor(a, t));
    });
  }
  return e;
}
function tt(e, r, a) {
  return (r = nt(r)) in e ? Object.defineProperty(e, r, { value: a, enumerable: !0, configurable: !0, writable: !0 }) : e[r] = a, e;
}
function nt(e) {
  var r = it(e, "string");
  return typeof r == "symbol" ? r : r + "";
}
function it(e, r) {
  if (typeof e != "object" || !e) return e;
  var a = e[Symbol.toPrimitive];
  if (a !== void 0) {
    var t = a.call(e, r);
    if (typeof t != "object") return t;
    throw new TypeError("@@toPrimitive must return a primitive value.");
  }
  return (r === "string" ? String : Number)(e);
}
var lt = ["axis"], ot = he(he({}, Wa), {}, {
  layout: "centric",
  startAngle: 90,
  endAngle: -270
}), st = /* @__PURE__ */ o.forwardRef((e, r) => {
  var a = J(e, ot);
  return /* @__PURE__ */ o.createElement(Ba, {
    chartName: "RadarChart",
    defaultTooltipEventType: "axis",
    validateTooltipEventTypes: lt,
    tooltipPayloadSearcher: Ta,
    categoricalChartProps: a,
    ref: r
  });
});
function vt({ data: e, categoryKey: r, series: a, title: t, height: n, motion: i, tooltip: l, legendPosition: s, chartTheme: u, outerRadius: d = 78, startAngle: g = 90, spokes: m = !0, scaleMax: p, valueLabels: f = !1, grid: c = !0, opacity: y = 0.2, strokeWidth: x = 2, gridType: A = "polygon", ...O }) {
  const k = $a(u);
  return N.jsx(Ca, { legendPosition: s, legendItems: a, title: t, height: n, chartTheme: u, children: N.jsxs(st, { data: e, outerRadius: `${d}%`, startAngle: g, endAngle: g - 360, children: [c && N.jsx(Re, { gridType: A, radialLines: m, stroke: k.gridStroke }), N.jsx(za, { dataKey: r, tick: k.axis.tick }), N.jsx(we, { domain: p ? [0, p] : void 0, axisLine: !1, tick: !1 }), a.map((P) => o.createElement(Te, { ...Na(O, k.surface, (i == null ? void 0 : i.enabled) !== !1), key: P.key, name: P.label, dataKey: P.key, stroke: P.strokeColor ?? P.color, fill: P.color, fillOpacity: y, strokeDasharray: P.dash, label: f, strokeWidth: x, ..._a(i) })), N.jsx(Fa, { options: l, motionEnabled: (i == null ? void 0 : i.enabled) !== !1, cursor: { fill: "none", strokeDasharray: "3 3" } })] }) });
}
export {
  vt as RadarChart
};
