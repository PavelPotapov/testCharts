var cj = Object.defineProperty;
var fj = (e, t, r) => t in e ? cj(e, t, { enumerable: !0, configurable: !0, writable: !0, value: r }) : e[t] = r;
var ac = (e, t, r) => fj(e, typeof t != "symbol" ? t + "" : t, r);
function dj(e, t) {
  for (var r = 0; r < t.length; r++) {
    const n = t[r];
    if (typeof n != "string" && !Array.isArray(n)) {
      for (const a in n)
        if (a !== "default" && !(a in e)) {
          const l = Object.getOwnPropertyDescriptor(n, a);
          l && Object.defineProperty(e, a, l.get ? l : {
            enumerable: !0,
            get: () => n[a]
          });
        }
    }
  }
  return Object.freeze(Object.defineProperty(e, Symbol.toStringTag, { value: "Module" }));
}
function jk(e) {
  return e && e.__esModule && Object.prototype.hasOwnProperty.call(e, "default") ? e.default : e;
}
var Ev = { exports: {} }, Ce = {};
/**
 * @license React
 * react.production.min.js
 *
 * Copyright (c) Facebook, Inc. and its affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */
var Vx;
function hj() {
  if (Vx) return Ce;
  Vx = 1;
  var e = Symbol.for("react.element"), t = Symbol.for("react.portal"), r = Symbol.for("react.fragment"), n = Symbol.for("react.strict_mode"), a = Symbol.for("react.profiler"), l = Symbol.for("react.provider"), u = Symbol.for("react.context"), s = Symbol.for("react.forward_ref"), f = Symbol.for("react.suspense"), d = Symbol.for("react.memo"), v = Symbol.for("react.lazy"), p = Symbol.iterator;
  function y(M) {
    return M === null || typeof M != "object" ? null : (M = p && M[p] || M["@@iterator"], typeof M == "function" ? M : null);
  }
  var b = { isMounted: function() {
    return !1;
  }, enqueueForceUpdate: function() {
  }, enqueueReplaceState: function() {
  }, enqueueSetState: function() {
  } }, k = Object.assign, S = {};
  function w(M, K, ae) {
    this.props = M, this.context = K, this.refs = S, this.updater = ae || b;
  }
  w.prototype.isReactComponent = {}, w.prototype.setState = function(M, K) {
    if (typeof M != "object" && typeof M != "function" && M != null) throw Error("setState(...): takes an object of state variables to update or a function which returns an object of state variables.");
    this.updater.enqueueSetState(this, M, K, "setState");
  }, w.prototype.forceUpdate = function(M) {
    this.updater.enqueueForceUpdate(this, M, "forceUpdate");
  };
  function _() {
  }
  _.prototype = w.prototype;
  function O(M, K, ae) {
    this.props = M, this.context = K, this.refs = S, this.updater = ae || b;
  }
  var E = O.prototype = new _();
  E.constructor = O, k(E, w.prototype), E.isPureReactComponent = !0;
  var P = Array.isArray, I = Object.prototype.hasOwnProperty, C = { current: null }, T = { key: !0, ref: !0, __self: !0, __source: !0 };
  function $(M, K, ae) {
    var ie, ve = {}, xe = null, ke = null;
    if (K != null) for (ie in K.ref !== void 0 && (ke = K.ref), K.key !== void 0 && (xe = "" + K.key), K) I.call(K, ie) && !T.hasOwnProperty(ie) && (ve[ie] = K[ie]);
    var Pe = arguments.length - 2;
    if (Pe === 1) ve.children = ae;
    else if (1 < Pe) {
      for (var Y = Array(Pe), pe = 0; pe < Pe; pe++) Y[pe] = arguments[pe + 2];
      ve.children = Y;
    }
    if (M && M.defaultProps) for (ie in Pe = M.defaultProps, Pe) ve[ie] === void 0 && (ve[ie] = Pe[ie]);
    return { $$typeof: e, type: M, key: xe, ref: ke, props: ve, _owner: C.current };
  }
  function B(M, K) {
    return { $$typeof: e, type: M.type, key: K, ref: M.ref, props: M.props, _owner: M._owner };
  }
  function F(M) {
    return typeof M == "object" && M !== null && M.$$typeof === e;
  }
  function q(M) {
    var K = { "=": "=0", ":": "=2" };
    return "$" + M.replace(/[=:]/g, function(ae) {
      return K[ae];
    });
  }
  var W = /\/+/g;
  function Q(M, K) {
    return typeof M == "object" && M !== null && M.key != null ? q("" + M.key) : K.toString(36);
  }
  function V(M, K, ae, ie, ve) {
    var xe = typeof M;
    (xe === "undefined" || xe === "boolean") && (M = null);
    var ke = !1;
    if (M === null) ke = !0;
    else switch (xe) {
      case "string":
      case "number":
        ke = !0;
        break;
      case "object":
        switch (M.$$typeof) {
          case e:
          case t:
            ke = !0;
        }
    }
    if (ke) return ke = M, ve = ve(ke), M = ie === "" ? "." + Q(ke, 0) : ie, P(ve) ? (ae = "", M != null && (ae = M.replace(W, "$&/") + "/"), V(ve, K, ae, "", function(pe) {
      return pe;
    })) : ve != null && (F(ve) && (ve = B(ve, ae + (!ve.key || ke && ke.key === ve.key ? "" : ("" + ve.key).replace(W, "$&/") + "/") + M)), K.push(ve)), 1;
    if (ke = 0, ie = ie === "" ? "." : ie + ":", P(M)) for (var Pe = 0; Pe < M.length; Pe++) {
      xe = M[Pe];
      var Y = ie + Q(xe, Pe);
      ke += V(xe, K, ae, Y, ve);
    }
    else if (Y = y(M), typeof Y == "function") for (M = Y.call(M), Pe = 0; !(xe = M.next()).done; ) xe = xe.value, Y = ie + Q(xe, Pe++), ke += V(xe, K, ae, Y, ve);
    else if (xe === "object") throw K = String(M), Error("Objects are not valid as a React child (found: " + (K === "[object Object]" ? "object with keys {" + Object.keys(M).join(", ") + "}" : K) + "). If you meant to render a collection of children, use an array instead.");
    return ke;
  }
  function le(M, K, ae) {
    if (M == null) return M;
    var ie = [], ve = 0;
    return V(M, ie, "", "", function(xe) {
      return K.call(ae, xe, ve++);
    }), ie;
  }
  function se(M) {
    if (M._status === -1) {
      var K = M._result;
      K = K(), K.then(function(ae) {
        (M._status === 0 || M._status === -1) && (M._status = 1, M._result = ae);
      }, function(ae) {
        (M._status === 0 || M._status === -1) && (M._status = 2, M._result = ae);
      }), M._status === -1 && (M._status = 0, M._result = K);
    }
    if (M._status === 1) return M._result.default;
    throw M._result;
  }
  var oe = { current: null }, H = { transition: null }, re = { ReactCurrentDispatcher: oe, ReactCurrentBatchConfig: H, ReactCurrentOwner: C };
  function G() {
    throw Error("act(...) is not supported in production builds of React.");
  }
  return Ce.Children = { map: le, forEach: function(M, K, ae) {
    le(M, function() {
      K.apply(this, arguments);
    }, ae);
  }, count: function(M) {
    var K = 0;
    return le(M, function() {
      K++;
    }), K;
  }, toArray: function(M) {
    return le(M, function(K) {
      return K;
    }) || [];
  }, only: function(M) {
    if (!F(M)) throw Error("React.Children.only expected to receive a single React element child.");
    return M;
  } }, Ce.Component = w, Ce.Fragment = r, Ce.Profiler = a, Ce.PureComponent = O, Ce.StrictMode = n, Ce.Suspense = f, Ce.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED = re, Ce.act = G, Ce.cloneElement = function(M, K, ae) {
    if (M == null) throw Error("React.cloneElement(...): The argument must be a React element, but you passed " + M + ".");
    var ie = k({}, M.props), ve = M.key, xe = M.ref, ke = M._owner;
    if (K != null) {
      if (K.ref !== void 0 && (xe = K.ref, ke = C.current), K.key !== void 0 && (ve = "" + K.key), M.type && M.type.defaultProps) var Pe = M.type.defaultProps;
      for (Y in K) I.call(K, Y) && !T.hasOwnProperty(Y) && (ie[Y] = K[Y] === void 0 && Pe !== void 0 ? Pe[Y] : K[Y]);
    }
    var Y = arguments.length - 2;
    if (Y === 1) ie.children = ae;
    else if (1 < Y) {
      Pe = Array(Y);
      for (var pe = 0; pe < Y; pe++) Pe[pe] = arguments[pe + 2];
      ie.children = Pe;
    }
    return { $$typeof: e, type: M.type, key: ve, ref: xe, props: ie, _owner: ke };
  }, Ce.createContext = function(M) {
    return M = { $$typeof: u, _currentValue: M, _currentValue2: M, _threadCount: 0, Provider: null, Consumer: null, _defaultValue: null, _globalName: null }, M.Provider = { $$typeof: l, _context: M }, M.Consumer = M;
  }, Ce.createElement = $, Ce.createFactory = function(M) {
    var K = $.bind(null, M);
    return K.type = M, K;
  }, Ce.createRef = function() {
    return { current: null };
  }, Ce.forwardRef = function(M) {
    return { $$typeof: s, render: M };
  }, Ce.isValidElement = F, Ce.lazy = function(M) {
    return { $$typeof: v, _payload: { _status: -1, _result: M }, _init: se };
  }, Ce.memo = function(M, K) {
    return { $$typeof: d, type: M, compare: K === void 0 ? null : K };
  }, Ce.startTransition = function(M) {
    var K = H.transition;
    H.transition = {};
    try {
      M();
    } finally {
      H.transition = K;
    }
  }, Ce.unstable_act = G, Ce.useCallback = function(M, K) {
    return oe.current.useCallback(M, K);
  }, Ce.useContext = function(M) {
    return oe.current.useContext(M);
  }, Ce.useDebugValue = function() {
  }, Ce.useDeferredValue = function(M) {
    return oe.current.useDeferredValue(M);
  }, Ce.useEffect = function(M, K) {
    return oe.current.useEffect(M, K);
  }, Ce.useId = function() {
    return oe.current.useId();
  }, Ce.useImperativeHandle = function(M, K, ae) {
    return oe.current.useImperativeHandle(M, K, ae);
  }, Ce.useInsertionEffect = function(M, K) {
    return oe.current.useInsertionEffect(M, K);
  }, Ce.useLayoutEffect = function(M, K) {
    return oe.current.useLayoutEffect(M, K);
  }, Ce.useMemo = function(M, K) {
    return oe.current.useMemo(M, K);
  }, Ce.useReducer = function(M, K, ae) {
    return oe.current.useReducer(M, K, ae);
  }, Ce.useRef = function(M) {
    return oe.current.useRef(M);
  }, Ce.useState = function(M) {
    return oe.current.useState(M);
  }, Ce.useSyncExternalStore = function(M, K, ae) {
    return oe.current.useSyncExternalStore(M, K, ae);
  }, Ce.useTransition = function() {
    return oe.current.useTransition();
  }, Ce.version = "18.3.1", Ce;
}
var Yx;
function No() {
  return Yx || (Yx = 1, Ev.exports = hj()), Ev.exports;
}
var x = No();
const vj = /* @__PURE__ */ jk(x), pj = /* @__PURE__ */ dj({
  __proto__: null,
  default: vj
}, [x]);
var oc = {}, Cv = { exports: {} }, er = {}, Iv = { exports: {} }, jv = {};
/**
 * @license React
 * scheduler.production.min.js
 *
 * Copyright (c) Facebook, Inc. and its affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */
var Gx;
function mj() {
  return Gx || (Gx = 1, (function(e) {
    function t(H, re) {
      var G = H.length;
      H.push(re);
      e: for (; 0 < G; ) {
        var M = G - 1 >>> 1, K = H[M];
        if (0 < a(K, re)) H[M] = re, H[G] = K, G = M;
        else break e;
      }
    }
    function r(H) {
      return H.length === 0 ? null : H[0];
    }
    function n(H) {
      if (H.length === 0) return null;
      var re = H[0], G = H.pop();
      if (G !== re) {
        H[0] = G;
        e: for (var M = 0, K = H.length, ae = K >>> 1; M < ae; ) {
          var ie = 2 * (M + 1) - 1, ve = H[ie], xe = ie + 1, ke = H[xe];
          if (0 > a(ve, G)) xe < K && 0 > a(ke, ve) ? (H[M] = ke, H[xe] = G, M = xe) : (H[M] = ve, H[ie] = G, M = ie);
          else if (xe < K && 0 > a(ke, G)) H[M] = ke, H[xe] = G, M = xe;
          else break e;
        }
      }
      return re;
    }
    function a(H, re) {
      var G = H.sortIndex - re.sortIndex;
      return G !== 0 ? G : H.id - re.id;
    }
    if (typeof performance == "object" && typeof performance.now == "function") {
      var l = performance;
      e.unstable_now = function() {
        return l.now();
      };
    } else {
      var u = Date, s = u.now();
      e.unstable_now = function() {
        return u.now() - s;
      };
    }
    var f = [], d = [], v = 1, p = null, y = 3, b = !1, k = !1, S = !1, w = typeof setTimeout == "function" ? setTimeout : null, _ = typeof clearTimeout == "function" ? clearTimeout : null, O = typeof setImmediate < "u" ? setImmediate : null;
    typeof navigator < "u" && navigator.scheduling !== void 0 && navigator.scheduling.isInputPending !== void 0 && navigator.scheduling.isInputPending.bind(navigator.scheduling);
    function E(H) {
      for (var re = r(d); re !== null; ) {
        if (re.callback === null) n(d);
        else if (re.startTime <= H) n(d), re.sortIndex = re.expirationTime, t(f, re);
        else break;
        re = r(d);
      }
    }
    function P(H) {
      if (S = !1, E(H), !k) if (r(f) !== null) k = !0, se(I);
      else {
        var re = r(d);
        re !== null && oe(P, re.startTime - H);
      }
    }
    function I(H, re) {
      k = !1, S && (S = !1, _($), $ = -1), b = !0;
      var G = y;
      try {
        for (E(re), p = r(f); p !== null && (!(p.expirationTime > re) || H && !q()); ) {
          var M = p.callback;
          if (typeof M == "function") {
            p.callback = null, y = p.priorityLevel;
            var K = M(p.expirationTime <= re);
            re = e.unstable_now(), typeof K == "function" ? p.callback = K : p === r(f) && n(f), E(re);
          } else n(f);
          p = r(f);
        }
        if (p !== null) var ae = !0;
        else {
          var ie = r(d);
          ie !== null && oe(P, ie.startTime - re), ae = !1;
        }
        return ae;
      } finally {
        p = null, y = G, b = !1;
      }
    }
    var C = !1, T = null, $ = -1, B = 5, F = -1;
    function q() {
      return !(e.unstable_now() - F < B);
    }
    function W() {
      if (T !== null) {
        var H = e.unstable_now();
        F = H;
        var re = !0;
        try {
          re = T(!0, H);
        } finally {
          re ? Q() : (C = !1, T = null);
        }
      } else C = !1;
    }
    var Q;
    if (typeof O == "function") Q = function() {
      O(W);
    };
    else if (typeof MessageChannel < "u") {
      var V = new MessageChannel(), le = V.port2;
      V.port1.onmessage = W, Q = function() {
        le.postMessage(null);
      };
    } else Q = function() {
      w(W, 0);
    };
    function se(H) {
      T = H, C || (C = !0, Q());
    }
    function oe(H, re) {
      $ = w(function() {
        H(e.unstable_now());
      }, re);
    }
    e.unstable_IdlePriority = 5, e.unstable_ImmediatePriority = 1, e.unstable_LowPriority = 4, e.unstable_NormalPriority = 3, e.unstable_Profiling = null, e.unstable_UserBlockingPriority = 2, e.unstable_cancelCallback = function(H) {
      H.callback = null;
    }, e.unstable_continueExecution = function() {
      k || b || (k = !0, se(I));
    }, e.unstable_forceFrameRate = function(H) {
      0 > H || 125 < H ? console.error("forceFrameRate takes a positive int between 0 and 125, forcing frame rates higher than 125 fps is not supported") : B = 0 < H ? Math.floor(1e3 / H) : 5;
    }, e.unstable_getCurrentPriorityLevel = function() {
      return y;
    }, e.unstable_getFirstCallbackNode = function() {
      return r(f);
    }, e.unstable_next = function(H) {
      switch (y) {
        case 1:
        case 2:
        case 3:
          var re = 3;
          break;
        default:
          re = y;
      }
      var G = y;
      y = re;
      try {
        return H();
      } finally {
        y = G;
      }
    }, e.unstable_pauseExecution = function() {
    }, e.unstable_requestPaint = function() {
    }, e.unstable_runWithPriority = function(H, re) {
      switch (H) {
        case 1:
        case 2:
        case 3:
        case 4:
        case 5:
          break;
        default:
          H = 3;
      }
      var G = y;
      y = H;
      try {
        return re();
      } finally {
        y = G;
      }
    }, e.unstable_scheduleCallback = function(H, re, G) {
      var M = e.unstable_now();
      switch (typeof G == "object" && G !== null ? (G = G.delay, G = typeof G == "number" && 0 < G ? M + G : M) : G = M, H) {
        case 1:
          var K = -1;
          break;
        case 2:
          K = 250;
          break;
        case 5:
          K = 1073741823;
          break;
        case 4:
          K = 1e4;
          break;
        default:
          K = 5e3;
      }
      return K = G + K, H = { id: v++, callback: re, priorityLevel: H, startTime: G, expirationTime: K, sortIndex: -1 }, G > M ? (H.sortIndex = G, t(d, H), r(f) === null && H === r(d) && (S ? (_($), $ = -1) : S = !0, oe(P, G - M))) : (H.sortIndex = K, t(f, H), k || b || (k = !0, se(I))), H;
    }, e.unstable_shouldYield = q, e.unstable_wrapCallback = function(H) {
      var re = y;
      return function() {
        var G = y;
        y = re;
        try {
          return H.apply(this, arguments);
        } finally {
          y = G;
        }
      };
    };
  })(jv)), jv;
}
var qx;
function yj() {
  return qx || (qx = 1, Iv.exports = mj()), Iv.exports;
}
/**
 * @license React
 * react-dom.production.min.js
 *
 * Copyright (c) Facebook, Inc. and its affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */
var Xx;
function gj() {
  if (Xx) return er;
  Xx = 1;
  var e = No(), t = yj();
  function r(i) {
    for (var o = "https://reactjs.org/docs/error-decoder.html?invariant=" + i, c = 1; c < arguments.length; c++) o += "&args[]=" + encodeURIComponent(arguments[c]);
    return "Minified React error #" + i + "; visit " + o + " for the full message or use the non-minified dev environment for full errors and additional helpful warnings.";
  }
  var n = /* @__PURE__ */ new Set(), a = {};
  function l(i, o) {
    u(i, o), u(i + "Capture", o);
  }
  function u(i, o) {
    for (a[i] = o, i = 0; i < o.length; i++) n.add(o[i]);
  }
  var s = !(typeof window > "u" || typeof window.document > "u" || typeof window.document.createElement > "u"), f = Object.prototype.hasOwnProperty, d = /^[:A-Z_a-z\u00C0-\u00D6\u00D8-\u00F6\u00F8-\u02FF\u0370-\u037D\u037F-\u1FFF\u200C-\u200D\u2070-\u218F\u2C00-\u2FEF\u3001-\uD7FF\uF900-\uFDCF\uFDF0-\uFFFD][:A-Z_a-z\u00C0-\u00D6\u00D8-\u00F6\u00F8-\u02FF\u0370-\u037D\u037F-\u1FFF\u200C-\u200D\u2070-\u218F\u2C00-\u2FEF\u3001-\uD7FF\uF900-\uFDCF\uFDF0-\uFFFD\-.0-9\u00B7\u0300-\u036F\u203F-\u2040]*$/, v = {}, p = {};
  function y(i) {
    return f.call(p, i) ? !0 : f.call(v, i) ? !1 : d.test(i) ? p[i] = !0 : (v[i] = !0, !1);
  }
  function b(i, o, c, h) {
    if (c !== null && c.type === 0) return !1;
    switch (typeof o) {
      case "function":
      case "symbol":
        return !0;
      case "boolean":
        return h ? !1 : c !== null ? !c.acceptsBooleans : (i = i.toLowerCase().slice(0, 5), i !== "data-" && i !== "aria-");
      default:
        return !1;
    }
  }
  function k(i, o, c, h) {
    if (o === null || typeof o > "u" || b(i, o, c, h)) return !0;
    if (h) return !1;
    if (c !== null) switch (c.type) {
      case 3:
        return !o;
      case 4:
        return o === !1;
      case 5:
        return isNaN(o);
      case 6:
        return isNaN(o) || 1 > o;
    }
    return !1;
  }
  function S(i, o, c, h, m, g, A) {
    this.acceptsBooleans = o === 2 || o === 3 || o === 4, this.attributeName = h, this.attributeNamespace = m, this.mustUseProperty = c, this.propertyName = i, this.type = o, this.sanitizeURL = g, this.removeEmptyString = A;
  }
  var w = {};
  "children dangerouslySetInnerHTML defaultValue defaultChecked innerHTML suppressContentEditableWarning suppressHydrationWarning style".split(" ").forEach(function(i) {
    w[i] = new S(i, 0, !1, i, null, !1, !1);
  }), [["acceptCharset", "accept-charset"], ["className", "class"], ["htmlFor", "for"], ["httpEquiv", "http-equiv"]].forEach(function(i) {
    var o = i[0];
    w[o] = new S(o, 1, !1, i[1], null, !1, !1);
  }), ["contentEditable", "draggable", "spellCheck", "value"].forEach(function(i) {
    w[i] = new S(i, 2, !1, i.toLowerCase(), null, !1, !1);
  }), ["autoReverse", "externalResourcesRequired", "focusable", "preserveAlpha"].forEach(function(i) {
    w[i] = new S(i, 2, !1, i, null, !1, !1);
  }), "allowFullScreen async autoFocus autoPlay controls default defer disabled disablePictureInPicture disableRemotePlayback formNoValidate hidden loop noModule noValidate open playsInline readOnly required reversed scoped seamless itemScope".split(" ").forEach(function(i) {
    w[i] = new S(i, 3, !1, i.toLowerCase(), null, !1, !1);
  }), ["checked", "multiple", "muted", "selected"].forEach(function(i) {
    w[i] = new S(i, 3, !0, i, null, !1, !1);
  }), ["capture", "download"].forEach(function(i) {
    w[i] = new S(i, 4, !1, i, null, !1, !1);
  }), ["cols", "rows", "size", "span"].forEach(function(i) {
    w[i] = new S(i, 6, !1, i, null, !1, !1);
  }), ["rowSpan", "start"].forEach(function(i) {
    w[i] = new S(i, 5, !1, i.toLowerCase(), null, !1, !1);
  });
  var _ = /[\-:]([a-z])/g;
  function O(i) {
    return i[1].toUpperCase();
  }
  "accent-height alignment-baseline arabic-form baseline-shift cap-height clip-path clip-rule color-interpolation color-interpolation-filters color-profile color-rendering dominant-baseline enable-background fill-opacity fill-rule flood-color flood-opacity font-family font-size font-size-adjust font-stretch font-style font-variant font-weight glyph-name glyph-orientation-horizontal glyph-orientation-vertical horiz-adv-x horiz-origin-x image-rendering letter-spacing lighting-color marker-end marker-mid marker-start overline-position overline-thickness paint-order panose-1 pointer-events rendering-intent shape-rendering stop-color stop-opacity strikethrough-position strikethrough-thickness stroke-dasharray stroke-dashoffset stroke-linecap stroke-linejoin stroke-miterlimit stroke-opacity stroke-width text-anchor text-decoration text-rendering underline-position underline-thickness unicode-bidi unicode-range units-per-em v-alphabetic v-hanging v-ideographic v-mathematical vector-effect vert-adv-y vert-origin-x vert-origin-y word-spacing writing-mode xmlns:xlink x-height".split(" ").forEach(function(i) {
    var o = i.replace(
      _,
      O
    );
    w[o] = new S(o, 1, !1, i, null, !1, !1);
  }), "xlink:actuate xlink:arcrole xlink:role xlink:show xlink:title xlink:type".split(" ").forEach(function(i) {
    var o = i.replace(_, O);
    w[o] = new S(o, 1, !1, i, "http://www.w3.org/1999/xlink", !1, !1);
  }), ["xml:base", "xml:lang", "xml:space"].forEach(function(i) {
    var o = i.replace(_, O);
    w[o] = new S(o, 1, !1, i, "http://www.w3.org/XML/1998/namespace", !1, !1);
  }), ["tabIndex", "crossOrigin"].forEach(function(i) {
    w[i] = new S(i, 1, !1, i.toLowerCase(), null, !1, !1);
  }), w.xlinkHref = new S("xlinkHref", 1, !1, "xlink:href", "http://www.w3.org/1999/xlink", !0, !1), ["src", "href", "action", "formAction"].forEach(function(i) {
    w[i] = new S(i, 1, !1, i.toLowerCase(), null, !0, !0);
  });
  function E(i, o, c, h) {
    var m = w.hasOwnProperty(o) ? w[o] : null;
    (m !== null ? m.type !== 0 : h || !(2 < o.length) || o[0] !== "o" && o[0] !== "O" || o[1] !== "n" && o[1] !== "N") && (k(o, c, m, h) && (c = null), h || m === null ? y(o) && (c === null ? i.removeAttribute(o) : i.setAttribute(o, "" + c)) : m.mustUseProperty ? i[m.propertyName] = c === null ? m.type === 3 ? !1 : "" : c : (o = m.attributeName, h = m.attributeNamespace, c === null ? i.removeAttribute(o) : (m = m.type, c = m === 3 || m === 4 && c === !0 ? "" : "" + c, h ? i.setAttributeNS(h, o, c) : i.setAttribute(o, c))));
  }
  var P = e.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED, I = Symbol.for("react.element"), C = Symbol.for("react.portal"), T = Symbol.for("react.fragment"), $ = Symbol.for("react.strict_mode"), B = Symbol.for("react.profiler"), F = Symbol.for("react.provider"), q = Symbol.for("react.context"), W = Symbol.for("react.forward_ref"), Q = Symbol.for("react.suspense"), V = Symbol.for("react.suspense_list"), le = Symbol.for("react.memo"), se = Symbol.for("react.lazy"), oe = Symbol.for("react.offscreen"), H = Symbol.iterator;
  function re(i) {
    return i === null || typeof i != "object" ? null : (i = H && i[H] || i["@@iterator"], typeof i == "function" ? i : null);
  }
  var G = Object.assign, M;
  function K(i) {
    if (M === void 0) try {
      throw Error();
    } catch (c) {
      var o = c.stack.trim().match(/\n( *(at )?)/);
      M = o && o[1] || "";
    }
    return `
` + M + i;
  }
  var ae = !1;
  function ie(i, o) {
    if (!i || ae) return "";
    ae = !0;
    var c = Error.prepareStackTrace;
    Error.prepareStackTrace = void 0;
    try {
      if (o) if (o = function() {
        throw Error();
      }, Object.defineProperty(o.prototype, "props", { set: function() {
        throw Error();
      } }), typeof Reflect == "object" && Reflect.construct) {
        try {
          Reflect.construct(o, []);
        } catch (U) {
          var h = U;
        }
        Reflect.construct(i, [], o);
      } else {
        try {
          o.call();
        } catch (U) {
          h = U;
        }
        i.call(o.prototype);
      }
      else {
        try {
          throw Error();
        } catch (U) {
          h = U;
        }
        i();
      }
    } catch (U) {
      if (U && h && typeof U.stack == "string") {
        for (var m = U.stack.split(`
`), g = h.stack.split(`
`), A = m.length - 1, j = g.length - 1; 1 <= A && 0 <= j && m[A] !== g[j]; ) j--;
        for (; 1 <= A && 0 <= j; A--, j--) if (m[A] !== g[j]) {
          if (A !== 1 || j !== 1)
            do
              if (A--, j--, 0 > j || m[A] !== g[j]) {
                var D = `
` + m[A].replace(" at new ", " at ");
                return i.displayName && D.includes("<anonymous>") && (D = D.replace("<anonymous>", i.displayName)), D;
              }
            while (1 <= A && 0 <= j);
          break;
        }
      }
    } finally {
      ae = !1, Error.prepareStackTrace = c;
    }
    return (i = i ? i.displayName || i.name : "") ? K(i) : "";
  }
  function ve(i) {
    switch (i.tag) {
      case 5:
        return K(i.type);
      case 16:
        return K("Lazy");
      case 13:
        return K("Suspense");
      case 19:
        return K("SuspenseList");
      case 0:
      case 2:
      case 15:
        return i = ie(i.type, !1), i;
      case 11:
        return i = ie(i.type.render, !1), i;
      case 1:
        return i = ie(i.type, !0), i;
      default:
        return "";
    }
  }
  function xe(i) {
    if (i == null) return null;
    if (typeof i == "function") return i.displayName || i.name || null;
    if (typeof i == "string") return i;
    switch (i) {
      case T:
        return "Fragment";
      case C:
        return "Portal";
      case B:
        return "Profiler";
      case $:
        return "StrictMode";
      case Q:
        return "Suspense";
      case V:
        return "SuspenseList";
    }
    if (typeof i == "object") switch (i.$$typeof) {
      case q:
        return (i.displayName || "Context") + ".Consumer";
      case F:
        return (i._context.displayName || "Context") + ".Provider";
      case W:
        var o = i.render;
        return i = i.displayName, i || (i = o.displayName || o.name || "", i = i !== "" ? "ForwardRef(" + i + ")" : "ForwardRef"), i;
      case le:
        return o = i.displayName || null, o !== null ? o : xe(i.type) || "Memo";
      case se:
        o = i._payload, i = i._init;
        try {
          return xe(i(o));
        } catch {
        }
    }
    return null;
  }
  function ke(i) {
    var o = i.type;
    switch (i.tag) {
      case 24:
        return "Cache";
      case 9:
        return (o.displayName || "Context") + ".Consumer";
      case 10:
        return (o._context.displayName || "Context") + ".Provider";
      case 18:
        return "DehydratedFragment";
      case 11:
        return i = o.render, i = i.displayName || i.name || "", o.displayName || (i !== "" ? "ForwardRef(" + i + ")" : "ForwardRef");
      case 7:
        return "Fragment";
      case 5:
        return o;
      case 4:
        return "Portal";
      case 3:
        return "Root";
      case 6:
        return "Text";
      case 16:
        return xe(o);
      case 8:
        return o === $ ? "StrictMode" : "Mode";
      case 22:
        return "Offscreen";
      case 12:
        return "Profiler";
      case 21:
        return "Scope";
      case 13:
        return "Suspense";
      case 19:
        return "SuspenseList";
      case 25:
        return "TracingMarker";
      case 1:
      case 0:
      case 17:
      case 2:
      case 14:
      case 15:
        if (typeof o == "function") return o.displayName || o.name || null;
        if (typeof o == "string") return o;
    }
    return null;
  }
  function Pe(i) {
    switch (typeof i) {
      case "boolean":
      case "number":
      case "string":
      case "undefined":
        return i;
      case "object":
        return i;
      default:
        return "";
    }
  }
  function Y(i) {
    var o = i.type;
    return (i = i.nodeName) && i.toLowerCase() === "input" && (o === "checkbox" || o === "radio");
  }
  function pe(i) {
    var o = Y(i) ? "checked" : "value", c = Object.getOwnPropertyDescriptor(i.constructor.prototype, o), h = "" + i[o];
    if (!i.hasOwnProperty(o) && typeof c < "u" && typeof c.get == "function" && typeof c.set == "function") {
      var m = c.get, g = c.set;
      return Object.defineProperty(i, o, { configurable: !0, get: function() {
        return m.call(this);
      }, set: function(A) {
        h = "" + A, g.call(this, A);
      } }), Object.defineProperty(i, o, { enumerable: c.enumerable }), { getValue: function() {
        return h;
      }, setValue: function(A) {
        h = "" + A;
      }, stopTracking: function() {
        i._valueTracker = null, delete i[o];
      } };
    }
  }
  function Oe(i) {
    i._valueTracker || (i._valueTracker = pe(i));
  }
  function J(i) {
    if (!i) return !1;
    var o = i._valueTracker;
    if (!o) return !0;
    var c = o.getValue(), h = "";
    return i && (h = Y(i) ? i.checked ? "true" : "false" : i.value), i = h, i !== c ? (o.setValue(i), !0) : !1;
  }
  function Fe(i) {
    if (i = i || (typeof document < "u" ? document : void 0), typeof i > "u") return null;
    try {
      return i.activeElement || i.body;
    } catch {
      return i.body;
    }
  }
  function Ie(i, o) {
    var c = o.checked;
    return G({}, o, { defaultChecked: void 0, defaultValue: void 0, value: void 0, checked: c ?? i._wrapperState.initialChecked });
  }
  function rt(i, o) {
    var c = o.defaultValue == null ? "" : o.defaultValue, h = o.checked != null ? o.checked : o.defaultChecked;
    c = Pe(o.value != null ? o.value : c), i._wrapperState = { initialChecked: h, initialValue: c, controlled: o.type === "checkbox" || o.type === "radio" ? o.checked != null : o.value != null };
  }
  function Ge(i, o) {
    o = o.checked, o != null && E(i, "checked", o, !1);
  }
  function Ke(i, o) {
    Ge(i, o);
    var c = Pe(o.value), h = o.type;
    if (c != null) h === "number" ? (c === 0 && i.value === "" || i.value != c) && (i.value = "" + c) : i.value !== "" + c && (i.value = "" + c);
    else if (h === "submit" || h === "reset") {
      i.removeAttribute("value");
      return;
    }
    o.hasOwnProperty("value") ? Li(i, o.type, c) : o.hasOwnProperty("defaultValue") && Li(i, o.type, Pe(o.defaultValue)), o.checked == null && o.defaultChecked != null && (i.defaultChecked = !!o.defaultChecked);
  }
  function _n(i, o, c) {
    if (o.hasOwnProperty("value") || o.hasOwnProperty("defaultValue")) {
      var h = o.type;
      if (!(h !== "submit" && h !== "reset" || o.value !== void 0 && o.value !== null)) return;
      o = "" + i._wrapperState.initialValue, c || o === i.value || (i.value = o), i.defaultValue = o;
    }
    c = i.name, c !== "" && (i.name = ""), i.defaultChecked = !!i._wrapperState.initialChecked, c !== "" && (i.name = c);
  }
  function Li(i, o, c) {
    (o !== "number" || Fe(i.ownerDocument) !== i) && (c == null ? i.defaultValue = "" + i._wrapperState.initialValue : i.defaultValue !== "" + c && (i.defaultValue = "" + c));
  }
  var dr = Array.isArray;
  function Se(i, o, c, h) {
    if (i = i.options, o) {
      o = {};
      for (var m = 0; m < c.length; m++) o["$" + c[m]] = !0;
      for (c = 0; c < i.length; c++) m = o.hasOwnProperty("$" + i[c].value), i[c].selected !== m && (i[c].selected = m), m && h && (i[c].defaultSelected = !0);
    } else {
      for (c = "" + Pe(c), o = null, m = 0; m < i.length; m++) {
        if (i[m].value === c) {
          i[m].selected = !0, h && (i[m].defaultSelected = !0);
          return;
        }
        o !== null || i[m].disabled || (o = i[m]);
      }
      o !== null && (o.selected = !0);
    }
  }
  function zi(i, o) {
    if (o.dangerouslySetInnerHTML != null) throw Error(r(91));
    return G({}, o, { value: void 0, defaultValue: void 0, children: "" + i._wrapperState.initialValue });
  }
  function tl(i, o) {
    var c = o.value;
    if (c == null) {
      if (c = o.children, o = o.defaultValue, c != null) {
        if (o != null) throw Error(r(92));
        if (dr(c)) {
          if (1 < c.length) throw Error(r(93));
          c = c[0];
        }
        o = c;
      }
      o == null && (o = ""), c = o;
    }
    i._wrapperState = { initialValue: Pe(c) };
  }
  function Ma(i, o) {
    var c = Pe(o.value), h = Pe(o.defaultValue);
    c != null && (c = "" + c, c !== i.value && (i.value = c), o.defaultValue == null && i.defaultValue !== c && (i.defaultValue = c)), h != null && (i.defaultValue = "" + h);
  }
  function Vr(i) {
    var o = i.textContent;
    o === i._wrapperState.initialValue && o !== "" && o !== null && (i.value = o);
  }
  function rl(i) {
    switch (i) {
      case "svg":
        return "http://www.w3.org/2000/svg";
      case "math":
        return "http://www.w3.org/1998/Math/MathML";
      default:
        return "http://www.w3.org/1999/xhtml";
    }
  }
  function Fi(i, o) {
    return i == null || i === "http://www.w3.org/1999/xhtml" ? rl(o) : i === "http://www.w3.org/2000/svg" && o === "foreignObject" ? "http://www.w3.org/1999/xhtml" : i;
  }
  var Zn, Da = (function(i) {
    return typeof MSApp < "u" && MSApp.execUnsafeLocalFunction ? function(o, c, h, m) {
      MSApp.execUnsafeLocalFunction(function() {
        return i(o, c, h, m);
      });
    } : i;
  })(function(i, o) {
    if (i.namespaceURI !== "http://www.w3.org/2000/svg" || "innerHTML" in i) i.innerHTML = o;
    else {
      for (Zn = Zn || document.createElement("div"), Zn.innerHTML = "<svg>" + o.valueOf().toString() + "</svg>", o = Zn.firstChild; i.firstChild; ) i.removeChild(i.firstChild);
      for (; o.firstChild; ) i.appendChild(o.firstChild);
    }
  });
  function Pn(i, o) {
    if (o) {
      var c = i.firstChild;
      if (c && c === i.lastChild && c.nodeType === 3) {
        c.nodeValue = o;
        return;
      }
    }
    i.textContent = o;
  }
  var Bi = {
    animationIterationCount: !0,
    aspectRatio: !0,
    borderImageOutset: !0,
    borderImageSlice: !0,
    borderImageWidth: !0,
    boxFlex: !0,
    boxFlexGroup: !0,
    boxOrdinalGroup: !0,
    columnCount: !0,
    columns: !0,
    flex: !0,
    flexGrow: !0,
    flexPositive: !0,
    flexShrink: !0,
    flexNegative: !0,
    flexOrder: !0,
    gridArea: !0,
    gridRow: !0,
    gridRowEnd: !0,
    gridRowSpan: !0,
    gridRowStart: !0,
    gridColumn: !0,
    gridColumnEnd: !0,
    gridColumnSpan: !0,
    gridColumnStart: !0,
    fontWeight: !0,
    lineClamp: !0,
    lineHeight: !0,
    opacity: !0,
    order: !0,
    orphans: !0,
    tabSize: !0,
    widows: !0,
    zIndex: !0,
    zoom: !0,
    fillOpacity: !0,
    floodOpacity: !0,
    stopOpacity: !0,
    strokeDasharray: !0,
    strokeDashoffset: !0,
    strokeMiterlimit: !0,
    strokeOpacity: !0,
    strokeWidth: !0
  }, nl = ["Webkit", "ms", "Moz", "O"];
  Object.keys(Bi).forEach(function(i) {
    nl.forEach(function(o) {
      o = o + i.charAt(0).toUpperCase() + i.substring(1), Bi[o] = Bi[i];
    });
  });
  function qu(i, o, c) {
    return o == null || typeof o == "boolean" || o === "" ? "" : c || typeof o != "number" || o === 0 || Bi.hasOwnProperty(i) && Bi[i] ? ("" + o).trim() : o + "px";
  }
  function Xu(i, o) {
    i = i.style;
    for (var c in o) if (o.hasOwnProperty(c)) {
      var h = c.indexOf("--") === 0, m = qu(c, o[c], h);
      c === "float" && (c = "cssFloat"), h ? i.setProperty(c, m) : i[c] = m;
    }
  }
  var Na = G({ menuitem: !0 }, { area: !0, base: !0, br: !0, col: !0, embed: !0, hr: !0, img: !0, input: !0, keygen: !0, link: !0, meta: !0, param: !0, source: !0, track: !0, wbr: !0 });
  function jr(i, o) {
    if (o) {
      if (Na[i] && (o.children != null || o.dangerouslySetInnerHTML != null)) throw Error(r(137, i));
      if (o.dangerouslySetInnerHTML != null) {
        if (o.children != null) throw Error(r(60));
        if (typeof o.dangerouslySetInnerHTML != "object" || !("__html" in o.dangerouslySetInnerHTML)) throw Error(r(61));
      }
      if (o.style != null && typeof o.style != "object") throw Error(r(62));
    }
  }
  function $a(i, o) {
    if (i.indexOf("-") === -1) return typeof o.is == "string";
    switch (i) {
      case "annotation-xml":
      case "color-profile":
      case "font-face":
      case "font-face-src":
      case "font-face-uri":
      case "font-face-format":
      case "font-face-name":
      case "missing-glyph":
        return !1;
      default:
        return !0;
    }
  }
  var il = null;
  function al(i) {
    return i = i.target || i.srcElement || window, i.correspondingUseElement && (i = i.correspondingUseElement), i.nodeType === 3 ? i.parentNode : i;
  }
  var On = null, Qn = null, Le = null;
  function Nt(i) {
    if (i = Cl(i)) {
      if (typeof On != "function") throw Error(r(280));
      var o = i.stateNode;
      o && (o = bs(o), On(i.stateNode, i.type, o));
    }
  }
  function hr(i) {
    Qn ? Le ? Le.push(i) : Le = [i] : Qn = i;
  }
  function ol() {
    if (Qn) {
      var i = Qn, o = Le;
      if (Le = Qn = null, Nt(i), o) for (i = 0; i < o.length; i++) Nt(o[i]);
    }
  }
  function ll(i, o) {
    return i(o);
  }
  function Wi() {
  }
  var ul = !1;
  function Zu(i, o, c) {
    if (ul) return i(o, c);
    ul = !0;
    try {
      return ll(i, o, c);
    } finally {
      ul = !1, (Qn !== null || Le !== null) && (Wi(), ol());
    }
  }
  function Ui(i, o) {
    var c = i.stateNode;
    if (c === null) return null;
    var h = bs(c);
    if (h === null) return null;
    c = h[o];
    e: switch (o) {
      case "onClick":
      case "onClickCapture":
      case "onDoubleClick":
      case "onDoubleClickCapture":
      case "onMouseDown":
      case "onMouseDownCapture":
      case "onMouseMove":
      case "onMouseMoveCapture":
      case "onMouseUp":
      case "onMouseUpCapture":
      case "onMouseEnter":
        (h = !h.disabled) || (i = i.type, h = !(i === "button" || i === "input" || i === "select" || i === "textarea")), i = !h;
        break e;
      default:
        i = !1;
    }
    if (i) return null;
    if (c && typeof c != "function") throw Error(r(231, o, typeof c));
    return c;
  }
  var sl = !1;
  if (s) try {
    var Jn = {};
    Object.defineProperty(Jn, "passive", { get: function() {
      sl = !0;
    } }), window.addEventListener("test", Jn, Jn), window.removeEventListener("test", Jn, Jn);
  } catch {
    sl = !1;
  }
  function vg(i, o, c, h, m, g, A, j, D) {
    var U = Array.prototype.slice.call(arguments, 3);
    try {
      o.apply(c, U);
    } catch (ee) {
      this.onError(ee);
    }
  }
  var cl = !1, Qu = null, Ju = !1, Yd = null, yI = { onError: function(i) {
    cl = !0, Qu = i;
  } };
  function gI(i, o, c, h, m, g, A, j, D) {
    cl = !1, Qu = null, vg.apply(yI, arguments);
  }
  function xI(i, o, c, h, m, g, A, j, D) {
    if (gI.apply(this, arguments), cl) {
      if (cl) {
        var U = Qu;
        cl = !1, Qu = null;
      } else throw Error(r(198));
      Ju || (Ju = !0, Yd = U);
    }
  }
  function Ki(i) {
    var o = i, c = i;
    if (i.alternate) for (; o.return; ) o = o.return;
    else {
      i = o;
      do
        o = i, (o.flags & 4098) !== 0 && (c = o.return), i = o.return;
      while (i);
    }
    return o.tag === 3 ? c : null;
  }
  function pg(i) {
    if (i.tag === 13) {
      var o = i.memoizedState;
      if (o === null && (i = i.alternate, i !== null && (o = i.memoizedState)), o !== null) return o.dehydrated;
    }
    return null;
  }
  function mg(i) {
    if (Ki(i) !== i) throw Error(r(188));
  }
  function bI(i) {
    var o = i.alternate;
    if (!o) {
      if (o = Ki(i), o === null) throw Error(r(188));
      return o !== i ? null : i;
    }
    for (var c = i, h = o; ; ) {
      var m = c.return;
      if (m === null) break;
      var g = m.alternate;
      if (g === null) {
        if (h = m.return, h !== null) {
          c = h;
          continue;
        }
        break;
      }
      if (m.child === g.child) {
        for (g = m.child; g; ) {
          if (g === c) return mg(m), i;
          if (g === h) return mg(m), o;
          g = g.sibling;
        }
        throw Error(r(188));
      }
      if (c.return !== h.return) c = m, h = g;
      else {
        for (var A = !1, j = m.child; j; ) {
          if (j === c) {
            A = !0, c = m, h = g;
            break;
          }
          if (j === h) {
            A = !0, h = m, c = g;
            break;
          }
          j = j.sibling;
        }
        if (!A) {
          for (j = g.child; j; ) {
            if (j === c) {
              A = !0, c = g, h = m;
              break;
            }
            if (j === h) {
              A = !0, h = g, c = m;
              break;
            }
            j = j.sibling;
          }
          if (!A) throw Error(r(189));
        }
      }
      if (c.alternate !== h) throw Error(r(190));
    }
    if (c.tag !== 3) throw Error(r(188));
    return c.stateNode.current === c ? i : o;
  }
  function yg(i) {
    return i = bI(i), i !== null ? gg(i) : null;
  }
  function gg(i) {
    if (i.tag === 5 || i.tag === 6) return i;
    for (i = i.child; i !== null; ) {
      var o = gg(i);
      if (o !== null) return o;
      i = i.sibling;
    }
    return null;
  }
  var xg = t.unstable_scheduleCallback, bg = t.unstable_cancelCallback, wI = t.unstable_shouldYield, SI = t.unstable_requestPaint, ot = t.unstable_now, kI = t.unstable_getCurrentPriorityLevel, Gd = t.unstable_ImmediatePriority, wg = t.unstable_UserBlockingPriority, es = t.unstable_NormalPriority, AI = t.unstable_LowPriority, Sg = t.unstable_IdlePriority, ts = null, Yr = null;
  function _I(i) {
    if (Yr && typeof Yr.onCommitFiberRoot == "function") try {
      Yr.onCommitFiberRoot(ts, i, void 0, (i.current.flags & 128) === 128);
    } catch {
    }
  }
  var Tr = Math.clz32 ? Math.clz32 : EI, PI = Math.log, OI = Math.LN2;
  function EI(i) {
    return i >>>= 0, i === 0 ? 32 : 31 - (PI(i) / OI | 0) | 0;
  }
  var rs = 64, ns = 4194304;
  function fl(i) {
    switch (i & -i) {
      case 1:
        return 1;
      case 2:
        return 2;
      case 4:
        return 4;
      case 8:
        return 8;
      case 16:
        return 16;
      case 32:
        return 32;
      case 64:
      case 128:
      case 256:
      case 512:
      case 1024:
      case 2048:
      case 4096:
      case 8192:
      case 16384:
      case 32768:
      case 65536:
      case 131072:
      case 262144:
      case 524288:
      case 1048576:
      case 2097152:
        return i & 4194240;
      case 4194304:
      case 8388608:
      case 16777216:
      case 33554432:
      case 67108864:
        return i & 130023424;
      case 134217728:
        return 134217728;
      case 268435456:
        return 268435456;
      case 536870912:
        return 536870912;
      case 1073741824:
        return 1073741824;
      default:
        return i;
    }
  }
  function is(i, o) {
    var c = i.pendingLanes;
    if (c === 0) return 0;
    var h = 0, m = i.suspendedLanes, g = i.pingedLanes, A = c & 268435455;
    if (A !== 0) {
      var j = A & ~m;
      j !== 0 ? h = fl(j) : (g &= A, g !== 0 && (h = fl(g)));
    } else A = c & ~m, A !== 0 ? h = fl(A) : g !== 0 && (h = fl(g));
    if (h === 0) return 0;
    if (o !== 0 && o !== h && (o & m) === 0 && (m = h & -h, g = o & -o, m >= g || m === 16 && (g & 4194240) !== 0)) return o;
    if ((h & 4) !== 0 && (h |= c & 16), o = i.entangledLanes, o !== 0) for (i = i.entanglements, o &= h; 0 < o; ) c = 31 - Tr(o), m = 1 << c, h |= i[c], o &= ~m;
    return h;
  }
  function CI(i, o) {
    switch (i) {
      case 1:
      case 2:
      case 4:
        return o + 250;
      case 8:
      case 16:
      case 32:
      case 64:
      case 128:
      case 256:
      case 512:
      case 1024:
      case 2048:
      case 4096:
      case 8192:
      case 16384:
      case 32768:
      case 65536:
      case 131072:
      case 262144:
      case 524288:
      case 1048576:
      case 2097152:
        return o + 5e3;
      case 4194304:
      case 8388608:
      case 16777216:
      case 33554432:
      case 67108864:
        return -1;
      case 134217728:
      case 268435456:
      case 536870912:
      case 1073741824:
        return -1;
      default:
        return -1;
    }
  }
  function II(i, o) {
    for (var c = i.suspendedLanes, h = i.pingedLanes, m = i.expirationTimes, g = i.pendingLanes; 0 < g; ) {
      var A = 31 - Tr(g), j = 1 << A, D = m[A];
      D === -1 ? ((j & c) === 0 || (j & h) !== 0) && (m[A] = CI(j, o)) : D <= o && (i.expiredLanes |= j), g &= ~j;
    }
  }
  function qd(i) {
    return i = i.pendingLanes & -1073741825, i !== 0 ? i : i & 1073741824 ? 1073741824 : 0;
  }
  function kg() {
    var i = rs;
    return rs <<= 1, (rs & 4194240) === 0 && (rs = 64), i;
  }
  function Xd(i) {
    for (var o = [], c = 0; 31 > c; c++) o.push(i);
    return o;
  }
  function dl(i, o, c) {
    i.pendingLanes |= o, o !== 536870912 && (i.suspendedLanes = 0, i.pingedLanes = 0), i = i.eventTimes, o = 31 - Tr(o), i[o] = c;
  }
  function jI(i, o) {
    var c = i.pendingLanes & ~o;
    i.pendingLanes = o, i.suspendedLanes = 0, i.pingedLanes = 0, i.expiredLanes &= o, i.mutableReadLanes &= o, i.entangledLanes &= o, o = i.entanglements;
    var h = i.eventTimes;
    for (i = i.expirationTimes; 0 < c; ) {
      var m = 31 - Tr(c), g = 1 << m;
      o[m] = 0, h[m] = -1, i[m] = -1, c &= ~g;
    }
  }
  function Zd(i, o) {
    var c = i.entangledLanes |= o;
    for (i = i.entanglements; c; ) {
      var h = 31 - Tr(c), m = 1 << h;
      m & o | i[h] & o && (i[h] |= o), c &= ~m;
    }
  }
  var ze = 0;
  function Ag(i) {
    return i &= -i, 1 < i ? 4 < i ? (i & 268435455) !== 0 ? 16 : 536870912 : 4 : 1;
  }
  var _g, Qd, Pg, Og, Eg, Jd = !1, as = [], ei = null, ti = null, ri = null, hl = /* @__PURE__ */ new Map(), vl = /* @__PURE__ */ new Map(), ni = [], TI = "mousedown mouseup touchcancel touchend touchstart auxclick dblclick pointercancel pointerdown pointerup dragend dragstart drop compositionend compositionstart keydown keypress keyup input textInput copy cut paste click change contextmenu reset submit".split(" ");
  function Cg(i, o) {
    switch (i) {
      case "focusin":
      case "focusout":
        ei = null;
        break;
      case "dragenter":
      case "dragleave":
        ti = null;
        break;
      case "mouseover":
      case "mouseout":
        ri = null;
        break;
      case "pointerover":
      case "pointerout":
        hl.delete(o.pointerId);
        break;
      case "gotpointercapture":
      case "lostpointercapture":
        vl.delete(o.pointerId);
    }
  }
  function pl(i, o, c, h, m, g) {
    return i === null || i.nativeEvent !== g ? (i = { blockedOn: o, domEventName: c, eventSystemFlags: h, nativeEvent: g, targetContainers: [m] }, o !== null && (o = Cl(o), o !== null && Qd(o)), i) : (i.eventSystemFlags |= h, o = i.targetContainers, m !== null && o.indexOf(m) === -1 && o.push(m), i);
  }
  function MI(i, o, c, h, m) {
    switch (o) {
      case "focusin":
        return ei = pl(ei, i, o, c, h, m), !0;
      case "dragenter":
        return ti = pl(ti, i, o, c, h, m), !0;
      case "mouseover":
        return ri = pl(ri, i, o, c, h, m), !0;
      case "pointerover":
        var g = m.pointerId;
        return hl.set(g, pl(hl.get(g) || null, i, o, c, h, m)), !0;
      case "gotpointercapture":
        return g = m.pointerId, vl.set(g, pl(vl.get(g) || null, i, o, c, h, m)), !0;
    }
    return !1;
  }
  function Ig(i) {
    var o = Hi(i.target);
    if (o !== null) {
      var c = Ki(o);
      if (c !== null) {
        if (o = c.tag, o === 13) {
          if (o = pg(c), o !== null) {
            i.blockedOn = o, Eg(i.priority, function() {
              Pg(c);
            });
            return;
          }
        } else if (o === 3 && c.stateNode.current.memoizedState.isDehydrated) {
          i.blockedOn = c.tag === 3 ? c.stateNode.containerInfo : null;
          return;
        }
      }
    }
    i.blockedOn = null;
  }
  function os(i) {
    if (i.blockedOn !== null) return !1;
    for (var o = i.targetContainers; 0 < o.length; ) {
      var c = th(i.domEventName, i.eventSystemFlags, o[0], i.nativeEvent);
      if (c === null) {
        c = i.nativeEvent;
        var h = new c.constructor(c.type, c);
        il = h, c.target.dispatchEvent(h), il = null;
      } else return o = Cl(c), o !== null && Qd(o), i.blockedOn = c, !1;
      o.shift();
    }
    return !0;
  }
  function jg(i, o, c) {
    os(i) && c.delete(o);
  }
  function DI() {
    Jd = !1, ei !== null && os(ei) && (ei = null), ti !== null && os(ti) && (ti = null), ri !== null && os(ri) && (ri = null), hl.forEach(jg), vl.forEach(jg);
  }
  function ml(i, o) {
    i.blockedOn === o && (i.blockedOn = null, Jd || (Jd = !0, t.unstable_scheduleCallback(t.unstable_NormalPriority, DI)));
  }
  function yl(i) {
    function o(m) {
      return ml(m, i);
    }
    if (0 < as.length) {
      ml(as[0], i);
      for (var c = 1; c < as.length; c++) {
        var h = as[c];
        h.blockedOn === i && (h.blockedOn = null);
      }
    }
    for (ei !== null && ml(ei, i), ti !== null && ml(ti, i), ri !== null && ml(ri, i), hl.forEach(o), vl.forEach(o), c = 0; c < ni.length; c++) h = ni[c], h.blockedOn === i && (h.blockedOn = null);
    for (; 0 < ni.length && (c = ni[0], c.blockedOn === null); ) Ig(c), c.blockedOn === null && ni.shift();
  }
  var Ra = P.ReactCurrentBatchConfig, ls = !0;
  function NI(i, o, c, h) {
    var m = ze, g = Ra.transition;
    Ra.transition = null;
    try {
      ze = 1, eh(i, o, c, h);
    } finally {
      ze = m, Ra.transition = g;
    }
  }
  function $I(i, o, c, h) {
    var m = ze, g = Ra.transition;
    Ra.transition = null;
    try {
      ze = 4, eh(i, o, c, h);
    } finally {
      ze = m, Ra.transition = g;
    }
  }
  function eh(i, o, c, h) {
    if (ls) {
      var m = th(i, o, c, h);
      if (m === null) gh(i, o, h, us, c), Cg(i, h);
      else if (MI(m, i, o, c, h)) h.stopPropagation();
      else if (Cg(i, h), o & 4 && -1 < TI.indexOf(i)) {
        for (; m !== null; ) {
          var g = Cl(m);
          if (g !== null && _g(g), g = th(i, o, c, h), g === null && gh(i, o, h, us, c), g === m) break;
          m = g;
        }
        m !== null && h.stopPropagation();
      } else gh(i, o, h, null, c);
    }
  }
  var us = null;
  function th(i, o, c, h) {
    if (us = null, i = al(h), i = Hi(i), i !== null) if (o = Ki(i), o === null) i = null;
    else if (c = o.tag, c === 13) {
      if (i = pg(o), i !== null) return i;
      i = null;
    } else if (c === 3) {
      if (o.stateNode.current.memoizedState.isDehydrated) return o.tag === 3 ? o.stateNode.containerInfo : null;
      i = null;
    } else o !== i && (i = null);
    return us = i, null;
  }
  function Tg(i) {
    switch (i) {
      case "cancel":
      case "click":
      case "close":
      case "contextmenu":
      case "copy":
      case "cut":
      case "auxclick":
      case "dblclick":
      case "dragend":
      case "dragstart":
      case "drop":
      case "focusin":
      case "focusout":
      case "input":
      case "invalid":
      case "keydown":
      case "keypress":
      case "keyup":
      case "mousedown":
      case "mouseup":
      case "paste":
      case "pause":
      case "play":
      case "pointercancel":
      case "pointerdown":
      case "pointerup":
      case "ratechange":
      case "reset":
      case "resize":
      case "seeked":
      case "submit":
      case "touchcancel":
      case "touchend":
      case "touchstart":
      case "volumechange":
      case "change":
      case "selectionchange":
      case "textInput":
      case "compositionstart":
      case "compositionend":
      case "compositionupdate":
      case "beforeblur":
      case "afterblur":
      case "beforeinput":
      case "blur":
      case "fullscreenchange":
      case "focus":
      case "hashchange":
      case "popstate":
      case "select":
      case "selectstart":
        return 1;
      case "drag":
      case "dragenter":
      case "dragexit":
      case "dragleave":
      case "dragover":
      case "mousemove":
      case "mouseout":
      case "mouseover":
      case "pointermove":
      case "pointerout":
      case "pointerover":
      case "scroll":
      case "toggle":
      case "touchmove":
      case "wheel":
      case "mouseenter":
      case "mouseleave":
      case "pointerenter":
      case "pointerleave":
        return 4;
      case "message":
        switch (kI()) {
          case Gd:
            return 1;
          case wg:
            return 4;
          case es:
          case AI:
            return 16;
          case Sg:
            return 536870912;
          default:
            return 16;
        }
      default:
        return 16;
    }
  }
  var ii = null, rh = null, ss = null;
  function Mg() {
    if (ss) return ss;
    var i, o = rh, c = o.length, h, m = "value" in ii ? ii.value : ii.textContent, g = m.length;
    for (i = 0; i < c && o[i] === m[i]; i++) ;
    var A = c - i;
    for (h = 1; h <= A && o[c - h] === m[g - h]; h++) ;
    return ss = m.slice(i, 1 < h ? 1 - h : void 0);
  }
  function cs(i) {
    var o = i.keyCode;
    return "charCode" in i ? (i = i.charCode, i === 0 && o === 13 && (i = 13)) : i = o, i === 10 && (i = 13), 32 <= i || i === 13 ? i : 0;
  }
  function fs() {
    return !0;
  }
  function Dg() {
    return !1;
  }
  function nr(i) {
    function o(c, h, m, g, A) {
      this._reactName = c, this._targetInst = m, this.type = h, this.nativeEvent = g, this.target = A, this.currentTarget = null;
      for (var j in i) i.hasOwnProperty(j) && (c = i[j], this[j] = c ? c(g) : g[j]);
      return this.isDefaultPrevented = (g.defaultPrevented != null ? g.defaultPrevented : g.returnValue === !1) ? fs : Dg, this.isPropagationStopped = Dg, this;
    }
    return G(o.prototype, { preventDefault: function() {
      this.defaultPrevented = !0;
      var c = this.nativeEvent;
      c && (c.preventDefault ? c.preventDefault() : typeof c.returnValue != "unknown" && (c.returnValue = !1), this.isDefaultPrevented = fs);
    }, stopPropagation: function() {
      var c = this.nativeEvent;
      c && (c.stopPropagation ? c.stopPropagation() : typeof c.cancelBubble != "unknown" && (c.cancelBubble = !0), this.isPropagationStopped = fs);
    }, persist: function() {
    }, isPersistent: fs }), o;
  }
  var La = { eventPhase: 0, bubbles: 0, cancelable: 0, timeStamp: function(i) {
    return i.timeStamp || Date.now();
  }, defaultPrevented: 0, isTrusted: 0 }, nh = nr(La), gl = G({}, La, { view: 0, detail: 0 }), RI = nr(gl), ih, ah, xl, ds = G({}, gl, { screenX: 0, screenY: 0, clientX: 0, clientY: 0, pageX: 0, pageY: 0, ctrlKey: 0, shiftKey: 0, altKey: 0, metaKey: 0, getModifierState: lh, button: 0, buttons: 0, relatedTarget: function(i) {
    return i.relatedTarget === void 0 ? i.fromElement === i.srcElement ? i.toElement : i.fromElement : i.relatedTarget;
  }, movementX: function(i) {
    return "movementX" in i ? i.movementX : (i !== xl && (xl && i.type === "mousemove" ? (ih = i.screenX - xl.screenX, ah = i.screenY - xl.screenY) : ah = ih = 0, xl = i), ih);
  }, movementY: function(i) {
    return "movementY" in i ? i.movementY : ah;
  } }), Ng = nr(ds), LI = G({}, ds, { dataTransfer: 0 }), zI = nr(LI), FI = G({}, gl, { relatedTarget: 0 }), oh = nr(FI), BI = G({}, La, { animationName: 0, elapsedTime: 0, pseudoElement: 0 }), WI = nr(BI), UI = G({}, La, { clipboardData: function(i) {
    return "clipboardData" in i ? i.clipboardData : window.clipboardData;
  } }), KI = nr(UI), HI = G({}, La, { data: 0 }), $g = nr(HI), VI = {
    Esc: "Escape",
    Spacebar: " ",
    Left: "ArrowLeft",
    Up: "ArrowUp",
    Right: "ArrowRight",
    Down: "ArrowDown",
    Del: "Delete",
    Win: "OS",
    Menu: "ContextMenu",
    Apps: "ContextMenu",
    Scroll: "ScrollLock",
    MozPrintableKey: "Unidentified"
  }, YI = {
    8: "Backspace",
    9: "Tab",
    12: "Clear",
    13: "Enter",
    16: "Shift",
    17: "Control",
    18: "Alt",
    19: "Pause",
    20: "CapsLock",
    27: "Escape",
    32: " ",
    33: "PageUp",
    34: "PageDown",
    35: "End",
    36: "Home",
    37: "ArrowLeft",
    38: "ArrowUp",
    39: "ArrowRight",
    40: "ArrowDown",
    45: "Insert",
    46: "Delete",
    112: "F1",
    113: "F2",
    114: "F3",
    115: "F4",
    116: "F5",
    117: "F6",
    118: "F7",
    119: "F8",
    120: "F9",
    121: "F10",
    122: "F11",
    123: "F12",
    144: "NumLock",
    145: "ScrollLock",
    224: "Meta"
  }, GI = { Alt: "altKey", Control: "ctrlKey", Meta: "metaKey", Shift: "shiftKey" };
  function qI(i) {
    var o = this.nativeEvent;
    return o.getModifierState ? o.getModifierState(i) : (i = GI[i]) ? !!o[i] : !1;
  }
  function lh() {
    return qI;
  }
  var XI = G({}, gl, { key: function(i) {
    if (i.key) {
      var o = VI[i.key] || i.key;
      if (o !== "Unidentified") return o;
    }
    return i.type === "keypress" ? (i = cs(i), i === 13 ? "Enter" : String.fromCharCode(i)) : i.type === "keydown" || i.type === "keyup" ? YI[i.keyCode] || "Unidentified" : "";
  }, code: 0, location: 0, ctrlKey: 0, shiftKey: 0, altKey: 0, metaKey: 0, repeat: 0, locale: 0, getModifierState: lh, charCode: function(i) {
    return i.type === "keypress" ? cs(i) : 0;
  }, keyCode: function(i) {
    return i.type === "keydown" || i.type === "keyup" ? i.keyCode : 0;
  }, which: function(i) {
    return i.type === "keypress" ? cs(i) : i.type === "keydown" || i.type === "keyup" ? i.keyCode : 0;
  } }), ZI = nr(XI), QI = G({}, ds, { pointerId: 0, width: 0, height: 0, pressure: 0, tangentialPressure: 0, tiltX: 0, tiltY: 0, twist: 0, pointerType: 0, isPrimary: 0 }), Rg = nr(QI), JI = G({}, gl, { touches: 0, targetTouches: 0, changedTouches: 0, altKey: 0, metaKey: 0, ctrlKey: 0, shiftKey: 0, getModifierState: lh }), e2 = nr(JI), t2 = G({}, La, { propertyName: 0, elapsedTime: 0, pseudoElement: 0 }), r2 = nr(t2), n2 = G({}, ds, {
    deltaX: function(i) {
      return "deltaX" in i ? i.deltaX : "wheelDeltaX" in i ? -i.wheelDeltaX : 0;
    },
    deltaY: function(i) {
      return "deltaY" in i ? i.deltaY : "wheelDeltaY" in i ? -i.wheelDeltaY : "wheelDelta" in i ? -i.wheelDelta : 0;
    },
    deltaZ: 0,
    deltaMode: 0
  }), i2 = nr(n2), a2 = [9, 13, 27, 32], uh = s && "CompositionEvent" in window, bl = null;
  s && "documentMode" in document && (bl = document.documentMode);
  var o2 = s && "TextEvent" in window && !bl, Lg = s && (!uh || bl && 8 < bl && 11 >= bl), zg = " ", Fg = !1;
  function Bg(i, o) {
    switch (i) {
      case "keyup":
        return a2.indexOf(o.keyCode) !== -1;
      case "keydown":
        return o.keyCode !== 229;
      case "keypress":
      case "mousedown":
      case "focusout":
        return !0;
      default:
        return !1;
    }
  }
  function Wg(i) {
    return i = i.detail, typeof i == "object" && "data" in i ? i.data : null;
  }
  var za = !1;
  function l2(i, o) {
    switch (i) {
      case "compositionend":
        return Wg(o);
      case "keypress":
        return o.which !== 32 ? null : (Fg = !0, zg);
      case "textInput":
        return i = o.data, i === zg && Fg ? null : i;
      default:
        return null;
    }
  }
  function u2(i, o) {
    if (za) return i === "compositionend" || !uh && Bg(i, o) ? (i = Mg(), ss = rh = ii = null, za = !1, i) : null;
    switch (i) {
      case "paste":
        return null;
      case "keypress":
        if (!(o.ctrlKey || o.altKey || o.metaKey) || o.ctrlKey && o.altKey) {
          if (o.char && 1 < o.char.length) return o.char;
          if (o.which) return String.fromCharCode(o.which);
        }
        return null;
      case "compositionend":
        return Lg && o.locale !== "ko" ? null : o.data;
      default:
        return null;
    }
  }
  var s2 = { color: !0, date: !0, datetime: !0, "datetime-local": !0, email: !0, month: !0, number: !0, password: !0, range: !0, search: !0, tel: !0, text: !0, time: !0, url: !0, week: !0 };
  function Ug(i) {
    var o = i && i.nodeName && i.nodeName.toLowerCase();
    return o === "input" ? !!s2[i.type] : o === "textarea";
  }
  function Kg(i, o, c, h) {
    hr(h), o = ys(o, "onChange"), 0 < o.length && (c = new nh("onChange", "change", null, c, h), i.push({ event: c, listeners: o }));
  }
  var wl = null, Sl = null;
  function c2(i) {
    u0(i, 0);
  }
  function hs(i) {
    var o = Ka(i);
    if (J(o)) return i;
  }
  function f2(i, o) {
    if (i === "change") return o;
  }
  var Hg = !1;
  if (s) {
    var sh;
    if (s) {
      var ch = "oninput" in document;
      if (!ch) {
        var Vg = document.createElement("div");
        Vg.setAttribute("oninput", "return;"), ch = typeof Vg.oninput == "function";
      }
      sh = ch;
    } else sh = !1;
    Hg = sh && (!document.documentMode || 9 < document.documentMode);
  }
  function Yg() {
    wl && (wl.detachEvent("onpropertychange", Gg), Sl = wl = null);
  }
  function Gg(i) {
    if (i.propertyName === "value" && hs(Sl)) {
      var o = [];
      Kg(o, Sl, i, al(i)), Zu(c2, o);
    }
  }
  function d2(i, o, c) {
    i === "focusin" ? (Yg(), wl = o, Sl = c, wl.attachEvent("onpropertychange", Gg)) : i === "focusout" && Yg();
  }
  function h2(i) {
    if (i === "selectionchange" || i === "keyup" || i === "keydown") return hs(Sl);
  }
  function v2(i, o) {
    if (i === "click") return hs(o);
  }
  function p2(i, o) {
    if (i === "input" || i === "change") return hs(o);
  }
  function m2(i, o) {
    return i === o && (i !== 0 || 1 / i === 1 / o) || i !== i && o !== o;
  }
  var Mr = typeof Object.is == "function" ? Object.is : m2;
  function kl(i, o) {
    if (Mr(i, o)) return !0;
    if (typeof i != "object" || i === null || typeof o != "object" || o === null) return !1;
    var c = Object.keys(i), h = Object.keys(o);
    if (c.length !== h.length) return !1;
    for (h = 0; h < c.length; h++) {
      var m = c[h];
      if (!f.call(o, m) || !Mr(i[m], o[m])) return !1;
    }
    return !0;
  }
  function qg(i) {
    for (; i && i.firstChild; ) i = i.firstChild;
    return i;
  }
  function Xg(i, o) {
    var c = qg(i);
    i = 0;
    for (var h; c; ) {
      if (c.nodeType === 3) {
        if (h = i + c.textContent.length, i <= o && h >= o) return { node: c, offset: o - i };
        i = h;
      }
      e: {
        for (; c; ) {
          if (c.nextSibling) {
            c = c.nextSibling;
            break e;
          }
          c = c.parentNode;
        }
        c = void 0;
      }
      c = qg(c);
    }
  }
  function Zg(i, o) {
    return i && o ? i === o ? !0 : i && i.nodeType === 3 ? !1 : o && o.nodeType === 3 ? Zg(i, o.parentNode) : "contains" in i ? i.contains(o) : i.compareDocumentPosition ? !!(i.compareDocumentPosition(o) & 16) : !1 : !1;
  }
  function Qg() {
    for (var i = window, o = Fe(); o instanceof i.HTMLIFrameElement; ) {
      try {
        var c = typeof o.contentWindow.location.href == "string";
      } catch {
        c = !1;
      }
      if (c) i = o.contentWindow;
      else break;
      o = Fe(i.document);
    }
    return o;
  }
  function fh(i) {
    var o = i && i.nodeName && i.nodeName.toLowerCase();
    return o && (o === "input" && (i.type === "text" || i.type === "search" || i.type === "tel" || i.type === "url" || i.type === "password") || o === "textarea" || i.contentEditable === "true");
  }
  function y2(i) {
    var o = Qg(), c = i.focusedElem, h = i.selectionRange;
    if (o !== c && c && c.ownerDocument && Zg(c.ownerDocument.documentElement, c)) {
      if (h !== null && fh(c)) {
        if (o = h.start, i = h.end, i === void 0 && (i = o), "selectionStart" in c) c.selectionStart = o, c.selectionEnd = Math.min(i, c.value.length);
        else if (i = (o = c.ownerDocument || document) && o.defaultView || window, i.getSelection) {
          i = i.getSelection();
          var m = c.textContent.length, g = Math.min(h.start, m);
          h = h.end === void 0 ? g : Math.min(h.end, m), !i.extend && g > h && (m = h, h = g, g = m), m = Xg(c, g);
          var A = Xg(
            c,
            h
          );
          m && A && (i.rangeCount !== 1 || i.anchorNode !== m.node || i.anchorOffset !== m.offset || i.focusNode !== A.node || i.focusOffset !== A.offset) && (o = o.createRange(), o.setStart(m.node, m.offset), i.removeAllRanges(), g > h ? (i.addRange(o), i.extend(A.node, A.offset)) : (o.setEnd(A.node, A.offset), i.addRange(o)));
        }
      }
      for (o = [], i = c; i = i.parentNode; ) i.nodeType === 1 && o.push({ element: i, left: i.scrollLeft, top: i.scrollTop });
      for (typeof c.focus == "function" && c.focus(), c = 0; c < o.length; c++) i = o[c], i.element.scrollLeft = i.left, i.element.scrollTop = i.top;
    }
  }
  var g2 = s && "documentMode" in document && 11 >= document.documentMode, Fa = null, dh = null, Al = null, hh = !1;
  function Jg(i, o, c) {
    var h = c.window === c ? c.document : c.nodeType === 9 ? c : c.ownerDocument;
    hh || Fa == null || Fa !== Fe(h) || (h = Fa, "selectionStart" in h && fh(h) ? h = { start: h.selectionStart, end: h.selectionEnd } : (h = (h.ownerDocument && h.ownerDocument.defaultView || window).getSelection(), h = { anchorNode: h.anchorNode, anchorOffset: h.anchorOffset, focusNode: h.focusNode, focusOffset: h.focusOffset }), Al && kl(Al, h) || (Al = h, h = ys(dh, "onSelect"), 0 < h.length && (o = new nh("onSelect", "select", null, o, c), i.push({ event: o, listeners: h }), o.target = Fa)));
  }
  function vs(i, o) {
    var c = {};
    return c[i.toLowerCase()] = o.toLowerCase(), c["Webkit" + i] = "webkit" + o, c["Moz" + i] = "moz" + o, c;
  }
  var Ba = { animationend: vs("Animation", "AnimationEnd"), animationiteration: vs("Animation", "AnimationIteration"), animationstart: vs("Animation", "AnimationStart"), transitionend: vs("Transition", "TransitionEnd") }, vh = {}, e0 = {};
  s && (e0 = document.createElement("div").style, "AnimationEvent" in window || (delete Ba.animationend.animation, delete Ba.animationiteration.animation, delete Ba.animationstart.animation), "TransitionEvent" in window || delete Ba.transitionend.transition);
  function ps(i) {
    if (vh[i]) return vh[i];
    if (!Ba[i]) return i;
    var o = Ba[i], c;
    for (c in o) if (o.hasOwnProperty(c) && c in e0) return vh[i] = o[c];
    return i;
  }
  var t0 = ps("animationend"), r0 = ps("animationiteration"), n0 = ps("animationstart"), i0 = ps("transitionend"), a0 = /* @__PURE__ */ new Map(), o0 = "abort auxClick cancel canPlay canPlayThrough click close contextMenu copy cut drag dragEnd dragEnter dragExit dragLeave dragOver dragStart drop durationChange emptied encrypted ended error gotPointerCapture input invalid keyDown keyPress keyUp load loadedData loadedMetadata loadStart lostPointerCapture mouseDown mouseMove mouseOut mouseOver mouseUp paste pause play playing pointerCancel pointerDown pointerMove pointerOut pointerOver pointerUp progress rateChange reset resize seeked seeking stalled submit suspend timeUpdate touchCancel touchEnd touchStart volumeChange scroll toggle touchMove waiting wheel".split(" ");
  function ai(i, o) {
    a0.set(i, o), l(o, [i]);
  }
  for (var ph = 0; ph < o0.length; ph++) {
    var mh = o0[ph], x2 = mh.toLowerCase(), b2 = mh[0].toUpperCase() + mh.slice(1);
    ai(x2, "on" + b2);
  }
  ai(t0, "onAnimationEnd"), ai(r0, "onAnimationIteration"), ai(n0, "onAnimationStart"), ai("dblclick", "onDoubleClick"), ai("focusin", "onFocus"), ai("focusout", "onBlur"), ai(i0, "onTransitionEnd"), u("onMouseEnter", ["mouseout", "mouseover"]), u("onMouseLeave", ["mouseout", "mouseover"]), u("onPointerEnter", ["pointerout", "pointerover"]), u("onPointerLeave", ["pointerout", "pointerover"]), l("onChange", "change click focusin focusout input keydown keyup selectionchange".split(" ")), l("onSelect", "focusout contextmenu dragend focusin keydown keyup mousedown mouseup selectionchange".split(" ")), l("onBeforeInput", ["compositionend", "keypress", "textInput", "paste"]), l("onCompositionEnd", "compositionend focusout keydown keypress keyup mousedown".split(" ")), l("onCompositionStart", "compositionstart focusout keydown keypress keyup mousedown".split(" ")), l("onCompositionUpdate", "compositionupdate focusout keydown keypress keyup mousedown".split(" "));
  var _l = "abort canplay canplaythrough durationchange emptied encrypted ended error loadeddata loadedmetadata loadstart pause play playing progress ratechange resize seeked seeking stalled suspend timeupdate volumechange waiting".split(" "), w2 = new Set("cancel close invalid load scroll toggle".split(" ").concat(_l));
  function l0(i, o, c) {
    var h = i.type || "unknown-event";
    i.currentTarget = c, xI(h, o, void 0, i), i.currentTarget = null;
  }
  function u0(i, o) {
    o = (o & 4) !== 0;
    for (var c = 0; c < i.length; c++) {
      var h = i[c], m = h.event;
      h = h.listeners;
      e: {
        var g = void 0;
        if (o) for (var A = h.length - 1; 0 <= A; A--) {
          var j = h[A], D = j.instance, U = j.currentTarget;
          if (j = j.listener, D !== g && m.isPropagationStopped()) break e;
          l0(m, j, U), g = D;
        }
        else for (A = 0; A < h.length; A++) {
          if (j = h[A], D = j.instance, U = j.currentTarget, j = j.listener, D !== g && m.isPropagationStopped()) break e;
          l0(m, j, U), g = D;
        }
      }
    }
    if (Ju) throw i = Yd, Ju = !1, Yd = null, i;
  }
  function qe(i, o) {
    var c = o[Ah];
    c === void 0 && (c = o[Ah] = /* @__PURE__ */ new Set());
    var h = i + "__bubble";
    c.has(h) || (s0(o, i, 2, !1), c.add(h));
  }
  function yh(i, o, c) {
    var h = 0;
    o && (h |= 4), s0(c, i, h, o);
  }
  var ms = "_reactListening" + Math.random().toString(36).slice(2);
  function Pl(i) {
    if (!i[ms]) {
      i[ms] = !0, n.forEach(function(c) {
        c !== "selectionchange" && (w2.has(c) || yh(c, !1, i), yh(c, !0, i));
      });
      var o = i.nodeType === 9 ? i : i.ownerDocument;
      o === null || o[ms] || (o[ms] = !0, yh("selectionchange", !1, o));
    }
  }
  function s0(i, o, c, h) {
    switch (Tg(o)) {
      case 1:
        var m = NI;
        break;
      case 4:
        m = $I;
        break;
      default:
        m = eh;
    }
    c = m.bind(null, o, c, i), m = void 0, !sl || o !== "touchstart" && o !== "touchmove" && o !== "wheel" || (m = !0), h ? m !== void 0 ? i.addEventListener(o, c, { capture: !0, passive: m }) : i.addEventListener(o, c, !0) : m !== void 0 ? i.addEventListener(o, c, { passive: m }) : i.addEventListener(o, c, !1);
  }
  function gh(i, o, c, h, m) {
    var g = h;
    if ((o & 1) === 0 && (o & 2) === 0 && h !== null) e: for (; ; ) {
      if (h === null) return;
      var A = h.tag;
      if (A === 3 || A === 4) {
        var j = h.stateNode.containerInfo;
        if (j === m || j.nodeType === 8 && j.parentNode === m) break;
        if (A === 4) for (A = h.return; A !== null; ) {
          var D = A.tag;
          if ((D === 3 || D === 4) && (D = A.stateNode.containerInfo, D === m || D.nodeType === 8 && D.parentNode === m)) return;
          A = A.return;
        }
        for (; j !== null; ) {
          if (A = Hi(j), A === null) return;
          if (D = A.tag, D === 5 || D === 6) {
            h = g = A;
            continue e;
          }
          j = j.parentNode;
        }
      }
      h = h.return;
    }
    Zu(function() {
      var U = g, ee = al(c), te = [];
      e: {
        var X = a0.get(i);
        if (X !== void 0) {
          var ue = nh, he = i;
          switch (i) {
            case "keypress":
              if (cs(c) === 0) break e;
            case "keydown":
            case "keyup":
              ue = ZI;
              break;
            case "focusin":
              he = "focus", ue = oh;
              break;
            case "focusout":
              he = "blur", ue = oh;
              break;
            case "beforeblur":
            case "afterblur":
              ue = oh;
              break;
            case "click":
              if (c.button === 2) break e;
            case "auxclick":
            case "dblclick":
            case "mousedown":
            case "mousemove":
            case "mouseup":
            case "mouseout":
            case "mouseover":
            case "contextmenu":
              ue = Ng;
              break;
            case "drag":
            case "dragend":
            case "dragenter":
            case "dragexit":
            case "dragleave":
            case "dragover":
            case "dragstart":
            case "drop":
              ue = zI;
              break;
            case "touchcancel":
            case "touchend":
            case "touchmove":
            case "touchstart":
              ue = e2;
              break;
            case t0:
            case r0:
            case n0:
              ue = WI;
              break;
            case i0:
              ue = r2;
              break;
            case "scroll":
              ue = RI;
              break;
            case "wheel":
              ue = i2;
              break;
            case "copy":
            case "cut":
            case "paste":
              ue = KI;
              break;
            case "gotpointercapture":
            case "lostpointercapture":
            case "pointercancel":
            case "pointerdown":
            case "pointermove":
            case "pointerout":
            case "pointerover":
            case "pointerup":
              ue = Rg;
          }
          var me = (o & 4) !== 0, lt = !me && i === "scroll", L = me ? X !== null ? X + "Capture" : null : X;
          me = [];
          for (var N = U, z; N !== null; ) {
            z = N;
            var ne = z.stateNode;
            if (z.tag === 5 && ne !== null && (z = ne, L !== null && (ne = Ui(N, L), ne != null && me.push(Ol(N, ne, z)))), lt) break;
            N = N.return;
          }
          0 < me.length && (X = new ue(X, he, null, c, ee), te.push({ event: X, listeners: me }));
        }
      }
      if ((o & 7) === 0) {
        e: {
          if (X = i === "mouseover" || i === "pointerover", ue = i === "mouseout" || i === "pointerout", X && c !== il && (he = c.relatedTarget || c.fromElement) && (Hi(he) || he[En])) break e;
          if ((ue || X) && (X = ee.window === ee ? ee : (X = ee.ownerDocument) ? X.defaultView || X.parentWindow : window, ue ? (he = c.relatedTarget || c.toElement, ue = U, he = he ? Hi(he) : null, he !== null && (lt = Ki(he), he !== lt || he.tag !== 5 && he.tag !== 6) && (he = null)) : (ue = null, he = U), ue !== he)) {
            if (me = Ng, ne = "onMouseLeave", L = "onMouseEnter", N = "mouse", (i === "pointerout" || i === "pointerover") && (me = Rg, ne = "onPointerLeave", L = "onPointerEnter", N = "pointer"), lt = ue == null ? X : Ka(ue), z = he == null ? X : Ka(he), X = new me(ne, N + "leave", ue, c, ee), X.target = lt, X.relatedTarget = z, ne = null, Hi(ee) === U && (me = new me(L, N + "enter", he, c, ee), me.target = z, me.relatedTarget = lt, ne = me), lt = ne, ue && he) t: {
              for (me = ue, L = he, N = 0, z = me; z; z = Wa(z)) N++;
              for (z = 0, ne = L; ne; ne = Wa(ne)) z++;
              for (; 0 < N - z; ) me = Wa(me), N--;
              for (; 0 < z - N; ) L = Wa(L), z--;
              for (; N--; ) {
                if (me === L || L !== null && me === L.alternate) break t;
                me = Wa(me), L = Wa(L);
              }
              me = null;
            }
            else me = null;
            ue !== null && c0(te, X, ue, me, !1), he !== null && lt !== null && c0(te, lt, he, me, !0);
          }
        }
        e: {
          if (X = U ? Ka(U) : window, ue = X.nodeName && X.nodeName.toLowerCase(), ue === "select" || ue === "input" && X.type === "file") var ye = f2;
          else if (Ug(X)) if (Hg) ye = p2;
          else {
            ye = h2;
            var be = d2;
          }
          else (ue = X.nodeName) && ue.toLowerCase() === "input" && (X.type === "checkbox" || X.type === "radio") && (ye = v2);
          if (ye && (ye = ye(i, U))) {
            Kg(te, ye, c, ee);
            break e;
          }
          be && be(i, X, U), i === "focusout" && (be = X._wrapperState) && be.controlled && X.type === "number" && Li(X, "number", X.value);
        }
        switch (be = U ? Ka(U) : window, i) {
          case "focusin":
            (Ug(be) || be.contentEditable === "true") && (Fa = be, dh = U, Al = null);
            break;
          case "focusout":
            Al = dh = Fa = null;
            break;
          case "mousedown":
            hh = !0;
            break;
          case "contextmenu":
          case "mouseup":
          case "dragend":
            hh = !1, Jg(te, c, ee);
            break;
          case "selectionchange":
            if (g2) break;
          case "keydown":
          case "keyup":
            Jg(te, c, ee);
        }
        var we;
        if (uh) e: {
          switch (i) {
            case "compositionstart":
              var _e = "onCompositionStart";
              break e;
            case "compositionend":
              _e = "onCompositionEnd";
              break e;
            case "compositionupdate":
              _e = "onCompositionUpdate";
              break e;
          }
          _e = void 0;
        }
        else za ? Bg(i, c) && (_e = "onCompositionEnd") : i === "keydown" && c.keyCode === 229 && (_e = "onCompositionStart");
        _e && (Lg && c.locale !== "ko" && (za || _e !== "onCompositionStart" ? _e === "onCompositionEnd" && za && (we = Mg()) : (ii = ee, rh = "value" in ii ? ii.value : ii.textContent, za = !0)), be = ys(U, _e), 0 < be.length && (_e = new $g(_e, i, null, c, ee), te.push({ event: _e, listeners: be }), we ? _e.data = we : (we = Wg(c), we !== null && (_e.data = we)))), (we = o2 ? l2(i, c) : u2(i, c)) && (U = ys(U, "onBeforeInput"), 0 < U.length && (ee = new $g("onBeforeInput", "beforeinput", null, c, ee), te.push({ event: ee, listeners: U }), ee.data = we));
      }
      u0(te, o);
    });
  }
  function Ol(i, o, c) {
    return { instance: i, listener: o, currentTarget: c };
  }
  function ys(i, o) {
    for (var c = o + "Capture", h = []; i !== null; ) {
      var m = i, g = m.stateNode;
      m.tag === 5 && g !== null && (m = g, g = Ui(i, c), g != null && h.unshift(Ol(i, g, m)), g = Ui(i, o), g != null && h.push(Ol(i, g, m))), i = i.return;
    }
    return h;
  }
  function Wa(i) {
    if (i === null) return null;
    do
      i = i.return;
    while (i && i.tag !== 5);
    return i || null;
  }
  function c0(i, o, c, h, m) {
    for (var g = o._reactName, A = []; c !== null && c !== h; ) {
      var j = c, D = j.alternate, U = j.stateNode;
      if (D !== null && D === h) break;
      j.tag === 5 && U !== null && (j = U, m ? (D = Ui(c, g), D != null && A.unshift(Ol(c, D, j))) : m || (D = Ui(c, g), D != null && A.push(Ol(c, D, j)))), c = c.return;
    }
    A.length !== 0 && i.push({ event: o, listeners: A });
  }
  var S2 = /\r\n?/g, k2 = /\u0000|\uFFFD/g;
  function f0(i) {
    return (typeof i == "string" ? i : "" + i).replace(S2, `
`).replace(k2, "");
  }
  function gs(i, o, c) {
    if (o = f0(o), f0(i) !== o && c) throw Error(r(425));
  }
  function xs() {
  }
  var xh = null, bh = null;
  function wh(i, o) {
    return i === "textarea" || i === "noscript" || typeof o.children == "string" || typeof o.children == "number" || typeof o.dangerouslySetInnerHTML == "object" && o.dangerouslySetInnerHTML !== null && o.dangerouslySetInnerHTML.__html != null;
  }
  var Sh = typeof setTimeout == "function" ? setTimeout : void 0, A2 = typeof clearTimeout == "function" ? clearTimeout : void 0, d0 = typeof Promise == "function" ? Promise : void 0, _2 = typeof queueMicrotask == "function" ? queueMicrotask : typeof d0 < "u" ? function(i) {
    return d0.resolve(null).then(i).catch(P2);
  } : Sh;
  function P2(i) {
    setTimeout(function() {
      throw i;
    });
  }
  function kh(i, o) {
    var c = o, h = 0;
    do {
      var m = c.nextSibling;
      if (i.removeChild(c), m && m.nodeType === 8) if (c = m.data, c === "/$") {
        if (h === 0) {
          i.removeChild(m), yl(o);
          return;
        }
        h--;
      } else c !== "$" && c !== "$?" && c !== "$!" || h++;
      c = m;
    } while (c);
    yl(o);
  }
  function oi(i) {
    for (; i != null; i = i.nextSibling) {
      var o = i.nodeType;
      if (o === 1 || o === 3) break;
      if (o === 8) {
        if (o = i.data, o === "$" || o === "$!" || o === "$?") break;
        if (o === "/$") return null;
      }
    }
    return i;
  }
  function h0(i) {
    i = i.previousSibling;
    for (var o = 0; i; ) {
      if (i.nodeType === 8) {
        var c = i.data;
        if (c === "$" || c === "$!" || c === "$?") {
          if (o === 0) return i;
          o--;
        } else c === "/$" && o++;
      }
      i = i.previousSibling;
    }
    return null;
  }
  var Ua = Math.random().toString(36).slice(2), Gr = "__reactFiber$" + Ua, El = "__reactProps$" + Ua, En = "__reactContainer$" + Ua, Ah = "__reactEvents$" + Ua, O2 = "__reactListeners$" + Ua, E2 = "__reactHandles$" + Ua;
  function Hi(i) {
    var o = i[Gr];
    if (o) return o;
    for (var c = i.parentNode; c; ) {
      if (o = c[En] || c[Gr]) {
        if (c = o.alternate, o.child !== null || c !== null && c.child !== null) for (i = h0(i); i !== null; ) {
          if (c = i[Gr]) return c;
          i = h0(i);
        }
        return o;
      }
      i = c, c = i.parentNode;
    }
    return null;
  }
  function Cl(i) {
    return i = i[Gr] || i[En], !i || i.tag !== 5 && i.tag !== 6 && i.tag !== 13 && i.tag !== 3 ? null : i;
  }
  function Ka(i) {
    if (i.tag === 5 || i.tag === 6) return i.stateNode;
    throw Error(r(33));
  }
  function bs(i) {
    return i[El] || null;
  }
  var _h = [], Ha = -1;
  function li(i) {
    return { current: i };
  }
  function Xe(i) {
    0 > Ha || (i.current = _h[Ha], _h[Ha] = null, Ha--);
  }
  function He(i, o) {
    Ha++, _h[Ha] = i.current, i.current = o;
  }
  var ui = {}, $t = li(ui), qt = li(!1), Vi = ui;
  function Va(i, o) {
    var c = i.type.contextTypes;
    if (!c) return ui;
    var h = i.stateNode;
    if (h && h.__reactInternalMemoizedUnmaskedChildContext === o) return h.__reactInternalMemoizedMaskedChildContext;
    var m = {}, g;
    for (g in c) m[g] = o[g];
    return h && (i = i.stateNode, i.__reactInternalMemoizedUnmaskedChildContext = o, i.__reactInternalMemoizedMaskedChildContext = m), m;
  }
  function Xt(i) {
    return i = i.childContextTypes, i != null;
  }
  function ws() {
    Xe(qt), Xe($t);
  }
  function v0(i, o, c) {
    if ($t.current !== ui) throw Error(r(168));
    He($t, o), He(qt, c);
  }
  function p0(i, o, c) {
    var h = i.stateNode;
    if (o = o.childContextTypes, typeof h.getChildContext != "function") return c;
    h = h.getChildContext();
    for (var m in h) if (!(m in o)) throw Error(r(108, ke(i) || "Unknown", m));
    return G({}, c, h);
  }
  function Ss(i) {
    return i = (i = i.stateNode) && i.__reactInternalMemoizedMergedChildContext || ui, Vi = $t.current, He($t, i), He(qt, qt.current), !0;
  }
  function m0(i, o, c) {
    var h = i.stateNode;
    if (!h) throw Error(r(169));
    c ? (i = p0(i, o, Vi), h.__reactInternalMemoizedMergedChildContext = i, Xe(qt), Xe($t), He($t, i)) : Xe(qt), He(qt, c);
  }
  var Cn = null, ks = !1, Ph = !1;
  function y0(i) {
    Cn === null ? Cn = [i] : Cn.push(i);
  }
  function C2(i) {
    ks = !0, y0(i);
  }
  function si() {
    if (!Ph && Cn !== null) {
      Ph = !0;
      var i = 0, o = ze;
      try {
        var c = Cn;
        for (ze = 1; i < c.length; i++) {
          var h = c[i];
          do
            h = h(!0);
          while (h !== null);
        }
        Cn = null, ks = !1;
      } catch (m) {
        throw Cn !== null && (Cn = Cn.slice(i + 1)), xg(Gd, si), m;
      } finally {
        ze = o, Ph = !1;
      }
    }
    return null;
  }
  var Ya = [], Ga = 0, As = null, _s = 0, vr = [], pr = 0, Yi = null, In = 1, jn = "";
  function Gi(i, o) {
    Ya[Ga++] = _s, Ya[Ga++] = As, As = i, _s = o;
  }
  function g0(i, o, c) {
    vr[pr++] = In, vr[pr++] = jn, vr[pr++] = Yi, Yi = i;
    var h = In;
    i = jn;
    var m = 32 - Tr(h) - 1;
    h &= ~(1 << m), c += 1;
    var g = 32 - Tr(o) + m;
    if (30 < g) {
      var A = m - m % 5;
      g = (h & (1 << A) - 1).toString(32), h >>= A, m -= A, In = 1 << 32 - Tr(o) + m | c << m | h, jn = g + i;
    } else In = 1 << g | c << m | h, jn = i;
  }
  function Oh(i) {
    i.return !== null && (Gi(i, 1), g0(i, 1, 0));
  }
  function Eh(i) {
    for (; i === As; ) As = Ya[--Ga], Ya[Ga] = null, _s = Ya[--Ga], Ya[Ga] = null;
    for (; i === Yi; ) Yi = vr[--pr], vr[pr] = null, jn = vr[--pr], vr[pr] = null, In = vr[--pr], vr[pr] = null;
  }
  var ir = null, ar = null, et = !1, Dr = null;
  function x0(i, o) {
    var c = xr(5, null, null, 0);
    c.elementType = "DELETED", c.stateNode = o, c.return = i, o = i.deletions, o === null ? (i.deletions = [c], i.flags |= 16) : o.push(c);
  }
  function b0(i, o) {
    switch (i.tag) {
      case 5:
        var c = i.type;
        return o = o.nodeType !== 1 || c.toLowerCase() !== o.nodeName.toLowerCase() ? null : o, o !== null ? (i.stateNode = o, ir = i, ar = oi(o.firstChild), !0) : !1;
      case 6:
        return o = i.pendingProps === "" || o.nodeType !== 3 ? null : o, o !== null ? (i.stateNode = o, ir = i, ar = null, !0) : !1;
      case 13:
        return o = o.nodeType !== 8 ? null : o, o !== null ? (c = Yi !== null ? { id: In, overflow: jn } : null, i.memoizedState = { dehydrated: o, treeContext: c, retryLane: 1073741824 }, c = xr(18, null, null, 0), c.stateNode = o, c.return = i, i.child = c, ir = i, ar = null, !0) : !1;
      default:
        return !1;
    }
  }
  function Ch(i) {
    return (i.mode & 1) !== 0 && (i.flags & 128) === 0;
  }
  function Ih(i) {
    if (et) {
      var o = ar;
      if (o) {
        var c = o;
        if (!b0(i, o)) {
          if (Ch(i)) throw Error(r(418));
          o = oi(c.nextSibling);
          var h = ir;
          o && b0(i, o) ? x0(h, c) : (i.flags = i.flags & -4097 | 2, et = !1, ir = i);
        }
      } else {
        if (Ch(i)) throw Error(r(418));
        i.flags = i.flags & -4097 | 2, et = !1, ir = i;
      }
    }
  }
  function w0(i) {
    for (i = i.return; i !== null && i.tag !== 5 && i.tag !== 3 && i.tag !== 13; ) i = i.return;
    ir = i;
  }
  function Ps(i) {
    if (i !== ir) return !1;
    if (!et) return w0(i), et = !0, !1;
    var o;
    if ((o = i.tag !== 3) && !(o = i.tag !== 5) && (o = i.type, o = o !== "head" && o !== "body" && !wh(i.type, i.memoizedProps)), o && (o = ar)) {
      if (Ch(i)) throw S0(), Error(r(418));
      for (; o; ) x0(i, o), o = oi(o.nextSibling);
    }
    if (w0(i), i.tag === 13) {
      if (i = i.memoizedState, i = i !== null ? i.dehydrated : null, !i) throw Error(r(317));
      e: {
        for (i = i.nextSibling, o = 0; i; ) {
          if (i.nodeType === 8) {
            var c = i.data;
            if (c === "/$") {
              if (o === 0) {
                ar = oi(i.nextSibling);
                break e;
              }
              o--;
            } else c !== "$" && c !== "$!" && c !== "$?" || o++;
          }
          i = i.nextSibling;
        }
        ar = null;
      }
    } else ar = ir ? oi(i.stateNode.nextSibling) : null;
    return !0;
  }
  function S0() {
    for (var i = ar; i; ) i = oi(i.nextSibling);
  }
  function qa() {
    ar = ir = null, et = !1;
  }
  function jh(i) {
    Dr === null ? Dr = [i] : Dr.push(i);
  }
  var I2 = P.ReactCurrentBatchConfig;
  function Il(i, o, c) {
    if (i = c.ref, i !== null && typeof i != "function" && typeof i != "object") {
      if (c._owner) {
        if (c = c._owner, c) {
          if (c.tag !== 1) throw Error(r(309));
          var h = c.stateNode;
        }
        if (!h) throw Error(r(147, i));
        var m = h, g = "" + i;
        return o !== null && o.ref !== null && typeof o.ref == "function" && o.ref._stringRef === g ? o.ref : (o = function(A) {
          var j = m.refs;
          A === null ? delete j[g] : j[g] = A;
        }, o._stringRef = g, o);
      }
      if (typeof i != "string") throw Error(r(284));
      if (!c._owner) throw Error(r(290, i));
    }
    return i;
  }
  function Os(i, o) {
    throw i = Object.prototype.toString.call(o), Error(r(31, i === "[object Object]" ? "object with keys {" + Object.keys(o).join(", ") + "}" : i));
  }
  function k0(i) {
    var o = i._init;
    return o(i._payload);
  }
  function A0(i) {
    function o(L, N) {
      if (i) {
        var z = L.deletions;
        z === null ? (L.deletions = [N], L.flags |= 16) : z.push(N);
      }
    }
    function c(L, N) {
      if (!i) return null;
      for (; N !== null; ) o(L, N), N = N.sibling;
      return null;
    }
    function h(L, N) {
      for (L = /* @__PURE__ */ new Map(); N !== null; ) N.key !== null ? L.set(N.key, N) : L.set(N.index, N), N = N.sibling;
      return L;
    }
    function m(L, N) {
      return L = yi(L, N), L.index = 0, L.sibling = null, L;
    }
    function g(L, N, z) {
      return L.index = z, i ? (z = L.alternate, z !== null ? (z = z.index, z < N ? (L.flags |= 2, N) : z) : (L.flags |= 2, N)) : (L.flags |= 1048576, N);
    }
    function A(L) {
      return i && L.alternate === null && (L.flags |= 2), L;
    }
    function j(L, N, z, ne) {
      return N === null || N.tag !== 6 ? (N = Sv(z, L.mode, ne), N.return = L, N) : (N = m(N, z), N.return = L, N);
    }
    function D(L, N, z, ne) {
      var ye = z.type;
      return ye === T ? ee(L, N, z.props.children, ne, z.key) : N !== null && (N.elementType === ye || typeof ye == "object" && ye !== null && ye.$$typeof === se && k0(ye) === N.type) ? (ne = m(N, z.props), ne.ref = Il(L, N, z), ne.return = L, ne) : (ne = Zs(z.type, z.key, z.props, null, L.mode, ne), ne.ref = Il(L, N, z), ne.return = L, ne);
    }
    function U(L, N, z, ne) {
      return N === null || N.tag !== 4 || N.stateNode.containerInfo !== z.containerInfo || N.stateNode.implementation !== z.implementation ? (N = kv(z, L.mode, ne), N.return = L, N) : (N = m(N, z.children || []), N.return = L, N);
    }
    function ee(L, N, z, ne, ye) {
      return N === null || N.tag !== 7 ? (N = ra(z, L.mode, ne, ye), N.return = L, N) : (N = m(N, z), N.return = L, N);
    }
    function te(L, N, z) {
      if (typeof N == "string" && N !== "" || typeof N == "number") return N = Sv("" + N, L.mode, z), N.return = L, N;
      if (typeof N == "object" && N !== null) {
        switch (N.$$typeof) {
          case I:
            return z = Zs(N.type, N.key, N.props, null, L.mode, z), z.ref = Il(L, null, N), z.return = L, z;
          case C:
            return N = kv(N, L.mode, z), N.return = L, N;
          case se:
            var ne = N._init;
            return te(L, ne(N._payload), z);
        }
        if (dr(N) || re(N)) return N = ra(N, L.mode, z, null), N.return = L, N;
        Os(L, N);
      }
      return null;
    }
    function X(L, N, z, ne) {
      var ye = N !== null ? N.key : null;
      if (typeof z == "string" && z !== "" || typeof z == "number") return ye !== null ? null : j(L, N, "" + z, ne);
      if (typeof z == "object" && z !== null) {
        switch (z.$$typeof) {
          case I:
            return z.key === ye ? D(L, N, z, ne) : null;
          case C:
            return z.key === ye ? U(L, N, z, ne) : null;
          case se:
            return ye = z._init, X(
              L,
              N,
              ye(z._payload),
              ne
            );
        }
        if (dr(z) || re(z)) return ye !== null ? null : ee(L, N, z, ne, null);
        Os(L, z);
      }
      return null;
    }
    function ue(L, N, z, ne, ye) {
      if (typeof ne == "string" && ne !== "" || typeof ne == "number") return L = L.get(z) || null, j(N, L, "" + ne, ye);
      if (typeof ne == "object" && ne !== null) {
        switch (ne.$$typeof) {
          case I:
            return L = L.get(ne.key === null ? z : ne.key) || null, D(N, L, ne, ye);
          case C:
            return L = L.get(ne.key === null ? z : ne.key) || null, U(N, L, ne, ye);
          case se:
            var be = ne._init;
            return ue(L, N, z, be(ne._payload), ye);
        }
        if (dr(ne) || re(ne)) return L = L.get(z) || null, ee(N, L, ne, ye, null);
        Os(N, ne);
      }
      return null;
    }
    function he(L, N, z, ne) {
      for (var ye = null, be = null, we = N, _e = N = 0, kt = null; we !== null && _e < z.length; _e++) {
        we.index > _e ? (kt = we, we = null) : kt = we.sibling;
        var Me = X(L, we, z[_e], ne);
        if (Me === null) {
          we === null && (we = kt);
          break;
        }
        i && we && Me.alternate === null && o(L, we), N = g(Me, N, _e), be === null ? ye = Me : be.sibling = Me, be = Me, we = kt;
      }
      if (_e === z.length) return c(L, we), et && Gi(L, _e), ye;
      if (we === null) {
        for (; _e < z.length; _e++) we = te(L, z[_e], ne), we !== null && (N = g(we, N, _e), be === null ? ye = we : be.sibling = we, be = we);
        return et && Gi(L, _e), ye;
      }
      for (we = h(L, we); _e < z.length; _e++) kt = ue(we, L, _e, z[_e], ne), kt !== null && (i && kt.alternate !== null && we.delete(kt.key === null ? _e : kt.key), N = g(kt, N, _e), be === null ? ye = kt : be.sibling = kt, be = kt);
      return i && we.forEach(function(gi) {
        return o(L, gi);
      }), et && Gi(L, _e), ye;
    }
    function me(L, N, z, ne) {
      var ye = re(z);
      if (typeof ye != "function") throw Error(r(150));
      if (z = ye.call(z), z == null) throw Error(r(151));
      for (var be = ye = null, we = N, _e = N = 0, kt = null, Me = z.next(); we !== null && !Me.done; _e++, Me = z.next()) {
        we.index > _e ? (kt = we, we = null) : kt = we.sibling;
        var gi = X(L, we, Me.value, ne);
        if (gi === null) {
          we === null && (we = kt);
          break;
        }
        i && we && gi.alternate === null && o(L, we), N = g(gi, N, _e), be === null ? ye = gi : be.sibling = gi, be = gi, we = kt;
      }
      if (Me.done) return c(
        L,
        we
      ), et && Gi(L, _e), ye;
      if (we === null) {
        for (; !Me.done; _e++, Me = z.next()) Me = te(L, Me.value, ne), Me !== null && (N = g(Me, N, _e), be === null ? ye = Me : be.sibling = Me, be = Me);
        return et && Gi(L, _e), ye;
      }
      for (we = h(L, we); !Me.done; _e++, Me = z.next()) Me = ue(we, L, _e, Me.value, ne), Me !== null && (i && Me.alternate !== null && we.delete(Me.key === null ? _e : Me.key), N = g(Me, N, _e), be === null ? ye = Me : be.sibling = Me, be = Me);
      return i && we.forEach(function(sj) {
        return o(L, sj);
      }), et && Gi(L, _e), ye;
    }
    function lt(L, N, z, ne) {
      if (typeof z == "object" && z !== null && z.type === T && z.key === null && (z = z.props.children), typeof z == "object" && z !== null) {
        switch (z.$$typeof) {
          case I:
            e: {
              for (var ye = z.key, be = N; be !== null; ) {
                if (be.key === ye) {
                  if (ye = z.type, ye === T) {
                    if (be.tag === 7) {
                      c(L, be.sibling), N = m(be, z.props.children), N.return = L, L = N;
                      break e;
                    }
                  } else if (be.elementType === ye || typeof ye == "object" && ye !== null && ye.$$typeof === se && k0(ye) === be.type) {
                    c(L, be.sibling), N = m(be, z.props), N.ref = Il(L, be, z), N.return = L, L = N;
                    break e;
                  }
                  c(L, be);
                  break;
                } else o(L, be);
                be = be.sibling;
              }
              z.type === T ? (N = ra(z.props.children, L.mode, ne, z.key), N.return = L, L = N) : (ne = Zs(z.type, z.key, z.props, null, L.mode, ne), ne.ref = Il(L, N, z), ne.return = L, L = ne);
            }
            return A(L);
          case C:
            e: {
              for (be = z.key; N !== null; ) {
                if (N.key === be) if (N.tag === 4 && N.stateNode.containerInfo === z.containerInfo && N.stateNode.implementation === z.implementation) {
                  c(L, N.sibling), N = m(N, z.children || []), N.return = L, L = N;
                  break e;
                } else {
                  c(L, N);
                  break;
                }
                else o(L, N);
                N = N.sibling;
              }
              N = kv(z, L.mode, ne), N.return = L, L = N;
            }
            return A(L);
          case se:
            return be = z._init, lt(L, N, be(z._payload), ne);
        }
        if (dr(z)) return he(L, N, z, ne);
        if (re(z)) return me(L, N, z, ne);
        Os(L, z);
      }
      return typeof z == "string" && z !== "" || typeof z == "number" ? (z = "" + z, N !== null && N.tag === 6 ? (c(L, N.sibling), N = m(N, z), N.return = L, L = N) : (c(L, N), N = Sv(z, L.mode, ne), N.return = L, L = N), A(L)) : c(L, N);
    }
    return lt;
  }
  var Xa = A0(!0), _0 = A0(!1), Es = li(null), Cs = null, Za = null, Th = null;
  function Mh() {
    Th = Za = Cs = null;
  }
  function Dh(i) {
    var o = Es.current;
    Xe(Es), i._currentValue = o;
  }
  function Nh(i, o, c) {
    for (; i !== null; ) {
      var h = i.alternate;
      if ((i.childLanes & o) !== o ? (i.childLanes |= o, h !== null && (h.childLanes |= o)) : h !== null && (h.childLanes & o) !== o && (h.childLanes |= o), i === c) break;
      i = i.return;
    }
  }
  function Qa(i, o) {
    Cs = i, Th = Za = null, i = i.dependencies, i !== null && i.firstContext !== null && ((i.lanes & o) !== 0 && (Zt = !0), i.firstContext = null);
  }
  function mr(i) {
    var o = i._currentValue;
    if (Th !== i) if (i = { context: i, memoizedValue: o, next: null }, Za === null) {
      if (Cs === null) throw Error(r(308));
      Za = i, Cs.dependencies = { lanes: 0, firstContext: i };
    } else Za = Za.next = i;
    return o;
  }
  var qi = null;
  function $h(i) {
    qi === null ? qi = [i] : qi.push(i);
  }
  function P0(i, o, c, h) {
    var m = o.interleaved;
    return m === null ? (c.next = c, $h(o)) : (c.next = m.next, m.next = c), o.interleaved = c, Tn(i, h);
  }
  function Tn(i, o) {
    i.lanes |= o;
    var c = i.alternate;
    for (c !== null && (c.lanes |= o), c = i, i = i.return; i !== null; ) i.childLanes |= o, c = i.alternate, c !== null && (c.childLanes |= o), c = i, i = i.return;
    return c.tag === 3 ? c.stateNode : null;
  }
  var ci = !1;
  function Rh(i) {
    i.updateQueue = { baseState: i.memoizedState, firstBaseUpdate: null, lastBaseUpdate: null, shared: { pending: null, interleaved: null, lanes: 0 }, effects: null };
  }
  function O0(i, o) {
    i = i.updateQueue, o.updateQueue === i && (o.updateQueue = { baseState: i.baseState, firstBaseUpdate: i.firstBaseUpdate, lastBaseUpdate: i.lastBaseUpdate, shared: i.shared, effects: i.effects });
  }
  function Mn(i, o) {
    return { eventTime: i, lane: o, tag: 0, payload: null, callback: null, next: null };
  }
  function fi(i, o, c) {
    var h = i.updateQueue;
    if (h === null) return null;
    if (h = h.shared, (Te & 2) !== 0) {
      var m = h.pending;
      return m === null ? o.next = o : (o.next = m.next, m.next = o), h.pending = o, Tn(i, c);
    }
    return m = h.interleaved, m === null ? (o.next = o, $h(h)) : (o.next = m.next, m.next = o), h.interleaved = o, Tn(i, c);
  }
  function Is(i, o, c) {
    if (o = o.updateQueue, o !== null && (o = o.shared, (c & 4194240) !== 0)) {
      var h = o.lanes;
      h &= i.pendingLanes, c |= h, o.lanes = c, Zd(i, c);
    }
  }
  function E0(i, o) {
    var c = i.updateQueue, h = i.alternate;
    if (h !== null && (h = h.updateQueue, c === h)) {
      var m = null, g = null;
      if (c = c.firstBaseUpdate, c !== null) {
        do {
          var A = { eventTime: c.eventTime, lane: c.lane, tag: c.tag, payload: c.payload, callback: c.callback, next: null };
          g === null ? m = g = A : g = g.next = A, c = c.next;
        } while (c !== null);
        g === null ? m = g = o : g = g.next = o;
      } else m = g = o;
      c = { baseState: h.baseState, firstBaseUpdate: m, lastBaseUpdate: g, shared: h.shared, effects: h.effects }, i.updateQueue = c;
      return;
    }
    i = c.lastBaseUpdate, i === null ? c.firstBaseUpdate = o : i.next = o, c.lastBaseUpdate = o;
  }
  function js(i, o, c, h) {
    var m = i.updateQueue;
    ci = !1;
    var g = m.firstBaseUpdate, A = m.lastBaseUpdate, j = m.shared.pending;
    if (j !== null) {
      m.shared.pending = null;
      var D = j, U = D.next;
      D.next = null, A === null ? g = U : A.next = U, A = D;
      var ee = i.alternate;
      ee !== null && (ee = ee.updateQueue, j = ee.lastBaseUpdate, j !== A && (j === null ? ee.firstBaseUpdate = U : j.next = U, ee.lastBaseUpdate = D));
    }
    if (g !== null) {
      var te = m.baseState;
      A = 0, ee = U = D = null, j = g;
      do {
        var X = j.lane, ue = j.eventTime;
        if ((h & X) === X) {
          ee !== null && (ee = ee.next = {
            eventTime: ue,
            lane: 0,
            tag: j.tag,
            payload: j.payload,
            callback: j.callback,
            next: null
          });
          e: {
            var he = i, me = j;
            switch (X = o, ue = c, me.tag) {
              case 1:
                if (he = me.payload, typeof he == "function") {
                  te = he.call(ue, te, X);
                  break e;
                }
                te = he;
                break e;
              case 3:
                he.flags = he.flags & -65537 | 128;
              case 0:
                if (he = me.payload, X = typeof he == "function" ? he.call(ue, te, X) : he, X == null) break e;
                te = G({}, te, X);
                break e;
              case 2:
                ci = !0;
            }
          }
          j.callback !== null && j.lane !== 0 && (i.flags |= 64, X = m.effects, X === null ? m.effects = [j] : X.push(j));
        } else ue = { eventTime: ue, lane: X, tag: j.tag, payload: j.payload, callback: j.callback, next: null }, ee === null ? (U = ee = ue, D = te) : ee = ee.next = ue, A |= X;
        if (j = j.next, j === null) {
          if (j = m.shared.pending, j === null) break;
          X = j, j = X.next, X.next = null, m.lastBaseUpdate = X, m.shared.pending = null;
        }
      } while (!0);
      if (ee === null && (D = te), m.baseState = D, m.firstBaseUpdate = U, m.lastBaseUpdate = ee, o = m.shared.interleaved, o !== null) {
        m = o;
        do
          A |= m.lane, m = m.next;
        while (m !== o);
      } else g === null && (m.shared.lanes = 0);
      Qi |= A, i.lanes = A, i.memoizedState = te;
    }
  }
  function C0(i, o, c) {
    if (i = o.effects, o.effects = null, i !== null) for (o = 0; o < i.length; o++) {
      var h = i[o], m = h.callback;
      if (m !== null) {
        if (h.callback = null, h = c, typeof m != "function") throw Error(r(191, m));
        m.call(h);
      }
    }
  }
  var jl = {}, qr = li(jl), Tl = li(jl), Ml = li(jl);
  function Xi(i) {
    if (i === jl) throw Error(r(174));
    return i;
  }
  function Lh(i, o) {
    switch (He(Ml, o), He(Tl, i), He(qr, jl), i = o.nodeType, i) {
      case 9:
      case 11:
        o = (o = o.documentElement) ? o.namespaceURI : Fi(null, "");
        break;
      default:
        i = i === 8 ? o.parentNode : o, o = i.namespaceURI || null, i = i.tagName, o = Fi(o, i);
    }
    Xe(qr), He(qr, o);
  }
  function Ja() {
    Xe(qr), Xe(Tl), Xe(Ml);
  }
  function I0(i) {
    Xi(Ml.current);
    var o = Xi(qr.current), c = Fi(o, i.type);
    o !== c && (He(Tl, i), He(qr, c));
  }
  function zh(i) {
    Tl.current === i && (Xe(qr), Xe(Tl));
  }
  var nt = li(0);
  function Ts(i) {
    for (var o = i; o !== null; ) {
      if (o.tag === 13) {
        var c = o.memoizedState;
        if (c !== null && (c = c.dehydrated, c === null || c.data === "$?" || c.data === "$!")) return o;
      } else if (o.tag === 19 && o.memoizedProps.revealOrder !== void 0) {
        if ((o.flags & 128) !== 0) return o;
      } else if (o.child !== null) {
        o.child.return = o, o = o.child;
        continue;
      }
      if (o === i) break;
      for (; o.sibling === null; ) {
        if (o.return === null || o.return === i) return null;
        o = o.return;
      }
      o.sibling.return = o.return, o = o.sibling;
    }
    return null;
  }
  var Fh = [];
  function Bh() {
    for (var i = 0; i < Fh.length; i++) Fh[i]._workInProgressVersionPrimary = null;
    Fh.length = 0;
  }
  var Ms = P.ReactCurrentDispatcher, Wh = P.ReactCurrentBatchConfig, Zi = 0, it = null, vt = null, wt = null, Ds = !1, Dl = !1, Nl = 0, j2 = 0;
  function Rt() {
    throw Error(r(321));
  }
  function Uh(i, o) {
    if (o === null) return !1;
    for (var c = 0; c < o.length && c < i.length; c++) if (!Mr(i[c], o[c])) return !1;
    return !0;
  }
  function Kh(i, o, c, h, m, g) {
    if (Zi = g, it = o, o.memoizedState = null, o.updateQueue = null, o.lanes = 0, Ms.current = i === null || i.memoizedState === null ? N2 : $2, i = c(h, m), Dl) {
      g = 0;
      do {
        if (Dl = !1, Nl = 0, 25 <= g) throw Error(r(301));
        g += 1, wt = vt = null, o.updateQueue = null, Ms.current = R2, i = c(h, m);
      } while (Dl);
    }
    if (Ms.current = Rs, o = vt !== null && vt.next !== null, Zi = 0, wt = vt = it = null, Ds = !1, o) throw Error(r(300));
    return i;
  }
  function Hh() {
    var i = Nl !== 0;
    return Nl = 0, i;
  }
  function Xr() {
    var i = { memoizedState: null, baseState: null, baseQueue: null, queue: null, next: null };
    return wt === null ? it.memoizedState = wt = i : wt = wt.next = i, wt;
  }
  function yr() {
    if (vt === null) {
      var i = it.alternate;
      i = i !== null ? i.memoizedState : null;
    } else i = vt.next;
    var o = wt === null ? it.memoizedState : wt.next;
    if (o !== null) wt = o, vt = i;
    else {
      if (i === null) throw Error(r(310));
      vt = i, i = { memoizedState: vt.memoizedState, baseState: vt.baseState, baseQueue: vt.baseQueue, queue: vt.queue, next: null }, wt === null ? it.memoizedState = wt = i : wt = wt.next = i;
    }
    return wt;
  }
  function $l(i, o) {
    return typeof o == "function" ? o(i) : o;
  }
  function Vh(i) {
    var o = yr(), c = o.queue;
    if (c === null) throw Error(r(311));
    c.lastRenderedReducer = i;
    var h = vt, m = h.baseQueue, g = c.pending;
    if (g !== null) {
      if (m !== null) {
        var A = m.next;
        m.next = g.next, g.next = A;
      }
      h.baseQueue = m = g, c.pending = null;
    }
    if (m !== null) {
      g = m.next, h = h.baseState;
      var j = A = null, D = null, U = g;
      do {
        var ee = U.lane;
        if ((Zi & ee) === ee) D !== null && (D = D.next = { lane: 0, action: U.action, hasEagerState: U.hasEagerState, eagerState: U.eagerState, next: null }), h = U.hasEagerState ? U.eagerState : i(h, U.action);
        else {
          var te = {
            lane: ee,
            action: U.action,
            hasEagerState: U.hasEagerState,
            eagerState: U.eagerState,
            next: null
          };
          D === null ? (j = D = te, A = h) : D = D.next = te, it.lanes |= ee, Qi |= ee;
        }
        U = U.next;
      } while (U !== null && U !== g);
      D === null ? A = h : D.next = j, Mr(h, o.memoizedState) || (Zt = !0), o.memoizedState = h, o.baseState = A, o.baseQueue = D, c.lastRenderedState = h;
    }
    if (i = c.interleaved, i !== null) {
      m = i;
      do
        g = m.lane, it.lanes |= g, Qi |= g, m = m.next;
      while (m !== i);
    } else m === null && (c.lanes = 0);
    return [o.memoizedState, c.dispatch];
  }
  function Yh(i) {
    var o = yr(), c = o.queue;
    if (c === null) throw Error(r(311));
    c.lastRenderedReducer = i;
    var h = c.dispatch, m = c.pending, g = o.memoizedState;
    if (m !== null) {
      c.pending = null;
      var A = m = m.next;
      do
        g = i(g, A.action), A = A.next;
      while (A !== m);
      Mr(g, o.memoizedState) || (Zt = !0), o.memoizedState = g, o.baseQueue === null && (o.baseState = g), c.lastRenderedState = g;
    }
    return [g, h];
  }
  function j0() {
  }
  function T0(i, o) {
    var c = it, h = yr(), m = o(), g = !Mr(h.memoizedState, m);
    if (g && (h.memoizedState = m, Zt = !0), h = h.queue, Gh(N0.bind(null, c, h, i), [i]), h.getSnapshot !== o || g || wt !== null && wt.memoizedState.tag & 1) {
      if (c.flags |= 2048, Rl(9, D0.bind(null, c, h, m, o), void 0, null), St === null) throw Error(r(349));
      (Zi & 30) !== 0 || M0(c, o, m);
    }
    return m;
  }
  function M0(i, o, c) {
    i.flags |= 16384, i = { getSnapshot: o, value: c }, o = it.updateQueue, o === null ? (o = { lastEffect: null, stores: null }, it.updateQueue = o, o.stores = [i]) : (c = o.stores, c === null ? o.stores = [i] : c.push(i));
  }
  function D0(i, o, c, h) {
    o.value = c, o.getSnapshot = h, $0(o) && R0(i);
  }
  function N0(i, o, c) {
    return c(function() {
      $0(o) && R0(i);
    });
  }
  function $0(i) {
    var o = i.getSnapshot;
    i = i.value;
    try {
      var c = o();
      return !Mr(i, c);
    } catch {
      return !0;
    }
  }
  function R0(i) {
    var o = Tn(i, 1);
    o !== null && Lr(o, i, 1, -1);
  }
  function L0(i) {
    var o = Xr();
    return typeof i == "function" && (i = i()), o.memoizedState = o.baseState = i, i = { pending: null, interleaved: null, lanes: 0, dispatch: null, lastRenderedReducer: $l, lastRenderedState: i }, o.queue = i, i = i.dispatch = D2.bind(null, it, i), [o.memoizedState, i];
  }
  function Rl(i, o, c, h) {
    return i = { tag: i, create: o, destroy: c, deps: h, next: null }, o = it.updateQueue, o === null ? (o = { lastEffect: null, stores: null }, it.updateQueue = o, o.lastEffect = i.next = i) : (c = o.lastEffect, c === null ? o.lastEffect = i.next = i : (h = c.next, c.next = i, i.next = h, o.lastEffect = i)), i;
  }
  function z0() {
    return yr().memoizedState;
  }
  function Ns(i, o, c, h) {
    var m = Xr();
    it.flags |= i, m.memoizedState = Rl(1 | o, c, void 0, h === void 0 ? null : h);
  }
  function $s(i, o, c, h) {
    var m = yr();
    h = h === void 0 ? null : h;
    var g = void 0;
    if (vt !== null) {
      var A = vt.memoizedState;
      if (g = A.destroy, h !== null && Uh(h, A.deps)) {
        m.memoizedState = Rl(o, c, g, h);
        return;
      }
    }
    it.flags |= i, m.memoizedState = Rl(1 | o, c, g, h);
  }
  function F0(i, o) {
    return Ns(8390656, 8, i, o);
  }
  function Gh(i, o) {
    return $s(2048, 8, i, o);
  }
  function B0(i, o) {
    return $s(4, 2, i, o);
  }
  function W0(i, o) {
    return $s(4, 4, i, o);
  }
  function U0(i, o) {
    if (typeof o == "function") return i = i(), o(i), function() {
      o(null);
    };
    if (o != null) return i = i(), o.current = i, function() {
      o.current = null;
    };
  }
  function K0(i, o, c) {
    return c = c != null ? c.concat([i]) : null, $s(4, 4, U0.bind(null, o, i), c);
  }
  function qh() {
  }
  function H0(i, o) {
    var c = yr();
    o = o === void 0 ? null : o;
    var h = c.memoizedState;
    return h !== null && o !== null && Uh(o, h[1]) ? h[0] : (c.memoizedState = [i, o], i);
  }
  function V0(i, o) {
    var c = yr();
    o = o === void 0 ? null : o;
    var h = c.memoizedState;
    return h !== null && o !== null && Uh(o, h[1]) ? h[0] : (i = i(), c.memoizedState = [i, o], i);
  }
  function Y0(i, o, c) {
    return (Zi & 21) === 0 ? (i.baseState && (i.baseState = !1, Zt = !0), i.memoizedState = c) : (Mr(c, o) || (c = kg(), it.lanes |= c, Qi |= c, i.baseState = !0), o);
  }
  function T2(i, o) {
    var c = ze;
    ze = c !== 0 && 4 > c ? c : 4, i(!0);
    var h = Wh.transition;
    Wh.transition = {};
    try {
      i(!1), o();
    } finally {
      ze = c, Wh.transition = h;
    }
  }
  function G0() {
    return yr().memoizedState;
  }
  function M2(i, o, c) {
    var h = pi(i);
    if (c = { lane: h, action: c, hasEagerState: !1, eagerState: null, next: null }, q0(i)) X0(o, c);
    else if (c = P0(i, o, c, h), c !== null) {
      var m = Vt();
      Lr(c, i, h, m), Z0(c, o, h);
    }
  }
  function D2(i, o, c) {
    var h = pi(i), m = { lane: h, action: c, hasEagerState: !1, eagerState: null, next: null };
    if (q0(i)) X0(o, m);
    else {
      var g = i.alternate;
      if (i.lanes === 0 && (g === null || g.lanes === 0) && (g = o.lastRenderedReducer, g !== null)) try {
        var A = o.lastRenderedState, j = g(A, c);
        if (m.hasEagerState = !0, m.eagerState = j, Mr(j, A)) {
          var D = o.interleaved;
          D === null ? (m.next = m, $h(o)) : (m.next = D.next, D.next = m), o.interleaved = m;
          return;
        }
      } catch {
      } finally {
      }
      c = P0(i, o, m, h), c !== null && (m = Vt(), Lr(c, i, h, m), Z0(c, o, h));
    }
  }
  function q0(i) {
    var o = i.alternate;
    return i === it || o !== null && o === it;
  }
  function X0(i, o) {
    Dl = Ds = !0;
    var c = i.pending;
    c === null ? o.next = o : (o.next = c.next, c.next = o), i.pending = o;
  }
  function Z0(i, o, c) {
    if ((c & 4194240) !== 0) {
      var h = o.lanes;
      h &= i.pendingLanes, c |= h, o.lanes = c, Zd(i, c);
    }
  }
  var Rs = { readContext: mr, useCallback: Rt, useContext: Rt, useEffect: Rt, useImperativeHandle: Rt, useInsertionEffect: Rt, useLayoutEffect: Rt, useMemo: Rt, useReducer: Rt, useRef: Rt, useState: Rt, useDebugValue: Rt, useDeferredValue: Rt, useTransition: Rt, useMutableSource: Rt, useSyncExternalStore: Rt, useId: Rt, unstable_isNewReconciler: !1 }, N2 = { readContext: mr, useCallback: function(i, o) {
    return Xr().memoizedState = [i, o === void 0 ? null : o], i;
  }, useContext: mr, useEffect: F0, useImperativeHandle: function(i, o, c) {
    return c = c != null ? c.concat([i]) : null, Ns(
      4194308,
      4,
      U0.bind(null, o, i),
      c
    );
  }, useLayoutEffect: function(i, o) {
    return Ns(4194308, 4, i, o);
  }, useInsertionEffect: function(i, o) {
    return Ns(4, 2, i, o);
  }, useMemo: function(i, o) {
    var c = Xr();
    return o = o === void 0 ? null : o, i = i(), c.memoizedState = [i, o], i;
  }, useReducer: function(i, o, c) {
    var h = Xr();
    return o = c !== void 0 ? c(o) : o, h.memoizedState = h.baseState = o, i = { pending: null, interleaved: null, lanes: 0, dispatch: null, lastRenderedReducer: i, lastRenderedState: o }, h.queue = i, i = i.dispatch = M2.bind(null, it, i), [h.memoizedState, i];
  }, useRef: function(i) {
    var o = Xr();
    return i = { current: i }, o.memoizedState = i;
  }, useState: L0, useDebugValue: qh, useDeferredValue: function(i) {
    return Xr().memoizedState = i;
  }, useTransition: function() {
    var i = L0(!1), o = i[0];
    return i = T2.bind(null, i[1]), Xr().memoizedState = i, [o, i];
  }, useMutableSource: function() {
  }, useSyncExternalStore: function(i, o, c) {
    var h = it, m = Xr();
    if (et) {
      if (c === void 0) throw Error(r(407));
      c = c();
    } else {
      if (c = o(), St === null) throw Error(r(349));
      (Zi & 30) !== 0 || M0(h, o, c);
    }
    m.memoizedState = c;
    var g = { value: c, getSnapshot: o };
    return m.queue = g, F0(N0.bind(
      null,
      h,
      g,
      i
    ), [i]), h.flags |= 2048, Rl(9, D0.bind(null, h, g, c, o), void 0, null), c;
  }, useId: function() {
    var i = Xr(), o = St.identifierPrefix;
    if (et) {
      var c = jn, h = In;
      c = (h & ~(1 << 32 - Tr(h) - 1)).toString(32) + c, o = ":" + o + "R" + c, c = Nl++, 0 < c && (o += "H" + c.toString(32)), o += ":";
    } else c = j2++, o = ":" + o + "r" + c.toString(32) + ":";
    return i.memoizedState = o;
  }, unstable_isNewReconciler: !1 }, $2 = {
    readContext: mr,
    useCallback: H0,
    useContext: mr,
    useEffect: Gh,
    useImperativeHandle: K0,
    useInsertionEffect: B0,
    useLayoutEffect: W0,
    useMemo: V0,
    useReducer: Vh,
    useRef: z0,
    useState: function() {
      return Vh($l);
    },
    useDebugValue: qh,
    useDeferredValue: function(i) {
      var o = yr();
      return Y0(o, vt.memoizedState, i);
    },
    useTransition: function() {
      var i = Vh($l)[0], o = yr().memoizedState;
      return [i, o];
    },
    useMutableSource: j0,
    useSyncExternalStore: T0,
    useId: G0,
    unstable_isNewReconciler: !1
  }, R2 = { readContext: mr, useCallback: H0, useContext: mr, useEffect: Gh, useImperativeHandle: K0, useInsertionEffect: B0, useLayoutEffect: W0, useMemo: V0, useReducer: Yh, useRef: z0, useState: function() {
    return Yh($l);
  }, useDebugValue: qh, useDeferredValue: function(i) {
    var o = yr();
    return vt === null ? o.memoizedState = i : Y0(o, vt.memoizedState, i);
  }, useTransition: function() {
    var i = Yh($l)[0], o = yr().memoizedState;
    return [i, o];
  }, useMutableSource: j0, useSyncExternalStore: T0, useId: G0, unstable_isNewReconciler: !1 };
  function Nr(i, o) {
    if (i && i.defaultProps) {
      o = G({}, o), i = i.defaultProps;
      for (var c in i) o[c] === void 0 && (o[c] = i[c]);
      return o;
    }
    return o;
  }
  function Xh(i, o, c, h) {
    o = i.memoizedState, c = c(h, o), c = c == null ? o : G({}, o, c), i.memoizedState = c, i.lanes === 0 && (i.updateQueue.baseState = c);
  }
  var Ls = { isMounted: function(i) {
    return (i = i._reactInternals) ? Ki(i) === i : !1;
  }, enqueueSetState: function(i, o, c) {
    i = i._reactInternals;
    var h = Vt(), m = pi(i), g = Mn(h, m);
    g.payload = o, c != null && (g.callback = c), o = fi(i, g, m), o !== null && (Lr(o, i, m, h), Is(o, i, m));
  }, enqueueReplaceState: function(i, o, c) {
    i = i._reactInternals;
    var h = Vt(), m = pi(i), g = Mn(h, m);
    g.tag = 1, g.payload = o, c != null && (g.callback = c), o = fi(i, g, m), o !== null && (Lr(o, i, m, h), Is(o, i, m));
  }, enqueueForceUpdate: function(i, o) {
    i = i._reactInternals;
    var c = Vt(), h = pi(i), m = Mn(c, h);
    m.tag = 2, o != null && (m.callback = o), o = fi(i, m, h), o !== null && (Lr(o, i, h, c), Is(o, i, h));
  } };
  function Q0(i, o, c, h, m, g, A) {
    return i = i.stateNode, typeof i.shouldComponentUpdate == "function" ? i.shouldComponentUpdate(h, g, A) : o.prototype && o.prototype.isPureReactComponent ? !kl(c, h) || !kl(m, g) : !0;
  }
  function J0(i, o, c) {
    var h = !1, m = ui, g = o.contextType;
    return typeof g == "object" && g !== null ? g = mr(g) : (m = Xt(o) ? Vi : $t.current, h = o.contextTypes, g = (h = h != null) ? Va(i, m) : ui), o = new o(c, g), i.memoizedState = o.state !== null && o.state !== void 0 ? o.state : null, o.updater = Ls, i.stateNode = o, o._reactInternals = i, h && (i = i.stateNode, i.__reactInternalMemoizedUnmaskedChildContext = m, i.__reactInternalMemoizedMaskedChildContext = g), o;
  }
  function ex(i, o, c, h) {
    i = o.state, typeof o.componentWillReceiveProps == "function" && o.componentWillReceiveProps(c, h), typeof o.UNSAFE_componentWillReceiveProps == "function" && o.UNSAFE_componentWillReceiveProps(c, h), o.state !== i && Ls.enqueueReplaceState(o, o.state, null);
  }
  function Zh(i, o, c, h) {
    var m = i.stateNode;
    m.props = c, m.state = i.memoizedState, m.refs = {}, Rh(i);
    var g = o.contextType;
    typeof g == "object" && g !== null ? m.context = mr(g) : (g = Xt(o) ? Vi : $t.current, m.context = Va(i, g)), m.state = i.memoizedState, g = o.getDerivedStateFromProps, typeof g == "function" && (Xh(i, o, g, c), m.state = i.memoizedState), typeof o.getDerivedStateFromProps == "function" || typeof m.getSnapshotBeforeUpdate == "function" || typeof m.UNSAFE_componentWillMount != "function" && typeof m.componentWillMount != "function" || (o = m.state, typeof m.componentWillMount == "function" && m.componentWillMount(), typeof m.UNSAFE_componentWillMount == "function" && m.UNSAFE_componentWillMount(), o !== m.state && Ls.enqueueReplaceState(m, m.state, null), js(i, c, m, h), m.state = i.memoizedState), typeof m.componentDidMount == "function" && (i.flags |= 4194308);
  }
  function eo(i, o) {
    try {
      var c = "", h = o;
      do
        c += ve(h), h = h.return;
      while (h);
      var m = c;
    } catch (g) {
      m = `
Error generating stack: ` + g.message + `
` + g.stack;
    }
    return { value: i, source: o, stack: m, digest: null };
  }
  function Qh(i, o, c) {
    return { value: i, source: null, stack: c ?? null, digest: o ?? null };
  }
  function Jh(i, o) {
    try {
      console.error(o.value);
    } catch (c) {
      setTimeout(function() {
        throw c;
      });
    }
  }
  var L2 = typeof WeakMap == "function" ? WeakMap : Map;
  function tx(i, o, c) {
    c = Mn(-1, c), c.tag = 3, c.payload = { element: null };
    var h = o.value;
    return c.callback = function() {
      Hs || (Hs = !0, vv = h), Jh(i, o);
    }, c;
  }
  function rx(i, o, c) {
    c = Mn(-1, c), c.tag = 3;
    var h = i.type.getDerivedStateFromError;
    if (typeof h == "function") {
      var m = o.value;
      c.payload = function() {
        return h(m);
      }, c.callback = function() {
        Jh(i, o);
      };
    }
    var g = i.stateNode;
    return g !== null && typeof g.componentDidCatch == "function" && (c.callback = function() {
      Jh(i, o), typeof h != "function" && (hi === null ? hi = /* @__PURE__ */ new Set([this]) : hi.add(this));
      var A = o.stack;
      this.componentDidCatch(o.value, { componentStack: A !== null ? A : "" });
    }), c;
  }
  function nx(i, o, c) {
    var h = i.pingCache;
    if (h === null) {
      h = i.pingCache = new L2();
      var m = /* @__PURE__ */ new Set();
      h.set(o, m);
    } else m = h.get(o), m === void 0 && (m = /* @__PURE__ */ new Set(), h.set(o, m));
    m.has(c) || (m.add(c), i = Q2.bind(null, i, o, c), o.then(i, i));
  }
  function ix(i) {
    do {
      var o;
      if ((o = i.tag === 13) && (o = i.memoizedState, o = o !== null ? o.dehydrated !== null : !0), o) return i;
      i = i.return;
    } while (i !== null);
    return null;
  }
  function ax(i, o, c, h, m) {
    return (i.mode & 1) === 0 ? (i === o ? i.flags |= 65536 : (i.flags |= 128, c.flags |= 131072, c.flags &= -52805, c.tag === 1 && (c.alternate === null ? c.tag = 17 : (o = Mn(-1, 1), o.tag = 2, fi(c, o, 1))), c.lanes |= 1), i) : (i.flags |= 65536, i.lanes = m, i);
  }
  var z2 = P.ReactCurrentOwner, Zt = !1;
  function Ht(i, o, c, h) {
    o.child = i === null ? _0(o, null, c, h) : Xa(o, i.child, c, h);
  }
  function ox(i, o, c, h, m) {
    c = c.render;
    var g = o.ref;
    return Qa(o, m), h = Kh(i, o, c, h, g, m), c = Hh(), i !== null && !Zt ? (o.updateQueue = i.updateQueue, o.flags &= -2053, i.lanes &= ~m, Dn(i, o, m)) : (et && c && Oh(o), o.flags |= 1, Ht(i, o, h, m), o.child);
  }
  function lx(i, o, c, h, m) {
    if (i === null) {
      var g = c.type;
      return typeof g == "function" && !wv(g) && g.defaultProps === void 0 && c.compare === null && c.defaultProps === void 0 ? (o.tag = 15, o.type = g, ux(i, o, g, h, m)) : (i = Zs(c.type, null, h, o, o.mode, m), i.ref = o.ref, i.return = o, o.child = i);
    }
    if (g = i.child, (i.lanes & m) === 0) {
      var A = g.memoizedProps;
      if (c = c.compare, c = c !== null ? c : kl, c(A, h) && i.ref === o.ref) return Dn(i, o, m);
    }
    return o.flags |= 1, i = yi(g, h), i.ref = o.ref, i.return = o, o.child = i;
  }
  function ux(i, o, c, h, m) {
    if (i !== null) {
      var g = i.memoizedProps;
      if (kl(g, h) && i.ref === o.ref) if (Zt = !1, o.pendingProps = h = g, (i.lanes & m) !== 0) (i.flags & 131072) !== 0 && (Zt = !0);
      else return o.lanes = i.lanes, Dn(i, o, m);
    }
    return ev(i, o, c, h, m);
  }
  function sx(i, o, c) {
    var h = o.pendingProps, m = h.children, g = i !== null ? i.memoizedState : null;
    if (h.mode === "hidden") if ((o.mode & 1) === 0) o.memoizedState = { baseLanes: 0, cachePool: null, transitions: null }, He(ro, or), or |= c;
    else {
      if ((c & 1073741824) === 0) return i = g !== null ? g.baseLanes | c : c, o.lanes = o.childLanes = 1073741824, o.memoizedState = { baseLanes: i, cachePool: null, transitions: null }, o.updateQueue = null, He(ro, or), or |= i, null;
      o.memoizedState = { baseLanes: 0, cachePool: null, transitions: null }, h = g !== null ? g.baseLanes : c, He(ro, or), or |= h;
    }
    else g !== null ? (h = g.baseLanes | c, o.memoizedState = null) : h = c, He(ro, or), or |= h;
    return Ht(i, o, m, c), o.child;
  }
  function cx(i, o) {
    var c = o.ref;
    (i === null && c !== null || i !== null && i.ref !== c) && (o.flags |= 512, o.flags |= 2097152);
  }
  function ev(i, o, c, h, m) {
    var g = Xt(c) ? Vi : $t.current;
    return g = Va(o, g), Qa(o, m), c = Kh(i, o, c, h, g, m), h = Hh(), i !== null && !Zt ? (o.updateQueue = i.updateQueue, o.flags &= -2053, i.lanes &= ~m, Dn(i, o, m)) : (et && h && Oh(o), o.flags |= 1, Ht(i, o, c, m), o.child);
  }
  function fx(i, o, c, h, m) {
    if (Xt(c)) {
      var g = !0;
      Ss(o);
    } else g = !1;
    if (Qa(o, m), o.stateNode === null) Fs(i, o), J0(o, c, h), Zh(o, c, h, m), h = !0;
    else if (i === null) {
      var A = o.stateNode, j = o.memoizedProps;
      A.props = j;
      var D = A.context, U = c.contextType;
      typeof U == "object" && U !== null ? U = mr(U) : (U = Xt(c) ? Vi : $t.current, U = Va(o, U));
      var ee = c.getDerivedStateFromProps, te = typeof ee == "function" || typeof A.getSnapshotBeforeUpdate == "function";
      te || typeof A.UNSAFE_componentWillReceiveProps != "function" && typeof A.componentWillReceiveProps != "function" || (j !== h || D !== U) && ex(o, A, h, U), ci = !1;
      var X = o.memoizedState;
      A.state = X, js(o, h, A, m), D = o.memoizedState, j !== h || X !== D || qt.current || ci ? (typeof ee == "function" && (Xh(o, c, ee, h), D = o.memoizedState), (j = ci || Q0(o, c, j, h, X, D, U)) ? (te || typeof A.UNSAFE_componentWillMount != "function" && typeof A.componentWillMount != "function" || (typeof A.componentWillMount == "function" && A.componentWillMount(), typeof A.UNSAFE_componentWillMount == "function" && A.UNSAFE_componentWillMount()), typeof A.componentDidMount == "function" && (o.flags |= 4194308)) : (typeof A.componentDidMount == "function" && (o.flags |= 4194308), o.memoizedProps = h, o.memoizedState = D), A.props = h, A.state = D, A.context = U, h = j) : (typeof A.componentDidMount == "function" && (o.flags |= 4194308), h = !1);
    } else {
      A = o.stateNode, O0(i, o), j = o.memoizedProps, U = o.type === o.elementType ? j : Nr(o.type, j), A.props = U, te = o.pendingProps, X = A.context, D = c.contextType, typeof D == "object" && D !== null ? D = mr(D) : (D = Xt(c) ? Vi : $t.current, D = Va(o, D));
      var ue = c.getDerivedStateFromProps;
      (ee = typeof ue == "function" || typeof A.getSnapshotBeforeUpdate == "function") || typeof A.UNSAFE_componentWillReceiveProps != "function" && typeof A.componentWillReceiveProps != "function" || (j !== te || X !== D) && ex(o, A, h, D), ci = !1, X = o.memoizedState, A.state = X, js(o, h, A, m);
      var he = o.memoizedState;
      j !== te || X !== he || qt.current || ci ? (typeof ue == "function" && (Xh(o, c, ue, h), he = o.memoizedState), (U = ci || Q0(o, c, U, h, X, he, D) || !1) ? (ee || typeof A.UNSAFE_componentWillUpdate != "function" && typeof A.componentWillUpdate != "function" || (typeof A.componentWillUpdate == "function" && A.componentWillUpdate(h, he, D), typeof A.UNSAFE_componentWillUpdate == "function" && A.UNSAFE_componentWillUpdate(h, he, D)), typeof A.componentDidUpdate == "function" && (o.flags |= 4), typeof A.getSnapshotBeforeUpdate == "function" && (o.flags |= 1024)) : (typeof A.componentDidUpdate != "function" || j === i.memoizedProps && X === i.memoizedState || (o.flags |= 4), typeof A.getSnapshotBeforeUpdate != "function" || j === i.memoizedProps && X === i.memoizedState || (o.flags |= 1024), o.memoizedProps = h, o.memoizedState = he), A.props = h, A.state = he, A.context = D, h = U) : (typeof A.componentDidUpdate != "function" || j === i.memoizedProps && X === i.memoizedState || (o.flags |= 4), typeof A.getSnapshotBeforeUpdate != "function" || j === i.memoizedProps && X === i.memoizedState || (o.flags |= 1024), h = !1);
    }
    return tv(i, o, c, h, g, m);
  }
  function tv(i, o, c, h, m, g) {
    cx(i, o);
    var A = (o.flags & 128) !== 0;
    if (!h && !A) return m && m0(o, c, !1), Dn(i, o, g);
    h = o.stateNode, z2.current = o;
    var j = A && typeof c.getDerivedStateFromError != "function" ? null : h.render();
    return o.flags |= 1, i !== null && A ? (o.child = Xa(o, i.child, null, g), o.child = Xa(o, null, j, g)) : Ht(i, o, j, g), o.memoizedState = h.state, m && m0(o, c, !0), o.child;
  }
  function dx(i) {
    var o = i.stateNode;
    o.pendingContext ? v0(i, o.pendingContext, o.pendingContext !== o.context) : o.context && v0(i, o.context, !1), Lh(i, o.containerInfo);
  }
  function hx(i, o, c, h, m) {
    return qa(), jh(m), o.flags |= 256, Ht(i, o, c, h), o.child;
  }
  var rv = { dehydrated: null, treeContext: null, retryLane: 0 };
  function nv(i) {
    return { baseLanes: i, cachePool: null, transitions: null };
  }
  function vx(i, o, c) {
    var h = o.pendingProps, m = nt.current, g = !1, A = (o.flags & 128) !== 0, j;
    if ((j = A) || (j = i !== null && i.memoizedState === null ? !1 : (m & 2) !== 0), j ? (g = !0, o.flags &= -129) : (i === null || i.memoizedState !== null) && (m |= 1), He(nt, m & 1), i === null)
      return Ih(o), i = o.memoizedState, i !== null && (i = i.dehydrated, i !== null) ? ((o.mode & 1) === 0 ? o.lanes = 1 : i.data === "$!" ? o.lanes = 8 : o.lanes = 1073741824, null) : (A = h.children, i = h.fallback, g ? (h = o.mode, g = o.child, A = { mode: "hidden", children: A }, (h & 1) === 0 && g !== null ? (g.childLanes = 0, g.pendingProps = A) : g = Qs(A, h, 0, null), i = ra(i, h, c, null), g.return = o, i.return = o, g.sibling = i, o.child = g, o.child.memoizedState = nv(c), o.memoizedState = rv, i) : iv(o, A));
    if (m = i.memoizedState, m !== null && (j = m.dehydrated, j !== null)) return F2(i, o, A, h, j, m, c);
    if (g) {
      g = h.fallback, A = o.mode, m = i.child, j = m.sibling;
      var D = { mode: "hidden", children: h.children };
      return (A & 1) === 0 && o.child !== m ? (h = o.child, h.childLanes = 0, h.pendingProps = D, o.deletions = null) : (h = yi(m, D), h.subtreeFlags = m.subtreeFlags & 14680064), j !== null ? g = yi(j, g) : (g = ra(g, A, c, null), g.flags |= 2), g.return = o, h.return = o, h.sibling = g, o.child = h, h = g, g = o.child, A = i.child.memoizedState, A = A === null ? nv(c) : { baseLanes: A.baseLanes | c, cachePool: null, transitions: A.transitions }, g.memoizedState = A, g.childLanes = i.childLanes & ~c, o.memoizedState = rv, h;
    }
    return g = i.child, i = g.sibling, h = yi(g, { mode: "visible", children: h.children }), (o.mode & 1) === 0 && (h.lanes = c), h.return = o, h.sibling = null, i !== null && (c = o.deletions, c === null ? (o.deletions = [i], o.flags |= 16) : c.push(i)), o.child = h, o.memoizedState = null, h;
  }
  function iv(i, o) {
    return o = Qs({ mode: "visible", children: o }, i.mode, 0, null), o.return = i, i.child = o;
  }
  function zs(i, o, c, h) {
    return h !== null && jh(h), Xa(o, i.child, null, c), i = iv(o, o.pendingProps.children), i.flags |= 2, o.memoizedState = null, i;
  }
  function F2(i, o, c, h, m, g, A) {
    if (c)
      return o.flags & 256 ? (o.flags &= -257, h = Qh(Error(r(422))), zs(i, o, A, h)) : o.memoizedState !== null ? (o.child = i.child, o.flags |= 128, null) : (g = h.fallback, m = o.mode, h = Qs({ mode: "visible", children: h.children }, m, 0, null), g = ra(g, m, A, null), g.flags |= 2, h.return = o, g.return = o, h.sibling = g, o.child = h, (o.mode & 1) !== 0 && Xa(o, i.child, null, A), o.child.memoizedState = nv(A), o.memoizedState = rv, g);
    if ((o.mode & 1) === 0) return zs(i, o, A, null);
    if (m.data === "$!") {
      if (h = m.nextSibling && m.nextSibling.dataset, h) var j = h.dgst;
      return h = j, g = Error(r(419)), h = Qh(g, h, void 0), zs(i, o, A, h);
    }
    if (j = (A & i.childLanes) !== 0, Zt || j) {
      if (h = St, h !== null) {
        switch (A & -A) {
          case 4:
            m = 2;
            break;
          case 16:
            m = 8;
            break;
          case 64:
          case 128:
          case 256:
          case 512:
          case 1024:
          case 2048:
          case 4096:
          case 8192:
          case 16384:
          case 32768:
          case 65536:
          case 131072:
          case 262144:
          case 524288:
          case 1048576:
          case 2097152:
          case 4194304:
          case 8388608:
          case 16777216:
          case 33554432:
          case 67108864:
            m = 32;
            break;
          case 536870912:
            m = 268435456;
            break;
          default:
            m = 0;
        }
        m = (m & (h.suspendedLanes | A)) !== 0 ? 0 : m, m !== 0 && m !== g.retryLane && (g.retryLane = m, Tn(i, m), Lr(h, i, m, -1));
      }
      return bv(), h = Qh(Error(r(421))), zs(i, o, A, h);
    }
    return m.data === "$?" ? (o.flags |= 128, o.child = i.child, o = J2.bind(null, i), m._reactRetry = o, null) : (i = g.treeContext, ar = oi(m.nextSibling), ir = o, et = !0, Dr = null, i !== null && (vr[pr++] = In, vr[pr++] = jn, vr[pr++] = Yi, In = i.id, jn = i.overflow, Yi = o), o = iv(o, h.children), o.flags |= 4096, o);
  }
  function px(i, o, c) {
    i.lanes |= o;
    var h = i.alternate;
    h !== null && (h.lanes |= o), Nh(i.return, o, c);
  }
  function av(i, o, c, h, m) {
    var g = i.memoizedState;
    g === null ? i.memoizedState = { isBackwards: o, rendering: null, renderingStartTime: 0, last: h, tail: c, tailMode: m } : (g.isBackwards = o, g.rendering = null, g.renderingStartTime = 0, g.last = h, g.tail = c, g.tailMode = m);
  }
  function mx(i, o, c) {
    var h = o.pendingProps, m = h.revealOrder, g = h.tail;
    if (Ht(i, o, h.children, c), h = nt.current, (h & 2) !== 0) h = h & 1 | 2, o.flags |= 128;
    else {
      if (i !== null && (i.flags & 128) !== 0) e: for (i = o.child; i !== null; ) {
        if (i.tag === 13) i.memoizedState !== null && px(i, c, o);
        else if (i.tag === 19) px(i, c, o);
        else if (i.child !== null) {
          i.child.return = i, i = i.child;
          continue;
        }
        if (i === o) break e;
        for (; i.sibling === null; ) {
          if (i.return === null || i.return === o) break e;
          i = i.return;
        }
        i.sibling.return = i.return, i = i.sibling;
      }
      h &= 1;
    }
    if (He(nt, h), (o.mode & 1) === 0) o.memoizedState = null;
    else switch (m) {
      case "forwards":
        for (c = o.child, m = null; c !== null; ) i = c.alternate, i !== null && Ts(i) === null && (m = c), c = c.sibling;
        c = m, c === null ? (m = o.child, o.child = null) : (m = c.sibling, c.sibling = null), av(o, !1, m, c, g);
        break;
      case "backwards":
        for (c = null, m = o.child, o.child = null; m !== null; ) {
          if (i = m.alternate, i !== null && Ts(i) === null) {
            o.child = m;
            break;
          }
          i = m.sibling, m.sibling = c, c = m, m = i;
        }
        av(o, !0, c, null, g);
        break;
      case "together":
        av(o, !1, null, null, void 0);
        break;
      default:
        o.memoizedState = null;
    }
    return o.child;
  }
  function Fs(i, o) {
    (o.mode & 1) === 0 && i !== null && (i.alternate = null, o.alternate = null, o.flags |= 2);
  }
  function Dn(i, o, c) {
    if (i !== null && (o.dependencies = i.dependencies), Qi |= o.lanes, (c & o.childLanes) === 0) return null;
    if (i !== null && o.child !== i.child) throw Error(r(153));
    if (o.child !== null) {
      for (i = o.child, c = yi(i, i.pendingProps), o.child = c, c.return = o; i.sibling !== null; ) i = i.sibling, c = c.sibling = yi(i, i.pendingProps), c.return = o;
      c.sibling = null;
    }
    return o.child;
  }
  function B2(i, o, c) {
    switch (o.tag) {
      case 3:
        dx(o), qa();
        break;
      case 5:
        I0(o);
        break;
      case 1:
        Xt(o.type) && Ss(o);
        break;
      case 4:
        Lh(o, o.stateNode.containerInfo);
        break;
      case 10:
        var h = o.type._context, m = o.memoizedProps.value;
        He(Es, h._currentValue), h._currentValue = m;
        break;
      case 13:
        if (h = o.memoizedState, h !== null)
          return h.dehydrated !== null ? (He(nt, nt.current & 1), o.flags |= 128, null) : (c & o.child.childLanes) !== 0 ? vx(i, o, c) : (He(nt, nt.current & 1), i = Dn(i, o, c), i !== null ? i.sibling : null);
        He(nt, nt.current & 1);
        break;
      case 19:
        if (h = (c & o.childLanes) !== 0, (i.flags & 128) !== 0) {
          if (h) return mx(i, o, c);
          o.flags |= 128;
        }
        if (m = o.memoizedState, m !== null && (m.rendering = null, m.tail = null, m.lastEffect = null), He(nt, nt.current), h) break;
        return null;
      case 22:
      case 23:
        return o.lanes = 0, sx(i, o, c);
    }
    return Dn(i, o, c);
  }
  var yx, ov, gx, xx;
  yx = function(i, o) {
    for (var c = o.child; c !== null; ) {
      if (c.tag === 5 || c.tag === 6) i.appendChild(c.stateNode);
      else if (c.tag !== 4 && c.child !== null) {
        c.child.return = c, c = c.child;
        continue;
      }
      if (c === o) break;
      for (; c.sibling === null; ) {
        if (c.return === null || c.return === o) return;
        c = c.return;
      }
      c.sibling.return = c.return, c = c.sibling;
    }
  }, ov = function() {
  }, gx = function(i, o, c, h) {
    var m = i.memoizedProps;
    if (m !== h) {
      i = o.stateNode, Xi(qr.current);
      var g = null;
      switch (c) {
        case "input":
          m = Ie(i, m), h = Ie(i, h), g = [];
          break;
        case "select":
          m = G({}, m, { value: void 0 }), h = G({}, h, { value: void 0 }), g = [];
          break;
        case "textarea":
          m = zi(i, m), h = zi(i, h), g = [];
          break;
        default:
          typeof m.onClick != "function" && typeof h.onClick == "function" && (i.onclick = xs);
      }
      jr(c, h);
      var A;
      c = null;
      for (U in m) if (!h.hasOwnProperty(U) && m.hasOwnProperty(U) && m[U] != null) if (U === "style") {
        var j = m[U];
        for (A in j) j.hasOwnProperty(A) && (c || (c = {}), c[A] = "");
      } else U !== "dangerouslySetInnerHTML" && U !== "children" && U !== "suppressContentEditableWarning" && U !== "suppressHydrationWarning" && U !== "autoFocus" && (a.hasOwnProperty(U) ? g || (g = []) : (g = g || []).push(U, null));
      for (U in h) {
        var D = h[U];
        if (j = m != null ? m[U] : void 0, h.hasOwnProperty(U) && D !== j && (D != null || j != null)) if (U === "style") if (j) {
          for (A in j) !j.hasOwnProperty(A) || D && D.hasOwnProperty(A) || (c || (c = {}), c[A] = "");
          for (A in D) D.hasOwnProperty(A) && j[A] !== D[A] && (c || (c = {}), c[A] = D[A]);
        } else c || (g || (g = []), g.push(
          U,
          c
        )), c = D;
        else U === "dangerouslySetInnerHTML" ? (D = D ? D.__html : void 0, j = j ? j.__html : void 0, D != null && j !== D && (g = g || []).push(U, D)) : U === "children" ? typeof D != "string" && typeof D != "number" || (g = g || []).push(U, "" + D) : U !== "suppressContentEditableWarning" && U !== "suppressHydrationWarning" && (a.hasOwnProperty(U) ? (D != null && U === "onScroll" && qe("scroll", i), g || j === D || (g = [])) : (g = g || []).push(U, D));
      }
      c && (g = g || []).push("style", c);
      var U = g;
      (o.updateQueue = U) && (o.flags |= 4);
    }
  }, xx = function(i, o, c, h) {
    c !== h && (o.flags |= 4);
  };
  function Ll(i, o) {
    if (!et) switch (i.tailMode) {
      case "hidden":
        o = i.tail;
        for (var c = null; o !== null; ) o.alternate !== null && (c = o), o = o.sibling;
        c === null ? i.tail = null : c.sibling = null;
        break;
      case "collapsed":
        c = i.tail;
        for (var h = null; c !== null; ) c.alternate !== null && (h = c), c = c.sibling;
        h === null ? o || i.tail === null ? i.tail = null : i.tail.sibling = null : h.sibling = null;
    }
  }
  function Lt(i) {
    var o = i.alternate !== null && i.alternate.child === i.child, c = 0, h = 0;
    if (o) for (var m = i.child; m !== null; ) c |= m.lanes | m.childLanes, h |= m.subtreeFlags & 14680064, h |= m.flags & 14680064, m.return = i, m = m.sibling;
    else for (m = i.child; m !== null; ) c |= m.lanes | m.childLanes, h |= m.subtreeFlags, h |= m.flags, m.return = i, m = m.sibling;
    return i.subtreeFlags |= h, i.childLanes = c, o;
  }
  function W2(i, o, c) {
    var h = o.pendingProps;
    switch (Eh(o), o.tag) {
      case 2:
      case 16:
      case 15:
      case 0:
      case 11:
      case 7:
      case 8:
      case 12:
      case 9:
      case 14:
        return Lt(o), null;
      case 1:
        return Xt(o.type) && ws(), Lt(o), null;
      case 3:
        return h = o.stateNode, Ja(), Xe(qt), Xe($t), Bh(), h.pendingContext && (h.context = h.pendingContext, h.pendingContext = null), (i === null || i.child === null) && (Ps(o) ? o.flags |= 4 : i === null || i.memoizedState.isDehydrated && (o.flags & 256) === 0 || (o.flags |= 1024, Dr !== null && (yv(Dr), Dr = null))), ov(i, o), Lt(o), null;
      case 5:
        zh(o);
        var m = Xi(Ml.current);
        if (c = o.type, i !== null && o.stateNode != null) gx(i, o, c, h, m), i.ref !== o.ref && (o.flags |= 512, o.flags |= 2097152);
        else {
          if (!h) {
            if (o.stateNode === null) throw Error(r(166));
            return Lt(o), null;
          }
          if (i = Xi(qr.current), Ps(o)) {
            h = o.stateNode, c = o.type;
            var g = o.memoizedProps;
            switch (h[Gr] = o, h[El] = g, i = (o.mode & 1) !== 0, c) {
              case "dialog":
                qe("cancel", h), qe("close", h);
                break;
              case "iframe":
              case "object":
              case "embed":
                qe("load", h);
                break;
              case "video":
              case "audio":
                for (m = 0; m < _l.length; m++) qe(_l[m], h);
                break;
              case "source":
                qe("error", h);
                break;
              case "img":
              case "image":
              case "link":
                qe(
                  "error",
                  h
                ), qe("load", h);
                break;
              case "details":
                qe("toggle", h);
                break;
              case "input":
                rt(h, g), qe("invalid", h);
                break;
              case "select":
                h._wrapperState = { wasMultiple: !!g.multiple }, qe("invalid", h);
                break;
              case "textarea":
                tl(h, g), qe("invalid", h);
            }
            jr(c, g), m = null;
            for (var A in g) if (g.hasOwnProperty(A)) {
              var j = g[A];
              A === "children" ? typeof j == "string" ? h.textContent !== j && (g.suppressHydrationWarning !== !0 && gs(h.textContent, j, i), m = ["children", j]) : typeof j == "number" && h.textContent !== "" + j && (g.suppressHydrationWarning !== !0 && gs(
                h.textContent,
                j,
                i
              ), m = ["children", "" + j]) : a.hasOwnProperty(A) && j != null && A === "onScroll" && qe("scroll", h);
            }
            switch (c) {
              case "input":
                Oe(h), _n(h, g, !0);
                break;
              case "textarea":
                Oe(h), Vr(h);
                break;
              case "select":
              case "option":
                break;
              default:
                typeof g.onClick == "function" && (h.onclick = xs);
            }
            h = m, o.updateQueue = h, h !== null && (o.flags |= 4);
          } else {
            A = m.nodeType === 9 ? m : m.ownerDocument, i === "http://www.w3.org/1999/xhtml" && (i = rl(c)), i === "http://www.w3.org/1999/xhtml" ? c === "script" ? (i = A.createElement("div"), i.innerHTML = "<script><\/script>", i = i.removeChild(i.firstChild)) : typeof h.is == "string" ? i = A.createElement(c, { is: h.is }) : (i = A.createElement(c), c === "select" && (A = i, h.multiple ? A.multiple = !0 : h.size && (A.size = h.size))) : i = A.createElementNS(i, c), i[Gr] = o, i[El] = h, yx(i, o, !1, !1), o.stateNode = i;
            e: {
              switch (A = $a(c, h), c) {
                case "dialog":
                  qe("cancel", i), qe("close", i), m = h;
                  break;
                case "iframe":
                case "object":
                case "embed":
                  qe("load", i), m = h;
                  break;
                case "video":
                case "audio":
                  for (m = 0; m < _l.length; m++) qe(_l[m], i);
                  m = h;
                  break;
                case "source":
                  qe("error", i), m = h;
                  break;
                case "img":
                case "image":
                case "link":
                  qe(
                    "error",
                    i
                  ), qe("load", i), m = h;
                  break;
                case "details":
                  qe("toggle", i), m = h;
                  break;
                case "input":
                  rt(i, h), m = Ie(i, h), qe("invalid", i);
                  break;
                case "option":
                  m = h;
                  break;
                case "select":
                  i._wrapperState = { wasMultiple: !!h.multiple }, m = G({}, h, { value: void 0 }), qe("invalid", i);
                  break;
                case "textarea":
                  tl(i, h), m = zi(i, h), qe("invalid", i);
                  break;
                default:
                  m = h;
              }
              jr(c, m), j = m;
              for (g in j) if (j.hasOwnProperty(g)) {
                var D = j[g];
                g === "style" ? Xu(i, D) : g === "dangerouslySetInnerHTML" ? (D = D ? D.__html : void 0, D != null && Da(i, D)) : g === "children" ? typeof D == "string" ? (c !== "textarea" || D !== "") && Pn(i, D) : typeof D == "number" && Pn(i, "" + D) : g !== "suppressContentEditableWarning" && g !== "suppressHydrationWarning" && g !== "autoFocus" && (a.hasOwnProperty(g) ? D != null && g === "onScroll" && qe("scroll", i) : D != null && E(i, g, D, A));
              }
              switch (c) {
                case "input":
                  Oe(i), _n(i, h, !1);
                  break;
                case "textarea":
                  Oe(i), Vr(i);
                  break;
                case "option":
                  h.value != null && i.setAttribute("value", "" + Pe(h.value));
                  break;
                case "select":
                  i.multiple = !!h.multiple, g = h.value, g != null ? Se(i, !!h.multiple, g, !1) : h.defaultValue != null && Se(
                    i,
                    !!h.multiple,
                    h.defaultValue,
                    !0
                  );
                  break;
                default:
                  typeof m.onClick == "function" && (i.onclick = xs);
              }
              switch (c) {
                case "button":
                case "input":
                case "select":
                case "textarea":
                  h = !!h.autoFocus;
                  break e;
                case "img":
                  h = !0;
                  break e;
                default:
                  h = !1;
              }
            }
            h && (o.flags |= 4);
          }
          o.ref !== null && (o.flags |= 512, o.flags |= 2097152);
        }
        return Lt(o), null;
      case 6:
        if (i && o.stateNode != null) xx(i, o, i.memoizedProps, h);
        else {
          if (typeof h != "string" && o.stateNode === null) throw Error(r(166));
          if (c = Xi(Ml.current), Xi(qr.current), Ps(o)) {
            if (h = o.stateNode, c = o.memoizedProps, h[Gr] = o, (g = h.nodeValue !== c) && (i = ir, i !== null)) switch (i.tag) {
              case 3:
                gs(h.nodeValue, c, (i.mode & 1) !== 0);
                break;
              case 5:
                i.memoizedProps.suppressHydrationWarning !== !0 && gs(h.nodeValue, c, (i.mode & 1) !== 0);
            }
            g && (o.flags |= 4);
          } else h = (c.nodeType === 9 ? c : c.ownerDocument).createTextNode(h), h[Gr] = o, o.stateNode = h;
        }
        return Lt(o), null;
      case 13:
        if (Xe(nt), h = o.memoizedState, i === null || i.memoizedState !== null && i.memoizedState.dehydrated !== null) {
          if (et && ar !== null && (o.mode & 1) !== 0 && (o.flags & 128) === 0) S0(), qa(), o.flags |= 98560, g = !1;
          else if (g = Ps(o), h !== null && h.dehydrated !== null) {
            if (i === null) {
              if (!g) throw Error(r(318));
              if (g = o.memoizedState, g = g !== null ? g.dehydrated : null, !g) throw Error(r(317));
              g[Gr] = o;
            } else qa(), (o.flags & 128) === 0 && (o.memoizedState = null), o.flags |= 4;
            Lt(o), g = !1;
          } else Dr !== null && (yv(Dr), Dr = null), g = !0;
          if (!g) return o.flags & 65536 ? o : null;
        }
        return (o.flags & 128) !== 0 ? (o.lanes = c, o) : (h = h !== null, h !== (i !== null && i.memoizedState !== null) && h && (o.child.flags |= 8192, (o.mode & 1) !== 0 && (i === null || (nt.current & 1) !== 0 ? pt === 0 && (pt = 3) : bv())), o.updateQueue !== null && (o.flags |= 4), Lt(o), null);
      case 4:
        return Ja(), ov(i, o), i === null && Pl(o.stateNode.containerInfo), Lt(o), null;
      case 10:
        return Dh(o.type._context), Lt(o), null;
      case 17:
        return Xt(o.type) && ws(), Lt(o), null;
      case 19:
        if (Xe(nt), g = o.memoizedState, g === null) return Lt(o), null;
        if (h = (o.flags & 128) !== 0, A = g.rendering, A === null) if (h) Ll(g, !1);
        else {
          if (pt !== 0 || i !== null && (i.flags & 128) !== 0) for (i = o.child; i !== null; ) {
            if (A = Ts(i), A !== null) {
              for (o.flags |= 128, Ll(g, !1), h = A.updateQueue, h !== null && (o.updateQueue = h, o.flags |= 4), o.subtreeFlags = 0, h = c, c = o.child; c !== null; ) g = c, i = h, g.flags &= 14680066, A = g.alternate, A === null ? (g.childLanes = 0, g.lanes = i, g.child = null, g.subtreeFlags = 0, g.memoizedProps = null, g.memoizedState = null, g.updateQueue = null, g.dependencies = null, g.stateNode = null) : (g.childLanes = A.childLanes, g.lanes = A.lanes, g.child = A.child, g.subtreeFlags = 0, g.deletions = null, g.memoizedProps = A.memoizedProps, g.memoizedState = A.memoizedState, g.updateQueue = A.updateQueue, g.type = A.type, i = A.dependencies, g.dependencies = i === null ? null : { lanes: i.lanes, firstContext: i.firstContext }), c = c.sibling;
              return He(nt, nt.current & 1 | 2), o.child;
            }
            i = i.sibling;
          }
          g.tail !== null && ot() > no && (o.flags |= 128, h = !0, Ll(g, !1), o.lanes = 4194304);
        }
        else {
          if (!h) if (i = Ts(A), i !== null) {
            if (o.flags |= 128, h = !0, c = i.updateQueue, c !== null && (o.updateQueue = c, o.flags |= 4), Ll(g, !0), g.tail === null && g.tailMode === "hidden" && !A.alternate && !et) return Lt(o), null;
          } else 2 * ot() - g.renderingStartTime > no && c !== 1073741824 && (o.flags |= 128, h = !0, Ll(g, !1), o.lanes = 4194304);
          g.isBackwards ? (A.sibling = o.child, o.child = A) : (c = g.last, c !== null ? c.sibling = A : o.child = A, g.last = A);
        }
        return g.tail !== null ? (o = g.tail, g.rendering = o, g.tail = o.sibling, g.renderingStartTime = ot(), o.sibling = null, c = nt.current, He(nt, h ? c & 1 | 2 : c & 1), o) : (Lt(o), null);
      case 22:
      case 23:
        return xv(), h = o.memoizedState !== null, i !== null && i.memoizedState !== null !== h && (o.flags |= 8192), h && (o.mode & 1) !== 0 ? (or & 1073741824) !== 0 && (Lt(o), o.subtreeFlags & 6 && (o.flags |= 8192)) : Lt(o), null;
      case 24:
        return null;
      case 25:
        return null;
    }
    throw Error(r(156, o.tag));
  }
  function U2(i, o) {
    switch (Eh(o), o.tag) {
      case 1:
        return Xt(o.type) && ws(), i = o.flags, i & 65536 ? (o.flags = i & -65537 | 128, o) : null;
      case 3:
        return Ja(), Xe(qt), Xe($t), Bh(), i = o.flags, (i & 65536) !== 0 && (i & 128) === 0 ? (o.flags = i & -65537 | 128, o) : null;
      case 5:
        return zh(o), null;
      case 13:
        if (Xe(nt), i = o.memoizedState, i !== null && i.dehydrated !== null) {
          if (o.alternate === null) throw Error(r(340));
          qa();
        }
        return i = o.flags, i & 65536 ? (o.flags = i & -65537 | 128, o) : null;
      case 19:
        return Xe(nt), null;
      case 4:
        return Ja(), null;
      case 10:
        return Dh(o.type._context), null;
      case 22:
      case 23:
        return xv(), null;
      case 24:
        return null;
      default:
        return null;
    }
  }
  var Bs = !1, zt = !1, K2 = typeof WeakSet == "function" ? WeakSet : Set, fe = null;
  function to(i, o) {
    var c = i.ref;
    if (c !== null) if (typeof c == "function") try {
      c(null);
    } catch (h) {
      at(i, o, h);
    }
    else c.current = null;
  }
  function lv(i, o, c) {
    try {
      c();
    } catch (h) {
      at(i, o, h);
    }
  }
  var bx = !1;
  function H2(i, o) {
    if (xh = ls, i = Qg(), fh(i)) {
      if ("selectionStart" in i) var c = { start: i.selectionStart, end: i.selectionEnd };
      else e: {
        c = (c = i.ownerDocument) && c.defaultView || window;
        var h = c.getSelection && c.getSelection();
        if (h && h.rangeCount !== 0) {
          c = h.anchorNode;
          var m = h.anchorOffset, g = h.focusNode;
          h = h.focusOffset;
          try {
            c.nodeType, g.nodeType;
          } catch {
            c = null;
            break e;
          }
          var A = 0, j = -1, D = -1, U = 0, ee = 0, te = i, X = null;
          t: for (; ; ) {
            for (var ue; te !== c || m !== 0 && te.nodeType !== 3 || (j = A + m), te !== g || h !== 0 && te.nodeType !== 3 || (D = A + h), te.nodeType === 3 && (A += te.nodeValue.length), (ue = te.firstChild) !== null; )
              X = te, te = ue;
            for (; ; ) {
              if (te === i) break t;
              if (X === c && ++U === m && (j = A), X === g && ++ee === h && (D = A), (ue = te.nextSibling) !== null) break;
              te = X, X = te.parentNode;
            }
            te = ue;
          }
          c = j === -1 || D === -1 ? null : { start: j, end: D };
        } else c = null;
      }
      c = c || { start: 0, end: 0 };
    } else c = null;
    for (bh = { focusedElem: i, selectionRange: c }, ls = !1, fe = o; fe !== null; ) if (o = fe, i = o.child, (o.subtreeFlags & 1028) !== 0 && i !== null) i.return = o, fe = i;
    else for (; fe !== null; ) {
      o = fe;
      try {
        var he = o.alternate;
        if ((o.flags & 1024) !== 0) switch (o.tag) {
          case 0:
          case 11:
          case 15:
            break;
          case 1:
            if (he !== null) {
              var me = he.memoizedProps, lt = he.memoizedState, L = o.stateNode, N = L.getSnapshotBeforeUpdate(o.elementType === o.type ? me : Nr(o.type, me), lt);
              L.__reactInternalSnapshotBeforeUpdate = N;
            }
            break;
          case 3:
            var z = o.stateNode.containerInfo;
            z.nodeType === 1 ? z.textContent = "" : z.nodeType === 9 && z.documentElement && z.removeChild(z.documentElement);
            break;
          case 5:
          case 6:
          case 4:
          case 17:
            break;
          default:
            throw Error(r(163));
        }
      } catch (ne) {
        at(o, o.return, ne);
      }
      if (i = o.sibling, i !== null) {
        i.return = o.return, fe = i;
        break;
      }
      fe = o.return;
    }
    return he = bx, bx = !1, he;
  }
  function zl(i, o, c) {
    var h = o.updateQueue;
    if (h = h !== null ? h.lastEffect : null, h !== null) {
      var m = h = h.next;
      do {
        if ((m.tag & i) === i) {
          var g = m.destroy;
          m.destroy = void 0, g !== void 0 && lv(o, c, g);
        }
        m = m.next;
      } while (m !== h);
    }
  }
  function Ws(i, o) {
    if (o = o.updateQueue, o = o !== null ? o.lastEffect : null, o !== null) {
      var c = o = o.next;
      do {
        if ((c.tag & i) === i) {
          var h = c.create;
          c.destroy = h();
        }
        c = c.next;
      } while (c !== o);
    }
  }
  function uv(i) {
    var o = i.ref;
    if (o !== null) {
      var c = i.stateNode;
      switch (i.tag) {
        case 5:
          i = c;
          break;
        default:
          i = c;
      }
      typeof o == "function" ? o(i) : o.current = i;
    }
  }
  function wx(i) {
    var o = i.alternate;
    o !== null && (i.alternate = null, wx(o)), i.child = null, i.deletions = null, i.sibling = null, i.tag === 5 && (o = i.stateNode, o !== null && (delete o[Gr], delete o[El], delete o[Ah], delete o[O2], delete o[E2])), i.stateNode = null, i.return = null, i.dependencies = null, i.memoizedProps = null, i.memoizedState = null, i.pendingProps = null, i.stateNode = null, i.updateQueue = null;
  }
  function Sx(i) {
    return i.tag === 5 || i.tag === 3 || i.tag === 4;
  }
  function kx(i) {
    e: for (; ; ) {
      for (; i.sibling === null; ) {
        if (i.return === null || Sx(i.return)) return null;
        i = i.return;
      }
      for (i.sibling.return = i.return, i = i.sibling; i.tag !== 5 && i.tag !== 6 && i.tag !== 18; ) {
        if (i.flags & 2 || i.child === null || i.tag === 4) continue e;
        i.child.return = i, i = i.child;
      }
      if (!(i.flags & 2)) return i.stateNode;
    }
  }
  function sv(i, o, c) {
    var h = i.tag;
    if (h === 5 || h === 6) i = i.stateNode, o ? c.nodeType === 8 ? c.parentNode.insertBefore(i, o) : c.insertBefore(i, o) : (c.nodeType === 8 ? (o = c.parentNode, o.insertBefore(i, c)) : (o = c, o.appendChild(i)), c = c._reactRootContainer, c != null || o.onclick !== null || (o.onclick = xs));
    else if (h !== 4 && (i = i.child, i !== null)) for (sv(i, o, c), i = i.sibling; i !== null; ) sv(i, o, c), i = i.sibling;
  }
  function cv(i, o, c) {
    var h = i.tag;
    if (h === 5 || h === 6) i = i.stateNode, o ? c.insertBefore(i, o) : c.appendChild(i);
    else if (h !== 4 && (i = i.child, i !== null)) for (cv(i, o, c), i = i.sibling; i !== null; ) cv(i, o, c), i = i.sibling;
  }
  var jt = null, $r = !1;
  function di(i, o, c) {
    for (c = c.child; c !== null; ) Ax(i, o, c), c = c.sibling;
  }
  function Ax(i, o, c) {
    if (Yr && typeof Yr.onCommitFiberUnmount == "function") try {
      Yr.onCommitFiberUnmount(ts, c);
    } catch {
    }
    switch (c.tag) {
      case 5:
        zt || to(c, o);
      case 6:
        var h = jt, m = $r;
        jt = null, di(i, o, c), jt = h, $r = m, jt !== null && ($r ? (i = jt, c = c.stateNode, i.nodeType === 8 ? i.parentNode.removeChild(c) : i.removeChild(c)) : jt.removeChild(c.stateNode));
        break;
      case 18:
        jt !== null && ($r ? (i = jt, c = c.stateNode, i.nodeType === 8 ? kh(i.parentNode, c) : i.nodeType === 1 && kh(i, c), yl(i)) : kh(jt, c.stateNode));
        break;
      case 4:
        h = jt, m = $r, jt = c.stateNode.containerInfo, $r = !0, di(i, o, c), jt = h, $r = m;
        break;
      case 0:
      case 11:
      case 14:
      case 15:
        if (!zt && (h = c.updateQueue, h !== null && (h = h.lastEffect, h !== null))) {
          m = h = h.next;
          do {
            var g = m, A = g.destroy;
            g = g.tag, A !== void 0 && ((g & 2) !== 0 || (g & 4) !== 0) && lv(c, o, A), m = m.next;
          } while (m !== h);
        }
        di(i, o, c);
        break;
      case 1:
        if (!zt && (to(c, o), h = c.stateNode, typeof h.componentWillUnmount == "function")) try {
          h.props = c.memoizedProps, h.state = c.memoizedState, h.componentWillUnmount();
        } catch (j) {
          at(c, o, j);
        }
        di(i, o, c);
        break;
      case 21:
        di(i, o, c);
        break;
      case 22:
        c.mode & 1 ? (zt = (h = zt) || c.memoizedState !== null, di(i, o, c), zt = h) : di(i, o, c);
        break;
      default:
        di(i, o, c);
    }
  }
  function _x(i) {
    var o = i.updateQueue;
    if (o !== null) {
      i.updateQueue = null;
      var c = i.stateNode;
      c === null && (c = i.stateNode = new K2()), o.forEach(function(h) {
        var m = ej.bind(null, i, h);
        c.has(h) || (c.add(h), h.then(m, m));
      });
    }
  }
  function Rr(i, o) {
    var c = o.deletions;
    if (c !== null) for (var h = 0; h < c.length; h++) {
      var m = c[h];
      try {
        var g = i, A = o, j = A;
        e: for (; j !== null; ) {
          switch (j.tag) {
            case 5:
              jt = j.stateNode, $r = !1;
              break e;
            case 3:
              jt = j.stateNode.containerInfo, $r = !0;
              break e;
            case 4:
              jt = j.stateNode.containerInfo, $r = !0;
              break e;
          }
          j = j.return;
        }
        if (jt === null) throw Error(r(160));
        Ax(g, A, m), jt = null, $r = !1;
        var D = m.alternate;
        D !== null && (D.return = null), m.return = null;
      } catch (U) {
        at(m, o, U);
      }
    }
    if (o.subtreeFlags & 12854) for (o = o.child; o !== null; ) Px(o, i), o = o.sibling;
  }
  function Px(i, o) {
    var c = i.alternate, h = i.flags;
    switch (i.tag) {
      case 0:
      case 11:
      case 14:
      case 15:
        if (Rr(o, i), Zr(i), h & 4) {
          try {
            zl(3, i, i.return), Ws(3, i);
          } catch (me) {
            at(i, i.return, me);
          }
          try {
            zl(5, i, i.return);
          } catch (me) {
            at(i, i.return, me);
          }
        }
        break;
      case 1:
        Rr(o, i), Zr(i), h & 512 && c !== null && to(c, c.return);
        break;
      case 5:
        if (Rr(o, i), Zr(i), h & 512 && c !== null && to(c, c.return), i.flags & 32) {
          var m = i.stateNode;
          try {
            Pn(m, "");
          } catch (me) {
            at(i, i.return, me);
          }
        }
        if (h & 4 && (m = i.stateNode, m != null)) {
          var g = i.memoizedProps, A = c !== null ? c.memoizedProps : g, j = i.type, D = i.updateQueue;
          if (i.updateQueue = null, D !== null) try {
            j === "input" && g.type === "radio" && g.name != null && Ge(m, g), $a(j, A);
            var U = $a(j, g);
            for (A = 0; A < D.length; A += 2) {
              var ee = D[A], te = D[A + 1];
              ee === "style" ? Xu(m, te) : ee === "dangerouslySetInnerHTML" ? Da(m, te) : ee === "children" ? Pn(m, te) : E(m, ee, te, U);
            }
            switch (j) {
              case "input":
                Ke(m, g);
                break;
              case "textarea":
                Ma(m, g);
                break;
              case "select":
                var X = m._wrapperState.wasMultiple;
                m._wrapperState.wasMultiple = !!g.multiple;
                var ue = g.value;
                ue != null ? Se(m, !!g.multiple, ue, !1) : X !== !!g.multiple && (g.defaultValue != null ? Se(
                  m,
                  !!g.multiple,
                  g.defaultValue,
                  !0
                ) : Se(m, !!g.multiple, g.multiple ? [] : "", !1));
            }
            m[El] = g;
          } catch (me) {
            at(i, i.return, me);
          }
        }
        break;
      case 6:
        if (Rr(o, i), Zr(i), h & 4) {
          if (i.stateNode === null) throw Error(r(162));
          m = i.stateNode, g = i.memoizedProps;
          try {
            m.nodeValue = g;
          } catch (me) {
            at(i, i.return, me);
          }
        }
        break;
      case 3:
        if (Rr(o, i), Zr(i), h & 4 && c !== null && c.memoizedState.isDehydrated) try {
          yl(o.containerInfo);
        } catch (me) {
          at(i, i.return, me);
        }
        break;
      case 4:
        Rr(o, i), Zr(i);
        break;
      case 13:
        Rr(o, i), Zr(i), m = i.child, m.flags & 8192 && (g = m.memoizedState !== null, m.stateNode.isHidden = g, !g || m.alternate !== null && m.alternate.memoizedState !== null || (hv = ot())), h & 4 && _x(i);
        break;
      case 22:
        if (ee = c !== null && c.memoizedState !== null, i.mode & 1 ? (zt = (U = zt) || ee, Rr(o, i), zt = U) : Rr(o, i), Zr(i), h & 8192) {
          if (U = i.memoizedState !== null, (i.stateNode.isHidden = U) && !ee && (i.mode & 1) !== 0) for (fe = i, ee = i.child; ee !== null; ) {
            for (te = fe = ee; fe !== null; ) {
              switch (X = fe, ue = X.child, X.tag) {
                case 0:
                case 11:
                case 14:
                case 15:
                  zl(4, X, X.return);
                  break;
                case 1:
                  to(X, X.return);
                  var he = X.stateNode;
                  if (typeof he.componentWillUnmount == "function") {
                    h = X, c = X.return;
                    try {
                      o = h, he.props = o.memoizedProps, he.state = o.memoizedState, he.componentWillUnmount();
                    } catch (me) {
                      at(h, c, me);
                    }
                  }
                  break;
                case 5:
                  to(X, X.return);
                  break;
                case 22:
                  if (X.memoizedState !== null) {
                    Cx(te);
                    continue;
                  }
              }
              ue !== null ? (ue.return = X, fe = ue) : Cx(te);
            }
            ee = ee.sibling;
          }
          e: for (ee = null, te = i; ; ) {
            if (te.tag === 5) {
              if (ee === null) {
                ee = te;
                try {
                  m = te.stateNode, U ? (g = m.style, typeof g.setProperty == "function" ? g.setProperty("display", "none", "important") : g.display = "none") : (j = te.stateNode, D = te.memoizedProps.style, A = D != null && D.hasOwnProperty("display") ? D.display : null, j.style.display = qu("display", A));
                } catch (me) {
                  at(i, i.return, me);
                }
              }
            } else if (te.tag === 6) {
              if (ee === null) try {
                te.stateNode.nodeValue = U ? "" : te.memoizedProps;
              } catch (me) {
                at(i, i.return, me);
              }
            } else if ((te.tag !== 22 && te.tag !== 23 || te.memoizedState === null || te === i) && te.child !== null) {
              te.child.return = te, te = te.child;
              continue;
            }
            if (te === i) break e;
            for (; te.sibling === null; ) {
              if (te.return === null || te.return === i) break e;
              ee === te && (ee = null), te = te.return;
            }
            ee === te && (ee = null), te.sibling.return = te.return, te = te.sibling;
          }
        }
        break;
      case 19:
        Rr(o, i), Zr(i), h & 4 && _x(i);
        break;
      case 21:
        break;
      default:
        Rr(
          o,
          i
        ), Zr(i);
    }
  }
  function Zr(i) {
    var o = i.flags;
    if (o & 2) {
      try {
        e: {
          for (var c = i.return; c !== null; ) {
            if (Sx(c)) {
              var h = c;
              break e;
            }
            c = c.return;
          }
          throw Error(r(160));
        }
        switch (h.tag) {
          case 5:
            var m = h.stateNode;
            h.flags & 32 && (Pn(m, ""), h.flags &= -33);
            var g = kx(i);
            cv(i, g, m);
            break;
          case 3:
          case 4:
            var A = h.stateNode.containerInfo, j = kx(i);
            sv(i, j, A);
            break;
          default:
            throw Error(r(161));
        }
      } catch (D) {
        at(i, i.return, D);
      }
      i.flags &= -3;
    }
    o & 4096 && (i.flags &= -4097);
  }
  function V2(i, o, c) {
    fe = i, Ox(i);
  }
  function Ox(i, o, c) {
    for (var h = (i.mode & 1) !== 0; fe !== null; ) {
      var m = fe, g = m.child;
      if (m.tag === 22 && h) {
        var A = m.memoizedState !== null || Bs;
        if (!A) {
          var j = m.alternate, D = j !== null && j.memoizedState !== null || zt;
          j = Bs;
          var U = zt;
          if (Bs = A, (zt = D) && !U) for (fe = m; fe !== null; ) A = fe, D = A.child, A.tag === 22 && A.memoizedState !== null ? Ix(m) : D !== null ? (D.return = A, fe = D) : Ix(m);
          for (; g !== null; ) fe = g, Ox(g), g = g.sibling;
          fe = m, Bs = j, zt = U;
        }
        Ex(i);
      } else (m.subtreeFlags & 8772) !== 0 && g !== null ? (g.return = m, fe = g) : Ex(i);
    }
  }
  function Ex(i) {
    for (; fe !== null; ) {
      var o = fe;
      if ((o.flags & 8772) !== 0) {
        var c = o.alternate;
        try {
          if ((o.flags & 8772) !== 0) switch (o.tag) {
            case 0:
            case 11:
            case 15:
              zt || Ws(5, o);
              break;
            case 1:
              var h = o.stateNode;
              if (o.flags & 4 && !zt) if (c === null) h.componentDidMount();
              else {
                var m = o.elementType === o.type ? c.memoizedProps : Nr(o.type, c.memoizedProps);
                h.componentDidUpdate(m, c.memoizedState, h.__reactInternalSnapshotBeforeUpdate);
              }
              var g = o.updateQueue;
              g !== null && C0(o, g, h);
              break;
            case 3:
              var A = o.updateQueue;
              if (A !== null) {
                if (c = null, o.child !== null) switch (o.child.tag) {
                  case 5:
                    c = o.child.stateNode;
                    break;
                  case 1:
                    c = o.child.stateNode;
                }
                C0(o, A, c);
              }
              break;
            case 5:
              var j = o.stateNode;
              if (c === null && o.flags & 4) {
                c = j;
                var D = o.memoizedProps;
                switch (o.type) {
                  case "button":
                  case "input":
                  case "select":
                  case "textarea":
                    D.autoFocus && c.focus();
                    break;
                  case "img":
                    D.src && (c.src = D.src);
                }
              }
              break;
            case 6:
              break;
            case 4:
              break;
            case 12:
              break;
            case 13:
              if (o.memoizedState === null) {
                var U = o.alternate;
                if (U !== null) {
                  var ee = U.memoizedState;
                  if (ee !== null) {
                    var te = ee.dehydrated;
                    te !== null && yl(te);
                  }
                }
              }
              break;
            case 19:
            case 17:
            case 21:
            case 22:
            case 23:
            case 25:
              break;
            default:
              throw Error(r(163));
          }
          zt || o.flags & 512 && uv(o);
        } catch (X) {
          at(o, o.return, X);
        }
      }
      if (o === i) {
        fe = null;
        break;
      }
      if (c = o.sibling, c !== null) {
        c.return = o.return, fe = c;
        break;
      }
      fe = o.return;
    }
  }
  function Cx(i) {
    for (; fe !== null; ) {
      var o = fe;
      if (o === i) {
        fe = null;
        break;
      }
      var c = o.sibling;
      if (c !== null) {
        c.return = o.return, fe = c;
        break;
      }
      fe = o.return;
    }
  }
  function Ix(i) {
    for (; fe !== null; ) {
      var o = fe;
      try {
        switch (o.tag) {
          case 0:
          case 11:
          case 15:
            var c = o.return;
            try {
              Ws(4, o);
            } catch (D) {
              at(o, c, D);
            }
            break;
          case 1:
            var h = o.stateNode;
            if (typeof h.componentDidMount == "function") {
              var m = o.return;
              try {
                h.componentDidMount();
              } catch (D) {
                at(o, m, D);
              }
            }
            var g = o.return;
            try {
              uv(o);
            } catch (D) {
              at(o, g, D);
            }
            break;
          case 5:
            var A = o.return;
            try {
              uv(o);
            } catch (D) {
              at(o, A, D);
            }
        }
      } catch (D) {
        at(o, o.return, D);
      }
      if (o === i) {
        fe = null;
        break;
      }
      var j = o.sibling;
      if (j !== null) {
        j.return = o.return, fe = j;
        break;
      }
      fe = o.return;
    }
  }
  var Y2 = Math.ceil, Us = P.ReactCurrentDispatcher, fv = P.ReactCurrentOwner, gr = P.ReactCurrentBatchConfig, Te = 0, St = null, st = null, Tt = 0, or = 0, ro = li(0), pt = 0, Fl = null, Qi = 0, Ks = 0, dv = 0, Bl = null, Qt = null, hv = 0, no = 1 / 0, Nn = null, Hs = !1, vv = null, hi = null, Vs = !1, vi = null, Ys = 0, Wl = 0, pv = null, Gs = -1, qs = 0;
  function Vt() {
    return (Te & 6) !== 0 ? ot() : Gs !== -1 ? Gs : Gs = ot();
  }
  function pi(i) {
    return (i.mode & 1) === 0 ? 1 : (Te & 2) !== 0 && Tt !== 0 ? Tt & -Tt : I2.transition !== null ? (qs === 0 && (qs = kg()), qs) : (i = ze, i !== 0 || (i = window.event, i = i === void 0 ? 16 : Tg(i.type)), i);
  }
  function Lr(i, o, c, h) {
    if (50 < Wl) throw Wl = 0, pv = null, Error(r(185));
    dl(i, c, h), ((Te & 2) === 0 || i !== St) && (i === St && ((Te & 2) === 0 && (Ks |= c), pt === 4 && mi(i, Tt)), Jt(i, h), c === 1 && Te === 0 && (o.mode & 1) === 0 && (no = ot() + 500, ks && si()));
  }
  function Jt(i, o) {
    var c = i.callbackNode;
    II(i, o);
    var h = is(i, i === St ? Tt : 0);
    if (h === 0) c !== null && bg(c), i.callbackNode = null, i.callbackPriority = 0;
    else if (o = h & -h, i.callbackPriority !== o) {
      if (c != null && bg(c), o === 1) i.tag === 0 ? C2(Tx.bind(null, i)) : y0(Tx.bind(null, i)), _2(function() {
        (Te & 6) === 0 && si();
      }), c = null;
      else {
        switch (Ag(h)) {
          case 1:
            c = Gd;
            break;
          case 4:
            c = wg;
            break;
          case 16:
            c = es;
            break;
          case 536870912:
            c = Sg;
            break;
          default:
            c = es;
        }
        c = Fx(c, jx.bind(null, i));
      }
      i.callbackPriority = o, i.callbackNode = c;
    }
  }
  function jx(i, o) {
    if (Gs = -1, qs = 0, (Te & 6) !== 0) throw Error(r(327));
    var c = i.callbackNode;
    if (io() && i.callbackNode !== c) return null;
    var h = is(i, i === St ? Tt : 0);
    if (h === 0) return null;
    if ((h & 30) !== 0 || (h & i.expiredLanes) !== 0 || o) o = Xs(i, h);
    else {
      o = h;
      var m = Te;
      Te |= 2;
      var g = Dx();
      (St !== i || Tt !== o) && (Nn = null, no = ot() + 500, ea(i, o));
      do
        try {
          X2();
          break;
        } catch (j) {
          Mx(i, j);
        }
      while (!0);
      Mh(), Us.current = g, Te = m, st !== null ? o = 0 : (St = null, Tt = 0, o = pt);
    }
    if (o !== 0) {
      if (o === 2 && (m = qd(i), m !== 0 && (h = m, o = mv(i, m))), o === 1) throw c = Fl, ea(i, 0), mi(i, h), Jt(i, ot()), c;
      if (o === 6) mi(i, h);
      else {
        if (m = i.current.alternate, (h & 30) === 0 && !G2(m) && (o = Xs(i, h), o === 2 && (g = qd(i), g !== 0 && (h = g, o = mv(i, g))), o === 1)) throw c = Fl, ea(i, 0), mi(i, h), Jt(i, ot()), c;
        switch (i.finishedWork = m, i.finishedLanes = h, o) {
          case 0:
          case 1:
            throw Error(r(345));
          case 2:
            ta(i, Qt, Nn);
            break;
          case 3:
            if (mi(i, h), (h & 130023424) === h && (o = hv + 500 - ot(), 10 < o)) {
              if (is(i, 0) !== 0) break;
              if (m = i.suspendedLanes, (m & h) !== h) {
                Vt(), i.pingedLanes |= i.suspendedLanes & m;
                break;
              }
              i.timeoutHandle = Sh(ta.bind(null, i, Qt, Nn), o);
              break;
            }
            ta(i, Qt, Nn);
            break;
          case 4:
            if (mi(i, h), (h & 4194240) === h) break;
            for (o = i.eventTimes, m = -1; 0 < h; ) {
              var A = 31 - Tr(h);
              g = 1 << A, A = o[A], A > m && (m = A), h &= ~g;
            }
            if (h = m, h = ot() - h, h = (120 > h ? 120 : 480 > h ? 480 : 1080 > h ? 1080 : 1920 > h ? 1920 : 3e3 > h ? 3e3 : 4320 > h ? 4320 : 1960 * Y2(h / 1960)) - h, 10 < h) {
              i.timeoutHandle = Sh(ta.bind(null, i, Qt, Nn), h);
              break;
            }
            ta(i, Qt, Nn);
            break;
          case 5:
            ta(i, Qt, Nn);
            break;
          default:
            throw Error(r(329));
        }
      }
    }
    return Jt(i, ot()), i.callbackNode === c ? jx.bind(null, i) : null;
  }
  function mv(i, o) {
    var c = Bl;
    return i.current.memoizedState.isDehydrated && (ea(i, o).flags |= 256), i = Xs(i, o), i !== 2 && (o = Qt, Qt = c, o !== null && yv(o)), i;
  }
  function yv(i) {
    Qt === null ? Qt = i : Qt.push.apply(Qt, i);
  }
  function G2(i) {
    for (var o = i; ; ) {
      if (o.flags & 16384) {
        var c = o.updateQueue;
        if (c !== null && (c = c.stores, c !== null)) for (var h = 0; h < c.length; h++) {
          var m = c[h], g = m.getSnapshot;
          m = m.value;
          try {
            if (!Mr(g(), m)) return !1;
          } catch {
            return !1;
          }
        }
      }
      if (c = o.child, o.subtreeFlags & 16384 && c !== null) c.return = o, o = c;
      else {
        if (o === i) break;
        for (; o.sibling === null; ) {
          if (o.return === null || o.return === i) return !0;
          o = o.return;
        }
        o.sibling.return = o.return, o = o.sibling;
      }
    }
    return !0;
  }
  function mi(i, o) {
    for (o &= ~dv, o &= ~Ks, i.suspendedLanes |= o, i.pingedLanes &= ~o, i = i.expirationTimes; 0 < o; ) {
      var c = 31 - Tr(o), h = 1 << c;
      i[c] = -1, o &= ~h;
    }
  }
  function Tx(i) {
    if ((Te & 6) !== 0) throw Error(r(327));
    io();
    var o = is(i, 0);
    if ((o & 1) === 0) return Jt(i, ot()), null;
    var c = Xs(i, o);
    if (i.tag !== 0 && c === 2) {
      var h = qd(i);
      h !== 0 && (o = h, c = mv(i, h));
    }
    if (c === 1) throw c = Fl, ea(i, 0), mi(i, o), Jt(i, ot()), c;
    if (c === 6) throw Error(r(345));
    return i.finishedWork = i.current.alternate, i.finishedLanes = o, ta(i, Qt, Nn), Jt(i, ot()), null;
  }
  function gv(i, o) {
    var c = Te;
    Te |= 1;
    try {
      return i(o);
    } finally {
      Te = c, Te === 0 && (no = ot() + 500, ks && si());
    }
  }
  function Ji(i) {
    vi !== null && vi.tag === 0 && (Te & 6) === 0 && io();
    var o = Te;
    Te |= 1;
    var c = gr.transition, h = ze;
    try {
      if (gr.transition = null, ze = 1, i) return i();
    } finally {
      ze = h, gr.transition = c, Te = o, (Te & 6) === 0 && si();
    }
  }
  function xv() {
    or = ro.current, Xe(ro);
  }
  function ea(i, o) {
    i.finishedWork = null, i.finishedLanes = 0;
    var c = i.timeoutHandle;
    if (c !== -1 && (i.timeoutHandle = -1, A2(c)), st !== null) for (c = st.return; c !== null; ) {
      var h = c;
      switch (Eh(h), h.tag) {
        case 1:
          h = h.type.childContextTypes, h != null && ws();
          break;
        case 3:
          Ja(), Xe(qt), Xe($t), Bh();
          break;
        case 5:
          zh(h);
          break;
        case 4:
          Ja();
          break;
        case 13:
          Xe(nt);
          break;
        case 19:
          Xe(nt);
          break;
        case 10:
          Dh(h.type._context);
          break;
        case 22:
        case 23:
          xv();
      }
      c = c.return;
    }
    if (St = i, st = i = yi(i.current, null), Tt = or = o, pt = 0, Fl = null, dv = Ks = Qi = 0, Qt = Bl = null, qi !== null) {
      for (o = 0; o < qi.length; o++) if (c = qi[o], h = c.interleaved, h !== null) {
        c.interleaved = null;
        var m = h.next, g = c.pending;
        if (g !== null) {
          var A = g.next;
          g.next = m, h.next = A;
        }
        c.pending = h;
      }
      qi = null;
    }
    return i;
  }
  function Mx(i, o) {
    do {
      var c = st;
      try {
        if (Mh(), Ms.current = Rs, Ds) {
          for (var h = it.memoizedState; h !== null; ) {
            var m = h.queue;
            m !== null && (m.pending = null), h = h.next;
          }
          Ds = !1;
        }
        if (Zi = 0, wt = vt = it = null, Dl = !1, Nl = 0, fv.current = null, c === null || c.return === null) {
          pt = 1, Fl = o, st = null;
          break;
        }
        e: {
          var g = i, A = c.return, j = c, D = o;
          if (o = Tt, j.flags |= 32768, D !== null && typeof D == "object" && typeof D.then == "function") {
            var U = D, ee = j, te = ee.tag;
            if ((ee.mode & 1) === 0 && (te === 0 || te === 11 || te === 15)) {
              var X = ee.alternate;
              X ? (ee.updateQueue = X.updateQueue, ee.memoizedState = X.memoizedState, ee.lanes = X.lanes) : (ee.updateQueue = null, ee.memoizedState = null);
            }
            var ue = ix(A);
            if (ue !== null) {
              ue.flags &= -257, ax(ue, A, j, g, o), ue.mode & 1 && nx(g, U, o), o = ue, D = U;
              var he = o.updateQueue;
              if (he === null) {
                var me = /* @__PURE__ */ new Set();
                me.add(D), o.updateQueue = me;
              } else he.add(D);
              break e;
            } else {
              if ((o & 1) === 0) {
                nx(g, U, o), bv();
                break e;
              }
              D = Error(r(426));
            }
          } else if (et && j.mode & 1) {
            var lt = ix(A);
            if (lt !== null) {
              (lt.flags & 65536) === 0 && (lt.flags |= 256), ax(lt, A, j, g, o), jh(eo(D, j));
              break e;
            }
          }
          g = D = eo(D, j), pt !== 4 && (pt = 2), Bl === null ? Bl = [g] : Bl.push(g), g = A;
          do {
            switch (g.tag) {
              case 3:
                g.flags |= 65536, o &= -o, g.lanes |= o;
                var L = tx(g, D, o);
                E0(g, L);
                break e;
              case 1:
                j = D;
                var N = g.type, z = g.stateNode;
                if ((g.flags & 128) === 0 && (typeof N.getDerivedStateFromError == "function" || z !== null && typeof z.componentDidCatch == "function" && (hi === null || !hi.has(z)))) {
                  g.flags |= 65536, o &= -o, g.lanes |= o;
                  var ne = rx(g, j, o);
                  E0(g, ne);
                  break e;
                }
            }
            g = g.return;
          } while (g !== null);
        }
        $x(c);
      } catch (ye) {
        o = ye, st === c && c !== null && (st = c = c.return);
        continue;
      }
      break;
    } while (!0);
  }
  function Dx() {
    var i = Us.current;
    return Us.current = Rs, i === null ? Rs : i;
  }
  function bv() {
    (pt === 0 || pt === 3 || pt === 2) && (pt = 4), St === null || (Qi & 268435455) === 0 && (Ks & 268435455) === 0 || mi(St, Tt);
  }
  function Xs(i, o) {
    var c = Te;
    Te |= 2;
    var h = Dx();
    (St !== i || Tt !== o) && (Nn = null, ea(i, o));
    do
      try {
        q2();
        break;
      } catch (m) {
        Mx(i, m);
      }
    while (!0);
    if (Mh(), Te = c, Us.current = h, st !== null) throw Error(r(261));
    return St = null, Tt = 0, pt;
  }
  function q2() {
    for (; st !== null; ) Nx(st);
  }
  function X2() {
    for (; st !== null && !wI(); ) Nx(st);
  }
  function Nx(i) {
    var o = zx(i.alternate, i, or);
    i.memoizedProps = i.pendingProps, o === null ? $x(i) : st = o, fv.current = null;
  }
  function $x(i) {
    var o = i;
    do {
      var c = o.alternate;
      if (i = o.return, (o.flags & 32768) === 0) {
        if (c = W2(c, o, or), c !== null) {
          st = c;
          return;
        }
      } else {
        if (c = U2(c, o), c !== null) {
          c.flags &= 32767, st = c;
          return;
        }
        if (i !== null) i.flags |= 32768, i.subtreeFlags = 0, i.deletions = null;
        else {
          pt = 6, st = null;
          return;
        }
      }
      if (o = o.sibling, o !== null) {
        st = o;
        return;
      }
      st = o = i;
    } while (o !== null);
    pt === 0 && (pt = 5);
  }
  function ta(i, o, c) {
    var h = ze, m = gr.transition;
    try {
      gr.transition = null, ze = 1, Z2(i, o, c, h);
    } finally {
      gr.transition = m, ze = h;
    }
    return null;
  }
  function Z2(i, o, c, h) {
    do
      io();
    while (vi !== null);
    if ((Te & 6) !== 0) throw Error(r(327));
    c = i.finishedWork;
    var m = i.finishedLanes;
    if (c === null) return null;
    if (i.finishedWork = null, i.finishedLanes = 0, c === i.current) throw Error(r(177));
    i.callbackNode = null, i.callbackPriority = 0;
    var g = c.lanes | c.childLanes;
    if (jI(i, g), i === St && (st = St = null, Tt = 0), (c.subtreeFlags & 2064) === 0 && (c.flags & 2064) === 0 || Vs || (Vs = !0, Fx(es, function() {
      return io(), null;
    })), g = (c.flags & 15990) !== 0, (c.subtreeFlags & 15990) !== 0 || g) {
      g = gr.transition, gr.transition = null;
      var A = ze;
      ze = 1;
      var j = Te;
      Te |= 4, fv.current = null, H2(i, c), Px(c, i), y2(bh), ls = !!xh, bh = xh = null, i.current = c, V2(c), SI(), Te = j, ze = A, gr.transition = g;
    } else i.current = c;
    if (Vs && (Vs = !1, vi = i, Ys = m), g = i.pendingLanes, g === 0 && (hi = null), _I(c.stateNode), Jt(i, ot()), o !== null) for (h = i.onRecoverableError, c = 0; c < o.length; c++) m = o[c], h(m.value, { componentStack: m.stack, digest: m.digest });
    if (Hs) throw Hs = !1, i = vv, vv = null, i;
    return (Ys & 1) !== 0 && i.tag !== 0 && io(), g = i.pendingLanes, (g & 1) !== 0 ? i === pv ? Wl++ : (Wl = 0, pv = i) : Wl = 0, si(), null;
  }
  function io() {
    if (vi !== null) {
      var i = Ag(Ys), o = gr.transition, c = ze;
      try {
        if (gr.transition = null, ze = 16 > i ? 16 : i, vi === null) var h = !1;
        else {
          if (i = vi, vi = null, Ys = 0, (Te & 6) !== 0) throw Error(r(331));
          var m = Te;
          for (Te |= 4, fe = i.current; fe !== null; ) {
            var g = fe, A = g.child;
            if ((fe.flags & 16) !== 0) {
              var j = g.deletions;
              if (j !== null) {
                for (var D = 0; D < j.length; D++) {
                  var U = j[D];
                  for (fe = U; fe !== null; ) {
                    var ee = fe;
                    switch (ee.tag) {
                      case 0:
                      case 11:
                      case 15:
                        zl(8, ee, g);
                    }
                    var te = ee.child;
                    if (te !== null) te.return = ee, fe = te;
                    else for (; fe !== null; ) {
                      ee = fe;
                      var X = ee.sibling, ue = ee.return;
                      if (wx(ee), ee === U) {
                        fe = null;
                        break;
                      }
                      if (X !== null) {
                        X.return = ue, fe = X;
                        break;
                      }
                      fe = ue;
                    }
                  }
                }
                var he = g.alternate;
                if (he !== null) {
                  var me = he.child;
                  if (me !== null) {
                    he.child = null;
                    do {
                      var lt = me.sibling;
                      me.sibling = null, me = lt;
                    } while (me !== null);
                  }
                }
                fe = g;
              }
            }
            if ((g.subtreeFlags & 2064) !== 0 && A !== null) A.return = g, fe = A;
            else e: for (; fe !== null; ) {
              if (g = fe, (g.flags & 2048) !== 0) switch (g.tag) {
                case 0:
                case 11:
                case 15:
                  zl(9, g, g.return);
              }
              var L = g.sibling;
              if (L !== null) {
                L.return = g.return, fe = L;
                break e;
              }
              fe = g.return;
            }
          }
          var N = i.current;
          for (fe = N; fe !== null; ) {
            A = fe;
            var z = A.child;
            if ((A.subtreeFlags & 2064) !== 0 && z !== null) z.return = A, fe = z;
            else e: for (A = N; fe !== null; ) {
              if (j = fe, (j.flags & 2048) !== 0) try {
                switch (j.tag) {
                  case 0:
                  case 11:
                  case 15:
                    Ws(9, j);
                }
              } catch (ye) {
                at(j, j.return, ye);
              }
              if (j === A) {
                fe = null;
                break e;
              }
              var ne = j.sibling;
              if (ne !== null) {
                ne.return = j.return, fe = ne;
                break e;
              }
              fe = j.return;
            }
          }
          if (Te = m, si(), Yr && typeof Yr.onPostCommitFiberRoot == "function") try {
            Yr.onPostCommitFiberRoot(ts, i);
          } catch {
          }
          h = !0;
        }
        return h;
      } finally {
        ze = c, gr.transition = o;
      }
    }
    return !1;
  }
  function Rx(i, o, c) {
    o = eo(c, o), o = tx(i, o, 1), i = fi(i, o, 1), o = Vt(), i !== null && (dl(i, 1, o), Jt(i, o));
  }
  function at(i, o, c) {
    if (i.tag === 3) Rx(i, i, c);
    else for (; o !== null; ) {
      if (o.tag === 3) {
        Rx(o, i, c);
        break;
      } else if (o.tag === 1) {
        var h = o.stateNode;
        if (typeof o.type.getDerivedStateFromError == "function" || typeof h.componentDidCatch == "function" && (hi === null || !hi.has(h))) {
          i = eo(c, i), i = rx(o, i, 1), o = fi(o, i, 1), i = Vt(), o !== null && (dl(o, 1, i), Jt(o, i));
          break;
        }
      }
      o = o.return;
    }
  }
  function Q2(i, o, c) {
    var h = i.pingCache;
    h !== null && h.delete(o), o = Vt(), i.pingedLanes |= i.suspendedLanes & c, St === i && (Tt & c) === c && (pt === 4 || pt === 3 && (Tt & 130023424) === Tt && 500 > ot() - hv ? ea(i, 0) : dv |= c), Jt(i, o);
  }
  function Lx(i, o) {
    o === 0 && ((i.mode & 1) === 0 ? o = 1 : (o = ns, ns <<= 1, (ns & 130023424) === 0 && (ns = 4194304)));
    var c = Vt();
    i = Tn(i, o), i !== null && (dl(i, o, c), Jt(i, c));
  }
  function J2(i) {
    var o = i.memoizedState, c = 0;
    o !== null && (c = o.retryLane), Lx(i, c);
  }
  function ej(i, o) {
    var c = 0;
    switch (i.tag) {
      case 13:
        var h = i.stateNode, m = i.memoizedState;
        m !== null && (c = m.retryLane);
        break;
      case 19:
        h = i.stateNode;
        break;
      default:
        throw Error(r(314));
    }
    h !== null && h.delete(o), Lx(i, c);
  }
  var zx;
  zx = function(i, o, c) {
    if (i !== null) if (i.memoizedProps !== o.pendingProps || qt.current) Zt = !0;
    else {
      if ((i.lanes & c) === 0 && (o.flags & 128) === 0) return Zt = !1, B2(i, o, c);
      Zt = (i.flags & 131072) !== 0;
    }
    else Zt = !1, et && (o.flags & 1048576) !== 0 && g0(o, _s, o.index);
    switch (o.lanes = 0, o.tag) {
      case 2:
        var h = o.type;
        Fs(i, o), i = o.pendingProps;
        var m = Va(o, $t.current);
        Qa(o, c), m = Kh(null, o, h, i, m, c);
        var g = Hh();
        return o.flags |= 1, typeof m == "object" && m !== null && typeof m.render == "function" && m.$$typeof === void 0 ? (o.tag = 1, o.memoizedState = null, o.updateQueue = null, Xt(h) ? (g = !0, Ss(o)) : g = !1, o.memoizedState = m.state !== null && m.state !== void 0 ? m.state : null, Rh(o), m.updater = Ls, o.stateNode = m, m._reactInternals = o, Zh(o, h, i, c), o = tv(null, o, h, !0, g, c)) : (o.tag = 0, et && g && Oh(o), Ht(null, o, m, c), o = o.child), o;
      case 16:
        h = o.elementType;
        e: {
          switch (Fs(i, o), i = o.pendingProps, m = h._init, h = m(h._payload), o.type = h, m = o.tag = rj(h), i = Nr(h, i), m) {
            case 0:
              o = ev(null, o, h, i, c);
              break e;
            case 1:
              o = fx(null, o, h, i, c);
              break e;
            case 11:
              o = ox(null, o, h, i, c);
              break e;
            case 14:
              o = lx(null, o, h, Nr(h.type, i), c);
              break e;
          }
          throw Error(r(
            306,
            h,
            ""
          ));
        }
        return o;
      case 0:
        return h = o.type, m = o.pendingProps, m = o.elementType === h ? m : Nr(h, m), ev(i, o, h, m, c);
      case 1:
        return h = o.type, m = o.pendingProps, m = o.elementType === h ? m : Nr(h, m), fx(i, o, h, m, c);
      case 3:
        e: {
          if (dx(o), i === null) throw Error(r(387));
          h = o.pendingProps, g = o.memoizedState, m = g.element, O0(i, o), js(o, h, null, c);
          var A = o.memoizedState;
          if (h = A.element, g.isDehydrated) if (g = { element: h, isDehydrated: !1, cache: A.cache, pendingSuspenseBoundaries: A.pendingSuspenseBoundaries, transitions: A.transitions }, o.updateQueue.baseState = g, o.memoizedState = g, o.flags & 256) {
            m = eo(Error(r(423)), o), o = hx(i, o, h, c, m);
            break e;
          } else if (h !== m) {
            m = eo(Error(r(424)), o), o = hx(i, o, h, c, m);
            break e;
          } else for (ar = oi(o.stateNode.containerInfo.firstChild), ir = o, et = !0, Dr = null, c = _0(o, null, h, c), o.child = c; c; ) c.flags = c.flags & -3 | 4096, c = c.sibling;
          else {
            if (qa(), h === m) {
              o = Dn(i, o, c);
              break e;
            }
            Ht(i, o, h, c);
          }
          o = o.child;
        }
        return o;
      case 5:
        return I0(o), i === null && Ih(o), h = o.type, m = o.pendingProps, g = i !== null ? i.memoizedProps : null, A = m.children, wh(h, m) ? A = null : g !== null && wh(h, g) && (o.flags |= 32), cx(i, o), Ht(i, o, A, c), o.child;
      case 6:
        return i === null && Ih(o), null;
      case 13:
        return vx(i, o, c);
      case 4:
        return Lh(o, o.stateNode.containerInfo), h = o.pendingProps, i === null ? o.child = Xa(o, null, h, c) : Ht(i, o, h, c), o.child;
      case 11:
        return h = o.type, m = o.pendingProps, m = o.elementType === h ? m : Nr(h, m), ox(i, o, h, m, c);
      case 7:
        return Ht(i, o, o.pendingProps, c), o.child;
      case 8:
        return Ht(i, o, o.pendingProps.children, c), o.child;
      case 12:
        return Ht(i, o, o.pendingProps.children, c), o.child;
      case 10:
        e: {
          if (h = o.type._context, m = o.pendingProps, g = o.memoizedProps, A = m.value, He(Es, h._currentValue), h._currentValue = A, g !== null) if (Mr(g.value, A)) {
            if (g.children === m.children && !qt.current) {
              o = Dn(i, o, c);
              break e;
            }
          } else for (g = o.child, g !== null && (g.return = o); g !== null; ) {
            var j = g.dependencies;
            if (j !== null) {
              A = g.child;
              for (var D = j.firstContext; D !== null; ) {
                if (D.context === h) {
                  if (g.tag === 1) {
                    D = Mn(-1, c & -c), D.tag = 2;
                    var U = g.updateQueue;
                    if (U !== null) {
                      U = U.shared;
                      var ee = U.pending;
                      ee === null ? D.next = D : (D.next = ee.next, ee.next = D), U.pending = D;
                    }
                  }
                  g.lanes |= c, D = g.alternate, D !== null && (D.lanes |= c), Nh(
                    g.return,
                    c,
                    o
                  ), j.lanes |= c;
                  break;
                }
                D = D.next;
              }
            } else if (g.tag === 10) A = g.type === o.type ? null : g.child;
            else if (g.tag === 18) {
              if (A = g.return, A === null) throw Error(r(341));
              A.lanes |= c, j = A.alternate, j !== null && (j.lanes |= c), Nh(A, c, o), A = g.sibling;
            } else A = g.child;
            if (A !== null) A.return = g;
            else for (A = g; A !== null; ) {
              if (A === o) {
                A = null;
                break;
              }
              if (g = A.sibling, g !== null) {
                g.return = A.return, A = g;
                break;
              }
              A = A.return;
            }
            g = A;
          }
          Ht(i, o, m.children, c), o = o.child;
        }
        return o;
      case 9:
        return m = o.type, h = o.pendingProps.children, Qa(o, c), m = mr(m), h = h(m), o.flags |= 1, Ht(i, o, h, c), o.child;
      case 14:
        return h = o.type, m = Nr(h, o.pendingProps), m = Nr(h.type, m), lx(i, o, h, m, c);
      case 15:
        return ux(i, o, o.type, o.pendingProps, c);
      case 17:
        return h = o.type, m = o.pendingProps, m = o.elementType === h ? m : Nr(h, m), Fs(i, o), o.tag = 1, Xt(h) ? (i = !0, Ss(o)) : i = !1, Qa(o, c), J0(o, h, m), Zh(o, h, m, c), tv(null, o, h, !0, i, c);
      case 19:
        return mx(i, o, c);
      case 22:
        return sx(i, o, c);
    }
    throw Error(r(156, o.tag));
  };
  function Fx(i, o) {
    return xg(i, o);
  }
  function tj(i, o, c, h) {
    this.tag = i, this.key = c, this.sibling = this.child = this.return = this.stateNode = this.type = this.elementType = null, this.index = 0, this.ref = null, this.pendingProps = o, this.dependencies = this.memoizedState = this.updateQueue = this.memoizedProps = null, this.mode = h, this.subtreeFlags = this.flags = 0, this.deletions = null, this.childLanes = this.lanes = 0, this.alternate = null;
  }
  function xr(i, o, c, h) {
    return new tj(i, o, c, h);
  }
  function wv(i) {
    return i = i.prototype, !(!i || !i.isReactComponent);
  }
  function rj(i) {
    if (typeof i == "function") return wv(i) ? 1 : 0;
    if (i != null) {
      if (i = i.$$typeof, i === W) return 11;
      if (i === le) return 14;
    }
    return 2;
  }
  function yi(i, o) {
    var c = i.alternate;
    return c === null ? (c = xr(i.tag, o, i.key, i.mode), c.elementType = i.elementType, c.type = i.type, c.stateNode = i.stateNode, c.alternate = i, i.alternate = c) : (c.pendingProps = o, c.type = i.type, c.flags = 0, c.subtreeFlags = 0, c.deletions = null), c.flags = i.flags & 14680064, c.childLanes = i.childLanes, c.lanes = i.lanes, c.child = i.child, c.memoizedProps = i.memoizedProps, c.memoizedState = i.memoizedState, c.updateQueue = i.updateQueue, o = i.dependencies, c.dependencies = o === null ? null : { lanes: o.lanes, firstContext: o.firstContext }, c.sibling = i.sibling, c.index = i.index, c.ref = i.ref, c;
  }
  function Zs(i, o, c, h, m, g) {
    var A = 2;
    if (h = i, typeof i == "function") wv(i) && (A = 1);
    else if (typeof i == "string") A = 5;
    else e: switch (i) {
      case T:
        return ra(c.children, m, g, o);
      case $:
        A = 8, m |= 8;
        break;
      case B:
        return i = xr(12, c, o, m | 2), i.elementType = B, i.lanes = g, i;
      case Q:
        return i = xr(13, c, o, m), i.elementType = Q, i.lanes = g, i;
      case V:
        return i = xr(19, c, o, m), i.elementType = V, i.lanes = g, i;
      case oe:
        return Qs(c, m, g, o);
      default:
        if (typeof i == "object" && i !== null) switch (i.$$typeof) {
          case F:
            A = 10;
            break e;
          case q:
            A = 9;
            break e;
          case W:
            A = 11;
            break e;
          case le:
            A = 14;
            break e;
          case se:
            A = 16, h = null;
            break e;
        }
        throw Error(r(130, i == null ? i : typeof i, ""));
    }
    return o = xr(A, c, o, m), o.elementType = i, o.type = h, o.lanes = g, o;
  }
  function ra(i, o, c, h) {
    return i = xr(7, i, h, o), i.lanes = c, i;
  }
  function Qs(i, o, c, h) {
    return i = xr(22, i, h, o), i.elementType = oe, i.lanes = c, i.stateNode = { isHidden: !1 }, i;
  }
  function Sv(i, o, c) {
    return i = xr(6, i, null, o), i.lanes = c, i;
  }
  function kv(i, o, c) {
    return o = xr(4, i.children !== null ? i.children : [], i.key, o), o.lanes = c, o.stateNode = { containerInfo: i.containerInfo, pendingChildren: null, implementation: i.implementation }, o;
  }
  function nj(i, o, c, h, m) {
    this.tag = o, this.containerInfo = i, this.finishedWork = this.pingCache = this.current = this.pendingChildren = null, this.timeoutHandle = -1, this.callbackNode = this.pendingContext = this.context = null, this.callbackPriority = 0, this.eventTimes = Xd(0), this.expirationTimes = Xd(-1), this.entangledLanes = this.finishedLanes = this.mutableReadLanes = this.expiredLanes = this.pingedLanes = this.suspendedLanes = this.pendingLanes = 0, this.entanglements = Xd(0), this.identifierPrefix = h, this.onRecoverableError = m, this.mutableSourceEagerHydrationData = null;
  }
  function Av(i, o, c, h, m, g, A, j, D) {
    return i = new nj(i, o, c, j, D), o === 1 ? (o = 1, g === !0 && (o |= 8)) : o = 0, g = xr(3, null, null, o), i.current = g, g.stateNode = i, g.memoizedState = { element: h, isDehydrated: c, cache: null, transitions: null, pendingSuspenseBoundaries: null }, Rh(g), i;
  }
  function ij(i, o, c) {
    var h = 3 < arguments.length && arguments[3] !== void 0 ? arguments[3] : null;
    return { $$typeof: C, key: h == null ? null : "" + h, children: i, containerInfo: o, implementation: c };
  }
  function Bx(i) {
    if (!i) return ui;
    i = i._reactInternals;
    e: {
      if (Ki(i) !== i || i.tag !== 1) throw Error(r(170));
      var o = i;
      do {
        switch (o.tag) {
          case 3:
            o = o.stateNode.context;
            break e;
          case 1:
            if (Xt(o.type)) {
              o = o.stateNode.__reactInternalMemoizedMergedChildContext;
              break e;
            }
        }
        o = o.return;
      } while (o !== null);
      throw Error(r(171));
    }
    if (i.tag === 1) {
      var c = i.type;
      if (Xt(c)) return p0(i, c, o);
    }
    return o;
  }
  function Wx(i, o, c, h, m, g, A, j, D) {
    return i = Av(c, h, !0, i, m, g, A, j, D), i.context = Bx(null), c = i.current, h = Vt(), m = pi(c), g = Mn(h, m), g.callback = o ?? null, fi(c, g, m), i.current.lanes = m, dl(i, m, h), Jt(i, h), i;
  }
  function Js(i, o, c, h) {
    var m = o.current, g = Vt(), A = pi(m);
    return c = Bx(c), o.context === null ? o.context = c : o.pendingContext = c, o = Mn(g, A), o.payload = { element: i }, h = h === void 0 ? null : h, h !== null && (o.callback = h), i = fi(m, o, A), i !== null && (Lr(i, m, A, g), Is(i, m, A)), A;
  }
  function ec(i) {
    if (i = i.current, !i.child) return null;
    switch (i.child.tag) {
      case 5:
        return i.child.stateNode;
      default:
        return i.child.stateNode;
    }
  }
  function Ux(i, o) {
    if (i = i.memoizedState, i !== null && i.dehydrated !== null) {
      var c = i.retryLane;
      i.retryLane = c !== 0 && c < o ? c : o;
    }
  }
  function _v(i, o) {
    Ux(i, o), (i = i.alternate) && Ux(i, o);
  }
  function aj() {
    return null;
  }
  var Kx = typeof reportError == "function" ? reportError : function(i) {
    console.error(i);
  };
  function Pv(i) {
    this._internalRoot = i;
  }
  tc.prototype.render = Pv.prototype.render = function(i) {
    var o = this._internalRoot;
    if (o === null) throw Error(r(409));
    Js(i, o, null, null);
  }, tc.prototype.unmount = Pv.prototype.unmount = function() {
    var i = this._internalRoot;
    if (i !== null) {
      this._internalRoot = null;
      var o = i.containerInfo;
      Ji(function() {
        Js(null, i, null, null);
      }), o[En] = null;
    }
  };
  function tc(i) {
    this._internalRoot = i;
  }
  tc.prototype.unstable_scheduleHydration = function(i) {
    if (i) {
      var o = Og();
      i = { blockedOn: null, target: i, priority: o };
      for (var c = 0; c < ni.length && o !== 0 && o < ni[c].priority; c++) ;
      ni.splice(c, 0, i), c === 0 && Ig(i);
    }
  };
  function Ov(i) {
    return !(!i || i.nodeType !== 1 && i.nodeType !== 9 && i.nodeType !== 11);
  }
  function rc(i) {
    return !(!i || i.nodeType !== 1 && i.nodeType !== 9 && i.nodeType !== 11 && (i.nodeType !== 8 || i.nodeValue !== " react-mount-point-unstable "));
  }
  function Hx() {
  }
  function oj(i, o, c, h, m) {
    if (m) {
      if (typeof h == "function") {
        var g = h;
        h = function() {
          var U = ec(A);
          g.call(U);
        };
      }
      var A = Wx(o, h, i, 0, null, !1, !1, "", Hx);
      return i._reactRootContainer = A, i[En] = A.current, Pl(i.nodeType === 8 ? i.parentNode : i), Ji(), A;
    }
    for (; m = i.lastChild; ) i.removeChild(m);
    if (typeof h == "function") {
      var j = h;
      h = function() {
        var U = ec(D);
        j.call(U);
      };
    }
    var D = Av(i, 0, !1, null, null, !1, !1, "", Hx);
    return i._reactRootContainer = D, i[En] = D.current, Pl(i.nodeType === 8 ? i.parentNode : i), Ji(function() {
      Js(o, D, c, h);
    }), D;
  }
  function nc(i, o, c, h, m) {
    var g = c._reactRootContainer;
    if (g) {
      var A = g;
      if (typeof m == "function") {
        var j = m;
        m = function() {
          var D = ec(A);
          j.call(D);
        };
      }
      Js(o, A, i, m);
    } else A = oj(c, o, i, m, h);
    return ec(A);
  }
  _g = function(i) {
    switch (i.tag) {
      case 3:
        var o = i.stateNode;
        if (o.current.memoizedState.isDehydrated) {
          var c = fl(o.pendingLanes);
          c !== 0 && (Zd(o, c | 1), Jt(o, ot()), (Te & 6) === 0 && (no = ot() + 500, si()));
        }
        break;
      case 13:
        Ji(function() {
          var h = Tn(i, 1);
          if (h !== null) {
            var m = Vt();
            Lr(h, i, 1, m);
          }
        }), _v(i, 1);
    }
  }, Qd = function(i) {
    if (i.tag === 13) {
      var o = Tn(i, 134217728);
      if (o !== null) {
        var c = Vt();
        Lr(o, i, 134217728, c);
      }
      _v(i, 134217728);
    }
  }, Pg = function(i) {
    if (i.tag === 13) {
      var o = pi(i), c = Tn(i, o);
      if (c !== null) {
        var h = Vt();
        Lr(c, i, o, h);
      }
      _v(i, o);
    }
  }, Og = function() {
    return ze;
  }, Eg = function(i, o) {
    var c = ze;
    try {
      return ze = i, o();
    } finally {
      ze = c;
    }
  }, On = function(i, o, c) {
    switch (o) {
      case "input":
        if (Ke(i, c), o = c.name, c.type === "radio" && o != null) {
          for (c = i; c.parentNode; ) c = c.parentNode;
          for (c = c.querySelectorAll("input[name=" + JSON.stringify("" + o) + '][type="radio"]'), o = 0; o < c.length; o++) {
            var h = c[o];
            if (h !== i && h.form === i.form) {
              var m = bs(h);
              if (!m) throw Error(r(90));
              J(h), Ke(h, m);
            }
          }
        }
        break;
      case "textarea":
        Ma(i, c);
        break;
      case "select":
        o = c.value, o != null && Se(i, !!c.multiple, o, !1);
    }
  }, ll = gv, Wi = Ji;
  var lj = { usingClientEntryPoint: !1, Events: [Cl, Ka, bs, hr, ol, gv] }, Ul = { findFiberByHostInstance: Hi, bundleType: 0, version: "18.3.1", rendererPackageName: "react-dom" }, uj = { bundleType: Ul.bundleType, version: Ul.version, rendererPackageName: Ul.rendererPackageName, rendererConfig: Ul.rendererConfig, overrideHookState: null, overrideHookStateDeletePath: null, overrideHookStateRenamePath: null, overrideProps: null, overridePropsDeletePath: null, overridePropsRenamePath: null, setErrorHandler: null, setSuspenseHandler: null, scheduleUpdate: null, currentDispatcherRef: P.ReactCurrentDispatcher, findHostInstanceByFiber: function(i) {
    return i = yg(i), i === null ? null : i.stateNode;
  }, findFiberByHostInstance: Ul.findFiberByHostInstance || aj, findHostInstancesForRefresh: null, scheduleRefresh: null, scheduleRoot: null, setRefreshHandler: null, getCurrentFiber: null, reconcilerVersion: "18.3.1-next-f1338f8080-20240426" };
  if (typeof __REACT_DEVTOOLS_GLOBAL_HOOK__ < "u") {
    var ic = __REACT_DEVTOOLS_GLOBAL_HOOK__;
    if (!ic.isDisabled && ic.supportsFiber) try {
      ts = ic.inject(uj), Yr = ic;
    } catch {
    }
  }
  return er.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED = lj, er.createPortal = function(i, o) {
    var c = 2 < arguments.length && arguments[2] !== void 0 ? arguments[2] : null;
    if (!Ov(o)) throw Error(r(200));
    return ij(i, o, null, c);
  }, er.createRoot = function(i, o) {
    if (!Ov(i)) throw Error(r(299));
    var c = !1, h = "", m = Kx;
    return o != null && (o.unstable_strictMode === !0 && (c = !0), o.identifierPrefix !== void 0 && (h = o.identifierPrefix), o.onRecoverableError !== void 0 && (m = o.onRecoverableError)), o = Av(i, 1, !1, null, null, c, !1, h, m), i[En] = o.current, Pl(i.nodeType === 8 ? i.parentNode : i), new Pv(o);
  }, er.findDOMNode = function(i) {
    if (i == null) return null;
    if (i.nodeType === 1) return i;
    var o = i._reactInternals;
    if (o === void 0)
      throw typeof i.render == "function" ? Error(r(188)) : (i = Object.keys(i).join(","), Error(r(268, i)));
    return i = yg(o), i = i === null ? null : i.stateNode, i;
  }, er.flushSync = function(i) {
    return Ji(i);
  }, er.hydrate = function(i, o, c) {
    if (!rc(o)) throw Error(r(200));
    return nc(null, i, o, !0, c);
  }, er.hydrateRoot = function(i, o, c) {
    if (!Ov(i)) throw Error(r(405));
    var h = c != null && c.hydratedSources || null, m = !1, g = "", A = Kx;
    if (c != null && (c.unstable_strictMode === !0 && (m = !0), c.identifierPrefix !== void 0 && (g = c.identifierPrefix), c.onRecoverableError !== void 0 && (A = c.onRecoverableError)), o = Wx(o, null, i, 1, c ?? null, m, !1, g, A), i[En] = o.current, Pl(i), h) for (i = 0; i < h.length; i++) c = h[i], m = c._getVersion, m = m(c._source), o.mutableSourceEagerHydrationData == null ? o.mutableSourceEagerHydrationData = [c, m] : o.mutableSourceEagerHydrationData.push(
      c,
      m
    );
    return new tc(o);
  }, er.render = function(i, o, c) {
    if (!rc(o)) throw Error(r(200));
    return nc(null, i, o, !1, c);
  }, er.unmountComponentAtNode = function(i) {
    if (!rc(i)) throw Error(r(40));
    return i._reactRootContainer ? (Ji(function() {
      nc(null, null, i, !1, function() {
        i._reactRootContainer = null, i[En] = null;
      });
    }), !0) : !1;
  }, er.unstable_batchedUpdates = gv, er.unstable_renderSubtreeIntoContainer = function(i, o, c, h) {
    if (!rc(c)) throw Error(r(200));
    if (i == null || i._reactInternals === void 0) throw Error(r(38));
    return nc(i, o, c, !1, h);
  }, er.version = "18.3.1-next-f1338f8080-20240426", er;
}
var Zx;
function Tk() {
  if (Zx) return Cv.exports;
  Zx = 1;
  function e() {
    if (!(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__ > "u" || typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE != "function"))
      try {
        __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE(e);
      } catch (t) {
        console.error(t);
      }
  }
  return e(), Cv.exports = gj(), Cv.exports;
}
var Qx;
function xj() {
  if (Qx) return oc;
  Qx = 1;
  var e = Tk();
  return oc.createRoot = e.createRoot, oc.hydrateRoot = e.hydrateRoot, oc;
}
var bY = xj(), Tv = { exports: {} }, Kl = {};
/**
 * @license React
 * react-jsx-runtime.production.min.js
 *
 * Copyright (c) Facebook, Inc. and its affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */
var Jx;
function bj() {
  if (Jx) return Kl;
  Jx = 1;
  var e = No(), t = Symbol.for("react.element"), r = Symbol.for("react.fragment"), n = Object.prototype.hasOwnProperty, a = e.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED.ReactCurrentOwner, l = { key: !0, ref: !0, __self: !0, __source: !0 };
  function u(s, f, d) {
    var v, p = {}, y = null, b = null;
    d !== void 0 && (y = "" + d), f.key !== void 0 && (y = "" + f.key), f.ref !== void 0 && (b = f.ref);
    for (v in f) n.call(f, v) && !l.hasOwnProperty(v) && (p[v] = f[v]);
    if (s && s.defaultProps) for (v in f = s.defaultProps, f) p[v] === void 0 && (p[v] = f[v]);
    return { $$typeof: t, type: s, key: y, ref: b, props: p, _owner: a.current };
  }
  return Kl.Fragment = r, Kl.jsx = u, Kl.jsxs = u, Kl;
}
var eb;
function wj() {
  return eb || (eb = 1, Tv.exports = bj()), Tv.exports;
}
var Z = wj();
const im = {
  light: {
    "data-blue": "#199AF0",
    "data-yellow": "#F3A912",
    "inverse-data-yellow": "#A16B00",
    "data-orchid": "#C46BFF",
    "inverse-data-orchid": "#A139E5",
    "data-arctic": "#00AC7B",
    "inverse-data-arctic": "#197D61",
    "data-gray": "#8A959D"
  },
  dark: {
    "data-blue": "#0B7ECB",
    "data-yellow": "#A16B00",
    "inverse-data-yellow": "#F3A912",
    "data-orchid": "#A139E5",
    "inverse-data-orchid": "#C46BFF",
    "data-arctic": "#197D61",
    "inverse-data-arctic": "#00AC7B",
    "data-gray": "#707C84"
  }
}, Mv = {
  light: {
    bgCell: "#FFFFFF",
    bgRowHovered: "#F5F7F9",
    bgHeader: "#ECF6FC",
    bgEditableCell: "#FFF6E5",
    textDark: "#13181BF5",
    borderColor: "#D5DFE6",
    accentColor: "#0B7ECB"
  },
  dark: {
    bgCell: "#060A0C",
    bgRowHovered: "#0C1013",
    bgHeader: "#071A26",
    bgEditableCell: "#211807",
    textDark: "#F2F5F8F5",
    borderColor: "#23292D",
    accentColor: "#199AF0"
  }
};
function xa(e, t) {
  return `var(--${t}, ${im[e][t]})`;
}
function sa(e, t = !1) {
  const r = (a) => t ? xa(e, a) : im[e][a], n = e === "light" ? "inverse-data-yellow" : "data-yellow";
  return {
    actual: r("data-blue"),
    plan: r("data-yellow"),
    planStroke: r(n),
    planLineToken: n,
    custom: r(e === "light" ? "inverse-data-orchid" : "data-orchid")
  };
}
function tb(e) {
  const t = Mv[e], r = sa(e, !0);
  return {
    graphicalItems: [
      { stroke: r.actual, fill: r.actual },
      { stroke: r.planStroke, fill: r.plan }
    ],
    // Фон графика прозрачный, цвет и скругление даёт карточка. Сплошной фон
    // давал тёмный прямоугольник на полупрозрачной карточке в тёмной теме.
    chart: {
      backgroundColor: "transparent"
    },
    typography: { color: `var(--text-primary, ${t.textDark})` },
    axis: { stroke: `var(--text-primary, ${t.textDark})` },
    grid: { stroke: xa(e, "data-gray") },
    cursor: {
      stroke: `var(--outline-accent, ${t.accentColor})`,
      fill: `var(--surface-accent-minor, ${t.bgHeader})`
    },
    reference: { stroke: xa(e, "data-gray") },
    legend: { labelStyle: { color: `var(--text-primary, ${t.textDark})` } },
    tooltip: {
      contentStyle: {
        background: `var(--on-dark-surface-accent-minor, ${Mv.dark.bgHeader})`,
        border: "1px solid " + im.dark["data-gray"],
        borderRadius: 10,
        color: `var(--on-dark-text-primary, ${Mv.dark.textDark})`,
        fontSize: 14
      }
    }
  };
}
const Mk = {
  light: tb("light"),
  dark: tb("dark")
}, Sj = {
  Поиск: "data-blue",
  Партнёры: "data-yellow",
  Рассылки: "data-orchid",
  Прямые: "data-arctic"
}, kj = {
  "data-blue": "data-blue",
  "data-yellow": "inverse-data-yellow",
  "data-orchid": "inverse-data-orchid",
  "data-arctic": "inverse-data-arctic"
};
function Aj(e, t) {
  const r = Sj[t];
  return {
    color: xa(e, r),
    strokeColor: xa(e, e === "light" ? kj[r] : r)
  };
}
const _j = x.lazy(() => import("./BarWithTable-Dw_qGj-r.js"));
function Pj(e) {
  return /* @__PURE__ */ Z.jsx(_j, { ...e });
}
const Oj = {
  nativeDraft: "",
  nativeApplied: "",
  tooltipEnabled: !0,
  trigger: "hover",
  offset: 10,
  cursorFill: "",
  extraColor1: "",
  extraColor2: "",
  delay: 0,
  xVisible: !0,
  yVisible: !0,
  reverseX: !1,
  reverseY: !1,
  xSide: "bottom",
  ySide: "left",
  axisFont: 12,
  xAngle: 0,
  gridPattern: "3 5",
  gridDirection: "auto",
  gridWidth: 1,
  valueLabels: !1,
  gradient: !1,
  areaBase: "zero",
  outerRadius: 85,
  centerX: 50,
  centerY: 50,
  clockwise: !0,
  minAngle: 0,
  labelLine: !0,
  cornerRadius: 0,
  borderWidth: 1,
  barGap: 4,
  minSize: 0,
  barTrack: !1,
  sharedTip: !0,
  connection: "none",
  minArea: 25,
  spokes: !0,
  scaleMax: 100,
  innerRadius: 21,
  fontSize: 14,
  labelMinWidth: 95,
  tileLabels: !0,
  labelPosition: "right",
  labelField: "name",
  showActual: !0,
  showPlan: !0,
  dotRadius: 3,
  activeRadius: 5,
  dotShape: "circle",
  activeDotAppearance: "grow",
  activeDotDuration: 250,
  tooltipPosition: "follow",
  tooltipAppearance: "fade",
  tooltipDuration: 250,
  tooltipSmooth: !0,
  tooltipBackground: "",
  cursorStroke: "",
  gridStroke: "",
  hollowDots: !1,
  lastDot: !0,
  dash: "6 4",
  sweep: 300,
  track: !0,
  reversed: !1,
  funnelLabels: !0,
  tip: "rectangle",
  color: "",
  secondary: "",
  width: 3,
  height: 310,
  grid: !0,
  motion: !0,
  duration: 750,
  easing: "ease-out",
  curve: "monotone",
  dots: !0,
  opacity: 0.24,
  stacked: !1,
  barSize: 15,
  radius: 4,
  horizontal: !1,
  hole: 52,
  gap: 3,
  startAngle: 90,
  gridType: "polygon",
  maxArea: 340,
  shape: "circle",
  ratio: 1.6,
  theme: "light",
  lineOverride: !1,
  lineColor: "",
  legendPosition: "bottom",
  tooltipKind: "formatted",
  lineMissing: !1,
  connectNulls: !1,
  period: "initial",
  barMixed: !1,
  pieEmpty: !1,
  // Столбцы
  barMode: "grouped",
  barFill: 0,
  frontWidth: 0.56,
  planFill: "solid",
  corners: "end",
  segmentGap: 0,
  barSort: "none",
  barFocus: "none",
  muteOthers: !0,
  mutedOpacity: 0.28,
  labelChip: !1,
  targetValue: 0,
  barData: "monthly",
  barTable: !1
};
function Ej(e) {
  var r;
  const t = Mk[e.theme];
  return {
    ...e.tooltipBackground && {
      tooltip: {
        ...t.tooltip,
        contentStyle: {
          ...(r = t.tooltip) == null ? void 0 : r.contentStyle,
          background: e.tooltipBackground
        }
      }
    },
    ...(e.cursorStroke || e.cursorFill) && {
      cursor: {
        ...t.cursor,
        ...e.cursorStroke && { stroke: e.cursorStroke },
        ...e.cursorFill && { fill: e.cursorFill }
      }
    },
    ...e.gridStroke && { grid: { ...t.grid, stroke: e.gridStroke } }
  };
}
const Cj = ["янв", "фев", "мар", "апр", "май", "июн", "июл", "авг", "сен", "окт", "ноя", "дек"], Dk = [38, 46, 42, 58, 54, 71, 68, 83, 76, 89, 84, 98], Nk = [30, 32, 39, 36, 47, 50, 46, 60, 64, 61, 70, 74], Hf = Cj.map((e, t) => ({
  month: e,
  actual: Dk[t],
  plan: Nk[t]
})), rb = [
  ...Hf,
  { month: "След. янв", actual: 94, plan: 82 }
].map((e, t) => ({ id: t + 1, ...e })), nb = (e) => ({
  initial: e.slice(0, 12),
  shifted: e.slice(1)
}), ib = {
  full: nb(rb),
  gap: nb(
    rb.map(
      (e) => e.month === "Июн" ? { ...e, actual: null } : e
    )
  )
}, Ij = Hf.map((e, t) => ({
  ...e,
  actual: [38, -16, 42, 58, -14, 0, 68, -33, 76, -29, 84, 98][t],
  plan: [30, 32, -39, 36, -27, 13, 46, 60, 64, -21, 0, 74][t]
})), jj = [
  ["Центральный регион", 98, 90],
  ["Северо-Западный регион", 84, 80],
  ["Черноземный регион", 76, 78],
  ["Приволжский регион", 71, 66],
  ["Уральский регион", 69, 64],
  ["Южный регион", 64, 70],
  ["Сибирский регион", 58, 60],
  ["Северо-Кавказский регион", 55, 52],
  ["Байкальский регион", 41, 45],
  ["Дальневосточный регион", 37, 35]
].map(([e, t, r]) => ({ unit: e, actual: t, plan: r })), Tj = [
  { key: "payroll", label: "Оплата труда", token: "data-blue" },
  { key: "it", label: "ИТ", token: "data-orchid" },
  { key: "rent", label: "Аренда", token: "data-arctic" },
  { key: "marketing", label: "Маркетинг", token: "data-yellow" },
  { key: "other", label: "Прочее", token: "data-gray" }
], Mj = [
  ["I кв.", 42, 18, 12, 9, 6],
  ["II кв.", 44, 21, 12, 14, 7],
  ["III кв.", 45, 24, 13, 8, 5],
  ["IV кв.", 48, 27, 13, 17, 9]
].map(([e, t, r, n, a, l]) => ({
  quarter: e,
  payroll: t,
  it: r,
  rent: n,
  marketing: a,
  other: l
})), Cc = ["Поиск", "Партнёры", "Рассылки", "Прямые"], Dj = ["Визиты", "Заявки", "Проверки", "Сделки"], $k = [42, 27, 18, 13], Nj = [
  "Охват",
  "Скорость",
  "Качество",
  "Доступность",
  "Сервис",
  "Отклик"
].map((e, t) => ({
  metric: e,
  actual: [82, 62, 76, 88, 56, 75][t],
  plan: [64, 74, 58, 71, 70, 56][t]
})), $j = Dk.map((e, t) => ({
  x: e,
  y: [62, 45, 54, 75, 43, 60, 81, 66, 74, 58, 88, 79][t],
  z: Nk[t]
})), Rj = Cc.map((e, t) => ({ name: e, size: $k[t] })), Lj = (e) => ({
  enabled: e.motion,
  duration: e.duration,
  delay: e.delay,
  easing: e.easing
}), Fc = (e) => {
  const t = sa(e.theme, !0);
  return [
    { key: "actual", label: "Факт", color: e.color || t.actual },
    {
      key: "plan",
      label: "План",
      dash: e.dash || void 0,
      color: e.secondary || t.plan,
      strokeColor: e.secondary ? void 0 : t.planStroke
    }
  ].filter((r) => r.key === "actual" ? e.showActual : e.showPlan);
}, lc = (e, t) => {
  const r = {
    Поиск: e.color,
    Партнёры: e.secondary,
    Рассылки: e.extraColor1,
    Прямые: e.extraColor2
  }[t];
  return r ? { color: r } : Aj(e.theme, t);
}, uc = (e) => ({
  dots: e.dots,
  dotShape: e.dotShape,
  dotRadius: e.dotRadius,
  activeRadius: e.activeRadius,
  hollowDots: e.hollowDots,
  activeDotAppearance: e.activeDotAppearance,
  activeDotDuration: e.activeDotDuration
}), Rk = (e) => ({
  xVisible: e.xVisible,
  yVisible: e.yVisible,
  reverseX: e.reverseX,
  reverseY: e.reverseY,
  xSide: e.xSide,
  ySide: e.ySide,
  fontSize: e.axisFont,
  xAngle: e.xAngle,
  gridPattern: e.gridPattern,
  gridDirection: e.gridDirection,
  gridWidth: e.gridWidth
}), oa = (e, t, r = "", n = !1) => ({
  title: t,
  height: e.height,
  motion: Lj(e),
  chartTheme: { ...Mk[e.theme], ...Ej(e) },
  legendPosition: e.legendPosition === "hidden" ? void 0 : e.legendPosition,
  tooltip: {
    enabled: e.tooltipEnabled,
    position: e.tooltipPosition,
    appearance: e.tooltipAppearance,
    duration: e.tooltipDuration,
    smoothTracking: e.tooltipSmooth,
    trigger: e.trigger,
    offset: e.offset,
    // Единица в подсказке всегда: число без единицы читается неверно.
    unit: r,
    compare: n && e.tooltipKind === "comparison" ? ["actual", "plan"] : void 0
  }
});
function Lk(e) {
  const t = e.barData === "structure", r = e.barData === "rating", n = Fc(e);
  return {
    ...Ic(e),
    ...t && { title: "Структура расходов" },
    ...r && { title: "Исполнение по подразделениям" },
    data: t ? Mj : r ? jj : e.barMixed ? Ij : Hf,
    categoryKey: t ? "quarter" : r ? "unit" : "month",
    series: t ? Tj.map((a, l) => ({
      key: a.key,
      label: a.label,
      color: [e.color, e.secondary, e.extraColor1, e.extraColor2][l] || xa(e.theme, a.token)
    })) : n.map(({ strokeColor: a, dash: l, ...u }) => u),
    mode: e.barMode,
    barGap: e.barGap,
    minPointSize: e.minSize,
    track: e.barTrack,
    valueLabels: e.valueLabels,
    tooltipShared: e.sharedTip,
    barSize: e.barSize,
    bandFill: e.barFill,
    radius: e.radius,
    corners: e.corners,
    horizontal: e.horizontal,
    frontWidth: e.frontWidth,
    fills: { plan: e.planFill },
    segmentGap: e.segmentGap,
    sort: e.barSort,
    focus: e.barFocus,
    muteOthers: e.muteOthers,
    mutedOpacity: e.mutedOpacity,
    labelChip: e.labelChip,
    target: e.targetValue > 0 ? { value: e.targetValue, label: "План" } : void 0
  };
}
const Ic = (e) => ({
  ...oa(e, "Динамика продаж", "млн ₽", !0),
  axes: Rk(e),
  data: Hf,
  categoryKey: "month",
  series: Fc(e),
  grid: e.grid
});
function Qr(e, t, r, n, a, l) {
  const u = x.lazy(async () => {
    const s = await a();
    return {
      default: ({ settings: f }) => /* @__PURE__ */ Z.jsx(s, { ...l(f) })
    };
  });
  return {
    name: e,
    label: t,
    note: r,
    docs: n,
    props: l,
    render: (s) => /* @__PURE__ */ Z.jsx(u, { settings: s })
  };
}
const zj = {
  line: Qr(
    "LineChart",
    "Линия",
    "Продажи по месяцам · млн ₽",
    "Line",
    async () => (await import("./line-nyh5Ekwr.js")).LineChart,
    (e) => ({
      ...Ic(e),
      data: ib[e.lineMissing ? "gap" : "full"][e.period],
      series: [
        {
          key: "actual",
          label: "Факт",
          color: e.lineOverride ? e.lineColor || sa(e.theme, !0).custom : e.showPlan ? void 0 : sa(e.theme, !0).actual
        },
        {
          key: "plan",
          label: "План",
          dash: e.dash || void 0,
          color: e.secondary || (e.showActual ? void 0 : sa(e.theme, !0).planStroke)
        }
      ].filter((t) => t.key === "actual" ? e.showActual : e.showPlan),
      ...uc(e),
      valueLabels: e.valueLabels,
      strokeWidth: e.width,
      curve: e.curve,
      dots: e.dots,
      lastDot: e.lastDot,
      connectNulls: e.lineMissing && e.connectNulls,
      animationKey: "id"
    })
  ),
  area: Qr(
    "AreaChart",
    "Область",
    "Продажи по месяцам · млн ₽",
    "Area",
    async () => (await import("./area-wrEhn_xg.js")).AreaChart,
    (e) => ({
      ...Ic(e),
      ...uc(e),
      data: ib[e.lineMissing ? "gap" : "full"][e.period],
      connectNulls: e.connectNulls,
      gradient: e.gradient,
      baseValue: e.areaBase === "zero" ? 0 : e.areaBase,
      valueLabels: e.valueLabels,
      strokeWidth: e.width,
      curve: e.curve,
      opacity: e.opacity,
      stacked: e.stacked
    })
  ),
  bar: Qr(
    "BarChart",
    "Столбцы",
    "Продажи по месяцам · млн ₽",
    "Bar",
    async () => (await import("./bar-DEQVpXdp.js")).BarChart,
    Lk
  ),
  pie: Qr(
    "PieChart",
    "Секторы",
    "Доля каналов · %",
    "Pie",
    async () => (await import("./pie-C54gD5g7.js")).PieChart,
    (e) => ({
      ...oa(e, "Источники продаж", "%"),
      cornerRadius: e.cornerRadius,
      outerRadius: e.outerRadius,
      centerX: e.centerX,
      centerY: e.centerY,
      clockwise: e.clockwise,
      minAngle: e.minAngle,
      borderWidth: e.borderWidth,
      sweep: e.sweep,
      labels: e.valueLabels,
      labelLine: e.labelLine,
      data: Cc.map((t, r) => ({
        name: t,
        value: e.pieEmpty ? 0 : $k[r],
        ...lc(e, t)
      })),
      hole: e.hole,
      gap: e.gap,
      startAngle: e.startAngle
    })
  ),
  radar: Qr(
    "RadarChart",
    "Радар",
    "Оценка по шести критериям · баллы",
    "Radar",
    async () => (await import("./radar-BITFdkew.js")).RadarChart,
    (e) => ({
      ...oa(e, "Профиль сервиса", "балл.", !0),
      ...uc(e),
      outerRadius: e.outerRadius,
      startAngle: e.startAngle,
      spokes: e.spokes,
      scaleMax: e.scaleMax,
      valueLabels: e.valueLabels,
      data: Nj,
      categoryKey: "metric",
      series: Fc(e),
      opacity: e.opacity,
      strokeWidth: e.width,
      grid: e.grid,
      gridType: e.gridType
    })
  ),
  scatter: Qr(
    "ScatterChart",
    "Точки",
    "X — охват, Y — оценка, Z — объём",
    "Scatter",
    async () => (await import("./scatter-CnnA8dYN.js")).ScatterChart,
    (e) => ({
      ...oa(e, "Сравнение каналов"),
      axes: Rk(e),
      connection: e.connection,
      minArea: e.minArea,
      opacity: e.opacity,
      valueLabels: e.valueLabels,
      data: $j,
      color: e.color || sa(e.theme, !0).actual,
      grid: e.grid,
      maxArea: e.maxArea,
      shape: e.shape
    })
  ),
  treemap: Qr(
    "TreemapChart",
    "Дерево",
    "Доля каналов · %",
    "Treemap",
    async () => (await import("./treemap-BWulP-8o.js")).TreemapChart,
    (e) => ({
      ...oa(e, "Структура продаж", "%"),
      radius: e.cornerRadius,
      labels: e.tileLabels,
      fontSize: e.fontSize,
      labelMinWidth: e.labelMinWidth,
      data: Rj.map((t) => ({
        ...t,
        color: lc(e, t.name).color
      })),
      color: e.color || sa(e.theme, !0).actual,
      ratio: e.ratio,
      strokeWidth: e.width
    })
  ),
  composed: Qr(
    "ComposedChart",
    "Линия и столбцы",
    "Факт и план · млн ₽",
    "ComposedChart",
    async () => (await import("./composed-DMGwjJQL.js")).ComposedChart,
    (e) => ({
      ...Ic(e),
      ...uc(e),
      radius: e.radius,
      curve: e.curve,
      valueLabels: e.valueLabels,
      series: Fc(e).map((t) => ({
        ...t,
        kind: t.key === "actual" ? "bar" : "line"
      })),
      barSize: e.barSize,
      strokeWidth: e.width
    })
  ),
  radial: Qr(
    "RadialChart",
    "Радиальные полосы",
    "Выполнение цели по каналам · %",
    "RadialBar",
    async () => (await import("./radial-D1F1YXJd.js")).RadialChart,
    (e) => ({
      ...oa(e, "Выполнение цели", "%"),
      cornerRadius: e.cornerRadius,
      startAngle: e.startAngle,
      innerRadius: e.innerRadius,
      outerRadius: e.outerRadius,
      valueLabels: e.valueLabels,
      data: Cc.map((t, r) => ({
        name: t,
        value: [82, 68, 54, 39][r],
        color: lc(e, t).color
      })),
      sweep: e.sweep,
      thickness: e.barSize,
      track: e.track
    })
  ),
  funnel: Qr(
    "FunnelChart",
    "Воронка",
    "Переходы между этапами · количество",
    "Funnel",
    async () => (await import("./funnel-x4kdCMjO.js")).FunnelChart,
    (e) => ({
      ...oa(e, "Путь до сделки", "шт."),
      fontSize: e.fontSize,
      borderWidth: e.borderWidth,
      labelPosition: e.labelPosition,
      labelField: e.labelField,
      data: Cc.map((t, r) => ({
        name: Dj[r],
        value: [1200, 860, 540, 280][r],
        color: lc(e, t).color
      })),
      reversed: e.reversed,
      labels: e.funnelLabels,
      lastShape: e.tip
    })
  )
};
zj.bar.render = (e) => /* @__PURE__ */ Z.jsx(Pj, { settings: e, props: Lk(e) });
function wY(e) {
  const t = { ...Oj };
  return e === "line" && (t.dots = !1), e !== "line" && (t.activeDotAppearance = "none", t.dots = !1, t.dash = ""), e === "pie" && (t.sweep = 360), e === "radar" && (t.outerRadius = 78), e === "radial" && (t.cornerRadius = 5, t.outerRadius = 92), e === "scatter" && (t.opacity = 0.8, t.legendPosition = "hidden"), e === "funnel" && (t.fontSize = 12), t;
}
function zk(e) {
  var t, r, n = "";
  if (typeof e == "string" || typeof e == "number") n += e;
  else if (typeof e == "object") if (Array.isArray(e)) {
    var a = e.length;
    for (t = 0; t < a; t++) e[t] && (r = zk(e[t])) && (n && (n += " "), n += r);
  } else for (r in e) e[r] && (n && (n += " "), n += r);
  return n;
}
function Be() {
  for (var e, t, r = 0, n = "", a = arguments.length; r < a; r++) (e = arguments[r]) && (t = zk(e)) && (n && (n += " "), n += t);
  return n;
}
var Fj = ["dangerouslySetInnerHTML", "onCopy", "onCopyCapture", "onCut", "onCutCapture", "onPaste", "onPasteCapture", "onCompositionEnd", "onCompositionEndCapture", "onCompositionStart", "onCompositionStartCapture", "onCompositionUpdate", "onCompositionUpdateCapture", "onFocus", "onFocusCapture", "onBlur", "onBlurCapture", "onChange", "onChangeCapture", "onBeforeInput", "onBeforeInputCapture", "onInput", "onInputCapture", "onReset", "onResetCapture", "onSubmit", "onSubmitCapture", "onInvalid", "onInvalidCapture", "onLoad", "onLoadCapture", "onError", "onErrorCapture", "onKeyDown", "onKeyDownCapture", "onKeyPress", "onKeyPressCapture", "onKeyUp", "onKeyUpCapture", "onAbort", "onAbortCapture", "onCanPlay", "onCanPlayCapture", "onCanPlayThrough", "onCanPlayThroughCapture", "onDurationChange", "onDurationChangeCapture", "onEmptied", "onEmptiedCapture", "onEncrypted", "onEncryptedCapture", "onEnded", "onEndedCapture", "onLoadedData", "onLoadedDataCapture", "onLoadedMetadata", "onLoadedMetadataCapture", "onLoadStart", "onLoadStartCapture", "onPause", "onPauseCapture", "onPlay", "onPlayCapture", "onPlaying", "onPlayingCapture", "onProgress", "onProgressCapture", "onRateChange", "onRateChangeCapture", "onSeeked", "onSeekedCapture", "onSeeking", "onSeekingCapture", "onStalled", "onStalledCapture", "onSuspend", "onSuspendCapture", "onTimeUpdate", "onTimeUpdateCapture", "onVolumeChange", "onVolumeChangeCapture", "onWaiting", "onWaitingCapture", "onAuxClick", "onAuxClickCapture", "onClick", "onClickCapture", "onContextMenu", "onContextMenuCapture", "onDoubleClick", "onDoubleClickCapture", "onDrag", "onDragCapture", "onDragEnd", "onDragEndCapture", "onDragEnter", "onDragEnterCapture", "onDragExit", "onDragExitCapture", "onDragLeave", "onDragLeaveCapture", "onDragOver", "onDragOverCapture", "onDragStart", "onDragStartCapture", "onDrop", "onDropCapture", "onMouseDown", "onMouseDownCapture", "onMouseEnter", "onMouseLeave", "onMouseMove", "onMouseMoveCapture", "onMouseOut", "onMouseOutCapture", "onMouseOver", "onMouseOverCapture", "onMouseUp", "onMouseUpCapture", "onSelect", "onSelectCapture", "onTouchCancel", "onTouchCancelCapture", "onTouchEnd", "onTouchEndCapture", "onTouchMove", "onTouchMoveCapture", "onTouchStart", "onTouchStartCapture", "onPointerDown", "onPointerDownCapture", "onPointerMove", "onPointerMoveCapture", "onPointerUp", "onPointerUpCapture", "onPointerCancel", "onPointerCancelCapture", "onPointerEnter", "onPointerEnterCapture", "onPointerLeave", "onPointerLeaveCapture", "onPointerOver", "onPointerOverCapture", "onPointerOut", "onPointerOutCapture", "onGotPointerCapture", "onGotPointerCaptureCapture", "onLostPointerCapture", "onLostPointerCaptureCapture", "onScroll", "onScrollCapture", "onWheel", "onWheelCapture", "onAnimationStart", "onAnimationStartCapture", "onAnimationEnd", "onAnimationEndCapture", "onAnimationIteration", "onAnimationIterationCapture", "onTransitionEnd", "onTransitionEndCapture"];
function am(e) {
  if (typeof e != "string")
    return !1;
  var t = Fj;
  return t.includes(e);
}
var Bj = [
  "aria-activedescendant",
  "aria-atomic",
  "aria-autocomplete",
  "aria-busy",
  "aria-checked",
  "aria-colcount",
  "aria-colindex",
  "aria-colspan",
  "aria-controls",
  "aria-current",
  "aria-describedby",
  "aria-details",
  "aria-disabled",
  "aria-errormessage",
  "aria-expanded",
  "aria-flowto",
  "aria-haspopup",
  "aria-hidden",
  "aria-invalid",
  "aria-keyshortcuts",
  "aria-label",
  "aria-labelledby",
  "aria-level",
  "aria-live",
  "aria-modal",
  "aria-multiline",
  "aria-multiselectable",
  "aria-orientation",
  "aria-owns",
  "aria-placeholder",
  "aria-posinset",
  "aria-pressed",
  "aria-readonly",
  "aria-relevant",
  "aria-required",
  "aria-roledescription",
  "aria-rowcount",
  "aria-rowindex",
  "aria-rowspan",
  "aria-selected",
  "aria-setsize",
  "aria-sort",
  "aria-valuemax",
  "aria-valuemin",
  "aria-valuenow",
  "aria-valuetext",
  "className",
  "color",
  "height",
  "id",
  "lang",
  "max",
  "media",
  "method",
  "min",
  "name",
  "style",
  /*
   * removed 'type' SVGElementPropKey because we do not currently use any SVG elements
   * that can use it, and it conflicts with the recharts prop 'type'
   * https://github.com/recharts/recharts/pull/3327
   * https://developer.mozilla.org/en-US/docs/Web/SVG/Attribute/type
   */
  // 'type',
  "target",
  "width",
  "role",
  "tabIndex",
  "accentHeight",
  "accumulate",
  "additive",
  "alignmentBaseline",
  "allowReorder",
  "alphabetic",
  "amplitude",
  "arabicForm",
  "ascent",
  "attributeName",
  "attributeType",
  "autoReverse",
  "azimuth",
  "baseFrequency",
  "baselineShift",
  "baseProfile",
  "bbox",
  "begin",
  "bias",
  "by",
  "calcMode",
  "capHeight",
  "clip",
  "clipPath",
  "clipPathUnits",
  "clipRule",
  "colorInterpolation",
  "colorInterpolationFilters",
  "colorProfile",
  "colorRendering",
  "contentScriptType",
  "contentStyleType",
  "cursor",
  "cx",
  "cy",
  "d",
  "decelerate",
  "descent",
  "diffuseConstant",
  "direction",
  "display",
  "divisor",
  "dominantBaseline",
  "dur",
  "dx",
  "dy",
  "edgeMode",
  "elevation",
  "enableBackground",
  "end",
  "exponent",
  "externalResourcesRequired",
  "fill",
  "fillOpacity",
  "fillRule",
  "filter",
  "filterRes",
  "filterUnits",
  "floodColor",
  "floodOpacity",
  "focusable",
  "fontFamily",
  "fontSize",
  "fontSizeAdjust",
  "fontStretch",
  "fontStyle",
  "fontVariant",
  "fontWeight",
  "format",
  "from",
  "fx",
  "fy",
  "g1",
  "g2",
  "glyphName",
  "glyphOrientationHorizontal",
  "glyphOrientationVertical",
  "glyphRef",
  "gradientTransform",
  "gradientUnits",
  "hanging",
  "horizAdvX",
  "horizOriginX",
  "href",
  "ideographic",
  "imageRendering",
  "in2",
  "in",
  "intercept",
  "k1",
  "k2",
  "k3",
  "k4",
  "k",
  "kernelMatrix",
  "kernelUnitLength",
  "kerning",
  "keyPoints",
  "keySplines",
  "keyTimes",
  "lengthAdjust",
  "letterSpacing",
  "lightingColor",
  "limitingConeAngle",
  "local",
  "markerEnd",
  "markerHeight",
  "markerMid",
  "markerStart",
  "markerUnits",
  "markerWidth",
  "mask",
  "maskContentUnits",
  "maskUnits",
  "mathematical",
  "mode",
  "numOctaves",
  "offset",
  "opacity",
  "operator",
  "order",
  "orient",
  "orientation",
  "origin",
  "overflow",
  "overlinePosition",
  "overlineThickness",
  "paintOrder",
  "panose1",
  "pathLength",
  "patternContentUnits",
  "patternTransform",
  "patternUnits",
  "pointerEvents",
  "pointsAtX",
  "pointsAtY",
  "pointsAtZ",
  "preserveAlpha",
  "preserveAspectRatio",
  "primitiveUnits",
  "r",
  "radius",
  "refX",
  "refY",
  "renderingIntent",
  "repeatCount",
  "repeatDur",
  "requiredExtensions",
  "requiredFeatures",
  "restart",
  "result",
  "rotate",
  "rx",
  "ry",
  "seed",
  "shapeRendering",
  "slope",
  "spacing",
  "specularConstant",
  "specularExponent",
  "speed",
  "spreadMethod",
  "startOffset",
  "stdDeviation",
  "stemh",
  "stemv",
  "stitchTiles",
  "stopColor",
  "stopOpacity",
  "strikethroughPosition",
  "strikethroughThickness",
  "string",
  "stroke",
  "strokeDasharray",
  "strokeDashoffset",
  "strokeLinecap",
  "strokeLinejoin",
  "strokeMiterlimit",
  "strokeOpacity",
  "strokeWidth",
  "surfaceScale",
  "systemLanguage",
  "tableValues",
  "targetX",
  "targetY",
  "textAnchor",
  "textDecoration",
  "textLength",
  "textRendering",
  "to",
  "transform",
  "u1",
  "u2",
  "underlinePosition",
  "underlineThickness",
  "unicode",
  "unicodeBidi",
  "unicodeRange",
  "unitsPerEm",
  "vAlphabetic",
  "values",
  "vectorEffect",
  "version",
  "vertAdvY",
  "vertOriginX",
  "vertOriginY",
  "vHanging",
  "vIdeographic",
  "viewTarget",
  "visibility",
  "vMathematical",
  "widths",
  "wordSpacing",
  "writingMode",
  "x1",
  "x2",
  "x",
  "xChannelSelector",
  "xHeight",
  "xlinkActuate",
  "xlinkArcrole",
  "xlinkHref",
  "xlinkRole",
  "xlinkShow",
  "xlinkTitle",
  "xlinkType",
  "xmlBase",
  "xmlLang",
  "xmlns",
  "xmlnsXlink",
  "xmlSpace",
  "y1",
  "y2",
  "y",
  "yChannelSelector",
  "z",
  "zoomAndPan",
  "ref",
  "key",
  "angle"
], Wj = new Set(Bj);
function om(e) {
  return typeof e != "string" ? !1 : Wj.has(e);
}
function lm(e) {
  return typeof e == "string" && e.startsWith("data-");
}
function _r(e) {
  if (typeof e != "object" || e === null)
    return {};
  var t = {};
  for (var r in e)
    Object.prototype.hasOwnProperty.call(e, r) && (om(r) || lm(r)) && (t[r] = e[r]);
  return t;
}
function Ou(e) {
  if (e == null)
    return null;
  if (/* @__PURE__ */ x.isValidElement(e) && typeof e.props == "object" && e.props !== null) {
    var t = e.props;
    return _r(t);
  }
  return typeof e == "object" && !Array.isArray(e) ? _r(e) : null;
}
function Bt(e) {
  var t = {};
  for (var r in e)
    Object.prototype.hasOwnProperty.call(e, r) && (om(r) || lm(r) || am(r)) && (t[r] = e[r]);
  return t;
}
function Uj(e) {
  return e == null ? null : /* @__PURE__ */ x.isValidElement(e) ? Bt(e.props) : typeof e == "object" && !Array.isArray(e) ? Bt(e) : null;
}
var Kj = ["children", "width", "height", "viewBox", "className", "style", "title", "desc"];
function Sp() {
  return Sp = Object.assign ? Object.assign.bind() : function(e) {
    for (var t = 1; t < arguments.length; t++) {
      var r = arguments[t];
      for (var n in r) ({}).hasOwnProperty.call(r, n) && (e[n] = r[n]);
    }
    return e;
  }, Sp.apply(null, arguments);
}
function Hj(e, t) {
  if (e == null) return {};
  var r, n, a = Vj(e, t);
  if (Object.getOwnPropertySymbols) {
    var l = Object.getOwnPropertySymbols(e);
    for (n = 0; n < l.length; n++) r = l[n], t.indexOf(r) === -1 && {}.propertyIsEnumerable.call(e, r) && (a[r] = e[r]);
  }
  return a;
}
function Vj(e, t) {
  if (e == null) return {};
  var r = {};
  for (var n in e) if ({}.hasOwnProperty.call(e, n)) {
    if (t.indexOf(n) !== -1) continue;
    r[n] = e[n];
  }
  return r;
}
var Fk = /* @__PURE__ */ x.forwardRef((e, t) => {
  var r = e.children, n = e.width, a = e.height, l = e.viewBox, u = e.className, s = e.style, f = e.title, d = e.desc, v = Hj(e, Kj), p = l || {
    width: n,
    height: a,
    x: 0,
    y: 0
  }, y = Be("recharts-surface", u);
  return /* @__PURE__ */ x.createElement("svg", Sp({}, Bt(v), {
    className: y,
    width: n,
    height: a,
    style: s,
    viewBox: "".concat(p.x, " ").concat(p.y, " ").concat(p.width, " ").concat(p.height),
    ref: t
  }), /* @__PURE__ */ x.createElement("title", null, f), /* @__PURE__ */ x.createElement("desc", null, d), r);
}), Yj = ["children", "className"];
function kp() {
  return kp = Object.assign ? Object.assign.bind() : function(e) {
    for (var t = 1; t < arguments.length; t++) {
      var r = arguments[t];
      for (var n in r) ({}).hasOwnProperty.call(r, n) && (e[n] = r[n]);
    }
    return e;
  }, kp.apply(null, arguments);
}
function Gj(e, t) {
  if (e == null) return {};
  var r, n, a = qj(e, t);
  if (Object.getOwnPropertySymbols) {
    var l = Object.getOwnPropertySymbols(e);
    for (n = 0; n < l.length; n++) r = l[n], t.indexOf(r) === -1 && {}.propertyIsEnumerable.call(e, r) && (a[r] = e[r]);
  }
  return a;
}
function qj(e, t) {
  if (e == null) return {};
  var r = {};
  for (var n in e) if ({}.hasOwnProperty.call(e, n)) {
    if (t.indexOf(n) !== -1) continue;
    r[n] = e[n];
  }
  return r;
}
var Pt = /* @__PURE__ */ x.forwardRef((e, t) => {
  var r = e.children, n = e.className, a = Gj(e, Yj), l = Be("recharts-layer", n);
  return /* @__PURE__ */ x.createElement("g", kp({
    className: l
  }, Bt(a), {
    ref: t
  }), r);
}), Xj = Tk();
function ko(e) {
  return e === "__proto__";
}
const Zj = Object.prototype.hasOwnProperty;
function ba(e, t) {
  return Zj.call(e, t);
}
const Qj = /\.|(\[(?:[^[\]]*|(["'])(?:(?!\2)[^\\]|\\.)*?\2)\])/;
function um(e) {
  switch (typeof e) {
    case "number":
    case "symbol":
      return !1;
    case "string":
      return e === "" || e.startsWith(".") || e.endsWith(".") ? !1 : Qj.test(e);
    default:
      return !1;
  }
}
function Vf(e) {
  var t;
  return typeof e == "string" || typeof e == "symbol" ? e : Object.is(e == null || (t = e.valueOf) === null || t === void 0 ? void 0 : t.call(e), -0) ? "-0" : String(e);
}
function sm(e) {
  return typeof e == "symbol" || e instanceof Symbol;
}
function Bk(e) {
  if (typeof e == "string") return e;
  if (Array.isArray(e)) {
    let r = "";
    for (let n = 0; n < e.length; n++)
      n > 0 && (r += ","), r += Bk(e[n]);
    return r;
  }
  if (sm(e)) return e.toString();
  const t = e + "";
  return t === "0" && Object.is(Number(e), -0) ? "-0" : t;
}
function Jj(e) {
  return e == null ? "" : Bk(e);
}
function cm(e) {
  if (Array.isArray(e)) return e.map(Vf);
  if (typeof e == "symbol") return [e];
  e = Jj(e);
  const t = [], r = e.length;
  if (r === 0) return t;
  let n = 0, a = "", l = "", u = !1, s = !1;
  const f = /^-?\d+(?:\.\d+)?$/;
  for (e.charCodeAt(0) === 46 && t.push(""); n < r; ) {
    const d = e[n];
    if (l)
      d === "\\" && n + 1 < r ? (n++, a += e[n]) : d === l ? l = "" : a += d;
    else if (u)
      if (d === '"' || d === "'")
        l = d, s = !0;
      else if (d === "]") {
        if (u = !1, !s && a.includes(".") && !f.test(a)) {
          const v = a.split(".");
          for (let p = 0; p < v.length; p++) v[p] !== "" && t.push(v[p]);
        } else t.push(a);
        a = "";
      } else a += d;
    else if (d === "[")
      u = !0, s = !1, a && (t.push(a), a = "");
    else if (d === ".") {
      a && (t.push(a), a = "");
      const v = e[n + 1];
      (v === void 0 || v === ".") && t.push("");
    } else a += d;
    n++;
  }
  return a && t.push(a), t;
}
function _i(e, t, r) {
  if (e == null) return r;
  switch (typeof t) {
    case "string": {
      if (ko(t)) return r;
      const n = e[t];
      return n === void 0 ? um(t) && !ba(e, t) ? _i(e, cm(t), r) : r : n;
    }
    case "number":
    case "symbol": {
      typeof t == "number" && (t = Vf(t));
      const n = e[t];
      return n === void 0 ? r : n;
    }
    default: {
      if (Array.isArray(t)) return eT(e, t, r);
      if (Object.is(t == null ? void 0 : t.valueOf(), -0) ? t = "-0" : t = String(t), ko(t)) return r;
      const n = e[t];
      return n === void 0 ? r : n;
    }
  }
}
function eT(e, t, r) {
  if (t.length === 0) return r;
  let n = e;
  for (let a = 0; a < t.length; a++) {
    if (n == null || ko(t[a])) return r;
    n = n[t[a]];
  }
  return n === void 0 ? r : n;
}
var tT = 4;
function Si(e) {
  var t = arguments.length > 1 && arguments[1] !== void 0 ? arguments[1] : tT, r = 10 ** t, n = Math.round(e * r) / r;
  return Object.is(n, -0) ? 0 : n;
}
function Jr(e) {
  for (var t = arguments.length, r = new Array(t > 1 ? t - 1 : 0), n = 1; n < t; n++)
    r[n - 1] = arguments[n];
  return e.reduce((a, l, u) => {
    var s = r[u - 1];
    return typeof s == "string" ? a + s + l : s !== void 0 ? a + Si(s) + l : a + l;
  }, "");
}
var an = (e) => e === 0 ? 0 : e > 0 ? 1 : -1, hn = (e) => typeof e == "number" && e != +e, wa = (e) => typeof e == "string" && e.length > 1 && e.indexOf("%") === e.length - 1, ge = (e) => (typeof e == "number" || e instanceof Number) && !hn(e), vn = (e) => ge(e) || typeof e == "string", rT = 0, Bc = (e) => {
  var t = ++rT;
  return "".concat(e || "").concat(t);
}, pn = function(t, r) {
  var n = arguments.length > 2 && arguments[2] !== void 0 ? arguments[2] : 0, a = arguments.length > 3 && arguments[3] !== void 0 ? arguments[3] : !1;
  if (!ge(t) && typeof t != "string")
    return n;
  var l;
  if (wa(t)) {
    if (r == null)
      return n;
    var u = t.indexOf("%");
    l = r * parseFloat(t.slice(0, u)) / 100;
  } else
    l = +t;
  return hn(l) && (l = n), a && r != null && l > r && (l = r), l;
}, Wk = (e) => {
  if (!Array.isArray(e))
    return !1;
  for (var t = e.length, r = /* @__PURE__ */ new Set(), n = 0; n < t; n++) {
    var a = String(e[n]);
    if (r.has(a))
      return !0;
    r.add(a);
  }
  return !1;
};
function ct(e, t, r) {
  return ge(e) && ge(t) ? Si(e + r * (t - e)) : t;
}
function Uk(e, t, r) {
  if (!(!e || !e.length))
    return e.find((n) => n && (typeof t == "function" ? t(n) : _i(n, t)) === r);
}
var SY = (e) => {
  for (var t = e.length, r = 0, n = 0, a = 0, l = 0, u = 1 / 0, s = -1 / 0, f = 0, d = 0, v = 0; v < t; v++) {
    var p, y;
    f = ((p = e[v]) === null || p === void 0 ? void 0 : p.cx) || 0, d = ((y = e[v]) === null || y === void 0 ? void 0 : y.cy) || 0, r += f, n += d, a += f * d, l += f * f, u = Math.min(u, f), s = Math.max(s, f);
  }
  var b = t * l !== r * r ? (t * a - r * n) / (t * l - r * r) : 0;
  return {
    xmin: u,
    xmax: s,
    a: b,
    b: (n - b * r) / t
  };
}, ut = (e) => e === null || typeof e > "u", Eu = (e) => ut(e) ? e : "".concat(e.charAt(0).toUpperCase()).concat(e.slice(1));
function Wt(e) {
  return e != null;
}
function Di() {
}
function fm(e) {
  if (e)
    return {
      x: e.x,
      y: e.y,
      upperWidth: "upperWidth" in e ? e.upperWidth : e.width,
      lowerWidth: "lowerWidth" in e ? e.lowerWidth : e.width,
      width: e.width,
      height: e.height
    };
}
function ab(e, t) {
  var r = Object.keys(e);
  if (Object.getOwnPropertySymbols) {
    var n = Object.getOwnPropertySymbols(e);
    t && (n = n.filter(function(a) {
      return Object.getOwnPropertyDescriptor(e, a).enumerable;
    })), r.push.apply(r, n);
  }
  return r;
}
function en(e) {
  for (var t = 1; t < arguments.length; t++) {
    var r = arguments[t] != null ? arguments[t] : {};
    t % 2 ? ab(Object(r), !0).forEach(function(n) {
      nT(e, n, r[n]);
    }) : Object.getOwnPropertyDescriptors ? Object.defineProperties(e, Object.getOwnPropertyDescriptors(r)) : ab(Object(r)).forEach(function(n) {
      Object.defineProperty(e, n, Object.getOwnPropertyDescriptor(r, n));
    });
  }
  return e;
}
function nT(e, t, r) {
  return (t = iT(t)) in e ? Object.defineProperty(e, t, { value: r, enumerable: !0, configurable: !0, writable: !0 }) : e[t] = r, e;
}
function iT(e) {
  var t = aT(e, "string");
  return typeof t == "symbol" ? t : t + "";
}
function aT(e, t) {
  if (typeof e != "object" || !e) return e;
  var r = e[Symbol.toPrimitive];
  if (r !== void 0) {
    var n = r.call(e, t);
    if (typeof n != "object") return n;
    throw new TypeError("@@toPrimitive must return a primitive value.");
  }
  return (t === "string" ? String : Number)(e);
}
var oT = (e) => {
  var t = e.viewBox, r = e.position, n = e.offset, a = n === void 0 ? 0 : n, l = e.parentViewBox, u = fm(t), s = u.x, f = u.y, d = u.height, v = u.upperWidth, p = u.lowerWidth, y = s, b = s + (v - p) / 2, k = (y + b) / 2, S = (v + p) / 2, w = y + v / 2, _ = d >= 0 ? 1 : -1, O = _ * a, E = _ > 0 ? "end" : "start", P = _ > 0 ? "start" : "end", I = v >= 0 ? 1 : -1, C = I * a, T = I > 0 ? "end" : "start", $ = I > 0 ? "start" : "end", B = l;
  if (r === "top") {
    var F = {
      x: y + v / 2,
      y: f - O,
      horizontalAnchor: "middle",
      verticalAnchor: E
    };
    return B && (F.height = Math.max(f - B.y, 0), F.width = v), F;
  }
  if (r === "bottom") {
    var q = {
      x: b + p / 2,
      y: f + d + O,
      horizontalAnchor: "middle",
      verticalAnchor: P
    };
    return B && (q.height = Math.max(B.y + B.height - (f + d), 0), q.width = p), q;
  }
  if (r === "left") {
    var W = {
      x: k - C,
      y: f + d / 2,
      horizontalAnchor: T,
      verticalAnchor: "middle"
    };
    return B && (W.width = Math.max(W.x - B.x, 0), W.height = d), W;
  }
  if (r === "right") {
    var Q = {
      x: k + S + C,
      y: f + d / 2,
      horizontalAnchor: $,
      verticalAnchor: "middle"
    };
    return B && (Q.width = Math.max(B.x + B.width - Q.x, 0), Q.height = d), Q;
  }
  var V = B ? {
    width: S,
    height: d
  } : {};
  return r === "insideLeft" ? en({
    x: k + C,
    y: f + d / 2,
    horizontalAnchor: $,
    verticalAnchor: "middle"
  }, V) : r === "insideRight" ? en({
    x: k + S - C,
    y: f + d / 2,
    horizontalAnchor: T,
    verticalAnchor: "middle"
  }, V) : r === "insideTop" ? en({
    x: y + v / 2,
    y: f + O,
    horizontalAnchor: "middle",
    verticalAnchor: P
  }, V) : r === "insideBottom" ? en({
    x: b + p / 2,
    y: f + d - O,
    horizontalAnchor: "middle",
    verticalAnchor: E
  }, V) : r === "insideTopLeft" ? en({
    x: y + C,
    y: f + O,
    horizontalAnchor: $,
    verticalAnchor: P
  }, V) : r === "insideTopRight" ? en({
    x: y + v - C,
    y: f + O,
    horizontalAnchor: T,
    verticalAnchor: P
  }, V) : r === "insideBottomLeft" ? en({
    x: b + C,
    y: f + d - O,
    horizontalAnchor: $,
    verticalAnchor: E
  }, V) : r === "insideBottomRight" ? en({
    x: b + p - C,
    y: f + d - O,
    horizontalAnchor: T,
    verticalAnchor: E
  }, V) : r && typeof r == "object" && (ge(r.x) || wa(r.x)) && (ge(r.y) || wa(r.y)) ? en({
    x: s + pn(r.x, S),
    y: f + pn(r.y, d),
    horizontalAnchor: "end",
    verticalAnchor: "end"
  }, V) : en({
    x: w,
    y: f + d / 2,
    horizontalAnchor: "middle",
    verticalAnchor: "middle"
  }, V);
}, lT = ["top", "left", "right", "bottom"];
function Kk(e) {
  return e == null ? !1 : typeof e == "object" ? !0 : lT.some((t) => t === e);
}
var uT = /* @__PURE__ */ x.createContext(null);
const iu = Math.PI, Ap = 2 * iu, la = 1e-6, sT = Ap - la;
function Hk(e) {
  this._ += e[0];
  for (let t = 1, r = e.length; t < r; ++t)
    this._ += arguments[t] + e[t];
}
function cT(e) {
  let t = Math.floor(e);
  if (!(t >= 0)) throw new Error(`invalid digits: ${e}`);
  if (t > 15) return Hk;
  const r = 10 ** t;
  return function(n) {
    this._ += n[0];
    for (let a = 1, l = n.length; a < l; ++a)
      this._ += Math.round(arguments[a] * r) / r + n[a];
  };
}
function Vk(e, t, r, n) {
  return e === r && t === n;
}
function fT(e) {
  const t = Math.floor(e);
  if (!(t <= 15)) return Vk;
  const r = 10 ** t, n = function(a) {
    return Math.round(a * r);
  };
  return function(a, l, u, s) {
    return n(a) === n(u) && n(l) === n(s);
  };
}
class dT {
  constructor(t) {
    this._x0 = this._y0 = // start of current subpath
    this._x1 = this._y1 = null, this._ = "", this._append = t == null ? Hk : cT(t), this._equal = t == null ? Vk : fT(t);
  }
  moveTo(t, r) {
    this._append`M${this._x0 = this._x1 = +t},${this._y0 = this._y1 = +r}`;
  }
  closePath() {
    this._x1 !== null && (this._x1 = this._x0, this._y1 = this._y0, this._append`Z`);
  }
  lineTo(t, r) {
    this._append`L${this._x1 = +t},${this._y1 = +r}`;
  }
  quadraticCurveTo(t, r, n, a) {
    this._append`Q${+t},${+r},${this._x1 = +n},${this._y1 = +a}`;
  }
  bezierCurveTo(t, r, n, a, l, u) {
    this._append`C${+t},${+r},${+n},${+a},${this._x1 = +l},${this._y1 = +u}`;
  }
  arcTo(t, r, n, a, l) {
    if (t = +t, r = +r, n = +n, a = +a, l = +l, l < 0) throw new Error(`negative radius: ${l}`);
    let u = this._x1, s = this._y1, f = n - t, d = a - r, v = u - t, p = s - r, y = v * v + p * p;
    if (this._x1 === null)
      this._append`M${this._x1 = t},${this._y1 = r}`;
    else if (y > la) if (!(Math.abs(p * f - d * v) > la) || !l)
      this._append`L${this._x1 = t},${this._y1 = r}`;
    else {
      let b = n - u, k = a - s, S = f * f + d * d, w = b * b + k * k, _ = Math.sqrt(S), O = Math.sqrt(y), E = l * Math.tan((iu - Math.acos((S + y - w) / (2 * _ * O))) / 2), P = E / O, I = E / _;
      Math.abs(P - 1) > la && this._append`L${t + P * v},${r + P * p}`, this._append`A${l},${l},0,0,${+(p * b > v * k)},${this._x1 = t + I * f},${this._y1 = r + I * d}`;
    }
  }
  arc(t, r, n, a, l, u) {
    if (t = +t, r = +r, n = +n, u = !!u, n < 0) throw new Error(`negative radius: ${n}`);
    let s = n * Math.cos(a), f = n * Math.sin(a), d = t + s, v = r + f, p = 1 ^ u, y = u ? a - l : l - a;
    if (this._x1 === null ? this._append`M${d},${v}` : (Math.abs(this._x1 - d) > la || Math.abs(this._y1 - v) > la) && this._append`L${d},${v}`, !!n) {
      if (y < 0 && (y = y % Ap + Ap), y > sT)
        this._append`A${n},${n},0,1,${p},${t - s},${r - f}A${n},${n},0,1,${p},${this._x1 = d},${this._y1 = v}`;
      else if (y > la) {
        const b = t + n * Math.cos(l), k = r + n * Math.sin(l);
        if (y >= iu && this._equal(d, v, b, k)) {
          y /= 2;
          let S = a + y;
          this._append`A${n},${n},0,${+(y >= iu)},${p},${t + n * Math.cos(S)},${r + n * Math.sin(S)}`;
        }
        this._append`A${n},${n},0,${+(y >= iu)},${p},${this._x1 = b},${this._y1 = k}`;
      }
    }
  }
  rect(t, r, n, a) {
    this._append`M${this._x0 = this._x1 = +t},${this._y0 = this._y1 = +r}h${n = +n}v${+a}h${-n}Z`;
  }
  toString() {
    return this._;
  }
}
function Ve(e) {
  return function() {
    return e;
  };
}
const Yk = Math.cos, Wc = Math.sin, Wr = Math.sqrt, ob = 1e-12, Uc = Math.PI, Yf = 2 * Uc;
function dm(e) {
  let t = 3;
  return e.digits = function(r) {
    if (!arguments.length) return t;
    if (r == null)
      t = null;
    else {
      const n = Math.floor(r);
      if (!(n >= 0)) throw new RangeError(`invalid digits: ${r}`);
      t = n;
    }
    return e;
  }, () => new dT(t);
}
function hm(e) {
  return typeof e == "object" && "length" in e ? e : Array.from(e);
}
function Gk(e) {
  this._context = e;
}
Gk.prototype = {
  areaStart: function() {
    this._line = 0;
  },
  areaEnd: function() {
    this._line = NaN;
  },
  lineStart: function() {
    this._point = 0;
  },
  lineEnd: function() {
    (this._line || this._line !== 0 && this._point === 1) && this._context.closePath(), this._line = 1 - this._line;
  },
  point: function(e, t) {
    switch (e = +e, t = +t, this._point) {
      case 0:
        this._point = 1, this._line ? this._context.lineTo(e, t) : this._context.moveTo(e, t);
        break;
      case 1:
        this._point = 2;
      // falls through
      default:
        this._context.lineTo(e, t);
        break;
    }
  }
};
function Gf(e) {
  return new Gk(e);
}
function qk(e) {
  return e[0];
}
function Xk(e) {
  return e[1];
}
function Zk(e, t) {
  var r = Ve(!0), n = null, a = Gf, l = null, u = dm(s);
  e = typeof e == "function" ? e : e === void 0 ? qk : Ve(e), t = typeof t == "function" ? t : t === void 0 ? Xk : Ve(t);
  function s(f) {
    var d, v = (f = hm(f)).length, p, y = !1, b;
    for (n == null && (l = a(b = u())), d = 0; d <= v; ++d)
      !(d < v && r(p = f[d], d, f)) === y && ((y = !y) ? l.lineStart() : l.lineEnd()), y && l.point(+e(p, d, f), +t(p, d, f));
    if (b) return l = null, b + "" || null;
  }
  return s.x = function(f) {
    return arguments.length ? (e = typeof f == "function" ? f : Ve(+f), s) : e;
  }, s.y = function(f) {
    return arguments.length ? (t = typeof f == "function" ? f : Ve(+f), s) : t;
  }, s.defined = function(f) {
    return arguments.length ? (r = typeof f == "function" ? f : Ve(!!f), s) : r;
  }, s.curve = function(f) {
    return arguments.length ? (a = f, n != null && (l = a(n)), s) : a;
  }, s.context = function(f) {
    return arguments.length ? (f == null ? n = l = null : l = a(n = f), s) : n;
  }, s;
}
function sc(e, t, r) {
  var n = null, a = Ve(!0), l = null, u = Gf, s = null, f = dm(d);
  e = typeof e == "function" ? e : e === void 0 ? qk : Ve(+e), t = typeof t == "function" ? t : Ve(t === void 0 ? 0 : +t), r = typeof r == "function" ? r : r === void 0 ? Xk : Ve(+r);
  function d(p) {
    var y, b, k, S = (p = hm(p)).length, w, _ = !1, O, E = new Array(S), P = new Array(S);
    for (l == null && (s = u(O = f())), y = 0; y <= S; ++y) {
      if (!(y < S && a(w = p[y], y, p)) === _)
        if (_ = !_)
          b = y, s.areaStart(), s.lineStart();
        else {
          for (s.lineEnd(), s.lineStart(), k = y - 1; k >= b; --k)
            s.point(E[k], P[k]);
          s.lineEnd(), s.areaEnd();
        }
      _ && (E[y] = +e(w, y, p), P[y] = +t(w, y, p), s.point(n ? +n(w, y, p) : E[y], r ? +r(w, y, p) : P[y]));
    }
    if (O) return s = null, O + "" || null;
  }
  function v() {
    return Zk().defined(a).curve(u).context(l);
  }
  return d.x = function(p) {
    return arguments.length ? (e = typeof p == "function" ? p : Ve(+p), n = null, d) : e;
  }, d.x0 = function(p) {
    return arguments.length ? (e = typeof p == "function" ? p : Ve(+p), d) : e;
  }, d.x1 = function(p) {
    return arguments.length ? (n = p == null ? null : typeof p == "function" ? p : Ve(+p), d) : n;
  }, d.y = function(p) {
    return arguments.length ? (t = typeof p == "function" ? p : Ve(+p), r = null, d) : t;
  }, d.y0 = function(p) {
    return arguments.length ? (t = typeof p == "function" ? p : Ve(+p), d) : t;
  }, d.y1 = function(p) {
    return arguments.length ? (r = p == null ? null : typeof p == "function" ? p : Ve(+p), d) : r;
  }, d.lineX0 = d.lineY0 = function() {
    return v().x(e).y(t);
  }, d.lineY1 = function() {
    return v().x(e).y(r);
  }, d.lineX1 = function() {
    return v().x(n).y(t);
  }, d.defined = function(p) {
    return arguments.length ? (a = typeof p == "function" ? p : Ve(!!p), d) : a;
  }, d.curve = function(p) {
    return arguments.length ? (u = p, l != null && (s = u(l)), d) : u;
  }, d.context = function(p) {
    return arguments.length ? (p == null ? l = s = null : s = u(l = p), d) : l;
  }, d;
}
class Qk {
  constructor(t, r) {
    this._context = t, this._x = r;
  }
  areaStart() {
    this._line = 0;
  }
  areaEnd() {
    this._line = NaN;
  }
  lineStart() {
    this._point = 0;
  }
  lineEnd() {
    (this._line || this._line !== 0 && this._point === 1) && this._context.closePath(), this._line = 1 - this._line;
  }
  point(t, r) {
    switch (t = +t, r = +r, this._point) {
      case 0: {
        this._point = 1, this._line ? this._context.lineTo(t, r) : this._context.moveTo(t, r);
        break;
      }
      case 1:
        this._point = 2;
      // falls through
      default: {
        this._x ? this._context.bezierCurveTo(this._x0 = (this._x0 + t) / 2, this._y0, this._x0, r, t, r) : this._context.bezierCurveTo(this._x0, this._y0 = (this._y0 + r) / 2, t, this._y0, t, r);
        break;
      }
    }
    this._x0 = t, this._y0 = r;
  }
}
function hT(e) {
  return new Qk(e, !0);
}
function vT(e) {
  return new Qk(e, !1);
}
var vm = {
  draw(e, t) {
    const r = Wr(t / Uc);
    e.moveTo(r, 0), e.arc(0, 0, r, 0, Yf);
  }
}, pT = {
  draw(e, t) {
    const r = Wr(t / 5) / 2;
    e.moveTo(-3 * r, -r), e.lineTo(-r, -r), e.lineTo(-r, -3 * r), e.lineTo(r, -3 * r), e.lineTo(r, -r), e.lineTo(3 * r, -r), e.lineTo(3 * r, r), e.lineTo(r, r), e.lineTo(r, 3 * r), e.lineTo(-r, 3 * r), e.lineTo(-r, r), e.lineTo(-3 * r, r), e.closePath();
  }
};
const Jk = Wr(1 / 3), mT = Jk * 2;
var yT = {
  draw(e, t) {
    const r = Wr(t / mT), n = r * Jk;
    e.moveTo(0, -r), e.lineTo(n, 0), e.lineTo(0, r), e.lineTo(-n, 0), e.closePath();
  }
}, gT = {
  draw(e, t) {
    const r = Wr(t), n = -r / 2;
    e.rect(n, n, r, r);
  }
};
const xT = 0.8908130915292852, eA = Wc(Uc / 10) / Wc(7 * Uc / 10), bT = Wc(Yf / 10) * eA, wT = -Yk(Yf / 10) * eA;
var ST = {
  draw(e, t) {
    const r = Wr(t * xT), n = bT * r, a = wT * r;
    e.moveTo(0, -r), e.lineTo(n, a);
    for (let l = 1; l < 5; ++l) {
      const u = Yf * l / 5, s = Yk(u), f = Wc(u);
      e.lineTo(f * r, -s * r), e.lineTo(s * n - f * a, f * n + s * a);
    }
    e.closePath();
  }
};
const Dv = Wr(3);
var kT = {
  draw(e, t) {
    const r = -Wr(t / (Dv * 3));
    e.moveTo(0, r * 2), e.lineTo(-Dv * r, -r), e.lineTo(Dv * r, -r), e.closePath();
  }
};
const br = -0.5, wr = Wr(3) / 2, _p = 1 / Wr(12), AT = (_p / 2 + 1) * 3;
var _T = {
  draw(e, t) {
    const r = Wr(t / AT), n = r / 2, a = r * _p, l = n, u = r * _p + r, s = -l, f = u;
    e.moveTo(n, a), e.lineTo(l, u), e.lineTo(s, f), e.lineTo(br * n - wr * a, wr * n + br * a), e.lineTo(br * l - wr * u, wr * l + br * u), e.lineTo(br * s - wr * f, wr * s + br * f), e.lineTo(br * n + wr * a, br * a - wr * n), e.lineTo(br * l + wr * u, br * u - wr * l), e.lineTo(br * s + wr * f, br * f - wr * s), e.closePath();
  }
};
function PT(e, t) {
  let r = null, n = dm(a);
  e = typeof e == "function" ? e : Ve(e || vm), t = typeof t == "function" ? t : Ve(t === void 0 ? 64 : +t);
  function a() {
    let l;
    if (r || (r = l = n()), e.apply(this, arguments).draw(r, +t.apply(this, arguments)), l) return r = null, l + "" || null;
  }
  return a.type = function(l) {
    return arguments.length ? (e = typeof l == "function" ? l : Ve(l), a) : e;
  }, a.size = function(l) {
    return arguments.length ? (t = typeof l == "function" ? l : Ve(+l), a) : t;
  }, a.context = function(l) {
    return arguments.length ? (r = l ?? null, a) : r;
  }, a;
}
function Pi() {
}
function Kc(e, t, r) {
  e._context.bezierCurveTo(
    (2 * e._x0 + e._x1) / 3,
    (2 * e._y0 + e._y1) / 3,
    (e._x0 + 2 * e._x1) / 3,
    (e._y0 + 2 * e._y1) / 3,
    (e._x0 + 4 * e._x1 + t) / 6,
    (e._y0 + 4 * e._y1 + r) / 6
  );
}
function qf(e) {
  this._context = e;
}
qf.prototype = {
  areaStart: function() {
    this._line = 0;
  },
  areaEnd: function() {
    this._line = NaN;
  },
  lineStart: function() {
    this._x0 = this._x1 = this._y0 = this._y1 = NaN, this._point = 0;
  },
  lineEnd: function() {
    switch (this._point) {
      case 3:
        Kc(this, this._x1, this._y1);
      // falls through
      case 2:
        this._context.lineTo(this._x1, this._y1);
        break;
    }
    (this._line || this._line !== 0 && this._point === 1) && this._context.closePath(), this._line = 1 - this._line;
  },
  point: function(e, t) {
    switch (e = +e, t = +t, this._point) {
      case 0:
        this._point = 1, this._line ? this._context.lineTo(e, t) : this._context.moveTo(e, t);
        break;
      case 1:
        this._point = 2;
        break;
      case 2:
        this._point = 3, this._context.lineTo((5 * this._x0 + this._x1) / 6, (5 * this._y0 + this._y1) / 6);
      // falls through
      default:
        Kc(this, e, t);
        break;
    }
    this._x0 = this._x1, this._x1 = e, this._y0 = this._y1, this._y1 = t;
  }
};
function OT(e) {
  return new qf(e);
}
function tA(e) {
  this._context = e;
}
tA.prototype = {
  areaStart: Pi,
  areaEnd: Pi,
  lineStart: function() {
    this._x0 = this._x1 = this._x2 = this._x3 = this._x4 = this._y0 = this._y1 = this._y2 = this._y3 = this._y4 = NaN, this._point = 0;
  },
  lineEnd: function() {
    switch (this._point) {
      case 1: {
        this._context.moveTo(this._x2, this._y2), this._context.closePath();
        break;
      }
      case 2: {
        this._context.moveTo((this._x2 + 2 * this._x3) / 3, (this._y2 + 2 * this._y3) / 3), this._context.lineTo((this._x3 + 2 * this._x2) / 3, (this._y3 + 2 * this._y2) / 3), this._context.closePath();
        break;
      }
      case 3: {
        this.point(this._x2, this._y2), this.point(this._x3, this._y3), this.point(this._x4, this._y4);
        break;
      }
    }
  },
  point: function(e, t) {
    switch (e = +e, t = +t, this._point) {
      case 0:
        this._point = 1, this._x2 = e, this._y2 = t;
        break;
      case 1:
        this._point = 2, this._x3 = e, this._y3 = t;
        break;
      case 2:
        this._point = 3, this._x4 = e, this._y4 = t, this._context.moveTo((this._x0 + 4 * this._x1 + e) / 6, (this._y0 + 4 * this._y1 + t) / 6);
        break;
      default:
        Kc(this, e, t);
        break;
    }
    this._x0 = this._x1, this._x1 = e, this._y0 = this._y1, this._y1 = t;
  }
};
function ET(e) {
  return new tA(e);
}
function rA(e) {
  this._context = e;
}
rA.prototype = {
  areaStart: function() {
    this._line = 0;
  },
  areaEnd: function() {
    this._line = NaN;
  },
  lineStart: function() {
    this._x0 = this._x1 = this._y0 = this._y1 = NaN, this._point = 0;
  },
  lineEnd: function() {
    (this._line || this._line !== 0 && this._point === 3) && this._context.closePath(), this._line = 1 - this._line;
  },
  point: function(e, t) {
    switch (e = +e, t = +t, this._point) {
      case 0:
        this._point = 1;
        break;
      case 1:
        this._point = 2;
        break;
      case 2:
        this._point = 3;
        var r = (this._x0 + 4 * this._x1 + e) / 6, n = (this._y0 + 4 * this._y1 + t) / 6;
        this._line ? this._context.lineTo(r, n) : this._context.moveTo(r, n);
        break;
      case 3:
        this._point = 4;
      // falls through
      default:
        Kc(this, e, t);
        break;
    }
    this._x0 = this._x1, this._x1 = e, this._y0 = this._y1, this._y1 = t;
  }
};
function CT(e) {
  return new rA(e);
}
function nA(e, t) {
  this._basis = new qf(e), this._beta = t;
}
nA.prototype = {
  lineStart: function() {
    this._x = [], this._y = [], this._basis.lineStart();
  },
  lineEnd: function() {
    var e = this._x, t = this._y, r = e.length - 1;
    if (r > 0)
      for (var n = e[0], a = t[0], l = e[r] - n, u = t[r] - a, s = -1, f; ++s <= r; )
        f = s / r, this._basis.point(
          this._beta * e[s] + (1 - this._beta) * (n + f * l),
          this._beta * t[s] + (1 - this._beta) * (a + f * u)
        );
    this._x = this._y = null, this._basis.lineEnd();
  },
  point: function(e, t) {
    this._x.push(+e), this._y.push(+t);
  }
};
(function e(t) {
  function r(n) {
    return t === 1 ? new qf(n) : new nA(n, t);
  }
  return r.beta = function(n) {
    return e(+n);
  }, r;
})(0.85);
function Hc(e, t, r) {
  e._context.bezierCurveTo(
    e._x1 + e._k * (e._x2 - e._x0),
    e._y1 + e._k * (e._y2 - e._y0),
    e._x2 + e._k * (e._x1 - t),
    e._y2 + e._k * (e._y1 - r),
    e._x2,
    e._y2
  );
}
function pm(e, t) {
  this._context = e, this._k = (1 - t) / 6;
}
pm.prototype = {
  areaStart: function() {
    this._line = 0;
  },
  areaEnd: function() {
    this._line = NaN;
  },
  lineStart: function() {
    this._x0 = this._x1 = this._x2 = this._y0 = this._y1 = this._y2 = NaN, this._point = 0;
  },
  lineEnd: function() {
    switch (this._point) {
      case 2:
        this._context.lineTo(this._x2, this._y2);
        break;
      case 3:
        Hc(this, this._x1, this._y1);
        break;
    }
    (this._line || this._line !== 0 && this._point === 1) && this._context.closePath(), this._line = 1 - this._line;
  },
  point: function(e, t) {
    switch (e = +e, t = +t, this._point) {
      case 0:
        this._point = 1, this._line ? this._context.lineTo(e, t) : this._context.moveTo(e, t);
        break;
      case 1:
        this._point = 2, this._x1 = e, this._y1 = t;
        break;
      case 2:
        this._point = 3;
      // falls through
      default:
        Hc(this, e, t);
        break;
    }
    this._x0 = this._x1, this._x1 = this._x2, this._x2 = e, this._y0 = this._y1, this._y1 = this._y2, this._y2 = t;
  }
};
(function e(t) {
  function r(n) {
    return new pm(n, t);
  }
  return r.tension = function(n) {
    return e(+n);
  }, r;
})(0);
function mm(e, t) {
  this._context = e, this._k = (1 - t) / 6;
}
mm.prototype = {
  areaStart: Pi,
  areaEnd: Pi,
  lineStart: function() {
    this._x0 = this._x1 = this._x2 = this._x3 = this._x4 = this._x5 = this._y0 = this._y1 = this._y2 = this._y3 = this._y4 = this._y5 = NaN, this._point = 0;
  },
  lineEnd: function() {
    switch (this._point) {
      case 1: {
        this._context.moveTo(this._x3, this._y3), this._context.closePath();
        break;
      }
      case 2: {
        this._context.lineTo(this._x3, this._y3), this._context.closePath();
        break;
      }
      case 3: {
        this.point(this._x3, this._y3), this.point(this._x4, this._y4), this.point(this._x5, this._y5);
        break;
      }
    }
  },
  point: function(e, t) {
    switch (e = +e, t = +t, this._point) {
      case 0:
        this._point = 1, this._x3 = e, this._y3 = t;
        break;
      case 1:
        this._point = 2, this._context.moveTo(this._x4 = e, this._y4 = t);
        break;
      case 2:
        this._point = 3, this._x5 = e, this._y5 = t;
        break;
      default:
        Hc(this, e, t);
        break;
    }
    this._x0 = this._x1, this._x1 = this._x2, this._x2 = e, this._y0 = this._y1, this._y1 = this._y2, this._y2 = t;
  }
};
(function e(t) {
  function r(n) {
    return new mm(n, t);
  }
  return r.tension = function(n) {
    return e(+n);
  }, r;
})(0);
function ym(e, t) {
  this._context = e, this._k = (1 - t) / 6;
}
ym.prototype = {
  areaStart: function() {
    this._line = 0;
  },
  areaEnd: function() {
    this._line = NaN;
  },
  lineStart: function() {
    this._x0 = this._x1 = this._x2 = this._y0 = this._y1 = this._y2 = NaN, this._point = 0;
  },
  lineEnd: function() {
    (this._line || this._line !== 0 && this._point === 3) && this._context.closePath(), this._line = 1 - this._line;
  },
  point: function(e, t) {
    switch (e = +e, t = +t, this._point) {
      case 0:
        this._point = 1;
        break;
      case 1:
        this._point = 2;
        break;
      case 2:
        this._point = 3, this._line ? this._context.lineTo(this._x2, this._y2) : this._context.moveTo(this._x2, this._y2);
        break;
      case 3:
        this._point = 4;
      // falls through
      default:
        Hc(this, e, t);
        break;
    }
    this._x0 = this._x1, this._x1 = this._x2, this._x2 = e, this._y0 = this._y1, this._y1 = this._y2, this._y2 = t;
  }
};
(function e(t) {
  function r(n) {
    return new ym(n, t);
  }
  return r.tension = function(n) {
    return e(+n);
  }, r;
})(0);
function gm(e, t, r) {
  var n = e._x1, a = e._y1, l = e._x2, u = e._y2;
  if (e._l01_a > ob) {
    var s = 2 * e._l01_2a + 3 * e._l01_a * e._l12_a + e._l12_2a, f = 3 * e._l01_a * (e._l01_a + e._l12_a);
    n = (n * s - e._x0 * e._l12_2a + e._x2 * e._l01_2a) / f, a = (a * s - e._y0 * e._l12_2a + e._y2 * e._l01_2a) / f;
  }
  if (e._l23_a > ob) {
    var d = 2 * e._l23_2a + 3 * e._l23_a * e._l12_a + e._l12_2a, v = 3 * e._l23_a * (e._l23_a + e._l12_a);
    l = (l * d + e._x1 * e._l23_2a - t * e._l12_2a) / v, u = (u * d + e._y1 * e._l23_2a - r * e._l12_2a) / v;
  }
  e._context.bezierCurveTo(n, a, l, u, e._x2, e._y2);
}
function iA(e, t) {
  this._context = e, this._alpha = t;
}
iA.prototype = {
  areaStart: function() {
    this._line = 0;
  },
  areaEnd: function() {
    this._line = NaN;
  },
  lineStart: function() {
    this._x0 = this._x1 = this._x2 = this._y0 = this._y1 = this._y2 = NaN, this._l01_a = this._l12_a = this._l23_a = this._l01_2a = this._l12_2a = this._l23_2a = this._point = 0;
  },
  lineEnd: function() {
    switch (this._point) {
      case 2:
        this._context.lineTo(this._x2, this._y2);
        break;
      case 3:
        this.point(this._x2, this._y2);
        break;
    }
    (this._line || this._line !== 0 && this._point === 1) && this._context.closePath(), this._line = 1 - this._line;
  },
  point: function(e, t) {
    if (e = +e, t = +t, this._point) {
      var r = this._x2 - e, n = this._y2 - t;
      this._l23_a = Math.sqrt(this._l23_2a = Math.pow(r * r + n * n, this._alpha));
    }
    switch (this._point) {
      case 0:
        this._point = 1, this._line ? this._context.lineTo(e, t) : this._context.moveTo(e, t);
        break;
      case 1:
        this._point = 2;
        break;
      case 2:
        this._point = 3;
      // falls through
      default:
        gm(this, e, t);
        break;
    }
    this._l01_a = this._l12_a, this._l12_a = this._l23_a, this._l01_2a = this._l12_2a, this._l12_2a = this._l23_2a, this._x0 = this._x1, this._x1 = this._x2, this._x2 = e, this._y0 = this._y1, this._y1 = this._y2, this._y2 = t;
  }
};
(function e(t) {
  function r(n) {
    return t ? new iA(n, t) : new pm(n, 0);
  }
  return r.alpha = function(n) {
    return e(+n);
  }, r;
})(0.5);
function aA(e, t) {
  this._context = e, this._alpha = t;
}
aA.prototype = {
  areaStart: Pi,
  areaEnd: Pi,
  lineStart: function() {
    this._x0 = this._x1 = this._x2 = this._x3 = this._x4 = this._x5 = this._y0 = this._y1 = this._y2 = this._y3 = this._y4 = this._y5 = NaN, this._l01_a = this._l12_a = this._l23_a = this._l01_2a = this._l12_2a = this._l23_2a = this._point = 0;
  },
  lineEnd: function() {
    switch (this._point) {
      case 1: {
        this._context.moveTo(this._x3, this._y3), this._context.closePath();
        break;
      }
      case 2: {
        this._context.lineTo(this._x3, this._y3), this._context.closePath();
        break;
      }
      case 3: {
        this.point(this._x3, this._y3), this.point(this._x4, this._y4), this.point(this._x5, this._y5);
        break;
      }
    }
  },
  point: function(e, t) {
    if (e = +e, t = +t, this._point) {
      var r = this._x2 - e, n = this._y2 - t;
      this._l23_a = Math.sqrt(this._l23_2a = Math.pow(r * r + n * n, this._alpha));
    }
    switch (this._point) {
      case 0:
        this._point = 1, this._x3 = e, this._y3 = t;
        break;
      case 1:
        this._point = 2, this._context.moveTo(this._x4 = e, this._y4 = t);
        break;
      case 2:
        this._point = 3, this._x5 = e, this._y5 = t;
        break;
      default:
        gm(this, e, t);
        break;
    }
    this._l01_a = this._l12_a, this._l12_a = this._l23_a, this._l01_2a = this._l12_2a, this._l12_2a = this._l23_2a, this._x0 = this._x1, this._x1 = this._x2, this._x2 = e, this._y0 = this._y1, this._y1 = this._y2, this._y2 = t;
  }
};
(function e(t) {
  function r(n) {
    return t ? new aA(n, t) : new mm(n, 0);
  }
  return r.alpha = function(n) {
    return e(+n);
  }, r;
})(0.5);
function oA(e, t) {
  this._context = e, this._alpha = t;
}
oA.prototype = {
  areaStart: function() {
    this._line = 0;
  },
  areaEnd: function() {
    this._line = NaN;
  },
  lineStart: function() {
    this._x0 = this._x1 = this._x2 = this._y0 = this._y1 = this._y2 = NaN, this._l01_a = this._l12_a = this._l23_a = this._l01_2a = this._l12_2a = this._l23_2a = this._point = 0;
  },
  lineEnd: function() {
    (this._line || this._line !== 0 && this._point === 3) && this._context.closePath(), this._line = 1 - this._line;
  },
  point: function(e, t) {
    if (e = +e, t = +t, this._point) {
      var r = this._x2 - e, n = this._y2 - t;
      this._l23_a = Math.sqrt(this._l23_2a = Math.pow(r * r + n * n, this._alpha));
    }
    switch (this._point) {
      case 0:
        this._point = 1;
        break;
      case 1:
        this._point = 2;
        break;
      case 2:
        this._point = 3, this._line ? this._context.lineTo(this._x2, this._y2) : this._context.moveTo(this._x2, this._y2);
        break;
      case 3:
        this._point = 4;
      // falls through
      default:
        gm(this, e, t);
        break;
    }
    this._l01_a = this._l12_a, this._l12_a = this._l23_a, this._l01_2a = this._l12_2a, this._l12_2a = this._l23_2a, this._x0 = this._x1, this._x1 = this._x2, this._x2 = e, this._y0 = this._y1, this._y1 = this._y2, this._y2 = t;
  }
};
(function e(t) {
  function r(n) {
    return t ? new oA(n, t) : new ym(n, 0);
  }
  return r.alpha = function(n) {
    return e(+n);
  }, r;
})(0.5);
function lA(e) {
  this._context = e;
}
lA.prototype = {
  areaStart: Pi,
  areaEnd: Pi,
  lineStart: function() {
    this._point = 0;
  },
  lineEnd: function() {
    this._point && this._context.closePath();
  },
  point: function(e, t) {
    e = +e, t = +t, this._point ? this._context.lineTo(e, t) : (this._point = 1, this._context.moveTo(e, t));
  }
};
function IT(e) {
  return new lA(e);
}
function lb(e) {
  return e < 0 ? -1 : 1;
}
function ub(e, t, r) {
  var n = e._x1 - e._x0, a = t - e._x1, l = (e._y1 - e._y0) / (n || a < 0 && -0), u = (r - e._y1) / (a || n < 0 && -0), s = (l * a + u * n) / (n + a);
  return (lb(l) + lb(u)) * Math.min(Math.abs(l), Math.abs(u), 0.5 * Math.abs(s)) || 0;
}
function sb(e, t) {
  var r = e._x1 - e._x0;
  return r ? (3 * (e._y1 - e._y0) / r - t) / 2 : t;
}
function Nv(e, t, r) {
  var n = e._x0, a = e._y0, l = e._x1, u = e._y1, s = (l - n) / 3;
  e._context.bezierCurveTo(n + s, a + s * t, l - s, u - s * r, l, u);
}
function Vc(e) {
  this._context = e;
}
Vc.prototype = {
  areaStart: function() {
    this._line = 0;
  },
  areaEnd: function() {
    this._line = NaN;
  },
  lineStart: function() {
    this._x0 = this._x1 = this._y0 = this._y1 = this._t0 = NaN, this._point = 0;
  },
  lineEnd: function() {
    switch (this._point) {
      case 2:
        this._context.lineTo(this._x1, this._y1);
        break;
      case 3:
        Nv(this, this._t0, sb(this, this._t0));
        break;
    }
    (this._line || this._line !== 0 && this._point === 1) && this._context.closePath(), this._line = 1 - this._line;
  },
  point: function(e, t) {
    var r = NaN;
    if (e = +e, t = +t, !(e === this._x1 && t === this._y1)) {
      switch (this._point) {
        case 0:
          this._point = 1, this._line ? this._context.lineTo(e, t) : this._context.moveTo(e, t);
          break;
        case 1:
          this._point = 2;
          break;
        case 2:
          this._point = 3, Nv(this, sb(this, r = ub(this, e, t)), r);
          break;
        default:
          Nv(this, this._t0, r = ub(this, e, t));
          break;
      }
      this._x0 = this._x1, this._x1 = e, this._y0 = this._y1, this._y1 = t, this._t0 = r;
    }
  }
};
function uA(e) {
  this._context = new sA(e);
}
(uA.prototype = Object.create(Vc.prototype)).point = function(e, t) {
  Vc.prototype.point.call(this, t, e);
};
function sA(e) {
  this._context = e;
}
sA.prototype = {
  moveTo: function(e, t) {
    this._context.moveTo(t, e);
  },
  closePath: function() {
    this._context.closePath();
  },
  lineTo: function(e, t) {
    this._context.lineTo(t, e);
  },
  bezierCurveTo: function(e, t, r, n, a, l) {
    this._context.bezierCurveTo(t, e, n, r, l, a);
  }
};
function jT(e) {
  return new Vc(e);
}
function TT(e) {
  return new uA(e);
}
function cA(e) {
  this._context = e;
}
cA.prototype = {
  areaStart: function() {
    this._line = 0;
  },
  areaEnd: function() {
    this._line = NaN;
  },
  lineStart: function() {
    this._x = [], this._y = [];
  },
  lineEnd: function() {
    var e = this._x, t = this._y, r = e.length;
    if (r)
      if (this._line ? this._context.lineTo(e[0], t[0]) : this._context.moveTo(e[0], t[0]), r === 2)
        this._context.lineTo(e[1], t[1]);
      else
        for (var n = cb(e), a = cb(t), l = 0, u = 1; u < r; ++l, ++u)
          this._context.bezierCurveTo(n[0][l], a[0][l], n[1][l], a[1][l], e[u], t[u]);
    (this._line || this._line !== 0 && r === 1) && this._context.closePath(), this._line = 1 - this._line, this._x = this._y = null;
  },
  point: function(e, t) {
    this._x.push(+e), this._y.push(+t);
  }
};
function cb(e) {
  var t, r = e.length - 1, n, a = new Array(r), l = new Array(r), u = new Array(r);
  for (a[0] = 0, l[0] = 2, u[0] = e[0] + 2 * e[1], t = 1; t < r - 1; ++t) a[t] = 1, l[t] = 4, u[t] = 4 * e[t] + 2 * e[t + 1];
  for (a[r - 1] = 2, l[r - 1] = 7, u[r - 1] = 8 * e[r - 1] + e[r], t = 1; t < r; ++t) n = a[t] / l[t - 1], l[t] -= n, u[t] -= n * u[t - 1];
  for (a[r - 1] = u[r - 1] / l[r - 1], t = r - 2; t >= 0; --t) a[t] = (u[t] - a[t + 1]) / l[t];
  for (l[r - 1] = (e[r] + a[r - 1]) / 2, t = 0; t < r - 1; ++t) l[t] = 2 * e[t + 1] - a[t + 1];
  return [a, l];
}
function MT(e) {
  return new cA(e);
}
function Xf(e, t) {
  this._context = e, this._t = t;
}
Xf.prototype = {
  areaStart: function() {
    this._line = 0;
  },
  areaEnd: function() {
    this._line = NaN;
  },
  lineStart: function() {
    this._x = this._y = NaN, this._point = 0;
  },
  lineEnd: function() {
    0 < this._t && this._t < 1 && this._point === 2 && this._context.lineTo(this._x, this._y), (this._line || this._line !== 0 && this._point === 1) && this._context.closePath(), this._line >= 0 && (this._t = 1 - this._t, this._line = 1 - this._line);
  },
  point: function(e, t) {
    switch (e = +e, t = +t, this._point) {
      case 0:
        this._point = 1, this._line ? this._context.lineTo(e, t) : this._context.moveTo(e, t);
        break;
      case 1:
        this._point = 2;
      // falls through
      default: {
        if (this._t <= 0)
          this._context.lineTo(this._x, t), this._context.lineTo(e, t);
        else {
          var r = this._x * (1 - this._t) + e * this._t;
          this._context.lineTo(r, this._y), this._context.lineTo(r, t);
        }
        break;
      }
    }
    this._x = e, this._y = t;
  }
};
function DT(e) {
  return new Xf(e, 0.5);
}
function NT(e) {
  return new Xf(e, 0);
}
function $T(e) {
  return new Xf(e, 1);
}
function Sa(e, t) {
  if ((u = e.length) > 1)
    for (var r = 1, n, a, l = e[t[0]], u, s = l.length; r < u; ++r)
      for (a = l, l = e[t[r]], n = 0; n < s; ++n)
        l[n][1] += l[n][0] = isNaN(a[n][1]) ? a[n][0] : a[n][1];
}
function Pp(e) {
  for (var t = e.length, r = new Array(t); --t >= 0; ) r[t] = t;
  return r;
}
function RT(e, t) {
  return e[t];
}
function LT(e) {
  const t = [];
  return t.key = e, t;
}
function zT() {
  var e = Ve([]), t = Pp, r = Sa, n = RT;
  function a(l) {
    var u = Array.from(e.apply(this, arguments), LT), s, f = u.length, d = -1, v;
    for (const p of l)
      for (s = 0, ++d; s < f; ++s)
        (u[s][d] = [0, +n(p, u[s].key, d, l)]).data = p;
    for (s = 0, v = hm(t(u)); s < f; ++s)
      u[v[s]].index = s;
    return r(u, v), u;
  }
  return a.keys = function(l) {
    return arguments.length ? (e = typeof l == "function" ? l : Ve(Array.from(l)), a) : e;
  }, a.value = function(l) {
    return arguments.length ? (n = typeof l == "function" ? l : Ve(+l), a) : n;
  }, a.order = function(l) {
    return arguments.length ? (t = l == null ? Pp : typeof l == "function" ? l : Ve(Array.from(l)), a) : t;
  }, a.offset = function(l) {
    return arguments.length ? (r = l ?? Sa, a) : r;
  }, a;
}
function FT(e, t) {
  if ((n = e.length) > 0) {
    for (var r, n, a = 0, l = e[0].length, u; a < l; ++a) {
      for (u = r = 0; r < n; ++r) u += e[r][a][1] || 0;
      if (u) for (r = 0; r < n; ++r) e[r][a][1] /= u;
    }
    Sa(e, t);
  }
}
function BT(e, t) {
  if ((a = e.length) > 0) {
    for (var r = 0, n = e[t[0]], a, l = n.length; r < l; ++r) {
      for (var u = 0, s = 0; u < a; ++u) s += e[u][r][1] || 0;
      n[r][1] += n[r][0] = -s / 2;
    }
    Sa(e, t);
  }
}
function WT(e, t) {
  if (!(!((u = e.length) > 0) || !((l = (a = e[t[0]]).length) > 0))) {
    for (var r = 0, n = 1, a, l, u; n < l; ++n) {
      for (var s = 0, f = 0, d = 0; s < u; ++s) {
        for (var v = e[t[s]], p = v[n][1] || 0, y = v[n - 1][1] || 0, b = (p - y) / 2, k = 0; k < s; ++k) {
          var S = e[t[k]], w = S[n][1] || 0, _ = S[n - 1][1] || 0;
          b += w - _;
        }
        f += p, d += b * p;
      }
      a[n - 1][1] += a[n - 1][0] = r, f && (r -= d / f);
    }
    a[n - 1][1] += a[n - 1][0] = r, Sa(e, t);
  }
}
var $v;
function UT(e, t) {
  return YT(e) || VT(e, t) || HT(e, t) || KT();
}
function KT() {
  throw new TypeError(`Invalid attempt to destructure non-iterable instance.
In order to be iterable, non-array objects must have a [Symbol.iterator]() method.`);
}
function HT(e, t) {
  if (e) {
    if (typeof e == "string") return fb(e, t);
    var r = {}.toString.call(e).slice(8, -1);
    return r === "Object" && e.constructor && (r = e.constructor.name), r === "Map" || r === "Set" ? Array.from(e) : r === "Arguments" || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(r) ? fb(e, t) : void 0;
  }
}
function fb(e, t) {
  (t == null || t > e.length) && (t = e.length);
  for (var r = 0, n = Array(t); r < t; r++) n[r] = e[r];
  return n;
}
function VT(e, t) {
  var r = e == null ? null : typeof Symbol < "u" && e[Symbol.iterator] || e["@@iterator"];
  if (r != null) {
    var n, a, l, u, s = [], f = !0, d = !1;
    try {
      if (l = (r = r.call(e)).next, t !== 0) for (; !(f = (n = l.call(r)).done) && (s.push(n.value), s.length !== t); f = !0) ;
    } catch (v) {
      d = !0, a = v;
    } finally {
      try {
        if (!f && r.return != null && (u = r.return(), Object(u) !== u)) return;
      } finally {
        if (d) throw a;
      }
    }
    return s;
  }
}
function YT(e) {
  if (Array.isArray(e)) return e;
}
var GT = () => {
  var e = x.useState(() => Bc("uid-")), t = UT(e, 1), r = t[0];
  return r;
}, xm = ($v = pj.useId) !== null && $v !== void 0 ? $v : GT;
function Cu(e, t) {
  var r = xm();
  return t || (e ? "".concat(e, "-").concat(r) : r);
}
var fA = /* @__PURE__ */ x.createContext(void 0), kY = fA.Provider, Er = () => x.useContext(fA);
function bm(e) {
  var t;
  if (e != null) {
    if (e.pageBackground != null)
      return e.pageBackground;
    var r = (t = e.chart) === null || t === void 0 ? void 0 : t.backgroundColor;
    return typeof r == "string" ? r : void 0;
  }
}
var qT = ["fill", "active"];
function XT(e, t) {
  if (e == null) return {};
  var r, n, a = ZT(e, t);
  if (Object.getOwnPropertySymbols) {
    var l = Object.getOwnPropertySymbols(e);
    for (n = 0; n < l.length; n++) r = l[n], t.indexOf(r) === -1 && {}.propertyIsEnumerable.call(e, r) && (a[r] = e[r]);
  }
  return a;
}
function ZT(e, t) {
  if (e == null) return {};
  var r = {};
  for (var n in e) if ({}.hasOwnProperty.call(e, n)) {
    if (t.indexOf(n) !== -1) continue;
    r[n] = e[n];
  }
  return r;
}
function Ao(e) {
  return typeof e == "object" && e != null ? e : void 0;
}
function QT(e) {
  var t, r;
  return (t = (r = Ao(e)) === null || r === void 0 ? void 0 : r.color) !== null && t !== void 0 ? t : typeof e == "string" ? e : void 0;
}
function JT(e) {
  var t;
  return Ao(e.fill) == null && Ao((t = e.active) === null || t === void 0 ? void 0 : t.fill) == null;
}
var db = /* @__PURE__ */ new WeakMap();
function Iu(e) {
  if (e != null) {
    if (JT(e))
      return e;
    var t = db.get(e);
    if (t != null)
      return t;
    var r = e.fill, n = e.active, a = XT(e, qT), l = a, u = QT(r);
    return u != null && (l.fill = u), n != null && (l.active = Iu(n)), db.set(e, l), l;
  }
}
var hb = /* @__PURE__ */ new WeakMap();
function AY(e) {
  if (e != null) {
    var t = hb.get(e);
    if (t != null)
      return t;
    var r = e.map((n) => Iu(n));
    return hb.set(e, r), r;
  }
}
function eM(e) {
  var t, r = Er();
  return r == null ? void 0 : Ao((t = e(r)) === null || t === void 0 ? void 0 : t.fill);
}
function vb(e, t) {
  var r = Object.keys(e);
  if (Object.getOwnPropertySymbols) {
    var n = Object.getOwnPropertySymbols(e);
    t && (n = n.filter(function(a) {
      return Object.getOwnPropertyDescriptor(e, a).enumerable;
    })), r.push.apply(r, n);
  }
  return r;
}
function Rv(e) {
  for (var t = 1; t < arguments.length; t++) {
    var r = arguments[t] != null ? arguments[t] : {};
    t % 2 ? vb(Object(r), !0).forEach(function(n) {
      tM(e, n, r[n]);
    }) : Object.getOwnPropertyDescriptors ? Object.defineProperties(e, Object.getOwnPropertyDescriptors(r)) : vb(Object(r)).forEach(function(n) {
      Object.defineProperty(e, n, Object.getOwnPropertyDescriptor(r, n));
    });
  }
  return e;
}
function tM(e, t, r) {
  return (t = rM(t)) in e ? Object.defineProperty(e, t, { value: r, enumerable: !0, configurable: !0, writable: !0 }) : e[t] = r, e;
}
function rM(e) {
  var t = nM(e, "string");
  return typeof t == "symbol" ? t : t + "";
}
function nM(e, t) {
  if (typeof e != "object" || !e) return e;
  var r = e[Symbol.toPrimitive];
  if (r !== void 0) {
    var n = r.call(e, t);
    if (typeof n != "object") return n;
    throw new TypeError("@@toPrimitive must return a primitive value.");
  }
  return (t === "string" ? String : Number)(e);
}
function $o(e) {
  return "url(#".concat(e, ")");
}
function ju(e) {
  return e == null || typeof e == "string" ? {
    color: e,
    fillObject: void 0
  } : {
    color: e.color,
    fillObject: e
  };
}
function Zf(e) {
  return "".concat(e, "-fill");
}
function Ro(e) {
  var t = e.id, r = e.fillObject, n = e.color, a = e.bounds, l = r.definition;
  return /* @__PURE__ */ x.createElement(l, {
    id: t,
    color: n,
    bounds: a
  });
}
var pb = /* @__PURE__ */ new WeakMap();
function iM(e) {
  return typeof e == "function" || e != null && typeof e == "object" && "$$typeof" in e;
}
function Ur(e) {
  if (e == null || typeof e != "object" || !("fill" in e))
    return {
      color: void 0,
      fillObject: void 0
    };
  var t = e.fill;
  if (typeof t == "string")
    return {
      color: t,
      fillObject: void 0
    };
  if (t == null || typeof t != "object")
    return {
      color: void 0,
      fillObject: void 0
    };
  var r = pb.get(t);
  if (r != null)
    return {
      color: r.color,
      fillObject: r
    };
  var n = "definition" in t ? t.definition : void 0;
  if (!iM(n))
    return {
      color: void 0,
      fillObject: void 0
    };
  var a = "color" in t && typeof t.color == "string" ? t.color : void 0, l = {
    color: a,
    definition: n
  };
  return pb.set(t, l), {
    color: a,
    fillObject: l
  };
}
function dA(e, t) {
  return "".concat(e, "-fill-").concat(t);
}
function aM(e, t) {
  var r = Ur(t), n = r.color, a = r.fillObject;
  if (a == null)
    return e;
  if (n != null)
    return Rv(Rv({}, e), {}, {
      fill: n
    });
  var l = Rv({}, e);
  return Reflect.deleteProperty(l, "fill"), l;
}
function oM(e) {
  var t = e.id, r = e.entries;
  return /* @__PURE__ */ x.createElement(x.Fragment, null, r.map((n) => {
    var a = n.index, l = n.payload, u = n.color, s = Ur(l), f = s.fillObject;
    return f == null ? null : /* @__PURE__ */ x.createElement(Ro, {
      key: a,
      id: dA(t, a),
      fillObject: f,
      color: u
    });
  }));
}
function lM(e) {
  return e.some((t) => Ur(t).fillObject != null);
}
function _Y(e, t) {
  var r = Ur(e), n = r.color, a = r.fillObject;
  return a ?? (n == null ? t : void 0);
}
function PY(e, t, r, n, a) {
  var l = Ur(e), u = l.color, s = l.fillObject;
  if (s != null)
    return s;
  if (u == null) {
    if (r != null)
      return r;
    if (!(n.length === 0 || a))
      return n[t % n.length];
  }
}
function OY() {
  var e, t = (e = Er()) === null || e === void 0 ? void 0 : e.graphicalItems;
  return x.useMemo(() => (t ?? []).map((r) => Ao(r.fill)), [t]);
}
function uM(e, t, r, n) {
  var a = Cu(r), l = ju(e), u = l.color, s = l.fillObject, f = u ?? t;
  if (s == null)
    return {
      paint: f,
      color: f,
      definition: null,
      renderDefinition: () => null
    };
  var d = (v) => /* @__PURE__ */ x.createElement(Ro, {
    id: a,
    fillObject: s,
    color: f,
    bounds: v
  });
  return {
    paint: $o(a),
    color: f,
    definition: d(n),
    renderDefinition: d
  };
}
function EY(e, t) {
  var r = Cu(t), n = (e ?? []).map((l, u) => typeof l == "string" ? l : $o("".concat(r, "-").concat(u)));
  if (e == null || e.every((l) => typeof l == "string"))
    return {
      paints: n,
      definitions: null
    };
  var a = e.map((l, u) => {
    var s = ju(l), f = s.color, d = s.fillObject;
    return d == null ? null : /* @__PURE__ */ x.createElement(Ro, {
      key: u,
      id: "".concat(r, "-").concat(u),
      fillObject: d,
      color: f
    });
  });
  return {
    paints: n,
    definitions: a
  };
}
function wm(e, t) {
  if (!(typeof e != "number" || typeof t != "number" || !(e > 0) || !(t > 0)))
    return {
      width: e,
      height: t
    };
}
function Qf(e) {
  var t = e.fill, r = e.bounds, n = e.children, a = Cu("recharts-shape-fill");
  return /* @__PURE__ */ x.createElement(x.Fragment, null, /* @__PURE__ */ x.createElement("defs", null, /* @__PURE__ */ x.createElement(Ro, {
    id: a,
    fillObject: t,
    color: t.color,
    bounds: r
  })), n($o(a)));
}
var sM = ["type", "size", "sizeType"];
function hu() {
  return hu = Object.assign ? Object.assign.bind() : function(e) {
    for (var t = 1; t < arguments.length; t++) {
      var r = arguments[t];
      for (var n in r) ({}).hasOwnProperty.call(r, n) && (e[n] = r[n]);
    }
    return e;
  }, hu.apply(null, arguments);
}
function mb(e, t) {
  var r = Object.keys(e);
  if (Object.getOwnPropertySymbols) {
    var n = Object.getOwnPropertySymbols(e);
    t && (n = n.filter(function(a) {
      return Object.getOwnPropertyDescriptor(e, a).enumerable;
    })), r.push.apply(r, n);
  }
  return r;
}
function yb(e) {
  for (var t = 1; t < arguments.length; t++) {
    var r = arguments[t] != null ? arguments[t] : {};
    t % 2 ? mb(Object(r), !0).forEach(function(n) {
      cM(e, n, r[n]);
    }) : Object.getOwnPropertyDescriptors ? Object.defineProperties(e, Object.getOwnPropertyDescriptors(r)) : mb(Object(r)).forEach(function(n) {
      Object.defineProperty(e, n, Object.getOwnPropertyDescriptor(r, n));
    });
  }
  return e;
}
function cM(e, t, r) {
  return (t = fM(t)) in e ? Object.defineProperty(e, t, { value: r, enumerable: !0, configurable: !0, writable: !0 }) : e[t] = r, e;
}
function fM(e) {
  var t = dM(e, "string");
  return typeof t == "symbol" ? t : t + "";
}
function dM(e, t) {
  if (typeof e != "object" || !e) return e;
  var r = e[Symbol.toPrimitive];
  if (r !== void 0) {
    var n = r.call(e, t);
    if (typeof n != "object") return n;
    throw new TypeError("@@toPrimitive must return a primitive value.");
  }
  return (t === "string" ? String : Number)(e);
}
function hM(e, t) {
  if (e == null) return {};
  var r, n, a = vM(e, t);
  if (Object.getOwnPropertySymbols) {
    var l = Object.getOwnPropertySymbols(e);
    for (n = 0; n < l.length; n++) r = l[n], t.indexOf(r) === -1 && {}.propertyIsEnumerable.call(e, r) && (a[r] = e[r]);
  }
  return a;
}
function vM(e, t) {
  if (e == null) return {};
  var r = {};
  for (var n in e) if ({}.hasOwnProperty.call(e, n)) {
    if (t.indexOf(n) !== -1) continue;
    r[n] = e[n];
  }
  return r;
}
var hA = {
  symbolCircle: vm,
  symbolCross: pT,
  symbolDiamond: yT,
  symbolSquare: gT,
  symbolStar: ST,
  symbolTriangle: kT,
  symbolWye: _T
}, pM = Math.PI / 180, mM = (e) => {
  var t = "symbol".concat(Eu(e));
  return hA[t] || vm;
}, yM = (e, t, r) => {
  if (t === "area")
    return e;
  switch (r) {
    case "cross":
      return 5 * e * e / 9;
    case "diamond":
      return 0.5 * e * e / Math.sqrt(3);
    case "square":
      return e * e;
    case "star": {
      var n = 18 * pM;
      return 1.25 * e * e * (Math.tan(n) - Math.tan(n * 2) * Math.tan(n) ** 2);
    }
    case "triangle":
      return Math.sqrt(3) * e * e / 4;
    case "wye":
      return (21 - 10 * Math.sqrt(3)) * e * e / 8;
    default:
      return Math.PI * e * e / 4;
  }
}, gM = (e, t) => {
  hA["symbol".concat(Eu(e))] = t;
}, gb = (e) => {
  var t = e.type, r = t === void 0 ? "circle" : t, n = e.size, a = n === void 0 ? 64 : n, l = e.sizeType, u = l === void 0 ? "area" : l, s = hM(e, sM), f = yb(yb({}, s), {}, {
    type: r,
    size: a,
    sizeType: u
  }), d = "circle";
  typeof r == "string" && (d = r);
  var v = () => {
    var S = mM(d), w = PT().type(S).size(yM(a, u, d)), _ = w();
    if (_ !== null)
      return _;
  }, p = f.className, y = f.cx, b = f.cy, k = Bt(f);
  return ge(y) && ge(b) && ge(a) ? /* @__PURE__ */ x.createElement("path", hu({}, k, {
    className: Be("recharts-symbols", p),
    transform: "translate(".concat(y, ", ").concat(b, ")"),
    d: v()
  })) : null;
};
function xM(e, t) {
  var r = e ?? 64, n = t === "diameter" ? r : Math.sqrt(r);
  return wm(n, n);
}
var vA = (e) => {
  var t = e.fill;
  return t != null && typeof t == "object" ? /* @__PURE__ */ x.createElement(Qf, {
    fill: t,
    bounds: xM(e.size, e.sizeType)
  }, (r) => /* @__PURE__ */ x.createElement(gb, hu({}, e, {
    fill: r
  }))) : /* @__PURE__ */ x.createElement(gb, hu({}, e, {
    fill: t
  }));
};
vA.registerSymbol = gM;
var CY = (e) => "radius" in e && "startAngle" in e && "endAngle" in e, Jf = (e, t) => {
  if (!e || typeof e == "function" || typeof e == "boolean")
    return null;
  var r = e;
  if (/* @__PURE__ */ x.isValidElement(e) && (r = e.props), typeof r != "object" && typeof r != "function")
    return null;
  var n = {};
  return Object.keys(r).forEach((a) => {
    am(a) && typeof r[a] == "function" && (n[a] = ((l) => r[a](r, l)));
  }), n;
}, bM = (e, t, r) => (n) => (e(t, r, n), null), Sm = (e, t, r) => {
  if (e === null || typeof e != "object" && typeof e != "function")
    return null;
  var n = null;
  return Object.keys(e).forEach((a) => {
    var l = e[a];
    am(a) && typeof l == "function" && (n || (n = {}), n[a] = bM(l, t, r));
  }), n;
}, IY = (e) => Array.isArray(e) && e.length > 0;
function xb(e, t) {
  var r = Object.keys(e);
  if (Object.getOwnPropertySymbols) {
    var n = Object.getOwnPropertySymbols(e);
    t && (n = n.filter(function(a) {
      return Object.getOwnPropertyDescriptor(e, a).enumerable;
    })), r.push.apply(r, n);
  }
  return r;
}
function pA(e) {
  for (var t = 1; t < arguments.length; t++) {
    var r = arguments[t] != null ? arguments[t] : {};
    t % 2 ? xb(Object(r), !0).forEach(function(n) {
      wM(e, n, r[n]);
    }) : Object.getOwnPropertyDescriptors ? Object.defineProperties(e, Object.getOwnPropertyDescriptors(r)) : xb(Object(r)).forEach(function(n) {
      Object.defineProperty(e, n, Object.getOwnPropertyDescriptor(r, n));
    });
  }
  return e;
}
function wM(e, t, r) {
  return (t = SM(t)) in e ? Object.defineProperty(e, t, { value: r, enumerable: !0, configurable: !0, writable: !0 }) : e[t] = r, e;
}
function SM(e) {
  var t = kM(e, "string");
  return typeof t == "symbol" ? t : t + "";
}
function kM(e, t) {
  if (typeof e != "object" || !e) return e;
  var r = e[Symbol.toPrimitive];
  if (r !== void 0) {
    var n = r.call(e, t);
    if (typeof n != "object") return n;
    throw new TypeError("@@toPrimitive must return a primitive value.");
  }
  return (t === "string" ? String : Number)(e);
}
function fr(e, t) {
  var r = pA({}, e), n = t, a = Object.keys(t), l = a.reduce((u, s) => (u[s] === void 0 && n[s] !== void 0 && (u[s] = n[s]), u), r);
  return l;
}
function bb(e, t) {
  var r = pA({}, e), n = Object.keys(t);
  return n.forEach((a) => {
    var l = t[a];
    r[a] === void 0 && l !== void 0 && (r[a] = l);
  }), r;
}
var sn = (e, t, r) => {
  var n = Er();
  if (n == null)
    return r == null ? t : bb(t, r);
  var a = e(n);
  return a == null ? t : bb(t, a);
};
function AM(e) {
  return Number.isSafeInteger(e) && e >= 0;
}
function ed(e) {
  return e != null && typeof e != "function" && AM(e.length);
}
function _M(e) {
  return e == null || typeof e != "object" && typeof e != "function";
}
function Yc(e) {
  return e == null ? e === void 0 ? "[object Undefined]" : "[object Null]" : Object.prototype.toString.call(e);
}
const mA = "[object RegExp]", km = "[object String]", Am = "[object Number]", _m = "[object Boolean]", yA = "[object Arguments]", gA = "[object Symbol]", xA = "[object Date]", bA = "[object Map]", wA = "[object Set]", SA = "[object Array]", PM = "[object Function]", kA = "[object ArrayBuffer]", jc = "[object Object]", OM = "[object Error]", AA = "[object DataView]", _A = "[object Uint8Array]", PA = "[object Uint8ClampedArray]", OA = "[object Uint16Array]", EA = "[object Uint32Array]", EM = "[object BigUint64Array]", CA = "[object Int8Array]", IA = "[object Int16Array]", jA = "[object Int32Array]", CM = "[object BigInt64Array]", TA = "[object Float32Array]", MA = "[object Float64Array]";
function DA(e, t) {
  return e === t || Number.isNaN(e) && Number.isNaN(t);
}
function IM(e) {
  return e !== null && (typeof e == "object" || typeof e == "function");
}
function Gc(e) {
  return Object.getOwnPropertySymbols(e).filter((t) => Object.prototype.propertyIsEnumerable.call(e, t));
}
const wb = typeof globalThis == "object" && globalThis || typeof window == "object" && window || typeof self == "object" && self || typeof global == "object" && global || /* @__PURE__ */ (function() {
  return this;
})();
function qc(e) {
  return typeof wb.Buffer < "u" && wb.Buffer.isBuffer(e);
}
function jM(e) {
  return qc(e);
}
function TM(e) {
  return ArrayBuffer.isView(e) && !(e instanceof DataView);
}
function NA(e) {
  return TM(e);
}
function MM(e, t) {
  return vo(e, void 0, e, /* @__PURE__ */ new Map(), t);
}
function vo(e, t, r, n, a) {
  if (a != null) {
    const u = a(e, t, r, n);
    if (u !== void 0) return u;
  }
  if (_M(e)) return e;
  if (n.has(e)) return n.get(e);
  if (Array.isArray(e)) {
    const u = new Array(e.length);
    n.set(e, u);
    for (let s = 0; s < e.length; s++) u[s] = vo(e[s], s, r, n, a);
    return ba(e, "index") && (u.index = e.index), ba(e, "input") && (u.input = e.input), u;
  }
  if (e instanceof Date) return new Date(e.getTime());
  if (e instanceof RegExp) {
    const u = new RegExp(e.source, e.flags);
    return u.lastIndex = e.lastIndex, u;
  }
  if (e instanceof Map) {
    const u = /* @__PURE__ */ new Map();
    return n.set(e, u), e.forEach((s, f) => {
      u.set(f, vo(s, f, r, n, a));
    }), u;
  }
  if (e instanceof Set) {
    const u = /* @__PURE__ */ new Set();
    return n.set(e, u), e.forEach((s) => {
      u.add(vo(s, void 0, r, n, a));
    }), u;
  }
  if (jM(e)) return e.subarray();
  if (NA(e)) {
    const u = new (Object.getPrototypeOf(e)).constructor(e.length);
    n.set(e, u);
    for (let s = 0; s < e.length; s++) u[s] = vo(e[s], s, r, n, a);
    return u;
  }
  if (e instanceof ArrayBuffer || typeof SharedArrayBuffer < "u" && e instanceof SharedArrayBuffer) return e.slice(0);
  if (e instanceof DataView) {
    const u = new DataView(e.buffer.slice(0), e.byteOffset, e.byteLength);
    return n.set(e, u), ao(u, e, r, n, a), u;
  }
  if (typeof File < "u" && e instanceof File) {
    const u = new File([e], e.name, { type: e.type });
    return n.set(e, u), ao(u, e, r, n, a), u;
  }
  if (typeof Blob < "u" && e instanceof Blob) {
    const u = new Blob([e], { type: e.type });
    return n.set(e, u), ao(u, e, r, n, a), u;
  }
  const l = Yc(e);
  if (l === "[object Error]")
    return e === r ? {} : e;
  switch (l) {
    case Am:
    case km:
    case _m: {
      const u = new e.constructor(e.valueOf());
      return n.set(e, u), ao(u, e, r, n, a), u;
    }
    case yA: {
      const u = {};
      return n.set(e, u), ao(u, e, r, n, a), u.length = e.length, u[Symbol.iterator] = e[Symbol.iterator], u;
    }
  }
  if (typeof e == "object" && DM(l)) {
    const u = l === "[object Object]" && typeof e.constructor != "function" ? {} : Object.create(Object.getPrototypeOf(e));
    return n.set(e, u), ao(u, e, r, n, a), u;
  }
  return e;
}
function ao(e, t, r, n, a) {
  const l = [...Object.keys(t), ...Gc(t)];
  for (let u = 0; u < l.length; u++) {
    const s = l[u], f = Object.getOwnPropertyDescriptor(e, s);
    (f == null || f.writable) && (e[s] = vo(t[s], s, r, n, a));
  }
}
function DM(e) {
  switch (e) {
    case yA:
    case SA:
    case kA:
    case AA:
    case _m:
    case xA:
    case TA:
    case MA:
    case CA:
    case IA:
    case jA:
    case bA:
    case Am:
    case jc:
    case mA:
    case wA:
    case km:
    case gA:
    case _A:
    case PA:
    case OA:
    case EA:
      return !0;
    default:
      return !1;
  }
}
const NM = /^(?:0|[1-9]\d*)$/;
function $M(e, t = Number.MAX_SAFE_INTEGER) {
  switch (typeof e) {
    case "number":
      return Number.isInteger(e) && e >= 0 && e < t;
    case "symbol":
      return !1;
    case "string":
      return NM.test(e);
  }
}
function RM(e) {
  return e !== null && typeof e == "object" && Yc(e) === "[object Arguments]";
}
var Lv = { exports: {} }, zv = {}, Fv = { exports: {} }, Bv = {};
/**
 * @license React
 * use-sync-external-store-shim.production.js
 *
 * Copyright (c) Meta Platforms, Inc. and affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */
var Sb;
function LM() {
  if (Sb) return Bv;
  Sb = 1;
  var e = No();
  function t(p, y) {
    return p === y && (p !== 0 || 1 / p === 1 / y) || p !== p && y !== y;
  }
  var r = typeof Object.is == "function" ? Object.is : t, n = e.useState, a = e.useEffect, l = e.useLayoutEffect, u = e.useDebugValue;
  function s(p, y) {
    var b = y(), k = n({ inst: { value: b, getSnapshot: y } }), S = k[0].inst, w = k[1];
    return l(
      function() {
        S.value = b, S.getSnapshot = y, f(S) && w({ inst: S });
      },
      [p, b, y]
    ), a(
      function() {
        return f(S) && w({ inst: S }), p(function() {
          f(S) && w({ inst: S });
        });
      },
      [p]
    ), u(b), b;
  }
  function f(p) {
    var y = p.getSnapshot;
    p = p.value;
    try {
      var b = y();
      return !r(p, b);
    } catch {
      return !0;
    }
  }
  function d(p, y) {
    return y();
  }
  var v = typeof window > "u" || typeof window.document > "u" || typeof window.document.createElement > "u" ? d : s;
  return Bv.useSyncExternalStore = e.useSyncExternalStore !== void 0 ? e.useSyncExternalStore : v, Bv;
}
var kb;
function zM() {
  return kb || (kb = 1, Fv.exports = LM()), Fv.exports;
}
/**
 * @license React
 * use-sync-external-store-shim/with-selector.production.js
 *
 * Copyright (c) Meta Platforms, Inc. and affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */
var Ab;
function FM() {
  if (Ab) return zv;
  Ab = 1;
  var e = No(), t = zM();
  function r(d, v) {
    return d === v && (d !== 0 || 1 / d === 1 / v) || d !== d && v !== v;
  }
  var n = typeof Object.is == "function" ? Object.is : r, a = t.useSyncExternalStore, l = e.useRef, u = e.useEffect, s = e.useMemo, f = e.useDebugValue;
  return zv.useSyncExternalStoreWithSelector = function(d, v, p, y, b) {
    var k = l(null);
    if (k.current === null) {
      var S = { hasValue: !1, value: null };
      k.current = S;
    } else S = k.current;
    k = s(
      function() {
        function _(C) {
          if (!O) {
            if (O = !0, E = C, C = y(C), b !== void 0 && S.hasValue) {
              var T = S.value;
              if (b(T, C))
                return P = T;
            }
            return P = C;
          }
          if (T = P, n(E, C)) return T;
          var $ = y(C);
          return b !== void 0 && b(T, $) ? (E = C, T) : (E = C, P = $);
        }
        var O = !1, E, P, I = p === void 0 ? null : p;
        return [
          function() {
            return _(v());
          },
          I === null ? void 0 : function() {
            return _(I());
          }
        ];
      },
      [v, p, y, b]
    );
    var w = a(d, k[0], k[1]);
    return u(
      function() {
        S.hasValue = !0, S.value = w;
      },
      [w]
    ), f(w), w;
  }, zv;
}
var _b;
function BM() {
  return _b || (_b = 1, Lv.exports = FM()), Lv.exports;
}
var WM = BM(), Pm = /* @__PURE__ */ x.createContext(null), UM = (e) => e, We = () => {
  var e = x.useContext(Pm);
  return e ? e.store.dispatch : UM;
}, Tc = () => {
}, KM = () => Tc, HM = (e, t) => e === t;
function ce(e) {
  var t = arguments.length > 1 && arguments[1] !== void 0 ? arguments[1] : HM, r = x.useContext(Pm), n = x.useMemo(() => r ? (a) => {
    if (a != null)
      return e(a);
  } : Tc, [r, e]);
  return WM.useSyncExternalStoreWithSelector(r ? r.subscription.addNestedSub : KM, r ? r.store.getState : Tc, r ? r.store.getState : Tc, n, t);
}
function VM(e, t = `expected a function, instead received ${typeof e}`) {
  if (typeof e != "function")
    throw new TypeError(t);
}
function YM(e, t = "expected all items to be functions, instead received the following types: ") {
  if (!e.every((r) => typeof r == "function")) {
    const r = e.map(
      (n) => typeof n == "function" ? `function ${n.name || "unnamed"}()` : typeof n
    ).join(", ");
    throw new TypeError(`${t}[${r}]`);
  }
}
var Pb = (e) => Array.isArray(e) ? e : [e];
function GM(e) {
  const t = Array.isArray(e[0]) ? e[0] : e;
  return YM(
    t,
    "createSelector expects all input-selectors to be functions, but received the following types: "
  ), t;
}
function qM(e, t) {
  const r = [], { length: n } = e;
  for (let a = 0; a < n; a++)
    r.push(e[a].apply(null, t));
  return r;
}
var XM = class {
  constructor(e) {
    this.value = e;
  }
  deref() {
    return this.value;
  }
}, ZM = () => typeof WeakRef > "u" ? XM : WeakRef, $A = /* @__PURE__ */ ZM(), QM = 0, Ob = 1;
function cc() {
  return {
    s: QM,
    v: void 0,
    o: null,
    p: null
  };
}
function JM(e) {
  return e instanceof $A ? e.deref() : e;
}
function RA(e, t = {}) {
  let r = cc();
  const { resultEqualityCheck: n } = t;
  let a, l = 0;
  function u() {
    let s = r;
    const { length: f } = arguments;
    for (let p = 0, y = f; p < y; p++) {
      const b = arguments[p];
      if (typeof b == "function" || typeof b == "object" && b !== null) {
        let k = s.o;
        k === null && (s.o = k = /* @__PURE__ */ new WeakMap());
        const S = k.get(b);
        S === void 0 ? (s = cc(), k.set(b, s)) : s = S;
      } else {
        let k = s.p;
        k === null && (s.p = k = /* @__PURE__ */ new Map());
        const S = k.get(b);
        S === void 0 ? (s = cc(), k.set(b, s)) : s = S;
      }
    }
    const d = s;
    let v;
    if (s.s === Ob)
      v = s.v;
    else if (v = e.apply(null, arguments), l++, n) {
      const p = JM(a);
      p != null && n(p, v) && (v = p, l !== 0 && l--), a = typeof v == "object" && v !== null || typeof v == "function" ? /* @__PURE__ */ new $A(v) : v;
    }
    return d.s = Ob, d.v = v, v;
  }
  return u.clearCache = () => {
    r = cc(), u.resetResultsCount();
  }, u.resultsCount = () => l, u.resetResultsCount = () => {
    l = 0;
  }, u;
}
function eD(e, ...t) {
  const r = typeof e == "function" ? {
    memoize: e,
    memoizeOptions: t
  } : e, n = (...a) => {
    let l = 0, u = 0, s, f = {}, d = a.pop();
    typeof d == "object" && (f = d, d = a.pop()), VM(
      d,
      `createSelector expects an output function after the inputs, but received: [${typeof d}]`
    );
    const v = {
      ...r,
      ...f
    }, {
      memoize: p,
      memoizeOptions: y = [],
      argsMemoize: b = RA,
      argsMemoizeOptions: k = []
    } = v, S = Pb(y), w = Pb(k), _ = GM(a), O = p(function() {
      return l++, d.apply(
        null,
        arguments
      );
    }, ...S), E = b(function() {
      u++;
      const I = qM(
        _,
        arguments
      );
      return s = O.apply(null, I), s;
    }, ...w);
    return Object.assign(E, {
      resultFunc: d,
      memoizedResultFunc: O,
      dependencies: _,
      dependencyRecomputations: () => u,
      resetDependencyRecomputations: () => {
        u = 0;
      },
      lastResult: () => s,
      recomputations: () => l,
      resetRecomputations: () => {
        l = 0;
      },
      memoize: p,
      argsMemoize: b
    });
  };
  return Object.assign(n, {
    withTypes: () => n
  }), n;
}
var R = /* @__PURE__ */ eD(RA);
function tD(e, t = 1) {
  const r = [], n = Math.floor(t), a = (l, u) => {
    for (let s = 0; s < l.length; s++) {
      const f = l[s];
      Array.isArray(f) && u < n ? a(f, u + 1) : r.push(f);
    }
  };
  return a(e, 0), r;
}
function Op(e, t, r) {
  return IM(r) && (typeof t == "number" && ed(r) && $M(t) && t < r.length || typeof t == "string" && t in r) ? DA(r[t], e) : !1;
}
function rD(e) {
  const t = Object.keys(e), r = new Array(t.length);
  for (let n = 0; n < t.length; n++) r[n] = e[t[n]];
  return r;
}
function Eb(e) {
  return typeof e == "symbol" ? 1 : e === null ? 2 : e === void 0 ? 3 : e !== e ? 4 : 0;
}
const nD = (e, t, r) => {
  if (e !== t) {
    const n = Eb(e), a = Eb(t);
    if (n === a && n === 0) {
      if (e < t) return r === "desc" ? 1 : -1;
      if (e > t) return r === "desc" ? -1 : 1;
    }
    return r === "desc" ? a - n : n - a;
  }
  return 0;
}, iD = /\.|\[(?:[^[\]]*|(["'])(?:(?!\1)[^\\]|\\.)*?\1)\]/, aD = /^\w*$/;
function oD(e, t) {
  return Array.isArray(e) ? !1 : typeof e == "number" || typeof e == "boolean" || e == null || sm(e) ? !0 : typeof e == "string" && (aD.test(e) || !iD.test(e)) || t != null;
}
function lD(e, t, r, n) {
  if (e == null) return [];
  r = r, Array.isArray(e) || (e = ed(e) ? Array.from(e) : rD(e)), Array.isArray(t) || (t = t == null ? [null] : [t]), t.length === 0 && (t = [null]), Array.isArray(r) || (r = r == null ? [] : [r]), r = r.map((s) => String(s));
  const a = (s, f) => {
    let d = s, v = 0;
    for (; v < f.length && d != null; ++v) d = d[f[v]];
    return v > 0 && v === f.length ? d : void 0;
  }, l = (s, f) => {
    if (s == null) return f;
    if (f != null)
      return typeof s == "object" && "key" in s ? ba(f, s.key) ? f[s.key] : a(f, s.path) : typeof s == "function" ? s(f) : Array.isArray(s) ? a(f, s) : f[s];
  }, u = t.map((s) => (Array.isArray(s) && s.length === 1 && (s = s[0]), s == null || typeof s == "function" || Array.isArray(s) || oD(s) ? s : {
    key: s,
    path: cm(s)
  }));
  return e.map((s) => ({
    original: s,
    criteria: u.map((f) => l(f, s))
  })).slice().sort((s, f) => {
    for (let d = 0; d < u.length; d++) {
      const v = nD(s.criteria[d], f.criteria[d], r[d]);
      if (v !== 0) return v;
    }
    return 0;
  }).map((s) => s.original);
}
function Om(e, ...t) {
  const r = t.length;
  return r > 1 && Op(e, t[0], t[1]) ? t = [] : r > 2 && Op(t[0], t[1], t[2]) && (t = [t[0]]), lD(e, tD(t), ["asc"]);
}
var LA = (e) => e.legend.settings, uD = (e) => e.legend.size, sD = (e) => e.legend.payload;
R([sD, LA], (e, t) => {
  var r = t.itemSorter, n = e.flat(1);
  return r ? Om(n, r) : n;
});
function Mt(e) {
  return `Minified Redux error #${e}; visit https://redux.js.org/Errors?code=${e} for the full message or use the non-minified dev environment for full errors. `;
}
var cD = typeof Symbol == "function" && Symbol.observable || "@@observable", Cb = cD, Wv = () => Math.random().toString(36).substring(7).split("").join("."), fD = {
  INIT: `@@redux/INIT${/* @__PURE__ */ Wv()}`,
  REPLACE: `@@redux/REPLACE${/* @__PURE__ */ Wv()}`,
  PROBE_UNKNOWN_ACTION: () => `@@redux/PROBE_UNKNOWN_ACTION${Wv()}`
}, Xc = fD;
function Em(e) {
  if (typeof e != "object" || e === null)
    return !1;
  let t = e;
  for (; Object.getPrototypeOf(t) !== null; )
    t = Object.getPrototypeOf(t);
  return Object.getPrototypeOf(e) === t || Object.getPrototypeOf(e) === null;
}
function zA(e, t, r) {
  if (typeof e != "function")
    throw new Error(Mt(2));
  if (typeof t == "function" && typeof r == "function" || typeof r == "function" && typeof arguments[3] == "function")
    throw new Error(Mt(0));
  if (typeof t == "function" && typeof r > "u" && (r = t, t = void 0), typeof r < "u") {
    if (typeof r != "function")
      throw new Error(Mt(1));
    return r(zA)(e, t);
  }
  let n = e, a = t, l = /* @__PURE__ */ new Map(), u = l, s = 0, f = !1;
  function d() {
    u === l && (u = /* @__PURE__ */ new Map(), l.forEach((w, _) => {
      u.set(_, w);
    }));
  }
  function v() {
    if (f)
      throw new Error(Mt(3));
    return a;
  }
  function p(w) {
    if (typeof w != "function")
      throw new Error(Mt(4));
    if (f)
      throw new Error(Mt(5));
    let _ = !0;
    d();
    const O = s++;
    return u.set(O, w), function() {
      if (_) {
        if (f)
          throw new Error(Mt(6));
        _ = !1, d(), u.delete(O), l = null;
      }
    };
  }
  function y(w) {
    if (!Em(w))
      throw new Error(Mt(7));
    if (typeof w.type > "u")
      throw new Error(Mt(8));
    if (typeof w.type != "string")
      throw new Error(Mt(17));
    if (f)
      throw new Error(Mt(9));
    try {
      f = !0, a = n(a, w);
    } finally {
      f = !1;
    }
    return (l = u).forEach((O) => {
      O();
    }), w;
  }
  function b(w) {
    if (typeof w != "function")
      throw new Error(Mt(10));
    n = w, y({
      type: Xc.REPLACE
    });
  }
  function k() {
    const w = p;
    return {
      /**
       * The minimal observable subscription method.
       * @param observer Any object that can be used as an observer.
       * The observer object should have a `next` method.
       * @returns An object with an `unsubscribe` method that can
       * be used to unsubscribe the observable from the store, and prevent further
       * emission of values from the observable.
       */
      subscribe(_) {
        if (typeof _ != "object" || _ === null)
          throw new Error(Mt(11));
        function O() {
          const P = _;
          P.next && P.next(v());
        }
        return O(), {
          unsubscribe: w(O)
        };
      },
      [Cb]() {
        return this;
      }
    };
  }
  return y({
    type: Xc.INIT
  }), {
    dispatch: y,
    subscribe: p,
    getState: v,
    replaceReducer: b,
    [Cb]: k
  };
}
function dD(e) {
  Object.keys(e).forEach((t) => {
    const r = e[t];
    if (typeof r(void 0, {
      type: Xc.INIT
    }) > "u")
      throw new Error(Mt(12));
    if (typeof r(void 0, {
      type: Xc.PROBE_UNKNOWN_ACTION()
    }) > "u")
      throw new Error(Mt(13));
  });
}
function FA(e) {
  const t = Object.keys(e), r = {};
  for (let l = 0; l < t.length; l++) {
    const u = t[l];
    typeof e[u] == "function" && (r[u] = e[u]);
  }
  const n = Object.keys(r);
  let a;
  try {
    dD(r);
  } catch (l) {
    a = l;
  }
  return function(u = {}, s) {
    if (a)
      throw a;
    let f = !1;
    const d = {};
    for (let v = 0; v < n.length; v++) {
      const p = n[v], y = r[p], b = u[p], k = y(b, s);
      if (typeof k > "u")
        throw s && s.type, new Error(Mt(14));
      d[p] = k, f = f || k !== b;
    }
    return f = f || n.length !== Object.keys(u).length, f ? d : u;
  };
}
function Zc(...e) {
  return e.length === 0 ? (t) => t : e.length === 1 ? e[0] : e.reduce((t, r) => (...n) => t(r(...n)));
}
function hD(...e) {
  return (t) => (r, n) => {
    const a = t(r, n);
    let l = () => {
      throw new Error(Mt(15));
    };
    const u = {
      getState: a.getState,
      dispatch: (f, ...d) => l(f, ...d)
    }, s = e.map((f) => f(u));
    return l = Zc(...s)(a.dispatch), {
      ...a,
      dispatch: l
    };
  };
}
function BA(e) {
  return Em(e) && "type" in e && typeof e.type == "string";
}
var WA = Symbol.for("immer-nothing"), Ib = Symbol.for("immer-draftable"), Ut = Symbol.for("immer-state");
function zr(e, ...t) {
  throw new Error(
    `[Immer] minified error nr: ${e}. Full error at: https://bit.ly/3cXEKWf`
  );
}
var sr = Object, _o = sr.getPrototypeOf, Qc = "constructor", td = "prototype", Ep = "configurable", Jc = "enumerable", Mc = "writable", vu = "value", Hn = (e) => !!e && !!e[Ut];
function Pr(e) {
  var t;
  return e ? UA(e) || nd(e) || !!e[Ib] || !!((t = e[Qc]) != null && t[Ib]) || id(e) || Mu(e) : !1;
}
var vD = sr[td][Qc].toString(), jb = /* @__PURE__ */ new WeakMap();
function UA(e) {
  if (!e || !Cm(e))
    return !1;
  const t = _o(e);
  if (t === null || t === sr[td])
    return !0;
  const r = sr.hasOwnProperty.call(t, Qc) && t[Qc];
  if (r === Object)
    return !0;
  if (!ho(r))
    return !1;
  let n = jb.get(r);
  return n === void 0 && (n = Function.toString.call(r), jb.set(r, n)), n === vD;
}
function rd(e, t, r = !0) {
  Tu(e) === 0 ? (r ? Reflect.ownKeys(e) : sr.keys(e)).forEach((a) => {
    t(a, e[a], e);
  }) : e.forEach((n, a) => t(a, n, e));
}
function Tu(e) {
  const t = e[Ut];
  return t ? t.type_ : nd(e) ? 1 : id(e) ? 2 : Mu(e) ? 3 : 0;
}
var Uv = (e, t, r = Tu(e)) => r === 2 ? e.has(t) : sr[td].hasOwnProperty.call(e, t), Cp = (e, t, r = Tu(e)) => (
  // @ts-ignore
  r === 2 ? e.get(t) : e[t]
), ef = (e, t, r, n = Tu(e)) => {
  n === 2 ? e.set(t, r) : n === 3 ? e.add(r) : e[t] = r;
};
function pD(e, t) {
  return e === t ? e !== 0 || 1 / e === 1 / t : e !== e && t !== t;
}
var nd = Array.isArray, id = (e) => e instanceof Map, Mu = (e) => e instanceof Set, Cm = (e) => typeof e == "object", ho = (e) => typeof e == "function", Kv = (e) => typeof e == "boolean";
function mD(e) {
  const t = +e;
  return Number.isInteger(t) && String(t) === e;
}
var Rn = (e) => e.copy_ || e.base_, Im = (e) => e.modified_ ? e.copy_ : e.base_;
function Ip(e, t) {
  if (id(e))
    return new Map(e);
  if (Mu(e))
    return new Set(e);
  if (nd(e))
    return Array[td].slice.call(e);
  const r = UA(e);
  if (t === !0 || t === "class_only" && !r) {
    const n = sr.getOwnPropertyDescriptors(e);
    delete n[Ut];
    let a = Reflect.ownKeys(n);
    for (let l = 0; l < a.length; l++) {
      const u = a[l], s = n[u];
      s[Mc] === !1 && (s[Mc] = !0, s[Ep] = !0), (s.get || s.set) && (n[u] = {
        [Ep]: !0,
        [Mc]: !0,
        // could live with !!desc.set as well here...
        [Jc]: s[Jc],
        [vu]: e[u]
      });
    }
    return sr.create(_o(e), n);
  } else {
    const n = _o(e);
    if (n !== null && r)
      return { ...e };
    const a = sr.create(n);
    return sr.assign(a, e);
  }
}
function jm(e, t = !1) {
  return ad(e) || Hn(e) || !Pr(e) || (Tu(e) > 1 && sr.defineProperties(e, {
    set: fc,
    add: fc,
    clear: fc,
    delete: fc
  }), sr.freeze(e), t && rd(
    e,
    (r, n) => {
      jm(n, !0);
    },
    !1
  )), e;
}
function yD() {
  zr(2);
}
var fc = {
  [vu]: yD
};
function ad(e) {
  return e === null || !Cm(e) ? !0 : sr.isFrozen(e);
}
var tf = "MapSet", jp = "Patches", Tb = "ArrayMethods", KA = {};
function ka(e) {
  const t = KA[e];
  return t || zr(0, e), t;
}
var Mb = (e) => !!KA[e], pu, HA = () => pu, gD = (e, t) => ({
  drafts_: [],
  parent_: e,
  immer_: t,
  // Whenever the modified draft contains a draft from another scope, we
  // need to prevent auto-freezing so the unowned draft can be finalized.
  canAutoFreeze_: !0,
  unfinalizedDrafts_: 0,
  handledSet_: /* @__PURE__ */ new Set(),
  processedForPatches_: /* @__PURE__ */ new Set(),
  mapSetPlugin_: Mb(tf) ? ka(tf) : void 0,
  arrayMethodsPlugin_: Mb(Tb) ? ka(Tb) : void 0
});
function Db(e, t) {
  t && (e.patchPlugin_ = ka(jp), e.patches_ = [], e.inversePatches_ = [], e.patchListener_ = t);
}
function Tp(e) {
  Mp(e), e.drafts_.forEach(xD), e.drafts_ = null;
}
function Mp(e) {
  e === pu && (pu = e.parent_);
}
var Nb = (e) => pu = gD(pu, e);
function xD(e) {
  const t = e[Ut];
  t.type_ === 0 || t.type_ === 1 ? t.revoke_() : t.revoked_ = !0;
}
function $b(e, t) {
  t.unfinalizedDrafts_ = t.drafts_.length;
  const r = t.drafts_[0];
  if (e !== void 0 && e !== r) {
    r[Ut].modified_ && (Tp(t), zr(4)), Pr(e) && (e = Rb(t, e));
    const { patchPlugin_: a } = t;
    a && a.generateReplacementPatches_(
      r[Ut].base_,
      e,
      t
    );
  } else
    e = Rb(t, r);
  return bD(t, e, !0), Tp(t), t.patches_ && t.patchListener_(t.patches_, t.inversePatches_), e !== WA ? e : void 0;
}
function Rb(e, t) {
  if (ad(t))
    return t;
  const r = t[Ut];
  if (!r)
    return rf(t, e.handledSet_, e);
  if (!od(r, e))
    return t;
  if (!r.modified_)
    return r.base_;
  if (!r.finalized_) {
    const { callbacks_: n } = r;
    if (n)
      for (; n.length > 0; )
        n.pop()(e);
    GA(r, e);
  }
  return r.copy_;
}
function bD(e, t, r = !1) {
  !e.parent_ && e.immer_.autoFreeze_ && e.canAutoFreeze_ && jm(t, r);
}
function VA(e) {
  e.finalized_ = !0, e.scope_.unfinalizedDrafts_--;
}
var od = (e, t) => e.scope_ === t, wD = [];
function YA(e, t, r, n) {
  const a = Rn(e), l = e.type_;
  if (n !== void 0 && Cp(a, n, l) === t) {
    ef(a, n, r, l);
    return;
  }
  if (!e.draftLocations_) {
    const s = e.draftLocations_ = /* @__PURE__ */ new Map();
    rd(a, (f, d) => {
      if (Hn(d)) {
        const v = s.get(d) || [];
        v.push(f), s.set(d, v);
      }
    });
  }
  const u = e.draftLocations_.get(t) ?? wD;
  for (const s of u)
    ef(a, s, r, l);
}
function SD(e, t, r) {
  e.callbacks_.push(function(a) {
    var s;
    const l = t;
    if (!l || !od(l, a))
      return;
    (s = a.mapSetPlugin_) == null || s.fixSetContents(l);
    const u = Im(l);
    YA(e, l.draft_ ?? l, u, r), GA(l, a);
  });
}
function GA(e, t) {
  var n;
  if (e.modified_ && !e.finalized_ && (e.type_ === 3 || e.type_ === 1 && e.allIndicesReassigned_ || (((n = e.assigned_) == null ? void 0 : n.size) ?? 0) > 0)) {
    const { patchPlugin_: a } = t;
    if (a) {
      const l = a.getPath(e);
      l && a.generatePatches_(e, l, t);
    }
    VA(e);
  }
}
function kD(e, t, r) {
  const { scope_: n } = e;
  if (Hn(r)) {
    const a = r[Ut];
    od(a, n) && a.callbacks_.push(function() {
      Dc(e);
      const u = Im(a);
      YA(e, r, u, t);
    });
  } else Pr(r) && e.callbacks_.push(function() {
    const l = Rn(e);
    e.type_ === 3 ? l.has(r) && rf(r, n.handledSet_, n) : Cp(l, t, e.type_) === r && n.drafts_.length > 1 && (e.assigned_.get(t) ?? !1) === !0 && e.copy_ && rf(
      Cp(e.copy_, t, e.type_),
      n.handledSet_,
      n
    );
  });
}
function rf(e, t, r) {
  return !r.immer_.autoFreeze_ && r.unfinalizedDrafts_ < 1 || Hn(e) || t.has(e) || !Pr(e) || ad(e) || (t.add(e), rd(e, (n, a) => {
    if (Hn(a)) {
      const l = a[Ut];
      if (od(l, r)) {
        const u = Im(l);
        ef(e, n, u, e.type_), VA(l);
      }
    } else Pr(a) && rf(a, t, r);
  })), e;
}
function AD(e, t) {
  const r = nd(e), n = {
    type_: r ? 1 : 0,
    // Track which produce call this is associated with.
    scope_: t ? t.scope_ : HA(),
    // True for both shallow and deep changes.
    modified_: !1,
    // Used during finalization.
    finalized_: !1,
    // Track which properties have been assigned (true) or deleted (false).
    // actually instantiated in `prepareCopy()`
    assigned_: void 0,
    // The parent draft state.
    parent_: t,
    // The base state.
    base_: e,
    // The base proxy.
    draft_: null,
    // set below
    // The base copy with any updated values.
    copy_: null,
    // Called by the `produce` function.
    revoke_: null,
    isManual_: !1,
    // `callbacks` actually gets assigned in `createProxy`
    callbacks_: void 0
  };
  let a = n, l = nf;
  r && (a = [n], l = mu);
  const { revoke: u, proxy: s } = Proxy.revocable(a, l);
  return n.draft_ = s, n.revoke_ = u, [s, n];
}
var nf = {
  get(e, t) {
    if (t === Ut)
      return e;
    let r = e.scope_.arrayMethodsPlugin_;
    const n = e.type_ === 1 && typeof t == "string";
    if (n && r != null && r.isArrayOperationMethod(t))
      return r.createMethodInterceptor(e, t);
    const a = Rn(e);
    if (!Uv(a, t, e.type_))
      return PD(e, a, t);
    const l = a[t];
    if (e.finalized_ || !Pr(l) || n && e.operationMethod && (r != null && r.isMutatingArrayMethod(
      e.operationMethod
    )) && mD(t))
      return l;
    if (l === Hv(e.base_, t) || _D(e, t, l)) {
      Dc(e);
      const u = e.type_ === 1 ? +t : t, s = Np(e.scope_, l, e, u);
      return e.copy_[u] = s;
    }
    return l;
  },
  has(e, t) {
    return t in Rn(e);
  },
  ownKeys(e) {
    return Reflect.ownKeys(Rn(e));
  },
  set(e, t, r) {
    const n = qA(Rn(e), t);
    if (n != null && n.set)
      return n.set.call(e.draft_, r), !0;
    if (!e.modified_) {
      const a = Hv(Rn(e), t), l = a == null ? void 0 : a[Ut];
      if (l && l.base_ === r)
        return e.copy_[t] = r, e.assigned_.delete(t), !0;
      if (pD(r, a) && (r !== void 0 || Uv(e.base_, t, e.type_)))
        return !0;
      Dc(e), Dp(e);
    }
    return e.copy_[t] === r && // special case: handle new props with value 'undefined'
    (r !== void 0 || Uv(e.copy_, t, e.type_)) || // special case: NaN
    Number.isNaN(r) && Number.isNaN(e.copy_[t]) || (e.copy_[t] = r, e.assigned_.set(t, !0), kD(e, t, r)), !0;
  },
  deleteProperty(e, t) {
    return Dc(e), Hv(e.base_, t) !== void 0 || t in e.base_ ? (e.assigned_.set(t, !1), Dp(e)) : e.assigned_.delete(t), e.copy_ && delete e.copy_[t], !0;
  },
  // Note: We never coerce `desc.value` into an Immer draft, because we can't make
  // the same guarantee in ES5 mode.
  getOwnPropertyDescriptor(e, t) {
    const r = Rn(e), n = Reflect.getOwnPropertyDescriptor(r, t);
    return n && {
      [Mc]: !0,
      [Ep]: e.type_ !== 1 || t !== "length",
      [Jc]: n[Jc],
      [vu]: r[t]
    };
  },
  defineProperty() {
    zr(11);
  },
  getPrototypeOf(e) {
    return _o(e.base_);
  },
  setPrototypeOf() {
    zr(12);
  }
}, mu = {};
for (let e in nf) {
  let t = nf[e];
  mu[e] = function() {
    const r = arguments;
    return r[0] = r[0][0], t.apply(this, r);
  };
}
mu.deleteProperty = function(e, t) {
  return mu.set.call(this, e, t, void 0);
};
mu.set = function(e, t, r) {
  return nf.set.call(this, e[0], t, r, e[0]);
};
function Hv(e, t) {
  const r = e[Ut];
  return (r ? Rn(r) : e)[t];
}
function _D(e, t, r) {
  return e.type_ !== 1 || !e.allIndicesReassigned_ || !Pr(r) || r[Ut] ? !1 : e.baseRefs_.has(r);
}
function PD(e, t, r) {
  var a;
  const n = qA(t, r);
  return n ? vu in n ? n[vu] : (
    // This is a very special case, if the prop is a getter defined by the
    // prototype, we should invoke it with the draft as context!
    (a = n.get) == null ? void 0 : a.call(e.draft_)
  ) : void 0;
}
function qA(e, t) {
  if (!(t in e))
    return;
  let r = _o(e);
  for (; r; ) {
    const n = Object.getOwnPropertyDescriptor(r, t);
    if (n)
      return n;
    r = _o(r);
  }
}
function Dp(e) {
  e.modified_ || (e.modified_ = !0, e.parent_ && Dp(e.parent_));
}
function Dc(e) {
  e.copy_ || (e.assigned_ = /* @__PURE__ */ new Map(), e.copy_ = Ip(
    e.base_,
    e.scope_.immer_.useStrictShallowCopy_
  ));
}
var OD = class {
  constructor(e) {
    this.autoFreeze_ = !0, this.useStrictShallowCopy_ = !1, this.useStrictIteration_ = !1, this.produce = (r, n, a) => {
      if (ho(r) && !ho(n)) {
        const u = n;
        n = r;
        const s = this;
        return function(d = u, ...v) {
          return s.produce(d, (p) => n.call(this, p, ...v));
        };
      }
      ho(n) || zr(6), a !== void 0 && !ho(a) && zr(7);
      let l;
      if (Pr(r)) {
        const u = Nb(this), s = Np(u, r, void 0);
        let f = !0;
        try {
          l = n(s), f = !1;
        } finally {
          f ? Tp(u) : Mp(u);
        }
        return Db(u, a), $b(l, u);
      } else if (!r || !Cm(r)) {
        if (l = n(r), l === void 0 && (l = r), l === WA && (l = void 0), this.autoFreeze_ && jm(l, !0), a) {
          const u = [], s = [];
          ka(jp).generateReplacementPatches_(r, l, {
            patches_: u,
            inversePatches_: s
          }), a(u, s);
        }
        return l;
      } else
        zr(1, r);
    }, this.produceWithPatches = (r, n) => {
      if (ho(r))
        return (s, ...f) => this.produceWithPatches(s, (d) => r(d, ...f));
      let a, l;
      return [this.produce(r, n, (s, f) => {
        a = s, l = f;
      }), a, l];
    }, Kv(e == null ? void 0 : e.autoFreeze) && this.setAutoFreeze(e.autoFreeze);
    const t = e == null ? void 0 : e.useStrictShallowCopy;
    (Kv(t) || t === "class_only") && this.setUseStrictShallowCopy(t), Kv(e == null ? void 0 : e.useStrictIteration) && this.setUseStrictIteration(e.useStrictIteration);
  }
  createDraft(e) {
    Pr(e) || zr(8), Hn(e) && (e = kr(e));
    const t = Nb(this), r = Np(t, e, void 0);
    return r[Ut].isManual_ = !0, Mp(t), r;
  }
  finishDraft(e, t) {
    const r = e && e[Ut];
    (!r || !r.isManual_) && zr(9);
    const { scope_: n } = r;
    return Db(n, t), $b(void 0, n);
  }
  /**
   * Pass true to automatically freeze all copies created by Immer.
   *
   * By default, auto-freezing is enabled.
   */
  setAutoFreeze(e) {
    this.autoFreeze_ = e;
  }
  /**
   * Pass true to enable strict shallow copy.
   *
   * By default, immer does not copy the object descriptors such as getter, setter and non-enumrable properties.
   */
  setUseStrictShallowCopy(e) {
    this.useStrictShallowCopy_ = e;
  }
  /**
   * Pass false to use faster iteration that skips non-enumerable properties
   * but still handles symbols for compatibility.
   *
   * By default, strict iteration is enabled (includes all own properties).
   */
  setUseStrictIteration(e) {
    this.useStrictIteration_ = e;
  }
  shouldUseStrictIteration() {
    return this.useStrictIteration_;
  }
  applyPatches(e, t) {
    let r;
    for (r = t.length - 1; r >= 0; r--) {
      const a = t[r];
      if (a.path.length === 0 && a.op === "replace") {
        e = a.value;
        break;
      }
    }
    r > -1 && (t = t.slice(r + 1));
    const n = ka(jp).applyPatches_;
    return Hn(e) ? n(e, t) : this.produce(
      e,
      (a) => n(a, t)
    );
  }
};
function Np(e, t, r, n) {
  const [a, l] = id(t) ? ka(tf).proxyMap_(t, r) : Mu(t) ? ka(tf).proxySet_(t, r) : AD(t, r);
  return ((r == null ? void 0 : r.scope_) ?? HA()).drafts_.push(a), l.callbacks_ = (r == null ? void 0 : r.callbacks_) ?? [], l.key_ = n, r && n !== void 0 ? SD(r, l, n) : l.callbacks_.push(function(f) {
    var v;
    (v = f.mapSetPlugin_) == null || v.fixSetContents(l);
    const { patchPlugin_: d } = f;
    l.modified_ && d && d.generatePatches_(l, [], f);
  }), a;
}
function kr(e) {
  return Hn(e) || zr(10, e), XA(e);
}
function XA(e) {
  if (!Pr(e) || ad(e))
    return e;
  const t = e[Ut];
  let r, n = !0;
  if (t) {
    if (!t.modified_)
      return t.base_;
    t.finalized_ = !0, r = Ip(e, t.scope_.immer_.useStrictShallowCopy_), n = t.scope_.immer_.shouldUseStrictIteration();
  } else
    r = Ip(e, !0);
  const a = r;
  return Mu(r) && (r = /* @__PURE__ */ new Set()), rd(
    a,
    (l, u) => {
      ef(r, l, XA(u));
    },
    n
  ), t && (t.finalized_ = !1), r;
}
var Vv = globalThis.Iterator;
Vv == null || Vv.from;
var ED = new OD(), ZA = ED.produce, De = (e) => e;
function QA(e) {
  return ({ dispatch: r, getState: n }) => (a) => (l) => typeof l == "function" ? l(r, n, e) : a(l);
}
var CD = QA(), ID = QA;
const jD = typeof window < "u" && window.__REDUX_DEVTOOLS_EXTENSION_COMPOSE__ ? window.__REDUX_DEVTOOLS_EXTENSION_COMPOSE__ : function() {
  if (arguments.length !== 0)
    return typeof arguments[0] == "object" ? Zc : Zc.apply(null, arguments);
};
function cr(e, t) {
  function r(...n) {
    if (t) {
      let a = t(...n);
      if (!a) throw new Error(rr(0));
      return {
        type: e,
        payload: a.payload,
        ..."meta" in a && { meta: a.meta },
        ..."error" in a && { error: a.error }
      };
    }
    return {
      type: e,
      payload: n[0]
    };
  }
  return r.toString = () => `${e}`, r.type = e, r.match = (n) => n != null && n.type === e && BA(n), r;
}
var JA = class au extends Array {
  constructor(...t) {
    super(...t), Object.setPrototypeOf(this, au.prototype);
  }
  static get [Symbol.species]() {
    return au;
  }
  concat(...t) {
    return super.concat.apply(this, t);
  }
  prepend(...t) {
    return t.length === 1 && Array.isArray(t[0]) ? new au(...t[0].concat(this)) : new au(...t.concat(this));
  }
};
function Lb(e) {
  return Pr(e) ? ZA(e, () => {
  }) : e;
}
function dc(e, t, r) {
  return e.has(t) ? e.get(t) : e.set(t, r(t)).get(t);
}
function TD(e) {
  return typeof e == "boolean";
}
const MD = () => function(t) {
  const { thunk: r = !0, immutableCheck: n = !0, serializableCheck: a = !0, actionCreatorCheck: l = !0 } = t ?? {};
  let u = new JA();
  return r && (TD(r) ? u.push(CD) : u.push(ID(r.extraArgument))), u;
}, e_ = "RTK_autoBatch", Ze = () => (e) => ({
  payload: e,
  meta: { [e_]: !0 }
}), zb = (e) => (t) => {
  setTimeout(t, e);
}, DD = (e, t, r) => (n) => {
  let a = !1, l, u;
  const s = () => {
    a || (a = !0, t == null || t(l), clearTimeout(u), n());
  };
  l = e(s), u = setTimeout(s, r);
}, t_ = (e = { type: "raf" }) => (t) => (...r) => {
  const n = t(...r);
  let a = !0, l = !1, u = !1;
  const s = /* @__PURE__ */ new Set(), f = e.type === "tick" ? queueMicrotask : e.type === "raf" ? typeof window < "u" && window.requestAnimationFrame ? DD(window.requestAnimationFrame, window.cancelAnimationFrame, 100) : zb(10) : e.type === "callback" ? e.queueNotification : zb(e.timeout), d = () => {
    u = !1, l && (l = !1, s.forEach((v) => v()));
  };
  return Object.assign({}, n, {
    subscribe(v) {
      const p = () => a && v(), y = n.subscribe(p);
      return s.add(v), () => {
        y(), s.delete(v);
      };
    },
    dispatch(v) {
      var p;
      try {
        return a = !((p = v == null ? void 0 : v.meta) != null && p[e_]), l = !a, l && (u || (u = !0, f(d))), n.dispatch(v);
      } finally {
        a = !0;
      }
    }
  });
}, ND = (e) => function(r) {
  const { autoBatch: n = !0 } = r ?? {};
  let a = new JA(e);
  return n && a.push(t_(typeof n == "object" ? n : void 0)), a;
};
function $D(e) {
  const t = MD(), { reducer: r = void 0, middleware: n, devTools: a = !0, preloadedState: l = void 0, enhancers: u = void 0 } = e || {};
  let s;
  if (typeof r == "function") s = r;
  else if (Em(r)) s = FA(r);
  else throw new Error(rr(1));
  let f;
  typeof n == "function" ? f = n(t) : f = t();
  let d = Zc;
  a && (d = jD({
    trace: !1,
    ...typeof a == "object" && a
  }));
  const v = hD(...f), p = ND(v);
  let y = typeof u == "function" ? u(p) : p();
  const b = d(...y);
  return zA(s, l, b);
}
function r_(e) {
  const t = {}, r = [];
  let n;
  const a = {
    addCase(l, u) {
      const s = typeof l == "string" ? l : l.type;
      if (!s) throw new Error(rr(28));
      if (s in t) throw new Error(rr(29));
      return t[s] = u, a;
    },
    addAsyncThunk(l, u) {
      return u.pending && (t[l.pending.type] = u.pending), u.rejected && (t[l.rejected.type] = u.rejected), u.fulfilled && (t[l.fulfilled.type] = u.fulfilled), u.settled && r.push({
        matcher: l.settled,
        reducer: u.settled
      }), a;
    },
    addMatcher(l, u) {
      return r.push({
        matcher: l,
        reducer: u
      }), a;
    },
    addDefaultCase(l) {
      return n = l, a;
    }
  };
  return e(a), [
    t,
    r,
    n
  ];
}
function RD(e) {
  return typeof e == "function";
}
function LD(e, t) {
  let [r, n, a] = r_(t), l;
  if (RD(e)) l = () => Lb(e());
  else {
    const f = Lb(e);
    l = () => f;
  }
  function u(f, d, v) {
    if (Hn(f)) {
      const p = d(f, v);
      return p === void 0 ? f : p;
    } else {
      if (Pr(f))
        return ZA(f, (p) => d(p, v));
      {
        const p = d(f, v);
        if (p === void 0) {
          if (f === null) return f;
          throw new Error(rr(9));
        }
        return p;
      }
    }
  }
  function s(f = l(), d) {
    const v = r[d.type];
    let p;
    for (const { matcher: y, reducer: b } of n) y(d) && b && (p ?? (p = [])).push(b);
    if (!v && !p) return a ? u(f, a, d) : f;
    if (v && (f = u(f, v, d)), p) for (const y of p) f = u(f, y, d);
    return f;
  }
  return s.getInitialState = l, s;
}
let zD = "ModuleSymbhasOwnPr-0123456789ABCDEFGHNRVfgctiUvz_KqYTJkLxpZXIjQW", FD = (e = 21) => {
  let t = "", r = e;
  for (; r--; ) t += zD[Math.random() * 64 | 0];
  return t;
};
const BD = /* @__PURE__ */ Symbol.for("rtk-slice-createasyncthunk");
function WD(e, t) {
  return `${e}/${t}`;
}
function UD({ creators: e } = {}) {
  var r;
  const t = (r = e == null ? void 0 : e.asyncThunk) == null ? void 0 : r[BD];
  return function(a) {
    const { name: l, reducerPath: u = l } = a;
    if (!l) throw new Error(rr(11));
    const s = (typeof a.reducers == "function" ? a.reducers(HD()) : a.reducers) || {}, f = Object.keys(s), d = {
      sliceCaseReducersByName: {},
      sliceCaseReducersByType: {},
      actionCreators: {},
      sliceMatchers: []
    }, v = {
      addCase(P, I) {
        const C = typeof P == "string" ? P : P.type;
        if (!C) throw new Error(rr(12));
        if (C in d.sliceCaseReducersByType) throw new Error(rr(13));
        return d.sliceCaseReducersByType[C] = I, v;
      },
      addMatcher(P, I) {
        return d.sliceMatchers.push({
          matcher: P,
          reducer: I
        }), v;
      },
      exposeAction(P, I) {
        return d.actionCreators[P] = I, v;
      },
      exposeCaseReducer(P, I) {
        return d.sliceCaseReducersByName[P] = I, v;
      }
    };
    f.forEach((P) => {
      const I = s[P], C = {
        reducerName: P,
        type: WD(l, P),
        createNotation: typeof a.reducers == "function"
      };
      YD(I) ? qD(C, I, v, t) : VD(C, I, v);
    });
    function p() {
      const [P = {}, I = [], C = void 0] = typeof a.extraReducers == "function" ? r_(a.extraReducers) : [a.extraReducers], T = {
        ...P,
        ...d.sliceCaseReducersByType
      };
      return LD(a.initialState, ($) => {
        for (let B in T) $.addCase(B, T[B]);
        for (let B of d.sliceMatchers) $.addMatcher(B.matcher, B.reducer);
        for (let B of I) $.addMatcher(B.matcher, B.reducer);
        C && $.addDefaultCase(C);
      });
    }
    const y = (P) => P, b = /* @__PURE__ */ new Map(), k = /* @__PURE__ */ new WeakMap();
    let S;
    function w(P, I) {
      return S || (S = p()), S(P, I);
    }
    function _() {
      return S || (S = p()), S.getInitialState();
    }
    function O(P, I = !1) {
      function C($) {
        let B = $[P];
        return typeof B > "u" && I && (B = dc(k, C, _)), B;
      }
      function T($ = y) {
        return dc(dc(b, I, () => /* @__PURE__ */ new WeakMap()), $, () => {
          const B = {};
          for (const [F, q] of Object.entries(a.selectors ?? {})) B[F] = KD(q, $, () => dc(k, $, _), I);
          return B;
        });
      }
      return {
        reducerPath: P,
        getSelectors: T,
        get selectors() {
          return T(C);
        },
        selectSlice: C
      };
    }
    const E = {
      name: l,
      reducer: w,
      actions: d.actionCreators,
      caseReducers: d.sliceCaseReducersByName,
      getInitialState: _,
      ...O(u),
      injectInto(P, { reducerPath: I, ...C } = {}) {
        const T = I ?? u;
        return P.inject({
          reducerPath: T,
          reducer: w
        }, C), {
          ...E,
          ...O(T, !0)
        };
      }
    };
    return E;
  };
}
function KD(e, t, r, n) {
  function a(l, ...u) {
    let s = t(l);
    return typeof s > "u" && n && (s = r()), e(s, ...u);
  }
  return a.unwrapped = e, a;
}
const Ot = /* @__PURE__ */ UD();
function HD() {
  function e(t, r) {
    return {
      _reducerDefinitionType: "asyncThunk",
      payloadCreator: t,
      ...r
    };
  }
  return e.withTypes = () => e, {
    reducer(t) {
      return Object.assign({ [t.name](...r) {
        return t(...r);
      } }[t.name], { _reducerDefinitionType: "reducer" });
    },
    preparedReducer(t, r) {
      return {
        _reducerDefinitionType: "reducerWithPrepare",
        prepare: t,
        reducer: r
      };
    },
    asyncThunk: e
  };
}
function VD({ type: e, reducerName: t, createNotation: r }, n, a) {
  let l, u;
  if ("reducer" in n) {
    if (r && !GD(n)) throw new Error(rr(17));
    l = n.reducer, u = n.prepare;
  } else l = n;
  a.addCase(e, l).exposeCaseReducer(t, l).exposeAction(t, u ? cr(e, u) : cr(e));
}
function YD(e) {
  return e._reducerDefinitionType === "asyncThunk";
}
function GD(e) {
  return e._reducerDefinitionType === "reducerWithPrepare";
}
function qD({ type: e, reducerName: t }, r, n, a) {
  if (!a) throw new Error(rr(18));
  const { payloadCreator: l, fulfilled: u, pending: s, rejected: f, settled: d, options: v } = r, p = a(e, l, v);
  n.exposeAction(t, p), u && n.addCase(p.fulfilled, u), s && n.addCase(p.pending, s), f && n.addCase(p.rejected, f), d && n.addMatcher(p.settled, d), n.exposeCaseReducer(t, {
    fulfilled: u || hc,
    pending: s || hc,
    rejected: f || hc,
    settled: d || hc
  });
}
function hc() {
}
const XD = "task", n_ = "listener", i_ = "completed", Tm = "cancelled", ZD = `task-${Tm}`, QD = `task-${i_}`, Nc = `${n_}-${Tm}`, JD = `${n_}-${i_}`;
var ld = class {
  constructor(e) {
    ac(this, "code");
    ac(this, "name", "TaskAbortError");
    ac(this, "message");
    this.code = e, this.message = `${XD} ${Tm} (reason: ${e})`;
  }
};
const Mm = (e, t) => {
  if (typeof e != "function") throw new TypeError(rr(32));
}, af = () => {
}, Dm = (e, t = af) => (e.catch(t), e), a_ = (e, t) => (e.addEventListener("abort", t, { once: !0 }), () => e.removeEventListener("abort", t)), va = (e) => {
  if (e.aborted) throw new ld(e.reason);
};
function o_(e, t) {
  let r = af;
  return new Promise((n, a) => {
    const l = () => a(new ld(e.reason));
    if (e.aborted) {
      l();
      return;
    }
    r = a_(e, l), t.finally(() => r()).then(n, a);
  }).finally(() => {
    r = af;
  });
}
const eN = async (e, t) => {
  try {
    return await Promise.resolve(), {
      status: "ok",
      value: await e()
    };
  } catch (r) {
    return {
      status: r instanceof ld ? "cancelled" : "rejected",
      error: r
    };
  } finally {
    t == null || t();
  }
}, of = (e) => (t) => Dm(o_(e, t).then((r) => (va(e), r))), l_ = (e) => {
  const t = of(e);
  return (r) => {
    let n;
    return Dm(t(new Promise((a) => {
      n = setTimeout(a, r);
    })).finally(() => clearTimeout(n)));
  };
}, { assign: go } = Object, Fb = {}, ud = "listenerMiddleware", u_ = async (e) => {
  for (; e.size; ) await Promise.all(e);
}, s_ = (e, t, r) => (n, a) => {
  Mm(n);
  const l = new AbortController(), { signal: u } = l, s = a_(e, () => l.abort(e.reason)), f = eN(async () => {
    va(e), va(u);
    const d = /* @__PURE__ */ new Set();
    let v;
    try {
      v = await n({
        getState: r.getState,
        dispatch: r.dispatch,
        pause: of(u),
        delay: l_(u),
        signal: u,
        fork: s_(u, d, r)
      });
    } finally {
      await u_(d);
    }
    return va(u), v;
  }, () => {
    s(), l.abort(QD);
  });
  if (a != null && a.autoJoin) {
    const d = f.then(() => {
      t.delete(d);
    });
    t.add(d);
  }
  return {
    result: of(e)(f),
    cancel() {
      l.abort(ZD);
    }
  };
}, tN = (e, t) => {
  const r = async (n, a) => {
    va(t);
    let l = af;
    const u = [new Promise((f, d) => {
      let v = e({
        predicate: n,
        effect: (p, y) => {
          y.unsubscribe(), f([
            p,
            y.getState(),
            y.getOriginalState()
          ]);
        }
      });
      l = () => {
        v(), d();
      };
    })];
    let s;
    a != null && u.push(new Promise((f) => {
      s = setTimeout(f, a, null);
    }));
    try {
      const f = await o_(t, Promise.race(u));
      return va(t), f;
    } finally {
      clearTimeout(s), l();
    }
  };
  return ((n, a) => Dm(r(n, a)));
}, c_ = (e) => {
  let { type: t, actionCreator: r, matcher: n, predicate: a, effect: l } = e;
  if (t) a = cr(t).match;
  else if (r)
    t = r.type, a = r.match;
  else if (n) a = n;
  else if (!a) throw new Error(rr(21));
  return Mm(l), {
    predicate: a,
    type: t,
    effect: l
  };
}, f_ = /* @__PURE__ */ go((e) => {
  const { type: t, predicate: r, effect: n } = c_(e);
  return {
    id: FD(),
    effect: n,
    type: t,
    predicate: r,
    pending: /* @__PURE__ */ new Set(),
    unsubscribe: () => {
      throw new Error(rr(22));
    }
  };
}, { withTypes: () => f_ }), Bb = (e, t) => {
  const { type: r, effect: n, predicate: a } = c_(t);
  return Array.from(e.values()).find((l) => (typeof r == "string" ? l.type === r : l.predicate === a) && l.effect === n);
}, Wb = (e, t) => {
  e.unsubscribe(), t != null && t.cancelActive && e.pending.forEach((r) => {
    r.abort(Nc);
  });
}, Ub = (e, t, r) => {
  try {
    e(t, r);
  } catch (n) {
    setTimeout(() => {
      throw n;
    }, 0);
  }
}, d_ = /* @__PURE__ */ go(/* @__PURE__ */ cr(`${ud}/add`), { withTypes: () => d_ }), rN = /* @__PURE__ */ cr(`${ud}/removeAll`), h_ = /* @__PURE__ */ go(/* @__PURE__ */ cr(`${ud}/remove`), { withTypes: () => h_ }), nN = (...e) => {
  console.error(`${ud}/error`, ...e);
}, Du = (e = {}) => {
  const t = /* @__PURE__ */ new Map(), r = /* @__PURE__ */ new Set(), { extra: n, onError: a = nN } = e;
  Mm(a);
  let l;
  const u = () => {
    if (!l) {
      const k = Array.from(t.values()), S = /* @__PURE__ */ new Set();
      let w = !1;
      for (const _ of k) typeof _.type == "string" ? S.add(_.type) : w = !0;
      l = {
        entries: k,
        types: S,
        anyType: w
      };
    }
    return l;
  }, s = (k) => {
    t.has(k.id) || (t.set(k.id, k), l = void 0);
  }, f = (k) => (k.unsubscribe = () => {
    t.delete(k.id) && (l = void 0);
  }, s(k), (S) => Wb(k, S)), d = ((k) => {
    const S = Bb(t, k) ?? f_(k);
    return f(S);
  });
  go(d, { withTypes: () => d });
  const v = (k) => {
    const S = Bb(t, k);
    return S && Wb(S, k), !!S;
  };
  go(v, { withTypes: () => v });
  const p = async (k, S, w, _) => {
    const O = new AbortController(), { signal: E } = O, P = tN(d, E), I = /* @__PURE__ */ new Set();
    try {
      k.pending.add(O), r.add(O), await k.effect(S, go({}, w, {
        getOriginalState: _,
        condition: (C, T) => P(C, T).then(Boolean),
        take: P,
        delay: l_(E),
        pause: of(E),
        extra: n,
        signal: E,
        fork: s_(E, I, w),
        unsubscribe: k.unsubscribe,
        subscribe: () => {
          s(k);
        },
        cancelActiveListeners: () => {
          k.pending.forEach((C, T, $) => {
            C !== O && (C.abort(Nc), $.delete(C));
          });
        },
        cancel: () => {
          O.abort(Nc), k.pending.delete(O);
        },
        throwIfCancelled: () => {
          va(E);
        }
      }));
    } catch (C) {
      C instanceof ld || Ub(a, C, { raisedBy: "effect" });
    } finally {
      await u_(I), O.abort(JD), r.delete(O), k.pending.delete(O);
    }
  }, y = () => {
    r.forEach((k) => {
      k.abort(Nc);
    }), t.clear(), l = void 0;
  };
  return {
    middleware: (k) => (S) => (w) => {
      if (!BA(w)) return S(w);
      if (d_.match(w)) return d(w.payload);
      if (rN.match(w)) {
        y();
        return;
      }
      if (h_.match(w)) return v(w.payload);
      let _ = k.getState();
      const O = () => {
        if (_ === Fb) throw new Error(rr(23));
        return _;
      };
      let E;
      try {
        E = S(w);
        const { entries: P, types: I, anyType: C } = u();
        if (C || I.has(w.type)) {
          const T = k.getState();
          for (const $ of P) {
            if (typeof $.type == "string" && $.type !== w.type) continue;
            let B = !1;
            try {
              B = $.predicate(w, T, _);
            } catch (F) {
              Ub(a, F, { raisedBy: "predicate" });
            }
            B && p($, w, k, O);
          }
        }
      } finally {
        _ = Fb;
      }
      return E;
    },
    startListening: d,
    stopListening: v,
    clearListeners: y
  };
};
function rr(e) {
  return `Minified Redux Toolkit error #${e}; visit https://redux-toolkit.js.org/Errors?code=${e} for the full message or use the non-minified dev environment for full errors. `;
}
var iN = {
  layoutType: "horizontal",
  width: 0,
  height: 0,
  margin: {
    top: 5,
    right: 5,
    bottom: 5,
    left: 5
  },
  scale: 1
}, v_ = Ot({
  name: "chartLayout",
  initialState: iN,
  reducers: {
    setLayout(e, t) {
      e.layoutType = t.payload;
    },
    setChartSize(e, t) {
      e.width = t.payload.width, e.height = t.payload.height;
    },
    setMargin(e, t) {
      var r, n, a, l;
      e.margin.top = (r = t.payload.top) !== null && r !== void 0 ? r : 0, e.margin.right = (n = t.payload.right) !== null && n !== void 0 ? n : 0, e.margin.bottom = (a = t.payload.bottom) !== null && a !== void 0 ? a : 0, e.margin.left = (l = t.payload.left) !== null && l !== void 0 ? l : 0;
    },
    setScale(e, t) {
      e.scale = t.payload;
    }
  }
}), sd = v_.actions, p_ = sd.setMargin, aN = sd.setLayout, oN = sd.setChartSize, lN = sd.setScale, uN = v_.reducer;
function m_(e, t, r) {
  return Array.isArray(e) ? e.slice(t, r + 1) : e;
}
function Ae(e) {
  return Number.isFinite(e);
}
function Oi(e) {
  return typeof e == "number" && e > 0 && Number.isFinite(e);
}
var sN = ["ignoreDataEntryColors"];
function cN(e, t) {
  if (e == null) return {};
  var r, n, a = fN(e, t);
  if (Object.getOwnPropertySymbols) {
    var l = Object.getOwnPropertySymbols(e);
    for (n = 0; n < l.length; n++) r = l[n], t.indexOf(r) === -1 && {}.propertyIsEnumerable.call(e, r) && (a[r] = e[r]);
  }
  return a;
}
function fN(e, t) {
  if (e == null) return {};
  var r = {};
  for (var n in e) if ({}.hasOwnProperty.call(e, n)) {
    if (t.indexOf(n) !== -1) continue;
    r[n] = e[n];
  }
  return r;
}
function dN(e, t) {
  return mN(e) || pN(e, t) || vN(e, t) || hN();
}
function hN() {
  throw new TypeError(`Invalid attempt to destructure non-iterable instance.
In order to be iterable, non-array objects must have a [Symbol.iterator]() method.`);
}
function vN(e, t) {
  if (e) {
    if (typeof e == "string") return Kb(e, t);
    var r = {}.toString.call(e).slice(8, -1);
    return r === "Object" && e.constructor && (r = e.constructor.name), r === "Map" || r === "Set" ? Array.from(e) : r === "Arguments" || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(r) ? Kb(e, t) : void 0;
  }
}
function Kb(e, t) {
  (t == null || t > e.length) && (t = e.length);
  for (var r = 0, n = Array(t); r < t; r++) n[r] = e[r];
  return n;
}
function pN(e, t) {
  var r = e == null ? null : typeof Symbol < "u" && e[Symbol.iterator] || e["@@iterator"];
  if (r != null) {
    var n, a, l, u, s = [], f = !0, d = !1;
    try {
      if (l = (r = r.call(e)).next, t !== 0) for (; !(f = (n = l.call(r)).done) && (s.push(n.value), s.length !== t); f = !0) ;
    } catch (v) {
      d = !0, a = v;
    } finally {
      try {
        if (!f && r.return != null && (u = r.return(), Object(u) !== u)) return;
      } finally {
        if (d) throw a;
      }
    }
    return s;
  }
}
function mN(e) {
  if (Array.isArray(e)) return e;
}
function Hb(e, t) {
  var r = Object.keys(e);
  if (Object.getOwnPropertySymbols) {
    var n = Object.getOwnPropertySymbols(e);
    t && (n = n.filter(function(a) {
      return Object.getOwnPropertyDescriptor(e, a).enumerable;
    })), r.push.apply(r, n);
  }
  return r;
}
function tr(e) {
  for (var t = 1; t < arguments.length; t++) {
    var r = arguments[t] != null ? arguments[t] : {};
    t % 2 ? Hb(Object(r), !0).forEach(function(n) {
      yN(e, n, r[n]);
    }) : Object.getOwnPropertyDescriptors ? Object.defineProperties(e, Object.getOwnPropertyDescriptors(r)) : Hb(Object(r)).forEach(function(n) {
      Object.defineProperty(e, n, Object.getOwnPropertyDescriptor(r, n));
    });
  }
  return e;
}
function yN(e, t, r) {
  return (t = gN(t)) in e ? Object.defineProperty(e, t, { value: r, enumerable: !0, configurable: !0, writable: !0 }) : e[t] = r, e;
}
function gN(e) {
  var t = xN(e, "string");
  return typeof t == "symbol" ? t : t + "";
}
function xN(e, t) {
  if (typeof e != "object" || !e) return e;
  var r = e[Symbol.toPrimitive];
  if (r !== void 0) {
    var n = r.call(e, t);
    if (typeof n != "object") return n;
    throw new TypeError("@@toPrimitive must return a primitive value.");
  }
  return (t === "string" ? String : Number)(e);
}
function Je(e, t, r) {
  if (ut(e) || ut(t))
    return r;
  if (vn(t))
    return _i(e, t, r);
  if (typeof t == "function") {
    var n = t(e);
    return n === void 0 ? r : n;
  }
  return r;
}
var bN = (e, t, r) => {
  if (t && r) {
    var n = r.width, a = r.height, l = t.align, u = t.verticalAlign, s = t.layout, f = t.position, d = t.offset, v = d === void 0 ? 0 : d;
    if (f != null) {
      if (Kk(f)) {
        if (f === "top" && ge(e.top))
          return tr(tr({}, e), {}, {
            top: e.top + (a || 0) + v
          });
        if (f === "bottom" && ge(e.bottom))
          return tr(tr({}, e), {}, {
            bottom: e.bottom + (a || 0) + v
          });
        if (f === "left" && ge(e.left))
          return tr(tr({}, e), {}, {
            left: e.left + (n || 0) + v
          });
        if (f === "right" && ge(e.right))
          return tr(tr({}, e), {}, {
            right: e.right + (n || 0) + v
          });
      }
      return e;
    }
    if ((s === "vertical" || s === "horizontal" && u === "middle") && l !== "center" && ge(e[l]))
      return tr(tr({}, e), {}, {
        [l]: e[l] + (n || 0)
      });
    if ((s === "horizontal" || s === "vertical" && l === "center") && u !== "middle" && ge(e[u]))
      return tr(tr({}, e), {}, {
        [u]: e[u] + (a || 0)
      });
  }
  return e;
}, gn = (e, t) => e === "horizontal" && t === "xAxis" || e === "vertical" && t === "yAxis" || e === "centric" && t === "angleAxis" || e === "radial" && t === "radiusAxis", jY = (e, t, r, n) => {
  if (n)
    return e.map((s) => s.coordinate);
  var a, l, u = e.map((s) => (s.coordinate === t && (a = !0), s.coordinate === r && (l = !0), s.coordinate));
  return a || u.push(t), l || u.push(r), u;
}, TY = (e, t, r) => {
  if (!e)
    return null;
  var n = e.duplicateDomain, a = e.type, l = e.range, u = e.scale, s = e.realScaleType, f = e.isCategorical, d = e.categoricalDomain, v = e.tickCount, p = e.ticks, y = e.niceTicks, b = e.axisType;
  if (!u)
    return null;
  var k = s === "scaleBand" && u.bandwidth ? u.bandwidth() / 2 : 2, S = a === "category" && u.bandwidth ? u.bandwidth() / k : 0;
  if (b === "angleAxis" && l && l.length >= 2 && (S = l[0] > l[1] ? 2 * S : 0), p || y) {
    var w = (p || y || []).map((_, O) => {
      var E = n ? n.indexOf(_) : _, P = u.map(E);
      return Ae(P) ? {
        // If the scaleContent is not a number, the coordinate will be NaN.
        // That could be the case for example with a PointScale and a string as domain.
        coordinate: P + S,
        value: _,
        offset: S,
        index: O
      } : null;
    }).filter(Wt);
    return w;
  }
  return f && d ? d.map((_, O) => {
    var E = u.map(_);
    return Ae(E) ? {
      coordinate: E + S,
      value: _,
      index: O,
      offset: S
    } : null;
  }).filter(Wt) : u.ticks && v != null ? u.ticks(v).map((_, O) => {
    var E = u.map(_);
    return Ae(E) ? {
      coordinate: E + S,
      value: _,
      index: O,
      offset: S
    } : null;
  }).filter(Wt) : u.domain().map((_, O) => {
    var E = u.map(_);
    return Ae(E) ? {
      coordinate: E + S,
      // @ts-expect-error can't use Date as an index
      value: n ? n[_] : _,
      index: O,
      offset: S
    } : null;
  }).filter(Wt);
}, wN = (e, t) => {
  if (!t || t.length !== 2 || !ge(t[0]) || !ge(t[1]))
    return e;
  var r = Math.min(t[0], t[1]), n = Math.max(t[0], t[1]), a = [e[0], e[1]];
  return (!ge(e[0]) || e[0] < r) && (a[0] = r), (!ge(e[1]) || e[1] > n) && (a[1] = n), a[0] > n && (a[0] = n), a[1] < r && (a[1] = r), a;
}, SN = (e) => {
  var t, r = e.length;
  if (!(r <= 0)) {
    var n = (t = e[0]) === null || t === void 0 ? void 0 : t.length;
    if (!(n == null || n <= 0))
      for (var a = 0; a < n; ++a)
        for (var l = 0, u = 0, s = 0; s < r; ++s) {
          var f = e[s], d = f == null ? void 0 : f[a];
          if (d != null) {
            var v = d[1], p = d[0], y = hn(v) ? p : v;
            y >= 0 ? (d[0] = l, l += y, d[1] = l) : (d[0] = u, u += y, d[1] = u);
          }
        }
  }
}, kN = (e) => {
  var t, r = e.length;
  if (!(r <= 0)) {
    var n = (t = e[0]) === null || t === void 0 ? void 0 : t.length;
    if (!(n == null || n <= 0))
      for (var a = 0; a < n; ++a)
        for (var l = 0, u = 0; u < r; ++u) {
          var s = e[u], f = s == null ? void 0 : s[a];
          if (f != null) {
            var d = hn(f[1]) ? f[0] : f[1];
            d >= 0 ? (f[0] = l, l += d, f[1] = l) : (f[0] = 0, f[1] = 0);
          }
        }
  }
}, AN = {
  sign: SN,
  // @ts-expect-error definitelytyped types are incorrect
  expand: FT,
  // @ts-expect-error definitelytyped types are incorrect
  none: Sa,
  // @ts-expect-error definitelytyped types are incorrect
  silhouette: BT,
  // @ts-expect-error definitelytyped types are incorrect
  wiggle: WT,
  positive: kN
}, _N = (e, t, r) => {
  var n, a = (n = AN[r]) !== null && n !== void 0 ? n : Sa, l = zT().keys(t).value((s, f) => Number(Je(s, f, 0))).order(Pp).offset(a), u = l(e);
  return u.forEach((s, f) => {
    s.forEach((d, v) => {
      var p = Je(e[v], t[f], 0);
      Array.isArray(p) && p.length === 2 && ge(p[0]) && ge(p[1]) && (d[0] = p[0], d[1] = p[1]);
    });
  }), u;
};
function Nm(e) {
  return e == null ? void 0 : String(e);
}
function y_(e, t, r, n) {
  var a = t == null ? void 0 : t[n];
  if (ut(e))
    return a;
  var l = Je(r, e);
  return (a == null ? void 0 : a.value) === l ? a : t && Uk(t, "value", l);
}
function Vb(e) {
  var t = e.axis, r = e.ticks, n = e.bandSize, a = e.entry, l = e.index, u = e.dataKey;
  if (t.type === "category") {
    var s = y_(t.dataKey, r, a, l);
    return s ? s.coordinate + n / 2 : null;
  }
  var f = Je(a, ut(u) ? t.dataKey : u), d = t.scale.map(f);
  return ge(d) ? d : null;
}
var Yb = (e) => {
  var t = e.axis, r = e.ticks, n = e.offset, a = e.bandSize, l = e.entry, u = e.index;
  if (t.type === "category") {
    var s = y_(t.dataKey, r, l, u);
    return s ? s.coordinate + n : null;
  }
  var f = Je(l, t.dataKey, t.scale.domain()[u]);
  if (ut(f))
    return null;
  var d = t.scale.map(f);
  return ge(d) ? d - a / 2 + n : null;
}, PN = (e) => {
  var t = e.numericAxis, r = t.scale.domain();
  if (t.type === "number") {
    var n = Math.min(r[0], r[1]), a = Math.max(r[0], r[1]);
    return n <= 0 && a >= 0 ? 0 : a < 0 ? a : n;
  }
  return r[0];
}, ON = (e) => {
  var t = 1 / 0, r = -1 / 0;
  for (var n of e.flat(2))
    ge(n) && (t = Math.min(t, n), r = Math.max(r, n));
  return [t, r];
}, EN = (e) => [e[0] === 1 / 0 ? 0 : e[0], e[1] === -1 / 0 ? 0 : e[1]], CN = (e, t, r) => {
  if (!(e == null || Object.keys(e).length === 0))
    return EN(Object.keys(e).reduce((n, a) => {
      var l = e[a];
      if (!l)
        return n;
      var u = l.stackedData, s = u.reduce((f, d) => {
        var v = m_(d, t, r), p = ON(v);
        return !Ae(p[0]) || !Ae(p[1]) ? f : [Math.min(f[0], p[0]), Math.max(f[1], p[1])];
      }, [1 / 0, -1 / 0]);
      return [Math.min(s[0], n[0]), Math.max(s[1], n[1])];
    }, [1 / 0, -1 / 0]));
}, Gb = /^dataMin[\s]*-[\s]*([0-9]+([.]{1}[0-9]+){0,1})$/, qb = /^dataMax[\s]*\+[\s]*([0-9]+([.]{1}[0-9]+){0,1})$/, lf = (e, t, r) => {
  if (e && e.scale && e.scale.bandwidth) {
    var n = e.scale.bandwidth();
    if (!r || n > 0)
      return n;
  }
  if (e && t && t.length >= 2) {
    for (var a = Om(t, ($) => $.coordinate), l = [], u = 0, s = 1, f = a.length; s < f; s++) {
      var d, v, p = (((d = a[s]) === null || d === void 0 ? void 0 : d.coordinate) || 0) - (((v = a[s - 1]) === null || v === void 0 ? void 0 : v.coordinate) || 0);
      l.push(p), u = Math.max(p, u);
    }
    var y = u * 1e-4, b = 1 / 0;
    for (var k of l)
      k > y && (b = Math.min(k, b));
    return b === 1 / 0 ? 0 : b;
  }
  var S = (t == null ? void 0 : t.length) === 1 ? t[0] : void 0;
  if (r && (e == null ? void 0 : e.scale) != null && S != null) {
    var w = e.scale.range(), _ = dN(w, 2), O = _[0], E = O === void 0 ? 0 : O, P = _[1], I = P === void 0 ? 0 : P, C = S.coordinate, T = 2 * Math.min(Math.abs(C - E), Math.abs(I - C));
    if (T > 0)
      return T;
  }
  return r ? void 0 : 0;
};
function Xb(e) {
  var t = e.tooltipEntrySettings, r = e.dataKey, n = e.payload, a = e.value, l = e.name;
  t.ignoreDataEntryColors;
  var u = cN(t, sN);
  return tr(tr({}, u), {}, {
    dataKey: r,
    payload: n,
    value: a,
    name: l
  });
}
function cd(e, t) {
  if (e != null)
    return String(e);
  if (typeof t == "string")
    return t;
}
var IN = (e, t) => {
  if (t === "horizontal")
    return e.relativeX;
  if (t === "vertical")
    return e.relativeY;
}, jN = (e, t) => t === "centric" ? e.angle : e.radius, xn = (e) => e.layout.width, bn = (e) => e.layout.height, TN = (e) => e.layout.scale, g_ = (e) => e.layout.margin, fd = R((e) => e.cartesianAxis.xAxis, (e) => Object.values(e)), dd = R((e) => e.cartesianAxis.yAxis, (e) => Object.values(e)), MY = ["#1890FF", "#66B5FF", "#41D9C7", "#2FC25B", "#6EDB8F", "#9AE65C", "#FACC14", "#E6965C", "#57AD71", "#223273", "#738AE6", "#7564CC", "#8543E0", "#A877ED", "#5C8EE6", "#13C2C2", "#70E0E0", "#5CA3E6", "#3436C7", "#8082FF", "#DD81E6", "#F04864", "#FA7D92", "#D598D9"], MN = "data-recharts-item-index", DN = "data-recharts-item-id", Lo = 60, hd = 30;
function Zb(e, t) {
  var r = Object.keys(e);
  if (Object.getOwnPropertySymbols) {
    var n = Object.getOwnPropertySymbols(e);
    t && (n = n.filter(function(a) {
      return Object.getOwnPropertyDescriptor(e, a).enumerable;
    })), r.push.apply(r, n);
  }
  return r;
}
function vc(e) {
  for (var t = 1; t < arguments.length; t++) {
    var r = arguments[t] != null ? arguments[t] : {};
    t % 2 ? Zb(Object(r), !0).forEach(function(n) {
      NN(e, n, r[n]);
    }) : Object.getOwnPropertyDescriptors ? Object.defineProperties(e, Object.getOwnPropertyDescriptors(r)) : Zb(Object(r)).forEach(function(n) {
      Object.defineProperty(e, n, Object.getOwnPropertyDescriptor(r, n));
    });
  }
  return e;
}
function NN(e, t, r) {
  return (t = $N(t)) in e ? Object.defineProperty(e, t, { value: r, enumerable: !0, configurable: !0, writable: !0 }) : e[t] = r, e;
}
function $N(e) {
  var t = RN(e, "string");
  return typeof t == "symbol" ? t : t + "";
}
function RN(e, t) {
  if (typeof e != "object" || !e) return e;
  var r = e[Symbol.toPrimitive];
  if (r !== void 0) {
    var n = r.call(e, t);
    if (typeof n != "object") return n;
    throw new TypeError("@@toPrimitive must return a primitive value.");
  }
  return (t === "string" ? String : Number)(e);
}
var LN = (e) => e.brush.height;
function zN(e) {
  var t = dd(e);
  return t.reduce((r, n) => {
    if (n.orientation === "left" && !n.mirror && !n.hide) {
      var a = typeof n.width == "number" ? n.width : Lo;
      return r + a;
    }
    return r;
  }, 0);
}
function FN(e) {
  var t = dd(e);
  return t.reduce((r, n) => {
    if (n.orientation === "right" && !n.mirror && !n.hide) {
      var a = typeof n.width == "number" ? n.width : Lo;
      return r + a;
    }
    return r;
  }, 0);
}
function BN(e) {
  var t = fd(e);
  return t.reduce((r, n) => {
    if (n.orientation === "top" && !n.mirror && !n.hide) {
      var a = typeof n.height == "number" ? n.height : hd;
      return r + a;
    }
    return r;
  }, 0);
}
function WN(e) {
  var t = fd(e);
  return t.reduce((r, n) => {
    if (n.orientation === "bottom" && !n.mirror && !n.hide) {
      var a = typeof n.height == "number" ? n.height : hd;
      return r + a;
    }
    return r;
  }, 0);
}
var dt = R([xn, bn, g_, LN, zN, FN, BN, WN, LA, uD], (e, t, r, n, a, l, u, s, f, d) => {
  var v = {
    left: (r.left || 0) + a,
    right: (r.right || 0) + l
  }, p = {
    top: (r.top || 0) + u,
    bottom: (r.bottom || 0) + s
  }, y = vc(vc({}, p), v), b = y.bottom;
  y.bottom += n, y = bN(y, f, d);
  var k = e - y.left - y.right, S = t - y.top - y.bottom;
  return vc(vc({
    brushBottom: b
  }, y), {}, {
    // never return negative values for height and width
    width: Math.max(k, 0),
    height: Math.max(S, 0)
  });
}), UN = R(dt, (e) => ({
  x: e.left,
  y: e.top,
  width: e.width,
  height: e.height
})), $m = R(xn, bn, (e, t) => ({
  x: 0,
  y: 0,
  width: e,
  height: t
})), KN = /* @__PURE__ */ x.createContext(null), Et = () => x.useContext(KN) != null, vd = (e) => e.brush, pd = R([vd, dt, g_], (e, t, r) => ({
  height: e.height,
  x: ge(e.x) ? e.x : t.left,
  y: ge(e.y) ? e.y : t.top + t.height + t.brushBottom - ((r == null ? void 0 : r.bottom) || 0),
  width: ge(e.width) ? e.width : t.width
}));
function HN(e, t, { signal: r, edges: n } = {}) {
  let a, l = null;
  const u = n != null && n.includes("leading"), s = n == null || n.includes("trailing"), f = () => {
    l !== null && (e.apply(a, l), a = void 0, l = null);
  }, d = () => {
    s && f(), b();
  };
  let v = null;
  const p = () => {
    v != null && clearTimeout(v), v = setTimeout(() => {
      v = null, d();
    }, t);
  }, y = () => {
    v !== null && (clearTimeout(v), v = null);
  }, b = () => {
    y(), a = void 0, l = null;
  }, k = () => {
    f();
  }, S = function(...w) {
    if (r != null && r.aborted) return;
    a = this, l = w;
    const _ = v == null;
    p(), u && _ && f();
  };
  return S.schedule = p, S.cancel = b, S.flush = k, r == null || r.addEventListener("abort", b, { once: !0 }), S;
}
function VN(e, t = 0, r = {}) {
  typeof r != "object" && (r = {});
  const { leading: n = !1, trailing: a = !0, maxWait: l } = r, u = Array(2);
  n && (u[0] = "leading"), a && (u[1] = "trailing");
  let s, f = null;
  const d = HN(function(...y) {
    s = e.apply(this, y), f = null;
  }, t, { edges: u }), v = function(...y) {
    return l != null && (f === null && (f = Date.now()), Date.now() - f >= l) ? ((n || a) && (s = e.apply(this, y)), f = Date.now(), d.cancel(), d.schedule(), s) : (d.apply(this, y), s);
  }, p = () => (d.flush(), s);
  return v.cancel = d.cancel, v.flush = p, v;
}
function YN(e, t = 0, r = {}) {
  const { leading: n = !0, trailing: a = !0 } = r;
  return VN(e, t, {
    leading: n,
    maxWait: t,
    trailing: a
  });
}
var Qb = function(t, r) {
  for (var n = arguments.length, a = new Array(n > 2 ? n - 2 : 0), l = 2; l < n; l++)
    a[l - 2] = arguments[l];
  if (typeof console < "u" && console.warn && (r === void 0 && console.warn("LogUtils requires an error message argument"), !t))
    if (r === void 0)
      console.warn("Minified exception occurred; use the non-minified dev environment for the full error message and additional helpful warnings.");
    else {
      var u = 0;
      console.warn(r.replace(/%s/g, () => a[u++]));
    }
}, on = {
  width: "100%",
  height: "100%",
  debounce: 0,
  minWidth: 0,
  initialDimension: {
    width: -1,
    height: -1
  }
}, x_ = (e, t, r) => {
  var n = r.width, a = n === void 0 ? on.width : n, l = r.height, u = l === void 0 ? on.height : l, s = r.aspect, f = r.maxHeight, d = wa(a) ? e : Number(a), v = wa(u) ? t : Number(u);
  return s && s > 0 && (d ? v = d / s : v && (d = v * s), f && v != null && v > f && (v = f)), {
    calculatedWidth: d,
    calculatedHeight: v
  };
}, GN = {
  width: 0,
  height: 0,
  overflow: "visible"
}, qN = {
  width: 0,
  overflowX: "visible"
}, XN = {
  height: 0,
  overflowY: "visible"
}, ZN = {}, QN = (e) => {
  var t = e.width, r = e.height, n = wa(t), a = wa(r);
  return n && a ? GN : n ? qN : a ? XN : ZN;
};
function JN(e) {
  var t = e.width, r = e.height, n = e.aspect, a = t, l = r;
  return a === void 0 && l === void 0 ? (a = on.width, l = on.height) : a === void 0 ? a = n && n > 0 ? void 0 : on.width : l === void 0 && (l = n && n > 0 ? void 0 : on.height), {
    width: a,
    height: l
  };
}
var e$ = ["aspect", "initialDimension", "width", "height", "minWidth", "minHeight", "maxHeight", "children", "debounce", "id", "className", "onResize", "style"];
function uf() {
  return uf = Object.assign ? Object.assign.bind() : function(e) {
    for (var t = 1; t < arguments.length; t++) {
      var r = arguments[t];
      for (var n in r) ({}).hasOwnProperty.call(r, n) && (e[n] = r[n]);
    }
    return e;
  }, uf.apply(null, arguments);
}
function Jb(e, t) {
  var r = Object.keys(e);
  if (Object.getOwnPropertySymbols) {
    var n = Object.getOwnPropertySymbols(e);
    t && (n = n.filter(function(a) {
      return Object.getOwnPropertyDescriptor(e, a).enumerable;
    })), r.push.apply(r, n);
  }
  return r;
}
function e1(e) {
  for (var t = 1; t < arguments.length; t++) {
    var r = arguments[t] != null ? arguments[t] : {};
    t % 2 ? Jb(Object(r), !0).forEach(function(n) {
      t$(e, n, r[n]);
    }) : Object.getOwnPropertyDescriptors ? Object.defineProperties(e, Object.getOwnPropertyDescriptors(r)) : Jb(Object(r)).forEach(function(n) {
      Object.defineProperty(e, n, Object.getOwnPropertyDescriptor(r, n));
    });
  }
  return e;
}
function t$(e, t, r) {
  return (t = r$(t)) in e ? Object.defineProperty(e, t, { value: r, enumerable: !0, configurable: !0, writable: !0 }) : e[t] = r, e;
}
function r$(e) {
  var t = n$(e, "string");
  return typeof t == "symbol" ? t : t + "";
}
function n$(e, t) {
  if (typeof e != "object" || !e) return e;
  var r = e[Symbol.toPrimitive];
  if (r !== void 0) {
    var n = r.call(e, t);
    if (typeof n != "object") return n;
    throw new TypeError("@@toPrimitive must return a primitive value.");
  }
  return (t === "string" ? String : Number)(e);
}
function i$(e, t) {
  return u$(e) || l$(e, t) || o$(e, t) || a$();
}
function a$() {
  throw new TypeError(`Invalid attempt to destructure non-iterable instance.
In order to be iterable, non-array objects must have a [Symbol.iterator]() method.`);
}
function o$(e, t) {
  if (e) {
    if (typeof e == "string") return t1(e, t);
    var r = {}.toString.call(e).slice(8, -1);
    return r === "Object" && e.constructor && (r = e.constructor.name), r === "Map" || r === "Set" ? Array.from(e) : r === "Arguments" || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(r) ? t1(e, t) : void 0;
  }
}
function t1(e, t) {
  (t == null || t > e.length) && (t = e.length);
  for (var r = 0, n = Array(t); r < t; r++) n[r] = e[r];
  return n;
}
function l$(e, t) {
  var r = e == null ? null : typeof Symbol < "u" && e[Symbol.iterator] || e["@@iterator"];
  if (r != null) {
    var n, a, l, u, s = [], f = !0, d = !1;
    try {
      if (l = (r = r.call(e)).next, t !== 0) for (; !(f = (n = l.call(r)).done) && (s.push(n.value), s.length !== t); f = !0) ;
    } catch (v) {
      d = !0, a = v;
    } finally {
      try {
        if (!f && r.return != null && (u = r.return(), Object(u) !== u)) return;
      } finally {
        if (d) throw a;
      }
    }
    return s;
  }
}
function u$(e) {
  if (Array.isArray(e)) return e;
}
function s$(e, t) {
  if (e == null) return {};
  var r, n, a = c$(e, t);
  if (Object.getOwnPropertySymbols) {
    var l = Object.getOwnPropertySymbols(e);
    for (n = 0; n < l.length; n++) r = l[n], t.indexOf(r) === -1 && {}.propertyIsEnumerable.call(e, r) && (a[r] = e[r]);
  }
  return a;
}
function c$(e, t) {
  if (e == null) return {};
  var r = {};
  for (var n in e) if ({}.hasOwnProperty.call(e, n)) {
    if (t.indexOf(n) !== -1) continue;
    r[n] = e[n];
  }
  return r;
}
var b_ = /* @__PURE__ */ x.createContext(on.initialDimension);
function f$(e) {
  return Oi(e.width) && Oi(e.height);
}
function w_(e) {
  var t = e.children, r = e.width, n = e.height, a = x.useMemo(() => ({
    width: r,
    height: n
  }), [r, n]);
  return f$(a) ? /* @__PURE__ */ x.createElement(b_.Provider, {
    value: a
  }, t) : null;
}
var Rm = () => x.useContext(b_), d$ = /* @__PURE__ */ x.forwardRef((e, t) => {
  var r = e.aspect, n = e.initialDimension, a = n === void 0 ? on.initialDimension : n, l = e.width, u = e.height, s = e.minWidth, f = s === void 0 ? on.minWidth : s, d = e.minHeight, v = e.maxHeight, p = e.children, y = e.debounce, b = y === void 0 ? on.debounce : y, k = e.id, S = e.className, w = e.onResize, _ = e.style, O = _ === void 0 ? {} : _, E = s$(e, e$), P = x.useRef(null), I = x.useRef();
  I.current = w, x.useImperativeHandle(t, () => P.current);
  var C = x.useState({
    containerWidth: a.width,
    containerHeight: a.height
  }), T = i$(C, 2), $ = T[0], B = T[1], F = x.useCallback((se, oe) => {
    B((H) => {
      var re = Math.round(se), G = Math.round(oe);
      return H.containerWidth === re && H.containerHeight === G ? H : {
        containerWidth: re,
        containerHeight: G
      };
    });
  }, []);
  x.useEffect(() => {
    if (P.current == null || typeof ResizeObserver > "u")
      return Di;
    var se = (M) => {
      var K, ae = M[0];
      if (ae != null) {
        var ie = ae.contentRect, ve = ie.width, xe = ie.height;
        F(ve, xe), (K = I.current) === null || K === void 0 || K.call(I, ve, xe);
      }
    };
    b > 0 && (se = YN(se, b, {
      trailing: !0,
      leading: !1
    }));
    var oe = new ResizeObserver(se), H = P.current.getBoundingClientRect(), re = H.width, G = H.height;
    return F(re, G), oe.observe(P.current), () => {
      oe.disconnect();
    };
  }, [F, b]);
  var q = $.containerWidth, W = $.containerHeight;
  Qb(!r || r > 0, "The aspect(%s) must be greater than zero.", r);
  var Q = x_(q, W, {
    width: l,
    height: u,
    aspect: r,
    maxHeight: v
  }), V = Q.calculatedWidth, le = Q.calculatedHeight;
  return Qb(q < 0 || W < 0 || V != null && V > 0 || le != null && le > 0, `The width(%s) and height(%s) of chart should be greater than 0,
       please check the style of container, or the props width(%s) and height(%s),
       or add a minWidth(%s) or minHeight(%s) or use aspect(%s) to control the
       height and width.`, V, le, l, u, f, d, r), /* @__PURE__ */ x.createElement("div", uf({
    id: k ? "".concat(k) : void 0,
    className: Be("recharts-responsive-container", S),
    style: e1(e1({}, O), {}, {
      width: l,
      height: u,
      minWidth: f,
      minHeight: d,
      maxHeight: v
    }),
    ref: P
  }, E), /* @__PURE__ */ x.createElement("div", {
    style: QN({
      width: l,
      height: u
    })
  }, /* @__PURE__ */ x.createElement(w_, {
    width: V,
    height: le
  }, p)));
}), DY = /* @__PURE__ */ x.forwardRef((e, t) => {
  var r = Rm();
  if (Oi(r.width) && Oi(r.height))
    return e.children;
  var n = JN({
    width: e.width,
    height: e.height,
    aspect: e.aspect
  }), a = n.width, l = n.height, u = x_(void 0, void 0, {
    width: a,
    height: l,
    aspect: e.aspect,
    maxHeight: e.maxHeight
  }), s = u.calculatedWidth, f = u.calculatedHeight;
  return ge(s) && ge(f) ? /* @__PURE__ */ x.createElement(w_, {
    width: s,
    height: f
  }, e.children) : /* @__PURE__ */ x.createElement(d$, uf({}, e, {
    width: a,
    height: l,
    ref: t
  }));
}), md = () => {
  var e, t = Et(), r = ce(UN), n = ce(pd), a = (e = ce(vd)) === null || e === void 0 ? void 0 : e.padding;
  return !t || !n || !a ? r : {
    width: n.width - a.left - a.right,
    height: n.height - a.top - a.bottom,
    x: a.left,
    y: a.top
  };
}, h$ = {
  top: 0,
  bottom: 0,
  left: 0,
  right: 0,
  width: 0,
  height: 0,
  brushBottom: 0
}, NY = () => {
  var e;
  return (e = ce(dt)) !== null && e !== void 0 ? e : h$;
}, v$ = () => ce(xn), p$ = () => ce(bn), Ee = (e) => e.layout.layoutType, zo = () => ce(Ee), Lm = () => {
  var e = zo();
  if (e === "horizontal" || e === "vertical")
    return e;
}, zm = (e) => {
  var t = e.layout.layoutType;
  if (t === "centric" || t === "radial")
    return t;
}, $Y = () => ce(zm), m$ = () => {
  var e = zo();
  return e !== void 0;
}, Nu = (e) => {
  var t = We(), r = Et(), n = e.width, a = e.height, l = Rm(), u = n, s = a;
  return l && (u = l.width > 0 ? l.width : n, s = l.height > 0 ? l.height : a), x.useEffect(() => {
    !r && Oi(u) && Oi(s) && t(oN({
      width: u,
      height: s
    }));
  }, [t, r, u, s]), null;
}, RY = (e) => {
  var t = e.margin, r = We();
  return x.useEffect(() => {
    r(p_(t));
  }, [r, t]), null;
}, y$ = {
  settings: {
    layout: "horizontal",
    align: "center",
    verticalAlign: "bottom",
    itemSorter: "value",
    position: void 0,
    offset: 0
  },
  size: {
    width: 0,
    height: 0
  },
  payload: []
}, S_ = Ot({
  name: "legend",
  initialState: y$,
  reducers: {
    setLegendSize(e, t) {
      e.size.width = t.payload.width, e.size.height = t.payload.height;
    },
    setLegendSettings(e, t) {
      e.settings.align = t.payload.align, e.settings.layout = t.payload.layout, e.settings.verticalAlign = t.payload.verticalAlign, e.settings.itemSorter = t.payload.itemSorter, e.settings.position = t.payload.position, e.settings.offset = t.payload.offset;
    },
    addLegendPayload: {
      reducer(e, t) {
        e.payload.push(De(t.payload));
      },
      prepare: Ze()
    },
    replaceLegendPayload: {
      reducer(e, t) {
        var r = t.payload, n = r.prev, a = r.next, l = kr(e).payload.indexOf(De(n));
        l > -1 && (e.payload[l] = De(a));
      },
      prepare: Ze()
    },
    removeLegendPayload: {
      reducer(e, t) {
        var r = kr(e).payload.indexOf(De(t.payload));
        r > -1 && e.payload.splice(r, 1);
      },
      prepare: Ze()
    }
  }
}), $u = S_.actions;
$u.setLegendSize;
$u.setLegendSettings;
var k_ = $u.addLegendPayload, A_ = $u.replaceLegendPayload, __ = $u.removeLegendPayload, g$ = S_.reducer, Yv = { exports: {} }, Gv = {};
/**
 * @license React
 * use-sync-external-store-with-selector.production.js
 *
 * Copyright (c) Meta Platforms, Inc. and affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */
var r1;
function x$() {
  if (r1) return Gv;
  r1 = 1;
  var e = No();
  function t(f, d) {
    return f === d && (f !== 0 || 1 / f === 1 / d) || f !== f && d !== d;
  }
  var r = typeof Object.is == "function" ? Object.is : t, n = e.useSyncExternalStore, a = e.useRef, l = e.useEffect, u = e.useMemo, s = e.useDebugValue;
  return Gv.useSyncExternalStoreWithSelector = function(f, d, v, p, y) {
    var b = a(null);
    if (b.current === null) {
      var k = { hasValue: !1, value: null };
      b.current = k;
    } else k = b.current;
    b = u(
      function() {
        function w(I) {
          if (!_) {
            if (_ = !0, O = I, I = p(I), y !== void 0 && k.hasValue) {
              var C = k.value;
              if (y(C, I))
                return E = C;
            }
            return E = I;
          }
          if (C = E, r(O, I)) return C;
          var T = p(I);
          return y !== void 0 && y(C, T) ? (O = I, C) : (O = I, E = T);
        }
        var _ = !1, O, E, P = v === void 0 ? null : v;
        return [
          function() {
            return w(d());
          },
          P === null ? void 0 : function() {
            return w(P());
          }
        ];
      },
      [d, v, p, y]
    );
    var S = n(f, b[0], b[1]);
    return l(
      function() {
        k.hasValue = !0, k.value = S;
      },
      [S]
    ), s(S), S;
  }, Gv;
}
var n1;
function b$() {
  return n1 || (n1 = 1, Yv.exports = x$()), Yv.exports;
}
b$();
function w$(e) {
  e();
}
function S$() {
  let e = null, t = null;
  return {
    clear() {
      e = null, t = null;
    },
    notify() {
      w$(() => {
        let r = e;
        for (; r; )
          r.callback(), r = r.next;
      });
    },
    get() {
      const r = [];
      let n = e;
      for (; n; )
        r.push(n), n = n.next;
      return r;
    },
    subscribe(r) {
      let n = !0;
      const a = t = {
        callback: r,
        next: null,
        prev: t
      };
      return a.prev ? a.prev.next = a : e = a, function() {
        !n || e === null || (n = !1, a.next ? a.next.prev = a.prev : t = a.prev, a.prev ? a.prev.next = a.next : e = a.next);
      };
    }
  };
}
const i1 = {
  notify() {
  },
  get: () => []
};
function k$(e, t) {
  let r, n = i1, a = 0, l = !1;
  function u(S) {
    v();
    const w = n.subscribe(S);
    let _ = !1;
    return () => {
      _ || (_ = !0, w(), p());
    };
  }
  function s() {
    n.notify();
  }
  function f() {
    k.onStateChange && k.onStateChange();
  }
  function d() {
    return l;
  }
  function v() {
    a++, r || (r = e.subscribe(f), n = S$());
  }
  function p() {
    a--, r && a === 0 && (r(), r = void 0, n.clear(), n = i1);
  }
  function y() {
    l || (l = !0, v());
  }
  function b() {
    l && (l = !1, p());
  }
  const k = {
    addNestedSub: u,
    notifyNestedSubs: s,
    handleChangeWrapper: f,
    isSubscribed: d,
    trySubscribe: y,
    tryUnsubscribe: b,
    getListeners: () => n
  };
  return k;
}
const A$ = () => typeof window < "u" && typeof window.document < "u" && typeof window.document.createElement < "u", _$ = /* @__PURE__ */ A$(), P$ = () => typeof navigator < "u" && navigator.product === "ReactNative", O$ = /* @__PURE__ */ P$(), E$ = () => _$ || O$ ? x.useLayoutEffect : x.useEffect, C$ = /* @__PURE__ */ E$();
function a1(e, t) {
  return e === t ? e !== 0 || t !== 0 || 1 / e === 1 / t : e !== e && t !== t;
}
function I$(e, t) {
  if (a1(e, t)) return !0;
  if (typeof e != "object" || e === null || typeof t != "object" || t === null) return !1;
  const r = Object.keys(e), n = Object.keys(t);
  if (r.length !== n.length) return !1;
  for (let a = 0; a < r.length; a++) if (!Object.prototype.hasOwnProperty.call(t, r[a]) || !a1(e[r[a]], t[r[a]])) return !1;
  return !0;
}
const qv = /* @__PURE__ */ Symbol.for("react-redux-context"), Xv = typeof globalThis < "u" ? globalThis : {};
function j$() {
  if (!x.createContext) return {};
  const e = Xv[qv] ?? (Xv[qv] = /* @__PURE__ */ new Map());
  let t = e.get(x.createContext);
  return t || (t = x.createContext(null), e.set(x.createContext, t)), t;
}
const T$ = /* @__PURE__ */ j$();
function M$(e) {
  const { children: t, context: r, serverState: n, store: a } = e, l = x.useMemo(() => {
    const f = k$(a);
    return {
      store: a,
      subscription: f,
      getServerState: n != null ? () => n : void 0
    };
  }, [a, n]), u = x.useMemo(() => a.getState(), [a]);
  C$(() => {
    const { subscription: f } = l;
    return f.onStateChange = f.notifyNestedSubs, f.trySubscribe(), u !== a.getState() && f.notifyNestedSubs(), () => {
      f.tryUnsubscribe(), f.onStateChange = void 0;
    };
  }, [l, u]);
  const s = r || T$;
  return /* @__PURE__ */ x.createElement(s.Provider, { value: l }, t);
}
var D$ = /* @__PURE__ */ new Set([
  "axisLine",
  "tickLine",
  "activeBar",
  "activeDot",
  "activeLabel",
  "activeShape",
  "allowEscapeViewBox",
  "background",
  "cursor",
  "dot",
  "label",
  "line",
  "margin",
  "padding",
  "position",
  "shape",
  "style",
  "tick",
  "wrapperStyle",
  // radius can be an array of 4 numbers, easy to compare shallowly
  "radius",
  "throttledEvents"
]);
function N$(e, t) {
  return e == null && t == null ? !0 : typeof e == "number" && typeof t == "number" ? e === t || e !== e && t !== t : e === t;
}
function Ca(e, t) {
  var r = /* @__PURE__ */ new Set([...Object.keys(e), ...Object.keys(t)]);
  for (var n of r)
    if (D$.has(n)) {
      if (e[n] == null && t[n] == null)
        continue;
      if (!I$(e[n], t[n]))
        return !1;
    } else if (!N$(e[n], t[n]))
      return !1;
  return !0;
}
var $$ = 1e-6;
function sf(e, t) {
  return e === t ? !0 : e == null || t == null ? !1 : Number.isNaN(e) && Number.isNaN(t) ? !0 : Math.abs(e - t) < $$;
}
function R$(e, t) {
  return typeof e == "number" && typeof t == "number" ? sf(e, t) : e instanceof Date && t instanceof Date ? e.getTime() === t.getTime() : Object.is(e, t);
}
function o1(e, t) {
  return e === t ? !0 : e == null || t == null || e.length !== t.length ? !1 : e.every((r, n) => R$(r, t[n]));
}
function LY(e, t) {
  var r, n;
  return e === t ? !0 : e == null || t == null ? !1 : o1(e.domain(), t.domain()) && o1(e.range(), t.range()) && sf((r = e.bandwidth) === null || r === void 0 ? void 0 : r.call(e), (n = t.bandwidth) === null || n === void 0 ? void 0 : n.call(t));
}
function L$(e, t) {
  return e == null || e.length !== t.length ? !1 : e.every((r, n) => {
    var a = t[n];
    return a != null && r.value === a.value && sf(r.coordinate, a.coordinate) && sf(r.offset, a.offset) && r.index === a.index;
  });
}
var z$ = () => !(typeof window < "u" && window.document && window.document.createElement && window.setTimeout), Ru = {
  isSsr: z$()
};
function F$(e, t) {
  return K$(e) || U$(e, t) || W$(e, t) || B$();
}
function B$() {
  throw new TypeError(`Invalid attempt to destructure non-iterable instance.
In order to be iterable, non-array objects must have a [Symbol.iterator]() method.`);
}
function W$(e, t) {
  if (e) {
    if (typeof e == "string") return l1(e, t);
    var r = {}.toString.call(e).slice(8, -1);
    return r === "Object" && e.constructor && (r = e.constructor.name), r === "Map" || r === "Set" ? Array.from(e) : r === "Arguments" || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(r) ? l1(e, t) : void 0;
  }
}
function l1(e, t) {
  (t == null || t > e.length) && (t = e.length);
  for (var r = 0, n = Array(t); r < t; r++) n[r] = e[r];
  return n;
}
function U$(e, t) {
  var r = e == null ? null : typeof Symbol < "u" && e[Symbol.iterator] || e["@@iterator"];
  if (r != null) {
    var n, a, l, u, s = [], f = !0, d = !1;
    try {
      if (l = (r = r.call(e)).next, t !== 0) for (; !(f = (n = l.call(r)).done) && (s.push(n.value), s.length !== t); f = !0) ;
    } catch (v) {
      d = !0, a = v;
    } finally {
      try {
        if (!f && r.return != null && (u = r.return(), Object(u) !== u)) return;
      } finally {
        if (d) throw a;
      }
    }
    return s;
  }
}
function K$(e) {
  if (Array.isArray(e)) return e;
}
function H$() {
  var e = x.useState(() => Ru.isSsr || !window.matchMedia ? !1 : window.matchMedia("(prefers-reduced-motion: reduce)").matches), t = F$(e, 2), r = t[0], n = t[1];
  return x.useEffect(() => {
    if (window.matchMedia) {
      var a = window.matchMedia("(prefers-reduced-motion: reduce)"), l = () => {
        n(a.matches);
      };
      return a.addEventListener("change", l), () => {
        a.removeEventListener("change", l);
      };
    }
  }, []), r;
}
var V$ = () => {
  var e;
  return (e = ce((t) => t.rootProps.accessibilityLayer)) !== null && e !== void 0 ? e : !0;
};
function yu() {
  return yu = Object.assign ? Object.assign.bind() : function(e) {
    for (var t = 1; t < arguments.length; t++) {
      var r = arguments[t];
      for (var n in r) ({}).hasOwnProperty.call(r, n) && (e[n] = r[n]);
    }
    return e;
  }, yu.apply(null, arguments);
}
function u1(e, t) {
  var r = Object.keys(e);
  if (Object.getOwnPropertySymbols) {
    var n = Object.getOwnPropertySymbols(e);
    t && (n = n.filter(function(a) {
      return Object.getOwnPropertyDescriptor(e, a).enumerable;
    })), r.push.apply(r, n);
  }
  return r;
}
function s1(e) {
  for (var t = 1; t < arguments.length; t++) {
    var r = arguments[t] != null ? arguments[t] : {};
    t % 2 ? u1(Object(r), !0).forEach(function(n) {
      Y$(e, n, r[n]);
    }) : Object.getOwnPropertyDescriptors ? Object.defineProperties(e, Object.getOwnPropertyDescriptors(r)) : u1(Object(r)).forEach(function(n) {
      Object.defineProperty(e, n, Object.getOwnPropertyDescriptor(r, n));
    });
  }
  return e;
}
function Y$(e, t, r) {
  return (t = G$(t)) in e ? Object.defineProperty(e, t, { value: r, enumerable: !0, configurable: !0, writable: !0 }) : e[t] = r, e;
}
function G$(e) {
  var t = q$(e, "string");
  return typeof t == "symbol" ? t : t + "";
}
function q$(e, t) {
  if (typeof e != "object" || !e) return e;
  var r = e[Symbol.toPrimitive];
  if (r !== void 0) {
    var n = r.call(e, t);
    if (typeof n != "object") return n;
    throw new TypeError("@@toPrimitive must return a primitive value.");
  }
  return (t === "string" ? String : Number)(e);
}
var c1 = {
  curveBasisClosed: ET,
  curveBasisOpen: CT,
  curveBasis: OT,
  curveBumpX: hT,
  curveBumpY: vT,
  curveLinearClosed: IT,
  curveLinear: Gf,
  curveMonotoneX: jT,
  curveMonotoneY: TT,
  curveNatural: MT,
  curveStep: DT,
  curveStepAfter: $T,
  curveStepBefore: NT
}, cf = (e) => Ae(e.x) && Ae(e.y), f1 = (e) => e.base != null && cf(e.base) && cf(e), Hl = (e) => e.x, Vl = (e) => e.y, X$ = (e, t) => {
  if (typeof e == "function")
    return e;
  var r = "curve".concat(Eu(e));
  if ((r === "curveMonotone" || r === "curveBump") && t) {
    var n = c1["".concat(r).concat(t === "vertical" ? "Y" : "X")];
    if (n)
      return n;
  }
  return c1[r] || Gf;
}, d1 = {
  connectNulls: !1,
  type: "linear"
}, Z$ = (e) => {
  var t = e.type, r = t === void 0 ? d1.type : t, n = e.points, a = n === void 0 ? [] : n, l = e.baseLine, u = e.layout, s = e.connectNulls, f = s === void 0 ? d1.connectNulls : s, d = X$(r, u), v = f ? a.filter(cf) : a;
  if (Array.isArray(l)) {
    var p, y = a.map((_, O) => s1(s1({}, _), {}, {
      base: l[O]
    }));
    u === "vertical" ? p = sc().y(Vl).x1(Hl).x0((_) => _.base.x) : p = sc().x(Hl).y1(Vl).y0((_) => _.base.y);
    var b = p.defined(f1).curve(d), k = f ? y.filter(f1) : y;
    return b(k);
  }
  var S;
  u === "vertical" && ge(l) ? S = sc().y(Vl).x1(Hl).x0(l) : ge(l) ? S = sc().x(Hl).y1(Vl).y0(l) : S = Zk().x(Hl).y(Vl);
  var w = S.defined(cf).curve(d);
  return w(v);
}, h1 = (e) => {
  var t = e.className, r = e.points, n = e.path, a = e.pathRef, l = zo();
  if ((!r || !r.length) && !n)
    return null;
  var u = {
    type: e.type,
    points: e.points,
    baseLine: e.baseLine,
    layout: e.layout || l,
    connectNulls: e.connectNulls
  }, s = r && r.length ? Z$(u) : n;
  return /* @__PURE__ */ x.createElement("path", yu({}, _r(e), Jf(e), {
    className: Be("recharts-curve", t),
    d: s === null ? void 0 : s,
    ref: a
  }));
}, Zv = (e) => {
  var t = e.fill;
  return t != null && typeof t == "object" ? /* @__PURE__ */ x.createElement(Qf, {
    fill: t
  }, (r) => /* @__PURE__ */ x.createElement(h1, yu({}, e, {
    fill: r
  }))) : /* @__PURE__ */ x.createElement(h1, yu({}, e, {
    fill: t
  }));
}, ff = 1e-4, P_ = (e, t) => [0, 3 * e, 3 * t - 6 * e, 3 * e - 3 * t + 1], O_ = (e, t) => e.map((r, n) => r * t ** n).reduce((r, n) => r + n), v1 = (e, t) => (r) => {
  var n = P_(e, t);
  return O_(n, r);
}, Q$ = (e, t) => (r) => {
  var n = P_(e, t), a = [...n.map((l, u) => l * u).slice(1), 0];
  return O_(a, r);
}, J$ = (e) => {
  var t, r = e.split("(");
  if (r.length !== 2 || r[0] !== "cubic-bezier")
    return null;
  var n = (t = r[1]) === null || t === void 0 || (t = t.split(")")[0]) === null || t === void 0 ? void 0 : t.split(",");
  if (n == null || n.length !== 4)
    return null;
  var a = n.map((l) => parseFloat(l));
  return [a[0], a[1], a[2], a[3]];
}, eR = function() {
  for (var t = arguments.length, r = new Array(t), n = 0; n < t; n++)
    r[n] = arguments[n];
  if (r.length === 1)
    switch (r[0]) {
      case "linear":
        return [0, 0, 1, 1];
      case "ease":
        return [0.25, 0.1, 0.25, 1];
      case "ease-in":
        return [0.42, 0, 1, 1];
      case "ease-out":
        return [0, 0, 0.58, 1];
      case "ease-in-out":
        return [0.42, 0, 0.58, 1];
      default: {
        var a = J$(r[0]);
        if (a)
          return a;
      }
    }
  return r.length === 4 ? r : [0, 0, 1, 1];
}, tR = (e, t, r, n) => {
  var a = v1(e, r), l = v1(t, n), u = Q$(e, r), s = (d) => d > 1 ? 1 : d < 0 ? 0 : d, f = (d) => {
    for (var v = d > 1 ? 1 : d, p = v, y = 0; y < 8; ++y) {
      var b = a(p) - v, k = u(p);
      if (Math.abs(b - v) < ff || k < ff)
        return l(p);
      p = s(p - b / k);
    }
    return l(p);
  };
  return f.isStepper = !1, f;
}, p1 = function() {
  return tR(...eR(...arguments));
}, rR = function() {
  for (var t = arguments.length > 0 && arguments[0] !== void 0 ? arguments[0] : {}, r = t.stiff, n = r === void 0 ? 100 : r, a = t.damping, l = a === void 0 ? 8 : a, u = t.dt, s = u === void 0 ? 16.67 : u, f = 1, d = [0], v = 0, p = 0, y = 1e4, b = 0; b < y; ) {
    var k = -(v - f) * n, S = p * l;
    if (p += (k - S) * s / 1e3, v += p * s / 1e3, d.push(v), Math.abs(v - f) < ff && Math.abs(p) < ff)
      break;
    b++;
  }
  d[d.length - 1] = f;
  var w = d.length - 1;
  return (_) => {
    var O, E, P;
    if (_ <= 0) return 0;
    if (_ >= 1) return f;
    var I = _ * w, C = Math.floor(I), T = I - C;
    return ((O = d[C]) !== null && O !== void 0 ? O : 0) + (((E = d[C + 1]) !== null && E !== void 0 ? E : 0) - ((P = d[C]) !== null && P !== void 0 ? P : 0)) * T;
  };
}, nR = (e) => {
  if (typeof e == "string")
    switch (e) {
      case "ease":
      case "ease-in-out":
      case "ease-out":
      case "ease-in":
      case "linear":
        return p1(e);
      case "spring":
        return rR();
      default:
        if (e.split("(")[0] === "cubic-bezier")
          return p1(e);
    }
  return typeof e == "function" ? e : null;
}, iR = (e, t, r) => {
  var n, a = (l) => {
    var u = t.tick(l);
    if (t.getState() === "active") {
      if (r(t.getInterpolated()), t.getProgress() === 1) {
        t.complete(), n = void 0;
        return;
      }
      n = e.setTimeout(a, u);
      return;
    }
    n = e.setTimeout(a, u);
  };
  return n = e.setTimeout(a, 0), () => {
    var l;
    return (l = n) === null || l === void 0 ? void 0 : l();
  };
}, E_ = /* @__PURE__ */ x.createContext(iR);
E_.Provider;
function aR(e) {
  var t = x.useContext(E_);
  return x.useMemo(() => e ?? t, [e, t]);
}
function oR(e, t, r) {
  return (t = lR(t)) in e ? Object.defineProperty(e, t, { value: r, enumerable: !0, configurable: !0, writable: !0 }) : e[t] = r, e;
}
function lR(e) {
  var t = uR(e, "string");
  return typeof t == "symbol" ? t : t + "";
}
function uR(e, t) {
  if (typeof e != "object" || !e) return e;
  var r = e[Symbol.toPrimitive];
  if (r !== void 0) {
    var n = r.call(e, t);
    if (typeof n != "object") return n;
    throw new TypeError("@@toPrimitive must return a primitive value.");
  }
  return (t === "string" ? String : Number)(e);
}
var m1 = "init", y1 = "pending", g1 = "active", sR = "completed";
function $c(e) {
  return Math.max(0, e);
}
class C_ {
  /**
   * Returns the absolute time after the animationBegin delay has been completed,
   * and when the animationDuration started ticking.
   */
  getAnimationStartedTime() {
    return this.animationStartedTime;
  }
  /**
   * Returns the absolute time of when the animation began - now it will wait for {animationBegin} ms before the transition starts
   */
  getBeginStartedTime() {
    return this.beginStartedTime;
  }
  constructor(t) {
    var r;
    oR(this, "state", m1), this.animationId = t.animationId, this.onAnimationEnd = t.onAnimationEnd, this.animationDuration = $c(t.animationDuration), this.animationBegin = $c(t.animationBegin), this.progress = 0, this.from = t.from, this.to = t.to, this.easing = t.easing, (r = t.onAnimationStart) === null || r === void 0 || r.call(t);
  }
  /**
   * Returns the state machine current state
   * - `init`:       animation had just been created. It immediately calls `onAnimationStart`
   * - `pending`:    animation is now paused for `animationBegin` milliseconds until the transition begins
   * - `active`:     animation is transitioning items on screen
   * - `completed`:  animation has completed its transition and executed `onAnimationEnd`.
   *                 This state is final and the animation is no longer allowed to transition to other states.
   */
  getState() {
    return this.state;
  }
  /**
   * Returns the easing input or function
   */
  getEasing() {
    return this.easing;
  }
  /**
   * Returns the configuration - the duration of the transition.
   * Does not change in time, does not change when state changes, this is a static value.
   */
  getAnimationDuration() {
    return this.animationDuration;
  }
  /**
   * Sets the current time of the animation. The animation sets its internal state and progress accordingly.
   * This is current, absolute time; not additive!
   * This allows you to essentially "travel back in time" based on the value you pass in here.
   *
   * Returns the (relative) time remaining until the current activity is over.
   * Meaning: if the state is in a middle of a delay, returns the time left until the delay is finished.
   * If the state is in the middle of a transition, returns time left until that transition is complete.
   * This is useful because it's the same number you can take and put into setTimeout(fn, X)
   * as that's how much time we need to wait until the next state transition happens.
   */
  tick(t) {
    if (this.getState() === m1)
      return this.state = y1, this.beginStartedTime = t, this.animationBegin;
    if (this.getState() === y1) {
      if (this.beginStartedTime == null)
        throw new Error();
      var r = t - this.beginStartedTime;
      return r >= this.animationBegin ? (this.state = g1, this.animationStartedTime = t, this.nextAnimationUpdate(0)) : $c(this.animationBegin - r);
    }
    if (this.getState() === g1) {
      if (this.animationStartedTime == null)
        throw new Error();
      var n = t - this.animationStartedTime;
      return this.setProgress(n / this.animationDuration), this.nextAnimationUpdate(n);
    }
    return 0;
  }
  setProgress(t) {
    this.progress = Math.min(1, Math.max(0, t));
  }
  /**
   * Returns an abstract "progress" which is number between 0 and 1 which shows the distance of transition.
   * This progress depends on the animation state:
   * - `init`: 0
   * - `pending`: 0
   * - `active`: transitioning between [0, 1] based on the time elapsed
   * - `completed`: 1
   *
   * The progress is hard-capped to be between 0 and 1 (inclusive) to avoid overshooting caused by coarse timers.
   * For this reason, the easing function must be applied _after_ this animation state,
   * so that one has a chance to construct dynamic "overshoot" animations.
   *
   * The progress is linear with time.
   * If you wish for easing, use `getInterpolated()` instead.
   */
  getProgress() {
    return this.progress;
  }
  /**
   * Completes the animation. Completed animation:
   * - cannot be manipulated anymore
   * - its progress is set to 1
   * - tick function doesn't do anything
   * - getState() always returns 'completed'
   */
  complete() {
    if (this.progress = 1, this.state === "active") {
      var t;
      (t = this.onAnimationEnd) === null || t === void 0 || t.call(this);
    }
    this.state = sR;
  }
  /**
   * Returns the starting value of the animation.
   * Does not include progress, easing, interpolation, none of that - just the static starting value
   */
  getFrom() {
    return this.from;
  }
  /**
   * Returns the end value of the animation.
   * Does not include progress, easing, interpolation, none of that - just the static end value
   */
  getTo() {
    return this.to;
  }
  /**
   * Unique identifier of an animation
   */
  getAnimationId() {
    return this.animationId;
  }
  /**
   * Returns the configuration - the duration of delay in between animation initialization, and transition.
   * Does not change in time, does not change when state changes, this is a static value.
   */
  getAnimationBegin() {
    return this.animationBegin;
  }
  /**
   * Returns value of the transition at the current time.
   * The exact details differ based on the animation type
   */
  /**
   * Returns the duration of time of when the controller should ask for the next update
   */
}
class cR extends C_ {
  // eslint-disable-next-line class-methods-use-this
  nextAnimationUpdate() {
    return 0;
  }
  /**
   * Returns value of the animation after its easing function had been applied.
   * This value, unlike getProgress(), can escape the [0..1] range
   * because this is entirely within the easing function control. Spring typically does this.
   */
  getInterpolated() {
    return this.easing(ct(this.getFrom(), this.getTo(), this.getProgress()));
  }
}
class zY extends C_ {
  nextAnimationUpdate(t) {
    return $c(this.animationDuration - t);
  }
  /**
   * Returns the final value of the animation (the `to`).
   *
   * CSS transitions leave both interpolation and easing to the browser,
   * so all we need to do here is return the final state
   * and let browser handle the rest.
   */
  getInterpolated() {
    return this.getTo();
  }
}
class fR {
  setTimeout(t) {
    var r = arguments.length > 1 && arguments[1] !== void 0 ? arguments[1] : 0, n = performance.now(), a = null, l = (u) => {
      u - n >= r ? t(u) : a = requestAnimationFrame(l);
    };
    return a = requestAnimationFrame(l), () => {
      a != null && cancelAnimationFrame(a);
    };
  }
}
function dR(e, t) {
  return mR(e) || pR(e, t) || vR(e, t) || hR();
}
function hR() {
  throw new TypeError(`Invalid attempt to destructure non-iterable instance.
In order to be iterable, non-array objects must have a [Symbol.iterator]() method.`);
}
function vR(e, t) {
  if (e) {
    if (typeof e == "string") return x1(e, t);
    var r = {}.toString.call(e).slice(8, -1);
    return r === "Object" && e.constructor && (r = e.constructor.name), r === "Map" || r === "Set" ? Array.from(e) : r === "Arguments" || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(r) ? x1(e, t) : void 0;
  }
}
function x1(e, t) {
  (t == null || t > e.length) && (t = e.length);
  for (var r = 0, n = Array(t); r < t; r++) n[r] = e[r];
  return n;
}
function pR(e, t) {
  var r = e == null ? null : typeof Symbol < "u" && e[Symbol.iterator] || e["@@iterator"];
  if (r != null) {
    var n, a, l, u, s = [], f = !0, d = !1;
    try {
      if (l = (r = r.call(e)).next, t !== 0) for (; !(f = (n = l.call(r)).done) && (s.push(n.value), s.length !== t); f = !0) ;
    } catch (v) {
      d = !0, a = v;
    } finally {
      try {
        if (!f && r.return != null && (u = r.return(), Object(u) !== u)) return;
      } finally {
        if (d) throw a;
      }
    }
    return s;
  }
}
function mR(e) {
  if (Array.isArray(e)) return e;
}
var yR = {
  begin: 0,
  duration: 1e3,
  easing: "ease",
  isActive: !0,
  canBegin: !0,
  onAnimationEnd: () => {
  },
  onAnimationStart: () => {
  }
}, b1 = 0, Qv = 1;
function I_(e) {
  var t = fr(e, yR), r = t.animationId, n = t.isActive, a = t.canBegin, l = t.duration, u = t.easing, s = t.begin, f = t.onAnimationEnd, d = t.onAnimationStart, v = t.children, p = H$(), y = n === "auto" ? !Ru.isSsr && !p : n, b = aR(t.animationController), k = x.useState(y ? b1 : Qv), S = dR(k, 2), w = S[0], _ = S[1];
  return x.useEffect(() => {
    y || _(Qv);
  }, [y]), x.useEffect(() => {
    var O = nR(u);
    if (!y || !a || O == null)
      return Di;
    var E = new fR(), P = new cR({
      animationId: r,
      easing: O,
      animationDuration: l,
      animationBegin: s,
      onAnimationStart: d,
      onAnimationEnd: f,
      from: b1,
      to: Qv
    });
    return b(E, P, _);
  }, [b, r, y, a, l, u, s, d, f]), v(Number(w));
}
function j_(e) {
  var t = arguments.length > 1 && arguments[1] !== void 0 ? arguments[1] : "animation-", r = x.useRef(Bc(t)), n = x.useRef(e);
  return n.current !== e && (r.current = Bc(t), n.current = e), r.current;
}
var gR = (e) => e.replace(/([A-Z])/g, (t) => "-".concat(t.toLowerCase())), xR = (e, t, r) => e.map((n) => "".concat(gR(n), " ").concat(t, "ms ").concat(r)).join(","), bR = ["radius"], wR = ["radius"], w1, S1, k1, A1, _1, P1, O1, E1, C1, I1;
function j1(e, t) {
  var r = Object.keys(e);
  if (Object.getOwnPropertySymbols) {
    var n = Object.getOwnPropertySymbols(e);
    t && (n = n.filter(function(a) {
      return Object.getOwnPropertyDescriptor(e, a).enumerable;
    })), r.push.apply(r, n);
  }
  return r;
}
function T1(e) {
  for (var t = 1; t < arguments.length; t++) {
    var r = arguments[t] != null ? arguments[t] : {};
    t % 2 ? j1(Object(r), !0).forEach(function(n) {
      SR(e, n, r[n]);
    }) : Object.getOwnPropertyDescriptors ? Object.defineProperties(e, Object.getOwnPropertyDescriptors(r)) : j1(Object(r)).forEach(function(n) {
      Object.defineProperty(e, n, Object.getOwnPropertyDescriptor(r, n));
    });
  }
  return e;
}
function SR(e, t, r) {
  return (t = kR(t)) in e ? Object.defineProperty(e, t, { value: r, enumerable: !0, configurable: !0, writable: !0 }) : e[t] = r, e;
}
function kR(e) {
  var t = AR(e, "string");
  return typeof t == "symbol" ? t : t + "";
}
function AR(e, t) {
  if (typeof e != "object" || !e) return e;
  var r = e[Symbol.toPrimitive];
  if (r !== void 0) {
    var n = r.call(e, t);
    if (typeof n != "object") return n;
    throw new TypeError("@@toPrimitive must return a primitive value.");
  }
  return (t === "string" ? String : Number)(e);
}
function Po() {
  return Po = Object.assign ? Object.assign.bind() : function(e) {
    for (var t = 1; t < arguments.length; t++) {
      var r = arguments[t];
      for (var n in r) ({}).hasOwnProperty.call(r, n) && (e[n] = r[n]);
    }
    return e;
  }, Po.apply(null, arguments);
}
function M1(e, t) {
  if (e == null) return {};
  var r, n, a = _R(e, t);
  if (Object.getOwnPropertySymbols) {
    var l = Object.getOwnPropertySymbols(e);
    for (n = 0; n < l.length; n++) r = l[n], t.indexOf(r) === -1 && {}.propertyIsEnumerable.call(e, r) && (a[r] = e[r]);
  }
  return a;
}
function _R(e, t) {
  if (e == null) return {};
  var r = {};
  for (var n in e) if ({}.hasOwnProperty.call(e, n)) {
    if (t.indexOf(n) !== -1) continue;
    r[n] = e[n];
  }
  return r;
}
function D1(e, t) {
  return CR(e) || ER(e, t) || OR(e, t) || PR();
}
function PR() {
  throw new TypeError(`Invalid attempt to destructure non-iterable instance.
In order to be iterable, non-array objects must have a [Symbol.iterator]() method.`);
}
function OR(e, t) {
  if (e) {
    if (typeof e == "string") return N1(e, t);
    var r = {}.toString.call(e).slice(8, -1);
    return r === "Object" && e.constructor && (r = e.constructor.name), r === "Map" || r === "Set" ? Array.from(e) : r === "Arguments" || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(r) ? N1(e, t) : void 0;
  }
}
function N1(e, t) {
  (t == null || t > e.length) && (t = e.length);
  for (var r = 0, n = Array(t); r < t; r++) n[r] = e[r];
  return n;
}
function ER(e, t) {
  var r = e == null ? null : typeof Symbol < "u" && e[Symbol.iterator] || e["@@iterator"];
  if (r != null) {
    var n, a, l, u, s = [], f = !0, d = !1;
    try {
      if (l = (r = r.call(e)).next, t !== 0) for (; !(f = (n = l.call(r)).done) && (s.push(n.value), s.length !== t); f = !0) ;
    } catch (v) {
      d = !0, a = v;
    } finally {
      try {
        if (!f && r.return != null && (u = r.return(), Object(u) !== u)) return;
      } finally {
        if (d) throw a;
      }
    }
    return s;
  }
}
function CR(e) {
  if (Array.isArray(e)) return e;
}
function tn(e, t) {
  return t || (t = e.slice(0)), Object.freeze(Object.defineProperties(e, { raw: { value: Object.freeze(t) } }));
}
var $1 = (e, t, r, n, a) => {
  var l = Si(r), u = Si(n), s = Math.min(Math.abs(l) / 2, Math.abs(u) / 2), f = u >= 0 ? 1 : -1, d = l >= 0 ? 1 : -1, v = u >= 0 && l >= 0 || u < 0 && l < 0 ? 1 : 0, p;
  if (s > 0 && Array.isArray(a)) {
    for (var y = [0, 0, 0, 0], b = 0, k = 4; b < k; b++) {
      var S, w = (S = a[b]) !== null && S !== void 0 ? S : 0;
      y[b] = w > s ? s : w;
    }
    p = Jr(w1 || (w1 = tn(["M", ",", ""])), e, t + f * y[0]), y[0] > 0 && (p += Jr(S1 || (S1 = tn(["A ", ",", ",0,0,", ",", ",", ""])), y[0], y[0], v, e + d * y[0], t)), p += Jr(k1 || (k1 = tn(["L ", ",", ""])), e + r - d * y[1], t), y[1] > 0 && (p += Jr(A1 || (A1 = tn(["A ", ",", ",0,0,", `,
        `, ",", ""])), y[1], y[1], v, e + r, t + f * y[1])), p += Jr(_1 || (_1 = tn(["L ", ",", ""])), e + r, t + n - f * y[2]), y[2] > 0 && (p += Jr(P1 || (P1 = tn(["A ", ",", ",0,0,", `,
        `, ",", ""])), y[2], y[2], v, e + r - d * y[2], t + n)), p += Jr(O1 || (O1 = tn(["L ", ",", ""])), e + d * y[3], t + n), y[3] > 0 && (p += Jr(E1 || (E1 = tn(["A ", ",", ",0,0,", `,
        `, ",", ""])), y[3], y[3], v, e, t + n - f * y[3])), p += "Z";
  } else if (s > 0 && a === +a && a > 0) {
    var _ = Math.min(s, a);
    p = Jr(C1 || (C1 = tn(["M ", ",", `
            A `, ",", ",0,0,", ",", ",", `
            L `, ",", `
            A `, ",", ",0,0,", ",", ",", `
            L `, ",", `
            A `, ",", ",0,0,", ",", ",", `
            L `, ",", `
            A `, ",", ",0,0,", ",", ",", " Z"])), e, t + f * _, _, _, v, e + d * _, t, e + r - d * _, t, _, _, v, e + r, t + f * _, e + r, t + n - f * _, _, _, v, e + r - d * _, t + n, e + d * _, t + n, _, _, v, e, t + n - f * _);
  } else
    p = Jr(I1 || (I1 = tn(["M ", ",", " h ", " v ", " h ", " Z"])), e, t, r, n, -r);
  return p;
}, R1 = {
  x: 0,
  y: 0,
  width: 0,
  height: 0,
  radius: 0,
  isAnimationActive: !1,
  isUpdateAnimationActive: !1,
  animationBegin: 0,
  animationDuration: 1500,
  animationEasing: "ease"
}, L1 = (e) => {
  var t = fr(e, R1), r = x.useRef(null), n = x.useState(-1), a = D1(n, 2), l = a[0], u = a[1];
  x.useEffect(() => {
    if (r.current && r.current.getTotalLength)
      try {
        var ie = r.current.getTotalLength();
        ie && u(ie);
      } catch {
      }
  }, []);
  var s = t.x, f = t.y, d = t.width, v = t.height, p = t.radius, y = t.className, b = t.animationEasing, k = t.animationDuration, S = t.animationBegin, w = t.isAnimationActive, _ = t.isUpdateAnimationActive, O = x.useRef(d), E = x.useRef(v), P = x.useRef(s), I = x.useRef(f), C = x.useMemo(() => ({
    x: s,
    y: f,
    width: d,
    height: v,
    radius: p
  }), [s, f, d, v, p]), T = j_(C, "rectangle-"), $ = x.useState(0), B = D1($, 2), F = B[1], q = x.useCallback(() => {
    F((ie) => ie + 1);
  }, []);
  if (s !== +s || f !== +f || d !== +d || v !== +v)
    return null;
  var W = d === 0 || v === 0, Q = O.current !== 0 && E.current !== 0;
  if (W && !(_ && Q))
    return null;
  var V = Be("recharts-rectangle", y);
  if (!_) {
    var le = Bt(t);
    le.radius;
    var se = M1(le, bR);
    return /* @__PURE__ */ x.createElement("path", Po({}, se, {
      x: Si(s),
      y: Si(f),
      width: Si(d),
      height: Si(v),
      radius: typeof p == "number" ? p : void 0,
      className: V,
      d: $1(s, f, d, v, p)
    }));
  }
  var oe = O.current, H = E.current, re = P.current, G = I.current, M = "0px ".concat(l === -1 ? 1 : l, "px"), K = "".concat(l, "px ").concat(l, "px"), ae = xR(["strokeDasharray"], k, typeof b == "string" ? b : R1.animationEasing);
  return /* @__PURE__ */ x.createElement(I_, {
    animationId: T,
    key: T,
    canBegin: l > 0,
    duration: k,
    easing: b,
    isActive: _,
    begin: S,
    onAnimationEnd: W ? q : void 0
  }, (ie) => {
    var ve = ct(oe, d, ie), xe = ct(H, v, ie), ke = ct(re, s, ie), Pe = ct(G, f, ie);
    r.current && (O.current = ve, E.current = xe, P.current = ke, I.current = Pe);
    var Y;
    w ? ie > 0 ? Y = {
      transition: ae,
      strokeDasharray: K
    } : Y = {
      strokeDasharray: M
    } : Y = {
      strokeDasharray: K
    };
    var pe = Bt(t);
    pe.radius;
    var Oe = M1(pe, wR);
    return /* @__PURE__ */ x.createElement("path", Po({}, Oe, {
      radius: typeof p == "number" ? p : void 0,
      className: V,
      d: $1(ke, Pe, ve, xe, p),
      ref: r,
      style: T1(T1({}, Y), t.style)
    }));
  });
}, T_ = (e) => {
  var t, r, n = e.fill;
  return n != null && typeof n == "object" ? /* @__PURE__ */ x.createElement(Qf, {
    fill: n,
    bounds: wm(Math.abs((t = e.width) !== null && t !== void 0 ? t : 0), Math.abs((r = e.height) !== null && r !== void 0 ? r : 0))
  }, (a) => /* @__PURE__ */ x.createElement(L1, Po({}, e, {
    fill: a
  }))) : /* @__PURE__ */ x.createElement(L1, Po({}, e, {
    fill: n
  }));
};
function z1(e, t) {
  var r = Object.keys(e);
  if (Object.getOwnPropertySymbols) {
    var n = Object.getOwnPropertySymbols(e);
    t && (n = n.filter(function(a) {
      return Object.getOwnPropertyDescriptor(e, a).enumerable;
    })), r.push.apply(r, n);
  }
  return r;
}
function F1(e) {
  for (var t = 1; t < arguments.length; t++) {
    var r = arguments[t] != null ? arguments[t] : {};
    t % 2 ? z1(Object(r), !0).forEach(function(n) {
      IR(e, n, r[n]);
    }) : Object.getOwnPropertyDescriptors ? Object.defineProperties(e, Object.getOwnPropertyDescriptors(r)) : z1(Object(r)).forEach(function(n) {
      Object.defineProperty(e, n, Object.getOwnPropertyDescriptor(r, n));
    });
  }
  return e;
}
function IR(e, t, r) {
  return (t = jR(t)) in e ? Object.defineProperty(e, t, { value: r, enumerable: !0, configurable: !0, writable: !0 }) : e[t] = r, e;
}
function jR(e) {
  var t = TR(e, "string");
  return typeof t == "symbol" ? t : t + "";
}
function TR(e, t) {
  if (typeof e != "object" || !e) return e;
  var r = e[Symbol.toPrimitive];
  if (r !== void 0) {
    var n = r.call(e, t);
    if (typeof n != "object") return n;
    throw new TypeError("@@toPrimitive must return a primitive value.");
  }
  return (t === "string" ? String : Number)(e);
}
var B1 = Math.PI / 180, FY = (e) => e * Math.PI / 180, MR = (e) => e * 180 / Math.PI, Ei = (e, t, r, n) => ({
  x: e + Math.cos(-B1 * n) * r,
  y: t + Math.sin(-B1 * n) * r
}), DR = function(t, r) {
  var n = arguments.length > 2 && arguments[2] !== void 0 ? arguments[2] : {
    top: 0,
    right: 0,
    bottom: 0,
    left: 0
  };
  return Math.min(Math.abs(t - (n.left || 0) - (n.right || 0)), Math.abs(r - (n.top || 0) - (n.bottom || 0))) / 2;
}, NR = (e, t) => {
  var r = e.x, n = e.y, a = t.x, l = t.y;
  return Math.sqrt((r - a) ** 2 + (n - l) ** 2);
}, $R = (e, t) => {
  var r = e.x, n = e.y, a = t.cx, l = t.cy, u = NR({
    x: r,
    y: n
  }, {
    x: a,
    y: l
  });
  if (u <= 0)
    return {
      radius: u,
      angle: 0
    };
  var s = (r - a) / u, f = Math.acos(s);
  return n > l && (f = 2 * Math.PI - f), {
    radius: u,
    angle: MR(f),
    angleInRadian: f
  };
}, RR = (e) => {
  var t = e.startAngle, r = e.endAngle, n = Math.floor(t / 360), a = Math.floor(r / 360), l = Math.min(n, a);
  return {
    startAngle: t - l * 360,
    endAngle: r - l * 360
  };
}, LR = (e, t) => {
  var r = t.startAngle, n = t.endAngle, a = Math.floor(r / 360), l = Math.floor(n / 360), u = Math.min(a, l);
  return e + u * 360;
}, zR = (e, t) => {
  var r = e.relativeX, n = e.relativeY, a = $R({
    x: r,
    y: n
  }, t), l = a.radius, u = a.angle, s = t.innerRadius, f = t.outerRadius;
  if (l < s || l > f || l === 0)
    return null;
  var d = RR(t), v = d.startAngle, p = d.endAngle, y = u, b;
  if (v <= p) {
    for (; y > p; )
      y -= 360;
    for (; y < v; )
      y += 360;
    b = y >= v && y <= p;
  } else {
    for (; y > v; )
      y -= 360;
    for (; y < p; )
      y += 360;
    b = y >= p && y <= v;
  }
  return b ? F1(F1({}, t), {}, {
    radius: l,
    angle: LR(y, t)
  }) : null;
};
function FR(e) {
  return sm(e) ? NaN : Number(e);
}
function Rc(e) {
  return e ? (e = FR(e), e === 1 / 0 || e === -1 / 0 ? (e < 0 ? -1 : 1) * Number.MAX_VALUE : e === e ? e : 0) : e === 0 ? e : 0;
}
function M_(e, t, r) {
  r && typeof r != "number" && Op(e, t, r) && (t = r = void 0), e = Rc(e), t === void 0 ? (t = e, e = 0) : t = Rc(t), r = r === void 0 ? e < t ? 1 : -1 : Rc(r);
  const n = Math.max(Math.ceil((t - e) / (r || 1)), 0), a = new Array(n);
  for (let l = 0; l < n; l++)
    a[l] = e, e += r;
  return a;
}
var Kr = (e) => e.chartData, Fm = R([Kr], (e) => {
  var t = e.chartData != null ? e.chartData.length - 1 : 0;
  return {
    chartData: e.chartData,
    computedData: e.computedData,
    dataEndIndex: t,
    dataStartIndex: 0
  };
}), yd = (e, t, r, n) => n ? Fm(e) : Kr(e), D_ = (e, t, r) => r ? Fm(e) : Kr(e), BR = R([yd], (e) => {
  var t = e.chartData, r = e.dataStartIndex, n = e.dataEndIndex;
  return t != null ? t.slice(r, n + 1) : [];
}), BY = R([Fm], (e) => {
  var t = e.chartData, r = e.dataStartIndex, n = e.dataEndIndex;
  return t != null ? t.slice(r, n + 1) : [];
}), WR = R([Kr], (e) => {
  var t = e.chartData, r = e.dataStartIndex, n = e.dataEndIndex;
  return t != null ? t.slice(r, n + 1) : [];
});
function Bm(e, t) {
  return VR(e) || HR(e, t) || KR(e, t) || UR();
}
function UR() {
  throw new TypeError(`Invalid attempt to destructure non-iterable instance.
In order to be iterable, non-array objects must have a [Symbol.iterator]() method.`);
}
function KR(e, t) {
  if (e) {
    if (typeof e == "string") return W1(e, t);
    var r = {}.toString.call(e).slice(8, -1);
    return r === "Object" && e.constructor && (r = e.constructor.name), r === "Map" || r === "Set" ? Array.from(e) : r === "Arguments" || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(r) ? W1(e, t) : void 0;
  }
}
function W1(e, t) {
  (t == null || t > e.length) && (t = e.length);
  for (var r = 0, n = Array(t); r < t; r++) n[r] = e[r];
  return n;
}
function HR(e, t) {
  var r = e == null ? null : typeof Symbol < "u" && e[Symbol.iterator] || e["@@iterator"];
  if (r != null) {
    var n, a, l, u, s = [], f = !0, d = !1;
    try {
      if (l = (r = r.call(e)).next, t !== 0) for (; !(f = (n = l.call(r)).done) && (s.push(n.value), s.length !== t); f = !0) ;
    } catch (v) {
      d = !0, a = v;
    } finally {
      try {
        if (!f && r.return != null && (u = r.return(), Object(u) !== u)) return;
      } finally {
        if (d) throw a;
      }
    }
    return s;
  }
}
function VR(e) {
  if (Array.isArray(e)) return e;
}
function cn(e) {
  if (Array.isArray(e) && e.length === 2) {
    var t = Bm(e, 2), r = t[0], n = t[1];
    if (Ae(r) && Ae(n))
      return !0;
  }
  return !1;
}
function U1(e, t, r) {
  return r ? e : [Math.min(e[0], t[0]), Math.max(e[1], t[1])];
}
function N_(e, t) {
  if (t && typeof e != "function" && Array.isArray(e) && e.length === 2) {
    var r = Bm(e, 2), n = r[0], a = r[1], l, u;
    if (Ae(n))
      l = n;
    else if (typeof n == "function")
      return;
    if (Ae(a))
      u = a;
    else if (typeof a == "function")
      return;
    var s = [l, u];
    if (cn(s))
      return s;
  }
}
function YR(e, t, r) {
  if (!(!r && t == null)) {
    if (typeof e == "function" && t != null)
      try {
        var n = e(t, r);
        if (cn(n))
          return U1(n, t, r);
      } catch {
      }
    if (Array.isArray(e) && e.length === 2) {
      var a = Bm(e, 2), l = a[0], u = a[1], s, f;
      if (l === "auto")
        t != null && (s = Math.min(...t));
      else if (ge(l))
        s = l;
      else if (typeof l == "function")
        try {
          t != null && (s = l(t == null ? void 0 : t[0]));
        } catch {
        }
      else if (typeof l == "string" && Gb.test(l)) {
        var d = Gb.exec(l);
        if (d == null || d[1] == null || t == null)
          s = void 0;
        else {
          var v = +d[1];
          s = t[0] - v;
        }
      } else
        s = t == null ? void 0 : t[0];
      if (u === "auto")
        t != null && (f = Math.max(...t));
      else if (ge(u))
        f = u;
      else if (typeof u == "function")
        try {
          t != null && (f = u(t == null ? void 0 : t[1]));
        } catch {
        }
      else if (typeof u == "string" && qb.test(u)) {
        var p = qb.exec(u);
        if (p == null || p[1] == null || t == null)
          f = void 0;
        else {
          var y = +p[1];
          f = t[1] + y;
        }
      } else
        f = t == null ? void 0 : t[1];
      var b = [s, f];
      if (cn(b))
        return t == null ? b : U1(b, t, r);
    }
  }
}
var GR = {
  chartData: void 0,
  computedData: void 0,
  dataStartIndex: 0,
  dataEndIndex: 0
};
function $_(e) {
  var t = e.chartData, r = e.dataStartIndex, n = e.dataEndIndex;
  return t == null || t.length === 0 ? [0, 1 / 0] : [r, n];
}
var R_ = Ot({
  name: "chartData",
  initialState: GR,
  reducers: {
    setChartData(e, t) {
      if (e.chartData = De(t.payload), t.payload == null) {
        e.dataStartIndex = 0, e.dataEndIndex = 0;
        return;
      }
      t.payload.length > 0 && e.dataEndIndex !== t.payload.length - 1 && (e.dataEndIndex = t.payload.length - 1), t.payload.length > 0 && (e.dataStartIndex = Math.min(Math.max(e.dataStartIndex, 0), t.payload.length - 1));
    },
    setComputedData(e, t) {
      e.computedData = t.payload;
    },
    setDataStartEndIndexes(e, t) {
      var r = t.payload, n = r.startIndex, a = r.endIndex, l = e.chartData != null && e.chartData.length > 0 ? e.chartData.length - 1 : void 0, u = (s) => l == null ? s : Math.min(Math.max(s, 0), l);
      n != null && (e.dataStartIndex = u(n)), a != null && (e.dataEndIndex = u(a));
    }
  }
}), Wm = R_.actions, K1 = Wm.setChartData, qR = Wm.setDataStartEndIndexes;
Wm.setComputedData;
var XR = R_.reducer, Fo = 1e9, ZR = {
  // These values must be integers within the stated ranges (inclusive).
  // Most of these values can be changed during run-time using `Decimal.config`.
  // The maximum number of significant digits of the result of a calculation or base conversion.
  // E.g. `Decimal.config({ precision: 20 });`
  precision: 20,
  // 1 to MAX_DIGITS
  // The rounding mode used by default by `toInteger`, `toDecimalPlaces`, `toExponential`,
  // `toFixed`, `toPrecision` and `toSignificantDigits`.
  //
  // ROUND_UP         0 Away from zero.
  // ROUND_DOWN       1 Towards zero.
  // ROUND_CEIL       2 Towards +Infinity.
  // ROUND_FLOOR      3 Towards -Infinity.
  // ROUND_HALF_UP    4 Towards nearest neighbour. If equidistant, up.
  // ROUND_HALF_DOWN  5 Towards nearest neighbour. If equidistant, down.
  // ROUND_HALF_EVEN  6 Towards nearest neighbour. If equidistant, towards even neighbour.
  // ROUND_HALF_CEIL  7 Towards nearest neighbour. If equidistant, towards +Infinity.
  // ROUND_HALF_FLOOR 8 Towards nearest neighbour. If equidistant, towards -Infinity.
  //
  // E.g.
  // `Decimal.rounding = 4;`
  // `Decimal.rounding = Decimal.ROUND_HALF_UP;`
  rounding: 4,
  // 0 to 8
  // The exponent value at and beneath which `toString` returns exponential notation.
  // JavaScript numbers: -7
  toExpNeg: -7,
  // 0 to -MAX_E
  // The exponent value at and above which `toString` returns exponential notation.
  // JavaScript numbers: 21
  toExpPos: 21,
  // 0 to MAX_E
  // The natural logarithm of 10.
  // 115 digits
  LN10: "2.302585092994045684017991454684364207601101488628772976033327900967572609677352480235997205089598298341967784042286"
}, Km, tt = !0, Or = "[DecimalError] ", pa = Or + "Invalid argument: ", Um = Or + "Exponent out of range: ", Bo = Math.floor, ua = Math.pow, QR = /^(\d+(\.\d*)?|\.\d+)(e[+-]?\d+)?$/i, lr, At = 1e7, Qe = 7, L_ = 9007199254740991, df = Bo(L_ / Qe), de = {};
de.absoluteValue = de.abs = function() {
  var e = new this.constructor(this);
  return e.s && (e.s = 1), e;
};
de.comparedTo = de.cmp = function(e) {
  var t, r, n, a, l = this;
  if (e = new l.constructor(e), l.s !== e.s) return l.s || -e.s;
  if (l.e !== e.e) return l.e > e.e ^ l.s < 0 ? 1 : -1;
  for (n = l.d.length, a = e.d.length, t = 0, r = n < a ? n : a; t < r; ++t)
    if (l.d[t] !== e.d[t]) return l.d[t] > e.d[t] ^ l.s < 0 ? 1 : -1;
  return n === a ? 0 : n > a ^ l.s < 0 ? 1 : -1;
};
de.decimalPlaces = de.dp = function() {
  var e = this, t = e.d.length - 1, r = (t - e.e) * Qe;
  if (t = e.d[t], t) for (; t % 10 == 0; t /= 10) r--;
  return r < 0 ? 0 : r;
};
de.dividedBy = de.div = function(e) {
  return Un(this, new this.constructor(e));
};
de.dividedToIntegerBy = de.idiv = function(e) {
  var t = this, r = t.constructor;
  return Ue(Un(t, new r(e), 0, 1), r.precision);
};
de.equals = de.eq = function(e) {
  return !this.cmp(e);
};
de.exponent = function() {
  return ft(this);
};
de.greaterThan = de.gt = function(e) {
  return this.cmp(e) > 0;
};
de.greaterThanOrEqualTo = de.gte = function(e) {
  return this.cmp(e) >= 0;
};
de.isInteger = de.isint = function() {
  return this.e > this.d.length - 2;
};
de.isNegative = de.isneg = function() {
  return this.s < 0;
};
de.isPositive = de.ispos = function() {
  return this.s > 0;
};
de.isZero = function() {
  return this.s === 0;
};
de.lessThan = de.lt = function(e) {
  return this.cmp(e) < 0;
};
de.lessThanOrEqualTo = de.lte = function(e) {
  return this.cmp(e) < 1;
};
de.logarithm = de.log = function(e) {
  var t, r = this, n = r.constructor, a = n.precision, l = a + 5;
  if (e === void 0)
    e = new n(10);
  else if (e = new n(e), e.s < 1 || e.eq(lr)) throw Error(Or + "NaN");
  if (r.s < 1) throw Error(Or + (r.s ? "NaN" : "-Infinity"));
  return r.eq(lr) ? new n(0) : (tt = !1, t = Un(gu(r, l), gu(e, l), l), tt = !0, Ue(t, a));
};
de.minus = de.sub = function(e) {
  var t = this;
  return e = new t.constructor(e), t.s == e.s ? B_(t, e) : z_(t, (e.s = -e.s, e));
};
de.modulo = de.mod = function(e) {
  var t, r = this, n = r.constructor, a = n.precision;
  if (e = new n(e), !e.s) throw Error(Or + "NaN");
  return r.s ? (tt = !1, t = Un(r, e, 0, 1).times(e), tt = !0, r.minus(t)) : Ue(new n(r), a);
};
de.naturalExponential = de.exp = function() {
  return F_(this);
};
de.naturalLogarithm = de.ln = function() {
  return gu(this);
};
de.negated = de.neg = function() {
  var e = new this.constructor(this);
  return e.s = -e.s || 0, e;
};
de.plus = de.add = function(e) {
  var t = this;
  return e = new t.constructor(e), t.s == e.s ? z_(t, e) : B_(t, (e.s = -e.s, e));
};
de.precision = de.sd = function(e) {
  var t, r, n, a = this;
  if (e !== void 0 && e !== !!e && e !== 1 && e !== 0) throw Error(pa + e);
  if (t = ft(a) + 1, n = a.d.length - 1, r = n * Qe + 1, n = a.d[n], n) {
    for (; n % 10 == 0; n /= 10) r--;
    for (n = a.d[0]; n >= 10; n /= 10) r++;
  }
  return e && t > r ? t : r;
};
de.squareRoot = de.sqrt = function() {
  var e, t, r, n, a, l, u, s = this, f = s.constructor;
  if (s.s < 1) {
    if (!s.s) return new f(0);
    throw Error(Or + "NaN");
  }
  for (e = ft(s), tt = !1, a = Math.sqrt(+s), a == 0 || a == 1 / 0 ? (t = ln(s.d), (t.length + e) % 2 == 0 && (t += "0"), a = Math.sqrt(t), e = Bo((e + 1) / 2) - (e < 0 || e % 2), a == 1 / 0 ? t = "5e" + e : (t = a.toExponential(), t = t.slice(0, t.indexOf("e") + 1) + e), n = new f(t)) : n = new f(a.toString()), r = f.precision, a = u = r + 3; ; )
    if (l = n, n = l.plus(Un(s, l, u + 2)).times(0.5), ln(l.d).slice(0, u) === (t = ln(n.d)).slice(0, u)) {
      if (t = t.slice(u - 3, u + 1), a == u && t == "4999") {
        if (Ue(l, r + 1, 0), l.times(l).eq(s)) {
          n = l;
          break;
        }
      } else if (t != "9999")
        break;
      u += 4;
    }
  return tt = !0, Ue(n, r);
};
de.times = de.mul = function(e) {
  var t, r, n, a, l, u, s, f, d, v = this, p = v.constructor, y = v.d, b = (e = new p(e)).d;
  if (!v.s || !e.s) return new p(0);
  for (e.s *= v.s, r = v.e + e.e, f = y.length, d = b.length, f < d && (l = y, y = b, b = l, u = f, f = d, d = u), l = [], u = f + d, n = u; n--; ) l.push(0);
  for (n = d; --n >= 0; ) {
    for (t = 0, a = f + n; a > n; )
      s = l[a] + b[n] * y[a - n - 1] + t, l[a--] = s % At | 0, t = s / At | 0;
    l[a] = (l[a] + t) % At | 0;
  }
  for (; !l[--u]; ) l.pop();
  return t ? ++r : l.shift(), e.d = l, e.e = r, tt ? Ue(e, p.precision) : e;
};
de.toDecimalPlaces = de.todp = function(e, t) {
  var r = this, n = r.constructor;
  return r = new n(r), e === void 0 ? r : (mn(e, 0, Fo), t === void 0 ? t = n.rounding : mn(t, 0, 8), Ue(r, e + ft(r) + 1, t));
};
de.toExponential = function(e, t) {
  var r, n = this, a = n.constructor;
  return e === void 0 ? r = Aa(n, !0) : (mn(e, 0, Fo), t === void 0 ? t = a.rounding : mn(t, 0, 8), n = Ue(new a(n), e + 1, t), r = Aa(n, !0, e + 1)), r;
};
de.toFixed = function(e, t) {
  var r, n, a = this, l = a.constructor;
  return e === void 0 ? Aa(a) : (mn(e, 0, Fo), t === void 0 ? t = l.rounding : mn(t, 0, 8), n = Ue(new l(a), e + ft(a) + 1, t), r = Aa(n.abs(), !1, e + ft(n) + 1), a.isneg() && !a.isZero() ? "-" + r : r);
};
de.toInteger = de.toint = function() {
  var e = this, t = e.constructor;
  return Ue(new t(e), ft(e) + 1, t.rounding);
};
de.toNumber = function() {
  return +this;
};
de.toPower = de.pow = function(e) {
  var t, r, n, a, l, u, s = this, f = s.constructor, d = 12, v = +(e = new f(e));
  if (!e.s) return new f(lr);
  if (s = new f(s), !s.s) {
    if (e.s < 1) throw Error(Or + "Infinity");
    return s;
  }
  if (s.eq(lr)) return s;
  if (n = f.precision, e.eq(lr)) return Ue(s, n);
  if (t = e.e, r = e.d.length - 1, u = t >= r, l = s.s, u) {
    if ((r = v < 0 ? -v : v) <= L_) {
      for (a = new f(lr), t = Math.ceil(n / Qe + 4), tt = !1; r % 2 && (a = a.times(s), V1(a.d, t)), r = Bo(r / 2), r !== 0; )
        s = s.times(s), V1(s.d, t);
      return tt = !0, e.s < 0 ? new f(lr).div(a) : Ue(a, n);
    }
  } else if (l < 0) throw Error(Or + "NaN");
  return l = l < 0 && e.d[Math.max(t, r)] & 1 ? -1 : 1, s.s = 1, tt = !1, a = e.times(gu(s, n + d)), tt = !0, a = F_(a), a.s = l, a;
};
de.toPrecision = function(e, t) {
  var r, n, a = this, l = a.constructor;
  return e === void 0 ? (r = ft(a), n = Aa(a, r <= l.toExpNeg || r >= l.toExpPos)) : (mn(e, 1, Fo), t === void 0 ? t = l.rounding : mn(t, 0, 8), a = Ue(new l(a), e, t), r = ft(a), n = Aa(a, e <= r || r <= l.toExpNeg, e)), n;
};
de.toSignificantDigits = de.tosd = function(e, t) {
  var r = this, n = r.constructor;
  return e === void 0 ? (e = n.precision, t = n.rounding) : (mn(e, 1, Fo), t === void 0 ? t = n.rounding : mn(t, 0, 8)), Ue(new n(r), e, t);
};
de.toString = de.valueOf = de.val = de.toJSON = de[Symbol.for("nodejs.util.inspect.custom")] = function() {
  var e = this, t = ft(e), r = e.constructor;
  return Aa(e, t <= r.toExpNeg || t >= r.toExpPos);
};
function z_(e, t) {
  var r, n, a, l, u, s, f, d, v = e.constructor, p = v.precision;
  if (!e.s || !t.s)
    return t.s || (t = new v(e)), tt ? Ue(t, p) : t;
  if (f = e.d, d = t.d, u = e.e, a = t.e, f = f.slice(), l = u - a, l) {
    for (l < 0 ? (n = f, l = -l, s = d.length) : (n = d, a = u, s = f.length), u = Math.ceil(p / Qe), s = u > s ? u + 1 : s + 1, l > s && (l = s, n.length = 1), n.reverse(); l--; ) n.push(0);
    n.reverse();
  }
  for (s = f.length, l = d.length, s - l < 0 && (l = s, n = d, d = f, f = n), r = 0; l; )
    r = (f[--l] = f[l] + d[l] + r) / At | 0, f[l] %= At;
  for (r && (f.unshift(r), ++a), s = f.length; f[--s] == 0; ) f.pop();
  return t.d = f, t.e = a, tt ? Ue(t, p) : t;
}
function mn(e, t, r) {
  if (e !== ~~e || e < t || e > r)
    throw Error(pa + e);
}
function ln(e) {
  var t, r, n, a = e.length - 1, l = "", u = e[0];
  if (a > 0) {
    for (l += u, t = 1; t < a; t++)
      n = e[t] + "", r = Qe - n.length, r && (l += xi(r)), l += n;
    u = e[t], n = u + "", r = Qe - n.length, r && (l += xi(r));
  } else if (u === 0)
    return "0";
  for (; u % 10 === 0; ) u /= 10;
  return l + u;
}
var Un = /* @__PURE__ */ (function() {
  function e(n, a) {
    var l, u = 0, s = n.length;
    for (n = n.slice(); s--; )
      l = n[s] * a + u, n[s] = l % At | 0, u = l / At | 0;
    return u && n.unshift(u), n;
  }
  function t(n, a, l, u) {
    var s, f;
    if (l != u)
      f = l > u ? 1 : -1;
    else
      for (s = f = 0; s < l; s++)
        if (n[s] != a[s]) {
          f = n[s] > a[s] ? 1 : -1;
          break;
        }
    return f;
  }
  function r(n, a, l) {
    for (var u = 0; l--; )
      n[l] -= u, u = n[l] < a[l] ? 1 : 0, n[l] = u * At + n[l] - a[l];
    for (; !n[0] && n.length > 1; ) n.shift();
  }
  return function(n, a, l, u) {
    var s, f, d, v, p, y, b, k, S, w, _, O, E, P, I, C, T, $, B = n.constructor, F = n.s == a.s ? 1 : -1, q = n.d, W = a.d;
    if (!n.s) return new B(n);
    if (!a.s) throw Error(Or + "Division by zero");
    for (f = n.e - a.e, T = W.length, I = q.length, b = new B(F), k = b.d = [], d = 0; W[d] == (q[d] || 0); ) ++d;
    if (W[d] > (q[d] || 0) && --f, l == null ? O = l = B.precision : u ? O = l + (ft(n) - ft(a)) + 1 : O = l, O < 0) return new B(0);
    if (O = O / Qe + 2 | 0, d = 0, T == 1)
      for (v = 0, W = W[0], O++; (d < I || v) && O--; d++)
        E = v * At + (q[d] || 0), k[d] = E / W | 0, v = E % W | 0;
    else {
      for (v = At / (W[0] + 1) | 0, v > 1 && (W = e(W, v), q = e(q, v), T = W.length, I = q.length), P = T, S = q.slice(0, T), w = S.length; w < T; ) S[w++] = 0;
      $ = W.slice(), $.unshift(0), C = W[0], W[1] >= At / 2 && ++C;
      do
        v = 0, s = t(W, S, T, w), s < 0 ? (_ = S[0], T != w && (_ = _ * At + (S[1] || 0)), v = _ / C | 0, v > 1 ? (v >= At && (v = At - 1), p = e(W, v), y = p.length, w = S.length, s = t(p, S, y, w), s == 1 && (v--, r(p, T < y ? $ : W, y))) : (v == 0 && (s = v = 1), p = W.slice()), y = p.length, y < w && p.unshift(0), r(S, p, w), s == -1 && (w = S.length, s = t(W, S, T, w), s < 1 && (v++, r(S, T < w ? $ : W, w))), w = S.length) : s === 0 && (v++, S = [0]), k[d++] = v, s && S[0] ? S[w++] = q[P] || 0 : (S = [q[P]], w = 1);
      while ((P++ < I || S[0] !== void 0) && O--);
    }
    return k[0] || k.shift(), b.e = f, Ue(b, u ? l + ft(b) + 1 : l);
  };
})();
function F_(e, t) {
  var r, n, a, l, u, s, f = 0, d = 0, v = e.constructor, p = v.precision;
  if (ft(e) > 16) throw Error(Um + ft(e));
  if (!e.s) return new v(lr);
  for (tt = !1, s = p, u = new v(0.03125); e.abs().gte(0.1); )
    e = e.times(u), d += 5;
  for (n = Math.log(ua(2, d)) / Math.LN10 * 2 + 5 | 0, s += n, r = a = l = new v(lr), v.precision = s; ; ) {
    if (a = Ue(a.times(e), s), r = r.times(++f), u = l.plus(Un(a, r, s)), ln(u.d).slice(0, s) === ln(l.d).slice(0, s)) {
      for (; d--; ) l = Ue(l.times(l), s);
      return v.precision = p, t == null ? (tt = !0, Ue(l, p)) : l;
    }
    l = u;
  }
}
function ft(e) {
  for (var t = e.e * Qe, r = e.d[0]; r >= 10; r /= 10) t++;
  return t;
}
function Jv(e, t, r) {
  if (t > e.LN10.sd())
    throw tt = !0, r && (e.precision = r), Error(Or + "LN10 precision limit exceeded");
  return Ue(new e(e.LN10), t);
}
function xi(e) {
  for (var t = ""; e--; ) t += "0";
  return t;
}
function gu(e, t) {
  var r, n, a, l, u, s, f, d, v, p = 1, y = 10, b = e, k = b.d, S = b.constructor, w = S.precision;
  if (b.s < 1) throw Error(Or + (b.s ? "NaN" : "-Infinity"));
  if (b.eq(lr)) return new S(0);
  if (t == null ? (tt = !1, d = w) : d = t, b.eq(10))
    return t == null && (tt = !0), Jv(S, d);
  if (d += y, S.precision = d, r = ln(k), n = r.charAt(0), l = ft(b), Math.abs(l) < 15e14) {
    for (; n < 7 && n != 1 || n == 1 && r.charAt(1) > 3; )
      b = b.times(e), r = ln(b.d), n = r.charAt(0), p++;
    l = ft(b), n > 1 ? (b = new S("0." + r), l++) : b = new S(n + "." + r.slice(1));
  } else
    return f = Jv(S, d + 2, w).times(l + ""), b = gu(new S(n + "." + r.slice(1)), d - y).plus(f), S.precision = w, t == null ? (tt = !0, Ue(b, w)) : b;
  for (s = u = b = Un(b.minus(lr), b.plus(lr), d), v = Ue(b.times(b), d), a = 3; ; ) {
    if (u = Ue(u.times(v), d), f = s.plus(Un(u, new S(a), d)), ln(f.d).slice(0, d) === ln(s.d).slice(0, d))
      return s = s.times(2), l !== 0 && (s = s.plus(Jv(S, d + 2, w).times(l + ""))), s = Un(s, new S(p), d), S.precision = w, t == null ? (tt = !0, Ue(s, w)) : s;
    s = f, a += 2;
  }
}
function H1(e, t) {
  var r, n, a;
  for ((r = t.indexOf(".")) > -1 && (t = t.replace(".", "")), (n = t.search(/e/i)) > 0 ? (r < 0 && (r = n), r += +t.slice(n + 1), t = t.substring(0, n)) : r < 0 && (r = t.length), n = 0; t.charCodeAt(n) === 48; ) ++n;
  for (a = t.length; t.charCodeAt(a - 1) === 48; ) --a;
  if (t = t.slice(n, a), t) {
    if (a -= n, r = r - n - 1, e.e = Bo(r / Qe), e.d = [], n = (r + 1) % Qe, r < 0 && (n += Qe), n < a) {
      for (n && e.d.push(+t.slice(0, n)), a -= Qe; n < a; ) e.d.push(+t.slice(n, n += Qe));
      t = t.slice(n), n = Qe - t.length;
    } else
      n -= a;
    for (; n--; ) t += "0";
    if (e.d.push(+t), tt && (e.e > df || e.e < -df)) throw Error(Um + r);
  } else
    e.s = 0, e.e = 0, e.d = [0];
  return e;
}
function Ue(e, t, r) {
  var n, a, l, u, s, f, d, v, p = e.d;
  for (u = 1, l = p[0]; l >= 10; l /= 10) u++;
  if (n = t - u, n < 0)
    n += Qe, a = t, d = p[v = 0];
  else {
    if (v = Math.ceil((n + 1) / Qe), l = p.length, v >= l) return e;
    for (d = l = p[v], u = 1; l >= 10; l /= 10) u++;
    n %= Qe, a = n - Qe + u;
  }
  if (r !== void 0 && (l = ua(10, u - a - 1), s = d / l % 10 | 0, f = t < 0 || p[v + 1] !== void 0 || d % l, f = r < 4 ? (s || f) && (r == 0 || r == (e.s < 0 ? 3 : 2)) : s > 5 || s == 5 && (r == 4 || f || r == 6 && // Check whether the digit to the left of the rounding digit is odd.
  (n > 0 ? a > 0 ? d / ua(10, u - a) : 0 : p[v - 1]) % 10 & 1 || r == (e.s < 0 ? 8 : 7))), t < 1 || !p[0])
    return f ? (l = ft(e), p.length = 1, t = t - l - 1, p[0] = ua(10, (Qe - t % Qe) % Qe), e.e = Bo(-t / Qe) || 0) : (p.length = 1, p[0] = e.e = e.s = 0), e;
  if (n == 0 ? (p.length = v, l = 1, v--) : (p.length = v + 1, l = ua(10, Qe - n), p[v] = a > 0 ? (d / ua(10, u - a) % ua(10, a) | 0) * l : 0), f)
    for (; ; )
      if (v == 0) {
        (p[0] += l) == At && (p[0] = 1, ++e.e);
        break;
      } else {
        if (p[v] += l, p[v] != At) break;
        p[v--] = 0, l = 1;
      }
  for (n = p.length; p[--n] === 0; ) p.pop();
  if (tt && (e.e > df || e.e < -df))
    throw Error(Um + ft(e));
  return e;
}
function B_(e, t) {
  var r, n, a, l, u, s, f, d, v, p, y = e.constructor, b = y.precision;
  if (!e.s || !t.s)
    return t.s ? t.s = -t.s : t = new y(e), tt ? Ue(t, b) : t;
  if (f = e.d, p = t.d, n = t.e, d = e.e, f = f.slice(), u = d - n, u) {
    for (v = u < 0, v ? (r = f, u = -u, s = p.length) : (r = p, n = d, s = f.length), a = Math.max(Math.ceil(b / Qe), s) + 2, u > a && (u = a, r.length = 1), r.reverse(), a = u; a--; ) r.push(0);
    r.reverse();
  } else {
    for (a = f.length, s = p.length, v = a < s, v && (s = a), a = 0; a < s; a++)
      if (f[a] != p[a]) {
        v = f[a] < p[a];
        break;
      }
    u = 0;
  }
  for (v && (r = f, f = p, p = r, t.s = -t.s), s = f.length, a = p.length - s; a > 0; --a) f[s++] = 0;
  for (a = p.length; a > u; ) {
    if (f[--a] < p[a]) {
      for (l = a; l && f[--l] === 0; ) f[l] = At - 1;
      --f[l], f[a] += At;
    }
    f[a] -= p[a];
  }
  for (; f[--s] === 0; ) f.pop();
  for (; f[0] === 0; f.shift()) --n;
  return f[0] ? (t.d = f, t.e = n, tt ? Ue(t, b) : t) : new y(0);
}
function Aa(e, t, r) {
  var n, a = ft(e), l = ln(e.d), u = l.length;
  return t ? (r && (n = r - u) > 0 ? l = l.charAt(0) + "." + l.slice(1) + xi(n) : u > 1 && (l = l.charAt(0) + "." + l.slice(1)), l = l + (a < 0 ? "e" : "e+") + a) : a < 0 ? (l = "0." + xi(-a - 1) + l, r && (n = r - u) > 0 && (l += xi(n))) : a >= u ? (l += xi(a + 1 - u), r && (n = r - a - 1) > 0 && (l = l + "." + xi(n))) : ((n = a + 1) < u && (l = l.slice(0, n) + "." + l.slice(n)), r && (n = r - u) > 0 && (a + 1 === u && (l += "."), l += xi(n))), e.s < 0 ? "-" + l : l;
}
function V1(e, t) {
  if (e.length > t)
    return e.length = t, !0;
}
function W_(e) {
  var t, r, n;
  function a(l) {
    var u = this;
    if (!(u instanceof a)) return new a(l);
    if (u.constructor = a, l instanceof a) {
      u.s = l.s, u.e = l.e, u.d = (l = l.d) ? l.slice() : l;
      return;
    }
    if (typeof l == "number") {
      if (l * 0 !== 0)
        throw Error(pa + l);
      if (l > 0)
        u.s = 1;
      else if (l < 0)
        l = -l, u.s = -1;
      else {
        u.s = 0, u.e = 0, u.d = [0];
        return;
      }
      if (l === ~~l && l < 1e7) {
        u.e = 0, u.d = [l];
        return;
      }
      return H1(u, l.toString());
    } else if (typeof l != "string")
      throw Error(pa + l);
    if (l.charCodeAt(0) === 45 ? (l = l.slice(1), u.s = -1) : u.s = 1, QR.test(l)) H1(u, l);
    else throw Error(pa + l);
  }
  if (a.prototype = de, a.ROUND_UP = 0, a.ROUND_DOWN = 1, a.ROUND_CEIL = 2, a.ROUND_FLOOR = 3, a.ROUND_HALF_UP = 4, a.ROUND_HALF_DOWN = 5, a.ROUND_HALF_EVEN = 6, a.ROUND_HALF_CEIL = 7, a.ROUND_HALF_FLOOR = 8, a.clone = W_, a.config = a.set = JR, e === void 0 && (e = {}), e)
    for (n = ["precision", "rounding", "toExpNeg", "toExpPos", "LN10"], t = 0; t < n.length; ) e.hasOwnProperty(r = n[t++]) || (e[r] = this[r]);
  return a.config(e), a;
}
function JR(e) {
  if (!e || typeof e != "object")
    throw Error(Or + "Object expected");
  var t, r, n, a = [
    "precision",
    1,
    Fo,
    "rounding",
    0,
    8,
    "toExpNeg",
    -1 / 0,
    0,
    "toExpPos",
    0,
    1 / 0
  ];
  for (t = 0; t < a.length; t += 3)
    if ((n = e[r = a[t]]) !== void 0)
      if (Bo(n) === n && n >= a[t + 1] && n <= a[t + 2]) this[r] = n;
      else throw Error(pa + r + ": " + n);
  if ((n = e[r = "LN10"]) !== void 0)
    if (n == Math.LN10) this[r] = new this(n);
    else throw Error(pa + r + ": " + n);
  return this;
}
var Km = W_(ZR);
lr = new Km(1);
const je = Km;
function U_(e) {
  var t;
  return e === 0 ? t = 1 : t = Math.floor(new je(e).abs().log(10).toNumber()) + 1, t;
}
function K_(e, t, r) {
  for (var n = new je(e), a = 0, l = []; n.lt(t) && a < 1e5; )
    l.push(n.toNumber()), n = n.add(r), a++;
  return l;
}
function xu(e, t) {
  return nL(e) || rL(e, t) || tL(e, t) || eL();
}
function eL() {
  throw new TypeError(`Invalid attempt to destructure non-iterable instance.
In order to be iterable, non-array objects must have a [Symbol.iterator]() method.`);
}
function tL(e, t) {
  if (e) {
    if (typeof e == "string") return Y1(e, t);
    var r = {}.toString.call(e).slice(8, -1);
    return r === "Object" && e.constructor && (r = e.constructor.name), r === "Map" || r === "Set" ? Array.from(e) : r === "Arguments" || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(r) ? Y1(e, t) : void 0;
  }
}
function Y1(e, t) {
  (t == null || t > e.length) && (t = e.length);
  for (var r = 0, n = Array(t); r < t; r++) n[r] = e[r];
  return n;
}
function rL(e, t) {
  var r = e == null ? null : typeof Symbol < "u" && e[Symbol.iterator] || e["@@iterator"];
  if (r != null) {
    var n, a, l, u, s = [], f = !0, d = !1;
    try {
      if (l = (r = r.call(e)).next, t !== 0) for (; !(f = (n = l.call(r)).done) && (s.push(n.value), s.length !== t); f = !0) ;
    } catch (v) {
      d = !0, a = v;
    } finally {
      try {
        if (!f && r.return != null && (u = r.return(), Object(u) !== u)) return;
      } finally {
        if (d) throw a;
      }
    }
    return s;
  }
}
function nL(e) {
  if (Array.isArray(e)) return e;
}
var H_ = (e) => {
  var t = xu(e, 2), r = t[0], n = t[1], a = r, l = n;
  return r > n && (a = n, l = r), [a, l];
}, Hm = (e, t, r) => {
  if (e.lte(0))
    return new je(0);
  var n = U_(e.toNumber()), a = new je(10).pow(n), l = e.div(a), u = n !== 1 ? 0.05 : 0.1, s = new je(Math.ceil(l.div(u).toNumber())).add(r).mul(u), f = s.mul(a);
  return t ? new je(f.toNumber()) : new je(Math.ceil(f.toNumber()));
}, V_ = (e, t, r) => {
  var n;
  if (e.lte(0))
    return new je(0);
  var a = [1, 2, 2.5, 5], l = e.toNumber(), u = Math.floor(new je(l).abs().log(10).toNumber()), s = new je(10).pow(u), f = e.div(s).toNumber(), d = a.findIndex((b) => b >= f - 1e-10);
  if (d === -1 && (s = s.mul(10), d = 0), d += r, d >= a.length) {
    var v = Math.floor(d / a.length);
    d %= a.length, s = s.mul(new je(10).pow(v));
  }
  var p = (n = a[d]) !== null && n !== void 0 ? n : 1, y = new je(p).mul(s);
  return t ? y : new je(Math.ceil(y.toNumber()));
}, iL = (e, t, r) => {
  var n = new je(1), a = new je(e);
  if (!a.isint() && r) {
    var l = Math.abs(e);
    l < 1 ? (n = new je(10).pow(U_(e) - 1), a = new je(Math.floor(a.div(n).toNumber())).mul(n)) : l > 1 && (a = new je(Math.floor(e)));
  } else e === 0 ? a = new je(Math.floor((t - 1) / 2)) : r || (a = new je(Math.floor(e)));
  for (var u = Math.floor((t - 1) / 2), s = [], f = 0; f < t; f++)
    s.push(a.add(new je(f - u).mul(n)).toNumber());
  return s;
}, Y_ = function(t, r, n, a) {
  var l = arguments.length > 4 && arguments[4] !== void 0 ? arguments[4] : 0, u = arguments.length > 5 && arguments[5] !== void 0 ? arguments[5] : Hm;
  if (!Number.isFinite((r - t) / (n - 1)))
    return {
      step: new je(0),
      tickMin: new je(0),
      tickMax: new je(0)
    };
  var s = t < 0 && r > 0 ? Math.max(n, 3) : n, f = u(new je(r).sub(t).div(s - 1), a, l), d;
  t <= 0 && r >= 0 ? d = new je(0) : (d = new je(t).add(r).div(2), d = d.sub(new je(d).mod(f)));
  var v = Math.ceil(d.sub(t).div(f).toNumber()), p = Math.ceil(new je(r).sub(d).div(f).toNumber()), y = v + p + 1;
  return y > s ? Y_(t, r, s, a, l + 1, u) : (y < s && (p = r > 0 ? p + (s - y) : p, v = r > 0 ? v : v + (s - y)), {
    step: f,
    tickMin: d.sub(new je(v).mul(f)),
    tickMax: d.add(new je(p).mul(f))
  });
}, G1 = function(t) {
  var r = xu(t, 2), n = r[0], a = r[1], l = arguments.length > 1 && arguments[1] !== void 0 ? arguments[1] : 6, u = arguments.length > 2 && arguments[2] !== void 0 ? arguments[2] : !0, s = arguments.length > 3 && arguments[3] !== void 0 ? arguments[3] : "auto", f = Math.max(l, 2), d = H_([n, a]), v = xu(d, 2), p = v[0], y = v[1];
  if (p === -1 / 0 || y === 1 / 0) {
    var b = y === 1 / 0 ? [p, ...Array(l - 1).fill(1 / 0)] : [...Array(l - 1).fill(-1 / 0), y];
    return n > a ? b.reverse() : b;
  }
  if (p === y)
    return iL(p, l, u);
  var k = s === "snap125" ? V_ : Hm, S = Y_(p, y, f, u, 0, k), w = S.step, _ = S.tickMin, O = S.tickMax, E = K_(_, O.add(new je(0.1).mul(w)), w);
  return n > a ? E.reverse() : E;
}, q1 = function(t, r) {
  var n = xu(t, 2), a = n[0], l = n[1], u = arguments.length > 2 && arguments[2] !== void 0 ? arguments[2] : !0, s = arguments.length > 3 && arguments[3] !== void 0 ? arguments[3] : "auto", f = H_([a, l]), d = xu(f, 2), v = d[0], p = d[1];
  if (v === -1 / 0 || p === 1 / 0)
    return [a, l];
  if (v === p)
    return [v];
  var y = s === "snap125" ? V_ : Hm, b = Math.max(r, 2), k = y(new je(p).sub(v).div(b - 1), u, 0), S = [...K_(new je(v), new je(p), k), p];
  if (u === !1) {
    S = S.map((_) => Math.round(_));
    var w = S.length - 1;
    w > 0 && S[w] === S[w - 1] && (S = S.slice(0, w));
  }
  return a > l ? S.reverse() : S;
}, G_ = (e) => e.rootProps.maxBarSize, aL = (e) => e.rootProps.barGap, q_ = (e) => e.rootProps.barCategoryGap, oL = (e) => e.rootProps.barSize, gd = (e) => e.rootProps.stackOffset, X_ = (e) => e.rootProps.reverseStackOrder, xd = (e) => e.options.chartName, Vm = (e) => e.rootProps.syncId, Z_ = (e) => e.rootProps.syncMethod, Ym = (e) => e.options.eventEmitter, lL = (e) => e.rootProps.baseValue, gt = {
  /**
   * CartesianGrid and PolarGrid
   */
  grid: -100,
  /**
   * Background of Bar and RadialBar.
   * This is not visible by default but can be enabled by setting background={true} on Bar or RadialBar.
   */
  barBackground: -50,
  /*
   * other chart elements or custom elements without specific zIndex
   * render in here, at zIndex 0
   */
  /**
   * Area, Pie, Radar, and ReferenceArea
   */
  area: 100,
  /**
   * Cursor is embedded inside Tooltip and controlled by it.
   *
   * The `Tooltip` itself has a separate portal and is not included in the zIndex system;
   *
   * `Cursor` is the decoration inside the chart area. CursorRectangle is a rectangle box.
   * It renders below bar so that in a stacked bar chart the cursor rectangle does not hide the other bars.
   */
  cursorRectangle: 200,
  /**
   * Bar and RadialBar
   */
  bar: 300,
  /**
   * Line and ReferenceLine, and ErrorBar
   */
  line: 400,
  /**
   * XAxis and YAxis and PolarAngleAxis and PolarRadiusAxis ticks and lines and children
   */
  axis: 500,
  /**
   * Scatter and ReferenceDot,
   * and Dots of Line and Area and Radar if they have dot=true
   */
  scatter: 600,
  /**
   * Hovering over a Bar or RadialBar renders a highlight rectangle
   */
  activeBar: 1e3,
  /**
   * Cursor is embedded inside Tooltip and controlled by it.
   *
   * The Tooltip itself has a separate portal and is not included in the zIndex system;
   *
   * `Cursor` is the decoration inside the chart area, usually a cross or a box.
   *
   * `CursorLine` is a line cursor rendered in Line, Area, Scatter, Radar charts.
   * - It renders above the Line and Scatter so that it is always visible.
   * - It renders below active dot so that the dot is always visible and shows the current point.
   * - We're also assuming that the active dot is small enough that it does not fully cover the cursor line.
   *
   * This zIndex also applies to the radial cursor in RadialBarChart.
   */
  cursorLine: 1100,
  /**
   * Hovering over a Point in Line, Area, Scatter, Radar renders a highlight dot
   */
  activeDot: 1200,
  /**
   * Backgrounds of LabelList and Label, when they have `background` set.
   * All backgrounds render below all label texts, so overlapping labels stay readable.
   * The gap to `label` leaves room for your own layers between backgrounds and texts.
   * A label with a custom zIndex keeps the same gap: zIndex 500 puts its background at 400.
   * Set `zIndex` in the `background` object to choose the layer yourself.
   */
  labelBackground: 1900,
  /**
   * LabelList and Label, including Axis labels
   */
  label: 2e3
}, na = {
  allowDecimals: !1,
  allowDuplicatedCategory: !0,
  // if I set this to false then Tooltip synchronisation stops working in Radar, wtf
  allowDataOverflow: !1,
  angle: 0,
  angleAxisId: 0,
  axisLine: !0,
  axisLineType: "polygon",
  cx: 0,
  cy: 0,
  hide: !1,
  includeHidden: !1,
  label: !1,
  niceTicks: "auto",
  orientation: "outer",
  reversed: !1,
  scale: "auto",
  tick: !0,
  tickLine: !0,
  tickSize: 8,
  type: "auto",
  zIndex: gt.axis
}, rn = {
  allowDataOverflow: !1,
  allowDecimals: !1,
  allowDuplicatedCategory: !0,
  angle: 0,
  axisLine: !0,
  includeHidden: !1,
  hide: !1,
  niceTicks: "auto",
  label: !1,
  orientation: "right",
  radiusAxisId: 0,
  reversed: !1,
  scale: "auto",
  tick: !0,
  tickCount: 5,
  tickLine: !0,
  type: "auto",
  zIndex: gt.axis
}, bd = (e, t) => {
  if (!(!e || !t))
    return e != null && e.reversed ? [t[1], t[0]] : t;
};
function wd(e, t, r) {
  if (r !== "auto")
    return r;
  if (e != null)
    return gn(e, t) ? "category" : "number";
}
function X1(e, t) {
  var r = Object.keys(e);
  if (Object.getOwnPropertySymbols) {
    var n = Object.getOwnPropertySymbols(e);
    t && (n = n.filter(function(a) {
      return Object.getOwnPropertyDescriptor(e, a).enumerable;
    })), r.push.apply(r, n);
  }
  return r;
}
function hf(e) {
  for (var t = 1; t < arguments.length; t++) {
    var r = arguments[t] != null ? arguments[t] : {};
    t % 2 ? X1(Object(r), !0).forEach(function(n) {
      uL(e, n, r[n]);
    }) : Object.getOwnPropertyDescriptors ? Object.defineProperties(e, Object.getOwnPropertyDescriptors(r)) : X1(Object(r)).forEach(function(n) {
      Object.defineProperty(e, n, Object.getOwnPropertyDescriptor(r, n));
    });
  }
  return e;
}
function uL(e, t, r) {
  return (t = sL(t)) in e ? Object.defineProperty(e, t, { value: r, enumerable: !0, configurable: !0, writable: !0 }) : e[t] = r, e;
}
function sL(e) {
  var t = cL(e, "string");
  return typeof t == "symbol" ? t : t + "";
}
function cL(e, t) {
  if (typeof e != "object" || !e) return e;
  var r = e[Symbol.toPrimitive];
  if (r !== void 0) {
    var n = r.call(e, t);
    if (typeof n != "object") return n;
    throw new TypeError("@@toPrimitive must return a primitive value.");
  }
  return (t === "string" ? String : Number)(e);
}
var Z1 = {
  allowDataOverflow: na.allowDataOverflow,
  allowDecimals: na.allowDecimals,
  allowDuplicatedCategory: !1,
  // defaultPolarAngleAxisProps.allowDuplicatedCategory has it set to true but the actual axis rendering ignores the prop because reasons,
  dataKey: void 0,
  domain: void 0,
  id: na.angleAxisId,
  includeHidden: !1,
  name: void 0,
  reversed: na.reversed,
  scale: na.scale,
  tick: na.tick,
  tickCount: void 0,
  ticks: void 0,
  type: na.type,
  unit: void 0,
  niceTicks: "auto"
}, Q1 = {
  allowDataOverflow: rn.allowDataOverflow,
  allowDecimals: rn.allowDecimals,
  allowDuplicatedCategory: rn.allowDuplicatedCategory,
  dataKey: void 0,
  domain: void 0,
  id: rn.radiusAxisId,
  includeHidden: rn.includeHidden,
  name: void 0,
  reversed: rn.reversed,
  scale: rn.scale,
  tick: rn.tick,
  tickCount: rn.tickCount,
  ticks: void 0,
  type: rn.type,
  unit: void 0,
  niceTicks: "auto"
}, fL = (e, t) => {
  if (t != null)
    return e.polarAxis.angleAxis[t];
}, Gm = R([fL, zm], (e, t) => {
  var r;
  if (e != null)
    return e;
  var n = (r = wd(t, "angleAxis", Z1.type)) !== null && r !== void 0 ? r : "category";
  return hf(hf({}, Z1), {}, {
    type: n
  });
}), dL = (e, t) => e.polarAxis.radiusAxis[t], qm = R([dL, zm], (e, t) => {
  var r;
  if (e != null)
    return e;
  var n = (r = wd(t, "radiusAxis", Q1.type)) !== null && r !== void 0 ? r : "category";
  return hf(hf({}, Q1), {}, {
    type: n
  });
}), Sd = (e) => e.polarOptions, Xm = R([xn, bn, dt], DR), Q_ = R([Sd, Xm], (e, t) => {
  if (e != null)
    return pn(e.innerRadius, t, 0);
}), J_ = R([Sd, Xm], (e, t) => {
  if (e != null)
    return pn(e.outerRadius, t, t * 0.8);
}), hL = (e) => {
  if (e == null)
    return [0, 0];
  var t = e.startAngle, r = e.endAngle;
  return [t, r];
}, eP = R([Sd], hL), WY = R([Gm, eP], bd), tP = R([Xm, Q_, J_], (e, t, r) => {
  if (!(e == null || t == null || r == null))
    return [t, r];
}), UY = R([qm, tP], bd), Lu = R([Ee, Sd, Q_, J_, xn, bn], (e, t, r, n, a, l) => {
  if (!(e !== "centric" && e !== "radial" || t == null || r == null || n == null)) {
    var u = t.cx, s = t.cy, f = t.startAngle, d = t.endAngle;
    return {
      cx: pn(u, a, a / 2),
      cy: pn(s, l, l / 2),
      innerRadius: r,
      outerRadius: n,
      startAngle: f,
      endAngle: d,
      clockWise: !1
      // this property look useful, why not use it?
    };
  }
}), xt = (e, t) => t, kd = (e, t, r) => r;
function Ad(e) {
  return e == null ? void 0 : e.id;
}
function rP(e, t, r) {
  var n = t.chartData, a = n === void 0 ? [] : n, l = r.allowDuplicatedCategory, u = r.dataKey, s = /* @__PURE__ */ new Map();
  return e.forEach((f) => {
    var d, v = (d = f.data) !== null && d !== void 0 ? d : a;
    if (!(v == null || v.length === 0)) {
      var p = Ad(f);
      v.forEach((y, b) => {
        var k = u == null || l ? b : String(Je(y, u, null)), S = Je(y, f.dataKey, 0), w;
        s.has(k) ? w = s.get(k) : w = {}, Object.assign(w, {
          [p]: S
        }), s.set(k, w);
      });
    }
  }), Array.from(s.values());
}
function nP(e) {
  return "stackId" in e && e.stackId != null && e.dataKey != null;
}
function _d(e) {
  return "type" in e && (e.type === "area" || e.type === "bar" || e.type === "radialBar") && nP(e);
}
var zu = (e, t) => e === t ? !0 : e == null || t == null ? !1 : e[0] === t[0] && e[1] === t[1];
function Pd(e, t) {
  return Array.isArray(e) && Array.isArray(t) && e.length === 0 && t.length === 0 ? !0 : e === t;
}
function vL(e, t) {
  if (e.length === t.length) {
    for (var r = 0; r < e.length; r++)
      if (e[r] !== t[r])
        return !1;
    return !0;
  }
  return !1;
}
var ht = (e) => {
  var t = Ee(e);
  return t === "horizontal" ? "xAxis" : t === "vertical" ? "yAxis" : t === "centric" ? "angleAxis" : "radiusAxis";
};
function J1(e, t) {
  var r = Object.keys(e);
  if (Object.getOwnPropertySymbols) {
    var n = Object.getOwnPropertySymbols(e);
    t && (n = n.filter(function(a) {
      return Object.getOwnPropertyDescriptor(e, a).enumerable;
    })), r.push.apply(r, n);
  }
  return r;
}
function pc(e) {
  for (var t = 1; t < arguments.length; t++) {
    var r = arguments[t] != null ? arguments[t] : {};
    t % 2 ? J1(Object(r), !0).forEach(function(n) {
      pL(e, n, r[n]);
    }) : Object.getOwnPropertyDescriptors ? Object.defineProperties(e, Object.getOwnPropertyDescriptors(r)) : J1(Object(r)).forEach(function(n) {
      Object.defineProperty(e, n, Object.getOwnPropertyDescriptor(r, n));
    });
  }
  return e;
}
function pL(e, t, r) {
  return (t = mL(t)) in e ? Object.defineProperty(e, t, { value: r, enumerable: !0, configurable: !0, writable: !0 }) : e[t] = r, e;
}
function mL(e) {
  var t = yL(e, "string");
  return typeof t == "symbol" ? t : t + "";
}
function yL(e, t) {
  if (typeof e != "object" || !e) return e;
  var r = e[Symbol.toPrimitive];
  if (r !== void 0) {
    var n = r.call(e, t);
    if (typeof n != "object") return n;
    throw new TypeError("@@toPrimitive must return a primitive value.");
  }
  return (t === "string" ? String : Number)(e);
}
var iP = 0, gL = {
  xAxis: {},
  yAxis: {},
  zAxis: {}
}, aP = Ot({
  name: "cartesianAxis",
  initialState: gL,
  reducers: {
    addXAxis: {
      reducer(e, t) {
        e.xAxis[t.payload.id] = De(t.payload);
      },
      prepare: Ze()
    },
    replaceXAxis: {
      reducer(e, t) {
        var r = t.payload, n = r.prev, a = r.next;
        e.xAxis[n.id] !== void 0 && (n.id !== a.id && delete e.xAxis[n.id], e.xAxis[a.id] = De(a));
      },
      prepare: Ze()
    },
    removeXAxis: {
      reducer(e, t) {
        delete e.xAxis[t.payload.id];
      },
      prepare: Ze()
    },
    addYAxis: {
      reducer(e, t) {
        e.yAxis[t.payload.id] = De(t.payload);
      },
      prepare: Ze()
    },
    replaceYAxis: {
      reducer(e, t) {
        var r = t.payload, n = r.prev, a = r.next;
        e.yAxis[n.id] !== void 0 && (n.id !== a.id && delete e.yAxis[n.id], e.yAxis[a.id] = De(a));
      },
      prepare: Ze()
    },
    removeYAxis: {
      reducer(e, t) {
        delete e.yAxis[t.payload.id];
      },
      prepare: Ze()
    },
    addZAxis: {
      reducer(e, t) {
        e.zAxis[t.payload.id] = De(t.payload);
      },
      prepare: Ze()
    },
    replaceZAxis: {
      reducer(e, t) {
        var r = t.payload, n = r.prev, a = r.next;
        e.zAxis[n.id] !== void 0 && (n.id !== a.id && delete e.zAxis[n.id], e.zAxis[a.id] = De(a));
      },
      prepare: Ze()
    },
    removeZAxis: {
      reducer(e, t) {
        delete e.zAxis[t.payload.id];
      },
      prepare: Ze()
    },
    updateYAxisWidth(e, t) {
      var r = t.payload, n = r.id, a = r.width, l = e.yAxis[n];
      if (l) {
        var u, s = l.widthHistory || [];
        if (s.length === 3 && s[0] === s[2] && a === s[1] && a !== l.width && Math.abs(a - ((u = s[0]) !== null && u !== void 0 ? u : 0)) <= 1)
          return;
        var f = [...s, a].slice(-3);
        e.yAxis[n] = pc(pc({}, l), {}, {
          width: a,
          widthHistory: f
        });
      }
    },
    updateXAxisHeight(e, t) {
      var r = t.payload, n = r.id, a = r.height, l = e.xAxis[n];
      if (l) {
        var u, s = l.heightHistory || [];
        if (s.length === 3 && s[0] === s[2] && a === s[1] && a !== l.height && Math.abs(a - ((u = s[0]) !== null && u !== void 0 ? u : 0)) <= 1)
          return;
        var f = [...s, a].slice(-3);
        e.xAxis[n] = pc(pc({}, l), {}, {
          height: a,
          heightHistory: f
        });
      }
    }
  }
}), Hr = aP.actions, xL = Hr.addXAxis, bL = Hr.replaceXAxis, wL = Hr.removeXAxis, SL = Hr.addYAxis, kL = Hr.replaceYAxis, AL = Hr.removeYAxis, KY = Hr.addZAxis, HY = Hr.replaceZAxis, VY = Hr.removeZAxis, ew = Hr.updateYAxisWidth, tw = Hr.updateXAxisHeight, _L = aP.reducer;
function wn(e, t) {
  var r, n;
  return (r = (n = e.graphicalItems.cartesianItems.find((a) => a.id === t)) === null || n === void 0 ? void 0 : n.xAxisId) !== null && r !== void 0 ? r : iP;
}
function Sn(e, t) {
  var r, n;
  return (r = (n = e.graphicalItems.cartesianItems.find((a) => a.id === t)) === null || n === void 0 ? void 0 : n.yAxisId) !== null && r !== void 0 ? r : iP;
}
var oP = R([(e) => e.graphicalItems.cartesianItems, (e) => e.graphicalItems.polarItems], (e, t) => [...e, ...t]);
function lP(e, t) {
  return e === "horizontal" && t === "yAxis" || e === "vertical" && t === "xAxis" || e === "centric" && t === "radiusAxis" || e === "radial" && t === "angleAxis";
}
function PL(e, t, r, n) {
  return lP(r, n) ? e ?? t : t ?? e;
}
function uP(e, t, r) {
  var n, a, l, u, s = r.cartesianAxis, f = r.polarAxis;
  switch (t) {
    case "horizontal":
      return e.yAxisId == null || (n = s.yAxis[e.yAxisId]) === null || n === void 0 ? void 0 : n.dataKey;
    case "vertical":
      return e.xAxisId == null || (a = s.xAxis[e.xAxisId]) === null || a === void 0 ? void 0 : a.dataKey;
    case "centric":
      return e.radiusAxisId == null || (l = f.radiusAxis[e.radiusAxisId]) === null || l === void 0 ? void 0 : l.dataKey;
    case "radial":
      return e.angleAxisId == null || (u = f.angleAxis[e.angleAxisId]) === null || u === void 0 ? void 0 : u.dataKey;
    default:
      return;
  }
}
function OL(e, t) {
  var r;
  return (r = t.dataKey) !== null && r !== void 0 ? r : uP(t, Ee(e), e);
}
var EL = R([oP, Ee, (e) => e.cartesianAxis, (e) => e.polarAxis], (e, t, r, n) => e.map((a) => {
  var l;
  return (l = a.dataKey) !== null && l !== void 0 ? l : uP(a, t, {
    cartesianAxis: r,
    polarAxis: n
  });
}).filter(Wt)), Wo = (e) => e.tooltip.settings.axisId;
function Zm(e) {
  if (e != null) {
    var t = e.ticks, r = e.bandwidth, n = e.range(), a = [Math.min(...n), Math.max(...n)];
    return {
      domain: () => e.domain(),
      range: (function(l) {
        function u() {
          return l.apply(this, arguments);
        }
        return u.toString = function() {
          return l.toString();
        }, u;
      })(() => a),
      rangeMin: () => a[0],
      rangeMax: () => a[1],
      isInRange(l) {
        var u = a[0], s = a[1];
        return u <= s ? l >= u && l <= s : l >= s && l <= u;
      },
      bandwidth: r ? () => r.call(e) : void 0,
      ticks: t ? (l) => t.call(e, l) : void 0,
      map: (l, u) => {
        var s = e(l);
        if (s != null) {
          if (e.bandwidth && u !== null && u !== void 0 && u.position) {
            var f = e.bandwidth();
            switch (u.position) {
              case "middle":
                s += f / 2;
                break;
              case "end":
                s += f;
                break;
            }
          }
          return s;
        }
      }
    };
  }
}
function CL(e, t) {
  return ML(e) || TL(e, t) || jL(e, t) || IL();
}
function IL() {
  throw new TypeError(`Invalid attempt to destructure non-iterable instance.
In order to be iterable, non-array objects must have a [Symbol.iterator]() method.`);
}
function jL(e, t) {
  if (e) {
    if (typeof e == "string") return rw(e, t);
    var r = {}.toString.call(e).slice(8, -1);
    return r === "Object" && e.constructor && (r = e.constructor.name), r === "Map" || r === "Set" ? Array.from(e) : r === "Arguments" || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(r) ? rw(e, t) : void 0;
  }
}
function rw(e, t) {
  (t == null || t > e.length) && (t = e.length);
  for (var r = 0, n = Array(t); r < t; r++) n[r] = e[r];
  return n;
}
function TL(e, t) {
  var r = e == null ? null : typeof Symbol < "u" && e[Symbol.iterator] || e["@@iterator"];
  if (r != null) {
    var n, a, l, u, s = [], f = !0, d = !1;
    try {
      if (l = (r = r.call(e)).next, t !== 0) for (; !(f = (n = l.call(r)).done) && (s.push(n.value), s.length !== t); f = !0) ;
    } catch (v) {
      d = !0, a = v;
    } finally {
      try {
        if (!f && r.return != null && (u = r.return(), Object(u) !== u)) return;
      } finally {
        if (d) throw a;
      }
    }
    return s;
  }
}
function ML(e) {
  if (Array.isArray(e)) return e;
}
var un = {
  startRatio: 0,
  endRatio: 1
}, mc = 1e-4, nw = 1e-9;
function iw(e) {
  return Number.isNaN(e) || e < 0 ? 0 : e > 1 ? 1 : e;
}
function _a(e) {
  return e.endRatio - e.startRatio;
}
function yn(e) {
  return e.startRatio <= nw && e.endRatio >= 1 - nw;
}
function Yl(e, t) {
  return Math.abs(e.startRatio - t.startRatio) < 1e-6 && Math.abs(e.endRatio - t.endRatio) < 1e-6;
}
function uu(e) {
  var t = iw(e.startRatio), r = iw(e.endRatio);
  if (r < t) {
    var n = [r, t];
    t = n[0], r = n[1];
  }
  if (r - t < mc) {
    var a = (t + r) / 2;
    t = Math.max(0, a - mc / 2), r = Math.min(1, t + mc), t = Math.max(0, r - mc);
  }
  return {
    startRatio: t,
    endRatio: r
  };
}
function sP(e, t) {
  var r = _a(t);
  if (yn(t) || r <= 0)
    return [e[0], e[1]];
  var n = CL(e, 2), a = n[0], l = n[1], u = l - a, s = u / r, f = a - t.startRatio * s;
  return [f, f + s];
}
var DL = (e, t) => {
  if (t != null)
    switch (e) {
      case "linear": {
        if (!cn(t)) {
          for (var r, n, a = 0; a < t.length; a++) {
            var l = t[a];
            Ae(l) && ((r === void 0 || l < r) && (r = l), (n === void 0 || l > n) && (n = l));
          }
          return r !== void 0 && n !== void 0 ? [r, n] : void 0;
        }
        return t;
      }
      default:
        return t;
    }
};
function ki(e, t) {
  return e == null || t == null ? NaN : e < t ? -1 : e > t ? 1 : e >= t ? 0 : NaN;
}
function NL(e, t) {
  return e == null || t == null ? NaN : t < e ? -1 : t > e ? 1 : t >= e ? 0 : NaN;
}
function Qm(e) {
  let t, r, n;
  e.length !== 2 ? (t = ki, r = (s, f) => ki(e(s), f), n = (s, f) => e(s) - f) : (t = e === ki || e === NL ? e : $L, r = e, n = e);
  function a(s, f, d = 0, v = s.length) {
    if (d < v) {
      if (t(f, f) !== 0) return v;
      do {
        const p = d + v >>> 1;
        r(s[p], f) < 0 ? d = p + 1 : v = p;
      } while (d < v);
    }
    return d;
  }
  function l(s, f, d = 0, v = s.length) {
    if (d < v) {
      if (t(f, f) !== 0) return v;
      do {
        const p = d + v >>> 1;
        r(s[p], f) <= 0 ? d = p + 1 : v = p;
      } while (d < v);
    }
    return d;
  }
  function u(s, f, d = 0, v = s.length) {
    const p = a(s, f, d, v - 1);
    return p > d && n(s[p - 1], f) > -n(s[p], f) ? p - 1 : p;
  }
  return { left: a, center: u, right: l };
}
function $L() {
  return 0;
}
function cP(e) {
  return e === null ? NaN : +e;
}
function* RL(e, t) {
  for (let r of e)
    r != null && (r = +r) >= r && (yield r);
}
const LL = Qm(ki), Fu = LL.right;
Qm(cP).center;
class aw extends Map {
  constructor(t, r = BL) {
    if (super(), Object.defineProperties(this, { _intern: { value: /* @__PURE__ */ new Map() }, _key: { value: r } }), t != null) for (const [n, a] of t) this.set(n, a);
  }
  get(t) {
    return super.get(ow(this, t));
  }
  has(t) {
    return super.has(ow(this, t));
  }
  set(t, r) {
    return super.set(zL(this, t), r);
  }
  delete(t) {
    return super.delete(FL(this, t));
  }
}
function ow({ _intern: e, _key: t }, r) {
  const n = t(r);
  return e.has(n) ? e.get(n) : r;
}
function zL({ _intern: e, _key: t }, r) {
  const n = t(r);
  return e.has(n) ? e.get(n) : (e.set(n, r), r);
}
function FL({ _intern: e, _key: t }, r) {
  const n = t(r);
  return e.has(n) && (r = e.get(n), e.delete(n)), r;
}
function BL(e) {
  return e !== null && typeof e == "object" ? e.valueOf() : e;
}
function WL(e = ki) {
  if (e === ki) return fP;
  if (typeof e != "function") throw new TypeError("compare is not a function");
  return (t, r) => {
    const n = e(t, r);
    return n || n === 0 ? n : (e(r, r) === 0) - (e(t, t) === 0);
  };
}
function fP(e, t) {
  return (e == null || !(e >= e)) - (t == null || !(t >= t)) || (e < t ? -1 : e > t ? 1 : 0);
}
const UL = Math.sqrt(50), KL = Math.sqrt(10), HL = Math.sqrt(2);
function vf(e, t, r) {
  const n = (t - e) / Math.max(0, r), a = Math.floor(Math.log10(n)), l = n / Math.pow(10, a), u = l >= UL ? 10 : l >= KL ? 5 : l >= HL ? 2 : 1;
  let s, f, d;
  return a < 0 ? (d = Math.pow(10, -a) / u, s = Math.round(e * d), f = Math.round(t * d), s / d < e && ++s, f / d > t && --f, d = -d) : (d = Math.pow(10, a) * u, s = Math.round(e / d), f = Math.round(t / d), s * d < e && ++s, f * d > t && --f), f < s && 0.5 <= r && r < 2 ? vf(e, t, r * 2) : [s, f, d];
}
function $p(e, t, r) {
  if (t = +t, e = +e, r = +r, !(r > 0)) return [];
  if (e === t) return [e];
  const n = t < e, [a, l, u] = n ? vf(t, e, r) : vf(e, t, r);
  if (!(l >= a)) return [];
  const s = l - a + 1, f = new Array(s);
  if (n)
    if (u < 0) for (let d = 0; d < s; ++d) f[d] = (l - d) / -u;
    else for (let d = 0; d < s; ++d) f[d] = (l - d) * u;
  else if (u < 0) for (let d = 0; d < s; ++d) f[d] = (a + d) / -u;
  else for (let d = 0; d < s; ++d) f[d] = (a + d) * u;
  return f;
}
function Rp(e, t, r) {
  return t = +t, e = +e, r = +r, vf(e, t, r)[2];
}
function Lp(e, t, r) {
  t = +t, e = +e, r = +r;
  const n = t < e, a = n ? Rp(t, e, r) : Rp(e, t, r);
  return (n ? -1 : 1) * (a < 0 ? 1 / -a : a);
}
function lw(e, t) {
  let r;
  for (const n of e)
    n != null && (r < n || r === void 0 && n >= n) && (r = n);
  return r;
}
function uw(e, t) {
  let r;
  for (const n of e)
    n != null && (r > n || r === void 0 && n >= n) && (r = n);
  return r;
}
function dP(e, t, r = 0, n = 1 / 0, a) {
  if (t = Math.floor(t), r = Math.floor(Math.max(0, r)), n = Math.floor(Math.min(e.length - 1, n)), !(r <= t && t <= n)) return e;
  for (a = a === void 0 ? fP : WL(a); n > r; ) {
    if (n - r > 600) {
      const f = n - r + 1, d = t - r + 1, v = Math.log(f), p = 0.5 * Math.exp(2 * v / 3), y = 0.5 * Math.sqrt(v * p * (f - p) / f) * (d - f / 2 < 0 ? -1 : 1), b = Math.max(r, Math.floor(t - d * p / f + y)), k = Math.min(n, Math.floor(t + (f - d) * p / f + y));
      dP(e, t, b, k, a);
    }
    const l = e[t];
    let u = r, s = n;
    for (Gl(e, r, t), a(e[n], l) > 0 && Gl(e, r, n); u < s; ) {
      for (Gl(e, u, s), ++u, --s; a(e[u], l) < 0; ) ++u;
      for (; a(e[s], l) > 0; ) --s;
    }
    a(e[r], l) === 0 ? Gl(e, r, s) : (++s, Gl(e, s, n)), s <= t && (r = s + 1), t <= s && (n = s - 1);
  }
  return e;
}
function Gl(e, t, r) {
  const n = e[t];
  e[t] = e[r], e[r] = n;
}
function VL(e, t, r) {
  if (e = Float64Array.from(RL(e)), !(!(n = e.length) || isNaN(t = +t))) {
    if (t <= 0 || n < 2) return uw(e);
    if (t >= 1) return lw(e);
    var n, a = (n - 1) * t, l = Math.floor(a), u = lw(dP(e, l).subarray(0, l + 1)), s = uw(e.subarray(l + 1));
    return u + (s - u) * (a - l);
  }
}
function YL(e, t, r = cP) {
  if (!(!(n = e.length) || isNaN(t = +t))) {
    if (t <= 0 || n < 2) return +r(e[0], 0, e);
    if (t >= 1) return +r(e[n - 1], n - 1, e);
    var n, a = (n - 1) * t, l = Math.floor(a), u = +r(e[l], l, e), s = +r(e[l + 1], l + 1, e);
    return u + (s - u) * (a - l);
  }
}
function GL(e, t, r) {
  e = +e, t = +t, r = (a = arguments.length) < 2 ? (t = e, e = 0, 1) : a < 3 ? 1 : +r;
  for (var n = -1, a = Math.max(0, Math.ceil((t - e) / r)) | 0, l = new Array(a); ++n < a; )
    l[n] = e + n * r;
  return l;
}
function Uo(e, t, r) {
  e.prototype = t.prototype = r, r.constructor = e;
}
function Bu(e, t) {
  var r = Object.create(e.prototype);
  for (var n in t) r[n] = t[n];
  return r;
}
function Ni() {
}
var Pa = 0.7, Oo = 1 / Pa, xo = "\\s*([+-]?\\d+)\\s*", bu = "\\s*([+-]?(?:\\d*\\.)?\\d+(?:[eE][+-]?\\d+)?)\\s*", fn = "\\s*([+-]?(?:\\d*\\.)?\\d+(?:[eE][+-]?\\d+)?)%\\s*", qL = /^#([0-9a-f]{3,8})$/, XL = new RegExp(`^rgb\\(${xo},${xo},${xo}\\)$`), ZL = new RegExp(`^rgb\\(${fn},${fn},${fn}\\)$`), QL = new RegExp(`^rgba\\(${xo},${xo},${xo},${bu}\\)$`), JL = new RegExp(`^rgba\\(${fn},${fn},${fn},${bu}\\)$`), e3 = new RegExp(`^hsl\\(${bu},${fn},${fn}\\)$`), t3 = new RegExp(`^hsla\\(${bu},${fn},${fn},${bu}\\)$`), sw = {
  aliceblue: 15792383,
  antiquewhite: 16444375,
  aqua: 65535,
  aquamarine: 8388564,
  azure: 15794175,
  beige: 16119260,
  bisque: 16770244,
  black: 0,
  blanchedalmond: 16772045,
  blue: 255,
  blueviolet: 9055202,
  brown: 10824234,
  burlywood: 14596231,
  cadetblue: 6266528,
  chartreuse: 8388352,
  chocolate: 13789470,
  coral: 16744272,
  cornflowerblue: 6591981,
  cornsilk: 16775388,
  crimson: 14423100,
  cyan: 65535,
  darkblue: 139,
  darkcyan: 35723,
  darkgoldenrod: 12092939,
  darkgray: 11119017,
  darkgreen: 25600,
  darkgrey: 11119017,
  darkkhaki: 12433259,
  darkmagenta: 9109643,
  darkolivegreen: 5597999,
  darkorange: 16747520,
  darkorchid: 10040012,
  darkred: 9109504,
  darksalmon: 15308410,
  darkseagreen: 9419919,
  darkslateblue: 4734347,
  darkslategray: 3100495,
  darkslategrey: 3100495,
  darkturquoise: 52945,
  darkviolet: 9699539,
  deeppink: 16716947,
  deepskyblue: 49151,
  dimgray: 6908265,
  dimgrey: 6908265,
  dodgerblue: 2003199,
  firebrick: 11674146,
  floralwhite: 16775920,
  forestgreen: 2263842,
  fuchsia: 16711935,
  gainsboro: 14474460,
  ghostwhite: 16316671,
  gold: 16766720,
  goldenrod: 14329120,
  gray: 8421504,
  green: 32768,
  greenyellow: 11403055,
  grey: 8421504,
  honeydew: 15794160,
  hotpink: 16738740,
  indianred: 13458524,
  indigo: 4915330,
  ivory: 16777200,
  khaki: 15787660,
  lavender: 15132410,
  lavenderblush: 16773365,
  lawngreen: 8190976,
  lemonchiffon: 16775885,
  lightblue: 11393254,
  lightcoral: 15761536,
  lightcyan: 14745599,
  lightgoldenrodyellow: 16448210,
  lightgray: 13882323,
  lightgreen: 9498256,
  lightgrey: 13882323,
  lightpink: 16758465,
  lightsalmon: 16752762,
  lightseagreen: 2142890,
  lightskyblue: 8900346,
  lightslategray: 7833753,
  lightslategrey: 7833753,
  lightsteelblue: 11584734,
  lightyellow: 16777184,
  lime: 65280,
  limegreen: 3329330,
  linen: 16445670,
  magenta: 16711935,
  maroon: 8388608,
  mediumaquamarine: 6737322,
  mediumblue: 205,
  mediumorchid: 12211667,
  mediumpurple: 9662683,
  mediumseagreen: 3978097,
  mediumslateblue: 8087790,
  mediumspringgreen: 64154,
  mediumturquoise: 4772300,
  mediumvioletred: 13047173,
  midnightblue: 1644912,
  mintcream: 16121850,
  mistyrose: 16770273,
  moccasin: 16770229,
  navajowhite: 16768685,
  navy: 128,
  oldlace: 16643558,
  olive: 8421376,
  olivedrab: 7048739,
  orange: 16753920,
  orangered: 16729344,
  orchid: 14315734,
  palegoldenrod: 15657130,
  palegreen: 10025880,
  paleturquoise: 11529966,
  palevioletred: 14381203,
  papayawhip: 16773077,
  peachpuff: 16767673,
  peru: 13468991,
  pink: 16761035,
  plum: 14524637,
  powderblue: 11591910,
  purple: 8388736,
  rebeccapurple: 6697881,
  red: 16711680,
  rosybrown: 12357519,
  royalblue: 4286945,
  saddlebrown: 9127187,
  salmon: 16416882,
  sandybrown: 16032864,
  seagreen: 3050327,
  seashell: 16774638,
  sienna: 10506797,
  silver: 12632256,
  skyblue: 8900331,
  slateblue: 6970061,
  slategray: 7372944,
  slategrey: 7372944,
  snow: 16775930,
  springgreen: 65407,
  steelblue: 4620980,
  tan: 13808780,
  teal: 32896,
  thistle: 14204888,
  tomato: 16737095,
  turquoise: 4251856,
  violet: 15631086,
  wheat: 16113331,
  white: 16777215,
  whitesmoke: 16119285,
  yellow: 16776960,
  yellowgreen: 10145074
};
Uo(Ni, wu, {
  copy(e) {
    return Object.assign(new this.constructor(), this, e);
  },
  displayable() {
    return this.rgb().displayable();
  },
  hex: cw,
  // Deprecated! Use color.formatHex.
  formatHex: cw,
  formatHex8: r3,
  formatHsl: n3,
  formatRgb: fw,
  toString: fw
});
function cw() {
  return this.rgb().formatHex();
}
function r3() {
  return this.rgb().formatHex8();
}
function n3() {
  return hP(this).formatHsl();
}
function fw() {
  return this.rgb().formatRgb();
}
function wu(e) {
  var t, r;
  return e = (e + "").trim().toLowerCase(), (t = qL.exec(e)) ? (r = t[1].length, t = parseInt(t[1], 16), r === 6 ? dw(t) : r === 3 ? new _t(t >> 8 & 15 | t >> 4 & 240, t >> 4 & 15 | t & 240, (t & 15) << 4 | t & 15, 1) : r === 8 ? yc(t >> 24 & 255, t >> 16 & 255, t >> 8 & 255, (t & 255) / 255) : r === 4 ? yc(t >> 12 & 15 | t >> 8 & 240, t >> 8 & 15 | t >> 4 & 240, t >> 4 & 15 | t & 240, ((t & 15) << 4 | t & 15) / 255) : null) : (t = XL.exec(e)) ? new _t(t[1], t[2], t[3], 1) : (t = ZL.exec(e)) ? new _t(t[1] * 255 / 100, t[2] * 255 / 100, t[3] * 255 / 100, 1) : (t = QL.exec(e)) ? yc(t[1], t[2], t[3], t[4]) : (t = JL.exec(e)) ? yc(t[1] * 255 / 100, t[2] * 255 / 100, t[3] * 255 / 100, t[4]) : (t = e3.exec(e)) ? pw(t[1], t[2] / 100, t[3] / 100, 1) : (t = t3.exec(e)) ? pw(t[1], t[2] / 100, t[3] / 100, t[4]) : sw.hasOwnProperty(e) ? dw(sw[e]) : e === "transparent" ? new _t(NaN, NaN, NaN, 0) : null;
}
function dw(e) {
  return new _t(e >> 16 & 255, e >> 8 & 255, e & 255, 1);
}
function yc(e, t, r, n) {
  return n <= 0 && (e = t = r = NaN), new _t(e, t, r, n);
}
function Jm(e) {
  return e instanceof Ni || (e = wu(e)), e ? (e = e.rgb(), new _t(e.r, e.g, e.b, e.opacity)) : new _t();
}
function zp(e, t, r, n) {
  return arguments.length === 1 ? Jm(e) : new _t(e, t, r, n ?? 1);
}
function _t(e, t, r, n) {
  this.r = +e, this.g = +t, this.b = +r, this.opacity = +n;
}
Uo(_t, zp, Bu(Ni, {
  brighter(e) {
    return e = e == null ? Oo : Math.pow(Oo, e), new _t(this.r * e, this.g * e, this.b * e, this.opacity);
  },
  darker(e) {
    return e = e == null ? Pa : Math.pow(Pa, e), new _t(this.r * e, this.g * e, this.b * e, this.opacity);
  },
  rgb() {
    return this;
  },
  clamp() {
    return new _t(ma(this.r), ma(this.g), ma(this.b), pf(this.opacity));
  },
  displayable() {
    return -0.5 <= this.r && this.r < 255.5 && -0.5 <= this.g && this.g < 255.5 && -0.5 <= this.b && this.b < 255.5 && 0 <= this.opacity && this.opacity <= 1;
  },
  hex: hw,
  // Deprecated! Use color.formatHex.
  formatHex: hw,
  formatHex8: i3,
  formatRgb: vw,
  toString: vw
}));
function hw() {
  return `#${fa(this.r)}${fa(this.g)}${fa(this.b)}`;
}
function i3() {
  return `#${fa(this.r)}${fa(this.g)}${fa(this.b)}${fa((isNaN(this.opacity) ? 1 : this.opacity) * 255)}`;
}
function vw() {
  const e = pf(this.opacity);
  return `${e === 1 ? "rgb(" : "rgba("}${ma(this.r)}, ${ma(this.g)}, ${ma(this.b)}${e === 1 ? ")" : `, ${e})`}`;
}
function pf(e) {
  return isNaN(e) ? 1 : Math.max(0, Math.min(1, e));
}
function ma(e) {
  return Math.max(0, Math.min(255, Math.round(e) || 0));
}
function fa(e) {
  return e = ma(e), (e < 16 ? "0" : "") + e.toString(16);
}
function pw(e, t, r, n) {
  return n <= 0 ? e = t = r = NaN : r <= 0 || r >= 1 ? e = t = NaN : t <= 0 && (e = NaN), new Fr(e, t, r, n);
}
function hP(e) {
  if (e instanceof Fr) return new Fr(e.h, e.s, e.l, e.opacity);
  if (e instanceof Ni || (e = wu(e)), !e) return new Fr();
  if (e instanceof Fr) return e;
  e = e.rgb();
  var t = e.r / 255, r = e.g / 255, n = e.b / 255, a = Math.min(t, r, n), l = Math.max(t, r, n), u = NaN, s = l - a, f = (l + a) / 2;
  return s ? (t === l ? u = (r - n) / s + (r < n) * 6 : r === l ? u = (n - t) / s + 2 : u = (t - r) / s + 4, s /= f < 0.5 ? l + a : 2 - l - a, u *= 60) : s = f > 0 && f < 1 ? 0 : u, new Fr(u, s, f, e.opacity);
}
function a3(e, t, r, n) {
  return arguments.length === 1 ? hP(e) : new Fr(e, t, r, n ?? 1);
}
function Fr(e, t, r, n) {
  this.h = +e, this.s = +t, this.l = +r, this.opacity = +n;
}
Uo(Fr, a3, Bu(Ni, {
  brighter(e) {
    return e = e == null ? Oo : Math.pow(Oo, e), new Fr(this.h, this.s, this.l * e, this.opacity);
  },
  darker(e) {
    return e = e == null ? Pa : Math.pow(Pa, e), new Fr(this.h, this.s, this.l * e, this.opacity);
  },
  rgb() {
    var e = this.h % 360 + (this.h < 0) * 360, t = isNaN(e) || isNaN(this.s) ? 0 : this.s, r = this.l, n = r + (r < 0.5 ? r : 1 - r) * t, a = 2 * r - n;
    return new _t(
      ep(e >= 240 ? e - 240 : e + 120, a, n),
      ep(e, a, n),
      ep(e < 120 ? e + 240 : e - 120, a, n),
      this.opacity
    );
  },
  clamp() {
    return new Fr(mw(this.h), gc(this.s), gc(this.l), pf(this.opacity));
  },
  displayable() {
    return (0 <= this.s && this.s <= 1 || isNaN(this.s)) && 0 <= this.l && this.l <= 1 && 0 <= this.opacity && this.opacity <= 1;
  },
  formatHsl() {
    const e = pf(this.opacity);
    return `${e === 1 ? "hsl(" : "hsla("}${mw(this.h)}, ${gc(this.s) * 100}%, ${gc(this.l) * 100}%${e === 1 ? ")" : `, ${e})`}`;
  }
}));
function mw(e) {
  return e = (e || 0) % 360, e < 0 ? e + 360 : e;
}
function gc(e) {
  return Math.max(0, Math.min(1, e || 0));
}
function ep(e, t, r) {
  return (e < 60 ? t + (r - t) * e / 60 : e < 180 ? r : e < 240 ? t + (r - t) * (240 - e) / 60 : t) * 255;
}
const vP = Math.PI / 180, pP = 180 / Math.PI, mf = 18, mP = 0.96422, yP = 1, gP = 0.82521, xP = 4 / 29, bo = 6 / 29, bP = 3 * bo * bo, o3 = bo * bo * bo;
function wP(e) {
  if (e instanceof dn) return new dn(e.l, e.a, e.b, e.opacity);
  if (e instanceof Fn) return SP(e);
  e instanceof _t || (e = Jm(e));
  var t = ip(e.r), r = ip(e.g), n = ip(e.b), a = tp((0.2225045 * t + 0.7168786 * r + 0.0606169 * n) / yP), l, u;
  return t === r && r === n ? l = u = a : (l = tp((0.4360747 * t + 0.3850649 * r + 0.1430804 * n) / mP), u = tp((0.0139322 * t + 0.0971045 * r + 0.7141733 * n) / gP)), new dn(116 * a - 16, 500 * (l - a), 200 * (a - u), e.opacity);
}
function l3(e, t, r, n) {
  return arguments.length === 1 ? wP(e) : new dn(e, t, r, n ?? 1);
}
function dn(e, t, r, n) {
  this.l = +e, this.a = +t, this.b = +r, this.opacity = +n;
}
Uo(dn, l3, Bu(Ni, {
  brighter(e) {
    return new dn(this.l + mf * (e ?? 1), this.a, this.b, this.opacity);
  },
  darker(e) {
    return new dn(this.l - mf * (e ?? 1), this.a, this.b, this.opacity);
  },
  rgb() {
    var e = (this.l + 16) / 116, t = isNaN(this.a) ? e : e + this.a / 500, r = isNaN(this.b) ? e : e - this.b / 200;
    return t = mP * rp(t), e = yP * rp(e), r = gP * rp(r), new _t(
      np(3.1338561 * t - 1.6168667 * e - 0.4906146 * r),
      np(-0.9787684 * t + 1.9161415 * e + 0.033454 * r),
      np(0.0719453 * t - 0.2289914 * e + 1.4052427 * r),
      this.opacity
    );
  }
}));
function tp(e) {
  return e > o3 ? Math.pow(e, 1 / 3) : e / bP + xP;
}
function rp(e) {
  return e > bo ? e * e * e : bP * (e - xP);
}
function np(e) {
  return 255 * (e <= 31308e-7 ? 12.92 * e : 1.055 * Math.pow(e, 1 / 2.4) - 0.055);
}
function ip(e) {
  return (e /= 255) <= 0.04045 ? e / 12.92 : Math.pow((e + 0.055) / 1.055, 2.4);
}
function u3(e) {
  if (e instanceof Fn) return new Fn(e.h, e.c, e.l, e.opacity);
  if (e instanceof dn || (e = wP(e)), e.a === 0 && e.b === 0) return new Fn(NaN, 0 < e.l && e.l < 100 ? 0 : NaN, e.l, e.opacity);
  var t = Math.atan2(e.b, e.a) * pP;
  return new Fn(t < 0 ? t + 360 : t, Math.sqrt(e.a * e.a + e.b * e.b), e.l, e.opacity);
}
function s3(e, t, r, n) {
  return arguments.length === 1 ? u3(e) : new Fn(e, t, r, n ?? 1);
}
function Fn(e, t, r, n) {
  this.h = +e, this.c = +t, this.l = +r, this.opacity = +n;
}
function SP(e) {
  if (isNaN(e.h)) return new dn(e.l, 0, 0, e.opacity);
  var t = e.h * vP;
  return new dn(e.l, Math.cos(t) * e.c, Math.sin(t) * e.c, e.opacity);
}
Uo(Fn, s3, Bu(Ni, {
  brighter(e) {
    return new Fn(this.h, this.c, this.l + mf * (e ?? 1), this.opacity);
  },
  darker(e) {
    return new Fn(this.h, this.c, this.l - mf * (e ?? 1), this.opacity);
  },
  rgb() {
    return SP(this).rgb();
  }
}));
var kP = -0.14861, ey = 1.78277, ty = -0.29227, Od = -0.90649, Su = 1.97294, yw = Su * Od, gw = Su * ey, xw = ey * ty - Od * kP;
function c3(e) {
  if (e instanceof ya) return new ya(e.h, e.s, e.l, e.opacity);
  e instanceof _t || (e = Jm(e));
  var t = e.r / 255, r = e.g / 255, n = e.b / 255, a = (xw * n + yw * t - gw * r) / (xw + yw - gw), l = n - a, u = (Su * (r - a) - ty * l) / Od, s = Math.sqrt(u * u + l * l) / (Su * a * (1 - a)), f = s ? Math.atan2(u, l) * pP - 120 : NaN;
  return new ya(f < 0 ? f + 360 : f, s, a, e.opacity);
}
function Fp(e, t, r, n) {
  return arguments.length === 1 ? c3(e) : new ya(e, t, r, n ?? 1);
}
function ya(e, t, r, n) {
  this.h = +e, this.s = +t, this.l = +r, this.opacity = +n;
}
Uo(ya, Fp, Bu(Ni, {
  brighter(e) {
    return e = e == null ? Oo : Math.pow(Oo, e), new ya(this.h, this.s, this.l * e, this.opacity);
  },
  darker(e) {
    return e = e == null ? Pa : Math.pow(Pa, e), new ya(this.h, this.s, this.l * e, this.opacity);
  },
  rgb() {
    var e = isNaN(this.h) ? 0 : (this.h + 120) * vP, t = +this.l, r = isNaN(this.s) ? 0 : this.s * t * (1 - t), n = Math.cos(e), a = Math.sin(e);
    return new _t(
      255 * (t + r * (kP * n + ey * a)),
      255 * (t + r * (ty * n + Od * a)),
      255 * (t + r * (Su * n)),
      this.opacity
    );
  }
}));
var Ed = (e) => () => e;
function AP(e, t) {
  return function(r) {
    return e + r * t;
  };
}
function f3(e, t, r) {
  return e = Math.pow(e, r), t = Math.pow(t, r) - e, r = 1 / r, function(n) {
    return Math.pow(e + n * t, r);
  };
}
function d3(e, t) {
  var r = t - e;
  return r ? AP(e, r > 180 || r < -180 ? r - 360 * Math.round(r / 360) : r) : Ed(isNaN(e) ? t : e);
}
function h3(e) {
  return (e = +e) == 1 ? wo : function(t, r) {
    return r - t ? f3(t, r, e) : Ed(isNaN(t) ? r : t);
  };
}
function wo(e, t) {
  var r = t - e;
  return r ? AP(e, r) : Ed(isNaN(e) ? t : e);
}
var bw = (function e(t) {
  var r = h3(t);
  function n(a, l) {
    var u = r((a = zp(a)).r, (l = zp(l)).r), s = r(a.g, l.g), f = r(a.b, l.b), d = wo(a.opacity, l.opacity);
    return function(v) {
      return a.r = u(v), a.g = s(v), a.b = f(v), a.opacity = d(v), a + "";
    };
  }
  return n.gamma = e, n;
})(1);
function v3(e, t) {
  t || (t = []);
  var r = e ? Math.min(t.length, e.length) : 0, n = t.slice(), a;
  return function(l) {
    for (a = 0; a < r; ++a) n[a] = e[a] * (1 - l) + t[a] * l;
    return n;
  };
}
function p3(e) {
  return ArrayBuffer.isView(e) && !(e instanceof DataView);
}
function m3(e, t) {
  var r = t ? t.length : 0, n = e ? Math.min(r, e.length) : 0, a = new Array(n), l = new Array(r), u;
  for (u = 0; u < n; ++u) a[u] = Ko(e[u], t[u]);
  for (; u < r; ++u) l[u] = t[u];
  return function(s) {
    for (u = 0; u < n; ++u) l[u] = a[u](s);
    return l;
  };
}
function y3(e, t) {
  var r = /* @__PURE__ */ new Date();
  return e = +e, t = +t, function(n) {
    return r.setTime(e * (1 - n) + t * n), r;
  };
}
function yf(e, t) {
  return e = +e, t = +t, function(r) {
    return e * (1 - r) + t * r;
  };
}
function g3(e, t) {
  var r = {}, n = {}, a;
  (e === null || typeof e != "object") && (e = {}), (t === null || typeof t != "object") && (t = {});
  for (a in t)
    a in e ? r[a] = Ko(e[a], t[a]) : n[a] = t[a];
  return function(l) {
    for (a in r) n[a] = r[a](l);
    return n;
  };
}
var Bp = /[-+]?(?:\d+\.?\d*|\.?\d+)(?:[eE][-+]?\d+)?/g, ap = new RegExp(Bp.source, "g");
function x3(e) {
  return function() {
    return e;
  };
}
function b3(e) {
  return function(t) {
    return e(t) + "";
  };
}
function w3(e, t) {
  var r = Bp.lastIndex = ap.lastIndex = 0, n, a, l, u = -1, s = [], f = [];
  for (e = e + "", t = t + ""; (n = Bp.exec(e)) && (a = ap.exec(t)); )
    (l = a.index) > r && (l = t.slice(r, l), s[u] ? s[u] += l : s[++u] = l), (n = n[0]) === (a = a[0]) ? s[u] ? s[u] += a : s[++u] = a : (s[++u] = null, f.push({ i: u, x: yf(n, a) })), r = ap.lastIndex;
  return r < t.length && (l = t.slice(r), s[u] ? s[u] += l : s[++u] = l), s.length < 2 ? f[0] ? b3(f[0].x) : x3(t) : (t = f.length, function(d) {
    for (var v = 0, p; v < t; ++v) s[(p = f[v]).i] = p.x(d);
    return s.join("");
  });
}
function Ko(e, t) {
  var r = typeof t, n;
  return t == null || r === "boolean" ? Ed(t) : (r === "number" ? yf : r === "string" ? (n = wu(t)) ? (t = n, bw) : w3 : t instanceof wu ? bw : t instanceof Date ? y3 : p3(t) ? v3 : Array.isArray(t) ? m3 : typeof t.valueOf != "function" && typeof t.toString != "function" || isNaN(t) ? g3 : yf)(e, t);
}
function ry(e, t) {
  return e = +e, t = +t, function(r) {
    return Math.round(e * (1 - r) + t * r);
  };
}
var S3 = 1e-12;
function ww(e) {
  return ((e = Math.exp(e)) + 1 / e) / 2;
}
function k3(e) {
  return ((e = Math.exp(e)) - 1 / e) / 2;
}
function A3(e) {
  return ((e = Math.exp(2 * e)) - 1) / (e + 1);
}
(function e(t, r, n) {
  function a(l, u) {
    var s = l[0], f = l[1], d = l[2], v = u[0], p = u[1], y = u[2], b = v - s, k = p - f, S = b * b + k * k, w, _;
    if (S < S3)
      _ = Math.log(y / d) / t, w = function(T) {
        return [
          s + T * b,
          f + T * k,
          d * Math.exp(t * T * _)
        ];
      };
    else {
      var O = Math.sqrt(S), E = (y * y - d * d + n * S) / (2 * d * r * O), P = (y * y - d * d - n * S) / (2 * y * r * O), I = Math.log(Math.sqrt(E * E + 1) - E), C = Math.log(Math.sqrt(P * P + 1) - P);
      _ = (C - I) / t, w = function(T) {
        var $ = T * _, B = ww(I), F = d / (r * O) * (B * A3(t * $ + I) - k3(I));
        return [
          s + F * b,
          f + F * k,
          d * B / ww(t * $ + I)
        ];
      };
    }
    return w.duration = Math.abs(_) * 1e3 * t / Math.SQRT2, w;
  }
  return a.rho = function(l) {
    var u = Math.max(1e-3, +l), s = u * u, f = s * s;
    return e(u, s, f);
  }, a;
})(Math.SQRT2, 2, 4);
function _P(e) {
  return (function t(r) {
    r = +r;
    function n(a, l) {
      var u = e((a = Fp(a)).h, (l = Fp(l)).h), s = wo(a.s, l.s), f = wo(a.l, l.l), d = wo(a.opacity, l.opacity);
      return function(v) {
        return a.h = u(v), a.s = s(v), a.l = f(Math.pow(v, r)), a.opacity = d(v), a + "";
      };
    }
    return n.gamma = t, n;
  })(1);
}
_P(d3);
_P(wo);
function _3(e, t) {
  t === void 0 && (t = e, e = Ko);
  for (var r = 0, n = t.length - 1, a = t[0], l = new Array(n < 0 ? 0 : n); r < n; ) l[r] = e(a, a = t[++r]);
  return function(u) {
    var s = Math.max(0, Math.min(n - 1, Math.floor(u *= n)));
    return l[s](u - s);
  };
}
function P3(e) {
  return Math.abs(e = Math.round(e)) >= 1e21 ? e.toLocaleString("en").replace(/,/g, "") : e.toString(10);
}
function gf(e, t) {
  if (!isFinite(e) || e === 0) return null;
  var r = (e = t ? e.toExponential(t - 1) : e.toExponential()).indexOf("e"), n = e.slice(0, r);
  return [
    n.length > 1 ? n[0] + n.slice(2) : n,
    +e.slice(r + 1)
  ];
}
function Eo(e) {
  return e = gf(Math.abs(e)), e ? e[1] : NaN;
}
function O3(e, t) {
  return function(r, n) {
    for (var a = r.length, l = [], u = 0, s = e[0], f = 0; a > 0 && s > 0 && (f + s + 1 > n && (s = Math.max(1, n - f)), l.push(r.substring(a -= s, a + s)), !((f += s + 1) > n)); )
      s = e[u = (u + 1) % e.length];
    return l.reverse().join(t);
  };
}
function E3(e) {
  return function(t) {
    return t.replace(/[0-9]/g, function(r) {
      return e[+r];
    });
  };
}
var C3 = /^(?:(.)?([<>=^]))?([+\-( ])?([$#])?(0)?(\d+)?(,)?(\.\d+)?(~)?([a-z%])?$/i;
function ku(e) {
  if (!(t = C3.exec(e))) throw new Error("invalid format: " + e);
  var t;
  return new ny({
    fill: t[1],
    align: t[2],
    sign: t[3],
    symbol: t[4],
    zero: t[5],
    width: t[6],
    comma: t[7],
    precision: t[8] && t[8].slice(1),
    trim: t[9],
    type: t[10]
  });
}
ku.prototype = ny.prototype;
function ny(e) {
  this.fill = e.fill === void 0 ? " " : e.fill + "", this.align = e.align === void 0 ? ">" : e.align + "", this.sign = e.sign === void 0 ? "-" : e.sign + "", this.symbol = e.symbol === void 0 ? "" : e.symbol + "", this.zero = !!e.zero, this.width = e.width === void 0 ? void 0 : +e.width, this.comma = !!e.comma, this.precision = e.precision === void 0 ? void 0 : +e.precision, this.trim = !!e.trim, this.type = e.type === void 0 ? "" : e.type + "";
}
ny.prototype.toString = function() {
  return this.fill + this.align + this.sign + this.symbol + (this.zero ? "0" : "") + (this.width === void 0 ? "" : Math.max(1, this.width | 0)) + (this.comma ? "," : "") + (this.precision === void 0 ? "" : "." + Math.max(0, this.precision | 0)) + (this.trim ? "~" : "") + this.type;
};
function I3(e) {
  e: for (var t = e.length, r = 1, n = -1, a; r < t; ++r)
    switch (e[r]) {
      case ".":
        n = a = r;
        break;
      case "0":
        n === 0 && (n = r), a = r;
        break;
      default:
        if (!+e[r]) break e;
        n > 0 && (n = 0);
        break;
    }
  return n > 0 ? e.slice(0, n) + e.slice(a + 1) : e;
}
var xf;
function j3(e, t) {
  var r = gf(e, t);
  if (!r) return xf = void 0, e.toPrecision(t);
  var n = r[0], a = r[1], l = a - (xf = Math.max(-8, Math.min(8, Math.floor(a / 3))) * 3) + 1, u = n.length;
  return l === u ? n : l > u ? n + new Array(l - u + 1).join("0") : l > 0 ? n.slice(0, l) + "." + n.slice(l) : "0." + new Array(1 - l).join("0") + gf(e, Math.max(0, t + l - 1))[0];
}
function Sw(e, t) {
  var r = gf(e, t);
  if (!r) return e + "";
  var n = r[0], a = r[1];
  return a < 0 ? "0." + new Array(-a).join("0") + n : n.length > a + 1 ? n.slice(0, a + 1) + "." + n.slice(a + 1) : n + new Array(a - n.length + 2).join("0");
}
var kw = {
  "%": (e, t) => (e * 100).toFixed(t),
  b: (e) => Math.round(e).toString(2),
  c: (e) => e + "",
  d: P3,
  e: (e, t) => e.toExponential(t),
  f: (e, t) => e.toFixed(t),
  g: (e, t) => e.toPrecision(t),
  o: (e) => Math.round(e).toString(8),
  p: (e, t) => Sw(e * 100, t),
  r: Sw,
  s: j3,
  X: (e) => Math.round(e).toString(16).toUpperCase(),
  x: (e) => Math.round(e).toString(16)
};
function Aw(e) {
  return e;
}
var _w = Array.prototype.map, Pw = ["y", "z", "a", "f", "p", "n", "µ", "m", "", "k", "M", "G", "T", "P", "E", "Z", "Y"];
function T3(e) {
  var t = e.grouping === void 0 || e.thousands === void 0 ? Aw : O3(_w.call(e.grouping, Number), e.thousands + ""), r = e.currency === void 0 ? "" : e.currency[0] + "", n = e.currency === void 0 ? "" : e.currency[1] + "", a = e.decimal === void 0 ? "." : e.decimal + "", l = e.numerals === void 0 ? Aw : E3(_w.call(e.numerals, String)), u = e.percent === void 0 ? "%" : e.percent + "", s = e.minus === void 0 ? "−" : e.minus + "", f = e.nan === void 0 ? "NaN" : e.nan + "";
  function d(p, y) {
    p = ku(p);
    var b = p.fill, k = p.align, S = p.sign, w = p.symbol, _ = p.zero, O = p.width, E = p.comma, P = p.precision, I = p.trim, C = p.type;
    C === "n" ? (E = !0, C = "g") : kw[C] || (P === void 0 && (P = 12), I = !0, C = "g"), (_ || b === "0" && k === "=") && (_ = !0, b = "0", k = "=");
    var T = (y && y.prefix !== void 0 ? y.prefix : "") + (w === "$" ? r : w === "#" && /[boxX]/.test(C) ? "0" + C.toLowerCase() : ""), $ = (w === "$" ? n : /[%p]/.test(C) ? u : "") + (y && y.suffix !== void 0 ? y.suffix : ""), B = kw[C], F = /[defgprs%]/.test(C);
    P = P === void 0 ? 6 : /[gprs]/.test(C) ? Math.max(1, Math.min(21, P)) : Math.max(0, Math.min(20, P));
    function q(W) {
      var Q = T, V = $, le, se, oe;
      if (C === "c")
        V = B(W) + V, W = "";
      else {
        W = +W;
        var H = W < 0 || 1 / W < 0;
        if (W = isNaN(W) ? f : B(Math.abs(W), P), I && (W = I3(W)), H && +W == 0 && S !== "+" && (H = !1), Q = (H ? S === "(" ? S : s : S === "-" || S === "(" ? "" : S) + Q, V = (C === "s" && !isNaN(W) && xf !== void 0 ? Pw[8 + xf / 3] : "") + V + (H && S === "(" ? ")" : ""), F) {
          for (le = -1, se = W.length; ++le < se; )
            if (oe = W.charCodeAt(le), 48 > oe || oe > 57) {
              V = (oe === 46 ? a + W.slice(le + 1) : W.slice(le)) + V, W = W.slice(0, le);
              break;
            }
        }
      }
      E && !_ && (W = t(W, 1 / 0));
      var re = Q.length + W.length + V.length, G = re < O ? new Array(O - re + 1).join(b) : "";
      switch (E && _ && (W = t(G + W, G.length ? O - V.length : 1 / 0), G = ""), k) {
        case "<":
          W = Q + W + V + G;
          break;
        case "=":
          W = Q + G + W + V;
          break;
        case "^":
          W = G.slice(0, re = G.length >> 1) + Q + W + V + G.slice(re);
          break;
        default:
          W = G + Q + W + V;
          break;
      }
      return l(W);
    }
    return q.toString = function() {
      return p + "";
    }, q;
  }
  function v(p, y) {
    var b = Math.max(-8, Math.min(8, Math.floor(Eo(y) / 3))) * 3, k = Math.pow(10, -b), S = d((p = ku(p), p.type = "f", p), { suffix: Pw[8 + b / 3] });
    return function(w) {
      return S(k * w);
    };
  }
  return {
    format: d,
    formatPrefix: v
  };
}
var xc, iy, PP;
M3({
  thousands: ",",
  grouping: [3],
  currency: ["$", ""]
});
function M3(e) {
  return xc = T3(e), iy = xc.format, PP = xc.formatPrefix, xc;
}
function D3(e) {
  return Math.max(0, -Eo(Math.abs(e)));
}
function N3(e, t) {
  return Math.max(0, Math.max(-8, Math.min(8, Math.floor(Eo(t) / 3))) * 3 - Eo(Math.abs(e)));
}
function $3(e, t) {
  return e = Math.abs(e), t = Math.abs(t) - e, Math.max(0, Eo(t) - Eo(e)) + 1;
}
const op = /* @__PURE__ */ new Date(), lp = /* @__PURE__ */ new Date();
function bt(e, t, r, n) {
  function a(l) {
    return e(l = arguments.length === 0 ? /* @__PURE__ */ new Date() : /* @__PURE__ */ new Date(+l)), l;
  }
  return a.floor = (l) => (e(l = /* @__PURE__ */ new Date(+l)), l), a.ceil = (l) => (e(l = new Date(l - 1)), t(l, 1), e(l), l), a.round = (l) => {
    const u = a(l), s = a.ceil(l);
    return l - u < s - l ? u : s;
  }, a.offset = (l, u) => (t(l = /* @__PURE__ */ new Date(+l), u == null ? 1 : Math.floor(u)), l), a.range = (l, u, s) => {
    const f = [];
    if (l = a.ceil(l), s = s == null ? 1 : Math.floor(s), !(l < u) || !(s > 0)) return f;
    let d;
    do
      f.push(d = /* @__PURE__ */ new Date(+l)), t(l, s), e(l);
    while (d < l && l < u);
    return f;
  }, a.filter = (l) => bt((u) => {
    if (u >= u) for (; e(u), !l(u); ) u.setTime(u - 1);
  }, (u, s) => {
    if (u >= u)
      if (s < 0) for (; ++s <= 0; )
        for (; t(u, -1), !l(u); )
          ;
      else for (; --s >= 0; )
        for (; t(u, 1), !l(u); )
          ;
  }), r && (a.count = (l, u) => (op.setTime(+l), lp.setTime(+u), e(op), e(lp), Math.floor(r(op, lp))), a.every = (l) => (l = Math.floor(l), !isFinite(l) || !(l > 0) ? null : l > 1 ? a.filter(n ? (u) => n(u) % l === 0 : (u) => a.count(0, u) % l === 0) : a)), a;
}
const bf = bt(() => {
}, (e, t) => {
  e.setTime(+e + t);
}, (e, t) => t - e);
bf.every = (e) => (e = Math.floor(e), !isFinite(e) || !(e > 0) ? null : e > 1 ? bt((t) => {
  t.setTime(Math.floor(t / e) * e);
}, (t, r) => {
  t.setTime(+t + r * e);
}, (t, r) => (r - t) / e) : bf);
bf.range;
const Bn = 1e3, Ar = Bn * 60, Wn = Ar * 60, Vn = Wn * 24, ay = Vn * 7, Ow = Vn * 30, up = Vn * 365, da = bt((e) => {
  e.setTime(e - e.getMilliseconds());
}, (e, t) => {
  e.setTime(+e + t * Bn);
}, (e, t) => (t - e) / Bn, (e) => e.getUTCSeconds());
da.range;
const oy = bt((e) => {
  e.setTime(e - e.getMilliseconds() - e.getSeconds() * Bn);
}, (e, t) => {
  e.setTime(+e + t * Ar);
}, (e, t) => (t - e) / Ar, (e) => e.getMinutes());
oy.range;
const ly = bt((e) => {
  e.setUTCSeconds(0, 0);
}, (e, t) => {
  e.setTime(+e + t * Ar);
}, (e, t) => (t - e) / Ar, (e) => e.getUTCMinutes());
ly.range;
const uy = bt((e) => {
  e.setTime(e - e.getMilliseconds() - e.getSeconds() * Bn - e.getMinutes() * Ar);
}, (e, t) => {
  e.setTime(+e + t * Wn);
}, (e, t) => (t - e) / Wn, (e) => e.getHours());
uy.range;
const sy = bt((e) => {
  e.setUTCMinutes(0, 0, 0);
}, (e, t) => {
  e.setTime(+e + t * Wn);
}, (e, t) => (t - e) / Wn, (e) => e.getUTCHours());
sy.range;
const Wu = bt(
  (e) => e.setHours(0, 0, 0, 0),
  (e, t) => e.setDate(e.getDate() + t),
  (e, t) => (t - e - (t.getTimezoneOffset() - e.getTimezoneOffset()) * Ar) / Vn,
  (e) => e.getDate() - 1
);
Wu.range;
const Cd = bt((e) => {
  e.setUTCHours(0, 0, 0, 0);
}, (e, t) => {
  e.setUTCDate(e.getUTCDate() + t);
}, (e, t) => (t - e) / Vn, (e) => e.getUTCDate() - 1);
Cd.range;
const OP = bt((e) => {
  e.setUTCHours(0, 0, 0, 0);
}, (e, t) => {
  e.setUTCDate(e.getUTCDate() + t);
}, (e, t) => (t - e) / Vn, (e) => Math.floor(e / Vn));
OP.range;
function Ia(e) {
  return bt((t) => {
    t.setDate(t.getDate() - (t.getDay() + 7 - e) % 7), t.setHours(0, 0, 0, 0);
  }, (t, r) => {
    t.setDate(t.getDate() + r * 7);
  }, (t, r) => (r - t - (r.getTimezoneOffset() - t.getTimezoneOffset()) * Ar) / ay);
}
const Id = Ia(0), wf = Ia(1), R3 = Ia(2), L3 = Ia(3), Co = Ia(4), z3 = Ia(5), F3 = Ia(6);
Id.range;
wf.range;
R3.range;
L3.range;
Co.range;
z3.range;
F3.range;
function ja(e) {
  return bt((t) => {
    t.setUTCDate(t.getUTCDate() - (t.getUTCDay() + 7 - e) % 7), t.setUTCHours(0, 0, 0, 0);
  }, (t, r) => {
    t.setUTCDate(t.getUTCDate() + r * 7);
  }, (t, r) => (r - t) / ay);
}
const jd = ja(0), Sf = ja(1), B3 = ja(2), W3 = ja(3), Io = ja(4), U3 = ja(5), K3 = ja(6);
jd.range;
Sf.range;
B3.range;
W3.range;
Io.range;
U3.range;
K3.range;
const cy = bt((e) => {
  e.setDate(1), e.setHours(0, 0, 0, 0);
}, (e, t) => {
  e.setMonth(e.getMonth() + t);
}, (e, t) => t.getMonth() - e.getMonth() + (t.getFullYear() - e.getFullYear()) * 12, (e) => e.getMonth());
cy.range;
const fy = bt((e) => {
  e.setUTCDate(1), e.setUTCHours(0, 0, 0, 0);
}, (e, t) => {
  e.setUTCMonth(e.getUTCMonth() + t);
}, (e, t) => t.getUTCMonth() - e.getUTCMonth() + (t.getUTCFullYear() - e.getUTCFullYear()) * 12, (e) => e.getUTCMonth());
fy.range;
const Yn = bt((e) => {
  e.setMonth(0, 1), e.setHours(0, 0, 0, 0);
}, (e, t) => {
  e.setFullYear(e.getFullYear() + t);
}, (e, t) => t.getFullYear() - e.getFullYear(), (e) => e.getFullYear());
Yn.every = (e) => !isFinite(e = Math.floor(e)) || !(e > 0) ? null : bt((t) => {
  t.setFullYear(Math.floor(t.getFullYear() / e) * e), t.setMonth(0, 1), t.setHours(0, 0, 0, 0);
}, (t, r) => {
  t.setFullYear(t.getFullYear() + r * e);
});
Yn.range;
const Gn = bt((e) => {
  e.setUTCMonth(0, 1), e.setUTCHours(0, 0, 0, 0);
}, (e, t) => {
  e.setUTCFullYear(e.getUTCFullYear() + t);
}, (e, t) => t.getUTCFullYear() - e.getUTCFullYear(), (e) => e.getUTCFullYear());
Gn.every = (e) => !isFinite(e = Math.floor(e)) || !(e > 0) ? null : bt((t) => {
  t.setUTCFullYear(Math.floor(t.getUTCFullYear() / e) * e), t.setUTCMonth(0, 1), t.setUTCHours(0, 0, 0, 0);
}, (t, r) => {
  t.setUTCFullYear(t.getUTCFullYear() + r * e);
});
Gn.range;
function EP(e, t, r, n, a, l) {
  const u = [
    [da, 1, Bn],
    [da, 5, 5 * Bn],
    [da, 15, 15 * Bn],
    [da, 30, 30 * Bn],
    [l, 1, Ar],
    [l, 5, 5 * Ar],
    [l, 15, 15 * Ar],
    [l, 30, 30 * Ar],
    [a, 1, Wn],
    [a, 3, 3 * Wn],
    [a, 6, 6 * Wn],
    [a, 12, 12 * Wn],
    [n, 1, Vn],
    [n, 2, 2 * Vn],
    [r, 1, ay],
    [t, 1, Ow],
    [t, 3, 3 * Ow],
    [e, 1, up]
  ];
  function s(d, v, p) {
    const y = v < d;
    y && ([d, v] = [v, d]);
    const b = p && typeof p.range == "function" ? p : f(d, v, p), k = b ? b.range(d, +v + 1) : [];
    return y ? k.reverse() : k;
  }
  function f(d, v, p) {
    const y = Math.abs(v - d) / p, b = Qm(([, , w]) => w).right(u, y);
    if (b === u.length) return e.every(Lp(d / up, v / up, p));
    if (b === 0) return bf.every(Math.max(Lp(d, v, p), 1));
    const [k, S] = u[y / u[b - 1][2] < u[b][2] / y ? b - 1 : b];
    return k.every(S);
  }
  return [s, f];
}
const [H3, V3] = EP(Gn, fy, jd, OP, sy, ly), [Y3, G3] = EP(Yn, cy, Id, Wu, uy, oy);
function sp(e) {
  if (0 <= e.y && e.y < 100) {
    var t = new Date(-1, e.m, e.d, e.H, e.M, e.S, e.L);
    return t.setFullYear(e.y), t;
  }
  return new Date(e.y, e.m, e.d, e.H, e.M, e.S, e.L);
}
function cp(e) {
  if (0 <= e.y && e.y < 100) {
    var t = new Date(Date.UTC(-1, e.m, e.d, e.H, e.M, e.S, e.L));
    return t.setUTCFullYear(e.y), t;
  }
  return new Date(Date.UTC(e.y, e.m, e.d, e.H, e.M, e.S, e.L));
}
function ql(e, t, r) {
  return { y: e, m: t, d: r, H: 0, M: 0, S: 0, L: 0 };
}
function q3(e) {
  var t = e.dateTime, r = e.date, n = e.time, a = e.periods, l = e.days, u = e.shortDays, s = e.months, f = e.shortMonths, d = Xl(a), v = Zl(a), p = Xl(l), y = Zl(l), b = Xl(u), k = Zl(u), S = Xl(s), w = Zl(s), _ = Xl(f), O = Zl(f), E = {
    a: oe,
    A: H,
    b: re,
    B: G,
    c: null,
    d: Mw,
    e: Mw,
    f: gz,
    g: Ez,
    G: Iz,
    H: pz,
    I: mz,
    j: yz,
    L: CP,
    m: xz,
    M: bz,
    p: M,
    q: K,
    Q: $w,
    s: Rw,
    S: wz,
    u: Sz,
    U: kz,
    V: Az,
    w: _z,
    W: Pz,
    x: null,
    X: null,
    y: Oz,
    Y: Cz,
    Z: jz,
    "%": Nw
  }, P = {
    a: ae,
    A: ie,
    b: ve,
    B: xe,
    c: null,
    d: Dw,
    e: Dw,
    f: Nz,
    g: Hz,
    G: Yz,
    H: Tz,
    I: Mz,
    j: Dz,
    L: jP,
    m: $z,
    M: Rz,
    p: ke,
    q: Pe,
    Q: $w,
    s: Rw,
    S: Lz,
    u: zz,
    U: Fz,
    V: Bz,
    w: Wz,
    W: Uz,
    x: null,
    X: null,
    y: Kz,
    Y: Vz,
    Z: Gz,
    "%": Nw
  }, I = {
    a: F,
    A: q,
    b: W,
    B: Q,
    c: V,
    d: jw,
    e: jw,
    f: fz,
    g: Iw,
    G: Cw,
    H: Tw,
    I: Tw,
    j: lz,
    L: cz,
    m: oz,
    M: uz,
    p: B,
    q: az,
    Q: hz,
    s: vz,
    S: sz,
    u: ez,
    U: tz,
    V: rz,
    w: J3,
    W: nz,
    x: le,
    X: se,
    y: Iw,
    Y: Cw,
    Z: iz,
    "%": dz
  };
  E.x = C(r, E), E.X = C(n, E), E.c = C(t, E), P.x = C(r, P), P.X = C(n, P), P.c = C(t, P);
  function C(Y, pe) {
    return function(Oe) {
      var J = [], Fe = -1, Ie = 0, rt = Y.length, Ge, Ke, _n;
      for (Oe instanceof Date || (Oe = /* @__PURE__ */ new Date(+Oe)); ++Fe < rt; )
        Y.charCodeAt(Fe) === 37 && (J.push(Y.slice(Ie, Fe)), (Ke = Ew[Ge = Y.charAt(++Fe)]) != null ? Ge = Y.charAt(++Fe) : Ke = Ge === "e" ? " " : "0", (_n = pe[Ge]) && (Ge = _n(Oe, Ke)), J.push(Ge), Ie = Fe + 1);
      return J.push(Y.slice(Ie, Fe)), J.join("");
    };
  }
  function T(Y, pe) {
    return function(Oe) {
      var J = ql(1900, void 0, 1), Fe = $(J, Y, Oe += "", 0), Ie, rt;
      if (Fe != Oe.length) return null;
      if ("Q" in J) return new Date(J.Q);
      if ("s" in J) return new Date(J.s * 1e3 + ("L" in J ? J.L : 0));
      if (pe && !("Z" in J) && (J.Z = 0), "p" in J && (J.H = J.H % 12 + J.p * 12), J.m === void 0 && (J.m = "q" in J ? J.q : 0), "V" in J) {
        if (J.V < 1 || J.V > 53) return null;
        "w" in J || (J.w = 1), "Z" in J ? (Ie = cp(ql(J.y, 0, 1)), rt = Ie.getUTCDay(), Ie = rt > 4 || rt === 0 ? Sf.ceil(Ie) : Sf(Ie), Ie = Cd.offset(Ie, (J.V - 1) * 7), J.y = Ie.getUTCFullYear(), J.m = Ie.getUTCMonth(), J.d = Ie.getUTCDate() + (J.w + 6) % 7) : (Ie = sp(ql(J.y, 0, 1)), rt = Ie.getDay(), Ie = rt > 4 || rt === 0 ? wf.ceil(Ie) : wf(Ie), Ie = Wu.offset(Ie, (J.V - 1) * 7), J.y = Ie.getFullYear(), J.m = Ie.getMonth(), J.d = Ie.getDate() + (J.w + 6) % 7);
      } else ("W" in J || "U" in J) && ("w" in J || (J.w = "u" in J ? J.u % 7 : "W" in J ? 1 : 0), rt = "Z" in J ? cp(ql(J.y, 0, 1)).getUTCDay() : sp(ql(J.y, 0, 1)).getDay(), J.m = 0, J.d = "W" in J ? (J.w + 6) % 7 + J.W * 7 - (rt + 5) % 7 : J.w + J.U * 7 - (rt + 6) % 7);
      return "Z" in J ? (J.H += J.Z / 100 | 0, J.M += J.Z % 100, cp(J)) : sp(J);
    };
  }
  function $(Y, pe, Oe, J) {
    for (var Fe = 0, Ie = pe.length, rt = Oe.length, Ge, Ke; Fe < Ie; ) {
      if (J >= rt) return -1;
      if (Ge = pe.charCodeAt(Fe++), Ge === 37) {
        if (Ge = pe.charAt(Fe++), Ke = I[Ge in Ew ? pe.charAt(Fe++) : Ge], !Ke || (J = Ke(Y, Oe, J)) < 0) return -1;
      } else if (Ge != Oe.charCodeAt(J++))
        return -1;
    }
    return J;
  }
  function B(Y, pe, Oe) {
    var J = d.exec(pe.slice(Oe));
    return J ? (Y.p = v.get(J[0].toLowerCase()), Oe + J[0].length) : -1;
  }
  function F(Y, pe, Oe) {
    var J = b.exec(pe.slice(Oe));
    return J ? (Y.w = k.get(J[0].toLowerCase()), Oe + J[0].length) : -1;
  }
  function q(Y, pe, Oe) {
    var J = p.exec(pe.slice(Oe));
    return J ? (Y.w = y.get(J[0].toLowerCase()), Oe + J[0].length) : -1;
  }
  function W(Y, pe, Oe) {
    var J = _.exec(pe.slice(Oe));
    return J ? (Y.m = O.get(J[0].toLowerCase()), Oe + J[0].length) : -1;
  }
  function Q(Y, pe, Oe) {
    var J = S.exec(pe.slice(Oe));
    return J ? (Y.m = w.get(J[0].toLowerCase()), Oe + J[0].length) : -1;
  }
  function V(Y, pe, Oe) {
    return $(Y, t, pe, Oe);
  }
  function le(Y, pe, Oe) {
    return $(Y, r, pe, Oe);
  }
  function se(Y, pe, Oe) {
    return $(Y, n, pe, Oe);
  }
  function oe(Y) {
    return u[Y.getDay()];
  }
  function H(Y) {
    return l[Y.getDay()];
  }
  function re(Y) {
    return f[Y.getMonth()];
  }
  function G(Y) {
    return s[Y.getMonth()];
  }
  function M(Y) {
    return a[+(Y.getHours() >= 12)];
  }
  function K(Y) {
    return 1 + ~~(Y.getMonth() / 3);
  }
  function ae(Y) {
    return u[Y.getUTCDay()];
  }
  function ie(Y) {
    return l[Y.getUTCDay()];
  }
  function ve(Y) {
    return f[Y.getUTCMonth()];
  }
  function xe(Y) {
    return s[Y.getUTCMonth()];
  }
  function ke(Y) {
    return a[+(Y.getUTCHours() >= 12)];
  }
  function Pe(Y) {
    return 1 + ~~(Y.getUTCMonth() / 3);
  }
  return {
    format: function(Y) {
      var pe = C(Y += "", E);
      return pe.toString = function() {
        return Y;
      }, pe;
    },
    parse: function(Y) {
      var pe = T(Y += "", !1);
      return pe.toString = function() {
        return Y;
      }, pe;
    },
    utcFormat: function(Y) {
      var pe = C(Y += "", P);
      return pe.toString = function() {
        return Y;
      }, pe;
    },
    utcParse: function(Y) {
      var pe = T(Y += "", !0);
      return pe.toString = function() {
        return Y;
      }, pe;
    }
  };
}
var Ew = { "-": "", _: " ", 0: "0" }, Ct = /^\s*\d+/, X3 = /^%/, Z3 = /[\\^$*+?|[\]().{}]/g;
function Ne(e, t, r) {
  var n = e < 0 ? "-" : "", a = (n ? -e : e) + "", l = a.length;
  return n + (l < r ? new Array(r - l + 1).join(t) + a : a);
}
function Q3(e) {
  return e.replace(Z3, "\\$&");
}
function Xl(e) {
  return new RegExp("^(?:" + e.map(Q3).join("|") + ")", "i");
}
function Zl(e) {
  return new Map(e.map((t, r) => [t.toLowerCase(), r]));
}
function J3(e, t, r) {
  var n = Ct.exec(t.slice(r, r + 1));
  return n ? (e.w = +n[0], r + n[0].length) : -1;
}
function ez(e, t, r) {
  var n = Ct.exec(t.slice(r, r + 1));
  return n ? (e.u = +n[0], r + n[0].length) : -1;
}
function tz(e, t, r) {
  var n = Ct.exec(t.slice(r, r + 2));
  return n ? (e.U = +n[0], r + n[0].length) : -1;
}
function rz(e, t, r) {
  var n = Ct.exec(t.slice(r, r + 2));
  return n ? (e.V = +n[0], r + n[0].length) : -1;
}
function nz(e, t, r) {
  var n = Ct.exec(t.slice(r, r + 2));
  return n ? (e.W = +n[0], r + n[0].length) : -1;
}
function Cw(e, t, r) {
  var n = Ct.exec(t.slice(r, r + 4));
  return n ? (e.y = +n[0], r + n[0].length) : -1;
}
function Iw(e, t, r) {
  var n = Ct.exec(t.slice(r, r + 2));
  return n ? (e.y = +n[0] + (+n[0] > 68 ? 1900 : 2e3), r + n[0].length) : -1;
}
function iz(e, t, r) {
  var n = /^(Z)|([+-]\d\d)(?::?(\d\d))?/.exec(t.slice(r, r + 6));
  return n ? (e.Z = n[1] ? 0 : -(n[2] + (n[3] || "00")), r + n[0].length) : -1;
}
function az(e, t, r) {
  var n = Ct.exec(t.slice(r, r + 1));
  return n ? (e.q = n[0] * 3 - 3, r + n[0].length) : -1;
}
function oz(e, t, r) {
  var n = Ct.exec(t.slice(r, r + 2));
  return n ? (e.m = n[0] - 1, r + n[0].length) : -1;
}
function jw(e, t, r) {
  var n = Ct.exec(t.slice(r, r + 2));
  return n ? (e.d = +n[0], r + n[0].length) : -1;
}
function lz(e, t, r) {
  var n = Ct.exec(t.slice(r, r + 3));
  return n ? (e.m = 0, e.d = +n[0], r + n[0].length) : -1;
}
function Tw(e, t, r) {
  var n = Ct.exec(t.slice(r, r + 2));
  return n ? (e.H = +n[0], r + n[0].length) : -1;
}
function uz(e, t, r) {
  var n = Ct.exec(t.slice(r, r + 2));
  return n ? (e.M = +n[0], r + n[0].length) : -1;
}
function sz(e, t, r) {
  var n = Ct.exec(t.slice(r, r + 2));
  return n ? (e.S = +n[0], r + n[0].length) : -1;
}
function cz(e, t, r) {
  var n = Ct.exec(t.slice(r, r + 3));
  return n ? (e.L = +n[0], r + n[0].length) : -1;
}
function fz(e, t, r) {
  var n = Ct.exec(t.slice(r, r + 6));
  return n ? (e.L = Math.floor(n[0] / 1e3), r + n[0].length) : -1;
}
function dz(e, t, r) {
  var n = X3.exec(t.slice(r, r + 1));
  return n ? r + n[0].length : -1;
}
function hz(e, t, r) {
  var n = Ct.exec(t.slice(r));
  return n ? (e.Q = +n[0], r + n[0].length) : -1;
}
function vz(e, t, r) {
  var n = Ct.exec(t.slice(r));
  return n ? (e.s = +n[0], r + n[0].length) : -1;
}
function Mw(e, t) {
  return Ne(e.getDate(), t, 2);
}
function pz(e, t) {
  return Ne(e.getHours(), t, 2);
}
function mz(e, t) {
  return Ne(e.getHours() % 12 || 12, t, 2);
}
function yz(e, t) {
  return Ne(1 + Wu.count(Yn(e), e), t, 3);
}
function CP(e, t) {
  return Ne(e.getMilliseconds(), t, 3);
}
function gz(e, t) {
  return CP(e, t) + "000";
}
function xz(e, t) {
  return Ne(e.getMonth() + 1, t, 2);
}
function bz(e, t) {
  return Ne(e.getMinutes(), t, 2);
}
function wz(e, t) {
  return Ne(e.getSeconds(), t, 2);
}
function Sz(e) {
  var t = e.getDay();
  return t === 0 ? 7 : t;
}
function kz(e, t) {
  return Ne(Id.count(Yn(e) - 1, e), t, 2);
}
function IP(e) {
  var t = e.getDay();
  return t >= 4 || t === 0 ? Co(e) : Co.ceil(e);
}
function Az(e, t) {
  return e = IP(e), Ne(Co.count(Yn(e), e) + (Yn(e).getDay() === 4), t, 2);
}
function _z(e) {
  return e.getDay();
}
function Pz(e, t) {
  return Ne(wf.count(Yn(e) - 1, e), t, 2);
}
function Oz(e, t) {
  return Ne(e.getFullYear() % 100, t, 2);
}
function Ez(e, t) {
  return e = IP(e), Ne(e.getFullYear() % 100, t, 2);
}
function Cz(e, t) {
  return Ne(e.getFullYear() % 1e4, t, 4);
}
function Iz(e, t) {
  var r = e.getDay();
  return e = r >= 4 || r === 0 ? Co(e) : Co.ceil(e), Ne(e.getFullYear() % 1e4, t, 4);
}
function jz(e) {
  var t = e.getTimezoneOffset();
  return (t > 0 ? "-" : (t *= -1, "+")) + Ne(t / 60 | 0, "0", 2) + Ne(t % 60, "0", 2);
}
function Dw(e, t) {
  return Ne(e.getUTCDate(), t, 2);
}
function Tz(e, t) {
  return Ne(e.getUTCHours(), t, 2);
}
function Mz(e, t) {
  return Ne(e.getUTCHours() % 12 || 12, t, 2);
}
function Dz(e, t) {
  return Ne(1 + Cd.count(Gn(e), e), t, 3);
}
function jP(e, t) {
  return Ne(e.getUTCMilliseconds(), t, 3);
}
function Nz(e, t) {
  return jP(e, t) + "000";
}
function $z(e, t) {
  return Ne(e.getUTCMonth() + 1, t, 2);
}
function Rz(e, t) {
  return Ne(e.getUTCMinutes(), t, 2);
}
function Lz(e, t) {
  return Ne(e.getUTCSeconds(), t, 2);
}
function zz(e) {
  var t = e.getUTCDay();
  return t === 0 ? 7 : t;
}
function Fz(e, t) {
  return Ne(jd.count(Gn(e) - 1, e), t, 2);
}
function TP(e) {
  var t = e.getUTCDay();
  return t >= 4 || t === 0 ? Io(e) : Io.ceil(e);
}
function Bz(e, t) {
  return e = TP(e), Ne(Io.count(Gn(e), e) + (Gn(e).getUTCDay() === 4), t, 2);
}
function Wz(e) {
  return e.getUTCDay();
}
function Uz(e, t) {
  return Ne(Sf.count(Gn(e) - 1, e), t, 2);
}
function Kz(e, t) {
  return Ne(e.getUTCFullYear() % 100, t, 2);
}
function Hz(e, t) {
  return e = TP(e), Ne(e.getUTCFullYear() % 100, t, 2);
}
function Vz(e, t) {
  return Ne(e.getUTCFullYear() % 1e4, t, 4);
}
function Yz(e, t) {
  var r = e.getUTCDay();
  return e = r >= 4 || r === 0 ? Io(e) : Io.ceil(e), Ne(e.getUTCFullYear() % 1e4, t, 4);
}
function Gz() {
  return "+0000";
}
function Nw() {
  return "%";
}
function $w(e) {
  return +e;
}
function Rw(e) {
  return Math.floor(+e / 1e3);
}
var oo, MP, dy, DP;
qz({
  dateTime: "%x, %X",
  date: "%-m/%-d/%Y",
  time: "%-I:%M:%S %p",
  periods: ["AM", "PM"],
  days: ["Sunday", "Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"],
  shortDays: ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"],
  months: ["January", "February", "March", "April", "May", "June", "July", "August", "September", "October", "November", "December"],
  shortMonths: ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"]
});
function qz(e) {
  return oo = q3(e), MP = oo.format, oo.parse, dy = oo.utcFormat, DP = oo.utcParse, oo;
}
var NP = "%Y-%m-%dT%H:%M:%S.%LZ";
function Xz(e) {
  return e.toISOString();
}
Date.prototype.toISOString || dy(NP);
function Zz(e) {
  var t = new Date(e);
  return isNaN(t) ? null : t;
}
+/* @__PURE__ */ new Date("2000-01-01T00:00:00.000Z") || DP(NP);
function Cr(e, t) {
  switch (arguments.length) {
    case 0:
      break;
    case 1:
      this.range(e);
      break;
    default:
      this.range(t).domain(e);
      break;
  }
  return this;
}
function qn(e, t) {
  switch (arguments.length) {
    case 0:
      break;
    case 1: {
      typeof e == "function" ? this.interpolator(e) : this.range(e);
      break;
    }
    default: {
      this.domain(e), typeof t == "function" ? this.interpolator(t) : this.range(t);
      break;
    }
  }
  return this;
}
const Wp = Symbol("implicit");
function hy() {
  var e = new aw(), t = [], r = [], n = Wp;
  function a(l) {
    let u = e.get(l);
    if (u === void 0) {
      if (n !== Wp) return n;
      e.set(l, u = t.push(l) - 1);
    }
    return r[u % r.length];
  }
  return a.domain = function(l) {
    if (!arguments.length) return t.slice();
    t = [], e = new aw();
    for (const u of l)
      e.has(u) || e.set(u, t.push(u) - 1);
    return a;
  }, a.range = function(l) {
    return arguments.length ? (r = Array.from(l), a) : r.slice();
  }, a.unknown = function(l) {
    return arguments.length ? (n = l, a) : n;
  }, a.copy = function() {
    return hy(t, r).unknown(n);
  }, Cr.apply(a, arguments), a;
}
function vy() {
  var e = hy().unknown(void 0), t = e.domain, r = e.range, n = 0, a = 1, l, u, s = !1, f = 0, d = 0, v = 0.5;
  delete e.unknown;
  function p() {
    var y = t().length, b = a < n, k = b ? a : n, S = b ? n : a;
    l = (S - k) / Math.max(1, y - f + d * 2), s && (l = Math.floor(l)), k += (S - k - l * (y - f)) * v, u = l * (1 - f), s && (k = Math.round(k), u = Math.round(u));
    var w = GL(y).map(function(_) {
      return k + l * _;
    });
    return r(b ? w.reverse() : w);
  }
  return e.domain = function(y) {
    return arguments.length ? (t(y), p()) : t();
  }, e.range = function(y) {
    return arguments.length ? ([n, a] = y, n = +n, a = +a, p()) : [n, a];
  }, e.rangeRound = function(y) {
    return [n, a] = y, n = +n, a = +a, s = !0, p();
  }, e.bandwidth = function() {
    return u;
  }, e.step = function() {
    return l;
  }, e.round = function(y) {
    return arguments.length ? (s = !!y, p()) : s;
  }, e.padding = function(y) {
    return arguments.length ? (f = Math.min(1, d = +y), p()) : f;
  }, e.paddingInner = function(y) {
    return arguments.length ? (f = Math.min(1, y), p()) : f;
  }, e.paddingOuter = function(y) {
    return arguments.length ? (d = +y, p()) : d;
  }, e.align = function(y) {
    return arguments.length ? (v = Math.max(0, Math.min(1, y)), p()) : v;
  }, e.copy = function() {
    return vy(t(), [n, a]).round(s).paddingInner(f).paddingOuter(d).align(v);
  }, Cr.apply(p(), arguments);
}
function $P(e) {
  var t = e.copy;
  return e.padding = e.paddingOuter, delete e.paddingInner, delete e.paddingOuter, e.copy = function() {
    return $P(t());
  }, e;
}
function Qz() {
  return $P(vy.apply(null, arguments).paddingInner(1));
}
function Jz(e) {
  return function() {
    return e;
  };
}
function kf(e) {
  return +e;
}
var Lw = [0, 1];
function Yt(e) {
  return e;
}
function Up(e, t) {
  return (t -= e = +e) ? function(r) {
    return (r - e) / t;
  } : Jz(isNaN(t) ? NaN : 0.5);
}
function eF(e, t) {
  var r;
  return e > t && (r = e, e = t, t = r), function(n) {
    return Math.max(e, Math.min(t, n));
  };
}
function tF(e, t, r) {
  var n = e[0], a = e[1], l = t[0], u = t[1];
  return a < n ? (n = Up(a, n), l = r(u, l)) : (n = Up(n, a), l = r(l, u)), function(s) {
    return l(n(s));
  };
}
function rF(e, t, r) {
  var n = Math.min(e.length, t.length) - 1, a = new Array(n), l = new Array(n), u = -1;
  for (e[n] < e[0] && (e = e.slice().reverse(), t = t.slice().reverse()); ++u < n; )
    a[u] = Up(e[u], e[u + 1]), l[u] = r(t[u], t[u + 1]);
  return function(s) {
    var f = Fu(e, s, 1, n) - 1;
    return l[f](a[f](s));
  };
}
function Uu(e, t) {
  return t.domain(e.domain()).range(e.range()).interpolate(e.interpolate()).clamp(e.clamp()).unknown(e.unknown());
}
function Td() {
  var e = Lw, t = Lw, r = Ko, n, a, l, u = Yt, s, f, d;
  function v() {
    var y = Math.min(e.length, t.length);
    return u !== Yt && (u = eF(e[0], e[y - 1])), s = y > 2 ? rF : tF, f = d = null, p;
  }
  function p(y) {
    return y == null || isNaN(y = +y) ? l : (f || (f = s(e.map(n), t, r)))(n(u(y)));
  }
  return p.invert = function(y) {
    return u(a((d || (d = s(t, e.map(n), yf)))(y)));
  }, p.domain = function(y) {
    return arguments.length ? (e = Array.from(y, kf), v()) : e.slice();
  }, p.range = function(y) {
    return arguments.length ? (t = Array.from(y), v()) : t.slice();
  }, p.rangeRound = function(y) {
    return t = Array.from(y), r = ry, v();
  }, p.clamp = function(y) {
    return arguments.length ? (u = y ? !0 : Yt, v()) : u !== Yt;
  }, p.interpolate = function(y) {
    return arguments.length ? (r = y, v()) : r;
  }, p.unknown = function(y) {
    return arguments.length ? (l = y, p) : l;
  }, function(y, b) {
    return n = y, a = b, v();
  };
}
function py() {
  return Td()(Yt, Yt);
}
function RP(e, t, r, n) {
  var a = Lp(e, t, r), l;
  switch (n = ku(n ?? ",f"), n.type) {
    case "s": {
      var u = Math.max(Math.abs(e), Math.abs(t));
      return n.precision == null && !isNaN(l = N3(a, u)) && (n.precision = l), PP(n, u);
    }
    case "":
    case "e":
    case "g":
    case "p":
    case "r": {
      n.precision == null && !isNaN(l = $3(a, Math.max(Math.abs(e), Math.abs(t)))) && (n.precision = l - (n.type === "e"));
      break;
    }
    case "f":
    case "%": {
      n.precision == null && !isNaN(l = D3(a)) && (n.precision = l - (n.type === "%") * 2);
      break;
    }
  }
  return iy(n);
}
function $i(e) {
  var t = e.domain;
  return e.ticks = function(r) {
    var n = t();
    return $p(n[0], n[n.length - 1], r ?? 10);
  }, e.tickFormat = function(r, n) {
    var a = t();
    return RP(a[0], a[a.length - 1], r ?? 10, n);
  }, e.nice = function(r) {
    r == null && (r = 10);
    var n = t(), a = 0, l = n.length - 1, u = n[a], s = n[l], f, d, v = 10;
    for (s < u && (d = u, u = s, s = d, d = a, a = l, l = d); v-- > 0; ) {
      if (d = Rp(u, s, r), d === f)
        return n[a] = u, n[l] = s, t(n);
      if (d > 0)
        u = Math.floor(u / d) * d, s = Math.ceil(s / d) * d;
      else if (d < 0)
        u = Math.ceil(u * d) / d, s = Math.floor(s * d) / d;
      else
        break;
      f = d;
    }
    return e;
  }, e;
}
function LP() {
  var e = py();
  return e.copy = function() {
    return Uu(e, LP());
  }, Cr.apply(e, arguments), $i(e);
}
function zP(e) {
  var t;
  function r(n) {
    return n == null || isNaN(n = +n) ? t : n;
  }
  return r.invert = r, r.domain = r.range = function(n) {
    return arguments.length ? (e = Array.from(n, kf), r) : e.slice();
  }, r.unknown = function(n) {
    return arguments.length ? (t = n, r) : t;
  }, r.copy = function() {
    return zP(e).unknown(t);
  }, e = arguments.length ? Array.from(e, kf) : [0, 1], $i(r);
}
function FP(e, t) {
  e = e.slice();
  var r = 0, n = e.length - 1, a = e[r], l = e[n], u;
  return l < a && (u = r, r = n, n = u, u = a, a = l, l = u), e[r] = t.floor(a), e[n] = t.ceil(l), e;
}
function zw(e) {
  return Math.log(e);
}
function Fw(e) {
  return Math.exp(e);
}
function nF(e) {
  return -Math.log(-e);
}
function iF(e) {
  return -Math.exp(-e);
}
function aF(e) {
  return isFinite(e) ? +("1e" + e) : e < 0 ? 0 : e;
}
function oF(e) {
  return e === 10 ? aF : e === Math.E ? Math.exp : (t) => Math.pow(e, t);
}
function lF(e) {
  return e === Math.E ? Math.log : e === 10 && Math.log10 || e === 2 && Math.log2 || (e = Math.log(e), (t) => Math.log(t) / e);
}
function Bw(e) {
  return (t, r) => -e(-t, r);
}
function my(e) {
  const t = e(zw, Fw), r = t.domain;
  let n = 10, a, l;
  function u() {
    return a = lF(n), l = oF(n), r()[0] < 0 ? (a = Bw(a), l = Bw(l), e(nF, iF)) : e(zw, Fw), t;
  }
  return t.base = function(s) {
    return arguments.length ? (n = +s, u()) : n;
  }, t.domain = function(s) {
    return arguments.length ? (r(s), u()) : r();
  }, t.ticks = (s) => {
    const f = r();
    let d = f[0], v = f[f.length - 1];
    const p = v < d;
    p && ([d, v] = [v, d]);
    let y = a(d), b = a(v), k, S;
    const w = s == null ? 10 : +s;
    let _ = [];
    if (!(n % 1) && b - y < w) {
      if (y = Math.floor(y), b = Math.ceil(b), d > 0) {
        for (; y <= b; ++y)
          for (k = 1; k < n; ++k)
            if (S = y < 0 ? k / l(-y) : k * l(y), !(S < d)) {
              if (S > v) break;
              _.push(S);
            }
      } else for (; y <= b; ++y)
        for (k = n - 1; k >= 1; --k)
          if (S = y > 0 ? k / l(-y) : k * l(y), !(S < d)) {
            if (S > v) break;
            _.push(S);
          }
      _.length * 2 < w && (_ = $p(d, v, w));
    } else
      _ = $p(y, b, Math.min(b - y, w)).map(l);
    return p ? _.reverse() : _;
  }, t.tickFormat = (s, f) => {
    if (s == null && (s = 10), f == null && (f = n === 10 ? "s" : ","), typeof f != "function" && (!(n % 1) && (f = ku(f)).precision == null && (f.trim = !0), f = iy(f)), s === 1 / 0) return f;
    const d = Math.max(1, n * s / t.ticks().length);
    return (v) => {
      let p = v / l(Math.round(a(v)));
      return p * n < n - 0.5 && (p *= n), p <= d ? f(v) : "";
    };
  }, t.nice = () => r(FP(r(), {
    floor: (s) => l(Math.floor(a(s))),
    ceil: (s) => l(Math.ceil(a(s)))
  })), t;
}
function BP() {
  const e = my(Td()).domain([1, 10]);
  return e.copy = () => Uu(e, BP()).base(e.base()), Cr.apply(e, arguments), e;
}
function Ww(e) {
  return function(t) {
    return Math.sign(t) * Math.log1p(Math.abs(t / e));
  };
}
function Uw(e) {
  return function(t) {
    return Math.sign(t) * Math.expm1(Math.abs(t)) * e;
  };
}
function yy(e) {
  var t = 1, r = e(Ww(t), Uw(t));
  return r.constant = function(n) {
    return arguments.length ? e(Ww(t = +n), Uw(t)) : t;
  }, $i(r);
}
function WP() {
  var e = yy(Td());
  return e.copy = function() {
    return Uu(e, WP()).constant(e.constant());
  }, Cr.apply(e, arguments);
}
function Kw(e) {
  return function(t) {
    return t < 0 ? -Math.pow(-t, e) : Math.pow(t, e);
  };
}
function uF(e) {
  return e < 0 ? -Math.sqrt(-e) : Math.sqrt(e);
}
function sF(e) {
  return e < 0 ? -e * e : e * e;
}
function gy(e) {
  var t = e(Yt, Yt), r = 1;
  function n() {
    return r === 1 ? e(Yt, Yt) : r === 0.5 ? e(uF, sF) : e(Kw(r), Kw(1 / r));
  }
  return t.exponent = function(a) {
    return arguments.length ? (r = +a, n()) : r;
  }, $i(t);
}
function xy() {
  var e = gy(Td());
  return e.copy = function() {
    return Uu(e, xy()).exponent(e.exponent());
  }, Cr.apply(e, arguments), e;
}
function cF() {
  return xy.apply(null, arguments).exponent(0.5);
}
function Hw(e) {
  return Math.sign(e) * e * e;
}
function fF(e) {
  return Math.sign(e) * Math.sqrt(Math.abs(e));
}
function UP() {
  var e = py(), t = [0, 1], r = !1, n;
  function a(l) {
    var u = fF(e(l));
    return isNaN(u) ? n : r ? Math.round(u) : u;
  }
  return a.invert = function(l) {
    return e.invert(Hw(l));
  }, a.domain = function(l) {
    return arguments.length ? (e.domain(l), a) : e.domain();
  }, a.range = function(l) {
    return arguments.length ? (e.range((t = Array.from(l, kf)).map(Hw)), a) : t.slice();
  }, a.rangeRound = function(l) {
    return a.range(l).round(!0);
  }, a.round = function(l) {
    return arguments.length ? (r = !!l, a) : r;
  }, a.clamp = function(l) {
    return arguments.length ? (e.clamp(l), a) : e.clamp();
  }, a.unknown = function(l) {
    return arguments.length ? (n = l, a) : n;
  }, a.copy = function() {
    return UP(e.domain(), t).round(r).clamp(e.clamp()).unknown(n);
  }, Cr.apply(a, arguments), $i(a);
}
function KP() {
  var e = [], t = [], r = [], n;
  function a() {
    var u = 0, s = Math.max(1, t.length);
    for (r = new Array(s - 1); ++u < s; ) r[u - 1] = YL(e, u / s);
    return l;
  }
  function l(u) {
    return u == null || isNaN(u = +u) ? n : t[Fu(r, u)];
  }
  return l.invertExtent = function(u) {
    var s = t.indexOf(u);
    return s < 0 ? [NaN, NaN] : [
      s > 0 ? r[s - 1] : e[0],
      s < r.length ? r[s] : e[e.length - 1]
    ];
  }, l.domain = function(u) {
    if (!arguments.length) return e.slice();
    e = [];
    for (let s of u) s != null && !isNaN(s = +s) && e.push(s);
    return e.sort(ki), a();
  }, l.range = function(u) {
    return arguments.length ? (t = Array.from(u), a()) : t.slice();
  }, l.unknown = function(u) {
    return arguments.length ? (n = u, l) : n;
  }, l.quantiles = function() {
    return r.slice();
  }, l.copy = function() {
    return KP().domain(e).range(t).unknown(n);
  }, Cr.apply(l, arguments);
}
function HP() {
  var e = 0, t = 1, r = 1, n = [0.5], a = [0, 1], l;
  function u(f) {
    return f != null && f <= f ? a[Fu(n, f, 0, r)] : l;
  }
  function s() {
    var f = -1;
    for (n = new Array(r); ++f < r; ) n[f] = ((f + 1) * t - (f - r) * e) / (r + 1);
    return u;
  }
  return u.domain = function(f) {
    return arguments.length ? ([e, t] = f, e = +e, t = +t, s()) : [e, t];
  }, u.range = function(f) {
    return arguments.length ? (r = (a = Array.from(f)).length - 1, s()) : a.slice();
  }, u.invertExtent = function(f) {
    var d = a.indexOf(f);
    return d < 0 ? [NaN, NaN] : d < 1 ? [e, n[0]] : d >= r ? [n[r - 1], t] : [n[d - 1], n[d]];
  }, u.unknown = function(f) {
    return arguments.length && (l = f), u;
  }, u.thresholds = function() {
    return n.slice();
  }, u.copy = function() {
    return HP().domain([e, t]).range(a).unknown(l);
  }, Cr.apply($i(u), arguments);
}
function VP() {
  var e = [0.5], t = [0, 1], r, n = 1;
  function a(l) {
    return l != null && l <= l ? t[Fu(e, l, 0, n)] : r;
  }
  return a.domain = function(l) {
    return arguments.length ? (e = Array.from(l), n = Math.min(e.length, t.length - 1), a) : e.slice();
  }, a.range = function(l) {
    return arguments.length ? (t = Array.from(l), n = Math.min(e.length, t.length - 1), a) : t.slice();
  }, a.invertExtent = function(l) {
    var u = t.indexOf(l);
    return [e[u - 1], e[u]];
  }, a.unknown = function(l) {
    return arguments.length ? (r = l, a) : r;
  }, a.copy = function() {
    return VP().domain(e).range(t).unknown(r);
  }, Cr.apply(a, arguments);
}
function dF(e) {
  return new Date(e);
}
function hF(e) {
  return e instanceof Date ? +e : Math.round(e);
}
function by(e, t, r, n, a, l, u, s, f, d) {
  var v = py(), p = v.invert, y = v.domain, b = d(".%L"), k = d(":%S"), S = d("%I:%M"), w = d("%I %p"), _ = d("%a %d"), O = d("%b %d"), E = d("%B"), P = d("%Y");
  function I(C) {
    return (f(C) < C ? b : s(C) < C ? k : u(C) < C ? S : l(C) < C ? w : n(C) < C ? a(C) < C ? _ : O : r(C) < C ? E : P)(C);
  }
  return v.invert = function(C) {
    return new Date(Math.round(p(C)));
  }, v.domain = function(C) {
    return arguments.length ? y(Array.from(C, hF)) : y().map(dF);
  }, v.ticks = function(C) {
    var T = y();
    return e(T[0], T[T.length - 1], C ?? 10);
  }, v.tickFormat = function(C, T) {
    return T == null ? I : d(T);
  }, v.nice = function(C) {
    var T = y();
    return (!C || typeof C.range != "function") && (C = t(T[0], T[T.length - 1], C ?? 10)), C ? y(FP(T, C)) : v;
  }, v.copy = function() {
    return Uu(v, by(e, t, r, n, a, l, u, s, f, d));
  }, v;
}
function vF() {
  return Cr.apply(by(Y3, G3, Yn, cy, Id, Wu, uy, oy, da, MP).domain([new Date(2e3, 0, 1), new Date(2e3, 0, 2)]), arguments);
}
function pF() {
  return Cr.apply(by(H3, V3, Gn, fy, jd, Cd, sy, ly, da, dy).domain([Date.UTC(2e3, 0, 1), Date.UTC(2e3, 0, 2)]), arguments);
}
function Md() {
  var e = 0, t = 1, r, n, a, l, u = Yt, s = !1, f;
  function d(p) {
    return p == null || isNaN(p = +p) ? f : u(a === 0 ? 0.5 : (p = (l(p) - r) * a, s ? Math.max(0, Math.min(1, p)) : p));
  }
  d.domain = function(p) {
    return arguments.length ? ([e, t] = p, r = l(e = +e), n = l(t = +t), a = r === n ? 0 : 1 / (n - r), d) : [e, t];
  }, d.clamp = function(p) {
    return arguments.length ? (s = !!p, d) : s;
  }, d.interpolator = function(p) {
    return arguments.length ? (u = p, d) : u;
  };
  function v(p) {
    return function(y) {
      var b, k;
      return arguments.length ? ([b, k] = y, u = p(b, k), d) : [u(0), u(1)];
    };
  }
  return d.range = v(Ko), d.rangeRound = v(ry), d.unknown = function(p) {
    return arguments.length ? (f = p, d) : f;
  }, function(p) {
    return l = p, r = p(e), n = p(t), a = r === n ? 0 : 1 / (n - r), d;
  };
}
function Ri(e, t) {
  return t.domain(e.domain()).interpolator(e.interpolator()).clamp(e.clamp()).unknown(e.unknown());
}
function YP() {
  var e = $i(Md()(Yt));
  return e.copy = function() {
    return Ri(e, YP());
  }, qn.apply(e, arguments);
}
function GP() {
  var e = my(Md()).domain([1, 10]);
  return e.copy = function() {
    return Ri(e, GP()).base(e.base());
  }, qn.apply(e, arguments);
}
function qP() {
  var e = yy(Md());
  return e.copy = function() {
    return Ri(e, qP()).constant(e.constant());
  }, qn.apply(e, arguments);
}
function wy() {
  var e = gy(Md());
  return e.copy = function() {
    return Ri(e, wy()).exponent(e.exponent());
  }, qn.apply(e, arguments);
}
function mF() {
  return wy.apply(null, arguments).exponent(0.5);
}
function XP() {
  var e = [], t = Yt;
  function r(n) {
    if (n != null && !isNaN(n = +n)) return t((Fu(e, n, 1) - 1) / (e.length - 1));
  }
  return r.domain = function(n) {
    if (!arguments.length) return e.slice();
    e = [];
    for (let a of n) a != null && !isNaN(a = +a) && e.push(a);
    return e.sort(ki), r;
  }, r.interpolator = function(n) {
    return arguments.length ? (t = n, r) : t;
  }, r.range = function() {
    return e.map((n, a) => t(a / (e.length - 1)));
  }, r.quantiles = function(n) {
    return Array.from({ length: n + 1 }, (a, l) => VL(e, l / n));
  }, r.copy = function() {
    return XP(t).domain(e);
  }, qn.apply(r, arguments);
}
function Dd() {
  var e = 0, t = 0.5, r = 1, n = 1, a, l, u, s, f, d = Yt, v, p = !1, y;
  function b(S) {
    return S == null || isNaN(S = +S) ? y : (S = 0.5 + ((S = +v(S)) - l) * (n * S < n * l ? s : f), d(p ? Math.max(0, Math.min(1, S)) : S));
  }
  b.domain = function(S) {
    return arguments.length ? ([e, t, r] = S, a = v(e = +e), l = v(t = +t), u = v(r = +r), s = a === l ? 0 : 0.5 / (l - a), f = l === u ? 0 : 0.5 / (u - l), n = l < a ? -1 : 1, b) : [e, t, r];
  }, b.clamp = function(S) {
    return arguments.length ? (p = !!S, b) : p;
  }, b.interpolator = function(S) {
    return arguments.length ? (d = S, b) : d;
  };
  function k(S) {
    return function(w) {
      var _, O, E;
      return arguments.length ? ([_, O, E] = w, d = _3(S, [_, O, E]), b) : [d(0), d(0.5), d(1)];
    };
  }
  return b.range = k(Ko), b.rangeRound = k(ry), b.unknown = function(S) {
    return arguments.length ? (y = S, b) : y;
  }, function(S) {
    return v = S, a = S(e), l = S(t), u = S(r), s = a === l ? 0 : 0.5 / (l - a), f = l === u ? 0 : 0.5 / (u - l), n = l < a ? -1 : 1, b;
  };
}
function ZP() {
  var e = $i(Dd()(Yt));
  return e.copy = function() {
    return Ri(e, ZP());
  }, qn.apply(e, arguments);
}
function QP() {
  var e = my(Dd()).domain([0.1, 1, 10]);
  return e.copy = function() {
    return Ri(e, QP()).base(e.base());
  }, qn.apply(e, arguments);
}
function JP() {
  var e = yy(Dd());
  return e.copy = function() {
    return Ri(e, JP()).constant(e.constant());
  }, qn.apply(e, arguments);
}
function Sy() {
  var e = gy(Dd());
  return e.copy = function() {
    return Ri(e, Sy()).exponent(e.exponent());
  }, qn.apply(e, arguments);
}
function yF() {
  return Sy.apply(null, arguments).exponent(0.5);
}
const eO = /* @__PURE__ */ Object.freeze(/* @__PURE__ */ Object.defineProperty({
  __proto__: null,
  scaleBand: vy,
  scaleDiverging: ZP,
  scaleDivergingLog: QP,
  scaleDivergingPow: Sy,
  scaleDivergingSqrt: yF,
  scaleDivergingSymlog: JP,
  scaleIdentity: zP,
  scaleImplicit: Wp,
  scaleLinear: LP,
  scaleLog: BP,
  scaleOrdinal: hy,
  scalePoint: Qz,
  scalePow: xy,
  scaleQuantile: KP,
  scaleQuantize: HP,
  scaleRadial: UP,
  scaleSequential: YP,
  scaleSequentialLog: GP,
  scaleSequentialPow: wy,
  scaleSequentialQuantile: XP,
  scaleSequentialSqrt: mF,
  scaleSequentialSymlog: qP,
  scaleSqrt: cF,
  scaleSymlog: WP,
  scaleThreshold: VP,
  scaleTime: vF,
  scaleUtc: pF,
  tickFormat: RP
}, Symbol.toStringTag, { value: "Module" }));
function gF(e) {
  var t = eO;
  if (e in t && typeof t[e] == "function")
    return t[e]();
  var r = "scale".concat(Eu(e));
  if (r in t && typeof t[r] == "function")
    return t[r]();
}
function Vw(e, t, r) {
  if (typeof e == "function")
    return e.copy().domain(t).range(r);
  if (e != null) {
    var n = gF(e);
    if (n != null)
      return n.domain(t).range(r), n;
  }
}
function ky(e, t, r, n) {
  if (!(r == null || n == null))
    return typeof e.scale == "function" ? Vw(e.scale, r, n) : Vw(t, r, n);
}
function xF(e) {
  return "scale".concat(Eu(e));
}
function bF(e) {
  return xF(e) in eO;
}
var tO = (e, t, r) => {
  if (e != null) {
    var n = e.scale, a = e.type;
    if (n === "auto")
      return a === "category" && r && (r.indexOf("LineChart") >= 0 || r.indexOf("AreaChart") >= 0 || r.indexOf("ComposedChart") >= 0 && !t) ? "point" : a === "category" ? "band" : "linear";
    if (typeof n == "string")
      return bF(n) ? n : "point";
  }
};
function wF(e, t) {
  for (var r = 0, n = e.length, a = e[0] < e[e.length - 1]; r < n; ) {
    var l = Math.floor((r + n) / 2);
    (a ? e[l] < t : e[l] > t) ? r = l + 1 : n = l;
  }
  return r;
}
function rO(e, t) {
  if (e) {
    var r = t ?? e.domain(), n = r.map((l) => {
      var u;
      return (u = e(l)) !== null && u !== void 0 ? u : 0;
    }), a = e.range();
    if (!(r.length === 0 || a.length < 2))
      return (l) => {
        var u, s, f = wF(n, l);
        if (f <= 0)
          return r[0];
        if (f >= r.length)
          return r[r.length - 1];
        var d = (u = n[f - 1]) !== null && u !== void 0 ? u : 0, v = (s = n[f]) !== null && s !== void 0 ? s : 0;
        return Math.abs(l - d) <= Math.abs(l - v) ? r[f - 1] : r[f];
      };
  }
}
function SF(e) {
  if (e != null)
    return "invert" in e && typeof e.invert == "function" ? e.invert.bind(e) : rO(e, void 0);
}
function Yw(e, t) {
  var r = Object.keys(e);
  if (Object.getOwnPropertySymbols) {
    var n = Object.getOwnPropertySymbols(e);
    t && (n = n.filter(function(a) {
      return Object.getOwnPropertyDescriptor(e, a).enumerable;
    })), r.push.apply(r, n);
  }
  return r;
}
function Af(e) {
  for (var t = 1; t < arguments.length; t++) {
    var r = arguments[t] != null ? arguments[t] : {};
    t % 2 ? Yw(Object(r), !0).forEach(function(n) {
      kF(e, n, r[n]);
    }) : Object.getOwnPropertyDescriptors ? Object.defineProperties(e, Object.getOwnPropertyDescriptors(r)) : Yw(Object(r)).forEach(function(n) {
      Object.defineProperty(e, n, Object.getOwnPropertyDescriptor(r, n));
    });
  }
  return e;
}
function kF(e, t, r) {
  return (t = AF(t)) in e ? Object.defineProperty(e, t, { value: r, enumerable: !0, configurable: !0, writable: !0 }) : e[t] = r, e;
}
function AF(e) {
  var t = _F(e, "string");
  return typeof t == "symbol" ? t : t + "";
}
function _F(e, t) {
  if (typeof e != "object" || !e) return e;
  var r = e[Symbol.toPrimitive];
  if (r !== void 0) {
    var n = r.call(e, t);
    if (typeof n != "object") return n;
    throw new TypeError("@@toPrimitive must return a primitive value.");
  }
  return (t === "string" ? String : Number)(e);
}
function Nd(e, t) {
  return CF(e) || EF(e, t) || OF(e, t) || PF();
}
function PF() {
  throw new TypeError(`Invalid attempt to destructure non-iterable instance.
In order to be iterable, non-array objects must have a [Symbol.iterator]() method.`);
}
function OF(e, t) {
  if (e) {
    if (typeof e == "string") return Gw(e, t);
    var r = {}.toString.call(e).slice(8, -1);
    return r === "Object" && e.constructor && (r = e.constructor.name), r === "Map" || r === "Set" ? Array.from(e) : r === "Arguments" || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(r) ? Gw(e, t) : void 0;
  }
}
function Gw(e, t) {
  (t == null || t > e.length) && (t = e.length);
  for (var r = 0, n = Array(t); r < t; r++) n[r] = e[r];
  return n;
}
function EF(e, t) {
  var r = e == null ? null : typeof Symbol < "u" && e[Symbol.iterator] || e["@@iterator"];
  if (r != null) {
    var n, a, l, u, s = [], f = !0, d = !1;
    try {
      if (l = (r = r.call(e)).next, t !== 0) for (; !(f = (n = l.call(r)).done) && (s.push(n.value), s.length !== t); f = !0) ;
    } catch (v) {
      d = !0, a = v;
    } finally {
      try {
        if (!f && r.return != null && (u = r.return(), Object(u) !== u)) return;
      } finally {
        if (d) throw a;
      }
    }
    return s;
  }
}
function CF(e) {
  if (Array.isArray(e)) return e;
}
var Kp = [0, "auto"], mt = {
  allowDataOverflow: !1,
  allowDecimals: !0,
  allowDuplicatedCategory: !0,
  angle: 0,
  dataKey: void 0,
  domain: void 0,
  height: 30,
  hide: !0,
  id: 0,
  includeHidden: !1,
  interval: "preserveEnd",
  minTickGap: 5,
  mirror: !1,
  name: void 0,
  orientation: "bottom",
  padding: {
    left: 0,
    right: 0
  },
  reversed: !1,
  scale: "auto",
  tick: !0,
  tickCount: 5,
  tickFormatter: void 0,
  ticks: void 0,
  type: "category",
  unit: void 0,
  niceTicks: "auto"
}, nO = (e, t) => e.cartesianAxis.xAxis[t], kn = (e, t) => {
  var r = nO(e, t);
  return r ?? mt;
}, yt = {
  allowDataOverflow: !1,
  allowDecimals: !0,
  allowDuplicatedCategory: !0,
  angle: 0,
  dataKey: void 0,
  domain: Kp,
  hide: !0,
  id: 0,
  includeHidden: !1,
  interval: "preserveEnd",
  minTickGap: 5,
  mirror: !1,
  name: void 0,
  orientation: "left",
  padding: {
    top: 0,
    bottom: 0
  },
  reversed: !1,
  scale: "auto",
  tick: !0,
  tickCount: 5,
  tickFormatter: void 0,
  ticks: void 0,
  type: "number",
  unit: void 0,
  niceTicks: "auto",
  width: Lo
}, iO = (e, t) => e.cartesianAxis.yAxis[t], An = (e, t) => {
  var r = iO(e, t);
  return r ?? yt;
}, IF = {
  domain: [0, "auto"],
  includeHidden: !1,
  reversed: !1,
  allowDataOverflow: !1,
  allowDuplicatedCategory: !1,
  dataKey: void 0,
  id: 0,
  name: "",
  range: [64, 64],
  scale: "auto",
  type: "number",
  unit: ""
}, Ay = (e, t) => {
  var r = e.cartesianAxis.zAxis[t];
  return r ?? IF;
}, Kt = (e, t, r) => {
  switch (t) {
    case "xAxis":
      return kn(e, r);
    case "yAxis":
      return An(e, r);
    case "zAxis":
      return Ay(e, r);
    case "angleAxis":
      return Gm(e, r);
    case "radiusAxis":
      return qm(e, r);
    default:
      throw new Error("Unexpected axis type: ".concat(t));
  }
}, jF = (e, t, r) => {
  switch (t) {
    case "xAxis":
      return kn(e, r);
    case "yAxis":
      return An(e, r);
    default:
      throw new Error("Unexpected axis type: ".concat(t));
  }
}, Ku = (e, t, r) => {
  switch (t) {
    case "xAxis":
      return kn(e, r);
    case "yAxis":
      return An(e, r);
    case "angleAxis":
      return Gm(e, r);
    case "radiusAxis":
      return qm(e, r);
    default:
      throw new Error("Unexpected axis type: ".concat(t));
  }
}, aO = (e) => e.graphicalItems.cartesianItems.some((t) => t.type === "bar") || e.graphicalItems.polarItems.some((t) => t.type === "radialBar");
function oO(e, t) {
  return (r) => {
    switch (e) {
      case "xAxis":
        return "xAxisId" in r && r.xAxisId === t;
      case "yAxis":
        return "yAxisId" in r && r.yAxisId === t;
      case "zAxis":
        return "zAxisId" in r && r.zAxisId === t;
      case "angleAxis":
        return "angleAxisId" in r && r.angleAxisId === t;
      case "radiusAxis":
        return "radiusAxisId" in r && r.radiusAxisId === t;
      default:
        return !1;
    }
  };
}
var Ho = (e) => e.graphicalItems.cartesianItems, lO = R([xt, kd], oO), uO = (e, t, r) => e.filter(r).filter((n) => (t == null ? void 0 : t.includeHidden) === !0 ? !0 : !n.hide), Vo = R([Ho, Kt, lO], uO, {
  memoizeOptions: {
    resultEqualityCheck: Pd
  }
}), sO = R([Vo], (e) => e.filter(_d)), cO = (e) => e.filter((t) => !("stackId" in t) || t.stackId === void 0), TF = R([Vo], cO), fO = (e) => e.map((t) => t.data).filter(Boolean).flat(1), MF = R([Vo], (e) => e.some((t) => !t.data)), dO = R([Vo], fO, {
  memoizeOptions: {
    resultEqualityCheck: Pd
  }
}), hO = (e, t) => {
  var r = t.chartData, n = r === void 0 ? [] : r, a = t.dataStartIndex, l = t.dataEndIndex;
  return e.length > 0 ? e : n.slice(a, l + 1);
}, _y = R([dO, yd], hO), DF = (e, t, r, n, a) => {
  if (lP(n, a) && r.some((u) => u.dataKey != null)) {
    var l = new Set(r.map((u) => {
      var s;
      return (s = u.dataKey) !== null && s !== void 0 ? s : t == null ? void 0 : t.dataKey;
    }));
    return Array.from(l).flatMap((u) => e.map((s) => ({
      value: Je(s, u)
    })));
  }
  return (t == null ? void 0 : t.dataKey) != null ? e.map((u) => ({
    value: Je(u, t.dataKey)
  })) : r.length > 0 ? r.map((u) => u.dataKey).flatMap((u) => e.map((s) => ({
    value: Je(s, u)
  }))) : e.map((u) => ({
    value: u
  }));
}, vO = (e, t, r, n, a, l, u, s) => {
  var f = n.chartData, d = f === void 0 ? [] : f, v = n.dataStartIndex, p = n.dataEndIndex, y = DF(e, t, r, u, s);
  if (a && (t == null ? void 0 : t.dataKey) != null && l.length > 0) {
    var b = d.slice(v, p + 1), k = b.map((S) => ({
      value: Je(S, t.dataKey)
    })).filter((S) => S.value != null);
    return [...k, ...y];
  }
  return y;
}, Hu = R([_y, Kt, Vo, yd, MF, dO, Ee, xt], vO);
function Kn(e) {
  if (vn(e) || e instanceof Date) {
    var t = Number(e);
    if (Ae(t))
      return t;
  }
}
function qw(e) {
  if (Array.isArray(e)) {
    var t = [Kn(e[0]), Kn(e[1])];
    return cn(t) ? t : void 0;
  }
  var r = Kn(e);
  if (r != null)
    return [r, r];
}
function Br(e) {
  return e.map(Kn).filter(Wt);
}
function NF(e, t) {
  var r = Kn(e), n = Kn(t);
  return r == null && n == null ? 0 : r == null ? -1 : n == null ? 1 : r - n;
}
var $F = R([Hu], (e) => e == null ? void 0 : e.map((t) => t.value).sort(NF));
function Py(e, t) {
  switch (e) {
    case "xAxis":
      return t.direction === "x";
    case "yAxis":
      return t.direction === "y";
    default:
      return !1;
  }
}
function pO(e, t, r) {
  if (!r)
    return [];
  if (!r.length)
    return [];
  var n = Kn(t);
  if (n == null && Array.isArray(t)) {
    var a = Br(t);
    a.length > 0 && (n = Math.max(...a));
  }
  return n == null ? [] : Br(r.flatMap((l) => {
    var u = Je(e, l.dataKey), s, f;
    if (Array.isArray(u)) {
      var d = Nd(u, 2);
      s = d[0], f = d[1];
    } else
      s = f = u;
    var v = Kn(s), p = Kn(f);
    if (!(v == null || p == null))
      return [n - v, n + p];
  }));
}
var It = (e) => {
  var t = ht(e), r = Wo(e);
  return Ku(e, t, r);
}, jo = R([It], (e) => e == null ? void 0 : e.dataKey), RF = R([sO, yd, It], rP), mO = (e, t, r, n) => {
  var a = {}, l = t.reduce((u, s) => {
    if (s.stackId == null)
      return u;
    var f = u[s.stackId];
    return f == null && (f = []), f.push(s), u[s.stackId] = f, u;
  }, a);
  return Object.fromEntries(Object.entries(l).map((u) => {
    var s = Nd(u, 2), f = s[0], d = s[1], v = n ? [...d].reverse() : d, p = v.map(Ad);
    return [f, {
      // @ts-expect-error getStackedData requires that the input is array of objects, Recharts does not test for that
      stackedData: _N(e, p, r),
      graphicalItems: v
    }];
  }));
}, _f = R([RF, sO, gd, X_], mO), Vu = (e) => e.errorBars;
function LF(e, t, r, n, a) {
  var l = r.chartData, u = r.dataStartIndex, s = r.dataEndIndex, f = e ?? [1 / 0, -1 / 0], d = Nd(f, 2), v = d[0], p = d[1];
  return Object.values(t ?? {}).forEach((y) => {
    var b = y.stackedData, k = y.graphicalItems;
    k.forEach((S, w) => {
      var _, O, E = (_ = n[S.id]) === null || _ === void 0 ? void 0 : _.filter((I) => Py(a, I));
      if (E != null && E.length) {
        var P = (O = S.data) !== null && O !== void 0 && O.length ? S.data : l == null ? void 0 : l.slice(u, s + 1);
        P == null || P.forEach((I, C) => {
          var T, $ = (T = b[w]) === null || T === void 0 ? void 0 : T[C + u];
          pO(I, $ == null ? void 0 : $[1], E).forEach((B) => {
            v = Math.min(v, B), p = Math.max(p, B);
          });
        });
      }
    });
  }), Ae(v) && Ae(p) ? [v, p] : void 0;
}
var yO = (e, t, r, n, a) => {
  if (n == null && r !== "zAxis") {
    var l = $_(t), u = Nd(l, 2), s = u[0], f = u[1];
    return LF(CN(e, s, f), e, t, a, r);
  }
}, zF = R([Kt], (e) => e.allowDataOverflow), Oy = (e) => {
  var t;
  if (e == null || !("domain" in e))
    return Kp;
  if (e.domain != null)
    return e.domain;
  if ("ticks" in e && e.ticks != null) {
    if (e.type === "number") {
      var r = Br(e.ticks);
      return [Math.min(...r), Math.max(...r)];
    }
    if (e.type === "category")
      return e.ticks.map(String);
  }
  return (t = e == null ? void 0 : e.domain) !== null && t !== void 0 ? t : Kp;
}, gO = R([Kt], Oy), xO = R([gO, zF], N_), FF = R([_f, Kr, xt, xO, Vu], yO, {
  memoizeOptions: {
    resultEqualityCheck: zu
  }
}), BF = (e, t, r) => e.flatMap((n) => t[n.id]).filter(Boolean).filter((n) => Py(r, n)), Pf = function() {
  for (var t = arguments.length, r = new Array(t), n = 0; n < t; n++)
    r[n] = arguments[n];
  var a = r.filter(Boolean);
  if (a.length !== 0) {
    var l = a.flat(), u = Math.min(...l), s = Math.max(...l);
    return [u, s];
  }
}, bO = (e, t, r, n, a, l, u) => {
  var s, f;
  if (r.length > 0 && r.forEach((d) => {
    var v, p = d.data != null ? [...d.data] : l ?? [], y = PL(d.dataKey, t.dataKey, u, a), b = (v = n[d.id]) === null || v === void 0 ? void 0 : v.filter((k) => Py(a, k));
    p.forEach((k) => {
      var S = Je(k, y), w = pO(k, S, b);
      if (w.length >= 2) {
        var _ = Math.min(...w), O = Math.max(...w);
        (s == null || _ < s) && (s = _), (f == null || O > f) && (f = O);
      }
      var E = qw(S);
      E != null && (s = s == null ? E[0] : Math.min(s, E[0]), f = f == null ? E[1] : Math.max(f, E[1]));
    });
  }), (t == null ? void 0 : t.dataKey) != null && r.length === 0 && e.forEach((d) => {
    var v = qw(Je(d, t.dataKey));
    v != null && (s = s == null ? v[0] : Math.min(s, v[0]), f = f == null ? v[1] : Math.max(f, v[1]));
  }), Ae(s) && Ae(f))
    return [s, f];
}, WF = R([_y, Kt, TF, Vu, xt, BR, Ee], bO, {
  memoizeOptions: {
    resultEqualityCheck: zu
  }
});
function UF(e) {
  var t = e.value;
  if (vn(t) || t instanceof Date)
    return t;
}
var KF = (e, t, r) => {
  var n = e.map(UF).filter((a) => a != null);
  return r && (t.dataKey == null || t.allowDuplicatedCategory && Wk(n)) ? M_(0, e.length) : t.allowDuplicatedCategory ? n : Array.from(new Set(n));
}, wO = (e) => e.referenceElements.dots, Yo = (e, t, r) => e.filter((n) => n.ifOverflow === "extendDomain").filter((n) => t === "xAxis" ? n.xAxisId === r : n.yAxisId === r), HF = R([wO, xt, kd], Yo), SO = (e) => e.referenceElements.areas, VF = R([SO, xt, kd], Yo), kO = (e) => e.referenceElements.lines, YF = R([kO, xt, kd], Yo), AO = (e, t) => {
  if (e != null) {
    var r = Br(e.map((n) => t === "xAxis" ? n.x : n.y));
    if (r.length !== 0)
      return [Math.min(...r), Math.max(...r)];
  }
}, GF = R(HF, xt, AO), _O = (e, t) => {
  if (e != null) {
    var r = Br(e.flatMap((n) => [t === "xAxis" ? n.x1 : n.y1, t === "xAxis" ? n.x2 : n.y2]));
    if (r.length !== 0)
      return [Math.min(...r), Math.max(...r)];
  }
}, qF = R([VF, xt], _O);
function XF(e) {
  var t;
  if (e.x != null)
    return Br([e.x]);
  var r = (t = e.segment) === null || t === void 0 ? void 0 : t.map((n) => n.x);
  return r == null || r.length === 0 ? [] : Br(r);
}
function ZF(e) {
  var t;
  if (e.y != null)
    return Br([e.y]);
  var r = (t = e.segment) === null || t === void 0 ? void 0 : t.map((n) => n.y);
  return r == null || r.length === 0 ? [] : Br(r);
}
var PO = (e, t) => {
  if (e != null) {
    var r = e.flatMap((n) => t === "xAxis" ? XF(n) : ZF(n));
    if (r.length !== 0)
      return [Math.min(...r), Math.max(...r)];
  }
}, QF = R([YF, xt], PO), JF = R(GF, QF, qF, (e, t, r) => Pf(e, r, t)), OO = (e, t, r, n, a, l, u, s, f) => {
  if (r != null)
    return r;
  var d = u === "vertical" && s === "xAxis" || u === "horizontal" && s === "yAxis" || u === "radial" && s === "angleAxis" || u === "centric" && s === "radiusAxis", v = d ? Pf(n, l, a) : Pf(l, a), p = YR(t, v, e.allowDataOverflow);
  return p ?? (e.allowDataOverflow && v == null && f != null ? f : p);
}, e4 = (e) => {
  if (!(e == null || e.type !== "number" || !("ticks" in e) || e.ticks == null)) {
    var t = Br(e.ticks);
    if (t.length !== 0)
      return [Math.min(...t), Math.max(...t)];
  }
}, t4 = R([Kt], e4, {
  memoizeOptions: {
    resultEqualityCheck: zu
  }
}), r4 = R([Kt, gO, xO, FF, WF, JF, Ee, xt, t4], OO, {
  memoizeOptions: {
    resultEqualityCheck: zu
  }
}), n4 = [0, 1], EO = (e, t, r, n, a, l, u) => {
  if (!((e == null || r == null || r.length === 0) && u === void 0)) {
    var s = e.dataKey, f = e.type, d = gn(t, l);
    if (d && s == null) {
      var v;
      return M_(0, (v = r == null ? void 0 : r.length) !== null && v !== void 0 ? v : 0);
    }
    return f === "category" ? KF(n, e, d) : a === "expand" && !d ? n4 : u;
  }
}, i4 = (e, t, r) => t.some((n) => r(n) && _d(n)) ? e : "none", a4 = R([gd, Ho, lO], i4), Ey = R([Kt, Ee, _y, Hu, a4, xt, r4], EO), Go = R([Kt, aO, xd], tO), CO = (e, t, r) => {
  var n = t.niceTicks;
  if (n !== "none") {
    var a = Oy(t), l = Array.isArray(a) && (a[0] === "auto" || a[1] === "auto");
    if ((n === "snap125" || n === "adaptive") && t != null && t.tickCount && cn(e)) {
      if (l)
        return G1(e, t.tickCount, t.allowDecimals, n);
      if (t.type === "number")
        return q1(e, t.tickCount, t.allowDecimals, n);
    }
    if (n === "auto" && r === "linear" && t != null && t.tickCount) {
      if (l && cn(e))
        return G1(e, t.tickCount, t.allowDecimals, "adaptive");
      if (t.type === "number" && cn(e))
        return q1(e, t.tickCount, t.allowDecimals, "adaptive");
    }
  }
}, Cy = R([Ey, Ku, Go], CO), IO = (e, t, r, n) => {
  if (
    /*
     * Angle axis for some reason uses nice ticks when rendering axis tick labels,
     * but doesn't use nice ticks for extending domain like all the other axes do.
     * Not really sure why? Is there a good reason,
     * or is it just because someone added support for nice ticks to the other axes and forgot this one?
     */
    n !== "angleAxis" && (e == null ? void 0 : e.type) === "number" && cn(t) && Array.isArray(r) && r.length > 0
  ) {
    var a, l, u = t[0], s = (a = r[0]) !== null && a !== void 0 ? a : 0, f = t[1], d = (l = r[r.length - 1]) !== null && l !== void 0 ? l : 0;
    return [Math.min(u, s), Math.max(f, d)];
  }
  return t;
}, o4 = R([Kt, Ey, Cy, xt], IO), l4 = R(Hu, Kt, (e, t) => {
  if (!(!t || t.type !== "number")) {
    var r = 1 / 0, n = Array.from(Br(e.map((p) => p.value))).sort((p, y) => p - y), a = n[0], l = n[n.length - 1];
    if (a == null || l == null)
      return 1 / 0;
    var u = l - a;
    if (u === 0)
      return 1 / 0;
    for (var s = 0; s < n.length - 1; s++) {
      var f = n[s], d = n[s + 1];
      if (!(f == null || d == null)) {
        var v = d - f;
        r = Math.min(r, v);
      }
    }
    return r / u;
  }
}), jO = R(l4, Ee, q_, dt, (e, t, r, n, a) => a, (e, t, r, n, a) => {
  if (!Ae(e))
    return 0;
  var l = t === "vertical" ? n.height : n.width;
  if (a === "gap")
    return e * l / 2;
  if (a === "no-gap") {
    var u = pn(r, e * l), s = e * l / 2;
    return s - u - (s - u) / l * u;
  }
  return 0;
}), u4 = (e, t, r) => {
  var n = kn(e, t);
  return n == null || typeof n.padding != "string" ? 0 : jO(e, "xAxis", t, r, n.padding);
}, s4 = (e, t, r) => {
  var n = An(e, t);
  return n == null || typeof n.padding != "string" ? 0 : jO(e, "yAxis", t, r, n.padding);
}, c4 = R(kn, u4, (e, t) => {
  var r, n;
  if (e == null)
    return {
      left: 0,
      right: 0
    };
  var a = e.padding;
  return typeof a == "string" ? {
    left: t,
    right: t
  } : {
    left: ((r = a.left) !== null && r !== void 0 ? r : 0) + t,
    right: ((n = a.right) !== null && n !== void 0 ? n : 0) + t
  };
}), f4 = R(An, s4, (e, t) => {
  var r, n;
  if (e == null)
    return {
      top: 0,
      bottom: 0
    };
  var a = e.padding;
  return typeof a == "string" ? {
    top: t,
    bottom: t
  } : {
    top: ((r = a.top) !== null && r !== void 0 ? r : 0) + t,
    bottom: ((n = a.bottom) !== null && n !== void 0 ? n : 0) + t
  };
}), TO = R([dt, c4, pd, vd, (e, t, r) => r], (e, t, r, n, a) => {
  var l = n.padding;
  return a ? [l.left, r.width - l.right] : [e.left + t.left, e.left + e.width - t.right];
}), MO = R([dt, Ee, f4, pd, vd, (e, t, r) => r], (e, t, r, n, a, l) => {
  var u = a.padding;
  return l ? [n.height - u.bottom, u.top] : t === "horizontal" ? [e.top + e.height - r.bottom, e.top + r.top] : [e.top + r.top, e.top + e.height - r.bottom];
}), qo = (e, t, r, n) => {
  var a;
  switch (t) {
    case "xAxis":
      return TO(e, r, n);
    case "yAxis":
      return MO(e, r, n);
    case "zAxis":
      return (a = Ay(e, r)) === null || a === void 0 ? void 0 : a.range;
    case "angleAxis":
      return eP(e);
    case "radiusAxis":
      return tP(e, r);
    default:
      return;
  }
}, DO = R([Kt, qo], bd), d4 = R([Go, o4], DL), NO = (e, t) => t === "xAxis" ? e.zoom.x : t === "yAxis" ? e.zoom.y : un, h4 = R([DO, NO, (e, t, r, n) => n], (e, t, r) => e == null || r || yn(t) ? e : sP(e, t)), Iy = R([Kt, Go, d4, h4], ky), $O = (e, t, r, n) => {
  if (!(r == null || r.dataKey == null)) {
    var a = r.type, l = r.scale, u = gn(e, n);
    if (u && (a === "number" || l !== "auto"))
      return t.map((s) => s.value);
  }
}, jy = R([Ee, Hu, Ku, xt], $O), Ci = R([Iy], Zm);
R([Iy], SF);
R([Iy, $F], rO);
R([Vo, Vu, xt], BF);
function RO(e, t) {
  return e.id < t.id ? -1 : e.id > t.id ? 1 : 0;
}
var $d = (e, t) => t, Rd = (e, t, r) => r, v4 = R(fd, $d, Rd, (e, t, r) => e.filter((n) => n.orientation === t).filter((n) => n.mirror === r).sort(RO)), p4 = R(dd, $d, Rd, (e, t, r) => e.filter((n) => n.orientation === t).filter((n) => n.mirror === r).sort(RO)), LO = (e, t) => {
  var r = typeof t.height == "number" ? t.height : hd;
  return {
    width: e.width,
    height: r
  };
}, m4 = (e, t) => {
  var r = typeof t.width == "number" ? t.width : Lo;
  return {
    width: r,
    height: e.height
  };
}, zO = R(dt, kn, LO), y4 = (e, t, r) => {
  switch (t) {
    case "top":
      return e.top;
    case "bottom":
      return r - e.bottom;
    default:
      return 0;
  }
}, g4 = (e, t, r) => {
  switch (t) {
    case "left":
      return e.left;
    case "right":
      return r - e.right;
    default:
      return 0;
  }
}, x4 = R(bn, dt, v4, $d, Rd, (e, t, r, n, a) => {
  var l = {}, u;
  return r.forEach((s) => {
    var f = LO(t, s);
    u == null && (u = y4(t, n, e));
    var d = n === "top" && !a || n === "bottom" && a;
    l[s.id] = u - Number(d) * f.height, u += (d ? -1 : 1) * f.height;
  }), l;
}), b4 = R(xn, dt, p4, $d, Rd, (e, t, r, n, a) => {
  var l = {}, u;
  return r.forEach((s) => {
    var f = m4(t, s);
    u == null && (u = g4(t, n, e));
    var d = n === "left" && !a || n === "right" && a;
    l[s.id] = u - Number(d) * f.width, u += (d ? -1 : 1) * f.width;
  }), l;
}), w4 = (e, t) => {
  var r = kn(e, t);
  if (r != null)
    return x4(e, r.orientation, r.mirror);
}, S4 = R([dt, kn, w4, (e, t) => t], (e, t, r, n) => {
  if (t != null) {
    var a = r == null ? void 0 : r[n];
    return a == null ? {
      x: e.left,
      y: 0
    } : {
      x: e.left,
      y: a
    };
  }
}), k4 = (e, t) => {
  var r = An(e, t);
  if (r != null)
    return b4(e, r.orientation, r.mirror);
}, A4 = R([dt, An, k4, (e, t) => t], (e, t, r, n) => {
  if (t != null) {
    var a = r == null ? void 0 : r[n];
    return a == null ? {
      x: 0,
      y: e.top
    } : {
      x: a,
      y: e.top
    };
  }
}), FO = R(dt, An, (e, t) => {
  var r = typeof t.width == "number" ? t.width : Lo;
  return {
    width: r,
    height: e.height
  };
}), Xw = (e, t, r) => {
  switch (t) {
    case "xAxis":
      return zO(e, r).width;
    case "yAxis":
      return FO(e, r).height;
    default:
      return;
  }
}, BO = (e, t, r, n) => {
  if (r != null) {
    var a = r.allowDuplicatedCategory, l = r.type, u = r.dataKey, s = gn(e, n), f = t.map((v) => v.value), d = f.filter((v) => v != null);
    if (u && s && l === "category" && a && Wk(d))
      return f;
  }
}, Ty = R([Ee, Hu, Kt, xt], BO), YY = R([Ee, jF, Go, Ci, Ty, jy, qo, Cy, xt], (e, t, r, n, a, l, u, s, f) => {
  if (t != null) {
    var d = gn(e, f);
    return {
      angle: t.angle,
      interval: t.interval,
      minTickGap: t.minTickGap,
      orientation: t.orientation,
      tick: t.tick,
      tickCount: t.tickCount,
      tickFormatter: t.tickFormatter,
      ticks: t.ticks,
      type: t.type,
      unit: t.unit,
      axisType: f,
      categoricalDomain: l,
      duplicateDomain: a,
      isCategorical: d,
      niceTicks: s,
      range: u,
      realScaleType: r,
      scale: n
    };
  }
}), _4 = (e, t, r, n, a, l, u, s, f) => {
  if (!(t == null || n == null)) {
    var d = gn(e, f), v = t.type, p = t.ticks, y = t.tickCount, b = (
      // @ts-expect-error This is testing for `scaleBand` but for band axis the type is reported as `band` so this looks like a dead code with a workaround elsewhere?
      r === "scaleBand" && typeof n.bandwidth == "function" ? n.bandwidth() / 2 : 2
    ), k = v === "category" && n.bandwidth ? n.bandwidth() / b : 0;
    f === "angleAxis" && l != null && l.length >= 2 && (k = l[0] > l[1] ? 2 * k : 0);
    var S = p || a;
    return S ? S.map((w, _) => {
      var O = u ? u.indexOf(w) : w, E = n.map(O);
      return Ae(E) ? {
        index: _,
        coordinate: E + k,
        value: w,
        offset: k
      } : null;
    }).filter(Wt) : d && s ? s.map((w, _) => {
      var O = n.map(w);
      return Ae(O) ? {
        coordinate: O + k,
        value: w,
        index: _,
        offset: k
      } : null;
    }).filter(Wt) : n.ticks ? n.ticks(y).map((w, _) => {
      var O = n.map(w);
      return Ae(O) ? {
        coordinate: O + k,
        value: w,
        index: _,
        offset: k
      } : null;
    }).filter(Wt) : n.domain().map((w, _) => {
      var O = n.map(w);
      return Ae(O) ? {
        coordinate: O + k,
        // @ts-expect-error can't use Date as index
        value: u ? u[w] : w,
        index: _,
        offset: k
      } : null;
    }).filter(Wt);
  }
}, P4 = R([Ee, Ku, Go, Ci, Cy, qo, Ty, jy, xt], _4), WO = R([P4, qo, NO], (e, t, r) => {
  if (e == null || t == null || yn(r))
    return e;
  var n = Math.min(t[0], t[1]) - 0.5, a = Math.max(t[0], t[1]) + 0.5;
  return e.filter((l) => l.coordinate >= n && l.coordinate <= a);
}), O4 = (e, t, r, n, a, l, u) => {
  if (!(t == null || r == null || n == null || n[0] === n[1])) {
    var s = gn(e, u), f = t.tickCount, d = 0;
    return d = u === "angleAxis" && (n == null ? void 0 : n.length) >= 2 ? an(n[0] - n[1]) * 2 * d : d, s && l ? l.map((v, p) => {
      var y = r.map(v);
      return Ae(y) ? {
        coordinate: y + d,
        value: v,
        index: p,
        offset: d
      } : null;
    }).filter(Wt) : r.ticks ? r.ticks(f).map((v, p) => {
      var y = r.map(v);
      return Ae(y) ? {
        coordinate: y + d,
        value: v,
        index: p,
        offset: d
      } : null;
    }).filter(Wt) : r.domain().map((v, p) => {
      var y = r.map(v);
      return Ae(y) ? {
        coordinate: y + d,
        // @ts-expect-error can't use unknown as index
        value: a ? a[v] : v,
        index: p,
        offset: d
      } : null;
    }).filter(Wt);
  }
}, Ii = R([Ee, Ku, Ci, qo, Ty, jy, xt], O4), ji = R(Kt, Ci, (e, t) => {
  if (!(e == null || t == null))
    return Af(Af({}, e), {}, {
      scale: t
    });
}), E4 = R([Kt, Go, Ey, DO], ky), C4 = R([E4], Zm), GY = R((e, t, r) => Ay(e, r), C4, (e, t) => {
  if (!(e == null || t == null))
    return Af(Af({}, e), {}, {
      scale: t
    });
}), I4 = R([Ee, fd, dd], (e, t, r) => {
  switch (e) {
    case "horizontal":
      return t.some((n) => n.reversed) ? "right-to-left" : "left-to-right";
    case "vertical":
      return r.some((n) => n.reversed) ? "bottom-to-top" : "top-to-bottom";
    // TODO: make this better. For now, right arrow triggers "forward", left arrow "back"
    // however, the tooltip moves an unintuitive direction because of how the indices are rendered
    case "centric":
    case "radial":
      return "left-to-right";
    default:
      return;
  }
}), j4 = (e, t, r) => {
  var n;
  return (n = e.renderedTicks[t]) === null || n === void 0 ? void 0 : n[r];
};
R([j4], (e) => {
  if (!(!e || e.length === 0))
    return (t) => {
      var r, n = 1 / 0, a = e[0];
      for (var l of e) {
        var u = Math.abs(l.coordinate - t);
        u < n && (n = u, a = l);
      }
      return (r = a) === null || r === void 0 ? void 0 : r.value;
    };
});
var UO = (e) => e.options.defaultTooltipEventType, KO = (e) => e.options.validateTooltipEventTypes;
function HO(e, t, r) {
  if (e == null)
    return t;
  var n = e ? "axis" : "item";
  return r == null ? t : r.includes(n) ? n : t;
}
function Yu(e, t) {
  var r = UO(e), n = KO(e);
  return HO(t, r, n);
}
function qY(e) {
  return ce((t) => Yu(t, e));
}
var VO = (e, t) => {
  var r, n = Number(t);
  if (!(hn(n) || t == null))
    return n >= 0 ? e == null || (r = e[n]) === null || r === void 0 ? void 0 : r.value : void 0;
}, T4 = (e) => e.tooltip.settings, wi = {
  active: !1,
  index: null,
  dataKey: void 0,
  graphicalItemId: void 0,
  coordinate: void 0
}, M4 = {
  itemInteraction: {
    click: wi,
    hover: wi
  },
  axisInteraction: {
    click: wi,
    hover: wi
  },
  keyboardInteraction: wi,
  syncInteraction: {
    active: !1,
    index: null,
    dataKey: void 0,
    label: void 0,
    coordinate: void 0,
    sourceViewBox: void 0,
    graphicalItemId: void 0
  },
  tooltipItemPayloads: [],
  settings: {
    shared: void 0,
    trigger: "hover",
    axisId: 0,
    active: !1,
    defaultIndex: void 0
  }
}, YO = Ot({
  name: "tooltip",
  initialState: M4,
  reducers: {
    addTooltipEntrySettings: {
      reducer(e, t) {
        e.tooltipItemPayloads.push(De(t.payload));
      },
      prepare: Ze()
    },
    replaceTooltipEntrySettings: {
      reducer(e, t) {
        var r = t.payload, n = r.prev, a = r.next, l = kr(e).tooltipItemPayloads.indexOf(De(n));
        l > -1 && (e.tooltipItemPayloads[l] = De(a));
      },
      prepare: Ze()
    },
    removeTooltipEntrySettings: {
      reducer(e, t) {
        var r = kr(e).tooltipItemPayloads.indexOf(De(t.payload));
        r > -1 && e.tooltipItemPayloads.splice(r, 1);
      },
      prepare: Ze()
    },
    setTooltipSettingsState(e, t) {
      e.settings = t.payload;
    },
    setActiveMouseOverItemIndex(e, t) {
      e.syncInteraction.active = !1, e.syncInteraction.sourceViewBox = void 0, e.keyboardInteraction.active = !1, e.itemInteraction.hover.active = !0, e.itemInteraction.hover.index = t.payload.activeIndex, e.itemInteraction.hover.dataKey = t.payload.activeDataKey, e.itemInteraction.hover.graphicalItemId = t.payload.activeGraphicalItemId, e.itemInteraction.hover.coordinate = t.payload.activeCoordinate;
    },
    mouseLeaveChart(e) {
      e.itemInteraction.hover.active = !1, e.axisInteraction.hover.active = !1;
    },
    mouseLeaveItem(e) {
      e.itemInteraction.hover.active = !1;
    },
    setActiveClickItemIndex(e, t) {
      e.syncInteraction.active = !1, e.syncInteraction.sourceViewBox = void 0, e.itemInteraction.click.active = !0, e.keyboardInteraction.active = !1, e.itemInteraction.click.index = t.payload.activeIndex, e.itemInteraction.click.dataKey = t.payload.activeDataKey, e.itemInteraction.click.graphicalItemId = t.payload.activeGraphicalItemId, e.itemInteraction.click.coordinate = t.payload.activeCoordinate;
    },
    setMouseOverAxisIndex(e, t) {
      e.syncInteraction.active = !1, e.syncInteraction.sourceViewBox = void 0, e.axisInteraction.hover.active = !0, e.keyboardInteraction.active = !1, e.axisInteraction.hover.index = t.payload.activeIndex, e.axisInteraction.hover.dataKey = t.payload.activeDataKey, e.axisInteraction.hover.coordinate = t.payload.activeCoordinate;
    },
    setMouseClickAxisIndex(e, t) {
      e.syncInteraction.active = !1, e.syncInteraction.sourceViewBox = void 0, e.keyboardInteraction.active = !1, e.axisInteraction.click.active = !0, e.axisInteraction.click.index = t.payload.activeIndex, e.axisInteraction.click.dataKey = t.payload.activeDataKey, e.axisInteraction.click.coordinate = t.payload.activeCoordinate;
    },
    setSyncInteraction(e, t) {
      e.syncInteraction = t.payload;
    },
    setKeyboardInteraction(e, t) {
      e.keyboardInteraction.active = t.payload.active, e.keyboardInteraction.index = t.payload.activeIndex, e.keyboardInteraction.coordinate = t.payload.activeCoordinate;
    }
  }
}), Ir = YO.actions, D4 = Ir.addTooltipEntrySettings, N4 = Ir.replaceTooltipEntrySettings, $4 = Ir.removeTooltipEntrySettings, XY = Ir.setTooltipSettingsState, GO = Ir.setActiveMouseOverItemIndex, R4 = Ir.mouseLeaveItem, My = Ir.mouseLeaveChart, L4 = Ir.setActiveClickItemIndex, qO = Ir.setMouseOverAxisIndex, z4 = Ir.setMouseClickAxisIndex, po = Ir.setSyncInteraction, Of = Ir.setKeyboardInteraction, F4 = YO.reducer;
function Zw(e, t) {
  var r = Object.keys(e);
  if (Object.getOwnPropertySymbols) {
    var n = Object.getOwnPropertySymbols(e);
    t && (n = n.filter(function(a) {
      return Object.getOwnPropertyDescriptor(e, a).enumerable;
    })), r.push.apply(r, n);
  }
  return r;
}
function bc(e) {
  for (var t = 1; t < arguments.length; t++) {
    var r = arguments[t] != null ? arguments[t] : {};
    t % 2 ? Zw(Object(r), !0).forEach(function(n) {
      B4(e, n, r[n]);
    }) : Object.getOwnPropertyDescriptors ? Object.defineProperties(e, Object.getOwnPropertyDescriptors(r)) : Zw(Object(r)).forEach(function(n) {
      Object.defineProperty(e, n, Object.getOwnPropertyDescriptor(r, n));
    });
  }
  return e;
}
function B4(e, t, r) {
  return (t = W4(t)) in e ? Object.defineProperty(e, t, { value: r, enumerable: !0, configurable: !0, writable: !0 }) : e[t] = r, e;
}
function W4(e) {
  var t = U4(e, "string");
  return typeof t == "symbol" ? t : t + "";
}
function U4(e, t) {
  if (typeof e != "object" || !e) return e;
  var r = e[Symbol.toPrimitive];
  if (r !== void 0) {
    var n = r.call(e, t);
    if (typeof n != "object") return n;
    throw new TypeError("@@toPrimitive must return a primitive value.");
  }
  return (t === "string" ? String : Number)(e);
}
function K4(e, t, r) {
  return t === "axis" ? r === "click" ? e.axisInteraction.click : e.axisInteraction.hover : r === "click" ? e.itemInteraction.click : e.itemInteraction.hover;
}
function H4(e) {
  return e.index != null;
}
var XO = (e, t, r, n) => {
  if (t == null)
    return wi;
  var a = K4(e, t, r);
  if (a == null)
    return wi;
  if (a.active)
    return a;
  if (e.keyboardInteraction.active)
    return e.keyboardInteraction;
  if (e.syncInteraction.active && e.syncInteraction.index != null)
    return e.syncInteraction;
  var l = e.settings.active === !0;
  if (H4(a)) {
    if (l)
      return bc(bc({}, a), {}, {
        active: !0
      });
  } else if (n != null)
    return {
      active: !0,
      coordinate: void 0,
      dataKey: void 0,
      index: n,
      graphicalItemId: void 0
    };
  return bc(bc({}, wi), {}, {
    coordinate: a.coordinate
  });
};
function V4(e) {
  if (typeof e == "number")
    return Number.isFinite(e) ? e : void 0;
  if (e instanceof Date) {
    var t = e.valueOf();
    return Number.isFinite(t) ? t : void 0;
  }
  var r = Number(e);
  return Number.isFinite(r) ? r : void 0;
}
function Y4(e, t) {
  var r = V4(e), n = t[0], a = t[1];
  if (r === void 0)
    return !1;
  var l = Math.min(n, a), u = Math.max(n, a);
  return r >= l && r <= u;
}
function G4(e, t, r) {
  if (r == null || t == null)
    return !0;
  var n = Je(e, t);
  return n == null || !cn(r) ? !0 : Y4(n, r);
}
var su = (e, t, r, n) => {
  var a = e == null ? void 0 : e.index;
  if (a == null)
    return null;
  var l = Number(a);
  if (!Ae(l))
    return a;
  var u = 0, s = 1 / 0;
  t.length > 0 && (s = t.length - 1);
  var f = Math.max(u, Math.min(l, s)), d = t[f];
  return d == null || G4(d, r, n) ? String(f) : null;
};
function Qw(e, t) {
  var r = Object.keys(e);
  if (Object.getOwnPropertySymbols) {
    var n = Object.getOwnPropertySymbols(e);
    t && (n = n.filter(function(a) {
      return Object.getOwnPropertyDescriptor(e, a).enumerable;
    })), r.push.apply(r, n);
  }
  return r;
}
function Ql(e) {
  for (var t = 1; t < arguments.length; t++) {
    var r = arguments[t] != null ? arguments[t] : {};
    t % 2 ? Qw(Object(r), !0).forEach(function(n) {
      q4(e, n, r[n]);
    }) : Object.getOwnPropertyDescriptors ? Object.defineProperties(e, Object.getOwnPropertyDescriptors(r)) : Qw(Object(r)).forEach(function(n) {
      Object.defineProperty(e, n, Object.getOwnPropertyDescriptor(r, n));
    });
  }
  return e;
}
function q4(e, t, r) {
  return (t = X4(t)) in e ? Object.defineProperty(e, t, { value: r, enumerable: !0, configurable: !0, writable: !0 }) : e[t] = r, e;
}
function X4(e) {
  var t = Z4(e, "string");
  return typeof t == "symbol" ? t : t + "";
}
function Z4(e, t) {
  if (typeof e != "object" || !e) return e;
  var r = e[Symbol.toPrimitive];
  if (r !== void 0) {
    var n = r.call(e, t);
    if (typeof n != "object") return n;
    throw new TypeError("@@toPrimitive must return a primitive value.");
  }
  return (t === "string" ? String : Number)(e);
}
var Dy = (e, t, r, n, a, l, u, s) => {
  if (l != null) {
    var f = u[0], d = f == null ? void 0 : f.getPosition(l);
    if (d != null)
      return d;
    var v = a == null ? void 0 : a[Number(l)];
    if (v)
      switch (r) {
        case "horizontal":
          return {
            x: v.coordinate,
            y: (n.top + t) / 2
          };
        case "radial": {
          if (s) {
            var p = s.cx, y = s.cy, b = s.innerRadius, k = s.outerRadius, S = s.startAngle, w = s.endAngle, _ = v.coordinate, O = (S + w) / 2;
            return Ql(Ql({}, Ei(p, y, k, O)), {}, {
              cx: p,
              cy: y,
              radius: _,
              angle: O,
              startAngle: S,
              endAngle: w,
              innerRadius: b,
              outerRadius: k,
              clockWise: !1
            });
          }
          return {
            x: (n.left + e) / 2,
            y: v.coordinate
          };
        }
        case "centric": {
          if (s == null)
            return;
          var E = s.cx, P = s.cy, I = s.outerRadius, C = v.coordinate;
          return Ql(Ql(Ql({}, s), Ei(E, P, I, C)), {}, {
            angle: C,
            radius: I
          });
        }
        default:
          return {
            x: (n.left + e) / 2,
            y: v.coordinate
          };
      }
  }
}, Q4 = (e) => !yn(e.zoom.x) || !yn(e.zoom.y), ZO = (e, t, r, n) => {
  if (t === "axis")
    return e.tooltipItemPayloads;
  if (e.tooltipItemPayloads.length === 0)
    return [];
  var a;
  if (r === "hover" ? a = e.itemInteraction.hover.graphicalItemId : a = e.itemInteraction.click.graphicalItemId, e.syncInteraction.active && a == null)
    return e.tooltipItemPayloads;
  if (a == null && (n != null || e.keyboardInteraction.active)) {
    var l = e.tooltipItemPayloads[0];
    return l != null ? [l] : [];
  }
  return e.tooltipItemPayloads.filter((u) => {
    var s;
    return ((s = u.settings) === null || s === void 0 ? void 0 : s.graphicalItemId) === a;
  });
}, QO = (e) => e.options.tooltipPayloadSearcher, Xo = (e) => e.tooltip;
function Jw(e, t) {
  var r = Object.keys(e);
  if (Object.getOwnPropertySymbols) {
    var n = Object.getOwnPropertySymbols(e);
    t && (n = n.filter(function(a) {
      return Object.getOwnPropertyDescriptor(e, a).enumerable;
    })), r.push.apply(r, n);
  }
  return r;
}
function wc(e) {
  for (var t = 1; t < arguments.length; t++) {
    var r = arguments[t] != null ? arguments[t] : {};
    t % 2 ? Jw(Object(r), !0).forEach(function(n) {
      J4(e, n, r[n]);
    }) : Object.getOwnPropertyDescriptors ? Object.defineProperties(e, Object.getOwnPropertyDescriptors(r)) : Jw(Object(r)).forEach(function(n) {
      Object.defineProperty(e, n, Object.getOwnPropertyDescriptor(r, n));
    });
  }
  return e;
}
function J4(e, t, r) {
  return (t = e5(t)) in e ? Object.defineProperty(e, t, { value: r, enumerable: !0, configurable: !0, writable: !0 }) : e[t] = r, e;
}
function e5(e) {
  var t = t5(e, "string");
  return typeof t == "symbol" ? t : t + "";
}
function t5(e, t) {
  if (typeof e != "object" || !e) return e;
  var r = e[Symbol.toPrimitive];
  if (r !== void 0) {
    var n = r.call(e, t);
    if (typeof n != "object") return n;
    throw new TypeError("@@toPrimitive must return a primitive value.");
  }
  return (t === "string" ? String : Number)(e);
}
function r5(e, t) {
  return o5(e) || a5(e, t) || i5(e, t) || n5();
}
function n5() {
  throw new TypeError(`Invalid attempt to destructure non-iterable instance.
In order to be iterable, non-array objects must have a [Symbol.iterator]() method.`);
}
function i5(e, t) {
  if (e) {
    if (typeof e == "string") return eS(e, t);
    var r = {}.toString.call(e).slice(8, -1);
    return r === "Object" && e.constructor && (r = e.constructor.name), r === "Map" || r === "Set" ? Array.from(e) : r === "Arguments" || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(r) ? eS(e, t) : void 0;
  }
}
function eS(e, t) {
  (t == null || t > e.length) && (t = e.length);
  for (var r = 0, n = Array(t); r < t; r++) n[r] = e[r];
  return n;
}
function a5(e, t) {
  var r = e == null ? null : typeof Symbol < "u" && e[Symbol.iterator] || e["@@iterator"];
  if (r != null) {
    var n, a, l, u, s = [], f = !0, d = !1;
    try {
      if (l = (r = r.call(e)).next, t !== 0) for (; !(f = (n = l.call(r)).done) && (s.push(n.value), s.length !== t); f = !0) ;
    } catch (v) {
      d = !0, a = v;
    } finally {
      try {
        if (!f && r.return != null && (u = r.return(), Object(u) !== u)) return;
      } finally {
        if (d) throw a;
      }
    }
    return s;
  }
}
function o5(e) {
  if (Array.isArray(e)) return e;
}
function l5(e) {
  if (typeof e == "string" || typeof e == "number")
    return e;
}
function u5(e) {
  if (typeof e == "string" || typeof e == "number" || typeof e == "boolean")
    return e;
}
function s5(e) {
  if (typeof e == "string" || typeof e == "number")
    return e;
  if (typeof e == "function")
    return (t) => e(t);
}
function tS(e) {
  if (typeof e == "string")
    return e;
}
function rS(e) {
  if (!(e == null || typeof e != "object")) {
    var t = "name" in e ? l5(e.name) : void 0, r = "unit" in e ? u5(e.unit) : void 0, n = "dataKey" in e ? s5(e.dataKey) : void 0, a = "payload" in e ? e.payload : void 0, l = "color" in e ? tS(e.color) : void 0, u = Ur(e).color, s = "stroke" in e ? tS(e.stroke) : void 0;
    return {
      name: t,
      unit: r,
      dataKey: n,
      payload: a,
      color: l,
      fill: u,
      stroke: s
    };
  }
}
function c5(e, t) {
  return e ?? t;
}
var JO = (e, t, r, n, a, l, u) => {
  if (!(t == null || l == null)) {
    var s = r.chartData, f = r.computedData, d = $_(r), v = r5(d, 2), p = v[0], y = v[1], b = [];
    return e.reduce((k, S) => {
      var w, _ = S.dataDefinedOnItem, O = S.settings, E = S.getEntryColor, P = c5(_, s), I = Array.isArray(P) ? m_(P, p, y) : P, C = (w = O == null ? void 0 : O.dataKey) !== null && w !== void 0 ? w : n, T = O == null ? void 0 : O.nameKey, $;
      if (n && Array.isArray(I) && /*
       * findEntryInArray won't work for Scatter because Scatter provides an array of arrays
       * as tooltip payloads and findEntryInArray is not prepared to handle that.
       * Sad but also ScatterChart only allows 'item' tooltipEventType
       * and also this is only a problem if there are multiple Scatters and each has its own data array
       * so let's fix that some other time.
       */
      !Array.isArray(I[0]) && /*
       * If the tooltipEventType is 'axis', we should search for the dataKey in the sliced data
       * because thanks to allowDuplicatedCategory=false, the order of elements in the array
       * no longer matches the order of elements in the original data
       * and so we need to search by the active dataKey + label rather than by index.
       *
       * The same happens if multiple graphical items are present in the chart
       * and each of them has its own data array. Those arrays get concatenated
       * and again the tooltip index no longer matches the original data.
       *
       * On the other hand the tooltipEventType 'item' should always search by index
       * because we get the index from interacting over the individual elements
       * which is always accurate, irrespective of the allowDuplicatedCategory setting.
       */
      u === "axis" ? $ = Uk(I, n, a) : $ = l(I, t, f, T), Array.isArray($))
        $.forEach((oe) => {
          var H, re, G, M = rS(oe), K = M == null ? void 0 : M.name, ae = M == null ? void 0 : M.dataKey, ie = M == null ? void 0 : M.payload, ve = wc(wc({}, O), {}, {
            name: K,
            unit: M == null ? void 0 : M.unit,
            // Preserve item-level color/fill from graphical items.
            color: (H = M == null ? void 0 : M.color) !== null && H !== void 0 ? H : O.color,
            fill: (re = M == null ? void 0 : M.fill) !== null && re !== void 0 ? re : O.fill,
            stroke: (G = M == null ? void 0 : M.stroke) !== null && G !== void 0 ? G : O.stroke
          });
          k.push(Xb({
            tooltipEntrySettings: ve,
            dataKey: ae,
            payload: ie,
            value: Je(ie, ae),
            name: K == null ? void 0 : String(K)
          }));
        });
      else {
        var B, F, q, W, Q, V = O.ignoreDataEntryColors ? void 0 : rS($), le = E == null ? (B = (F = V == null ? void 0 : V.color) !== null && F !== void 0 ? F : V == null ? void 0 : V.fill) !== null && B !== void 0 ? B : V == null ? void 0 : V.stroke : E($), se = wc(wc({}, O), {}, {
          color: le ?? O.color,
          fill: (q = V == null ? void 0 : V.fill) !== null && q !== void 0 ? q : O.fill,
          stroke: (W = V == null ? void 0 : V.stroke) !== null && W !== void 0 ? W : O.stroke
        });
        k.push(Xb({
          tooltipEntrySettings: se,
          dataKey: C,
          payload: $,
          // getValueByDataKey does not validate the output type
          value: Je($, C),
          // getValueByDataKey does not validate the output type
          name: (Q = Je($, T)) !== null && Q !== void 0 ? Q : O == null ? void 0 : O.name
        }));
      }
      return k;
    }, b);
  }
}, f5 = {
  FunnelChart: "independent",
  PieChart: "uniform",
  RadarChart: "uniform",
  RadialBarChart: "uniform",
  Sankey: "independent",
  Sunburst: "uniform",
  Treemap: "independent"
};
function d5(e) {
  return (e.startRatio + e.endRatio) / 2;
}
function nS(e, t) {
  var r = Math.max(Math.min(t, 1), 0);
  if (!Number.isFinite(r) || r <= 0)
    return uu(e);
  var n = d5(e), a = n - r / 2, l = n + r / 2;
  return uu({
    startRatio: a,
    endRatio: l
  });
}
function h5(e) {
  var t = _a(e.x), r = _a(e.y), n = Math.min(t, r);
  return !Number.isFinite(n) || n >= 1 ? {
    x: un,
    y: un
  } : {
    x: nS(e.x, n),
    y: nS(e.y, n)
  };
}
function v5(e, t) {
  var r = e == null ? void 0 : f5[e];
  if (r != null)
    return r === "uniform" ? h5(t) : t;
}
function p5(e, t) {
  if (e.width <= 0 || e.height <= 0 || yn(t.x) && yn(t.y))
    return null;
  var r = 1 / _a(t.x), n = 1 / _a(t.y), a = -e.x - t.x.startRatio * e.width, l = -e.y - t.y.startRatio * e.height;
  return "translate(".concat(e.x, " ").concat(e.y, ") scale(").concat(r, " ").concat(n, ") translate(").concat(a, " ").concat(l, ")");
}
function m5(e, t, r) {
  if (e != null) {
    var n = p5(t, r);
    if (n == null)
      return e;
    var a = 1 / _a(r.x), l = 1 / _a(r.y);
    return {
      x: t.x + (e.x - t.x - r.x.startRatio * t.width) * a,
      y: t.y + (e.y - t.y - r.y.startRatio * t.height) * l
    };
  }
}
function y5(e, t, r, n) {
  var a = v5(r, n);
  return a == null ? e : m5(e, t, a);
}
var Ny = R([It, aO, xd], tO), g5 = R([ht, Wo], oO), Ta = R([oP, It, g5], uO, {
  memoizeOptions: {
    resultEqualityCheck: Pd
  }
}), x5 = R([Ta], (e) => e.filter(_d)), eE = R([Ta], fO, {
  memoizeOptions: {
    resultEqualityCheck: Pd
  }
}), b5 = R([Ta], (e) => e.some((t) => !t.data)), Oa = R([eE, Kr], hO), w5 = R([x5, Kr, It], rP), $y = R([Oa, It, Ta, Kr, b5, eE, Ee, ht], vO), tE = R([It], Oy), S5 = R([It], (e) => e.allowDataOverflow), rE = R([tE, S5], N_), k5 = R([Ta], (e) => e.filter(_d)), A5 = R([w5, k5, gd, X_], mO), _5 = R([A5, Kr, ht, rE, Vu], yO), P5 = R([Ta], cO), O5 = R([Oa, It, P5, Vu, ht, WR, Ee], bO, {
  memoizeOptions: {
    resultEqualityCheck: zu
  }
}), E5 = R([wO, ht, Wo], Yo), C5 = R([E5, ht], AO), I5 = R([SO, ht, Wo], Yo), j5 = R([I5, ht], _O), T5 = R([kO, ht, Wo], Yo), M5 = R([T5, ht], PO), D5 = R([C5, M5, j5], Pf), N5 = R([It, tE, rE, _5, O5, D5, Ee, ht], OO), To = R([It, Ee, Oa, $y, gd, ht, N5], EO), $5 = R([To, It, Ny], CO), R5 = R([It, To, $5, ht], IO), L5 = (e) => {
  var t = ht(e), r = Wo(e), n = !1;
  return qo(e, t, r, n);
}, Ry = R([It, L5], bd), z5 = R([Ry, ht, (e) => e.zoom], (e, t, r) => {
  if (e == null)
    return e;
  var n = un;
  return t === "xAxis" ? n = r.x : t === "yAxis" && (n = r.y), yn(n) ? e : sP(e, n);
}), F5 = R([It, Ny, R5, z5], ky), B5 = R([F5], Zm), W5 = R([Ee, $y, It, ht], BO), U5 = R([Ee, $y, It, ht], $O), K5 = (e, t, r, n, a, l, u, s) => {
  if (t) {
    var f = t.type, d = gn(e, s);
    if (n) {
      var v = r === "scaleBand" && n.bandwidth ? n.bandwidth() / 2 : 2, p = f === "category" && n.bandwidth ? n.bandwidth() / v : 0;
      return s === "angleAxis" && a != null && (a == null ? void 0 : a.length) >= 2 && (p = a[0] > a[1] ? 2 * p : 0), d && u ? u.map((y, b) => {
        var k = n.map(y);
        return Ae(k) ? {
          coordinate: k + p,
          value: y,
          index: b,
          offset: p
        } : null;
      }).filter(Wt) : n.domain().map((y, b) => {
        var k = n.map(y);
        return Ae(k) ? {
          coordinate: k + p,
          // @ts-expect-error can't use Date as an index
          value: l ? l[y] : y,
          index: b,
          offset: p
        } : null;
      }).filter(Wt);
    }
  }
}, Xn = R([Ee, It, Ny, B5, Ry, W5, U5, ht], K5), Ly = R([UO, KO, T4], (e, t, r) => HO(r.shared, e, t)), nE = (e) => e.tooltip.settings.trigger, zy = (e) => e.tooltip.settings.defaultIndex, Gu = R([Xo, Ly, nE, zy], XO), Ti = R([Gu, Oa, jo, To], su), iE = R([Xn, Ti], VO), aE = R([Gu], (e) => {
  if (e)
    return e.dataKey;
}), H5 = R([Gu], (e) => {
  if (e)
    return e.graphicalItemId;
}), Fy = R([Xo, Ly, nE, zy], ZO), V5 = R([xn, bn, Ee, dt, Xn, zy, Fy, Lu], Dy), Y5 = R([xn, bn, Ee, dt, Xn, Ti, Fy, Lu], (e, t, r, n, a, l, u, s) => Dy(e, t, r, n, a, l ?? void 0, u, s)), G5 = R([Gu, V5, Y5, Ee, Q4], (e, t, r, n, a) => {
  var l = e == null ? void 0 : e.coordinate;
  return a && r != null ? l != null && (n === "horizontal" || n === "vertical") ? n === "horizontal" ? {
    x: r.x,
    y: l.y
  } : {
    x: l.x,
    y: r.y
  } : r : l || t;
}), q5 = R([G5, xd, dt, (e) => e.zoom], (e, t, r, n) => e == null || r == null ? e : y5(e, {
  x: r.left,
  y: r.top,
  width: r.width,
  height: r.height
}, t, n)), X5 = R([Gu], (e) => {
  var t;
  return (t = e == null ? void 0 : e.active) !== null && t !== void 0 ? t : !1;
}), Z5 = R([Fy, Ti, Kr, jo, iE, QO, Ly], JO), Q5 = R([Z5], (e) => {
  if (e != null) {
    var t = e.map((r) => r.payload).filter((r) => r != null);
    return Array.from(new Set(t));
  }
});
function iS(e, t) {
  var r = Object.keys(e);
  if (Object.getOwnPropertySymbols) {
    var n = Object.getOwnPropertySymbols(e);
    t && (n = n.filter(function(a) {
      return Object.getOwnPropertyDescriptor(e, a).enumerable;
    })), r.push.apply(r, n);
  }
  return r;
}
function lo(e) {
  for (var t = 1; t < arguments.length; t++) {
    var r = arguments[t] != null ? arguments[t] : {};
    t % 2 ? iS(Object(r), !0).forEach(function(n) {
      J5(e, n, r[n]);
    }) : Object.getOwnPropertyDescriptors ? Object.defineProperties(e, Object.getOwnPropertyDescriptors(r)) : iS(Object(r)).forEach(function(n) {
      Object.defineProperty(e, n, Object.getOwnPropertyDescriptor(r, n));
    });
  }
  return e;
}
function J5(e, t, r) {
  return (t = eB(t)) in e ? Object.defineProperty(e, t, { value: r, enumerable: !0, configurable: !0, writable: !0 }) : e[t] = r, e;
}
function eB(e) {
  var t = tB(e, "string");
  return typeof t == "symbol" ? t : t + "";
}
function tB(e, t) {
  if (typeof e != "object" || !e) return e;
  var r = e[Symbol.toPrimitive];
  if (r !== void 0) {
    var n = r.call(e, t);
    if (typeof n != "object") return n;
    throw new TypeError("@@toPrimitive must return a primitive value.");
  }
  return (t === "string" ? String : Number)(e);
}
var rB = (e, t, r, n) => {
  var a = t.find((l) => l && l.index === r);
  if (a) {
    if (e === "horizontal")
      return {
        x: a.coordinate,
        y: n.relativeY
      };
    if (e === "vertical")
      return {
        x: n.relativeX,
        y: a.coordinate
      };
  }
  return {
    x: 0,
    y: 0
  };
}, nB = (e, t, r, n) => {
  var a = t.find((d) => d && d.index === r);
  if (a) {
    if (e === "centric") {
      var l = a.coordinate, u = n.radius;
      return lo(lo(lo({}, n), Ei(n.cx, n.cy, u, l)), {}, {
        angle: l,
        radius: u
      });
    }
    var s = a.coordinate, f = n.angle;
    return lo(lo(lo({}, n), Ei(n.cx, n.cy, s, f)), {}, {
      angle: f,
      radius: s
    });
  }
  return {
    angle: 0,
    clockWise: !1,
    cx: 0,
    cy: 0,
    endAngle: 0,
    innerRadius: 0,
    outerRadius: 0,
    radius: 0,
    startAngle: 0,
    x: 0,
    y: 0
  };
};
function iB(e, t) {
  var r = e.relativeX, n = e.relativeY;
  return r >= t.left && r <= t.left + t.width && n >= t.top && n <= t.top + t.height;
}
var oE = (e, t, r, n, a) => {
  var l, u = (l = t == null ? void 0 : t.length) !== null && l !== void 0 ? l : 0;
  if (u <= 1 || e == null)
    return 0;
  if (n === "angleAxis" && a != null && Math.abs(Math.abs(a[1] - a[0]) - 360) <= 1e-6)
    for (var s = a[1] - a[0], f = (le, se, oe) => [e, e + s, e - s].some((H) => (oe ? H >= le : H > le) && H <= se), d = 0; d < u; d++) {
      var v, p, y, b, k, S = d > 0 ? (v = r[d - 1]) === null || v === void 0 ? void 0 : v.coordinate : (p = r[u - 1]) === null || p === void 0 ? void 0 : p.coordinate, w = (y = r[d]) === null || y === void 0 ? void 0 : y.coordinate, _ = d >= u - 1 ? (b = r[0]) === null || b === void 0 ? void 0 : b.coordinate : (k = r[d + 1]) === null || k === void 0 ? void 0 : k.coordinate, O = void 0;
      if (!(S == null || w == null || _ == null))
        if (an(w - S) !== an(_ - w)) {
          var E = [];
          if (an(_ - w) === an(a[1] - a[0])) {
            O = _;
            var P = w + a[1] - a[0];
            E[0] = Math.min(P, (P + S) / 2), E[1] = Math.max(P, (P + S) / 2);
          } else {
            O = S;
            var I = _ + a[1] - a[0];
            E[0] = Math.min(w, (I + w) / 2), E[1] = Math.max(w, (I + w) / 2);
          }
          var C = [Math.min(w, (O + w) / 2), Math.max(w, (O + w) / 2)];
          if (f(C[0], C[1], !1) || f(E[0], E[1], !0)) {
            var T;
            return (T = r[d]) === null || T === void 0 ? void 0 : T.index;
          }
        } else {
          var $ = Math.min(S, _), B = Math.max(S, _);
          if (f(($ + w) / 2, (B + w) / 2, !1)) {
            var F;
            return (F = r[d]) === null || F === void 0 ? void 0 : F.index;
          }
        }
    }
  else if (t)
    for (var q = 0; q < u; q++) {
      var W = t[q];
      if (W != null) {
        var Q = t[q + 1], V = t[q - 1];
        if (q === 0 && Q != null && e <= (W.coordinate + Q.coordinate) / 2 || q === u - 1 && V != null && e > (W.coordinate + V.coordinate) / 2 || q > 0 && q < u - 1 && V != null && Q != null && e > (W.coordinate + V.coordinate) / 2 && e <= (W.coordinate + Q.coordinate) / 2)
          return W.index;
      }
    }
  return -1;
}, aB = () => ce(xd), By = (e, t) => t, lE = (e, t, r) => r, Wy = (e, t, r, n) => n, oB = R(Xn, (e) => Om(e, (t) => t.coordinate)), Uy = R([Xo, By, lE, Wy], XO), Ky = R([Uy, Oa, jo, To], su), lB = (e, t, r) => {
  if (t != null) {
    var n = Xo(e);
    return t === "axis" ? r === "hover" ? n.axisInteraction.hover.dataKey : n.axisInteraction.click.dataKey : r === "hover" ? n.itemInteraction.hover.dataKey : n.itemInteraction.click.dataKey;
  }
}, uE = R([Xo, By, lE, Wy], ZO), Ef = R([xn, bn, Ee, dt, Xn, Wy, uE, Lu], Dy), ZY = R([Uy, Ef], (e, t) => {
  var r;
  return (r = e.coordinate) !== null && r !== void 0 ? r : t;
}), uB = R([Xn, Ky], VO), QY = R([uE, Ky, Kr, jo, uB, QO, By], JO), JY = R([Uy, Ky], (e, t) => ({
  isActive: e.active && t != null,
  activeIndex: t
})), sB = (e, t, r, n, a, l, u) => {
  if (!(!e || !r || !n || !a) && iB(e, u)) {
    var s = IN(e, t), f = oE(s, l, a, r, n), d = rB(t, a, f, e);
    return {
      activeIndex: String(f),
      activeCoordinate: d
    };
  }
}, cB = (e, t, r, n, a, l, u) => {
  if (!(!e || !n || !a || !l || !r)) {
    var s = zR(e, r);
    if (s) {
      var f = jN(s, t), d = oE(f, u, l, n, a), v = nB(t, l, d, s);
      return {
        activeIndex: String(d),
        activeCoordinate: v
      };
    }
  }
}, fB = (e, t, r, n, a, l, u, s) => {
  if (!(!e || !t || !n || !a || !l))
    return t === "horizontal" || t === "vertical" ? sB(e, t, n, a, l, u, s) : cB(e, t, r, n, a, l, u);
}, dB = R([dt], (e) => ({
  top: e.top,
  bottom: e.bottom,
  left: e.left,
  right: e.right
})), hB = R([dB, xn, bn], (e, t, r) => {
  if (!(!e || t == null || r == null))
    return {
      x: e.left,
      y: e.top,
      width: Math.max(0, t - e.left - e.right),
      height: Math.max(0, r - e.top - e.bottom)
    };
}), Hy = () => ce(hB), vB = () => ce(Q5);
function pB(e, t) {
  return xB(e) || gB(e, t) || yB(e, t) || mB();
}
function mB() {
  throw new TypeError(`Invalid attempt to destructure non-iterable instance.
In order to be iterable, non-array objects must have a [Symbol.iterator]() method.`);
}
function yB(e, t) {
  if (e) {
    if (typeof e == "string") return aS(e, t);
    var r = {}.toString.call(e).slice(8, -1);
    return r === "Object" && e.constructor && (r = e.constructor.name), r === "Map" || r === "Set" ? Array.from(e) : r === "Arguments" || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(r) ? aS(e, t) : void 0;
  }
}
function aS(e, t) {
  (t == null || t > e.length) && (t = e.length);
  for (var r = 0, n = Array(t); r < t; r++) n[r] = e[r];
  return n;
}
function gB(e, t) {
  var r = e == null ? null : typeof Symbol < "u" && e[Symbol.iterator] || e["@@iterator"];
  if (r != null) {
    var n, a, l, u, s = [], f = !0, d = !1;
    try {
      if (l = (r = r.call(e)).next, t !== 0) for (; !(f = (n = l.call(r)).done) && (s.push(n.value), s.length !== t); f = !0) ;
    } catch (v) {
      d = !0, a = v;
    } finally {
      try {
        if (!f && r.return != null && (u = r.return(), Object(u) !== u)) return;
      } finally {
        if (d) throw a;
      }
    }
    return s;
  }
}
function xB(e) {
  if (Array.isArray(e)) return e;
}
var sE = /* @__PURE__ */ x.createContext(void 0), bB = (e) => {
  var t = e.children, r = x.useState("".concat(Bc("recharts"), "-clip")), n = pB(r, 1), a = n[0], l = Hy();
  if (l == null)
    return null;
  var u = l.x, s = l.y, f = l.width, d = l.height;
  return /* @__PURE__ */ x.createElement(sE.Provider, {
    value: a
  }, /* @__PURE__ */ x.createElement("defs", null, /* @__PURE__ */ x.createElement("clipPath", {
    id: a
  }, /* @__PURE__ */ x.createElement("rect", {
    x: u,
    y: s,
    height: d,
    width: f
  }))), t);
}, cE = () => x.useContext(sE), wB = R((e) => e.zIndex.zIndexMap, (e, t) => t, (e, t, r) => r, (e, t, r) => {
  if (t != null) {
    var n = e[t];
    if (n != null)
      return r ? n.panoramaElement : n.element;
  }
}), SB = R((e) => e.zIndex.zIndexMap, (e) => {
  var t = Object.keys(e).map((n) => parseInt(n, 10)).concat(Object.values(gt)), r = Array.from(new Set(t));
  return r.sort((n, a) => n - a);
}, {
  memoizeOptions: {
    resultEqualityCheck: vL
  }
});
function oS(e, t) {
  var r = Object.keys(e);
  if (Object.getOwnPropertySymbols) {
    var n = Object.getOwnPropertySymbols(e);
    t && (n = n.filter(function(a) {
      return Object.getOwnPropertyDescriptor(e, a).enumerable;
    })), r.push.apply(r, n);
  }
  return r;
}
function lS(e) {
  for (var t = 1; t < arguments.length; t++) {
    var r = arguments[t] != null ? arguments[t] : {};
    t % 2 ? oS(Object(r), !0).forEach(function(n) {
      kB(e, n, r[n]);
    }) : Object.getOwnPropertyDescriptors ? Object.defineProperties(e, Object.getOwnPropertyDescriptors(r)) : oS(Object(r)).forEach(function(n) {
      Object.defineProperty(e, n, Object.getOwnPropertyDescriptor(r, n));
    });
  }
  return e;
}
function kB(e, t, r) {
  return (t = AB(t)) in e ? Object.defineProperty(e, t, { value: r, enumerable: !0, configurable: !0, writable: !0 }) : e[t] = r, e;
}
function AB(e) {
  var t = _B(e, "string");
  return typeof t == "symbol" ? t : t + "";
}
function _B(e, t) {
  if (typeof e != "object" || !e) return e;
  var r = e[Symbol.toPrimitive];
  if (r !== void 0) {
    var n = r.call(e, t);
    if (typeof n != "object") return n;
    throw new TypeError("@@toPrimitive must return a primitive value.");
  }
  return (t === "string" ? String : Number)(e);
}
var PB = {}, OB = {
  zIndexMap: Object.values(gt).reduce((e, t) => lS(lS({}, e), {}, {
    [t]: {
      element: void 0,
      panoramaElement: void 0,
      consumers: 0
    }
  }), PB)
}, EB = new Set(Object.values(gt));
function CB(e) {
  return EB.has(e);
}
var fE = Ot({
  name: "zIndex",
  initialState: OB,
  reducers: {
    registerZIndexPortal: {
      reducer: (e, t) => {
        var r = t.payload.zIndex;
        e.zIndexMap[r] ? e.zIndexMap[r].consumers += 1 : e.zIndexMap[r] = {
          consumers: 1,
          element: void 0,
          panoramaElement: void 0
        };
      },
      prepare: Ze()
    },
    unregisterZIndexPortal: {
      reducer: (e, t) => {
        var r = t.payload.zIndex;
        e.zIndexMap[r] && (e.zIndexMap[r].consumers -= 1, e.zIndexMap[r].consumers <= 0 && !CB(r) && delete e.zIndexMap[r]);
      },
      prepare: Ze()
    },
    registerZIndexPortalElement: {
      reducer: (e, t) => {
        var r = t.payload, n = r.zIndex, a = r.element, l = r.isPanorama;
        e.zIndexMap[n] ? l ? e.zIndexMap[n].panoramaElement = De(a) : e.zIndexMap[n].element = De(a) : e.zIndexMap[n] = {
          consumers: 0,
          element: l ? void 0 : De(a),
          panoramaElement: l ? De(a) : void 0
        };
      },
      prepare: Ze()
    },
    unregisterZIndexPortalElement: {
      reducer: (e, t) => {
        var r = t.payload.zIndex;
        e.zIndexMap[r] && (t.payload.isPanorama ? e.zIndexMap[r].panoramaElement = void 0 : e.zIndexMap[r].element = void 0);
      },
      prepare: Ze()
    }
  }
}), Ld = fE.actions, IB = Ld.registerZIndexPortal, fp = Ld.unregisterZIndexPortal, jB = Ld.registerZIndexPortalElement, TB = Ld.unregisterZIndexPortalElement, MB = fE.reducer;
function Gt(e) {
  var t = e.zIndex, r = e.children, n = m$(), a = n && t !== void 0 && t !== 0, l = Et(), u = x.useRef(void 0), s = x.useRef(/* @__PURE__ */ new Set()), f = We(), d = ce((p) => wB(p, t, l));
  if (x.useLayoutEffect(() => {
    if (!a) {
      var p = s.current;
      p.forEach((b) => {
        f(fp({
          zIndex: b
        }));
      }), p.clear(), u.current = void 0;
      return;
    }
    if (s.current.has(t) || (f(IB({
      zIndex: t
    })), s.current.add(t)), d) {
      u.current = d;
      var y = s.current;
      y.forEach((b) => {
        b !== t && (f(fp({
          zIndex: b
        })), y.delete(b));
      });
    }
  }, [f, t, a, d]), x.useLayoutEffect(() => {
    var p = s.current;
    return () => {
      p.forEach((y) => {
        f(fp({
          zIndex: y
        }));
      }), p.clear();
    };
  }, [f]), !a)
    return r;
  var v = d ?? u.current;
  return v ? /* @__PURE__ */ Xj.createPortal(r, v) : null;
}
var dE = /* @__PURE__ */ x.createContext(null), eG = () => x.useContext(dE), dp = { exports: {} }, uS;
function DB() {
  return uS || (uS = 1, (function(e) {
    var t = Object.prototype.hasOwnProperty, r = "~";
    function n() {
    }
    Object.create && (n.prototype = /* @__PURE__ */ Object.create(null), new n().__proto__ || (r = !1));
    function a(f, d, v) {
      this.fn = f, this.context = d, this.once = v || !1;
    }
    function l(f, d, v, p, y) {
      if (typeof v != "function")
        throw new TypeError("The listener must be a function");
      var b = new a(v, p || f, y), k = r ? r + d : d;
      return f._events[k] ? f._events[k].fn ? f._events[k] = [f._events[k], b] : f._events[k].push(b) : (f._events[k] = b, f._eventsCount++), f;
    }
    function u(f, d) {
      --f._eventsCount === 0 ? f._events = new n() : delete f._events[d];
    }
    function s() {
      this._events = new n(), this._eventsCount = 0;
    }
    s.prototype.eventNames = function() {
      var d = [], v, p;
      if (this._eventsCount === 0) return d;
      for (p in v = this._events)
        t.call(v, p) && d.push(r ? p.slice(1) : p);
      return Object.getOwnPropertySymbols ? d.concat(Object.getOwnPropertySymbols(v)) : d;
    }, s.prototype.listeners = function(d) {
      var v = r ? r + d : d, p = this._events[v];
      if (!p) return [];
      if (p.fn) return [p.fn];
      for (var y = 0, b = p.length, k = new Array(b); y < b; y++)
        k[y] = p[y].fn;
      return k;
    }, s.prototype.listenerCount = function(d) {
      var v = r ? r + d : d, p = this._events[v];
      return p ? p.fn ? 1 : p.length : 0;
    }, s.prototype.emit = function(d, v, p, y, b, k) {
      var S = r ? r + d : d;
      if (!this._events[S]) return !1;
      var w = this._events[S], _ = arguments.length, O, E;
      if (w.fn) {
        switch (w.once && this.removeListener(d, w.fn, void 0, !0), _) {
          case 1:
            return w.fn.call(w.context), !0;
          case 2:
            return w.fn.call(w.context, v), !0;
          case 3:
            return w.fn.call(w.context, v, p), !0;
          case 4:
            return w.fn.call(w.context, v, p, y), !0;
          case 5:
            return w.fn.call(w.context, v, p, y, b), !0;
          case 6:
            return w.fn.call(w.context, v, p, y, b, k), !0;
        }
        for (E = 1, O = new Array(_ - 1); E < _; E++)
          O[E - 1] = arguments[E];
        w.fn.apply(w.context, O);
      } else {
        var P = w.length, I;
        for (E = 0; E < P; E++)
          switch (w[E].once && this.removeListener(d, w[E].fn, void 0, !0), _) {
            case 1:
              w[E].fn.call(w[E].context);
              break;
            case 2:
              w[E].fn.call(w[E].context, v);
              break;
            case 3:
              w[E].fn.call(w[E].context, v, p);
              break;
            case 4:
              w[E].fn.call(w[E].context, v, p, y);
              break;
            default:
              if (!O) for (I = 1, O = new Array(_ - 1); I < _; I++)
                O[I - 1] = arguments[I];
              w[E].fn.apply(w[E].context, O);
          }
      }
      return !0;
    }, s.prototype.on = function(d, v, p) {
      return l(this, d, v, p, !1);
    }, s.prototype.once = function(d, v, p) {
      return l(this, d, v, p, !0);
    }, s.prototype.removeListener = function(d, v, p, y) {
      var b = r ? r + d : d;
      if (!this._events[b]) return this;
      if (!v)
        return u(this, b), this;
      var k = this._events[b];
      if (k.fn)
        k.fn === v && (!y || k.once) && (!p || k.context === p) && u(this, b);
      else {
        for (var S = 0, w = [], _ = k.length; S < _; S++)
          (k[S].fn !== v || y && !k[S].once || p && k[S].context !== p) && w.push(k[S]);
        w.length ? this._events[b] = w.length === 1 ? w[0] : w : u(this, b);
      }
      return this;
    }, s.prototype.removeAllListeners = function(d) {
      var v;
      return d ? (v = r ? r + d : d, this._events[v] && u(this, v)) : (this._events = new n(), this._eventsCount = 0), this;
    }, s.prototype.off = s.prototype.removeListener, s.prototype.addListener = s.prototype.on, s.prefixed = r, s.EventEmitter = s, e.exports = s;
  })(dp)), dp.exports;
}
var NB = DB();
const $B = /* @__PURE__ */ jk(NB);
var Mo = new $B(), Cf = "recharts.syncEvent.tooltip", sS = "recharts.syncEvent.brush", hE = (e, t) => {
  if (t && Array.isArray(e)) {
    var r = Number.parseInt(t, 10);
    if (!hn(r))
      return e[r];
  }
}, RB = {
  chartName: "",
  tooltipPayloadSearcher: () => {
  },
  eventEmitter: void 0,
  defaultTooltipEventType: "axis"
}, vE = Ot({
  name: "options",
  initialState: RB,
  reducers: {
    createEventEmitter: (e) => {
      e.eventEmitter == null && (e.eventEmitter = Symbol("rechartsEventEmitter"));
    }
  }
}), LB = vE.reducer, zB = vE.actions.createEventEmitter;
function FB(e) {
  return e.tooltip.syncInteraction;
}
var BB = ["x", "y"];
function cS(e, t) {
  var r = Object.keys(e);
  if (Object.getOwnPropertySymbols) {
    var n = Object.getOwnPropertySymbols(e);
    t && (n = n.filter(function(a) {
      return Object.getOwnPropertyDescriptor(e, a).enumerable;
    })), r.push.apply(r, n);
  }
  return r;
}
function uo(e) {
  for (var t = 1; t < arguments.length; t++) {
    var r = arguments[t] != null ? arguments[t] : {};
    t % 2 ? cS(Object(r), !0).forEach(function(n) {
      WB(e, n, r[n]);
    }) : Object.getOwnPropertyDescriptors ? Object.defineProperties(e, Object.getOwnPropertyDescriptors(r)) : cS(Object(r)).forEach(function(n) {
      Object.defineProperty(e, n, Object.getOwnPropertyDescriptor(r, n));
    });
  }
  return e;
}
function WB(e, t, r) {
  return (t = UB(t)) in e ? Object.defineProperty(e, t, { value: r, enumerable: !0, configurable: !0, writable: !0 }) : e[t] = r, e;
}
function UB(e) {
  var t = KB(e, "string");
  return typeof t == "symbol" ? t : t + "";
}
function KB(e, t) {
  if (typeof e != "object" || !e) return e;
  var r = e[Symbol.toPrimitive];
  if (r !== void 0) {
    var n = r.call(e, t);
    if (typeof n != "object") return n;
    throw new TypeError("@@toPrimitive must return a primitive value.");
  }
  return (t === "string" ? String : Number)(e);
}
function HB(e, t) {
  if (e == null) return {};
  var r, n, a = VB(e, t);
  if (Object.getOwnPropertySymbols) {
    var l = Object.getOwnPropertySymbols(e);
    for (n = 0; n < l.length; n++) r = l[n], t.indexOf(r) === -1 && {}.propertyIsEnumerable.call(e, r) && (a[r] = e[r]);
  }
  return a;
}
function VB(e, t) {
  if (e == null) return {};
  var r = {};
  for (var n in e) if ({}.hasOwnProperty.call(e, n)) {
    if (t.indexOf(n) !== -1) continue;
    r[n] = e[n];
  }
  return r;
}
function YB() {
  var e = ce(Vm), t = ce(Ym), r = We(), n = ce(Z_), a = ce(Xn), l = zo(), u = md(), s = ce((f) => f.rootProps.className);
  x.useEffect(() => {
    if (e == null)
      return Di;
    var f = (d, v, p) => {
      if (t !== p && e === d) {
        if (v.payload.active === !1) {
          r(po({
            active: !1,
            coordinate: void 0,
            dataKey: void 0,
            index: null,
            label: void 0,
            sourceViewBox: void 0,
            graphicalItemId: void 0
          }));
          return;
        }
        if (n === "index") {
          var y;
          if (u && v !== null && v !== void 0 && (y = v.payload) !== null && y !== void 0 && y.coordinate && v.payload.sourceViewBox) {
            var b = v.payload.coordinate, k = b.x, S = b.y, w = HB(b, BB), _ = v.payload.sourceViewBox, O = _.x, E = _.y, P = _.width, I = _.height, C = uo(uo({}, w), {}, {
              x: u.x + (P ? (k - O) / P : 0) * u.width,
              y: u.y + (I ? (S - E) / I : 0) * u.height
            }), T = a == null ? void 0 : a.find((H) => String(H.index) === String(v.payload.index));
            T != null && (l === "horizontal" ? C.x = T.coordinate : l === "vertical" && (C.y = T.coordinate)), r(uo(uo({}, v), {}, {
              payload: uo(uo({}, v.payload), {}, {
                coordinate: C
              })
            }));
          } else
            r(v);
          return;
        }
        if (a != null) {
          var $;
          if (typeof n == "function") {
            var B = {
              activeTooltipIndex: v.payload.index == null ? void 0 : Number(v.payload.index),
              isTooltipActive: v.payload.active,
              activeIndex: v.payload.index == null ? void 0 : Number(v.payload.index),
              activeLabel: v.payload.label,
              activeDataKey: v.payload.dataKey,
              activeCoordinate: v.payload.coordinate
            }, F = n(a, B);
            $ = a[F];
          } else n === "value" && ($ = a.find((H) => String(H.value) === v.payload.label));
          var q = v.payload.coordinate;
          if (q == null || u == null) {
            r(po({
              active: !1,
              coordinate: void 0,
              dataKey: void 0,
              index: null,
              label: void 0,
              sourceViewBox: void 0,
              graphicalItemId: void 0
            }));
            return;
          }
          if ($ == null) {
            r(po({
              active: !1,
              coordinate: void 0,
              dataKey: void 0,
              index: null,
              label: void 0,
              sourceViewBox: v.payload.sourceViewBox,
              graphicalItemId: void 0
            }));
            return;
          }
          var W = q.x, Q = q.y, V = Math.min(W, u.x + u.width), le = Math.min(Q, u.y + u.height), se = {
            x: l === "horizontal" ? $.coordinate : V,
            y: l === "horizontal" ? le : $.coordinate
          }, oe = po({
            active: v.payload.active,
            coordinate: se,
            dataKey: v.payload.dataKey,
            index: String($.index),
            label: v.payload.label,
            sourceViewBox: v.payload.sourceViewBox,
            graphicalItemId: v.payload.graphicalItemId
          });
          r(oe);
        }
      }
    };
    return Mo.on(Cf, f), () => {
      Mo.off(Cf, f);
    };
  }, [s, r, t, e, n, a, l, u]);
}
function GB() {
  var e = ce(Vm), t = ce(Ym), r = We();
  x.useEffect(() => {
    if (e == null)
      return Di;
    var n = (a, l, u) => {
      t !== u && e === a && r(qR(l));
    };
    return Mo.on(sS, n), () => {
      Mo.off(sS, n);
    };
  }, [r, t, e]);
}
function qB() {
  var e = We();
  x.useEffect(() => {
    e(zB());
  }, [e]), YB(), GB();
}
function tG(e, t, r, n, a, l) {
  var u = ce((S) => lB(S, e, t)), s = ce(H5), f = ce(Ym), d = ce(Vm), v = ce(Z_), p = ce(FB), y = (p == null ? void 0 : p.sourceViewBox) != null, b = md(), k = x.useRef(!1);
  x.useEffect(() => d == null || f == null ? Di : () => {
    k.current && (k.current = !1, Mo.emit(Cf, d, po({
      active: !1,
      coordinate: void 0,
      dataKey: void 0,
      index: null,
      label: void 0,
      sourceViewBox: void 0,
      graphicalItemId: void 0
    }), f));
  }, [d, f]), x.useEffect(() => {
    if (y) {
      k.current = !1;
      return;
    }
    if (d != null && f != null) {
      var S = po({
        active: l,
        coordinate: r,
        dataKey: u,
        index: a,
        label: typeof n == "number" ? String(n) : n,
        sourceViewBox: b,
        graphicalItemId: s
      });
      k.current = l, Mo.emit(Cf, d, S, f);
    }
  }, [y, r, u, s, a, n, f, d, v, l, b]);
}
var pE = (e) => null;
pE.displayName = "Cell";
function XB(e, t, r) {
  return (t = ZB(t)) in e ? Object.defineProperty(e, t, { value: r, enumerable: !0, configurable: !0, writable: !0 }) : e[t] = r, e;
}
function ZB(e) {
  var t = QB(e, "string");
  return typeof t == "symbol" ? t : t + "";
}
function QB(e, t) {
  if (typeof e != "object" || !e) return e;
  var r = e[Symbol.toPrimitive];
  if (r !== void 0) {
    var n = r.call(e, t);
    if (typeof n != "object") return n;
    throw new TypeError("@@toPrimitive must return a primitive value.");
  }
  return (t === "string" ? String : Number)(e);
}
class JB {
  constructor(t) {
    XB(this, "cache", /* @__PURE__ */ new Map()), this.maxSize = t;
  }
  get(t) {
    if (this.cache.has(t)) {
      var r = this.cache.get(t);
      return this.cache.delete(t), this.cache.set(t, r), r;
    }
  }
  set(t, r) {
    if (this.cache.has(t))
      this.cache.delete(t);
    else if (this.cache.size >= this.maxSize) {
      var n = this.cache.keys().next();
      n.done || this.cache.delete(n.value);
    }
    this.cache.set(t, r);
  }
  clear() {
    this.cache.clear();
  }
  size() {
    return this.cache.size;
  }
}
function fS(e, t) {
  var r = Object.keys(e);
  if (Object.getOwnPropertySymbols) {
    var n = Object.getOwnPropertySymbols(e);
    t && (n = n.filter(function(a) {
      return Object.getOwnPropertyDescriptor(e, a).enumerable;
    })), r.push.apply(r, n);
  }
  return r;
}
function e8(e) {
  for (var t = 1; t < arguments.length; t++) {
    var r = arguments[t] != null ? arguments[t] : {};
    t % 2 ? fS(Object(r), !0).forEach(function(n) {
      t8(e, n, r[n]);
    }) : Object.getOwnPropertyDescriptors ? Object.defineProperties(e, Object.getOwnPropertyDescriptors(r)) : fS(Object(r)).forEach(function(n) {
      Object.defineProperty(e, n, Object.getOwnPropertyDescriptor(r, n));
    });
  }
  return e;
}
function t8(e, t, r) {
  return (t = r8(t)) in e ? Object.defineProperty(e, t, { value: r, enumerable: !0, configurable: !0, writable: !0 }) : e[t] = r, e;
}
function r8(e) {
  var t = n8(e, "string");
  return typeof t == "symbol" ? t : t + "";
}
function n8(e, t) {
  if (typeof e != "object" || !e) return e;
  var r = e[Symbol.toPrimitive];
  if (r !== void 0) {
    var n = r.call(e, t);
    if (typeof n != "object") return n;
    throw new TypeError("@@toPrimitive must return a primitive value.");
  }
  return (t === "string" ? String : Number)(e);
}
var i8 = {
  cacheSize: 2e3,
  enableCache: !0
}, mE = e8({}, i8), dS = new JB(mE.cacheSize), a8 = {
  position: "absolute",
  top: "-20000px",
  left: 0,
  padding: 0,
  margin: 0,
  border: "none",
  whiteSpace: "pre"
}, hS = "recharts_measurement_span";
function o8(e, t) {
  var r = t.fontSize || "", n = t.fontFamily || "", a = t.fontWeight || "", l = t.fontStyle || "", u = t.letterSpacing || "", s = t.textTransform || "";
  return "".concat(e, "|").concat(r, "|").concat(n, "|").concat(a, "|").concat(l, "|").concat(u, "|").concat(s);
}
var vS = (e, t) => {
  try {
    var r = document.getElementById(hS);
    r || (r = document.createElement("span"), r.setAttribute("id", hS), r.setAttribute("aria-hidden", "true"), document.body.appendChild(r)), Object.assign(r.style, a8, t), r.textContent = "".concat(e);
    var n = r.getBoundingClientRect();
    return {
      width: n.width,
      height: n.height
    };
  } catch {
    return {
      width: 0,
      height: 0
    };
  }
}, cu = function(t) {
  var r = arguments.length > 1 && arguments[1] !== void 0 ? arguments[1] : {};
  if (t == null || Ru.isSsr)
    return {
      width: 0,
      height: 0
    };
  if (!mE.enableCache)
    return vS(t, r);
  var n = o8(t, r), a = dS.get(n);
  if (a)
    return a;
  var l = vS(t, r);
  return dS.set(n, l), l;
}, yE;
function If(e, t) {
  return c8(e) || s8(e, t) || u8(e, t) || l8();
}
function l8() {
  throw new TypeError(`Invalid attempt to destructure non-iterable instance.
In order to be iterable, non-array objects must have a [Symbol.iterator]() method.`);
}
function u8(e, t) {
  if (e) {
    if (typeof e == "string") return pS(e, t);
    var r = {}.toString.call(e).slice(8, -1);
    return r === "Object" && e.constructor && (r = e.constructor.name), r === "Map" || r === "Set" ? Array.from(e) : r === "Arguments" || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(r) ? pS(e, t) : void 0;
  }
}
function pS(e, t) {
  (t == null || t > e.length) && (t = e.length);
  for (var r = 0, n = Array(t); r < t; r++) n[r] = e[r];
  return n;
}
function s8(e, t) {
  var r = e == null ? null : typeof Symbol < "u" && e[Symbol.iterator] || e["@@iterator"];
  if (r != null) {
    var n, a, l, u, s = [], f = !0, d = !1;
    try {
      if (l = (r = r.call(e)).next, t === 0) {
        if (Object(r) !== r) return;
        f = !1;
      } else for (; !(f = (n = l.call(r)).done) && (s.push(n.value), s.length !== t); f = !0) ;
    } catch (v) {
      d = !0, a = v;
    } finally {
      try {
        if (!f && r.return != null && (u = r.return(), Object(u) !== u)) return;
      } finally {
        if (d) throw a;
      }
    }
    return s;
  }
}
function c8(e) {
  if (Array.isArray(e)) return e;
}
function f8(e, t, r) {
  return (t = d8(t)) in e ? Object.defineProperty(e, t, { value: r, enumerable: !0, configurable: !0, writable: !0 }) : e[t] = r, e;
}
function d8(e) {
  var t = h8(e, "string");
  return typeof t == "symbol" ? t : t + "";
}
function h8(e, t) {
  if (typeof e != "object" || !e) return e;
  var r = e[Symbol.toPrimitive];
  if (r !== void 0) {
    var n = r.call(e, t);
    if (typeof n != "object") return n;
    throw new TypeError("@@toPrimitive must return a primitive value.");
  }
  return (t === "string" ? String : Number)(e);
}
var mS = /(-?\d+(?:\.\d+)?[a-zA-Z%]*)([*/])(-?\d+(?:\.\d+)?[a-zA-Z%]*)/, yS = /(-?\d+(?:\.\d+)?[a-zA-Z%]*)([+-])(-?\d+(?:\.\d+)?[a-zA-Z%]*)/, v8 = /^(px|cm|vh|vw|em|rem|%|mm|in|pt|pc|ex|ch|vmin|vmax|Q)$/, p8 = /(-?\d+(?:\.\d+)?)([a-zA-Z%]+)?/, m8 = {
  cm: 96 / 2.54,
  mm: 96 / 25.4,
  pt: 96 / 72,
  pc: 96 / 6,
  in: 96,
  Q: 96 / (2.54 * 40),
  px: 1
}, y8 = ["cm", "mm", "pt", "pc", "in", "Q", "px"];
function g8(e) {
  return y8.includes(e);
}
var ha = "NaN";
function x8(e, t) {
  return e * m8[t];
}
class Dt {
  static parse(t) {
    var r, n = (r = p8.exec(t)) !== null && r !== void 0 ? r : [], a = If(n, 3), l = a[1], u = a[2];
    return l == null ? Dt.NaN : new Dt(parseFloat(l), u ?? "");
  }
  constructor(t, r) {
    this.num = t, this.unit = r, this.num = t, this.unit = r, hn(t) && (this.unit = ""), r !== "" && !v8.test(r) && (this.num = NaN, this.unit = ""), g8(r) && (this.num = x8(t, r), this.unit = "px");
  }
  add(t) {
    return this.unit !== t.unit ? new Dt(NaN, "") : new Dt(this.num + t.num, this.unit);
  }
  subtract(t) {
    return this.unit !== t.unit ? new Dt(NaN, "") : new Dt(this.num - t.num, this.unit);
  }
  multiply(t) {
    return this.unit !== "" && t.unit !== "" && this.unit !== t.unit ? new Dt(NaN, "") : new Dt(this.num * t.num, this.unit || t.unit);
  }
  divide(t) {
    return this.unit !== "" && t.unit !== "" && this.unit !== t.unit ? new Dt(NaN, "") : new Dt(this.num / t.num, this.unit || t.unit);
  }
  toString() {
    return "".concat(this.num).concat(this.unit);
  }
  isNaN() {
    return hn(this.num);
  }
}
yE = Dt;
f8(Dt, "NaN", new yE(NaN, ""));
function gE(e) {
  if (e == null || e.includes(ha))
    return ha;
  for (var t = e; t.includes("*") || t.includes("/"); ) {
    var r, n = (r = mS.exec(t)) !== null && r !== void 0 ? r : [], a = If(n, 4), l = a[1], u = a[2], s = a[3], f = Dt.parse(l ?? ""), d = Dt.parse(s ?? ""), v = u === "*" ? f.multiply(d) : f.divide(d);
    if (v.isNaN())
      return ha;
    t = t.replace(mS, v.toString());
  }
  for (; t.includes("+") || /.-\d+(?:\.\d+)?/.test(t); ) {
    var p, y = (p = yS.exec(t)) !== null && p !== void 0 ? p : [], b = If(y, 4), k = b[1], S = b[2], w = b[3], _ = Dt.parse(k ?? ""), O = Dt.parse(w ?? ""), E = S === "+" ? _.add(O) : _.subtract(O);
    if (E.isNaN())
      return ha;
    t = t.replace(yS, E.toString());
  }
  return t;
}
var gS = /\(([^()]*)\)/;
function b8(e) {
  for (var t = e, r, n = function() {
    var l = r, u = If(l, 2), s = u[1], f = gE(s);
    t = t.replace(gS, () => f);
  }; (r = gS.exec(t)) != null; )
    n();
  return t;
}
var w8 = 1e3;
function S8(e) {
  if (e.length > w8)
    return ha;
  var t = e.replace(/\s+/g, "");
  return t = b8(t), t = gE(t), t;
}
function k8(e) {
  try {
    return S8(e);
  } catch {
    return ha;
  }
}
function hp(e) {
  var t = k8(e.slice(5, -1));
  return t === ha ? "" : t;
}
function xS(e, t) {
  var r = Object.keys(e);
  if (Object.getOwnPropertySymbols) {
    var n = Object.getOwnPropertySymbols(e);
    t && (n = n.filter(function(a) {
      return Object.getOwnPropertyDescriptor(e, a).enumerable;
    })), r.push.apply(r, n);
  }
  return r;
}
function bS(e) {
  for (var t = 1; t < arguments.length; t++) {
    var r = arguments[t] != null ? arguments[t] : {};
    t % 2 ? xS(Object(r), !0).forEach(function(n) {
      A8(e, n, r[n]);
    }) : Object.getOwnPropertyDescriptors ? Object.defineProperties(e, Object.getOwnPropertyDescriptors(r)) : xS(Object(r)).forEach(function(n) {
      Object.defineProperty(e, n, Object.getOwnPropertyDescriptor(r, n));
    });
  }
  return e;
}
function A8(e, t, r) {
  return (t = _8(t)) in e ? Object.defineProperty(e, t, { value: r, enumerable: !0, configurable: !0, writable: !0 }) : e[t] = r, e;
}
function _8(e) {
  var t = P8(e, "string");
  return typeof t == "symbol" ? t : t + "";
}
function P8(e, t) {
  if (typeof e != "object" || !e) return e;
  var r = e[Symbol.toPrimitive];
  if (r !== void 0) {
    var n = r.call(e, t);
    if (typeof n != "object") return n;
    throw new TypeError("@@toPrimitive must return a primitive value.");
  }
  return (t === "string" ? String : Number)(e);
}
function O8(e) {
  return e.fill != null || e.color == null ? e : bS(bS({}, e), {}, {
    fill: e.color
  });
}
var xE = /* @__PURE__ */ x.createContext(void 0), bE = xE.Provider;
function wE() {
  return x.useContext(xE);
}
var E8 = gt.label - gt.labelBackground;
function Vy(e, t) {
  var r = typeof t == "object" ? t.zIndex : void 0;
  if (e == null || e === 0)
    return r;
  var n = r ?? e - E8;
  return n === 0 ? -1 : n;
}
var C8 = ["x", "y", "lineHeight", "capHeight", "scaleToFit", "textAnchor", "verticalAnchor", "style", "textPath", "background", "halo"], I8 = ["angle", "dx", "dy", "className", "breakAll"], j8 = ["startOffset"], T8 = ["padding", "className"], M8 = ["fillOpacity", "stroke", "strokeOpacity", "strokeWidth"];
function mo() {
  return mo = Object.assign ? Object.assign.bind() : function(e) {
    for (var t = 1; t < arguments.length; t++) {
      var r = arguments[t];
      for (var n in r) ({}).hasOwnProperty.call(r, n) && (e[n] = r[n]);
    }
    return e;
  }, mo.apply(null, arguments);
}
function wS(e, t) {
  var r = Object.keys(e);
  if (Object.getOwnPropertySymbols) {
    var n = Object.getOwnPropertySymbols(e);
    t && (n = n.filter(function(a) {
      return Object.getOwnPropertyDescriptor(e, a).enumerable;
    })), r.push.apply(r, n);
  }
  return r;
}
function Sc(e) {
  for (var t = 1; t < arguments.length; t++) {
    var r = arguments[t] != null ? arguments[t] : {};
    t % 2 ? wS(Object(r), !0).forEach(function(n) {
      D8(e, n, r[n]);
    }) : Object.getOwnPropertyDescriptors ? Object.defineProperties(e, Object.getOwnPropertyDescriptors(r)) : wS(Object(r)).forEach(function(n) {
      Object.defineProperty(e, n, Object.getOwnPropertyDescriptor(r, n));
    });
  }
  return e;
}
function D8(e, t, r) {
  return (t = N8(t)) in e ? Object.defineProperty(e, t, { value: r, enumerable: !0, configurable: !0, writable: !0 }) : e[t] = r, e;
}
function N8(e) {
  var t = $8(e, "string");
  return typeof t == "symbol" ? t : t + "";
}
function $8(e, t) {
  if (typeof e != "object" || !e) return e;
  var r = e[Symbol.toPrimitive];
  if (r !== void 0) {
    var n = r.call(e, t);
    if (typeof n != "object") return n;
    throw new TypeError("@@toPrimitive must return a primitive value.");
  }
  return (t === "string" ? String : Number)(e);
}
function Jl(e, t) {
  if (e == null) return {};
  var r, n, a = R8(e, t);
  if (Object.getOwnPropertySymbols) {
    var l = Object.getOwnPropertySymbols(e);
    for (n = 0; n < l.length; n++) r = l[n], t.indexOf(r) === -1 && {}.propertyIsEnumerable.call(e, r) && (a[r] = e[r]);
  }
  return a;
}
function R8(e, t) {
  if (e == null) return {};
  var r = {};
  for (var n in e) if ({}.hasOwnProperty.call(e, n)) {
    if (t.indexOf(n) !== -1) continue;
    r[n] = e[n];
  }
  return r;
}
function Hp(e, t) {
  return B8(e) || F8(e, t) || z8(e, t) || L8();
}
function L8() {
  throw new TypeError(`Invalid attempt to destructure non-iterable instance.
In order to be iterable, non-array objects must have a [Symbol.iterator]() method.`);
}
function z8(e, t) {
  if (e) {
    if (typeof e == "string") return SS(e, t);
    var r = {}.toString.call(e).slice(8, -1);
    return r === "Object" && e.constructor && (r = e.constructor.name), r === "Map" || r === "Set" ? Array.from(e) : r === "Arguments" || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(r) ? SS(e, t) : void 0;
  }
}
function SS(e, t) {
  (t == null || t > e.length) && (t = e.length);
  for (var r = 0, n = Array(t); r < t; r++) n[r] = e[r];
  return n;
}
function F8(e, t) {
  var r = e == null ? null : typeof Symbol < "u" && e[Symbol.iterator] || e["@@iterator"];
  if (r != null) {
    var n, a, l, u, s = [], f = !0, d = !1;
    try {
      if (l = (r = r.call(e)).next, t !== 0) for (; !(f = (n = l.call(r)).done) && (s.push(n.value), s.length !== t); f = !0) ;
    } catch (v) {
      d = !0, a = v;
    } finally {
      try {
        if (!f && r.return != null && (u = r.return(), Object(u) !== u)) return;
      } finally {
        if (d) throw a;
      }
    }
    return s;
  }
}
function B8(e) {
  if (Array.isArray(e)) return e;
}
var SE = /[ \f\n\r\t\v\u2028\u2029]+/, vp, W8 = () => {
  var e = typeof Intl > "u" ? void 0 : Intl.Segmenter;
  return typeof e != "function" ? null : (vp === void 0 && (vp = new e(void 0, {
    granularity: "grapheme"
  })), vp);
}, kE = (e) => {
  var t = W8();
  return t == null ? Array.from(e) : Array.from(t.segment(e), (r) => r.segment);
}, AE = (e) => {
  var t = e.children, r = e.breakAll, n = e.style;
  try {
    var a = [];
    ut(t) || (r ? a = kE(t.toString()) : a = t.toString().split(SE));
    var l = a.map((s) => ({
      word: s,
      width: cu(s, n).width
    })), u = r ? 0 : cu(" ", n).width;
    return {
      wordsWithComputedWidth: l,
      spaceWidth: u
    };
  } catch {
    return null;
  }
};
function Yy(e) {
  return e === "start" || e === "middle" || e === "end" || e === "inherit";
}
function U8(e) {
  return ut(e) || typeof e == "string" || typeof e == "number" || typeof e == "boolean";
}
var _E = (e, t, r, n) => e.reduce((a, l) => {
  var u = l.word, s = l.width, f = a[a.length - 1];
  if (f && s != null && (t == null || n || f.width + s + r < Number(t)))
    f.words.push(u), f.width += s + r;
  else {
    var d = {
      words: [u],
      width: s
    };
    a.push(d);
  }
  return a;
}, []), PE = (e) => e.reduce((t, r) => t.width > r.width ? t : r), K8 = "…", H8 = (e, t, r, n, a, l, u, s) => {
  var f = e.slice(0, t).join(""), d = AE({
    breakAll: r,
    style: n,
    children: f + K8
  });
  if (!d)
    return [!1, []];
  var v = _E(d.wordsWithComputedWidth, l, u, s), p = v.length > a || PE(v).width > Number(l);
  return [p, v];
}, V8 = (e, t, r, n, a) => {
  var l = e.maxLines, u = e.children, s = e.style, f = e.breakAll, d = ge(l), v = _E(t, n, r, a);
  if (!d || a || v.length === 0)
    return v;
  var p = v.length > l || PE(v).width > Number(n);
  if (!p)
    return v;
  for (var y = kE(String(u)), b = 0, k = y.length - 1, S; b <= k; ) {
    var w = Math.floor((b + k) / 2), _ = H8(y, w, f, s, l, n, r, a), O = Hp(_, 2), E = O[0], P = O[1];
    E ? k = w - 1 : (S = P, b = w + 1);
  }
  return S || v;
}, kS = (e) => {
  var t = ut(e) ? [] : e.toString().split(SE);
  return [{
    words: t,
    width: void 0
  }];
}, Y8 = (e) => {
  var t = e.width, r = e.scaleToFit, n = e.children, a = e.style, l = e.breakAll, u = e.maxLines;
  if ((t || r) && !Ru.isSsr) {
    var s, f, d = AE({
      breakAll: l,
      children: n,
      style: a
    });
    if (d) {
      var v = d.wordsWithComputedWidth, p = d.spaceWidth;
      s = v, f = p;
    } else
      return kS(n);
    return V8({
      breakAll: l,
      children: n,
      maxLines: u,
      style: a
    }, s, f, t, !!r);
  }
  return kS(n);
}, G8 = "#808080", q8 = {
  fill: G8
}, X8 = {
  fill: "#fff"
}, AS = {
  x: 4,
  y: 2
}, Z8 = 4;
function Q8(e) {
  var t = bm(e);
  return typeof t == "string" ? {
    fill: t
  } : void 0;
}
var J8 = {
  stroke: "#fff"
}, e6 = 3, t6 = "round";
function r6(e) {
  var t = bm(e);
  return typeof t == "string" ? {
    stroke: t
  } : void 0;
}
function Gy(e) {
  var t, r;
  return ge(e) ? {
    x: e,
    y: e
  } : {
    x: (t = e == null ? void 0 : e.x) !== null && t !== void 0 ? t : AS.x,
    y: (r = e == null ? void 0 : e.y) !== null && r !== void 0 ? r : AS.y
  };
}
function n6(e, t) {
  if (e.width <= 0 || e.height <= 0)
    return null;
  var r = Gy(t), n = r.x, a = r.y;
  return {
    x: e.x - n,
    y: e.y - a,
    width: e.width + 2 * n,
    height: e.height + 2 * a
  };
}
function i6(e, t, r) {
  var n = e.pathLength, a = e.textLength, l = e.textHeight, u = e.startOffset;
  if (n <= 0 || a <= 0 || l <= 0)
    return null;
  var s = Gy(t), f = s.x, d = s.y, v = 0;
  r === "middle" ? v = a / 2 : r === "end" && (v = a);
  var p = u - v - f, y = u - v + a + f, b = Math.max(0, Math.min(n, p)), k = Math.max(0, Math.min(n, y));
  return k <= b ? null : {
    start: b,
    length: k - b,
    strokeWidth: l + 2 * d
  };
}
function a6(e, t) {
  return e != null && e.x === t.x && e.y === t.y && e.width === t.width && e.height === t.height;
}
function o6(e, t) {
  return e != null && e.pathLength === t.pathLength && e.textLength === t.textLength && e.textHeight === t.textHeight && e.startOffset === t.startOffset;
}
function l6(e, t, r) {
  var n, a = (n = e.startOffset) === null || n === void 0 ? void 0 : n.baseVal.value;
  if (Ae(a))
    return a;
  if (ge(t))
    return t;
  if (typeof t == "string") {
    var l = Number.parseFloat(t);
    if (Number.isFinite(l))
      return t.trim().endsWith("%") ? l / 100 * r : l;
  }
  return 0;
}
function u6(e, t) {
  var r = Number.parseFloat(window.getComputedStyle(e).fontSize);
  return Number.isFinite(r) && r > 0 ? r : t.getBBox().height;
}
function s6(e) {
  if (e == null)
    return 1;
  var t = ge(e) ? e : Number.parseFloat(e);
  return Number.isFinite(t) ? Math.max(0, t) : 1;
}
function c6(e) {
  if (e === !0)
    return {};
  if (!(e == null || e === !1))
    return e;
}
function f6(e) {
  if (e === !0)
    return {};
  if (!(e == null || e === !1))
    return e;
}
var d6 = {
  angle: 0,
  breakAll: !1,
  // Magic number from d3
  capHeight: "0.71em",
  lineHeight: "1em",
  scaleToFit: !1,
  textAnchor: "start",
  // Maintain compat with existing charts / default SVG behavior
  verticalAnchor: "end",
  x: 0,
  y: 0
}, zd = /* @__PURE__ */ x.forwardRef((e, t) => {
  var r, n, a, l, u = sn((Le) => Le.typography, {
    fill: e.fill
  }, q8), s = fr(e, d6), f = xm(), d = s.x, v = s.y, p = s.lineHeight, y = s.capHeight, b = s.scaleToFit, k = s.textAnchor, S = s.verticalAnchor, w = s.style, _ = s.textPath, O = s.background, E = s.halo, P = Jl(s, C8), I = P.angle, C = P.dx, T = P.dy, $ = P.className, B = P.breakAll, F = Jl(P, I8), q = F.startOffset, W = Jl(F, j8), Q = F.width, V = Number(d) + (ge(C) ? C : 0), le = Number(v) + (ge(T) ? T : 0), se = x.useMemo(() => O8(Sc(Sc({}, u), w)), [w, u]), oe = x.useMemo(() => Y8({
    breakAll: P.breakAll,
    children: P.children,
    maxLines: P.maxLines,
    scaleToFit: b,
    style: se,
    width: P.width
  }), [P.breakAll, P.children, P.maxLines, b, se, P.width]), H = x.useMemo(() => {
    var Le = [], Nt = oe[0];
    if (b && Nt != null) {
      var hr = Nt.width;
      Le.push("scale(".concat(ge(Q) && ge(hr) ? Q / hr : 1, ")"));
    }
    return I && _ == null && Le.push("rotate(".concat(I, ", ").concat(V, ", ").concat(le, ")")), Le;
  }, [b, oe, Q, I, V, le, _]), re = x.useMemo(() => {
    var Le = I && _ != null ? "rotate(".concat(I, "deg)") : void 0, Nt = Le != null ? {
      transform: Le,
      transformOrigin: "center",
      transformBox: "fill-box"
    } : {};
    return Sc(Sc({}, Nt), se);
  }, [se, I, _]), G = f6(E), M = sn(r6, {
    stroke: G == null ? void 0 : G.stroke
  }, J8), K = G == null ? void 0 : {
    stroke: M.stroke,
    strokeWidth: (r = G.strokeWidth) !== null && r !== void 0 ? r : e6,
    strokeLinejoin: (n = G.strokeLinejoin) !== null && n !== void 0 ? n : t6,
    strokeOpacity: G.strokeOpacity,
    paintOrder: "stroke fill"
  }, ae = c6(O), ie = sn(Q8, {
    fill: ae == null ? void 0 : ae.fill
  }, X8), ve = wE(), xe = ve == null ? void 0 : Vy(ve, O), ke = x.useRef(null), Pe = x.useRef(null), Y = x.useRef(null), pe = x.useCallback((Le) => {
    ke.current = Le, typeof t == "function" ? t(Le) : t != null && (t.current = Le);
  }, [t]), Oe = x.useState(null), J = Hp(Oe, 2), Fe = J[0], Ie = J[1], rt = x.useState(null), Ge = Hp(rt, 2), Ke = Ge[0], _n = Ge[1], Li = ae != null;
  if (x.useLayoutEffect(() => {
    var Le = ke.current;
    if (!(!Li || Le == null || typeof Le.getBBox != "function"))
      try {
        if (_ != null) {
          var Nt = Pe.current, hr = Y.current;
          if (Nt == null || hr == null || typeof Nt.getComputedTextLength != "function" || typeof hr.getTotalLength != "function")
            return;
          var ol = hr.getTotalLength(), ll = {
            pathLength: ol,
            textLength: Nt.getComputedTextLength(),
            textHeight: u6(Nt, Le),
            startOffset: l6(Nt, q, ol)
          };
          o6(Ke, ll) || _n(ll);
          return;
        }
        var Wi = Le.getBBox(), ul = Wi.x, Zu = Wi.y, Ui = Wi.width, sl = Wi.height, Jn = {
          x: ul,
          y: Zu,
          width: Ui,
          height: sl
        };
        a6(Fe, Jn) || Ie(Jn);
      } catch {
      }
  }), !vn(d) || !vn(v) || oe.length === 0 || !Ae(V) || !Ae(le))
    return null;
  var dr;
  switch (S) {
    case "start":
      dr = hp("calc(".concat(y, ")"));
      break;
    case "middle":
      dr = hp("calc(".concat((oe.length - 1) / 2, " * -").concat(p, " + (").concat(y, " / 2))"));
      break;
    default:
      dr = hp("calc(".concat(oe.length - 1, " * -").concat(p, ")"));
      break;
  }
  var Se = H.length > 0 ? H.join(" ") : void 0, zi = /* @__PURE__ */ x.createElement("text", mo({
    transform: Se
  }, Bt(W), K, {
    style: re,
    ref: pe,
    x: V,
    y: le,
    className: Be("recharts-text", $),
    textAnchor: k
  }), _ == null ? oe.map((Le, Nt) => {
    var hr = Le.words.join(B ? "" : " ");
    return (
      // duplicate words will cause duplicate keys which is why we add the array index here
      /* @__PURE__ */ x.createElement("tspan", {
        x: V,
        dy: Nt === 0 ? dr : p,
        key: "".concat(hr, "-").concat(Nt)
      }, hr)
    );
  }) : /* @__PURE__ */ x.createElement(x.Fragment, null, /* @__PURE__ */ x.createElement("defs", null, /* @__PURE__ */ x.createElement("path", {
    ref: Y,
    id: f,
    d: _
  })), /* @__PURE__ */ x.createElement("textPath", {
    ref: Pe,
    xlinkHref: "#".concat(f),
    startOffset: q
  }, P.children)));
  if (ae == null)
    return zi;
  var tl = ae.padding, Ma = ae.className, Vr = Jl(ae, T8), rl = (Le) => xe == null ? Le : /* @__PURE__ */ x.createElement(Gt, {
    zIndex: xe
  }, Le);
  if (_ != null) {
    var Fi, Zn, Da, Pn, Bi = Vr.fillOpacity, nl = Vr.stroke, qu = Vr.strokeOpacity, Xu = Vr.strokeWidth, Na = Jl(Vr, M8), jr = Ke == null ? null : i6(Ke, tl, k), $a = s6(Xu), il = nl != null && nl !== "none" && $a > 0, al = jr != null && Ke != null && /* @__PURE__ */ x.createElement(x.Fragment, null, il && /* @__PURE__ */ x.createElement("path", mo({}, Bt(Na), {
      pointerEvents: (Fi = (Zn = Na.pointerEvents) !== null && Zn !== void 0 ? Zn : re.pointerEvents) !== null && Fi !== void 0 ? Fi : P.pointerEvents,
      d: _,
      fill: "none",
      stroke: nl,
      strokeOpacity: qu,
      strokeWidth: jr.strokeWidth + 2 * $a,
      strokeLinecap: "round",
      strokeDasharray: "".concat(jr.length, "px ").concat(Ke.pathLength, "px"),
      strokeDashoffset: "".concat(-jr.start, "px"),
      className: Be("recharts-text-background", "recharts-text-path-background-outline", Ma)
    })), /* @__PURE__ */ x.createElement("path", mo({}, Bt(Na), {
      pointerEvents: (Da = (Pn = Na.pointerEvents) !== null && Pn !== void 0 ? Pn : re.pointerEvents) !== null && Da !== void 0 ? Da : P.pointerEvents,
      d: _,
      fill: "none",
      stroke: ie.fill,
      strokeOpacity: Bi,
      strokeWidth: jr.strokeWidth,
      strokeLinecap: "round",
      strokeDasharray: "".concat(jr.length, "px ").concat(Ke.pathLength, "px"),
      strokeDashoffset: "".concat(-jr.start, "px"),
      className: Be("recharts-text-background", "recharts-text-path-background", Ma)
    })));
    return /* @__PURE__ */ x.createElement("g", {
      className: "recharts-text-with-background"
    }, rl(al), zi);
  }
  var On = Fe == null ? null : n6(Fe, tl), Qn = On != null && /* @__PURE__ */ x.createElement("rect", mo({
    rx: Z8
  }, Bt(Vr), {
    pointerEvents: (a = (l = Vr.pointerEvents) !== null && l !== void 0 ? l : re.pointerEvents) !== null && a !== void 0 ? a : P.pointerEvents,
    fill: ie.fill,
    className: Be("recharts-text-background", Ma),
    transform: Se,
    x: On.x,
    y: On.y,
    width: On.width,
    height: On.height
  }));
  return /* @__PURE__ */ x.createElement("g", {
    className: "recharts-text-with-background"
  }, rl(Qn), zi);
});
zd.displayName = "Text";
var h6 = ["outside", "end", "center", "centerTop", "centerBottom"];
function v6(e) {
  return h6.some((t) => t === e);
}
var p6 = ["fill", "color"];
function m6(e, t) {
  if (e == null) return {};
  var r, n, a = y6(e, t);
  if (Object.getOwnPropertySymbols) {
    var l = Object.getOwnPropertySymbols(e);
    for (n = 0; n < l.length; n++) r = l[n], t.indexOf(r) === -1 && {}.propertyIsEnumerable.call(e, r) && (a[r] = e[r]);
  }
  return a;
}
function y6(e, t) {
  if (e == null) return {};
  var r = {};
  for (var n in e) if ({}.hasOwnProperty.call(e, n)) {
    if (t.indexOf(n) !== -1) continue;
    r[n] = e[n];
  }
  return r;
}
function _S(e, t) {
  var r = Object.keys(e);
  if (Object.getOwnPropertySymbols) {
    var n = Object.getOwnPropertySymbols(e);
    t && (n = n.filter(function(a) {
      return Object.getOwnPropertyDescriptor(e, a).enumerable;
    })), r.push.apply(r, n);
  }
  return r;
}
function jf(e) {
  for (var t = 1; t < arguments.length; t++) {
    var r = arguments[t] != null ? arguments[t] : {};
    t % 2 ? _S(Object(r), !0).forEach(function(n) {
      g6(e, n, r[n]);
    }) : Object.getOwnPropertyDescriptors ? Object.defineProperties(e, Object.getOwnPropertyDescriptors(r)) : _S(Object(r)).forEach(function(n) {
      Object.defineProperty(e, n, Object.getOwnPropertyDescriptor(r, n));
    });
  }
  return e;
}
function g6(e, t, r) {
  return (t = x6(t)) in e ? Object.defineProperty(e, t, { value: r, enumerable: !0, configurable: !0, writable: !0 }) : e[t] = r, e;
}
function x6(e) {
  var t = b6(e, "string");
  return typeof t == "symbol" ? t : t + "";
}
function b6(e, t) {
  if (typeof e != "object" || !e) return e;
  var r = e[Symbol.toPrimitive];
  if (r !== void 0) {
    var n = r.call(e, t);
    if (typeof n != "object") return n;
    throw new TypeError("@@toPrimitive must return a primitive value.");
  }
  return (t === "string" ? String : Number)(e);
}
function OE(e, t) {
  if (e === !1)
    return !1;
  if (e == null)
    return t;
  var r = typeof t == "object" ? t : void 0;
  return e === !0 ? r ?? !0 : r == null ? e : jf(jf({}, r), e);
}
function w6(e) {
  if (e == null)
    return {
      fill: void 0,
      style: void 0
    };
  var t = e.fill, r = e.color, n = m6(e, p6), a = t ?? r;
  return {
    fill: typeof a == "string" ? a : void 0,
    style: n
  };
}
function EE(e, t, r) {
  var n, a, l = w6(e == null ? void 0 : e.style), u = l.fill, s = l.style;
  return {
    fill: (n = (a = t.fill) !== null && a !== void 0 ? a : u) !== null && n !== void 0 ? n : r,
    style: s == null ? t.style : jf(jf({}, s), t.style),
    background: OE(t.background, e == null ? void 0 : e.background)
  };
}
function pp(e) {
  return e != null && e !== "none" && e !== "transparent";
}
var CE = /* @__PURE__ */ x.createContext(void 0), IE = CE.Provider;
function S6() {
  return x.useContext(CE);
}
var rG = {
  hasFilledShapes: !0
};
function k6(e) {
  return x.useMemo(() => ({
    hasFilledShapes: !1,
    getShapeColors: () => ({
      stroke: e
    })
  }), [e]);
}
function A6(e) {
  var t = e.position, r = e.isPolar, n = e.hasFilledShapes, a = e.shapeColors, l = e.pageBackground, u = e.hasOwnBackground;
  if (!(t != null && typeof t == "object")) {
    var s = a.fill, f = a.stroke, d = r ? v6(t) : Kk(t);
    return n && pp(s) && !d && !u ? l : pp(s) ? s : pp(f) ? f : void 0;
  }
}
var jE = /* @__PURE__ */ x.createContext(!1), _6 = jE.Provider;
function P6() {
  var e = Er(), t = x.useContext(jE);
  if (!t)
    return e == null ? void 0 : e.label;
}
var TE = /* @__PURE__ */ x.createContext(void 0), ME = TE.Provider;
function O6() {
  return x.useContext(TE);
}
function DE(e) {
  var t, r = Er(), n = r == null || (t = e(r)) === null || t === void 0 ? void 0 : t.label;
  return x.useMemo(() => n == null ? void 0 : () => n, [n]);
}
function nG(e) {
  return x.useMemo(() => {
    if (!(e == null || e.length === 0))
      return (t) => {
        var r;
        return (r = e[t % e.length]) === null || r === void 0 ? void 0 : r.label;
      };
  }, [e]);
}
var E6 = ["textAnchor", "startOffset"], C6 = ["labelRef", "background", "halo"], I6 = ["content"];
function PS(e, t) {
  var r = Object.keys(e);
  if (Object.getOwnPropertySymbols) {
    var n = Object.getOwnPropertySymbols(e);
    t && (n = n.filter(function(a) {
      return Object.getOwnPropertyDescriptor(e, a).enumerable;
    })), r.push.apply(r, n);
  }
  return r;
}
function $n(e) {
  for (var t = 1; t < arguments.length; t++) {
    var r = arguments[t] != null ? arguments[t] : {};
    t % 2 ? PS(Object(r), !0).forEach(function(n) {
      j6(e, n, r[n]);
    }) : Object.getOwnPropertyDescriptors ? Object.defineProperties(e, Object.getOwnPropertyDescriptors(r)) : PS(Object(r)).forEach(function(n) {
      Object.defineProperty(e, n, Object.getOwnPropertyDescriptor(r, n));
    });
  }
  return e;
}
function j6(e, t, r) {
  return (t = T6(t)) in e ? Object.defineProperty(e, t, { value: r, enumerable: !0, configurable: !0, writable: !0 }) : e[t] = r, e;
}
function T6(e) {
  var t = M6(e, "string");
  return typeof t == "symbol" ? t : t + "";
}
function M6(e, t) {
  if (typeof e != "object" || !e) return e;
  var r = e[Symbol.toPrimitive];
  if (r !== void 0) {
    var n = r.call(e, t);
    if (typeof n != "object") return n;
    throw new TypeError("@@toPrimitive must return a primitive value.");
  }
  return (t === "string" ? String : Number)(e);
}
function zn() {
  return zn = Object.assign ? Object.assign.bind() : function(e) {
    for (var t = 1; t < arguments.length; t++) {
      var r = arguments[t];
      for (var n in r) ({}).hasOwnProperty.call(r, n) && (e[n] = r[n]);
    }
    return e;
  }, zn.apply(null, arguments);
}
function Vp(e, t) {
  if (e == null) return {};
  var r, n, a = D6(e, t);
  if (Object.getOwnPropertySymbols) {
    var l = Object.getOwnPropertySymbols(e);
    for (n = 0; n < l.length; n++) r = l[n], t.indexOf(r) === -1 && {}.propertyIsEnumerable.call(e, r) && (a[r] = e[r]);
  }
  return a;
}
function D6(e, t) {
  if (e == null) return {};
  var r = {};
  for (var n in e) if ({}.hasOwnProperty.call(e, n)) {
    if (t.indexOf(n) !== -1) continue;
    r[n] = e[n];
  }
  return r;
}
var NE = /* @__PURE__ */ x.createContext(null), qy = (e) => {
  var t = e.x, r = e.y, n = e.upperWidth, a = e.lowerWidth, l = e.width, u = e.height, s = e.children, f = x.useMemo(() => ({
    x: t,
    y: r,
    upperWidth: n,
    lowerWidth: a,
    width: l,
    height: u
  }), [t, r, n, a, l, u]);
  return /* @__PURE__ */ x.createElement(NE.Provider, {
    value: f
  }, s);
}, $E = () => {
  var e = x.useContext(NE), t = md();
  return e || (t ? fm(t) : void 0);
}, Xy = /* @__PURE__ */ x.createContext(null), iG = (e) => {
  var t = e.cx, r = e.cy, n = e.innerRadius, a = e.outerRadius, l = e.startAngle, u = e.endAngle, s = e.clockWise, f = e.children, d = x.useMemo(() => ({
    cx: t,
    cy: r,
    innerRadius: n,
    outerRadius: a,
    startAngle: l,
    endAngle: u,
    clockWise: s
  }), [t, r, n, a, l, u, s]);
  return /* @__PURE__ */ x.createElement(Xy.Provider, {
    value: d
  }, f);
}, RE = () => {
  var e = x.useContext(Xy), t = ce(Lu);
  return e || t;
}, N6 = (e) => {
  var t = e.value, r = e.formatter, n = ut(e.children) ? t : e.children;
  return typeof r == "function" ? r(n) : n;
}, Fd = (e) => e != null && typeof e == "function", $6 = (e, t) => {
  var r = an(t - e), n = Math.min(Math.abs(t - e), 360);
  return r * n;
}, R6 = (e, t, r, n, a, l) => {
  var u = e.offset, s = e.className, f = e.background, d = a.cx, v = a.cy, p = a.innerRadius, y = a.outerRadius, b = a.startAngle, k = a.endAngle, S = a.clockWise, w = (p + y) / 2, _ = $6(b, k), O = _ >= 0 ? 1 : -1, E, P;
  switch (t) {
    case "insideStart":
      E = b + O * u, P = S;
      break;
    case "insideEnd":
      E = k - O * u, P = !S;
      break;
    case "end":
      E = k + O * u, P = S;
      break;
    default:
      throw new Error("Unsupported position ".concat(t));
  }
  P = _ <= 0 ? P : !P;
  var I = f != null && f !== !1, C = I ? Gy(typeof f == "object" ? f.padding : void 0).x : 0, T = P ? 1 : -1, $ = n.textAnchor, B = n.startOffset, F = Vp(n, E6), q = B == null || ge(B) ? C : 0, W = w > 0 ? q / w * (180 / Math.PI) : 0, Q = E - T * W, V = Ei(d, v, w, Q), le = Ei(d, v, w, Q + T * 359), se = "M".concat(V.x, ",").concat(V.y, `
    A`).concat(w, ",").concat(w, ",0,1,").concat(P ? 0 : 1, `,
    `).concat(le.x, ",").concat(le.y), oe = ge(B) ? B + q : B ?? (q || void 0);
  return /* @__PURE__ */ x.createElement(zd, zn({}, F, {
    dominantBaseline: "central",
    className: Be("recharts-radial-bar-label", s),
    textAnchor: Yy($) ? $ : void 0,
    textPath: se,
    startOffset: oe,
    background: f,
    halo: l
  }), r);
}, L6 = (e, t, r) => {
  var n = e.cx, a = e.cy, l = e.innerRadius, u = e.outerRadius, s = e.startAngle, f = e.endAngle, d = (s + f) / 2;
  if (r === "outside") {
    var v = Ei(n, a, u + t, d), p = v.x, y = v.y;
    return {
      x: p,
      y,
      textAnchor: p >= n ? "start" : "end",
      verticalAnchor: "middle"
    };
  }
  if (r === "center")
    return {
      x: n,
      y: a,
      textAnchor: "middle",
      verticalAnchor: "middle"
    };
  if (r === "centerTop")
    return {
      x: n,
      y: a,
      textAnchor: "middle",
      verticalAnchor: "start"
    };
  if (r === "centerBottom")
    return {
      x: n,
      y: a,
      textAnchor: "middle",
      verticalAnchor: "end"
    };
  var b = (l + u) / 2, k = Ei(n, a, b, d), S = k.x, w = k.y;
  return {
    x: S,
    y: w,
    textAnchor: "middle",
    verticalAnchor: "middle"
  };
}, ca = (e) => e != null && "cx" in e && ge(e.cx), z6 = {
  angle: 0,
  offset: 5,
  zIndex: gt.label,
  position: "middle",
  textBreakAll: !1
};
function F6(e) {
  if (!ca(e))
    return e;
  var t = e.cx, r = e.cy, n = e.outerRadius, a = n * 2;
  return {
    x: t - n,
    y: r - n,
    width: a,
    upperWidth: a,
    lowerWidth: a,
    height: a
  };
}
function bi(e) {
  var t, r, n = P6(), a = n == null ? e : $n($n({}, e), EE(n, e)), l = fr(a, z6), u = l.viewBox, s = l.parentViewBox, f = l.position, d = l.value, v = l.children, p = l.content, y = l.className, b = y === void 0 ? "" : y, k = l.textBreakAll, S = l.labelRef, w = RE(), _ = x.useContext(Xy), O = $E(), E = wE(), P = l.zIndex === 0 ? E ?? l.zIndex : l.zIndex, I = Vy(P, l.background), C = f === "center" ? _ ?? O : w ?? O, T, $, B;
  u == null ? T = C : ca(u) ? T = u : T = fm(u);
  var F = F6(T);
  if (!T || ut(d) && ut(v) && !/* @__PURE__ */ x.isValidElement(p) && typeof p != "function")
    return null;
  var q = ca(T) && (f === "insideStart" || f === "insideEnd" || f === "end");
  if (ca(T))
    q || (B = L6(T, l.offset, l.position));
  else if (F) {
    var W = oT({
      viewBox: F,
      position: f,
      offset: l.offset,
      parentViewBox: ca(s) ? void 0 : s
    });
    B = $n($n({
      x: W.x,
      y: W.y,
      textAnchor: W.horizontalAnchor,
      verticalAnchor: W.verticalAnchor
    }, W.width !== void 0 ? {
      width: W.width
    } : {}), W.height !== void 0 ? {
      height: W.height
    } : {});
  }
  var Q = $n($n($n($n({}, ((t = B) === null || t === void 0 ? void 0 : t.x) !== void 0 ? {
    x: B.x
  } : {}), ((r = B) === null || r === void 0 ? void 0 : r.y) !== void 0 ? {
    y: B.y
  } : {}), l), {}, {
    viewBox: T
  });
  if (/* @__PURE__ */ x.isValidElement(p)) {
    Q.labelRef, Q.background, Q.halo;
    var V = Vp(Q, C6);
    return /* @__PURE__ */ x.cloneElement(p, V);
  }
  if (typeof p == "function") {
    Q.content;
    var le = Vp(Q, I6);
    if ($ = /* @__PURE__ */ x.createElement(p, le), /* @__PURE__ */ x.isValidElement($))
      return $;
  } else
    $ = N6(l);
  var se = Bt(l);
  return q && ca(T) ? R6(l, f, $, se, T, l.halo) : B == null ? null : /* @__PURE__ */ x.createElement(x.Fragment, null, l.background && /* @__PURE__ */ x.createElement(Gt, {
    zIndex: I
  }), /* @__PURE__ */ x.createElement(Gt, {
    zIndex: l.zIndex
  }, /* @__PURE__ */ x.createElement(bE, {
    value: P
  }, /* @__PURE__ */ x.createElement(zd, zn({
    ref: S,
    className: Be("recharts-label", b)
  }, se, B, {
    /*
     * textAnchor is decided by default based on the `position`
     * but we allow overriding via props for precise control.
     */
    textAnchor: Yy(se.textAnchor) ? se.textAnchor : B.textAnchor,
    breakAll: k,
    background: l.background,
    halo: l.halo
  }), $))));
}
bi.displayName = "Label";
var LE = (e, t, r) => {
  if (!e)
    return null;
  var n = {
    viewBox: t,
    labelRef: r
  };
  return e === !0 ? /* @__PURE__ */ x.createElement(bi, zn({
    key: "label-implicit"
  }, n)) : vn(e) ? /* @__PURE__ */ x.createElement(bi, zn({
    key: "label-implicit",
    value: e
  }, n)) : /* @__PURE__ */ x.isValidElement(e) ? e.type === bi ? /* @__PURE__ */ x.cloneElement(e, $n({
    key: "label-implicit"
  }, n)) : /* @__PURE__ */ x.createElement(bi, zn({
    key: "label-implicit",
    content: e
  }, n)) : Fd(e) ? /* @__PURE__ */ x.createElement(bi, zn({
    key: "label-implicit",
    content: e
  }, n)) : e && typeof e == "object" ? /* @__PURE__ */ x.createElement(bi, zn({}, e, {
    key: "label-implicit"
  }, n)) : null;
};
function Zy(e) {
  var t = e.label, r = e.labelRef, n = $E();
  return LE(t, n, r) || null;
}
function aG(e) {
  var t = e.label, r = RE();
  return LE(t, r) || null;
}
function Qy(e, t) {
  var r, n, a, l, u = ce((b) => kn(b, e)), s = ce((b) => An(b, t)), f = (r = ce((b) => !yn(b.zoom.x))) !== null && r !== void 0 ? r : !1, d = (n = ce((b) => !yn(b.zoom.y))) !== null && n !== void 0 ? n : !1, v = ((a = u == null ? void 0 : u.allowDataOverflow) !== null && a !== void 0 ? a : mt.allowDataOverflow) || f, p = ((l = s == null ? void 0 : s.allowDataOverflow) !== null && l !== void 0 ? l : yt.allowDataOverflow) || d, y = v || p;
  return {
    needClip: y,
    needClipX: v,
    needClipY: p
  };
}
function zE(e, t) {
  var r = Hy(), n = Qy(e, t), a = n.needClipX, l = n.needClipY, u = n.needClip, s = ce((_) => TO(_, e, !1)), f = ce((_) => MO(_, t, !1));
  if (!(!u || !r)) {
    var d = r.x, v = r.y, p = r.width, y = r.height, b = a && s ? Math.min(s[0], s[1]) : d - p / 2, k = l && f ? Math.min(f[0], f[1]) : v - y / 2, S = a && s ? Math.abs(s[1] - s[0]) : p * 2, w = l && f ? Math.abs(f[1] - f[0]) : y * 2;
    return {
      x: b,
      y: k,
      width: S,
      height: w,
      isXClipped: a && s != null,
      isYClipped: l && f != null
    };
  }
}
function FE(e) {
  var t = e.xAxisId, r = e.yAxisId, n = e.clipPathId, a = zE(t, r);
  return a == null ? null : /* @__PURE__ */ x.createElement("clipPath", {
    id: "clipPath-".concat(n)
  }, /* @__PURE__ */ x.createElement("rect", {
    x: a.x,
    y: a.y,
    width: a.width,
    height: a.height
  }));
}
var B6 = ["valueAccessor"], W6 = ["dataKey", "clockWise", "id", "textBreakAll", "zIndex"];
function Tf() {
  return Tf = Object.assign ? Object.assign.bind() : function(e) {
    for (var t = 1; t < arguments.length; t++) {
      var r = arguments[t];
      for (var n in r) ({}).hasOwnProperty.call(r, n) && (e[n] = r[n]);
    }
    return e;
  }, Tf.apply(null, arguments);
}
function OS(e, t) {
  if (e == null) return {};
  var r, n, a = U6(e, t);
  if (Object.getOwnPropertySymbols) {
    var l = Object.getOwnPropertySymbols(e);
    for (n = 0; n < l.length; n++) r = l[n], t.indexOf(r) === -1 && {}.propertyIsEnumerable.call(e, r) && (a[r] = e[r]);
  }
  return a;
}
function U6(e, t) {
  if (e == null) return {};
  var r = {};
  for (var n in e) if ({}.hasOwnProperty.call(e, n)) {
    if (t.indexOf(n) !== -1) continue;
    r[n] = e[n];
  }
  return r;
}
var K6 = (e) => {
  var t = Array.isArray(e.value) ? e.value[e.value.length - 1] : e.value;
  if (U8(t))
    return t;
}, BE = /* @__PURE__ */ x.createContext(void 0), WE = BE.Provider, UE = /* @__PURE__ */ x.createContext(void 0), oG = UE.Provider, KE = /* @__PURE__ */ x.createContext(void 0);
function HE(e) {
  var t = e.xAxisId, r = e.yAxisId, n = e.children, a = zE(t, r);
  return /* @__PURE__ */ x.createElement(KE.Provider, {
    value: a
  }, n);
}
function ES(e, t, r, n) {
  var a = r + n;
  return t === 0 ? e >= r && e <= a : Math.max(e, e + t) > r && Math.min(e, e + t) < a;
}
function H6(e, t) {
  return e == null || t == null ? !1 : t.isXClipped && !ES(e.x, e.width, t.x, t.width) || t.isYClipped && !ES(e.y, e.height, t.y, t.height);
}
function V6() {
  return x.useContext(BE);
}
function Y6() {
  return x.useContext(UE);
}
function Lc(e) {
  var t = e.valueAccessor, r = t === void 0 ? K6 : t, n = OS(e, B6), a = n.dataKey;
  n.clockWise;
  var l = n.id, u = n.textBreakAll, s = n.zIndex, f = OS(n, W6), d = V6(), v = Y6(), p = x.useContext(KE), y = O6(), b = Er(), k = S6(), S = b == null ? void 0 : k, w = bm(b), _ = d || v, O = s ?? gt.label, E = Vy(O, f.background);
  return !_ || !_.length ? null : /* @__PURE__ */ x.createElement(x.Fragment, null, f.background && /* @__PURE__ */ x.createElement(Gt, {
    zIndex: E
  }), /* @__PURE__ */ x.createElement(Gt, {
    zIndex: O
  }, /* @__PURE__ */ x.createElement(_6, {
    value: !0
  }, /* @__PURE__ */ x.createElement(bE, {
    value: O
  }, /* @__PURE__ */ x.createElement(Pt, {
    className: "recharts-label-list"
  }, _.map((P, I) => {
    var C, T, $;
    if (H6(d == null ? void 0 : d[I], p))
      return null;
    var B = (C = P.originalDataIndex) !== null && C !== void 0 ? C : I, F = ut(a) ? r(P, B) : Je(P.payload, a), q = ut(l) ? {} : {
      id: "".concat(l, "-").concat(B)
    }, W = y == null ? void 0 : y(I), Q = OE(n.background, W == null ? void 0 : W.background), V = S == null ? P.fill : A6({
      position: f.position,
      isPolar: ca(P.viewBox),
      hasFilledShapes: S.hasFilledShapes,
      shapeColors: (T = ($ = S.getShapeColors) === null || $ === void 0 ? void 0 : $.call(S, I)) !== null && T !== void 0 ? T : {
        fill: P.fill
      },
      pageBackground: w,
      hasOwnBackground: !!Q || !!f.halo
    }), le = EE(W, n, V);
    return /* @__PURE__ */ x.createElement(bi, Tf({
      key: "label-".concat(B)
    }, Bt(P), f, q, {
      fill: le.fill,
      style: le.style,
      background: le.background,
      parentViewBox: P.parentViewBox,
      value: F,
      textBreakAll: u,
      viewBox: P.viewBox,
      index: B,
      zIndex: 0
    }));
  }))))));
}
Lc.displayName = "LabelList";
function G6(e) {
  return typeof e == "object" && e !== null && !/* @__PURE__ */ x.isValidElement(e);
}
function VE(e) {
  var t = e.label, r = e.pointerEvents;
  if (!t)
    return null;
  if (t === !0)
    return /* @__PURE__ */ x.createElement(Lc, {
      key: "labelList-implicit",
      pointerEvents: r
    });
  if (/* @__PURE__ */ x.isValidElement(t) || Fd(t))
    return /* @__PURE__ */ x.createElement(Lc, {
      key: "labelList-implicit",
      content: t,
      pointerEvents: r
    });
  if (G6(t)) {
    var n;
    return /* @__PURE__ */ x.createElement(Lc, Tf({
      key: "labelList-implicit"
    }, t, {
      type: String(t.type),
      pointerEvents: (n = t.pointerEvents) !== null && n !== void 0 ? n : r
    }));
  }
  return null;
}
function Au() {
  return Au = Object.assign ? Object.assign.bind() : function(e) {
    for (var t = 1; t < arguments.length; t++) {
      var r = arguments[t];
      for (var n in r) ({}).hasOwnProperty.call(r, n) && (e[n] = r[n]);
    }
    return e;
  }, Au.apply(null, arguments);
}
var CS = (e) => {
  var t = e.cx, r = e.cy, n = e.r, a = e.className, l = Be("recharts-dot", a);
  return ge(t) && ge(r) && ge(n) ? /* @__PURE__ */ x.createElement("circle", Au({}, _r(e), Jf(e), {
    className: l,
    cx: t,
    cy: r,
    r: n
  })) : null;
}, Jy = (e) => {
  var t = e.fill;
  return t != null && typeof t == "object" ? /* @__PURE__ */ x.createElement(Qf, {
    fill: t,
    bounds: wm(2 * Number(e.r), 2 * Number(e.r))
  }, (r) => /* @__PURE__ */ x.createElement(CS, Au({}, e, {
    fill: r
  }))) : /* @__PURE__ */ x.createElement(CS, Au({}, e, {
    fill: t
  }));
}, q6 = {
  radiusAxis: {},
  angleAxis: {}
}, YE = Ot({
  name: "polarAxis",
  initialState: q6,
  reducers: {
    addRadiusAxis(e, t) {
      e.radiusAxis[t.payload.id] = De(t.payload);
    },
    removeRadiusAxis(e, t) {
      delete e.radiusAxis[t.payload.id];
    },
    addAngleAxis(e, t) {
      e.angleAxis[t.payload.id] = De(t.payload);
    },
    removeAngleAxis(e, t) {
      delete e.angleAxis[t.payload.id];
    }
  }
}), Bd = YE.actions, lG = Bd.addRadiusAxis, uG = Bd.removeRadiusAxis, sG = Bd.addAngleAxis, cG = Bd.removeAngleAxis, X6 = YE.reducer;
function Z6(e) {
  return e && typeof e == "object" && "className" in e && typeof e.className == "string" ? e.className : "";
}
var mp = { exports: {} }, $e = {};
/**
 * @license React
 * react-is.production.min.js
 *
 * Copyright (c) Facebook, Inc. and its affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */
var IS;
function Q6() {
  if (IS) return $e;
  IS = 1;
  var e = Symbol.for("react.element"), t = Symbol.for("react.portal"), r = Symbol.for("react.fragment"), n = Symbol.for("react.strict_mode"), a = Symbol.for("react.profiler"), l = Symbol.for("react.provider"), u = Symbol.for("react.context"), s = Symbol.for("react.server_context"), f = Symbol.for("react.forward_ref"), d = Symbol.for("react.suspense"), v = Symbol.for("react.suspense_list"), p = Symbol.for("react.memo"), y = Symbol.for("react.lazy"), b = Symbol.for("react.offscreen"), k;
  k = Symbol.for("react.module.reference");
  function S(w) {
    if (typeof w == "object" && w !== null) {
      var _ = w.$$typeof;
      switch (_) {
        case e:
          switch (w = w.type, w) {
            case r:
            case a:
            case n:
            case d:
            case v:
              return w;
            default:
              switch (w = w && w.$$typeof, w) {
                case s:
                case u:
                case f:
                case y:
                case p:
                case l:
                  return w;
                default:
                  return _;
              }
          }
        case t:
          return _;
      }
    }
  }
  return $e.ContextConsumer = u, $e.ContextProvider = l, $e.Element = e, $e.ForwardRef = f, $e.Fragment = r, $e.Lazy = y, $e.Memo = p, $e.Portal = t, $e.Profiler = a, $e.StrictMode = n, $e.Suspense = d, $e.SuspenseList = v, $e.isAsyncMode = function() {
    return !1;
  }, $e.isConcurrentMode = function() {
    return !1;
  }, $e.isContextConsumer = function(w) {
    return S(w) === u;
  }, $e.isContextProvider = function(w) {
    return S(w) === l;
  }, $e.isElement = function(w) {
    return typeof w == "object" && w !== null && w.$$typeof === e;
  }, $e.isForwardRef = function(w) {
    return S(w) === f;
  }, $e.isFragment = function(w) {
    return S(w) === r;
  }, $e.isLazy = function(w) {
    return S(w) === y;
  }, $e.isMemo = function(w) {
    return S(w) === p;
  }, $e.isPortal = function(w) {
    return S(w) === t;
  }, $e.isProfiler = function(w) {
    return S(w) === a;
  }, $e.isStrictMode = function(w) {
    return S(w) === n;
  }, $e.isSuspense = function(w) {
    return S(w) === d;
  }, $e.isSuspenseList = function(w) {
    return S(w) === v;
  }, $e.isValidElementType = function(w) {
    return typeof w == "string" || typeof w == "function" || w === r || w === a || w === n || w === d || w === v || w === b || typeof w == "object" && w !== null && (w.$$typeof === y || w.$$typeof === p || w.$$typeof === l || w.$$typeof === u || w.$$typeof === f || w.$$typeof === k || w.getModuleId !== void 0);
  }, $e.typeOf = S, $e;
}
var jS;
function J6() {
  return jS || (jS = 1, mp.exports = Q6()), mp.exports;
}
var eW = J6(), TS = (e) => typeof e == "string" ? e : e ? e.displayName || e.name || "Component" : "", MS = null, yp = null, GE = (e) => {
  if (e === MS && Array.isArray(yp))
    return yp;
  var t = [];
  return x.Children.forEach(e, (r) => {
    ut(r) || (eW.isFragment(r) ? t = t.concat(GE(r.props.children)) : t.push(r));
  }), yp = t, MS = e, t;
};
function tW(e, t) {
  var r = [], n = [];
  return Array.isArray(t) ? n = t.map((a) => TS(a)) : n = [TS(t)], GE(e).forEach((a) => {
    var l = _i(a, "type.displayName") || _i(a, "type.name");
    l && n.indexOf(l) !== -1 && r.push(a);
  }), r;
}
var qE = (e) => e && typeof e == "object" && "clipDot" in e ? !!e.clipDot : !0;
function DS(e, t) {
  var r = Object.keys(e);
  if (Object.getOwnPropertySymbols) {
    var n = Object.getOwnPropertySymbols(e);
    t && (n = n.filter(function(a) {
      return Object.getOwnPropertyDescriptor(e, a).enumerable;
    })), r.push.apply(r, n);
  }
  return r;
}
function NS(e) {
  for (var t = 1; t < arguments.length; t++) {
    var r = arguments[t] != null ? arguments[t] : {};
    t % 2 ? DS(Object(r), !0).forEach(function(n) {
      rW(e, n, r[n]);
    }) : Object.getOwnPropertyDescriptors ? Object.defineProperties(e, Object.getOwnPropertyDescriptors(r)) : DS(Object(r)).forEach(function(n) {
      Object.defineProperty(e, n, Object.getOwnPropertyDescriptor(r, n));
    });
  }
  return e;
}
function rW(e, t, r) {
  return (t = nW(t)) in e ? Object.defineProperty(e, t, { value: r, enumerable: !0, configurable: !0, writable: !0 }) : e[t] = r, e;
}
function nW(e) {
  var t = iW(e, "string");
  return typeof t == "symbol" ? t : t + "";
}
function iW(e, t) {
  if (typeof e != "object" || !e) return e;
  var r = e[Symbol.toPrimitive];
  if (r !== void 0) {
    var n = r.call(e, t);
    if (typeof n != "object") return n;
    throw new TypeError("@@toPrimitive must return a primitive value.");
  }
  return (t === "string" ? String : Number)(e);
}
function XE(e, t) {
  return NS(NS({}, t), e);
}
function aW(e) {
  return /* @__PURE__ */ x.isValidElement(e) ? e.props : e;
}
function oW(e, t) {
  return /* @__PURE__ */ x.cloneElement(e, XE(aW(e), t));
}
function lW(e) {
  if ("index" in e) {
    var t = e.index;
    return typeof t == "number" || typeof t == "string" ? t : void 0;
  }
}
function uW(e) {
  return "isActive" in e && e.isActive === !0;
}
function ZE(e) {
  var t = e.option, r = e.DefaultShape, n = e.shapeProps, a = e.activeClassName, l = a === void 0 ? "recharts-active-shape" : a, u = e.inActiveClassName, s = u === void 0 ? "recharts-shape" : u, f = lW(n), d;
  return /* @__PURE__ */ x.isValidElement(t) ? d = oW(t, n) : t === r ? d = /* @__PURE__ */ x.createElement(r, n) : typeof t == "function" ? d = t(n, f) : typeof t == "object" ? d = /* @__PURE__ */ x.createElement(r, XE(t, n)) : d = /* @__PURE__ */ x.createElement(r, n), uW(n) ? /* @__PURE__ */ x.createElement(Pt, {
    className: l
  }, d) : /* @__PURE__ */ x.createElement(Pt, {
    className: s
  }, d);
}
var QE = (e, t, r) => {
  var n = We();
  return (a, l) => (u) => {
    e == null || e(a, l, u), n(GO({
      activeIndex: String(l),
      activeDataKey: t,
      activeCoordinate: a.tooltipPosition,
      activeGraphicalItemId: r
    }));
  };
}, JE = (e) => {
  var t = We();
  return (r, n) => (a) => {
    e == null || e(r, n, a), t(R4());
  };
}, eC = (e, t, r) => {
  var n = We();
  return (a, l) => (u) => {
    e == null || e(a, l, u), n(L4({
      activeIndex: String(l),
      activeDataKey: t,
      activeCoordinate: a.tooltipPosition,
      activeGraphicalItemId: r
    }));
  };
};
function tC(e) {
  var t = e.tooltipEntrySettings, r = We(), n = Et(), a = x.useRef(null);
  return x.useLayoutEffect(() => {
    n || (a.current === null ? r(D4(t)) : a.current !== t && r(N4({
      prev: a.current,
      next: t
    })), a.current = t);
  }, [t, r, n]), x.useLayoutEffect(() => () => {
    a.current && (r($4(a.current)), a.current = null);
  }, [r]), null;
}
function rC(e) {
  var t = e.legendPayload, r = We(), n = Et(), a = x.useRef(null);
  return x.useLayoutEffect(() => {
    n || (a.current === null ? r(k_(t)) : a.current !== t && r(A_({
      prev: a.current,
      next: t
    })), a.current = t);
  }, [r, n, t]), x.useLayoutEffect(() => () => {
    a.current && (r(__(a.current)), a.current = null);
  }, [r]), null;
}
function fG(e) {
  var t = e.legendPayload, r = We(), n = ce(Ee), a = x.useRef(null);
  return x.useLayoutEffect(() => {
    n !== "centric" && n !== "radial" || (a.current === null ? r(k_(t)) : a.current !== t && r(A_({
      prev: a.current,
      next: t
    })), a.current = t);
  }, [r, n, t]), x.useLayoutEffect(() => () => {
    a.current && (r(__(a.current)), a.current = null);
  }, [r]), null;
}
function sW(e, t) {
  return hW(e) || dW(e, t) || fW(e, t) || cW();
}
function cW() {
  throw new TypeError(`Invalid attempt to destructure non-iterable instance.
In order to be iterable, non-array objects must have a [Symbol.iterator]() method.`);
}
function fW(e, t) {
  if (e) {
    if (typeof e == "string") return $S(e, t);
    var r = {}.toString.call(e).slice(8, -1);
    return r === "Object" && e.constructor && (r = e.constructor.name), r === "Map" || r === "Set" ? Array.from(e) : r === "Arguments" || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(r) ? $S(e, t) : void 0;
  }
}
function $S(e, t) {
  (t == null || t > e.length) && (t = e.length);
  for (var r = 0, n = Array(t); r < t; r++) n[r] = e[r];
  return n;
}
function dW(e, t) {
  var r = e == null ? null : typeof Symbol < "u" && e[Symbol.iterator] || e["@@iterator"];
  if (r != null) {
    var n, a, l, u, s = [], f = !0, d = !1;
    try {
      if (l = (r = r.call(e)).next, t !== 0) for (; !(f = (n = l.call(r)).done) && (s.push(n.value), s.length !== t); f = !0) ;
    } catch (v) {
      d = !0, a = v;
    } finally {
      try {
        if (!f && r.return != null && (u = r.return(), Object(u) !== u)) return;
      } finally {
        if (d) throw a;
      }
    }
    return s;
  }
}
function hW(e) {
  if (Array.isArray(e)) return e;
}
var eg = "index", nC = "append";
function dG(e) {
  return (t) => {
    if (t.payload == null || typeof t.payload != "object") return null;
    var r = Je(t.payload, e);
    return r == null ? null : typeof r == "string" || typeof r == "number" ? r : JSON.stringify(r);
  };
}
function tg(e, t) {
  var r = arguments.length > 2 && arguments[2] !== void 0 ? arguments[2] : [], n = [];
  for (var a of r)
    n.push({
      status: "removed",
      prev: a
    });
  for (var l = 0; l < t.length; l++) {
    var u = e[l], s = t[l];
    u != null ? n.push({
      status: "matched",
      prev: u,
      next: s
    }) : n.push({
      status: "added",
      next: s
    });
  }
  return n;
}
function vW(e, t) {
  var r = e.length / t.length, n = t.map((a, l) => e[Math.floor(l * r)]);
  return tg(n, t);
}
function pW(e, t) {
  var r = t.map((n, a) => e[a]);
  return tg(r, t);
}
function mW(e, t) {
  for (var r = /* @__PURE__ */ new Map(), n = 0; n < e.length; n++) {
    var a = e[n];
    if (a != null) {
      var l = t(a, n);
      l != null && !r.has(l) && r.set(l, a);
    }
  }
  return r;
}
function yW(e, t, r) {
  var n = mW(e, r), a = /* @__PURE__ */ new Set(), l = t.map((p, y) => {
    var b = r(p, y);
    if (b != null) {
      var k = n.get(b);
      if (k !== void 0)
        return a.add(b), k;
    }
  }), u = [];
  for (var s of n) {
    var f = sW(s, 2), d = f[0], v = f[1];
    a.has(d) || u.push(v);
  }
  return tg(l, t, u);
}
function Yp(e, t, r) {
  return t == null ? null : e == null ? t.map((n) => ({
    status: "added",
    next: n
  })) : r === eg ? vW(e, t) : r === nC ? pW(e, t) : yW(e, t, r);
}
function iC(e, t) {
  var r = x.useRef(e), n = x.useRef(t.current), a = x.useRef(!0);
  r.current !== e && (r.current = e, n.current = t.current, a.current = !1);
  var l = x.useCallback(function(u, s) {
    var f = arguments.length > 2 && arguments[2] !== void 0 ? arguments[2] : !0;
    if (s === 0) {
      a.current = !0;
      return;
    }
    s === 1 && (n.current = u), s > 0 && a.current && f && (t.current = u);
  }, [t]);
  return {
    startValue: n.current,
    syncStepValue: l
  };
}
function gW(e, t) {
  return SW(e) || wW(e, t) || bW(e, t) || xW();
}
function xW() {
  throw new TypeError(`Invalid attempt to destructure non-iterable instance.
In order to be iterable, non-array objects must have a [Symbol.iterator]() method.`);
}
function bW(e, t) {
  if (e) {
    if (typeof e == "string") return RS(e, t);
    var r = {}.toString.call(e).slice(8, -1);
    return r === "Object" && e.constructor && (r = e.constructor.name), r === "Map" || r === "Set" ? Array.from(e) : r === "Arguments" || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(r) ? RS(e, t) : void 0;
  }
}
function RS(e, t) {
  (t == null || t > e.length) && (t = e.length);
  for (var r = 0, n = Array(t); r < t; r++) n[r] = e[r];
  return n;
}
function wW(e, t) {
  var r = e == null ? null : typeof Symbol < "u" && e[Symbol.iterator] || e["@@iterator"];
  if (r != null) {
    var n, a, l, u, s = [], f = !0, d = !1;
    try {
      if (l = (r = r.call(e)).next, t !== 0) for (; !(f = (n = l.call(r)).done) && (s.push(n.value), s.length !== t); f = !0) ;
    } catch (v) {
      d = !0, a = v;
    } finally {
      try {
        if (!f && r.return != null && (u = r.return(), Object(u) !== u)) return;
      } finally {
        if (d) throw a;
      }
    }
    return s;
  }
}
function SW(e) {
  if (Array.isArray(e)) return e;
}
function aC(e, t) {
  var r = x.useState(!1), n = gW(r, 2), a = n[0], l = n[1], u = x.useCallback(() => {
    typeof e == "function" && e(), l(!0);
  }, [e]), s = x.useCallback(() => {
    typeof t == "function" && t(), l(!1);
  }, [t]);
  return {
    isAnimating: a,
    handleAnimationStart: u,
    handleAnimationEnd: s
  };
}
function oC(e) {
  var t, r = e.animationInput, n = e.animationIdPrefix, a = e.items, l = e.previousItemsRef, u = e.isAnimationActive, s = e.animationBegin, f = e.animationDuration, d = e.animationEasing, v = e.onAnimationStart, p = e.onAnimationEnd, y = e.animationInterpolateFn, b = e.animationMatchBy, k = e.shouldUpdatePreviousRef, S = e.children, w = e.layout, _ = j_(r, n), O = iC(_, l), E = (t = O.startValue) !== null && t !== void 0 ? t : null, P = Yp(E, a, b ?? eg);
  return /* @__PURE__ */ x.createElement(I_, {
    animationId: _,
    begin: s,
    duration: f,
    isActive: u,
    easing: d,
    onAnimationEnd: p,
    onAnimationStart: v,
    key: _
  }, (I) => {
    var C = E == null, T = a == null ? a : y(P, I, w), $ = k ? k(I) : I > 0;
    return O.syncStepValue(T, I, $), T == null ? null : S(T, I, C);
  });
}
var kW = /* @__PURE__ */ x.createContext(void 0), lC = (e) => {
  var t = e.id, r = e.type, n = e.children, a = Cu("recharts-".concat(r), t);
  return /* @__PURE__ */ x.createElement(kW.Provider, {
    value: a
  }, n(a));
}, AW = {
  cartesianItems: [],
  polarItems: []
}, uC = Ot({
  name: "graphicalItems",
  initialState: AW,
  reducers: {
    addCartesianGraphicalItem: {
      reducer(e, t) {
        e.cartesianItems.push(De(t.payload));
      },
      prepare: Ze()
    },
    replaceCartesianGraphicalItem: {
      reducer(e, t) {
        var r = t.payload, n = r.prev, a = r.next, l = kr(e).cartesianItems.indexOf(De(n));
        l > -1 && (e.cartesianItems[l] = De(a));
      },
      prepare: Ze()
    },
    removeCartesianGraphicalItem: {
      reducer(e, t) {
        var r = kr(e).cartesianItems.indexOf(De(t.payload));
        r > -1 && e.cartesianItems.splice(r, 1);
      },
      prepare: Ze()
    },
    addPolarGraphicalItem: {
      reducer(e, t) {
        e.polarItems.push(De(t.payload));
      },
      prepare: Ze()
    },
    removePolarGraphicalItem: {
      reducer(e, t) {
        var r = kr(e).polarItems.indexOf(De(t.payload));
        r > -1 && e.polarItems.splice(r, 1);
      },
      prepare: Ze()
    },
    replacePolarGraphicalItem: {
      reducer(e, t) {
        var r = t.payload, n = r.prev, a = r.next, l = kr(e).polarItems.indexOf(De(n));
        l > -1 && (e.polarItems[l] = De(a));
      },
      prepare: Ze()
    }
  }
}), Zo = uC.actions, _W = Zo.addCartesianGraphicalItem, PW = Zo.replaceCartesianGraphicalItem, OW = Zo.removeCartesianGraphicalItem, EW = Zo.addPolarGraphicalItem, CW = Zo.removePolarGraphicalItem, IW = Zo.replacePolarGraphicalItem, jW = uC.reducer, TW = (e) => {
  var t = We(), r = x.useRef(null);
  return x.useLayoutEffect(() => {
    r.current === null ? t(_W(e)) : r.current !== e && t(PW({
      prev: r.current,
      next: e
    })), r.current = e;
  }, [t, e]), x.useLayoutEffect(() => () => {
    r.current && (t(OW(r.current)), r.current = null);
  }, [t]), null;
}, sC = /* @__PURE__ */ x.memo(TW), MW = (e) => {
  var t = We(), r = x.useRef(null);
  return x.useLayoutEffect(() => {
    r.current === null ? t(EW(e)) : r.current !== e && t(IW({
      prev: r.current,
      next: e
    })), r.current = e;
  }, [t, e]), x.useLayoutEffect(() => () => {
    r.current && (t(CW(r.current)), r.current = null);
  }, [t]), null;
}, hG = /* @__PURE__ */ x.memo(MW), DW = ["fill", "stroke"], NW = ["id", "ref", "key"], $W = ["fill"];
function RW(e, t) {
  return BW(e) || FW(e, t) || zW(e, t) || LW();
}
function LW() {
  throw new TypeError(`Invalid attempt to destructure non-iterable instance.
In order to be iterable, non-array objects must have a [Symbol.iterator]() method.`);
}
function zW(e, t) {
  if (e) {
    if (typeof e == "string") return LS(e, t);
    var r = {}.toString.call(e).slice(8, -1);
    return r === "Object" && e.constructor && (r = e.constructor.name), r === "Map" || r === "Set" ? Array.from(e) : r === "Arguments" || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(r) ? LS(e, t) : void 0;
  }
}
function LS(e, t) {
  (t == null || t > e.length) && (t = e.length);
  for (var r = 0, n = Array(t); r < t; r++) n[r] = e[r];
  return n;
}
function FW(e, t) {
  var r = e == null ? null : typeof Symbol < "u" && e[Symbol.iterator] || e["@@iterator"];
  if (r != null) {
    var n, a, l, u, s = [], f = !0, d = !1;
    try {
      if (l = (r = r.call(e)).next, t !== 0) for (; !(f = (n = l.call(r)).done) && (s.push(n.value), s.length !== t); f = !0) ;
    } catch (v) {
      d = !0, a = v;
    } finally {
      try {
        if (!f && r.return != null && (u = r.return(), Object(u) !== u)) return;
      } finally {
        if (d) throw a;
      }
    }
    return s;
  }
}
function BW(e) {
  if (Array.isArray(e)) return e;
}
function zS(e, t) {
  var r = Object.keys(e);
  if (Object.getOwnPropertySymbols) {
    var n = Object.getOwnPropertySymbols(e);
    t && (n = n.filter(function(a) {
      return Object.getOwnPropertyDescriptor(e, a).enumerable;
    })), r.push.apply(r, n);
  }
  return r;
}
function FS(e) {
  for (var t = 1; t < arguments.length; t++) {
    var r = arguments[t] != null ? arguments[t] : {};
    t % 2 ? zS(Object(r), !0).forEach(function(n) {
      WW(e, n, r[n]);
    }) : Object.getOwnPropertyDescriptors ? Object.defineProperties(e, Object.getOwnPropertyDescriptors(r)) : zS(Object(r)).forEach(function(n) {
      Object.defineProperty(e, n, Object.getOwnPropertyDescriptor(r, n));
    });
  }
  return e;
}
function WW(e, t, r) {
  return (t = UW(t)) in e ? Object.defineProperty(e, t, { value: r, enumerable: !0, configurable: !0, writable: !0 }) : e[t] = r, e;
}
function UW(e) {
  var t = KW(e, "string");
  return typeof t == "symbol" ? t : t + "";
}
function KW(e, t) {
  if (typeof e != "object" || !e) return e;
  var r = e[Symbol.toPrimitive];
  if (r !== void 0) {
    var n = r.call(e, t);
    if (typeof n != "object") return n;
    throw new TypeError("@@toPrimitive must return a primitive value.");
  }
  return (t === "string" ? String : Number)(e);
}
function Gp(e, t) {
  if (e == null) return {};
  var r, n, a = HW(e, t);
  if (Object.getOwnPropertySymbols) {
    var l = Object.getOwnPropertySymbols(e);
    for (n = 0; n < l.length; n++) r = l[n], t.indexOf(r) === -1 && {}.propertyIsEnumerable.call(e, r) && (a[r] = e[r]);
  }
  return a;
}
function HW(e, t) {
  if (e == null) return {};
  var r = {};
  for (var n in e) if ({}.hasOwnProperty.call(e, n)) {
    if (t.indexOf(n) !== -1) continue;
    r[n] = e[n];
  }
  return r;
}
function Qo(e) {
  return e == null || typeof e != "object" ? !1 : Ur(e).color != null || Reflect.get(e, "stroke") != null;
}
var BS = /* @__PURE__ */ new WeakMap();
function Wd(e) {
  if (e != null) {
    var t = BS.get(e);
    if (t != null)
      return t;
    e.fill, e.stroke;
    var r = Gp(e, DW);
    return BS.set(e, r), r;
  }
}
function VW(e) {
  var t = {};
  if (e == null)
    return t;
  var r = Ur(e).color;
  return r != null && (t.fill = r), e.fillOpacity != null && (t.fillOpacity = e.fillOpacity), e.stroke != null && (t.stroke = e.stroke), e.strokeOpacity != null && (t.strokeOpacity = e.strokeOpacity), e.strokeWidth != null && (t.strokeWidth = e.strokeWidth), e.strokeDasharray != null && (t.strokeDasharray = e.strokeDasharray), t;
}
function YW(e) {
  return {
    fill: e.fill,
    stroke: e.stroke
  };
}
function cC(e) {
  var t = Er() != null, r = e.fill, n = e.stroke;
  return x.useMemo(() => t ? YW({
    fill: r,
    stroke: n
  }) : void 0, [t, r, n]);
}
function Mf(e, t) {
  if (!(t == null || !Qo(e)))
    return t;
}
function GW(e) {
  var t, r = (t = Ou(e)) !== null && t !== void 0 ? t : {};
  r.id, r.ref, r.key;
  var n = Gp(r, NW);
  if (n.fill != null && typeof n.fill != "string") {
    n.fill;
    var a = Gp(n, $W), l = Ur(e), u = l.color;
    return u == null ? a : FS(FS({}, a), {}, {
      fill: u
    });
  }
  return n;
}
function kc(e, t) {
  if (!(e == null || typeof e != "object")) {
    if (t === "fill")
      return Ur(e).color;
    var r = Reflect.get(e, t);
    return typeof r == "string" ? r : void 0;
  }
}
function rg(e, t, r, n) {
  var a, l, u, s, f, d = (a = Mf(e, n)) !== null && a !== void 0 ? a : {
    fill: t,
    stroke: r
  }, v = e != null && typeof e == "object" && "style" in e ? e.style : void 0;
  return {
    fill: (l = (u = kc(v, "fill")) !== null && u !== void 0 ? u : kc(e, "fill")) !== null && l !== void 0 ? l : d.fill,
    stroke: (s = (f = kc(v, "stroke")) !== null && f !== void 0 ? f : kc(e, "stroke")) !== null && s !== void 0 ? s : d.stroke
  };
}
function qW(e, t, r, n) {
  var a, l = rg(e, t, r, n);
  return (a = l.fill) !== null && a !== void 0 ? a : l.stroke;
}
function XW(e) {
  return Object.fromEntries(Object.entries(e).filter((t) => {
    var r = RW(t, 1), n = r[0];
    return n === "name" || !om(n) && !lm(n);
  }));
}
function WS(e, t) {
  var r = Object.keys(e);
  if (Object.getOwnPropertySymbols) {
    var n = Object.getOwnPropertySymbols(e);
    t && (n = n.filter(function(a) {
      return Object.getOwnPropertyDescriptor(e, a).enumerable;
    })), r.push.apply(r, n);
  }
  return r;
}
function ZW(e) {
  for (var t = 1; t < arguments.length; t++) {
    var r = arguments[t] != null ? arguments[t] : {};
    t % 2 ? WS(Object(r), !0).forEach(function(n) {
      QW(e, n, r[n]);
    }) : Object.getOwnPropertyDescriptors ? Object.defineProperties(e, Object.getOwnPropertyDescriptors(r)) : WS(Object(r)).forEach(function(n) {
      Object.defineProperty(e, n, Object.getOwnPropertyDescriptor(r, n));
    });
  }
  return e;
}
function QW(e, t, r) {
  return (t = JW(t)) in e ? Object.defineProperty(e, t, { value: r, enumerable: !0, configurable: !0, writable: !0 }) : e[t] = r, e;
}
function JW(e) {
  var t = eU(e, "string");
  return typeof t == "symbol" ? t : t + "";
}
function eU(e, t) {
  if (typeof e != "object" || !e) return e;
  var r = e[Symbol.toPrimitive];
  if (r !== void 0) {
    var n = r.call(e, t);
    if (typeof n != "object") return n;
    throw new TypeError("@@toPrimitive must return a primitive value.");
  }
  return (t === "string" ? String : Number)(e);
}
function tU(e, t) {
  if (e == null || t == null || typeof t != "object")
    return e;
  var r = t.fillOpacity, n = t.strokeOpacity, a = t.strokeWidth, l = t.strokeDasharray, u = Qo(t) ? Wd(e) : e;
  if (r == null && n == null && a == null && l == null)
    return Object.keys(u).length > 0 ? u : void 0;
  var s = ZW({}, u);
  return r != null && delete s.fillOpacity, n != null && delete s.strokeOpacity, a != null && delete s.strokeWidth, l != null && delete s.strokeDasharray, Object.keys(s).length > 0 ? s : void 0;
}
function fC(e, t) {
  var r, n = Er(), a = n == null || (r = e(n)) === null || r === void 0 ? void 0 : r.active;
  return Qo(t) ? Wd(a) : a;
}
function dC(e, t, r) {
  var n = Qo(r) ? Wd(t) : t;
  if (e === !0 || typeof e == "string")
    return n;
  if (e != null && typeof e == "object" && !/* @__PURE__ */ x.isValidElement(e))
    return tU(n, e);
}
var rU = ["type", "cx", "cy", "r", "className"];
function qp() {
  return qp = Object.assign ? Object.assign.bind() : function(e) {
    for (var t = 1; t < arguments.length; t++) {
      var r = arguments[t];
      for (var n in r) ({}).hasOwnProperty.call(r, n) && (e[n] = r[n]);
    }
    return e;
  }, qp.apply(null, arguments);
}
function nU(e, t) {
  if (e == null) return {};
  var r, n, a = iU(e, t);
  if (Object.getOwnPropertySymbols) {
    var l = Object.getOwnPropertySymbols(e);
    for (n = 0; n < l.length; n++) r = l[n], t.indexOf(r) === -1 && {}.propertyIsEnumerable.call(e, r) && (a[r] = e[r]);
  }
  return a;
}
function iU(e, t) {
  if (e == null) return {};
  var r = {};
  for (var n in e) if ({}.hasOwnProperty.call(e, n)) {
    if (t.indexOf(n) !== -1) continue;
    r[n] = e[n];
  }
  return r;
}
function ng(e) {
  if (typeof e == "string")
    return e;
  if (e != null && typeof e == "object" && !/* @__PURE__ */ x.isValidElement(e) && typeof e.symbol == "string")
    return e.symbol;
}
function US(e, t) {
  if (!(e == null || typeof e != "object" || /* @__PURE__ */ x.isValidElement(e))) {
    var r = e[t];
    return typeof r == "string" ? r : void 0;
  }
}
function aU(e) {
  return e === !0 ? !0 : e != null && typeof e == "object" && !/* @__PURE__ */ x.isValidElement(e) && e.symbol == null;
}
function oU(e, t, r) {
  var n, a, l, u = (n = ng(e)) !== null && n !== void 0 ? n : r && aU(e) ? "circle" : void 0;
  if (!(u == null || e == null))
    return {
      symbol: u,
      // colors in the dot object win over the graphical item, the same as in the dots
      fill: (a = US(e, "fill")) !== null && a !== void 0 ? a : t.fill,
      stroke: (l = US(e, "stroke")) !== null && l !== void 0 ? l : t.stroke
    };
}
function lU(e, t) {
  return t && !e ? "plainline" : void 0;
}
function hC(e) {
  var t = e.type, r = e.cx, n = e.cy, a = e.r, l = e.className, u = nU(e, rU);
  return /* @__PURE__ */ x.createElement(vA, qp({}, _r(u), Jf(e), {
    className: Be("recharts-dot", l),
    type: t,
    cx: r,
    cy: n,
    size: 2 * Number(a),
    sizeType: "diameter"
  }));
}
var uU = ["points"];
function KS(e, t) {
  var r = Object.keys(e);
  if (Object.getOwnPropertySymbols) {
    var n = Object.getOwnPropertySymbols(e);
    t && (n = n.filter(function(a) {
      return Object.getOwnPropertyDescriptor(e, a).enumerable;
    })), r.push.apply(r, n);
  }
  return r;
}
function eu(e) {
  for (var t = 1; t < arguments.length; t++) {
    var r = arguments[t] != null ? arguments[t] : {};
    t % 2 ? KS(Object(r), !0).forEach(function(n) {
      sU(e, n, r[n]);
    }) : Object.getOwnPropertyDescriptors ? Object.defineProperties(e, Object.getOwnPropertyDescriptors(r)) : KS(Object(r)).forEach(function(n) {
      Object.defineProperty(e, n, Object.getOwnPropertyDescriptor(r, n));
    });
  }
  return e;
}
function sU(e, t, r) {
  return (t = cU(t)) in e ? Object.defineProperty(e, t, { value: r, enumerable: !0, configurable: !0, writable: !0 }) : e[t] = r, e;
}
function cU(e) {
  var t = fU(e, "string");
  return typeof t == "symbol" ? t : t + "";
}
function fU(e, t) {
  if (typeof e != "object" || !e) return e;
  var r = e[Symbol.toPrimitive];
  if (r !== void 0) {
    var n = r.call(e, t);
    if (typeof n != "object") return n;
    throw new TypeError("@@toPrimitive must return a primitive value.");
  }
  return (t === "string" ? String : Number)(e);
}
function _u() {
  return _u = Object.assign ? Object.assign.bind() : function(e) {
    for (var t = 1; t < arguments.length; t++) {
      var r = arguments[t];
      for (var n in r) ({}).hasOwnProperty.call(r, n) && (e[n] = r[n]);
    }
    return e;
  }, _u.apply(null, arguments);
}
function dU(e, t) {
  if (e == null) return {};
  var r, n, a = hU(e, t);
  if (Object.getOwnPropertySymbols) {
    var l = Object.getOwnPropertySymbols(e);
    for (n = 0; n < l.length; n++) r = l[n], t.indexOf(r) === -1 && {}.propertyIsEnumerable.call(e, r) && (a[r] = e[r]);
  }
  return a;
}
function hU(e, t) {
  if (e == null) return {};
  var r = {};
  for (var n in e) if ({}.hasOwnProperty.call(e, n)) {
    if (t.indexOf(n) !== -1) continue;
    r[n] = e[n];
  }
  return r;
}
function vU(e) {
  var t = e.option, r = e.dotProps, n = e.className;
  if (/* @__PURE__ */ x.isValidElement(t))
    return /* @__PURE__ */ x.cloneElement(t, r);
  if (typeof t == "function")
    return t(r);
  var a = r ?? {};
  a.points;
  var l = dU(a, uU), u = Be(n, typeof t == "object" ? t.className : void 0), s = ng(t);
  return s != null ? /* @__PURE__ */ x.createElement(hC, _u({}, l, {
    type: s,
    className: u
  })) : /* @__PURE__ */ x.createElement(Jy, _u({}, l, {
    className: u
  }));
}
function pU(e, t) {
  return e == null ? !1 : t ? !0 : e.length === 1;
}
function mU(e) {
  var t = e.points, r = e.dot, n = e.className, a = e.dotClassName, l = e.dataKey, u = e.baseProps, s = e.unthemedColors, f = e.needClip, d = e.clipPathId, v = e.zIndex, p = v === void 0 ? gt.scatter : v;
  if (!pU(t, r))
    return null;
  var y = qE(r), b = Uj(r), k = t.map((w, _) => {
    var O, E, P = GW(w.payload), I = eu(eu(eu(eu(eu({
      r: 3
    }, u), Mf(w.payload, s)), {}, {
      // Dots are separate visual primitives; do not inherit the parent series opacity.
      fillOpacity: 1
    }, b), P), {}, {
      index: _,
      cx: (O = w.x) !== null && O !== void 0 ? O : void 0,
      cy: (E = w.y) !== null && E !== void 0 ? E : void 0,
      dataKey: l,
      value: w.value,
      payload: w.payload,
      points: t
    }), C = typeof P.className == "string" ? P.className : void 0;
    return /* @__PURE__ */ x.createElement(vU, {
      key: "dot-".concat(_),
      option: r,
      dotProps: I,
      className: Be(a, C)
    });
  }), S = {};
  return f && d != null && (S.clipPath = "url(#clipPath-".concat(y ? "" : "dots-").concat(d, ")")), /* @__PURE__ */ x.createElement(Gt, {
    zIndex: p
  }, /* @__PURE__ */ x.createElement(Pt, _u({
    className: n
  }, S), k));
}
function Xp() {
  return Xp = Object.assign ? Object.assign.bind() : function(e) {
    for (var t = 1; t < arguments.length; t++) {
      var r = arguments[t];
      for (var n in r) ({}).hasOwnProperty.call(r, n) && (e[n] = r[n]);
    }
    return e;
  }, Xp.apply(null, arguments);
}
function HS(e, t) {
  var r = Object.keys(e);
  if (Object.getOwnPropertySymbols) {
    var n = Object.getOwnPropertySymbols(e);
    t && (n = n.filter(function(a) {
      return Object.getOwnPropertyDescriptor(e, a).enumerable;
    })), r.push.apply(r, n);
  }
  return r;
}
function tu(e) {
  for (var t = 1; t < arguments.length; t++) {
    var r = arguments[t] != null ? arguments[t] : {};
    t % 2 ? HS(Object(r), !0).forEach(function(n) {
      yU(e, n, r[n]);
    }) : Object.getOwnPropertyDescriptors ? Object.defineProperties(e, Object.getOwnPropertyDescriptors(r)) : HS(Object(r)).forEach(function(n) {
      Object.defineProperty(e, n, Object.getOwnPropertyDescriptor(r, n));
    });
  }
  return e;
}
function yU(e, t, r) {
  return (t = gU(t)) in e ? Object.defineProperty(e, t, { value: r, enumerable: !0, configurable: !0, writable: !0 }) : e[t] = r, e;
}
function gU(e) {
  var t = xU(e, "string");
  return typeof t == "symbol" ? t : t + "";
}
function xU(e, t) {
  if (typeof e != "object" || !e) return e;
  var r = e[Symbol.toPrimitive];
  if (r !== void 0) {
    var n = r.call(e, t);
    if (typeof n != "object") return n;
    throw new TypeError("@@toPrimitive must return a primitive value.");
  }
  return (t === "string" ? String : Number)(e);
}
var bU = (e) => {
  var t, r, n = e.point, a = e.childIndex, l = e.mainColor, u = e.activeDot, s = e.themedActiveStyles, f = e.dataKey, d = e.clipPath;
  if (u === !1 || n.x == null || n.y == null)
    return null;
  var v = VW(n.payload), p = tu(tu({
    index: a,
    dataKey: f,
    cx: n.x,
    cy: n.y,
    r: 4,
    // the active dot takes the fill of its data entry instead of the series color
    fill: (t = (r = v.fill) !== null && r !== void 0 ? r : l) !== null && t !== void 0 ? t : "none",
    strokeWidth: 2,
    stroke: "#fff"
  }, dC(u, s, n.payload)), {}, {
    payload: n.payload,
    value: n.value
  }), y = tu(tu(tu({}, p), Ou(u)), Jf(u)), b, k = ng(u);
  return /* @__PURE__ */ x.isValidElement(u) ? b = /* @__PURE__ */ x.cloneElement(u, y) : typeof u == "function" ? b = u(y) : k != null ? b = /* @__PURE__ */ x.createElement(hC, Xp({}, y, {
    type: k
  })) : b = /* @__PURE__ */ x.createElement(Jy, y), /* @__PURE__ */ x.createElement(Pt, {
    className: "recharts-active-dot",
    clipPath: d
  }, b);
};
function VS(e) {
  var t = e.points, r = e.mainColor, n = e.activeDot, a = e.themedActiveStyles, l = e.itemDataKey, u = e.clipPath, s = e.zIndex, f = s === void 0 ? gt.activeDot : s, d = ce(Ti), v = vB();
  if (t == null || v == null)
    return null;
  var p = t.find((y) => v.includes(y.payload));
  return ut(p) ? null : /* @__PURE__ */ x.createElement(Gt, {
    zIndex: f
  }, /* @__PURE__ */ x.createElement(bU, {
    point: p,
    childIndex: Number(d),
    mainColor: r,
    dataKey: l,
    activeDot: n,
    themedActiveStyles: a,
    clipPath: u
  }));
}
function wU(e, t, r) {
  if (r <= 0)
    return 0;
  var n = [...t, e.dataKey].map(String), a = Array.from(new Set(n)).sort(), l = a.indexOf(String(e.dataKey));
  return l % r;
}
var vC = [], SU = () => vC;
function pC(e) {
  var t, r = Er(), n = (t = ce(r == null ? SU : EL)) !== null && t !== void 0 ? t : vC;
  return x.useCallback((a) => {
    if (e != null)
      return a.graphicalItems[wU({
        dataKey: e
      }, n, a.graphicalItems.length)];
  }, [e, n]);
}
function mC(e, t) {
  var r = pC(e), n = Qo(t);
  return x.useCallback((a) => {
    var l = Iu(r(a));
    return n ? Wd(l) : l;
  }, [r, n]);
}
function yC(e, t) {
  var r, n = Er(), a = pC(e);
  if (!(n == null || Qo(t)))
    return Ao((r = a(n)) === null || r === void 0 ? void 0 : r.fill);
}
function gC(e) {
  var t, r = e.dataKey, n = e.xAxisId, a = e.yAxisId, l = e.angleAxisId, u = e.radiusAxisId;
  return (t = ce((s) => OL(s, {
    dataKey: r,
    xAxisId: n,
    yAxisId: a,
    angleAxisId: l,
    radiusAxisId: u
  }))) !== null && t !== void 0 ? t : r;
}
function kU(e) {
  if (typeof e != "object" || e == null) return !1;
  if (Object.getPrototypeOf(e) === null) return !0;
  if (Object.prototype.toString.call(e) !== "[object Object]") {
    var t;
    const n = e[Symbol.toStringTag];
    return n == null || !(!((t = Object.getOwnPropertyDescriptor(e, Symbol.toStringTag)) === null || t === void 0) && t.writable) ? !1 : e.toString() === `[object ${n}]`;
  }
  let r = e;
  for (; Object.getPrototypeOf(r) !== null; ) r = Object.getPrototypeOf(r);
  return Object.getPrototypeOf(e) === r;
}
function AU(e) {
  return Array.isArray(e);
}
function _U(e, t = 1) {
  if (!ed(e)) return [];
  const r = [], n = Math.floor(t), a = (l, u) => {
    for (let s = 0; s < l.length; s++) {
      const f = l[s];
      PU(f) && u < n ? a(f, u + 1) : r.push(f);
    }
  };
  return a(Array.from(e), 0), r;
}
function PU(e) {
  return AU(e) || RM(e) || !!(e && e[Symbol.isConcatSpreadable]);
}
function OU(e) {
  return _U(e, 1);
}
function EU(e) {
  return e === "__proto__" || e === "constructor" || e === "prototype";
}
function gp(e, t) {
  if (e == null) return !0;
  switch (typeof t) {
    case "symbol":
    case "number":
    case "object":
      if (Array.isArray(t)) return YS(e, t);
      if (typeof t == "number" ? t = Vf(t) : typeof t == "object" && (Object.is(t == null ? void 0 : t.valueOf(), -0) ? t = "-0" : t = String(t)), ko(t)) return !1;
      if ((e == null ? void 0 : e[t]) === void 0) return !0;
      try {
        return delete e[t], !0;
      } catch {
        return !1;
      }
    case "string":
      if ((e == null ? void 0 : e[t]) === void 0 && um(t) && !ba(e, t)) return YS(e, cm(t));
      if (ko(t)) return !1;
      try {
        return delete e[t], !0;
      } catch {
        return !1;
      }
  }
}
function YS(e, t) {
  const r = t.map((u) => Vf(u)), n = r.slice(0, -1), a = r[r.length - 1];
  if (n.some((u) => EU(u))) return !1;
  const l = r.length === 1 ? e : _i(e, n);
  if ((l == null ? void 0 : l[a]) === void 0) return !0;
  if (ko(a)) return !1;
  try {
    return delete l[a], !0;
  } catch {
    return !1;
  }
}
function CU(e) {
  const t = e == null ? void 0 : e.constructor;
  return e === (typeof t == "function" ? t.prototype : Object.prototype);
}
function IU(e) {
  const t = Rc(e), r = t % 1;
  return r ? t - r : t;
}
function jU(e, t) {
  if (e = IU(e), e < 1 || !Number.isSafeInteger(e)) return [];
  const r = new Array(e);
  for (let n = 0; n < e; n++) r[n] = typeof t == "function" ? t(n) : n;
  return r;
}
function xC(e) {
  if (e == null) return [];
  switch (typeof e) {
    case "object":
    case "function":
      return ed(e) ? MU(e) : CU(e) ? TU(e) : Df(e);
    default:
      return Df(Object(e));
  }
}
function Df(e) {
  const t = [];
  for (const r in e) t.push(r);
  return t;
}
function TU(e) {
  return Df(e).filter((t) => t !== "constructor");
}
function MU(e) {
  const t = jU(e.length, (a) => `${a}`), r = new Set(t);
  qc(e) && (r.add("offset"), r.add("parent")), NA(e) && (r.add("buffer"), r.add("byteLength"), r.add("byteOffset"));
  const n = Df(e).filter((a) => !r.has(a));
  return Array.isArray(e) ? [...t, ...n] : [...t.filter((a) => ba(e, a)), ...n];
}
function bC(e) {
  const t = [];
  for (; e; )
    t.push(...Gc(e)), e = Object.getPrototypeOf(e);
  return t;
}
function DU(e, ...t) {
  if (e == null) return {};
  t = OU(t);
  const r = NU(e, t);
  for (let n = 0; n < t.length; n++) {
    const a = t[n];
    switch (typeof a) {
      case "object":
        if (Array.isArray(a)) gp(r, a);
        else {
          const l = Array.from(a);
          for (let u = 0; u < l.length; u++) gp(r, l[u]);
        }
        break;
      case "string":
      case "symbol":
      case "number":
        gp(r, a);
    }
  }
  return r;
}
function NU(e, t) {
  return t.some((r) => Array.isArray(r) || um(r)) ? RU(e) : $U(e);
}
function $U(e) {
  const t = {}, r = [...xC(e), ...bC(e)];
  for (let n = 0; n < r.length; n++) {
    const a = r[n];
    t[a] = e[a];
  }
  return t;
}
function RU(e) {
  const t = {}, r = [...xC(e), ...bC(e)];
  for (let n = 0; n < r.length; n++) {
    const a = r[n];
    t[a] = MM(e[a], (l) => {
      if (!kU(l))
        return l;
    });
  }
  return t;
}
function LU(e, t) {
  return WU(e) || BU(e, t) || FU(e, t) || zU();
}
function zU() {
  throw new TypeError(`Invalid attempt to destructure non-iterable instance.
In order to be iterable, non-array objects must have a [Symbol.iterator]() method.`);
}
function FU(e, t) {
  if (e) {
    if (typeof e == "string") return GS(e, t);
    var r = {}.toString.call(e).slice(8, -1);
    return r === "Object" && e.constructor && (r = e.constructor.name), r === "Map" || r === "Set" ? Array.from(e) : r === "Arguments" || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(r) ? GS(e, t) : void 0;
  }
}
function GS(e, t) {
  (t == null || t > e.length) && (t = e.length);
  for (var r = 0, n = Array(t); r < t; r++) n[r] = e[r];
  return n;
}
function BU(e, t) {
  var r = e == null ? null : typeof Symbol < "u" && e[Symbol.iterator] || e["@@iterator"];
  if (r != null) {
    var n, a, l, u, s = [], f = !0, d = !1;
    try {
      if (l = (r = r.call(e)).next, t !== 0) for (; !(f = (n = l.call(r)).done) && (s.push(n.value), s.length !== t); f = !0) ;
    } catch (v) {
      d = !0, a = v;
    } finally {
      try {
        if (!f && r.return != null && (u = r.return(), Object(u) !== u)) return;
      } finally {
        if (d) throw a;
      }
    }
    return s;
  }
}
function WU(e) {
  if (Array.isArray(e)) return e;
}
var qS = (e, t, r) => {
  var n = r ?? e;
  if (!ut(n))
    return pn(n, t, 0);
}, UU = (e, t, r) => {
  var n = {}, a = e.filter(nP), l = e.filter((d) => d.stackId == null), u = a.reduce((d, v) => {
    var p = d[v.stackId];
    return p == null && (p = []), p.push(v), d[v.stackId] = p, d;
  }, n), s = Object.entries(u).map((d) => {
    var v, p = LU(d, 2), y = p[0], b = p[1], k = b.map((w) => w.dataKey), S = qS(t, r, (v = b[0]) === null || v === void 0 ? void 0 : v.barSize);
    return {
      stackId: y,
      dataKeys: k,
      barSize: S
    };
  }), f = l.map((d) => {
    var v = [d.dataKey].filter((y) => y != null), p = qS(t, r, d.barSize);
    return {
      stackId: void 0,
      dataKeys: v,
      barSize: p
    };
  });
  return [...s, ...f];
};
function XS(e, t) {
  var r = Object.keys(e);
  if (Object.getOwnPropertySymbols) {
    var n = Object.getOwnPropertySymbols(e);
    t && (n = n.filter(function(a) {
      return Object.getOwnPropertyDescriptor(e, a).enumerable;
    })), r.push.apply(r, n);
  }
  return r;
}
function Ac(e) {
  for (var t = 1; t < arguments.length; t++) {
    var r = arguments[t] != null ? arguments[t] : {};
    t % 2 ? XS(Object(r), !0).forEach(function(n) {
      KU(e, n, r[n]);
    }) : Object.getOwnPropertyDescriptors ? Object.defineProperties(e, Object.getOwnPropertyDescriptors(r)) : XS(Object(r)).forEach(function(n) {
      Object.defineProperty(e, n, Object.getOwnPropertyDescriptor(r, n));
    });
  }
  return e;
}
function KU(e, t, r) {
  return (t = HU(t)) in e ? Object.defineProperty(e, t, { value: r, enumerable: !0, configurable: !0, writable: !0 }) : e[t] = r, e;
}
function HU(e) {
  var t = VU(e, "string");
  return typeof t == "symbol" ? t : t + "";
}
function VU(e, t) {
  if (typeof e != "object" || !e) return e;
  var r = e[Symbol.toPrimitive];
  if (r !== void 0) {
    var n = r.call(e, t);
    if (typeof n != "object") return n;
    throw new TypeError("@@toPrimitive must return a primitive value.");
  }
  return (t === "string" ? String : Number)(e);
}
function YU(e, t, r, n, a) {
  var l, u = n.length;
  if (!(u < 1)) {
    var s = pn(e, r, 0, !0), f, d = [];
    if (Ae((l = n[0]) === null || l === void 0 ? void 0 : l.barSize)) {
      var v = !1, p = r / u, y = n.reduce((O, E) => O + (E.barSize || 0), 0);
      y += (u - 1) * s, y >= r && (y -= (u - 1) * s, s = 0), y >= r && p > 0 && (v = !0, p *= 0.9, y = u * p);
      var b = Math.round((r - y) / 2), k = {
        offset: b - s,
        size: 0
      };
      f = n.reduce((O, E) => {
        var P, I = {
          stackId: E.stackId,
          dataKeys: E.dataKeys,
          position: {
            offset: k.offset + k.size + s,
            size: v ? p : (P = E.barSize) !== null && P !== void 0 ? P : 0
          }
        }, C = [...O, I];
        return k = I.position, C;
      }, d);
    } else {
      var S = pn(t, r, 0, !0);
      r - 2 * S - (u - 1) * s <= 0 && (s = 0);
      var w = (r - 2 * S - (u - 1) * s) / u;
      w > 1 && (w = Math.round(w));
      var _ = Ae(a) ? Math.min(w, a) : w;
      f = n.reduce((O, E, P) => [...O, {
        stackId: E.stackId,
        dataKeys: E.dataKeys,
        position: {
          offset: S + u * (w - _) / 2 + (_ + s) * P,
          size: _
        }
      }], d);
    }
    return f;
  }
}
var GU = (e, t, r, n, a, l, u) => {
  var s = ut(u) ? t : u, f = YU(r, n, a !== l ? a : l, e, s);
  return a !== l && f != null && (f = f.map((d) => Ac(Ac({}, d), {}, {
    position: Ac(Ac({}, d.position), {}, {
      offset: d.position.offset - a / 2
    })
  }))), f;
}, qU = (e, t) => {
  var r = Ad(t);
  if (!(!e || r == null || t == null)) {
    var n = t.stackId;
    if (n != null) {
      var a = e[n];
      if (a) {
        var l = a.stackedData;
        if (l)
          return l.find((u) => u.key === r);
      }
    }
  }
}, XU = (e, t) => {
  if (!(e == null || t == null)) {
    var r = e.find((n) => n.stackId === t.stackId && t.dataKey != null && n.dataKeys.includes(t.dataKey));
    if (r != null)
      return r.position;
  }
};
function ZU(e, t) {
  return e && typeof e == "object" && "zIndex" in e && typeof e.zIndex == "number" && Ae(e.zIndex) ? e.zIndex : t;
}
var QU = (e) => {
  var t = e.chartData, r = We(), n = Et();
  return x.useEffect(() => n ? () => {
  } : (r(K1(t)), () => {
    r(K1(void 0));
  }), [t, r, n]), null;
}, ZS = {
  x: 0,
  y: 0,
  width: 0,
  height: 0,
  padding: {
    top: 0,
    right: 0,
    bottom: 0,
    left: 0
  }
}, wC = Ot({
  name: "brush",
  initialState: ZS,
  reducers: {
    setBrushSettings(e, t) {
      return t.payload == null ? ZS : t.payload;
    }
  }
});
wC.actions.setBrushSettings;
var JU = wC.reducer, eK = (e, t) => {
  var r = e.x, n = e.y, a = t.x, l = t.y;
  return {
    x: Math.min(r, a),
    y: Math.min(n, l),
    width: Math.abs(a - r),
    height: Math.abs(l - n)
  };
}, tK = (e) => {
  var t = e.x1, r = e.y1, n = e.x2, a = e.y2;
  return eK({
    x: t,
    y: r
  }, {
    x: n,
    y: a
  });
};
function rK(e) {
  return (e % 180 + 180) % 180;
}
var nK = function(t) {
  var r = t.width, n = t.height, a = arguments.length > 1 && arguments[1] !== void 0 ? arguments[1] : 0, l = rK(a), u = l * Math.PI / 180, s = Math.atan(n / r), f = u > s && u < Math.PI - s ? n / Math.sin(u) : r / Math.cos(u);
  return Math.abs(f);
}, iK = {
  dots: [],
  areas: [],
  lines: []
}, SC = Ot({
  name: "referenceElements",
  initialState: iK,
  reducers: {
    addDot: (e, t) => {
      e.dots.push(t.payload);
    },
    removeDot: (e, t) => {
      var r = kr(e).dots.findIndex((n) => n === t.payload);
      r !== -1 && e.dots.splice(r, 1);
    },
    addArea: (e, t) => {
      e.areas.push(t.payload);
    },
    removeArea: (e, t) => {
      var r = kr(e).areas.findIndex((n) => n === t.payload);
      r !== -1 && e.areas.splice(r, 1);
    },
    addLine: (e, t) => {
      e.lines.push(De(t.payload));
    },
    removeLine: (e, t) => {
      var r = kr(e).lines.findIndex((n) => n === t.payload);
      r !== -1 && e.lines.splice(r, 1);
    }
  }
}), Jo = SC.actions, aK = Jo.addDot, oK = Jo.removeDot;
Jo.addArea;
Jo.removeArea;
var lK = Jo.addLine, uK = Jo.removeLine, sK = SC.reducer;
class kC {
  constructor(t) {
    var r = t.x, n = t.y;
    this.xAxisScale = r, this.yAxisScale = n;
  }
  map(t, r) {
    var n, a, l = r.position;
    return {
      x: (n = this.xAxisScale.map(t.x, {
        position: l
      })) !== null && n !== void 0 ? n : 0,
      y: (a = this.yAxisScale.map(t.y, {
        position: l
      })) !== null && a !== void 0 ? a : 0
    };
  }
  mapWithFallback(t, r) {
    var n, a, l = r.position, u = r.fallback, s, f;
    return u === "rangeMin" ? s = this.yAxisScale.rangeMin() : u === "rangeMax" ? s = this.yAxisScale.rangeMax() : s = 0, u === "rangeMin" ? f = this.xAxisScale.rangeMin() : u === "rangeMax" ? f = this.xAxisScale.rangeMax() : f = 0, {
      x: (n = this.xAxisScale.map(t.x, {
        position: l
      })) !== null && n !== void 0 ? n : f,
      y: (a = this.yAxisScale.map(t.y, {
        position: l
      })) !== null && a !== void 0 ? a : s
    };
  }
  isInRange(t) {
    var r = t.x, n = t.y, a = r == null || this.xAxisScale.isInRange(r), l = n == null || this.yAxisScale.isInRange(n);
    return a && l;
  }
}
function QS(e, t) {
  var r = Object.keys(e);
  if (Object.getOwnPropertySymbols) {
    var n = Object.getOwnPropertySymbols(e);
    t && (n = n.filter(function(a) {
      return Object.getOwnPropertyDescriptor(e, a).enumerable;
    })), r.push.apply(r, n);
  }
  return r;
}
function Nf(e) {
  for (var t = 1; t < arguments.length; t++) {
    var r = arguments[t] != null ? arguments[t] : {};
    t % 2 ? QS(Object(r), !0).forEach(function(n) {
      cK(e, n, r[n]);
    }) : Object.getOwnPropertyDescriptors ? Object.defineProperties(e, Object.getOwnPropertyDescriptors(r)) : QS(Object(r)).forEach(function(n) {
      Object.defineProperty(e, n, Object.getOwnPropertyDescriptor(r, n));
    });
  }
  return e;
}
function cK(e, t, r) {
  return (t = fK(t)) in e ? Object.defineProperty(e, t, { value: r, enumerable: !0, configurable: !0, writable: !0 }) : e[t] = r, e;
}
function fK(e) {
  var t = dK(e, "string");
  return typeof t == "symbol" ? t : t + "";
}
function dK(e, t) {
  if (typeof e != "object" || !e) return e;
  var r = e[Symbol.toPrimitive];
  if (r !== void 0) {
    var n = r.call(e, t);
    if (typeof n != "object") return n;
    throw new TypeError("@@toPrimitive must return a primitive value.");
  }
  return (t === "string" ? String : Number)(e);
}
function $f() {
  return $f = Object.assign ? Object.assign.bind() : function(e) {
    for (var t = 1; t < arguments.length; t++) {
      var r = arguments[t];
      for (var n in r) ({}).hasOwnProperty.call(r, n) && (e[n] = r[n]);
    }
    return e;
  }, $f.apply(null, arguments);
}
var hK = (e, t) => {
  var r;
  if (/* @__PURE__ */ x.isValidElement(e))
    r = /* @__PURE__ */ x.cloneElement(e, t);
  else if (typeof e == "function")
    r = e(t);
  else {
    if (!Ae(t.x1) || !Ae(t.y1) || !Ae(t.x2) || !Ae(t.y2))
      return null;
    r = /* @__PURE__ */ x.createElement("line", $f({}, t, {
      className: "recharts-reference-line-line"
    }));
  }
  return r;
}, vK = (e, t, r, n, a, l) => {
  var u = l.x, s = l.width, f = a.map(e, {
    position: r
  });
  if (!Ae(f) || t === "discard" && !a.isInRange(f))
    return null;
  var d = [{
    x: u + s,
    y: f
  }, {
    x: u,
    y: f
  }];
  return n === "left" ? d.reverse() : d;
}, pK = (e, t, r, n, a, l) => {
  var u = l.y, s = l.height, f = a.map(e, {
    position: r
  });
  if (!Ae(f) || t === "discard" && !a.isInRange(f))
    return null;
  var d = [{
    x: f,
    y: u + s
  }, {
    x: f,
    y: u
  }];
  return n === "top" ? d.reverse() : d;
}, mK = (e, t, r, n) => {
  var a = [n.mapWithFallback(e[0], {
    position: r,
    fallback: "rangeMin"
  }), n.mapWithFallback(e[1], {
    position: r,
    fallback: "rangeMax"
  })];
  return t === "discard" && a.some((l) => !n.isInRange(l)) ? null : a;
}, yK = (e, t, r, n, a, l, u) => {
  var s = u.x, f = u.y, d = u.segment, v = u.ifOverflow, p = vn(s), y = vn(f);
  return y ? vK(f, v, n, l, t, r) : p ? pK(s, v, n, a, e, r) : d != null && d.length === 2 ? mK(d, v, n, new kC({
    x: e,
    y: t
  })) : null;
};
function gK(e) {
  var t = We();
  return x.useEffect(() => (t(lK(e)), () => {
    t(uK(e));
  })), null;
}
function xK(e) {
  var t = e.xAxisId, r = e.yAxisId, n = e.shape, a = e.className, l = e.ifOverflow, u = Et(), s = cE(), f = ce((T) => kn(T, t)), d = ce((T) => An(T, r)), v = ce((T) => Ci(T, "xAxis", t, u)), p = ce((T) => Ci(T, "yAxis", r, u)), y = md();
  if (!s || !y || f == null || d == null || v == null || p == null)
    return null;
  var b = yK(v, p, y, e.position, f.orientation, d.orientation, e);
  if (!b)
    return null;
  var k = b[0], S = b[1];
  if (k == null || S == null)
    return null;
  var w = k.x, _ = k.y, O = S.x, E = S.y, P = l === "hidden" ? "url(#".concat(s, ")") : void 0, I = Nf(Nf({
    clipPath: P
  }, Bt(e)), {}, {
    x1: w,
    y1: _,
    x2: O,
    y2: E
  }), C = tK({
    x1: w,
    y1: _,
    x2: O,
    y2: E
  });
  return /* @__PURE__ */ x.createElement(Gt, {
    zIndex: e.zIndex
  }, /* @__PURE__ */ x.createElement(Pt, {
    className: Be("recharts-reference-line", a)
  }, hK(n, I), /* @__PURE__ */ x.createElement(qy, $f({}, C, {
    lowerWidth: C.width,
    upperWidth: C.width
  }), /* @__PURE__ */ x.createElement(Zy, {
    label: e.label
  }), e.children)));
}
var bK = {
  ifOverflow: "discard",
  xAxisId: 0,
  yAxisId: 0,
  label: !1,
  position: "middle",
  zIndex: gt.line
}, wK = {
  fill: "none",
  stroke: "#ccc",
  fillOpacity: 1,
  strokeWidth: 1
};
function AC(e) {
  var t = sn((n) => Iu(n.reference), e, wK), r = fr(Nf(Nf({}, e), t), bK);
  return /* @__PURE__ */ x.createElement(x.Fragment, null, /* @__PURE__ */ x.createElement(gK, {
    yAxisId: r.yAxisId,
    xAxisId: r.xAxisId,
    ifOverflow: r.ifOverflow,
    x: r.x,
    y: r.y,
    segment: r.segment
  }), /* @__PURE__ */ x.createElement(xK, r));
}
AC.displayName = "ReferenceLine";
function JS(e, t) {
  var r = Object.keys(e);
  if (Object.getOwnPropertySymbols) {
    var n = Object.getOwnPropertySymbols(e);
    t && (n = n.filter(function(a) {
      return Object.getOwnPropertyDescriptor(e, a).enumerable;
    })), r.push.apply(r, n);
  }
  return r;
}
function yo(e) {
  for (var t = 1; t < arguments.length; t++) {
    var r = arguments[t] != null ? arguments[t] : {};
    t % 2 ? JS(Object(r), !0).forEach(function(n) {
      SK(e, n, r[n]);
    }) : Object.getOwnPropertyDescriptors ? Object.defineProperties(e, Object.getOwnPropertyDescriptors(r)) : JS(Object(r)).forEach(function(n) {
      Object.defineProperty(e, n, Object.getOwnPropertyDescriptor(r, n));
    });
  }
  return e;
}
function SK(e, t, r) {
  return (t = kK(t)) in e ? Object.defineProperty(e, t, { value: r, enumerable: !0, configurable: !0, writable: !0 }) : e[t] = r, e;
}
function kK(e) {
  var t = AK(e, "string");
  return typeof t == "symbol" ? t : t + "";
}
function AK(e, t) {
  if (typeof e != "object" || !e) return e;
  var r = e[Symbol.toPrimitive];
  if (r !== void 0) {
    var n = r.call(e, t);
    if (typeof n != "object") return n;
    throw new TypeError("@@toPrimitive must return a primitive value.");
  }
  return (t === "string" ? String : Number)(e);
}
function Rf() {
  return Rf = Object.assign ? Object.assign.bind() : function(e) {
    for (var t = 1; t < arguments.length; t++) {
      var r = arguments[t];
      for (var n in r) ({}).hasOwnProperty.call(r, n) && (e[n] = r[n]);
    }
    return e;
  }, Rf.apply(null, arguments);
}
var _K = (e, t, r, n, a) => {
  var l = vn(e), u = vn(t), s = Et(), f = ce((k) => Ci(k, "xAxis", r, s)), d = ce((k) => Ci(k, "yAxis", n, s));
  if (!l || !u || f == null || d == null)
    return null;
  var v = new kC({
    x: f,
    y: d
  }), p = f.map(e, {
    position: "middle"
  }), y = d.map(t, {
    position: "middle"
  });
  if (!Ae(p) || !Ae(y))
    return null;
  var b = {
    x: p,
    y
  };
  return a === "discard" && !v.isInRange(b) ? null : b;
};
function PK(e) {
  var t = We();
  return x.useEffect(() => (t(aK(e)), () => {
    t(oK(e));
  })), null;
}
var OK = (e, t) => {
  var r;
  return /* @__PURE__ */ x.isValidElement(e) ? r = /* @__PURE__ */ x.cloneElement(e, t) : typeof e == "function" ? r = e(t) : r = /* @__PURE__ */ x.createElement(Jy, Rf({}, t, {
    cx: t.cx,
    cy: t.cy,
    className: "recharts-reference-dot-dot"
  })), r;
};
function EK(e) {
  var t = e.x, r = e.y, n = e.r, a = cE(), l = _K(t, r, e.xAxisId, e.yAxisId, e.ifOverflow);
  if (!l)
    return null;
  var u = l.x, s = l.y, f = e.shape, d = e.className, v = e.ifOverflow, p = v === "hidden" ? "url(#".concat(a, ")") : void 0, y = yo(yo({
    clipPath: p
  }, Bt(e)), {}, {
    fill: e.paintFill,
    cx: u ?? void 0,
    cy: s ?? void 0
  });
  return /* @__PURE__ */ x.createElement(Gt, {
    zIndex: e.zIndex
  }, /* @__PURE__ */ x.createElement(Pt, {
    className: Be("recharts-reference-dot", d)
  }, e.fillDefinition != null && /* @__PURE__ */ x.createElement("defs", null, e.fillDefinition), OK(f, y), /* @__PURE__ */ x.createElement(qy, {
    x: u - n,
    y: s - n,
    width: 2 * n,
    height: 2 * n,
    upperWidth: 2 * n,
    lowerWidth: 2 * n
  }, /* @__PURE__ */ x.createElement(Zy, {
    label: e.label
  }), e.children)));
}
var CK = {
  ifOverflow: "discard",
  xAxisId: 0,
  yAxisId: 0,
  r: 10,
  label: !1,
  zIndex: gt.scatter
}, IK = {
  fill: "#fff",
  stroke: "#ccc",
  fillOpacity: 1,
  strokeWidth: 1
};
function _C(e) {
  var t, r = yo(yo({}, e), {}, {
    fill: ju(e.fill).color
  }), n = sn((S) => Iu(S.reference), r, IK), a = fr(yo(yo({}, r), n), CK), l = a.x, u = a.y, s = a.r, f = a.ifOverflow, d = a.yAxisId, v = a.xAxisId, p = eM((S) => S.reference), y = uM((t = e.fill) !== null && t !== void 0 ? t : p, a.fill, "recharts-reference-dot-fill", {
    width: 2 * s,
    height: 2 * s
  }), b = y.paint, k = y.definition;
  return /* @__PURE__ */ x.createElement(x.Fragment, null, /* @__PURE__ */ x.createElement(PK, {
    y: u,
    x: l,
    r: s,
    yAxisId: d,
    xAxisId: v,
    ifOverflow: f
  }), /* @__PURE__ */ x.createElement(EK, Rf({}, a, {
    paintFill: b,
    fillDefinition: k
  })));
}
_C.displayName = "ReferenceDot";
function jK() {
}
function ek(e) {
  if (!e || typeof e != "object") return !1;
  const t = Object.getPrototypeOf(e);
  return t === null || t === Object.prototype || Object.getPrototypeOf(t) === null ? Object.prototype.toString.call(e) === "[object Object]" : !1;
}
function TK(e, t, r) {
  return ou(e, t, void 0, void 0, void 0, void 0, r);
}
function ou(e, t, r, n, a, l, u) {
  const s = u(e, t, r, n, a, l);
  if (s !== void 0) return s;
  if (typeof e == typeof t) switch (typeof e) {
    case "bigint":
    case "string":
    case "boolean":
    case "symbol":
    case "undefined":
      return e === t;
    case "number":
      return e === t || Object.is(e, t);
    case "function":
      return e === t;
    case "object":
      return fu(e, t, l, u);
  }
  return fu(e, t, l, u);
}
function fu(e, t, r, n) {
  var a;
  if (Object.is(e, t)) return !0;
  let l = Yc(e), u = Yc(t);
  if (l === "[object Arguments]" && (l = jc), u === "[object Arguments]" && (u = jc), l !== u) return !1;
  switch (l) {
    case km:
      return e.toString() === t.toString();
    case Am: {
      const d = e.valueOf(), v = t.valueOf();
      return DA(d, v);
    }
    case _m:
    case xA:
    case gA:
      return Object.is(e.valueOf(), t.valueOf());
    case mA:
      return e.source === t.source && e.flags === t.flags;
    case PM:
      return e === t;
  }
  r = (a = r) !== null && a !== void 0 ? a : /* @__PURE__ */ new Map();
  const s = r.get(e), f = r.get(t);
  if (s != null && f != null) return s === t;
  r.set(e, t), r.set(t, e);
  try {
    switch (l) {
      case bA:
        if (e.size !== t.size) return !1;
        for (const [d, v] of e.entries()) if (!t.has(d) || !ou(v, t.get(d), d, e, t, r, n)) return !1;
        return !0;
      case wA: {
        if (e.size !== t.size) return !1;
        const d = Array.from(e.values()), v = Array.from(t.values());
        for (let p = 0; p < d.length; p++) {
          const y = d[p], b = v.findIndex((k) => ou(y, k, void 0, e, t, r, n));
          if (b === -1) return !1;
          v.splice(b, 1);
        }
        return !0;
      }
      case SA:
      case _A:
      case PA:
      case OA:
      case EA:
      case EM:
      case CA:
      case IA:
      case jA:
      case CM:
      case TA:
      case MA:
        if (qc(e) !== qc(t) || e.length !== t.length) return !1;
        for (let d = 0; d < e.length; d++) if (!ou(e[d], t[d], d, e, t, r, n)) return !1;
        return !0;
      case kA:
        return e.byteLength !== t.byteLength ? !1 : fu(new Uint8Array(e), new Uint8Array(t), r, n);
      case AA:
        return e.byteLength !== t.byteLength || e.byteOffset !== t.byteOffset ? !1 : fu(new Uint8Array(e), new Uint8Array(t), r, n);
      case OM:
        return e.name === t.name && e.message === t.message;
      case jc: {
        if (!(fu(e.constructor, t.constructor, r, n) || ek(e) && ek(t))) return !1;
        const d = [...Object.keys(e), ...Gc(e)], v = [...Object.keys(t), ...Gc(t)];
        if (d.length !== v.length) return !1;
        for (let p = 0; p < d.length; p++) {
          const y = d[p], b = e[y];
          if (!ba(t, y)) return !1;
          const k = t[y];
          if (!ou(b, k, y, e, t, r, n)) return !1;
        }
        return !0;
      }
      default:
        return !1;
    }
  } finally {
    r.delete(e), r.delete(t);
  }
}
function MK(e, t) {
  return TK(e, t, jK);
}
function PC(e, t) {
  if (t < 1)
    return [];
  if (t === 1)
    return e;
  for (var r = [], n = 0; n < e.length; n += t) {
    var a = e[n];
    a !== void 0 && r.push(a);
  }
  return r;
}
function DK(e, t, r) {
  var n = {
    width: e.width + t.width,
    height: e.height + t.height
  };
  return nK(n, r);
}
function NK(e, t, r) {
  var n = r === "width", a = e.x, l = e.y, u = e.width, s = e.height;
  return t === 1 ? {
    start: n ? a : l,
    end: n ? a + u : l + s
  } : {
    start: n ? a + u : l + s,
    end: n ? a : l
  };
}
function Pu(e, t, r, n, a) {
  if (e * t < e * n || e * t > e * a)
    return !1;
  var l = r();
  return e * (t - e * l / 2 - n) >= 0 && e * (t + e * l / 2 - a) <= 0;
}
function $K(e, t) {
  return PC(e, t + 1);
}
function tk(e, t) {
  var r = Object.keys(e);
  if (Object.getOwnPropertySymbols) {
    var n = Object.getOwnPropertySymbols(e);
    t && (n = n.filter(function(a) {
      return Object.getOwnPropertyDescriptor(e, a).enumerable;
    })), r.push.apply(r, n);
  }
  return r;
}
function Lf(e) {
  for (var t = 1; t < arguments.length; t++) {
    var r = arguments[t] != null ? arguments[t] : {};
    t % 2 ? tk(Object(r), !0).forEach(function(n) {
      RK(e, n, r[n]);
    }) : Object.getOwnPropertyDescriptors ? Object.defineProperties(e, Object.getOwnPropertyDescriptors(r)) : tk(Object(r)).forEach(function(n) {
      Object.defineProperty(e, n, Object.getOwnPropertyDescriptor(r, n));
    });
  }
  return e;
}
function RK(e, t, r) {
  return (t = LK(t)) in e ? Object.defineProperty(e, t, { value: r, enumerable: !0, configurable: !0, writable: !0 }) : e[t] = r, e;
}
function LK(e) {
  var t = zK(e, "string");
  return typeof t == "symbol" ? t : t + "";
}
function zK(e, t) {
  if (typeof e != "object" || !e) return e;
  var r = e[Symbol.toPrimitive];
  if (r !== void 0) {
    var n = r.call(e, t);
    if (typeof n != "object") return n;
    throw new TypeError("@@toPrimitive must return a primitive value.");
  }
  return (t === "string" ? String : Number)(e);
}
function FK(e, t, r, n, a) {
  for (var l = (n || []).slice(), u = t.start, s = t.end, f = 0, d = 1, v = u, p, y = function() {
    var S = n == null ? void 0 : n[f];
    if (S === void 0) {
      var w = PC(n, d), _ = w[0];
      return p == null || _ == null ? {
        v: w
      } : {
        v: [Lf(Lf({}, _), {}, {
          tickCoord: p
        }), ...w.slice(1)]
      };
    }
    var O = f, E, P = () => (E === void 0 && (E = r(S, O)), E), I = S.coordinate;
    if (f === 0) {
      var C = e * (I - e * P() / 2 - v);
      C < 0 && (I -= C * e, p = I);
    }
    var T = f === 0 || Pu(e, I, P, v, s);
    T || (f = 0, v = u, d += 1), T && (v = I + e * (P() / 2 + a), f += d);
  }, b; d <= l.length; )
    if (b = y(), b) return b.v;
  return [];
}
function BK(e, t, r, n, a) {
  var l = (n || []).slice(), u = l.length;
  if (u === 0)
    return [];
  for (var s = t.start, f = t.end, d = 1; d <= u; d++) {
    for (var v = (u - 1) % d, p = s, y = !0, b = void 0, k = function() {
      var I = n[w];
      if (I == null)
        return 0;
      var C = w, T, $ = () => (T === void 0 && (T = r(I, C)), T), B = I.coordinate;
      if (w === u - 1) {
        var F = e * (B + e * $() / 2 - f);
        F > 0 && (B -= F * e), b = B;
      }
      var q = w === v || Pu(e, B, $, p, f);
      if (!q)
        return y = !1, 1;
      q && (p = B + e * ($() / 2 + a));
    }, S, w = v; w < u && (S = k(), !(S !== 0 && S === 1)); w += d)
      ;
    if (y) {
      for (var _ = [], O = v; O < u; O += d) {
        var E = n[O];
        E != null && _.push(O === u - 1 && b != null ? Lf(Lf({}, E), {}, {
          tickCoord: b
        }) : E);
      }
      return _;
    }
  }
  return [];
}
function rk(e, t) {
  var r = Object.keys(e);
  if (Object.getOwnPropertySymbols) {
    var n = Object.getOwnPropertySymbols(e);
    t && (n = n.filter(function(a) {
      return Object.getOwnPropertyDescriptor(e, a).enumerable;
    })), r.push.apply(r, n);
  }
  return r;
}
function Ft(e) {
  for (var t = 1; t < arguments.length; t++) {
    var r = arguments[t] != null ? arguments[t] : {};
    t % 2 ? rk(Object(r), !0).forEach(function(n) {
      WK(e, n, r[n]);
    }) : Object.getOwnPropertyDescriptors ? Object.defineProperties(e, Object.getOwnPropertyDescriptors(r)) : rk(Object(r)).forEach(function(n) {
      Object.defineProperty(e, n, Object.getOwnPropertyDescriptor(r, n));
    });
  }
  return e;
}
function WK(e, t, r) {
  return (t = UK(t)) in e ? Object.defineProperty(e, t, { value: r, enumerable: !0, configurable: !0, writable: !0 }) : e[t] = r, e;
}
function UK(e) {
  var t = KK(e, "string");
  return typeof t == "symbol" ? t : t + "";
}
function KK(e, t) {
  if (typeof e != "object" || !e) return e;
  var r = e[Symbol.toPrimitive];
  if (r !== void 0) {
    var n = r.call(e, t);
    if (typeof n != "object") return n;
    throw new TypeError("@@toPrimitive must return a primitive value.");
  }
  return (t === "string" ? String : Number)(e);
}
function HK(e, t, r, n, a) {
  for (var l = (n || []).slice(), u = l.length, s = t.start, f = t.end, d = function(y) {
    var b = l[y];
    if (b == null)
      return 1;
    var k = b, S, w = () => (S === void 0 && (S = r(b, y)), S);
    if (y === u - 1) {
      var _ = e * (k.coordinate + e * w() / 2 - f);
      l[y] = k = Ft(Ft({}, k), {}, {
        tickCoord: _ > 0 ? k.coordinate - _ * e : k.coordinate
      });
    } else
      l[y] = k = Ft(Ft({}, k), {}, {
        tickCoord: k.coordinate
      });
    if (k.tickCoord != null) {
      var O = Pu(e, k.tickCoord, w, s, f);
      O && (f = k.tickCoord - e * (w() / 2 + a), l[y] = Ft(Ft({}, k), {}, {
        isShow: !0
      }));
    }
  }, v = u - 1; v >= 0; v--)
    d(v);
  return l;
}
function VK(e, t, r, n, a, l) {
  var u = (n || []).slice(), s = u.length, f = t.start, d = t.end;
  if (l) {
    var v = n[s - 1];
    if (v != null) {
      var p = r(v, s - 1), y = e * (v.coordinate + e * p / 2 - d);
      if (u[s - 1] = v = Ft(Ft({}, v), {}, {
        tickCoord: y > 0 ? v.coordinate - y * e : v.coordinate
      }), v.tickCoord != null) {
        var b = Pu(e, v.tickCoord, () => p, f, d);
        b && (d = v.tickCoord - e * (p / 2 + a), u[s - 1] = Ft(Ft({}, v), {}, {
          isShow: !0
        }));
      }
    }
  }
  for (var k = l ? s - 1 : s, S = function(O) {
    var E = u[O];
    if (E == null)
      return 1;
    var P = E, I, C = () => (I === void 0 && (I = r(E, O)), I);
    if (O === 0) {
      var T = e * (P.coordinate - e * C() / 2 - f);
      u[O] = P = Ft(Ft({}, P), {}, {
        tickCoord: T < 0 ? P.coordinate - T * e : P.coordinate
      });
    } else
      u[O] = P = Ft(Ft({}, P), {}, {
        tickCoord: P.coordinate
      });
    if (P.tickCoord != null) {
      var $ = Pu(e, P.tickCoord, C, f, d);
      $ && (f = P.tickCoord + e * (C() / 2 + a), u[O] = Ft(Ft({}, P), {}, {
        isShow: !0
      }));
    }
  }, w = 0; w < k; w++)
    S(w);
  return u;
}
function YK(e, t, r) {
  var n = e.tick, a = e.ticks, l = e.viewBox, u = e.minTickGap, s = e.orientation, f = e.interval, d = e.tickFormatter, v = e.unit, p = e.angle;
  if (!a || !a.length || !n)
    return [];
  if (ge(f) || Ru.isSsr) {
    var y;
    return (y = $K(a, ge(f) ? f : 0)) !== null && y !== void 0 ? y : [];
  }
  var b = [], k = s === "top" || s === "bottom" ? "width" : "height", S = v && k === "width" ? cu(v, {
    fontSize: t,
    letterSpacing: r
  }) : {
    width: 0,
    height: 0
  }, w = (I, C) => {
    var T = typeof d == "function" ? d(I.value, C) : I.value;
    return k === "width" ? DK(cu(T, {
      fontSize: t,
      letterSpacing: r
    }), S, p) : cu(T, {
      fontSize: t,
      letterSpacing: r
    })[k];
  }, _ = a[0], O = a[1], E = a.length >= 2 && _ != null && O != null ? an(O.coordinate - _.coordinate) : 1, P = NK(l, E, k);
  return f === "equidistantPreserveStart" ? FK(E, P, w, a, u) : f === "equidistantPreserveEnd" ? BK(E, P, w, a, u) : (f === "preserveStart" || f === "preserveStartEnd" ? b = VK(E, P, w, a, u, f === "preserveStartEnd") : b = HK(E, P, w, a, u), b.filter((I) => I.isShow));
}
var GK = (e) => {
  var t = e.ticks, r = e.label, n = e.labelGapWithTick, a = n, l = e.tickSize, u = l === void 0 ? 0 : l, s = e.tickMargin, f = s === void 0 ? 0 : s, d = 0;
  if (t) {
    Array.from(t).forEach((b) => {
      if (b) {
        var k = b.getBoundingClientRect();
        k.width > d && (d = k.width);
      }
    });
    var v = r ? r.getBoundingClientRect().width : 0, p = u + f, y = d + p + v + (r ? a : 0);
    return Math.round(y);
  }
  return 0;
}, qK = (e) => {
  var t = e.ticks, r = e.label, n = e.labelGapWithTick, a = n, l = e.tickSize, u = l === void 0 ? 0 : l, s = e.tickMargin, f = s === void 0 ? 0 : s, d = 0;
  if (t) {
    Array.from(t).forEach((b) => {
      if (b) {
        var k = b.getBoundingClientRect();
        k.height > d && (d = k.height);
      }
    });
    var v = r ? r.getBoundingClientRect().height : 0, p = u + f, y = d + p + v + (r ? a : 0);
    return Math.round(y);
  }
  return 0;
}, XK = {
  xAxis: {},
  yAxis: {}
}, OC = Ot({
  name: "renderedTicks",
  initialState: XK,
  reducers: {
    setRenderedTicks: (e, t) => {
      var r = t.payload, n = r.axisType, a = r.axisId, l = r.ticks;
      L$(e[n][a], l) || (e[n][a] = De(l));
    },
    removeRenderedTicks: (e, t) => {
      var r = t.payload, n = r.axisType, a = r.axisId;
      delete e[n][a];
    }
  }
}), EC = OC.actions, ZK = EC.setRenderedTicks, QK = EC.removeRenderedTicks, JK = OC.reducer, e9 = ["axisLine", "width", "height", "className", "hide", "ticks", "axisType", "axisId"];
function nk(e, t) {
  return i9(e) || n9(e, t) || r9(e, t) || t9();
}
function t9() {
  throw new TypeError(`Invalid attempt to destructure non-iterable instance.
In order to be iterable, non-array objects must have a [Symbol.iterator]() method.`);
}
function r9(e, t) {
  if (e) {
    if (typeof e == "string") return ik(e, t);
    var r = {}.toString.call(e).slice(8, -1);
    return r === "Object" && e.constructor && (r = e.constructor.name), r === "Map" || r === "Set" ? Array.from(e) : r === "Arguments" || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(r) ? ik(e, t) : void 0;
  }
}
function ik(e, t) {
  (t == null || t > e.length) && (t = e.length);
  for (var r = 0, n = Array(t); r < t; r++) n[r] = e[r];
  return n;
}
function n9(e, t) {
  var r = e == null ? null : typeof Symbol < "u" && e[Symbol.iterator] || e["@@iterator"];
  if (r != null) {
    var n, a, l, u, s = [], f = !0, d = !1;
    try {
      if (l = (r = r.call(e)).next, t !== 0) for (; !(f = (n = l.call(r)).done) && (s.push(n.value), s.length !== t); f = !0) ;
    } catch (v) {
      d = !0, a = v;
    } finally {
      try {
        if (!f && r.return != null && (u = r.return(), Object(u) !== u)) return;
      } finally {
        if (d) throw a;
      }
    }
    return s;
  }
}
function i9(e) {
  if (Array.isArray(e)) return e;
}
function a9(e, t) {
  if (e == null) return {};
  var r, n, a = o9(e, t);
  if (Object.getOwnPropertySymbols) {
    var l = Object.getOwnPropertySymbols(e);
    for (n = 0; n < l.length; n++) r = l[n], t.indexOf(r) === -1 && {}.propertyIsEnumerable.call(e, r) && (a[r] = e[r]);
  }
  return a;
}
function o9(e, t) {
  if (e == null) return {};
  var r = {};
  for (var n in e) if ({}.hasOwnProperty.call(e, n)) {
    if (t.indexOf(n) !== -1) continue;
    r[n] = e[n];
  }
  return r;
}
function Ea() {
  return Ea = Object.assign ? Object.assign.bind() : function(e) {
    for (var t = 1; t < arguments.length; t++) {
      var r = arguments[t];
      for (var n in r) ({}).hasOwnProperty.call(r, n) && (e[n] = r[n]);
    }
    return e;
  }, Ea.apply(null, arguments);
}
function ak(e, t) {
  var r = Object.keys(e);
  if (Object.getOwnPropertySymbols) {
    var n = Object.getOwnPropertySymbols(e);
    t && (n = n.filter(function(a) {
      return Object.getOwnPropertyDescriptor(e, a).enumerable;
    })), r.push.apply(r, n);
  }
  return r;
}
function Ye(e) {
  for (var t = 1; t < arguments.length; t++) {
    var r = arguments[t] != null ? arguments[t] : {};
    t % 2 ? ak(Object(r), !0).forEach(function(n) {
      l9(e, n, r[n]);
    }) : Object.getOwnPropertyDescriptors ? Object.defineProperties(e, Object.getOwnPropertyDescriptors(r)) : ak(Object(r)).forEach(function(n) {
      Object.defineProperty(e, n, Object.getOwnPropertyDescriptor(r, n));
    });
  }
  return e;
}
function l9(e, t, r) {
  return (t = u9(t)) in e ? Object.defineProperty(e, t, { value: r, enumerable: !0, configurable: !0, writable: !0 }) : e[t] = r, e;
}
function u9(e) {
  var t = s9(e, "string");
  return typeof t == "symbol" ? t : t + "";
}
function s9(e, t) {
  if (typeof e != "object" || !e) return e;
  var r = e[Symbol.toPrimitive];
  if (r !== void 0) {
    var n = r.call(e, t);
    if (typeof n != "object") return n;
    throw new TypeError("@@toPrimitive must return a primitive value.");
  }
  return (t === "string" ? String : Number)(e);
}
var ga = {
  x: 0,
  y: 0,
  width: 0,
  height: 0,
  viewBox: {
    x: 0,
    y: 0,
    width: 0,
    height: 0
  },
  // The orientation of axis
  orientation: "bottom",
  // The ticks
  ticks: [],
  tickLine: !0,
  axisLine: !0,
  tick: !0,
  mirror: !1,
  minTickGap: 5,
  // The width or height of tick
  tickSize: 6,
  tickMargin: 2,
  interval: "preserveEnd",
  zIndex: gt.axis
}, c9 = {
  stroke: "#666"
}, ok = {};
function f9(e) {
  var t = e.x, r = e.y, n = e.width, a = e.height, l = e.orientation, u = e.mirror, s = e.axisLine, f = e.otherSvgProps;
  if (!s)
    return null;
  var d = Ye(Ye(Ye({}, f), _r(s)), {}, {
    fill: "none"
  });
  if (l === "top" || l === "bottom") {
    var v = +(l === "top" && !u || l === "bottom" && u);
    d = Ye(Ye({}, d), {}, {
      x1: t,
      y1: r + v * a,
      x2: t + n,
      y2: r + v * a
    });
  } else {
    var p = +(l === "left" && !u || l === "right" && u);
    d = Ye(Ye({}, d), {}, {
      x1: t + p * n,
      y1: r,
      x2: t + p * n,
      y2: r + a
    });
  }
  return /* @__PURE__ */ x.createElement("line", Ea({}, d, {
    className: Be("recharts-cartesian-axis-line", _i(s, "className"))
  }));
}
function d9(e, t, r, n, a, l, u, s, f) {
  var d, v, p, y, b, k, S = s ? -1 : 1, w = e.tickSize || u, _ = ge(e.tickCoord) ? e.tickCoord : e.coordinate;
  switch (l) {
    case "top":
      d = v = e.coordinate, y = r + +!s * a, p = y - S * w, k = p - S * f, b = _;
      break;
    case "left":
      p = y = e.coordinate, v = t + +!s * n, d = v - S * w, b = d - S * f, k = _;
      break;
    case "right":
      p = y = e.coordinate, v = t + +s * n, d = v + S * w, b = d + S * f, k = _;
      break;
    default:
      d = v = e.coordinate, y = r + +s * a, p = y + S * w, k = p + S * f, b = _;
      break;
  }
  return {
    line: {
      x1: d,
      y1: p,
      x2: v,
      y2: y
    },
    tick: {
      x: b,
      y: k
    }
  };
}
function h9(e, t) {
  switch (e) {
    case "left":
      return t ? "start" : "end";
    case "right":
      return t ? "end" : "start";
    default:
      return "middle";
  }
}
function v9(e, t) {
  switch (e) {
    case "left":
    case "right":
      return "middle";
    case "top":
      return t ? "start" : "end";
    default:
      return t ? "end" : "start";
  }
}
function p9(e) {
  var t = e.option, r = e.tickProps, n = e.value, a, l = Be(r.className, "recharts-cartesian-axis-tick-value");
  if (/* @__PURE__ */ x.isValidElement(t))
    a = /* @__PURE__ */ x.cloneElement(t, Ye(Ye({}, r), {}, {
      className: l
    }));
  else if (typeof t == "function")
    a = t(Ye(Ye({}, r), {}, {
      className: l
    }));
  else {
    var u = "recharts-cartesian-axis-tick-value";
    typeof t != "boolean" && (u = Be(u, Z6(t))), a = /* @__PURE__ */ x.createElement(zd, Ea({}, r, {
      className: u
    }), n);
  }
  return a;
}
function m9(e) {
  var t = e.ticks, r = e.axisType, n = e.axisId, a = We(), l = x.useRef(null);
  return x.useEffect(() => {
    if (!(n == null || r == null)) {
      var u = t.map((f) => ({
        value: f.value,
        coordinate: f.coordinate,
        offset: f.offset,
        index: f.index
      })), s = l.current;
      s != null && s.axisId === n && s.axisType === r && MK(s.ticks, u) || (l.current = {
        ticks: u,
        axisId: n,
        axisType: r
      }, a(ZK({
        ticks: u,
        axisId: n,
        axisType: r
      })));
    }
  }, [a, t, n, r]), x.useEffect(() => n == null || r == null ? Di : () => {
    l.current = null, a(QK({
      axisId: n,
      axisType: r
    }));
  }, [a, n, r]), null;
}
var y9 = /* @__PURE__ */ x.forwardRef((e, t) => {
  var r = e.axisId, n = e.axisType, a = e.events, l = e.fontSize, u = e.getTicksConfig, s = e.height, f = e.letterSpacing, d = e.mirror, v = e.orientation, p = e.padding, y = e.stroke, b = e.strokeDasharray, k = e.strokeOpacity, S = e.strokeWidth, w = e.style, _ = e.tick, O = e.tickFormatter, E = e.tickLine, P = e.tickMargin, I = e.tickSize, C = e.tickTextProps, T = e.ticks, $ = T === void 0 ? [] : T, B = e.unit, F = e.width, q = e.x, W = e.y, Q = YK(Ye(Ye({}, u), {}, {
    ticks: $
  }), l, f), V = _r(u), le = Ou(_), se = Yy(V.textAnchor) ? V.textAnchor : h9(v, d), oe = v9(v, d), H = {};
  typeof E == "object" && (H = E);
  var re = Ye(Ye({}, V), {}, {
    stroke: y,
    strokeWidth: S,
    strokeOpacity: k,
    strokeDasharray: b,
    fill: "none"
  }, H), G = Q.map((ae) => Ye({
    entry: ae
  }, d9(ae, q, W, F, s, v, I, d, P))), M = G.map((ae) => {
    var ie = ae.entry, ve = ae.line;
    return /* @__PURE__ */ x.createElement(Pt, {
      className: "recharts-cartesian-axis-tick",
      key: "tick-".concat(ie.value, "-").concat(ie.coordinate, "-").concat(ie.tickCoord)
    }, E && /* @__PURE__ */ x.createElement("line", Ea({}, re, ve, {
      className: Be("recharts-cartesian-axis-tick-line", _i(E, "className"))
    })));
  }), K = G.map((ae, ie) => {
    var ve, xe, ke = ae.entry, Pe = ae.tick, Y = Ye(Ye(Ye(Ye({
      verticalAnchor: oe
    }, V), {}, {
      textAnchor: se,
      stroke: "none",
      fill: y
    }, Pe), {}, {
      index: ie,
      payload: ke,
      visibleTicksCount: Q.length,
      tickFormatter: O,
      padding: p
    }, C), {}, {
      angle: (ve = (xe = C == null ? void 0 : C.angle) !== null && xe !== void 0 ? xe : V.angle) !== null && ve !== void 0 ? ve : 0
    }), pe = Ye(Ye({}, Y), le);
    return /* @__PURE__ */ x.createElement(Pt, Ea({
      className: "recharts-cartesian-axis-tick-label",
      key: "tick-label-".concat(ke.value, "-").concat(ke.coordinate, "-").concat(ke.tickCoord)
    }, Sm(a, ke, ie)), _ && /* @__PURE__ */ x.createElement(p9, {
      option: _,
      tickProps: pe,
      value: "".concat(typeof O == "function" ? O(ke.value, ie) : ke.value).concat(B || "")
    }));
  });
  return /* @__PURE__ */ x.createElement("g", {
    className: "recharts-cartesian-axis-ticks recharts-".concat(n, "-ticks")
  }, /* @__PURE__ */ x.createElement(m9, {
    ticks: Q,
    axisId: r,
    axisType: n
  }), K.length > 0 && /* @__PURE__ */ x.createElement(Gt, {
    zIndex: gt.label
  }, /* @__PURE__ */ x.createElement("g", {
    className: "recharts-cartesian-axis-tick-labels recharts-".concat(n, "-tick-labels"),
    ref: t,
    style: w
  }, K)), M.length > 0 && /* @__PURE__ */ x.createElement("g", {
    className: "recharts-cartesian-axis-tick-lines recharts-".concat(n, "-tick-lines")
  }, M));
}), g9 = /* @__PURE__ */ x.forwardRef((e, t) => {
  var r = e.axisLine, n = e.width, a = e.height, l = e.className, u = e.hide, s = e.ticks, f = e.axisType, d = e.axisId, v = a9(e, e9), p = x.useState(""), y = nk(p, 2), b = y[0], k = y[1], S = x.useState(""), w = nk(S, 2), _ = w[0], O = w[1], E = x.useRef(null);
  x.useImperativeHandle(t, () => ({
    getCalculatedWidth: () => {
      var T;
      return GK({
        ticks: E.current,
        label: (T = e.labelRef) === null || T === void 0 ? void 0 : T.current,
        labelGapWithTick: 5,
        tickSize: e.tickSize,
        tickMargin: e.tickMargin
      });
    },
    getCalculatedHeight: () => {
      var T;
      return qK({
        ticks: E.current,
        label: (T = e.labelRef) === null || T === void 0 ? void 0 : T.current,
        labelGapWithTick: 5,
        tickSize: e.tickSize,
        tickMargin: e.tickMargin
      });
    }
  }));
  var P = x.useCallback((T) => {
    if (T) {
      var $ = T.getElementsByClassName("recharts-cartesian-axis-tick-value");
      E.current = $;
      var B = $[0];
      if (B) {
        var F = window.getComputedStyle(B), q = F.fontSize, W = F.letterSpacing;
        (q !== b || W !== _) && (k(q), O(W));
      }
    }
  }, [b, _]), I = sn((T) => T.axis, e, c9), C = sn((T) => T.typography, ok, ok);
  return u || n != null && n <= 0 || a != null && a <= 0 ? null : /* @__PURE__ */ x.createElement(Gt, {
    zIndex: e.zIndex
  }, /* @__PURE__ */ x.createElement(Pt, {
    className: Be("recharts-cartesian-axis", l)
  }, /* @__PURE__ */ x.createElement(f9, {
    x: e.x,
    y: e.y,
    width: n,
    height: a,
    orientation: e.orientation,
    mirror: e.mirror,
    axisLine: r,
    otherSvgProps: Ye(Ye({}, _r(e)), {}, {
      stroke: I.stroke,
      strokeWidth: I.strokeWidth,
      strokeOpacity: I.strokeOpacity,
      strokeDasharray: I.strokeDasharray
    })
  }), /* @__PURE__ */ x.createElement(y9, {
    axisId: d,
    axisType: f,
    events: v,
    fontSize: b,
    getTicksConfig: e,
    height: e.height,
    letterSpacing: _,
    mirror: e.mirror,
    orientation: e.orientation,
    padding: e.padding,
    ref: P,
    stroke: I.stroke,
    strokeDasharray: I.strokeDasharray,
    strokeOpacity: I.strokeOpacity,
    strokeWidth: I.strokeWidth,
    style: Ye(Ye({}, C), e.style),
    tick: e.tick,
    tickFormatter: e.tickFormatter,
    tickLine: e.tickLine,
    tickMargin: e.tickMargin,
    tickSize: e.tickSize,
    tickTextProps: e.tickTextProps,
    ticks: s,
    unit: e.unit,
    width: e.width,
    x: e.x,
    y: e.y
  }), /* @__PURE__ */ x.createElement(qy, {
    x: e.x,
    y: e.y,
    width: e.width,
    height: e.height,
    lowerWidth: e.width,
    upperWidth: e.width
  }, /* @__PURE__ */ x.createElement(Zy, {
    label: e.label,
    labelRef: e.labelRef
  }), e.children)));
}), ig = /* @__PURE__ */ x.forwardRef((e, t) => {
  var r = fr(e, ga);
  return /* @__PURE__ */ x.createElement(g9, Ea({}, r, {
    ref: t
  }));
});
ig.displayName = "CartesianAxis";
var x9 = {}, CC = Ot({
  name: "errorBars",
  initialState: x9,
  reducers: {
    addErrorBar: (e, t) => {
      var r = t.payload, n = r.itemId, a = r.errorBar;
      e[n] || (e[n] = []), e[n].push(a);
    },
    replaceErrorBar: (e, t) => {
      var r = t.payload, n = r.itemId, a = r.prev, l = r.next;
      e[n] && (e[n] = e[n].map((u) => u.dataKey === a.dataKey && u.direction === a.direction ? l : u));
    },
    removeErrorBar: (e, t) => {
      var r = t.payload, n = r.itemId, a = r.errorBar;
      e[n] && (e[n] = e[n].filter((l) => l.dataKey !== a.dataKey || l.direction !== a.direction));
    }
  }
}), ag = CC.actions;
ag.addErrorBar;
ag.replaceErrorBar;
ag.removeErrorBar;
var b9 = CC.reducer, w9 = ["children"];
function S9(e, t) {
  if (e == null) return {};
  var r, n, a = k9(e, t);
  if (Object.getOwnPropertySymbols) {
    var l = Object.getOwnPropertySymbols(e);
    for (n = 0; n < l.length; n++) r = l[n], t.indexOf(r) === -1 && {}.propertyIsEnumerable.call(e, r) && (a[r] = e[r]);
  }
  return a;
}
function k9(e, t) {
  if (e == null) return {};
  var r = {};
  for (var n in e) if ({}.hasOwnProperty.call(e, n)) {
    if (t.indexOf(n) !== -1) continue;
    r[n] = e[n];
  }
  return r;
}
var A9 = {
  data: [],
  xAxisId: "xAxis-0",
  yAxisId: "yAxis-0",
  dataPointFormatter: () => ({
    x: 0,
    y: 0,
    value: 0
  }),
  errorBarOffset: 0,
  clipPath: void 0
}, _9 = /* @__PURE__ */ x.createContext(A9);
function P9(e) {
  var t = e.children, r = S9(e, w9);
  return /* @__PURE__ */ x.createElement(_9.Provider, {
    value: r
  }, t);
}
function O9(e) {
  var t = Ou(e), r = 3, n = 2;
  if (t != null) {
    var a = t.r, l = t.strokeWidth, u = Number(a), s = Number(l);
    return (Number.isNaN(u) || u < 0) && (u = r), (Number.isNaN(s) || s < 0) && (s = n), {
      r: u,
      strokeWidth: s
    };
  }
  return {
    r,
    strokeWidth: n
  };
}
var IC = (e, t, r) => ji(e, "xAxis", wn(e, t), r), jC = (e, t, r) => Ii(e, "xAxis", wn(e, t), r), TC = (e, t, r) => ji(e, "yAxis", Sn(e, t), r), MC = (e, t, r) => Ii(e, "yAxis", Sn(e, t), r), E9 = R([Ee, IC, TC, jC, MC], (e, t, r, n, a) => gn(e, "xAxis") ? lf(t, n, !1) : lf(r, a, !1)), C9 = (e, t) => t, og = R([Ho, C9], (e, t) => e.filter((r) => r.type === "area").find((r) => r.id === t)), DC = (e) => {
  var t = Ee(e), r = gn(t, "xAxis");
  return r ? "yAxis" : "xAxis";
}, I9 = (e, t) => {
  var r = DC(e);
  return r === "yAxis" ? Sn(e, t) : wn(e, t);
}, NC = (e, t, r) => _f(e, DC(e), I9(e, t), r), j9 = R([og, NC], (e, t) => {
  var r;
  if (!(e == null || t == null)) {
    var n = e.stackId, a = Ad(e);
    if (!(n == null || a == null)) {
      var l = (r = t[n]) === null || r === void 0 ? void 0 : r.stackedData, u = l == null ? void 0 : l.find((s) => s.key === a);
      if (u != null)
        return u.map((s) => [s[0], s[1]]);
    }
  }
}), T9 = R([og, NC], (e, t) => {
  if (!(e == null || e.stackId == null || t == null)) {
    var r = t[e.stackId];
    if (r != null)
      return r.graphicalItems.map((n) => n.dataKey).filter(Wt);
  }
}), M9 = R([Ee, IC, TC, jC, MC, j9, D_, E9, og, lL, T9], (e, t, r, n, a, l, u, s, f, d, v) => {
  var p = u.chartData, y = u.dataStartIndex, b = u.dataEndIndex;
  if (!(f == null || e !== "horizontal" && e !== "vertical" || t == null || r == null || n == null || a == null || n.length === 0 || a.length === 0 || s == null)) {
    var k = f.data, S;
    if (k && k.length > 0 ? S = k : S = p == null ? void 0 : p.slice(y, b + 1), S != null)
      return l7({
        layout: e,
        xAxis: t,
        yAxis: r,
        xAxisTicks: n,
        yAxisTicks: a,
        dataStartIndex: y,
        areaSettings: f,
        stackedData: l,
        displayedData: S,
        chartBaseValue: d,
        bandSize: s,
        stackDataKeys: v
      });
  }
}), D9 = ["animationElapsedTime", "isAnimating", "isEntrance", "layout", "isRange", "stroke", "connectNulls"], N9 = ["id", "baseLine"];
function du() {
  return du = Object.assign ? Object.assign.bind() : function(e) {
    for (var t = 1; t < arguments.length; t++) {
      var r = arguments[t];
      for (var n in r) ({}).hasOwnProperty.call(r, n) && (e[n] = r[n]);
    }
    return e;
  }, du.apply(null, arguments);
}
function lk(e, t) {
  if (e == null) return {};
  var r, n, a = $9(e, t);
  if (Object.getOwnPropertySymbols) {
    var l = Object.getOwnPropertySymbols(e);
    for (n = 0; n < l.length; n++) r = l[n], t.indexOf(r) === -1 && {}.propertyIsEnumerable.call(e, r) && (a[r] = e[r]);
  }
  return a;
}
function $9(e, t) {
  if (e == null) return {};
  var r = {};
  for (var n in e) if ({}.hasOwnProperty.call(e, n)) {
    if (t.indexOf(n) !== -1) continue;
    r[n] = e[n];
  }
  return r;
}
function R9(e) {
  var t, r, n = e.alpha, a = e.baseLine, l = e.points, u = e.strokeWidth, s = (t = l[0]) === null || t === void 0 ? void 0 : t.x, f = (r = l[l.length - 1]) === null || r === void 0 ? void 0 : r.x;
  if (!Ae(s) || !Ae(f))
    return null;
  var d = n * Math.abs(s - f), v = Math.max(...l.map((p) => p.y || 0));
  return ge(a) ? v = Math.max(a, v) : a && Array.isArray(a) && a.length && (v = Math.max(...a.map((p) => p.y || 0), v)), ge(v) ? /* @__PURE__ */ x.createElement("rect", {
    x: s < f ? s : s - d,
    y: 0,
    width: d,
    height: Math.floor(v + (u ? parseInt("".concat(u), 10) : 1))
  }) : null;
}
function L9(e) {
  var t, r, n = e.alpha, a = e.baseLine, l = e.points, u = e.strokeWidth, s = (t = l[0]) === null || t === void 0 ? void 0 : t.y, f = (r = l[l.length - 1]) === null || r === void 0 ? void 0 : r.y;
  if (!Ae(s) || !Ae(f))
    return null;
  var d = n * Math.abs(s - f), v = Math.max(...l.map((p) => p.x || 0));
  return ge(a) ? v = Math.max(a, v) : a && Array.isArray(a) && a.length && (v = Math.max(...a.map((p) => p.x || 0), v)), ge(v) ? /* @__PURE__ */ x.createElement("rect", {
    x: 0,
    y: s < f ? s : s - d,
    width: v + (u ? parseInt("".concat(u), 10) : 1),
    height: Math.floor(d)
  }) : null;
}
function z9(e) {
  var t = e.alpha, r = e.layout, n = e.points, a = e.baseLine, l = e.strokeWidth;
  return r === "vertical" ? /* @__PURE__ */ x.createElement(L9, {
    alpha: t,
    points: n,
    baseLine: a,
    strokeWidth: l
  }) : /* @__PURE__ */ x.createElement(R9, {
    alpha: t,
    points: n,
    baseLine: a,
    strokeWidth: l
  });
}
function F9(e) {
  var t = e.animationElapsedTime, r = t === void 0 ? 1 : t, n = e.isAnimating, a = n === void 0 ? !1 : n, l = e.isEntrance, u = l === void 0 ? !1 : l, s = e.layout, f = e.isRange, d = e.stroke, v = e.connectNulls, p = lk(e, D9), y = s === "vertical" ? "vertical" : "horizontal", b = v ?? !1, k = xm(), S = p.id, w = p.baseLine, _ = lk(p, N9), O = _r(_), E = /* @__PURE__ */ x.createElement(Zv, du({}, p, {
    id: S,
    baseLine: w,
    connectNulls: b,
    stroke: "none",
    className: "recharts-area-area",
    layout: y
  })), P = d !== "none" && /* @__PURE__ */ x.createElement(Zv, du({}, O, {
    className: "recharts-area-curve",
    layout: y,
    type: p.type,
    connectNulls: b,
    fill: "none",
    stroke: d,
    points: p.points
  })), I = d !== "none" && f && Array.isArray(w) && /* @__PURE__ */ x.createElement(Zv, du({}, O, {
    className: "recharts-area-curve",
    layout: y,
    type: p.type,
    connectNulls: b,
    fill: "none",
    stroke: d,
    points: w
  }));
  if (u && (a || r < 1)) {
    var C;
    return /* @__PURE__ */ x.createElement(Pt, null, /* @__PURE__ */ x.createElement("defs", null, /* @__PURE__ */ x.createElement("clipPath", {
      id: k
    }, /* @__PURE__ */ x.createElement(z9, {
      alpha: r,
      points: (C = p.points) !== null && C !== void 0 ? C : [],
      baseLine: w,
      layout: y,
      strokeWidth: p.strokeWidth
    }))), /* @__PURE__ */ x.createElement(Pt, {
      clipPath: "url(#".concat(k, ")")
    }, E, P, I));
  }
  return /* @__PURE__ */ x.createElement(x.Fragment, null, E, P, I);
}
var B9 = ["needClip", "dot", "dataKey", "dotFill", "unthemedColors"], W9 = ["id"], U9 = ["activeDot", "animationBegin", "animationDuration", "animationEasing", "connectNulls", "dot", "fill", "fillOpacity", "hide", "isAnimationActive", "legendType", "stroke", "xAxisId", "yAxisId"];
function zf() {
  return zf = Object.assign ? Object.assign.bind() : function(e) {
    for (var t = 1; t < arguments.length; t++) {
      var r = arguments[t];
      for (var n in r) ({}).hasOwnProperty.call(r, n) && (e[n] = r[n]);
    }
    return e;
  }, zf.apply(null, arguments);
}
function lg(e, t) {
  if (e == null) return {};
  var r, n, a = K9(e, t);
  if (Object.getOwnPropertySymbols) {
    var l = Object.getOwnPropertySymbols(e);
    for (n = 0; n < l.length; n++) r = l[n], t.indexOf(r) === -1 && {}.propertyIsEnumerable.call(e, r) && (a[r] = e[r]);
  }
  return a;
}
function K9(e, t) {
  if (e == null) return {};
  var r = {};
  for (var n in e) if ({}.hasOwnProperty.call(e, n)) {
    if (t.indexOf(n) !== -1) continue;
    r[n] = e[n];
  }
  return r;
}
function uk(e, t) {
  var r = Object.keys(e);
  if (Object.getOwnPropertySymbols) {
    var n = Object.getOwnPropertySymbols(e);
    t && (n = n.filter(function(a) {
      return Object.getOwnPropertyDescriptor(e, a).enumerable;
    })), r.push.apply(r, n);
  }
  return r;
}
function ur(e) {
  for (var t = 1; t < arguments.length; t++) {
    var r = arguments[t] != null ? arguments[t] : {};
    t % 2 ? uk(Object(r), !0).forEach(function(n) {
      H9(e, n, r[n]);
    }) : Object.getOwnPropertyDescriptors ? Object.defineProperties(e, Object.getOwnPropertyDescriptors(r)) : uk(Object(r)).forEach(function(n) {
      Object.defineProperty(e, n, Object.getOwnPropertyDescriptor(r, n));
    });
  }
  return e;
}
function H9(e, t, r) {
  return (t = V9(t)) in e ? Object.defineProperty(e, t, { value: r, enumerable: !0, configurable: !0, writable: !0 }) : e[t] = r, e;
}
function V9(e) {
  var t = Y9(e, "string");
  return typeof t == "symbol" ? t : t + "";
}
function Y9(e, t) {
  if (typeof e != "object" || !e) return e;
  var r = e[Symbol.toPrimitive];
  if (r !== void 0) {
    var n = r.call(e, t);
    if (typeof n != "object") return n;
    throw new TypeError("@@toPrimitive must return a primitive value.");
  }
  return (t === "string" ? String : Number)(e);
}
var G9 = (e, t) => e == null ? [] : t === 1 ? e.flatMap((r) => r.status === "removed" ? [] : [r.next]) : e.flatMap((r) => r.status === "matched" ? [ur(ur({}, r.next), {}, {
  x: ct(r.prev.x, r.next.x, t),
  y: ct(r.prev.y, r.next.y, t)
})] : r.status === "added" ? [r.next] : []), q9 = {
  fill: "#3182bd",
  fillOpacity: 0.6,
  stroke: "#3182bd",
  strokeWidth: 1
}, lu = {
  activeDot: !0,
  animationBegin: 0,
  animationDuration: 1500,
  animationEasing: "ease",
  animationMatchBy: eg,
  animationInterpolateFn: G9,
  connectNulls: !1,
  dot: !1,
  hide: !1,
  isAnimationActive: "auto",
  legendType: "line",
  type: "linear",
  label: !1,
  shape: F9,
  xAxisId: 0,
  yAxisId: 0,
  zIndex: gt.area
};
function Do(e, t) {
  return e && e !== "none" ? e : t;
}
var X9 = (e, t, r, n) => {
  var a = e.dataKey, l = e.name, u = e.stroke, s = e.fill, f = e.legendType, d = e.hide, v = e.dot;
  return [{
    inactive: d,
    dataKey: a,
    type: f,
    dot: oU(v, {
      fill: t ?? s,
      stroke: u
    }, r),
    color: Do(u, s),
    fill: n,
    value: cd(l, a),
    payload: e
  }];
}, Z9 = /* @__PURE__ */ x.memo((e) => {
  var t = e.dataKey, r = e.data, n = e.stroke, a = e.strokeWidth, l = e.fill, u = e.name, s = e.hide, f = e.unit, d = e.formatter, v = e.tooltipType, p = e.id, y = {
    dataDefinedOnItem: r,
    getPosition: Di,
    settings: {
      stroke: n,
      strokeWidth: a,
      fill: l,
      dataKey: t,
      nameKey: void 0,
      name: cd(u, t),
      hide: s,
      type: v,
      color: Do(n, l),
      unit: f,
      formatter: d,
      graphicalItemId: p,
      ignoreDataEntryColors: !0
    }
  };
  return /* @__PURE__ */ x.createElement(tC, {
    tooltipEntrySettings: y
  });
});
function Q9(e) {
  var t = e.clipPathId, r = e.points, n = e.props, a = n.needClip, l = n.dot, u = n.dataKey, s = n.dotFill, f = n.unthemedColors, d = lg(n, B9), v = _r(d);
  return /* @__PURE__ */ x.createElement(mU, {
    points: r,
    dot: l,
    className: "recharts-area-dots",
    dotClassName: "recharts-area-dot",
    dataKey: u,
    baseProps: ur(ur({}, v), {}, {
      fill: s ?? v.fill
    }),
    unthemedColors: f,
    needClip: a,
    clipPathId: t
  });
}
function J9(e) {
  var t = e.showLabels, r = e.children, n = e.points, a = n.map((l) => {
    var u, s, f = {
      x: (u = l.x) !== null && u !== void 0 ? u : 0,
      y: (s = l.y) !== null && s !== void 0 ? s : 0,
      width: 0,
      lowerWidth: 0,
      upperWidth: 0,
      height: 0
    };
    return ur(ur({}, f), {}, {
      value: l.value,
      payload: l.payload,
      parentViewBox: void 0,
      viewBox: f,
      fill: void 0
    });
  });
  return /* @__PURE__ */ x.createElement(WE, {
    value: t ? a : void 0
  }, r);
}
function e7(e) {
  var t = e.points, r = e.baseLine, n = e.needClip, a = e.clipPathId, l = e.props, u = e.animationElapsedTime, s = e.isAnimating, f = e.isEntrance, d = l.layout, v = l.type, p = l.stroke, y = l.connectNulls, b = l.isRange, k = l.shape, S = l.id, w = lg(l, W9), _ = Bt(w), O = ur(ur({}, _), {}, {
    fill: l.fillObject == null ? _.fill : $o(Zf(S)),
    id: S,
    points: t,
    connectNulls: y,
    type: v,
    baseLine: r,
    layout: d,
    stroke: p,
    isRange: b,
    animationElapsedTime: u,
    isAnimating: s,
    isEntrance: f
  });
  return /* @__PURE__ */ x.createElement(x.Fragment, null, (t == null ? void 0 : t.length) > 1 && /* @__PURE__ */ x.createElement(Pt, {
    clipPath: n ? "url(#clipPath-".concat(a, ")") : void 0
  }, /* @__PURE__ */ x.createElement(ZE, {
    option: k,
    DefaultShape: lu.shape,
    shapeProps: O
  })), /* @__PURE__ */ x.createElement(Q9, {
    points: t,
    props: w,
    clipPathId: a
  }));
}
function t7(e, t, r) {
  if (ge(e)) {
    var n = ge(t) ? t : void 0;
    return ct(n, e, r);
  }
  if (ut(e) || hn(e)) {
    var a = ge(t) ? t : void 0;
    return ct(a, 0, r);
  }
  return e;
}
function r7(e) {
  var t = e.needClip, r = e.clipPathId, n = e.props, a = e.previousPointsRef, l = e.previousBaselineRef, u = n.points, s = n.baseLine, f = n.isAnimationActive, d = n.animationBegin, v = n.animationDuration, p = n.animationEasing, y = n.animationMatchBy, b = n.animationInterpolateFn, k = x.useMemo(() => ({
    points: u,
    baseLine: s
  }), [u, s]), S = iC(k, l), w = Lm(), _ = aC(n.onAnimationStart, n.onAnimationEnd), O = _.isAnimating, E = _.handleAnimationStart, P = _.handleAnimationEnd, I = S.startValue;
  if (w == null)
    return null;
  var C;
  return Array.isArray(s) && Array.isArray(I) ? C = Yp(I, s, y) : Array.isArray(s) ? C = Yp(null, s, y) : C = null, /* @__PURE__ */ x.createElement(oC, {
    animationInput: k,
    animationIdPrefix: "recharts-area-",
    items: u,
    previousItemsRef: a,
    isAnimationActive: f,
    animationBegin: d,
    animationDuration: v,
    animationEasing: p,
    onAnimationStart: E,
    onAnimationEnd: P,
    animationInterpolateFn: b,
    animationMatchBy: y,
    layout: w
  }, (T, $, B) => {
    var F;
    return $ === 1 ? F = s : Array.isArray(s) ? F = b(C, $, w) : F = B ? s : t7(s, I, $), S.syncStepValue(F, $), /* @__PURE__ */ x.createElement(J9, {
      showLabels: !O,
      points: u
    }, n.children, /* @__PURE__ */ x.createElement(e7, {
      points: T,
      baseLine: F,
      needClip: t,
      clipPathId: r,
      props: n,
      animationElapsedTime: $,
      isAnimating: O || $ < 1,
      isEntrance: B
    }), /* @__PURE__ */ x.createElement(VE, {
      label: n.label
    }));
  });
}
function n7(e) {
  var t = e.needClip, r = e.clipPathId, n = e.props, a = x.useRef(null), l = x.useRef();
  return /* @__PURE__ */ x.createElement(r7, {
    needClip: t,
    clipPathId: r,
    props: n,
    previousPointsRef: a,
    previousBaselineRef: l
  });
}
class i7 extends x.PureComponent {
  render() {
    var t = this.props, r = t.hide, n = t.dot, a = t.points, l = t.className, u = t.top, s = t.left, f = t.needClip, d = t.xAxisId, v = t.yAxisId, p = t.width, y = t.height, b = t.id, k = t.baseLine, S = t.zIndex;
    if (r)
      return null;
    var w = Be("recharts-area", l), _ = b, O = O9(n), E = O.r, P = O.strokeWidth, I = qE(n), C = E * 2 + P, T = f ? "url(#clipPath-".concat(I ? "" : "dots-").concat(_, ")") : void 0, $ = this.props, B = $.fillObject, F = $.fill;
    return /* @__PURE__ */ x.createElement(Gt, {
      zIndex: S
    }, /* @__PURE__ */ x.createElement(Pt, {
      className: w
    }, B != null && /* @__PURE__ */ x.createElement("defs", null, /* @__PURE__ */ x.createElement(Ro, {
      id: Zf(b),
      fillObject: B,
      color: F
    })), f && /* @__PURE__ */ x.createElement("defs", null, /* @__PURE__ */ x.createElement(FE, {
      clipPathId: _,
      xAxisId: d,
      yAxisId: v
    }), !I && /* @__PURE__ */ x.createElement("clipPath", {
      id: "clipPath-dots-".concat(_)
    }, /* @__PURE__ */ x.createElement("rect", {
      x: s - C / 2,
      y: u - C / 2,
      width: p + C,
      height: y + C
    }))), /* @__PURE__ */ x.createElement(HE, {
      xAxisId: d,
      yAxisId: v
    }, /* @__PURE__ */ x.createElement(n7, {
      needClip: f,
      clipPathId: _,
      props: this.props
    }))), /* @__PURE__ */ x.createElement(VS, {
      points: a,
      mainColor: Do(this.props.stroke, this.props.fill),
      itemDataKey: this.props.dataKey,
      activeDot: this.props.activeDot,
      clipPath: T,
      themedActiveStyles: this.props.themedActiveStyles
    }), this.props.isRange && Array.isArray(k) && /* @__PURE__ */ x.createElement(VS, {
      points: k,
      mainColor: Do(this.props.stroke, this.props.fill),
      itemDataKey: this.props.dataKey,
      activeDot: this.props.activeDot,
      clipPath: T,
      themedActiveStyles: this.props.themedActiveStyles
    }));
  }
}
function a7(e) {
  var t, r = e.activeDot, n = e.animationBegin, a = e.animationDuration, l = e.animationEasing, u = e.connectNulls, s = e.dot, f = e.fill, d = e.fillOpacity, v = e.hide, p = e.isAnimationActive, y = e.legendType, b = e.stroke, k = e.xAxisId, S = e.yAxisId, w = lg(e, U9), _ = zo(), O = aB(), E = Qy(k, S), P = E.needClip, I = Et(), C = (t = ce((le) => M9(le, e.id, I))) !== null && t !== void 0 ? t : {}, T = C.points, $ = C.isRange, B = C.baseLine, F = Hy();
  if (_ !== "horizontal" && _ !== "vertical" || F == null || O !== "AreaChart" && O !== "ComposedChart")
    return null;
  var q = F.height, W = F.width, Q = F.x, V = F.y;
  return !T || !T.length ? null : /* @__PURE__ */ x.createElement(i7, zf({}, w, {
    activeDot: r,
    animationBegin: n,
    animationDuration: a,
    animationEasing: l,
    baseLine: B,
    connectNulls: u,
    dot: s,
    fill: f,
    fillOpacity: d,
    height: q,
    hide: v,
    layout: _,
    isAnimationActive: p,
    isRange: $,
    legendType: y,
    needClip: P,
    points: T,
    stroke: b,
    width: W,
    left: Q,
    top: V,
    xAxisId: k,
    yAxisId: S
  }));
}
var o7 = (e, t, r, n, a) => {
  var l = r ?? t;
  if (ge(l))
    return l;
  var u = e === "horizontal" ? a : n, s = u.scale.domain();
  if (u.type === "number") {
    var f = Math.max(s[0], s[1]), d = Math.min(s[0], s[1]);
    return l === "dataMin" ? d : l === "dataMax" || f < 0 ? f : Math.max(Math.min(s[0], s[1]), 0);
  }
  return l === "dataMin" ? s[0] : l === "dataMax" ? s[1] : s[0];
};
function l7(e) {
  var t = e.areaSettings, r = t.connectNulls, n = t.baseValue, a = t.dataKey, l = e.stackedData, u = e.layout, s = e.chartBaseValue, f = e.xAxis, d = e.yAxis, v = e.displayedData, p = e.dataStartIndex, y = e.xAxisTicks, b = e.yAxisTicks, k = e.bandSize, S = e.stackDataKeys, w = l && l.length, _ = o7(u, s, n, f, d), O = u === "horizontal", E = !1, P = v.map((C, T) => {
    var $, B, F, q;
    if (w)
      q = l[p + T];
    else {
      var W = Je(C, a);
      Array.isArray(W) ? (q = W, E = !0) : q = [_, W];
    }
    var Q = ($ = (B = q) === null || B === void 0 ? void 0 : B[1]) !== null && $ !== void 0 ? $ : null, V = Je(C, a), le = w && V == null && S != null && S.length > 0 && S.every((H) => Je(C, H) == null), se = Q == null || w && !r && V == null || le;
    if (O) {
      var oe;
      return {
        x: Vb({
          axis: f,
          ticks: y,
          bandSize: k,
          entry: C,
          index: T
        }),
        y: se ? null : (oe = d.scale.map(Q)) !== null && oe !== void 0 ? oe : null,
        value: q,
        payload: C
      };
    }
    return {
      x: se ? null : (F = f.scale.map(Q)) !== null && F !== void 0 ? F : null,
      y: Vb({
        axis: d,
        ticks: b,
        bandSize: k,
        entry: C,
        index: T
      }),
      value: q,
      payload: C
    };
  }), I;
  return w || E ? I = P.map((C) => {
    var T, $ = Array.isArray(C.value) ? C.value[0] : null;
    if (O) {
      var B;
      return {
        x: C.x,
        y: $ != null && C.y != null && (B = d.scale.map($)) !== null && B !== void 0 ? B : null,
        payload: C.payload
      };
    }
    return {
      x: $ != null && (T = f.scale.map($)) !== null && T !== void 0 ? T : null,
      y: C.y,
      payload: C.payload
    };
  }) : I = O ? d.scale.map(_) : f.scale.map(_), {
    points: P,
    baseLine: I ?? 0,
    isRange: E
  };
}
function u7(e) {
  var t, r, n, a, l, u = ju(e.fill), s = u.color, f = u.fillObject, d = ur(ur({}, e), {}, {
    fill: s
  }), v = Er(), p = gC({
    dataKey: d.dataKey,
    xAxisId: (t = d.xAxisId) !== null && t !== void 0 ? t : lu.xAxisId,
    yAxisId: (r = d.yAxisId) !== null && r !== void 0 ? r : lu.yAxisId
  }), y = mC(p, d), b = yC(p, d), k = f ?? b, S = DE(y), w = sn(y, d, q9), _ = cC(d), O = fC(y, d), E = ur(ur(ur({}, d), w), {}, {
    dataKey: p,
    activeDot: d.activeDot,
    // with a theme, an area without dots has no dot in its legend icon either
    legendType: (n = d.legendType) !== null && n !== void 0 ? n : lU((a = d.dot) !== null && a !== void 0 ? a : lu.dot, v != null)
  }), P = fr(E, lu), I = (l = d.fill) !== null && l !== void 0 ? l : v == null ? P.fill : Do(P.stroke, w == null ? void 0 : w.fill), C = Et(), T = k6(Do(P.stroke, P.fill));
  return /* @__PURE__ */ x.createElement(lC, {
    id: P.id,
    type: "area"
  }, ($) => /* @__PURE__ */ x.createElement(x.Fragment, null, /* @__PURE__ */ x.createElement(rC, {
    legendPayload: X9(P, I, v != null, k)
  }), /* @__PURE__ */ x.createElement(Z9, {
    dataKey: P.dataKey,
    data: P.data,
    stroke: P.stroke,
    strokeWidth: P.strokeWidth,
    fill: P.fill,
    name: P.name,
    hide: P.hide,
    unit: P.unit,
    formatter: P.formatter,
    tooltipType: P.tooltipType,
    id: $
  }), /* @__PURE__ */ x.createElement(sC, {
    type: "area",
    id: $,
    data: P.data,
    dataKey: P.dataKey,
    xAxisId: P.xAxisId,
    yAxisId: P.yAxisId,
    zAxisId: 0,
    stackId: Nm(P.stackId),
    hide: P.hide,
    barSize: void 0,
    baseValue: P.baseValue,
    isPanorama: C,
    connectNulls: P.connectNulls
  }), /* @__PURE__ */ x.createElement(ME, {
    value: S
  }, /* @__PURE__ */ x.createElement(IE, {
    value: T
  }, /* @__PURE__ */ x.createElement(a7, zf({}, P, {
    id: $,
    dotFill: I,
    fillObject: k,
    unthemedColors: _,
    themedActiveStyles: O
  }))))));
}
var Ff = /* @__PURE__ */ x.memo(u7, Ca);
Ff.displayName = "Area";
var s7 = "Invariant failed";
function c7(e, t) {
  throw new Error(s7);
}
var f7 = ["option"];
function d7(e, t) {
  if (e == null) return {};
  var r, n, a = h7(e, t);
  if (Object.getOwnPropertySymbols) {
    var l = Object.getOwnPropertySymbols(e);
    for (n = 0; n < l.length; n++) r = l[n], t.indexOf(r) === -1 && {}.propertyIsEnumerable.call(e, r) && (a[r] = e[r]);
  }
  return a;
}
function h7(e, t) {
  if (e == null) return {};
  var r = {};
  for (var n in e) if ({}.hasOwnProperty.call(e, n)) {
    if (t.indexOf(n) !== -1) continue;
    r[n] = e[n];
  }
  return r;
}
var Ud = T_;
function ug(e) {
  var t = e.option, r = d7(e, f7);
  return /* @__PURE__ */ x.createElement(ZE, {
    option: t,
    DefaultShape: Ud,
    shapeProps: r,
    activeClassName: "recharts-active-bar",
    inActiveClassName: "recharts-inactive-bar"
  });
}
var $C = function(t) {
  var r = arguments.length > 1 && arguments[1] !== void 0 ? arguments[1] : 0;
  return (n, a) => {
    if (ge(t)) return t;
    var l = ge(n) || ut(n);
    return l ? t(n, a) : (l || c7(), r);
  };
}, v7 = (e, t, r) => r, p7 = (e, t) => t, el = R([Ho, p7], (e, t) => e.filter((r) => r.type === "bar").find((r) => r.id === t)), m7 = R([el], (e) => e == null ? void 0 : e.maxBarSize), y7 = (e, t, r, n) => n, g7 = R([Ee, Ho, wn, Sn, v7], (e, t, r, n, a) => t.filter((l) => e === "horizontal" ? l.xAxisId === r : l.yAxisId === n).filter((l) => l.isPanorama === a).filter((l) => l.hide === !1).filter((l) => l.type === "bar")), RC = (e, t, r) => {
  var n = Ee(e), a = wn(e, t), l = Sn(e, t);
  if (!(a == null || l == null))
    return n === "horizontal" ? _f(e, "yAxis", l, r) : _f(e, "xAxis", a, r);
}, x7 = (e, t) => {
  var r = Ee(e), n = wn(e, t), a = Sn(e, t);
  if (!(n == null || a == null))
    return r === "horizontal" ? Xw(e, "xAxis", n) : Xw(e, "yAxis", a);
}, b7 = R([g7, oL, x7], UU), w7 = (e, t, r) => {
  var n, a, l = el(e, t);
  if (l == null)
    return 0;
  var u = wn(e, t), s = Sn(e, t);
  if (u == null || s == null)
    return 0;
  var f = Ee(e), d = G_(e), v = l.maxBarSize, p = ut(v) ? d : v, y, b;
  return f === "horizontal" ? (y = ji(e, "xAxis", u, r), b = Ii(e, "xAxis", u, r)) : (y = ji(e, "yAxis", s, r), b = Ii(e, "yAxis", s, r)), (n = (a = lf(y, b, !0)) !== null && a !== void 0 ? a : p) !== null && n !== void 0 ? n : 0;
}, LC = (e, t, r) => {
  var n = Ee(e), a = wn(e, t), l = Sn(e, t);
  if (!(a == null || l == null)) {
    var u, s;
    return n === "horizontal" ? (u = ji(e, "xAxis", a, r), s = Ii(e, "xAxis", a, r)) : (u = ji(e, "yAxis", l, r), s = Ii(e, "yAxis", l, r)), lf(u, s);
  }
}, S7 = R([b7, G_, aL, q_, w7, LC, m7], GU), zC = (e, t, r) => {
  var n = wn(e, t);
  if (n != null)
    return ji(e, "xAxis", n, r);
}, FC = (e, t, r) => {
  var n = Sn(e, t);
  if (n != null)
    return ji(e, "yAxis", n, r);
}, k7 = (e, t, r) => {
  var n = wn(e, t);
  if (n != null)
    return Ii(e, "xAxis", n, r);
}, A7 = (e, t, r) => {
  var n = Sn(e, t);
  if (n != null)
    return Ii(e, "yAxis", n, r);
}, _7 = R([S7, el], XU), P7 = R([RC, el], qU), O7 = R([RC, el, Ee, zC, FC], (e, t, r, n, a) => {
  if (!(e == null || (t == null ? void 0 : t.stackId) == null)) {
    var l = e[t.stackId];
    if (l != null) {
      var u = r === "horizontal" ? a : n;
      if ((u == null ? void 0 : u.scale) != null) {
        var s = l.stackedData, f = l.graphicalItems, d = f.findIndex((b) => b.id === t.id);
        if (!(d <= 0)) {
          for (var v = [], p = function() {
            var k = s[y], S = f[y];
            if (k == null || S == null || S.type !== "bar")
              return 1;
            var w = S.minPointSize;
            k.forEach((_, O) => {
              if (_ != null) {
                var E = u.scale.map(_[0]), P = u.scale.map(_[1]);
                if (!(E == null || P == null)) {
                  var I = r === "horizontal" ? E - P : P - E, C = $C(w, 0)(_[1], O);
                  if (Math.abs(C) > 0 && Math.abs(I) < Math.abs(C)) {
                    var T, $ = an(I || C) * (Math.abs(C) - Math.abs(I));
                    v[O] = ((T = v[O]) !== null && T !== void 0 ? T : 0) + $;
                  }
                }
              }
            });
          }, y = 0; y < d; y++)
            p();
          return v;
        }
      }
    }
  }
}), BC = R([dt, $m, zC, FC, k7, A7, _7, Ee, D_, LC, P7, O7, el, y7], (e, t, r, n, a, l, u, s, f, d, v, p, y, b) => {
  var k = f.chartData, S = f.dataStartIndex, w = f.dataEndIndex;
  if (!(y == null || u == null || t == null || s !== "horizontal" && s !== "vertical" || r == null || n == null || a == null || l == null || d == null)) {
    var _ = y.data, O;
    if (_ != null && _.length > 0 ? O = _ : O = k == null ? void 0 : k.slice(S, w + 1), O != null)
      return bH({
        layout: s,
        barSettings: y,
        pos: u,
        parentViewBox: t,
        bandSize: d,
        xAxis: r,
        yAxis: n,
        xAxisTicks: a,
        yAxisTicks: l,
        stackedData: v,
        stackedMinPointSizeShift: p,
        displayedData: O,
        offset: e,
        cells: b,
        dataStartIndex: S
      });
  }
}), sk = [];
function E7(e, t) {
  return e === t ? !0 : e.length !== t.length ? !1 : e.every((r, n) => {
    var a = t[n];
    return a != null && r.type === a.type && Ca(r.props, a.props);
  });
}
function C7(e) {
  var t = x.useRef(sk), r = tW(e, pE), n = r.length === 0 ? sk : r;
  return E7(t.current, n) ? t.current : (t.current = n, n);
}
var WC = (e, t) => t, UC = (e, t, r) => r, KC = R([WC, Ho, UC], (e, t, r) => t.filter((n) => n.type === "bar").filter((n) => n.stackId === e).filter((n) => n.isPanorama === r).filter((n) => !n.hide)), I7 = R([KC], (e) => e.map((t) => t.id)), j7 = (e, t) => {
  var r = e ?? t;
  if (r) {
    var n = t ?? r, a = Math.min(r.x, r.x + r.width, n.x, n.x + n.width), l = Math.min(r.y, r.y + r.height, n.y, n.y + n.height), u = Math.max(r.x, r.x + r.width, n.x, n.x + n.width), s = Math.max(r.y, r.y + r.height, n.y, n.y + n.height), f = u - a, d = s - l;
    return {
      x: a,
      y: l,
      width: f,
      height: d
    };
  }
}, T7 = (e, t, r) => {
  var n = I7(e, t, r), a = [];
  return n.forEach((l) => {
    var u = BC(e, l, r, void 0);
    u == null || u.forEach((s) => {
      var f = s.originalDataIndex;
      a[f] = j7(a[f], s);
    });
  }), a;
}, M7 = R([(e) => e, WC, UC], T7), D7 = /^\+?(?:\d+(?:\.\d*)?|\.\d+)(?:e[+-]?\d+)?(?:px)?$/i, N7 = (e) => {
  if (typeof e == "string") {
    var t = e.trim();
    if (!D7.test(t))
      return 0;
    var r = parseFloat(t);
    return Number.isFinite(r) ? r : 0;
  }
  return e == null || !Number.isFinite(e) || e < 0 ? 0 : e;
}, $7 = (e) => e.reduce((t, r) => Math.max(t, N7(r.strokeWidth)), 0), R7 = R([KC], $7), L7 = (e, t) => t === 0 ? e : {
  x: Math.min(e.x, e.x + e.width) - t,
  y: Math.min(e.y, e.y + e.height) - t,
  width: Math.abs(e.width) + 2 * t,
  height: Math.abs(e.height) + 2 * t
}, z7 = ["index"];
function Zp() {
  return Zp = Object.assign ? Object.assign.bind() : function(e) {
    for (var t = 1; t < arguments.length; t++) {
      var r = arguments[t];
      for (var n in r) ({}).hasOwnProperty.call(r, n) && (e[n] = r[n]);
    }
    return e;
  }, Zp.apply(null, arguments);
}
function F7(e, t) {
  if (e == null) return {};
  var r, n, a = B7(e, t);
  if (Object.getOwnPropertySymbols) {
    var l = Object.getOwnPropertySymbols(e);
    for (n = 0; n < l.length; n++) r = l[n], t.indexOf(r) === -1 && {}.propertyIsEnumerable.call(e, r) && (a[r] = e[r]);
  }
  return a;
}
function B7(e, t) {
  if (e == null) return {};
  var r = {};
  for (var n in e) if ({}.hasOwnProperty.call(e, n)) {
    if (t.indexOf(n) !== -1) continue;
    r[n] = e[n];
  }
  return r;
}
var sg = /* @__PURE__ */ x.createContext(void 0), W7 = (e) => {
  var t = x.useContext(sg);
  if (t != null)
    return t.stackId;
  if (e != null)
    return Nm(e);
}, U7 = {
  radius: 0
}, HC = (e, t) => "recharts-bar-stack-clip-path-".concat(e, "-").concat(t), K7 = (e) => {
  var t = x.useContext(sg);
  if (t != null) {
    var r = t.stackId;
    return "url(#".concat(HC(r, e), ")");
  }
}, VC = (e) => {
  var t = e.index, r = F7(e, z7), n = K7(t);
  return /* @__PURE__ */ x.createElement(Pt, Zp({
    className: "recharts-bar-stack-layer",
    clipPath: n
  }, r));
}, H7 = (e, t) => {
  if (t === 0)
    return e;
  var r = (n) => n > 0 ? n + t : n;
  return typeof e == "number" ? r(e) : [r(e[0]), r(e[1]), r(e[2]), r(e[3])];
}, V7 = (e) => {
  var t = e.stackId, r = e.radius, n = Et(), a = ce((f) => M7(f, t, n)), l = ce((f) => R7(f, t, n));
  if (a == null || a.length === 0)
    return null;
  var u = l == null ? 0 : l / 2, s = H7(r, u);
  return /* @__PURE__ */ x.createElement("defs", null, a.map((f, d) => {
    if (f == null)
      return null;
    var v = HC(t, d), p = L7(f, u);
    return /* @__PURE__ */ x.createElement("clipPath", {
      key: v,
      id: v
    }, /* @__PURE__ */ x.createElement(T_, {
      isAnimationActive: !1,
      isUpdateAnimationActive: !1,
      x: p.x,
      y: p.y,
      width: p.width,
      height: p.height,
      radius: s
    }));
  }));
}, Y7 = (e) => {
  var t = Cu("recharts-bar-stack", Nm(e.stackId)), r = fr(e, U7), n = r.children, a = r.radius, l = x.useMemo(() => ({
    stackId: t,
    radius: a
  }), [t, a]);
  return /* @__PURE__ */ x.createElement(sg.Provider, {
    value: l
  }, /* @__PURE__ */ x.createElement(V7, {
    stackId: t,
    radius: a
  }), n);
}, vG = /* @__PURE__ */ x.memo(Y7, Ca), G7 = ["onMouseEnter", "onMouseLeave", "onClick"], q7 = ["value", "background", "tooltipPosition"], X7 = ["id"], Z7 = ["onMouseEnter", "onClick", "onMouseLeave"];
function ck(e, t) {
  return tH(e) || eH(e, t) || J7(e, t) || Q7();
}
function Q7() {
  throw new TypeError(`Invalid attempt to destructure non-iterable instance.
In order to be iterable, non-array objects must have a [Symbol.iterator]() method.`);
}
function J7(e, t) {
  if (e) {
    if (typeof e == "string") return fk(e, t);
    var r = {}.toString.call(e).slice(8, -1);
    return r === "Object" && e.constructor && (r = e.constructor.name), r === "Map" || r === "Set" ? Array.from(e) : r === "Arguments" || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(r) ? fk(e, t) : void 0;
  }
}
function fk(e, t) {
  (t == null || t > e.length) && (t = e.length);
  for (var r = 0, n = Array(t); r < t; r++) n[r] = e[r];
  return n;
}
function eH(e, t) {
  var r = e == null ? null : typeof Symbol < "u" && e[Symbol.iterator] || e["@@iterator"];
  if (r != null) {
    var n, a, l, u, s = [], f = !0, d = !1;
    try {
      if (l = (r = r.call(e)).next, t !== 0) for (; !(f = (n = l.call(r)).done) && (s.push(n.value), s.length !== t); f = !0) ;
    } catch (v) {
      d = !0, a = v;
    } finally {
      try {
        if (!f && r.return != null && (u = r.return(), Object(u) !== u)) return;
      } finally {
        if (d) throw a;
      }
    }
    return s;
  }
}
function tH(e) {
  if (Array.isArray(e)) return e;
}
function Mi() {
  return Mi = Object.assign ? Object.assign.bind() : function(e) {
    for (var t = 1; t < arguments.length; t++) {
      var r = arguments[t];
      for (var n in r) ({}).hasOwnProperty.call(r, n) && (e[n] = r[n]);
    }
    return e;
  }, Mi.apply(null, arguments);
}
function dk(e, t) {
  var r = Object.keys(e);
  if (Object.getOwnPropertySymbols) {
    var n = Object.getOwnPropertySymbols(e);
    t && (n = n.filter(function(a) {
      return Object.getOwnPropertyDescriptor(e, a).enumerable;
    })), r.push.apply(r, n);
  }
  return r;
}
function Re(e) {
  for (var t = 1; t < arguments.length; t++) {
    var r = arguments[t] != null ? arguments[t] : {};
    t % 2 ? dk(Object(r), !0).forEach(function(n) {
      rH(e, n, r[n]);
    }) : Object.getOwnPropertyDescriptors ? Object.defineProperties(e, Object.getOwnPropertyDescriptors(r)) : dk(Object(r)).forEach(function(n) {
      Object.defineProperty(e, n, Object.getOwnPropertyDescriptor(r, n));
    });
  }
  return e;
}
function rH(e, t, r) {
  return (t = nH(t)) in e ? Object.defineProperty(e, t, { value: r, enumerable: !0, configurable: !0, writable: !0 }) : e[t] = r, e;
}
function nH(e) {
  var t = iH(e, "string");
  return typeof t == "symbol" ? t : t + "";
}
function iH(e, t) {
  if (typeof e != "object" || !e) return e;
  var r = e[Symbol.toPrimitive];
  if (r !== void 0) {
    var n = r.call(e, t);
    if (typeof n != "object") return n;
    throw new TypeError("@@toPrimitive must return a primitive value.");
  }
  return (t === "string" ? String : Number)(e);
}
function Bf(e, t) {
  if (e == null) return {};
  var r, n, a = aH(e, t);
  if (Object.getOwnPropertySymbols) {
    var l = Object.getOwnPropertySymbols(e);
    for (n = 0; n < l.length; n++) r = l[n], t.indexOf(r) === -1 && {}.propertyIsEnumerable.call(e, r) && (a[r] = e[r]);
  }
  return a;
}
function aH(e, t) {
  if (e == null) return {};
  var r = {};
  for (var n in e) if ({}.hasOwnProperty.call(e, n)) {
    if (t.indexOf(n) !== -1) continue;
    r[n] = e[n];
  }
  return r;
}
var oH = (e, t) => {
  var r = e.dataKey, n = e.name, a = e.fill, l = e.legendType, u = e.hide;
  return [{
    inactive: u,
    dataKey: r,
    type: l,
    color: a,
    fill: t,
    value: cd(n, r),
    payload: e
  }];
}, lH = /* @__PURE__ */ x.memo((e) => {
  var t = e.dataKey, r = e.stroke, n = e.strokeWidth, a = e.fill, l = e.name, u = e.hide, s = e.unit, f = e.formatter, d = e.tooltipType, v = e.id, p = e.unthemedColors, y = {
    dataDefinedOnItem: void 0,
    getPosition: Di,
    getEntryColor: (b) => qW(b, a, r, p),
    settings: {
      stroke: r,
      strokeWidth: n,
      fill: a,
      dataKey: t,
      nameKey: void 0,
      name: cd(l, t),
      hide: u,
      type: d,
      color: a,
      unit: s,
      formatter: f,
      graphicalItemId: v
    }
  };
  return /* @__PURE__ */ x.createElement(tC, {
    tooltipEntrySettings: y
  });
}), uH = {
  fill: "#eee"
};
function sH(e) {
  var t = ce(Ti), r = e.data, n = e.dataKey, a = e.background, l = e.allOtherBarProps, u = Ou(a), s = sn((S) => S.barBackground, u ?? {}, uH), f = l.onMouseEnter, d = l.onMouseLeave, v = l.onClick, p = Bf(l, G7), y = QE(f, n, l.id), b = JE(d), k = eC(v, n, l.id);
  return !a || r == null ? null : /* @__PURE__ */ x.createElement(Gt, {
    zIndex: ZU(a, gt.barBackground)
  }, r.map((S, w) => {
    S.value;
    var _ = S.background;
    S.tooltipPosition;
    var O = Bf(S, q7);
    if (!_)
      return null;
    var E = y(S, S.originalDataIndex), P = b(S, S.originalDataIndex), I = k(S, S.originalDataIndex), C = Re(Re(Re(Re(Re(Re({
      option: a,
      isActive: String(S.originalDataIndex) === t
    }, XW(O)), s), _), u), Sm(p, S, S.originalDataIndex)), {}, {
      onMouseEnter: E,
      onMouseLeave: P,
      onClick: I,
      dataKey: n,
      index: w,
      className: "recharts-bar-background-rectangle"
    });
    return /* @__PURE__ */ x.createElement(ug, Mi({
      key: "background-bar-".concat(w)
    }, C));
  }));
}
function cH(e) {
  var t = e.showLabels, r = e.children, n = e.rects, a = e.fill, l = e.stroke, u = e.unthemedColors, s = x.useMemo(() => ({
    hasFilledShapes: !0,
    getShapeColors: (d) => {
      var v;
      return rg(n == null || (v = n[d]) === null || v === void 0 ? void 0 : v.payload, a, l, u);
    }
  }), [n, a, l, u]), f = n == null ? void 0 : n.map((d) => {
    var v = {
      x: d.x,
      y: d.y,
      width: d.width,
      lowerWidth: d.width,
      upperWidth: d.width,
      height: d.height
    };
    return Re(Re({}, v), {}, {
      value: d.value,
      payload: d.payload,
      parentViewBox: d.parentViewBox,
      viewBox: v,
      fill: d.fill,
      // rects skip bars without a size, so the position in rects is not the index of the data entry
      originalDataIndex: d.originalDataIndex
    });
  });
  return /* @__PURE__ */ x.createElement(WE, {
    value: t ? f : void 0
  }, /* @__PURE__ */ x.createElement(IE, {
    value: s
  }, r));
}
function fH(e) {
  var t = e.shape, r = e.activeBar, n = e.baseProps, a = e.entryStyleOverrides, l = e.themedActiveStyles, u = e.entry, s = e.index, f = e.dataKey, d = ce(Ti), v = ce(aE), p = r && String(u.originalDataIndex) === d && (v == null || f === v), y = d != null && (String(u.originalDataIndex) !== d || v != null && f !== v), b = x.useState(!1), k = ck(b, 2), S = k[0], w = k[1], _ = x.useState(!1), O = ck(_, 2), E = O[0], P = O[1];
  x.useEffect(() => {
    var q;
    return p ? (w(!0), q = requestAnimationFrame(() => {
      P(!0);
    })) : (P(!1), y && w(!1)), () => {
      cancelAnimationFrame(q);
    };
  }, [p, y]);
  var I = x.useCallback(() => {
    p || w(!1);
  }, [p]), C = p && E, T = p || S, $;
  p ? r === !0 ? $ = t : $ = r : $ = t;
  var B = C ? dC($ === Ud ? !0 : $, l, u) : void 0, F = /* @__PURE__ */ x.createElement(ug, Mi({}, n, {
    name: n.name == null ? void 0 : String(n.name)
  }, a, u, B, {
    isActive: C,
    option: $,
    index: s,
    dataKey: f,
    animationElapsedTime: e.animationElapsedTime,
    isAnimating: e.isAnimating,
    isEntrance: e.isEntrance,
    onTransitionEnd: I
  }));
  return T ? /* @__PURE__ */ x.createElement(Gt, {
    zIndex: gt.activeBar
  }, /* @__PURE__ */ x.createElement(VC, {
    index: u.originalDataIndex
  }, F)) : F;
}
function dH(e) {
  var t = e.shape, r = e.baseProps, n = e.entryStyleOverrides, a = e.entry, l = e.index, u = e.dataKey;
  return /* @__PURE__ */ x.createElement(ug, Mi({}, r, {
    name: r.name == null ? void 0 : String(r.name)
  }, n, a, {
    isActive: !1,
    option: t,
    index: l,
    dataKey: u,
    animationElapsedTime: e.animationElapsedTime,
    isAnimating: e.isAnimating,
    isEntrance: e.isEntrance
  }));
}
function hH(e) {
  var t, r = e.data, n = e.props, a = e.animationElapsedTime, l = e.isAnimating, u = e.isEntrance, s = (t = _r(n)) !== null && t !== void 0 ? t : {}, f = s.id, d = Bf(s, X7), v = n.shape, p = n.dataKey, y = n.activeBar, b = n.unthemedColors, k = n.themedActiveStyles, S = n.paintFill, w = S == null ? d : Re(Re({}, d), {}, {
    fill: S
  }), _ = n.onMouseEnter, O = n.onClick, E = n.onMouseLeave, P = Bf(n, Z7), I = QE(_, p, f), C = JE(E), T = eC(O, p, f);
  return r ? /* @__PURE__ */ x.createElement(x.Fragment, null, r.map(($, B) => {
    var F = Ur($.payload).fillObject == null ? $ : Re(Re({}, $), {}, {
      fill: $o(dA(f, $.originalDataIndex))
    });
    return /* @__PURE__ */ x.createElement(VC, Mi({
      index: $.originalDataIndex,
      key: "rectangle-".concat(B),
      className: "recharts-bar-rectangle"
    }, Sm(P, $, $.originalDataIndex), {
      onMouseEnter: I($, $.originalDataIndex),
      onMouseLeave: C($, $.originalDataIndex),
      onClick: T($, $.originalDataIndex)
    }), y ? /* @__PURE__ */ x.createElement(fH, {
      shape: v,
      activeBar: y,
      baseProps: w,
      entryStyleOverrides: Mf($, b),
      themedActiveStyles: k,
      entry: F,
      index: B,
      dataKey: p,
      animationElapsedTime: a,
      isAnimating: l,
      isEntrance: u
    }) : (
      /*
       * If the `activeBar` prop is falsy, then let's call the variant without hooks.
       * Using the `selectActiveTooltipIndex` selector is usually fast
       * but in charts with large-ish amount of data even the few nanoseconds add up to a noticeable jank.
       * If the activeBar is false then we don't need to know which index is active - because we won't use it anyway.
       * So let's just skip the hooks altogether. That way, React can skip rendering the component,
       * and can skip the tree reconciliation for its children too.
       * Because we can't call hooks conditionally, we need to have a separate component for that.
       */
      /* @__PURE__ */ x.createElement(dH, {
        shape: v,
        baseProps: w,
        entryStyleOverrides: Mf($, b),
        entry: F,
        index: B,
        dataKey: p,
        animationElapsedTime: a,
        isAnimating: l,
        isEntrance: u
      })
    ));
  })) : null;
}
var vH = (e, t, r) => e == null ? [] : t === 1 ? e.flatMap((n) => n.status === "removed" ? [] : [n.next]) : e.flatMap((n) => {
  if (n.status === "removed")
    return r === "horizontal" ? [Re(Re({}, n.prev), {}, {
      height: ct(n.prev.height, 0, t),
      y: ct(n.prev.y, n.prev.y + n.prev.height, t)
    })] : [Re(Re({}, n.prev), {}, {
      width: ct(n.prev.width, 0, t)
    })];
  if (n.status === "matched")
    return [Re(Re({}, n.next), {}, {
      x: ct(n.prev.x, n.next.x, t),
      y: ct(n.prev.y, n.next.y, t),
      width: ct(n.prev.width, n.next.width, t),
      height: ct(n.prev.height, n.next.height, t)
    })];
  var a = n.next;
  return r === "horizontal" ? [Re(Re({}, a), {}, {
    height: ct(0, a.height, t),
    y: ct(a.stackedBarStart, a.y, t)
  })] : [Re(Re({}, a), {}, {
    width: ct(0, a.width, t),
    x: ct(a.stackedBarStart, a.x, t)
  })];
});
function pH(e) {
  var t = e.props, r = e.previousRectanglesRef, n = t.data, a = t.isAnimationActive, l = t.animationBegin, u = t.animationDuration, s = t.animationEasing, f = t.animationInterpolateFn, d = t.layout, v = aC(t.onAnimationStart, t.onAnimationEnd), p = v.isAnimating, y = v.handleAnimationStart, b = v.handleAnimationEnd;
  return /* @__PURE__ */ x.createElement(cH, {
    showLabels: !p,
    rects: n,
    fill: t.fill,
    stroke: t.stroke,
    unthemedColors: t.unthemedColors
  }, /* @__PURE__ */ x.createElement(oC, {
    animationInput: n,
    animationIdPrefix: "recharts-bar-",
    items: n,
    previousItemsRef: r,
    isAnimationActive: a,
    animationBegin: l,
    animationDuration: u,
    animationEasing: s,
    onAnimationStart: y,
    onAnimationEnd: b,
    animationInterpolateFn: f,
    animationMatchBy: t.animationMatchBy,
    layout: d
  }, (k, S, w) => /* @__PURE__ */ x.createElement(Pt, null, /* @__PURE__ */ x.createElement(hH, {
    props: t,
    data: k,
    animationElapsedTime: S,
    isAnimating: p || S < 1,
    isEntrance: w
  }))), /* @__PURE__ */ x.createElement(VE, {
    label: t.label
  }), t.children);
}
function mH(e) {
  var t = x.useRef(null);
  return /* @__PURE__ */ x.createElement(pH, {
    previousRectanglesRef: t,
    props: e
  });
}
var YC = 0, yH = (e, t) => {
  var r = Array.isArray(e.value) ? e.value[1] : e.value;
  return {
    x: e.x,
    y: e.y,
    value: r,
    // getValueByDataKey does not validate the output type
    errorVal: Je(e, t)
  };
};
class gH extends x.PureComponent {
  render() {
    var t = this.props, r = t.hide, n = t.data, a = t.dataKey, l = t.className, u = t.xAxisId, s = t.yAxisId, f = t.needClip, d = t.background, v = t.id, p = t.fillObject, y = t.fill, b = t.stroke, k = t.unthemedColors;
    if (r || n == null)
      return null;
    var S = Be("recharts-bar", l), w = v, _ = lM(n.map((O) => O.payload));
    return /* @__PURE__ */ x.createElement(Pt, {
      className: S,
      id: v
    }, (f || p != null || _) && /* @__PURE__ */ x.createElement("defs", null, f && /* @__PURE__ */ x.createElement(FE, {
      clipPathId: w,
      xAxisId: u,
      yAxisId: s
    }), p != null && /* @__PURE__ */ x.createElement(Ro, {
      id: Zf(v),
      fillObject: p,
      color: y
    }), _ && /* @__PURE__ */ x.createElement(oM, {
      id: v,
      entries: n.map((O) => ({
        index: O.originalDataIndex,
        payload: O.payload,
        color: rg(O.payload, y, b, k).fill
      }))
    })), /* @__PURE__ */ x.createElement(Pt, {
      className: "recharts-bar-rectangles",
      clipPath: f ? "url(#clipPath-".concat(w, ")") : void 0
    }, /* @__PURE__ */ x.createElement(sH, {
      data: n,
      dataKey: a,
      background: d,
      allOtherBarProps: this.props
    }), /* @__PURE__ */ x.createElement(HE, {
      xAxisId: u,
      yAxisId: s
    }, /* @__PURE__ */ x.createElement(mH, this.props))));
  }
}
var xp = {
  activeBar: !1,
  animationBegin: 0,
  animationDuration: 400,
  animationEasing: "ease",
  animationInterpolateFn: vH,
  animationMatchBy: nC,
  background: !1,
  hide: !1,
  isAnimationActive: "auto",
  label: !1,
  legendType: "rect",
  minPointSize: YC,
  shape: Ud,
  xAxisId: 0,
  yAxisId: 0,
  zIndex: gt.bar
};
function xH(e) {
  var t = e.xAxisId, r = e.yAxisId, n = e.hide, a = e.legendType, l = e.minPointSize, u = e.activeBar, s = e.animationBegin, f = e.animationDuration, d = e.animationEasing, v = e.isAnimationActive, p = Qy(t, r), y = p.needClip, b = zo(), k = Et(), S = C7(e.children), w = ce((E) => BC(E, e.id, k, S));
  if (b !== "vertical" && b !== "horizontal")
    return null;
  var _, O = w == null ? void 0 : w[0];
  return O == null || O.height == null || O.width == null ? _ = 0 : _ = b === "vertical" ? O.height / 2 : O.width / 2, /* @__PURE__ */ x.createElement(P9, {
    xAxisId: t,
    yAxisId: r,
    data: w,
    dataPointFormatter: yH,
    errorBarOffset: _,
    clipPath: y ? "url(#clipPath-".concat(e.id, ")") : void 0
  }, /* @__PURE__ */ x.createElement(gH, Mi({}, e, {
    layout: b,
    needClip: y,
    data: w,
    xAxisId: t,
    yAxisId: r,
    hide: n,
    legendType: a,
    minPointSize: l,
    activeBar: u,
    animationBegin: s,
    animationDuration: f,
    animationEasing: d,
    isAnimationActive: v
  })));
}
function bH(e) {
  var t = e.layout, r = e.barSettings, n = r.dataKey, a = r.minPointSize, l = r.hasCustomShape, u = e.pos, s = e.bandSize, f = e.xAxis, d = e.yAxis, v = e.xAxisTicks, p = e.yAxisTicks, y = e.stackedData, b = e.stackedMinPointSizeShift, k = e.displayedData, S = e.offset, w = e.cells, _ = e.parentViewBox, O = e.dataStartIndex, E = t === "horizontal" ? d : f, P = y ? E.scale.domain() : null, I = PN({
    numericAxis: E
  }), C = E.scale.map(I);
  return k.map((T, $) => {
    var B, F, q, W, Q, V;
    if (y) {
      var le = y[$ + O];
      if (le == null)
        return null;
      B = wN(le, P);
    } else
      B = Je(T, n), Array.isArray(B) || (B = [I, B]);
    var se = $C(a, YC)(B[1], $);
    if (t === "horizontal") {
      var oe, H = d.scale.map(B[0]), re = d.scale.map(B[1]);
      if (H == null || re == null)
        return null;
      F = Yb({
        axis: f,
        ticks: v,
        bandSize: s,
        offset: u.offset,
        entry: T,
        index: $
      }), q = (oe = re ?? H) !== null && oe !== void 0 ? oe : void 0, W = u.size;
      var G = H - re;
      if (Q = hn(G) ? 0 : G, V = {
        x: F,
        y: S.top,
        width: W,
        height: S.height
      }, y && q != null) {
        var M;
        q -= (M = b == null ? void 0 : b[$ + O]) !== null && M !== void 0 ? M : 0;
      }
      if (Math.abs(se) > 0 && Math.abs(Q) < Math.abs(se)) {
        var K = an(Q || se) * (Math.abs(se) - Math.abs(Q));
        q -= K, Q += K;
      }
    } else {
      var ae = f.scale.map(B[0]), ie = f.scale.map(B[1]);
      if (ae == null || ie == null)
        return null;
      if (F = ae, q = Yb({
        axis: d,
        ticks: p,
        bandSize: s,
        offset: u.offset,
        entry: T,
        index: $
      }), W = ie - ae, Q = u.size, V = {
        x: S.left,
        y: q,
        width: S.width,
        height: Q
      }, y) {
        var ve;
        F += (ve = b == null ? void 0 : b[$ + O]) !== null && ve !== void 0 ? ve : 0;
      }
      if (Math.abs(se) > 0 && Math.abs(W) < Math.abs(se)) {
        var xe = an(W || se) * (Math.abs(se) - Math.abs(W));
        W += xe;
      }
    }
    if (F == null || q == null || W == null || Q == null || !l && (W === 0 || Q === 0))
      return null;
    var ke = T != null && typeof T == "object" ? DU(T, ["id"]) : T, Pe = Re(Re({}, ke), {}, {
      stackedBarStart: C,
      x: F,
      y: q,
      width: W,
      height: Q,
      value: y ? B : B[1],
      payload: T,
      background: V,
      tooltipPosition: {
        x: F + W / 2,
        y: q + Q / 2
      },
      parentViewBox: _,
      originalDataIndex: $
    }, w && w[$] && w[$].props);
    return aM(Pe, T);
  }).filter(Boolean);
}
function wH(e) {
  var t, r, n, a, l, u, s, f, d = ju(e.fill), v = d.color, p = d.fillObject, y = Re(Re({}, e), {}, {
    fill: v
  }), b = gC({
    dataKey: y.dataKey,
    xAxisId: (t = y.xAxisId) !== null && t !== void 0 ? t : xp.xAxisId,
    yAxisId: (r = y.yAxisId) !== null && r !== void 0 ? r : xp.yAxisId
  }), k = mC(b, y), S = yC(b, y), w = p ?? S, _ = DE(k), O = cC(y), E = fC(k, y), P = sn(k, y, void 0), I = fr(Re(Re({}, y), {}, {
    dataKey: b
  }), xp), C = W7(I.stackId), T = Et(), $ = (n = y.fill) !== null && n !== void 0 ? n : P == null ? void 0 : P.fill, B = (a = y.stroke) !== null && a !== void 0 ? a : P == null ? void 0 : P.stroke, F = (l = y.strokeWidth) !== null && l !== void 0 ? l : P == null ? void 0 : P.strokeWidth, q = (u = y.strokeOpacity) !== null && u !== void 0 ? u : P == null ? void 0 : P.strokeOpacity, W = (s = y.strokeDasharray) !== null && s !== void 0 ? s : P == null ? void 0 : P.strokeDasharray, Q = (f = y.fillOpacity) !== null && f !== void 0 ? f : P == null ? void 0 : P.fillOpacity, V = {};
  return $ !== void 0 && (V.fill = $), B !== void 0 && (V.stroke = B), F !== void 0 && (V.strokeWidth = F), q !== void 0 && (V.strokeOpacity = q), W !== void 0 && (V.strokeDasharray = W), Q !== void 0 && (V.fillOpacity = Q), /* @__PURE__ */ x.createElement(lC, {
    id: I.id,
    type: "bar"
  }, (le) => {
    var se, oe, H, re;
    return /* @__PURE__ */ x.createElement(x.Fragment, null, /* @__PURE__ */ x.createElement(rC, {
      legendPayload: oH(Re(Re({}, I), V), w)
    }), /* @__PURE__ */ x.createElement(lH, {
      dataKey: I.dataKey,
      stroke: (se = V.stroke) !== null && se !== void 0 ? se : I.stroke,
      strokeWidth: (oe = V.strokeWidth) !== null && oe !== void 0 ? oe : I.strokeWidth,
      fill: (H = V.fill) !== null && H !== void 0 ? H : I.fill,
      name: I.name,
      hide: I.hide,
      unit: I.unit,
      formatter: I.formatter,
      tooltipType: I.tooltipType,
      id: le,
      unthemedColors: O
    }), /* @__PURE__ */ x.createElement(sC, {
      type: "bar",
      id: le,
      data: I.data,
      xAxisId: I.xAxisId,
      yAxisId: I.yAxisId,
      zAxisId: 0,
      dataKey: I.dataKey,
      stackId: C,
      hide: I.hide,
      barSize: I.barSize,
      minPointSize: I.minPointSize,
      maxBarSize: I.maxBarSize,
      isPanorama: T,
      hasCustomShape: I.shape != null && I.shape !== Ud,
      strokeWidth: (re = V.strokeWidth) !== null && re !== void 0 ? re : I.strokeWidth
    }), /* @__PURE__ */ x.createElement(Gt, {
      zIndex: I.zIndex
    }, /* @__PURE__ */ x.createElement(ME, {
      value: _
    }, /* @__PURE__ */ x.createElement(xH, Mi({}, I, V, {
      id: le,
      unthemedColors: O,
      themedActiveStyles: E,
      fillObject: w,
      paintFill: w == null ? void 0 : $o(Zf(le))
    })))));
  });
}
var GC = /* @__PURE__ */ x.memo(wH, Ca);
GC.displayName = "Bar";
var SH = ["domain", "range"], kH = ["domain", "range"];
function hk(e, t) {
  if (e == null) return {};
  var r, n, a = AH(e, t);
  if (Object.getOwnPropertySymbols) {
    var l = Object.getOwnPropertySymbols(e);
    for (n = 0; n < l.length; n++) r = l[n], t.indexOf(r) === -1 && {}.propertyIsEnumerable.call(e, r) && (a[r] = e[r]);
  }
  return a;
}
function AH(e, t) {
  if (e == null) return {};
  var r = {};
  for (var n in e) if ({}.hasOwnProperty.call(e, n)) {
    if (t.indexOf(n) !== -1) continue;
    r[n] = e[n];
  }
  return r;
}
function vk(e, t) {
  return e === t ? !0 : Array.isArray(e) && e.length === 2 && Array.isArray(t) && t.length === 2 ? e[0] === t[0] && e[1] === t[1] : !1;
}
function qC(e, t) {
  if (e === t)
    return !0;
  var r = e.domain, n = e.range, a = hk(e, SH), l = t.domain, u = t.range, s = hk(t, kH);
  return !vk(r, l) || !vk(n, u) ? !1 : Ca(a, s);
}
var _H = ["type"], PH = ["dangerouslySetInnerHTML", "ticks", "scale"], OH = ["id", "scale"];
function Qp() {
  return Qp = Object.assign ? Object.assign.bind() : function(e) {
    for (var t = 1; t < arguments.length; t++) {
      var r = arguments[t];
      for (var n in r) ({}).hasOwnProperty.call(r, n) && (e[n] = r[n]);
    }
    return e;
  }, Qp.apply(null, arguments);
}
function pk(e, t) {
  var r = Object.keys(e);
  if (Object.getOwnPropertySymbols) {
    var n = Object.getOwnPropertySymbols(e);
    t && (n = n.filter(function(a) {
      return Object.getOwnPropertyDescriptor(e, a).enumerable;
    })), r.push.apply(r, n);
  }
  return r;
}
function mk(e) {
  for (var t = 1; t < arguments.length; t++) {
    var r = arguments[t] != null ? arguments[t] : {};
    t % 2 ? pk(Object(r), !0).forEach(function(n) {
      EH(e, n, r[n]);
    }) : Object.getOwnPropertyDescriptors ? Object.defineProperties(e, Object.getOwnPropertyDescriptors(r)) : pk(Object(r)).forEach(function(n) {
      Object.defineProperty(e, n, Object.getOwnPropertyDescriptor(r, n));
    });
  }
  return e;
}
function EH(e, t, r) {
  return (t = CH(t)) in e ? Object.defineProperty(e, t, { value: r, enumerable: !0, configurable: !0, writable: !0 }) : e[t] = r, e;
}
function CH(e) {
  var t = IH(e, "string");
  return typeof t == "symbol" ? t : t + "";
}
function IH(e, t) {
  if (typeof e != "object" || !e) return e;
  var r = e[Symbol.toPrimitive];
  if (r !== void 0) {
    var n = r.call(e, t);
    if (typeof n != "object") return n;
    throw new TypeError("@@toPrimitive must return a primitive value.");
  }
  return (t === "string" ? String : Number)(e);
}
function Jp(e, t) {
  if (e == null) return {};
  var r, n, a = jH(e, t);
  if (Object.getOwnPropertySymbols) {
    var l = Object.getOwnPropertySymbols(e);
    for (n = 0; n < l.length; n++) r = l[n], t.indexOf(r) === -1 && {}.propertyIsEnumerable.call(e, r) && (a[r] = e[r]);
  }
  return a;
}
function jH(e, t) {
  if (e == null) return {};
  var r = {};
  for (var n in e) if ({}.hasOwnProperty.call(e, n)) {
    if (t.indexOf(n) !== -1) continue;
    r[n] = e[n];
  }
  return r;
}
function TH(e) {
  var t = We(), r = x.useRef(null), n = Lm(), a = e.type, l = Jp(e, _H), u = wd(n, "xAxis", a), s = x.useMemo(() => {
    if (u != null)
      return mk(mk({}, l), {}, {
        type: u
      });
  }, [l, u]);
  return x.useLayoutEffect(() => {
    s != null && (r.current === null ? t(xL(s)) : r.current !== s && t(bL({
      prev: r.current,
      next: s
    })), r.current = s);
  }, [s, t]), x.useLayoutEffect(() => () => {
    r.current && (t(wL(r.current)), r.current = null);
  }, [t]), null;
}
var MH = (e) => {
  var t = e.xAxisId, r = e.className, n = e.height, a = e.label, l = x.useRef(null), u = x.useRef(null), s = ce($m), f = Et(), d = We(), v = "xAxis", p = ce((O) => WO(O, v, t, f)), y = ce((O) => zO(O, t)), b = ce((O) => S4(O, t)), k = ce((O) => nO(O, t)), S = ce((O) => {
    var E;
    return !((E = O.chartData.chartData) !== null && E !== void 0 && E.length);
  });
  if (x.useLayoutEffect(() => {
    S === !1 && n === "auto" && d(tw({
      id: t,
      height: hd
    }));
  }, [S, n, d, t]), x.useLayoutEffect(() => {
    if (!(n !== "auto" || !y || Fd(a) || /* @__PURE__ */ x.isValidElement(a) || k == null)) {
      var O = l.current;
      if (O) {
        var E = O.getCalculatedHeight();
        Math.round(y.height) !== Math.round(E) && d(tw({
          id: t,
          height: E
        }));
      }
    }
  }, [
    // The dependency on cartesianAxisRef.current is not needed because useLayoutEffect will run after every render.
    // The ref will be populated by then.
    // To re-run this effect when ticks change, we can depend on the ticks array from the store.
    p,
    y,
    d,
    a,
    t,
    n,
    k
  ]), y == null || b == null || k == null)
    return null;
  e.dangerouslySetInnerHTML, e.ticks, e.scale;
  var w = Jp(e, PH);
  k.id, k.scale;
  var _ = Jp(k, OH);
  return /* @__PURE__ */ x.createElement(ig, Qp({}, w, _, {
    ref: l,
    labelRef: u,
    x: b.x,
    y: b.y,
    width: y.width,
    height: y.height,
    className: Be("recharts-".concat(v, " ").concat(v), r),
    viewBox: s,
    ticks: p,
    axisType: v,
    axisId: t
  }));
}, DH = {
  allowDataOverflow: mt.allowDataOverflow,
  allowDecimals: mt.allowDecimals,
  allowDuplicatedCategory: mt.allowDuplicatedCategory,
  angle: mt.angle,
  axisLine: ga.axisLine,
  height: mt.height,
  hide: !1,
  includeHidden: mt.includeHidden,
  interval: mt.interval,
  label: !1,
  minTickGap: mt.minTickGap,
  mirror: mt.mirror,
  orientation: mt.orientation,
  padding: mt.padding,
  reversed: mt.reversed,
  scale: mt.scale,
  tick: mt.tick,
  tickCount: mt.tickCount,
  tickLine: ga.tickLine,
  tickSize: ga.tickSize,
  type: mt.type,
  niceTicks: mt.niceTicks,
  xAxisId: 0
}, NH = (e) => {
  var t = fr(e, DH);
  return /* @__PURE__ */ x.createElement(x.Fragment, null, /* @__PURE__ */ x.createElement(TH, {
    allowDataOverflow: t.allowDataOverflow,
    allowDecimals: t.allowDecimals,
    allowDuplicatedCategory: t.allowDuplicatedCategory,
    angle: t.angle,
    dataKey: t.dataKey,
    domain: t.domain,
    height: t.height,
    hide: t.hide,
    id: t.xAxisId,
    includeHidden: t.includeHidden,
    interval: t.interval,
    minTickGap: t.minTickGap,
    mirror: t.mirror,
    name: t.name,
    orientation: t.orientation,
    padding: t.padding,
    reversed: t.reversed,
    scale: t.scale,
    tick: t.tick,
    tickCount: t.tickCount,
    tickFormatter: t.tickFormatter,
    ticks: t.ticks,
    type: t.type,
    unit: t.unit,
    niceTicks: t.niceTicks
  }), /* @__PURE__ */ x.createElement(MH, t));
}, Kd = /* @__PURE__ */ x.memo(NH, qC);
Kd.displayName = "XAxis";
var $H = ["type"], RH = ["dangerouslySetInnerHTML", "ticks", "scale"], LH = ["id", "scale"];
function em() {
  return em = Object.assign ? Object.assign.bind() : function(e) {
    for (var t = 1; t < arguments.length; t++) {
      var r = arguments[t];
      for (var n in r) ({}).hasOwnProperty.call(r, n) && (e[n] = r[n]);
    }
    return e;
  }, em.apply(null, arguments);
}
function yk(e, t) {
  var r = Object.keys(e);
  if (Object.getOwnPropertySymbols) {
    var n = Object.getOwnPropertySymbols(e);
    t && (n = n.filter(function(a) {
      return Object.getOwnPropertyDescriptor(e, a).enumerable;
    })), r.push.apply(r, n);
  }
  return r;
}
function gk(e) {
  for (var t = 1; t < arguments.length; t++) {
    var r = arguments[t] != null ? arguments[t] : {};
    t % 2 ? yk(Object(r), !0).forEach(function(n) {
      zH(e, n, r[n]);
    }) : Object.getOwnPropertyDescriptors ? Object.defineProperties(e, Object.getOwnPropertyDescriptors(r)) : yk(Object(r)).forEach(function(n) {
      Object.defineProperty(e, n, Object.getOwnPropertyDescriptor(r, n));
    });
  }
  return e;
}
function zH(e, t, r) {
  return (t = FH(t)) in e ? Object.defineProperty(e, t, { value: r, enumerable: !0, configurable: !0, writable: !0 }) : e[t] = r, e;
}
function FH(e) {
  var t = BH(e, "string");
  return typeof t == "symbol" ? t : t + "";
}
function BH(e, t) {
  if (typeof e != "object" || !e) return e;
  var r = e[Symbol.toPrimitive];
  if (r !== void 0) {
    var n = r.call(e, t);
    if (typeof n != "object") return n;
    throw new TypeError("@@toPrimitive must return a primitive value.");
  }
  return (t === "string" ? String : Number)(e);
}
function tm(e, t) {
  if (e == null) return {};
  var r, n, a = WH(e, t);
  if (Object.getOwnPropertySymbols) {
    var l = Object.getOwnPropertySymbols(e);
    for (n = 0; n < l.length; n++) r = l[n], t.indexOf(r) === -1 && {}.propertyIsEnumerable.call(e, r) && (a[r] = e[r]);
  }
  return a;
}
function WH(e, t) {
  if (e == null) return {};
  var r = {};
  for (var n in e) if ({}.hasOwnProperty.call(e, n)) {
    if (t.indexOf(n) !== -1) continue;
    r[n] = e[n];
  }
  return r;
}
function UH(e) {
  var t = We(), r = x.useRef(null), n = Lm(), a = e.type, l = tm(e, $H), u = wd(n, "yAxis", a), s = x.useMemo(() => {
    if (u != null)
      return gk(gk({}, l), {}, {
        type: u
      });
  }, [u, l]);
  return x.useLayoutEffect(() => {
    s != null && (r.current === null ? t(SL(s)) : r.current !== s && t(kL({
      prev: r.current,
      next: s
    })), r.current = s);
  }, [s, t]), x.useLayoutEffect(() => () => {
    r.current && (t(AL(r.current)), r.current = null);
  }, [t]), null;
}
function KH(e) {
  var t = e.yAxisId, r = e.className, n = e.width, a = e.label, l = x.useRef(null), u = x.useRef(null), s = ce($m), f = Et(), d = We(), v = "yAxis", p = ce((P) => FO(P, t)), y = ce((P) => A4(P, t)), b = ce((P) => WO(P, v, t, f)), k = ce((P) => iO(P, t)), S = ce((P) => {
    var I;
    return !((I = P.chartData.chartData) !== null && I !== void 0 && I.length);
  }), w = x.useCallback(() => d(ew({
    id: t,
    width: Lo
  })), [d, t]), _ = x.useRef(w);
  if (_.current = w, x.useLayoutEffect(() => {
    S === !1 && n === "auto" && _.current();
  }, [S, n, w]), x.useLayoutEffect(() => {
    if (!(n !== "auto" || !p || Fd(a) || /* @__PURE__ */ x.isValidElement(a) || k == null)) {
      var P = l.current;
      if (P) {
        var I = P.getCalculatedWidth();
        Math.round(p.width) !== Math.round(I) && d(ew({
          id: t,
          width: I
        }));
      }
    }
  }, [
    // The dependency on cartesianAxisRef.current is not needed because useLayoutEffect will run after every render.
    // The ref will be populated by then.
    // To re-run this effect when ticks change, we can depend on the ticks array from the store.
    b,
    p,
    d,
    a,
    t,
    n,
    k
  ]), p == null || y == null || k == null)
    return null;
  e.dangerouslySetInnerHTML, e.ticks, e.scale;
  var O = tm(e, RH);
  k.id, k.scale;
  var E = tm(k, LH);
  return /* @__PURE__ */ x.createElement(ig, em({}, O, E, {
    ref: l,
    labelRef: u,
    x: y.x,
    y: y.y,
    tickTextProps: n === "auto" ? {
      width: void 0
    } : {
      width: n
    },
    width: p.width,
    height: p.height,
    className: Be("recharts-".concat(v, " ").concat(v), r),
    viewBox: s,
    ticks: b,
    axisType: v,
    axisId: t
  }));
}
var HH = {
  allowDataOverflow: yt.allowDataOverflow,
  allowDecimals: yt.allowDecimals,
  allowDuplicatedCategory: yt.allowDuplicatedCategory,
  angle: yt.angle,
  axisLine: ga.axisLine,
  hide: !1,
  includeHidden: yt.includeHidden,
  interval: yt.interval,
  label: !1,
  minTickGap: yt.minTickGap,
  mirror: yt.mirror,
  orientation: yt.orientation,
  padding: yt.padding,
  reversed: yt.reversed,
  scale: yt.scale,
  tick: yt.tick,
  tickCount: yt.tickCount,
  tickLine: ga.tickLine,
  tickSize: ga.tickSize,
  type: yt.type,
  niceTicks: yt.niceTicks,
  width: yt.width,
  yAxisId: 0
}, VH = (e) => {
  var t = fr(e, HH);
  return /* @__PURE__ */ x.createElement(x.Fragment, null, /* @__PURE__ */ x.createElement(UH, {
    interval: t.interval,
    id: t.yAxisId,
    scale: t.scale,
    type: t.type,
    domain: t.domain,
    allowDataOverflow: t.allowDataOverflow,
    dataKey: t.dataKey,
    allowDuplicatedCategory: t.allowDuplicatedCategory,
    allowDecimals: t.allowDecimals,
    tickCount: t.tickCount,
    padding: t.padding,
    includeHidden: t.includeHidden,
    reversed: t.reversed,
    ticks: t.ticks,
    width: t.width,
    orientation: t.orientation,
    mirror: t.mirror,
    hide: t.hide,
    unit: t.unit,
    name: t.name,
    angle: t.angle,
    minTickGap: t.minTickGap,
    tick: t.tick,
    tickFormatter: t.tickFormatter,
    niceTicks: t.niceTicks
  }), /* @__PURE__ */ x.createElement(KH, t));
}, Hd = /* @__PURE__ */ x.memo(VH, qC);
Hd.displayName = "YAxis";
var YH = (e, t) => t, cg = R([YH, Ee, Lu, ht, Ry, Xn, oB, dt], fB);
function GH(e) {
  return "getBBox" in e.currentTarget && typeof e.currentTarget.getBBox == "function";
}
function fg(e) {
  var t = e.currentTarget.getBoundingClientRect(), r, n;
  if (GH(e)) {
    var a = e.currentTarget.getBBox();
    r = a.width > 0 ? t.width / a.width : 1, n = a.height > 0 ? t.height / a.height : 1;
  } else {
    var l = e.currentTarget;
    r = l.offsetWidth > 0 ? t.width / l.offsetWidth : 1, n = l.offsetHeight > 0 ? t.height / l.offsetHeight : 1;
  }
  var u = (s, f) => ({
    /*
     * Here it's important to use:
     * - event.clientX and event.clientY to get the mouse position relative to the viewport, including scroll.
     * - pageX and pageY are not used because they are relative to the whole document, and ignore scroll.
     * - rect.left and rect.top are used to get the position of the chart relative to the viewport.
     * - offsetX and offsetY are not used because they are relative to the offset parent
     *  which may or may not be the same as the clientX and clientY, depending on the position of the chart in the DOM
     *  and surrounding element styles. CSS position: relative, absolute, fixed, will change the offset parent.
     * - scaleX and scaleY are necessary for when the chart element is scaled using CSS `transform: scale(N)`.
     */
    relativeX: Math.round((s - t.left) / r),
    relativeY: Math.round((f - t.top) / n)
  });
  return "touches" in e ? Array.from(e.touches).map((s) => u(s.clientX, s.clientY)) : u(e.clientX, e.clientY);
}
var XC = cr("mouseClick"), ZC = Du();
ZC.startListening({
  actionCreator: XC,
  effect: (e, t) => {
    var r = e.payload, n = cg(t.getState(), fg(r));
    (n == null ? void 0 : n.activeIndex) != null && t.dispatch(z4({
      activeIndex: n.activeIndex,
      activeDataKey: void 0,
      activeCoordinate: n.activeCoordinate
    }));
  }
});
var rm = cr("mouseMove"), dg = Du(), Ln = null, nn = null, zc = null;
dg.startListening({
  actionCreator: My,
  effect: () => {
    Ln !== null && (cancelAnimationFrame(Ln), Ln = null), nn !== null && (clearTimeout(nn), nn = null), zc = null;
  }
});
dg.startListening({
  actionCreator: rm,
  effect: (e, t) => {
    var r = e.payload, n = t.getState(), a = n.eventSettings, l = a.throttleDelay, u = a.throttledEvents, s = u === "all" || (u == null ? void 0 : u.includes("mousemove"));
    Ln !== null && (cancelAnimationFrame(Ln), Ln = null), nn !== null && (typeof l != "number" || !s) && (clearTimeout(nn), nn = null), zc = fg(r);
    var f = () => {
      var d = t.getState(), v = Yu(d, d.tooltip.settings.shared);
      if (!zc) {
        Ln = null, nn = null;
        return;
      }
      if (v === "axis") {
        var p = cg(d, zc);
        (p == null ? void 0 : p.activeIndex) != null ? t.dispatch(qO({
          activeIndex: p.activeIndex,
          activeDataKey: void 0,
          activeCoordinate: p.activeCoordinate
        })) : t.dispatch(My());
      }
      Ln = null, nn = null;
    };
    if (!s) {
      f();
      return;
    }
    l === "raf" ? Ln = requestAnimationFrame(f) : typeof l == "number" && nn === null && (nn = setTimeout(f, l));
  }
});
function qH(e, t) {
  return t instanceof HTMLElement ? "HTMLElement <".concat(t.tagName, ' class="').concat(t.className, '">') : t === window ? "global.window" : e === "children" && typeof t == "object" && t !== null ? "<<CHILDREN>>" : t;
}
var xk = {
  accessibilityLayer: !0,
  barCategoryGap: "10%",
  barGap: 4,
  barSize: void 0,
  className: void 0,
  maxBarSize: void 0,
  stackOffset: "none",
  syncId: void 0,
  syncMethod: "index",
  baseValue: void 0,
  reverseStackOrder: !1
}, QC = Ot({
  name: "rootProps",
  initialState: xk,
  reducers: {
    updateOptions: (e, t) => {
      var r;
      e.accessibilityLayer = t.payload.accessibilityLayer, e.barCategoryGap = t.payload.barCategoryGap, e.barGap = (r = t.payload.barGap) !== null && r !== void 0 ? r : xk.barGap, e.barSize = t.payload.barSize, e.maxBarSize = t.payload.maxBarSize, e.stackOffset = t.payload.stackOffset, e.syncId = t.payload.syncId, e.syncMethod = t.payload.syncMethod, e.className = t.payload.className, e.baseValue = t.payload.baseValue, e.reverseStackOrder = t.payload.reverseStackOrder;
    }
  }
}), XH = QC.reducer, ZH = QC.actions.updateOptions, QH = null, JH = {
  updatePolarOptions: (e, t) => e === null ? t.payload : (e.startAngle = t.payload.startAngle, e.endAngle = t.payload.endAngle, e.cx = t.payload.cx, e.cy = t.payload.cy, e.innerRadius = t.payload.innerRadius, e.outerRadius = t.payload.outerRadius, e)
}, JC = Ot({
  name: "polarOptions",
  initialState: QH,
  reducers: JH
}), pG = JC.actions.updatePolarOptions, eV = JC.reducer, eI = cr("keyDown"), tI = cr("focus"), rI = cr("blur"), Vd = Du(), so = null, ia = null, _c = null;
Vd.startListening({
  actionCreator: eI,
  effect: (e, t) => {
    _c = e.payload, so !== null && (cancelAnimationFrame(so), so = null);
    var r = t.getState(), n = r.eventSettings, a = n.throttleDelay, l = n.throttledEvents, u = l === "all" || l.includes("keydown");
    ia !== null && (typeof a != "number" || !u) && (clearTimeout(ia), ia = null);
    var s = () => {
      try {
        var f = t.getState(), d = f.rootProps.accessibilityLayer !== !1;
        if (!d)
          return;
        var v = f.tooltip.keyboardInteraction, p = _c;
        if (p !== "ArrowRight" && p !== "ArrowLeft" && p !== "Enter")
          return;
        var y = su(v, Oa(f), jo(f), To(f)), b = y == null ? -1 : Number(y), k = !Number.isFinite(b) || b < 0, S = Xn(f), w = Oa(f), _ = Yu(f, f.tooltip.settings.shared);
        if (p === "Enter") {
          if (k)
            return;
          var O = Ef(f, _, "hover", String(v.index));
          t.dispatch(Of({
            active: !v.active,
            activeIndex: v.index,
            activeCoordinate: O
          }));
          return;
        }
        var E = I4(f), P = E === "left-to-right" ? 1 : -1, I = p === "ArrowRight" ? 1 : -1, C;
        if (k) {
          var T = jo(f), $ = To(f), B = I * P, F = (le) => ({
            active: !1,
            index: String(le),
            dataKey: void 0,
            graphicalItemId: void 0,
            coordinate: void 0
          });
          if (C = -1, B > 0) {
            for (var q = 0; q < w.length; q++)
              if (su(F(q), w, T, $) != null) {
                C = q;
                break;
              }
          } else
            for (var W = w.length - 1; W >= 0; W--)
              if (su(F(W), w, T, $) != null) {
                C = W;
                break;
              }
          if (C < 0)
            return;
        } else {
          C = b + I * P;
          var Q = (S == null ? void 0 : S.length) || w.length;
          if (Q === 0 || C >= Q || C < 0)
            return;
        }
        var V = Ef(f, _, "hover", String(C));
        t.dispatch(Of({
          active: !0,
          activeIndex: C.toString(),
          activeCoordinate: V
        }));
      } finally {
        so = null, ia = null;
      }
    };
    if (!u) {
      s();
      return;
    }
    a === "raf" ? so = requestAnimationFrame(s) : typeof a == "number" && ia === null && (s(), _c = null, ia = setTimeout(() => {
      _c ? s() : (ia = null, so = null);
    }, a));
  }
});
Vd.startListening({
  actionCreator: tI,
  effect: (e, t) => {
    var r = t.getState(), n = r.rootProps.accessibilityLayer !== !1;
    if (n) {
      var a = r.tooltip.keyboardInteraction;
      if (!a.active && a.index == null) {
        var l = "0", u = Yu(r, r.tooltip.settings.shared), s = Ef(r, u, "hover", String(l));
        t.dispatch(Of({
          active: !0,
          activeIndex: l,
          activeCoordinate: s
        }));
      }
    }
  }
});
Vd.startListening({
  actionCreator: rI,
  effect: (e, t) => {
    var r = t.getState(), n = r.rootProps.accessibilityLayer !== !1;
    if (n) {
      var a = r.tooltip.keyboardInteraction;
      a.active && t.dispatch(Of({
        active: !1,
        activeIndex: a.index,
        activeCoordinate: a.coordinate
      }));
    }
  }
});
function nI(e) {
  e.persist();
  var t = e.currentTarget;
  return new Proxy(e, {
    get: (r, n) => {
      if (n === "currentTarget")
        return t;
      var a = Reflect.get(r, n);
      return typeof a == "function" ? a.bind(r) : a;
    }
  });
}
var Sr = cr("externalEvent"), iI = Du(), Pc = /* @__PURE__ */ new Map(), ru = /* @__PURE__ */ new Map(), bp = /* @__PURE__ */ new Map();
iI.startListening({
  actionCreator: Sr,
  effect: (e, t) => {
    var r = e.payload, n = r.handler, a = r.reactEvent;
    if (n != null) {
      var l = a.type, u = nI(a);
      bp.set(l, {
        handler: n,
        reactEvent: u
      });
      var s = Pc.get(l);
      s !== void 0 && (cancelAnimationFrame(s), Pc.delete(l));
      var f = t.getState(), d = f.eventSettings, v = d.throttleDelay, p = d.throttledEvents, y = p, b = y === "all" || (y == null ? void 0 : y.includes(l)), k = ru.get(l);
      k !== void 0 && (typeof v != "number" || !b) && (clearTimeout(k), ru.delete(l));
      var S = () => {
        var O = bp.get(l);
        try {
          if (!O)
            return;
          var E = O.handler, P = O.reactEvent, I = t.getState(), C = {
            activeCoordinate: q5(I),
            activeDataKey: aE(I),
            activeIndex: Ti(I),
            activeLabel: iE(I),
            activeTooltipIndex: Ti(I),
            isTooltipActive: X5(I)
          };
          E && E(C, P);
        } finally {
          Pc.delete(l), ru.delete(l), bp.delete(l);
        }
      };
      if (!b) {
        S();
        return;
      }
      if (v === "raf") {
        var w = requestAnimationFrame(S);
        Pc.set(l, w);
      } else if (typeof v == "number") {
        if (!ru.has(l)) {
          S();
          var _ = setTimeout(S, v);
          ru.set(l, _);
        }
      } else
        S();
    }
  }
});
var tV = R([Xo], (e) => e.tooltipItemPayloads), rV = R([tV, (e, t) => t, (e, t, r) => r], (e, t, r) => {
  if (t != null) {
    var n = e.find((l) => l.settings.graphicalItemId === r);
    if (n != null) {
      var a = n.getPosition;
      if (a != null)
        return a(t);
    }
  }
}), aI = cr("touchMove"), oI = Du(), co = null, aa = null, bk = null, nu = null;
oI.startListening({
  actionCreator: aI,
  effect: (e, t) => {
    var r = e.payload;
    if (!(r.touches == null || r.touches.length === 0)) {
      nu = nI(r);
      var n = t.getState(), a = n.eventSettings, l = a.throttleDelay, u = a.throttledEvents, s = u === "all" || u.includes("touchmove");
      co !== null && (cancelAnimationFrame(co), co = null), aa !== null && (typeof l != "number" || !s) && (clearTimeout(aa), aa = null), bk = Array.from(r.touches).map((d) => fg({
        clientX: d.clientX,
        clientY: d.clientY,
        currentTarget: r.currentTarget
      }));
      var f = () => {
        try {
          if (nu == null)
            return;
          var d = t.getState(), v = Yu(d, d.tooltip.settings.shared);
          if (v === "axis") {
            var p, y = (p = bk) === null || p === void 0 ? void 0 : p[0];
            if (y == null)
              return;
            var b = cg(d, y);
            (b == null ? void 0 : b.activeIndex) != null && t.dispatch(qO({
              activeIndex: b.activeIndex,
              activeDataKey: void 0,
              activeCoordinate: b.activeCoordinate
            }));
          } else if (v === "item") {
            var k, S = nu.touches[0];
            if (document.elementFromPoint == null || S == null)
              return;
            var w = document.elementFromPoint(S.clientX, S.clientY);
            if (!w || !w.getAttribute)
              return;
            var _ = w.getAttribute(MN), O = (k = w.getAttribute(DN)) !== null && k !== void 0 ? k : void 0, E = Ta(d).find((C) => C.id === O);
            if (_ == null || E == null || O == null)
              return;
            var P = E.dataKey, I = rV(d, _, O);
            t.dispatch(GO({
              activeDataKey: P,
              activeIndex: _,
              activeCoordinate: I,
              activeGraphicalItemId: O
            }));
          }
        } finally {
          co = null, aa = null;
        }
      };
      if (!s) {
        f();
        return;
      }
      l === "raf" ? co = requestAnimationFrame(f) : typeof l == "number" && aa === null && (f(), nu = null, aa = setTimeout(() => {
        nu ? f() : (aa = null, co = null);
      }, l));
    }
  }
});
var lI = {
  throttleDelay: "raf",
  throttledEvents: ["mousemove", "touchmove", "pointermove", "scroll", "wheel"]
}, uI = Ot({
  name: "eventSettings",
  initialState: lI,
  reducers: {
    setEventSettings: (e, t) => {
      t.payload.throttleDelay != null && (e.throttleDelay = t.payload.throttleDelay), t.payload.throttledEvents != null && (e.throttledEvents = De(t.payload.throttledEvents));
    }
  }
}), nV = uI.actions.setEventSettings, iV = uI.reducer, aV = {
  x: un,
  y: un
}, sI = Ot({
  name: "zoom",
  initialState: aV,
  reducers: {
    /**
     * Replaces the viewport of a single dimension. The incoming viewport is normalized so
     * callers never have to worry about producing an out-of-range or inverted window.
     */
    setAxisViewport(e, t) {
      var r = t.payload, n = r.dimension, a = r.viewport, l = uu(a);
      Yl(e[n], l) || (e[n] = l);
    },
    /**
     * Replaces both viewports at once, e.g. when restoring a saved zoom or syncing from a brush.
     */
    setZoom(e, t) {
      var r = uu(t.payload.x), n = uu(t.payload.y);
      Yl(e.x, r) || (e.x = r), Yl(e.y, n) || (e.y = n);
    },
    /**
     * Resets the chart back to the fully zoomed-out state.
     */
    resetZoom(e) {
      Yl(e.x, un) || (e.x = un), Yl(e.y, un) || (e.y = un);
    }
  }
}), hg = sI.actions;
hg.setAxisViewport;
hg.setZoom;
hg.resetZoom;
var oV = sI.reducer, lV = {
  limits: null,
  axis: null
}, cI = Ot({
  name: "zoomSettings",
  initialState: lV,
  reducers: {
    setZoomLimits(e, t) {
      var r, n, a = t.payload;
      ((r = e.limits) === null || r === void 0 ? void 0 : r.minZoom) === (a == null ? void 0 : a.minZoom) && ((n = e.limits) === null || n === void 0 ? void 0 : n.maxZoom) === (a == null ? void 0 : a.maxZoom) || (e.limits = a);
    },
    setZoomAxis(e, t) {
      e.axis = t.payload;
    }
  }
}), fI = cI.actions;
fI.setZoomAxis;
fI.setZoomLimits;
var uV = cI.reducer, sV = FA({
  brush: JU,
  cartesianAxis: _L,
  chartData: XR,
  errorBars: b9,
  eventSettings: iV,
  graphicalItems: jW,
  layout: uN,
  legend: g$,
  options: LB,
  polarAxis: X6,
  polarOptions: eV,
  referenceElements: sK,
  renderedTicks: JK,
  rootProps: XH,
  tooltip: F4,
  zIndex: MB,
  zoom: oV,
  zoomSettings: uV
});
function cV(e) {
  if (typeof window < "u" && window.requestAnimationFrame) {
    window.requestAnimationFrame(e);
    return;
  }
  setTimeout(e, 10);
}
var fV = function(t) {
  var r = arguments.length > 1 && arguments[1] !== void 0 ? arguments[1] : "Chart";
  return $D({
    reducer: sV,
    // redux-toolkit v1 types are unhappy with the preloadedState type. Remove the `as any` when bumping to v2
    preloadedState: t,
    // @ts-expect-error redux-toolkit v1 types are unhappy with the middleware array. Remove this comment when bumping to v2
    middleware: (n) => {
      var a;
      return n({
        serializableCheck: !1,
        immutableCheck: !["commonjs", "es6", "production"].includes((a = "es6") !== null && a !== void 0 ? a : "")
      }).concat([ZC.middleware, dg.middleware, Vd.middleware, iI.middleware, oI.middleware]);
    },
    /*
     * I can't find out how to satisfy typescript here.
     * We return `EnhancerArray<[StoreEnhancer<{}, {}>, StoreEnhancer]>` from this function,
     * but the types say we should return `EnhancerArray<StoreEnhancer<{}, {}>`.
     * Looks like it's badly inferred generics, but it won't allow me to provide the correct type manually either.
     * So let's just ignore the error for now.
     */
    // @ts-expect-error mismatched generics
    enhancers: (n) => {
      var a = n;
      return typeof n == "function" && (a = n()), a.concat(t_({
        type: "callback",
        queueNotification: cV
      }));
    },
    devTools: {
      serialize: {
        replacer: qH
      },
      name: "recharts-".concat(r)
    }
  });
};
function dV(e) {
  var t = e.preloadedState, r = e.children, n = e.reduxStoreName, a = Et(), l = x.useRef(null);
  if (a)
    return r;
  l.current == null && (l.current = fV(t, n));
  var u = Pm;
  return /* @__PURE__ */ x.createElement(M$, {
    context: u,
    store: l.current
  }, r);
}
function hV(e) {
  var t = e.layout, r = e.margin, n = We(), a = Et();
  return x.useEffect(() => {
    a || (n(aN(t)), n(p_(r)));
  }, [n, a, t, r]), null;
}
var vV = /* @__PURE__ */ x.memo(hV, Ca);
function pV(e) {
  var t = We();
  return x.useEffect(() => {
    t(ZH(e));
  }, [t, e]), null;
}
var mV = (e) => {
  var t = We();
  return x.useEffect(() => {
    t(nV(e));
  }, [t, e]), null;
}, yV = /* @__PURE__ */ x.memo(mV, Ca);
function wk(e) {
  var t = e.zIndex, r = e.isPanorama, n = x.useRef(null), a = We();
  return x.useLayoutEffect(() => (n.current && a(jB({
    zIndex: t,
    element: n.current,
    isPanorama: r
  })), () => {
    a(TB({
      zIndex: t,
      isPanorama: r
    }));
  }), [a, t, r]), /* @__PURE__ */ x.createElement("g", {
    ref: n,
    className: "recharts-zIndex-layer_".concat(t)
  });
}
function Sk(e) {
  var t = e.children, r = e.isPanorama, n = ce(SB);
  if (!n || n.length === 0)
    return t;
  var a = n.filter((u) => u < 0), l = n.filter((u) => u > 0);
  return /* @__PURE__ */ x.createElement(x.Fragment, null, a.map((u) => /* @__PURE__ */ x.createElement(wk, {
    key: u,
    zIndex: u,
    isPanorama: r
  })), t, l.map((u) => /* @__PURE__ */ x.createElement(wk, {
    key: u,
    zIndex: u,
    isPanorama: r
  })));
}
var gV = ["children"];
function xV(e, t) {
  if (e == null) return {};
  var r, n, a = bV(e, t);
  if (Object.getOwnPropertySymbols) {
    var l = Object.getOwnPropertySymbols(e);
    for (n = 0; n < l.length; n++) r = l[n], t.indexOf(r) === -1 && {}.propertyIsEnumerable.call(e, r) && (a[r] = e[r]);
  }
  return a;
}
function bV(e, t) {
  if (e == null) return {};
  var r = {};
  for (var n in e) if ({}.hasOwnProperty.call(e, n)) {
    if (t.indexOf(n) !== -1) continue;
    r[n] = e[n];
  }
  return r;
}
function Wf() {
  return Wf = Object.assign ? Object.assign.bind() : function(e) {
    for (var t = 1; t < arguments.length; t++) {
      var r = arguments[t];
      for (var n in r) ({}).hasOwnProperty.call(r, n) && (e[n] = r[n]);
    }
    return e;
  }, Wf.apply(null, arguments);
}
var wV = {
  width: "100%",
  height: "100%",
  /*
   * display: block is necessary here because the default for an SVG is display: inline,
   * which in some browsers (Chrome) adds a little bit of extra space above and below the SVG
   * to make space for the descender of letters like "g" and "y". This throws off the height calculation
   * and causes the container to grow indefinitely on each render with responsive=true.
   * Display: block removes that extra space.
   *
   * Interestingly, Firefox does not have this problem, but it doesn't hurt to add the style anyway.
   */
  display: "block"
}, SV = /* @__PURE__ */ x.forwardRef((e, t) => {
  var r = v$(), n = p$(), a = V$();
  if (!Oi(r) || !Oi(n))
    return null;
  var l = e.children, u = e.otherAttributes, s = e.title, f = e.desc, d, v;
  return u != null && (typeof u.tabIndex == "number" ? d = u.tabIndex : d = a ? 0 : void 0, typeof u.role == "string" ? v = u.role : v = a ? "application" : void 0), /* @__PURE__ */ x.createElement(Fk, Wf({}, u, {
    title: s,
    desc: f,
    role: v,
    tabIndex: d,
    width: r,
    height: n,
    style: wV,
    ref: t
  }), l);
}), kV = (e) => {
  var t = e.children, r = ce(pd);
  if (!r)
    return null;
  var n = r.width, a = r.height, l = r.y, u = r.x;
  return /* @__PURE__ */ x.createElement(Fk, {
    width: n,
    height: a,
    x: u,
    y: l
  }, t);
}, kk = /* @__PURE__ */ x.forwardRef((e, t) => {
  var r = e.children, n = xV(e, gV), a = Et();
  return a ? /* @__PURE__ */ x.createElement(kV, null, /* @__PURE__ */ x.createElement(Sk, {
    isPanorama: !0
  }, r)) : /* @__PURE__ */ x.createElement(SV, Wf({
    ref: t
  }, n), /* @__PURE__ */ x.createElement(Sk, {
    isPanorama: !1
  }, r));
});
function AV(e, t) {
  return EV(e) || OV(e, t) || PV(e, t) || _V();
}
function _V() {
  throw new TypeError(`Invalid attempt to destructure non-iterable instance.
In order to be iterable, non-array objects must have a [Symbol.iterator]() method.`);
}
function PV(e, t) {
  if (e) {
    if (typeof e == "string") return Ak(e, t);
    var r = {}.toString.call(e).slice(8, -1);
    return r === "Object" && e.constructor && (r = e.constructor.name), r === "Map" || r === "Set" ? Array.from(e) : r === "Arguments" || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(r) ? Ak(e, t) : void 0;
  }
}
function Ak(e, t) {
  (t == null || t > e.length) && (t = e.length);
  for (var r = 0, n = Array(t); r < t; r++) n[r] = e[r];
  return n;
}
function OV(e, t) {
  var r = e == null ? null : typeof Symbol < "u" && e[Symbol.iterator] || e["@@iterator"];
  if (r != null) {
    var n, a, l, u, s = [], f = !0, d = !1;
    try {
      if (l = (r = r.call(e)).next, t !== 0) for (; !(f = (n = l.call(r)).done) && (s.push(n.value), s.length !== t); f = !0) ;
    } catch (v) {
      d = !0, a = v;
    } finally {
      try {
        if (!f && r.return != null && (u = r.return(), Object(u) !== u)) return;
      } finally {
        if (d) throw a;
      }
    }
    return s;
  }
}
function EV(e) {
  if (Array.isArray(e)) return e;
}
function CV() {
  var e = We(), t = x.useState(null), r = AV(t, 2), n = r[0], a = r[1], l = ce(TN);
  return x.useEffect(() => {
    if (n != null) {
      var u = n.getBoundingClientRect(), s = u.width / n.offsetWidth;
      Ae(s) && s !== l && e(lN(s));
    }
  }, [n, e, l]), a;
}
function _k(e, t) {
  var r = Object.keys(e);
  if (Object.getOwnPropertySymbols) {
    var n = Object.getOwnPropertySymbols(e);
    t && (n = n.filter(function(a) {
      return Object.getOwnPropertyDescriptor(e, a).enumerable;
    })), r.push.apply(r, n);
  }
  return r;
}
function Oc(e) {
  for (var t = 1; t < arguments.length; t++) {
    var r = arguments[t] != null ? arguments[t] : {};
    t % 2 ? _k(Object(r), !0).forEach(function(n) {
      IV(e, n, r[n]);
    }) : Object.getOwnPropertyDescriptors ? Object.defineProperties(e, Object.getOwnPropertyDescriptors(r)) : _k(Object(r)).forEach(function(n) {
      Object.defineProperty(e, n, Object.getOwnPropertyDescriptor(r, n));
    });
  }
  return e;
}
function IV(e, t, r) {
  return (t = jV(t)) in e ? Object.defineProperty(e, t, { value: r, enumerable: !0, configurable: !0, writable: !0 }) : e[t] = r, e;
}
function jV(e) {
  var t = TV(e, "string");
  return typeof t == "symbol" ? t : t + "";
}
function TV(e, t) {
  if (typeof e != "object" || !e) return e;
  var r = e[Symbol.toPrimitive];
  if (r !== void 0) {
    var n = r.call(e, t);
    if (typeof n != "object") return n;
    throw new TypeError("@@toPrimitive must return a primitive value.");
  }
  return (t === "string" ? String : Number)(e);
}
function Ai() {
  return Ai = Object.assign ? Object.assign.bind() : function(e) {
    for (var t = 1; t < arguments.length; t++) {
      var r = arguments[t];
      for (var n in r) ({}).hasOwnProperty.call(r, n) && (e[n] = r[n]);
    }
    return e;
  }, Ai.apply(null, arguments);
}
function Uf(e, t) {
  return $V(e) || NV(e, t) || DV(e, t) || MV();
}
function MV() {
  throw new TypeError(`Invalid attempt to destructure non-iterable instance.
In order to be iterable, non-array objects must have a [Symbol.iterator]() method.`);
}
function DV(e, t) {
  if (e) {
    if (typeof e == "string") return Pk(e, t);
    var r = {}.toString.call(e).slice(8, -1);
    return r === "Object" && e.constructor && (r = e.constructor.name), r === "Map" || r === "Set" ? Array.from(e) : r === "Arguments" || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(r) ? Pk(e, t) : void 0;
  }
}
function Pk(e, t) {
  (t == null || t > e.length) && (t = e.length);
  for (var r = 0, n = Array(t); r < t; r++) n[r] = e[r];
  return n;
}
function NV(e, t) {
  var r = e == null ? null : typeof Symbol < "u" && e[Symbol.iterator] || e["@@iterator"];
  if (r != null) {
    var n, a, l, u, s = [], f = !0, d = !1;
    try {
      if (l = (r = r.call(e)).next, t !== 0) for (; !(f = (n = l.call(r)).done) && (s.push(n.value), s.length !== t); f = !0) ;
    } catch (v) {
      d = !0, a = v;
    } finally {
      try {
        if (!f && r.return != null && (u = r.return(), Object(u) !== u)) return;
      } finally {
        if (d) throw a;
      }
    }
    return s;
  }
}
function $V(e) {
  if (Array.isArray(e)) return e;
}
var RV = () => (qB(), null);
function Kf(e) {
  if (typeof e == "number")
    return e;
  if (typeof e == "string") {
    var t = parseFloat(e);
    if (!Number.isNaN(t))
      return t;
  }
  return 0;
}
var LV = /* @__PURE__ */ x.forwardRef((e, t) => {
  var r, n, a = x.useRef(null), l = x.useState({
    containerWidth: Kf((r = e.style) === null || r === void 0 ? void 0 : r.width),
    containerHeight: Kf((n = e.style) === null || n === void 0 ? void 0 : n.height)
  }), u = Uf(l, 2), s = u[0], f = u[1], d = x.useCallback((p, y) => {
    f((b) => {
      var k = Math.round(p), S = Math.round(y);
      return b.containerWidth === k && b.containerHeight === S ? b : {
        containerWidth: k,
        containerHeight: S
      };
    });
  }, []), v = x.useCallback((p) => {
    if (typeof t == "function" && t(p), a.current != null && (a.current.disconnect(), a.current = null), p != null && typeof ResizeObserver < "u") {
      var y = p.getBoundingClientRect(), b = y.width, k = y.height;
      d(b, k);
      var S = (_) => {
        var O = _[0];
        if (O != null) {
          var E = O.contentRect, P = E.width, I = E.height;
          d(P, I);
        }
      }, w = new ResizeObserver(S);
      w.observe(p), a.current = w;
    }
  }, [t, d]);
  return x.useEffect(() => () => {
    var p = a.current;
    p != null && p.disconnect();
  }, [d]), /* @__PURE__ */ x.createElement(x.Fragment, null, /* @__PURE__ */ x.createElement(Nu, {
    width: s.containerWidth,
    height: s.containerHeight
  }), /* @__PURE__ */ x.createElement("div", Ai({
    ref: v
  }, e)));
}), zV = /* @__PURE__ */ x.forwardRef((e, t) => {
  var r = e.width, n = e.height, a = x.useState({
    containerWidth: Kf(r),
    containerHeight: Kf(n)
  }), l = Uf(a, 2), u = l[0], s = l[1], f = x.useCallback((v, p) => {
    s((y) => {
      var b = Math.round(v), k = Math.round(p);
      return y.containerWidth === b && y.containerHeight === k ? y : {
        containerWidth: b,
        containerHeight: k
      };
    });
  }, []), d = x.useCallback((v) => {
    if (typeof t == "function" && t(v), v != null) {
      var p = v.getBoundingClientRect(), y = p.width, b = p.height;
      f(y, b);
    }
  }, [t, f]);
  return /* @__PURE__ */ x.createElement(x.Fragment, null, /* @__PURE__ */ x.createElement(Nu, {
    width: u.containerWidth,
    height: u.containerHeight
  }), /* @__PURE__ */ x.createElement("div", Ai({
    ref: d
  }, e)));
});
function FV(e) {
  return e instanceof Element && e.matches("svg.recharts-surface");
}
var BV = /* @__PURE__ */ x.forwardRef((e, t) => {
  var r = e.width, n = e.height;
  return /* @__PURE__ */ x.createElement(x.Fragment, null, /* @__PURE__ */ x.createElement(Nu, {
    width: r,
    height: n
  }), /* @__PURE__ */ x.createElement("div", Ai({
    ref: t
  }, e)));
}), WV = /* @__PURE__ */ x.forwardRef((e, t) => {
  var r = e.width, n = e.height;
  return typeof r == "string" || typeof n == "string" ? /* @__PURE__ */ x.createElement(zV, Ai({}, e, {
    ref: t
  })) : typeof r == "number" && typeof n == "number" ? /* @__PURE__ */ x.createElement(BV, Ai({}, e, {
    width: r,
    height: n,
    ref: t
  })) : /* @__PURE__ */ x.createElement(x.Fragment, null, /* @__PURE__ */ x.createElement(Nu, {
    width: r,
    height: n
  }), /* @__PURE__ */ x.createElement("div", Ai({
    ref: t
  }, e)));
});
function UV(e) {
  return e ? LV : WV;
}
var KV = /* @__PURE__ */ x.forwardRef((e, t) => {
  var r, n, a, l, u = e.children, s = e.className, f = e.height, d = e.onClick, v = e.onContextMenu, p = e.onDoubleClick, y = e.onMouseDown, b = e.onMouseEnter, k = e.onMouseLeave, S = e.onMouseMove, w = e.onMouseUp, _ = e.onTouchEnd, O = e.onTouchMove, E = e.onTouchStart, P = e.style, I = e.width, C = e.responsive, T = e.dispatchTouchEvents, $ = T === void 0 ? !0 : T, B = x.useRef(null), F = We(), q = ce((Se) => Se.rootProps.accessibilityLayer !== !1), W = x.useState(null), Q = Uf(W, 2), V = Q[0], le = Q[1], se = x.useState(null), oe = Uf(se, 2), H = oe[0], re = oe[1], G = CV(), M = Er(), K = Rm(), ae = (K == null ? void 0 : K.width) > 0 ? K.width : I, ie = (K == null ? void 0 : K.height) > 0 ? K.height : f, ve = x.useCallback((Se) => {
    G(Se), typeof t == "function" && t(Se), Se != null && (le(Se), re(Se), B.current = Se);
  }, [G, t, le, re]), xe = x.useCallback((Se) => {
    F(XC(Se)), F(Sr({
      handler: d,
      reactEvent: Se
    }));
  }, [F, d]), ke = x.useCallback((Se) => {
    F(rm(Se)), F(Sr({
      handler: b,
      reactEvent: Se
    }));
  }, [F, b]), Pe = x.useCallback((Se) => {
    F(My()), F(Sr({
      handler: k,
      reactEvent: Se
    }));
  }, [F, k]), Y = x.useCallback((Se) => {
    F(rm(Se)), F(Sr({
      handler: S,
      reactEvent: Se
    }));
  }, [F, S]), pe = x.useCallback(() => {
    F(tI());
  }, [F]), Oe = x.useCallback(() => {
    F(rI());
  }, [F]), J = x.useCallback((Se) => {
    q && FV(Se.target) && (Se.key === "ArrowLeft" || Se.key === "ArrowRight" || Se.key === "Enter") && Se.preventDefault(), F(eI(Se.key));
  }, [F, q]), Fe = x.useCallback((Se) => {
    F(Sr({
      handler: v,
      reactEvent: Se
    }));
  }, [F, v]), Ie = x.useCallback((Se) => {
    F(Sr({
      handler: p,
      reactEvent: Se
    }));
  }, [F, p]), rt = x.useCallback((Se) => {
    F(Sr({
      handler: y,
      reactEvent: Se
    }));
  }, [F, y]), Ge = x.useCallback((Se) => {
    F(Sr({
      handler: w,
      reactEvent: Se
    }));
  }, [F, w]), Ke = x.useCallback((Se) => {
    F(Sr({
      handler: E,
      reactEvent: Se
    }));
  }, [F, E]), _n = x.useCallback((Se) => {
    $ && F(aI(Se)), F(Sr({
      handler: O,
      reactEvent: Se
    }));
  }, [F, $, O]), Li = x.useCallback((Se) => {
    F(Sr({
      handler: _,
      reactEvent: Se
    }));
  }, [F, _]), dr = UV(C);
  return /* @__PURE__ */ x.createElement(dE.Provider, {
    value: V
  }, /* @__PURE__ */ x.createElement(uT.Provider, {
    value: H
  }, /* @__PURE__ */ x.createElement(dr, {
    width: (r = ae ?? (P == null ? void 0 : P.width)) !== null && r !== void 0 ? r : M == null || (n = M.chart) === null || n === void 0 ? void 0 : n.width,
    height: (a = ie ?? (P == null ? void 0 : P.height)) !== null && a !== void 0 ? a : M == null || (l = M.chart) === null || l === void 0 ? void 0 : l.height,
    className: Be("recharts-wrapper", s),
    style: Oc(Oc(Oc(Oc({
      position: "relative",
      cursor: "default"
    }, M == null ? void 0 : M.chart), ae == null ? {} : {
      width: ae
    }), ie == null ? {} : {
      height: ie
    }), P),
    onClick: xe,
    onContextMenu: Fe,
    onDoubleClick: Ie,
    onFocus: pe,
    onBlur: Oe,
    onKeyDown: J,
    onMouseDown: rt,
    onMouseEnter: ke,
    onMouseLeave: Pe,
    onMouseMove: Y,
    onMouseUp: Ge,
    onTouchEnd: Li,
    onTouchMove: _n,
    onTouchStart: Ke,
    ref: ve
  }, /* @__PURE__ */ x.createElement(RV, null), u)));
}), HV = ["width", "height", "responsive", "children", "className", "style", "compact", "title", "desc"];
function VV(e, t) {
  if (e == null) return {};
  var r, n, a = YV(e, t);
  if (Object.getOwnPropertySymbols) {
    var l = Object.getOwnPropertySymbols(e);
    for (n = 0; n < l.length; n++) r = l[n], t.indexOf(r) === -1 && {}.propertyIsEnumerable.call(e, r) && (a[r] = e[r]);
  }
  return a;
}
function YV(e, t) {
  if (e == null) return {};
  var r = {};
  for (var n in e) if ({}.hasOwnProperty.call(e, n)) {
    if (t.indexOf(n) !== -1) continue;
    r[n] = e[n];
  }
  return r;
}
var GV = /* @__PURE__ */ x.forwardRef((e, t) => {
  var r = e.width, n = e.height, a = e.responsive, l = e.children, u = e.className, s = e.style, f = e.compact, d = e.title, v = e.desc, p = VV(e, HV), y = _r(p);
  return f ? /* @__PURE__ */ x.createElement(x.Fragment, null, /* @__PURE__ */ x.createElement(Nu, {
    width: r,
    height: n
  }), /* @__PURE__ */ x.createElement(kk, {
    otherAttributes: y,
    title: d,
    desc: v
  }, l)) : /* @__PURE__ */ x.createElement(KV, {
    className: u,
    style: s,
    width: r,
    height: n,
    responsive: a ?? !1,
    onClick: e.onClick,
    onMouseLeave: e.onMouseLeave,
    onMouseEnter: e.onMouseEnter,
    onMouseMove: e.onMouseMove,
    onMouseDown: e.onMouseDown,
    onMouseUp: e.onMouseUp,
    onContextMenu: e.onContextMenu,
    onDoubleClick: e.onDoubleClick,
    onTouchStart: e.onTouchStart,
    onTouchMove: e.onTouchMove,
    onTouchEnd: e.onTouchEnd
  }, /* @__PURE__ */ x.createElement(kk, {
    otherAttributes: y,
    title: d,
    desc: v,
    ref: t
  }, /* @__PURE__ */ x.createElement(bB, null, l)));
});
function nm() {
  return nm = Object.assign ? Object.assign.bind() : function(e) {
    for (var t = 1; t < arguments.length; t++) {
      var r = arguments[t];
      for (var n in r) ({}).hasOwnProperty.call(r, n) && (e[n] = r[n]);
    }
    return e;
  }, nm.apply(null, arguments);
}
function Ok(e, t) {
  var r = Object.keys(e);
  if (Object.getOwnPropertySymbols) {
    var n = Object.getOwnPropertySymbols(e);
    t && (n = n.filter(function(a) {
      return Object.getOwnPropertyDescriptor(e, a).enumerable;
    })), r.push.apply(r, n);
  }
  return r;
}
function qV(e) {
  for (var t = 1; t < arguments.length; t++) {
    var r = arguments[t] != null ? arguments[t] : {};
    t % 2 ? Ok(Object(r), !0).forEach(function(n) {
      XV(e, n, r[n]);
    }) : Object.getOwnPropertyDescriptors ? Object.defineProperties(e, Object.getOwnPropertyDescriptors(r)) : Ok(Object(r)).forEach(function(n) {
      Object.defineProperty(e, n, Object.getOwnPropertyDescriptor(r, n));
    });
  }
  return e;
}
function XV(e, t, r) {
  return (t = ZV(t)) in e ? Object.defineProperty(e, t, { value: r, enumerable: !0, configurable: !0, writable: !0 }) : e[t] = r, e;
}
function ZV(e) {
  var t = QV(e, "string");
  return typeof t == "symbol" ? t : t + "";
}
function QV(e, t) {
  if (typeof e != "object" || !e) return e;
  var r = e[Symbol.toPrimitive];
  if (r !== void 0) {
    var n = r.call(e, t);
    if (typeof n != "object") return n;
    throw new TypeError("@@toPrimitive must return a primitive value.");
  }
  return (t === "string" ? String : Number)(e);
}
var JV = {
  top: 5,
  right: 5,
  bottom: 5,
  left: 5
}, eY = qV({
  accessibilityLayer: !0,
  barCategoryGap: "10%",
  barGap: 4,
  layout: "horizontal",
  margin: JV,
  responsive: !1,
  reverseStackOrder: !1,
  stackOffset: "none",
  syncMethod: "index"
}, lI), dI = /* @__PURE__ */ x.forwardRef(function(t, r) {
  var n, a = fr(t.categoricalChartProps, eY), l = t.chartName, u = t.defaultTooltipEventType, s = t.validateTooltipEventTypes, f = t.tooltipPayloadSearcher, d = t.categoricalChartProps, v = {
    chartName: l,
    defaultTooltipEventType: u,
    validateTooltipEventTypes: s,
    tooltipPayloadSearcher: f,
    eventEmitter: void 0
  };
  return /* @__PURE__ */ x.createElement(dV, {
    preloadedState: {
      options: v
    },
    reduxStoreName: (n = d.id) !== null && n !== void 0 ? n : l
  }, /* @__PURE__ */ x.createElement(QU, {
    chartData: d.data
  }), /* @__PURE__ */ x.createElement(vV, {
    layout: a.layout,
    margin: a.margin
  }), /* @__PURE__ */ x.createElement(yV, {
    throttleDelay: a.throttleDelay,
    throttledEvents: a.throttledEvents
  }), /* @__PURE__ */ x.createElement(pV, {
    baseValue: a.baseValue,
    accessibilityLayer: a.accessibilityLayer,
    barCategoryGap: a.barCategoryGap,
    maxBarSize: a.maxBarSize,
    stackOffset: a.stackOffset,
    barGap: a.barGap,
    barSize: a.barSize,
    syncId: a.syncId,
    syncMethod: a.syncMethod,
    className: a.className,
    reverseStackOrder: a.reverseStackOrder
  }), /* @__PURE__ */ x.createElement(GV, nm({}, a, {
    ref: r
  })));
}), tY = ["axis", "item"], rY = /* @__PURE__ */ x.forwardRef((e, t) => /* @__PURE__ */ x.createElement(dI, {
  chartName: "BarChart",
  defaultTooltipEventType: "axis",
  validateTooltipEventTypes: tY,
  tooltipPayloadSearcher: hE,
  categoricalChartProps: e,
  ref: t
})), nY = ["axis"], hI = /* @__PURE__ */ x.forwardRef((e, t) => /* @__PURE__ */ x.createElement(dI, {
  chartName: "AreaChart",
  defaultTooltipEventType: "axis",
  validateTooltipEventTypes: nY,
  tooltipPayloadSearcher: hE,
  categoricalChartProps: e,
  ref: t
}));
const vI = { useGrouping: "min2" }, pI = new Intl.NumberFormat("ru-RU", {
  maximumFractionDigits: 2,
  ...vI
}), iY = new Intl.NumberFormat("ru-RU", {
  maximumFractionDigits: 2,
  signDisplay: "exceptZero",
  ...vI
}), aY = new Intl.NumberFormat("ru-RU", {
  notation: "compact",
  maximumFractionDigits: 1
});
function oY(e) {
  return pI.format(e);
}
function lY(e) {
  return iY.format(e);
}
function mG(e) {
  return typeof e != "number" || !Number.isFinite(e) ? e == null ? "" : String(e) : Math.abs(e) >= 1e6 ? aY.format(e) : pI.format(e);
}
function Ek(e, t) {
  return t ? t.startsWith("%") ? e + t : e + " " + t : e;
}
const uY = {
  light: {
    text: "#13181BF5",
    secondary: "#485056B0",
    tertiary: "#707C847A",
    card: "#FFFFFF",
    solidCard: "#FFFFFF",
    track: "#ADB9C238",
    positive: "#108E26",
    negative: "#E31227",
    warning: "#FA5F05"
  },
  dark: {
    text: "#F2F5F8F5",
    secondary: "#D5DFE69E",
    tertiary: "#D5DFE64D",
    card: "#FFFFFF0F",
    solidCard: "#060A0C",
    track: "#D5DFE624",
    positive: "#24B23E",
    negative: "#FF3D51",
    warning: "#FF7024"
  }
};
function sY(e) {
  const t = uY[e];
  return {
    text: `var(--text-primary, ${t.text})`,
    secondary: `var(--text-secondary, ${t.secondary})`,
    tertiary: `var(--text-tertiary, ${t.tertiary})`,
    card: `var(--surface-transparent-card, ${t.card})`,
    solidCard: `var(--surface-solid-card, ${t.solidCard})`,
    track: `var(--surface-transparent-secondary, ${t.track})`,
    good: `var(--text-positive, ${t.positive})`,
    bad: `var(--text-negative, ${t.negative})`,
    warn: `var(--text-warning, ${t.warning})`
  };
}
const cY = {
  "electric-blue": ["#5792FF", "#2067EC", "#5792FF"],
  malachite: ["#00ABAE", "#008385", "#00ABAE"],
  arctic: ["#00B087", "#0F8667", "#00B087"],
  green: ["#20B43A", "#1C892D", "#20B43A"],
  spring: ["#70AA00", "#548200", "#70AA00"],
  yellow: ["#C88700", "#9A6700", "#C88700"],
  orange: ["#F3621C", "#BF4500", "#F3621C"],
  red: ["#FF4B59", "#D60033", "#FF4B59"],
  pink: ["#FE4381", "#D1005E", "#FE4381"],
  fuchsia: ["#E74ACE", "#C000A9", "#E74ACE"],
  orchid: ["#BF62FD", "#9E28DF", "#BF62FD"],
  gray: ["#8B98A2", "#66757F", "#8B98A2"]
};
function fY(e, t) {
  if (t === "blue") {
    const l = xa(e, "data-blue");
    return { fill: l, stroke: l };
  }
  const [r, , n] = cY[t], a = e === "dark" ? `var(--inverse-data-${t}, ${n})` : `var(--data-${t}, ${r})`;
  return { fill: a, stroke: a };
}
const So = (e, t) => `color-mix(in oklch, ${e} ${Math.round(t)}%, transparent)`, Ck = /* @__PURE__ */ new Map();
function mI(e) {
  let t = Ck.get(e);
  return t || (t = new Intl.NumberFormat("ru-RU", {
    useGrouping: "min2",
    minimumFractionDigits: e,
    maximumFractionDigits: e
  }), Ck.set(e, t)), t;
}
function dY(e, t = 0) {
  return t === 0 ? oY(Math.round(e)) : mI(t).format(e);
}
const fo = dY;
function Ik(e, t = 0) {
  return t === 0 ? lY(Math.round(e)) : (e > 0 ? "+" : e < 0 ? "-" : "") + mI(t).format(Math.abs(e));
}
function yG(e, t, r = /* @__PURE__ */ new Date()) {
  const n = new Date(e).getTime(), a = new Date(t).getTime();
  return Math.max(0, Math.min(1, (r.getTime() - n) / (a - n)));
}
function hY(e, t) {
  const [r, n] = x.useState(t ? 0 : e);
  return x.useEffect(() => {
    if (!t) {
      n(e);
      return;
    }
    let a = 0;
    const l = performance.now(), u = (s) => {
      const f = Math.max(0, Math.min(1, (s - l) / 900));
      n(e * (1 - Math.pow(1 - f, 3))), f < 1 && (a = requestAnimationFrame(u));
    };
    return a = requestAnimationFrame(u), () => cancelAnimationFrame(a);
  }, [e, t]), r;
}
function Ec({ up: e, diagonal: t, size: r = 14 }) {
  return Z.jsx("svg", { width: r, height: r, viewBox: "0 0 16 16", "aria-hidden": "true", style: { transform: e ? void 0 : "scaleY(-1)", flex: "none" }, children: Z.jsx("path", { d: t ? "M4 12 12 4M6 4h6v6" : "M8 13V3M4 7l4-4 4 4", fill: "none", stroke: "currentColor", strokeWidth: "1.6", strokeLinecap: "round", strokeLinejoin: "round" }) });
}
const wp = {
  border: 0,
  padding: 0,
  margin: 0,
  font: "inherit",
  cursor: "pointer",
  display: "grid",
  placeItems: "center",
  flex: "none"
};
function vY({ series: e, color: t, glow: r, motion: n }) {
  const a = x.useId().replace(/:/g, ""), l = e.length - 1;
  return Z.jsxs(rY, { width: 66, height: 44, data: e, margin: { top: 2, right: 2, bottom: 0, left: 2 }, barCategoryGap: "12%", children: [Z.jsx("defs", { children: Z.jsx("filter", { id: "d" + a, x: "-1", y: "-1", width: "3", height: "3", children: Z.jsx("feDropShadow", { dx: "0", dy: "0", stdDeviation: "1.5", floodColor: t, floodOpacity: r * 0.9 }) }) }), Z.jsx(Kd, { dataKey: "label", hide: !0 }), Z.jsx(Hd, { hide: !0, domain: [0, "dataMax"] }), Z.jsx(GC, { dataKey: "value", isAnimationActive: n, animationDuration: 900, shape: (u) => {
    const { x: s = 0, y: f = 0, width: d = 0, height: v = 0, index: p = 0 } = u, y = Math.min(d / 2, 3), b = y - 0.4, k = y * 2 + 0.6, S = Math.max(1, Math.round(v / k));
    return Z.jsx("g", { filter: r > 0 ? `url(#d${a})` : void 0, opacity: p === l ? 1 : 0.92, children: Array.from({ length: S }, (w, _) => Z.jsx("circle", { cx: s + d / 2, cy: f + v - k / 2 - _ * k, r: b, fill: t }, _)) }, p);
  } })] });
}
function pY({ series: e, color: t, glow: r, fill: n, shape: a, motion: l }) {
  const u = x.useId().replace(/:/g, ""), s = e.length - 1, f = 8;
  return Z.jsx("div", { style: { margin: -f }, children: Z.jsxs(hI, { width: 72 + f * 2, height: 44 + f * 2, data: e, margin: { top: 4 + f, right: 4 + f, bottom: 4 + f, left: f }, children: [Z.jsxs("defs", { children: [Z.jsxs("linearGradient", { id: "m" + u, x1: "0", y1: "0", x2: "0", y2: "1", children: [Z.jsx("stop", { offset: "0", stopColor: t, stopOpacity: Math.min(1, n * 1.4) }), Z.jsx("stop", { offset: "1", stopColor: t, stopOpacity: 0 })] }), Z.jsx("filter", { id: "n" + u, x: "-1", y: "-1", width: "3", height: "3", children: Z.jsx("feDropShadow", { dx: "0", dy: "0", stdDeviation: "1.5", floodColor: t, floodOpacity: r * 0.9 }) })] }), Z.jsx(Kd, { dataKey: "label", hide: !0 }), Z.jsx(Hd, { hide: !0, domain: ["dataMin", "dataMax"] }), Z.jsx(Ff, { type: "monotone", dataKey: "value", stroke: a === "line" ? t : "none", strokeWidth: 2, fill: a === "line" ? `url(#m${u})` : "none", isAnimationActive: l, animationDuration: 900, activeDot: !1, dot: (d) => {
    const v = d.index === s;
    return a === "line" && !v ? Z.jsx("g", {}, d.index) : Z.jsx("circle", { cx: d.cx, cy: d.cy, r: v ? 3.5 : 2.4, fill: t, opacity: v ? 1 : 0.85, filter: v && r > 0 ? `url(#n${u})` : void 0 }, d.index);
  } })] }) });
}
function mY({ share: e, color: t, track: r, glow: n, width: a, expected: l, tick: u }) {
  const s = x.useId().replace(/:/g, ""), f = 20, d = Math.round(Math.min(e, 1) * f);
  return Z.jsxs("svg", { width: a, height: "12", "aria-hidden": "true", style: { display: "block", overflow: "visible" }, children: [Z.jsx("defs", { children: Z.jsx("filter", { id: "p" + s, x: "-1", y: "-1", width: "3", height: "3", children: Z.jsx("feDropShadow", { dx: "0", dy: "0", stdDeviation: "1.5", floodColor: t, floodOpacity: n * 0.9 }) }) }), Array.from({ length: f }, (v, p) => Z.jsx("circle", { cx: 6 + p * ((a - 12) / (f - 1)), cy: 6, r: 4, fill: p < d ? t : r, filter: p < d && n > 0 ? `url(#p${s})` : void 0 }, p)), l != null && Z.jsx("line", { x1: 6 + l * (a - 12), x2: 6 + l * (a - 12), y1: -3, y2: 15, stroke: u, strokeWidth: 1.5, strokeLinecap: "round" })] });
}
function yY({ series: e, color: t, ring: r, glow: n, pointGlow: a, fill: l, motion: u, width: s }) {
  var y, b, k;
  const f = x.useId().replace(/:/g, ""), d = e.length - 1, v = Math.min(1, l * 1.4), p = 16;
  return Z.jsx("div", { style: { margin: -p }, children: Z.jsxs(hI, { width: s + p * 2, height: 64 + p * 2, data: e, margin: { top: 12 + p, right: 10 + p, bottom: 2 + p, left: p }, children: [Z.jsxs("defs", { children: [Z.jsxs("linearGradient", { id: "f" + f, x1: "0", y1: "0", x2: "0", y2: "1", children: [Z.jsx("stop", { offset: "0", stopColor: t, stopOpacity: v }), Z.jsx("stop", { offset: "1", stopColor: t, stopOpacity: 0 })] }), Z.jsx("filter", { id: "g" + f, x: "-0.2", y: "-1", width: "1.4", height: "3", children: Z.jsx("feDropShadow", { dx: "0", dy: "3", stdDeviation: "3", floodColor: t, floodOpacity: n * 0.9 }) }), Z.jsx("filter", { id: "b" + f, x: "-2", y: "-2", width: "5", height: "5", children: Z.jsx("feGaussianBlur", { stdDeviation: "5" }) })] }), Z.jsx(Kd, { dataKey: "label", hide: !0 }), Z.jsx(Hd, { hide: !0, domain: ["dataMin - 6", "dataMax"] }), Z.jsx(AC, { x: (y = e[d]) == null ? void 0 : y.label, stroke: t, strokeDasharray: "2 3", strokeOpacity: 0.6 }), n > 0 && Z.jsx(Ff, { type: "monotone", dataKey: "value", stroke: t, strokeWidth: 2, fill: "none", filter: `url(#g${f})`, isAnimationActive: u, animationDuration: 900, activeDot: !1, dot: !1 }), Z.jsx(Ff, { type: "monotone", dataKey: "value", stroke: t, strokeWidth: 2, fill: `url(#f${f})`, isAnimationActive: u, animationDuration: 900, activeDot: !1, dot: !1 }), Z.jsx(_C, { x: (b = e[d]) == null ? void 0 : b.label, y: (k = e[d]) == null ? void 0 : k.value, r: 4, ifOverflow: "visible", shape: (S) => Z.jsxs("g", { children: [a > 0 && Z.jsx("circle", { cx: S.cx, cy: S.cy, r: 12, fill: t, opacity: a * 0.9, filter: `url(#b${f})` }), Z.jsx("circle", { cx: S.cx, cy: S.cy, r: 4.5, fill: t, stroke: r, strokeWidth: 2 })] }) })] }) });
}
function gY({ share: e, color: t, track: r, ring: n, glow: a, motion: l, expected: u, tick: s }) {
  const f = Math.min(e, 1) * 100, [d, v] = x.useState(l ? 0 : f);
  return x.useEffect(() => {
    if (!l) {
      v(f);
      return;
    }
    v(0);
    const p = requestAnimationFrame(() => requestAnimationFrame(() => v(f)));
    return () => cancelAnimationFrame(p);
  }, [f, l]), Z.jsxs("div", { style: { position: "relative", height: 10, borderRadius: 999, background: r }, children: [Z.jsx("div", { style: {
    position: "absolute",
    inset: "0 auto 0 0",
    width: d + "%",
    borderRadius: 999,
    background: `linear-gradient(90deg, ${So(t, 18)}, ${t})`,
    boxShadow: a > 0 ? `0 0 ${18 * a}px ${So(t, 70 * a)}` : void 0,
    transition: l ? "width 0.9s cubic-bezier(0.2, 0.7, 0.2, 1)" : void 0
  }, children: Z.jsx("i", { style: {
    position: "absolute",
    right: -7,
    top: "50%",
    width: 14,
    height: 14,
    marginTop: -7,
    borderRadius: "50%",
    boxSizing: "border-box",
    border: `2px solid ${n}`,
    background: t,
    boxShadow: a > 0 ? `0 0 ${14 * a}px ${So(t, 80 * a)}` : void 0
  } }) }), u != null && Z.jsx("i", { title: "Темп на сегодня", style: {
    position: "absolute",
    left: `calc(${u * 100}% - 1px)`,
    top: -5,
    bottom: -5,
    width: 2,
    background: s
  } })] });
}
function gG({ theme: e, variant: t = "trend", title: r, subtitle: n, value: a, unit: l = "", digits: u = 0, compare: s, better: f, series: d, sparkShape: v = "line", plan: p, expected: y, note: b, accent: k = "blue", toneColor: S = !1, period: w, glow: _ = 0.35, buttonGlow: O = 0.6, pointGlow: E = 0.15, fill: P = 0.15, radius: I = 20, width: C = 250, motion: T = !1, onOpen: $, onPeriodClick: B }) {
  const F = sY(e), q = hY(a, T), W = C - 32, Q = p ? "progress" : d != null && d.length ? "spark" : s ? "delta" : "number", V = p ? a / p : 0, le = y != null ? V - y : null, se = le == null ? V >= 1 ? "good" : "neutral" : le >= 0 ? "good" : le >= -0.1 ? "warn" : "bad", oe = s ? a - s.base : 0, H = !s || !f || oe === 0 ? "neutral" : oe > 0 == (f === "up") ? "good" : "bad", re = { good: F.good, warn: F.warn, bad: F.bad, neutral: F.secondary }, G = re[H], M = se === "neutral" ? F.text : re[se], ie = fY(e, S ? { good: "green", warn: "orange", bad: "red", neutral: k }[Q === "progress" ? se : H] : k), ve = s ? Ik(oe / s.base * 100, 1) + "%" : "", xe = l.trim() === "%", ke = (Ke) => Ek(Ke, l), Pe = s ? `${Ek(Ik(oe, u), xe ? "п.п." : l)} ${s.label}` : "", Y = t === "compact", pe = {
    boxSizing: "border-box",
    width: C,
    minHeight: Y ? 120 : 250,
    padding: Y ? "12px 16px" : 16,
    borderRadius: I,
    background: `radial-gradient(120% 90% at 100% 100%, ${So(ie.fill, _ * 26)} 0%, transparent 62%), ${F.card}`,
    color: F.text,
    display: "flex",
    flexDirection: "column",
    justifyContent: Y ? "space-between" : void 0,
    gap: Y ? 6 : void 0,
    fontVariantNumeric: "tabular-nums",
    overflow: "hidden"
  }, Oe = {
    margin: 0,
    fontSize: Y ? 14 : 16,
    lineHeight: Y ? "18px" : "20px",
    fontWeight: 600
  }, J = { margin: 0, fontSize: 12, lineHeight: "16px", color: F.secondary }, Fe = p && Y ? `из ${ke(fo(p, u))}` : l, Ie = Z.jsxs("div", { style: { whiteSpace: "nowrap", letterSpacing: "-0.02em", fontSize: Y ? 28 : 40, lineHeight: Y ? "34px" : "46px" }, children: [fo(T ? Math.round(q * 10 ** u) / 10 ** u : a, u), Fe && Z.jsx("span", { style: { marginLeft: xe && !(p && Y) ? 1 : 5, fontSize: 14, letterSpacing: 0, color: F.secondary }, children: Fe })] }), rt = Z.jsx("button", { type: "button", "aria-label": "Подробнее", onClick: $, style: Y ? { ...wp, width: 28, height: 28, borderRadius: "50%", color: ie.fill, background: So(ie.fill, 16) } : {
    ...wp,
    width: 32,
    height: 32,
    borderRadius: "50%",
    color: "var(--on-dark-text-primary, #F2F5F8F5)",
    background: ie.fill,
    boxShadow: O > 0 ? `0 ${4 * O}px ${20 * O}px ${So(ie.fill, 75 * O)}` : void 0
  }, children: Y ? Z.jsx(Ec, { up: !0, diagonal: !0 }) : Z.jsx("svg", { width: "14", height: "14", viewBox: "0 0 16 16", "aria-hidden": "true", children: Z.jsx("path", { d: "M3 8h10M9 4l4 4-4 4", fill: "none", stroke: "currentColor", strokeWidth: "1.6", strokeLinecap: "round", strokeLinejoin: "round" }) }) });
  if (Y) {
    let Ke = n ?? b;
    return Q === "spark" && s ? Ke = Z.jsxs(Z.Fragment, { children: [Z.jsxs("span", { style: { color: G, display: "inline-flex", alignItems: "center", gap: 2 }, children: [Z.jsx(Ec, { up: oe >= 0, size: 13 }), ve] }), " ", s.label] }) : s && (Ke = Pe), Z.jsxs("article", { style: pe, children: [Z.jsxs("header", { style: { display: "flex", justifyContent: "space-between", alignItems: "center", gap: 8 }, children: [Z.jsx("h4", { style: Oe, children: r }), rt] }), Z.jsxs("div", { style: { display: "flex", justifyContent: "space-between", alignItems: "flex-end", gap: 8 }, children: [Z.jsxs("div", { style: { minWidth: 0 }, children: [Z.jsxs("div", { style: { display: "flex", alignItems: "baseline", gap: 8 }, children: [Ie, s && Q !== "spark" && Z.jsxs("span", { style: { color: G, display: "inline-flex", alignItems: "center", gap: 2, fontSize: 14, lineHeight: "18px" }, children: [Z.jsx(Ec, { up: oe >= 0 }), ve] })] }), Q !== "progress" && Z.jsx("p", { style: { ...J, whiteSpace: "nowrap" }, children: Ke })] }), Q === "spark" && d && (v === "columns" ? Z.jsx(vY, { series: d, color: ie.fill, glow: _, motion: T }) : Z.jsx(pY, { series: d, color: ie.fill, glow: _, fill: P, shape: v, motion: T })), Q === "progress" && Z.jsxs("span", { style: { fontSize: 16, lineHeight: "34px", fontWeight: 500, color: M }, children: [fo(V * 100), "%"] })] }), Q === "progress" && Z.jsx(mY, { share: V, color: ie.fill, track: F.track, glow: _, width: W, expected: y, tick: F.secondary })] });
  }
  let Ge = b;
  return s && (Ge = Z.jsxs(Z.Fragment, { children: [Z.jsx("b", { style: { color: G, fontWeight: 500 }, children: ve }), " ", Pe] })), p && (Ge = Z.jsxs(Z.Fragment, { children: [Z.jsxs("b", { style: { fontWeight: 500, color: M }, children: [fo(V * 100), "% плана"] }), " из ", ke(fo(p, u)), y != null && Z.jsxs(Z.Fragment, { children: [", по темпу ", fo(y * 100), "%"] })] })), Z.jsxs("article", { style: pe, children: [Z.jsxs("header", { style: { display: "flex", justifyContent: "space-between", alignItems: "flex-start", gap: 8 }, children: [Z.jsx("h4", { style: Oe, children: r }), w && Z.jsxs("button", { type: "button", onClick: B, style: {
    ...wp,
    display: "inline-flex",
    alignItems: "center",
    gap: 4,
    padding: "4px 10px",
    borderRadius: 999,
    fontSize: 12,
    lineHeight: "16px",
    color: F.text,
    background: F.track,
    whiteSpace: "nowrap"
  }, children: [w, Z.jsx("svg", { width: "10", height: "10", viewBox: "0 0 10 10", "aria-hidden": "true", children: Z.jsx("path", { d: "M2 3.5 5 6.5 8 3.5", fill: "none", stroke: "currentColor", strokeWidth: "1.4", strokeLinecap: "round" }) })] })] }), n && Z.jsx("p", { style: { ...J, marginTop: 10 }, children: n }), Z.jsxs("div", { style: { display: "flex", alignItems: "baseline", gap: 8 }, children: [Ie, s && Z.jsx("span", { style: { color: G, alignSelf: "flex-start", marginTop: 6 }, children: Z.jsx(Ec, { up: oe >= 0, diagonal: !0 }) })] }), Z.jsxs("div", { style: { flex: 1, display: "flex", flexDirection: "column", justifyContent: "center", minHeight: 0 }, children: [Q === "spark" && d && Z.jsx(yY, { series: d, color: ie.stroke, ring: F.solidCard, glow: _, pointGlow: E, fill: P, motion: T, width: W }), Q === "progress" && Z.jsx(gY, { share: V, color: ie.fill, track: F.track, ring: F.solidCard, glow: _, motion: T, expected: y, tick: F.secondary })] }), Z.jsxs("footer", { style: {
    paddingTop: 8,
    display: "flex",
    justifyContent: "space-between",
    alignItems: "flex-end",
    gap: 12,
    fontSize: 12,
    lineHeight: "16px",
    color: F.secondary
  }, children: [Z.jsx("span", { children: Ge }), rt] })] });
}
export {
  oG as $,
  hI as A,
  fG as B,
  dI as C,
  gt as D,
  Wd as E,
  Be as F,
  $o as G,
  dA as H,
  Ro as I,
  VW as J,
  tC as K,
  Pt as L,
  nG as M,
  aC as N,
  $Y as O,
  ME as P,
  IE as Q,
  lC as R,
  hG as S,
  rG as T,
  oC as U,
  iG as V,
  ge as W,
  Kd as X,
  Hd as Y,
  Gt as Z,
  an as _,
  hE as a,
  vA as a$,
  Ti as a0,
  aE as a1,
  H5 as a2,
  QE as a3,
  JE as a4,
  eC as a5,
  DN as a6,
  MN as a7,
  dC as a8,
  Sm as a9,
  wd as aA,
  ed as aB,
  gn as aC,
  lf as aD,
  Ee as aE,
  Gm as aF,
  WY as aG,
  qm as aH,
  gC as aI,
  mC as aJ,
  yC as aK,
  DE as aL,
  cC as aM,
  fC as aN,
  ng as aO,
  eg as aP,
  k6 as aQ,
  oU as aR,
  Et as aS,
  Zf as aT,
  VS as aU,
  ut as aV,
  iC as aW,
  Yp as aX,
  WE as aY,
  Bt as aZ,
  mU as a_,
  ZE as aa,
  VE as ab,
  DR as ac,
  pn as ad,
  Ei as ae,
  O6 as af,
  Ou as ag,
  EE as ah,
  lm as ai,
  om as aj,
  Zv as ak,
  Z6 as al,
  zd as am,
  bi as an,
  Ek as ao,
  oY as ap,
  Iu as aq,
  eM as ar,
  uM as as,
  Lu as at,
  rn as au,
  We as av,
  Di as aw,
  lG as ax,
  uG as ay,
  aG as az,
  Ff as b,
  PN as b$,
  yd as b0,
  ji as b1,
  Ii as b2,
  GY as b3,
  Ho as b4,
  Ca as b5,
  rC as b6,
  sC as b7,
  Qy as b8,
  lM as b9,
  RY as bA,
  yV as bB,
  KV as bC,
  dE as bD,
  v$ as bE,
  p$ as bF,
  Oi as bG,
  Fk as bH,
  Sk as bI,
  GO as bJ,
  cu as bK,
  MY as bL,
  Lc as bM,
  T_ as bN,
  DU as bO,
  L4 as bP,
  lI as bQ,
  mG as bR,
  AC as bS,
  GC as bT,
  Hy as bU,
  Si as bV,
  lU as bW,
  zo as bX,
  O9 as bY,
  qE as bZ,
  Kr as b_,
  FE as ba,
  oM as bb,
  rg as bc,
  P9 as bd,
  HE as be,
  PL as bf,
  IF as bg,
  Vb as bh,
  aM as bi,
  Lm as bj,
  hn as bk,
  md as bl,
  IY as bm,
  Mf as bn,
  SY as bo,
  KY as bp,
  HY as bq,
  VY as br,
  H$ as bs,
  aR as bt,
  zY as bu,
  fR as bv,
  xR as bw,
  Ru as bx,
  bm as by,
  dV as bz,
  R as c,
  wm as c$,
  XU as c0,
  qU as c1,
  GU as c2,
  G_ as c3,
  aL as c4,
  q_ as c5,
  UU as c6,
  oL as c7,
  Nm as c8,
  _Y as c9,
  mO as cA,
  gd as cB,
  X_ as cC,
  hO as cD,
  i4 as cE,
  OO as cF,
  gO as cG,
  xO as cH,
  uO as cI,
  rP as cJ,
  It as cK,
  _d as cL,
  fO as cM,
  oO as cN,
  kd as cO,
  zu as cP,
  yO as cQ,
  Vu as cR,
  bO as cS,
  BY as cT,
  pG as cU,
  QU as cV,
  vV as cW,
  pV as cX,
  GV as cY,
  Qf as cZ,
  Jr as c_,
  qW as ca,
  wN as cb,
  Yb as cc,
  ZU as cd,
  XW as ce,
  Zm as cf,
  _4 as cg,
  Go as ch,
  Ty as ci,
  xt as cj,
  ky as ck,
  UY as cl,
  $O as cm,
  Ku as cn,
  O4 as co,
  na as cp,
  sG as cq,
  cG as cr,
  Jy as cs,
  FY as ct,
  CO as cu,
  DL as cv,
  EO as cw,
  Kt as cx,
  DF as cy,
  IO as cz,
  Ur as d,
  j_ as d0,
  I_ as d1,
  rY as d2,
  vG as d3,
  NY as d4,
  EY as d5,
  Q4 as d6,
  cE as d7,
  YY as d8,
  Qb as d9,
  V$ as dA,
  qY as dB,
  JY as dC,
  QY as dD,
  uB as dE,
  ZY as dF,
  eG as dG,
  tG as dH,
  Xj as dI,
  Mv as dJ,
  lY as dK,
  im as dL,
  DY as dM,
  kY as dN,
  gG as dO,
  vj as dP,
  zj as dQ,
  bY as dR,
  wY as dS,
  yG as dT,
  o1 as da,
  jY as db,
  YK as dc,
  TY as dd,
  ga as de,
  LY as df,
  IM as dg,
  DA as dh,
  _M as di,
  Yc as dj,
  MM as dk,
  um as dl,
  cm as dm,
  Vf as dn,
  ba as dp,
  RM as dq,
  $M as dr,
  vn as ds,
  Om as dt,
  B1 as du,
  CY as dv,
  Xn as dw,
  B5 as dx,
  aB as dy,
  XY as dz,
  cd as e,
  Fm as f,
  Je as g,
  ju as h,
  fr as i,
  Z as j,
  nC as k,
  sn as l,
  dG as m,
  _r as n,
  AY as o,
  ct as p,
  _i as q,
  x as r,
  dt as s,
  tW as t,
  Er as u,
  pE as v,
  OY as w,
  ce as x,
  PY as y,
  Qo as z
};
