function Wh(e) {
  return e && e.__esModule && Object.prototype.hasOwnProperty.call(e, "default") ? e.default : e;
}
var Md = { exports: {} }, Vo = {}, Td = { exports: {} }, Y = {};
/**
 * @license React
 * react.production.min.js
 *
 * Copyright (c) Facebook, Inc. and its affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */
var hi = Symbol.for("react.element"), Bh = Symbol.for("react.portal"), Hh = Symbol.for("react.fragment"), Uh = Symbol.for("react.strict_mode"), Vh = Symbol.for("react.profiler"), Kh = Symbol.for("react.provider"), Qh = Symbol.for("react.context"), Yh = Symbol.for("react.forward_ref"), Gh = Symbol.for("react.suspense"), qh = Symbol.for("react.memo"), Xh = Symbol.for("react.lazy"), xc = Symbol.iterator;
function Zh(e) {
  return e === null || typeof e != "object" ? null : (e = xc && e[xc] || e["@@iterator"], typeof e == "function" ? e : null);
}
var Ld = { isMounted: function() {
  return !1;
}, enqueueForceUpdate: function() {
}, enqueueReplaceState: function() {
}, enqueueSetState: function() {
} }, Pd = Object.assign, $d = {};
function ur(e, t, n) {
  this.props = e, this.context = t, this.refs = $d, this.updater = n || Ld;
}
ur.prototype.isReactComponent = {};
ur.prototype.setState = function(e, t) {
  if (typeof e != "object" && typeof e != "function" && e != null) throw Error("setState(...): takes an object of state variables to update or a function which returns an object of state variables.");
  this.updater.enqueueSetState(this, e, t, "setState");
};
ur.prototype.forceUpdate = function(e) {
  this.updater.enqueueForceUpdate(this, e, "forceUpdate");
};
function Rd() {
}
Rd.prototype = ur.prototype;
function ia(e, t, n) {
  this.props = e, this.context = t, this.refs = $d, this.updater = n || Ld;
}
var oa = ia.prototype = new Rd();
oa.constructor = ia;
Pd(oa, ur.prototype);
oa.isPureReactComponent = !0;
var bc = Array.isArray, _d = Object.prototype.hasOwnProperty, sa = { current: null }, Id = { key: !0, ref: !0, __self: !0, __source: !0 };
function Dd(e, t, n) {
  var r, i = {}, o = null, s = null;
  if (t != null) for (r in t.ref !== void 0 && (s = t.ref), t.key !== void 0 && (o = "" + t.key), t) _d.call(t, r) && !Id.hasOwnProperty(r) && (i[r] = t[r]);
  var l = arguments.length - 2;
  if (l === 1) i.children = n;
  else if (1 < l) {
    for (var a = Array(l), u = 0; u < l; u++) a[u] = arguments[u + 2];
    i.children = a;
  }
  if (e && e.defaultProps) for (r in l = e.defaultProps, l) i[r] === void 0 && (i[r] = l[r]);
  return { $$typeof: hi, type: e, key: o, ref: s, props: i, _owner: sa.current };
}
function Jh(e, t) {
  return { $$typeof: hi, type: e.type, key: t, ref: e.ref, props: e.props, _owner: e._owner };
}
function la(e) {
  return typeof e == "object" && e !== null && e.$$typeof === hi;
}
function em(e) {
  var t = { "=": "=0", ":": "=2" };
  return "$" + e.replace(/[=:]/g, function(n) {
    return t[n];
  });
}
var wc = /\/+/g;
function vs(e, t) {
  return typeof e == "object" && e !== null && e.key != null ? em("" + e.key) : t.toString(36);
}
function Zi(e, t, n, r, i) {
  var o = typeof e;
  (o === "undefined" || o === "boolean") && (e = null);
  var s = !1;
  if (e === null) s = !0;
  else switch (o) {
    case "string":
    case "number":
      s = !0;
      break;
    case "object":
      switch (e.$$typeof) {
        case hi:
        case Bh:
          s = !0;
      }
  }
  if (s) return s = e, i = i(s), e = r === "" ? "." + vs(s, 0) : r, bc(i) ? (n = "", e != null && (n = e.replace(wc, "$&/") + "/"), Zi(i, t, n, "", function(u) {
    return u;
  })) : i != null && (la(i) && (i = Jh(i, n + (!i.key || s && s.key === i.key ? "" : ("" + i.key).replace(wc, "$&/") + "/") + e)), t.push(i)), 1;
  if (s = 0, r = r === "" ? "." : r + ":", bc(e)) for (var l = 0; l < e.length; l++) {
    o = e[l];
    var a = r + vs(o, l);
    s += Zi(o, t, n, a, i);
  }
  else if (a = Zh(e), typeof a == "function") for (e = a.call(e), l = 0; !(o = e.next()).done; ) o = o.value, a = r + vs(o, l++), s += Zi(o, t, n, a, i);
  else if (o === "object") throw t = String(e), Error("Objects are not valid as a React child (found: " + (t === "[object Object]" ? "object with keys {" + Object.keys(e).join(", ") + "}" : t) + "). If you meant to render a collection of children, use an array instead.");
  return s;
}
function Ei(e, t, n) {
  if (e == null) return e;
  var r = [], i = 0;
  return Zi(e, r, "", "", function(o) {
    return t.call(n, o, i++);
  }), r;
}
function tm(e) {
  if (e._status === -1) {
    var t = e._result;
    t = t(), t.then(function(n) {
      (e._status === 0 || e._status === -1) && (e._status = 1, e._result = n);
    }, function(n) {
      (e._status === 0 || e._status === -1) && (e._status = 2, e._result = n);
    }), e._status === -1 && (e._status = 0, e._result = t);
  }
  if (e._status === 1) return e._result.default;
  throw e._result;
}
var je = { current: null }, Ji = { transition: null }, nm = { ReactCurrentDispatcher: je, ReactCurrentBatchConfig: Ji, ReactCurrentOwner: sa };
function Ad() {
  throw Error("act(...) is not supported in production builds of React.");
}
Y.Children = { map: Ei, forEach: function(e, t, n) {
  Ei(e, function() {
    t.apply(this, arguments);
  }, n);
}, count: function(e) {
  var t = 0;
  return Ei(e, function() {
    t++;
  }), t;
}, toArray: function(e) {
  return Ei(e, function(t) {
    return t;
  }) || [];
}, only: function(e) {
  if (!la(e)) throw Error("React.Children.only expected to receive a single React element child.");
  return e;
} };
Y.Component = ur;
Y.Fragment = Hh;
Y.Profiler = Vh;
Y.PureComponent = ia;
Y.StrictMode = Uh;
Y.Suspense = Gh;
Y.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED = nm;
Y.act = Ad;
Y.cloneElement = function(e, t, n) {
  if (e == null) throw Error("React.cloneElement(...): The argument must be a React element, but you passed " + e + ".");
  var r = Pd({}, e.props), i = e.key, o = e.ref, s = e._owner;
  if (t != null) {
    if (t.ref !== void 0 && (o = t.ref, s = sa.current), t.key !== void 0 && (i = "" + t.key), e.type && e.type.defaultProps) var l = e.type.defaultProps;
    for (a in t) _d.call(t, a) && !Id.hasOwnProperty(a) && (r[a] = t[a] === void 0 && l !== void 0 ? l[a] : t[a]);
  }
  var a = arguments.length - 2;
  if (a === 1) r.children = n;
  else if (1 < a) {
    l = Array(a);
    for (var u = 0; u < a; u++) l[u] = arguments[u + 2];
    r.children = l;
  }
  return { $$typeof: hi, type: e.type, key: i, ref: o, props: r, _owner: s };
};
Y.createContext = function(e) {
  return e = { $$typeof: Qh, _currentValue: e, _currentValue2: e, _threadCount: 0, Provider: null, Consumer: null, _defaultValue: null, _globalName: null }, e.Provider = { $$typeof: Kh, _context: e }, e.Consumer = e;
};
Y.createElement = Dd;
Y.createFactory = function(e) {
  var t = Dd.bind(null, e);
  return t.type = e, t;
};
Y.createRef = function() {
  return { current: null };
};
Y.forwardRef = function(e) {
  return { $$typeof: Yh, render: e };
};
Y.isValidElement = la;
Y.lazy = function(e) {
  return { $$typeof: Xh, _payload: { _status: -1, _result: e }, _init: tm };
};
Y.memo = function(e, t) {
  return { $$typeof: qh, type: e, compare: t === void 0 ? null : t };
};
Y.startTransition = function(e) {
  var t = Ji.transition;
  Ji.transition = {};
  try {
    e();
  } finally {
    Ji.transition = t;
  }
};
Y.unstable_act = Ad;
Y.useCallback = function(e, t) {
  return je.current.useCallback(e, t);
};
Y.useContext = function(e) {
  return je.current.useContext(e);
};
Y.useDebugValue = function() {
};
Y.useDeferredValue = function(e) {
  return je.current.useDeferredValue(e);
};
Y.useEffect = function(e, t) {
  return je.current.useEffect(e, t);
};
Y.useId = function() {
  return je.current.useId();
};
Y.useImperativeHandle = function(e, t, n) {
  return je.current.useImperativeHandle(e, t, n);
};
Y.useInsertionEffect = function(e, t) {
  return je.current.useInsertionEffect(e, t);
};
Y.useLayoutEffect = function(e, t) {
  return je.current.useLayoutEffect(e, t);
};
Y.useMemo = function(e, t) {
  return je.current.useMemo(e, t);
};
Y.useReducer = function(e, t, n) {
  return je.current.useReducer(e, t, n);
};
Y.useRef = function(e) {
  return je.current.useRef(e);
};
Y.useState = function(e) {
  return je.current.useState(e);
};
Y.useSyncExternalStore = function(e, t, n) {
  return je.current.useSyncExternalStore(e, t, n);
};
Y.useTransition = function() {
  return je.current.useTransition();
};
Y.version = "18.3.1";
Td.exports = Y;
var b = Td.exports;
const Qn = /* @__PURE__ */ Wh(b);
/**
 * @license React
 * react-jsx-runtime.production.min.js
 *
 * Copyright (c) Facebook, Inc. and its affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */
var rm = b, im = Symbol.for("react.element"), om = Symbol.for("react.fragment"), sm = Object.prototype.hasOwnProperty, lm = rm.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED.ReactCurrentOwner, am = { key: !0, ref: !0, __self: !0, __source: !0 };
function Od(e, t, n) {
  var r, i = {}, o = null, s = null;
  n !== void 0 && (o = "" + n), t.key !== void 0 && (o = "" + t.key), t.ref !== void 0 && (s = t.ref);
  for (r in t) sm.call(t, r) && !am.hasOwnProperty(r) && (i[r] = t[r]);
  if (e && e.defaultProps) for (r in t = e.defaultProps, t) i[r] === void 0 && (i[r] = t[r]);
  return { $$typeof: im, type: e, key: o, ref: s, props: i, _owner: lm.current };
}
Vo.Fragment = om;
Vo.jsx = Od;
Vo.jsxs = Od;
Md.exports = Vo;
var c = Md.exports, Fd = { exports: {} }, Ue = {}, Wd = { exports: {} }, Bd = {};
/**
 * @license React
 * scheduler.production.min.js
 *
 * Copyright (c) Facebook, Inc. and its affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */
(function(e) {
  function t(w, T) {
    var R = w.length;
    w.push(T);
    e: for (; 0 < R; ) {
      var $ = R - 1 >>> 1, F = w[$];
      if (0 < i(F, T)) w[$] = T, w[R] = F, R = $;
      else break e;
    }
  }
  function n(w) {
    return w.length === 0 ? null : w[0];
  }
  function r(w) {
    if (w.length === 0) return null;
    var T = w[0], R = w.pop();
    if (R !== T) {
      w[0] = R;
      e: for (var $ = 0, F = w.length, K = F >>> 1; $ < K; ) {
        var G = 2 * ($ + 1) - 1, ae = w[G], Je = G + 1, zn = w[Je];
        if (0 > i(ae, R)) Je < F && 0 > i(zn, ae) ? (w[$] = zn, w[Je] = R, $ = Je) : (w[$] = ae, w[G] = R, $ = G);
        else if (Je < F && 0 > i(zn, R)) w[$] = zn, w[Je] = R, $ = Je;
        else break e;
      }
    }
    return T;
  }
  function i(w, T) {
    var R = w.sortIndex - T.sortIndex;
    return R !== 0 ? R : w.id - T.id;
  }
  if (typeof performance == "object" && typeof performance.now == "function") {
    var o = performance;
    e.unstable_now = function() {
      return o.now();
    };
  } else {
    var s = Date, l = s.now();
    e.unstable_now = function() {
      return s.now() - l;
    };
  }
  var a = [], u = [], p = 1, h = null, m = 3, y = !1, S = !1, C = !1, N = typeof setTimeout == "function" ? setTimeout : null, d = typeof clearTimeout == "function" ? clearTimeout : null, f = typeof setImmediate < "u" ? setImmediate : null;
  typeof navigator < "u" && navigator.scheduling !== void 0 && navigator.scheduling.isInputPending !== void 0 && navigator.scheduling.isInputPending.bind(navigator.scheduling);
  function v(w) {
    for (var T = n(u); T !== null; ) {
      if (T.callback === null) r(u);
      else if (T.startTime <= w) r(u), T.sortIndex = T.expirationTime, t(a, T);
      else break;
      T = n(u);
    }
  }
  function k(w) {
    if (C = !1, v(w), !S) if (n(a) !== null) S = !0, A(E);
    else {
      var T = n(u);
      T !== null && B(k, T.startTime - w);
    }
  }
  function E(w, T) {
    S = !1, C && (C = !1, d(j), j = -1), y = !0;
    var R = m;
    try {
      for (v(T), h = n(a); h !== null && (!(h.expirationTime > T) || w && !D()); ) {
        var $ = h.callback;
        if (typeof $ == "function") {
          h.callback = null, m = h.priorityLevel;
          var F = $(h.expirationTime <= T);
          T = e.unstable_now(), typeof F == "function" ? h.callback = F : h === n(a) && r(a), v(T);
        } else r(a);
        h = n(a);
      }
      if (h !== null) var K = !0;
      else {
        var G = n(u);
        G !== null && B(k, G.startTime - T), K = !1;
      }
      return K;
    } finally {
      h = null, m = R, y = !1;
    }
  }
  var x = !1, z = null, j = -1, P = 5, M = -1;
  function D() {
    return !(e.unstable_now() - M < P);
  }
  function U() {
    if (z !== null) {
      var w = e.unstable_now();
      M = w;
      var T = !0;
      try {
        T = z(!0, w);
      } finally {
        T ? W() : (x = !1, z = null);
      }
    } else x = !1;
  }
  var W;
  if (typeof f == "function") W = function() {
    f(U);
  };
  else if (typeof MessageChannel < "u") {
    var V = new MessageChannel(), I = V.port2;
    V.port1.onmessage = U, W = function() {
      I.postMessage(null);
    };
  } else W = function() {
    N(U, 0);
  };
  function A(w) {
    z = w, x || (x = !0, W());
  }
  function B(w, T) {
    j = N(function() {
      w(e.unstable_now());
    }, T);
  }
  e.unstable_IdlePriority = 5, e.unstable_ImmediatePriority = 1, e.unstable_LowPriority = 4, e.unstable_NormalPriority = 3, e.unstable_Profiling = null, e.unstable_UserBlockingPriority = 2, e.unstable_cancelCallback = function(w) {
    w.callback = null;
  }, e.unstable_continueExecution = function() {
    S || y || (S = !0, A(E));
  }, e.unstable_forceFrameRate = function(w) {
    0 > w || 125 < w ? console.error("forceFrameRate takes a positive int between 0 and 125, forcing frame rates higher than 125 fps is not supported") : P = 0 < w ? Math.floor(1e3 / w) : 5;
  }, e.unstable_getCurrentPriorityLevel = function() {
    return m;
  }, e.unstable_getFirstCallbackNode = function() {
    return n(a);
  }, e.unstable_next = function(w) {
    switch (m) {
      case 1:
      case 2:
      case 3:
        var T = 3;
        break;
      default:
        T = m;
    }
    var R = m;
    m = T;
    try {
      return w();
    } finally {
      m = R;
    }
  }, e.unstable_pauseExecution = function() {
  }, e.unstable_requestPaint = function() {
  }, e.unstable_runWithPriority = function(w, T) {
    switch (w) {
      case 1:
      case 2:
      case 3:
      case 4:
      case 5:
        break;
      default:
        w = 3;
    }
    var R = m;
    m = w;
    try {
      return T();
    } finally {
      m = R;
    }
  }, e.unstable_scheduleCallback = function(w, T, R) {
    var $ = e.unstable_now();
    switch (typeof R == "object" && R !== null ? (R = R.delay, R = typeof R == "number" && 0 < R ? $ + R : $) : R = $, w) {
      case 1:
        var F = -1;
        break;
      case 2:
        F = 250;
        break;
      case 5:
        F = 1073741823;
        break;
      case 4:
        F = 1e4;
        break;
      default:
        F = 5e3;
    }
    return F = R + F, w = { id: p++, callback: T, priorityLevel: w, startTime: R, expirationTime: F, sortIndex: -1 }, R > $ ? (w.sortIndex = R, t(u, w), n(a) === null && w === n(u) && (C ? (d(j), j = -1) : C = !0, B(k, R - $))) : (w.sortIndex = F, t(a, w), S || y || (S = !0, A(E))), w;
  }, e.unstable_shouldYield = D, e.unstable_wrapCallback = function(w) {
    var T = m;
    return function() {
      var R = m;
      m = T;
      try {
        return w.apply(this, arguments);
      } finally {
        m = R;
      }
    };
  };
})(Bd);
Wd.exports = Bd;
var cm = Wd.exports;
/**
 * @license React
 * react-dom.production.min.js
 *
 * Copyright (c) Facebook, Inc. and its affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */
var um = b, He = cm;
function _(e) {
  for (var t = "https://reactjs.org/docs/error-decoder.html?invariant=" + e, n = 1; n < arguments.length; n++) t += "&args[]=" + encodeURIComponent(arguments[n]);
  return "Minified React error #" + e + "; visit " + t + " for the full message or use the non-minified dev environment for full errors and additional helpful warnings.";
}
var Hd = /* @__PURE__ */ new Set(), Yr = {};
function Cn(e, t) {
  nr(e, t), nr(e + "Capture", t);
}
function nr(e, t) {
  for (Yr[e] = t, e = 0; e < t.length; e++) Hd.add(t[e]);
}
var zt = !(typeof window > "u" || typeof window.document > "u" || typeof window.document.createElement > "u"), ol = Object.prototype.hasOwnProperty, dm = /^[:A-Z_a-z\u00C0-\u00D6\u00D8-\u00F6\u00F8-\u02FF\u0370-\u037D\u037F-\u1FFF\u200C-\u200D\u2070-\u218F\u2C00-\u2FEF\u3001-\uD7FF\uF900-\uFDCF\uFDF0-\uFFFD][:A-Z_a-z\u00C0-\u00D6\u00D8-\u00F6\u00F8-\u02FF\u0370-\u037D\u037F-\u1FFF\u200C-\u200D\u2070-\u218F\u2C00-\u2FEF\u3001-\uD7FF\uF900-\uFDCF\uFDF0-\uFFFD\-.0-9\u00B7\u0300-\u036F\u203F-\u2040]*$/, kc = {}, Sc = {};
function fm(e) {
  return ol.call(Sc, e) ? !0 : ol.call(kc, e) ? !1 : dm.test(e) ? Sc[e] = !0 : (kc[e] = !0, !1);
}
function pm(e, t, n, r) {
  if (n !== null && n.type === 0) return !1;
  switch (typeof t) {
    case "function":
    case "symbol":
      return !0;
    case "boolean":
      return r ? !1 : n !== null ? !n.acceptsBooleans : (e = e.toLowerCase().slice(0, 5), e !== "data-" && e !== "aria-");
    default:
      return !1;
  }
}
function hm(e, t, n, r) {
  if (t === null || typeof t > "u" || pm(e, t, n, r)) return !0;
  if (r) return !1;
  if (n !== null) switch (n.type) {
    case 3:
      return !t;
    case 4:
      return t === !1;
    case 5:
      return isNaN(t);
    case 6:
      return isNaN(t) || 1 > t;
  }
  return !1;
}
function Ne(e, t, n, r, i, o, s) {
  this.acceptsBooleans = t === 2 || t === 3 || t === 4, this.attributeName = r, this.attributeNamespace = i, this.mustUseProperty = n, this.propertyName = e, this.type = t, this.sanitizeURL = o, this.removeEmptyString = s;
}
var be = {};
"children dangerouslySetInnerHTML defaultValue defaultChecked innerHTML suppressContentEditableWarning suppressHydrationWarning style".split(" ").forEach(function(e) {
  be[e] = new Ne(e, 0, !1, e, null, !1, !1);
});
[["acceptCharset", "accept-charset"], ["className", "class"], ["htmlFor", "for"], ["httpEquiv", "http-equiv"]].forEach(function(e) {
  var t = e[0];
  be[t] = new Ne(t, 1, !1, e[1], null, !1, !1);
});
["contentEditable", "draggable", "spellCheck", "value"].forEach(function(e) {
  be[e] = new Ne(e, 2, !1, e.toLowerCase(), null, !1, !1);
});
["autoReverse", "externalResourcesRequired", "focusable", "preserveAlpha"].forEach(function(e) {
  be[e] = new Ne(e, 2, !1, e, null, !1, !1);
});
"allowFullScreen async autoFocus autoPlay controls default defer disabled disablePictureInPicture disableRemotePlayback formNoValidate hidden loop noModule noValidate open playsInline readOnly required reversed scoped seamless itemScope".split(" ").forEach(function(e) {
  be[e] = new Ne(e, 3, !1, e.toLowerCase(), null, !1, !1);
});
["checked", "multiple", "muted", "selected"].forEach(function(e) {
  be[e] = new Ne(e, 3, !0, e, null, !1, !1);
});
["capture", "download"].forEach(function(e) {
  be[e] = new Ne(e, 4, !1, e, null, !1, !1);
});
["cols", "rows", "size", "span"].forEach(function(e) {
  be[e] = new Ne(e, 6, !1, e, null, !1, !1);
});
["rowSpan", "start"].forEach(function(e) {
  be[e] = new Ne(e, 5, !1, e.toLowerCase(), null, !1, !1);
});
var aa = /[\-:]([a-z])/g;
function ca(e) {
  return e[1].toUpperCase();
}
"accent-height alignment-baseline arabic-form baseline-shift cap-height clip-path clip-rule color-interpolation color-interpolation-filters color-profile color-rendering dominant-baseline enable-background fill-opacity fill-rule flood-color flood-opacity font-family font-size font-size-adjust font-stretch font-style font-variant font-weight glyph-name glyph-orientation-horizontal glyph-orientation-vertical horiz-adv-x horiz-origin-x image-rendering letter-spacing lighting-color marker-end marker-mid marker-start overline-position overline-thickness paint-order panose-1 pointer-events rendering-intent shape-rendering stop-color stop-opacity strikethrough-position strikethrough-thickness stroke-dasharray stroke-dashoffset stroke-linecap stroke-linejoin stroke-miterlimit stroke-opacity stroke-width text-anchor text-decoration text-rendering underline-position underline-thickness unicode-bidi unicode-range units-per-em v-alphabetic v-hanging v-ideographic v-mathematical vector-effect vert-adv-y vert-origin-x vert-origin-y word-spacing writing-mode xmlns:xlink x-height".split(" ").forEach(function(e) {
  var t = e.replace(
    aa,
    ca
  );
  be[t] = new Ne(t, 1, !1, e, null, !1, !1);
});
"xlink:actuate xlink:arcrole xlink:role xlink:show xlink:title xlink:type".split(" ").forEach(function(e) {
  var t = e.replace(aa, ca);
  be[t] = new Ne(t, 1, !1, e, "http://www.w3.org/1999/xlink", !1, !1);
});
["xml:base", "xml:lang", "xml:space"].forEach(function(e) {
  var t = e.replace(aa, ca);
  be[t] = new Ne(t, 1, !1, e, "http://www.w3.org/XML/1998/namespace", !1, !1);
});
["tabIndex", "crossOrigin"].forEach(function(e) {
  be[e] = new Ne(e, 1, !1, e.toLowerCase(), null, !1, !1);
});
be.xlinkHref = new Ne("xlinkHref", 1, !1, "xlink:href", "http://www.w3.org/1999/xlink", !0, !1);
["src", "href", "action", "formAction"].forEach(function(e) {
  be[e] = new Ne(e, 1, !1, e.toLowerCase(), null, !0, !0);
});
function ua(e, t, n, r) {
  var i = be.hasOwnProperty(t) ? be[t] : null;
  (i !== null ? i.type !== 0 : r || !(2 < t.length) || t[0] !== "o" && t[0] !== "O" || t[1] !== "n" && t[1] !== "N") && (hm(t, n, i, r) && (n = null), r || i === null ? fm(t) && (n === null ? e.removeAttribute(t) : e.setAttribute(t, "" + n)) : i.mustUseProperty ? e[i.propertyName] = n === null ? i.type === 3 ? !1 : "" : n : (t = i.attributeName, r = i.attributeNamespace, n === null ? e.removeAttribute(t) : (i = i.type, n = i === 3 || i === 4 && n === !0 ? "" : "" + n, r ? e.setAttributeNS(r, t, n) : e.setAttribute(t, n))));
}
var Tt = um.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED, zi = Symbol.for("react.element"), $n = Symbol.for("react.portal"), Rn = Symbol.for("react.fragment"), da = Symbol.for("react.strict_mode"), sl = Symbol.for("react.profiler"), Ud = Symbol.for("react.provider"), Vd = Symbol.for("react.context"), fa = Symbol.for("react.forward_ref"), ll = Symbol.for("react.suspense"), al = Symbol.for("react.suspense_list"), pa = Symbol.for("react.memo"), Rt = Symbol.for("react.lazy"), Kd = Symbol.for("react.offscreen"), Cc = Symbol.iterator;
function gr(e) {
  return e === null || typeof e != "object" ? null : (e = Cc && e[Cc] || e["@@iterator"], typeof e == "function" ? e : null);
}
var le = Object.assign, ys;
function Lr(e) {
  if (ys === void 0) try {
    throw Error();
  } catch (n) {
    var t = n.stack.trim().match(/\n( *(at )?)/);
    ys = t && t[1] || "";
  }
  return `
` + ys + e;
}
var xs = !1;
function bs(e, t) {
  if (!e || xs) return "";
  xs = !0;
  var n = Error.prepareStackTrace;
  Error.prepareStackTrace = void 0;
  try {
    if (t) if (t = function() {
      throw Error();
    }, Object.defineProperty(t.prototype, "props", { set: function() {
      throw Error();
    } }), typeof Reflect == "object" && Reflect.construct) {
      try {
        Reflect.construct(t, []);
      } catch (u) {
        var r = u;
      }
      Reflect.construct(e, [], t);
    } else {
      try {
        t.call();
      } catch (u) {
        r = u;
      }
      e.call(t.prototype);
    }
    else {
      try {
        throw Error();
      } catch (u) {
        r = u;
      }
      e();
    }
  } catch (u) {
    if (u && r && typeof u.stack == "string") {
      for (var i = u.stack.split(`
`), o = r.stack.split(`
`), s = i.length - 1, l = o.length - 1; 1 <= s && 0 <= l && i[s] !== o[l]; ) l--;
      for (; 1 <= s && 0 <= l; s--, l--) if (i[s] !== o[l]) {
        if (s !== 1 || l !== 1)
          do
            if (s--, l--, 0 > l || i[s] !== o[l]) {
              var a = `
` + i[s].replace(" at new ", " at ");
              return e.displayName && a.includes("<anonymous>") && (a = a.replace("<anonymous>", e.displayName)), a;
            }
          while (1 <= s && 0 <= l);
        break;
      }
    }
  } finally {
    xs = !1, Error.prepareStackTrace = n;
  }
  return (e = e ? e.displayName || e.name : "") ? Lr(e) : "";
}
function mm(e) {
  switch (e.tag) {
    case 5:
      return Lr(e.type);
    case 16:
      return Lr("Lazy");
    case 13:
      return Lr("Suspense");
    case 19:
      return Lr("SuspenseList");
    case 0:
    case 2:
    case 15:
      return e = bs(e.type, !1), e;
    case 11:
      return e = bs(e.type.render, !1), e;
    case 1:
      return e = bs(e.type, !0), e;
    default:
      return "";
  }
}
function cl(e) {
  if (e == null) return null;
  if (typeof e == "function") return e.displayName || e.name || null;
  if (typeof e == "string") return e;
  switch (e) {
    case Rn:
      return "Fragment";
    case $n:
      return "Portal";
    case sl:
      return "Profiler";
    case da:
      return "StrictMode";
    case ll:
      return "Suspense";
    case al:
      return "SuspenseList";
  }
  if (typeof e == "object") switch (e.$$typeof) {
    case Vd:
      return (e.displayName || "Context") + ".Consumer";
    case Ud:
      return (e._context.displayName || "Context") + ".Provider";
    case fa:
      var t = e.render;
      return e = e.displayName, e || (e = t.displayName || t.name || "", e = e !== "" ? "ForwardRef(" + e + ")" : "ForwardRef"), e;
    case pa:
      return t = e.displayName || null, t !== null ? t : cl(e.type) || "Memo";
    case Rt:
      t = e._payload, e = e._init;
      try {
        return cl(e(t));
      } catch {
      }
  }
  return null;
}
function gm(e) {
  var t = e.type;
  switch (e.tag) {
    case 24:
      return "Cache";
    case 9:
      return (t.displayName || "Context") + ".Consumer";
    case 10:
      return (t._context.displayName || "Context") + ".Provider";
    case 18:
      return "DehydratedFragment";
    case 11:
      return e = t.render, e = e.displayName || e.name || "", t.displayName || (e !== "" ? "ForwardRef(" + e + ")" : "ForwardRef");
    case 7:
      return "Fragment";
    case 5:
      return t;
    case 4:
      return "Portal";
    case 3:
      return "Root";
    case 6:
      return "Text";
    case 16:
      return cl(t);
    case 8:
      return t === da ? "StrictMode" : "Mode";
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
      if (typeof t == "function") return t.displayName || t.name || null;
      if (typeof t == "string") return t;
  }
  return null;
}
function Gt(e) {
  switch (typeof e) {
    case "boolean":
    case "number":
    case "string":
    case "undefined":
      return e;
    case "object":
      return e;
    default:
      return "";
  }
}
function Qd(e) {
  var t = e.type;
  return (e = e.nodeName) && e.toLowerCase() === "input" && (t === "checkbox" || t === "radio");
}
function vm(e) {
  var t = Qd(e) ? "checked" : "value", n = Object.getOwnPropertyDescriptor(e.constructor.prototype, t), r = "" + e[t];
  if (!e.hasOwnProperty(t) && typeof n < "u" && typeof n.get == "function" && typeof n.set == "function") {
    var i = n.get, o = n.set;
    return Object.defineProperty(e, t, { configurable: !0, get: function() {
      return i.call(this);
    }, set: function(s) {
      r = "" + s, o.call(this, s);
    } }), Object.defineProperty(e, t, { enumerable: n.enumerable }), { getValue: function() {
      return r;
    }, setValue: function(s) {
      r = "" + s;
    }, stopTracking: function() {
      e._valueTracker = null, delete e[t];
    } };
  }
}
function ji(e) {
  e._valueTracker || (e._valueTracker = vm(e));
}
function Yd(e) {
  if (!e) return !1;
  var t = e._valueTracker;
  if (!t) return !0;
  var n = t.getValue(), r = "";
  return e && (r = Qd(e) ? e.checked ? "true" : "false" : e.value), e = r, e !== n ? (t.setValue(e), !0) : !1;
}
function ho(e) {
  if (e = e || (typeof document < "u" ? document : void 0), typeof e > "u") return null;
  try {
    return e.activeElement || e.body;
  } catch {
    return e.body;
  }
}
function ul(e, t) {
  var n = t.checked;
  return le({}, t, { defaultChecked: void 0, defaultValue: void 0, value: void 0, checked: n ?? e._wrapperState.initialChecked });
}
function Ec(e, t) {
  var n = t.defaultValue == null ? "" : t.defaultValue, r = t.checked != null ? t.checked : t.defaultChecked;
  n = Gt(t.value != null ? t.value : n), e._wrapperState = { initialChecked: r, initialValue: n, controlled: t.type === "checkbox" || t.type === "radio" ? t.checked != null : t.value != null };
}
function Gd(e, t) {
  t = t.checked, t != null && ua(e, "checked", t, !1);
}
function dl(e, t) {
  Gd(e, t);
  var n = Gt(t.value), r = t.type;
  if (n != null) r === "number" ? (n === 0 && e.value === "" || e.value != n) && (e.value = "" + n) : e.value !== "" + n && (e.value = "" + n);
  else if (r === "submit" || r === "reset") {
    e.removeAttribute("value");
    return;
  }
  t.hasOwnProperty("value") ? fl(e, t.type, n) : t.hasOwnProperty("defaultValue") && fl(e, t.type, Gt(t.defaultValue)), t.checked == null && t.defaultChecked != null && (e.defaultChecked = !!t.defaultChecked);
}
function zc(e, t, n) {
  if (t.hasOwnProperty("value") || t.hasOwnProperty("defaultValue")) {
    var r = t.type;
    if (!(r !== "submit" && r !== "reset" || t.value !== void 0 && t.value !== null)) return;
    t = "" + e._wrapperState.initialValue, n || t === e.value || (e.value = t), e.defaultValue = t;
  }
  n = e.name, n !== "" && (e.name = ""), e.defaultChecked = !!e._wrapperState.initialChecked, n !== "" && (e.name = n);
}
function fl(e, t, n) {
  (t !== "number" || ho(e.ownerDocument) !== e) && (n == null ? e.defaultValue = "" + e._wrapperState.initialValue : e.defaultValue !== "" + n && (e.defaultValue = "" + n));
}
var Pr = Array.isArray;
function Yn(e, t, n, r) {
  if (e = e.options, t) {
    t = {};
    for (var i = 0; i < n.length; i++) t["$" + n[i]] = !0;
    for (n = 0; n < e.length; n++) i = t.hasOwnProperty("$" + e[n].value), e[n].selected !== i && (e[n].selected = i), i && r && (e[n].defaultSelected = !0);
  } else {
    for (n = "" + Gt(n), t = null, i = 0; i < e.length; i++) {
      if (e[i].value === n) {
        e[i].selected = !0, r && (e[i].defaultSelected = !0);
        return;
      }
      t !== null || e[i].disabled || (t = e[i]);
    }
    t !== null && (t.selected = !0);
  }
}
function pl(e, t) {
  if (t.dangerouslySetInnerHTML != null) throw Error(_(91));
  return le({}, t, { value: void 0, defaultValue: void 0, children: "" + e._wrapperState.initialValue });
}
function jc(e, t) {
  var n = t.value;
  if (n == null) {
    if (n = t.children, t = t.defaultValue, n != null) {
      if (t != null) throw Error(_(92));
      if (Pr(n)) {
        if (1 < n.length) throw Error(_(93));
        n = n[0];
      }
      t = n;
    }
    t == null && (t = ""), n = t;
  }
  e._wrapperState = { initialValue: Gt(n) };
}
function qd(e, t) {
  var n = Gt(t.value), r = Gt(t.defaultValue);
  n != null && (n = "" + n, n !== e.value && (e.value = n), t.defaultValue == null && e.defaultValue !== n && (e.defaultValue = n)), r != null && (e.defaultValue = "" + r);
}
function Nc(e) {
  var t = e.textContent;
  t === e._wrapperState.initialValue && t !== "" && t !== null && (e.value = t);
}
function Xd(e) {
  switch (e) {
    case "svg":
      return "http://www.w3.org/2000/svg";
    case "math":
      return "http://www.w3.org/1998/Math/MathML";
    default:
      return "http://www.w3.org/1999/xhtml";
  }
}
function hl(e, t) {
  return e == null || e === "http://www.w3.org/1999/xhtml" ? Xd(t) : e === "http://www.w3.org/2000/svg" && t === "foreignObject" ? "http://www.w3.org/1999/xhtml" : e;
}
var Ni, Zd = function(e) {
  return typeof MSApp < "u" && MSApp.execUnsafeLocalFunction ? function(t, n, r, i) {
    MSApp.execUnsafeLocalFunction(function() {
      return e(t, n, r, i);
    });
  } : e;
}(function(e, t) {
  if (e.namespaceURI !== "http://www.w3.org/2000/svg" || "innerHTML" in e) e.innerHTML = t;
  else {
    for (Ni = Ni || document.createElement("div"), Ni.innerHTML = "<svg>" + t.valueOf().toString() + "</svg>", t = Ni.firstChild; e.firstChild; ) e.removeChild(e.firstChild);
    for (; t.firstChild; ) e.appendChild(t.firstChild);
  }
});
function Gr(e, t) {
  if (t) {
    var n = e.firstChild;
    if (n && n === e.lastChild && n.nodeType === 3) {
      n.nodeValue = t;
      return;
    }
  }
  e.textContent = t;
}
var Dr = {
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
}, ym = ["Webkit", "ms", "Moz", "O"];
Object.keys(Dr).forEach(function(e) {
  ym.forEach(function(t) {
    t = t + e.charAt(0).toUpperCase() + e.substring(1), Dr[t] = Dr[e];
  });
});
function Jd(e, t, n) {
  return t == null || typeof t == "boolean" || t === "" ? "" : n || typeof t != "number" || t === 0 || Dr.hasOwnProperty(e) && Dr[e] ? ("" + t).trim() : t + "px";
}
function ef(e, t) {
  e = e.style;
  for (var n in t) if (t.hasOwnProperty(n)) {
    var r = n.indexOf("--") === 0, i = Jd(n, t[n], r);
    n === "float" && (n = "cssFloat"), r ? e.setProperty(n, i) : e[n] = i;
  }
}
var xm = le({ menuitem: !0 }, { area: !0, base: !0, br: !0, col: !0, embed: !0, hr: !0, img: !0, input: !0, keygen: !0, link: !0, meta: !0, param: !0, source: !0, track: !0, wbr: !0 });
function ml(e, t) {
  if (t) {
    if (xm[e] && (t.children != null || t.dangerouslySetInnerHTML != null)) throw Error(_(137, e));
    if (t.dangerouslySetInnerHTML != null) {
      if (t.children != null) throw Error(_(60));
      if (typeof t.dangerouslySetInnerHTML != "object" || !("__html" in t.dangerouslySetInnerHTML)) throw Error(_(61));
    }
    if (t.style != null && typeof t.style != "object") throw Error(_(62));
  }
}
function gl(e, t) {
  if (e.indexOf("-") === -1) return typeof t.is == "string";
  switch (e) {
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
var vl = null;
function ha(e) {
  return e = e.target || e.srcElement || window, e.correspondingUseElement && (e = e.correspondingUseElement), e.nodeType === 3 ? e.parentNode : e;
}
var yl = null, Gn = null, qn = null;
function Mc(e) {
  if (e = vi(e)) {
    if (typeof yl != "function") throw Error(_(280));
    var t = e.stateNode;
    t && (t = qo(t), yl(e.stateNode, e.type, t));
  }
}
function tf(e) {
  Gn ? qn ? qn.push(e) : qn = [e] : Gn = e;
}
function nf() {
  if (Gn) {
    var e = Gn, t = qn;
    if (qn = Gn = null, Mc(e), t) for (e = 0; e < t.length; e++) Mc(t[e]);
  }
}
function rf(e, t) {
  return e(t);
}
function of() {
}
var ws = !1;
function sf(e, t, n) {
  if (ws) return e(t, n);
  ws = !0;
  try {
    return rf(e, t, n);
  } finally {
    ws = !1, (Gn !== null || qn !== null) && (of(), nf());
  }
}
function qr(e, t) {
  var n = e.stateNode;
  if (n === null) return null;
  var r = qo(n);
  if (r === null) return null;
  n = r[t];
  e: switch (t) {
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
      (r = !r.disabled) || (e = e.type, r = !(e === "button" || e === "input" || e === "select" || e === "textarea")), e = !r;
      break e;
    default:
      e = !1;
  }
  if (e) return null;
  if (n && typeof n != "function") throw Error(_(231, t, typeof n));
  return n;
}
var xl = !1;
if (zt) try {
  var vr = {};
  Object.defineProperty(vr, "passive", { get: function() {
    xl = !0;
  } }), window.addEventListener("test", vr, vr), window.removeEventListener("test", vr, vr);
} catch {
  xl = !1;
}
function bm(e, t, n, r, i, o, s, l, a) {
  var u = Array.prototype.slice.call(arguments, 3);
  try {
    t.apply(n, u);
  } catch (p) {
    this.onError(p);
  }
}
var Ar = !1, mo = null, go = !1, bl = null, wm = { onError: function(e) {
  Ar = !0, mo = e;
} };
function km(e, t, n, r, i, o, s, l, a) {
  Ar = !1, mo = null, bm.apply(wm, arguments);
}
function Sm(e, t, n, r, i, o, s, l, a) {
  if (km.apply(this, arguments), Ar) {
    if (Ar) {
      var u = mo;
      Ar = !1, mo = null;
    } else throw Error(_(198));
    go || (go = !0, bl = u);
  }
}
function En(e) {
  var t = e, n = e;
  if (e.alternate) for (; t.return; ) t = t.return;
  else {
    e = t;
    do
      t = e, t.flags & 4098 && (n = t.return), e = t.return;
    while (e);
  }
  return t.tag === 3 ? n : null;
}
function lf(e) {
  if (e.tag === 13) {
    var t = e.memoizedState;
    if (t === null && (e = e.alternate, e !== null && (t = e.memoizedState)), t !== null) return t.dehydrated;
  }
  return null;
}
function Tc(e) {
  if (En(e) !== e) throw Error(_(188));
}
function Cm(e) {
  var t = e.alternate;
  if (!t) {
    if (t = En(e), t === null) throw Error(_(188));
    return t !== e ? null : e;
  }
  for (var n = e, r = t; ; ) {
    var i = n.return;
    if (i === null) break;
    var o = i.alternate;
    if (o === null) {
      if (r = i.return, r !== null) {
        n = r;
        continue;
      }
      break;
    }
    if (i.child === o.child) {
      for (o = i.child; o; ) {
        if (o === n) return Tc(i), e;
        if (o === r) return Tc(i), t;
        o = o.sibling;
      }
      throw Error(_(188));
    }
    if (n.return !== r.return) n = i, r = o;
    else {
      for (var s = !1, l = i.child; l; ) {
        if (l === n) {
          s = !0, n = i, r = o;
          break;
        }
        if (l === r) {
          s = !0, r = i, n = o;
          break;
        }
        l = l.sibling;
      }
      if (!s) {
        for (l = o.child; l; ) {
          if (l === n) {
            s = !0, n = o, r = i;
            break;
          }
          if (l === r) {
            s = !0, r = o, n = i;
            break;
          }
          l = l.sibling;
        }
        if (!s) throw Error(_(189));
      }
    }
    if (n.alternate !== r) throw Error(_(190));
  }
  if (n.tag !== 3) throw Error(_(188));
  return n.stateNode.current === n ? e : t;
}
function af(e) {
  return e = Cm(e), e !== null ? cf(e) : null;
}
function cf(e) {
  if (e.tag === 5 || e.tag === 6) return e;
  for (e = e.child; e !== null; ) {
    var t = cf(e);
    if (t !== null) return t;
    e = e.sibling;
  }
  return null;
}
var uf = He.unstable_scheduleCallback, Lc = He.unstable_cancelCallback, Em = He.unstable_shouldYield, zm = He.unstable_requestPaint, de = He.unstable_now, jm = He.unstable_getCurrentPriorityLevel, ma = He.unstable_ImmediatePriority, df = He.unstable_UserBlockingPriority, vo = He.unstable_NormalPriority, Nm = He.unstable_LowPriority, ff = He.unstable_IdlePriority, Ko = null, mt = null;
function Mm(e) {
  if (mt && typeof mt.onCommitFiberRoot == "function") try {
    mt.onCommitFiberRoot(Ko, e, void 0, (e.current.flags & 128) === 128);
  } catch {
  }
}
var it = Math.clz32 ? Math.clz32 : Pm, Tm = Math.log, Lm = Math.LN2;
function Pm(e) {
  return e >>>= 0, e === 0 ? 32 : 31 - (Tm(e) / Lm | 0) | 0;
}
var Mi = 64, Ti = 4194304;
function $r(e) {
  switch (e & -e) {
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
      return e & 4194240;
    case 4194304:
    case 8388608:
    case 16777216:
    case 33554432:
    case 67108864:
      return e & 130023424;
    case 134217728:
      return 134217728;
    case 268435456:
      return 268435456;
    case 536870912:
      return 536870912;
    case 1073741824:
      return 1073741824;
    default:
      return e;
  }
}
function yo(e, t) {
  var n = e.pendingLanes;
  if (n === 0) return 0;
  var r = 0, i = e.suspendedLanes, o = e.pingedLanes, s = n & 268435455;
  if (s !== 0) {
    var l = s & ~i;
    l !== 0 ? r = $r(l) : (o &= s, o !== 0 && (r = $r(o)));
  } else s = n & ~i, s !== 0 ? r = $r(s) : o !== 0 && (r = $r(o));
  if (r === 0) return 0;
  if (t !== 0 && t !== r && !(t & i) && (i = r & -r, o = t & -t, i >= o || i === 16 && (o & 4194240) !== 0)) return t;
  if (r & 4 && (r |= n & 16), t = e.entangledLanes, t !== 0) for (e = e.entanglements, t &= r; 0 < t; ) n = 31 - it(t), i = 1 << n, r |= e[n], t &= ~i;
  return r;
}
function $m(e, t) {
  switch (e) {
    case 1:
    case 2:
    case 4:
      return t + 250;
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
      return t + 5e3;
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
function Rm(e, t) {
  for (var n = e.suspendedLanes, r = e.pingedLanes, i = e.expirationTimes, o = e.pendingLanes; 0 < o; ) {
    var s = 31 - it(o), l = 1 << s, a = i[s];
    a === -1 ? (!(l & n) || l & r) && (i[s] = $m(l, t)) : a <= t && (e.expiredLanes |= l), o &= ~l;
  }
}
function wl(e) {
  return e = e.pendingLanes & -1073741825, e !== 0 ? e : e & 1073741824 ? 1073741824 : 0;
}
function pf() {
  var e = Mi;
  return Mi <<= 1, !(Mi & 4194240) && (Mi = 64), e;
}
function ks(e) {
  for (var t = [], n = 0; 31 > n; n++) t.push(e);
  return t;
}
function mi(e, t, n) {
  e.pendingLanes |= t, t !== 536870912 && (e.suspendedLanes = 0, e.pingedLanes = 0), e = e.eventTimes, t = 31 - it(t), e[t] = n;
}
function _m(e, t) {
  var n = e.pendingLanes & ~t;
  e.pendingLanes = t, e.suspendedLanes = 0, e.pingedLanes = 0, e.expiredLanes &= t, e.mutableReadLanes &= t, e.entangledLanes &= t, t = e.entanglements;
  var r = e.eventTimes;
  for (e = e.expirationTimes; 0 < n; ) {
    var i = 31 - it(n), o = 1 << i;
    t[i] = 0, r[i] = -1, e[i] = -1, n &= ~o;
  }
}
function ga(e, t) {
  var n = e.entangledLanes |= t;
  for (e = e.entanglements; n; ) {
    var r = 31 - it(n), i = 1 << r;
    i & t | e[r] & t && (e[r] |= t), n &= ~i;
  }
}
var Z = 0;
function hf(e) {
  return e &= -e, 1 < e ? 4 < e ? e & 268435455 ? 16 : 536870912 : 4 : 1;
}
var mf, va, gf, vf, yf, kl = !1, Li = [], Ft = null, Wt = null, Bt = null, Xr = /* @__PURE__ */ new Map(), Zr = /* @__PURE__ */ new Map(), It = [], Im = "mousedown mouseup touchcancel touchend touchstart auxclick dblclick pointercancel pointerdown pointerup dragend dragstart drop compositionend compositionstart keydown keypress keyup input textInput copy cut paste click change contextmenu reset submit".split(" ");
function Pc(e, t) {
  switch (e) {
    case "focusin":
    case "focusout":
      Ft = null;
      break;
    case "dragenter":
    case "dragleave":
      Wt = null;
      break;
    case "mouseover":
    case "mouseout":
      Bt = null;
      break;
    case "pointerover":
    case "pointerout":
      Xr.delete(t.pointerId);
      break;
    case "gotpointercapture":
    case "lostpointercapture":
      Zr.delete(t.pointerId);
  }
}
function yr(e, t, n, r, i, o) {
  return e === null || e.nativeEvent !== o ? (e = { blockedOn: t, domEventName: n, eventSystemFlags: r, nativeEvent: o, targetContainers: [i] }, t !== null && (t = vi(t), t !== null && va(t)), e) : (e.eventSystemFlags |= r, t = e.targetContainers, i !== null && t.indexOf(i) === -1 && t.push(i), e);
}
function Dm(e, t, n, r, i) {
  switch (t) {
    case "focusin":
      return Ft = yr(Ft, e, t, n, r, i), !0;
    case "dragenter":
      return Wt = yr(Wt, e, t, n, r, i), !0;
    case "mouseover":
      return Bt = yr(Bt, e, t, n, r, i), !0;
    case "pointerover":
      var o = i.pointerId;
      return Xr.set(o, yr(Xr.get(o) || null, e, t, n, r, i)), !0;
    case "gotpointercapture":
      return o = i.pointerId, Zr.set(o, yr(Zr.get(o) || null, e, t, n, r, i)), !0;
  }
  return !1;
}
function xf(e) {
  var t = fn(e.target);
  if (t !== null) {
    var n = En(t);
    if (n !== null) {
      if (t = n.tag, t === 13) {
        if (t = lf(n), t !== null) {
          e.blockedOn = t, yf(e.priority, function() {
            gf(n);
          });
          return;
        }
      } else if (t === 3 && n.stateNode.current.memoizedState.isDehydrated) {
        e.blockedOn = n.tag === 3 ? n.stateNode.containerInfo : null;
        return;
      }
    }
  }
  e.blockedOn = null;
}
function eo(e) {
  if (e.blockedOn !== null) return !1;
  for (var t = e.targetContainers; 0 < t.length; ) {
    var n = Sl(e.domEventName, e.eventSystemFlags, t[0], e.nativeEvent);
    if (n === null) {
      n = e.nativeEvent;
      var r = new n.constructor(n.type, n);
      vl = r, n.target.dispatchEvent(r), vl = null;
    } else return t = vi(n), t !== null && va(t), e.blockedOn = n, !1;
    t.shift();
  }
  return !0;
}
function $c(e, t, n) {
  eo(e) && n.delete(t);
}
function Am() {
  kl = !1, Ft !== null && eo(Ft) && (Ft = null), Wt !== null && eo(Wt) && (Wt = null), Bt !== null && eo(Bt) && (Bt = null), Xr.forEach($c), Zr.forEach($c);
}
function xr(e, t) {
  e.blockedOn === t && (e.blockedOn = null, kl || (kl = !0, He.unstable_scheduleCallback(He.unstable_NormalPriority, Am)));
}
function Jr(e) {
  function t(i) {
    return xr(i, e);
  }
  if (0 < Li.length) {
    xr(Li[0], e);
    for (var n = 1; n < Li.length; n++) {
      var r = Li[n];
      r.blockedOn === e && (r.blockedOn = null);
    }
  }
  for (Ft !== null && xr(Ft, e), Wt !== null && xr(Wt, e), Bt !== null && xr(Bt, e), Xr.forEach(t), Zr.forEach(t), n = 0; n < It.length; n++) r = It[n], r.blockedOn === e && (r.blockedOn = null);
  for (; 0 < It.length && (n = It[0], n.blockedOn === null); ) xf(n), n.blockedOn === null && It.shift();
}
var Xn = Tt.ReactCurrentBatchConfig, xo = !0;
function Om(e, t, n, r) {
  var i = Z, o = Xn.transition;
  Xn.transition = null;
  try {
    Z = 1, ya(e, t, n, r);
  } finally {
    Z = i, Xn.transition = o;
  }
}
function Fm(e, t, n, r) {
  var i = Z, o = Xn.transition;
  Xn.transition = null;
  try {
    Z = 4, ya(e, t, n, r);
  } finally {
    Z = i, Xn.transition = o;
  }
}
function ya(e, t, n, r) {
  if (xo) {
    var i = Sl(e, t, n, r);
    if (i === null) Ps(e, t, r, bo, n), Pc(e, r);
    else if (Dm(i, e, t, n, r)) r.stopPropagation();
    else if (Pc(e, r), t & 4 && -1 < Im.indexOf(e)) {
      for (; i !== null; ) {
        var o = vi(i);
        if (o !== null && mf(o), o = Sl(e, t, n, r), o === null && Ps(e, t, r, bo, n), o === i) break;
        i = o;
      }
      i !== null && r.stopPropagation();
    } else Ps(e, t, r, null, n);
  }
}
var bo = null;
function Sl(e, t, n, r) {
  if (bo = null, e = ha(r), e = fn(e), e !== null) if (t = En(e), t === null) e = null;
  else if (n = t.tag, n === 13) {
    if (e = lf(t), e !== null) return e;
    e = null;
  } else if (n === 3) {
    if (t.stateNode.current.memoizedState.isDehydrated) return t.tag === 3 ? t.stateNode.containerInfo : null;
    e = null;
  } else t !== e && (e = null);
  return bo = e, null;
}
function bf(e) {
  switch (e) {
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
      switch (jm()) {
        case ma:
          return 1;
        case df:
          return 4;
        case vo:
        case Nm:
          return 16;
        case ff:
          return 536870912;
        default:
          return 16;
      }
    default:
      return 16;
  }
}
var At = null, xa = null, to = null;
function wf() {
  if (to) return to;
  var e, t = xa, n = t.length, r, i = "value" in At ? At.value : At.textContent, o = i.length;
  for (e = 0; e < n && t[e] === i[e]; e++) ;
  var s = n - e;
  for (r = 1; r <= s && t[n - r] === i[o - r]; r++) ;
  return to = i.slice(e, 1 < r ? 1 - r : void 0);
}
function no(e) {
  var t = e.keyCode;
  return "charCode" in e ? (e = e.charCode, e === 0 && t === 13 && (e = 13)) : e = t, e === 10 && (e = 13), 32 <= e || e === 13 ? e : 0;
}
function Pi() {
  return !0;
}
function Rc() {
  return !1;
}
function Ve(e) {
  function t(n, r, i, o, s) {
    this._reactName = n, this._targetInst = i, this.type = r, this.nativeEvent = o, this.target = s, this.currentTarget = null;
    for (var l in e) e.hasOwnProperty(l) && (n = e[l], this[l] = n ? n(o) : o[l]);
    return this.isDefaultPrevented = (o.defaultPrevented != null ? o.defaultPrevented : o.returnValue === !1) ? Pi : Rc, this.isPropagationStopped = Rc, this;
  }
  return le(t.prototype, { preventDefault: function() {
    this.defaultPrevented = !0;
    var n = this.nativeEvent;
    n && (n.preventDefault ? n.preventDefault() : typeof n.returnValue != "unknown" && (n.returnValue = !1), this.isDefaultPrevented = Pi);
  }, stopPropagation: function() {
    var n = this.nativeEvent;
    n && (n.stopPropagation ? n.stopPropagation() : typeof n.cancelBubble != "unknown" && (n.cancelBubble = !0), this.isPropagationStopped = Pi);
  }, persist: function() {
  }, isPersistent: Pi }), t;
}
var dr = { eventPhase: 0, bubbles: 0, cancelable: 0, timeStamp: function(e) {
  return e.timeStamp || Date.now();
}, defaultPrevented: 0, isTrusted: 0 }, ba = Ve(dr), gi = le({}, dr, { view: 0, detail: 0 }), Wm = Ve(gi), Ss, Cs, br, Qo = le({}, gi, { screenX: 0, screenY: 0, clientX: 0, clientY: 0, pageX: 0, pageY: 0, ctrlKey: 0, shiftKey: 0, altKey: 0, metaKey: 0, getModifierState: wa, button: 0, buttons: 0, relatedTarget: function(e) {
  return e.relatedTarget === void 0 ? e.fromElement === e.srcElement ? e.toElement : e.fromElement : e.relatedTarget;
}, movementX: function(e) {
  return "movementX" in e ? e.movementX : (e !== br && (br && e.type === "mousemove" ? (Ss = e.screenX - br.screenX, Cs = e.screenY - br.screenY) : Cs = Ss = 0, br = e), Ss);
}, movementY: function(e) {
  return "movementY" in e ? e.movementY : Cs;
} }), _c = Ve(Qo), Bm = le({}, Qo, { dataTransfer: 0 }), Hm = Ve(Bm), Um = le({}, gi, { relatedTarget: 0 }), Es = Ve(Um), Vm = le({}, dr, { animationName: 0, elapsedTime: 0, pseudoElement: 0 }), Km = Ve(Vm), Qm = le({}, dr, { clipboardData: function(e) {
  return "clipboardData" in e ? e.clipboardData : window.clipboardData;
} }), Ym = Ve(Qm), Gm = le({}, dr, { data: 0 }), Ic = Ve(Gm), qm = {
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
}, Xm = {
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
}, Zm = { Alt: "altKey", Control: "ctrlKey", Meta: "metaKey", Shift: "shiftKey" };
function Jm(e) {
  var t = this.nativeEvent;
  return t.getModifierState ? t.getModifierState(e) : (e = Zm[e]) ? !!t[e] : !1;
}
function wa() {
  return Jm;
}
var eg = le({}, gi, { key: function(e) {
  if (e.key) {
    var t = qm[e.key] || e.key;
    if (t !== "Unidentified") return t;
  }
  return e.type === "keypress" ? (e = no(e), e === 13 ? "Enter" : String.fromCharCode(e)) : e.type === "keydown" || e.type === "keyup" ? Xm[e.keyCode] || "Unidentified" : "";
}, code: 0, location: 0, ctrlKey: 0, shiftKey: 0, altKey: 0, metaKey: 0, repeat: 0, locale: 0, getModifierState: wa, charCode: function(e) {
  return e.type === "keypress" ? no(e) : 0;
}, keyCode: function(e) {
  return e.type === "keydown" || e.type === "keyup" ? e.keyCode : 0;
}, which: function(e) {
  return e.type === "keypress" ? no(e) : e.type === "keydown" || e.type === "keyup" ? e.keyCode : 0;
} }), tg = Ve(eg), ng = le({}, Qo, { pointerId: 0, width: 0, height: 0, pressure: 0, tangentialPressure: 0, tiltX: 0, tiltY: 0, twist: 0, pointerType: 0, isPrimary: 0 }), Dc = Ve(ng), rg = le({}, gi, { touches: 0, targetTouches: 0, changedTouches: 0, altKey: 0, metaKey: 0, ctrlKey: 0, shiftKey: 0, getModifierState: wa }), ig = Ve(rg), og = le({}, dr, { propertyName: 0, elapsedTime: 0, pseudoElement: 0 }), sg = Ve(og), lg = le({}, Qo, {
  deltaX: function(e) {
    return "deltaX" in e ? e.deltaX : "wheelDeltaX" in e ? -e.wheelDeltaX : 0;
  },
  deltaY: function(e) {
    return "deltaY" in e ? e.deltaY : "wheelDeltaY" in e ? -e.wheelDeltaY : "wheelDelta" in e ? -e.wheelDelta : 0;
  },
  deltaZ: 0,
  deltaMode: 0
}), ag = Ve(lg), cg = [9, 13, 27, 32], ka = zt && "CompositionEvent" in window, Or = null;
zt && "documentMode" in document && (Or = document.documentMode);
var ug = zt && "TextEvent" in window && !Or, kf = zt && (!ka || Or && 8 < Or && 11 >= Or), Ac = " ", Oc = !1;
function Sf(e, t) {
  switch (e) {
    case "keyup":
      return cg.indexOf(t.keyCode) !== -1;
    case "keydown":
      return t.keyCode !== 229;
    case "keypress":
    case "mousedown":
    case "focusout":
      return !0;
    default:
      return !1;
  }
}
function Cf(e) {
  return e = e.detail, typeof e == "object" && "data" in e ? e.data : null;
}
var _n = !1;
function dg(e, t) {
  switch (e) {
    case "compositionend":
      return Cf(t);
    case "keypress":
      return t.which !== 32 ? null : (Oc = !0, Ac);
    case "textInput":
      return e = t.data, e === Ac && Oc ? null : e;
    default:
      return null;
  }
}
function fg(e, t) {
  if (_n) return e === "compositionend" || !ka && Sf(e, t) ? (e = wf(), to = xa = At = null, _n = !1, e) : null;
  switch (e) {
    case "paste":
      return null;
    case "keypress":
      if (!(t.ctrlKey || t.altKey || t.metaKey) || t.ctrlKey && t.altKey) {
        if (t.char && 1 < t.char.length) return t.char;
        if (t.which) return String.fromCharCode(t.which);
      }
      return null;
    case "compositionend":
      return kf && t.locale !== "ko" ? null : t.data;
    default:
      return null;
  }
}
var pg = { color: !0, date: !0, datetime: !0, "datetime-local": !0, email: !0, month: !0, number: !0, password: !0, range: !0, search: !0, tel: !0, text: !0, time: !0, url: !0, week: !0 };
function Fc(e) {
  var t = e && e.nodeName && e.nodeName.toLowerCase();
  return t === "input" ? !!pg[e.type] : t === "textarea";
}
function Ef(e, t, n, r) {
  tf(r), t = wo(t, "onChange"), 0 < t.length && (n = new ba("onChange", "change", null, n, r), e.push({ event: n, listeners: t }));
}
var Fr = null, ei = null;
function hg(e) {
  If(e, 0);
}
function Yo(e) {
  var t = An(e);
  if (Yd(t)) return e;
}
function mg(e, t) {
  if (e === "change") return t;
}
var zf = !1;
if (zt) {
  var zs;
  if (zt) {
    var js = "oninput" in document;
    if (!js) {
      var Wc = document.createElement("div");
      Wc.setAttribute("oninput", "return;"), js = typeof Wc.oninput == "function";
    }
    zs = js;
  } else zs = !1;
  zf = zs && (!document.documentMode || 9 < document.documentMode);
}
function Bc() {
  Fr && (Fr.detachEvent("onpropertychange", jf), ei = Fr = null);
}
function jf(e) {
  if (e.propertyName === "value" && Yo(ei)) {
    var t = [];
    Ef(t, ei, e, ha(e)), sf(hg, t);
  }
}
function gg(e, t, n) {
  e === "focusin" ? (Bc(), Fr = t, ei = n, Fr.attachEvent("onpropertychange", jf)) : e === "focusout" && Bc();
}
function vg(e) {
  if (e === "selectionchange" || e === "keyup" || e === "keydown") return Yo(ei);
}
function yg(e, t) {
  if (e === "click") return Yo(t);
}
function xg(e, t) {
  if (e === "input" || e === "change") return Yo(t);
}
function bg(e, t) {
  return e === t && (e !== 0 || 1 / e === 1 / t) || e !== e && t !== t;
}
var st = typeof Object.is == "function" ? Object.is : bg;
function ti(e, t) {
  if (st(e, t)) return !0;
  if (typeof e != "object" || e === null || typeof t != "object" || t === null) return !1;
  var n = Object.keys(e), r = Object.keys(t);
  if (n.length !== r.length) return !1;
  for (r = 0; r < n.length; r++) {
    var i = n[r];
    if (!ol.call(t, i) || !st(e[i], t[i])) return !1;
  }
  return !0;
}
function Hc(e) {
  for (; e && e.firstChild; ) e = e.firstChild;
  return e;
}
function Uc(e, t) {
  var n = Hc(e);
  e = 0;
  for (var r; n; ) {
    if (n.nodeType === 3) {
      if (r = e + n.textContent.length, e <= t && r >= t) return { node: n, offset: t - e };
      e = r;
    }
    e: {
      for (; n; ) {
        if (n.nextSibling) {
          n = n.nextSibling;
          break e;
        }
        n = n.parentNode;
      }
      n = void 0;
    }
    n = Hc(n);
  }
}
function Nf(e, t) {
  return e && t ? e === t ? !0 : e && e.nodeType === 3 ? !1 : t && t.nodeType === 3 ? Nf(e, t.parentNode) : "contains" in e ? e.contains(t) : e.compareDocumentPosition ? !!(e.compareDocumentPosition(t) & 16) : !1 : !1;
}
function Mf() {
  for (var e = window, t = ho(); t instanceof e.HTMLIFrameElement; ) {
    try {
      var n = typeof t.contentWindow.location.href == "string";
    } catch {
      n = !1;
    }
    if (n) e = t.contentWindow;
    else break;
    t = ho(e.document);
  }
  return t;
}
function Sa(e) {
  var t = e && e.nodeName && e.nodeName.toLowerCase();
  return t && (t === "input" && (e.type === "text" || e.type === "search" || e.type === "tel" || e.type === "url" || e.type === "password") || t === "textarea" || e.contentEditable === "true");
}
function wg(e) {
  var t = Mf(), n = e.focusedElem, r = e.selectionRange;
  if (t !== n && n && n.ownerDocument && Nf(n.ownerDocument.documentElement, n)) {
    if (r !== null && Sa(n)) {
      if (t = r.start, e = r.end, e === void 0 && (e = t), "selectionStart" in n) n.selectionStart = t, n.selectionEnd = Math.min(e, n.value.length);
      else if (e = (t = n.ownerDocument || document) && t.defaultView || window, e.getSelection) {
        e = e.getSelection();
        var i = n.textContent.length, o = Math.min(r.start, i);
        r = r.end === void 0 ? o : Math.min(r.end, i), !e.extend && o > r && (i = r, r = o, o = i), i = Uc(n, o);
        var s = Uc(
          n,
          r
        );
        i && s && (e.rangeCount !== 1 || e.anchorNode !== i.node || e.anchorOffset !== i.offset || e.focusNode !== s.node || e.focusOffset !== s.offset) && (t = t.createRange(), t.setStart(i.node, i.offset), e.removeAllRanges(), o > r ? (e.addRange(t), e.extend(s.node, s.offset)) : (t.setEnd(s.node, s.offset), e.addRange(t)));
      }
    }
    for (t = [], e = n; e = e.parentNode; ) e.nodeType === 1 && t.push({ element: e, left: e.scrollLeft, top: e.scrollTop });
    for (typeof n.focus == "function" && n.focus(), n = 0; n < t.length; n++) e = t[n], e.element.scrollLeft = e.left, e.element.scrollTop = e.top;
  }
}
var kg = zt && "documentMode" in document && 11 >= document.documentMode, In = null, Cl = null, Wr = null, El = !1;
function Vc(e, t, n) {
  var r = n.window === n ? n.document : n.nodeType === 9 ? n : n.ownerDocument;
  El || In == null || In !== ho(r) || (r = In, "selectionStart" in r && Sa(r) ? r = { start: r.selectionStart, end: r.selectionEnd } : (r = (r.ownerDocument && r.ownerDocument.defaultView || window).getSelection(), r = { anchorNode: r.anchorNode, anchorOffset: r.anchorOffset, focusNode: r.focusNode, focusOffset: r.focusOffset }), Wr && ti(Wr, r) || (Wr = r, r = wo(Cl, "onSelect"), 0 < r.length && (t = new ba("onSelect", "select", null, t, n), e.push({ event: t, listeners: r }), t.target = In)));
}
function $i(e, t) {
  var n = {};
  return n[e.toLowerCase()] = t.toLowerCase(), n["Webkit" + e] = "webkit" + t, n["Moz" + e] = "moz" + t, n;
}
var Dn = { animationend: $i("Animation", "AnimationEnd"), animationiteration: $i("Animation", "AnimationIteration"), animationstart: $i("Animation", "AnimationStart"), transitionend: $i("Transition", "TransitionEnd") }, Ns = {}, Tf = {};
zt && (Tf = document.createElement("div").style, "AnimationEvent" in window || (delete Dn.animationend.animation, delete Dn.animationiteration.animation, delete Dn.animationstart.animation), "TransitionEvent" in window || delete Dn.transitionend.transition);
function Go(e) {
  if (Ns[e]) return Ns[e];
  if (!Dn[e]) return e;
  var t = Dn[e], n;
  for (n in t) if (t.hasOwnProperty(n) && n in Tf) return Ns[e] = t[n];
  return e;
}
var Lf = Go("animationend"), Pf = Go("animationiteration"), $f = Go("animationstart"), Rf = Go("transitionend"), _f = /* @__PURE__ */ new Map(), Kc = "abort auxClick cancel canPlay canPlayThrough click close contextMenu copy cut drag dragEnd dragEnter dragExit dragLeave dragOver dragStart drop durationChange emptied encrypted ended error gotPointerCapture input invalid keyDown keyPress keyUp load loadedData loadedMetadata loadStart lostPointerCapture mouseDown mouseMove mouseOut mouseOver mouseUp paste pause play playing pointerCancel pointerDown pointerMove pointerOut pointerOver pointerUp progress rateChange reset resize seeked seeking stalled submit suspend timeUpdate touchCancel touchEnd touchStart volumeChange scroll toggle touchMove waiting wheel".split(" ");
function Zt(e, t) {
  _f.set(e, t), Cn(t, [e]);
}
for (var Ms = 0; Ms < Kc.length; Ms++) {
  var Ts = Kc[Ms], Sg = Ts.toLowerCase(), Cg = Ts[0].toUpperCase() + Ts.slice(1);
  Zt(Sg, "on" + Cg);
}
Zt(Lf, "onAnimationEnd");
Zt(Pf, "onAnimationIteration");
Zt($f, "onAnimationStart");
Zt("dblclick", "onDoubleClick");
Zt("focusin", "onFocus");
Zt("focusout", "onBlur");
Zt(Rf, "onTransitionEnd");
nr("onMouseEnter", ["mouseout", "mouseover"]);
nr("onMouseLeave", ["mouseout", "mouseover"]);
nr("onPointerEnter", ["pointerout", "pointerover"]);
nr("onPointerLeave", ["pointerout", "pointerover"]);
Cn("onChange", "change click focusin focusout input keydown keyup selectionchange".split(" "));
Cn("onSelect", "focusout contextmenu dragend focusin keydown keyup mousedown mouseup selectionchange".split(" "));
Cn("onBeforeInput", ["compositionend", "keypress", "textInput", "paste"]);
Cn("onCompositionEnd", "compositionend focusout keydown keypress keyup mousedown".split(" "));
Cn("onCompositionStart", "compositionstart focusout keydown keypress keyup mousedown".split(" "));
Cn("onCompositionUpdate", "compositionupdate focusout keydown keypress keyup mousedown".split(" "));
var Rr = "abort canplay canplaythrough durationchange emptied encrypted ended error loadeddata loadedmetadata loadstart pause play playing progress ratechange resize seeked seeking stalled suspend timeupdate volumechange waiting".split(" "), Eg = new Set("cancel close invalid load scroll toggle".split(" ").concat(Rr));
function Qc(e, t, n) {
  var r = e.type || "unknown-event";
  e.currentTarget = n, Sm(r, t, void 0, e), e.currentTarget = null;
}
function If(e, t) {
  t = (t & 4) !== 0;
  for (var n = 0; n < e.length; n++) {
    var r = e[n], i = r.event;
    r = r.listeners;
    e: {
      var o = void 0;
      if (t) for (var s = r.length - 1; 0 <= s; s--) {
        var l = r[s], a = l.instance, u = l.currentTarget;
        if (l = l.listener, a !== o && i.isPropagationStopped()) break e;
        Qc(i, l, u), o = a;
      }
      else for (s = 0; s < r.length; s++) {
        if (l = r[s], a = l.instance, u = l.currentTarget, l = l.listener, a !== o && i.isPropagationStopped()) break e;
        Qc(i, l, u), o = a;
      }
    }
  }
  if (go) throw e = bl, go = !1, bl = null, e;
}
function ee(e, t) {
  var n = t[Tl];
  n === void 0 && (n = t[Tl] = /* @__PURE__ */ new Set());
  var r = e + "__bubble";
  n.has(r) || (Df(t, e, 2, !1), n.add(r));
}
function Ls(e, t, n) {
  var r = 0;
  t && (r |= 4), Df(n, e, r, t);
}
var Ri = "_reactListening" + Math.random().toString(36).slice(2);
function ni(e) {
  if (!e[Ri]) {
    e[Ri] = !0, Hd.forEach(function(n) {
      n !== "selectionchange" && (Eg.has(n) || Ls(n, !1, e), Ls(n, !0, e));
    });
    var t = e.nodeType === 9 ? e : e.ownerDocument;
    t === null || t[Ri] || (t[Ri] = !0, Ls("selectionchange", !1, t));
  }
}
function Df(e, t, n, r) {
  switch (bf(t)) {
    case 1:
      var i = Om;
      break;
    case 4:
      i = Fm;
      break;
    default:
      i = ya;
  }
  n = i.bind(null, t, n, e), i = void 0, !xl || t !== "touchstart" && t !== "touchmove" && t !== "wheel" || (i = !0), r ? i !== void 0 ? e.addEventListener(t, n, { capture: !0, passive: i }) : e.addEventListener(t, n, !0) : i !== void 0 ? e.addEventListener(t, n, { passive: i }) : e.addEventListener(t, n, !1);
}
function Ps(e, t, n, r, i) {
  var o = r;
  if (!(t & 1) && !(t & 2) && r !== null) e: for (; ; ) {
    if (r === null) return;
    var s = r.tag;
    if (s === 3 || s === 4) {
      var l = r.stateNode.containerInfo;
      if (l === i || l.nodeType === 8 && l.parentNode === i) break;
      if (s === 4) for (s = r.return; s !== null; ) {
        var a = s.tag;
        if ((a === 3 || a === 4) && (a = s.stateNode.containerInfo, a === i || a.nodeType === 8 && a.parentNode === i)) return;
        s = s.return;
      }
      for (; l !== null; ) {
        if (s = fn(l), s === null) return;
        if (a = s.tag, a === 5 || a === 6) {
          r = o = s;
          continue e;
        }
        l = l.parentNode;
      }
    }
    r = r.return;
  }
  sf(function() {
    var u = o, p = ha(n), h = [];
    e: {
      var m = _f.get(e);
      if (m !== void 0) {
        var y = ba, S = e;
        switch (e) {
          case "keypress":
            if (no(n) === 0) break e;
          case "keydown":
          case "keyup":
            y = tg;
            break;
          case "focusin":
            S = "focus", y = Es;
            break;
          case "focusout":
            S = "blur", y = Es;
            break;
          case "beforeblur":
          case "afterblur":
            y = Es;
            break;
          case "click":
            if (n.button === 2) break e;
          case "auxclick":
          case "dblclick":
          case "mousedown":
          case "mousemove":
          case "mouseup":
          case "mouseout":
          case "mouseover":
          case "contextmenu":
            y = _c;
            break;
          case "drag":
          case "dragend":
          case "dragenter":
          case "dragexit":
          case "dragleave":
          case "dragover":
          case "dragstart":
          case "drop":
            y = Hm;
            break;
          case "touchcancel":
          case "touchend":
          case "touchmove":
          case "touchstart":
            y = ig;
            break;
          case Lf:
          case Pf:
          case $f:
            y = Km;
            break;
          case Rf:
            y = sg;
            break;
          case "scroll":
            y = Wm;
            break;
          case "wheel":
            y = ag;
            break;
          case "copy":
          case "cut":
          case "paste":
            y = Ym;
            break;
          case "gotpointercapture":
          case "lostpointercapture":
          case "pointercancel":
          case "pointerdown":
          case "pointermove":
          case "pointerout":
          case "pointerover":
          case "pointerup":
            y = Dc;
        }
        var C = (t & 4) !== 0, N = !C && e === "scroll", d = C ? m !== null ? m + "Capture" : null : m;
        C = [];
        for (var f = u, v; f !== null; ) {
          v = f;
          var k = v.stateNode;
          if (v.tag === 5 && k !== null && (v = k, d !== null && (k = qr(f, d), k != null && C.push(ri(f, k, v)))), N) break;
          f = f.return;
        }
        0 < C.length && (m = new y(m, S, null, n, p), h.push({ event: m, listeners: C }));
      }
    }
    if (!(t & 7)) {
      e: {
        if (m = e === "mouseover" || e === "pointerover", y = e === "mouseout" || e === "pointerout", m && n !== vl && (S = n.relatedTarget || n.fromElement) && (fn(S) || S[jt])) break e;
        if ((y || m) && (m = p.window === p ? p : (m = p.ownerDocument) ? m.defaultView || m.parentWindow : window, y ? (S = n.relatedTarget || n.toElement, y = u, S = S ? fn(S) : null, S !== null && (N = En(S), S !== N || S.tag !== 5 && S.tag !== 6) && (S = null)) : (y = null, S = u), y !== S)) {
          if (C = _c, k = "onMouseLeave", d = "onMouseEnter", f = "mouse", (e === "pointerout" || e === "pointerover") && (C = Dc, k = "onPointerLeave", d = "onPointerEnter", f = "pointer"), N = y == null ? m : An(y), v = S == null ? m : An(S), m = new C(k, f + "leave", y, n, p), m.target = N, m.relatedTarget = v, k = null, fn(p) === u && (C = new C(d, f + "enter", S, n, p), C.target = v, C.relatedTarget = N, k = C), N = k, y && S) t: {
            for (C = y, d = S, f = 0, v = C; v; v = Nn(v)) f++;
            for (v = 0, k = d; k; k = Nn(k)) v++;
            for (; 0 < f - v; ) C = Nn(C), f--;
            for (; 0 < v - f; ) d = Nn(d), v--;
            for (; f--; ) {
              if (C === d || d !== null && C === d.alternate) break t;
              C = Nn(C), d = Nn(d);
            }
            C = null;
          }
          else C = null;
          y !== null && Yc(h, m, y, C, !1), S !== null && N !== null && Yc(h, N, S, C, !0);
        }
      }
      e: {
        if (m = u ? An(u) : window, y = m.nodeName && m.nodeName.toLowerCase(), y === "select" || y === "input" && m.type === "file") var E = mg;
        else if (Fc(m)) if (zf) E = xg;
        else {
          E = vg;
          var x = gg;
        }
        else (y = m.nodeName) && y.toLowerCase() === "input" && (m.type === "checkbox" || m.type === "radio") && (E = yg);
        if (E && (E = E(e, u))) {
          Ef(h, E, n, p);
          break e;
        }
        x && x(e, m, u), e === "focusout" && (x = m._wrapperState) && x.controlled && m.type === "number" && fl(m, "number", m.value);
      }
      switch (x = u ? An(u) : window, e) {
        case "focusin":
          (Fc(x) || x.contentEditable === "true") && (In = x, Cl = u, Wr = null);
          break;
        case "focusout":
          Wr = Cl = In = null;
          break;
        case "mousedown":
          El = !0;
          break;
        case "contextmenu":
        case "mouseup":
        case "dragend":
          El = !1, Vc(h, n, p);
          break;
        case "selectionchange":
          if (kg) break;
        case "keydown":
        case "keyup":
          Vc(h, n, p);
      }
      var z;
      if (ka) e: {
        switch (e) {
          case "compositionstart":
            var j = "onCompositionStart";
            break e;
          case "compositionend":
            j = "onCompositionEnd";
            break e;
          case "compositionupdate":
            j = "onCompositionUpdate";
            break e;
        }
        j = void 0;
      }
      else _n ? Sf(e, n) && (j = "onCompositionEnd") : e === "keydown" && n.keyCode === 229 && (j = "onCompositionStart");
      j && (kf && n.locale !== "ko" && (_n || j !== "onCompositionStart" ? j === "onCompositionEnd" && _n && (z = wf()) : (At = p, xa = "value" in At ? At.value : At.textContent, _n = !0)), x = wo(u, j), 0 < x.length && (j = new Ic(j, e, null, n, p), h.push({ event: j, listeners: x }), z ? j.data = z : (z = Cf(n), z !== null && (j.data = z)))), (z = ug ? dg(e, n) : fg(e, n)) && (u = wo(u, "onBeforeInput"), 0 < u.length && (p = new Ic("onBeforeInput", "beforeinput", null, n, p), h.push({ event: p, listeners: u }), p.data = z));
    }
    If(h, t);
  });
}
function ri(e, t, n) {
  return { instance: e, listener: t, currentTarget: n };
}
function wo(e, t) {
  for (var n = t + "Capture", r = []; e !== null; ) {
    var i = e, o = i.stateNode;
    i.tag === 5 && o !== null && (i = o, o = qr(e, n), o != null && r.unshift(ri(e, o, i)), o = qr(e, t), o != null && r.push(ri(e, o, i))), e = e.return;
  }
  return r;
}
function Nn(e) {
  if (e === null) return null;
  do
    e = e.return;
  while (e && e.tag !== 5);
  return e || null;
}
function Yc(e, t, n, r, i) {
  for (var o = t._reactName, s = []; n !== null && n !== r; ) {
    var l = n, a = l.alternate, u = l.stateNode;
    if (a !== null && a === r) break;
    l.tag === 5 && u !== null && (l = u, i ? (a = qr(n, o), a != null && s.unshift(ri(n, a, l))) : i || (a = qr(n, o), a != null && s.push(ri(n, a, l)))), n = n.return;
  }
  s.length !== 0 && e.push({ event: t, listeners: s });
}
var zg = /\r\n?/g, jg = /\u0000|\uFFFD/g;
function Gc(e) {
  return (typeof e == "string" ? e : "" + e).replace(zg, `
`).replace(jg, "");
}
function _i(e, t, n) {
  if (t = Gc(t), Gc(e) !== t && n) throw Error(_(425));
}
function ko() {
}
var zl = null, jl = null;
function Nl(e, t) {
  return e === "textarea" || e === "noscript" || typeof t.children == "string" || typeof t.children == "number" || typeof t.dangerouslySetInnerHTML == "object" && t.dangerouslySetInnerHTML !== null && t.dangerouslySetInnerHTML.__html != null;
}
var Ml = typeof setTimeout == "function" ? setTimeout : void 0, Ng = typeof clearTimeout == "function" ? clearTimeout : void 0, qc = typeof Promise == "function" ? Promise : void 0, Mg = typeof queueMicrotask == "function" ? queueMicrotask : typeof qc < "u" ? function(e) {
  return qc.resolve(null).then(e).catch(Tg);
} : Ml;
function Tg(e) {
  setTimeout(function() {
    throw e;
  });
}
function $s(e, t) {
  var n = t, r = 0;
  do {
    var i = n.nextSibling;
    if (e.removeChild(n), i && i.nodeType === 8) if (n = i.data, n === "/$") {
      if (r === 0) {
        e.removeChild(i), Jr(t);
        return;
      }
      r--;
    } else n !== "$" && n !== "$?" && n !== "$!" || r++;
    n = i;
  } while (n);
  Jr(t);
}
function Ht(e) {
  for (; e != null; e = e.nextSibling) {
    var t = e.nodeType;
    if (t === 1 || t === 3) break;
    if (t === 8) {
      if (t = e.data, t === "$" || t === "$!" || t === "$?") break;
      if (t === "/$") return null;
    }
  }
  return e;
}
function Xc(e) {
  e = e.previousSibling;
  for (var t = 0; e; ) {
    if (e.nodeType === 8) {
      var n = e.data;
      if (n === "$" || n === "$!" || n === "$?") {
        if (t === 0) return e;
        t--;
      } else n === "/$" && t++;
    }
    e = e.previousSibling;
  }
  return null;
}
var fr = Math.random().toString(36).slice(2), ht = "__reactFiber$" + fr, ii = "__reactProps$" + fr, jt = "__reactContainer$" + fr, Tl = "__reactEvents$" + fr, Lg = "__reactListeners$" + fr, Pg = "__reactHandles$" + fr;
function fn(e) {
  var t = e[ht];
  if (t) return t;
  for (var n = e.parentNode; n; ) {
    if (t = n[jt] || n[ht]) {
      if (n = t.alternate, t.child !== null || n !== null && n.child !== null) for (e = Xc(e); e !== null; ) {
        if (n = e[ht]) return n;
        e = Xc(e);
      }
      return t;
    }
    e = n, n = e.parentNode;
  }
  return null;
}
function vi(e) {
  return e = e[ht] || e[jt], !e || e.tag !== 5 && e.tag !== 6 && e.tag !== 13 && e.tag !== 3 ? null : e;
}
function An(e) {
  if (e.tag === 5 || e.tag === 6) return e.stateNode;
  throw Error(_(33));
}
function qo(e) {
  return e[ii] || null;
}
var Ll = [], On = -1;
function Jt(e) {
  return { current: e };
}
function te(e) {
  0 > On || (e.current = Ll[On], Ll[On] = null, On--);
}
function J(e, t) {
  On++, Ll[On] = e.current, e.current = t;
}
var qt = {}, Ce = Jt(qt), $e = Jt(!1), vn = qt;
function rr(e, t) {
  var n = e.type.contextTypes;
  if (!n) return qt;
  var r = e.stateNode;
  if (r && r.__reactInternalMemoizedUnmaskedChildContext === t) return r.__reactInternalMemoizedMaskedChildContext;
  var i = {}, o;
  for (o in n) i[o] = t[o];
  return r && (e = e.stateNode, e.__reactInternalMemoizedUnmaskedChildContext = t, e.__reactInternalMemoizedMaskedChildContext = i), i;
}
function Re(e) {
  return e = e.childContextTypes, e != null;
}
function So() {
  te($e), te(Ce);
}
function Zc(e, t, n) {
  if (Ce.current !== qt) throw Error(_(168));
  J(Ce, t), J($e, n);
}
function Af(e, t, n) {
  var r = e.stateNode;
  if (t = t.childContextTypes, typeof r.getChildContext != "function") return n;
  r = r.getChildContext();
  for (var i in r) if (!(i in t)) throw Error(_(108, gm(e) || "Unknown", i));
  return le({}, n, r);
}
function Co(e) {
  return e = (e = e.stateNode) && e.__reactInternalMemoizedMergedChildContext || qt, vn = Ce.current, J(Ce, e), J($e, $e.current), !0;
}
function Jc(e, t, n) {
  var r = e.stateNode;
  if (!r) throw Error(_(169));
  n ? (e = Af(e, t, vn), r.__reactInternalMemoizedMergedChildContext = e, te($e), te(Ce), J(Ce, e)) : te($e), J($e, n);
}
var kt = null, Xo = !1, Rs = !1;
function Of(e) {
  kt === null ? kt = [e] : kt.push(e);
}
function $g(e) {
  Xo = !0, Of(e);
}
function en() {
  if (!Rs && kt !== null) {
    Rs = !0;
    var e = 0, t = Z;
    try {
      var n = kt;
      for (Z = 1; e < n.length; e++) {
        var r = n[e];
        do
          r = r(!0);
        while (r !== null);
      }
      kt = null, Xo = !1;
    } catch (i) {
      throw kt !== null && (kt = kt.slice(e + 1)), uf(ma, en), i;
    } finally {
      Z = t, Rs = !1;
    }
  }
  return null;
}
var Fn = [], Wn = 0, Eo = null, zo = 0, Qe = [], Ye = 0, yn = null, St = 1, Ct = "";
function un(e, t) {
  Fn[Wn++] = zo, Fn[Wn++] = Eo, Eo = e, zo = t;
}
function Ff(e, t, n) {
  Qe[Ye++] = St, Qe[Ye++] = Ct, Qe[Ye++] = yn, yn = e;
  var r = St;
  e = Ct;
  var i = 32 - it(r) - 1;
  r &= ~(1 << i), n += 1;
  var o = 32 - it(t) + i;
  if (30 < o) {
    var s = i - i % 5;
    o = (r & (1 << s) - 1).toString(32), r >>= s, i -= s, St = 1 << 32 - it(t) + i | n << i | r, Ct = o + e;
  } else St = 1 << o | n << i | r, Ct = e;
}
function Ca(e) {
  e.return !== null && (un(e, 1), Ff(e, 1, 0));
}
function Ea(e) {
  for (; e === Eo; ) Eo = Fn[--Wn], Fn[Wn] = null, zo = Fn[--Wn], Fn[Wn] = null;
  for (; e === yn; ) yn = Qe[--Ye], Qe[Ye] = null, Ct = Qe[--Ye], Qe[Ye] = null, St = Qe[--Ye], Qe[Ye] = null;
}
var Be = null, We = null, re = !1, rt = null;
function Wf(e, t) {
  var n = Ge(5, null, null, 0);
  n.elementType = "DELETED", n.stateNode = t, n.return = e, t = e.deletions, t === null ? (e.deletions = [n], e.flags |= 16) : t.push(n);
}
function eu(e, t) {
  switch (e.tag) {
    case 5:
      var n = e.type;
      return t = t.nodeType !== 1 || n.toLowerCase() !== t.nodeName.toLowerCase() ? null : t, t !== null ? (e.stateNode = t, Be = e, We = Ht(t.firstChild), !0) : !1;
    case 6:
      return t = e.pendingProps === "" || t.nodeType !== 3 ? null : t, t !== null ? (e.stateNode = t, Be = e, We = null, !0) : !1;
    case 13:
      return t = t.nodeType !== 8 ? null : t, t !== null ? (n = yn !== null ? { id: St, overflow: Ct } : null, e.memoizedState = { dehydrated: t, treeContext: n, retryLane: 1073741824 }, n = Ge(18, null, null, 0), n.stateNode = t, n.return = e, e.child = n, Be = e, We = null, !0) : !1;
    default:
      return !1;
  }
}
function Pl(e) {
  return (e.mode & 1) !== 0 && (e.flags & 128) === 0;
}
function $l(e) {
  if (re) {
    var t = We;
    if (t) {
      var n = t;
      if (!eu(e, t)) {
        if (Pl(e)) throw Error(_(418));
        t = Ht(n.nextSibling);
        var r = Be;
        t && eu(e, t) ? Wf(r, n) : (e.flags = e.flags & -4097 | 2, re = !1, Be = e);
      }
    } else {
      if (Pl(e)) throw Error(_(418));
      e.flags = e.flags & -4097 | 2, re = !1, Be = e;
    }
  }
}
function tu(e) {
  for (e = e.return; e !== null && e.tag !== 5 && e.tag !== 3 && e.tag !== 13; ) e = e.return;
  Be = e;
}
function Ii(e) {
  if (e !== Be) return !1;
  if (!re) return tu(e), re = !0, !1;
  var t;
  if ((t = e.tag !== 3) && !(t = e.tag !== 5) && (t = e.type, t = t !== "head" && t !== "body" && !Nl(e.type, e.memoizedProps)), t && (t = We)) {
    if (Pl(e)) throw Bf(), Error(_(418));
    for (; t; ) Wf(e, t), t = Ht(t.nextSibling);
  }
  if (tu(e), e.tag === 13) {
    if (e = e.memoizedState, e = e !== null ? e.dehydrated : null, !e) throw Error(_(317));
    e: {
      for (e = e.nextSibling, t = 0; e; ) {
        if (e.nodeType === 8) {
          var n = e.data;
          if (n === "/$") {
            if (t === 0) {
              We = Ht(e.nextSibling);
              break e;
            }
            t--;
          } else n !== "$" && n !== "$!" && n !== "$?" || t++;
        }
        e = e.nextSibling;
      }
      We = null;
    }
  } else We = Be ? Ht(e.stateNode.nextSibling) : null;
  return !0;
}
function Bf() {
  for (var e = We; e; ) e = Ht(e.nextSibling);
}
function ir() {
  We = Be = null, re = !1;
}
function za(e) {
  rt === null ? rt = [e] : rt.push(e);
}
var Rg = Tt.ReactCurrentBatchConfig;
function wr(e, t, n) {
  if (e = n.ref, e !== null && typeof e != "function" && typeof e != "object") {
    if (n._owner) {
      if (n = n._owner, n) {
        if (n.tag !== 1) throw Error(_(309));
        var r = n.stateNode;
      }
      if (!r) throw Error(_(147, e));
      var i = r, o = "" + e;
      return t !== null && t.ref !== null && typeof t.ref == "function" && t.ref._stringRef === o ? t.ref : (t = function(s) {
        var l = i.refs;
        s === null ? delete l[o] : l[o] = s;
      }, t._stringRef = o, t);
    }
    if (typeof e != "string") throw Error(_(284));
    if (!n._owner) throw Error(_(290, e));
  }
  return e;
}
function Di(e, t) {
  throw e = Object.prototype.toString.call(t), Error(_(31, e === "[object Object]" ? "object with keys {" + Object.keys(t).join(", ") + "}" : e));
}
function nu(e) {
  var t = e._init;
  return t(e._payload);
}
function Hf(e) {
  function t(d, f) {
    if (e) {
      var v = d.deletions;
      v === null ? (d.deletions = [f], d.flags |= 16) : v.push(f);
    }
  }
  function n(d, f) {
    if (!e) return null;
    for (; f !== null; ) t(d, f), f = f.sibling;
    return null;
  }
  function r(d, f) {
    for (d = /* @__PURE__ */ new Map(); f !== null; ) f.key !== null ? d.set(f.key, f) : d.set(f.index, f), f = f.sibling;
    return d;
  }
  function i(d, f) {
    return d = Qt(d, f), d.index = 0, d.sibling = null, d;
  }
  function o(d, f, v) {
    return d.index = v, e ? (v = d.alternate, v !== null ? (v = v.index, v < f ? (d.flags |= 2, f) : v) : (d.flags |= 2, f)) : (d.flags |= 1048576, f);
  }
  function s(d) {
    return e && d.alternate === null && (d.flags |= 2), d;
  }
  function l(d, f, v, k) {
    return f === null || f.tag !== 6 ? (f = Ws(v, d.mode, k), f.return = d, f) : (f = i(f, v), f.return = d, f);
  }
  function a(d, f, v, k) {
    var E = v.type;
    return E === Rn ? p(d, f, v.props.children, k, v.key) : f !== null && (f.elementType === E || typeof E == "object" && E !== null && E.$$typeof === Rt && nu(E) === f.type) ? (k = i(f, v.props), k.ref = wr(d, f, v), k.return = d, k) : (k = co(v.type, v.key, v.props, null, d.mode, k), k.ref = wr(d, f, v), k.return = d, k);
  }
  function u(d, f, v, k) {
    return f === null || f.tag !== 4 || f.stateNode.containerInfo !== v.containerInfo || f.stateNode.implementation !== v.implementation ? (f = Bs(v, d.mode, k), f.return = d, f) : (f = i(f, v.children || []), f.return = d, f);
  }
  function p(d, f, v, k, E) {
    return f === null || f.tag !== 7 ? (f = gn(v, d.mode, k, E), f.return = d, f) : (f = i(f, v), f.return = d, f);
  }
  function h(d, f, v) {
    if (typeof f == "string" && f !== "" || typeof f == "number") return f = Ws("" + f, d.mode, v), f.return = d, f;
    if (typeof f == "object" && f !== null) {
      switch (f.$$typeof) {
        case zi:
          return v = co(f.type, f.key, f.props, null, d.mode, v), v.ref = wr(d, null, f), v.return = d, v;
        case $n:
          return f = Bs(f, d.mode, v), f.return = d, f;
        case Rt:
          var k = f._init;
          return h(d, k(f._payload), v);
      }
      if (Pr(f) || gr(f)) return f = gn(f, d.mode, v, null), f.return = d, f;
      Di(d, f);
    }
    return null;
  }
  function m(d, f, v, k) {
    var E = f !== null ? f.key : null;
    if (typeof v == "string" && v !== "" || typeof v == "number") return E !== null ? null : l(d, f, "" + v, k);
    if (typeof v == "object" && v !== null) {
      switch (v.$$typeof) {
        case zi:
          return v.key === E ? a(d, f, v, k) : null;
        case $n:
          return v.key === E ? u(d, f, v, k) : null;
        case Rt:
          return E = v._init, m(
            d,
            f,
            E(v._payload),
            k
          );
      }
      if (Pr(v) || gr(v)) return E !== null ? null : p(d, f, v, k, null);
      Di(d, v);
    }
    return null;
  }
  function y(d, f, v, k, E) {
    if (typeof k == "string" && k !== "" || typeof k == "number") return d = d.get(v) || null, l(f, d, "" + k, E);
    if (typeof k == "object" && k !== null) {
      switch (k.$$typeof) {
        case zi:
          return d = d.get(k.key === null ? v : k.key) || null, a(f, d, k, E);
        case $n:
          return d = d.get(k.key === null ? v : k.key) || null, u(f, d, k, E);
        case Rt:
          var x = k._init;
          return y(d, f, v, x(k._payload), E);
      }
      if (Pr(k) || gr(k)) return d = d.get(v) || null, p(f, d, k, E, null);
      Di(f, k);
    }
    return null;
  }
  function S(d, f, v, k) {
    for (var E = null, x = null, z = f, j = f = 0, P = null; z !== null && j < v.length; j++) {
      z.index > j ? (P = z, z = null) : P = z.sibling;
      var M = m(d, z, v[j], k);
      if (M === null) {
        z === null && (z = P);
        break;
      }
      e && z && M.alternate === null && t(d, z), f = o(M, f, j), x === null ? E = M : x.sibling = M, x = M, z = P;
    }
    if (j === v.length) return n(d, z), re && un(d, j), E;
    if (z === null) {
      for (; j < v.length; j++) z = h(d, v[j], k), z !== null && (f = o(z, f, j), x === null ? E = z : x.sibling = z, x = z);
      return re && un(d, j), E;
    }
    for (z = r(d, z); j < v.length; j++) P = y(z, d, j, v[j], k), P !== null && (e && P.alternate !== null && z.delete(P.key === null ? j : P.key), f = o(P, f, j), x === null ? E = P : x.sibling = P, x = P);
    return e && z.forEach(function(D) {
      return t(d, D);
    }), re && un(d, j), E;
  }
  function C(d, f, v, k) {
    var E = gr(v);
    if (typeof E != "function") throw Error(_(150));
    if (v = E.call(v), v == null) throw Error(_(151));
    for (var x = E = null, z = f, j = f = 0, P = null, M = v.next(); z !== null && !M.done; j++, M = v.next()) {
      z.index > j ? (P = z, z = null) : P = z.sibling;
      var D = m(d, z, M.value, k);
      if (D === null) {
        z === null && (z = P);
        break;
      }
      e && z && D.alternate === null && t(d, z), f = o(D, f, j), x === null ? E = D : x.sibling = D, x = D, z = P;
    }
    if (M.done) return n(
      d,
      z
    ), re && un(d, j), E;
    if (z === null) {
      for (; !M.done; j++, M = v.next()) M = h(d, M.value, k), M !== null && (f = o(M, f, j), x === null ? E = M : x.sibling = M, x = M);
      return re && un(d, j), E;
    }
    for (z = r(d, z); !M.done; j++, M = v.next()) M = y(z, d, j, M.value, k), M !== null && (e && M.alternate !== null && z.delete(M.key === null ? j : M.key), f = o(M, f, j), x === null ? E = M : x.sibling = M, x = M);
    return e && z.forEach(function(U) {
      return t(d, U);
    }), re && un(d, j), E;
  }
  function N(d, f, v, k) {
    if (typeof v == "object" && v !== null && v.type === Rn && v.key === null && (v = v.props.children), typeof v == "object" && v !== null) {
      switch (v.$$typeof) {
        case zi:
          e: {
            for (var E = v.key, x = f; x !== null; ) {
              if (x.key === E) {
                if (E = v.type, E === Rn) {
                  if (x.tag === 7) {
                    n(d, x.sibling), f = i(x, v.props.children), f.return = d, d = f;
                    break e;
                  }
                } else if (x.elementType === E || typeof E == "object" && E !== null && E.$$typeof === Rt && nu(E) === x.type) {
                  n(d, x.sibling), f = i(x, v.props), f.ref = wr(d, x, v), f.return = d, d = f;
                  break e;
                }
                n(d, x);
                break;
              } else t(d, x);
              x = x.sibling;
            }
            v.type === Rn ? (f = gn(v.props.children, d.mode, k, v.key), f.return = d, d = f) : (k = co(v.type, v.key, v.props, null, d.mode, k), k.ref = wr(d, f, v), k.return = d, d = k);
          }
          return s(d);
        case $n:
          e: {
            for (x = v.key; f !== null; ) {
              if (f.key === x) if (f.tag === 4 && f.stateNode.containerInfo === v.containerInfo && f.stateNode.implementation === v.implementation) {
                n(d, f.sibling), f = i(f, v.children || []), f.return = d, d = f;
                break e;
              } else {
                n(d, f);
                break;
              }
              else t(d, f);
              f = f.sibling;
            }
            f = Bs(v, d.mode, k), f.return = d, d = f;
          }
          return s(d);
        case Rt:
          return x = v._init, N(d, f, x(v._payload), k);
      }
      if (Pr(v)) return S(d, f, v, k);
      if (gr(v)) return C(d, f, v, k);
      Di(d, v);
    }
    return typeof v == "string" && v !== "" || typeof v == "number" ? (v = "" + v, f !== null && f.tag === 6 ? (n(d, f.sibling), f = i(f, v), f.return = d, d = f) : (n(d, f), f = Ws(v, d.mode, k), f.return = d, d = f), s(d)) : n(d, f);
  }
  return N;
}
var or = Hf(!0), Uf = Hf(!1), jo = Jt(null), No = null, Bn = null, ja = null;
function Na() {
  ja = Bn = No = null;
}
function Ma(e) {
  var t = jo.current;
  te(jo), e._currentValue = t;
}
function Rl(e, t, n) {
  for (; e !== null; ) {
    var r = e.alternate;
    if ((e.childLanes & t) !== t ? (e.childLanes |= t, r !== null && (r.childLanes |= t)) : r !== null && (r.childLanes & t) !== t && (r.childLanes |= t), e === n) break;
    e = e.return;
  }
}
function Zn(e, t) {
  No = e, ja = Bn = null, e = e.dependencies, e !== null && e.firstContext !== null && (e.lanes & t && (Pe = !0), e.firstContext = null);
}
function Xe(e) {
  var t = e._currentValue;
  if (ja !== e) if (e = { context: e, memoizedValue: t, next: null }, Bn === null) {
    if (No === null) throw Error(_(308));
    Bn = e, No.dependencies = { lanes: 0, firstContext: e };
  } else Bn = Bn.next = e;
  return t;
}
var pn = null;
function Ta(e) {
  pn === null ? pn = [e] : pn.push(e);
}
function Vf(e, t, n, r) {
  var i = t.interleaved;
  return i === null ? (n.next = n, Ta(t)) : (n.next = i.next, i.next = n), t.interleaved = n, Nt(e, r);
}
function Nt(e, t) {
  e.lanes |= t;
  var n = e.alternate;
  for (n !== null && (n.lanes |= t), n = e, e = e.return; e !== null; ) e.childLanes |= t, n = e.alternate, n !== null && (n.childLanes |= t), n = e, e = e.return;
  return n.tag === 3 ? n.stateNode : null;
}
var _t = !1;
function La(e) {
  e.updateQueue = { baseState: e.memoizedState, firstBaseUpdate: null, lastBaseUpdate: null, shared: { pending: null, interleaved: null, lanes: 0 }, effects: null };
}
function Kf(e, t) {
  e = e.updateQueue, t.updateQueue === e && (t.updateQueue = { baseState: e.baseState, firstBaseUpdate: e.firstBaseUpdate, lastBaseUpdate: e.lastBaseUpdate, shared: e.shared, effects: e.effects });
}
function Et(e, t) {
  return { eventTime: e, lane: t, tag: 0, payload: null, callback: null, next: null };
}
function Ut(e, t, n) {
  var r = e.updateQueue;
  if (r === null) return null;
  if (r = r.shared, q & 2) {
    var i = r.pending;
    return i === null ? t.next = t : (t.next = i.next, i.next = t), r.pending = t, Nt(e, n);
  }
  return i = r.interleaved, i === null ? (t.next = t, Ta(r)) : (t.next = i.next, i.next = t), r.interleaved = t, Nt(e, n);
}
function ro(e, t, n) {
  if (t = t.updateQueue, t !== null && (t = t.shared, (n & 4194240) !== 0)) {
    var r = t.lanes;
    r &= e.pendingLanes, n |= r, t.lanes = n, ga(e, n);
  }
}
function ru(e, t) {
  var n = e.updateQueue, r = e.alternate;
  if (r !== null && (r = r.updateQueue, n === r)) {
    var i = null, o = null;
    if (n = n.firstBaseUpdate, n !== null) {
      do {
        var s = { eventTime: n.eventTime, lane: n.lane, tag: n.tag, payload: n.payload, callback: n.callback, next: null };
        o === null ? i = o = s : o = o.next = s, n = n.next;
      } while (n !== null);
      o === null ? i = o = t : o = o.next = t;
    } else i = o = t;
    n = { baseState: r.baseState, firstBaseUpdate: i, lastBaseUpdate: o, shared: r.shared, effects: r.effects }, e.updateQueue = n;
    return;
  }
  e = n.lastBaseUpdate, e === null ? n.firstBaseUpdate = t : e.next = t, n.lastBaseUpdate = t;
}
function Mo(e, t, n, r) {
  var i = e.updateQueue;
  _t = !1;
  var o = i.firstBaseUpdate, s = i.lastBaseUpdate, l = i.shared.pending;
  if (l !== null) {
    i.shared.pending = null;
    var a = l, u = a.next;
    a.next = null, s === null ? o = u : s.next = u, s = a;
    var p = e.alternate;
    p !== null && (p = p.updateQueue, l = p.lastBaseUpdate, l !== s && (l === null ? p.firstBaseUpdate = u : l.next = u, p.lastBaseUpdate = a));
  }
  if (o !== null) {
    var h = i.baseState;
    s = 0, p = u = a = null, l = o;
    do {
      var m = l.lane, y = l.eventTime;
      if ((r & m) === m) {
        p !== null && (p = p.next = {
          eventTime: y,
          lane: 0,
          tag: l.tag,
          payload: l.payload,
          callback: l.callback,
          next: null
        });
        e: {
          var S = e, C = l;
          switch (m = t, y = n, C.tag) {
            case 1:
              if (S = C.payload, typeof S == "function") {
                h = S.call(y, h, m);
                break e;
              }
              h = S;
              break e;
            case 3:
              S.flags = S.flags & -65537 | 128;
            case 0:
              if (S = C.payload, m = typeof S == "function" ? S.call(y, h, m) : S, m == null) break e;
              h = le({}, h, m);
              break e;
            case 2:
              _t = !0;
          }
        }
        l.callback !== null && l.lane !== 0 && (e.flags |= 64, m = i.effects, m === null ? i.effects = [l] : m.push(l));
      } else y = { eventTime: y, lane: m, tag: l.tag, payload: l.payload, callback: l.callback, next: null }, p === null ? (u = p = y, a = h) : p = p.next = y, s |= m;
      if (l = l.next, l === null) {
        if (l = i.shared.pending, l === null) break;
        m = l, l = m.next, m.next = null, i.lastBaseUpdate = m, i.shared.pending = null;
      }
    } while (!0);
    if (p === null && (a = h), i.baseState = a, i.firstBaseUpdate = u, i.lastBaseUpdate = p, t = i.shared.interleaved, t !== null) {
      i = t;
      do
        s |= i.lane, i = i.next;
      while (i !== t);
    } else o === null && (i.shared.lanes = 0);
    bn |= s, e.lanes = s, e.memoizedState = h;
  }
}
function iu(e, t, n) {
  if (e = t.effects, t.effects = null, e !== null) for (t = 0; t < e.length; t++) {
    var r = e[t], i = r.callback;
    if (i !== null) {
      if (r.callback = null, r = n, typeof i != "function") throw Error(_(191, i));
      i.call(r);
    }
  }
}
var yi = {}, gt = Jt(yi), oi = Jt(yi), si = Jt(yi);
function hn(e) {
  if (e === yi) throw Error(_(174));
  return e;
}
function Pa(e, t) {
  switch (J(si, t), J(oi, e), J(gt, yi), e = t.nodeType, e) {
    case 9:
    case 11:
      t = (t = t.documentElement) ? t.namespaceURI : hl(null, "");
      break;
    default:
      e = e === 8 ? t.parentNode : t, t = e.namespaceURI || null, e = e.tagName, t = hl(t, e);
  }
  te(gt), J(gt, t);
}
function sr() {
  te(gt), te(oi), te(si);
}
function Qf(e) {
  hn(si.current);
  var t = hn(gt.current), n = hl(t, e.type);
  t !== n && (J(oi, e), J(gt, n));
}
function $a(e) {
  oi.current === e && (te(gt), te(oi));
}
var oe = Jt(0);
function To(e) {
  for (var t = e; t !== null; ) {
    if (t.tag === 13) {
      var n = t.memoizedState;
      if (n !== null && (n = n.dehydrated, n === null || n.data === "$?" || n.data === "$!")) return t;
    } else if (t.tag === 19 && t.memoizedProps.revealOrder !== void 0) {
      if (t.flags & 128) return t;
    } else if (t.child !== null) {
      t.child.return = t, t = t.child;
      continue;
    }
    if (t === e) break;
    for (; t.sibling === null; ) {
      if (t.return === null || t.return === e) return null;
      t = t.return;
    }
    t.sibling.return = t.return, t = t.sibling;
  }
  return null;
}
var _s = [];
function Ra() {
  for (var e = 0; e < _s.length; e++) _s[e]._workInProgressVersionPrimary = null;
  _s.length = 0;
}
var io = Tt.ReactCurrentDispatcher, Is = Tt.ReactCurrentBatchConfig, xn = 0, se = null, pe = null, me = null, Lo = !1, Br = !1, li = 0, _g = 0;
function we() {
  throw Error(_(321));
}
function _a(e, t) {
  if (t === null) return !1;
  for (var n = 0; n < t.length && n < e.length; n++) if (!st(e[n], t[n])) return !1;
  return !0;
}
function Ia(e, t, n, r, i, o) {
  if (xn = o, se = t, t.memoizedState = null, t.updateQueue = null, t.lanes = 0, io.current = e === null || e.memoizedState === null ? Og : Fg, e = n(r, i), Br) {
    o = 0;
    do {
      if (Br = !1, li = 0, 25 <= o) throw Error(_(301));
      o += 1, me = pe = null, t.updateQueue = null, io.current = Wg, e = n(r, i);
    } while (Br);
  }
  if (io.current = Po, t = pe !== null && pe.next !== null, xn = 0, me = pe = se = null, Lo = !1, t) throw Error(_(300));
  return e;
}
function Da() {
  var e = li !== 0;
  return li = 0, e;
}
function pt() {
  var e = { memoizedState: null, baseState: null, baseQueue: null, queue: null, next: null };
  return me === null ? se.memoizedState = me = e : me = me.next = e, me;
}
function Ze() {
  if (pe === null) {
    var e = se.alternate;
    e = e !== null ? e.memoizedState : null;
  } else e = pe.next;
  var t = me === null ? se.memoizedState : me.next;
  if (t !== null) me = t, pe = e;
  else {
    if (e === null) throw Error(_(310));
    pe = e, e = { memoizedState: pe.memoizedState, baseState: pe.baseState, baseQueue: pe.baseQueue, queue: pe.queue, next: null }, me === null ? se.memoizedState = me = e : me = me.next = e;
  }
  return me;
}
function ai(e, t) {
  return typeof t == "function" ? t(e) : t;
}
function Ds(e) {
  var t = Ze(), n = t.queue;
  if (n === null) throw Error(_(311));
  n.lastRenderedReducer = e;
  var r = pe, i = r.baseQueue, o = n.pending;
  if (o !== null) {
    if (i !== null) {
      var s = i.next;
      i.next = o.next, o.next = s;
    }
    r.baseQueue = i = o, n.pending = null;
  }
  if (i !== null) {
    o = i.next, r = r.baseState;
    var l = s = null, a = null, u = o;
    do {
      var p = u.lane;
      if ((xn & p) === p) a !== null && (a = a.next = { lane: 0, action: u.action, hasEagerState: u.hasEagerState, eagerState: u.eagerState, next: null }), r = u.hasEagerState ? u.eagerState : e(r, u.action);
      else {
        var h = {
          lane: p,
          action: u.action,
          hasEagerState: u.hasEagerState,
          eagerState: u.eagerState,
          next: null
        };
        a === null ? (l = a = h, s = r) : a = a.next = h, se.lanes |= p, bn |= p;
      }
      u = u.next;
    } while (u !== null && u !== o);
    a === null ? s = r : a.next = l, st(r, t.memoizedState) || (Pe = !0), t.memoizedState = r, t.baseState = s, t.baseQueue = a, n.lastRenderedState = r;
  }
  if (e = n.interleaved, e !== null) {
    i = e;
    do
      o = i.lane, se.lanes |= o, bn |= o, i = i.next;
    while (i !== e);
  } else i === null && (n.lanes = 0);
  return [t.memoizedState, n.dispatch];
}
function As(e) {
  var t = Ze(), n = t.queue;
  if (n === null) throw Error(_(311));
  n.lastRenderedReducer = e;
  var r = n.dispatch, i = n.pending, o = t.memoizedState;
  if (i !== null) {
    n.pending = null;
    var s = i = i.next;
    do
      o = e(o, s.action), s = s.next;
    while (s !== i);
    st(o, t.memoizedState) || (Pe = !0), t.memoizedState = o, t.baseQueue === null && (t.baseState = o), n.lastRenderedState = o;
  }
  return [o, r];
}
function Yf() {
}
function Gf(e, t) {
  var n = se, r = Ze(), i = t(), o = !st(r.memoizedState, i);
  if (o && (r.memoizedState = i, Pe = !0), r = r.queue, Aa(Zf.bind(null, n, r, e), [e]), r.getSnapshot !== t || o || me !== null && me.memoizedState.tag & 1) {
    if (n.flags |= 2048, ci(9, Xf.bind(null, n, r, i, t), void 0, null), ge === null) throw Error(_(349));
    xn & 30 || qf(n, t, i);
  }
  return i;
}
function qf(e, t, n) {
  e.flags |= 16384, e = { getSnapshot: t, value: n }, t = se.updateQueue, t === null ? (t = { lastEffect: null, stores: null }, se.updateQueue = t, t.stores = [e]) : (n = t.stores, n === null ? t.stores = [e] : n.push(e));
}
function Xf(e, t, n, r) {
  t.value = n, t.getSnapshot = r, Jf(t) && ep(e);
}
function Zf(e, t, n) {
  return n(function() {
    Jf(t) && ep(e);
  });
}
function Jf(e) {
  var t = e.getSnapshot;
  e = e.value;
  try {
    var n = t();
    return !st(e, n);
  } catch {
    return !0;
  }
}
function ep(e) {
  var t = Nt(e, 1);
  t !== null && ot(t, e, 1, -1);
}
function ou(e) {
  var t = pt();
  return typeof e == "function" && (e = e()), t.memoizedState = t.baseState = e, e = { pending: null, interleaved: null, lanes: 0, dispatch: null, lastRenderedReducer: ai, lastRenderedState: e }, t.queue = e, e = e.dispatch = Ag.bind(null, se, e), [t.memoizedState, e];
}
function ci(e, t, n, r) {
  return e = { tag: e, create: t, destroy: n, deps: r, next: null }, t = se.updateQueue, t === null ? (t = { lastEffect: null, stores: null }, se.updateQueue = t, t.lastEffect = e.next = e) : (n = t.lastEffect, n === null ? t.lastEffect = e.next = e : (r = n.next, n.next = e, e.next = r, t.lastEffect = e)), e;
}
function tp() {
  return Ze().memoizedState;
}
function oo(e, t, n, r) {
  var i = pt();
  se.flags |= e, i.memoizedState = ci(1 | t, n, void 0, r === void 0 ? null : r);
}
function Zo(e, t, n, r) {
  var i = Ze();
  r = r === void 0 ? null : r;
  var o = void 0;
  if (pe !== null) {
    var s = pe.memoizedState;
    if (o = s.destroy, r !== null && _a(r, s.deps)) {
      i.memoizedState = ci(t, n, o, r);
      return;
    }
  }
  se.flags |= e, i.memoizedState = ci(1 | t, n, o, r);
}
function su(e, t) {
  return oo(8390656, 8, e, t);
}
function Aa(e, t) {
  return Zo(2048, 8, e, t);
}
function np(e, t) {
  return Zo(4, 2, e, t);
}
function rp(e, t) {
  return Zo(4, 4, e, t);
}
function ip(e, t) {
  if (typeof t == "function") return e = e(), t(e), function() {
    t(null);
  };
  if (t != null) return e = e(), t.current = e, function() {
    t.current = null;
  };
}
function op(e, t, n) {
  return n = n != null ? n.concat([e]) : null, Zo(4, 4, ip.bind(null, t, e), n);
}
function Oa() {
}
function sp(e, t) {
  var n = Ze();
  t = t === void 0 ? null : t;
  var r = n.memoizedState;
  return r !== null && t !== null && _a(t, r[1]) ? r[0] : (n.memoizedState = [e, t], e);
}
function lp(e, t) {
  var n = Ze();
  t = t === void 0 ? null : t;
  var r = n.memoizedState;
  return r !== null && t !== null && _a(t, r[1]) ? r[0] : (e = e(), n.memoizedState = [e, t], e);
}
function ap(e, t, n) {
  return xn & 21 ? (st(n, t) || (n = pf(), se.lanes |= n, bn |= n, e.baseState = !0), t) : (e.baseState && (e.baseState = !1, Pe = !0), e.memoizedState = n);
}
function Ig(e, t) {
  var n = Z;
  Z = n !== 0 && 4 > n ? n : 4, e(!0);
  var r = Is.transition;
  Is.transition = {};
  try {
    e(!1), t();
  } finally {
    Z = n, Is.transition = r;
  }
}
function cp() {
  return Ze().memoizedState;
}
function Dg(e, t, n) {
  var r = Kt(e);
  if (n = { lane: r, action: n, hasEagerState: !1, eagerState: null, next: null }, up(e)) dp(t, n);
  else if (n = Vf(e, t, n, r), n !== null) {
    var i = ze();
    ot(n, e, r, i), fp(n, t, r);
  }
}
function Ag(e, t, n) {
  var r = Kt(e), i = { lane: r, action: n, hasEagerState: !1, eagerState: null, next: null };
  if (up(e)) dp(t, i);
  else {
    var o = e.alternate;
    if (e.lanes === 0 && (o === null || o.lanes === 0) && (o = t.lastRenderedReducer, o !== null)) try {
      var s = t.lastRenderedState, l = o(s, n);
      if (i.hasEagerState = !0, i.eagerState = l, st(l, s)) {
        var a = t.interleaved;
        a === null ? (i.next = i, Ta(t)) : (i.next = a.next, a.next = i), t.interleaved = i;
        return;
      }
    } catch {
    } finally {
    }
    n = Vf(e, t, i, r), n !== null && (i = ze(), ot(n, e, r, i), fp(n, t, r));
  }
}
function up(e) {
  var t = e.alternate;
  return e === se || t !== null && t === se;
}
function dp(e, t) {
  Br = Lo = !0;
  var n = e.pending;
  n === null ? t.next = t : (t.next = n.next, n.next = t), e.pending = t;
}
function fp(e, t, n) {
  if (n & 4194240) {
    var r = t.lanes;
    r &= e.pendingLanes, n |= r, t.lanes = n, ga(e, n);
  }
}
var Po = { readContext: Xe, useCallback: we, useContext: we, useEffect: we, useImperativeHandle: we, useInsertionEffect: we, useLayoutEffect: we, useMemo: we, useReducer: we, useRef: we, useState: we, useDebugValue: we, useDeferredValue: we, useTransition: we, useMutableSource: we, useSyncExternalStore: we, useId: we, unstable_isNewReconciler: !1 }, Og = { readContext: Xe, useCallback: function(e, t) {
  return pt().memoizedState = [e, t === void 0 ? null : t], e;
}, useContext: Xe, useEffect: su, useImperativeHandle: function(e, t, n) {
  return n = n != null ? n.concat([e]) : null, oo(
    4194308,
    4,
    ip.bind(null, t, e),
    n
  );
}, useLayoutEffect: function(e, t) {
  return oo(4194308, 4, e, t);
}, useInsertionEffect: function(e, t) {
  return oo(4, 2, e, t);
}, useMemo: function(e, t) {
  var n = pt();
  return t = t === void 0 ? null : t, e = e(), n.memoizedState = [e, t], e;
}, useReducer: function(e, t, n) {
  var r = pt();
  return t = n !== void 0 ? n(t) : t, r.memoizedState = r.baseState = t, e = { pending: null, interleaved: null, lanes: 0, dispatch: null, lastRenderedReducer: e, lastRenderedState: t }, r.queue = e, e = e.dispatch = Dg.bind(null, se, e), [r.memoizedState, e];
}, useRef: function(e) {
  var t = pt();
  return e = { current: e }, t.memoizedState = e;
}, useState: ou, useDebugValue: Oa, useDeferredValue: function(e) {
  return pt().memoizedState = e;
}, useTransition: function() {
  var e = ou(!1), t = e[0];
  return e = Ig.bind(null, e[1]), pt().memoizedState = e, [t, e];
}, useMutableSource: function() {
}, useSyncExternalStore: function(e, t, n) {
  var r = se, i = pt();
  if (re) {
    if (n === void 0) throw Error(_(407));
    n = n();
  } else {
    if (n = t(), ge === null) throw Error(_(349));
    xn & 30 || qf(r, t, n);
  }
  i.memoizedState = n;
  var o = { value: n, getSnapshot: t };
  return i.queue = o, su(Zf.bind(
    null,
    r,
    o,
    e
  ), [e]), r.flags |= 2048, ci(9, Xf.bind(null, r, o, n, t), void 0, null), n;
}, useId: function() {
  var e = pt(), t = ge.identifierPrefix;
  if (re) {
    var n = Ct, r = St;
    n = (r & ~(1 << 32 - it(r) - 1)).toString(32) + n, t = ":" + t + "R" + n, n = li++, 0 < n && (t += "H" + n.toString(32)), t += ":";
  } else n = _g++, t = ":" + t + "r" + n.toString(32) + ":";
  return e.memoizedState = t;
}, unstable_isNewReconciler: !1 }, Fg = {
  readContext: Xe,
  useCallback: sp,
  useContext: Xe,
  useEffect: Aa,
  useImperativeHandle: op,
  useInsertionEffect: np,
  useLayoutEffect: rp,
  useMemo: lp,
  useReducer: Ds,
  useRef: tp,
  useState: function() {
    return Ds(ai);
  },
  useDebugValue: Oa,
  useDeferredValue: function(e) {
    var t = Ze();
    return ap(t, pe.memoizedState, e);
  },
  useTransition: function() {
    var e = Ds(ai)[0], t = Ze().memoizedState;
    return [e, t];
  },
  useMutableSource: Yf,
  useSyncExternalStore: Gf,
  useId: cp,
  unstable_isNewReconciler: !1
}, Wg = { readContext: Xe, useCallback: sp, useContext: Xe, useEffect: Aa, useImperativeHandle: op, useInsertionEffect: np, useLayoutEffect: rp, useMemo: lp, useReducer: As, useRef: tp, useState: function() {
  return As(ai);
}, useDebugValue: Oa, useDeferredValue: function(e) {
  var t = Ze();
  return pe === null ? t.memoizedState = e : ap(t, pe.memoizedState, e);
}, useTransition: function() {
  var e = As(ai)[0], t = Ze().memoizedState;
  return [e, t];
}, useMutableSource: Yf, useSyncExternalStore: Gf, useId: cp, unstable_isNewReconciler: !1 };
function tt(e, t) {
  if (e && e.defaultProps) {
    t = le({}, t), e = e.defaultProps;
    for (var n in e) t[n] === void 0 && (t[n] = e[n]);
    return t;
  }
  return t;
}
function _l(e, t, n, r) {
  t = e.memoizedState, n = n(r, t), n = n == null ? t : le({}, t, n), e.memoizedState = n, e.lanes === 0 && (e.updateQueue.baseState = n);
}
var Jo = { isMounted: function(e) {
  return (e = e._reactInternals) ? En(e) === e : !1;
}, enqueueSetState: function(e, t, n) {
  e = e._reactInternals;
  var r = ze(), i = Kt(e), o = Et(r, i);
  o.payload = t, n != null && (o.callback = n), t = Ut(e, o, i), t !== null && (ot(t, e, i, r), ro(t, e, i));
}, enqueueReplaceState: function(e, t, n) {
  e = e._reactInternals;
  var r = ze(), i = Kt(e), o = Et(r, i);
  o.tag = 1, o.payload = t, n != null && (o.callback = n), t = Ut(e, o, i), t !== null && (ot(t, e, i, r), ro(t, e, i));
}, enqueueForceUpdate: function(e, t) {
  e = e._reactInternals;
  var n = ze(), r = Kt(e), i = Et(n, r);
  i.tag = 2, t != null && (i.callback = t), t = Ut(e, i, r), t !== null && (ot(t, e, r, n), ro(t, e, r));
} };
function lu(e, t, n, r, i, o, s) {
  return e = e.stateNode, typeof e.shouldComponentUpdate == "function" ? e.shouldComponentUpdate(r, o, s) : t.prototype && t.prototype.isPureReactComponent ? !ti(n, r) || !ti(i, o) : !0;
}
function pp(e, t, n) {
  var r = !1, i = qt, o = t.contextType;
  return typeof o == "object" && o !== null ? o = Xe(o) : (i = Re(t) ? vn : Ce.current, r = t.contextTypes, o = (r = r != null) ? rr(e, i) : qt), t = new t(n, o), e.memoizedState = t.state !== null && t.state !== void 0 ? t.state : null, t.updater = Jo, e.stateNode = t, t._reactInternals = e, r && (e = e.stateNode, e.__reactInternalMemoizedUnmaskedChildContext = i, e.__reactInternalMemoizedMaskedChildContext = o), t;
}
function au(e, t, n, r) {
  e = t.state, typeof t.componentWillReceiveProps == "function" && t.componentWillReceiveProps(n, r), typeof t.UNSAFE_componentWillReceiveProps == "function" && t.UNSAFE_componentWillReceiveProps(n, r), t.state !== e && Jo.enqueueReplaceState(t, t.state, null);
}
function Il(e, t, n, r) {
  var i = e.stateNode;
  i.props = n, i.state = e.memoizedState, i.refs = {}, La(e);
  var o = t.contextType;
  typeof o == "object" && o !== null ? i.context = Xe(o) : (o = Re(t) ? vn : Ce.current, i.context = rr(e, o)), i.state = e.memoizedState, o = t.getDerivedStateFromProps, typeof o == "function" && (_l(e, t, o, n), i.state = e.memoizedState), typeof t.getDerivedStateFromProps == "function" || typeof i.getSnapshotBeforeUpdate == "function" || typeof i.UNSAFE_componentWillMount != "function" && typeof i.componentWillMount != "function" || (t = i.state, typeof i.componentWillMount == "function" && i.componentWillMount(), typeof i.UNSAFE_componentWillMount == "function" && i.UNSAFE_componentWillMount(), t !== i.state && Jo.enqueueReplaceState(i, i.state, null), Mo(e, n, i, r), i.state = e.memoizedState), typeof i.componentDidMount == "function" && (e.flags |= 4194308);
}
function lr(e, t) {
  try {
    var n = "", r = t;
    do
      n += mm(r), r = r.return;
    while (r);
    var i = n;
  } catch (o) {
    i = `
Error generating stack: ` + o.message + `
` + o.stack;
  }
  return { value: e, source: t, stack: i, digest: null };
}
function Os(e, t, n) {
  return { value: e, source: null, stack: n ?? null, digest: t ?? null };
}
function Dl(e, t) {
  try {
    console.error(t.value);
  } catch (n) {
    setTimeout(function() {
      throw n;
    });
  }
}
var Bg = typeof WeakMap == "function" ? WeakMap : Map;
function hp(e, t, n) {
  n = Et(-1, n), n.tag = 3, n.payload = { element: null };
  var r = t.value;
  return n.callback = function() {
    Ro || (Ro = !0, Ql = r), Dl(e, t);
  }, n;
}
function mp(e, t, n) {
  n = Et(-1, n), n.tag = 3;
  var r = e.type.getDerivedStateFromError;
  if (typeof r == "function") {
    var i = t.value;
    n.payload = function() {
      return r(i);
    }, n.callback = function() {
      Dl(e, t);
    };
  }
  var o = e.stateNode;
  return o !== null && typeof o.componentDidCatch == "function" && (n.callback = function() {
    Dl(e, t), typeof r != "function" && (Vt === null ? Vt = /* @__PURE__ */ new Set([this]) : Vt.add(this));
    var s = t.stack;
    this.componentDidCatch(t.value, { componentStack: s !== null ? s : "" });
  }), n;
}
function cu(e, t, n) {
  var r = e.pingCache;
  if (r === null) {
    r = e.pingCache = new Bg();
    var i = /* @__PURE__ */ new Set();
    r.set(t, i);
  } else i = r.get(t), i === void 0 && (i = /* @__PURE__ */ new Set(), r.set(t, i));
  i.has(n) || (i.add(n), e = nv.bind(null, e, t, n), t.then(e, e));
}
function uu(e) {
  do {
    var t;
    if ((t = e.tag === 13) && (t = e.memoizedState, t = t !== null ? t.dehydrated !== null : !0), t) return e;
    e = e.return;
  } while (e !== null);
  return null;
}
function du(e, t, n, r, i) {
  return e.mode & 1 ? (e.flags |= 65536, e.lanes = i, e) : (e === t ? e.flags |= 65536 : (e.flags |= 128, n.flags |= 131072, n.flags &= -52805, n.tag === 1 && (n.alternate === null ? n.tag = 17 : (t = Et(-1, 1), t.tag = 2, Ut(n, t, 1))), n.lanes |= 1), e);
}
var Hg = Tt.ReactCurrentOwner, Pe = !1;
function Ee(e, t, n, r) {
  t.child = e === null ? Uf(t, null, n, r) : or(t, e.child, n, r);
}
function fu(e, t, n, r, i) {
  n = n.render;
  var o = t.ref;
  return Zn(t, i), r = Ia(e, t, n, r, o, i), n = Da(), e !== null && !Pe ? (t.updateQueue = e.updateQueue, t.flags &= -2053, e.lanes &= ~i, Mt(e, t, i)) : (re && n && Ca(t), t.flags |= 1, Ee(e, t, r, i), t.child);
}
function pu(e, t, n, r, i) {
  if (e === null) {
    var o = n.type;
    return typeof o == "function" && !Qa(o) && o.defaultProps === void 0 && n.compare === null && n.defaultProps === void 0 ? (t.tag = 15, t.type = o, gp(e, t, o, r, i)) : (e = co(n.type, null, r, t, t.mode, i), e.ref = t.ref, e.return = t, t.child = e);
  }
  if (o = e.child, !(e.lanes & i)) {
    var s = o.memoizedProps;
    if (n = n.compare, n = n !== null ? n : ti, n(s, r) && e.ref === t.ref) return Mt(e, t, i);
  }
  return t.flags |= 1, e = Qt(o, r), e.ref = t.ref, e.return = t, t.child = e;
}
function gp(e, t, n, r, i) {
  if (e !== null) {
    var o = e.memoizedProps;
    if (ti(o, r) && e.ref === t.ref) if (Pe = !1, t.pendingProps = r = o, (e.lanes & i) !== 0) e.flags & 131072 && (Pe = !0);
    else return t.lanes = e.lanes, Mt(e, t, i);
  }
  return Al(e, t, n, r, i);
}
function vp(e, t, n) {
  var r = t.pendingProps, i = r.children, o = e !== null ? e.memoizedState : null;
  if (r.mode === "hidden") if (!(t.mode & 1)) t.memoizedState = { baseLanes: 0, cachePool: null, transitions: null }, J(Un, Oe), Oe |= n;
  else {
    if (!(n & 1073741824)) return e = o !== null ? o.baseLanes | n : n, t.lanes = t.childLanes = 1073741824, t.memoizedState = { baseLanes: e, cachePool: null, transitions: null }, t.updateQueue = null, J(Un, Oe), Oe |= e, null;
    t.memoizedState = { baseLanes: 0, cachePool: null, transitions: null }, r = o !== null ? o.baseLanes : n, J(Un, Oe), Oe |= r;
  }
  else o !== null ? (r = o.baseLanes | n, t.memoizedState = null) : r = n, J(Un, Oe), Oe |= r;
  return Ee(e, t, i, n), t.child;
}
function yp(e, t) {
  var n = t.ref;
  (e === null && n !== null || e !== null && e.ref !== n) && (t.flags |= 512, t.flags |= 2097152);
}
function Al(e, t, n, r, i) {
  var o = Re(n) ? vn : Ce.current;
  return o = rr(t, o), Zn(t, i), n = Ia(e, t, n, r, o, i), r = Da(), e !== null && !Pe ? (t.updateQueue = e.updateQueue, t.flags &= -2053, e.lanes &= ~i, Mt(e, t, i)) : (re && r && Ca(t), t.flags |= 1, Ee(e, t, n, i), t.child);
}
function hu(e, t, n, r, i) {
  if (Re(n)) {
    var o = !0;
    Co(t);
  } else o = !1;
  if (Zn(t, i), t.stateNode === null) so(e, t), pp(t, n, r), Il(t, n, r, i), r = !0;
  else if (e === null) {
    var s = t.stateNode, l = t.memoizedProps;
    s.props = l;
    var a = s.context, u = n.contextType;
    typeof u == "object" && u !== null ? u = Xe(u) : (u = Re(n) ? vn : Ce.current, u = rr(t, u));
    var p = n.getDerivedStateFromProps, h = typeof p == "function" || typeof s.getSnapshotBeforeUpdate == "function";
    h || typeof s.UNSAFE_componentWillReceiveProps != "function" && typeof s.componentWillReceiveProps != "function" || (l !== r || a !== u) && au(t, s, r, u), _t = !1;
    var m = t.memoizedState;
    s.state = m, Mo(t, r, s, i), a = t.memoizedState, l !== r || m !== a || $e.current || _t ? (typeof p == "function" && (_l(t, n, p, r), a = t.memoizedState), (l = _t || lu(t, n, l, r, m, a, u)) ? (h || typeof s.UNSAFE_componentWillMount != "function" && typeof s.componentWillMount != "function" || (typeof s.componentWillMount == "function" && s.componentWillMount(), typeof s.UNSAFE_componentWillMount == "function" && s.UNSAFE_componentWillMount()), typeof s.componentDidMount == "function" && (t.flags |= 4194308)) : (typeof s.componentDidMount == "function" && (t.flags |= 4194308), t.memoizedProps = r, t.memoizedState = a), s.props = r, s.state = a, s.context = u, r = l) : (typeof s.componentDidMount == "function" && (t.flags |= 4194308), r = !1);
  } else {
    s = t.stateNode, Kf(e, t), l = t.memoizedProps, u = t.type === t.elementType ? l : tt(t.type, l), s.props = u, h = t.pendingProps, m = s.context, a = n.contextType, typeof a == "object" && a !== null ? a = Xe(a) : (a = Re(n) ? vn : Ce.current, a = rr(t, a));
    var y = n.getDerivedStateFromProps;
    (p = typeof y == "function" || typeof s.getSnapshotBeforeUpdate == "function") || typeof s.UNSAFE_componentWillReceiveProps != "function" && typeof s.componentWillReceiveProps != "function" || (l !== h || m !== a) && au(t, s, r, a), _t = !1, m = t.memoizedState, s.state = m, Mo(t, r, s, i);
    var S = t.memoizedState;
    l !== h || m !== S || $e.current || _t ? (typeof y == "function" && (_l(t, n, y, r), S = t.memoizedState), (u = _t || lu(t, n, u, r, m, S, a) || !1) ? (p || typeof s.UNSAFE_componentWillUpdate != "function" && typeof s.componentWillUpdate != "function" || (typeof s.componentWillUpdate == "function" && s.componentWillUpdate(r, S, a), typeof s.UNSAFE_componentWillUpdate == "function" && s.UNSAFE_componentWillUpdate(r, S, a)), typeof s.componentDidUpdate == "function" && (t.flags |= 4), typeof s.getSnapshotBeforeUpdate == "function" && (t.flags |= 1024)) : (typeof s.componentDidUpdate != "function" || l === e.memoizedProps && m === e.memoizedState || (t.flags |= 4), typeof s.getSnapshotBeforeUpdate != "function" || l === e.memoizedProps && m === e.memoizedState || (t.flags |= 1024), t.memoizedProps = r, t.memoizedState = S), s.props = r, s.state = S, s.context = a, r = u) : (typeof s.componentDidUpdate != "function" || l === e.memoizedProps && m === e.memoizedState || (t.flags |= 4), typeof s.getSnapshotBeforeUpdate != "function" || l === e.memoizedProps && m === e.memoizedState || (t.flags |= 1024), r = !1);
  }
  return Ol(e, t, n, r, o, i);
}
function Ol(e, t, n, r, i, o) {
  yp(e, t);
  var s = (t.flags & 128) !== 0;
  if (!r && !s) return i && Jc(t, n, !1), Mt(e, t, o);
  r = t.stateNode, Hg.current = t;
  var l = s && typeof n.getDerivedStateFromError != "function" ? null : r.render();
  return t.flags |= 1, e !== null && s ? (t.child = or(t, e.child, null, o), t.child = or(t, null, l, o)) : Ee(e, t, l, o), t.memoizedState = r.state, i && Jc(t, n, !0), t.child;
}
function xp(e) {
  var t = e.stateNode;
  t.pendingContext ? Zc(e, t.pendingContext, t.pendingContext !== t.context) : t.context && Zc(e, t.context, !1), Pa(e, t.containerInfo);
}
function mu(e, t, n, r, i) {
  return ir(), za(i), t.flags |= 256, Ee(e, t, n, r), t.child;
}
var Fl = { dehydrated: null, treeContext: null, retryLane: 0 };
function Wl(e) {
  return { baseLanes: e, cachePool: null, transitions: null };
}
function bp(e, t, n) {
  var r = t.pendingProps, i = oe.current, o = !1, s = (t.flags & 128) !== 0, l;
  if ((l = s) || (l = e !== null && e.memoizedState === null ? !1 : (i & 2) !== 0), l ? (o = !0, t.flags &= -129) : (e === null || e.memoizedState !== null) && (i |= 1), J(oe, i & 1), e === null)
    return $l(t), e = t.memoizedState, e !== null && (e = e.dehydrated, e !== null) ? (t.mode & 1 ? e.data === "$!" ? t.lanes = 8 : t.lanes = 1073741824 : t.lanes = 1, null) : (s = r.children, e = r.fallback, o ? (r = t.mode, o = t.child, s = { mode: "hidden", children: s }, !(r & 1) && o !== null ? (o.childLanes = 0, o.pendingProps = s) : o = ns(s, r, 0, null), e = gn(e, r, n, null), o.return = t, e.return = t, o.sibling = e, t.child = o, t.child.memoizedState = Wl(n), t.memoizedState = Fl, e) : Fa(t, s));
  if (i = e.memoizedState, i !== null && (l = i.dehydrated, l !== null)) return Ug(e, t, s, r, l, i, n);
  if (o) {
    o = r.fallback, s = t.mode, i = e.child, l = i.sibling;
    var a = { mode: "hidden", children: r.children };
    return !(s & 1) && t.child !== i ? (r = t.child, r.childLanes = 0, r.pendingProps = a, t.deletions = null) : (r = Qt(i, a), r.subtreeFlags = i.subtreeFlags & 14680064), l !== null ? o = Qt(l, o) : (o = gn(o, s, n, null), o.flags |= 2), o.return = t, r.return = t, r.sibling = o, t.child = r, r = o, o = t.child, s = e.child.memoizedState, s = s === null ? Wl(n) : { baseLanes: s.baseLanes | n, cachePool: null, transitions: s.transitions }, o.memoizedState = s, o.childLanes = e.childLanes & ~n, t.memoizedState = Fl, r;
  }
  return o = e.child, e = o.sibling, r = Qt(o, { mode: "visible", children: r.children }), !(t.mode & 1) && (r.lanes = n), r.return = t, r.sibling = null, e !== null && (n = t.deletions, n === null ? (t.deletions = [e], t.flags |= 16) : n.push(e)), t.child = r, t.memoizedState = null, r;
}
function Fa(e, t) {
  return t = ns({ mode: "visible", children: t }, e.mode, 0, null), t.return = e, e.child = t;
}
function Ai(e, t, n, r) {
  return r !== null && za(r), or(t, e.child, null, n), e = Fa(t, t.pendingProps.children), e.flags |= 2, t.memoizedState = null, e;
}
function Ug(e, t, n, r, i, o, s) {
  if (n)
    return t.flags & 256 ? (t.flags &= -257, r = Os(Error(_(422))), Ai(e, t, s, r)) : t.memoizedState !== null ? (t.child = e.child, t.flags |= 128, null) : (o = r.fallback, i = t.mode, r = ns({ mode: "visible", children: r.children }, i, 0, null), o = gn(o, i, s, null), o.flags |= 2, r.return = t, o.return = t, r.sibling = o, t.child = r, t.mode & 1 && or(t, e.child, null, s), t.child.memoizedState = Wl(s), t.memoizedState = Fl, o);
  if (!(t.mode & 1)) return Ai(e, t, s, null);
  if (i.data === "$!") {
    if (r = i.nextSibling && i.nextSibling.dataset, r) var l = r.dgst;
    return r = l, o = Error(_(419)), r = Os(o, r, void 0), Ai(e, t, s, r);
  }
  if (l = (s & e.childLanes) !== 0, Pe || l) {
    if (r = ge, r !== null) {
      switch (s & -s) {
        case 4:
          i = 2;
          break;
        case 16:
          i = 8;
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
          i = 32;
          break;
        case 536870912:
          i = 268435456;
          break;
        default:
          i = 0;
      }
      i = i & (r.suspendedLanes | s) ? 0 : i, i !== 0 && i !== o.retryLane && (o.retryLane = i, Nt(e, i), ot(r, e, i, -1));
    }
    return Ka(), r = Os(Error(_(421))), Ai(e, t, s, r);
  }
  return i.data === "$?" ? (t.flags |= 128, t.child = e.child, t = rv.bind(null, e), i._reactRetry = t, null) : (e = o.treeContext, We = Ht(i.nextSibling), Be = t, re = !0, rt = null, e !== null && (Qe[Ye++] = St, Qe[Ye++] = Ct, Qe[Ye++] = yn, St = e.id, Ct = e.overflow, yn = t), t = Fa(t, r.children), t.flags |= 4096, t);
}
function gu(e, t, n) {
  e.lanes |= t;
  var r = e.alternate;
  r !== null && (r.lanes |= t), Rl(e.return, t, n);
}
function Fs(e, t, n, r, i) {
  var o = e.memoizedState;
  o === null ? e.memoizedState = { isBackwards: t, rendering: null, renderingStartTime: 0, last: r, tail: n, tailMode: i } : (o.isBackwards = t, o.rendering = null, o.renderingStartTime = 0, o.last = r, o.tail = n, o.tailMode = i);
}
function wp(e, t, n) {
  var r = t.pendingProps, i = r.revealOrder, o = r.tail;
  if (Ee(e, t, r.children, n), r = oe.current, r & 2) r = r & 1 | 2, t.flags |= 128;
  else {
    if (e !== null && e.flags & 128) e: for (e = t.child; e !== null; ) {
      if (e.tag === 13) e.memoizedState !== null && gu(e, n, t);
      else if (e.tag === 19) gu(e, n, t);
      else if (e.child !== null) {
        e.child.return = e, e = e.child;
        continue;
      }
      if (e === t) break e;
      for (; e.sibling === null; ) {
        if (e.return === null || e.return === t) break e;
        e = e.return;
      }
      e.sibling.return = e.return, e = e.sibling;
    }
    r &= 1;
  }
  if (J(oe, r), !(t.mode & 1)) t.memoizedState = null;
  else switch (i) {
    case "forwards":
      for (n = t.child, i = null; n !== null; ) e = n.alternate, e !== null && To(e) === null && (i = n), n = n.sibling;
      n = i, n === null ? (i = t.child, t.child = null) : (i = n.sibling, n.sibling = null), Fs(t, !1, i, n, o);
      break;
    case "backwards":
      for (n = null, i = t.child, t.child = null; i !== null; ) {
        if (e = i.alternate, e !== null && To(e) === null) {
          t.child = i;
          break;
        }
        e = i.sibling, i.sibling = n, n = i, i = e;
      }
      Fs(t, !0, n, null, o);
      break;
    case "together":
      Fs(t, !1, null, null, void 0);
      break;
    default:
      t.memoizedState = null;
  }
  return t.child;
}
function so(e, t) {
  !(t.mode & 1) && e !== null && (e.alternate = null, t.alternate = null, t.flags |= 2);
}
function Mt(e, t, n) {
  if (e !== null && (t.dependencies = e.dependencies), bn |= t.lanes, !(n & t.childLanes)) return null;
  if (e !== null && t.child !== e.child) throw Error(_(153));
  if (t.child !== null) {
    for (e = t.child, n = Qt(e, e.pendingProps), t.child = n, n.return = t; e.sibling !== null; ) e = e.sibling, n = n.sibling = Qt(e, e.pendingProps), n.return = t;
    n.sibling = null;
  }
  return t.child;
}
function Vg(e, t, n) {
  switch (t.tag) {
    case 3:
      xp(t), ir();
      break;
    case 5:
      Qf(t);
      break;
    case 1:
      Re(t.type) && Co(t);
      break;
    case 4:
      Pa(t, t.stateNode.containerInfo);
      break;
    case 10:
      var r = t.type._context, i = t.memoizedProps.value;
      J(jo, r._currentValue), r._currentValue = i;
      break;
    case 13:
      if (r = t.memoizedState, r !== null)
        return r.dehydrated !== null ? (J(oe, oe.current & 1), t.flags |= 128, null) : n & t.child.childLanes ? bp(e, t, n) : (J(oe, oe.current & 1), e = Mt(e, t, n), e !== null ? e.sibling : null);
      J(oe, oe.current & 1);
      break;
    case 19:
      if (r = (n & t.childLanes) !== 0, e.flags & 128) {
        if (r) return wp(e, t, n);
        t.flags |= 128;
      }
      if (i = t.memoizedState, i !== null && (i.rendering = null, i.tail = null, i.lastEffect = null), J(oe, oe.current), r) break;
      return null;
    case 22:
    case 23:
      return t.lanes = 0, vp(e, t, n);
  }
  return Mt(e, t, n);
}
var kp, Bl, Sp, Cp;
kp = function(e, t) {
  for (var n = t.child; n !== null; ) {
    if (n.tag === 5 || n.tag === 6) e.appendChild(n.stateNode);
    else if (n.tag !== 4 && n.child !== null) {
      n.child.return = n, n = n.child;
      continue;
    }
    if (n === t) break;
    for (; n.sibling === null; ) {
      if (n.return === null || n.return === t) return;
      n = n.return;
    }
    n.sibling.return = n.return, n = n.sibling;
  }
};
Bl = function() {
};
Sp = function(e, t, n, r) {
  var i = e.memoizedProps;
  if (i !== r) {
    e = t.stateNode, hn(gt.current);
    var o = null;
    switch (n) {
      case "input":
        i = ul(e, i), r = ul(e, r), o = [];
        break;
      case "select":
        i = le({}, i, { value: void 0 }), r = le({}, r, { value: void 0 }), o = [];
        break;
      case "textarea":
        i = pl(e, i), r = pl(e, r), o = [];
        break;
      default:
        typeof i.onClick != "function" && typeof r.onClick == "function" && (e.onclick = ko);
    }
    ml(n, r);
    var s;
    n = null;
    for (u in i) if (!r.hasOwnProperty(u) && i.hasOwnProperty(u) && i[u] != null) if (u === "style") {
      var l = i[u];
      for (s in l) l.hasOwnProperty(s) && (n || (n = {}), n[s] = "");
    } else u !== "dangerouslySetInnerHTML" && u !== "children" && u !== "suppressContentEditableWarning" && u !== "suppressHydrationWarning" && u !== "autoFocus" && (Yr.hasOwnProperty(u) ? o || (o = []) : (o = o || []).push(u, null));
    for (u in r) {
      var a = r[u];
      if (l = i != null ? i[u] : void 0, r.hasOwnProperty(u) && a !== l && (a != null || l != null)) if (u === "style") if (l) {
        for (s in l) !l.hasOwnProperty(s) || a && a.hasOwnProperty(s) || (n || (n = {}), n[s] = "");
        for (s in a) a.hasOwnProperty(s) && l[s] !== a[s] && (n || (n = {}), n[s] = a[s]);
      } else n || (o || (o = []), o.push(
        u,
        n
      )), n = a;
      else u === "dangerouslySetInnerHTML" ? (a = a ? a.__html : void 0, l = l ? l.__html : void 0, a != null && l !== a && (o = o || []).push(u, a)) : u === "children" ? typeof a != "string" && typeof a != "number" || (o = o || []).push(u, "" + a) : u !== "suppressContentEditableWarning" && u !== "suppressHydrationWarning" && (Yr.hasOwnProperty(u) ? (a != null && u === "onScroll" && ee("scroll", e), o || l === a || (o = [])) : (o = o || []).push(u, a));
    }
    n && (o = o || []).push("style", n);
    var u = o;
    (t.updateQueue = u) && (t.flags |= 4);
  }
};
Cp = function(e, t, n, r) {
  n !== r && (t.flags |= 4);
};
function kr(e, t) {
  if (!re) switch (e.tailMode) {
    case "hidden":
      t = e.tail;
      for (var n = null; t !== null; ) t.alternate !== null && (n = t), t = t.sibling;
      n === null ? e.tail = null : n.sibling = null;
      break;
    case "collapsed":
      n = e.tail;
      for (var r = null; n !== null; ) n.alternate !== null && (r = n), n = n.sibling;
      r === null ? t || e.tail === null ? e.tail = null : e.tail.sibling = null : r.sibling = null;
  }
}
function ke(e) {
  var t = e.alternate !== null && e.alternate.child === e.child, n = 0, r = 0;
  if (t) for (var i = e.child; i !== null; ) n |= i.lanes | i.childLanes, r |= i.subtreeFlags & 14680064, r |= i.flags & 14680064, i.return = e, i = i.sibling;
  else for (i = e.child; i !== null; ) n |= i.lanes | i.childLanes, r |= i.subtreeFlags, r |= i.flags, i.return = e, i = i.sibling;
  return e.subtreeFlags |= r, e.childLanes = n, t;
}
function Kg(e, t, n) {
  var r = t.pendingProps;
  switch (Ea(t), t.tag) {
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
      return ke(t), null;
    case 1:
      return Re(t.type) && So(), ke(t), null;
    case 3:
      return r = t.stateNode, sr(), te($e), te(Ce), Ra(), r.pendingContext && (r.context = r.pendingContext, r.pendingContext = null), (e === null || e.child === null) && (Ii(t) ? t.flags |= 4 : e === null || e.memoizedState.isDehydrated && !(t.flags & 256) || (t.flags |= 1024, rt !== null && (ql(rt), rt = null))), Bl(e, t), ke(t), null;
    case 5:
      $a(t);
      var i = hn(si.current);
      if (n = t.type, e !== null && t.stateNode != null) Sp(e, t, n, r, i), e.ref !== t.ref && (t.flags |= 512, t.flags |= 2097152);
      else {
        if (!r) {
          if (t.stateNode === null) throw Error(_(166));
          return ke(t), null;
        }
        if (e = hn(gt.current), Ii(t)) {
          r = t.stateNode, n = t.type;
          var o = t.memoizedProps;
          switch (r[ht] = t, r[ii] = o, e = (t.mode & 1) !== 0, n) {
            case "dialog":
              ee("cancel", r), ee("close", r);
              break;
            case "iframe":
            case "object":
            case "embed":
              ee("load", r);
              break;
            case "video":
            case "audio":
              for (i = 0; i < Rr.length; i++) ee(Rr[i], r);
              break;
            case "source":
              ee("error", r);
              break;
            case "img":
            case "image":
            case "link":
              ee(
                "error",
                r
              ), ee("load", r);
              break;
            case "details":
              ee("toggle", r);
              break;
            case "input":
              Ec(r, o), ee("invalid", r);
              break;
            case "select":
              r._wrapperState = { wasMultiple: !!o.multiple }, ee("invalid", r);
              break;
            case "textarea":
              jc(r, o), ee("invalid", r);
          }
          ml(n, o), i = null;
          for (var s in o) if (o.hasOwnProperty(s)) {
            var l = o[s];
            s === "children" ? typeof l == "string" ? r.textContent !== l && (o.suppressHydrationWarning !== !0 && _i(r.textContent, l, e), i = ["children", l]) : typeof l == "number" && r.textContent !== "" + l && (o.suppressHydrationWarning !== !0 && _i(
              r.textContent,
              l,
              e
            ), i = ["children", "" + l]) : Yr.hasOwnProperty(s) && l != null && s === "onScroll" && ee("scroll", r);
          }
          switch (n) {
            case "input":
              ji(r), zc(r, o, !0);
              break;
            case "textarea":
              ji(r), Nc(r);
              break;
            case "select":
            case "option":
              break;
            default:
              typeof o.onClick == "function" && (r.onclick = ko);
          }
          r = i, t.updateQueue = r, r !== null && (t.flags |= 4);
        } else {
          s = i.nodeType === 9 ? i : i.ownerDocument, e === "http://www.w3.org/1999/xhtml" && (e = Xd(n)), e === "http://www.w3.org/1999/xhtml" ? n === "script" ? (e = s.createElement("div"), e.innerHTML = "<script><\/script>", e = e.removeChild(e.firstChild)) : typeof r.is == "string" ? e = s.createElement(n, { is: r.is }) : (e = s.createElement(n), n === "select" && (s = e, r.multiple ? s.multiple = !0 : r.size && (s.size = r.size))) : e = s.createElementNS(e, n), e[ht] = t, e[ii] = r, kp(e, t, !1, !1), t.stateNode = e;
          e: {
            switch (s = gl(n, r), n) {
              case "dialog":
                ee("cancel", e), ee("close", e), i = r;
                break;
              case "iframe":
              case "object":
              case "embed":
                ee("load", e), i = r;
                break;
              case "video":
              case "audio":
                for (i = 0; i < Rr.length; i++) ee(Rr[i], e);
                i = r;
                break;
              case "source":
                ee("error", e), i = r;
                break;
              case "img":
              case "image":
              case "link":
                ee(
                  "error",
                  e
                ), ee("load", e), i = r;
                break;
              case "details":
                ee("toggle", e), i = r;
                break;
              case "input":
                Ec(e, r), i = ul(e, r), ee("invalid", e);
                break;
              case "option":
                i = r;
                break;
              case "select":
                e._wrapperState = { wasMultiple: !!r.multiple }, i = le({}, r, { value: void 0 }), ee("invalid", e);
                break;
              case "textarea":
                jc(e, r), i = pl(e, r), ee("invalid", e);
                break;
              default:
                i = r;
            }
            ml(n, i), l = i;
            for (o in l) if (l.hasOwnProperty(o)) {
              var a = l[o];
              o === "style" ? ef(e, a) : o === "dangerouslySetInnerHTML" ? (a = a ? a.__html : void 0, a != null && Zd(e, a)) : o === "children" ? typeof a == "string" ? (n !== "textarea" || a !== "") && Gr(e, a) : typeof a == "number" && Gr(e, "" + a) : o !== "suppressContentEditableWarning" && o !== "suppressHydrationWarning" && o !== "autoFocus" && (Yr.hasOwnProperty(o) ? a != null && o === "onScroll" && ee("scroll", e) : a != null && ua(e, o, a, s));
            }
            switch (n) {
              case "input":
                ji(e), zc(e, r, !1);
                break;
              case "textarea":
                ji(e), Nc(e);
                break;
              case "option":
                r.value != null && e.setAttribute("value", "" + Gt(r.value));
                break;
              case "select":
                e.multiple = !!r.multiple, o = r.value, o != null ? Yn(e, !!r.multiple, o, !1) : r.defaultValue != null && Yn(
                  e,
                  !!r.multiple,
                  r.defaultValue,
                  !0
                );
                break;
              default:
                typeof i.onClick == "function" && (e.onclick = ko);
            }
            switch (n) {
              case "button":
              case "input":
              case "select":
              case "textarea":
                r = !!r.autoFocus;
                break e;
              case "img":
                r = !0;
                break e;
              default:
                r = !1;
            }
          }
          r && (t.flags |= 4);
        }
        t.ref !== null && (t.flags |= 512, t.flags |= 2097152);
      }
      return ke(t), null;
    case 6:
      if (e && t.stateNode != null) Cp(e, t, e.memoizedProps, r);
      else {
        if (typeof r != "string" && t.stateNode === null) throw Error(_(166));
        if (n = hn(si.current), hn(gt.current), Ii(t)) {
          if (r = t.stateNode, n = t.memoizedProps, r[ht] = t, (o = r.nodeValue !== n) && (e = Be, e !== null)) switch (e.tag) {
            case 3:
              _i(r.nodeValue, n, (e.mode & 1) !== 0);
              break;
            case 5:
              e.memoizedProps.suppressHydrationWarning !== !0 && _i(r.nodeValue, n, (e.mode & 1) !== 0);
          }
          o && (t.flags |= 4);
        } else r = (n.nodeType === 9 ? n : n.ownerDocument).createTextNode(r), r[ht] = t, t.stateNode = r;
      }
      return ke(t), null;
    case 13:
      if (te(oe), r = t.memoizedState, e === null || e.memoizedState !== null && e.memoizedState.dehydrated !== null) {
        if (re && We !== null && t.mode & 1 && !(t.flags & 128)) Bf(), ir(), t.flags |= 98560, o = !1;
        else if (o = Ii(t), r !== null && r.dehydrated !== null) {
          if (e === null) {
            if (!o) throw Error(_(318));
            if (o = t.memoizedState, o = o !== null ? o.dehydrated : null, !o) throw Error(_(317));
            o[ht] = t;
          } else ir(), !(t.flags & 128) && (t.memoizedState = null), t.flags |= 4;
          ke(t), o = !1;
        } else rt !== null && (ql(rt), rt = null), o = !0;
        if (!o) return t.flags & 65536 ? t : null;
      }
      return t.flags & 128 ? (t.lanes = n, t) : (r = r !== null, r !== (e !== null && e.memoizedState !== null) && r && (t.child.flags |= 8192, t.mode & 1 && (e === null || oe.current & 1 ? he === 0 && (he = 3) : Ka())), t.updateQueue !== null && (t.flags |= 4), ke(t), null);
    case 4:
      return sr(), Bl(e, t), e === null && ni(t.stateNode.containerInfo), ke(t), null;
    case 10:
      return Ma(t.type._context), ke(t), null;
    case 17:
      return Re(t.type) && So(), ke(t), null;
    case 19:
      if (te(oe), o = t.memoizedState, o === null) return ke(t), null;
      if (r = (t.flags & 128) !== 0, s = o.rendering, s === null) if (r) kr(o, !1);
      else {
        if (he !== 0 || e !== null && e.flags & 128) for (e = t.child; e !== null; ) {
          if (s = To(e), s !== null) {
            for (t.flags |= 128, kr(o, !1), r = s.updateQueue, r !== null && (t.updateQueue = r, t.flags |= 4), t.subtreeFlags = 0, r = n, n = t.child; n !== null; ) o = n, e = r, o.flags &= 14680066, s = o.alternate, s === null ? (o.childLanes = 0, o.lanes = e, o.child = null, o.subtreeFlags = 0, o.memoizedProps = null, o.memoizedState = null, o.updateQueue = null, o.dependencies = null, o.stateNode = null) : (o.childLanes = s.childLanes, o.lanes = s.lanes, o.child = s.child, o.subtreeFlags = 0, o.deletions = null, o.memoizedProps = s.memoizedProps, o.memoizedState = s.memoizedState, o.updateQueue = s.updateQueue, o.type = s.type, e = s.dependencies, o.dependencies = e === null ? null : { lanes: e.lanes, firstContext: e.firstContext }), n = n.sibling;
            return J(oe, oe.current & 1 | 2), t.child;
          }
          e = e.sibling;
        }
        o.tail !== null && de() > ar && (t.flags |= 128, r = !0, kr(o, !1), t.lanes = 4194304);
      }
      else {
        if (!r) if (e = To(s), e !== null) {
          if (t.flags |= 128, r = !0, n = e.updateQueue, n !== null && (t.updateQueue = n, t.flags |= 4), kr(o, !0), o.tail === null && o.tailMode === "hidden" && !s.alternate && !re) return ke(t), null;
        } else 2 * de() - o.renderingStartTime > ar && n !== 1073741824 && (t.flags |= 128, r = !0, kr(o, !1), t.lanes = 4194304);
        o.isBackwards ? (s.sibling = t.child, t.child = s) : (n = o.last, n !== null ? n.sibling = s : t.child = s, o.last = s);
      }
      return o.tail !== null ? (t = o.tail, o.rendering = t, o.tail = t.sibling, o.renderingStartTime = de(), t.sibling = null, n = oe.current, J(oe, r ? n & 1 | 2 : n & 1), t) : (ke(t), null);
    case 22:
    case 23:
      return Va(), r = t.memoizedState !== null, e !== null && e.memoizedState !== null !== r && (t.flags |= 8192), r && t.mode & 1 ? Oe & 1073741824 && (ke(t), t.subtreeFlags & 6 && (t.flags |= 8192)) : ke(t), null;
    case 24:
      return null;
    case 25:
      return null;
  }
  throw Error(_(156, t.tag));
}
function Qg(e, t) {
  switch (Ea(t), t.tag) {
    case 1:
      return Re(t.type) && So(), e = t.flags, e & 65536 ? (t.flags = e & -65537 | 128, t) : null;
    case 3:
      return sr(), te($e), te(Ce), Ra(), e = t.flags, e & 65536 && !(e & 128) ? (t.flags = e & -65537 | 128, t) : null;
    case 5:
      return $a(t), null;
    case 13:
      if (te(oe), e = t.memoizedState, e !== null && e.dehydrated !== null) {
        if (t.alternate === null) throw Error(_(340));
        ir();
      }
      return e = t.flags, e & 65536 ? (t.flags = e & -65537 | 128, t) : null;
    case 19:
      return te(oe), null;
    case 4:
      return sr(), null;
    case 10:
      return Ma(t.type._context), null;
    case 22:
    case 23:
      return Va(), null;
    case 24:
      return null;
    default:
      return null;
  }
}
var Oi = !1, Se = !1, Yg = typeof WeakSet == "function" ? WeakSet : Set, H = null;
function Hn(e, t) {
  var n = e.ref;
  if (n !== null) if (typeof n == "function") try {
    n(null);
  } catch (r) {
    ce(e, t, r);
  }
  else n.current = null;
}
function Hl(e, t, n) {
  try {
    n();
  } catch (r) {
    ce(e, t, r);
  }
}
var vu = !1;
function Gg(e, t) {
  if (zl = xo, e = Mf(), Sa(e)) {
    if ("selectionStart" in e) var n = { start: e.selectionStart, end: e.selectionEnd };
    else e: {
      n = (n = e.ownerDocument) && n.defaultView || window;
      var r = n.getSelection && n.getSelection();
      if (r && r.rangeCount !== 0) {
        n = r.anchorNode;
        var i = r.anchorOffset, o = r.focusNode;
        r = r.focusOffset;
        try {
          n.nodeType, o.nodeType;
        } catch {
          n = null;
          break e;
        }
        var s = 0, l = -1, a = -1, u = 0, p = 0, h = e, m = null;
        t: for (; ; ) {
          for (var y; h !== n || i !== 0 && h.nodeType !== 3 || (l = s + i), h !== o || r !== 0 && h.nodeType !== 3 || (a = s + r), h.nodeType === 3 && (s += h.nodeValue.length), (y = h.firstChild) !== null; )
            m = h, h = y;
          for (; ; ) {
            if (h === e) break t;
            if (m === n && ++u === i && (l = s), m === o && ++p === r && (a = s), (y = h.nextSibling) !== null) break;
            h = m, m = h.parentNode;
          }
          h = y;
        }
        n = l === -1 || a === -1 ? null : { start: l, end: a };
      } else n = null;
    }
    n = n || { start: 0, end: 0 };
  } else n = null;
  for (jl = { focusedElem: e, selectionRange: n }, xo = !1, H = t; H !== null; ) if (t = H, e = t.child, (t.subtreeFlags & 1028) !== 0 && e !== null) e.return = t, H = e;
  else for (; H !== null; ) {
    t = H;
    try {
      var S = t.alternate;
      if (t.flags & 1024) switch (t.tag) {
        case 0:
        case 11:
        case 15:
          break;
        case 1:
          if (S !== null) {
            var C = S.memoizedProps, N = S.memoizedState, d = t.stateNode, f = d.getSnapshotBeforeUpdate(t.elementType === t.type ? C : tt(t.type, C), N);
            d.__reactInternalSnapshotBeforeUpdate = f;
          }
          break;
        case 3:
          var v = t.stateNode.containerInfo;
          v.nodeType === 1 ? v.textContent = "" : v.nodeType === 9 && v.documentElement && v.removeChild(v.documentElement);
          break;
        case 5:
        case 6:
        case 4:
        case 17:
          break;
        default:
          throw Error(_(163));
      }
    } catch (k) {
      ce(t, t.return, k);
    }
    if (e = t.sibling, e !== null) {
      e.return = t.return, H = e;
      break;
    }
    H = t.return;
  }
  return S = vu, vu = !1, S;
}
function Hr(e, t, n) {
  var r = t.updateQueue;
  if (r = r !== null ? r.lastEffect : null, r !== null) {
    var i = r = r.next;
    do {
      if ((i.tag & e) === e) {
        var o = i.destroy;
        i.destroy = void 0, o !== void 0 && Hl(t, n, o);
      }
      i = i.next;
    } while (i !== r);
  }
}
function es(e, t) {
  if (t = t.updateQueue, t = t !== null ? t.lastEffect : null, t !== null) {
    var n = t = t.next;
    do {
      if ((n.tag & e) === e) {
        var r = n.create;
        n.destroy = r();
      }
      n = n.next;
    } while (n !== t);
  }
}
function Ul(e) {
  var t = e.ref;
  if (t !== null) {
    var n = e.stateNode;
    switch (e.tag) {
      case 5:
        e = n;
        break;
      default:
        e = n;
    }
    typeof t == "function" ? t(e) : t.current = e;
  }
}
function Ep(e) {
  var t = e.alternate;
  t !== null && (e.alternate = null, Ep(t)), e.child = null, e.deletions = null, e.sibling = null, e.tag === 5 && (t = e.stateNode, t !== null && (delete t[ht], delete t[ii], delete t[Tl], delete t[Lg], delete t[Pg])), e.stateNode = null, e.return = null, e.dependencies = null, e.memoizedProps = null, e.memoizedState = null, e.pendingProps = null, e.stateNode = null, e.updateQueue = null;
}
function zp(e) {
  return e.tag === 5 || e.tag === 3 || e.tag === 4;
}
function yu(e) {
  e: for (; ; ) {
    for (; e.sibling === null; ) {
      if (e.return === null || zp(e.return)) return null;
      e = e.return;
    }
    for (e.sibling.return = e.return, e = e.sibling; e.tag !== 5 && e.tag !== 6 && e.tag !== 18; ) {
      if (e.flags & 2 || e.child === null || e.tag === 4) continue e;
      e.child.return = e, e = e.child;
    }
    if (!(e.flags & 2)) return e.stateNode;
  }
}
function Vl(e, t, n) {
  var r = e.tag;
  if (r === 5 || r === 6) e = e.stateNode, t ? n.nodeType === 8 ? n.parentNode.insertBefore(e, t) : n.insertBefore(e, t) : (n.nodeType === 8 ? (t = n.parentNode, t.insertBefore(e, n)) : (t = n, t.appendChild(e)), n = n._reactRootContainer, n != null || t.onclick !== null || (t.onclick = ko));
  else if (r !== 4 && (e = e.child, e !== null)) for (Vl(e, t, n), e = e.sibling; e !== null; ) Vl(e, t, n), e = e.sibling;
}
function Kl(e, t, n) {
  var r = e.tag;
  if (r === 5 || r === 6) e = e.stateNode, t ? n.insertBefore(e, t) : n.appendChild(e);
  else if (r !== 4 && (e = e.child, e !== null)) for (Kl(e, t, n), e = e.sibling; e !== null; ) Kl(e, t, n), e = e.sibling;
}
var ye = null, nt = !1;
function $t(e, t, n) {
  for (n = n.child; n !== null; ) jp(e, t, n), n = n.sibling;
}
function jp(e, t, n) {
  if (mt && typeof mt.onCommitFiberUnmount == "function") try {
    mt.onCommitFiberUnmount(Ko, n);
  } catch {
  }
  switch (n.tag) {
    case 5:
      Se || Hn(n, t);
    case 6:
      var r = ye, i = nt;
      ye = null, $t(e, t, n), ye = r, nt = i, ye !== null && (nt ? (e = ye, n = n.stateNode, e.nodeType === 8 ? e.parentNode.removeChild(n) : e.removeChild(n)) : ye.removeChild(n.stateNode));
      break;
    case 18:
      ye !== null && (nt ? (e = ye, n = n.stateNode, e.nodeType === 8 ? $s(e.parentNode, n) : e.nodeType === 1 && $s(e, n), Jr(e)) : $s(ye, n.stateNode));
      break;
    case 4:
      r = ye, i = nt, ye = n.stateNode.containerInfo, nt = !0, $t(e, t, n), ye = r, nt = i;
      break;
    case 0:
    case 11:
    case 14:
    case 15:
      if (!Se && (r = n.updateQueue, r !== null && (r = r.lastEffect, r !== null))) {
        i = r = r.next;
        do {
          var o = i, s = o.destroy;
          o = o.tag, s !== void 0 && (o & 2 || o & 4) && Hl(n, t, s), i = i.next;
        } while (i !== r);
      }
      $t(e, t, n);
      break;
    case 1:
      if (!Se && (Hn(n, t), r = n.stateNode, typeof r.componentWillUnmount == "function")) try {
        r.props = n.memoizedProps, r.state = n.memoizedState, r.componentWillUnmount();
      } catch (l) {
        ce(n, t, l);
      }
      $t(e, t, n);
      break;
    case 21:
      $t(e, t, n);
      break;
    case 22:
      n.mode & 1 ? (Se = (r = Se) || n.memoizedState !== null, $t(e, t, n), Se = r) : $t(e, t, n);
      break;
    default:
      $t(e, t, n);
  }
}
function xu(e) {
  var t = e.updateQueue;
  if (t !== null) {
    e.updateQueue = null;
    var n = e.stateNode;
    n === null && (n = e.stateNode = new Yg()), t.forEach(function(r) {
      var i = iv.bind(null, e, r);
      n.has(r) || (n.add(r), r.then(i, i));
    });
  }
}
function et(e, t) {
  var n = t.deletions;
  if (n !== null) for (var r = 0; r < n.length; r++) {
    var i = n[r];
    try {
      var o = e, s = t, l = s;
      e: for (; l !== null; ) {
        switch (l.tag) {
          case 5:
            ye = l.stateNode, nt = !1;
            break e;
          case 3:
            ye = l.stateNode.containerInfo, nt = !0;
            break e;
          case 4:
            ye = l.stateNode.containerInfo, nt = !0;
            break e;
        }
        l = l.return;
      }
      if (ye === null) throw Error(_(160));
      jp(o, s, i), ye = null, nt = !1;
      var a = i.alternate;
      a !== null && (a.return = null), i.return = null;
    } catch (u) {
      ce(i, t, u);
    }
  }
  if (t.subtreeFlags & 12854) for (t = t.child; t !== null; ) Np(t, e), t = t.sibling;
}
function Np(e, t) {
  var n = e.alternate, r = e.flags;
  switch (e.tag) {
    case 0:
    case 11:
    case 14:
    case 15:
      if (et(t, e), ct(e), r & 4) {
        try {
          Hr(3, e, e.return), es(3, e);
        } catch (C) {
          ce(e, e.return, C);
        }
        try {
          Hr(5, e, e.return);
        } catch (C) {
          ce(e, e.return, C);
        }
      }
      break;
    case 1:
      et(t, e), ct(e), r & 512 && n !== null && Hn(n, n.return);
      break;
    case 5:
      if (et(t, e), ct(e), r & 512 && n !== null && Hn(n, n.return), e.flags & 32) {
        var i = e.stateNode;
        try {
          Gr(i, "");
        } catch (C) {
          ce(e, e.return, C);
        }
      }
      if (r & 4 && (i = e.stateNode, i != null)) {
        var o = e.memoizedProps, s = n !== null ? n.memoizedProps : o, l = e.type, a = e.updateQueue;
        if (e.updateQueue = null, a !== null) try {
          l === "input" && o.type === "radio" && o.name != null && Gd(i, o), gl(l, s);
          var u = gl(l, o);
          for (s = 0; s < a.length; s += 2) {
            var p = a[s], h = a[s + 1];
            p === "style" ? ef(i, h) : p === "dangerouslySetInnerHTML" ? Zd(i, h) : p === "children" ? Gr(i, h) : ua(i, p, h, u);
          }
          switch (l) {
            case "input":
              dl(i, o);
              break;
            case "textarea":
              qd(i, o);
              break;
            case "select":
              var m = i._wrapperState.wasMultiple;
              i._wrapperState.wasMultiple = !!o.multiple;
              var y = o.value;
              y != null ? Yn(i, !!o.multiple, y, !1) : m !== !!o.multiple && (o.defaultValue != null ? Yn(
                i,
                !!o.multiple,
                o.defaultValue,
                !0
              ) : Yn(i, !!o.multiple, o.multiple ? [] : "", !1));
          }
          i[ii] = o;
        } catch (C) {
          ce(e, e.return, C);
        }
      }
      break;
    case 6:
      if (et(t, e), ct(e), r & 4) {
        if (e.stateNode === null) throw Error(_(162));
        i = e.stateNode, o = e.memoizedProps;
        try {
          i.nodeValue = o;
        } catch (C) {
          ce(e, e.return, C);
        }
      }
      break;
    case 3:
      if (et(t, e), ct(e), r & 4 && n !== null && n.memoizedState.isDehydrated) try {
        Jr(t.containerInfo);
      } catch (C) {
        ce(e, e.return, C);
      }
      break;
    case 4:
      et(t, e), ct(e);
      break;
    case 13:
      et(t, e), ct(e), i = e.child, i.flags & 8192 && (o = i.memoizedState !== null, i.stateNode.isHidden = o, !o || i.alternate !== null && i.alternate.memoizedState !== null || (Ha = de())), r & 4 && xu(e);
      break;
    case 22:
      if (p = n !== null && n.memoizedState !== null, e.mode & 1 ? (Se = (u = Se) || p, et(t, e), Se = u) : et(t, e), ct(e), r & 8192) {
        if (u = e.memoizedState !== null, (e.stateNode.isHidden = u) && !p && e.mode & 1) for (H = e, p = e.child; p !== null; ) {
          for (h = H = p; H !== null; ) {
            switch (m = H, y = m.child, m.tag) {
              case 0:
              case 11:
              case 14:
              case 15:
                Hr(4, m, m.return);
                break;
              case 1:
                Hn(m, m.return);
                var S = m.stateNode;
                if (typeof S.componentWillUnmount == "function") {
                  r = m, n = m.return;
                  try {
                    t = r, S.props = t.memoizedProps, S.state = t.memoizedState, S.componentWillUnmount();
                  } catch (C) {
                    ce(r, n, C);
                  }
                }
                break;
              case 5:
                Hn(m, m.return);
                break;
              case 22:
                if (m.memoizedState !== null) {
                  wu(h);
                  continue;
                }
            }
            y !== null ? (y.return = m, H = y) : wu(h);
          }
          p = p.sibling;
        }
        e: for (p = null, h = e; ; ) {
          if (h.tag === 5) {
            if (p === null) {
              p = h;
              try {
                i = h.stateNode, u ? (o = i.style, typeof o.setProperty == "function" ? o.setProperty("display", "none", "important") : o.display = "none") : (l = h.stateNode, a = h.memoizedProps.style, s = a != null && a.hasOwnProperty("display") ? a.display : null, l.style.display = Jd("display", s));
              } catch (C) {
                ce(e, e.return, C);
              }
            }
          } else if (h.tag === 6) {
            if (p === null) try {
              h.stateNode.nodeValue = u ? "" : h.memoizedProps;
            } catch (C) {
              ce(e, e.return, C);
            }
          } else if ((h.tag !== 22 && h.tag !== 23 || h.memoizedState === null || h === e) && h.child !== null) {
            h.child.return = h, h = h.child;
            continue;
          }
          if (h === e) break e;
          for (; h.sibling === null; ) {
            if (h.return === null || h.return === e) break e;
            p === h && (p = null), h = h.return;
          }
          p === h && (p = null), h.sibling.return = h.return, h = h.sibling;
        }
      }
      break;
    case 19:
      et(t, e), ct(e), r & 4 && xu(e);
      break;
    case 21:
      break;
    default:
      et(
        t,
        e
      ), ct(e);
  }
}
function ct(e) {
  var t = e.flags;
  if (t & 2) {
    try {
      e: {
        for (var n = e.return; n !== null; ) {
          if (zp(n)) {
            var r = n;
            break e;
          }
          n = n.return;
        }
        throw Error(_(160));
      }
      switch (r.tag) {
        case 5:
          var i = r.stateNode;
          r.flags & 32 && (Gr(i, ""), r.flags &= -33);
          var o = yu(e);
          Kl(e, o, i);
          break;
        case 3:
        case 4:
          var s = r.stateNode.containerInfo, l = yu(e);
          Vl(e, l, s);
          break;
        default:
          throw Error(_(161));
      }
    } catch (a) {
      ce(e, e.return, a);
    }
    e.flags &= -3;
  }
  t & 4096 && (e.flags &= -4097);
}
function qg(e, t, n) {
  H = e, Mp(e);
}
function Mp(e, t, n) {
  for (var r = (e.mode & 1) !== 0; H !== null; ) {
    var i = H, o = i.child;
    if (i.tag === 22 && r) {
      var s = i.memoizedState !== null || Oi;
      if (!s) {
        var l = i.alternate, a = l !== null && l.memoizedState !== null || Se;
        l = Oi;
        var u = Se;
        if (Oi = s, (Se = a) && !u) for (H = i; H !== null; ) s = H, a = s.child, s.tag === 22 && s.memoizedState !== null ? ku(i) : a !== null ? (a.return = s, H = a) : ku(i);
        for (; o !== null; ) H = o, Mp(o), o = o.sibling;
        H = i, Oi = l, Se = u;
      }
      bu(e);
    } else i.subtreeFlags & 8772 && o !== null ? (o.return = i, H = o) : bu(e);
  }
}
function bu(e) {
  for (; H !== null; ) {
    var t = H;
    if (t.flags & 8772) {
      var n = t.alternate;
      try {
        if (t.flags & 8772) switch (t.tag) {
          case 0:
          case 11:
          case 15:
            Se || es(5, t);
            break;
          case 1:
            var r = t.stateNode;
            if (t.flags & 4 && !Se) if (n === null) r.componentDidMount();
            else {
              var i = t.elementType === t.type ? n.memoizedProps : tt(t.type, n.memoizedProps);
              r.componentDidUpdate(i, n.memoizedState, r.__reactInternalSnapshotBeforeUpdate);
            }
            var o = t.updateQueue;
            o !== null && iu(t, o, r);
            break;
          case 3:
            var s = t.updateQueue;
            if (s !== null) {
              if (n = null, t.child !== null) switch (t.child.tag) {
                case 5:
                  n = t.child.stateNode;
                  break;
                case 1:
                  n = t.child.stateNode;
              }
              iu(t, s, n);
            }
            break;
          case 5:
            var l = t.stateNode;
            if (n === null && t.flags & 4) {
              n = l;
              var a = t.memoizedProps;
              switch (t.type) {
                case "button":
                case "input":
                case "select":
                case "textarea":
                  a.autoFocus && n.focus();
                  break;
                case "img":
                  a.src && (n.src = a.src);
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
            if (t.memoizedState === null) {
              var u = t.alternate;
              if (u !== null) {
                var p = u.memoizedState;
                if (p !== null) {
                  var h = p.dehydrated;
                  h !== null && Jr(h);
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
            throw Error(_(163));
        }
        Se || t.flags & 512 && Ul(t);
      } catch (m) {
        ce(t, t.return, m);
      }
    }
    if (t === e) {
      H = null;
      break;
    }
    if (n = t.sibling, n !== null) {
      n.return = t.return, H = n;
      break;
    }
    H = t.return;
  }
}
function wu(e) {
  for (; H !== null; ) {
    var t = H;
    if (t === e) {
      H = null;
      break;
    }
    var n = t.sibling;
    if (n !== null) {
      n.return = t.return, H = n;
      break;
    }
    H = t.return;
  }
}
function ku(e) {
  for (; H !== null; ) {
    var t = H;
    try {
      switch (t.tag) {
        case 0:
        case 11:
        case 15:
          var n = t.return;
          try {
            es(4, t);
          } catch (a) {
            ce(t, n, a);
          }
          break;
        case 1:
          var r = t.stateNode;
          if (typeof r.componentDidMount == "function") {
            var i = t.return;
            try {
              r.componentDidMount();
            } catch (a) {
              ce(t, i, a);
            }
          }
          var o = t.return;
          try {
            Ul(t);
          } catch (a) {
            ce(t, o, a);
          }
          break;
        case 5:
          var s = t.return;
          try {
            Ul(t);
          } catch (a) {
            ce(t, s, a);
          }
      }
    } catch (a) {
      ce(t, t.return, a);
    }
    if (t === e) {
      H = null;
      break;
    }
    var l = t.sibling;
    if (l !== null) {
      l.return = t.return, H = l;
      break;
    }
    H = t.return;
  }
}
var Xg = Math.ceil, $o = Tt.ReactCurrentDispatcher, Wa = Tt.ReactCurrentOwner, qe = Tt.ReactCurrentBatchConfig, q = 0, ge = null, fe = null, xe = 0, Oe = 0, Un = Jt(0), he = 0, ui = null, bn = 0, ts = 0, Ba = 0, Ur = null, Le = null, Ha = 0, ar = 1 / 0, wt = null, Ro = !1, Ql = null, Vt = null, Fi = !1, Ot = null, _o = 0, Vr = 0, Yl = null, lo = -1, ao = 0;
function ze() {
  return q & 6 ? de() : lo !== -1 ? lo : lo = de();
}
function Kt(e) {
  return e.mode & 1 ? q & 2 && xe !== 0 ? xe & -xe : Rg.transition !== null ? (ao === 0 && (ao = pf()), ao) : (e = Z, e !== 0 || (e = window.event, e = e === void 0 ? 16 : bf(e.type)), e) : 1;
}
function ot(e, t, n, r) {
  if (50 < Vr) throw Vr = 0, Yl = null, Error(_(185));
  mi(e, n, r), (!(q & 2) || e !== ge) && (e === ge && (!(q & 2) && (ts |= n), he === 4 && Dt(e, xe)), _e(e, r), n === 1 && q === 0 && !(t.mode & 1) && (ar = de() + 500, Xo && en()));
}
function _e(e, t) {
  var n = e.callbackNode;
  Rm(e, t);
  var r = yo(e, e === ge ? xe : 0);
  if (r === 0) n !== null && Lc(n), e.callbackNode = null, e.callbackPriority = 0;
  else if (t = r & -r, e.callbackPriority !== t) {
    if (n != null && Lc(n), t === 1) e.tag === 0 ? $g(Su.bind(null, e)) : Of(Su.bind(null, e)), Mg(function() {
      !(q & 6) && en();
    }), n = null;
    else {
      switch (hf(r)) {
        case 1:
          n = ma;
          break;
        case 4:
          n = df;
          break;
        case 16:
          n = vo;
          break;
        case 536870912:
          n = ff;
          break;
        default:
          n = vo;
      }
      n = Dp(n, Tp.bind(null, e));
    }
    e.callbackPriority = t, e.callbackNode = n;
  }
}
function Tp(e, t) {
  if (lo = -1, ao = 0, q & 6) throw Error(_(327));
  var n = e.callbackNode;
  if (Jn() && e.callbackNode !== n) return null;
  var r = yo(e, e === ge ? xe : 0);
  if (r === 0) return null;
  if (r & 30 || r & e.expiredLanes || t) t = Io(e, r);
  else {
    t = r;
    var i = q;
    q |= 2;
    var o = Pp();
    (ge !== e || xe !== t) && (wt = null, ar = de() + 500, mn(e, t));
    do
      try {
        ev();
        break;
      } catch (l) {
        Lp(e, l);
      }
    while (!0);
    Na(), $o.current = o, q = i, fe !== null ? t = 0 : (ge = null, xe = 0, t = he);
  }
  if (t !== 0) {
    if (t === 2 && (i = wl(e), i !== 0 && (r = i, t = Gl(e, i))), t === 1) throw n = ui, mn(e, 0), Dt(e, r), _e(e, de()), n;
    if (t === 6) Dt(e, r);
    else {
      if (i = e.current.alternate, !(r & 30) && !Zg(i) && (t = Io(e, r), t === 2 && (o = wl(e), o !== 0 && (r = o, t = Gl(e, o))), t === 1)) throw n = ui, mn(e, 0), Dt(e, r), _e(e, de()), n;
      switch (e.finishedWork = i, e.finishedLanes = r, t) {
        case 0:
        case 1:
          throw Error(_(345));
        case 2:
          dn(e, Le, wt);
          break;
        case 3:
          if (Dt(e, r), (r & 130023424) === r && (t = Ha + 500 - de(), 10 < t)) {
            if (yo(e, 0) !== 0) break;
            if (i = e.suspendedLanes, (i & r) !== r) {
              ze(), e.pingedLanes |= e.suspendedLanes & i;
              break;
            }
            e.timeoutHandle = Ml(dn.bind(null, e, Le, wt), t);
            break;
          }
          dn(e, Le, wt);
          break;
        case 4:
          if (Dt(e, r), (r & 4194240) === r) break;
          for (t = e.eventTimes, i = -1; 0 < r; ) {
            var s = 31 - it(r);
            o = 1 << s, s = t[s], s > i && (i = s), r &= ~o;
          }
          if (r = i, r = de() - r, r = (120 > r ? 120 : 480 > r ? 480 : 1080 > r ? 1080 : 1920 > r ? 1920 : 3e3 > r ? 3e3 : 4320 > r ? 4320 : 1960 * Xg(r / 1960)) - r, 10 < r) {
            e.timeoutHandle = Ml(dn.bind(null, e, Le, wt), r);
            break;
          }
          dn(e, Le, wt);
          break;
        case 5:
          dn(e, Le, wt);
          break;
        default:
          throw Error(_(329));
      }
    }
  }
  return _e(e, de()), e.callbackNode === n ? Tp.bind(null, e) : null;
}
function Gl(e, t) {
  var n = Ur;
  return e.current.memoizedState.isDehydrated && (mn(e, t).flags |= 256), e = Io(e, t), e !== 2 && (t = Le, Le = n, t !== null && ql(t)), e;
}
function ql(e) {
  Le === null ? Le = e : Le.push.apply(Le, e);
}
function Zg(e) {
  for (var t = e; ; ) {
    if (t.flags & 16384) {
      var n = t.updateQueue;
      if (n !== null && (n = n.stores, n !== null)) for (var r = 0; r < n.length; r++) {
        var i = n[r], o = i.getSnapshot;
        i = i.value;
        try {
          if (!st(o(), i)) return !1;
        } catch {
          return !1;
        }
      }
    }
    if (n = t.child, t.subtreeFlags & 16384 && n !== null) n.return = t, t = n;
    else {
      if (t === e) break;
      for (; t.sibling === null; ) {
        if (t.return === null || t.return === e) return !0;
        t = t.return;
      }
      t.sibling.return = t.return, t = t.sibling;
    }
  }
  return !0;
}
function Dt(e, t) {
  for (t &= ~Ba, t &= ~ts, e.suspendedLanes |= t, e.pingedLanes &= ~t, e = e.expirationTimes; 0 < t; ) {
    var n = 31 - it(t), r = 1 << n;
    e[n] = -1, t &= ~r;
  }
}
function Su(e) {
  if (q & 6) throw Error(_(327));
  Jn();
  var t = yo(e, 0);
  if (!(t & 1)) return _e(e, de()), null;
  var n = Io(e, t);
  if (e.tag !== 0 && n === 2) {
    var r = wl(e);
    r !== 0 && (t = r, n = Gl(e, r));
  }
  if (n === 1) throw n = ui, mn(e, 0), Dt(e, t), _e(e, de()), n;
  if (n === 6) throw Error(_(345));
  return e.finishedWork = e.current.alternate, e.finishedLanes = t, dn(e, Le, wt), _e(e, de()), null;
}
function Ua(e, t) {
  var n = q;
  q |= 1;
  try {
    return e(t);
  } finally {
    q = n, q === 0 && (ar = de() + 500, Xo && en());
  }
}
function wn(e) {
  Ot !== null && Ot.tag === 0 && !(q & 6) && Jn();
  var t = q;
  q |= 1;
  var n = qe.transition, r = Z;
  try {
    if (qe.transition = null, Z = 1, e) return e();
  } finally {
    Z = r, qe.transition = n, q = t, !(q & 6) && en();
  }
}
function Va() {
  Oe = Un.current, te(Un);
}
function mn(e, t) {
  e.finishedWork = null, e.finishedLanes = 0;
  var n = e.timeoutHandle;
  if (n !== -1 && (e.timeoutHandle = -1, Ng(n)), fe !== null) for (n = fe.return; n !== null; ) {
    var r = n;
    switch (Ea(r), r.tag) {
      case 1:
        r = r.type.childContextTypes, r != null && So();
        break;
      case 3:
        sr(), te($e), te(Ce), Ra();
        break;
      case 5:
        $a(r);
        break;
      case 4:
        sr();
        break;
      case 13:
        te(oe);
        break;
      case 19:
        te(oe);
        break;
      case 10:
        Ma(r.type._context);
        break;
      case 22:
      case 23:
        Va();
    }
    n = n.return;
  }
  if (ge = e, fe = e = Qt(e.current, null), xe = Oe = t, he = 0, ui = null, Ba = ts = bn = 0, Le = Ur = null, pn !== null) {
    for (t = 0; t < pn.length; t++) if (n = pn[t], r = n.interleaved, r !== null) {
      n.interleaved = null;
      var i = r.next, o = n.pending;
      if (o !== null) {
        var s = o.next;
        o.next = i, r.next = s;
      }
      n.pending = r;
    }
    pn = null;
  }
  return e;
}
function Lp(e, t) {
  do {
    var n = fe;
    try {
      if (Na(), io.current = Po, Lo) {
        for (var r = se.memoizedState; r !== null; ) {
          var i = r.queue;
          i !== null && (i.pending = null), r = r.next;
        }
        Lo = !1;
      }
      if (xn = 0, me = pe = se = null, Br = !1, li = 0, Wa.current = null, n === null || n.return === null) {
        he = 1, ui = t, fe = null;
        break;
      }
      e: {
        var o = e, s = n.return, l = n, a = t;
        if (t = xe, l.flags |= 32768, a !== null && typeof a == "object" && typeof a.then == "function") {
          var u = a, p = l, h = p.tag;
          if (!(p.mode & 1) && (h === 0 || h === 11 || h === 15)) {
            var m = p.alternate;
            m ? (p.updateQueue = m.updateQueue, p.memoizedState = m.memoizedState, p.lanes = m.lanes) : (p.updateQueue = null, p.memoizedState = null);
          }
          var y = uu(s);
          if (y !== null) {
            y.flags &= -257, du(y, s, l, o, t), y.mode & 1 && cu(o, u, t), t = y, a = u;
            var S = t.updateQueue;
            if (S === null) {
              var C = /* @__PURE__ */ new Set();
              C.add(a), t.updateQueue = C;
            } else S.add(a);
            break e;
          } else {
            if (!(t & 1)) {
              cu(o, u, t), Ka();
              break e;
            }
            a = Error(_(426));
          }
        } else if (re && l.mode & 1) {
          var N = uu(s);
          if (N !== null) {
            !(N.flags & 65536) && (N.flags |= 256), du(N, s, l, o, t), za(lr(a, l));
            break e;
          }
        }
        o = a = lr(a, l), he !== 4 && (he = 2), Ur === null ? Ur = [o] : Ur.push(o), o = s;
        do {
          switch (o.tag) {
            case 3:
              o.flags |= 65536, t &= -t, o.lanes |= t;
              var d = hp(o, a, t);
              ru(o, d);
              break e;
            case 1:
              l = a;
              var f = o.type, v = o.stateNode;
              if (!(o.flags & 128) && (typeof f.getDerivedStateFromError == "function" || v !== null && typeof v.componentDidCatch == "function" && (Vt === null || !Vt.has(v)))) {
                o.flags |= 65536, t &= -t, o.lanes |= t;
                var k = mp(o, l, t);
                ru(o, k);
                break e;
              }
          }
          o = o.return;
        } while (o !== null);
      }
      Rp(n);
    } catch (E) {
      t = E, fe === n && n !== null && (fe = n = n.return);
      continue;
    }
    break;
  } while (!0);
}
function Pp() {
  var e = $o.current;
  return $o.current = Po, e === null ? Po : e;
}
function Ka() {
  (he === 0 || he === 3 || he === 2) && (he = 4), ge === null || !(bn & 268435455) && !(ts & 268435455) || Dt(ge, xe);
}
function Io(e, t) {
  var n = q;
  q |= 2;
  var r = Pp();
  (ge !== e || xe !== t) && (wt = null, mn(e, t));
  do
    try {
      Jg();
      break;
    } catch (i) {
      Lp(e, i);
    }
  while (!0);
  if (Na(), q = n, $o.current = r, fe !== null) throw Error(_(261));
  return ge = null, xe = 0, he;
}
function Jg() {
  for (; fe !== null; ) $p(fe);
}
function ev() {
  for (; fe !== null && !Em(); ) $p(fe);
}
function $p(e) {
  var t = Ip(e.alternate, e, Oe);
  e.memoizedProps = e.pendingProps, t === null ? Rp(e) : fe = t, Wa.current = null;
}
function Rp(e) {
  var t = e;
  do {
    var n = t.alternate;
    if (e = t.return, t.flags & 32768) {
      if (n = Qg(n, t), n !== null) {
        n.flags &= 32767, fe = n;
        return;
      }
      if (e !== null) e.flags |= 32768, e.subtreeFlags = 0, e.deletions = null;
      else {
        he = 6, fe = null;
        return;
      }
    } else if (n = Kg(n, t, Oe), n !== null) {
      fe = n;
      return;
    }
    if (t = t.sibling, t !== null) {
      fe = t;
      return;
    }
    fe = t = e;
  } while (t !== null);
  he === 0 && (he = 5);
}
function dn(e, t, n) {
  var r = Z, i = qe.transition;
  try {
    qe.transition = null, Z = 1, tv(e, t, n, r);
  } finally {
    qe.transition = i, Z = r;
  }
  return null;
}
function tv(e, t, n, r) {
  do
    Jn();
  while (Ot !== null);
  if (q & 6) throw Error(_(327));
  n = e.finishedWork;
  var i = e.finishedLanes;
  if (n === null) return null;
  if (e.finishedWork = null, e.finishedLanes = 0, n === e.current) throw Error(_(177));
  e.callbackNode = null, e.callbackPriority = 0;
  var o = n.lanes | n.childLanes;
  if (_m(e, o), e === ge && (fe = ge = null, xe = 0), !(n.subtreeFlags & 2064) && !(n.flags & 2064) || Fi || (Fi = !0, Dp(vo, function() {
    return Jn(), null;
  })), o = (n.flags & 15990) !== 0, n.subtreeFlags & 15990 || o) {
    o = qe.transition, qe.transition = null;
    var s = Z;
    Z = 1;
    var l = q;
    q |= 4, Wa.current = null, Gg(e, n), Np(n, e), wg(jl), xo = !!zl, jl = zl = null, e.current = n, qg(n), zm(), q = l, Z = s, qe.transition = o;
  } else e.current = n;
  if (Fi && (Fi = !1, Ot = e, _o = i), o = e.pendingLanes, o === 0 && (Vt = null), Mm(n.stateNode), _e(e, de()), t !== null) for (r = e.onRecoverableError, n = 0; n < t.length; n++) i = t[n], r(i.value, { componentStack: i.stack, digest: i.digest });
  if (Ro) throw Ro = !1, e = Ql, Ql = null, e;
  return _o & 1 && e.tag !== 0 && Jn(), o = e.pendingLanes, o & 1 ? e === Yl ? Vr++ : (Vr = 0, Yl = e) : Vr = 0, en(), null;
}
function Jn() {
  if (Ot !== null) {
    var e = hf(_o), t = qe.transition, n = Z;
    try {
      if (qe.transition = null, Z = 16 > e ? 16 : e, Ot === null) var r = !1;
      else {
        if (e = Ot, Ot = null, _o = 0, q & 6) throw Error(_(331));
        var i = q;
        for (q |= 4, H = e.current; H !== null; ) {
          var o = H, s = o.child;
          if (H.flags & 16) {
            var l = o.deletions;
            if (l !== null) {
              for (var a = 0; a < l.length; a++) {
                var u = l[a];
                for (H = u; H !== null; ) {
                  var p = H;
                  switch (p.tag) {
                    case 0:
                    case 11:
                    case 15:
                      Hr(8, p, o);
                  }
                  var h = p.child;
                  if (h !== null) h.return = p, H = h;
                  else for (; H !== null; ) {
                    p = H;
                    var m = p.sibling, y = p.return;
                    if (Ep(p), p === u) {
                      H = null;
                      break;
                    }
                    if (m !== null) {
                      m.return = y, H = m;
                      break;
                    }
                    H = y;
                  }
                }
              }
              var S = o.alternate;
              if (S !== null) {
                var C = S.child;
                if (C !== null) {
                  S.child = null;
                  do {
                    var N = C.sibling;
                    C.sibling = null, C = N;
                  } while (C !== null);
                }
              }
              H = o;
            }
          }
          if (o.subtreeFlags & 2064 && s !== null) s.return = o, H = s;
          else e: for (; H !== null; ) {
            if (o = H, o.flags & 2048) switch (o.tag) {
              case 0:
              case 11:
              case 15:
                Hr(9, o, o.return);
            }
            var d = o.sibling;
            if (d !== null) {
              d.return = o.return, H = d;
              break e;
            }
            H = o.return;
          }
        }
        var f = e.current;
        for (H = f; H !== null; ) {
          s = H;
          var v = s.child;
          if (s.subtreeFlags & 2064 && v !== null) v.return = s, H = v;
          else e: for (s = f; H !== null; ) {
            if (l = H, l.flags & 2048) try {
              switch (l.tag) {
                case 0:
                case 11:
                case 15:
                  es(9, l);
              }
            } catch (E) {
              ce(l, l.return, E);
            }
            if (l === s) {
              H = null;
              break e;
            }
            var k = l.sibling;
            if (k !== null) {
              k.return = l.return, H = k;
              break e;
            }
            H = l.return;
          }
        }
        if (q = i, en(), mt && typeof mt.onPostCommitFiberRoot == "function") try {
          mt.onPostCommitFiberRoot(Ko, e);
        } catch {
        }
        r = !0;
      }
      return r;
    } finally {
      Z = n, qe.transition = t;
    }
  }
  return !1;
}
function Cu(e, t, n) {
  t = lr(n, t), t = hp(e, t, 1), e = Ut(e, t, 1), t = ze(), e !== null && (mi(e, 1, t), _e(e, t));
}
function ce(e, t, n) {
  if (e.tag === 3) Cu(e, e, n);
  else for (; t !== null; ) {
    if (t.tag === 3) {
      Cu(t, e, n);
      break;
    } else if (t.tag === 1) {
      var r = t.stateNode;
      if (typeof t.type.getDerivedStateFromError == "function" || typeof r.componentDidCatch == "function" && (Vt === null || !Vt.has(r))) {
        e = lr(n, e), e = mp(t, e, 1), t = Ut(t, e, 1), e = ze(), t !== null && (mi(t, 1, e), _e(t, e));
        break;
      }
    }
    t = t.return;
  }
}
function nv(e, t, n) {
  var r = e.pingCache;
  r !== null && r.delete(t), t = ze(), e.pingedLanes |= e.suspendedLanes & n, ge === e && (xe & n) === n && (he === 4 || he === 3 && (xe & 130023424) === xe && 500 > de() - Ha ? mn(e, 0) : Ba |= n), _e(e, t);
}
function _p(e, t) {
  t === 0 && (e.mode & 1 ? (t = Ti, Ti <<= 1, !(Ti & 130023424) && (Ti = 4194304)) : t = 1);
  var n = ze();
  e = Nt(e, t), e !== null && (mi(e, t, n), _e(e, n));
}
function rv(e) {
  var t = e.memoizedState, n = 0;
  t !== null && (n = t.retryLane), _p(e, n);
}
function iv(e, t) {
  var n = 0;
  switch (e.tag) {
    case 13:
      var r = e.stateNode, i = e.memoizedState;
      i !== null && (n = i.retryLane);
      break;
    case 19:
      r = e.stateNode;
      break;
    default:
      throw Error(_(314));
  }
  r !== null && r.delete(t), _p(e, n);
}
var Ip;
Ip = function(e, t, n) {
  if (e !== null) if (e.memoizedProps !== t.pendingProps || $e.current) Pe = !0;
  else {
    if (!(e.lanes & n) && !(t.flags & 128)) return Pe = !1, Vg(e, t, n);
    Pe = !!(e.flags & 131072);
  }
  else Pe = !1, re && t.flags & 1048576 && Ff(t, zo, t.index);
  switch (t.lanes = 0, t.tag) {
    case 2:
      var r = t.type;
      so(e, t), e = t.pendingProps;
      var i = rr(t, Ce.current);
      Zn(t, n), i = Ia(null, t, r, e, i, n);
      var o = Da();
      return t.flags |= 1, typeof i == "object" && i !== null && typeof i.render == "function" && i.$$typeof === void 0 ? (t.tag = 1, t.memoizedState = null, t.updateQueue = null, Re(r) ? (o = !0, Co(t)) : o = !1, t.memoizedState = i.state !== null && i.state !== void 0 ? i.state : null, La(t), i.updater = Jo, t.stateNode = i, i._reactInternals = t, Il(t, r, e, n), t = Ol(null, t, r, !0, o, n)) : (t.tag = 0, re && o && Ca(t), Ee(null, t, i, n), t = t.child), t;
    case 16:
      r = t.elementType;
      e: {
        switch (so(e, t), e = t.pendingProps, i = r._init, r = i(r._payload), t.type = r, i = t.tag = sv(r), e = tt(r, e), i) {
          case 0:
            t = Al(null, t, r, e, n);
            break e;
          case 1:
            t = hu(null, t, r, e, n);
            break e;
          case 11:
            t = fu(null, t, r, e, n);
            break e;
          case 14:
            t = pu(null, t, r, tt(r.type, e), n);
            break e;
        }
        throw Error(_(
          306,
          r,
          ""
        ));
      }
      return t;
    case 0:
      return r = t.type, i = t.pendingProps, i = t.elementType === r ? i : tt(r, i), Al(e, t, r, i, n);
    case 1:
      return r = t.type, i = t.pendingProps, i = t.elementType === r ? i : tt(r, i), hu(e, t, r, i, n);
    case 3:
      e: {
        if (xp(t), e === null) throw Error(_(387));
        r = t.pendingProps, o = t.memoizedState, i = o.element, Kf(e, t), Mo(t, r, null, n);
        var s = t.memoizedState;
        if (r = s.element, o.isDehydrated) if (o = { element: r, isDehydrated: !1, cache: s.cache, pendingSuspenseBoundaries: s.pendingSuspenseBoundaries, transitions: s.transitions }, t.updateQueue.baseState = o, t.memoizedState = o, t.flags & 256) {
          i = lr(Error(_(423)), t), t = mu(e, t, r, n, i);
          break e;
        } else if (r !== i) {
          i = lr(Error(_(424)), t), t = mu(e, t, r, n, i);
          break e;
        } else for (We = Ht(t.stateNode.containerInfo.firstChild), Be = t, re = !0, rt = null, n = Uf(t, null, r, n), t.child = n; n; ) n.flags = n.flags & -3 | 4096, n = n.sibling;
        else {
          if (ir(), r === i) {
            t = Mt(e, t, n);
            break e;
          }
          Ee(e, t, r, n);
        }
        t = t.child;
      }
      return t;
    case 5:
      return Qf(t), e === null && $l(t), r = t.type, i = t.pendingProps, o = e !== null ? e.memoizedProps : null, s = i.children, Nl(r, i) ? s = null : o !== null && Nl(r, o) && (t.flags |= 32), yp(e, t), Ee(e, t, s, n), t.child;
    case 6:
      return e === null && $l(t), null;
    case 13:
      return bp(e, t, n);
    case 4:
      return Pa(t, t.stateNode.containerInfo), r = t.pendingProps, e === null ? t.child = or(t, null, r, n) : Ee(e, t, r, n), t.child;
    case 11:
      return r = t.type, i = t.pendingProps, i = t.elementType === r ? i : tt(r, i), fu(e, t, r, i, n);
    case 7:
      return Ee(e, t, t.pendingProps, n), t.child;
    case 8:
      return Ee(e, t, t.pendingProps.children, n), t.child;
    case 12:
      return Ee(e, t, t.pendingProps.children, n), t.child;
    case 10:
      e: {
        if (r = t.type._context, i = t.pendingProps, o = t.memoizedProps, s = i.value, J(jo, r._currentValue), r._currentValue = s, o !== null) if (st(o.value, s)) {
          if (o.children === i.children && !$e.current) {
            t = Mt(e, t, n);
            break e;
          }
        } else for (o = t.child, o !== null && (o.return = t); o !== null; ) {
          var l = o.dependencies;
          if (l !== null) {
            s = o.child;
            for (var a = l.firstContext; a !== null; ) {
              if (a.context === r) {
                if (o.tag === 1) {
                  a = Et(-1, n & -n), a.tag = 2;
                  var u = o.updateQueue;
                  if (u !== null) {
                    u = u.shared;
                    var p = u.pending;
                    p === null ? a.next = a : (a.next = p.next, p.next = a), u.pending = a;
                  }
                }
                o.lanes |= n, a = o.alternate, a !== null && (a.lanes |= n), Rl(
                  o.return,
                  n,
                  t
                ), l.lanes |= n;
                break;
              }
              a = a.next;
            }
          } else if (o.tag === 10) s = o.type === t.type ? null : o.child;
          else if (o.tag === 18) {
            if (s = o.return, s === null) throw Error(_(341));
            s.lanes |= n, l = s.alternate, l !== null && (l.lanes |= n), Rl(s, n, t), s = o.sibling;
          } else s = o.child;
          if (s !== null) s.return = o;
          else for (s = o; s !== null; ) {
            if (s === t) {
              s = null;
              break;
            }
            if (o = s.sibling, o !== null) {
              o.return = s.return, s = o;
              break;
            }
            s = s.return;
          }
          o = s;
        }
        Ee(e, t, i.children, n), t = t.child;
      }
      return t;
    case 9:
      return i = t.type, r = t.pendingProps.children, Zn(t, n), i = Xe(i), r = r(i), t.flags |= 1, Ee(e, t, r, n), t.child;
    case 14:
      return r = t.type, i = tt(r, t.pendingProps), i = tt(r.type, i), pu(e, t, r, i, n);
    case 15:
      return gp(e, t, t.type, t.pendingProps, n);
    case 17:
      return r = t.type, i = t.pendingProps, i = t.elementType === r ? i : tt(r, i), so(e, t), t.tag = 1, Re(r) ? (e = !0, Co(t)) : e = !1, Zn(t, n), pp(t, r, i), Il(t, r, i, n), Ol(null, t, r, !0, e, n);
    case 19:
      return wp(e, t, n);
    case 22:
      return vp(e, t, n);
  }
  throw Error(_(156, t.tag));
};
function Dp(e, t) {
  return uf(e, t);
}
function ov(e, t, n, r) {
  this.tag = e, this.key = n, this.sibling = this.child = this.return = this.stateNode = this.type = this.elementType = null, this.index = 0, this.ref = null, this.pendingProps = t, this.dependencies = this.memoizedState = this.updateQueue = this.memoizedProps = null, this.mode = r, this.subtreeFlags = this.flags = 0, this.deletions = null, this.childLanes = this.lanes = 0, this.alternate = null;
}
function Ge(e, t, n, r) {
  return new ov(e, t, n, r);
}
function Qa(e) {
  return e = e.prototype, !(!e || !e.isReactComponent);
}
function sv(e) {
  if (typeof e == "function") return Qa(e) ? 1 : 0;
  if (e != null) {
    if (e = e.$$typeof, e === fa) return 11;
    if (e === pa) return 14;
  }
  return 2;
}
function Qt(e, t) {
  var n = e.alternate;
  return n === null ? (n = Ge(e.tag, t, e.key, e.mode), n.elementType = e.elementType, n.type = e.type, n.stateNode = e.stateNode, n.alternate = e, e.alternate = n) : (n.pendingProps = t, n.type = e.type, n.flags = 0, n.subtreeFlags = 0, n.deletions = null), n.flags = e.flags & 14680064, n.childLanes = e.childLanes, n.lanes = e.lanes, n.child = e.child, n.memoizedProps = e.memoizedProps, n.memoizedState = e.memoizedState, n.updateQueue = e.updateQueue, t = e.dependencies, n.dependencies = t === null ? null : { lanes: t.lanes, firstContext: t.firstContext }, n.sibling = e.sibling, n.index = e.index, n.ref = e.ref, n;
}
function co(e, t, n, r, i, o) {
  var s = 2;
  if (r = e, typeof e == "function") Qa(e) && (s = 1);
  else if (typeof e == "string") s = 5;
  else e: switch (e) {
    case Rn:
      return gn(n.children, i, o, t);
    case da:
      s = 8, i |= 8;
      break;
    case sl:
      return e = Ge(12, n, t, i | 2), e.elementType = sl, e.lanes = o, e;
    case ll:
      return e = Ge(13, n, t, i), e.elementType = ll, e.lanes = o, e;
    case al:
      return e = Ge(19, n, t, i), e.elementType = al, e.lanes = o, e;
    case Kd:
      return ns(n, i, o, t);
    default:
      if (typeof e == "object" && e !== null) switch (e.$$typeof) {
        case Ud:
          s = 10;
          break e;
        case Vd:
          s = 9;
          break e;
        case fa:
          s = 11;
          break e;
        case pa:
          s = 14;
          break e;
        case Rt:
          s = 16, r = null;
          break e;
      }
      throw Error(_(130, e == null ? e : typeof e, ""));
  }
  return t = Ge(s, n, t, i), t.elementType = e, t.type = r, t.lanes = o, t;
}
function gn(e, t, n, r) {
  return e = Ge(7, e, r, t), e.lanes = n, e;
}
function ns(e, t, n, r) {
  return e = Ge(22, e, r, t), e.elementType = Kd, e.lanes = n, e.stateNode = { isHidden: !1 }, e;
}
function Ws(e, t, n) {
  return e = Ge(6, e, null, t), e.lanes = n, e;
}
function Bs(e, t, n) {
  return t = Ge(4, e.children !== null ? e.children : [], e.key, t), t.lanes = n, t.stateNode = { containerInfo: e.containerInfo, pendingChildren: null, implementation: e.implementation }, t;
}
function lv(e, t, n, r, i) {
  this.tag = t, this.containerInfo = e, this.finishedWork = this.pingCache = this.current = this.pendingChildren = null, this.timeoutHandle = -1, this.callbackNode = this.pendingContext = this.context = null, this.callbackPriority = 0, this.eventTimes = ks(0), this.expirationTimes = ks(-1), this.entangledLanes = this.finishedLanes = this.mutableReadLanes = this.expiredLanes = this.pingedLanes = this.suspendedLanes = this.pendingLanes = 0, this.entanglements = ks(0), this.identifierPrefix = r, this.onRecoverableError = i, this.mutableSourceEagerHydrationData = null;
}
function Ya(e, t, n, r, i, o, s, l, a) {
  return e = new lv(e, t, n, l, a), t === 1 ? (t = 1, o === !0 && (t |= 8)) : t = 0, o = Ge(3, null, null, t), e.current = o, o.stateNode = e, o.memoizedState = { element: r, isDehydrated: n, cache: null, transitions: null, pendingSuspenseBoundaries: null }, La(o), e;
}
function av(e, t, n) {
  var r = 3 < arguments.length && arguments[3] !== void 0 ? arguments[3] : null;
  return { $$typeof: $n, key: r == null ? null : "" + r, children: e, containerInfo: t, implementation: n };
}
function Ap(e) {
  if (!e) return qt;
  e = e._reactInternals;
  e: {
    if (En(e) !== e || e.tag !== 1) throw Error(_(170));
    var t = e;
    do {
      switch (t.tag) {
        case 3:
          t = t.stateNode.context;
          break e;
        case 1:
          if (Re(t.type)) {
            t = t.stateNode.__reactInternalMemoizedMergedChildContext;
            break e;
          }
      }
      t = t.return;
    } while (t !== null);
    throw Error(_(171));
  }
  if (e.tag === 1) {
    var n = e.type;
    if (Re(n)) return Af(e, n, t);
  }
  return t;
}
function Op(e, t, n, r, i, o, s, l, a) {
  return e = Ya(n, r, !0, e, i, o, s, l, a), e.context = Ap(null), n = e.current, r = ze(), i = Kt(n), o = Et(r, i), o.callback = t ?? null, Ut(n, o, i), e.current.lanes = i, mi(e, i, r), _e(e, r), e;
}
function rs(e, t, n, r) {
  var i = t.current, o = ze(), s = Kt(i);
  return n = Ap(n), t.context === null ? t.context = n : t.pendingContext = n, t = Et(o, s), t.payload = { element: e }, r = r === void 0 ? null : r, r !== null && (t.callback = r), e = Ut(i, t, s), e !== null && (ot(e, i, s, o), ro(e, i, s)), s;
}
function Do(e) {
  if (e = e.current, !e.child) return null;
  switch (e.child.tag) {
    case 5:
      return e.child.stateNode;
    default:
      return e.child.stateNode;
  }
}
function Eu(e, t) {
  if (e = e.memoizedState, e !== null && e.dehydrated !== null) {
    var n = e.retryLane;
    e.retryLane = n !== 0 && n < t ? n : t;
  }
}
function Ga(e, t) {
  Eu(e, t), (e = e.alternate) && Eu(e, t);
}
function cv() {
  return null;
}
var Fp = typeof reportError == "function" ? reportError : function(e) {
  console.error(e);
};
function qa(e) {
  this._internalRoot = e;
}
is.prototype.render = qa.prototype.render = function(e) {
  var t = this._internalRoot;
  if (t === null) throw Error(_(409));
  rs(e, t, null, null);
};
is.prototype.unmount = qa.prototype.unmount = function() {
  var e = this._internalRoot;
  if (e !== null) {
    this._internalRoot = null;
    var t = e.containerInfo;
    wn(function() {
      rs(null, e, null, null);
    }), t[jt] = null;
  }
};
function is(e) {
  this._internalRoot = e;
}
is.prototype.unstable_scheduleHydration = function(e) {
  if (e) {
    var t = vf();
    e = { blockedOn: null, target: e, priority: t };
    for (var n = 0; n < It.length && t !== 0 && t < It[n].priority; n++) ;
    It.splice(n, 0, e), n === 0 && xf(e);
  }
};
function Xa(e) {
  return !(!e || e.nodeType !== 1 && e.nodeType !== 9 && e.nodeType !== 11);
}
function os(e) {
  return !(!e || e.nodeType !== 1 && e.nodeType !== 9 && e.nodeType !== 11 && (e.nodeType !== 8 || e.nodeValue !== " react-mount-point-unstable "));
}
function zu() {
}
function uv(e, t, n, r, i) {
  if (i) {
    if (typeof r == "function") {
      var o = r;
      r = function() {
        var u = Do(s);
        o.call(u);
      };
    }
    var s = Op(t, r, e, 0, null, !1, !1, "", zu);
    return e._reactRootContainer = s, e[jt] = s.current, ni(e.nodeType === 8 ? e.parentNode : e), wn(), s;
  }
  for (; i = e.lastChild; ) e.removeChild(i);
  if (typeof r == "function") {
    var l = r;
    r = function() {
      var u = Do(a);
      l.call(u);
    };
  }
  var a = Ya(e, 0, !1, null, null, !1, !1, "", zu);
  return e._reactRootContainer = a, e[jt] = a.current, ni(e.nodeType === 8 ? e.parentNode : e), wn(function() {
    rs(t, a, n, r);
  }), a;
}
function ss(e, t, n, r, i) {
  var o = n._reactRootContainer;
  if (o) {
    var s = o;
    if (typeof i == "function") {
      var l = i;
      i = function() {
        var a = Do(s);
        l.call(a);
      };
    }
    rs(t, s, e, i);
  } else s = uv(n, t, e, i, r);
  return Do(s);
}
mf = function(e) {
  switch (e.tag) {
    case 3:
      var t = e.stateNode;
      if (t.current.memoizedState.isDehydrated) {
        var n = $r(t.pendingLanes);
        n !== 0 && (ga(t, n | 1), _e(t, de()), !(q & 6) && (ar = de() + 500, en()));
      }
      break;
    case 13:
      wn(function() {
        var r = Nt(e, 1);
        if (r !== null) {
          var i = ze();
          ot(r, e, 1, i);
        }
      }), Ga(e, 1);
  }
};
va = function(e) {
  if (e.tag === 13) {
    var t = Nt(e, 134217728);
    if (t !== null) {
      var n = ze();
      ot(t, e, 134217728, n);
    }
    Ga(e, 134217728);
  }
};
gf = function(e) {
  if (e.tag === 13) {
    var t = Kt(e), n = Nt(e, t);
    if (n !== null) {
      var r = ze();
      ot(n, e, t, r);
    }
    Ga(e, t);
  }
};
vf = function() {
  return Z;
};
yf = function(e, t) {
  var n = Z;
  try {
    return Z = e, t();
  } finally {
    Z = n;
  }
};
yl = function(e, t, n) {
  switch (t) {
    case "input":
      if (dl(e, n), t = n.name, n.type === "radio" && t != null) {
        for (n = e; n.parentNode; ) n = n.parentNode;
        for (n = n.querySelectorAll("input[name=" + JSON.stringify("" + t) + '][type="radio"]'), t = 0; t < n.length; t++) {
          var r = n[t];
          if (r !== e && r.form === e.form) {
            var i = qo(r);
            if (!i) throw Error(_(90));
            Yd(r), dl(r, i);
          }
        }
      }
      break;
    case "textarea":
      qd(e, n);
      break;
    case "select":
      t = n.value, t != null && Yn(e, !!n.multiple, t, !1);
  }
};
rf = Ua;
of = wn;
var dv = { usingClientEntryPoint: !1, Events: [vi, An, qo, tf, nf, Ua] }, Sr = { findFiberByHostInstance: fn, bundleType: 0, version: "18.3.1", rendererPackageName: "react-dom" }, fv = { bundleType: Sr.bundleType, version: Sr.version, rendererPackageName: Sr.rendererPackageName, rendererConfig: Sr.rendererConfig, overrideHookState: null, overrideHookStateDeletePath: null, overrideHookStateRenamePath: null, overrideProps: null, overridePropsDeletePath: null, overridePropsRenamePath: null, setErrorHandler: null, setSuspenseHandler: null, scheduleUpdate: null, currentDispatcherRef: Tt.ReactCurrentDispatcher, findHostInstanceByFiber: function(e) {
  return e = af(e), e === null ? null : e.stateNode;
}, findFiberByHostInstance: Sr.findFiberByHostInstance || cv, findHostInstancesForRefresh: null, scheduleRefresh: null, scheduleRoot: null, setRefreshHandler: null, getCurrentFiber: null, reconcilerVersion: "18.3.1-next-f1338f8080-20240426" };
if (typeof __REACT_DEVTOOLS_GLOBAL_HOOK__ < "u") {
  var Wi = __REACT_DEVTOOLS_GLOBAL_HOOK__;
  if (!Wi.isDisabled && Wi.supportsFiber) try {
    Ko = Wi.inject(fv), mt = Wi;
  } catch {
  }
}
Ue.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED = dv;
Ue.createPortal = function(e, t) {
  var n = 2 < arguments.length && arguments[2] !== void 0 ? arguments[2] : null;
  if (!Xa(t)) throw Error(_(200));
  return av(e, t, null, n);
};
Ue.createRoot = function(e, t) {
  if (!Xa(e)) throw Error(_(299));
  var n = !1, r = "", i = Fp;
  return t != null && (t.unstable_strictMode === !0 && (n = !0), t.identifierPrefix !== void 0 && (r = t.identifierPrefix), t.onRecoverableError !== void 0 && (i = t.onRecoverableError)), t = Ya(e, 1, !1, null, null, n, !1, r, i), e[jt] = t.current, ni(e.nodeType === 8 ? e.parentNode : e), new qa(t);
};
Ue.findDOMNode = function(e) {
  if (e == null) return null;
  if (e.nodeType === 1) return e;
  var t = e._reactInternals;
  if (t === void 0)
    throw typeof e.render == "function" ? Error(_(188)) : (e = Object.keys(e).join(","), Error(_(268, e)));
  return e = af(t), e = e === null ? null : e.stateNode, e;
};
Ue.flushSync = function(e) {
  return wn(e);
};
Ue.hydrate = function(e, t, n) {
  if (!os(t)) throw Error(_(200));
  return ss(null, e, t, !0, n);
};
Ue.hydrateRoot = function(e, t, n) {
  if (!Xa(e)) throw Error(_(405));
  var r = n != null && n.hydratedSources || null, i = !1, o = "", s = Fp;
  if (n != null && (n.unstable_strictMode === !0 && (i = !0), n.identifierPrefix !== void 0 && (o = n.identifierPrefix), n.onRecoverableError !== void 0 && (s = n.onRecoverableError)), t = Op(t, null, e, 1, n ?? null, i, !1, o, s), e[jt] = t.current, ni(e), r) for (e = 0; e < r.length; e++) n = r[e], i = n._getVersion, i = i(n._source), t.mutableSourceEagerHydrationData == null ? t.mutableSourceEagerHydrationData = [n, i] : t.mutableSourceEagerHydrationData.push(
    n,
    i
  );
  return new is(t);
};
Ue.render = function(e, t, n) {
  if (!os(t)) throw Error(_(200));
  return ss(null, e, t, !1, n);
};
Ue.unmountComponentAtNode = function(e) {
  if (!os(e)) throw Error(_(40));
  return e._reactRootContainer ? (wn(function() {
    ss(null, null, e, !1, function() {
      e._reactRootContainer = null, e[jt] = null;
    });
  }), !0) : !1;
};
Ue.unstable_batchedUpdates = Ua;
Ue.unstable_renderSubtreeIntoContainer = function(e, t, n, r) {
  if (!os(n)) throw Error(_(200));
  if (e == null || e._reactInternals === void 0) throw Error(_(38));
  return ss(e, t, n, !1, r);
};
Ue.version = "18.3.1-next-f1338f8080-20240426";
function Wp() {
  if (!(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__ > "u" || typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE != "function"))
    try {
      __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE(Wp);
    } catch (e) {
      console.error(e);
    }
}
Wp(), Fd.exports = Ue;
var Bp = Fd.exports, Hp, ju = Bp;
Hp = ju.createRoot, ju.hydrateRoot;
const Nu = /(^|\n)((?:public\s+|private\s+|isolated\s+|transactional\s+|remote\s+|resource\s+)*)function\s+([A-Za-z_][\w]*)\s*\(([^)]*)\)\s*(returns\s+[^=\{]+?)?\s*\{/g, Mu = /(^|\n)((?:public\s+|private\s+|isolated\s+|transactional\s+|remote\s+|resource\s+)*)function\s+([A-Za-z_][\w]*)\s*\(([^)]*)\)\s*(returns\s+[^=;]+?)?\s*=\s*@runtime:bindFunction\s*\{\s*name\s*:\s*"([^"]+)"\s*\}\s*external\s*;/g;
function pv(e, t) {
  let n = 1, r = null, i = !1;
  for (let o = t + 1; o < e.length; o++) {
    const s = e[o];
    if (i) {
      i = !1;
      continue;
    }
    if (s === "\\") {
      i = !0;
      continue;
    }
    if (r) {
      s === r && (r = null);
      continue;
    }
    if (s === '"' || s === "'") {
      r = s;
      continue;
    }
    if (s === "/" && e[o + 1] === "/") {
      const l = e.indexOf(`
`, o + 2);
      o = l < 0 ? e.length : l;
      continue;
    }
    if (s === "{") n++;
    else if (s === "}" && (n--, n === 0))
      return o;
  }
  return -1;
}
function Up(e, t) {
  const n = [];
  Mu.lastIndex = 0;
  let r;
  for (; (r = Mu.exec(t)) !== null; ) {
    const o = r.index + r[1].length, s = (r[2] ?? "").trim(), l = r[3], a = (r[4] ?? "").trim(), u = (r[5] ?? "").trim(), p = r[6], h = [
      "function",
      l + "(" + a + ")",
      u || ""
    ].filter(Boolean).join(" ");
    n.push({
      name: l,
      signature: h,
      file: e,
      modifiers: s ? s.split(/\s+/) : [],
      body: "",
      span: { start: o, end: r.index + r[0].length },
      bodySpan: { start: r.index + r[0].length, end: r.index + r[0].length },
      external: !0,
      nativeSymbol: p
    });
  }
  Nu.lastIndex = 0;
  let i;
  for (; (i = Nu.exec(t)) !== null; ) {
    const o = i.index + i[1].length;
    if (n.some((S) => S.span.start === o)) continue;
    const s = (i[2] ?? "").trim(), l = i[3], a = (i[4] ?? "").trim(), u = (i[5] ?? "").trim(), p = i.index + i[0].length - 1, h = pv(t, p);
    if (h < 0) continue;
    const m = t.slice(p + 1, h).trim(), y = [
      "function",
      l + "(" + a + ")",
      u || ""
    ].filter(Boolean).join(" ");
    n.push({
      name: l,
      signature: y,
      file: e,
      modifiers: s ? s.split(/\s+/) : [],
      body: m,
      span: { start: o, end: h + 1 },
      bodySpan: { start: p + 1, end: h }
    });
  }
  return n.sort((o, s) => o.span.start - s.span.start);
}
const hv = [
  { re: /^if\s*\(/, kind: "if" },
  { re: /^else\s+if\s*\(/, kind: "else-if" },
  { re: /^else\b/, kind: "else" },
  { re: /^while\s*\(/, kind: "while" },
  { re: /^foreach\b/, kind: "foreach" },
  { re: /^match\s+/, kind: "match" },
  { re: /^do\b/, kind: "do" },
  { re: /^transaction\b/, kind: "transaction" },
  { re: /^lock\b/, kind: "lock" },
  { re: /^return\b/, kind: "return" },
  { re: /^fail\b/, kind: "fail" },
  { re: /^panic\b/, kind: "panic" },
  { re: /^break\b/, kind: "break" },
  { re: /^continue\b/, kind: "continue" }
];
function Vp(e) {
  const t = e.trimStart();
  if (t.startsWith("//")) return "comment";
  for (const n of hv)
    if (n.re.test(t)) return n.kind;
  return /^\s*[A-Za-z_][\w<>\|\[\]\?\s\.]*\s+[A-Za-z_][\w]*\s*=/.test(t) || /^[A-Za-z_][\w]*\s*=/.test(t) ? "assign" : /^[\w\.\->]+\([\s\S]*\)\s*;?\s*$/.test(t) ? "call" : "other";
}
function di(e) {
  const t = [];
  let n = 0, r = null, i = !1, o = 0;
  const s = (l) => {
    const a = e.slice(o, l).trim();
    if (!a) return;
    const u = a.replace(/\s+/g, " "), p = u.length > 160 ? u.slice(0, 157) + "…" : u;
    t.push({ kind: Vp(a), text: p });
  };
  for (let l = 0; l < e.length; l++) {
    const a = e[l];
    if (i) {
      i = !1;
      continue;
    }
    if (a === "\\") {
      i = !0;
      continue;
    }
    if (r) {
      a === r && (r = null);
      continue;
    }
    if (a === '"' || a === "'") {
      r = a;
      continue;
    }
    if (a === "/" && e[l + 1] === "/") {
      const u = e.indexOf(`
`, l + 2), p = u < 0 ? e.length : u;
      if (n === 0 && e.slice(o, l).trim() === "") {
        const h = e.slice(l, p).trim();
        t.push({ kind: "comment", text: h }), o = p + 1, l = p;
        continue;
      }
      l = p;
      continue;
    }
    a === "{" ? n++ : a === "}" ? n-- : (a === ";" && n === 0 || a === "}" && n === 0) && (s(l + 1), o = l + 1);
  }
  return s(e.length), t;
}
const mv = {
  display: "grid",
  gridTemplateColumns: "90px 1fr",
  gap: 10,
  alignItems: "baseline",
  padding: "4px 0",
  fontFamily: "var(--bviz-mono)",
  fontSize: 12,
  lineHeight: 1.55,
  color: "var(--bviz-ink)"
}, gv = {
  fontSize: 11,
  color: "var(--bviz-ink-muted)",
  textAlign: "right",
  paddingRight: 4
}, vv = (e) => {
  const t = {
    assign: ["#e3f2fd", "#0d47a1", "[Assign]"],
    return: ["#fce4ec", "#880e4f", "[Return]"],
    if: ["#fff3e0", "#e65100", "[If]"],
    "else-if": ["#fff3e0", "#bf360c", "[Else-If]"],
    else: ["#fff3e0", "#bf360c", "[Else]"],
    while: ["#ede7f6", "#311b92", "[While]"],
    foreach: ["#ede7f6", "#311b92", "[Foreach]"],
    match: ["#fffde7", "#827717", "[Match]"],
    do: ["#f3e5f5", "#4a148c", "[Do]"],
    transaction: ["#e8f5e9", "#1b5e20", "[Transaction]"],
    lock: ["#eceff1", "#263238", "[Lock]"],
    fail: ["#ffebee", "#b71c1c", "[Fail]"],
    panic: ["#ffebee", "#b71c1c", "[Panic]"],
    break: ["#eceff1", "#37474f", "[Break]"],
    continue: ["#eceff1", "#37474f", "[Continue]"],
    call: ["#e0f7fa", "#006064", "[Call]"],
    comment: ["#f5f5f5", "#616161", "//"],
    other: ["#fafafa", "#424242", "[Stmt]"]
  }, [n, r] = t[e];
  return {
    display: "inline-block",
    background: n,
    color: r,
    border: `1px solid ${r}33`,
    borderRadius: 4,
    padding: "0 6px",
    fontFamily: "var(--bviz-mono)",
    fontSize: 11,
    fontWeight: 600,
    letterSpacing: 0.2,
    whiteSpace: "nowrap"
  };
}, yv = (e) => ({
  whiteSpace: "pre-wrap",
  wordBreak: "break-word",
  color: e === "comment" ? "var(--bviz-ink-muted)" : "var(--bviz-ink)",
  fontStyle: e === "comment" ? "italic" : "normal"
});
function xv({ body: e, compact: t }) {
  const n = b.useMemo(() => di(e), [e]);
  return n.length === 0 ? /* @__PURE__ */ c.jsx(
    "div",
    {
      style: {
        padding: "6px 0",
        fontSize: 12,
        color: "var(--bviz-ink-muted)",
        fontStyle: "italic"
      },
      children: "(empty body)"
    }
  ) : /* @__PURE__ */ c.jsx(
    "ol",
    {
      style: {
        listStyle: "none",
        margin: 0,
        padding: 0,
        maxHeight: t ? 200 : void 0,
        overflow: t ? "auto" : void 0
      },
      children: n.map((r, i) => {
        const o = vv(r.kind);
        return /* @__PURE__ */ c.jsxs("li", { style: mv, children: [
          /* @__PURE__ */ c.jsx("span", { style: gv, children: String(i + 1).padStart(2, "0") }),
          /* @__PURE__ */ c.jsxs("span", { children: [
            /* @__PURE__ */ c.jsx("span", { style: o, children: bv(r.kind) }),
            " ",
            /* @__PURE__ */ c.jsx("span", { style: yv(r.kind), children: r.text })
          ] })
        ] }, i);
      })
    }
  );
}
function bv(e) {
  switch (e) {
    case "else-if":
      return "[Else-If]";
    case "comment":
      return "//";
    case "other":
      return "[Stmt]";
    default:
      return "[" + e.charAt(0).toUpperCase() + e.slice(1) + "]";
  }
}
const vt = {
  display: "flex",
  alignItems: "center",
  gap: 6,
  flexWrap: "wrap"
}, Xt = {
  fontFamily: "var(--bviz-mono)",
  fontWeight: 600,
  color: "var(--bviz-accent)",
  fontSize: 12,
  padding: "2px 6px",
  background: "var(--bviz-accent-bg)",
  borderRadius: 4
}, kn = {
  fontFamily: "var(--bviz-mono)",
  color: "var(--bviz-ink-muted)",
  fontSize: 12
}, Sn = (e) => ({
  fontFamily: "var(--bviz-mono)",
  fontSize: 12,
  padding: "4px 8px",
  border: "1px solid var(--bviz-border)",
  borderRadius: 6,
  background: "var(--bviz-surface)",
  color: "var(--bviz-ink)",
  minWidth: 80,
  ...e
}), Xl = {
  fontSize: 10,
  textTransform: "uppercase",
  letterSpacing: 0.5,
  color: "var(--bviz-ink-muted)",
  fontFamily: "var(--bviz-mono)",
  marginRight: 4
}, Ao = {
  width: "100%",
  fontFamily: "var(--bviz-mono)",
  fontSize: 12,
  lineHeight: 1.55,
  padding: "6px 8px",
  border: "1px dashed var(--bviz-border)",
  borderRadius: 6,
  background: "var(--bviz-surface-alt)",
  color: "var(--bviz-ink)",
  resize: "vertical",
  minHeight: 48,
  marginTop: 6
}, wv = {
  width: "100%",
  fontFamily: "var(--bviz-mono)",
  fontSize: 12,
  lineHeight: 1.55,
  padding: "6px 8px",
  border: "1px solid var(--bviz-border)",
  borderRadius: 6,
  background: "var(--bviz-surface)",
  color: "var(--bviz-ink)",
  resize: "vertical",
  minHeight: 32
}, Tu = {
  marginTop: 6,
  marginLeft: 6,
  border: "1px solid var(--bviz-border)",
  background: "transparent",
  color: "var(--bviz-ink-muted)",
  fontSize: 10,
  fontFamily: "var(--bviz-mono)",
  padding: "2px 8px",
  borderRadius: 999,
  cursor: "pointer"
};
function Oo(e) {
  e && (e.style.height = "auto", e.style.height = e.scrollHeight + "px");
}
function pr(e) {
  return e.replace(/;\s*$/, "").trimEnd();
}
function kv(e) {
  let t = 0, n = null, r = !1;
  for (let i = 0; i < e.length; i++) {
    const o = e[i];
    if (r) {
      r = !1;
      continue;
    }
    if (o === "\\") {
      r = !0;
      continue;
    }
    if (n) {
      o === n && (n = null);
      continue;
    }
    if (o === '"' || o === "'") {
      n = o;
      continue;
    }
    if (o === "(" || o === "[" || o === "{" ? t++ : (o === ")" || o === "]" || o === "}") && t--, t === 0 && o === "=") {
      const s = e[i - 1], l = e[i + 1];
      if (s === "=" || s === "!" || s === "<" || s === ">" || l === "=" || l === ">") continue;
      return { lhs: e.slice(0, i).trim(), rhs: e.slice(i + 1).trim() };
    }
  }
  return null;
}
function Kp(e) {
  const t = e.trim().match(/^([\s\S]*?)\s+([A-Za-z_]\w*)$/);
  return t ? { type: t[1].trim(), name: t[2] } : { type: "", name: e.trim() };
}
function Za(e, t) {
  const n = e.trim(), r = n.match(t);
  if (!r) return null;
  const i = n.slice(r[0].length), o = i.indexOf("{");
  if (o < 0)
    return { header: i.trim(), body: "", tail: "" };
  const s = i.slice(0, o).trim();
  let l = 1, a = null, u = !1, p = -1;
  for (let y = o + 1; y < i.length; y++) {
    const S = i[y];
    if (u) {
      u = !1;
      continue;
    }
    if (S === "\\") {
      u = !0;
      continue;
    }
    if (a) {
      S === a && (a = null);
      continue;
    }
    if (S === '"' || S === "'") {
      a = S;
      continue;
    }
    if (S === "{") l++;
    else if (S === "}" && (l--, l === 0)) {
      p = y;
      break;
    }
  }
  if (p < 0) return null;
  const h = i.slice(o + 1, p), m = i.slice(p + 1).trim();
  return { header: s, body: Sv(h), tail: m };
}
function Qp(e) {
  const t = e.trim();
  return t.startsWith("(") && t.endsWith(")") ? t.slice(1, -1).trim() : t;
}
function Sv(e) {
  const t = e.split(`
`);
  for (; t.length && t[0].trim() === ""; ) t.shift();
  for (; t.length && t[t.length - 1].trim() === ""; ) t.pop();
  if (t.length === 0) return "";
  let n = 1 / 0;
  for (const r of t) {
    if (r.trim() === "") continue;
    const i = r.match(/^[ \t]*/);
    n = Math.min(n, (i ? i[0] : "").length);
  }
  return !isFinite(n) || n === 0 ? t.join(`
`) : t.map((r) => r.slice(n)).join(`
`);
}
function Cv(e) {
  return e.split(`
`).map((t) => t.length ? "    " + t : t).join(`
`);
}
function er(e, t, n, r) {
  const i = e === "foreach" ? `foreach ${t}` : `${e} (${t})`, o = n.trim().length === 0 ? "" : `
` + Cv(n) + `
`, s = r.trim() ? " " + r.trim() : "";
  return `${i} {${o}}${s}`;
}
function cr({ text: e, onChange: t }) {
  const n = b.useRef(null);
  return b.useEffect(() => {
    Oo(n.current);
  }, [e]), /* @__PURE__ */ c.jsx(
    "textarea",
    {
      ref: n,
      style: wv,
      value: e,
      onChange: (r) => {
        t(r.target.value), Oo(r.currentTarget);
      },
      placeholder: "// new statement",
      spellCheck: !1,
      rows: 1
    }
  );
}
function tn({
  value: e,
  onChange: t,
  placeholder: n,
  expectedType: r,
  multiline: i,
  ariaLabel: o
}) {
  const s = b.useRef(null);
  return b.useEffect(() => {
    i && Oo(s.current);
  }, [e, i]), /* @__PURE__ */ c.jsxs(
    "div",
    {
      style: {
        display: "inline-flex",
        alignItems: "center",
        gap: 4,
        flex: 1,
        minWidth: 120
      },
      children: [
        i ? /* @__PURE__ */ c.jsx(
          "textarea",
          {
            ref: s,
            style: { ...Sn({ flex: 1 }), resize: "vertical", minHeight: 32 },
            value: e,
            onChange: (l) => {
              t(l.target.value), Oo(l.currentTarget);
            },
            placeholder: n ?? "expression",
            spellCheck: !1,
            rows: 1,
            "aria-label": o ?? "expression"
          }
        ) : /* @__PURE__ */ c.jsx(
          "input",
          {
            type: "text",
            style: Sn({ flex: 1 }),
            value: e,
            onChange: (l) => t(l.target.value),
            placeholder: n ?? "expression",
            spellCheck: !1,
            "aria-label": o ?? "expression"
          }
        ),
        r && /* @__PURE__ */ c.jsx(
          "span",
          {
            title: `expected type: ${r}`,
            style: {
              fontSize: 10,
              fontFamily: "var(--bviz-mono)",
              color: "var(--bviz-ink-muted)",
              border: "1px solid var(--bviz-border)",
              borderRadius: 999,
              padding: "1px 6px",
              background: "var(--bviz-surface-alt)",
              whiteSpace: "nowrap"
            },
            children: r
          }
        )
      ]
    }
  );
}
function Ev({ text: e, onChange: t }) {
  const n = b.useMemo(() => {
    const i = kv(pr(e));
    if (!i) return null;
    const { type: o, name: s } = Kp(i.lhs);
    return { type: o, name: s, expr: i.rhs };
  }, [e]);
  if (!n) return /* @__PURE__ */ c.jsx(cr, { text: e, onChange: t });
  const r = (i) => {
    const o = i.type ? `${i.type} ${i.name}` : i.name;
    t(`${o} = ${i.expr}`);
  };
  return /* @__PURE__ */ c.jsxs("div", { style: vt, children: [
    /* @__PURE__ */ c.jsx("span", { style: Xl, children: "type" }),
    /* @__PURE__ */ c.jsx(
      "input",
      {
        type: "text",
        style: Sn({ width: 90 }),
        value: n.type,
        onChange: (i) => r({ ...n, type: i.target.value.trimStart() }),
        placeholder: "(infer)",
        "aria-label": "declared type",
        spellCheck: !1
      }
    ),
    /* @__PURE__ */ c.jsx("span", { style: Xl, children: "name" }),
    /* @__PURE__ */ c.jsx(
      "input",
      {
        type: "text",
        style: Sn({ width: 110 }),
        value: n.name,
        onChange: (i) => r({ ...n, name: i.target.value }),
        placeholder: "name",
        "aria-label": "variable name",
        spellCheck: !1
      }
    ),
    /* @__PURE__ */ c.jsx("span", { style: kn, children: "=" }),
    /* @__PURE__ */ c.jsx(
      tn,
      {
        value: n.expr,
        onChange: (i) => r({ ...n, expr: i }),
        placeholder: "expression"
      }
    )
  ] });
}
function zv({ text: e, onChange: t }) {
  const n = b.useMemo(() => pr(e).trim().replace(/^return\b\s*/, ""), [e]);
  return /* @__PURE__ */ c.jsxs("div", { style: vt, children: [
    /* @__PURE__ */ c.jsx("span", { style: Xt, children: "return" }),
    /* @__PURE__ */ c.jsx(
      tn,
      {
        value: n,
        onChange: (r) => t(r ? `return ${r}` : "return"),
        placeholder: "(no value)"
      }
    )
  ] });
}
function jv({ text: e, onChange: t }) {
  const n = b.useMemo(() => pr(e).trim(), [e]);
  return /* @__PURE__ */ c.jsxs("div", { style: vt, children: [
    /* @__PURE__ */ c.jsx("span", { style: Xl, children: "call" }),
    /* @__PURE__ */ c.jsx(
      tn,
      {
        value: n,
        onChange: (r) => t(r),
        placeholder: "callee(args)"
      }
    )
  ] });
}
function Nv({ text: e, onChange: t }) {
  const n = b.useMemo(
    () => pr(e).replace(/^fail\b\s*/, "").trim(),
    [e]
  );
  return /* @__PURE__ */ c.jsxs("div", { style: vt, children: [
    /* @__PURE__ */ c.jsx("span", { style: Xt, children: "fail" }),
    /* @__PURE__ */ c.jsx(
      tn,
      {
        value: n,
        onChange: (r) => t(`fail ${r}`),
        placeholder: "error(...)"
      }
    )
  ] });
}
function Mv({ text: e, onChange: t }) {
  const n = b.useMemo(
    () => pr(e).replace(/^panic\b\s*/, "").trim(),
    [e]
  );
  return /* @__PURE__ */ c.jsxs("div", { style: vt, children: [
    /* @__PURE__ */ c.jsx("span", { style: { ...Xt, color: "var(--bviz-danger)", background: "#ffebee" }, children: "panic" }),
    /* @__PURE__ */ c.jsx(
      tn,
      {
        value: n,
        onChange: (r) => t(`panic ${r}`),
        placeholder: "error(...)"
      }
    )
  ] });
}
function Tv({ text: e }) {
  const t = pr(e).trim();
  return /* @__PURE__ */ c.jsxs("div", { style: vt, children: [
    /* @__PURE__ */ c.jsx("span", { style: Xt, children: t || "—" }),
    /* @__PURE__ */ c.jsx("span", { style: { ...kn, fontStyle: "italic" }, children: "no fields — use ▼/× to remove or reorder" })
  ] });
}
function Lv({ text: e, onChange: t }) {
  const n = b.useMemo(() => e.replace(/^\s*\/\/\s?/, ""), [e]);
  return /* @__PURE__ */ c.jsxs("div", { style: vt, children: [
    /* @__PURE__ */ c.jsx("span", { style: { ...kn, color: "#388e3c" }, children: "//" }),
    /* @__PURE__ */ c.jsx(
      "input",
      {
        type: "text",
        style: Sn({ flex: 1, color: "#2e7d32" }),
        value: n,
        onChange: (r) => t("// " + r.target.value),
        placeholder: "comment",
        "aria-label": "comment text",
        spellCheck: !0
      }
    )
  ] });
}
function Pv({ text: e, onChange: t }) {
  const n = b.useMemo(() => Za(e, /^if\b/), [e]);
  if (!n) return /* @__PURE__ */ c.jsx(cr, { text: e, onChange: t });
  const r = Qp(n.header);
  return /* @__PURE__ */ c.jsxs("div", { children: [
    /* @__PURE__ */ c.jsxs("div", { style: vt, children: [
      /* @__PURE__ */ c.jsx("span", { style: Xt, children: "if" }),
      /* @__PURE__ */ c.jsx("span", { style: kn, children: "(" }),
      /* @__PURE__ */ c.jsx(
        tn,
        {
          value: r,
          onChange: (i) => t(er("if", i, n.body, n.tail)),
          placeholder: "condition"
        }
      ),
      /* @__PURE__ */ c.jsx("span", { style: kn, children: ")" })
    ] }),
    /* @__PURE__ */ c.jsx(
      "textarea",
      {
        style: Ao,
        value: n.body,
        onChange: (i) => t(er("if", r, i.target.value, n.tail)),
        placeholder: "// body",
        spellCheck: !1
      }
    ),
    n.tail && /* @__PURE__ */ c.jsx(
      "textarea",
      {
        style: { ...Ao, marginTop: 4 },
        value: n.tail,
        onChange: (i) => t(er("if", r, n.body, i.target.value)),
        "aria-label": "else / else-if branches",
        spellCheck: !1
      }
    )
  ] });
}
function $v({ text: e, onChange: t }) {
  const n = b.useMemo(() => Za(e, /^while\b/), [e]);
  if (!n) return /* @__PURE__ */ c.jsx(cr, { text: e, onChange: t });
  const r = Qp(n.header);
  return /* @__PURE__ */ c.jsxs("div", { children: [
    /* @__PURE__ */ c.jsxs("div", { style: vt, children: [
      /* @__PURE__ */ c.jsx("span", { style: Xt, children: "while" }),
      /* @__PURE__ */ c.jsx("span", { style: kn, children: "(" }),
      /* @__PURE__ */ c.jsx(
        tn,
        {
          value: r,
          onChange: (i) => t(er("while", i, n.body, n.tail)),
          placeholder: "condition"
        }
      ),
      /* @__PURE__ */ c.jsx("span", { style: kn, children: ")" })
    ] }),
    /* @__PURE__ */ c.jsx(
      "textarea",
      {
        style: Ao,
        value: n.body,
        onChange: (i) => t(
          er("while", r, i.target.value, n.tail)
        ),
        placeholder: "// body",
        spellCheck: !1
      }
    )
  ] });
}
function Rv({ text: e, onChange: t }) {
  const n = b.useMemo(() => Za(e, /^foreach\b/), [e]);
  if (!n) return /* @__PURE__ */ c.jsx(cr, { text: e, onChange: t });
  const r = n.header, i = r.search(/\bin\b/);
  let o = r, s = "";
  i >= 0 && (o = r.slice(0, i).trim(), s = r.slice(i + 2).trim());
  const { type: l, name: a } = Kp(o), u = (p) => {
    const h = p.type ? `${p.type} ${p.name}` : p.name;
    t(
      er("foreach", `${h} in ${p.iter}`, p.body, p.tail)
    );
  };
  return /* @__PURE__ */ c.jsxs("div", { children: [
    /* @__PURE__ */ c.jsxs("div", { style: vt, children: [
      /* @__PURE__ */ c.jsx("span", { style: Xt, children: "foreach" }),
      /* @__PURE__ */ c.jsx(
        "input",
        {
          type: "text",
          style: Sn({ width: 90 }),
          value: l,
          onChange: (p) => u({ type: p.target.value, name: a, iter: s, body: n.body, tail: n.tail }),
          placeholder: "type",
          "aria-label": "iteration variable type",
          spellCheck: !1
        }
      ),
      /* @__PURE__ */ c.jsx(
        "input",
        {
          type: "text",
          style: Sn({ width: 90 }),
          value: a,
          onChange: (p) => u({ type: l, name: p.target.value, iter: s, body: n.body, tail: n.tail }),
          placeholder: "var",
          "aria-label": "iteration variable name",
          spellCheck: !1
        }
      ),
      /* @__PURE__ */ c.jsx("span", { style: Xt, children: "in" }),
      /* @__PURE__ */ c.jsx(
        tn,
        {
          value: s,
          onChange: (p) => u({ type: l, name: a, iter: p, body: n.body, tail: n.tail }),
          placeholder: "iterable"
        }
      )
    ] }),
    /* @__PURE__ */ c.jsx(
      "textarea",
      {
        style: Ao,
        value: n.body,
        onChange: (p) => u({ type: l, name: a, iter: s, body: p.target.value, tail: n.tail }),
        placeholder: "// body",
        spellCheck: !1
      }
    )
  ] });
}
function ut(e, t) {
  return /* @__PURE__ */ c.jsxs("div", { children: [
    e,
    /* @__PURE__ */ c.jsx("div", { style: { display: "flex", justifyContent: "flex-end" }, children: t })
  ] });
}
function _v({
  kind: e,
  text: t,
  onChange: n
}) {
  const [r, i] = b.useState(!1);
  if (r)
    return /* @__PURE__ */ c.jsxs("div", { children: [
      /* @__PURE__ */ c.jsx(cr, { text: t, onChange: n }),
      /* @__PURE__ */ c.jsx("button", { type: "button", onClick: () => i(!1), style: Tu, children: "⟲ structured" })
    ] });
  const o = /* @__PURE__ */ c.jsx(
    "button",
    {
      type: "button",
      onClick: () => i(!0),
      style: Tu,
      title: "Edit as raw text",
      children: "raw"
    }
  );
  switch (e) {
    case "assign":
      return ut(/* @__PURE__ */ c.jsx(Ev, { text: t, onChange: n }), o);
    case "return":
      return ut(/* @__PURE__ */ c.jsx(zv, { text: t, onChange: n }), o);
    case "call":
      return ut(/* @__PURE__ */ c.jsx(jv, { text: t, onChange: n }), o);
    case "fail":
      return ut(/* @__PURE__ */ c.jsx(Nv, { text: t, onChange: n }), o);
    case "panic":
      return ut(/* @__PURE__ */ c.jsx(Mv, { text: t, onChange: n }), o);
    case "break":
    case "continue":
      return ut(/* @__PURE__ */ c.jsx(Tv, { text: t, onChange: n }), o);
    case "comment":
      return ut(/* @__PURE__ */ c.jsx(Lv, { text: t, onChange: n }), o);
    case "if":
    case "else-if":
      return ut(/* @__PURE__ */ c.jsx(Pv, { text: t, onChange: n }), o);
    case "while":
      return ut(/* @__PURE__ */ c.jsx($v, { text: t, onChange: n }), o);
    case "foreach":
      return ut(/* @__PURE__ */ c.jsx(Rv, { text: t, onChange: n }), o);
    default:
      return /* @__PURE__ */ c.jsx(cr, { text: t, onChange: n });
  }
}
let Iv = 0;
const Yp = () => "stmt-" + ++Iv;
function Lu(e) {
  return e.map((t) => ({ id: Yp(), text: t.text }));
}
function Dv(e) {
  if (e.length === 0) return `
`;
  const t = [];
  for (const n of e) {
    const r = n.text.trim();
    if (!r) continue;
    const i = r.startsWith("//"), o = /[{}]/.test(r), a = (!i && !o && !r.endsWith(";") ? r + ";" : r).split(`
`).map((u, p) => "    " + u).join(`
`);
    t.push(a);
  }
  return `
` + t.join(`
`) + `
`;
}
const Av = {
  display: "grid",
  gridTemplateColumns: "32px 110px 1fr auto",
  gap: 8,
  alignItems: "flex-start",
  padding: "6px 0",
  borderBottom: "1px dashed var(--bviz-border)"
}, Ov = {
  fontSize: 11,
  color: "var(--bviz-ink-muted)",
  textAlign: "right",
  paddingTop: 6,
  fontFamily: "var(--bviz-mono)"
}, Fv = (e) => {
  const t = {
    assign: ["#e3f2fd", "#0d47a1"],
    return: ["#fce4ec", "#880e4f"],
    if: ["#fff3e0", "#e65100"],
    "else-if": ["#fff3e0", "#bf360c"],
    else: ["#fff3e0", "#bf360c"],
    while: ["#ede7f6", "#311b92"],
    foreach: ["#ede7f6", "#311b92"],
    match: ["#fffde7", "#827717"],
    do: ["#f3e5f5", "#4a148c"],
    transaction: ["#e8f5e9", "#1b5e20"],
    lock: ["#eceff1", "#263238"],
    fail: ["#ffebee", "#b71c1c"],
    panic: ["#ffebee", "#b71c1c"],
    break: ["#eceff1", "#37474f"],
    continue: ["#eceff1", "#37474f"],
    call: ["#e0f7fa", "#006064"],
    comment: ["#f5f5f5", "#616161"],
    other: ["#fafafa", "#424242"]
  }, [n, r] = t[e];
  return {
    display: "inline-block",
    background: n,
    color: r,
    border: `1px solid ${r}33`,
    borderRadius: 4,
    padding: "2px 6px",
    fontFamily: "var(--bviz-mono)",
    fontSize: 11,
    fontWeight: 600,
    letterSpacing: 0.2,
    whiteSpace: "nowrap",
    textAlign: "center",
    marginTop: 4
  };
}, Wv = {
  display: "flex",
  flexDirection: "column",
  gap: 4
}, Bi = {
  width: 24,
  height: 24,
  border: "1px solid var(--bviz-border)",
  borderRadius: 4,
  background: "var(--bviz-surface)",
  cursor: "pointer",
  fontSize: 12,
  lineHeight: 1,
  color: "var(--bviz-ink-muted)",
  padding: 0
}, Bv = {
  marginTop: 10,
  padding: "6px 12px",
  fontSize: 12,
  borderRadius: 6,
  border: "1px dashed var(--bviz-border)",
  background: "var(--bviz-surface)",
  color: "var(--bviz-ink-muted)",
  cursor: "pointer",
  fontFamily: "inherit"
};
function Hv(e) {
  switch (e) {
    case "else-if":
      return "[Else-If]";
    case "comment":
      return "//";
    case "other":
      return "[Stmt]";
    default:
      return "[" + e.charAt(0).toUpperCase() + e.slice(1) + "]";
  }
}
function Uv({ draft: e, onChange: t }) {
  const n = b.useCallback(
    (s, l) => {
      t(e.map((a) => a.id === s ? { ...a, text: l } : a));
    },
    [e, t]
  ), r = b.useCallback(
    (s) => {
      t(e.filter((l) => l.id !== s));
    },
    [e, t]
  ), i = b.useCallback(
    (s, l) => {
      const a = e.findIndex((m) => m.id === s);
      if (a < 0) return;
      const u = a + l;
      if (u < 0 || u >= e.length) return;
      const p = e.slice(), [h] = p.splice(a, 1);
      p.splice(u, 0, h), t(p);
    },
    [e, t]
  ), o = b.useCallback(
    (s) => {
      const l = { id: Yp(), text: "" };
      if (s == null) {
        t([...e, l]);
        return;
      }
      const a = e.findIndex((p) => p.id === s), u = e.slice();
      u.splice(a + 1, 0, l), t(u);
    },
    [e, t]
  );
  return /* @__PURE__ */ c.jsxs("div", { children: [
    e.length === 0 && /* @__PURE__ */ c.jsxs(
      "div",
      {
        style: {
          padding: "14px 0",
          color: "var(--bviz-ink-muted)",
          fontStyle: "italic",
          fontSize: 12
        },
        children: [
          "(empty body — click ",
          /* @__PURE__ */ c.jsx("strong", { children: "+ Add statement" }),
          " below)"
        ]
      }
    ),
    e.map((s, l) => {
      const a = Vp(s.text || "");
      return /* @__PURE__ */ c.jsxs("div", { style: Av, children: [
        /* @__PURE__ */ c.jsx("span", { style: Ov, children: String(l + 1).padStart(2, "0") }),
        /* @__PURE__ */ c.jsx("span", { style: Fv(a), "aria-label": `Statement kind ${a}`, children: Hv(a) }),
        /* @__PURE__ */ c.jsx("div", { children: /* @__PURE__ */ c.jsx(
          _v,
          {
            kind: a,
            text: s.text,
            onChange: (u) => n(s.id, u)
          }
        ) }),
        /* @__PURE__ */ c.jsxs("div", { style: Wv, children: [
          /* @__PURE__ */ c.jsx(
            "button",
            {
              type: "button",
              style: Bi,
              onClick: () => i(s.id, -1),
              disabled: l === 0,
              title: "Move up",
              "aria-label": "Move statement up",
              children: "▲"
            }
          ),
          /* @__PURE__ */ c.jsx(
            "button",
            {
              type: "button",
              style: Bi,
              onClick: () => i(s.id, 1),
              disabled: l === e.length - 1,
              title: "Move down",
              "aria-label": "Move statement down",
              children: "▼"
            }
          ),
          /* @__PURE__ */ c.jsx(
            "button",
            {
              type: "button",
              style: { ...Bi, color: "var(--bviz-danger)" },
              onClick: () => r(s.id),
              title: "Delete",
              "aria-label": "Delete statement",
              children: "×"
            }
          ),
          /* @__PURE__ */ c.jsx(
            "button",
            {
              type: "button",
              style: Bi,
              onClick: () => o(s.id),
              title: "Insert below",
              "aria-label": "Insert statement below",
              children: "+"
            }
          )
        ] })
      ] }, s.id);
    }),
    /* @__PURE__ */ c.jsx(
      "button",
      {
        type: "button",
        style: Bv,
        onClick: () => o(null),
        children: "+ Add statement"
      }
    )
  ] });
}
let Hi = null, Zl = null;
function Vv(e) {
  Zl = e.endsWith("/") ? e : e + "/";
}
function Kv() {
  if (Zl) return Zl;
  const e = document.querySelectorAll(
    'script[src*="assets/demos/bundle.js"]'
  );
  return e.length > 0 ? new URL("../nb-engine/", e[e.length - 1].src).href : new URL("assets/nb-engine/", document.baseURI).href;
}
function Qv() {
  return Hi || (Hi = (async () => {
    try {
      const e = Kv(), n = await new Function("u", "return import(u)")(e + "nb_engine_wasm.js");
      return await n.default(e + "nb_engine_wasm_bg.wasm"), n;
    } catch (e) {
      return console.warn("[nbEngine] failed to load the engine", e), null;
    }
  })(), Hi);
}
async function Gp() {
  const e = await Qv();
  return e ? new e.WasmEngine() : null;
}
function Fo(e) {
  const t = JSON.parse(e);
  return t.error ? { error: t.error } : { result: t.result };
}
const Yv = "demo/app";
class Ui extends Error {
  constructor(t) {
    super(`[${t.code}] ${t.message}`), this.payload = t;
  }
}
class Gv {
  constructor() {
    this.engine = null, this.listeners = /* @__PURE__ */ new Set(), this.projectId = null, this.revision = null;
  }
  /** Resolves once the engine is loaded; false if the wasm failed to load
   *  (callers then fall back to the regex extractor). */
  async ready() {
    return this.engine ? !0 : (this.engine = await Gp(), this.engine != null);
  }
  /** Subscribe to notifications drained by every request. */
  onNotification(t) {
    return this.listeners.add(t), () => this.listeners.delete(t);
  }
  /** Opens `files` (path → text) as the project, replacing the open one. */
  async openFiles(t, n = Yv) {
    const r = await this.requireEngine(), i = this.decode(r.open(n, JSON.stringify(t)));
    return this.projectId = i.projectId, this.revision = i.revision, i;
  }
  /** The project's files (path → text). */
  files() {
    return this.engine ? JSON.parse(this.engine.files()) : {};
  }
  /** Last seen project revision (advanced by `workspace.patch`). */
  get currentRevision() {
    return this.revision;
  }
  /** Last seen project id (set by `openFiles`). */
  get currentProjectId() {
    return this.projectId;
  }
  async requireEngine() {
    if (!await this.ready())
      throw new Ui({ code: "NO_WASM", message: "the engine wasm failed to load" });
    return this.engine;
  }
  /** Decodes an engine envelope and dispatches queued notifications. */
  decode(t) {
    const n = JSON.parse(this.engine.notifications());
    for (const i of n)
      for (const o of this.listeners)
        try {
          o(i);
        } catch (s) {
          console.error("[WasmKbClient] notification listener threw", s);
        }
    const r = JSON.parse(t);
    if (r.error) throw new Ui(r.error);
    return r.result;
  }
  /** Low-level dispatch. Throws KbProtocolError on `{ error }`. */
  async request(t, n) {
    const r = await this.requireEngine();
    return this.decode(r.handle(t, JSON.stringify(n ?? null)));
  }
  // ─── Typed wrappers ──────────────────────────────────────────────
  initialize(t = {}) {
    return this.request("initialize", {
      clientInfo: {
        name: t.name ?? "nbalc-editor",
        version: t.version ?? "0.1.0"
      },
      capabilities: {}
    });
  }
  moduleLoad(t) {
    return this.request("module.load", {
      projectId: this.requireProject(),
      module: t
    });
  }
  kbRender(t = "project") {
    return this.request("node.render", {
      projectId: this.requireProject(),
      scope: t
    });
  }
  kbExpand(t, n) {
    return this.request("node.expand", {
      nodeId: t,
      ...n != null ? { depth: n } : {}
    });
  }
  kbFetchSource(t) {
    return this.request("node.source", { nodeId: t });
  }
  /** Replace the entire source of `file` with `text` (creating it when
   *  the project does not have it). */
  async workspacePatchWholeFile(t, n) {
    const r = this.files()[t];
    if (r === void 0) return this.workspacePatch([{ op: "create", file: t, text: n }]);
    const i = r.split(/\r\n|\r|\n/), o = { line: i.length - 1, column: i[i.length - 1].length, offset: r.length };
    return this.workspacePatch([
      {
        op: "edit",
        file: t,
        edits: [{ range: { file: t, start: { line: 0, column: 0, offset: 0 }, end: o }, newText: n }]
      }
    ]);
  }
  /** Convenience: send a list of `WorkspaceEdit`s as one patch. */
  async workspacePatch(t) {
    const n = this.requireProject(), r = this.revision;
    if (r == null)
      throw new Ui({
        code: "STALE_REVISION",
        message: "projectOpen must be called before workspace.patch"
      });
    const i = await this.request(
      "workspace.patch",
      { projectId: n, edits: t, baseRevision: r }
    );
    return this.revision = i.revision, i;
  }
  requireProject() {
    if (this.projectId == null)
      throw new Ui({
        code: "STALE_REVISION",
        message: "projectOpen has not been called"
      });
    return this.projectId;
  }
}
let qv = null, Vi = null;
function Xv() {
  return Vi || (Vi = (async () => {
    const e = new Gv();
    if (!await e.ready()) return null;
    try {
      return await e.initialize(), await e.openFiles({}), qv = e, e;
    } catch (t) {
      return console.warn("[WasmKbClient] handshake failed", t), null;
    }
  })(), Vi);
}
async function Zv(e, t) {
  const n = {};
  for (const s of t) n[s.path] = s.content;
  await e.openFiles(n);
  const r = await e.kbRender(), i = [];
  for (const s of r.nodes) {
    if (s.kind !== "function") continue;
    const l = n[s.span.file];
    if (l === void 0) continue;
    const a = Jv(s, s.span.file, l);
    a && i.push(a);
  }
  const o = new Map(t.map((s, l) => [s.path, l]));
  return i.sort((s, l) => o.get(s.file) - o.get(l.file) || s.span.start - l.span.start);
}
function Jv(e, t, n) {
  if (!e.name) return null;
  const r = e.span, i = r.start.offset, o = r.end.offset, s = n.slice(i, o), l = s.indexOf("{");
  if (l < 0) return null;
  const a = ey(s, l);
  if (a < 0) return null;
  const u = s.slice(l + 1, a).trim(), p = s.slice(0, l).trim(), h = p.replace(/^(public\s+|private\s+|isolated\s+|transactional\s+|remote\s+|resource\s+)+/, "").trim(), m = ty(p);
  return {
    name: e.name,
    signature: h,
    file: t,
    modifiers: m,
    body: u,
    span: { start: i, end: o },
    bodySpan: {
      start: i + l + 1,
      end: i + a
    }
  };
}
function ey(e, t) {
  let n = 1, r = null, i = !1;
  for (let o = t + 1; o < e.length; o++) {
    const s = e[o];
    if (i) {
      i = !1;
      continue;
    }
    if (s === "\\") {
      i = !0;
      continue;
    }
    if (r) {
      s === r && (r = null);
      continue;
    }
    if (s === '"' || s === "'") {
      r = s;
      continue;
    }
    if (s === "/" && e[o + 1] === "/") {
      const l = e.indexOf(`
`, o + 2);
      o = l < 0 ? e.length : l;
      continue;
    }
    if (s === "{") n++;
    else if (s === "}" && (n--, n === 0))
      return o;
  }
  return -1;
}
function ty(e) {
  const t = [];
  for (const n of ["public", "private", "isolated", "transactional", "remote", "resource"])
    new RegExp(`\\b${n}\\b`).test(e) && t.push(n);
  return t;
}
const Pu = {
  position: "relative",
  flex: 1,
  minHeight: 480,
  background: "linear-gradient(0deg, var(--bviz-surface-alt) 0%, var(--bviz-surface) 100%)",
  borderRadius: 8,
  border: "1px solid var(--bviz-border)",
  padding: 18,
  overflow: "auto"
}, ny = {
  marginBottom: 22
}, ry = {
  fontSize: 11,
  fontWeight: 600,
  color: "var(--bviz-ink-muted)",
  textTransform: "uppercase",
  letterSpacing: 0.6,
  fontFamily: "var(--bviz-mono)",
  marginBottom: 8,
  display: "flex",
  alignItems: "center",
  gap: 6
}, iy = {
  display: "flex",
  flexWrap: "wrap",
  gap: 12
}, oy = (e) => ({
  display: "inline-flex",
  flexDirection: "column",
  alignItems: "flex-start",
  gap: 4,
  padding: "10px 16px",
  borderRadius: 999,
  border: `1.5px solid ${e ? "var(--bviz-accent)" : "var(--bviz-border)"}`,
  background: e ? "var(--bviz-accent-bg)" : "var(--bviz-surface)",
  color: e ? "var(--bviz-accent)" : "var(--bviz-ink)",
  boxShadow: e ? "0 2px 6px rgba(0,0,0,0.08)" : "none",
  cursor: "pointer",
  fontFamily: "var(--bviz-mono)",
  fontSize: 13,
  transition: "transform 120ms, box-shadow 120ms, border-color 120ms"
}), sy = {
  fontWeight: 700
}, Hs = {
  fontSize: 11,
  color: "var(--bviz-ink-muted)"
}, ly = {
  flex: "1 0 100%",
  border: "1.5px solid var(--bviz-accent)",
  borderRadius: 12,
  background: "var(--bviz-surface)",
  padding: "14px 18px",
  marginTop: 4,
  boxShadow: "0 4px 14px rgba(0,0,0,0.08)"
}, ay = {
  display: "flex",
  alignItems: "center",
  gap: 10,
  marginBottom: 10,
  fontFamily: "var(--bviz-mono)",
  fontSize: 13
}, $u = {
  marginLeft: "auto",
  display: "flex",
  gap: 6
}, Cr = {
  padding: "4px 10px",
  fontSize: 12,
  borderRadius: 6,
  border: "1px solid var(--bviz-border)",
  background: "var(--bviz-surface)",
  color: "var(--bviz-ink)",
  cursor: "pointer",
  fontFamily: "inherit"
}, cy = {
  position: "absolute",
  inset: 0,
  background: "rgba(0, 0, 0, 0.45)",
  borderRadius: 8,
  zIndex: 1,
  animation: "mv2-fade 140ms"
}, uy = {
  position: "absolute",
  inset: "24px 24px 24px 24px",
  background: "var(--bviz-surface)",
  borderRadius: 14,
  border: "1.5px solid var(--bviz-accent)",
  boxShadow: "0 14px 40px rgba(0,0,0,0.25)",
  zIndex: 2,
  display: "flex",
  flexDirection: "column",
  overflow: "hidden"
}, dy = {
  padding: "12px 18px",
  borderBottom: "1px solid var(--bviz-border)",
  background: "var(--bviz-surface-alt)",
  display: "flex",
  alignItems: "center",
  gap: 12,
  fontFamily: "var(--bviz-mono)"
}, fy = {
  flex: 1,
  overflow: "auto",
  padding: "14px 18px"
}, py = {
  padding: "8px 18px",
  borderTop: "1px solid var(--bviz-border)",
  background: "var(--bviz-surface-alt)",
  fontSize: 11,
  color: "var(--bviz-ink-muted)",
  fontStyle: "italic"
}, Ru = (e) => `${e.file}::${e.name}`;
function hy({ files: e, onPatchBody: t }) {
  const n = b.useMemo(() => {
    const E = [];
    for (const x of e)
      E.push(...Up(x.path, x.content));
    return E;
  }, [e]), [r, i] = b.useState(null), [o, s] = b.useState("regex"), [l, a] = b.useState(null);
  b.useEffect(() => {
    let E = !1;
    return (async () => {
      try {
        const x = await Xv();
        if (!x) {
          E || (i(null), s("regex"), a(
            "engine wasm failed to load"
          ));
          return;
        }
        const z = await Zv(x, e);
        if (E) return;
        i(z), s("kb"), a(null);
      } catch (x) {
        if (E) return;
        i(null), s("regex"), a(
          x instanceof Error ? x.message : String(x)
        );
      }
    })(), () => {
      E = !0;
    };
  }, [e]);
  const u = r ?? n, [p, h] = b.useState(null), [m, y] = b.useState(null), [S, C] = b.useState([]), [N, d] = b.useState(!1), f = b.useMemo(
    () => u.find((E) => Ru(E) === m) ?? null,
    [u, m]
  );
  b.useEffect(() => {
    f && (N || C(Lu(di(f.body))));
  }, [f, N]), b.useEffect(() => {
    if (!m) return;
    const E = (x) => {
      x.key === "Escape" && (N && !window.confirm("Discard your unsaved low-code edits?") || (y(null), d(!1)));
    };
    return window.addEventListener("keydown", E), () => window.removeEventListener("keydown", E);
  }, [m, N]);
  const v = b.useMemo(() => {
    const E = /* @__PURE__ */ new Map();
    for (const x of u) {
      const z = E.get(x.file) ?? [];
      z.push(x), E.set(x.file, z);
    }
    return E;
  }, [u]);
  if (u.length === 0)
    return /* @__PURE__ */ c.jsx("div", { style: Pu, children: /* @__PURE__ */ c.jsx(
      "div",
      {
        style: {
          color: "var(--bviz-ink-muted)",
          fontStyle: "italic",
          fontSize: 13,
          textAlign: "center",
          paddingTop: 80
        },
        children: "No top-level functions found in the current source."
      }
    ) });
  const k = (E, x) => {
    x ? (h(E), y(E)) : (h((z) => z === E ? null : E), y(null));
  };
  return /* @__PURE__ */ c.jsxs("div", { style: Pu, children: [
    /* @__PURE__ */ c.jsx(
      "div",
      {
        style: {
          position: "absolute",
          top: 6,
          right: 10,
          fontSize: 10,
          fontFamily: "var(--bviz-mono)",
          color: o === "kb" ? "var(--bviz-accent)" : "var(--bviz-ink-muted)",
          padding: "2px 8px",
          borderRadius: 999,
          border: "1px solid var(--bviz-border)",
          background: "var(--bviz-surface)",
          zIndex: 0,
          opacity: 0.85
        },
        title: o === "kb" ? "Top-level extraction via WasmKbClient (kb.render)" : l ?? "Falling back to regex extraction while the KB warms up",
        children: o === "kb" ? "⚡ KB" : "↻ regex"
      }
    ),
    [...v.entries()].map(([E, x]) => /* @__PURE__ */ c.jsxs("div", { style: ny, children: [
      /* @__PURE__ */ c.jsxs("div", { style: ry, children: [
        /* @__PURE__ */ c.jsxs("span", { children: [
          "📄 ",
          E
        ] }),
        /* @__PURE__ */ c.jsxs("span", { style: { fontWeight: 400 }, children: [
          "· ",
          x.length,
          " functions"
        ] })
      ] }),
      /* @__PURE__ */ c.jsx("div", { style: iy, children: x.map((z) => {
        const j = Ru(z), P = p === j;
        return /* @__PURE__ */ c.jsxs(
          "div",
          {
            style: { display: "flex", flexWrap: "wrap", flex: P ? "1 0 100%" : "0 0 auto", gap: 10 },
            children: [
              /* @__PURE__ */ c.jsxs(
                "button",
                {
                  type: "button",
                  style: oy(P),
                  onClick: () => k(j, !1),
                  onDoubleClick: () => k(j, !0),
                  title: z.signature,
                  "aria-expanded": P,
                  children: [
                    /* @__PURE__ */ c.jsxs("span", { style: sy, children: [
                      z.modifiers.includes("public") && /* @__PURE__ */ c.jsx("span", { style: { color: "var(--bviz-accent)" }, children: "pub " }),
                      z.name,
                      "()"
                    ] }),
                    /* @__PURE__ */ c.jsx("span", { style: Hs, children: z.signature.replace(/^function\s+/, "") })
                  ]
                }
              ),
              P && /* @__PURE__ */ c.jsxs("div", { style: ly, children: [
                /* @__PURE__ */ c.jsxs("header", { style: ay, children: [
                  /* @__PURE__ */ c.jsxs("span", { children: [
                    /* @__PURE__ */ c.jsx("span", { style: { color: "var(--bviz-ink-muted)" }, children: "function " }),
                    /* @__PURE__ */ c.jsx("strong", { children: z.name })
                  ] }),
                  /* @__PURE__ */ c.jsx("span", { style: Hs, children: z.signature.replace(/^function\s+/, "").replace(z.name, "").trim() }),
                  /* @__PURE__ */ c.jsxs("div", { style: $u, children: [
                    /* @__PURE__ */ c.jsx(
                      "button",
                      {
                        type: "button",
                        style: Cr,
                        onClick: () => y(j),
                        title: "Open the in-canvas editor for this function",
                        children: "✎ Edit"
                      }
                    ),
                    /* @__PURE__ */ c.jsx(
                      "button",
                      {
                        type: "button",
                        style: Cr,
                        onClick: () => h(null),
                        children: "Collapse"
                      }
                    )
                  ] })
                ] }),
                /* @__PURE__ */ c.jsx(xv, { body: z.body })
              ] })
            ]
          },
          j
        );
      }) })
    ] }, E)),
    f && /* @__PURE__ */ c.jsxs(c.Fragment, { children: [
      /* @__PURE__ */ c.jsx(
        "div",
        {
          style: cy,
          onClick: () => {
            N && !window.confirm("Discard your unsaved low-code edits?") || (y(null), d(!1));
          },
          "aria-hidden": !0
        }
      ),
      /* @__PURE__ */ c.jsxs("section", { style: uy, role: "dialog", "aria-label": `Edit ${f.name}`, children: [
        /* @__PURE__ */ c.jsxs("header", { style: dy, children: [
          /* @__PURE__ */ c.jsxs("span", { children: [
            /* @__PURE__ */ c.jsx("span", { style: { color: "var(--bviz-ink-muted)" }, children: "editing " }),
            /* @__PURE__ */ c.jsx("strong", { children: f.name }),
            /* @__PURE__ */ c.jsxs("span", { style: Hs, children: [
              " · ",
              f.file
            ] }),
            N && /* @__PURE__ */ c.jsx(
              "span",
              {
                style: {
                  marginLeft: 8,
                  fontSize: 11,
                  color: "var(--bviz-warn)",
                  fontStyle: "italic"
                },
                children: "unsaved changes"
              }
            )
          ] }),
          /* @__PURE__ */ c.jsxs("div", { style: $u, children: [
            /* @__PURE__ */ c.jsx(
              "button",
              {
                type: "button",
                style: Cr,
                onClick: () => {
                  f && (C(Lu(di(f.body))), d(!1));
                },
                disabled: !N,
                title: "Discard unsaved low-code edits and reload from source",
                children: "Revert"
              }
            ),
            /* @__PURE__ */ c.jsx(
              "button",
              {
                type: "button",
                style: {
                  ...Cr,
                  background: N ? "var(--bviz-accent)" : "var(--bviz-surface)",
                  color: N ? "#fff" : "var(--bviz-ink-muted)",
                  borderColor: N ? "var(--bviz-accent)" : "var(--bviz-border)"
                },
                onClick: () => {
                  !f || !t || (t(f, Dv(S)), d(!1));
                },
                disabled: !N || !t,
                title: "Splice the rebuilt body back into the source",
                children: "✓ Save"
              }
            ),
            /* @__PURE__ */ c.jsx(
              "button",
              {
                type: "button",
                style: Cr,
                onClick: () => {
                  N && !window.confirm("Discard your unsaved low-code edits?") || (y(null), d(!1));
                },
                title: "Return to the canvas (Esc)",
                children: "← Back"
              }
            )
          ] })
        ] }),
        /* @__PURE__ */ c.jsxs("div", { style: fy, children: [
          /* @__PURE__ */ c.jsx(
            "h4",
            {
              style: {
                margin: "0 0 10px 0",
                fontSize: 12,
                textTransform: "uppercase",
                letterSpacing: 0.6,
                color: "var(--bviz-ink-muted)"
              },
              children: "Statements"
            }
          ),
          /* @__PURE__ */ c.jsx(
            Uv,
            {
              draft: S,
              onChange: (E) => {
                C(E), d(!0);
              }
            }
          )
        ] }),
        /* @__PURE__ */ c.jsx("div", { style: py, children: t ? "Edit each statement, reorder with ▲▼, or use + to add a new line. Click Save to splice the rebuilt body back into the source. Block statements (if / while / etc.) are kept as raw text — structured form-field editing for each kind lands in M4." : "Read-only: the parent did not pass an onPatchBody callback." })
      ] })
    ] })
  ] });
}
const my = {
  web: [
    { language: "js", label: "JS", enabled: !0 },
    { language: "ts", label: "TS", enabled: !1, reason: "TypeScript binding generation needs a transpile step." },
    { language: "rust", label: "Rust", enabled: !1, reason: "Rust native builds require the VS Code/CLI environment." },
    { language: "c", label: "C", enabled: !1, reason: "C native builds require the VS Code/CLI environment." }
  ],
  vscode: [
    { language: "rust", label: "Rust", enabled: !0 },
    { language: "c", label: "C", enabled: !0 },
    { language: "js", label: "JS", enabled: !0 },
    { language: "ts", label: "TS", enabled: !1, reason: "TypeScript binding generation needs a transpile step." }
  ]
};
function gy(e = "web") {
  return my[e].map((t) => ({ ...t }));
}
function vy(e, t, n, r = "web") {
  return {
    getNativeBindingCapabilities: () => gy(r),
    createNativeBinding(i) {
      const o = yy(e(), i);
      return o.files && t(o.files), o;
    },
    openNativeBindingSource: n
  };
}
function yy(e, t) {
  const n = Jp(t.functionName, "nativeFunction"), r = t.params.trim(), i = t.returnType.trim() || "int", o = Xp(e), s = xy(o, n), l = t.targetFile || Ry(e), a = by(t.language, n), u = t.language !== "ts" ? t.language : void 0, p = ky(n, r, i, s, u);
  let h = Tn(e, l, (m, y) => {
    const S = Sy(m), C = y && S.trim().length > 0 ? S.endsWith(`
`) ? `
` : `

` : "";
    return S + C + p;
  });
  return t.language === "rust" ? (h = Us(h, "rust"), h = Zp(h, "rustbind/Cargo.toml", Cy(o)), h = Tn(h, a, (m, y) => Ki(m, Ey(s, r, i), y))) : t.language === "c" ? (h = Us(h, "c"), h = Tn(h, a, (m, y) => Ki(m, zy(s, r, i, !y), y))) : t.language === "js" ? (h = Us(h, "js"), h = Tn(h, a, (m, y) => Ki(m, jy(n, s, r), y))) : h = Tn(h, a, (m, y) => Ki(m, My(n, s, r, i), y)), { files: h, ballerinaFile: l, nativeSourcePath: a, symbol: s };
}
function xy(e, t) {
  return `bal_${e.replace(/\./g, "_")}_${eh(t)}`;
}
function by(e, t) {
  const n = eh(t);
  switch (e) {
    case "rust":
      return "rustbind/src/lib.rs";
    case "c":
      return "cbind/src/lib.c";
    case "ts":
      return `tsbind/${n}.ts`;
    case "js":
    default:
      return `jsbind/${n}.js`;
  }
}
function _u(e, t) {
  var r, i;
  if (t) {
    if (e.some((o) => /^rustbind\/.+\.rs$/i.test(o.path) && o.content.includes(t))) return "rust";
    if (e.some((o) => /^cbind\/.+\.c$/i.test(o.path) && o.content.includes(t))) return "c";
    if (e.some((o) => /^jsbind\/.+\.js$/i.test(o.path) && o.content.includes(t))) return "js";
    if (e.some((o) => /^tsbind\/.+\.ts$/i.test(o.path) && o.content.includes(t))) return "ts";
  }
  const n = (i = (r = e.find((o) => /(^|\/)Ballerina\.toml$/i.test(o.path))) == null ? void 0 : r.content.match(/^\s*native\s*=\s*"([^"]+)"/m)) == null ? void 0 : i[1];
  if (n === "rust" || n === "c") return n;
}
function wy(e, t, n) {
  if (n) {
    const r = e.find((i) => i.content.includes(n) && /^(rustbind|cbind|jsbind|tsbind)\//i.test(i.path));
    if (r) return r.path;
  }
  if (t === "rust" && e.some((r) => r.path === "rustbind/src/lib.rs")) return "rustbind/src/lib.rs";
  if (t === "c" && e.some((r) => r.path === "cbind/src/lib.c")) return "cbind/src/lib.c";
}
function Ki(e, t, n) {
  const r = n && e.trim().length > 0 ? e.endsWith(`
`) ? `
` : `

` : "";
  return e + r + t;
}
function ky(e, t, n, r, i) {
  const o = n === "()" ? "" : ` returns ${n}`, s = i ? `, lang: "${i}"` : "";
  return `public function ${e}(${t})${o} = @runtime:bindFunction { name: "${r}"${s} } external;
`;
}
function Sy(e) {
  if (/^\s*import\s+nbalc\/runtime\s*;/m.test(e)) return e;
  const t = `import nbalc/runtime;
`;
  if (!e.trim()) return `${t}
`;
  const n = [...e.matchAll(/^\s*import\s+[^;]+;\s*$/gm)];
  if (n.length === 0) return `${t}
${e}`;
  const r = n[n.length - 1], i = (r.index ?? 0) + r[0].length;
  return `${e.slice(0, i)}
${t}${e.slice(i)}`;
}
function Cy(e) {
  const t = `${e.replace(/\./g, "_")}_native`;
  return `[package]
name = "${t.replace(/_/g, "-")}"
version = "0.1.0"
edition = "2021"

[lib]
name = "${t}"
crate-type = ["staticlib"]

[dependencies]
`;
}
function Ey(e, t, n) {
  const r = qp(t, "rust").join(", "), i = Ty(n), o = Ly(n);
  return `#[no_mangle]
pub extern "C" fn ${e}(${r})${i} {
${o}}
`;
}
function zy(e, t, n, r) {
  const i = qp(t, "c").join(", ") || "void", o = Py(n), s = $y(n);
  return `${r ? `#include <stdint.h>

` : ""}${o} ${e}(${i}) {
${s}}
`;
}
function jy(e, t, n) {
  const r = Ja(n).join(", ");
  return `export function ${e}(${r}) {
  // Native binding symbol: ${t}
  return 0;
}
`;
}
function Ny(e) {
  const t = e.replace(/\./g, "-");
  return JSON.stringify({ name: `${t}-jsbind`, version: "0.1.0", type: "module", main: "dist/index.js", scripts: { build: 'node --input-type=module -e "" || npx esbuild src/index.js --bundle --outdir=dist --platform=node' } }, null, 2) + `
`;
}
function My(e, t, n, r) {
  const i = Ja(n).map((o) => `${o}: unknown`).join(", ");
  return `export function ${e}(${i}): ${Iu(r)} {
  // Native binding symbol: ${t}
  return 0 as ${Iu(r)};
}
`;
}
function qp(e, t) {
  return Ja(e).map((n) => `${t === "rust" ? `${n}: i64` : `int64_t ${n}`}`);
}
function Ja(e) {
  return e.trim() ? e.split(",").map((t, n) => {
    const i = t.trim().replace(/=.*/, "").trim().split(/\s+/);
    return Jp(i[i.length - 1] || `arg${n + 1}`, `arg${n + 1}`);
  }) : [];
}
function Ty(e) {
  return e === "()" ? "" : " -> i64";
}
function Ly(e) {
  return e === "()" ? `    // TODO: implement native logic.
` : `    // TODO: implement native logic.
    0
`;
}
function Py(e) {
  return e === "()" ? "void" : "int64_t";
}
function $y(e) {
  return e === "()" ? `    /* TODO: implement native logic. */
` : `    /* TODO: implement native logic. */
    return 0;
`;
}
function Iu(e) {
  return e === "()" ? "void" : e === "int" || e === "float" || e === "decimal" ? "number" : e === "boolean" ? "boolean" : e === "string" ? "string" : "unknown";
}
function Xp(e) {
  var r, i;
  const t = (r = e.find((o) => /(^|\/)Ballerina\.toml$/i.test(o.path))) == null ? void 0 : r.content, n = (i = t == null ? void 0 : t.match(/^\s*name\s*=\s*"([^"]+)"/m)) == null ? void 0 : i[1];
  return Iy(n || "main");
}
function Ry(e) {
  var t;
  return e.some((n) => n.path === "functions.bal") ? "functions.bal" : e.some((n) => n.path === "main.bal") ? "main.bal" : ((t = e.find((n) => /\.bal$/i.test(n.path))) == null ? void 0 : t.path) || "main.bal";
}
function Zp(e, t, n) {
  return e.some((r) => r.path === t) ? e : [...e, { path: t, content: n }];
}
function Tn(e, t, n) {
  const r = e.findIndex((i) => i.path === t);
  return r < 0 ? [...e, { path: t, content: n("", !1) }] : e.map((i, o) => o === r ? { ...i, content: n(i.content, !0) } : i);
}
function Us(e, t) {
  var i;
  const n = ((i = e.find((o) => /(^|\/)Ballerina\.toml$/i.test(o.path))) == null ? void 0 : i.path) || "Ballerina.toml";
  let r = Tn(e, n, (o) => _y(o, t));
  return t === "js" && (r = Zp(r, "jsbind/package.json", Ny(Xp(e)))), r;
}
function _y(e, t) {
  if (!e.trim())
    return `[package]
org = "user"
name = "main"
version = "0.1.0"

[build]
native = "${t}"
`;
  if (/^\s*\[build\]\s*$/m.test(e))
    return /^\s*native\s*=/m.test(e) ? e.replace(/^(\s*native\s*=\s*)(?:true|false|"[^"]*")/m, `$1"${t}"`) : e.replace(/^(\s*\[build\]\s*$)/m, `$1
native = "${t}"`);
  const n = e.endsWith(`
`) ? `
` : `

`;
  return `${e}${n}[build]
native = "${t}"
`;
}
function Jp(e, t) {
  return e.trim().replace(/[^A-Za-z0-9_]/g, "_").replace(/^[^A-Za-z_]+/, "") || t;
}
function Iy(e) {
  return e.trim().replace(/[^A-Za-z0-9_.]/g, "_").replace(/^\.+|\.+$/g, "") || "main";
}
function eh(e) {
  return e.replace(/([a-z0-9])([A-Z])/g, "$1_$2").replace(/[^A-Za-z0-9]+/g, "_").replace(/^_+|_+$/g, "").toLowerCase() || "native_function";
}
const Du = /(^|\n)\s*((?:public\s+|isolated\s+|transactional\s+)*)service\s+(?:([A-Za-z_][\w]*)\s*\/)?\s*(\/(?:[\w\-./]*)?)\s*on\s+([^{]+)\{/g, Au = /(^|\n)\s*(?:public\s+)?listener\s+([A-Za-z_][\w]*(?::[A-Za-z_][\w]*)?)\s+([A-Za-z_][\w]*)\s*=\s*([^;]+);/g, th = /new\s+([A-Za-z_][\w]*(?::[A-Za-z_][\w]*)?)\s*\(([^)]*)\)/, Dy = /^#\s+(.+)$/m;
function nh(e) {
  const t = e.trim();
  return t ? t.split(",")[0].trim() : "";
}
function Ay(e) {
  const t = [];
  return /secureSocket|tls|ssl/i.test(e) && t.push("tls"), /auth/i.test(e) && t.push("auth"), /httpVersion/i.test(e) && t.push("http"), t;
}
function Oy(e, t) {
  return t ? `${e} ${t}` : e;
}
function Fy(e, t) {
  const n = [], r = [];
  let i = 0, o = 0;
  for (let s = 0; s < e.length; s++) {
    const l = e[s];
    l === "(" || l === "[" || l === "{" ? i++ : l === ")" || l === "]" || l === "}" ? i-- : l === "," && i === 0 && (r.push(e.slice(o, s)), o = s + 1);
  }
  r.push(e.slice(o));
  for (const s of r) {
    const l = s.trim();
    if (!l) continue;
    const a = l.match(th);
    if (a) {
      const u = a[1], p = a[2] ?? "";
      n.push({
        source: "inline",
        label: Oy(u, nh(p))
      });
    } else {
      const u = l.replace(/[^A-Za-z0-9_]/g, ""), p = t.get(u);
      n.push({
        source: "named",
        name: u,
        label: p ? `${p.typeLabel} ${p.bind}` : u
      });
    }
  }
  return n;
}
function tr(e, ...t) {
  return [e, ...t].join(":");
}
function Wy(e, t) {
  for (const n of t)
    if (n.span.file === e.file && n.span.start < e.bodySpan.start && e.bodySpan.start < n.span.end)
      return n;
}
function By(e, t, n, r) {
  Au.lastIndex = 0;
  let i;
  for (; (i = Au.exec(t)) !== null; ) {
    const o = i[2], s = i[3], a = i[4].trim().match(th), u = a ? nh(a[2] ?? "") : "", p = a ? Ay(a[2] ?? "") : [], h = i.index + i[1].length, m = i.index + i[0].length, y = {
      id: tr("listener", e, s),
      kind: "listener",
      name: s,
      typeLabel: o,
      bind: u,
      configChips: p,
      span: { file: e, start: h, end: m }
    };
    n.push(y), r.set(s, y);
  }
}
function Hy(e, t, n, r, i) {
  Du.lastIndex = 0;
  let o;
  for (; (o = Du.exec(t)) !== null; ) {
    const s = (o[2] ?? "").trim().split(/\s+/).filter(Boolean), l = o[3] || void 0, a = o[4] || "/", u = o[5].trim(), p = o.index + o[1].length, h = o.index + o[0].length - 1;
    let m = 1, y = h + 1;
    for (; y < t.length && m > 0; y++) {
      const N = t[y];
      N === "{" ? m++ : N === "}" && m--;
    }
    const S = y, C = Fy(u, n);
    for (let N = 0; N < C.length; N++) {
      const d = C[N];
      if (d.source !== "inline") continue;
      const f = {
        id: tr("listener", e, `anon-${p}-${N}`),
        kind: "listener",
        name: "",
        typeLabel: d.label.split(" ")[0],
        bind: d.label.split(" ").slice(1).join(" "),
        configChips: [],
        span: { file: e, start: p, end: p }
      };
      i.push(f), d.name = f.id;
    }
    r.push({
      id: tr("service", e, l ?? a ?? `svc-${p}`),
      kind: "service",
      basePath: a,
      declName: l,
      attached: C,
      qualifiers: s,
      methods: [],
      span: { file: e, start: p, end: S }
    });
  }
}
function Qi(e) {
  return /\.md$/i.test(e);
}
function Uy(e, t) {
  const n = t.match(Dy);
  return n ? n[1].trim() : e.replace(/^.*\//, "");
}
function Vy(e) {
  const t = [], n = /* @__PURE__ */ new Map(), r = [], i = [], o = [], s = [];
  for (const m of e)
    Qi(m.path) || By(m.path, m.content, r, n);
  for (const m of e)
    Qi(m.path) || Hy(
      m.path,
      m.content,
      n,
      t,
      i
    );
  for (const m of e)
    if (!Qi(m.path))
      for (const y of Up(m.path, m.content)) {
        const S = Wy(y, t), C = {
          id: tr("fn", y.file, y.name, String(y.span.start)),
          kind: "function",
          name: y.name,
          signature: y.signature,
          qualifiers: y.modifiers,
          ownerService: S == null ? void 0 : S.id,
          body: y.body,
          span: { file: y.file, start: y.span.start, end: y.span.end },
          bodySpan: y.bodySpan,
          external: y.external,
          nativeSymbol: y.nativeSymbol,
          nativeLanguage: y.external ? _u(e, y.nativeSymbol) : void 0,
          nativeSourcePath: y.external ? wy(e, _u(e, y.nativeSymbol), y.nativeSymbol) : void 0
        };
        o.push(C), S && S.methods.push(C.id);
      }
  for (const m of e)
    Qi(m.path) && s.push({
      id: tr("doc", m.path),
      kind: "doc",
      path: m.path,
      title: Uy(m.path, m.content),
      markdown: m.content,
      renderMode: "card"
    });
  const l = [], a = [...r, ...i];
  for (const m of t)
    for (const y of m.attached) {
      const S = y.source === "inline" ? y.name : tr("listener", m.span.file, y.name ?? ""), C = a.find((N) => N.id === S);
      C && l.push({ kind: "listener-attach", from: C.id, to: m.id });
    }
  const u = /* @__PURE__ */ new Map();
  for (const m of o) u.set(m.name, m);
  const p = /\b([A-Za-z_][\w]*)\s*\(/g;
  for (const m of o) {
    const y = di(m.body);
    p.lastIndex = 0;
    let S;
    const C = /* @__PURE__ */ new Set();
    for (; (S = p.exec(m.body)) !== null; ) {
      const N = S[1];
      if (N === m.name || C.has(N)) continue;
      const d = u.get(N);
      if (!d) continue;
      C.add(N);
      const f = new RegExp(`\\b${N}\\s*\\(`), v = y.findIndex((k) => f.test(k.text));
      l.push({
        kind: "call",
        from: m.id,
        to: d.id,
        symbol: N,
        statementIndex: v >= 0 ? v : void 0
      });
    }
  }
  return { nodes: [
    ...t,
    ...a,
    ...o.filter((m) => !m.ownerService),
    ...s
  ], edges: l, positions: {} };
}
/**
 * @license lucide-react v1.14.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const rh = (...e) => e.filter((t, n, r) => !!t && t.trim() !== "" && r.indexOf(t) === n).join(" ").trim();
/**
 * @license lucide-react v1.14.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const Ky = (e) => e.replace(/([a-z0-9])([A-Z])/g, "$1-$2").toLowerCase();
/**
 * @license lucide-react v1.14.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const Qy = (e) => e.replace(
  /^([A-Z])|[\s-_]+(\w)/g,
  (t, n, r) => r ? r.toUpperCase() : n.toLowerCase()
);
/**
 * @license lucide-react v1.14.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const Ou = (e) => {
  const t = Qy(e);
  return t.charAt(0).toUpperCase() + t.slice(1);
};
/**
 * @license lucide-react v1.14.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
var Vs = {
  xmlns: "http://www.w3.org/2000/svg",
  width: 24,
  height: 24,
  viewBox: "0 0 24 24",
  fill: "none",
  stroke: "currentColor",
  strokeWidth: 2,
  strokeLinecap: "round",
  strokeLinejoin: "round"
};
/**
 * @license lucide-react v1.14.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const Yy = (e) => {
  for (const t in e)
    if (t.startsWith("aria-") || t === "role" || t === "title")
      return !0;
  return !1;
}, Gy = b.createContext({}), qy = () => b.useContext(Gy), Xy = b.forwardRef(
  ({ color: e, size: t, strokeWidth: n, absoluteStrokeWidth: r, className: i = "", children: o, iconNode: s, ...l }, a) => {
    const {
      size: u = 24,
      strokeWidth: p = 2,
      absoluteStrokeWidth: h = !1,
      color: m = "currentColor",
      className: y = ""
    } = qy() ?? {}, S = r ?? h ? Number(n ?? p) * 24 / Number(t ?? u) : n ?? p;
    return b.createElement(
      "svg",
      {
        ref: a,
        ...Vs,
        width: t ?? u ?? Vs.width,
        height: t ?? u ?? Vs.height,
        stroke: e ?? m,
        strokeWidth: S,
        className: rh("lucide", y, i),
        ...!o && !Yy(l) && { "aria-hidden": "true" },
        ...l
      },
      [
        ...s.map(([C, N]) => b.createElement(C, N)),
        ...Array.isArray(o) ? o : [o]
      ]
    );
  }
);
/**
 * @license lucide-react v1.14.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const yt = (e, t) => {
  const n = b.forwardRef(
    ({ className: r, ...i }, o) => b.createElement(Xy, {
      ref: o,
      iconNode: t,
      className: rh(
        `lucide-${Ky(Ou(e))}`,
        `lucide-${e}`,
        r
      ),
      ...i
    })
  );
  return n.displayName = Ou(e), n;
};
/**
 * @license lucide-react v1.14.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const Zy = [["path", { d: "m6 9 6 6 6-6", key: "qrunsl" }]], Fu = yt("chevron-down", Zy);
/**
 * @license lucide-react v1.14.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const Jy = [["path", { d: "m9 18 6-6-6-6", key: "mthhwq" }]], e1 = yt("chevron-right", Jy);
/**
 * @license lucide-react v1.14.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const t1 = [
  [
    "path",
    {
      d: "M10.733 5.076a10.744 10.744 0 0 1 11.205 6.575 1 1 0 0 1 0 .696 10.747 10.747 0 0 1-1.444 2.49",
      key: "ct8e1f"
    }
  ],
  ["path", { d: "M14.084 14.158a3 3 0 0 1-4.242-4.242", key: "151rxh" }],
  [
    "path",
    {
      d: "M17.479 17.499a10.75 10.75 0 0 1-15.417-5.151 1 1 0 0 1 0-.696 10.75 10.75 0 0 1 4.446-5.143",
      key: "13bj9a"
    }
  ],
  ["path", { d: "m2 2 20 20", key: "1ooewy" }]
], ih = yt("eye-off", t1);
/**
 * @license lucide-react v1.14.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const n1 = [
  [
    "path",
    {
      d: "M2.062 12.348a1 1 0 0 1 0-.696 10.75 10.75 0 0 1 19.876 0 1 1 0 0 1 0 .696 10.75 10.75 0 0 1-19.876 0",
      key: "1nclc0"
    }
  ],
  ["circle", { cx: "12", cy: "12", r: "3", key: "1v7zrd" }]
], oh = yt("eye", n1);
/**
 * @license lucide-react v1.14.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const r1 = [
  ["circle", { cx: "12", cy: "12", r: "10", key: "1mglay" }],
  ["path", { d: "M12 16v-4", key: "1dtifu" }],
  ["path", { d: "M12 8h.01", key: "e9boi3" }]
], i1 = yt("info", r1);
/**
 * @license lucide-react v1.14.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const o1 = [
  ["path", { d: "M15 3h6v6", key: "1q9fwt" }],
  ["path", { d: "m21 3-7 7", key: "1l2asr" }],
  ["path", { d: "m3 21 7-7", key: "tjx5ai" }],
  ["path", { d: "M9 21H3v-6", key: "wtvkvv" }]
], s1 = yt("maximize-2", o1);
/**
 * @license lucide-react v1.14.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const l1 = [["path", { d: "M5 12h14", key: "1ays0h" }]], a1 = yt("minus", l1);
/**
 * @license lucide-react v1.14.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const c1 = [
  [
    "path",
    {
      d: "M21.174 6.812a1 1 0 0 0-3.986-3.987L3.842 16.174a2 2 0 0 0-.5.83l-1.321 4.352a.5.5 0 0 0 .623.622l4.353-1.32a2 2 0 0 0 .83-.497z",
      key: "1a8usu"
    }
  ],
  ["path", { d: "m15 5 4 4", key: "1mk7zo" }]
], u1 = yt("pencil", c1);
/**
 * @license lucide-react v1.14.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const d1 = [
  ["path", { d: "M5 12h14", key: "1ays0h" }],
  ["path", { d: "M12 5v14", key: "s699le" }]
], f1 = yt("plus", d1);
/**
 * @license lucide-react v1.14.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const p1 = [
  ["path", { d: "M10 11v6", key: "nco0om" }],
  ["path", { d: "M14 11v6", key: "outv1u" }],
  ["path", { d: "M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6", key: "miytrc" }],
  ["path", { d: "M3 6h18", key: "d0wm0j" }],
  ["path", { d: "M8 6V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2", key: "e791ji" }]
], h1 = yt("trash-2", p1), fi = {
  icons: {
    collapse: /* @__PURE__ */ c.jsx(Fu, { size: 12 }),
    expand: /* @__PURE__ */ c.jsx(e1, { size: 12 }),
    hide: /* @__PURE__ */ c.jsx(ih, { size: 12 }),
    show: /* @__PURE__ */ c.jsx(oh, { size: 12 }),
    edit: /* @__PURE__ */ c.jsx(u1, { size: 12 }),
    delete: /* @__PURE__ */ c.jsx(h1, { size: 12 }),
    info: /* @__PURE__ */ c.jsx(i1, { size: 14 }),
    navChevron: /* @__PURE__ */ c.jsx(Fu, { size: 11 }),
    zoomOut: /* @__PURE__ */ c.jsx(a1, { size: 11 }),
    zoomIn: /* @__PURE__ */ c.jsx(f1, { size: 11 }),
    fitToScreen: /* @__PURE__ */ c.jsx(s1, { size: 11 })
  },
  labels: {
    collapse: "Collapse",
    expand: "Expand",
    hideNode: "Hide node",
    permanentlyShow: "Permanently show this node",
    editComingSoon: "Edit (coming soon)",
    removeFromCanvas: "Remove from canvas",
    peekingIndicator: "● hidden",
    removeTitle: "Remove from canvas?",
    removeMessage: (e) => `"${e}" will be hidden. The source code will not be deleted.

You can restore it later via the Go To menu.`,
    removeConfirm: "Remove",
    goTo: "Go To",
    navigateToNode: "Navigate to a node",
    aboutCredits: "About / Credits",
    cancel: "Cancel",
    add: "Add",
    noMethods: "no methods",
    emptyDocument: "(empty document)",
    zoomOut: "Zoom out",
    zoomIn: "Zoom in",
    fitToScreen: "Fit to screen",
    resetZoom: "Reset zoom (100%)"
  },
  whatsNext: {
    header: "Whats Next",
    headerEmoji: "💡",
    subtitle: "Choose how to grow this project:",
    addBusinessLogic: "⚙️ Write a Logic Function",
    addBusinessLogicTooltip: "Write your business logic in a function",
    addDurableWorkflow: "🔄 Add Durable Workflow",
    startDocumenting: "📄 Start Documenting",
    createFromTemplate: "Create from Template",
    httpDispatcher: "🌐 HTTP Dispatcher",
    messageProcessor: "📬 Message Processor",
    comingSoon: "coming soon"
  },
  addDialog: {
    serviceTitle: "Add HTTP Service",
    serviceLabel: "Service base path (without leading /)",
    serviceDefault: "hello",
    servicePlaceholder: "e.g. hello",
    workflowTitle: "Write a Logic Function",
    workflowLabel: "Describe in short what this function does",
    workflowLabelExample: "e.g. process order, validate user, send email",
    workflowDefault: "myFunction",
    workflowPlaceholder: "process order",
    workflowNamingHelp: `Keep it short and descriptive. Use lowercase words separated by spaces — they'll become camelCase automatically. Avoid abbreviations. Numbers are OK at the end (e.g. "step 2"). Special characters are removed.`,
    workflowNamingHelpTitle: "Naming best practices",
    docTitle: "Add Documentation",
    docLabel: "Document title",
    docDefault: "README",
    docPlaceholder: "e.g. Getting Started"
  }
}, sh = b.createContext(fi);
function nn() {
  return b.useContext(sh);
}
const ec = /* @__PURE__ */ new Map();
function ln(e) {
  ec.set(e.kind, e);
}
function an(e) {
  return ec.get(e);
}
function m1() {
  return Array.from(ec.values());
}
function g1(e, t, n) {
  if (n) {
    const s = e.findIndex((l) => l.path === n);
    if (s >= 0) {
      const a = e[s].content.endsWith(`
`) ? `
` : `

`;
      return e.map((u, p) => p === s ? { ...u, content: u.content + a + t } : u);
    }
    return [...e, { path: n, content: t }];
  }
  const r = e.findIndex((s) => /\.bal$/i.test(s.path));
  if (r < 0) return [...e, { path: "main.bal", content: t }];
  const o = e[r].content.endsWith(`
`) ? `
` : `

`;
  return e.map((s, l) => l === r ? { ...s, content: s.content + o + t } : s);
}
function v1(e, t, n) {
  return g1(e, `public function ${t}() returns error? {

}
`, n);
}
function y1(e, t) {
  const n = t.replace(/[^a-zA-Z0-9_-]/g, "_").toLowerCase();
  let r = `docs/${n}.md`;
  return e.some((i) => i.path === r) && (r = `docs/${n}_${Date.now()}.md`), [...e, { path: r, content: `# ${t}

Add your documentation here.
` }];
}
let Wu = !1;
function x1() {
  Wu || (Wu = !0, ln({
    kind: "project-toml",
    navCategory: "Project",
    navLabel: (e) => "⚙️ Project Configuration",
    accentColor: "#1976d2",
    canDelete: !1
  }), ln({
    kind: "listener",
    navCategory: "Listeners",
    navLabel: (e) => `🔊 ${e.name ?? "listener"}`,
    accentColor: "var(--bviz-accent)"
  }), ln({
    kind: "service",
    navCategory: "Services",
    navLabel: (e) => `🔌 /${e.basePath}`,
    accentColor: "var(--bviz-accent)"
  }), ln({
    kind: "function",
    navCategory: "Business Logic",
    navLabel: (e) => `⚙️ ${e.name}`,
    addWizard: {
      buttonLabel: "Write a Logic Function",
      buttonTooltip: "Write your business logic in a function",
      dialogTitle: "Write a Logic Function",
      inputLabel: "Describe in short what this function does",
      defaultValue: "",
      placeholder: "e.g. process order, validate user input",
      inputMode: "describe",
      showDestination: !0,
      computeDefault: (e) => "",
      stubGenerator: v1
    }
  }), ln({
    kind: "doc",
    navCategory: "Docs",
    navLabel: (e) => `📄 ${e.title}`,
    accentColor: "#c8a000",
    addWizard: {
      buttonLabel: "Start Documenting",
      dialogTitle: "Add Documentation",
      inputLabel: "Document title",
      defaultValue: "README",
      placeholder: "e.g. Getting Started",
      stubGenerator: y1
    }
  }), ln({
    kind: "readme",
    navCategory: "Docs",
    navLabel: (e) => `📖 ${e.path.replace(/^.*\//, "")}`,
    accentColor: "#c8a000"
  }), ln({
    kind: "whats-next",
    navCategory: "Meta",
    navLabel: (e) => "💡 Whats Next",
    accentColor: "#43a047",
    canDelete: !1
  }));
}
const Ks = /* @__PURE__ */ new Set([
  // Hard keywords
  "import",
  "as",
  "public",
  "private",
  "external",
  "final",
  "service",
  "resource",
  "function",
  "object",
  "record",
  "annotation",
  "parameter",
  "transformer",
  "worker",
  "listener",
  "remote",
  "xmlns",
  "returns",
  "return",
  "break",
  "abort",
  "continue",
  "check",
  "checkpanic",
  "panic",
  "fail",
  "error",
  "new",
  "start",
  "flush",
  "await",
  "wait",
  "do",
  "transaction",
  "commit",
  "rollback",
  "retry",
  "trap",
  "in",
  "foreach",
  "while",
  "from",
  "where",
  "select",
  "let",
  "var",
  "match",
  "if",
  "else",
  "true",
  "false",
  "null",
  "type",
  "enum",
  "class",
  "readonly",
  "distinct",
  "never",
  "conflict",
  "isolated",
  "transactional",
  "configurable",
  "const",
  // Context-dependent (still warn)
  "table",
  "key",
  "on",
  "outer",
  "join",
  "order",
  "by",
  "ascending",
  "descending",
  "limit",
  "equals",
  "intersect",
  "except",
  "union",
  "source",
  "field",
  "object",
  "stream",
  "handle",
  "future",
  "typedesc"
]), Bu = /* @__PURE__ */ new Set([
  "table",
  "key",
  "on",
  "outer",
  "join",
  "order",
  "by",
  "ascending",
  "descending",
  "limit",
  "equals",
  "intersect",
  "except",
  "union",
  "source",
  "field",
  "stream",
  "handle",
  "future",
  "typedesc"
]);
function b1(e) {
  const t = e.trim(), n = {
    displayName: "",
    sourceRef: "",
    isQuoted: !1,
    isKeyword: !1,
    isContextDependentKeyword: !1,
    hadSpecialChars: !1,
    isEmpty: !0
  };
  if (!t) return n;
  const r = /[^a-zA-Z0-9\s_]/.test(t), i = /^[a-zA-Z_][a-zA-Z0-9_]*$/.test(t), o = Ks.has(t);
  if (i && !o)
    return { displayName: t, sourceRef: t, isQuoted: !1, isKeyword: !1, isContextDependentKeyword: !1, hadSpecialChars: !1, isEmpty: !1 };
  if (r) {
    const C = t.split(/\s+/).filter(Boolean);
    let N = "", d = !1;
    for (const j of C) {
      let P = j.replace(/[^a-zA-Z0-9_]/g, (M) => `\\${M}`);
      if (d) {
        const M = P.search(/[a-zA-Z]/);
        M >= 0 ? N += P.slice(0, M) + P[M].toUpperCase() + P.slice(M + 1) : N += P;
      } else {
        if (P = P.replace(/^\d+/, ""), !P) continue;
        const M = P.search(/[a-zA-Z]/);
        M >= 0 ? N += P.slice(0, M) + P[M].toLowerCase() + P.slice(M + 1) : N += P, d = !0;
      }
    }
    if (!N) return n;
    const f = N.replace(/\\(.)/g, "$1"), v = /^\d/.test(N), k = Ks.has(f), E = Bu.has(f), x = v || k, z = x ? `'${N}` : N;
    return {
      displayName: f,
      sourceRef: z,
      isQuoted: x,
      isKeyword: k,
      isContextDependentKeyword: E,
      hadSpecialChars: !0,
      isEmpty: !1
    };
  }
  const s = [];
  for (const C of t.split(/\s+/)) {
    if (!C) continue;
    const N = C.split(/[^a-zA-Z0-9]+/).filter(Boolean);
    for (const d of N) s.push(d);
  }
  if (!s.length) return n;
  let l = "", a = !1;
  for (const C of s)
    /^\d+$/.test(C) ? a && (l += C) : a ? l += C.charAt(0).toUpperCase() + C.slice(1).toLowerCase() : (l += C.charAt(0).toLowerCase() + C.slice(1).toLowerCase(), a = !0);
  if (!l) return n;
  const u = Ks.has(l), p = Bu.has(l), h = /^\d/.test(l), m = u || h, y = m ? `'${l}` : l;
  return {
    displayName: l,
    sourceRef: y,
    isQuoted: m,
    isKeyword: u,
    isContextDependentKeyword: p,
    hadSpecialChars: !1,
    isEmpty: !1
  };
}
function w1(e) {
  const t = [], n = /* @__PURE__ */ new Set();
  for (const r of e) {
    if (!r.path.endsWith(".bal")) continue;
    const i = /\bfunction\s+([a-zA-Z_][a-zA-Z0-9_]*)\s*\(/g;
    let o;
    for (; (o = i.exec(r.content)) !== null; ) {
      const s = o[1];
      n.has(s) || (n.add(s), t.push(s));
    }
  }
  return t;
}
function k1() {
  let e = document.getElementById("bviz-dialog-root");
  return e || (e = document.createElement("div"), e.id = "bviz-dialog-root", e.style.cssText = "position:fixed;inset:0;pointer-events:none;z-index:2147483647", document.body.appendChild(e)), e;
}
function S1(e, t = []) {
  const n = b.useMemo(() => b1(e), [e]), r = b.useMemo(
    () => !n.isEmpty && t.some((i) => i === n.sourceRef || i === n.displayName),
    [n, t]
  );
  return { resolved: n, isConflict: r };
}
const Ln = {
  warn: "#e53935",
  // conflicts only
  kwWarn: "#b45309",
  badge: {
    keyword: { bg: "#fff8e1", text: "#b45309", border: "#ffe082" },
    ctxKw: { bg: "#fff8e1", text: "#f57f17", border: "#ffe082" },
    special: { bg: "#fff3e0", text: "#b45309", border: "#ffcc80" },
    conflict: { bg: "#fce4ec", text: "#c62828", border: "#ef9a9a" },
    plain: { bg: "#e8f5e9", text: "#1b5e20", border: "#a5d6a7" }
  }
};
function Hu({ text: e, scheme: t }) {
  const n = Ln.badge[t];
  return /* @__PURE__ */ c.jsx("span", { style: {
    fontSize: 11,
    fontWeight: 600,
    padding: "1px 7px",
    borderRadius: 10,
    background: n.bg,
    color: n.text,
    border: `1px solid ${n.border}`,
    whiteSpace: "nowrap"
  }, children: e });
}
function C1({
  resolved: e,
  isConflict: t = !1,
  monoFont: n = "var(--bviz-mono, monospace)"
}) {
  if (e.isEmpty) return null;
  const r = {
    display: "flex",
    alignItems: "flex-start",
    gap: 8,
    flexWrap: "wrap"
  }, i = {
    color: "var(--bviz-ink-muted, #888)",
    fontWeight: 600,
    minWidth: 110,
    fontSize: 12,
    flexShrink: 0,
    paddingTop: 2
  }, o = {
    fontFamily: n,
    fontSize: 12,
    overflowWrap: "anywhere",
    wordBreak: "break-all",
    minWidth: 0,
    flex: "1 1 0"
  }, s = (a) => ({
    marginTop: 2,
    color: a,
    lineHeight: 1.5,
    fontSize: 12
  }), l = /* @__PURE__ */ c.jsx("div", { style: { marginTop: 6, fontSize: 11, opacity: 0.9 }, children: "💡 As a best practice, avoid using reserved keywords as function names and special characters, as they can lead to errors in downstream processing and systems." });
  return /* @__PURE__ */ c.jsxs("div", { style: { display: "flex", flexDirection: "column", gap: 6, fontSize: 12 }, children: [
    /* @__PURE__ */ c.jsxs("div", { style: r, children: [
      /* @__PURE__ */ c.jsx("span", { style: i, children: "Display name" }),
      /* @__PURE__ */ c.jsx("code", { style: { ...o, color: "var(--bviz-ink, #222)" }, children: e.displayName }),
      e.hadSpecialChars && /* @__PURE__ */ c.jsx(Hu, { text: "has special chars", scheme: "special" })
    ] }),
    (e.isQuoted || e.hadSpecialChars) && e.sourceRef !== e.displayName && /* @__PURE__ */ c.jsxs("div", { style: r, children: [
      /* @__PURE__ */ c.jsx("span", { style: i, children: "Source code ref" }),
      /* @__PURE__ */ c.jsx("code", { style: { ...o, color: Ln.kwWarn }, children: e.sourceRef }),
      e.isQuoted && /* @__PURE__ */ c.jsx(Hu, { text: "quoted identifier", scheme: "keyword" })
    ] }),
    e.isKeyword && !e.isContextDependentKeyword && /* @__PURE__ */ c.jsxs("div", { style: s(Ln.kwWarn), children: [
      "⚠ ",
      /* @__PURE__ */ c.jsx("strong", { children: e.displayName }),
      " is a reserved keyword. In source code it must be written as",
      " ",
      /* @__PURE__ */ c.jsx("code", { style: { fontFamily: n }, children: e.sourceRef }),
      " ",
      "(quoted identifier — note the leading",
      " ",
      /* @__PURE__ */ c.jsx("code", { style: { fontFamily: n }, children: "'" }),
      ").",
      l
    ] }),
    e.isContextDependentKeyword && /* @__PURE__ */ c.jsxs("div", { style: s(Ln.kwWarn), children: [
      "ℹ ",
      /* @__PURE__ */ c.jsx("strong", { children: e.displayName }),
      " is a context-dependent keyword. Using it as ",
      /* @__PURE__ */ c.jsx("code", { style: { fontFamily: n }, children: e.sourceRef }),
      " (quoted identifier) avoids ambiguity.",
      l
    ] }),
    e.hadSpecialChars && /* @__PURE__ */ c.jsxs("div", { style: s(Ln.kwWarn), children: [
      "⚠ Special characters are escaped with",
      " ",
      /* @__PURE__ */ c.jsx("code", { style: { fontFamily: n }, children: "\\" }),
      " in the source code reference. Your function will be declared as",
      " ",
      /* @__PURE__ */ c.jsx("code", { style: { fontFamily: n }, children: e.sourceRef }),
      ".",
      l
    ] }),
    t && /* @__PURE__ */ c.jsxs("div", { style: s(Ln.warn), children: [
      "⚠ ",
      /* @__PURE__ */ c.jsx("code", { style: { fontFamily: n }, children: e.sourceRef }),
      " is already defined in this project. Choose a different name."
    ] })
  ] });
}
const Mn = {
  warn: "#e53935",
  // conflicts only
  info: "#0277bd"
};
function Uu({
  title: e,
  label: t,
  labelExample: n,
  defaultValue: r = "",
  placeholder: i = "",
  inputMode: o = "name",
  existingNames: s = [],
  namingHelp: l,
  namingHelpTitle: a,
  destinationFiles: u = [],
  defaultDestination: p,
  destinationHelp: h,
  onConfirm: m,
  onCancel: y
}) {
  const { labels: S } = nn(), [C, N] = b.useState(r), [d, f] = b.useState(!1), [v, k] = b.useState(!1), [E, x] = b.useState(p ?? u[0] ?? ""), z = b.useRef(null);
  b.useEffect(() => {
    var A;
    (A = z.current) == null || A.select();
  }, []), b.useEffect(() => {
    const A = (B) => {
      B.key === "Escape" && y();
    };
    return document.addEventListener("keydown", A), () => document.removeEventListener("keydown", A);
  }, [y]);
  const j = o === "describe" ? C : C.trim(), { resolved: P, isConflict: M } = S1(
    o === "describe" ? j : "",
    s
  ), D = o === "name" ? {
    displayName: C.trim(),
    sourceRef: C.trim(),
    isQuoted: !1,
    isKeyword: !1,
    isContextDependentKeyword: !1,
    hadSpecialChars: !1,
    isEmpty: !C.trim()
  } : P, U = o === "name" ? !D.isEmpty && s.includes(D.sourceRef) : M, W = !D.isEmpty, V = () => {
    W && m(D.sourceRef, E || void 0);
  }, I = o === "describe" && !D.isEmpty;
  return Bp.createPortal(
    /* @__PURE__ */ c.jsx(
      "div",
      {
        style: { position: "absolute", inset: 0, background: "rgba(0,0,0,0.38)", display: "flex", alignItems: "center", justifyContent: "center", pointerEvents: "auto" },
        onMouseDown: (A) => {
          A.target === A.currentTarget && y();
        },
        children: /* @__PURE__ */ c.jsxs(
          "div",
          {
            style: { background: "#fff", border: "1px solid var(--bviz-border)", borderRadius: 14, padding: "28px 32px 24px", width: 460, maxWidth: "93vw", boxShadow: "0 12px 48px rgba(0,0,0,0.26)", fontFamily: "system-ui, sans-serif", display: "flex", flexDirection: "column", gap: 16 },
            onKeyDown: (A) => {
              A.key === "Enter" && (A.preventDefault(), V());
            },
            children: [
              /* @__PURE__ */ c.jsx("div", { style: { fontSize: 17, fontWeight: 700, color: "var(--bviz-ink)", letterSpacing: -0.2 }, children: e }),
              /* @__PURE__ */ c.jsxs("div", { children: [
                /* @__PURE__ */ c.jsxs("div", { style: { display: "flex", alignItems: "baseline", gap: 6, marginBottom: 7 }, children: [
                  /* @__PURE__ */ c.jsx("label", { style: { fontSize: 12, fontWeight: 600, color: "var(--bviz-ink-muted)", letterSpacing: 0.3 }, children: t }),
                  n && /* @__PURE__ */ c.jsx("span", { style: { fontSize: 11, color: "var(--bviz-ink-muted)", fontStyle: "italic" }, children: n }),
                  l && /* @__PURE__ */ c.jsx(
                    "button",
                    {
                      type: "button",
                      title: a ?? "Naming best practices",
                      onClick: () => f((A) => !A),
                      style: { marginLeft: "auto", fontSize: 11, fontWeight: 700, width: 18, height: 18, borderRadius: "50%", border: `1.5px solid ${d ? "var(--bviz-accent)" : "var(--bviz-border)"}`, background: d ? "var(--bviz-accent)" : "transparent", color: d ? "#fff" : "var(--bviz-ink-muted)", cursor: "pointer", lineHeight: 1, display: "flex", alignItems: "center", justifyContent: "center", flexShrink: 0 },
                      children: "i"
                    }
                  )
                ] }),
                d && l && /* @__PURE__ */ c.jsxs("div", { style: { marginBottom: 10, padding: "10px 13px", background: "#f0f7ff", borderRadius: 8, border: "1px solid #bbdefb", fontSize: 12, color: Mn.info, lineHeight: 1.6 }, children: [
                  /* @__PURE__ */ c.jsx("strong", { style: { display: "block", marginBottom: 4, fontSize: 12 }, children: a ?? "Naming best practices" }),
                  l
                ] }),
                /* @__PURE__ */ c.jsx(
                  "input",
                  {
                    ref: z,
                    type: "text",
                    value: C,
                    placeholder: i,
                    onChange: (A) => N(A.target.value),
                    style: { display: "block", width: "100%", boxSizing: "border-box", padding: "10px 13px", borderRadius: 8, border: `1.5px solid ${U ? Mn.warn : "var(--bviz-border)"}`, background: "#fff", color: "var(--bviz-ink)", fontSize: 14, fontFamily: "var(--bviz-mono)", outline: "none" },
                    autoFocus: !0,
                    spellCheck: !1,
                    autoComplete: "off"
                  }
                )
              ] }),
              I && /* @__PURE__ */ c.jsx("div", { style: { background: "var(--bviz-surface-alt, #f5f5f5)", borderRadius: 8, padding: "10px 13px" }, children: /* @__PURE__ */ c.jsx(C1, { resolved: D, isConflict: U }) }),
              !I && U && /* @__PURE__ */ c.jsxs("div", { style: { fontSize: 12, color: Mn.warn, fontWeight: 500, marginTop: -8 }, children: [
                "⚠ '",
                D.sourceRef,
                "' is already defined in this project."
              ] }),
              u.length > 0 && /* @__PURE__ */ c.jsxs("div", { children: [
                /* @__PURE__ */ c.jsxs("div", { style: { display: "flex", alignItems: "center", gap: 6, marginBottom: 7 }, children: [
                  /* @__PURE__ */ c.jsx("label", { style: { fontSize: 12, fontWeight: 600, color: "var(--bviz-ink-muted)", letterSpacing: 0.3 }, children: "Destination" }),
                  h && /* @__PURE__ */ c.jsx(
                    "button",
                    {
                      type: "button",
                      title: "Destination help",
                      onClick: () => k((A) => !A),
                      style: { fontSize: 11, fontWeight: 700, width: 18, height: 18, borderRadius: "50%", border: `1.5px solid ${v ? "var(--bviz-accent)" : "var(--bviz-border)"}`, background: v ? "var(--bviz-accent)" : "transparent", color: v ? "#fff" : "var(--bviz-ink-muted)", cursor: "pointer", lineHeight: 1, display: "flex", alignItems: "center", justifyContent: "center", flexShrink: 0 },
                      children: "i"
                    }
                  )
                ] }),
                v && h && /* @__PURE__ */ c.jsx("div", { style: { marginBottom: 8, padding: "9px 12px", background: "#f0f7ff", borderRadius: 8, border: "1px solid #bbdefb", fontSize: 12, color: Mn.info, lineHeight: 1.6 }, children: h }),
                /* @__PURE__ */ c.jsx(
                  "select",
                  {
                    value: E,
                    onChange: (A) => x(A.target.value),
                    style: { display: "block", width: "100%", boxSizing: "border-box", padding: "9px 13px", borderRadius: 8, border: "1.5px solid var(--bviz-border)", background: "#fff", color: "var(--bviz-ink)", fontSize: 13, fontFamily: "var(--bviz-mono)", cursor: "pointer", outline: "none" },
                    children: u.map((A) => /* @__PURE__ */ c.jsx("option", { value: A, children: A }, A))
                  }
                )
              ] }),
              /* @__PURE__ */ c.jsxs("div", { style: { display: "flex", gap: 8, justifyContent: "flex-end", marginTop: 4 }, children: [
                /* @__PURE__ */ c.jsx(
                  "button",
                  {
                    type: "button",
                    onClick: y,
                    style: { padding: "8px 22px", fontSize: 13, fontWeight: 600, borderRadius: 8, cursor: "pointer", fontFamily: "inherit", border: "1.5px solid var(--bviz-border)", background: "var(--bviz-surface-alt)", color: "var(--bviz-ink)", lineHeight: 1.4 },
                    children: S.cancel
                  }
                ),
                /* @__PURE__ */ c.jsx(
                  "button",
                  {
                    type: "button",
                    onClick: V,
                    disabled: !W,
                    style: { padding: "8px 22px", fontSize: 13, fontWeight: 600, borderRadius: 8, cursor: W ? "pointer" : "not-allowed", fontFamily: "inherit", border: `1.5px solid ${U ? Mn.warn : "var(--bviz-accent)"}`, background: U ? Mn.warn : "var(--bviz-accent)", color: "#fff", lineHeight: 1.4, opacity: W ? 1 : 0.5 },
                    children: S.add
                  }
                )
              ] })
            ]
          }
        )
      }
    ),
    k1()
  );
}
const E1 = (e, t, n) => ({
  display: "flex",
  alignItems: "center",
  gap: 0,
  padding: "5px 6px 5px 10px",
  background: e ? "#fff8e1" : "var(--bviz-surface-alt)",
  borderRadius: t ? 10 : "10px 10px 0 0",
  border: `1px solid ${e ? "#f9a825" : n ?? "var(--bviz-border)"}`,
  borderBottom: t ? void 0 : "none",
  fontSize: 12,
  color: "var(--bviz-ink)",
  fontFamily: "system-ui, sans-serif",
  cursor: "grab",
  userSelect: "none",
  minWidth: 0,
  boxShadow: e ? "0 0 0 2px #f9a82540" : void 0
}), Er = {
  background: "transparent",
  border: "none",
  padding: "3px 4px",
  cursor: "pointer",
  color: "var(--bviz-ink-muted)",
  display: "flex",
  alignItems: "center",
  lineHeight: 1,
  borderRadius: 4,
  flexShrink: 0,
  opacity: 0.7
};
function cn({
  nodeId: e,
  x: t,
  y: n,
  label: r,
  initialCollapsed: i = !1,
  isPeeking: o = !1,
  orientation: s,
  accentColor: l,
  onDragEnd: a,
  onDrag: u,
  onCollapse: p,
  onOrientationChange: h,
  onHide: m,
  onShow: y,
  children: S
}) {
  const { icons: C, labels: N } = nn(), d = b.useRef(null), [f, v] = b.useState(t), [k, E] = b.useState(n), [x, z] = b.useState(i), j = b.useRef(t), P = b.useRef(n);
  (j.current !== t || P.current !== n) && (j.current = t, P.current = n, v(t), E(n));
  const M = b.useRef(i);
  M.current !== i && (M.current = i, z(i));
  const D = b.useCallback((w) => {
    let T = w.target;
    for (; T && T !== w.currentTarget; ) {
      if (T.tagName === "BUTTON" || T.tagName === "INPUT" || T.tagName === "SELECT" || T.tagName === "A") return;
      T = T.parentElement;
    }
    w.currentTarget.setPointerCapture(w.pointerId), d.current = { startPx: w.clientX, startPy: w.clientY, origX: f, origY: k }, w.preventDefault();
  }, [f, k]), U = b.useCallback((w) => {
    if (!d.current) return;
    const T = w.clientX - d.current.startPx, R = w.clientY - d.current.startPy, $ = d.current.origX + T, F = d.current.origY + R;
    v($), E(F), u == null || u(e, $, F);
  }, [e, u]), W = b.useCallback((w) => {
    if (!d.current) return;
    const T = w.clientX - d.current.startPx, R = w.clientY - d.current.startPy, $ = d.current.origX + T, F = d.current.origY + R;
    d.current = null, v($), E(F), a(e, $, F);
  }, [e, a]), V = (w) => w.stopPropagation(), I = (w) => {
    w.stopPropagation();
    const T = !x;
    z(T), p(e, T);
  }, A = (w) => {
    w.stopPropagation(), h == null || h(e, s === "ttb" ? "ltr" : "ttb");
  }, B = E1(o, x, o ? void 0 : l);
  return /* @__PURE__ */ c.jsxs(
    "div",
    {
      className: "mv2-no-drag",
      style: { position: "absolute", left: f, top: k, touchAction: "none", userSelect: "none", WebkitUserSelect: "none", paddingBottom: x ? 2 : 0 },
      onPointerDown: D,
      onPointerMove: U,
      onPointerUp: W,
      onPointerCancel: W,
      onDragStart: (w) => {
        w.preventDefault(), w.stopPropagation();
      },
      children: [
        /* @__PURE__ */ c.jsxs("div", { style: B, children: [
          /* @__PURE__ */ c.jsx("span", { style: { flex: 1, overflow: "hidden", textOverflow: "ellipsis", whiteSpace: "nowrap", paddingRight: 4 }, children: r }),
          /* @__PURE__ */ c.jsx(
            "button",
            {
              type: "button",
              style: Er,
              onPointerDown: V,
              onClick: I,
              title: x ? N.expand : N.collapse,
              children: x ? C.expand : C.collapse
            }
          ),
          s && h && /* @__PURE__ */ c.jsx(
            "button",
            {
              type: "button",
              style: Er,
              onPointerDown: V,
              onClick: A,
              title: s === "ttb" ? "Arrange left to right" : "Arrange top to bottom",
              children: s === "ttb" ? "↔" : "↕"
            }
          ),
          o ? /* @__PURE__ */ c.jsx(
            "button",
            {
              type: "button",
              style: { ...Er, color: "#f9a825", opacity: 1 },
              onPointerDown: V,
              onClick: (w) => {
                w.stopPropagation(), y == null || y(e);
              },
              title: N.permanentlyShow,
              children: C.show
            }
          ) : /* @__PURE__ */ c.jsx(
            "button",
            {
              type: "button",
              style: Er,
              onPointerDown: V,
              onClick: (w) => {
                w.stopPropagation(), m(e);
              },
              title: N.hideNode,
              children: C.hide
            }
          ),
          /* @__PURE__ */ c.jsx(
            "button",
            {
              type: "button",
              style: { ...Er, cursor: "not-allowed", opacity: 0.3 },
              onPointerDown: V,
              onClick: (w) => w.stopPropagation(),
              title: N.editComingSoon,
              children: C.edit
            }
          )
        ] }),
        !x && S
      ]
    }
  );
}
const z1 = {
  padding: "3px 10px",
  fontSize: 11,
  borderRadius: 5,
  border: "1px solid var(--bviz-border)",
  background: "transparent",
  color: "var(--bviz-ink-muted)",
  cursor: "pointer",
  fontFamily: "inherit"
}, j1 = ["Project", "Listeners", "Services", "Business Logic", "Docs", "Meta"];
function N1({
  items: e,
  onNavigate: t
}) {
  const { icons: n, labels: r } = nn(), [i, o] = b.useState(!1), s = b.useRef(null);
  b.useEffect(() => {
    if (!i) return;
    const a = (u) => {
      s.current && !s.current.contains(u.target) && o(!1);
    };
    return document.addEventListener("mousedown", a), () => document.removeEventListener("mousedown", a);
  }, [i]);
  const l = b.useMemo(() => {
    const a = /* @__PURE__ */ new Map();
    for (const u of e) {
      const p = a.get(u.category) ?? [];
      p.push(u), a.set(u.category, p);
    }
    return a;
  }, [e]);
  return /* @__PURE__ */ c.jsxs("div", { ref: s, style: { position: "relative" }, children: [
    /* @__PURE__ */ c.jsxs(
      "button",
      {
        type: "button",
        style: { ...z1, display: "flex", alignItems: "center", gap: 4 },
        onClick: () => o((a) => !a),
        title: r.navigateToNode,
        children: [
          r.goTo,
          " ",
          n.navChevron
        ]
      }
    ),
    i && /* @__PURE__ */ c.jsx("div", { style: {
      position: "absolute",
      top: "100%",
      left: 0,
      zIndex: 200,
      background: "var(--bviz-surface)",
      border: "1px solid var(--bviz-border)",
      borderRadius: 8,
      boxShadow: "0 4px 16px rgba(0,0,0,0.12)",
      minWidth: 220,
      maxHeight: 360,
      overflowY: "auto",
      fontSize: 11,
      fontFamily: "system-ui, sans-serif",
      padding: "6px 0"
    }, children: j1.map((a, u) => {
      const p = l.get(a);
      return p != null && p.length ? /* @__PURE__ */ c.jsxs("div", { children: [
        /* @__PURE__ */ c.jsx("div", { style: {
          padding: "4px 12px 2px",
          fontSize: 10,
          fontWeight: 700,
          letterSpacing: 0.5,
          textTransform: "uppercase",
          color: "var(--bviz-ink-muted)",
          borderTop: u > 0 ? "1px solid var(--bviz-border)" : void 0,
          marginTop: u > 0 ? 4 : 0
        }, children: a }),
        p.map((h) => /* @__PURE__ */ c.jsxs(
          "button",
          {
            type: "button",
            style: {
              display: "flex",
              alignItems: "center",
              gap: 6,
              width: "100%",
              padding: "5px 12px",
              background: "transparent",
              border: "none",
              textAlign: "left",
              cursor: "pointer",
              color: h.hidden ? "var(--bviz-ink-muted)" : "var(--bviz-ink)",
              fontFamily: "inherit",
              fontSize: 12
            },
            onClick: () => {
              o(!1), t(h.id, h.hidden);
            },
            title: h.hidden ? "Hidden — click to peek" : "Scroll to node",
            children: [
              h.hidden ? /* @__PURE__ */ c.jsx(ih, { size: 11, style: { flexShrink: 0, opacity: 0.5 } }) : /* @__PURE__ */ c.jsx(oh, { size: 11, style: { flexShrink: 0, opacity: 0.5 } }),
              /* @__PURE__ */ c.jsx("span", { style: { overflow: "hidden", textOverflow: "ellipsis", whiteSpace: "nowrap", flex: 1 }, children: h.label }),
              h.hidden && /* @__PURE__ */ c.jsx("span", { style: { fontSize: 9, opacity: 0.6, flexShrink: 0 }, children: "hidden" })
            ]
          },
          h.id
        ))
      ] }, a) : null;
    }) })
  ] });
}
const M1 = `BViz — Ballerina Visual Editor

Author:
  Hasitha Aravinda
  hasitha.a.thilakarathna@gmail.com

Open-source libraries used:
  • lucide-react (ISC) — https://lucide.dev
  • React (MIT) — https://react.dev
  • Monaco Editor (MIT) — https://microsoft.github.io/monaco-editor
  • @monaco-editor/react (MIT) — https://github.com/suren-atoyan/monaco-react
  • Vite (MIT) — https://vitejs.dev

License: Apache-2.0`;
function Vu() {
  const { icons: e, labels: t } = nn(), [n, r] = b.useState(!1);
  return /* @__PURE__ */ c.jsxs(c.Fragment, { children: [
    /* @__PURE__ */ c.jsx(
      "button",
      {
        type: "button",
        style: {
          position: "absolute",
          bottom: 8,
          left: 8,
          zIndex: 20,
          background: "transparent",
          border: "none",
          padding: 4,
          cursor: "pointer",
          color: "var(--bviz-ink-muted)",
          opacity: 0.55,
          lineHeight: 1,
          display: "flex",
          alignItems: "center"
        },
        onClick: () => r((i) => !i),
        title: t.aboutCredits,
        children: e.info
      }
    ),
    n && /* @__PURE__ */ c.jsxs("div", { style: {
      position: "absolute",
      bottom: 32,
      left: 8,
      zIndex: 30,
      background: "var(--bviz-surface)",
      border: "1px solid var(--bviz-border)",
      borderRadius: 8,
      boxShadow: "0 4px 16px rgba(0,0,0,0.12)",
      padding: "14px 16px",
      minWidth: 300,
      maxWidth: 380,
      fontSize: 11,
      fontFamily: "system-ui, sans-serif",
      color: "var(--bviz-ink)",
      whiteSpace: "pre-wrap",
      lineHeight: 1.6
    }, children: [
      /* @__PURE__ */ c.jsx(
        "button",
        {
          type: "button",
          style: { position: "absolute", top: 6, right: 8, background: "transparent", border: "none", cursor: "pointer", fontSize: 14, color: "var(--bviz-ink-muted)" },
          onClick: () => r(!1),
          children: "×"
        }
      ),
      M1
    ] })
  ] });
}
const xi = {
  background: "var(--bviz-surface)",
  border: "1.5px solid var(--bviz-border)",
  borderRadius: 12,
  boxShadow: "0 2px 6px rgba(0,0,0,0.05)",
  fontFamily: "var(--bviz-mono)",
  fontSize: 12,
  color: "var(--bviz-ink)",
  overflow: "hidden"
}, ls = {
  padding: "8px 12px",
  borderBottom: "1px solid var(--bviz-border)",
  background: "var(--bviz-surface-alt)",
  display: "flex",
  alignItems: "center",
  gap: 8,
  fontSize: 11,
  textTransform: "uppercase",
  letterSpacing: 0.6,
  color: "var(--bviz-ink-muted)"
}, as = {
  padding: "10px 12px",
  display: "flex",
  flexDirection: "column",
  gap: 6
}, lh = {
  display: "inline-block",
  padding: "2px 6px",
  borderRadius: 6,
  background: "var(--bviz-surface-alt)",
  border: "1px solid var(--bviz-border)",
  fontSize: 10,
  color: "var(--bviz-ink-muted)"
}, tc = {
  background: "var(--bviz-surface)",
  border: "1.5px solid var(--bviz-border)",
  borderRadius: 12,
  boxShadow: "0 2px 8px rgba(0,0,0,0.06)",
  fontFamily: "var(--bviz-mono)",
  fontSize: 12,
  color: "var(--bviz-ink)",
  overflow: "hidden",
  minWidth: 240,
  maxWidth: 340
}, nc = {
  padding: "8px 14px",
  borderBottom: "1px solid var(--bviz-border)",
  background: "var(--bviz-surface-alt)",
  display: "flex",
  alignItems: "center",
  gap: 8,
  fontSize: 11,
  color: "var(--bviz-ink-muted)"
}, rc = {
  padding: "12px 14px",
  display: "flex",
  flexDirection: "column",
  gap: 8
};
function T1(e) {
  const t = {};
  for (const n of e.split(`
`)) {
    const r = n.match(/^\s*([a-zA-Z_]+)\s*=\s*"([^"]*)"\s*$/);
    r && (t[r[1]] = r[2]);
    const i = n.match(/^\s*([a-zA-Z_]+)\s*=\s*(\d[\d.]*)\s*$/);
    i && (t[i[1]] = i[2]);
  }
  return t;
}
function Ku({ file: e, compact: t }) {
  const n = b.useMemo(() => T1(e.content), [e.content]);
  return /* @__PURE__ */ c.jsxs(
    "div",
    {
      style: {
        ...tc,
        borderColor: "#1976d2",
        background: "linear-gradient(180deg,#f0f7ff 0%,var(--bviz-surface-alt) 100%)",
        borderRadius: t ? "0 0 10px 10px" : 12,
        borderTop: t ? "none" : void 0
      },
      children: [
        !t && /* @__PURE__ */ c.jsxs("div", { style: nc, children: [
          /* @__PURE__ */ c.jsx("span", { children: "📦" }),
          /* @__PURE__ */ c.jsx("span", { children: "Ballerina.toml" })
        ] }),
        /* @__PURE__ */ c.jsx("div", { style: rc, children: ["name", "org", "version"].map(
          (r) => n[r] && /* @__PURE__ */ c.jsxs("div", { style: { display: "flex", gap: 8, fontSize: 12, alignItems: "baseline" }, children: [
            /* @__PURE__ */ c.jsx("span", { style: { color: "var(--bviz-ink-muted)", minWidth: 54 }, children: r }),
            /* @__PURE__ */ c.jsx("strong", { children: n[r] })
          ] }, r)
        ) })
      ]
    }
  );
}
function Qu({ file: e, compact: t }) {
  var o;
  const n = ((o = e.content.match(/^#\s+(.+)$/m)) == null ? void 0 : o[1]) ?? e.path.replace(/^.*\//, ""), r = e.content.replace(/^#.+$/m, "").trim(), i = r.slice(0, 180) + (r.length > 180 ? "…" : "");
  return /* @__PURE__ */ c.jsxs(
    "div",
    {
      style: {
        ...tc,
        borderColor: "#c8a000",
        background: "linear-gradient(180deg,#fffdf3 0%,var(--bviz-surface-alt) 100%)",
        borderRadius: t ? "0 0 10px 10px" : 12,
        borderTop: t ? "none" : void 0
      },
      children: [
        !t && /* @__PURE__ */ c.jsxs("div", { style: nc, children: [
          /* @__PURE__ */ c.jsx("span", { children: "📄" }),
          /* @__PURE__ */ c.jsx("span", { children: e.path.replace(/^.*\//, "") })
        ] }),
        /* @__PURE__ */ c.jsxs("div", { style: rc, children: [
          /* @__PURE__ */ c.jsx("strong", { style: { fontSize: 13, fontFamily: "system-ui, sans-serif" }, children: n }),
          i && /* @__PURE__ */ c.jsx("div", { style: { fontSize: 11, color: "var(--bviz-ink-muted)", fontFamily: "system-ui, sans-serif", lineHeight: 1.5, whiteSpace: "pre-wrap" }, children: i })
        ] })
      ]
    }
  );
}
const L1 = {
  ...tc,
  borderColor: "#43a047",
  borderWidth: 2,
  background: "linear-gradient(180deg,#f1fff3 0%,var(--bviz-surface-alt) 100%)",
  minWidth: 270,
  maxWidth: 380
}, P1 = {
  padding: "7px 12px",
  fontSize: 12,
  borderRadius: 7,
  border: "1px solid var(--bviz-border)",
  background: "var(--bviz-surface)",
  color: "var(--bviz-ink)",
  cursor: "pointer",
  fontFamily: "system-ui, sans-serif",
  textAlign: "left",
  display: "flex",
  alignItems: "center",
  gap: 8,
  width: "100%"
}, Qs = {
  fontSize: 9,
  fontWeight: 700,
  letterSpacing: 0.4,
  textTransform: "uppercase",
  color: "#888",
  border: "1px solid #ccc",
  borderRadius: 3,
  padding: "1px 4px",
  marginLeft: "auto",
  flexShrink: 0
};
function Yu({
  wizards: e = [],
  nativeCapabilities: t = [],
  onAddNativeBinding: n,
  compact: r
}) {
  const { whatsNext: i } = nn(), [o, s] = b.useState(null), l = (a, u) => ({
    ...P1,
    background: u && o === a ? "#e8f5e9" : "var(--bviz-surface)",
    opacity: u ? 1 : 0.45,
    cursor: u ? "pointer" : "not-allowed",
    color: u ? "var(--bviz-ink)" : "var(--bviz-ink-muted)",
    transition: "background 0.12s"
  });
  return /* @__PURE__ */ c.jsxs("div", { style: { ...L1, borderRadius: r ? "0 0 10px 10px" : 12, borderTop: r ? "none" : void 0 }, children: [
    !r && /* @__PURE__ */ c.jsxs(
      "div",
      {
        style: {
          ...nc,
          background: "linear-gradient(90deg,#e8f5e9 0%,var(--bviz-surface-alt) 100%)",
          fontWeight: 700,
          fontSize: 12,
          color: "var(--bviz-ink)"
        },
        children: [
          /* @__PURE__ */ c.jsx("span", { children: i.headerEmoji }),
          /* @__PURE__ */ c.jsx("span", { children: i.header })
        ]
      }
    ),
    /* @__PURE__ */ c.jsxs("div", { style: { ...rc, gap: 6, fontFamily: "system-ui, sans-serif" }, children: [
      /* @__PURE__ */ c.jsx("div", { style: { fontSize: 11, color: "var(--bviz-ink-muted)", marginBottom: 2 }, children: i.subtitle }),
      /* @__PURE__ */ c.jsx("div", { style: { fontSize: 11, fontWeight: 700, color: "var(--bviz-ink)", marginTop: 2 }, children: "Basic" }),
      e.map((a) => /* @__PURE__ */ c.jsx(
        "button",
        {
          type: "button",
          style: l(a.kind, !!a.onAdd),
          onClick: a.onAdd,
          disabled: !a.onAdd,
          title: a.buttonTooltip,
          onMouseEnter: () => s(a.kind),
          onMouseLeave: () => s(null),
          children: /* @__PURE__ */ c.jsx("span", { children: a.buttonLabel })
        },
        a.kind
      )),
      /* @__PURE__ */ c.jsxs(
        "button",
        {
          type: "button",
          style: l("durable", !1),
          disabled: !0,
          onMouseEnter: () => s("durable"),
          onMouseLeave: () => s(null),
          children: [
            /* @__PURE__ */ c.jsx("span", { children: i.addDurableWorkflow }),
            /* @__PURE__ */ c.jsx("span", { style: Qs, children: i.comingSoon })
          ]
        }
      ),
      /* @__PURE__ */ c.jsx("div", { style: { borderTop: "1px solid var(--bviz-border)", marginTop: 6, paddingTop: 8, fontSize: 11, fontWeight: 700, color: "var(--bviz-ink)" }, children: "Advanced" }),
      /* @__PURE__ */ c.jsx(
        "button",
        {
          type: "button",
          style: l("native-binding", !!n),
          onClick: n,
          disabled: !n,
          title: t.length > 0 ? "Add a native binding function" : "Native bindings are not available in this host",
          onMouseEnter: () => s("native-binding"),
          onMouseLeave: () => s(null),
          children: /* @__PURE__ */ c.jsx("span", { children: "Add Native Binding" })
        }
      ),
      t.length > 0 && /* @__PURE__ */ c.jsx("div", { style: { display: "flex", flexWrap: "wrap", gap: 4, marginBottom: 2 }, children: t.map((a) => /* @__PURE__ */ c.jsx(
        "span",
        {
          title: a.enabled ? a.label : a.reason,
          style: {
            fontSize: 10,
            border: "1px solid var(--bviz-border)",
            borderRadius: 4,
            padding: "1px 5px",
            color: a.enabled ? "var(--bviz-ink)" : "var(--bviz-ink-muted)",
            opacity: a.enabled ? 1 : 0.45
          },
          children: a.label
        },
        a.language
      )) }),
      /* @__PURE__ */ c.jsx("div", { style: { borderTop: "1px solid var(--bviz-border)", marginTop: 4, paddingTop: 8, fontSize: 11, color: "var(--bviz-ink-muted)" }, children: i.createFromTemplate }),
      /* @__PURE__ */ c.jsxs(
        "button",
        {
          type: "button",
          style: l("http", !1),
          disabled: !0,
          onMouseEnter: () => s("http"),
          onMouseLeave: () => s(null),
          children: [
            /* @__PURE__ */ c.jsx("span", { children: i.httpDispatcher }),
            /* @__PURE__ */ c.jsx("span", { style: Qs, children: i.comingSoon })
          ]
        }
      ),
      /* @__PURE__ */ c.jsxs(
        "button",
        {
          type: "button",
          style: l("msg", !1),
          disabled: !0,
          onMouseEnter: () => s("msg"),
          onMouseLeave: () => s(null),
          children: [
            /* @__PURE__ */ c.jsx("span", { children: i.messageProcessor }),
            /* @__PURE__ */ c.jsx("span", { style: Qs, children: i.comingSoon })
          ]
        }
      )
    ] })
  ] });
}
const $1 = {
  ...xi,
  border: "1.5px dashed var(--bviz-accent)",
  minWidth: 320
}, R1 = {
  display: "flex",
  alignItems: "center",
  gap: 8,
  padding: "6px 8px",
  borderRadius: 8,
  background: "var(--bviz-surface-alt)",
  border: "1px solid var(--bviz-border)"
};
function Gu(e) {
  const { labels: t } = nn(), { node: n, methods: r, compact: i } = e;
  return /* @__PURE__ */ c.jsxs("div", { style: { ...$1, borderRadius: i ? "0 0 10px 10px" : 12, borderTop: i ? "none" : void 0 }, "data-node-id": n.id, children: [
    !i && /* @__PURE__ */ c.jsxs("div", { style: ls, children: [
      /* @__PURE__ */ c.jsx("span", { children: "service" }),
      /* @__PURE__ */ c.jsx("span", { style: { color: "var(--bviz-accent)", textTransform: "none" }, children: n.basePath }),
      /* @__PURE__ */ c.jsx("span", { style: { flex: 1 } }),
      n.qualifiers.map((o) => /* @__PURE__ */ c.jsx("span", { style: lh, children: o }, o))
    ] }),
    /* @__PURE__ */ c.jsx("div", { style: as, children: r.length === 0 ? /* @__PURE__ */ c.jsx("span", { style: { color: "var(--bviz-ink-muted)", fontStyle: "italic" }, children: t.noMethods }) : r.map((o) => /* @__PURE__ */ c.jsxs("div", { style: R1, children: [
      /* @__PURE__ */ c.jsx("strong", { style: { color: "var(--bviz-accent)" }, children: o.name }),
      /* @__PURE__ */ c.jsx("span", { style: { color: "var(--bviz-ink-muted)", fontSize: 11 }, children: o.signature.replace(/^function\s+/, "") })
    ] }, o.id)) })
  ] });
}
const _1 = {
  ...xi,
  minWidth: 200
};
function I1({ node: e, compact: t }) {
  return /* @__PURE__ */ c.jsxs("div", { style: { ..._1, borderRadius: t ? "0 0 10px 10px" : 12, borderTop: t ? "none" : void 0 }, "data-node-id": e.id, children: [
    !t && /* @__PURE__ */ c.jsxs("div", { style: ls, children: [
      /* @__PURE__ */ c.jsx("span", { children: "listener" }),
      e.name && /* @__PURE__ */ c.jsx("span", { style: { color: "var(--bviz-ink)", textTransform: "none" }, children: e.name })
    ] }),
    /* @__PURE__ */ c.jsxs("div", { style: as, children: [
      /* @__PURE__ */ c.jsxs("div", { style: { display: "flex", gap: 6, alignItems: "baseline" }, children: [
        /* @__PURE__ */ c.jsx("strong", { children: e.typeLabel }),
        e.bind && /* @__PURE__ */ c.jsx("span", { style: { color: "var(--bviz-ink-muted)" }, children: e.bind })
      ] }),
      e.configChips.length > 0 && /* @__PURE__ */ c.jsx("div", { style: { display: "flex", gap: 4, flexWrap: "wrap" }, children: e.configChips.map((n) => /* @__PURE__ */ c.jsx("span", { style: lh, children: n }, n)) })
    ] })
  ] });
}
const D1 = { ...xi, minWidth: 320 }, A1 = { ...xi, minWidth: 190, width: "100%" }, O1 = {
  ...ls,
  background: "linear-gradient(180deg, var(--bviz-surface) 0%, var(--bviz-surface-alt) 100%)"
}, Ys = {
  padding: "4px 8px",
  borderRadius: 6,
  background: "var(--bviz-surface)",
  border: "1px solid var(--bviz-border)",
  fontSize: 11,
  whiteSpace: "nowrap",
  overflow: "hidden",
  textOverflow: "ellipsis",
  maxWidth: 220
}, ah = {
  display: "flex",
  alignItems: "center",
  gap: 6,
  flexWrap: "wrap"
}, F1 = {
  ...ah,
  alignItems: "flex-start",
  flexDirection: "column",
  flexWrap: "nowrap"
}, W1 = { width: 14, height: 14, borderRadius: "50%", background: "#43a047", flex: "0 0 auto" }, B1 = { width: 14, height: 14, borderRadius: "50%", background: "#1e88e5", flex: "0 0 auto" }, Gs = { color: "var(--bviz-ink-muted)", fontFamily: "var(--bviz-mono)" }, zr = {
  width: 28,
  height: 24,
  borderRadius: 6,
  border: "1px solid var(--bviz-border)",
  background: "var(--bviz-surface-alt)",
  color: "var(--bviz-ink-muted)",
  display: "inline-flex",
  alignItems: "center",
  justifyContent: "center",
  fontSize: 11,
  fontWeight: 700
};
function H1(e) {
  switch (e) {
    case "rust":
      return { ...zr, background: "#f46623", color: "#fff", borderColor: "#d44010" };
    case "c":
      return { ...zr, background: "#4895ef", color: "#fff", borderColor: "#2277cc" };
    case "js":
      return { ...zr, background: "#f7df1e", color: "#222", borderColor: "#c9b200" };
    case "ts":
      return { ...zr, background: "#3178c6", color: "#fff", borderColor: "#1a5a9c" };
    default:
      return zr;
  }
}
const U1 = {
  width: 28,
  height: 24,
  borderRadius: 6,
  border: "1px solid var(--bviz-border)",
  background: "var(--bviz-surface)",
  color: "var(--bviz-accent)",
  display: "inline-flex",
  alignItems: "center",
  justifyContent: "center",
  cursor: "pointer",
  fontFamily: "var(--bviz-mono)",
  fontSize: 12,
  fontWeight: 700
}, V1 = {
  width: 20,
  height: 20,
  borderRadius: "50%",
  border: "1px solid var(--bviz-border)",
  background: "var(--bviz-surface)",
  color: "var(--bviz-ink-muted)",
  display: "inline-flex",
  alignItems: "center",
  justifyContent: "center",
  fontSize: 11,
  textTransform: "none"
};
function K1(e) {
  const { node: t, statements: n, compact: r, orientation: i = "ltr", onOpenNativeSource: o } = e, s = n.slice(0, 6), l = n.length - s.length, a = s.some((S) => S.kind === "return"), u = t.nativeLanguage ? Y1(t.nativeLanguage) : "N", p = q1(t.signature, t.name), h = t.external ? A1 : D1, m = i === "ttb", y = m ? "↓" : "→";
  return /* @__PURE__ */ c.jsxs("div", { style: { ...h, borderRadius: r ? "0 0 10px 10px" : 12, borderTop: r ? "none" : void 0 }, "data-node-id": t.id, children: [
    !r && /* @__PURE__ */ c.jsxs("div", { style: O1, children: [
      /* @__PURE__ */ c.jsx("span", { children: "𝒇" }),
      /* @__PURE__ */ c.jsx("span", { style: { color: "var(--bviz-accent)", textTransform: "none" }, children: t.name }),
      /* @__PURE__ */ c.jsx("span", { style: { flex: 1 } }),
      t.qualifiers.map((S) => {
        const C = Q1(S);
        return /* @__PURE__ */ c.jsx("span", { style: V1, title: C.title, children: C.icon }, S);
      })
    ] }),
    /* @__PURE__ */ c.jsxs("div", { style: as, children: [
      p && /* @__PURE__ */ c.jsx("div", { style: { color: "var(--bviz-ink-muted)", fontSize: 11, whiteSpace: "nowrap" }, children: p }),
      t.external ? /* @__PURE__ */ c.jsxs("div", { style: { display: "flex", alignItems: "center", gap: 8, flexWrap: "wrap" }, children: [
        /* @__PURE__ */ c.jsx("span", { style: H1(t.nativeLanguage), title: G1(t.nativeLanguage), children: u }),
        t.nativeSourcePath && /* @__PURE__ */ c.jsx(
          "button",
          {
            type: "button",
            className: "mv2-no-drag",
            style: { ...U1, cursor: o ? "pointer" : "not-allowed", opacity: o ? 1 : 0.45 },
            disabled: !o,
            onClick: () => o == null ? void 0 : o(t.nativeSourcePath),
            title: "Open Native Code",
            children: "</>"
          }
        )
      ] }) : /* @__PURE__ */ c.jsxs("div", { style: m ? F1 : ah, children: [
        /* @__PURE__ */ c.jsx("span", { style: W1, title: "Start" }),
        s.map((S, C) => /* @__PURE__ */ c.jsxs(b.Fragment, { children: [
          /* @__PURE__ */ c.jsx("span", { style: Gs, children: y }),
          /* @__PURE__ */ c.jsx("span", { style: Ys, title: S.text, children: S.text })
        ] }, C)),
        l > 0 && /* @__PURE__ */ c.jsxs(b.Fragment, { children: [
          /* @__PURE__ */ c.jsx("span", { style: Gs, children: y }),
          /* @__PURE__ */ c.jsxs("span", { style: { ...Ys, fontStyle: "italic", color: "var(--bviz-ink-muted)" }, children: [
            "+",
            l,
            " more"
          ] })
        ] }),
        /* @__PURE__ */ c.jsx("span", { style: Gs, children: y }),
        a ? /* @__PURE__ */ c.jsx("span", { style: { ...Ys, fontWeight: 700 }, children: "Return" }) : /* @__PURE__ */ c.jsx("span", { style: B1, title: "End" })
      ] })
    ] })
  ] });
}
function Q1(e) {
  switch (e) {
    case "public":
      return { icon: "🌐", title: "Public" };
    case "final":
      return { icon: "🔒", title: "Final" };
    case "isolated":
      return { icon: "🛡", title: "Isolated" };
    case "transactional":
      return { icon: "↔", title: "Transactional" };
    case "remote":
      return { icon: "⇄", title: "Remote" };
    case "resource":
      return { icon: "⌁", title: "Resource" };
    case "private":
      return { icon: "◌", title: "Private" };
    default:
      return { icon: "•", title: e };
  }
}
function Y1(e) {
  switch (e) {
    case "rust":
      return "Rs";
    case "c":
      return "C";
    case "js":
      return "JS";
    case "ts":
      return "TS";
    default:
      return "N";
  }
}
function G1(e) {
  switch (e) {
    case "rust":
      return "Rust";
    case "c":
      return "C";
    case "js":
      return "JavaScript";
    case "ts":
      return "TypeScript";
    default:
      return "Native";
  }
}
function q1(e, t) {
  const n = t.replace(/[.*+?^${}()|[\]\\]/g, "\\$&"), r = e.match(new RegExp(`^function\\s+${n}\\s*\\(([^)]*)\\)\\s*(?:returns\\s+(.+))?$`));
  if (!r) return e.replace(/^function\s+/, "").replace(new RegExp(`^${n}`), "").trim();
  const i = (r[1] ?? "").trim(), o = (r[2] ?? "").trim(), s = [`(${i})`];
  return o && o !== "()" && s.push(`→ ${o}`), s.join(" ");
}
const X1 = {
  ...xi,
  background: "linear-gradient(180deg, #fffdf3 0%, var(--bviz-surface-alt) 100%)",
  minWidth: 240,
  maxWidth: 320
};
function Z1({ node: e, compact: t }) {
  const { labels: n } = nn(), r = e.markdown.replace(/^#.+$/m, "").trim().slice(0, 160) + (e.markdown.length > 160 ? "…" : "");
  return /* @__PURE__ */ c.jsxs("div", { style: { ...X1, borderRadius: t ? "0 0 10px 10px" : 12, borderTop: t ? "none" : void 0 }, "data-node-id": e.id, children: [
    !t && /* @__PURE__ */ c.jsxs("div", { style: ls, children: [
      /* @__PURE__ */ c.jsx("span", { children: "doc" }),
      /* @__PURE__ */ c.jsx("span", { style: { color: "var(--bviz-ink)", textTransform: "none" }, children: e.path.replace(/^.*\//, "") })
    ] }),
    /* @__PURE__ */ c.jsxs("div", { style: as, children: [
      /* @__PURE__ */ c.jsx("strong", { children: e.title }),
      /* @__PURE__ */ c.jsx("div", { style: { fontSize: 11, color: "var(--bviz-ink-muted)", whiteSpace: "pre-wrap", fontFamily: "system-ui, sans-serif", lineHeight: 1.5 }, children: r || /* @__PURE__ */ c.jsx("span", { style: { fontStyle: "italic" }, children: n.emptyDocument }) })
    ] })
  ] });
}
const J1 = {
  ...fi,
  labels: {
    ...fi.labels,
    // ── DraggableNode ──────────────────────────────────────────────────
    collapse: "折りたたむ",
    expand: "展開する",
    hideNode: "ノードを非表示",
    permanentlyShow: "常に表示する",
    editComingSoon: "編集（近日公開）",
    removeFromCanvas: "キャンバスから削除",
    peekingIndicator: "● 非表示",
    removeTitle: "キャンバスから削除しますか？",
    removeMessage: (e) => `「${e}」を非表示にします。ソースコードは削除されません。

「移動先」メニューから後で復元できます。`,
    removeConfirm: "削除",
    // ── Navigator ─────────────────────────────────────────────────────
    goTo: "移動先",
    navigateToNode: "ノードへ移動",
    // ── CreditsButton ─────────────────────────────────────────────────
    aboutCredits: "クレジット情報",
    // ── Shared dialog buttons ─────────────────────────────────────────
    cancel: "キャンセル",
    add: "追加",
    // ── Node cards ────────────────────────────────────────────────────
    noMethods: "メソッドなし",
    emptyDocument: "（空のドキュメント）",
    // ── Toolbar ───────────────────────────────────────────────────────
    zoomOut: "縮小",
    zoomIn: "拡大",
    fitToScreen: "画面に合わせる",
    resetZoom: "ズームをリセット（100%）"
  },
  whatsNext: {
    header: "次のステップ",
    headerEmoji: "💡",
    subtitle: "プロジェクトを拡張する方法を選んでください：",
    addBusinessLogic: "⚙️ ロジック関数を作成",
    addBusinessLogicTooltip: "関数にビジネスロジックを記述します",
    addDurableWorkflow: "🔄 永続ワークフローを追加",
    startDocumenting: "📄 ドキュメントを作成",
    createFromTemplate: "テンプレートから作成",
    httpDispatcher: "🌐 HTTPディスパッチャー",
    messageProcessor: "📬 メッセージプロセッサー",
    comingSoon: "近日公開"
  },
  addDialog: {
    serviceTitle: "HTTPサービスを追加",
    serviceLabel: "サービスのベースパス（先頭の / は不要）",
    serviceDefault: "hello",
    servicePlaceholder: "例: hello",
    workflowTitle: "ロジック関数を作成",
    workflowLabel: "この関数が何をするか短く説明してください",
    workflowLabelExample: "例: 注文処理、ユーザー検証",
    workflowDefault: "myFunction",
    workflowPlaceholder: "注文を処理する",
    workflowNamingHelp: "短く説明的な名前にしてください。スペース区切りの小文字単語を使うとキャメルケースに自動変換されます。略語は避けてください。末尾に数字は使えます（例：「ステップ2」）。特殊文字は除去されます。",
    workflowNamingHelpTitle: "命名のベストプラクティス",
    docTitle: "ドキュメントを追加",
    docLabel: "ドキュメントのタイトル",
    docDefault: "README",
    docPlaceholder: "例: はじめに"
  }
}, ch = b.createContext(null);
function e0() {
  const e = b.useContext(ch);
  if (!e) throw new Error("useBVizThemeControl must be used inside BVizThemeProvider");
  return e;
}
function t0({
  children: e,
  initialTheme: t = fi
}) {
  const [n, r] = b.useState(t);
  return /* @__PURE__ */ c.jsx(ch.Provider, { value: { theme: n, setTheme: r }, children: /* @__PURE__ */ c.jsx(sh.Provider, { value: n, children: e }) });
}
const n0 = [
  { code: "en", label: "English", theme: fi },
  { code: "ja", label: "日本語", theme: J1 }
], r0 = {
  fontSize: 11,
  padding: "2px 4px",
  borderRadius: "var(--bviz-radius-sm, 6px)",
  border: "1px solid var(--bviz-border)",
  background: "var(--bviz-surface)",
  color: "var(--bviz-ink-muted)",
  cursor: "pointer",
  fontFamily: "system-ui, sans-serif",
  outline: "none"
};
function i0({
  extraLocales: e = [],
  style: t
}) {
  var l;
  const { theme: n, setTheme: r } = e0(), i = [...n0, ...e], o = ((l = i.find((a) => a.theme === n)) == null ? void 0 : l.code) ?? i[0].code, s = (a) => {
    const u = i.find((p) => p.code === a.target.value);
    u && r(u.theme);
  };
  return /* @__PURE__ */ c.jsx(
    "select",
    {
      value: o,
      onChange: s,
      style: { ...r0, ...t },
      title: "Language / 言語",
      "aria-label": "Language selector",
      children: i.map((a) => /* @__PURE__ */ c.jsx("option", { value: a.code, children: a.label }, a.code))
    }
  );
}
x1();
const qu = {
  position: "relative",
  flex: 1,
  minHeight: 480,
  // Light dot-grid background so users can align nodes visually.
  backgroundColor: "var(--bviz-surface)",
  backgroundImage: "radial-gradient(circle, var(--bviz-border, rgba(0,0,0,0.12)) 1.5px, transparent 1.5px)",
  backgroundSize: "24px 24px",
  borderRadius: 8,
  border: "1px solid var(--bviz-border)",
  overflow: "hidden"
}, o0 = {
  display: "flex",
  flexWrap: "wrap",
  gap: 20,
  alignItems: "flex-start"
}, s0 = {
  display: "flex",
  alignItems: "flex-start",
  gap: 0
}, l0 = {
  display: "flex",
  alignItems: "center",
  alignSelf: "stretch",
  padding: "0 2px",
  flexShrink: 0
}, a0 = { display: "flex", alignItems: "center", gap: 0 }, c0 = { width: 24, height: 2, background: "var(--bviz-border)" }, u0 = {
  width: 0,
  height: 0,
  borderTop: "5px solid transparent",
  borderBottom: "5px solid transparent",
  borderLeft: "7px solid var(--bviz-border)"
}, d0 = {
  display: "flex",
  alignItems: "center",
  gap: 6,
  padding: "4px 10px",
  borderBottom: "1px solid var(--bviz-border)",
  background: "var(--bviz-surface)"
}, Yi = {
  padding: "3px 6px",
  fontSize: 11,
  borderRadius: 5,
  border: "1px solid var(--bviz-border)",
  background: "transparent",
  color: "var(--bviz-ink-muted)",
  cursor: "pointer",
  fontFamily: "inherit",
  display: "flex",
  alignItems: "center",
  lineHeight: 1
}, uh = 340, f0 = 64, Xu = 25, p0 = 105, h0 = 39, Zu = 12, m0 = 14, Ju = 6, ed = 8, g0 = 16, v0 = 7.2, y0 = 220, Jl = 116, ea = 190, x0 = 118, b0 = 10;
function jr(e) {
  const t = e % 3, n = Math.floor(e / 3);
  return { x: 24 + t * uh, y: 24 + n * 240 };
}
function td(e, t) {
  const n = Math.hypot(t.x - e.x, t.y - e.y), r = Math.max(72, Math.min(x0, n * 0.36)), i = e.x + e.dx * r, o = e.y + e.dy * r, s = t.x + t.dx * r, l = t.y + t.dy * r;
  return `M ${e.x} ${e.y} C ${i} ${o}, ${s} ${l}, ${t.x} ${t.y}`;
}
function w0(e, t, n) {
  return [
    { ...e, x: e.x + n },
    { ...t, x: t.x + n }
  ];
}
function qs(e, t) {
  return e.get(t) ?? "ltr";
}
function k0(e, t, n, r, i) {
  var u, p;
  const o = Math.max(0, Math.min(n ?? 0, Math.max(0, t.length - 1)));
  let s = e.x + Zu + m0 + Ju * 2 + ed;
  for (let h = 0; h < o; h++)
    s += nd(((u = t[h]) == null ? void 0 : u.text) ?? "") + ed + Ju * 2;
  const l = nd(((p = t[o]) == null ? void 0 : p.text) ?? "");
  if (i === "ttb") {
    const h = r.x >= e.x;
    return {
      x: e.x + Zu + (h ? l : 0),
      y: e.y + p0 + o * h0 + Xu / 2,
      dx: h ? 1 : -1,
      dy: 0
    };
  }
  const a = r.y >= e.y;
  return {
    x: s + l / 2,
    y: e.y + f0 + (a ? Xu : 0),
    dx: 0,
    dy: a ? 1 : -1
  };
}
function S0(e, t, n) {
  return n === "ttb" ? {
    x: e.x + ea / 2,
    y: e.y,
    dx: 0,
    dy: -1
  } : {
    x: e.x,
    y: e.y + Jl / 2,
    dx: -1,
    dy: 0
  };
}
function C0(e, t) {
  return t === "ttb" ? {
    x: e.x + ea / 2,
    y: e.y + Jl,
    dx: 0,
    dy: 1
  } : {
    x: e.x + ea,
    y: e.y + Jl / 2,
    dx: 1,
    dy: 0
  };
}
function nd(e) {
  return Math.min(y0, Math.max(34, e.length * v0 + g0));
}
function E0(e) {
  return e.name === "main" ? `▶️ 𝒇 ${e.name}` : `𝒇 ${e.name}`;
}
function z0({
  files: e,
  onFilesChange: t,
  nodeLayouts: n = [],
  onLayoutChange: r,
  initialZoom: i = 1,
  onZoomChange: o,
  showLanguageSelector: s = !0,
  nativeBindingHost: l
}) {
  return /* @__PURE__ */ c.jsx(t0, { children: /* @__PURE__ */ c.jsx(
    j0,
    {
      files: e,
      onFilesChange: t,
      nodeLayouts: n,
      onLayoutChange: r,
      initialZoom: i,
      onZoomChange: o,
      showLanguageSelector: s,
      nativeBindingHost: l
    }
  ) });
}
function rd({
  capabilities: e,
  destinationFiles: t,
  onConfirm: n,
  onCancel: r
}) {
  const i = e.find((d) => d.enabled), [o, s] = b.useState((i == null ? void 0 : i.language) ?? "js"), [l, a] = b.useState("nativeFunction"), [u, p] = b.useState("int n"), [h, m] = b.useState("int"), [y, S] = b.useState(t[0] ?? "main.bal"), C = e.find((d) => d.language === o), N = !!(C != null && C.enabled) && /^[A-Za-z_][A-Za-z0-9_]*$/.test(l.trim());
  return /* @__PURE__ */ c.jsx(
    "div",
    {
      style: { position: "fixed", inset: 0, background: "rgba(0,0,0,0.38)", zIndex: 1e3, display: "flex", alignItems: "center", justifyContent: "center" },
      onMouseDown: (d) => {
        d.target === d.currentTarget && r();
      },
      children: /* @__PURE__ */ c.jsxs("div", { style: { width: 420, maxWidth: "92vw", background: "var(--bviz-surface)", color: "var(--bviz-ink)", border: "1px solid var(--bviz-border)", borderRadius: 10, padding: 18, boxShadow: "0 12px 40px rgba(0,0,0,0.24)", fontFamily: "system-ui, sans-serif", display: "flex", flexDirection: "column", gap: 12 }, children: [
        /* @__PURE__ */ c.jsx("div", { style: { fontWeight: 700, fontSize: 15 }, children: "Add Native Binding" }),
        /* @__PURE__ */ c.jsx("label", { style: Nr, children: "Language" }),
        /* @__PURE__ */ c.jsx("div", { style: { display: "grid", gridTemplateColumns: "repeat(4, 1fr)", gap: 6 }, children: e.map((d) => /* @__PURE__ */ c.jsx(
          "button",
          {
            type: "button",
            style: {
              padding: "8px 6px",
              borderRadius: 7,
              border: d.language === o ? "1.5px solid var(--bviz-accent)" : "1px solid var(--bviz-border)",
              background: d.language === o ? "var(--bviz-surface-alt)" : "var(--bviz-surface)",
              color: d.enabled ? "var(--bviz-ink)" : "var(--bviz-ink-muted)",
              opacity: d.enabled ? 1 : 0.45,
              cursor: d.enabled ? "pointer" : "not-allowed",
              fontWeight: 700
            },
            disabled: !d.enabled,
            title: d.enabled ? d.label : d.reason,
            onClick: () => s(d.language),
            children: d.label
          },
          d.language
        )) }),
        /* @__PURE__ */ c.jsx("label", { style: Nr, children: "Function name" }),
        /* @__PURE__ */ c.jsx("input", { style: Gi, value: l, onChange: (d) => a(d.target.value) }),
        /* @__PURE__ */ c.jsx("label", { style: Nr, children: "Parameters" }),
        /* @__PURE__ */ c.jsx("input", { style: Gi, value: u, onChange: (d) => p(d.target.value), placeholder: "int n" }),
        /* @__PURE__ */ c.jsx("label", { style: Nr, children: "Return type" }),
        /* @__PURE__ */ c.jsx("input", { style: Gi, value: h, onChange: (d) => m(d.target.value), placeholder: "int or ()" }),
        /* @__PURE__ */ c.jsx("label", { style: Nr, children: "Ballerina file" }),
        /* @__PURE__ */ c.jsx("select", { style: Gi, value: y, onChange: (d) => S(d.target.value), children: t.map((d) => /* @__PURE__ */ c.jsx("option", { value: d, children: d }, d)) }),
        C && !C.enabled && /* @__PURE__ */ c.jsx("div", { style: { fontSize: 12, color: "var(--bviz-ink-muted)" }, children: C.reason }),
        /* @__PURE__ */ c.jsxs("div", { style: { display: "flex", justifyContent: "flex-end", gap: 8, marginTop: 4 }, children: [
          /* @__PURE__ */ c.jsx("button", { type: "button", style: id, onClick: r, children: "Cancel" }),
          /* @__PURE__ */ c.jsx(
            "button",
            {
              type: "button",
              style: { ...id, background: N ? "var(--bviz-accent)" : "var(--bviz-surface-alt)", color: N ? "#fff" : "var(--bviz-ink-muted)" },
              disabled: !N,
              onClick: () => n({ language: o, functionName: l.trim(), params: u.trim(), returnType: h.trim(), targetFile: y }),
              children: "Create"
            }
          )
        ] })
      ] })
    }
  );
}
const Nr = {
  fontSize: 11,
  fontWeight: 700,
  color: "var(--bviz-ink-muted)"
}, Gi = {
  width: "100%",
  boxSizing: "border-box",
  border: "1px solid var(--bviz-border)",
  borderRadius: 7,
  padding: "8px 10px",
  fontSize: 13,
  color: "var(--bviz-ink)",
  background: "var(--bviz-surface)",
  fontFamily: "var(--bviz-mono)"
}, id = {
  border: "1px solid var(--bviz-border)",
  borderRadius: 7,
  padding: "7px 14px",
  background: "var(--bviz-surface)",
  color: "var(--bviz-ink)",
  cursor: "pointer",
  fontWeight: 700
};
function j0({
  files: e,
  onFilesChange: t,
  nodeLayouts: n = [],
  onLayoutChange: r,
  initialZoom: i = 1,
  onZoomChange: o,
  showLanguageSelector: s,
  nativeBindingHost: l
}) {
  const { icons: a, labels: u } = nn(), [p, h] = b.useState(i), m = b.useRef(i);
  m.current !== i && (m.current = i, h(i));
  const y = b.useCallback((g) => {
    const L = Math.min(3, Math.max(0.2, parseFloat(g.toFixed(2))));
    h(L), o == null || o(L);
  }, [o]), S = () => y(p + 0.1), C = () => y(p - 0.1), [N, d] = b.useState(!1), f = b.useRef(null);
  b.useEffect(() => {
    if (!N) return;
    const g = (L) => {
      f.current && !f.current.contains(L.target) && d(!1);
    };
    return document.addEventListener("mousedown", g), () => document.removeEventListener("mousedown", g);
  }, [N]);
  const v = [0.5, 0.75, 1, 1.25, 1.5, 2], k = b.useRef(null), [E, x] = b.useState(!1), z = b.useCallback((g) => {
    var Q, X;
    const L = g.target;
    if ((Q = L.closest) != null && Q.call(L, ".mv2-no-drag") || (X = L.closest) != null && X.call(L, "button")) return;
    const O = on.current;
    O && (O.setPointerCapture(g.pointerId), k.current = { startX: g.clientX, startY: g.clientY, origScrollX: O.scrollLeft, origScrollY: O.scrollTop }, x(!0), g.preventDefault());
  }, []), j = b.useCallback((g) => {
    if (!k.current) return;
    const L = on.current;
    L && (L.scrollLeft = k.current.origScrollX - (g.clientX - k.current.startX), L.scrollTop = k.current.origScrollY - (g.clientY - k.current.startY));
  }, []), P = b.useCallback(() => {
    k.current = null, x(!1);
  }, []), M = b.useCallback((g) => {
    if (!g.ctrlKey && !g.metaKey) return;
    g.preventDefault();
    const L = g.deltaY > 0 ? -0.1 : 0.1;
    h((O) => {
      const Q = Math.min(3, Math.max(0.2, parseFloat((O + L).toFixed(2))));
      return o == null || o(Q), Q;
    });
  }, [o]), D = b.useMemo(() => Vy(e), [e]), U = b.useRef(e);
  U.current = e;
  const W = b.useMemo(() => {
    if (l) return l;
    if (t)
      return vy(
        () => U.current,
        t,
        () => {
        },
        "web"
      );
  }, [l, t]), V = D.nodes.filter((g) => g.kind === "service"), I = D.nodes.filter((g) => g.kind === "listener"), A = D.nodes.filter((g) => g.kind === "function"), B = D.nodes.filter((g) => g.kind === "doc"), w = b.useMemo(() => {
    const g = /* @__PURE__ */ new Map();
    for (const L of A) {
      if (!L.ownerService) continue;
      const O = g.get(L.ownerService) ?? [];
      O.push(L), g.set(L.ownerService, O);
    }
    return g;
  }, [A]), T = A.filter((g) => !g.ownerService), R = b.useMemo(() => {
    const g = /* @__PURE__ */ new Map();
    for (const L of A) g.set(L.id, di(L.body));
    return g;
  }, [A]), $ = b.useMemo(() => {
    const g = /* @__PURE__ */ new Map();
    for (const L of V)
      for (const O of L.attached)
        if (O.source === "named" && O.name) {
          const Q = I.find((X) => X.name === O.name);
          if (Q) {
            const X = g.get(Q.id) ?? [];
            X.push(L), g.set(Q.id, X);
          }
        }
    return g;
  }, [V, I]), F = b.useMemo(() => {
    const g = /* @__PURE__ */ new Set();
    for (const L of $.values()) for (const O of L) g.add(O.id);
    return g;
  }, [$]), K = V.filter((g) => !F.has(g.id)), G = e.find((g) => /^readme\.md$/i.test(g.path.replace(/^.*\//, ""))), ae = e.find((g) => /^ballerina\.toml$/i.test(g.path.replace(/^.*\//, ""))), Je = G ? B.filter((g) => g.path !== G.path) : B, zn = V.length === 0 && I.length === 0 && A.length === 0 && B.length === 0, Me = b.useRef(new Set(n.filter((g) => g.collapsed).map((g) => g.id))), ve = b.useRef(new Set(n.filter((g) => g.hidden).map((g) => g.id))), hr = b.useRef(new Map(n.filter((g) => g.orientation).map((g) => [g.id, g.orientation]))), [Mh, wi] = b.useState(0), lc = n.map((g) => `${g.id}:${g.collapsed ?? 0}:${g.hidden ?? 0}:${g.orientation ?? ""}`).join("|"), ac = b.useRef("");
  ac.current !== lc && (ac.current = lc, Me.current = new Set(n.filter((g) => g.collapsed).map((g) => g.id)), ve.current = new Set(n.filter((g) => g.hidden).map((g) => g.id)), hr.current = new Map(n.filter((g) => g.orientation).map((g) => [g.id, g.orientation])));
  const [Lt, ki] = b.useState(null), rn = b.useRef(null), cc = b.useCallback((g) => {
    rn.current && clearTimeout(rn.current), ki(g), rn.current = setTimeout(() => {
      ki(null), rn.current = null;
    }, 5e3);
  }, []), on = b.useRef(null), Pt = b.useMemo(() => {
    const g = [];
    ae && g.push("project:Ballerina.toml");
    for (const L of I) g.push(L.id);
    for (const L of K) g.push(L.id);
    for (const L of T) g.push(L.id);
    for (const L of B) g.push(L.id);
    return g.push("meta:whats-next"), g;
  }, [ae, I, K, T, B]), Ke = b.useMemo(() => {
    const g = new Map(n.map((O) => [O.id, { x: O.x, y: O.y }])), L = /* @__PURE__ */ new Map();
    return Pt.forEach((O, Q) => {
      L.set(O, g.get(O) ?? jr(Q));
    }), L;
  }, [Pt, n]), [us, uc] = b.useState(/* @__PURE__ */ new Map()), ds = b.useMemo(() => {
    if (us.size === 0) return Ke;
    const g = new Map(Ke);
    for (const [L, O] of us) g.set(L, O);
    return g;
  }, [Ke, us]), lt = b.useCallback((g, L, O) => {
    if (!r) return;
    const Q = O ?? Ke, X = Pt.map((ne, Te) => {
      const Ie = Q.get(ne) ?? jr(Te);
      return {
        id: ne,
        x: Ie.x,
        y: Ie.y,
        collapsed: g.has(ne) || void 0,
        hidden: L.has(ne) || void 0,
        orientation: hr.current.get(ne)
      };
    });
    r(X);
  }, [r, Pt, Ke]), Th = b.useCallback((g, L, O) => {
    uc((X) => {
      if (!X.has(g)) return X;
      const ne = new Map(X);
      return ne.delete(g), ne;
    });
    const Q = new Map(Ke);
    Q.set(g, { x: L, y: O }), lt(Me.current, ve.current, Q);
  }, [lt, Ke]), Lh = b.useCallback((g, L, O) => {
    uc((Q) => {
      const X = Q.get(g);
      if (X && X.x === L && X.y === O) return Q;
      const ne = new Map(Q);
      return ne.set(g, { x: L, y: O }), ne;
    });
  }, []), Ph = b.useCallback((g, L) => {
    const O = new Set(Me.current);
    L ? O.add(g) : O.delete(g), Me.current = O, wi((Q) => Q + 1), lt(O, ve.current);
  }, [lt]), $h = b.useCallback((g) => {
    const L = new Set(ve.current);
    L.add(g), ve.current = L, wi((O) => O + 1), ki((O) => O === g ? null : O), lt(Me.current, L);
  }, [lt]), Rh = b.useCallback((g) => {
    const L = new Set(ve.current);
    L.delete(g), ve.current = L, wi((O) => O + 1), ki(null), rn.current && (clearTimeout(rn.current), rn.current = null), lt(Me.current, L);
  }, [lt]), _h = b.useCallback((g, L) => {
    const O = new Map(hr.current);
    L === "ltr" ? O.delete(g) : O.set(g, L), hr.current = O, wi((Q) => Q + 1), lt(Me.current, ve.current);
  }, [lt]), dc = b.useCallback((g) => {
    const L = Ke.get(g);
    !L || !on.current || on.current.scrollTo({ left: Math.max(0, L.x * p - 80), top: Math.max(0, L.y * p - 80), behavior: "smooth" });
  }, [Ke, p]), Ih = b.useCallback(() => {
    if (!on.current || Ke.size === 0) return;
    const g = Pt.filter((De) => !ve.current.has(De));
    if (g.length === 0) return;
    const L = g.map((De, Fh) => Ke.get(De) ?? jr(Fh)), O = Math.min(...L.map((De) => De.x)), Q = Math.min(...L.map((De) => De.y)), X = Math.max(...L.map((De) => De.x + 320)), ne = Math.max(...L.map((De) => De.y + 220)), Te = on.current, Ie = Te.clientWidth - 32, ie = Te.clientHeight - 36 - 32, gs = Math.min(3, Math.max(0.2, Math.min(Ie / (X - O), ie / (ne - Q)))), jn = parseFloat(gs.toFixed(2));
    h(jn), o == null || o(jn), setTimeout(() => {
      Te.scrollTo({ left: Math.max(0, O * jn - 16), top: Math.max(0, Q * jn - 16), behavior: "smooth" });
    }, 50);
  }, [Ke, Pt, o]), Dh = b.useCallback((g, L) => {
    L && cc(g), dc(g);
  }, [cc, dc]), Ah = b.useMemo(() => {
    const g = [], L = an("project-toml");
    ae && g.push({ id: "project:Ballerina.toml", label: (L == null ? void 0 : L.navLabel(ae)) ?? "⚙️ Project Configuration", category: (L == null ? void 0 : L.navCategory) ?? "Project", hidden: ve.current.has("project:Ballerina.toml") });
    const O = an("listener");
    for (const ie of I) g.push({ id: ie.id, label: (O == null ? void 0 : O.navLabel(ie)) ?? `🔊 ${ie.name ?? "listener"}`, category: (O == null ? void 0 : O.navCategory) ?? "Listeners", hidden: ve.current.has(ie.id) });
    const Q = an("service");
    for (const ie of K) g.push({ id: ie.id, label: (Q == null ? void 0 : Q.navLabel(ie)) ?? `🔌 /${ie.basePath}`, category: (Q == null ? void 0 : Q.navCategory) ?? "Services", hidden: ve.current.has(ie.id) });
    const X = an("function");
    for (const ie of T) g.push({ id: ie.id, label: (X == null ? void 0 : X.navLabel(ie)) ?? `⚙️ ${ie.name}`, category: (X == null ? void 0 : X.navCategory) ?? "Business Logic", hidden: ve.current.has(ie.id) });
    const ne = an("doc");
    for (const ie of Je) g.push({ id: ie.id, label: (ne == null ? void 0 : ne.navLabel(ie)) ?? `📄 ${ie.title}`, category: (ne == null ? void 0 : ne.navCategory) ?? "Docs", hidden: ve.current.has(ie.id) });
    const Te = an("readme");
    G && g.push({ id: `doc:${G.path}`, label: (Te == null ? void 0 : Te.navLabel(G)) ?? `📖 ${G.path.replace(/^.*\//, "")}`, category: (Te == null ? void 0 : Te.navCategory) ?? "Docs", hidden: ve.current.has(`doc:${G.path}`) });
    const Ie = an("whats-next");
    return g.push({ id: "meta:whats-next", label: (Ie == null ? void 0 : Ie.navLabel(null)) ?? "💡 Whats Next", category: (Ie == null ? void 0 : Ie.navCategory) ?? "Meta", hidden: ve.current.has("meta:whats-next") }), g;
  }, [ae, I, K, T, Je, G, Mh]), [at, fs] = b.useState(null), [fc, mr] = b.useState(!1), Si = b.useMemo(
    () => (W == null ? void 0 : W.getNativeBindingCapabilities()) ?? [],
    [W]
  ), Oh = (g, L) => {
    !t || !(at != null && at.desc.addWizard) || (t(at.desc.addWizard.stubGenerator(e, g, L)), fs(null));
  }, pc = b.useMemo(
    () => m1().filter((g) => g.addWizard).map((g) => ({
      kind: g.kind,
      buttonLabel: g.addWizard.buttonLabel,
      buttonTooltip: g.addWizard.buttonTooltip,
      onAdd: t ? () => fs({ desc: g }) : void 0
    })),
    // Registry is stable at runtime — only re-build when onFilesChange identity changes.
    // eslint-disable-next-line react-hooks/exhaustive-deps
    [t]
  ), ue = at == null ? void 0 : at.desc.addWizard, hc = b.useMemo(() => {
    if (!(ue != null && ue.showDestination)) return [];
    const g = e.filter((O) => /\.bal$/i.test(O.path)).map((O) => O.path), L = "function.bal";
    return g.includes(L) ? [L, ...g.filter((O) => O !== L)] : [L, ...g];
  }, [ue == null ? void 0 : ue.showDestination, e]), mc = b.useMemo(() => {
    const g = e.filter((O) => /\.bal$/i.test(O.path)).map((O) => O.path), L = g.includes("functions.bal") ? "functions.bal" : g.includes("main.bal") ? "main.bal" : g[0];
    return L ? [L, ...g.filter((O) => O !== L)] : ["main.bal"];
  }, [e]), gc = b.useCallback(async (g) => {
    if (!W) return;
    const L = await W.createNativeBinding(g);
    mr(!1), W.openNativeBindingSource(L.nativeSourcePath);
  }, [W]), Ci = ue ? {
    title: ue.dialogTitle,
    label: ue.inputLabel,
    labelExample: ue.inputMode === "describe" && ue.placeholder ? `e.g. ${ue.placeholder}` : void 0,
    defaultValue: ue.computeDefault && ue.computeDefault(e) || ue.defaultValue,
    placeholder: ue.placeholder,
    inputMode: ue.inputMode,
    existingNames: (at == null ? void 0 : at.desc.kind) === "function" ? w1(e) : [],
    namingHelp: ue.inputMode === "describe" ? `Keep it short and descriptive. Use lowercase words separated by spaces — they'll become camelCase automatically. Avoid abbreviations. Numbers are OK at the end (e.g. "step 2"). Special characters will be escaped.` : void 0,
    namingHelpTitle: ue.inputMode === "describe" ? "Naming best practices" : void 0,
    destinationFiles: hc,
    defaultDestination: hc[0],
    destinationHelp: ue.showDestination ? "Select the file to which this function will be added. By default, it will be added to function.bal. If you want to organize your code, you can do so from the Source View." : void 0,
    onConfirm: Oh,
    onCancel: () => fs(null)
  } : null, sn = { onDragEnd: Th, onDrag: Lh, onCollapse: Ph, onOrientationChange: _h, onHide: $h, onShow: Rh };
  if (zn)
    return /* @__PURE__ */ c.jsxs("div", { style: { ...qu, position: "relative" }, children: [
      /* @__PURE__ */ c.jsxs("div", { style: { ...o0, justifyContent: "center", paddingTop: 16, padding: 24 }, children: [
        ae && /* @__PURE__ */ c.jsx(Ku, { file: ae }),
        G && /* @__PURE__ */ c.jsx(Qu, { file: G }),
        /* @__PURE__ */ c.jsx(
          Yu,
          {
            wizards: pc,
            nativeCapabilities: Si,
            onAddNativeBinding: W ? () => mr(!0) : void 0
          }
        )
      ] }),
      /* @__PURE__ */ c.jsx(Vu, {}),
      Ci && /* @__PURE__ */ c.jsx(Uu, { ...Ci }),
      fc && W && /* @__PURE__ */ c.jsx(
        rd,
        {
          capabilities: Si,
          destinationFiles: mc,
          onConfirm: gc,
          onCancel: () => mr(!1)
        }
      )
    ] });
  const ps = Math.max(
    ...Pt.map((g, L) => (ds.get(g) ?? jr(L)).y + 240),
    700
  ), hs = Math.max(
    ...Pt.map((g, L) => (ds.get(g) ?? jr(L)).x + uh),
    1e3
  ), xt = (g) => ds.get(g) ?? { x: 0, y: 0 }, bt = (g) => !ve.current.has(g) || Lt === g, ms = hr.current, vc = new Map(A.map((g) => [g.id, g.ownerService ?? g.id])), yc = D.edges.filter((g) => g.kind === "call").map((g) => ({
    id: `${g.from}->${g.to}`,
    fromFunction: g.from,
    statementIndex: g.statementIndex,
    from: vc.get(g.from),
    to: vc.get(g.to)
  })).filter(
    (g) => !!(g.from && g.to && g.from !== g.to && bt(g.from) && bt(g.to))
  );
  return /* @__PURE__ */ c.jsxs("div", { style: { ...qu, padding: 0, overflow: "hidden", display: "flex", flexDirection: "column" }, children: [
    /* @__PURE__ */ c.jsxs("div", { style: d0, children: [
      /* @__PURE__ */ c.jsx(N1, { items: Ah, onNavigate: Dh }),
      /* @__PURE__ */ c.jsx("div", { style: { flex: 1 } }),
      /* @__PURE__ */ c.jsx("button", { type: "button", style: Yi, onClick: C, title: u.zoomOut, children: a.zoomOut }),
      /* @__PURE__ */ c.jsxs("div", { ref: f, style: { position: "relative" }, children: [
        /* @__PURE__ */ c.jsxs(
          "button",
          {
            type: "button",
            style: { ...Yi, minWidth: 44, textAlign: "center", fontVariantNumeric: "tabular-nums", cursor: "pointer" },
            onClick: () => d((g) => !g),
            title: "Choose zoom level",
            children: [
              Math.round(p * 100),
              "%"
            ]
          }
        ),
        N && /* @__PURE__ */ c.jsx("div", { style: {
          position: "absolute",
          top: "100%",
          right: 0,
          zIndex: 300,
          background: "var(--bviz-surface)",
          border: "1px solid var(--bviz-border)",
          borderRadius: 8,
          boxShadow: "0 4px 16px rgba(0,0,0,0.12)",
          padding: "4px 0",
          minWidth: 90,
          fontSize: 12,
          fontFamily: "system-ui, sans-serif"
        }, children: v.map((g) => /* @__PURE__ */ c.jsxs(
          "button",
          {
            type: "button",
            style: { display: "block", width: "100%", padding: "5px 14px", background: p === g ? "var(--bviz-surface-alt)" : "transparent", border: "none", textAlign: "left", cursor: "pointer", color: "var(--bviz-ink)", fontFamily: "inherit", fontSize: 12, fontWeight: p === g ? 700 : 400 },
            onClick: () => {
              y(g), d(!1);
            },
            children: [
              Math.round(g * 100),
              "%",
              g === 1 ? " (100%)" : ""
            ]
          },
          g
        )) })
      ] }),
      /* @__PURE__ */ c.jsx("button", { type: "button", style: Yi, onClick: S, title: u.zoomIn, children: a.zoomIn }),
      /* @__PURE__ */ c.jsx("button", { type: "button", style: Yi, onClick: Ih, title: u.fitToScreen, children: a.fitToScreen }),
      s && /* @__PURE__ */ c.jsx(i0, { style: { marginLeft: 8 } })
    ] }),
    /* @__PURE__ */ c.jsx(
      "div",
      {
        ref: on,
        style: { flex: 1, overflow: "auto", position: "relative", padding: 24, cursor: E ? "grabbing" : "grab" },
        onPointerDown: z,
        onPointerMove: j,
        onPointerUp: P,
        onPointerCancel: P,
        onWheel: M,
        children: /* @__PURE__ */ c.jsxs("div", { style: {
          position: "relative",
          minHeight: ps * p,
          minWidth: hs * p,
          transform: `scale(${p})`,
          transformOrigin: "top left"
        }, children: [
          ae && bt("project:Ballerina.toml") && (() => {
            const g = "project:Ballerina.toml", L = xt(g);
            return /* @__PURE__ */ c.jsx(
              cn,
              {
                nodeId: g,
                x: L.x,
                y: L.y,
                label: "⚙️ Project Configuration",
                initialCollapsed: Me.current.has(g),
                isPeeking: Lt === g,
                canDelete: !1,
                accentColor: "#1976d2",
                ...sn,
                children: /* @__PURE__ */ c.jsx(Ku, { file: ae, compact: !0 })
              },
              g
            );
          })(),
          I.map((g) => {
            if (!bt(g.id)) return null;
            const L = xt(g.id), O = $.get(g.id) ?? [];
            return /* @__PURE__ */ c.jsx(
              cn,
              {
                nodeId: g.id,
                x: L.x,
                y: L.y,
                label: `🔊 ${g.name ?? "listener"}`,
                initialCollapsed: Me.current.has(g.id),
                isPeeking: Lt === g.id,
                accentColor: "var(--bviz-accent)",
                ...sn,
                children: /* @__PURE__ */ c.jsxs("div", { style: s0, children: [
                  /* @__PURE__ */ c.jsx(I1, { node: g, compact: !0 }),
                  O.length > 0 && /* @__PURE__ */ c.jsxs(c.Fragment, { children: [
                    /* @__PURE__ */ c.jsx("div", { style: l0, children: /* @__PURE__ */ c.jsxs("div", { style: a0, children: [
                      /* @__PURE__ */ c.jsx("div", { style: c0 }),
                      /* @__PURE__ */ c.jsx("div", { style: u0 })
                    ] }) }),
                    /* @__PURE__ */ c.jsx("div", { style: { display: "flex", flexDirection: "column", gap: 16 }, children: O.map((Q) => /* @__PURE__ */ c.jsx(Gu, { node: Q, methods: w.get(Q.id) ?? [], compact: !0 }, Q.id)) })
                  ] })
                ] })
              },
              g.id
            );
          }),
          K.map((g) => {
            if (!bt(g.id)) return null;
            const L = xt(g.id);
            return /* @__PURE__ */ c.jsx(
              cn,
              {
                nodeId: g.id,
                x: L.x,
                y: L.y,
                label: `🔌 /${g.basePath}`,
                initialCollapsed: Me.current.has(g.id),
                isPeeking: Lt === g.id,
                accentColor: "var(--bviz-accent)",
                ...sn,
                children: /* @__PURE__ */ c.jsx(Gu, { node: g, methods: w.get(g.id) ?? [], compact: !0 })
              },
              g.id
            );
          }),
          T.map((g) => {
            if (!bt(g.id)) return null;
            const L = xt(g.id), O = qs(ms, g.id);
            return /* @__PURE__ */ c.jsx(
              cn,
              {
                nodeId: g.id,
                x: L.x,
                y: L.y,
                label: E0(g),
                initialCollapsed: Me.current.has(g.id),
                isPeeking: Lt === g.id,
                orientation: g.external ? void 0 : O,
                ...sn,
                children: /* @__PURE__ */ c.jsx(
                  K1,
                  {
                    node: g,
                    statements: R.get(g.id) ?? [],
                    compact: !0,
                    orientation: O,
                    onOpenNativeSource: W ? (Q) => W.openNativeBindingSource(Q) : void 0
                  }
                )
              },
              g.id
            );
          }),
          Je.map((g) => {
            if (!bt(g.id)) return null;
            const L = xt(g.id);
            return /* @__PURE__ */ c.jsx(
              cn,
              {
                nodeId: g.id,
                x: L.x,
                y: L.y,
                label: `📄 ${g.title}`,
                initialCollapsed: Me.current.has(g.id),
                isPeeking: Lt === g.id,
                accentColor: "#c8a000",
                ...sn,
                children: /* @__PURE__ */ c.jsx(Z1, { node: g, compact: !0 })
              },
              g.id
            );
          }),
          G && (() => {
            const g = `doc:${G.path}`;
            if (!bt(g)) return null;
            const L = xt(g);
            return /* @__PURE__ */ c.jsx(
              cn,
              {
                nodeId: g,
                x: L.x,
                y: L.y,
                label: `📖 ${G.path.replace(/^.*\//, "")}`,
                initialCollapsed: Me.current.has(g),
                isPeeking: Lt === g,
                accentColor: "#c8a000",
                ...sn,
                children: /* @__PURE__ */ c.jsx(Qu, { file: G, compact: !0 })
              },
              g
            );
          })(),
          (() => {
            const g = "meta:whats-next";
            if (!bt(g)) return null;
            const L = xt(g);
            return /* @__PURE__ */ c.jsx(
              cn,
              {
                nodeId: g,
                x: L.x,
                y: L.y,
                label: "💡 Whats Next",
                initialCollapsed: Me.current.has(g),
                isPeeking: Lt === g,
                canDelete: !1,
                accentColor: "#43a047",
                ...sn,
                children: /* @__PURE__ */ c.jsx(
                  Yu,
                  {
                    wizards: pc,
                    nativeCapabilities: Si,
                    onAddNativeBinding: W ? () => mr(!0) : void 0,
                    compact: !0
                  }
                )
              },
              g
            );
          })(),
          yc.length > 0 && /* @__PURE__ */ c.jsxs(
            "svg",
            {
              width: hs,
              height: ps,
              viewBox: `0 0 ${hs} ${ps}`,
              style: { position: "absolute", inset: 0, overflow: "visible", pointerEvents: "none", zIndex: 20 },
              "aria-hidden": "true",
              children: [
                /* @__PURE__ */ c.jsxs("defs", { children: [
                  /* @__PURE__ */ c.jsx("marker", { id: "bviz-call-arrow", viewBox: "0 0 8 8", refX: "7", refY: "4", markerWidth: "7", markerHeight: "7", orient: "auto", children: /* @__PURE__ */ c.jsx("path", { d: "M 0 0 L 8 4 L 0 8 z", fill: "#7c8aa5" }) }),
                  /* @__PURE__ */ c.jsx("marker", { id: "bviz-call-return-arrow", viewBox: "0 0 8 8", refX: "7", refY: "4", markerWidth: "6", markerHeight: "6", orient: "auto", children: /* @__PURE__ */ c.jsx("path", { d: "M 0 0 L 8 4 L 0 8 z", fill: "#c1cad8" }) })
                ] }),
                yc.map((g) => {
                  const L = xt(g.from), O = xt(g.to), Q = qs(ms, g.fromFunction), X = qs(ms, g.to), ne = k0(L, R.get(g.fromFunction) ?? [], g.statementIndex, O, Q), Te = S0(O, ne, X), Ie = td(ne, Te), ie = C0(O, X), [gs, jn] = w0(ie, ne, b0), De = td(gs, jn);
                  return /* @__PURE__ */ c.jsxs("g", { children: [
                    /* @__PURE__ */ c.jsx(
                      "path",
                      {
                        d: Ie,
                        fill: "none",
                        stroke: "#7c8aa5",
                        strokeWidth: 1.8,
                        strokeLinecap: "round",
                        markerEnd: "url(#bviz-call-arrow)",
                        opacity: 0.9
                      }
                    ),
                    /* @__PURE__ */ c.jsx(
                      "path",
                      {
                        d: De,
                        fill: "none",
                        stroke: "#c1cad8",
                        strokeWidth: 1.2,
                        strokeDasharray: "1 5 10 5",
                        strokeLinecap: "round",
                        markerEnd: "url(#bviz-call-return-arrow)",
                        opacity: 0.92
                      }
                    )
                  ] }, g.id);
                })
              ]
            }
          )
        ] })
      }
    ),
    /* @__PURE__ */ c.jsx(Vu, {}),
    Ci && /* @__PURE__ */ c.jsx(Uu, { ...Ci }),
    fc && W && /* @__PURE__ */ c.jsx(
      rd,
      {
        capabilities: Si,
        destinationFiles: mc,
        onConfirm: gc,
        onCancel: () => mr(!1)
      }
    )
  ] });
}
const N0 = "demo/app", Wo = "main.bal";
let Xs = null;
function Bo() {
  return Xs || (Xs = Gp()), Xs;
}
function Ho(e, t) {
  const n = Fo(e.open(N0, JSON.stringify({ [Wo]: t })));
  if ("error" in n) return n.error;
  const i = JSON.parse(e.notifications()).filter((o) => o.method === "diagnostics" && o.params.file === Wo);
  return i.length ? i[i.length - 1].params.diagnostics : [];
}
const M0 = [
  {
    // "function", "public function", "private function", "isolated function", etc.
    re: /^(?:public\s+|private\s+|isolated\s+|transactional\s+)*function\s*$/,
    intent: "function definition",
    template: "function <name>(<params>) returns <type>? { }",
    code: "INCOMPLETE_FUNCTION"
  },
  {
    re: /^service\s*$/,
    intent: "service declaration",
    template: "service /<path> on <listener> { }",
    code: "INCOMPLETE_SERVICE"
  },
  {
    re: /^type\s*$/,
    intent: "type definition",
    template: "type <Name> <typeDescriptor>;",
    code: "INCOMPLETE_TYPE"
  },
  {
    re: /^import\s*$/,
    intent: "import declaration",
    template: "import <org>/<module>;",
    code: "INCOMPLETE_IMPORT"
  },
  {
    re: /^(?:public\s+)?class\s*$/,
    intent: "class definition",
    template: "class <Name> { }",
    code: "INCOMPLETE_CLASS"
  },
  {
    re: /^listener\s*$/,
    intent: "listener declaration",
    template: "listener <ListenerType> <name> = new <ListenerType>(<port>);",
    code: "INCOMPLETE_LISTENER"
  }
];
function T0(e, t) {
  var s, l;
  if (t.length <= 1 || !t.every((a) => !a.semantic)) return t;
  const r = e.split(`
`);
  let i = "";
  for (let a = r.length - 1; a >= 0; a--) {
    const u = r[a].trim();
    if (u && !u.startsWith("//") && !u.startsWith("/*")) {
      i = u;
      break;
    }
  }
  for (const a of M0)
    if (a.re.test(i)) {
      const u = r.findIndex((p) => {
        const h = p.trim();
        return h && a.re.test(h);
      }) + 1;
      return [
        {
          message: `Continue typing to complete the ${a.intent}: \`${a.template}\``,
          severity: "info",
          line: u > 0 ? u : (s = t[0]) == null ? void 0 : s.line,
          col: (l = t[0]) == null ? void 0 : l.col,
          code: a.code,
          semantic: !1
        }
      ];
    }
  const o = /* @__PURE__ */ new Set();
  return t.filter((a) => {
    const u = `${a.start ?? a.line ?? 0}:${a.col ?? 0}`;
    return o.has(u) ? !1 : (o.add(u), !0);
  });
}
const L0 = {
  async helpers(e, t, n) {
    const r = await Bo();
    if (!r) return { helpers: [] };
    const i = Ho(r, e);
    if (!Array.isArray(i)) throw new Error(i.message);
    const o = Fo(r.handle("editor.helpers", JSON.stringify({ file: Wo, lines: t, fixes: n })));
    if ("error" in o) throw new Error(o.error.message);
    return o.result;
  },
  async query(e, t, n) {
    const r = await Bo();
    if (!r) throw new Error("the engine wasm failed to load");
    const i = Ho(r, e);
    if (!Array.isArray(i)) throw new Error(i.message);
    const o = Fo(r.handle(t, JSON.stringify({ ...n, file: Wo })));
    if ("error" in o) throw new Error(o.error.message);
    return o.result;
  }
};
async function dh(e) {
  const t = await Bo();
  if (!t)
    return {
      valid: !1,
      errors: [],
      errorCount: 0,
      warningCount: 0,
      semanticRan: !1,
      loadError: "Compiler not available (engine WASM failed to load). Run `scripts/build-engine-wasm.sh --site` and refresh."
    };
  try {
    const n = Ho(t, e);
    if (!Array.isArray(n))
      return { valid: !1, errors: [], errorCount: 0, warningCount: 0, semanticRan: !1, loadError: n.message };
    const r = n.map($0), i = T0(e, r), o = i.filter((l) => l.severity === "error").length, s = i.filter((l) => l.severity === "warning").length;
    return {
      valid: o === 0,
      errors: i,
      errorCount: o,
      warningCount: s,
      // The engine checks semantics only when the file parses.
      semanticRan: r.every((l) => l.semantic)
    };
  } catch (n) {
    return {
      valid: !1,
      errors: [],
      errorCount: 0,
      warningCount: 0,
      semanticRan: !1,
      loadError: "Compiler threw: " + String(n)
    };
  }
}
async function P0(e) {
  const t = await Bo();
  if (!t)
    return { output: "", error: null, loadError: "Interpreter not available (engine WASM failed to load)." };
  try {
    const n = Ho(t, e);
    if (!Array.isArray(n)) return { output: "", error: n.message };
    const r = Fo(t.handle("program.run", JSON.stringify({ timeoutMs: 1e4 })));
    if ("error" in r) return { output: "", error: r.error.message };
    const i = r.result, o = i.stdout ?? "";
    switch (i.status) {
      case "ok":
        return { output: o, error: null };
      case "compile-error": {
        const s = (i.diagnostics ?? []).find((l) => l.severity === "error");
        return { output: o, error: i.message || (s ? s.message : "compile error") };
      }
      case "interrupted":
        return { output: o, error: "stopped: the run exceeded its time budget" };
      default:
        return { output: o, error: (i.stderr ?? "").trim() || "error" };
    }
  } catch (n) {
    return { output: "", error: n instanceof Error ? n.message : String(n) };
  }
}
function $0(e) {
  const t = e.severity.toLowerCase(), n = t === "warning" ? "warning" : t === "info" || t === "hint" ? "info" : "error";
  return {
    message: e.message,
    severity: n,
    line: e.span.start.line + 1,
    col: e.span.start.column,
    start: e.span.start.offset,
    end: e.span.end.offset,
    code: e.code,
    // Syntax errors carry nutcracker's error ids; the rest are semantic.
    semantic: e.code === "semantic" || e.code === "duplicate-symbol"
  };
}
function od(e, t) {
  (t == null || t > e.length) && (t = e.length);
  for (var n = 0, r = Array(t); n < t; n++) r[n] = e[n];
  return r;
}
function R0(e) {
  if (Array.isArray(e)) return e;
}
function _0(e, t, n) {
  return (t = B0(t)) in e ? Object.defineProperty(e, t, {
    value: n,
    enumerable: !0,
    configurable: !0,
    writable: !0
  }) : e[t] = n, e;
}
function I0(e, t) {
  var n = e == null ? null : typeof Symbol < "u" && e[Symbol.iterator] || e["@@iterator"];
  if (n != null) {
    var r, i, o, s, l = [], a = !0, u = !1;
    try {
      if (o = (n = n.call(e)).next, t !== 0) for (; !(a = (r = o.call(n)).done) && (l.push(r.value), l.length !== t); a = !0) ;
    } catch (p) {
      u = !0, i = p;
    } finally {
      try {
        if (!a && n.return != null && (s = n.return(), Object(s) !== s)) return;
      } finally {
        if (u) throw i;
      }
    }
    return l;
  }
}
function D0() {
  throw new TypeError(`Invalid attempt to destructure non-iterable instance.
In order to be iterable, non-array objects must have a [Symbol.iterator]() method.`);
}
function sd(e, t) {
  var n = Object.keys(e);
  if (Object.getOwnPropertySymbols) {
    var r = Object.getOwnPropertySymbols(e);
    t && (r = r.filter(function(i) {
      return Object.getOwnPropertyDescriptor(e, i).enumerable;
    })), n.push.apply(n, r);
  }
  return n;
}
function ld(e) {
  for (var t = 1; t < arguments.length; t++) {
    var n = arguments[t] != null ? arguments[t] : {};
    t % 2 ? sd(Object(n), !0).forEach(function(r) {
      _0(e, r, n[r]);
    }) : Object.getOwnPropertyDescriptors ? Object.defineProperties(e, Object.getOwnPropertyDescriptors(n)) : sd(Object(n)).forEach(function(r) {
      Object.defineProperty(e, r, Object.getOwnPropertyDescriptor(n, r));
    });
  }
  return e;
}
function A0(e, t) {
  if (e == null) return {};
  var n, r, i = O0(e, t);
  if (Object.getOwnPropertySymbols) {
    var o = Object.getOwnPropertySymbols(e);
    for (r = 0; r < o.length; r++) n = o[r], t.indexOf(n) === -1 && {}.propertyIsEnumerable.call(e, n) && (i[n] = e[n]);
  }
  return i;
}
function O0(e, t) {
  if (e == null) return {};
  var n = {};
  for (var r in e) if ({}.hasOwnProperty.call(e, r)) {
    if (t.indexOf(r) !== -1) continue;
    n[r] = e[r];
  }
  return n;
}
function F0(e, t) {
  return R0(e) || I0(e, t) || H0(e, t) || D0();
}
function W0(e, t) {
  if (typeof e != "object" || !e) return e;
  var n = e[Symbol.toPrimitive];
  if (n !== void 0) {
    var r = n.call(e, t);
    if (typeof r != "object") return r;
    throw new TypeError("@@toPrimitive must return a primitive value.");
  }
  return (t === "string" ? String : Number)(e);
}
function B0(e) {
  var t = W0(e, "string");
  return typeof t == "symbol" ? t : t + "";
}
function H0(e, t) {
  if (e) {
    if (typeof e == "string") return od(e, t);
    var n = {}.toString.call(e).slice(8, -1);
    return n === "Object" && e.constructor && (n = e.constructor.name), n === "Map" || n === "Set" ? Array.from(e) : n === "Arguments" || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(n) ? od(e, t) : void 0;
  }
}
function U0(e, t, n) {
  return t in e ? Object.defineProperty(e, t, {
    value: n,
    enumerable: !0,
    configurable: !0,
    writable: !0
  }) : e[t] = n, e;
}
function ad(e, t) {
  var n = Object.keys(e);
  if (Object.getOwnPropertySymbols) {
    var r = Object.getOwnPropertySymbols(e);
    t && (r = r.filter(function(i) {
      return Object.getOwnPropertyDescriptor(e, i).enumerable;
    })), n.push.apply(n, r);
  }
  return n;
}
function cd(e) {
  for (var t = 1; t < arguments.length; t++) {
    var n = arguments[t] != null ? arguments[t] : {};
    t % 2 ? ad(Object(n), !0).forEach(function(r) {
      U0(e, r, n[r]);
    }) : Object.getOwnPropertyDescriptors ? Object.defineProperties(e, Object.getOwnPropertyDescriptors(n)) : ad(Object(n)).forEach(function(r) {
      Object.defineProperty(e, r, Object.getOwnPropertyDescriptor(n, r));
    });
  }
  return e;
}
function V0() {
  for (var e = arguments.length, t = new Array(e), n = 0; n < e; n++)
    t[n] = arguments[n];
  return function(r) {
    return t.reduceRight(function(i, o) {
      return o(i);
    }, r);
  };
}
function _r(e) {
  return function t() {
    for (var n = this, r = arguments.length, i = new Array(r), o = 0; o < r; o++)
      i[o] = arguments[o];
    return i.length >= e.length ? e.apply(this, i) : function() {
      for (var s = arguments.length, l = new Array(s), a = 0; a < s; a++)
        l[a] = arguments[a];
      return t.apply(n, [].concat(i, l));
    };
  };
}
function Uo(e) {
  return {}.toString.call(e).includes("Object");
}
function K0(e) {
  return !Object.keys(e).length;
}
function pi(e) {
  return typeof e == "function";
}
function Q0(e, t) {
  return Object.prototype.hasOwnProperty.call(e, t);
}
function Y0(e, t) {
  return Uo(t) || Yt("changeType"), Object.keys(t).some(function(n) {
    return !Q0(e, n);
  }) && Yt("changeField"), t;
}
function G0(e) {
  pi(e) || Yt("selectorType");
}
function q0(e) {
  pi(e) || Uo(e) || Yt("handlerType"), Uo(e) && Object.values(e).some(function(t) {
    return !pi(t);
  }) && Yt("handlersType");
}
function X0(e) {
  e || Yt("initialIsRequired"), Uo(e) || Yt("initialType"), K0(e) && Yt("initialContent");
}
function Z0(e, t) {
  throw new Error(e[t] || e.default);
}
var J0 = {
  initialIsRequired: "initial state is required",
  initialType: "initial state should be an object",
  initialContent: "initial state shouldn't be an empty object",
  handlerType: "handler should be an object or a function",
  handlersType: "all handlers should be a functions",
  selectorType: "selector should be a function",
  changeType: "provided value of changes should be an object",
  changeField: 'it seams you want to change a field in the state which is not specified in the "initial" state',
  default: "an unknown error accured in `state-local` package"
}, Yt = _r(Z0)(J0), qi = {
  changes: Y0,
  selector: G0,
  handler: q0,
  initial: X0
};
function ex(e) {
  var t = arguments.length > 1 && arguments[1] !== void 0 ? arguments[1] : {};
  qi.initial(e), qi.handler(t);
  var n = {
    current: e
  }, r = _r(rx)(n, t), i = _r(nx)(n), o = _r(qi.changes)(e), s = _r(tx)(n);
  function l() {
    var u = arguments.length > 0 && arguments[0] !== void 0 ? arguments[0] : function(p) {
      return p;
    };
    return qi.selector(u), u(n.current);
  }
  function a(u) {
    V0(r, i, o, s)(u);
  }
  return [l, a];
}
function tx(e, t) {
  return pi(t) ? t(e.current) : t;
}
function nx(e, t) {
  return e.current = cd(cd({}, e.current), t), t;
}
function rx(e, t, n) {
  return pi(t) ? t(e.current) : Object.keys(n).forEach(function(r) {
    var i;
    return (i = t[r]) === null || i === void 0 ? void 0 : i.call(t, e.current[r]);
  }), n;
}
var ix = {
  create: ex
}, ox = {
  paths: {
    vs: "https://cdn.jsdelivr.net/npm/monaco-editor@0.55.1/min/vs"
  }
};
function sx(e) {
  return function t() {
    for (var n = this, r = arguments.length, i = new Array(r), o = 0; o < r; o++)
      i[o] = arguments[o];
    return i.length >= e.length ? e.apply(this, i) : function() {
      for (var s = arguments.length, l = new Array(s), a = 0; a < s; a++)
        l[a] = arguments[a];
      return t.apply(n, [].concat(i, l));
    };
  };
}
function lx(e) {
  return {}.toString.call(e).includes("Object");
}
function ax(e) {
  return e || ud("configIsRequired"), lx(e) || ud("configType"), e.urls ? (cx(), {
    paths: {
      vs: e.urls.monacoBase
    }
  }) : e;
}
function cx() {
  console.warn(fh.deprecation);
}
function ux(e, t) {
  throw new Error(e[t] || e.default);
}
var fh = {
  configIsRequired: "the configuration object is required",
  configType: "the configuration object should be an object",
  default: "an unknown error accured in `@monaco-editor/loader` package",
  deprecation: `Deprecation warning!
    You are using deprecated way of configuration.

    Instead of using
      monaco.config({ urls: { monacoBase: '...' } })
    use
      monaco.config({ paths: { vs: '...' } })

    For more please check the link https://github.com/suren-atoyan/monaco-loader#config
  `
}, ud = sx(ux)(fh), dx = {
  config: ax
}, fx = function() {
  for (var t = arguments.length, n = new Array(t), r = 0; r < t; r++)
    n[r] = arguments[r];
  return function(i) {
    return n.reduceRight(function(o, s) {
      return s(o);
    }, i);
  };
};
function ph(e, t) {
  return Object.keys(t).forEach(function(n) {
    t[n] instanceof Object && e[n] && Object.assign(t[n], ph(e[n], t[n]));
  }), ld(ld({}, e), t);
}
var px = {
  type: "cancelation",
  msg: "operation is manually canceled"
};
function Zs(e) {
  var t = !1, n = new Promise(function(r, i) {
    e.then(function(o) {
      return t ? i(px) : r(o);
    }), e.catch(i);
  });
  return n.cancel = function() {
    return t = !0;
  }, n;
}
var hx = ["monaco"], mx = ix.create({
  config: ox,
  isInitialized: !1,
  resolve: null,
  reject: null,
  monaco: null
}), hh = F0(mx, 2), bi = hh[0], cs = hh[1];
function gx(e) {
  var t = dx.config(e), n = t.monaco, r = A0(t, hx);
  cs(function(i) {
    return {
      config: ph(i.config, r),
      monaco: n
    };
  });
}
function vx() {
  var e = bi(function(t) {
    var n = t.monaco, r = t.isInitialized, i = t.resolve;
    return {
      monaco: n,
      isInitialized: r,
      resolve: i
    };
  });
  if (!e.isInitialized) {
    if (cs({
      isInitialized: !0
    }), e.monaco)
      return e.resolve(e.monaco), Zs(Js);
    if (window.monaco && window.monaco.editor)
      return mh(window.monaco), e.resolve(window.monaco), Zs(Js);
    fx(yx, bx)(wx);
  }
  return Zs(Js);
}
function yx(e) {
  return document.body.appendChild(e);
}
function xx(e) {
  var t = document.createElement("script");
  return e && (t.src = e), t;
}
function bx(e) {
  var t = bi(function(r) {
    var i = r.config, o = r.reject;
    return {
      config: i,
      reject: o
    };
  }), n = xx("".concat(t.config.paths.vs, "/loader.js"));
  return n.onload = function() {
    return e();
  }, n.onerror = t.reject, n;
}
function wx() {
  var e = bi(function(n) {
    var r = n.config, i = n.resolve, o = n.reject;
    return {
      config: r,
      resolve: i,
      reject: o
    };
  }), t = window.require;
  t.config(e.config), t(["vs/editor/editor.main"], function(n) {
    var r = n.m || n;
    mh(r), e.resolve(r);
  }, function(n) {
    e.reject(n);
  });
}
function mh(e) {
  bi().monaco || cs({
    monaco: e
  });
}
function kx() {
  return bi(function(e) {
    var t = e.monaco;
    return t;
  });
}
var Js = new Promise(function(e, t) {
  return cs({
    resolve: e,
    reject: t
  });
}), gh = {
  config: gx,
  init: vx,
  __getMonacoInstance: kx
}, Sx = { wrapper: { display: "flex", position: "relative", textAlign: "initial" }, fullWidth: { width: "100%" }, hide: { display: "none" } }, el = Sx, Cx = { container: { display: "flex", height: "100%", width: "100%", justifyContent: "center", alignItems: "center" } }, Ex = Cx;
function zx({ children: e }) {
  return Qn.createElement("div", { style: Ex.container }, e);
}
var jx = zx, Nx = jx;
function Mx({ width: e, height: t, isEditorReady: n, loading: r, _ref: i, className: o, wrapperProps: s }) {
  return Qn.createElement("section", { style: { ...el.wrapper, width: e, height: t }, ...s }, !n && Qn.createElement(Nx, null, r), Qn.createElement("div", { ref: i, style: { ...el.fullWidth, ...!n && el.hide }, className: o }));
}
var Tx = Mx, vh = b.memo(Tx);
function Lx(e) {
  b.useEffect(e, []);
}
var yh = Lx;
function Px(e, t, n = !0) {
  let r = b.useRef(!0);
  b.useEffect(r.current || !n ? () => {
    r.current = !1;
  } : e, t);
}
var Fe = Px;
function Kr() {
}
function Vn(e, t, n, r) {
  return $x(e, r) || Rx(e, t, n, r);
}
function $x(e, t) {
  return e.editor.getModel(xh(e, t));
}
function Rx(e, t, n, r) {
  return e.editor.createModel(t, n, r ? xh(e, r) : void 0);
}
function xh(e, t) {
  return e.Uri.parse(t);
}
function _x({ original: e, modified: t, language: n, originalLanguage: r, modifiedLanguage: i, originalModelPath: o, modifiedModelPath: s, keepCurrentOriginalModel: l = !1, keepCurrentModifiedModel: a = !1, theme: u = "light", loading: p = "Loading...", options: h = {}, height: m = "100%", width: y = "100%", className: S, wrapperProps: C = {}, beforeMount: N = Kr, onMount: d = Kr }) {
  let [f, v] = b.useState(!1), [k, E] = b.useState(!0), x = b.useRef(null), z = b.useRef(null), j = b.useRef(null), P = b.useRef(d), M = b.useRef(N), D = b.useRef(!1);
  yh(() => {
    let I = gh.init();
    return I.then((A) => (z.current = A) && E(!1)).catch((A) => (A == null ? void 0 : A.type) !== "cancelation" && console.error("Monaco initialization: error:", A)), () => x.current ? V() : I.cancel();
  }), Fe(() => {
    if (x.current && z.current) {
      let I = x.current.getOriginalEditor(), A = Vn(z.current, e || "", r || n || "text", o || "");
      A !== I.getModel() && I.setModel(A);
    }
  }, [o], f), Fe(() => {
    if (x.current && z.current) {
      let I = x.current.getModifiedEditor(), A = Vn(z.current, t || "", i || n || "text", s || "");
      A !== I.getModel() && I.setModel(A);
    }
  }, [s], f), Fe(() => {
    let I = x.current.getModifiedEditor();
    I.getOption(z.current.editor.EditorOption.readOnly) ? I.setValue(t || "") : t !== I.getValue() && (I.executeEdits("", [{ range: I.getModel().getFullModelRange(), text: t || "", forceMoveMarkers: !0 }]), I.pushUndoStop());
  }, [t], f), Fe(() => {
    var I, A;
    (A = (I = x.current) == null ? void 0 : I.getModel()) == null || A.original.setValue(e || "");
  }, [e], f), Fe(() => {
    let { original: I, modified: A } = x.current.getModel();
    z.current.editor.setModelLanguage(I, r || n || "text"), z.current.editor.setModelLanguage(A, i || n || "text");
  }, [n, r, i], f), Fe(() => {
    var I;
    (I = z.current) == null || I.editor.setTheme(u);
  }, [u], f), Fe(() => {
    var I;
    (I = x.current) == null || I.updateOptions(h);
  }, [h], f);
  let U = b.useCallback(() => {
    var B;
    if (!z.current) return;
    M.current(z.current);
    let I = Vn(z.current, e || "", r || n || "text", o || ""), A = Vn(z.current, t || "", i || n || "text", s || "");
    (B = x.current) == null || B.setModel({ original: I, modified: A });
  }, [n, t, i, e, r, o, s]), W = b.useCallback(() => {
    var I;
    !D.current && j.current && (x.current = z.current.editor.createDiffEditor(j.current, { automaticLayout: !0, ...h }), U(), (I = z.current) == null || I.editor.setTheme(u), v(!0), D.current = !0);
  }, [h, u, U]);
  b.useEffect(() => {
    f && P.current(x.current, z.current);
  }, [f]), b.useEffect(() => {
    !k && !f && W();
  }, [k, f, W]);
  function V() {
    var A, B, w, T;
    let I = (A = x.current) == null ? void 0 : A.getModel();
    l || ((B = I == null ? void 0 : I.original) == null || B.dispose()), a || ((w = I == null ? void 0 : I.modified) == null || w.dispose()), (T = x.current) == null || T.dispose();
  }
  return Qn.createElement(vh, { width: y, height: m, isEditorReady: f, loading: p, _ref: j, className: S, wrapperProps: C });
}
var Ix = _x;
b.memo(Ix);
function Dx(e) {
  let t = b.useRef();
  return b.useEffect(() => {
    t.current = e;
  }, [e]), t.current;
}
var Ax = Dx, Xi = /* @__PURE__ */ new Map();
function Ox({ defaultValue: e, defaultLanguage: t, defaultPath: n, value: r, language: i, path: o, theme: s = "light", line: l, loading: a = "Loading...", options: u = {}, overrideServices: p = {}, saveViewState: h = !0, keepCurrentModel: m = !1, width: y = "100%", height: S = "100%", className: C, wrapperProps: N = {}, beforeMount: d = Kr, onMount: f = Kr, onChange: v, onValidate: k = Kr }) {
  let [E, x] = b.useState(!1), [z, j] = b.useState(!0), P = b.useRef(null), M = b.useRef(null), D = b.useRef(null), U = b.useRef(f), W = b.useRef(d), V = b.useRef(), I = b.useRef(r), A = Ax(o), B = b.useRef(!1), w = b.useRef(!1);
  yh(() => {
    let $ = gh.init();
    return $.then((F) => (P.current = F) && j(!1)).catch((F) => (F == null ? void 0 : F.type) !== "cancelation" && console.error("Monaco initialization: error:", F)), () => M.current ? R() : $.cancel();
  }), Fe(() => {
    var F, K, G, ae;
    let $ = Vn(P.current, e || r || "", t || i || "", o || n || "");
    $ !== ((F = M.current) == null ? void 0 : F.getModel()) && (h && Xi.set(A, (K = M.current) == null ? void 0 : K.saveViewState()), (G = M.current) == null || G.setModel($), h && ((ae = M.current) == null || ae.restoreViewState(Xi.get(o))));
  }, [o], E), Fe(() => {
    var $;
    ($ = M.current) == null || $.updateOptions(u);
  }, [u], E), Fe(() => {
    !M.current || r === void 0 || (M.current.getOption(P.current.editor.EditorOption.readOnly) ? M.current.setValue(r) : r !== M.current.getValue() && (w.current = !0, M.current.executeEdits("", [{ range: M.current.getModel().getFullModelRange(), text: r, forceMoveMarkers: !0 }]), M.current.pushUndoStop(), w.current = !1));
  }, [r], E), Fe(() => {
    var F, K;
    let $ = (F = M.current) == null ? void 0 : F.getModel();
    $ && i && ((K = P.current) == null || K.editor.setModelLanguage($, i));
  }, [i], E), Fe(() => {
    var $;
    l !== void 0 && (($ = M.current) == null || $.revealLine(l));
  }, [l], E), Fe(() => {
    var $;
    ($ = P.current) == null || $.editor.setTheme(s);
  }, [s], E);
  let T = b.useCallback(() => {
    var $;
    if (!(!D.current || !P.current) && !B.current) {
      W.current(P.current);
      let F = o || n, K = Vn(P.current, r || e || "", t || i || "", F || "");
      M.current = ($ = P.current) == null ? void 0 : $.editor.create(D.current, { model: K, automaticLayout: !0, ...u }, p), h && M.current.restoreViewState(Xi.get(F)), P.current.editor.setTheme(s), l !== void 0 && M.current.revealLine(l), x(!0), B.current = !0;
    }
  }, [e, t, n, r, i, o, u, p, h, s, l]);
  b.useEffect(() => {
    E && U.current(M.current, P.current);
  }, [E]), b.useEffect(() => {
    !z && !E && T();
  }, [z, E, T]), I.current = r, b.useEffect(() => {
    var $, F;
    E && v && (($ = V.current) == null || $.dispose(), V.current = (F = M.current) == null ? void 0 : F.onDidChangeModelContent((K) => {
      w.current || v(M.current.getValue(), K);
    }));
  }, [E, v]), b.useEffect(() => {
    if (E) {
      let $ = P.current.editor.onDidChangeMarkers((F) => {
        var G;
        let K = (G = M.current.getModel()) == null ? void 0 : G.uri;
        if (K && F.find((ae) => ae.path === K.path)) {
          let ae = P.current.editor.getModelMarkers({ resource: K });
          k == null || k(ae);
        }
      });
      return () => {
        $ == null || $.dispose();
      };
    }
    return () => {
    };
  }, [E, k]);
  function R() {
    var $, F;
    ($ = V.current) == null || $.dispose(), m ? h && Xi.set(o, M.current.saveViewState()) : (F = M.current.getModel()) == null || F.dispose(), M.current.dispose();
  }
  return Qn.createElement(vh, { width: y, height: S, isEditorReady: E, loading: a, _ref: D, className: C, wrapperProps: N });
}
var Fx = Ox, Wx = b.memo(Fx), Bx = Wx;
const bh = "nb.calls.quick";
function ic() {
  try {
    return localStorage.getItem(bh) === "1";
  } catch {
    return !1;
  }
}
function Hx(e) {
  try {
    localStorage.setItem(bh, e ? "1" : "0");
  } catch {
  }
}
function wh(e) {
  return e.choices[0].template.replace("{args}", e.params.map((t) => t.value).join(", "));
}
const dd = "nb-call-style", Ux = `
.nb-call-head{display:flex;align-items:center;gap:6px}
.nb-call-head button{border:0;background:none;font-size:14px;cursor:pointer;color:#475569;padding:0 2px}
.nb-call-head code{font:11.5px var(--bviz-mono,monospace);overflow:hidden;text-overflow:ellipsis;white-space:nowrap}
.nb-call-sec{padding:4px 8px 2px;font:600 10px var(--bviz-sans,system-ui);letter-spacing:.04em;color:#6b7280;text-transform:uppercase}
.nb-call-args{display:flex;flex-direction:column;gap:4px;padding:4px 8px}
.nb-call-args label{display:flex;flex-direction:column;gap:2px;font:11px var(--bviz-sans,system-ui);color:#475569}
.nb-call-args em{color:#6b7280;font-style:normal;font-family:var(--bviz-mono,monospace)}
.nb-call-args input{padding:3px 6px;border:1px solid #c9d1d9;border-radius:4px;font:12px var(--bviz-mono,monospace)}
.nb-call-preview{display:block;margin:4px 8px;padding:4px 6px;background:#f8fafc;border-radius:4px;font:11.5px var(--bviz-mono,monospace);white-space:pre-wrap;color:#0f172a}
.nb-call-write{margin:2px 8px;padding:4px 10px;border:1px solid #2563eb;border-radius:5px;background:#eff6ff;color:#1e40af;font:12px var(--bviz-sans,system-ui);cursor:pointer;align-self:flex-start}
.nb-call-quick{display:flex;align-items:center;gap:6px;margin:2px 8px;font:11px var(--bviz-sans,system-ui);color:#475569}
`;
function kh() {
  if (document.getElementById(dd)) return;
  const e = document.createElement("style");
  e.id = dd, e.textContent = Ux, document.head.appendChild(e);
}
function Sh(e, t, n) {
  kh(), Ch(e);
  let r = 0;
  const i = document.createElement("div");
  i.className = "nb-nav-head nb-call-head";
  const o = document.createElement("button");
  o.type = "button", o.textContent = "‹", o.setAttribute("aria-label", "Back to the list"), o.onclick = () => n.onBack();
  const s = document.createElement("code");
  s.textContent = t.signature, i.append(o, s);
  const l = document.createElement("div");
  l.className = "nb-nav-list", l.setAttribute("role", "listbox"), l.setAttribute("aria-label", "Use the result");
  const a = document.createElement("div");
  a.className = "nb-call-args";
  const u = t.params.map((v) => {
    const k = document.createElement("label"), E = document.createElement("span");
    E.textContent = `${v.name} `;
    const x = document.createElement("em");
    x.textContent = v.type, E.appendChild(x);
    const z = document.createElement("input");
    return z.value = v.value, z.dataset.param = v.name, z.spellcheck = !1, k.append(E, z), a.appendChild(k), z;
  }), p = () => t.choices[r].template.replace("{args}", u.map((v) => v.value).join(", ")), h = document.createElement("code");
  h.className = "nb-call-preview";
  const m = () => h.textContent = p(), y = () => {
    l.replaceChildren();
    const v = document.createElement("div");
    v.className = "nb-nav-sec nb-call-sec", v.textContent = "Use the result", l.appendChild(v), t.choices.forEach((k, E) => {
      const x = document.createElement("div");
      x.className = "nb-nav-item" + (E === r ? " nb-sel" : ""), x.setAttribute("role", "option"), x.setAttribute("aria-selected", String(E === r)), x.dataset.choice = k.id;
      const z = document.createElement("span");
      z.className = "nb-nav-name", z.textContent = k.label, x.appendChild(z), x.onmousedown = (j) => j.preventDefault(), x.onclick = () => {
        r = E, y(), m();
      }, l.appendChild(x);
    });
  }, S = document.createElement("label");
  S.className = "nb-call-quick";
  const C = document.createElement("input");
  C.type = "checkbox", C.checked = ic(), C.onchange = () => Hx(C.checked), S.append(C, " Write calls at once next time");
  const N = document.createElement("span");
  N.className = "nb-nav-help", N.textContent = "↑↓ use · Enter write · Esc back";
  const d = document.createElement("button");
  d.type = "button", d.className = "nb-call-write", d.textContent = "Write the call", d.onclick = () => n.onWrite(p()), e.replaceChildren(i, l, ...u.length ? [a] : [], h, d, S, N), y(), m(), a.oninput = m, e.tabIndex = -1, e.onkeydown = (v) => {
    v.key === "ArrowDown" || v.key === "ArrowUp" ? (v.preventDefault(), r = (r + (v.key === "ArrowDown" ? 1 : t.choices.length - 1)) % t.choices.length, y(), m()) : v.key === "Enter" ? (v.preventDefault(), n.onWrite(p())) : v.key === "Escape" && (v.preventDefault(), n.onBack());
  };
  const f = (v) => {
    e.contains(v.relatedTarget) || setTimeout(() => e.isConnected && e.dataset.step === "call" && !e.contains(document.activeElement) && n.onLeave(), 0);
  };
  ta.set(e, f), e.addEventListener("focusout", f), e.dataset.step = "call", (u[0] ?? e).focus();
}
function Ch(e) {
  e.onkeydown = null;
  const t = ta.get(e);
  t && e.removeEventListener("focusout", t), ta.delete(e), delete e.dataset.step;
}
const ta = /* @__PURE__ */ new WeakMap(), fd = {
  param: { badge: "p", color: "#2f6fdd", name: "parameter" },
  local: { badge: "x", color: "#2f6fdd", name: "local variable" },
  module: { badge: "m", color: "#2f6fdd", name: "module variable" },
  config: { badge: "c", color: "#7c4dcc", name: "configurable" },
  query: { badge: "q", color: "#2f6fdd", name: "query variable" },
  field: { badge: "f", color: "#0b7a75", name: "field" },
  function: { badge: "ƒ", color: "#a35a00", name: "function" },
  literal: { badge: '"', color: "#6b7280", name: "literal" },
  new: { badge: "+", color: "#1d7a4b", name: "new value" },
  operator: { badge: "±", color: "#b42318", name: "operator" }
}, Eh = {
  Parameters: "param",
  "Local variables": "local",
  Module: "module",
  Configurables: "config",
  Query: "query",
  "": "field",
  "New value": "new",
  Literals: "literal",
  Functions: "function",
  Operators: "operator"
}, pd = /[A-Za-z0-9_.?\[\]()']/, hd = { ArrowDown: 1, ArrowUp: -1, PageDown: 8, PageUp: -8, Home: -1 / 0, End: 1 / 0 };
function Vx(e, t, n) {
  return n === 0 ? 0 : t === 1 / 0 ? n - 1 : t === -1 / 0 ? 0 : Math.abs(t) === 1 ? (e + t + n) % n : Math.max(0, Math.min(n - 1, e + t));
}
function md(e, t) {
  return t.map((n) => ({ kind: Eh[e] ?? "local", section: e, label: n.name, detail: n.type, insert: n.path, fit: !!n.fit, value: n }));
}
function tl(e, t) {
  return t.map((n) => ({ kind: Eh[e] ?? "new", section: e, label: n.label, detail: n.detail, insert: n.insert, fit: !0, expected: n.expected, function: n.function }));
}
function Kx(e) {
  const t = e.detail.lastIndexOf(" returns ");
  return e.kind === "function" && t >= 0 ? e.detail.slice(t + 9) : e.detail;
}
function Mr(e) {
  for (const t of [(n) => !!n.value && n.fit, (n) => {
    var r;
    return !!((r = n.value) != null && r.deeper);
  }, (n) => n.fit]) {
    const n = e.findIndex(t);
    if (n >= 0) return n;
  }
  return 0;
}
class Qr {
  constructor(t, n, r, i, o) {
    this.editor = t, this.source = r, this.onClose = i, this.levels = [], this.expected = "", this.filter = "", this.prefix = "", this.disposables = [], this.closed = !1, this.typing = !1, this.selection = !1;
    const s = t.getModel();
    if (o) {
      const a = o.position;
      this.position = a, this.replace = new n.Range(a.lineNumber, a.column, a.lineNumber, a.column), this.prefix = o.prefix, this.expectedParam = o.expected, this.typing = !!o.typing;
    } else if (t.getSelection() && !t.getSelection().isEmpty() && t.getSelection().startLineNumber === t.getSelection().endLineNumber) {
      const a = t.getSelection();
      this.selection = !0, this.position = { lineNumber: a.startLineNumber, column: a.startColumn }, this.replace = new n.Range(a.startLineNumber, a.startColumn, a.endLineNumber, a.endColumn);
    } else {
      this.typing = !0;
      const a = t.getPosition(), u = s.getLineContent(a.lineNumber);
      let p = a.column - 1;
      for (; p > 0 && pd.test(u[p - 1]); ) p--;
      this.position = { lineNumber: a.lineNumber, column: p + 1 }, this.replace = new n.Range(a.lineNumber, p + 1, a.lineNumber, a.column);
    }
    this.node = document.createElement("div"), this.node.className = "nb-nav", this.node.setAttribute("role", "listbox"), this.node.setAttribute("aria-label", "Expression helper"), this.node.onmousedown = (a) => {
      a.preventDefault(), a.stopPropagation();
    };
    const l = `nb-navigator-${++Qx}`;
    this.widget = {
      // One ID per menu: Monaco keeps widgets by ID, and a menu opened before the last one closed must not orphan it.
      getId: () => l,
      getDomNode: () => this.node,
      getPosition: () => ({
        position: this.position,
        preference: [
          n.editor.ContentWidgetPositionPreference.BELOW,
          n.editor.ContentWidgetPositionPreference.ABOVE
        ]
      }),
      allowEditorOverflow: !0
    };
  }
  /** Opens the helper at the cursor, or at a slot. */
  static async open(t, n, r, i, o, s) {
    const l = new Qr(t, n, r, i, o);
    l.again = s;
    const a = t.getModel(), u = { line: l.position.lineNumber - 1, column: (l.selection ? l.replace.startColumn : l.replace.endColumn) - 1 };
    let p, h = [];
    try {
      if (p = await r.query(a.getValue(), "expr.helper", l.expectedParam ? { at: u, expected: l.expectedParam } : { at: u }), l.selection) {
        const S = { line: l.replace.endLineNumber - 1, column: l.replace.endColumn - 1 };
        h = (await r.query(a.getValue(), "expr.operators", { start: u, end: S })).operators;
      }
    } catch (S) {
      return console.warn("[helpers] expr.helper failed", S), null;
    }
    l.expected = p.expected;
    const m = [
      ...h.map((S) => ({ kind: "operator", section: "Operators", label: S.label, detail: S.result, insert: S.insert, fit: S.fit, cursor: S.cursor, operand: S.operand })),
      ...p.groups.flatMap((S) => md(S.name, S.entries)),
      ...tl("New value", p.newValues ?? []),
      ...tl("Literals", p.literals ?? []),
      ...tl("Functions", p.functions ?? [])
    ], y = m.findIndex((S) => S.section === "Operators" && S.fit);
    return l.levels = [{ title: "", rows: m, selected: y >= 0 ? y : Mr(m) }], t.addContentWidget(l.widget), l.typing ? await l.sync() : l.render(), l.closed ? null : (l.listen(), t.focus(), l);
  }
  listen() {
    this.disposables.push(
      this.editor.onKeyDown((t) => {
        this.key(t.browserEvent) && (t.preventDefault(), t.stopPropagation());
      }),
      this.editor.onDidChangeModelContent(() => this.typing ? void this.sync() : this.close()),
      this.editor.onDidBlurEditorWidget(() => this.close())
    );
  }
  unlisten() {
    this.disposables.forEach((t) => t.dispose()), this.disposables = [];
  }
  close() {
    this.closed || (this.closed = !0, this.unlisten(), this.editor.removeContentWidget(this.widget), this.onClose(), this.editor.focus());
  }
  /** Typing: the path from where it starts to the cursor picks the level
   *  (the part before the last `.`) and filters it (the part after). */
  async sync() {
    var p;
    const t = this.editor.getModel(), n = this.editor.getPosition();
    if (!t || !n || n.lineNumber !== this.position.lineNumber || n.column < this.position.column) return this.close();
    const r = t.getValueInRange({ startLineNumber: n.lineNumber, startColumn: this.position.column, endLineNumber: n.lineNumber, endColumn: n.column });
    if ([...r].some((h) => !pd.test(h))) return this.close();
    this.replace = { startLineNumber: n.lineNumber, startColumn: this.position.column, endLineNumber: n.lineNumber, endColumn: n.column };
    const i = r.lastIndexOf("."), o = i < 0 ? "" : r.slice(0, i).replace(/\?$/, ""), s = i < 0 ? r : r.slice(i + 1), l = (h) => h.replace(/\?\./g, ".").replace(/\?$/, ""), a = l(o);
    for (; this.levels.length > 1 && !(a === l(this.level().title) || a.startsWith(l(this.level().title) + ".")); ) this.levels.pop();
    for (; a && l(this.level().title) !== a; ) {
      const h = l(this.level().title), m = a.split(".").slice(0, h ? h.split(".").length + 1 : 1).join("."), y = this.level().rows.find((S) => S.value && l(S.value.path) === m);
      if (!((p = y == null ? void 0 : y.value) != null && p.expandable)) return this.close();
      if (await this.down(y), this.closed || l(this.level().title) !== m) return this.close();
    }
    this.filter = s;
    const u = this.level();
    if (u.selected = Mr(this.visible()), this.visible().length === 0) return this.close();
    this.render();
  }
  level() {
    return this.levels[this.levels.length - 1];
  }
  visible() {
    const t = this.filter.toLowerCase(), n = this.level().rows;
    return t ? n.filter((r) => r.label.toLowerCase().includes(t)) : n;
  }
  current() {
    return this.visible()[this.level().selected];
  }
  /** → on a value: its members as the next level. */
  async down(t) {
    const n = t == null ? void 0 : t.value;
    if (!(n != null && n.expandable)) return;
    const r = this.editor.getModel(), i = { line: this.position.lineNumber - 1, column: this.replace.endColumn - 1 };
    try {
      const o = await this.source.query(r.getValue(), "expr.members", {
        at: i,
        path: n.path,
        type: n.type,
        expected: this.expected
      }), s = md("", o.entries);
      this.levels.push({ title: n.path, rows: s, selected: Mr(s) }), this.filter = "", this.render();
    } catch (o) {
      console.warn("[helpers] expr.members failed", o);
    }
  }
  up() {
    this.levels.length < 2 || (this.levels.pop(), this.filter = "", this.render());
  }
  accept(t) {
    if (!t) return;
    if (t.function) {
      this.callStep(t);
      return;
    }
    const n = this.replace;
    if (this.close(), this.editor.pushUndoStop(), this.editor.executeEdits("nb-helper", [{ range: n, text: this.prefix + t.insert, forceMoveMarkers: !0 }]), this.editor.pushUndoStop(), t.cursor !== void 0) {
      const r = this.editor.getModel(), i = r.getOffsetAt({ lineNumber: n.startLineNumber, column: n.startColumn });
      this.editor.setPosition(r.getPositionAt(i + this.prefix.length + t.cursor)), t.operand && setTimeout(() => {
        var o;
        return (o = this.again) == null ? void 0 : o.call(this);
      }, 0);
    } else if (t.expected) {
      const r = this.editor.getModel(), i = r.getOffsetAt({ lineNumber: n.startLineNumber, column: n.startColumn });
      this.editor.setPosition(r.getPositionAt(i + this.prefix.length + t.insert.length)), setTimeout(() => {
        var o;
        return (o = this.again) == null ? void 0 : o.call(this, t.expected);
      }, 0);
    }
  }
  /** A function chosen: how its result is used and its arguments (`expr.call`), in the helper, before it is written. */
  async callStep(t) {
    const n = { ...t, function: void 0 }, r = this.editor.getModel(), i = { line: this.position.lineNumber - 1, column: this.replace.endColumn - 1 };
    let o;
    try {
      o = await this.source.query(r.getValue(), "expr.call", { at: i, function: t.function, expected: this.expected });
    } catch (s) {
      return console.warn("[helpers] expr.call failed", s), this.accept(n);
    }
    if (!this.closed) {
      if (o.choices.length === 0) return this.accept(n);
      if (ic()) return this.accept({ ...n, insert: wh(o) });
      this.unlisten(), this.node.onmousedown = (s) => s.stopPropagation(), this.node.classList.add("nb-nav-call"), Sh(this.node, o, {
        onWrite: (s) => this.accept({ ...n, insert: s }),
        onBack: () => {
          Ch(this.node), this.node.classList.remove("nb-nav-call"), this.node.onmousedown = (s) => {
            s.preventDefault(), s.stopPropagation();
          }, this.listen(), this.render(), this.editor.focus();
        },
        onLeave: () => this.close()
      }), this.editor.layoutContentWidget(this.widget);
    }
  }
  /** One key while the helper is open; whether it used it. */
  key(t) {
    var i, o;
    const n = this.visible(), r = this.level();
    if (t.key === "Escape")
      this.close();
    else if (hd[t.key] !== void 0 && !t.altKey)
      r.selected = Vx(r.selected, hd[t.key], n.length), this.render();
    else if (t.key === "ArrowRight" && !t.altKey)
      this.down(this.current());
    else if (t.key === "ArrowLeft" && !t.altKey)
      this.up();
    else if (t.key === "Enter" || t.key === "Tab")
      this.accept(this.current());
    else if (this.typing && t.key === "." && this.filter && ((o = (i = this.current()) == null ? void 0 : i.value) != null && o.expandable)) {
      const s = this.current().value;
      this.editor.executeEdits("nb-helper", [{ range: this.replace, text: s.path + ".", forceMoveMarkers: !0 }]);
    } else {
      if (this.typing && (t.key === "Backspace" || t.key.length === 1))
        return !1;
      if (t.key === "Backspace" && this.filter)
        this.filter = this.filter.slice(0, -1), r.selected = Mr(this.visible()), this.render();
      else if (t.key.length === 1 && /[A-Za-z0-9_]/.test(t.key) && !t.metaKey && !t.ctrlKey && !t.altKey)
        this.filter += t.key, r.selected = Mr(this.visible()), this.render();
      else
        return !1;
    }
    return !0;
  }
  /** The details pane: the selected row in full. */
  details(t) {
    var i, o;
    const n = Ir("nb-nav-details");
    if (!t) return n;
    const r = fd[t.kind];
    return n.append(Ae("nb-nav-dkind", r.name)), n.append(gd(t.insert || t.label)), t.kind === "operator" ? n.append(dt("gives", t.detail)) : t.kind === "function" ? n.append(dt("signature", t.detail)) : t.detail && n.append(dt("type", t.detail)), t.fit ? n.append(dt("fits", `✓ a value of ${this.expected}`, "nb-fit")) : (i = t.value) != null && i.deeper ? n.append(dt("holds", `values that fit ${this.expected}: → to see them`)) : n.append(dt("fits", `no: ${this.expected} is expected here`, "nb-no-fit")), (o = t.value) != null && o.expandable && !t.value.deeper && n.append(dt("members", "→ to see them")), t.expected && n.append(dt("next", `the helper opens for a ${t.expected}`)), t.function && n.append(dt("next", "Enter: how to use its result, and its arguments")), t.operand && n.append(dt("next", "the cursor goes to the operand still to write")), n;
  }
  render() {
    const t = this.node;
    t.replaceChildren();
    const n = Ir("nb-nav-head");
    n.append(Ae("", "Expected "), gd(this.expected)), this.levels.length > 1 && n.append(Ae("nb-nav-path", `  ${this.level().title} ›`)), this.filter && n.append(Ae("nb-nav-filter", `  “${this.filter}”`)), t.append(n);
    const r = Ir("nb-nav-body"), i = Ir("nb-nav-list"), o = this.visible(), s = this.level();
    let l = null;
    o.forEach((u, p) => {
      var S, C;
      u.section && u.section !== l && i.append(Ae("nb-nav-group", u.section)), l = u.section;
      const h = document.createElement("div");
      h.className = "nb-nav-item" + (p === s.selected ? " nb-sel" : "") + (!u.fit && !((S = u.value) != null && S.deeper) ? " nb-no" : ""), h.setAttribute("role", "option"), h.setAttribute("aria-selected", String(p === s.selected)), h.dataset.insert = u.insert, u.value && (h.dataset.path = u.value.path), u.function && (h.dataset.function = u.function);
      const m = fd[u.kind], y = Ae("nb-nav-icon", m.badge);
      if (y.style.background = m.color, y.title = m.name, h.dataset.kind = u.kind, h.append(y, Ae("nb-nav-name", u.label), Ae("nb-nav-type" + (u.fit ? " nb-fit" : ""), Kx(u) + (u.fit ? " ✓" : ""))), (C = u.value) != null && C.expandable) {
        const N = Ae("nb-nav-more", "›");
        N.title = "Members (→)", N.onclick = (d) => {
          d.stopPropagation(), s.selected = p, this.down(u);
        }, h.append(N);
      }
      h.onclick = () => this.accept(u), i.append(h);
    }), o.length || i.append(Ae("nb-nav-empty", "nothing fits here")), r.append(i, this.details(o[s.selected])), t.append(r), t.append(Ae("nb-nav-help", "↑↓ move · → members · ← back · Enter/Tab insert · Esc close")), this.editor.layoutContentWidget(this.widget);
    const a = () => {
      const u = i.querySelector(".nb-sel");
      u && (u.offsetTop < i.scrollTop ? i.scrollTop = u.offsetTop : u.offsetTop + u.offsetHeight > i.scrollTop + i.clientHeight && (i.scrollTop = u.offsetTop + u.offsetHeight - i.clientHeight));
    };
    a(), requestAnimationFrame(
      () => requestAnimationFrame(() => {
        const u = t.getBoundingClientRect(), p = Math.max(u.bottom - window.innerHeight, -u.top) + 4;
        p <= 4 || !i.isConnected || (i.style.maxHeight = `${Math.max(88, i.clientHeight - p)}px`, a());
      })
    );
  }
}
let Qx = 0;
function dt(e, t, n = "") {
  const r = Ir("nb-nav-dline" + (n ? " " + n : ""));
  return r.append(Ae("nb-nav-dlabel", e), Ae("nb-nav-dvalue", t)), r;
}
function Ir(e) {
  const t = document.createElement("div");
  return t.className = e, t;
}
function Ae(e, t) {
  const n = document.createElement("span");
  return n.className = e, n.textContent = t, n;
}
function gd(e) {
  const t = document.createElement("code");
  return t.textContent = e, t;
}
const Yx = `
.nb-nav{width:auto;max-width:90vw;border:1px solid #c8d0d8;border-radius:4px;background:#fff;box-shadow:0 2px 8px rgba(0,0,0,.16);font:12px var(--bviz-sans,sans-serif);color:#17202a;overflow:hidden}
.nb-nav-head{padding:3px 8px;border-bottom:1px solid #e6eaee;color:#6b7280;font-size:11px;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
.nb-nav-head code{font:11px var(--bviz-mono,monospace);color:#17202a}
.nb-nav-body{display:grid;grid-template-columns:minmax(240px,320px) 220px}
.nb-nav-list{position:relative;max-height:220px;overflow-y:auto;padding:2px 0;min-width:0}
.nb-nav-icon{flex:none;display:inline-flex;align-items:center;justify-content:center;width:14px;height:14px;border-radius:3px;color:#fff;font:600 9.5px/1 var(--bviz-sans,sans-serif)}
.nb-nav-details{border-left:1px solid #e6eaee;padding:6px 8px;display:flex;flex-direction:column;gap:4px;min-width:0;background:#fafbfc;font-size:11.5px}
.nb-nav-details code{font:11.5px var(--bviz-mono,monospace);background:#eef2f5;padding:1px 4px;border-radius:3px;overflow-wrap:anywhere}
/* After the details pane's own rules, so it wins. */
@media (max-width:640px){.nb-nav-body{grid-template-columns:minmax(240px,320px)}.nb-nav-details{display:none}}
.nb-nav-dkind{color:#6b7280;font-size:10.5px;text-transform:uppercase;letter-spacing:.05em}
.nb-nav-dline{display:flex;gap:6px;align-items:baseline}
.nb-nav-dlabel{color:#8a939c;min-width:52px;flex:none}
.nb-nav-dvalue{overflow-wrap:anywhere;font-family:var(--bviz-mono,monospace)}
.nb-nav-dline.nb-fit .nb-nav-dvalue{color:#1d7a4b}
.nb-nav-dline.nb-no-fit .nb-nav-dvalue{color:#8a939c}
.nb-nav-group{display:block;padding:4px 8px 1px;font-size:10px;font-weight:600;letter-spacing:.05em;text-transform:uppercase;color:#8a939c}
.nb-nav-item{display:flex;align-items:center;gap:8px;padding:2px 8px;font:12px/18px var(--bviz-mono,monospace);cursor:pointer}
.nb-nav-item:hover{background:#f1f4f6}
.nb-nav-item.nb-sel{background:#d6ebff}
.nb-nav-item.nb-no{opacity:.5}
.nb-nav-name{flex:1;min-width:0;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}
.nb-nav-type{color:#6b7280;font-size:11px;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;max-width:55%}
.nb-nav-type.nb-fit{color:#1d7a4b}
.nb-nav-more{color:#6b7280;padding:0 2px;font-weight:600}
.nb-nav-more:hover{color:#17202a}
.nb-nav-empty{display:block;color:#9aa3ad;padding:4px 8px}
.nb-nav.nb-nav-call{width:300px;display:flex;flex-direction:column}
.nb-nav-help{display:block;padding:2px 8px;border-top:1px solid #e6eaee;color:#8a939c;font-size:10.5px}
`, uo = `
<symbol id="nb-i-declare" viewBox="0 0 24 24"><rect x="3.5" y="6.5" width="12" height="12" rx="2.5" fill="#f1f5f9" stroke="#475569" stroke-width="1.8"/><circle cx="17.5" cy="6.5" r="4.6" fill="#475569"/><path d="M17.5 4.2v4.6M15.2 6.5h4.6" stroke="#fff" stroke-width="1.6" stroke-linecap="round"/></symbol>
<symbol id="nb-i-assign" viewBox="0 0 24 24"><rect x="4" y="5" width="16" height="14" rx="3" fill="#475569"/><path d="M8.5 10.3h7M8.5 13.7h7" stroke="#fff" stroke-width="2" stroke-linecap="round"/></symbol>
<symbol id="nb-i-expr" viewBox="0 0 24 24"><circle cx="12" cy="12" r="4.5" fill="#475569"/></symbol>
<symbol id="nb-i-call" viewBox="0 0 24 24"><rect x="3" y="5" width="18" height="14" rx="4" fill="#eff6ff" stroke="#2563eb" stroke-width="1.8"/><text x="12" y="16.3" text-anchor="middle" font-family="Georgia, 'Times New Roman', serif" font-style="italic" font-weight="700" font-size="12.5" fill="#2563eb">f</text></symbol>
<symbol id="nb-i-check" viewBox="0 0 24 24"><rect x="3" y="5" width="18" height="14" rx="4" fill="#eff6ff" stroke="#2563eb" stroke-width="1.8"/><text x="12" y="16.3" text-anchor="middle" font-family="Georgia, 'Times New Roman', serif" font-style="italic" font-weight="700" font-size="12.5" fill="#2563eb">f</text><circle cx="19.5" cy="18.5" r="4" fill="#b42318"/><path d="M19.5 16.4v2.4M18.3 18.8l1.2 1.4 1.2-1.4" stroke="#fff" stroke-width="1.3" fill="none" stroke-linecap="round"/></symbol>
<symbol id="nb-i-web" viewBox="0 0 24 24"><rect x="1" y="1" width="22" height="22" rx="6" fill="#eff6ff" fill-opacity="0.92"/><circle cx="12" cy="12" r="8.2" fill="#eff6ff" stroke="#2563eb" stroke-width="1.7"/><path d="M3.8 12h16.4M12 3.8c-3.2 3.6-3.2 12.8 0 16.4M12 3.8c3.2 3.6 3.2 12.8 0 16.4" fill="none" stroke="#2563eb" stroke-width="1.3"/></symbol>
<symbol id="nb-i-db" viewBox="0 0 24 24"><rect x="1" y="1" width="22" height="22" rx="6" fill="#eff6ff" fill-opacity="0.92"/><ellipse cx="12" cy="6.5" rx="7" ry="2.8" fill="#eff6ff" stroke="#2563eb" stroke-width="1.7"/><path d="M5 6.5v11c0 1.5 3.1 2.8 7 2.8s7-1.3 7-2.8v-11M5 12c0 1.5 3.1 2.8 7 2.8s7-1.3 7-2.8" fill="none" stroke="#2563eb" stroke-width="1.7"/></symbol>
<symbol id="nb-i-queue" viewBox="0 0 24 24"><rect x="1" y="1" width="22" height="22" rx="6" fill="#eff6ff" fill-opacity="0.92"/><rect x="3.5" y="4.5" width="17" height="4" rx="2" fill="#2563eb"/><rect x="3.5" y="10" width="17" height="4" rx="2" fill="#93b4f5"/><rect x="3.5" y="15.5" width="17" height="4" rx="2" fill="#c9d9fb"/></symbol>
<symbol id="nb-i-mail" viewBox="0 0 24 24"><rect x="1" y="1" width="22" height="22" rx="6" fill="#eff6ff" fill-opacity="0.92"/><rect x="3" y="5.5" width="18" height="13" rx="2.5" fill="#eff6ff" stroke="#2563eb" stroke-width="1.7"/><path d="M3.5 6.5l8.5 6.3 8.5-6.3" fill="none" stroke="#2563eb" stroke-width="1.5"/></symbol>
<symbol id="nb-i-ai" viewBox="0 0 24 24"><rect x="1" y="1" width="22" height="22" rx="6" fill="#eff6ff" fill-opacity="0.92"/><path d="M12 3l2.2 6 6 2.2-6 2.2-2.2 6-2.2-6-6-2.2 6-2.2z" fill="#eff6ff" stroke="#2563eb" stroke-width="1.6" stroke-linejoin="round"/><circle cx="18.5" cy="5" r="1.6" fill="#2563eb"/></symbol>
<symbol id="nb-i-plug" viewBox="0 0 24 24"><rect x="1" y="1" width="22" height="22" rx="6" fill="#eff6ff" fill-opacity="0.92"/><path d="M9 3.5v4M15 3.5v4M6.5 7.5h11v3.5a5.5 5.5 0 0 1-11 0zM12 16.5v4" fill="#eff6ff" stroke="#2563eb" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"/></symbol>
<symbol id="nb-i-res" viewBox="0 0 24 24"><rect x="4" y="6" width="16" height="12" rx="3" fill="#2563eb"/><path d="M13.8 8.6l-3.6 6.8" stroke="#fff" stroke-width="1.9" stroke-linecap="round"/><circle cx="16.3" cy="14.6" r="1.1" fill="#fff"/><circle cx="7.7" cy="9.4" r="1.1" fill="#fff"/></symbol>
<symbol id="nb-i-op" viewBox="0 0 24 24"><rect x="4" y="6" width="16" height="12" rx="3" fill="#2563eb"/><path d="M8.5 12h7M12.8 9.3l2.7 2.7-2.7 2.7" fill="none" stroke="#fff" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"/></symbol>
<symbol id="nb-i-new" viewBox="0 0 24 24"><rect x="1" y="1" width="22" height="22" rx="6" fill="#eff6ff" fill-opacity="0.92"/><circle cx="12" cy="12" r="8.2" fill="#eff6ff" stroke="#2563eb" stroke-width="1.7"/><path d="M3.8 12h16.4M12 3.8c-3.2 3.6-3.2 12.8 0 16.4M12 3.8c3.2 3.6 3.2 12.8 0 16.4" fill="none" stroke="#2563eb" stroke-width="1.3"/><circle cx="19" cy="5" r="4.4" fill="#15803d"/><path d="M19 2.8v4.4M16.8 5h4.4" stroke="#fff" stroke-width="1.6" stroke-linecap="round"/></symbol>
<symbol id="nb-i-if" viewBox="0 0 24 24"><path d="M12 2.8l9.2 9.2-9.2 9.2L2.8 12z" fill="#fff7ed" stroke="#b45309" stroke-width="1.8" stroke-linejoin="round"/></symbol>
<symbol id="nb-i-match" viewBox="0 0 24 24"><path d="M12 2.8l9.2 9.2-9.2 9.2L2.8 12z" fill="#fff7ed" stroke="#b45309" stroke-width="1.8" stroke-linejoin="round"/><path d="M8.5 12h7M12 8.5v7" stroke="#b45309" stroke-width="1.6" stroke-linecap="round"/></symbol>
<symbol id="nb-i-foreach" viewBox="0 0 24 24"><circle cx="12" cy="12" r="9" fill="#f5f3ff" stroke="#7c3aed" stroke-width="1.7"/><path d="M16.2 9.2a5 5 0 1 0 .6 4.6" fill="none" stroke="#7c3aed" stroke-width="1.7" stroke-linecap="round"/><path d="M16.9 6.3v3.3h-3.3" fill="none" stroke="#7c3aed" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"/><circle cx="11.5" cy="12" r="1.4" fill="#7c3aed"/></symbol>
<symbol id="nb-i-while" viewBox="0 0 24 24"><circle cx="12" cy="12" r="9" fill="#f5f3ff" stroke="#7c3aed" stroke-width="1.7"/><path d="M16.2 9.2a5 5 0 1 0 .6 4.6" fill="none" stroke="#7c3aed" stroke-width="1.7" stroke-linecap="round"/><path d="M16.9 6.3v3.3h-3.3" fill="none" stroke="#7c3aed" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"/><path d="M11.5 9.8l2.2 2.2-2.2 2.2-2.2-2.2z" fill="#7c3aed"/></symbol>
<symbol id="nb-i-guard" viewBox="0 0 24 24"><path d="M12 2.8l7.5 2.9v5.6c0 4.6-3.1 7.9-7.5 9.4-4.4-1.5-7.5-4.8-7.5-9.4V5.7z" fill="#f0fdfa" stroke="#0f766e" stroke-width="1.8" stroke-linejoin="round"/></symbol>
<symbol id="nb-i-transaction" viewBox="0 0 24 24"><path d="M12 2.8l7.5 2.9v5.6c0 4.6-3.1 7.9-7.5 9.4-4.4-1.5-7.5-4.8-7.5-9.4V5.7z" fill="#f0fdfa" stroke="#0f766e" stroke-width="1.8" stroke-linejoin="round"/><path d="M8.6 11.8l2.4 2.4 4.4-4.6" fill="none" stroke="#0f766e" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"/></symbol>
<symbol id="nb-i-retry" viewBox="0 0 24 24"><path d="M12 2.8l7.5 2.9v5.6c0 4.6-3.1 7.9-7.5 9.4-4.4-1.5-7.5-4.8-7.5-9.4V5.7z" fill="#f0fdfa" stroke="#0f766e" stroke-width="1.8" stroke-linejoin="round"/><path d="M14.8 9.6a3.6 3.6 0 1 0 .4 3.3" fill="none" stroke="#0f766e" stroke-width="1.6" stroke-linecap="round"/><path d="M15.3 7.6v2.4h-2.4" fill="none" stroke="#0f766e" stroke-width="1.5" stroke-linecap="round"/></symbol>
<symbol id="nb-i-lock" viewBox="0 0 24 24"><rect x="5" y="10.5" width="14" height="10" rx="2.2" fill="#f0fdfa" stroke="#0f766e" stroke-width="1.8"/><path d="M8.5 10.5V8a3.5 3.5 0 0 1 7 0v2.5" fill="none" stroke="#0f766e" stroke-width="1.8"/></symbol>
<symbol id="nb-i-return" viewBox="0 0 24 24"><circle cx="12" cy="12" r="7.3" fill="#fff" stroke="#15803d" stroke-width="3.4"/></symbol>
<symbol id="nb-i-fail" viewBox="0 0 24 24"><circle cx="12" cy="12" r="7.3" fill="#fff" stroke="#b42318" stroke-width="3"/><path d="M13 8l-2.8 4.2h3l-2 3.8" fill="none" stroke="#b42318" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"/></symbol>
<symbol id="nb-i-trap" viewBox="0 0 24 24"><path d="M5.5 10.5v1.5a6.5 6.5 0 0 0 13 0v-1.5" fill="#fef2f2" stroke="#b42318" stroke-width="1.9" stroke-linecap="round"/><path d="M5.5 10.5h13" stroke="#b42318" stroke-width="1.9" stroke-linecap="round"/><circle cx="12" cy="5.5" r="2.4" fill="#b42318"/><path d="M12 8.6v1.2" stroke="#b42318" stroke-width="1.4" stroke-linecap="round" stroke-dasharray="0.6 1.4"/></symbol>
<symbol id="nb-i-panic" viewBox="0 0 24 24"><circle cx="12" cy="12" r="8.5" fill="#b42318"/><path d="M12 7.5v5.5" stroke="#fff" stroke-width="2.2" stroke-linecap="round"/><circle cx="12" cy="16.3" r="1.3" fill="#fff"/></symbol>
<symbol id="nb-i-break" viewBox="0 0 24 24"><path d="M5 12h12M13 7.5l4.5 4.5-4.5 4.5" fill="none" stroke="#475569" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/><path d="M20 6v12" stroke="#475569" stroke-width="2" stroke-linecap="round"/></symbol>
<symbol id="nb-i-start" viewBox="0 0 24 24"><circle cx="12" cy="12" r="5" fill="#0f766e"/></symbol>
<symbol id="nb-i-end" viewBox="0 0 24 24"><path d="M6 12h12" stroke="#0f766e" stroke-width="3" stroke-linecap="round"/></symbol>
<symbol id="nb-i-wstart" viewBox="0 0 24 24"><circle cx="12" cy="12" r="8" fill="#eef2ff" stroke="#4338ca" stroke-width="1.6"/></symbol>
<symbol id="nb-i-wend" viewBox="0 0 24 24"><circle cx="12" cy="12" r="7.3" fill="#eef2ff" stroke="#4338ca" stroke-width="3.4"/></symbol>
<symbol id="nb-i-receive" viewBox="0 0 24 24"><circle cx="12" cy="12" r="9" fill="#eef2ff" stroke="#4338ca" stroke-width="1.6"/><circle cx="12" cy="12" r="7" fill="none" stroke="#4338ca" stroke-width="1"/><rect x="7.5" y="9" width="9" height="6.5" rx="1" fill="#fff" stroke="#4338ca" stroke-width="1.3"/><path d="M7.8 9.4l4.2 3.1 4.2-3.1" fill="none" stroke="#4338ca" stroke-width="1.2"/></symbol>
<symbol id="nb-i-send" viewBox="0 0 24 24"><circle cx="12" cy="12" r="9" fill="#4338ca"/><rect x="7.5" y="9" width="9" height="6.5" rx="1" fill="#fff"/><path d="M7.8 9.4l4.2 3.1 4.2-3.1" fill="none" stroke="#4338ca" stroke-width="1.2"/></symbol>
<symbol id="nb-i-activity" viewBox="0 0 24 24"><rect x="2.5" y="4.5" width="19" height="15" rx="4" fill="#eef2ff" stroke="#4338ca" stroke-width="1.7"/><circle cx="12" cy="12" r="2.4" fill="none" stroke="#4338ca" stroke-width="1.6"/><path d="M12 7.6v1.6M12 14.8v1.6M7.6 12h1.6M14.8 12h1.6M8.9 8.9l1.1 1.1M14 14l1.1 1.1M8.9 15.1l1.1-1.1M14 10l1.1-1.1" stroke="#4338ca" stroke-width="1.4" stroke-linecap="round"/></symbol>
<symbol id="nb-i-human" viewBox="0 0 24 24"><rect x="2.5" y="4.5" width="19" height="15" rx="4" fill="#eef2ff" stroke="#4338ca" stroke-width="1.7"/><circle cx="12" cy="10" r="2.6" fill="#4338ca"/><path d="M7.5 17c.6-2.6 2.4-3.9 4.5-3.9s3.9 1.3 4.5 3.9" fill="#4338ca"/></symbol>
<symbol id="nb-i-timer" viewBox="0 0 24 24"><circle cx="12" cy="12" r="9" fill="#eef2ff" stroke="#4338ca" stroke-width="1.6"/><circle cx="12" cy="12" r="6.2" fill="#fff" stroke="#4338ca" stroke-width="1.2"/><path d="M12 8.2V12l2.6 1.6" fill="none" stroke="#4338ca" stroke-width="1.6" stroke-linecap="round"/></symbol>
<symbol id="nb-i-subflow" viewBox="0 0 24 24"><rect x="2.5" y="4.5" width="19" height="15" rx="4" fill="#eef2ff" stroke="#4338ca" stroke-width="2.6"/><rect x="9.5" y="13.2" width="5" height="5" rx="1" fill="#fff" stroke="#4338ca" stroke-width="1.3"/><path d="M12 14.5v2.4M10.8 15.7h2.4" stroke="#4338ca" stroke-width="1.2" stroke-linecap="round"/></symbol>
<symbol id="nb-i-map" viewBox="0 0 24 24"><rect x="2.5" y="4.5" width="5.5" height="15" rx="1.6" fill="#ecfeff" stroke="#0e7490" stroke-width="1.6"/><rect x="16" y="4.5" width="5.5" height="15" rx="1.6" fill="#ecfeff" stroke="#0e7490" stroke-width="1.6"/><path d="M8 8.5c4 0 4 7 8 7M8 15.5c4 0 4-7 8-7M8 12h8" fill="none" stroke="#0e7490" stroke-width="1.4"/></symbol>
<symbol id="nb-i-arrow-r" viewBox="0 0 16 24"><path d="M2 12h10M9 8.5l3.5 3.5L9 15.5" fill="none" stroke="#94a3b8" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"/></symbol>
<symbol id="nb-i-arrow-l" viewBox="0 0 16 24"><path d="M14 12H4M7 8.5L3.5 12 7 15.5" fill="none" stroke="#94a3b8" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"/></symbol>
`, vd = 68, Gx = 11, na = 2, ft = (e) => 11 + Gx * Math.min(e, na), qx = [
  [/^(http|graphql|websocket|grpc|websub|soap|salesforce|github|stripe|twilio|slack)$/, "web"],
  [/^(sql|mysql|postgresql|mssql|oracledb|java\.jdbc|mongodb|redis|persist|aws\.dynamodb|cassandra|snowflake)$/, "db"],
  [/^(kafka|rabbitmq|nats|java\.jms|ibm\.ibmmq|asb|aws\.sqs|mqtt|googleapis\.pubsub)$/, "queue"],
  [/^(email|smtp|googleapis\.gmail)$/, "mail"],
  [/^(ai|openai|anthropic|mistral|azure\.openai|ollama)$/, "ai"]
];
function oc(e) {
  var n;
  const t = (e ?? "").split(":")[0].toLowerCase();
  return ((n = qx.find(([r]) => r.test(t))) == null ? void 0 : n[1]) ?? "plug";
}
const Pn = {
  rail: "#8fbfbb",
  data: "#64748b",
  call: "#2563eb",
  decide: "#b45309",
  loop: "#7c3aed",
  guard: "#0f766e",
  end: "#15803d",
  error: "#b42318",
  flow: "#4338ca",
  mapping: "#0e7490"
}, fo = {
  variable: "data",
  assign: "data",
  expression: "data",
  break: "data",
  continue: "data",
  call: "call",
  resource: "call",
  remote: "call",
  connection: "call",
  start: "call",
  wait: "call",
  commit: "call",
  rollback: "call",
  fork: "call",
  worker: "call",
  if: "decide",
  match: "decide",
  while: "loop",
  foreach: "loop",
  do: "guard",
  lock: "guard",
  transaction: "guard",
  retry: "guard",
  return: "end",
  fail: "error",
  panic: "error",
  trap: "error",
  activity: "flow",
  human: "flow",
  subflow: "flow",
  timer: "flow",
  receive: "flow",
  send: "flow",
  mapping: "mapping"
}, po = {
  variable: "new variable",
  assign: "assignment",
  expression: "statement",
  call: "function call",
  resource: "resource access",
  remote: "remote operation",
  connection: "new connection",
  start: "start (async call)",
  wait: "wait",
  commit: "commit",
  rollback: "rollback",
  if: "if (one of two)",
  match: "match (one of many)",
  while: "while loop",
  foreach: "foreach loop",
  do: "do / on fail",
  lock: "lock",
  transaction: "transaction",
  retry: "retry",
  return: "return",
  fail: "fail (ends with an error)",
  panic: "panic",
  trap: "trap (a panic as an error)",
  break: "break",
  continue: "continue",
  fork: "fork",
  worker: "worker",
  activity: "activity",
  human: "human task",
  subflow: "calls a workflow",
  timer: "timer",
  receive: "waits for a message",
  send: "sends a message",
  mapping: "data mapping"
}, sc = {
  variable: "declare",
  assign: "assign",
  expression: "expr",
  break: "break",
  continue: "break",
  call: "call",
  start: "call",
  wait: "call",
  commit: "call",
  rollback: "call",
  fork: "call",
  worker: "call",
  if: "if",
  match: "match",
  foreach: "foreach",
  while: "while",
  do: "guard",
  transaction: "transaction",
  retry: "retry",
  lock: "lock",
  return: "return",
  fail: "fail",
  panic: "panic",
  trap: "trap",
  activity: "activity",
  human: "human",
  subflow: "subflow",
  timer: "timer",
  receive: "receive",
  send: "send",
  mapping: "map"
}, nl = /* @__PURE__ */ new Set(["while", "foreach"]), Xx = /* @__PURE__ */ new Set(["call", "resource", "remote", "activity", "human", "subflow", "start", "wait", "commit"]);
function yd(e) {
  return { symbol: sc[e] ?? "expr", colour: Pn[fo[e] ?? "data"] };
}
function xd() {
  if (document.getElementById("nb-rail-symbols")) return;
  const e = document.createElementNS("http://www.w3.org/2000/svg", "svg");
  e.id = "nb-rail-symbols", e.setAttribute("aria-hidden", "true"), e.style.cssText = "position:absolute;width:0;height:0;overflow:hidden", e.innerHTML = `<defs>${uo}</defs>`, document.body.appendChild(e);
}
function zh(e) {
  return e.connector && (e.kind === "resource" || e.kind === "remote" || e.kind === "connection") ? oc(e.connector.type) : sc[e.kind] ?? "expr";
}
const jh = "nb.rail.mode", rl = 16;
function Zx() {
  try {
    const e = localStorage.getItem(jh);
    return e === "collapsed" || e === "sidebar" ? e : "rail";
  } catch {
    return "rail";
  }
}
const Kn = (e, t, n, r = 20, i = r) => `<use href="#nb-i-${e}" x="${t - i / 2}" y="${n - r / 2}" width="${i}" height="${r}"/>`;
function Jx(e, t, n) {
  var i;
  const r = [];
  return e.kind === "resource" || e.kind === "remote" || e.kind === "connection" ? (r.push(Kn(oc((i = e.connector) == null ? void 0 : i.type), t, n)), e.kind === "connection" ? r.push(`<circle cx="${t + 7}" cy="${n - 7}" r="4.4" fill="#15803d"/><path d="M${t + 7} ${n - 9.2}v4.4M${t + 4.8} ${n - 7}h4.4" stroke="#fff" stroke-width="1.6" stroke-linecap="round"/>`) : r.push(Kn("arrow-r", t + 15, n, 18, 11), Kn(e.kind === "resource" ? "res" : "op", t + 28, n, 18))) : r.push(Kn(sc[e.kind] ?? "expr", t, n)), e.checked && Xx.has(e.kind) && r.push(`<circle cx="${t + 7}" cy="${n + 7}" r="3.8" fill="#b42318" stroke="#fff" stroke-width="1"/><path d="M${t + 7} ${n + 5.2}v2.2M${t + 5.9} ${n + 7.4}l1.1 1.3 1.1-1.3" stroke="#fff" stroke-width="1.1" fill="none" stroke-linecap="round"/>`), r.join("");
}
const bd = "nb-rail-style", eb = `
.nb-rail-svg{position:absolute;pointer-events:none;overflow:visible}
.nb-rail-tip{position:absolute;z-index:30;pointer-events:none;padding:3px 8px;border:1px solid #d0d7de;border-radius:4px;background:#fff;box-shadow:0 2px 8px rgba(0,0,0,.12);font:12px var(--bviz-sans,system-ui);white-space:nowrap;color:#1f2328}
.nb-rail-tip b{font-weight:600}
.nb-rail-tip code{font:11.5px var(--bviz-mono,monospace);color:#57606a}
.monaco-editor .margin-view-overlays .cldr.nb-rail-i{cursor:pointer}
.nb-rail-tools{position:absolute;bottom:6px;right:3px;display:flex;gap:3px;pointer-events:auto}
.nb-rail-tools button{width:20px;height:20px;padding:0;border:1px solid #cbd5e1;border-radius:5px;background:#fff;color:#475569;font:12px/1 var(--bviz-sans,system-ui);cursor:pointer;display:flex;align-items:center;justify-content:center}
.nb-rail-tools button:hover{background:#f1f5f9}
.nb-rail-tools button:focus-visible{outline:2px solid #0b7a75;outline-offset:1px}
.nb-rail-card{padding:10px 12px;min-width:240px;max-width:380px;display:flex;flex-direction:column;gap:6px;font:12px var(--bviz-sans,system-ui)}
.nb-rail-card-head{display:flex;align-items:center;gap:8px;font-weight:600;font-size:13px}
.nb-rail-card code{font:11.5px var(--bviz-mono,monospace);color:#334155;background:#f8fafc;border-radius:4px;padding:3px 6px;white-space:pre;overflow:hidden;text-overflow:ellipsis}
.nb-rail-card dl{margin:0;display:grid;grid-template-columns:auto 1fr;gap:2px 10px;color:#475569}
.nb-rail-card dt{color:#64748b}
.nb-rail-card dd{margin:0;color:#0f172a}
.nb-rail-card-actions{display:flex;gap:6px;margin-top:2px}
.nb-rail-card-actions button{padding:3px 10px;border:1px solid #c9d1d9;border-radius:5px;background:#fff;font:12px var(--bviz-sans,system-ui);cursor:pointer}
.nb-rail-card-actions button[data-card="lowcode"]{border-color:#2563eb;color:#1e40af}
/* The fold arrows keep the right end of the column the rail takes. */
.monaco-editor .margin-view-overlays [class*="codicon-folding-"]{justify-content:flex-end;padding-right:1px}
`;
function tb() {
  if (document.getElementById(bd)) return;
  const e = document.createElement("style");
  e.id = bd, e.textContent = eb, document.head.appendChild(e);
}
class nb {
  constructor(t, n, r) {
    this.editor = t, this.monaco = n, this.source = r, this.functions = [], this.starts = /* @__PURE__ */ new Map(), this.timer = null, this.frame = 0, this.generation = 0, this.disposables = [], this.mode = Zx(), this.width = this.mode === "collapsed" ? rl : vd, this.listeners = /* @__PURE__ */ new Set(), this.card = null, this.pressed = null, this.selecting = null, tb(), this.resize(), this.decorations = t.createDecorationsCollection(), this.svg = document.createElementNS("http://www.w3.org/2000/svg", "svg"), this.svg.classList.add("nb-rail-svg"), this.svg.setAttribute("aria-hidden", "true");
    const i = document.createElement("div");
    i.style.cssText = "position:absolute;top:0;pointer-events:none", i.appendChild(this.svg), this.widget = { getId: () => "nb-rail", getDomNode: () => i, getPosition: () => null }, t.addOverlayWidget(this.widget), this.tip = document.createElement("div"), this.tip.className = "nb-rail-tip", this.tip.style.display = "none", i.appendChild(this.tip), this.tools = document.createElement("div"), this.tools.className = "nb-rail-tools", i.appendChild(this.tools), this.renderTools();
    const o = () => this.redraw();
    this.disposables.push(
      t.onDidChangeModelContent(() => this.schedule()),
      t.onDidChangeModel(() => this.schedule(0)),
      t.onDidScrollChange(o),
      t.onDidLayoutChange(() => {
        this.resize(), o();
      }),
      t.onDidChangeCursorPosition(o),
      t.onDidChangeHiddenAreas(o),
      t.onMouseMove((s) => {
        this.selecting !== null && s.event.leftButton && s.target.position && this.selectLines(this.selecting, s.target.position.lineNumber), this.hover(s);
      }),
      t.onMouseLeave(() => this.tip.style.display = "none"),
      // A click on an icon (a press not dragged) opens the step's card.
      t.onMouseDown((s) => {
        var u;
        const l = (u = s.target.position) == null ? void 0 : u.lineNumber, a = this.band(s);
        if (this.pressed = a === "rail" && l && this.stepAt(l) ? { line: l, x: s.event.posx, y: s.event.posy } : null, a === "numbers" && l) {
          const p = this.editor.getSelection();
          this.selecting = s.event.shiftKey && p ? p.getStartPosition().lineNumber : l, this.selectLines(this.selecting, l), s.event.preventDefault();
        }
      }),
      t.onMouseUp((s) => {
        const l = this.pressed;
        this.pressed = null, this.selecting = null, l && Math.abs(s.event.posx - l.x) < 4 && Math.abs(s.event.posy - l.y) < 4 && this.openCard(l.line);
      }),
      t.onDidChangeModelContent(() => {
        var s;
        return (s = this.card) == null ? void 0 : s.close();
      })
    ), this.schedule(0);
  }
  dispose() {
    var t;
    (t = this.card) == null || t.close(), this.listeners.clear(), this.timer && clearTimeout(this.timer), cancelAnimationFrame(this.frame), this.generation++, this.decorations.clear(), this.editor.removeOverlayWidget(this.widget), this.disposables.forEach((n) => n.dispose());
  }
  /** The mode and the functions' steps, for the side bar. */
  get state() {
    return { mode: this.mode, functions: this.functions };
  }
  /** Called when the mode or the steps change; returns the unsubscribe. */
  subscribe(t) {
    return this.listeners.add(t), () => this.listeners.delete(t);
  }
  setMode(t) {
    if (t !== this.mode) {
      this.mode = t;
      try {
        localStorage.setItem(jh, t);
      } catch {
      }
      this.width = t === "collapsed" ? rl : vd, this.resize(), this.renderTools(), this.redraw(), this.listeners.forEach((n) => n());
    }
  }
  /** The buttons at the column's foot: collapse or expand, and the side bar. */
  renderTools() {
    const t = (n, r, i) => {
      const o = document.createElement("button");
      return o.type = "button", o.textContent = r, o.title = n, o.setAttribute("aria-label", n), o.dataset.rail = i, o.onmousedown = (s) => s.preventDefault(), o.onclick = () => this.setMode(i), o;
    };
    this.tools.replaceChildren(
      ...this.mode === "collapsed" ? [t("Show the flow rail", "›", "rail")] : [
        t("Collapse the flow rail", "‹", "collapsed"),
        this.mode === "sidebar" ? t("Close the side bar", "×", "rail") : t("Show the steps in a side bar", "☰", "sidebar")
      ]
    );
  }
  /** The width of the line numbers drawn after the rail: the longest number and room around it. */
  numbersWidth() {
    var r;
    const t = ((r = this.editor.getModel()) == null ? void 0 : r.getLineCount()) ?? 1, n = this.editor.getOption(this.monaco.editor.EditorOption.fontInfo).typicalHalfwidthCharacterWidth;
    return Math.ceil(Math.max(2, String(t).length) * n) + 12;
  }
  /** The column: the rail, then the line numbers (Monaco's own are off: they would come before the rail). Set only when it differs, since setting it lays the editor out again. */
  resize() {
    const t = this.monaco.editor.EditorOption, n = this.width + this.numbersWidth();
    this.editor.getOption(t.lineNumbers).renderType !== this.monaco.editor.RenderLineNumbersType.Off && this.editor.updateOptions({ lineNumbers: "off" }), this.editor.getOption(t.lineDecorationsWidth) !== n && this.editor.updateOptions({ lineDecorationsWidth: n });
  }
  /** Where in the column a mouse event is: on the rail, on the line numbers, or elsewhere. */
  band(t) {
    if (t.target.type !== this.monaco.editor.MouseTargetType.GUTTER_LINE_DECORATIONS) return null;
    const n = t.event.browserEvent.clientX - this.editor.getDomNode().getBoundingClientRect().left - this.editor.getLayoutInfo().decorationsLeft;
    return n < this.width ? "rail" : n < this.width + this.numbersWidth() ? "numbers" : null;
  }
  /** Selects whole lines from `from` to `to` (1-based), the cursor at `to`. */
  selectLines(t, n) {
    const r = this.editor.getModel();
    if (!r) return;
    const [i, o] = t <= n ? [t, n] : [n, t], s = o < r.getLineCount() ? { line: o + 1, column: 1 } : { line: o, column: r.getLineMaxColumn(o) }, l = new this.monaco.Selection(i, 1, s.line, s.column);
    this.editor.setSelection(t <= n ? l : this.monaco.Selection.createWithDirection(i, 1, s.line, s.column, this.monaco.SelectionDirection.RTL));
  }
  /** The step starting on a line (1-based), if any. */
  stepAt(t) {
    return this.starts.get(t - 1);
  }
  schedule(t = 300) {
    this.timer && clearTimeout(this.timer), this.timer = setTimeout(() => void this.refresh(), t);
  }
  async refresh() {
    const t = this.editor.getModel();
    if (!t) return;
    const n = ++this.generation, r = t.getVersionId();
    let i;
    try {
      i = await this.source.query(t.getValue(), "editor.rail", {});
    } catch {
      return;
    }
    n !== this.generation || t.getVersionId() !== r || (this.functions = i.functions, this.mark(), this.redraw(), this.listeners.forEach((o) => o()));
  }
  /** The line decorations under the drawing: mouse targets, and the kinds for checks. */
  mark() {
    const t = [];
    this.starts.clear();
    const n = (i, o) => t.push({ range: new this.monaco.Range(i + 1, 1, i + 1, 1), options: { linesDecorationsClassName: ["nb-rail", ...o].join(" ") } }), r = (i, o) => ["nb-rail-i", `nb-rail-k-${i}`, `nb-rail-x${Math.min(o, na)}`];
    for (const i of this.functions)
      if (!(i.last <= i.first)) {
        n(i.first, ["nb-rail-start"]);
        for (let o = i.first + 1; o < i.last; o++) {
          const s = Math.min(na, Math.max(0, ...i.steps.filter((h) => h.first < o && o < h.last).map((h) => h.depth + 1))), l = i.steps.find((h) => h.first === o), a = i.branches.find((h) => h.line === o), u = i.steps.find((h) => h.last === o && nl.has(h.kind)), p = [`nb-rail-l${s}`];
          l ? (this.starts.set(o, l), p.push(...r(l.kind, l.depth))) : a ? p.push(...r("branch", a.depth)) : u && p.push(...r("loop", u.depth + 1)), n(o, p);
        }
        n(i.last, ["nb-rail-end"]);
      }
    this.decorations.set(t);
  }
  redraw() {
    cancelAnimationFrame(this.frame), this.frame = requestAnimationFrame(() => this.draw());
  }
  /** The drawing for the lines in view. */
  draw() {
    var d, f, v;
    const t = this.editor, n = t.getLayoutInfo(), r = t.getOption(this.monaco.editor.EditorOption.lineHeight), i = this.svg.parentElement, o = this.width + this.numbersWidth();
    this.resize(), i.style.left = `${n.decorationsLeft}px`, i.style.width = `${o}px`, i.style.height = `${n.height}px`, this.svg.setAttribute("width", String(o)), this.svg.dataset.railWidth = String(this.width), this.svg.setAttribute("height", String(n.height));
    const s = t.getScrollTop(), l = (k) => t.getTopForLineNumber(k + 1) - s + r / 2, a = (k) => {
      var E;
      return k > 0 && t.getTopForLineNumber(k + 2) - t.getTopForLineNumber(k + 1) < 1 && k + 1 < (((E = t.getModel()) == null ? void 0 : E.getLineCount()) ?? 0);
    }, u = t.getVisibleRanges(), p = (((d = u[0]) == null ? void 0 : d.startLineNumber) ?? 1) - 2, h = (((f = u[u.length - 1]) == null ? void 0 : f.endLineNumber) ?? 0) + 1, m = (((v = t.getPosition()) == null ? void 0 : v.lineNumber) ?? 0) - 1, y = [], S = t.getOption(this.monaco.editor.EditorOption.fontInfo), C = o - 6;
    for (const k of u)
      for (let E = k.startLineNumber; E <= k.endLineNumber; E++)
        y.push(`<text class="nb-rail-num" data-num="${E}" x="${C}" y="${l(E - 1)}" text-anchor="end" dominant-baseline="central" font-family="${S.fontFamily.replace(/"/g, "'")}" font-size="${S.fontSize}" fill="${E - 1 === m ? "#0b216f" : "#237893"}">${E}</text>`);
    const N = (k, E, x, z, j, P = !1) => {
      const M = Math.min(r / 2, (z - x) / 2);
      y.push(
        `<path d="M${k} ${x}C${k} ${x + M} ${E} ${x + M * 0.4} ${E} ${x + M}V${z - M}C${E} ${z - M * 0.4} ${k} ${z - M} ${k} ${z}" fill="none" stroke="${j}" stroke-width="1.6"${P ? ' stroke-dasharray="3 2"' : ""}/>`
      );
    };
    if (this.mode === "collapsed") {
      for (const k of this.functions)
        for (const E of k.steps)
          E.first < p || E.first > h || a(E.first) || y.push(`<circle data-line="${E.first}" data-kind="${E.kind}" cx="${rl / 2}" cy="${l(E.first)}" r="2.6" fill="${Pn[fo[E.kind] ?? "data"]}"/>`);
      this.svg.innerHTML = `<defs>${uo}</defs>` + y.join("");
      return;
    }
    for (const k of this.functions) {
      if (k.last <= k.first || k.last < p || k.first > h) continue;
      y.push(`<path d="M${ft(0)} ${l(k.first)}V${l(k.last)}" stroke="${Pn.rail}" stroke-width="2"/>`);
      for (const x of k.steps) {
        if (x.last <= x.first || x.last < p || x.first > h || !k.steps.some((j) => j.depth === x.depth + 1 && j.first > x.first && j.last < x.last)) continue;
        const z = Pn[fo[x.kind] ?? "data"];
        if (N(ft(x.depth), ft(x.depth + 1), l(x.first), l(x.last), z, nl.has(x.kind)), nl.has(x.kind) && l(x.last) - l(x.first) >= 2 * r) {
          const j = ft(x.depth + 1), P = l(x.last) - r * 0.55;
          y.push(`<path d="M${j - 4.5} ${P + 3}l4.5 -5.5 4.5 5.5" fill="none" stroke="${z}" stroke-width="2" stroke-linejoin="round" stroke-linecap="round"/>`);
        }
      }
      for (const x of k.branches) {
        if (x.line < p || x.line > h || a(x.line)) continue;
        const z = k.steps.find((D) => D.depth === x.depth && D.first < x.line && x.line < D.last), j = Pn[fo[(z == null ? void 0 : z.kind) ?? "if"] ?? "decide"], P = ft(x.depth + 1), M = l(x.line);
        y.push(`<path d="M${ft(x.depth)} ${M}H${P}" stroke="${j}" stroke-width="1.2" stroke-dasharray="2 2"/>`), y.push(`<path d="M${P} ${M - 3.5}l3.5 3.5-3.5 3.5-3.5-3.5z" fill="#fff" stroke="${j}" stroke-width="1.4"/>`);
      }
      y.push(Kn(k.workflow ? "wstart" : "start", ft(0), l(k.first), k.workflow ? 18 : 16)), y.push(Kn(k.workflow ? "wend" : "end", ft(0), l(k.last), k.workflow ? 18 : 16));
      const E = k.steps.filter((x) => x.first <= m && m <= x.last).sort((x, z) => z.depth - x.depth)[0];
      for (const x of k.steps)
        x.first < p || x.first > h || a(x.first) || (x === E && y.push(`<circle cx="${ft(x.depth)}" cy="${l(x.first)}" r="8.5" fill="#fff" stroke="${Pn.guard}" stroke-width="1.6" stroke-opacity=".9"/>`), y.push(`<g data-line="${x.first}" data-kind="${x.kind}"${x.connector ? ` data-connector="${oc(x.connector.type)}"` : ""}>${Jx(x, ft(x.depth), l(x.first))}</g>`));
    }
    this.svg.innerHTML = `<defs>${uo}</defs>` + y.join("");
  }
  /** The card of the step on a line (1-based): what it is, its code, a client call's connector and operation, and the low-code view. */
  openCard(t) {
    var S;
    const n = this.stepAt(t);
    if ((S = this.card) == null || S.close(), !n) return;
    this.tip.style.display = "none";
    const r = document.createElement("div");
    r.className = "nb-nav nb-rail-card", r.setAttribute("role", "dialog"), r.setAttribute("aria-label", `Step: ${po[n.kind] ?? n.kind}`);
    const i = document.createElement("div");
    i.className = "nb-rail-card-head";
    const o = document.createElementNS("http://www.w3.org/2000/svg", "svg");
    o.setAttribute("width", "20"), o.setAttribute("height", "20"), o.setAttribute("aria-hidden", "true"), o.innerHTML = `<defs>${uo}</defs><use href="#nb-i-${zh(n)}" width="20" height="20"/>`;
    const s = document.createElement("span");
    s.textContent = po[n.kind] ?? n.kind, i.append(o, s);
    const l = document.createElement("code");
    l.textContent = n.text, r.append(i, l);
    const a = [];
    if (n.connector && a.push(["Connection", `${n.connector.name}${n.connector.type ? ` (${n.connector.type})` : ""}`]), n.operation && a.push([n.kind === "resource" ? "Resource" : "Operation", n.operation]), n.checked && a.push(["May fail", "`check` ends the function with its error"]), n.last > n.first && a.push(["Lines", `${n.first + 1}–${n.last + 1}`]), a.length) {
      const C = document.createElement("dl");
      for (const [N, d] of a) {
        const f = document.createElement("dt");
        f.textContent = N;
        const v = document.createElement("dd");
        v.textContent = d, C.append(f, v);
      }
      r.appendChild(C);
    }
    const u = document.createElement("div");
    u.className = "nb-rail-card-actions";
    const p = () => {
      var C;
      this.editor.removeContentWidget(y), document.removeEventListener("mousedown", m, !0), ((C = this.card) == null ? void 0 : C.close) === p && (this.card = null);
    }, h = (C, N, d) => {
      const f = document.createElement("button");
      return f.type = "button", f.dataset.card = C, f.textContent = N, f.onclick = () => {
        p(), d();
      }, u.appendChild(f), f;
    };
    this.openLowCode && h("lowcode", "Open in the low-code view", () => {
      var C;
      return (C = this.openLowCode) == null ? void 0 : C.call(this, t);
    }), h("close", "Close", () => this.editor.focus()), r.appendChild(u), r.onkeydown = (C) => {
      C.key === "Escape" && (C.preventDefault(), p(), this.editor.focus());
    };
    const m = (C) => {
      r.contains(C.target) || p();
    }, y = {
      getId: () => "nb-rail-card",
      getDomNode: () => r,
      allowEditorOverflow: !0,
      getPosition: () => ({ position: { lineNumber: t, column: 1 }, preference: [this.monaco.editor.ContentWidgetPositionPreference.BELOW, this.monaco.editor.ContentWidgetPositionPreference.ABOVE] })
    };
    this.editor.addContentWidget(y), this.card = { line: t, close: p }, setTimeout(() => document.addEventListener("mousedown", m, !0), 0), requestAnimationFrame(() => {
      var C;
      return (C = u.querySelector("button")) == null ? void 0 : C.focus();
    });
  }
  /** The tip naming the step under the pointer. */
  hover(t) {
    var a;
    const n = (a = t.target.position) == null ? void 0 : a.lineNumber, r = this.band(t) === "rail" && n ? this.stepAt(n) : void 0;
    if (!r || !n) {
      this.tip.style.display = "none";
      return;
    }
    const i = this.editor.getOption(this.monaco.editor.EditorOption.lineHeight), o = document.createElement("b");
    o.textContent = po[r.kind] ?? r.kind;
    const s = document.createElement("code");
    s.textContent = r.text;
    const l = r.connector ? ` · ${r.connector.name}${r.connector.type ? ` (${r.connector.type})` : ""} → ${r.operation ?? ""}` : "";
    this.tip.replaceChildren(o, l + " · ", s), this.tip.style.display = "block", this.tip.style.left = `${this.width + 4}px`, this.tip.style.top = `${this.editor.getTopForLineNumber(n) - this.editor.getScrollTop() + i + 2}px`;
  }
}
const wd = "nb-stmt-style", rb = `
.monaco-editor .margin-view-overlays .cldr.nb-stmt-handle{cursor:grab}
.nb-stmt-drop{border-top:2px solid #0b7a75}
.nb-stmt-drop-after{border-bottom:2px solid #0b7a75}
.nb-stmt-moving{background:rgba(11,122,117,.08)}
.nb-stmt-add{display:inline-flex;align-items:center;justify-content:center;width:18px;height:16px;margin-left:8px;padding:0;border:1px solid #0b7a75;border-radius:4px;background:#e0f2f0;color:#0b7a75;font:12px/1 var(--bviz-mono,monospace);cursor:pointer}
.nb-stmt-add:focus-visible{outline:2px solid #0b7a75;outline-offset:1px}
.nb-stmt-palette{position:absolute;top:6px;right:24px;width:320px;display:flex;flex-direction:column;z-index:20}
.nb-stmt-palette .nb-nav-list{max-height:340px}
.nb-stmt-palette .nb-nav-sec{padding:6px 10px 2px;font:600 10.5px var(--bviz-sans,system-ui);letter-spacing:.06em;text-transform:uppercase;color:#475569}
.nb-stmt-group{display:flex;align-items:center;gap:6px;padding:4px 10px 1px 12px;font:500 10.5px var(--bviz-sans,system-ui);color:#64748b}
.nb-stmt-group::before{content:'';width:6px;height:6px;border-radius:50%;background:var(--nb-group,#94a3b8)}
.nb-stmt-palette .nb-nav-item{gap:8px;padding:3px 10px 3px 14px;border-left:2px solid transparent}
.nb-stmt-palette .nb-nav-item.nb-sel{border-left-color:var(--nb-group,#2563eb)}
.nb-stmt-icon{position:relative;flex:none;display:inline-flex;align-items:center;justify-content:center;width:22px;height:22px;border-radius:6px;background:color-mix(in srgb,var(--nb-group,#94a3b8) 12%,#fff)}
.nb-stmt-icon svg{width:18px;height:18px}
.nb-stmt-icon .nb-stmt-fails{position:absolute;right:-1px;bottom:-1px;width:7px;height:7px;border-radius:50%;background:#b42318;border:1.5px solid #fff}
.nb-stmt-text{display:flex;flex-direction:column;min-width:0;flex:1}
.nb-stmt-text .nb-nav-name{font:12.5px var(--bviz-mono,monospace)}
.nb-stmt-hint{font:11px var(--bviz-sans,system-ui);color:#64748b;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}
.nb-stmt-preview{margin:4px 8px 2px;padding:5px 8px;border-radius:5px;background:#f8fafc;border:1px solid #e2e8f0;font:11.5px/1.45 var(--bviz-mono,monospace);color:#0f172a;white-space:pre;overflow:hidden;text-overflow:ellipsis;max-height:4.5em}
.nb-stmt-preview:empty{display:none}
.nb-stmt-palette input{margin:6px 8px;padding:4px 6px;border:1px solid #c9d1d9;border-radius:4px;font:12px var(--bviz-sans,system-ui)}
.nb-stmt-palette .nb-nav-list{max-height:320px;overflow:auto}
.nb-stmt-palette .nb-nav-sec{padding:4px 8px 2px;font:600 10px var(--bviz-sans,system-ui);letter-spacing:.04em;color:#6b7280;text-transform:uppercase}
.nb-stmt-palette .nb-nav-type{margin-left:auto;color:#6b7280;overflow:hidden;text-overflow:ellipsis;white-space:nowrap;max-width:150px}
.nb-stmt-confirm{padding:8px 10px;max-width:420px;font:12px var(--bviz-sans,system-ui)}
.nb-stmt-confirm p{margin:0 0 8px}
.nb-stmt-confirm code{font:11.5px var(--bviz-mono,monospace)}
.nb-stmt-confirm button{margin-right:6px;padding:2px 10px;border:1px solid #c9d1d9;border-radius:4px;background:#fff;font:12px var(--bviz-sans,system-ui);cursor:pointer}
.nb-stmt-confirm button[data-confirm="move"]{border-color:#b45309;color:#b45309}
.nb-stmt-shadow{white-space:pre;color:#64748b;font-style:italic;background:rgba(11,122,117,.06);box-shadow:inset 2px 0 0 #0b7a75;opacity:.85;pointer-events:none}
.nb-recipe-why{margin:2px 8px;font:11.5px var(--bviz-sans,system-ui);color:#b42318}
.nb-recipe-why:empty{display:none}
`;
function ib() {
  if (document.getElementById(wd)) return;
  const e = document.createElement("style");
  e.id = wd, e.textContent = rb, document.head.appendChild(e);
}
class ob {
  constructor(t, n, r, i, o) {
    this.editor = t, this.monaco = n, this.source = r, this.openHelper = i, this.rail = o, this.statement = null, this.add = null, this.palette = null, this.retries = 0, this.confirm = null, this.timer = null, this.generation = 0, this.dragging = null, this.pressed = null, this.disposables = [], this.shadowZone = null, this.own = !1, ib(), this.handle = t.createDecorationsCollection(), this.drop = t.createDecorationsCollection();
    const s = n.KeyMod, l = n.KeyCode;
    this.disposables.push(
      t.onDidChangeCursorPosition(() => this.schedule()),
      t.onDidChangeModelContent((a) => {
        var h, m, y;
        if (this.own) return;
        (h = this.confirm) == null || h.close(), (m = this.palette) == null || m.close(), this.schedule();
        const u = a.changes.length === 1 ? a.changes[0] : null, p = (u == null ? void 0 : u.range.startLineNumber) ?? 0;
        u && u.text === "/" && !a.isUndoing && !a.isRedoing && ((y = t.getModel()) == null ? void 0 : y.getLineContent(p).trim()) === "/" && setTimeout(() => void this.openRecipes(p), 0);
      }),
      t.addAction({
        id: "nb.stmt.up",
        label: "Move Statement Up",
        keybindings: [s.Alt | l.UpArrow],
        run: () => this.moveBy("up")
      }),
      t.addAction({
        id: "nb.stmt.down",
        label: "Move Statement Down",
        keybindings: [s.Alt | l.DownArrow],
        run: () => this.moveBy("down")
      }),
      t.addAction({
        id: "nb.stmt.add",
        label: "Add a Statement After This One",
        run: () => this.openPalette()
      }),
      t.onMouseDown((a) => this.dragStart(a)),
      t.onMouseMove((a) => this.dragOver(a)),
      t.onMouseUp(() => {
        this.pressed = null, this.dragEnd();
      })
    ), this.schedule(0);
  }
  dispose() {
    var t, n;
    this.timer && clearTimeout(this.timer), this.generation++, this.clear(), (t = this.palette) == null || t.close(), (n = this.confirm) == null || n.close(), this.shadow(null), this.disposables.forEach((r) => r.dispose());
  }
  schedule(t = 150) {
    this.timer && clearTimeout(this.timer), this.timer = setTimeout(() => void this.refresh(), t);
  }
  /** The cursor's statement; null where there is none, undefined when the query failed (the server may be behind an edit). */
  async locate() {
    const t = this.editor.getModel(), n = this.editor.getPosition();
    if (!t || !n) return null;
    try {
      return await this.source.query(t.getValue(), "editor.statement", { position: { line: n.lineNumber - 1, column: n.column - 1 } });
    } catch {
      return;
    }
  }
  async refresh() {
    if (this.dragging) return;
    const t = this.editor.getModel();
    if (!t) return;
    const n = ++this.generation, r = t.getVersionId(), i = await this.locate();
    if (n !== this.generation || t.getVersionId() !== r) return;
    if (i === void 0) {
      this.retries++ < 5 && this.schedule(300);
      return;
    }
    this.retries = 0;
    const o = i && this.statement && i.lines.first === this.statement.lines.first && i.lines.last === this.statement.lines.last && this.add;
    if (this.statement = i, o || (this.clear(), !i)) return;
    const s = i.lines.first + 1;
    this.handle.set([
      {
        range: new this.monaco.Range(s, 1, s, 1),
        options: {
          // Under the flow rail's ring on the statement's icon.
          linesDecorationsClassName: "nb-stmt-handle",
          linesDecorationsTooltip: "Drag to move this statement (Alt+↑/↓ moves it too)"
        }
      }
    ]);
    const l = document.createElement("span"), a = document.createElement("button");
    a.type = "button", a.className = "nb-stmt-add", a.dataset.stmt = "add", a.dataset.line = String(s), a.textContent = "+", a.title = "Add a statement after this one", a.setAttribute("aria-label", "Add a statement after this one"), a.onmousedown = (p) => p.preventDefault(), a.onclick = () => void this.openPalette(), l.appendChild(a), l.style.marginTop = `-${this.editor.getOption(this.monaco.editor.EditorOption.lineHeight)}px`;
    const u = i.lines.last + 1;
    this.add = {
      getId: () => "nb-stmt-add",
      getDomNode: () => l,
      allowEditorOverflow: !0,
      getPosition: () => ({ position: { lineNumber: u, column: t.getLineMaxColumn(u) }, preference: [this.monaco.editor.ContentWidgetPositionPreference.BELOW] })
    }, this.editor.addContentWidget(this.add), this.avoidChips();
  }
  /** [+] after the space the chips at the end of its line reserve, with a gap: never over them. */
  avoidChips() {
    var o, s;
    const t = (o = this.add) == null ? void 0 : o.getDomNode(), n = this.statement;
    if (!t || !n) return;
    const r = ((s = this.reserved) == null ? void 0 : s.call(this, n.lines.last + 1)) ?? 0, i = this.editor.getOption(this.monaco.editor.EditorOption.fontInfo).typicalHalfwidthCharacterWidth;
    t.style.marginLeft = r ? `${Math.ceil(r * i) + 6}px` : "";
  }
  clear() {
    this.handle.clear(), this.add && this.editor.removeContentWidget(this.add), this.add = null;
  }
  // ── The palette ──────────────────────────────────────────────────────────
  async openPalette() {
    var N, d;
    (N = this.palette) == null || N.close();
    const t = this.statement ?? await this.locate();
    if (!t) return;
    const n = document.createElement("div");
    n.className = "nb-nav nb-stmt-palette", n.setAttribute("role", "dialog"), n.setAttribute("aria-label", "Add a statement");
    const r = document.createElement("div");
    r.className = "nb-nav-head", r.textContent = `Add after line ${t.lines.last + 1}`;
    const i = document.createElement("input");
    i.type = "search", i.placeholder = "Search statements and functions", i.setAttribute("aria-label", "Search statements and functions");
    const o = document.createElement("div");
    o.className = "nb-nav-list", o.setAttribute("role", "listbox");
    const s = document.createElement("span");
    s.className = "nb-nav-help", s.textContent = "↑↓ move · Enter add · Esc close";
    const l = document.createElement("code");
    l.className = "nb-stmt-preview";
    const a = (f) => f.insert.replace("$0", "…");
    xd(), n.append(r, i, o, l, s);
    let u = [], p = 0;
    const h = () => {
      var z;
      const f = i.value.trim().toLowerCase(), v = (j) => {
        const P = j.label.toLowerCase();
        return f ? P.startsWith(f) ? 0 : P.includes(f) ? 1 : j.detail.toLowerCase().includes(f) ? 2 : 3 : 0;
      }, k = [...new Set(t.palette.map((j) => j.section))];
      u = t.palette.filter((j) => v(j) < 3).sort((j, P) => k.indexOf(j.section) - k.indexOf(P.section) || v(j) - v(P)), p = Math.min(p, Math.max(0, u.length - 1)), o.replaceChildren();
      let E = "", x = "";
      u.forEach((j, P) => {
        const { symbol: M, colour: D } = yd(j.kind ?? "expression");
        if (j.section !== E) {
          E = j.section, x = "";
          const B = document.createElement("div");
          B.className = "nb-nav-sec", B.textContent = E, o.appendChild(B);
        }
        if (j.group && j.group !== x) {
          x = j.group;
          const B = document.createElement("div");
          B.className = "nb-stmt-group", B.dataset.group = x, B.style.setProperty("--nb-group", D), B.textContent = x, o.appendChild(B);
        }
        const U = document.createElement("div");
        U.className = "nb-nav-item" + (P === p ? " nb-sel" : ""), U.setAttribute("role", "option"), U.dataset.entry = j.label, j.kind && (U.dataset.kind = j.kind), U.style.setProperty("--nb-group", D);
        const W = document.createElement("span");
        if (W.className = "nb-stmt-icon", W.innerHTML = `<svg viewBox="0 0 20 20" aria-hidden="true"><use href="#nb-i-${M}" width="20" height="20"/></svg>`, j.fails) {
          const B = document.createElement("span");
          B.className = "nb-stmt-fails", B.title = "may fail", W.appendChild(B);
        }
        const V = document.createElement("span");
        V.className = "nb-stmt-text";
        const I = document.createElement("span");
        I.className = "nb-nav-name", I.textContent = j.label;
        const A = document.createElement("span");
        A.className = "nb-stmt-hint", A.textContent = j.detail, V.append(I, A), U.append(W, V), U.title = j.detail, U.onmousedown = (B) => B.preventDefault(), U.onmouseenter = () => {
          l.textContent = a(j), this.shadow(t, j);
        }, U.onmouseleave = () => {
          l.textContent = u[p] ? a(u[p]) : "", this.shadow(t, u[p]);
        }, U.onclick = () => S(j), o.appendChild(U);
      }), l.textContent = u[p] ? a(u[p]) : "", this.shadow(t, u[p]), (z = o.querySelector(".nb-sel")) == null || z.scrollIntoView({ block: "nearest" });
    }, m = (d = this.add) == null ? void 0 : d.getDomNode();
    m && (m.style.visibility = "hidden");
    const y = () => {
      this.editor.removeOverlayWidget(C), this.palette = null, this.shadow(null), m && (m.style.visibility = "");
    }, S = (f) => {
      if (f.section === "Functions") {
        this.callStep(t, f, n, y);
        return;
      }
      y(), this.insert(t, f);
    };
    i.onblur = () => setTimeout(() => {
      var f;
      return (f = this.palette) == null ? void 0 : f.close();
    }, 0), i.oninput = () => {
      p = 0, h();
    }, i.onkeydown = (f) => {
      f.key === "ArrowDown" || f.key === "ArrowUp" ? (f.preventDefault(), p = Math.max(0, Math.min(u.length - 1, p + (f.key === "ArrowDown" ? 1 : -1))), h()) : f.key === "Enter" ? (f.preventDefault(), u[p] && S(u[p])) : f.key === "Escape" && (f.preventDefault(), y(), this.editor.focus());
    };
    const C = {
      getId: () => "nb-stmt-palette",
      getDomNode: () => n,
      getPosition: () => null
    };
    this.editor.addOverlayWidget(C), this.palette = { close: y }, h(), i.focus();
  }
  // ── Recipes at a place (`/` on an empty line) ───────────────────────────
  /** Our own edit: it does not close the palette nor open another. */
  edit(t) {
    this.own = !0;
    try {
      this.editor.executeEdits("nb.recipe", t);
    } finally {
      this.own = !1;
    }
  }
  /** The `/` typed on `line` becomes the list of the recipes for its place; with none, it stays. */
  async openRecipes(t) {
    var C, N, d;
    const n = this.editor.getModel();
    if (!n || n.getLineContent(t).trim() !== "/") return;
    const r = n.getLineContent(t).replace(/\/\s*$/, ""), i = () => new this.monaco.Range(t, 1, t, n.getLineMaxColumn(t)), o = n.getVersionId();
    this.edit([{ range: i(), text: r }]);
    let s = null;
    try {
      await ((N = (C = this.source).settled) == null ? void 0 : N.call(C)), s = await this.source.query(n.getValue(), "editor.recipes", { position: { line: t - 1, column: r.length } });
    } catch {
      s = null;
    }
    const l = () => {
      n.getLineContent(t) === r && this.edit([{ range: i(), text: r + "/" }]), this.editor.setPosition({ lineNumber: t, column: r.length + 2 }), this.editor.focus();
    };
    if (n.getVersionId() !== o + 1 || !s || s.recipes.length === 0) return l();
    (d = this.palette) == null || d.close(), kh(), xd();
    const a = s, u = document.createElement("div");
    u.className = "nb-nav nb-stmt-palette nb-recipes", u.setAttribute("role", "dialog"), u.setAttribute("aria-label", "Recipes");
    const p = { getId: () => "nb-recipes", getDomNode: () => u, getPosition: () => null };
    let h = !0;
    const m = (f) => {
      h && (h = !1, this.editor.removeOverlayWidget(p), this.palette = null, f && l());
    }, y = () => {
      const f = document.createElement("div");
      f.className = "nb-nav-head", f.textContent = `Recipes for line ${t}`;
      const v = document.createElement("input");
      v.type = "search", v.placeholder = "Search recipes", v.setAttribute("aria-label", "Search recipes");
      const k = document.createElement("div");
      k.className = "nb-nav-list", k.setAttribute("role", "listbox");
      const E = document.createElement("span");
      E.className = "nb-nav-help", E.textContent = "↑↓ move · Enter use · / a comment · Esc close", u.replaceChildren(f, v, k, E);
      let x = [], z = 0;
      const { symbol: j, colour: P } = yd("call"), M = () => {
        var U;
        const D = v.value.trim().toLowerCase();
        x = a.recipes.filter((W) => !D || W.name.toLowerCase().includes(D) || W.summary.toLowerCase().includes(D)), z = Math.min(z, Math.max(0, x.length - 1)), k.replaceChildren(), x.forEach((W, V) => {
          const I = document.createElement("div");
          I.className = "nb-nav-item" + (V === z ? " nb-sel" : ""), I.setAttribute("role", "option"), I.dataset.recipe = W.name, I.style.setProperty("--nb-group", P);
          const A = document.createElement("span");
          A.className = "nb-stmt-icon", A.innerHTML = `<svg viewBox="0 0 20 20" aria-hidden="true"><use href="#nb-i-${j}" width="20" height="20"/></svg>`;
          const B = document.createElement("span");
          B.className = "nb-stmt-text";
          const w = document.createElement("span");
          w.className = "nb-nav-name", w.textContent = W.name;
          const T = document.createElement("span");
          T.className = "nb-stmt-hint", T.textContent = W.summary || Object.keys(W.params.properties ?? {}).join(", "), B.append(w, T), I.append(A, B), I.onmousedown = (R) => R.preventDefault(), I.onclick = () => S(W), k.appendChild(I);
        }), (U = k.querySelector(".nb-sel")) == null || U.scrollIntoView({ block: "nearest" });
      };
      u.onkeydown = null, v.oninput = () => {
        if (v.value === "/") {
          m(!1), this.edit([{ range: i(), text: r + "//" }]), this.editor.setPosition({ lineNumber: t, column: r.length + 3 }), this.editor.focus();
          return;
        }
        z = 0, M();
      }, v.onkeydown = (D) => {
        D.key === "ArrowDown" || D.key === "ArrowUp" ? (D.preventDefault(), z = Math.max(0, Math.min(x.length - 1, z + (D.key === "ArrowDown" ? 1 : -1))), M()) : D.key === "Enter" ? (D.preventDefault(), x[z] && S(x[z])) : D.key === "Escape" && (D.preventDefault(), m(!0));
      }, M(), v.focus();
    }, S = (f) => {
      var W;
      const v = Object.entries(f.params.properties ?? {}), k = document.createElement("div");
      k.className = "nb-nav-head nb-call-head";
      const E = document.createElement("button");
      E.type = "button", E.textContent = "‹", E.setAttribute("aria-label", "Back to the recipes"), E.onclick = () => y();
      const x = document.createElement("code");
      x.textContent = f.name, k.append(E, x);
      const z = document.createElement("div");
      z.className = "nb-call-args";
      const j = v.map(([V, I]) => {
        const A = document.createElement("label"), B = document.createElement("span");
        B.textContent = `${V} `;
        const w = document.createElement("em");
        w.textContent = I.type ?? I.description ?? "", B.appendChild(w);
        const T = document.createElement("input");
        return T.dataset.param = V, T.spellcheck = !1, A.append(B, T), z.appendChild(A), { name: V, type: I.type, input: T };
      }), P = document.createElement("p");
      P.className = "nb-recipe-why";
      const M = document.createElement("button");
      M.type = "button", M.className = "nb-call-write", M.textContent = "Use the recipe";
      const D = document.createElement("span");
      D.className = "nb-nav-help", D.textContent = "Enter use · Esc back";
      const U = async () => {
        const V = { parent: a.parent, index: a.index };
        for (const B of j)
          B.input.value !== "" && (V[B.name] = B.type === "integer" || B.type === "number" ? Number(B.input.value) : B.input.value);
        let I;
        try {
          I = await this.source.query(n.getValue(), "op.preview", { op: f.name, params: V });
        } catch (B) {
          P.textContent = B instanceof Error ? B.message : String(B);
          return;
        }
        if (I.verdict !== "ok") {
          P.textContent = I.reasons.join("; ");
          return;
        }
        m(!1);
        const A = I.edits.flatMap(
          (B) => (B.op === "edit" ? B.edits ?? [] : []).map((w) => ({
            range: new this.monaco.Range(w.range.start.line + 1, w.range.start.column + 1, w.range.end.line + 1, w.range.end.column + 1),
            text: w.newText
          }))
        );
        n.getLineContent(t) === r && t < n.getLineCount() && A.push({ range: new this.monaco.Range(t, 1, t + 1, 1), text: "" }), this.editor.pushUndoStop(), this.edit(A), this.editor.pushUndoStop(), this.editor.focus();
      };
      M.onclick = () => void U(), u.replaceChildren(k, ...j.length ? [z] : [], P, M, D), u.onkeydown = (V) => {
        V.key === "Enter" ? (V.preventDefault(), U()) : V.key === "Escape" && (V.preventDefault(), y());
      }, (((W = j[0]) == null ? void 0 : W.input) ?? u).focus();
    };
    u.tabIndex = -1, u.addEventListener("focusout", (f) => {
      u.contains(f.relatedTarget) || setTimeout(() => h && !u.contains(document.activeElement) && m(!0), 0);
    }), this.editor.addOverlayWidget(p), this.palette = { close: () => m(!0) }, y();
  }
  /** Shows `e`'s code, faded, below statement `s` (where it would be written); none without them. */
  shadow(t, n) {
    this.editor.changeViewZones((r) => {
      if (this.shadowZone && r.removeZone(this.shadowZone), this.shadowZone = null, !t || !n) return;
      const i = n.insert.replace("$0", "").split(`
`).map((l) => t.indent + l), o = this.editor.getOption(this.monaco.editor.EditorOption.fontInfo), s = document.createElement("div");
      s.className = "nb-stmt-shadow", s.dataset.entry = n.label, s.setAttribute("aria-hidden", "true"), s.style.font = `${o.fontSize}px/${o.lineHeight}px ${o.fontFamily}`, s.textContent = i.join(`
`), this.shadowZone = r.addZone({ afterLineNumber: t.lines.last + 1, heightInLines: i.length, domNode: s });
    });
  }
  /** The call of a function, before it is written (`editor.call`): how its result is used and its arguments, in the palette's panel. */
  async callStep(t, n, r, i) {
    const o = this.editor.getModel();
    if (!o) return;
    let s;
    try {
      s = await this.source.query(o.getValue(), "editor.call", { position: t.span.start, function: n.label });
    } catch {
      return i(), this.insert(t, n);
    }
    const l = (a) => {
      i(), this.insert(t, { ...n, insert: a, expected: null });
    };
    if (s.choices.length === 0)
      return i(), this.insert(t, n);
    if (ic()) return l(wh(s));
    r.querySelectorAll("input").forEach((a) => a.onblur = null), Sh(r, s, {
      onWrite: l,
      onBack: () => {
        i(), this.openPalette();
      },
      onLeave: i
    });
  }
  /** Writes `e` after the statement, at its indent, and leaves the cursor at its `$0`. */
  insert(t, n) {
    const r = this.editor.getModel();
    if (!r) return;
    const i = `
` + t.indent + n.insert.split(`
`).join(`
` + t.indent), o = r.getOffsetAt({ lineNumber: t.insertAt.line + 1, column: t.insertAt.column + 1 }), s = i.indexOf("$0"), l = i.replace("$0", ""), a = r.getPositionAt(o);
    this.editor.pushUndoStop(), this.editor.executeEdits("nb.stmt.add", [{ range: new this.monaco.Range(a.lineNumber, a.column, a.lineNumber, a.column), text: l }]), this.editor.pushUndoStop();
    const u = r.getPositionAt(o + (s < 0 ? l.length : s));
    this.editor.setPosition(u), this.editor.focus(), n.expected && s >= 0 && this.openHelper(u, n.expected);
  }
  // ── Moving ───────────────────────────────────────────────────────────────
  /** Moves the statement at `at` (by default the cursor's). */
  async moveBy(t, n) {
    const r = this.editor.getModel(), i = this.editor.getPosition();
    if (!r || !i) return;
    let o;
    try {
      o = await this.source.query(r.getValue(), "editor.move", { position: n ?? { line: i.lineNumber - 1, column: i.column - 1 }, to: t });
    } catch {
      typeof t == "string" && !await this.locate() && this.editor.trigger("nb", t === "up" ? "editor.action.moveLinesUpAction" : "editor.action.moveLinesDownAction", null);
      return;
    }
    if (o.errors.length === 0) return this.apply(o);
    this.ask(o);
  }
  apply(t) {
    var n;
    (n = this.confirm) == null || n.close(), this.editor.pushUndoStop(), this.editor.executeEdits(
      "nb.stmt.move",
      t.edits.map((r) => ({ range: new this.monaco.Range(r.range.start.line + 1, r.range.start.column + 1, r.range.end.line + 1, r.range.end.column + 1), text: r.text }))
    ), this.editor.pushUndoStop(), this.editor.setPosition({ lineNumber: t.cursor.line + 1, column: t.cursor.column + 1 }), this.editor.revealLineInCenterIfOutsideViewport(t.cursor.line + 1), this.editor.focus();
  }
  /** A move that adds errors: say which, with Move anyway and Cancel, under the statement. */
  ask(t) {
    var m, y;
    (m = this.confirm) == null || m.close();
    const n = this.statement, r = ((n == null ? void 0 : n.lines.last) ?? (((y = this.editor.getPosition()) == null ? void 0 : y.lineNumber) ?? 1) - 1) + 1, i = document.createElement("div");
    i.className = "nb-nav nb-stmt-confirm", i.setAttribute("role", "alertdialog");
    const o = document.createElement("p");
    o.append(`Moving it adds ${t.errors.length === 1 ? "an error" : `${t.errors.length} errors`}: `);
    const s = document.createElement("code");
    s.textContent = t.errors[0], o.appendChild(s);
    const l = document.createElement("button");
    l.type = "button", l.dataset.confirm = "move", l.textContent = "Move anyway";
    const a = document.createElement("button");
    a.type = "button", a.dataset.confirm = "cancel", a.textContent = "Cancel", i.append(o, l, a), i.onmousedown = (S) => S.stopPropagation();
    const u = {
      getId: () => "nb-stmt-confirm",
      getDomNode: () => i,
      allowEditorOverflow: !0,
      getPosition: () => ({ position: { lineNumber: r, column: 1 }, preference: [this.monaco.editor.ContentWidgetPositionPreference.BELOW, this.monaco.editor.ContentWidgetPositionPreference.ABOVE] })
    }, p = () => {
      this.editor.removeContentWidget(u), this.confirm = null;
    };
    l.onclick = () => this.apply(t), a.onclick = () => {
      p(), this.editor.focus();
    }, i.onkeydown = (S) => {
      S.key === "Escape" && (S.preventDefault(), p(), this.editor.focus());
    }, this.editor.addContentWidget(u), this.confirm = { close: p };
    const h = (S = 10) => requestAnimationFrame(() => {
      a.focus(), document.activeElement !== a && S > 0 && h(S - 1);
    });
    h();
  }
  // ── Dragging the handle ──────────────────────────────────────────────────
  dragStart(t) {
    var s, l;
    const n = this.monaco.editor.MouseTargetType;
    if (t.target.type !== n.GUTTER_LINE_DECORATIONS && t.target.type !== n.GUTTER_GLYPH_MARGIN || t.target.type === n.GUTTER_LINE_DECORATIONS && this.rail && this.rail.band(t) !== "rail") return;
    const r = (s = t.target.position) == null ? void 0 : s.lineNumber;
    if (!r) return;
    const i = this.statement;
    if (i && r === i.lines.first + 1) {
      t.event.preventDefault(), this.startDrag(i);
      return;
    }
    const o = this.editor.getModel();
    !((l = this.rail) != null && l.stepAt(r)) || !o || (t.event.preventDefault(), this.pressed = r, this.editor.setPosition({ lineNumber: r, column: o.getLineFirstNonWhitespaceColumn(r) }), this.editor.focus(), this.timer && clearTimeout(this.timer), this.refresh().then(() => {
      const a = this.statement;
      this.pressed === r && a && a.lines.first + 1 === r && this.startDrag(a);
    }));
  }
  startDrag(t) {
    this.dragging = { from: t.index, to: null, at: t.span.start }, this.drop.set([{ range: new this.monaco.Range(t.lines.first + 1, 1, t.lines.last + 1, 1), options: { isWholeLine: !0, className: "nb-stmt-moving" } }]);
  }
  dragOver(t) {
    var h;
    const n = this.statement;
    if (!this.dragging || !n) return;
    const r = (((h = t.target.position) == null ? void 0 : h.lineNumber) ?? 0) - 1, i = n.siblings, o = i[0].first, s = i[i.length - 1].last, l = [{ range: new this.monaco.Range(n.lines.first + 1, 1, n.lines.last + 1, 1), options: { isWholeLine: !0, className: "nb-stmt-moving" } }];
    if (r < o - 1 || r > s + 1) {
      this.dragging.to = null, this.drop.set(l);
      return;
    }
    let a = i.findIndex((m) => r <= m.last);
    a >= 0 && r > i[a].first + (i[a].last - i[a].first) / 2 && i[a].first !== i[a].last && a++, a < 0 && (a = i.length);
    const u = a > n.index ? a - 1 : a;
    this.dragging.to = u;
    const p = a < i.length ? { range: new this.monaco.Range(i[a].first + 1, 1, i[a].first + 1, 1), options: { isWholeLine: !0, className: "nb-stmt-drop" } } : { range: new this.monaco.Range(s + 1, 1, s + 1, 1), options: { isWholeLine: !0, className: "nb-stmt-drop-after" } };
    this.drop.set([...l, p]);
  }
  async dragEnd() {
    const t = this.dragging;
    this.dragging = null, this.drop.clear(), !(!t || t.to === null || t.to === t.from) && await this.moveBy(t.to, t.at);
  }
}
const kd = "nb-helper-style", sb = `
.nb-helper-off>*{display:none!important}
.nb-helper.nb-fix{--nb-helper:#b45309;--nb-helper-soft:#fef3c7}
.nb-helper{display:inline-flex;align-items:center;gap:3px;height:16px;margin-left:4px;padding:0 5px;border:1px solid var(--nb-helper,#0b7a75);border-radius:4px;background:var(--nb-helper-soft,#e0f2f0);color:inherit;font:11px/1 var(--bviz-mono,monospace);cursor:pointer;white-space:nowrap}
.nb-helper:focus-visible{outline:2px solid var(--nb-helper,#0b7a75);outline-offset:1px}
.nb-helper.nb-slot{border-style:dashed;background:transparent;color:#6b7280}
.nb-helper.nb-slot:hover{background:var(--nb-helper-soft,#e0f2f0);color:inherit}
.nb-helper .nb-car{font-size:8px;color:var(--nb-helper,#0b7a75)}
.nb-helper-menu{width:auto;min-width:200px;max-width:420px}
.nb-helper-menu .nb-nav-name{white-space:nowrap}
.nb-draft{background:rgba(214,158,0,.07)}
.nb-draft-bar{border-left:2px dashed #d69e00;margin-left:3px}
.nb-helper-old{text-decoration:line-through;opacity:.6}
.nb-helper-new{color:#1d7a4b;font-style:italic}
.nb-helper-space{letter-spacing:0}
`;
function lb() {
  if (document.getElementById(kd)) return;
  const e = document.createElement("style");
  e.id = kd, e.textContent = sb + Yx, document.head.appendChild(e);
}
function Sd(e) {
  return e.kind === "toggle" ? 4 : e.kind === "slot" ? Math.min(24, (e.name ?? "").length + 5) : e.kind === "fix" && e.message ? Math.min(26, e.label.length + 4) : Math.min(24, e.label.length + 4);
}
class ab {
  constructor(t, n, r, i = 300) {
    this.editor = t, this.monaco = n, this.source = r, this.delay = i, this.placed = [], this.shown = "", this.version = -1, this.previewed = [], this.timer = null, this.generation = 0, this.disposables = [], this.menu = null, this.navigator = null, this.acting = 0, this.waiting = !1, this.fixLine = -1, this.applying = !1, this.grown = [], lb(), this.preview = t.createDecorationsCollection(), this.drafts = t.createDecorationsCollection(), t.updateOptions({ quickSuggestions: !1, suggestOnTriggerCharacters: !1, wordBasedSuggestions: "off" }), this.disposables.push(
      t.onDidChangeModelContent((o) => {
        this.hideCursorLine(), this.schedule(), !this.navigator && !o.isUndoing && !o.isRedoing && !this.applying && o.changes.length === 1 && this.maybeSuggest(o.changes[0]);
      }),
      t.onDidChangeCursorPosition((o) => {
        this.showCursorLine();
        const s = o.position.lineNumber - 1;
        s !== this.fixLine && (this.marked(s) || this.placed.some((l) => l.helper.message)) && this.schedule(150);
      }),
      t.onDidScrollChange((o) => {
        o.scrollTopChanged && this.schedule();
      }),
      // A size change shows other lines: a new editor lays out after its first request.
      t.onDidLayoutChange(() => this.schedule()),
      t.onDidChangeModel(() => {
        this.shown = "", this.clear(), this.schedule();
      }),
      t.addAction({
        id: "nb.expr.helper",
        label: "Expression helper",
        // VS Code's Trigger Suggest (Ctrl+Space), and Cmd/Ctrl+Shift+Space.
        keybindings: [n.KeyMod.WinCtrl | n.KeyCode.Space, n.KeyMod.CtrlCmd | n.KeyMod.Shift | n.KeyCode.Space],
        contextMenuGroupId: "navigation",
        run: () => this.openNavigator()
      }),
      t.addAction({
        id: "nb.expr.expand",
        label: "Expand Selection (expression)",
        // VS Code's Expand Selection: Shift+Alt+→ (Ctrl+Shift+Cmd+→ on a Mac).
        keybindings: [
          n.KeyMod.Shift | n.KeyMod.Alt | n.KeyCode.RightArrow,
          n.KeyMod.WinCtrl | n.KeyMod.Shift | n.KeyMod.CtrlCmd | n.KeyCode.RightArrow
        ],
        run: () => this.expandSelection()
      }),
      t.addAction({
        id: "nb.expr.shrink",
        label: "Shrink Selection (expression)",
        keybindings: [
          n.KeyMod.Shift | n.KeyMod.Alt | n.KeyCode.LeftArrow,
          n.KeyMod.WinCtrl | n.KeyMod.Shift | n.KeyMod.CtrlCmd | n.KeyCode.LeftArrow
        ],
        run: () => this.shrinkSelection()
      }),
      t.onDidChangeCursorSelection((o) => {
        o.source !== "api" && (this.grown = []);
      }),
      t.addAction({
        id: "nb.helper.focus",
        label: "Go to the nearest code helper",
        // VS Code's Quick Fix (Cmd/Ctrl+.), and Alt+Enter.
        keybindings: [n.KeyMod.CtrlCmd | n.KeyCode.Period, n.KeyMod.Alt | n.KeyCode.Enter],
        run: () => this.focusNearest()
      })
    ), this.rail = new nb(t, n, r), this.statements = new ob(t, n, r, (o, s) => void this.openAt(o, s), this.rail), this.statements.reserved = (o) => this.reservedAtEnd(o), this.schedule(0);
  }
  /** As VS Code's quick suggestions: the helper opens by itself after a `.`
   *  that follows a value, and when a word starts an expression (after
   *  `=`, `(`, `,`, `[`, `:`, an operator or `return`), outside strings. */
  maybeSuggest(t) {
    var a;
    if (t.text.length !== 1 || t.rangeLength !== 0) return;
    const n = this.editor.getModel();
    if (!n) return;
    const r = n.getLineContent(t.range.startLineNumber), i = t.range.startColumn - 1, o = r.slice(0, i);
    if ((((a = o.match(/"/g)) == null ? void 0 : a.length) ?? 0) % 2 === 1 || o.includes("//")) return;
    const s = t.text;
    (s === "." && /[A-Za-z0-9_)\]]$/.test(o) && !/\d$/.test(o.replace(/[A-Za-z_]\w*$/, "")) || /[A-Za-z_]/.test(s) && !/[A-Za-z0-9_.]$/.test(o) && /(^|[=(,\[:!&|+\-*/<>?]|\breturn)\s*$/.test(o)) && setTimeout(() => void this.openNavigator(), 0);
  }
  /** The helper closed (maybe to write its choice): that edit does not open it again. */
  busy() {
    return !!this.menu || !!this.navigator || this.acting > 0;
  }
  /** A refresh held back while busy, run once it is not. */
  resume() {
    this.waiting && !this.busy() && (this.waiting = !1, this.schedule());
  }
  navigatorClosed() {
    this.navigator = null, this.resume(), this.applying = !0, setTimeout(() => this.applying = !1, 0);
  }
  /** A slot: the expression helper for the parameter's type, writing at the slot. */
  async openSlot(t) {
    var r;
    (r = this.navigator) == null || r.close();
    const n = { lineNumber: t.anchor.start.line + 1, column: t.anchor.start.column + 1 };
    this.navigator = await Qr.open(
      this.editor,
      this.monaco,
      this.source,
      () => this.navigatorClosed(),
      { position: n, expected: t.type ?? "any", prefix: t.prefix ?? "" },
      (i) => this.again(i)
    );
  }
  /** The expression helper at the cursor, or on the selection (one at a time). */
  async openNavigator() {
    var t;
    (t = this.navigator) == null || t.close(), this.navigator = await Qr.open(this.editor, this.monaco, this.source, () => this.navigatorClosed(), void 0, (n) => this.again(n));
  }
  /** The helper at a place, for a value of `expected` (after an edit that left one to write, the cursor there): what is typed goes into the code. */
  async openAt(t, n) {
    var r;
    (r = this.navigator) == null || r.close(), this.navigator = await Qr.open(this.editor, this.monaco, this.source, () => this.navigatorClosed(), { position: t, expected: n, prefix: "", typing: !0 }, (i) => this.again(i));
  }
  again(t) {
    const n = this.editor.getPosition();
    t && n ? this.openAt(n, t) : this.openNavigator();
  }
  /** Expand Selection: the enclosing expression, as the engine parses it. */
  async expandSelection() {
    const t = this.editor.getModel(), n = this.editor.getSelection();
    if (!t || !n) return;
    const r = (i, o) => ({ line: i - 1, column: o - 1 });
    try {
      const i = await this.source.query(t.getValue(), "expr.select", {
        start: r(n.startLineNumber, n.startColumn),
        end: r(n.endLineNumber, n.endColumn)
      });
      if (!i) return;
      this.grown.push(n), this.editor.setSelection(new this.monaco.Selection(i.start.line + 1, i.start.column + 1, i.end.line + 1, i.end.column + 1));
    } catch (i) {
      console.warn("[helpers] expr.select failed", i);
    }
  }
  shrinkSelection() {
    const t = this.grown.pop();
    t && this.editor.setSelection(t);
  }
  dispose() {
    var t;
    this.statements.dispose(), this.rail.dispose(), (t = this.navigator) == null || t.close(), this.timer && clearTimeout(this.timer), this.generation++, this.clear(), this.preview.clear(), this.drafts.clear(), this.disposables.forEach((n) => n.dispose()), this.disposables = [];
  }
  /** Asks for the helpers again after the editor has been still for a moment. */
  schedule(t = this.delay) {
    this.timer && clearTimeout(this.timer), this.timer = setTimeout(() => void this.refresh(), t);
  }
  /** Whether a line (0-based) has an error or warning mark. */
  marked(t) {
    const n = this.editor.getModel();
    return n ? this.monaco.editor.getModelMarkers({ resource: n.uri }).some((r) => r.startLineNumber - 1 <= t && t <= r.endLineNumber - 1 && r.severity >= this.monaco.MarkerSeverity.Warning) : !1;
  }
  visibleLines() {
    const t = this.editor.getVisibleRanges();
    if (t.length === 0) return { start: 0, end: 200 };
    const n = t[0].startLineNumber - 1, r = t[t.length - 1].endLineNumber - 1, i = 20;
    return { start: Math.max(0, n - i), end: r + i };
  }
  async refresh(t = !1) {
    var S, C, N;
    const n = this.editor.getModel();
    if (!n) return;
    if (!t && this.busy()) {
      this.waiting = !0;
      return;
    }
    const r = ++this.generation, i = n.getVersionId();
    let o, s = [];
    try {
      const d = (((S = this.editor.getPosition()) == null ? void 0 : S.lineNumber) ?? 1) - 1;
      this.fixLine = d;
      const f = await this.source.helpers(n.getValue(), this.visibleLines(), { start: d, end: d });
      o = f.helpers, s = f.drafts ?? [];
    } catch (d) {
      console.warn("[helpers] editor.helpers failed", d);
      return;
    }
    if (r !== this.generation || n.getVersionId() !== i) return;
    this.drafts.set(
      s.map((d) => ({
        range: this.range(d),
        options: {
          className: "nb-draft",
          linesDecorationsClassName: "nb-draft-bar",
          hoverMessage: { value: "Still being typed: this statement does not parse yet. The rest of the file is checked without it, and operations leave it alone." }
        }
      }))
    );
    const l = o.filter((d) => n.getValueInRange(this.range(d.anchor)) === d.source), a = JSON.stringify(l);
    if (this.version = i, a === this.shown && this.placed.every((d) => d.node.style.visibility !== "hidden")) return;
    if (!t && this.busy()) {
      this.waiting = !0;
      return;
    }
    this.shown = a;
    const u = (C = this.placed.find((d) => d.node.contains(document.activeElement))) == null ? void 0 : C.helper.id, p = new Map(l.map((d) => [d.id, JSON.stringify(d)])), h = (d) => {
      var f;
      return p.get(d.helper.id) === JSON.stringify(d.helper) && !!((f = d.decorations.getRange(0)) != null && f.equalsRange(this.anchorOf(d.helper)));
    };
    this.placed.some((d) => !h(d)) && ((N = this.menu) == null || N.close());
    for (const d of this.placed.filter((f) => !h(f)))
      this.editor.removeContentWidget(d.widget), d.decorations.clear();
    this.placed = this.placed.filter(h), this.previewed = this.previewed.filter(h);
    for (const d of this.placed) d.node.style.visibility = "";
    const m = new Set(this.placed.map((d) => d.helper.id));
    for (const d of l) m.has(d.id) || this.place(d);
    this.showCursorLine(), this.statements.avoidChips();
    const y = this.placed.find((d) => d.helper.id === u);
    y && !y.node.contains(document.activeElement) && ra(y.node);
  }
  /** A chip's helper as of now: when the text changed since it was computed,
   *  the helpers are asked for again and the same chip's new helper is used
   *  (its edits are positions in the text it was computed for). */
  async fresh(t) {
    var o;
    const n = this.editor.getModel();
    if (!n) return null;
    if (n.getVersionId() === this.version) return t;
    const r = (o = this.placed.find((s) => s.helper === t)) == null ? void 0 : o.decorations.getRange(0);
    if (this.timer && clearTimeout(this.timer), await this.refresh(!0), n.getVersionId() !== this.version || !r) return null;
    const i = this.placed.map((s) => s.helper).filter((s) => s.kind === t.kind).map((s) => ({ n: s, d: Math.abs(s.anchor.start.line + 1 - r.startLineNumber) * 1e3 + Math.abs(s.anchor.start.column + 1 - r.startColumn) })).sort((s, l) => s.d - l.d)[0];
    return i && i.d < 1e3 ? i.n : null;
  }
  /** Runs `act` on the chip's current helper. */
  withFresh(t, n) {
    this.acting++, this.fresh(t).then((r) => r && n(r)).finally(() => {
      this.acting--, this.resume();
    });
  }
  range(t) {
    return new this.monaco.Range(t.start.line + 1, t.start.column + 1, t.end.line + 1, t.end.column + 1);
  }
  clear() {
    var t;
    (t = this.menu) == null || t.close();
    for (const n of this.placed)
      this.editor.removeContentWidget(n.widget), n.decorations.clear();
    this.placed = [], this.previewed = [];
  }
  /** The characters the shown chips reserve at the end of a line (1-based): what follows them must start after. */
  reservedAtEnd(t) {
    const n = this.editor.getModel();
    if (!n) return 0;
    const r = n.getLineMaxColumn(t);
    return this.placed.filter((i) => i.shown && !this.previewed.includes(i)).filter((i) => {
      const o = i.decorations.getRange(0);
      return !!o && o.endLineNumber === t && o.endColumn === r;
    }).reduce((i, o) => i + Sd(o.helper), 0);
  }
  /** While typing, the helpers on the cursor's line are hidden until the next refresh. */
  hideCursorLine() {
    var n;
    const t = (n = this.editor.getPosition()) == null ? void 0 : n.lineNumber;
    for (const r of this.placed) {
      const i = r.decorations.getRange(0);
      i && i.startLineNumber <= (t ?? -1) && (t ?? -1) <= i.endLineNumber && (r.node.style.visibility = "hidden");
    }
  }
  /** The anchor's decoration: the chip's width reserved after it, and while
   *  an option is previewed, the anchor struck through and the new text
   *  after the chip (one injected text: Monaco draws one per position). */
  anchorDecoration(t, n, r, i = !0) {
    const o = i ? " ".repeat(Sd(t)) : "";
    return {
      range: n,
      options: {
        stickiness: this.monaco.editor.TrackedRangeStickiness.NeverGrowsWhenTypingAtEdges,
        inlineClassName: r === void 0 ? void 0 : "nb-helper-old",
        after: r !== void 0 ? { content: o + r, inlineClassName: "nb-helper-new" } : o ? { content: o, inlineClassName: "nb-helper-space" } : void 0
      }
    };
  }
  /** Where a helper's chip is anchored: a slot's after the `)` it fills before. */
  anchorOf(t) {
    return t.kind === "slot" ? new this.monaco.Range(t.anchor.start.line + 1, t.anchor.start.column + 1, t.anchor.start.line + 1, t.anchor.start.column + 2) : this.range(t.anchor);
  }
  place(t) {
    const n = this.anchorOf(t), r = this.onCursorLine(n), i = this.editor.createDecorationsCollection([this.anchorDecoration(t, n, void 0, r)]), o = this.chip(t);
    o.classList.toggle("nb-helper-off", !r), o.style.marginTop = `-${this.editor.getOption(this.monaco.editor.EditorOption.lineHeight)}px`;
    const s = {
      getId: () => `nb-helper-${t.id}`,
      getDomNode: () => o,
      // In the overflow layer, above the text: in the content layer the text
      // lines lie on top and take the clicks.
      allowEditorOverflow: !0,
      getPosition: () => {
        const l = i.getRange(0) ?? n;
        return {
          position: { lineNumber: l.endLineNumber, column: l.endColumn },
          preference: [this.monaco.editor.ContentWidgetPositionPreference.BELOW]
        };
      }
    };
    this.editor.addContentWidget(s), this.placed.push({ helper: t, decorations: i, widget: s, node: o, shown: r });
  }
  chip(t) {
    const n = document.createElement("span");
    n.style.position = "relative";
    const r = document.createElement("button");
    r.type = "button", r.className = "nb-helper", r.dataset.helper = t.kind;
    const i = t.options.filter((o) => {
      var s;
      return !o.selected && ((s = o.edits) == null ? void 0 : s.length);
    });
    if (t.kind === "slot") {
      r.classList.add("nb-slot"), r.textContent = `▢ ${t.name ?? ""}`;
      const o = t.more ? ` (${t.more} more after it)` : "";
      r.title = `Missing ${t.label}${o}`, r.setAttribute("aria-label", `Fill the argument ${t.label}`), r.onclick = () => this.withFresh(t, (s) => this.openSlot(s));
    } else if (t.kind === "toggle" && i.length === 1) {
      const o = i[0];
      r.textContent = "⇄", r.title = `Change to ${o.label}`, r.setAttribute("aria-label", `Change ${t.label} to ${o.label}`), r.onmouseenter = r.onfocus = () => this.showPreview(o), r.onmouseleave = r.onblur = () => this.clearPreview(), r.onclick = () => this.withFresh(t, (s) => {
        const l = s.options.find((a) => {
          var u;
          return !a.selected && ((u = a.edits) == null ? void 0 : u.length);
        });
        l && this.apply(l);
      });
    } else if (t.kind === "query")
      r.innerHTML = '(+) <span class="nb-car">▼</span>', r.title = t.type ?? "add a clause", r.setAttribute("aria-label", `Query: ${t.type ?? "add a clause"}`), r.setAttribute("aria-haspopup", "menu"), r.onclick = () => this.withFresh(t, (o) => this.openMenu(n, o));
    else if (t.kind === "fix" && t.message) {
      r.classList.add("nb-fix"), r.dataset.fix = "diagnostic";
      const o = t.label.length > 22 ? t.label.slice(0, 21) + "…" : t.label;
      r.innerHTML = '⚡ <span class="nb-fix-label"></span> <span class="nb-car">▼</span>', r.querySelector(".nb-fix-label").textContent = o, r.title = `${t.message}: ${t.label}`, r.setAttribute("aria-label", `Fix: ${t.label} (${t.message})`), r.setAttribute("aria-haspopup", "menu");
      const s = t.options[0];
      r.onmouseenter = r.onfocus = () => s && this.showPreview(s), r.onmouseleave = r.onblur = () => this.clearPreview(), r.onclick = () => this.withFresh(t, (l) => this.openMenu(n, l));
    } else t.kind === "fix" ? (r.classList.add("nb-fix"), r.innerHTML = 'fix <span class="nb-car">▼</span>', r.title = `Unknown name ${t.source}`, r.setAttribute("aria-label", `Fix the unknown name ${t.source}`), r.setAttribute("aria-haspopup", "menu"), r.onclick = () => this.withFresh(t, (o) => this.openMenu(n, o))) : t.kind === "fields" ? (r.innerHTML = `${t.label} <span class="nb-car">▼</span>`, r.setAttribute("aria-label", `Add the missing fields of ${t.type ?? "the record"}`), r.setAttribute("aria-haspopup", "menu"), r.onclick = () => this.withFresh(t, (o) => this.openMenu(n, o))) : (r.innerHTML = '<span class="nb-car">▼</span>', r.setAttribute("aria-label", `Choose ${t.label}`), r.setAttribute("aria-haspopup", "menu"), r.onclick = () => this.withFresh(t, (o) => this.openMenu(n, o)));
    return r.onkeydown = (o) => {
      o.key === "Escape" && (o.preventDefault(), this.clearPreview(), this.editor.focus());
    }, n.appendChild(r), n;
  }
  /** A chip's options as a menu beside it: its own content widget (Monaco
   *  puts it below or above, and lets it leave the editor's box), driven
   *  with the keys of VS Code's suggest list while the editor keeps the
   *  focus; the selected option is previewed in place. */
  openMenu(t, n) {
    var C;
    (C = this.menu) == null || C.close();
    const r = this.placed.find((N) => N.helper === n), i = (r == null ? void 0 : r.decorations.getRange(0)) ?? this.range(n.anchor), o = document.createElement("div");
    o.className = "nb-nav nb-helper-menu", o.setAttribute("role", "listbox"), o.onmousedown = (N) => {
      N.preventDefault(), N.stopPropagation();
    };
    const s = n.options;
    let l = Math.max(0, s.findIndex((N) => N.selected));
    const a = () => {
      var v;
      if (o.replaceChildren(), n.message || n.type) {
        const k = document.createElement("div");
        k.className = "nb-nav-head", k.textContent = n.message ?? n.type ?? "", o.appendChild(k);
      }
      const N = document.createElement("div");
      N.className = "nb-nav-list", s.forEach((k, E) => {
        const x = document.createElement("div");
        x.className = "nb-nav-item" + (E === l ? " nb-sel" : ""), x.setAttribute("role", "option"), x.dataset.option = k.label;
        const z = document.createElement("span");
        if (z.className = "nb-nav-name", z.textContent = k.label, x.appendChild(z), k.selected) {
          const j = document.createElement("span");
          j.className = "nb-nav-type nb-fit", j.textContent = "✓", x.appendChild(j);
        }
        x.onmouseenter = () => {
          var j;
          l !== E && (l = E, N.querySelectorAll(".nb-nav-item").forEach((P, M) => P.classList.toggle("nb-sel", M === E)), (j = k.edits) != null && j.length ? this.showPreview(k) : this.clearPreview());
        }, x.onclick = () => u(k), N.appendChild(x);
      }), o.appendChild(N);
      const d = document.createElement("span");
      d.className = "nb-nav-help", d.textContent = "↑↓ move · Enter/Tab apply · Esc close", o.appendChild(d);
      const f = s[l];
      (v = f == null ? void 0 : f.edits) != null && v.length ? this.showPreview(f) : this.clearPreview(), this.editor.layoutContentWidget(p);
    }, u = (N) => {
      var d;
      (d = N.edits) != null && d.length ? this.apply(N) : S();
    }, p = {
      getId: () => `nb-helper-menu-${n.id}`,
      getDomNode: () => o,
      getPosition: () => ({
        position: { lineNumber: i.endLineNumber, column: i.endColumn },
        preference: [this.monaco.editor.ContentWidgetPositionPreference.BELOW, this.monaco.editor.ContentWidgetPositionPreference.ABOVE]
      }),
      allowEditorOverflow: !0
    }, h = [
      this.editor.onKeyDown((N) => {
        const d = N.browserEvent.key;
        if (d === "ArrowDown" || d === "ArrowUp")
          l = (l + (d === "ArrowDown" ? 1 : s.length - 1)) % s.length, a();
        else if (d === "Home" || d === "End")
          l = d === "Home" ? 0 : s.length - 1, a();
        else if (d === "Enter" || d === "Tab") {
          const f = s[l];
          f && u(f);
        } else if (d === "Escape")
          S();
        else
          return;
        N.preventDefault(), N.stopPropagation();
      }),
      this.editor.onDidChangeModelContent(() => S()),
      this.editor.onDidBlurEditorWidget(() => S())
    ], m = (N) => {
      o.contains(N.target) || S();
    };
    let y = !0;
    const S = () => {
      y && (y = !1, h.forEach((N) => N.dispose()), document.removeEventListener("mousedown", m, !0), this.editor.removeContentWidget(p), this.clearPreview(), this.menu = null, this.resume());
    };
    document.addEventListener("mousedown", m, !0), this.editor.addContentWidget(p), this.menu = { close: S }, a(), this.editor.focus();
  }
  /** The option's edits shown in place: the old text struck through, the new text after it. */
  showPreview(t) {
    this.clearPreview();
    const n = [];
    for (const r of t.edits ?? []) {
      const i = this.range(r.range), o = this.placed.find((s) => {
        var l;
        return (l = s.decorations.getRange(0)) == null ? void 0 : l.equalsRange(i);
      });
      if (o) {
        o.decorations.set([this.anchorDecoration(o.helper, i, r.text)]), this.previewed.push(o);
        continue;
      }
      n.push({ range: i, options: { inlineClassName: "nb-helper-old" } }), n.push({
        range: new this.monaco.Range(i.endLineNumber, i.endColumn, i.endLineNumber, i.endColumn),
        options: { after: { content: r.text, inlineClassName: "nb-helper-new" } }
      });
    }
    this.preview.set(n);
  }
  clearPreview() {
    for (const t of this.previewed) {
      const n = t.decorations.getRange(0);
      n && t.decorations.set([this.anchorDecoration(t.helper, n, void 0, t.shown)]);
    }
    this.previewed = [], this.preview.clear();
  }
  apply(t) {
    var r;
    (r = this.menu) == null || r.close(), this.clearPreview();
    const n = (t.edits ?? []).map((i) => ({ range: this.range(i.range), text: i.text, forceMoveMarkers: !0 }));
    if (n.length !== 0) {
      if (this.applying = !0, this.editor.pushUndoStop(), this.editor.executeEdits("nb-helper", n), this.editor.pushUndoStop(), this.applying = !1, t.cursor) {
        const i = { lineNumber: t.cursor.line + 1, column: t.cursor.column + 1 };
        this.editor.setPosition(i), t.expected && setTimeout(() => void this.openAt(i, t.expected), 0);
      }
      this.editor.focus();
    }
  }
  /** Alt+Enter: the helper on the cursor's line, or the next one after it. */
  focusNearest() {
    const t = this.editor.getPosition();
    if (!t) return;
    const r = this.placed.map((i) => ({ p: i, r: i.decorations.getRange(0) })).filter((i) => !!i.r && i.r.endLineNumber >= t.lineNumber).sort((i, o) => i.r.endLineNumber - o.r.endLineNumber || i.r.endColumn - o.r.endColumn)[0];
    r && (this.onCursorLine(r.r) || this.editor.setPosition({ lineNumber: r.r.endLineNumber, column: r.r.endColumn }), ra(r.p.node));
  }
  /** Whether a range lies on the cursor's line. */
  onCursorLine(t) {
    var r;
    const n = ((r = this.editor.getPosition()) == null ? void 0 : r.lineNumber) ?? -1;
    return t.startLineNumber <= n && n <= t.endLineNumber;
  }
  /** Chips show on the cursor's line only. */
  showCursorLine() {
    var t;
    for (const n of this.placed) {
      const r = n.decorations.getRange(0);
      if (!r) continue;
      const i = this.onCursorLine(r);
      i !== n.shown && (n.shown = i, n.node.classList.toggle("nb-helper-off", !i), this.previewed.includes(n) || n.decorations.set([this.anchorDecoration(n.helper, r, void 0, i)]), this.editor.layoutContentWidget(n.widget));
    }
    (t = this.statements) == null || t.avoidChips();
  }
}
function ra(e, t = 10) {
  requestAnimationFrame(() => {
    const n = e.querySelector("button");
    n == null || n.focus(), n && document.activeElement !== n && t > 0 && ra(e, t - 1);
  });
}
const Cd = (e, t = 16) => /* @__PURE__ */ c.jsx("svg", { width: t, height: t, "aria-hidden": "true", style: { flex: "none" }, children: /* @__PURE__ */ c.jsx("use", { href: `#nb-i-${e}`, width: t, height: t }) });
function cb(e) {
  return e.connector && e.operation ? `${e.connector.name} → ${e.operation}` : e.label ?? po[e.kind] ?? e.kind;
}
function ub({ functions: e, onPick: t, onClose: n }) {
  return /* @__PURE__ */ c.jsxs("nav", { className: "nb-rail-sidebar", "aria-label": "Flow", style: { width: 220, flex: "none", borderRight: "1px solid #e2e8f0", background: "#f8fafc", overflow: "auto", font: "12px var(--bviz-sans, system-ui)" }, children: [
    /* @__PURE__ */ c.jsxs("div", { style: { display: "flex", alignItems: "center", justifyContent: "space-between", padding: "8px 10px 4px" }, children: [
      /* @__PURE__ */ c.jsx("span", { style: { fontSize: 11, fontWeight: 600, letterSpacing: "0.06em", textTransform: "uppercase", color: "#64748b" }, children: "Flow" }),
      /* @__PURE__ */ c.jsx("button", { type: "button", "aria-label": "Close the side bar", onClick: n, style: { border: 0, background: "none", cursor: "pointer", color: "#64748b", fontSize: 14 }, children: "×" })
    ] }),
    e.map((r) => /* @__PURE__ */ c.jsxs("div", { style: { padding: "2px 6px 8px" }, children: [
      /* @__PURE__ */ c.jsxs("button", { type: "button", "data-step-line": r.first, onClick: () => t(r.first + 1), style: zd(0, !0), children: [
        Cd(r.workflow ? "wstart" : "start"),
        /* @__PURE__ */ c.jsx("span", { style: Ed, children: r.name })
      ] }),
      r.steps.map((i) => /* @__PURE__ */ c.jsxs("button", { type: "button", "data-step-line": i.first, "data-kind": i.kind, title: i.text, onClick: () => t(i.first + 1), style: zd(i.depth + 1), children: [
        Cd(zh(i)),
        /* @__PURE__ */ c.jsx("span", { style: Ed, children: cb(i) })
      ] }, i.first))
    ] }, `${r.name}:${r.first}`))
  ] });
}
const Ed = { overflow: "hidden", textOverflow: "ellipsis", whiteSpace: "nowrap" }, zd = (e, t = !1) => ({
  display: "flex",
  alignItems: "center",
  gap: 6,
  width: "100%",
  padding: `2px 4px 2px ${4 + e * 12}px`,
  border: 0,
  borderRadius: 5,
  background: "none",
  color: "#0f172a",
  font: "inherit",
  fontWeight: t ? 600 : 400,
  textAlign: "left",
  cursor: "pointer"
});
function db(e, t) {
  if (e === t) return null;
  let n = 0;
  const r = Math.min(e.length, t.length);
  for (; n < r && e.charCodeAt(n) === t.charCodeAt(n); ) n++;
  let i = 0;
  for (; i < r - n && e.charCodeAt(e.length - 1 - i) === t.charCodeAt(t.length - 1 - i); ) i++;
  return { start: n, end: e.length - i, text: t.slice(n, t.length - i) };
}
let jd = !1;
function fb(e) {
  jd || (jd = !0, e.languages.register({ id: "ballerina", extensions: [".bal"] }), e.languages.setLanguageConfiguration("ballerina", {
    comments: { lineComment: "//" },
    brackets: [
      ["{", "}"],
      ["[", "]"],
      ["(", ")"]
    ],
    autoClosingPairs: [
      { open: "{", close: "}" },
      { open: "[", close: "]" },
      { open: "(", close: ")" },
      { open: '"', close: '"' },
      { open: "`", close: "`" }
    ],
    surroundingPairs: [
      { open: "{", close: "}" },
      { open: "[", close: "]" },
      { open: "(", close: ")" },
      { open: '"', close: '"' },
      { open: "`", close: "`" }
    ]
  }), e.languages.setMonarchTokensProvider("ballerina", {
    defaultToken: "",
    tokenPostfix: ".bal",
    keywords: [
      "import",
      "public",
      "private",
      "function",
      "service",
      "resource",
      "listener",
      "remote",
      "return",
      "returns",
      "if",
      "else",
      "while",
      "foreach",
      "in",
      "match",
      "do",
      "on",
      "fail",
      "check",
      "checkpanic",
      "panic",
      "trap",
      "lock",
      "transaction",
      "retry",
      "commit",
      "rollback",
      "fork",
      "worker",
      "wait",
      "flush",
      "start",
      "true",
      "false",
      "null",
      "final",
      "const",
      "configurable",
      "isolated",
      "transactional",
      "readonly",
      "distinct",
      "type",
      "record",
      "object",
      "class",
      "enum",
      "error",
      "annotation",
      "xmlns",
      "as",
      "from",
      "where",
      "select",
      "let",
      "new",
      "is",
      "typeof",
      "break",
      "continue",
      "limit",
      "order",
      "by",
      "ascending",
      "descending",
      "group",
      "join",
      "outer",
      "equals",
      "collect",
      "table",
      "key",
      "stream",
      "service",
      "module",
      "source"
    ],
    typeKeywords: [
      "int",
      "float",
      "decimal",
      "boolean",
      "string",
      "byte",
      "any",
      "anydata",
      "never",
      "json",
      "xml",
      "handle",
      "map",
      "future",
      "typedesc",
      "var",
      "()"
    ],
    operators: [
      "=",
      ">",
      "<",
      "!",
      "~",
      "?",
      ":",
      "==",
      "<=",
      ">=",
      "!=",
      "===",
      "!==",
      "&&",
      "||",
      "+",
      "-",
      "*",
      "/",
      "%",
      "++",
      "--",
      "<<",
      ">>",
      ">>>",
      "&",
      "|",
      "^",
      "!=",
      "=>",
      "->",
      "->>",
      "?.",
      "?:",
      "..."
    ],
    symbols: /[=><!~?:&|+\-*/^%]+/,
    escapes: /\\(?:[abfnrtv\\"']|x[0-9A-Fa-f]{1,4}|u[0-9A-Fa-f]{4}|U[0-9A-Fa-f]{8})/,
    tokenizer: {
      root: [
        // Identifiers and keywords
        [/[a-zA-Z_][\w]*/, {
          cases: {
            "@keywords": "keyword",
            "@typeKeywords": "type",
            "@default": "identifier"
          }
        }],
        // Whitespace
        { include: "@whitespace" },
        // Delimiters and operators
        [/[{}()[\]]/, "@brackets"],
        [/[<>](?!@symbols)/, "@brackets"],
        [/@symbols/, {
          cases: {
            "@operators": "operator",
            "@default": ""
          }
        }],
        // Numbers
        [/\d*\.\d+([eE][-+]?\d+)?/, "number.float"],
        [/0[xX][0-9a-fA-F]+/, "number.hex"],
        [/\d+/, "number"],
        // Delimiter
        [/[;,.]/, "delimiter"],
        // Strings
        [/"([^"\\]|\\.)*$/, "string.invalid"],
        [/"/, "string", "@string"],
        // Annotations
        [/@[a-zA-Z_][\w]*(?::[a-zA-Z_][\w]*)?/, "annotation"]
      ],
      string: [
        [/[^\\"]+/, "string"],
        [/@escapes/, "string.escape"],
        [/\\./, "string.escape.invalid"],
        [/"/, "string", "@pop"]
      ],
      whitespace: [
        [/[ \t\r\n]+/, ""],
        [/\/\/.*$/, "comment"]
      ]
    }
  }));
}
const pb = {
  position: "relative",
  flex: 1,
  minHeight: 360,
  background: "var(--bviz-surface)"
};
function hb({
  value: e,
  onChange: t,
  ariaLabel: n,
  style: r,
  path: i,
  readOnly: o,
  diagnostics: s,
  diagnosticsText: l,
  helpers: a,
  onEditorMount: u,
  onOpenLowCode: p
}) {
  const h = b.useRef(null), m = b.useRef(null), [y, S] = b.useState(!1), C = b.useRef(null), [N, d] = b.useState(null), f = b.useRef(p);
  f.current = p;
  const v = b.useCallback((j, P) => {
    h.current = j, m.current = P, fb(P), S(!0), u == null || u(j, P);
  }, [u]);
  b.useEffect(() => {
    const j = h.current, P = m.current;
    if (!y || !j || !P || !a) return;
    const M = new ab(j, P, a);
    C.current = M, M.rail.openLowCode = f.current ? (W) => {
      var V;
      return (V = f.current) == null ? void 0 : V.call(f, W);
    } : void 0;
    const D = () => d({ ...M.rail.state }), U = M.rail.subscribe(D);
    return D(), () => {
      U(), C.current = null, d(null), M.dispose();
    };
  }, [y, a]);
  const k = b.useCallback((j) => {
    var M;
    const P = h.current;
    P && (P.revealLineInCenterIfOutsideViewport(j), P.setPosition({ lineNumber: j, column: ((M = P.getModel()) == null ? void 0 : M.getLineFirstNonWhitespaceColumn(j)) || 1 }), P.focus());
  }, []), E = b.useCallback(
    (j, P) => {
      const M = (P == null ? void 0 : P.changes.map((D) => D.rangeOffset)) ?? [];
      t(j ?? "", M.length ? Math.min(...M) : void 0);
    },
    [t]
  ), x = b.useRef(null), z = b.useCallback(() => {
    const j = h.current, P = m.current, M = x.current, D = j == null ? void 0 : j.getModel();
    if (!j || !P || !M || !D) return;
    const U = M.decos.getRanges();
    P.editor.setModelMarkers(
      D,
      "ballerina-diag",
      M.items.map((W, V) => {
        const I = U[V];
        return {
          severity: W.severity,
          startLineNumber: I.startLineNumber,
          startColumn: I.startColumn,
          endLineNumber: I.endLineNumber,
          endColumn: I.endColumn,
          message: W.d.hint ? `${W.d.message}
${W.d.hint}` : W.d.message,
          source: W.d.code
        };
      })
    );
  }, []);
  return b.useEffect(() => {
    var B;
    const j = h.current, P = m.current, M = j == null ? void 0 : j.getModel();
    if (!j || !P || !M) return;
    const D = M.getValue(), U = l ?? D, W = U === D ? null : db(U, D), V = W ? W.text.length - (W.end - W.start) : 0, I = [], A = [];
    for (const w of s ?? []) {
      let T = typeof w.start == "number" ? w.start : gb(U, (w.line ?? 1) - 1, w.col ?? 0), R = typeof w.end == "number" && w.end > T ? w.end : T;
      if (W && !(R <= W.start))
        if (T >= W.end)
          T += V, R += V;
        else
          continue;
      const $ = M.getPositionAt(T);
      let F = M.getPositionAt(R);
      if (F.lineNumber === $.lineNumber && F.column <= $.column) {
        const G = M.getLineLength($.lineNumber);
        F = { lineNumber: $.lineNumber, column: G > 0 ? Math.max(G + 1, $.column + 1) : $.column + 1 };
      }
      const K = w.severity === "warning" ? P.MarkerSeverity.Warning : w.severity === "info" ? P.MarkerSeverity.Hint : P.MarkerSeverity.Error;
      I.push({ d: w, severity: K }), A.push({
        range: new P.Range($.lineNumber, $.column, F.lineNumber, F.column),
        options: {
          stickiness: P.editor.TrackedRangeStickiness.NeverGrowsWhenTypingAtEdges,
          glyphMarginClassName: `mv2-glyph-${w.severity ?? "error"}`,
          glyphMarginHoverMessage: { value: w.hint ? `${w.message}

${w.hint}` : w.message }
        }
      });
    }
    return (B = x.current) == null || B.decos.clear(), x.current = { decos: j.createDecorationsCollection(A), items: I }, z(), () => {
      var T, R;
      (T = x.current) == null || T.decos.clear(), x.current = null;
      const w = (R = h.current) == null ? void 0 : R.getModel();
      m.current && w && m.current.editor.setModelMarkers(w, "ballerina-diag", []);
    };
  }, [s, l, y, z]), b.useEffect(() => {
    const j = h.current;
    if (!y || !j) return;
    const P = j.onDidChangeModelContent((M) => {
      const D = x.current, U = j.getModel();
      if (!D || !U || D.items.length === 0) return;
      const W = D.decos.getRanges(), V = /* @__PURE__ */ new Set();
      for (const T of M.changes) {
        const R = T.rangeOffset, $ = T.rangeOffset + T.text.length;
        W.forEach((F, K) => {
          const G = U.getOffsetAt({ lineNumber: F.startLineNumber, column: F.startColumn }), ae = U.getOffsetAt({ lineNumber: F.endLineNumber, column: F.endColumn });
          R <= ae && $ >= G && V.add(K);
        });
      }
      if (V.size === 0) return;
      const I = D.items.map((T, R) => R).filter((T) => !V.has(T)), A = D.decos.getRanges(), B = I.map((T) => ({ range: A[T], options: {} })), w = I.map((T) => D.items[T]);
      D.decos.set(
        B.map((T, R) => ({
          range: T.range,
          options: {
            stickiness: 1,
            glyphMarginClassName: `mv2-glyph-${w[R].d.severity ?? "error"}`,
            glyphMarginHoverMessage: { value: w[R].d.message }
          }
        }))
      ), D.items = w, z();
    });
    return () => P.dispose();
  }, [y, z]), /* @__PURE__ */ c.jsxs("div", { style: { ...pb, ...r, display: "flex" }, "aria-label": n, children: [
    (N == null ? void 0 : N.mode) === "sidebar" && /* @__PURE__ */ c.jsx(ub, { functions: N.functions, onPick: k, onClose: () => {
      var j;
      return (j = C.current) == null ? void 0 : j.rail.setMode("rail");
    } }),
    /* @__PURE__ */ c.jsx("div", { style: { flex: 1, minWidth: 0, height: "100%" }, children: /* @__PURE__ */ c.jsx(
      Bx,
      {
        height: "100%",
        path: i,
        language: "ballerina",
        theme: "vs",
        value: e,
        onChange: E,
        onMount: v,
        options: {
          fontFamily: "var(--bviz-mono)",
          fontSize: 13,
          // With the flow rail, the rail draws the line numbers after itself (its own are off).
          lineNumbers: N ? "off" : "on",
          minimap: { enabled: !1 },
          scrollBeyondLastLine: !1,
          smoothScrolling: !0,
          renderLineHighlight: "gutter",
          tabSize: 4,
          wordWrap: "off",
          automaticLayout: !0,
          readOnly: o,
          glyphMargin: !0,
          // Menus and chips live on the page, above the panes around the editor.
          fixedOverflowWidgets: !0,
          overflowWidgetsDomNode: mb()
        }
      }
    ) })
  ] });
}
function mb() {
  let e = document.getElementById("nb-monaco-overflow");
  return e || (e = document.createElement("div"), e.id = "nb-monaco-overflow", e.className = "monaco-editor", e.style.cssText = "position:fixed;top:0;left:0;width:0;height:0;z-index:50", document.body.append(e)), e;
}
function gb(e, t, n) {
  let r = 0;
  for (let i = 0; i < t; i++) {
    const o = e.indexOf(`
`, r);
    if (o < 0) return e.length;
    r = o + 1;
  }
  return Math.min(r + n, e.length);
}
const vb = {
  display: "flex",
  alignItems: "center",
  gap: 10,
  padding: "8px 12px",
  borderBottom: "1px solid var(--bviz-border)",
  background: "var(--bviz-surface-alt)",
  fontSize: 12,
  fontFamily: "var(--bviz-mono)"
}, yb = {
  display: "inline-flex",
  border: "1px solid var(--bviz-border)",
  borderRadius: 6,
  overflow: "hidden"
}, xb = (e) => ({
  padding: "4px 12px",
  fontSize: 12,
  border: 0,
  background: e ? "var(--bviz-accent)" : "var(--bviz-surface)",
  color: e ? "#fff" : "var(--bviz-ink)",
  cursor: "pointer",
  fontFamily: "inherit"
}), bb = {
  display: "flex",
  gap: 0,
  padding: "0 12px",
  borderBottom: "1px solid var(--bviz-border)",
  background: "var(--bviz-surface-alt)",
  overflowX: "auto"
}, wb = (e) => ({
  padding: "8px 14px",
  fontSize: 12,
  fontFamily: "var(--bviz-mono)",
  color: e ? "var(--bviz-accent)" : "var(--bviz-ink-muted)",
  borderBottom: e ? "2px solid var(--bviz-accent)" : "2px solid transparent",
  cursor: "pointer",
  whiteSpace: "nowrap",
  display: "flex",
  alignItems: "center",
  gap: 6
}), kb = {
  width: 6,
  height: 6,
  borderRadius: "50%",
  background: "var(--bviz-warn)"
}, Sb = (e) => ({
  padding: "6px 12px",
  borderTop: "1px solid var(--bviz-border)",
  fontSize: 12,
  background: e === "err" ? "#fdecea" : e === "ok" ? "#e8f5e9" : "var(--bviz-surface-alt)",
  color: e === "err" ? "var(--bviz-danger)" : e === "ok" ? "var(--bviz-ok)" : "var(--bviz-ink-muted)",
  display: "flex",
  justifyContent: "space-between",
  alignItems: "center"
}), Tr = {
  padding: "4px 10px",
  fontSize: 12,
  borderRadius: 6,
  border: "1px solid var(--bviz-border)",
  background: "var(--bviz-surface)",
  color: "var(--bviz-ink)",
  cursor: "pointer",
  fontFamily: "inherit"
};
function Cb({ mode: e, onChange: t }) {
  return /* @__PURE__ */ c.jsx("div", { style: yb, role: "tablist", "aria-label": "Editor mode", children: ["text", "lowcode", "graph"].map((n) => /* @__PURE__ */ c.jsx(
    "button",
    {
      type: "button",
      role: "tab",
      "aria-selected": e === n,
      style: xb(e === n),
      onClick: () => t(n),
      children: n === "text" ? "Text" : n === "lowcode" ? "Low-code" : "Graph"
    },
    n
  )) });
}
function Eb({
  files: e,
  activePath: t,
  dirtyPaths: n,
  onSelect: r
}) {
  return e.length <= 1 ? null : /* @__PURE__ */ c.jsx("div", { style: bb, role: "tablist", "aria-label": "Files", children: e.map((i) => /* @__PURE__ */ c.jsxs(
    "div",
    {
      role: "tab",
      "aria-selected": i.path === t,
      tabIndex: 0,
      style: wb(i.path === t),
      onClick: () => r(i.path),
      onKeyDown: (o) => {
        (o.key === "Enter" || o.key === " ") && (o.preventDefault(), r(i.path));
      },
      children: [
        i.path,
        n.has(i.path) && /* @__PURE__ */ c.jsx("span", { style: kb })
      ]
    },
    i.path
  )) });
}
function zb({
  state: e,
  statusText: t,
  charCount: n
}) {
  return /* @__PURE__ */ c.jsxs("div", { style: Sb(e), children: [
    /* @__PURE__ */ c.jsx("span", { children: t }),
    /* @__PURE__ */ c.jsxs("span", { style: { fontFamily: "var(--bviz-mono)" }, children: [
      n,
      " chars · saved locally"
    ] })
  ] });
}
function jb({ result: e }) {
  return e.loadError || e.errors.length === 0 ? null : /* @__PURE__ */ c.jsx(
    "ul",
    {
      style: {
        margin: 0,
        padding: "8px 12px",
        borderTop: "1px solid var(--bviz-border)",
        background: "var(--bviz-surface-alt)",
        fontFamily: "var(--bviz-mono)",
        fontSize: 12,
        maxHeight: 140,
        overflow: "auto",
        listStyle: "disc",
        paddingInlineStart: 28
      },
      children: e.errors.map((t, n) => /* @__PURE__ */ c.jsxs(
        "li",
        {
          style: {
            color: t.severity === "warning" ? "var(--bviz-warning, #b07d00)" : t.severity === "info" ? "var(--bviz-ink-muted)" : "var(--bviz-danger)"
          },
          children: [
            /* @__PURE__ */ c.jsxs("span", { style: { opacity: 0.7, marginRight: 6 }, children: [
              "[",
              (t.severity ?? "error").toUpperCase(),
              t.semantic ? " · sema" : " · parse",
              typeof t.line == "number" ? ` · L${t.line}` : "",
              "]"
            ] }),
            t.message,
            t.hint ? /* @__PURE__ */ c.jsxs("span", { style: { opacity: 0.75 }, children: [
              " — hint: ",
              t.hint
            ] }) : null
          ]
        },
        n
      ))
    }
  );
}
const Nb = "balc.editor", Mb = 400, Nh = (e) => `${Nb}.${e}.v1`;
function il(e) {
  var t;
  try {
    const n = window.localStorage.getItem(Nh(e));
    if (!n) return null;
    const r = JSON.parse(n);
    return (t = r == null ? void 0 : r.files) != null && t.length ? r : null;
  } catch {
    return null;
  }
}
function Tb(e, t) {
  try {
    window.localStorage.setItem(Nh(e), JSON.stringify(t));
  } catch {
  }
}
const Lb = (e) => ({
  border: e ? "none" : "1px solid var(--bviz-border)",
  borderRadius: e ? 0 : 10,
  background: "var(--bviz-surface)",
  display: "flex",
  flexDirection: "column",
  ...e ? { flex: 1, minHeight: 0 } : { minHeight: 540 },
  overflow: "hidden"
});
function Pb(e) {
  const t = [];
  return e.errorCount > 0 && t.push(`${e.errorCount} error${e.errorCount === 1 ? "" : "s"}`), e.warningCount > 0 && t.push(`${e.warningCount} warning${e.warningCount === 1 ? "" : "s"}`), t.length === 0 && t.push(`${e.errors.length} issue${e.errors.length === 1 ? "" : "s"}`), t.join(", ") + (e.semanticRan ? "" : " (parse only)");
}
function $b({ id: e, initial: t, host: n, hideTopBar: r }) {
  var B;
  const i = b.useMemo(
    () => t.map((w) => ({ ...w })),
    [t]
  ), [o, s] = b.useState(() => {
    var T, R, $;
    const w = (T = n == null ? void 0 : n.load) == null ? void 0 : T.call(n);
    if ((R = w == null ? void 0 : w.files) != null && R.length) return w.files;
    if (!n) {
      const F = il(e);
      if (($ = F == null ? void 0 : F.files) != null && $.length) return F.files;
    }
    return i.map((F) => ({ ...F }));
  }), [l, a] = b.useState(() => {
    var T, R;
    const w = (T = n == null ? void 0 : n.load) == null ? void 0 : T.call(n);
    if (w != null && w.active) return w.active;
    if (!n) {
      const $ = il(e);
      if ($ != null && $.active) return $.active;
    }
    return ((R = i[0]) == null ? void 0 : R.path) ?? "";
  }), [u, p] = b.useState(() => {
    if (n) return "text";
    const w = il(e);
    return (w == null ? void 0 : w.mode) ?? "text";
  }), [h, m] = b.useState(null), [y, S] = b.useState([]), [C, N] = b.useState(!1), [d, f] = b.useState(!1), [v, k] = b.useState(null), E = b.useRef(null);
  b.useEffect(() => {
    n || Tb(e, { files: o, active: l, mode: u });
  }, [n, e, o, l, u]);
  const x = b.useRef(n == null ? void 0 : n.onChange);
  x.current = n == null ? void 0 : n.onChange, b.useEffect(() => {
    var w;
    (w = x.current) == null || w.call(x, o);
  }, [o]), b.useEffect(() => {
    if (n != null && n.subscribe)
      return n.subscribe((w) => {
        s(w.map((T) => ({ ...T })));
      });
  }, [n]), b.useEffect(() => {
    if (n != null && n.disableValidation) {
      N(!1), m(null);
      return;
    }
    return N(!0), E.current != null && window.clearTimeout(E.current), E.current = window.setTimeout(async () => {
      const w = o.map((R) => `// === ${R.path} ===
${R.content}`).join(`
`), T = await dh(w);
      m(T), S(o.map((R) => ({ path: R.path, content: R.content }))), N(!1);
    }, Mb), () => {
      E.current != null && window.clearTimeout(E.current);
    };
  }, [o, n]);
  const z = b.useMemo(
    () => o.find((w) => w.path === l) ?? o[0],
    [o, l]
  ), j = b.useMemo(() => {
    const w = /* @__PURE__ */ new Map();
    let T = 2, R = 0;
    for (const $ of y) {
      const F = `// === ${$.path} ===
`;
      R += F.length;
      const K = $.content.split(`
`).length;
      w.set($.path, { lineStart: T, byteStart: R, lineCount: K }), R += $.content.length + 1, T += K + 1;
    }
    return w;
  }, [y]), P = b.useMemo(() => {
    const w = h == null ? void 0 : h.errors;
    if (!(w != null && w.length)) return [];
    const T = j.get(l ?? "");
    if (!T) return w;
    const { lineStart: R, byteStart: $, lineCount: F } = T;
    return w.filter((K) => {
      const G = K.line ?? R;
      return G >= R && G < R + F;
    }).map((K) => ({
      ...K,
      line: (K.line ?? R) - R + 1,
      start: K.start != null ? K.start - $ : void 0,
      end: K.end != null ? K.end - $ : void 0
    }));
  }, [h, j, l]), M = b.useMemo(() => {
    const w = /* @__PURE__ */ new Map();
    for (const T of i) w.set(T.path, T.content);
    return w;
  }, [i]), D = b.useMemo(() => {
    const w = /* @__PURE__ */ new Set();
    for (const T of o)
      M.get(T.path) !== T.content && w.add(T.path);
    return w;
  }, [o, M]), U = b.useCallback(
    (w) => {
      s(
        (T) => T.map((R) => R.path === l ? { ...R, content: w } : R)
      );
    },
    [l]
  ), W = b.useCallback(() => {
    var T;
    if (!window.confirm("Discard local changes and restore the original program?"))
      return;
    const w = i.map((R) => ({ ...R }));
    s(w), a(((T = w[0]) == null ? void 0 : T.path) ?? "");
  }, [i]), V = b.useCallback(
    (w, T) => {
      s(
        (R) => R.map(($) => {
          if ($.path !== w.file) return $;
          const F = $.content.slice(0, w.bodySpan.start), K = $.content.slice(w.bodySpan.end);
          return { ...$, content: F + T + K };
        })
      );
    },
    []
  ), I = v ? "err" : C ? "pending" : h == null ? "none" : h.loadError ? "err" : h.valid ? "ok" : "err", A = v ? `Save failed: ${v}` : C ? "Validating…" : h == null ? n != null && n.disableValidation ? "Ready (host-managed validation)" : "Ready" : h.loadError ? h.loadError : h.valid && h.warningCount === 0 ? h.semanticRan ? "Parse + semantic OK" : "Parse OK" : Pb(h);
  return /* @__PURE__ */ c.jsx(
    "div",
    {
      className: "mv2-demo balc-editor-mount",
      style: r ? { padding: 0, flex: 1, display: "flex", flexDirection: "column" } : { padding: 0 },
      children: /* @__PURE__ */ c.jsxs("div", { style: Lb(!!r), children: [
        !r && /* @__PURE__ */ c.jsxs("div", { style: vb, children: [
          /* @__PURE__ */ c.jsx("strong", { style: { fontSize: 12 }, children: "Ballerina Live Editor" }),
          /* @__PURE__ */ c.jsx(Cb, { mode: u, onChange: p }),
          /* @__PURE__ */ c.jsx("span", { style: { flex: 1 } }),
          /* @__PURE__ */ c.jsx("span", { style: { color: "var(--bviz-ink-muted)" }, children: D.size > 0 ? `${D.size} file${D.size === 1 ? "" : "s"} modified` : "unmodified" }),
          (n == null ? void 0 : n.save) && /* @__PURE__ */ c.jsx(
            "button",
            {
              type: "button",
              style: {
                ...Tr,
                background: D.size > 0 ? "var(--bviz-accent)" : Tr.background,
                color: D.size > 0 ? "#fff" : Tr.color,
                borderColor: D.size > 0 ? "var(--bviz-accent)" : Tr.borderColor
              },
              onClick: async () => {
                if (n.save) {
                  f(!0), k(null);
                  try {
                    await n.save(o);
                  } catch (w) {
                    k(w instanceof Error ? w.message : String(w));
                  } finally {
                    f(!1);
                  }
                }
              },
              disabled: d || D.size === 0,
              title: "Write the current contents back to disk",
              children: d ? "… Saving" : "💾 Save"
            }
          ),
          /* @__PURE__ */ c.jsx(
            "button",
            {
              type: "button",
              style: Tr,
              onClick: W,
              title: "Restore the original program",
              children: "⟳ Reset"
            }
          )
        ] }),
        r || u === "text" ? /* @__PURE__ */ c.jsxs(c.Fragment, { children: [
          !r && /* @__PURE__ */ c.jsx(
            Eb,
            {
              files: o,
              activePath: l,
              dirtyPaths: D,
              onSelect: a
            }
          ),
          /* @__PURE__ */ c.jsx(
            hb,
            {
              path: z == null ? void 0 : z.path,
              value: (z == null ? void 0 : z.content) ?? "",
              onChange: U,
              ariaLabel: `Source for ${(z == null ? void 0 : z.path) ?? ""}`,
              diagnostics: P,
              diagnosticsText: (B = y.find((w) => w.path === (z == null ? void 0 : z.path))) == null ? void 0 : B.content,
              helpers: z != null && z.path.endsWith(".bal") ? L0 : null
            },
            z == null ? void 0 : z.path
          ),
          /* @__PURE__ */ c.jsx(
            zb,
            {
              state: I,
              statusText: A,
              charCount: (z == null ? void 0 : z.content.length) ?? 0
            }
          ),
          h && /* @__PURE__ */ c.jsx(jb, { result: h })
        ] }) : u === "lowcode" && !r ? /* @__PURE__ */ c.jsx("div", { style: { flex: 1, display: "flex", padding: 12 }, children: /* @__PURE__ */ c.jsx(hy, { files: o, onPatchBody: V }) }) : r ? null : /* @__PURE__ */ c.jsx("div", { style: { flex: 1, display: "flex", padding: 12 }, children: /* @__PURE__ */ c.jsx(
          z0,
          {
            files: o,
            onFilesChange: (w) => s(w)
          }
        ) })
      ] })
    }
  );
}
function Nd(e) {
  const t = e.filter((i) => i.path.endsWith(".bal"));
  if (t.length === 1) return t[0].content;
  const n = /* @__PURE__ */ new Set(), r = t.map(
    (i) => i.content.split(`
`).filter((o) => {
      const s = /^\s*import\s+[^;]+;\s*$/.test(o);
      return s && n.add(o.trim()), !s;
    }).join(`
`)
  );
  return [...n, "", ...r].join(`
`);
}
let Rb = 0;
function _b(e) {
  const [t, n] = b.useState(e.initial), [r, i] = b.useState(0);
  return b.useEffect(
    () => e.listen((o) => {
      n(o), i((s) => s + 1);
    }),
    [e]
  ), /* @__PURE__ */ c.jsx(
    $b,
    {
      id: `${e.id}.${r}`,
      initial: t,
      hideTopBar: !0,
      host: { load: () => ({ files: t }), onChange: e.onChange }
    },
    r
  );
}
function Ib(e, t) {
  t.engineBase && Vv(new URL(t.engineBase, document.baseURI).href);
  let n = t.files, r = null;
  const i = Hp(e);
  return e.classList.add("nbalc-editor"), i.render(
    /* @__PURE__ */ c.jsx(
      _b,
      {
        id: `embed${Rb++}`,
        initial: t.files,
        listen: (o) => (r = o, () => r = null),
        onChange: (o) => {
          var s;
          n = o, (s = t.onChange) == null || s.call(t, o);
        }
      }
    )
  ), {
    setFiles(o) {
      n = o, r == null || r(o);
    },
    files: () => n,
    run: () => P0(Nd(n)),
    async errors() {
      return (await dh(Nd(n))).errors.filter((s) => !s.severity || s.severity === "error").map((s) => ({ message: s.message, line: s.line }));
    },
    dispose: () => i.unmount()
  };
}
export {
  Ib as mountEditor
};
