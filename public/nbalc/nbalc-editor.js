function Vh(e) {
  return e && e.__esModule && Object.prototype.hasOwnProperty.call(e, "default") ? e.default : e;
}
var Pd = { exports: {} }, Vo = {}, $d = { exports: {} }, Y = {};
/**
 * @license React
 * react.production.min.js
 *
 * Copyright (c) Facebook, Inc. and its affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */
var hi = Symbol.for("react.element"), Kh = Symbol.for("react.portal"), Qh = Symbol.for("react.fragment"), Yh = Symbol.for("react.strict_mode"), qh = Symbol.for("react.profiler"), Gh = Symbol.for("react.provider"), Zh = Symbol.for("react.context"), Xh = Symbol.for("react.forward_ref"), Jh = Symbol.for("react.suspense"), em = Symbol.for("react.memo"), tm = Symbol.for("react.lazy"), xc = Symbol.iterator;
function nm(e) {
  return e === null || typeof e != "object" ? null : (e = xc && e[xc] || e["@@iterator"], typeof e == "function" ? e : null);
}
var Rd = { isMounted: function() {
  return !1;
}, enqueueForceUpdate: function() {
}, enqueueReplaceState: function() {
}, enqueueSetState: function() {
} }, _d = Object.assign, Id = {};
function ur(e, t, n) {
  this.props = e, this.context = t, this.refs = Id, this.updater = n || Rd;
}
ur.prototype.isReactComponent = {};
ur.prototype.setState = function(e, t) {
  if (typeof e != "object" && typeof e != "function" && e != null) throw Error("setState(...): takes an object of state variables to update or a function which returns an object of state variables.");
  this.updater.enqueueSetState(this, e, t, "setState");
};
ur.prototype.forceUpdate = function(e) {
  this.updater.enqueueForceUpdate(this, e, "forceUpdate");
};
function Ad() {
}
Ad.prototype = ur.prototype;
function ia(e, t, n) {
  this.props = e, this.context = t, this.refs = Id, this.updater = n || Rd;
}
var oa = ia.prototype = new Ad();
oa.constructor = ia;
_d(oa, ur.prototype);
oa.isPureReactComponent = !0;
var bc = Array.isArray, Dd = Object.prototype.hasOwnProperty, sa = { current: null }, Od = { key: !0, ref: !0, __self: !0, __source: !0 };
function Fd(e, t, n) {
  var r, i = {}, o = null, s = null;
  if (t != null) for (r in t.ref !== void 0 && (s = t.ref), t.key !== void 0 && (o = "" + t.key), t) Dd.call(t, r) && !Od.hasOwnProperty(r) && (i[r] = t[r]);
  var l = arguments.length - 2;
  if (l === 1) i.children = n;
  else if (1 < l) {
    for (var a = Array(l), c = 0; c < l; c++) a[c] = arguments[c + 2];
    i.children = a;
  }
  if (e && e.defaultProps) for (r in l = e.defaultProps, l) i[r] === void 0 && (i[r] = l[r]);
  return { $$typeof: hi, type: e, key: o, ref: s, props: i, _owner: sa.current };
}
function rm(e, t) {
  return { $$typeof: hi, type: e.type, key: t, ref: e.ref, props: e.props, _owner: e._owner };
}
function la(e) {
  return typeof e == "object" && e !== null && e.$$typeof === hi;
}
function im(e) {
  var t = { "=": "=0", ":": "=2" };
  return "$" + e.replace(/[=:]/g, function(n) {
    return t[n];
  });
}
var wc = /\/+/g;
function vs(e, t) {
  return typeof e == "object" && e !== null && e.key != null ? im("" + e.key) : t.toString(36);
}
function Xi(e, t, n, r, i) {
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
        case Kh:
          s = !0;
      }
  }
  if (s) return s = e, i = i(s), e = r === "" ? "." + vs(s, 0) : r, bc(i) ? (n = "", e != null && (n = e.replace(wc, "$&/") + "/"), Xi(i, t, n, "", function(c) {
    return c;
  })) : i != null && (la(i) && (i = rm(i, n + (!i.key || s && s.key === i.key ? "" : ("" + i.key).replace(wc, "$&/") + "/") + e)), t.push(i)), 1;
  if (s = 0, r = r === "" ? "." : r + ":", bc(e)) for (var l = 0; l < e.length; l++) {
    o = e[l];
    var a = r + vs(o, l);
    s += Xi(o, t, n, a, i);
  }
  else if (a = nm(e), typeof a == "function") for (e = a.call(e), l = 0; !(o = e.next()).done; ) o = o.value, a = r + vs(o, l++), s += Xi(o, t, n, a, i);
  else if (o === "object") throw t = String(e), Error("Objects are not valid as a React child (found: " + (t === "[object Object]" ? "object with keys {" + Object.keys(e).join(", ") + "}" : t) + "). If you meant to render a collection of children, use an array instead.");
  return s;
}
function Ei(e, t, n) {
  if (e == null) return e;
  var r = [], i = 0;
  return Xi(e, r, "", "", function(o) {
    return t.call(n, o, i++);
  }), r;
}
function om(e) {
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
var je = { current: null }, Ji = { transition: null }, sm = { ReactCurrentDispatcher: je, ReactCurrentBatchConfig: Ji, ReactCurrentOwner: sa };
function Wd() {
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
Y.Fragment = Qh;
Y.Profiler = qh;
Y.PureComponent = ia;
Y.StrictMode = Yh;
Y.Suspense = Jh;
Y.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED = sm;
Y.act = Wd;
Y.cloneElement = function(e, t, n) {
  if (e == null) throw Error("React.cloneElement(...): The argument must be a React element, but you passed " + e + ".");
  var r = _d({}, e.props), i = e.key, o = e.ref, s = e._owner;
  if (t != null) {
    if (t.ref !== void 0 && (o = t.ref, s = sa.current), t.key !== void 0 && (i = "" + t.key), e.type && e.type.defaultProps) var l = e.type.defaultProps;
    for (a in t) Dd.call(t, a) && !Od.hasOwnProperty(a) && (r[a] = t[a] === void 0 && l !== void 0 ? l[a] : t[a]);
  }
  var a = arguments.length - 2;
  if (a === 1) r.children = n;
  else if (1 < a) {
    l = Array(a);
    for (var c = 0; c < a; c++) l[c] = arguments[c + 2];
    r.children = l;
  }
  return { $$typeof: hi, type: e.type, key: i, ref: o, props: r, _owner: s };
};
Y.createContext = function(e) {
  return e = { $$typeof: Zh, _currentValue: e, _currentValue2: e, _threadCount: 0, Provider: null, Consumer: null, _defaultValue: null, _globalName: null }, e.Provider = { $$typeof: Gh, _context: e }, e.Consumer = e;
};
Y.createElement = Fd;
Y.createFactory = function(e) {
  var t = Fd.bind(null, e);
  return t.type = e, t;
};
Y.createRef = function() {
  return { current: null };
};
Y.forwardRef = function(e) {
  return { $$typeof: Xh, render: e };
};
Y.isValidElement = la;
Y.lazy = function(e) {
  return { $$typeof: tm, _payload: { _status: -1, _result: e }, _init: om };
};
Y.memo = function(e, t) {
  return { $$typeof: em, type: e, compare: t === void 0 ? null : t };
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
Y.unstable_act = Wd;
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
$d.exports = Y;
var S = $d.exports;
const Qn = /* @__PURE__ */ Vh(S);
/**
 * @license React
 * react-jsx-runtime.production.min.js
 *
 * Copyright (c) Facebook, Inc. and its affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */
var lm = S, am = Symbol.for("react.element"), cm = Symbol.for("react.fragment"), um = Object.prototype.hasOwnProperty, dm = lm.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED.ReactCurrentOwner, fm = { key: !0, ref: !0, __self: !0, __source: !0 };
function Bd(e, t, n) {
  var r, i = {}, o = null, s = null;
  n !== void 0 && (o = "" + n), t.key !== void 0 && (o = "" + t.key), t.ref !== void 0 && (s = t.ref);
  for (r in t) um.call(t, r) && !fm.hasOwnProperty(r) && (i[r] = t[r]);
  if (e && e.defaultProps) for (r in t = e.defaultProps, t) i[r] === void 0 && (i[r] = t[r]);
  return { $$typeof: am, type: e, key: o, ref: s, props: i, _owner: dm.current };
}
Vo.Fragment = cm;
Vo.jsx = Bd;
Vo.jsxs = Bd;
Pd.exports = Vo;
var u = Pd.exports, Hd = { exports: {} }, Ue = {}, Ud = { exports: {} }, Vd = {};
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
    var R = w.length;
    w.push(L);
    e: for (; 0 < R; ) {
      var $ = R - 1 >>> 1, W = w[$];
      if (0 < i(W, L)) w[$] = L, w[R] = W, R = $;
      else break e;
    }
  }
  function n(w) {
    return w.length === 0 ? null : w[0];
  }
  function r(w) {
    if (w.length === 0) return null;
    var L = w[0], R = w.pop();
    if (R !== L) {
      w[0] = R;
      e: for (var $ = 0, W = w.length, K = W >>> 1; $ < K; ) {
        var q = 2 * ($ + 1) - 1, ae = w[q], Je = q + 1, zn = w[Je];
        if (0 > i(ae, R)) Je < W && 0 > i(zn, ae) ? (w[$] = zn, w[Je] = R, $ = Je) : (w[$] = ae, w[q] = R, $ = q);
        else if (Je < W && 0 > i(zn, R)) w[$] = zn, w[Je] = R, $ = Je;
        else break e;
      }
    }
    return L;
  }
  function i(w, L) {
    var R = w.sortIndex - L.sortIndex;
    return R !== 0 ? R : w.id - L.id;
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
  var a = [], c = [], f = 1, p = null, m = 3, y = !1, C = !1, k = !1, j = typeof setTimeout == "function" ? setTimeout : null, d = typeof clearTimeout == "function" ? clearTimeout : null, h = typeof setImmediate < "u" ? setImmediate : null;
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
    if (k = !1, v(w), !C) if (n(a) !== null) C = !0, D(E);
    else {
      var L = n(c);
      L !== null && H(x, L.startTime - w);
    }
  }
  function E(w, L) {
    C = !1, k && (k = !1, d(N), N = -1), y = !0;
    var R = m;
    try {
      for (v(L), p = n(a); p !== null && (!(p.expirationTime > L) || w && !A()); ) {
        var $ = p.callback;
        if (typeof $ == "function") {
          p.callback = null, m = p.priorityLevel;
          var W = $(p.expirationTime <= L);
          L = e.unstable_now(), typeof W == "function" ? p.callback = W : p === n(a) && r(a), v(L);
        } else r(a);
        p = n(a);
      }
      if (p !== null) var K = !0;
      else {
        var q = n(c);
        q !== null && H(x, q.startTime - L), K = !1;
      }
      return K;
    } finally {
      p = null, m = R, y = !1;
    }
  }
  var b = !1, z = null, N = -1, M = 5, T = -1;
  function A() {
    return !(e.unstable_now() - T < M);
  }
  function V() {
    if (z !== null) {
      var w = e.unstable_now();
      T = w;
      var L = !0;
      try {
        L = z(!0, w);
      } finally {
        L ? O() : (b = !1, z = null);
      }
    } else b = !1;
  }
  var O;
  if (typeof h == "function") O = function() {
    h(V);
  };
  else if (typeof MessageChannel < "u") {
    var U = new MessageChannel(), I = U.port2;
    U.port1.onmessage = V, O = function() {
      I.postMessage(null);
    };
  } else O = function() {
    j(V, 0);
  };
  function D(w) {
    z = w, b || (b = !0, O());
  }
  function H(w, L) {
    N = j(function() {
      w(e.unstable_now());
    }, L);
  }
  e.unstable_IdlePriority = 5, e.unstable_ImmediatePriority = 1, e.unstable_LowPriority = 4, e.unstable_NormalPriority = 3, e.unstable_Profiling = null, e.unstable_UserBlockingPriority = 2, e.unstable_cancelCallback = function(w) {
    w.callback = null;
  }, e.unstable_continueExecution = function() {
    C || y || (C = !0, D(E));
  }, e.unstable_forceFrameRate = function(w) {
    0 > w || 125 < w ? console.error("forceFrameRate takes a positive int between 0 and 125, forcing frame rates higher than 125 fps is not supported") : M = 0 < w ? Math.floor(1e3 / w) : 5;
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
    var R = m;
    m = L;
    try {
      return w();
    } finally {
      m = R;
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
    var R = m;
    m = w;
    try {
      return L();
    } finally {
      m = R;
    }
  }, e.unstable_scheduleCallback = function(w, L, R) {
    var $ = e.unstable_now();
    switch (typeof R == "object" && R !== null ? (R = R.delay, R = typeof R == "number" && 0 < R ? $ + R : $) : R = $, w) {
      case 1:
        var W = -1;
        break;
      case 2:
        W = 250;
        break;
      case 5:
        W = 1073741823;
        break;
      case 4:
        W = 1e4;
        break;
      default:
        W = 5e3;
    }
    return W = R + W, w = { id: f++, callback: L, priorityLevel: w, startTime: R, expirationTime: W, sortIndex: -1 }, R > $ ? (w.sortIndex = R, t(c, w), n(a) === null && w === n(c) && (k ? (d(N), N = -1) : k = !0, H(x, R - $))) : (w.sortIndex = W, t(a, w), C || y || (C = !0, D(E))), w;
  }, e.unstable_shouldYield = A, e.unstable_wrapCallback = function(w) {
    var L = m;
    return function() {
      var R = m;
      m = L;
      try {
        return w.apply(this, arguments);
      } finally {
        m = R;
      }
    };
  };
})(Vd);
Ud.exports = Vd;
var pm = Ud.exports;
/**
 * @license React
 * react-dom.production.min.js
 *
 * Copyright (c) Facebook, Inc. and its affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */
var hm = S, He = pm;
function _(e) {
  for (var t = "https://reactjs.org/docs/error-decoder.html?invariant=" + e, n = 1; n < arguments.length; n++) t += "&args[]=" + encodeURIComponent(arguments[n]);
  return "Minified React error #" + e + "; visit " + t + " for the full message or use the non-minified dev environment for full errors and additional helpful warnings.";
}
var Kd = /* @__PURE__ */ new Set(), Yr = {};
function Cn(e, t) {
  nr(e, t), nr(e + "Capture", t);
}
function nr(e, t) {
  for (Yr[e] = t, e = 0; e < t.length; e++) Kd.add(t[e]);
}
var zt = !(typeof window > "u" || typeof window.document > "u" || typeof window.document.createElement > "u"), ol = Object.prototype.hasOwnProperty, mm = /^[:A-Z_a-z\u00C0-\u00D6\u00D8-\u00F6\u00F8-\u02FF\u0370-\u037D\u037F-\u1FFF\u200C-\u200D\u2070-\u218F\u2C00-\u2FEF\u3001-\uD7FF\uF900-\uFDCF\uFDF0-\uFFFD][:A-Z_a-z\u00C0-\u00D6\u00D8-\u00F6\u00F8-\u02FF\u0370-\u037D\u037F-\u1FFF\u200C-\u200D\u2070-\u218F\u2C00-\u2FEF\u3001-\uD7FF\uF900-\uFDCF\uFDF0-\uFFFD\-.0-9\u00B7\u0300-\u036F\u203F-\u2040]*$/, kc = {}, Sc = {};
function gm(e) {
  return ol.call(Sc, e) ? !0 : ol.call(kc, e) ? !1 : mm.test(e) ? Sc[e] = !0 : (kc[e] = !0, !1);
}
function vm(e, t, n, r) {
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
function ym(e, t, n, r) {
  if (t === null || typeof t > "u" || vm(e, t, n, r)) return !0;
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
  (i !== null ? i.type !== 0 : r || !(2 < t.length) || t[0] !== "o" && t[0] !== "O" || t[1] !== "n" && t[1] !== "N") && (ym(t, n, i, r) && (n = null), r || i === null ? gm(t) && (n === null ? e.removeAttribute(t) : e.setAttribute(t, "" + n)) : i.mustUseProperty ? e[i.propertyName] = n === null ? i.type === 3 ? !1 : "" : n : (t = i.attributeName, r = i.attributeNamespace, n === null ? e.removeAttribute(t) : (i = i.type, n = i === 3 || i === 4 && n === !0 ? "" : "" + n, r ? e.setAttributeNS(r, t, n) : e.setAttribute(t, n))));
}
var Tt = hm.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED, zi = Symbol.for("react.element"), $n = Symbol.for("react.portal"), Rn = Symbol.for("react.fragment"), da = Symbol.for("react.strict_mode"), sl = Symbol.for("react.profiler"), Qd = Symbol.for("react.provider"), Yd = Symbol.for("react.context"), fa = Symbol.for("react.forward_ref"), ll = Symbol.for("react.suspense"), al = Symbol.for("react.suspense_list"), pa = Symbol.for("react.memo"), Rt = Symbol.for("react.lazy"), qd = Symbol.for("react.offscreen"), Cc = Symbol.iterator;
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
    xs = !1, Error.prepareStackTrace = n;
  }
  return (e = e ? e.displayName || e.name : "") ? Lr(e) : "";
}
function xm(e) {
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
    case Yd:
      return (e.displayName || "Context") + ".Consumer";
    case Qd:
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
function bm(e) {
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
function Gd(e) {
  var t = e.type;
  return (e = e.nodeName) && e.toLowerCase() === "input" && (t === "checkbox" || t === "radio");
}
function wm(e) {
  var t = Gd(e) ? "checked" : "value", n = Object.getOwnPropertyDescriptor(e.constructor.prototype, t), r = "" + e[t];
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
  e._valueTracker || (e._valueTracker = wm(e));
}
function Zd(e) {
  if (!e) return !1;
  var t = e._valueTracker;
  if (!t) return !0;
  var n = t.getValue(), r = "";
  return e && (r = Gd(e) ? e.checked ? "true" : "false" : e.value), e = r, e !== n ? (t.setValue(e), !0) : !1;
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
  n = qt(t.value != null ? t.value : n), e._wrapperState = { initialChecked: r, initialValue: n, controlled: t.type === "checkbox" || t.type === "radio" ? t.checked != null : t.value != null };
}
function Xd(e, t) {
  t = t.checked, t != null && ua(e, "checked", t, !1);
}
function dl(e, t) {
  Xd(e, t);
  var n = qt(t.value), r = t.type;
  if (n != null) r === "number" ? (n === 0 && e.value === "" || e.value != n) && (e.value = "" + n) : e.value !== "" + n && (e.value = "" + n);
  else if (r === "submit" || r === "reset") {
    e.removeAttribute("value");
    return;
  }
  t.hasOwnProperty("value") ? fl(e, t.type, n) : t.hasOwnProperty("defaultValue") && fl(e, t.type, qt(t.defaultValue)), t.checked == null && t.defaultChecked != null && (e.defaultChecked = !!t.defaultChecked);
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
  e._wrapperState = { initialValue: qt(n) };
}
function Jd(e, t) {
  var n = qt(t.value), r = qt(t.defaultValue);
  n != null && (n = "" + n, n !== e.value && (e.value = n), t.defaultValue == null && e.defaultValue !== n && (e.defaultValue = n)), r != null && (e.defaultValue = "" + r);
}
function Nc(e) {
  var t = e.textContent;
  t === e._wrapperState.initialValue && t !== "" && t !== null && (e.value = t);
}
function ef(e) {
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
  return e == null || e === "http://www.w3.org/1999/xhtml" ? ef(t) : e === "http://www.w3.org/2000/svg" && t === "foreignObject" ? "http://www.w3.org/1999/xhtml" : e;
}
var Ni, tf = function(e) {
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
}, km = ["Webkit", "ms", "Moz", "O"];
Object.keys(Ar).forEach(function(e) {
  km.forEach(function(t) {
    t = t + e.charAt(0).toUpperCase() + e.substring(1), Ar[t] = Ar[e];
  });
});
function nf(e, t, n) {
  return t == null || typeof t == "boolean" || t === "" ? "" : n || typeof t != "number" || t === 0 || Ar.hasOwnProperty(e) && Ar[e] ? ("" + t).trim() : t + "px";
}
function rf(e, t) {
  e = e.style;
  for (var n in t) if (t.hasOwnProperty(n)) {
    var r = n.indexOf("--") === 0, i = nf(n, t[n], r);
    n === "float" && (n = "cssFloat"), r ? e.setProperty(n, i) : e[n] = i;
  }
}
var Sm = le({ menuitem: !0 }, { area: !0, base: !0, br: !0, col: !0, embed: !0, hr: !0, img: !0, input: !0, keygen: !0, link: !0, meta: !0, param: !0, source: !0, track: !0, wbr: !0 });
function ml(e, t) {
  if (t) {
    if (Sm[e] && (t.children != null || t.dangerouslySetInnerHTML != null)) throw Error(_(137, e));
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
var yl = null, qn = null, Gn = null;
function Mc(e) {
  if (e = vi(e)) {
    if (typeof yl != "function") throw Error(_(280));
    var t = e.stateNode;
    t && (t = Go(t), yl(e.stateNode, e.type, t));
  }
}
function of(e) {
  qn ? Gn ? Gn.push(e) : Gn = [e] : qn = e;
}
function sf() {
  if (qn) {
    var e = qn, t = Gn;
    if (Gn = qn = null, Mc(e), t) for (e = 0; e < t.length; e++) Mc(t[e]);
  }
}
function lf(e, t) {
  return e(t);
}
function af() {
}
var ws = !1;
function cf(e, t, n) {
  if (ws) return e(t, n);
  ws = !0;
  try {
    return lf(e, t, n);
  } finally {
    ws = !1, (qn !== null || Gn !== null) && (af(), sf());
  }
}
function Gr(e, t) {
  var n = e.stateNode;
  if (n === null) return null;
  var r = Go(n);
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
function Cm(e, t, n, r, i, o, s, l, a) {
  var c = Array.prototype.slice.call(arguments, 3);
  try {
    t.apply(n, c);
  } catch (f) {
    this.onError(f);
  }
}
var Dr = !1, mo = null, go = !1, bl = null, Em = { onError: function(e) {
  Dr = !0, mo = e;
} };
function zm(e, t, n, r, i, o, s, l, a) {
  Dr = !1, mo = null, Cm.apply(Em, arguments);
}
function jm(e, t, n, r, i, o, s, l, a) {
  if (zm.apply(this, arguments), Dr) {
    if (Dr) {
      var c = mo;
      Dr = !1, mo = null;
    } else throw Error(_(198));
    go || (go = !0, bl = c);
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
function uf(e) {
  if (e.tag === 13) {
    var t = e.memoizedState;
    if (t === null && (e = e.alternate, e !== null && (t = e.memoizedState)), t !== null) return t.dehydrated;
  }
  return null;
}
function Tc(e) {
  if (En(e) !== e) throw Error(_(188));
}
function Nm(e) {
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
function df(e) {
  return e = Nm(e), e !== null ? ff(e) : null;
}
function ff(e) {
  if (e.tag === 5 || e.tag === 6) return e;
  for (e = e.child; e !== null; ) {
    var t = ff(e);
    if (t !== null) return t;
    e = e.sibling;
  }
  return null;
}
var pf = He.unstable_scheduleCallback, Lc = He.unstable_cancelCallback, Mm = He.unstable_shouldYield, Tm = He.unstable_requestPaint, de = He.unstable_now, Lm = He.unstable_getCurrentPriorityLevel, ma = He.unstable_ImmediatePriority, hf = He.unstable_UserBlockingPriority, vo = He.unstable_NormalPriority, Pm = He.unstable_LowPriority, mf = He.unstable_IdlePriority, Ko = null, mt = null;
function $m(e) {
  if (mt && typeof mt.onCommitFiberRoot == "function") try {
    mt.onCommitFiberRoot(Ko, e, void 0, (e.current.flags & 128) === 128);
  } catch {
  }
}
var it = Math.clz32 ? Math.clz32 : Im, Rm = Math.log, _m = Math.LN2;
function Im(e) {
  return e >>>= 0, e === 0 ? 32 : 31 - (Rm(e) / _m | 0) | 0;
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
function Am(e, t) {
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
function Dm(e, t) {
  for (var n = e.suspendedLanes, r = e.pingedLanes, i = e.expirationTimes, o = e.pendingLanes; 0 < o; ) {
    var s = 31 - it(o), l = 1 << s, a = i[s];
    a === -1 ? (!(l & n) || l & r) && (i[s] = Am(l, t)) : a <= t && (e.expiredLanes |= l), o &= ~l;
  }
}
function wl(e) {
  return e = e.pendingLanes & -1073741825, e !== 0 ? e : e & 1073741824 ? 1073741824 : 0;
}
function gf() {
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
function Om(e, t) {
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
var X = 0;
function vf(e) {
  return e &= -e, 1 < e ? 4 < e ? e & 268435455 ? 16 : 536870912 : 4 : 1;
}
var yf, va, xf, bf, wf, kl = !1, Li = [], Ft = null, Wt = null, Bt = null, Zr = /* @__PURE__ */ new Map(), Xr = /* @__PURE__ */ new Map(), It = [], Fm = "mousedown mouseup touchcancel touchend touchstart auxclick dblclick pointercancel pointerdown pointerup dragend dragstart drop compositionend compositionstart keydown keypress keyup input textInput copy cut paste click change contextmenu reset submit".split(" ");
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
      Zr.delete(t.pointerId);
      break;
    case "gotpointercapture":
    case "lostpointercapture":
      Xr.delete(t.pointerId);
  }
}
function yr(e, t, n, r, i, o) {
  return e === null || e.nativeEvent !== o ? (e = { blockedOn: t, domEventName: n, eventSystemFlags: r, nativeEvent: o, targetContainers: [i] }, t !== null && (t = vi(t), t !== null && va(t)), e) : (e.eventSystemFlags |= r, t = e.targetContainers, i !== null && t.indexOf(i) === -1 && t.push(i), e);
}
function Wm(e, t, n, r, i) {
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
function kf(e) {
  var t = fn(e.target);
  if (t !== null) {
    var n = En(t);
    if (n !== null) {
      if (t = n.tag, t === 13) {
        if (t = uf(n), t !== null) {
          e.blockedOn = t, wf(e.priority, function() {
            xf(n);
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
function Bm() {
  kl = !1, Ft !== null && eo(Ft) && (Ft = null), Wt !== null && eo(Wt) && (Wt = null), Bt !== null && eo(Bt) && (Bt = null), Zr.forEach($c), Xr.forEach($c);
}
function xr(e, t) {
  e.blockedOn === t && (e.blockedOn = null, kl || (kl = !0, He.unstable_scheduleCallback(He.unstable_NormalPriority, Bm)));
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
  for (Ft !== null && xr(Ft, e), Wt !== null && xr(Wt, e), Bt !== null && xr(Bt, e), Zr.forEach(t), Xr.forEach(t), n = 0; n < It.length; n++) r = It[n], r.blockedOn === e && (r.blockedOn = null);
  for (; 0 < It.length && (n = It[0], n.blockedOn === null); ) kf(n), n.blockedOn === null && It.shift();
}
var Zn = Tt.ReactCurrentBatchConfig, xo = !0;
function Hm(e, t, n, r) {
  var i = X, o = Zn.transition;
  Zn.transition = null;
  try {
    X = 1, ya(e, t, n, r);
  } finally {
    X = i, Zn.transition = o;
  }
}
function Um(e, t, n, r) {
  var i = X, o = Zn.transition;
  Zn.transition = null;
  try {
    X = 4, ya(e, t, n, r);
  } finally {
    X = i, Zn.transition = o;
  }
}
function ya(e, t, n, r) {
  if (xo) {
    var i = Sl(e, t, n, r);
    if (i === null) Ps(e, t, r, bo, n), Pc(e, r);
    else if (Wm(i, e, t, n, r)) r.stopPropagation();
    else if (Pc(e, r), t & 4 && -1 < Fm.indexOf(e)) {
      for (; i !== null; ) {
        var o = vi(i);
        if (o !== null && yf(o), o = Sl(e, t, n, r), o === null && Ps(e, t, r, bo, n), o === i) break;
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
    if (e = uf(t), e !== null) return e;
    e = null;
  } else if (n === 3) {
    if (t.stateNode.current.memoizedState.isDehydrated) return t.tag === 3 ? t.stateNode.containerInfo : null;
    e = null;
  } else t !== e && (e = null);
  return bo = e, null;
}
function Sf(e) {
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
      switch (Lm()) {
        case ma:
          return 1;
        case hf:
          return 4;
        case vo:
        case Pm:
          return 16;
        case mf:
          return 536870912;
        default:
          return 16;
      }
    default:
      return 16;
  }
}
var Dt = null, xa = null, to = null;
function Cf() {
  if (to) return to;
  var e, t = xa, n = t.length, r, i = "value" in Dt ? Dt.value : Dt.textContent, o = i.length;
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
}, defaultPrevented: 0, isTrusted: 0 }, ba = Ve(dr), gi = le({}, dr, { view: 0, detail: 0 }), Vm = Ve(gi), Ss, Cs, br, Qo = le({}, gi, { screenX: 0, screenY: 0, clientX: 0, clientY: 0, pageX: 0, pageY: 0, ctrlKey: 0, shiftKey: 0, altKey: 0, metaKey: 0, getModifierState: wa, button: 0, buttons: 0, relatedTarget: function(e) {
  return e.relatedTarget === void 0 ? e.fromElement === e.srcElement ? e.toElement : e.fromElement : e.relatedTarget;
}, movementX: function(e) {
  return "movementX" in e ? e.movementX : (e !== br && (br && e.type === "mousemove" ? (Ss = e.screenX - br.screenX, Cs = e.screenY - br.screenY) : Cs = Ss = 0, br = e), Ss);
}, movementY: function(e) {
  return "movementY" in e ? e.movementY : Cs;
} }), _c = Ve(Qo), Km = le({}, Qo, { dataTransfer: 0 }), Qm = Ve(Km), Ym = le({}, gi, { relatedTarget: 0 }), Es = Ve(Ym), qm = le({}, dr, { animationName: 0, elapsedTime: 0, pseudoElement: 0 }), Gm = Ve(qm), Zm = le({}, dr, { clipboardData: function(e) {
  return "clipboardData" in e ? e.clipboardData : window.clipboardData;
} }), Xm = Ve(Zm), Jm = le({}, dr, { data: 0 }), Ic = Ve(Jm), eg = {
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
}, tg = {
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
}, ng = { Alt: "altKey", Control: "ctrlKey", Meta: "metaKey", Shift: "shiftKey" };
function rg(e) {
  var t = this.nativeEvent;
  return t.getModifierState ? t.getModifierState(e) : (e = ng[e]) ? !!t[e] : !1;
}
function wa() {
  return rg;
}
var ig = le({}, gi, { key: function(e) {
  if (e.key) {
    var t = eg[e.key] || e.key;
    if (t !== "Unidentified") return t;
  }
  return e.type === "keypress" ? (e = no(e), e === 13 ? "Enter" : String.fromCharCode(e)) : e.type === "keydown" || e.type === "keyup" ? tg[e.keyCode] || "Unidentified" : "";
}, code: 0, location: 0, ctrlKey: 0, shiftKey: 0, altKey: 0, metaKey: 0, repeat: 0, locale: 0, getModifierState: wa, charCode: function(e) {
  return e.type === "keypress" ? no(e) : 0;
}, keyCode: function(e) {
  return e.type === "keydown" || e.type === "keyup" ? e.keyCode : 0;
}, which: function(e) {
  return e.type === "keypress" ? no(e) : e.type === "keydown" || e.type === "keyup" ? e.keyCode : 0;
} }), og = Ve(ig), sg = le({}, Qo, { pointerId: 0, width: 0, height: 0, pressure: 0, tangentialPressure: 0, tiltX: 0, tiltY: 0, twist: 0, pointerType: 0, isPrimary: 0 }), Ac = Ve(sg), lg = le({}, gi, { touches: 0, targetTouches: 0, changedTouches: 0, altKey: 0, metaKey: 0, ctrlKey: 0, shiftKey: 0, getModifierState: wa }), ag = Ve(lg), cg = le({}, dr, { propertyName: 0, elapsedTime: 0, pseudoElement: 0 }), ug = Ve(cg), dg = le({}, Qo, {
  deltaX: function(e) {
    return "deltaX" in e ? e.deltaX : "wheelDeltaX" in e ? -e.wheelDeltaX : 0;
  },
  deltaY: function(e) {
    return "deltaY" in e ? e.deltaY : "wheelDeltaY" in e ? -e.wheelDeltaY : "wheelDelta" in e ? -e.wheelDelta : 0;
  },
  deltaZ: 0,
  deltaMode: 0
}), fg = Ve(dg), pg = [9, 13, 27, 32], ka = zt && "CompositionEvent" in window, Or = null;
zt && "documentMode" in document && (Or = document.documentMode);
var hg = zt && "TextEvent" in window && !Or, Ef = zt && (!ka || Or && 8 < Or && 11 >= Or), Dc = " ", Oc = !1;
function zf(e, t) {
  switch (e) {
    case "keyup":
      return pg.indexOf(t.keyCode) !== -1;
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
function jf(e) {
  return e = e.detail, typeof e == "object" && "data" in e ? e.data : null;
}
var _n = !1;
function mg(e, t) {
  switch (e) {
    case "compositionend":
      return jf(t);
    case "keypress":
      return t.which !== 32 ? null : (Oc = !0, Dc);
    case "textInput":
      return e = t.data, e === Dc && Oc ? null : e;
    default:
      return null;
  }
}
function gg(e, t) {
  if (_n) return e === "compositionend" || !ka && zf(e, t) ? (e = Cf(), to = xa = Dt = null, _n = !1, e) : null;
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
      return Ef && t.locale !== "ko" ? null : t.data;
    default:
      return null;
  }
}
var vg = { color: !0, date: !0, datetime: !0, "datetime-local": !0, email: !0, month: !0, number: !0, password: !0, range: !0, search: !0, tel: !0, text: !0, time: !0, url: !0, week: !0 };
function Fc(e) {
  var t = e && e.nodeName && e.nodeName.toLowerCase();
  return t === "input" ? !!vg[e.type] : t === "textarea";
}
function Nf(e, t, n, r) {
  of(r), t = wo(t, "onChange"), 0 < t.length && (n = new ba("onChange", "change", null, n, r), e.push({ event: n, listeners: t }));
}
var Fr = null, ei = null;
function yg(e) {
  Of(e, 0);
}
function Yo(e) {
  var t = Dn(e);
  if (Zd(t)) return e;
}
function xg(e, t) {
  if (e === "change") return t;
}
var Mf = !1;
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
  Mf = zs && (!document.documentMode || 9 < document.documentMode);
}
function Bc() {
  Fr && (Fr.detachEvent("onpropertychange", Tf), ei = Fr = null);
}
function Tf(e) {
  if (e.propertyName === "value" && Yo(ei)) {
    var t = [];
    Nf(t, ei, e, ha(e)), cf(yg, t);
  }
}
function bg(e, t, n) {
  e === "focusin" ? (Bc(), Fr = t, ei = n, Fr.attachEvent("onpropertychange", Tf)) : e === "focusout" && Bc();
}
function wg(e) {
  if (e === "selectionchange" || e === "keyup" || e === "keydown") return Yo(ei);
}
function kg(e, t) {
  if (e === "click") return Yo(t);
}
function Sg(e, t) {
  if (e === "input" || e === "change") return Yo(t);
}
function Cg(e, t) {
  return e === t && (e !== 0 || 1 / e === 1 / t) || e !== e && t !== t;
}
var st = typeof Object.is == "function" ? Object.is : Cg;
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
function Lf(e, t) {
  return e && t ? e === t ? !0 : e && e.nodeType === 3 ? !1 : t && t.nodeType === 3 ? Lf(e, t.parentNode) : "contains" in e ? e.contains(t) : e.compareDocumentPosition ? !!(e.compareDocumentPosition(t) & 16) : !1 : !1;
}
function Pf() {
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
function Eg(e) {
  var t = Pf(), n = e.focusedElem, r = e.selectionRange;
  if (t !== n && n && n.ownerDocument && Lf(n.ownerDocument.documentElement, n)) {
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
var zg = zt && "documentMode" in document && 11 >= document.documentMode, In = null, Cl = null, Wr = null, El = !1;
function Vc(e, t, n) {
  var r = n.window === n ? n.document : n.nodeType === 9 ? n : n.ownerDocument;
  El || In == null || In !== ho(r) || (r = In, "selectionStart" in r && Sa(r) ? r = { start: r.selectionStart, end: r.selectionEnd } : (r = (r.ownerDocument && r.ownerDocument.defaultView || window).getSelection(), r = { anchorNode: r.anchorNode, anchorOffset: r.anchorOffset, focusNode: r.focusNode, focusOffset: r.focusOffset }), Wr && ti(Wr, r) || (Wr = r, r = wo(Cl, "onSelect"), 0 < r.length && (t = new ba("onSelect", "select", null, t, n), e.push({ event: t, listeners: r }), t.target = In)));
}
function $i(e, t) {
  var n = {};
  return n[e.toLowerCase()] = t.toLowerCase(), n["Webkit" + e] = "webkit" + t, n["Moz" + e] = "moz" + t, n;
}
var An = { animationend: $i("Animation", "AnimationEnd"), animationiteration: $i("Animation", "AnimationIteration"), animationstart: $i("Animation", "AnimationStart"), transitionend: $i("Transition", "TransitionEnd") }, Ns = {}, $f = {};
zt && ($f = document.createElement("div").style, "AnimationEvent" in window || (delete An.animationend.animation, delete An.animationiteration.animation, delete An.animationstart.animation), "TransitionEvent" in window || delete An.transitionend.transition);
function qo(e) {
  if (Ns[e]) return Ns[e];
  if (!An[e]) return e;
  var t = An[e], n;
  for (n in t) if (t.hasOwnProperty(n) && n in $f) return Ns[e] = t[n];
  return e;
}
var Rf = qo("animationend"), _f = qo("animationiteration"), If = qo("animationstart"), Af = qo("transitionend"), Df = /* @__PURE__ */ new Map(), Kc = "abort auxClick cancel canPlay canPlayThrough click close contextMenu copy cut drag dragEnd dragEnter dragExit dragLeave dragOver dragStart drop durationChange emptied encrypted ended error gotPointerCapture input invalid keyDown keyPress keyUp load loadedData loadedMetadata loadStart lostPointerCapture mouseDown mouseMove mouseOut mouseOver mouseUp paste pause play playing pointerCancel pointerDown pointerMove pointerOut pointerOver pointerUp progress rateChange reset resize seeked seeking stalled submit suspend timeUpdate touchCancel touchEnd touchStart volumeChange scroll toggle touchMove waiting wheel".split(" ");
function Xt(e, t) {
  Df.set(e, t), Cn(t, [e]);
}
for (var Ms = 0; Ms < Kc.length; Ms++) {
  var Ts = Kc[Ms], jg = Ts.toLowerCase(), Ng = Ts[0].toUpperCase() + Ts.slice(1);
  Xt(jg, "on" + Ng);
}
Xt(Rf, "onAnimationEnd");
Xt(_f, "onAnimationIteration");
Xt(If, "onAnimationStart");
Xt("dblclick", "onDoubleClick");
Xt("focusin", "onFocus");
Xt("focusout", "onBlur");
Xt(Af, "onTransitionEnd");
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
var Rr = "abort canplay canplaythrough durationchange emptied encrypted ended error loadeddata loadedmetadata loadstart pause play playing progress ratechange resize seeked seeking stalled suspend timeupdate volumechange waiting".split(" "), Mg = new Set("cancel close invalid load scroll toggle".split(" ").concat(Rr));
function Qc(e, t, n) {
  var r = e.type || "unknown-event";
  e.currentTarget = n, jm(r, t, void 0, e), e.currentTarget = null;
}
function Of(e, t) {
  t = (t & 4) !== 0;
  for (var n = 0; n < e.length; n++) {
    var r = e[n], i = r.event;
    r = r.listeners;
    e: {
      var o = void 0;
      if (t) for (var s = r.length - 1; 0 <= s; s--) {
        var l = r[s], a = l.instance, c = l.currentTarget;
        if (l = l.listener, a !== o && i.isPropagationStopped()) break e;
        Qc(i, l, c), o = a;
      }
      else for (s = 0; s < r.length; s++) {
        if (l = r[s], a = l.instance, c = l.currentTarget, l = l.listener, a !== o && i.isPropagationStopped()) break e;
        Qc(i, l, c), o = a;
      }
    }
  }
  if (go) throw e = bl, go = !1, bl = null, e;
}
function ee(e, t) {
  var n = t[Tl];
  n === void 0 && (n = t[Tl] = /* @__PURE__ */ new Set());
  var r = e + "__bubble";
  n.has(r) || (Ff(t, e, 2, !1), n.add(r));
}
function Ls(e, t, n) {
  var r = 0;
  t && (r |= 4), Ff(n, e, r, t);
}
var Ri = "_reactListening" + Math.random().toString(36).slice(2);
function ni(e) {
  if (!e[Ri]) {
    e[Ri] = !0, Kd.forEach(function(n) {
      n !== "selectionchange" && (Mg.has(n) || Ls(n, !1, e), Ls(n, !0, e));
    });
    var t = e.nodeType === 9 ? e : e.ownerDocument;
    t === null || t[Ri] || (t[Ri] = !0, Ls("selectionchange", !1, t));
  }
}
function Ff(e, t, n, r) {
  switch (Sf(t)) {
    case 1:
      var i = Hm;
      break;
    case 4:
      i = Um;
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
  cf(function() {
    var c = o, f = ha(n), p = [];
    e: {
      var m = Df.get(e);
      if (m !== void 0) {
        var y = ba, C = e;
        switch (e) {
          case "keypress":
            if (no(n) === 0) break e;
          case "keydown":
          case "keyup":
            y = og;
            break;
          case "focusin":
            C = "focus", y = Es;
            break;
          case "focusout":
            C = "blur", y = Es;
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
            y = Qm;
            break;
          case "touchcancel":
          case "touchend":
          case "touchmove":
          case "touchstart":
            y = ag;
            break;
          case Rf:
          case _f:
          case If:
            y = Gm;
            break;
          case Af:
            y = ug;
            break;
          case "scroll":
            y = Vm;
            break;
          case "wheel":
            y = fg;
            break;
          case "copy":
          case "cut":
          case "paste":
            y = Xm;
            break;
          case "gotpointercapture":
          case "lostpointercapture":
          case "pointercancel":
          case "pointerdown":
          case "pointermove":
          case "pointerout":
          case "pointerover":
          case "pointerup":
            y = Ac;
        }
        var k = (t & 4) !== 0, j = !k && e === "scroll", d = k ? m !== null ? m + "Capture" : null : m;
        k = [];
        for (var h = c, v; h !== null; ) {
          v = h;
          var x = v.stateNode;
          if (v.tag === 5 && x !== null && (v = x, d !== null && (x = Gr(h, d), x != null && k.push(ri(h, x, v)))), j) break;
          h = h.return;
        }
        0 < k.length && (m = new y(m, C, null, n, f), p.push({ event: m, listeners: k }));
      }
    }
    if (!(t & 7)) {
      e: {
        if (m = e === "mouseover" || e === "pointerover", y = e === "mouseout" || e === "pointerout", m && n !== vl && (C = n.relatedTarget || n.fromElement) && (fn(C) || C[jt])) break e;
        if ((y || m) && (m = f.window === f ? f : (m = f.ownerDocument) ? m.defaultView || m.parentWindow : window, y ? (C = n.relatedTarget || n.toElement, y = c, C = C ? fn(C) : null, C !== null && (j = En(C), C !== j || C.tag !== 5 && C.tag !== 6) && (C = null)) : (y = null, C = c), y !== C)) {
          if (k = _c, x = "onMouseLeave", d = "onMouseEnter", h = "mouse", (e === "pointerout" || e === "pointerover") && (k = Ac, x = "onPointerLeave", d = "onPointerEnter", h = "pointer"), j = y == null ? m : Dn(y), v = C == null ? m : Dn(C), m = new k(x, h + "leave", y, n, f), m.target = j, m.relatedTarget = v, x = null, fn(f) === c && (k = new k(d, h + "enter", C, n, f), k.target = v, k.relatedTarget = j, x = k), j = x, y && C) t: {
            for (k = y, d = C, h = 0, v = k; v; v = Nn(v)) h++;
            for (v = 0, x = d; x; x = Nn(x)) v++;
            for (; 0 < h - v; ) k = Nn(k), h--;
            for (; 0 < v - h; ) d = Nn(d), v--;
            for (; h--; ) {
              if (k === d || d !== null && k === d.alternate) break t;
              k = Nn(k), d = Nn(d);
            }
            k = null;
          }
          else k = null;
          y !== null && Yc(p, m, y, k, !1), C !== null && j !== null && Yc(p, j, C, k, !0);
        }
      }
      e: {
        if (m = c ? Dn(c) : window, y = m.nodeName && m.nodeName.toLowerCase(), y === "select" || y === "input" && m.type === "file") var E = xg;
        else if (Fc(m)) if (Mf) E = Sg;
        else {
          E = wg;
          var b = bg;
        }
        else (y = m.nodeName) && y.toLowerCase() === "input" && (m.type === "checkbox" || m.type === "radio") && (E = kg);
        if (E && (E = E(e, c))) {
          Nf(p, E, n, f);
          break e;
        }
        b && b(e, m, c), e === "focusout" && (b = m._wrapperState) && b.controlled && m.type === "number" && fl(m, "number", m.value);
      }
      switch (b = c ? Dn(c) : window, e) {
        case "focusin":
          (Fc(b) || b.contentEditable === "true") && (In = b, Cl = c, Wr = null);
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
          El = !1, Vc(p, n, f);
          break;
        case "selectionchange":
          if (zg) break;
        case "keydown":
        case "keyup":
          Vc(p, n, f);
      }
      var z;
      if (ka) e: {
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
      else _n ? zf(e, n) && (N = "onCompositionEnd") : e === "keydown" && n.keyCode === 229 && (N = "onCompositionStart");
      N && (Ef && n.locale !== "ko" && (_n || N !== "onCompositionStart" ? N === "onCompositionEnd" && _n && (z = Cf()) : (Dt = f, xa = "value" in Dt ? Dt.value : Dt.textContent, _n = !0)), b = wo(c, N), 0 < b.length && (N = new Ic(N, e, null, n, f), p.push({ event: N, listeners: b }), z ? N.data = z : (z = jf(n), z !== null && (N.data = z)))), (z = hg ? mg(e, n) : gg(e, n)) && (c = wo(c, "onBeforeInput"), 0 < c.length && (f = new Ic("onBeforeInput", "beforeinput", null, n, f), p.push({ event: f, listeners: c }), f.data = z));
    }
    Of(p, t);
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
function Nn(e) {
  if (e === null) return null;
  do
    e = e.return;
  while (e && e.tag !== 5);
  return e || null;
}
function Yc(e, t, n, r, i) {
  for (var o = t._reactName, s = []; n !== null && n !== r; ) {
    var l = n, a = l.alternate, c = l.stateNode;
    if (a !== null && a === r) break;
    l.tag === 5 && c !== null && (l = c, i ? (a = Gr(n, o), a != null && s.unshift(ri(n, a, l))) : i || (a = Gr(n, o), a != null && s.push(ri(n, a, l)))), n = n.return;
  }
  s.length !== 0 && e.push({ event: t, listeners: s });
}
var Tg = /\r\n?/g, Lg = /\u0000|\uFFFD/g;
function qc(e) {
  return (typeof e == "string" ? e : "" + e).replace(Tg, `
`).replace(Lg, "");
}
function _i(e, t, n) {
  if (t = qc(t), qc(e) !== t && n) throw Error(_(425));
}
function ko() {
}
var zl = null, jl = null;
function Nl(e, t) {
  return e === "textarea" || e === "noscript" || typeof t.children == "string" || typeof t.children == "number" || typeof t.dangerouslySetInnerHTML == "object" && t.dangerouslySetInnerHTML !== null && t.dangerouslySetInnerHTML.__html != null;
}
var Ml = typeof setTimeout == "function" ? setTimeout : void 0, Pg = typeof clearTimeout == "function" ? clearTimeout : void 0, Gc = typeof Promise == "function" ? Promise : void 0, $g = typeof queueMicrotask == "function" ? queueMicrotask : typeof Gc < "u" ? function(e) {
  return Gc.resolve(null).then(e).catch(Rg);
} : Ml;
function Rg(e) {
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
function Zc(e) {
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
var fr = Math.random().toString(36).slice(2), ht = "__reactFiber$" + fr, ii = "__reactProps$" + fr, jt = "__reactContainer$" + fr, Tl = "__reactEvents$" + fr, _g = "__reactListeners$" + fr, Ig = "__reactHandles$" + fr;
function fn(e) {
  var t = e[ht];
  if (t) return t;
  for (var n = e.parentNode; n; ) {
    if (t = n[jt] || n[ht]) {
      if (n = t.alternate, t.child !== null || n !== null && n.child !== null) for (e = Zc(e); e !== null; ) {
        if (n = e[ht]) return n;
        e = Zc(e);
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
function Dn(e) {
  if (e.tag === 5 || e.tag === 6) return e.stateNode;
  throw Error(_(33));
}
function Go(e) {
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
var Gt = {}, Ce = Jt(Gt), $e = Jt(!1), vn = Gt;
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
function Xc(e, t, n) {
  if (Ce.current !== Gt) throw Error(_(168));
  J(Ce, t), J($e, n);
}
function Wf(e, t, n) {
  var r = e.stateNode;
  if (t = t.childContextTypes, typeof r.getChildContext != "function") return n;
  r = r.getChildContext();
  for (var i in r) if (!(i in t)) throw Error(_(108, bm(e) || "Unknown", i));
  return le({}, n, r);
}
function Co(e) {
  return e = (e = e.stateNode) && e.__reactInternalMemoizedMergedChildContext || Gt, vn = Ce.current, J(Ce, e), J($e, $e.current), !0;
}
function Jc(e, t, n) {
  var r = e.stateNode;
  if (!r) throw Error(_(169));
  n ? (e = Wf(e, t, vn), r.__reactInternalMemoizedMergedChildContext = e, te($e), te(Ce), J(Ce, e)) : te($e), J($e, n);
}
var kt = null, Zo = !1, Rs = !1;
function Bf(e) {
  kt === null ? kt = [e] : kt.push(e);
}
function Ag(e) {
  Zo = !0, Bf(e);
}
function en() {
  if (!Rs && kt !== null) {
    Rs = !0;
    var e = 0, t = X;
    try {
      var n = kt;
      for (X = 1; e < n.length; e++) {
        var r = n[e];
        do
          r = r(!0);
        while (r !== null);
      }
      kt = null, Zo = !1;
    } catch (i) {
      throw kt !== null && (kt = kt.slice(e + 1)), pf(ma, en), i;
    } finally {
      X = t, Rs = !1;
    }
  }
  return null;
}
var Fn = [], Wn = 0, Eo = null, zo = 0, Qe = [], Ye = 0, yn = null, St = 1, Ct = "";
function un(e, t) {
  Fn[Wn++] = zo, Fn[Wn++] = Eo, Eo = e, zo = t;
}
function Hf(e, t, n) {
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
  e.return !== null && (un(e, 1), Hf(e, 1, 0));
}
function Ea(e) {
  for (; e === Eo; ) Eo = Fn[--Wn], Fn[Wn] = null, zo = Fn[--Wn], Fn[Wn] = null;
  for (; e === yn; ) yn = Qe[--Ye], Qe[Ye] = null, Ct = Qe[--Ye], Qe[Ye] = null, St = Qe[--Ye], Qe[Ye] = null;
}
var Be = null, We = null, re = !1, rt = null;
function Uf(e, t) {
  var n = qe(5, null, null, 0);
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
      return t = t.nodeType !== 8 ? null : t, t !== null ? (n = yn !== null ? { id: St, overflow: Ct } : null, e.memoizedState = { dehydrated: t, treeContext: n, retryLane: 1073741824 }, n = qe(18, null, null, 0), n.stateNode = t, n.return = e, e.child = n, Be = e, We = null, !0) : !1;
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
        t && eu(e, t) ? Uf(r, n) : (e.flags = e.flags & -4097 | 2, re = !1, Be = e);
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
    if (Pl(e)) throw Vf(), Error(_(418));
    for (; t; ) Uf(e, t), t = Ht(t.nextSibling);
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
function Vf() {
  for (var e = We; e; ) e = Ht(e.nextSibling);
}
function ir() {
  We = Be = null, re = !1;
}
function za(e) {
  rt === null ? rt = [e] : rt.push(e);
}
var Dg = Tt.ReactCurrentBatchConfig;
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
function Ai(e, t) {
  throw e = Object.prototype.toString.call(t), Error(_(31, e === "[object Object]" ? "object with keys {" + Object.keys(t).join(", ") + "}" : e));
}
function nu(e) {
  var t = e._init;
  return t(e._payload);
}
function Kf(e) {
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
    return h === null || h.tag !== 6 ? (h = Ws(v, d.mode, x), h.return = d, h) : (h = i(h, v), h.return = d, h);
  }
  function a(d, h, v, x) {
    var E = v.type;
    return E === Rn ? f(d, h, v.props.children, x, v.key) : h !== null && (h.elementType === E || typeof E == "object" && E !== null && E.$$typeof === Rt && nu(E) === h.type) ? (x = i(h, v.props), x.ref = wr(d, h, v), x.return = d, x) : (x = co(v.type, v.key, v.props, null, d.mode, x), x.ref = wr(d, h, v), x.return = d, x);
  }
  function c(d, h, v, x) {
    return h === null || h.tag !== 4 || h.stateNode.containerInfo !== v.containerInfo || h.stateNode.implementation !== v.implementation ? (h = Bs(v, d.mode, x), h.return = d, h) : (h = i(h, v.children || []), h.return = d, h);
  }
  function f(d, h, v, x, E) {
    return h === null || h.tag !== 7 ? (h = gn(v, d.mode, x, E), h.return = d, h) : (h = i(h, v), h.return = d, h);
  }
  function p(d, h, v) {
    if (typeof h == "string" && h !== "" || typeof h == "number") return h = Ws("" + h, d.mode, v), h.return = d, h;
    if (typeof h == "object" && h !== null) {
      switch (h.$$typeof) {
        case zi:
          return v = co(h.type, h.key, h.props, null, d.mode, v), v.ref = wr(d, null, h), v.return = d, v;
        case $n:
          return h = Bs(h, d.mode, v), h.return = d, h;
        case Rt:
          var x = h._init;
          return p(d, x(h._payload), v);
      }
      if (Pr(h) || gr(h)) return h = gn(h, d.mode, v, null), h.return = d, h;
      Ai(d, h);
    }
    return null;
  }
  function m(d, h, v, x) {
    var E = h !== null ? h.key : null;
    if (typeof v == "string" && v !== "" || typeof v == "number") return E !== null ? null : l(d, h, "" + v, x);
    if (typeof v == "object" && v !== null) {
      switch (v.$$typeof) {
        case zi:
          return v.key === E ? a(d, h, v, x) : null;
        case $n:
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
      Ai(d, v);
    }
    return null;
  }
  function y(d, h, v, x, E) {
    if (typeof x == "string" && x !== "" || typeof x == "number") return d = d.get(v) || null, l(h, d, "" + x, E);
    if (typeof x == "object" && x !== null) {
      switch (x.$$typeof) {
        case zi:
          return d = d.get(x.key === null ? v : x.key) || null, a(h, d, x, E);
        case $n:
          return d = d.get(x.key === null ? v : x.key) || null, c(h, d, x, E);
        case Rt:
          var b = x._init;
          return y(d, h, v, b(x._payload), E);
      }
      if (Pr(x) || gr(x)) return d = d.get(v) || null, f(h, d, x, E, null);
      Ai(h, x);
    }
    return null;
  }
  function C(d, h, v, x) {
    for (var E = null, b = null, z = h, N = h = 0, M = null; z !== null && N < v.length; N++) {
      z.index > N ? (M = z, z = null) : M = z.sibling;
      var T = m(d, z, v[N], x);
      if (T === null) {
        z === null && (z = M);
        break;
      }
      e && z && T.alternate === null && t(d, z), h = o(T, h, N), b === null ? E = T : b.sibling = T, b = T, z = M;
    }
    if (N === v.length) return n(d, z), re && un(d, N), E;
    if (z === null) {
      for (; N < v.length; N++) z = p(d, v[N], x), z !== null && (h = o(z, h, N), b === null ? E = z : b.sibling = z, b = z);
      return re && un(d, N), E;
    }
    for (z = r(d, z); N < v.length; N++) M = y(z, d, N, v[N], x), M !== null && (e && M.alternate !== null && z.delete(M.key === null ? N : M.key), h = o(M, h, N), b === null ? E = M : b.sibling = M, b = M);
    return e && z.forEach(function(A) {
      return t(d, A);
    }), re && un(d, N), E;
  }
  function k(d, h, v, x) {
    var E = gr(v);
    if (typeof E != "function") throw Error(_(150));
    if (v = E.call(v), v == null) throw Error(_(151));
    for (var b = E = null, z = h, N = h = 0, M = null, T = v.next(); z !== null && !T.done; N++, T = v.next()) {
      z.index > N ? (M = z, z = null) : M = z.sibling;
      var A = m(d, z, T.value, x);
      if (A === null) {
        z === null && (z = M);
        break;
      }
      e && z && A.alternate === null && t(d, z), h = o(A, h, N), b === null ? E = A : b.sibling = A, b = A, z = M;
    }
    if (T.done) return n(
      d,
      z
    ), re && un(d, N), E;
    if (z === null) {
      for (; !T.done; N++, T = v.next()) T = p(d, T.value, x), T !== null && (h = o(T, h, N), b === null ? E = T : b.sibling = T, b = T);
      return re && un(d, N), E;
    }
    for (z = r(d, z); !T.done; N++, T = v.next()) T = y(z, d, N, T.value, x), T !== null && (e && T.alternate !== null && z.delete(T.key === null ? N : T.key), h = o(T, h, N), b === null ? E = T : b.sibling = T, b = T);
    return e && z.forEach(function(V) {
      return t(d, V);
    }), re && un(d, N), E;
  }
  function j(d, h, v, x) {
    if (typeof v == "object" && v !== null && v.type === Rn && v.key === null && (v = v.props.children), typeof v == "object" && v !== null) {
      switch (v.$$typeof) {
        case zi:
          e: {
            for (var E = v.key, b = h; b !== null; ) {
              if (b.key === E) {
                if (E = v.type, E === Rn) {
                  if (b.tag === 7) {
                    n(d, b.sibling), h = i(b, v.props.children), h.return = d, d = h;
                    break e;
                  }
                } else if (b.elementType === E || typeof E == "object" && E !== null && E.$$typeof === Rt && nu(E) === b.type) {
                  n(d, b.sibling), h = i(b, v.props), h.ref = wr(d, b, v), h.return = d, d = h;
                  break e;
                }
                n(d, b);
                break;
              } else t(d, b);
              b = b.sibling;
            }
            v.type === Rn ? (h = gn(v.props.children, d.mode, x, v.key), h.return = d, d = h) : (x = co(v.type, v.key, v.props, null, d.mode, x), x.ref = wr(d, h, v), x.return = d, d = x);
          }
          return s(d);
        case $n:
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
            h = Bs(v, d.mode, x), h.return = d, d = h;
          }
          return s(d);
        case Rt:
          return b = v._init, j(d, h, b(v._payload), x);
      }
      if (Pr(v)) return C(d, h, v, x);
      if (gr(v)) return k(d, h, v, x);
      Ai(d, v);
    }
    return typeof v == "string" && v !== "" || typeof v == "number" ? (v = "" + v, h !== null && h.tag === 6 ? (n(d, h.sibling), h = i(h, v), h.return = d, d = h) : (n(d, h), h = Ws(v, d.mode, x), h.return = d, d = h), s(d)) : n(d, h);
  }
  return j;
}
var or = Kf(!0), Qf = Kf(!1), jo = Jt(null), No = null, Bn = null, ja = null;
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
function Xn(e, t) {
  No = e, ja = Bn = null, e = e.dependencies, e !== null && e.firstContext !== null && (e.lanes & t && (Pe = !0), e.firstContext = null);
}
function Ze(e) {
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
function Yf(e, t, n, r) {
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
function qf(e, t) {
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
          var C = e, k = l;
          switch (m = t, y = n, k.tag) {
            case 1:
              if (C = k.payload, typeof C == "function") {
                p = C.call(y, p, m);
                break e;
              }
              p = C;
              break e;
            case 3:
              C.flags = C.flags & -65537 | 128;
            case 0:
              if (C = k.payload, m = typeof C == "function" ? C.call(y, p, m) : C, m == null) break e;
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
    bn |= s, e.lanes = s, e.memoizedState = p;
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
function Gf(e) {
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
var io = Tt.ReactCurrentDispatcher, Is = Tt.ReactCurrentBatchConfig, xn = 0, se = null, pe = null, me = null, Lo = !1, Br = !1, li = 0, Og = 0;
function we() {
  throw Error(_(321));
}
function _a(e, t) {
  if (t === null) return !1;
  for (var n = 0; n < t.length && n < e.length; n++) if (!st(e[n], t[n])) return !1;
  return !0;
}
function Ia(e, t, n, r, i, o) {
  if (xn = o, se = t, t.memoizedState = null, t.updateQueue = null, t.lanes = 0, io.current = e === null || e.memoizedState === null ? Hg : Ug, e = n(r, i), Br) {
    o = 0;
    do {
      if (Br = !1, li = 0, 25 <= o) throw Error(_(301));
      o += 1, me = pe = null, t.updateQueue = null, io.current = Vg, e = n(r, i);
    } while (Br);
  }
  if (io.current = Po, t = pe !== null && pe.next !== null, xn = 0, me = pe = se = null, Lo = !1, t) throw Error(_(300));
  return e;
}
function Aa() {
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
    if (e === null) throw Error(_(310));
    pe = e, e = { memoizedState: pe.memoizedState, baseState: pe.baseState, baseQueue: pe.baseQueue, queue: pe.queue, next: null }, me === null ? se.memoizedState = me = e : me = me.next = e;
  }
  return me;
}
function ai(e, t) {
  return typeof t == "function" ? t(e) : t;
}
function As(e) {
  var t = Xe(), n = t.queue;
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
    var l = s = null, a = null, c = o;
    do {
      var f = c.lane;
      if ((xn & f) === f) a !== null && (a = a.next = { lane: 0, action: c.action, hasEagerState: c.hasEagerState, eagerState: c.eagerState, next: null }), r = c.hasEagerState ? c.eagerState : e(r, c.action);
      else {
        var p = {
          lane: f,
          action: c.action,
          hasEagerState: c.hasEagerState,
          eagerState: c.eagerState,
          next: null
        };
        a === null ? (l = a = p, s = r) : a = a.next = p, se.lanes |= f, bn |= f;
      }
      c = c.next;
    } while (c !== null && c !== o);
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
function Ds(e) {
  var t = Xe(), n = t.queue;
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
function Zf() {
}
function Xf(e, t) {
  var n = se, r = Xe(), i = t(), o = !st(r.memoizedState, i);
  if (o && (r.memoizedState = i, Pe = !0), r = r.queue, Da(tp.bind(null, n, r, e), [e]), r.getSnapshot !== t || o || me !== null && me.memoizedState.tag & 1) {
    if (n.flags |= 2048, ci(9, ep.bind(null, n, r, i, t), void 0, null), ge === null) throw Error(_(349));
    xn & 30 || Jf(n, t, i);
  }
  return i;
}
function Jf(e, t, n) {
  e.flags |= 16384, e = { getSnapshot: t, value: n }, t = se.updateQueue, t === null ? (t = { lastEffect: null, stores: null }, se.updateQueue = t, t.stores = [e]) : (n = t.stores, n === null ? t.stores = [e] : n.push(e));
}
function ep(e, t, n, r) {
  t.value = n, t.getSnapshot = r, np(t) && rp(e);
}
function tp(e, t, n) {
  return n(function() {
    np(t) && rp(e);
  });
}
function np(e) {
  var t = e.getSnapshot;
  e = e.value;
  try {
    var n = t();
    return !st(e, n);
  } catch {
    return !0;
  }
}
function rp(e) {
  var t = Nt(e, 1);
  t !== null && ot(t, e, 1, -1);
}
function ou(e) {
  var t = pt();
  return typeof e == "function" && (e = e()), t.memoizedState = t.baseState = e, e = { pending: null, interleaved: null, lanes: 0, dispatch: null, lastRenderedReducer: ai, lastRenderedState: e }, t.queue = e, e = e.dispatch = Bg.bind(null, se, e), [t.memoizedState, e];
}
function ci(e, t, n, r) {
  return e = { tag: e, create: t, destroy: n, deps: r, next: null }, t = se.updateQueue, t === null ? (t = { lastEffect: null, stores: null }, se.updateQueue = t, t.lastEffect = e.next = e) : (n = t.lastEffect, n === null ? t.lastEffect = e.next = e : (r = n.next, n.next = e, e.next = r, t.lastEffect = e)), e;
}
function ip() {
  return Xe().memoizedState;
}
function oo(e, t, n, r) {
  var i = pt();
  se.flags |= e, i.memoizedState = ci(1 | t, n, void 0, r === void 0 ? null : r);
}
function Xo(e, t, n, r) {
  var i = Xe();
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
function Da(e, t) {
  return Xo(2048, 8, e, t);
}
function op(e, t) {
  return Xo(4, 2, e, t);
}
function sp(e, t) {
  return Xo(4, 4, e, t);
}
function lp(e, t) {
  if (typeof t == "function") return e = e(), t(e), function() {
    t(null);
  };
  if (t != null) return e = e(), t.current = e, function() {
    t.current = null;
  };
}
function ap(e, t, n) {
  return n = n != null ? n.concat([e]) : null, Xo(4, 4, lp.bind(null, t, e), n);
}
function Oa() {
}
function cp(e, t) {
  var n = Xe();
  t = t === void 0 ? null : t;
  var r = n.memoizedState;
  return r !== null && t !== null && _a(t, r[1]) ? r[0] : (n.memoizedState = [e, t], e);
}
function up(e, t) {
  var n = Xe();
  t = t === void 0 ? null : t;
  var r = n.memoizedState;
  return r !== null && t !== null && _a(t, r[1]) ? r[0] : (e = e(), n.memoizedState = [e, t], e);
}
function dp(e, t, n) {
  return xn & 21 ? (st(n, t) || (n = gf(), se.lanes |= n, bn |= n, e.baseState = !0), t) : (e.baseState && (e.baseState = !1, Pe = !0), e.memoizedState = n);
}
function Fg(e, t) {
  var n = X;
  X = n !== 0 && 4 > n ? n : 4, e(!0);
  var r = Is.transition;
  Is.transition = {};
  try {
    e(!1), t();
  } finally {
    X = n, Is.transition = r;
  }
}
function fp() {
  return Xe().memoizedState;
}
function Wg(e, t, n) {
  var r = Kt(e);
  if (n = { lane: r, action: n, hasEagerState: !1, eagerState: null, next: null }, pp(e)) hp(t, n);
  else if (n = Yf(e, t, n, r), n !== null) {
    var i = ze();
    ot(n, e, r, i), mp(n, t, r);
  }
}
function Bg(e, t, n) {
  var r = Kt(e), i = { lane: r, action: n, hasEagerState: !1, eagerState: null, next: null };
  if (pp(e)) hp(t, i);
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
    n = Yf(e, t, i, r), n !== null && (i = ze(), ot(n, e, r, i), mp(n, t, r));
  }
}
function pp(e) {
  var t = e.alternate;
  return e === se || t !== null && t === se;
}
function hp(e, t) {
  Br = Lo = !0;
  var n = e.pending;
  n === null ? t.next = t : (t.next = n.next, n.next = t), e.pending = t;
}
function mp(e, t, n) {
  if (n & 4194240) {
    var r = t.lanes;
    r &= e.pendingLanes, n |= r, t.lanes = n, ga(e, n);
  }
}
var Po = { readContext: Ze, useCallback: we, useContext: we, useEffect: we, useImperativeHandle: we, useInsertionEffect: we, useLayoutEffect: we, useMemo: we, useReducer: we, useRef: we, useState: we, useDebugValue: we, useDeferredValue: we, useTransition: we, useMutableSource: we, useSyncExternalStore: we, useId: we, unstable_isNewReconciler: !1 }, Hg = { readContext: Ze, useCallback: function(e, t) {
  return pt().memoizedState = [e, t === void 0 ? null : t], e;
}, useContext: Ze, useEffect: su, useImperativeHandle: function(e, t, n) {
  return n = n != null ? n.concat([e]) : null, oo(
    4194308,
    4,
    lp.bind(null, t, e),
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
  return t = n !== void 0 ? n(t) : t, r.memoizedState = r.baseState = t, e = { pending: null, interleaved: null, lanes: 0, dispatch: null, lastRenderedReducer: e, lastRenderedState: t }, r.queue = e, e = e.dispatch = Wg.bind(null, se, e), [r.memoizedState, e];
}, useRef: function(e) {
  var t = pt();
  return e = { current: e }, t.memoizedState = e;
}, useState: ou, useDebugValue: Oa, useDeferredValue: function(e) {
  return pt().memoizedState = e;
}, useTransition: function() {
  var e = ou(!1), t = e[0];
  return e = Fg.bind(null, e[1]), pt().memoizedState = e, [t, e];
}, useMutableSource: function() {
}, useSyncExternalStore: function(e, t, n) {
  var r = se, i = pt();
  if (re) {
    if (n === void 0) throw Error(_(407));
    n = n();
  } else {
    if (n = t(), ge === null) throw Error(_(349));
    xn & 30 || Jf(r, t, n);
  }
  i.memoizedState = n;
  var o = { value: n, getSnapshot: t };
  return i.queue = o, su(tp.bind(
    null,
    r,
    o,
    e
  ), [e]), r.flags |= 2048, ci(9, ep.bind(null, r, o, n, t), void 0, null), n;
}, useId: function() {
  var e = pt(), t = ge.identifierPrefix;
  if (re) {
    var n = Ct, r = St;
    n = (r & ~(1 << 32 - it(r) - 1)).toString(32) + n, t = ":" + t + "R" + n, n = li++, 0 < n && (t += "H" + n.toString(32)), t += ":";
  } else n = Og++, t = ":" + t + "r" + n.toString(32) + ":";
  return e.memoizedState = t;
}, unstable_isNewReconciler: !1 }, Ug = {
  readContext: Ze,
  useCallback: cp,
  useContext: Ze,
  useEffect: Da,
  useImperativeHandle: ap,
  useInsertionEffect: op,
  useLayoutEffect: sp,
  useMemo: up,
  useReducer: As,
  useRef: ip,
  useState: function() {
    return As(ai);
  },
  useDebugValue: Oa,
  useDeferredValue: function(e) {
    var t = Xe();
    return dp(t, pe.memoizedState, e);
  },
  useTransition: function() {
    var e = As(ai)[0], t = Xe().memoizedState;
    return [e, t];
  },
  useMutableSource: Zf,
  useSyncExternalStore: Xf,
  useId: fp,
  unstable_isNewReconciler: !1
}, Vg = { readContext: Ze, useCallback: cp, useContext: Ze, useEffect: Da, useImperativeHandle: ap, useInsertionEffect: op, useLayoutEffect: sp, useMemo: up, useReducer: Ds, useRef: ip, useState: function() {
  return Ds(ai);
}, useDebugValue: Oa, useDeferredValue: function(e) {
  var t = Xe();
  return pe === null ? t.memoizedState = e : dp(t, pe.memoizedState, e);
}, useTransition: function() {
  var e = Ds(ai)[0], t = Xe().memoizedState;
  return [e, t];
}, useMutableSource: Zf, useSyncExternalStore: Xf, useId: fp, unstable_isNewReconciler: !1 };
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
function gp(e, t, n) {
  var r = !1, i = Gt, o = t.contextType;
  return typeof o == "object" && o !== null ? o = Ze(o) : (i = Re(t) ? vn : Ce.current, r = t.contextTypes, o = (r = r != null) ? rr(e, i) : Gt), t = new t(n, o), e.memoizedState = t.state !== null && t.state !== void 0 ? t.state : null, t.updater = Jo, e.stateNode = t, t._reactInternals = e, r && (e = e.stateNode, e.__reactInternalMemoizedUnmaskedChildContext = i, e.__reactInternalMemoizedMaskedChildContext = o), t;
}
function au(e, t, n, r) {
  e = t.state, typeof t.componentWillReceiveProps == "function" && t.componentWillReceiveProps(n, r), typeof t.UNSAFE_componentWillReceiveProps == "function" && t.UNSAFE_componentWillReceiveProps(n, r), t.state !== e && Jo.enqueueReplaceState(t, t.state, null);
}
function Il(e, t, n, r) {
  var i = e.stateNode;
  i.props = n, i.state = e.memoizedState, i.refs = {}, La(e);
  var o = t.contextType;
  typeof o == "object" && o !== null ? i.context = Ze(o) : (o = Re(t) ? vn : Ce.current, i.context = rr(e, o)), i.state = e.memoizedState, o = t.getDerivedStateFromProps, typeof o == "function" && (_l(e, t, o, n), i.state = e.memoizedState), typeof t.getDerivedStateFromProps == "function" || typeof i.getSnapshotBeforeUpdate == "function" || typeof i.UNSAFE_componentWillMount != "function" && typeof i.componentWillMount != "function" || (t = i.state, typeof i.componentWillMount == "function" && i.componentWillMount(), typeof i.UNSAFE_componentWillMount == "function" && i.UNSAFE_componentWillMount(), t !== i.state && Jo.enqueueReplaceState(i, i.state, null), Mo(e, n, i, r), i.state = e.memoizedState), typeof i.componentDidMount == "function" && (e.flags |= 4194308);
}
function lr(e, t) {
  try {
    var n = "", r = t;
    do
      n += xm(r), r = r.return;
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
function Al(e, t) {
  try {
    console.error(t.value);
  } catch (n) {
    setTimeout(function() {
      throw n;
    });
  }
}
var Kg = typeof WeakMap == "function" ? WeakMap : Map;
function vp(e, t, n) {
  n = Et(-1, n), n.tag = 3, n.payload = { element: null };
  var r = t.value;
  return n.callback = function() {
    Ro || (Ro = !0, Ql = r), Al(e, t);
  }, n;
}
function yp(e, t, n) {
  n = Et(-1, n), n.tag = 3;
  var r = e.type.getDerivedStateFromError;
  if (typeof r == "function") {
    var i = t.value;
    n.payload = function() {
      return r(i);
    }, n.callback = function() {
      Al(e, t);
    };
  }
  var o = e.stateNode;
  return o !== null && typeof o.componentDidCatch == "function" && (n.callback = function() {
    Al(e, t), typeof r != "function" && (Vt === null ? Vt = /* @__PURE__ */ new Set([this]) : Vt.add(this));
    var s = t.stack;
    this.componentDidCatch(t.value, { componentStack: s !== null ? s : "" });
  }), n;
}
function cu(e, t, n) {
  var r = e.pingCache;
  if (r === null) {
    r = e.pingCache = new Kg();
    var i = /* @__PURE__ */ new Set();
    r.set(t, i);
  } else i = r.get(t), i === void 0 && (i = /* @__PURE__ */ new Set(), r.set(t, i));
  i.has(n) || (i.add(n), e = sv.bind(null, e, t, n), t.then(e, e));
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
var Qg = Tt.ReactCurrentOwner, Pe = !1;
function Ee(e, t, n, r) {
  t.child = e === null ? Qf(t, null, n, r) : or(t, e.child, n, r);
}
function fu(e, t, n, r, i) {
  n = n.render;
  var o = t.ref;
  return Xn(t, i), r = Ia(e, t, n, r, o, i), n = Aa(), e !== null && !Pe ? (t.updateQueue = e.updateQueue, t.flags &= -2053, e.lanes &= ~i, Mt(e, t, i)) : (re && n && Ca(t), t.flags |= 1, Ee(e, t, r, i), t.child);
}
function pu(e, t, n, r, i) {
  if (e === null) {
    var o = n.type;
    return typeof o == "function" && !Qa(o) && o.defaultProps === void 0 && n.compare === null && n.defaultProps === void 0 ? (t.tag = 15, t.type = o, xp(e, t, o, r, i)) : (e = co(n.type, null, r, t, t.mode, i), e.ref = t.ref, e.return = t, t.child = e);
  }
  if (o = e.child, !(e.lanes & i)) {
    var s = o.memoizedProps;
    if (n = n.compare, n = n !== null ? n : ti, n(s, r) && e.ref === t.ref) return Mt(e, t, i);
  }
  return t.flags |= 1, e = Qt(o, r), e.ref = t.ref, e.return = t, t.child = e;
}
function xp(e, t, n, r, i) {
  if (e !== null) {
    var o = e.memoizedProps;
    if (ti(o, r) && e.ref === t.ref) if (Pe = !1, t.pendingProps = r = o, (e.lanes & i) !== 0) e.flags & 131072 && (Pe = !0);
    else return t.lanes = e.lanes, Mt(e, t, i);
  }
  return Dl(e, t, n, r, i);
}
function bp(e, t, n) {
  var r = t.pendingProps, i = r.children, o = e !== null ? e.memoizedState : null;
  if (r.mode === "hidden") if (!(t.mode & 1)) t.memoizedState = { baseLanes: 0, cachePool: null, transitions: null }, J(Un, Oe), Oe |= n;
  else {
    if (!(n & 1073741824)) return e = o !== null ? o.baseLanes | n : n, t.lanes = t.childLanes = 1073741824, t.memoizedState = { baseLanes: e, cachePool: null, transitions: null }, t.updateQueue = null, J(Un, Oe), Oe |= e, null;
    t.memoizedState = { baseLanes: 0, cachePool: null, transitions: null }, r = o !== null ? o.baseLanes : n, J(Un, Oe), Oe |= r;
  }
  else o !== null ? (r = o.baseLanes | n, t.memoizedState = null) : r = n, J(Un, Oe), Oe |= r;
  return Ee(e, t, i, n), t.child;
}
function wp(e, t) {
  var n = t.ref;
  (e === null && n !== null || e !== null && e.ref !== n) && (t.flags |= 512, t.flags |= 2097152);
}
function Dl(e, t, n, r, i) {
  var o = Re(n) ? vn : Ce.current;
  return o = rr(t, o), Xn(t, i), n = Ia(e, t, n, r, o, i), r = Aa(), e !== null && !Pe ? (t.updateQueue = e.updateQueue, t.flags &= -2053, e.lanes &= ~i, Mt(e, t, i)) : (re && r && Ca(t), t.flags |= 1, Ee(e, t, n, i), t.child);
}
function hu(e, t, n, r, i) {
  if (Re(n)) {
    var o = !0;
    Co(t);
  } else o = !1;
  if (Xn(t, i), t.stateNode === null) so(e, t), gp(t, n, r), Il(t, n, r, i), r = !0;
  else if (e === null) {
    var s = t.stateNode, l = t.memoizedProps;
    s.props = l;
    var a = s.context, c = n.contextType;
    typeof c == "object" && c !== null ? c = Ze(c) : (c = Re(n) ? vn : Ce.current, c = rr(t, c));
    var f = n.getDerivedStateFromProps, p = typeof f == "function" || typeof s.getSnapshotBeforeUpdate == "function";
    p || typeof s.UNSAFE_componentWillReceiveProps != "function" && typeof s.componentWillReceiveProps != "function" || (l !== r || a !== c) && au(t, s, r, c), _t = !1;
    var m = t.memoizedState;
    s.state = m, Mo(t, r, s, i), a = t.memoizedState, l !== r || m !== a || $e.current || _t ? (typeof f == "function" && (_l(t, n, f, r), a = t.memoizedState), (l = _t || lu(t, n, l, r, m, a, c)) ? (p || typeof s.UNSAFE_componentWillMount != "function" && typeof s.componentWillMount != "function" || (typeof s.componentWillMount == "function" && s.componentWillMount(), typeof s.UNSAFE_componentWillMount == "function" && s.UNSAFE_componentWillMount()), typeof s.componentDidMount == "function" && (t.flags |= 4194308)) : (typeof s.componentDidMount == "function" && (t.flags |= 4194308), t.memoizedProps = r, t.memoizedState = a), s.props = r, s.state = a, s.context = c, r = l) : (typeof s.componentDidMount == "function" && (t.flags |= 4194308), r = !1);
  } else {
    s = t.stateNode, qf(e, t), l = t.memoizedProps, c = t.type === t.elementType ? l : tt(t.type, l), s.props = c, p = t.pendingProps, m = s.context, a = n.contextType, typeof a == "object" && a !== null ? a = Ze(a) : (a = Re(n) ? vn : Ce.current, a = rr(t, a));
    var y = n.getDerivedStateFromProps;
    (f = typeof y == "function" || typeof s.getSnapshotBeforeUpdate == "function") || typeof s.UNSAFE_componentWillReceiveProps != "function" && typeof s.componentWillReceiveProps != "function" || (l !== p || m !== a) && au(t, s, r, a), _t = !1, m = t.memoizedState, s.state = m, Mo(t, r, s, i);
    var C = t.memoizedState;
    l !== p || m !== C || $e.current || _t ? (typeof y == "function" && (_l(t, n, y, r), C = t.memoizedState), (c = _t || lu(t, n, c, r, m, C, a) || !1) ? (f || typeof s.UNSAFE_componentWillUpdate != "function" && typeof s.componentWillUpdate != "function" || (typeof s.componentWillUpdate == "function" && s.componentWillUpdate(r, C, a), typeof s.UNSAFE_componentWillUpdate == "function" && s.UNSAFE_componentWillUpdate(r, C, a)), typeof s.componentDidUpdate == "function" && (t.flags |= 4), typeof s.getSnapshotBeforeUpdate == "function" && (t.flags |= 1024)) : (typeof s.componentDidUpdate != "function" || l === e.memoizedProps && m === e.memoizedState || (t.flags |= 4), typeof s.getSnapshotBeforeUpdate != "function" || l === e.memoizedProps && m === e.memoizedState || (t.flags |= 1024), t.memoizedProps = r, t.memoizedState = C), s.props = r, s.state = C, s.context = a, r = c) : (typeof s.componentDidUpdate != "function" || l === e.memoizedProps && m === e.memoizedState || (t.flags |= 4), typeof s.getSnapshotBeforeUpdate != "function" || l === e.memoizedProps && m === e.memoizedState || (t.flags |= 1024), r = !1);
  }
  return Ol(e, t, n, r, o, i);
}
function Ol(e, t, n, r, i, o) {
  wp(e, t);
  var s = (t.flags & 128) !== 0;
  if (!r && !s) return i && Jc(t, n, !1), Mt(e, t, o);
  r = t.stateNode, Qg.current = t;
  var l = s && typeof n.getDerivedStateFromError != "function" ? null : r.render();
  return t.flags |= 1, e !== null && s ? (t.child = or(t, e.child, null, o), t.child = or(t, null, l, o)) : Ee(e, t, l, o), t.memoizedState = r.state, i && Jc(t, n, !0), t.child;
}
function kp(e) {
  var t = e.stateNode;
  t.pendingContext ? Xc(e, t.pendingContext, t.pendingContext !== t.context) : t.context && Xc(e, t.context, !1), Pa(e, t.containerInfo);
}
function mu(e, t, n, r, i) {
  return ir(), za(i), t.flags |= 256, Ee(e, t, n, r), t.child;
}
var Fl = { dehydrated: null, treeContext: null, retryLane: 0 };
function Wl(e) {
  return { baseLanes: e, cachePool: null, transitions: null };
}
function Sp(e, t, n) {
  var r = t.pendingProps, i = oe.current, o = !1, s = (t.flags & 128) !== 0, l;
  if ((l = s) || (l = e !== null && e.memoizedState === null ? !1 : (i & 2) !== 0), l ? (o = !0, t.flags &= -129) : (e === null || e.memoizedState !== null) && (i |= 1), J(oe, i & 1), e === null)
    return $l(t), e = t.memoizedState, e !== null && (e = e.dehydrated, e !== null) ? (t.mode & 1 ? e.data === "$!" ? t.lanes = 8 : t.lanes = 1073741824 : t.lanes = 1, null) : (s = r.children, e = r.fallback, o ? (r = t.mode, o = t.child, s = { mode: "hidden", children: s }, !(r & 1) && o !== null ? (o.childLanes = 0, o.pendingProps = s) : o = ns(s, r, 0, null), e = gn(e, r, n, null), o.return = t, e.return = t, o.sibling = e, t.child = o, t.child.memoizedState = Wl(n), t.memoizedState = Fl, e) : Fa(t, s));
  if (i = e.memoizedState, i !== null && (l = i.dehydrated, l !== null)) return Yg(e, t, s, r, l, i, n);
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
function Di(e, t, n, r) {
  return r !== null && za(r), or(t, e.child, null, n), e = Fa(t, t.pendingProps.children), e.flags |= 2, t.memoizedState = null, e;
}
function Yg(e, t, n, r, i, o, s) {
  if (n)
    return t.flags & 256 ? (t.flags &= -257, r = Os(Error(_(422))), Di(e, t, s, r)) : t.memoizedState !== null ? (t.child = e.child, t.flags |= 128, null) : (o = r.fallback, i = t.mode, r = ns({ mode: "visible", children: r.children }, i, 0, null), o = gn(o, i, s, null), o.flags |= 2, r.return = t, o.return = t, r.sibling = o, t.child = r, t.mode & 1 && or(t, e.child, null, s), t.child.memoizedState = Wl(s), t.memoizedState = Fl, o);
  if (!(t.mode & 1)) return Di(e, t, s, null);
  if (i.data === "$!") {
    if (r = i.nextSibling && i.nextSibling.dataset, r) var l = r.dgst;
    return r = l, o = Error(_(419)), r = Os(o, r, void 0), Di(e, t, s, r);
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
    return Ka(), r = Os(Error(_(421))), Di(e, t, s, r);
  }
  return i.data === "$?" ? (t.flags |= 128, t.child = e.child, t = lv.bind(null, e), i._reactRetry = t, null) : (e = o.treeContext, We = Ht(i.nextSibling), Be = t, re = !0, rt = null, e !== null && (Qe[Ye++] = St, Qe[Ye++] = Ct, Qe[Ye++] = yn, St = e.id, Ct = e.overflow, yn = t), t = Fa(t, r.children), t.flags |= 4096, t);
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
function Cp(e, t, n) {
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
function qg(e, t, n) {
  switch (t.tag) {
    case 3:
      kp(t), ir();
      break;
    case 5:
      Gf(t);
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
        return r.dehydrated !== null ? (J(oe, oe.current & 1), t.flags |= 128, null) : n & t.child.childLanes ? Sp(e, t, n) : (J(oe, oe.current & 1), e = Mt(e, t, n), e !== null ? e.sibling : null);
      J(oe, oe.current & 1);
      break;
    case 19:
      if (r = (n & t.childLanes) !== 0, e.flags & 128) {
        if (r) return Cp(e, t, n);
        t.flags |= 128;
      }
      if (i = t.memoizedState, i !== null && (i.rendering = null, i.tail = null, i.lastEffect = null), J(oe, oe.current), r) break;
      return null;
    case 22:
    case 23:
      return t.lanes = 0, bp(e, t, n);
  }
  return Mt(e, t, n);
}
var Ep, Bl, zp, jp;
Ep = function(e, t) {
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
zp = function(e, t, n, r) {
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
jp = function(e, t, n, r) {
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
function Gg(e, t, n) {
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
      return r = t.stateNode, sr(), te($e), te(Ce), Ra(), r.pendingContext && (r.context = r.pendingContext, r.pendingContext = null), (e === null || e.child === null) && (Ii(t) ? t.flags |= 4 : e === null || e.memoizedState.isDehydrated && !(t.flags & 256) || (t.flags |= 1024, rt !== null && (Gl(rt), rt = null))), Bl(e, t), ke(t), null;
    case 5:
      $a(t);
      var i = hn(si.current);
      if (n = t.type, e !== null && t.stateNode != null) zp(e, t, n, r, i), e.ref !== t.ref && (t.flags |= 512, t.flags |= 2097152);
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
          s = i.nodeType === 9 ? i : i.ownerDocument, e === "http://www.w3.org/1999/xhtml" && (e = ef(n)), e === "http://www.w3.org/1999/xhtml" ? n === "script" ? (e = s.createElement("div"), e.innerHTML = "<script><\/script>", e = e.removeChild(e.firstChild)) : typeof r.is == "string" ? e = s.createElement(n, { is: r.is }) : (e = s.createElement(n), n === "select" && (s = e, r.multiple ? s.multiple = !0 : r.size && (s.size = r.size))) : e = s.createElementNS(e, n), e[ht] = t, e[ii] = r, Ep(e, t, !1, !1), t.stateNode = e;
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
              o === "style" ? rf(e, a) : o === "dangerouslySetInnerHTML" ? (a = a ? a.__html : void 0, a != null && tf(e, a)) : o === "children" ? typeof a == "string" ? (n !== "textarea" || a !== "") && qr(e, a) : typeof a == "number" && qr(e, "" + a) : o !== "suppressContentEditableWarning" && o !== "suppressHydrationWarning" && o !== "autoFocus" && (Yr.hasOwnProperty(o) ? a != null && o === "onScroll" && ee("scroll", e) : a != null && ua(e, o, a, s));
            }
            switch (n) {
              case "input":
                ji(e), zc(e, r, !1);
                break;
              case "textarea":
                ji(e), Nc(e);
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
      if (e && t.stateNode != null) jp(e, t, e.memoizedProps, r);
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
        if (re && We !== null && t.mode & 1 && !(t.flags & 128)) Vf(), ir(), t.flags |= 98560, o = !1;
        else if (o = Ii(t), r !== null && r.dehydrated !== null) {
          if (e === null) {
            if (!o) throw Error(_(318));
            if (o = t.memoizedState, o = o !== null ? o.dehydrated : null, !o) throw Error(_(317));
            o[ht] = t;
          } else ir(), !(t.flags & 128) && (t.memoizedState = null), t.flags |= 4;
          ke(t), o = !1;
        } else rt !== null && (Gl(rt), rt = null), o = !0;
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
function Zg(e, t) {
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
var Oi = !1, Se = !1, Xg = typeof WeakSet == "function" ? WeakSet : Set, B = null;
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
function Jg(e, t) {
  if (zl = xo, e = Pf(), Sa(e)) {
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
  for (jl = { focusedElem: e, selectionRange: n }, xo = !1, B = t; B !== null; ) if (t = B, e = t.child, (t.subtreeFlags & 1028) !== 0 && e !== null) e.return = t, B = e;
  else for (; B !== null; ) {
    t = B;
    try {
      var C = t.alternate;
      if (t.flags & 1024) switch (t.tag) {
        case 0:
        case 11:
        case 15:
          break;
        case 1:
          if (C !== null) {
            var k = C.memoizedProps, j = C.memoizedState, d = t.stateNode, h = d.getSnapshotBeforeUpdate(t.elementType === t.type ? k : tt(t.type, k), j);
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
          throw Error(_(163));
      }
    } catch (x) {
      ce(t, t.return, x);
    }
    if (e = t.sibling, e !== null) {
      e.return = t.return, B = e;
      break;
    }
    B = t.return;
  }
  return C = vu, vu = !1, C;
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
function Np(e) {
  var t = e.alternate;
  t !== null && (e.alternate = null, Np(t)), e.child = null, e.deletions = null, e.sibling = null, e.tag === 5 && (t = e.stateNode, t !== null && (delete t[ht], delete t[ii], delete t[Tl], delete t[_g], delete t[Ig])), e.stateNode = null, e.return = null, e.dependencies = null, e.memoizedProps = null, e.memoizedState = null, e.pendingProps = null, e.stateNode = null, e.updateQueue = null;
}
function Mp(e) {
  return e.tag === 5 || e.tag === 3 || e.tag === 4;
}
function yu(e) {
  e: for (; ; ) {
    for (; e.sibling === null; ) {
      if (e.return === null || Mp(e.return)) return null;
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
  for (n = n.child; n !== null; ) Tp(e, t, n), n = n.sibling;
}
function Tp(e, t, n) {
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
    n === null && (n = e.stateNode = new Xg()), t.forEach(function(r) {
      var i = av.bind(null, e, r);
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
      Tp(o, s, i), ye = null, nt = !1;
      var a = i.alternate;
      a !== null && (a.return = null), i.return = null;
    } catch (c) {
      ce(i, t, c);
    }
  }
  if (t.subtreeFlags & 12854) for (t = t.child; t !== null; ) Lp(t, e), t = t.sibling;
}
function Lp(e, t) {
  var n = e.alternate, r = e.flags;
  switch (e.tag) {
    case 0:
    case 11:
    case 14:
    case 15:
      if (et(t, e), ct(e), r & 4) {
        try {
          Hr(3, e, e.return), es(3, e);
        } catch (k) {
          ce(e, e.return, k);
        }
        try {
          Hr(5, e, e.return);
        } catch (k) {
          ce(e, e.return, k);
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
          qr(i, "");
        } catch (k) {
          ce(e, e.return, k);
        }
      }
      if (r & 4 && (i = e.stateNode, i != null)) {
        var o = e.memoizedProps, s = n !== null ? n.memoizedProps : o, l = e.type, a = e.updateQueue;
        if (e.updateQueue = null, a !== null) try {
          l === "input" && o.type === "radio" && o.name != null && Xd(i, o), gl(l, s);
          var c = gl(l, o);
          for (s = 0; s < a.length; s += 2) {
            var f = a[s], p = a[s + 1];
            f === "style" ? rf(i, p) : f === "dangerouslySetInnerHTML" ? tf(i, p) : f === "children" ? qr(i, p) : ua(i, f, p, c);
          }
          switch (l) {
            case "input":
              dl(i, o);
              break;
            case "textarea":
              Jd(i, o);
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
        } catch (k) {
          ce(e, e.return, k);
        }
      }
      break;
    case 6:
      if (et(t, e), ct(e), r & 4) {
        if (e.stateNode === null) throw Error(_(162));
        i = e.stateNode, o = e.memoizedProps;
        try {
          i.nodeValue = o;
        } catch (k) {
          ce(e, e.return, k);
        }
      }
      break;
    case 3:
      if (et(t, e), ct(e), r & 4 && n !== null && n.memoizedState.isDehydrated) try {
        Jr(t.containerInfo);
      } catch (k) {
        ce(e, e.return, k);
      }
      break;
    case 4:
      et(t, e), ct(e);
      break;
    case 13:
      et(t, e), ct(e), i = e.child, i.flags & 8192 && (o = i.memoizedState !== null, i.stateNode.isHidden = o, !o || i.alternate !== null && i.alternate.memoizedState !== null || (Ha = de())), r & 4 && xu(e);
      break;
    case 22:
      if (f = n !== null && n.memoizedState !== null, e.mode & 1 ? (Se = (c = Se) || f, et(t, e), Se = c) : et(t, e), ct(e), r & 8192) {
        if (c = e.memoizedState !== null, (e.stateNode.isHidden = c) && !f && e.mode & 1) for (B = e, f = e.child; f !== null; ) {
          for (p = B = f; B !== null; ) {
            switch (m = B, y = m.child, m.tag) {
              case 0:
              case 11:
              case 14:
              case 15:
                Hr(4, m, m.return);
                break;
              case 1:
                Hn(m, m.return);
                var C = m.stateNode;
                if (typeof C.componentWillUnmount == "function") {
                  r = m, n = m.return;
                  try {
                    t = r, C.props = t.memoizedProps, C.state = t.memoizedState, C.componentWillUnmount();
                  } catch (k) {
                    ce(r, n, k);
                  }
                }
                break;
              case 5:
                Hn(m, m.return);
                break;
              case 22:
                if (m.memoizedState !== null) {
                  wu(p);
                  continue;
                }
            }
            y !== null ? (y.return = m, B = y) : wu(p);
          }
          f = f.sibling;
        }
        e: for (f = null, p = e; ; ) {
          if (p.tag === 5) {
            if (f === null) {
              f = p;
              try {
                i = p.stateNode, c ? (o = i.style, typeof o.setProperty == "function" ? o.setProperty("display", "none", "important") : o.display = "none") : (l = p.stateNode, a = p.memoizedProps.style, s = a != null && a.hasOwnProperty("display") ? a.display : null, l.style.display = nf("display", s));
              } catch (k) {
                ce(e, e.return, k);
              }
            }
          } else if (p.tag === 6) {
            if (f === null) try {
              p.stateNode.nodeValue = c ? "" : p.memoizedProps;
            } catch (k) {
              ce(e, e.return, k);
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
          if (Mp(n)) {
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
          r.flags & 32 && (qr(i, ""), r.flags &= -33);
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
function ev(e, t, n) {
  B = e, Pp(e);
}
function Pp(e, t, n) {
  for (var r = (e.mode & 1) !== 0; B !== null; ) {
    var i = B, o = i.child;
    if (i.tag === 22 && r) {
      var s = i.memoizedState !== null || Oi;
      if (!s) {
        var l = i.alternate, a = l !== null && l.memoizedState !== null || Se;
        l = Oi;
        var c = Se;
        if (Oi = s, (Se = a) && !c) for (B = i; B !== null; ) s = B, a = s.child, s.tag === 22 && s.memoizedState !== null ? ku(i) : a !== null ? (a.return = s, B = a) : ku(i);
        for (; o !== null; ) B = o, Pp(o), o = o.sibling;
        B = i, Oi = l, Se = c;
      }
      bu(e);
    } else i.subtreeFlags & 8772 && o !== null ? (o.return = i, B = o) : bu(e);
  }
}
function bu(e) {
  for (; B !== null; ) {
    var t = B;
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
            throw Error(_(163));
        }
        Se || t.flags & 512 && Ul(t);
      } catch (m) {
        ce(t, t.return, m);
      }
    }
    if (t === e) {
      B = null;
      break;
    }
    if (n = t.sibling, n !== null) {
      n.return = t.return, B = n;
      break;
    }
    B = t.return;
  }
}
function wu(e) {
  for (; B !== null; ) {
    var t = B;
    if (t === e) {
      B = null;
      break;
    }
    var n = t.sibling;
    if (n !== null) {
      n.return = t.return, B = n;
      break;
    }
    B = t.return;
  }
}
function ku(e) {
  for (; B !== null; ) {
    var t = B;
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
      B = null;
      break;
    }
    var l = t.sibling;
    if (l !== null) {
      l.return = t.return, B = l;
      break;
    }
    B = t.return;
  }
}
var tv = Math.ceil, $o = Tt.ReactCurrentDispatcher, Wa = Tt.ReactCurrentOwner, Ge = Tt.ReactCurrentBatchConfig, G = 0, ge = null, fe = null, xe = 0, Oe = 0, Un = Jt(0), he = 0, ui = null, bn = 0, ts = 0, Ba = 0, Ur = null, Le = null, Ha = 0, ar = 1 / 0, wt = null, Ro = !1, Ql = null, Vt = null, Fi = !1, Ot = null, _o = 0, Vr = 0, Yl = null, lo = -1, ao = 0;
function ze() {
  return G & 6 ? de() : lo !== -1 ? lo : lo = de();
}
function Kt(e) {
  return e.mode & 1 ? G & 2 && xe !== 0 ? xe & -xe : Dg.transition !== null ? (ao === 0 && (ao = gf()), ao) : (e = X, e !== 0 || (e = window.event, e = e === void 0 ? 16 : Sf(e.type)), e) : 1;
}
function ot(e, t, n, r) {
  if (50 < Vr) throw Vr = 0, Yl = null, Error(_(185));
  mi(e, n, r), (!(G & 2) || e !== ge) && (e === ge && (!(G & 2) && (ts |= n), he === 4 && At(e, xe)), _e(e, r), n === 1 && G === 0 && !(t.mode & 1) && (ar = de() + 500, Zo && en()));
}
function _e(e, t) {
  var n = e.callbackNode;
  Dm(e, t);
  var r = yo(e, e === ge ? xe : 0);
  if (r === 0) n !== null && Lc(n), e.callbackNode = null, e.callbackPriority = 0;
  else if (t = r & -r, e.callbackPriority !== t) {
    if (n != null && Lc(n), t === 1) e.tag === 0 ? Ag(Su.bind(null, e)) : Bf(Su.bind(null, e)), $g(function() {
      !(G & 6) && en();
    }), n = null;
    else {
      switch (vf(r)) {
        case 1:
          n = ma;
          break;
        case 4:
          n = hf;
          break;
        case 16:
          n = vo;
          break;
        case 536870912:
          n = mf;
          break;
        default:
          n = vo;
      }
      n = Fp(n, $p.bind(null, e));
    }
    e.callbackPriority = t, e.callbackNode = n;
  }
}
function $p(e, t) {
  if (lo = -1, ao = 0, G & 6) throw Error(_(327));
  var n = e.callbackNode;
  if (Jn() && e.callbackNode !== n) return null;
  var r = yo(e, e === ge ? xe : 0);
  if (r === 0) return null;
  if (r & 30 || r & e.expiredLanes || t) t = Io(e, r);
  else {
    t = r;
    var i = G;
    G |= 2;
    var o = _p();
    (ge !== e || xe !== t) && (wt = null, ar = de() + 500, mn(e, t));
    do
      try {
        iv();
        break;
      } catch (l) {
        Rp(e, l);
      }
    while (!0);
    Na(), $o.current = o, G = i, fe !== null ? t = 0 : (ge = null, xe = 0, t = he);
  }
  if (t !== 0) {
    if (t === 2 && (i = wl(e), i !== 0 && (r = i, t = ql(e, i))), t === 1) throw n = ui, mn(e, 0), At(e, r), _e(e, de()), n;
    if (t === 6) At(e, r);
    else {
      if (i = e.current.alternate, !(r & 30) && !nv(i) && (t = Io(e, r), t === 2 && (o = wl(e), o !== 0 && (r = o, t = ql(e, o))), t === 1)) throw n = ui, mn(e, 0), At(e, r), _e(e, de()), n;
      switch (e.finishedWork = i, e.finishedLanes = r, t) {
        case 0:
        case 1:
          throw Error(_(345));
        case 2:
          dn(e, Le, wt);
          break;
        case 3:
          if (At(e, r), (r & 130023424) === r && (t = Ha + 500 - de(), 10 < t)) {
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
          if (At(e, r), (r & 4194240) === r) break;
          for (t = e.eventTimes, i = -1; 0 < r; ) {
            var s = 31 - it(r);
            o = 1 << s, s = t[s], s > i && (i = s), r &= ~o;
          }
          if (r = i, r = de() - r, r = (120 > r ? 120 : 480 > r ? 480 : 1080 > r ? 1080 : 1920 > r ? 1920 : 3e3 > r ? 3e3 : 4320 > r ? 4320 : 1960 * tv(r / 1960)) - r, 10 < r) {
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
  return _e(e, de()), e.callbackNode === n ? $p.bind(null, e) : null;
}
function ql(e, t) {
  var n = Ur;
  return e.current.memoizedState.isDehydrated && (mn(e, t).flags |= 256), e = Io(e, t), e !== 2 && (t = Le, Le = n, t !== null && Gl(t)), e;
}
function Gl(e) {
  Le === null ? Le = e : Le.push.apply(Le, e);
}
function nv(e) {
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
  for (t &= ~Ba, t &= ~ts, e.suspendedLanes |= t, e.pingedLanes &= ~t, e = e.expirationTimes; 0 < t; ) {
    var n = 31 - it(t), r = 1 << n;
    e[n] = -1, t &= ~r;
  }
}
function Su(e) {
  if (G & 6) throw Error(_(327));
  Jn();
  var t = yo(e, 0);
  if (!(t & 1)) return _e(e, de()), null;
  var n = Io(e, t);
  if (e.tag !== 0 && n === 2) {
    var r = wl(e);
    r !== 0 && (t = r, n = ql(e, r));
  }
  if (n === 1) throw n = ui, mn(e, 0), At(e, t), _e(e, de()), n;
  if (n === 6) throw Error(_(345));
  return e.finishedWork = e.current.alternate, e.finishedLanes = t, dn(e, Le, wt), _e(e, de()), null;
}
function Ua(e, t) {
  var n = G;
  G |= 1;
  try {
    return e(t);
  } finally {
    G = n, G === 0 && (ar = de() + 500, Zo && en());
  }
}
function wn(e) {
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
function Va() {
  Oe = Un.current, te(Un);
}
function mn(e, t) {
  e.finishedWork = null, e.finishedLanes = 0;
  var n = e.timeoutHandle;
  if (n !== -1 && (e.timeoutHandle = -1, Pg(n)), fe !== null) for (n = fe.return; n !== null; ) {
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
function Rp(e, t) {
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
          var c = a, f = l, p = f.tag;
          if (!(f.mode & 1) && (p === 0 || p === 11 || p === 15)) {
            var m = f.alternate;
            m ? (f.updateQueue = m.updateQueue, f.memoizedState = m.memoizedState, f.lanes = m.lanes) : (f.updateQueue = null, f.memoizedState = null);
          }
          var y = uu(s);
          if (y !== null) {
            y.flags &= -257, du(y, s, l, o, t), y.mode & 1 && cu(o, c, t), t = y, a = c;
            var C = t.updateQueue;
            if (C === null) {
              var k = /* @__PURE__ */ new Set();
              k.add(a), t.updateQueue = k;
            } else C.add(a);
            break e;
          } else {
            if (!(t & 1)) {
              cu(o, c, t), Ka();
              break e;
            }
            a = Error(_(426));
          }
        } else if (re && l.mode & 1) {
          var j = uu(s);
          if (j !== null) {
            !(j.flags & 65536) && (j.flags |= 256), du(j, s, l, o, t), za(lr(a, l));
            break e;
          }
        }
        o = a = lr(a, l), he !== 4 && (he = 2), Ur === null ? Ur = [o] : Ur.push(o), o = s;
        do {
          switch (o.tag) {
            case 3:
              o.flags |= 65536, t &= -t, o.lanes |= t;
              var d = vp(o, a, t);
              ru(o, d);
              break e;
            case 1:
              l = a;
              var h = o.type, v = o.stateNode;
              if (!(o.flags & 128) && (typeof h.getDerivedStateFromError == "function" || v !== null && typeof v.componentDidCatch == "function" && (Vt === null || !Vt.has(v)))) {
                o.flags |= 65536, t &= -t, o.lanes |= t;
                var x = yp(o, l, t);
                ru(o, x);
                break e;
              }
          }
          o = o.return;
        } while (o !== null);
      }
      Ap(n);
    } catch (E) {
      t = E, fe === n && n !== null && (fe = n = n.return);
      continue;
    }
    break;
  } while (!0);
}
function _p() {
  var e = $o.current;
  return $o.current = Po, e === null ? Po : e;
}
function Ka() {
  (he === 0 || he === 3 || he === 2) && (he = 4), ge === null || !(bn & 268435455) && !(ts & 268435455) || At(ge, xe);
}
function Io(e, t) {
  var n = G;
  G |= 2;
  var r = _p();
  (ge !== e || xe !== t) && (wt = null, mn(e, t));
  do
    try {
      rv();
      break;
    } catch (i) {
      Rp(e, i);
    }
  while (!0);
  if (Na(), G = n, $o.current = r, fe !== null) throw Error(_(261));
  return ge = null, xe = 0, he;
}
function rv() {
  for (; fe !== null; ) Ip(fe);
}
function iv() {
  for (; fe !== null && !Mm(); ) Ip(fe);
}
function Ip(e) {
  var t = Op(e.alternate, e, Oe);
  e.memoizedProps = e.pendingProps, t === null ? Ap(e) : fe = t, Wa.current = null;
}
function Ap(e) {
  var t = e;
  do {
    var n = t.alternate;
    if (e = t.return, t.flags & 32768) {
      if (n = Zg(n, t), n !== null) {
        n.flags &= 32767, fe = n;
        return;
      }
      if (e !== null) e.flags |= 32768, e.subtreeFlags = 0, e.deletions = null;
      else {
        he = 6, fe = null;
        return;
      }
    } else if (n = Gg(n, t, Oe), n !== null) {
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
    Ge.transition = null, X = 1, ov(e, t, n, r);
  } finally {
    Ge.transition = i, X = r;
  }
  return null;
}
function ov(e, t, n, r) {
  do
    Jn();
  while (Ot !== null);
  if (G & 6) throw Error(_(327));
  n = e.finishedWork;
  var i = e.finishedLanes;
  if (n === null) return null;
  if (e.finishedWork = null, e.finishedLanes = 0, n === e.current) throw Error(_(177));
  e.callbackNode = null, e.callbackPriority = 0;
  var o = n.lanes | n.childLanes;
  if (Om(e, o), e === ge && (fe = ge = null, xe = 0), !(n.subtreeFlags & 2064) && !(n.flags & 2064) || Fi || (Fi = !0, Fp(vo, function() {
    return Jn(), null;
  })), o = (n.flags & 15990) !== 0, n.subtreeFlags & 15990 || o) {
    o = Ge.transition, Ge.transition = null;
    var s = X;
    X = 1;
    var l = G;
    G |= 4, Wa.current = null, Jg(e, n), Lp(n, e), Eg(jl), xo = !!zl, jl = zl = null, e.current = n, ev(n), Tm(), G = l, X = s, Ge.transition = o;
  } else e.current = n;
  if (Fi && (Fi = !1, Ot = e, _o = i), o = e.pendingLanes, o === 0 && (Vt = null), $m(n.stateNode), _e(e, de()), t !== null) for (r = e.onRecoverableError, n = 0; n < t.length; n++) i = t[n], r(i.value, { componentStack: i.stack, digest: i.digest });
  if (Ro) throw Ro = !1, e = Ql, Ql = null, e;
  return _o & 1 && e.tag !== 0 && Jn(), o = e.pendingLanes, o & 1 ? e === Yl ? Vr++ : (Vr = 0, Yl = e) : Vr = 0, en(), null;
}
function Jn() {
  if (Ot !== null) {
    var e = vf(_o), t = Ge.transition, n = X;
    try {
      if (Ge.transition = null, X = 16 > e ? 16 : e, Ot === null) var r = !1;
      else {
        if (e = Ot, Ot = null, _o = 0, G & 6) throw Error(_(331));
        var i = G;
        for (G |= 4, B = e.current; B !== null; ) {
          var o = B, s = o.child;
          if (B.flags & 16) {
            var l = o.deletions;
            if (l !== null) {
              for (var a = 0; a < l.length; a++) {
                var c = l[a];
                for (B = c; B !== null; ) {
                  var f = B;
                  switch (f.tag) {
                    case 0:
                    case 11:
                    case 15:
                      Hr(8, f, o);
                  }
                  var p = f.child;
                  if (p !== null) p.return = f, B = p;
                  else for (; B !== null; ) {
                    f = B;
                    var m = f.sibling, y = f.return;
                    if (Np(f), f === c) {
                      B = null;
                      break;
                    }
                    if (m !== null) {
                      m.return = y, B = m;
                      break;
                    }
                    B = y;
                  }
                }
              }
              var C = o.alternate;
              if (C !== null) {
                var k = C.child;
                if (k !== null) {
                  C.child = null;
                  do {
                    var j = k.sibling;
                    k.sibling = null, k = j;
                  } while (k !== null);
                }
              }
              B = o;
            }
          }
          if (o.subtreeFlags & 2064 && s !== null) s.return = o, B = s;
          else e: for (; B !== null; ) {
            if (o = B, o.flags & 2048) switch (o.tag) {
              case 0:
              case 11:
              case 15:
                Hr(9, o, o.return);
            }
            var d = o.sibling;
            if (d !== null) {
              d.return = o.return, B = d;
              break e;
            }
            B = o.return;
          }
        }
        var h = e.current;
        for (B = h; B !== null; ) {
          s = B;
          var v = s.child;
          if (s.subtreeFlags & 2064 && v !== null) v.return = s, B = v;
          else e: for (s = h; B !== null; ) {
            if (l = B, l.flags & 2048) try {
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
              B = null;
              break e;
            }
            var x = l.sibling;
            if (x !== null) {
              x.return = l.return, B = x;
              break e;
            }
            B = l.return;
          }
        }
        if (G = i, en(), mt && typeof mt.onPostCommitFiberRoot == "function") try {
          mt.onPostCommitFiberRoot(Ko, e);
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
function Cu(e, t, n) {
  t = lr(n, t), t = vp(e, t, 1), e = Ut(e, t, 1), t = ze(), e !== null && (mi(e, 1, t), _e(e, t));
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
        e = lr(n, e), e = yp(t, e, 1), t = Ut(t, e, 1), e = ze(), t !== null && (mi(t, 1, e), _e(t, e));
        break;
      }
    }
    t = t.return;
  }
}
function sv(e, t, n) {
  var r = e.pingCache;
  r !== null && r.delete(t), t = ze(), e.pingedLanes |= e.suspendedLanes & n, ge === e && (xe & n) === n && (he === 4 || he === 3 && (xe & 130023424) === xe && 500 > de() - Ha ? mn(e, 0) : Ba |= n), _e(e, t);
}
function Dp(e, t) {
  t === 0 && (e.mode & 1 ? (t = Ti, Ti <<= 1, !(Ti & 130023424) && (Ti = 4194304)) : t = 1);
  var n = ze();
  e = Nt(e, t), e !== null && (mi(e, t, n), _e(e, n));
}
function lv(e) {
  var t = e.memoizedState, n = 0;
  t !== null && (n = t.retryLane), Dp(e, n);
}
function av(e, t) {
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
  r !== null && r.delete(t), Dp(e, n);
}
var Op;
Op = function(e, t, n) {
  if (e !== null) if (e.memoizedProps !== t.pendingProps || $e.current) Pe = !0;
  else {
    if (!(e.lanes & n) && !(t.flags & 128)) return Pe = !1, qg(e, t, n);
    Pe = !!(e.flags & 131072);
  }
  else Pe = !1, re && t.flags & 1048576 && Hf(t, zo, t.index);
  switch (t.lanes = 0, t.tag) {
    case 2:
      var r = t.type;
      so(e, t), e = t.pendingProps;
      var i = rr(t, Ce.current);
      Xn(t, n), i = Ia(null, t, r, e, i, n);
      var o = Aa();
      return t.flags |= 1, typeof i == "object" && i !== null && typeof i.render == "function" && i.$$typeof === void 0 ? (t.tag = 1, t.memoizedState = null, t.updateQueue = null, Re(r) ? (o = !0, Co(t)) : o = !1, t.memoizedState = i.state !== null && i.state !== void 0 ? i.state : null, La(t), i.updater = Jo, t.stateNode = i, i._reactInternals = t, Il(t, r, e, n), t = Ol(null, t, r, !0, o, n)) : (t.tag = 0, re && o && Ca(t), Ee(null, t, i, n), t = t.child), t;
    case 16:
      r = t.elementType;
      e: {
        switch (so(e, t), e = t.pendingProps, i = r._init, r = i(r._payload), t.type = r, i = t.tag = uv(r), e = tt(r, e), i) {
          case 0:
            t = Dl(null, t, r, e, n);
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
      return r = t.type, i = t.pendingProps, i = t.elementType === r ? i : tt(r, i), Dl(e, t, r, i, n);
    case 1:
      return r = t.type, i = t.pendingProps, i = t.elementType === r ? i : tt(r, i), hu(e, t, r, i, n);
    case 3:
      e: {
        if (kp(t), e === null) throw Error(_(387));
        r = t.pendingProps, o = t.memoizedState, i = o.element, qf(e, t), Mo(t, r, null, n);
        var s = t.memoizedState;
        if (r = s.element, o.isDehydrated) if (o = { element: r, isDehydrated: !1, cache: s.cache, pendingSuspenseBoundaries: s.pendingSuspenseBoundaries, transitions: s.transitions }, t.updateQueue.baseState = o, t.memoizedState = o, t.flags & 256) {
          i = lr(Error(_(423)), t), t = mu(e, t, r, n, i);
          break e;
        } else if (r !== i) {
          i = lr(Error(_(424)), t), t = mu(e, t, r, n, i);
          break e;
        } else for (We = Ht(t.stateNode.containerInfo.firstChild), Be = t, re = !0, rt = null, n = Qf(t, null, r, n), t.child = n; n; ) n.flags = n.flags & -3 | 4096, n = n.sibling;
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
      return Gf(t), e === null && $l(t), r = t.type, i = t.pendingProps, o = e !== null ? e.memoizedProps : null, s = i.children, Nl(r, i) ? s = null : o !== null && Nl(r, o) && (t.flags |= 32), wp(e, t), Ee(e, t, s, n), t.child;
    case 6:
      return e === null && $l(t), null;
    case 13:
      return Sp(e, t, n);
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
                  var c = o.updateQueue;
                  if (c !== null) {
                    c = c.shared;
                    var f = c.pending;
                    f === null ? a.next = a : (a.next = f.next, f.next = a), c.pending = a;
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
      return i = t.type, r = t.pendingProps.children, Xn(t, n), i = Ze(i), r = r(i), t.flags |= 1, Ee(e, t, r, n), t.child;
    case 14:
      return r = t.type, i = tt(r, t.pendingProps), i = tt(r.type, i), pu(e, t, r, i, n);
    case 15:
      return xp(e, t, t.type, t.pendingProps, n);
    case 17:
      return r = t.type, i = t.pendingProps, i = t.elementType === r ? i : tt(r, i), so(e, t), t.tag = 1, Re(r) ? (e = !0, Co(t)) : e = !1, Xn(t, n), gp(t, r, i), Il(t, r, i, n), Ol(null, t, r, !0, e, n);
    case 19:
      return Cp(e, t, n);
    case 22:
      return bp(e, t, n);
  }
  throw Error(_(156, t.tag));
};
function Fp(e, t) {
  return pf(e, t);
}
function cv(e, t, n, r) {
  this.tag = e, this.key = n, this.sibling = this.child = this.return = this.stateNode = this.type = this.elementType = null, this.index = 0, this.ref = null, this.pendingProps = t, this.dependencies = this.memoizedState = this.updateQueue = this.memoizedProps = null, this.mode = r, this.subtreeFlags = this.flags = 0, this.deletions = null, this.childLanes = this.lanes = 0, this.alternate = null;
}
function qe(e, t, n, r) {
  return new cv(e, t, n, r);
}
function Qa(e) {
  return e = e.prototype, !(!e || !e.isReactComponent);
}
function uv(e) {
  if (typeof e == "function") return Qa(e) ? 1 : 0;
  if (e != null) {
    if (e = e.$$typeof, e === fa) return 11;
    if (e === pa) return 14;
  }
  return 2;
}
function Qt(e, t) {
  var n = e.alternate;
  return n === null ? (n = qe(e.tag, t, e.key, e.mode), n.elementType = e.elementType, n.type = e.type, n.stateNode = e.stateNode, n.alternate = e, e.alternate = n) : (n.pendingProps = t, n.type = e.type, n.flags = 0, n.subtreeFlags = 0, n.deletions = null), n.flags = e.flags & 14680064, n.childLanes = e.childLanes, n.lanes = e.lanes, n.child = e.child, n.memoizedProps = e.memoizedProps, n.memoizedState = e.memoizedState, n.updateQueue = e.updateQueue, t = e.dependencies, n.dependencies = t === null ? null : { lanes: t.lanes, firstContext: t.firstContext }, n.sibling = e.sibling, n.index = e.index, n.ref = e.ref, n;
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
      return e = qe(12, n, t, i | 2), e.elementType = sl, e.lanes = o, e;
    case ll:
      return e = qe(13, n, t, i), e.elementType = ll, e.lanes = o, e;
    case al:
      return e = qe(19, n, t, i), e.elementType = al, e.lanes = o, e;
    case qd:
      return ns(n, i, o, t);
    default:
      if (typeof e == "object" && e !== null) switch (e.$$typeof) {
        case Qd:
          s = 10;
          break e;
        case Yd:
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
  return t = qe(s, n, t, i), t.elementType = e, t.type = r, t.lanes = o, t;
}
function gn(e, t, n, r) {
  return e = qe(7, e, r, t), e.lanes = n, e;
}
function ns(e, t, n, r) {
  return e = qe(22, e, r, t), e.elementType = qd, e.lanes = n, e.stateNode = { isHidden: !1 }, e;
}
function Ws(e, t, n) {
  return e = qe(6, e, null, t), e.lanes = n, e;
}
function Bs(e, t, n) {
  return t = qe(4, e.children !== null ? e.children : [], e.key, t), t.lanes = n, t.stateNode = { containerInfo: e.containerInfo, pendingChildren: null, implementation: e.implementation }, t;
}
function dv(e, t, n, r, i) {
  this.tag = t, this.containerInfo = e, this.finishedWork = this.pingCache = this.current = this.pendingChildren = null, this.timeoutHandle = -1, this.callbackNode = this.pendingContext = this.context = null, this.callbackPriority = 0, this.eventTimes = ks(0), this.expirationTimes = ks(-1), this.entangledLanes = this.finishedLanes = this.mutableReadLanes = this.expiredLanes = this.pingedLanes = this.suspendedLanes = this.pendingLanes = 0, this.entanglements = ks(0), this.identifierPrefix = r, this.onRecoverableError = i, this.mutableSourceEagerHydrationData = null;
}
function Ya(e, t, n, r, i, o, s, l, a) {
  return e = new dv(e, t, n, l, a), t === 1 ? (t = 1, o === !0 && (t |= 8)) : t = 0, o = qe(3, null, null, t), e.current = o, o.stateNode = e, o.memoizedState = { element: r, isDehydrated: n, cache: null, transitions: null, pendingSuspenseBoundaries: null }, La(o), e;
}
function fv(e, t, n) {
  var r = 3 < arguments.length && arguments[3] !== void 0 ? arguments[3] : null;
  return { $$typeof: $n, key: r == null ? null : "" + r, children: e, containerInfo: t, implementation: n };
}
function Wp(e) {
  if (!e) return Gt;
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
    if (Re(n)) return Wf(e, n, t);
  }
  return t;
}
function Bp(e, t, n, r, i, o, s, l, a) {
  return e = Ya(n, r, !0, e, i, o, s, l, a), e.context = Wp(null), n = e.current, r = ze(), i = Kt(n), o = Et(r, i), o.callback = t ?? null, Ut(n, o, i), e.current.lanes = i, mi(e, i, r), _e(e, r), e;
}
function rs(e, t, n, r) {
  var i = t.current, o = ze(), s = Kt(i);
  return n = Wp(n), t.context === null ? t.context = n : t.pendingContext = n, t = Et(o, s), t.payload = { element: e }, r = r === void 0 ? null : r, r !== null && (t.callback = r), e = Ut(i, t, s), e !== null && (ot(e, i, s, o), ro(e, i, s)), s;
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
function Eu(e, t) {
  if (e = e.memoizedState, e !== null && e.dehydrated !== null) {
    var n = e.retryLane;
    e.retryLane = n !== 0 && n < t ? n : t;
  }
}
function qa(e, t) {
  Eu(e, t), (e = e.alternate) && Eu(e, t);
}
function pv() {
  return null;
}
var Hp = typeof reportError == "function" ? reportError : function(e) {
  console.error(e);
};
function Ga(e) {
  this._internalRoot = e;
}
is.prototype.render = Ga.prototype.render = function(e) {
  var t = this._internalRoot;
  if (t === null) throw Error(_(409));
  rs(e, t, null, null);
};
is.prototype.unmount = Ga.prototype.unmount = function() {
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
    var t = bf();
    e = { blockedOn: null, target: e, priority: t };
    for (var n = 0; n < It.length && t !== 0 && t < It[n].priority; n++) ;
    It.splice(n, 0, e), n === 0 && kf(e);
  }
};
function Za(e) {
  return !(!e || e.nodeType !== 1 && e.nodeType !== 9 && e.nodeType !== 11);
}
function os(e) {
  return !(!e || e.nodeType !== 1 && e.nodeType !== 9 && e.nodeType !== 11 && (e.nodeType !== 8 || e.nodeValue !== " react-mount-point-unstable "));
}
function zu() {
}
function hv(e, t, n, r, i) {
  if (i) {
    if (typeof r == "function") {
      var o = r;
      r = function() {
        var c = Ao(s);
        o.call(c);
      };
    }
    var s = Bp(t, r, e, 0, null, !1, !1, "", zu);
    return e._reactRootContainer = s, e[jt] = s.current, ni(e.nodeType === 8 ? e.parentNode : e), wn(), s;
  }
  for (; i = e.lastChild; ) e.removeChild(i);
  if (typeof r == "function") {
    var l = r;
    r = function() {
      var c = Ao(a);
      l.call(c);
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
        var a = Ao(s);
        l.call(a);
      };
    }
    rs(t, s, e, i);
  } else s = hv(n, t, e, i, r);
  return Ao(s);
}
yf = function(e) {
  switch (e.tag) {
    case 3:
      var t = e.stateNode;
      if (t.current.memoizedState.isDehydrated) {
        var n = $r(t.pendingLanes);
        n !== 0 && (ga(t, n | 1), _e(t, de()), !(G & 6) && (ar = de() + 500, en()));
      }
      break;
    case 13:
      wn(function() {
        var r = Nt(e, 1);
        if (r !== null) {
          var i = ze();
          ot(r, e, 1, i);
        }
      }), qa(e, 1);
  }
};
va = function(e) {
  if (e.tag === 13) {
    var t = Nt(e, 134217728);
    if (t !== null) {
      var n = ze();
      ot(t, e, 134217728, n);
    }
    qa(e, 134217728);
  }
};
xf = function(e) {
  if (e.tag === 13) {
    var t = Kt(e), n = Nt(e, t);
    if (n !== null) {
      var r = ze();
      ot(n, e, t, r);
    }
    qa(e, t);
  }
};
bf = function() {
  return X;
};
wf = function(e, t) {
  var n = X;
  try {
    return X = e, t();
  } finally {
    X = n;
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
            var i = Go(r);
            if (!i) throw Error(_(90));
            Zd(r), dl(r, i);
          }
        }
      }
      break;
    case "textarea":
      Jd(e, n);
      break;
    case "select":
      t = n.value, t != null && Yn(e, !!n.multiple, t, !1);
  }
};
lf = Ua;
af = wn;
var mv = { usingClientEntryPoint: !1, Events: [vi, Dn, Go, of, sf, Ua] }, Sr = { findFiberByHostInstance: fn, bundleType: 0, version: "18.3.1", rendererPackageName: "react-dom" }, gv = { bundleType: Sr.bundleType, version: Sr.version, rendererPackageName: Sr.rendererPackageName, rendererConfig: Sr.rendererConfig, overrideHookState: null, overrideHookStateDeletePath: null, overrideHookStateRenamePath: null, overrideProps: null, overridePropsDeletePath: null, overridePropsRenamePath: null, setErrorHandler: null, setSuspenseHandler: null, scheduleUpdate: null, currentDispatcherRef: Tt.ReactCurrentDispatcher, findHostInstanceByFiber: function(e) {
  return e = df(e), e === null ? null : e.stateNode;
}, findFiberByHostInstance: Sr.findFiberByHostInstance || pv, findHostInstancesForRefresh: null, scheduleRefresh: null, scheduleRoot: null, setRefreshHandler: null, getCurrentFiber: null, reconcilerVersion: "18.3.1-next-f1338f8080-20240426" };
if (typeof __REACT_DEVTOOLS_GLOBAL_HOOK__ < "u") {
  var Wi = __REACT_DEVTOOLS_GLOBAL_HOOK__;
  if (!Wi.isDisabled && Wi.supportsFiber) try {
    Ko = Wi.inject(gv), mt = Wi;
  } catch {
  }
}
Ue.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED = mv;
Ue.createPortal = function(e, t) {
  var n = 2 < arguments.length && arguments[2] !== void 0 ? arguments[2] : null;
  if (!Za(t)) throw Error(_(200));
  return fv(e, t, null, n);
};
Ue.createRoot = function(e, t) {
  if (!Za(e)) throw Error(_(299));
  var n = !1, r = "", i = Hp;
  return t != null && (t.unstable_strictMode === !0 && (n = !0), t.identifierPrefix !== void 0 && (r = t.identifierPrefix), t.onRecoverableError !== void 0 && (i = t.onRecoverableError)), t = Ya(e, 1, !1, null, null, n, !1, r, i), e[jt] = t.current, ni(e.nodeType === 8 ? e.parentNode : e), new Ga(t);
};
Ue.findDOMNode = function(e) {
  if (e == null) return null;
  if (e.nodeType === 1) return e;
  var t = e._reactInternals;
  if (t === void 0)
    throw typeof e.render == "function" ? Error(_(188)) : (e = Object.keys(e).join(","), Error(_(268, e)));
  return e = df(t), e = e === null ? null : e.stateNode, e;
};
Ue.flushSync = function(e) {
  return wn(e);
};
Ue.hydrate = function(e, t, n) {
  if (!os(t)) throw Error(_(200));
  return ss(null, e, t, !0, n);
};
Ue.hydrateRoot = function(e, t, n) {
  if (!Za(e)) throw Error(_(405));
  var r = n != null && n.hydratedSources || null, i = !1, o = "", s = Hp;
  if (n != null && (n.unstable_strictMode === !0 && (i = !0), n.identifierPrefix !== void 0 && (o = n.identifierPrefix), n.onRecoverableError !== void 0 && (s = n.onRecoverableError)), t = Bp(t, null, e, 1, n ?? null, i, !1, o, s), e[jt] = t.current, ni(e), r) for (e = 0; e < r.length; e++) n = r[e], i = n._getVersion, i = i(n._source), t.mutableSourceEagerHydrationData == null ? t.mutableSourceEagerHydrationData = [n, i] : t.mutableSourceEagerHydrationData.push(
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
function Up() {
  if (!(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__ > "u" || typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE != "function"))
    try {
      __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE(Up);
    } catch (e) {
      console.error(e);
    }
}
Up(), Hd.exports = Ue;
var Vp = Hd.exports, Kp, ju = Vp;
Kp = ju.createRoot, ju.hydrateRoot;
const Nu = /(^|\n)((?:public\s+|private\s+|isolated\s+|transactional\s+|remote\s+|resource\s+)*)function\s+([A-Za-z_][\w]*)\s*\(([^)]*)\)\s*(returns\s+[^=\{]+?)?\s*\{/g, Mu = /(^|\n)((?:public\s+|private\s+|isolated\s+|transactional\s+|remote\s+|resource\s+)*)function\s+([A-Za-z_][\w]*)\s*\(([^)]*)\)\s*(returns\s+[^=;]+?)?\s*=\s*@runtime:bindFunction\s*\{\s*name\s*:\s*"([^"]+)"\s*\}\s*external\s*;/g;
function vv(e, t) {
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
function Qp(e, t) {
  const n = [];
  Mu.lastIndex = 0;
  let r;
  for (; (r = Mu.exec(t)) !== null; ) {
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
  Nu.lastIndex = 0;
  let i;
  for (; (i = Nu.exec(t)) !== null; ) {
    const o = i.index + i[1].length;
    if (n.some((C) => C.span.start === o)) continue;
    const s = (i[2] ?? "").trim(), l = i[3], a = (i[4] ?? "").trim(), c = (i[5] ?? "").trim(), f = i.index + i[0].length - 1, p = vv(t, f);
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
const yv = [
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
function Yp(e) {
  const t = e.trimStart();
  if (t.startsWith("//")) return "comment";
  for (const n of yv)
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
    t.push({ kind: Yp(a), text: f });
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
const xv = {
  display: "grid",
  gridTemplateColumns: "90px 1fr",
  gap: 10,
  alignItems: "baseline",
  padding: "4px 0",
  fontFamily: "var(--bviz-mono)",
  fontSize: 12,
  lineHeight: 1.55,
  color: "var(--bviz-ink)"
}, bv = {
  fontSize: 11,
  color: "var(--bviz-ink-muted)",
  textAlign: "right",
  paddingRight: 4
}, wv = (e) => {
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
}, kv = (e) => ({
  whiteSpace: "pre-wrap",
  wordBreak: "break-word",
  color: e === "comment" ? "var(--bviz-ink-muted)" : "var(--bviz-ink)",
  fontStyle: e === "comment" ? "italic" : "normal"
});
function Sv({ body: e, compact: t }) {
  const n = S.useMemo(() => di(e), [e]);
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
        const o = wv(r.kind);
        return /* @__PURE__ */ u.jsxs("li", { style: xv, children: [
          /* @__PURE__ */ u.jsx("span", { style: bv, children: String(i + 1).padStart(2, "0") }),
          /* @__PURE__ */ u.jsxs("span", { children: [
            /* @__PURE__ */ u.jsx("span", { style: o, children: Cv(r.kind) }),
            " ",
            /* @__PURE__ */ u.jsx("span", { style: kv(r.kind), children: r.text })
          ] })
        ] }, i);
      })
    }
  );
}
function Cv(e) {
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
}), Zl = {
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
}, Ev = {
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
function zv(e) {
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
function qp(e) {
  const t = e.trim().match(/^([\s\S]*?)\s+([A-Za-z_]\w*)$/);
  return t ? { type: t[1].trim(), name: t[2] } : { type: "", name: e.trim() };
}
function Xa(e, t) {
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
  return { header: s, body: jv(p), tail: m };
}
function Gp(e) {
  const t = e.trim();
  return t.startsWith("(") && t.endsWith(")") ? t.slice(1, -1).trim() : t;
}
function jv(e) {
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
function Nv(e) {
  return e.split(`
`).map((t) => t.length ? "    " + t : t).join(`
`);
}
function er(e, t, n, r) {
  const i = e === "foreach" ? `foreach ${t}` : `${e} (${t})`, o = n.trim().length === 0 ? "" : `
` + Nv(n) + `
`, s = r.trim() ? " " + r.trim() : "";
  return `${i} {${o}}${s}`;
}
function cr({ text: e, onChange: t }) {
  const n = S.useRef(null);
  return S.useEffect(() => {
    Oo(n.current);
  }, [e]), /* @__PURE__ */ u.jsx(
    "textarea",
    {
      ref: n,
      style: Ev,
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
  const s = S.useRef(null);
  return S.useEffect(() => {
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
        ) : /* @__PURE__ */ u.jsx(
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
function Mv({ text: e, onChange: t }) {
  const n = S.useMemo(() => {
    const i = zv(pr(e));
    if (!i) return null;
    const { type: o, name: s } = qp(i.lhs);
    return { type: o, name: s, expr: i.rhs };
  }, [e]);
  if (!n) return /* @__PURE__ */ u.jsx(cr, { text: e, onChange: t });
  const r = (i) => {
    const o = i.type ? `${i.type} ${i.name}` : i.name;
    t(`${o} = ${i.expr}`);
  };
  return /* @__PURE__ */ u.jsxs("div", { style: vt, children: [
    /* @__PURE__ */ u.jsx("span", { style: Zl, children: "type" }),
    /* @__PURE__ */ u.jsx(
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
    /* @__PURE__ */ u.jsx("span", { style: Zl, children: "name" }),
    /* @__PURE__ */ u.jsx(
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
    /* @__PURE__ */ u.jsx("span", { style: kn, children: "=" }),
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
function Tv({ text: e, onChange: t }) {
  const n = S.useMemo(() => pr(e).trim().replace(/^return\b\s*/, ""), [e]);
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
function Lv({ text: e, onChange: t }) {
  const n = S.useMemo(() => pr(e).trim(), [e]);
  return /* @__PURE__ */ u.jsxs("div", { style: vt, children: [
    /* @__PURE__ */ u.jsx("span", { style: Zl, children: "call" }),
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
function Pv({ text: e, onChange: t }) {
  const n = S.useMemo(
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
function $v({ text: e, onChange: t }) {
  const n = S.useMemo(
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
function Rv({ text: e }) {
  const t = pr(e).trim();
  return /* @__PURE__ */ u.jsxs("div", { style: vt, children: [
    /* @__PURE__ */ u.jsx("span", { style: Zt, children: t || "—" }),
    /* @__PURE__ */ u.jsx("span", { style: { ...kn, fontStyle: "italic" }, children: "no fields — use ▼/× to remove or reorder" })
  ] });
}
function _v({ text: e, onChange: t }) {
  const n = S.useMemo(() => e.replace(/^\s*\/\/\s?/, ""), [e]);
  return /* @__PURE__ */ u.jsxs("div", { style: vt, children: [
    /* @__PURE__ */ u.jsx("span", { style: { ...kn, color: "#388e3c" }, children: "//" }),
    /* @__PURE__ */ u.jsx(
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
function Iv({ text: e, onChange: t }) {
  const n = S.useMemo(() => Xa(e, /^if\b/), [e]);
  if (!n) return /* @__PURE__ */ u.jsx(cr, { text: e, onChange: t });
  const r = Gp(n.header);
  return /* @__PURE__ */ u.jsxs("div", { children: [
    /* @__PURE__ */ u.jsxs("div", { style: vt, children: [
      /* @__PURE__ */ u.jsx("span", { style: Zt, children: "if" }),
      /* @__PURE__ */ u.jsx("span", { style: kn, children: "(" }),
      /* @__PURE__ */ u.jsx(
        tn,
        {
          value: r,
          onChange: (i) => t(er("if", i, n.body, n.tail)),
          placeholder: "condition"
        }
      ),
      /* @__PURE__ */ u.jsx("span", { style: kn, children: ")" })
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
function Av({ text: e, onChange: t }) {
  const n = S.useMemo(() => Xa(e, /^while\b/), [e]);
  if (!n) return /* @__PURE__ */ u.jsx(cr, { text: e, onChange: t });
  const r = Gp(n.header);
  return /* @__PURE__ */ u.jsxs("div", { children: [
    /* @__PURE__ */ u.jsxs("div", { style: vt, children: [
      /* @__PURE__ */ u.jsx("span", { style: Zt, children: "while" }),
      /* @__PURE__ */ u.jsx("span", { style: kn, children: "(" }),
      /* @__PURE__ */ u.jsx(
        tn,
        {
          value: r,
          onChange: (i) => t(er("while", i, n.body, n.tail)),
          placeholder: "condition"
        }
      ),
      /* @__PURE__ */ u.jsx("span", { style: kn, children: ")" })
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
function Dv({ text: e, onChange: t }) {
  const n = S.useMemo(() => Xa(e, /^foreach\b/), [e]);
  if (!n) return /* @__PURE__ */ u.jsx(cr, { text: e, onChange: t });
  const r = n.header, i = r.search(/\bin\b/);
  let o = r, s = "";
  i >= 0 && (o = r.slice(0, i).trim(), s = r.slice(i + 2).trim());
  const { type: l, name: a } = qp(o), c = (f) => {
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
          style: Sn({ width: 90 }),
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
          style: Sn({ width: 90 }),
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
function Ov({
  kind: e,
  text: t,
  onChange: n
}) {
  const [r, i] = S.useState(!1);
  if (r)
    return /* @__PURE__ */ u.jsxs("div", { children: [
      /* @__PURE__ */ u.jsx(cr, { text: t, onChange: n }),
      /* @__PURE__ */ u.jsx("button", { type: "button", onClick: () => i(!1), style: Tu, children: "⟲ structured" })
    ] });
  const o = /* @__PURE__ */ u.jsx(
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
      return ut(/* @__PURE__ */ u.jsx(Mv, { text: t, onChange: n }), o);
    case "return":
      return ut(/* @__PURE__ */ u.jsx(Tv, { text: t, onChange: n }), o);
    case "call":
      return ut(/* @__PURE__ */ u.jsx(Lv, { text: t, onChange: n }), o);
    case "fail":
      return ut(/* @__PURE__ */ u.jsx(Pv, { text: t, onChange: n }), o);
    case "panic":
      return ut(/* @__PURE__ */ u.jsx($v, { text: t, onChange: n }), o);
    case "break":
    case "continue":
      return ut(/* @__PURE__ */ u.jsx(Rv, { text: t, onChange: n }), o);
    case "comment":
      return ut(/* @__PURE__ */ u.jsx(_v, { text: t, onChange: n }), o);
    case "if":
    case "else-if":
      return ut(/* @__PURE__ */ u.jsx(Iv, { text: t, onChange: n }), o);
    case "while":
      return ut(/* @__PURE__ */ u.jsx(Av, { text: t, onChange: n }), o);
    case "foreach":
      return ut(/* @__PURE__ */ u.jsx(Dv, { text: t, onChange: n }), o);
    default:
      return /* @__PURE__ */ u.jsx(cr, { text: t, onChange: n });
  }
}
let Fv = 0;
const Zp = () => "stmt-" + ++Fv;
function Lu(e) {
  return e.map((t) => ({ id: Zp(), text: t.text }));
}
function Wv(e) {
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
const Bv = {
  display: "grid",
  gridTemplateColumns: "32px 110px 1fr auto",
  gap: 8,
  alignItems: "flex-start",
  padding: "6px 0",
  borderBottom: "1px dashed var(--bviz-border)"
}, Hv = {
  fontSize: 11,
  color: "var(--bviz-ink-muted)",
  textAlign: "right",
  paddingTop: 6,
  fontFamily: "var(--bviz-mono)"
}, Uv = (e) => {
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
}, Vv = {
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
}, Kv = {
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
function Qv(e) {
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
function Yv({ draft: e, onChange: t }) {
  const n = S.useCallback(
    (s, l) => {
      t(e.map((a) => a.id === s ? { ...a, text: l } : a));
    },
    [e, t]
  ), r = S.useCallback(
    (s) => {
      t(e.filter((l) => l.id !== s));
    },
    [e, t]
  ), i = S.useCallback(
    (s, l) => {
      const a = e.findIndex((m) => m.id === s);
      if (a < 0) return;
      const c = a + l;
      if (c < 0 || c >= e.length) return;
      const f = e.slice(), [p] = f.splice(a, 1);
      f.splice(c, 0, p), t(f);
    },
    [e, t]
  ), o = S.useCallback(
    (s) => {
      const l = { id: Zp(), text: "" };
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
      const a = Yp(s.text || "");
      return /* @__PURE__ */ u.jsxs("div", { style: Bv, children: [
        /* @__PURE__ */ u.jsx("span", { style: Hv, children: String(l + 1).padStart(2, "0") }),
        /* @__PURE__ */ u.jsx("span", { style: Uv(a), "aria-label": `Statement kind ${a}`, children: Qv(a) }),
        /* @__PURE__ */ u.jsx("div", { children: /* @__PURE__ */ u.jsx(
          Ov,
          {
            kind: a,
            text: s.text,
            onChange: (c) => n(s.id, c)
          }
        ) }),
        /* @__PURE__ */ u.jsxs("div", { style: Vv, children: [
          /* @__PURE__ */ u.jsx(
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
          /* @__PURE__ */ u.jsx(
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
          /* @__PURE__ */ u.jsx(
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
          /* @__PURE__ */ u.jsx(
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
    /* @__PURE__ */ u.jsx(
      "button",
      {
        type: "button",
        style: Kv,
        onClick: () => o(null),
        children: "+ Add statement"
      }
    )
  ] });
}
let Hi = null, Xl = null;
function qv(e) {
  Xl = e.endsWith("/") ? e : e + "/";
}
function Gv() {
  if (Xl) return Xl;
  const e = document.querySelectorAll(
    'script[src*="assets/demos/bundle.js"]'
  );
  return e.length > 0 ? new URL("../nb-engine/", e[e.length - 1].src).href : new URL("assets/nb-engine/", document.baseURI).href;
}
function Zv() {
  return Hi || (Hi = (async () => {
    try {
      const e = Gv(), n = await new Function("u", "return import(u)")(e + "nb_engine_wasm.js");
      return await n.default(e + "nb_engine_wasm_bg.wasm"), n;
    } catch (e) {
      return console.warn("[nbEngine] failed to load the engine", e), null;
    }
  })(), Hi);
}
async function Xp() {
  const e = await Zv();
  return e ? new e.WasmEngine() : null;
}
function Fo(e) {
  const t = JSON.parse(e);
  return t.error ? { error: t.error } : { result: t.result };
}
const Xv = "demo/app";
class Ui extends Error {
  constructor(t) {
    super(`[${t.code}] ${t.message}`), this.payload = t;
  }
}
class Jv {
  constructor() {
    this.engine = null, this.listeners = /* @__PURE__ */ new Set(), this.projectId = null, this.revision = null;
  }
  /** Resolves once the engine is loaded; false if the wasm failed to load
   *  (callers then fall back to the regex extractor). */
  async ready() {
    return this.engine ? !0 : (this.engine = await Xp(), this.engine != null);
  }
  /** Subscribe to notifications drained by every request. */
  onNotification(t) {
    return this.listeners.add(t), () => this.listeners.delete(t);
  }
  /** Opens `files` (path → text) as the project, replacing the open one. */
  async openFiles(t, n = Xv) {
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
let ey = null, Vi = null;
function ty() {
  return Vi || (Vi = (async () => {
    const e = new Jv();
    if (!await e.ready()) return null;
    try {
      return await e.initialize(), await e.openFiles({}), ey = e, e;
    } catch (t) {
      return console.warn("[WasmKbClient] handshake failed", t), null;
    }
  })(), Vi);
}
async function ny(e, t) {
  const n = {};
  for (const s of t) n[s.path] = s.content;
  await e.openFiles(n);
  const r = await e.kbRender(), i = [];
  for (const s of r.nodes) {
    if (s.kind !== "function") continue;
    const l = n[s.span.file];
    if (l === void 0) continue;
    const a = ry(s, s.span.file, l);
    a && i.push(a);
  }
  const o = new Map(t.map((s, l) => [s.path, l]));
  return i.sort((s, l) => o.get(s.file) - o.get(l.file) || s.span.start - l.span.start);
}
function ry(e, t, n) {
  if (!e.name) return null;
  const r = e.span, i = r.start.offset, o = r.end.offset, s = n.slice(i, o), l = s.indexOf("{");
  if (l < 0) return null;
  const a = iy(s, l);
  if (a < 0) return null;
  const c = s.slice(l + 1, a).trim(), f = s.slice(0, l).trim(), p = f.replace(/^(public\s+|private\s+|isolated\s+|transactional\s+|remote\s+|resource\s+)+/, "").trim(), m = oy(f);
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
function iy(e, t) {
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
function oy(e) {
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
}, sy = {
  marginBottom: 22
}, ly = {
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
}, ay = {
  display: "flex",
  flexWrap: "wrap",
  gap: 12
}, cy = (e) => ({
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
}), uy = {
  fontWeight: 700
}, Hs = {
  fontSize: 11,
  color: "var(--bviz-ink-muted)"
}, dy = {
  flex: "1 0 100%",
  border: "1.5px solid var(--bviz-accent)",
  borderRadius: 12,
  background: "var(--bviz-surface)",
  padding: "14px 18px",
  marginTop: 4,
  boxShadow: "0 4px 14px rgba(0,0,0,0.08)"
}, fy = {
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
}, py = {
  position: "absolute",
  inset: 0,
  background: "rgba(0, 0, 0, 0.45)",
  borderRadius: 8,
  zIndex: 1,
  animation: "mv2-fade 140ms"
}, hy = {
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
}, my = {
  padding: "12px 18px",
  borderBottom: "1px solid var(--bviz-border)",
  background: "var(--bviz-surface-alt)",
  display: "flex",
  alignItems: "center",
  gap: 12,
  fontFamily: "var(--bviz-mono)"
}, gy = {
  flex: 1,
  overflow: "auto",
  padding: "14px 18px"
}, vy = {
  padding: "8px 18px",
  borderTop: "1px solid var(--bviz-border)",
  background: "var(--bviz-surface-alt)",
  fontSize: 11,
  color: "var(--bviz-ink-muted)",
  fontStyle: "italic"
}, Ru = (e) => `${e.file}::${e.name}`;
function yy({ files: e, onPatchBody: t }) {
  const n = S.useMemo(() => {
    const E = [];
    for (const b of e)
      E.push(...Qp(b.path, b.content));
    return E;
  }, [e]), [r, i] = S.useState(null), [o, s] = S.useState("regex"), [l, a] = S.useState(null);
  S.useEffect(() => {
    let E = !1;
    return (async () => {
      try {
        const b = await ty();
        if (!b) {
          E || (i(null), s("regex"), a(
            "engine wasm failed to load"
          ));
          return;
        }
        const z = await ny(b, e);
        if (E) return;
        i(z), s("kb"), a(null);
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
  const c = r ?? n, [f, p] = S.useState(null), [m, y] = S.useState(null), [C, k] = S.useState([]), [j, d] = S.useState(!1), h = S.useMemo(
    () => c.find((E) => Ru(E) === m) ?? null,
    [c, m]
  );
  S.useEffect(() => {
    h && (j || k(Lu(di(h.body))));
  }, [h, j]), S.useEffect(() => {
    if (!m) return;
    const E = (b) => {
      b.key === "Escape" && (j && !window.confirm("Discard your unsaved low-code edits?") || (y(null), d(!1)));
    };
    return window.addEventListener("keydown", E), () => window.removeEventListener("keydown", E);
  }, [m, j]);
  const v = S.useMemo(() => {
    const E = /* @__PURE__ */ new Map();
    for (const b of c) {
      const z = E.get(b.file) ?? [];
      z.push(b), E.set(b.file, z);
    }
    return E;
  }, [c]);
  if (c.length === 0)
    return /* @__PURE__ */ u.jsx("div", { style: Pu, children: /* @__PURE__ */ u.jsx(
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
    b ? (p(E), y(E)) : (p((z) => z === E ? null : E), y(null));
  };
  return /* @__PURE__ */ u.jsxs("div", { style: Pu, children: [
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
    [...v.entries()].map(([E, b]) => /* @__PURE__ */ u.jsxs("div", { style: sy, children: [
      /* @__PURE__ */ u.jsxs("div", { style: ly, children: [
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
      /* @__PURE__ */ u.jsx("div", { style: ay, children: b.map((z) => {
        const N = Ru(z), M = f === N;
        return /* @__PURE__ */ u.jsxs(
          "div",
          {
            style: { display: "flex", flexWrap: "wrap", flex: M ? "1 0 100%" : "0 0 auto", gap: 10 },
            children: [
              /* @__PURE__ */ u.jsxs(
                "button",
                {
                  type: "button",
                  style: cy(M),
                  onClick: () => x(N, !1),
                  onDoubleClick: () => x(N, !0),
                  title: z.signature,
                  "aria-expanded": M,
                  children: [
                    /* @__PURE__ */ u.jsxs("span", { style: uy, children: [
                      z.modifiers.includes("public") && /* @__PURE__ */ u.jsx("span", { style: { color: "var(--bviz-accent)" }, children: "pub " }),
                      z.name,
                      "()"
                    ] }),
                    /* @__PURE__ */ u.jsx("span", { style: Hs, children: z.signature.replace(/^function\s+/, "") })
                  ]
                }
              ),
              M && /* @__PURE__ */ u.jsxs("div", { style: dy, children: [
                /* @__PURE__ */ u.jsxs("header", { style: fy, children: [
                  /* @__PURE__ */ u.jsxs("span", { children: [
                    /* @__PURE__ */ u.jsx("span", { style: { color: "var(--bviz-ink-muted)" }, children: "function " }),
                    /* @__PURE__ */ u.jsx("strong", { children: z.name })
                  ] }),
                  /* @__PURE__ */ u.jsx("span", { style: Hs, children: z.signature.replace(/^function\s+/, "").replace(z.name, "").trim() }),
                  /* @__PURE__ */ u.jsxs("div", { style: $u, children: [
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
                /* @__PURE__ */ u.jsx(Sv, { body: z.body })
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
          style: py,
          onClick: () => {
            j && !window.confirm("Discard your unsaved low-code edits?") || (y(null), d(!1));
          },
          "aria-hidden": !0
        }
      ),
      /* @__PURE__ */ u.jsxs("section", { style: hy, role: "dialog", "aria-label": `Edit ${h.name}`, children: [
        /* @__PURE__ */ u.jsxs("header", { style: my, children: [
          /* @__PURE__ */ u.jsxs("span", { children: [
            /* @__PURE__ */ u.jsx("span", { style: { color: "var(--bviz-ink-muted)" }, children: "editing " }),
            /* @__PURE__ */ u.jsx("strong", { children: h.name }),
            /* @__PURE__ */ u.jsxs("span", { style: Hs, children: [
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
          /* @__PURE__ */ u.jsxs("div", { style: $u, children: [
            /* @__PURE__ */ u.jsx(
              "button",
              {
                type: "button",
                style: Cr,
                onClick: () => {
                  h && (k(Lu(di(h.body))), d(!1));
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
                  !h || !t || (t(h, Wv(C)), d(!1));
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
        /* @__PURE__ */ u.jsxs("div", { style: gy, children: [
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
            Yv,
            {
              draft: C,
              onChange: (E) => {
                k(E), d(!0);
              }
            }
          )
        ] }),
        /* @__PURE__ */ u.jsx("div", { style: vy, children: t ? "Edit each statement, reorder with ▲▼, or use + to add a new line. Click Save to splice the rebuilt body back into the source. Block statements (if / while / etc.) are kept as raw text — structured form-field editing for each kind lands in M4." : "Read-only: the parent did not pass an onPatchBody callback." })
      ] })
    ] })
  ] });
}
const xy = {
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
function by(e = "web") {
  return xy[e].map((t) => ({ ...t }));
}
function wy(e, t, n, r = "web") {
  return {
    getNativeBindingCapabilities: () => by(r),
    createNativeBinding(i) {
      const o = ky(e(), i);
      return o.files && t(o.files), o;
    },
    openNativeBindingSource: n
  };
}
function ky(e, t) {
  const n = nh(t.functionName, "nativeFunction"), r = t.params.trim(), i = t.returnType.trim() || "int", o = eh(e), s = Sy(o, n), l = t.targetFile || Dy(e), a = Cy(t.language, n), c = t.language !== "ts" ? t.language : void 0, f = zy(n, r, i, s, c);
  let p = Tn(e, l, (m, y) => {
    const C = jy(m), k = y && C.trim().length > 0 ? C.endsWith(`
`) ? `
` : `

` : "";
    return C + k + f;
  });
  return t.language === "rust" ? (p = Us(p, "rust"), p = th(p, "rustbind/Cargo.toml", Ny(o)), p = Tn(p, a, (m, y) => Ki(m, My(s, r, i), y))) : t.language === "c" ? (p = Us(p, "c"), p = Tn(p, a, (m, y) => Ki(m, Ty(s, r, i, !y), y))) : t.language === "js" ? (p = Us(p, "js"), p = Tn(p, a, (m, y) => Ki(m, Ly(n, s, r), y))) : p = Tn(p, a, (m, y) => Ki(m, $y(n, s, r, i), y)), { files: p, ballerinaFile: l, nativeSourcePath: a, symbol: s };
}
function Sy(e, t) {
  return `bal_${e.replace(/\./g, "_")}_${rh(t)}`;
}
function Cy(e, t) {
  const n = rh(t);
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
function Ey(e, t, n) {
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
function zy(e, t, n, r, i) {
  const o = n === "()" ? "" : ` returns ${n}`, s = i ? `, lang: "${i}"` : "";
  return `public function ${e}(${t})${o} = @runtime:bindFunction { name: "${r}"${s} } external;
`;
}
function jy(e) {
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
function Ny(e) {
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
function My(e, t, n) {
  const r = Jp(t, "rust").join(", "), i = Ry(n), o = _y(n);
  return `#[no_mangle]
pub extern "C" fn ${e}(${r})${i} {
${o}}
`;
}
function Ty(e, t, n, r) {
  const i = Jp(t, "c").join(", ") || "void", o = Iy(n), s = Ay(n);
  return `${r ? `#include <stdint.h>

` : ""}${o} ${e}(${i}) {
${s}}
`;
}
function Ly(e, t, n) {
  const r = Ja(n).join(", ");
  return `export function ${e}(${r}) {
  // Native binding symbol: ${t}
  return 0;
}
`;
}
function Py(e) {
  const t = e.replace(/\./g, "-");
  return JSON.stringify({ name: `${t}-jsbind`, version: "0.1.0", type: "module", main: "dist/index.js", scripts: { build: 'node --input-type=module -e "" || npx esbuild src/index.js --bundle --outdir=dist --platform=node' } }, null, 2) + `
`;
}
function $y(e, t, n, r) {
  const i = Ja(n).map((o) => `${o}: unknown`).join(", ");
  return `export function ${e}(${i}): ${Iu(r)} {
  // Native binding symbol: ${t}
  return 0 as ${Iu(r)};
}
`;
}
function Jp(e, t) {
  return Ja(e).map((n) => `${t === "rust" ? `${n}: i64` : `int64_t ${n}`}`);
}
function Ja(e) {
  return e.trim() ? e.split(",").map((t, n) => {
    const i = t.trim().replace(/=.*/, "").trim().split(/\s+/);
    return nh(i[i.length - 1] || `arg${n + 1}`, `arg${n + 1}`);
  }) : [];
}
function Ry(e) {
  return e === "()" ? "" : " -> i64";
}
function _y(e) {
  return e === "()" ? `    // TODO: implement native logic.
` : `    // TODO: implement native logic.
    0
`;
}
function Iy(e) {
  return e === "()" ? "void" : "int64_t";
}
function Ay(e) {
  return e === "()" ? `    /* TODO: implement native logic. */
` : `    /* TODO: implement native logic. */
    return 0;
`;
}
function Iu(e) {
  return e === "()" ? "void" : e === "int" || e === "float" || e === "decimal" ? "number" : e === "boolean" ? "boolean" : e === "string" ? "string" : "unknown";
}
function eh(e) {
  var r, i;
  const t = (r = e.find((o) => /(^|\/)Ballerina\.toml$/i.test(o.path))) == null ? void 0 : r.content, n = (i = t == null ? void 0 : t.match(/^\s*name\s*=\s*"([^"]+)"/m)) == null ? void 0 : i[1];
  return Fy(n || "main");
}
function Dy(e) {
  var t;
  return e.some((n) => n.path === "functions.bal") ? "functions.bal" : e.some((n) => n.path === "main.bal") ? "main.bal" : ((t = e.find((n) => /\.bal$/i.test(n.path))) == null ? void 0 : t.path) || "main.bal";
}
function th(e, t, n) {
  return e.some((r) => r.path === t) ? e : [...e, { path: t, content: n }];
}
function Tn(e, t, n) {
  const r = e.findIndex((i) => i.path === t);
  return r < 0 ? [...e, { path: t, content: n("", !1) }] : e.map((i, o) => o === r ? { ...i, content: n(i.content, !0) } : i);
}
function Us(e, t) {
  var i;
  const n = ((i = e.find((o) => /(^|\/)Ballerina\.toml$/i.test(o.path))) == null ? void 0 : i.path) || "Ballerina.toml";
  let r = Tn(e, n, (o) => Oy(o, t));
  return t === "js" && (r = th(r, "jsbind/package.json", Py(eh(e)))), r;
}
function Oy(e, t) {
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
function nh(e, t) {
  return e.trim().replace(/[^A-Za-z0-9_]/g, "_").replace(/^[^A-Za-z_]+/, "") || t;
}
function Fy(e) {
  return e.trim().replace(/[^A-Za-z0-9_.]/g, "_").replace(/^\.+|\.+$/g, "") || "main";
}
function rh(e) {
  return e.replace(/([a-z0-9])([A-Z])/g, "$1_$2").replace(/[^A-Za-z0-9]+/g, "_").replace(/^_+|_+$/g, "").toLowerCase() || "native_function";
}
const Au = /(^|\n)\s*((?:public\s+|isolated\s+|transactional\s+)*)service\s+(?:([A-Za-z_][\w]*)\s*\/)?\s*(\/(?:[\w\-./]*)?)\s*on\s+([^{]+)\{/g, Du = /(^|\n)\s*(?:public\s+)?listener\s+([A-Za-z_][\w]*(?::[A-Za-z_][\w]*)?)\s+([A-Za-z_][\w]*)\s*=\s*([^;]+);/g, ih = /new\s+([A-Za-z_][\w]*(?::[A-Za-z_][\w]*)?)\s*\(([^)]*)\)/, Wy = /^#\s+(.+)$/m;
function oh(e) {
  const t = e.trim();
  return t ? t.split(",")[0].trim() : "";
}
function By(e) {
  const t = [];
  return /secureSocket|tls|ssl/i.test(e) && t.push("tls"), /auth/i.test(e) && t.push("auth"), /httpVersion/i.test(e) && t.push("http"), t;
}
function Hy(e, t) {
  return t ? `${e} ${t}` : e;
}
function Uy(e, t) {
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
    const a = l.match(ih);
    if (a) {
      const c = a[1], f = a[2] ?? "";
      n.push({
        source: "inline",
        label: Hy(c, oh(f))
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
function Vy(e, t) {
  for (const n of t)
    if (n.span.file === e.file && n.span.start < e.bodySpan.start && e.bodySpan.start < n.span.end)
      return n;
}
function Ky(e, t, n, r) {
  Du.lastIndex = 0;
  let i;
  for (; (i = Du.exec(t)) !== null; ) {
    const o = i[2], s = i[3], a = i[4].trim().match(ih), c = a ? oh(a[2] ?? "") : "", f = a ? By(a[2] ?? "") : [], p = i.index + i[1].length, m = i.index + i[0].length, y = {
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
function Qy(e, t, n, r, i) {
  Au.lastIndex = 0;
  let o;
  for (; (o = Au.exec(t)) !== null; ) {
    const s = (o[2] ?? "").trim().split(/\s+/).filter(Boolean), l = o[3] || void 0, a = o[4] || "/", c = o[5].trim(), f = o.index + o[1].length, p = o.index + o[0].length - 1;
    let m = 1, y = p + 1;
    for (; y < t.length && m > 0; y++) {
      const j = t[y];
      j === "{" ? m++ : j === "}" && m--;
    }
    const C = y, k = Uy(c, n);
    for (let j = 0; j < k.length; j++) {
      const d = k[j];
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
      attached: k,
      qualifiers: s,
      methods: [],
      span: { file: e, start: f, end: C }
    });
  }
}
function Qi(e) {
  return /\.md$/i.test(e);
}
function Yy(e, t) {
  const n = t.match(Wy);
  return n ? n[1].trim() : e.replace(/^.*\//, "");
}
function qy(e) {
  const t = [], n = /* @__PURE__ */ new Map(), r = [], i = [], o = [], s = [];
  for (const m of e)
    Qi(m.path) || Ky(m.path, m.content, r, n);
  for (const m of e)
    Qi(m.path) || Qy(
      m.path,
      m.content,
      n,
      t,
      i
    );
  for (const m of e)
    if (!Qi(m.path))
      for (const y of Qp(m.path, m.content)) {
        const C = Vy(y, t), k = {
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
          nativeLanguage: y.external ? _u(e, y.nativeSymbol) : void 0,
          nativeSourcePath: y.external ? Ey(e, _u(e, y.nativeSymbol), y.nativeSymbol) : void 0
        };
        o.push(k), C && C.methods.push(k.id);
      }
  for (const m of e)
    Qi(m.path) && s.push({
      id: tr("doc", m.path),
      kind: "doc",
      path: m.path,
      title: Yy(m.path, m.content),
      markdown: m.content,
      renderMode: "card"
    });
  const l = [], a = [...r, ...i];
  for (const m of t)
    for (const y of m.attached) {
      const C = y.source === "inline" ? y.name : tr("listener", m.span.file, y.name ?? ""), k = a.find((j) => j.id === C);
      k && l.push({ kind: "listener-attach", from: k.id, to: m.id });
    }
  const c = /* @__PURE__ */ new Map();
  for (const m of o) c.set(m.name, m);
  const f = /\b([A-Za-z_][\w]*)\s*\(/g;
  for (const m of o) {
    const y = di(m.body);
    f.lastIndex = 0;
    let C;
    const k = /* @__PURE__ */ new Set();
    for (; (C = f.exec(m.body)) !== null; ) {
      const j = C[1];
      if (j === m.name || k.has(j)) continue;
      const d = c.get(j);
      if (!d) continue;
      k.add(j);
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
const sh = (...e) => e.filter((t, n, r) => !!t && t.trim() !== "" && r.indexOf(t) === n).join(" ").trim();
/**
 * @license lucide-react v1.14.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const Gy = (e) => e.replace(/([a-z0-9])([A-Z])/g, "$1-$2").toLowerCase();
/**
 * @license lucide-react v1.14.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const Zy = (e) => e.replace(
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
  const t = Zy(e);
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
const Xy = (e) => {
  for (const t in e)
    if (t.startsWith("aria-") || t === "role" || t === "title")
      return !0;
  return !1;
}, Jy = S.createContext({}), e1 = () => S.useContext(Jy), t1 = S.forwardRef(
  ({ color: e, size: t, strokeWidth: n, absoluteStrokeWidth: r, className: i = "", children: o, iconNode: s, ...l }, a) => {
    const {
      size: c = 24,
      strokeWidth: f = 2,
      absoluteStrokeWidth: p = !1,
      color: m = "currentColor",
      className: y = ""
    } = e1() ?? {}, C = r ?? p ? Number(n ?? f) * 24 / Number(t ?? c) : n ?? f;
    return S.createElement(
      "svg",
      {
        ref: a,
        ...Vs,
        width: t ?? c ?? Vs.width,
        height: t ?? c ?? Vs.height,
        stroke: e ?? m,
        strokeWidth: C,
        className: sh("lucide", y, i),
        ...!o && !Xy(l) && { "aria-hidden": "true" },
        ...l
      },
      [
        ...s.map(([k, j]) => S.createElement(k, j)),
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
  const n = S.forwardRef(
    ({ className: r, ...i }, o) => S.createElement(t1, {
      ref: o,
      iconNode: t,
      className: sh(
        `lucide-${Gy(Ou(e))}`,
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
const n1 = [["path", { d: "m6 9 6 6 6-6", key: "qrunsl" }]], Fu = yt("chevron-down", n1);
/**
 * @license lucide-react v1.14.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const r1 = [["path", { d: "m9 18 6-6-6-6", key: "mthhwq" }]], i1 = yt("chevron-right", r1);
/**
 * @license lucide-react v1.14.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const o1 = [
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
], lh = yt("eye-off", o1);
/**
 * @license lucide-react v1.14.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const s1 = [
  [
    "path",
    {
      d: "M2.062 12.348a1 1 0 0 1 0-.696 10.75 10.75 0 0 1 19.876 0 1 1 0 0 1 0 .696 10.75 10.75 0 0 1-19.876 0",
      key: "1nclc0"
    }
  ],
  ["circle", { cx: "12", cy: "12", r: "3", key: "1v7zrd" }]
], ah = yt("eye", s1);
/**
 * @license lucide-react v1.14.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const l1 = [
  ["circle", { cx: "12", cy: "12", r: "10", key: "1mglay" }],
  ["path", { d: "M12 16v-4", key: "1dtifu" }],
  ["path", { d: "M12 8h.01", key: "e9boi3" }]
], a1 = yt("info", l1);
/**
 * @license lucide-react v1.14.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const c1 = [
  ["path", { d: "M15 3h6v6", key: "1q9fwt" }],
  ["path", { d: "m21 3-7 7", key: "1l2asr" }],
  ["path", { d: "m3 21 7-7", key: "tjx5ai" }],
  ["path", { d: "M9 21H3v-6", key: "wtvkvv" }]
], u1 = yt("maximize-2", c1);
/**
 * @license lucide-react v1.14.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const d1 = [["path", { d: "M5 12h14", key: "1ays0h" }]], f1 = yt("minus", d1);
/**
 * @license lucide-react v1.14.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const p1 = [
  [
    "path",
    {
      d: "M21.174 6.812a1 1 0 0 0-3.986-3.987L3.842 16.174a2 2 0 0 0-.5.83l-1.321 4.352a.5.5 0 0 0 .623.622l4.353-1.32a2 2 0 0 0 .83-.497z",
      key: "1a8usu"
    }
  ],
  ["path", { d: "m15 5 4 4", key: "1mk7zo" }]
], h1 = yt("pencil", p1);
/**
 * @license lucide-react v1.14.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const m1 = [
  ["path", { d: "M5 12h14", key: "1ays0h" }],
  ["path", { d: "M12 5v14", key: "s699le" }]
], g1 = yt("plus", m1);
/**
 * @license lucide-react v1.14.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const v1 = [
  ["path", { d: "M10 11v6", key: "nco0om" }],
  ["path", { d: "M14 11v6", key: "outv1u" }],
  ["path", { d: "M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6", key: "miytrc" }],
  ["path", { d: "M3 6h18", key: "d0wm0j" }],
  ["path", { d: "M8 6V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2", key: "e791ji" }]
], y1 = yt("trash-2", v1), fi = {
  icons: {
    collapse: /* @__PURE__ */ u.jsx(Fu, { size: 12 }),
    expand: /* @__PURE__ */ u.jsx(i1, { size: 12 }),
    hide: /* @__PURE__ */ u.jsx(lh, { size: 12 }),
    show: /* @__PURE__ */ u.jsx(ah, { size: 12 }),
    edit: /* @__PURE__ */ u.jsx(h1, { size: 12 }),
    delete: /* @__PURE__ */ u.jsx(y1, { size: 12 }),
    info: /* @__PURE__ */ u.jsx(a1, { size: 14 }),
    navChevron: /* @__PURE__ */ u.jsx(Fu, { size: 11 }),
    zoomOut: /* @__PURE__ */ u.jsx(f1, { size: 11 }),
    zoomIn: /* @__PURE__ */ u.jsx(g1, { size: 11 }),
    fitToScreen: /* @__PURE__ */ u.jsx(u1, { size: 11 })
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
}, ch = S.createContext(fi);
function nn() {
  return S.useContext(ch);
}
const ec = /* @__PURE__ */ new Map();
function ln(e) {
  ec.set(e.kind, e);
}
function an(e) {
  return ec.get(e);
}
function x1() {
  return Array.from(ec.values());
}
function b1(e, t, n) {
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
function w1(e, t, n) {
  return b1(e, `public function ${t}() returns error? {

}
`, n);
}
function k1(e, t) {
  const n = t.replace(/[^a-zA-Z0-9_-]/g, "_").toLowerCase();
  let r = `docs/${n}.md`;
  return e.some((i) => i.path === r) && (r = `docs/${n}_${Date.now()}.md`), [...e, { path: r, content: `# ${t}

Add your documentation here.
` }];
}
let Wu = !1;
function S1() {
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
      stubGenerator: w1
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
      stubGenerator: k1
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
function C1(e) {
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
    const k = t.split(/\s+/).filter(Boolean);
    let j = "", d = !1;
    for (const N of k) {
      let M = N.replace(/[^a-zA-Z0-9_]/g, (T) => `\\${T}`);
      if (d) {
        const T = M.search(/[a-zA-Z]/);
        T >= 0 ? j += M.slice(0, T) + M[T].toUpperCase() + M.slice(T + 1) : j += M;
      } else {
        if (M = M.replace(/^\d+/, ""), !M) continue;
        const T = M.search(/[a-zA-Z]/);
        T >= 0 ? j += M.slice(0, T) + M[T].toLowerCase() + M.slice(T + 1) : j += M, d = !0;
      }
    }
    if (!j) return n;
    const h = j.replace(/\\(.)/g, "$1"), v = /^\d/.test(j), x = Ks.has(h), E = Bu.has(h), b = v || x, z = b ? `'${j}` : j;
    return {
      displayName: h,
      sourceRef: z,
      isQuoted: b,
      isKeyword: x,
      isContextDependentKeyword: E,
      hadSpecialChars: !0,
      isEmpty: !1
    };
  }
  const s = [];
  for (const k of t.split(/\s+/)) {
    if (!k) continue;
    const j = k.split(/[^a-zA-Z0-9]+/).filter(Boolean);
    for (const d of j) s.push(d);
  }
  if (!s.length) return n;
  let l = "", a = !1;
  for (const k of s)
    /^\d+$/.test(k) ? a && (l += k) : a ? l += k.charAt(0).toUpperCase() + k.slice(1).toLowerCase() : (l += k.charAt(0).toLowerCase() + k.slice(1).toLowerCase(), a = !0);
  if (!l) return n;
  const c = Ks.has(l), f = Bu.has(l), p = /^\d/.test(l), m = c || p, y = m ? `'${l}` : l;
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
function E1(e) {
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
function z1() {
  let e = document.getElementById("bviz-dialog-root");
  return e || (e = document.createElement("div"), e.id = "bviz-dialog-root", e.style.cssText = "position:fixed;inset:0;pointer-events:none;z-index:2147483647", document.body.appendChild(e)), e;
}
function j1(e, t = []) {
  const n = S.useMemo(() => C1(e), [e]), r = S.useMemo(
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
function N1({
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
      e.hadSpecialChars && /* @__PURE__ */ u.jsx(Hu, { text: "has special chars", scheme: "special" })
    ] }),
    (e.isQuoted || e.hadSpecialChars) && e.sourceRef !== e.displayName && /* @__PURE__ */ u.jsxs("div", { style: r, children: [
      /* @__PURE__ */ u.jsx("span", { style: i, children: "Source code ref" }),
      /* @__PURE__ */ u.jsx("code", { style: { ...o, color: Ln.kwWarn }, children: e.sourceRef }),
      e.isQuoted && /* @__PURE__ */ u.jsx(Hu, { text: "quoted identifier", scheme: "keyword" })
    ] }),
    e.isKeyword && !e.isContextDependentKeyword && /* @__PURE__ */ u.jsxs("div", { style: s(Ln.kwWarn), children: [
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
    e.isContextDependentKeyword && /* @__PURE__ */ u.jsxs("div", { style: s(Ln.kwWarn), children: [
      "ℹ ",
      /* @__PURE__ */ u.jsx("strong", { children: e.displayName }),
      " is a context-dependent keyword. Using it as ",
      /* @__PURE__ */ u.jsx("code", { style: { fontFamily: n }, children: e.sourceRef }),
      " (quoted identifier) avoids ambiguity.",
      l
    ] }),
    e.hadSpecialChars && /* @__PURE__ */ u.jsxs("div", { style: s(Ln.kwWarn), children: [
      "⚠ Special characters are escaped with",
      " ",
      /* @__PURE__ */ u.jsx("code", { style: { fontFamily: n }, children: "\\" }),
      " in the source code reference. Your function will be declared as",
      " ",
      /* @__PURE__ */ u.jsx("code", { style: { fontFamily: n }, children: e.sourceRef }),
      ".",
      l
    ] }),
    t && /* @__PURE__ */ u.jsxs("div", { style: s(Ln.warn), children: [
      "⚠ ",
      /* @__PURE__ */ u.jsx("code", { style: { fontFamily: n }, children: e.sourceRef }),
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
  destinationFiles: c = [],
  defaultDestination: f,
  destinationHelp: p,
  onConfirm: m,
  onCancel: y
}) {
  const { labels: C } = nn(), [k, j] = S.useState(r), [d, h] = S.useState(!1), [v, x] = S.useState(!1), [E, b] = S.useState(f ?? c[0] ?? ""), z = S.useRef(null);
  S.useEffect(() => {
    var D;
    (D = z.current) == null || D.select();
  }, []), S.useEffect(() => {
    const D = (H) => {
      H.key === "Escape" && y();
    };
    return document.addEventListener("keydown", D), () => document.removeEventListener("keydown", D);
  }, [y]);
  const N = o === "describe" ? k : k.trim(), { resolved: M, isConflict: T } = j1(
    o === "describe" ? N : "",
    s
  ), A = o === "name" ? {
    displayName: k.trim(),
    sourceRef: k.trim(),
    isQuoted: !1,
    isKeyword: !1,
    isContextDependentKeyword: !1,
    hadSpecialChars: !1,
    isEmpty: !k.trim()
  } : M, V = o === "name" ? !A.isEmpty && s.includes(A.sourceRef) : T, O = !A.isEmpty, U = () => {
    O && m(A.sourceRef, E || void 0);
  }, I = o === "describe" && !A.isEmpty;
  return Vp.createPortal(
    /* @__PURE__ */ u.jsx(
      "div",
      {
        style: { position: "absolute", inset: 0, background: "rgba(0,0,0,0.38)", display: "flex", alignItems: "center", justifyContent: "center", pointerEvents: "auto" },
        onMouseDown: (D) => {
          D.target === D.currentTarget && y();
        },
        children: /* @__PURE__ */ u.jsxs(
          "div",
          {
            style: { background: "#fff", border: "1px solid var(--bviz-border)", borderRadius: 14, padding: "28px 32px 24px", width: 460, maxWidth: "93vw", boxShadow: "0 12px 48px rgba(0,0,0,0.26)", fontFamily: "system-ui, sans-serif", display: "flex", flexDirection: "column", gap: 16 },
            onKeyDown: (D) => {
              D.key === "Enter" && (D.preventDefault(), U());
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
                      onClick: () => h((D) => !D),
                      style: { marginLeft: "auto", fontSize: 11, fontWeight: 700, width: 18, height: 18, borderRadius: "50%", border: `1.5px solid ${d ? "var(--bviz-accent)" : "var(--bviz-border)"}`, background: d ? "var(--bviz-accent)" : "transparent", color: d ? "#fff" : "var(--bviz-ink-muted)", cursor: "pointer", lineHeight: 1, display: "flex", alignItems: "center", justifyContent: "center", flexShrink: 0 },
                      children: "i"
                    }
                  )
                ] }),
                d && l && /* @__PURE__ */ u.jsxs("div", { style: { marginBottom: 10, padding: "10px 13px", background: "#f0f7ff", borderRadius: 8, border: "1px solid #bbdefb", fontSize: 12, color: Mn.info, lineHeight: 1.6 }, children: [
                  /* @__PURE__ */ u.jsx("strong", { style: { display: "block", marginBottom: 4, fontSize: 12 }, children: a ?? "Naming best practices" }),
                  l
                ] }),
                /* @__PURE__ */ u.jsx(
                  "input",
                  {
                    ref: z,
                    type: "text",
                    value: k,
                    placeholder: i,
                    onChange: (D) => j(D.target.value),
                    style: { display: "block", width: "100%", boxSizing: "border-box", padding: "10px 13px", borderRadius: 8, border: `1.5px solid ${V ? Mn.warn : "var(--bviz-border)"}`, background: "#fff", color: "var(--bviz-ink)", fontSize: 14, fontFamily: "var(--bviz-mono)", outline: "none" },
                    autoFocus: !0,
                    spellCheck: !1,
                    autoComplete: "off"
                  }
                )
              ] }),
              I && /* @__PURE__ */ u.jsx("div", { style: { background: "var(--bviz-surface-alt, #f5f5f5)", borderRadius: 8, padding: "10px 13px" }, children: /* @__PURE__ */ u.jsx(N1, { resolved: A, isConflict: V }) }),
              !I && V && /* @__PURE__ */ u.jsxs("div", { style: { fontSize: 12, color: Mn.warn, fontWeight: 500, marginTop: -8 }, children: [
                "⚠ '",
                A.sourceRef,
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
                      onClick: () => x((D) => !D),
                      style: { fontSize: 11, fontWeight: 700, width: 18, height: 18, borderRadius: "50%", border: `1.5px solid ${v ? "var(--bviz-accent)" : "var(--bviz-border)"}`, background: v ? "var(--bviz-accent)" : "transparent", color: v ? "#fff" : "var(--bviz-ink-muted)", cursor: "pointer", lineHeight: 1, display: "flex", alignItems: "center", justifyContent: "center", flexShrink: 0 },
                      children: "i"
                    }
                  )
                ] }),
                v && p && /* @__PURE__ */ u.jsx("div", { style: { marginBottom: 8, padding: "9px 12px", background: "#f0f7ff", borderRadius: 8, border: "1px solid #bbdefb", fontSize: 12, color: Mn.info, lineHeight: 1.6 }, children: p }),
                /* @__PURE__ */ u.jsx(
                  "select",
                  {
                    value: E,
                    onChange: (D) => b(D.target.value),
                    style: { display: "block", width: "100%", boxSizing: "border-box", padding: "9px 13px", borderRadius: 8, border: "1.5px solid var(--bviz-border)", background: "#fff", color: "var(--bviz-ink)", fontSize: 13, fontFamily: "var(--bviz-mono)", cursor: "pointer", outline: "none" },
                    children: c.map((D) => /* @__PURE__ */ u.jsx("option", { value: D, children: D }, D))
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
                    disabled: !O,
                    style: { padding: "8px 22px", fontSize: 13, fontWeight: 600, borderRadius: 8, cursor: O ? "pointer" : "not-allowed", fontFamily: "inherit", border: `1.5px solid ${V ? Mn.warn : "var(--bviz-accent)"}`, background: V ? Mn.warn : "var(--bviz-accent)", color: "#fff", lineHeight: 1.4, opacity: O ? 1 : 0.5 },
                    children: C.add
                  }
                )
              ] })
            ]
          }
        )
      }
    ),
    z1()
  );
}
const M1 = (e, t, n) => ({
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
  const { icons: k, labels: j } = nn(), d = S.useRef(null), [h, v] = S.useState(t), [x, E] = S.useState(n), [b, z] = S.useState(i), N = S.useRef(t), M = S.useRef(n);
  (N.current !== t || M.current !== n) && (N.current = t, M.current = n, v(t), E(n));
  const T = S.useRef(i);
  T.current !== i && (T.current = i, z(i));
  const A = S.useCallback((w) => {
    let L = w.target;
    for (; L && L !== w.currentTarget; ) {
      if (L.tagName === "BUTTON" || L.tagName === "INPUT" || L.tagName === "SELECT" || L.tagName === "A") return;
      L = L.parentElement;
    }
    w.currentTarget.setPointerCapture(w.pointerId), d.current = { startPx: w.clientX, startPy: w.clientY, origX: h, origY: x }, w.preventDefault();
  }, [h, x]), V = S.useCallback((w) => {
    if (!d.current) return;
    const L = w.clientX - d.current.startPx, R = w.clientY - d.current.startPy, $ = d.current.origX + L, W = d.current.origY + R;
    v($), E(W), c == null || c(e, $, W);
  }, [e, c]), O = S.useCallback((w) => {
    if (!d.current) return;
    const L = w.clientX - d.current.startPx, R = w.clientY - d.current.startPy, $ = d.current.origX + L, W = d.current.origY + R;
    d.current = null, v($), E(W), a(e, $, W);
  }, [e, a]), U = (w) => w.stopPropagation(), I = (w) => {
    w.stopPropagation();
    const L = !b;
    z(L), f(e, L);
  }, D = (w) => {
    w.stopPropagation(), p == null || p(e, s === "ttb" ? "ltr" : "ttb");
  }, H = M1(o, b, o ? void 0 : l);
  return /* @__PURE__ */ u.jsxs(
    "div",
    {
      className: "mv2-no-drag",
      style: { position: "absolute", left: h, top: x, touchAction: "none", userSelect: "none", WebkitUserSelect: "none", paddingBottom: b ? 2 : 0 },
      onPointerDown: A,
      onPointerMove: V,
      onPointerUp: O,
      onPointerCancel: O,
      onDragStart: (w) => {
        w.preventDefault(), w.stopPropagation();
      },
      children: [
        /* @__PURE__ */ u.jsxs("div", { style: H, children: [
          /* @__PURE__ */ u.jsx("span", { style: { flex: 1, overflow: "hidden", textOverflow: "ellipsis", whiteSpace: "nowrap", paddingRight: 4 }, children: r }),
          /* @__PURE__ */ u.jsx(
            "button",
            {
              type: "button",
              style: Er,
              onPointerDown: U,
              onClick: I,
              title: b ? j.expand : j.collapse,
              children: b ? k.expand : k.collapse
            }
          ),
          s && p && /* @__PURE__ */ u.jsx(
            "button",
            {
              type: "button",
              style: Er,
              onPointerDown: U,
              onClick: D,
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
              children: k.show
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
              children: k.hide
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
              children: k.edit
            }
          )
        ] }),
        !b && C
      ]
    }
  );
}
const T1 = {
  padding: "3px 10px",
  fontSize: 11,
  borderRadius: 5,
  border: "1px solid var(--bviz-border)",
  background: "transparent",
  color: "var(--bviz-ink-muted)",
  cursor: "pointer",
  fontFamily: "inherit"
}, L1 = ["Project", "Listeners", "Services", "Business Logic", "Docs", "Meta"];
function P1({
  items: e,
  onNavigate: t
}) {
  const { icons: n, labels: r } = nn(), [i, o] = S.useState(!1), s = S.useRef(null);
  S.useEffect(() => {
    if (!i) return;
    const a = (c) => {
      s.current && !s.current.contains(c.target) && o(!1);
    };
    return document.addEventListener("mousedown", a), () => document.removeEventListener("mousedown", a);
  }, [i]);
  const l = S.useMemo(() => {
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
        style: { ...T1, display: "flex", alignItems: "center", gap: 4 },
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
    }, children: L1.map((a, c) => {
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
              p.hidden ? /* @__PURE__ */ u.jsx(lh, { size: 11, style: { flexShrink: 0, opacity: 0.5 } }) : /* @__PURE__ */ u.jsx(ah, { size: 11, style: { flexShrink: 0, opacity: 0.5 } }),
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
const $1 = `BViz — Ballerina Visual Editor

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
  const { icons: e, labels: t } = nn(), [n, r] = S.useState(!1);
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
      $1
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
}, uh = {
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
function R1(e) {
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
  const n = S.useMemo(() => R1(e.content), [e.content]);
  return /* @__PURE__ */ u.jsxs(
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
        !t && /* @__PURE__ */ u.jsxs("div", { style: nc, children: [
          /* @__PURE__ */ u.jsx("span", { children: "📦" }),
          /* @__PURE__ */ u.jsx("span", { children: "Ballerina.toml" })
        ] }),
        /* @__PURE__ */ u.jsx("div", { style: rc, children: ["name", "org", "version"].map(
          (r) => n[r] && /* @__PURE__ */ u.jsxs("div", { style: { display: "flex", gap: 8, fontSize: 12, alignItems: "baseline" }, children: [
            /* @__PURE__ */ u.jsx("span", { style: { color: "var(--bviz-ink-muted)", minWidth: 54 }, children: r }),
            /* @__PURE__ */ u.jsx("strong", { children: n[r] })
          ] }, r)
        ) })
      ]
    }
  );
}
function Qu({ file: e, compact: t }) {
  var o;
  const n = ((o = e.content.match(/^#\s+(.+)$/m)) == null ? void 0 : o[1]) ?? e.path.replace(/^.*\//, ""), r = e.content.replace(/^#.+$/m, "").trim(), i = r.slice(0, 180) + (r.length > 180 ? "…" : "");
  return /* @__PURE__ */ u.jsxs(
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
        !t && /* @__PURE__ */ u.jsxs("div", { style: nc, children: [
          /* @__PURE__ */ u.jsx("span", { children: "📄" }),
          /* @__PURE__ */ u.jsx("span", { children: e.path.replace(/^.*\//, "") })
        ] }),
        /* @__PURE__ */ u.jsxs("div", { style: rc, children: [
          /* @__PURE__ */ u.jsx("strong", { style: { fontSize: 13, fontFamily: "system-ui, sans-serif" }, children: n }),
          i && /* @__PURE__ */ u.jsx("div", { style: { fontSize: 11, color: "var(--bviz-ink-muted)", fontFamily: "system-ui, sans-serif", lineHeight: 1.5, whiteSpace: "pre-wrap" }, children: i })
        ] })
      ]
    }
  );
}
const _1 = {
  ...tc,
  borderColor: "#43a047",
  borderWidth: 2,
  background: "linear-gradient(180deg,#f1fff3 0%,var(--bviz-surface-alt) 100%)",
  minWidth: 270,
  maxWidth: 380
}, I1 = {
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
  const { whatsNext: i } = nn(), [o, s] = S.useState(null), l = (a, c) => ({
    ...I1,
    background: c && o === a ? "#e8f5e9" : "var(--bviz-surface)",
    opacity: c ? 1 : 0.45,
    cursor: c ? "pointer" : "not-allowed",
    color: c ? "var(--bviz-ink)" : "var(--bviz-ink-muted)",
    transition: "background 0.12s"
  });
  return /* @__PURE__ */ u.jsxs("div", { style: { ..._1, borderRadius: r ? "0 0 10px 10px" : 12, borderTop: r ? "none" : void 0 }, children: [
    !r && /* @__PURE__ */ u.jsxs(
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
          /* @__PURE__ */ u.jsx("span", { children: i.headerEmoji }),
          /* @__PURE__ */ u.jsx("span", { children: i.header })
        ]
      }
    ),
    /* @__PURE__ */ u.jsxs("div", { style: { ...rc, gap: 6, fontFamily: "system-ui, sans-serif" }, children: [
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
            /* @__PURE__ */ u.jsx("span", { style: Qs, children: i.comingSoon })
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
            /* @__PURE__ */ u.jsx("span", { style: Qs, children: i.comingSoon })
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
            /* @__PURE__ */ u.jsx("span", { style: Qs, children: i.comingSoon })
          ]
        }
      )
    ] })
  ] });
}
const A1 = {
  ...xi,
  border: "1.5px dashed var(--bviz-accent)",
  minWidth: 320
}, D1 = {
  display: "flex",
  alignItems: "center",
  gap: 8,
  padding: "6px 8px",
  borderRadius: 8,
  background: "var(--bviz-surface-alt)",
  border: "1px solid var(--bviz-border)"
};
function qu(e) {
  const { labels: t } = nn(), { node: n, methods: r, compact: i } = e;
  return /* @__PURE__ */ u.jsxs("div", { style: { ...A1, borderRadius: i ? "0 0 10px 10px" : 12, borderTop: i ? "none" : void 0 }, "data-node-id": n.id, children: [
    !i && /* @__PURE__ */ u.jsxs("div", { style: ls, children: [
      /* @__PURE__ */ u.jsx("span", { children: "service" }),
      /* @__PURE__ */ u.jsx("span", { style: { color: "var(--bviz-accent)", textTransform: "none" }, children: n.basePath }),
      /* @__PURE__ */ u.jsx("span", { style: { flex: 1 } }),
      n.qualifiers.map((o) => /* @__PURE__ */ u.jsx("span", { style: uh, children: o }, o))
    ] }),
    /* @__PURE__ */ u.jsx("div", { style: as, children: r.length === 0 ? /* @__PURE__ */ u.jsx("span", { style: { color: "var(--bviz-ink-muted)", fontStyle: "italic" }, children: t.noMethods }) : r.map((o) => /* @__PURE__ */ u.jsxs("div", { style: D1, children: [
      /* @__PURE__ */ u.jsx("strong", { style: { color: "var(--bviz-accent)" }, children: o.name }),
      /* @__PURE__ */ u.jsx("span", { style: { color: "var(--bviz-ink-muted)", fontSize: 11 }, children: o.signature.replace(/^function\s+/, "") })
    ] }, o.id)) })
  ] });
}
const O1 = {
  ...xi,
  minWidth: 200
};
function F1({ node: e, compact: t }) {
  return /* @__PURE__ */ u.jsxs("div", { style: { ...O1, borderRadius: t ? "0 0 10px 10px" : 12, borderTop: t ? "none" : void 0 }, "data-node-id": e.id, children: [
    !t && /* @__PURE__ */ u.jsxs("div", { style: ls, children: [
      /* @__PURE__ */ u.jsx("span", { children: "listener" }),
      e.name && /* @__PURE__ */ u.jsx("span", { style: { color: "var(--bviz-ink)", textTransform: "none" }, children: e.name })
    ] }),
    /* @__PURE__ */ u.jsxs("div", { style: as, children: [
      /* @__PURE__ */ u.jsxs("div", { style: { display: "flex", gap: 6, alignItems: "baseline" }, children: [
        /* @__PURE__ */ u.jsx("strong", { children: e.typeLabel }),
        e.bind && /* @__PURE__ */ u.jsx("span", { style: { color: "var(--bviz-ink-muted)" }, children: e.bind })
      ] }),
      e.configChips.length > 0 && /* @__PURE__ */ u.jsx("div", { style: { display: "flex", gap: 4, flexWrap: "wrap" }, children: e.configChips.map((n) => /* @__PURE__ */ u.jsx("span", { style: uh, children: n }, n)) })
    ] })
  ] });
}
const W1 = { ...xi, minWidth: 320 }, B1 = { ...xi, minWidth: 190, width: "100%" }, H1 = {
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
}, dh = {
  display: "flex",
  alignItems: "center",
  gap: 6,
  flexWrap: "wrap"
}, U1 = {
  ...dh,
  alignItems: "flex-start",
  flexDirection: "column",
  flexWrap: "nowrap"
}, V1 = { width: 14, height: 14, borderRadius: "50%", background: "#43a047", flex: "0 0 auto" }, K1 = { width: 14, height: 14, borderRadius: "50%", background: "#1e88e5", flex: "0 0 auto" }, qs = { color: "var(--bviz-ink-muted)", fontFamily: "var(--bviz-mono)" }, zr = {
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
function Q1(e) {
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
const Y1 = {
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
}, q1 = {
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
function G1(e) {
  const { node: t, statements: n, compact: r, orientation: i = "ltr", onOpenNativeSource: o } = e, s = n.slice(0, 6), l = n.length - s.length, a = s.some((C) => C.kind === "return"), c = t.nativeLanguage ? X1(t.nativeLanguage) : "N", f = e0(t.signature, t.name), p = t.external ? B1 : W1, m = i === "ttb", y = m ? "↓" : "→";
  return /* @__PURE__ */ u.jsxs("div", { style: { ...p, borderRadius: r ? "0 0 10px 10px" : 12, borderTop: r ? "none" : void 0 }, "data-node-id": t.id, children: [
    !r && /* @__PURE__ */ u.jsxs("div", { style: H1, children: [
      /* @__PURE__ */ u.jsx("span", { children: "𝒇" }),
      /* @__PURE__ */ u.jsx("span", { style: { color: "var(--bviz-accent)", textTransform: "none" }, children: t.name }),
      /* @__PURE__ */ u.jsx("span", { style: { flex: 1 } }),
      t.qualifiers.map((C) => {
        const k = Z1(C);
        return /* @__PURE__ */ u.jsx("span", { style: q1, title: k.title, children: k.icon }, C);
      })
    ] }),
    /* @__PURE__ */ u.jsxs("div", { style: as, children: [
      f && /* @__PURE__ */ u.jsx("div", { style: { color: "var(--bviz-ink-muted)", fontSize: 11, whiteSpace: "nowrap" }, children: f }),
      t.external ? /* @__PURE__ */ u.jsxs("div", { style: { display: "flex", alignItems: "center", gap: 8, flexWrap: "wrap" }, children: [
        /* @__PURE__ */ u.jsx("span", { style: Q1(t.nativeLanguage), title: J1(t.nativeLanguage), children: c }),
        t.nativeSourcePath && /* @__PURE__ */ u.jsx(
          "button",
          {
            type: "button",
            className: "mv2-no-drag",
            style: { ...Y1, cursor: o ? "pointer" : "not-allowed", opacity: o ? 1 : 0.45 },
            disabled: !o,
            onClick: () => o == null ? void 0 : o(t.nativeSourcePath),
            title: "Open Native Code",
            children: "</>"
          }
        )
      ] }) : /* @__PURE__ */ u.jsxs("div", { style: m ? U1 : dh, children: [
        /* @__PURE__ */ u.jsx("span", { style: V1, title: "Start" }),
        s.map((C, k) => /* @__PURE__ */ u.jsxs(S.Fragment, { children: [
          /* @__PURE__ */ u.jsx("span", { style: qs, children: y }),
          /* @__PURE__ */ u.jsx("span", { style: Ys, title: C.text, children: C.text })
        ] }, k)),
        l > 0 && /* @__PURE__ */ u.jsxs(S.Fragment, { children: [
          /* @__PURE__ */ u.jsx("span", { style: qs, children: y }),
          /* @__PURE__ */ u.jsxs("span", { style: { ...Ys, fontStyle: "italic", color: "var(--bviz-ink-muted)" }, children: [
            "+",
            l,
            " more"
          ] })
        ] }),
        /* @__PURE__ */ u.jsx("span", { style: qs, children: y }),
        a ? /* @__PURE__ */ u.jsx("span", { style: { ...Ys, fontWeight: 700 }, children: "Return" }) : /* @__PURE__ */ u.jsx("span", { style: K1, title: "End" })
      ] })
    ] })
  ] });
}
function Z1(e) {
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
function X1(e) {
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
function J1(e) {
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
function e0(e, t) {
  const n = t.replace(/[.*+?^${}()|[\]\\]/g, "\\$&"), r = e.match(new RegExp(`^function\\s+${n}\\s*\\(([^)]*)\\)\\s*(?:returns\\s+(.+))?$`));
  if (!r) return e.replace(/^function\s+/, "").replace(new RegExp(`^${n}`), "").trim();
  const i = (r[1] ?? "").trim(), o = (r[2] ?? "").trim(), s = [`(${i})`];
  return o && o !== "()" && s.push(`→ ${o}`), s.join(" ");
}
const t0 = {
  ...xi,
  background: "linear-gradient(180deg, #fffdf3 0%, var(--bviz-surface-alt) 100%)",
  minWidth: 240,
  maxWidth: 320
};
function n0({ node: e, compact: t }) {
  const { labels: n } = nn(), r = e.markdown.replace(/^#.+$/m, "").trim().slice(0, 160) + (e.markdown.length > 160 ? "…" : "");
  return /* @__PURE__ */ u.jsxs("div", { style: { ...t0, borderRadius: t ? "0 0 10px 10px" : 12, borderTop: t ? "none" : void 0 }, "data-node-id": e.id, children: [
    !t && /* @__PURE__ */ u.jsxs("div", { style: ls, children: [
      /* @__PURE__ */ u.jsx("span", { children: "doc" }),
      /* @__PURE__ */ u.jsx("span", { style: { color: "var(--bviz-ink)", textTransform: "none" }, children: e.path.replace(/^.*\//, "") })
    ] }),
    /* @__PURE__ */ u.jsxs("div", { style: as, children: [
      /* @__PURE__ */ u.jsx("strong", { children: e.title }),
      /* @__PURE__ */ u.jsx("div", { style: { fontSize: 11, color: "var(--bviz-ink-muted)", whiteSpace: "pre-wrap", fontFamily: "system-ui, sans-serif", lineHeight: 1.5 }, children: r || /* @__PURE__ */ u.jsx("span", { style: { fontStyle: "italic" }, children: n.emptyDocument }) })
    ] })
  ] });
}
const r0 = {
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
}, fh = S.createContext(null);
function i0() {
  const e = S.useContext(fh);
  if (!e) throw new Error("useBVizThemeControl must be used inside BVizThemeProvider");
  return e;
}
function o0({
  children: e,
  initialTheme: t = fi
}) {
  const [n, r] = S.useState(t);
  return /* @__PURE__ */ u.jsx(fh.Provider, { value: { theme: n, setTheme: r }, children: /* @__PURE__ */ u.jsx(ch.Provider, { value: n, children: e }) });
}
const s0 = [
  { code: "en", label: "English", theme: fi },
  { code: "ja", label: "日本語", theme: r0 }
], l0 = {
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
function a0({
  extraLocales: e = [],
  style: t
}) {
  var l;
  const { theme: n, setTheme: r } = i0(), i = [...s0, ...e], o = ((l = i.find((a) => a.theme === n)) == null ? void 0 : l.code) ?? i[0].code, s = (a) => {
    const c = i.find((f) => f.code === a.target.value);
    c && r(c.theme);
  };
  return /* @__PURE__ */ u.jsx(
    "select",
    {
      value: o,
      onChange: s,
      style: { ...l0, ...t },
      title: "Language / 言語",
      "aria-label": "Language selector",
      children: i.map((a) => /* @__PURE__ */ u.jsx("option", { value: a.code, children: a.label }, a.code))
    }
  );
}
S1();
const Gu = {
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
}, c0 = {
  display: "flex",
  flexWrap: "wrap",
  gap: 20,
  alignItems: "flex-start"
}, u0 = {
  display: "flex",
  alignItems: "flex-start",
  gap: 0
}, d0 = {
  display: "flex",
  alignItems: "center",
  alignSelf: "stretch",
  padding: "0 2px",
  flexShrink: 0
}, f0 = { display: "flex", alignItems: "center", gap: 0 }, p0 = { width: 24, height: 2, background: "var(--bviz-border)" }, h0 = {
  width: 0,
  height: 0,
  borderTop: "5px solid transparent",
  borderBottom: "5px solid transparent",
  borderLeft: "7px solid var(--bviz-border)"
}, m0 = {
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
}, ph = 340, g0 = 64, Zu = 25, v0 = 105, y0 = 39, Xu = 12, x0 = 14, Ju = 6, ed = 8, b0 = 16, w0 = 7.2, k0 = 220, Jl = 116, ea = 190, S0 = 118, C0 = 10;
function jr(e) {
  const t = e % 3, n = Math.floor(e / 3);
  return { x: 24 + t * ph, y: 24 + n * 240 };
}
function td(e, t) {
  const n = Math.hypot(t.x - e.x, t.y - e.y), r = Math.max(72, Math.min(S0, n * 0.36)), i = e.x + e.dx * r, o = e.y + e.dy * r, s = t.x + t.dx * r, l = t.y + t.dy * r;
  return `M ${e.x} ${e.y} C ${i} ${o}, ${s} ${l}, ${t.x} ${t.y}`;
}
function E0(e, t, n) {
  return [
    { ...e, x: e.x + n },
    { ...t, x: t.x + n }
  ];
}
function Gs(e, t) {
  return e.get(t) ?? "ltr";
}
function z0(e, t, n, r, i) {
  var c, f;
  const o = Math.max(0, Math.min(n ?? 0, Math.max(0, t.length - 1)));
  let s = e.x + Xu + x0 + Ju * 2 + ed;
  for (let p = 0; p < o; p++)
    s += nd(((c = t[p]) == null ? void 0 : c.text) ?? "") + ed + Ju * 2;
  const l = nd(((f = t[o]) == null ? void 0 : f.text) ?? "");
  if (i === "ttb") {
    const p = r.x >= e.x;
    return {
      x: e.x + Xu + (p ? l : 0),
      y: e.y + v0 + o * y0 + Zu / 2,
      dx: p ? 1 : -1,
      dy: 0
    };
  }
  const a = r.y >= e.y;
  return {
    x: s + l / 2,
    y: e.y + g0 + (a ? Zu : 0),
    dx: 0,
    dy: a ? 1 : -1
  };
}
function j0(e, t, n) {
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
function N0(e, t) {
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
  return Math.min(k0, Math.max(34, e.length * w0 + b0));
}
function M0(e) {
  return e.name === "main" ? `▶️ 𝒇 ${e.name}` : `𝒇 ${e.name}`;
}
function T0({
  files: e,
  onFilesChange: t,
  nodeLayouts: n = [],
  onLayoutChange: r,
  initialZoom: i = 1,
  onZoomChange: o,
  showLanguageSelector: s = !0,
  nativeBindingHost: l
}) {
  return /* @__PURE__ */ u.jsx(o0, { children: /* @__PURE__ */ u.jsx(
    L0,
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
  const i = e.find((d) => d.enabled), [o, s] = S.useState((i == null ? void 0 : i.language) ?? "js"), [l, a] = S.useState("nativeFunction"), [c, f] = S.useState("int n"), [p, m] = S.useState("int"), [y, C] = S.useState(t[0] ?? "main.bal"), k = e.find((d) => d.language === o), j = !!(k != null && k.enabled) && /^[A-Za-z_][A-Za-z0-9_]*$/.test(l.trim());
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
        /* @__PURE__ */ u.jsx("input", { style: qi, value: l, onChange: (d) => a(d.target.value) }),
        /* @__PURE__ */ u.jsx("label", { style: Nr, children: "Parameters" }),
        /* @__PURE__ */ u.jsx("input", { style: qi, value: c, onChange: (d) => f(d.target.value), placeholder: "int n" }),
        /* @__PURE__ */ u.jsx("label", { style: Nr, children: "Return type" }),
        /* @__PURE__ */ u.jsx("input", { style: qi, value: p, onChange: (d) => m(d.target.value), placeholder: "int or ()" }),
        /* @__PURE__ */ u.jsx("label", { style: Nr, children: "Ballerina file" }),
        /* @__PURE__ */ u.jsx("select", { style: qi, value: y, onChange: (d) => C(d.target.value), children: t.map((d) => /* @__PURE__ */ u.jsx("option", { value: d, children: d }, d)) }),
        k && !k.enabled && /* @__PURE__ */ u.jsx("div", { style: { fontSize: 12, color: "var(--bviz-ink-muted)" }, children: k.reason }),
        /* @__PURE__ */ u.jsxs("div", { style: { display: "flex", justifyContent: "flex-end", gap: 8, marginTop: 4 }, children: [
          /* @__PURE__ */ u.jsx("button", { type: "button", style: id, onClick: r, children: "Cancel" }),
          /* @__PURE__ */ u.jsx(
            "button",
            {
              type: "button",
              style: { ...id, background: j ? "var(--bviz-accent)" : "var(--bviz-surface-alt)", color: j ? "#fff" : "var(--bviz-ink-muted)" },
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
}, qi = {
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
function L0({
  files: e,
  onFilesChange: t,
  nodeLayouts: n = [],
  onLayoutChange: r,
  initialZoom: i = 1,
  onZoomChange: o,
  showLanguageSelector: s,
  nativeBindingHost: l
}) {
  const { icons: a, labels: c } = nn(), [f, p] = S.useState(i), m = S.useRef(i);
  m.current !== i && (m.current = i, p(i));
  const y = S.useCallback((g) => {
    const P = Math.min(3, Math.max(0.2, parseFloat(g.toFixed(2))));
    p(P), o == null || o(P);
  }, [o]), C = () => y(f + 0.1), k = () => y(f - 0.1), [j, d] = S.useState(!1), h = S.useRef(null);
  S.useEffect(() => {
    if (!j) return;
    const g = (P) => {
      h.current && !h.current.contains(P.target) && d(!1);
    };
    return document.addEventListener("mousedown", g), () => document.removeEventListener("mousedown", g);
  }, [j]);
  const v = [0.5, 0.75, 1, 1.25, 1.5, 2], x = S.useRef(null), [E, b] = S.useState(!1), z = S.useCallback((g) => {
    var Q, Z;
    const P = g.target;
    if ((Q = P.closest) != null && Q.call(P, ".mv2-no-drag") || (Z = P.closest) != null && Z.call(P, "button")) return;
    const F = on.current;
    F && (F.setPointerCapture(g.pointerId), x.current = { startX: g.clientX, startY: g.clientY, origScrollX: F.scrollLeft, origScrollY: F.scrollTop }, b(!0), g.preventDefault());
  }, []), N = S.useCallback((g) => {
    if (!x.current) return;
    const P = on.current;
    P && (P.scrollLeft = x.current.origScrollX - (g.clientX - x.current.startX), P.scrollTop = x.current.origScrollY - (g.clientY - x.current.startY));
  }, []), M = S.useCallback(() => {
    x.current = null, b(!1);
  }, []), T = S.useCallback((g) => {
    if (!g.ctrlKey && !g.metaKey) return;
    g.preventDefault();
    const P = g.deltaY > 0 ? -0.1 : 0.1;
    p((F) => {
      const Q = Math.min(3, Math.max(0.2, parseFloat((F + P).toFixed(2))));
      return o == null || o(Q), Q;
    });
  }, [o]), A = S.useMemo(() => qy(e), [e]), V = S.useRef(e);
  V.current = e;
  const O = S.useMemo(() => {
    if (l) return l;
    if (t)
      return wy(
        () => V.current,
        t,
        () => {
        },
        "web"
      );
  }, [l, t]), U = A.nodes.filter((g) => g.kind === "service"), I = A.nodes.filter((g) => g.kind === "listener"), D = A.nodes.filter((g) => g.kind === "function"), H = A.nodes.filter((g) => g.kind === "doc"), w = S.useMemo(() => {
    const g = /* @__PURE__ */ new Map();
    for (const P of D) {
      if (!P.ownerService) continue;
      const F = g.get(P.ownerService) ?? [];
      F.push(P), g.set(P.ownerService, F);
    }
    return g;
  }, [D]), L = D.filter((g) => !g.ownerService), R = S.useMemo(() => {
    const g = /* @__PURE__ */ new Map();
    for (const P of D) g.set(P.id, di(P.body));
    return g;
  }, [D]), $ = S.useMemo(() => {
    const g = /* @__PURE__ */ new Map();
    for (const P of U)
      for (const F of P.attached)
        if (F.source === "named" && F.name) {
          const Q = I.find((Z) => Z.name === F.name);
          if (Q) {
            const Z = g.get(Q.id) ?? [];
            Z.push(P), g.set(Q.id, Z);
          }
        }
    return g;
  }, [U, I]), W = S.useMemo(() => {
    const g = /* @__PURE__ */ new Set();
    for (const P of $.values()) for (const F of P) g.add(F.id);
    return g;
  }, [$]), K = U.filter((g) => !W.has(g.id)), q = e.find((g) => /^readme\.md$/i.test(g.path.replace(/^.*\//, ""))), ae = e.find((g) => /^ballerina\.toml$/i.test(g.path.replace(/^.*\//, ""))), Je = q ? H.filter((g) => g.path !== q.path) : H, zn = U.length === 0 && I.length === 0 && D.length === 0 && H.length === 0, Me = S.useRef(new Set(n.filter((g) => g.collapsed).map((g) => g.id))), ve = S.useRef(new Set(n.filter((g) => g.hidden).map((g) => g.id))), hr = S.useRef(new Map(n.filter((g) => g.orientation).map((g) => [g.id, g.orientation]))), [$h, wi] = S.useState(0), lc = n.map((g) => `${g.id}:${g.collapsed ?? 0}:${g.hidden ?? 0}:${g.orientation ?? ""}`).join("|"), ac = S.useRef("");
  ac.current !== lc && (ac.current = lc, Me.current = new Set(n.filter((g) => g.collapsed).map((g) => g.id)), ve.current = new Set(n.filter((g) => g.hidden).map((g) => g.id)), hr.current = new Map(n.filter((g) => g.orientation).map((g) => [g.id, g.orientation])));
  const [Lt, ki] = S.useState(null), rn = S.useRef(null), cc = S.useCallback((g) => {
    rn.current && clearTimeout(rn.current), ki(g), rn.current = setTimeout(() => {
      ki(null), rn.current = null;
    }, 5e3);
  }, []), on = S.useRef(null), Pt = S.useMemo(() => {
    const g = [];
    ae && g.push("project:Ballerina.toml");
    for (const P of I) g.push(P.id);
    for (const P of K) g.push(P.id);
    for (const P of L) g.push(P.id);
    for (const P of H) g.push(P.id);
    return g.push("meta:whats-next"), g;
  }, [ae, I, K, L, H]), Ke = S.useMemo(() => {
    const g = new Map(n.map((F) => [F.id, { x: F.x, y: F.y }])), P = /* @__PURE__ */ new Map();
    return Pt.forEach((F, Q) => {
      P.set(F, g.get(F) ?? jr(Q));
    }), P;
  }, [Pt, n]), [us, uc] = S.useState(/* @__PURE__ */ new Map()), ds = S.useMemo(() => {
    if (us.size === 0) return Ke;
    const g = new Map(Ke);
    for (const [P, F] of us) g.set(P, F);
    return g;
  }, [Ke, us]), lt = S.useCallback((g, P, F) => {
    if (!r) return;
    const Q = F ?? Ke, Z = Pt.map((ne, Te) => {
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
  }, [r, Pt, Ke]), Rh = S.useCallback((g, P, F) => {
    uc((Z) => {
      if (!Z.has(g)) return Z;
      const ne = new Map(Z);
      return ne.delete(g), ne;
    });
    const Q = new Map(Ke);
    Q.set(g, { x: P, y: F }), lt(Me.current, ve.current, Q);
  }, [lt, Ke]), _h = S.useCallback((g, P, F) => {
    uc((Q) => {
      const Z = Q.get(g);
      if (Z && Z.x === P && Z.y === F) return Q;
      const ne = new Map(Q);
      return ne.set(g, { x: P, y: F }), ne;
    });
  }, []), Ih = S.useCallback((g, P) => {
    const F = new Set(Me.current);
    P ? F.add(g) : F.delete(g), Me.current = F, wi((Q) => Q + 1), lt(F, ve.current);
  }, [lt]), Ah = S.useCallback((g) => {
    const P = new Set(ve.current);
    P.add(g), ve.current = P, wi((F) => F + 1), ki((F) => F === g ? null : F), lt(Me.current, P);
  }, [lt]), Dh = S.useCallback((g) => {
    const P = new Set(ve.current);
    P.delete(g), ve.current = P, wi((F) => F + 1), ki(null), rn.current && (clearTimeout(rn.current), rn.current = null), lt(Me.current, P);
  }, [lt]), Oh = S.useCallback((g, P) => {
    const F = new Map(hr.current);
    P === "ltr" ? F.delete(g) : F.set(g, P), hr.current = F, wi((Q) => Q + 1), lt(Me.current, ve.current);
  }, [lt]), dc = S.useCallback((g) => {
    const P = Ke.get(g);
    !P || !on.current || on.current.scrollTo({ left: Math.max(0, P.x * f - 80), top: Math.max(0, P.y * f - 80), behavior: "smooth" });
  }, [Ke, f]), Fh = S.useCallback(() => {
    if (!on.current || Ke.size === 0) return;
    const g = Pt.filter((Ae) => !ve.current.has(Ae));
    if (g.length === 0) return;
    const P = g.map((Ae, Uh) => Ke.get(Ae) ?? jr(Uh)), F = Math.min(...P.map((Ae) => Ae.x)), Q = Math.min(...P.map((Ae) => Ae.y)), Z = Math.max(...P.map((Ae) => Ae.x + 320)), ne = Math.max(...P.map((Ae) => Ae.y + 220)), Te = on.current, Ie = Te.clientWidth - 32, ie = Te.clientHeight - 36 - 32, gs = Math.min(3, Math.max(0.2, Math.min(Ie / (Z - F), ie / (ne - Q)))), jn = parseFloat(gs.toFixed(2));
    p(jn), o == null || o(jn), setTimeout(() => {
      Te.scrollTo({ left: Math.max(0, F * jn - 16), top: Math.max(0, Q * jn - 16), behavior: "smooth" });
    }, 50);
  }, [Ke, Pt, o]), Wh = S.useCallback((g, P) => {
    P && cc(g), dc(g);
  }, [cc, dc]), Bh = S.useMemo(() => {
    const g = [], P = an("project-toml");
    ae && g.push({ id: "project:Ballerina.toml", label: (P == null ? void 0 : P.navLabel(ae)) ?? "⚙️ Project Configuration", category: (P == null ? void 0 : P.navCategory) ?? "Project", hidden: ve.current.has("project:Ballerina.toml") });
    const F = an("listener");
    for (const ie of I) g.push({ id: ie.id, label: (F == null ? void 0 : F.navLabel(ie)) ?? `🔊 ${ie.name ?? "listener"}`, category: (F == null ? void 0 : F.navCategory) ?? "Listeners", hidden: ve.current.has(ie.id) });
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
  }, [ae, I, K, L, Je, q, $h]), [at, fs] = S.useState(null), [fc, mr] = S.useState(!1), Si = S.useMemo(
    () => (O == null ? void 0 : O.getNativeBindingCapabilities()) ?? [],
    [O]
  ), Hh = (g, P) => {
    !t || !(at != null && at.desc.addWizard) || (t(at.desc.addWizard.stubGenerator(e, g, P)), fs(null));
  }, pc = S.useMemo(
    () => x1().filter((g) => g.addWizard).map((g) => ({
      kind: g.kind,
      buttonLabel: g.addWizard.buttonLabel,
      buttonTooltip: g.addWizard.buttonTooltip,
      onAdd: t ? () => fs({ desc: g }) : void 0
    })),
    // Registry is stable at runtime — only re-build when onFilesChange identity changes.
    // eslint-disable-next-line react-hooks/exhaustive-deps
    [t]
  ), ue = at == null ? void 0 : at.desc.addWizard, hc = S.useMemo(() => {
    if (!(ue != null && ue.showDestination)) return [];
    const g = e.filter((F) => /\.bal$/i.test(F.path)).map((F) => F.path), P = "function.bal";
    return g.includes(P) ? [P, ...g.filter((F) => F !== P)] : [P, ...g];
  }, [ue == null ? void 0 : ue.showDestination, e]), mc = S.useMemo(() => {
    const g = e.filter((F) => /\.bal$/i.test(F.path)).map((F) => F.path), P = g.includes("functions.bal") ? "functions.bal" : g.includes("main.bal") ? "main.bal" : g[0];
    return P ? [P, ...g.filter((F) => F !== P)] : ["main.bal"];
  }, [e]), gc = S.useCallback(async (g) => {
    if (!O) return;
    const P = await O.createNativeBinding(g);
    mr(!1), O.openNativeBindingSource(P.nativeSourcePath);
  }, [O]), Ci = ue ? {
    title: ue.dialogTitle,
    label: ue.inputLabel,
    labelExample: ue.inputMode === "describe" && ue.placeholder ? `e.g. ${ue.placeholder}` : void 0,
    defaultValue: ue.computeDefault && ue.computeDefault(e) || ue.defaultValue,
    placeholder: ue.placeholder,
    inputMode: ue.inputMode,
    existingNames: (at == null ? void 0 : at.desc.kind) === "function" ? E1(e) : [],
    namingHelp: ue.inputMode === "describe" ? `Keep it short and descriptive. Use lowercase words separated by spaces — they'll become camelCase automatically. Avoid abbreviations. Numbers are OK at the end (e.g. "step 2"). Special characters will be escaped.` : void 0,
    namingHelpTitle: ue.inputMode === "describe" ? "Naming best practices" : void 0,
    destinationFiles: hc,
    defaultDestination: hc[0],
    destinationHelp: ue.showDestination ? "Select the file to which this function will be added. By default, it will be added to function.bal. If you want to organize your code, you can do so from the Source View." : void 0,
    onConfirm: Hh,
    onCancel: () => fs(null)
  } : null, sn = { onDragEnd: Rh, onDrag: _h, onCollapse: Ih, onOrientationChange: Oh, onHide: Ah, onShow: Dh };
  if (zn)
    return /* @__PURE__ */ u.jsxs("div", { style: { ...Gu, position: "relative" }, children: [
      /* @__PURE__ */ u.jsxs("div", { style: { ...c0, justifyContent: "center", paddingTop: 16, padding: 24 }, children: [
        ae && /* @__PURE__ */ u.jsx(Ku, { file: ae }),
        q && /* @__PURE__ */ u.jsx(Qu, { file: q }),
        /* @__PURE__ */ u.jsx(
          Yu,
          {
            wizards: pc,
            nativeCapabilities: Si,
            onAddNativeBinding: O ? () => mr(!0) : void 0
          }
        )
      ] }),
      /* @__PURE__ */ u.jsx(Vu, {}),
      Ci && /* @__PURE__ */ u.jsx(Uu, { ...Ci }),
      fc && O && /* @__PURE__ */ u.jsx(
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
    ...Pt.map((g, P) => (ds.get(g) ?? jr(P)).y + 240),
    700
  ), hs = Math.max(
    ...Pt.map((g, P) => (ds.get(g) ?? jr(P)).x + ph),
    1e3
  ), xt = (g) => ds.get(g) ?? { x: 0, y: 0 }, bt = (g) => !ve.current.has(g) || Lt === g, ms = hr.current, vc = new Map(D.map((g) => [g.id, g.ownerService ?? g.id])), yc = A.edges.filter((g) => g.kind === "call").map((g) => ({
    id: `${g.from}->${g.to}`,
    fromFunction: g.from,
    statementIndex: g.statementIndex,
    from: vc.get(g.from),
    to: vc.get(g.to)
  })).filter(
    (g) => !!(g.from && g.to && g.from !== g.to && bt(g.from) && bt(g.to))
  );
  return /* @__PURE__ */ u.jsxs("div", { style: { ...Gu, padding: 0, overflow: "hidden", display: "flex", flexDirection: "column" }, children: [
    /* @__PURE__ */ u.jsxs("div", { style: m0, children: [
      /* @__PURE__ */ u.jsx(P1, { items: Bh, onNavigate: Wh }),
      /* @__PURE__ */ u.jsx("div", { style: { flex: 1 } }),
      /* @__PURE__ */ u.jsx("button", { type: "button", style: Yi, onClick: k, title: c.zoomOut, children: a.zoomOut }),
      /* @__PURE__ */ u.jsxs("div", { ref: h, style: { position: "relative" }, children: [
        /* @__PURE__ */ u.jsxs(
          "button",
          {
            type: "button",
            style: { ...Yi, minWidth: 44, textAlign: "center", fontVariantNumeric: "tabular-nums", cursor: "pointer" },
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
      /* @__PURE__ */ u.jsx("button", { type: "button", style: Yi, onClick: C, title: c.zoomIn, children: a.zoomIn }),
      /* @__PURE__ */ u.jsx("button", { type: "button", style: Yi, onClick: Fh, title: c.fitToScreen, children: a.fitToScreen }),
      s && /* @__PURE__ */ u.jsx(a0, { style: { marginLeft: 8 } })
    ] }),
    /* @__PURE__ */ u.jsx(
      "div",
      {
        ref: on,
        style: { flex: 1, overflow: "auto", position: "relative", padding: 24, cursor: E ? "grabbing" : "grab" },
        onPointerDown: z,
        onPointerMove: N,
        onPointerUp: M,
        onPointerCancel: M,
        onWheel: T,
        children: /* @__PURE__ */ u.jsxs("div", { style: {
          position: "relative",
          minHeight: ps * f,
          minWidth: hs * f,
          transform: `scale(${f})`,
          transformOrigin: "top left"
        }, children: [
          ae && bt("project:Ballerina.toml") && (() => {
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
                children: /* @__PURE__ */ u.jsx(Ku, { file: ae, compact: !0 })
              },
              g
            );
          })(),
          I.map((g) => {
            if (!bt(g.id)) return null;
            const P = xt(g.id), F = $.get(g.id) ?? [];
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
                children: /* @__PURE__ */ u.jsxs("div", { style: u0, children: [
                  /* @__PURE__ */ u.jsx(F1, { node: g, compact: !0 }),
                  F.length > 0 && /* @__PURE__ */ u.jsxs(u.Fragment, { children: [
                    /* @__PURE__ */ u.jsx("div", { style: d0, children: /* @__PURE__ */ u.jsxs("div", { style: f0, children: [
                      /* @__PURE__ */ u.jsx("div", { style: p0 }),
                      /* @__PURE__ */ u.jsx("div", { style: h0 })
                    ] }) }),
                    /* @__PURE__ */ u.jsx("div", { style: { display: "flex", flexDirection: "column", gap: 16 }, children: F.map((Q) => /* @__PURE__ */ u.jsx(qu, { node: Q, methods: w.get(Q.id) ?? [], compact: !0 }, Q.id)) })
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
                children: /* @__PURE__ */ u.jsx(qu, { node: g, methods: w.get(g.id) ?? [], compact: !0 })
              },
              g.id
            );
          }),
          L.map((g) => {
            if (!bt(g.id)) return null;
            const P = xt(g.id), F = Gs(ms, g.id);
            return /* @__PURE__ */ u.jsx(
              cn,
              {
                nodeId: g.id,
                x: P.x,
                y: P.y,
                label: M0(g),
                initialCollapsed: Me.current.has(g.id),
                isPeeking: Lt === g.id,
                orientation: g.external ? void 0 : F,
                ...sn,
                children: /* @__PURE__ */ u.jsx(
                  G1,
                  {
                    node: g,
                    statements: R.get(g.id) ?? [],
                    compact: !0,
                    orientation: F,
                    onOpenNativeSource: O ? (Q) => O.openNativeBindingSource(Q) : void 0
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
                children: /* @__PURE__ */ u.jsx(n0, { node: g, compact: !0 })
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
                children: /* @__PURE__ */ u.jsx(Qu, { file: q, compact: !0 })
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
                  Yu,
                  {
                    wizards: pc,
                    nativeCapabilities: Si,
                    onAddNativeBinding: O ? () => mr(!0) : void 0,
                    compact: !0
                  }
                )
              },
              g
            );
          })(),
          yc.length > 0 && /* @__PURE__ */ u.jsxs(
            "svg",
            {
              width: hs,
              height: ps,
              viewBox: `0 0 ${hs} ${ps}`,
              style: { position: "absolute", inset: 0, overflow: "visible", pointerEvents: "none", zIndex: 20 },
              "aria-hidden": "true",
              children: [
                /* @__PURE__ */ u.jsxs("defs", { children: [
                  /* @__PURE__ */ u.jsx("marker", { id: "bviz-call-arrow", viewBox: "0 0 8 8", refX: "7", refY: "4", markerWidth: "7", markerHeight: "7", orient: "auto", children: /* @__PURE__ */ u.jsx("path", { d: "M 0 0 L 8 4 L 0 8 z", fill: "#7c8aa5" }) }),
                  /* @__PURE__ */ u.jsx("marker", { id: "bviz-call-return-arrow", viewBox: "0 0 8 8", refX: "7", refY: "4", markerWidth: "6", markerHeight: "6", orient: "auto", children: /* @__PURE__ */ u.jsx("path", { d: "M 0 0 L 8 4 L 0 8 z", fill: "#c1cad8" }) })
                ] }),
                yc.map((g) => {
                  const P = xt(g.from), F = xt(g.to), Q = Gs(ms, g.fromFunction), Z = Gs(ms, g.to), ne = z0(P, R.get(g.fromFunction) ?? [], g.statementIndex, F, Q), Te = j0(F, ne, Z), Ie = td(ne, Te), ie = N0(F, Z), [gs, jn] = E0(ie, ne, C0), Ae = td(gs, jn);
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
    /* @__PURE__ */ u.jsx(Vu, {}),
    Ci && /* @__PURE__ */ u.jsx(Uu, { ...Ci }),
    fc && O && /* @__PURE__ */ u.jsx(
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
const P0 = "demo/app", Wo = "main.bal";
let Zs = null;
function Bo() {
  return Zs || (Zs = Xp()), Zs;
}
function Ho(e, t) {
  const n = Fo(e.open(P0, JSON.stringify({ [Wo]: t })));
  if ("error" in n) return n.error;
  const i = JSON.parse(e.notifications()).filter((o) => o.method === "diagnostics" && o.params.file === Wo);
  return i.length ? i[i.length - 1].params.diagnostics : [];
}
const $0 = [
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
function R0(e, t) {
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
  for (const a of $0)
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
const _0 = {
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
async function hh(e) {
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
    const r = n.map(A0), i = R0(e, r), o = i.filter((l) => l.severity === "error").length, s = i.filter((l) => l.severity === "warning").length;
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
async function I0(e) {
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
function A0(e) {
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
function D0(e) {
  if (Array.isArray(e)) return e;
}
function O0(e, t, n) {
  return (t = K0(t)) in e ? Object.defineProperty(e, t, {
    value: n,
    enumerable: !0,
    configurable: !0,
    writable: !0
  }) : e[t] = n, e;
}
function F0(e, t) {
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
function W0() {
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
      O0(e, r, n[r]);
    }) : Object.getOwnPropertyDescriptors ? Object.defineProperties(e, Object.getOwnPropertyDescriptors(n)) : sd(Object(n)).forEach(function(r) {
      Object.defineProperty(e, r, Object.getOwnPropertyDescriptor(n, r));
    });
  }
  return e;
}
function B0(e, t) {
  if (e == null) return {};
  var n, r, i = H0(e, t);
  if (Object.getOwnPropertySymbols) {
    var o = Object.getOwnPropertySymbols(e);
    for (r = 0; r < o.length; r++) n = o[r], t.indexOf(n) === -1 && {}.propertyIsEnumerable.call(e, n) && (i[n] = e[n]);
  }
  return i;
}
function H0(e, t) {
  if (e == null) return {};
  var n = {};
  for (var r in e) if ({}.hasOwnProperty.call(e, r)) {
    if (t.indexOf(r) !== -1) continue;
    n[r] = e[r];
  }
  return n;
}
function U0(e, t) {
  return D0(e) || F0(e, t) || Q0(e, t) || W0();
}
function V0(e, t) {
  if (typeof e != "object" || !e) return e;
  var n = e[Symbol.toPrimitive];
  if (n !== void 0) {
    var r = n.call(e, t);
    if (typeof r != "object") return r;
    throw new TypeError("@@toPrimitive must return a primitive value.");
  }
  return (t === "string" ? String : Number)(e);
}
function K0(e) {
  var t = V0(e, "string");
  return typeof t == "symbol" ? t : t + "";
}
function Q0(e, t) {
  if (e) {
    if (typeof e == "string") return od(e, t);
    var n = {}.toString.call(e).slice(8, -1);
    return n === "Object" && e.constructor && (n = e.constructor.name), n === "Map" || n === "Set" ? Array.from(e) : n === "Arguments" || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(n) ? od(e, t) : void 0;
  }
}
function Y0(e, t, n) {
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
      Y0(e, r, n[r]);
    }) : Object.getOwnPropertyDescriptors ? Object.defineProperties(e, Object.getOwnPropertyDescriptors(n)) : ad(Object(n)).forEach(function(r) {
      Object.defineProperty(e, r, Object.getOwnPropertyDescriptor(n, r));
    });
  }
  return e;
}
function q0() {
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
function G0(e) {
  return !Object.keys(e).length;
}
function pi(e) {
  return typeof e == "function";
}
function Z0(e, t) {
  return Object.prototype.hasOwnProperty.call(e, t);
}
function X0(e, t) {
  return Uo(t) || Yt("changeType"), Object.keys(t).some(function(n) {
    return !Z0(e, n);
  }) && Yt("changeField"), t;
}
function J0(e) {
  pi(e) || Yt("selectorType");
}
function ex(e) {
  pi(e) || Uo(e) || Yt("handlerType"), Uo(e) && Object.values(e).some(function(t) {
    return !pi(t);
  }) && Yt("handlersType");
}
function tx(e) {
  e || Yt("initialIsRequired"), Uo(e) || Yt("initialType"), G0(e) && Yt("initialContent");
}
function nx(e, t) {
  throw new Error(e[t] || e.default);
}
var rx = {
  initialIsRequired: "initial state is required",
  initialType: "initial state should be an object",
  initialContent: "initial state shouldn't be an empty object",
  handlerType: "handler should be an object or a function",
  handlersType: "all handlers should be a functions",
  selectorType: "selector should be a function",
  changeType: "provided value of changes should be an object",
  changeField: 'it seams you want to change a field in the state which is not specified in the "initial" state',
  default: "an unknown error accured in `state-local` package"
}, Yt = _r(nx)(rx), Gi = {
  changes: X0,
  selector: J0,
  handler: ex,
  initial: tx
};
function ix(e) {
  var t = arguments.length > 1 && arguments[1] !== void 0 ? arguments[1] : {};
  Gi.initial(e), Gi.handler(t);
  var n = {
    current: e
  }, r = _r(lx)(n, t), i = _r(sx)(n), o = _r(Gi.changes)(e), s = _r(ox)(n);
  function l() {
    var c = arguments.length > 0 && arguments[0] !== void 0 ? arguments[0] : function(f) {
      return f;
    };
    return Gi.selector(c), c(n.current);
  }
  function a(c) {
    q0(r, i, o, s)(c);
  }
  return [l, a];
}
function ox(e, t) {
  return pi(t) ? t(e.current) : t;
}
function sx(e, t) {
  return e.current = cd(cd({}, e.current), t), t;
}
function lx(e, t, n) {
  return pi(t) ? t(e.current) : Object.keys(n).forEach(function(r) {
    var i;
    return (i = t[r]) === null || i === void 0 ? void 0 : i.call(t, e.current[r]);
  }), n;
}
var ax = {
  create: ix
}, cx = {
  paths: {
    vs: "https://cdn.jsdelivr.net/npm/monaco-editor@0.55.1/min/vs"
  }
};
function ux(e) {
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
function dx(e) {
  return {}.toString.call(e).includes("Object");
}
function fx(e) {
  return e || ud("configIsRequired"), dx(e) || ud("configType"), e.urls ? (px(), {
    paths: {
      vs: e.urls.monacoBase
    }
  }) : e;
}
function px() {
  console.warn(mh.deprecation);
}
function hx(e, t) {
  throw new Error(e[t] || e.default);
}
var mh = {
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
}, ud = ux(hx)(mh), mx = {
  config: fx
}, gx = function() {
  for (var t = arguments.length, n = new Array(t), r = 0; r < t; r++)
    n[r] = arguments[r];
  return function(i) {
    return n.reduceRight(function(o, s) {
      return s(o);
    }, i);
  };
};
function gh(e, t) {
  return Object.keys(t).forEach(function(n) {
    t[n] instanceof Object && e[n] && Object.assign(t[n], gh(e[n], t[n]));
  }), ld(ld({}, e), t);
}
var vx = {
  type: "cancelation",
  msg: "operation is manually canceled"
};
function Xs(e) {
  var t = !1, n = new Promise(function(r, i) {
    e.then(function(o) {
      return t ? i(vx) : r(o);
    }), e.catch(i);
  });
  return n.cancel = function() {
    return t = !0;
  }, n;
}
var yx = ["monaco"], xx = ax.create({
  config: cx,
  isInitialized: !1,
  resolve: null,
  reject: null,
  monaco: null
}), vh = U0(xx, 2), bi = vh[0], cs = vh[1];
function bx(e) {
  var t = mx.config(e), n = t.monaco, r = B0(t, yx);
  cs(function(i) {
    return {
      config: gh(i.config, r),
      monaco: n
    };
  });
}
function wx() {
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
      return e.resolve(e.monaco), Xs(Js);
    if (window.monaco && window.monaco.editor)
      return yh(window.monaco), e.resolve(window.monaco), Xs(Js);
    gx(kx, Cx)(Ex);
  }
  return Xs(Js);
}
function kx(e) {
  return document.body.appendChild(e);
}
function Sx(e) {
  var t = document.createElement("script");
  return e && (t.src = e), t;
}
function Cx(e) {
  var t = bi(function(r) {
    var i = r.config, o = r.reject;
    return {
      config: i,
      reject: o
    };
  }), n = Sx("".concat(t.config.paths.vs, "/loader.js"));
  return n.onload = function() {
    return e();
  }, n.onerror = t.reject, n;
}
function Ex() {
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
    yh(r), e.resolve(r);
  }, function(n) {
    e.reject(n);
  });
}
function yh(e) {
  bi().monaco || cs({
    monaco: e
  });
}
function zx() {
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
}), xh = {
  config: bx,
  init: wx,
  __getMonacoInstance: zx
}, jx = { wrapper: { display: "flex", position: "relative", textAlign: "initial" }, fullWidth: { width: "100%" }, hide: { display: "none" } }, el = jx, Nx = { container: { display: "flex", height: "100%", width: "100%", justifyContent: "center", alignItems: "center" } }, Mx = Nx;
function Tx({ children: e }) {
  return Qn.createElement("div", { style: Mx.container }, e);
}
var Lx = Tx, Px = Lx;
function $x({ width: e, height: t, isEditorReady: n, loading: r, _ref: i, className: o, wrapperProps: s }) {
  return Qn.createElement("section", { style: { ...el.wrapper, width: e, height: t }, ...s }, !n && Qn.createElement(Px, null, r), Qn.createElement("div", { ref: i, style: { ...el.fullWidth, ...!n && el.hide }, className: o }));
}
var Rx = $x, bh = S.memo(Rx);
function _x(e) {
  S.useEffect(e, []);
}
var wh = _x;
function Ix(e, t, n = !0) {
  let r = S.useRef(!0);
  S.useEffect(r.current || !n ? () => {
    r.current = !1;
  } : e, t);
}
var Fe = Ix;
function Kr() {
}
function Vn(e, t, n, r) {
  return Ax(e, r) || Dx(e, t, n, r);
}
function Ax(e, t) {
  return e.editor.getModel(kh(e, t));
}
function Dx(e, t, n, r) {
  return e.editor.createModel(t, n, r ? kh(e, r) : void 0);
}
function kh(e, t) {
  return e.Uri.parse(t);
}
function Ox({ original: e, modified: t, language: n, originalLanguage: r, modifiedLanguage: i, originalModelPath: o, modifiedModelPath: s, keepCurrentOriginalModel: l = !1, keepCurrentModifiedModel: a = !1, theme: c = "light", loading: f = "Loading...", options: p = {}, height: m = "100%", width: y = "100%", className: C, wrapperProps: k = {}, beforeMount: j = Kr, onMount: d = Kr }) {
  let [h, v] = S.useState(!1), [x, E] = S.useState(!0), b = S.useRef(null), z = S.useRef(null), N = S.useRef(null), M = S.useRef(d), T = S.useRef(j), A = S.useRef(!1);
  wh(() => {
    let I = xh.init();
    return I.then((D) => (z.current = D) && E(!1)).catch((D) => (D == null ? void 0 : D.type) !== "cancelation" && console.error("Monaco initialization: error:", D)), () => b.current ? U() : I.cancel();
  }), Fe(() => {
    if (b.current && z.current) {
      let I = b.current.getOriginalEditor(), D = Vn(z.current, e || "", r || n || "text", o || "");
      D !== I.getModel() && I.setModel(D);
    }
  }, [o], h), Fe(() => {
    if (b.current && z.current) {
      let I = b.current.getModifiedEditor(), D = Vn(z.current, t || "", i || n || "text", s || "");
      D !== I.getModel() && I.setModel(D);
    }
  }, [s], h), Fe(() => {
    let I = b.current.getModifiedEditor();
    I.getOption(z.current.editor.EditorOption.readOnly) ? I.setValue(t || "") : t !== I.getValue() && (I.executeEdits("", [{ range: I.getModel().getFullModelRange(), text: t || "", forceMoveMarkers: !0 }]), I.pushUndoStop());
  }, [t], h), Fe(() => {
    var I, D;
    (D = (I = b.current) == null ? void 0 : I.getModel()) == null || D.original.setValue(e || "");
  }, [e], h), Fe(() => {
    let { original: I, modified: D } = b.current.getModel();
    z.current.editor.setModelLanguage(I, r || n || "text"), z.current.editor.setModelLanguage(D, i || n || "text");
  }, [n, r, i], h), Fe(() => {
    var I;
    (I = z.current) == null || I.editor.setTheme(c);
  }, [c], h), Fe(() => {
    var I;
    (I = b.current) == null || I.updateOptions(p);
  }, [p], h);
  let V = S.useCallback(() => {
    var H;
    if (!z.current) return;
    T.current(z.current);
    let I = Vn(z.current, e || "", r || n || "text", o || ""), D = Vn(z.current, t || "", i || n || "text", s || "");
    (H = b.current) == null || H.setModel({ original: I, modified: D });
  }, [n, t, i, e, r, o, s]), O = S.useCallback(() => {
    var I;
    !A.current && N.current && (b.current = z.current.editor.createDiffEditor(N.current, { automaticLayout: !0, ...p }), V(), (I = z.current) == null || I.editor.setTheme(c), v(!0), A.current = !0);
  }, [p, c, V]);
  S.useEffect(() => {
    h && M.current(b.current, z.current);
  }, [h]), S.useEffect(() => {
    !x && !h && O();
  }, [x, h, O]);
  function U() {
    var D, H, w, L;
    let I = (D = b.current) == null ? void 0 : D.getModel();
    l || ((H = I == null ? void 0 : I.original) == null || H.dispose()), a || ((w = I == null ? void 0 : I.modified) == null || w.dispose()), (L = b.current) == null || L.dispose();
  }
  return Qn.createElement(bh, { width: y, height: m, isEditorReady: h, loading: f, _ref: N, className: C, wrapperProps: k });
}
var Fx = Ox;
S.memo(Fx);
function Wx(e) {
  let t = S.useRef();
  return S.useEffect(() => {
    t.current = e;
  }, [e]), t.current;
}
var Bx = Wx, Zi = /* @__PURE__ */ new Map();
function Hx({ defaultValue: e, defaultLanguage: t, defaultPath: n, value: r, language: i, path: o, theme: s = "light", line: l, loading: a = "Loading...", options: c = {}, overrideServices: f = {}, saveViewState: p = !0, keepCurrentModel: m = !1, width: y = "100%", height: C = "100%", className: k, wrapperProps: j = {}, beforeMount: d = Kr, onMount: h = Kr, onChange: v, onValidate: x = Kr }) {
  let [E, b] = S.useState(!1), [z, N] = S.useState(!0), M = S.useRef(null), T = S.useRef(null), A = S.useRef(null), V = S.useRef(h), O = S.useRef(d), U = S.useRef(), I = S.useRef(r), D = Bx(o), H = S.useRef(!1), w = S.useRef(!1);
  wh(() => {
    let $ = xh.init();
    return $.then((W) => (M.current = W) && N(!1)).catch((W) => (W == null ? void 0 : W.type) !== "cancelation" && console.error("Monaco initialization: error:", W)), () => T.current ? R() : $.cancel();
  }), Fe(() => {
    var W, K, q, ae;
    let $ = Vn(M.current, e || r || "", t || i || "", o || n || "");
    $ !== ((W = T.current) == null ? void 0 : W.getModel()) && (p && Zi.set(D, (K = T.current) == null ? void 0 : K.saveViewState()), (q = T.current) == null || q.setModel($), p && ((ae = T.current) == null || ae.restoreViewState(Zi.get(o))));
  }, [o], E), Fe(() => {
    var $;
    ($ = T.current) == null || $.updateOptions(c);
  }, [c], E), Fe(() => {
    !T.current || r === void 0 || (T.current.getOption(M.current.editor.EditorOption.readOnly) ? T.current.setValue(r) : r !== T.current.getValue() && (w.current = !0, T.current.executeEdits("", [{ range: T.current.getModel().getFullModelRange(), text: r, forceMoveMarkers: !0 }]), T.current.pushUndoStop(), w.current = !1));
  }, [r], E), Fe(() => {
    var W, K;
    let $ = (W = T.current) == null ? void 0 : W.getModel();
    $ && i && ((K = M.current) == null || K.editor.setModelLanguage($, i));
  }, [i], E), Fe(() => {
    var $;
    l !== void 0 && (($ = T.current) == null || $.revealLine(l));
  }, [l], E), Fe(() => {
    var $;
    ($ = M.current) == null || $.editor.setTheme(s);
  }, [s], E);
  let L = S.useCallback(() => {
    var $;
    if (!(!A.current || !M.current) && !H.current) {
      O.current(M.current);
      let W = o || n, K = Vn(M.current, r || e || "", t || i || "", W || "");
      T.current = ($ = M.current) == null ? void 0 : $.editor.create(A.current, { model: K, automaticLayout: !0, ...c }, f), p && T.current.restoreViewState(Zi.get(W)), M.current.editor.setTheme(s), l !== void 0 && T.current.revealLine(l), b(!0), H.current = !0;
    }
  }, [e, t, n, r, i, o, c, f, p, s, l]);
  S.useEffect(() => {
    E && V.current(T.current, M.current);
  }, [E]), S.useEffect(() => {
    !z && !E && L();
  }, [z, E, L]), I.current = r, S.useEffect(() => {
    var $, W;
    E && v && (($ = U.current) == null || $.dispose(), U.current = (W = T.current) == null ? void 0 : W.onDidChangeModelContent((K) => {
      w.current || v(T.current.getValue(), K);
    }));
  }, [E, v]), S.useEffect(() => {
    if (E) {
      let $ = M.current.editor.onDidChangeMarkers((W) => {
        var q;
        let K = (q = T.current.getModel()) == null ? void 0 : q.uri;
        if (K && W.find((ae) => ae.path === K.path)) {
          let ae = M.current.editor.getModelMarkers({ resource: K });
          x == null || x(ae);
        }
      });
      return () => {
        $ == null || $.dispose();
      };
    }
    return () => {
    };
  }, [E, x]);
  function R() {
    var $, W;
    ($ = U.current) == null || $.dispose(), m ? p && Zi.set(o, T.current.saveViewState()) : (W = T.current.getModel()) == null || W.dispose(), T.current.dispose();
  }
  return Qn.createElement(bh, { width: y, height: C, isEditorReady: E, loading: a, _ref: A, className: k, wrapperProps: j });
}
var Ux = Hx, Vx = S.memo(Ux), Kx = Vx;
const Sh = "nb.calls.quick";
function ic() {
  try {
    return localStorage.getItem(Sh) === "1";
  } catch {
    return !1;
  }
}
function Qx(e) {
  try {
    localStorage.setItem(Sh, e ? "1" : "0");
  } catch {
  }
}
function Ch(e) {
  return e.choices[0].template.replace("{args}", e.params.map((t) => t.value).join(", "));
}
const dd = "nb-call-style", Yx = `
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
function Eh() {
  if (document.getElementById(dd)) return;
  const e = document.createElement("style");
  e.id = dd, e.textContent = Yx, document.head.appendChild(e);
}
function zh(e, t, n) {
  Eh(), jh(e);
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
    const z = document.createElement("input");
    return z.value = v.value, z.dataset.param = v.name, z.spellcheck = !1, x.append(E, z), a.appendChild(x), z;
  }), f = () => t.choices[r].template.replace("{args}", c.map((v) => v.value).join(", ")), p = document.createElement("code");
  p.className = "nb-call-preview";
  const m = () => p.textContent = f(), y = () => {
    l.replaceChildren();
    const v = document.createElement("div");
    v.className = "nb-nav-sec nb-call-sec", v.textContent = "Use the result", l.appendChild(v), t.choices.forEach((x, E) => {
      const b = document.createElement("div");
      b.className = "nb-nav-item" + (E === r ? " nb-sel" : ""), b.setAttribute("role", "option"), b.setAttribute("aria-selected", String(E === r)), b.dataset.choice = x.id;
      const z = document.createElement("span");
      z.className = "nb-nav-name", z.textContent = x.label, b.appendChild(z), b.onmousedown = (N) => N.preventDefault(), b.onclick = () => {
        r = E, y(), m();
      }, l.appendChild(b);
    });
  }, C = document.createElement("label");
  C.className = "nb-call-quick";
  const k = document.createElement("input");
  k.type = "checkbox", k.checked = ic(), k.onchange = () => Qx(k.checked), C.append(k, " Write calls at once next time");
  const j = document.createElement("span");
  j.className = "nb-nav-help", j.textContent = "↑↓ use · Enter write · Esc back";
  const d = document.createElement("button");
  d.type = "button", d.className = "nb-call-write", d.textContent = "Write the call", d.onclick = () => n.onWrite(f()), e.replaceChildren(i, l, ...c.length ? [a] : [], p, d, C, j), y(), m(), a.oninput = m, e.tabIndex = -1, e.onkeydown = (v) => {
    v.key === "ArrowDown" || v.key === "ArrowUp" ? (v.preventDefault(), r = (r + (v.key === "ArrowDown" ? 1 : t.choices.length - 1)) % t.choices.length, y(), m()) : v.key === "Enter" ? (v.preventDefault(), n.onWrite(f())) : v.key === "Escape" && (v.preventDefault(), n.onBack());
  };
  const h = (v) => {
    e.contains(v.relatedTarget) || setTimeout(() => e.isConnected && e.dataset.step === "call" && !e.contains(document.activeElement) && n.onLeave(), 0);
  };
  ta.set(e, h), e.addEventListener("focusout", h), e.dataset.step = "call", (c[0] ?? e).focus();
}
function jh(e) {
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
}, Nh = {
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
function qx(e, t, n) {
  return n === 0 ? 0 : t === 1 / 0 ? n - 1 : t === -1 / 0 ? 0 : Math.abs(t) === 1 ? (e + t + n) % n : Math.max(0, Math.min(n - 1, e + t));
}
function md(e, t) {
  return t.map((n) => ({ kind: Nh[e] ?? "local", section: e, label: n.name, detail: n.type, insert: n.path, fit: !!n.fit, value: n }));
}
function tl(e, t) {
  return t.map((n) => ({ kind: Nh[e] ?? "new", section: e, label: n.label, detail: n.detail, insert: n.insert, fit: !0, expected: n.expected, function: n.function }));
}
function Gx(e) {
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
      for (; f > 0 && pd.test(c[f - 1]); ) f--;
      this.position = { lineNumber: a.lineNumber, column: f + 1 }, this.replace = new n.Range(a.lineNumber, f + 1, a.lineNumber, a.column);
    }
    this.node = document.createElement("div"), this.node.className = "nb-nav", this.node.setAttribute("role", "listbox"), this.node.setAttribute("aria-label", "Expression helper"), this.node.onmousedown = (a) => {
      a.preventDefault(), a.stopPropagation();
    };
    const l = `nb-navigator-${++Zx}`;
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
      ...f.groups.flatMap((C) => md(C.name, C.entries)),
      ...tl("New value", f.newValues ?? []),
      ...tl("Literals", f.literals ?? []),
      ...tl("Functions", f.functions ?? [])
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
    if ([...o].some((y) => !pd.test(y))) return this.close();
    this.replace = { startLineNumber: n.lineNumber, startColumn: this.position.column, endLineNumber: n.lineNumber, endColumn: n.column };
    const s = o.lastIndexOf("."), l = s < 0 ? "" : o.slice(0, s).replace(/\?$/, ""), a = s < 0 ? o : o.slice(s + 1), c = (y) => y.replace(/\?\./g, ".").replace(/\?$/, ""), f = c(l);
    for (; this.levels.length > 1 && !(f === c(this.level().title) || f.startsWith(c(this.level().title) + ".")); ) this.levels.pop();
    for (; f && c(this.level().title) !== f; ) {
      const y = c(this.level().title), C = f.split(".").slice(0, y ? y.split(".").length + 1 : 1).join("."), k = this.level().rows.find((j) => j.value && c(j.value.path) === C);
      if (!((m = k == null ? void 0 : k.value) != null && m.expandable)) return this.close();
      if (await this.down(k), this.closed || c(this.level().title) !== C) return this.close();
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
      if (ic()) return this.accept({ ...n, insert: Ch(o) });
      this.unlisten(), this.node.onmousedown = (s) => s.stopPropagation(), this.node.classList.add("nb-nav-call"), zh(this.node, o, {
        onWrite: (s) => this.accept({ ...n, insert: s }),
        onBack: () => {
          jh(this.node), this.node.classList.remove("nb-nav-call"), this.node.onmousedown = (s) => {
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
      r.selected = qx(r.selected, hd[t.key], n.length), this.render();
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
    return n.append(De("nb-nav-dkind", r.name)), n.append(gd(t.insert || t.label)), t.kind === "operator" ? n.append(dt("gives", t.detail)) : t.kind === "function" ? n.append(dt("signature", t.detail)) : t.detail && n.append(dt("type", t.detail)), t.fit ? n.append(dt("fits", `✓ a value of ${this.expected}`, "nb-fit")) : (i = t.value) != null && i.deeper ? n.append(dt("holds", `values that fit ${this.expected}: → to see them`)) : n.append(dt("fits", `no: ${this.expected} is expected here`, "nb-no-fit")), (o = t.value) != null && o.expandable && !t.value.deeper && n.append(dt("members", "→ to see them")), t.expected && n.append(dt("next", `the helper opens for a ${t.expected}`)), t.function && n.append(dt("next", "Enter: how to use its result, and its arguments")), t.operand && n.append(dt("next", "the cursor goes to the operand still to write")), n;
  }
  render() {
    const t = this.node;
    t.replaceChildren();
    const n = Ir("nb-nav-head");
    n.append(De("", "Expected "), gd(this.expected)), this.levels.length > 1 && n.append(De("nb-nav-path", `  ${this.level().title} ›`)), this.filter && n.append(De("nb-nav-filter", `  “${this.filter}”`)), t.append(n);
    const r = Ir("nb-nav-body"), i = Ir("nb-nav-list"), o = this.visible(), s = this.level();
    let l = null;
    o.forEach((c, f) => {
      var C, k;
      c.section && c.section !== l && i.append(De("nb-nav-group", c.section)), l = c.section;
      const p = document.createElement("div");
      p.className = "nb-nav-item" + (f === s.selected ? " nb-sel" : "") + (!c.fit && !((C = c.value) != null && C.deeper) ? " nb-no" : ""), p.setAttribute("role", "option"), p.setAttribute("aria-selected", String(f === s.selected)), p.dataset.insert = c.insert, c.value && (p.dataset.path = c.value.path), c.function && (p.dataset.function = c.function);
      const m = fd[c.kind], y = De("nb-nav-icon", m.badge);
      if (y.style.background = m.color, y.title = m.name, p.dataset.kind = c.kind, p.append(y, De("nb-nav-name", c.label), De("nb-nav-type" + (c.fit ? " nb-fit" : ""), Gx(c) + (c.fit ? " ✓" : ""))), (k = c.value) != null && k.expandable) {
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
let Zx = 0;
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
function gd(e) {
  const t = document.createElement("code");
  return t.textContent = e, t;
}
const Xx = `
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
`, vd = 68, Jx = 11, na = 2, ft = (e) => 11 + Jx * Math.min(e, na), eb = [
  [/^(http|graphql|websocket|grpc|websub|soap|salesforce|github|stripe|twilio|slack)$/, "web"],
  [/^(sql|mysql|postgresql|mssql|oracledb|java\.jdbc|mongodb|redis|persist|aws\.dynamodb|cassandra|snowflake)$/, "db"],
  [/^(kafka|rabbitmq|nats|java\.jms|ibm\.ibmmq|asb|aws\.sqs|mqtt|googleapis\.pubsub)$/, "queue"],
  [/^(email|smtp|googleapis\.gmail)$/, "mail"],
  [/^(ai|openai|anthropic|mistral|azure\.openai|ollama)$/, "ai"]
];
function oc(e) {
  var n;
  const t = (e ?? "").split(":")[0].toLowerCase();
  return ((n = eb.find(([r]) => r.test(t))) == null ? void 0 : n[1]) ?? "plug";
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
}, nl = /* @__PURE__ */ new Set(["while", "foreach"]), tb = /* @__PURE__ */ new Set(["call", "resource", "remote", "activity", "human", "subflow", "start", "wait", "commit"]);
function yd(e) {
  return { symbol: sc[e] ?? "expr", colour: Pn[fo[e] ?? "data"] };
}
function xd() {
  if (document.getElementById("nb-rail-symbols")) return;
  const e = document.createElementNS("http://www.w3.org/2000/svg", "svg");
  e.id = "nb-rail-symbols", e.setAttribute("aria-hidden", "true"), e.style.cssText = "position:absolute;width:0;height:0;overflow:hidden", e.innerHTML = `<defs>${uo}</defs>`, document.body.appendChild(e);
}
function Mh(e) {
  return e.connector && (e.kind === "resource" || e.kind === "remote" || e.kind === "connection") ? oc(e.connector.type) : sc[e.kind] ?? "expr";
}
const Th = "nb.rail.mode", rl = 16;
function nb() {
  try {
    const e = localStorage.getItem(Th);
    return e === "collapsed" || e === "sidebar" ? e : "rail";
  } catch {
    return "rail";
  }
}
const Kn = (e, t, n, r = 20, i = r) => `<use href="#nb-i-${e}" x="${t - i / 2}" y="${n - r / 2}" width="${i}" height="${r}"/>`;
function rb(e, t, n) {
  var i;
  const r = [];
  return e.kind === "resource" || e.kind === "remote" || e.kind === "connection" ? (r.push(Kn(oc((i = e.connector) == null ? void 0 : i.type), t, n)), e.kind === "connection" ? r.push(`<circle cx="${t + 7}" cy="${n - 7}" r="4.4" fill="#15803d"/><path d="M${t + 7} ${n - 9.2}v4.4M${t + 4.8} ${n - 7}h4.4" stroke="#fff" stroke-width="1.6" stroke-linecap="round"/>`) : r.push(Kn("arrow-r", t + 15, n, 18, 11), Kn(e.kind === "resource" ? "res" : "op", t + 28, n, 18))) : r.push(Kn(sc[e.kind] ?? "expr", t, n)), e.checked && tb.has(e.kind) && r.push(`<circle cx="${t + 7}" cy="${n + 7}" r="3.8" fill="#b42318" stroke="#fff" stroke-width="1"/><path d="M${t + 7} ${n + 5.2}v2.2M${t + 5.9} ${n + 7.4}l1.1 1.3 1.1-1.3" stroke="#fff" stroke-width="1.1" fill="none" stroke-linecap="round"/>`), r.join("");
}
const bd = "nb-rail-style", ib = `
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
function ob() {
  if (document.getElementById(bd)) return;
  const e = document.createElement("style");
  e.id = bd, e.textContent = ib, document.head.appendChild(e);
}
class sb {
  constructor(t, n, r) {
    this.editor = t, this.monaco = n, this.source = r, this.functions = [], this.starts = /* @__PURE__ */ new Map(), this.timer = null, this.frame = 0, this.generation = 0, this.disposables = [], this.mode = nb(), this.width = this.mode === "collapsed" ? rl : vd, this.listeners = /* @__PURE__ */ new Set(), this.card = null, this.pressed = null, this.selecting = null, ob(), this.resize(), this.decorations = t.createDecorationsCollection(), this.svg = document.createElementNS("http://www.w3.org/2000/svg", "svg"), this.svg.classList.add("nb-rail-svg"), this.svg.setAttribute("aria-hidden", "true");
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
        localStorage.setItem(Th, t);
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
          const s = Math.min(na, Math.max(0, ...i.steps.filter((p) => p.first < o && o < p.last).map((p) => p.depth + 1))), l = i.steps.find((p) => p.first === o), a = i.branches.find((p) => p.line === o), c = i.steps.find((p) => p.last === o && nl.has(p.kind)), f = [`nb-rail-l${s}`];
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
    }, c = t.getVisibleRanges(), f = (((d = c[0]) == null ? void 0 : d.startLineNumber) ?? 1) - 2, p = (((h = c[c.length - 1]) == null ? void 0 : h.endLineNumber) ?? 0) + 1, m = (((v = t.getPosition()) == null ? void 0 : v.lineNumber) ?? 0) - 1, y = [], C = t.getOption(this.monaco.editor.EditorOption.fontInfo), k = o - 6;
    for (const x of c)
      for (let E = x.startLineNumber; E <= x.endLineNumber; E++)
        y.push(`<text class="nb-rail-num" data-num="${E}" x="${k}" y="${l(E - 1)}" text-anchor="end" dominant-baseline="central" font-family="${C.fontFamily.replace(/"/g, "'")}" font-size="${C.fontSize}" fill="${E - 1 === m ? "#0b216f" : "#237893"}">${E}</text>`);
    const j = (x, E, b, z, N, M = !1) => {
      const T = Math.min(r / 2, (z - b) / 2);
      y.push(
        `<path d="M${x} ${b}C${x} ${b + T} ${E} ${b + T * 0.4} ${E} ${b + T}V${z - T}C${E} ${z - T * 0.4} ${x} ${z - T} ${x} ${z}" fill="none" stroke="${N}" stroke-width="1.6"${M ? ' stroke-dasharray="3 2"' : ""}/>`
      );
    };
    if (this.mode === "collapsed") {
      for (const x of this.functions)
        for (const E of x.steps)
          E.first < f || E.first > p || a(E.first) || y.push(`<circle data-line="${E.first}" data-kind="${E.kind}" cx="${rl / 2}" cy="${l(E.first)}" r="2.6" fill="${Pn[fo[E.kind] ?? "data"]}"/>`);
      this.svg.innerHTML = `<defs>${uo}</defs>` + y.join("");
      return;
    }
    for (const x of this.functions) {
      if (x.last <= x.first || x.last < f || x.first > p) continue;
      y.push(`<path d="M${ft(0)} ${l(x.first)}V${l(x.last)}" stroke="${Pn.rail}" stroke-width="2"/>`);
      for (const b of x.steps) {
        if (b.last <= b.first || b.last < f || b.first > p || !x.steps.some((N) => N.depth === b.depth + 1 && N.first > b.first && N.last < b.last)) continue;
        const z = Pn[fo[b.kind] ?? "data"];
        if (j(ft(b.depth), ft(b.depth + 1), l(b.first), l(b.last), z, nl.has(b.kind)), nl.has(b.kind) && l(b.last) - l(b.first) >= 2 * r) {
          const N = ft(b.depth + 1), M = l(b.last) - r * 0.55;
          y.push(`<path d="M${N - 4.5} ${M + 3}l4.5 -5.5 4.5 5.5" fill="none" stroke="${z}" stroke-width="2" stroke-linejoin="round" stroke-linecap="round"/>`);
        }
      }
      for (const b of x.branches) {
        if (b.line < f || b.line > p || a(b.line)) continue;
        const z = x.steps.find((A) => A.depth === b.depth && A.first < b.line && b.line < A.last), N = Pn[fo[(z == null ? void 0 : z.kind) ?? "if"] ?? "decide"], M = ft(b.depth + 1), T = l(b.line);
        y.push(`<path d="M${ft(b.depth)} ${T}H${M}" stroke="${N}" stroke-width="1.2" stroke-dasharray="2 2"/>`), y.push(`<path d="M${M} ${T - 3.5}l3.5 3.5-3.5 3.5-3.5-3.5z" fill="#fff" stroke="${N}" stroke-width="1.4"/>`);
      }
      y.push(Kn(x.workflow ? "wstart" : "start", ft(0), l(x.first), x.workflow ? 18 : 16)), y.push(Kn(x.workflow ? "wend" : "end", ft(0), l(x.last), x.workflow ? 18 : 16));
      const E = x.steps.filter((b) => b.first <= m && m <= b.last).sort((b, z) => z.depth - b.depth)[0];
      for (const b of x.steps)
        b.first < f || b.first > p || a(b.first) || (b === E && y.push(`<circle cx="${ft(b.depth)}" cy="${l(b.first)}" r="8.5" fill="#fff" stroke="${Pn.guard}" stroke-width="1.6" stroke-opacity=".9"/>`), y.push(`<g data-line="${b.first}" data-kind="${b.kind}"${b.connector ? ` data-connector="${oc(b.connector.type)}"` : ""}>${rb(b, ft(b.depth), l(b.first))}</g>`));
    }
    this.svg.innerHTML = `<defs>${uo}</defs>` + y.join("");
  }
  /** The card of the step on a line (1-based): what it is, its code, a client call's connector and operation, and the low-code view. */
  openCard(t) {
    var C;
    const n = this.stepAt(t);
    if ((C = this.card) == null || C.close(), !n) return;
    this.tip.style.display = "none";
    const r = document.createElement("div");
    r.className = "nb-nav nb-rail-card", r.setAttribute("role", "dialog"), r.setAttribute("aria-label", `Step: ${po[n.kind] ?? n.kind}`);
    const i = document.createElement("div");
    i.className = "nb-rail-card-head";
    const o = document.createElementNS("http://www.w3.org/2000/svg", "svg");
    o.setAttribute("width", "20"), o.setAttribute("height", "20"), o.setAttribute("aria-hidden", "true"), o.innerHTML = `<defs>${uo}</defs><use href="#nb-i-${Mh(n)}" width="20" height="20"/>`;
    const s = document.createElement("span");
    s.textContent = po[n.kind] ?? n.kind, i.append(o, s);
    const l = document.createElement("code");
    l.textContent = n.text, r.append(i, l);
    const a = [];
    if (n.connector && a.push(["Connection", `${n.connector.name}${n.connector.type ? ` (${n.connector.type})` : ""}`]), n.operation && a.push([n.kind === "resource" ? "Resource" : "Operation", n.operation]), n.checked && a.push(["May fail", "`check` ends the function with its error"]), n.last > n.first && a.push(["Lines", `${n.first + 1}–${n.last + 1}`]), a.length) {
      const k = document.createElement("dl");
      for (const [j, d] of a) {
        const h = document.createElement("dt");
        h.textContent = j;
        const v = document.createElement("dd");
        v.textContent = d, k.append(h, v);
      }
      r.appendChild(k);
    }
    const c = document.createElement("div");
    c.className = "nb-rail-card-actions";
    const f = () => {
      var k;
      this.editor.removeContentWidget(y), document.removeEventListener("mousedown", m, !0), ((k = this.card) == null ? void 0 : k.close) === f && (this.card = null);
    }, p = (k, j, d) => {
      const h = document.createElement("button");
      return h.type = "button", h.dataset.card = k, h.textContent = j, h.onclick = () => {
        f(), d();
      }, c.appendChild(h), h;
    };
    this.openLowCode && p("lowcode", "Open in the low-code view", () => {
      var k;
      return (k = this.openLowCode) == null ? void 0 : k.call(this, t);
    }), p("close", "Close", () => this.editor.focus()), r.appendChild(c), r.onkeydown = (k) => {
      k.key === "Escape" && (k.preventDefault(), f(), this.editor.focus());
    };
    const m = (k) => {
      r.contains(k.target) || f();
    }, y = {
      getId: () => "nb-rail-card",
      getDomNode: () => r,
      allowEditorOverflow: !0,
      getPosition: () => ({ position: { lineNumber: t, column: 1 }, preference: [this.monaco.editor.ContentWidgetPositionPreference.BELOW, this.monaco.editor.ContentWidgetPositionPreference.ABOVE] })
    };
    this.editor.addContentWidget(y), this.card = { line: t, close: f }, setTimeout(() => document.addEventListener("mousedown", m, !0), 0), requestAnimationFrame(() => {
      var k;
      return (k = c.querySelector("button")) == null ? void 0 : k.focus();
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
function Lh(e) {
  const t = e.indexOf("${");
  if (t < 0) return null;
  let n = 0, r = t + 2;
  for (; r < e.length; r++)
    if (e[r] === "{") n++;
    else if (e[r] === "}" && n-- === 0) break;
  return { text: e.slice(0, t) + e.slice(t + 2, r) + e.slice(r + 1), start: t, end: r - 2 };
}
const wd = (e, t = "") => {
  var n;
  return (((n = Lh(e)) == null ? void 0 : n.text) ?? e).replace("$0", t);
};
function kd(e) {
  const t = e.querySelector(".nb-sel");
  if (!t) return;
  const n = t.offsetTop - e.offsetTop;
  n < e.scrollTop ? e.scrollTop = n : n + t.offsetHeight > e.scrollTop + e.clientHeight && (e.scrollTop = n + t.offsetHeight - e.clientHeight);
}
const Sd = (e) => /^[A-Za-z_][A-Za-z0-9_]*$/.test(e), Cd = "nb-stmt-style", lb = `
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
.nb-stmt-icon{position:relative;flex:none;display:inline-flex;align-items:center;justify-content:center;width:22px;height:22px;border-radius:6px;background:color-mix(in srgb,var(--nb-group,#94a3b8) 12%,#fff)}
.nb-stmt-icon svg{width:18px;height:18px}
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
function ab() {
  if (document.getElementById(Cd)) return;
  const e = document.createElement("style");
  e.id = Cd, e.textContent = lb, document.head.appendChild(e);
}
class cb {
  constructor(t, n, r, i, o) {
    this.editor = t, this.monaco = n, this.source = r, this.openHelper = i, this.rail = o, this.statement = null, this.add = null, this.palette = null, this.retries = 0, this.confirm = null, this.timer = null, this.generation = 0, this.dragging = null, this.pressed = null, this.disposables = [], this.shadowZone = null, this.own = !1, ab(), this.handle = t.createDecorationsCollection(), this.drop = t.createDecorationsCollection();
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
    const a = (x) => wd(x.insert, "…");
    xd(), n.append(r, i, o, l, s);
    let c = [], f = 0;
    const p = () => {
      const x = i.value.trim().toLowerCase(), E = (M) => {
        const T = M.label.toLowerCase();
        return x ? T.startsWith(x) ? 0 : T.includes(x) ? 1 : M.detail.toLowerCase().includes(x) ? 2 : 3 : 0;
      }, b = [...new Set(t.palette.map((M) => M.section))];
      c = t.palette.filter((M) => E(M) < 3).sort((M, T) => b.indexOf(M.section) - b.indexOf(T.section) || E(M) - E(T)), f = Math.min(f, Math.max(0, c.length - 1)), o.replaceChildren();
      let z = "", N = "";
      c.forEach((M, T) => {
        const { symbol: A, colour: V } = yd(M.kind ?? "expression");
        if (M.section !== z) {
          z = M.section, N = "";
          const w = document.createElement("div");
          w.className = "nb-nav-sec", w.textContent = z, o.appendChild(w);
        }
        if (M.group && M.group !== N) {
          N = M.group;
          const w = document.createElement("div");
          w.className = "nb-stmt-group", w.dataset.group = N, w.style.setProperty("--nb-group", V), w.textContent = N, o.appendChild(w);
        }
        const O = document.createElement("div");
        O.className = "nb-nav-item" + (T === f ? " nb-sel" : ""), O.setAttribute("role", "option"), O.dataset.entry = M.label, M.kind && (O.dataset.kind = M.kind), O.style.setProperty("--nb-group", V);
        const U = document.createElement("span");
        if (U.className = "nb-stmt-icon", U.innerHTML = `<svg viewBox="0 0 20 20" aria-hidden="true"><use href="#nb-i-${A}" width="20" height="20"/></svg>`, M.fails) {
          const w = document.createElement("span");
          w.className = "nb-stmt-fails", w.title = "may fail", U.appendChild(w);
        }
        const I = document.createElement("span");
        I.className = "nb-stmt-text";
        const D = document.createElement("span");
        D.className = "nb-nav-name", D.textContent = M.label;
        const H = document.createElement("span");
        H.className = "nb-stmt-hint", H.textContent = M.detail, I.append(D, H), O.append(U, I), O.title = M.detail, O.onmousedown = (w) => w.preventDefault(), O.onmouseenter = () => {
          l.textContent = a(M), this.shadow(t, M);
        }, O.onmouseleave = () => {
          l.textContent = c[f] ? a(c[f]) : "", this.shadow(t, c[f]);
        }, O.onclick = () => k(M), o.appendChild(O);
      }), l.textContent = c[f] ? a(c[f]) : "", this.shadow(t, c[f]), kd(o);
    }, m = (v = this.add) == null ? void 0 : v.getDomNode();
    m && (m.style.visibility = "hidden");
    const y = this.editor.onDidScrollChange(() => d()), C = () => {
      y.dispose(), this.editor.removeOverlayWidget(j), this.palette = null, this.shadow(null), m && (m.style.visibility = "");
    }, k = (x) => {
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
      x.key === "ArrowDown" || x.key === "ArrowUp" ? (x.preventDefault(), f = Math.max(0, Math.min(c.length - 1, f + (x.key === "ArrowDown" ? 1 : -1))), p()) : x.key === "Enter" ? (x.preventDefault(), c[f] && k(c[f])) : x.key === "Escape" && (x.preventDefault(), C(), this.editor.focus());
    };
    const j = {
      getId: () => "nb-stmt-palette",
      getDomNode: () => n,
      getPosition: () => null
    }, d = () => {
      const x = this.editor.getModel(), E = this.editor.getDomNode();
      if (!x || !E) return;
      const b = t.lines.last + 1, z = this.editor.getLayoutInfo(), N = this.editor.getScrolledVisiblePosition({ lineNumber: b, column: x.getLineMaxColumn(b) }), M = m == null ? void 0 : m.getBoundingClientRect(), T = M && M.width ? M.right - E.getBoundingClientRect().left + 8 : ((N == null ? void 0 : N.left) ?? z.contentLeft) + 32, A = z.width - z.verticalScrollbarWidth - n.offsetWidth - 8;
      n.style.left = `${Math.max(z.contentLeft, Math.min(T, A))}px`, n.style.top = `${Math.max(4, Math.min((N == null ? void 0 : N.top) ?? 4, z.height - n.offsetHeight - 4))}px`;
    };
    this.editor.addOverlayWidget(j), this.palette = { close: C }, p(), d(), i.focus({ preventScroll: !0 });
  }
  /** A variable before it is written: its type (each with the value it starts with) and its name, in the palette's panel. */
  typeStep(t, n, r, i, o) {
    const s = n.types ?? [];
    r.querySelectorAll("input").forEach((k) => k.onblur = null);
    const l = document.createElement("div");
    l.className = "nb-nav-head", l.textContent = "A new variable: its type and name";
    const a = document.createElement("input");
    a.className = "nb-stmt-name", a.value = n.name ?? "value", a.spellcheck = !1, a.setAttribute("aria-label", "Name of the variable");
    const c = document.createElement("div");
    c.className = "nb-nav-list", c.setAttribute("role", "listbox"), c.setAttribute("aria-label", "Type of the variable");
    const f = document.createElement("span");
    f.className = "nb-nav-help", f.textContent = "↑↓ type · Enter add · Esc back", r.replaceChildren(l, a, c, f);
    let p = 0;
    const m = (k) => {
      const j = s[k], d = j.value === '""' ? '"$0"' : `\${${j.value}}`;
      return { ...n, label: j.type, insert: `${j.type} ${a.value.trim() || n.name} = ${d};`, expected: j.value === '""' ? null : j.type };
    }, y = () => {
      c.replaceChildren(
        ...s.map((k, j) => {
          const d = document.createElement("div");
          d.className = "nb-nav-item" + (j === p ? " nb-sel" : ""), d.setAttribute("role", "option"), d.dataset.type = k.type;
          const h = document.createElement("span");
          h.className = "nb-nav-name", h.textContent = k.type;
          const v = document.createElement("span");
          return v.className = "nb-nav-type", v.textContent = `= ${k.value}`, d.append(h, v), d.onmousedown = (x) => x.preventDefault(), d.onmouseenter = () => this.shadow(t, m(j)), d.onmouseleave = () => this.shadow(t, m(p)), d.onclick = () => {
            p = j, C();
          }, d;
        })
      ), a.classList.toggle("nb-bad", !Sd(a.value.trim())), this.shadow(t, m(p)), kd(c);
    }, C = () => {
      if (!Sd(a.value.trim())) return a.focus();
      i(), this.insert(t, m(p));
    };
    a.oninput = y, a.onkeydown = (k) => {
      k.key === "ArrowDown" || k.key === "ArrowUp" ? (k.preventDefault(), p = Math.max(0, Math.min(s.length - 1, p + (k.key === "ArrowDown" ? 1 : -1))), y()) : k.key === "Enter" ? (k.preventDefault(), C()) : k.key === "Escape" && (k.preventDefault(), i(), this.openPalette());
    }, a.onblur = () => setTimeout(() => {
      var k;
      return (k = this.palette) == null ? void 0 : k.close();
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
    var k, j, d;
    const n = this.editor.getModel();
    if (!n || n.getLineContent(t).trim() !== "/") return;
    const r = n.getLineContent(t).replace(/\/\s*$/, ""), i = () => new this.monaco.Range(t, 1, t, n.getLineMaxColumn(t)), o = n.getVersionId();
    this.edit([{ range: i(), text: r }]);
    let s = null;
    try {
      await ((j = (k = this.source).settled) == null ? void 0 : j.call(k)), s = await this.source.query(n.getValue(), "editor.recipes", { position: { line: t - 1, column: r.length } });
    } catch {
      s = null;
    }
    const l = () => {
      n.getLineContent(t) === r && this.edit([{ range: i(), text: r + "/" }]), this.editor.setPosition({ lineNumber: t, column: r.length + 2 }), this.editor.focus();
    };
    if (n.getVersionId() !== o + 1 || !s || s.recipes.length === 0) return l();
    (d = this.palette) == null || d.close(), Eh(), xd();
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
      let b = [], z = 0;
      const { symbol: N, colour: M } = yd("call"), T = () => {
        var V;
        const A = v.value.trim().toLowerCase();
        b = a.recipes.filter((O) => !A || O.name.toLowerCase().includes(A) || O.summary.toLowerCase().includes(A)), z = Math.min(z, Math.max(0, b.length - 1)), x.replaceChildren(), b.forEach((O, U) => {
          const I = document.createElement("div");
          I.className = "nb-nav-item" + (U === z ? " nb-sel" : ""), I.setAttribute("role", "option"), I.dataset.recipe = O.name, I.style.setProperty("--nb-group", M);
          const D = document.createElement("span");
          D.className = "nb-stmt-icon", D.innerHTML = `<svg viewBox="0 0 20 20" aria-hidden="true"><use href="#nb-i-${N}" width="20" height="20"/></svg>`;
          const H = document.createElement("span");
          H.className = "nb-stmt-text";
          const w = document.createElement("span");
          w.className = "nb-nav-name", w.textContent = O.name;
          const L = document.createElement("span");
          L.className = "nb-stmt-hint", L.textContent = O.summary || Object.keys(O.params.properties ?? {}).join(", "), H.append(w, L), I.append(D, H), I.onmousedown = (R) => R.preventDefault(), I.onclick = () => C(O), x.appendChild(I);
        }), (V = x.querySelector(".nb-sel")) == null || V.scrollIntoView({ block: "nearest" });
      };
      c.onkeydown = null, v.oninput = () => {
        if (v.value === "/") {
          m(!1), this.edit([{ range: i(), text: r + "//" }]), this.editor.setPosition({ lineNumber: t, column: r.length + 3 }), this.editor.focus();
          return;
        }
        z = 0, T();
      }, v.onkeydown = (A) => {
        A.key === "ArrowDown" || A.key === "ArrowUp" ? (A.preventDefault(), z = Math.max(0, Math.min(b.length - 1, z + (A.key === "ArrowDown" ? 1 : -1))), T()) : A.key === "Enter" ? (A.preventDefault(), b[z] && C(b[z])) : A.key === "Escape" && (A.preventDefault(), m(!0));
      }, T(), v.focus();
    }, C = (h) => {
      var O;
      const v = Object.entries(h.params.properties ?? {}), x = document.createElement("div");
      x.className = "nb-nav-head nb-call-head";
      const E = document.createElement("button");
      E.type = "button", E.textContent = "‹", E.setAttribute("aria-label", "Back to the recipes"), E.onclick = () => y();
      const b = document.createElement("code");
      b.textContent = h.name, x.append(E, b);
      const z = document.createElement("div");
      z.className = "nb-call-args";
      const N = v.map(([U, I]) => {
        const D = document.createElement("label"), H = document.createElement("span");
        H.textContent = `${U} `;
        const w = document.createElement("em");
        w.textContent = I.type ?? I.description ?? "", H.appendChild(w);
        const L = document.createElement("input");
        return L.dataset.param = U, L.spellcheck = !1, D.append(H, L), z.appendChild(D), { name: U, type: I.type, input: L };
      }), M = document.createElement("p");
      M.className = "nb-recipe-why";
      const T = document.createElement("button");
      T.type = "button", T.className = "nb-call-write", T.textContent = "Use the recipe";
      const A = document.createElement("span");
      A.className = "nb-nav-help", A.textContent = "Enter use · Esc back";
      const V = async () => {
        const U = { parent: a.parent, index: a.index };
        for (const H of N)
          H.input.value !== "" && (U[H.name] = H.type === "integer" || H.type === "number" ? Number(H.input.value) : H.input.value);
        let I;
        try {
          I = await this.source.query(n.getValue(), "op.preview", { op: h.name, params: U });
        } catch (H) {
          M.textContent = H instanceof Error ? H.message : String(H);
          return;
        }
        if (I.verdict !== "ok") {
          M.textContent = I.reasons.join("; ");
          return;
        }
        m(!1);
        const D = I.edits.flatMap(
          (H) => (H.op === "edit" ? H.edits ?? [] : []).map((w) => ({
            range: new this.monaco.Range(w.range.start.line + 1, w.range.start.column + 1, w.range.end.line + 1, w.range.end.column + 1),
            text: w.newText
          }))
        );
        n.getLineContent(t) === r && t < n.getLineCount() && D.push({ range: new this.monaco.Range(t, 1, t + 1, 1), text: "" }), this.editor.pushUndoStop(), this.edit(D), this.editor.pushUndoStop(), this.editor.focus();
      };
      T.onclick = () => void V(), c.replaceChildren(x, ...N.length ? [z] : [], M, T, A), c.onkeydown = (U) => {
        U.key === "Enter" ? (U.preventDefault(), V()) : U.key === "Escape" && (U.preventDefault(), y());
      }, (((O = N[0]) == null ? void 0 : O.input) ?? c).focus();
    };
    c.tabIndex = -1, c.addEventListener("focusout", (h) => {
      c.contains(h.relatedTarget) || setTimeout(() => p && !c.contains(document.activeElement) && m(!0), 0);
    }), this.editor.addOverlayWidget(f), this.palette = { close: () => m(!0) }, y();
  }
  /** Shows `e`'s code, faded, below statement `s` (where it would be written); none without them. */
  shadow(t, n) {
    this.editor.changeViewZones((r) => {
      if (this.shadowZone && r.removeZone(this.shadowZone), this.shadowZone = null, !t || !n) return;
      const i = wd(n.insert).split(`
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
    if (ic()) return l(Ch(s));
    r.querySelectorAll("input").forEach((a) => a.onblur = null), zh(r, s, {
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
` + t.indent), o = Lh(i), s = o ? o.text : i, l = r.getOffsetAt({ lineNumber: t.insertAt.line + 1, column: t.insertAt.column + 1 }), a = o ? -1 : s.indexOf("$0"), c = s.replace("$0", ""), f = r.getPositionAt(l);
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
const Ed = "nb-helper-style", ub = `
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
function db() {
  if (document.getElementById(Ed)) return;
  const e = document.createElement("style");
  e.id = Ed, e.textContent = ub + Xx, document.head.appendChild(e);
}
function zd(e) {
  return e.kind === "toggle" ? 4 : e.kind === "slot" ? Math.min(24, (e.name ?? "").length + 5) : e.kind === "fix" && e.message ? Math.min(26, e.label.length + 4) : Math.min(24, e.label.length + 4);
}
class fb {
  constructor(t, n, r, i = 300) {
    this.editor = t, this.monaco = n, this.source = r, this.delay = i, this.placed = [], this.shown = "", this.version = -1, this.previewed = [], this.timer = null, this.generation = 0, this.disposables = [], this.menu = null, this.navigator = null, this.acting = 0, this.waiting = !1, this.fixLine = -1, this.applying = !1, this.grown = [], db(), this.preview = t.createDecorationsCollection(), this.drafts = t.createDecorationsCollection(), t.updateOptions({ quickSuggestions: !1, suggestOnTriggerCharacters: !1, wordBasedSuggestions: "off" }), this.disposables.push(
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
    ), this.rail = new sb(t, n, r), this.statements = new cb(t, n, r, (o, s) => void this.openAt(o, s), this.rail), this.statements.reserved = (o) => this.reservedAtEnd(o), this.schedule(0);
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
    var C, k, j;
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
    const c = (k = this.placed.find((d) => d.node.contains(document.activeElement))) == null ? void 0 : k.helper.id, f = new Map(l.map((d) => [d.id, JSON.stringify(d)])), p = (d) => {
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
    }).reduce((i, o) => i + zd(o.helper), 0);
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
    const o = i ? " ".repeat(zd(t)) : "";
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
    var k;
    (k = this.menu) == null || k.close();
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
        const z = document.createElement("span");
        if (z.className = "nb-nav-name", z.textContent = x.label, b.appendChild(z), x.selected) {
          const N = document.createElement("span");
          N.className = "nb-nav-type nb-fit", N.textContent = "✓", b.appendChild(N);
        }
        b.onmouseenter = () => {
          var N;
          l !== E && (l = E, j.querySelectorAll(".nb-nav-item").forEach((M, T) => M.classList.toggle("nb-sel", T === E)), (N = x.edits) != null && N.length ? this.showPreview(x) : this.clearPreview());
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
const jd = (e, t = 16) => /* @__PURE__ */ u.jsx("svg", { width: t, height: t, "aria-hidden": "true", style: { flex: "none" }, children: /* @__PURE__ */ u.jsx("use", { href: `#nb-i-${e}`, width: t, height: t }) });
function pb(e) {
  return e.connector && e.operation ? `${e.connector.name} → ${e.operation}` : e.label ?? po[e.kind] ?? e.kind;
}
function hb({ functions: e, onPick: t, onClose: n }) {
  return /* @__PURE__ */ u.jsxs("nav", { className: "nb-rail-sidebar", "aria-label": "Flow", style: { width: 220, flex: "none", borderRight: "1px solid #e2e8f0", background: "#f8fafc", overflow: "auto", font: "12px var(--bviz-sans, system-ui)" }, children: [
    /* @__PURE__ */ u.jsxs("div", { style: { display: "flex", alignItems: "center", justifyContent: "space-between", padding: "8px 10px 4px" }, children: [
      /* @__PURE__ */ u.jsx("span", { style: { fontSize: 11, fontWeight: 600, letterSpacing: "0.06em", textTransform: "uppercase", color: "#64748b" }, children: "Flow" }),
      /* @__PURE__ */ u.jsx("button", { type: "button", "aria-label": "Close the side bar", onClick: n, style: { border: 0, background: "none", cursor: "pointer", color: "#64748b", fontSize: 14 }, children: "×" })
    ] }),
    e.map((r) => /* @__PURE__ */ u.jsxs("div", { style: { padding: "2px 6px 8px" }, children: [
      /* @__PURE__ */ u.jsxs("button", { type: "button", "data-step-line": r.first, onClick: () => t(r.first + 1), style: Md(0, !0), children: [
        jd(r.workflow ? "wstart" : "start"),
        /* @__PURE__ */ u.jsx("span", { style: Nd, children: r.name })
      ] }),
      r.steps.map((i) => /* @__PURE__ */ u.jsxs("button", { type: "button", "data-step-line": i.first, "data-kind": i.kind, title: i.text, onClick: () => t(i.first + 1), style: Md(i.depth + 1), children: [
        jd(Mh(i)),
        /* @__PURE__ */ u.jsx("span", { style: Nd, children: pb(i) })
      ] }, i.first))
    ] }, `${r.name}:${r.first}`))
  ] });
}
const Nd = { overflow: "hidden", textOverflow: "ellipsis", whiteSpace: "nowrap" }, Md = (e, t = !1) => ({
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
function mb(e, t) {
  if (e === t) return null;
  let n = 0;
  const r = Math.min(e.length, t.length);
  for (; n < r && e.charCodeAt(n) === t.charCodeAt(n); ) n++;
  let i = 0;
  for (; i < r - n && e.charCodeAt(e.length - 1 - i) === t.charCodeAt(t.length - 1 - i); ) i++;
  return { start: n, end: e.length - i, text: t.slice(n, t.length - i) };
}
let Td = !1;
function gb(e) {
  Td || (Td = !0, e.languages.register({ id: "ballerina", extensions: [".bal"] }), e.languages.setLanguageConfiguration("ballerina", {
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
const vb = {
  position: "relative",
  flex: 1,
  minHeight: 360,
  background: "var(--bviz-surface)"
};
function yb({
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
  const p = S.useRef(null), m = S.useRef(null), [y, C] = S.useState(!1), k = S.useRef(null), [j, d] = S.useState(null), h = S.useRef(f);
  h.current = f;
  const v = S.useCallback((N, M) => {
    p.current = N, m.current = M, gb(M), C(!0), c == null || c(N, M);
  }, [c]);
  S.useEffect(() => {
    const N = p.current, M = m.current;
    if (!y || !N || !M || !a) return;
    const T = new fb(N, M, a);
    k.current = T, T.rail.openLowCode = h.current ? (O) => {
      var U;
      return (U = h.current) == null ? void 0 : U.call(h, O);
    } : void 0;
    const A = () => d({ ...T.rail.state }), V = T.rail.subscribe(A);
    return A(), () => {
      V(), k.current = null, d(null), T.dispose();
    };
  }, [y, a]);
  const x = S.useCallback((N) => {
    var T;
    const M = p.current;
    M && (M.revealLineInCenterIfOutsideViewport(N), M.setPosition({ lineNumber: N, column: ((T = M.getModel()) == null ? void 0 : T.getLineFirstNonWhitespaceColumn(N)) || 1 }), M.focus());
  }, []), E = S.useCallback(
    (N, M) => {
      const T = (M == null ? void 0 : M.changes.map((A) => A.rangeOffset)) ?? [];
      t(N ?? "", T.length ? Math.min(...T) : void 0);
    },
    [t]
  ), b = S.useRef(null), z = S.useCallback(() => {
    const N = p.current, M = m.current, T = b.current, A = N == null ? void 0 : N.getModel();
    if (!N || !M || !T || !A) return;
    const V = T.decos.getRanges();
    M.editor.setModelMarkers(
      A,
      "ballerina-diag",
      T.items.map((O, U) => {
        const I = V[U];
        return {
          severity: O.severity,
          startLineNumber: I.startLineNumber,
          startColumn: I.startColumn,
          endLineNumber: I.endLineNumber,
          endColumn: I.endColumn,
          message: O.d.hint ? `${O.d.message}
${O.d.hint}` : O.d.message,
          source: O.d.code
        };
      })
    );
  }, []);
  return S.useEffect(() => {
    var H;
    const N = p.current, M = m.current, T = N == null ? void 0 : N.getModel();
    if (!N || !M || !T) return;
    const A = T.getValue(), V = l ?? A, O = V === A ? null : mb(V, A), U = O ? O.text.length - (O.end - O.start) : 0, I = [], D = [];
    for (const w of s ?? []) {
      let L = typeof w.start == "number" ? w.start : bb(V, (w.line ?? 1) - 1, w.col ?? 0), R = typeof w.end == "number" && w.end > L ? w.end : L;
      if (O && !(R <= O.start))
        if (L >= O.end)
          L += U, R += U;
        else
          continue;
      const $ = T.getPositionAt(L);
      let W = T.getPositionAt(R);
      if (W.lineNumber === $.lineNumber && W.column <= $.column) {
        const q = T.getLineLength($.lineNumber);
        W = { lineNumber: $.lineNumber, column: q > 0 ? Math.max(q + 1, $.column + 1) : $.column + 1 };
      }
      const K = w.severity === "warning" ? M.MarkerSeverity.Warning : w.severity === "info" ? M.MarkerSeverity.Hint : M.MarkerSeverity.Error;
      I.push({ d: w, severity: K }), D.push({
        range: new M.Range($.lineNumber, $.column, W.lineNumber, W.column),
        options: {
          stickiness: M.editor.TrackedRangeStickiness.NeverGrowsWhenTypingAtEdges,
          glyphMarginClassName: `mv2-glyph-${w.severity ?? "error"}`,
          glyphMarginHoverMessage: { value: w.hint ? `${w.message}

${w.hint}` : w.message }
        }
      });
    }
    return (H = b.current) == null || H.decos.clear(), b.current = { decos: N.createDecorationsCollection(D), items: I }, z(), () => {
      var L, R;
      (L = b.current) == null || L.decos.clear(), b.current = null;
      const w = (R = p.current) == null ? void 0 : R.getModel();
      m.current && w && m.current.editor.setModelMarkers(w, "ballerina-diag", []);
    };
  }, [s, l, y, z]), S.useEffect(() => {
    const N = p.current;
    if (!y || !N) return;
    const M = N.onDidChangeModelContent((T) => {
      const A = b.current, V = N.getModel();
      if (!A || !V || A.items.length === 0) return;
      const O = A.decos.getRanges(), U = /* @__PURE__ */ new Set();
      for (const L of T.changes) {
        const R = L.rangeOffset, $ = L.rangeOffset + L.text.length;
        O.forEach((W, K) => {
          const q = V.getOffsetAt({ lineNumber: W.startLineNumber, column: W.startColumn }), ae = V.getOffsetAt({ lineNumber: W.endLineNumber, column: W.endColumn });
          R <= ae && $ >= q && U.add(K);
        });
      }
      if (U.size === 0) return;
      const I = A.items.map((L, R) => R).filter((L) => !U.has(L)), D = A.decos.getRanges(), H = I.map((L) => ({ range: D[L], options: {} })), w = I.map((L) => A.items[L]);
      A.decos.set(
        H.map((L, R) => ({
          range: L.range,
          options: {
            stickiness: 1,
            glyphMarginClassName: `mv2-glyph-${w[R].d.severity ?? "error"}`,
            glyphMarginHoverMessage: { value: w[R].d.message }
          }
        }))
      ), A.items = w, z();
    });
    return () => M.dispose();
  }, [y, z]), /* @__PURE__ */ u.jsxs("div", { style: { ...vb, ...r, display: "flex" }, "aria-label": n, children: [
    (j == null ? void 0 : j.mode) === "sidebar" && /* @__PURE__ */ u.jsx(hb, { functions: j.functions, onPick: x, onClose: () => {
      var N;
      return (N = k.current) == null ? void 0 : N.rail.setMode("rail");
    } }),
    /* @__PURE__ */ u.jsx("div", { style: { flex: 1, minWidth: 0, height: "100%" }, children: /* @__PURE__ */ u.jsx(
      Kx,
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
          overflowWidgetsDomNode: xb()
        }
      }
    ) })
  ] });
}
function xb() {
  let e = document.getElementById("nb-monaco-overflow");
  return e || (e = document.createElement("div"), e.id = "nb-monaco-overflow", e.className = "monaco-editor", e.style.cssText = "position:fixed;top:0;left:0;width:0;height:0;z-index:50", document.body.append(e)), e;
}
function bb(e, t, n) {
  let r = 0;
  for (let i = 0; i < t; i++) {
    const o = e.indexOf(`
`, r);
    if (o < 0) return e.length;
    r = o + 1;
  }
  return Math.min(r + n, e.length);
}
const wb = {
  display: "flex",
  alignItems: "center",
  gap: 10,
  padding: "8px 12px",
  borderBottom: "1px solid var(--bviz-border)",
  background: "var(--bviz-surface-alt)",
  fontSize: 12,
  fontFamily: "var(--bviz-mono)"
}, kb = {
  display: "inline-flex",
  border: "1px solid var(--bviz-border)",
  borderRadius: 6,
  overflow: "hidden"
}, Sb = (e) => ({
  padding: "4px 12px",
  fontSize: 12,
  border: 0,
  background: e ? "var(--bviz-accent)" : "var(--bviz-surface)",
  color: e ? "#fff" : "var(--bviz-ink)",
  cursor: "pointer",
  fontFamily: "inherit"
}), Cb = {
  display: "flex",
  gap: 0,
  padding: "0 12px",
  borderBottom: "1px solid var(--bviz-border)",
  background: "var(--bviz-surface-alt)",
  overflowX: "auto"
}, Eb = (e) => ({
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
}), zb = {
  width: 6,
  height: 6,
  borderRadius: "50%",
  background: "var(--bviz-warn)"
}, jb = (e) => ({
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
function Nb({ mode: e, onChange: t }) {
  return /* @__PURE__ */ u.jsx("div", { style: kb, role: "tablist", "aria-label": "Editor mode", children: ["text", "lowcode", "graph"].map((n) => /* @__PURE__ */ u.jsx(
    "button",
    {
      type: "button",
      role: "tab",
      "aria-selected": e === n,
      style: Sb(e === n),
      onClick: () => t(n),
      children: n === "text" ? "Text" : n === "lowcode" ? "Low-code" : "Graph"
    },
    n
  )) });
}
function Mb({
  files: e,
  activePath: t,
  dirtyPaths: n,
  onSelect: r
}) {
  return e.length <= 1 ? null : /* @__PURE__ */ u.jsx("div", { style: Cb, role: "tablist", "aria-label": "Files", children: e.map((i) => /* @__PURE__ */ u.jsxs(
    "div",
    {
      role: "tab",
      "aria-selected": i.path === t,
      tabIndex: 0,
      style: Eb(i.path === t),
      onClick: () => r(i.path),
      onKeyDown: (o) => {
        (o.key === "Enter" || o.key === " ") && (o.preventDefault(), r(i.path));
      },
      children: [
        i.path,
        n.has(i.path) && /* @__PURE__ */ u.jsx("span", { style: zb })
      ]
    },
    i.path
  )) });
}
function Tb({
  state: e,
  statusText: t,
  charCount: n
}) {
  return /* @__PURE__ */ u.jsxs("div", { style: jb(e), children: [
    /* @__PURE__ */ u.jsx("span", { children: t }),
    /* @__PURE__ */ u.jsxs("span", { style: { fontFamily: "var(--bviz-mono)" }, children: [
      n,
      " chars · saved locally"
    ] })
  ] });
}
function Lb({ result: e }) {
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
const Pb = "balc.editor", $b = 400, Ph = (e) => `${Pb}.${e}.v1`;
function il(e) {
  var t;
  try {
    const n = window.localStorage.getItem(Ph(e));
    if (!n) return null;
    const r = JSON.parse(n);
    return (t = r == null ? void 0 : r.files) != null && t.length ? r : null;
  } catch {
    return null;
  }
}
function Rb(e, t) {
  try {
    window.localStorage.setItem(Ph(e), JSON.stringify(t));
  } catch {
  }
}
const _b = (e) => ({
  border: e ? "none" : "1px solid var(--bviz-border)",
  borderRadius: e ? 0 : 10,
  background: "var(--bviz-surface)",
  display: "flex",
  flexDirection: "column",
  ...e ? { flex: 1, minHeight: 0 } : { minHeight: 540 },
  overflow: "hidden"
});
function Ib(e) {
  const t = [];
  return e.errorCount > 0 && t.push(`${e.errorCount} error${e.errorCount === 1 ? "" : "s"}`), e.warningCount > 0 && t.push(`${e.warningCount} warning${e.warningCount === 1 ? "" : "s"}`), t.length === 0 && t.push(`${e.errors.length} issue${e.errors.length === 1 ? "" : "s"}`), t.join(", ") + (e.semanticRan ? "" : " (parse only)");
}
function Ab({ id: e, initial: t, host: n, hideTopBar: r }) {
  var H;
  const i = S.useMemo(
    () => t.map((w) => ({ ...w })),
    [t]
  ), [o, s] = S.useState(() => {
    var L, R, $;
    const w = (L = n == null ? void 0 : n.load) == null ? void 0 : L.call(n);
    if ((R = w == null ? void 0 : w.files) != null && R.length) return w.files;
    if (!n) {
      const W = il(e);
      if (($ = W == null ? void 0 : W.files) != null && $.length) return W.files;
    }
    return i.map((W) => ({ ...W }));
  }), [l, a] = S.useState(() => {
    var L, R;
    const w = (L = n == null ? void 0 : n.load) == null ? void 0 : L.call(n);
    if (w != null && w.active) return w.active;
    if (!n) {
      const $ = il(e);
      if ($ != null && $.active) return $.active;
    }
    return ((R = i[0]) == null ? void 0 : R.path) ?? "";
  }), [c, f] = S.useState(() => {
    if (n) return "text";
    const w = il(e);
    return (w == null ? void 0 : w.mode) ?? "text";
  }), [p, m] = S.useState(null), [y, C] = S.useState([]), [k, j] = S.useState(!1), [d, h] = S.useState(!1), [v, x] = S.useState(null), E = S.useRef(null);
  S.useEffect(() => {
    n || Rb(e, { files: o, active: l, mode: c });
  }, [n, e, o, l, c]);
  const b = S.useRef(n == null ? void 0 : n.onChange);
  b.current = n == null ? void 0 : n.onChange, S.useEffect(() => {
    var w;
    (w = b.current) == null || w.call(b, o);
  }, [o]), S.useEffect(() => {
    if (n != null && n.subscribe)
      return n.subscribe((w) => {
        s(w.map((L) => ({ ...L })));
      });
  }, [n]), S.useEffect(() => {
    if (n != null && n.disableValidation) {
      j(!1), m(null);
      return;
    }
    return j(!0), E.current != null && window.clearTimeout(E.current), E.current = window.setTimeout(async () => {
      const w = o.map((R) => `// === ${R.path} ===
${R.content}`).join(`
`), L = await hh(w);
      m(L), C(o.map((R) => ({ path: R.path, content: R.content }))), j(!1);
    }, $b), () => {
      E.current != null && window.clearTimeout(E.current);
    };
  }, [o, n]);
  const z = S.useMemo(
    () => o.find((w) => w.path === l) ?? o[0],
    [o, l]
  ), N = S.useMemo(() => {
    const w = /* @__PURE__ */ new Map();
    let L = 2, R = 0;
    for (const $ of y) {
      const W = `// === ${$.path} ===
`;
      R += W.length;
      const K = $.content.split(`
`).length;
      w.set($.path, { lineStart: L, byteStart: R, lineCount: K }), R += $.content.length + 1, L += K + 1;
    }
    return w;
  }, [y]), M = S.useMemo(() => {
    const w = p == null ? void 0 : p.errors;
    if (!(w != null && w.length)) return [];
    const L = N.get(l ?? "");
    if (!L) return w;
    const { lineStart: R, byteStart: $, lineCount: W } = L;
    return w.filter((K) => {
      const q = K.line ?? R;
      return q >= R && q < R + W;
    }).map((K) => ({
      ...K,
      line: (K.line ?? R) - R + 1,
      start: K.start != null ? K.start - $ : void 0,
      end: K.end != null ? K.end - $ : void 0
    }));
  }, [p, N, l]), T = S.useMemo(() => {
    const w = /* @__PURE__ */ new Map();
    for (const L of i) w.set(L.path, L.content);
    return w;
  }, [i]), A = S.useMemo(() => {
    const w = /* @__PURE__ */ new Set();
    for (const L of o)
      T.get(L.path) !== L.content && w.add(L.path);
    return w;
  }, [o, T]), V = S.useCallback(
    (w) => {
      s(
        (L) => L.map((R) => R.path === l ? { ...R, content: w } : R)
      );
    },
    [l]
  ), O = S.useCallback(() => {
    var L;
    if (!window.confirm("Discard local changes and restore the original program?"))
      return;
    const w = i.map((R) => ({ ...R }));
    s(w), a(((L = w[0]) == null ? void 0 : L.path) ?? "");
  }, [i]), U = S.useCallback(
    (w, L) => {
      s(
        (R) => R.map(($) => {
          if ($.path !== w.file) return $;
          const W = $.content.slice(0, w.bodySpan.start), K = $.content.slice(w.bodySpan.end);
          return { ...$, content: W + L + K };
        })
      );
    },
    []
  ), I = v ? "err" : k ? "pending" : p == null ? "none" : p.loadError ? "err" : p.valid ? "ok" : "err", D = v ? `Save failed: ${v}` : k ? "Validating…" : p == null ? n != null && n.disableValidation ? "Ready (host-managed validation)" : "Ready" : p.loadError ? p.loadError : p.valid && p.warningCount === 0 ? p.semanticRan ? "Parse + semantic OK" : "Parse OK" : Ib(p);
  return /* @__PURE__ */ u.jsx(
    "div",
    {
      className: "mv2-demo balc-editor-mount",
      style: r ? { padding: 0, flex: 1, display: "flex", flexDirection: "column" } : { padding: 0 },
      children: /* @__PURE__ */ u.jsxs("div", { style: _b(!!r), children: [
        !r && /* @__PURE__ */ u.jsxs("div", { style: wb, children: [
          /* @__PURE__ */ u.jsx("strong", { style: { fontSize: 12 }, children: "Ballerina Live Editor" }),
          /* @__PURE__ */ u.jsx(Nb, { mode: c, onChange: f }),
          /* @__PURE__ */ u.jsx("span", { style: { flex: 1 } }),
          /* @__PURE__ */ u.jsx("span", { style: { color: "var(--bviz-ink-muted)" }, children: A.size > 0 ? `${A.size} file${A.size === 1 ? "" : "s"} modified` : "unmodified" }),
          (n == null ? void 0 : n.save) && /* @__PURE__ */ u.jsx(
            "button",
            {
              type: "button",
              style: {
                ...Tr,
                background: A.size > 0 ? "var(--bviz-accent)" : Tr.background,
                color: A.size > 0 ? "#fff" : Tr.color,
                borderColor: A.size > 0 ? "var(--bviz-accent)" : Tr.borderColor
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
              disabled: d || A.size === 0,
              title: "Write the current contents back to disk",
              children: d ? "… Saving" : "💾 Save"
            }
          ),
          /* @__PURE__ */ u.jsx(
            "button",
            {
              type: "button",
              style: Tr,
              onClick: O,
              title: "Restore the original program",
              children: "⟳ Reset"
            }
          )
        ] }),
        r || c === "text" ? /* @__PURE__ */ u.jsxs(u.Fragment, { children: [
          !r && /* @__PURE__ */ u.jsx(
            Mb,
            {
              files: o,
              activePath: l,
              dirtyPaths: A,
              onSelect: a
            }
          ),
          /* @__PURE__ */ u.jsx(
            yb,
            {
              path: z == null ? void 0 : z.path,
              value: (z == null ? void 0 : z.content) ?? "",
              onChange: V,
              ariaLabel: `Source for ${(z == null ? void 0 : z.path) ?? ""}`,
              diagnostics: M,
              diagnosticsText: (H = y.find((w) => w.path === (z == null ? void 0 : z.path))) == null ? void 0 : H.content,
              helpers: z != null && z.path.endsWith(".bal") ? _0 : null
            },
            z == null ? void 0 : z.path
          ),
          /* @__PURE__ */ u.jsx(
            Tb,
            {
              state: I,
              statusText: D,
              charCount: (z == null ? void 0 : z.content.length) ?? 0
            }
          ),
          p && /* @__PURE__ */ u.jsx(Lb, { result: p })
        ] }) : c === "lowcode" && !r ? /* @__PURE__ */ u.jsx("div", { style: { flex: 1, display: "flex", padding: 12 }, children: /* @__PURE__ */ u.jsx(yy, { files: o, onPatchBody: U }) }) : r ? null : /* @__PURE__ */ u.jsx("div", { style: { flex: 1, display: "flex", padding: 12 }, children: /* @__PURE__ */ u.jsx(
          T0,
          {
            files: o,
            onFilesChange: (w) => s(w)
          }
        ) })
      ] })
    }
  );
}
function Ld(e) {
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
let Db = 0;
function Ob(e) {
  const [t, n] = S.useState(e.initial), [r, i] = S.useState(0);
  return S.useEffect(
    () => e.listen((o) => {
      n(o), i((s) => s + 1);
    }),
    [e]
  ), /* @__PURE__ */ u.jsx(
    Ab,
    {
      id: `${e.id}.${r}`,
      initial: t,
      hideTopBar: !0,
      host: { load: () => ({ files: t }), onChange: e.onChange }
    },
    r
  );
}
function Fb(e, t) {
  t.engineBase && qv(new URL(t.engineBase, document.baseURI).href);
  let n = t.files, r = null;
  const i = Kp(e);
  return e.classList.add("nbalc-editor"), i.render(
    /* @__PURE__ */ u.jsx(
      Ob,
      {
        id: `embed${Db++}`,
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
    run: () => I0(Ld(n)),
    async errors() {
      return (await hh(Ld(n))).errors.filter((s) => !s.severity || s.severity === "error").map((s) => ({ message: s.message, line: s.line }));
    },
    dispose: () => i.unmount()
  };
}
export {
  Fb as mountEditor
};
