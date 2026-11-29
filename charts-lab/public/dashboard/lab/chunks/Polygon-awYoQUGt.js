import { r as o, cZ as d, F as b, aZ as f, c_ as y } from "./dash-entry-FlI7fUkx.js";
var p = ["points", "className", "baseLinePoints", "connectNulls"], m;
function c() {
  return c = Object.assign ? Object.assign.bind() : function(e) {
    for (var n = 1; n < arguments.length; n++) {
      var t = arguments[n];
      for (var r in t) ({}).hasOwnProperty.call(t, r) && (e[r] = t[r]);
    }
    return e;
  }, c.apply(null, arguments);
}
function O(e, n) {
  if (e == null) return {};
  var t, r, a = j(e, n);
  if (Object.getOwnPropertySymbols) {
    var l = Object.getOwnPropertySymbols(e);
    for (r = 0; r < l.length; r++) t = l[r], n.indexOf(t) === -1 && {}.propertyIsEnumerable.call(e, t) && (a[t] = e[t]);
  }
  return a;
}
function j(e, n) {
  if (e == null) return {};
  var t = {};
  for (var r in e) if ({}.hasOwnProperty.call(e, r)) {
    if (n.indexOf(r) !== -1) continue;
    t[r] = e[r];
  }
  return t;
}
function E(e, n) {
  return n || (n = e.slice(0)), Object.freeze(Object.defineProperties(e, { raw: { value: Object.freeze(n) } }));
}
var h = (e) => e != null && e.x === +e.x && e.y === +e.y, L = function() {
  var n = arguments.length > 0 && arguments[0] !== void 0 ? arguments[0] : [], t = [[]];
  n.forEach((s) => {
    var i = t[t.length - 1];
    h(s) ? i && i.push(s) : i && i.length > 0 && t.push([]);
  });
  var r = n[0], a = t[t.length - 1];
  h(r) && a && a.push(r);
  var l = t[t.length - 1];
  return l && l.length <= 0 && (t = t.slice(0, -1)), t;
}, u = (e, n) => {
  var t = L(e);
  n && (t = [t.reduce((a, l) => [...a, ...l], [])]);
  var r = t.map((a) => a.reduce((l, s, i) => y(m || (m = E(["", "", "", ",", ""])), l, i === 0 ? "M" : "L", s.x, s.y), "")).join("");
  return t.length === 1 ? "".concat(r, "Z") : r;
}, x = (e, n, t) => {
  var r = u(e, t);
  return "".concat(r.slice(-1) === "Z" ? r.slice(0, -1) : r, "L").concat(u(Array.from(n).reverse(), t).slice(1));
}, P = (e) => {
  var n = e.points, t = e.className, r = e.baseLinePoints, a = e.connectNulls, l = O(e, p);
  if (!n || !n.length)
    return null;
  var s = b("recharts-polygon", t);
  if (r && r.length) {
    var i = l.stroke && l.stroke !== "none", g = x(n, r, a);
    return /* @__PURE__ */ o.createElement("g", {
      className: s
    }, /* @__PURE__ */ o.createElement("path", c({}, f(l), {
      fill: g.slice(-1) === "Z" ? l.fill : "none",
      stroke: "none",
      d: g
    })), i ? /* @__PURE__ */ o.createElement("path", c({}, f(l), {
      fill: "none",
      d: u(n, a)
    })) : null, i ? /* @__PURE__ */ o.createElement("path", c({}, f(l), {
      fill: "none",
      d: u(r, a)
    })) : null);
  }
  var v = u(n, a);
  return /* @__PURE__ */ o.createElement("path", c({}, f(l), {
    fill: v.slice(-1) === "Z" ? l.fill : "none",
    className: s,
    d: v
  }));
}, _ = (e) => {
  var n = e.fill;
  return n != null && typeof n == "object" ? /* @__PURE__ */ o.createElement(d, {
    fill: n
  }, (t) => /* @__PURE__ */ o.createElement(P, c({}, e, {
    fill: t
  }))) : /* @__PURE__ */ o.createElement(P, c({}, e, {
    fill: n
  }));
};
export {
  _ as P
};
