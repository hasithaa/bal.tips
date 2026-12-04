function Hh(e) {
  return e && e.__esModule && Object.prototype.hasOwnProperty.call(e, "default") ? e.default : e;
}
var Ld = { exports: {} }, Ko = {}, Pd = { exports: {} }, Y = {};
/**
 * @license React
 * react.production.min.js
 *
 * Copyright (c) Facebook, Inc. and its affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */
var mi = Symbol.for("react.element"), Uh = Symbol.for("react.portal"), Vh = Symbol.for("react.fragment"), Kh = Symbol.for("react.strict_mode"), Qh = Symbol.for("react.profiler"), Yh = Symbol.for("react.provider"), qh = Symbol.for("react.context"), Gh = Symbol.for("react.forward_ref"), Zh = Symbol.for("react.suspense"), Xh = Symbol.for("react.memo"), Jh = Symbol.for("react.lazy"), bc = Symbol.iterator;
function em(e) {
  return e === null || typeof e != "object" ? null : (e = bc && e[bc] || e["@@iterator"], typeof e == "function" ? e : null);
}
var $d = { isMounted: function() {
  return !1;
}, enqueueForceUpdate: function() {
}, enqueueReplaceState: function() {
}, enqueueSetState: function() {
} }, Rd = Object.assign, _d = {};
function ur(e, t, n) {
  this.props = e, this.context = t, this.refs = _d, this.updater = n || $d;
}
ur.prototype.isReactComponent = {};
ur.prototype.setState = function(e, t) {
  if (typeof e != "object" && typeof e != "function" && e != null) throw Error("setState(...): takes an object of state variables to update or a function which returns an object of state variables.");
  this.updater.enqueueSetState(this, e, t, "setState");
};
ur.prototype.forceUpdate = function(e) {
  this.updater.enqueueForceUpdate(this, e, "forceUpdate");
};
function Id() {
}
Id.prototype = ur.prototype;
function sa(e, t, n) {
  this.props = e, this.context = t, this.refs = _d, this.updater = n || $d;
}
var la = sa.prototype = new Id();
la.constructor = sa;
Rd(la, ur.prototype);
la.isPureReactComponent = !0;
var wc = Array.isArray, Ad = Object.prototype.hasOwnProperty, aa = { current: null }, Dd = { key: !0, ref: !0, __self: !0, __source: !0 };
function Od(e, t, n) {
  var r, i = {}, o = null, s = null;
  if (t != null) for (r in t.ref !== void 0 && (s = t.ref), t.key !== void 0 && (o = "" + t.key), t) Ad.call(t, r) && !Dd.hasOwnProperty(r) && (i[r] = t[r]);
  var l = arguments.length - 2;
  if (l === 1) i.children = n;
  else if (1 < l) {
    for (var a = Array(l), c = 0; c < l; c++) a[c] = arguments[c + 2];
    i.children = a;
  }
  if (e && e.defaultProps) for (r in l = e.defaultProps, l) i[r] === void 0 && (i[r] = l[r]);
  return { $$typeof: mi, type: e, key: o, ref: s, props: i, _owner: aa.current };
}
function tm(e, t) {
  return { $$typeof: mi, type: e.type, key: t, ref: e.ref, props: e.props, _owner: e._owner };
}
function ca(e) {
  return typeof e == "object" && e !== null && e.$$typeof === mi;
}
function nm(e) {
  var t = { "=": "=0", ":": "=2" };
  return "$" + e.replace(/[=:]/g, function(n) {
    return t[n];
  });
}
var kc = /\/+/g;
function ys(e, t) {
  return typeof e == "object" && e !== null && e.key != null ? nm("" + e.key) : t.toString(36);
}
function Ji(e, t, n, r, i) {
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
        case mi:
        case Uh:
          s = !0;
      }
  }
  if (s) return s = e, i = i(s), e = r === "" ? "." + ys(s, 0) : r, wc(i) ? (n = "", e != null && (n = e.replace(kc, "$&/") + "/"), Ji(i, t, n, "", function(c) {
    return c;
  })) : i != null && (ca(i) && (i = tm(i, n + (!i.key || s && s.key === i.key ? "" : ("" + i.key).replace(kc, "$&/") + "/") + e)), t.push(i)), 1;
  if (s = 0, r = r === "" ? "." : r + ":", wc(e)) for (var l = 0; l < e.length; l++) {
    o = e[l];
    var a = r + ys(o, l);
    s += Ji(o, t, n, a, i);
  }
  else if (a = em(e), typeof a == "function") for (e = a.call(e), l = 0; !(o = e.next()).done; ) o = o.value, a = r + ys(o, l++), s += Ji(o, t, n, a, i);
  else if (o === "object") throw t = String(e), Error("Objects are not valid as a React child (found: " + (t === "[object Object]" ? "object with keys {" + Object.keys(e).join(", ") + "}" : t) + "). If you meant to render a collection of children, use an array instead.");
  return s;
}
function zi(e, t, n) {
  if (e == null) return e;
  var r = [], i = 0;
  return Ji(e, r, "", "", function(o) {
    return t.call(n, o, i++);
  }), r;
}
function rm(e) {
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
var je = { current: null }, eo = { transition: null }, im = { ReactCurrentDispatcher: je, ReactCurrentBatchConfig: eo, ReactCurrentOwner: aa };
function Fd() {
  throw Error("act(...) is not supported in production builds of React.");
}
Y.Children = { map: zi, forEach: function(e, t, n) {
  zi(e, function() {
    t.apply(this, arguments);
  }, n);
}, count: function(e) {
  var t = 0;
  return zi(e, function() {
    t++;
  }), t;
}, toArray: function(e) {
  return zi(e, function(t) {
    return t;
  }) || [];
}, only: function(e) {
  if (!ca(e)) throw Error("React.Children.only expected to receive a single React element child.");
  return e;
} };
Y.Component = ur;
Y.Fragment = Vh;
Y.Profiler = Qh;
Y.PureComponent = sa;
Y.StrictMode = Kh;
Y.Suspense = Zh;
Y.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED = im;
Y.act = Fd;
Y.cloneElement = function(e, t, n) {
  if (e == null) throw Error("React.cloneElement(...): The argument must be a React element, but you passed " + e + ".");
  var r = Rd({}, e.props), i = e.key, o = e.ref, s = e._owner;
  if (t != null) {
    if (t.ref !== void 0 && (o = t.ref, s = aa.current), t.key !== void 0 && (i = "" + t.key), e.type && e.type.defaultProps) var l = e.type.defaultProps;
    for (a in t) Ad.call(t, a) && !Dd.hasOwnProperty(a) && (r[a] = t[a] === void 0 && l !== void 0 ? l[a] : t[a]);
  }
  var a = arguments.length - 2;
  if (a === 1) r.children = n;
  else if (1 < a) {
    l = Array(a);
    for (var c = 0; c < a; c++) l[c] = arguments[c + 2];
    r.children = l;
  }
  return { $$typeof: mi, type: e.type, key: i, ref: o, props: r, _owner: s };
};
Y.createContext = function(e) {
  return e = { $$typeof: qh, _currentValue: e, _currentValue2: e, _threadCount: 0, Provider: null, Consumer: null, _defaultValue: null, _globalName: null }, e.Provider = { $$typeof: Yh, _context: e }, e.Consumer = e;
};
Y.createElement = Od;
Y.createFactory = function(e) {
  var t = Od.bind(null, e);
  return t.type = e, t;
};
Y.createRef = function() {
  return { current: null };
};
Y.forwardRef = function(e) {
  return { $$typeof: Gh, render: e };
};
Y.isValidElement = ca;
Y.lazy = function(e) {
  return { $$typeof: Jh, _payload: { _status: -1, _result: e }, _init: rm };
};
Y.memo = function(e, t) {
  return { $$typeof: Xh, type: e, compare: t === void 0 ? null : t };
};
Y.startTransition = function(e) {
  var t = eo.transition;
  eo.transition = {};
  try {
    e();
  } finally {
    eo.transition = t;
  }
};
Y.unstable_act = Fd;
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
Pd.exports = Y;
var k = Pd.exports;
const Qn = /* @__PURE__ */ Hh(k);
/**
 * @license React
 * react-jsx-runtime.production.min.js
 *
 * Copyright (c) Facebook, Inc. and its affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */
var om = k, sm = Symbol.for("react.element"), lm = Symbol.for("react.fragment"), am = Object.prototype.hasOwnProperty, cm = om.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED.ReactCurrentOwner, um = { key: !0, ref: !0, __self: !0, __source: !0 };
function Wd(e, t, n) {
  var r, i = {}, o = null, s = null;
  n !== void 0 && (o = "" + n), t.key !== void 0 && (o = "" + t.key), t.ref !== void 0 && (s = t.ref);
  for (r in t) am.call(t, r) && !um.hasOwnProperty(r) && (i[r] = t[r]);
  if (e && e.defaultProps) for (r in t = e.defaultProps, t) i[r] === void 0 && (i[r] = t[r]);
  return { $$typeof: sm, type: e, key: o, ref: s, props: i, _owner: cm.current };
}
Ko.Fragment = lm;
Ko.jsx = Wd;
Ko.jsxs = Wd;
Ld.exports = Ko;
var u = Ld.exports, Bd = { exports: {} }, Ue = {}, Hd = { exports: {} }, Ud = {};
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
  function t(w, L) {
    var _ = w.length;
    w.push(L);
    e: for (; 0 < _; ) {
      var $ = _ - 1 >>> 1, B = w[$];
      if (0 < i(B, L)) w[$] = L, w[_] = B, _ = $;
      else break e;
    }
  }
  function n(w) {
    return w.length === 0 ? null : w[0];
  }
  function r(w) {
    if (w.length === 0) return null;
    var L = w[0], _ = w.pop();
    if (_ !== L) {
      w[0] = _;
      e: for (var $ = 0, B = w.length, K = B >>> 1; $ < K; ) {
        var q = 2 * ($ + 1) - 1, de = w[q], Je = q + 1, Nn = w[Je];
        if (0 > i(de, _)) Je < B && 0 > i(Nn, de) ? (w[$] = Nn, w[Je] = _, $ = Je) : (w[$] = de, w[q] = _, $ = q);
        else if (Je < B && 0 > i(Nn, _)) w[$] = Nn, w[Je] = _, $ = Je;
        else break e;
      }
    }
    return L;
  }
  function i(w, L) {
    var _ = w.sortIndex - L.sortIndex;
    return _ !== 0 ? _ : w.id - L.id;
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
  var a = [], c = [], f = 1, p = null, m = 3, y = !1, C = !1, z = !1, j = typeof setTimeout == "function" ? setTimeout : null, d = typeof clearTimeout == "function" ? clearTimeout : null, h = typeof setImmediate < "u" ? setImmediate : null;
  typeof navigator < "u" && navigator.scheduling !== void 0 && navigator.scheduling.isInputPending !== void 0 && navigator.scheduling.isInputPending.bind(navigator.scheduling);
  function v(w) {
    for (var L = n(c); L !== null; ) {
      if (L.callback === null) r(c);
      else if (L.startTime <= w) r(c), L.sortIndex = L.expirationTime, t(a, L);
      else break;
      L = n(c);
    }
  }
  function x(w) {
    if (z = !1, v(w), !C) if (n(a) !== null) C = !0, A(E);
    else {
      var L = n(c);
      L !== null && F(x, L.startTime - w);
    }
  }
  function E(w, L) {
    C = !1, z && (z = !1, d(N), N = -1), y = !0;
    var _ = m;
    try {
      for (v(L), p = n(a); p !== null && (!(p.expirationTime > L) || w && !D()); ) {
        var $ = p.callback;
        if (typeof $ == "function") {
          p.callback = null, m = p.priorityLevel;
          var B = $(p.expirationTime <= L);
          L = e.unstable_now(), typeof B == "function" ? p.callback = B : p === n(a) && r(a), v(L);
        } else r(a);
        p = n(a);
      }
      if (p !== null) var K = !0;
      else {
        var q = n(c);
        q !== null && F(x, q.startTime - L), K = !1;
      }
      return K;
    } finally {
      p = null, m = _, y = !1;
    }
  }
  var b = !1, S = null, N = -1, T = 5, M = -1;
  function D() {
    return !(e.unstable_now() - M < T);
  }
  function V() {
    if (S !== null) {
      var w = e.unstable_now();
      M = w;
      var L = !0;
      try {
        L = S(!0, w);
      } finally {
        L ? W() : (b = !1, S = null);
      }
    } else b = !1;
  }
  var W;
  if (typeof h == "function") W = function() {
    h(V);
  };
  else if (typeof MessageChannel < "u") {
    var U = new MessageChannel(), I = U.port2;
    U.port1.onmessage = V, W = function() {
      I.postMessage(null);
    };
  } else W = function() {
    j(V, 0);
  };
  function A(w) {
    S = w, b || (b = !0, W());
  }
  function F(w, L) {
    N = j(function() {
      w(e.unstable_now());
    }, L);
  }
  e.unstable_IdlePriority = 5, e.unstable_ImmediatePriority = 1, e.unstable_LowPriority = 4, e.unstable_NormalPriority = 3, e.unstable_Profiling = null, e.unstable_UserBlockingPriority = 2, e.unstable_cancelCallback = function(w) {
    w.callback = null;
  }, e.unstable_continueExecution = function() {
    C || y || (C = !0, A(E));
  }, e.unstable_forceFrameRate = function(w) {
    0 > w || 125 < w ? console.error("forceFrameRate takes a positive int between 0 and 125, forcing frame rates higher than 125 fps is not supported") : T = 0 < w ? Math.floor(1e3 / w) : 5;
  }, e.unstable_getCurrentPriorityLevel = function() {
    return m;
  }, e.unstable_getFirstCallbackNode = function() {
    return n(a);
  }, e.unstable_next = function(w) {
    switch (m) {
      case 1:
      case 2:
      case 3:
        var L = 3;
        break;
      default:
        L = m;
    }
    var _ = m;
    m = L;
    try {
      return w();
    } finally {
      m = _;
    }
  }, e.unstable_pauseExecution = function() {
  }, e.unstable_requestPaint = function() {
  }, e.unstable_runWithPriority = function(w, L) {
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
    var _ = m;
    m = w;
    try {
      return L();
    } finally {
      m = _;
    }
  }, e.unstable_scheduleCallback = function(w, L, _) {
    var $ = e.unstable_now();
    switch (typeof _ == "object" && _ !== null ? (_ = _.delay, _ = typeof _ == "number" && 0 < _ ? $ + _ : $) : _ = $, w) {
      case 1:
        var B = -1;
        break;
      case 2:
        B = 250;
        break;
      case 5:
        B = 1073741823;
        break;
      case 4:
        B = 1e4;
        break;
      default:
        B = 5e3;
    }
    return B = _ + B, w = { id: f++, callback: L, priorityLevel: w, startTime: _, expirationTime: B, sortIndex: -1 }, _ > $ ? (w.sortIndex = _, t(c, w), n(a) === null && w === n(c) && (z ? (d(N), N = -1) : z = !0, F(x, _ - $))) : (w.sortIndex = B, t(a, w), C || y || (C = !0, A(E))), w;
  }, e.unstable_shouldYield = D, e.unstable_wrapCallback = function(w) {
    var L = m;
    return function() {
      var _ = m;
      m = L;
      try {
        return w.apply(this, arguments);
      } finally {
        m = _;
      }
    };
  };
})(Ud);
Hd.exports = Ud;
var dm = Hd.exports;
/**
 * @license React
 * react-dom.production.min.js
 *
 * Copyright (c) Facebook, Inc. and its affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */
var fm = k, He = dm;
function R(e) {
  for (var t = "https://reactjs.org/docs/error-decoder.html?invariant=" + e, n = 1; n < arguments.length; n++) t += "&args[]=" + encodeURIComponent(arguments[n]);
  return "Minified React error #" + e + "; visit " + t + " for the full message or use the non-minified dev environment for full errors and additional helpful warnings.";
}
var Vd = /* @__PURE__ */ new Set(), Yr = {};
function zn(e, t) {
  nr(e, t), nr(e + "Capture", t);
}
function nr(e, t) {
  for (Yr[e] = t, e = 0; e < t.length; e++) Vd.add(t[e]);
}
var zt = !(typeof window > "u" || typeof window.document > "u" || typeof window.document.createElement > "u"), ll = Object.prototype.hasOwnProperty, pm = /^[:A-Z_a-z\u00C0-\u00D6\u00D8-\u00F6\u00F8-\u02FF\u0370-\u037D\u037F-\u1FFF\u200C-\u200D\u2070-\u218F\u2C00-\u2FEF\u3001-\uD7FF\uF900-\uFDCF\uFDF0-\uFFFD][:A-Z_a-z\u00C0-\u00D6\u00D8-\u00F6\u00F8-\u02FF\u0370-\u037D\u037F-\u1FFF\u200C-\u200D\u2070-\u218F\u2C00-\u2FEF\u3001-\uD7FF\uF900-\uFDCF\uFDF0-\uFFFD\-.0-9\u00B7\u0300-\u036F\u203F-\u2040]*$/, Sc = {}, Cc = {};
function hm(e) {
  return ll.call(Cc, e) ? !0 : ll.call(Sc, e) ? !1 : pm.test(e) ? Cc[e] = !0 : (Sc[e] = !0, !1);
}
function mm(e, t, n, r) {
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
function gm(e, t, n, r) {
  if (t === null || typeof t > "u" || mm(e, t, n, r)) return !0;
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
var ua = /[\-:]([a-z])/g;
function da(e) {
  return e[1].toUpperCase();
}
"accent-height alignment-baseline arabic-form baseline-shift cap-height clip-path clip-rule color-interpolation color-interpolation-filters color-profile color-rendering dominant-baseline enable-background fill-opacity fill-rule flood-color flood-opacity font-family font-size font-size-adjust font-stretch font-style font-variant font-weight glyph-name glyph-orientation-horizontal glyph-orientation-vertical horiz-adv-x horiz-origin-x image-rendering letter-spacing lighting-color marker-end marker-mid marker-start overline-position overline-thickness paint-order panose-1 pointer-events rendering-intent shape-rendering stop-color stop-opacity strikethrough-position strikethrough-thickness stroke-dasharray stroke-dashoffset stroke-linecap stroke-linejoin stroke-miterlimit stroke-opacity stroke-width text-anchor text-decoration text-rendering underline-position underline-thickness unicode-bidi unicode-range units-per-em v-alphabetic v-hanging v-ideographic v-mathematical vector-effect vert-adv-y vert-origin-x vert-origin-y word-spacing writing-mode xmlns:xlink x-height".split(" ").forEach(function(e) {
  var t = e.replace(
    ua,
    da
  );
  be[t] = new Ne(t, 1, !1, e, null, !1, !1);
});
"xlink:actuate xlink:arcrole xlink:role xlink:show xlink:title xlink:type".split(" ").forEach(function(e) {
  var t = e.replace(ua, da);
  be[t] = new Ne(t, 1, !1, e, "http://www.w3.org/1999/xlink", !1, !1);
});
["xml:base", "xml:lang", "xml:space"].forEach(function(e) {
  var t = e.replace(ua, da);
  be[t] = new Ne(t, 1, !1, e, "http://www.w3.org/XML/1998/namespace", !1, !1);
});
["tabIndex", "crossOrigin"].forEach(function(e) {
  be[e] = new Ne(e, 1, !1, e.toLowerCase(), null, !1, !1);
});
be.xlinkHref = new Ne("xlinkHref", 1, !1, "xlink:href", "http://www.w3.org/1999/xlink", !0, !1);
["src", "href", "action", "formAction"].forEach(function(e) {
  be[e] = new Ne(e, 1, !1, e.toLowerCase(), null, !0, !0);
});
function fa(e, t, n, r) {
  var i = be.hasOwnProperty(t) ? be[t] : null;
  (i !== null ? i.type !== 0 : r || !(2 < t.length) || t[0] !== "o" && t[0] !== "O" || t[1] !== "n" && t[1] !== "N") && (gm(t, n, i, r) && (n = null), r || i === null ? hm(t) && (n === null ? e.removeAttribute(t) : e.setAttribute(t, "" + n)) : i.mustUseProperty ? e[i.propertyName] = n === null ? i.type === 3 ? !1 : "" : n : (t = i.attributeName, r = i.attributeNamespace, n === null ? e.removeAttribute(t) : (i = i.type, n = i === 3 || i === 4 && n === !0 ? "" : "" + n, r ? e.setAttributeNS(r, t, n) : e.setAttribute(t, n))));
}
var Tt = fm.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED, ji = Symbol.for("react.element"), Rn = Symbol.for("react.portal"), _n = Symbol.for("react.fragment"), pa = Symbol.for("react.strict_mode"), al = Symbol.for("react.profiler"), Kd = Symbol.for("react.provider"), Qd = Symbol.for("react.context"), ha = Symbol.for("react.forward_ref"), cl = Symbol.for("react.suspense"), ul = Symbol.for("react.suspense_list"), ma = Symbol.for("react.memo"), Rt = Symbol.for("react.lazy"), Yd = Symbol.for("react.offscreen"), Ec = Symbol.iterator;
function gr(e) {
  return e === null || typeof e != "object" ? null : (e = Ec && e[Ec] || e["@@iterator"], typeof e == "function" ? e : null);
}
var le = Object.assign, xs;
function Lr(e) {
  if (xs === void 0) try {
    throw Error();
  } catch (n) {
    var t = n.stack.trim().match(/\n( *(at )?)/);
    xs = t && t[1] || "";
  }
  return `
` + xs + e;
}
var bs = !1;
function ws(e, t) {
  if (!e || bs) return "";
  bs = !0;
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
      } catch (c) {
        var r = c;
      }
      Reflect.construct(e, [], t);
    } else {
      try {
        t.call();
      } catch (c) {
        r = c;
      }
      e.call(t.prototype);
    }
    else {
      try {
        throw Error();
      } catch (c) {
        r = c;
      }
      e();
    }
  } catch (c) {
    if (c && r && typeof c.stack == "string") {
      for (var i = c.stack.split(`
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
    bs = !1, Error.prepareStackTrace = n;
  }
  return (e = e ? e.displayName || e.name : "") ? Lr(e) : "";
}
function vm(e) {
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
      return e = ws(e.type, !1), e;
    case 11:
      return e = ws(e.type.render, !1), e;
    case 1:
      return e = ws(e.type, !0), e;
    default:
      return "";
  }
}
function dl(e) {
  if (e == null) return null;
  if (typeof e == "function") return e.displayName || e.name || null;
  if (typeof e == "string") return e;
  switch (e) {
    case _n:
      return "Fragment";
    case Rn:
      return "Portal";
    case al:
      return "Profiler";
    case pa:
      return "StrictMode";
    case cl:
      return "Suspense";
    case ul:
      return "SuspenseList";
  }
  if (typeof e == "object") switch (e.$$typeof) {
    case Qd:
      return (e.displayName || "Context") + ".Consumer";
    case Kd:
      return (e._context.displayName || "Context") + ".Provider";
    case ha:
      var t = e.render;
      return e = e.displayName, e || (e = t.displayName || t.name || "", e = e !== "" ? "ForwardRef(" + e + ")" : "ForwardRef"), e;
    case ma:
      return t = e.displayName || null, t !== null ? t : dl(e.type) || "Memo";
    case Rt:
      t = e._payload, e = e._init;
      try {
        return dl(e(t));
      } catch {
      }
  }
  return null;
}
function ym(e) {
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
      return dl(t);
    case 8:
      return t === pa ? "StrictMode" : "Mode";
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
function qt(e) {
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
function qd(e) {
  var t = e.type;
  return (e = e.nodeName) && e.toLowerCase() === "input" && (t === "checkbox" || t === "radio");
}
function xm(e) {
  var t = qd(e) ? "checked" : "value", n = Object.getOwnPropertyDescriptor(e.constructor.prototype, t), r = "" + e[t];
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
function Ni(e) {
  e._valueTracker || (e._valueTracker = xm(e));
}
function Gd(e) {
  if (!e) return !1;
  var t = e._valueTracker;
  if (!t) return !0;
  var n = t.getValue(), r = "";
  return e && (r = qd(e) ? e.checked ? "true" : "false" : e.value), e = r, e !== n ? (t.setValue(e), !0) : !1;
}
function ho(e) {
  if (e = e || (typeof document < "u" ? document : void 0), typeof e > "u") return null;
  try {
    return e.activeElement || e.body;
  } catch {
    return e.body;
  }
}
function fl(e, t) {
  var n = t.checked;
  return le({}, t, { defaultChecked: void 0, defaultValue: void 0, value: void 0, checked: n ?? e._wrapperState.initialChecked });
}
function zc(e, t) {
  var n = t.defaultValue == null ? "" : t.defaultValue, r = t.checked != null ? t.checked : t.defaultChecked;
  n = qt(t.value != null ? t.value : n), e._wrapperState = { initialChecked: r, initialValue: n, controlled: t.type === "checkbox" || t.type === "radio" ? t.checked != null : t.value != null };
}
function Zd(e, t) {
  t = t.checked, t != null && fa(e, "checked", t, !1);
}
function pl(e, t) {
  Zd(e, t);
  var n = qt(t.value), r = t.type;
  if (n != null) r === "number" ? (n === 0 && e.value === "" || e.value != n) && (e.value = "" + n) : e.value !== "" + n && (e.value = "" + n);
  else if (r === "submit" || r === "reset") {
    e.removeAttribute("value");
    return;
  }
  t.hasOwnProperty("value") ? hl(e, t.type, n) : t.hasOwnProperty("defaultValue") && hl(e, t.type, qt(t.defaultValue)), t.checked == null && t.defaultChecked != null && (e.defaultChecked = !!t.defaultChecked);
}
function jc(e, t, n) {
  if (t.hasOwnProperty("value") || t.hasOwnProperty("defaultValue")) {
    var r = t.type;
    if (!(r !== "submit" && r !== "reset" || t.value !== void 0 && t.value !== null)) return;
    t = "" + e._wrapperState.initialValue, n || t === e.value || (e.value = t), e.defaultValue = t;
  }
  n = e.name, n !== "" && (e.name = ""), e.defaultChecked = !!e._wrapperState.initialChecked, n !== "" && (e.name = n);
}
function hl(e, t, n) {
  (t !== "number" || ho(e.ownerDocument) !== e) && (n == null ? e.defaultValue = "" + e._wrapperState.initialValue : e.defaultValue !== "" + n && (e.defaultValue = "" + n));
}
var Pr = Array.isArray;
function Yn(e, t, n, r) {
  if (e = e.options, t) {
    t = {};
    for (var i = 0; i < n.length; i++) t["$" + n[i]] = !0;
    for (n = 0; n < e.length; n++) i = t.hasOwnProperty("$" + e[n].value), e[n].selected !== i && (e[n].selected = i), i && r && (e[n].defaultSelected = !0);
  } else {
    for (n = "" + qt(n), t = null, i = 0; i < e.length; i++) {
      if (e[i].value === n) {
        e[i].selected = !0, r && (e[i].defaultSelected = !0);
        return;
      }
      t !== null || e[i].disabled || (t = e[i]);
    }
    t !== null && (t.selected = !0);
  }
}
function ml(e, t) {
  if (t.dangerouslySetInnerHTML != null) throw Error(R(91));
  return le({}, t, { value: void 0, defaultValue: void 0, children: "" + e._wrapperState.initialValue });
}
function Nc(e, t) {
  var n = t.value;
  if (n == null) {
    if (n = t.children, t = t.defaultValue, n != null) {
      if (t != null) throw Error(R(92));
      if (Pr(n)) {
        if (1 < n.length) throw Error(R(93));
        n = n[0];
      }
      t = n;
    }
    t == null && (t = ""), n = t;
  }
  e._wrapperState = { initialValue: qt(n) };
}
function Xd(e, t) {
  var n = qt(t.value), r = qt(t.defaultValue);
  n != null && (n = "" + n, n !== e.value && (e.value = n), t.defaultValue == null && e.defaultValue !== n && (e.defaultValue = n)), r != null && (e.defaultValue = "" + r);
}
function Mc(e) {
  var t = e.textContent;
  t === e._wrapperState.initialValue && t !== "" && t !== null && (e.value = t);
}
function Jd(e) {
  switch (e) {
    case "svg":
      return "http://www.w3.org/2000/svg";
    case "math":
      return "http://www.w3.org/1998/Math/MathML";
    default:
      return "http://www.w3.org/1999/xhtml";
  }
}
function gl(e, t) {
  return e == null || e === "http://www.w3.org/1999/xhtml" ? Jd(t) : e === "http://www.w3.org/2000/svg" && t === "foreignObject" ? "http://www.w3.org/1999/xhtml" : e;
}
var Mi, ef = function(e) {
  return typeof MSApp < "u" && MSApp.execUnsafeLocalFunction ? function(t, n, r, i) {
    MSApp.execUnsafeLocalFunction(function() {
      return e(t, n, r, i);
    });
  } : e;
}(function(e, t) {
  if (e.namespaceURI !== "http://www.w3.org/2000/svg" || "innerHTML" in e) e.innerHTML = t;
  else {
    for (Mi = Mi || document.createElement("div"), Mi.innerHTML = "<svg>" + t.valueOf().toString() + "</svg>", t = Mi.firstChild; e.firstChild; ) e.removeChild(e.firstChild);
    for (; t.firstChild; ) e.appendChild(t.firstChild);
  }
});
function qr(e, t) {
  if (t) {
    var n = e.firstChild;
    if (n && n === e.lastChild && n.nodeType === 3) {
      n.nodeValue = t;
      return;
    }
  }
  e.textContent = t;
}
var Ar = {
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
}, bm = ["Webkit", "ms", "Moz", "O"];
Object.keys(Ar).forEach(function(e) {
  bm.forEach(function(t) {
    t = t + e.charAt(0).toUpperCase() + e.substring(1), Ar[t] = Ar[e];
  });
});
function tf(e, t, n) {
  return t == null || typeof t == "boolean" || t === "" ? "" : n || typeof t != "number" || t === 0 || Ar.hasOwnProperty(e) && Ar[e] ? ("" + t).trim() : t + "px";
}
function nf(e, t) {
  e = e.style;
  for (var n in t) if (t.hasOwnProperty(n)) {
    var r = n.indexOf("--") === 0, i = tf(n, t[n], r);
    n === "float" && (n = "cssFloat"), r ? e.setProperty(n, i) : e[n] = i;
  }
}
var wm = le({ menuitem: !0 }, { area: !0, base: !0, br: !0, col: !0, embed: !0, hr: !0, img: !0, input: !0, keygen: !0, link: !0, meta: !0, param: !0, source: !0, track: !0, wbr: !0 });
function vl(e, t) {
  if (t) {
    if (wm[e] && (t.children != null || t.dangerouslySetInnerHTML != null)) throw Error(R(137, e));
    if (t.dangerouslySetInnerHTML != null) {
      if (t.children != null) throw Error(R(60));
      if (typeof t.dangerouslySetInnerHTML != "object" || !("__html" in t.dangerouslySetInnerHTML)) throw Error(R(61));
    }
    if (t.style != null && typeof t.style != "object") throw Error(R(62));
  }
}
function yl(e, t) {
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
var xl = null;
function ga(e) {
  return e = e.target || e.srcElement || window, e.correspondingUseElement && (e = e.correspondingUseElement), e.nodeType === 3 ? e.parentNode : e;
}
var bl = null, qn = null, Gn = null;
function Tc(e) {
  if (e = yi(e)) {
    if (typeof bl != "function") throw Error(R(280));
    var t = e.stateNode;
    t && (t = Zo(t), bl(e.stateNode, e.type, t));
  }
}
function rf(e) {
  qn ? Gn ? Gn.push(e) : Gn = [e] : qn = e;
}
function of() {
  if (qn) {
    var e = qn, t = Gn;
    if (Gn = qn = null, Tc(e), t) for (e = 0; e < t.length; e++) Tc(t[e]);
  }
}
function sf(e, t) {
  return e(t);
}
function lf() {
}
var ks = !1;
function af(e, t, n) {
  if (ks) return e(t, n);
  ks = !0;
  try {
    return sf(e, t, n);
  } finally {
    ks = !1, (qn !== null || Gn !== null) && (lf(), of());
  }
}
function Gr(e, t) {
  var n = e.stateNode;
  if (n === null) return null;
  var r = Zo(n);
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
  if (n && typeof n != "function") throw Error(R(231, t, typeof n));
  return n;
}
var wl = !1;
if (zt) try {
  var vr = {};
  Object.defineProperty(vr, "passive", { get: function() {
    wl = !0;
  } }), window.addEventListener("test", vr, vr), window.removeEventListener("test", vr, vr);
} catch {
  wl = !1;
}
function km(e, t, n, r, i, o, s, l, a) {
  var c = Array.prototype.slice.call(arguments, 3);
  try {
    t.apply(n, c);
  } catch (f) {
    this.onError(f);
  }
}
var Dr = !1, mo = null, go = !1, kl = null, Sm = { onError: function(e) {
  Dr = !0, mo = e;
} };
function Cm(e, t, n, r, i, o, s, l, a) {
  Dr = !1, mo = null, km.apply(Sm, arguments);
}
function Em(e, t, n, r, i, o, s, l, a) {
  if (Cm.apply(this, arguments), Dr) {
    if (Dr) {
      var c = mo;
      Dr = !1, mo = null;
    } else throw Error(R(198));
    go || (go = !0, kl = c);
  }
}
function jn(e) {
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
function cf(e) {
  if (e.tag === 13) {
    var t = e.memoizedState;
    if (t === null && (e = e.alternate, e !== null && (t = e.memoizedState)), t !== null) return t.dehydrated;
  }
  return null;
}
function Lc(e) {
  if (jn(e) !== e) throw Error(R(188));
}
function zm(e) {
  var t = e.alternate;
  if (!t) {
    if (t = jn(e), t === null) throw Error(R(188));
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
        if (o === n) return Lc(i), e;
        if (o === r) return Lc(i), t;
        o = o.sibling;
      }
      throw Error(R(188));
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
        if (!s) throw Error(R(189));
      }
    }
    if (n.alternate !== r) throw Error(R(190));
  }
  if (n.tag !== 3) throw Error(R(188));
  return n.stateNode.current === n ? e : t;
}
function uf(e) {
  return e = zm(e), e !== null ? df(e) : null;
}
function df(e) {
  if (e.tag === 5 || e.tag === 6) return e;
  for (e = e.child; e !== null; ) {
    var t = df(e);
    if (t !== null) return t;
    e = e.sibling;
  }
  return null;
}
var ff = He.unstable_scheduleCallback, Pc = He.unstable_cancelCallback, jm = He.unstable_shouldYield, Nm = He.unstable_requestPaint, ue = He.unstable_now, Mm = He.unstable_getCurrentPriorityLevel, va = He.unstable_ImmediatePriority, pf = He.unstable_UserBlockingPriority, vo = He.unstable_NormalPriority, Tm = He.unstable_LowPriority, hf = He.unstable_IdlePriority, Qo = null, mt = null;
function Lm(e) {
  if (mt && typeof mt.onCommitFiberRoot == "function") try {
    mt.onCommitFiberRoot(Qo, e, void 0, (e.current.flags & 128) === 128);
  } catch {
  }
}
var it = Math.clz32 ? Math.clz32 : Rm, Pm = Math.log, $m = Math.LN2;
function Rm(e) {
  return e >>>= 0, e === 0 ? 32 : 31 - (Pm(e) / $m | 0) | 0;
}
var Ti = 64, Li = 4194304;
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
function _m(e, t) {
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
function Im(e, t) {
  for (var n = e.suspendedLanes, r = e.pingedLanes, i = e.expirationTimes, o = e.pendingLanes; 0 < o; ) {
    var s = 31 - it(o), l = 1 << s, a = i[s];
    a === -1 ? (!(l & n) || l & r) && (i[s] = _m(l, t)) : a <= t && (e.expiredLanes |= l), o &= ~l;
  }
}
function Sl(e) {
  return e = e.pendingLanes & -1073741825, e !== 0 ? e : e & 1073741824 ? 1073741824 : 0;
}
function mf() {
  var e = Ti;
  return Ti <<= 1, !(Ti & 4194240) && (Ti = 64), e;
}
function Ss(e) {
  for (var t = [], n = 0; 31 > n; n++) t.push(e);
  return t;
}
function gi(e, t, n) {
  e.pendingLanes |= t, t !== 536870912 && (e.suspendedLanes = 0, e.pingedLanes = 0), e = e.eventTimes, t = 31 - it(t), e[t] = n;
}
function Am(e, t) {
  var n = e.pendingLanes & ~t;
  e.pendingLanes = t, e.suspendedLanes = 0, e.pingedLanes = 0, e.expiredLanes &= t, e.mutableReadLanes &= t, e.entangledLanes &= t, t = e.entanglements;
  var r = e.eventTimes;
  for (e = e.expirationTimes; 0 < n; ) {
    var i = 31 - it(n), o = 1 << i;
    t[i] = 0, r[i] = -1, e[i] = -1, n &= ~o;
  }
}
function ya(e, t) {
  var n = e.entangledLanes |= t;
  for (e = e.entanglements; n; ) {
    var r = 31 - it(n), i = 1 << r;
    i & t | e[r] & t && (e[r] |= t), n &= ~i;
  }
}
var X = 0;
function gf(e) {
  return e &= -e, 1 < e ? 4 < e ? e & 268435455 ? 16 : 536870912 : 4 : 1;
}
var vf, xa, yf, xf, bf, Cl = !1, Pi = [], Ft = null, Wt = null, Bt = null, Zr = /* @__PURE__ */ new Map(), Xr = /* @__PURE__ */ new Map(), It = [], Dm = "mousedown mouseup touchcancel touchend touchstart auxclick dblclick pointercancel pointerdown pointerup dragend dragstart drop compositionend compositionstart keydown keypress keyup input textInput copy cut paste click change contextmenu reset submit".split(" ");
function $c(e, t) {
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
      Zr.delete(t.pointerId);
      break;
    case "gotpointercapture":
    case "lostpointercapture":
      Xr.delete(t.pointerId);
  }
}
function yr(e, t, n, r, i, o) {
  return e === null || e.nativeEvent !== o ? (e = { blockedOn: t, domEventName: n, eventSystemFlags: r, nativeEvent: o, targetContainers: [i] }, t !== null && (t = yi(t), t !== null && xa(t)), e) : (e.eventSystemFlags |= r, t = e.targetContainers, i !== null && t.indexOf(i) === -1 && t.push(i), e);
}
function Om(e, t, n, r, i) {
  switch (t) {
    case "focusin":
      return Ft = yr(Ft, e, t, n, r, i), !0;
    case "dragenter":
      return Wt = yr(Wt, e, t, n, r, i), !0;
    case "mouseover":
      return Bt = yr(Bt, e, t, n, r, i), !0;
    case "pointerover":
      var o = i.pointerId;
      return Zr.set(o, yr(Zr.get(o) || null, e, t, n, r, i)), !0;
    case "gotpointercapture":
      return o = i.pointerId, Xr.set(o, yr(Xr.get(o) || null, e, t, n, r, i)), !0;
  }
  return !1;
}
function wf(e) {
  var t = hn(e.target);
  if (t !== null) {
    var n = jn(t);
    if (n !== null) {
      if (t = n.tag, t === 13) {
        if (t = cf(n), t !== null) {
          e.blockedOn = t, bf(e.priority, function() {
            yf(n);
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
function to(e) {
  if (e.blockedOn !== null) return !1;
  for (var t = e.targetContainers; 0 < t.length; ) {
    var n = El(e.domEventName, e.eventSystemFlags, t[0], e.nativeEvent);
    if (n === null) {
      n = e.nativeEvent;
      var r = new n.constructor(n.type, n);
      xl = r, n.target.dispatchEvent(r), xl = null;
    } else return t = yi(n), t !== null && xa(t), e.blockedOn = n, !1;
    t.shift();
  }
  return !0;
}
function Rc(e, t, n) {
  to(e) && n.delete(t);
}
function Fm() {
  Cl = !1, Ft !== null && to(Ft) && (Ft = null), Wt !== null && to(Wt) && (Wt = null), Bt !== null && to(Bt) && (Bt = null), Zr.forEach(Rc), Xr.forEach(Rc);
}
function xr(e, t) {
  e.blockedOn === t && (e.blockedOn = null, Cl || (Cl = !0, He.unstable_scheduleCallback(He.unstable_NormalPriority, Fm)));
}
function Jr(e) {
  function t(i) {
    return xr(i, e);
  }
  if (0 < Pi.length) {
    xr(Pi[0], e);
    for (var n = 1; n < Pi.length; n++) {
      var r = Pi[n];
      r.blockedOn === e && (r.blockedOn = null);
    }
  }
  for (Ft !== null && xr(Ft, e), Wt !== null && xr(Wt, e), Bt !== null && xr(Bt, e), Zr.forEach(t), Xr.forEach(t), n = 0; n < It.length; n++) r = It[n], r.blockedOn === e && (r.blockedOn = null);
  for (; 0 < It.length && (n = It[0], n.blockedOn === null); ) wf(n), n.blockedOn === null && It.shift();
}
var Zn = Tt.ReactCurrentBatchConfig, xo = !0;
function Wm(e, t, n, r) {
  var i = X, o = Zn.transition;
  Zn.transition = null;
  try {
    X = 1, ba(e, t, n, r);
  } finally {
    X = i, Zn.transition = o;
  }
}
function Bm(e, t, n, r) {
  var i = X, o = Zn.transition;
  Zn.transition = null;
  try {
    X = 4, ba(e, t, n, r);
  } finally {
    X = i, Zn.transition = o;
  }
}
function ba(e, t, n, r) {
  if (xo) {
    var i = El(e, t, n, r);
    if (i === null) $s(e, t, r, bo, n), $c(e, r);
    else if (Om(i, e, t, n, r)) r.stopPropagation();
    else if ($c(e, r), t & 4 && -1 < Dm.indexOf(e)) {
      for (; i !== null; ) {
        var o = yi(i);
        if (o !== null && vf(o), o = El(e, t, n, r), o === null && $s(e, t, r, bo, n), o === i) break;
        i = o;
      }
      i !== null && r.stopPropagation();
    } else $s(e, t, r, null, n);
  }
}
var bo = null;
function El(e, t, n, r) {
  if (bo = null, e = ga(r), e = hn(e), e !== null) if (t = jn(e), t === null) e = null;
  else if (n = t.tag, n === 13) {
    if (e = cf(t), e !== null) return e;
    e = null;
  } else if (n === 3) {
    if (t.stateNode.current.memoizedState.isDehydrated) return t.tag === 3 ? t.stateNode.containerInfo : null;
    e = null;
  } else t !== e && (e = null);
  return bo = e, null;
}
function kf(e) {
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
      switch (Mm()) {
        case va:
          return 1;
        case pf:
          return 4;
        case vo:
        case Tm:
          return 16;
        case hf:
          return 536870912;
        default:
          return 16;
      }
    default:
      return 16;
  }
}
var Dt = null, wa = null, no = null;
function Sf() {
  if (no) return no;
  var e, t = wa, n = t.length, r, i = "value" in Dt ? Dt.value : Dt.textContent, o = i.length;
  for (e = 0; e < n && t[e] === i[e]; e++) ;
  var s = n - e;
  for (r = 1; r <= s && t[n - r] === i[o - r]; r++) ;
  return no = i.slice(e, 1 < r ? 1 - r : void 0);
}
function ro(e) {
  var t = e.keyCode;
  return "charCode" in e ? (e = e.charCode, e === 0 && t === 13 && (e = 13)) : e = t, e === 10 && (e = 13), 32 <= e || e === 13 ? e : 0;
}
function $i() {
  return !0;
}
function _c() {
  return !1;
}
function Ve(e) {
  function t(n, r, i, o, s) {
    this._reactName = n, this._targetInst = i, this.type = r, this.nativeEvent = o, this.target = s, this.currentTarget = null;
    for (var l in e) e.hasOwnProperty(l) && (n = e[l], this[l] = n ? n(o) : o[l]);
    return this.isDefaultPrevented = (o.defaultPrevented != null ? o.defaultPrevented : o.returnValue === !1) ? $i : _c, this.isPropagationStopped = _c, this;
  }
  return le(t.prototype, { preventDefault: function() {
    this.defaultPrevented = !0;
    var n = this.nativeEvent;
    n && (n.preventDefault ? n.preventDefault() : typeof n.returnValue != "unknown" && (n.returnValue = !1), this.isDefaultPrevented = $i);
  }, stopPropagation: function() {
    var n = this.nativeEvent;
    n && (n.stopPropagation ? n.stopPropagation() : typeof n.cancelBubble != "unknown" && (n.cancelBubble = !0), this.isPropagationStopped = $i);
  }, persist: function() {
  }, isPersistent: $i }), t;
}
var dr = { eventPhase: 0, bubbles: 0, cancelable: 0, timeStamp: function(e) {
  return e.timeStamp || Date.now();
}, defaultPrevented: 0, isTrusted: 0 }, ka = Ve(dr), vi = le({}, dr, { view: 0, detail: 0 }), Hm = Ve(vi), Cs, Es, br, Yo = le({}, vi, { screenX: 0, screenY: 0, clientX: 0, clientY: 0, pageX: 0, pageY: 0, ctrlKey: 0, shiftKey: 0, altKey: 0, metaKey: 0, getModifierState: Sa, button: 0, buttons: 0, relatedTarget: function(e) {
  return e.relatedTarget === void 0 ? e.fromElement === e.srcElement ? e.toElement : e.fromElement : e.relatedTarget;
}, movementX: function(e) {
  return "movementX" in e ? e.movementX : (e !== br && (br && e.type === "mousemove" ? (Cs = e.screenX - br.screenX, Es = e.screenY - br.screenY) : Es = Cs = 0, br = e), Cs);
}, movementY: function(e) {
  return "movementY" in e ? e.movementY : Es;
} }), Ic = Ve(Yo), Um = le({}, Yo, { dataTransfer: 0 }), Vm = Ve(Um), Km = le({}, vi, { relatedTarget: 0 }), zs = Ve(Km), Qm = le({}, dr, { animationName: 0, elapsedTime: 0, pseudoElement: 0 }), Ym = Ve(Qm), qm = le({}, dr, { clipboardData: function(e) {
  return "clipboardData" in e ? e.clipboardData : window.clipboardData;
} }), Gm = Ve(qm), Zm = le({}, dr, { data: 0 }), Ac = Ve(Zm), Xm = {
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
}, Jm = {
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
}, eg = { Alt: "altKey", Control: "ctrlKey", Meta: "metaKey", Shift: "shiftKey" };
function tg(e) {
  var t = this.nativeEvent;
  return t.getModifierState ? t.getModifierState(e) : (e = eg[e]) ? !!t[e] : !1;
}
function Sa() {
  return tg;
}
var ng = le({}, vi, { key: function(e) {
  if (e.key) {
    var t = Xm[e.key] || e.key;
    if (t !== "Unidentified") return t;
  }
  return e.type === "keypress" ? (e = ro(e), e === 13 ? "Enter" : String.fromCharCode(e)) : e.type === "keydown" || e.type === "keyup" ? Jm[e.keyCode] || "Unidentified" : "";
}, code: 0, location: 0, ctrlKey: 0, shiftKey: 0, altKey: 0, metaKey: 0, repeat: 0, locale: 0, getModifierState: Sa, charCode: function(e) {
  return e.type === "keypress" ? ro(e) : 0;
}, keyCode: function(e) {
  return e.type === "keydown" || e.type === "keyup" ? e.keyCode : 0;
}, which: function(e) {
  return e.type === "keypress" ? ro(e) : e.type === "keydown" || e.type === "keyup" ? e.keyCode : 0;
} }), rg = Ve(ng), ig = le({}, Yo, { pointerId: 0, width: 0, height: 0, pressure: 0, tangentialPressure: 0, tiltX: 0, tiltY: 0, twist: 0, pointerType: 0, isPrimary: 0 }), Dc = Ve(ig), og = le({}, vi, { touches: 0, targetTouches: 0, changedTouches: 0, altKey: 0, metaKey: 0, ctrlKey: 0, shiftKey: 0, getModifierState: Sa }), sg = Ve(og), lg = le({}, dr, { propertyName: 0, elapsedTime: 0, pseudoElement: 0 }), ag = Ve(lg), cg = le({}, Yo, {
  deltaX: function(e) {
    return "deltaX" in e ? e.deltaX : "wheelDeltaX" in e ? -e.wheelDeltaX : 0;
  },
  deltaY: function(e) {
    return "deltaY" in e ? e.deltaY : "wheelDeltaY" in e ? -e.wheelDeltaY : "wheelDelta" in e ? -e.wheelDelta : 0;
  },
  deltaZ: 0,
  deltaMode: 0
}), ug = Ve(cg), dg = [9, 13, 27, 32], Ca = zt && "CompositionEvent" in window, Or = null;
zt && "documentMode" in document && (Or = document.documentMode);
var fg = zt && "TextEvent" in window && !Or, Cf = zt && (!Ca || Or && 8 < Or && 11 >= Or), Oc = " ", Fc = !1;
function Ef(e, t) {
  switch (e) {
    case "keyup":
      return dg.indexOf(t.keyCode) !== -1;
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
function zf(e) {
  return e = e.detail, typeof e == "object" && "data" in e ? e.data : null;
}
var In = !1;
function pg(e, t) {
  switch (e) {
    case "compositionend":
      return zf(t);
    case "keypress":
      return t.which !== 32 ? null : (Fc = !0, Oc);
    case "textInput":
      return e = t.data, e === Oc && Fc ? null : e;
    default:
      return null;
  }
}
function hg(e, t) {
  if (In) return e === "compositionend" || !Ca && Ef(e, t) ? (e = Sf(), no = wa = Dt = null, In = !1, e) : null;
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
      return Cf && t.locale !== "ko" ? null : t.data;
    default:
      return null;
  }
}
var mg = { color: !0, date: !0, datetime: !0, "datetime-local": !0, email: !0, month: !0, number: !0, password: !0, range: !0, search: !0, tel: !0, text: !0, time: !0, url: !0, week: !0 };
function Wc(e) {
  var t = e && e.nodeName && e.nodeName.toLowerCase();
  return t === "input" ? !!mg[e.type] : t === "textarea";
}
function jf(e, t, n, r) {
  rf(r), t = wo(t, "onChange"), 0 < t.length && (n = new ka("onChange", "change", null, n, r), e.push({ event: n, listeners: t }));
}
var Fr = null, ei = null;
function gg(e) {
  Df(e, 0);
}
function qo(e) {
  var t = On(e);
  if (Gd(t)) return e;
}
function vg(e, t) {
  if (e === "change") return t;
}
var Nf = !1;
if (zt) {
  var js;
  if (zt) {
    var Ns = "oninput" in document;
    if (!Ns) {
      var Bc = document.createElement("div");
      Bc.setAttribute("oninput", "return;"), Ns = typeof Bc.oninput == "function";
    }
    js = Ns;
  } else js = !1;
  Nf = js && (!document.documentMode || 9 < document.documentMode);
}
function Hc() {
  Fr && (Fr.detachEvent("onpropertychange", Mf), ei = Fr = null);
}
function Mf(e) {
  if (e.propertyName === "value" && qo(ei)) {
    var t = [];
    jf(t, ei, e, ga(e)), af(gg, t);
  }
}
function yg(e, t, n) {
  e === "focusin" ? (Hc(), Fr = t, ei = n, Fr.attachEvent("onpropertychange", Mf)) : e === "focusout" && Hc();
}
function xg(e) {
  if (e === "selectionchange" || e === "keyup" || e === "keydown") return qo(ei);
}
function bg(e, t) {
  if (e === "click") return qo(t);
}
function wg(e, t) {
  if (e === "input" || e === "change") return qo(t);
}
function kg(e, t) {
  return e === t && (e !== 0 || 1 / e === 1 / t) || e !== e && t !== t;
}
var st = typeof Object.is == "function" ? Object.is : kg;
function ti(e, t) {
  if (st(e, t)) return !0;
  if (typeof e != "object" || e === null || typeof t != "object" || t === null) return !1;
  var n = Object.keys(e), r = Object.keys(t);
  if (n.length !== r.length) return !1;
  for (r = 0; r < n.length; r++) {
    var i = n[r];
    if (!ll.call(t, i) || !st(e[i], t[i])) return !1;
  }
  return !0;
}
function Uc(e) {
  for (; e && e.firstChild; ) e = e.firstChild;
  return e;
}
function Vc(e, t) {
  var n = Uc(e);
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
    n = Uc(n);
  }
}
function Tf(e, t) {
  return e && t ? e === t ? !0 : e && e.nodeType === 3 ? !1 : t && t.nodeType === 3 ? Tf(e, t.parentNode) : "contains" in e ? e.contains(t) : e.compareDocumentPosition ? !!(e.compareDocumentPosition(t) & 16) : !1 : !1;
}
function Lf() {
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
function Ea(e) {
  var t = e && e.nodeName && e.nodeName.toLowerCase();
  return t && (t === "input" && (e.type === "text" || e.type === "search" || e.type === "tel" || e.type === "url" || e.type === "password") || t === "textarea" || e.contentEditable === "true");
}
function Sg(e) {
  var t = Lf(), n = e.focusedElem, r = e.selectionRange;
  if (t !== n && n && n.ownerDocument && Tf(n.ownerDocument.documentElement, n)) {
    if (r !== null && Ea(n)) {
      if (t = r.start, e = r.end, e === void 0 && (e = t), "selectionStart" in n) n.selectionStart = t, n.selectionEnd = Math.min(e, n.value.length);
      else if (e = (t = n.ownerDocument || document) && t.defaultView || window, e.getSelection) {
        e = e.getSelection();
        var i = n.textContent.length, o = Math.min(r.start, i);
        r = r.end === void 0 ? o : Math.min(r.end, i), !e.extend && o > r && (i = r, r = o, o = i), i = Vc(n, o);
        var s = Vc(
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
var Cg = zt && "documentMode" in document && 11 >= document.documentMode, An = null, zl = null, Wr = null, jl = !1;
function Kc(e, t, n) {
  var r = n.window === n ? n.document : n.nodeType === 9 ? n : n.ownerDocument;
  jl || An == null || An !== ho(r) || (r = An, "selectionStart" in r && Ea(r) ? r = { start: r.selectionStart, end: r.selectionEnd } : (r = (r.ownerDocument && r.ownerDocument.defaultView || window).getSelection(), r = { anchorNode: r.anchorNode, anchorOffset: r.anchorOffset, focusNode: r.focusNode, focusOffset: r.focusOffset }), Wr && ti(Wr, r) || (Wr = r, r = wo(zl, "onSelect"), 0 < r.length && (t = new ka("onSelect", "select", null, t, n), e.push({ event: t, listeners: r }), t.target = An)));
}
function Ri(e, t) {
  var n = {};
  return n[e.toLowerCase()] = t.toLowerCase(), n["Webkit" + e] = "webkit" + t, n["Moz" + e] = "moz" + t, n;
}
var Dn = { animationend: Ri("Animation", "AnimationEnd"), animationiteration: Ri("Animation", "AnimationIteration"), animationstart: Ri("Animation", "AnimationStart"), transitionend: Ri("Transition", "TransitionEnd") }, Ms = {}, Pf = {};
zt && (Pf = document.createElement("div").style, "AnimationEvent" in window || (delete Dn.animationend.animation, delete Dn.animationiteration.animation, delete Dn.animationstart.animation), "TransitionEvent" in window || delete Dn.transitionend.transition);
function Go(e) {
  if (Ms[e]) return Ms[e];
  if (!Dn[e]) return e;
  var t = Dn[e], n;
  for (n in t) if (t.hasOwnProperty(n) && n in Pf) return Ms[e] = t[n];
  return e;
}
var $f = Go("animationend"), Rf = Go("animationiteration"), _f = Go("animationstart"), If = Go("transitionend"), Af = /* @__PURE__ */ new Map(), Qc = "abort auxClick cancel canPlay canPlayThrough click close contextMenu copy cut drag dragEnd dragEnter dragExit dragLeave dragOver dragStart drop durationChange emptied encrypted ended error gotPointerCapture input invalid keyDown keyPress keyUp load loadedData loadedMetadata loadStart lostPointerCapture mouseDown mouseMove mouseOut mouseOver mouseUp paste pause play playing pointerCancel pointerDown pointerMove pointerOut pointerOver pointerUp progress rateChange reset resize seeked seeking stalled submit suspend timeUpdate touchCancel touchEnd touchStart volumeChange scroll toggle touchMove waiting wheel".split(" ");
function Xt(e, t) {
  Af.set(e, t), zn(t, [e]);
}
for (var Ts = 0; Ts < Qc.length; Ts++) {
  var Ls = Qc[Ts], Eg = Ls.toLowerCase(), zg = Ls[0].toUpperCase() + Ls.slice(1);
  Xt(Eg, "on" + zg);
}
Xt($f, "onAnimationEnd");
Xt(Rf, "onAnimationIteration");
Xt(_f, "onAnimationStart");
Xt("dblclick", "onDoubleClick");
Xt("focusin", "onFocus");
Xt("focusout", "onBlur");
Xt(If, "onTransitionEnd");
nr("onMouseEnter", ["mouseout", "mouseover"]);
nr("onMouseLeave", ["mouseout", "mouseover"]);
nr("onPointerEnter", ["pointerout", "pointerover"]);
nr("onPointerLeave", ["pointerout", "pointerover"]);
zn("onChange", "change click focusin focusout input keydown keyup selectionchange".split(" "));
zn("onSelect", "focusout contextmenu dragend focusin keydown keyup mousedown mouseup selectionchange".split(" "));
zn("onBeforeInput", ["compositionend", "keypress", "textInput", "paste"]);
zn("onCompositionEnd", "compositionend focusout keydown keypress keyup mousedown".split(" "));
zn("onCompositionStart", "compositionstart focusout keydown keypress keyup mousedown".split(" "));
zn("onCompositionUpdate", "compositionupdate focusout keydown keypress keyup mousedown".split(" "));
var Rr = "abort canplay canplaythrough durationchange emptied encrypted ended error loadeddata loadedmetadata loadstart pause play playing progress ratechange resize seeked seeking stalled suspend timeupdate volumechange waiting".split(" "), jg = new Set("cancel close invalid load scroll toggle".split(" ").concat(Rr));
function Yc(e, t, n) {
  var r = e.type || "unknown-event";
  e.currentTarget = n, Em(r, t, void 0, e), e.currentTarget = null;
}
function Df(e, t) {
  t = (t & 4) !== 0;
  for (var n = 0; n < e.length; n++) {
    var r = e[n], i = r.event;
    r = r.listeners;
    e: {
      var o = void 0;
      if (t) for (var s = r.length - 1; 0 <= s; s--) {
        var l = r[s], a = l.instance, c = l.currentTarget;
        if (l = l.listener, a !== o && i.isPropagationStopped()) break e;
        Yc(i, l, c), o = a;
      }
      else for (s = 0; s < r.length; s++) {
        if (l = r[s], a = l.instance, c = l.currentTarget, l = l.listener, a !== o && i.isPropagationStopped()) break e;
        Yc(i, l, c), o = a;
      }
    }
  }
  if (go) throw e = kl, go = !1, kl = null, e;
}
function ee(e, t) {
  var n = t[Pl];
  n === void 0 && (n = t[Pl] = /* @__PURE__ */ new Set());
  var r = e + "__bubble";
  n.has(r) || (Of(t, e, 2, !1), n.add(r));
}
function Ps(e, t, n) {
  var r = 0;
  t && (r |= 4), Of(n, e, r, t);
}
var _i = "_reactListening" + Math.random().toString(36).slice(2);
function ni(e) {
  if (!e[_i]) {
    e[_i] = !0, Vd.forEach(function(n) {
      n !== "selectionchange" && (jg.has(n) || Ps(n, !1, e), Ps(n, !0, e));
    });
    var t = e.nodeType === 9 ? e : e.ownerDocument;
    t === null || t[_i] || (t[_i] = !0, Ps("selectionchange", !1, t));
  }
}
function Of(e, t, n, r) {
  switch (kf(t)) {
    case 1:
      var i = Wm;
      break;
    case 4:
      i = Bm;
      break;
    default:
      i = ba;
  }
  n = i.bind(null, t, n, e), i = void 0, !wl || t !== "touchstart" && t !== "touchmove" && t !== "wheel" || (i = !0), r ? i !== void 0 ? e.addEventListener(t, n, { capture: !0, passive: i }) : e.addEventListener(t, n, !0) : i !== void 0 ? e.addEventListener(t, n, { passive: i }) : e.addEventListener(t, n, !1);
}
function $s(e, t, n, r, i) {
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
        if (s = hn(l), s === null) return;
        if (a = s.tag, a === 5 || a === 6) {
          r = o = s;
          continue e;
        }
        l = l.parentNode;
      }
    }
    r = r.return;
  }
  af(function() {
    var c = o, f = ga(n), p = [];
    e: {
      var m = Af.get(e);
      if (m !== void 0) {
        var y = ka, C = e;
        switch (e) {
          case "keypress":
            if (ro(n) === 0) break e;
          case "keydown":
          case "keyup":
            y = rg;
            break;
          case "focusin":
            C = "focus", y = zs;
            break;
          case "focusout":
            C = "blur", y = zs;
            break;
          case "beforeblur":
          case "afterblur":
            y = zs;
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
            y = Ic;
            break;
          case "drag":
          case "dragend":
          case "dragenter":
          case "dragexit":
          case "dragleave":
          case "dragover":
          case "dragstart":
          case "drop":
            y = Vm;
            break;
          case "touchcancel":
          case "touchend":
          case "touchmove":
          case "touchstart":
            y = sg;
            break;
          case $f:
          case Rf:
          case _f:
            y = Ym;
            break;
          case If:
            y = ag;
            break;
          case "scroll":
            y = Hm;
            break;
          case "wheel":
            y = ug;
            break;
          case "copy":
          case "cut":
          case "paste":
            y = Gm;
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
        var z = (t & 4) !== 0, j = !z && e === "scroll", d = z ? m !== null ? m + "Capture" : null : m;
        z = [];
        for (var h = c, v; h !== null; ) {
          v = h;
          var x = v.stateNode;
          if (v.tag === 5 && x !== null && (v = x, d !== null && (x = Gr(h, d), x != null && z.push(ri(h, x, v)))), j) break;
          h = h.return;
        }
        0 < z.length && (m = new y(m, C, null, n, f), p.push({ event: m, listeners: z }));
      }
    }
    if (!(t & 7)) {
      e: {
        if (m = e === "mouseover" || e === "pointerover", y = e === "mouseout" || e === "pointerout", m && n !== xl && (C = n.relatedTarget || n.fromElement) && (hn(C) || C[jt])) break e;
        if ((y || m) && (m = f.window === f ? f : (m = f.ownerDocument) ? m.defaultView || m.parentWindow : window, y ? (C = n.relatedTarget || n.toElement, y = c, C = C ? hn(C) : null, C !== null && (j = jn(C), C !== j || C.tag !== 5 && C.tag !== 6) && (C = null)) : (y = null, C = c), y !== C)) {
          if (z = Ic, x = "onMouseLeave", d = "onMouseEnter", h = "mouse", (e === "pointerout" || e === "pointerover") && (z = Dc, x = "onPointerLeave", d = "onPointerEnter", h = "pointer"), j = y == null ? m : On(y), v = C == null ? m : On(C), m = new z(x, h + "leave", y, n, f), m.target = j, m.relatedTarget = v, x = null, hn(f) === c && (z = new z(d, h + "enter", C, n, f), z.target = v, z.relatedTarget = j, x = z), j = x, y && C) t: {
            for (z = y, d = C, h = 0, v = z; v; v = Tn(v)) h++;
            for (v = 0, x = d; x; x = Tn(x)) v++;
            for (; 0 < h - v; ) z = Tn(z), h--;
            for (; 0 < v - h; ) d = Tn(d), v--;
            for (; h--; ) {
              if (z === d || d !== null && z === d.alternate) break t;
              z = Tn(z), d = Tn(d);
            }
            z = null;
          }
          else z = null;
          y !== null && qc(p, m, y, z, !1), C !== null && j !== null && qc(p, j, C, z, !0);
        }
      }
      e: {
        if (m = c ? On(c) : window, y = m.nodeName && m.nodeName.toLowerCase(), y === "select" || y === "input" && m.type === "file") var E = vg;
        else if (Wc(m)) if (Nf) E = wg;
        else {
          E = xg;
          var b = yg;
        }
        else (y = m.nodeName) && y.toLowerCase() === "input" && (m.type === "checkbox" || m.type === "radio") && (E = bg);
        if (E && (E = E(e, c))) {
          jf(p, E, n, f);
          break e;
        }
        b && b(e, m, c), e === "focusout" && (b = m._wrapperState) && b.controlled && m.type === "number" && hl(m, "number", m.value);
      }
      switch (b = c ? On(c) : window, e) {
        case "focusin":
          (Wc(b) || b.contentEditable === "true") && (An = b, zl = c, Wr = null);
          break;
        case "focusout":
          Wr = zl = An = null;
          break;
        case "mousedown":
          jl = !0;
          break;
        case "contextmenu":
        case "mouseup":
        case "dragend":
          jl = !1, Kc(p, n, f);
          break;
        case "selectionchange":
          if (Cg) break;
        case "keydown":
        case "keyup":
          Kc(p, n, f);
      }
      var S;
      if (Ca) e: {
        switch (e) {
          case "compositionstart":
            var N = "onCompositionStart";
            break e;
          case "compositionend":
            N = "onCompositionEnd";
            break e;
          case "compositionupdate":
            N = "onCompositionUpdate";
            break e;
        }
        N = void 0;
      }
      else In ? Ef(e, n) && (N = "onCompositionEnd") : e === "keydown" && n.keyCode === 229 && (N = "onCompositionStart");
      N && (Cf && n.locale !== "ko" && (In || N !== "onCompositionStart" ? N === "onCompositionEnd" && In && (S = Sf()) : (Dt = f, wa = "value" in Dt ? Dt.value : Dt.textContent, In = !0)), b = wo(c, N), 0 < b.length && (N = new Ac(N, e, null, n, f), p.push({ event: N, listeners: b }), S ? N.data = S : (S = zf(n), S !== null && (N.data = S)))), (S = fg ? pg(e, n) : hg(e, n)) && (c = wo(c, "onBeforeInput"), 0 < c.length && (f = new Ac("onBeforeInput", "beforeinput", null, n, f), p.push({ event: f, listeners: c }), f.data = S));
    }
    Df(p, t);
  });
}
function ri(e, t, n) {
  return { instance: e, listener: t, currentTarget: n };
}
function wo(e, t) {
  for (var n = t + "Capture", r = []; e !== null; ) {
    var i = e, o = i.stateNode;
    i.tag === 5 && o !== null && (i = o, o = Gr(e, n), o != null && r.unshift(ri(e, o, i)), o = Gr(e, t), o != null && r.push(ri(e, o, i))), e = e.return;
  }
  return r;
}
function Tn(e) {
  if (e === null) return null;
  do
    e = e.return;
  while (e && e.tag !== 5);
  return e || null;
}
function qc(e, t, n, r, i) {
  for (var o = t._reactName, s = []; n !== null && n !== r; ) {
    var l = n, a = l.alternate, c = l.stateNode;
    if (a !== null && a === r) break;
    l.tag === 5 && c !== null && (l = c, i ? (a = Gr(n, o), a != null && s.unshift(ri(n, a, l))) : i || (a = Gr(n, o), a != null && s.push(ri(n, a, l)))), n = n.return;
  }
  s.length !== 0 && e.push({ event: t, listeners: s });
}
var Ng = /\r\n?/g, Mg = /\u0000|\uFFFD/g;
function Gc(e) {
  return (typeof e == "string" ? e : "" + e).replace(Ng, `
`).replace(Mg, "");
}
function Ii(e, t, n) {
  if (t = Gc(t), Gc(e) !== t && n) throw Error(R(425));
}
function ko() {
}
var Nl = null, Ml = null;
function Tl(e, t) {
  return e === "textarea" || e === "noscript" || typeof t.children == "string" || typeof t.children == "number" || typeof t.dangerouslySetInnerHTML == "object" && t.dangerouslySetInnerHTML !== null && t.dangerouslySetInnerHTML.__html != null;
}
var Ll = typeof setTimeout == "function" ? setTimeout : void 0, Tg = typeof clearTimeout == "function" ? clearTimeout : void 0, Zc = typeof Promise == "function" ? Promise : void 0, Lg = typeof queueMicrotask == "function" ? queueMicrotask : typeof Zc < "u" ? function(e) {
  return Zc.resolve(null).then(e).catch(Pg);
} : Ll;
function Pg(e) {
  setTimeout(function() {
    throw e;
  });
}
function Rs(e, t) {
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
var fr = Math.random().toString(36).slice(2), ht = "__reactFiber$" + fr, ii = "__reactProps$" + fr, jt = "__reactContainer$" + fr, Pl = "__reactEvents$" + fr, $g = "__reactListeners$" + fr, Rg = "__reactHandles$" + fr;
function hn(e) {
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
function yi(e) {
  return e = e[ht] || e[jt], !e || e.tag !== 5 && e.tag !== 6 && e.tag !== 13 && e.tag !== 3 ? null : e;
}
function On(e) {
  if (e.tag === 5 || e.tag === 6) return e.stateNode;
  throw Error(R(33));
}
function Zo(e) {
  return e[ii] || null;
}
var $l = [], Fn = -1;
function Jt(e) {
  return { current: e };
}
function te(e) {
  0 > Fn || (e.current = $l[Fn], $l[Fn] = null, Fn--);
}
function J(e, t) {
  Fn++, $l[Fn] = e.current, e.current = t;
}
var Gt = {}, Ce = Jt(Gt), $e = Jt(!1), xn = Gt;
function rr(e, t) {
  var n = e.type.contextTypes;
  if (!n) return Gt;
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
function Jc(e, t, n) {
  if (Ce.current !== Gt) throw Error(R(168));
  J(Ce, t), J($e, n);
}
function Ff(e, t, n) {
  var r = e.stateNode;
  if (t = t.childContextTypes, typeof r.getChildContext != "function") return n;
  r = r.getChildContext();
  for (var i in r) if (!(i in t)) throw Error(R(108, ym(e) || "Unknown", i));
  return le({}, n, r);
}
function Co(e) {
  return e = (e = e.stateNode) && e.__reactInternalMemoizedMergedChildContext || Gt, xn = Ce.current, J(Ce, e), J($e, $e.current), !0;
}
function eu(e, t, n) {
  var r = e.stateNode;
  if (!r) throw Error(R(169));
  n ? (e = Ff(e, t, xn), r.__reactInternalMemoizedMergedChildContext = e, te($e), te(Ce), J(Ce, e)) : te($e), J($e, n);
}
var kt = null, Xo = !1, _s = !1;
function Wf(e) {
  kt === null ? kt = [e] : kt.push(e);
}
function _g(e) {
  Xo = !0, Wf(e);
}
function en() {
  if (!_s && kt !== null) {
    _s = !0;
    var e = 0, t = X;
    try {
      var n = kt;
      for (X = 1; e < n.length; e++) {
        var r = n[e];
        do
          r = r(!0);
        while (r !== null);
      }
      kt = null, Xo = !1;
    } catch (i) {
      throw kt !== null && (kt = kt.slice(e + 1)), ff(va, en), i;
    } finally {
      X = t, _s = !1;
    }
  }
  return null;
}
var Wn = [], Bn = 0, Eo = null, zo = 0, Qe = [], Ye = 0, bn = null, St = 1, Ct = "";
function un(e, t) {
  Wn[Bn++] = zo, Wn[Bn++] = Eo, Eo = e, zo = t;
}
function Bf(e, t, n) {
  Qe[Ye++] = St, Qe[Ye++] = Ct, Qe[Ye++] = bn, bn = e;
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
function za(e) {
  e.return !== null && (un(e, 1), Bf(e, 1, 0));
}
function ja(e) {
  for (; e === Eo; ) Eo = Wn[--Bn], Wn[Bn] = null, zo = Wn[--Bn], Wn[Bn] = null;
  for (; e === bn; ) bn = Qe[--Ye], Qe[Ye] = null, Ct = Qe[--Ye], Qe[Ye] = null, St = Qe[--Ye], Qe[Ye] = null;
}
var Be = null, We = null, re = !1, rt = null;
function Hf(e, t) {
  var n = qe(5, null, null, 0);
  n.elementType = "DELETED", n.stateNode = t, n.return = e, t = e.deletions, t === null ? (e.deletions = [n], e.flags |= 16) : t.push(n);
}
function tu(e, t) {
  switch (e.tag) {
    case 5:
      var n = e.type;
      return t = t.nodeType !== 1 || n.toLowerCase() !== t.nodeName.toLowerCase() ? null : t, t !== null ? (e.stateNode = t, Be = e, We = Ht(t.firstChild), !0) : !1;
    case 6:
      return t = e.pendingProps === "" || t.nodeType !== 3 ? null : t, t !== null ? (e.stateNode = t, Be = e, We = null, !0) : !1;
    case 13:
      return t = t.nodeType !== 8 ? null : t, t !== null ? (n = bn !== null ? { id: St, overflow: Ct } : null, e.memoizedState = { dehydrated: t, treeContext: n, retryLane: 1073741824 }, n = qe(18, null, null, 0), n.stateNode = t, n.return = e, e.child = n, Be = e, We = null, !0) : !1;
    default:
      return !1;
  }
}
function Rl(e) {
  return (e.mode & 1) !== 0 && (e.flags & 128) === 0;
}
function _l(e) {
  if (re) {
    var t = We;
    if (t) {
      var n = t;
      if (!tu(e, t)) {
        if (Rl(e)) throw Error(R(418));
        t = Ht(n.nextSibling);
        var r = Be;
        t && tu(e, t) ? Hf(r, n) : (e.flags = e.flags & -4097 | 2, re = !1, Be = e);
      }
    } else {
      if (Rl(e)) throw Error(R(418));
      e.flags = e.flags & -4097 | 2, re = !1, Be = e;
    }
  }
}
function nu(e) {
  for (e = e.return; e !== null && e.tag !== 5 && e.tag !== 3 && e.tag !== 13; ) e = e.return;
  Be = e;
}
function Ai(e) {
  if (e !== Be) return !1;
  if (!re) return nu(e), re = !0, !1;
  var t;
  if ((t = e.tag !== 3) && !(t = e.tag !== 5) && (t = e.type, t = t !== "head" && t !== "body" && !Tl(e.type, e.memoizedProps)), t && (t = We)) {
    if (Rl(e)) throw Uf(), Error(R(418));
    for (; t; ) Hf(e, t), t = Ht(t.nextSibling);
  }
  if (nu(e), e.tag === 13) {
    if (e = e.memoizedState, e = e !== null ? e.dehydrated : null, !e) throw Error(R(317));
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
function Uf() {
  for (var e = We; e; ) e = Ht(e.nextSibling);
}
function ir() {
  We = Be = null, re = !1;
}
function Na(e) {
  rt === null ? rt = [e] : rt.push(e);
}
var Ig = Tt.ReactCurrentBatchConfig;
function wr(e, t, n) {
  if (e = n.ref, e !== null && typeof e != "function" && typeof e != "object") {
    if (n._owner) {
      if (n = n._owner, n) {
        if (n.tag !== 1) throw Error(R(309));
        var r = n.stateNode;
      }
      if (!r) throw Error(R(147, e));
      var i = r, o = "" + e;
      return t !== null && t.ref !== null && typeof t.ref == "function" && t.ref._stringRef === o ? t.ref : (t = function(s) {
        var l = i.refs;
        s === null ? delete l[o] : l[o] = s;
      }, t._stringRef = o, t);
    }
    if (typeof e != "string") throw Error(R(284));
    if (!n._owner) throw Error(R(290, e));
  }
  return e;
}
function Di(e, t) {
  throw e = Object.prototype.toString.call(t), Error(R(31, e === "[object Object]" ? "object with keys {" + Object.keys(t).join(", ") + "}" : e));
}
function ru(e) {
  var t = e._init;
  return t(e._payload);
}
function Vf(e) {
  function t(d, h) {
    if (e) {
      var v = d.deletions;
      v === null ? (d.deletions = [h], d.flags |= 16) : v.push(h);
    }
  }
  function n(d, h) {
    if (!e) return null;
    for (; h !== null; ) t(d, h), h = h.sibling;
    return null;
  }
  function r(d, h) {
    for (d = /* @__PURE__ */ new Map(); h !== null; ) h.key !== null ? d.set(h.key, h) : d.set(h.index, h), h = h.sibling;
    return d;
  }
  function i(d, h) {
    return d = Qt(d, h), d.index = 0, d.sibling = null, d;
  }
  function o(d, h, v) {
    return d.index = v, e ? (v = d.alternate, v !== null ? (v = v.index, v < h ? (d.flags |= 2, h) : v) : (d.flags |= 2, h)) : (d.flags |= 1048576, h);
  }
  function s(d) {
    return e && d.alternate === null && (d.flags |= 2), d;
  }
  function l(d, h, v, x) {
    return h === null || h.tag !== 6 ? (h = Bs(v, d.mode, x), h.return = d, h) : (h = i(h, v), h.return = d, h);
  }
  function a(d, h, v, x) {
    var E = v.type;
    return E === _n ? f(d, h, v.props.children, x, v.key) : h !== null && (h.elementType === E || typeof E == "object" && E !== null && E.$$typeof === Rt && ru(E) === h.type) ? (x = i(h, v.props), x.ref = wr(d, h, v), x.return = d, x) : (x = uo(v.type, v.key, v.props, null, d.mode, x), x.ref = wr(d, h, v), x.return = d, x);
  }
  function c(d, h, v, x) {
    return h === null || h.tag !== 4 || h.stateNode.containerInfo !== v.containerInfo || h.stateNode.implementation !== v.implementation ? (h = Hs(v, d.mode, x), h.return = d, h) : (h = i(h, v.children || []), h.return = d, h);
  }
  function f(d, h, v, x, E) {
    return h === null || h.tag !== 7 ? (h = yn(v, d.mode, x, E), h.return = d, h) : (h = i(h, v), h.return = d, h);
  }
  function p(d, h, v) {
    if (typeof h == "string" && h !== "" || typeof h == "number") return h = Bs("" + h, d.mode, v), h.return = d, h;
    if (typeof h == "object" && h !== null) {
      switch (h.$$typeof) {
        case ji:
          return v = uo(h.type, h.key, h.props, null, d.mode, v), v.ref = wr(d, null, h), v.return = d, v;
        case Rn:
          return h = Hs(h, d.mode, v), h.return = d, h;
        case Rt:
          var x = h._init;
          return p(d, x(h._payload), v);
      }
      if (Pr(h) || gr(h)) return h = yn(h, d.mode, v, null), h.return = d, h;
      Di(d, h);
    }
    return null;
  }
  function m(d, h, v, x) {
    var E = h !== null ? h.key : null;
    if (typeof v == "string" && v !== "" || typeof v == "number") return E !== null ? null : l(d, h, "" + v, x);
    if (typeof v == "object" && v !== null) {
      switch (v.$$typeof) {
        case ji:
          return v.key === E ? a(d, h, v, x) : null;
        case Rn:
          return v.key === E ? c(d, h, v, x) : null;
        case Rt:
          return E = v._init, m(
            d,
            h,
            E(v._payload),
            x
          );
      }
      if (Pr(v) || gr(v)) return E !== null ? null : f(d, h, v, x, null);
      Di(d, v);
    }
    return null;
  }
  function y(d, h, v, x, E) {
    if (typeof x == "string" && x !== "" || typeof x == "number") return d = d.get(v) || null, l(h, d, "" + x, E);
    if (typeof x == "object" && x !== null) {
      switch (x.$$typeof) {
        case ji:
          return d = d.get(x.key === null ? v : x.key) || null, a(h, d, x, E);
        case Rn:
          return d = d.get(x.key === null ? v : x.key) || null, c(h, d, x, E);
        case Rt:
          var b = x._init;
          return y(d, h, v, b(x._payload), E);
      }
      if (Pr(x) || gr(x)) return d = d.get(v) || null, f(h, d, x, E, null);
      Di(h, x);
    }
    return null;
  }
  function C(d, h, v, x) {
    for (var E = null, b = null, S = h, N = h = 0, T = null; S !== null && N < v.length; N++) {
      S.index > N ? (T = S, S = null) : T = S.sibling;
      var M = m(d, S, v[N], x);
      if (M === null) {
        S === null && (S = T);
        break;
      }
      e && S && M.alternate === null && t(d, S), h = o(M, h, N), b === null ? E = M : b.sibling = M, b = M, S = T;
    }
    if (N === v.length) return n(d, S), re && un(d, N), E;
    if (S === null) {
      for (; N < v.length; N++) S = p(d, v[N], x), S !== null && (h = o(S, h, N), b === null ? E = S : b.sibling = S, b = S);
      return re && un(d, N), E;
    }
    for (S = r(d, S); N < v.length; N++) T = y(S, d, N, v[N], x), T !== null && (e && T.alternate !== null && S.delete(T.key === null ? N : T.key), h = o(T, h, N), b === null ? E = T : b.sibling = T, b = T);
    return e && S.forEach(function(D) {
      return t(d, D);
    }), re && un(d, N), E;
  }
  function z(d, h, v, x) {
    var E = gr(v);
    if (typeof E != "function") throw Error(R(150));
    if (v = E.call(v), v == null) throw Error(R(151));
    for (var b = E = null, S = h, N = h = 0, T = null, M = v.next(); S !== null && !M.done; N++, M = v.next()) {
      S.index > N ? (T = S, S = null) : T = S.sibling;
      var D = m(d, S, M.value, x);
      if (D === null) {
        S === null && (S = T);
        break;
      }
      e && S && D.alternate === null && t(d, S), h = o(D, h, N), b === null ? E = D : b.sibling = D, b = D, S = T;
    }
    if (M.done) return n(
      d,
      S
    ), re && un(d, N), E;
    if (S === null) {
      for (; !M.done; N++, M = v.next()) M = p(d, M.value, x), M !== null && (h = o(M, h, N), b === null ? E = M : b.sibling = M, b = M);
      return re && un(d, N), E;
    }
    for (S = r(d, S); !M.done; N++, M = v.next()) M = y(S, d, N, M.value, x), M !== null && (e && M.alternate !== null && S.delete(M.key === null ? N : M.key), h = o(M, h, N), b === null ? E = M : b.sibling = M, b = M);
    return e && S.forEach(function(V) {
      return t(d, V);
    }), re && un(d, N), E;
  }
  function j(d, h, v, x) {
    if (typeof v == "object" && v !== null && v.type === _n && v.key === null && (v = v.props.children), typeof v == "object" && v !== null) {
      switch (v.$$typeof) {
        case ji:
          e: {
            for (var E = v.key, b = h; b !== null; ) {
              if (b.key === E) {
                if (E = v.type, E === _n) {
                  if (b.tag === 7) {
                    n(d, b.sibling), h = i(b, v.props.children), h.return = d, d = h;
                    break e;
                  }
                } else if (b.elementType === E || typeof E == "object" && E !== null && E.$$typeof === Rt && ru(E) === b.type) {
                  n(d, b.sibling), h = i(b, v.props), h.ref = wr(d, b, v), h.return = d, d = h;
                  break e;
                }
                n(d, b);
                break;
              } else t(d, b);
              b = b.sibling;
            }
            v.type === _n ? (h = yn(v.props.children, d.mode, x, v.key), h.return = d, d = h) : (x = uo(v.type, v.key, v.props, null, d.mode, x), x.ref = wr(d, h, v), x.return = d, d = x);
          }
          return s(d);
        case Rn:
          e: {
            for (b = v.key; h !== null; ) {
              if (h.key === b) if (h.tag === 4 && h.stateNode.containerInfo === v.containerInfo && h.stateNode.implementation === v.implementation) {
                n(d, h.sibling), h = i(h, v.children || []), h.return = d, d = h;
                break e;
              } else {
                n(d, h);
                break;
              }
              else t(d, h);
              h = h.sibling;
            }
            h = Hs(v, d.mode, x), h.return = d, d = h;
          }
          return s(d);
        case Rt:
          return b = v._init, j(d, h, b(v._payload), x);
      }
      if (Pr(v)) return C(d, h, v, x);
      if (gr(v)) return z(d, h, v, x);
      Di(d, v);
    }
    return typeof v == "string" && v !== "" || typeof v == "number" ? (v = "" + v, h !== null && h.tag === 6 ? (n(d, h.sibling), h = i(h, v), h.return = d, d = h) : (n(d, h), h = Bs(v, d.mode, x), h.return = d, d = h), s(d)) : n(d, h);
  }
  return j;
}
var or = Vf(!0), Kf = Vf(!1), jo = Jt(null), No = null, Hn = null, Ma = null;
function Ta() {
  Ma = Hn = No = null;
}
function La(e) {
  var t = jo.current;
  te(jo), e._currentValue = t;
}
function Il(e, t, n) {
  for (; e !== null; ) {
    var r = e.alternate;
    if ((e.childLanes & t) !== t ? (e.childLanes |= t, r !== null && (r.childLanes |= t)) : r !== null && (r.childLanes & t) !== t && (r.childLanes |= t), e === n) break;
    e = e.return;
  }
}
function Xn(e, t) {
  No = e, Ma = Hn = null, e = e.dependencies, e !== null && e.firstContext !== null && (e.lanes & t && (Pe = !0), e.firstContext = null);
}
function Ze(e) {
  var t = e._currentValue;
  if (Ma !== e) if (e = { context: e, memoizedValue: t, next: null }, Hn === null) {
    if (No === null) throw Error(R(308));
    Hn = e, No.dependencies = { lanes: 0, firstContext: e };
  } else Hn = Hn.next = e;
  return t;
}
var mn = null;
function Pa(e) {
  mn === null ? mn = [e] : mn.push(e);
}
function Qf(e, t, n, r) {
  var i = t.interleaved;
  return i === null ? (n.next = n, Pa(t)) : (n.next = i.next, i.next = n), t.interleaved = n, Nt(e, r);
}
function Nt(e, t) {
  e.lanes |= t;
  var n = e.alternate;
  for (n !== null && (n.lanes |= t), n = e, e = e.return; e !== null; ) e.childLanes |= t, n = e.alternate, n !== null && (n.childLanes |= t), n = e, e = e.return;
  return n.tag === 3 ? n.stateNode : null;
}
var _t = !1;
function $a(e) {
  e.updateQueue = { baseState: e.memoizedState, firstBaseUpdate: null, lastBaseUpdate: null, shared: { pending: null, interleaved: null, lanes: 0 }, effects: null };
}
function Yf(e, t) {
  e = e.updateQueue, t.updateQueue === e && (t.updateQueue = { baseState: e.baseState, firstBaseUpdate: e.firstBaseUpdate, lastBaseUpdate: e.lastBaseUpdate, shared: e.shared, effects: e.effects });
}
function Et(e, t) {
  return { eventTime: e, lane: t, tag: 0, payload: null, callback: null, next: null };
}
function Ut(e, t, n) {
  var r = e.updateQueue;
  if (r === null) return null;
  if (r = r.shared, G & 2) {
    var i = r.pending;
    return i === null ? t.next = t : (t.next = i.next, i.next = t), r.pending = t, Nt(e, n);
  }
  return i = r.interleaved, i === null ? (t.next = t, Pa(r)) : (t.next = i.next, i.next = t), r.interleaved = t, Nt(e, n);
}
function io(e, t, n) {
  if (t = t.updateQueue, t !== null && (t = t.shared, (n & 4194240) !== 0)) {
    var r = t.lanes;
    r &= e.pendingLanes, n |= r, t.lanes = n, ya(e, n);
  }
}
function iu(e, t) {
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
    var a = l, c = a.next;
    a.next = null, s === null ? o = c : s.next = c, s = a;
    var f = e.alternate;
    f !== null && (f = f.updateQueue, l = f.lastBaseUpdate, l !== s && (l === null ? f.firstBaseUpdate = c : l.next = c, f.lastBaseUpdate = a));
  }
  if (o !== null) {
    var p = i.baseState;
    s = 0, f = c = a = null, l = o;
    do {
      var m = l.lane, y = l.eventTime;
      if ((r & m) === m) {
        f !== null && (f = f.next = {
          eventTime: y,
          lane: 0,
          tag: l.tag,
          payload: l.payload,
          callback: l.callback,
          next: null
        });
        e: {
          var C = e, z = l;
          switch (m = t, y = n, z.tag) {
            case 1:
              if (C = z.payload, typeof C == "function") {
                p = C.call(y, p, m);
                break e;
              }
              p = C;
              break e;
            case 3:
              C.flags = C.flags & -65537 | 128;
            case 0:
              if (C = z.payload, m = typeof C == "function" ? C.call(y, p, m) : C, m == null) break e;
              p = le({}, p, m);
              break e;
            case 2:
              _t = !0;
          }
        }
        l.callback !== null && l.lane !== 0 && (e.flags |= 64, m = i.effects, m === null ? i.effects = [l] : m.push(l));
      } else y = { eventTime: y, lane: m, tag: l.tag, payload: l.payload, callback: l.callback, next: null }, f === null ? (c = f = y, a = p) : f = f.next = y, s |= m;
      if (l = l.next, l === null) {
        if (l = i.shared.pending, l === null) break;
        m = l, l = m.next, m.next = null, i.lastBaseUpdate = m, i.shared.pending = null;
      }
    } while (!0);
    if (f === null && (a = p), i.baseState = a, i.firstBaseUpdate = c, i.lastBaseUpdate = f, t = i.shared.interleaved, t !== null) {
      i = t;
      do
        s |= i.lane, i = i.next;
      while (i !== t);
    } else o === null && (i.shared.lanes = 0);
    kn |= s, e.lanes = s, e.memoizedState = p;
  }
}
function ou(e, t, n) {
  if (e = t.effects, t.effects = null, e !== null) for (t = 0; t < e.length; t++) {
    var r = e[t], i = r.callback;
    if (i !== null) {
      if (r.callback = null, r = n, typeof i != "function") throw Error(R(191, i));
      i.call(r);
    }
  }
}
var xi = {}, gt = Jt(xi), oi = Jt(xi), si = Jt(xi);
function gn(e) {
  if (e === xi) throw Error(R(174));
  return e;
}
function Ra(e, t) {
  switch (J(si, t), J(oi, e), J(gt, xi), e = t.nodeType, e) {
    case 9:
    case 11:
      t = (t = t.documentElement) ? t.namespaceURI : gl(null, "");
      break;
    default:
      e = e === 8 ? t.parentNode : t, t = e.namespaceURI || null, e = e.tagName, t = gl(t, e);
  }
  te(gt), J(gt, t);
}
function sr() {
  te(gt), te(oi), te(si);
}
function qf(e) {
  gn(si.current);
  var t = gn(gt.current), n = gl(t, e.type);
  t !== n && (J(oi, e), J(gt, n));
}
function _a(e) {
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
var Is = [];
function Ia() {
  for (var e = 0; e < Is.length; e++) Is[e]._workInProgressVersionPrimary = null;
  Is.length = 0;
}
var oo = Tt.ReactCurrentDispatcher, As = Tt.ReactCurrentBatchConfig, wn = 0, se = null, pe = null, me = null, Lo = !1, Br = !1, li = 0, Ag = 0;
function we() {
  throw Error(R(321));
}
function Aa(e, t) {
  if (t === null) return !1;
  for (var n = 0; n < t.length && n < e.length; n++) if (!st(e[n], t[n])) return !1;
  return !0;
}
function Da(e, t, n, r, i, o) {
  if (wn = o, se = t, t.memoizedState = null, t.updateQueue = null, t.lanes = 0, oo.current = e === null || e.memoizedState === null ? Wg : Bg, e = n(r, i), Br) {
    o = 0;
    do {
      if (Br = !1, li = 0, 25 <= o) throw Error(R(301));
      o += 1, me = pe = null, t.updateQueue = null, oo.current = Hg, e = n(r, i);
    } while (Br);
  }
  if (oo.current = Po, t = pe !== null && pe.next !== null, wn = 0, me = pe = se = null, Lo = !1, t) throw Error(R(300));
  return e;
}
function Oa() {
  var e = li !== 0;
  return li = 0, e;
}
function pt() {
  var e = { memoizedState: null, baseState: null, baseQueue: null, queue: null, next: null };
  return me === null ? se.memoizedState = me = e : me = me.next = e, me;
}
function Xe() {
  if (pe === null) {
    var e = se.alternate;
    e = e !== null ? e.memoizedState : null;
  } else e = pe.next;
  var t = me === null ? se.memoizedState : me.next;
  if (t !== null) me = t, pe = e;
  else {
    if (e === null) throw Error(R(310));
    pe = e, e = { memoizedState: pe.memoizedState, baseState: pe.baseState, baseQueue: pe.baseQueue, queue: pe.queue, next: null }, me === null ? se.memoizedState = me = e : me = me.next = e;
  }
  return me;
}
function ai(e, t) {
  return typeof t == "function" ? t(e) : t;
}
function Ds(e) {
  var t = Xe(), n = t.queue;
  if (n === null) throw Error(R(311));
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
    var l = s = null, a = null, c = o;
    do {
      var f = c.lane;
      if ((wn & f) === f) a !== null && (a = a.next = { lane: 0, action: c.action, hasEagerState: c.hasEagerState, eagerState: c.eagerState, next: null }), r = c.hasEagerState ? c.eagerState : e(r, c.action);
      else {
        var p = {
          lane: f,
          action: c.action,
          hasEagerState: c.hasEagerState,
          eagerState: c.eagerState,
          next: null
        };
        a === null ? (l = a = p, s = r) : a = a.next = p, se.lanes |= f, kn |= f;
      }
      c = c.next;
    } while (c !== null && c !== o);
    a === null ? s = r : a.next = l, st(r, t.memoizedState) || (Pe = !0), t.memoizedState = r, t.baseState = s, t.baseQueue = a, n.lastRenderedState = r;
  }
  if (e = n.interleaved, e !== null) {
    i = e;
    do
      o = i.lane, se.lanes |= o, kn |= o, i = i.next;
    while (i !== e);
  } else i === null && (n.lanes = 0);
  return [t.memoizedState, n.dispatch];
}
function Os(e) {
  var t = Xe(), n = t.queue;
  if (n === null) throw Error(R(311));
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
function Gf() {
}
function Zf(e, t) {
  var n = se, r = Xe(), i = t(), o = !st(r.memoizedState, i);
  if (o && (r.memoizedState = i, Pe = !0), r = r.queue, Fa(ep.bind(null, n, r, e), [e]), r.getSnapshot !== t || o || me !== null && me.memoizedState.tag & 1) {
    if (n.flags |= 2048, ci(9, Jf.bind(null, n, r, i, t), void 0, null), ge === null) throw Error(R(349));
    wn & 30 || Xf(n, t, i);
  }
  return i;
}
function Xf(e, t, n) {
  e.flags |= 16384, e = { getSnapshot: t, value: n }, t = se.updateQueue, t === null ? (t = { lastEffect: null, stores: null }, se.updateQueue = t, t.stores = [e]) : (n = t.stores, n === null ? t.stores = [e] : n.push(e));
}
function Jf(e, t, n, r) {
  t.value = n, t.getSnapshot = r, tp(t) && np(e);
}
function ep(e, t, n) {
  return n(function() {
    tp(t) && np(e);
  });
}
function tp(e) {
  var t = e.getSnapshot;
  e = e.value;
  try {
    var n = t();
    return !st(e, n);
  } catch {
    return !0;
  }
}
function np(e) {
  var t = Nt(e, 1);
  t !== null && ot(t, e, 1, -1);
}
function su(e) {
  var t = pt();
  return typeof e == "function" && (e = e()), t.memoizedState = t.baseState = e, e = { pending: null, interleaved: null, lanes: 0, dispatch: null, lastRenderedReducer: ai, lastRenderedState: e }, t.queue = e, e = e.dispatch = Fg.bind(null, se, e), [t.memoizedState, e];
}
function ci(e, t, n, r) {
  return e = { tag: e, create: t, destroy: n, deps: r, next: null }, t = se.updateQueue, t === null ? (t = { lastEffect: null, stores: null }, se.updateQueue = t, t.lastEffect = e.next = e) : (n = t.lastEffect, n === null ? t.lastEffect = e.next = e : (r = n.next, n.next = e, e.next = r, t.lastEffect = e)), e;
}
function rp() {
  return Xe().memoizedState;
}
function so(e, t, n, r) {
  var i = pt();
  se.flags |= e, i.memoizedState = ci(1 | t, n, void 0, r === void 0 ? null : r);
}
function Jo(e, t, n, r) {
  var i = Xe();
  r = r === void 0 ? null : r;
  var o = void 0;
  if (pe !== null) {
    var s = pe.memoizedState;
    if (o = s.destroy, r !== null && Aa(r, s.deps)) {
      i.memoizedState = ci(t, n, o, r);
      return;
    }
  }
  se.flags |= e, i.memoizedState = ci(1 | t, n, o, r);
}
function lu(e, t) {
  return so(8390656, 8, e, t);
}
function Fa(e, t) {
  return Jo(2048, 8, e, t);
}
function ip(e, t) {
  return Jo(4, 2, e, t);
}
function op(e, t) {
  return Jo(4, 4, e, t);
}
function sp(e, t) {
  if (typeof t == "function") return e = e(), t(e), function() {
    t(null);
  };
  if (t != null) return e = e(), t.current = e, function() {
    t.current = null;
  };
}
function lp(e, t, n) {
  return n = n != null ? n.concat([e]) : null, Jo(4, 4, sp.bind(null, t, e), n);
}
function Wa() {
}
function ap(e, t) {
  var n = Xe();
  t = t === void 0 ? null : t;
  var r = n.memoizedState;
  return r !== null && t !== null && Aa(t, r[1]) ? r[0] : (n.memoizedState = [e, t], e);
}
function cp(e, t) {
  var n = Xe();
  t = t === void 0 ? null : t;
  var r = n.memoizedState;
  return r !== null && t !== null && Aa(t, r[1]) ? r[0] : (e = e(), n.memoizedState = [e, t], e);
}
function up(e, t, n) {
  return wn & 21 ? (st(n, t) || (n = mf(), se.lanes |= n, kn |= n, e.baseState = !0), t) : (e.baseState && (e.baseState = !1, Pe = !0), e.memoizedState = n);
}
function Dg(e, t) {
  var n = X;
  X = n !== 0 && 4 > n ? n : 4, e(!0);
  var r = As.transition;
  As.transition = {};
  try {
    e(!1), t();
  } finally {
    X = n, As.transition = r;
  }
}
function dp() {
  return Xe().memoizedState;
}
function Og(e, t, n) {
  var r = Kt(e);
  if (n = { lane: r, action: n, hasEagerState: !1, eagerState: null, next: null }, fp(e)) pp(t, n);
  else if (n = Qf(e, t, n, r), n !== null) {
    var i = ze();
    ot(n, e, r, i), hp(n, t, r);
  }
}
function Fg(e, t, n) {
  var r = Kt(e), i = { lane: r, action: n, hasEagerState: !1, eagerState: null, next: null };
  if (fp(e)) pp(t, i);
  else {
    var o = e.alternate;
    if (e.lanes === 0 && (o === null || o.lanes === 0) && (o = t.lastRenderedReducer, o !== null)) try {
      var s = t.lastRenderedState, l = o(s, n);
      if (i.hasEagerState = !0, i.eagerState = l, st(l, s)) {
        var a = t.interleaved;
        a === null ? (i.next = i, Pa(t)) : (i.next = a.next, a.next = i), t.interleaved = i;
        return;
      }
    } catch {
    } finally {
    }
    n = Qf(e, t, i, r), n !== null && (i = ze(), ot(n, e, r, i), hp(n, t, r));
  }
}
function fp(e) {
  var t = e.alternate;
  return e === se || t !== null && t === se;
}
function pp(e, t) {
  Br = Lo = !0;
  var n = e.pending;
  n === null ? t.next = t : (t.next = n.next, n.next = t), e.pending = t;
}
function hp(e, t, n) {
  if (n & 4194240) {
    var r = t.lanes;
    r &= e.pendingLanes, n |= r, t.lanes = n, ya(e, n);
  }
}
var Po = { readContext: Ze, useCallback: we, useContext: we, useEffect: we, useImperativeHandle: we, useInsertionEffect: we, useLayoutEffect: we, useMemo: we, useReducer: we, useRef: we, useState: we, useDebugValue: we, useDeferredValue: we, useTransition: we, useMutableSource: we, useSyncExternalStore: we, useId: we, unstable_isNewReconciler: !1 }, Wg = { readContext: Ze, useCallback: function(e, t) {
  return pt().memoizedState = [e, t === void 0 ? null : t], e;
}, useContext: Ze, useEffect: lu, useImperativeHandle: function(e, t, n) {
  return n = n != null ? n.concat([e]) : null, so(
    4194308,
    4,
    sp.bind(null, t, e),
    n
  );
}, useLayoutEffect: function(e, t) {
  return so(4194308, 4, e, t);
}, useInsertionEffect: function(e, t) {
  return so(4, 2, e, t);
}, useMemo: function(e, t) {
  var n = pt();
  return t = t === void 0 ? null : t, e = e(), n.memoizedState = [e, t], e;
}, useReducer: function(e, t, n) {
  var r = pt();
  return t = n !== void 0 ? n(t) : t, r.memoizedState = r.baseState = t, e = { pending: null, interleaved: null, lanes: 0, dispatch: null, lastRenderedReducer: e, lastRenderedState: t }, r.queue = e, e = e.dispatch = Og.bind(null, se, e), [r.memoizedState, e];
}, useRef: function(e) {
  var t = pt();
  return e = { current: e }, t.memoizedState = e;
}, useState: su, useDebugValue: Wa, useDeferredValue: function(e) {
  return pt().memoizedState = e;
}, useTransition: function() {
  var e = su(!1), t = e[0];
  return e = Dg.bind(null, e[1]), pt().memoizedState = e, [t, e];
}, useMutableSource: function() {
}, useSyncExternalStore: function(e, t, n) {
  var r = se, i = pt();
  if (re) {
    if (n === void 0) throw Error(R(407));
    n = n();
  } else {
    if (n = t(), ge === null) throw Error(R(349));
    wn & 30 || Xf(r, t, n);
  }
  i.memoizedState = n;
  var o = { value: n, getSnapshot: t };
  return i.queue = o, lu(ep.bind(
    null,
    r,
    o,
    e
  ), [e]), r.flags |= 2048, ci(9, Jf.bind(null, r, o, n, t), void 0, null), n;
}, useId: function() {
  var e = pt(), t = ge.identifierPrefix;
  if (re) {
    var n = Ct, r = St;
    n = (r & ~(1 << 32 - it(r) - 1)).toString(32) + n, t = ":" + t + "R" + n, n = li++, 0 < n && (t += "H" + n.toString(32)), t += ":";
  } else n = Ag++, t = ":" + t + "r" + n.toString(32) + ":";
  return e.memoizedState = t;
}, unstable_isNewReconciler: !1 }, Bg = {
  readContext: Ze,
  useCallback: ap,
  useContext: Ze,
  useEffect: Fa,
  useImperativeHandle: lp,
  useInsertionEffect: ip,
  useLayoutEffect: op,
  useMemo: cp,
  useReducer: Ds,
  useRef: rp,
  useState: function() {
    return Ds(ai);
  },
  useDebugValue: Wa,
  useDeferredValue: function(e) {
    var t = Xe();
    return up(t, pe.memoizedState, e);
  },
  useTransition: function() {
    var e = Ds(ai)[0], t = Xe().memoizedState;
    return [e, t];
  },
  useMutableSource: Gf,
  useSyncExternalStore: Zf,
  useId: dp,
  unstable_isNewReconciler: !1
}, Hg = { readContext: Ze, useCallback: ap, useContext: Ze, useEffect: Fa, useImperativeHandle: lp, useInsertionEffect: ip, useLayoutEffect: op, useMemo: cp, useReducer: Os, useRef: rp, useState: function() {
  return Os(ai);
}, useDebugValue: Wa, useDeferredValue: function(e) {
  var t = Xe();
  return pe === null ? t.memoizedState = e : up(t, pe.memoizedState, e);
}, useTransition: function() {
  var e = Os(ai)[0], t = Xe().memoizedState;
  return [e, t];
}, useMutableSource: Gf, useSyncExternalStore: Zf, useId: dp, unstable_isNewReconciler: !1 };
function tt(e, t) {
  if (e && e.defaultProps) {
    t = le({}, t), e = e.defaultProps;
    for (var n in e) t[n] === void 0 && (t[n] = e[n]);
    return t;
  }
  return t;
}
function Al(e, t, n, r) {
  t = e.memoizedState, n = n(r, t), n = n == null ? t : le({}, t, n), e.memoizedState = n, e.lanes === 0 && (e.updateQueue.baseState = n);
}
var es = { isMounted: function(e) {
  return (e = e._reactInternals) ? jn(e) === e : !1;
}, enqueueSetState: function(e, t, n) {
  e = e._reactInternals;
  var r = ze(), i = Kt(e), o = Et(r, i);
  o.payload = t, n != null && (o.callback = n), t = Ut(e, o, i), t !== null && (ot(t, e, i, r), io(t, e, i));
}, enqueueReplaceState: function(e, t, n) {
  e = e._reactInternals;
  var r = ze(), i = Kt(e), o = Et(r, i);
  o.tag = 1, o.payload = t, n != null && (o.callback = n), t = Ut(e, o, i), t !== null && (ot(t, e, i, r), io(t, e, i));
}, enqueueForceUpdate: function(e, t) {
  e = e._reactInternals;
  var n = ze(), r = Kt(e), i = Et(n, r);
  i.tag = 2, t != null && (i.callback = t), t = Ut(e, i, r), t !== null && (ot(t, e, r, n), io(t, e, r));
} };
function au(e, t, n, r, i, o, s) {
  return e = e.stateNode, typeof e.shouldComponentUpdate == "function" ? e.shouldComponentUpdate(r, o, s) : t.prototype && t.prototype.isPureReactComponent ? !ti(n, r) || !ti(i, o) : !0;
}
function mp(e, t, n) {
  var r = !1, i = Gt, o = t.contextType;
  return typeof o == "object" && o !== null ? o = Ze(o) : (i = Re(t) ? xn : Ce.current, r = t.contextTypes, o = (r = r != null) ? rr(e, i) : Gt), t = new t(n, o), e.memoizedState = t.state !== null && t.state !== void 0 ? t.state : null, t.updater = es, e.stateNode = t, t._reactInternals = e, r && (e = e.stateNode, e.__reactInternalMemoizedUnmaskedChildContext = i, e.__reactInternalMemoizedMaskedChildContext = o), t;
}
function cu(e, t, n, r) {
  e = t.state, typeof t.componentWillReceiveProps == "function" && t.componentWillReceiveProps(n, r), typeof t.UNSAFE_componentWillReceiveProps == "function" && t.UNSAFE_componentWillReceiveProps(n, r), t.state !== e && es.enqueueReplaceState(t, t.state, null);
}
function Dl(e, t, n, r) {
  var i = e.stateNode;
  i.props = n, i.state = e.memoizedState, i.refs = {}, $a(e);
  var o = t.contextType;
  typeof o == "object" && o !== null ? i.context = Ze(o) : (o = Re(t) ? xn : Ce.current, i.context = rr(e, o)), i.state = e.memoizedState, o = t.getDerivedStateFromProps, typeof o == "function" && (Al(e, t, o, n), i.state = e.memoizedState), typeof t.getDerivedStateFromProps == "function" || typeof i.getSnapshotBeforeUpdate == "function" || typeof i.UNSAFE_componentWillMount != "function" && typeof i.componentWillMount != "function" || (t = i.state, typeof i.componentWillMount == "function" && i.componentWillMount(), typeof i.UNSAFE_componentWillMount == "function" && i.UNSAFE_componentWillMount(), t !== i.state && es.enqueueReplaceState(i, i.state, null), Mo(e, n, i, r), i.state = e.memoizedState), typeof i.componentDidMount == "function" && (e.flags |= 4194308);
}
function lr(e, t) {
  try {
    var n = "", r = t;
    do
      n += vm(r), r = r.return;
    while (r);
    var i = n;
  } catch (o) {
    i = `
Error generating stack: ` + o.message + `
` + o.stack;
  }
  return { value: e, source: t, stack: i, digest: null };
}
function Fs(e, t, n) {
  return { value: e, source: null, stack: n ?? null, digest: t ?? null };
}
function Ol(e, t) {
  try {
    console.error(t.value);
  } catch (n) {
    setTimeout(function() {
      throw n;
    });
  }
}
var Ug = typeof WeakMap == "function" ? WeakMap : Map;
function gp(e, t, n) {
  n = Et(-1, n), n.tag = 3, n.payload = { element: null };
  var r = t.value;
  return n.callback = function() {
    Ro || (Ro = !0, ql = r), Ol(e, t);
  }, n;
}
function vp(e, t, n) {
  n = Et(-1, n), n.tag = 3;
  var r = e.type.getDerivedStateFromError;
  if (typeof r == "function") {
    var i = t.value;
    n.payload = function() {
      return r(i);
    }, n.callback = function() {
      Ol(e, t);
    };
  }
  var o = e.stateNode;
  return o !== null && typeof o.componentDidCatch == "function" && (n.callback = function() {
    Ol(e, t), typeof r != "function" && (Vt === null ? Vt = /* @__PURE__ */ new Set([this]) : Vt.add(this));
    var s = t.stack;
    this.componentDidCatch(t.value, { componentStack: s !== null ? s : "" });
  }), n;
}
function uu(e, t, n) {
  var r = e.pingCache;
  if (r === null) {
    r = e.pingCache = new Ug();
    var i = /* @__PURE__ */ new Set();
    r.set(t, i);
  } else i = r.get(t), i === void 0 && (i = /* @__PURE__ */ new Set(), r.set(t, i));
  i.has(n) || (i.add(n), e = iv.bind(null, e, t, n), t.then(e, e));
}
function du(e) {
  do {
    var t;
    if ((t = e.tag === 13) && (t = e.memoizedState, t = t !== null ? t.dehydrated !== null : !0), t) return e;
    e = e.return;
  } while (e !== null);
  return null;
}
function fu(e, t, n, r, i) {
  return e.mode & 1 ? (e.flags |= 65536, e.lanes = i, e) : (e === t ? e.flags |= 65536 : (e.flags |= 128, n.flags |= 131072, n.flags &= -52805, n.tag === 1 && (n.alternate === null ? n.tag = 17 : (t = Et(-1, 1), t.tag = 2, Ut(n, t, 1))), n.lanes |= 1), e);
}
var Vg = Tt.ReactCurrentOwner, Pe = !1;
function Ee(e, t, n, r) {
  t.child = e === null ? Kf(t, null, n, r) : or(t, e.child, n, r);
}
function pu(e, t, n, r, i) {
  n = n.render;
  var o = t.ref;
  return Xn(t, i), r = Da(e, t, n, r, o, i), n = Oa(), e !== null && !Pe ? (t.updateQueue = e.updateQueue, t.flags &= -2053, e.lanes &= ~i, Mt(e, t, i)) : (re && n && za(t), t.flags |= 1, Ee(e, t, r, i), t.child);
}
function hu(e, t, n, r, i) {
  if (e === null) {
    var o = n.type;
    return typeof o == "function" && !qa(o) && o.defaultProps === void 0 && n.compare === null && n.defaultProps === void 0 ? (t.tag = 15, t.type = o, yp(e, t, o, r, i)) : (e = uo(n.type, null, r, t, t.mode, i), e.ref = t.ref, e.return = t, t.child = e);
  }
  if (o = e.child, !(e.lanes & i)) {
    var s = o.memoizedProps;
    if (n = n.compare, n = n !== null ? n : ti, n(s, r) && e.ref === t.ref) return Mt(e, t, i);
  }
  return t.flags |= 1, e = Qt(o, r), e.ref = t.ref, e.return = t, t.child = e;
}
function yp(e, t, n, r, i) {
  if (e !== null) {
    var o = e.memoizedProps;
    if (ti(o, r) && e.ref === t.ref) if (Pe = !1, t.pendingProps = r = o, (e.lanes & i) !== 0) e.flags & 131072 && (Pe = !0);
    else return t.lanes = e.lanes, Mt(e, t, i);
  }
  return Fl(e, t, n, r, i);
}
function xp(e, t, n) {
  var r = t.pendingProps, i = r.children, o = e !== null ? e.memoizedState : null;
  if (r.mode === "hidden") if (!(t.mode & 1)) t.memoizedState = { baseLanes: 0, cachePool: null, transitions: null }, J(Vn, Oe), Oe |= n;
  else {
    if (!(n & 1073741824)) return e = o !== null ? o.baseLanes | n : n, t.lanes = t.childLanes = 1073741824, t.memoizedState = { baseLanes: e, cachePool: null, transitions: null }, t.updateQueue = null, J(Vn, Oe), Oe |= e, null;
    t.memoizedState = { baseLanes: 0, cachePool: null, transitions: null }, r = o !== null ? o.baseLanes : n, J(Vn, Oe), Oe |= r;
  }
  else o !== null ? (r = o.baseLanes | n, t.memoizedState = null) : r = n, J(Vn, Oe), Oe |= r;
  return Ee(e, t, i, n), t.child;
}
function bp(e, t) {
  var n = t.ref;
  (e === null && n !== null || e !== null && e.ref !== n) && (t.flags |= 512, t.flags |= 2097152);
}
function Fl(e, t, n, r, i) {
  var o = Re(n) ? xn : Ce.current;
  return o = rr(t, o), Xn(t, i), n = Da(e, t, n, r, o, i), r = Oa(), e !== null && !Pe ? (t.updateQueue = e.updateQueue, t.flags &= -2053, e.lanes &= ~i, Mt(e, t, i)) : (re && r && za(t), t.flags |= 1, Ee(e, t, n, i), t.child);
}
function mu(e, t, n, r, i) {
  if (Re(n)) {
    var o = !0;
    Co(t);
  } else o = !1;
  if (Xn(t, i), t.stateNode === null) lo(e, t), mp(t, n, r), Dl(t, n, r, i), r = !0;
  else if (e === null) {
    var s = t.stateNode, l = t.memoizedProps;
    s.props = l;
    var a = s.context, c = n.contextType;
    typeof c == "object" && c !== null ? c = Ze(c) : (c = Re(n) ? xn : Ce.current, c = rr(t, c));
    var f = n.getDerivedStateFromProps, p = typeof f == "function" || typeof s.getSnapshotBeforeUpdate == "function";
    p || typeof s.UNSAFE_componentWillReceiveProps != "function" && typeof s.componentWillReceiveProps != "function" || (l !== r || a !== c) && cu(t, s, r, c), _t = !1;
    var m = t.memoizedState;
    s.state = m, Mo(t, r, s, i), a = t.memoizedState, l !== r || m !== a || $e.current || _t ? (typeof f == "function" && (Al(t, n, f, r), a = t.memoizedState), (l = _t || au(t, n, l, r, m, a, c)) ? (p || typeof s.UNSAFE_componentWillMount != "function" && typeof s.componentWillMount != "function" || (typeof s.componentWillMount == "function" && s.componentWillMount(), typeof s.UNSAFE_componentWillMount == "function" && s.UNSAFE_componentWillMount()), typeof s.componentDidMount == "function" && (t.flags |= 4194308)) : (typeof s.componentDidMount == "function" && (t.flags |= 4194308), t.memoizedProps = r, t.memoizedState = a), s.props = r, s.state = a, s.context = c, r = l) : (typeof s.componentDidMount == "function" && (t.flags |= 4194308), r = !1);
  } else {
    s = t.stateNode, Yf(e, t), l = t.memoizedProps, c = t.type === t.elementType ? l : tt(t.type, l), s.props = c, p = t.pendingProps, m = s.context, a = n.contextType, typeof a == "object" && a !== null ? a = Ze(a) : (a = Re(n) ? xn : Ce.current, a = rr(t, a));
    var y = n.getDerivedStateFromProps;
    (f = typeof y == "function" || typeof s.getSnapshotBeforeUpdate == "function") || typeof s.UNSAFE_componentWillReceiveProps != "function" && typeof s.componentWillReceiveProps != "function" || (l !== p || m !== a) && cu(t, s, r, a), _t = !1, m = t.memoizedState, s.state = m, Mo(t, r, s, i);
    var C = t.memoizedState;
    l !== p || m !== C || $e.current || _t ? (typeof y == "function" && (Al(t, n, y, r), C = t.memoizedState), (c = _t || au(t, n, c, r, m, C, a) || !1) ? (f || typeof s.UNSAFE_componentWillUpdate != "function" && typeof s.componentWillUpdate != "function" || (typeof s.componentWillUpdate == "function" && s.componentWillUpdate(r, C, a), typeof s.UNSAFE_componentWillUpdate == "function" && s.UNSAFE_componentWillUpdate(r, C, a)), typeof s.componentDidUpdate == "function" && (t.flags |= 4), typeof s.getSnapshotBeforeUpdate == "function" && (t.flags |= 1024)) : (typeof s.componentDidUpdate != "function" || l === e.memoizedProps && m === e.memoizedState || (t.flags |= 4), typeof s.getSnapshotBeforeUpdate != "function" || l === e.memoizedProps && m === e.memoizedState || (t.flags |= 1024), t.memoizedProps = r, t.memoizedState = C), s.props = r, s.state = C, s.context = a, r = c) : (typeof s.componentDidUpdate != "function" || l === e.memoizedProps && m === e.memoizedState || (t.flags |= 4), typeof s.getSnapshotBeforeUpdate != "function" || l === e.memoizedProps && m === e.memoizedState || (t.flags |= 1024), r = !1);
  }
  return Wl(e, t, n, r, o, i);
}
function Wl(e, t, n, r, i, o) {
  bp(e, t);
  var s = (t.flags & 128) !== 0;
  if (!r && !s) return i && eu(t, n, !1), Mt(e, t, o);
  r = t.stateNode, Vg.current = t;
  var l = s && typeof n.getDerivedStateFromError != "function" ? null : r.render();
  return t.flags |= 1, e !== null && s ? (t.child = or(t, e.child, null, o), t.child = or(t, null, l, o)) : Ee(e, t, l, o), t.memoizedState = r.state, i && eu(t, n, !0), t.child;
}
function wp(e) {
  var t = e.stateNode;
  t.pendingContext ? Jc(e, t.pendingContext, t.pendingContext !== t.context) : t.context && Jc(e, t.context, !1), Ra(e, t.containerInfo);
}
function gu(e, t, n, r, i) {
  return ir(), Na(i), t.flags |= 256, Ee(e, t, n, r), t.child;
}
var Bl = { dehydrated: null, treeContext: null, retryLane: 0 };
function Hl(e) {
  return { baseLanes: e, cachePool: null, transitions: null };
}
function kp(e, t, n) {
  var r = t.pendingProps, i = oe.current, o = !1, s = (t.flags & 128) !== 0, l;
  if ((l = s) || (l = e !== null && e.memoizedState === null ? !1 : (i & 2) !== 0), l ? (o = !0, t.flags &= -129) : (e === null || e.memoizedState !== null) && (i |= 1), J(oe, i & 1), e === null)
    return _l(t), e = t.memoizedState, e !== null && (e = e.dehydrated, e !== null) ? (t.mode & 1 ? e.data === "$!" ? t.lanes = 8 : t.lanes = 1073741824 : t.lanes = 1, null) : (s = r.children, e = r.fallback, o ? (r = t.mode, o = t.child, s = { mode: "hidden", children: s }, !(r & 1) && o !== null ? (o.childLanes = 0, o.pendingProps = s) : o = rs(s, r, 0, null), e = yn(e, r, n, null), o.return = t, e.return = t, o.sibling = e, t.child = o, t.child.memoizedState = Hl(n), t.memoizedState = Bl, e) : Ba(t, s));
  if (i = e.memoizedState, i !== null && (l = i.dehydrated, l !== null)) return Kg(e, t, s, r, l, i, n);
  if (o) {
    o = r.fallback, s = t.mode, i = e.child, l = i.sibling;
    var a = { mode: "hidden", children: r.children };
    return !(s & 1) && t.child !== i ? (r = t.child, r.childLanes = 0, r.pendingProps = a, t.deletions = null) : (r = Qt(i, a), r.subtreeFlags = i.subtreeFlags & 14680064), l !== null ? o = Qt(l, o) : (o = yn(o, s, n, null), o.flags |= 2), o.return = t, r.return = t, r.sibling = o, t.child = r, r = o, o = t.child, s = e.child.memoizedState, s = s === null ? Hl(n) : { baseLanes: s.baseLanes | n, cachePool: null, transitions: s.transitions }, o.memoizedState = s, o.childLanes = e.childLanes & ~n, t.memoizedState = Bl, r;
  }
  return o = e.child, e = o.sibling, r = Qt(o, { mode: "visible", children: r.children }), !(t.mode & 1) && (r.lanes = n), r.return = t, r.sibling = null, e !== null && (n = t.deletions, n === null ? (t.deletions = [e], t.flags |= 16) : n.push(e)), t.child = r, t.memoizedState = null, r;
}
function Ba(e, t) {
  return t = rs({ mode: "visible", children: t }, e.mode, 0, null), t.return = e, e.child = t;
}
function Oi(e, t, n, r) {
  return r !== null && Na(r), or(t, e.child, null, n), e = Ba(t, t.pendingProps.children), e.flags |= 2, t.memoizedState = null, e;
}
function Kg(e, t, n, r, i, o, s) {
  if (n)
    return t.flags & 256 ? (t.flags &= -257, r = Fs(Error(R(422))), Oi(e, t, s, r)) : t.memoizedState !== null ? (t.child = e.child, t.flags |= 128, null) : (o = r.fallback, i = t.mode, r = rs({ mode: "visible", children: r.children }, i, 0, null), o = yn(o, i, s, null), o.flags |= 2, r.return = t, o.return = t, r.sibling = o, t.child = r, t.mode & 1 && or(t, e.child, null, s), t.child.memoizedState = Hl(s), t.memoizedState = Bl, o);
  if (!(t.mode & 1)) return Oi(e, t, s, null);
  if (i.data === "$!") {
    if (r = i.nextSibling && i.nextSibling.dataset, r) var l = r.dgst;
    return r = l, o = Error(R(419)), r = Fs(o, r, void 0), Oi(e, t, s, r);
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
    return Ya(), r = Fs(Error(R(421))), Oi(e, t, s, r);
  }
  return i.data === "$?" ? (t.flags |= 128, t.child = e.child, t = ov.bind(null, e), i._reactRetry = t, null) : (e = o.treeContext, We = Ht(i.nextSibling), Be = t, re = !0, rt = null, e !== null && (Qe[Ye++] = St, Qe[Ye++] = Ct, Qe[Ye++] = bn, St = e.id, Ct = e.overflow, bn = t), t = Ba(t, r.children), t.flags |= 4096, t);
}
function vu(e, t, n) {
  e.lanes |= t;
  var r = e.alternate;
  r !== null && (r.lanes |= t), Il(e.return, t, n);
}
function Ws(e, t, n, r, i) {
  var o = e.memoizedState;
  o === null ? e.memoizedState = { isBackwards: t, rendering: null, renderingStartTime: 0, last: r, tail: n, tailMode: i } : (o.isBackwards = t, o.rendering = null, o.renderingStartTime = 0, o.last = r, o.tail = n, o.tailMode = i);
}
function Sp(e, t, n) {
  var r = t.pendingProps, i = r.revealOrder, o = r.tail;
  if (Ee(e, t, r.children, n), r = oe.current, r & 2) r = r & 1 | 2, t.flags |= 128;
  else {
    if (e !== null && e.flags & 128) e: for (e = t.child; e !== null; ) {
      if (e.tag === 13) e.memoizedState !== null && vu(e, n, t);
      else if (e.tag === 19) vu(e, n, t);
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
      n = i, n === null ? (i = t.child, t.child = null) : (i = n.sibling, n.sibling = null), Ws(t, !1, i, n, o);
      break;
    case "backwards":
      for (n = null, i = t.child, t.child = null; i !== null; ) {
        if (e = i.alternate, e !== null && To(e) === null) {
          t.child = i;
          break;
        }
        e = i.sibling, i.sibling = n, n = i, i = e;
      }
      Ws(t, !0, n, null, o);
      break;
    case "together":
      Ws(t, !1, null, null, void 0);
      break;
    default:
      t.memoizedState = null;
  }
  return t.child;
}
function lo(e, t) {
  !(t.mode & 1) && e !== null && (e.alternate = null, t.alternate = null, t.flags |= 2);
}
function Mt(e, t, n) {
  if (e !== null && (t.dependencies = e.dependencies), kn |= t.lanes, !(n & t.childLanes)) return null;
  if (e !== null && t.child !== e.child) throw Error(R(153));
  if (t.child !== null) {
    for (e = t.child, n = Qt(e, e.pendingProps), t.child = n, n.return = t; e.sibling !== null; ) e = e.sibling, n = n.sibling = Qt(e, e.pendingProps), n.return = t;
    n.sibling = null;
  }
  return t.child;
}
function Qg(e, t, n) {
  switch (t.tag) {
    case 3:
      wp(t), ir();
      break;
    case 5:
      qf(t);
      break;
    case 1:
      Re(t.type) && Co(t);
      break;
    case 4:
      Ra(t, t.stateNode.containerInfo);
      break;
    case 10:
      var r = t.type._context, i = t.memoizedProps.value;
      J(jo, r._currentValue), r._currentValue = i;
      break;
    case 13:
      if (r = t.memoizedState, r !== null)
        return r.dehydrated !== null ? (J(oe, oe.current & 1), t.flags |= 128, null) : n & t.child.childLanes ? kp(e, t, n) : (J(oe, oe.current & 1), e = Mt(e, t, n), e !== null ? e.sibling : null);
      J(oe, oe.current & 1);
      break;
    case 19:
      if (r = (n & t.childLanes) !== 0, e.flags & 128) {
        if (r) return Sp(e, t, n);
        t.flags |= 128;
      }
      if (i = t.memoizedState, i !== null && (i.rendering = null, i.tail = null, i.lastEffect = null), J(oe, oe.current), r) break;
      return null;
    case 22:
    case 23:
      return t.lanes = 0, xp(e, t, n);
  }
  return Mt(e, t, n);
}
var Cp, Ul, Ep, zp;
Cp = function(e, t) {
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
Ul = function() {
};
Ep = function(e, t, n, r) {
  var i = e.memoizedProps;
  if (i !== r) {
    e = t.stateNode, gn(gt.current);
    var o = null;
    switch (n) {
      case "input":
        i = fl(e, i), r = fl(e, r), o = [];
        break;
      case "select":
        i = le({}, i, { value: void 0 }), r = le({}, r, { value: void 0 }), o = [];
        break;
      case "textarea":
        i = ml(e, i), r = ml(e, r), o = [];
        break;
      default:
        typeof i.onClick != "function" && typeof r.onClick == "function" && (e.onclick = ko);
    }
    vl(n, r);
    var s;
    n = null;
    for (c in i) if (!r.hasOwnProperty(c) && i.hasOwnProperty(c) && i[c] != null) if (c === "style") {
      var l = i[c];
      for (s in l) l.hasOwnProperty(s) && (n || (n = {}), n[s] = "");
    } else c !== "dangerouslySetInnerHTML" && c !== "children" && c !== "suppressContentEditableWarning" && c !== "suppressHydrationWarning" && c !== "autoFocus" && (Yr.hasOwnProperty(c) ? o || (o = []) : (o = o || []).push(c, null));
    for (c in r) {
      var a = r[c];
      if (l = i != null ? i[c] : void 0, r.hasOwnProperty(c) && a !== l && (a != null || l != null)) if (c === "style") if (l) {
        for (s in l) !l.hasOwnProperty(s) || a && a.hasOwnProperty(s) || (n || (n = {}), n[s] = "");
        for (s in a) a.hasOwnProperty(s) && l[s] !== a[s] && (n || (n = {}), n[s] = a[s]);
      } else n || (o || (o = []), o.push(
        c,
        n
      )), n = a;
      else c === "dangerouslySetInnerHTML" ? (a = a ? a.__html : void 0, l = l ? l.__html : void 0, a != null && l !== a && (o = o || []).push(c, a)) : c === "children" ? typeof a != "string" && typeof a != "number" || (o = o || []).push(c, "" + a) : c !== "suppressContentEditableWarning" && c !== "suppressHydrationWarning" && (Yr.hasOwnProperty(c) ? (a != null && c === "onScroll" && ee("scroll", e), o || l === a || (o = [])) : (o = o || []).push(c, a));
    }
    n && (o = o || []).push("style", n);
    var c = o;
    (t.updateQueue = c) && (t.flags |= 4);
  }
};
zp = function(e, t, n, r) {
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
function Yg(e, t, n) {
  var r = t.pendingProps;
  switch (ja(t), t.tag) {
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
      return r = t.stateNode, sr(), te($e), te(Ce), Ia(), r.pendingContext && (r.context = r.pendingContext, r.pendingContext = null), (e === null || e.child === null) && (Ai(t) ? t.flags |= 4 : e === null || e.memoizedState.isDehydrated && !(t.flags & 256) || (t.flags |= 1024, rt !== null && (Xl(rt), rt = null))), Ul(e, t), ke(t), null;
    case 5:
      _a(t);
      var i = gn(si.current);
      if (n = t.type, e !== null && t.stateNode != null) Ep(e, t, n, r, i), e.ref !== t.ref && (t.flags |= 512, t.flags |= 2097152);
      else {
        if (!r) {
          if (t.stateNode === null) throw Error(R(166));
          return ke(t), null;
        }
        if (e = gn(gt.current), Ai(t)) {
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
              zc(r, o), ee("invalid", r);
              break;
            case "select":
              r._wrapperState = { wasMultiple: !!o.multiple }, ee("invalid", r);
              break;
            case "textarea":
              Nc(r, o), ee("invalid", r);
          }
          vl(n, o), i = null;
          for (var s in o) if (o.hasOwnProperty(s)) {
            var l = o[s];
            s === "children" ? typeof l == "string" ? r.textContent !== l && (o.suppressHydrationWarning !== !0 && Ii(r.textContent, l, e), i = ["children", l]) : typeof l == "number" && r.textContent !== "" + l && (o.suppressHydrationWarning !== !0 && Ii(
              r.textContent,
              l,
              e
            ), i = ["children", "" + l]) : Yr.hasOwnProperty(s) && l != null && s === "onScroll" && ee("scroll", r);
          }
          switch (n) {
            case "input":
              Ni(r), jc(r, o, !0);
              break;
            case "textarea":
              Ni(r), Mc(r);
              break;
            case "select":
            case "option":
              break;
            default:
              typeof o.onClick == "function" && (r.onclick = ko);
          }
          r = i, t.updateQueue = r, r !== null && (t.flags |= 4);
        } else {
          s = i.nodeType === 9 ? i : i.ownerDocument, e === "http://www.w3.org/1999/xhtml" && (e = Jd(n)), e === "http://www.w3.org/1999/xhtml" ? n === "script" ? (e = s.createElement("div"), e.innerHTML = "<script><\/script>", e = e.removeChild(e.firstChild)) : typeof r.is == "string" ? e = s.createElement(n, { is: r.is }) : (e = s.createElement(n), n === "select" && (s = e, r.multiple ? s.multiple = !0 : r.size && (s.size = r.size))) : e = s.createElementNS(e, n), e[ht] = t, e[ii] = r, Cp(e, t, !1, !1), t.stateNode = e;
          e: {
            switch (s = yl(n, r), n) {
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
                zc(e, r), i = fl(e, r), ee("invalid", e);
                break;
              case "option":
                i = r;
                break;
              case "select":
                e._wrapperState = { wasMultiple: !!r.multiple }, i = le({}, r, { value: void 0 }), ee("invalid", e);
                break;
              case "textarea":
                Nc(e, r), i = ml(e, r), ee("invalid", e);
                break;
              default:
                i = r;
            }
            vl(n, i), l = i;
            for (o in l) if (l.hasOwnProperty(o)) {
              var a = l[o];
              o === "style" ? nf(e, a) : o === "dangerouslySetInnerHTML" ? (a = a ? a.__html : void 0, a != null && ef(e, a)) : o === "children" ? typeof a == "string" ? (n !== "textarea" || a !== "") && qr(e, a) : typeof a == "number" && qr(e, "" + a) : o !== "suppressContentEditableWarning" && o !== "suppressHydrationWarning" && o !== "autoFocus" && (Yr.hasOwnProperty(o) ? a != null && o === "onScroll" && ee("scroll", e) : a != null && fa(e, o, a, s));
            }
            switch (n) {
              case "input":
                Ni(e), jc(e, r, !1);
                break;
              case "textarea":
                Ni(e), Mc(e);
                break;
              case "option":
                r.value != null && e.setAttribute("value", "" + qt(r.value));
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
      if (e && t.stateNode != null) zp(e, t, e.memoizedProps, r);
      else {
        if (typeof r != "string" && t.stateNode === null) throw Error(R(166));
        if (n = gn(si.current), gn(gt.current), Ai(t)) {
          if (r = t.stateNode, n = t.memoizedProps, r[ht] = t, (o = r.nodeValue !== n) && (e = Be, e !== null)) switch (e.tag) {
            case 3:
              Ii(r.nodeValue, n, (e.mode & 1) !== 0);
              break;
            case 5:
              e.memoizedProps.suppressHydrationWarning !== !0 && Ii(r.nodeValue, n, (e.mode & 1) !== 0);
          }
          o && (t.flags |= 4);
        } else r = (n.nodeType === 9 ? n : n.ownerDocument).createTextNode(r), r[ht] = t, t.stateNode = r;
      }
      return ke(t), null;
    case 13:
      if (te(oe), r = t.memoizedState, e === null || e.memoizedState !== null && e.memoizedState.dehydrated !== null) {
        if (re && We !== null && t.mode & 1 && !(t.flags & 128)) Uf(), ir(), t.flags |= 98560, o = !1;
        else if (o = Ai(t), r !== null && r.dehydrated !== null) {
          if (e === null) {
            if (!o) throw Error(R(318));
            if (o = t.memoizedState, o = o !== null ? o.dehydrated : null, !o) throw Error(R(317));
            o[ht] = t;
          } else ir(), !(t.flags & 128) && (t.memoizedState = null), t.flags |= 4;
          ke(t), o = !1;
        } else rt !== null && (Xl(rt), rt = null), o = !0;
        if (!o) return t.flags & 65536 ? t : null;
      }
      return t.flags & 128 ? (t.lanes = n, t) : (r = r !== null, r !== (e !== null && e.memoizedState !== null) && r && (t.child.flags |= 8192, t.mode & 1 && (e === null || oe.current & 1 ? he === 0 && (he = 3) : Ya())), t.updateQueue !== null && (t.flags |= 4), ke(t), null);
    case 4:
      return sr(), Ul(e, t), e === null && ni(t.stateNode.containerInfo), ke(t), null;
    case 10:
      return La(t.type._context), ke(t), null;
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
        o.tail !== null && ue() > ar && (t.flags |= 128, r = !0, kr(o, !1), t.lanes = 4194304);
      }
      else {
        if (!r) if (e = To(s), e !== null) {
          if (t.flags |= 128, r = !0, n = e.updateQueue, n !== null && (t.updateQueue = n, t.flags |= 4), kr(o, !0), o.tail === null && o.tailMode === "hidden" && !s.alternate && !re) return ke(t), null;
        } else 2 * ue() - o.renderingStartTime > ar && n !== 1073741824 && (t.flags |= 128, r = !0, kr(o, !1), t.lanes = 4194304);
        o.isBackwards ? (s.sibling = t.child, t.child = s) : (n = o.last, n !== null ? n.sibling = s : t.child = s, o.last = s);
      }
      return o.tail !== null ? (t = o.tail, o.rendering = t, o.tail = t.sibling, o.renderingStartTime = ue(), t.sibling = null, n = oe.current, J(oe, r ? n & 1 | 2 : n & 1), t) : (ke(t), null);
    case 22:
    case 23:
      return Qa(), r = t.memoizedState !== null, e !== null && e.memoizedState !== null !== r && (t.flags |= 8192), r && t.mode & 1 ? Oe & 1073741824 && (ke(t), t.subtreeFlags & 6 && (t.flags |= 8192)) : ke(t), null;
    case 24:
      return null;
    case 25:
      return null;
  }
  throw Error(R(156, t.tag));
}
function qg(e, t) {
  switch (ja(t), t.tag) {
    case 1:
      return Re(t.type) && So(), e = t.flags, e & 65536 ? (t.flags = e & -65537 | 128, t) : null;
    case 3:
      return sr(), te($e), te(Ce), Ia(), e = t.flags, e & 65536 && !(e & 128) ? (t.flags = e & -65537 | 128, t) : null;
    case 5:
      return _a(t), null;
    case 13:
      if (te(oe), e = t.memoizedState, e !== null && e.dehydrated !== null) {
        if (t.alternate === null) throw Error(R(340));
        ir();
      }
      return e = t.flags, e & 65536 ? (t.flags = e & -65537 | 128, t) : null;
    case 19:
      return te(oe), null;
    case 4:
      return sr(), null;
    case 10:
      return La(t.type._context), null;
    case 22:
    case 23:
      return Qa(), null;
    case 24:
      return null;
    default:
      return null;
  }
}
var Fi = !1, Se = !1, Gg = typeof WeakSet == "function" ? WeakSet : Set, H = null;
function Un(e, t) {
  var n = e.ref;
  if (n !== null) if (typeof n == "function") try {
    n(null);
  } catch (r) {
    ae(e, t, r);
  }
  else n.current = null;
}
function Vl(e, t, n) {
  try {
    n();
  } catch (r) {
    ae(e, t, r);
  }
}
var yu = !1;
function Zg(e, t) {
  if (Nl = xo, e = Lf(), Ea(e)) {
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
        var s = 0, l = -1, a = -1, c = 0, f = 0, p = e, m = null;
        t: for (; ; ) {
          for (var y; p !== n || i !== 0 && p.nodeType !== 3 || (l = s + i), p !== o || r !== 0 && p.nodeType !== 3 || (a = s + r), p.nodeType === 3 && (s += p.nodeValue.length), (y = p.firstChild) !== null; )
            m = p, p = y;
          for (; ; ) {
            if (p === e) break t;
            if (m === n && ++c === i && (l = s), m === o && ++f === r && (a = s), (y = p.nextSibling) !== null) break;
            p = m, m = p.parentNode;
          }
          p = y;
        }
        n = l === -1 || a === -1 ? null : { start: l, end: a };
      } else n = null;
    }
    n = n || { start: 0, end: 0 };
  } else n = null;
  for (Ml = { focusedElem: e, selectionRange: n }, xo = !1, H = t; H !== null; ) if (t = H, e = t.child, (t.subtreeFlags & 1028) !== 0 && e !== null) e.return = t, H = e;
  else for (; H !== null; ) {
    t = H;
    try {
      var C = t.alternate;
      if (t.flags & 1024) switch (t.tag) {
        case 0:
        case 11:
        case 15:
          break;
        case 1:
          if (C !== null) {
            var z = C.memoizedProps, j = C.memoizedState, d = t.stateNode, h = d.getSnapshotBeforeUpdate(t.elementType === t.type ? z : tt(t.type, z), j);
            d.__reactInternalSnapshotBeforeUpdate = h;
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
          throw Error(R(163));
      }
    } catch (x) {
      ae(t, t.return, x);
    }
    if (e = t.sibling, e !== null) {
      e.return = t.return, H = e;
      break;
    }
    H = t.return;
  }
  return C = yu, yu = !1, C;
}
function Hr(e, t, n) {
  var r = t.updateQueue;
  if (r = r !== null ? r.lastEffect : null, r !== null) {
    var i = r = r.next;
    do {
      if ((i.tag & e) === e) {
        var o = i.destroy;
        i.destroy = void 0, o !== void 0 && Vl(t, n, o);
      }
      i = i.next;
    } while (i !== r);
  }
}
function ts(e, t) {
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
function Kl(e) {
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
function jp(e) {
  var t = e.alternate;
  t !== null && (e.alternate = null, jp(t)), e.child = null, e.deletions = null, e.sibling = null, e.tag === 5 && (t = e.stateNode, t !== null && (delete t[ht], delete t[ii], delete t[Pl], delete t[$g], delete t[Rg])), e.stateNode = null, e.return = null, e.dependencies = null, e.memoizedProps = null, e.memoizedState = null, e.pendingProps = null, e.stateNode = null, e.updateQueue = null;
}
function Np(e) {
  return e.tag === 5 || e.tag === 3 || e.tag === 4;
}
function xu(e) {
  e: for (; ; ) {
    for (; e.sibling === null; ) {
      if (e.return === null || Np(e.return)) return null;
      e = e.return;
    }
    for (e.sibling.return = e.return, e = e.sibling; e.tag !== 5 && e.tag !== 6 && e.tag !== 18; ) {
      if (e.flags & 2 || e.child === null || e.tag === 4) continue e;
      e.child.return = e, e = e.child;
    }
    if (!(e.flags & 2)) return e.stateNode;
  }
}
function Ql(e, t, n) {
  var r = e.tag;
  if (r === 5 || r === 6) e = e.stateNode, t ? n.nodeType === 8 ? n.parentNode.insertBefore(e, t) : n.insertBefore(e, t) : (n.nodeType === 8 ? (t = n.parentNode, t.insertBefore(e, n)) : (t = n, t.appendChild(e)), n = n._reactRootContainer, n != null || t.onclick !== null || (t.onclick = ko));
  else if (r !== 4 && (e = e.child, e !== null)) for (Ql(e, t, n), e = e.sibling; e !== null; ) Ql(e, t, n), e = e.sibling;
}
function Yl(e, t, n) {
  var r = e.tag;
  if (r === 5 || r === 6) e = e.stateNode, t ? n.insertBefore(e, t) : n.appendChild(e);
  else if (r !== 4 && (e = e.child, e !== null)) for (Yl(e, t, n), e = e.sibling; e !== null; ) Yl(e, t, n), e = e.sibling;
}
var ye = null, nt = !1;
function $t(e, t, n) {
  for (n = n.child; n !== null; ) Mp(e, t, n), n = n.sibling;
}
function Mp(e, t, n) {
  if (mt && typeof mt.onCommitFiberUnmount == "function") try {
    mt.onCommitFiberUnmount(Qo, n);
  } catch {
  }
  switch (n.tag) {
    case 5:
      Se || Un(n, t);
    case 6:
      var r = ye, i = nt;
      ye = null, $t(e, t, n), ye = r, nt = i, ye !== null && (nt ? (e = ye, n = n.stateNode, e.nodeType === 8 ? e.parentNode.removeChild(n) : e.removeChild(n)) : ye.removeChild(n.stateNode));
      break;
    case 18:
      ye !== null && (nt ? (e = ye, n = n.stateNode, e.nodeType === 8 ? Rs(e.parentNode, n) : e.nodeType === 1 && Rs(e, n), Jr(e)) : Rs(ye, n.stateNode));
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
          o = o.tag, s !== void 0 && (o & 2 || o & 4) && Vl(n, t, s), i = i.next;
        } while (i !== r);
      }
      $t(e, t, n);
      break;
    case 1:
      if (!Se && (Un(n, t), r = n.stateNode, typeof r.componentWillUnmount == "function")) try {
        r.props = n.memoizedProps, r.state = n.memoizedState, r.componentWillUnmount();
      } catch (l) {
        ae(n, t, l);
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
function bu(e) {
  var t = e.updateQueue;
  if (t !== null) {
    e.updateQueue = null;
    var n = e.stateNode;
    n === null && (n = e.stateNode = new Gg()), t.forEach(function(r) {
      var i = sv.bind(null, e, r);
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
      if (ye === null) throw Error(R(160));
      Mp(o, s, i), ye = null, nt = !1;
      var a = i.alternate;
      a !== null && (a.return = null), i.return = null;
    } catch (c) {
      ae(i, t, c);
    }
  }
  if (t.subtreeFlags & 12854) for (t = t.child; t !== null; ) Tp(t, e), t = t.sibling;
}
function Tp(e, t) {
  var n = e.alternate, r = e.flags;
  switch (e.tag) {
    case 0:
    case 11:
    case 14:
    case 15:
      if (et(t, e), ct(e), r & 4) {
        try {
          Hr(3, e, e.return), ts(3, e);
        } catch (z) {
          ae(e, e.return, z);
        }
        try {
          Hr(5, e, e.return);
        } catch (z) {
          ae(e, e.return, z);
        }
      }
      break;
    case 1:
      et(t, e), ct(e), r & 512 && n !== null && Un(n, n.return);
      break;
    case 5:
      if (et(t, e), ct(e), r & 512 && n !== null && Un(n, n.return), e.flags & 32) {
        var i = e.stateNode;
        try {
          qr(i, "");
        } catch (z) {
          ae(e, e.return, z);
        }
      }
      if (r & 4 && (i = e.stateNode, i != null)) {
        var o = e.memoizedProps, s = n !== null ? n.memoizedProps : o, l = e.type, a = e.updateQueue;
        if (e.updateQueue = null, a !== null) try {
          l === "input" && o.type === "radio" && o.name != null && Zd(i, o), yl(l, s);
          var c = yl(l, o);
          for (s = 0; s < a.length; s += 2) {
            var f = a[s], p = a[s + 1];
            f === "style" ? nf(i, p) : f === "dangerouslySetInnerHTML" ? ef(i, p) : f === "children" ? qr(i, p) : fa(i, f, p, c);
          }
          switch (l) {
            case "input":
              pl(i, o);
              break;
            case "textarea":
              Xd(i, o);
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
        } catch (z) {
          ae(e, e.return, z);
        }
      }
      break;
    case 6:
      if (et(t, e), ct(e), r & 4) {
        if (e.stateNode === null) throw Error(R(162));
        i = e.stateNode, o = e.memoizedProps;
        try {
          i.nodeValue = o;
        } catch (z) {
          ae(e, e.return, z);
        }
      }
      break;
    case 3:
      if (et(t, e), ct(e), r & 4 && n !== null && n.memoizedState.isDehydrated) try {
        Jr(t.containerInfo);
      } catch (z) {
        ae(e, e.return, z);
      }
      break;
    case 4:
      et(t, e), ct(e);
      break;
    case 13:
      et(t, e), ct(e), i = e.child, i.flags & 8192 && (o = i.memoizedState !== null, i.stateNode.isHidden = o, !o || i.alternate !== null && i.alternate.memoizedState !== null || (Va = ue())), r & 4 && bu(e);
      break;
    case 22:
      if (f = n !== null && n.memoizedState !== null, e.mode & 1 ? (Se = (c = Se) || f, et(t, e), Se = c) : et(t, e), ct(e), r & 8192) {
        if (c = e.memoizedState !== null, (e.stateNode.isHidden = c) && !f && e.mode & 1) for (H = e, f = e.child; f !== null; ) {
          for (p = H = f; H !== null; ) {
            switch (m = H, y = m.child, m.tag) {
              case 0:
              case 11:
              case 14:
              case 15:
                Hr(4, m, m.return);
                break;
              case 1:
                Un(m, m.return);
                var C = m.stateNode;
                if (typeof C.componentWillUnmount == "function") {
                  r = m, n = m.return;
                  try {
                    t = r, C.props = t.memoizedProps, C.state = t.memoizedState, C.componentWillUnmount();
                  } catch (z) {
                    ae(r, n, z);
                  }
                }
                break;
              case 5:
                Un(m, m.return);
                break;
              case 22:
                if (m.memoizedState !== null) {
                  ku(p);
                  continue;
                }
            }
            y !== null ? (y.return = m, H = y) : ku(p);
          }
          f = f.sibling;
        }
        e: for (f = null, p = e; ; ) {
          if (p.tag === 5) {
            if (f === null) {
              f = p;
              try {
                i = p.stateNode, c ? (o = i.style, typeof o.setProperty == "function" ? o.setProperty("display", "none", "important") : o.display = "none") : (l = p.stateNode, a = p.memoizedProps.style, s = a != null && a.hasOwnProperty("display") ? a.display : null, l.style.display = tf("display", s));
              } catch (z) {
                ae(e, e.return, z);
              }
            }
          } else if (p.tag === 6) {
            if (f === null) try {
              p.stateNode.nodeValue = c ? "" : p.memoizedProps;
            } catch (z) {
              ae(e, e.return, z);
            }
          } else if ((p.tag !== 22 && p.tag !== 23 || p.memoizedState === null || p === e) && p.child !== null) {
            p.child.return = p, p = p.child;
            continue;
          }
          if (p === e) break e;
          for (; p.sibling === null; ) {
            if (p.return === null || p.return === e) break e;
            f === p && (f = null), p = p.return;
          }
          f === p && (f = null), p.sibling.return = p.return, p = p.sibling;
        }
      }
      break;
    case 19:
      et(t, e), ct(e), r & 4 && bu(e);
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
          if (Np(n)) {
            var r = n;
            break e;
          }
          n = n.return;
        }
        throw Error(R(160));
      }
      switch (r.tag) {
        case 5:
          var i = r.stateNode;
          r.flags & 32 && (qr(i, ""), r.flags &= -33);
          var o = xu(e);
          Yl(e, o, i);
          break;
        case 3:
        case 4:
          var s = r.stateNode.containerInfo, l = xu(e);
          Ql(e, l, s);
          break;
        default:
          throw Error(R(161));
      }
    } catch (a) {
      ae(e, e.return, a);
    }
    e.flags &= -3;
  }
  t & 4096 && (e.flags &= -4097);
}
function Xg(e, t, n) {
  H = e, Lp(e);
}
function Lp(e, t, n) {
  for (var r = (e.mode & 1) !== 0; H !== null; ) {
    var i = H, o = i.child;
    if (i.tag === 22 && r) {
      var s = i.memoizedState !== null || Fi;
      if (!s) {
        var l = i.alternate, a = l !== null && l.memoizedState !== null || Se;
        l = Fi;
        var c = Se;
        if (Fi = s, (Se = a) && !c) for (H = i; H !== null; ) s = H, a = s.child, s.tag === 22 && s.memoizedState !== null ? Su(i) : a !== null ? (a.return = s, H = a) : Su(i);
        for (; o !== null; ) H = o, Lp(o), o = o.sibling;
        H = i, Fi = l, Se = c;
      }
      wu(e);
    } else i.subtreeFlags & 8772 && o !== null ? (o.return = i, H = o) : wu(e);
  }
}
function wu(e) {
  for (; H !== null; ) {
    var t = H;
    if (t.flags & 8772) {
      var n = t.alternate;
      try {
        if (t.flags & 8772) switch (t.tag) {
          case 0:
          case 11:
          case 15:
            Se || ts(5, t);
            break;
          case 1:
            var r = t.stateNode;
            if (t.flags & 4 && !Se) if (n === null) r.componentDidMount();
            else {
              var i = t.elementType === t.type ? n.memoizedProps : tt(t.type, n.memoizedProps);
              r.componentDidUpdate(i, n.memoizedState, r.__reactInternalSnapshotBeforeUpdate);
            }
            var o = t.updateQueue;
            o !== null && ou(t, o, r);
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
              ou(t, s, n);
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
              var c = t.alternate;
              if (c !== null) {
                var f = c.memoizedState;
                if (f !== null) {
                  var p = f.dehydrated;
                  p !== null && Jr(p);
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
            throw Error(R(163));
        }
        Se || t.flags & 512 && Kl(t);
      } catch (m) {
        ae(t, t.return, m);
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
function ku(e) {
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
function Su(e) {
  for (; H !== null; ) {
    var t = H;
    try {
      switch (t.tag) {
        case 0:
        case 11:
        case 15:
          var n = t.return;
          try {
            ts(4, t);
          } catch (a) {
            ae(t, n, a);
          }
          break;
        case 1:
          var r = t.stateNode;
          if (typeof r.componentDidMount == "function") {
            var i = t.return;
            try {
              r.componentDidMount();
            } catch (a) {
              ae(t, i, a);
            }
          }
          var o = t.return;
          try {
            Kl(t);
          } catch (a) {
            ae(t, o, a);
          }
          break;
        case 5:
          var s = t.return;
          try {
            Kl(t);
          } catch (a) {
            ae(t, s, a);
          }
      }
    } catch (a) {
      ae(t, t.return, a);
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
var Jg = Math.ceil, $o = Tt.ReactCurrentDispatcher, Ha = Tt.ReactCurrentOwner, Ge = Tt.ReactCurrentBatchConfig, G = 0, ge = null, fe = null, xe = 0, Oe = 0, Vn = Jt(0), he = 0, ui = null, kn = 0, ns = 0, Ua = 0, Ur = null, Le = null, Va = 0, ar = 1 / 0, wt = null, Ro = !1, ql = null, Vt = null, Wi = !1, Ot = null, _o = 0, Vr = 0, Gl = null, ao = -1, co = 0;
function ze() {
  return G & 6 ? ue() : ao !== -1 ? ao : ao = ue();
}
function Kt(e) {
  return e.mode & 1 ? G & 2 && xe !== 0 ? xe & -xe : Ig.transition !== null ? (co === 0 && (co = mf()), co) : (e = X, e !== 0 || (e = window.event, e = e === void 0 ? 16 : kf(e.type)), e) : 1;
}
function ot(e, t, n, r) {
  if (50 < Vr) throw Vr = 0, Gl = null, Error(R(185));
  gi(e, n, r), (!(G & 2) || e !== ge) && (e === ge && (!(G & 2) && (ns |= n), he === 4 && At(e, xe)), _e(e, r), n === 1 && G === 0 && !(t.mode & 1) && (ar = ue() + 500, Xo && en()));
}
function _e(e, t) {
  var n = e.callbackNode;
  Im(e, t);
  var r = yo(e, e === ge ? xe : 0);
  if (r === 0) n !== null && Pc(n), e.callbackNode = null, e.callbackPriority = 0;
  else if (t = r & -r, e.callbackPriority !== t) {
    if (n != null && Pc(n), t === 1) e.tag === 0 ? _g(Cu.bind(null, e)) : Wf(Cu.bind(null, e)), Lg(function() {
      !(G & 6) && en();
    }), n = null;
    else {
      switch (gf(r)) {
        case 1:
          n = va;
          break;
        case 4:
          n = pf;
          break;
        case 16:
          n = vo;
          break;
        case 536870912:
          n = hf;
          break;
        default:
          n = vo;
      }
      n = Op(n, Pp.bind(null, e));
    }
    e.callbackPriority = t, e.callbackNode = n;
  }
}
function Pp(e, t) {
  if (ao = -1, co = 0, G & 6) throw Error(R(327));
  var n = e.callbackNode;
  if (Jn() && e.callbackNode !== n) return null;
  var r = yo(e, e === ge ? xe : 0);
  if (r === 0) return null;
  if (r & 30 || r & e.expiredLanes || t) t = Io(e, r);
  else {
    t = r;
    var i = G;
    G |= 2;
    var o = Rp();
    (ge !== e || xe !== t) && (wt = null, ar = ue() + 500, vn(e, t));
    do
      try {
        nv();
        break;
      } catch (l) {
        $p(e, l);
      }
    while (!0);
    Ta(), $o.current = o, G = i, fe !== null ? t = 0 : (ge = null, xe = 0, t = he);
  }
  if (t !== 0) {
    if (t === 2 && (i = Sl(e), i !== 0 && (r = i, t = Zl(e, i))), t === 1) throw n = ui, vn(e, 0), At(e, r), _e(e, ue()), n;
    if (t === 6) At(e, r);
    else {
      if (i = e.current.alternate, !(r & 30) && !ev(i) && (t = Io(e, r), t === 2 && (o = Sl(e), o !== 0 && (r = o, t = Zl(e, o))), t === 1)) throw n = ui, vn(e, 0), At(e, r), _e(e, ue()), n;
      switch (e.finishedWork = i, e.finishedLanes = r, t) {
        case 0:
        case 1:
          throw Error(R(345));
        case 2:
          dn(e, Le, wt);
          break;
        case 3:
          if (At(e, r), (r & 130023424) === r && (t = Va + 500 - ue(), 10 < t)) {
            if (yo(e, 0) !== 0) break;
            if (i = e.suspendedLanes, (i & r) !== r) {
              ze(), e.pingedLanes |= e.suspendedLanes & i;
              break;
            }
            e.timeoutHandle = Ll(dn.bind(null, e, Le, wt), t);
            break;
          }
          dn(e, Le, wt);
          break;
        case 4:
          if (At(e, r), (r & 4194240) === r) break;
          for (t = e.eventTimes, i = -1; 0 < r; ) {
            var s = 31 - it(r);
            o = 1 << s, s = t[s], s > i && (i = s), r &= ~o;
          }
          if (r = i, r = ue() - r, r = (120 > r ? 120 : 480 > r ? 480 : 1080 > r ? 1080 : 1920 > r ? 1920 : 3e3 > r ? 3e3 : 4320 > r ? 4320 : 1960 * Jg(r / 1960)) - r, 10 < r) {
            e.timeoutHandle = Ll(dn.bind(null, e, Le, wt), r);
            break;
          }
          dn(e, Le, wt);
          break;
        case 5:
          dn(e, Le, wt);
          break;
        default:
          throw Error(R(329));
      }
    }
  }
  return _e(e, ue()), e.callbackNode === n ? Pp.bind(null, e) : null;
}
function Zl(e, t) {
  var n = Ur;
  return e.current.memoizedState.isDehydrated && (vn(e, t).flags |= 256), e = Io(e, t), e !== 2 && (t = Le, Le = n, t !== null && Xl(t)), e;
}
function Xl(e) {
  Le === null ? Le = e : Le.push.apply(Le, e);
}
function ev(e) {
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
function At(e, t) {
  for (t &= ~Ua, t &= ~ns, e.suspendedLanes |= t, e.pingedLanes &= ~t, e = e.expirationTimes; 0 < t; ) {
    var n = 31 - it(t), r = 1 << n;
    e[n] = -1, t &= ~r;
  }
}
function Cu(e) {
  if (G & 6) throw Error(R(327));
  Jn();
  var t = yo(e, 0);
  if (!(t & 1)) return _e(e, ue()), null;
  var n = Io(e, t);
  if (e.tag !== 0 && n === 2) {
    var r = Sl(e);
    r !== 0 && (t = r, n = Zl(e, r));
  }
  if (n === 1) throw n = ui, vn(e, 0), At(e, t), _e(e, ue()), n;
  if (n === 6) throw Error(R(345));
  return e.finishedWork = e.current.alternate, e.finishedLanes = t, dn(e, Le, wt), _e(e, ue()), null;
}
function Ka(e, t) {
  var n = G;
  G |= 1;
  try {
    return e(t);
  } finally {
    G = n, G === 0 && (ar = ue() + 500, Xo && en());
  }
}
function Sn(e) {
  Ot !== null && Ot.tag === 0 && !(G & 6) && Jn();
  var t = G;
  G |= 1;
  var n = Ge.transition, r = X;
  try {
    if (Ge.transition = null, X = 1, e) return e();
  } finally {
    X = r, Ge.transition = n, G = t, !(G & 6) && en();
  }
}
function Qa() {
  Oe = Vn.current, te(Vn);
}
function vn(e, t) {
  e.finishedWork = null, e.finishedLanes = 0;
  var n = e.timeoutHandle;
  if (n !== -1 && (e.timeoutHandle = -1, Tg(n)), fe !== null) for (n = fe.return; n !== null; ) {
    var r = n;
    switch (ja(r), r.tag) {
      case 1:
        r = r.type.childContextTypes, r != null && So();
        break;
      case 3:
        sr(), te($e), te(Ce), Ia();
        break;
      case 5:
        _a(r);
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
        La(r.type._context);
        break;
      case 22:
      case 23:
        Qa();
    }
    n = n.return;
  }
  if (ge = e, fe = e = Qt(e.current, null), xe = Oe = t, he = 0, ui = null, Ua = ns = kn = 0, Le = Ur = null, mn !== null) {
    for (t = 0; t < mn.length; t++) if (n = mn[t], r = n.interleaved, r !== null) {
      n.interleaved = null;
      var i = r.next, o = n.pending;
      if (o !== null) {
        var s = o.next;
        o.next = i, r.next = s;
      }
      n.pending = r;
    }
    mn = null;
  }
  return e;
}
function $p(e, t) {
  do {
    var n = fe;
    try {
      if (Ta(), oo.current = Po, Lo) {
        for (var r = se.memoizedState; r !== null; ) {
          var i = r.queue;
          i !== null && (i.pending = null), r = r.next;
        }
        Lo = !1;
      }
      if (wn = 0, me = pe = se = null, Br = !1, li = 0, Ha.current = null, n === null || n.return === null) {
        he = 1, ui = t, fe = null;
        break;
      }
      e: {
        var o = e, s = n.return, l = n, a = t;
        if (t = xe, l.flags |= 32768, a !== null && typeof a == "object" && typeof a.then == "function") {
          var c = a, f = l, p = f.tag;
          if (!(f.mode & 1) && (p === 0 || p === 11 || p === 15)) {
            var m = f.alternate;
            m ? (f.updateQueue = m.updateQueue, f.memoizedState = m.memoizedState, f.lanes = m.lanes) : (f.updateQueue = null, f.memoizedState = null);
          }
          var y = du(s);
          if (y !== null) {
            y.flags &= -257, fu(y, s, l, o, t), y.mode & 1 && uu(o, c, t), t = y, a = c;
            var C = t.updateQueue;
            if (C === null) {
              var z = /* @__PURE__ */ new Set();
              z.add(a), t.updateQueue = z;
            } else C.add(a);
            break e;
          } else {
            if (!(t & 1)) {
              uu(o, c, t), Ya();
              break e;
            }
            a = Error(R(426));
          }
        } else if (re && l.mode & 1) {
          var j = du(s);
          if (j !== null) {
            !(j.flags & 65536) && (j.flags |= 256), fu(j, s, l, o, t), Na(lr(a, l));
            break e;
          }
        }
        o = a = lr(a, l), he !== 4 && (he = 2), Ur === null ? Ur = [o] : Ur.push(o), o = s;
        do {
          switch (o.tag) {
            case 3:
              o.flags |= 65536, t &= -t, o.lanes |= t;
              var d = gp(o, a, t);
              iu(o, d);
              break e;
            case 1:
              l = a;
              var h = o.type, v = o.stateNode;
              if (!(o.flags & 128) && (typeof h.getDerivedStateFromError == "function" || v !== null && typeof v.componentDidCatch == "function" && (Vt === null || !Vt.has(v)))) {
                o.flags |= 65536, t &= -t, o.lanes |= t;
                var x = vp(o, l, t);
                iu(o, x);
                break e;
              }
          }
          o = o.return;
        } while (o !== null);
      }
      Ip(n);
    } catch (E) {
      t = E, fe === n && n !== null && (fe = n = n.return);
      continue;
    }
    break;
  } while (!0);
}
function Rp() {
  var e = $o.current;
  return $o.current = Po, e === null ? Po : e;
}
function Ya() {
  (he === 0 || he === 3 || he === 2) && (he = 4), ge === null || !(kn & 268435455) && !(ns & 268435455) || At(ge, xe);
}
function Io(e, t) {
  var n = G;
  G |= 2;
  var r = Rp();
  (ge !== e || xe !== t) && (wt = null, vn(e, t));
  do
    try {
      tv();
      break;
    } catch (i) {
      $p(e, i);
    }
  while (!0);
  if (Ta(), G = n, $o.current = r, fe !== null) throw Error(R(261));
  return ge = null, xe = 0, he;
}
function tv() {
  for (; fe !== null; ) _p(fe);
}
function nv() {
  for (; fe !== null && !jm(); ) _p(fe);
}
function _p(e) {
  var t = Dp(e.alternate, e, Oe);
  e.memoizedProps = e.pendingProps, t === null ? Ip(e) : fe = t, Ha.current = null;
}
function Ip(e) {
  var t = e;
  do {
    var n = t.alternate;
    if (e = t.return, t.flags & 32768) {
      if (n = qg(n, t), n !== null) {
        n.flags &= 32767, fe = n;
        return;
      }
      if (e !== null) e.flags |= 32768, e.subtreeFlags = 0, e.deletions = null;
      else {
        he = 6, fe = null;
        return;
      }
    } else if (n = Yg(n, t, Oe), n !== null) {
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
  var r = X, i = Ge.transition;
  try {
    Ge.transition = null, X = 1, rv(e, t, n, r);
  } finally {
    Ge.transition = i, X = r;
  }
  return null;
}
function rv(e, t, n, r) {
  do
    Jn();
  while (Ot !== null);
  if (G & 6) throw Error(R(327));
  n = e.finishedWork;
  var i = e.finishedLanes;
  if (n === null) return null;
  if (e.finishedWork = null, e.finishedLanes = 0, n === e.current) throw Error(R(177));
  e.callbackNode = null, e.callbackPriority = 0;
  var o = n.lanes | n.childLanes;
  if (Am(e, o), e === ge && (fe = ge = null, xe = 0), !(n.subtreeFlags & 2064) && !(n.flags & 2064) || Wi || (Wi = !0, Op(vo, function() {
    return Jn(), null;
  })), o = (n.flags & 15990) !== 0, n.subtreeFlags & 15990 || o) {
    o = Ge.transition, Ge.transition = null;
    var s = X;
    X = 1;
    var l = G;
    G |= 4, Ha.current = null, Zg(e, n), Tp(n, e), Sg(Ml), xo = !!Nl, Ml = Nl = null, e.current = n, Xg(n), Nm(), G = l, X = s, Ge.transition = o;
  } else e.current = n;
  if (Wi && (Wi = !1, Ot = e, _o = i), o = e.pendingLanes, o === 0 && (Vt = null), Lm(n.stateNode), _e(e, ue()), t !== null) for (r = e.onRecoverableError, n = 0; n < t.length; n++) i = t[n], r(i.value, { componentStack: i.stack, digest: i.digest });
  if (Ro) throw Ro = !1, e = ql, ql = null, e;
  return _o & 1 && e.tag !== 0 && Jn(), o = e.pendingLanes, o & 1 ? e === Gl ? Vr++ : (Vr = 0, Gl = e) : Vr = 0, en(), null;
}
function Jn() {
  if (Ot !== null) {
    var e = gf(_o), t = Ge.transition, n = X;
    try {
      if (Ge.transition = null, X = 16 > e ? 16 : e, Ot === null) var r = !1;
      else {
        if (e = Ot, Ot = null, _o = 0, G & 6) throw Error(R(331));
        var i = G;
        for (G |= 4, H = e.current; H !== null; ) {
          var o = H, s = o.child;
          if (H.flags & 16) {
            var l = o.deletions;
            if (l !== null) {
              for (var a = 0; a < l.length; a++) {
                var c = l[a];
                for (H = c; H !== null; ) {
                  var f = H;
                  switch (f.tag) {
                    case 0:
                    case 11:
                    case 15:
                      Hr(8, f, o);
                  }
                  var p = f.child;
                  if (p !== null) p.return = f, H = p;
                  else for (; H !== null; ) {
                    f = H;
                    var m = f.sibling, y = f.return;
                    if (jp(f), f === c) {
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
              var C = o.alternate;
              if (C !== null) {
                var z = C.child;
                if (z !== null) {
                  C.child = null;
                  do {
                    var j = z.sibling;
                    z.sibling = null, z = j;
                  } while (z !== null);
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
        var h = e.current;
        for (H = h; H !== null; ) {
          s = H;
          var v = s.child;
          if (s.subtreeFlags & 2064 && v !== null) v.return = s, H = v;
          else e: for (s = h; H !== null; ) {
            if (l = H, l.flags & 2048) try {
              switch (l.tag) {
                case 0:
                case 11:
                case 15:
                  ts(9, l);
              }
            } catch (E) {
              ae(l, l.return, E);
            }
            if (l === s) {
              H = null;
              break e;
            }
            var x = l.sibling;
            if (x !== null) {
              x.return = l.return, H = x;
              break e;
            }
            H = l.return;
          }
        }
        if (G = i, en(), mt && typeof mt.onPostCommitFiberRoot == "function") try {
          mt.onPostCommitFiberRoot(Qo, e);
        } catch {
        }
        r = !0;
      }
      return r;
    } finally {
      X = n, Ge.transition = t;
    }
  }
  return !1;
}
function Eu(e, t, n) {
  t = lr(n, t), t = gp(e, t, 1), e = Ut(e, t, 1), t = ze(), e !== null && (gi(e, 1, t), _e(e, t));
}
function ae(e, t, n) {
  if (e.tag === 3) Eu(e, e, n);
  else for (; t !== null; ) {
    if (t.tag === 3) {
      Eu(t, e, n);
      break;
    } else if (t.tag === 1) {
      var r = t.stateNode;
      if (typeof t.type.getDerivedStateFromError == "function" || typeof r.componentDidCatch == "function" && (Vt === null || !Vt.has(r))) {
        e = lr(n, e), e = vp(t, e, 1), t = Ut(t, e, 1), e = ze(), t !== null && (gi(t, 1, e), _e(t, e));
        break;
      }
    }
    t = t.return;
  }
}
function iv(e, t, n) {
  var r = e.pingCache;
  r !== null && r.delete(t), t = ze(), e.pingedLanes |= e.suspendedLanes & n, ge === e && (xe & n) === n && (he === 4 || he === 3 && (xe & 130023424) === xe && 500 > ue() - Va ? vn(e, 0) : Ua |= n), _e(e, t);
}
function Ap(e, t) {
  t === 0 && (e.mode & 1 ? (t = Li, Li <<= 1, !(Li & 130023424) && (Li = 4194304)) : t = 1);
  var n = ze();
  e = Nt(e, t), e !== null && (gi(e, t, n), _e(e, n));
}
function ov(e) {
  var t = e.memoizedState, n = 0;
  t !== null && (n = t.retryLane), Ap(e, n);
}
function sv(e, t) {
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
      throw Error(R(314));
  }
  r !== null && r.delete(t), Ap(e, n);
}
var Dp;
Dp = function(e, t, n) {
  if (e !== null) if (e.memoizedProps !== t.pendingProps || $e.current) Pe = !0;
  else {
    if (!(e.lanes & n) && !(t.flags & 128)) return Pe = !1, Qg(e, t, n);
    Pe = !!(e.flags & 131072);
  }
  else Pe = !1, re && t.flags & 1048576 && Bf(t, zo, t.index);
  switch (t.lanes = 0, t.tag) {
    case 2:
      var r = t.type;
      lo(e, t), e = t.pendingProps;
      var i = rr(t, Ce.current);
      Xn(t, n), i = Da(null, t, r, e, i, n);
      var o = Oa();
      return t.flags |= 1, typeof i == "object" && i !== null && typeof i.render == "function" && i.$$typeof === void 0 ? (t.tag = 1, t.memoizedState = null, t.updateQueue = null, Re(r) ? (o = !0, Co(t)) : o = !1, t.memoizedState = i.state !== null && i.state !== void 0 ? i.state : null, $a(t), i.updater = es, t.stateNode = i, i._reactInternals = t, Dl(t, r, e, n), t = Wl(null, t, r, !0, o, n)) : (t.tag = 0, re && o && za(t), Ee(null, t, i, n), t = t.child), t;
    case 16:
      r = t.elementType;
      e: {
        switch (lo(e, t), e = t.pendingProps, i = r._init, r = i(r._payload), t.type = r, i = t.tag = av(r), e = tt(r, e), i) {
          case 0:
            t = Fl(null, t, r, e, n);
            break e;
          case 1:
            t = mu(null, t, r, e, n);
            break e;
          case 11:
            t = pu(null, t, r, e, n);
            break e;
          case 14:
            t = hu(null, t, r, tt(r.type, e), n);
            break e;
        }
        throw Error(R(
          306,
          r,
          ""
        ));
      }
      return t;
    case 0:
      return r = t.type, i = t.pendingProps, i = t.elementType === r ? i : tt(r, i), Fl(e, t, r, i, n);
    case 1:
      return r = t.type, i = t.pendingProps, i = t.elementType === r ? i : tt(r, i), mu(e, t, r, i, n);
    case 3:
      e: {
        if (wp(t), e === null) throw Error(R(387));
        r = t.pendingProps, o = t.memoizedState, i = o.element, Yf(e, t), Mo(t, r, null, n);
        var s = t.memoizedState;
        if (r = s.element, o.isDehydrated) if (o = { element: r, isDehydrated: !1, cache: s.cache, pendingSuspenseBoundaries: s.pendingSuspenseBoundaries, transitions: s.transitions }, t.updateQueue.baseState = o, t.memoizedState = o, t.flags & 256) {
          i = lr(Error(R(423)), t), t = gu(e, t, r, n, i);
          break e;
        } else if (r !== i) {
          i = lr(Error(R(424)), t), t = gu(e, t, r, n, i);
          break e;
        } else for (We = Ht(t.stateNode.containerInfo.firstChild), Be = t, re = !0, rt = null, n = Kf(t, null, r, n), t.child = n; n; ) n.flags = n.flags & -3 | 4096, n = n.sibling;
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
      return qf(t), e === null && _l(t), r = t.type, i = t.pendingProps, o = e !== null ? e.memoizedProps : null, s = i.children, Tl(r, i) ? s = null : o !== null && Tl(r, o) && (t.flags |= 32), bp(e, t), Ee(e, t, s, n), t.child;
    case 6:
      return e === null && _l(t), null;
    case 13:
      return kp(e, t, n);
    case 4:
      return Ra(t, t.stateNode.containerInfo), r = t.pendingProps, e === null ? t.child = or(t, null, r, n) : Ee(e, t, r, n), t.child;
    case 11:
      return r = t.type, i = t.pendingProps, i = t.elementType === r ? i : tt(r, i), pu(e, t, r, i, n);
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
                  var c = o.updateQueue;
                  if (c !== null) {
                    c = c.shared;
                    var f = c.pending;
                    f === null ? a.next = a : (a.next = f.next, f.next = a), c.pending = a;
                  }
                }
                o.lanes |= n, a = o.alternate, a !== null && (a.lanes |= n), Il(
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
            if (s = o.return, s === null) throw Error(R(341));
            s.lanes |= n, l = s.alternate, l !== null && (l.lanes |= n), Il(s, n, t), s = o.sibling;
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
      return i = t.type, r = t.pendingProps.children, Xn(t, n), i = Ze(i), r = r(i), t.flags |= 1, Ee(e, t, r, n), t.child;
    case 14:
      return r = t.type, i = tt(r, t.pendingProps), i = tt(r.type, i), hu(e, t, r, i, n);
    case 15:
      return yp(e, t, t.type, t.pendingProps, n);
    case 17:
      return r = t.type, i = t.pendingProps, i = t.elementType === r ? i : tt(r, i), lo(e, t), t.tag = 1, Re(r) ? (e = !0, Co(t)) : e = !1, Xn(t, n), mp(t, r, i), Dl(t, r, i, n), Wl(null, t, r, !0, e, n);
    case 19:
      return Sp(e, t, n);
    case 22:
      return xp(e, t, n);
  }
  throw Error(R(156, t.tag));
};
function Op(e, t) {
  return ff(e, t);
}
function lv(e, t, n, r) {
  this.tag = e, this.key = n, this.sibling = this.child = this.return = this.stateNode = this.type = this.elementType = null, this.index = 0, this.ref = null, this.pendingProps = t, this.dependencies = this.memoizedState = this.updateQueue = this.memoizedProps = null, this.mode = r, this.subtreeFlags = this.flags = 0, this.deletions = null, this.childLanes = this.lanes = 0, this.alternate = null;
}
function qe(e, t, n, r) {
  return new lv(e, t, n, r);
}
function qa(e) {
  return e = e.prototype, !(!e || !e.isReactComponent);
}
function av(e) {
  if (typeof e == "function") return qa(e) ? 1 : 0;
  if (e != null) {
    if (e = e.$$typeof, e === ha) return 11;
    if (e === ma) return 14;
  }
  return 2;
}
function Qt(e, t) {
  var n = e.alternate;
  return n === null ? (n = qe(e.tag, t, e.key, e.mode), n.elementType = e.elementType, n.type = e.type, n.stateNode = e.stateNode, n.alternate = e, e.alternate = n) : (n.pendingProps = t, n.type = e.type, n.flags = 0, n.subtreeFlags = 0, n.deletions = null), n.flags = e.flags & 14680064, n.childLanes = e.childLanes, n.lanes = e.lanes, n.child = e.child, n.memoizedProps = e.memoizedProps, n.memoizedState = e.memoizedState, n.updateQueue = e.updateQueue, t = e.dependencies, n.dependencies = t === null ? null : { lanes: t.lanes, firstContext: t.firstContext }, n.sibling = e.sibling, n.index = e.index, n.ref = e.ref, n;
}
function uo(e, t, n, r, i, o) {
  var s = 2;
  if (r = e, typeof e == "function") qa(e) && (s = 1);
  else if (typeof e == "string") s = 5;
  else e: switch (e) {
    case _n:
      return yn(n.children, i, o, t);
    case pa:
      s = 8, i |= 8;
      break;
    case al:
      return e = qe(12, n, t, i | 2), e.elementType = al, e.lanes = o, e;
    case cl:
      return e = qe(13, n, t, i), e.elementType = cl, e.lanes = o, e;
    case ul:
      return e = qe(19, n, t, i), e.elementType = ul, e.lanes = o, e;
    case Yd:
      return rs(n, i, o, t);
    default:
      if (typeof e == "object" && e !== null) switch (e.$$typeof) {
        case Kd:
          s = 10;
          break e;
        case Qd:
          s = 9;
          break e;
        case ha:
          s = 11;
          break e;
        case ma:
          s = 14;
          break e;
        case Rt:
          s = 16, r = null;
          break e;
      }
      throw Error(R(130, e == null ? e : typeof e, ""));
  }
  return t = qe(s, n, t, i), t.elementType = e, t.type = r, t.lanes = o, t;
}
function yn(e, t, n, r) {
  return e = qe(7, e, r, t), e.lanes = n, e;
}
function rs(e, t, n, r) {
  return e = qe(22, e, r, t), e.elementType = Yd, e.lanes = n, e.stateNode = { isHidden: !1 }, e;
}
function Bs(e, t, n) {
  return e = qe(6, e, null, t), e.lanes = n, e;
}
function Hs(e, t, n) {
  return t = qe(4, e.children !== null ? e.children : [], e.key, t), t.lanes = n, t.stateNode = { containerInfo: e.containerInfo, pendingChildren: null, implementation: e.implementation }, t;
}
function cv(e, t, n, r, i) {
  this.tag = t, this.containerInfo = e, this.finishedWork = this.pingCache = this.current = this.pendingChildren = null, this.timeoutHandle = -1, this.callbackNode = this.pendingContext = this.context = null, this.callbackPriority = 0, this.eventTimes = Ss(0), this.expirationTimes = Ss(-1), this.entangledLanes = this.finishedLanes = this.mutableReadLanes = this.expiredLanes = this.pingedLanes = this.suspendedLanes = this.pendingLanes = 0, this.entanglements = Ss(0), this.identifierPrefix = r, this.onRecoverableError = i, this.mutableSourceEagerHydrationData = null;
}
function Ga(e, t, n, r, i, o, s, l, a) {
  return e = new cv(e, t, n, l, a), t === 1 ? (t = 1, o === !0 && (t |= 8)) : t = 0, o = qe(3, null, null, t), e.current = o, o.stateNode = e, o.memoizedState = { element: r, isDehydrated: n, cache: null, transitions: null, pendingSuspenseBoundaries: null }, $a(o), e;
}
function uv(e, t, n) {
  var r = 3 < arguments.length && arguments[3] !== void 0 ? arguments[3] : null;
  return { $$typeof: Rn, key: r == null ? null : "" + r, children: e, containerInfo: t, implementation: n };
}
function Fp(e) {
  if (!e) return Gt;
  e = e._reactInternals;
  e: {
    if (jn(e) !== e || e.tag !== 1) throw Error(R(170));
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
    throw Error(R(171));
  }
  if (e.tag === 1) {
    var n = e.type;
    if (Re(n)) return Ff(e, n, t);
  }
  return t;
}
function Wp(e, t, n, r, i, o, s, l, a) {
  return e = Ga(n, r, !0, e, i, o, s, l, a), e.context = Fp(null), n = e.current, r = ze(), i = Kt(n), o = Et(r, i), o.callback = t ?? null, Ut(n, o, i), e.current.lanes = i, gi(e, i, r), _e(e, r), e;
}
function is(e, t, n, r) {
  var i = t.current, o = ze(), s = Kt(i);
  return n = Fp(n), t.context === null ? t.context = n : t.pendingContext = n, t = Et(o, s), t.payload = { element: e }, r = r === void 0 ? null : r, r !== null && (t.callback = r), e = Ut(i, t, s), e !== null && (ot(e, i, s, o), io(e, i, s)), s;
}
function Ao(e) {
  if (e = e.current, !e.child) return null;
  switch (e.child.tag) {
    case 5:
      return e.child.stateNode;
    default:
      return e.child.stateNode;
  }
}
function zu(e, t) {
  if (e = e.memoizedState, e !== null && e.dehydrated !== null) {
    var n = e.retryLane;
    e.retryLane = n !== 0 && n < t ? n : t;
  }
}
function Za(e, t) {
  zu(e, t), (e = e.alternate) && zu(e, t);
}
function dv() {
  return null;
}
var Bp = typeof reportError == "function" ? reportError : function(e) {
  console.error(e);
};
function Xa(e) {
  this._internalRoot = e;
}
os.prototype.render = Xa.prototype.render = function(e) {
  var t = this._internalRoot;
  if (t === null) throw Error(R(409));
  is(e, t, null, null);
};
os.prototype.unmount = Xa.prototype.unmount = function() {
  var e = this._internalRoot;
  if (e !== null) {
    this._internalRoot = null;
    var t = e.containerInfo;
    Sn(function() {
      is(null, e, null, null);
    }), t[jt] = null;
  }
};
function os(e) {
  this._internalRoot = e;
}
os.prototype.unstable_scheduleHydration = function(e) {
  if (e) {
    var t = xf();
    e = { blockedOn: null, target: e, priority: t };
    for (var n = 0; n < It.length && t !== 0 && t < It[n].priority; n++) ;
    It.splice(n, 0, e), n === 0 && wf(e);
  }
};
function Ja(e) {
  return !(!e || e.nodeType !== 1 && e.nodeType !== 9 && e.nodeType !== 11);
}
function ss(e) {
  return !(!e || e.nodeType !== 1 && e.nodeType !== 9 && e.nodeType !== 11 && (e.nodeType !== 8 || e.nodeValue !== " react-mount-point-unstable "));
}
function ju() {
}
function fv(e, t, n, r, i) {
  if (i) {
    if (typeof r == "function") {
      var o = r;
      r = function() {
        var c = Ao(s);
        o.call(c);
      };
    }
    var s = Wp(t, r, e, 0, null, !1, !1, "", ju);
    return e._reactRootContainer = s, e[jt] = s.current, ni(e.nodeType === 8 ? e.parentNode : e), Sn(), s;
  }
  for (; i = e.lastChild; ) e.removeChild(i);
  if (typeof r == "function") {
    var l = r;
    r = function() {
      var c = Ao(a);
      l.call(c);
    };
  }
  var a = Ga(e, 0, !1, null, null, !1, !1, "", ju);
  return e._reactRootContainer = a, e[jt] = a.current, ni(e.nodeType === 8 ? e.parentNode : e), Sn(function() {
    is(t, a, n, r);
  }), a;
}
function ls(e, t, n, r, i) {
  var o = n._reactRootContainer;
  if (o) {
    var s = o;
    if (typeof i == "function") {
      var l = i;
      i = function() {
        var a = Ao(s);
        l.call(a);
      };
    }
    is(t, s, e, i);
  } else s = fv(n, t, e, i, r);
  return Ao(s);
}
vf = function(e) {
  switch (e.tag) {
    case 3:
      var t = e.stateNode;
      if (t.current.memoizedState.isDehydrated) {
        var n = $r(t.pendingLanes);
        n !== 0 && (ya(t, n | 1), _e(t, ue()), !(G & 6) && (ar = ue() + 500, en()));
      }
      break;
    case 13:
      Sn(function() {
        var r = Nt(e, 1);
        if (r !== null) {
          var i = ze();
          ot(r, e, 1, i);
        }
      }), Za(e, 1);
  }
};
xa = function(e) {
  if (e.tag === 13) {
    var t = Nt(e, 134217728);
    if (t !== null) {
      var n = ze();
      ot(t, e, 134217728, n);
    }
    Za(e, 134217728);
  }
};
yf = function(e) {
  if (e.tag === 13) {
    var t = Kt(e), n = Nt(e, t);
    if (n !== null) {
      var r = ze();
      ot(n, e, t, r);
    }
    Za(e, t);
  }
};
xf = function() {
  return X;
};
bf = function(e, t) {
  var n = X;
  try {
    return X = e, t();
  } finally {
    X = n;
  }
};
bl = function(e, t, n) {
  switch (t) {
    case "input":
      if (pl(e, n), t = n.name, n.type === "radio" && t != null) {
        for (n = e; n.parentNode; ) n = n.parentNode;
        for (n = n.querySelectorAll("input[name=" + JSON.stringify("" + t) + '][type="radio"]'), t = 0; t < n.length; t++) {
          var r = n[t];
          if (r !== e && r.form === e.form) {
            var i = Zo(r);
            if (!i) throw Error(R(90));
            Gd(r), pl(r, i);
          }
        }
      }
      break;
    case "textarea":
      Xd(e, n);
      break;
    case "select":
      t = n.value, t != null && Yn(e, !!n.multiple, t, !1);
  }
};
sf = Ka;
lf = Sn;
var pv = { usingClientEntryPoint: !1, Events: [yi, On, Zo, rf, of, Ka] }, Sr = { findFiberByHostInstance: hn, bundleType: 0, version: "18.3.1", rendererPackageName: "react-dom" }, hv = { bundleType: Sr.bundleType, version: Sr.version, rendererPackageName: Sr.rendererPackageName, rendererConfig: Sr.rendererConfig, overrideHookState: null, overrideHookStateDeletePath: null, overrideHookStateRenamePath: null, overrideProps: null, overridePropsDeletePath: null, overridePropsRenamePath: null, setErrorHandler: null, setSuspenseHandler: null, scheduleUpdate: null, currentDispatcherRef: Tt.ReactCurrentDispatcher, findHostInstanceByFiber: function(e) {
  return e = uf(e), e === null ? null : e.stateNode;
}, findFiberByHostInstance: Sr.findFiberByHostInstance || dv, findHostInstancesForRefresh: null, scheduleRefresh: null, scheduleRoot: null, setRefreshHandler: null, getCurrentFiber: null, reconcilerVersion: "18.3.1-next-f1338f8080-20240426" };
if (typeof __REACT_DEVTOOLS_GLOBAL_HOOK__ < "u") {
  var Bi = __REACT_DEVTOOLS_GLOBAL_HOOK__;
  if (!Bi.isDisabled && Bi.supportsFiber) try {
    Qo = Bi.inject(hv), mt = Bi;
  } catch {
  }
}
Ue.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED = pv;
Ue.createPortal = function(e, t) {
  var n = 2 < arguments.length && arguments[2] !== void 0 ? arguments[2] : null;
  if (!Ja(t)) throw Error(R(200));
  return uv(e, t, null, n);
};
Ue.createRoot = function(e, t) {
  if (!Ja(e)) throw Error(R(299));
  var n = !1, r = "", i = Bp;
  return t != null && (t.unstable_strictMode === !0 && (n = !0), t.identifierPrefix !== void 0 && (r = t.identifierPrefix), t.onRecoverableError !== void 0 && (i = t.onRecoverableError)), t = Ga(e, 1, !1, null, null, n, !1, r, i), e[jt] = t.current, ni(e.nodeType === 8 ? e.parentNode : e), new Xa(t);
};
Ue.findDOMNode = function(e) {
  if (e == null) return null;
  if (e.nodeType === 1) return e;
  var t = e._reactInternals;
  if (t === void 0)
    throw typeof e.render == "function" ? Error(R(188)) : (e = Object.keys(e).join(","), Error(R(268, e)));
  return e = uf(t), e = e === null ? null : e.stateNode, e;
};
Ue.flushSync = function(e) {
  return Sn(e);
};
Ue.hydrate = function(e, t, n) {
  if (!ss(t)) throw Error(R(200));
  return ls(null, e, t, !0, n);
};
Ue.hydrateRoot = function(e, t, n) {
  if (!Ja(e)) throw Error(R(405));
  var r = n != null && n.hydratedSources || null, i = !1, o = "", s = Bp;
  if (n != null && (n.unstable_strictMode === !0 && (i = !0), n.identifierPrefix !== void 0 && (o = n.identifierPrefix), n.onRecoverableError !== void 0 && (s = n.onRecoverableError)), t = Wp(t, null, e, 1, n ?? null, i, !1, o, s), e[jt] = t.current, ni(e), r) for (e = 0; e < r.length; e++) n = r[e], i = n._getVersion, i = i(n._source), t.mutableSourceEagerHydrationData == null ? t.mutableSourceEagerHydrationData = [n, i] : t.mutableSourceEagerHydrationData.push(
    n,
    i
  );
  return new os(t);
};
Ue.render = function(e, t, n) {
  if (!ss(t)) throw Error(R(200));
  return ls(null, e, t, !1, n);
};
Ue.unmountComponentAtNode = function(e) {
  if (!ss(e)) throw Error(R(40));
  return e._reactRootContainer ? (Sn(function() {
    ls(null, null, e, !1, function() {
      e._reactRootContainer = null, e[jt] = null;
    });
  }), !0) : !1;
};
Ue.unstable_batchedUpdates = Ka;
Ue.unstable_renderSubtreeIntoContainer = function(e, t, n, r) {
  if (!ss(n)) throw Error(R(200));
  if (e == null || e._reactInternals === void 0) throw Error(R(38));
  return ls(e, t, n, !1, r);
};
Ue.version = "18.3.1-next-f1338f8080-20240426";
function Hp() {
  if (!(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__ > "u" || typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE != "function"))
    try {
      __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE(Hp);
    } catch (e) {
      console.error(e);
    }
}
Hp(), Bd.exports = Ue;
var Up = Bd.exports, Vp, Nu = Up;
Vp = Nu.createRoot, Nu.hydrateRoot;
const Mu = /(^|\n)((?:public\s+|private\s+|isolated\s+|transactional\s+|remote\s+|resource\s+)*)function\s+([A-Za-z_][\w]*)\s*\(([^)]*)\)\s*(returns\s+[^=\{]+?)?\s*\{/g, Tu = /(^|\n)((?:public\s+|private\s+|isolated\s+|transactional\s+|remote\s+|resource\s+)*)function\s+([A-Za-z_][\w]*)\s*\(([^)]*)\)\s*(returns\s+[^=;]+?)?\s*=\s*@runtime:bindFunction\s*\{\s*name\s*:\s*"([^"]+)"\s*\}\s*external\s*;/g;
function mv(e, t) {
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
function Kp(e, t) {
  const n = [];
  Tu.lastIndex = 0;
  let r;
  for (; (r = Tu.exec(t)) !== null; ) {
    const o = r.index + r[1].length, s = (r[2] ?? "").trim(), l = r[3], a = (r[4] ?? "").trim(), c = (r[5] ?? "").trim(), f = r[6], p = [
      "function",
      l + "(" + a + ")",
      c || ""
    ].filter(Boolean).join(" ");
    n.push({
      name: l,
      signature: p,
      file: e,
      modifiers: s ? s.split(/\s+/) : [],
      body: "",
      span: { start: o, end: r.index + r[0].length },
      bodySpan: { start: r.index + r[0].length, end: r.index + r[0].length },
      external: !0,
      nativeSymbol: f
    });
  }
  Mu.lastIndex = 0;
  let i;
  for (; (i = Mu.exec(t)) !== null; ) {
    const o = i.index + i[1].length;
    if (n.some((C) => C.span.start === o)) continue;
    const s = (i[2] ?? "").trim(), l = i[3], a = (i[4] ?? "").trim(), c = (i[5] ?? "").trim(), f = i.index + i[0].length - 1, p = mv(t, f);
    if (p < 0) continue;
    const m = t.slice(f + 1, p).trim(), y = [
      "function",
      l + "(" + a + ")",
      c || ""
    ].filter(Boolean).join(" ");
    n.push({
      name: l,
      signature: y,
      file: e,
      modifiers: s ? s.split(/\s+/) : [],
      body: m,
      span: { start: o, end: p + 1 },
      bodySpan: { start: f + 1, end: p }
    });
  }
  return n.sort((o, s) => o.span.start - s.span.start);
}
const gv = [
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
function Qp(e) {
  const t = e.trimStart();
  if (t.startsWith("//")) return "comment";
  for (const n of gv)
    if (n.re.test(t)) return n.kind;
  return /^\s*[A-Za-z_][\w<>\|\[\]\?\s\.]*\s+[A-Za-z_][\w]*\s*=/.test(t) || /^[A-Za-z_][\w]*\s*=/.test(t) ? "assign" : /^[\w\.\->]+\([\s\S]*\)\s*;?\s*$/.test(t) ? "call" : "other";
}
function di(e) {
  const t = [];
  let n = 0, r = null, i = !1, o = 0;
  const s = (l) => {
    const a = e.slice(o, l).trim();
    if (!a) return;
    const c = a.replace(/\s+/g, " "), f = c.length > 160 ? c.slice(0, 157) + "…" : c;
    t.push({ kind: Qp(a), text: f });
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
      const c = e.indexOf(`
`, l + 2), f = c < 0 ? e.length : c;
      if (n === 0 && e.slice(o, l).trim() === "") {
        const p = e.slice(l, f).trim();
        t.push({ kind: "comment", text: p }), o = f + 1, l = f;
        continue;
      }
      l = f;
      continue;
    }
    a === "{" ? n++ : a === "}" ? n-- : (a === ";" && n === 0 || a === "}" && n === 0) && (s(l + 1), o = l + 1);
  }
  return s(e.length), t;
}
const vv = {
  display: "grid",
  gridTemplateColumns: "90px 1fr",
  gap: 10,
  alignItems: "baseline",
  padding: "4px 0",
  fontFamily: "var(--bviz-mono)",
  fontSize: 12,
  lineHeight: 1.55,
  color: "var(--bviz-ink)"
}, yv = {
  fontSize: 11,
  color: "var(--bviz-ink-muted)",
  textAlign: "right",
  paddingRight: 4
}, xv = (e) => {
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
}, bv = (e) => ({
  whiteSpace: "pre-wrap",
  wordBreak: "break-word",
  color: e === "comment" ? "var(--bviz-ink-muted)" : "var(--bviz-ink)",
  fontStyle: e === "comment" ? "italic" : "normal"
});
function wv({ body: e, compact: t }) {
  const n = k.useMemo(() => di(e), [e]);
  return n.length === 0 ? /* @__PURE__ */ u.jsx(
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
  ) : /* @__PURE__ */ u.jsx(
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
        const o = xv(r.kind);
        return /* @__PURE__ */ u.jsxs("li", { style: vv, children: [
          /* @__PURE__ */ u.jsx("span", { style: yv, children: String(i + 1).padStart(2, "0") }),
          /* @__PURE__ */ u.jsxs("span", { children: [
            /* @__PURE__ */ u.jsx("span", { style: o, children: kv(r.kind) }),
            " ",
            /* @__PURE__ */ u.jsx("span", { style: bv(r.kind), children: r.text })
          ] })
        ] }, i);
      })
    }
  );
}
function kv(e) {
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
}, Zt = {
  fontFamily: "var(--bviz-mono)",
  fontWeight: 600,
  color: "var(--bviz-accent)",
  fontSize: 12,
  padding: "2px 6px",
  background: "var(--bviz-accent-bg)",
  borderRadius: 4
}, Cn = {
  fontFamily: "var(--bviz-mono)",
  color: "var(--bviz-ink-muted)",
  fontSize: 12
}, En = (e) => ({
  fontFamily: "var(--bviz-mono)",
  fontSize: 12,
  padding: "4px 8px",
  border: "1px solid var(--bviz-border)",
  borderRadius: 6,
  background: "var(--bviz-surface)",
  color: "var(--bviz-ink)",
  minWidth: 80,
  ...e
}), Jl = {
  fontSize: 10,
  textTransform: "uppercase",
  letterSpacing: 0.5,
  color: "var(--bviz-ink-muted)",
  fontFamily: "var(--bviz-mono)",
  marginRight: 4
}, Do = {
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
}, Sv = {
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
}, Lu = {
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
function Cv(e) {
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
function Yp(e) {
  const t = e.trim().match(/^([\s\S]*?)\s+([A-Za-z_]\w*)$/);
  return t ? { type: t[1].trim(), name: t[2] } : { type: "", name: e.trim() };
}
function ec(e, t) {
  const n = e.trim(), r = n.match(t);
  if (!r) return null;
  const i = n.slice(r[0].length), o = i.indexOf("{");
  if (o < 0)
    return { header: i.trim(), body: "", tail: "" };
  const s = i.slice(0, o).trim();
  let l = 1, a = null, c = !1, f = -1;
  for (let y = o + 1; y < i.length; y++) {
    const C = i[y];
    if (c) {
      c = !1;
      continue;
    }
    if (C === "\\") {
      c = !0;
      continue;
    }
    if (a) {
      C === a && (a = null);
      continue;
    }
    if (C === '"' || C === "'") {
      a = C;
      continue;
    }
    if (C === "{") l++;
    else if (C === "}" && (l--, l === 0)) {
      f = y;
      break;
    }
  }
  if (f < 0) return null;
  const p = i.slice(o + 1, f), m = i.slice(f + 1).trim();
  return { header: s, body: Ev(p), tail: m };
}
function qp(e) {
  const t = e.trim();
  return t.startsWith("(") && t.endsWith(")") ? t.slice(1, -1).trim() : t;
}
function Ev(e) {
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
function zv(e) {
  return e.split(`
`).map((t) => t.length ? "    " + t : t).join(`
`);
}
function er(e, t, n, r) {
  const i = e === "foreach" ? `foreach ${t}` : `${e} (${t})`, o = n.trim().length === 0 ? "" : `
` + zv(n) + `
`, s = r.trim() ? " " + r.trim() : "";
  return `${i} {${o}}${s}`;
}
function cr({ text: e, onChange: t }) {
  const n = k.useRef(null);
  return k.useEffect(() => {
    Oo(n.current);
  }, [e]), /* @__PURE__ */ u.jsx(
    "textarea",
    {
      ref: n,
      style: Sv,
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
  const s = k.useRef(null);
  return k.useEffect(() => {
    i && Oo(s.current);
  }, [e, i]), /* @__PURE__ */ u.jsxs(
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
        i ? /* @__PURE__ */ u.jsx(
          "textarea",
          {
            ref: s,
            style: { ...En({ flex: 1 }), resize: "vertical", minHeight: 32 },
            value: e,
            onChange: (l) => {
              t(l.target.value), Oo(l.currentTarget);
            },
            placeholder: n ?? "expression",
            spellCheck: !1,
            rows: 1,
            "aria-label": o ?? "expression"
          }
        ) : /* @__PURE__ */ u.jsx(
          "input",
          {
            type: "text",
            style: En({ flex: 1 }),
            value: e,
            onChange: (l) => t(l.target.value),
            placeholder: n ?? "expression",
            spellCheck: !1,
            "aria-label": o ?? "expression"
          }
        ),
        r && /* @__PURE__ */ u.jsx(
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
function jv({ text: e, onChange: t }) {
  const n = k.useMemo(() => {
    const i = Cv(pr(e));
    if (!i) return null;
    const { type: o, name: s } = Yp(i.lhs);
    return { type: o, name: s, expr: i.rhs };
  }, [e]);
  if (!n) return /* @__PURE__ */ u.jsx(cr, { text: e, onChange: t });
  const r = (i) => {
    const o = i.type ? `${i.type} ${i.name}` : i.name;
    t(`${o} = ${i.expr}`);
  };
  return /* @__PURE__ */ u.jsxs("div", { style: vt, children: [
    /* @__PURE__ */ u.jsx("span", { style: Jl, children: "type" }),
    /* @__PURE__ */ u.jsx(
      "input",
      {
        type: "text",
        style: En({ width: 90 }),
        value: n.type,
        onChange: (i) => r({ ...n, type: i.target.value.trimStart() }),
        placeholder: "(infer)",
        "aria-label": "declared type",
        spellCheck: !1
      }
    ),
    /* @__PURE__ */ u.jsx("span", { style: Jl, children: "name" }),
    /* @__PURE__ */ u.jsx(
      "input",
      {
        type: "text",
        style: En({ width: 110 }),
        value: n.name,
        onChange: (i) => r({ ...n, name: i.target.value }),
        placeholder: "name",
        "aria-label": "variable name",
        spellCheck: !1
      }
    ),
    /* @__PURE__ */ u.jsx("span", { style: Cn, children: "=" }),
    /* @__PURE__ */ u.jsx(
      tn,
      {
        value: n.expr,
        onChange: (i) => r({ ...n, expr: i }),
        placeholder: "expression"
      }
    )
  ] });
}
function Nv({ text: e, onChange: t }) {
  const n = k.useMemo(() => pr(e).trim().replace(/^return\b\s*/, ""), [e]);
  return /* @__PURE__ */ u.jsxs("div", { style: vt, children: [
    /* @__PURE__ */ u.jsx("span", { style: Zt, children: "return" }),
    /* @__PURE__ */ u.jsx(
      tn,
      {
        value: n,
        onChange: (r) => t(r ? `return ${r}` : "return"),
        placeholder: "(no value)"
      }
    )
  ] });
}
function Mv({ text: e, onChange: t }) {
  const n = k.useMemo(() => pr(e).trim(), [e]);
  return /* @__PURE__ */ u.jsxs("div", { style: vt, children: [
    /* @__PURE__ */ u.jsx("span", { style: Jl, children: "call" }),
    /* @__PURE__ */ u.jsx(
      tn,
      {
        value: n,
        onChange: (r) => t(r),
        placeholder: "callee(args)"
      }
    )
  ] });
}
function Tv({ text: e, onChange: t }) {
  const n = k.useMemo(
    () => pr(e).replace(/^fail\b\s*/, "").trim(),
    [e]
  );
  return /* @__PURE__ */ u.jsxs("div", { style: vt, children: [
    /* @__PURE__ */ u.jsx("span", { style: Zt, children: "fail" }),
    /* @__PURE__ */ u.jsx(
      tn,
      {
        value: n,
        onChange: (r) => t(`fail ${r}`),
        placeholder: "error(...)"
      }
    )
  ] });
}
function Lv({ text: e, onChange: t }) {
  const n = k.useMemo(
    () => pr(e).replace(/^panic\b\s*/, "").trim(),
    [e]
  );
  return /* @__PURE__ */ u.jsxs("div", { style: vt, children: [
    /* @__PURE__ */ u.jsx("span", { style: { ...Zt, color: "var(--bviz-danger)", background: "#ffebee" }, children: "panic" }),
    /* @__PURE__ */ u.jsx(
      tn,
      {
        value: n,
        onChange: (r) => t(`panic ${r}`),
        placeholder: "error(...)"
      }
    )
  ] });
}
function Pv({ text: e }) {
  const t = pr(e).trim();
  return /* @__PURE__ */ u.jsxs("div", { style: vt, children: [
    /* @__PURE__ */ u.jsx("span", { style: Zt, children: t || "—" }),
    /* @__PURE__ */ u.jsx("span", { style: { ...Cn, fontStyle: "italic" }, children: "no fields — use ▼/× to remove or reorder" })
  ] });
}
function $v({ text: e, onChange: t }) {
  const n = k.useMemo(() => e.replace(/^\s*\/\/\s?/, ""), [e]);
  return /* @__PURE__ */ u.jsxs("div", { style: vt, children: [
    /* @__PURE__ */ u.jsx("span", { style: { ...Cn, color: "#388e3c" }, children: "//" }),
    /* @__PURE__ */ u.jsx(
      "input",
      {
        type: "text",
        style: En({ flex: 1, color: "#2e7d32" }),
        value: n,
        onChange: (r) => t("// " + r.target.value),
        placeholder: "comment",
        "aria-label": "comment text",
        spellCheck: !0
      }
    )
  ] });
}
function Rv({ text: e, onChange: t }) {
  const n = k.useMemo(() => ec(e, /^if\b/), [e]);
  if (!n) return /* @__PURE__ */ u.jsx(cr, { text: e, onChange: t });
  const r = qp(n.header);
  return /* @__PURE__ */ u.jsxs("div", { children: [
    /* @__PURE__ */ u.jsxs("div", { style: vt, children: [
      /* @__PURE__ */ u.jsx("span", { style: Zt, children: "if" }),
      /* @__PURE__ */ u.jsx("span", { style: Cn, children: "(" }),
      /* @__PURE__ */ u.jsx(
        tn,
        {
          value: r,
          onChange: (i) => t(er("if", i, n.body, n.tail)),
          placeholder: "condition"
        }
      ),
      /* @__PURE__ */ u.jsx("span", { style: Cn, children: ")" })
    ] }),
    /* @__PURE__ */ u.jsx(
      "textarea",
      {
        style: Do,
        value: n.body,
        onChange: (i) => t(er("if", r, i.target.value, n.tail)),
        placeholder: "// body",
        spellCheck: !1
      }
    ),
    n.tail && /* @__PURE__ */ u.jsx(
      "textarea",
      {
        style: { ...Do, marginTop: 4 },
        value: n.tail,
        onChange: (i) => t(er("if", r, n.body, i.target.value)),
        "aria-label": "else / else-if branches",
        spellCheck: !1
      }
    )
  ] });
}
function _v({ text: e, onChange: t }) {
  const n = k.useMemo(() => ec(e, /^while\b/), [e]);
  if (!n) return /* @__PURE__ */ u.jsx(cr, { text: e, onChange: t });
  const r = qp(n.header);
  return /* @__PURE__ */ u.jsxs("div", { children: [
    /* @__PURE__ */ u.jsxs("div", { style: vt, children: [
      /* @__PURE__ */ u.jsx("span", { style: Zt, children: "while" }),
      /* @__PURE__ */ u.jsx("span", { style: Cn, children: "(" }),
      /* @__PURE__ */ u.jsx(
        tn,
        {
          value: r,
          onChange: (i) => t(er("while", i, n.body, n.tail)),
          placeholder: "condition"
        }
      ),
      /* @__PURE__ */ u.jsx("span", { style: Cn, children: ")" })
    ] }),
    /* @__PURE__ */ u.jsx(
      "textarea",
      {
        style: Do,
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
function Iv({ text: e, onChange: t }) {
  const n = k.useMemo(() => ec(e, /^foreach\b/), [e]);
  if (!n) return /* @__PURE__ */ u.jsx(cr, { text: e, onChange: t });
  const r = n.header, i = r.search(/\bin\b/);
  let o = r, s = "";
  i >= 0 && (o = r.slice(0, i).trim(), s = r.slice(i + 2).trim());
  const { type: l, name: a } = Yp(o), c = (f) => {
    const p = f.type ? `${f.type} ${f.name}` : f.name;
    t(
      er("foreach", `${p} in ${f.iter}`, f.body, f.tail)
    );
  };
  return /* @__PURE__ */ u.jsxs("div", { children: [
    /* @__PURE__ */ u.jsxs("div", { style: vt, children: [
      /* @__PURE__ */ u.jsx("span", { style: Zt, children: "foreach" }),
      /* @__PURE__ */ u.jsx(
        "input",
        {
          type: "text",
          style: En({ width: 90 }),
          value: l,
          onChange: (f) => c({ type: f.target.value, name: a, iter: s, body: n.body, tail: n.tail }),
          placeholder: "type",
          "aria-label": "iteration variable type",
          spellCheck: !1
        }
      ),
      /* @__PURE__ */ u.jsx(
        "input",
        {
          type: "text",
          style: En({ width: 90 }),
          value: a,
          onChange: (f) => c({ type: l, name: f.target.value, iter: s, body: n.body, tail: n.tail }),
          placeholder: "var",
          "aria-label": "iteration variable name",
          spellCheck: !1
        }
      ),
      /* @__PURE__ */ u.jsx("span", { style: Zt, children: "in" }),
      /* @__PURE__ */ u.jsx(
        tn,
        {
          value: s,
          onChange: (f) => c({ type: l, name: a, iter: f, body: n.body, tail: n.tail }),
          placeholder: "iterable"
        }
      )
    ] }),
    /* @__PURE__ */ u.jsx(
      "textarea",
      {
        style: Do,
        value: n.body,
        onChange: (f) => c({ type: l, name: a, iter: s, body: f.target.value, tail: n.tail }),
        placeholder: "// body",
        spellCheck: !1
      }
    )
  ] });
}
function ut(e, t) {
  return /* @__PURE__ */ u.jsxs("div", { children: [
    e,
    /* @__PURE__ */ u.jsx("div", { style: { display: "flex", justifyContent: "flex-end" }, children: t })
  ] });
}
function Av({
  kind: e,
  text: t,
  onChange: n
}) {
  const [r, i] = k.useState(!1);
  if (r)
    return /* @__PURE__ */ u.jsxs("div", { children: [
      /* @__PURE__ */ u.jsx(cr, { text: t, onChange: n }),
      /* @__PURE__ */ u.jsx("button", { type: "button", onClick: () => i(!1), style: Lu, children: "⟲ structured" })
    ] });
  const o = /* @__PURE__ */ u.jsx(
    "button",
    {
      type: "button",
      onClick: () => i(!0),
      style: Lu,
      title: "Edit as raw text",
      children: "raw"
    }
  );
  switch (e) {
    case "assign":
      return ut(/* @__PURE__ */ u.jsx(jv, { text: t, onChange: n }), o);
    case "return":
      return ut(/* @__PURE__ */ u.jsx(Nv, { text: t, onChange: n }), o);
    case "call":
      return ut(/* @__PURE__ */ u.jsx(Mv, { text: t, onChange: n }), o);
    case "fail":
      return ut(/* @__PURE__ */ u.jsx(Tv, { text: t, onChange: n }), o);
    case "panic":
      return ut(/* @__PURE__ */ u.jsx(Lv, { text: t, onChange: n }), o);
    case "break":
    case "continue":
      return ut(/* @__PURE__ */ u.jsx(Pv, { text: t, onChange: n }), o);
    case "comment":
      return ut(/* @__PURE__ */ u.jsx($v, { text: t, onChange: n }), o);
    case "if":
    case "else-if":
      return ut(/* @__PURE__ */ u.jsx(Rv, { text: t, onChange: n }), o);
    case "while":
      return ut(/* @__PURE__ */ u.jsx(_v, { text: t, onChange: n }), o);
    case "foreach":
      return ut(/* @__PURE__ */ u.jsx(Iv, { text: t, onChange: n }), o);
    default:
      return /* @__PURE__ */ u.jsx(cr, { text: t, onChange: n });
  }
}
let Dv = 0;
const Gp = () => "stmt-" + ++Dv;
function Pu(e) {
  return e.map((t) => ({ id: Gp(), text: t.text }));
}
function Ov(e) {
  if (e.length === 0) return `
`;
  const t = [];
  for (const n of e) {
    const r = n.text.trim();
    if (!r) continue;
    const i = r.startsWith("//"), o = /[{}]/.test(r), a = (!i && !o && !r.endsWith(";") ? r + ";" : r).split(`
`).map((c, f) => "    " + c).join(`
`);
    t.push(a);
  }
  return `
` + t.join(`
`) + `
`;
}
const Fv = {
  display: "grid",
  gridTemplateColumns: "32px 110px 1fr auto",
  gap: 8,
  alignItems: "flex-start",
  padding: "6px 0",
  borderBottom: "1px dashed var(--bviz-border)"
}, Wv = {
  fontSize: 11,
  color: "var(--bviz-ink-muted)",
  textAlign: "right",
  paddingTop: 6,
  fontFamily: "var(--bviz-mono)"
}, Bv = (e) => {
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
}, Hv = {
  display: "flex",
  flexDirection: "column",
  gap: 4
}, Hi = {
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
}, Uv = {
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
function Vv(e) {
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
function Kv({ draft: e, onChange: t }) {
  const n = k.useCallback(
    (s, l) => {
      t(e.map((a) => a.id === s ? { ...a, text: l } : a));
    },
    [e, t]
  ), r = k.useCallback(
    (s) => {
      t(e.filter((l) => l.id !== s));
    },
    [e, t]
  ), i = k.useCallback(
    (s, l) => {
      const a = e.findIndex((m) => m.id === s);
      if (a < 0) return;
      const c = a + l;
      if (c < 0 || c >= e.length) return;
      const f = e.slice(), [p] = f.splice(a, 1);
      f.splice(c, 0, p), t(f);
    },
    [e, t]
  ), o = k.useCallback(
    (s) => {
      const l = { id: Gp(), text: "" };
      if (s == null) {
        t([...e, l]);
        return;
      }
      const a = e.findIndex((f) => f.id === s), c = e.slice();
      c.splice(a + 1, 0, l), t(c);
    },
    [e, t]
  );
  return /* @__PURE__ */ u.jsxs("div", { children: [
    e.length === 0 && /* @__PURE__ */ u.jsxs(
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
          /* @__PURE__ */ u.jsx("strong", { children: "+ Add statement" }),
          " below)"
        ]
      }
    ),
    e.map((s, l) => {
      const a = Qp(s.text || "");
      return /* @__PURE__ */ u.jsxs("div", { style: Fv, children: [
        /* @__PURE__ */ u.jsx("span", { style: Wv, children: String(l + 1).padStart(2, "0") }),
        /* @__PURE__ */ u.jsx("span", { style: Bv(a), "aria-label": `Statement kind ${a}`, children: Vv(a) }),
        /* @__PURE__ */ u.jsx("div", { children: /* @__PURE__ */ u.jsx(
          Av,
          {
            kind: a,
            text: s.text,
            onChange: (c) => n(s.id, c)
          }
        ) }),
        /* @__PURE__ */ u.jsxs("div", { style: Hv, children: [
          /* @__PURE__ */ u.jsx(
            "button",
            {
              type: "button",
              style: Hi,
              onClick: () => i(s.id, -1),
              disabled: l === 0,
              title: "Move up",
              "aria-label": "Move statement up",
              children: "▲"
            }
          ),
          /* @__PURE__ */ u.jsx(
            "button",
            {
              type: "button",
              style: Hi,
              onClick: () => i(s.id, 1),
              disabled: l === e.length - 1,
              title: "Move down",
              "aria-label": "Move statement down",
              children: "▼"
            }
          ),
          /* @__PURE__ */ u.jsx(
            "button",
            {
              type: "button",
              style: { ...Hi, color: "var(--bviz-danger)" },
              onClick: () => r(s.id),
              title: "Delete",
              "aria-label": "Delete statement",
              children: "×"
            }
          ),
          /* @__PURE__ */ u.jsx(
            "button",
            {
              type: "button",
              style: Hi,
              onClick: () => o(s.id),
              title: "Insert below",
              "aria-label": "Insert statement below",
              children: "+"
            }
          )
        ] })
      ] }, s.id);
    }),
    /* @__PURE__ */ u.jsx(
      "button",
      {
        type: "button",
        style: Uv,
        onClick: () => o(null),
        children: "+ Add statement"
      }
    )
  ] });
}
let Ui = null, ea = null;
function Qv(e) {
  ea = e.endsWith("/") ? e : e + "/";
}
function Yv() {
  if (ea) return ea;
  const e = document.querySelectorAll(
    'script[src*="assets/demos/bundle.js"]'
  );
  return e.length > 0 ? new URL("../nb-engine/", e[e.length - 1].src).href : new URL("assets/nb-engine/", document.baseURI).href;
}
function qv() {
  return Ui || (Ui = (async () => {
    try {
      const e = Yv(), n = await new Function("u", "return import(u)")(e + "nb_engine_wasm.js");
      return await n.default(e + "nb_engine_wasm_bg.wasm"), n;
    } catch (e) {
      return console.warn("[nbEngine] failed to load the engine", e), null;
    }
  })(), Ui);
}
async function Zp() {
  const e = await qv();
  return e ? new e.WasmEngine() : null;
}
function Fo(e) {
  const t = JSON.parse(e);
  return t.error ? { error: t.error } : { result: t.result };
}
const Gv = "demo/app";
class Vi extends Error {
  constructor(t) {
    super(`[${t.code}] ${t.message}`), this.payload = t;
  }
}
class Zv {
  constructor() {
    this.engine = null, this.listeners = /* @__PURE__ */ new Set(), this.projectId = null, this.revision = null;
  }
  /** Resolves once the engine is loaded; false if the wasm failed to load
   *  (callers then fall back to the regex extractor). */
  async ready() {
    return this.engine ? !0 : (this.engine = await Zp(), this.engine != null);
  }
  /** Subscribe to notifications drained by every request. */
  onNotification(t) {
    return this.listeners.add(t), () => this.listeners.delete(t);
  }
  /** Opens `files` (path → text) as the project, replacing the open one. */
  async openFiles(t, n = Gv) {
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
      throw new Vi({ code: "NO_WASM", message: "the engine wasm failed to load" });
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
    if (r.error) throw new Vi(r.error);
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
      throw new Vi({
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
      throw new Vi({
        code: "STALE_REVISION",
        message: "projectOpen has not been called"
      });
    return this.projectId;
  }
}
let Xv = null, Ki = null;
function Jv() {
  return Ki || (Ki = (async () => {
    const e = new Zv();
    if (!await e.ready()) return null;
    try {
      return await e.initialize(), await e.openFiles({}), Xv = e, e;
    } catch (t) {
      return console.warn("[WasmKbClient] handshake failed", t), null;
    }
  })(), Ki);
}
async function ey(e, t) {
  const n = {};
  for (const s of t) n[s.path] = s.content;
  await e.openFiles(n);
  const r = await e.kbRender(), i = [];
  for (const s of r.nodes) {
    if (s.kind !== "function") continue;
    const l = n[s.span.file];
    if (l === void 0) continue;
    const a = ty(s, s.span.file, l);
    a && i.push(a);
  }
  const o = new Map(t.map((s, l) => [s.path, l]));
  return i.sort((s, l) => o.get(s.file) - o.get(l.file) || s.span.start - l.span.start);
}
function ty(e, t, n) {
  if (!e.name) return null;
  const r = e.span, i = r.start.offset, o = r.end.offset, s = n.slice(i, o), l = s.indexOf("{");
  if (l < 0) return null;
  const a = ny(s, l);
  if (a < 0) return null;
  const c = s.slice(l + 1, a).trim(), f = s.slice(0, l).trim(), p = f.replace(/^(public\s+|private\s+|isolated\s+|transactional\s+|remote\s+|resource\s+)+/, "").trim(), m = ry(f);
  return {
    name: e.name,
    signature: p,
    file: t,
    modifiers: m,
    body: c,
    span: { start: i, end: o },
    bodySpan: {
      start: i + l + 1,
      end: i + a
    }
  };
}
function ny(e, t) {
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
function ry(e) {
  const t = [];
  for (const n of ["public", "private", "isolated", "transactional", "remote", "resource"])
    new RegExp(`\\b${n}\\b`).test(e) && t.push(n);
  return t;
}
const $u = {
  position: "relative",
  flex: 1,
  minHeight: 480,
  background: "linear-gradient(0deg, var(--bviz-surface-alt) 0%, var(--bviz-surface) 100%)",
  borderRadius: 8,
  border: "1px solid var(--bviz-border)",
  padding: 18,
  overflow: "auto"
}, iy = {
  marginBottom: 22
}, oy = {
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
}, sy = {
  display: "flex",
  flexWrap: "wrap",
  gap: 12
}, ly = (e) => ({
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
}), ay = {
  fontWeight: 700
}, Us = {
  fontSize: 11,
  color: "var(--bviz-ink-muted)"
}, cy = {
  flex: "1 0 100%",
  border: "1.5px solid var(--bviz-accent)",
  borderRadius: 12,
  background: "var(--bviz-surface)",
  padding: "14px 18px",
  marginTop: 4,
  boxShadow: "0 4px 14px rgba(0,0,0,0.08)"
}, uy = {
  display: "flex",
  alignItems: "center",
  gap: 10,
  marginBottom: 10,
  fontFamily: "var(--bviz-mono)",
  fontSize: 13
}, Ru = {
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
}, dy = {
  position: "absolute",
  inset: 0,
  background: "rgba(0, 0, 0, 0.45)",
  borderRadius: 8,
  zIndex: 1,
  animation: "mv2-fade 140ms"
}, fy = {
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
}, py = {
  padding: "12px 18px",
  borderBottom: "1px solid var(--bviz-border)",
  background: "var(--bviz-surface-alt)",
  display: "flex",
  alignItems: "center",
  gap: 12,
  fontFamily: "var(--bviz-mono)"
}, hy = {
  flex: 1,
  overflow: "auto",
  padding: "14px 18px"
}, my = {
  padding: "8px 18px",
  borderTop: "1px solid var(--bviz-border)",
  background: "var(--bviz-surface-alt)",
  fontSize: 11,
  color: "var(--bviz-ink-muted)",
  fontStyle: "italic"
}, _u = (e) => `${e.file}::${e.name}`;
function gy({ files: e, onPatchBody: t }) {
  const n = k.useMemo(() => {
    const E = [];
    for (const b of e)
      E.push(...Kp(b.path, b.content));
    return E;
  }, [e]), [r, i] = k.useState(null), [o, s] = k.useState("regex"), [l, a] = k.useState(null);
  k.useEffect(() => {
    let E = !1;
    return (async () => {
      try {
        const b = await Jv();
        if (!b) {
          E || (i(null), s("regex"), a(
            "engine wasm failed to load"
          ));
          return;
        }
        const S = await ey(b, e);
        if (E) return;
        i(S), s("kb"), a(null);
      } catch (b) {
        if (E) return;
        i(null), s("regex"), a(
          b instanceof Error ? b.message : String(b)
        );
      }
    })(), () => {
      E = !0;
    };
  }, [e]);
  const c = r ?? n, [f, p] = k.useState(null), [m, y] = k.useState(null), [C, z] = k.useState([]), [j, d] = k.useState(!1), h = k.useMemo(
    () => c.find((E) => _u(E) === m) ?? null,
    [c, m]
  );
  k.useEffect(() => {
    h && (j || z(Pu(di(h.body))));
  }, [h, j]), k.useEffect(() => {
    if (!m) return;
    const E = (b) => {
      b.key === "Escape" && (j && !window.confirm("Discard your unsaved low-code edits?") || (y(null), d(!1)));
    };
    return window.addEventListener("keydown", E), () => window.removeEventListener("keydown", E);
  }, [m, j]);
  const v = k.useMemo(() => {
    const E = /* @__PURE__ */ new Map();
    for (const b of c) {
      const S = E.get(b.file) ?? [];
      S.push(b), E.set(b.file, S);
    }
    return E;
  }, [c]);
  if (c.length === 0)
    return /* @__PURE__ */ u.jsx("div", { style: $u, children: /* @__PURE__ */ u.jsx(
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
  const x = (E, b) => {
    b ? (p(E), y(E)) : (p((S) => S === E ? null : E), y(null));
  };
  return /* @__PURE__ */ u.jsxs("div", { style: $u, children: [
    /* @__PURE__ */ u.jsx(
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
    [...v.entries()].map(([E, b]) => /* @__PURE__ */ u.jsxs("div", { style: iy, children: [
      /* @__PURE__ */ u.jsxs("div", { style: oy, children: [
        /* @__PURE__ */ u.jsxs("span", { children: [
          "📄 ",
          E
        ] }),
        /* @__PURE__ */ u.jsxs("span", { style: { fontWeight: 400 }, children: [
          "· ",
          b.length,
          " functions"
        ] })
      ] }),
      /* @__PURE__ */ u.jsx("div", { style: sy, children: b.map((S) => {
        const N = _u(S), T = f === N;
        return /* @__PURE__ */ u.jsxs(
          "div",
          {
            style: { display: "flex", flexWrap: "wrap", flex: T ? "1 0 100%" : "0 0 auto", gap: 10 },
            children: [
              /* @__PURE__ */ u.jsxs(
                "button",
                {
                  type: "button",
                  style: ly(T),
                  onClick: () => x(N, !1),
                  onDoubleClick: () => x(N, !0),
                  title: S.signature,
                  "aria-expanded": T,
                  children: [
                    /* @__PURE__ */ u.jsxs("span", { style: ay, children: [
                      S.modifiers.includes("public") && /* @__PURE__ */ u.jsx("span", { style: { color: "var(--bviz-accent)" }, children: "pub " }),
                      S.name,
                      "()"
                    ] }),
                    /* @__PURE__ */ u.jsx("span", { style: Us, children: S.signature.replace(/^function\s+/, "") })
                  ]
                }
              ),
              T && /* @__PURE__ */ u.jsxs("div", { style: cy, children: [
                /* @__PURE__ */ u.jsxs("header", { style: uy, children: [
                  /* @__PURE__ */ u.jsxs("span", { children: [
                    /* @__PURE__ */ u.jsx("span", { style: { color: "var(--bviz-ink-muted)" }, children: "function " }),
                    /* @__PURE__ */ u.jsx("strong", { children: S.name })
                  ] }),
                  /* @__PURE__ */ u.jsx("span", { style: Us, children: S.signature.replace(/^function\s+/, "").replace(S.name, "").trim() }),
                  /* @__PURE__ */ u.jsxs("div", { style: Ru, children: [
                    /* @__PURE__ */ u.jsx(
                      "button",
                      {
                        type: "button",
                        style: Cr,
                        onClick: () => y(N),
                        title: "Open the in-canvas editor for this function",
                        children: "✎ Edit"
                      }
                    ),
                    /* @__PURE__ */ u.jsx(
                      "button",
                      {
                        type: "button",
                        style: Cr,
                        onClick: () => p(null),
                        children: "Collapse"
                      }
                    )
                  ] })
                ] }),
                /* @__PURE__ */ u.jsx(wv, { body: S.body })
              ] })
            ]
          },
          N
        );
      }) })
    ] }, E)),
    h && /* @__PURE__ */ u.jsxs(u.Fragment, { children: [
      /* @__PURE__ */ u.jsx(
        "div",
        {
          style: dy,
          onClick: () => {
            j && !window.confirm("Discard your unsaved low-code edits?") || (y(null), d(!1));
          },
          "aria-hidden": !0
        }
      ),
      /* @__PURE__ */ u.jsxs("section", { style: fy, role: "dialog", "aria-label": `Edit ${h.name}`, children: [
        /* @__PURE__ */ u.jsxs("header", { style: py, children: [
          /* @__PURE__ */ u.jsxs("span", { children: [
            /* @__PURE__ */ u.jsx("span", { style: { color: "var(--bviz-ink-muted)" }, children: "editing " }),
            /* @__PURE__ */ u.jsx("strong", { children: h.name }),
            /* @__PURE__ */ u.jsxs("span", { style: Us, children: [
              " · ",
              h.file
            ] }),
            j && /* @__PURE__ */ u.jsx(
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
          /* @__PURE__ */ u.jsxs("div", { style: Ru, children: [
            /* @__PURE__ */ u.jsx(
              "button",
              {
                type: "button",
                style: Cr,
                onClick: () => {
                  h && (z(Pu(di(h.body))), d(!1));
                },
                disabled: !j,
                title: "Discard unsaved low-code edits and reload from source",
                children: "Revert"
              }
            ),
            /* @__PURE__ */ u.jsx(
              "button",
              {
                type: "button",
                style: {
                  ...Cr,
                  background: j ? "var(--bviz-accent)" : "var(--bviz-surface)",
                  color: j ? "#fff" : "var(--bviz-ink-muted)",
                  borderColor: j ? "var(--bviz-accent)" : "var(--bviz-border)"
                },
                onClick: () => {
                  !h || !t || (t(h, Ov(C)), d(!1));
                },
                disabled: !j || !t,
                title: "Splice the rebuilt body back into the source",
                children: "✓ Save"
              }
            ),
            /* @__PURE__ */ u.jsx(
              "button",
              {
                type: "button",
                style: Cr,
                onClick: () => {
                  j && !window.confirm("Discard your unsaved low-code edits?") || (y(null), d(!1));
                },
                title: "Return to the canvas (Esc)",
                children: "← Back"
              }
            )
          ] })
        ] }),
        /* @__PURE__ */ u.jsxs("div", { style: hy, children: [
          /* @__PURE__ */ u.jsx(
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
          /* @__PURE__ */ u.jsx(
            Kv,
            {
              draft: C,
              onChange: (E) => {
                z(E), d(!0);
              }
            }
          )
        ] }),
        /* @__PURE__ */ u.jsx("div", { style: my, children: t ? "Edit each statement, reorder with ▲▼, or use + to add a new line. Click Save to splice the rebuilt body back into the source. Block statements (if / while / etc.) are kept as raw text — structured form-field editing for each kind lands in M4." : "Read-only: the parent did not pass an onPatchBody callback." })
      ] })
    ] })
  ] });
}
const vy = {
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
function yy(e = "web") {
  return vy[e].map((t) => ({ ...t }));
}
function xy(e, t, n, r = "web") {
  return {
    getNativeBindingCapabilities: () => yy(r),
    createNativeBinding(i) {
      const o = by(e(), i);
      return o.files && t(o.files), o;
    },
    openNativeBindingSource: n
  };
}
function by(e, t) {
  const n = th(t.functionName, "nativeFunction"), r = t.params.trim(), i = t.returnType.trim() || "int", o = Jp(e), s = wy(o, n), l = t.targetFile || Iy(e), a = ky(t.language, n), c = t.language !== "ts" ? t.language : void 0, f = Cy(n, r, i, s, c);
  let p = Pn(e, l, (m, y) => {
    const C = Ey(m), z = y && C.trim().length > 0 ? C.endsWith(`
`) ? `
` : `

` : "";
    return C + z + f;
  });
  return t.language === "rust" ? (p = Vs(p, "rust"), p = eh(p, "rustbind/Cargo.toml", zy(o)), p = Pn(p, a, (m, y) => Qi(m, jy(s, r, i), y))) : t.language === "c" ? (p = Vs(p, "c"), p = Pn(p, a, (m, y) => Qi(m, Ny(s, r, i, !y), y))) : t.language === "js" ? (p = Vs(p, "js"), p = Pn(p, a, (m, y) => Qi(m, My(n, s, r), y))) : p = Pn(p, a, (m, y) => Qi(m, Ly(n, s, r, i), y)), { files: p, ballerinaFile: l, nativeSourcePath: a, symbol: s };
}
function wy(e, t) {
  return `bal_${e.replace(/\./g, "_")}_${nh(t)}`;
}
function ky(e, t) {
  const n = nh(t);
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
function Iu(e, t) {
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
function Sy(e, t, n) {
  if (n) {
    const r = e.find((i) => i.content.includes(n) && /^(rustbind|cbind|jsbind|tsbind)\//i.test(i.path));
    if (r) return r.path;
  }
  if (t === "rust" && e.some((r) => r.path === "rustbind/src/lib.rs")) return "rustbind/src/lib.rs";
  if (t === "c" && e.some((r) => r.path === "cbind/src/lib.c")) return "cbind/src/lib.c";
}
function Qi(e, t, n) {
  const r = n && e.trim().length > 0 ? e.endsWith(`
`) ? `
` : `

` : "";
  return e + r + t;
}
function Cy(e, t, n, r, i) {
  const o = n === "()" ? "" : ` returns ${n}`, s = i ? `, lang: "${i}"` : "";
  return `public function ${e}(${t})${o} = @runtime:bindFunction { name: "${r}"${s} } external;
`;
}
function Ey(e) {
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
function zy(e) {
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
function jy(e, t, n) {
  const r = Xp(t, "rust").join(", "), i = Py(n), o = $y(n);
  return `#[no_mangle]
pub extern "C" fn ${e}(${r})${i} {
${o}}
`;
}
function Ny(e, t, n, r) {
  const i = Xp(t, "c").join(", ") || "void", o = Ry(n), s = _y(n);
  return `${r ? `#include <stdint.h>

` : ""}${o} ${e}(${i}) {
${s}}
`;
}
function My(e, t, n) {
  const r = tc(n).join(", ");
  return `export function ${e}(${r}) {
  // Native binding symbol: ${t}
  return 0;
}
`;
}
function Ty(e) {
  const t = e.replace(/\./g, "-");
  return JSON.stringify({ name: `${t}-jsbind`, version: "0.1.0", type: "module", main: "dist/index.js", scripts: { build: 'node --input-type=module -e "" || npx esbuild src/index.js --bundle --outdir=dist --platform=node' } }, null, 2) + `
`;
}
function Ly(e, t, n, r) {
  const i = tc(n).map((o) => `${o}: unknown`).join(", ");
  return `export function ${e}(${i}): ${Au(r)} {
  // Native binding symbol: ${t}
  return 0 as ${Au(r)};
}
`;
}
function Xp(e, t) {
  return tc(e).map((n) => `${t === "rust" ? `${n}: i64` : `int64_t ${n}`}`);
}
function tc(e) {
  return e.trim() ? e.split(",").map((t, n) => {
    const i = t.trim().replace(/=.*/, "").trim().split(/\s+/);
    return th(i[i.length - 1] || `arg${n + 1}`, `arg${n + 1}`);
  }) : [];
}
function Py(e) {
  return e === "()" ? "" : " -> i64";
}
function $y(e) {
  return e === "()" ? `    // TODO: implement native logic.
` : `    // TODO: implement native logic.
    0
`;
}
function Ry(e) {
  return e === "()" ? "void" : "int64_t";
}
function _y(e) {
  return e === "()" ? `    /* TODO: implement native logic. */
` : `    /* TODO: implement native logic. */
    return 0;
`;
}
function Au(e) {
  return e === "()" ? "void" : e === "int" || e === "float" || e === "decimal" ? "number" : e === "boolean" ? "boolean" : e === "string" ? "string" : "unknown";
}
function Jp(e) {
  var r, i;
  const t = (r = e.find((o) => /(^|\/)Ballerina\.toml$/i.test(o.path))) == null ? void 0 : r.content, n = (i = t == null ? void 0 : t.match(/^\s*name\s*=\s*"([^"]+)"/m)) == null ? void 0 : i[1];
  return Dy(n || "main");
}
function Iy(e) {
  var t;
  return e.some((n) => n.path === "functions.bal") ? "functions.bal" : e.some((n) => n.path === "main.bal") ? "main.bal" : ((t = e.find((n) => /\.bal$/i.test(n.path))) == null ? void 0 : t.path) || "main.bal";
}
function eh(e, t, n) {
  return e.some((r) => r.path === t) ? e : [...e, { path: t, content: n }];
}
function Pn(e, t, n) {
  const r = e.findIndex((i) => i.path === t);
  return r < 0 ? [...e, { path: t, content: n("", !1) }] : e.map((i, o) => o === r ? { ...i, content: n(i.content, !0) } : i);
}
function Vs(e, t) {
  var i;
  const n = ((i = e.find((o) => /(^|\/)Ballerina\.toml$/i.test(o.path))) == null ? void 0 : i.path) || "Ballerina.toml";
  let r = Pn(e, n, (o) => Ay(o, t));
  return t === "js" && (r = eh(r, "jsbind/package.json", Ty(Jp(e)))), r;
}
function Ay(e, t) {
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
function th(e, t) {
  return e.trim().replace(/[^A-Za-z0-9_]/g, "_").replace(/^[^A-Za-z_]+/, "") || t;
}
function Dy(e) {
  return e.trim().replace(/[^A-Za-z0-9_.]/g, "_").replace(/^\.+|\.+$/g, "") || "main";
}
function nh(e) {
  return e.replace(/([a-z0-9])([A-Z])/g, "$1_$2").replace(/[^A-Za-z0-9]+/g, "_").replace(/^_+|_+$/g, "").toLowerCase() || "native_function";
}
const Du = /(^|\n)\s*((?:public\s+|isolated\s+|transactional\s+)*)service\s+(?:([A-Za-z_][\w]*)\s*\/)?\s*(\/(?:[\w\-./]*)?)\s*on\s+([^{]+)\{/g, Ou = /(^|\n)\s*(?:public\s+)?listener\s+([A-Za-z_][\w]*(?::[A-Za-z_][\w]*)?)\s+([A-Za-z_][\w]*)\s*=\s*([^;]+);/g, rh = /new\s+([A-Za-z_][\w]*(?::[A-Za-z_][\w]*)?)\s*\(([^)]*)\)/, Oy = /^#\s+(.+)$/m;
function ih(e) {
  const t = e.trim();
  return t ? t.split(",")[0].trim() : "";
}
function Fy(e) {
  const t = [];
  return /secureSocket|tls|ssl/i.test(e) && t.push("tls"), /auth/i.test(e) && t.push("auth"), /httpVersion/i.test(e) && t.push("http"), t;
}
function Wy(e, t) {
  return t ? `${e} ${t}` : e;
}
function By(e, t) {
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
    const a = l.match(rh);
    if (a) {
      const c = a[1], f = a[2] ?? "";
      n.push({
        source: "inline",
        label: Wy(c, ih(f))
      });
    } else {
      const c = l.replace(/[^A-Za-z0-9_]/g, ""), f = t.get(c);
      n.push({
        source: "named",
        name: c,
        label: f ? `${f.typeLabel} ${f.bind}` : c
      });
    }
  }
  return n;
}
function tr(e, ...t) {
  return [e, ...t].join(":");
}
function Hy(e, t) {
  for (const n of t)
    if (n.span.file === e.file && n.span.start < e.bodySpan.start && e.bodySpan.start < n.span.end)
      return n;
}
function Uy(e, t, n, r) {
  Ou.lastIndex = 0;
  let i;
  for (; (i = Ou.exec(t)) !== null; ) {
    const o = i[2], s = i[3], a = i[4].trim().match(rh), c = a ? ih(a[2] ?? "") : "", f = a ? Fy(a[2] ?? "") : [], p = i.index + i[1].length, m = i.index + i[0].length, y = {
      id: tr("listener", e, s),
      kind: "listener",
      name: s,
      typeLabel: o,
      bind: c,
      configChips: f,
      span: { file: e, start: p, end: m }
    };
    n.push(y), r.set(s, y);
  }
}
function Vy(e, t, n, r, i) {
  Du.lastIndex = 0;
  let o;
  for (; (o = Du.exec(t)) !== null; ) {
    const s = (o[2] ?? "").trim().split(/\s+/).filter(Boolean), l = o[3] || void 0, a = o[4] || "/", c = o[5].trim(), f = o.index + o[1].length, p = o.index + o[0].length - 1;
    let m = 1, y = p + 1;
    for (; y < t.length && m > 0; y++) {
      const j = t[y];
      j === "{" ? m++ : j === "}" && m--;
    }
    const C = y, z = By(c, n);
    for (let j = 0; j < z.length; j++) {
      const d = z[j];
      if (d.source !== "inline") continue;
      const h = {
        id: tr("listener", e, `anon-${f}-${j}`),
        kind: "listener",
        name: "",
        typeLabel: d.label.split(" ")[0],
        bind: d.label.split(" ").slice(1).join(" "),
        configChips: [],
        span: { file: e, start: f, end: f }
      };
      i.push(h), d.name = h.id;
    }
    r.push({
      id: tr("service", e, l ?? a ?? `svc-${f}`),
      kind: "service",
      basePath: a,
      declName: l,
      attached: z,
      qualifiers: s,
      methods: [],
      span: { file: e, start: f, end: C }
    });
  }
}
function Yi(e) {
  return /\.md$/i.test(e);
}
function Ky(e, t) {
  const n = t.match(Oy);
  return n ? n[1].trim() : e.replace(/^.*\//, "");
}
function Qy(e) {
  const t = [], n = /* @__PURE__ */ new Map(), r = [], i = [], o = [], s = [];
  for (const m of e)
    Yi(m.path) || Uy(m.path, m.content, r, n);
  for (const m of e)
    Yi(m.path) || Vy(
      m.path,
      m.content,
      n,
      t,
      i
    );
  for (const m of e)
    if (!Yi(m.path))
      for (const y of Kp(m.path, m.content)) {
        const C = Hy(y, t), z = {
          id: tr("fn", y.file, y.name, String(y.span.start)),
          kind: "function",
          name: y.name,
          signature: y.signature,
          qualifiers: y.modifiers,
          ownerService: C == null ? void 0 : C.id,
          body: y.body,
          span: { file: y.file, start: y.span.start, end: y.span.end },
          bodySpan: y.bodySpan,
          external: y.external,
          nativeSymbol: y.nativeSymbol,
          nativeLanguage: y.external ? Iu(e, y.nativeSymbol) : void 0,
          nativeSourcePath: y.external ? Sy(e, Iu(e, y.nativeSymbol), y.nativeSymbol) : void 0
        };
        o.push(z), C && C.methods.push(z.id);
      }
  for (const m of e)
    Yi(m.path) && s.push({
      id: tr("doc", m.path),
      kind: "doc",
      path: m.path,
      title: Ky(m.path, m.content),
      markdown: m.content,
      renderMode: "card"
    });
  const l = [], a = [...r, ...i];
  for (const m of t)
    for (const y of m.attached) {
      const C = y.source === "inline" ? y.name : tr("listener", m.span.file, y.name ?? ""), z = a.find((j) => j.id === C);
      z && l.push({ kind: "listener-attach", from: z.id, to: m.id });
    }
  const c = /* @__PURE__ */ new Map();
  for (const m of o) c.set(m.name, m);
  const f = /\b([A-Za-z_][\w]*)\s*\(/g;
  for (const m of o) {
    const y = di(m.body);
    f.lastIndex = 0;
    let C;
    const z = /* @__PURE__ */ new Set();
    for (; (C = f.exec(m.body)) !== null; ) {
      const j = C[1];
      if (j === m.name || z.has(j)) continue;
      const d = c.get(j);
      if (!d) continue;
      z.add(j);
      const h = new RegExp(`\\b${j}\\s*\\(`), v = y.findIndex((x) => h.test(x.text));
      l.push({
        kind: "call",
        from: m.id,
        to: d.id,
        symbol: j,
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
const oh = (...e) => e.filter((t, n, r) => !!t && t.trim() !== "" && r.indexOf(t) === n).join(" ").trim();
/**
 * @license lucide-react v1.14.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const Yy = (e) => e.replace(/([a-z0-9])([A-Z])/g, "$1-$2").toLowerCase();
/**
 * @license lucide-react v1.14.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const qy = (e) => e.replace(
  /^([A-Z])|[\s-_]+(\w)/g,
  (t, n, r) => r ? r.toUpperCase() : n.toLowerCase()
);
/**
 * @license lucide-react v1.14.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const Fu = (e) => {
  const t = qy(e);
  return t.charAt(0).toUpperCase() + t.slice(1);
};
/**
 * @license lucide-react v1.14.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
var Ks = {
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
const Gy = (e) => {
  for (const t in e)
    if (t.startsWith("aria-") || t === "role" || t === "title")
      return !0;
  return !1;
}, Zy = k.createContext({}), Xy = () => k.useContext(Zy), Jy = k.forwardRef(
  ({ color: e, size: t, strokeWidth: n, absoluteStrokeWidth: r, className: i = "", children: o, iconNode: s, ...l }, a) => {
    const {
      size: c = 24,
      strokeWidth: f = 2,
      absoluteStrokeWidth: p = !1,
      color: m = "currentColor",
      className: y = ""
    } = Xy() ?? {}, C = r ?? p ? Number(n ?? f) * 24 / Number(t ?? c) : n ?? f;
    return k.createElement(
      "svg",
      {
        ref: a,
        ...Ks,
        width: t ?? c ?? Ks.width,
        height: t ?? c ?? Ks.height,
        stroke: e ?? m,
        strokeWidth: C,
        className: oh("lucide", y, i),
        ...!o && !Gy(l) && { "aria-hidden": "true" },
        ...l
      },
      [
        ...s.map(([z, j]) => k.createElement(z, j)),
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
  const n = k.forwardRef(
    ({ className: r, ...i }, o) => k.createElement(Jy, {
      ref: o,
      iconNode: t,
      className: oh(
        `lucide-${Yy(Fu(e))}`,
        `lucide-${e}`,
        r
      ),
      ...i
    })
  );
  return n.displayName = Fu(e), n;
};
/**
 * @license lucide-react v1.14.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const e1 = [["path", { d: "m6 9 6 6 6-6", key: "qrunsl" }]], Wu = yt("chevron-down", e1);
/**
 * @license lucide-react v1.14.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const t1 = [["path", { d: "m9 18 6-6-6-6", key: "mthhwq" }]], n1 = yt("chevron-right", t1);
/**
 * @license lucide-react v1.14.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const r1 = [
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
], sh = yt("eye-off", r1);
/**
 * @license lucide-react v1.14.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const i1 = [
  [
    "path",
    {
      d: "M2.062 12.348a1 1 0 0 1 0-.696 10.75 10.75 0 0 1 19.876 0 1 1 0 0 1 0 .696 10.75 10.75 0 0 1-19.876 0",
      key: "1nclc0"
    }
  ],
  ["circle", { cx: "12", cy: "12", r: "3", key: "1v7zrd" }]
], lh = yt("eye", i1);
/**
 * @license lucide-react v1.14.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const o1 = [
  ["circle", { cx: "12", cy: "12", r: "10", key: "1mglay" }],
  ["path", { d: "M12 16v-4", key: "1dtifu" }],
  ["path", { d: "M12 8h.01", key: "e9boi3" }]
], s1 = yt("info", o1);
/**
 * @license lucide-react v1.14.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const l1 = [
  ["path", { d: "M15 3h6v6", key: "1q9fwt" }],
  ["path", { d: "m21 3-7 7", key: "1l2asr" }],
  ["path", { d: "m3 21 7-7", key: "tjx5ai" }],
  ["path", { d: "M9 21H3v-6", key: "wtvkvv" }]
], a1 = yt("maximize-2", l1);
/**
 * @license lucide-react v1.14.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const c1 = [["path", { d: "M5 12h14", key: "1ays0h" }]], u1 = yt("minus", c1);
/**
 * @license lucide-react v1.14.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const d1 = [
  [
    "path",
    {
      d: "M21.174 6.812a1 1 0 0 0-3.986-3.987L3.842 16.174a2 2 0 0 0-.5.83l-1.321 4.352a.5.5 0 0 0 .623.622l4.353-1.32a2 2 0 0 0 .83-.497z",
      key: "1a8usu"
    }
  ],
  ["path", { d: "m15 5 4 4", key: "1mk7zo" }]
], f1 = yt("pencil", d1);
/**
 * @license lucide-react v1.14.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const p1 = [
  ["path", { d: "M5 12h14", key: "1ays0h" }],
  ["path", { d: "M12 5v14", key: "s699le" }]
], h1 = yt("plus", p1);
/**
 * @license lucide-react v1.14.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const m1 = [
  ["path", { d: "M10 11v6", key: "nco0om" }],
  ["path", { d: "M14 11v6", key: "outv1u" }],
  ["path", { d: "M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6", key: "miytrc" }],
  ["path", { d: "M3 6h18", key: "d0wm0j" }],
  ["path", { d: "M8 6V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2", key: "e791ji" }]
], g1 = yt("trash-2", m1), fi = {
  icons: {
    collapse: /* @__PURE__ */ u.jsx(Wu, { size: 12 }),
    expand: /* @__PURE__ */ u.jsx(n1, { size: 12 }),
    hide: /* @__PURE__ */ u.jsx(sh, { size: 12 }),
    show: /* @__PURE__ */ u.jsx(lh, { size: 12 }),
    edit: /* @__PURE__ */ u.jsx(f1, { size: 12 }),
    delete: /* @__PURE__ */ u.jsx(g1, { size: 12 }),
    info: /* @__PURE__ */ u.jsx(s1, { size: 14 }),
    navChevron: /* @__PURE__ */ u.jsx(Wu, { size: 11 }),
    zoomOut: /* @__PURE__ */ u.jsx(u1, { size: 11 }),
    zoomIn: /* @__PURE__ */ u.jsx(h1, { size: 11 }),
    fitToScreen: /* @__PURE__ */ u.jsx(a1, { size: 11 })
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
}, ah = k.createContext(fi);
function nn() {
  return k.useContext(ah);
}
const nc = /* @__PURE__ */ new Map();
function ln(e) {
  nc.set(e.kind, e);
}
function an(e) {
  return nc.get(e);
}
function v1() {
  return Array.from(nc.values());
}
function y1(e, t, n) {
  if (n) {
    const s = e.findIndex((l) => l.path === n);
    if (s >= 0) {
      const a = e[s].content.endsWith(`
`) ? `
` : `

`;
      return e.map((c, f) => f === s ? { ...c, content: c.content + a + t } : c);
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
function x1(e, t, n) {
  return y1(e, `public function ${t}() returns error? {

}
`, n);
}
function b1(e, t) {
  const n = t.replace(/[^a-zA-Z0-9_-]/g, "_").toLowerCase();
  let r = `docs/${n}.md`;
  return e.some((i) => i.path === r) && (r = `docs/${n}_${Date.now()}.md`), [...e, { path: r, content: `# ${t}

Add your documentation here.
` }];
}
let Bu = !1;
function w1() {
  Bu || (Bu = !0, ln({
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
      stubGenerator: x1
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
      stubGenerator: b1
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
const Qs = /* @__PURE__ */ new Set([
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
]), Hu = /* @__PURE__ */ new Set([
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
function k1(e) {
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
  const r = /[^a-zA-Z0-9\s_]/.test(t), i = /^[a-zA-Z_][a-zA-Z0-9_]*$/.test(t), o = Qs.has(t);
  if (i && !o)
    return { displayName: t, sourceRef: t, isQuoted: !1, isKeyword: !1, isContextDependentKeyword: !1, hadSpecialChars: !1, isEmpty: !1 };
  if (r) {
    const z = t.split(/\s+/).filter(Boolean);
    let j = "", d = !1;
    for (const N of z) {
      let T = N.replace(/[^a-zA-Z0-9_]/g, (M) => `\\${M}`);
      if (d) {
        const M = T.search(/[a-zA-Z]/);
        M >= 0 ? j += T.slice(0, M) + T[M].toUpperCase() + T.slice(M + 1) : j += T;
      } else {
        if (T = T.replace(/^\d+/, ""), !T) continue;
        const M = T.search(/[a-zA-Z]/);
        M >= 0 ? j += T.slice(0, M) + T[M].toLowerCase() + T.slice(M + 1) : j += T, d = !0;
      }
    }
    if (!j) return n;
    const h = j.replace(/\\(.)/g, "$1"), v = /^\d/.test(j), x = Qs.has(h), E = Hu.has(h), b = v || x, S = b ? `'${j}` : j;
    return {
      displayName: h,
      sourceRef: S,
      isQuoted: b,
      isKeyword: x,
      isContextDependentKeyword: E,
      hadSpecialChars: !0,
      isEmpty: !1
    };
  }
  const s = [];
  for (const z of t.split(/\s+/)) {
    if (!z) continue;
    const j = z.split(/[^a-zA-Z0-9]+/).filter(Boolean);
    for (const d of j) s.push(d);
  }
  if (!s.length) return n;
  let l = "", a = !1;
  for (const z of s)
    /^\d+$/.test(z) ? a && (l += z) : a ? l += z.charAt(0).toUpperCase() + z.slice(1).toLowerCase() : (l += z.charAt(0).toLowerCase() + z.slice(1).toLowerCase(), a = !0);
  if (!l) return n;
  const c = Qs.has(l), f = Hu.has(l), p = /^\d/.test(l), m = c || p, y = m ? `'${l}` : l;
  return {
    displayName: l,
    sourceRef: y,
    isQuoted: m,
    isKeyword: c,
    isContextDependentKeyword: f,
    hadSpecialChars: !1,
    isEmpty: !1
  };
}
function S1(e) {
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
function C1() {
  let e = document.getElementById("bviz-dialog-root");
  return e || (e = document.createElement("div"), e.id = "bviz-dialog-root", e.style.cssText = "position:fixed;inset:0;pointer-events:none;z-index:2147483647", document.body.appendChild(e)), e;
}
function E1(e, t = []) {
  const n = k.useMemo(() => k1(e), [e]), r = k.useMemo(
    () => !n.isEmpty && t.some((i) => i === n.sourceRef || i === n.displayName),
    [n, t]
  );
  return { resolved: n, isConflict: r };
}
const $n = {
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
function Uu({ text: e, scheme: t }) {
  const n = $n.badge[t];
  return /* @__PURE__ */ u.jsx("span", { style: {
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
function z1({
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
  }), l = /* @__PURE__ */ u.jsx("div", { style: { marginTop: 6, fontSize: 11, opacity: 0.9 }, children: "💡 As a best practice, avoid using reserved keywords as function names and special characters, as they can lead to errors in downstream processing and systems." });
  return /* @__PURE__ */ u.jsxs("div", { style: { display: "flex", flexDirection: "column", gap: 6, fontSize: 12 }, children: [
    /* @__PURE__ */ u.jsxs("div", { style: r, children: [
      /* @__PURE__ */ u.jsx("span", { style: i, children: "Display name" }),
      /* @__PURE__ */ u.jsx("code", { style: { ...o, color: "var(--bviz-ink, #222)" }, children: e.displayName }),
      e.hadSpecialChars && /* @__PURE__ */ u.jsx(Uu, { text: "has special chars", scheme: "special" })
    ] }),
    (e.isQuoted || e.hadSpecialChars) && e.sourceRef !== e.displayName && /* @__PURE__ */ u.jsxs("div", { style: r, children: [
      /* @__PURE__ */ u.jsx("span", { style: i, children: "Source code ref" }),
      /* @__PURE__ */ u.jsx("code", { style: { ...o, color: $n.kwWarn }, children: e.sourceRef }),
      e.isQuoted && /* @__PURE__ */ u.jsx(Uu, { text: "quoted identifier", scheme: "keyword" })
    ] }),
    e.isKeyword && !e.isContextDependentKeyword && /* @__PURE__ */ u.jsxs("div", { style: s($n.kwWarn), children: [
      "⚠ ",
      /* @__PURE__ */ u.jsx("strong", { children: e.displayName }),
      " is a reserved keyword. In source code it must be written as",
      " ",
      /* @__PURE__ */ u.jsx("code", { style: { fontFamily: n }, children: e.sourceRef }),
      " ",
      "(quoted identifier — note the leading",
      " ",
      /* @__PURE__ */ u.jsx("code", { style: { fontFamily: n }, children: "'" }),
      ").",
      l
    ] }),
    e.isContextDependentKeyword && /* @__PURE__ */ u.jsxs("div", { style: s($n.kwWarn), children: [
      "ℹ ",
      /* @__PURE__ */ u.jsx("strong", { children: e.displayName }),
      " is a context-dependent keyword. Using it as ",
      /* @__PURE__ */ u.jsx("code", { style: { fontFamily: n }, children: e.sourceRef }),
      " (quoted identifier) avoids ambiguity.",
      l
    ] }),
    e.hadSpecialChars && /* @__PURE__ */ u.jsxs("div", { style: s($n.kwWarn), children: [
      "⚠ Special characters are escaped with",
      " ",
      /* @__PURE__ */ u.jsx("code", { style: { fontFamily: n }, children: "\\" }),
      " in the source code reference. Your function will be declared as",
      " ",
      /* @__PURE__ */ u.jsx("code", { style: { fontFamily: n }, children: e.sourceRef }),
      ".",
      l
    ] }),
    t && /* @__PURE__ */ u.jsxs("div", { style: s($n.warn), children: [
      "⚠ ",
      /* @__PURE__ */ u.jsx("code", { style: { fontFamily: n }, children: e.sourceRef }),
      " is already defined in this project. Choose a different name."
    ] })
  ] });
}
const Ln = {
  warn: "#e53935",
  // conflicts only
  info: "#0277bd"
};
function Vu({
  title: e,
  label: t,
  labelExample: n,
  defaultValue: r = "",
  placeholder: i = "",
  inputMode: o = "name",
  existingNames: s = [],
  namingHelp: l,
  namingHelpTitle: a,
  destinationFiles: c = [],
  defaultDestination: f,
  destinationHelp: p,
  onConfirm: m,
  onCancel: y
}) {
  const { labels: C } = nn(), [z, j] = k.useState(r), [d, h] = k.useState(!1), [v, x] = k.useState(!1), [E, b] = k.useState(f ?? c[0] ?? ""), S = k.useRef(null);
  k.useEffect(() => {
    var A;
    (A = S.current) == null || A.select();
  }, []), k.useEffect(() => {
    const A = (F) => {
      F.key === "Escape" && y();
    };
    return document.addEventListener("keydown", A), () => document.removeEventListener("keydown", A);
  }, [y]);
  const N = o === "describe" ? z : z.trim(), { resolved: T, isConflict: M } = E1(
    o === "describe" ? N : "",
    s
  ), D = o === "name" ? {
    displayName: z.trim(),
    sourceRef: z.trim(),
    isQuoted: !1,
    isKeyword: !1,
    isContextDependentKeyword: !1,
    hadSpecialChars: !1,
    isEmpty: !z.trim()
  } : T, V = o === "name" ? !D.isEmpty && s.includes(D.sourceRef) : M, W = !D.isEmpty, U = () => {
    W && m(D.sourceRef, E || void 0);
  }, I = o === "describe" && !D.isEmpty;
  return Up.createPortal(
    /* @__PURE__ */ u.jsx(
      "div",
      {
        style: { position: "absolute", inset: 0, background: "rgba(0,0,0,0.38)", display: "flex", alignItems: "center", justifyContent: "center", pointerEvents: "auto" },
        onMouseDown: (A) => {
          A.target === A.currentTarget && y();
        },
        children: /* @__PURE__ */ u.jsxs(
          "div",
          {
            style: { background: "#fff", border: "1px solid var(--bviz-border)", borderRadius: 14, padding: "28px 32px 24px", width: 460, maxWidth: "93vw", boxShadow: "0 12px 48px rgba(0,0,0,0.26)", fontFamily: "system-ui, sans-serif", display: "flex", flexDirection: "column", gap: 16 },
            onKeyDown: (A) => {
              A.key === "Enter" && (A.preventDefault(), U());
            },
            children: [
              /* @__PURE__ */ u.jsx("div", { style: { fontSize: 17, fontWeight: 700, color: "var(--bviz-ink)", letterSpacing: -0.2 }, children: e }),
              /* @__PURE__ */ u.jsxs("div", { children: [
                /* @__PURE__ */ u.jsxs("div", { style: { display: "flex", alignItems: "baseline", gap: 6, marginBottom: 7 }, children: [
                  /* @__PURE__ */ u.jsx("label", { style: { fontSize: 12, fontWeight: 600, color: "var(--bviz-ink-muted)", letterSpacing: 0.3 }, children: t }),
                  n && /* @__PURE__ */ u.jsx("span", { style: { fontSize: 11, color: "var(--bviz-ink-muted)", fontStyle: "italic" }, children: n }),
                  l && /* @__PURE__ */ u.jsx(
                    "button",
                    {
                      type: "button",
                      title: a ?? "Naming best practices",
                      onClick: () => h((A) => !A),
                      style: { marginLeft: "auto", fontSize: 11, fontWeight: 700, width: 18, height: 18, borderRadius: "50%", border: `1.5px solid ${d ? "var(--bviz-accent)" : "var(--bviz-border)"}`, background: d ? "var(--bviz-accent)" : "transparent", color: d ? "#fff" : "var(--bviz-ink-muted)", cursor: "pointer", lineHeight: 1, display: "flex", alignItems: "center", justifyContent: "center", flexShrink: 0 },
                      children: "i"
                    }
                  )
                ] }),
                d && l && /* @__PURE__ */ u.jsxs("div", { style: { marginBottom: 10, padding: "10px 13px", background: "#f0f7ff", borderRadius: 8, border: "1px solid #bbdefb", fontSize: 12, color: Ln.info, lineHeight: 1.6 }, children: [
                  /* @__PURE__ */ u.jsx("strong", { style: { display: "block", marginBottom: 4, fontSize: 12 }, children: a ?? "Naming best practices" }),
                  l
                ] }),
                /* @__PURE__ */ u.jsx(
                  "input",
                  {
                    ref: S,
                    type: "text",
                    value: z,
                    placeholder: i,
                    onChange: (A) => j(A.target.value),
                    style: { display: "block", width: "100%", boxSizing: "border-box", padding: "10px 13px", borderRadius: 8, border: `1.5px solid ${V ? Ln.warn : "var(--bviz-border)"}`, background: "#fff", color: "var(--bviz-ink)", fontSize: 14, fontFamily: "var(--bviz-mono)", outline: "none" },
                    autoFocus: !0,
                    spellCheck: !1,
                    autoComplete: "off"
                  }
                )
              ] }),
              I && /* @__PURE__ */ u.jsx("div", { style: { background: "var(--bviz-surface-alt, #f5f5f5)", borderRadius: 8, padding: "10px 13px" }, children: /* @__PURE__ */ u.jsx(z1, { resolved: D, isConflict: V }) }),
              !I && V && /* @__PURE__ */ u.jsxs("div", { style: { fontSize: 12, color: Ln.warn, fontWeight: 500, marginTop: -8 }, children: [
                "⚠ '",
                D.sourceRef,
                "' is already defined in this project."
              ] }),
              c.length > 0 && /* @__PURE__ */ u.jsxs("div", { children: [
                /* @__PURE__ */ u.jsxs("div", { style: { display: "flex", alignItems: "center", gap: 6, marginBottom: 7 }, children: [
                  /* @__PURE__ */ u.jsx("label", { style: { fontSize: 12, fontWeight: 600, color: "var(--bviz-ink-muted)", letterSpacing: 0.3 }, children: "Destination" }),
                  p && /* @__PURE__ */ u.jsx(
                    "button",
                    {
                      type: "button",
                      title: "Destination help",
                      onClick: () => x((A) => !A),
                      style: { fontSize: 11, fontWeight: 700, width: 18, height: 18, borderRadius: "50%", border: `1.5px solid ${v ? "var(--bviz-accent)" : "var(--bviz-border)"}`, background: v ? "var(--bviz-accent)" : "transparent", color: v ? "#fff" : "var(--bviz-ink-muted)", cursor: "pointer", lineHeight: 1, display: "flex", alignItems: "center", justifyContent: "center", flexShrink: 0 },
                      children: "i"
                    }
                  )
                ] }),
                v && p && /* @__PURE__ */ u.jsx("div", { style: { marginBottom: 8, padding: "9px 12px", background: "#f0f7ff", borderRadius: 8, border: "1px solid #bbdefb", fontSize: 12, color: Ln.info, lineHeight: 1.6 }, children: p }),
                /* @__PURE__ */ u.jsx(
                  "select",
                  {
                    value: E,
                    onChange: (A) => b(A.target.value),
                    style: { display: "block", width: "100%", boxSizing: "border-box", padding: "9px 13px", borderRadius: 8, border: "1.5px solid var(--bviz-border)", background: "#fff", color: "var(--bviz-ink)", fontSize: 13, fontFamily: "var(--bviz-mono)", cursor: "pointer", outline: "none" },
                    children: c.map((A) => /* @__PURE__ */ u.jsx("option", { value: A, children: A }, A))
                  }
                )
              ] }),
              /* @__PURE__ */ u.jsxs("div", { style: { display: "flex", gap: 8, justifyContent: "flex-end", marginTop: 4 }, children: [
                /* @__PURE__ */ u.jsx(
                  "button",
                  {
                    type: "button",
                    onClick: y,
                    style: { padding: "8px 22px", fontSize: 13, fontWeight: 600, borderRadius: 8, cursor: "pointer", fontFamily: "inherit", border: "1.5px solid var(--bviz-border)", background: "var(--bviz-surface-alt)", color: "var(--bviz-ink)", lineHeight: 1.4 },
                    children: C.cancel
                  }
                ),
                /* @__PURE__ */ u.jsx(
                  "button",
                  {
                    type: "button",
                    onClick: U,
                    disabled: !W,
                    style: { padding: "8px 22px", fontSize: 13, fontWeight: 600, borderRadius: 8, cursor: W ? "pointer" : "not-allowed", fontFamily: "inherit", border: `1.5px solid ${V ? Ln.warn : "var(--bviz-accent)"}`, background: V ? Ln.warn : "var(--bviz-accent)", color: "#fff", lineHeight: 1.4, opacity: W ? 1 : 0.5 },
                    children: C.add
                  }
                )
              ] })
            ]
          }
        )
      }
    ),
    C1()
  );
}
const j1 = (e, t, n) => ({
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
  onDrag: c,
  onCollapse: f,
  onOrientationChange: p,
  onHide: m,
  onShow: y,
  children: C
}) {
  const { icons: z, labels: j } = nn(), d = k.useRef(null), [h, v] = k.useState(t), [x, E] = k.useState(n), [b, S] = k.useState(i), N = k.useRef(t), T = k.useRef(n);
  (N.current !== t || T.current !== n) && (N.current = t, T.current = n, v(t), E(n));
  const M = k.useRef(i);
  M.current !== i && (M.current = i, S(i));
  const D = k.useCallback((w) => {
    let L = w.target;
    for (; L && L !== w.currentTarget; ) {
      if (L.tagName === "BUTTON" || L.tagName === "INPUT" || L.tagName === "SELECT" || L.tagName === "A") return;
      L = L.parentElement;
    }
    w.currentTarget.setPointerCapture(w.pointerId), d.current = { startPx: w.clientX, startPy: w.clientY, origX: h, origY: x }, w.preventDefault();
  }, [h, x]), V = k.useCallback((w) => {
    if (!d.current) return;
    const L = w.clientX - d.current.startPx, _ = w.clientY - d.current.startPy, $ = d.current.origX + L, B = d.current.origY + _;
    v($), E(B), c == null || c(e, $, B);
  }, [e, c]), W = k.useCallback((w) => {
    if (!d.current) return;
    const L = w.clientX - d.current.startPx, _ = w.clientY - d.current.startPy, $ = d.current.origX + L, B = d.current.origY + _;
    d.current = null, v($), E(B), a(e, $, B);
  }, [e, a]), U = (w) => w.stopPropagation(), I = (w) => {
    w.stopPropagation();
    const L = !b;
    S(L), f(e, L);
  }, A = (w) => {
    w.stopPropagation(), p == null || p(e, s === "ttb" ? "ltr" : "ttb");
  }, F = j1(o, b, o ? void 0 : l);
  return /* @__PURE__ */ u.jsxs(
    "div",
    {
      className: "mv2-no-drag",
      style: { position: "absolute", left: h, top: x, touchAction: "none", userSelect: "none", WebkitUserSelect: "none", paddingBottom: b ? 2 : 0 },
      onPointerDown: D,
      onPointerMove: V,
      onPointerUp: W,
      onPointerCancel: W,
      onDragStart: (w) => {
        w.preventDefault(), w.stopPropagation();
      },
      children: [
        /* @__PURE__ */ u.jsxs("div", { style: F, children: [
          /* @__PURE__ */ u.jsx("span", { style: { flex: 1, overflow: "hidden", textOverflow: "ellipsis", whiteSpace: "nowrap", paddingRight: 4 }, children: r }),
          /* @__PURE__ */ u.jsx(
            "button",
            {
              type: "button",
              style: Er,
              onPointerDown: U,
              onClick: I,
              title: b ? j.expand : j.collapse,
              children: b ? z.expand : z.collapse
            }
          ),
          s && p && /* @__PURE__ */ u.jsx(
            "button",
            {
              type: "button",
              style: Er,
              onPointerDown: U,
              onClick: A,
              title: s === "ttb" ? "Arrange left to right" : "Arrange top to bottom",
              children: s === "ttb" ? "↔" : "↕"
            }
          ),
          o ? /* @__PURE__ */ u.jsx(
            "button",
            {
              type: "button",
              style: { ...Er, color: "#f9a825", opacity: 1 },
              onPointerDown: U,
              onClick: (w) => {
                w.stopPropagation(), y == null || y(e);
              },
              title: j.permanentlyShow,
              children: z.show
            }
          ) : /* @__PURE__ */ u.jsx(
            "button",
            {
              type: "button",
              style: Er,
              onPointerDown: U,
              onClick: (w) => {
                w.stopPropagation(), m(e);
              },
              title: j.hideNode,
              children: z.hide
            }
          ),
          /* @__PURE__ */ u.jsx(
            "button",
            {
              type: "button",
              style: { ...Er, cursor: "not-allowed", opacity: 0.3 },
              onPointerDown: U,
              onClick: (w) => w.stopPropagation(),
              title: j.editComingSoon,
              children: z.edit
            }
          )
        ] }),
        !b && C
      ]
    }
  );
}
const N1 = {
  padding: "3px 10px",
  fontSize: 11,
  borderRadius: 5,
  border: "1px solid var(--bviz-border)",
  background: "transparent",
  color: "var(--bviz-ink-muted)",
  cursor: "pointer",
  fontFamily: "inherit"
}, M1 = ["Project", "Listeners", "Services", "Business Logic", "Docs", "Meta"];
function T1({
  items: e,
  onNavigate: t
}) {
  const { icons: n, labels: r } = nn(), [i, o] = k.useState(!1), s = k.useRef(null);
  k.useEffect(() => {
    if (!i) return;
    const a = (c) => {
      s.current && !s.current.contains(c.target) && o(!1);
    };
    return document.addEventListener("mousedown", a), () => document.removeEventListener("mousedown", a);
  }, [i]);
  const l = k.useMemo(() => {
    const a = /* @__PURE__ */ new Map();
    for (const c of e) {
      const f = a.get(c.category) ?? [];
      f.push(c), a.set(c.category, f);
    }
    return a;
  }, [e]);
  return /* @__PURE__ */ u.jsxs("div", { ref: s, style: { position: "relative" }, children: [
    /* @__PURE__ */ u.jsxs(
      "button",
      {
        type: "button",
        style: { ...N1, display: "flex", alignItems: "center", gap: 4 },
        onClick: () => o((a) => !a),
        title: r.navigateToNode,
        children: [
          r.goTo,
          " ",
          n.navChevron
        ]
      }
    ),
    i && /* @__PURE__ */ u.jsx("div", { style: {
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
    }, children: M1.map((a, c) => {
      const f = l.get(a);
      return f != null && f.length ? /* @__PURE__ */ u.jsxs("div", { children: [
        /* @__PURE__ */ u.jsx("div", { style: {
          padding: "4px 12px 2px",
          fontSize: 10,
          fontWeight: 700,
          letterSpacing: 0.5,
          textTransform: "uppercase",
          color: "var(--bviz-ink-muted)",
          borderTop: c > 0 ? "1px solid var(--bviz-border)" : void 0,
          marginTop: c > 0 ? 4 : 0
        }, children: a }),
        f.map((p) => /* @__PURE__ */ u.jsxs(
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
              color: p.hidden ? "var(--bviz-ink-muted)" : "var(--bviz-ink)",
              fontFamily: "inherit",
              fontSize: 12
            },
            onClick: () => {
              o(!1), t(p.id, p.hidden);
            },
            title: p.hidden ? "Hidden — click to peek" : "Scroll to node",
            children: [
              p.hidden ? /* @__PURE__ */ u.jsx(sh, { size: 11, style: { flexShrink: 0, opacity: 0.5 } }) : /* @__PURE__ */ u.jsx(lh, { size: 11, style: { flexShrink: 0, opacity: 0.5 } }),
              /* @__PURE__ */ u.jsx("span", { style: { overflow: "hidden", textOverflow: "ellipsis", whiteSpace: "nowrap", flex: 1 }, children: p.label }),
              p.hidden && /* @__PURE__ */ u.jsx("span", { style: { fontSize: 9, opacity: 0.6, flexShrink: 0 }, children: "hidden" })
            ]
          },
          p.id
        ))
      ] }, a) : null;
    }) })
  ] });
}
const L1 = `BViz — Ballerina Visual Editor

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
function Ku() {
  const { icons: e, labels: t } = nn(), [n, r] = k.useState(!1);
  return /* @__PURE__ */ u.jsxs(u.Fragment, { children: [
    /* @__PURE__ */ u.jsx(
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
    n && /* @__PURE__ */ u.jsxs("div", { style: {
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
      /* @__PURE__ */ u.jsx(
        "button",
        {
          type: "button",
          style: { position: "absolute", top: 6, right: 8, background: "transparent", border: "none", cursor: "pointer", fontSize: 14, color: "var(--bviz-ink-muted)" },
          onClick: () => r(!1),
          children: "×"
        }
      ),
      L1
    ] })
  ] });
}
const bi = {
  background: "var(--bviz-surface)",
  border: "1.5px solid var(--bviz-border)",
  borderRadius: 12,
  boxShadow: "0 2px 6px rgba(0,0,0,0.05)",
  fontFamily: "var(--bviz-mono)",
  fontSize: 12,
  color: "var(--bviz-ink)",
  overflow: "hidden"
}, as = {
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
}, cs = {
  padding: "10px 12px",
  display: "flex",
  flexDirection: "column",
  gap: 6
}, ch = {
  display: "inline-block",
  padding: "2px 6px",
  borderRadius: 6,
  background: "var(--bviz-surface-alt)",
  border: "1px solid var(--bviz-border)",
  fontSize: 10,
  color: "var(--bviz-ink-muted)"
}, rc = {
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
}, ic = {
  padding: "8px 14px",
  borderBottom: "1px solid var(--bviz-border)",
  background: "var(--bviz-surface-alt)",
  display: "flex",
  alignItems: "center",
  gap: 8,
  fontSize: 11,
  color: "var(--bviz-ink-muted)"
}, oc = {
  padding: "12px 14px",
  display: "flex",
  flexDirection: "column",
  gap: 8
};
function P1(e) {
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
function Qu({ file: e, compact: t }) {
  const n = k.useMemo(() => P1(e.content), [e.content]);
  return /* @__PURE__ */ u.jsxs(
    "div",
    {
      style: {
        ...rc,
        borderColor: "#1976d2",
        background: "linear-gradient(180deg,#f0f7ff 0%,var(--bviz-surface-alt) 100%)",
        borderRadius: t ? "0 0 10px 10px" : 12,
        borderTop: t ? "none" : void 0
      },
      children: [
        !t && /* @__PURE__ */ u.jsxs("div", { style: ic, children: [
          /* @__PURE__ */ u.jsx("span", { children: "📦" }),
          /* @__PURE__ */ u.jsx("span", { children: "Ballerina.toml" })
        ] }),
        /* @__PURE__ */ u.jsx("div", { style: oc, children: ["name", "org", "version"].map(
          (r) => n[r] && /* @__PURE__ */ u.jsxs("div", { style: { display: "flex", gap: 8, fontSize: 12, alignItems: "baseline" }, children: [
            /* @__PURE__ */ u.jsx("span", { style: { color: "var(--bviz-ink-muted)", minWidth: 54 }, children: r }),
            /* @__PURE__ */ u.jsx("strong", { children: n[r] })
          ] }, r)
        ) })
      ]
    }
  );
}
function Yu({ file: e, compact: t }) {
  var o;
  const n = ((o = e.content.match(/^#\s+(.+)$/m)) == null ? void 0 : o[1]) ?? e.path.replace(/^.*\//, ""), r = e.content.replace(/^#.+$/m, "").trim(), i = r.slice(0, 180) + (r.length > 180 ? "…" : "");
  return /* @__PURE__ */ u.jsxs(
    "div",
    {
      style: {
        ...rc,
        borderColor: "#c8a000",
        background: "linear-gradient(180deg,#fffdf3 0%,var(--bviz-surface-alt) 100%)",
        borderRadius: t ? "0 0 10px 10px" : 12,
        borderTop: t ? "none" : void 0
      },
      children: [
        !t && /* @__PURE__ */ u.jsxs("div", { style: ic, children: [
          /* @__PURE__ */ u.jsx("span", { children: "📄" }),
          /* @__PURE__ */ u.jsx("span", { children: e.path.replace(/^.*\//, "") })
        ] }),
        /* @__PURE__ */ u.jsxs("div", { style: oc, children: [
          /* @__PURE__ */ u.jsx("strong", { style: { fontSize: 13, fontFamily: "system-ui, sans-serif" }, children: n }),
          i && /* @__PURE__ */ u.jsx("div", { style: { fontSize: 11, color: "var(--bviz-ink-muted)", fontFamily: "system-ui, sans-serif", lineHeight: 1.5, whiteSpace: "pre-wrap" }, children: i })
        ] })
      ]
    }
  );
}
const $1 = {
  ...rc,
  borderColor: "#43a047",
  borderWidth: 2,
  background: "linear-gradient(180deg,#f1fff3 0%,var(--bviz-surface-alt) 100%)",
  minWidth: 270,
  maxWidth: 380
}, R1 = {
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
}, Ys = {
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
function qu({
  wizards: e = [],
  nativeCapabilities: t = [],
  onAddNativeBinding: n,
  compact: r
}) {
  const { whatsNext: i } = nn(), [o, s] = k.useState(null), l = (a, c) => ({
    ...R1,
    background: c && o === a ? "#e8f5e9" : "var(--bviz-surface)",
    opacity: c ? 1 : 0.45,
    cursor: c ? "pointer" : "not-allowed",
    color: c ? "var(--bviz-ink)" : "var(--bviz-ink-muted)",
    transition: "background 0.12s"
  });
  return /* @__PURE__ */ u.jsxs("div", { style: { ...$1, borderRadius: r ? "0 0 10px 10px" : 12, borderTop: r ? "none" : void 0 }, children: [
    !r && /* @__PURE__ */ u.jsxs(
      "div",
      {
        style: {
          ...ic,
          background: "linear-gradient(90deg,#e8f5e9 0%,var(--bviz-surface-alt) 100%)",
          fontWeight: 700,
          fontSize: 12,
          color: "var(--bviz-ink)"
        },
        children: [
          /* @__PURE__ */ u.jsx("span", { children: i.headerEmoji }),
          /* @__PURE__ */ u.jsx("span", { children: i.header })
        ]
      }
    ),
    /* @__PURE__ */ u.jsxs("div", { style: { ...oc, gap: 6, fontFamily: "system-ui, sans-serif" }, children: [
      /* @__PURE__ */ u.jsx("div", { style: { fontSize: 11, color: "var(--bviz-ink-muted)", marginBottom: 2 }, children: i.subtitle }),
      /* @__PURE__ */ u.jsx("div", { style: { fontSize: 11, fontWeight: 700, color: "var(--bviz-ink)", marginTop: 2 }, children: "Basic" }),
      e.map((a) => /* @__PURE__ */ u.jsx(
        "button",
        {
          type: "button",
          style: l(a.kind, !!a.onAdd),
          onClick: a.onAdd,
          disabled: !a.onAdd,
          title: a.buttonTooltip,
          onMouseEnter: () => s(a.kind),
          onMouseLeave: () => s(null),
          children: /* @__PURE__ */ u.jsx("span", { children: a.buttonLabel })
        },
        a.kind
      )),
      /* @__PURE__ */ u.jsxs(
        "button",
        {
          type: "button",
          style: l("durable", !1),
          disabled: !0,
          onMouseEnter: () => s("durable"),
          onMouseLeave: () => s(null),
          children: [
            /* @__PURE__ */ u.jsx("span", { children: i.addDurableWorkflow }),
            /* @__PURE__ */ u.jsx("span", { style: Ys, children: i.comingSoon })
          ]
        }
      ),
      /* @__PURE__ */ u.jsx("div", { style: { borderTop: "1px solid var(--bviz-border)", marginTop: 6, paddingTop: 8, fontSize: 11, fontWeight: 700, color: "var(--bviz-ink)" }, children: "Advanced" }),
      /* @__PURE__ */ u.jsx(
        "button",
        {
          type: "button",
          style: l("native-binding", !!n),
          onClick: n,
          disabled: !n,
          title: t.length > 0 ? "Add a native binding function" : "Native bindings are not available in this host",
          onMouseEnter: () => s("native-binding"),
          onMouseLeave: () => s(null),
          children: /* @__PURE__ */ u.jsx("span", { children: "Add Native Binding" })
        }
      ),
      t.length > 0 && /* @__PURE__ */ u.jsx("div", { style: { display: "flex", flexWrap: "wrap", gap: 4, marginBottom: 2 }, children: t.map((a) => /* @__PURE__ */ u.jsx(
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
      /* @__PURE__ */ u.jsx("div", { style: { borderTop: "1px solid var(--bviz-border)", marginTop: 4, paddingTop: 8, fontSize: 11, color: "var(--bviz-ink-muted)" }, children: i.createFromTemplate }),
      /* @__PURE__ */ u.jsxs(
        "button",
        {
          type: "button",
          style: l("http", !1),
          disabled: !0,
          onMouseEnter: () => s("http"),
          onMouseLeave: () => s(null),
          children: [
            /* @__PURE__ */ u.jsx("span", { children: i.httpDispatcher }),
            /* @__PURE__ */ u.jsx("span", { style: Ys, children: i.comingSoon })
          ]
        }
      ),
      /* @__PURE__ */ u.jsxs(
        "button",
        {
          type: "button",
          style: l("msg", !1),
          disabled: !0,
          onMouseEnter: () => s("msg"),
          onMouseLeave: () => s(null),
          children: [
            /* @__PURE__ */ u.jsx("span", { children: i.messageProcessor }),
            /* @__PURE__ */ u.jsx("span", { style: Ys, children: i.comingSoon })
          ]
        }
      )
    ] })
  ] });
}
const _1 = {
  ...bi,
  border: "1.5px dashed var(--bviz-accent)",
  minWidth: 320
}, I1 = {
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
  return /* @__PURE__ */ u.jsxs("div", { style: { ..._1, borderRadius: i ? "0 0 10px 10px" : 12, borderTop: i ? "none" : void 0 }, "data-node-id": n.id, children: [
    !i && /* @__PURE__ */ u.jsxs("div", { style: as, children: [
      /* @__PURE__ */ u.jsx("span", { children: "service" }),
      /* @__PURE__ */ u.jsx("span", { style: { color: "var(--bviz-accent)", textTransform: "none" }, children: n.basePath }),
      /* @__PURE__ */ u.jsx("span", { style: { flex: 1 } }),
      n.qualifiers.map((o) => /* @__PURE__ */ u.jsx("span", { style: ch, children: o }, o))
    ] }),
    /* @__PURE__ */ u.jsx("div", { style: cs, children: r.length === 0 ? /* @__PURE__ */ u.jsx("span", { style: { color: "var(--bviz-ink-muted)", fontStyle: "italic" }, children: t.noMethods }) : r.map((o) => /* @__PURE__ */ u.jsxs("div", { style: I1, children: [
      /* @__PURE__ */ u.jsx("strong", { style: { color: "var(--bviz-accent)" }, children: o.name }),
      /* @__PURE__ */ u.jsx("span", { style: { color: "var(--bviz-ink-muted)", fontSize: 11 }, children: o.signature.replace(/^function\s+/, "") })
    ] }, o.id)) })
  ] });
}
const A1 = {
  ...bi,
  minWidth: 200
};
function D1({ node: e, compact: t }) {
  return /* @__PURE__ */ u.jsxs("div", { style: { ...A1, borderRadius: t ? "0 0 10px 10px" : 12, borderTop: t ? "none" : void 0 }, "data-node-id": e.id, children: [
    !t && /* @__PURE__ */ u.jsxs("div", { style: as, children: [
      /* @__PURE__ */ u.jsx("span", { children: "listener" }),
      e.name && /* @__PURE__ */ u.jsx("span", { style: { color: "var(--bviz-ink)", textTransform: "none" }, children: e.name })
    ] }),
    /* @__PURE__ */ u.jsxs("div", { style: cs, children: [
      /* @__PURE__ */ u.jsxs("div", { style: { display: "flex", gap: 6, alignItems: "baseline" }, children: [
        /* @__PURE__ */ u.jsx("strong", { children: e.typeLabel }),
        e.bind && /* @__PURE__ */ u.jsx("span", { style: { color: "var(--bviz-ink-muted)" }, children: e.bind })
      ] }),
      e.configChips.length > 0 && /* @__PURE__ */ u.jsx("div", { style: { display: "flex", gap: 4, flexWrap: "wrap" }, children: e.configChips.map((n) => /* @__PURE__ */ u.jsx("span", { style: ch, children: n }, n)) })
    ] })
  ] });
}
const O1 = { ...bi, minWidth: 320 }, F1 = { ...bi, minWidth: 190, width: "100%" }, W1 = {
  ...as,
  background: "linear-gradient(180deg, var(--bviz-surface) 0%, var(--bviz-surface-alt) 100%)"
}, qs = {
  padding: "4px 8px",
  borderRadius: 6,
  background: "var(--bviz-surface)",
  border: "1px solid var(--bviz-border)",
  fontSize: 11,
  whiteSpace: "nowrap",
  overflow: "hidden",
  textOverflow: "ellipsis",
  maxWidth: 220
}, uh = {
  display: "flex",
  alignItems: "center",
  gap: 6,
  flexWrap: "wrap"
}, B1 = {
  ...uh,
  alignItems: "flex-start",
  flexDirection: "column",
  flexWrap: "nowrap"
}, H1 = { width: 14, height: 14, borderRadius: "50%", background: "#43a047", flex: "0 0 auto" }, U1 = { width: 14, height: 14, borderRadius: "50%", background: "#1e88e5", flex: "0 0 auto" }, Gs = { color: "var(--bviz-ink-muted)", fontFamily: "var(--bviz-mono)" }, zr = {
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
function V1(e) {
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
const K1 = {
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
}, Q1 = {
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
function Y1(e) {
  const { node: t, statements: n, compact: r, orientation: i = "ltr", onOpenNativeSource: o } = e, s = n.slice(0, 6), l = n.length - s.length, a = s.some((C) => C.kind === "return"), c = t.nativeLanguage ? G1(t.nativeLanguage) : "N", f = X1(t.signature, t.name), p = t.external ? F1 : O1, m = i === "ttb", y = m ? "↓" : "→";
  return /* @__PURE__ */ u.jsxs("div", { style: { ...p, borderRadius: r ? "0 0 10px 10px" : 12, borderTop: r ? "none" : void 0 }, "data-node-id": t.id, children: [
    !r && /* @__PURE__ */ u.jsxs("div", { style: W1, children: [
      /* @__PURE__ */ u.jsx("span", { children: "𝒇" }),
      /* @__PURE__ */ u.jsx("span", { style: { color: "var(--bviz-accent)", textTransform: "none" }, children: t.name }),
      /* @__PURE__ */ u.jsx("span", { style: { flex: 1 } }),
      t.qualifiers.map((C) => {
        const z = q1(C);
        return /* @__PURE__ */ u.jsx("span", { style: Q1, title: z.title, children: z.icon }, C);
      })
    ] }),
    /* @__PURE__ */ u.jsxs("div", { style: cs, children: [
      f && /* @__PURE__ */ u.jsx("div", { style: { color: "var(--bviz-ink-muted)", fontSize: 11, whiteSpace: "nowrap" }, children: f }),
      t.external ? /* @__PURE__ */ u.jsxs("div", { style: { display: "flex", alignItems: "center", gap: 8, flexWrap: "wrap" }, children: [
        /* @__PURE__ */ u.jsx("span", { style: V1(t.nativeLanguage), title: Z1(t.nativeLanguage), children: c }),
        t.nativeSourcePath && /* @__PURE__ */ u.jsx(
          "button",
          {
            type: "button",
            className: "mv2-no-drag",
            style: { ...K1, cursor: o ? "pointer" : "not-allowed", opacity: o ? 1 : 0.45 },
            disabled: !o,
            onClick: () => o == null ? void 0 : o(t.nativeSourcePath),
            title: "Open Native Code",
            children: "</>"
          }
        )
      ] }) : /* @__PURE__ */ u.jsxs("div", { style: m ? B1 : uh, children: [
        /* @__PURE__ */ u.jsx("span", { style: H1, title: "Start" }),
        s.map((C, z) => /* @__PURE__ */ u.jsxs(k.Fragment, { children: [
          /* @__PURE__ */ u.jsx("span", { style: Gs, children: y }),
          /* @__PURE__ */ u.jsx("span", { style: qs, title: C.text, children: C.text })
        ] }, z)),
        l > 0 && /* @__PURE__ */ u.jsxs(k.Fragment, { children: [
          /* @__PURE__ */ u.jsx("span", { style: Gs, children: y }),
          /* @__PURE__ */ u.jsxs("span", { style: { ...qs, fontStyle: "italic", color: "var(--bviz-ink-muted)" }, children: [
            "+",
            l,
            " more"
          ] })
        ] }),
        /* @__PURE__ */ u.jsx("span", { style: Gs, children: y }),
        a ? /* @__PURE__ */ u.jsx("span", { style: { ...qs, fontWeight: 700 }, children: "Return" }) : /* @__PURE__ */ u.jsx("span", { style: U1, title: "End" })
      ] })
    ] })
  ] });
}
function q1(e) {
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
function G1(e) {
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
function Z1(e) {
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
function X1(e, t) {
  const n = t.replace(/[.*+?^${}()|[\]\\]/g, "\\$&"), r = e.match(new RegExp(`^function\\s+${n}\\s*\\(([^)]*)\\)\\s*(?:returns\\s+(.+))?$`));
  if (!r) return e.replace(/^function\s+/, "").replace(new RegExp(`^${n}`), "").trim();
  const i = (r[1] ?? "").trim(), o = (r[2] ?? "").trim(), s = [`(${i})`];
  return o && o !== "()" && s.push(`→ ${o}`), s.join(" ");
}
const J1 = {
  ...bi,
  background: "linear-gradient(180deg, #fffdf3 0%, var(--bviz-surface-alt) 100%)",
  minWidth: 240,
  maxWidth: 320
};
function e0({ node: e, compact: t }) {
  const { labels: n } = nn(), r = e.markdown.replace(/^#.+$/m, "").trim().slice(0, 160) + (e.markdown.length > 160 ? "…" : "");
  return /* @__PURE__ */ u.jsxs("div", { style: { ...J1, borderRadius: t ? "0 0 10px 10px" : 12, borderTop: t ? "none" : void 0 }, "data-node-id": e.id, children: [
    !t && /* @__PURE__ */ u.jsxs("div", { style: as, children: [
      /* @__PURE__ */ u.jsx("span", { children: "doc" }),
      /* @__PURE__ */ u.jsx("span", { style: { color: "var(--bviz-ink)", textTransform: "none" }, children: e.path.replace(/^.*\//, "") })
    ] }),
    /* @__PURE__ */ u.jsxs("div", { style: cs, children: [
      /* @__PURE__ */ u.jsx("strong", { children: e.title }),
      /* @__PURE__ */ u.jsx("div", { style: { fontSize: 11, color: "var(--bviz-ink-muted)", whiteSpace: "pre-wrap", fontFamily: "system-ui, sans-serif", lineHeight: 1.5 }, children: r || /* @__PURE__ */ u.jsx("span", { style: { fontStyle: "italic" }, children: n.emptyDocument }) })
    ] })
  ] });
}
const t0 = {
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
}, dh = k.createContext(null);
function n0() {
  const e = k.useContext(dh);
  if (!e) throw new Error("useBVizThemeControl must be used inside BVizThemeProvider");
  return e;
}
function r0({
  children: e,
  initialTheme: t = fi
}) {
  const [n, r] = k.useState(t);
  return /* @__PURE__ */ u.jsx(dh.Provider, { value: { theme: n, setTheme: r }, children: /* @__PURE__ */ u.jsx(ah.Provider, { value: n, children: e }) });
}
const i0 = [
  { code: "en", label: "English", theme: fi },
  { code: "ja", label: "日本語", theme: t0 }
], o0 = {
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
function s0({
  extraLocales: e = [],
  style: t
}) {
  var l;
  const { theme: n, setTheme: r } = n0(), i = [...i0, ...e], o = ((l = i.find((a) => a.theme === n)) == null ? void 0 : l.code) ?? i[0].code, s = (a) => {
    const c = i.find((f) => f.code === a.target.value);
    c && r(c.theme);
  };
  return /* @__PURE__ */ u.jsx(
    "select",
    {
      value: o,
      onChange: s,
      style: { ...o0, ...t },
      title: "Language / 言語",
      "aria-label": "Language selector",
      children: i.map((a) => /* @__PURE__ */ u.jsx("option", { value: a.code, children: a.label }, a.code))
    }
  );
}
w1();
const Zu = {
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
}, l0 = {
  display: "flex",
  flexWrap: "wrap",
  gap: 20,
  alignItems: "flex-start"
}, a0 = {
  display: "flex",
  alignItems: "flex-start",
  gap: 0
}, c0 = {
  display: "flex",
  alignItems: "center",
  alignSelf: "stretch",
  padding: "0 2px",
  flexShrink: 0
}, u0 = { display: "flex", alignItems: "center", gap: 0 }, d0 = { width: 24, height: 2, background: "var(--bviz-border)" }, f0 = {
  width: 0,
  height: 0,
  borderTop: "5px solid transparent",
  borderBottom: "5px solid transparent",
  borderLeft: "7px solid var(--bviz-border)"
}, p0 = {
  display: "flex",
  alignItems: "center",
  gap: 6,
  padding: "4px 10px",
  borderBottom: "1px solid var(--bviz-border)",
  background: "var(--bviz-surface)"
}, qi = {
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
}, fh = 340, h0 = 64, Xu = 25, m0 = 105, g0 = 39, Ju = 12, v0 = 14, ed = 6, td = 8, y0 = 16, x0 = 7.2, b0 = 220, ta = 116, na = 190, w0 = 118, k0 = 10;
function jr(e) {
  const t = e % 3, n = Math.floor(e / 3);
  return { x: 24 + t * fh, y: 24 + n * 240 };
}
function nd(e, t) {
  const n = Math.hypot(t.x - e.x, t.y - e.y), r = Math.max(72, Math.min(w0, n * 0.36)), i = e.x + e.dx * r, o = e.y + e.dy * r, s = t.x + t.dx * r, l = t.y + t.dy * r;
  return `M ${e.x} ${e.y} C ${i} ${o}, ${s} ${l}, ${t.x} ${t.y}`;
}
function S0(e, t, n) {
  return [
    { ...e, x: e.x + n },
    { ...t, x: t.x + n }
  ];
}
function Zs(e, t) {
  return e.get(t) ?? "ltr";
}
function C0(e, t, n, r, i) {
  var c, f;
  const o = Math.max(0, Math.min(n ?? 0, Math.max(0, t.length - 1)));
  let s = e.x + Ju + v0 + ed * 2 + td;
  for (let p = 0; p < o; p++)
    s += rd(((c = t[p]) == null ? void 0 : c.text) ?? "") + td + ed * 2;
  const l = rd(((f = t[o]) == null ? void 0 : f.text) ?? "");
  if (i === "ttb") {
    const p = r.x >= e.x;
    return {
      x: e.x + Ju + (p ? l : 0),
      y: e.y + m0 + o * g0 + Xu / 2,
      dx: p ? 1 : -1,
      dy: 0
    };
  }
  const a = r.y >= e.y;
  return {
    x: s + l / 2,
    y: e.y + h0 + (a ? Xu : 0),
    dx: 0,
    dy: a ? 1 : -1
  };
}
function E0(e, t, n) {
  return n === "ttb" ? {
    x: e.x + na / 2,
    y: e.y,
    dx: 0,
    dy: -1
  } : {
    x: e.x,
    y: e.y + ta / 2,
    dx: -1,
    dy: 0
  };
}
function z0(e, t) {
  return t === "ttb" ? {
    x: e.x + na / 2,
    y: e.y + ta,
    dx: 0,
    dy: 1
  } : {
    x: e.x + na,
    y: e.y + ta / 2,
    dx: 1,
    dy: 0
  };
}
function rd(e) {
  return Math.min(b0, Math.max(34, e.length * x0 + y0));
}
function j0(e) {
  return e.name === "main" ? `▶️ 𝒇 ${e.name}` : `𝒇 ${e.name}`;
}
function N0({
  files: e,
  onFilesChange: t,
  nodeLayouts: n = [],
  onLayoutChange: r,
  initialZoom: i = 1,
  onZoomChange: o,
  showLanguageSelector: s = !0,
  nativeBindingHost: l
}) {
  return /* @__PURE__ */ u.jsx(r0, { children: /* @__PURE__ */ u.jsx(
    M0,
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
function id({
  capabilities: e,
  destinationFiles: t,
  onConfirm: n,
  onCancel: r
}) {
  const i = e.find((d) => d.enabled), [o, s] = k.useState((i == null ? void 0 : i.language) ?? "js"), [l, a] = k.useState("nativeFunction"), [c, f] = k.useState("int n"), [p, m] = k.useState("int"), [y, C] = k.useState(t[0] ?? "main.bal"), z = e.find((d) => d.language === o), j = !!(z != null && z.enabled) && /^[A-Za-z_][A-Za-z0-9_]*$/.test(l.trim());
  return /* @__PURE__ */ u.jsx(
    "div",
    {
      style: { position: "fixed", inset: 0, background: "rgba(0,0,0,0.38)", zIndex: 1e3, display: "flex", alignItems: "center", justifyContent: "center" },
      onMouseDown: (d) => {
        d.target === d.currentTarget && r();
      },
      children: /* @__PURE__ */ u.jsxs("div", { style: { width: 420, maxWidth: "92vw", background: "var(--bviz-surface)", color: "var(--bviz-ink)", border: "1px solid var(--bviz-border)", borderRadius: 10, padding: 18, boxShadow: "0 12px 40px rgba(0,0,0,0.24)", fontFamily: "system-ui, sans-serif", display: "flex", flexDirection: "column", gap: 12 }, children: [
        /* @__PURE__ */ u.jsx("div", { style: { fontWeight: 700, fontSize: 15 }, children: "Add Native Binding" }),
        /* @__PURE__ */ u.jsx("label", { style: Nr, children: "Language" }),
        /* @__PURE__ */ u.jsx("div", { style: { display: "grid", gridTemplateColumns: "repeat(4, 1fr)", gap: 6 }, children: e.map((d) => /* @__PURE__ */ u.jsx(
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
        /* @__PURE__ */ u.jsx("label", { style: Nr, children: "Function name" }),
        /* @__PURE__ */ u.jsx("input", { style: Gi, value: l, onChange: (d) => a(d.target.value) }),
        /* @__PURE__ */ u.jsx("label", { style: Nr, children: "Parameters" }),
        /* @__PURE__ */ u.jsx("input", { style: Gi, value: c, onChange: (d) => f(d.target.value), placeholder: "int n" }),
        /* @__PURE__ */ u.jsx("label", { style: Nr, children: "Return type" }),
        /* @__PURE__ */ u.jsx("input", { style: Gi, value: p, onChange: (d) => m(d.target.value), placeholder: "int or ()" }),
        /* @__PURE__ */ u.jsx("label", { style: Nr, children: "Ballerina file" }),
        /* @__PURE__ */ u.jsx("select", { style: Gi, value: y, onChange: (d) => C(d.target.value), children: t.map((d) => /* @__PURE__ */ u.jsx("option", { value: d, children: d }, d)) }),
        z && !z.enabled && /* @__PURE__ */ u.jsx("div", { style: { fontSize: 12, color: "var(--bviz-ink-muted)" }, children: z.reason }),
        /* @__PURE__ */ u.jsxs("div", { style: { display: "flex", justifyContent: "flex-end", gap: 8, marginTop: 4 }, children: [
          /* @__PURE__ */ u.jsx("button", { type: "button", style: od, onClick: r, children: "Cancel" }),
          /* @__PURE__ */ u.jsx(
            "button",
            {
              type: "button",
              style: { ...od, background: j ? "var(--bviz-accent)" : "var(--bviz-surface-alt)", color: j ? "#fff" : "var(--bviz-ink-muted)" },
              disabled: !j,
              onClick: () => n({ language: o, functionName: l.trim(), params: c.trim(), returnType: p.trim(), targetFile: y }),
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
}, od = {
  border: "1px solid var(--bviz-border)",
  borderRadius: 7,
  padding: "7px 14px",
  background: "var(--bviz-surface)",
  color: "var(--bviz-ink)",
  cursor: "pointer",
  fontWeight: 700
};
function M0({
  files: e,
  onFilesChange: t,
  nodeLayouts: n = [],
  onLayoutChange: r,
  initialZoom: i = 1,
  onZoomChange: o,
  showLanguageSelector: s,
  nativeBindingHost: l
}) {
  const { icons: a, labels: c } = nn(), [f, p] = k.useState(i), m = k.useRef(i);
  m.current !== i && (m.current = i, p(i));
  const y = k.useCallback((g) => {
    const P = Math.min(3, Math.max(0.2, parseFloat(g.toFixed(2))));
    p(P), o == null || o(P);
  }, [o]), C = () => y(f + 0.1), z = () => y(f - 0.1), [j, d] = k.useState(!1), h = k.useRef(null);
  k.useEffect(() => {
    if (!j) return;
    const g = (P) => {
      h.current && !h.current.contains(P.target) && d(!1);
    };
    return document.addEventListener("mousedown", g), () => document.removeEventListener("mousedown", g);
  }, [j]);
  const v = [0.5, 0.75, 1, 1.25, 1.5, 2], x = k.useRef(null), [E, b] = k.useState(!1), S = k.useCallback((g) => {
    var Q, Z;
    const P = g.target;
    if ((Q = P.closest) != null && Q.call(P, ".mv2-no-drag") || (Z = P.closest) != null && Z.call(P, "button")) return;
    const O = on.current;
    O && (O.setPointerCapture(g.pointerId), x.current = { startX: g.clientX, startY: g.clientY, origScrollX: O.scrollLeft, origScrollY: O.scrollTop }, b(!0), g.preventDefault());
  }, []), N = k.useCallback((g) => {
    if (!x.current) return;
    const P = on.current;
    P && (P.scrollLeft = x.current.origScrollX - (g.clientX - x.current.startX), P.scrollTop = x.current.origScrollY - (g.clientY - x.current.startY));
  }, []), T = k.useCallback(() => {
    x.current = null, b(!1);
  }, []), M = k.useCallback((g) => {
    if (!g.ctrlKey && !g.metaKey) return;
    g.preventDefault();
    const P = g.deltaY > 0 ? -0.1 : 0.1;
    p((O) => {
      const Q = Math.min(3, Math.max(0.2, parseFloat((O + P).toFixed(2))));
      return o == null || o(Q), Q;
    });
  }, [o]), D = k.useMemo(() => Qy(e), [e]), V = k.useRef(e);
  V.current = e;
  const W = k.useMemo(() => {
    if (l) return l;
    if (t)
      return xy(
        () => V.current,
        t,
        () => {
        },
        "web"
      );
  }, [l, t]), U = D.nodes.filter((g) => g.kind === "service"), I = D.nodes.filter((g) => g.kind === "listener"), A = D.nodes.filter((g) => g.kind === "function"), F = D.nodes.filter((g) => g.kind === "doc"), w = k.useMemo(() => {
    const g = /* @__PURE__ */ new Map();
    for (const P of A) {
      if (!P.ownerService) continue;
      const O = g.get(P.ownerService) ?? [];
      O.push(P), g.set(P.ownerService, O);
    }
    return g;
  }, [A]), L = A.filter((g) => !g.ownerService), _ = k.useMemo(() => {
    const g = /* @__PURE__ */ new Map();
    for (const P of A) g.set(P.id, di(P.body));
    return g;
  }, [A]), $ = k.useMemo(() => {
    const g = /* @__PURE__ */ new Map();
    for (const P of U)
      for (const O of P.attached)
        if (O.source === "named" && O.name) {
          const Q = I.find((Z) => Z.name === O.name);
          if (Q) {
            const Z = g.get(Q.id) ?? [];
            Z.push(P), g.set(Q.id, Z);
          }
        }
    return g;
  }, [U, I]), B = k.useMemo(() => {
    const g = /* @__PURE__ */ new Set();
    for (const P of $.values()) for (const O of P) g.add(O.id);
    return g;
  }, [$]), K = U.filter((g) => !B.has(g.id)), q = e.find((g) => /^readme\.md$/i.test(g.path.replace(/^.*\//, ""))), de = e.find((g) => /^ballerina\.toml$/i.test(g.path.replace(/^.*\//, ""))), Je = q ? F.filter((g) => g.path !== q.path) : F, Nn = U.length === 0 && I.length === 0 && A.length === 0 && F.length === 0, Me = k.useRef(new Set(n.filter((g) => g.collapsed).map((g) => g.id))), ve = k.useRef(new Set(n.filter((g) => g.hidden).map((g) => g.id))), hr = k.useRef(new Map(n.filter((g) => g.orientation).map((g) => [g.id, g.orientation]))), [Lh, ki] = k.useState(0), ac = n.map((g) => `${g.id}:${g.collapsed ?? 0}:${g.hidden ?? 0}:${g.orientation ?? ""}`).join("|"), cc = k.useRef("");
  cc.current !== ac && (cc.current = ac, Me.current = new Set(n.filter((g) => g.collapsed).map((g) => g.id)), ve.current = new Set(n.filter((g) => g.hidden).map((g) => g.id)), hr.current = new Map(n.filter((g) => g.orientation).map((g) => [g.id, g.orientation])));
  const [Lt, Si] = k.useState(null), rn = k.useRef(null), uc = k.useCallback((g) => {
    rn.current && clearTimeout(rn.current), Si(g), rn.current = setTimeout(() => {
      Si(null), rn.current = null;
    }, 5e3);
  }, []), on = k.useRef(null), Pt = k.useMemo(() => {
    const g = [];
    de && g.push("project:Ballerina.toml");
    for (const P of I) g.push(P.id);
    for (const P of K) g.push(P.id);
    for (const P of L) g.push(P.id);
    for (const P of F) g.push(P.id);
    return g.push("meta:whats-next"), g;
  }, [de, I, K, L, F]), Ke = k.useMemo(() => {
    const g = new Map(n.map((O) => [O.id, { x: O.x, y: O.y }])), P = /* @__PURE__ */ new Map();
    return Pt.forEach((O, Q) => {
      P.set(O, g.get(O) ?? jr(Q));
    }), P;
  }, [Pt, n]), [ds, dc] = k.useState(/* @__PURE__ */ new Map()), fs = k.useMemo(() => {
    if (ds.size === 0) return Ke;
    const g = new Map(Ke);
    for (const [P, O] of ds) g.set(P, O);
    return g;
  }, [Ke, ds]), lt = k.useCallback((g, P, O) => {
    if (!r) return;
    const Q = O ?? Ke, Z = Pt.map((ne, Te) => {
      const Ie = Q.get(ne) ?? jr(Te);
      return {
        id: ne,
        x: Ie.x,
        y: Ie.y,
        collapsed: g.has(ne) || void 0,
        hidden: P.has(ne) || void 0,
        orientation: hr.current.get(ne)
      };
    });
    r(Z);
  }, [r, Pt, Ke]), Ph = k.useCallback((g, P, O) => {
    dc((Z) => {
      if (!Z.has(g)) return Z;
      const ne = new Map(Z);
      return ne.delete(g), ne;
    });
    const Q = new Map(Ke);
    Q.set(g, { x: P, y: O }), lt(Me.current, ve.current, Q);
  }, [lt, Ke]), $h = k.useCallback((g, P, O) => {
    dc((Q) => {
      const Z = Q.get(g);
      if (Z && Z.x === P && Z.y === O) return Q;
      const ne = new Map(Q);
      return ne.set(g, { x: P, y: O }), ne;
    });
  }, []), Rh = k.useCallback((g, P) => {
    const O = new Set(Me.current);
    P ? O.add(g) : O.delete(g), Me.current = O, ki((Q) => Q + 1), lt(O, ve.current);
  }, [lt]), _h = k.useCallback((g) => {
    const P = new Set(ve.current);
    P.add(g), ve.current = P, ki((O) => O + 1), Si((O) => O === g ? null : O), lt(Me.current, P);
  }, [lt]), Ih = k.useCallback((g) => {
    const P = new Set(ve.current);
    P.delete(g), ve.current = P, ki((O) => O + 1), Si(null), rn.current && (clearTimeout(rn.current), rn.current = null), lt(Me.current, P);
  }, [lt]), Ah = k.useCallback((g, P) => {
    const O = new Map(hr.current);
    P === "ltr" ? O.delete(g) : O.set(g, P), hr.current = O, ki((Q) => Q + 1), lt(Me.current, ve.current);
  }, [lt]), fc = k.useCallback((g) => {
    const P = Ke.get(g);
    !P || !on.current || on.current.scrollTo({ left: Math.max(0, P.x * f - 80), top: Math.max(0, P.y * f - 80), behavior: "smooth" });
  }, [Ke, f]), Dh = k.useCallback(() => {
    if (!on.current || Ke.size === 0) return;
    const g = Pt.filter((Ae) => !ve.current.has(Ae));
    if (g.length === 0) return;
    const P = g.map((Ae, Bh) => Ke.get(Ae) ?? jr(Bh)), O = Math.min(...P.map((Ae) => Ae.x)), Q = Math.min(...P.map((Ae) => Ae.y)), Z = Math.max(...P.map((Ae) => Ae.x + 320)), ne = Math.max(...P.map((Ae) => Ae.y + 220)), Te = on.current, Ie = Te.clientWidth - 32, ie = Te.clientHeight - 36 - 32, vs = Math.min(3, Math.max(0.2, Math.min(Ie / (Z - O), ie / (ne - Q)))), Mn = parseFloat(vs.toFixed(2));
    p(Mn), o == null || o(Mn), setTimeout(() => {
      Te.scrollTo({ left: Math.max(0, O * Mn - 16), top: Math.max(0, Q * Mn - 16), behavior: "smooth" });
    }, 50);
  }, [Ke, Pt, o]), Oh = k.useCallback((g, P) => {
    P && uc(g), fc(g);
  }, [uc, fc]), Fh = k.useMemo(() => {
    const g = [], P = an("project-toml");
    de && g.push({ id: "project:Ballerina.toml", label: (P == null ? void 0 : P.navLabel(de)) ?? "⚙️ Project Configuration", category: (P == null ? void 0 : P.navCategory) ?? "Project", hidden: ve.current.has("project:Ballerina.toml") });
    const O = an("listener");
    for (const ie of I) g.push({ id: ie.id, label: (O == null ? void 0 : O.navLabel(ie)) ?? `🔊 ${ie.name ?? "listener"}`, category: (O == null ? void 0 : O.navCategory) ?? "Listeners", hidden: ve.current.has(ie.id) });
    const Q = an("service");
    for (const ie of K) g.push({ id: ie.id, label: (Q == null ? void 0 : Q.navLabel(ie)) ?? `🔌 /${ie.basePath}`, category: (Q == null ? void 0 : Q.navCategory) ?? "Services", hidden: ve.current.has(ie.id) });
    const Z = an("function");
    for (const ie of L) g.push({ id: ie.id, label: (Z == null ? void 0 : Z.navLabel(ie)) ?? `⚙️ ${ie.name}`, category: (Z == null ? void 0 : Z.navCategory) ?? "Business Logic", hidden: ve.current.has(ie.id) });
    const ne = an("doc");
    for (const ie of Je) g.push({ id: ie.id, label: (ne == null ? void 0 : ne.navLabel(ie)) ?? `📄 ${ie.title}`, category: (ne == null ? void 0 : ne.navCategory) ?? "Docs", hidden: ve.current.has(ie.id) });
    const Te = an("readme");
    q && g.push({ id: `doc:${q.path}`, label: (Te == null ? void 0 : Te.navLabel(q)) ?? `📖 ${q.path.replace(/^.*\//, "")}`, category: (Te == null ? void 0 : Te.navCategory) ?? "Docs", hidden: ve.current.has(`doc:${q.path}`) });
    const Ie = an("whats-next");
    return g.push({ id: "meta:whats-next", label: (Ie == null ? void 0 : Ie.navLabel(null)) ?? "💡 Whats Next", category: (Ie == null ? void 0 : Ie.navCategory) ?? "Meta", hidden: ve.current.has("meta:whats-next") }), g;
  }, [de, I, K, L, Je, q, Lh]), [at, ps] = k.useState(null), [pc, mr] = k.useState(!1), Ci = k.useMemo(
    () => (W == null ? void 0 : W.getNativeBindingCapabilities()) ?? [],
    [W]
  ), Wh = (g, P) => {
    !t || !(at != null && at.desc.addWizard) || (t(at.desc.addWizard.stubGenerator(e, g, P)), ps(null));
  }, hc = k.useMemo(
    () => v1().filter((g) => g.addWizard).map((g) => ({
      kind: g.kind,
      buttonLabel: g.addWizard.buttonLabel,
      buttonTooltip: g.addWizard.buttonTooltip,
      onAdd: t ? () => ps({ desc: g }) : void 0
    })),
    // Registry is stable at runtime — only re-build when onFilesChange identity changes.
    // eslint-disable-next-line react-hooks/exhaustive-deps
    [t]
  ), ce = at == null ? void 0 : at.desc.addWizard, mc = k.useMemo(() => {
    if (!(ce != null && ce.showDestination)) return [];
    const g = e.filter((O) => /\.bal$/i.test(O.path)).map((O) => O.path), P = "function.bal";
    return g.includes(P) ? [P, ...g.filter((O) => O !== P)] : [P, ...g];
  }, [ce == null ? void 0 : ce.showDestination, e]), gc = k.useMemo(() => {
    const g = e.filter((O) => /\.bal$/i.test(O.path)).map((O) => O.path), P = g.includes("functions.bal") ? "functions.bal" : g.includes("main.bal") ? "main.bal" : g[0];
    return P ? [P, ...g.filter((O) => O !== P)] : ["main.bal"];
  }, [e]), vc = k.useCallback(async (g) => {
    if (!W) return;
    const P = await W.createNativeBinding(g);
    mr(!1), W.openNativeBindingSource(P.nativeSourcePath);
  }, [W]), Ei = ce ? {
    title: ce.dialogTitle,
    label: ce.inputLabel,
    labelExample: ce.inputMode === "describe" && ce.placeholder ? `e.g. ${ce.placeholder}` : void 0,
    defaultValue: ce.computeDefault && ce.computeDefault(e) || ce.defaultValue,
    placeholder: ce.placeholder,
    inputMode: ce.inputMode,
    existingNames: (at == null ? void 0 : at.desc.kind) === "function" ? S1(e) : [],
    namingHelp: ce.inputMode === "describe" ? `Keep it short and descriptive. Use lowercase words separated by spaces — they'll become camelCase automatically. Avoid abbreviations. Numbers are OK at the end (e.g. "step 2"). Special characters will be escaped.` : void 0,
    namingHelpTitle: ce.inputMode === "describe" ? "Naming best practices" : void 0,
    destinationFiles: mc,
    defaultDestination: mc[0],
    destinationHelp: ce.showDestination ? "Select the file to which this function will be added. By default, it will be added to function.bal. If you want to organize your code, you can do so from the Source View." : void 0,
    onConfirm: Wh,
    onCancel: () => ps(null)
  } : null, sn = { onDragEnd: Ph, onDrag: $h, onCollapse: Rh, onOrientationChange: Ah, onHide: _h, onShow: Ih };
  if (Nn)
    return /* @__PURE__ */ u.jsxs("div", { style: { ...Zu, position: "relative" }, children: [
      /* @__PURE__ */ u.jsxs("div", { style: { ...l0, justifyContent: "center", paddingTop: 16, padding: 24 }, children: [
        de && /* @__PURE__ */ u.jsx(Qu, { file: de }),
        q && /* @__PURE__ */ u.jsx(Yu, { file: q }),
        /* @__PURE__ */ u.jsx(
          qu,
          {
            wizards: hc,
            nativeCapabilities: Ci,
            onAddNativeBinding: W ? () => mr(!0) : void 0
          }
        )
      ] }),
      /* @__PURE__ */ u.jsx(Ku, {}),
      Ei && /* @__PURE__ */ u.jsx(Vu, { ...Ei }),
      pc && W && /* @__PURE__ */ u.jsx(
        id,
        {
          capabilities: Ci,
          destinationFiles: gc,
          onConfirm: vc,
          onCancel: () => mr(!1)
        }
      )
    ] });
  const hs = Math.max(
    ...Pt.map((g, P) => (fs.get(g) ?? jr(P)).y + 240),
    700
  ), ms = Math.max(
    ...Pt.map((g, P) => (fs.get(g) ?? jr(P)).x + fh),
    1e3
  ), xt = (g) => fs.get(g) ?? { x: 0, y: 0 }, bt = (g) => !ve.current.has(g) || Lt === g, gs = hr.current, yc = new Map(A.map((g) => [g.id, g.ownerService ?? g.id])), xc = D.edges.filter((g) => g.kind === "call").map((g) => ({
    id: `${g.from}->${g.to}`,
    fromFunction: g.from,
    statementIndex: g.statementIndex,
    from: yc.get(g.from),
    to: yc.get(g.to)
  })).filter(
    (g) => !!(g.from && g.to && g.from !== g.to && bt(g.from) && bt(g.to))
  );
  return /* @__PURE__ */ u.jsxs("div", { style: { ...Zu, padding: 0, overflow: "hidden", display: "flex", flexDirection: "column" }, children: [
    /* @__PURE__ */ u.jsxs("div", { style: p0, children: [
      /* @__PURE__ */ u.jsx(T1, { items: Fh, onNavigate: Oh }),
      /* @__PURE__ */ u.jsx("div", { style: { flex: 1 } }),
      /* @__PURE__ */ u.jsx("button", { type: "button", style: qi, onClick: z, title: c.zoomOut, children: a.zoomOut }),
      /* @__PURE__ */ u.jsxs("div", { ref: h, style: { position: "relative" }, children: [
        /* @__PURE__ */ u.jsxs(
          "button",
          {
            type: "button",
            style: { ...qi, minWidth: 44, textAlign: "center", fontVariantNumeric: "tabular-nums", cursor: "pointer" },
            onClick: () => d((g) => !g),
            title: "Choose zoom level",
            children: [
              Math.round(f * 100),
              "%"
            ]
          }
        ),
        j && /* @__PURE__ */ u.jsx("div", { style: {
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
        }, children: v.map((g) => /* @__PURE__ */ u.jsxs(
          "button",
          {
            type: "button",
            style: { display: "block", width: "100%", padding: "5px 14px", background: f === g ? "var(--bviz-surface-alt)" : "transparent", border: "none", textAlign: "left", cursor: "pointer", color: "var(--bviz-ink)", fontFamily: "inherit", fontSize: 12, fontWeight: f === g ? 700 : 400 },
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
      /* @__PURE__ */ u.jsx("button", { type: "button", style: qi, onClick: C, title: c.zoomIn, children: a.zoomIn }),
      /* @__PURE__ */ u.jsx("button", { type: "button", style: qi, onClick: Dh, title: c.fitToScreen, children: a.fitToScreen }),
      s && /* @__PURE__ */ u.jsx(s0, { style: { marginLeft: 8 } })
    ] }),
    /* @__PURE__ */ u.jsx(
      "div",
      {
        ref: on,
        style: { flex: 1, overflow: "auto", position: "relative", padding: 24, cursor: E ? "grabbing" : "grab" },
        onPointerDown: S,
        onPointerMove: N,
        onPointerUp: T,
        onPointerCancel: T,
        onWheel: M,
        children: /* @__PURE__ */ u.jsxs("div", { style: {
          position: "relative",
          minHeight: hs * f,
          minWidth: ms * f,
          transform: `scale(${f})`,
          transformOrigin: "top left"
        }, children: [
          de && bt("project:Ballerina.toml") && (() => {
            const g = "project:Ballerina.toml", P = xt(g);
            return /* @__PURE__ */ u.jsx(
              cn,
              {
                nodeId: g,
                x: P.x,
                y: P.y,
                label: "⚙️ Project Configuration",
                initialCollapsed: Me.current.has(g),
                isPeeking: Lt === g,
                canDelete: !1,
                accentColor: "#1976d2",
                ...sn,
                children: /* @__PURE__ */ u.jsx(Qu, { file: de, compact: !0 })
              },
              g
            );
          })(),
          I.map((g) => {
            if (!bt(g.id)) return null;
            const P = xt(g.id), O = $.get(g.id) ?? [];
            return /* @__PURE__ */ u.jsx(
              cn,
              {
                nodeId: g.id,
                x: P.x,
                y: P.y,
                label: `🔊 ${g.name ?? "listener"}`,
                initialCollapsed: Me.current.has(g.id),
                isPeeking: Lt === g.id,
                accentColor: "var(--bviz-accent)",
                ...sn,
                children: /* @__PURE__ */ u.jsxs("div", { style: a0, children: [
                  /* @__PURE__ */ u.jsx(D1, { node: g, compact: !0 }),
                  O.length > 0 && /* @__PURE__ */ u.jsxs(u.Fragment, { children: [
                    /* @__PURE__ */ u.jsx("div", { style: c0, children: /* @__PURE__ */ u.jsxs("div", { style: u0, children: [
                      /* @__PURE__ */ u.jsx("div", { style: d0 }),
                      /* @__PURE__ */ u.jsx("div", { style: f0 })
                    ] }) }),
                    /* @__PURE__ */ u.jsx("div", { style: { display: "flex", flexDirection: "column", gap: 16 }, children: O.map((Q) => /* @__PURE__ */ u.jsx(Gu, { node: Q, methods: w.get(Q.id) ?? [], compact: !0 }, Q.id)) })
                  ] })
                ] })
              },
              g.id
            );
          }),
          K.map((g) => {
            if (!bt(g.id)) return null;
            const P = xt(g.id);
            return /* @__PURE__ */ u.jsx(
              cn,
              {
                nodeId: g.id,
                x: P.x,
                y: P.y,
                label: `🔌 /${g.basePath}`,
                initialCollapsed: Me.current.has(g.id),
                isPeeking: Lt === g.id,
                accentColor: "var(--bviz-accent)",
                ...sn,
                children: /* @__PURE__ */ u.jsx(Gu, { node: g, methods: w.get(g.id) ?? [], compact: !0 })
              },
              g.id
            );
          }),
          L.map((g) => {
            if (!bt(g.id)) return null;
            const P = xt(g.id), O = Zs(gs, g.id);
            return /* @__PURE__ */ u.jsx(
              cn,
              {
                nodeId: g.id,
                x: P.x,
                y: P.y,
                label: j0(g),
                initialCollapsed: Me.current.has(g.id),
                isPeeking: Lt === g.id,
                orientation: g.external ? void 0 : O,
                ...sn,
                children: /* @__PURE__ */ u.jsx(
                  Y1,
                  {
                    node: g,
                    statements: _.get(g.id) ?? [],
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
            const P = xt(g.id);
            return /* @__PURE__ */ u.jsx(
              cn,
              {
                nodeId: g.id,
                x: P.x,
                y: P.y,
                label: `📄 ${g.title}`,
                initialCollapsed: Me.current.has(g.id),
                isPeeking: Lt === g.id,
                accentColor: "#c8a000",
                ...sn,
                children: /* @__PURE__ */ u.jsx(e0, { node: g, compact: !0 })
              },
              g.id
            );
          }),
          q && (() => {
            const g = `doc:${q.path}`;
            if (!bt(g)) return null;
            const P = xt(g);
            return /* @__PURE__ */ u.jsx(
              cn,
              {
                nodeId: g,
                x: P.x,
                y: P.y,
                label: `📖 ${q.path.replace(/^.*\//, "")}`,
                initialCollapsed: Me.current.has(g),
                isPeeking: Lt === g,
                accentColor: "#c8a000",
                ...sn,
                children: /* @__PURE__ */ u.jsx(Yu, { file: q, compact: !0 })
              },
              g
            );
          })(),
          (() => {
            const g = "meta:whats-next";
            if (!bt(g)) return null;
            const P = xt(g);
            return /* @__PURE__ */ u.jsx(
              cn,
              {
                nodeId: g,
                x: P.x,
                y: P.y,
                label: "💡 Whats Next",
                initialCollapsed: Me.current.has(g),
                isPeeking: Lt === g,
                canDelete: !1,
                accentColor: "#43a047",
                ...sn,
                children: /* @__PURE__ */ u.jsx(
                  qu,
                  {
                    wizards: hc,
                    nativeCapabilities: Ci,
                    onAddNativeBinding: W ? () => mr(!0) : void 0,
                    compact: !0
                  }
                )
              },
              g
            );
          })(),
          xc.length > 0 && /* @__PURE__ */ u.jsxs(
            "svg",
            {
              width: ms,
              height: hs,
              viewBox: `0 0 ${ms} ${hs}`,
              style: { position: "absolute", inset: 0, overflow: "visible", pointerEvents: "none", zIndex: 20 },
              "aria-hidden": "true",
              children: [
                /* @__PURE__ */ u.jsxs("defs", { children: [
                  /* @__PURE__ */ u.jsx("marker", { id: "bviz-call-arrow", viewBox: "0 0 8 8", refX: "7", refY: "4", markerWidth: "7", markerHeight: "7", orient: "auto", children: /* @__PURE__ */ u.jsx("path", { d: "M 0 0 L 8 4 L 0 8 z", fill: "#7c8aa5" }) }),
                  /* @__PURE__ */ u.jsx("marker", { id: "bviz-call-return-arrow", viewBox: "0 0 8 8", refX: "7", refY: "4", markerWidth: "6", markerHeight: "6", orient: "auto", children: /* @__PURE__ */ u.jsx("path", { d: "M 0 0 L 8 4 L 0 8 z", fill: "#c1cad8" }) })
                ] }),
                xc.map((g) => {
                  const P = xt(g.from), O = xt(g.to), Q = Zs(gs, g.fromFunction), Z = Zs(gs, g.to), ne = C0(P, _.get(g.fromFunction) ?? [], g.statementIndex, O, Q), Te = E0(O, ne, Z), Ie = nd(ne, Te), ie = z0(O, Z), [vs, Mn] = S0(ie, ne, k0), Ae = nd(vs, Mn);
                  return /* @__PURE__ */ u.jsxs("g", { children: [
                    /* @__PURE__ */ u.jsx(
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
                    /* @__PURE__ */ u.jsx(
                      "path",
                      {
                        d: Ae,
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
    /* @__PURE__ */ u.jsx(Ku, {}),
    Ei && /* @__PURE__ */ u.jsx(Vu, { ...Ei }),
    pc && W && /* @__PURE__ */ u.jsx(
      id,
      {
        capabilities: Ci,
        destinationFiles: gc,
        onConfirm: vc,
        onCancel: () => mr(!1)
      }
    )
  ] });
}
const T0 = "demo/app", Wo = "main.bal";
let Xs = null;
function Bo() {
  return Xs || (Xs = Zp()), Xs;
}
function Ho(e, t) {
  const n = Fo(e.open(T0, JSON.stringify({ [Wo]: t })));
  if ("error" in n) return n.error;
  const i = JSON.parse(e.notifications()).filter((o) => o.method === "diagnostics" && o.params.file === Wo);
  return i.length ? i[i.length - 1].params.diagnostics : [];
}
const L0 = [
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
function P0(e, t) {
  var s, l;
  if (t.length <= 1 || !t.every((a) => !a.semantic)) return t;
  const r = e.split(`
`);
  let i = "";
  for (let a = r.length - 1; a >= 0; a--) {
    const c = r[a].trim();
    if (c && !c.startsWith("//") && !c.startsWith("/*")) {
      i = c;
      break;
    }
  }
  for (const a of L0)
    if (a.re.test(i)) {
      const c = r.findIndex((f) => {
        const p = f.trim();
        return p && a.re.test(p);
      }) + 1;
      return [
        {
          message: `Continue typing to complete the ${a.intent}: \`${a.template}\``,
          severity: "info",
          line: c > 0 ? c : (s = t[0]) == null ? void 0 : s.line,
          col: (l = t[0]) == null ? void 0 : l.col,
          code: a.code,
          semantic: !1
        }
      ];
    }
  const o = /* @__PURE__ */ new Set();
  return t.filter((a) => {
    const c = `${a.start ?? a.line ?? 0}:${a.col ?? 0}`;
    return o.has(c) ? !1 : (o.add(c), !0);
  });
}
const $0 = {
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
async function ph(e) {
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
    const r = n.map(_0), i = P0(e, r), o = i.filter((l) => l.severity === "error").length, s = i.filter((l) => l.severity === "warning").length;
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
async function R0(e) {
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
function _0(e) {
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
function sd(e, t) {
  (t == null || t > e.length) && (t = e.length);
  for (var n = 0, r = Array(t); n < t; n++) r[n] = e[n];
  return r;
}
function I0(e) {
  if (Array.isArray(e)) return e;
}
function A0(e, t, n) {
  return (t = U0(t)) in e ? Object.defineProperty(e, t, {
    value: n,
    enumerable: !0,
    configurable: !0,
    writable: !0
  }) : e[t] = n, e;
}
function D0(e, t) {
  var n = e == null ? null : typeof Symbol < "u" && e[Symbol.iterator] || e["@@iterator"];
  if (n != null) {
    var r, i, o, s, l = [], a = !0, c = !1;
    try {
      if (o = (n = n.call(e)).next, t !== 0) for (; !(a = (r = o.call(n)).done) && (l.push(r.value), l.length !== t); a = !0) ;
    } catch (f) {
      c = !0, i = f;
    } finally {
      try {
        if (!a && n.return != null && (s = n.return(), Object(s) !== s)) return;
      } finally {
        if (c) throw i;
      }
    }
    return l;
  }
}
function O0() {
  throw new TypeError(`Invalid attempt to destructure non-iterable instance.
In order to be iterable, non-array objects must have a [Symbol.iterator]() method.`);
}
function ld(e, t) {
  var n = Object.keys(e);
  if (Object.getOwnPropertySymbols) {
    var r = Object.getOwnPropertySymbols(e);
    t && (r = r.filter(function(i) {
      return Object.getOwnPropertyDescriptor(e, i).enumerable;
    })), n.push.apply(n, r);
  }
  return n;
}
function ad(e) {
  for (var t = 1; t < arguments.length; t++) {
    var n = arguments[t] != null ? arguments[t] : {};
    t % 2 ? ld(Object(n), !0).forEach(function(r) {
      A0(e, r, n[r]);
    }) : Object.getOwnPropertyDescriptors ? Object.defineProperties(e, Object.getOwnPropertyDescriptors(n)) : ld(Object(n)).forEach(function(r) {
      Object.defineProperty(e, r, Object.getOwnPropertyDescriptor(n, r));
    });
  }
  return e;
}
function F0(e, t) {
  if (e == null) return {};
  var n, r, i = W0(e, t);
  if (Object.getOwnPropertySymbols) {
    var o = Object.getOwnPropertySymbols(e);
    for (r = 0; r < o.length; r++) n = o[r], t.indexOf(n) === -1 && {}.propertyIsEnumerable.call(e, n) && (i[n] = e[n]);
  }
  return i;
}
function W0(e, t) {
  if (e == null) return {};
  var n = {};
  for (var r in e) if ({}.hasOwnProperty.call(e, r)) {
    if (t.indexOf(r) !== -1) continue;
    n[r] = e[r];
  }
  return n;
}
function B0(e, t) {
  return I0(e) || D0(e, t) || V0(e, t) || O0();
}
function H0(e, t) {
  if (typeof e != "object" || !e) return e;
  var n = e[Symbol.toPrimitive];
  if (n !== void 0) {
    var r = n.call(e, t);
    if (typeof r != "object") return r;
    throw new TypeError("@@toPrimitive must return a primitive value.");
  }
  return (t === "string" ? String : Number)(e);
}
function U0(e) {
  var t = H0(e, "string");
  return typeof t == "symbol" ? t : t + "";
}
function V0(e, t) {
  if (e) {
    if (typeof e == "string") return sd(e, t);
    var n = {}.toString.call(e).slice(8, -1);
    return n === "Object" && e.constructor && (n = e.constructor.name), n === "Map" || n === "Set" ? Array.from(e) : n === "Arguments" || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(n) ? sd(e, t) : void 0;
  }
}
function K0(e, t, n) {
  return t in e ? Object.defineProperty(e, t, {
    value: n,
    enumerable: !0,
    configurable: !0,
    writable: !0
  }) : e[t] = n, e;
}
function cd(e, t) {
  var n = Object.keys(e);
  if (Object.getOwnPropertySymbols) {
    var r = Object.getOwnPropertySymbols(e);
    t && (r = r.filter(function(i) {
      return Object.getOwnPropertyDescriptor(e, i).enumerable;
    })), n.push.apply(n, r);
  }
  return n;
}
function ud(e) {
  for (var t = 1; t < arguments.length; t++) {
    var n = arguments[t] != null ? arguments[t] : {};
    t % 2 ? cd(Object(n), !0).forEach(function(r) {
      K0(e, r, n[r]);
    }) : Object.getOwnPropertyDescriptors ? Object.defineProperties(e, Object.getOwnPropertyDescriptors(n)) : cd(Object(n)).forEach(function(r) {
      Object.defineProperty(e, r, Object.getOwnPropertyDescriptor(n, r));
    });
  }
  return e;
}
function Q0() {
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
function Y0(e) {
  return !Object.keys(e).length;
}
function pi(e) {
  return typeof e == "function";
}
function q0(e, t) {
  return Object.prototype.hasOwnProperty.call(e, t);
}
function G0(e, t) {
  return Uo(t) || Yt("changeType"), Object.keys(t).some(function(n) {
    return !q0(e, n);
  }) && Yt("changeField"), t;
}
function Z0(e) {
  pi(e) || Yt("selectorType");
}
function X0(e) {
  pi(e) || Uo(e) || Yt("handlerType"), Uo(e) && Object.values(e).some(function(t) {
    return !pi(t);
  }) && Yt("handlersType");
}
function J0(e) {
  e || Yt("initialIsRequired"), Uo(e) || Yt("initialType"), Y0(e) && Yt("initialContent");
}
function ex(e, t) {
  throw new Error(e[t] || e.default);
}
var tx = {
  initialIsRequired: "initial state is required",
  initialType: "initial state should be an object",
  initialContent: "initial state shouldn't be an empty object",
  handlerType: "handler should be an object or a function",
  handlersType: "all handlers should be a functions",
  selectorType: "selector should be a function",
  changeType: "provided value of changes should be an object",
  changeField: 'it seams you want to change a field in the state which is not specified in the "initial" state',
  default: "an unknown error accured in `state-local` package"
}, Yt = _r(ex)(tx), Zi = {
  changes: G0,
  selector: Z0,
  handler: X0,
  initial: J0
};
function nx(e) {
  var t = arguments.length > 1 && arguments[1] !== void 0 ? arguments[1] : {};
  Zi.initial(e), Zi.handler(t);
  var n = {
    current: e
  }, r = _r(ox)(n, t), i = _r(ix)(n), o = _r(Zi.changes)(e), s = _r(rx)(n);
  function l() {
    var c = arguments.length > 0 && arguments[0] !== void 0 ? arguments[0] : function(f) {
      return f;
    };
    return Zi.selector(c), c(n.current);
  }
  function a(c) {
    Q0(r, i, o, s)(c);
  }
  return [l, a];
}
function rx(e, t) {
  return pi(t) ? t(e.current) : t;
}
function ix(e, t) {
  return e.current = ud(ud({}, e.current), t), t;
}
function ox(e, t, n) {
  return pi(t) ? t(e.current) : Object.keys(n).forEach(function(r) {
    var i;
    return (i = t[r]) === null || i === void 0 ? void 0 : i.call(t, e.current[r]);
  }), n;
}
var sx = {
  create: nx
}, lx = {
  paths: {
    vs: "https://cdn.jsdelivr.net/npm/monaco-editor@0.55.1/min/vs"
  }
};
function ax(e) {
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
function cx(e) {
  return {}.toString.call(e).includes("Object");
}
function ux(e) {
  return e || dd("configIsRequired"), cx(e) || dd("configType"), e.urls ? (dx(), {
    paths: {
      vs: e.urls.monacoBase
    }
  }) : e;
}
function dx() {
  console.warn(hh.deprecation);
}
function fx(e, t) {
  throw new Error(e[t] || e.default);
}
var hh = {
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
}, dd = ax(fx)(hh), px = {
  config: ux
}, hx = function() {
  for (var t = arguments.length, n = new Array(t), r = 0; r < t; r++)
    n[r] = arguments[r];
  return function(i) {
    return n.reduceRight(function(o, s) {
      return s(o);
    }, i);
  };
};
function mh(e, t) {
  return Object.keys(t).forEach(function(n) {
    t[n] instanceof Object && e[n] && Object.assign(t[n], mh(e[n], t[n]));
  }), ad(ad({}, e), t);
}
var mx = {
  type: "cancelation",
  msg: "operation is manually canceled"
};
function Js(e) {
  var t = !1, n = new Promise(function(r, i) {
    e.then(function(o) {
      return t ? i(mx) : r(o);
    }), e.catch(i);
  });
  return n.cancel = function() {
    return t = !0;
  }, n;
}
var gx = ["monaco"], vx = sx.create({
  config: lx,
  isInitialized: !1,
  resolve: null,
  reject: null,
  monaco: null
}), gh = B0(vx, 2), wi = gh[0], us = gh[1];
function yx(e) {
  var t = px.config(e), n = t.monaco, r = F0(t, gx);
  us(function(i) {
    return {
      config: mh(i.config, r),
      monaco: n
    };
  });
}
function xx() {
  var e = wi(function(t) {
    var n = t.monaco, r = t.isInitialized, i = t.resolve;
    return {
      monaco: n,
      isInitialized: r,
      resolve: i
    };
  });
  if (!e.isInitialized) {
    if (us({
      isInitialized: !0
    }), e.monaco)
      return e.resolve(e.monaco), Js(el);
    if (window.monaco && window.monaco.editor)
      return vh(window.monaco), e.resolve(window.monaco), Js(el);
    hx(bx, kx)(Sx);
  }
  return Js(el);
}
function bx(e) {
  return document.body.appendChild(e);
}
function wx(e) {
  var t = document.createElement("script");
  return e && (t.src = e), t;
}
function kx(e) {
  var t = wi(function(r) {
    var i = r.config, o = r.reject;
    return {
      config: i,
      reject: o
    };
  }), n = wx("".concat(t.config.paths.vs, "/loader.js"));
  return n.onload = function() {
    return e();
  }, n.onerror = t.reject, n;
}
function Sx() {
  var e = wi(function(n) {
    var r = n.config, i = n.resolve, o = n.reject;
    return {
      config: r,
      resolve: i,
      reject: o
    };
  }), t = window.require;
  t.config(e.config), t(["vs/editor/editor.main"], function(n) {
    var r = n.m || n;
    vh(r), e.resolve(r);
  }, function(n) {
    e.reject(n);
  });
}
function vh(e) {
  wi().monaco || us({
    monaco: e
  });
}
function Cx() {
  return wi(function(e) {
    var t = e.monaco;
    return t;
  });
}
var el = new Promise(function(e, t) {
  return us({
    resolve: e,
    reject: t
  });
}), yh = {
  config: yx,
  init: xx,
  __getMonacoInstance: Cx
}, Ex = { wrapper: { display: "flex", position: "relative", textAlign: "initial" }, fullWidth: { width: "100%" }, hide: { display: "none" } }, tl = Ex, zx = { container: { display: "flex", height: "100%", width: "100%", justifyContent: "center", alignItems: "center" } }, jx = zx;
function Nx({ children: e }) {
  return Qn.createElement("div", { style: jx.container }, e);
}
var Mx = Nx, Tx = Mx;
function Lx({ width: e, height: t, isEditorReady: n, loading: r, _ref: i, className: o, wrapperProps: s }) {
  return Qn.createElement("section", { style: { ...tl.wrapper, width: e, height: t }, ...s }, !n && Qn.createElement(Tx, null, r), Qn.createElement("div", { ref: i, style: { ...tl.fullWidth, ...!n && tl.hide }, className: o }));
}
var Px = Lx, xh = k.memo(Px);
function $x(e) {
  k.useEffect(e, []);
}
var bh = $x;
function Rx(e, t, n = !0) {
  let r = k.useRef(!0);
  k.useEffect(r.current || !n ? () => {
    r.current = !1;
  } : e, t);
}
var Fe = Rx;
function Kr() {
}
function Kn(e, t, n, r) {
  return _x(e, r) || Ix(e, t, n, r);
}
function _x(e, t) {
  return e.editor.getModel(wh(e, t));
}
function Ix(e, t, n, r) {
  return e.editor.createModel(t, n, r ? wh(e, r) : void 0);
}
function wh(e, t) {
  return e.Uri.parse(t);
}
function Ax({ original: e, modified: t, language: n, originalLanguage: r, modifiedLanguage: i, originalModelPath: o, modifiedModelPath: s, keepCurrentOriginalModel: l = !1, keepCurrentModifiedModel: a = !1, theme: c = "light", loading: f = "Loading...", options: p = {}, height: m = "100%", width: y = "100%", className: C, wrapperProps: z = {}, beforeMount: j = Kr, onMount: d = Kr }) {
  let [h, v] = k.useState(!1), [x, E] = k.useState(!0), b = k.useRef(null), S = k.useRef(null), N = k.useRef(null), T = k.useRef(d), M = k.useRef(j), D = k.useRef(!1);
  bh(() => {
    let I = yh.init();
    return I.then((A) => (S.current = A) && E(!1)).catch((A) => (A == null ? void 0 : A.type) !== "cancelation" && console.error("Monaco initialization: error:", A)), () => b.current ? U() : I.cancel();
  }), Fe(() => {
    if (b.current && S.current) {
      let I = b.current.getOriginalEditor(), A = Kn(S.current, e || "", r || n || "text", o || "");
      A !== I.getModel() && I.setModel(A);
    }
  }, [o], h), Fe(() => {
    if (b.current && S.current) {
      let I = b.current.getModifiedEditor(), A = Kn(S.current, t || "", i || n || "text", s || "");
      A !== I.getModel() && I.setModel(A);
    }
  }, [s], h), Fe(() => {
    let I = b.current.getModifiedEditor();
    I.getOption(S.current.editor.EditorOption.readOnly) ? I.setValue(t || "") : t !== I.getValue() && (I.executeEdits("", [{ range: I.getModel().getFullModelRange(), text: t || "", forceMoveMarkers: !0 }]), I.pushUndoStop());
  }, [t], h), Fe(() => {
    var I, A;
    (A = (I = b.current) == null ? void 0 : I.getModel()) == null || A.original.setValue(e || "");
  }, [e], h), Fe(() => {
    let { original: I, modified: A } = b.current.getModel();
    S.current.editor.setModelLanguage(I, r || n || "text"), S.current.editor.setModelLanguage(A, i || n || "text");
  }, [n, r, i], h), Fe(() => {
    var I;
    (I = S.current) == null || I.editor.setTheme(c);
  }, [c], h), Fe(() => {
    var I;
    (I = b.current) == null || I.updateOptions(p);
  }, [p], h);
  let V = k.useCallback(() => {
    var F;
    if (!S.current) return;
    M.current(S.current);
    let I = Kn(S.current, e || "", r || n || "text", o || ""), A = Kn(S.current, t || "", i || n || "text", s || "");
    (F = b.current) == null || F.setModel({ original: I, modified: A });
  }, [n, t, i, e, r, o, s]), W = k.useCallback(() => {
    var I;
    !D.current && N.current && (b.current = S.current.editor.createDiffEditor(N.current, { automaticLayout: !0, ...p }), V(), (I = S.current) == null || I.editor.setTheme(c), v(!0), D.current = !0);
  }, [p, c, V]);
  k.useEffect(() => {
    h && T.current(b.current, S.current);
  }, [h]), k.useEffect(() => {
    !x && !h && W();
  }, [x, h, W]);
  function U() {
    var A, F, w, L;
    let I = (A = b.current) == null ? void 0 : A.getModel();
    l || ((F = I == null ? void 0 : I.original) == null || F.dispose()), a || ((w = I == null ? void 0 : I.modified) == null || w.dispose()), (L = b.current) == null || L.dispose();
  }
  return Qn.createElement(xh, { width: y, height: m, isEditorReady: h, loading: f, _ref: N, className: C, wrapperProps: z });
}
var Dx = Ax;
k.memo(Dx);
function Ox(e) {
  let t = k.useRef();
  return k.useEffect(() => {
    t.current = e;
  }, [e]), t.current;
}
var Fx = Ox, Xi = /* @__PURE__ */ new Map();
function Wx({ defaultValue: e, defaultLanguage: t, defaultPath: n, value: r, language: i, path: o, theme: s = "light", line: l, loading: a = "Loading...", options: c = {}, overrideServices: f = {}, saveViewState: p = !0, keepCurrentModel: m = !1, width: y = "100%", height: C = "100%", className: z, wrapperProps: j = {}, beforeMount: d = Kr, onMount: h = Kr, onChange: v, onValidate: x = Kr }) {
  let [E, b] = k.useState(!1), [S, N] = k.useState(!0), T = k.useRef(null), M = k.useRef(null), D = k.useRef(null), V = k.useRef(h), W = k.useRef(d), U = k.useRef(), I = k.useRef(r), A = Fx(o), F = k.useRef(!1), w = k.useRef(!1);
  bh(() => {
    let $ = yh.init();
    return $.then((B) => (T.current = B) && N(!1)).catch((B) => (B == null ? void 0 : B.type) !== "cancelation" && console.error("Monaco initialization: error:", B)), () => M.current ? _() : $.cancel();
  }), Fe(() => {
    var B, K, q, de;
    let $ = Kn(T.current, e || r || "", t || i || "", o || n || "");
    $ !== ((B = M.current) == null ? void 0 : B.getModel()) && (p && Xi.set(A, (K = M.current) == null ? void 0 : K.saveViewState()), (q = M.current) == null || q.setModel($), p && ((de = M.current) == null || de.restoreViewState(Xi.get(o))));
  }, [o], E), Fe(() => {
    var $;
    ($ = M.current) == null || $.updateOptions(c);
  }, [c], E), Fe(() => {
    !M.current || r === void 0 || (M.current.getOption(T.current.editor.EditorOption.readOnly) ? M.current.setValue(r) : r !== M.current.getValue() && (w.current = !0, M.current.executeEdits("", [{ range: M.current.getModel().getFullModelRange(), text: r, forceMoveMarkers: !0 }]), M.current.pushUndoStop(), w.current = !1));
  }, [r], E), Fe(() => {
    var B, K;
    let $ = (B = M.current) == null ? void 0 : B.getModel();
    $ && i && ((K = T.current) == null || K.editor.setModelLanguage($, i));
  }, [i], E), Fe(() => {
    var $;
    l !== void 0 && (($ = M.current) == null || $.revealLine(l));
  }, [l], E), Fe(() => {
    var $;
    ($ = T.current) == null || $.editor.setTheme(s);
  }, [s], E);
  let L = k.useCallback(() => {
    var $;
    if (!(!D.current || !T.current) && !F.current) {
      W.current(T.current);
      let B = o || n, K = Kn(T.current, r || e || "", t || i || "", B || "");
      M.current = ($ = T.current) == null ? void 0 : $.editor.create(D.current, { model: K, automaticLayout: !0, ...c }, f), p && M.current.restoreViewState(Xi.get(B)), T.current.editor.setTheme(s), l !== void 0 && M.current.revealLine(l), b(!0), F.current = !0;
    }
  }, [e, t, n, r, i, o, c, f, p, s, l]);
  k.useEffect(() => {
    E && V.current(M.current, T.current);
  }, [E]), k.useEffect(() => {
    !S && !E && L();
  }, [S, E, L]), I.current = r, k.useEffect(() => {
    var $, B;
    E && v && (($ = U.current) == null || $.dispose(), U.current = (B = M.current) == null ? void 0 : B.onDidChangeModelContent((K) => {
      w.current || v(M.current.getValue(), K);
    }));
  }, [E, v]), k.useEffect(() => {
    if (E) {
      let $ = T.current.editor.onDidChangeMarkers((B) => {
        var q;
        let K = (q = M.current.getModel()) == null ? void 0 : q.uri;
        if (K && B.find((de) => de.path === K.path)) {
          let de = T.current.editor.getModelMarkers({ resource: K });
          x == null || x(de);
        }
      });
      return () => {
        $ == null || $.dispose();
      };
    }
    return () => {
    };
  }, [E, x]);
  function _() {
    var $, B;
    ($ = U.current) == null || $.dispose(), m ? p && Xi.set(o, M.current.saveViewState()) : (B = M.current.getModel()) == null || B.dispose(), M.current.dispose();
  }
  return Qn.createElement(xh, { width: y, height: C, isEditorReady: E, loading: a, _ref: D, className: z, wrapperProps: j });
}
var Bx = Wx, Hx = k.memo(Bx), Ux = Hx;
const kh = "nb.calls.quick";
function sc() {
  try {
    return localStorage.getItem(kh) === "1";
  } catch {
    return !1;
  }
}
function Vx(e) {
  try {
    localStorage.setItem(kh, e ? "1" : "0");
  } catch {
  }
}
function Sh(e) {
  return e.choices[0].template.replace("{args}", e.params.map((t) => t.value).join(", "));
}
const fd = "nb-call-style", Kx = `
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
function Ch() {
  if (document.getElementById(fd)) return;
  const e = document.createElement("style");
  e.id = fd, e.textContent = Kx, document.head.appendChild(e);
}
function Eh(e, t, n) {
  Ch(), zh(e);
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
  const c = t.params.map((v) => {
    const x = document.createElement("label"), E = document.createElement("span");
    E.textContent = `${v.name} `;
    const b = document.createElement("em");
    b.textContent = v.type, E.appendChild(b);
    const S = document.createElement("input");
    return S.value = v.value, S.dataset.param = v.name, S.spellcheck = !1, x.append(E, S), a.appendChild(x), S;
  }), f = () => t.choices[r].template.replace("{args}", c.map((v) => v.value).join(", ")), p = document.createElement("code");
  p.className = "nb-call-preview";
  const m = () => p.textContent = f(), y = () => {
    l.replaceChildren();
    const v = document.createElement("div");
    v.className = "nb-nav-sec nb-call-sec", v.textContent = "Use the result", l.appendChild(v), t.choices.forEach((x, E) => {
      const b = document.createElement("div");
      b.className = "nb-nav-item" + (E === r ? " nb-sel" : ""), b.setAttribute("role", "option"), b.setAttribute("aria-selected", String(E === r)), b.dataset.choice = x.id;
      const S = document.createElement("span");
      S.className = "nb-nav-name", S.textContent = x.label, b.appendChild(S), b.onmousedown = (N) => N.preventDefault(), b.onclick = () => {
        r = E, y(), m();
      }, l.appendChild(b);
    });
  }, C = document.createElement("label");
  C.className = "nb-call-quick";
  const z = document.createElement("input");
  z.type = "checkbox", z.checked = sc(), z.onchange = () => Vx(z.checked), C.append(z, " Write calls at once next time");
  const j = document.createElement("span");
  j.className = "nb-nav-help", j.textContent = "↑↓ use · Enter write · Esc back";
  const d = document.createElement("button");
  d.type = "button", d.className = "nb-call-write", d.textContent = "Write the call", d.onclick = () => n.onWrite(f()), e.replaceChildren(i, l, ...c.length ? [a] : [], p, d, C, j), y(), m(), a.oninput = m, e.tabIndex = -1, e.onkeydown = (v) => {
    v.key === "ArrowDown" || v.key === "ArrowUp" ? (v.preventDefault(), r = (r + (v.key === "ArrowDown" ? 1 : t.choices.length - 1)) % t.choices.length, y(), m()) : v.key === "Enter" ? (v.preventDefault(), n.onWrite(f())) : v.key === "Escape" && (v.preventDefault(), n.onBack());
  };
  const h = (v) => {
    e.contains(v.relatedTarget) || setTimeout(() => e.isConnected && e.dataset.step === "call" && !e.contains(document.activeElement) && n.onLeave(), 0);
  };
  ra.set(e, h), e.addEventListener("focusout", h), e.dataset.step = "call", (c[0] ?? e).focus();
}
function zh(e) {
  e.onkeydown = null;
  const t = ra.get(e);
  t && e.removeEventListener("focusout", t), ra.delete(e), delete e.dataset.step;
}
const ra = /* @__PURE__ */ new WeakMap(), pd = {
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
}, jh = {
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
}, hd = /[A-Za-z0-9_.?\[\]()']/, md = { ArrowDown: 1, ArrowUp: -1, PageDown: 8, PageUp: -8, Home: -1 / 0, End: 1 / 0 };
function Qx(e, t, n) {
  return n === 0 ? 0 : t === 1 / 0 ? n - 1 : t === -1 / 0 ? 0 : Math.abs(t) === 1 ? (e + t + n) % n : Math.max(0, Math.min(n - 1, e + t));
}
function gd(e, t) {
  return t.map((n) => ({ kind: jh[e] ?? "local", section: e, label: n.name, detail: n.type, insert: n.path, fit: !!n.fit, value: n }));
}
function nl(e, t) {
  return t.map((n) => ({ kind: jh[e] ?? "new", section: e, label: n.label, detail: n.detail, insert: n.insert, fit: !0, expected: n.expected, function: n.function }));
}
function Yx(e) {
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
      const a = t.getPosition(), c = s.getLineContent(a.lineNumber);
      let f = a.column - 1;
      for (; f > 0 && hd.test(c[f - 1]); ) f--;
      this.position = { lineNumber: a.lineNumber, column: f + 1 }, this.replace = new n.Range(a.lineNumber, f + 1, a.lineNumber, a.column);
    }
    this.node = document.createElement("div"), this.node.className = "nb-nav", this.node.setAttribute("role", "listbox"), this.node.setAttribute("aria-label", "Expression helper"), this.node.onmousedown = (a) => {
      a.preventDefault(), a.stopPropagation();
    };
    const l = `nb-navigator-${++qx}`;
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
    const a = t.getModel(), c = { line: l.position.lineNumber - 1, column: (l.selection ? l.replace.startColumn : l.replace.endColumn) - 1 };
    let f, p = [];
    try {
      if (f = await r.query(a.getValue(), "expr.helper", l.expectedParam ? { at: c, expected: l.expectedParam } : { at: c }), l.selection) {
        const C = { line: l.replace.endLineNumber - 1, column: l.replace.endColumn - 1 };
        p = (await r.query(a.getValue(), "expr.operators", { start: c, end: C })).operators;
      }
    } catch (C) {
      return console.warn("[helpers] expr.helper failed", C), null;
    }
    l.expected = f.expected;
    const m = [
      ...p.map((C) => ({ kind: "operator", section: "Operators", label: C.label, detail: C.result, insert: C.insert, fit: C.fit, cursor: C.cursor, operand: C.operand })),
      ...f.groups.flatMap((C) => gd(C.name, C.entries)),
      ...nl("New value", f.newValues ?? []),
      ...nl("Literals", f.literals ?? []),
      ...nl("Functions", f.functions ?? [])
    ], y = m.findIndex((C) => C.section === "Operators" && C.fit);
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
    var m;
    const t = this.editor.getModel(), n = this.editor.getPosition();
    if (!t || !n || n.lineNumber !== this.position.lineNumber || n.column < this.position.column) return this.close();
    const r = this.editor.getSelection(), o = !!r && !r.isEmpty() && r.startLineNumber === n.lineNumber && r.startColumn === this.position.column ? "" : t.getValueInRange({ startLineNumber: n.lineNumber, startColumn: this.position.column, endLineNumber: n.lineNumber, endColumn: n.column });
    if ([...o].some((y) => !hd.test(y))) return this.close();
    this.replace = { startLineNumber: n.lineNumber, startColumn: this.position.column, endLineNumber: n.lineNumber, endColumn: n.column };
    const s = o.lastIndexOf("."), l = s < 0 ? "" : o.slice(0, s).replace(/\?$/, ""), a = s < 0 ? o : o.slice(s + 1), c = (y) => y.replace(/\?\./g, ".").replace(/\?$/, ""), f = c(l);
    for (; this.levels.length > 1 && !(f === c(this.level().title) || f.startsWith(c(this.level().title) + ".")); ) this.levels.pop();
    for (; f && c(this.level().title) !== f; ) {
      const y = c(this.level().title), C = f.split(".").slice(0, y ? y.split(".").length + 1 : 1).join("."), z = this.level().rows.find((j) => j.value && c(j.value.path) === C);
      if (!((m = z == null ? void 0 : z.value) != null && m.expandable)) return this.close();
      if (await this.down(z), this.closed || c(this.level().title) !== C) return this.close();
    }
    this.filter = a;
    const p = this.level();
    if (p.selected = Mr(this.visible()), this.visible().length === 0) return this.close();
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
      }), s = gd("", o.entries);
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
      if (sc()) return this.accept({ ...n, insert: Sh(o) });
      this.unlisten(), this.node.onmousedown = (s) => s.stopPropagation(), this.node.classList.add("nb-nav-call"), Eh(this.node, o, {
        onWrite: (s) => this.accept({ ...n, insert: s }),
        onBack: () => {
          zh(this.node), this.node.classList.remove("nb-nav-call"), this.node.onmousedown = (s) => {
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
    else if (md[t.key] !== void 0 && !t.altKey)
      r.selected = Qx(r.selected, md[t.key], n.length), this.render();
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
    const r = pd[t.kind];
    return n.append(De("nb-nav-dkind", r.name)), n.append(vd(t.insert || t.label)), t.kind === "operator" ? n.append(dt("gives", t.detail)) : t.kind === "function" ? n.append(dt("signature", t.detail)) : t.detail && n.append(dt("type", t.detail)), t.fit ? n.append(dt("fits", `✓ a value of ${this.expected}`, "nb-fit")) : (i = t.value) != null && i.deeper ? n.append(dt("holds", `values that fit ${this.expected}: → to see them`)) : n.append(dt("fits", `no: ${this.expected} is expected here`, "nb-no-fit")), (o = t.value) != null && o.expandable && !t.value.deeper && n.append(dt("members", "→ to see them")), t.expected && n.append(dt("next", `the helper opens for a ${t.expected}`)), t.function && n.append(dt("next", "Enter: how to use its result, and its arguments")), t.operand && n.append(dt("next", "the cursor goes to the operand still to write")), n;
  }
  render() {
    const t = this.node;
    t.replaceChildren();
    const n = Ir("nb-nav-head");
    n.append(De("", "Expected "), vd(this.expected)), this.levels.length > 1 && n.append(De("nb-nav-path", `  ${this.level().title} ›`)), this.filter && n.append(De("nb-nav-filter", `  “${this.filter}”`)), t.append(n);
    const r = Ir("nb-nav-body"), i = Ir("nb-nav-list"), o = this.visible(), s = this.level();
    let l = null;
    o.forEach((c, f) => {
      var C, z;
      c.section && c.section !== l && i.append(De("nb-nav-group", c.section)), l = c.section;
      const p = document.createElement("div");
      p.className = "nb-nav-item" + (f === s.selected ? " nb-sel" : "") + (!c.fit && !((C = c.value) != null && C.deeper) ? " nb-no" : ""), p.setAttribute("role", "option"), p.setAttribute("aria-selected", String(f === s.selected)), p.dataset.insert = c.insert, c.value && (p.dataset.path = c.value.path), c.function && (p.dataset.function = c.function);
      const m = pd[c.kind], y = De("nb-nav-icon", m.badge);
      if (y.style.background = m.color, y.title = m.name, p.dataset.kind = c.kind, p.append(y, De("nb-nav-name", c.label), De("nb-nav-type" + (c.fit ? " nb-fit" : ""), Yx(c) + (c.fit ? " ✓" : ""))), (z = c.value) != null && z.expandable) {
        const j = De("nb-nav-more", "›");
        j.title = "Members (→)", j.onclick = (d) => {
          d.stopPropagation(), s.selected = f, this.down(c);
        }, p.append(j);
      }
      p.onclick = () => this.accept(c), i.append(p);
    }), o.length || i.append(De("nb-nav-empty", "nothing fits here")), r.append(i, this.details(o[s.selected])), t.append(r), t.append(De("nb-nav-help", "↑↓ move · → members · ← back · Enter/Tab insert · Esc close")), this.editor.layoutContentWidget(this.widget);
    const a = () => {
      const c = i.querySelector(".nb-sel");
      c && (c.offsetTop < i.scrollTop ? i.scrollTop = c.offsetTop : c.offsetTop + c.offsetHeight > i.scrollTop + i.clientHeight && (i.scrollTop = c.offsetTop + c.offsetHeight - i.clientHeight));
    };
    a(), requestAnimationFrame(
      () => requestAnimationFrame(() => {
        const c = t.getBoundingClientRect(), f = Math.max(c.bottom - window.innerHeight, -c.top) + 4;
        f <= 4 || !i.isConnected || (i.style.maxHeight = `${Math.max(88, i.clientHeight - f)}px`, a());
      })
    );
  }
}
let qx = 0;
function dt(e, t, n = "") {
  const r = Ir("nb-nav-dline" + (n ? " " + n : ""));
  return r.append(De("nb-nav-dlabel", e), De("nb-nav-dvalue", t)), r;
}
function Ir(e) {
  const t = document.createElement("div");
  return t.className = e, t;
}
function De(e, t) {
  const n = document.createElement("span");
  return n.className = e, n.textContent = t, n;
}
function vd(e) {
  const t = document.createElement("code");
  return t.textContent = e, t;
}
const Gx = `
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
`, fo = `
<symbol id="nb-i-declare" viewBox="0 0 32 20"><rect x="1" y="1" width="30" height="18" rx="9" fill="#475569"/><text x="16" y="13.8" text-anchor="middle" font-family="system-ui, -apple-system, 'Segoe UI', sans-serif" font-weight="700" font-size="10.5" fill="#fff">var+</text></symbol>
<symbol id="nb-i-assign" viewBox="0 0 32 20"><rect x="1" y="1" width="30" height="18" rx="9" fill="#475569"/><text x="16" y="15.6" text-anchor="middle" font-family="system-ui, -apple-system, 'Segoe UI', sans-serif" font-weight="700" font-size="16" fill="#fff">=</text></symbol>
<symbol id="nb-i-expr" viewBox="0 0 32 20"><rect x="1" y="1" width="30" height="18" rx="9" fill="#94a3b8"/><circle cx="10.5" cy="10" r="1.7" fill="#fff"/><circle cx="16" cy="10" r="1.7" fill="#fff"/><circle cx="21.5" cy="10" r="1.7" fill="#fff"/></symbol>
<symbol id="nb-i-call" viewBox="0 0 32 20"><rect x="1" y="1" width="30" height="18" rx="9" fill="#2563eb"/><text x="16" y="14.4" text-anchor="middle" font-weight="700" font-size="12" fill="#fff"><tspan font-family="Georgia, 'Times New Roman', serif" font-style="italic">f</tspan><tspan font-family="system-ui, sans-serif" font-size="11">()</tspan></text></symbol>
<symbol id="nb-i-check" viewBox="0 0 32 20"><rect x="1" y="1" width="30" height="18" rx="9" fill="#2563eb"/><text x="16" y="14.4" text-anchor="middle" font-weight="700" font-size="12" fill="#fff"><tspan font-family="Georgia, 'Times New Roman', serif" font-style="italic">f</tspan><tspan font-family="system-ui, sans-serif" font-size="11">()</tspan></text><circle cx="27" cy="15" r="4" fill="#b42318" stroke="#fff" stroke-width="1"/><path d="M27 12.9v2.4M25.8 15.3l1.2 1.4 1.2-1.4" stroke="#fff" stroke-width="1.2" fill="none" stroke-linecap="round"/></symbol>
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
`, yd = 96, Zx = 18, ia = 2, ft = (e) => 18 + Zx * Math.min(e, ia), Vo = /* @__PURE__ */ new Set(["declare", "assign", "expr", "call", "check"]), Xx = [
  [/^(http|graphql|websocket|grpc|websub|soap|salesforce|github|stripe|twilio|slack)$/, "web"],
  [/^(sql|mysql|postgresql|mssql|oracledb|java\.jdbc|mongodb|redis|persist|aws\.dynamodb|cassandra|snowflake)$/, "db"],
  [/^(kafka|rabbitmq|nats|java\.jms|ibm\.ibmmq|asb|aws\.sqs|mqtt|googleapis\.pubsub)$/, "queue"],
  [/^(email|smtp|googleapis\.gmail)$/, "mail"],
  [/^(ai|openai|anthropic|mistral|azure\.openai|ollama)$/, "ai"]
];
function lc(e) {
  var n;
  const t = (e ?? "").split(":")[0].toLowerCase();
  return ((n = Xx.find(([r]) => r.test(t))) == null ? void 0 : n[1]) ?? "plug";
}
const fn = {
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
}, po = {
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
}, rl = {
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
}, hi = {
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
}, il = /* @__PURE__ */ new Set(["while", "foreach"]), Jx = /* @__PURE__ */ new Set(["call", "resource", "remote", "activity", "human", "subflow", "start", "wait", "commit"]);
function xd(e) {
  return { symbol: hi[e] ?? "expr", colour: fn[po[e] ?? "data"] };
}
function bd() {
  if (document.getElementById("nb-rail-symbols")) return;
  const e = document.createElementNS("http://www.w3.org/2000/svg", "svg");
  e.id = "nb-rail-symbols", e.setAttribute("aria-hidden", "true"), e.style.cssText = "position:absolute;width:0;height:0;overflow:hidden", e.innerHTML = `<defs>${fo}</defs>`, document.body.appendChild(e);
}
function eb(e) {
  return e.connector && (e.kind === "resource" || e.kind === "remote" || e.kind === "connection") ? lc(e.connector.type) : hi[e.kind] ?? "expr";
}
const Nh = "nb.rail.mode", ol = 16;
function tb() {
  try {
    const e = localStorage.getItem(Nh);
    return e === "collapsed" ? e : "rail";
  } catch {
    return "rail";
  }
}
const pn = (e, t, n, r = 20, i = r) => `<use href="#nb-i-${e}" x="${t - i / 2}" y="${n - r / 2}" width="${i}" height="${r}"/>`;
function nb(e, t, n) {
  var i;
  const r = [];
  if (e.kind === "resource" || e.kind === "remote" || e.kind === "connection")
    r.push(pn(lc((i = e.connector) == null ? void 0 : i.type), t, n)), e.kind === "connection" ? r.push(`<circle cx="${t + 7}" cy="${n - 7}" r="4.4" fill="#15803d"/><path d="M${t + 7} ${n - 9.2}v4.4M${t + 4.8} ${n - 7}h4.4" stroke="#fff" stroke-width="1.6" stroke-linecap="round"/>`) : r.push(pn("arrow-r", t + 15, n, 18, 11), pn(e.kind === "resource" ? "res" : "op", t + 28, n, 18));
  else {
    const o = hi[e.kind] ?? "expr";
    r.push(Vo.has(o) ? pn(o, t, n, 20, 32) : pn(o, t, n));
  }
  if (e.checked && Jx.has(e.kind)) {
    const o = t + (Vo.has(hi[e.kind] ?? "") ? 12 : 7);
    r.push(`<circle cx="${o}" cy="${n + 6}" r="4" fill="#b42318" stroke="#fff" stroke-width="1"/><path d="M${o} ${n + 3.9}v2.4M${o - 1.2} ${n + 6.3}l1.2 1.4 1.2-1.4" stroke="#fff" stroke-width="1.2" fill="none" stroke-linecap="round"/>`);
  }
  return r.join("");
}
const wd = "nb-rail-style", rb = `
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
function ib() {
  if (document.getElementById(wd)) return;
  const e = document.createElement("style");
  e.id = wd, e.textContent = rb, document.head.appendChild(e);
}
class ob {
  constructor(t, n, r) {
    this.editor = t, this.monaco = n, this.source = r, this.functions = [], this.starts = /* @__PURE__ */ new Map(), this.timer = null, this.frame = 0, this.generation = 0, this.disposables = [], this.mode = tb(), this.width = this.mode === "collapsed" ? ol : yd, this.listeners = /* @__PURE__ */ new Set(), this.card = null, this.pressed = null, this.selecting = null, ib(), this.resize(), this.decorations = t.createDecorationsCollection(), this.svg = document.createElementNS("http://www.w3.org/2000/svg", "svg"), this.svg.classList.add("nb-rail-svg"), this.svg.setAttribute("aria-hidden", "true");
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
        var c;
        const l = (c = s.target.position) == null ? void 0 : c.lineNumber, a = this.band(s);
        if (this.pressed = a === "rail" && l && this.stepAt(l) ? { line: l, x: s.event.posx, y: s.event.posy } : null, a === "numbers" && l) {
          const f = this.editor.getSelection();
          this.selecting = s.event.shiftKey && f ? f.getStartPosition().lineNumber : l, this.selectLines(this.selecting, l), s.event.preventDefault();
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
  /** The mode and the functions' steps. */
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
        localStorage.setItem(Nh, t);
      } catch {
      }
      this.width = t === "collapsed" ? ol : yd, this.resize(), this.renderTools(), this.redraw(), this.listeners.forEach((n) => n());
    }
  }
  /** The button at the column's foot: collapse or expand. */
  renderTools() {
    const t = (n, r, i) => {
      const o = document.createElement("button");
      return o.type = "button", o.textContent = r, o.title = n, o.setAttribute("aria-label", n), o.dataset.rail = i, o.onmousedown = (s) => s.preventDefault(), o.onclick = () => this.setMode(i), o;
    };
    this.tools.replaceChildren(this.mode === "collapsed" ? t("Show the flow rail", "›", "rail") : t("Collapse the flow rail", "‹", "collapsed"));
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
    const n = (i, o) => t.push({ range: new this.monaco.Range(i + 1, 1, i + 1, 1), options: { linesDecorationsClassName: ["nb-rail", ...o].join(" ") } }), r = (i, o) => ["nb-rail-i", `nb-rail-k-${i}`, `nb-rail-x${Math.min(o, ia)}`];
    for (const i of this.functions)
      if (!(i.last <= i.first)) {
        n(i.first, ["nb-rail-start"]);
        for (let o = i.first + 1; o < i.last; o++) {
          const s = Math.min(ia, Math.max(0, ...i.steps.filter((p) => p.first < o && o < p.last).map((p) => p.depth + 1))), l = i.steps.find((p) => p.first === o), a = i.branches.find((p) => p.line === o), c = i.steps.find((p) => p.last === o && il.has(p.kind)), f = [`nb-rail-l${s}`];
          l ? (this.starts.set(o, l), f.push(...r(l.kind, l.depth))) : a ? f.push(...r("branch", a.depth)) : c && f.push(...r("loop", c.depth + 1)), n(o, f);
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
    var d, h, v;
    const t = this.editor, n = t.getLayoutInfo(), r = t.getOption(this.monaco.editor.EditorOption.lineHeight), i = this.svg.parentElement, o = this.width + this.numbersWidth();
    this.resize(), i.style.left = `${n.decorationsLeft}px`, i.style.width = `${o}px`, i.style.height = `${n.height}px`, this.svg.setAttribute("width", String(o)), this.svg.dataset.railWidth = String(this.width), this.svg.setAttribute("height", String(n.height));
    const s = t.getScrollTop(), l = (x) => t.getTopForLineNumber(x + 1) - s + r / 2, a = (x) => {
      var E;
      return x > 0 && t.getTopForLineNumber(x + 2) - t.getTopForLineNumber(x + 1) < 1 && x + 1 < (((E = t.getModel()) == null ? void 0 : E.getLineCount()) ?? 0);
    }, c = t.getVisibleRanges(), f = (((d = c[0]) == null ? void 0 : d.startLineNumber) ?? 1) - 2, p = (((h = c[c.length - 1]) == null ? void 0 : h.endLineNumber) ?? 0) + 1, m = (((v = t.getPosition()) == null ? void 0 : v.lineNumber) ?? 0) - 1, y = [], C = t.getOption(this.monaco.editor.EditorOption.fontInfo), z = o - 6;
    for (const x of c)
      for (let E = x.startLineNumber; E <= x.endLineNumber; E++)
        y.push(`<text class="nb-rail-num" data-num="${E}" x="${z}" y="${l(E - 1)}" text-anchor="end" dominant-baseline="central" font-family="${C.fontFamily.replace(/"/g, "'")}" font-size="${C.fontSize}" fill="${E - 1 === m ? "#0b216f" : "#237893"}">${E}</text>`);
    const j = (x, E, b, S, N, T = !1) => {
      const M = Math.min(r / 2, (S - b) / 2);
      y.push(
        `<path d="M${x} ${b}C${x} ${b + M} ${E} ${b + M * 0.4} ${E} ${b + M}V${S - M}C${E} ${S - M * 0.4} ${x} ${S - M} ${x} ${S}" fill="none" stroke="${N}" stroke-width="1.6"${T ? ' stroke-dasharray="3 2"' : ""}/>`
      );
    };
    if (this.mode === "collapsed") {
      for (const x of this.functions)
        for (const E of x.steps)
          E.first < f || E.first > p || a(E.first) || y.push(`<circle data-line="${E.first}" data-kind="${E.kind}" cx="${ol / 2}" cy="${l(E.first)}" r="2.6" fill="${fn[po[E.kind] ?? "data"]}"/>`);
      this.svg.innerHTML = `<defs>${fo}</defs>` + y.join("");
      return;
    }
    for (const x of this.functions) {
      if (x.last <= x.first || x.last < f || x.first > p) continue;
      y.push(`<path d="M${ft(0)} ${l(x.first)}V${l(x.last)}" stroke="${fn.rail}" stroke-width="2"/>`);
      for (const b of x.steps) {
        if (b.last <= b.first || b.last < f || b.first > p || !x.steps.some((N) => N.depth === b.depth + 1 && N.first > b.first && N.last < b.last)) continue;
        const S = fn[po[b.kind] ?? "data"];
        if (j(ft(b.depth), ft(b.depth + 1), l(b.first), l(b.last), S, il.has(b.kind)), il.has(b.kind) && l(b.last) - l(b.first) >= 2 * r) {
          const N = ft(b.depth + 1), T = l(b.last) - r * 0.55;
          y.push(`<path d="M${N - 4.5} ${T + 3}l4.5 -5.5 4.5 5.5" fill="none" stroke="${S}" stroke-width="2" stroke-linejoin="round" stroke-linecap="round"/>`);
        }
      }
      for (const b of x.branches) {
        if (b.line < f || b.line > p || a(b.line)) continue;
        const S = x.steps.find((D) => D.depth === b.depth && D.first < b.line && b.line < D.last), N = fn[po[(S == null ? void 0 : S.kind) ?? "if"] ?? "decide"], T = ft(b.depth + 1), M = l(b.line);
        y.push(`<path d="M${ft(b.depth)} ${M}H${T}" stroke="${N}" stroke-width="1.2" stroke-dasharray="2 2"/>`), y.push(`<path d="M${T} ${M - 3.5}l3.5 3.5-3.5 3.5-3.5-3.5z" fill="#fff" stroke="${N}" stroke-width="1.4"/>`);
      }
      y.push(pn(x.workflow ? "wstart" : "start", ft(0), l(x.first), x.workflow ? 18 : 16)), y.push(pn(x.workflow ? "wend" : "end", ft(0), l(x.last), x.workflow ? 18 : 16));
      const E = x.steps.filter((b) => b.first <= m && m <= b.last).sort((b, S) => S.depth - b.depth)[0];
      for (const b of x.steps)
        if (!(b.first < f || b.first > p || a(b.first))) {
          if (b === E) {
            const S = ft(b.depth), N = l(b.first);
            y.push(
              Vo.has(hi[b.kind] ?? "") && !b.connector ? `<rect x="${S - 18.5}" y="${N - 12}" width="37" height="24" rx="12" fill="#fff" stroke="${fn.guard}" stroke-width="1.8" stroke-opacity=".9"/>` : `<circle cx="${S}" cy="${N}" r="12.5" fill="#fff" stroke="${fn.guard}" stroke-width="1.8" stroke-opacity=".9"/>`
            );
          }
          y.push(`<g data-line="${b.first}" data-kind="${b.kind}"${b.connector ? ` data-connector="${lc(b.connector.type)}"` : ""}>${nb(b, ft(b.depth), l(b.first))}</g>`);
        }
    }
    this.svg.innerHTML = `<defs>${fo}</defs>` + y.join("");
  }
  /** The card of the step on a line (1-based): what it is, its code, a client call's connector and operation, and the low-code view. */
  openCard(t) {
    var j;
    const n = this.stepAt(t);
    if ((j = this.card) == null || j.close(), !n) return;
    this.tip.style.display = "none";
    const r = document.createElement("div");
    r.className = "nb-nav nb-rail-card", r.setAttribute("role", "dialog"), r.setAttribute("aria-label", `Step: ${rl[n.kind] ?? n.kind}`);
    const i = document.createElement("div");
    i.className = "nb-rail-card-head";
    const o = document.createElementNS("http://www.w3.org/2000/svg", "svg"), s = eb(n), l = Vo.has(s) ? 32 : 20;
    o.setAttribute("width", String(l)), o.setAttribute("height", "20"), o.setAttribute("aria-hidden", "true"), o.innerHTML = `<defs>${fo}</defs><use href="#nb-i-${s}" width="${l}" height="20"/>`;
    const a = document.createElement("span");
    a.textContent = rl[n.kind] ?? n.kind, i.append(o, a);
    const c = document.createElement("code");
    c.textContent = n.text, r.append(i, c);
    const f = [];
    if (n.connector && f.push(["Connection", `${n.connector.name}${n.connector.type ? ` (${n.connector.type})` : ""}`]), n.operation && f.push([n.kind === "resource" ? "Resource" : "Operation", n.operation]), n.checked && f.push(["May fail", "`check` ends the function with its error"]), n.last > n.first && f.push(["Lines", `${n.first + 1}–${n.last + 1}`]), f.length) {
      const d = document.createElement("dl");
      for (const [h, v] of f) {
        const x = document.createElement("dt");
        x.textContent = h;
        const E = document.createElement("dd");
        E.textContent = v, d.append(x, E);
      }
      r.appendChild(d);
    }
    const p = document.createElement("div");
    p.className = "nb-rail-card-actions";
    const m = () => {
      var d;
      this.editor.removeContentWidget(z), document.removeEventListener("mousedown", C, !0), ((d = this.card) == null ? void 0 : d.close) === m && (this.card = null);
    }, y = (d, h, v) => {
      const x = document.createElement("button");
      return x.type = "button", x.dataset.card = d, x.textContent = h, x.onclick = () => {
        m(), v();
      }, p.appendChild(x), x;
    };
    this.openLowCode && y("lowcode", "Open in the low-code view", () => {
      var d;
      return (d = this.openLowCode) == null ? void 0 : d.call(this, t);
    }), y("close", "Close", () => this.editor.focus()), r.appendChild(p), r.onkeydown = (d) => {
      d.key === "Escape" && (d.preventDefault(), m(), this.editor.focus());
    };
    const C = (d) => {
      r.contains(d.target) || m();
    }, z = {
      getId: () => "nb-rail-card",
      getDomNode: () => r,
      allowEditorOverflow: !0,
      getPosition: () => ({ position: { lineNumber: t, column: 1 }, preference: [this.monaco.editor.ContentWidgetPositionPreference.BELOW, this.monaco.editor.ContentWidgetPositionPreference.ABOVE] })
    };
    this.editor.addContentWidget(z), this.card = { line: t, close: m }, setTimeout(() => document.addEventListener("mousedown", C, !0), 0), requestAnimationFrame(() => {
      var d;
      return (d = p.querySelector("button")) == null ? void 0 : d.focus();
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
    o.textContent = rl[r.kind] ?? r.kind;
    const s = document.createElement("code");
    s.textContent = r.text;
    const l = r.connector ? ` · ${r.connector.name}${r.connector.type ? ` (${r.connector.type})` : ""} → ${r.operation ?? ""}` : "";
    this.tip.replaceChildren(o, l + " · ", s), this.tip.style.display = "block", this.tip.style.left = `${this.width + 4}px`, this.tip.style.top = `${this.editor.getTopForLineNumber(n) - this.editor.getScrollTop() + i + 2}px`;
  }
}
function Mh(e) {
  const t = e.indexOf("${");
  if (t < 0) return null;
  let n = 0, r = t + 2;
  for (; r < e.length; r++)
    if (e[r] === "{") n++;
    else if (e[r] === "}" && n-- === 0) break;
  return { text: e.slice(0, t) + e.slice(t + 2, r) + e.slice(r + 1), start: t, end: r - 2 };
}
const kd = (e, t = "") => {
  var n;
  return (((n = Mh(e)) == null ? void 0 : n.text) ?? e).replace("$0", t);
};
function Sd(e) {
  const t = e.querySelector(".nb-sel");
  if (!t) return;
  const n = t.offsetTop - e.offsetTop;
  n < e.scrollTop ? e.scrollTop = n : n + t.offsetHeight > e.scrollTop + e.clientHeight && (e.scrollTop = n + t.offsetHeight - e.clientHeight);
}
const Cd = (e) => /^[A-Za-z_][A-Za-z0-9_]*$/.test(e), Ed = "nb-stmt-style", sb = `
.monaco-editor .margin-view-overlays .cldr.nb-stmt-handle{cursor:grab}
.nb-stmt-drop{border-top:2px solid #0b7a75}
.nb-stmt-drop-after{border-bottom:2px solid #0b7a75}
.nb-stmt-moving{background:rgba(11,122,117,.08)}
.nb-stmt-add{display:inline-flex;align-items:center;justify-content:center;width:18px;height:16px;margin-left:8px;padding:0;border:1px solid #0b7a75;border-radius:4px;background:#e0f2f0;color:#0b7a75;font:12px/1 var(--bviz-mono,monospace);cursor:pointer}
.nb-stmt-add:focus-visible{outline:2px solid #0b7a75;outline-offset:1px}
.nb-stmt-palette{position:absolute;width:320px;display:flex;flex-direction:column;z-index:20}
.nb-stmt-palette .nb-nav-list{max-height:340px}
.nb-stmt-palette .nb-nav-sec{padding:6px 10px 2px;font:600 10.5px var(--bviz-sans,system-ui);letter-spacing:.06em;text-transform:uppercase;color:#475569}
.nb-stmt-group{display:flex;align-items:center;gap:6px;padding:4px 10px 1px 12px;font:500 10.5px var(--bviz-sans,system-ui);color:#64748b}
.nb-stmt-group::before{content:'';width:6px;height:6px;border-radius:50%;background:var(--nb-group,#94a3b8)}
.nb-stmt-palette .nb-nav-item{gap:8px;padding:3px 10px 3px 14px;border-left:2px solid transparent}
.nb-stmt-palette .nb-nav-item.nb-sel{border-left-color:var(--nb-group,#2563eb)}
.nb-stmt-icon{position:relative;flex:none;display:inline-flex;align-items:center;justify-content:center;width:34px;height:22px}
.nb-stmt-icon svg{width:32px;height:20px}
.nb-stmt-icon .nb-stmt-fails{position:absolute;right:-1px;bottom:-1px;width:7px;height:7px;border-radius:50%;background:#b42318;border:1.5px solid #fff}
.nb-stmt-text{display:flex;flex-direction:column;min-width:0;flex:1}
.nb-stmt-text .nb-nav-name{font:12.5px var(--bviz-mono,monospace)}
.nb-stmt-hint{font:11px var(--bviz-sans,system-ui);color:#64748b;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}
.nb-stmt-preview{margin:4px 8px 2px;padding:5px 8px;border-radius:5px;background:#f8fafc;border:1px solid #e2e8f0;font:11.5px/1.45 var(--bviz-mono,monospace);color:#0f172a;white-space:pre;overflow:hidden;text-overflow:ellipsis;max-height:4.5em}
.nb-stmt-preview:empty{display:none}
.nb-stmt-palette input.nb-bad{border-color:#b42318}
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
function lb() {
  if (document.getElementById(Ed)) return;
  const e = document.createElement("style");
  e.id = Ed, e.textContent = sb, document.head.appendChild(e);
}
class ab {
  constructor(t, n, r, i, o) {
    this.editor = t, this.monaco = n, this.source = r, this.openHelper = i, this.rail = o, this.statement = null, this.add = null, this.palette = null, this.retries = 0, this.confirm = null, this.timer = null, this.generation = 0, this.dragging = null, this.pressed = null, this.disposables = [], this.shadowZone = null, this.own = !1, lb(), this.handle = t.createDecorationsCollection(), this.drop = t.createDecorationsCollection();
    const s = n.KeyMod, l = n.KeyCode;
    this.disposables.push(
      t.onDidChangeCursorPosition(() => this.schedule()),
      t.onDidChangeModelContent((a) => {
        var p, m, y;
        if (this.own) return;
        (p = this.confirm) == null || p.close(), (m = this.palette) == null || m.close(), this.schedule();
        const c = a.changes.length === 1 ? a.changes[0] : null, f = (c == null ? void 0 : c.range.startLineNumber) ?? 0;
        c && c.text === "/" && !a.isUndoing && !a.isRedoing && ((y = t.getModel()) == null ? void 0 : y.getLineContent(f).trim()) === "/" && setTimeout(() => void this.openRecipes(f), 0);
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
    a.type = "button", a.className = "nb-stmt-add", a.dataset.stmt = "add", a.dataset.line = String(s), a.textContent = "+", a.title = "Add a statement after this one", a.setAttribute("aria-label", "Add a statement after this one"), a.onmousedown = (f) => f.preventDefault(), a.onclick = () => void this.openPalette(), l.appendChild(a), l.style.marginTop = `-${this.editor.getOption(this.monaco.editor.EditorOption.lineHeight)}px`;
    const c = i.lines.last + 1;
    this.add = {
      getId: () => "nb-stmt-add",
      getDomNode: () => l,
      allowEditorOverflow: !0,
      getPosition: () => ({ position: { lineNumber: c, column: t.getLineMaxColumn(c) }, preference: [this.monaco.editor.ContentWidgetPositionPreference.BELOW] })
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
    var h, v;
    (h = this.palette) == null || h.close();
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
    const a = (x) => kd(x.insert, "…");
    bd(), n.append(r, i, o, l, s);
    let c = [], f = 0;
    const p = () => {
      const x = i.value.trim().toLowerCase(), E = (T) => {
        const M = T.label.toLowerCase();
        return x ? M.startsWith(x) ? 0 : M.includes(x) ? 1 : T.detail.toLowerCase().includes(x) ? 2 : 3 : 0;
      }, b = [...new Set(t.palette.map((T) => T.section))];
      c = t.palette.filter((T) => E(T) < 3).sort((T, M) => b.indexOf(T.section) - b.indexOf(M.section) || E(T) - E(M)), f = Math.min(f, Math.max(0, c.length - 1)), o.replaceChildren();
      let S = "", N = "";
      c.forEach((T, M) => {
        const { symbol: D, colour: V } = xd(T.kind ?? "expression");
        if (T.section !== S) {
          S = T.section, N = "";
          const w = document.createElement("div");
          w.className = "nb-nav-sec", w.textContent = S, o.appendChild(w);
        }
        if (T.group && T.group !== N) {
          N = T.group;
          const w = document.createElement("div");
          w.className = "nb-stmt-group", w.dataset.group = N, w.style.setProperty("--nb-group", V), w.textContent = N, o.appendChild(w);
        }
        const W = document.createElement("div");
        W.className = "nb-nav-item" + (M === f ? " nb-sel" : ""), W.setAttribute("role", "option"), W.dataset.entry = T.label, T.kind && (W.dataset.kind = T.kind), W.style.setProperty("--nb-group", V);
        const U = document.createElement("span");
        if (U.className = "nb-stmt-icon", U.innerHTML = `<svg aria-hidden="true"><use href="#nb-i-${D}" width="100%" height="100%"/></svg>`, T.fails) {
          const w = document.createElement("span");
          w.className = "nb-stmt-fails", w.title = "may fail", U.appendChild(w);
        }
        const I = document.createElement("span");
        I.className = "nb-stmt-text";
        const A = document.createElement("span");
        A.className = "nb-nav-name", A.textContent = T.label;
        const F = document.createElement("span");
        F.className = "nb-stmt-hint", F.textContent = T.detail, I.append(A, F), W.append(U, I), W.title = T.detail, W.onmousedown = (w) => w.preventDefault(), W.onmouseenter = () => {
          l.textContent = a(T), this.shadow(t, T);
        }, W.onmouseleave = () => {
          l.textContent = c[f] ? a(c[f]) : "", this.shadow(t, c[f]);
        }, W.onclick = () => z(T), o.appendChild(W);
      }), l.textContent = c[f] ? a(c[f]) : "", this.shadow(t, c[f]), Sd(o);
    }, m = (v = this.add) == null ? void 0 : v.getDomNode();
    m && (m.style.visibility = "hidden");
    const y = this.editor.onDidScrollChange(() => d()), C = () => {
      y.dispose(), this.editor.removeOverlayWidget(j), this.palette = null, this.shadow(null), m && (m.style.visibility = "");
    }, z = (x) => {
      var E;
      if (x.section === "Functions") {
        this.callStep(t, x, n, C);
        return;
      }
      if ((E = x.types) != null && E.length) {
        this.typeStep(t, x, n, C, d);
        return;
      }
      C(), this.insert(t, x);
    };
    i.onblur = () => setTimeout(() => {
      var x;
      return (x = this.palette) == null ? void 0 : x.close();
    }, 0), i.oninput = () => {
      f = 0, p();
    }, i.onkeydown = (x) => {
      x.key === "ArrowDown" || x.key === "ArrowUp" ? (x.preventDefault(), f = Math.max(0, Math.min(c.length - 1, f + (x.key === "ArrowDown" ? 1 : -1))), p()) : x.key === "Enter" ? (x.preventDefault(), c[f] && z(c[f])) : x.key === "Escape" && (x.preventDefault(), C(), this.editor.focus());
    };
    const j = {
      getId: () => "nb-stmt-palette",
      getDomNode: () => n,
      getPosition: () => null
    }, d = () => {
      const x = this.editor.getModel(), E = this.editor.getDomNode();
      if (!x || !E) return;
      const b = t.lines.last + 1, S = this.editor.getLayoutInfo(), N = this.editor.getScrolledVisiblePosition({ lineNumber: b, column: x.getLineMaxColumn(b) }), T = m == null ? void 0 : m.getBoundingClientRect(), M = T && T.width ? T.right - E.getBoundingClientRect().left + 8 : ((N == null ? void 0 : N.left) ?? S.contentLeft) + 32, D = S.width - S.verticalScrollbarWidth - n.offsetWidth - 8;
      n.style.left = `${Math.max(S.contentLeft, Math.min(M, D))}px`, n.style.top = `${Math.max(4, Math.min((N == null ? void 0 : N.top) ?? 4, S.height - n.offsetHeight - 4))}px`;
    };
    this.editor.addOverlayWidget(j), this.palette = { close: C }, p(), d(), i.focus({ preventScroll: !0 });
  }
  /** A variable before it is written: its type (each with the value it starts with) and its name, in the palette's panel. */
  typeStep(t, n, r, i, o) {
    const s = n.types ?? [];
    r.querySelectorAll("input").forEach((z) => z.onblur = null);
    const l = document.createElement("div");
    l.className = "nb-nav-head", l.textContent = "A new variable: its type and name";
    const a = document.createElement("input");
    a.className = "nb-stmt-name", a.value = n.name ?? "value", a.spellcheck = !1, a.setAttribute("aria-label", "Name of the variable");
    const c = document.createElement("div");
    c.className = "nb-nav-list", c.setAttribute("role", "listbox"), c.setAttribute("aria-label", "Type of the variable");
    const f = document.createElement("span");
    f.className = "nb-nav-help", f.textContent = "↑↓ type · Enter add · Esc back", r.replaceChildren(l, a, c, f);
    let p = 0;
    const m = (z) => {
      const j = s[z], d = j.value === '""' ? '"$0"' : `\${${j.value}}`;
      return { ...n, label: j.type, insert: `${j.type} ${a.value.trim() || n.name} = ${d};`, expected: j.value === '""' ? null : j.type };
    }, y = () => {
      c.replaceChildren(
        ...s.map((z, j) => {
          const d = document.createElement("div");
          d.className = "nb-nav-item" + (j === p ? " nb-sel" : ""), d.setAttribute("role", "option"), d.dataset.type = z.type;
          const h = document.createElement("span");
          h.className = "nb-nav-name", h.textContent = z.type;
          const v = document.createElement("span");
          return v.className = "nb-nav-type", v.textContent = `= ${z.value}`, d.append(h, v), d.onmousedown = (x) => x.preventDefault(), d.onmouseenter = () => this.shadow(t, m(j)), d.onmouseleave = () => this.shadow(t, m(p)), d.onclick = () => {
            p = j, C();
          }, d;
        })
      ), a.classList.toggle("nb-bad", !Cd(a.value.trim())), this.shadow(t, m(p)), Sd(c);
    }, C = () => {
      if (!Cd(a.value.trim())) return a.focus();
      i(), this.insert(t, m(p));
    };
    a.oninput = y, a.onkeydown = (z) => {
      z.key === "ArrowDown" || z.key === "ArrowUp" ? (z.preventDefault(), p = Math.max(0, Math.min(s.length - 1, p + (z.key === "ArrowDown" ? 1 : -1))), y()) : z.key === "Enter" ? (z.preventDefault(), C()) : z.key === "Escape" && (z.preventDefault(), i(), this.openPalette());
    }, a.onblur = () => setTimeout(() => {
      var z;
      return (z = this.palette) == null ? void 0 : z.close();
    }, 0), y(), o(), a.focus({ preventScroll: !0 }), a.select();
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
    var z, j, d;
    const n = this.editor.getModel();
    if (!n || n.getLineContent(t).trim() !== "/") return;
    const r = n.getLineContent(t).replace(/\/\s*$/, ""), i = () => new this.monaco.Range(t, 1, t, n.getLineMaxColumn(t)), o = n.getVersionId();
    this.edit([{ range: i(), text: r }]);
    let s = null;
    try {
      await ((j = (z = this.source).settled) == null ? void 0 : j.call(z)), s = await this.source.query(n.getValue(), "editor.recipes", { position: { line: t - 1, column: r.length } });
    } catch {
      s = null;
    }
    const l = () => {
      n.getLineContent(t) === r && this.edit([{ range: i(), text: r + "/" }]), this.editor.setPosition({ lineNumber: t, column: r.length + 2 }), this.editor.focus();
    };
    if (n.getVersionId() !== o + 1 || !s || s.recipes.length === 0) return l();
    (d = this.palette) == null || d.close(), Ch(), bd();
    const a = s, c = document.createElement("div");
    c.className = "nb-nav nb-stmt-palette nb-recipes", c.setAttribute("role", "dialog"), c.setAttribute("aria-label", "Recipes");
    const f = { getId: () => "nb-recipes", getDomNode: () => c, getPosition: () => null };
    let p = !0;
    const m = (h) => {
      p && (p = !1, this.editor.removeOverlayWidget(f), this.palette = null, h && l());
    }, y = () => {
      const h = document.createElement("div");
      h.className = "nb-nav-head", h.textContent = `Recipes for line ${t}`;
      const v = document.createElement("input");
      v.type = "search", v.placeholder = "Search recipes", v.setAttribute("aria-label", "Search recipes");
      const x = document.createElement("div");
      x.className = "nb-nav-list", x.setAttribute("role", "listbox");
      const E = document.createElement("span");
      E.className = "nb-nav-help", E.textContent = "↑↓ move · Enter use · / a comment · Esc close", c.replaceChildren(h, v, x, E);
      let b = [], S = 0;
      const { symbol: N, colour: T } = xd("call"), M = () => {
        var V;
        const D = v.value.trim().toLowerCase();
        b = a.recipes.filter((W) => !D || W.name.toLowerCase().includes(D) || W.summary.toLowerCase().includes(D)), S = Math.min(S, Math.max(0, b.length - 1)), x.replaceChildren(), b.forEach((W, U) => {
          const I = document.createElement("div");
          I.className = "nb-nav-item" + (U === S ? " nb-sel" : ""), I.setAttribute("role", "option"), I.dataset.recipe = W.name, I.style.setProperty("--nb-group", T);
          const A = document.createElement("span");
          A.className = "nb-stmt-icon", A.innerHTML = `<svg aria-hidden="true"><use href="#nb-i-${N}" width="100%" height="100%"/></svg>`;
          const F = document.createElement("span");
          F.className = "nb-stmt-text";
          const w = document.createElement("span");
          w.className = "nb-nav-name", w.textContent = W.name;
          const L = document.createElement("span");
          L.className = "nb-stmt-hint", L.textContent = W.summary || Object.keys(W.params.properties ?? {}).join(", "), F.append(w, L), I.append(A, F), I.onmousedown = (_) => _.preventDefault(), I.onclick = () => C(W), x.appendChild(I);
        }), (V = x.querySelector(".nb-sel")) == null || V.scrollIntoView({ block: "nearest" });
      };
      c.onkeydown = null, v.oninput = () => {
        if (v.value === "/") {
          m(!1), this.edit([{ range: i(), text: r + "//" }]), this.editor.setPosition({ lineNumber: t, column: r.length + 3 }), this.editor.focus();
          return;
        }
        S = 0, M();
      }, v.onkeydown = (D) => {
        D.key === "ArrowDown" || D.key === "ArrowUp" ? (D.preventDefault(), S = Math.max(0, Math.min(b.length - 1, S + (D.key === "ArrowDown" ? 1 : -1))), M()) : D.key === "Enter" ? (D.preventDefault(), b[S] && C(b[S])) : D.key === "Escape" && (D.preventDefault(), m(!0));
      }, M(), v.focus();
    }, C = (h) => {
      var W;
      const v = Object.entries(h.params.properties ?? {}), x = document.createElement("div");
      x.className = "nb-nav-head nb-call-head";
      const E = document.createElement("button");
      E.type = "button", E.textContent = "‹", E.setAttribute("aria-label", "Back to the recipes"), E.onclick = () => y();
      const b = document.createElement("code");
      b.textContent = h.name, x.append(E, b);
      const S = document.createElement("div");
      S.className = "nb-call-args";
      const N = v.map(([U, I]) => {
        const A = document.createElement("label"), F = document.createElement("span");
        F.textContent = `${U} `;
        const w = document.createElement("em");
        w.textContent = I.type ?? I.description ?? "", F.appendChild(w);
        const L = document.createElement("input");
        return L.dataset.param = U, L.spellcheck = !1, A.append(F, L), S.appendChild(A), { name: U, type: I.type, input: L };
      }), T = document.createElement("p");
      T.className = "nb-recipe-why";
      const M = document.createElement("button");
      M.type = "button", M.className = "nb-call-write", M.textContent = "Use the recipe";
      const D = document.createElement("span");
      D.className = "nb-nav-help", D.textContent = "Enter use · Esc back";
      const V = async () => {
        const U = { parent: a.parent, index: a.index };
        for (const F of N)
          F.input.value !== "" && (U[F.name] = F.type === "integer" || F.type === "number" ? Number(F.input.value) : F.input.value);
        let I;
        try {
          I = await this.source.query(n.getValue(), "op.preview", { op: h.name, params: U });
        } catch (F) {
          T.textContent = F instanceof Error ? F.message : String(F);
          return;
        }
        if (I.verdict !== "ok") {
          T.textContent = I.reasons.join("; ");
          return;
        }
        m(!1);
        const A = I.edits.flatMap(
          (F) => (F.op === "edit" ? F.edits ?? [] : []).map((w) => ({
            range: new this.monaco.Range(w.range.start.line + 1, w.range.start.column + 1, w.range.end.line + 1, w.range.end.column + 1),
            text: w.newText
          }))
        );
        n.getLineContent(t) === r && t < n.getLineCount() && A.push({ range: new this.monaco.Range(t, 1, t + 1, 1), text: "" }), this.editor.pushUndoStop(), this.edit(A), this.editor.pushUndoStop(), this.editor.focus();
      };
      M.onclick = () => void V(), c.replaceChildren(x, ...N.length ? [S] : [], T, M, D), c.onkeydown = (U) => {
        U.key === "Enter" ? (U.preventDefault(), V()) : U.key === "Escape" && (U.preventDefault(), y());
      }, (((W = N[0]) == null ? void 0 : W.input) ?? c).focus();
    };
    c.tabIndex = -1, c.addEventListener("focusout", (h) => {
      c.contains(h.relatedTarget) || setTimeout(() => p && !c.contains(document.activeElement) && m(!0), 0);
    }), this.editor.addOverlayWidget(f), this.palette = { close: () => m(!0) }, y();
  }
  /** Shows `e`'s code, faded, below statement `s` (where it would be written); none without them. */
  shadow(t, n) {
    this.editor.changeViewZones((r) => {
      if (this.shadowZone && r.removeZone(this.shadowZone), this.shadowZone = null, !t || !n) return;
      const i = kd(n.insert).split(`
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
    if (sc()) return l(Sh(s));
    r.querySelectorAll("input").forEach((a) => a.onblur = null), Eh(r, s, {
      onWrite: l,
      onBack: () => {
        i(), this.openPalette();
      },
      onLeave: i
    });
  }
  /** Writes `e` after the statement, at its indent: its placeholder selected (the helper on it), or the cursor at its `$0`. */
  insert(t, n) {
    const r = this.editor.getModel();
    if (!r) return;
    const i = `
` + t.indent + n.insert.split(`
`).join(`
` + t.indent), o = Mh(i), s = o ? o.text : i, l = r.getOffsetAt({ lineNumber: t.insertAt.line + 1, column: t.insertAt.column + 1 }), a = o ? -1 : s.indexOf("$0"), c = s.replace("$0", ""), f = r.getPositionAt(l);
    if (this.editor.pushUndoStop(), this.editor.executeEdits("nb.stmt.add", [{ range: new this.monaco.Range(f.lineNumber, f.column, f.lineNumber, f.column), text: c }]), this.editor.pushUndoStop(), o) {
      const m = r.getPositionAt(l + o.start), y = r.getPositionAt(l + o.end);
      this.editor.setSelection(new this.monaco.Selection(m.lineNumber, m.column, y.lineNumber, y.column)), this.editor.focus(), this.openHelper(m, n.expected ?? "any", !0);
      return;
    }
    const p = r.getPositionAt(l + (a < 0 ? c.length : a));
    this.editor.setPosition(p), this.editor.focus(), n.expected && a >= 0 && this.openHelper(p, n.expected);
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
    a.type = "button", a.dataset.confirm = "cancel", a.textContent = "Cancel", i.append(o, l, a), i.onmousedown = (C) => C.stopPropagation();
    const c = {
      getId: () => "nb-stmt-confirm",
      getDomNode: () => i,
      allowEditorOverflow: !0,
      getPosition: () => ({ position: { lineNumber: r, column: 1 }, preference: [this.monaco.editor.ContentWidgetPositionPreference.BELOW, this.monaco.editor.ContentWidgetPositionPreference.ABOVE] })
    }, f = () => {
      this.editor.removeContentWidget(c), this.confirm = null;
    };
    l.onclick = () => this.apply(t), a.onclick = () => {
      f(), this.editor.focus();
    }, i.onkeydown = (C) => {
      C.key === "Escape" && (C.preventDefault(), f(), this.editor.focus());
    }, this.editor.addContentWidget(c), this.confirm = { close: f };
    const p = (C = 10) => requestAnimationFrame(() => {
      a.focus(), document.activeElement !== a && C > 0 && p(C - 1);
    });
    p();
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
    var p;
    const n = this.statement;
    if (!this.dragging || !n) return;
    const r = (((p = t.target.position) == null ? void 0 : p.lineNumber) ?? 0) - 1, i = n.siblings, o = i[0].first, s = i[i.length - 1].last, l = [{ range: new this.monaco.Range(n.lines.first + 1, 1, n.lines.last + 1, 1), options: { isWholeLine: !0, className: "nb-stmt-moving" } }];
    if (r < o - 1 || r > s + 1) {
      this.dragging.to = null, this.drop.set(l);
      return;
    }
    let a = i.findIndex((m) => r <= m.last);
    a >= 0 && r > i[a].first + (i[a].last - i[a].first) / 2 && i[a].first !== i[a].last && a++, a < 0 && (a = i.length);
    const c = a > n.index ? a - 1 : a;
    this.dragging.to = c;
    const f = a < i.length ? { range: new this.monaco.Range(i[a].first + 1, 1, i[a].first + 1, 1), options: { isWholeLine: !0, className: "nb-stmt-drop" } } : { range: new this.monaco.Range(s + 1, 1, s + 1, 1), options: { isWholeLine: !0, className: "nb-stmt-drop-after" } };
    this.drop.set([...l, f]);
  }
  async dragEnd() {
    const t = this.dragging;
    this.dragging = null, this.drop.clear(), !(!t || t.to === null || t.to === t.from) && await this.moveBy(t.to, t.at);
  }
}
const zd = "nb-helper-style", cb = `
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
function ub() {
  if (document.getElementById(zd)) return;
  const e = document.createElement("style");
  e.id = zd, e.textContent = cb + Gx, document.head.appendChild(e);
}
function jd(e) {
  return e.kind === "toggle" ? 4 : e.kind === "slot" ? Math.min(24, (e.name ?? "").length + 5) : e.kind === "fix" && e.message ? Math.min(26, e.label.length + 4) : Math.min(24, e.label.length + 4);
}
class db {
  constructor(t, n, r, i = 300) {
    this.editor = t, this.monaco = n, this.source = r, this.delay = i, this.placed = [], this.shown = "", this.version = -1, this.previewed = [], this.timer = null, this.generation = 0, this.disposables = [], this.menu = null, this.navigator = null, this.acting = 0, this.waiting = !1, this.fixLine = -1, this.applying = !1, this.grown = [], ub(), this.preview = t.createDecorationsCollection(), this.drafts = t.createDecorationsCollection(), t.updateOptions({ quickSuggestions: !1, suggestOnTriggerCharacters: !1, wordBasedSuggestions: "off" }), this.disposables.push(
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
    ), this.rail = new ob(t, n, r), this.statements = new ab(t, n, r, (o, s) => void this.openAt(o, s), this.rail), this.statements.reserved = (o) => this.reservedAtEnd(o), this.schedule(0);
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
    var C, z, j;
    const n = this.editor.getModel();
    if (!n) return;
    if (!t && this.busy()) {
      this.waiting = !0;
      return;
    }
    const r = ++this.generation, i = n.getVersionId();
    let o, s = [];
    try {
      const d = (((C = this.editor.getPosition()) == null ? void 0 : C.lineNumber) ?? 1) - 1;
      this.fixLine = d;
      const h = await this.source.helpers(n.getValue(), this.visibleLines(), { start: d, end: d });
      o = h.helpers, s = h.drafts ?? [];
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
    const c = (z = this.placed.find((d) => d.node.contains(document.activeElement))) == null ? void 0 : z.helper.id, f = new Map(l.map((d) => [d.id, JSON.stringify(d)])), p = (d) => {
      var h;
      return f.get(d.helper.id) === JSON.stringify(d.helper) && !!((h = d.decorations.getRange(0)) != null && h.equalsRange(this.anchorOf(d.helper)));
    };
    this.placed.some((d) => !p(d)) && ((j = this.menu) == null || j.close());
    for (const d of this.placed.filter((h) => !p(h)))
      this.editor.removeContentWidget(d.widget), d.decorations.clear();
    this.placed = this.placed.filter(p), this.previewed = this.previewed.filter(p);
    for (const d of this.placed) d.node.style.visibility = "";
    const m = new Set(this.placed.map((d) => d.helper.id));
    for (const d of l) m.has(d.id) || this.place(d);
    this.showCursorLine(), this.statements.avoidChips();
    const y = this.placed.find((d) => d.helper.id === c);
    y && !y.node.contains(document.activeElement) && oa(y.node);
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
    }).reduce((i, o) => i + jd(o.helper), 0);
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
    const o = i ? " ".repeat(jd(t)) : "";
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
          var c;
          return !a.selected && ((c = a.edits) == null ? void 0 : c.length);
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
    var z;
    (z = this.menu) == null || z.close();
    const r = this.placed.find((j) => j.helper === n), i = (r == null ? void 0 : r.decorations.getRange(0)) ?? this.range(n.anchor), o = document.createElement("div");
    o.className = "nb-nav nb-helper-menu", o.setAttribute("role", "listbox"), o.onmousedown = (j) => {
      j.preventDefault(), j.stopPropagation();
    };
    const s = n.options;
    let l = Math.max(0, s.findIndex((j) => j.selected));
    const a = () => {
      var v;
      if (o.replaceChildren(), n.message || n.type) {
        const x = document.createElement("div");
        x.className = "nb-nav-head", x.textContent = n.message ?? n.type ?? "", o.appendChild(x);
      }
      const j = document.createElement("div");
      j.className = "nb-nav-list", s.forEach((x, E) => {
        const b = document.createElement("div");
        b.className = "nb-nav-item" + (E === l ? " nb-sel" : ""), b.setAttribute("role", "option"), b.dataset.option = x.label;
        const S = document.createElement("span");
        if (S.className = "nb-nav-name", S.textContent = x.label, b.appendChild(S), x.selected) {
          const N = document.createElement("span");
          N.className = "nb-nav-type nb-fit", N.textContent = "✓", b.appendChild(N);
        }
        b.onmouseenter = () => {
          var N;
          l !== E && (l = E, j.querySelectorAll(".nb-nav-item").forEach((T, M) => T.classList.toggle("nb-sel", M === E)), (N = x.edits) != null && N.length ? this.showPreview(x) : this.clearPreview());
        }, b.onclick = () => c(x), j.appendChild(b);
      }), o.appendChild(j);
      const d = document.createElement("span");
      d.className = "nb-nav-help", d.textContent = "↑↓ move · Enter/Tab apply · Esc close", o.appendChild(d);
      const h = s[l];
      (v = h == null ? void 0 : h.edits) != null && v.length ? this.showPreview(h) : this.clearPreview(), this.editor.layoutContentWidget(f);
    }, c = (j) => {
      var d;
      (d = j.edits) != null && d.length ? this.apply(j) : C();
    }, f = {
      getId: () => `nb-helper-menu-${n.id}`,
      getDomNode: () => o,
      getPosition: () => ({
        position: { lineNumber: i.endLineNumber, column: i.endColumn },
        preference: [this.monaco.editor.ContentWidgetPositionPreference.BELOW, this.monaco.editor.ContentWidgetPositionPreference.ABOVE]
      }),
      allowEditorOverflow: !0
    }, p = [
      this.editor.onKeyDown((j) => {
        const d = j.browserEvent.key;
        if (d === "ArrowDown" || d === "ArrowUp")
          l = (l + (d === "ArrowDown" ? 1 : s.length - 1)) % s.length, a();
        else if (d === "Home" || d === "End")
          l = d === "Home" ? 0 : s.length - 1, a();
        else if (d === "Enter" || d === "Tab") {
          const h = s[l];
          h && c(h);
        } else if (d === "Escape")
          C();
        else
          return;
        j.preventDefault(), j.stopPropagation();
      }),
      this.editor.onDidChangeModelContent(() => C()),
      this.editor.onDidBlurEditorWidget(() => C())
    ], m = (j) => {
      o.contains(j.target) || C();
    };
    let y = !0;
    const C = () => {
      y && (y = !1, p.forEach((j) => j.dispose()), document.removeEventListener("mousedown", m, !0), this.editor.removeContentWidget(f), this.clearPreview(), this.menu = null, this.resume());
    };
    document.addEventListener("mousedown", m, !0), this.editor.addContentWidget(f), this.menu = { close: C }, a(), this.editor.focus();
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
    r && (this.onCursorLine(r.r) || this.editor.setPosition({ lineNumber: r.r.endLineNumber, column: r.r.endColumn }), oa(r.p.node));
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
function oa(e, t = 10) {
  requestAnimationFrame(() => {
    const n = e.querySelector("button");
    n == null || n.focus(), n && document.activeElement !== n && t > 0 && oa(e, t - 1);
  });
}
function fb(e, t) {
  if (e === t) return null;
  let n = 0;
  const r = Math.min(e.length, t.length);
  for (; n < r && e.charCodeAt(n) === t.charCodeAt(n); ) n++;
  let i = 0;
  for (; i < r - n && e.charCodeAt(e.length - 1 - i) === t.charCodeAt(t.length - 1 - i); ) i++;
  return { start: n, end: e.length - i, text: t.slice(n, t.length - i) };
}
let Nd = !1;
function pb(e) {
  Nd || (Nd = !0, e.languages.register({ id: "ballerina", extensions: [".bal"] }), e.languages.setLanguageConfiguration("ballerina", {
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
const hb = {
  position: "relative",
  flex: 1,
  minHeight: 200,
  background: "var(--bviz-surface)"
};
function mb({
  value: e,
  onChange: t,
  ariaLabel: n,
  style: r,
  path: i,
  readOnly: o,
  diagnostics: s,
  diagnosticsText: l,
  helpers: a,
  onEditorMount: c,
  onOpenLowCode: f
}) {
  const p = k.useRef(null), m = k.useRef(null), [y, C] = k.useState(!1), z = k.useRef(null), [j, d] = k.useState(null), h = k.useRef(f);
  h.current = f;
  const v = k.useCallback((S, N) => {
    p.current = S, m.current = N, pb(N), C(!0), c == null || c(S, N);
  }, [c]);
  k.useEffect(() => {
    const S = p.current, N = m.current;
    if (!y || !S || !N || !a) return;
    const T = new db(S, N, a);
    z.current = T, T.rail.openLowCode = h.current ? (V) => {
      var W;
      return (W = h.current) == null ? void 0 : W.call(h, V);
    } : void 0;
    const M = () => d({ ...T.rail.state }), D = T.rail.subscribe(M);
    return M(), () => {
      D(), z.current = null, d(null), T.dispose();
    };
  }, [y, a]);
  const x = k.useCallback(
    (S, N) => {
      const T = (N == null ? void 0 : N.changes.map((M) => M.rangeOffset)) ?? [];
      t(S ?? "", T.length ? Math.min(...T) : void 0);
    },
    [t]
  ), E = k.useRef(null), b = k.useCallback(() => {
    const S = p.current, N = m.current, T = E.current, M = S == null ? void 0 : S.getModel();
    if (!S || !N || !T || !M) return;
    const D = T.decos.getRanges();
    N.editor.setModelMarkers(
      M,
      "ballerina-diag",
      T.items.map((V, W) => {
        const U = D[W];
        return {
          severity: V.severity,
          startLineNumber: U.startLineNumber,
          startColumn: U.startColumn,
          endLineNumber: U.endLineNumber,
          endColumn: U.endColumn,
          message: V.d.hint ? `${V.d.message}
${V.d.hint}` : V.d.message,
          source: V.d.code
        };
      })
    );
  }, []);
  return k.useEffect(() => {
    var A;
    const S = p.current, N = m.current, T = S == null ? void 0 : S.getModel();
    if (!S || !N || !T) return;
    const M = T.getValue(), D = l ?? M, V = D === M ? null : fb(D, M), W = V ? V.text.length - (V.end - V.start) : 0, U = [], I = [];
    for (const F of s ?? []) {
      let w = typeof F.start == "number" ? F.start : vb(D, (F.line ?? 1) - 1, F.col ?? 0), L = typeof F.end == "number" && F.end > w ? F.end : w;
      if (V && !(L <= V.start))
        if (w >= V.end)
          w += W, L += W;
        else
          continue;
      const _ = T.getPositionAt(w);
      let $ = T.getPositionAt(L);
      if ($.lineNumber === _.lineNumber && $.column <= _.column) {
        const K = T.getLineLength(_.lineNumber);
        $ = { lineNumber: _.lineNumber, column: K > 0 ? Math.max(K + 1, _.column + 1) : _.column + 1 };
      }
      const B = F.severity === "warning" ? N.MarkerSeverity.Warning : F.severity === "info" ? N.MarkerSeverity.Hint : N.MarkerSeverity.Error;
      U.push({ d: F, severity: B }), I.push({
        range: new N.Range(_.lineNumber, _.column, $.lineNumber, $.column),
        options: {
          stickiness: N.editor.TrackedRangeStickiness.NeverGrowsWhenTypingAtEdges,
          glyphMarginClassName: `mv2-glyph-${F.severity ?? "error"}`,
          glyphMarginHoverMessage: { value: F.hint ? `${F.message}

${F.hint}` : F.message }
        }
      });
    }
    return (A = E.current) == null || A.decos.clear(), E.current = { decos: S.createDecorationsCollection(I), items: U }, b(), () => {
      var w, L;
      (w = E.current) == null || w.decos.clear(), E.current = null;
      const F = (L = p.current) == null ? void 0 : L.getModel();
      m.current && F && m.current.editor.setModelMarkers(F, "ballerina-diag", []);
    };
  }, [s, l, y, b]), k.useEffect(() => {
    const S = p.current;
    if (!y || !S) return;
    const N = S.onDidChangeModelContent((T) => {
      const M = E.current, D = S.getModel();
      if (!M || !D || M.items.length === 0) return;
      const V = M.decos.getRanges(), W = /* @__PURE__ */ new Set();
      for (const w of T.changes) {
        const L = w.rangeOffset, _ = w.rangeOffset + w.text.length;
        V.forEach(($, B) => {
          const K = D.getOffsetAt({ lineNumber: $.startLineNumber, column: $.startColumn }), q = D.getOffsetAt({ lineNumber: $.endLineNumber, column: $.endColumn });
          L <= q && _ >= K && W.add(B);
        });
      }
      if (W.size === 0) return;
      const U = M.items.map((w, L) => L).filter((w) => !W.has(w)), I = M.decos.getRanges(), A = U.map((w) => ({ range: I[w], options: {} })), F = U.map((w) => M.items[w]);
      M.decos.set(
        A.map((w, L) => ({
          range: w.range,
          options: {
            stickiness: 1,
            glyphMarginClassName: `mv2-glyph-${F[L].d.severity ?? "error"}`,
            glyphMarginHoverMessage: { value: F[L].d.message }
          }
        }))
      ), M.items = F, b();
    });
    return () => N.dispose();
  }, [y, b]), /* @__PURE__ */ u.jsx("div", { style: { ...hb, ...r, display: "flex" }, "aria-label": n, children: /* @__PURE__ */ u.jsx("div", { style: { flex: 1, minWidth: 0, height: "100%" }, children: /* @__PURE__ */ u.jsx(
    Ux,
    {
      height: "100%",
      path: i,
      language: "ballerina",
      theme: "vs",
      value: e,
      onChange: x,
      onMount: v,
      options: {
        fontFamily: "var(--bviz-mono)",
        fontSize: 13,
        // Room between the lines for the flow rail's steps, so the rail reads as a line through them.
        lineHeight: j ? 24 : 0,
        // With the flow rail, the rail draws the line numbers after itself (its own are off).
        lineNumbers: j ? "off" : "on",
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
        overflowWidgetsDomNode: gb()
      }
    }
  ) }) });
}
function gb() {
  let e = document.getElementById("nb-monaco-overflow");
  return e || (e = document.createElement("div"), e.id = "nb-monaco-overflow", e.className = "monaco-editor", e.style.cssText = "position:fixed;top:0;left:0;width:0;height:0;z-index:50", document.body.append(e)), e;
}
function vb(e, t, n) {
  let r = 0;
  for (let i = 0; i < t; i++) {
    const o = e.indexOf(`
`, r);
    if (o < 0) return e.length;
    r = o + 1;
  }
  return Math.min(r + n, e.length);
}
const yb = {
  display: "flex",
  alignItems: "center",
  gap: 10,
  padding: "8px 12px",
  borderBottom: "1px solid var(--bviz-border)",
  background: "var(--bviz-surface-alt)",
  fontSize: 12,
  fontFamily: "var(--bviz-mono)"
}, xb = {
  display: "inline-flex",
  border: "1px solid var(--bviz-border)",
  borderRadius: 6,
  overflow: "hidden"
}, bb = (e) => ({
  padding: "4px 12px",
  fontSize: 12,
  border: 0,
  background: e ? "var(--bviz-accent)" : "var(--bviz-surface)",
  color: e ? "#fff" : "var(--bviz-ink)",
  cursor: "pointer",
  fontFamily: "inherit"
}), wb = {
  display: "flex",
  gap: 0,
  padding: "0 12px",
  borderBottom: "1px solid var(--bviz-border)",
  background: "var(--bviz-surface-alt)",
  overflowX: "auto"
}, kb = (e) => ({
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
}), Sb = {
  width: 6,
  height: 6,
  borderRadius: "50%",
  background: "var(--bviz-warn)"
}, Cb = (e) => ({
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
function Eb({ mode: e, onChange: t }) {
  return /* @__PURE__ */ u.jsx("div", { style: xb, role: "tablist", "aria-label": "Editor mode", children: ["text", "lowcode", "graph"].map((n) => /* @__PURE__ */ u.jsx(
    "button",
    {
      type: "button",
      role: "tab",
      "aria-selected": e === n,
      style: bb(e === n),
      onClick: () => t(n),
      children: n === "text" ? "Text" : n === "lowcode" ? "Low-code" : "Graph"
    },
    n
  )) });
}
function zb({
  files: e,
  activePath: t,
  dirtyPaths: n,
  onSelect: r
}) {
  return e.length <= 1 ? null : /* @__PURE__ */ u.jsx("div", { style: wb, role: "tablist", "aria-label": "Files", children: e.map((i) => /* @__PURE__ */ u.jsxs(
    "div",
    {
      role: "tab",
      "aria-selected": i.path === t,
      tabIndex: 0,
      style: kb(i.path === t),
      onClick: () => r(i.path),
      onKeyDown: (o) => {
        (o.key === "Enter" || o.key === " ") && (o.preventDefault(), r(i.path));
      },
      children: [
        i.path,
        n.has(i.path) && /* @__PURE__ */ u.jsx("span", { style: Sb })
      ]
    },
    i.path
  )) });
}
function jb({
  state: e,
  statusText: t,
  charCount: n
}) {
  return /* @__PURE__ */ u.jsxs("div", { style: Cb(e), children: [
    /* @__PURE__ */ u.jsx("span", { children: t }),
    /* @__PURE__ */ u.jsxs("span", { style: { fontFamily: "var(--bviz-mono)" }, children: [
      n,
      " chars · saved locally"
    ] })
  ] });
}
function Nb({ result: e }) {
  return e.loadError || e.errors.length === 0 ? null : /* @__PURE__ */ u.jsx(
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
      children: e.errors.map((t, n) => /* @__PURE__ */ u.jsxs(
        "li",
        {
          style: {
            color: t.severity === "warning" ? "var(--bviz-warning, #b07d00)" : t.severity === "info" ? "var(--bviz-ink-muted)" : "var(--bviz-danger)"
          },
          children: [
            /* @__PURE__ */ u.jsxs("span", { style: { opacity: 0.7, marginRight: 6 }, children: [
              "[",
              (t.severity ?? "error").toUpperCase(),
              t.semantic ? " · sema" : " · parse",
              typeof t.line == "number" ? ` · L${t.line}` : "",
              "]"
            ] }),
            t.message,
            t.hint ? /* @__PURE__ */ u.jsxs("span", { style: { opacity: 0.75 }, children: [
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
const Mb = "balc.editor", Tb = 400, Th = (e) => `${Mb}.${e}.v1`;
function sl(e) {
  var t;
  try {
    const n = window.localStorage.getItem(Th(e));
    if (!n) return null;
    const r = JSON.parse(n);
    return (t = r == null ? void 0 : r.files) != null && t.length ? r : null;
  } catch {
    return null;
  }
}
function Lb(e, t) {
  try {
    window.localStorage.setItem(Th(e), JSON.stringify(t));
  } catch {
  }
}
const Pb = (e) => ({
  border: e ? "none" : "1px solid var(--bviz-border)",
  borderRadius: e ? 0 : 10,
  background: "var(--bviz-surface)",
  display: "flex",
  flexDirection: "column",
  ...e ? { flex: 1, minHeight: 0 } : { minHeight: 540 },
  overflow: "hidden"
});
function $b(e) {
  const t = [];
  return e.errorCount > 0 && t.push(`${e.errorCount} error${e.errorCount === 1 ? "" : "s"}`), e.warningCount > 0 && t.push(`${e.warningCount} warning${e.warningCount === 1 ? "" : "s"}`), t.length === 0 && t.push(`${e.errors.length} issue${e.errors.length === 1 ? "" : "s"}`), t.join(", ") + (e.semanticRan ? "" : " (parse only)");
}
function Rb({ id: e, initial: t, host: n, hideTopBar: r }) {
  var F;
  const i = k.useMemo(
    () => t.map((w) => ({ ...w })),
    [t]
  ), [o, s] = k.useState(() => {
    var L, _, $;
    const w = (L = n == null ? void 0 : n.load) == null ? void 0 : L.call(n);
    if ((_ = w == null ? void 0 : w.files) != null && _.length) return w.files;
    if (!n) {
      const B = sl(e);
      if (($ = B == null ? void 0 : B.files) != null && $.length) return B.files;
    }
    return i.map((B) => ({ ...B }));
  }), [l, a] = k.useState(() => {
    var L, _;
    const w = (L = n == null ? void 0 : n.load) == null ? void 0 : L.call(n);
    if (w != null && w.active) return w.active;
    if (!n) {
      const $ = sl(e);
      if ($ != null && $.active) return $.active;
    }
    return ((_ = i[0]) == null ? void 0 : _.path) ?? "";
  }), [c, f] = k.useState(() => {
    if (n) return "text";
    const w = sl(e);
    return (w == null ? void 0 : w.mode) ?? "text";
  }), [p, m] = k.useState(null), [y, C] = k.useState([]), [z, j] = k.useState(!1), [d, h] = k.useState(!1), [v, x] = k.useState(null), E = k.useRef(null);
  k.useEffect(() => {
    n || Lb(e, { files: o, active: l, mode: c });
  }, [n, e, o, l, c]);
  const b = k.useRef(n == null ? void 0 : n.onChange);
  b.current = n == null ? void 0 : n.onChange, k.useEffect(() => {
    var w;
    (w = b.current) == null || w.call(b, o);
  }, [o]), k.useEffect(() => {
    if (n != null && n.subscribe)
      return n.subscribe((w) => {
        s(w.map((L) => ({ ...L })));
      });
  }, [n]), k.useEffect(() => {
    if (n != null && n.disableValidation) {
      j(!1), m(null);
      return;
    }
    return j(!0), E.current != null && window.clearTimeout(E.current), E.current = window.setTimeout(async () => {
      const w = o.map((_) => `// === ${_.path} ===
${_.content}`).join(`
`), L = await ph(w);
      m(L), C(o.map((_) => ({ path: _.path, content: _.content }))), j(!1);
    }, Tb), () => {
      E.current != null && window.clearTimeout(E.current);
    };
  }, [o, n]);
  const S = k.useMemo(
    () => o.find((w) => w.path === l) ?? o[0],
    [o, l]
  ), N = k.useMemo(() => {
    const w = /* @__PURE__ */ new Map();
    let L = 2, _ = 0;
    for (const $ of y) {
      const B = `// === ${$.path} ===
`;
      _ += B.length;
      const K = $.content.split(`
`).length;
      w.set($.path, { lineStart: L, byteStart: _, lineCount: K }), _ += $.content.length + 1, L += K + 1;
    }
    return w;
  }, [y]), T = k.useMemo(() => {
    const w = p == null ? void 0 : p.errors;
    if (!(w != null && w.length)) return [];
    const L = N.get(l ?? "");
    if (!L) return w;
    const { lineStart: _, byteStart: $, lineCount: B } = L;
    return w.filter((K) => {
      const q = K.line ?? _;
      return q >= _ && q < _ + B;
    }).map((K) => ({
      ...K,
      line: (K.line ?? _) - _ + 1,
      start: K.start != null ? K.start - $ : void 0,
      end: K.end != null ? K.end - $ : void 0
    }));
  }, [p, N, l]), M = k.useMemo(() => {
    const w = /* @__PURE__ */ new Map();
    for (const L of i) w.set(L.path, L.content);
    return w;
  }, [i]), D = k.useMemo(() => {
    const w = /* @__PURE__ */ new Set();
    for (const L of o)
      M.get(L.path) !== L.content && w.add(L.path);
    return w;
  }, [o, M]), V = k.useCallback(
    (w) => {
      s(
        (L) => L.map((_) => _.path === l ? { ..._, content: w } : _)
      );
    },
    [l]
  ), W = k.useCallback(() => {
    var L;
    if (!window.confirm("Discard local changes and restore the original program?"))
      return;
    const w = i.map((_) => ({ ..._ }));
    s(w), a(((L = w[0]) == null ? void 0 : L.path) ?? "");
  }, [i]), U = k.useCallback(
    (w, L) => {
      s(
        (_) => _.map(($) => {
          if ($.path !== w.file) return $;
          const B = $.content.slice(0, w.bodySpan.start), K = $.content.slice(w.bodySpan.end);
          return { ...$, content: B + L + K };
        })
      );
    },
    []
  ), I = v ? "err" : z ? "pending" : p == null ? "none" : p.loadError ? "err" : p.valid ? "ok" : "err", A = v ? `Save failed: ${v}` : z ? "Validating…" : p == null ? n != null && n.disableValidation ? "Ready (host-managed validation)" : "Ready" : p.loadError ? p.loadError : p.valid && p.warningCount === 0 ? p.semanticRan ? "Parse + semantic OK" : "Parse OK" : $b(p);
  return /* @__PURE__ */ u.jsx(
    "div",
    {
      className: "mv2-demo balc-editor-mount",
      style: r ? { padding: 0, flex: 1, minHeight: 0, display: "flex", flexDirection: "column" } : { padding: 0 },
      children: /* @__PURE__ */ u.jsxs("div", { style: Pb(!!r), children: [
        !r && /* @__PURE__ */ u.jsxs("div", { style: yb, children: [
          /* @__PURE__ */ u.jsx("strong", { style: { fontSize: 12 }, children: "Ballerina Live Editor" }),
          /* @__PURE__ */ u.jsx(Eb, { mode: c, onChange: f }),
          /* @__PURE__ */ u.jsx("span", { style: { flex: 1 } }),
          /* @__PURE__ */ u.jsx("span", { style: { color: "var(--bviz-ink-muted)" }, children: D.size > 0 ? `${D.size} file${D.size === 1 ? "" : "s"} modified` : "unmodified" }),
          (n == null ? void 0 : n.save) && /* @__PURE__ */ u.jsx(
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
                  h(!0), x(null);
                  try {
                    await n.save(o);
                  } catch (w) {
                    x(w instanceof Error ? w.message : String(w));
                  } finally {
                    h(!1);
                  }
                }
              },
              disabled: d || D.size === 0,
              title: "Write the current contents back to disk",
              children: d ? "… Saving" : "💾 Save"
            }
          ),
          /* @__PURE__ */ u.jsx(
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
        r || c === "text" ? /* @__PURE__ */ u.jsxs(u.Fragment, { children: [
          !r && /* @__PURE__ */ u.jsx(
            zb,
            {
              files: o,
              activePath: l,
              dirtyPaths: D,
              onSelect: a
            }
          ),
          /* @__PURE__ */ u.jsx(
            mb,
            {
              path: S == null ? void 0 : S.path,
              value: (S == null ? void 0 : S.content) ?? "",
              onChange: V,
              ariaLabel: `Source for ${(S == null ? void 0 : S.path) ?? ""}`,
              diagnostics: T,
              diagnosticsText: (F = y.find((w) => w.path === (S == null ? void 0 : S.path))) == null ? void 0 : F.content,
              helpers: S != null && S.path.endsWith(".bal") ? $0 : null
            },
            S == null ? void 0 : S.path
          ),
          /* @__PURE__ */ u.jsx(
            jb,
            {
              state: I,
              statusText: A,
              charCount: (S == null ? void 0 : S.content.length) ?? 0
            }
          ),
          p && /* @__PURE__ */ u.jsx(Nb, { result: p })
        ] }) : c === "lowcode" && !r ? /* @__PURE__ */ u.jsx("div", { style: { flex: 1, display: "flex", padding: 12 }, children: /* @__PURE__ */ u.jsx(gy, { files: o, onPatchBody: U }) }) : r ? null : /* @__PURE__ */ u.jsx("div", { style: { flex: 1, display: "flex", padding: 12 }, children: /* @__PURE__ */ u.jsx(
          N0,
          {
            files: o,
            onFilesChange: (w) => s(w)
          }
        ) })
      ] })
    }
  );
}
function Md(e) {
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
let _b = 0;
const Td = (e, t) => {
  var n;
  return t && e.some((r) => r.path === t) ? t : (n = e.find((r) => r.path.endsWith(".bal"))) == null ? void 0 : n.path;
};
function Ib(e) {
  const [t, n] = k.useState({ files: e.initial, active: Td(e.initial, e.active) }), [r, i] = k.useState(0);
  k.useEffect(
    () => e.listen((l, a) => {
      n({ files: l, active: Td(l, a) }), i((c) => c + 1);
    }),
    [e]
  );
  const { files: o, active: s } = t;
  return /* @__PURE__ */ u.jsx(
    Rb,
    {
      id: `${e.id}.${r}`,
      initial: o,
      hideTopBar: !0,
      host: { load: () => ({ files: o, active: s }), onChange: e.onChange }
    },
    r
  );
}
function Ab(e, t) {
  t.engineBase && Qv(new URL(t.engineBase, document.baseURI).href);
  let n = t.files, r = null;
  const i = Vp(e);
  return e.classList.add("nbalc-editor"), i.render(
    /* @__PURE__ */ u.jsx(
      Ib,
      {
        id: `embed${_b++}`,
        initial: t.files,
        active: t.active,
        listen: (o) => (r = o, () => r = null),
        onChange: (o) => {
          var s;
          n = o, (s = t.onChange) == null || s.call(t, o);
        }
      }
    )
  ), {
    setFiles(o, s) {
      n = o, r == null || r(o, s);
    },
    files: () => n,
    run: () => R0(Md(n)),
    async errors() {
      return (await ph(Md(n))).errors.filter((s) => !s.severity || s.severity === "error").map((s) => ({ message: s.message, line: s.line }));
    },
    dispose: () => i.unmount()
  };
}
export {
  Ab as mountEditor
};
