import { c as f, cf as M, cg as W, aE as A, ch as j, ci as L, cj as b, ck as K, aH as U, aF as C, cl as V, aG as B, cm as G, cn as q, co as H, i as Z, cp as X, r as n, av as Y, O as $, x, aw as J, cq as Q, cr as ee, at as ae, aS as re, u as te, Z as ie, L as P, F as D, aA as ne, n as g, cs as se, ae as h, ag as ce, al as le, a9 as oe, ct as p, am as ue } from "./dash-entry-FlI7fUkx.js";
import { P as ve } from "./Polygon-awYoQUGt.js";
import { b as de, c as me, e as fe } from "./PolarChart-CdmS8T01.js";
var O = (e, r, a) => {
  switch (r) {
    case "angleAxis":
      return C(e, a);
    case "radiusAxis":
      return U(e, a);
    default:
      throw new Error("Unexpected axis type: ".concat(r));
  }
}, w = (e, r, a) => {
  switch (r) {
    case "angleAxis":
      return B(e, a);
    case "radiusAxis":
      return V(e, a);
    default:
      throw new Error("Unexpected axis type: ".concat(r));
  }
}, xe = f([O, j, me, w], K), E = f([xe], M), N = f([A, fe, q, b], G), ge = f([A, O, j, E, de, w, L, N, b], W), pe = f([ge], (e) => {
  if (e) {
    var r = /* @__PURE__ */ new Map();
    return e.forEach((a) => {
      var t = (a.coordinate + 360) % 360;
      r.has(t) || r.set(t, a);
    }), Array.from(r.values());
  }
}), Fe = f([A, O, E, w, L, N, b], H), ye = ["children", "type"], ke = ["ref"];
function v() {
  return v = Object.assign ? Object.assign.bind() : function(e) {
    for (var r = 1; r < arguments.length; r++) {
      var a = arguments[r];
      for (var t in a) ({}).hasOwnProperty.call(a, t) && (e[t] = a[t]);
    }
    return e;
  }, v.apply(null, arguments);
}
function T(e, r) {
  var a = Object.keys(e);
  if (Object.getOwnPropertySymbols) {
    var t = Object.getOwnPropertySymbols(e);
    r && (t = t.filter(function(s) {
      return Object.getOwnPropertyDescriptor(e, s).enumerable;
    })), a.push.apply(a, t);
  }
  return a;
}
function u(e) {
  for (var r = 1; r < arguments.length; r++) {
    var a = arguments[r] != null ? arguments[r] : {};
    r % 2 ? T(Object(a), !0).forEach(function(t) {
      Pe(e, t, a[t]);
    }) : Object.getOwnPropertyDescriptors ? Object.defineProperties(e, Object.getOwnPropertyDescriptors(a)) : T(Object(a)).forEach(function(t) {
      Object.defineProperty(e, t, Object.getOwnPropertyDescriptor(a, t));
    });
  }
  return e;
}
function Pe(e, r, a) {
  return (r = he(r)) in e ? Object.defineProperty(e, r, { value: a, enumerable: !0, configurable: !0, writable: !0 }) : e[r] = a, e;
}
function he(e) {
  var r = Ae(e, "string");
  return typeof r == "symbol" ? r : r + "";
}
function Ae(e, r) {
  if (typeof e != "object" || !e) return e;
  var a = e[Symbol.toPrimitive];
  if (a !== void 0) {
    var t = a.call(e, r);
    if (typeof t != "object") return t;
    throw new TypeError("@@toPrimitive must return a primitive value.");
  }
  return (r === "string" ? String : Number)(e);
}
function R(e, r) {
  if (e == null) return {};
  var a, t, s = be(e, r);
  if (Object.getOwnPropertySymbols) {
    var c = Object.getOwnPropertySymbols(e);
    for (t = 0; t < c.length; t++) a = c[t], r.indexOf(a) === -1 && {}.propertyIsEnumerable.call(e, a) && (s[a] = e[a]);
  }
  return s;
}
function be(e, r) {
  if (e == null) return {};
  var a = {};
  for (var t in e) if ({}.hasOwnProperty.call(e, t)) {
    if (r.indexOf(t) !== -1) continue;
    a[t] = e[t];
  }
  return a;
}
var S = 1e-5, Oe = Math.cos(p(45)), we = "angleAxis";
function Ee(e) {
  var r = Y(), a = $(), t = n.useMemo(() => {
    e.children;
    var i = e.type, l = R(e, ye), o = ne(a, "angleAxis", i);
    if (o != null)
      return u(u({}, l), {}, {
        type: o
      });
  }, [e, a]), s = x((i) => C(i, t == null ? void 0 : t.id)), c = t === s;
  return n.useEffect(() => t == null ? J : (r(Q(t)), () => {
    r(ee(t));
  }), [r, t]), c ? e.children : null;
}
var Te = (e, r) => {
  var a = r.cx, t = r.cy, s = r.radius, c = r.orientation, i = r.tickSize, l = i || 8, o = h(a, t, s, e.coordinate), m = h(a, t, s + (c === "inner" ? -1 : 1) * l, e.coordinate);
  return {
    x1: o.x,
    y1: o.y,
    x2: m.x,
    y2: m.y
  };
}, Se = (e, r) => {
  var a = Math.cos(p(-e.coordinate));
  return a > S ? r === "outer" ? "start" : "end" : a < -S ? r === "outer" ? "end" : "start" : "middle";
}, je = (e) => {
  var r = Math.cos(p(-e.coordinate)), a = Math.sin(p(-e.coordinate));
  return Math.abs(r) <= Oe ? a > 0 ? "start" : "end" : "middle";
}, Le = (e) => {
  var r = e.cx, a = e.cy, t = e.radius, s = e.axisLineType, c = e.axisLine, i = e.ticks;
  if (!c)
    return null;
  var l = u(u({}, g(e)), {}, {
    fill: "none"
  }, g(c));
  if (s === "circle")
    return /* @__PURE__ */ n.createElement(se, v({
      className: "recharts-polar-angle-axis-line"
    }, l, {
      cx: r,
      cy: a,
      r: t
    }));
  var o = i.map((m) => h(r, a, t, m.coordinate));
  return /* @__PURE__ */ n.createElement(ve, v({
    className: "recharts-polar-angle-axis-line"
  }, l, {
    points: o
  }));
}, Ce = (e) => {
  var r = e.tick, a = e.tickProps, t = e.value;
  return r ? /* @__PURE__ */ n.isValidElement(r) ? /* @__PURE__ */ n.cloneElement(r, a) : typeof r == "function" ? r(a) : /* @__PURE__ */ n.createElement(ue, v({}, a, {
    className: "recharts-polar-angle-axis-tick-value"
  }), t) : null;
}, De = (e) => {
  var r = e.tick, a = e.tickLine, t = e.tickFormatter, s = e.stroke, c = e.ticks, i = g(e);
  i.ref;
  var l = R(i, ke), o = ce(r), m = u(u({}, l), {}, {
    fill: "none"
  }, g(a)), _ = c.map((d, y) => {
    var k = Te(d, e), I = Se(d, e.orientation), z = je(d), F = u(u(u({}, l), {}, {
      // @ts-expect-error customTickProps is contributing unknown props
      textAnchor: I,
      verticalAnchor: z,
      // @ts-expect-error customTickProps is contributing unknown props
      stroke: "none",
      // @ts-expect-error customTickProps is contributing unknown props
      fill: s
    }, o), {}, {
      index: y,
      payload: d,
      x: k.x2,
      y: k.y2
    });
    return /* @__PURE__ */ n.createElement(P, v({
      className: D("recharts-polar-angle-axis-tick", le(r)),
      key: "tick-".concat(d.coordinate)
    }, oe(e, d, y)), a && /* @__PURE__ */ n.createElement("line", v({
      className: "recharts-polar-angle-axis-tick-line"
    }, m, k)), /* @__PURE__ */ n.createElement(Ce, {
      tick: r,
      tickProps: F,
      value: t ? t(d.value, y) : d.value
    }));
  });
  return /* @__PURE__ */ n.createElement(P, {
    className: "recharts-polar-angle-axis-ticks"
  }, _);
}, Ne = (e) => {
  var r = e.angleAxisId, a = x(ae), t = x((o) => E(o, "angleAxis", r)), s = re(), c = x((o) => pe(o, "angleAxis", r, s)), i = te();
  if (a == null || !c || !c.length || t == null)
    return null;
  var l = u(u(u({}, e), {}, {
    scale: t
  }, a), {}, {
    radius: a.outerRadius,
    ticks: c
  });
  return /* @__PURE__ */ n.createElement(ie, {
    zIndex: l.zIndex
  }, /* @__PURE__ */ n.createElement(P, {
    className: D("recharts-polar-angle-axis", we, l.className)
  }, /* @__PURE__ */ n.createElement(Le, v({}, i == null ? void 0 : i.axis, l)), /* @__PURE__ */ n.createElement(De, v({}, i == null ? void 0 : i.axis, l))));
};
function Re(e) {
  var r, a = Z(e, X);
  return /* @__PURE__ */ n.createElement(Ee, {
    id: a.angleAxisId,
    scale: a.scale,
    type: a.type,
    dataKey: a.dataKey,
    unit: void 0,
    name: a.name,
    allowDuplicatedCategory: !1,
    allowDataOverflow: !1,
    reversed: a.reversed,
    includeHidden: !1,
    allowDecimals: a.allowDecimals,
    tickCount: a.tickCount,
    niceTicks: (r = a.niceTicks) !== null && r !== void 0 ? r : "auto",
    ticks: a.ticks,
    tick: a.tick,
    domain: a.domain
  }, /* @__PURE__ */ n.createElement(Ne, a));
}
Re.displayName = "PolarAngleAxis";
export {
  Re as P,
  ge as a,
  E as b,
  Fe as c,
  pe as s
};
