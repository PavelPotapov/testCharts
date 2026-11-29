import { i as ee, bs as be, bt as Ie, r as u, aw as te, bu as xe, bv as Ee, bw as ke, bx as Pe, l as Ae, by as we, bz as Ce, bA as Te, bB as Se, bC as Me, bD as Oe, q as ne, av as re, bE as Ne, bF as Le, bG as X, R as Ke, n as $, L as R, z as N, h as L, bH as je, bI as Ge, ab as De, bJ as ae, d as V, g as Fe, bK as Be, K as We, P as Re, Q as He, aY as $e, bL as ie, bk as oe, bM as Ue, bN as _e, bO as Ve, bP as Ye, bQ as qe, j as S } from "./dash-entry-FlI7fUkx.js";
import { u as Xe, F as ze, I as Qe, a as Je } from "./shared-pmFfC0J9.js";
import { P as Ze } from "./Polygon-awYoQUGt.js";
function et(e, n) {
  return at(e) || rt(e, n) || nt(e, n) || tt();
}
function tt() {
  throw new TypeError(`Invalid attempt to destructure non-iterable instance.
In order to be iterable, non-array objects must have a [Symbol.iterator]() method.`);
}
function nt(e, n) {
  if (e) {
    if (typeof e == "string") return z(e, n);
    var t = {}.toString.call(e).slice(8, -1);
    return t === "Object" && e.constructor && (t = e.constructor.name), t === "Map" || t === "Set" ? Array.from(e) : t === "Arguments" || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(t) ? z(e, n) : void 0;
  }
}
function z(e, n) {
  (n == null || n > e.length) && (n = e.length);
  for (var t = 0, r = Array(n); t < n; t++) r[t] = e[t];
  return r;
}
function rt(e, n) {
  var t = e == null ? null : typeof Symbol < "u" && e[Symbol.iterator] || e["@@iterator"];
  if (t != null) {
    var r, i, o, a, l = [], s = !0, d = !1;
    try {
      if (o = (t = t.call(e)).next, n !== 0) for (; !(s = (r = o.call(t)).done) && (l.push(r.value), l.length !== n); s = !0) ;
    } catch (h) {
      d = !0, i = h;
    } finally {
      try {
        if (!s && t.return != null && (a = t.return(), Object(a) !== a)) return;
      } finally {
        if (d) throw i;
      }
    }
    return l;
  }
}
function at(e) {
  if (Array.isArray(e)) return e;
}
var it = {
  begin: 0,
  duration: 1e3,
  easing: "ease",
  isActive: !0,
  canBegin: !0,
  onAnimationEnd: () => {
  },
  onAnimationStart: () => {
  }
};
function ot(e) {
  if (!(e === "spring" || typeof e != "string"))
    return e;
}
function lt(e) {
  var n = ee(e, it), t = n.animationId, r = n.from, i = n.to, o = n.attributeName, a = n.isActive, l = n.canBegin, s = n.duration, d = n.easing, h = n.begin, v = n.onAnimationEnd, f = n.onAnimationStart, c = n.children, y = be(), p = a === "auto" ? !Pe.isSsr && !y : a, g = Ie(n.animationController), b = u.useState(() => p ? r : i), I = et(b, 2), x = I[0], E = I[1], k = u.useRef(!1), P = u.useCallback(() => {
    E(r), f();
  }, [r, f]);
  if (u.useEffect(() => {
    if (!p || !l)
      return te;
    k.current = !0;
    var C = new Ee(), w = new xe({
      animationId: t + o,
      easing: d,
      animationDuration: s,
      animationBegin: h,
      onAnimationStart: P,
      onAnimationEnd: v,
      from: r,
      to: i
    });
    return g(C, w, E);
  }, [p, l, s, d, h, P, v, g, i, r, t, o]), !p)
    return c({
      [o]: i
    });
  if (!l)
    return c({
      [o]: r
    });
  if (k.current) {
    var A = ke([o], s, d);
    return c({
      transition: A,
      [o]: x
    });
  }
  return c({
    [o]: r
  });
}
var st = ["width", "height", "className", "style", "children", "type", "fill"];
function dt(e, n) {
  if (e == null) return {};
  var t, r, i = ut(e, n);
  if (Object.getOwnPropertySymbols) {
    var o = Object.getOwnPropertySymbols(e);
    for (r = 0; r < o.length; r++) t = o[r], n.indexOf(t) === -1 && {}.propertyIsEnumerable.call(e, t) && (i[t] = e[t]);
  }
  return i;
}
function ut(e, n) {
  if (e == null) return {};
  var t = {};
  for (var r in e) if ({}.hasOwnProperty.call(e, r)) {
    if (n.indexOf(r) !== -1) continue;
    t[r] = e[r];
  }
  return t;
}
function M() {
  return M = Object.assign ? Object.assign.bind() : function(e) {
    for (var n = 1; n < arguments.length; n++) {
      var t = arguments[n];
      for (var r in t) ({}).hasOwnProperty.call(t, r) && (e[r] = t[r]);
    }
    return e;
  }, M.apply(null, arguments);
}
function le(e, n) {
  return mt(e) || vt(e, n) || ct(e, n) || ht();
}
function ht() {
  throw new TypeError(`Invalid attempt to destructure non-iterable instance.
In order to be iterable, non-array objects must have a [Symbol.iterator]() method.`);
}
function ct(e, n) {
  if (e) {
    if (typeof e == "string") return Q(e, n);
    var t = {}.toString.call(e).slice(8, -1);
    return t === "Object" && e.constructor && (t = e.constructor.name), t === "Map" || t === "Set" ? Array.from(e) : t === "Arguments" || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(t) ? Q(e, n) : void 0;
  }
}
function Q(e, n) {
  (n == null || n > e.length) && (n = e.length);
  for (var t = 0, r = Array(n); t < n; t++) r[t] = e[t];
  return r;
}
function vt(e, n) {
  var t = e == null ? null : typeof Symbol < "u" && e[Symbol.iterator] || e["@@iterator"];
  if (t != null) {
    var r, i, o, a, l = [], s = !0, d = !1;
    try {
      if (o = (t = t.call(e)).next, n === 0) {
        if (Object(t) !== t) return;
        s = !1;
      } else for (; !(s = (r = o.call(t)).done) && (l.push(r.value), l.length !== n); s = !0) ;
    } catch (h) {
      d = !0, i = h;
    } finally {
      try {
        if (!s && t.return != null && (a = t.return(), Object(a) !== a)) return;
      } finally {
        if (d) throw i;
      }
    }
    return l;
  }
}
function mt(e) {
  if (Array.isArray(e)) return e;
}
function J(e, n) {
  var t = Object.keys(e);
  if (Object.getOwnPropertySymbols) {
    var r = Object.getOwnPropertySymbols(e);
    n && (r = r.filter(function(i) {
      return Object.getOwnPropertyDescriptor(e, i).enumerable;
    })), t.push.apply(t, r);
  }
  return t;
}
function m(e) {
  for (var n = 1; n < arguments.length; n++) {
    var t = arguments[n] != null ? arguments[n] : {};
    n % 2 ? J(Object(t), !0).forEach(function(r) {
      D(e, r, t[r]);
    }) : Object.getOwnPropertyDescriptors ? Object.defineProperties(e, Object.getOwnPropertyDescriptors(t)) : J(Object(t)).forEach(function(r) {
      Object.defineProperty(e, r, Object.getOwnPropertyDescriptor(t, r));
    });
  }
  return e;
}
function D(e, n, t) {
  return (n = pt(n)) in e ? Object.defineProperty(e, n, { value: t, enumerable: !0, configurable: !0, writable: !0 }) : e[n] = t, e;
}
function pt(e) {
  var n = ft(e, "string");
  return typeof n == "symbol" ? n : n + "";
}
function ft(e, n) {
  if (typeof e != "object" || !e) return e;
  var t = e[Symbol.toPrimitive];
  if (t !== void 0) {
    var r = t.call(e, n);
    if (typeof r != "object") return r;
    throw new TypeError("@@toPrimitive must return a primitive value.");
  }
  return (n === "string" ? String : Number)(e);
}
var Y = "value";
function yt(e) {
  return e != null && typeof e == "object" && "x" in e && "y" in e && "width" in e && "height" in e && typeof e.x == "number" && typeof e.y == "number" && typeof e.width == "number" && typeof e.height == "number";
}
var se = (e, n) => {
  if (!(!e || !n))
    return ne(e, n);
}, gt = function(n) {
  var t = arguments.length > 1 && arguments[1] !== void 0 ? arguments[1] : "";
  return "".concat(t, "children[").concat(n, "]");
}, bt = {
  chartName: "Treemap",
  defaultTooltipEventType: "item",
  validateTooltipEventTypes: ["item"],
  tooltipPayloadSearcher: se,
  eventEmitter: void 0
}, It = 30, F = (e, n) => n === "nest" ? e - It : e, B = (e) => {
  var n = e.depth, t = e.node, r = e.index, i = e.dataKey, o = e.nameKey, a = e.nestedActiveTooltipIndex, l = n === 0 ? "" : gt(r, a), s = t.children, d = n + 1, h = s && s.length ? s.map((y, p) => B({
    depth: d,
    node: y,
    index: p,
    dataKey: i,
    nameKey: o,
    nestedActiveTooltipIndex: l
  })) : null, v;
  if (h && h.length)
    v = h.reduce((y, p) => y + p.value, 0);
  else {
    var f = t[i], c = typeof f == "number" ? f : 0;
    v = oe(c) || c <= 0 ? 0 : c;
  }
  return m(m({}, t), {}, {
    children: h,
    // @ts-expect-error getValueByDataKey does not validate the output type
    name: Fe(t, o, ""),
    [Y]: v,
    depth: n,
    index: r,
    tooltipIndex: l
  });
}, de = (e) => ({
  x: e.x,
  y: e.y,
  width: e.width,
  height: e.height
}), xt = (e, n) => {
  if (!Number.isFinite(n) || n <= 0)
    return e;
  var t = Math.min(n, e.width / 2, e.height / 2);
  return {
    x: e.x + t,
    y: e.y + t,
    width: Math.max(e.width - t * 2, 0),
    height: Math.max(e.height - t * 2, 0)
  };
}, Et = (e, n, t) => {
  if (!Number.isFinite(t) || t <= 0)
    return e;
  var r = t / 2, i = n.x + n.width, o = n.y + n.height;
  return e.map((a) => {
    var l = a.x + a.width, s = a.y + a.height, d = a.x > n.x ? r : 0, h = l < i ? r : 0, v = a.y > n.y ? r : 0, f = s < o ? r : 0;
    return m(m({}, a), {}, {
      x: a.x + d,
      y: a.y + v,
      width: Math.max(a.width - d - h, 0),
      height: Math.max(a.height - v - f, 0)
    });
  });
}, kt = (e, n) => {
  var t = n < 0 ? 0 : n;
  return e.map((r) => {
    var i = r[Y] * t;
    return m(m({}, r), {}, {
      area: oe(i) || i <= 0 ? 0 : i
    });
  });
}, Pt = (e, n, t) => {
  var r = n * n, i = e.area * e.area, o = e.reduce((s, d) => ({
    min: Math.min(s.min, d.area),
    max: Math.max(s.max, d.area)
  }), {
    min: 1 / 0,
    max: 0
  }), a = o.min, l = o.max;
  return i ? Math.max(r * l * t / i, i / (r * a * t)) : 1 / 0;
}, At = (e, n, t, r) => {
  var i = n ? Math.round(e.area / n) : 0;
  (r || i > t.height) && (i = t.height);
  for (var o = t.x, a, l = 0, s = e.length; l < s; l++)
    a = e[l], a != null && (a.x = o, a.y = t.y, a.height = i, a.width = Math.min(i ? Math.round(a.area / i) : 0, t.x + t.width - o), o += a.width);
  return a != null && (a.width += t.x + t.width - o), m(m({}, t), {}, {
    y: t.y + i,
    height: t.height - i
  });
}, wt = (e, n, t, r) => {
  var i = n ? Math.round(e.area / n) : 0;
  (r || i > t.width) && (i = t.width);
  for (var o = t.y, a, l = 0, s = e.length; l < s; l++)
    a = e[l], a != null && (a.x = t.x, a.y = o, a.width = i, a.height = Math.min(i ? Math.round(a.area / i) : 0, t.y + t.height - o), o += a.height);
  return a && (a.height += t.y + t.height - o), m(m({}, t), {}, {
    x: t.x + i,
    width: t.width - i
  });
}, Z = (e, n, t, r) => n === t.width ? At(e, n, t, r) : wt(e, n, t, r), W = (e, n, t, r) => {
  var i = e.children;
  if (i && i.length) {
    var o = xt(de(e), t), a = o, l = [], s = 1 / 0, d, h, v = Math.min(a.width, a.height), f = kt(i, a.width * a.height / e[Y]), c = f.slice();
    for (l.area = 0; c.length > 0; ) {
      var y = le(c, 1);
      if (d = y[0], d != null)
        if (l.push(d), l.area += d.area, h = Pt(l, v, n), h <= s)
          c.shift(), s = h;
        else {
          var p, g;
          l.area -= (p = (g = l.pop()) === null || g === void 0 ? void 0 : g.area) !== null && p !== void 0 ? p : 0, a = Z(l, v, a, !1), v = Math.min(a.width, a.height), l.length = l.area = 0, s = 1 / 0;
        }
    }
    l.length && (a = Z(l, v, a, !0), l.length = l.area = 0);
    var b = Et(f, o, r);
    return m(m({}, e), {}, {
      children: b.map((I) => W(I, n, t, r))
    });
  }
  return e;
}, G = m({
  aspectRatio: 0.5 * (1 + Math.sqrt(5)),
  nodeInset: 0,
  nodeGap: 0,
  dataKey: "value",
  nameKey: "name",
  type: "flat",
  isAnimationActive: "auto",
  isUpdateAnimationActive: "auto",
  animationBegin: 0,
  animationDuration: 1500,
  animationEasing: "linear"
}, qe), Ct = {
  isAnimationFinished: !1,
  formatRoot: null,
  currentRoot: void 0,
  nestIndex: [],
  prevAspectRatio: G.aspectRatio,
  prevNodeInset: G.nodeInset,
  prevNodeGap: G.nodeGap,
  prevDataKey: G.dataKey
}, _ = "rgba(255,255,255,0)";
function q(e) {
  var n = e.nodeProps, t = e.nodeHasOwnColors, r = e.branchIndex, i = e.colorPanel, o = e.themeGraphicalItems, a = e.themePageBackground, l = i || ie, s = n.depth < 2 ? l[n.index % l.length] : _;
  if (o == null)
    return {
      fill: s,
      stroke: "#fff",
      strokeWidth: void 0
    };
  var d = i == null ? void 0 : s;
  if (t)
    return {
      fill: d,
      stroke: void 0,
      strokeWidth: void 0
    };
  if (r == null)
    return {
      fill: d ?? "none",
      stroke: "none",
      strokeWidth: void 0
    };
  var h = o[r % o.length];
  return {
    fill: d ?? L(h == null ? void 0 : h.fill).color,
    stroke: a ?? (h == null ? void 0 : h.stroke),
    strokeWidth: void 0
  };
}
function ue(e) {
  var n = e.entries, t = e.graphicalItems, r = e.children, i = u.useCallback((a) => {
    var l, s = n[a];
    if (!(s == null || s.ignoresTheme || t == null || t.length === 0))
      return (l = t[s.branchIndex % t.length]) === null || l === void 0 ? void 0 : l.label;
  }, [n, t]), o = u.useMemo(() => ({
    hasFilledShapes: !0,
    getShapeColors: (a) => {
      var l, s;
      return {
        fill: (l = n[a]) === null || l === void 0 ? void 0 : l.fill,
        stroke: (s = n[a]) === null || s === void 0 ? void 0 : s.tileStroke
      };
    }
  }), [n]);
  return /* @__PURE__ */ u.createElement(Re, {
    value: i
  }, /* @__PURE__ */ u.createElement(He, {
    value: o
  }, /* @__PURE__ */ u.createElement($e, {
    value: n
  }, r)));
}
function Tt(e) {
  var n = e.payload, t = n.width, r = n.height, i = n.name;
  if (t <= 20 || r <= 20)
    return !1;
  var o = Be(i);
  return o.width < t && o.height < r;
}
function St(e) {
  var n, t, r, i = e.entry, o = e.graphicalItems, a = e.typography, l = u.useMemo(() => [i], [i]), s = o != null && o.length > 0;
  return /* @__PURE__ */ u.createElement(ue, {
    entries: l,
    graphicalItems: o
  }, /* @__PURE__ */ u.createElement(Ue, {
    zIndex: 0,
    position: "insideLeft",
    offset: 8,
    fontSize: (n = a == null ? void 0 : a.fontSize) !== null && n !== void 0 ? n : 14,
    fill: s ? void 0 : (t = (r = a == null ? void 0 : a.fill) !== null && r !== void 0 ? r : a == null ? void 0 : a.color) !== null && t !== void 0 ? t : "#000",
    pointerEvents: "none"
  }));
}
function Mt(e) {
  var n, t, r, i, o, a = e.content, l = e.nodeProps, s = e.nodeHasOwnColors, d = e.branchIndex, h = e.type, v = e.colorPanel, f = e.themeGraphicalItems, c = e.themePageBackground, y = e.onMouseEnter, p = e.onMouseLeave, g = e.onClick;
  if (/* @__PURE__ */ u.isValidElement(a))
    return /* @__PURE__ */ u.createElement(R, {
      onMouseEnter: y,
      onMouseLeave: p,
      onClick: g
    }, /* @__PURE__ */ u.cloneElement(a, l));
  if (typeof a == "function")
    return /* @__PURE__ */ u.createElement(R, {
      onMouseEnter: y,
      onMouseLeave: p,
      onClick: g
    }, a(l));
  var b = l.x, I = l.y, x = l.width, E = l.height, k = q({
    nodeProps: l,
    nodeHasOwnColors: s,
    branchIndex: d,
    colorPanel: v,
    themeGraphicalItems: f,
    themePageBackground: c
  }), P = k.fill, A = k.stroke, C = k.strokeWidth, w = null;
  x > 10 && E > 10 && l.children && h === "nest" && l.depth > 0 && (w = /* @__PURE__ */ u.createElement(Ze, {
    points: [{
      x: b + 2,
      y: I + E / 2
    }, {
      x: b + 6,
      y: I + E / 2 + 3
    }, {
      x: b + 2,
      y: I + E / 2 + 6
    }]
  }));
  var T = V(l), H = !s && d != null && f != null && f.length > 0 ? (n = L((t = f[d % f.length]) === null || t === void 0 ? void 0 : t.fill).fillObject) === null || n === void 0 ? void 0 : n.definition : void 0, O = (r = (i = T.fillObject) === null || i === void 0 ? void 0 : i.definition) !== null && r !== void 0 ? r : H, K = O == null ? void 0 : {
    color: (o = T.color) !== null && o !== void 0 ? o : P,
    definition: O
  };
  return /* @__PURE__ */ u.createElement("g", null, /* @__PURE__ */ u.createElement(_e, M({
    fill: P,
    stroke: A,
    strokeWidth: C
  }, Ve(l, ["children", "id"]), K == null ? void 0 : {
    fill: K
  }, {
    onMouseEnter: y,
    onMouseLeave: p,
    onClick: g,
    "data-recharts-item-index": l.tooltipIndex
  })), w);
}
function Ot(e) {
  var n = re(), t = {
    x: e.nodeProps.x + e.nodeProps.width / 2,
    y: e.nodeProps.y + e.nodeProps.height / 2
  }, r = () => {
    n(ae({
      activeIndex: e.nodeProps.tooltipIndex,
      activeDataKey: e.dataKey,
      activeCoordinate: t,
      activeGraphicalItemId: e.id
    }));
  }, i = () => {
  }, o = () => {
    n(Ye({
      activeIndex: e.nodeProps.tooltipIndex,
      activeDataKey: e.dataKey,
      activeCoordinate: t,
      activeGraphicalItemId: e.id
    }));
  };
  return /* @__PURE__ */ u.createElement(Mt, M({}, e, {
    onMouseEnter: r,
    onMouseLeave: i,
    onClick: o
  }));
}
function Nt(e) {
  return typeof e != "object" || e === null || !("depth" in e) || !("index" in e) || !("tooltipIndex" in e) ? !1 : typeof e.depth == "number" && typeof e.index == "number" && (typeof e.tooltipIndex == "string" || e.tooltipIndex === null);
}
function U(e, n) {
  var t = Object.getOwnPropertyDescriptor(e, n);
  if (!(t == null || typeof t.value != "string"))
    return t.value;
}
function Lt(e, n, t) {
  if (!(n < 1)) {
    if (e == null || e === "")
      return n === 1 ? t : void 0;
    var r = /^children\[(\d+)\]/.exec(e), i = r == null ? void 0 : r[1];
    if (i != null) {
      var o = Number(i);
      return Number.isInteger(o) ? o : void 0;
    }
  }
}
function Kt(e, n) {
  if (n.colorPanel == null) {
    var t = n.themeGraphicalItems;
    if (t != null && t.length > 0) {
      var r, i = L((r = t[e % t.length]) === null || r === void 0 ? void 0 : r.fill).color;
      if (i != null)
        return i;
    }
  }
  var o = n.colorPanel || ie;
  if (o.length !== 0)
    return o[e % o.length];
}
function jt(e, n) {
  var t = V(e).color;
  if (t != null)
    return t;
  if (n.fill != null)
    return n.fill;
  var r = Lt(e.tooltipIndex, e.depth, e.index), i = q({
    nodeProps: {
      depth: e.depth,
      index: e.index
    },
    nodeHasOwnColors: N(e) || N(n),
    branchIndex: r,
    colorPanel: n.colorPanel,
    themeGraphicalItems: n.themeGraphicalItems,
    themePageBackground: void 0
  }).fill;
  if (i === _ && r != null) {
    var o = Kt(r, n);
    return o === _ ? void 0 : o;
  }
  return i;
}
function Gt(e, n) {
  var t, r;
  if (Nt(e)) {
    var i = jt(e, n);
    return i ?? ((t = (r = U(e, "color")) !== null && r !== void 0 ? r : U(e, "fill")) !== null && t !== void 0 ? t : U(e, "stroke"));
  }
}
var Dt = /* @__PURE__ */ u.memo((e) => {
  var n, t, r = e.dataKey, i = e.nameKey, o = e.stroke, a = e.fill, l = e.colorPanel, s = e.themeGraphicalItems, d = e.formatRoot, h = e.id, v = a ?? L(s == null || (n = s[0]) === null || n === void 0 ? void 0 : n.fill).color, f = o ?? (s == null || (t = s[0]) === null || t === void 0 ? void 0 : t.stroke), c = {
    fill: a,
    stroke: o,
    colorPanel: l,
    themeGraphicalItems: s
  }, y = m(m({
    dataDefinedOnItem: d,
    getPosition: te
  }, s == null ? {} : {
    getEntryColor: (p) => Gt(p, c)
  }), {}, {
    settings: {
      stroke: f,
      strokeWidth: void 0,
      fill: v,
      dataKey: r,
      nameKey: i,
      name: void 0,
      // Each TreemapNode has its own name
      hide: !1,
      type: void 0,
      color: v,
      unit: "",
      graphicalItemId: h
    }
  });
  return /* @__PURE__ */ u.createElement(We, {
    tooltipEntrySettings: y
  });
}), Ft = {
  top: 0,
  right: 0,
  bottom: 0,
  left: 0
};
function Bt(e) {
  var n = e.content, t = e.nodeProps, r = e.nodeHasOwnColors, i = e.branchIndex, o = e.isLeaf, a = e.treemapProps, l = e.onNestClick, s = e.defaultLabelEntry, d = a.id, h = a.isAnimationActive, v = a.animationBegin, f = a.animationDuration, c = a.animationEasing, y = a.isUpdateAnimationActive, p = a.type, g = a.colorPanel, b = a.dataKey, I = a.onAnimationStart, x = a.onAnimationEnd, E = a.onMouseEnter, k = a.onClick, P = a.onMouseLeave, A = a.themeGraphicalItems, C = a.themePageBackground, w = a.typography, T = t.width, H = t.height, O = t.x, K = t.y, ce = -O - T, ve = 0, me = (j) => {
    (o || p === "nest") && typeof E == "function" && E(t, j);
  }, pe = (j) => {
    (o || p === "nest") && typeof P == "function" && P(t, j);
  }, fe = () => {
    p === "nest" && t.depth > 0 && l(t), (o || p === "nest") && typeof k == "function" && k(t);
  }, ye = u.useCallback(() => {
    typeof x == "function" && x();
  }, [x]), ge = u.useCallback(() => {
    typeof I == "function" && I();
  }, [I]);
  return /* @__PURE__ */ u.createElement(lt, {
    animationId: "treemap-".concat(t.tooltipIndex),
    from: "translate(".concat(ce, "px, ").concat(ve, "px)"),
    to: "translate(0, 0)",
    attributeName: "transform",
    begin: v,
    easing: ot(c),
    isActive: h,
    duration: f,
    onAnimationStart: ge,
    onAnimationEnd: ye
  }, (j) => /* @__PURE__ */ u.createElement(R, {
    onMouseEnter: me,
    onMouseLeave: pe,
    onClick: fe,
    style: m(m({}, j), {}, {
      transformOrigin: "".concat(O, " ").concat(K)
    })
  }, /* @__PURE__ */ u.createElement(Ot, {
    id: d,
    content: n,
    dataKey: b,
    nodeProps: m(m({}, t), {}, {
      isAnimationActive: h,
      isUpdateAnimationActive: !y,
      width: T,
      height: H,
      x: O,
      y: K
    }),
    nodeHasOwnColors: r,
    branchIndex: i,
    type: p,
    colorPanel: g,
    themeGraphicalItems: A,
    themePageBackground: C
  }), s && /* @__PURE__ */ u.createElement(St, {
    entry: s,
    graphicalItems: A,
    typography: w
  })));
}
class he extends u.PureComponent {
  constructor() {
    super(...arguments), D(this, "state", m({}, Ct)), D(this, "handleClick", (n) => {
      var t = this.props, r = t.onClick, i = t.type;
      if (i === "nest" && n.children) {
        var o = this.props, a = o.width, l = o.height, s = o.dataKey, d = o.nameKey, h = o.aspectRatio, v = o.nodeInset, f = o.nodeGap, c = B({
          depth: 0,
          node: m(m({}, n), {}, {
            x: 0,
            y: 0,
            width: a,
            height: F(l, i)
          }),
          index: 0,
          dataKey: s,
          nameKey: d,
          // with Treemap nesting, should this continue nesting the index or start from empty string?
          nestedActiveTooltipIndex: n.tooltipIndex
        }), y = W(c, h, v, f), p = this.state.nestIndex;
        p.push(n), this.setState({
          formatRoot: y,
          currentRoot: c,
          nestIndex: p
        });
      }
      r && r(n);
    }), D(this, "handleTouchMove", (n) => {
      var t = n.touches[0];
      if (t != null) {
        var r = document.elementFromPoint(t.clientX, t.clientY);
        if (!(!r || !r.getAttribute || this.state.formatRoot == null)) {
          var i = r.getAttribute("data-recharts-item-index"), o = se(this.state.formatRoot, i);
          if (yt(o)) {
            var a = this.props, l = a.dataKey, s = a.dispatch, d = {
              x: o.x + o.width / 2,
              y: o.y + o.height / 2
            };
            s(ae({
              activeIndex: i,
              activeDataKey: l,
              activeCoordinate: d,
              activeGraphicalItemId: this.props.id
            }));
          }
        }
      }
    });
  }
  static getDerivedStateFromProps(n, t) {
    if (n.data !== t.prevData || n.type !== t.prevType || n.width !== t.prevWidth || n.height !== t.prevHeight || n.dataKey !== t.prevDataKey || n.aspectRatio !== t.prevAspectRatio || n.nodeInset !== t.prevNodeInset || n.nodeGap !== t.prevNodeGap) {
      var r = B({
        depth: 0,
        node: {
          // @ts-expect-error missing properties
          children: n.data,
          x: 0,
          y: 0,
          width: n.width,
          height: F(n.height, n.type)
        },
        index: 0,
        dataKey: n.dataKey,
        nameKey: n.nameKey
      }), i = W(r, n.aspectRatio, n.nodeInset, n.nodeGap);
      return m(m({}, t), {}, {
        formatRoot: i,
        currentRoot: r,
        nestIndex: [r],
        prevAspectRatio: n.aspectRatio,
        prevData: n.data,
        prevWidth: n.width,
        prevHeight: n.height,
        prevDataKey: n.dataKey,
        prevType: n.type,
        prevNodeInset: n.nodeInset,
        prevNodeGap: n.nodeGap
      });
    }
    return null;
  }
  handleNestIndex(n, t) {
    var r = this.state.nestIndex, i = this.props, o = i.width, a = i.height, l = i.dataKey, s = i.nameKey, d = i.aspectRatio, h = i.nodeInset, v = i.nodeGap, f = i.type, c = B({
      depth: 0,
      node: m(m({}, n), {}, {
        x: 0,
        y: 0,
        width: o,
        height: F(a, f)
      }),
      index: 0,
      dataKey: l,
      nameKey: s,
      // with Treemap nesting, should this continue nesting the index or start from empty string?
      nestedActiveTooltipIndex: n.tooltipIndex
    }), y = W(c, d, h, v);
    r = r.slice(0, t + 1), this.setState({
      formatRoot: y,
      currentRoot: n,
      nestIndex: r
    });
  }
  /**
   * @param root parent of the node
   * @param node the node to render
   * @param parentBranchIndex index of the top-level tile that the parent belongs to, undefined if the parent is the root
   * @param defaultLabels the default label entries, by the tooltip index of their node
   */
  renderNode(n, t, r, i) {
    var o = this.props, a = o.content, l = o.type, s = m(m(m({}, $(this.props)), t), {}, {
      root: n
    }), d = !t.children || !t.children.length, h = t.depth === 0 ? void 0 : r ?? t.index, v = this.state.currentRoot, f = ((v == null ? void 0 : v.children) || []).filter((c) => c.depth === t.depth && c.name === t.name);
    return !f.length && n.depth && l === "nest" ? null : /* @__PURE__ */ u.createElement(R, {
      key: "recharts-treemap-node-".concat(s.x, "-").concat(s.y, "-").concat(s.name),
      className: "recharts-treemap-depth-".concat(t.depth)
    }, /* @__PURE__ */ u.createElement(Bt, {
      isLeaf: d,
      content: a,
      nodeProps: s,
      nodeHasOwnColors: N(t) || N(this.props),
      branchIndex: h,
      treemapProps: this.props,
      onNestClick: this.handleClick,
      defaultLabelEntry: i.get(t.tooltipIndex)
    }), t.children && t.children.length ? t.children.map((c) => this.renderNode(t, c, h, i)) : null);
  }
  renderAllNodes(n) {
    var t = this.state.formatRoot;
    return t ? this.renderNode(t, t, void 0, n) : null;
  }
  /**
   * One entry per rendered tile, without the root.
   * In the nest mode, only the children of the current root are rendered, so only they get labels.
   */
  getLabelListEntries() {
    var n = this.state.formatRoot, t = this.props, r = t.type, i = t.colorPanel, o = t.themeGraphicalItems, a = t.themePageBackground, l = [], s = $(this.props), d = N(this.props), h = (f, c, y) => {
      var p, g = m(m(m({}, s), c), {}, {
        root: f
      }), b = d || N(c), I = q({
        nodeProps: g,
        nodeHasOwnColors: b,
        branchIndex: y,
        colorPanel: i,
        themeGraphicalItems: o,
        themePageBackground: a
      }), x = g.style, E = x != null && typeof x == "object" && "fill" in x ? x.fill : void 0, k = x != null && typeof x == "object" && "stroke" in x ? x.stroke : void 0, P = (p = E ?? V(g).color) !== null && p !== void 0 ? p : I.fill, A = k ?? ("stroke" in g ? g.stroke : I.stroke), C = m(m({}, de(c)), {}, {
        upperWidth: c.width,
        lowerWidth: c.width
      });
      if (l.push(m(m({}, C), {}, {
        viewBox: C,
        value: c.name,
        payload: c,
        fill: typeof P == "string" ? P : void 0,
        tileStroke: typeof A == "string" ? A : void 0,
        branchIndex: y,
        ignoresTheme: b,
        "data-recharts-item-index": c.tooltipIndex
      })), r !== "nest") {
        var w;
        (w = c.children) === null || w === void 0 || w.forEach((T) => h(c, T, y));
      }
    };
    if (n != null) {
      var v;
      (v = n.children) === null || v === void 0 || v.forEach((f) => h(n, f, f.index));
    }
    return l;
  }
  // render nest treemap
  renderNestIndex() {
    var n = this.props, t = n.nameKey, r = n.nestIndexContent, i = this.state.nestIndex;
    return /* @__PURE__ */ u.createElement("div", {
      className: "recharts-treemap-nest-index-wrapper",
      style: {
        marginTop: "8px",
        textAlign: "center"
      }
    }, i.map((o, a) => {
      var l = ne(o, t, "root"), s = typeof l == "string" ? l : "root", d;
      return /* @__PURE__ */ u.isValidElement(r) && (d = /* @__PURE__ */ u.cloneElement(r, o, a)), typeof r == "function" ? d = r(o, a) : d = s, // eslint-disable-next-line jsx-a11y/click-events-have-key-events, jsx-a11y/no-static-element-interactions
      /* @__PURE__ */ u.createElement("div", {
        onClick: this.handleNestIndex.bind(this, o, a),
        key: "nest-index-".concat(a, "-").concat(s),
        className: "recharts-treemap-nest-index-box",
        style: m(m({
          cursor: "pointer",
          display: "inline-block",
          padding: "0 7px"
        }, this.props.themeGraphicalItems == null && {
          background: "#000",
          color: "#fff"
        }), {}, {
          marginRight: "3px"
        }, this.props.typography)
      }, d);
    }));
  }
  render() {
    var n = this.props, t = n.width, r = n.height;
    n.className, n.style;
    var i = n.children, o = n.type, a = n.fill, l = dt(n, st), s = $(m(m({}, l), {}, {
      fill: L(a).color
    })), d = this.props, h = d.label, v = d.content, f = d.themeGraphicalItems, c = this.getLabelListEntries(), y = /* @__PURE__ */ u.isValidElement(v) || typeof v == "function", p = (h == null || h === !0) && !y, g = new Map(p ? c.filter(Tt).map((b) => [b.payload.tooltipIndex, b]) : []);
    return /* @__PURE__ */ u.createElement(u.Fragment, null, /* @__PURE__ */ u.createElement(Dt, {
      dataKey: this.props.dataKey,
      nameKey: this.props.nameKey,
      stroke: this.props.stroke,
      fill: L(this.props.fill).color,
      colorPanel: this.props.colorPanel,
      themeGraphicalItems: this.props.themeGraphicalItems,
      formatRoot: this.state.formatRoot,
      id: this.props.id
    }), /* @__PURE__ */ u.createElement(je, M({}, s, {
      width: t,
      height: F(r, o),
      onTouchMove: this.handleTouchMove
    }), /* @__PURE__ */ u.createElement(Ge, {
      isPanorama: !1
    }, this.renderAllNodes(g), /* @__PURE__ */ u.createElement(ue, {
      entries: c,
      graphicalItems: f
    }, /* @__PURE__ */ u.createElement(De, {
      label: h === !0 ? void 0 : h,
      pointerEvents: "none"
    }), i))), o === "nest" && this.renderNestIndex());
  }
}
D(he, "displayName", "Treemap");
function Wt(e) {
  var n = re(), t = Ne(), r = Le();
  if (!X(t) || !X(r))
    return null;
  var i = e.id;
  return /* @__PURE__ */ u.createElement(Ke, {
    id: i,
    type: "treemap"
  }, (o) => /* @__PURE__ */ u.createElement(he, M({}, e, {
    id: o,
    width: t,
    height: r,
    dispatch: n
  })));
}
function Rt(e) {
  var n, t = Ae((y) => ({
    graphicalItems: y.graphicalItems,
    pageBackground: we(y),
    typography: y.typography
  }), {}, void 0), r = ee(e, G), i = r.className, o = r.style, a = r.width, l = r.height, s = r.throttleDelay, d = r.throttledEvents, h = u.useState(null), v = le(h, 2), f = v[0], c = v[1];
  return /* @__PURE__ */ u.createElement(Ce, {
    preloadedState: {
      options: bt
    },
    reduxStoreName: (n = r.className) !== null && n !== void 0 ? n : "Treemap"
  }, /* @__PURE__ */ u.createElement(Te, {
    margin: Ft
  }), /* @__PURE__ */ u.createElement(Se, {
    throttleDelay: s,
    throttledEvents: d
  }), /* @__PURE__ */ u.createElement(Me, {
    dispatchTouchEvents: !1,
    className: i,
    style: o,
    width: a,
    height: l,
    responsive: !1,
    ref: (y) => {
      f == null && y != null && c(y);
    },
    onMouseEnter: void 0,
    onMouseLeave: void 0,
    onClick: void 0,
    onMouseMove: void 0,
    onMouseDown: void 0,
    onMouseUp: void 0,
    onContextMenu: void 0,
    onDoubleClick: void 0,
    onTouchStart: void 0,
    onTouchMove: void 0,
    onTouchEnd: void 0
  }, /* @__PURE__ */ u.createElement(Oe.Provider, {
    value: f
  }, /* @__PURE__ */ u.createElement(Wt, M({}, r, {
    themeGraphicalItems: t == null ? void 0 : t.graphicalItems,
    themePageBackground: t == null ? void 0 : t.pageBackground,
    typography: t == null ? void 0 : t.typography
  })))));
}
function _t({ data: e, title: n, height: t, motion: r, tooltip: i, legendPosition: o, chartTheme: a, radius: l = 0, labels: s = !0, fontSize: d = 14, labelMinWidth: h = 95, color: v, ratio: f = 1.6, strokeWidth: c = 3 }) {
  const y = Xe(a);
  return S.jsx(ze, { legendPosition: o, legendItems: e.map((p) => ({
    label: p.name,
    color: p.color ?? v
  })), title: n, height: t, chartTheme: a, children: S.jsx(Rt, { data: e, dataKey: "size", nameKey: "name", aspectRatio: f, content: ({ x: p, y: g, width: b, height: I, name: x, value: E, depth: k, children: P, color: A }) => k === 0 || P != null && P.length ? S.jsx("g", {}) : S.jsxs("g", { children: [S.jsx("rect", { x: p, y: g, width: b, height: I, className: "treemap-cell", rx: l, fill: typeof A == "string" ? A : v, stroke: y.surface, strokeWidth: c }), s && b > h && I > d * 2.5 && S.jsxs("text", { x: p + 12, y: g + 25, fill: y.text ?? "white", fontSize: d, stroke: y.text ? y.surface : void 0, strokeWidth: 4, strokeLinejoin: "round", paintOrder: "stroke", children: [String(x), " · ", E] })] }), ...Je(r), children: S.jsx(Qe, { options: i, motionEnabled: (r == null ? void 0 : r.enabled) !== !1, categoryKey: "name", fallbackColor: v }) }) });
}
export {
  _t as TreemapChart
};
