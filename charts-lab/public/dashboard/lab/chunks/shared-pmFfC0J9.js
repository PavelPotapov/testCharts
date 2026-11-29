import { q as Xe, dg as ut, dh as fe, di as ct, dj as de, dk as ft, dl as dt, dm as yt, dn as Ye, dp as vt, dq as mt, dr as ht, aB as pt, r as v, l as Ge, F as J, aV as bt, ds as ue, dt as gt, W as B, bs as xt, aZ as Je, ae as N, cZ as wt, i as Qe, ad as jt, c_ as Z, _ as et, du as ye, dv as tt, x as V, dw as Ot, dx as St, aD as ge, cK as At, d4 as Pt, bX as Et, dy as Tt, ag as Bt, u as be, aq as Dt, d7 as kt, d6 as $t, Z as It, D as oe, bN as Rt, ak as Ct, av as Nt, dz as Mt, bl as Lt, dA as _t, dB as zt, dC as Wt, dD as Ft, dE as Kt, dF as Vt, dG as Zt, dH as Ht, dI as qt, j as p, dJ as Q, ap as Ut, dK as Xt, bU as Yt, a$ as Gt, dL as Jt, dM as Qt, dN as er, bR as xe } from "./dash-entry-FlI7fUkx.js";
function tr(e, t) {
  const r = /* @__PURE__ */ new Map();
  for (let n = 0; n < e.length; n++) {
    const a = e[n], i = t(a, n, e);
    r.has(i) || r.set(i, a);
  }
  return Array.from(r.values());
}
function rr(e, t) {
  return function(...r) {
    return e.apply(this, r.slice(0, t));
  };
}
function rt(e) {
  return e;
}
function nr(e) {
  return function(t) {
    return Xe(t, e);
  };
}
function nt(e, t, r) {
  return typeof r != "function" ? nt(e, t, () => {
  }) : ve(e, t, function n(a, i, s, l, u, c) {
    const o = r(a, i, s, l, u, c);
    return o !== void 0 ? !!o : ve(a, i, n, c, !1);
  }, /* @__PURE__ */ new Map(), !0);
}
function ve(e, t, r, n, a = !1) {
  if (t === e) return !0;
  switch (typeof t) {
    case "object":
      return ar(e, t, r, n, a);
    case "function":
      return Object.keys(t).length > 0 ? ve(e, Object.assign({}, t), r, n, a) : fe(e, t);
    default:
      return ut(e) ? a ? typeof t == "string" ? t === "" : !0 : fe(e, t) : fe(e, t);
  }
}
function ar(e, t, r, n, a = !1) {
  if (t == null) return !0;
  if (Array.isArray(t)) return at(e, t, r, n);
  if (t instanceof Map) return ir(e, t, r, n);
  if (t instanceof Set) return lr(e, t, r, n);
  const i = Object.keys(t);
  if (e == null) return a && i.length === 0;
  if (a)
    ct(e) && (e = Object(e));
  else {
    if (de(t) === "[object Error]") return de(e) === "[object Error]" && e.name === t.name && e.message === t.message;
    const s = de(e);
    if (s !== "[object Object]" && s !== "[object Arguments]") return !1;
  }
  if (i.length === 0) return !0;
  if (n != null && n.has(t)) return n.get(t) === e;
  n == null || n.set(t, e);
  try {
    for (let s = 0; s < i.length; s++) {
      const l = i[s];
      if (!(l in e) || t[l] === void 0 && e[l] !== void 0 || t[l] === null && e[l] !== null || !r(e[l], t[l], l, e, t, n)) return !1;
    }
    return !0;
  } finally {
    n == null || n.delete(t);
  }
}
function ir(e, t, r, n) {
  if (t.size === 0) return !0;
  if (!(e instanceof Map)) return !1;
  for (const [a, i] of t.entries()) if (r(e.get(a), i, a, e, t, n) === !1) return !1;
  return !0;
}
function at(e, t, r, n) {
  if (t.length === 0) return !0;
  if (!Array.isArray(e)) return !1;
  const a = /* @__PURE__ */ new Set();
  for (let i = 0; i < t.length; i++) {
    const s = t[i];
    let l = !1;
    for (let u = 0; u < e.length; u++) {
      if (a.has(u)) continue;
      const c = e[u];
      let o = !1;
      if (r(c, s, i, e, t, n) && (o = !0), o) {
        a.add(u), l = !0;
        break;
      }
    }
    if (!l) return !1;
  }
  return !0;
}
function lr(e, t, r, n) {
  return t.size === 0 ? !0 : e instanceof Set ? at([...e], [...t], r, n) : !1;
}
function it(e, t) {
  return nt(e, t, () => {
  });
}
function lt(e) {
  return ft(e);
}
function or(e) {
  return e = lt(e), (t) => it(t, e);
}
function sr(e, t) {
  let r;
  if (Array.isArray(t) ? r = t : typeof t == "string" && dt(t) && !(t in Object(e)) ? r = yt(t) : r = [t], r.length === 0) return !1;
  let n = e;
  for (let a = 0; a < r.length; a++) {
    const i = Ye(r[a]);
    if ((n == null || !vt(n, i)) && !((Array.isArray(n) || mt(n)) && ht(i) && Number(i) < n.length))
      return !1;
    n = n[i];
  }
  return !0;
}
function ur(e, t) {
  switch (typeof e) {
    case "object":
      Object.is(e == null ? void 0 : e.valueOf(), -0) && (e = "-0");
      break;
    case "number":
      e = Ye(e);
  }
  return t = lt(t), function(r) {
    const n = Xe(r, e);
    return n === void 0 ? sr(r, e) : t === void 0 ? n === void 0 : it(n, t);
  };
}
function cr(e) {
  if (e == null) return rt;
  switch (typeof e) {
    case "function":
      return e;
    case "object":
      return Array.isArray(e) && e.length === 2 ? ur(e[0], e[1]) : or(e);
    default:
      return nr(e);
  }
}
function fr(e) {
  return e === 0 ? 0 : e;
}
function we(e, t = rt) {
  return pt(e) ? tr(Array.from(e), rr(cr(t), 1)).map(fr) : [];
}
function dr(e, t, r) {
  return t === !0 ? we(e, r) : typeof t == "function" ? we(e, t) : e;
}
function yr(e, t) {
  return pr(e) || hr(e, t) || mr(e, t) || vr();
}
function vr() {
  throw new TypeError(`Invalid attempt to destructure non-iterable instance.
In order to be iterable, non-array objects must have a [Symbol.iterator]() method.`);
}
function mr(e, t) {
  if (e) {
    if (typeof e == "string") return je(e, t);
    var r = {}.toString.call(e).slice(8, -1);
    return r === "Object" && e.constructor && (r = e.constructor.name), r === "Map" || r === "Set" ? Array.from(e) : r === "Arguments" || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(r) ? je(e, t) : void 0;
  }
}
function je(e, t) {
  (t == null || t > e.length) && (t = e.length);
  for (var r = 0, n = Array(t); r < t; r++) n[r] = e[r];
  return n;
}
function hr(e, t) {
  var r = e == null ? null : typeof Symbol < "u" && e[Symbol.iterator] || e["@@iterator"];
  if (r != null) {
    var n, a, i, s, l = [], u = !0, c = !1;
    try {
      if (i = (r = r.call(e)).next, t !== 0) for (; !(u = (n = i.call(r)).done) && (l.push(n.value), l.length !== t); u = !0) ;
    } catch (o) {
      c = !0, a = o;
    } finally {
      try {
        if (!u && r.return != null && (s = r.return(), Object(s) !== s)) return;
      } finally {
        if (c) throw a;
      }
    }
    return l;
  }
}
function pr(e) {
  if (Array.isArray(e)) return e;
}
var Oe = 1;
function br(e, t) {
  return Math.abs(e.height - t.height) > Oe || Math.abs(e.width - t.width) > Oe;
}
function gr(e) {
  var t = e.getBoundingClientRect();
  return {
    height: t.height,
    left: t.left,
    top: t.top,
    width: t.width
  };
}
function xr() {
  var e = arguments.length > 0 && arguments[0] !== void 0 ? arguments[0] : [], t = v.useState({
    height: 0,
    left: 0,
    top: 0,
    width: 0
  }), r = yr(t, 2), n = r[0], a = r[1], i = v.useRef(null), s = v.useRef(null), l = v.useRef(n), u = v.useCallback(() => {
    var o = s.current;
    if (o != null) {
      var d = gr(o);
      br(d, l.current) && (l.current = d, a(d));
    }
  }, []), c = v.useCallback((o) => {
    var d;
    if (s.current = o, (d = i.current) === null || d === void 0 || d.disconnect(), i.current = null, o != null && (u(), typeof ResizeObserver < "u")) {
      var y = new ResizeObserver(u);
      y.observe(o), i.current = y;
    }
  }, [u]);
  return v.useEffect(u, [u, ...e]), [n, c];
}
function me() {
  return me = Object.assign ? Object.assign.bind() : function(e) {
    for (var t = 1; t < arguments.length; t++) {
      var r = arguments[t];
      for (var n in r) ({}).hasOwnProperty.call(r, n) && (e[n] = r[n]);
    }
    return e;
  }, me.apply(null, arguments);
}
function Se(e, t) {
  var r = Object.keys(e);
  if (Object.getOwnPropertySymbols) {
    var n = Object.getOwnPropertySymbols(e);
    t && (n = n.filter(function(a) {
      return Object.getOwnPropertyDescriptor(e, a).enumerable;
    })), r.push.apply(r, n);
  }
  return r;
}
function _(e) {
  for (var t = 1; t < arguments.length; t++) {
    var r = arguments[t] != null ? arguments[t] : {};
    t % 2 ? Se(Object(r), !0).forEach(function(n) {
      wr(e, n, r[n]);
    }) : Object.getOwnPropertyDescriptors ? Object.defineProperties(e, Object.getOwnPropertyDescriptors(r)) : Se(Object(r)).forEach(function(n) {
      Object.defineProperty(e, n, Object.getOwnPropertyDescriptor(r, n));
    });
  }
  return e;
}
function wr(e, t, r) {
  return (t = jr(t)) in e ? Object.defineProperty(e, t, { value: r, enumerable: !0, configurable: !0, writable: !0 }) : e[t] = r, e;
}
function jr(e) {
  var t = Or(e, "string");
  return typeof t == "symbol" ? t : t + "";
}
function Or(e, t) {
  if (typeof e != "object" || !e) return e;
  var r = e[Symbol.toPrimitive];
  if (r !== void 0) {
    var n = r.call(e, t);
    if (typeof n != "object") return n;
    throw new TypeError("@@toPrimitive must return a primitive value.");
  }
  return (t === "string" ? String : Number)(e);
}
function Sr(e, t) {
  return Tr(e) || Er(e, t) || Pr(e, t) || Ar();
}
function Ar() {
  throw new TypeError(`Invalid attempt to destructure non-iterable instance.
In order to be iterable, non-array objects must have a [Symbol.iterator]() method.`);
}
function Pr(e, t) {
  if (e) {
    if (typeof e == "string") return Ae(e, t);
    var r = {}.toString.call(e).slice(8, -1);
    return r === "Object" && e.constructor && (r = e.constructor.name), r === "Map" || r === "Set" ? Array.from(e) : r === "Arguments" || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(r) ? Ae(e, t) : void 0;
  }
}
function Ae(e, t) {
  (t == null || t > e.length) && (t = e.length);
  for (var r = 0, n = Array(t); r < t; r++) n[r] = e[r];
  return n;
}
function Er(e, t) {
  var r = e == null ? null : typeof Symbol < "u" && e[Symbol.iterator] || e["@@iterator"];
  if (r != null) {
    var n, a, i, s, l = [], u = !0, c = !1;
    try {
      if (i = (r = r.call(e)).next, t !== 0) for (; !(u = (n = i.call(r)).done) && (l.push(n.value), l.length !== t); u = !0) ;
    } catch (o) {
      c = !0, a = o;
    } finally {
      try {
        if (!u && r.return != null && (s = r.return(), Object(s) !== s)) return;
      } finally {
        if (c) throw a;
      }
    }
    return l;
  }
}
function Tr(e) {
  if (Array.isArray(e)) return e;
}
function Br(e) {
  return Array.isArray(e) && ue(e[0]) && ue(e[1]) ? e.join(" ~ ") : e;
}
var Dr = {
  contentStyle: {
    margin: 0,
    padding: 10,
    backgroundColor: "#fff",
    border: "1px solid #ccc",
    whiteSpace: "nowrap"
  },
  itemStyle: {
    display: "block",
    paddingTop: 4,
    paddingBottom: 4,
    color: "#000"
  },
  labelStyle: {
    margin: 0
  }
}, Pe = {
  separator: " : ",
  accessibilityLayer: !1
};
function kr(e, t) {
  return t == null ? e : gt(e, t);
}
var $r = (e) => {
  var t, r, n, a, i, s = Ge((T) => ({
    typography: T.typography,
    tooltip: T.tooltip
  }), {}, {
    tooltip: Dr
  }), l = e.separator, u = l === void 0 ? Pe.separator : l, c = e.contentStyle, o = e.itemStyle, d = e.labelStyle, y = e.payload, f = e.formatter, h = e.itemSorter, m = e.wrapperClassName, A = e.labelClassName, P = e.label, j = e.labelFormatter, O = e.accessibilityLayer, b = O === void 0 ? Pe.accessibilityLayer : O, E = (t = s == null ? void 0 : s.tooltip) !== null && t !== void 0 ? t : {}, D = (r = s == null ? void 0 : s.typography) !== null && r !== void 0 ? r : {}, k = (n = E.contentStyle) !== null && n !== void 0 ? n : {}, g = (a = E.itemStyle) !== null && a !== void 0 ? a : {}, x = (i = E.labelStyle) !== null && i !== void 0 ? i : {}, S = () => {
    if (y && y.length) {
      var T = {
        padding: 0,
        margin: 0
      }, q = kr(y, h), K = q.map((C, ee) => {
        if (!C || C.type === "none")
          return null;
        var ae = C.formatter || f || Br, ie = C.value, te = C.name, U = ie, I = te;
        if (ae) {
          var X = ae(ie, te, C, ee, y);
          if (Array.isArray(X)) {
            var le = Sr(X, 2);
            U = le[0], I = le[1];
          } else if (X != null)
            U = X;
          else
            return null;
        }
        var ce = _(_(_(_({}, D), g), C.color ? {
          color: C.color
        } : {}), o);
        return /* @__PURE__ */ v.createElement("li", {
          className: "recharts-tooltip-item",
          key: "tooltip-item-".concat(ee),
          style: ce
        }, ue(I) ? /* @__PURE__ */ v.createElement("span", {
          className: "recharts-tooltip-item-name"
        }, I) : null, ue(I) ? /* @__PURE__ */ v.createElement("span", {
          className: "recharts-tooltip-item-separator"
        }, u) : null, /* @__PURE__ */ v.createElement("span", {
          className: "recharts-tooltip-item-value"
        }, U), /* @__PURE__ */ v.createElement("span", {
          className: "recharts-tooltip-item-unit"
        }, C.unit || ""));
      });
      return /* @__PURE__ */ v.createElement("ul", {
        className: "recharts-tooltip-item-list",
        style: T
      }, K);
    }
    return null;
  }, w = _(_(_({}, D), k), c), z = _(_(_({}, D), x), d), R = !bt(P), $ = R ? P : "", W = J("recharts-default-tooltip", m), F = J("recharts-tooltip-label", A);
  R && j && y !== void 0 && y !== null && ($ = j(P, y));
  var M = b ? {
    role: "status",
    "aria-live": "assertive"
  } : {};
  return /* @__PURE__ */ v.createElement("div", me({
    className: W,
    style: w
  }, M), /* @__PURE__ */ v.createElement("p", {
    className: F,
    style: z
  }, /* @__PURE__ */ v.isValidElement($) ? $ : "".concat($)), S());
}, re = "recharts-tooltip-wrapper", Ir = {
  visibility: "hidden"
};
function Rr(e) {
  var t = e.coordinate, r = e.translateX, n = e.translateY;
  return J(re, {
    ["".concat(re, "-right")]: B(r) && t && B(t.x) && r >= t.x,
    ["".concat(re, "-left")]: B(r) && t && B(t.x) && r < t.x,
    ["".concat(re, "-bottom")]: B(n) && t && B(t.y) && n >= t.y,
    ["".concat(re, "-top")]: B(n) && t && B(t.y) && n < t.y
  });
}
function Ee(e) {
  var t = e.allowEscapeViewBox, r = e.coordinate, n = e.key, a = e.offset, i = e.position, s = e.reverseDirection, l = e.tooltipDimension, u = e.viewBox, c = e.viewBoxDimension;
  if (i && B(i[n]))
    return i[n];
  var o = r[n] - l - (a > 0 ? a : 0), d = r[n] + a;
  if (t[n])
    return s[n] ? o : d;
  var y = u[n];
  if (y == null)
    return 0;
  if (s[n]) {
    var f = o, h = y;
    return f < h ? Math.max(d, y) : Math.max(o, y);
  }
  if (c == null)
    return 0;
  var m = d + l, A = y + c;
  return m > A ? Math.max(o, y) : Math.max(d, y);
}
function Cr(e) {
  var t = e.translateX, r = e.translateY, n = e.useTranslate3d;
  return {
    transform: n ? "translate3d(".concat(t, "px, ").concat(r, "px, 0)") : "translate(".concat(t, "px, ").concat(r, "px)")
  };
}
function Nr(e) {
  var t = e.allowEscapeViewBox, r = e.coordinate, n = e.offsetTop, a = e.offsetLeft, i = e.position, s = e.reverseDirection, l = e.tooltipBox, u = e.useTranslate3d, c = e.viewBox, o, d, y;
  return l && l.height > 0 && l.width > 0 && r ? (d = Ee({
    allowEscapeViewBox: t,
    coordinate: r,
    key: "x",
    offset: a,
    position: i,
    reverseDirection: s,
    tooltipDimension: l.width,
    viewBox: c,
    viewBoxDimension: c.width
  }), y = Ee({
    allowEscapeViewBox: t,
    coordinate: r,
    key: "y",
    offset: n,
    position: i,
    reverseDirection: s,
    tooltipDimension: l.height,
    viewBox: c,
    viewBoxDimension: c.height
  }), o = Cr({
    translateX: d,
    translateY: y,
    useTranslate3d: u
  })) : o = Ir, {
    cssProperties: o,
    cssClasses: Rr({
      translateX: d,
      translateY: y,
      coordinate: r
    })
  };
}
function Te(e, t) {
  var r = Object.keys(e);
  if (Object.getOwnPropertySymbols) {
    var n = Object.getOwnPropertySymbols(e);
    t && (n = n.filter(function(a) {
      return Object.getOwnPropertyDescriptor(e, a).enumerable;
    })), r.push.apply(r, n);
  }
  return r;
}
function Y(e) {
  for (var t = 1; t < arguments.length; t++) {
    var r = arguments[t] != null ? arguments[t] : {};
    t % 2 ? Te(Object(r), !0).forEach(function(n) {
      Mr(e, n, r[n]);
    }) : Object.getOwnPropertyDescriptors ? Object.defineProperties(e, Object.getOwnPropertyDescriptors(r)) : Te(Object(r)).forEach(function(n) {
      Object.defineProperty(e, n, Object.getOwnPropertyDescriptor(r, n));
    });
  }
  return e;
}
function Mr(e, t, r) {
  return (t = Lr(t)) in e ? Object.defineProperty(e, t, { value: r, enumerable: !0, configurable: !0, writable: !0 }) : e[t] = r, e;
}
function Lr(e) {
  var t = _r(e, "string");
  return typeof t == "symbol" ? t : t + "";
}
function _r(e, t) {
  if (typeof e != "object" || !e) return e;
  var r = e[Symbol.toPrimitive];
  if (r !== void 0) {
    var n = r.call(e, t);
    if (typeof n != "object") return n;
    throw new TypeError("@@toPrimitive must return a primitive value.");
  }
  return (t === "string" ? String : Number)(e);
}
function Be(e, t) {
  return Kr(e) || Fr(e, t) || Wr(e, t) || zr();
}
function zr() {
  throw new TypeError(`Invalid attempt to destructure non-iterable instance.
In order to be iterable, non-array objects must have a [Symbol.iterator]() method.`);
}
function Wr(e, t) {
  if (e) {
    if (typeof e == "string") return De(e, t);
    var r = {}.toString.call(e).slice(8, -1);
    return r === "Object" && e.constructor && (r = e.constructor.name), r === "Map" || r === "Set" ? Array.from(e) : r === "Arguments" || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(r) ? De(e, t) : void 0;
  }
}
function De(e, t) {
  (t == null || t > e.length) && (t = e.length);
  for (var r = 0, n = Array(t); r < t; r++) n[r] = e[r];
  return n;
}
function Fr(e, t) {
  var r = e == null ? null : typeof Symbol < "u" && e[Symbol.iterator] || e["@@iterator"];
  if (r != null) {
    var n, a, i, s, l = [], u = !0, c = !1;
    try {
      if (i = (r = r.call(e)).next, t !== 0) for (; !(u = (n = i.call(r)).done) && (l.push(n.value), l.length !== t); u = !0) ;
    } catch (o) {
      c = !0, a = o;
    } finally {
      try {
        if (!u && r.return != null && (s = r.return(), Object(s) !== s)) return;
      } finally {
        if (c) throw a;
      }
    }
    return l;
  }
}
function Kr(e) {
  if (Array.isArray(e)) return e;
}
function Vr(e) {
  if (!(e.prefersReducedMotion && e.isAnimationActive === "auto") && e.isAnimationActive && e.active) {
    var t = typeof e.animationEasing == "string" ? e.animationEasing : "ease";
    return "transform ".concat(e.animationDuration, "ms ").concat(t);
  }
}
function ke(e) {
  return e != null && e.width > 0 && e.height > 0;
}
function Zr(e) {
  var t, r, n, a, i, s, l = xt(), u = v.useState(() => ({
    dismissed: !1,
    dismissedAtCoordinate: {
      x: 0,
      y: 0
    }
  })), c = Be(u, 2), o = c[0], d = c[1];
  v.useEffect(() => {
    var D = (k) => {
      if (k.key === "Escape") {
        var g, x, S, w;
        d({
          dismissed: !0,
          dismissedAtCoordinate: {
            x: (g = (x = e.coordinate) === null || x === void 0 ? void 0 : x.x) !== null && g !== void 0 ? g : 0,
            y: (S = (w = e.coordinate) === null || w === void 0 ? void 0 : w.y) !== null && S !== void 0 ? S : 0
          }
        });
      }
    };
    return document.addEventListener("keydown", D), () => {
      document.removeEventListener("keydown", D);
    };
  }, [(t = e.coordinate) === null || t === void 0 ? void 0 : t.x, (r = e.coordinate) === null || r === void 0 ? void 0 : r.y]), o.dismissed && (((n = (a = e.coordinate) === null || a === void 0 ? void 0 : a.x) !== null && n !== void 0 ? n : 0) !== o.dismissedAtCoordinate.x || ((i = (s = e.coordinate) === null || s === void 0 ? void 0 : s.y) !== null && i !== void 0 ? i : 0) !== o.dismissedAtCoordinate.y) && d(Y(Y({}, o), {}, {
    dismissed: !1
  }));
  var y = v.useState(null), f = Be(y, 2), h = f[0], m = f[1];
  ke(e.lastBoundingBox) && e.lastBoundingBox !== h && m(e.lastBoundingBox);
  var A = ke(e.lastBoundingBox) ? e.lastBoundingBox : h, P = Nr({
    allowEscapeViewBox: e.allowEscapeViewBox,
    coordinate: e.coordinate,
    offsetLeft: typeof e.offset == "number" ? e.offset : e.offset.x,
    offsetTop: typeof e.offset == "number" ? e.offset : e.offset.y,
    position: e.position,
    reverseDirection: e.reverseDirection,
    tooltipBox: A,
    useTranslate3d: e.useTranslate3d,
    viewBox: e.viewBox
  }), j = P.cssClasses, O = P.cssProperties, b = e.hasPortalFromProps ? {} : Y(Y({
    transition: Vr({
      prefersReducedMotion: l,
      isAnimationActive: e.isAnimationActive,
      active: e.active,
      animationDuration: e.animationDuration,
      animationEasing: e.animationEasing
    })
  }, O), {}, {
    pointerEvents: "none",
    position: "absolute",
    top: 0,
    left: 0
  }), E = Y(Y({}, b), {}, {
    visibility: !o.dismissed && e.active && e.hasPayload ? "visible" : "hidden"
  }, e.wrapperStyle);
  return /* @__PURE__ */ v.createElement("div", {
    // @ts-expect-error TypeScript library does not recognize xmlns attribute, but it's required for an HTML chunk inside SVG.
    xmlns: "http://www.w3.org/1999/xhtml",
    tabIndex: -1,
    className: j,
    style: E,
    ref: e.innerRef
  }, e.children);
}
var Hr = /* @__PURE__ */ v.memo(Zr), qr = ["x", "y", "top", "left", "width", "height", "className"];
function he() {
  return he = Object.assign ? Object.assign.bind() : function(e) {
    for (var t = 1; t < arguments.length; t++) {
      var r = arguments[t];
      for (var n in r) ({}).hasOwnProperty.call(r, n) && (e[n] = r[n]);
    }
    return e;
  }, he.apply(null, arguments);
}
function $e(e, t) {
  var r = Object.keys(e);
  if (Object.getOwnPropertySymbols) {
    var n = Object.getOwnPropertySymbols(e);
    t && (n = n.filter(function(a) {
      return Object.getOwnPropertyDescriptor(e, a).enumerable;
    })), r.push.apply(r, n);
  }
  return r;
}
function Ur(e) {
  for (var t = 1; t < arguments.length; t++) {
    var r = arguments[t] != null ? arguments[t] : {};
    t % 2 ? $e(Object(r), !0).forEach(function(n) {
      Xr(e, n, r[n]);
    }) : Object.getOwnPropertyDescriptors ? Object.defineProperties(e, Object.getOwnPropertyDescriptors(r)) : $e(Object(r)).forEach(function(n) {
      Object.defineProperty(e, n, Object.getOwnPropertyDescriptor(r, n));
    });
  }
  return e;
}
function Xr(e, t, r) {
  return (t = Yr(t)) in e ? Object.defineProperty(e, t, { value: r, enumerable: !0, configurable: !0, writable: !0 }) : e[t] = r, e;
}
function Yr(e) {
  var t = Gr(e, "string");
  return typeof t == "symbol" ? t : t + "";
}
function Gr(e, t) {
  if (typeof e != "object" || !e) return e;
  var r = e[Symbol.toPrimitive];
  if (r !== void 0) {
    var n = r.call(e, t);
    if (typeof n != "object") return n;
    throw new TypeError("@@toPrimitive must return a primitive value.");
  }
  return (t === "string" ? String : Number)(e);
}
function Jr(e, t) {
  if (e == null) return {};
  var r, n, a = Qr(e, t);
  if (Object.getOwnPropertySymbols) {
    var i = Object.getOwnPropertySymbols(e);
    for (n = 0; n < i.length; n++) r = i[n], t.indexOf(r) === -1 && {}.propertyIsEnumerable.call(e, r) && (a[r] = e[r]);
  }
  return a;
}
function Qr(e, t) {
  if (e == null) return {};
  var r = {};
  for (var n in e) if ({}.hasOwnProperty.call(e, n)) {
    if (t.indexOf(n) !== -1) continue;
    r[n] = e[n];
  }
  return r;
}
var en = (e, t, r, n, a, i) => "M".concat(e, ",").concat(a, "v").concat(n, "M").concat(i, ",").concat(t, "h").concat(r), tn = (e) => {
  var t = e.x, r = t === void 0 ? 0 : t, n = e.y, a = n === void 0 ? 0 : n, i = e.top, s = i === void 0 ? 0 : i, l = e.left, u = l === void 0 ? 0 : l, c = e.width, o = c === void 0 ? 0 : c, d = e.height, y = d === void 0 ? 0 : d, f = e.className, h = Jr(e, qr), m = Ur({
    x: r,
    y: a,
    top: s,
    left: u,
    width: o,
    height: y
  }, h);
  return !B(r) || !B(a) || !B(o) || !B(y) || !B(s) || !B(u) ? null : /* @__PURE__ */ v.createElement("path", he({}, Je(m), {
    className: J("recharts-cross", f),
    d: en(r, a, o, y, s, u)
  }));
};
function rn(e, t, r, n) {
  var a = n / 2;
  return {
    x: e === "horizontal" ? t.x - a : r.left + 0.5,
    y: e === "horizontal" ? r.top + 0.5 : t.y - a,
    width: e === "horizontal" ? n : r.width - 1,
    height: e === "horizontal" ? r.height - 1 : n
  };
}
function ot(e) {
  var t = e.cx, r = e.cy, n = e.radius, a = e.startAngle, i = e.endAngle, s = N(t, r, n, a), l = N(t, r, n, i);
  return {
    points: [s, l],
    cx: t,
    cy: r,
    radius: n,
    startAngle: a,
    endAngle: i
  };
}
var Ie, Re, Ce, Ne, Me, Le, _e;
function ne() {
  return ne = Object.assign ? Object.assign.bind() : function(e) {
    for (var t = 1; t < arguments.length; t++) {
      var r = arguments[t];
      for (var n in r) ({}).hasOwnProperty.call(r, n) && (e[n] = r[n]);
    }
    return e;
  }, ne.apply(null, arguments);
}
function H(e, t) {
  return t || (t = e.slice(0)), Object.freeze(Object.defineProperties(e, { raw: { value: Object.freeze(t) } }));
}
var nn = (e, t) => {
  var r = et(t - e), n = Math.min(Math.abs(t - e), 359.999);
  return r * n;
}, se = (e) => {
  var t = e.cx, r = e.cy, n = e.radius, a = e.angle, i = e.sign, s = e.isExternal, l = e.cornerRadius, u = e.cornerIsExternal, c = l * (s ? 1 : -1) + n, o = Math.asin(l / c) / ye, d = u ? a : a + i * o, y = N(t, r, c, d), f = N(t, r, n, d), h = u ? a - i * o : a, m = N(t, r, c * Math.cos(o * ye), h);
  return {
    center: y,
    circleTangency: f,
    lineTangency: m,
    theta: o
  };
}, an = (e) => {
  var t = e.cx, r = e.cy, n = e.innerRadius, a = e.outerRadius, i = e.startAngle, s = e.endAngle, l = nn(i, s), u = i + l, c = N(t, r, a, i), o = N(t, r, a, u), d = Z(Ie || (Ie = H(["M ", ",", `
    A `, ",", `,0,
    `, ",", `,
    `, ",", `
  `])), c.x, c.y, a, a, +(Math.abs(l) > 180), +(i > u), o.x, o.y);
  if (n > 0) {
    var y = N(t, r, n, i), f = N(t, r, n, u);
    d += Z(Re || (Re = H(["L ", ",", `
            A `, ",", `,0,
            `, ",", `,
            `, ",", " Z"])), f.x, f.y, n, n, +(Math.abs(l) > 180), +(i <= u), y.x, y.y);
  } else
    d += Z(Ce || (Ce = H(["L ", ",", " Z"])), t, r);
  return d;
}, ln = (e) => {
  var t = e.cx, r = e.cy, n = e.innerRadius, a = e.outerRadius, i = e.cornerRadius, s = e.forceCornerRadius, l = e.cornerIsExternal, u = e.startAngle, c = e.endAngle, o = et(c - u), d = Math.abs(u - c), y = !s && !l && d < 180, f = Math.sin(d / 2 * ye), h = y ? Math.min(i, a * f / (1 + f)) : i, m = y ? Math.min(i, n * f / (1 - f)) : i, A = se({
    cx: t,
    cy: r,
    radius: a,
    angle: u,
    sign: o,
    cornerRadius: h,
    cornerIsExternal: l
  }), P = A.circleTangency, j = A.lineTangency, O = A.theta, b = se({
    cx: t,
    cy: r,
    radius: a,
    angle: c,
    sign: -o,
    cornerRadius: h,
    cornerIsExternal: l
  }), E = b.circleTangency, D = b.lineTangency, k = b.theta, g = l ? Math.abs(u - c) : Math.abs(u - c) - O - k;
  if (g < 0 && s)
    return Z(Ne || (Ne = H(["M ", ",", `
      a`, ",", ",0,0,1,", `,0
      a`, ",", ",0,0,1,", `,0
    `])), j.x, j.y, i, i, i * 2, i, i, -i * 2);
  var x = Z(Me || (Me = H(["M ", ",", `
    A`, ",", ",0,0,", ",", ",", `
    A`, ",", ",0,", ",", ",", ",", `
    A`, ",", ",0,0,", ",", ",", `
  `])), j.x, j.y, h, h, +(o < 0), P.x, P.y, a, a, +(g > 180), +(o < 0), E.x, E.y, h, h, +(o < 0), D.x, D.y);
  if (n > 0) {
    var S = se({
      cx: t,
      cy: r,
      radius: n,
      angle: u,
      sign: o,
      isExternal: !0,
      cornerRadius: m,
      cornerIsExternal: l
    }), w = S.circleTangency, z = S.lineTangency, R = S.theta, $ = se({
      cx: t,
      cy: r,
      radius: n,
      angle: c,
      sign: -o,
      isExternal: !0,
      cornerRadius: m,
      cornerIsExternal: l
    }), W = $.circleTangency, F = $.lineTangency, M = $.theta, T = l ? Math.abs(u - c) : Math.abs(u - c) - R - M;
    if (T < 0 && i === 0)
      return "".concat(x, "L").concat(t, ",").concat(r, "Z");
    x += Z(Le || (Le = H(["L", ",", `
      A`, ",", ",0,0,", ",", ",", `
      A`, ",", ",0,", ",", ",", ",", `
      A`, ",", ",0,0,", ",", ",", "Z"])), F.x, F.y, m, m, +(o < 0), W.x, W.y, n, n, +(T > 180), +(o > 0), w.x, w.y, m, m, +(o < 0), z.x, z.y);
  } else
    x += Z(_e || (_e = H(["L", ",", "Z"])), t, r);
  return x;
}, on = {
  cx: 0,
  cy: 0,
  innerRadius: 0,
  outerRadius: 0,
  startAngle: 0,
  endAngle: 0,
  cornerRadius: 0,
  forceCornerRadius: !1,
  cornerIsExternal: !1
}, ze = (e) => {
  var t = Qe(e, on), r = t.cx, n = t.cy, a = t.innerRadius, i = t.outerRadius, s = t.cornerRadius, l = t.forceCornerRadius, u = t.cornerIsExternal, c = t.startAngle, o = t.endAngle, d = t.className;
  if (i < a || c === o)
    return null;
  var y = J("recharts-sector", d), f = i - a, h = jt(s, f, 0, !0), m;
  return h > 0 && Math.abs(c - o) < 360 ? m = ln({
    cx: r,
    cy: n,
    innerRadius: a,
    outerRadius: i,
    cornerRadius: Math.min(h, f / 2),
    forceCornerRadius: l,
    cornerIsExternal: u,
    startAngle: c,
    endAngle: o
  }) : m = an({
    cx: r,
    cy: n,
    innerRadius: a,
    outerRadius: i,
    startAngle: c,
    endAngle: o
  }), /* @__PURE__ */ v.createElement("path", ne({}, Je(t), {
    className: y,
    d: m
  }));
}, sn = (e) => {
  var t = e.fill;
  return t != null && typeof t == "object" ? /* @__PURE__ */ v.createElement(wt, {
    fill: t
  }, (r) => /* @__PURE__ */ v.createElement(ze, ne({}, e, {
    fill: r
  }))) : /* @__PURE__ */ v.createElement(ze, ne({}, e, {
    fill: t
  }));
};
function un(e, t, r) {
  if (e === "horizontal")
    return [{
      x: t.x,
      y: r.top
    }, {
      x: t.x,
      y: r.top + r.height
    }];
  if (e === "vertical")
    return [{
      x: r.left,
      y: t.y
    }, {
      x: r.left + r.width,
      y: t.y
    }];
  if (tt(t)) {
    if (e === "centric") {
      var n = t.cx, a = t.cy, i = t.innerRadius, s = t.outerRadius, l = t.angle, u = N(n, a, i, l), c = N(n, a, s, l);
      return [{
        x: u.x,
        y: u.y
      }, {
        x: c.x,
        y: c.y
      }];
    }
    return ot(t);
  }
}
function We(e, t) {
  var r = Object.keys(e);
  if (Object.getOwnPropertySymbols) {
    var n = Object.getOwnPropertySymbols(e);
    t && (n = n.filter(function(a) {
      return Object.getOwnPropertyDescriptor(e, a).enumerable;
    })), r.push.apply(r, n);
  }
  return r;
}
function Fe(e) {
  for (var t = 1; t < arguments.length; t++) {
    var r = arguments[t] != null ? arguments[t] : {};
    t % 2 ? We(Object(r), !0).forEach(function(n) {
      cn(e, n, r[n]);
    }) : Object.getOwnPropertyDescriptors ? Object.defineProperties(e, Object.getOwnPropertyDescriptors(r)) : We(Object(r)).forEach(function(n) {
      Object.defineProperty(e, n, Object.getOwnPropertyDescriptor(r, n));
    });
  }
  return e;
}
function cn(e, t, r) {
  return (t = fn(t)) in e ? Object.defineProperty(e, t, { value: r, enumerable: !0, configurable: !0, writable: !0 }) : e[t] = r, e;
}
function fn(e) {
  var t = dn(e, "string");
  return typeof t == "symbol" ? t : t + "";
}
function dn(e, t) {
  if (typeof e != "object" || !e) return e;
  var r = e[Symbol.toPrimitive];
  if (r !== void 0) {
    var n = r.call(e, t);
    if (typeof n != "object") return n;
    throw new TypeError("@@toPrimitive must return a primitive value.");
  }
  return (t === "string" ? String : Number)(e);
}
var yn = () => V(At), vn = () => {
  var e = yn(), t = V(Ot), r = V(St);
  return !e || !r ? ge(void 0, t) : ge(Fe(Fe({}, e), {}, {
    scale: r
  }), t);
};
function pe() {
  return pe = Object.assign ? Object.assign.bind() : function(e) {
    for (var t = 1; t < arguments.length; t++) {
      var r = arguments[t];
      for (var n in r) ({}).hasOwnProperty.call(r, n) && (e[n] = r[n]);
    }
    return e;
  }, pe.apply(null, arguments);
}
function Ke(e, t) {
  var r = Object.keys(e);
  if (Object.getOwnPropertySymbols) {
    var n = Object.getOwnPropertySymbols(e);
    t && (n = n.filter(function(a) {
      return Object.getOwnPropertyDescriptor(e, a).enumerable;
    })), r.push.apply(r, n);
  }
  return r;
}
function G(e) {
  for (var t = 1; t < arguments.length; t++) {
    var r = arguments[t] != null ? arguments[t] : {};
    t % 2 ? Ke(Object(r), !0).forEach(function(n) {
      mn(e, n, r[n]);
    }) : Object.getOwnPropertyDescriptors ? Object.defineProperties(e, Object.getOwnPropertyDescriptors(r)) : Ke(Object(r)).forEach(function(n) {
      Object.defineProperty(e, n, Object.getOwnPropertyDescriptor(r, n));
    });
  }
  return e;
}
function mn(e, t, r) {
  return (t = hn(t)) in e ? Object.defineProperty(e, t, { value: r, enumerable: !0, configurable: !0, writable: !0 }) : e[t] = r, e;
}
function hn(e) {
  var t = pn(e, "string");
  return typeof t == "symbol" ? t : t + "";
}
function pn(e, t) {
  if (typeof e != "object" || !e) return e;
  var r = e[Symbol.toPrimitive];
  if (r !== void 0) {
    var n = r.call(e, t);
    if (typeof n != "object") return n;
    throw new TypeError("@@toPrimitive must return a primitive value.");
  }
  return (t === "string" ? String : Number)(e);
}
var bn = {
  stroke: "#ccc",
  fill: "#ccc"
};
function gn(e) {
  var t = e.cursor, r = e.cursorComp, n = e.cursorProps;
  return /* @__PURE__ */ v.isValidElement(t) ? /* @__PURE__ */ v.cloneElement(t, n) : /* @__PURE__ */ v.createElement(r, n);
}
function xn(e) {
  var t, r, n, a = e.coordinate, i = e.payload, s = e.index, l = e.offset, u = e.tooltipAxisBandSize, c = e.layout, o = e.cursor, d = e.tooltipEventType, y = e.chartName, f = (t = Bt(o)) !== null && t !== void 0 ? t : {}, h = be(), m = Ge((q) => {
    if (!/* @__PURE__ */ v.isValidElement(o))
      return y === "ScatterChart" ? Dt(q.cursor) : q.cursor;
  }, f, bn), A = h == null ? m : {}, P = (h == null ? void 0 : h.cursor) != null && !/* @__PURE__ */ v.isValidElement(o) ? m : {}, j = kt(), O = (r = V($t)) !== null && r !== void 0 ? r : !1, b = a, E = i, D = s;
  if (!o || !b || y !== "ScatterChart" && d !== "axis")
    return null;
  var k, g, x;
  if (y === "ScatterChart")
    k = b, g = tn, x = oe.cursorLine;
  else if (y === "BarChart")
    k = rn(c, b, l, u), g = Rt, x = oe.cursorRectangle;
  else if (c === "radial" && tt(b)) {
    var S = ot(b), w = S.cx, z = S.cy, R = S.radius, $ = S.startAngle, W = S.endAngle;
    k = {
      cx: w,
      cy: z,
      startAngle: $,
      endAngle: W,
      innerRadius: R,
      outerRadius: R
    }, g = sn, x = oe.cursorLine;
  } else
    k = {
      points: un(c, b, l)
    }, g = Ct, x = oe.cursorLine;
  var F = typeof o == "object" && "className" in o ? o.className : void 0, M = G(G(G(G(G(G({}, A), {}, {
    pointerEvents: "none"
  }, l), k), f), P), {}, {
    payload: E,
    payloadIndex: D,
    className: J("recharts-tooltip-cursor", F)
  }), T = /* @__PURE__ */ v.createElement(gn, {
    cursor: o,
    cursorComp: g,
    cursorProps: M
  });
  return /* @__PURE__ */ v.createElement(It, {
    zIndex: (n = e.zIndex) !== null && n !== void 0 ? n : x
  }, O && j ? /* @__PURE__ */ v.createElement("g", {
    clipPath: "url(#".concat(j, ")")
  }, T) : T);
}
function wn(e) {
  var t = vn(), r = Pt(), n = Et(), a = Tt();
  return t == null || r == null || n == null || a == null ? null : /* @__PURE__ */ v.createElement(xn, pe({}, e, {
    offset: r,
    layout: n,
    tooltipAxisBandSize: t,
    chartName: a
  }));
}
function Ve(e, t) {
  var r = Object.keys(e);
  if (Object.getOwnPropertySymbols) {
    var n = Object.getOwnPropertySymbols(e);
    t && (n = n.filter(function(a) {
      return Object.getOwnPropertyDescriptor(e, a).enumerable;
    })), r.push.apply(r, n);
  }
  return r;
}
function Ze(e) {
  for (var t = 1; t < arguments.length; t++) {
    var r = arguments[t] != null ? arguments[t] : {};
    t % 2 ? Ve(Object(r), !0).forEach(function(n) {
      jn(e, n, r[n]);
    }) : Object.getOwnPropertyDescriptors ? Object.defineProperties(e, Object.getOwnPropertyDescriptors(r)) : Ve(Object(r)).forEach(function(n) {
      Object.defineProperty(e, n, Object.getOwnPropertyDescriptor(r, n));
    });
  }
  return e;
}
function jn(e, t, r) {
  return (t = On(t)) in e ? Object.defineProperty(e, t, { value: r, enumerable: !0, configurable: !0, writable: !0 }) : e[t] = r, e;
}
function On(e) {
  var t = Sn(e, "string");
  return typeof t == "symbol" ? t : t + "";
}
function Sn(e, t) {
  if (typeof e != "object" || !e) return e;
  var r = e[Symbol.toPrimitive];
  if (r !== void 0) {
    var n = r.call(e, t);
    if (typeof n != "object") return n;
    throw new TypeError("@@toPrimitive must return a primitive value.");
  }
  return (t === "string" ? String : Number)(e);
}
function An(e, t) {
  return Bn(e) || Tn(e, t) || En(e, t) || Pn();
}
function Pn() {
  throw new TypeError(`Invalid attempt to destructure non-iterable instance.
In order to be iterable, non-array objects must have a [Symbol.iterator]() method.`);
}
function En(e, t) {
  if (e) {
    if (typeof e == "string") return He(e, t);
    var r = {}.toString.call(e).slice(8, -1);
    return r === "Object" && e.constructor && (r = e.constructor.name), r === "Map" || r === "Set" ? Array.from(e) : r === "Arguments" || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(r) ? He(e, t) : void 0;
  }
}
function He(e, t) {
  (t == null || t > e.length) && (t = e.length);
  for (var r = 0, n = Array(t); r < t; r++) n[r] = e[r];
  return n;
}
function Tn(e, t) {
  var r = e == null ? null : typeof Symbol < "u" && e[Symbol.iterator] || e["@@iterator"];
  if (r != null) {
    var n, a, i, s, l = [], u = !0, c = !1;
    try {
      if (i = (r = r.call(e)).next, t !== 0) for (; !(u = (n = i.call(r)).done) && (l.push(n.value), l.length !== t); u = !0) ;
    } catch (o) {
      c = !0, a = o;
    } finally {
      try {
        if (!u && r.return != null && (s = r.return(), Object(s) !== s)) return;
      } finally {
        if (c) throw a;
      }
    }
    return l;
  }
}
function Bn(e) {
  if (Array.isArray(e)) return e;
}
function Dn(e) {
  return e.dataKey;
}
function kn(e, t) {
  return /* @__PURE__ */ v.isValidElement(e) ? /* @__PURE__ */ v.cloneElement(e, t) : typeof e == "function" ? /* @__PURE__ */ v.createElement(e, t) : /* @__PURE__ */ v.createElement($r, t);
}
var qe = [], $n = {
  allowEscapeViewBox: {
    x: !1,
    y: !1
  },
  animationDuration: 400,
  animationEasing: "ease",
  axisId: 0,
  contentStyle: {},
  cursor: !0,
  filterNull: !0,
  includeHidden: !1,
  isAnimationActive: "auto",
  itemSorter: "name",
  itemStyle: {},
  labelStyle: {},
  offset: 10,
  reverseDirection: {
    x: !1,
    y: !1
  },
  separator: " : ",
  trigger: "hover",
  useTranslate3d: !1,
  wrapperStyle: {}
};
function In(e) {
  var t, r, n = Qe(e, $n), a = n.active, i = n.allowEscapeViewBox, s = n.animationDuration, l = n.animationEasing, u = n.content, c = n.filterNull, o = n.isAnimationActive, d = n.offset, y = n.payloadUniqBy, f = n.position, h = n.reverseDirection, m = n.useTranslate3d, A = n.wrapperStyle, P = n.cursor, j = n.shared, O = n.trigger, b = n.defaultIndex, E = n.portal, D = n.axisId, k = Nt(), g = typeof b == "number" ? String(b) : b;
  v.useEffect(() => {
    k(Mt({
      shared: j,
      trigger: O,
      axisId: D,
      active: a,
      defaultIndex: g
    }));
  }, [k, j, O, D, a, g]);
  var x = Lt(), S = _t(), w = zt(j), z = (t = V((L) => Wt(L, w, O, g))) !== null && t !== void 0 ? t : {}, R = z.activeIndex, $ = z.isActive, W = V((L) => Ft(L, w, O, g)), F = V((L) => Kt(L, w, O, g)), M = V((L) => Vt(L, w, O, g)), T = W, q = Zt(), K = (r = a ?? $) !== null && r !== void 0 ? r : !1, C = xr([T, K]), ee = An(C, 2), ae = ee[0], ie = ee[1], te = w === "axis" ? F : void 0;
  Ht(w, O, M, te, R, K);
  var U = E ?? q;
  if (U == null || x == null || w == null)
    return null;
  var I = T ?? qe;
  K || (I = qe), c && I.length && (I = dr(I.filter((L) => L.value != null && (L.hide !== !0 || n.includeHidden)), y, Dn));
  var X = I.length > 0, le = Ze(Ze({}, n), {}, {
    payload: I,
    label: te,
    active: K,
    activeIndex: R,
    coordinate: M,
    accessibilityLayer: S
  }), ce = /* @__PURE__ */ v.createElement(Hr, {
    allowEscapeViewBox: i,
    animationDuration: s,
    animationEasing: l,
    isAnimationActive: o,
    active: K,
    coordinate: M,
    hasPayload: X,
    offset: d,
    position: f,
    reverseDirection: h,
    useTranslate3d: m,
    viewBox: x,
    wrapperStyle: A,
    lastBoundingBox: ae,
    innerRef: ie,
    hasPortalFromProps: !!E
  }, kn(u, le));
  return /* @__PURE__ */ v.createElement(v.Fragment, null, /* @__PURE__ */ qt.createPortal(ce, U), K && /* @__PURE__ */ v.createElement(wn, {
    cursor: P,
    tooltipEventType: w,
    coordinate: M,
    payload: I,
    index: R
  }));
}
const Ue = (e, t) => t == null || t === "" || typeof t == "boolean" ? e : typeof t == "string" && t.startsWith("%") ? e + t : p.jsxs(p.Fragment, { children: [e, " ", t] });
function Rn({ active: e, label: t, payload: r, accessibilityLayer: n, options: a, categoryKey: i, fallbackColor: s }) {
  var y;
  const l = be(), u = r.filter((f) => f.type !== "none" && f.value != null && !f.hide);
  if (!e || !u.length)
    return null;
  const c = (f) => {
    var h;
    return (h = u.find((m) => m.dataKey === f)) == null ? void 0 : h.value;
  }, o = (a == null ? void 0 : a.compare) && c(a.compare[0]), d = (a == null ? void 0 : a.compare) && c(a.compare[1]);
  return p.jsxs("div", { className: "chart-tooltip", role: n ? "status" : void 0, "aria-atomic": n || void 0, style: {
    borderRadius: 10,
    padding: "10px 13px",
    minWidth: 130,
    maxWidth: "min(280px, 75vw)",
    pointerEvents: "none",
    fontSize: 14,
    lineHeight: 1.45,
    boxShadow: "0 4px 16px rgb(0 0 0 / 15%)",
    background: Q.dark.bgHeader,
    color: Q.dark.textDark,
    ...(y = l == null ? void 0 : l.tooltip) == null ? void 0 : y.contentStyle
  }, children: [t != null && t !== "" && p.jsx("strong", { style: { display: "block", marginBottom: 5 }, children: t }), u.map((f, h) => {
    var b;
    const m = f.payload, A = i && (m == null ? void 0 : m.color) || s || f.color || f.fill || f.stroke || "currentColor", P = (i && (m == null ? void 0 : m[i])) ?? f.name, j = Array.isArray(f.value) ? f.value.join(" – ") : typeof f.value == "number" ? Ut(f.value) : f.value, O = f.unit || (a == null ? void 0 : a.unit);
    return p.jsxs("div", { style: {
      display: "grid",
      gridTemplateColumns: "9px 1fr auto",
      gap: 8,
      alignItems: "center",
      padding: "2px 0"
    }, children: [p.jsx("span", { className: "chart-tooltip-dot", "aria-hidden": "true", style: {
      width: 9,
      height: 9,
      borderRadius: "50%",
      background: A,
      boxShadow: "0 0 0 1px rgb(255 255 255 / 30%)"
    } }), p.jsx("span", { children: P ?? ((b = f.dataKey) == null ? void 0 : b.toString()) }), p.jsx("strong", { style: { fontVariantNumeric: "tabular-nums" }, children: Ue(String(j), O) })] }, f.graphicalItemId + "-" + String(f.dataKey) + "-" + h);
  }), (a == null ? void 0 : a.compare) && p.jsxs("div", { style: {
    marginTop: 6,
    borderTop: "1px solid rgb(255 255 255 / 25%)",
    paddingTop: 5
  }, children: ["Отклонение от плана ·", " ", typeof o == "number" && typeof d == "number" ? Ue(Xt(o - d), a.unit) : "нет данных"] })] });
}
const Cn = `
  @keyframes chart-lab-line-fade { from { opacity: 0 } }
  @keyframes chart-lab-line-grow { from { transform: scale(.3); opacity: .35 } }
  @keyframes chart-lab-line-pulse { 0% { transform: scale(.65) } 55% { transform: scale(1.55) } }
  @keyframes chart-lab-line-rise { from { transform: translateY(8px); opacity: 0 } }
  @media (prefers-reduced-motion: no-preference) {
    .chart-lab-line-enter {
      animation-timing-function: ease-out;
      transform-box: fill-box;
      transform-origin: center;
    }
    .chart-lab-line-enter[data-appearance="fade"] { animation-name: chart-lab-line-fade }
    .chart-lab-line-enter[data-appearance="grow"] { animation-name: chart-lab-line-grow }
    .chart-lab-line-enter[data-appearance="pulse"] { animation-name: chart-lab-line-pulse }
    .chart-lab-line-enter[data-appearance="rise"] { animation-name: chart-lab-line-rise }
  }
`;
function Nn({ point: e, radius: t, shape: r, appearance: n, duration: a, outline: i }) {
  return p.jsx("g", { className: "chart-lab-line-enter", "data-appearance": n, style: { animationDuration: a + "ms" }, pointerEvents: "none", children: p.jsx(Gt, { type: r, cx: e.cx, cy: e.cy, size: t * 2, sizeType: "diameter", fill: e.fill, stroke: i, strokeWidth: 2, strokeDasharray: "none" }) });
}
function Wn({ options: e, motionEnabled: t, cursor: r = { fill: "none" }, shared: n, categoryKey: a, fallbackColor: i, defaultUnit: s = "" }) {
  const l = Yt(), u = (e == null ? void 0 : e.position) ?? "follow";
  let c;
  if (u !== "follow") {
    const d = u.endsWith("right"), y = u.startsWith("bottom"), f = 6;
    c = {
      left: l ? l.x + (d ? l.width - f : f) : d ? "calc(100% - 6px)" : f,
      top: l ? l.y + (y ? l.height - f : f) : y ? "calc(100% - 6px)" : f,
      transform: `translate(${d ? "-100%" : "0"}, ${y ? "-100%" : "0"})`,
      maxWidth: l ? Math.max(0, l.width - 2 * f) : "calc(100% - 12px)",
      width: "max-content"
    };
  }
  const o = t ? (e == null ? void 0 : e.appearance) ?? "none" : "none";
  return (e == null ? void 0 : e.enabled) === !1 ? null : p.jsx(In, { cursor: r, shared: n, trigger: e == null ? void 0 : e.trigger, offset: e == null ? void 0 : e.offset, wrapperStyle: c, isAnimationActive: t && u === "follow" && (e == null ? void 0 : e.smoothTracking) !== !1 ? "auto" : !1, animationDuration: e == null ? void 0 : e.duration, content: (d) => d.active && d.payload.length > 0 ? p.jsx("div", { className: "chart-lab-line-enter", "data-appearance": o, style: { animationDuration: ((e == null ? void 0 : e.duration) ?? 240) + "ms" }, children: p.jsx(Rn, { ...d, categoryKey: a, fallbackColor: i, options: {
    unit: (e == null ? void 0 : e.unit) ?? s,
    compare: e == null ? void 0 : e.compare
  } }) }) : null });
}
function Fn({ dots: e = !1, dotShape: t = "circle", activeDotAppearance: r = "none", activeDotDuration: n = 240, dotRadius: a = 3, activeRadius: i = 5, hollowDots: s = !1 }, l, u) {
  const c = e ? {
    symbol: t === "circle" ? void 0 : t,
    r: a,
    strokeWidth: s ? 2 : 0,
    strokeDasharray: "none",
    ...s ? { fill: l } : {}
  } : !1, o = i <= 0 ? !1 : u && r !== "none" ? (d) => p.jsx(Nn, { point: d, shape: t, radius: i, outline: l, appearance: r, duration: n }, d.index) : {
    symbol: t === "circle" ? void 0 : t,
    r: i,
    stroke: l,
    strokeWidth: 2,
    strokeDasharray: "none"
  };
  return { dot: c, activeDot: o };
}
function Kn(e, t = {}, r = !1, n = !0) {
  const a = { ...e.axis.tick, fontSize: t.fontSize ?? 12 }, i = t.gridDirection ?? "auto";
  return {
    x: {
      ...e.axis,
      tick: a,
      // Числа на оси по редполитике («14 000», «1,2 млн»), категории как есть.
      tickFormatter: xe,
      hide: t.xVisible === !1,
      reversed: t.reverseX,
      orientation: t.xSide,
      angle: t.xAngle,
      height: t.xAngle ? 48 : void 0
    },
    y: {
      ...e.axis,
      tick: a,
      tickFormatter: xe,
      // Ширина по самой длинной подписи: при 42 px пятизначные числа обрезались.
      width: "auto",
      hide: t.yVisible === !1,
      reversed: t.reverseY,
      orientation: t.ySide
    },
    grid: {
      stroke: e.gridStroke,
      strokeDasharray: t.gridPattern ?? "3 5",
      strokeWidth: t.gridWidth,
      vertical: i === "auto" ? r : i !== "horizontal",
      horizontal: i === "auto" ? n : i !== "vertical"
    }
  };
}
function Mn({ shape: e, color: t }) {
  const r = { marginRight: 6, verticalAlign: "middle" };
  return e === "square" ? p.jsx("svg", { "aria-hidden": "true", width: 10, height: 10, style: r, children: p.jsx("rect", { width: 10, height: 10, rx: 2, fill: t }) }) : e === "line" || e === "dash" ? p.jsx("svg", { "aria-hidden": "true", width: 16, height: 10, style: r, children: p.jsx("line", { x1: 1, y1: 5, x2: 15, y2: 5, stroke: t, strokeWidth: 2, strokeLinecap: "round", strokeDasharray: e === "dash" ? "3 4" : void 0 }) }) : p.jsx("i", { "aria-hidden": "true", style: {
    display: "inline-block",
    width: 10,
    height: 5,
    marginRight: 4,
    background: t
  } });
}
function Vn({ title: e, height: t = 320, chartTheme: r, children: n, legendItems: a = [], legendPosition: i }) {
  const s = i === "left" || i === "right", l = i && a.length > 0 && p.jsx("div", { "aria-label": "Легенда", className: "chart-frame-legend", style: {
    display: "flex",
    flexDirection: s ? "column" : "row",
    flexWrap: "wrap",
    justifyContent: "center",
    gap: "4px 12px",
    fontSize: 12,
    // body-xs SDDS, как подписи осей
    padding: 4,
    maxWidth: s ? "32%" : void 0,
    overflowWrap: "anywhere"
  }, children: a.map((c, o) => p.jsxs("span", { children: [p.jsx(Mn, { shape: c.shape, color: c.color }), c.label] }, o)) }), u = p.jsxs("div", { role: "group", "aria-label": e, style: {
    width: "100%",
    height: t,
    minWidth: 0,
    display: "flex",
    flexDirection: s ? "row" : "column"
  }, children: [p.jsx("style", { children: Cn }), (i === "top" || i === "left") && l, p.jsx("div", { style: { flex: "1 1 0%", minWidth: 0, minHeight: 0 }, children: p.jsx(Qt, { width: "100%", height: "100%", children: n }) }), (i === "bottom" || i === "right") && l] });
  return r ? p.jsx(er, { value: r, children: u }) : u;
}
function Zn(e) {
  return {
    isAnimationActive: (e == null ? void 0 : e.enabled) === !1 ? !1 : "auto",
    animationBegin: e == null ? void 0 : e.delay,
    animationDuration: (e == null ? void 0 : e.duration) ?? 650,
    animationEasing: (e == null ? void 0 : e.easing) ?? "ease-out"
  };
}
const st = {
  axisLine: !1,
  tickLine: !1,
  tickMargin: 9,
  tick: {
    fill: `var(--chart-axis, ${Q.light.textDark})`,
    fontSize: 12
  }
}, Ln = `var(--chart-grid, ${Q.light.borderColor})`, Hn = { top: 18, right: 18, bottom: 6, left: 2 }, _n = { ...st, tick: { fontSize: 12 } };
function qn(e) {
  var n, a, i, s;
  const t = be(), r = e ?? t;
  return {
    axis: r ? _n : st,
    gridStroke: r ? void 0 : Ln,
    referenceStroke: ((n = r == null ? void 0 : r.reference) == null ? void 0 : n.stroke) ?? Jt.light["data-gray"],
    bandFill: typeof ((a = r == null ? void 0 : r.cursor) == null ? void 0 : a.fill) == "string" && r.cursor.fill !== "none" ? r.cursor.fill : Q.light.bgHeader,
    // Цвет под точками и между долями. Фон графика теперь прозрачный (цвет даёт
    // карточка), поэтому берём цвет карточки: --chart-surface, если карточка
    // его задала, иначе сплошную карточку SDDS.
    surface: (i = r == null ? void 0 : r.chart) != null && i.backgroundColor && r.chart.backgroundColor !== "transparent" ? r.chart.backgroundColor : `var(--chart-surface, var(--surface-solid-card, ${Q.light.bgCell}))`,
    text: (s = r == null ? void 0 : r.typography) == null ? void 0 : s.color
  };
}
export {
  Vn as F,
  Wn as I,
  sn as S,
  Zn as a,
  Fn as b,
  Kn as c,
  cr as d,
  rt as i,
  Hn as m,
  qn as u
};
