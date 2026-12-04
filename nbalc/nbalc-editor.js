import { s as qh } from "./nbalc-textDiff-BLTp0eTv.js";
function Gh(e) {
  return e && e.__esModule && Object.prototype.hasOwnProperty.call(e, "default") ? e.default : e;
}
var Id = { exports: {} }, Xo = {}, Dd = { exports: {} }, q = {};
/**
 * @license React
 * react.production.min.js
 *
 * Copyright (c) Facebook, Inc. and its affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */
var xi = Symbol.for("react.element"), Xh = Symbol.for("react.portal"), Zh = Symbol.for("react.fragment"), Jh = Symbol.for("react.strict_mode"), em = Symbol.for("react.profiler"), tm = Symbol.for("react.provider"), nm = Symbol.for("react.context"), rm = Symbol.for("react.forward_ref"), im = Symbol.for("react.suspense"), om = Symbol.for("react.memo"), sm = Symbol.for("react.lazy"), Sc = Symbol.iterator;
function lm(e) {
  return e === null || typeof e != "object" ? null : (e = Sc && e[Sc] || e["@@iterator"], typeof e == "function" ? e : null);
}
var Ad = { isMounted: function() {
  return !1;
}, enqueueForceUpdate: function() {
}, enqueueReplaceState: function() {
}, enqueueSetState: function() {
} }, Od = Object.assign, Wd = {};
function mr(e, t, n) {
  this.props = e, this.context = t, this.refs = Wd, this.updater = n || Ad;
}
mr.prototype.isReactComponent = {};
mr.prototype.setState = function(e, t) {
  if (typeof e != "object" && typeof e != "function" && e != null) throw Error("setState(...): takes an object of state variables to update or a function which returns an object of state variables.");
  this.updater.enqueueSetState(this, e, t, "setState");
};
mr.prototype.forceUpdate = function(e) {
  this.updater.enqueueForceUpdate(this, e, "forceUpdate");
};
function Bd() {
}
Bd.prototype = mr.prototype;
function da(e, t, n) {
  this.props = e, this.context = t, this.refs = Wd, this.updater = n || Ad;
}
var fa = da.prototype = new Bd();
fa.constructor = da;
Od(fa, mr.prototype);
fa.isPureReactComponent = !0;
var Cc = Array.isArray, Fd = Object.prototype.hasOwnProperty, pa = { current: null }, Hd = { key: !0, ref: !0, __self: !0, __source: !0 };
function Ud(e, t, n) {
  var r, i = {}, o = null, s = null;
  if (t != null) for (r in t.ref !== void 0 && (s = t.ref), t.key !== void 0 && (o = "" + t.key), t) Fd.call(t, r) && !Hd.hasOwnProperty(r) && (i[r] = t[r]);
  var l = arguments.length - 2;
  if (l === 1) i.children = n;
  else if (1 < l) {
    for (var a = Array(l), c = 0; c < l; c++) a[c] = arguments[c + 2];
    i.children = a;
  }
  if (e && e.defaultProps) for (r in l = e.defaultProps, l) i[r] === void 0 && (i[r] = l[r]);
  return { $$typeof: xi, type: e, key: o, ref: s, props: i, _owner: pa.current };
}
function am(e, t) {
  return { $$typeof: xi, type: e.type, key: t, ref: e.ref, props: e.props, _owner: e._owner };
}
function ha(e) {
  return typeof e == "object" && e !== null && e.$$typeof === xi;
}
function cm(e) {
  var t = { "=": "=0", ":": "=2" };
  return "$" + e.replace(/[=:]/g, function(n) {
    return t[n];
  });
}
var Ec = /\/+/g;
function Ss(e, t) {
  return typeof e == "object" && e !== null && e.key != null ? cm("" + e.key) : t.toString(36);
}
function oo(e, t, n, r, i) {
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
        case xi:
        case Xh:
          s = !0;
      }
  }
  if (s) return s = e, i = i(s), e = r === "" ? "." + Ss(s, 0) : r, Cc(i) ? (n = "", e != null && (n = e.replace(Ec, "$&/") + "/"), oo(i, t, n, "", function(c) {
    return c;
  })) : i != null && (ha(i) && (i = am(i, n + (!i.key || s && s.key === i.key ? "" : ("" + i.key).replace(Ec, "$&/") + "/") + e)), t.push(i)), 1;
  if (s = 0, r = r === "" ? "." : r + ":", Cc(e)) for (var l = 0; l < e.length; l++) {
    o = e[l];
    var a = r + Ss(o, l);
    s += oo(o, t, n, a, i);
  }
  else if (a = lm(e), typeof a == "function") for (e = a.call(e), l = 0; !(o = e.next()).done; ) o = o.value, a = r + Ss(o, l++), s += oo(o, t, n, a, i);
  else if (o === "object") throw t = String(e), Error("Objects are not valid as a React child (found: " + (t === "[object Object]" ? "object with keys {" + Object.keys(e).join(", ") + "}" : t) + "). If you meant to render a collection of children, use an array instead.");
  return s;
}
function Ti(e, t, n) {
  if (e == null) return e;
  var r = [], i = 0;
  return oo(e, r, "", "", function(o) {
    return t.call(n, o, i++);
  }), r;
}
function um(e) {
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
var Le = { current: null }, so = { transition: null }, dm = { ReactCurrentDispatcher: Le, ReactCurrentBatchConfig: so, ReactCurrentOwner: pa };
function Vd() {
  throw Error("act(...) is not supported in production builds of React.");
}
q.Children = { map: Ti, forEach: function(e, t, n) {
  Ti(e, function() {
    t.apply(this, arguments);
  }, n);
}, count: function(e) {
  var t = 0;
  return Ti(e, function() {
    t++;
  }), t;
}, toArray: function(e) {
  return Ti(e, function(t) {
    return t;
  }) || [];
}, only: function(e) {
  if (!ha(e)) throw Error("React.Children.only expected to receive a single React element child.");
  return e;
} };
q.Component = mr;
q.Fragment = Zh;
q.Profiler = em;
q.PureComponent = da;
q.StrictMode = Jh;
q.Suspense = im;
q.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED = dm;
q.act = Vd;
q.cloneElement = function(e, t, n) {
  if (e == null) throw Error("React.cloneElement(...): The argument must be a React element, but you passed " + e + ".");
  var r = Od({}, e.props), i = e.key, o = e.ref, s = e._owner;
  if (t != null) {
    if (t.ref !== void 0 && (o = t.ref, s = pa.current), t.key !== void 0 && (i = "" + t.key), e.type && e.type.defaultProps) var l = e.type.defaultProps;
    for (a in t) Fd.call(t, a) && !Hd.hasOwnProperty(a) && (r[a] = t[a] === void 0 && l !== void 0 ? l[a] : t[a]);
  }
  var a = arguments.length - 2;
  if (a === 1) r.children = n;
  else if (1 < a) {
    l = Array(a);
    for (var c = 0; c < a; c++) l[c] = arguments[c + 2];
    r.children = l;
  }
  return { $$typeof: xi, type: e.type, key: i, ref: o, props: r, _owner: s };
};
q.createContext = function(e) {
  return e = { $$typeof: nm, _currentValue: e, _currentValue2: e, _threadCount: 0, Provider: null, Consumer: null, _defaultValue: null, _globalName: null }, e.Provider = { $$typeof: tm, _context: e }, e.Consumer = e;
};
q.createElement = Ud;
q.createFactory = function(e) {
  var t = Ud.bind(null, e);
  return t.type = e, t;
};
q.createRef = function() {
  return { current: null };
};
q.forwardRef = function(e) {
  return { $$typeof: rm, render: e };
};
q.isValidElement = ha;
q.lazy = function(e) {
  return { $$typeof: sm, _payload: { _status: -1, _result: e }, _init: um };
};
q.memo = function(e, t) {
  return { $$typeof: om, type: e, compare: t === void 0 ? null : t };
};
q.startTransition = function(e) {
  var t = so.transition;
  so.transition = {};
  try {
    e();
  } finally {
    so.transition = t;
  }
};
q.unstable_act = Vd;
q.useCallback = function(e, t) {
  return Le.current.useCallback(e, t);
};
q.useContext = function(e) {
  return Le.current.useContext(e);
};
q.useDebugValue = function() {
};
q.useDeferredValue = function(e) {
  return Le.current.useDeferredValue(e);
};
q.useEffect = function(e, t) {
  return Le.current.useEffect(e, t);
};
q.useId = function() {
  return Le.current.useId();
};
q.useImperativeHandle = function(e, t, n) {
  return Le.current.useImperativeHandle(e, t, n);
};
q.useInsertionEffect = function(e, t) {
  return Le.current.useInsertionEffect(e, t);
};
q.useLayoutEffect = function(e, t) {
  return Le.current.useLayoutEffect(e, t);
};
q.useMemo = function(e, t) {
  return Le.current.useMemo(e, t);
};
q.useReducer = function(e, t, n) {
  return Le.current.useReducer(e, t, n);
};
q.useRef = function(e) {
  return Le.current.useRef(e);
};
q.useState = function(e) {
  return Le.current.useState(e);
};
q.useSyncExternalStore = function(e, t, n) {
  return Le.current.useSyncExternalStore(e, t, n);
};
q.useTransition = function() {
  return Le.current.useTransition();
};
q.version = "18.3.1";
Dd.exports = q;
var x = Dd.exports;
const Zn = /* @__PURE__ */ Gh(x);
/**
 * @license React
 * react-jsx-runtime.production.min.js
 *
 * Copyright (c) Facebook, Inc. and its affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */
var fm = x, pm = Symbol.for("react.element"), hm = Symbol.for("react.fragment"), mm = Object.prototype.hasOwnProperty, gm = fm.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED.ReactCurrentOwner, vm = { key: !0, ref: !0, __self: !0, __source: !0 };
function Kd(e, t, n) {
  var r, i = {}, o = null, s = null;
  n !== void 0 && (o = "" + n), t.key !== void 0 && (o = "" + t.key), t.ref !== void 0 && (s = t.ref);
  for (r in t) mm.call(t, r) && !vm.hasOwnProperty(r) && (i[r] = t[r]);
  if (e && e.defaultProps) for (r in t = e.defaultProps, t) i[r] === void 0 && (i[r] = t[r]);
  return { $$typeof: pm, type: e, key: o, ref: s, props: i, _owner: gm.current };
}
Xo.Fragment = hm;
Xo.jsx = Kd;
Xo.jsxs = Kd;
Id.exports = Xo;
var u = Id.exports, Qd = { exports: {} }, Ke = {}, Yd = { exports: {} }, qd = {};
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
  function t(M, L) {
    var O = M.length;
    M.push(L);
    e: for (; 0 < O; ) {
      var R = O - 1 >>> 1, B = M[R];
      if (0 < i(B, L)) M[R] = L, M[O] = B, O = R;
      else break e;
    }
  }
  function n(M) {
    return M.length === 0 ? null : M[0];
  }
  function r(M) {
    if (M.length === 0) return null;
    var L = M[0], O = M.pop();
    if (O !== L) {
      M[0] = O;
      e: for (var R = 0, B = M.length, Q = B >>> 1; R < Q; ) {
        var K = 2 * (R + 1) - 1, J = M[K], je = K + 1, ee = M[je];
        if (0 > i(J, O)) je < B && 0 > i(ee, J) ? (M[R] = ee, M[je] = O, R = je) : (M[R] = J, M[K] = O, R = K);
        else if (je < B && 0 > i(ee, O)) M[R] = ee, M[je] = O, R = je;
        else break e;
      }
    }
    return L;
  }
  function i(M, L) {
    var O = M.sortIndex - L.sortIndex;
    return O !== 0 ? O : M.id - L.id;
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
  var a = [], c = [], f = 1, p = null, m = 3, g = !1, b = !1, k = !1, C = typeof setTimeout == "function" ? setTimeout : null, d = typeof clearTimeout == "function" ? clearTimeout : null, h = typeof setImmediate < "u" ? setImmediate : null;
  typeof navigator < "u" && navigator.scheduling !== void 0 && navigator.scheduling.isInputPending !== void 0 && navigator.scheduling.isInputPending.bind(navigator.scheduling);
  function v(M) {
    for (var L = n(c); L !== null; ) {
      if (L.callback === null) r(c);
      else if (L.startTime <= M) r(c), L.sortIndex = L.expirationTime, t(a, L);
      else break;
      L = n(c);
    }
  }
  function z(M) {
    if (k = !1, v(M), !b) if (n(a) !== null) b = !0, I(j);
    else {
      var L = n(c);
      L !== null && F(z, L.startTime - M);
    }
  }
  function j(M, L) {
    b = !1, k && (k = !1, d(N), N = -1), g = !0;
    var O = m;
    try {
      for (v(L), p = n(a); p !== null && (!(p.expirationTime > L) || M && !W()); ) {
        var R = p.callback;
        if (typeof R == "function") {
          p.callback = null, m = p.priorityLevel;
          var B = R(p.expirationTime <= L);
          L = e.unstable_now(), typeof B == "function" ? p.callback = B : p === n(a) && r(a), v(L);
        } else r(a);
        p = n(a);
      }
      if (p !== null) var Q = !0;
      else {
        var K = n(c);
        K !== null && F(z, K.startTime - L), Q = !1;
      }
      return Q;
    } finally {
      p = null, m = O, g = !1;
    }
  }
  var E = !1, w = null, N = -1, S = 5, T = -1;
  function W() {
    return !(e.unstable_now() - T < S);
  }
  function P() {
    if (w !== null) {
      var M = e.unstable_now();
      T = M;
      var L = !0;
      try {
        L = w(!0, M);
      } finally {
        L ? D() : (E = !1, w = null);
      }
    } else E = !1;
  }
  var D;
  if (typeof h == "function") D = function() {
    h(P);
  };
  else if (typeof MessageChannel < "u") {
    var V = new MessageChannel(), _ = V.port2;
    V.port1.onmessage = P, D = function() {
      _.postMessage(null);
    };
  } else D = function() {
    C(P, 0);
  };
  function I(M) {
    w = M, E || (E = !0, D());
  }
  function F(M, L) {
    N = C(function() {
      M(e.unstable_now());
    }, L);
  }
  e.unstable_IdlePriority = 5, e.unstable_ImmediatePriority = 1, e.unstable_LowPriority = 4, e.unstable_NormalPriority = 3, e.unstable_Profiling = null, e.unstable_UserBlockingPriority = 2, e.unstable_cancelCallback = function(M) {
    M.callback = null;
  }, e.unstable_continueExecution = function() {
    b || g || (b = !0, I(j));
  }, e.unstable_forceFrameRate = function(M) {
    0 > M || 125 < M ? console.error("forceFrameRate takes a positive int between 0 and 125, forcing frame rates higher than 125 fps is not supported") : S = 0 < M ? Math.floor(1e3 / M) : 5;
  }, e.unstable_getCurrentPriorityLevel = function() {
    return m;
  }, e.unstable_getFirstCallbackNode = function() {
    return n(a);
  }, e.unstable_next = function(M) {
    switch (m) {
      case 1:
      case 2:
      case 3:
        var L = 3;
        break;
      default:
        L = m;
    }
    var O = m;
    m = L;
    try {
      return M();
    } finally {
      m = O;
    }
  }, e.unstable_pauseExecution = function() {
  }, e.unstable_requestPaint = function() {
  }, e.unstable_runWithPriority = function(M, L) {
    switch (M) {
      case 1:
      case 2:
      case 3:
      case 4:
      case 5:
        break;
      default:
        M = 3;
    }
    var O = m;
    m = M;
    try {
      return L();
    } finally {
      m = O;
    }
  }, e.unstable_scheduleCallback = function(M, L, O) {
    var R = e.unstable_now();
    switch (typeof O == "object" && O !== null ? (O = O.delay, O = typeof O == "number" && 0 < O ? R + O : R) : O = R, M) {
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
    return B = O + B, M = { id: f++, callback: L, priorityLevel: M, startTime: O, expirationTime: B, sortIndex: -1 }, O > R ? (M.sortIndex = O, t(c, M), n(a) === null && M === n(c) && (k ? (d(N), N = -1) : k = !0, F(z, O - R))) : (M.sortIndex = B, t(a, M), b || g || (b = !0, I(j))), M;
  }, e.unstable_shouldYield = W, e.unstable_wrapCallback = function(M) {
    var L = m;
    return function() {
      var O = m;
      m = L;
      try {
        return M.apply(this, arguments);
      } finally {
        m = O;
      }
    };
  };
})(qd);
Yd.exports = qd;
var ym = Yd.exports;
/**
 * @license React
 * react-dom.production.min.js
 *
 * Copyright (c) Facebook, Inc. and its affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */
var bm = x, Ve = ym;
function A(e) {
  for (var t = "https://reactjs.org/docs/error-decoder.html?invariant=" + e, n = 1; n < arguments.length; n++) t += "&args[]=" + encodeURIComponent(arguments[n]);
  return "Minified React error #" + e + "; visit " + t + " for the full message or use the non-minified dev environment for full errors and additional helpful warnings.";
}
var Gd = /* @__PURE__ */ new Set(), ei = {};
function Ln(e, t) {
  lr(e, t), lr(e + "Capture", t);
}
function lr(e, t) {
  for (ei[e] = t, e = 0; e < t.length; e++) Gd.add(t[e]);
}
var Mt = !(typeof window > "u" || typeof window.document > "u" || typeof window.document.createElement > "u"), fl = Object.prototype.hasOwnProperty, xm = /^[:A-Z_a-z\u00C0-\u00D6\u00D8-\u00F6\u00F8-\u02FF\u0370-\u037D\u037F-\u1FFF\u200C-\u200D\u2070-\u218F\u2C00-\u2FEF\u3001-\uD7FF\uF900-\uFDCF\uFDF0-\uFFFD][:A-Z_a-z\u00C0-\u00D6\u00D8-\u00F6\u00F8-\u02FF\u0370-\u037D\u037F-\u1FFF\u200C-\u200D\u2070-\u218F\u2C00-\u2FEF\u3001-\uD7FF\uF900-\uFDCF\uFDF0-\uFFFD\-.0-9\u00B7\u0300-\u036F\u203F-\u2040]*$/, zc = {}, jc = {};
function wm(e) {
  return fl.call(jc, e) ? !0 : fl.call(zc, e) ? !1 : xm.test(e) ? jc[e] = !0 : (zc[e] = !0, !1);
}
function km(e, t, n, r) {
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
function Sm(e, t, n, r) {
  if (t === null || typeof t > "u" || km(e, t, n, r)) return !0;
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
function Te(e, t, n, r, i, o, s) {
  this.acceptsBooleans = t === 2 || t === 3 || t === 4, this.attributeName = r, this.attributeNamespace = i, this.mustUseProperty = n, this.propertyName = e, this.type = t, this.sanitizeURL = o, this.removeEmptyString = s;
}
var ke = {};
"children dangerouslySetInnerHTML defaultValue defaultChecked innerHTML suppressContentEditableWarning suppressHydrationWarning style".split(" ").forEach(function(e) {
  ke[e] = new Te(e, 0, !1, e, null, !1, !1);
});
[["acceptCharset", "accept-charset"], ["className", "class"], ["htmlFor", "for"], ["httpEquiv", "http-equiv"]].forEach(function(e) {
  var t = e[0];
  ke[t] = new Te(t, 1, !1, e[1], null, !1, !1);
});
["contentEditable", "draggable", "spellCheck", "value"].forEach(function(e) {
  ke[e] = new Te(e, 2, !1, e.toLowerCase(), null, !1, !1);
});
["autoReverse", "externalResourcesRequired", "focusable", "preserveAlpha"].forEach(function(e) {
  ke[e] = new Te(e, 2, !1, e, null, !1, !1);
});
"allowFullScreen async autoFocus autoPlay controls default defer disabled disablePictureInPicture disableRemotePlayback formNoValidate hidden loop noModule noValidate open playsInline readOnly required reversed scoped seamless itemScope".split(" ").forEach(function(e) {
  ke[e] = new Te(e, 3, !1, e.toLowerCase(), null, !1, !1);
});
["checked", "multiple", "muted", "selected"].forEach(function(e) {
  ke[e] = new Te(e, 3, !0, e, null, !1, !1);
});
["capture", "download"].forEach(function(e) {
  ke[e] = new Te(e, 4, !1, e, null, !1, !1);
});
["cols", "rows", "size", "span"].forEach(function(e) {
  ke[e] = new Te(e, 6, !1, e, null, !1, !1);
});
["rowSpan", "start"].forEach(function(e) {
  ke[e] = new Te(e, 5, !1, e.toLowerCase(), null, !1, !1);
});
var ma = /[\-:]([a-z])/g;
function ga(e) {
  return e[1].toUpperCase();
}
"accent-height alignment-baseline arabic-form baseline-shift cap-height clip-path clip-rule color-interpolation color-interpolation-filters color-profile color-rendering dominant-baseline enable-background fill-opacity fill-rule flood-color flood-opacity font-family font-size font-size-adjust font-stretch font-style font-variant font-weight glyph-name glyph-orientation-horizontal glyph-orientation-vertical horiz-adv-x horiz-origin-x image-rendering letter-spacing lighting-color marker-end marker-mid marker-start overline-position overline-thickness paint-order panose-1 pointer-events rendering-intent shape-rendering stop-color stop-opacity strikethrough-position strikethrough-thickness stroke-dasharray stroke-dashoffset stroke-linecap stroke-linejoin stroke-miterlimit stroke-opacity stroke-width text-anchor text-decoration text-rendering underline-position underline-thickness unicode-bidi unicode-range units-per-em v-alphabetic v-hanging v-ideographic v-mathematical vector-effect vert-adv-y vert-origin-x vert-origin-y word-spacing writing-mode xmlns:xlink x-height".split(" ").forEach(function(e) {
  var t = e.replace(
    ma,
    ga
  );
  ke[t] = new Te(t, 1, !1, e, null, !1, !1);
});
"xlink:actuate xlink:arcrole xlink:role xlink:show xlink:title xlink:type".split(" ").forEach(function(e) {
  var t = e.replace(ma, ga);
  ke[t] = new Te(t, 1, !1, e, "http://www.w3.org/1999/xlink", !1, !1);
});
["xml:base", "xml:lang", "xml:space"].forEach(function(e) {
  var t = e.replace(ma, ga);
  ke[t] = new Te(t, 1, !1, e, "http://www.w3.org/XML/1998/namespace", !1, !1);
});
["tabIndex", "crossOrigin"].forEach(function(e) {
  ke[e] = new Te(e, 1, !1, e.toLowerCase(), null, !1, !1);
});
ke.xlinkHref = new Te("xlinkHref", 1, !1, "xlink:href", "http://www.w3.org/1999/xlink", !0, !1);
["src", "href", "action", "formAction"].forEach(function(e) {
  ke[e] = new Te(e, 1, !1, e.toLowerCase(), null, !0, !0);
});
function va(e, t, n, r) {
  var i = ke.hasOwnProperty(t) ? ke[t] : null;
  (i !== null ? i.type !== 0 : r || !(2 < t.length) || t[0] !== "o" && t[0] !== "O" || t[1] !== "n" && t[1] !== "N") && (Sm(t, n, i, r) && (n = null), r || i === null ? wm(t) && (n === null ? e.removeAttribute(t) : e.setAttribute(t, "" + n)) : i.mustUseProperty ? e[i.propertyName] = n === null ? i.type === 3 ? !1 : "" : n : (t = i.attributeName, r = i.attributeNamespace, n === null ? e.removeAttribute(t) : (i = i.type, n = i === 3 || i === 4 && n === !0 ? "" : "" + n, r ? e.setAttributeNS(r, t, n) : e.setAttribute(t, n))));
}
var Pt = bm.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED, $i = Symbol.for("react.element"), An = Symbol.for("react.portal"), On = Symbol.for("react.fragment"), ya = Symbol.for("react.strict_mode"), pl = Symbol.for("react.profiler"), Xd = Symbol.for("react.provider"), Zd = Symbol.for("react.context"), ba = Symbol.for("react.forward_ref"), hl = Symbol.for("react.suspense"), ml = Symbol.for("react.suspense_list"), xa = Symbol.for("react.memo"), At = Symbol.for("react.lazy"), Jd = Symbol.for("react.offscreen"), Nc = Symbol.iterator;
function wr(e) {
  return e === null || typeof e != "object" ? null : (e = Nc && e[Nc] || e["@@iterator"], typeof e == "function" ? e : null);
}
var ue = Object.assign, Cs;
function Ir(e) {
  if (Cs === void 0) try {
    throw Error();
  } catch (n) {
    var t = n.stack.trim().match(/\n( *(at )?)/);
    Cs = t && t[1] || "";
  }
  return `
` + Cs + e;
}
var Es = !1;
function zs(e, t) {
  if (!e || Es) return "";
  Es = !0;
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
    Es = !1, Error.prepareStackTrace = n;
  }
  return (e = e ? e.displayName || e.name : "") ? Ir(e) : "";
}
function Cm(e) {
  switch (e.tag) {
    case 5:
      return Ir(e.type);
    case 16:
      return Ir("Lazy");
    case 13:
      return Ir("Suspense");
    case 19:
      return Ir("SuspenseList");
    case 0:
    case 2:
    case 15:
      return e = zs(e.type, !1), e;
    case 11:
      return e = zs(e.type.render, !1), e;
    case 1:
      return e = zs(e.type, !0), e;
    default:
      return "";
  }
}
function gl(e) {
  if (e == null) return null;
  if (typeof e == "function") return e.displayName || e.name || null;
  if (typeof e == "string") return e;
  switch (e) {
    case On:
      return "Fragment";
    case An:
      return "Portal";
    case pl:
      return "Profiler";
    case ya:
      return "StrictMode";
    case hl:
      return "Suspense";
    case ml:
      return "SuspenseList";
  }
  if (typeof e == "object") switch (e.$$typeof) {
    case Zd:
      return (e.displayName || "Context") + ".Consumer";
    case Xd:
      return (e._context.displayName || "Context") + ".Provider";
    case ba:
      var t = e.render;
      return e = e.displayName, e || (e = t.displayName || t.name || "", e = e !== "" ? "ForwardRef(" + e + ")" : "ForwardRef"), e;
    case xa:
      return t = e.displayName || null, t !== null ? t : gl(e.type) || "Memo";
    case At:
      t = e._payload, e = e._init;
      try {
        return gl(e(t));
      } catch {
      }
  }
  return null;
}
function Em(e) {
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
      return gl(t);
    case 8:
      return t === ya ? "StrictMode" : "Mode";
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
function Jt(e) {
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
function ef(e) {
  var t = e.type;
  return (e = e.nodeName) && e.toLowerCase() === "input" && (t === "checkbox" || t === "radio");
}
function zm(e) {
  var t = ef(e) ? "checked" : "value", n = Object.getOwnPropertyDescriptor(e.constructor.prototype, t), r = "" + e[t];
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
function Pi(e) {
  e._valueTracker || (e._valueTracker = zm(e));
}
function tf(e) {
  if (!e) return !1;
  var t = e._valueTracker;
  if (!t) return !0;
  var n = t.getValue(), r = "";
  return e && (r = ef(e) ? e.checked ? "true" : "false" : e.value), e = r, e !== n ? (t.setValue(e), !0) : !1;
}
function bo(e) {
  if (e = e || (typeof document < "u" ? document : void 0), typeof e > "u") return null;
  try {
    return e.activeElement || e.body;
  } catch {
    return e.body;
  }
}
function vl(e, t) {
  var n = t.checked;
  return ue({}, t, { defaultChecked: void 0, defaultValue: void 0, value: void 0, checked: n ?? e._wrapperState.initialChecked });
}
function Mc(e, t) {
  var n = t.defaultValue == null ? "" : t.defaultValue, r = t.checked != null ? t.checked : t.defaultChecked;
  n = Jt(t.value != null ? t.value : n), e._wrapperState = { initialChecked: r, initialValue: n, controlled: t.type === "checkbox" || t.type === "radio" ? t.checked != null : t.value != null };
}
function nf(e, t) {
  t = t.checked, t != null && va(e, "checked", t, !1);
}
function yl(e, t) {
  nf(e, t);
  var n = Jt(t.value), r = t.type;
  if (n != null) r === "number" ? (n === 0 && e.value === "" || e.value != n) && (e.value = "" + n) : e.value !== "" + n && (e.value = "" + n);
  else if (r === "submit" || r === "reset") {
    e.removeAttribute("value");
    return;
  }
  t.hasOwnProperty("value") ? bl(e, t.type, n) : t.hasOwnProperty("defaultValue") && bl(e, t.type, Jt(t.defaultValue)), t.checked == null && t.defaultChecked != null && (e.defaultChecked = !!t.defaultChecked);
}
function Lc(e, t, n) {
  if (t.hasOwnProperty("value") || t.hasOwnProperty("defaultValue")) {
    var r = t.type;
    if (!(r !== "submit" && r !== "reset" || t.value !== void 0 && t.value !== null)) return;
    t = "" + e._wrapperState.initialValue, n || t === e.value || (e.value = t), e.defaultValue = t;
  }
  n = e.name, n !== "" && (e.name = ""), e.defaultChecked = !!e._wrapperState.initialChecked, n !== "" && (e.name = n);
}
function bl(e, t, n) {
  (t !== "number" || bo(e.ownerDocument) !== e) && (n == null ? e.defaultValue = "" + e._wrapperState.initialValue : e.defaultValue !== "" + n && (e.defaultValue = "" + n));
}
var Dr = Array.isArray;
function Jn(e, t, n, r) {
  if (e = e.options, t) {
    t = {};
    for (var i = 0; i < n.length; i++) t["$" + n[i]] = !0;
    for (n = 0; n < e.length; n++) i = t.hasOwnProperty("$" + e[n].value), e[n].selected !== i && (e[n].selected = i), i && r && (e[n].defaultSelected = !0);
  } else {
    for (n = "" + Jt(n), t = null, i = 0; i < e.length; i++) {
      if (e[i].value === n) {
        e[i].selected = !0, r && (e[i].defaultSelected = !0);
        return;
      }
      t !== null || e[i].disabled || (t = e[i]);
    }
    t !== null && (t.selected = !0);
  }
}
function xl(e, t) {
  if (t.dangerouslySetInnerHTML != null) throw Error(A(91));
  return ue({}, t, { value: void 0, defaultValue: void 0, children: "" + e._wrapperState.initialValue });
}
function Tc(e, t) {
  var n = t.value;
  if (n == null) {
    if (n = t.children, t = t.defaultValue, n != null) {
      if (t != null) throw Error(A(92));
      if (Dr(n)) {
        if (1 < n.length) throw Error(A(93));
        n = n[0];
      }
      t = n;
    }
    t == null && (t = ""), n = t;
  }
  e._wrapperState = { initialValue: Jt(n) };
}
function rf(e, t) {
  var n = Jt(t.value), r = Jt(t.defaultValue);
  n != null && (n = "" + n, n !== e.value && (e.value = n), t.defaultValue == null && e.defaultValue !== n && (e.defaultValue = n)), r != null && (e.defaultValue = "" + r);
}
function $c(e) {
  var t = e.textContent;
  t === e._wrapperState.initialValue && t !== "" && t !== null && (e.value = t);
}
function of(e) {
  switch (e) {
    case "svg":
      return "http://www.w3.org/2000/svg";
    case "math":
      return "http://www.w3.org/1998/Math/MathML";
    default:
      return "http://www.w3.org/1999/xhtml";
  }
}
function wl(e, t) {
  return e == null || e === "http://www.w3.org/1999/xhtml" ? of(t) : e === "http://www.w3.org/2000/svg" && t === "foreignObject" ? "http://www.w3.org/1999/xhtml" : e;
}
var Ri, sf = function(e) {
  return typeof MSApp < "u" && MSApp.execUnsafeLocalFunction ? function(t, n, r, i) {
    MSApp.execUnsafeLocalFunction(function() {
      return e(t, n, r, i);
    });
  } : e;
}(function(e, t) {
  if (e.namespaceURI !== "http://www.w3.org/2000/svg" || "innerHTML" in e) e.innerHTML = t;
  else {
    for (Ri = Ri || document.createElement("div"), Ri.innerHTML = "<svg>" + t.valueOf().toString() + "</svg>", t = Ri.firstChild; e.firstChild; ) e.removeChild(e.firstChild);
    for (; t.firstChild; ) e.appendChild(t.firstChild);
  }
});
function ti(e, t) {
  if (t) {
    var n = e.firstChild;
    if (n && n === e.lastChild && n.nodeType === 3) {
      n.nodeValue = t;
      return;
    }
  }
  e.textContent = t;
}
var Hr = {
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
}, jm = ["Webkit", "ms", "Moz", "O"];
Object.keys(Hr).forEach(function(e) {
  jm.forEach(function(t) {
    t = t + e.charAt(0).toUpperCase() + e.substring(1), Hr[t] = Hr[e];
  });
});
function lf(e, t, n) {
  return t == null || typeof t == "boolean" || t === "" ? "" : n || typeof t != "number" || t === 0 || Hr.hasOwnProperty(e) && Hr[e] ? ("" + t).trim() : t + "px";
}
function af(e, t) {
  e = e.style;
  for (var n in t) if (t.hasOwnProperty(n)) {
    var r = n.indexOf("--") === 0, i = lf(n, t[n], r);
    n === "float" && (n = "cssFloat"), r ? e.setProperty(n, i) : e[n] = i;
  }
}
var Nm = ue({ menuitem: !0 }, { area: !0, base: !0, br: !0, col: !0, embed: !0, hr: !0, img: !0, input: !0, keygen: !0, link: !0, meta: !0, param: !0, source: !0, track: !0, wbr: !0 });
function kl(e, t) {
  if (t) {
    if (Nm[e] && (t.children != null || t.dangerouslySetInnerHTML != null)) throw Error(A(137, e));
    if (t.dangerouslySetInnerHTML != null) {
      if (t.children != null) throw Error(A(60));
      if (typeof t.dangerouslySetInnerHTML != "object" || !("__html" in t.dangerouslySetInnerHTML)) throw Error(A(61));
    }
    if (t.style != null && typeof t.style != "object") throw Error(A(62));
  }
}
function Sl(e, t) {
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
var Cl = null;
function wa(e) {
  return e = e.target || e.srcElement || window, e.correspondingUseElement && (e = e.correspondingUseElement), e.nodeType === 3 ? e.parentNode : e;
}
var El = null, er = null, tr = null;
function Pc(e) {
  if (e = Si(e)) {
    if (typeof El != "function") throw Error(A(280));
    var t = e.stateNode;
    t && (t = ns(t), El(e.stateNode, e.type, t));
  }
}
function cf(e) {
  er ? tr ? tr.push(e) : tr = [e] : er = e;
}
function uf() {
  if (er) {
    var e = er, t = tr;
    if (tr = er = null, Pc(e), t) for (e = 0; e < t.length; e++) Pc(t[e]);
  }
}
function df(e, t) {
  return e(t);
}
function ff() {
}
var js = !1;
function pf(e, t, n) {
  if (js) return e(t, n);
  js = !0;
  try {
    return df(e, t, n);
  } finally {
    js = !1, (er !== null || tr !== null) && (ff(), uf());
  }
}
function ni(e, t) {
  var n = e.stateNode;
  if (n === null) return null;
  var r = ns(n);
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
  if (n && typeof n != "function") throw Error(A(231, t, typeof n));
  return n;
}
var zl = !1;
if (Mt) try {
  var kr = {};
  Object.defineProperty(kr, "passive", { get: function() {
    zl = !0;
  } }), window.addEventListener("test", kr, kr), window.removeEventListener("test", kr, kr);
} catch {
  zl = !1;
}
function Mm(e, t, n, r, i, o, s, l, a) {
  var c = Array.prototype.slice.call(arguments, 3);
  try {
    t.apply(n, c);
  } catch (f) {
    this.onError(f);
  }
}
var Ur = !1, xo = null, wo = !1, jl = null, Lm = { onError: function(e) {
  Ur = !0, xo = e;
} };
function Tm(e, t, n, r, i, o, s, l, a) {
  Ur = !1, xo = null, Mm.apply(Lm, arguments);
}
function $m(e, t, n, r, i, o, s, l, a) {
  if (Tm.apply(this, arguments), Ur) {
    if (Ur) {
      var c = xo;
      Ur = !1, xo = null;
    } else throw Error(A(198));
    wo || (wo = !0, jl = c);
  }
}
function Tn(e) {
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
function hf(e) {
  if (e.tag === 13) {
    var t = e.memoizedState;
    if (t === null && (e = e.alternate, e !== null && (t = e.memoizedState)), t !== null) return t.dehydrated;
  }
  return null;
}
function Rc(e) {
  if (Tn(e) !== e) throw Error(A(188));
}
function Pm(e) {
  var t = e.alternate;
  if (!t) {
    if (t = Tn(e), t === null) throw Error(A(188));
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
        if (o === n) return Rc(i), e;
        if (o === r) return Rc(i), t;
        o = o.sibling;
      }
      throw Error(A(188));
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
        if (!s) throw Error(A(189));
      }
    }
    if (n.alternate !== r) throw Error(A(190));
  }
  if (n.tag !== 3) throw Error(A(188));
  return n.stateNode.current === n ? e : t;
}
function mf(e) {
  return e = Pm(e), e !== null ? gf(e) : null;
}
function gf(e) {
  if (e.tag === 5 || e.tag === 6) return e;
  for (e = e.child; e !== null; ) {
    var t = gf(e);
    if (t !== null) return t;
    e = e.sibling;
  }
  return null;
}
var vf = Ve.unstable_scheduleCallback, _c = Ve.unstable_cancelCallback, Rm = Ve.unstable_shouldYield, _m = Ve.unstable_requestPaint, he = Ve.unstable_now, Im = Ve.unstable_getCurrentPriorityLevel, ka = Ve.unstable_ImmediatePriority, yf = Ve.unstable_UserBlockingPriority, ko = Ve.unstable_NormalPriority, Dm = Ve.unstable_LowPriority, bf = Ve.unstable_IdlePriority, Zo = null, mt = null;
function Am(e) {
  if (mt && typeof mt.onCommitFiberRoot == "function") try {
    mt.onCommitFiberRoot(Zo, e, void 0, (e.current.flags & 128) === 128);
  } catch {
  }
}
var ot = Math.clz32 ? Math.clz32 : Bm, Om = Math.log, Wm = Math.LN2;
function Bm(e) {
  return e >>>= 0, e === 0 ? 32 : 31 - (Om(e) / Wm | 0) | 0;
}
var _i = 64, Ii = 4194304;
function Ar(e) {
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
function So(e, t) {
  var n = e.pendingLanes;
  if (n === 0) return 0;
  var r = 0, i = e.suspendedLanes, o = e.pingedLanes, s = n & 268435455;
  if (s !== 0) {
    var l = s & ~i;
    l !== 0 ? r = Ar(l) : (o &= s, o !== 0 && (r = Ar(o)));
  } else s = n & ~i, s !== 0 ? r = Ar(s) : o !== 0 && (r = Ar(o));
  if (r === 0) return 0;
  if (t !== 0 && t !== r && !(t & i) && (i = r & -r, o = t & -t, i >= o || i === 16 && (o & 4194240) !== 0)) return t;
  if (r & 4 && (r |= n & 16), t = e.entangledLanes, t !== 0) for (e = e.entanglements, t &= r; 0 < t; ) n = 31 - ot(t), i = 1 << n, r |= e[n], t &= ~i;
  return r;
}
function Fm(e, t) {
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
function Hm(e, t) {
  for (var n = e.suspendedLanes, r = e.pingedLanes, i = e.expirationTimes, o = e.pendingLanes; 0 < o; ) {
    var s = 31 - ot(o), l = 1 << s, a = i[s];
    a === -1 ? (!(l & n) || l & r) && (i[s] = Fm(l, t)) : a <= t && (e.expiredLanes |= l), o &= ~l;
  }
}
function Nl(e) {
  return e = e.pendingLanes & -1073741825, e !== 0 ? e : e & 1073741824 ? 1073741824 : 0;
}
function xf() {
  var e = _i;
  return _i <<= 1, !(_i & 4194240) && (_i = 64), e;
}
function Ns(e) {
  for (var t = [], n = 0; 31 > n; n++) t.push(e);
  return t;
}
function wi(e, t, n) {
  e.pendingLanes |= t, t !== 536870912 && (e.suspendedLanes = 0, e.pingedLanes = 0), e = e.eventTimes, t = 31 - ot(t), e[t] = n;
}
function Um(e, t) {
  var n = e.pendingLanes & ~t;
  e.pendingLanes = t, e.suspendedLanes = 0, e.pingedLanes = 0, e.expiredLanes &= t, e.mutableReadLanes &= t, e.entangledLanes &= t, t = e.entanglements;
  var r = e.eventTimes;
  for (e = e.expirationTimes; 0 < n; ) {
    var i = 31 - ot(n), o = 1 << i;
    t[i] = 0, r[i] = -1, e[i] = -1, n &= ~o;
  }
}
function Sa(e, t) {
  var n = e.entangledLanes |= t;
  for (e = e.entanglements; n; ) {
    var r = 31 - ot(n), i = 1 << r;
    i & t | e[r] & t && (e[r] |= t), n &= ~i;
  }
}
var Z = 0;
function wf(e) {
  return e &= -e, 1 < e ? 4 < e ? e & 268435455 ? 16 : 536870912 : 4 : 1;
}
var kf, Ca, Sf, Cf, Ef, Ml = !1, Di = [], Ut = null, Vt = null, Kt = null, ri = /* @__PURE__ */ new Map(), ii = /* @__PURE__ */ new Map(), Wt = [], Vm = "mousedown mouseup touchcancel touchend touchstart auxclick dblclick pointercancel pointerdown pointerup dragend dragstart drop compositionend compositionstart keydown keypress keyup input textInput copy cut paste click change contextmenu reset submit".split(" ");
function Ic(e, t) {
  switch (e) {
    case "focusin":
    case "focusout":
      Ut = null;
      break;
    case "dragenter":
    case "dragleave":
      Vt = null;
      break;
    case "mouseover":
    case "mouseout":
      Kt = null;
      break;
    case "pointerover":
    case "pointerout":
      ri.delete(t.pointerId);
      break;
    case "gotpointercapture":
    case "lostpointercapture":
      ii.delete(t.pointerId);
  }
}
function Sr(e, t, n, r, i, o) {
  return e === null || e.nativeEvent !== o ? (e = { blockedOn: t, domEventName: n, eventSystemFlags: r, nativeEvent: o, targetContainers: [i] }, t !== null && (t = Si(t), t !== null && Ca(t)), e) : (e.eventSystemFlags |= r, t = e.targetContainers, i !== null && t.indexOf(i) === -1 && t.push(i), e);
}
function Km(e, t, n, r, i) {
  switch (t) {
    case "focusin":
      return Ut = Sr(Ut, e, t, n, r, i), !0;
    case "dragenter":
      return Vt = Sr(Vt, e, t, n, r, i), !0;
    case "mouseover":
      return Kt = Sr(Kt, e, t, n, r, i), !0;
    case "pointerover":
      var o = i.pointerId;
      return ri.set(o, Sr(ri.get(o) || null, e, t, n, r, i)), !0;
    case "gotpointercapture":
      return o = i.pointerId, ii.set(o, Sr(ii.get(o) || null, e, t, n, r, i)), !0;
  }
  return !1;
}
function zf(e) {
  var t = vn(e.target);
  if (t !== null) {
    var n = Tn(t);
    if (n !== null) {
      if (t = n.tag, t === 13) {
        if (t = hf(n), t !== null) {
          e.blockedOn = t, Ef(e.priority, function() {
            Sf(n);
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
function lo(e) {
  if (e.blockedOn !== null) return !1;
  for (var t = e.targetContainers; 0 < t.length; ) {
    var n = Ll(e.domEventName, e.eventSystemFlags, t[0], e.nativeEvent);
    if (n === null) {
      n = e.nativeEvent;
      var r = new n.constructor(n.type, n);
      Cl = r, n.target.dispatchEvent(r), Cl = null;
    } else return t = Si(n), t !== null && Ca(t), e.blockedOn = n, !1;
    t.shift();
  }
  return !0;
}
function Dc(e, t, n) {
  lo(e) && n.delete(t);
}
function Qm() {
  Ml = !1, Ut !== null && lo(Ut) && (Ut = null), Vt !== null && lo(Vt) && (Vt = null), Kt !== null && lo(Kt) && (Kt = null), ri.forEach(Dc), ii.forEach(Dc);
}
function Cr(e, t) {
  e.blockedOn === t && (e.blockedOn = null, Ml || (Ml = !0, Ve.unstable_scheduleCallback(Ve.unstable_NormalPriority, Qm)));
}
function oi(e) {
  function t(i) {
    return Cr(i, e);
  }
  if (0 < Di.length) {
    Cr(Di[0], e);
    for (var n = 1; n < Di.length; n++) {
      var r = Di[n];
      r.blockedOn === e && (r.blockedOn = null);
    }
  }
  for (Ut !== null && Cr(Ut, e), Vt !== null && Cr(Vt, e), Kt !== null && Cr(Kt, e), ri.forEach(t), ii.forEach(t), n = 0; n < Wt.length; n++) r = Wt[n], r.blockedOn === e && (r.blockedOn = null);
  for (; 0 < Wt.length && (n = Wt[0], n.blockedOn === null); ) zf(n), n.blockedOn === null && Wt.shift();
}
var nr = Pt.ReactCurrentBatchConfig, Co = !0;
function Ym(e, t, n, r) {
  var i = Z, o = nr.transition;
  nr.transition = null;
  try {
    Z = 1, Ea(e, t, n, r);
  } finally {
    Z = i, nr.transition = o;
  }
}
function qm(e, t, n, r) {
  var i = Z, o = nr.transition;
  nr.transition = null;
  try {
    Z = 4, Ea(e, t, n, r);
  } finally {
    Z = i, nr.transition = o;
  }
}
function Ea(e, t, n, r) {
  if (Co) {
    var i = Ll(e, t, n, r);
    if (i === null) As(e, t, r, Eo, n), Ic(e, r);
    else if (Km(i, e, t, n, r)) r.stopPropagation();
    else if (Ic(e, r), t & 4 && -1 < Vm.indexOf(e)) {
      for (; i !== null; ) {
        var o = Si(i);
        if (o !== null && kf(o), o = Ll(e, t, n, r), o === null && As(e, t, r, Eo, n), o === i) break;
        i = o;
      }
      i !== null && r.stopPropagation();
    } else As(e, t, r, null, n);
  }
}
var Eo = null;
function Ll(e, t, n, r) {
  if (Eo = null, e = wa(r), e = vn(e), e !== null) if (t = Tn(e), t === null) e = null;
  else if (n = t.tag, n === 13) {
    if (e = hf(t), e !== null) return e;
    e = null;
  } else if (n === 3) {
    if (t.stateNode.current.memoizedState.isDehydrated) return t.tag === 3 ? t.stateNode.containerInfo : null;
    e = null;
  } else t !== e && (e = null);
  return Eo = e, null;
}
function jf(e) {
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
      switch (Im()) {
        case ka:
          return 1;
        case yf:
          return 4;
        case ko:
        case Dm:
          return 16;
        case bf:
          return 536870912;
        default:
          return 16;
      }
    default:
      return 16;
  }
}
var Ft = null, za = null, ao = null;
function Nf() {
  if (ao) return ao;
  var e, t = za, n = t.length, r, i = "value" in Ft ? Ft.value : Ft.textContent, o = i.length;
  for (e = 0; e < n && t[e] === i[e]; e++) ;
  var s = n - e;
  for (r = 1; r <= s && t[n - r] === i[o - r]; r++) ;
  return ao = i.slice(e, 1 < r ? 1 - r : void 0);
}
function co(e) {
  var t = e.keyCode;
  return "charCode" in e ? (e = e.charCode, e === 0 && t === 13 && (e = 13)) : e = t, e === 10 && (e = 13), 32 <= e || e === 13 ? e : 0;
}
function Ai() {
  return !0;
}
function Ac() {
  return !1;
}
function Qe(e) {
  function t(n, r, i, o, s) {
    this._reactName = n, this._targetInst = i, this.type = r, this.nativeEvent = o, this.target = s, this.currentTarget = null;
    for (var l in e) e.hasOwnProperty(l) && (n = e[l], this[l] = n ? n(o) : o[l]);
    return this.isDefaultPrevented = (o.defaultPrevented != null ? o.defaultPrevented : o.returnValue === !1) ? Ai : Ac, this.isPropagationStopped = Ac, this;
  }
  return ue(t.prototype, { preventDefault: function() {
    this.defaultPrevented = !0;
    var n = this.nativeEvent;
    n && (n.preventDefault ? n.preventDefault() : typeof n.returnValue != "unknown" && (n.returnValue = !1), this.isDefaultPrevented = Ai);
  }, stopPropagation: function() {
    var n = this.nativeEvent;
    n && (n.stopPropagation ? n.stopPropagation() : typeof n.cancelBubble != "unknown" && (n.cancelBubble = !0), this.isPropagationStopped = Ai);
  }, persist: function() {
  }, isPersistent: Ai }), t;
}
var gr = { eventPhase: 0, bubbles: 0, cancelable: 0, timeStamp: function(e) {
  return e.timeStamp || Date.now();
}, defaultPrevented: 0, isTrusted: 0 }, ja = Qe(gr), ki = ue({}, gr, { view: 0, detail: 0 }), Gm = Qe(ki), Ms, Ls, Er, Jo = ue({}, ki, { screenX: 0, screenY: 0, clientX: 0, clientY: 0, pageX: 0, pageY: 0, ctrlKey: 0, shiftKey: 0, altKey: 0, metaKey: 0, getModifierState: Na, button: 0, buttons: 0, relatedTarget: function(e) {
  return e.relatedTarget === void 0 ? e.fromElement === e.srcElement ? e.toElement : e.fromElement : e.relatedTarget;
}, movementX: function(e) {
  return "movementX" in e ? e.movementX : (e !== Er && (Er && e.type === "mousemove" ? (Ms = e.screenX - Er.screenX, Ls = e.screenY - Er.screenY) : Ls = Ms = 0, Er = e), Ms);
}, movementY: function(e) {
  return "movementY" in e ? e.movementY : Ls;
} }), Oc = Qe(Jo), Xm = ue({}, Jo, { dataTransfer: 0 }), Zm = Qe(Xm), Jm = ue({}, ki, { relatedTarget: 0 }), Ts = Qe(Jm), eg = ue({}, gr, { animationName: 0, elapsedTime: 0, pseudoElement: 0 }), tg = Qe(eg), ng = ue({}, gr, { clipboardData: function(e) {
  return "clipboardData" in e ? e.clipboardData : window.clipboardData;
} }), rg = Qe(ng), ig = ue({}, gr, { data: 0 }), Wc = Qe(ig), og = {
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
}, sg = {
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
}, lg = { Alt: "altKey", Control: "ctrlKey", Meta: "metaKey", Shift: "shiftKey" };
function ag(e) {
  var t = this.nativeEvent;
  return t.getModifierState ? t.getModifierState(e) : (e = lg[e]) ? !!t[e] : !1;
}
function Na() {
  return ag;
}
var cg = ue({}, ki, { key: function(e) {
  if (e.key) {
    var t = og[e.key] || e.key;
    if (t !== "Unidentified") return t;
  }
  return e.type === "keypress" ? (e = co(e), e === 13 ? "Enter" : String.fromCharCode(e)) : e.type === "keydown" || e.type === "keyup" ? sg[e.keyCode] || "Unidentified" : "";
}, code: 0, location: 0, ctrlKey: 0, shiftKey: 0, altKey: 0, metaKey: 0, repeat: 0, locale: 0, getModifierState: Na, charCode: function(e) {
  return e.type === "keypress" ? co(e) : 0;
}, keyCode: function(e) {
  return e.type === "keydown" || e.type === "keyup" ? e.keyCode : 0;
}, which: function(e) {
  return e.type === "keypress" ? co(e) : e.type === "keydown" || e.type === "keyup" ? e.keyCode : 0;
} }), ug = Qe(cg), dg = ue({}, Jo, { pointerId: 0, width: 0, height: 0, pressure: 0, tangentialPressure: 0, tiltX: 0, tiltY: 0, twist: 0, pointerType: 0, isPrimary: 0 }), Bc = Qe(dg), fg = ue({}, ki, { touches: 0, targetTouches: 0, changedTouches: 0, altKey: 0, metaKey: 0, ctrlKey: 0, shiftKey: 0, getModifierState: Na }), pg = Qe(fg), hg = ue({}, gr, { propertyName: 0, elapsedTime: 0, pseudoElement: 0 }), mg = Qe(hg), gg = ue({}, Jo, {
  deltaX: function(e) {
    return "deltaX" in e ? e.deltaX : "wheelDeltaX" in e ? -e.wheelDeltaX : 0;
  },
  deltaY: function(e) {
    return "deltaY" in e ? e.deltaY : "wheelDeltaY" in e ? -e.wheelDeltaY : "wheelDelta" in e ? -e.wheelDelta : 0;
  },
  deltaZ: 0,
  deltaMode: 0
}), vg = Qe(gg), yg = [9, 13, 27, 32], Ma = Mt && "CompositionEvent" in window, Vr = null;
Mt && "documentMode" in document && (Vr = document.documentMode);
var bg = Mt && "TextEvent" in window && !Vr, Mf = Mt && (!Ma || Vr && 8 < Vr && 11 >= Vr), Fc = " ", Hc = !1;
function Lf(e, t) {
  switch (e) {
    case "keyup":
      return yg.indexOf(t.keyCode) !== -1;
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
function Tf(e) {
  return e = e.detail, typeof e == "object" && "data" in e ? e.data : null;
}
var Wn = !1;
function xg(e, t) {
  switch (e) {
    case "compositionend":
      return Tf(t);
    case "keypress":
      return t.which !== 32 ? null : (Hc = !0, Fc);
    case "textInput":
      return e = t.data, e === Fc && Hc ? null : e;
    default:
      return null;
  }
}
function wg(e, t) {
  if (Wn) return e === "compositionend" || !Ma && Lf(e, t) ? (e = Nf(), ao = za = Ft = null, Wn = !1, e) : null;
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
      return Mf && t.locale !== "ko" ? null : t.data;
    default:
      return null;
  }
}
var kg = { color: !0, date: !0, datetime: !0, "datetime-local": !0, email: !0, month: !0, number: !0, password: !0, range: !0, search: !0, tel: !0, text: !0, time: !0, url: !0, week: !0 };
function Uc(e) {
  var t = e && e.nodeName && e.nodeName.toLowerCase();
  return t === "input" ? !!kg[e.type] : t === "textarea";
}
function $f(e, t, n, r) {
  cf(r), t = zo(t, "onChange"), 0 < t.length && (n = new ja("onChange", "change", null, n, r), e.push({ event: n, listeners: t }));
}
var Kr = null, si = null;
function Sg(e) {
  Hf(e, 0);
}
function es(e) {
  var t = Hn(e);
  if (tf(t)) return e;
}
function Cg(e, t) {
  if (e === "change") return t;
}
var Pf = !1;
if (Mt) {
  var $s;
  if (Mt) {
    var Ps = "oninput" in document;
    if (!Ps) {
      var Vc = document.createElement("div");
      Vc.setAttribute("oninput", "return;"), Ps = typeof Vc.oninput == "function";
    }
    $s = Ps;
  } else $s = !1;
  Pf = $s && (!document.documentMode || 9 < document.documentMode);
}
function Kc() {
  Kr && (Kr.detachEvent("onpropertychange", Rf), si = Kr = null);
}
function Rf(e) {
  if (e.propertyName === "value" && es(si)) {
    var t = [];
    $f(t, si, e, wa(e)), pf(Sg, t);
  }
}
function Eg(e, t, n) {
  e === "focusin" ? (Kc(), Kr = t, si = n, Kr.attachEvent("onpropertychange", Rf)) : e === "focusout" && Kc();
}
function zg(e) {
  if (e === "selectionchange" || e === "keyup" || e === "keydown") return es(si);
}
function jg(e, t) {
  if (e === "click") return es(t);
}
function Ng(e, t) {
  if (e === "input" || e === "change") return es(t);
}
function Mg(e, t) {
  return e === t && (e !== 0 || 1 / e === 1 / t) || e !== e && t !== t;
}
var lt = typeof Object.is == "function" ? Object.is : Mg;
function li(e, t) {
  if (lt(e, t)) return !0;
  if (typeof e != "object" || e === null || typeof t != "object" || t === null) return !1;
  var n = Object.keys(e), r = Object.keys(t);
  if (n.length !== r.length) return !1;
  for (r = 0; r < n.length; r++) {
    var i = n[r];
    if (!fl.call(t, i) || !lt(e[i], t[i])) return !1;
  }
  return !0;
}
function Qc(e) {
  for (; e && e.firstChild; ) e = e.firstChild;
  return e;
}
function Yc(e, t) {
  var n = Qc(e);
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
    n = Qc(n);
  }
}
function _f(e, t) {
  return e && t ? e === t ? !0 : e && e.nodeType === 3 ? !1 : t && t.nodeType === 3 ? _f(e, t.parentNode) : "contains" in e ? e.contains(t) : e.compareDocumentPosition ? !!(e.compareDocumentPosition(t) & 16) : !1 : !1;
}
function If() {
  for (var e = window, t = bo(); t instanceof e.HTMLIFrameElement; ) {
    try {
      var n = typeof t.contentWindow.location.href == "string";
    } catch {
      n = !1;
    }
    if (n) e = t.contentWindow;
    else break;
    t = bo(e.document);
  }
  return t;
}
function La(e) {
  var t = e && e.nodeName && e.nodeName.toLowerCase();
  return t && (t === "input" && (e.type === "text" || e.type === "search" || e.type === "tel" || e.type === "url" || e.type === "password") || t === "textarea" || e.contentEditable === "true");
}
function Lg(e) {
  var t = If(), n = e.focusedElem, r = e.selectionRange;
  if (t !== n && n && n.ownerDocument && _f(n.ownerDocument.documentElement, n)) {
    if (r !== null && La(n)) {
      if (t = r.start, e = r.end, e === void 0 && (e = t), "selectionStart" in n) n.selectionStart = t, n.selectionEnd = Math.min(e, n.value.length);
      else if (e = (t = n.ownerDocument || document) && t.defaultView || window, e.getSelection) {
        e = e.getSelection();
        var i = n.textContent.length, o = Math.min(r.start, i);
        r = r.end === void 0 ? o : Math.min(r.end, i), !e.extend && o > r && (i = r, r = o, o = i), i = Yc(n, o);
        var s = Yc(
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
var Tg = Mt && "documentMode" in document && 11 >= document.documentMode, Bn = null, Tl = null, Qr = null, $l = !1;
function qc(e, t, n) {
  var r = n.window === n ? n.document : n.nodeType === 9 ? n : n.ownerDocument;
  $l || Bn == null || Bn !== bo(r) || (r = Bn, "selectionStart" in r && La(r) ? r = { start: r.selectionStart, end: r.selectionEnd } : (r = (r.ownerDocument && r.ownerDocument.defaultView || window).getSelection(), r = { anchorNode: r.anchorNode, anchorOffset: r.anchorOffset, focusNode: r.focusNode, focusOffset: r.focusOffset }), Qr && li(Qr, r) || (Qr = r, r = zo(Tl, "onSelect"), 0 < r.length && (t = new ja("onSelect", "select", null, t, n), e.push({ event: t, listeners: r }), t.target = Bn)));
}
function Oi(e, t) {
  var n = {};
  return n[e.toLowerCase()] = t.toLowerCase(), n["Webkit" + e] = "webkit" + t, n["Moz" + e] = "moz" + t, n;
}
var Fn = { animationend: Oi("Animation", "AnimationEnd"), animationiteration: Oi("Animation", "AnimationIteration"), animationstart: Oi("Animation", "AnimationStart"), transitionend: Oi("Transition", "TransitionEnd") }, Rs = {}, Df = {};
Mt && (Df = document.createElement("div").style, "AnimationEvent" in window || (delete Fn.animationend.animation, delete Fn.animationiteration.animation, delete Fn.animationstart.animation), "TransitionEvent" in window || delete Fn.transitionend.transition);
function ts(e) {
  if (Rs[e]) return Rs[e];
  if (!Fn[e]) return e;
  var t = Fn[e], n;
  for (n in t) if (t.hasOwnProperty(n) && n in Df) return Rs[e] = t[n];
  return e;
}
var Af = ts("animationend"), Of = ts("animationiteration"), Wf = ts("animationstart"), Bf = ts("transitionend"), Ff = /* @__PURE__ */ new Map(), Gc = "abort auxClick cancel canPlay canPlayThrough click close contextMenu copy cut drag dragEnd dragEnter dragExit dragLeave dragOver dragStart drop durationChange emptied encrypted ended error gotPointerCapture input invalid keyDown keyPress keyUp load loadedData loadedMetadata loadStart lostPointerCapture mouseDown mouseMove mouseOut mouseOver mouseUp paste pause play playing pointerCancel pointerDown pointerMove pointerOut pointerOver pointerUp progress rateChange reset resize seeked seeking stalled submit suspend timeUpdate touchCancel touchEnd touchStart volumeChange scroll toggle touchMove waiting wheel".split(" ");
function nn(e, t) {
  Ff.set(e, t), Ln(t, [e]);
}
for (var _s = 0; _s < Gc.length; _s++) {
  var Is = Gc[_s], $g = Is.toLowerCase(), Pg = Is[0].toUpperCase() + Is.slice(1);
  nn($g, "on" + Pg);
}
nn(Af, "onAnimationEnd");
nn(Of, "onAnimationIteration");
nn(Wf, "onAnimationStart");
nn("dblclick", "onDoubleClick");
nn("focusin", "onFocus");
nn("focusout", "onBlur");
nn(Bf, "onTransitionEnd");
lr("onMouseEnter", ["mouseout", "mouseover"]);
lr("onMouseLeave", ["mouseout", "mouseover"]);
lr("onPointerEnter", ["pointerout", "pointerover"]);
lr("onPointerLeave", ["pointerout", "pointerover"]);
Ln("onChange", "change click focusin focusout input keydown keyup selectionchange".split(" "));
Ln("onSelect", "focusout contextmenu dragend focusin keydown keyup mousedown mouseup selectionchange".split(" "));
Ln("onBeforeInput", ["compositionend", "keypress", "textInput", "paste"]);
Ln("onCompositionEnd", "compositionend focusout keydown keypress keyup mousedown".split(" "));
Ln("onCompositionStart", "compositionstart focusout keydown keypress keyup mousedown".split(" "));
Ln("onCompositionUpdate", "compositionupdate focusout keydown keypress keyup mousedown".split(" "));
var Or = "abort canplay canplaythrough durationchange emptied encrypted ended error loadeddata loadedmetadata loadstart pause play playing progress ratechange resize seeked seeking stalled suspend timeupdate volumechange waiting".split(" "), Rg = new Set("cancel close invalid load scroll toggle".split(" ").concat(Or));
function Xc(e, t, n) {
  var r = e.type || "unknown-event";
  e.currentTarget = n, $m(r, t, void 0, e), e.currentTarget = null;
}
function Hf(e, t) {
  t = (t & 4) !== 0;
  for (var n = 0; n < e.length; n++) {
    var r = e[n], i = r.event;
    r = r.listeners;
    e: {
      var o = void 0;
      if (t) for (var s = r.length - 1; 0 <= s; s--) {
        var l = r[s], a = l.instance, c = l.currentTarget;
        if (l = l.listener, a !== o && i.isPropagationStopped()) break e;
        Xc(i, l, c), o = a;
      }
      else for (s = 0; s < r.length; s++) {
        if (l = r[s], a = l.instance, c = l.currentTarget, l = l.listener, a !== o && i.isPropagationStopped()) break e;
        Xc(i, l, c), o = a;
      }
    }
  }
  if (wo) throw e = jl, wo = !1, jl = null, e;
}
function ne(e, t) {
  var n = t[Dl];
  n === void 0 && (n = t[Dl] = /* @__PURE__ */ new Set());
  var r = e + "__bubble";
  n.has(r) || (Uf(t, e, 2, !1), n.add(r));
}
function Ds(e, t, n) {
  var r = 0;
  t && (r |= 4), Uf(n, e, r, t);
}
var Wi = "_reactListening" + Math.random().toString(36).slice(2);
function ai(e) {
  if (!e[Wi]) {
    e[Wi] = !0, Gd.forEach(function(n) {
      n !== "selectionchange" && (Rg.has(n) || Ds(n, !1, e), Ds(n, !0, e));
    });
    var t = e.nodeType === 9 ? e : e.ownerDocument;
    t === null || t[Wi] || (t[Wi] = !0, Ds("selectionchange", !1, t));
  }
}
function Uf(e, t, n, r) {
  switch (jf(t)) {
    case 1:
      var i = Ym;
      break;
    case 4:
      i = qm;
      break;
    default:
      i = Ea;
  }
  n = i.bind(null, t, n, e), i = void 0, !zl || t !== "touchstart" && t !== "touchmove" && t !== "wheel" || (i = !0), r ? i !== void 0 ? e.addEventListener(t, n, { capture: !0, passive: i }) : e.addEventListener(t, n, !0) : i !== void 0 ? e.addEventListener(t, n, { passive: i }) : e.addEventListener(t, n, !1);
}
function As(e, t, n, r, i) {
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
        if (s = vn(l), s === null) return;
        if (a = s.tag, a === 5 || a === 6) {
          r = o = s;
          continue e;
        }
        l = l.parentNode;
      }
    }
    r = r.return;
  }
  pf(function() {
    var c = o, f = wa(n), p = [];
    e: {
      var m = Ff.get(e);
      if (m !== void 0) {
        var g = ja, b = e;
        switch (e) {
          case "keypress":
            if (co(n) === 0) break e;
          case "keydown":
          case "keyup":
            g = ug;
            break;
          case "focusin":
            b = "focus", g = Ts;
            break;
          case "focusout":
            b = "blur", g = Ts;
            break;
          case "beforeblur":
          case "afterblur":
            g = Ts;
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
            g = Oc;
            break;
          case "drag":
          case "dragend":
          case "dragenter":
          case "dragexit":
          case "dragleave":
          case "dragover":
          case "dragstart":
          case "drop":
            g = Zm;
            break;
          case "touchcancel":
          case "touchend":
          case "touchmove":
          case "touchstart":
            g = pg;
            break;
          case Af:
          case Of:
          case Wf:
            g = tg;
            break;
          case Bf:
            g = mg;
            break;
          case "scroll":
            g = Gm;
            break;
          case "wheel":
            g = vg;
            break;
          case "copy":
          case "cut":
          case "paste":
            g = rg;
            break;
          case "gotpointercapture":
          case "lostpointercapture":
          case "pointercancel":
          case "pointerdown":
          case "pointermove":
          case "pointerout":
          case "pointerover":
          case "pointerup":
            g = Bc;
        }
        var k = (t & 4) !== 0, C = !k && e === "scroll", d = k ? m !== null ? m + "Capture" : null : m;
        k = [];
        for (var h = c, v; h !== null; ) {
          v = h;
          var z = v.stateNode;
          if (v.tag === 5 && z !== null && (v = z, d !== null && (z = ni(h, d), z != null && k.push(ci(h, z, v)))), C) break;
          h = h.return;
        }
        0 < k.length && (m = new g(m, b, null, n, f), p.push({ event: m, listeners: k }));
      }
    }
    if (!(t & 7)) {
      e: {
        if (m = e === "mouseover" || e === "pointerover", g = e === "mouseout" || e === "pointerout", m && n !== Cl && (b = n.relatedTarget || n.fromElement) && (vn(b) || b[Lt])) break e;
        if ((g || m) && (m = f.window === f ? f : (m = f.ownerDocument) ? m.defaultView || m.parentWindow : window, g ? (b = n.relatedTarget || n.toElement, g = c, b = b ? vn(b) : null, b !== null && (C = Tn(b), b !== C || b.tag !== 5 && b.tag !== 6) && (b = null)) : (g = null, b = c), g !== b)) {
          if (k = Oc, z = "onMouseLeave", d = "onMouseEnter", h = "mouse", (e === "pointerout" || e === "pointerover") && (k = Bc, z = "onPointerLeave", d = "onPointerEnter", h = "pointer"), C = g == null ? m : Hn(g), v = b == null ? m : Hn(b), m = new k(z, h + "leave", g, n, f), m.target = C, m.relatedTarget = v, z = null, vn(f) === c && (k = new k(d, h + "enter", b, n, f), k.target = v, k.relatedTarget = C, z = k), C = z, g && b) t: {
            for (k = g, d = b, h = 0, v = k; v; v = Pn(v)) h++;
            for (v = 0, z = d; z; z = Pn(z)) v++;
            for (; 0 < h - v; ) k = Pn(k), h--;
            for (; 0 < v - h; ) d = Pn(d), v--;
            for (; h--; ) {
              if (k === d || d !== null && k === d.alternate) break t;
              k = Pn(k), d = Pn(d);
            }
            k = null;
          }
          else k = null;
          g !== null && Zc(p, m, g, k, !1), b !== null && C !== null && Zc(p, C, b, k, !0);
        }
      }
      e: {
        if (m = c ? Hn(c) : window, g = m.nodeName && m.nodeName.toLowerCase(), g === "select" || g === "input" && m.type === "file") var j = Cg;
        else if (Uc(m)) if (Pf) j = Ng;
        else {
          j = zg;
          var E = Eg;
        }
        else (g = m.nodeName) && g.toLowerCase() === "input" && (m.type === "checkbox" || m.type === "radio") && (j = jg);
        if (j && (j = j(e, c))) {
          $f(p, j, n, f);
          break e;
        }
        E && E(e, m, c), e === "focusout" && (E = m._wrapperState) && E.controlled && m.type === "number" && bl(m, "number", m.value);
      }
      switch (E = c ? Hn(c) : window, e) {
        case "focusin":
          (Uc(E) || E.contentEditable === "true") && (Bn = E, Tl = c, Qr = null);
          break;
        case "focusout":
          Qr = Tl = Bn = null;
          break;
        case "mousedown":
          $l = !0;
          break;
        case "contextmenu":
        case "mouseup":
        case "dragend":
          $l = !1, qc(p, n, f);
          break;
        case "selectionchange":
          if (Tg) break;
        case "keydown":
        case "keyup":
          qc(p, n, f);
      }
      var w;
      if (Ma) e: {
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
      else Wn ? Lf(e, n) && (N = "onCompositionEnd") : e === "keydown" && n.keyCode === 229 && (N = "onCompositionStart");
      N && (Mf && n.locale !== "ko" && (Wn || N !== "onCompositionStart" ? N === "onCompositionEnd" && Wn && (w = Nf()) : (Ft = f, za = "value" in Ft ? Ft.value : Ft.textContent, Wn = !0)), E = zo(c, N), 0 < E.length && (N = new Wc(N, e, null, n, f), p.push({ event: N, listeners: E }), w ? N.data = w : (w = Tf(n), w !== null && (N.data = w)))), (w = bg ? xg(e, n) : wg(e, n)) && (c = zo(c, "onBeforeInput"), 0 < c.length && (f = new Wc("onBeforeInput", "beforeinput", null, n, f), p.push({ event: f, listeners: c }), f.data = w));
    }
    Hf(p, t);
  });
}
function ci(e, t, n) {
  return { instance: e, listener: t, currentTarget: n };
}
function zo(e, t) {
  for (var n = t + "Capture", r = []; e !== null; ) {
    var i = e, o = i.stateNode;
    i.tag === 5 && o !== null && (i = o, o = ni(e, n), o != null && r.unshift(ci(e, o, i)), o = ni(e, t), o != null && r.push(ci(e, o, i))), e = e.return;
  }
  return r;
}
function Pn(e) {
  if (e === null) return null;
  do
    e = e.return;
  while (e && e.tag !== 5);
  return e || null;
}
function Zc(e, t, n, r, i) {
  for (var o = t._reactName, s = []; n !== null && n !== r; ) {
    var l = n, a = l.alternate, c = l.stateNode;
    if (a !== null && a === r) break;
    l.tag === 5 && c !== null && (l = c, i ? (a = ni(n, o), a != null && s.unshift(ci(n, a, l))) : i || (a = ni(n, o), a != null && s.push(ci(n, a, l)))), n = n.return;
  }
  s.length !== 0 && e.push({ event: t, listeners: s });
}
var _g = /\r\n?/g, Ig = /\u0000|\uFFFD/g;
function Jc(e) {
  return (typeof e == "string" ? e : "" + e).replace(_g, `
`).replace(Ig, "");
}
function Bi(e, t, n) {
  if (t = Jc(t), Jc(e) !== t && n) throw Error(A(425));
}
function jo() {
}
var Pl = null, Rl = null;
function _l(e, t) {
  return e === "textarea" || e === "noscript" || typeof t.children == "string" || typeof t.children == "number" || typeof t.dangerouslySetInnerHTML == "object" && t.dangerouslySetInnerHTML !== null && t.dangerouslySetInnerHTML.__html != null;
}
var Il = typeof setTimeout == "function" ? setTimeout : void 0, Dg = typeof clearTimeout == "function" ? clearTimeout : void 0, eu = typeof Promise == "function" ? Promise : void 0, Ag = typeof queueMicrotask == "function" ? queueMicrotask : typeof eu < "u" ? function(e) {
  return eu.resolve(null).then(e).catch(Og);
} : Il;
function Og(e) {
  setTimeout(function() {
    throw e;
  });
}
function Os(e, t) {
  var n = t, r = 0;
  do {
    var i = n.nextSibling;
    if (e.removeChild(n), i && i.nodeType === 8) if (n = i.data, n === "/$") {
      if (r === 0) {
        e.removeChild(i), oi(t);
        return;
      }
      r--;
    } else n !== "$" && n !== "$?" && n !== "$!" || r++;
    n = i;
  } while (n);
  oi(t);
}
function Qt(e) {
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
function tu(e) {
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
var vr = Math.random().toString(36).slice(2), ht = "__reactFiber$" + vr, ui = "__reactProps$" + vr, Lt = "__reactContainer$" + vr, Dl = "__reactEvents$" + vr, Wg = "__reactListeners$" + vr, Bg = "__reactHandles$" + vr;
function vn(e) {
  var t = e[ht];
  if (t) return t;
  for (var n = e.parentNode; n; ) {
    if (t = n[Lt] || n[ht]) {
      if (n = t.alternate, t.child !== null || n !== null && n.child !== null) for (e = tu(e); e !== null; ) {
        if (n = e[ht]) return n;
        e = tu(e);
      }
      return t;
    }
    e = n, n = e.parentNode;
  }
  return null;
}
function Si(e) {
  return e = e[ht] || e[Lt], !e || e.tag !== 5 && e.tag !== 6 && e.tag !== 13 && e.tag !== 3 ? null : e;
}
function Hn(e) {
  if (e.tag === 5 || e.tag === 6) return e.stateNode;
  throw Error(A(33));
}
function ns(e) {
  return e[ui] || null;
}
var Al = [], Un = -1;
function rn(e) {
  return { current: e };
}
function re(e) {
  0 > Un || (e.current = Al[Un], Al[Un] = null, Un--);
}
function te(e, t) {
  Un++, Al[Un] = e.current, e.current = t;
}
var en = {}, ze = rn(en), _e = rn(!1), Sn = en;
function ar(e, t) {
  var n = e.type.contextTypes;
  if (!n) return en;
  var r = e.stateNode;
  if (r && r.__reactInternalMemoizedUnmaskedChildContext === t) return r.__reactInternalMemoizedMaskedChildContext;
  var i = {}, o;
  for (o in n) i[o] = t[o];
  return r && (e = e.stateNode, e.__reactInternalMemoizedUnmaskedChildContext = t, e.__reactInternalMemoizedMaskedChildContext = i), i;
}
function Ie(e) {
  return e = e.childContextTypes, e != null;
}
function No() {
  re(_e), re(ze);
}
function nu(e, t, n) {
  if (ze.current !== en) throw Error(A(168));
  te(ze, t), te(_e, n);
}
function Vf(e, t, n) {
  var r = e.stateNode;
  if (t = t.childContextTypes, typeof r.getChildContext != "function") return n;
  r = r.getChildContext();
  for (var i in r) if (!(i in t)) throw Error(A(108, Em(e) || "Unknown", i));
  return ue({}, n, r);
}
function Mo(e) {
  return e = (e = e.stateNode) && e.__reactInternalMemoizedMergedChildContext || en, Sn = ze.current, te(ze, e), te(_e, _e.current), !0;
}
function ru(e, t, n) {
  var r = e.stateNode;
  if (!r) throw Error(A(169));
  n ? (e = Vf(e, t, Sn), r.__reactInternalMemoizedMergedChildContext = e, re(_e), re(ze), te(ze, e)) : re(_e), te(_e, n);
}
var Ct = null, rs = !1, Ws = !1;
function Kf(e) {
  Ct === null ? Ct = [e] : Ct.push(e);
}
function Fg(e) {
  rs = !0, Kf(e);
}
function on() {
  if (!Ws && Ct !== null) {
    Ws = !0;
    var e = 0, t = Z;
    try {
      var n = Ct;
      for (Z = 1; e < n.length; e++) {
        var r = n[e];
        do
          r = r(!0);
        while (r !== null);
      }
      Ct = null, rs = !1;
    } catch (i) {
      throw Ct !== null && (Ct = Ct.slice(e + 1)), vf(ka, on), i;
    } finally {
      Z = t, Ws = !1;
    }
  }
  return null;
}
var Vn = [], Kn = 0, Lo = null, To = 0, qe = [], Ge = 0, Cn = null, Et = 1, zt = "";
function hn(e, t) {
  Vn[Kn++] = To, Vn[Kn++] = Lo, Lo = e, To = t;
}
function Qf(e, t, n) {
  qe[Ge++] = Et, qe[Ge++] = zt, qe[Ge++] = Cn, Cn = e;
  var r = Et;
  e = zt;
  var i = 32 - ot(r) - 1;
  r &= ~(1 << i), n += 1;
  var o = 32 - ot(t) + i;
  if (30 < o) {
    var s = i - i % 5;
    o = (r & (1 << s) - 1).toString(32), r >>= s, i -= s, Et = 1 << 32 - ot(t) + i | n << i | r, zt = o + e;
  } else Et = 1 << o | n << i | r, zt = e;
}
function Ta(e) {
  e.return !== null && (hn(e, 1), Qf(e, 1, 0));
}
function $a(e) {
  for (; e === Lo; ) Lo = Vn[--Kn], Vn[Kn] = null, To = Vn[--Kn], Vn[Kn] = null;
  for (; e === Cn; ) Cn = qe[--Ge], qe[Ge] = null, zt = qe[--Ge], qe[Ge] = null, Et = qe[--Ge], qe[Ge] = null;
}
var Ue = null, He = null, se = !1, it = null;
function Yf(e, t) {
  var n = Xe(5, null, null, 0);
  n.elementType = "DELETED", n.stateNode = t, n.return = e, t = e.deletions, t === null ? (e.deletions = [n], e.flags |= 16) : t.push(n);
}
function iu(e, t) {
  switch (e.tag) {
    case 5:
      var n = e.type;
      return t = t.nodeType !== 1 || n.toLowerCase() !== t.nodeName.toLowerCase() ? null : t, t !== null ? (e.stateNode = t, Ue = e, He = Qt(t.firstChild), !0) : !1;
    case 6:
      return t = e.pendingProps === "" || t.nodeType !== 3 ? null : t, t !== null ? (e.stateNode = t, Ue = e, He = null, !0) : !1;
    case 13:
      return t = t.nodeType !== 8 ? null : t, t !== null ? (n = Cn !== null ? { id: Et, overflow: zt } : null, e.memoizedState = { dehydrated: t, treeContext: n, retryLane: 1073741824 }, n = Xe(18, null, null, 0), n.stateNode = t, n.return = e, e.child = n, Ue = e, He = null, !0) : !1;
    default:
      return !1;
  }
}
function Ol(e) {
  return (e.mode & 1) !== 0 && (e.flags & 128) === 0;
}
function Wl(e) {
  if (se) {
    var t = He;
    if (t) {
      var n = t;
      if (!iu(e, t)) {
        if (Ol(e)) throw Error(A(418));
        t = Qt(n.nextSibling);
        var r = Ue;
        t && iu(e, t) ? Yf(r, n) : (e.flags = e.flags & -4097 | 2, se = !1, Ue = e);
      }
    } else {
      if (Ol(e)) throw Error(A(418));
      e.flags = e.flags & -4097 | 2, se = !1, Ue = e;
    }
  }
}
function ou(e) {
  for (e = e.return; e !== null && e.tag !== 5 && e.tag !== 3 && e.tag !== 13; ) e = e.return;
  Ue = e;
}
function Fi(e) {
  if (e !== Ue) return !1;
  if (!se) return ou(e), se = !0, !1;
  var t;
  if ((t = e.tag !== 3) && !(t = e.tag !== 5) && (t = e.type, t = t !== "head" && t !== "body" && !_l(e.type, e.memoizedProps)), t && (t = He)) {
    if (Ol(e)) throw qf(), Error(A(418));
    for (; t; ) Yf(e, t), t = Qt(t.nextSibling);
  }
  if (ou(e), e.tag === 13) {
    if (e = e.memoizedState, e = e !== null ? e.dehydrated : null, !e) throw Error(A(317));
    e: {
      for (e = e.nextSibling, t = 0; e; ) {
        if (e.nodeType === 8) {
          var n = e.data;
          if (n === "/$") {
            if (t === 0) {
              He = Qt(e.nextSibling);
              break e;
            }
            t--;
          } else n !== "$" && n !== "$!" && n !== "$?" || t++;
        }
        e = e.nextSibling;
      }
      He = null;
    }
  } else He = Ue ? Qt(e.stateNode.nextSibling) : null;
  return !0;
}
function qf() {
  for (var e = He; e; ) e = Qt(e.nextSibling);
}
function cr() {
  He = Ue = null, se = !1;
}
function Pa(e) {
  it === null ? it = [e] : it.push(e);
}
var Hg = Pt.ReactCurrentBatchConfig;
function zr(e, t, n) {
  if (e = n.ref, e !== null && typeof e != "function" && typeof e != "object") {
    if (n._owner) {
      if (n = n._owner, n) {
        if (n.tag !== 1) throw Error(A(309));
        var r = n.stateNode;
      }
      if (!r) throw Error(A(147, e));
      var i = r, o = "" + e;
      return t !== null && t.ref !== null && typeof t.ref == "function" && t.ref._stringRef === o ? t.ref : (t = function(s) {
        var l = i.refs;
        s === null ? delete l[o] : l[o] = s;
      }, t._stringRef = o, t);
    }
    if (typeof e != "string") throw Error(A(284));
    if (!n._owner) throw Error(A(290, e));
  }
  return e;
}
function Hi(e, t) {
  throw e = Object.prototype.toString.call(t), Error(A(31, e === "[object Object]" ? "object with keys {" + Object.keys(t).join(", ") + "}" : e));
}
function su(e) {
  var t = e._init;
  return t(e._payload);
}
function Gf(e) {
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
    return d = Xt(d, h), d.index = 0, d.sibling = null, d;
  }
  function o(d, h, v) {
    return d.index = v, e ? (v = d.alternate, v !== null ? (v = v.index, v < h ? (d.flags |= 2, h) : v) : (d.flags |= 2, h)) : (d.flags |= 1048576, h);
  }
  function s(d) {
    return e && d.alternate === null && (d.flags |= 2), d;
  }
  function l(d, h, v, z) {
    return h === null || h.tag !== 6 ? (h = Qs(v, d.mode, z), h.return = d, h) : (h = i(h, v), h.return = d, h);
  }
  function a(d, h, v, z) {
    var j = v.type;
    return j === On ? f(d, h, v.props.children, z, v.key) : h !== null && (h.elementType === j || typeof j == "object" && j !== null && j.$$typeof === At && su(j) === h.type) ? (z = i(h, v.props), z.ref = zr(d, h, v), z.return = d, z) : (z = vo(v.type, v.key, v.props, null, d.mode, z), z.ref = zr(d, h, v), z.return = d, z);
  }
  function c(d, h, v, z) {
    return h === null || h.tag !== 4 || h.stateNode.containerInfo !== v.containerInfo || h.stateNode.implementation !== v.implementation ? (h = Ys(v, d.mode, z), h.return = d, h) : (h = i(h, v.children || []), h.return = d, h);
  }
  function f(d, h, v, z, j) {
    return h === null || h.tag !== 7 ? (h = wn(v, d.mode, z, j), h.return = d, h) : (h = i(h, v), h.return = d, h);
  }
  function p(d, h, v) {
    if (typeof h == "string" && h !== "" || typeof h == "number") return h = Qs("" + h, d.mode, v), h.return = d, h;
    if (typeof h == "object" && h !== null) {
      switch (h.$$typeof) {
        case $i:
          return v = vo(h.type, h.key, h.props, null, d.mode, v), v.ref = zr(d, null, h), v.return = d, v;
        case An:
          return h = Ys(h, d.mode, v), h.return = d, h;
        case At:
          var z = h._init;
          return p(d, z(h._payload), v);
      }
      if (Dr(h) || wr(h)) return h = wn(h, d.mode, v, null), h.return = d, h;
      Hi(d, h);
    }
    return null;
  }
  function m(d, h, v, z) {
    var j = h !== null ? h.key : null;
    if (typeof v == "string" && v !== "" || typeof v == "number") return j !== null ? null : l(d, h, "" + v, z);
    if (typeof v == "object" && v !== null) {
      switch (v.$$typeof) {
        case $i:
          return v.key === j ? a(d, h, v, z) : null;
        case An:
          return v.key === j ? c(d, h, v, z) : null;
        case At:
          return j = v._init, m(
            d,
            h,
            j(v._payload),
            z
          );
      }
      if (Dr(v) || wr(v)) return j !== null ? null : f(d, h, v, z, null);
      Hi(d, v);
    }
    return null;
  }
  function g(d, h, v, z, j) {
    if (typeof z == "string" && z !== "" || typeof z == "number") return d = d.get(v) || null, l(h, d, "" + z, j);
    if (typeof z == "object" && z !== null) {
      switch (z.$$typeof) {
        case $i:
          return d = d.get(z.key === null ? v : z.key) || null, a(h, d, z, j);
        case An:
          return d = d.get(z.key === null ? v : z.key) || null, c(h, d, z, j);
        case At:
          var E = z._init;
          return g(d, h, v, E(z._payload), j);
      }
      if (Dr(z) || wr(z)) return d = d.get(v) || null, f(h, d, z, j, null);
      Hi(h, z);
    }
    return null;
  }
  function b(d, h, v, z) {
    for (var j = null, E = null, w = h, N = h = 0, S = null; w !== null && N < v.length; N++) {
      w.index > N ? (S = w, w = null) : S = w.sibling;
      var T = m(d, w, v[N], z);
      if (T === null) {
        w === null && (w = S);
        break;
      }
      e && w && T.alternate === null && t(d, w), h = o(T, h, N), E === null ? j = T : E.sibling = T, E = T, w = S;
    }
    if (N === v.length) return n(d, w), se && hn(d, N), j;
    if (w === null) {
      for (; N < v.length; N++) w = p(d, v[N], z), w !== null && (h = o(w, h, N), E === null ? j = w : E.sibling = w, E = w);
      return se && hn(d, N), j;
    }
    for (w = r(d, w); N < v.length; N++) S = g(w, d, N, v[N], z), S !== null && (e && S.alternate !== null && w.delete(S.key === null ? N : S.key), h = o(S, h, N), E === null ? j = S : E.sibling = S, E = S);
    return e && w.forEach(function(W) {
      return t(d, W);
    }), se && hn(d, N), j;
  }
  function k(d, h, v, z) {
    var j = wr(v);
    if (typeof j != "function") throw Error(A(150));
    if (v = j.call(v), v == null) throw Error(A(151));
    for (var E = j = null, w = h, N = h = 0, S = null, T = v.next(); w !== null && !T.done; N++, T = v.next()) {
      w.index > N ? (S = w, w = null) : S = w.sibling;
      var W = m(d, w, T.value, z);
      if (W === null) {
        w === null && (w = S);
        break;
      }
      e && w && W.alternate === null && t(d, w), h = o(W, h, N), E === null ? j = W : E.sibling = W, E = W, w = S;
    }
    if (T.done) return n(
      d,
      w
    ), se && hn(d, N), j;
    if (w === null) {
      for (; !T.done; N++, T = v.next()) T = p(d, T.value, z), T !== null && (h = o(T, h, N), E === null ? j = T : E.sibling = T, E = T);
      return se && hn(d, N), j;
    }
    for (w = r(d, w); !T.done; N++, T = v.next()) T = g(w, d, N, T.value, z), T !== null && (e && T.alternate !== null && w.delete(T.key === null ? N : T.key), h = o(T, h, N), E === null ? j = T : E.sibling = T, E = T);
    return e && w.forEach(function(P) {
      return t(d, P);
    }), se && hn(d, N), j;
  }
  function C(d, h, v, z) {
    if (typeof v == "object" && v !== null && v.type === On && v.key === null && (v = v.props.children), typeof v == "object" && v !== null) {
      switch (v.$$typeof) {
        case $i:
          e: {
            for (var j = v.key, E = h; E !== null; ) {
              if (E.key === j) {
                if (j = v.type, j === On) {
                  if (E.tag === 7) {
                    n(d, E.sibling), h = i(E, v.props.children), h.return = d, d = h;
                    break e;
                  }
                } else if (E.elementType === j || typeof j == "object" && j !== null && j.$$typeof === At && su(j) === E.type) {
                  n(d, E.sibling), h = i(E, v.props), h.ref = zr(d, E, v), h.return = d, d = h;
                  break e;
                }
                n(d, E);
                break;
              } else t(d, E);
              E = E.sibling;
            }
            v.type === On ? (h = wn(v.props.children, d.mode, z, v.key), h.return = d, d = h) : (z = vo(v.type, v.key, v.props, null, d.mode, z), z.ref = zr(d, h, v), z.return = d, d = z);
          }
          return s(d);
        case An:
          e: {
            for (E = v.key; h !== null; ) {
              if (h.key === E) if (h.tag === 4 && h.stateNode.containerInfo === v.containerInfo && h.stateNode.implementation === v.implementation) {
                n(d, h.sibling), h = i(h, v.children || []), h.return = d, d = h;
                break e;
              } else {
                n(d, h);
                break;
              }
              else t(d, h);
              h = h.sibling;
            }
            h = Ys(v, d.mode, z), h.return = d, d = h;
          }
          return s(d);
        case At:
          return E = v._init, C(d, h, E(v._payload), z);
      }
      if (Dr(v)) return b(d, h, v, z);
      if (wr(v)) return k(d, h, v, z);
      Hi(d, v);
    }
    return typeof v == "string" && v !== "" || typeof v == "number" ? (v = "" + v, h !== null && h.tag === 6 ? (n(d, h.sibling), h = i(h, v), h.return = d, d = h) : (n(d, h), h = Qs(v, d.mode, z), h.return = d, d = h), s(d)) : n(d, h);
  }
  return C;
}
var ur = Gf(!0), Xf = Gf(!1), $o = rn(null), Po = null, Qn = null, Ra = null;
function _a() {
  Ra = Qn = Po = null;
}
function Ia(e) {
  var t = $o.current;
  re($o), e._currentValue = t;
}
function Bl(e, t, n) {
  for (; e !== null; ) {
    var r = e.alternate;
    if ((e.childLanes & t) !== t ? (e.childLanes |= t, r !== null && (r.childLanes |= t)) : r !== null && (r.childLanes & t) !== t && (r.childLanes |= t), e === n) break;
    e = e.return;
  }
}
function rr(e, t) {
  Po = e, Ra = Qn = null, e = e.dependencies, e !== null && e.firstContext !== null && (e.lanes & t && (Re = !0), e.firstContext = null);
}
function Je(e) {
  var t = e._currentValue;
  if (Ra !== e) if (e = { context: e, memoizedValue: t, next: null }, Qn === null) {
    if (Po === null) throw Error(A(308));
    Qn = e, Po.dependencies = { lanes: 0, firstContext: e };
  } else Qn = Qn.next = e;
  return t;
}
var yn = null;
function Da(e) {
  yn === null ? yn = [e] : yn.push(e);
}
function Zf(e, t, n, r) {
  var i = t.interleaved;
  return i === null ? (n.next = n, Da(t)) : (n.next = i.next, i.next = n), t.interleaved = n, Tt(e, r);
}
function Tt(e, t) {
  e.lanes |= t;
  var n = e.alternate;
  for (n !== null && (n.lanes |= t), n = e, e = e.return; e !== null; ) e.childLanes |= t, n = e.alternate, n !== null && (n.childLanes |= t), n = e, e = e.return;
  return n.tag === 3 ? n.stateNode : null;
}
var Ot = !1;
function Aa(e) {
  e.updateQueue = { baseState: e.memoizedState, firstBaseUpdate: null, lastBaseUpdate: null, shared: { pending: null, interleaved: null, lanes: 0 }, effects: null };
}
function Jf(e, t) {
  e = e.updateQueue, t.updateQueue === e && (t.updateQueue = { baseState: e.baseState, firstBaseUpdate: e.firstBaseUpdate, lastBaseUpdate: e.lastBaseUpdate, shared: e.shared, effects: e.effects });
}
function Nt(e, t) {
  return { eventTime: e, lane: t, tag: 0, payload: null, callback: null, next: null };
}
function Yt(e, t, n) {
  var r = e.updateQueue;
  if (r === null) return null;
  if (r = r.shared, G & 2) {
    var i = r.pending;
    return i === null ? t.next = t : (t.next = i.next, i.next = t), r.pending = t, Tt(e, n);
  }
  return i = r.interleaved, i === null ? (t.next = t, Da(r)) : (t.next = i.next, i.next = t), r.interleaved = t, Tt(e, n);
}
function uo(e, t, n) {
  if (t = t.updateQueue, t !== null && (t = t.shared, (n & 4194240) !== 0)) {
    var r = t.lanes;
    r &= e.pendingLanes, n |= r, t.lanes = n, Sa(e, n);
  }
}
function lu(e, t) {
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
function Ro(e, t, n, r) {
  var i = e.updateQueue;
  Ot = !1;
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
      var m = l.lane, g = l.eventTime;
      if ((r & m) === m) {
        f !== null && (f = f.next = {
          eventTime: g,
          lane: 0,
          tag: l.tag,
          payload: l.payload,
          callback: l.callback,
          next: null
        });
        e: {
          var b = e, k = l;
          switch (m = t, g = n, k.tag) {
            case 1:
              if (b = k.payload, typeof b == "function") {
                p = b.call(g, p, m);
                break e;
              }
              p = b;
              break e;
            case 3:
              b.flags = b.flags & -65537 | 128;
            case 0:
              if (b = k.payload, m = typeof b == "function" ? b.call(g, p, m) : b, m == null) break e;
              p = ue({}, p, m);
              break e;
            case 2:
              Ot = !0;
          }
        }
        l.callback !== null && l.lane !== 0 && (e.flags |= 64, m = i.effects, m === null ? i.effects = [l] : m.push(l));
      } else g = { eventTime: g, lane: m, tag: l.tag, payload: l.payload, callback: l.callback, next: null }, f === null ? (c = f = g, a = p) : f = f.next = g, s |= m;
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
    zn |= s, e.lanes = s, e.memoizedState = p;
  }
}
function au(e, t, n) {
  if (e = t.effects, t.effects = null, e !== null) for (t = 0; t < e.length; t++) {
    var r = e[t], i = r.callback;
    if (i !== null) {
      if (r.callback = null, r = n, typeof i != "function") throw Error(A(191, i));
      i.call(r);
    }
  }
}
var Ci = {}, gt = rn(Ci), di = rn(Ci), fi = rn(Ci);
function bn(e) {
  if (e === Ci) throw Error(A(174));
  return e;
}
function Oa(e, t) {
  switch (te(fi, t), te(di, e), te(gt, Ci), e = t.nodeType, e) {
    case 9:
    case 11:
      t = (t = t.documentElement) ? t.namespaceURI : wl(null, "");
      break;
    default:
      e = e === 8 ? t.parentNode : t, t = e.namespaceURI || null, e = e.tagName, t = wl(t, e);
  }
  re(gt), te(gt, t);
}
function dr() {
  re(gt), re(di), re(fi);
}
function ep(e) {
  bn(fi.current);
  var t = bn(gt.current), n = wl(t, e.type);
  t !== n && (te(di, e), te(gt, n));
}
function Wa(e) {
  di.current === e && (re(gt), re(di));
}
var ae = rn(0);
function _o(e) {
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
var Bs = [];
function Ba() {
  for (var e = 0; e < Bs.length; e++) Bs[e]._workInProgressVersionPrimary = null;
  Bs.length = 0;
}
var fo = Pt.ReactCurrentDispatcher, Fs = Pt.ReactCurrentBatchConfig, En = 0, ce = null, ge = null, ye = null, Io = !1, Yr = !1, pi = 0, Ug = 0;
function Se() {
  throw Error(A(321));
}
function Fa(e, t) {
  if (t === null) return !1;
  for (var n = 0; n < t.length && n < e.length; n++) if (!lt(e[n], t[n])) return !1;
  return !0;
}
function Ha(e, t, n, r, i, o) {
  if (En = o, ce = t, t.memoizedState = null, t.updateQueue = null, t.lanes = 0, fo.current = e === null || e.memoizedState === null ? Yg : qg, e = n(r, i), Yr) {
    o = 0;
    do {
      if (Yr = !1, pi = 0, 25 <= o) throw Error(A(301));
      o += 1, ye = ge = null, t.updateQueue = null, fo.current = Gg, e = n(r, i);
    } while (Yr);
  }
  if (fo.current = Do, t = ge !== null && ge.next !== null, En = 0, ye = ge = ce = null, Io = !1, t) throw Error(A(300));
  return e;
}
function Ua() {
  var e = pi !== 0;
  return pi = 0, e;
}
function pt() {
  var e = { memoizedState: null, baseState: null, baseQueue: null, queue: null, next: null };
  return ye === null ? ce.memoizedState = ye = e : ye = ye.next = e, ye;
}
function et() {
  if (ge === null) {
    var e = ce.alternate;
    e = e !== null ? e.memoizedState : null;
  } else e = ge.next;
  var t = ye === null ? ce.memoizedState : ye.next;
  if (t !== null) ye = t, ge = e;
  else {
    if (e === null) throw Error(A(310));
    ge = e, e = { memoizedState: ge.memoizedState, baseState: ge.baseState, baseQueue: ge.baseQueue, queue: ge.queue, next: null }, ye === null ? ce.memoizedState = ye = e : ye = ye.next = e;
  }
  return ye;
}
function hi(e, t) {
  return typeof t == "function" ? t(e) : t;
}
function Hs(e) {
  var t = et(), n = t.queue;
  if (n === null) throw Error(A(311));
  n.lastRenderedReducer = e;
  var r = ge, i = r.baseQueue, o = n.pending;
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
      if ((En & f) === f) a !== null && (a = a.next = { lane: 0, action: c.action, hasEagerState: c.hasEagerState, eagerState: c.eagerState, next: null }), r = c.hasEagerState ? c.eagerState : e(r, c.action);
      else {
        var p = {
          lane: f,
          action: c.action,
          hasEagerState: c.hasEagerState,
          eagerState: c.eagerState,
          next: null
        };
        a === null ? (l = a = p, s = r) : a = a.next = p, ce.lanes |= f, zn |= f;
      }
      c = c.next;
    } while (c !== null && c !== o);
    a === null ? s = r : a.next = l, lt(r, t.memoizedState) || (Re = !0), t.memoizedState = r, t.baseState = s, t.baseQueue = a, n.lastRenderedState = r;
  }
  if (e = n.interleaved, e !== null) {
    i = e;
    do
      o = i.lane, ce.lanes |= o, zn |= o, i = i.next;
    while (i !== e);
  } else i === null && (n.lanes = 0);
  return [t.memoizedState, n.dispatch];
}
function Us(e) {
  var t = et(), n = t.queue;
  if (n === null) throw Error(A(311));
  n.lastRenderedReducer = e;
  var r = n.dispatch, i = n.pending, o = t.memoizedState;
  if (i !== null) {
    n.pending = null;
    var s = i = i.next;
    do
      o = e(o, s.action), s = s.next;
    while (s !== i);
    lt(o, t.memoizedState) || (Re = !0), t.memoizedState = o, t.baseQueue === null && (t.baseState = o), n.lastRenderedState = o;
  }
  return [o, r];
}
function tp() {
}
function np(e, t) {
  var n = ce, r = et(), i = t(), o = !lt(r.memoizedState, i);
  if (o && (r.memoizedState = i, Re = !0), r = r.queue, Va(op.bind(null, n, r, e), [e]), r.getSnapshot !== t || o || ye !== null && ye.memoizedState.tag & 1) {
    if (n.flags |= 2048, mi(9, ip.bind(null, n, r, i, t), void 0, null), be === null) throw Error(A(349));
    En & 30 || rp(n, t, i);
  }
  return i;
}
function rp(e, t, n) {
  e.flags |= 16384, e = { getSnapshot: t, value: n }, t = ce.updateQueue, t === null ? (t = { lastEffect: null, stores: null }, ce.updateQueue = t, t.stores = [e]) : (n = t.stores, n === null ? t.stores = [e] : n.push(e));
}
function ip(e, t, n, r) {
  t.value = n, t.getSnapshot = r, sp(t) && lp(e);
}
function op(e, t, n) {
  return n(function() {
    sp(t) && lp(e);
  });
}
function sp(e) {
  var t = e.getSnapshot;
  e = e.value;
  try {
    var n = t();
    return !lt(e, n);
  } catch {
    return !0;
  }
}
function lp(e) {
  var t = Tt(e, 1);
  t !== null && st(t, e, 1, -1);
}
function cu(e) {
  var t = pt();
  return typeof e == "function" && (e = e()), t.memoizedState = t.baseState = e, e = { pending: null, interleaved: null, lanes: 0, dispatch: null, lastRenderedReducer: hi, lastRenderedState: e }, t.queue = e, e = e.dispatch = Qg.bind(null, ce, e), [t.memoizedState, e];
}
function mi(e, t, n, r) {
  return e = { tag: e, create: t, destroy: n, deps: r, next: null }, t = ce.updateQueue, t === null ? (t = { lastEffect: null, stores: null }, ce.updateQueue = t, t.lastEffect = e.next = e) : (n = t.lastEffect, n === null ? t.lastEffect = e.next = e : (r = n.next, n.next = e, e.next = r, t.lastEffect = e)), e;
}
function ap() {
  return et().memoizedState;
}
function po(e, t, n, r) {
  var i = pt();
  ce.flags |= e, i.memoizedState = mi(1 | t, n, void 0, r === void 0 ? null : r);
}
function is(e, t, n, r) {
  var i = et();
  r = r === void 0 ? null : r;
  var o = void 0;
  if (ge !== null) {
    var s = ge.memoizedState;
    if (o = s.destroy, r !== null && Fa(r, s.deps)) {
      i.memoizedState = mi(t, n, o, r);
      return;
    }
  }
  ce.flags |= e, i.memoizedState = mi(1 | t, n, o, r);
}
function uu(e, t) {
  return po(8390656, 8, e, t);
}
function Va(e, t) {
  return is(2048, 8, e, t);
}
function cp(e, t) {
  return is(4, 2, e, t);
}
function up(e, t) {
  return is(4, 4, e, t);
}
function dp(e, t) {
  if (typeof t == "function") return e = e(), t(e), function() {
    t(null);
  };
  if (t != null) return e = e(), t.current = e, function() {
    t.current = null;
  };
}
function fp(e, t, n) {
  return n = n != null ? n.concat([e]) : null, is(4, 4, dp.bind(null, t, e), n);
}
function Ka() {
}
function pp(e, t) {
  var n = et();
  t = t === void 0 ? null : t;
  var r = n.memoizedState;
  return r !== null && t !== null && Fa(t, r[1]) ? r[0] : (n.memoizedState = [e, t], e);
}
function hp(e, t) {
  var n = et();
  t = t === void 0 ? null : t;
  var r = n.memoizedState;
  return r !== null && t !== null && Fa(t, r[1]) ? r[0] : (e = e(), n.memoizedState = [e, t], e);
}
function mp(e, t, n) {
  return En & 21 ? (lt(n, t) || (n = xf(), ce.lanes |= n, zn |= n, e.baseState = !0), t) : (e.baseState && (e.baseState = !1, Re = !0), e.memoizedState = n);
}
function Vg(e, t) {
  var n = Z;
  Z = n !== 0 && 4 > n ? n : 4, e(!0);
  var r = Fs.transition;
  Fs.transition = {};
  try {
    e(!1), t();
  } finally {
    Z = n, Fs.transition = r;
  }
}
function gp() {
  return et().memoizedState;
}
function Kg(e, t, n) {
  var r = Gt(e);
  if (n = { lane: r, action: n, hasEagerState: !1, eagerState: null, next: null }, vp(e)) yp(t, n);
  else if (n = Zf(e, t, n, r), n !== null) {
    var i = Me();
    st(n, e, r, i), bp(n, t, r);
  }
}
function Qg(e, t, n) {
  var r = Gt(e), i = { lane: r, action: n, hasEagerState: !1, eagerState: null, next: null };
  if (vp(e)) yp(t, i);
  else {
    var o = e.alternate;
    if (e.lanes === 0 && (o === null || o.lanes === 0) && (o = t.lastRenderedReducer, o !== null)) try {
      var s = t.lastRenderedState, l = o(s, n);
      if (i.hasEagerState = !0, i.eagerState = l, lt(l, s)) {
        var a = t.interleaved;
        a === null ? (i.next = i, Da(t)) : (i.next = a.next, a.next = i), t.interleaved = i;
        return;
      }
    } catch {
    } finally {
    }
    n = Zf(e, t, i, r), n !== null && (i = Me(), st(n, e, r, i), bp(n, t, r));
  }
}
function vp(e) {
  var t = e.alternate;
  return e === ce || t !== null && t === ce;
}
function yp(e, t) {
  Yr = Io = !0;
  var n = e.pending;
  n === null ? t.next = t : (t.next = n.next, n.next = t), e.pending = t;
}
function bp(e, t, n) {
  if (n & 4194240) {
    var r = t.lanes;
    r &= e.pendingLanes, n |= r, t.lanes = n, Sa(e, n);
  }
}
var Do = { readContext: Je, useCallback: Se, useContext: Se, useEffect: Se, useImperativeHandle: Se, useInsertionEffect: Se, useLayoutEffect: Se, useMemo: Se, useReducer: Se, useRef: Se, useState: Se, useDebugValue: Se, useDeferredValue: Se, useTransition: Se, useMutableSource: Se, useSyncExternalStore: Se, useId: Se, unstable_isNewReconciler: !1 }, Yg = { readContext: Je, useCallback: function(e, t) {
  return pt().memoizedState = [e, t === void 0 ? null : t], e;
}, useContext: Je, useEffect: uu, useImperativeHandle: function(e, t, n) {
  return n = n != null ? n.concat([e]) : null, po(
    4194308,
    4,
    dp.bind(null, t, e),
    n
  );
}, useLayoutEffect: function(e, t) {
  return po(4194308, 4, e, t);
}, useInsertionEffect: function(e, t) {
  return po(4, 2, e, t);
}, useMemo: function(e, t) {
  var n = pt();
  return t = t === void 0 ? null : t, e = e(), n.memoizedState = [e, t], e;
}, useReducer: function(e, t, n) {
  var r = pt();
  return t = n !== void 0 ? n(t) : t, r.memoizedState = r.baseState = t, e = { pending: null, interleaved: null, lanes: 0, dispatch: null, lastRenderedReducer: e, lastRenderedState: t }, r.queue = e, e = e.dispatch = Kg.bind(null, ce, e), [r.memoizedState, e];
}, useRef: function(e) {
  var t = pt();
  return e = { current: e }, t.memoizedState = e;
}, useState: cu, useDebugValue: Ka, useDeferredValue: function(e) {
  return pt().memoizedState = e;
}, useTransition: function() {
  var e = cu(!1), t = e[0];
  return e = Vg.bind(null, e[1]), pt().memoizedState = e, [t, e];
}, useMutableSource: function() {
}, useSyncExternalStore: function(e, t, n) {
  var r = ce, i = pt();
  if (se) {
    if (n === void 0) throw Error(A(407));
    n = n();
  } else {
    if (n = t(), be === null) throw Error(A(349));
    En & 30 || rp(r, t, n);
  }
  i.memoizedState = n;
  var o = { value: n, getSnapshot: t };
  return i.queue = o, uu(op.bind(
    null,
    r,
    o,
    e
  ), [e]), r.flags |= 2048, mi(9, ip.bind(null, r, o, n, t), void 0, null), n;
}, useId: function() {
  var e = pt(), t = be.identifierPrefix;
  if (se) {
    var n = zt, r = Et;
    n = (r & ~(1 << 32 - ot(r) - 1)).toString(32) + n, t = ":" + t + "R" + n, n = pi++, 0 < n && (t += "H" + n.toString(32)), t += ":";
  } else n = Ug++, t = ":" + t + "r" + n.toString(32) + ":";
  return e.memoizedState = t;
}, unstable_isNewReconciler: !1 }, qg = {
  readContext: Je,
  useCallback: pp,
  useContext: Je,
  useEffect: Va,
  useImperativeHandle: fp,
  useInsertionEffect: cp,
  useLayoutEffect: up,
  useMemo: hp,
  useReducer: Hs,
  useRef: ap,
  useState: function() {
    return Hs(hi);
  },
  useDebugValue: Ka,
  useDeferredValue: function(e) {
    var t = et();
    return mp(t, ge.memoizedState, e);
  },
  useTransition: function() {
    var e = Hs(hi)[0], t = et().memoizedState;
    return [e, t];
  },
  useMutableSource: tp,
  useSyncExternalStore: np,
  useId: gp,
  unstable_isNewReconciler: !1
}, Gg = { readContext: Je, useCallback: pp, useContext: Je, useEffect: Va, useImperativeHandle: fp, useInsertionEffect: cp, useLayoutEffect: up, useMemo: hp, useReducer: Us, useRef: ap, useState: function() {
  return Us(hi);
}, useDebugValue: Ka, useDeferredValue: function(e) {
  var t = et();
  return ge === null ? t.memoizedState = e : mp(t, ge.memoizedState, e);
}, useTransition: function() {
  var e = Us(hi)[0], t = et().memoizedState;
  return [e, t];
}, useMutableSource: tp, useSyncExternalStore: np, useId: gp, unstable_isNewReconciler: !1 };
function nt(e, t) {
  if (e && e.defaultProps) {
    t = ue({}, t), e = e.defaultProps;
    for (var n in e) t[n] === void 0 && (t[n] = e[n]);
    return t;
  }
  return t;
}
function Fl(e, t, n, r) {
  t = e.memoizedState, n = n(r, t), n = n == null ? t : ue({}, t, n), e.memoizedState = n, e.lanes === 0 && (e.updateQueue.baseState = n);
}
var os = { isMounted: function(e) {
  return (e = e._reactInternals) ? Tn(e) === e : !1;
}, enqueueSetState: function(e, t, n) {
  e = e._reactInternals;
  var r = Me(), i = Gt(e), o = Nt(r, i);
  o.payload = t, n != null && (o.callback = n), t = Yt(e, o, i), t !== null && (st(t, e, i, r), uo(t, e, i));
}, enqueueReplaceState: function(e, t, n) {
  e = e._reactInternals;
  var r = Me(), i = Gt(e), o = Nt(r, i);
  o.tag = 1, o.payload = t, n != null && (o.callback = n), t = Yt(e, o, i), t !== null && (st(t, e, i, r), uo(t, e, i));
}, enqueueForceUpdate: function(e, t) {
  e = e._reactInternals;
  var n = Me(), r = Gt(e), i = Nt(n, r);
  i.tag = 2, t != null && (i.callback = t), t = Yt(e, i, r), t !== null && (st(t, e, r, n), uo(t, e, r));
} };
function du(e, t, n, r, i, o, s) {
  return e = e.stateNode, typeof e.shouldComponentUpdate == "function" ? e.shouldComponentUpdate(r, o, s) : t.prototype && t.prototype.isPureReactComponent ? !li(n, r) || !li(i, o) : !0;
}
function xp(e, t, n) {
  var r = !1, i = en, o = t.contextType;
  return typeof o == "object" && o !== null ? o = Je(o) : (i = Ie(t) ? Sn : ze.current, r = t.contextTypes, o = (r = r != null) ? ar(e, i) : en), t = new t(n, o), e.memoizedState = t.state !== null && t.state !== void 0 ? t.state : null, t.updater = os, e.stateNode = t, t._reactInternals = e, r && (e = e.stateNode, e.__reactInternalMemoizedUnmaskedChildContext = i, e.__reactInternalMemoizedMaskedChildContext = o), t;
}
function fu(e, t, n, r) {
  e = t.state, typeof t.componentWillReceiveProps == "function" && t.componentWillReceiveProps(n, r), typeof t.UNSAFE_componentWillReceiveProps == "function" && t.UNSAFE_componentWillReceiveProps(n, r), t.state !== e && os.enqueueReplaceState(t, t.state, null);
}
function Hl(e, t, n, r) {
  var i = e.stateNode;
  i.props = n, i.state = e.memoizedState, i.refs = {}, Aa(e);
  var o = t.contextType;
  typeof o == "object" && o !== null ? i.context = Je(o) : (o = Ie(t) ? Sn : ze.current, i.context = ar(e, o)), i.state = e.memoizedState, o = t.getDerivedStateFromProps, typeof o == "function" && (Fl(e, t, o, n), i.state = e.memoizedState), typeof t.getDerivedStateFromProps == "function" || typeof i.getSnapshotBeforeUpdate == "function" || typeof i.UNSAFE_componentWillMount != "function" && typeof i.componentWillMount != "function" || (t = i.state, typeof i.componentWillMount == "function" && i.componentWillMount(), typeof i.UNSAFE_componentWillMount == "function" && i.UNSAFE_componentWillMount(), t !== i.state && os.enqueueReplaceState(i, i.state, null), Ro(e, n, i, r), i.state = e.memoizedState), typeof i.componentDidMount == "function" && (e.flags |= 4194308);
}
function fr(e, t) {
  try {
    var n = "", r = t;
    do
      n += Cm(r), r = r.return;
    while (r);
    var i = n;
  } catch (o) {
    i = `
Error generating stack: ` + o.message + `
` + o.stack;
  }
  return { value: e, source: t, stack: i, digest: null };
}
function Vs(e, t, n) {
  return { value: e, source: null, stack: n ?? null, digest: t ?? null };
}
function Ul(e, t) {
  try {
    console.error(t.value);
  } catch (n) {
    setTimeout(function() {
      throw n;
    });
  }
}
var Xg = typeof WeakMap == "function" ? WeakMap : Map;
function wp(e, t, n) {
  n = Nt(-1, n), n.tag = 3, n.payload = { element: null };
  var r = t.value;
  return n.callback = function() {
    Oo || (Oo = !0, ea = r), Ul(e, t);
  }, n;
}
function kp(e, t, n) {
  n = Nt(-1, n), n.tag = 3;
  var r = e.type.getDerivedStateFromError;
  if (typeof r == "function") {
    var i = t.value;
    n.payload = function() {
      return r(i);
    }, n.callback = function() {
      Ul(e, t);
    };
  }
  var o = e.stateNode;
  return o !== null && typeof o.componentDidCatch == "function" && (n.callback = function() {
    Ul(e, t), typeof r != "function" && (qt === null ? qt = /* @__PURE__ */ new Set([this]) : qt.add(this));
    var s = t.stack;
    this.componentDidCatch(t.value, { componentStack: s !== null ? s : "" });
  }), n;
}
function pu(e, t, n) {
  var r = e.pingCache;
  if (r === null) {
    r = e.pingCache = new Xg();
    var i = /* @__PURE__ */ new Set();
    r.set(t, i);
  } else i = r.get(t), i === void 0 && (i = /* @__PURE__ */ new Set(), r.set(t, i));
  i.has(n) || (i.add(n), e = dv.bind(null, e, t, n), t.then(e, e));
}
function hu(e) {
  do {
    var t;
    if ((t = e.tag === 13) && (t = e.memoizedState, t = t !== null ? t.dehydrated !== null : !0), t) return e;
    e = e.return;
  } while (e !== null);
  return null;
}
function mu(e, t, n, r, i) {
  return e.mode & 1 ? (e.flags |= 65536, e.lanes = i, e) : (e === t ? e.flags |= 65536 : (e.flags |= 128, n.flags |= 131072, n.flags &= -52805, n.tag === 1 && (n.alternate === null ? n.tag = 17 : (t = Nt(-1, 1), t.tag = 2, Yt(n, t, 1))), n.lanes |= 1), e);
}
var Zg = Pt.ReactCurrentOwner, Re = !1;
function Ne(e, t, n, r) {
  t.child = e === null ? Xf(t, null, n, r) : ur(t, e.child, n, r);
}
function gu(e, t, n, r, i) {
  n = n.render;
  var o = t.ref;
  return rr(t, i), r = Ha(e, t, n, r, o, i), n = Ua(), e !== null && !Re ? (t.updateQueue = e.updateQueue, t.flags &= -2053, e.lanes &= ~i, $t(e, t, i)) : (se && n && Ta(t), t.flags |= 1, Ne(e, t, r, i), t.child);
}
function vu(e, t, n, r, i) {
  if (e === null) {
    var o = n.type;
    return typeof o == "function" && !ec(o) && o.defaultProps === void 0 && n.compare === null && n.defaultProps === void 0 ? (t.tag = 15, t.type = o, Sp(e, t, o, r, i)) : (e = vo(n.type, null, r, t, t.mode, i), e.ref = t.ref, e.return = t, t.child = e);
  }
  if (o = e.child, !(e.lanes & i)) {
    var s = o.memoizedProps;
    if (n = n.compare, n = n !== null ? n : li, n(s, r) && e.ref === t.ref) return $t(e, t, i);
  }
  return t.flags |= 1, e = Xt(o, r), e.ref = t.ref, e.return = t, t.child = e;
}
function Sp(e, t, n, r, i) {
  if (e !== null) {
    var o = e.memoizedProps;
    if (li(o, r) && e.ref === t.ref) if (Re = !1, t.pendingProps = r = o, (e.lanes & i) !== 0) e.flags & 131072 && (Re = !0);
    else return t.lanes = e.lanes, $t(e, t, i);
  }
  return Vl(e, t, n, r, i);
}
function Cp(e, t, n) {
  var r = t.pendingProps, i = r.children, o = e !== null ? e.memoizedState : null;
  if (r.mode === "hidden") if (!(t.mode & 1)) t.memoizedState = { baseLanes: 0, cachePool: null, transitions: null }, te(qn, Be), Be |= n;
  else {
    if (!(n & 1073741824)) return e = o !== null ? o.baseLanes | n : n, t.lanes = t.childLanes = 1073741824, t.memoizedState = { baseLanes: e, cachePool: null, transitions: null }, t.updateQueue = null, te(qn, Be), Be |= e, null;
    t.memoizedState = { baseLanes: 0, cachePool: null, transitions: null }, r = o !== null ? o.baseLanes : n, te(qn, Be), Be |= r;
  }
  else o !== null ? (r = o.baseLanes | n, t.memoizedState = null) : r = n, te(qn, Be), Be |= r;
  return Ne(e, t, i, n), t.child;
}
function Ep(e, t) {
  var n = t.ref;
  (e === null && n !== null || e !== null && e.ref !== n) && (t.flags |= 512, t.flags |= 2097152);
}
function Vl(e, t, n, r, i) {
  var o = Ie(n) ? Sn : ze.current;
  return o = ar(t, o), rr(t, i), n = Ha(e, t, n, r, o, i), r = Ua(), e !== null && !Re ? (t.updateQueue = e.updateQueue, t.flags &= -2053, e.lanes &= ~i, $t(e, t, i)) : (se && r && Ta(t), t.flags |= 1, Ne(e, t, n, i), t.child);
}
function yu(e, t, n, r, i) {
  if (Ie(n)) {
    var o = !0;
    Mo(t);
  } else o = !1;
  if (rr(t, i), t.stateNode === null) ho(e, t), xp(t, n, r), Hl(t, n, r, i), r = !0;
  else if (e === null) {
    var s = t.stateNode, l = t.memoizedProps;
    s.props = l;
    var a = s.context, c = n.contextType;
    typeof c == "object" && c !== null ? c = Je(c) : (c = Ie(n) ? Sn : ze.current, c = ar(t, c));
    var f = n.getDerivedStateFromProps, p = typeof f == "function" || typeof s.getSnapshotBeforeUpdate == "function";
    p || typeof s.UNSAFE_componentWillReceiveProps != "function" && typeof s.componentWillReceiveProps != "function" || (l !== r || a !== c) && fu(t, s, r, c), Ot = !1;
    var m = t.memoizedState;
    s.state = m, Ro(t, r, s, i), a = t.memoizedState, l !== r || m !== a || _e.current || Ot ? (typeof f == "function" && (Fl(t, n, f, r), a = t.memoizedState), (l = Ot || du(t, n, l, r, m, a, c)) ? (p || typeof s.UNSAFE_componentWillMount != "function" && typeof s.componentWillMount != "function" || (typeof s.componentWillMount == "function" && s.componentWillMount(), typeof s.UNSAFE_componentWillMount == "function" && s.UNSAFE_componentWillMount()), typeof s.componentDidMount == "function" && (t.flags |= 4194308)) : (typeof s.componentDidMount == "function" && (t.flags |= 4194308), t.memoizedProps = r, t.memoizedState = a), s.props = r, s.state = a, s.context = c, r = l) : (typeof s.componentDidMount == "function" && (t.flags |= 4194308), r = !1);
  } else {
    s = t.stateNode, Jf(e, t), l = t.memoizedProps, c = t.type === t.elementType ? l : nt(t.type, l), s.props = c, p = t.pendingProps, m = s.context, a = n.contextType, typeof a == "object" && a !== null ? a = Je(a) : (a = Ie(n) ? Sn : ze.current, a = ar(t, a));
    var g = n.getDerivedStateFromProps;
    (f = typeof g == "function" || typeof s.getSnapshotBeforeUpdate == "function") || typeof s.UNSAFE_componentWillReceiveProps != "function" && typeof s.componentWillReceiveProps != "function" || (l !== p || m !== a) && fu(t, s, r, a), Ot = !1, m = t.memoizedState, s.state = m, Ro(t, r, s, i);
    var b = t.memoizedState;
    l !== p || m !== b || _e.current || Ot ? (typeof g == "function" && (Fl(t, n, g, r), b = t.memoizedState), (c = Ot || du(t, n, c, r, m, b, a) || !1) ? (f || typeof s.UNSAFE_componentWillUpdate != "function" && typeof s.componentWillUpdate != "function" || (typeof s.componentWillUpdate == "function" && s.componentWillUpdate(r, b, a), typeof s.UNSAFE_componentWillUpdate == "function" && s.UNSAFE_componentWillUpdate(r, b, a)), typeof s.componentDidUpdate == "function" && (t.flags |= 4), typeof s.getSnapshotBeforeUpdate == "function" && (t.flags |= 1024)) : (typeof s.componentDidUpdate != "function" || l === e.memoizedProps && m === e.memoizedState || (t.flags |= 4), typeof s.getSnapshotBeforeUpdate != "function" || l === e.memoizedProps && m === e.memoizedState || (t.flags |= 1024), t.memoizedProps = r, t.memoizedState = b), s.props = r, s.state = b, s.context = a, r = c) : (typeof s.componentDidUpdate != "function" || l === e.memoizedProps && m === e.memoizedState || (t.flags |= 4), typeof s.getSnapshotBeforeUpdate != "function" || l === e.memoizedProps && m === e.memoizedState || (t.flags |= 1024), r = !1);
  }
  return Kl(e, t, n, r, o, i);
}
function Kl(e, t, n, r, i, o) {
  Ep(e, t);
  var s = (t.flags & 128) !== 0;
  if (!r && !s) return i && ru(t, n, !1), $t(e, t, o);
  r = t.stateNode, Zg.current = t;
  var l = s && typeof n.getDerivedStateFromError != "function" ? null : r.render();
  return t.flags |= 1, e !== null && s ? (t.child = ur(t, e.child, null, o), t.child = ur(t, null, l, o)) : Ne(e, t, l, o), t.memoizedState = r.state, i && ru(t, n, !0), t.child;
}
function zp(e) {
  var t = e.stateNode;
  t.pendingContext ? nu(e, t.pendingContext, t.pendingContext !== t.context) : t.context && nu(e, t.context, !1), Oa(e, t.containerInfo);
}
function bu(e, t, n, r, i) {
  return cr(), Pa(i), t.flags |= 256, Ne(e, t, n, r), t.child;
}
var Ql = { dehydrated: null, treeContext: null, retryLane: 0 };
function Yl(e) {
  return { baseLanes: e, cachePool: null, transitions: null };
}
function jp(e, t, n) {
  var r = t.pendingProps, i = ae.current, o = !1, s = (t.flags & 128) !== 0, l;
  if ((l = s) || (l = e !== null && e.memoizedState === null ? !1 : (i & 2) !== 0), l ? (o = !0, t.flags &= -129) : (e === null || e.memoizedState !== null) && (i |= 1), te(ae, i & 1), e === null)
    return Wl(t), e = t.memoizedState, e !== null && (e = e.dehydrated, e !== null) ? (t.mode & 1 ? e.data === "$!" ? t.lanes = 8 : t.lanes = 1073741824 : t.lanes = 1, null) : (s = r.children, e = r.fallback, o ? (r = t.mode, o = t.child, s = { mode: "hidden", children: s }, !(r & 1) && o !== null ? (o.childLanes = 0, o.pendingProps = s) : o = as(s, r, 0, null), e = wn(e, r, n, null), o.return = t, e.return = t, o.sibling = e, t.child = o, t.child.memoizedState = Yl(n), t.memoizedState = Ql, e) : Qa(t, s));
  if (i = e.memoizedState, i !== null && (l = i.dehydrated, l !== null)) return Jg(e, t, s, r, l, i, n);
  if (o) {
    o = r.fallback, s = t.mode, i = e.child, l = i.sibling;
    var a = { mode: "hidden", children: r.children };
    return !(s & 1) && t.child !== i ? (r = t.child, r.childLanes = 0, r.pendingProps = a, t.deletions = null) : (r = Xt(i, a), r.subtreeFlags = i.subtreeFlags & 14680064), l !== null ? o = Xt(l, o) : (o = wn(o, s, n, null), o.flags |= 2), o.return = t, r.return = t, r.sibling = o, t.child = r, r = o, o = t.child, s = e.child.memoizedState, s = s === null ? Yl(n) : { baseLanes: s.baseLanes | n, cachePool: null, transitions: s.transitions }, o.memoizedState = s, o.childLanes = e.childLanes & ~n, t.memoizedState = Ql, r;
  }
  return o = e.child, e = o.sibling, r = Xt(o, { mode: "visible", children: r.children }), !(t.mode & 1) && (r.lanes = n), r.return = t, r.sibling = null, e !== null && (n = t.deletions, n === null ? (t.deletions = [e], t.flags |= 16) : n.push(e)), t.child = r, t.memoizedState = null, r;
}
function Qa(e, t) {
  return t = as({ mode: "visible", children: t }, e.mode, 0, null), t.return = e, e.child = t;
}
function Ui(e, t, n, r) {
  return r !== null && Pa(r), ur(t, e.child, null, n), e = Qa(t, t.pendingProps.children), e.flags |= 2, t.memoizedState = null, e;
}
function Jg(e, t, n, r, i, o, s) {
  if (n)
    return t.flags & 256 ? (t.flags &= -257, r = Vs(Error(A(422))), Ui(e, t, s, r)) : t.memoizedState !== null ? (t.child = e.child, t.flags |= 128, null) : (o = r.fallback, i = t.mode, r = as({ mode: "visible", children: r.children }, i, 0, null), o = wn(o, i, s, null), o.flags |= 2, r.return = t, o.return = t, r.sibling = o, t.child = r, t.mode & 1 && ur(t, e.child, null, s), t.child.memoizedState = Yl(s), t.memoizedState = Ql, o);
  if (!(t.mode & 1)) return Ui(e, t, s, null);
  if (i.data === "$!") {
    if (r = i.nextSibling && i.nextSibling.dataset, r) var l = r.dgst;
    return r = l, o = Error(A(419)), r = Vs(o, r, void 0), Ui(e, t, s, r);
  }
  if (l = (s & e.childLanes) !== 0, Re || l) {
    if (r = be, r !== null) {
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
      i = i & (r.suspendedLanes | s) ? 0 : i, i !== 0 && i !== o.retryLane && (o.retryLane = i, Tt(e, i), st(r, e, i, -1));
    }
    return Ja(), r = Vs(Error(A(421))), Ui(e, t, s, r);
  }
  return i.data === "$?" ? (t.flags |= 128, t.child = e.child, t = fv.bind(null, e), i._reactRetry = t, null) : (e = o.treeContext, He = Qt(i.nextSibling), Ue = t, se = !0, it = null, e !== null && (qe[Ge++] = Et, qe[Ge++] = zt, qe[Ge++] = Cn, Et = e.id, zt = e.overflow, Cn = t), t = Qa(t, r.children), t.flags |= 4096, t);
}
function xu(e, t, n) {
  e.lanes |= t;
  var r = e.alternate;
  r !== null && (r.lanes |= t), Bl(e.return, t, n);
}
function Ks(e, t, n, r, i) {
  var o = e.memoizedState;
  o === null ? e.memoizedState = { isBackwards: t, rendering: null, renderingStartTime: 0, last: r, tail: n, tailMode: i } : (o.isBackwards = t, o.rendering = null, o.renderingStartTime = 0, o.last = r, o.tail = n, o.tailMode = i);
}
function Np(e, t, n) {
  var r = t.pendingProps, i = r.revealOrder, o = r.tail;
  if (Ne(e, t, r.children, n), r = ae.current, r & 2) r = r & 1 | 2, t.flags |= 128;
  else {
    if (e !== null && e.flags & 128) e: for (e = t.child; e !== null; ) {
      if (e.tag === 13) e.memoizedState !== null && xu(e, n, t);
      else if (e.tag === 19) xu(e, n, t);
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
  if (te(ae, r), !(t.mode & 1)) t.memoizedState = null;
  else switch (i) {
    case "forwards":
      for (n = t.child, i = null; n !== null; ) e = n.alternate, e !== null && _o(e) === null && (i = n), n = n.sibling;
      n = i, n === null ? (i = t.child, t.child = null) : (i = n.sibling, n.sibling = null), Ks(t, !1, i, n, o);
      break;
    case "backwards":
      for (n = null, i = t.child, t.child = null; i !== null; ) {
        if (e = i.alternate, e !== null && _o(e) === null) {
          t.child = i;
          break;
        }
        e = i.sibling, i.sibling = n, n = i, i = e;
      }
      Ks(t, !0, n, null, o);
      break;
    case "together":
      Ks(t, !1, null, null, void 0);
      break;
    default:
      t.memoizedState = null;
  }
  return t.child;
}
function ho(e, t) {
  !(t.mode & 1) && e !== null && (e.alternate = null, t.alternate = null, t.flags |= 2);
}
function $t(e, t, n) {
  if (e !== null && (t.dependencies = e.dependencies), zn |= t.lanes, !(n & t.childLanes)) return null;
  if (e !== null && t.child !== e.child) throw Error(A(153));
  if (t.child !== null) {
    for (e = t.child, n = Xt(e, e.pendingProps), t.child = n, n.return = t; e.sibling !== null; ) e = e.sibling, n = n.sibling = Xt(e, e.pendingProps), n.return = t;
    n.sibling = null;
  }
  return t.child;
}
function ev(e, t, n) {
  switch (t.tag) {
    case 3:
      zp(t), cr();
      break;
    case 5:
      ep(t);
      break;
    case 1:
      Ie(t.type) && Mo(t);
      break;
    case 4:
      Oa(t, t.stateNode.containerInfo);
      break;
    case 10:
      var r = t.type._context, i = t.memoizedProps.value;
      te($o, r._currentValue), r._currentValue = i;
      break;
    case 13:
      if (r = t.memoizedState, r !== null)
        return r.dehydrated !== null ? (te(ae, ae.current & 1), t.flags |= 128, null) : n & t.child.childLanes ? jp(e, t, n) : (te(ae, ae.current & 1), e = $t(e, t, n), e !== null ? e.sibling : null);
      te(ae, ae.current & 1);
      break;
    case 19:
      if (r = (n & t.childLanes) !== 0, e.flags & 128) {
        if (r) return Np(e, t, n);
        t.flags |= 128;
      }
      if (i = t.memoizedState, i !== null && (i.rendering = null, i.tail = null, i.lastEffect = null), te(ae, ae.current), r) break;
      return null;
    case 22:
    case 23:
      return t.lanes = 0, Cp(e, t, n);
  }
  return $t(e, t, n);
}
var Mp, ql, Lp, Tp;
Mp = function(e, t) {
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
ql = function() {
};
Lp = function(e, t, n, r) {
  var i = e.memoizedProps;
  if (i !== r) {
    e = t.stateNode, bn(gt.current);
    var o = null;
    switch (n) {
      case "input":
        i = vl(e, i), r = vl(e, r), o = [];
        break;
      case "select":
        i = ue({}, i, { value: void 0 }), r = ue({}, r, { value: void 0 }), o = [];
        break;
      case "textarea":
        i = xl(e, i), r = xl(e, r), o = [];
        break;
      default:
        typeof i.onClick != "function" && typeof r.onClick == "function" && (e.onclick = jo);
    }
    kl(n, r);
    var s;
    n = null;
    for (c in i) if (!r.hasOwnProperty(c) && i.hasOwnProperty(c) && i[c] != null) if (c === "style") {
      var l = i[c];
      for (s in l) l.hasOwnProperty(s) && (n || (n = {}), n[s] = "");
    } else c !== "dangerouslySetInnerHTML" && c !== "children" && c !== "suppressContentEditableWarning" && c !== "suppressHydrationWarning" && c !== "autoFocus" && (ei.hasOwnProperty(c) ? o || (o = []) : (o = o || []).push(c, null));
    for (c in r) {
      var a = r[c];
      if (l = i != null ? i[c] : void 0, r.hasOwnProperty(c) && a !== l && (a != null || l != null)) if (c === "style") if (l) {
        for (s in l) !l.hasOwnProperty(s) || a && a.hasOwnProperty(s) || (n || (n = {}), n[s] = "");
        for (s in a) a.hasOwnProperty(s) && l[s] !== a[s] && (n || (n = {}), n[s] = a[s]);
      } else n || (o || (o = []), o.push(
        c,
        n
      )), n = a;
      else c === "dangerouslySetInnerHTML" ? (a = a ? a.__html : void 0, l = l ? l.__html : void 0, a != null && l !== a && (o = o || []).push(c, a)) : c === "children" ? typeof a != "string" && typeof a != "number" || (o = o || []).push(c, "" + a) : c !== "suppressContentEditableWarning" && c !== "suppressHydrationWarning" && (ei.hasOwnProperty(c) ? (a != null && c === "onScroll" && ne("scroll", e), o || l === a || (o = [])) : (o = o || []).push(c, a));
    }
    n && (o = o || []).push("style", n);
    var c = o;
    (t.updateQueue = c) && (t.flags |= 4);
  }
};
Tp = function(e, t, n, r) {
  n !== r && (t.flags |= 4);
};
function jr(e, t) {
  if (!se) switch (e.tailMode) {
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
function Ce(e) {
  var t = e.alternate !== null && e.alternate.child === e.child, n = 0, r = 0;
  if (t) for (var i = e.child; i !== null; ) n |= i.lanes | i.childLanes, r |= i.subtreeFlags & 14680064, r |= i.flags & 14680064, i.return = e, i = i.sibling;
  else for (i = e.child; i !== null; ) n |= i.lanes | i.childLanes, r |= i.subtreeFlags, r |= i.flags, i.return = e, i = i.sibling;
  return e.subtreeFlags |= r, e.childLanes = n, t;
}
function tv(e, t, n) {
  var r = t.pendingProps;
  switch ($a(t), t.tag) {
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
      return Ce(t), null;
    case 1:
      return Ie(t.type) && No(), Ce(t), null;
    case 3:
      return r = t.stateNode, dr(), re(_e), re(ze), Ba(), r.pendingContext && (r.context = r.pendingContext, r.pendingContext = null), (e === null || e.child === null) && (Fi(t) ? t.flags |= 4 : e === null || e.memoizedState.isDehydrated && !(t.flags & 256) || (t.flags |= 1024, it !== null && (ra(it), it = null))), ql(e, t), Ce(t), null;
    case 5:
      Wa(t);
      var i = bn(fi.current);
      if (n = t.type, e !== null && t.stateNode != null) Lp(e, t, n, r, i), e.ref !== t.ref && (t.flags |= 512, t.flags |= 2097152);
      else {
        if (!r) {
          if (t.stateNode === null) throw Error(A(166));
          return Ce(t), null;
        }
        if (e = bn(gt.current), Fi(t)) {
          r = t.stateNode, n = t.type;
          var o = t.memoizedProps;
          switch (r[ht] = t, r[ui] = o, e = (t.mode & 1) !== 0, n) {
            case "dialog":
              ne("cancel", r), ne("close", r);
              break;
            case "iframe":
            case "object":
            case "embed":
              ne("load", r);
              break;
            case "video":
            case "audio":
              for (i = 0; i < Or.length; i++) ne(Or[i], r);
              break;
            case "source":
              ne("error", r);
              break;
            case "img":
            case "image":
            case "link":
              ne(
                "error",
                r
              ), ne("load", r);
              break;
            case "details":
              ne("toggle", r);
              break;
            case "input":
              Mc(r, o), ne("invalid", r);
              break;
            case "select":
              r._wrapperState = { wasMultiple: !!o.multiple }, ne("invalid", r);
              break;
            case "textarea":
              Tc(r, o), ne("invalid", r);
          }
          kl(n, o), i = null;
          for (var s in o) if (o.hasOwnProperty(s)) {
            var l = o[s];
            s === "children" ? typeof l == "string" ? r.textContent !== l && (o.suppressHydrationWarning !== !0 && Bi(r.textContent, l, e), i = ["children", l]) : typeof l == "number" && r.textContent !== "" + l && (o.suppressHydrationWarning !== !0 && Bi(
              r.textContent,
              l,
              e
            ), i = ["children", "" + l]) : ei.hasOwnProperty(s) && l != null && s === "onScroll" && ne("scroll", r);
          }
          switch (n) {
            case "input":
              Pi(r), Lc(r, o, !0);
              break;
            case "textarea":
              Pi(r), $c(r);
              break;
            case "select":
            case "option":
              break;
            default:
              typeof o.onClick == "function" && (r.onclick = jo);
          }
          r = i, t.updateQueue = r, r !== null && (t.flags |= 4);
        } else {
          s = i.nodeType === 9 ? i : i.ownerDocument, e === "http://www.w3.org/1999/xhtml" && (e = of(n)), e === "http://www.w3.org/1999/xhtml" ? n === "script" ? (e = s.createElement("div"), e.innerHTML = "<script><\/script>", e = e.removeChild(e.firstChild)) : typeof r.is == "string" ? e = s.createElement(n, { is: r.is }) : (e = s.createElement(n), n === "select" && (s = e, r.multiple ? s.multiple = !0 : r.size && (s.size = r.size))) : e = s.createElementNS(e, n), e[ht] = t, e[ui] = r, Mp(e, t, !1, !1), t.stateNode = e;
          e: {
            switch (s = Sl(n, r), n) {
              case "dialog":
                ne("cancel", e), ne("close", e), i = r;
                break;
              case "iframe":
              case "object":
              case "embed":
                ne("load", e), i = r;
                break;
              case "video":
              case "audio":
                for (i = 0; i < Or.length; i++) ne(Or[i], e);
                i = r;
                break;
              case "source":
                ne("error", e), i = r;
                break;
              case "img":
              case "image":
              case "link":
                ne(
                  "error",
                  e
                ), ne("load", e), i = r;
                break;
              case "details":
                ne("toggle", e), i = r;
                break;
              case "input":
                Mc(e, r), i = vl(e, r), ne("invalid", e);
                break;
              case "option":
                i = r;
                break;
              case "select":
                e._wrapperState = { wasMultiple: !!r.multiple }, i = ue({}, r, { value: void 0 }), ne("invalid", e);
                break;
              case "textarea":
                Tc(e, r), i = xl(e, r), ne("invalid", e);
                break;
              default:
                i = r;
            }
            kl(n, i), l = i;
            for (o in l) if (l.hasOwnProperty(o)) {
              var a = l[o];
              o === "style" ? af(e, a) : o === "dangerouslySetInnerHTML" ? (a = a ? a.__html : void 0, a != null && sf(e, a)) : o === "children" ? typeof a == "string" ? (n !== "textarea" || a !== "") && ti(e, a) : typeof a == "number" && ti(e, "" + a) : o !== "suppressContentEditableWarning" && o !== "suppressHydrationWarning" && o !== "autoFocus" && (ei.hasOwnProperty(o) ? a != null && o === "onScroll" && ne("scroll", e) : a != null && va(e, o, a, s));
            }
            switch (n) {
              case "input":
                Pi(e), Lc(e, r, !1);
                break;
              case "textarea":
                Pi(e), $c(e);
                break;
              case "option":
                r.value != null && e.setAttribute("value", "" + Jt(r.value));
                break;
              case "select":
                e.multiple = !!r.multiple, o = r.value, o != null ? Jn(e, !!r.multiple, o, !1) : r.defaultValue != null && Jn(
                  e,
                  !!r.multiple,
                  r.defaultValue,
                  !0
                );
                break;
              default:
                typeof i.onClick == "function" && (e.onclick = jo);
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
      return Ce(t), null;
    case 6:
      if (e && t.stateNode != null) Tp(e, t, e.memoizedProps, r);
      else {
        if (typeof r != "string" && t.stateNode === null) throw Error(A(166));
        if (n = bn(fi.current), bn(gt.current), Fi(t)) {
          if (r = t.stateNode, n = t.memoizedProps, r[ht] = t, (o = r.nodeValue !== n) && (e = Ue, e !== null)) switch (e.tag) {
            case 3:
              Bi(r.nodeValue, n, (e.mode & 1) !== 0);
              break;
            case 5:
              e.memoizedProps.suppressHydrationWarning !== !0 && Bi(r.nodeValue, n, (e.mode & 1) !== 0);
          }
          o && (t.flags |= 4);
        } else r = (n.nodeType === 9 ? n : n.ownerDocument).createTextNode(r), r[ht] = t, t.stateNode = r;
      }
      return Ce(t), null;
    case 13:
      if (re(ae), r = t.memoizedState, e === null || e.memoizedState !== null && e.memoizedState.dehydrated !== null) {
        if (se && He !== null && t.mode & 1 && !(t.flags & 128)) qf(), cr(), t.flags |= 98560, o = !1;
        else if (o = Fi(t), r !== null && r.dehydrated !== null) {
          if (e === null) {
            if (!o) throw Error(A(318));
            if (o = t.memoizedState, o = o !== null ? o.dehydrated : null, !o) throw Error(A(317));
            o[ht] = t;
          } else cr(), !(t.flags & 128) && (t.memoizedState = null), t.flags |= 4;
          Ce(t), o = !1;
        } else it !== null && (ra(it), it = null), o = !0;
        if (!o) return t.flags & 65536 ? t : null;
      }
      return t.flags & 128 ? (t.lanes = n, t) : (r = r !== null, r !== (e !== null && e.memoizedState !== null) && r && (t.child.flags |= 8192, t.mode & 1 && (e === null || ae.current & 1 ? ve === 0 && (ve = 3) : Ja())), t.updateQueue !== null && (t.flags |= 4), Ce(t), null);
    case 4:
      return dr(), ql(e, t), e === null && ai(t.stateNode.containerInfo), Ce(t), null;
    case 10:
      return Ia(t.type._context), Ce(t), null;
    case 17:
      return Ie(t.type) && No(), Ce(t), null;
    case 19:
      if (re(ae), o = t.memoizedState, o === null) return Ce(t), null;
      if (r = (t.flags & 128) !== 0, s = o.rendering, s === null) if (r) jr(o, !1);
      else {
        if (ve !== 0 || e !== null && e.flags & 128) for (e = t.child; e !== null; ) {
          if (s = _o(e), s !== null) {
            for (t.flags |= 128, jr(o, !1), r = s.updateQueue, r !== null && (t.updateQueue = r, t.flags |= 4), t.subtreeFlags = 0, r = n, n = t.child; n !== null; ) o = n, e = r, o.flags &= 14680066, s = o.alternate, s === null ? (o.childLanes = 0, o.lanes = e, o.child = null, o.subtreeFlags = 0, o.memoizedProps = null, o.memoizedState = null, o.updateQueue = null, o.dependencies = null, o.stateNode = null) : (o.childLanes = s.childLanes, o.lanes = s.lanes, o.child = s.child, o.subtreeFlags = 0, o.deletions = null, o.memoizedProps = s.memoizedProps, o.memoizedState = s.memoizedState, o.updateQueue = s.updateQueue, o.type = s.type, e = s.dependencies, o.dependencies = e === null ? null : { lanes: e.lanes, firstContext: e.firstContext }), n = n.sibling;
            return te(ae, ae.current & 1 | 2), t.child;
          }
          e = e.sibling;
        }
        o.tail !== null && he() > pr && (t.flags |= 128, r = !0, jr(o, !1), t.lanes = 4194304);
      }
      else {
        if (!r) if (e = _o(s), e !== null) {
          if (t.flags |= 128, r = !0, n = e.updateQueue, n !== null && (t.updateQueue = n, t.flags |= 4), jr(o, !0), o.tail === null && o.tailMode === "hidden" && !s.alternate && !se) return Ce(t), null;
        } else 2 * he() - o.renderingStartTime > pr && n !== 1073741824 && (t.flags |= 128, r = !0, jr(o, !1), t.lanes = 4194304);
        o.isBackwards ? (s.sibling = t.child, t.child = s) : (n = o.last, n !== null ? n.sibling = s : t.child = s, o.last = s);
      }
      return o.tail !== null ? (t = o.tail, o.rendering = t, o.tail = t.sibling, o.renderingStartTime = he(), t.sibling = null, n = ae.current, te(ae, r ? n & 1 | 2 : n & 1), t) : (Ce(t), null);
    case 22:
    case 23:
      return Za(), r = t.memoizedState !== null, e !== null && e.memoizedState !== null !== r && (t.flags |= 8192), r && t.mode & 1 ? Be & 1073741824 && (Ce(t), t.subtreeFlags & 6 && (t.flags |= 8192)) : Ce(t), null;
    case 24:
      return null;
    case 25:
      return null;
  }
  throw Error(A(156, t.tag));
}
function nv(e, t) {
  switch ($a(t), t.tag) {
    case 1:
      return Ie(t.type) && No(), e = t.flags, e & 65536 ? (t.flags = e & -65537 | 128, t) : null;
    case 3:
      return dr(), re(_e), re(ze), Ba(), e = t.flags, e & 65536 && !(e & 128) ? (t.flags = e & -65537 | 128, t) : null;
    case 5:
      return Wa(t), null;
    case 13:
      if (re(ae), e = t.memoizedState, e !== null && e.dehydrated !== null) {
        if (t.alternate === null) throw Error(A(340));
        cr();
      }
      return e = t.flags, e & 65536 ? (t.flags = e & -65537 | 128, t) : null;
    case 19:
      return re(ae), null;
    case 4:
      return dr(), null;
    case 10:
      return Ia(t.type._context), null;
    case 22:
    case 23:
      return Za(), null;
    case 24:
      return null;
    default:
      return null;
  }
}
var Vi = !1, Ee = !1, rv = typeof WeakSet == "function" ? WeakSet : Set, U = null;
function Yn(e, t) {
  var n = e.ref;
  if (n !== null) if (typeof n == "function") try {
    n(null);
  } catch (r) {
    de(e, t, r);
  }
  else n.current = null;
}
function Gl(e, t, n) {
  try {
    n();
  } catch (r) {
    de(e, t, r);
  }
}
var wu = !1;
function iv(e, t) {
  if (Pl = Co, e = If(), La(e)) {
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
          for (var g; p !== n || i !== 0 && p.nodeType !== 3 || (l = s + i), p !== o || r !== 0 && p.nodeType !== 3 || (a = s + r), p.nodeType === 3 && (s += p.nodeValue.length), (g = p.firstChild) !== null; )
            m = p, p = g;
          for (; ; ) {
            if (p === e) break t;
            if (m === n && ++c === i && (l = s), m === o && ++f === r && (a = s), (g = p.nextSibling) !== null) break;
            p = m, m = p.parentNode;
          }
          p = g;
        }
        n = l === -1 || a === -1 ? null : { start: l, end: a };
      } else n = null;
    }
    n = n || { start: 0, end: 0 };
  } else n = null;
  for (Rl = { focusedElem: e, selectionRange: n }, Co = !1, U = t; U !== null; ) if (t = U, e = t.child, (t.subtreeFlags & 1028) !== 0 && e !== null) e.return = t, U = e;
  else for (; U !== null; ) {
    t = U;
    try {
      var b = t.alternate;
      if (t.flags & 1024) switch (t.tag) {
        case 0:
        case 11:
        case 15:
          break;
        case 1:
          if (b !== null) {
            var k = b.memoizedProps, C = b.memoizedState, d = t.stateNode, h = d.getSnapshotBeforeUpdate(t.elementType === t.type ? k : nt(t.type, k), C);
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
          throw Error(A(163));
      }
    } catch (z) {
      de(t, t.return, z);
    }
    if (e = t.sibling, e !== null) {
      e.return = t.return, U = e;
      break;
    }
    U = t.return;
  }
  return b = wu, wu = !1, b;
}
function qr(e, t, n) {
  var r = t.updateQueue;
  if (r = r !== null ? r.lastEffect : null, r !== null) {
    var i = r = r.next;
    do {
      if ((i.tag & e) === e) {
        var o = i.destroy;
        i.destroy = void 0, o !== void 0 && Gl(t, n, o);
      }
      i = i.next;
    } while (i !== r);
  }
}
function ss(e, t) {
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
function Xl(e) {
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
function $p(e) {
  var t = e.alternate;
  t !== null && (e.alternate = null, $p(t)), e.child = null, e.deletions = null, e.sibling = null, e.tag === 5 && (t = e.stateNode, t !== null && (delete t[ht], delete t[ui], delete t[Dl], delete t[Wg], delete t[Bg])), e.stateNode = null, e.return = null, e.dependencies = null, e.memoizedProps = null, e.memoizedState = null, e.pendingProps = null, e.stateNode = null, e.updateQueue = null;
}
function Pp(e) {
  return e.tag === 5 || e.tag === 3 || e.tag === 4;
}
function ku(e) {
  e: for (; ; ) {
    for (; e.sibling === null; ) {
      if (e.return === null || Pp(e.return)) return null;
      e = e.return;
    }
    for (e.sibling.return = e.return, e = e.sibling; e.tag !== 5 && e.tag !== 6 && e.tag !== 18; ) {
      if (e.flags & 2 || e.child === null || e.tag === 4) continue e;
      e.child.return = e, e = e.child;
    }
    if (!(e.flags & 2)) return e.stateNode;
  }
}
function Zl(e, t, n) {
  var r = e.tag;
  if (r === 5 || r === 6) e = e.stateNode, t ? n.nodeType === 8 ? n.parentNode.insertBefore(e, t) : n.insertBefore(e, t) : (n.nodeType === 8 ? (t = n.parentNode, t.insertBefore(e, n)) : (t = n, t.appendChild(e)), n = n._reactRootContainer, n != null || t.onclick !== null || (t.onclick = jo));
  else if (r !== 4 && (e = e.child, e !== null)) for (Zl(e, t, n), e = e.sibling; e !== null; ) Zl(e, t, n), e = e.sibling;
}
function Jl(e, t, n) {
  var r = e.tag;
  if (r === 5 || r === 6) e = e.stateNode, t ? n.insertBefore(e, t) : n.appendChild(e);
  else if (r !== 4 && (e = e.child, e !== null)) for (Jl(e, t, n), e = e.sibling; e !== null; ) Jl(e, t, n), e = e.sibling;
}
var xe = null, rt = !1;
function Dt(e, t, n) {
  for (n = n.child; n !== null; ) Rp(e, t, n), n = n.sibling;
}
function Rp(e, t, n) {
  if (mt && typeof mt.onCommitFiberUnmount == "function") try {
    mt.onCommitFiberUnmount(Zo, n);
  } catch {
  }
  switch (n.tag) {
    case 5:
      Ee || Yn(n, t);
    case 6:
      var r = xe, i = rt;
      xe = null, Dt(e, t, n), xe = r, rt = i, xe !== null && (rt ? (e = xe, n = n.stateNode, e.nodeType === 8 ? e.parentNode.removeChild(n) : e.removeChild(n)) : xe.removeChild(n.stateNode));
      break;
    case 18:
      xe !== null && (rt ? (e = xe, n = n.stateNode, e.nodeType === 8 ? Os(e.parentNode, n) : e.nodeType === 1 && Os(e, n), oi(e)) : Os(xe, n.stateNode));
      break;
    case 4:
      r = xe, i = rt, xe = n.stateNode.containerInfo, rt = !0, Dt(e, t, n), xe = r, rt = i;
      break;
    case 0:
    case 11:
    case 14:
    case 15:
      if (!Ee && (r = n.updateQueue, r !== null && (r = r.lastEffect, r !== null))) {
        i = r = r.next;
        do {
          var o = i, s = o.destroy;
          o = o.tag, s !== void 0 && (o & 2 || o & 4) && Gl(n, t, s), i = i.next;
        } while (i !== r);
      }
      Dt(e, t, n);
      break;
    case 1:
      if (!Ee && (Yn(n, t), r = n.stateNode, typeof r.componentWillUnmount == "function")) try {
        r.props = n.memoizedProps, r.state = n.memoizedState, r.componentWillUnmount();
      } catch (l) {
        de(n, t, l);
      }
      Dt(e, t, n);
      break;
    case 21:
      Dt(e, t, n);
      break;
    case 22:
      n.mode & 1 ? (Ee = (r = Ee) || n.memoizedState !== null, Dt(e, t, n), Ee = r) : Dt(e, t, n);
      break;
    default:
      Dt(e, t, n);
  }
}
function Su(e) {
  var t = e.updateQueue;
  if (t !== null) {
    e.updateQueue = null;
    var n = e.stateNode;
    n === null && (n = e.stateNode = new rv()), t.forEach(function(r) {
      var i = pv.bind(null, e, r);
      n.has(r) || (n.add(r), r.then(i, i));
    });
  }
}
function tt(e, t) {
  var n = t.deletions;
  if (n !== null) for (var r = 0; r < n.length; r++) {
    var i = n[r];
    try {
      var o = e, s = t, l = s;
      e: for (; l !== null; ) {
        switch (l.tag) {
          case 5:
            xe = l.stateNode, rt = !1;
            break e;
          case 3:
            xe = l.stateNode.containerInfo, rt = !0;
            break e;
          case 4:
            xe = l.stateNode.containerInfo, rt = !0;
            break e;
        }
        l = l.return;
      }
      if (xe === null) throw Error(A(160));
      Rp(o, s, i), xe = null, rt = !1;
      var a = i.alternate;
      a !== null && (a.return = null), i.return = null;
    } catch (c) {
      de(i, t, c);
    }
  }
  if (t.subtreeFlags & 12854) for (t = t.child; t !== null; ) _p(t, e), t = t.sibling;
}
function _p(e, t) {
  var n = e.alternate, r = e.flags;
  switch (e.tag) {
    case 0:
    case 11:
    case 14:
    case 15:
      if (tt(t, e), ut(e), r & 4) {
        try {
          qr(3, e, e.return), ss(3, e);
        } catch (k) {
          de(e, e.return, k);
        }
        try {
          qr(5, e, e.return);
        } catch (k) {
          de(e, e.return, k);
        }
      }
      break;
    case 1:
      tt(t, e), ut(e), r & 512 && n !== null && Yn(n, n.return);
      break;
    case 5:
      if (tt(t, e), ut(e), r & 512 && n !== null && Yn(n, n.return), e.flags & 32) {
        var i = e.stateNode;
        try {
          ti(i, "");
        } catch (k) {
          de(e, e.return, k);
        }
      }
      if (r & 4 && (i = e.stateNode, i != null)) {
        var o = e.memoizedProps, s = n !== null ? n.memoizedProps : o, l = e.type, a = e.updateQueue;
        if (e.updateQueue = null, a !== null) try {
          l === "input" && o.type === "radio" && o.name != null && nf(i, o), Sl(l, s);
          var c = Sl(l, o);
          for (s = 0; s < a.length; s += 2) {
            var f = a[s], p = a[s + 1];
            f === "style" ? af(i, p) : f === "dangerouslySetInnerHTML" ? sf(i, p) : f === "children" ? ti(i, p) : va(i, f, p, c);
          }
          switch (l) {
            case "input":
              yl(i, o);
              break;
            case "textarea":
              rf(i, o);
              break;
            case "select":
              var m = i._wrapperState.wasMultiple;
              i._wrapperState.wasMultiple = !!o.multiple;
              var g = o.value;
              g != null ? Jn(i, !!o.multiple, g, !1) : m !== !!o.multiple && (o.defaultValue != null ? Jn(
                i,
                !!o.multiple,
                o.defaultValue,
                !0
              ) : Jn(i, !!o.multiple, o.multiple ? [] : "", !1));
          }
          i[ui] = o;
        } catch (k) {
          de(e, e.return, k);
        }
      }
      break;
    case 6:
      if (tt(t, e), ut(e), r & 4) {
        if (e.stateNode === null) throw Error(A(162));
        i = e.stateNode, o = e.memoizedProps;
        try {
          i.nodeValue = o;
        } catch (k) {
          de(e, e.return, k);
        }
      }
      break;
    case 3:
      if (tt(t, e), ut(e), r & 4 && n !== null && n.memoizedState.isDehydrated) try {
        oi(t.containerInfo);
      } catch (k) {
        de(e, e.return, k);
      }
      break;
    case 4:
      tt(t, e), ut(e);
      break;
    case 13:
      tt(t, e), ut(e), i = e.child, i.flags & 8192 && (o = i.memoizedState !== null, i.stateNode.isHidden = o, !o || i.alternate !== null && i.alternate.memoizedState !== null || (Ga = he())), r & 4 && Su(e);
      break;
    case 22:
      if (f = n !== null && n.memoizedState !== null, e.mode & 1 ? (Ee = (c = Ee) || f, tt(t, e), Ee = c) : tt(t, e), ut(e), r & 8192) {
        if (c = e.memoizedState !== null, (e.stateNode.isHidden = c) && !f && e.mode & 1) for (U = e, f = e.child; f !== null; ) {
          for (p = U = f; U !== null; ) {
            switch (m = U, g = m.child, m.tag) {
              case 0:
              case 11:
              case 14:
              case 15:
                qr(4, m, m.return);
                break;
              case 1:
                Yn(m, m.return);
                var b = m.stateNode;
                if (typeof b.componentWillUnmount == "function") {
                  r = m, n = m.return;
                  try {
                    t = r, b.props = t.memoizedProps, b.state = t.memoizedState, b.componentWillUnmount();
                  } catch (k) {
                    de(r, n, k);
                  }
                }
                break;
              case 5:
                Yn(m, m.return);
                break;
              case 22:
                if (m.memoizedState !== null) {
                  Eu(p);
                  continue;
                }
            }
            g !== null ? (g.return = m, U = g) : Eu(p);
          }
          f = f.sibling;
        }
        e: for (f = null, p = e; ; ) {
          if (p.tag === 5) {
            if (f === null) {
              f = p;
              try {
                i = p.stateNode, c ? (o = i.style, typeof o.setProperty == "function" ? o.setProperty("display", "none", "important") : o.display = "none") : (l = p.stateNode, a = p.memoizedProps.style, s = a != null && a.hasOwnProperty("display") ? a.display : null, l.style.display = lf("display", s));
              } catch (k) {
                de(e, e.return, k);
              }
            }
          } else if (p.tag === 6) {
            if (f === null) try {
              p.stateNode.nodeValue = c ? "" : p.memoizedProps;
            } catch (k) {
              de(e, e.return, k);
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
      tt(t, e), ut(e), r & 4 && Su(e);
      break;
    case 21:
      break;
    default:
      tt(
        t,
        e
      ), ut(e);
  }
}
function ut(e) {
  var t = e.flags;
  if (t & 2) {
    try {
      e: {
        for (var n = e.return; n !== null; ) {
          if (Pp(n)) {
            var r = n;
            break e;
          }
          n = n.return;
        }
        throw Error(A(160));
      }
      switch (r.tag) {
        case 5:
          var i = r.stateNode;
          r.flags & 32 && (ti(i, ""), r.flags &= -33);
          var o = ku(e);
          Jl(e, o, i);
          break;
        case 3:
        case 4:
          var s = r.stateNode.containerInfo, l = ku(e);
          Zl(e, l, s);
          break;
        default:
          throw Error(A(161));
      }
    } catch (a) {
      de(e, e.return, a);
    }
    e.flags &= -3;
  }
  t & 4096 && (e.flags &= -4097);
}
function ov(e, t, n) {
  U = e, Ip(e);
}
function Ip(e, t, n) {
  for (var r = (e.mode & 1) !== 0; U !== null; ) {
    var i = U, o = i.child;
    if (i.tag === 22 && r) {
      var s = i.memoizedState !== null || Vi;
      if (!s) {
        var l = i.alternate, a = l !== null && l.memoizedState !== null || Ee;
        l = Vi;
        var c = Ee;
        if (Vi = s, (Ee = a) && !c) for (U = i; U !== null; ) s = U, a = s.child, s.tag === 22 && s.memoizedState !== null ? zu(i) : a !== null ? (a.return = s, U = a) : zu(i);
        for (; o !== null; ) U = o, Ip(o), o = o.sibling;
        U = i, Vi = l, Ee = c;
      }
      Cu(e);
    } else i.subtreeFlags & 8772 && o !== null ? (o.return = i, U = o) : Cu(e);
  }
}
function Cu(e) {
  for (; U !== null; ) {
    var t = U;
    if (t.flags & 8772) {
      var n = t.alternate;
      try {
        if (t.flags & 8772) switch (t.tag) {
          case 0:
          case 11:
          case 15:
            Ee || ss(5, t);
            break;
          case 1:
            var r = t.stateNode;
            if (t.flags & 4 && !Ee) if (n === null) r.componentDidMount();
            else {
              var i = t.elementType === t.type ? n.memoizedProps : nt(t.type, n.memoizedProps);
              r.componentDidUpdate(i, n.memoizedState, r.__reactInternalSnapshotBeforeUpdate);
            }
            var o = t.updateQueue;
            o !== null && au(t, o, r);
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
              au(t, s, n);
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
                  p !== null && oi(p);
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
            throw Error(A(163));
        }
        Ee || t.flags & 512 && Xl(t);
      } catch (m) {
        de(t, t.return, m);
      }
    }
    if (t === e) {
      U = null;
      break;
    }
    if (n = t.sibling, n !== null) {
      n.return = t.return, U = n;
      break;
    }
    U = t.return;
  }
}
function Eu(e) {
  for (; U !== null; ) {
    var t = U;
    if (t === e) {
      U = null;
      break;
    }
    var n = t.sibling;
    if (n !== null) {
      n.return = t.return, U = n;
      break;
    }
    U = t.return;
  }
}
function zu(e) {
  for (; U !== null; ) {
    var t = U;
    try {
      switch (t.tag) {
        case 0:
        case 11:
        case 15:
          var n = t.return;
          try {
            ss(4, t);
          } catch (a) {
            de(t, n, a);
          }
          break;
        case 1:
          var r = t.stateNode;
          if (typeof r.componentDidMount == "function") {
            var i = t.return;
            try {
              r.componentDidMount();
            } catch (a) {
              de(t, i, a);
            }
          }
          var o = t.return;
          try {
            Xl(t);
          } catch (a) {
            de(t, o, a);
          }
          break;
        case 5:
          var s = t.return;
          try {
            Xl(t);
          } catch (a) {
            de(t, s, a);
          }
      }
    } catch (a) {
      de(t, t.return, a);
    }
    if (t === e) {
      U = null;
      break;
    }
    var l = t.sibling;
    if (l !== null) {
      l.return = t.return, U = l;
      break;
    }
    U = t.return;
  }
}
var sv = Math.ceil, Ao = Pt.ReactCurrentDispatcher, Ya = Pt.ReactCurrentOwner, Ze = Pt.ReactCurrentBatchConfig, G = 0, be = null, me = null, we = 0, Be = 0, qn = rn(0), ve = 0, gi = null, zn = 0, ls = 0, qa = 0, Gr = null, Pe = null, Ga = 0, pr = 1 / 0, St = null, Oo = !1, ea = null, qt = null, Ki = !1, Ht = null, Wo = 0, Xr = 0, ta = null, mo = -1, go = 0;
function Me() {
  return G & 6 ? he() : mo !== -1 ? mo : mo = he();
}
function Gt(e) {
  return e.mode & 1 ? G & 2 && we !== 0 ? we & -we : Hg.transition !== null ? (go === 0 && (go = xf()), go) : (e = Z, e !== 0 || (e = window.event, e = e === void 0 ? 16 : jf(e.type)), e) : 1;
}
function st(e, t, n, r) {
  if (50 < Xr) throw Xr = 0, ta = null, Error(A(185));
  wi(e, n, r), (!(G & 2) || e !== be) && (e === be && (!(G & 2) && (ls |= n), ve === 4 && Bt(e, we)), De(e, r), n === 1 && G === 0 && !(t.mode & 1) && (pr = he() + 500, rs && on()));
}
function De(e, t) {
  var n = e.callbackNode;
  Hm(e, t);
  var r = So(e, e === be ? we : 0);
  if (r === 0) n !== null && _c(n), e.callbackNode = null, e.callbackPriority = 0;
  else if (t = r & -r, e.callbackPriority !== t) {
    if (n != null && _c(n), t === 1) e.tag === 0 ? Fg(ju.bind(null, e)) : Kf(ju.bind(null, e)), Ag(function() {
      !(G & 6) && on();
    }), n = null;
    else {
      switch (wf(r)) {
        case 1:
          n = ka;
          break;
        case 4:
          n = yf;
          break;
        case 16:
          n = ko;
          break;
        case 536870912:
          n = bf;
          break;
        default:
          n = ko;
      }
      n = Up(n, Dp.bind(null, e));
    }
    e.callbackPriority = t, e.callbackNode = n;
  }
}
function Dp(e, t) {
  if (mo = -1, go = 0, G & 6) throw Error(A(327));
  var n = e.callbackNode;
  if (ir() && e.callbackNode !== n) return null;
  var r = So(e, e === be ? we : 0);
  if (r === 0) return null;
  if (r & 30 || r & e.expiredLanes || t) t = Bo(e, r);
  else {
    t = r;
    var i = G;
    G |= 2;
    var o = Op();
    (be !== e || we !== t) && (St = null, pr = he() + 500, xn(e, t));
    do
      try {
        cv();
        break;
      } catch (l) {
        Ap(e, l);
      }
    while (!0);
    _a(), Ao.current = o, G = i, me !== null ? t = 0 : (be = null, we = 0, t = ve);
  }
  if (t !== 0) {
    if (t === 2 && (i = Nl(e), i !== 0 && (r = i, t = na(e, i))), t === 1) throw n = gi, xn(e, 0), Bt(e, r), De(e, he()), n;
    if (t === 6) Bt(e, r);
    else {
      if (i = e.current.alternate, !(r & 30) && !lv(i) && (t = Bo(e, r), t === 2 && (o = Nl(e), o !== 0 && (r = o, t = na(e, o))), t === 1)) throw n = gi, xn(e, 0), Bt(e, r), De(e, he()), n;
      switch (e.finishedWork = i, e.finishedLanes = r, t) {
        case 0:
        case 1:
          throw Error(A(345));
        case 2:
          mn(e, Pe, St);
          break;
        case 3:
          if (Bt(e, r), (r & 130023424) === r && (t = Ga + 500 - he(), 10 < t)) {
            if (So(e, 0) !== 0) break;
            if (i = e.suspendedLanes, (i & r) !== r) {
              Me(), e.pingedLanes |= e.suspendedLanes & i;
              break;
            }
            e.timeoutHandle = Il(mn.bind(null, e, Pe, St), t);
            break;
          }
          mn(e, Pe, St);
          break;
        case 4:
          if (Bt(e, r), (r & 4194240) === r) break;
          for (t = e.eventTimes, i = -1; 0 < r; ) {
            var s = 31 - ot(r);
            o = 1 << s, s = t[s], s > i && (i = s), r &= ~o;
          }
          if (r = i, r = he() - r, r = (120 > r ? 120 : 480 > r ? 480 : 1080 > r ? 1080 : 1920 > r ? 1920 : 3e3 > r ? 3e3 : 4320 > r ? 4320 : 1960 * sv(r / 1960)) - r, 10 < r) {
            e.timeoutHandle = Il(mn.bind(null, e, Pe, St), r);
            break;
          }
          mn(e, Pe, St);
          break;
        case 5:
          mn(e, Pe, St);
          break;
        default:
          throw Error(A(329));
      }
    }
  }
  return De(e, he()), e.callbackNode === n ? Dp.bind(null, e) : null;
}
function na(e, t) {
  var n = Gr;
  return e.current.memoizedState.isDehydrated && (xn(e, t).flags |= 256), e = Bo(e, t), e !== 2 && (t = Pe, Pe = n, t !== null && ra(t)), e;
}
function ra(e) {
  Pe === null ? Pe = e : Pe.push.apply(Pe, e);
}
function lv(e) {
  for (var t = e; ; ) {
    if (t.flags & 16384) {
      var n = t.updateQueue;
      if (n !== null && (n = n.stores, n !== null)) for (var r = 0; r < n.length; r++) {
        var i = n[r], o = i.getSnapshot;
        i = i.value;
        try {
          if (!lt(o(), i)) return !1;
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
function Bt(e, t) {
  for (t &= ~qa, t &= ~ls, e.suspendedLanes |= t, e.pingedLanes &= ~t, e = e.expirationTimes; 0 < t; ) {
    var n = 31 - ot(t), r = 1 << n;
    e[n] = -1, t &= ~r;
  }
}
function ju(e) {
  if (G & 6) throw Error(A(327));
  ir();
  var t = So(e, 0);
  if (!(t & 1)) return De(e, he()), null;
  var n = Bo(e, t);
  if (e.tag !== 0 && n === 2) {
    var r = Nl(e);
    r !== 0 && (t = r, n = na(e, r));
  }
  if (n === 1) throw n = gi, xn(e, 0), Bt(e, t), De(e, he()), n;
  if (n === 6) throw Error(A(345));
  return e.finishedWork = e.current.alternate, e.finishedLanes = t, mn(e, Pe, St), De(e, he()), null;
}
function Xa(e, t) {
  var n = G;
  G |= 1;
  try {
    return e(t);
  } finally {
    G = n, G === 0 && (pr = he() + 500, rs && on());
  }
}
function jn(e) {
  Ht !== null && Ht.tag === 0 && !(G & 6) && ir();
  var t = G;
  G |= 1;
  var n = Ze.transition, r = Z;
  try {
    if (Ze.transition = null, Z = 1, e) return e();
  } finally {
    Z = r, Ze.transition = n, G = t, !(G & 6) && on();
  }
}
function Za() {
  Be = qn.current, re(qn);
}
function xn(e, t) {
  e.finishedWork = null, e.finishedLanes = 0;
  var n = e.timeoutHandle;
  if (n !== -1 && (e.timeoutHandle = -1, Dg(n)), me !== null) for (n = me.return; n !== null; ) {
    var r = n;
    switch ($a(r), r.tag) {
      case 1:
        r = r.type.childContextTypes, r != null && No();
        break;
      case 3:
        dr(), re(_e), re(ze), Ba();
        break;
      case 5:
        Wa(r);
        break;
      case 4:
        dr();
        break;
      case 13:
        re(ae);
        break;
      case 19:
        re(ae);
        break;
      case 10:
        Ia(r.type._context);
        break;
      case 22:
      case 23:
        Za();
    }
    n = n.return;
  }
  if (be = e, me = e = Xt(e.current, null), we = Be = t, ve = 0, gi = null, qa = ls = zn = 0, Pe = Gr = null, yn !== null) {
    for (t = 0; t < yn.length; t++) if (n = yn[t], r = n.interleaved, r !== null) {
      n.interleaved = null;
      var i = r.next, o = n.pending;
      if (o !== null) {
        var s = o.next;
        o.next = i, r.next = s;
      }
      n.pending = r;
    }
    yn = null;
  }
  return e;
}
function Ap(e, t) {
  do {
    var n = me;
    try {
      if (_a(), fo.current = Do, Io) {
        for (var r = ce.memoizedState; r !== null; ) {
          var i = r.queue;
          i !== null && (i.pending = null), r = r.next;
        }
        Io = !1;
      }
      if (En = 0, ye = ge = ce = null, Yr = !1, pi = 0, Ya.current = null, n === null || n.return === null) {
        ve = 1, gi = t, me = null;
        break;
      }
      e: {
        var o = e, s = n.return, l = n, a = t;
        if (t = we, l.flags |= 32768, a !== null && typeof a == "object" && typeof a.then == "function") {
          var c = a, f = l, p = f.tag;
          if (!(f.mode & 1) && (p === 0 || p === 11 || p === 15)) {
            var m = f.alternate;
            m ? (f.updateQueue = m.updateQueue, f.memoizedState = m.memoizedState, f.lanes = m.lanes) : (f.updateQueue = null, f.memoizedState = null);
          }
          var g = hu(s);
          if (g !== null) {
            g.flags &= -257, mu(g, s, l, o, t), g.mode & 1 && pu(o, c, t), t = g, a = c;
            var b = t.updateQueue;
            if (b === null) {
              var k = /* @__PURE__ */ new Set();
              k.add(a), t.updateQueue = k;
            } else b.add(a);
            break e;
          } else {
            if (!(t & 1)) {
              pu(o, c, t), Ja();
              break e;
            }
            a = Error(A(426));
          }
        } else if (se && l.mode & 1) {
          var C = hu(s);
          if (C !== null) {
            !(C.flags & 65536) && (C.flags |= 256), mu(C, s, l, o, t), Pa(fr(a, l));
            break e;
          }
        }
        o = a = fr(a, l), ve !== 4 && (ve = 2), Gr === null ? Gr = [o] : Gr.push(o), o = s;
        do {
          switch (o.tag) {
            case 3:
              o.flags |= 65536, t &= -t, o.lanes |= t;
              var d = wp(o, a, t);
              lu(o, d);
              break e;
            case 1:
              l = a;
              var h = o.type, v = o.stateNode;
              if (!(o.flags & 128) && (typeof h.getDerivedStateFromError == "function" || v !== null && typeof v.componentDidCatch == "function" && (qt === null || !qt.has(v)))) {
                o.flags |= 65536, t &= -t, o.lanes |= t;
                var z = kp(o, l, t);
                lu(o, z);
                break e;
              }
          }
          o = o.return;
        } while (o !== null);
      }
      Bp(n);
    } catch (j) {
      t = j, me === n && n !== null && (me = n = n.return);
      continue;
    }
    break;
  } while (!0);
}
function Op() {
  var e = Ao.current;
  return Ao.current = Do, e === null ? Do : e;
}
function Ja() {
  (ve === 0 || ve === 3 || ve === 2) && (ve = 4), be === null || !(zn & 268435455) && !(ls & 268435455) || Bt(be, we);
}
function Bo(e, t) {
  var n = G;
  G |= 2;
  var r = Op();
  (be !== e || we !== t) && (St = null, xn(e, t));
  do
    try {
      av();
      break;
    } catch (i) {
      Ap(e, i);
    }
  while (!0);
  if (_a(), G = n, Ao.current = r, me !== null) throw Error(A(261));
  return be = null, we = 0, ve;
}
function av() {
  for (; me !== null; ) Wp(me);
}
function cv() {
  for (; me !== null && !Rm(); ) Wp(me);
}
function Wp(e) {
  var t = Hp(e.alternate, e, Be);
  e.memoizedProps = e.pendingProps, t === null ? Bp(e) : me = t, Ya.current = null;
}
function Bp(e) {
  var t = e;
  do {
    var n = t.alternate;
    if (e = t.return, t.flags & 32768) {
      if (n = nv(n, t), n !== null) {
        n.flags &= 32767, me = n;
        return;
      }
      if (e !== null) e.flags |= 32768, e.subtreeFlags = 0, e.deletions = null;
      else {
        ve = 6, me = null;
        return;
      }
    } else if (n = tv(n, t, Be), n !== null) {
      me = n;
      return;
    }
    if (t = t.sibling, t !== null) {
      me = t;
      return;
    }
    me = t = e;
  } while (t !== null);
  ve === 0 && (ve = 5);
}
function mn(e, t, n) {
  var r = Z, i = Ze.transition;
  try {
    Ze.transition = null, Z = 1, uv(e, t, n, r);
  } finally {
    Ze.transition = i, Z = r;
  }
  return null;
}
function uv(e, t, n, r) {
  do
    ir();
  while (Ht !== null);
  if (G & 6) throw Error(A(327));
  n = e.finishedWork;
  var i = e.finishedLanes;
  if (n === null) return null;
  if (e.finishedWork = null, e.finishedLanes = 0, n === e.current) throw Error(A(177));
  e.callbackNode = null, e.callbackPriority = 0;
  var o = n.lanes | n.childLanes;
  if (Um(e, o), e === be && (me = be = null, we = 0), !(n.subtreeFlags & 2064) && !(n.flags & 2064) || Ki || (Ki = !0, Up(ko, function() {
    return ir(), null;
  })), o = (n.flags & 15990) !== 0, n.subtreeFlags & 15990 || o) {
    o = Ze.transition, Ze.transition = null;
    var s = Z;
    Z = 1;
    var l = G;
    G |= 4, Ya.current = null, iv(e, n), _p(n, e), Lg(Rl), Co = !!Pl, Rl = Pl = null, e.current = n, ov(n), _m(), G = l, Z = s, Ze.transition = o;
  } else e.current = n;
  if (Ki && (Ki = !1, Ht = e, Wo = i), o = e.pendingLanes, o === 0 && (qt = null), Am(n.stateNode), De(e, he()), t !== null) for (r = e.onRecoverableError, n = 0; n < t.length; n++) i = t[n], r(i.value, { componentStack: i.stack, digest: i.digest });
  if (Oo) throw Oo = !1, e = ea, ea = null, e;
  return Wo & 1 && e.tag !== 0 && ir(), o = e.pendingLanes, o & 1 ? e === ta ? Xr++ : (Xr = 0, ta = e) : Xr = 0, on(), null;
}
function ir() {
  if (Ht !== null) {
    var e = wf(Wo), t = Ze.transition, n = Z;
    try {
      if (Ze.transition = null, Z = 16 > e ? 16 : e, Ht === null) var r = !1;
      else {
        if (e = Ht, Ht = null, Wo = 0, G & 6) throw Error(A(331));
        var i = G;
        for (G |= 4, U = e.current; U !== null; ) {
          var o = U, s = o.child;
          if (U.flags & 16) {
            var l = o.deletions;
            if (l !== null) {
              for (var a = 0; a < l.length; a++) {
                var c = l[a];
                for (U = c; U !== null; ) {
                  var f = U;
                  switch (f.tag) {
                    case 0:
                    case 11:
                    case 15:
                      qr(8, f, o);
                  }
                  var p = f.child;
                  if (p !== null) p.return = f, U = p;
                  else for (; U !== null; ) {
                    f = U;
                    var m = f.sibling, g = f.return;
                    if ($p(f), f === c) {
                      U = null;
                      break;
                    }
                    if (m !== null) {
                      m.return = g, U = m;
                      break;
                    }
                    U = g;
                  }
                }
              }
              var b = o.alternate;
              if (b !== null) {
                var k = b.child;
                if (k !== null) {
                  b.child = null;
                  do {
                    var C = k.sibling;
                    k.sibling = null, k = C;
                  } while (k !== null);
                }
              }
              U = o;
            }
          }
          if (o.subtreeFlags & 2064 && s !== null) s.return = o, U = s;
          else e: for (; U !== null; ) {
            if (o = U, o.flags & 2048) switch (o.tag) {
              case 0:
              case 11:
              case 15:
                qr(9, o, o.return);
            }
            var d = o.sibling;
            if (d !== null) {
              d.return = o.return, U = d;
              break e;
            }
            U = o.return;
          }
        }
        var h = e.current;
        for (U = h; U !== null; ) {
          s = U;
          var v = s.child;
          if (s.subtreeFlags & 2064 && v !== null) v.return = s, U = v;
          else e: for (s = h; U !== null; ) {
            if (l = U, l.flags & 2048) try {
              switch (l.tag) {
                case 0:
                case 11:
                case 15:
                  ss(9, l);
              }
            } catch (j) {
              de(l, l.return, j);
            }
            if (l === s) {
              U = null;
              break e;
            }
            var z = l.sibling;
            if (z !== null) {
              z.return = l.return, U = z;
              break e;
            }
            U = l.return;
          }
        }
        if (G = i, on(), mt && typeof mt.onPostCommitFiberRoot == "function") try {
          mt.onPostCommitFiberRoot(Zo, e);
        } catch {
        }
        r = !0;
      }
      return r;
    } finally {
      Z = n, Ze.transition = t;
    }
  }
  return !1;
}
function Nu(e, t, n) {
  t = fr(n, t), t = wp(e, t, 1), e = Yt(e, t, 1), t = Me(), e !== null && (wi(e, 1, t), De(e, t));
}
function de(e, t, n) {
  if (e.tag === 3) Nu(e, e, n);
  else for (; t !== null; ) {
    if (t.tag === 3) {
      Nu(t, e, n);
      break;
    } else if (t.tag === 1) {
      var r = t.stateNode;
      if (typeof t.type.getDerivedStateFromError == "function" || typeof r.componentDidCatch == "function" && (qt === null || !qt.has(r))) {
        e = fr(n, e), e = kp(t, e, 1), t = Yt(t, e, 1), e = Me(), t !== null && (wi(t, 1, e), De(t, e));
        break;
      }
    }
    t = t.return;
  }
}
function dv(e, t, n) {
  var r = e.pingCache;
  r !== null && r.delete(t), t = Me(), e.pingedLanes |= e.suspendedLanes & n, be === e && (we & n) === n && (ve === 4 || ve === 3 && (we & 130023424) === we && 500 > he() - Ga ? xn(e, 0) : qa |= n), De(e, t);
}
function Fp(e, t) {
  t === 0 && (e.mode & 1 ? (t = Ii, Ii <<= 1, !(Ii & 130023424) && (Ii = 4194304)) : t = 1);
  var n = Me();
  e = Tt(e, t), e !== null && (wi(e, t, n), De(e, n));
}
function fv(e) {
  var t = e.memoizedState, n = 0;
  t !== null && (n = t.retryLane), Fp(e, n);
}
function pv(e, t) {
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
      throw Error(A(314));
  }
  r !== null && r.delete(t), Fp(e, n);
}
var Hp;
Hp = function(e, t, n) {
  if (e !== null) if (e.memoizedProps !== t.pendingProps || _e.current) Re = !0;
  else {
    if (!(e.lanes & n) && !(t.flags & 128)) return Re = !1, ev(e, t, n);
    Re = !!(e.flags & 131072);
  }
  else Re = !1, se && t.flags & 1048576 && Qf(t, To, t.index);
  switch (t.lanes = 0, t.tag) {
    case 2:
      var r = t.type;
      ho(e, t), e = t.pendingProps;
      var i = ar(t, ze.current);
      rr(t, n), i = Ha(null, t, r, e, i, n);
      var o = Ua();
      return t.flags |= 1, typeof i == "object" && i !== null && typeof i.render == "function" && i.$$typeof === void 0 ? (t.tag = 1, t.memoizedState = null, t.updateQueue = null, Ie(r) ? (o = !0, Mo(t)) : o = !1, t.memoizedState = i.state !== null && i.state !== void 0 ? i.state : null, Aa(t), i.updater = os, t.stateNode = i, i._reactInternals = t, Hl(t, r, e, n), t = Kl(null, t, r, !0, o, n)) : (t.tag = 0, se && o && Ta(t), Ne(null, t, i, n), t = t.child), t;
    case 16:
      r = t.elementType;
      e: {
        switch (ho(e, t), e = t.pendingProps, i = r._init, r = i(r._payload), t.type = r, i = t.tag = mv(r), e = nt(r, e), i) {
          case 0:
            t = Vl(null, t, r, e, n);
            break e;
          case 1:
            t = yu(null, t, r, e, n);
            break e;
          case 11:
            t = gu(null, t, r, e, n);
            break e;
          case 14:
            t = vu(null, t, r, nt(r.type, e), n);
            break e;
        }
        throw Error(A(
          306,
          r,
          ""
        ));
      }
      return t;
    case 0:
      return r = t.type, i = t.pendingProps, i = t.elementType === r ? i : nt(r, i), Vl(e, t, r, i, n);
    case 1:
      return r = t.type, i = t.pendingProps, i = t.elementType === r ? i : nt(r, i), yu(e, t, r, i, n);
    case 3:
      e: {
        if (zp(t), e === null) throw Error(A(387));
        r = t.pendingProps, o = t.memoizedState, i = o.element, Jf(e, t), Ro(t, r, null, n);
        var s = t.memoizedState;
        if (r = s.element, o.isDehydrated) if (o = { element: r, isDehydrated: !1, cache: s.cache, pendingSuspenseBoundaries: s.pendingSuspenseBoundaries, transitions: s.transitions }, t.updateQueue.baseState = o, t.memoizedState = o, t.flags & 256) {
          i = fr(Error(A(423)), t), t = bu(e, t, r, n, i);
          break e;
        } else if (r !== i) {
          i = fr(Error(A(424)), t), t = bu(e, t, r, n, i);
          break e;
        } else for (He = Qt(t.stateNode.containerInfo.firstChild), Ue = t, se = !0, it = null, n = Xf(t, null, r, n), t.child = n; n; ) n.flags = n.flags & -3 | 4096, n = n.sibling;
        else {
          if (cr(), r === i) {
            t = $t(e, t, n);
            break e;
          }
          Ne(e, t, r, n);
        }
        t = t.child;
      }
      return t;
    case 5:
      return ep(t), e === null && Wl(t), r = t.type, i = t.pendingProps, o = e !== null ? e.memoizedProps : null, s = i.children, _l(r, i) ? s = null : o !== null && _l(r, o) && (t.flags |= 32), Ep(e, t), Ne(e, t, s, n), t.child;
    case 6:
      return e === null && Wl(t), null;
    case 13:
      return jp(e, t, n);
    case 4:
      return Oa(t, t.stateNode.containerInfo), r = t.pendingProps, e === null ? t.child = ur(t, null, r, n) : Ne(e, t, r, n), t.child;
    case 11:
      return r = t.type, i = t.pendingProps, i = t.elementType === r ? i : nt(r, i), gu(e, t, r, i, n);
    case 7:
      return Ne(e, t, t.pendingProps, n), t.child;
    case 8:
      return Ne(e, t, t.pendingProps.children, n), t.child;
    case 12:
      return Ne(e, t, t.pendingProps.children, n), t.child;
    case 10:
      e: {
        if (r = t.type._context, i = t.pendingProps, o = t.memoizedProps, s = i.value, te($o, r._currentValue), r._currentValue = s, o !== null) if (lt(o.value, s)) {
          if (o.children === i.children && !_e.current) {
            t = $t(e, t, n);
            break e;
          }
        } else for (o = t.child, o !== null && (o.return = t); o !== null; ) {
          var l = o.dependencies;
          if (l !== null) {
            s = o.child;
            for (var a = l.firstContext; a !== null; ) {
              if (a.context === r) {
                if (o.tag === 1) {
                  a = Nt(-1, n & -n), a.tag = 2;
                  var c = o.updateQueue;
                  if (c !== null) {
                    c = c.shared;
                    var f = c.pending;
                    f === null ? a.next = a : (a.next = f.next, f.next = a), c.pending = a;
                  }
                }
                o.lanes |= n, a = o.alternate, a !== null && (a.lanes |= n), Bl(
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
            if (s = o.return, s === null) throw Error(A(341));
            s.lanes |= n, l = s.alternate, l !== null && (l.lanes |= n), Bl(s, n, t), s = o.sibling;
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
        Ne(e, t, i.children, n), t = t.child;
      }
      return t;
    case 9:
      return i = t.type, r = t.pendingProps.children, rr(t, n), i = Je(i), r = r(i), t.flags |= 1, Ne(e, t, r, n), t.child;
    case 14:
      return r = t.type, i = nt(r, t.pendingProps), i = nt(r.type, i), vu(e, t, r, i, n);
    case 15:
      return Sp(e, t, t.type, t.pendingProps, n);
    case 17:
      return r = t.type, i = t.pendingProps, i = t.elementType === r ? i : nt(r, i), ho(e, t), t.tag = 1, Ie(r) ? (e = !0, Mo(t)) : e = !1, rr(t, n), xp(t, r, i), Hl(t, r, i, n), Kl(null, t, r, !0, e, n);
    case 19:
      return Np(e, t, n);
    case 22:
      return Cp(e, t, n);
  }
  throw Error(A(156, t.tag));
};
function Up(e, t) {
  return vf(e, t);
}
function hv(e, t, n, r) {
  this.tag = e, this.key = n, this.sibling = this.child = this.return = this.stateNode = this.type = this.elementType = null, this.index = 0, this.ref = null, this.pendingProps = t, this.dependencies = this.memoizedState = this.updateQueue = this.memoizedProps = null, this.mode = r, this.subtreeFlags = this.flags = 0, this.deletions = null, this.childLanes = this.lanes = 0, this.alternate = null;
}
function Xe(e, t, n, r) {
  return new hv(e, t, n, r);
}
function ec(e) {
  return e = e.prototype, !(!e || !e.isReactComponent);
}
function mv(e) {
  if (typeof e == "function") return ec(e) ? 1 : 0;
  if (e != null) {
    if (e = e.$$typeof, e === ba) return 11;
    if (e === xa) return 14;
  }
  return 2;
}
function Xt(e, t) {
  var n = e.alternate;
  return n === null ? (n = Xe(e.tag, t, e.key, e.mode), n.elementType = e.elementType, n.type = e.type, n.stateNode = e.stateNode, n.alternate = e, e.alternate = n) : (n.pendingProps = t, n.type = e.type, n.flags = 0, n.subtreeFlags = 0, n.deletions = null), n.flags = e.flags & 14680064, n.childLanes = e.childLanes, n.lanes = e.lanes, n.child = e.child, n.memoizedProps = e.memoizedProps, n.memoizedState = e.memoizedState, n.updateQueue = e.updateQueue, t = e.dependencies, n.dependencies = t === null ? null : { lanes: t.lanes, firstContext: t.firstContext }, n.sibling = e.sibling, n.index = e.index, n.ref = e.ref, n;
}
function vo(e, t, n, r, i, o) {
  var s = 2;
  if (r = e, typeof e == "function") ec(e) && (s = 1);
  else if (typeof e == "string") s = 5;
  else e: switch (e) {
    case On:
      return wn(n.children, i, o, t);
    case ya:
      s = 8, i |= 8;
      break;
    case pl:
      return e = Xe(12, n, t, i | 2), e.elementType = pl, e.lanes = o, e;
    case hl:
      return e = Xe(13, n, t, i), e.elementType = hl, e.lanes = o, e;
    case ml:
      return e = Xe(19, n, t, i), e.elementType = ml, e.lanes = o, e;
    case Jd:
      return as(n, i, o, t);
    default:
      if (typeof e == "object" && e !== null) switch (e.$$typeof) {
        case Xd:
          s = 10;
          break e;
        case Zd:
          s = 9;
          break e;
        case ba:
          s = 11;
          break e;
        case xa:
          s = 14;
          break e;
        case At:
          s = 16, r = null;
          break e;
      }
      throw Error(A(130, e == null ? e : typeof e, ""));
  }
  return t = Xe(s, n, t, i), t.elementType = e, t.type = r, t.lanes = o, t;
}
function wn(e, t, n, r) {
  return e = Xe(7, e, r, t), e.lanes = n, e;
}
function as(e, t, n, r) {
  return e = Xe(22, e, r, t), e.elementType = Jd, e.lanes = n, e.stateNode = { isHidden: !1 }, e;
}
function Qs(e, t, n) {
  return e = Xe(6, e, null, t), e.lanes = n, e;
}
function Ys(e, t, n) {
  return t = Xe(4, e.children !== null ? e.children : [], e.key, t), t.lanes = n, t.stateNode = { containerInfo: e.containerInfo, pendingChildren: null, implementation: e.implementation }, t;
}
function gv(e, t, n, r, i) {
  this.tag = t, this.containerInfo = e, this.finishedWork = this.pingCache = this.current = this.pendingChildren = null, this.timeoutHandle = -1, this.callbackNode = this.pendingContext = this.context = null, this.callbackPriority = 0, this.eventTimes = Ns(0), this.expirationTimes = Ns(-1), this.entangledLanes = this.finishedLanes = this.mutableReadLanes = this.expiredLanes = this.pingedLanes = this.suspendedLanes = this.pendingLanes = 0, this.entanglements = Ns(0), this.identifierPrefix = r, this.onRecoverableError = i, this.mutableSourceEagerHydrationData = null;
}
function tc(e, t, n, r, i, o, s, l, a) {
  return e = new gv(e, t, n, l, a), t === 1 ? (t = 1, o === !0 && (t |= 8)) : t = 0, o = Xe(3, null, null, t), e.current = o, o.stateNode = e, o.memoizedState = { element: r, isDehydrated: n, cache: null, transitions: null, pendingSuspenseBoundaries: null }, Aa(o), e;
}
function vv(e, t, n) {
  var r = 3 < arguments.length && arguments[3] !== void 0 ? arguments[3] : null;
  return { $$typeof: An, key: r == null ? null : "" + r, children: e, containerInfo: t, implementation: n };
}
function Vp(e) {
  if (!e) return en;
  e = e._reactInternals;
  e: {
    if (Tn(e) !== e || e.tag !== 1) throw Error(A(170));
    var t = e;
    do {
      switch (t.tag) {
        case 3:
          t = t.stateNode.context;
          break e;
        case 1:
          if (Ie(t.type)) {
            t = t.stateNode.__reactInternalMemoizedMergedChildContext;
            break e;
          }
      }
      t = t.return;
    } while (t !== null);
    throw Error(A(171));
  }
  if (e.tag === 1) {
    var n = e.type;
    if (Ie(n)) return Vf(e, n, t);
  }
  return t;
}
function Kp(e, t, n, r, i, o, s, l, a) {
  return e = tc(n, r, !0, e, i, o, s, l, a), e.context = Vp(null), n = e.current, r = Me(), i = Gt(n), o = Nt(r, i), o.callback = t ?? null, Yt(n, o, i), e.current.lanes = i, wi(e, i, r), De(e, r), e;
}
function cs(e, t, n, r) {
  var i = t.current, o = Me(), s = Gt(i);
  return n = Vp(n), t.context === null ? t.context = n : t.pendingContext = n, t = Nt(o, s), t.payload = { element: e }, r = r === void 0 ? null : r, r !== null && (t.callback = r), e = Yt(i, t, s), e !== null && (st(e, i, s, o), uo(e, i, s)), s;
}
function Fo(e) {
  if (e = e.current, !e.child) return null;
  switch (e.child.tag) {
    case 5:
      return e.child.stateNode;
    default:
      return e.child.stateNode;
  }
}
function Mu(e, t) {
  if (e = e.memoizedState, e !== null && e.dehydrated !== null) {
    var n = e.retryLane;
    e.retryLane = n !== 0 && n < t ? n : t;
  }
}
function nc(e, t) {
  Mu(e, t), (e = e.alternate) && Mu(e, t);
}
function yv() {
  return null;
}
var Qp = typeof reportError == "function" ? reportError : function(e) {
  console.error(e);
};
function rc(e) {
  this._internalRoot = e;
}
us.prototype.render = rc.prototype.render = function(e) {
  var t = this._internalRoot;
  if (t === null) throw Error(A(409));
  cs(e, t, null, null);
};
us.prototype.unmount = rc.prototype.unmount = function() {
  var e = this._internalRoot;
  if (e !== null) {
    this._internalRoot = null;
    var t = e.containerInfo;
    jn(function() {
      cs(null, e, null, null);
    }), t[Lt] = null;
  }
};
function us(e) {
  this._internalRoot = e;
}
us.prototype.unstable_scheduleHydration = function(e) {
  if (e) {
    var t = Cf();
    e = { blockedOn: null, target: e, priority: t };
    for (var n = 0; n < Wt.length && t !== 0 && t < Wt[n].priority; n++) ;
    Wt.splice(n, 0, e), n === 0 && zf(e);
  }
};
function ic(e) {
  return !(!e || e.nodeType !== 1 && e.nodeType !== 9 && e.nodeType !== 11);
}
function ds(e) {
  return !(!e || e.nodeType !== 1 && e.nodeType !== 9 && e.nodeType !== 11 && (e.nodeType !== 8 || e.nodeValue !== " react-mount-point-unstable "));
}
function Lu() {
}
function bv(e, t, n, r, i) {
  if (i) {
    if (typeof r == "function") {
      var o = r;
      r = function() {
        var c = Fo(s);
        o.call(c);
      };
    }
    var s = Kp(t, r, e, 0, null, !1, !1, "", Lu);
    return e._reactRootContainer = s, e[Lt] = s.current, ai(e.nodeType === 8 ? e.parentNode : e), jn(), s;
  }
  for (; i = e.lastChild; ) e.removeChild(i);
  if (typeof r == "function") {
    var l = r;
    r = function() {
      var c = Fo(a);
      l.call(c);
    };
  }
  var a = tc(e, 0, !1, null, null, !1, !1, "", Lu);
  return e._reactRootContainer = a, e[Lt] = a.current, ai(e.nodeType === 8 ? e.parentNode : e), jn(function() {
    cs(t, a, n, r);
  }), a;
}
function fs(e, t, n, r, i) {
  var o = n._reactRootContainer;
  if (o) {
    var s = o;
    if (typeof i == "function") {
      var l = i;
      i = function() {
        var a = Fo(s);
        l.call(a);
      };
    }
    cs(t, s, e, i);
  } else s = bv(n, t, e, i, r);
  return Fo(s);
}
kf = function(e) {
  switch (e.tag) {
    case 3:
      var t = e.stateNode;
      if (t.current.memoizedState.isDehydrated) {
        var n = Ar(t.pendingLanes);
        n !== 0 && (Sa(t, n | 1), De(t, he()), !(G & 6) && (pr = he() + 500, on()));
      }
      break;
    case 13:
      jn(function() {
        var r = Tt(e, 1);
        if (r !== null) {
          var i = Me();
          st(r, e, 1, i);
        }
      }), nc(e, 1);
  }
};
Ca = function(e) {
  if (e.tag === 13) {
    var t = Tt(e, 134217728);
    if (t !== null) {
      var n = Me();
      st(t, e, 134217728, n);
    }
    nc(e, 134217728);
  }
};
Sf = function(e) {
  if (e.tag === 13) {
    var t = Gt(e), n = Tt(e, t);
    if (n !== null) {
      var r = Me();
      st(n, e, t, r);
    }
    nc(e, t);
  }
};
Cf = function() {
  return Z;
};
Ef = function(e, t) {
  var n = Z;
  try {
    return Z = e, t();
  } finally {
    Z = n;
  }
};
El = function(e, t, n) {
  switch (t) {
    case "input":
      if (yl(e, n), t = n.name, n.type === "radio" && t != null) {
        for (n = e; n.parentNode; ) n = n.parentNode;
        for (n = n.querySelectorAll("input[name=" + JSON.stringify("" + t) + '][type="radio"]'), t = 0; t < n.length; t++) {
          var r = n[t];
          if (r !== e && r.form === e.form) {
            var i = ns(r);
            if (!i) throw Error(A(90));
            tf(r), yl(r, i);
          }
        }
      }
      break;
    case "textarea":
      rf(e, n);
      break;
    case "select":
      t = n.value, t != null && Jn(e, !!n.multiple, t, !1);
  }
};
df = Xa;
ff = jn;
var xv = { usingClientEntryPoint: !1, Events: [Si, Hn, ns, cf, uf, Xa] }, Nr = { findFiberByHostInstance: vn, bundleType: 0, version: "18.3.1", rendererPackageName: "react-dom" }, wv = { bundleType: Nr.bundleType, version: Nr.version, rendererPackageName: Nr.rendererPackageName, rendererConfig: Nr.rendererConfig, overrideHookState: null, overrideHookStateDeletePath: null, overrideHookStateRenamePath: null, overrideProps: null, overridePropsDeletePath: null, overridePropsRenamePath: null, setErrorHandler: null, setSuspenseHandler: null, scheduleUpdate: null, currentDispatcherRef: Pt.ReactCurrentDispatcher, findHostInstanceByFiber: function(e) {
  return e = mf(e), e === null ? null : e.stateNode;
}, findFiberByHostInstance: Nr.findFiberByHostInstance || yv, findHostInstancesForRefresh: null, scheduleRefresh: null, scheduleRoot: null, setRefreshHandler: null, getCurrentFiber: null, reconcilerVersion: "18.3.1-next-f1338f8080-20240426" };
if (typeof __REACT_DEVTOOLS_GLOBAL_HOOK__ < "u") {
  var Qi = __REACT_DEVTOOLS_GLOBAL_HOOK__;
  if (!Qi.isDisabled && Qi.supportsFiber) try {
    Zo = Qi.inject(wv), mt = Qi;
  } catch {
  }
}
Ke.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED = xv;
Ke.createPortal = function(e, t) {
  var n = 2 < arguments.length && arguments[2] !== void 0 ? arguments[2] : null;
  if (!ic(t)) throw Error(A(200));
  return vv(e, t, null, n);
};
Ke.createRoot = function(e, t) {
  if (!ic(e)) throw Error(A(299));
  var n = !1, r = "", i = Qp;
  return t != null && (t.unstable_strictMode === !0 && (n = !0), t.identifierPrefix !== void 0 && (r = t.identifierPrefix), t.onRecoverableError !== void 0 && (i = t.onRecoverableError)), t = tc(e, 1, !1, null, null, n, !1, r, i), e[Lt] = t.current, ai(e.nodeType === 8 ? e.parentNode : e), new rc(t);
};
Ke.findDOMNode = function(e) {
  if (e == null) return null;
  if (e.nodeType === 1) return e;
  var t = e._reactInternals;
  if (t === void 0)
    throw typeof e.render == "function" ? Error(A(188)) : (e = Object.keys(e).join(","), Error(A(268, e)));
  return e = mf(t), e = e === null ? null : e.stateNode, e;
};
Ke.flushSync = function(e) {
  return jn(e);
};
Ke.hydrate = function(e, t, n) {
  if (!ds(t)) throw Error(A(200));
  return fs(null, e, t, !0, n);
};
Ke.hydrateRoot = function(e, t, n) {
  if (!ic(e)) throw Error(A(405));
  var r = n != null && n.hydratedSources || null, i = !1, o = "", s = Qp;
  if (n != null && (n.unstable_strictMode === !0 && (i = !0), n.identifierPrefix !== void 0 && (o = n.identifierPrefix), n.onRecoverableError !== void 0 && (s = n.onRecoverableError)), t = Kp(t, null, e, 1, n ?? null, i, !1, o, s), e[Lt] = t.current, ai(e), r) for (e = 0; e < r.length; e++) n = r[e], i = n._getVersion, i = i(n._source), t.mutableSourceEagerHydrationData == null ? t.mutableSourceEagerHydrationData = [n, i] : t.mutableSourceEagerHydrationData.push(
    n,
    i
  );
  return new us(t);
};
Ke.render = function(e, t, n) {
  if (!ds(t)) throw Error(A(200));
  return fs(null, e, t, !1, n);
};
Ke.unmountComponentAtNode = function(e) {
  if (!ds(e)) throw Error(A(40));
  return e._reactRootContainer ? (jn(function() {
    fs(null, null, e, !1, function() {
      e._reactRootContainer = null, e[Lt] = null;
    });
  }), !0) : !1;
};
Ke.unstable_batchedUpdates = Xa;
Ke.unstable_renderSubtreeIntoContainer = function(e, t, n, r) {
  if (!ds(n)) throw Error(A(200));
  if (e == null || e._reactInternals === void 0) throw Error(A(38));
  return fs(e, t, n, !1, r);
};
Ke.version = "18.3.1-next-f1338f8080-20240426";
function Yp() {
  if (!(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__ > "u" || typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE != "function"))
    try {
      __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE(Yp);
    } catch (e) {
      console.error(e);
    }
}
Yp(), Qd.exports = Ke;
var qp = Qd.exports, Gp, Tu = qp;
Gp = Tu.createRoot, Tu.hydrateRoot;
const $u = /(^|\n)((?:public\s+|private\s+|isolated\s+|transactional\s+|remote\s+|resource\s+)*)function\s+([A-Za-z_][\w]*)\s*\(([^)]*)\)\s*(returns\s+[^=\{]+?)?\s*\{/g, Pu = /(^|\n)((?:public\s+|private\s+|isolated\s+|transactional\s+|remote\s+|resource\s+)*)function\s+([A-Za-z_][\w]*)\s*\(([^)]*)\)\s*(returns\s+[^=;]+?)?\s*=\s*@runtime:bindFunction\s*\{\s*name\s*:\s*"([^"]+)"\s*\}\s*external\s*;/g;
function kv(e, t) {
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
function Xp(e, t) {
  const n = [];
  Pu.lastIndex = 0;
  let r;
  for (; (r = Pu.exec(t)) !== null; ) {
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
  $u.lastIndex = 0;
  let i;
  for (; (i = $u.exec(t)) !== null; ) {
    const o = i.index + i[1].length;
    if (n.some((b) => b.span.start === o)) continue;
    const s = (i[2] ?? "").trim(), l = i[3], a = (i[4] ?? "").trim(), c = (i[5] ?? "").trim(), f = i.index + i[0].length - 1, p = kv(t, f);
    if (p < 0) continue;
    const m = t.slice(f + 1, p).trim(), g = [
      "function",
      l + "(" + a + ")",
      c || ""
    ].filter(Boolean).join(" ");
    n.push({
      name: l,
      signature: g,
      file: e,
      modifiers: s ? s.split(/\s+/) : [],
      body: m,
      span: { start: o, end: p + 1 },
      bodySpan: { start: f + 1, end: p }
    });
  }
  return n.sort((o, s) => o.span.start - s.span.start);
}
const Sv = [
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
function Zp(e) {
  const t = e.trimStart();
  if (t.startsWith("//")) return "comment";
  for (const n of Sv)
    if (n.re.test(t)) return n.kind;
  return /^\s*[A-Za-z_][\w<>\|\[\]\?\s\.]*\s+[A-Za-z_][\w]*\s*=/.test(t) || /^[A-Za-z_][\w]*\s*=/.test(t) ? "assign" : /^[\w\.\->]+\([\s\S]*\)\s*;?\s*$/.test(t) ? "call" : "other";
}
function vi(e) {
  const t = [];
  let n = 0, r = null, i = !1, o = 0;
  const s = (l) => {
    const a = e.slice(o, l).trim();
    if (!a) return;
    const c = a.replace(/\s+/g, " "), f = c.length > 160 ? c.slice(0, 157) + "…" : c;
    t.push({ kind: Zp(a), text: f });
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
const Cv = {
  display: "grid",
  gridTemplateColumns: "90px 1fr",
  gap: 10,
  alignItems: "baseline",
  padding: "4px 0",
  fontFamily: "var(--bviz-mono)",
  fontSize: 12,
  lineHeight: 1.55,
  color: "var(--bviz-ink)"
}, Ev = {
  fontSize: 11,
  color: "var(--bviz-ink-muted)",
  textAlign: "right",
  paddingRight: 4
}, zv = (e) => {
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
}, jv = (e) => ({
  whiteSpace: "pre-wrap",
  wordBreak: "break-word",
  color: e === "comment" ? "var(--bviz-ink-muted)" : "var(--bviz-ink)",
  fontStyle: e === "comment" ? "italic" : "normal"
});
function Nv({ body: e, compact: t }) {
  const n = x.useMemo(() => vi(e), [e]);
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
        const o = zv(r.kind);
        return /* @__PURE__ */ u.jsxs("li", { style: Cv, children: [
          /* @__PURE__ */ u.jsx("span", { style: Ev, children: String(i + 1).padStart(2, "0") }),
          /* @__PURE__ */ u.jsxs("span", { children: [
            /* @__PURE__ */ u.jsx("span", { style: o, children: Mv(r.kind) }),
            " ",
            /* @__PURE__ */ u.jsx("span", { style: jv(r.kind), children: r.text })
          ] })
        ] }, i);
      })
    }
  );
}
function Mv(e) {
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
}, tn = {
  fontFamily: "var(--bviz-mono)",
  fontWeight: 600,
  color: "var(--bviz-accent)",
  fontSize: 12,
  padding: "2px 6px",
  background: "var(--bviz-accent-bg)",
  borderRadius: 4
}, Nn = {
  fontFamily: "var(--bviz-mono)",
  color: "var(--bviz-ink-muted)",
  fontSize: 12
}, Mn = (e) => ({
  fontFamily: "var(--bviz-mono)",
  fontSize: 12,
  padding: "4px 8px",
  border: "1px solid var(--bviz-border)",
  borderRadius: 6,
  background: "var(--bviz-surface)",
  color: "var(--bviz-ink)",
  minWidth: 80,
  ...e
}), ia = {
  fontSize: 10,
  textTransform: "uppercase",
  letterSpacing: 0.5,
  color: "var(--bviz-ink-muted)",
  fontFamily: "var(--bviz-mono)",
  marginRight: 4
}, Ho = {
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
}, Lv = {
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
}, Ru = {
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
function Uo(e) {
  e && (e.style.height = "auto", e.style.height = e.scrollHeight + "px");
}
function yr(e) {
  return e.replace(/;\s*$/, "").trimEnd();
}
function Tv(e) {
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
function Jp(e) {
  const t = e.trim().match(/^([\s\S]*?)\s+([A-Za-z_]\w*)$/);
  return t ? { type: t[1].trim(), name: t[2] } : { type: "", name: e.trim() };
}
function oc(e, t) {
  const n = e.trim(), r = n.match(t);
  if (!r) return null;
  const i = n.slice(r[0].length), o = i.indexOf("{");
  if (o < 0)
    return { header: i.trim(), body: "", tail: "" };
  const s = i.slice(0, o).trim();
  let l = 1, a = null, c = !1, f = -1;
  for (let g = o + 1; g < i.length; g++) {
    const b = i[g];
    if (c) {
      c = !1;
      continue;
    }
    if (b === "\\") {
      c = !0;
      continue;
    }
    if (a) {
      b === a && (a = null);
      continue;
    }
    if (b === '"' || b === "'") {
      a = b;
      continue;
    }
    if (b === "{") l++;
    else if (b === "}" && (l--, l === 0)) {
      f = g;
      break;
    }
  }
  if (f < 0) return null;
  const p = i.slice(o + 1, f), m = i.slice(f + 1).trim();
  return { header: s, body: $v(p), tail: m };
}
function eh(e) {
  const t = e.trim();
  return t.startsWith("(") && t.endsWith(")") ? t.slice(1, -1).trim() : t;
}
function $v(e) {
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
function Pv(e) {
  return e.split(`
`).map((t) => t.length ? "    " + t : t).join(`
`);
}
function or(e, t, n, r) {
  const i = e === "foreach" ? `foreach ${t}` : `${e} (${t})`, o = n.trim().length === 0 ? "" : `
` + Pv(n) + `
`, s = r.trim() ? " " + r.trim() : "";
  return `${i} {${o}}${s}`;
}
function hr({ text: e, onChange: t }) {
  const n = x.useRef(null);
  return x.useEffect(() => {
    Uo(n.current);
  }, [e]), /* @__PURE__ */ u.jsx(
    "textarea",
    {
      ref: n,
      style: Lv,
      value: e,
      onChange: (r) => {
        t(r.target.value), Uo(r.currentTarget);
      },
      placeholder: "// new statement",
      spellCheck: !1,
      rows: 1
    }
  );
}
function sn({
  value: e,
  onChange: t,
  placeholder: n,
  expectedType: r,
  multiline: i,
  ariaLabel: o
}) {
  const s = x.useRef(null);
  return x.useEffect(() => {
    i && Uo(s.current);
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
            style: { ...Mn({ flex: 1 }), resize: "vertical", minHeight: 32 },
            value: e,
            onChange: (l) => {
              t(l.target.value), Uo(l.currentTarget);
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
            style: Mn({ flex: 1 }),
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
function Rv({ text: e, onChange: t }) {
  const n = x.useMemo(() => {
    const i = Tv(yr(e));
    if (!i) return null;
    const { type: o, name: s } = Jp(i.lhs);
    return { type: o, name: s, expr: i.rhs };
  }, [e]);
  if (!n) return /* @__PURE__ */ u.jsx(hr, { text: e, onChange: t });
  const r = (i) => {
    const o = i.type ? `${i.type} ${i.name}` : i.name;
    t(`${o} = ${i.expr}`);
  };
  return /* @__PURE__ */ u.jsxs("div", { style: vt, children: [
    /* @__PURE__ */ u.jsx("span", { style: ia, children: "type" }),
    /* @__PURE__ */ u.jsx(
      "input",
      {
        type: "text",
        style: Mn({ width: 90 }),
        value: n.type,
        onChange: (i) => r({ ...n, type: i.target.value.trimStart() }),
        placeholder: "(infer)",
        "aria-label": "declared type",
        spellCheck: !1
      }
    ),
    /* @__PURE__ */ u.jsx("span", { style: ia, children: "name" }),
    /* @__PURE__ */ u.jsx(
      "input",
      {
        type: "text",
        style: Mn({ width: 110 }),
        value: n.name,
        onChange: (i) => r({ ...n, name: i.target.value }),
        placeholder: "name",
        "aria-label": "variable name",
        spellCheck: !1
      }
    ),
    /* @__PURE__ */ u.jsx("span", { style: Nn, children: "=" }),
    /* @__PURE__ */ u.jsx(
      sn,
      {
        value: n.expr,
        onChange: (i) => r({ ...n, expr: i }),
        placeholder: "expression"
      }
    )
  ] });
}
function _v({ text: e, onChange: t }) {
  const n = x.useMemo(() => yr(e).trim().replace(/^return\b\s*/, ""), [e]);
  return /* @__PURE__ */ u.jsxs("div", { style: vt, children: [
    /* @__PURE__ */ u.jsx("span", { style: tn, children: "return" }),
    /* @__PURE__ */ u.jsx(
      sn,
      {
        value: n,
        onChange: (r) => t(r ? `return ${r}` : "return"),
        placeholder: "(no value)"
      }
    )
  ] });
}
function Iv({ text: e, onChange: t }) {
  const n = x.useMemo(() => yr(e).trim(), [e]);
  return /* @__PURE__ */ u.jsxs("div", { style: vt, children: [
    /* @__PURE__ */ u.jsx("span", { style: ia, children: "call" }),
    /* @__PURE__ */ u.jsx(
      sn,
      {
        value: n,
        onChange: (r) => t(r),
        placeholder: "callee(args)"
      }
    )
  ] });
}
function Dv({ text: e, onChange: t }) {
  const n = x.useMemo(
    () => yr(e).replace(/^fail\b\s*/, "").trim(),
    [e]
  );
  return /* @__PURE__ */ u.jsxs("div", { style: vt, children: [
    /* @__PURE__ */ u.jsx("span", { style: tn, children: "fail" }),
    /* @__PURE__ */ u.jsx(
      sn,
      {
        value: n,
        onChange: (r) => t(`fail ${r}`),
        placeholder: "error(...)"
      }
    )
  ] });
}
function Av({ text: e, onChange: t }) {
  const n = x.useMemo(
    () => yr(e).replace(/^panic\b\s*/, "").trim(),
    [e]
  );
  return /* @__PURE__ */ u.jsxs("div", { style: vt, children: [
    /* @__PURE__ */ u.jsx("span", { style: { ...tn, color: "var(--bviz-danger)", background: "#ffebee" }, children: "panic" }),
    /* @__PURE__ */ u.jsx(
      sn,
      {
        value: n,
        onChange: (r) => t(`panic ${r}`),
        placeholder: "error(...)"
      }
    )
  ] });
}
function Ov({ text: e }) {
  const t = yr(e).trim();
  return /* @__PURE__ */ u.jsxs("div", { style: vt, children: [
    /* @__PURE__ */ u.jsx("span", { style: tn, children: t || "—" }),
    /* @__PURE__ */ u.jsx("span", { style: { ...Nn, fontStyle: "italic" }, children: "no fields — use ▼/× to remove or reorder" })
  ] });
}
function Wv({ text: e, onChange: t }) {
  const n = x.useMemo(() => e.replace(/^\s*\/\/\s?/, ""), [e]);
  return /* @__PURE__ */ u.jsxs("div", { style: vt, children: [
    /* @__PURE__ */ u.jsx("span", { style: { ...Nn, color: "#388e3c" }, children: "//" }),
    /* @__PURE__ */ u.jsx(
      "input",
      {
        type: "text",
        style: Mn({ flex: 1, color: "#2e7d32" }),
        value: n,
        onChange: (r) => t("// " + r.target.value),
        placeholder: "comment",
        "aria-label": "comment text",
        spellCheck: !0
      }
    )
  ] });
}
function Bv({ text: e, onChange: t }) {
  const n = x.useMemo(() => oc(e, /^if\b/), [e]);
  if (!n) return /* @__PURE__ */ u.jsx(hr, { text: e, onChange: t });
  const r = eh(n.header);
  return /* @__PURE__ */ u.jsxs("div", { children: [
    /* @__PURE__ */ u.jsxs("div", { style: vt, children: [
      /* @__PURE__ */ u.jsx("span", { style: tn, children: "if" }),
      /* @__PURE__ */ u.jsx("span", { style: Nn, children: "(" }),
      /* @__PURE__ */ u.jsx(
        sn,
        {
          value: r,
          onChange: (i) => t(or("if", i, n.body, n.tail)),
          placeholder: "condition"
        }
      ),
      /* @__PURE__ */ u.jsx("span", { style: Nn, children: ")" })
    ] }),
    /* @__PURE__ */ u.jsx(
      "textarea",
      {
        style: Ho,
        value: n.body,
        onChange: (i) => t(or("if", r, i.target.value, n.tail)),
        placeholder: "// body",
        spellCheck: !1
      }
    ),
    n.tail && /* @__PURE__ */ u.jsx(
      "textarea",
      {
        style: { ...Ho, marginTop: 4 },
        value: n.tail,
        onChange: (i) => t(or("if", r, n.body, i.target.value)),
        "aria-label": "else / else-if branches",
        spellCheck: !1
      }
    )
  ] });
}
function Fv({ text: e, onChange: t }) {
  const n = x.useMemo(() => oc(e, /^while\b/), [e]);
  if (!n) return /* @__PURE__ */ u.jsx(hr, { text: e, onChange: t });
  const r = eh(n.header);
  return /* @__PURE__ */ u.jsxs("div", { children: [
    /* @__PURE__ */ u.jsxs("div", { style: vt, children: [
      /* @__PURE__ */ u.jsx("span", { style: tn, children: "while" }),
      /* @__PURE__ */ u.jsx("span", { style: Nn, children: "(" }),
      /* @__PURE__ */ u.jsx(
        sn,
        {
          value: r,
          onChange: (i) => t(or("while", i, n.body, n.tail)),
          placeholder: "condition"
        }
      ),
      /* @__PURE__ */ u.jsx("span", { style: Nn, children: ")" })
    ] }),
    /* @__PURE__ */ u.jsx(
      "textarea",
      {
        style: Ho,
        value: n.body,
        onChange: (i) => t(
          or("while", r, i.target.value, n.tail)
        ),
        placeholder: "// body",
        spellCheck: !1
      }
    )
  ] });
}
function Hv({ text: e, onChange: t }) {
  const n = x.useMemo(() => oc(e, /^foreach\b/), [e]);
  if (!n) return /* @__PURE__ */ u.jsx(hr, { text: e, onChange: t });
  const r = n.header, i = r.search(/\bin\b/);
  let o = r, s = "";
  i >= 0 && (o = r.slice(0, i).trim(), s = r.slice(i + 2).trim());
  const { type: l, name: a } = Jp(o), c = (f) => {
    const p = f.type ? `${f.type} ${f.name}` : f.name;
    t(
      or("foreach", `${p} in ${f.iter}`, f.body, f.tail)
    );
  };
  return /* @__PURE__ */ u.jsxs("div", { children: [
    /* @__PURE__ */ u.jsxs("div", { style: vt, children: [
      /* @__PURE__ */ u.jsx("span", { style: tn, children: "foreach" }),
      /* @__PURE__ */ u.jsx(
        "input",
        {
          type: "text",
          style: Mn({ width: 90 }),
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
          style: Mn({ width: 90 }),
          value: a,
          onChange: (f) => c({ type: l, name: f.target.value, iter: s, body: n.body, tail: n.tail }),
          placeholder: "var",
          "aria-label": "iteration variable name",
          spellCheck: !1
        }
      ),
      /* @__PURE__ */ u.jsx("span", { style: tn, children: "in" }),
      /* @__PURE__ */ u.jsx(
        sn,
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
        style: Ho,
        value: n.body,
        onChange: (f) => c({ type: l, name: a, iter: s, body: f.target.value, tail: n.tail }),
        placeholder: "// body",
        spellCheck: !1
      }
    )
  ] });
}
function dt(e, t) {
  return /* @__PURE__ */ u.jsxs("div", { children: [
    e,
    /* @__PURE__ */ u.jsx("div", { style: { display: "flex", justifyContent: "flex-end" }, children: t })
  ] });
}
function Uv({
  kind: e,
  text: t,
  onChange: n
}) {
  const [r, i] = x.useState(!1);
  if (r)
    return /* @__PURE__ */ u.jsxs("div", { children: [
      /* @__PURE__ */ u.jsx(hr, { text: t, onChange: n }),
      /* @__PURE__ */ u.jsx("button", { type: "button", onClick: () => i(!1), style: Ru, children: "⟲ structured" })
    ] });
  const o = /* @__PURE__ */ u.jsx(
    "button",
    {
      type: "button",
      onClick: () => i(!0),
      style: Ru,
      title: "Edit as raw text",
      children: "raw"
    }
  );
  switch (e) {
    case "assign":
      return dt(/* @__PURE__ */ u.jsx(Rv, { text: t, onChange: n }), o);
    case "return":
      return dt(/* @__PURE__ */ u.jsx(_v, { text: t, onChange: n }), o);
    case "call":
      return dt(/* @__PURE__ */ u.jsx(Iv, { text: t, onChange: n }), o);
    case "fail":
      return dt(/* @__PURE__ */ u.jsx(Dv, { text: t, onChange: n }), o);
    case "panic":
      return dt(/* @__PURE__ */ u.jsx(Av, { text: t, onChange: n }), o);
    case "break":
    case "continue":
      return dt(/* @__PURE__ */ u.jsx(Ov, { text: t, onChange: n }), o);
    case "comment":
      return dt(/* @__PURE__ */ u.jsx(Wv, { text: t, onChange: n }), o);
    case "if":
    case "else-if":
      return dt(/* @__PURE__ */ u.jsx(Bv, { text: t, onChange: n }), o);
    case "while":
      return dt(/* @__PURE__ */ u.jsx(Fv, { text: t, onChange: n }), o);
    case "foreach":
      return dt(/* @__PURE__ */ u.jsx(Hv, { text: t, onChange: n }), o);
    default:
      return /* @__PURE__ */ u.jsx(hr, { text: t, onChange: n });
  }
}
let Vv = 0;
const th = () => "stmt-" + ++Vv;
function _u(e) {
  return e.map((t) => ({ id: th(), text: t.text }));
}
function Kv(e) {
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
const Qv = {
  display: "grid",
  gridTemplateColumns: "32px 110px 1fr auto",
  gap: 8,
  alignItems: "flex-start",
  padding: "6px 0",
  borderBottom: "1px dashed var(--bviz-border)"
}, Yv = {
  fontSize: 11,
  color: "var(--bviz-ink-muted)",
  textAlign: "right",
  paddingTop: 6,
  fontFamily: "var(--bviz-mono)"
}, qv = (e) => {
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
}, Gv = {
  display: "flex",
  flexDirection: "column",
  gap: 4
}, Yi = {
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
}, Xv = {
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
function Zv(e) {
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
function Jv({ draft: e, onChange: t }) {
  const n = x.useCallback(
    (s, l) => {
      t(e.map((a) => a.id === s ? { ...a, text: l } : a));
    },
    [e, t]
  ), r = x.useCallback(
    (s) => {
      t(e.filter((l) => l.id !== s));
    },
    [e, t]
  ), i = x.useCallback(
    (s, l) => {
      const a = e.findIndex((m) => m.id === s);
      if (a < 0) return;
      const c = a + l;
      if (c < 0 || c >= e.length) return;
      const f = e.slice(), [p] = f.splice(a, 1);
      f.splice(c, 0, p), t(f);
    },
    [e, t]
  ), o = x.useCallback(
    (s) => {
      const l = { id: th(), text: "" };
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
      const a = Zp(s.text || "");
      return /* @__PURE__ */ u.jsxs("div", { style: Qv, children: [
        /* @__PURE__ */ u.jsx("span", { style: Yv, children: String(l + 1).padStart(2, "0") }),
        /* @__PURE__ */ u.jsx("span", { style: qv(a), "aria-label": `Statement kind ${a}`, children: Zv(a) }),
        /* @__PURE__ */ u.jsx("div", { children: /* @__PURE__ */ u.jsx(
          Uv,
          {
            kind: a,
            text: s.text,
            onChange: (c) => n(s.id, c)
          }
        ) }),
        /* @__PURE__ */ u.jsxs("div", { style: Gv, children: [
          /* @__PURE__ */ u.jsx(
            "button",
            {
              type: "button",
              style: Yi,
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
              style: Yi,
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
              style: { ...Yi, color: "var(--bviz-danger)" },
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
              style: Yi,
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
        style: Xv,
        onClick: () => o(null),
        children: "+ Add statement"
      }
    )
  ] });
}
let qi = null, oa = null;
function ey(e) {
  oa = e.endsWith("/") ? e : e + "/";
}
function ty() {
  if (oa) return oa;
  const e = document.querySelectorAll(
    'script[src*="assets/demos/bundle.js"]'
  );
  return e.length > 0 ? new URL("../nb-engine/", e[e.length - 1].src).href : new URL("assets/nb-engine/", document.baseURI).href;
}
function ny() {
  return qi || (qi = (async () => {
    try {
      const e = ty(), n = await new Function("u", "return import(u)")(e + "nb_engine_wasm.js");
      return await n.default(e + "nb_engine_wasm_bg.wasm"), n;
    } catch (e) {
      return console.warn("[nbEngine] failed to load the engine", e), null;
    }
  })(), qi);
}
async function nh() {
  const e = await ny();
  return e ? new e.WasmEngine() : null;
}
function Vo(e) {
  const t = JSON.parse(e);
  return t.error ? { error: t.error } : { result: t.result };
}
const ry = "demo/app";
class Gi extends Error {
  constructor(t) {
    super(`[${t.code}] ${t.message}`), this.payload = t;
  }
}
class iy {
  constructor() {
    this.engine = null, this.listeners = /* @__PURE__ */ new Set(), this.projectId = null, this.revision = null;
  }
  /** Resolves once the engine is loaded; false if the wasm failed to load
   *  (callers then fall back to the regex extractor). */
  async ready() {
    return this.engine ? !0 : (this.engine = await nh(), this.engine != null);
  }
  /** Subscribe to notifications drained by every request. */
  onNotification(t) {
    return this.listeners.add(t), () => this.listeners.delete(t);
  }
  /** Opens `files` (path → text) as the project, replacing the open one. */
  async openFiles(t, n = ry) {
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
      throw new Gi({ code: "NO_WASM", message: "the engine wasm failed to load" });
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
    if (r.error) throw new Gi(r.error);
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
      throw new Gi({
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
      throw new Gi({
        code: "STALE_REVISION",
        message: "projectOpen has not been called"
      });
    return this.projectId;
  }
}
let oy = null, Xi = null;
function sy() {
  return Xi || (Xi = (async () => {
    const e = new iy();
    if (!await e.ready()) return null;
    try {
      return await e.initialize(), await e.openFiles({}), oy = e, e;
    } catch (t) {
      return console.warn("[WasmKbClient] handshake failed", t), null;
    }
  })(), Xi);
}
async function ly(e, t) {
  const n = {};
  for (const s of t) n[s.path] = s.content;
  await e.openFiles(n);
  const r = await e.kbRender(), i = [];
  for (const s of r.nodes) {
    if (s.kind !== "function") continue;
    const l = n[s.span.file];
    if (l === void 0) continue;
    const a = ay(s, s.span.file, l);
    a && i.push(a);
  }
  const o = new Map(t.map((s, l) => [s.path, l]));
  return i.sort((s, l) => o.get(s.file) - o.get(l.file) || s.span.start - l.span.start);
}
function ay(e, t, n) {
  if (!e.name) return null;
  const r = e.span, i = r.start.offset, o = r.end.offset, s = n.slice(i, o), l = s.indexOf("{");
  if (l < 0) return null;
  const a = cy(s, l);
  if (a < 0) return null;
  const c = s.slice(l + 1, a).trim(), f = s.slice(0, l).trim(), p = f.replace(/^(public\s+|private\s+|isolated\s+|transactional\s+|remote\s+|resource\s+)+/, "").trim(), m = uy(f);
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
function cy(e, t) {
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
function uy(e) {
  const t = [];
  for (const n of ["public", "private", "isolated", "transactional", "remote", "resource"])
    new RegExp(`\\b${n}\\b`).test(e) && t.push(n);
  return t;
}
const Iu = {
  position: "relative",
  flex: 1,
  minHeight: 480,
  background: "linear-gradient(0deg, var(--bviz-surface-alt) 0%, var(--bviz-surface) 100%)",
  borderRadius: 8,
  border: "1px solid var(--bviz-border)",
  padding: 18,
  overflow: "auto"
}, dy = {
  marginBottom: 22
}, fy = {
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
}, py = {
  display: "flex",
  flexWrap: "wrap",
  gap: 12
}, hy = (e) => ({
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
}), my = {
  fontWeight: 700
}, qs = {
  fontSize: 11,
  color: "var(--bviz-ink-muted)"
}, gy = {
  flex: "1 0 100%",
  border: "1.5px solid var(--bviz-accent)",
  borderRadius: 12,
  background: "var(--bviz-surface)",
  padding: "14px 18px",
  marginTop: 4,
  boxShadow: "0 4px 14px rgba(0,0,0,0.08)"
}, vy = {
  display: "flex",
  alignItems: "center",
  gap: 10,
  marginBottom: 10,
  fontFamily: "var(--bviz-mono)",
  fontSize: 13
}, Du = {
  marginLeft: "auto",
  display: "flex",
  gap: 6
}, Mr = {
  padding: "4px 10px",
  fontSize: 12,
  borderRadius: 6,
  border: "1px solid var(--bviz-border)",
  background: "var(--bviz-surface)",
  color: "var(--bviz-ink)",
  cursor: "pointer",
  fontFamily: "inherit"
}, yy = {
  position: "absolute",
  inset: 0,
  background: "rgba(0, 0, 0, 0.45)",
  borderRadius: 8,
  zIndex: 1,
  animation: "mv2-fade 140ms"
}, by = {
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
}, xy = {
  padding: "12px 18px",
  borderBottom: "1px solid var(--bviz-border)",
  background: "var(--bviz-surface-alt)",
  display: "flex",
  alignItems: "center",
  gap: 12,
  fontFamily: "var(--bviz-mono)"
}, wy = {
  flex: 1,
  overflow: "auto",
  padding: "14px 18px"
}, ky = {
  padding: "8px 18px",
  borderTop: "1px solid var(--bviz-border)",
  background: "var(--bviz-surface-alt)",
  fontSize: 11,
  color: "var(--bviz-ink-muted)",
  fontStyle: "italic"
}, Au = (e) => `${e.file}::${e.name}`;
function Sy({ files: e, onPatchBody: t }) {
  const n = x.useMemo(() => {
    const j = [];
    for (const E of e)
      j.push(...Xp(E.path, E.content));
    return j;
  }, [e]), [r, i] = x.useState(null), [o, s] = x.useState("regex"), [l, a] = x.useState(null);
  x.useEffect(() => {
    let j = !1;
    return (async () => {
      try {
        const E = await sy();
        if (!E) {
          j || (i(null), s("regex"), a(
            "engine wasm failed to load"
          ));
          return;
        }
        const w = await ly(E, e);
        if (j) return;
        i(w), s("kb"), a(null);
      } catch (E) {
        if (j) return;
        i(null), s("regex"), a(
          E instanceof Error ? E.message : String(E)
        );
      }
    })(), () => {
      j = !0;
    };
  }, [e]);
  const c = r ?? n, [f, p] = x.useState(null), [m, g] = x.useState(null), [b, k] = x.useState([]), [C, d] = x.useState(!1), h = x.useMemo(
    () => c.find((j) => Au(j) === m) ?? null,
    [c, m]
  );
  x.useEffect(() => {
    h && (C || k(_u(vi(h.body))));
  }, [h, C]), x.useEffect(() => {
    if (!m) return;
    const j = (E) => {
      E.key === "Escape" && (C && !window.confirm("Discard your unsaved low-code edits?") || (g(null), d(!1)));
    };
    return window.addEventListener("keydown", j), () => window.removeEventListener("keydown", j);
  }, [m, C]);
  const v = x.useMemo(() => {
    const j = /* @__PURE__ */ new Map();
    for (const E of c) {
      const w = j.get(E.file) ?? [];
      w.push(E), j.set(E.file, w);
    }
    return j;
  }, [c]);
  if (c.length === 0)
    return /* @__PURE__ */ u.jsx("div", { style: Iu, children: /* @__PURE__ */ u.jsx(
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
  const z = (j, E) => {
    E ? (p(j), g(j)) : (p((w) => w === j ? null : j), g(null));
  };
  return /* @__PURE__ */ u.jsxs("div", { style: Iu, children: [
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
    [...v.entries()].map(([j, E]) => /* @__PURE__ */ u.jsxs("div", { style: dy, children: [
      /* @__PURE__ */ u.jsxs("div", { style: fy, children: [
        /* @__PURE__ */ u.jsxs("span", { children: [
          "📄 ",
          j
        ] }),
        /* @__PURE__ */ u.jsxs("span", { style: { fontWeight: 400 }, children: [
          "· ",
          E.length,
          " functions"
        ] })
      ] }),
      /* @__PURE__ */ u.jsx("div", { style: py, children: E.map((w) => {
        const N = Au(w), S = f === N;
        return /* @__PURE__ */ u.jsxs(
          "div",
          {
            style: { display: "flex", flexWrap: "wrap", flex: S ? "1 0 100%" : "0 0 auto", gap: 10 },
            children: [
              /* @__PURE__ */ u.jsxs(
                "button",
                {
                  type: "button",
                  style: hy(S),
                  onClick: () => z(N, !1),
                  onDoubleClick: () => z(N, !0),
                  title: w.signature,
                  "aria-expanded": S,
                  children: [
                    /* @__PURE__ */ u.jsxs("span", { style: my, children: [
                      w.modifiers.includes("public") && /* @__PURE__ */ u.jsx("span", { style: { color: "var(--bviz-accent)" }, children: "pub " }),
                      w.name,
                      "()"
                    ] }),
                    /* @__PURE__ */ u.jsx("span", { style: qs, children: w.signature.replace(/^function\s+/, "") })
                  ]
                }
              ),
              S && /* @__PURE__ */ u.jsxs("div", { style: gy, children: [
                /* @__PURE__ */ u.jsxs("header", { style: vy, children: [
                  /* @__PURE__ */ u.jsxs("span", { children: [
                    /* @__PURE__ */ u.jsx("span", { style: { color: "var(--bviz-ink-muted)" }, children: "function " }),
                    /* @__PURE__ */ u.jsx("strong", { children: w.name })
                  ] }),
                  /* @__PURE__ */ u.jsx("span", { style: qs, children: w.signature.replace(/^function\s+/, "").replace(w.name, "").trim() }),
                  /* @__PURE__ */ u.jsxs("div", { style: Du, children: [
                    /* @__PURE__ */ u.jsx(
                      "button",
                      {
                        type: "button",
                        style: Mr,
                        onClick: () => g(N),
                        title: "Open the in-canvas editor for this function",
                        children: "✎ Edit"
                      }
                    ),
                    /* @__PURE__ */ u.jsx(
                      "button",
                      {
                        type: "button",
                        style: Mr,
                        onClick: () => p(null),
                        children: "Collapse"
                      }
                    )
                  ] })
                ] }),
                /* @__PURE__ */ u.jsx(Nv, { body: w.body })
              ] })
            ]
          },
          N
        );
      }) })
    ] }, j)),
    h && /* @__PURE__ */ u.jsxs(u.Fragment, { children: [
      /* @__PURE__ */ u.jsx(
        "div",
        {
          style: yy,
          onClick: () => {
            C && !window.confirm("Discard your unsaved low-code edits?") || (g(null), d(!1));
          },
          "aria-hidden": !0
        }
      ),
      /* @__PURE__ */ u.jsxs("section", { style: by, role: "dialog", "aria-label": `Edit ${h.name}`, children: [
        /* @__PURE__ */ u.jsxs("header", { style: xy, children: [
          /* @__PURE__ */ u.jsxs("span", { children: [
            /* @__PURE__ */ u.jsx("span", { style: { color: "var(--bviz-ink-muted)" }, children: "editing " }),
            /* @__PURE__ */ u.jsx("strong", { children: h.name }),
            /* @__PURE__ */ u.jsxs("span", { style: qs, children: [
              " · ",
              h.file
            ] }),
            C && /* @__PURE__ */ u.jsx(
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
          /* @__PURE__ */ u.jsxs("div", { style: Du, children: [
            /* @__PURE__ */ u.jsx(
              "button",
              {
                type: "button",
                style: Mr,
                onClick: () => {
                  h && (k(_u(vi(h.body))), d(!1));
                },
                disabled: !C,
                title: "Discard unsaved low-code edits and reload from source",
                children: "Revert"
              }
            ),
            /* @__PURE__ */ u.jsx(
              "button",
              {
                type: "button",
                style: {
                  ...Mr,
                  background: C ? "var(--bviz-accent)" : "var(--bviz-surface)",
                  color: C ? "#fff" : "var(--bviz-ink-muted)",
                  borderColor: C ? "var(--bviz-accent)" : "var(--bviz-border)"
                },
                onClick: () => {
                  !h || !t || (t(h, Kv(b)), d(!1));
                },
                disabled: !C || !t,
                title: "Splice the rebuilt body back into the source",
                children: "✓ Save"
              }
            ),
            /* @__PURE__ */ u.jsx(
              "button",
              {
                type: "button",
                style: Mr,
                onClick: () => {
                  C && !window.confirm("Discard your unsaved low-code edits?") || (g(null), d(!1));
                },
                title: "Return to the canvas (Esc)",
                children: "← Back"
              }
            )
          ] })
        ] }),
        /* @__PURE__ */ u.jsxs("div", { style: wy, children: [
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
            Jv,
            {
              draft: b,
              onChange: (j) => {
                k(j), d(!0);
              }
            }
          )
        ] }),
        /* @__PURE__ */ u.jsx("div", { style: ky, children: t ? "Edit each statement, reorder with ▲▼, or use + to add a new line. Click Save to splice the rebuilt body back into the source. Block statements (if / while / etc.) are kept as raw text — structured form-field editing for each kind lands in M4." : "Read-only: the parent did not pass an onPatchBody callback." })
      ] })
    ] })
  ] });
}
const Cy = {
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
function Ey(e = "web") {
  return Cy[e].map((t) => ({ ...t }));
}
function zy(e, t, n, r = "web") {
  return {
    getNativeBindingCapabilities: () => Ey(r),
    createNativeBinding(i) {
      const o = jy(e(), i);
      return o.files && t(o.files), o;
    },
    openNativeBindingSource: n
  };
}
function jy(e, t) {
  const n = sh(t.functionName, "nativeFunction"), r = t.params.trim(), i = t.returnType.trim() || "int", o = ih(e), s = Ny(o, n), l = t.targetFile || Hy(e), a = My(t.language, n), c = t.language !== "ts" ? t.language : void 0, f = Ty(n, r, i, s, c);
  let p = _n(e, l, (m, g) => {
    const b = $y(m), k = g && b.trim().length > 0 ? b.endsWith(`
`) ? `
` : `

` : "";
    return b + k + f;
  });
  return t.language === "rust" ? (p = Gs(p, "rust"), p = oh(p, "rustbind/Cargo.toml", Py(o)), p = _n(p, a, (m, g) => Zi(m, Ry(s, r, i), g))) : t.language === "c" ? (p = Gs(p, "c"), p = _n(p, a, (m, g) => Zi(m, _y(s, r, i, !g), g))) : t.language === "js" ? (p = Gs(p, "js"), p = _n(p, a, (m, g) => Zi(m, Iy(n, s, r), g))) : p = _n(p, a, (m, g) => Zi(m, Ay(n, s, r, i), g)), { files: p, ballerinaFile: l, nativeSourcePath: a, symbol: s };
}
function Ny(e, t) {
  return `bal_${e.replace(/\./g, "_")}_${lh(t)}`;
}
function My(e, t) {
  const n = lh(t);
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
function Ou(e, t) {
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
function Ly(e, t, n) {
  if (n) {
    const r = e.find((i) => i.content.includes(n) && /^(rustbind|cbind|jsbind|tsbind)\//i.test(i.path));
    if (r) return r.path;
  }
  if (t === "rust" && e.some((r) => r.path === "rustbind/src/lib.rs")) return "rustbind/src/lib.rs";
  if (t === "c" && e.some((r) => r.path === "cbind/src/lib.c")) return "cbind/src/lib.c";
}
function Zi(e, t, n) {
  const r = n && e.trim().length > 0 ? e.endsWith(`
`) ? `
` : `

` : "";
  return e + r + t;
}
function Ty(e, t, n, r, i) {
  const o = n === "()" ? "" : ` returns ${n}`, s = i ? `, lang: "${i}"` : "";
  return `public function ${e}(${t})${o} = @runtime:bindFunction { name: "${r}"${s} } external;
`;
}
function $y(e) {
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
function Py(e) {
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
function Ry(e, t, n) {
  const r = rh(t, "rust").join(", "), i = Oy(n), o = Wy(n);
  return `#[no_mangle]
pub extern "C" fn ${e}(${r})${i} {
${o}}
`;
}
function _y(e, t, n, r) {
  const i = rh(t, "c").join(", ") || "void", o = By(n), s = Fy(n);
  return `${r ? `#include <stdint.h>

` : ""}${o} ${e}(${i}) {
${s}}
`;
}
function Iy(e, t, n) {
  const r = sc(n).join(", ");
  return `export function ${e}(${r}) {
  // Native binding symbol: ${t}
  return 0;
}
`;
}
function Dy(e) {
  const t = e.replace(/\./g, "-");
  return JSON.stringify({ name: `${t}-jsbind`, version: "0.1.0", type: "module", main: "dist/index.js", scripts: { build: 'node --input-type=module -e "" || npx esbuild src/index.js --bundle --outdir=dist --platform=node' } }, null, 2) + `
`;
}
function Ay(e, t, n, r) {
  const i = sc(n).map((o) => `${o}: unknown`).join(", ");
  return `export function ${e}(${i}): ${Wu(r)} {
  // Native binding symbol: ${t}
  return 0 as ${Wu(r)};
}
`;
}
function rh(e, t) {
  return sc(e).map((n) => `${t === "rust" ? `${n}: i64` : `int64_t ${n}`}`);
}
function sc(e) {
  return e.trim() ? e.split(",").map((t, n) => {
    const i = t.trim().replace(/=.*/, "").trim().split(/\s+/);
    return sh(i[i.length - 1] || `arg${n + 1}`, `arg${n + 1}`);
  }) : [];
}
function Oy(e) {
  return e === "()" ? "" : " -> i64";
}
function Wy(e) {
  return e === "()" ? `    // TODO: implement native logic.
` : `    // TODO: implement native logic.
    0
`;
}
function By(e) {
  return e === "()" ? "void" : "int64_t";
}
function Fy(e) {
  return e === "()" ? `    /* TODO: implement native logic. */
` : `    /* TODO: implement native logic. */
    return 0;
`;
}
function Wu(e) {
  return e === "()" ? "void" : e === "int" || e === "float" || e === "decimal" ? "number" : e === "boolean" ? "boolean" : e === "string" ? "string" : "unknown";
}
function ih(e) {
  var r, i;
  const t = (r = e.find((o) => /(^|\/)Ballerina\.toml$/i.test(o.path))) == null ? void 0 : r.content, n = (i = t == null ? void 0 : t.match(/^\s*name\s*=\s*"([^"]+)"/m)) == null ? void 0 : i[1];
  return Vy(n || "main");
}
function Hy(e) {
  var t;
  return e.some((n) => n.path === "functions.bal") ? "functions.bal" : e.some((n) => n.path === "main.bal") ? "main.bal" : ((t = e.find((n) => /\.bal$/i.test(n.path))) == null ? void 0 : t.path) || "main.bal";
}
function oh(e, t, n) {
  return e.some((r) => r.path === t) ? e : [...e, { path: t, content: n }];
}
function _n(e, t, n) {
  const r = e.findIndex((i) => i.path === t);
  return r < 0 ? [...e, { path: t, content: n("", !1) }] : e.map((i, o) => o === r ? { ...i, content: n(i.content, !0) } : i);
}
function Gs(e, t) {
  var i;
  const n = ((i = e.find((o) => /(^|\/)Ballerina\.toml$/i.test(o.path))) == null ? void 0 : i.path) || "Ballerina.toml";
  let r = _n(e, n, (o) => Uy(o, t));
  return t === "js" && (r = oh(r, "jsbind/package.json", Dy(ih(e)))), r;
}
function Uy(e, t) {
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
function sh(e, t) {
  return e.trim().replace(/[^A-Za-z0-9_]/g, "_").replace(/^[^A-Za-z_]+/, "") || t;
}
function Vy(e) {
  return e.trim().replace(/[^A-Za-z0-9_.]/g, "_").replace(/^\.+|\.+$/g, "") || "main";
}
function lh(e) {
  return e.replace(/([a-z0-9])([A-Z])/g, "$1_$2").replace(/[^A-Za-z0-9]+/g, "_").replace(/^_+|_+$/g, "").toLowerCase() || "native_function";
}
const Bu = /(^|\n)\s*((?:public\s+|isolated\s+|transactional\s+)*)service\s+(?:([A-Za-z_][\w]*)\s*\/)?\s*(\/(?:[\w\-./]*)?)\s*on\s+([^{]+)\{/g, Fu = /(^|\n)\s*(?:public\s+)?listener\s+([A-Za-z_][\w]*(?::[A-Za-z_][\w]*)?)\s+([A-Za-z_][\w]*)\s*=\s*([^;]+);/g, ah = /new\s+([A-Za-z_][\w]*(?::[A-Za-z_][\w]*)?)\s*\(([^)]*)\)/, Ky = /^#\s+(.+)$/m;
function ch(e) {
  const t = e.trim();
  return t ? t.split(",")[0].trim() : "";
}
function Qy(e) {
  const t = [];
  return /secureSocket|tls|ssl/i.test(e) && t.push("tls"), /auth/i.test(e) && t.push("auth"), /httpVersion/i.test(e) && t.push("http"), t;
}
function Yy(e, t) {
  return t ? `${e} ${t}` : e;
}
function qy(e, t) {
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
    const a = l.match(ah);
    if (a) {
      const c = a[1], f = a[2] ?? "";
      n.push({
        source: "inline",
        label: Yy(c, ch(f))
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
function sr(e, ...t) {
  return [e, ...t].join(":");
}
function Gy(e, t) {
  for (const n of t)
    if (n.span.file === e.file && n.span.start < e.bodySpan.start && e.bodySpan.start < n.span.end)
      return n;
}
function Xy(e, t, n, r) {
  Fu.lastIndex = 0;
  let i;
  for (; (i = Fu.exec(t)) !== null; ) {
    const o = i[2], s = i[3], a = i[4].trim().match(ah), c = a ? ch(a[2] ?? "") : "", f = a ? Qy(a[2] ?? "") : [], p = i.index + i[1].length, m = i.index + i[0].length, g = {
      id: sr("listener", e, s),
      kind: "listener",
      name: s,
      typeLabel: o,
      bind: c,
      configChips: f,
      span: { file: e, start: p, end: m }
    };
    n.push(g), r.set(s, g);
  }
}
function Zy(e, t, n, r, i) {
  Bu.lastIndex = 0;
  let o;
  for (; (o = Bu.exec(t)) !== null; ) {
    const s = (o[2] ?? "").trim().split(/\s+/).filter(Boolean), l = o[3] || void 0, a = o[4] || "/", c = o[5].trim(), f = o.index + o[1].length, p = o.index + o[0].length - 1;
    let m = 1, g = p + 1;
    for (; g < t.length && m > 0; g++) {
      const C = t[g];
      C === "{" ? m++ : C === "}" && m--;
    }
    const b = g, k = qy(c, n);
    for (let C = 0; C < k.length; C++) {
      const d = k[C];
      if (d.source !== "inline") continue;
      const h = {
        id: sr("listener", e, `anon-${f}-${C}`),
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
      id: sr("service", e, l ?? a ?? `svc-${f}`),
      kind: "service",
      basePath: a,
      declName: l,
      attached: k,
      qualifiers: s,
      methods: [],
      span: { file: e, start: f, end: b }
    });
  }
}
function Ji(e) {
  return /\.md$/i.test(e);
}
function Jy(e, t) {
  const n = t.match(Ky);
  return n ? n[1].trim() : e.replace(/^.*\//, "");
}
function eb(e) {
  const t = [], n = /* @__PURE__ */ new Map(), r = [], i = [], o = [], s = [];
  for (const m of e)
    Ji(m.path) || Xy(m.path, m.content, r, n);
  for (const m of e)
    Ji(m.path) || Zy(
      m.path,
      m.content,
      n,
      t,
      i
    );
  for (const m of e)
    if (!Ji(m.path))
      for (const g of Xp(m.path, m.content)) {
        const b = Gy(g, t), k = {
          id: sr("fn", g.file, g.name, String(g.span.start)),
          kind: "function",
          name: g.name,
          signature: g.signature,
          qualifiers: g.modifiers,
          ownerService: b == null ? void 0 : b.id,
          body: g.body,
          span: { file: g.file, start: g.span.start, end: g.span.end },
          bodySpan: g.bodySpan,
          external: g.external,
          nativeSymbol: g.nativeSymbol,
          nativeLanguage: g.external ? Ou(e, g.nativeSymbol) : void 0,
          nativeSourcePath: g.external ? Ly(e, Ou(e, g.nativeSymbol), g.nativeSymbol) : void 0
        };
        o.push(k), b && b.methods.push(k.id);
      }
  for (const m of e)
    Ji(m.path) && s.push({
      id: sr("doc", m.path),
      kind: "doc",
      path: m.path,
      title: Jy(m.path, m.content),
      markdown: m.content,
      renderMode: "card"
    });
  const l = [], a = [...r, ...i];
  for (const m of t)
    for (const g of m.attached) {
      const b = g.source === "inline" ? g.name : sr("listener", m.span.file, g.name ?? ""), k = a.find((C) => C.id === b);
      k && l.push({ kind: "listener-attach", from: k.id, to: m.id });
    }
  const c = /* @__PURE__ */ new Map();
  for (const m of o) c.set(m.name, m);
  const f = /\b([A-Za-z_][\w]*)\s*\(/g;
  for (const m of o) {
    const g = vi(m.body);
    f.lastIndex = 0;
    let b;
    const k = /* @__PURE__ */ new Set();
    for (; (b = f.exec(m.body)) !== null; ) {
      const C = b[1];
      if (C === m.name || k.has(C)) continue;
      const d = c.get(C);
      if (!d) continue;
      k.add(C);
      const h = new RegExp(`\\b${C}\\s*\\(`), v = g.findIndex((z) => h.test(z.text));
      l.push({
        kind: "call",
        from: m.id,
        to: d.id,
        symbol: C,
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
const uh = (...e) => e.filter((t, n, r) => !!t && t.trim() !== "" && r.indexOf(t) === n).join(" ").trim();
/**
 * @license lucide-react v1.14.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const tb = (e) => e.replace(/([a-z0-9])([A-Z])/g, "$1-$2").toLowerCase();
/**
 * @license lucide-react v1.14.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const nb = (e) => e.replace(
  /^([A-Z])|[\s-_]+(\w)/g,
  (t, n, r) => r ? r.toUpperCase() : n.toLowerCase()
);
/**
 * @license lucide-react v1.14.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const Hu = (e) => {
  const t = nb(e);
  return t.charAt(0).toUpperCase() + t.slice(1);
};
/**
 * @license lucide-react v1.14.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
var Xs = {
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
const rb = (e) => {
  for (const t in e)
    if (t.startsWith("aria-") || t === "role" || t === "title")
      return !0;
  return !1;
}, ib = x.createContext({}), ob = () => x.useContext(ib), sb = x.forwardRef(
  ({ color: e, size: t, strokeWidth: n, absoluteStrokeWidth: r, className: i = "", children: o, iconNode: s, ...l }, a) => {
    const {
      size: c = 24,
      strokeWidth: f = 2,
      absoluteStrokeWidth: p = !1,
      color: m = "currentColor",
      className: g = ""
    } = ob() ?? {}, b = r ?? p ? Number(n ?? f) * 24 / Number(t ?? c) : n ?? f;
    return x.createElement(
      "svg",
      {
        ref: a,
        ...Xs,
        width: t ?? c ?? Xs.width,
        height: t ?? c ?? Xs.height,
        stroke: e ?? m,
        strokeWidth: b,
        className: uh("lucide", g, i),
        ...!o && !rb(l) && { "aria-hidden": "true" },
        ...l
      },
      [
        ...s.map(([k, C]) => x.createElement(k, C)),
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
  const n = x.forwardRef(
    ({ className: r, ...i }, o) => x.createElement(sb, {
      ref: o,
      iconNode: t,
      className: uh(
        `lucide-${tb(Hu(e))}`,
        `lucide-${e}`,
        r
      ),
      ...i
    })
  );
  return n.displayName = Hu(e), n;
};
/**
 * @license lucide-react v1.14.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const lb = [["path", { d: "m6 9 6 6 6-6", key: "qrunsl" }]], Uu = yt("chevron-down", lb);
/**
 * @license lucide-react v1.14.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const ab = [["path", { d: "m9 18 6-6-6-6", key: "mthhwq" }]], cb = yt("chevron-right", ab);
/**
 * @license lucide-react v1.14.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const ub = [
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
], dh = yt("eye-off", ub);
/**
 * @license lucide-react v1.14.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const db = [
  [
    "path",
    {
      d: "M2.062 12.348a1 1 0 0 1 0-.696 10.75 10.75 0 0 1 19.876 0 1 1 0 0 1 0 .696 10.75 10.75 0 0 1-19.876 0",
      key: "1nclc0"
    }
  ],
  ["circle", { cx: "12", cy: "12", r: "3", key: "1v7zrd" }]
], fh = yt("eye", db);
/**
 * @license lucide-react v1.14.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const fb = [
  ["circle", { cx: "12", cy: "12", r: "10", key: "1mglay" }],
  ["path", { d: "M12 16v-4", key: "1dtifu" }],
  ["path", { d: "M12 8h.01", key: "e9boi3" }]
], pb = yt("info", fb);
/**
 * @license lucide-react v1.14.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const hb = [
  ["path", { d: "M15 3h6v6", key: "1q9fwt" }],
  ["path", { d: "m21 3-7 7", key: "1l2asr" }],
  ["path", { d: "m3 21 7-7", key: "tjx5ai" }],
  ["path", { d: "M9 21H3v-6", key: "wtvkvv" }]
], mb = yt("maximize-2", hb);
/**
 * @license lucide-react v1.14.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const gb = [["path", { d: "M5 12h14", key: "1ays0h" }]], vb = yt("minus", gb);
/**
 * @license lucide-react v1.14.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const yb = [
  [
    "path",
    {
      d: "M21.174 6.812a1 1 0 0 0-3.986-3.987L3.842 16.174a2 2 0 0 0-.5.83l-1.321 4.352a.5.5 0 0 0 .623.622l4.353-1.32a2 2 0 0 0 .83-.497z",
      key: "1a8usu"
    }
  ],
  ["path", { d: "m15 5 4 4", key: "1mk7zo" }]
], bb = yt("pencil", yb);
/**
 * @license lucide-react v1.14.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const xb = [
  ["path", { d: "M5 12h14", key: "1ays0h" }],
  ["path", { d: "M12 5v14", key: "s699le" }]
], wb = yt("plus", xb);
/**
 * @license lucide-react v1.14.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const kb = [
  ["path", { d: "M10 11v6", key: "nco0om" }],
  ["path", { d: "M14 11v6", key: "outv1u" }],
  ["path", { d: "M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6", key: "miytrc" }],
  ["path", { d: "M3 6h18", key: "d0wm0j" }],
  ["path", { d: "M8 6V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2", key: "e791ji" }]
], Sb = yt("trash-2", kb), yi = {
  icons: {
    collapse: /* @__PURE__ */ u.jsx(Uu, { size: 12 }),
    expand: /* @__PURE__ */ u.jsx(cb, { size: 12 }),
    hide: /* @__PURE__ */ u.jsx(dh, { size: 12 }),
    show: /* @__PURE__ */ u.jsx(fh, { size: 12 }),
    edit: /* @__PURE__ */ u.jsx(bb, { size: 12 }),
    delete: /* @__PURE__ */ u.jsx(Sb, { size: 12 }),
    info: /* @__PURE__ */ u.jsx(pb, { size: 14 }),
    navChevron: /* @__PURE__ */ u.jsx(Uu, { size: 11 }),
    zoomOut: /* @__PURE__ */ u.jsx(vb, { size: 11 }),
    zoomIn: /* @__PURE__ */ u.jsx(wb, { size: 11 }),
    fitToScreen: /* @__PURE__ */ u.jsx(mb, { size: 11 })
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
}, ph = x.createContext(yi);
function ln() {
  return x.useContext(ph);
}
const lc = /* @__PURE__ */ new Map();
function dn(e) {
  lc.set(e.kind, e);
}
function fn(e) {
  return lc.get(e);
}
function Cb() {
  return Array.from(lc.values());
}
function Eb(e, t, n) {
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
function zb(e, t, n) {
  return Eb(e, `public function ${t}() returns error? {

}
`, n);
}
function jb(e, t) {
  const n = t.replace(/[^a-zA-Z0-9_-]/g, "_").toLowerCase();
  let r = `docs/${n}.md`;
  return e.some((i) => i.path === r) && (r = `docs/${n}_${Date.now()}.md`), [...e, { path: r, content: `# ${t}

Add your documentation here.
` }];
}
let Vu = !1;
function Nb() {
  Vu || (Vu = !0, dn({
    kind: "project-toml",
    navCategory: "Project",
    navLabel: (e) => "⚙️ Project Configuration",
    accentColor: "#1976d2",
    canDelete: !1
  }), dn({
    kind: "listener",
    navCategory: "Listeners",
    navLabel: (e) => `🔊 ${e.name ?? "listener"}`,
    accentColor: "var(--bviz-accent)"
  }), dn({
    kind: "service",
    navCategory: "Services",
    navLabel: (e) => `🔌 /${e.basePath}`,
    accentColor: "var(--bviz-accent)"
  }), dn({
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
      stubGenerator: zb
    }
  }), dn({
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
      stubGenerator: jb
    }
  }), dn({
    kind: "readme",
    navCategory: "Docs",
    navLabel: (e) => `📖 ${e.path.replace(/^.*\//, "")}`,
    accentColor: "#c8a000"
  }), dn({
    kind: "whats-next",
    navCategory: "Meta",
    navLabel: (e) => "💡 Whats Next",
    accentColor: "#43a047",
    canDelete: !1
  }));
}
const Zs = /* @__PURE__ */ new Set([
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
]), Ku = /* @__PURE__ */ new Set([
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
function Mb(e) {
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
  const r = /[^a-zA-Z0-9\s_]/.test(t), i = /^[a-zA-Z_][a-zA-Z0-9_]*$/.test(t), o = Zs.has(t);
  if (i && !o)
    return { displayName: t, sourceRef: t, isQuoted: !1, isKeyword: !1, isContextDependentKeyword: !1, hadSpecialChars: !1, isEmpty: !1 };
  if (r) {
    const k = t.split(/\s+/).filter(Boolean);
    let C = "", d = !1;
    for (const N of k) {
      let S = N.replace(/[^a-zA-Z0-9_]/g, (T) => `\\${T}`);
      if (d) {
        const T = S.search(/[a-zA-Z]/);
        T >= 0 ? C += S.slice(0, T) + S[T].toUpperCase() + S.slice(T + 1) : C += S;
      } else {
        if (S = S.replace(/^\d+/, ""), !S) continue;
        const T = S.search(/[a-zA-Z]/);
        T >= 0 ? C += S.slice(0, T) + S[T].toLowerCase() + S.slice(T + 1) : C += S, d = !0;
      }
    }
    if (!C) return n;
    const h = C.replace(/\\(.)/g, "$1"), v = /^\d/.test(C), z = Zs.has(h), j = Ku.has(h), E = v || z, w = E ? `'${C}` : C;
    return {
      displayName: h,
      sourceRef: w,
      isQuoted: E,
      isKeyword: z,
      isContextDependentKeyword: j,
      hadSpecialChars: !0,
      isEmpty: !1
    };
  }
  const s = [];
  for (const k of t.split(/\s+/)) {
    if (!k) continue;
    const C = k.split(/[^a-zA-Z0-9]+/).filter(Boolean);
    for (const d of C) s.push(d);
  }
  if (!s.length) return n;
  let l = "", a = !1;
  for (const k of s)
    /^\d+$/.test(k) ? a && (l += k) : a ? l += k.charAt(0).toUpperCase() + k.slice(1).toLowerCase() : (l += k.charAt(0).toLowerCase() + k.slice(1).toLowerCase(), a = !0);
  if (!l) return n;
  const c = Zs.has(l), f = Ku.has(l), p = /^\d/.test(l), m = c || p, g = m ? `'${l}` : l;
  return {
    displayName: l,
    sourceRef: g,
    isQuoted: m,
    isKeyword: c,
    isContextDependentKeyword: f,
    hadSpecialChars: !1,
    isEmpty: !1
  };
}
function Lb(e) {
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
function Tb() {
  let e = document.getElementById("bviz-dialog-root");
  return e || (e = document.createElement("div"), e.id = "bviz-dialog-root", e.style.cssText = "position:fixed;inset:0;pointer-events:none;z-index:2147483647", document.body.appendChild(e)), e;
}
function $b(e, t = []) {
  const n = x.useMemo(() => Mb(e), [e]), r = x.useMemo(
    () => !n.isEmpty && t.some((i) => i === n.sourceRef || i === n.displayName),
    [n, t]
  );
  return { resolved: n, isConflict: r };
}
const In = {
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
function Qu({ text: e, scheme: t }) {
  const n = In.badge[t];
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
function Pb({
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
      e.hadSpecialChars && /* @__PURE__ */ u.jsx(Qu, { text: "has special chars", scheme: "special" })
    ] }),
    (e.isQuoted || e.hadSpecialChars) && e.sourceRef !== e.displayName && /* @__PURE__ */ u.jsxs("div", { style: r, children: [
      /* @__PURE__ */ u.jsx("span", { style: i, children: "Source code ref" }),
      /* @__PURE__ */ u.jsx("code", { style: { ...o, color: In.kwWarn }, children: e.sourceRef }),
      e.isQuoted && /* @__PURE__ */ u.jsx(Qu, { text: "quoted identifier", scheme: "keyword" })
    ] }),
    e.isKeyword && !e.isContextDependentKeyword && /* @__PURE__ */ u.jsxs("div", { style: s(In.kwWarn), children: [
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
    e.isContextDependentKeyword && /* @__PURE__ */ u.jsxs("div", { style: s(In.kwWarn), children: [
      "ℹ ",
      /* @__PURE__ */ u.jsx("strong", { children: e.displayName }),
      " is a context-dependent keyword. Using it as ",
      /* @__PURE__ */ u.jsx("code", { style: { fontFamily: n }, children: e.sourceRef }),
      " (quoted identifier) avoids ambiguity.",
      l
    ] }),
    e.hadSpecialChars && /* @__PURE__ */ u.jsxs("div", { style: s(In.kwWarn), children: [
      "⚠ Special characters are escaped with",
      " ",
      /* @__PURE__ */ u.jsx("code", { style: { fontFamily: n }, children: "\\" }),
      " in the source code reference. Your function will be declared as",
      " ",
      /* @__PURE__ */ u.jsx("code", { style: { fontFamily: n }, children: e.sourceRef }),
      ".",
      l
    ] }),
    t && /* @__PURE__ */ u.jsxs("div", { style: s(In.warn), children: [
      "⚠ ",
      /* @__PURE__ */ u.jsx("code", { style: { fontFamily: n }, children: e.sourceRef }),
      " is already defined in this project. Choose a different name."
    ] })
  ] });
}
const Rn = {
  warn: "#e53935",
  // conflicts only
  info: "#0277bd"
};
function Yu({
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
  onCancel: g
}) {
  const { labels: b } = ln(), [k, C] = x.useState(r), [d, h] = x.useState(!1), [v, z] = x.useState(!1), [j, E] = x.useState(f ?? c[0] ?? ""), w = x.useRef(null);
  x.useEffect(() => {
    var I;
    (I = w.current) == null || I.select();
  }, []), x.useEffect(() => {
    const I = (F) => {
      F.key === "Escape" && g();
    };
    return document.addEventListener("keydown", I), () => document.removeEventListener("keydown", I);
  }, [g]);
  const N = o === "describe" ? k : k.trim(), { resolved: S, isConflict: T } = $b(
    o === "describe" ? N : "",
    s
  ), W = o === "name" ? {
    displayName: k.trim(),
    sourceRef: k.trim(),
    isQuoted: !1,
    isKeyword: !1,
    isContextDependentKeyword: !1,
    hadSpecialChars: !1,
    isEmpty: !k.trim()
  } : S, P = o === "name" ? !W.isEmpty && s.includes(W.sourceRef) : T, D = !W.isEmpty, V = () => {
    D && m(W.sourceRef, j || void 0);
  }, _ = o === "describe" && !W.isEmpty;
  return qp.createPortal(
    /* @__PURE__ */ u.jsx(
      "div",
      {
        style: { position: "absolute", inset: 0, background: "rgba(0,0,0,0.38)", display: "flex", alignItems: "center", justifyContent: "center", pointerEvents: "auto" },
        onMouseDown: (I) => {
          I.target === I.currentTarget && g();
        },
        children: /* @__PURE__ */ u.jsxs(
          "div",
          {
            style: { background: "#fff", border: "1px solid var(--bviz-border)", borderRadius: 14, padding: "28px 32px 24px", width: 460, maxWidth: "93vw", boxShadow: "0 12px 48px rgba(0,0,0,0.26)", fontFamily: "system-ui, sans-serif", display: "flex", flexDirection: "column", gap: 16 },
            onKeyDown: (I) => {
              I.key === "Enter" && (I.preventDefault(), V());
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
                      onClick: () => h((I) => !I),
                      style: { marginLeft: "auto", fontSize: 11, fontWeight: 700, width: 18, height: 18, borderRadius: "50%", border: `1.5px solid ${d ? "var(--bviz-accent)" : "var(--bviz-border)"}`, background: d ? "var(--bviz-accent)" : "transparent", color: d ? "#fff" : "var(--bviz-ink-muted)", cursor: "pointer", lineHeight: 1, display: "flex", alignItems: "center", justifyContent: "center", flexShrink: 0 },
                      children: "i"
                    }
                  )
                ] }),
                d && l && /* @__PURE__ */ u.jsxs("div", { style: { marginBottom: 10, padding: "10px 13px", background: "#f0f7ff", borderRadius: 8, border: "1px solid #bbdefb", fontSize: 12, color: Rn.info, lineHeight: 1.6 }, children: [
                  /* @__PURE__ */ u.jsx("strong", { style: { display: "block", marginBottom: 4, fontSize: 12 }, children: a ?? "Naming best practices" }),
                  l
                ] }),
                /* @__PURE__ */ u.jsx(
                  "input",
                  {
                    ref: w,
                    type: "text",
                    value: k,
                    placeholder: i,
                    onChange: (I) => C(I.target.value),
                    style: { display: "block", width: "100%", boxSizing: "border-box", padding: "10px 13px", borderRadius: 8, border: `1.5px solid ${P ? Rn.warn : "var(--bviz-border)"}`, background: "#fff", color: "var(--bviz-ink)", fontSize: 14, fontFamily: "var(--bviz-mono)", outline: "none" },
                    autoFocus: !0,
                    spellCheck: !1,
                    autoComplete: "off"
                  }
                )
              ] }),
              _ && /* @__PURE__ */ u.jsx("div", { style: { background: "var(--bviz-surface-alt, #f5f5f5)", borderRadius: 8, padding: "10px 13px" }, children: /* @__PURE__ */ u.jsx(Pb, { resolved: W, isConflict: P }) }),
              !_ && P && /* @__PURE__ */ u.jsxs("div", { style: { fontSize: 12, color: Rn.warn, fontWeight: 500, marginTop: -8 }, children: [
                "⚠ '",
                W.sourceRef,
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
                      onClick: () => z((I) => !I),
                      style: { fontSize: 11, fontWeight: 700, width: 18, height: 18, borderRadius: "50%", border: `1.5px solid ${v ? "var(--bviz-accent)" : "var(--bviz-border)"}`, background: v ? "var(--bviz-accent)" : "transparent", color: v ? "#fff" : "var(--bviz-ink-muted)", cursor: "pointer", lineHeight: 1, display: "flex", alignItems: "center", justifyContent: "center", flexShrink: 0 },
                      children: "i"
                    }
                  )
                ] }),
                v && p && /* @__PURE__ */ u.jsx("div", { style: { marginBottom: 8, padding: "9px 12px", background: "#f0f7ff", borderRadius: 8, border: "1px solid #bbdefb", fontSize: 12, color: Rn.info, lineHeight: 1.6 }, children: p }),
                /* @__PURE__ */ u.jsx(
                  "select",
                  {
                    value: j,
                    onChange: (I) => E(I.target.value),
                    style: { display: "block", width: "100%", boxSizing: "border-box", padding: "9px 13px", borderRadius: 8, border: "1.5px solid var(--bviz-border)", background: "#fff", color: "var(--bviz-ink)", fontSize: 13, fontFamily: "var(--bviz-mono)", cursor: "pointer", outline: "none" },
                    children: c.map((I) => /* @__PURE__ */ u.jsx("option", { value: I, children: I }, I))
                  }
                )
              ] }),
              /* @__PURE__ */ u.jsxs("div", { style: { display: "flex", gap: 8, justifyContent: "flex-end", marginTop: 4 }, children: [
                /* @__PURE__ */ u.jsx(
                  "button",
                  {
                    type: "button",
                    onClick: g,
                    style: { padding: "8px 22px", fontSize: 13, fontWeight: 600, borderRadius: 8, cursor: "pointer", fontFamily: "inherit", border: "1.5px solid var(--bviz-border)", background: "var(--bviz-surface-alt)", color: "var(--bviz-ink)", lineHeight: 1.4 },
                    children: b.cancel
                  }
                ),
                /* @__PURE__ */ u.jsx(
                  "button",
                  {
                    type: "button",
                    onClick: V,
                    disabled: !D,
                    style: { padding: "8px 22px", fontSize: 13, fontWeight: 600, borderRadius: 8, cursor: D ? "pointer" : "not-allowed", fontFamily: "inherit", border: `1.5px solid ${P ? Rn.warn : "var(--bviz-accent)"}`, background: P ? Rn.warn : "var(--bviz-accent)", color: "#fff", lineHeight: 1.4, opacity: D ? 1 : 0.5 },
                    children: b.add
                  }
                )
              ] })
            ]
          }
        )
      }
    ),
    Tb()
  );
}
const Rb = (e, t, n) => ({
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
}), Lr = {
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
function pn({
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
  onShow: g,
  children: b
}) {
  const { icons: k, labels: C } = ln(), d = x.useRef(null), [h, v] = x.useState(t), [z, j] = x.useState(n), [E, w] = x.useState(i), N = x.useRef(t), S = x.useRef(n);
  (N.current !== t || S.current !== n) && (N.current = t, S.current = n, v(t), j(n));
  const T = x.useRef(i);
  T.current !== i && (T.current = i, w(i));
  const W = x.useCallback((M) => {
    let L = M.target;
    for (; L && L !== M.currentTarget; ) {
      if (L.tagName === "BUTTON" || L.tagName === "INPUT" || L.tagName === "SELECT" || L.tagName === "A") return;
      L = L.parentElement;
    }
    M.currentTarget.setPointerCapture(M.pointerId), d.current = { startPx: M.clientX, startPy: M.clientY, origX: h, origY: z }, M.preventDefault();
  }, [h, z]), P = x.useCallback((M) => {
    if (!d.current) return;
    const L = M.clientX - d.current.startPx, O = M.clientY - d.current.startPy, R = d.current.origX + L, B = d.current.origY + O;
    v(R), j(B), c == null || c(e, R, B);
  }, [e, c]), D = x.useCallback((M) => {
    if (!d.current) return;
    const L = M.clientX - d.current.startPx, O = M.clientY - d.current.startPy, R = d.current.origX + L, B = d.current.origY + O;
    d.current = null, v(R), j(B), a(e, R, B);
  }, [e, a]), V = (M) => M.stopPropagation(), _ = (M) => {
    M.stopPropagation();
    const L = !E;
    w(L), f(e, L);
  }, I = (M) => {
    M.stopPropagation(), p == null || p(e, s === "ttb" ? "ltr" : "ttb");
  }, F = Rb(o, E, o ? void 0 : l);
  return /* @__PURE__ */ u.jsxs(
    "div",
    {
      className: "mv2-no-drag",
      style: { position: "absolute", left: h, top: z, touchAction: "none", userSelect: "none", WebkitUserSelect: "none", paddingBottom: E ? 2 : 0 },
      onPointerDown: W,
      onPointerMove: P,
      onPointerUp: D,
      onPointerCancel: D,
      onDragStart: (M) => {
        M.preventDefault(), M.stopPropagation();
      },
      children: [
        /* @__PURE__ */ u.jsxs("div", { style: F, children: [
          /* @__PURE__ */ u.jsx("span", { style: { flex: 1, overflow: "hidden", textOverflow: "ellipsis", whiteSpace: "nowrap", paddingRight: 4 }, children: r }),
          /* @__PURE__ */ u.jsx(
            "button",
            {
              type: "button",
              style: Lr,
              onPointerDown: V,
              onClick: _,
              title: E ? C.expand : C.collapse,
              children: E ? k.expand : k.collapse
            }
          ),
          s && p && /* @__PURE__ */ u.jsx(
            "button",
            {
              type: "button",
              style: Lr,
              onPointerDown: V,
              onClick: I,
              title: s === "ttb" ? "Arrange left to right" : "Arrange top to bottom",
              children: s === "ttb" ? "↔" : "↕"
            }
          ),
          o ? /* @__PURE__ */ u.jsx(
            "button",
            {
              type: "button",
              style: { ...Lr, color: "#f9a825", opacity: 1 },
              onPointerDown: V,
              onClick: (M) => {
                M.stopPropagation(), g == null || g(e);
              },
              title: C.permanentlyShow,
              children: k.show
            }
          ) : /* @__PURE__ */ u.jsx(
            "button",
            {
              type: "button",
              style: Lr,
              onPointerDown: V,
              onClick: (M) => {
                M.stopPropagation(), m(e);
              },
              title: C.hideNode,
              children: k.hide
            }
          ),
          /* @__PURE__ */ u.jsx(
            "button",
            {
              type: "button",
              style: { ...Lr, cursor: "not-allowed", opacity: 0.3 },
              onPointerDown: V,
              onClick: (M) => M.stopPropagation(),
              title: C.editComingSoon,
              children: k.edit
            }
          )
        ] }),
        !E && b
      ]
    }
  );
}
const _b = {
  padding: "3px 10px",
  fontSize: 11,
  borderRadius: 5,
  border: "1px solid var(--bviz-border)",
  background: "transparent",
  color: "var(--bviz-ink-muted)",
  cursor: "pointer",
  fontFamily: "inherit"
}, Ib = ["Project", "Listeners", "Services", "Business Logic", "Docs", "Meta"];
function Db({
  items: e,
  onNavigate: t
}) {
  const { icons: n, labels: r } = ln(), [i, o] = x.useState(!1), s = x.useRef(null);
  x.useEffect(() => {
    if (!i) return;
    const a = (c) => {
      s.current && !s.current.contains(c.target) && o(!1);
    };
    return document.addEventListener("mousedown", a), () => document.removeEventListener("mousedown", a);
  }, [i]);
  const l = x.useMemo(() => {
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
        style: { ..._b, display: "flex", alignItems: "center", gap: 4 },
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
    }, children: Ib.map((a, c) => {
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
              p.hidden ? /* @__PURE__ */ u.jsx(dh, { size: 11, style: { flexShrink: 0, opacity: 0.5 } }) : /* @__PURE__ */ u.jsx(fh, { size: 11, style: { flexShrink: 0, opacity: 0.5 } }),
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
const Ab = `BViz — Ballerina Visual Editor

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
function qu() {
  const { icons: e, labels: t } = ln(), [n, r] = x.useState(!1);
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
      Ab
    ] })
  ] });
}
const Ei = {
  background: "var(--bviz-surface)",
  border: "1.5px solid var(--bviz-border)",
  borderRadius: 12,
  boxShadow: "0 2px 6px rgba(0,0,0,0.05)",
  fontFamily: "var(--bviz-mono)",
  fontSize: 12,
  color: "var(--bviz-ink)",
  overflow: "hidden"
}, ps = {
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
}, hs = {
  padding: "10px 12px",
  display: "flex",
  flexDirection: "column",
  gap: 6
}, hh = {
  display: "inline-block",
  padding: "2px 6px",
  borderRadius: 6,
  background: "var(--bviz-surface-alt)",
  border: "1px solid var(--bviz-border)",
  fontSize: 10,
  color: "var(--bviz-ink-muted)"
}, ac = {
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
}, cc = {
  padding: "8px 14px",
  borderBottom: "1px solid var(--bviz-border)",
  background: "var(--bviz-surface-alt)",
  display: "flex",
  alignItems: "center",
  gap: 8,
  fontSize: 11,
  color: "var(--bviz-ink-muted)"
}, uc = {
  padding: "12px 14px",
  display: "flex",
  flexDirection: "column",
  gap: 8
};
function Ob(e) {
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
function Gu({ file: e, compact: t }) {
  const n = x.useMemo(() => Ob(e.content), [e.content]);
  return /* @__PURE__ */ u.jsxs(
    "div",
    {
      style: {
        ...ac,
        borderColor: "#1976d2",
        background: "linear-gradient(180deg,#f0f7ff 0%,var(--bviz-surface-alt) 100%)",
        borderRadius: t ? "0 0 10px 10px" : 12,
        borderTop: t ? "none" : void 0
      },
      children: [
        !t && /* @__PURE__ */ u.jsxs("div", { style: cc, children: [
          /* @__PURE__ */ u.jsx("span", { children: "📦" }),
          /* @__PURE__ */ u.jsx("span", { children: "Ballerina.toml" })
        ] }),
        /* @__PURE__ */ u.jsx("div", { style: uc, children: ["name", "org", "version"].map(
          (r) => n[r] && /* @__PURE__ */ u.jsxs("div", { style: { display: "flex", gap: 8, fontSize: 12, alignItems: "baseline" }, children: [
            /* @__PURE__ */ u.jsx("span", { style: { color: "var(--bviz-ink-muted)", minWidth: 54 }, children: r }),
            /* @__PURE__ */ u.jsx("strong", { children: n[r] })
          ] }, r)
        ) })
      ]
    }
  );
}
function Xu({ file: e, compact: t }) {
  var o;
  const n = ((o = e.content.match(/^#\s+(.+)$/m)) == null ? void 0 : o[1]) ?? e.path.replace(/^.*\//, ""), r = e.content.replace(/^#.+$/m, "").trim(), i = r.slice(0, 180) + (r.length > 180 ? "…" : "");
  return /* @__PURE__ */ u.jsxs(
    "div",
    {
      style: {
        ...ac,
        borderColor: "#c8a000",
        background: "linear-gradient(180deg,#fffdf3 0%,var(--bviz-surface-alt) 100%)",
        borderRadius: t ? "0 0 10px 10px" : 12,
        borderTop: t ? "none" : void 0
      },
      children: [
        !t && /* @__PURE__ */ u.jsxs("div", { style: cc, children: [
          /* @__PURE__ */ u.jsx("span", { children: "📄" }),
          /* @__PURE__ */ u.jsx("span", { children: e.path.replace(/^.*\//, "") })
        ] }),
        /* @__PURE__ */ u.jsxs("div", { style: uc, children: [
          /* @__PURE__ */ u.jsx("strong", { style: { fontSize: 13, fontFamily: "system-ui, sans-serif" }, children: n }),
          i && /* @__PURE__ */ u.jsx("div", { style: { fontSize: 11, color: "var(--bviz-ink-muted)", fontFamily: "system-ui, sans-serif", lineHeight: 1.5, whiteSpace: "pre-wrap" }, children: i })
        ] })
      ]
    }
  );
}
const Wb = {
  ...ac,
  borderColor: "#43a047",
  borderWidth: 2,
  background: "linear-gradient(180deg,#f1fff3 0%,var(--bviz-surface-alt) 100%)",
  minWidth: 270,
  maxWidth: 380
}, Bb = {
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
}, Js = {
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
function Zu({
  wizards: e = [],
  nativeCapabilities: t = [],
  onAddNativeBinding: n,
  compact: r
}) {
  const { whatsNext: i } = ln(), [o, s] = x.useState(null), l = (a, c) => ({
    ...Bb,
    background: c && o === a ? "#e8f5e9" : "var(--bviz-surface)",
    opacity: c ? 1 : 0.45,
    cursor: c ? "pointer" : "not-allowed",
    color: c ? "var(--bviz-ink)" : "var(--bviz-ink-muted)",
    transition: "background 0.12s"
  });
  return /* @__PURE__ */ u.jsxs("div", { style: { ...Wb, borderRadius: r ? "0 0 10px 10px" : 12, borderTop: r ? "none" : void 0 }, children: [
    !r && /* @__PURE__ */ u.jsxs(
      "div",
      {
        style: {
          ...cc,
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
    /* @__PURE__ */ u.jsxs("div", { style: { ...uc, gap: 6, fontFamily: "system-ui, sans-serif" }, children: [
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
            /* @__PURE__ */ u.jsx("span", { style: Js, children: i.comingSoon })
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
            /* @__PURE__ */ u.jsx("span", { style: Js, children: i.comingSoon })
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
            /* @__PURE__ */ u.jsx("span", { style: Js, children: i.comingSoon })
          ]
        }
      )
    ] })
  ] });
}
const Fb = {
  ...Ei,
  border: "1.5px dashed var(--bviz-accent)",
  minWidth: 320
}, Hb = {
  display: "flex",
  alignItems: "center",
  gap: 8,
  padding: "6px 8px",
  borderRadius: 8,
  background: "var(--bviz-surface-alt)",
  border: "1px solid var(--bviz-border)"
};
function Ju(e) {
  const { labels: t } = ln(), { node: n, methods: r, compact: i } = e;
  return /* @__PURE__ */ u.jsxs("div", { style: { ...Fb, borderRadius: i ? "0 0 10px 10px" : 12, borderTop: i ? "none" : void 0 }, "data-node-id": n.id, children: [
    !i && /* @__PURE__ */ u.jsxs("div", { style: ps, children: [
      /* @__PURE__ */ u.jsx("span", { children: "service" }),
      /* @__PURE__ */ u.jsx("span", { style: { color: "var(--bviz-accent)", textTransform: "none" }, children: n.basePath }),
      /* @__PURE__ */ u.jsx("span", { style: { flex: 1 } }),
      n.qualifiers.map((o) => /* @__PURE__ */ u.jsx("span", { style: hh, children: o }, o))
    ] }),
    /* @__PURE__ */ u.jsx("div", { style: hs, children: r.length === 0 ? /* @__PURE__ */ u.jsx("span", { style: { color: "var(--bviz-ink-muted)", fontStyle: "italic" }, children: t.noMethods }) : r.map((o) => /* @__PURE__ */ u.jsxs("div", { style: Hb, children: [
      /* @__PURE__ */ u.jsx("strong", { style: { color: "var(--bviz-accent)" }, children: o.name }),
      /* @__PURE__ */ u.jsx("span", { style: { color: "var(--bviz-ink-muted)", fontSize: 11 }, children: o.signature.replace(/^function\s+/, "") })
    ] }, o.id)) })
  ] });
}
const Ub = {
  ...Ei,
  minWidth: 200
};
function Vb({ node: e, compact: t }) {
  return /* @__PURE__ */ u.jsxs("div", { style: { ...Ub, borderRadius: t ? "0 0 10px 10px" : 12, borderTop: t ? "none" : void 0 }, "data-node-id": e.id, children: [
    !t && /* @__PURE__ */ u.jsxs("div", { style: ps, children: [
      /* @__PURE__ */ u.jsx("span", { children: "listener" }),
      e.name && /* @__PURE__ */ u.jsx("span", { style: { color: "var(--bviz-ink)", textTransform: "none" }, children: e.name })
    ] }),
    /* @__PURE__ */ u.jsxs("div", { style: hs, children: [
      /* @__PURE__ */ u.jsxs("div", { style: { display: "flex", gap: 6, alignItems: "baseline" }, children: [
        /* @__PURE__ */ u.jsx("strong", { children: e.typeLabel }),
        e.bind && /* @__PURE__ */ u.jsx("span", { style: { color: "var(--bviz-ink-muted)" }, children: e.bind })
      ] }),
      e.configChips.length > 0 && /* @__PURE__ */ u.jsx("div", { style: { display: "flex", gap: 4, flexWrap: "wrap" }, children: e.configChips.map((n) => /* @__PURE__ */ u.jsx("span", { style: hh, children: n }, n)) })
    ] })
  ] });
}
const Kb = { ...Ei, minWidth: 320 }, Qb = { ...Ei, minWidth: 190, width: "100%" }, Yb = {
  ...ps,
  background: "linear-gradient(180deg, var(--bviz-surface) 0%, var(--bviz-surface-alt) 100%)"
}, el = {
  padding: "4px 8px",
  borderRadius: 6,
  background: "var(--bviz-surface)",
  border: "1px solid var(--bviz-border)",
  fontSize: 11,
  whiteSpace: "nowrap",
  overflow: "hidden",
  textOverflow: "ellipsis",
  maxWidth: 220
}, mh = {
  display: "flex",
  alignItems: "center",
  gap: 6,
  flexWrap: "wrap"
}, qb = {
  ...mh,
  alignItems: "flex-start",
  flexDirection: "column",
  flexWrap: "nowrap"
}, Gb = { width: 14, height: 14, borderRadius: "50%", background: "#43a047", flex: "0 0 auto" }, Xb = { width: 14, height: 14, borderRadius: "50%", background: "#1e88e5", flex: "0 0 auto" }, tl = { color: "var(--bviz-ink-muted)", fontFamily: "var(--bviz-mono)" }, Tr = {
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
function Zb(e) {
  switch (e) {
    case "rust":
      return { ...Tr, background: "#f46623", color: "#fff", borderColor: "#d44010" };
    case "c":
      return { ...Tr, background: "#4895ef", color: "#fff", borderColor: "#2277cc" };
    case "js":
      return { ...Tr, background: "#f7df1e", color: "#222", borderColor: "#c9b200" };
    case "ts":
      return { ...Tr, background: "#3178c6", color: "#fff", borderColor: "#1a5a9c" };
    default:
      return Tr;
  }
}
const Jb = {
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
}, e1 = {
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
function t1(e) {
  const { node: t, statements: n, compact: r, orientation: i = "ltr", onOpenNativeSource: o } = e, s = n.slice(0, 6), l = n.length - s.length, a = s.some((b) => b.kind === "return"), c = t.nativeLanguage ? r1(t.nativeLanguage) : "N", f = o1(t.signature, t.name), p = t.external ? Qb : Kb, m = i === "ttb", g = m ? "↓" : "→";
  return /* @__PURE__ */ u.jsxs("div", { style: { ...p, borderRadius: r ? "0 0 10px 10px" : 12, borderTop: r ? "none" : void 0 }, "data-node-id": t.id, children: [
    !r && /* @__PURE__ */ u.jsxs("div", { style: Yb, children: [
      /* @__PURE__ */ u.jsx("span", { children: "𝒇" }),
      /* @__PURE__ */ u.jsx("span", { style: { color: "var(--bviz-accent)", textTransform: "none" }, children: t.name }),
      /* @__PURE__ */ u.jsx("span", { style: { flex: 1 } }),
      t.qualifiers.map((b) => {
        const k = n1(b);
        return /* @__PURE__ */ u.jsx("span", { style: e1, title: k.title, children: k.icon }, b);
      })
    ] }),
    /* @__PURE__ */ u.jsxs("div", { style: hs, children: [
      f && /* @__PURE__ */ u.jsx("div", { style: { color: "var(--bviz-ink-muted)", fontSize: 11, whiteSpace: "nowrap" }, children: f }),
      t.external ? /* @__PURE__ */ u.jsxs("div", { style: { display: "flex", alignItems: "center", gap: 8, flexWrap: "wrap" }, children: [
        /* @__PURE__ */ u.jsx("span", { style: Zb(t.nativeLanguage), title: i1(t.nativeLanguage), children: c }),
        t.nativeSourcePath && /* @__PURE__ */ u.jsx(
          "button",
          {
            type: "button",
            className: "mv2-no-drag",
            style: { ...Jb, cursor: o ? "pointer" : "not-allowed", opacity: o ? 1 : 0.45 },
            disabled: !o,
            onClick: () => o == null ? void 0 : o(t.nativeSourcePath),
            title: "Open Native Code",
            children: "</>"
          }
        )
      ] }) : /* @__PURE__ */ u.jsxs("div", { style: m ? qb : mh, children: [
        /* @__PURE__ */ u.jsx("span", { style: Gb, title: "Start" }),
        s.map((b, k) => /* @__PURE__ */ u.jsxs(x.Fragment, { children: [
          /* @__PURE__ */ u.jsx("span", { style: tl, children: g }),
          /* @__PURE__ */ u.jsx("span", { style: el, title: b.text, children: b.text })
        ] }, k)),
        l > 0 && /* @__PURE__ */ u.jsxs(x.Fragment, { children: [
          /* @__PURE__ */ u.jsx("span", { style: tl, children: g }),
          /* @__PURE__ */ u.jsxs("span", { style: { ...el, fontStyle: "italic", color: "var(--bviz-ink-muted)" }, children: [
            "+",
            l,
            " more"
          ] })
        ] }),
        /* @__PURE__ */ u.jsx("span", { style: tl, children: g }),
        a ? /* @__PURE__ */ u.jsx("span", { style: { ...el, fontWeight: 700 }, children: "Return" }) : /* @__PURE__ */ u.jsx("span", { style: Xb, title: "End" })
      ] })
    ] })
  ] });
}
function n1(e) {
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
function r1(e) {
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
function i1(e) {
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
function o1(e, t) {
  const n = t.replace(/[.*+?^${}()|[\]\\]/g, "\\$&"), r = e.match(new RegExp(`^function\\s+${n}\\s*\\(([^)]*)\\)\\s*(?:returns\\s+(.+))?$`));
  if (!r) return e.replace(/^function\s+/, "").replace(new RegExp(`^${n}`), "").trim();
  const i = (r[1] ?? "").trim(), o = (r[2] ?? "").trim(), s = [`(${i})`];
  return o && o !== "()" && s.push(`→ ${o}`), s.join(" ");
}
const s1 = {
  ...Ei,
  background: "linear-gradient(180deg, #fffdf3 0%, var(--bviz-surface-alt) 100%)",
  minWidth: 240,
  maxWidth: 320
};
function l1({ node: e, compact: t }) {
  const { labels: n } = ln(), r = e.markdown.replace(/^#.+$/m, "").trim().slice(0, 160) + (e.markdown.length > 160 ? "…" : "");
  return /* @__PURE__ */ u.jsxs("div", { style: { ...s1, borderRadius: t ? "0 0 10px 10px" : 12, borderTop: t ? "none" : void 0 }, "data-node-id": e.id, children: [
    !t && /* @__PURE__ */ u.jsxs("div", { style: ps, children: [
      /* @__PURE__ */ u.jsx("span", { children: "doc" }),
      /* @__PURE__ */ u.jsx("span", { style: { color: "var(--bviz-ink)", textTransform: "none" }, children: e.path.replace(/^.*\//, "") })
    ] }),
    /* @__PURE__ */ u.jsxs("div", { style: hs, children: [
      /* @__PURE__ */ u.jsx("strong", { children: e.title }),
      /* @__PURE__ */ u.jsx("div", { style: { fontSize: 11, color: "var(--bviz-ink-muted)", whiteSpace: "pre-wrap", fontFamily: "system-ui, sans-serif", lineHeight: 1.5 }, children: r || /* @__PURE__ */ u.jsx("span", { style: { fontStyle: "italic" }, children: n.emptyDocument }) })
    ] })
  ] });
}
const a1 = {
  ...yi,
  labels: {
    ...yi.labels,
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
}, gh = x.createContext(null);
function c1() {
  const e = x.useContext(gh);
  if (!e) throw new Error("useBVizThemeControl must be used inside BVizThemeProvider");
  return e;
}
function u1({
  children: e,
  initialTheme: t = yi
}) {
  const [n, r] = x.useState(t);
  return /* @__PURE__ */ u.jsx(gh.Provider, { value: { theme: n, setTheme: r }, children: /* @__PURE__ */ u.jsx(ph.Provider, { value: n, children: e }) });
}
const d1 = [
  { code: "en", label: "English", theme: yi },
  { code: "ja", label: "日本語", theme: a1 }
], f1 = {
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
function p1({
  extraLocales: e = [],
  style: t
}) {
  var l;
  const { theme: n, setTheme: r } = c1(), i = [...d1, ...e], o = ((l = i.find((a) => a.theme === n)) == null ? void 0 : l.code) ?? i[0].code, s = (a) => {
    const c = i.find((f) => f.code === a.target.value);
    c && r(c.theme);
  };
  return /* @__PURE__ */ u.jsx(
    "select",
    {
      value: o,
      onChange: s,
      style: { ...f1, ...t },
      title: "Language / 言語",
      "aria-label": "Language selector",
      children: i.map((a) => /* @__PURE__ */ u.jsx("option", { value: a.code, children: a.label }, a.code))
    }
  );
}
Nb();
const ed = {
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
}, h1 = {
  display: "flex",
  flexWrap: "wrap",
  gap: 20,
  alignItems: "flex-start"
}, m1 = {
  display: "flex",
  alignItems: "flex-start",
  gap: 0
}, g1 = {
  display: "flex",
  alignItems: "center",
  alignSelf: "stretch",
  padding: "0 2px",
  flexShrink: 0
}, v1 = { display: "flex", alignItems: "center", gap: 0 }, y1 = { width: 24, height: 2, background: "var(--bviz-border)" }, b1 = {
  width: 0,
  height: 0,
  borderTop: "5px solid transparent",
  borderBottom: "5px solid transparent",
  borderLeft: "7px solid var(--bviz-border)"
}, x1 = {
  display: "flex",
  alignItems: "center",
  gap: 6,
  padding: "4px 10px",
  borderBottom: "1px solid var(--bviz-border)",
  background: "var(--bviz-surface)"
}, eo = {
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
}, vh = 340, w1 = 64, td = 25, k1 = 105, S1 = 39, nd = 12, C1 = 14, rd = 6, id = 8, E1 = 16, z1 = 7.2, j1 = 220, sa = 116, la = 190, N1 = 118, M1 = 10;
function $r(e) {
  const t = e % 3, n = Math.floor(e / 3);
  return { x: 24 + t * vh, y: 24 + n * 240 };
}
function od(e, t) {
  const n = Math.hypot(t.x - e.x, t.y - e.y), r = Math.max(72, Math.min(N1, n * 0.36)), i = e.x + e.dx * r, o = e.y + e.dy * r, s = t.x + t.dx * r, l = t.y + t.dy * r;
  return `M ${e.x} ${e.y} C ${i} ${o}, ${s} ${l}, ${t.x} ${t.y}`;
}
function L1(e, t, n) {
  return [
    { ...e, x: e.x + n },
    { ...t, x: t.x + n }
  ];
}
function nl(e, t) {
  return e.get(t) ?? "ltr";
}
function T1(e, t, n, r, i) {
  var c, f;
  const o = Math.max(0, Math.min(n ?? 0, Math.max(0, t.length - 1)));
  let s = e.x + nd + C1 + rd * 2 + id;
  for (let p = 0; p < o; p++)
    s += sd(((c = t[p]) == null ? void 0 : c.text) ?? "") + id + rd * 2;
  const l = sd(((f = t[o]) == null ? void 0 : f.text) ?? "");
  if (i === "ttb") {
    const p = r.x >= e.x;
    return {
      x: e.x + nd + (p ? l : 0),
      y: e.y + k1 + o * S1 + td / 2,
      dx: p ? 1 : -1,
      dy: 0
    };
  }
  const a = r.y >= e.y;
  return {
    x: s + l / 2,
    y: e.y + w1 + (a ? td : 0),
    dx: 0,
    dy: a ? 1 : -1
  };
}
function $1(e, t, n) {
  return n === "ttb" ? {
    x: e.x + la / 2,
    y: e.y,
    dx: 0,
    dy: -1
  } : {
    x: e.x,
    y: e.y + sa / 2,
    dx: -1,
    dy: 0
  };
}
function P1(e, t) {
  return t === "ttb" ? {
    x: e.x + la / 2,
    y: e.y + sa,
    dx: 0,
    dy: 1
  } : {
    x: e.x + la,
    y: e.y + sa / 2,
    dx: 1,
    dy: 0
  };
}
function sd(e) {
  return Math.min(j1, Math.max(34, e.length * z1 + E1));
}
function R1(e) {
  return e.name === "main" ? `▶️ 𝒇 ${e.name}` : `𝒇 ${e.name}`;
}
function _1({
  files: e,
  onFilesChange: t,
  nodeLayouts: n = [],
  onLayoutChange: r,
  initialZoom: i = 1,
  onZoomChange: o,
  showLanguageSelector: s = !0,
  nativeBindingHost: l
}) {
  return /* @__PURE__ */ u.jsx(u1, { children: /* @__PURE__ */ u.jsx(
    I1,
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
function ld({
  capabilities: e,
  destinationFiles: t,
  onConfirm: n,
  onCancel: r
}) {
  const i = e.find((d) => d.enabled), [o, s] = x.useState((i == null ? void 0 : i.language) ?? "js"), [l, a] = x.useState("nativeFunction"), [c, f] = x.useState("int n"), [p, m] = x.useState("int"), [g, b] = x.useState(t[0] ?? "main.bal"), k = e.find((d) => d.language === o), C = !!(k != null && k.enabled) && /^[A-Za-z_][A-Za-z0-9_]*$/.test(l.trim());
  return /* @__PURE__ */ u.jsx(
    "div",
    {
      style: { position: "fixed", inset: 0, background: "rgba(0,0,0,0.38)", zIndex: 1e3, display: "flex", alignItems: "center", justifyContent: "center" },
      onMouseDown: (d) => {
        d.target === d.currentTarget && r();
      },
      children: /* @__PURE__ */ u.jsxs("div", { style: { width: 420, maxWidth: "92vw", background: "var(--bviz-surface)", color: "var(--bviz-ink)", border: "1px solid var(--bviz-border)", borderRadius: 10, padding: 18, boxShadow: "0 12px 40px rgba(0,0,0,0.24)", fontFamily: "system-ui, sans-serif", display: "flex", flexDirection: "column", gap: 12 }, children: [
        /* @__PURE__ */ u.jsx("div", { style: { fontWeight: 700, fontSize: 15 }, children: "Add Native Binding" }),
        /* @__PURE__ */ u.jsx("label", { style: Pr, children: "Language" }),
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
        /* @__PURE__ */ u.jsx("label", { style: Pr, children: "Function name" }),
        /* @__PURE__ */ u.jsx("input", { style: to, value: l, onChange: (d) => a(d.target.value) }),
        /* @__PURE__ */ u.jsx("label", { style: Pr, children: "Parameters" }),
        /* @__PURE__ */ u.jsx("input", { style: to, value: c, onChange: (d) => f(d.target.value), placeholder: "int n" }),
        /* @__PURE__ */ u.jsx("label", { style: Pr, children: "Return type" }),
        /* @__PURE__ */ u.jsx("input", { style: to, value: p, onChange: (d) => m(d.target.value), placeholder: "int or ()" }),
        /* @__PURE__ */ u.jsx("label", { style: Pr, children: "Ballerina file" }),
        /* @__PURE__ */ u.jsx("select", { style: to, value: g, onChange: (d) => b(d.target.value), children: t.map((d) => /* @__PURE__ */ u.jsx("option", { value: d, children: d }, d)) }),
        k && !k.enabled && /* @__PURE__ */ u.jsx("div", { style: { fontSize: 12, color: "var(--bviz-ink-muted)" }, children: k.reason }),
        /* @__PURE__ */ u.jsxs("div", { style: { display: "flex", justifyContent: "flex-end", gap: 8, marginTop: 4 }, children: [
          /* @__PURE__ */ u.jsx("button", { type: "button", style: ad, onClick: r, children: "Cancel" }),
          /* @__PURE__ */ u.jsx(
            "button",
            {
              type: "button",
              style: { ...ad, background: C ? "var(--bviz-accent)" : "var(--bviz-surface-alt)", color: C ? "#fff" : "var(--bviz-ink-muted)" },
              disabled: !C,
              onClick: () => n({ language: o, functionName: l.trim(), params: c.trim(), returnType: p.trim(), targetFile: g }),
              children: "Create"
            }
          )
        ] })
      ] })
    }
  );
}
const Pr = {
  fontSize: 11,
  fontWeight: 700,
  color: "var(--bviz-ink-muted)"
}, to = {
  width: "100%",
  boxSizing: "border-box",
  border: "1px solid var(--bviz-border)",
  borderRadius: 7,
  padding: "8px 10px",
  fontSize: 13,
  color: "var(--bviz-ink)",
  background: "var(--bviz-surface)",
  fontFamily: "var(--bviz-mono)"
}, ad = {
  border: "1px solid var(--bviz-border)",
  borderRadius: 7,
  padding: "7px 14px",
  background: "var(--bviz-surface)",
  color: "var(--bviz-ink)",
  cursor: "pointer",
  fontWeight: 700
};
function I1({
  files: e,
  onFilesChange: t,
  nodeLayouts: n = [],
  onLayoutChange: r,
  initialZoom: i = 1,
  onZoomChange: o,
  showLanguageSelector: s,
  nativeBindingHost: l
}) {
  const { icons: a, labels: c } = ln(), [f, p] = x.useState(i), m = x.useRef(i);
  m.current !== i && (m.current = i, p(i));
  const g = x.useCallback((y) => {
    const $ = Math.min(3, Math.max(0.2, parseFloat(y.toFixed(2))));
    p($), o == null || o($);
  }, [o]), b = () => g(f + 0.1), k = () => g(f - 0.1), [C, d] = x.useState(!1), h = x.useRef(null);
  x.useEffect(() => {
    if (!C) return;
    const y = ($) => {
      h.current && !h.current.contains($.target) && d(!1);
    };
    return document.addEventListener("mousedown", y), () => document.removeEventListener("mousedown", y);
  }, [C]);
  const v = [0.5, 0.75, 1, 1.25, 1.5, 2], z = x.useRef(null), [j, E] = x.useState(!1), w = x.useCallback((y) => {
    var Y, X;
    const $ = y.target;
    if ((Y = $.closest) != null && Y.call($, ".mv2-no-drag") || (X = $.closest) != null && X.call($, "button")) return;
    const H = cn.current;
    H && (H.setPointerCapture(y.pointerId), z.current = { startX: y.clientX, startY: y.clientY, origScrollX: H.scrollLeft, origScrollY: H.scrollTop }, E(!0), y.preventDefault());
  }, []), N = x.useCallback((y) => {
    if (!z.current) return;
    const $ = cn.current;
    $ && ($.scrollLeft = z.current.origScrollX - (y.clientX - z.current.startX), $.scrollTop = z.current.origScrollY - (y.clientY - z.current.startY));
  }, []), S = x.useCallback(() => {
    z.current = null, E(!1);
  }, []), T = x.useCallback((y) => {
    if (!y.ctrlKey && !y.metaKey) return;
    y.preventDefault();
    const $ = y.deltaY > 0 ? -0.1 : 0.1;
    p((H) => {
      const Y = Math.min(3, Math.max(0.2, parseFloat((H + $).toFixed(2))));
      return o == null || o(Y), Y;
    });
  }, [o]), W = x.useMemo(() => eb(e), [e]), P = x.useRef(e);
  P.current = e;
  const D = x.useMemo(() => {
    if (l) return l;
    if (t)
      return zy(
        () => P.current,
        t,
        () => {
        },
        "web"
      );
  }, [l, t]), V = W.nodes.filter((y) => y.kind === "service"), _ = W.nodes.filter((y) => y.kind === "listener"), I = W.nodes.filter((y) => y.kind === "function"), F = W.nodes.filter((y) => y.kind === "doc"), M = x.useMemo(() => {
    const y = /* @__PURE__ */ new Map();
    for (const $ of I) {
      if (!$.ownerService) continue;
      const H = y.get($.ownerService) ?? [];
      H.push($), y.set($.ownerService, H);
    }
    return y;
  }, [I]), L = I.filter((y) => !y.ownerService), O = x.useMemo(() => {
    const y = /* @__PURE__ */ new Map();
    for (const $ of I) y.set($.id, vi($.body));
    return y;
  }, [I]), R = x.useMemo(() => {
    const y = /* @__PURE__ */ new Map();
    for (const $ of V)
      for (const H of $.attached)
        if (H.source === "named" && H.name) {
          const Y = _.find((X) => X.name === H.name);
          if (Y) {
            const X = y.get(Y.id) ?? [];
            X.push($), y.set(Y.id, X);
          }
        }
    return y;
  }, [V, _]), B = x.useMemo(() => {
    const y = /* @__PURE__ */ new Set();
    for (const $ of R.values()) for (const H of $) y.add(H.id);
    return y;
  }, [R]), Q = V.filter((y) => !B.has(y.id)), K = e.find((y) => /^readme\.md$/i.test(y.path.replace(/^.*\//, ""))), J = e.find((y) => /^ballerina\.toml$/i.test(y.path.replace(/^.*\//, ""))), je = K ? F.filter((y) => y.path !== K.path) : F, ee = V.length === 0 && _.length === 0 && I.length === 0 && F.length === 0, ie = x.useRef(new Set(n.filter((y) => y.collapsed).map((y) => y.id))), fe = x.useRef(new Set(n.filter((y) => y.hidden).map((y) => y.id))), bt = x.useRef(new Map(n.filter((y) => y.orientation).map((y) => [y.id, y.orientation]))), [br, Rt] = x.useState(0), ji = n.map((y) => `${y.id}:${y.collapsed ?? 0}:${y.hidden ?? 0}:${y.orientation ?? ""}`).join("|"), fc = x.useRef("");
  fc.current !== ji && (fc.current = ji, ie.current = new Set(n.filter((y) => y.collapsed).map((y) => y.id)), fe.current = new Set(n.filter((y) => y.hidden).map((y) => y.id)), bt.current = new Map(n.filter((y) => y.orientation).map((y) => [y.id, y.orientation])));
  const [_t, Ni] = x.useState(null), an = x.useRef(null), pc = x.useCallback((y) => {
    an.current && clearTimeout(an.current), Ni(y), an.current = setTimeout(() => {
      Ni(null), an.current = null;
    }, 5e3);
  }, []), cn = x.useRef(null), It = x.useMemo(() => {
    const y = [];
    J && y.push("project:Ballerina.toml");
    for (const $ of _) y.push($.id);
    for (const $ of Q) y.push($.id);
    for (const $ of L) y.push($.id);
    for (const $ of F) y.push($.id);
    return y.push("meta:whats-next"), y;
  }, [J, _, Q, L, F]), Ye = x.useMemo(() => {
    const y = new Map(n.map((H) => [H.id, { x: H.x, y: H.y }])), $ = /* @__PURE__ */ new Map();
    return It.forEach((H, Y) => {
      $.set(H, y.get(H) ?? $r(Y));
    }), $;
  }, [It, n]), [gs, hc] = x.useState(/* @__PURE__ */ new Map()), vs = x.useMemo(() => {
    if (gs.size === 0) return Ye;
    const y = new Map(Ye);
    for (const [$, H] of gs) y.set($, H);
    return y;
  }, [Ye, gs]), at = x.useCallback((y, $, H) => {
    if (!r) return;
    const Y = H ?? Ye, X = It.map((oe, $e) => {
      const Ae = Y.get(oe) ?? $r($e);
      return {
        id: oe,
        x: Ae.x,
        y: Ae.y,
        collapsed: y.has(oe) || void 0,
        hidden: $.has(oe) || void 0,
        orientation: bt.current.get(oe)
      };
    });
    r(X);
  }, [r, It, Ye]), Ah = x.useCallback((y, $, H) => {
    hc((X) => {
      if (!X.has(y)) return X;
      const oe = new Map(X);
      return oe.delete(y), oe;
    });
    const Y = new Map(Ye);
    Y.set(y, { x: $, y: H }), at(ie.current, fe.current, Y);
  }, [at, Ye]), Oh = x.useCallback((y, $, H) => {
    hc((Y) => {
      const X = Y.get(y);
      if (X && X.x === $ && X.y === H) return Y;
      const oe = new Map(Y);
      return oe.set(y, { x: $, y: H }), oe;
    });
  }, []), Wh = x.useCallback((y, $) => {
    const H = new Set(ie.current);
    $ ? H.add(y) : H.delete(y), ie.current = H, Rt((Y) => Y + 1), at(H, fe.current);
  }, [at]), Bh = x.useCallback((y) => {
    const $ = new Set(fe.current);
    $.add(y), fe.current = $, Rt((H) => H + 1), Ni((H) => H === y ? null : H), at(ie.current, $);
  }, [at]), Fh = x.useCallback((y) => {
    const $ = new Set(fe.current);
    $.delete(y), fe.current = $, Rt((H) => H + 1), Ni(null), an.current && (clearTimeout(an.current), an.current = null), at(ie.current, $);
  }, [at]), Hh = x.useCallback((y, $) => {
    const H = new Map(bt.current);
    $ === "ltr" ? H.delete(y) : H.set(y, $), bt.current = H, Rt((Y) => Y + 1), at(ie.current, fe.current);
  }, [at]), mc = x.useCallback((y) => {
    const $ = Ye.get(y);
    !$ || !cn.current || cn.current.scrollTo({ left: Math.max(0, $.x * f - 80), top: Math.max(0, $.y * f - 80), behavior: "smooth" });
  }, [Ye, f]), Uh = x.useCallback(() => {
    if (!cn.current || Ye.size === 0) return;
    const y = It.filter((Oe) => !fe.current.has(Oe));
    if (y.length === 0) return;
    const $ = y.map((Oe, Yh) => Ye.get(Oe) ?? $r(Yh)), H = Math.min(...$.map((Oe) => Oe.x)), Y = Math.min(...$.map((Oe) => Oe.y)), X = Math.max(...$.map((Oe) => Oe.x + 320)), oe = Math.max(...$.map((Oe) => Oe.y + 220)), $e = cn.current, Ae = $e.clientWidth - 32, le = $e.clientHeight - 36 - 32, ks = Math.min(3, Math.max(0.2, Math.min(Ae / (X - H), le / (oe - Y)))), $n = parseFloat(ks.toFixed(2));
    p($n), o == null || o($n), setTimeout(() => {
      $e.scrollTo({ left: Math.max(0, H * $n - 16), top: Math.max(0, Y * $n - 16), behavior: "smooth" });
    }, 50);
  }, [Ye, It, o]), Vh = x.useCallback((y, $) => {
    $ && pc(y), mc(y);
  }, [pc, mc]), Kh = x.useMemo(() => {
    const y = [], $ = fn("project-toml");
    J && y.push({ id: "project:Ballerina.toml", label: ($ == null ? void 0 : $.navLabel(J)) ?? "⚙️ Project Configuration", category: ($ == null ? void 0 : $.navCategory) ?? "Project", hidden: fe.current.has("project:Ballerina.toml") });
    const H = fn("listener");
    for (const le of _) y.push({ id: le.id, label: (H == null ? void 0 : H.navLabel(le)) ?? `🔊 ${le.name ?? "listener"}`, category: (H == null ? void 0 : H.navCategory) ?? "Listeners", hidden: fe.current.has(le.id) });
    const Y = fn("service");
    for (const le of Q) y.push({ id: le.id, label: (Y == null ? void 0 : Y.navLabel(le)) ?? `🔌 /${le.basePath}`, category: (Y == null ? void 0 : Y.navCategory) ?? "Services", hidden: fe.current.has(le.id) });
    const X = fn("function");
    for (const le of L) y.push({ id: le.id, label: (X == null ? void 0 : X.navLabel(le)) ?? `⚙️ ${le.name}`, category: (X == null ? void 0 : X.navCategory) ?? "Business Logic", hidden: fe.current.has(le.id) });
    const oe = fn("doc");
    for (const le of je) y.push({ id: le.id, label: (oe == null ? void 0 : oe.navLabel(le)) ?? `📄 ${le.title}`, category: (oe == null ? void 0 : oe.navCategory) ?? "Docs", hidden: fe.current.has(le.id) });
    const $e = fn("readme");
    K && y.push({ id: `doc:${K.path}`, label: ($e == null ? void 0 : $e.navLabel(K)) ?? `📖 ${K.path.replace(/^.*\//, "")}`, category: ($e == null ? void 0 : $e.navCategory) ?? "Docs", hidden: fe.current.has(`doc:${K.path}`) });
    const Ae = fn("whats-next");
    return y.push({ id: "meta:whats-next", label: (Ae == null ? void 0 : Ae.navLabel(null)) ?? "💡 Whats Next", category: (Ae == null ? void 0 : Ae.navCategory) ?? "Meta", hidden: fe.current.has("meta:whats-next") }), y;
  }, [J, _, Q, L, je, K, br]), [ct, ys] = x.useState(null), [gc, xr] = x.useState(!1), Mi = x.useMemo(
    () => (D == null ? void 0 : D.getNativeBindingCapabilities()) ?? [],
    [D]
  ), Qh = (y, $) => {
    !t || !(ct != null && ct.desc.addWizard) || (t(ct.desc.addWizard.stubGenerator(e, y, $)), ys(null));
  }, vc = x.useMemo(
    () => Cb().filter((y) => y.addWizard).map((y) => ({
      kind: y.kind,
      buttonLabel: y.addWizard.buttonLabel,
      buttonTooltip: y.addWizard.buttonTooltip,
      onAdd: t ? () => ys({ desc: y }) : void 0
    })),
    // Registry is stable at runtime — only re-build when onFilesChange identity changes.
    // eslint-disable-next-line react-hooks/exhaustive-deps
    [t]
  ), pe = ct == null ? void 0 : ct.desc.addWizard, yc = x.useMemo(() => {
    if (!(pe != null && pe.showDestination)) return [];
    const y = e.filter((H) => /\.bal$/i.test(H.path)).map((H) => H.path), $ = "function.bal";
    return y.includes($) ? [$, ...y.filter((H) => H !== $)] : [$, ...y];
  }, [pe == null ? void 0 : pe.showDestination, e]), bc = x.useMemo(() => {
    const y = e.filter((H) => /\.bal$/i.test(H.path)).map((H) => H.path), $ = y.includes("functions.bal") ? "functions.bal" : y.includes("main.bal") ? "main.bal" : y[0];
    return $ ? [$, ...y.filter((H) => H !== $)] : ["main.bal"];
  }, [e]), xc = x.useCallback(async (y) => {
    if (!D) return;
    const $ = await D.createNativeBinding(y);
    xr(!1), D.openNativeBindingSource($.nativeSourcePath);
  }, [D]), Li = pe ? {
    title: pe.dialogTitle,
    label: pe.inputLabel,
    labelExample: pe.inputMode === "describe" && pe.placeholder ? `e.g. ${pe.placeholder}` : void 0,
    defaultValue: pe.computeDefault && pe.computeDefault(e) || pe.defaultValue,
    placeholder: pe.placeholder,
    inputMode: pe.inputMode,
    existingNames: (ct == null ? void 0 : ct.desc.kind) === "function" ? Lb(e) : [],
    namingHelp: pe.inputMode === "describe" ? `Keep it short and descriptive. Use lowercase words separated by spaces — they'll become camelCase automatically. Avoid abbreviations. Numbers are OK at the end (e.g. "step 2"). Special characters will be escaped.` : void 0,
    namingHelpTitle: pe.inputMode === "describe" ? "Naming best practices" : void 0,
    destinationFiles: yc,
    defaultDestination: yc[0],
    destinationHelp: pe.showDestination ? "Select the file to which this function will be added. By default, it will be added to function.bal. If you want to organize your code, you can do so from the Source View." : void 0,
    onConfirm: Qh,
    onCancel: () => ys(null)
  } : null, un = { onDragEnd: Ah, onDrag: Oh, onCollapse: Wh, onOrientationChange: Hh, onHide: Bh, onShow: Fh };
  if (ee)
    return /* @__PURE__ */ u.jsxs("div", { style: { ...ed, position: "relative" }, children: [
      /* @__PURE__ */ u.jsxs("div", { style: { ...h1, justifyContent: "center", paddingTop: 16, padding: 24 }, children: [
        J && /* @__PURE__ */ u.jsx(Gu, { file: J }),
        K && /* @__PURE__ */ u.jsx(Xu, { file: K }),
        /* @__PURE__ */ u.jsx(
          Zu,
          {
            wizards: vc,
            nativeCapabilities: Mi,
            onAddNativeBinding: D ? () => xr(!0) : void 0
          }
        )
      ] }),
      /* @__PURE__ */ u.jsx(qu, {}),
      Li && /* @__PURE__ */ u.jsx(Yu, { ...Li }),
      gc && D && /* @__PURE__ */ u.jsx(
        ld,
        {
          capabilities: Mi,
          destinationFiles: bc,
          onConfirm: xc,
          onCancel: () => xr(!1)
        }
      )
    ] });
  const bs = Math.max(
    ...It.map((y, $) => (vs.get(y) ?? $r($)).y + 240),
    700
  ), xs = Math.max(
    ...It.map((y, $) => (vs.get(y) ?? $r($)).x + vh),
    1e3
  ), xt = (y) => vs.get(y) ?? { x: 0, y: 0 }, wt = (y) => !fe.current.has(y) || _t === y, ws = bt.current, wc = new Map(I.map((y) => [y.id, y.ownerService ?? y.id])), kc = W.edges.filter((y) => y.kind === "call").map((y) => ({
    id: `${y.from}->${y.to}`,
    fromFunction: y.from,
    statementIndex: y.statementIndex,
    from: wc.get(y.from),
    to: wc.get(y.to)
  })).filter(
    (y) => !!(y.from && y.to && y.from !== y.to && wt(y.from) && wt(y.to))
  );
  return /* @__PURE__ */ u.jsxs("div", { style: { ...ed, padding: 0, overflow: "hidden", display: "flex", flexDirection: "column" }, children: [
    /* @__PURE__ */ u.jsxs("div", { style: x1, children: [
      /* @__PURE__ */ u.jsx(Db, { items: Kh, onNavigate: Vh }),
      /* @__PURE__ */ u.jsx("div", { style: { flex: 1 } }),
      /* @__PURE__ */ u.jsx("button", { type: "button", style: eo, onClick: k, title: c.zoomOut, children: a.zoomOut }),
      /* @__PURE__ */ u.jsxs("div", { ref: h, style: { position: "relative" }, children: [
        /* @__PURE__ */ u.jsxs(
          "button",
          {
            type: "button",
            style: { ...eo, minWidth: 44, textAlign: "center", fontVariantNumeric: "tabular-nums", cursor: "pointer" },
            onClick: () => d((y) => !y),
            title: "Choose zoom level",
            children: [
              Math.round(f * 100),
              "%"
            ]
          }
        ),
        C && /* @__PURE__ */ u.jsx("div", { style: {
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
        }, children: v.map((y) => /* @__PURE__ */ u.jsxs(
          "button",
          {
            type: "button",
            style: { display: "block", width: "100%", padding: "5px 14px", background: f === y ? "var(--bviz-surface-alt)" : "transparent", border: "none", textAlign: "left", cursor: "pointer", color: "var(--bviz-ink)", fontFamily: "inherit", fontSize: 12, fontWeight: f === y ? 700 : 400 },
            onClick: () => {
              g(y), d(!1);
            },
            children: [
              Math.round(y * 100),
              "%",
              y === 1 ? " (100%)" : ""
            ]
          },
          y
        )) })
      ] }),
      /* @__PURE__ */ u.jsx("button", { type: "button", style: eo, onClick: b, title: c.zoomIn, children: a.zoomIn }),
      /* @__PURE__ */ u.jsx("button", { type: "button", style: eo, onClick: Uh, title: c.fitToScreen, children: a.fitToScreen }),
      s && /* @__PURE__ */ u.jsx(p1, { style: { marginLeft: 8 } })
    ] }),
    /* @__PURE__ */ u.jsx(
      "div",
      {
        ref: cn,
        style: { flex: 1, overflow: "auto", position: "relative", padding: 24, cursor: j ? "grabbing" : "grab" },
        onPointerDown: w,
        onPointerMove: N,
        onPointerUp: S,
        onPointerCancel: S,
        onWheel: T,
        children: /* @__PURE__ */ u.jsxs("div", { style: {
          position: "relative",
          minHeight: bs * f,
          minWidth: xs * f,
          transform: `scale(${f})`,
          transformOrigin: "top left"
        }, children: [
          J && wt("project:Ballerina.toml") && (() => {
            const y = "project:Ballerina.toml", $ = xt(y);
            return /* @__PURE__ */ u.jsx(
              pn,
              {
                nodeId: y,
                x: $.x,
                y: $.y,
                label: "⚙️ Project Configuration",
                initialCollapsed: ie.current.has(y),
                isPeeking: _t === y,
                canDelete: !1,
                accentColor: "#1976d2",
                ...un,
                children: /* @__PURE__ */ u.jsx(Gu, { file: J, compact: !0 })
              },
              y
            );
          })(),
          _.map((y) => {
            if (!wt(y.id)) return null;
            const $ = xt(y.id), H = R.get(y.id) ?? [];
            return /* @__PURE__ */ u.jsx(
              pn,
              {
                nodeId: y.id,
                x: $.x,
                y: $.y,
                label: `🔊 ${y.name ?? "listener"}`,
                initialCollapsed: ie.current.has(y.id),
                isPeeking: _t === y.id,
                accentColor: "var(--bviz-accent)",
                ...un,
                children: /* @__PURE__ */ u.jsxs("div", { style: m1, children: [
                  /* @__PURE__ */ u.jsx(Vb, { node: y, compact: !0 }),
                  H.length > 0 && /* @__PURE__ */ u.jsxs(u.Fragment, { children: [
                    /* @__PURE__ */ u.jsx("div", { style: g1, children: /* @__PURE__ */ u.jsxs("div", { style: v1, children: [
                      /* @__PURE__ */ u.jsx("div", { style: y1 }),
                      /* @__PURE__ */ u.jsx("div", { style: b1 })
                    ] }) }),
                    /* @__PURE__ */ u.jsx("div", { style: { display: "flex", flexDirection: "column", gap: 16 }, children: H.map((Y) => /* @__PURE__ */ u.jsx(Ju, { node: Y, methods: M.get(Y.id) ?? [], compact: !0 }, Y.id)) })
                  ] })
                ] })
              },
              y.id
            );
          }),
          Q.map((y) => {
            if (!wt(y.id)) return null;
            const $ = xt(y.id);
            return /* @__PURE__ */ u.jsx(
              pn,
              {
                nodeId: y.id,
                x: $.x,
                y: $.y,
                label: `🔌 /${y.basePath}`,
                initialCollapsed: ie.current.has(y.id),
                isPeeking: _t === y.id,
                accentColor: "var(--bviz-accent)",
                ...un,
                children: /* @__PURE__ */ u.jsx(Ju, { node: y, methods: M.get(y.id) ?? [], compact: !0 })
              },
              y.id
            );
          }),
          L.map((y) => {
            if (!wt(y.id)) return null;
            const $ = xt(y.id), H = nl(ws, y.id);
            return /* @__PURE__ */ u.jsx(
              pn,
              {
                nodeId: y.id,
                x: $.x,
                y: $.y,
                label: R1(y),
                initialCollapsed: ie.current.has(y.id),
                isPeeking: _t === y.id,
                orientation: y.external ? void 0 : H,
                ...un,
                children: /* @__PURE__ */ u.jsx(
                  t1,
                  {
                    node: y,
                    statements: O.get(y.id) ?? [],
                    compact: !0,
                    orientation: H,
                    onOpenNativeSource: D ? (Y) => D.openNativeBindingSource(Y) : void 0
                  }
                )
              },
              y.id
            );
          }),
          je.map((y) => {
            if (!wt(y.id)) return null;
            const $ = xt(y.id);
            return /* @__PURE__ */ u.jsx(
              pn,
              {
                nodeId: y.id,
                x: $.x,
                y: $.y,
                label: `📄 ${y.title}`,
                initialCollapsed: ie.current.has(y.id),
                isPeeking: _t === y.id,
                accentColor: "#c8a000",
                ...un,
                children: /* @__PURE__ */ u.jsx(l1, { node: y, compact: !0 })
              },
              y.id
            );
          }),
          K && (() => {
            const y = `doc:${K.path}`;
            if (!wt(y)) return null;
            const $ = xt(y);
            return /* @__PURE__ */ u.jsx(
              pn,
              {
                nodeId: y,
                x: $.x,
                y: $.y,
                label: `📖 ${K.path.replace(/^.*\//, "")}`,
                initialCollapsed: ie.current.has(y),
                isPeeking: _t === y,
                accentColor: "#c8a000",
                ...un,
                children: /* @__PURE__ */ u.jsx(Xu, { file: K, compact: !0 })
              },
              y
            );
          })(),
          (() => {
            const y = "meta:whats-next";
            if (!wt(y)) return null;
            const $ = xt(y);
            return /* @__PURE__ */ u.jsx(
              pn,
              {
                nodeId: y,
                x: $.x,
                y: $.y,
                label: "💡 Whats Next",
                initialCollapsed: ie.current.has(y),
                isPeeking: _t === y,
                canDelete: !1,
                accentColor: "#43a047",
                ...un,
                children: /* @__PURE__ */ u.jsx(
                  Zu,
                  {
                    wizards: vc,
                    nativeCapabilities: Mi,
                    onAddNativeBinding: D ? () => xr(!0) : void 0,
                    compact: !0
                  }
                )
              },
              y
            );
          })(),
          kc.length > 0 && /* @__PURE__ */ u.jsxs(
            "svg",
            {
              width: xs,
              height: bs,
              viewBox: `0 0 ${xs} ${bs}`,
              style: { position: "absolute", inset: 0, overflow: "visible", pointerEvents: "none", zIndex: 20 },
              "aria-hidden": "true",
              children: [
                /* @__PURE__ */ u.jsxs("defs", { children: [
                  /* @__PURE__ */ u.jsx("marker", { id: "bviz-call-arrow", viewBox: "0 0 8 8", refX: "7", refY: "4", markerWidth: "7", markerHeight: "7", orient: "auto", children: /* @__PURE__ */ u.jsx("path", { d: "M 0 0 L 8 4 L 0 8 z", fill: "#7c8aa5" }) }),
                  /* @__PURE__ */ u.jsx("marker", { id: "bviz-call-return-arrow", viewBox: "0 0 8 8", refX: "7", refY: "4", markerWidth: "6", markerHeight: "6", orient: "auto", children: /* @__PURE__ */ u.jsx("path", { d: "M 0 0 L 8 4 L 0 8 z", fill: "#c1cad8" }) })
                ] }),
                kc.map((y) => {
                  const $ = xt(y.from), H = xt(y.to), Y = nl(ws, y.fromFunction), X = nl(ws, y.to), oe = T1($, O.get(y.fromFunction) ?? [], y.statementIndex, H, Y), $e = $1(H, oe, X), Ae = od(oe, $e), le = P1(H, X), [ks, $n] = L1(le, oe, M1), Oe = od(ks, $n);
                  return /* @__PURE__ */ u.jsxs("g", { children: [
                    /* @__PURE__ */ u.jsx(
                      "path",
                      {
                        d: Ae,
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
                        d: Oe,
                        fill: "none",
                        stroke: "#c1cad8",
                        strokeWidth: 1.2,
                        strokeDasharray: "1 5 10 5",
                        strokeLinecap: "round",
                        markerEnd: "url(#bviz-call-return-arrow)",
                        opacity: 0.92
                      }
                    )
                  ] }, y.id);
                })
              ]
            }
          )
        ] })
      }
    ),
    /* @__PURE__ */ u.jsx(qu, {}),
    Li && /* @__PURE__ */ u.jsx(Yu, { ...Li }),
    gc && D && /* @__PURE__ */ u.jsx(
      ld,
      {
        capabilities: Mi,
        destinationFiles: bc,
        onConfirm: xc,
        onCancel: () => xr(!1)
      }
    )
  ] });
}
const D1 = "demo/app", Ko = "main.bal";
let rl = null;
function Qo() {
  return rl || (rl = nh()), rl;
}
function Yo(e, t) {
  const n = Vo(e.open(D1, JSON.stringify({ [Ko]: t })));
  if ("error" in n) return n.error;
  const i = JSON.parse(e.notifications()).filter((o) => o.method === "diagnostics" && o.params.file === Ko);
  return i.length ? i[i.length - 1].params.diagnostics : [];
}
const A1 = [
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
function O1(e, t) {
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
  for (const a of A1)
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
const W1 = {
  async helpers(e, t, n) {
    const r = await Qo();
    if (!r) return { helpers: [] };
    const i = Yo(r, e);
    if (!Array.isArray(i)) throw new Error(i.message);
    const o = Vo(r.handle("editor.helpers", JSON.stringify({ file: Ko, lines: t, fixes: n })));
    if ("error" in o) throw new Error(o.error.message);
    return o.result;
  },
  async query(e, t, n) {
    const r = await Qo();
    if (!r) throw new Error("the engine wasm failed to load");
    const i = Yo(r, e);
    if (!Array.isArray(i)) throw new Error(i.message);
    const o = Vo(r.handle(t, JSON.stringify({ ...n, file: Ko })));
    if ("error" in o) throw new Error(o.error.message);
    return o.result;
  }
};
async function yh(e) {
  const t = await Qo();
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
    const n = Yo(t, e);
    if (!Array.isArray(n))
      return { valid: !1, errors: [], errorCount: 0, warningCount: 0, semanticRan: !1, loadError: n.message };
    const r = n.map(F1), i = O1(e, r), o = i.filter((l) => l.severity === "error").length, s = i.filter((l) => l.severity === "warning").length;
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
async function B1(e) {
  const t = await Qo();
  if (!t)
    return { output: "", error: null, loadError: "Interpreter not available (engine WASM failed to load)." };
  try {
    const n = Yo(t, e);
    if (!Array.isArray(n)) return { output: "", error: n.message };
    const r = Vo(t.handle("program.run", JSON.stringify({ timeoutMs: 1e4 })));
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
function F1(e) {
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
function cd(e, t) {
  (t == null || t > e.length) && (t = e.length);
  for (var n = 0, r = Array(t); n < t; n++) r[n] = e[n];
  return r;
}
function H1(e) {
  if (Array.isArray(e)) return e;
}
function U1(e, t, n) {
  return (t = X1(t)) in e ? Object.defineProperty(e, t, {
    value: n,
    enumerable: !0,
    configurable: !0,
    writable: !0
  }) : e[t] = n, e;
}
function V1(e, t) {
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
function K1() {
  throw new TypeError(`Invalid attempt to destructure non-iterable instance.
In order to be iterable, non-array objects must have a [Symbol.iterator]() method.`);
}
function ud(e, t) {
  var n = Object.keys(e);
  if (Object.getOwnPropertySymbols) {
    var r = Object.getOwnPropertySymbols(e);
    t && (r = r.filter(function(i) {
      return Object.getOwnPropertyDescriptor(e, i).enumerable;
    })), n.push.apply(n, r);
  }
  return n;
}
function dd(e) {
  for (var t = 1; t < arguments.length; t++) {
    var n = arguments[t] != null ? arguments[t] : {};
    t % 2 ? ud(Object(n), !0).forEach(function(r) {
      U1(e, r, n[r]);
    }) : Object.getOwnPropertyDescriptors ? Object.defineProperties(e, Object.getOwnPropertyDescriptors(n)) : ud(Object(n)).forEach(function(r) {
      Object.defineProperty(e, r, Object.getOwnPropertyDescriptor(n, r));
    });
  }
  return e;
}
function Q1(e, t) {
  if (e == null) return {};
  var n, r, i = Y1(e, t);
  if (Object.getOwnPropertySymbols) {
    var o = Object.getOwnPropertySymbols(e);
    for (r = 0; r < o.length; r++) n = o[r], t.indexOf(n) === -1 && {}.propertyIsEnumerable.call(e, n) && (i[n] = e[n]);
  }
  return i;
}
function Y1(e, t) {
  if (e == null) return {};
  var n = {};
  for (var r in e) if ({}.hasOwnProperty.call(e, r)) {
    if (t.indexOf(r) !== -1) continue;
    n[r] = e[r];
  }
  return n;
}
function q1(e, t) {
  return H1(e) || V1(e, t) || Z1(e, t) || K1();
}
function G1(e, t) {
  if (typeof e != "object" || !e) return e;
  var n = e[Symbol.toPrimitive];
  if (n !== void 0) {
    var r = n.call(e, t);
    if (typeof r != "object") return r;
    throw new TypeError("@@toPrimitive must return a primitive value.");
  }
  return (t === "string" ? String : Number)(e);
}
function X1(e) {
  var t = G1(e, "string");
  return typeof t == "symbol" ? t : t + "";
}
function Z1(e, t) {
  if (e) {
    if (typeof e == "string") return cd(e, t);
    var n = {}.toString.call(e).slice(8, -1);
    return n === "Object" && e.constructor && (n = e.constructor.name), n === "Map" || n === "Set" ? Array.from(e) : n === "Arguments" || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(n) ? cd(e, t) : void 0;
  }
}
function J1(e, t, n) {
  return t in e ? Object.defineProperty(e, t, {
    value: n,
    enumerable: !0,
    configurable: !0,
    writable: !0
  }) : e[t] = n, e;
}
function fd(e, t) {
  var n = Object.keys(e);
  if (Object.getOwnPropertySymbols) {
    var r = Object.getOwnPropertySymbols(e);
    t && (r = r.filter(function(i) {
      return Object.getOwnPropertyDescriptor(e, i).enumerable;
    })), n.push.apply(n, r);
  }
  return n;
}
function pd(e) {
  for (var t = 1; t < arguments.length; t++) {
    var n = arguments[t] != null ? arguments[t] : {};
    t % 2 ? fd(Object(n), !0).forEach(function(r) {
      J1(e, r, n[r]);
    }) : Object.getOwnPropertyDescriptors ? Object.defineProperties(e, Object.getOwnPropertyDescriptors(n)) : fd(Object(n)).forEach(function(r) {
      Object.defineProperty(e, r, Object.getOwnPropertyDescriptor(n, r));
    });
  }
  return e;
}
function ex() {
  for (var e = arguments.length, t = new Array(e), n = 0; n < e; n++)
    t[n] = arguments[n];
  return function(r) {
    return t.reduceRight(function(i, o) {
      return o(i);
    }, r);
  };
}
function Wr(e) {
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
function qo(e) {
  return {}.toString.call(e).includes("Object");
}
function tx(e) {
  return !Object.keys(e).length;
}
function bi(e) {
  return typeof e == "function";
}
function nx(e, t) {
  return Object.prototype.hasOwnProperty.call(e, t);
}
function rx(e, t) {
  return qo(t) || Zt("changeType"), Object.keys(t).some(function(n) {
    return !nx(e, n);
  }) && Zt("changeField"), t;
}
function ix(e) {
  bi(e) || Zt("selectorType");
}
function ox(e) {
  bi(e) || qo(e) || Zt("handlerType"), qo(e) && Object.values(e).some(function(t) {
    return !bi(t);
  }) && Zt("handlersType");
}
function sx(e) {
  e || Zt("initialIsRequired"), qo(e) || Zt("initialType"), tx(e) && Zt("initialContent");
}
function lx(e, t) {
  throw new Error(e[t] || e.default);
}
var ax = {
  initialIsRequired: "initial state is required",
  initialType: "initial state should be an object",
  initialContent: "initial state shouldn't be an empty object",
  handlerType: "handler should be an object or a function",
  handlersType: "all handlers should be a functions",
  selectorType: "selector should be a function",
  changeType: "provided value of changes should be an object",
  changeField: 'it seams you want to change a field in the state which is not specified in the "initial" state',
  default: "an unknown error accured in `state-local` package"
}, Zt = Wr(lx)(ax), no = {
  changes: rx,
  selector: ix,
  handler: ox,
  initial: sx
};
function cx(e) {
  var t = arguments.length > 1 && arguments[1] !== void 0 ? arguments[1] : {};
  no.initial(e), no.handler(t);
  var n = {
    current: e
  }, r = Wr(fx)(n, t), i = Wr(dx)(n), o = Wr(no.changes)(e), s = Wr(ux)(n);
  function l() {
    var c = arguments.length > 0 && arguments[0] !== void 0 ? arguments[0] : function(f) {
      return f;
    };
    return no.selector(c), c(n.current);
  }
  function a(c) {
    ex(r, i, o, s)(c);
  }
  return [l, a];
}
function ux(e, t) {
  return bi(t) ? t(e.current) : t;
}
function dx(e, t) {
  return e.current = pd(pd({}, e.current), t), t;
}
function fx(e, t, n) {
  return bi(t) ? t(e.current) : Object.keys(n).forEach(function(r) {
    var i;
    return (i = t[r]) === null || i === void 0 ? void 0 : i.call(t, e.current[r]);
  }), n;
}
var px = {
  create: cx
}, hx = {
  paths: {
    vs: "https://cdn.jsdelivr.net/npm/monaco-editor@0.55.1/min/vs"
  }
};
function mx(e) {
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
function gx(e) {
  return {}.toString.call(e).includes("Object");
}
function vx(e) {
  return e || hd("configIsRequired"), gx(e) || hd("configType"), e.urls ? (yx(), {
    paths: {
      vs: e.urls.monacoBase
    }
  }) : e;
}
function yx() {
  console.warn(bh.deprecation);
}
function bx(e, t) {
  throw new Error(e[t] || e.default);
}
var bh = {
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
}, hd = mx(bx)(bh), xx = {
  config: vx
}, wx = function() {
  for (var t = arguments.length, n = new Array(t), r = 0; r < t; r++)
    n[r] = arguments[r];
  return function(i) {
    return n.reduceRight(function(o, s) {
      return s(o);
    }, i);
  };
};
function xh(e, t) {
  return Object.keys(t).forEach(function(n) {
    t[n] instanceof Object && e[n] && Object.assign(t[n], xh(e[n], t[n]));
  }), dd(dd({}, e), t);
}
var kx = {
  type: "cancelation",
  msg: "operation is manually canceled"
};
function il(e) {
  var t = !1, n = new Promise(function(r, i) {
    e.then(function(o) {
      return t ? i(kx) : r(o);
    }), e.catch(i);
  });
  return n.cancel = function() {
    return t = !0;
  }, n;
}
var Sx = ["monaco"], Cx = px.create({
  config: hx,
  isInitialized: !1,
  resolve: null,
  reject: null,
  monaco: null
}), wh = q1(Cx, 2), zi = wh[0], ms = wh[1];
function Ex(e) {
  var t = xx.config(e), n = t.monaco, r = Q1(t, Sx);
  ms(function(i) {
    return {
      config: xh(i.config, r),
      monaco: n
    };
  });
}
function zx() {
  var e = zi(function(t) {
    var n = t.monaco, r = t.isInitialized, i = t.resolve;
    return {
      monaco: n,
      isInitialized: r,
      resolve: i
    };
  });
  if (!e.isInitialized) {
    if (ms({
      isInitialized: !0
    }), e.monaco)
      return e.resolve(e.monaco), il(ol);
    if (window.monaco && window.monaco.editor)
      return kh(window.monaco), e.resolve(window.monaco), il(ol);
    wx(jx, Mx)(Lx);
  }
  return il(ol);
}
function jx(e) {
  return document.body.appendChild(e);
}
function Nx(e) {
  var t = document.createElement("script");
  return e && (t.src = e), t;
}
function Mx(e) {
  var t = zi(function(r) {
    var i = r.config, o = r.reject;
    return {
      config: i,
      reject: o
    };
  }), n = Nx("".concat(t.config.paths.vs, "/loader.js"));
  return n.onload = function() {
    return e();
  }, n.onerror = t.reject, n;
}
function Lx() {
  var e = zi(function(n) {
    var r = n.config, i = n.resolve, o = n.reject;
    return {
      config: r,
      resolve: i,
      reject: o
    };
  }), t = window.require;
  t.config(e.config), t(["vs/editor/editor.main"], function(n) {
    var r = n.m || n;
    kh(r), e.resolve(r);
  }, function(n) {
    e.reject(n);
  });
}
function kh(e) {
  zi().monaco || ms({
    monaco: e
  });
}
function Tx() {
  return zi(function(e) {
    var t = e.monaco;
    return t;
  });
}
var ol = new Promise(function(e, t) {
  return ms({
    resolve: e,
    reject: t
  });
}), Sh = {
  config: Ex,
  init: zx,
  __getMonacoInstance: Tx
}, $x = { wrapper: { display: "flex", position: "relative", textAlign: "initial" }, fullWidth: { width: "100%" }, hide: { display: "none" } }, sl = $x, Px = { container: { display: "flex", height: "100%", width: "100%", justifyContent: "center", alignItems: "center" } }, Rx = Px;
function _x({ children: e }) {
  return Zn.createElement("div", { style: Rx.container }, e);
}
var Ix = _x, Dx = Ix;
function Ax({ width: e, height: t, isEditorReady: n, loading: r, _ref: i, className: o, wrapperProps: s }) {
  return Zn.createElement("section", { style: { ...sl.wrapper, width: e, height: t }, ...s }, !n && Zn.createElement(Dx, null, r), Zn.createElement("div", { ref: i, style: { ...sl.fullWidth, ...!n && sl.hide }, className: o }));
}
var Ox = Ax, Ch = x.memo(Ox);
function Wx(e) {
  x.useEffect(e, []);
}
var Eh = Wx;
function Bx(e, t, n = !0) {
  let r = x.useRef(!0);
  x.useEffect(r.current || !n ? () => {
    r.current = !1;
  } : e, t);
}
var Fe = Bx;
function Zr() {
}
function Gn(e, t, n, r) {
  return Fx(e, r) || Hx(e, t, n, r);
}
function Fx(e, t) {
  return e.editor.getModel(zh(e, t));
}
function Hx(e, t, n, r) {
  return e.editor.createModel(t, n, r ? zh(e, r) : void 0);
}
function zh(e, t) {
  return e.Uri.parse(t);
}
function Ux({ original: e, modified: t, language: n, originalLanguage: r, modifiedLanguage: i, originalModelPath: o, modifiedModelPath: s, keepCurrentOriginalModel: l = !1, keepCurrentModifiedModel: a = !1, theme: c = "light", loading: f = "Loading...", options: p = {}, height: m = "100%", width: g = "100%", className: b, wrapperProps: k = {}, beforeMount: C = Zr, onMount: d = Zr }) {
  let [h, v] = x.useState(!1), [z, j] = x.useState(!0), E = x.useRef(null), w = x.useRef(null), N = x.useRef(null), S = x.useRef(d), T = x.useRef(C), W = x.useRef(!1);
  Eh(() => {
    let _ = Sh.init();
    return _.then((I) => (w.current = I) && j(!1)).catch((I) => (I == null ? void 0 : I.type) !== "cancelation" && console.error("Monaco initialization: error:", I)), () => E.current ? V() : _.cancel();
  }), Fe(() => {
    if (E.current && w.current) {
      let _ = E.current.getOriginalEditor(), I = Gn(w.current, e || "", r || n || "text", o || "");
      I !== _.getModel() && _.setModel(I);
    }
  }, [o], h), Fe(() => {
    if (E.current && w.current) {
      let _ = E.current.getModifiedEditor(), I = Gn(w.current, t || "", i || n || "text", s || "");
      I !== _.getModel() && _.setModel(I);
    }
  }, [s], h), Fe(() => {
    let _ = E.current.getModifiedEditor();
    _.getOption(w.current.editor.EditorOption.readOnly) ? _.setValue(t || "") : t !== _.getValue() && (_.executeEdits("", [{ range: _.getModel().getFullModelRange(), text: t || "", forceMoveMarkers: !0 }]), _.pushUndoStop());
  }, [t], h), Fe(() => {
    var _, I;
    (I = (_ = E.current) == null ? void 0 : _.getModel()) == null || I.original.setValue(e || "");
  }, [e], h), Fe(() => {
    let { original: _, modified: I } = E.current.getModel();
    w.current.editor.setModelLanguage(_, r || n || "text"), w.current.editor.setModelLanguage(I, i || n || "text");
  }, [n, r, i], h), Fe(() => {
    var _;
    (_ = w.current) == null || _.editor.setTheme(c);
  }, [c], h), Fe(() => {
    var _;
    (_ = E.current) == null || _.updateOptions(p);
  }, [p], h);
  let P = x.useCallback(() => {
    var F;
    if (!w.current) return;
    T.current(w.current);
    let _ = Gn(w.current, e || "", r || n || "text", o || ""), I = Gn(w.current, t || "", i || n || "text", s || "");
    (F = E.current) == null || F.setModel({ original: _, modified: I });
  }, [n, t, i, e, r, o, s]), D = x.useCallback(() => {
    var _;
    !W.current && N.current && (E.current = w.current.editor.createDiffEditor(N.current, { automaticLayout: !0, ...p }), P(), (_ = w.current) == null || _.editor.setTheme(c), v(!0), W.current = !0);
  }, [p, c, P]);
  x.useEffect(() => {
    h && S.current(E.current, w.current);
  }, [h]), x.useEffect(() => {
    !z && !h && D();
  }, [z, h, D]);
  function V() {
    var I, F, M, L;
    let _ = (I = E.current) == null ? void 0 : I.getModel();
    l || ((F = _ == null ? void 0 : _.original) == null || F.dispose()), a || ((M = _ == null ? void 0 : _.modified) == null || M.dispose()), (L = E.current) == null || L.dispose();
  }
  return Zn.createElement(Ch, { width: g, height: m, isEditorReady: h, loading: f, _ref: N, className: b, wrapperProps: k });
}
var Vx = Ux;
x.memo(Vx);
function Kx(e) {
  let t = x.useRef();
  return x.useEffect(() => {
    t.current = e;
  }, [e]), t.current;
}
var Qx = Kx, ro = /* @__PURE__ */ new Map();
function Yx({ defaultValue: e, defaultLanguage: t, defaultPath: n, value: r, language: i, path: o, theme: s = "light", line: l, loading: a = "Loading...", options: c = {}, overrideServices: f = {}, saveViewState: p = !0, keepCurrentModel: m = !1, width: g = "100%", height: b = "100%", className: k, wrapperProps: C = {}, beforeMount: d = Zr, onMount: h = Zr, onChange: v, onValidate: z = Zr }) {
  let [j, E] = x.useState(!1), [w, N] = x.useState(!0), S = x.useRef(null), T = x.useRef(null), W = x.useRef(null), P = x.useRef(h), D = x.useRef(d), V = x.useRef(), _ = x.useRef(r), I = Qx(o), F = x.useRef(!1), M = x.useRef(!1);
  Eh(() => {
    let R = Sh.init();
    return R.then((B) => (S.current = B) && N(!1)).catch((B) => (B == null ? void 0 : B.type) !== "cancelation" && console.error("Monaco initialization: error:", B)), () => T.current ? O() : R.cancel();
  }), Fe(() => {
    var B, Q, K, J;
    let R = Gn(S.current, e || r || "", t || i || "", o || n || "");
    R !== ((B = T.current) == null ? void 0 : B.getModel()) && (p && ro.set(I, (Q = T.current) == null ? void 0 : Q.saveViewState()), (K = T.current) == null || K.setModel(R), p && ((J = T.current) == null || J.restoreViewState(ro.get(o))));
  }, [o], j), Fe(() => {
    var R;
    (R = T.current) == null || R.updateOptions(c);
  }, [c], j), Fe(() => {
    !T.current || r === void 0 || (T.current.getOption(S.current.editor.EditorOption.readOnly) ? T.current.setValue(r) : r !== T.current.getValue() && (M.current = !0, T.current.executeEdits("", [{ range: T.current.getModel().getFullModelRange(), text: r, forceMoveMarkers: !0 }]), T.current.pushUndoStop(), M.current = !1));
  }, [r], j), Fe(() => {
    var B, Q;
    let R = (B = T.current) == null ? void 0 : B.getModel();
    R && i && ((Q = S.current) == null || Q.editor.setModelLanguage(R, i));
  }, [i], j), Fe(() => {
    var R;
    l !== void 0 && ((R = T.current) == null || R.revealLine(l));
  }, [l], j), Fe(() => {
    var R;
    (R = S.current) == null || R.editor.setTheme(s);
  }, [s], j);
  let L = x.useCallback(() => {
    var R;
    if (!(!W.current || !S.current) && !F.current) {
      D.current(S.current);
      let B = o || n, Q = Gn(S.current, r || e || "", t || i || "", B || "");
      T.current = (R = S.current) == null ? void 0 : R.editor.create(W.current, { model: Q, automaticLayout: !0, ...c }, f), p && T.current.restoreViewState(ro.get(B)), S.current.editor.setTheme(s), l !== void 0 && T.current.revealLine(l), E(!0), F.current = !0;
    }
  }, [e, t, n, r, i, o, c, f, p, s, l]);
  x.useEffect(() => {
    j && P.current(T.current, S.current);
  }, [j]), x.useEffect(() => {
    !w && !j && L();
  }, [w, j, L]), _.current = r, x.useEffect(() => {
    var R, B;
    j && v && ((R = V.current) == null || R.dispose(), V.current = (B = T.current) == null ? void 0 : B.onDidChangeModelContent((Q) => {
      M.current || v(T.current.getValue(), Q);
    }));
  }, [j, v]), x.useEffect(() => {
    if (j) {
      let R = S.current.editor.onDidChangeMarkers((B) => {
        var K;
        let Q = (K = T.current.getModel()) == null ? void 0 : K.uri;
        if (Q && B.find((J) => J.path === Q.path)) {
          let J = S.current.editor.getModelMarkers({ resource: Q });
          z == null || z(J);
        }
      });
      return () => {
        R == null || R.dispose();
      };
    }
    return () => {
    };
  }, [j, z]);
  function O() {
    var R, B;
    (R = V.current) == null || R.dispose(), m ? p && ro.set(o, T.current.saveViewState()) : (B = T.current.getModel()) == null || B.dispose(), T.current.dispose();
  }
  return Zn.createElement(Ch, { width: g, height: b, isEditorReady: j, loading: a, _ref: W, className: k, wrapperProps: C });
}
var qx = Yx, Gx = x.memo(qx), Xx = Gx;
const jh = "nb.calls.quick";
function dc() {
  try {
    return localStorage.getItem(jh) === "1";
  } catch {
    return !1;
  }
}
function Zx(e) {
  try {
    localStorage.setItem(jh, e ? "1" : "0");
  } catch {
  }
}
function Nh(e) {
  return e.choices[0].template.replace("{args}", e.params.map((t) => t.value).join(", "));
}
const md = "nb-call-style", Jx = `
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
function Mh() {
  if (document.getElementById(md)) return;
  const e = document.createElement("style");
  e.id = md, e.textContent = Jx, document.head.appendChild(e);
}
function Lh(e, t, n) {
  Mh(), Th(e);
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
    const z = document.createElement("label"), j = document.createElement("span");
    j.textContent = `${v.name} `;
    const E = document.createElement("em");
    E.textContent = v.type, j.appendChild(E);
    const w = document.createElement("input");
    return w.value = v.value, w.dataset.param = v.name, w.spellcheck = !1, z.append(j, w), a.appendChild(z), w;
  }), f = () => t.choices[r].template.replace("{args}", c.map((v) => v.value).join(", ")), p = document.createElement("code");
  p.className = "nb-call-preview";
  const m = () => p.textContent = f(), g = () => {
    l.replaceChildren();
    const v = document.createElement("div");
    v.className = "nb-nav-sec nb-call-sec", v.textContent = "Use the result", l.appendChild(v), t.choices.forEach((z, j) => {
      const E = document.createElement("div");
      E.className = "nb-nav-item" + (j === r ? " nb-sel" : ""), E.setAttribute("role", "option"), E.setAttribute("aria-selected", String(j === r)), E.dataset.choice = z.id;
      const w = document.createElement("span");
      w.className = "nb-nav-name", w.textContent = z.label, E.appendChild(w), E.onmousedown = (N) => N.preventDefault(), E.onclick = () => {
        r = j, g(), m();
      }, l.appendChild(E);
    });
  }, b = document.createElement("label");
  b.className = "nb-call-quick";
  const k = document.createElement("input");
  k.type = "checkbox", k.checked = dc(), k.onchange = () => Zx(k.checked), b.append(k, " Write calls at once next time");
  const C = document.createElement("span");
  C.className = "nb-nav-help", C.textContent = "↑↓ use · Enter write · Esc back";
  const d = document.createElement("button");
  d.type = "button", d.className = "nb-call-write", d.textContent = "Write the call", d.onclick = () => n.onWrite(f()), e.replaceChildren(i, l, ...c.length ? [a] : [], p, d, b, C), g(), m(), a.oninput = m, e.tabIndex = -1, e.onkeydown = (v) => {
    v.key === "ArrowDown" || v.key === "ArrowUp" ? (v.preventDefault(), r = (r + (v.key === "ArrowDown" ? 1 : t.choices.length - 1)) % t.choices.length, g(), m()) : v.key === "Enter" ? (v.preventDefault(), n.onWrite(f())) : v.key === "Escape" && (v.preventDefault(), n.onBack());
  };
  const h = (v) => {
    e.contains(v.relatedTarget) || setTimeout(() => e.isConnected && e.dataset.step === "call" && !e.contains(document.activeElement) && n.onLeave(), 0);
  };
  aa.set(e, h), e.addEventListener("focusout", h), e.dataset.step = "call", (c[0] ?? e).focus();
}
function Th(e) {
  e.onkeydown = null;
  const t = aa.get(e);
  t && e.removeEventListener("focusout", t), aa.delete(e), delete e.dataset.step;
}
const aa = /* @__PURE__ */ new WeakMap(), gd = {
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
}, $h = {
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
}, vd = /[A-Za-z0-9_.?\[\]()']/, yd = { ArrowDown: 1, ArrowUp: -1, PageDown: 8, PageUp: -8, Home: -1 / 0, End: 1 / 0 };
function e0(e, t, n) {
  return n === 0 ? 0 : t === 1 / 0 ? n - 1 : t === -1 / 0 ? 0 : Math.abs(t) === 1 ? (e + t + n) % n : Math.max(0, Math.min(n - 1, e + t));
}
function bd(e, t) {
  return t.map((n) => ({ kind: $h[e] ?? "local", section: e, label: n.name, detail: n.type, insert: n.path, fit: !!n.fit, value: n }));
}
function ll(e, t) {
  return t.map((n) => ({ kind: $h[e] ?? "new", section: e, label: n.label, detail: n.detail, insert: n.insert, fit: !0, expected: n.expected, function: n.function }));
}
function t0(e) {
  const t = e.detail.lastIndexOf(" returns ");
  return e.kind === "function" && t >= 0 ? e.detail.slice(t + 9) : e.detail;
}
function Rr(e) {
  for (const t of [(n) => !!n.value && n.fit, (n) => {
    var r;
    return !!((r = n.value) != null && r.deeper);
  }, (n) => n.fit]) {
    const n = e.findIndex(t);
    if (n >= 0) return n;
  }
  return 0;
}
class Jr {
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
      for (; f > 0 && vd.test(c[f - 1]); ) f--;
      this.position = { lineNumber: a.lineNumber, column: f + 1 }, this.replace = new n.Range(a.lineNumber, f + 1, a.lineNumber, a.column);
    }
    this.node = document.createElement("div"), this.node.className = "nb-nav", this.node.setAttribute("role", "listbox"), this.node.setAttribute("aria-label", "Expression helper"), this.node.onmousedown = (a) => {
      a.preventDefault(), a.stopPropagation();
    };
    const l = `nb-navigator-${++n0}`;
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
    const l = new Jr(t, n, r, i, o);
    l.again = s;
    const a = t.getModel(), c = { line: l.position.lineNumber - 1, column: (l.selection ? l.replace.startColumn : l.replace.endColumn) - 1 };
    let f, p = [];
    try {
      if (f = await r.query(a.getValue(), "expr.helper", l.expectedParam ? { at: c, expected: l.expectedParam } : { at: c }), l.selection) {
        const b = { line: l.replace.endLineNumber - 1, column: l.replace.endColumn - 1 };
        p = (await r.query(a.getValue(), "expr.operators", { start: c, end: b })).operators;
      }
    } catch (b) {
      return console.warn("[helpers] expr.helper failed", b), null;
    }
    l.expected = f.expected;
    const m = [
      ...p.map((b) => ({ kind: "operator", section: "Operators", label: b.label, detail: b.result, insert: b.insert, fit: b.fit, cursor: b.cursor, operand: b.operand })),
      ...f.groups.flatMap((b) => bd(b.name, b.entries)),
      ...ll("New value", f.newValues ?? []),
      ...ll("Literals", f.literals ?? []),
      ...ll("Functions", f.functions ?? [])
    ], g = m.findIndex((b) => b.section === "Operators" && b.fit);
    return l.levels = [{ title: "", rows: m, selected: g >= 0 ? g : Rr(m) }], t.addContentWidget(l.widget), l.typing ? await l.sync() : l.render(), l.closed ? null : (l.listen(), t.focus(), l);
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
    if (this.closed) return;
    this.closed = !0, this.unlisten();
    const t = document.activeElement, n = !t || t === document.body || this.widget.getDomNode().contains(t) || this.editor.hasTextFocus();
    this.editor.removeContentWidget(this.widget), this.onClose(), n && this.editor.focus();
  }
  /** Typing: the path from where it starts to the cursor picks the level
   *  (the part before the last `.`) and filters it (the part after). */
  async sync() {
    var m;
    const t = this.editor.getModel(), n = this.editor.getPosition();
    if (!t || !n || n.lineNumber !== this.position.lineNumber || n.column < this.position.column) return this.close();
    const r = this.editor.getSelection(), o = !!r && !r.isEmpty() && r.startLineNumber === n.lineNumber && r.startColumn === this.position.column ? "" : t.getValueInRange({ startLineNumber: n.lineNumber, startColumn: this.position.column, endLineNumber: n.lineNumber, endColumn: n.column });
    if ([...o].some((g) => !vd.test(g))) return this.close();
    this.replace = { startLineNumber: n.lineNumber, startColumn: this.position.column, endLineNumber: n.lineNumber, endColumn: n.column };
    const s = o.lastIndexOf("."), l = s < 0 ? "" : o.slice(0, s).replace(/\?$/, ""), a = s < 0 ? o : o.slice(s + 1), c = (g) => g.replace(/\?\./g, ".").replace(/\?$/, ""), f = c(l);
    for (; this.levels.length > 1 && !(f === c(this.level().title) || f.startsWith(c(this.level().title) + ".")); ) this.levels.pop();
    for (; f && c(this.level().title) !== f; ) {
      const g = c(this.level().title), b = f.split(".").slice(0, g ? g.split(".").length + 1 : 1).join("."), k = this.level().rows.find((C) => C.value && c(C.value.path) === b);
      if (!((m = k == null ? void 0 : k.value) != null && m.expandable)) return this.close();
      if (await this.down(k), this.closed || c(this.level().title) !== b) return this.close();
    }
    this.filter = a;
    const p = this.level();
    if (p.selected = Rr(this.visible()), this.visible().length === 0) return this.close();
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
      }), s = bd("", o.entries);
      this.levels.push({ title: n.path, rows: s, selected: Rr(s) }), this.filter = "", this.render();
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
      if (dc()) return this.accept({ ...n, insert: Nh(o) });
      this.unlisten(), this.node.onmousedown = (s) => s.stopPropagation(), this.node.classList.add("nb-nav-call"), Lh(this.node, o, {
        onWrite: (s) => this.accept({ ...n, insert: s }),
        onBack: () => {
          Th(this.node), this.node.classList.remove("nb-nav-call"), this.node.onmousedown = (s) => {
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
    else if (yd[t.key] !== void 0 && !t.altKey)
      r.selected = e0(r.selected, yd[t.key], n.length), this.render();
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
        this.filter = this.filter.slice(0, -1), r.selected = Rr(this.visible()), this.render();
      else if (t.key.length === 1 && /[A-Za-z0-9_]/.test(t.key) && !t.metaKey && !t.ctrlKey && !t.altKey)
        this.filter += t.key, r.selected = Rr(this.visible()), this.render();
      else
        return !1;
    }
    return !0;
  }
  /** The details pane: the selected row in full. */
  details(t) {
    var i, o;
    const n = Br("nb-nav-details");
    if (!t) return n;
    const r = gd[t.kind];
    return n.append(We("nb-nav-dkind", r.name)), n.append(xd(t.insert || t.label)), t.kind === "operator" ? n.append(ft("gives", t.detail)) : t.kind === "function" ? n.append(ft("signature", t.detail)) : t.detail && n.append(ft("type", t.detail)), t.fit ? n.append(ft("fits", `✓ a value of ${this.expected}`, "nb-fit")) : (i = t.value) != null && i.deeper ? n.append(ft("holds", `values that fit ${this.expected}: → to see them`)) : n.append(ft("fits", `no: ${this.expected} is expected here`, "nb-no-fit")), (o = t.value) != null && o.expandable && !t.value.deeper && n.append(ft("members", "→ to see them")), t.expected && n.append(ft("next", `the helper opens for a ${t.expected}`)), t.function && n.append(ft("next", "Enter: how to use its result, and its arguments")), t.operand && n.append(ft("next", "the cursor goes to the operand still to write")), n;
  }
  render() {
    const t = this.node;
    t.replaceChildren();
    const n = Br("nb-nav-head");
    n.append(We("", "Expected "), xd(this.expected)), this.levels.length > 1 && n.append(We("nb-nav-path", `  ${this.level().title} ›`)), this.filter && n.append(We("nb-nav-filter", `  “${this.filter}”`)), t.append(n);
    const r = Br("nb-nav-body"), i = Br("nb-nav-list"), o = this.visible(), s = this.level();
    let l = null;
    o.forEach((c, f) => {
      var b, k;
      c.section && c.section !== l && i.append(We("nb-nav-group", c.section)), l = c.section;
      const p = document.createElement("div");
      p.className = "nb-nav-item" + (f === s.selected ? " nb-sel" : "") + (!c.fit && !((b = c.value) != null && b.deeper) ? " nb-no" : ""), p.setAttribute("role", "option"), p.setAttribute("aria-selected", String(f === s.selected)), p.dataset.insert = c.insert, c.value && (p.dataset.path = c.value.path), c.function && (p.dataset.function = c.function);
      const m = gd[c.kind], g = We("nb-nav-icon", m.badge);
      if (g.style.background = m.color, g.title = m.name, p.dataset.kind = c.kind, p.append(g, We("nb-nav-name", c.label), We("nb-nav-type" + (c.fit ? " nb-fit" : ""), t0(c) + (c.fit ? " ✓" : ""))), (k = c.value) != null && k.expandable) {
        const C = We("nb-nav-more", "›");
        C.title = "Members (→)", C.onclick = (d) => {
          d.stopPropagation(), s.selected = f, this.down(c);
        }, p.append(C);
      }
      p.onclick = () => this.accept(c), i.append(p);
    }), o.length || i.append(We("nb-nav-empty", "nothing fits here")), r.append(i, this.details(o[s.selected])), t.append(r), t.append(We("nb-nav-help", "↑↓ move · → members · ← back · Enter/Tab insert · Esc close")), this.editor.layoutContentWidget(this.widget);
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
let n0 = 0;
function ft(e, t, n = "") {
  const r = Br("nb-nav-dline" + (n ? " " + n : ""));
  return r.append(We("nb-nav-dlabel", e), We("nb-nav-dvalue", t)), r;
}
function Br(e) {
  const t = document.createElement("div");
  return t.className = e, t;
}
function We(e, t) {
  const n = document.createElement("span");
  return n.className = e, n.textContent = t, n;
}
function xd(e) {
  const t = document.createElement("code");
  return t.textContent = e, t;
}
const r0 = `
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
`, yo = `
<symbol id="nb-i-declare" viewBox="0 0 32 20"><rect x="1" y="1" width="30" height="18" rx="9" fill="#fff" stroke="#94a3b8" stroke-width="1.4"/><text x="16" y="13.8" text-anchor="middle" font-family="system-ui, -apple-system, 'Segoe UI', sans-serif" font-weight="700" font-size="10.5" fill="#334155">var+</text></symbol>
<symbol id="nb-i-assign" viewBox="0 0 32 20"><rect x="1" y="1" width="30" height="18" rx="9" fill="#fff" stroke="#94a3b8" stroke-width="1.4"/><text x="16" y="15.6" text-anchor="middle" font-family="system-ui, -apple-system, 'Segoe UI', sans-serif" font-weight="700" font-size="16" fill="#334155">=</text></symbol>
<symbol id="nb-i-expr" viewBox="0 0 32 20"><rect x="1" y="1" width="30" height="18" rx="9" fill="#fff" stroke="#94a3b8" stroke-width="1.4"/><circle cx="10.5" cy="10" r="1.7" fill="#64748b"/><circle cx="16" cy="10" r="1.7" fill="#64748b"/><circle cx="21.5" cy="10" r="1.7" fill="#64748b"/></symbol>
<symbol id="nb-i-call" viewBox="0 0 32 20"><rect x="1" y="1" width="30" height="18" rx="9" fill="#fff" stroke="#94a3b8" stroke-width="1.4"/><text x="16" y="14.4" text-anchor="middle" font-weight="700" font-size="12" fill="#334155"><tspan font-family="Georgia, 'Times New Roman', serif" font-style="italic">f</tspan><tspan font-family="system-ui, sans-serif" font-size="11">()</tspan></text></symbol>
<symbol id="nb-i-check" viewBox="0 0 32 20"><rect x="1" y="1" width="30" height="18" rx="9" fill="#fff" stroke="#94a3b8" stroke-width="1.4"/><text x="16" y="14.4" text-anchor="middle" font-weight="700" font-size="12" fill="#334155"><tspan font-family="Georgia, 'Times New Roman', serif" font-style="italic">f</tspan><tspan font-family="system-ui, sans-serif" font-size="11">()</tspan></text><circle cx="27" cy="15" r="4" fill="#b42318" stroke="#fff" stroke-width="1"/><path d="M27 12.9v2.4M25.8 15.3l1.2 1.4 1.2-1.4" stroke="#fff" stroke-width="1.2" fill="none" stroke-linecap="round"/></symbol>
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
<symbol id="nb-i-break" viewBox="0 0 32 20"><rect x="1" y="1" width="30" height="18" rx="9" fill="#fff" stroke="#94a3b8" stroke-width="1.4"/><path d="M8 6.5h8.5a3.5 3.5 0 0 1 3.5 3.5v5" fill="none" stroke="#334155" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"/><path d="M17.2 12.6l2.8 3 2.8-3" fill="none" stroke="#334155" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"/></symbol>
<symbol id="nb-i-continue" viewBox="0 0 32 20"><rect x="1" y="1" width="30" height="18" rx="9" fill="#fff" stroke="#94a3b8" stroke-width="1.4"/><path d="M8 13.5h8.5a3.5 3.5 0 0 0 3.5-3.5v-5" fill="none" stroke="#334155" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"/><path d="M17.2 7.4l2.8-3 2.8 3" fill="none" stroke="#334155" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"/></symbol>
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
`, wd = 176, i0 = 18, ca = 2, o0 = (e) => 18 + i0 * Math.min(e, ca), Xn = /* @__PURE__ */ new Set(["declare", "assign", "expr", "call", "check", "break", "continue"]), s0 = [
  [/^(http|graphql|websocket|grpc|websub|soap|salesforce|github|stripe|twilio|slack)$/, "web"],
  [/^(sql|mysql|postgresql|mssql|oracledb|java\.jdbc|mongodb|redis|persist|aws\.dynamodb|cassandra|snowflake)$/, "db"],
  [/^(kafka|rabbitmq|nats|java\.jms|ibm\.ibmmq|asb|aws\.sqs|mqtt|googleapis\.pubsub)$/, "queue"],
  [/^(email|smtp|googleapis\.gmail)$/, "mail"],
  [/^(ai|openai|anthropic|mistral|azure\.openai|ollama)$/, "ai"]
];
function Go(e) {
  var n;
  const t = (e ?? "").split(":")[0].toLowerCase();
  return ((n = s0.find(([r]) => r.test(t))) == null ? void 0 : n[1]) ?? "plug";
}
const kt = {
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
}, Fr = {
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
}, al = {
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
}, kn = {
  variable: "declare",
  assign: "assign",
  expression: "expr",
  break: "break",
  continue: "continue",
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
}, io = /* @__PURE__ */ new Set(["while", "foreach"]), Ph = {
  if: "if",
  match: "match",
  foreach: "foreach",
  while: "while",
  return: "return",
  do: "do",
  lock: "lock",
  transaction: "transaction",
  retry: "retry",
  fail: "fail",
  panic: "panic",
  trap: "trap",
  break: "break",
  continue: "continue",
  fork: "fork",
  worker: "worker",
  wait: "wait",
  start: "start",
  commit: "commit",
  rollback: "rollback",
  activity: "activity",
  human: "human task",
  subflow: "workflow",
  timer: "timer",
  receive: "receive",
  send: "send",
  mapping: "mapping"
};
function kd(e) {
  var t;
  return e.connector && e.operation ? e.operation : e.kind === "connection" ? ((t = e.connector) == null ? void 0 : t.name) ?? "" : ["variable", "assign", "call", "expression"].includes(e.kind) ? (e.label ?? "").replace(/\(\)$/, "").replace(/^\./, "") : Ph[e.kind] ?? e.kind;
}
const l0 = (e) => e.startsWith("else if") ? "else if" : e.startsWith("on fail") ? "on fail" : e, cl = (e) => e.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;"), a0 = /* @__PURE__ */ new Set(["call", "resource", "remote", "activity", "human", "subflow", "start", "wait", "commit"]);
function Sd(e) {
  return { symbol: kn[e] ?? "expr", colour: kt[Fr[e] ?? "data"] };
}
function Cd() {
  if (document.getElementById("nb-rail-symbols")) return;
  const e = document.createElementNS("http://www.w3.org/2000/svg", "svg");
  e.id = "nb-rail-symbols", e.setAttribute("aria-hidden", "true"), e.style.cssText = "position:absolute;width:0;height:0;overflow:hidden", e.innerHTML = `<defs>${yo}</defs>`, document.body.appendChild(e);
}
function c0(e) {
  return e.connector && (e.kind === "resource" || e.kind === "remote" || e.kind === "connection") ? Go(e.connector.type) : kn[e.kind] ?? "expr";
}
const Rh = "nb.rail.mode", ul = 16;
function u0() {
  try {
    const e = localStorage.getItem(Rh);
    return e === "collapsed" || e === "flow" ? e : "rail";
  } catch {
    return "rail";
  }
}
const d0 = 22, f0 = 6, p0 = (e) => 16 + d0 * Math.min(e, f0);
function h0(e) {
  var r, i;
  const t = e.text.trim().replace(/\s*[{;]\s*$/, "").replace(/\s+/g, " ");
  if (e.kind === "connection") return ((r = e.connector) == null ? void 0 : r.type) ?? "";
  if (e.connector) return `${e.connector.name}${e.checked ? " · may fail" : ""}`;
  if (e.kind === "variable") {
    const o = /^(?:final\s+)?(.+?)\s+(\w+)\s*=\s*(.*)$/.exec(t);
    return o ? `${o[1]} = ${o[3]}` : t;
  }
  if (e.kind === "assign") return ((i = /^[\w.\[\]]+\s*([-+*/|&^]?=.*)$/.exec(t)) == null ? void 0 : i[1]) ?? t;
  if (e.kind === "call" || e.kind === "expression") return t;
  const n = Ph[e.kind];
  return n && t.startsWith(n) ? t.slice(n.length).trim() : t;
}
const gn = (e, t, n, r = 20, i = r) => `<use href="#nb-i-${e}" x="${t - i / 2}" y="${n - r / 2}" width="${i}" height="${r}"/>`;
function Ed(e, t, n) {
  var i;
  const r = [];
  if (e.kind === "resource" || e.kind === "remote" || e.kind === "connection")
    r.push(gn(Go((i = e.connector) == null ? void 0 : i.type), t, n)), e.kind === "connection" ? r.push(`<circle cx="${t + 7}" cy="${n - 7}" r="4.4" fill="#15803d"/><path d="M${t + 7} ${n - 9.2}v4.4M${t + 4.8} ${n - 7}h4.4" stroke="#fff" stroke-width="1.6" stroke-linecap="round"/>`) : r.push(gn("arrow-r", t + 15, n, 18, 11), gn(e.kind === "resource" ? "res" : "op", t + 28, n, 18));
  else {
    const o = kn[e.kind] ?? "expr";
    r.push(Xn.has(o) ? gn(o, t, n, 20, 32) : gn(o, t, n));
  }
  if (e.checked && a0.has(e.kind)) {
    const o = t + (Xn.has(kn[e.kind] ?? "") ? 12 : 7);
    r.push(`<circle cx="${o}" cy="${n + 6}" r="4" fill="#b42318" stroke="#fff" stroke-width="1"/><path d="M${o} ${n + 3.9}v2.4M${o - 1.2} ${n + 6.3}l1.2 1.4 1.2-1.4" stroke="#fff" stroke-width="1.2" fill="none" stroke-linecap="round"/>`);
  }
  return r.join("");
}
const zd = "nb-rail-style", m0 = `
.nb-rail-svg{position:absolute;pointer-events:none;overflow:visible}
.nb-rail-tip{position:absolute;z-index:30;pointer-events:none;padding:3px 8px;border:1px solid #d0d7de;border-radius:4px;background:#fff;box-shadow:0 2px 8px rgba(0,0,0,.12);font:12px var(--bviz-sans,system-ui);white-space:nowrap;color:#1f2328}
.nb-rail-tip b{font-weight:600}
.nb-rail-tip code{font:11.5px var(--bviz-mono,monospace);color:#57606a}
.monaco-editor .margin-view-overlays .cldr.nb-rail-i{cursor:pointer}
.nb-rail-tools{position:absolute;bottom:6px;right:3px;display:flex;gap:3px;pointer-events:auto}
.nb-rail-tools button{width:20px;height:20px;padding:0;border:1px solid #cbd5e1;border-radius:5px;background:#fff;color:#475569;font:12px/1 var(--bviz-sans,system-ui);cursor:pointer;display:flex;align-items:center;justify-content:center}
.nb-rail-tools button:hover{background:#f1f5f9}
.nb-rail-tools button:focus-visible{outline:2px solid #0b7a75;outline-offset:1px}
.nb-rail-svg .nb-flow-detail{fill:#64748b;font-family:var(--bviz-mono,ui-monospace,monospace);font-size:11px}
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
function g0() {
  if (document.getElementById(zd)) return;
  const e = document.createElement("style");
  e.id = zd, e.textContent = m0, document.head.appendChild(e);
}
class v0 {
  constructor(t, n, r) {
    this.editor = t, this.monaco = n, this.source = r, this.functions = [], this.starts = /* @__PURE__ */ new Map(), this.timer = null, this.frame = 0, this.generation = 0, this.disposables = [], this.mode = u0(), this.width = this.mode === "collapsed" ? ul : wd, this.listeners = /* @__PURE__ */ new Set(), this.card = null, this.pressed = null, this.selecting = null, g0(), this.resize(), this.decorations = t.createDecorationsCollection(), this.svg = document.createElementNS("http://www.w3.org/2000/svg", "svg"), this.svg.classList.add("nb-rail-svg"), this.svg.setAttribute("aria-hidden", "true");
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
        localStorage.setItem(Rh, t);
      } catch {
      }
      this.resize(), this.renderTools(), this.redraw(), this.listeners.forEach((n) => n());
    }
  }
  /** The rail's width in its mode: the flow's about two fifths of the editor. */
  modeWidth() {
    if (this.mode === "collapsed") return ul;
    if (this.mode === "rail") return wd;
    const t = this.editor.getLayoutInfo().width;
    return Math.max(280, Math.min(520, Math.round(t * 0.4 / 20) * 20));
  }
  /** The buttons at the column's foot: collapse, back, or widen into the flow. */
  renderTools() {
    const t = (n, r, i) => {
      const o = document.createElement("button");
      return o.type = "button", o.textContent = r, o.title = n, o.setAttribute("aria-label", n), o.dataset.rail = i, o.onmousedown = (s) => s.preventDefault(), o.onclick = () => this.setMode(i), o;
    };
    this.mode === "collapsed" ? this.tools.replaceChildren(t("Show the flow rail", "›", "rail")) : this.mode === "rail" ? this.tools.replaceChildren(t("Collapse the flow rail", "‹", "collapsed"), t("Widen into the flow", "⤢", "flow")) : this.tools.replaceChildren(t("Back to the rail", "‹", "rail"));
  }
  /** The width of the line numbers drawn after the rail: the longest number and room around it. */
  numbersWidth() {
    var r;
    const t = ((r = this.editor.getModel()) == null ? void 0 : r.getLineCount()) ?? 1, n = this.editor.getOption(this.monaco.editor.EditorOption.fontInfo).typicalHalfwidthCharacterWidth;
    return Math.ceil(Math.max(2, String(t).length) * n) + 12;
  }
  /** The column: the rail, then the line numbers (Monaco's own are off: they would come before the rail). Set only when it differs, since setting it lays the editor out again. */
  resize() {
    const t = this.monaco.editor.EditorOption;
    this.width = this.modeWidth();
    const n = this.width + this.numbersWidth();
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
    const n = (i, o) => t.push({ range: new this.monaco.Range(i + 1, 1, i + 1, 1), options: { linesDecorationsClassName: ["nb-rail", ...o].join(" ") } }), r = (i, o) => ["nb-rail-i", `nb-rail-k-${i}`, `nb-rail-x${Math.min(o, ca)}`];
    for (const i of this.functions)
      if (!(i.last <= i.first)) {
        n(i.first, ["nb-rail-start"]);
        for (let o = i.first + 1; o < i.last; o++) {
          const s = Math.min(ca, Math.max(0, ...i.steps.filter((p) => p.first < o && o < p.last).map((p) => p.depth + 1))), l = i.steps.find((p) => p.first === o), a = i.branches.find((p) => p.line === o), c = i.steps.find((p) => p.last === o && io.has(p.kind)), f = [`nb-rail-l${s}`];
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
    var z, j, E;
    const t = this.editor, n = t.getLayoutInfo(), r = t.getOption(this.monaco.editor.EditorOption.lineHeight), i = this.svg.parentElement, o = this.width + this.numbersWidth();
    this.resize(), i.style.left = `${n.decorationsLeft}px`, i.style.width = `${o}px`, i.style.height = `${n.height}px`, this.svg.setAttribute("width", String(o)), this.svg.dataset.railWidth = String(this.width), this.svg.setAttribute("height", String(n.height));
    const s = t.getScrollTop(), l = (w) => t.getTopForLineNumber(w + 1) - s + r / 2, a = (w) => {
      var N;
      return w > 0 && t.getTopForLineNumber(w + 2) - t.getTopForLineNumber(w + 1) < 1 && w + 1 < (((N = t.getModel()) == null ? void 0 : N.getLineCount()) ?? 0);
    }, c = t.getVisibleRanges(), f = (((z = c[0]) == null ? void 0 : z.startLineNumber) ?? 1) - 2, p = (((j = c[c.length - 1]) == null ? void 0 : j.endLineNumber) ?? 0) + 1, m = (((E = t.getPosition()) == null ? void 0 : E.lineNumber) ?? 0) - 1, g = [], b = t.getOption(this.monaco.editor.EditorOption.fontInfo), k = o - 6;
    for (const w of c)
      for (let N = w.startLineNumber; N <= w.endLineNumber; N++)
        g.push(`<text class="nb-rail-num" data-num="${N}" x="${k}" y="${l(N - 1)}" text-anchor="end" dominant-baseline="central" font-family="${b.fontFamily.replace(/"/g, "'")}" font-size="${b.fontSize}" fill="${N - 1 === m ? "#0b216f" : "#237893"}">${N}</text>`);
    const C = (w, N, S, T, W = "#475569") => {
      const P = Math.floor((this.width - w - 4) / 6.2);
      if (!S || P < 2) return;
      const D = S.length > P ? S.slice(0, P - 1) + "…" : S;
      g.push(`<text class="nb-rail-label" data-line="${T}" x="${w}" y="${N}" dominant-baseline="central" font-family="system-ui, -apple-system, sans-serif" font-size="11" fill="${W}">${cl(D)}</text>`);
    }, d = (w, N, S, T, W, P = !1) => {
      const D = Math.min(r / 2, (T - S) / 2);
      g.push(
        `<path d="M${w} ${S}C${w} ${S + D} ${N} ${S + D * 0.4} ${N} ${S + D}V${T - D}C${N} ${T - D * 0.4} ${w} ${T - D} ${w} ${T}" fill="none" stroke="${W}" stroke-width="1.6"${P ? ' stroke-dasharray="3 2"' : ""}/>`
      );
    };
    if (this.mode === "collapsed") {
      for (const w of this.functions)
        for (const N of w.steps)
          N.first < f || N.first > p || a(N.first) || g.push(`<circle data-line="${N.first}" data-kind="${N.kind}" cx="${ul / 2}" cy="${l(N.first)}" r="2.6" fill="${kt[Fr[N.kind] ?? "data"]}"/>`);
      this.svg.innerHTML = `<defs>${yo}</defs>` + g.join("");
      return;
    }
    const h = this.mode === "flow", v = h ? p0 : o0;
    for (const w of this.functions) {
      if (w.last <= w.first || w.last < f || w.first > p) continue;
      g.push(`<path d="M${v(0)} ${l(w.first)}V${l(w.last)}" stroke="${kt.rail}" stroke-width="2"/>`);
      for (const S of w.steps) {
        if (S.last <= S.first || S.last < f || S.first > p || !w.steps.some((W) => W.depth === S.depth + 1 && W.first > S.first && W.last < S.last)) continue;
        const T = kt[Fr[S.kind] ?? "data"];
        if (d(v(S.depth), v(S.depth + 1), l(S.first), l(S.last), T, io.has(S.kind)), h && io.has(S.kind)) {
          const W = v(S.depth + 1) - 9, P = l(S.first) + r * 0.5, D = l(S.last) - r * 0.15;
          D - P >= r && g.push(`<path class="nb-flow-back" d="M${v(S.depth + 1)} ${D}H${W}V${P}" fill="none" stroke="${T}" stroke-width="1.4" stroke-dasharray="3 2"/><path d="M${W - 3.5} ${P + 4}l3.5 -4.5 3.5 4.5" fill="none" stroke="${T}" stroke-width="1.6" stroke-linejoin="round" stroke-linecap="round"/>`);
        } else if (io.has(S.kind) && l(S.last) - l(S.first) >= 2 * r) {
          const W = v(S.depth + 1), P = l(S.last) - r * 0.55;
          g.push(`<path d="M${W - 4.5} ${P + 3}l4.5 -5.5 4.5 5.5" fill="none" stroke="${T}" stroke-width="2" stroke-linejoin="round" stroke-linecap="round"/>`);
        }
      }
      for (const S of w.branches) {
        if (S.line < f || S.line > p || a(S.line)) continue;
        const T = w.steps.find((V) => V.depth === S.depth && V.first < S.line && S.line < V.last), W = kt[Fr[(T == null ? void 0 : T.kind) ?? "if"] ?? "decide"], P = v(S.depth + 1), D = l(S.line);
        g.push(`<path d="M${v(S.depth)} ${D}H${P}" stroke="${W}" stroke-width="1.2" stroke-dasharray="2 2"/>`), g.push(`<path d="M${P} ${D - 3.5}l3.5 3.5-3.5 3.5-3.5-3.5z" fill="#fff" stroke="${W}" stroke-width="1.4"/>`), C(P + 7, D, l0(S.label), S.line, W);
      }
      if (g.push(gn(w.workflow ? "wstart" : "start", v(0), l(w.first), w.workflow ? 18 : 16)), g.push(gn(w.workflow ? "wend" : "end", v(0), l(w.last), w.workflow ? 18 : 16)), w.first >= f && w.first <= p) {
        const S = g.length;
        C(v(0) + 12, l(w.first), w.name, w.first, "#0f172a"), h && g.length > S && (g[S] = g[S].replace('font-size="11"', 'font-size="12.5"')), g.length > S && (g[S] = g[S].replace('class="nb-rail-label"', 'class="nb-rail-label nb-rail-fn" font-weight="600"'));
      }
      const N = w.steps.filter((S) => S.first <= m && m <= S.last).sort((S, T) => T.depth - S.depth)[0];
      for (const S of w.steps) {
        if (S.first < f || S.first > p || a(S.first)) continue;
        if (h) {
          g.push(this.flowCard(S, v(S.depth), l(S.first), r, S === N));
          continue;
        }
        if (S === N) {
          const W = v(S.depth), P = l(S.first);
          g.push(
            Xn.has(kn[S.kind] ?? "") && !S.connector ? `<rect x="${W - 18.5}" y="${P - 12}" width="37" height="24" rx="12" fill="#fff" stroke="${kt.guard}" stroke-width="1.8" stroke-opacity=".9"/>` : `<circle cx="${W}" cy="${P}" r="12.5" fill="#fff" stroke="${kt.guard}" stroke-width="1.8" stroke-opacity=".9"/>`
          );
        }
        g.push(`<g data-line="${S.first}" data-kind="${S.kind}"${S.connector ? ` data-connector="${Go(S.connector.type)}"` : ""}>${Ed(S, v(S.depth), l(S.first))}</g>`);
        const T = S.connector && (S.kind === "resource" || S.kind === "remote") ? 38 : Xn.has(kn[S.kind] ?? "") && !S.connector ? 17 : 11;
        C(v(S.depth) + T + 4, l(S.first), kd(S), S.first);
      }
    }
    this.svg.innerHTML = `<defs>${yo}</defs>` + g.join("");
  }
  /** A step in the flow: a card on its own line, from its lane to the column's end: its icon, its name, and what it does. */
  flowCard(t, n, r, i, o) {
    const s = kt[Fr[t.kind] ?? "data"], l = n - 7, a = this.width - 8, c = i - 5, f = Xn.has(kn[t.kind] ?? "") && !t.connector, p = !!t.connector && (t.kind === "resource" || t.kind === "remote"), m = l + 6 + (f ? 16 : 11), g = m + (p ? 38 : f ? 17 : 11) + 5, b = Math.floor((a - g - 6) / 6.6), k = kd(t), C = h0(t), d = (z, j) => z.length > j ? z.slice(0, Math.max(0, j - 1)) + "…" : z, h = d(k, b), v = C && C !== k ? d(C, b - h.length - 2) : "";
    return `<g class="nb-flow-card" data-line="${t.first}" data-kind="${t.kind}"${t.connector ? ` data-connector="${Go(t.connector.type)}"` : ""}><rect x="${l}" y="${r - c / 2}" width="${a - l}" height="${c}" rx="5" fill="#fff" stroke="${o ? kt.guard : "#cbd5e1"}" stroke-width="${o ? 1.8 : 1}"/><rect x="${l}" y="${r - c / 2}" width="3" height="${c}" rx="1.5" fill="${s}"/>` + Ed(t, m, r) + `<text class="nb-rail-label" data-line="${t.first}" x="${g}" y="${r}" dominant-baseline="central" font-family="system-ui, -apple-system, sans-serif" font-size="12" font-weight="600" fill="#0f172a">${cl(h)}${v.length > 1 ? `<tspan class="nb-flow-detail" dx="6">${cl(v)}</tspan>` : ""}</text></g>`;
  }
  /** The card of the step on a line (1-based): what it is, its code, a client call's connector and operation, and the low-code view. */
  openCard(t) {
    var C;
    const n = this.stepAt(t);
    if ((C = this.card) == null || C.close(), !n) return;
    this.tip.style.display = "none";
    const r = document.createElement("div");
    r.className = "nb-nav nb-rail-card", r.setAttribute("role", "dialog"), r.setAttribute("aria-label", `Step: ${al[n.kind] ?? n.kind}`);
    const i = document.createElement("div");
    i.className = "nb-rail-card-head";
    const o = document.createElementNS("http://www.w3.org/2000/svg", "svg"), s = c0(n), l = Xn.has(s) ? 32 : 20;
    o.setAttribute("width", String(l)), o.setAttribute("height", "20"), o.setAttribute("aria-hidden", "true"), o.innerHTML = `<defs>${yo}</defs><use href="#nb-i-${s}" width="${l}" height="20"/>`;
    const a = document.createElement("span");
    a.textContent = al[n.kind] ?? n.kind, i.append(o, a);
    const c = document.createElement("code");
    c.textContent = n.text, r.append(i, c);
    const f = [];
    if (n.connector && f.push(["Connection", `${n.connector.name}${n.connector.type ? ` (${n.connector.type})` : ""}`]), n.operation && f.push([n.kind === "resource" ? "Resource" : "Operation", n.operation]), n.checked && f.push(["May fail", "`check` ends the function with its error"]), n.last > n.first && f.push(["Lines", `${n.first + 1}–${n.last + 1}`]), f.length) {
      const d = document.createElement("dl");
      for (const [h, v] of f) {
        const z = document.createElement("dt");
        z.textContent = h;
        const j = document.createElement("dd");
        j.textContent = v, d.append(z, j);
      }
      r.appendChild(d);
    }
    const p = document.createElement("div");
    p.className = "nb-rail-card-actions";
    const m = () => {
      var d;
      this.editor.removeContentWidget(k), document.removeEventListener("mousedown", b, !0), ((d = this.card) == null ? void 0 : d.close) === m && (this.card = null);
    }, g = (d, h, v) => {
      const z = document.createElement("button");
      return z.type = "button", z.dataset.card = d, z.textContent = h, z.onclick = () => {
        m(), v();
      }, p.appendChild(z), z;
    };
    this.openLowCode && g("lowcode", "Open in the low-code view", () => {
      var d;
      return (d = this.openLowCode) == null ? void 0 : d.call(this, t);
    }), g("close", "Close", () => this.editor.focus()), r.appendChild(p), r.onkeydown = (d) => {
      d.key === "Escape" && (d.preventDefault(), m(), this.editor.focus());
    };
    const b = (d) => {
      r.contains(d.target) || m();
    }, k = {
      getId: () => "nb-rail-card",
      getDomNode: () => r,
      allowEditorOverflow: !0,
      getPosition: () => ({ position: { lineNumber: t, column: 1 }, preference: [this.monaco.editor.ContentWidgetPositionPreference.BELOW, this.monaco.editor.ContentWidgetPositionPreference.ABOVE] })
    };
    this.editor.addContentWidget(k), this.card = { line: t, close: m }, setTimeout(() => document.addEventListener("mousedown", b, !0), 0), requestAnimationFrame(() => {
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
    o.textContent = al[r.kind] ?? r.kind;
    const s = document.createElement("code");
    s.textContent = r.text;
    const l = r.connector ? ` · ${r.connector.name}${r.connector.type ? ` (${r.connector.type})` : ""} → ${r.operation ?? ""}` : "";
    this.tip.replaceChildren(o, l + " · ", s), this.tip.style.display = "block", this.tip.style.left = `${this.width + 4}px`, this.tip.style.top = `${this.editor.getTopForLineNumber(n) - this.editor.getScrollTop() + i + 2}px`;
  }
}
let Dn;
function y0(e, t) {
  Dn = e ? { chat: e, opened: t } : void 0;
}
let jt = null;
function b0(e, t) {
  return jt ? jt.previewEdits(e, t) : (t("discarded"), { add() {
  }, discard() {
  } });
}
function x0(e) {
  const t = jt == null ? void 0 : jt.model();
  return t && t.uri.path.replace(/^\//, "") === e ? t.getValue() : void 0;
}
function _h(e) {
  const t = e.indexOf("${");
  if (t < 0) return null;
  let n = 0, r = t + 2;
  for (; r < e.length; r++)
    if (e[r] === "{") n++;
    else if (e[r] === "}" && n-- === 0) break;
  return { text: e.slice(0, t) + e.slice(t + 2, r) + e.slice(r + 1), start: t, end: r - 2 };
}
const w0 = (e, t = "") => {
  var n;
  return (((n = _h(e)) == null ? void 0 : n.text) ?? e).replace("$0", t);
};
function jd(e) {
  const t = e.querySelector(".nb-sel");
  if (!t) return;
  const n = t.offsetTop - e.offsetTop;
  n < e.scrollTop ? e.scrollTop = n : n + t.offsetHeight > e.scrollTop + e.clientHeight && (e.scrollTop = n + t.offsetHeight - e.clientHeight);
}
const Nd = (e) => /^[A-Za-z_][A-Za-z0-9_]*$/.test(e), Md = "nb-stmt-style", k0 = `
.monaco-editor .margin-view-overlays .cldr.nb-stmt-handle{cursor:grab}
.nb-stmt-drop{border-top:2px solid #0b7a75}
.nb-stmt-drop-after{border-bottom:2px solid #0b7a75}
.nb-stmt-moving{background:rgba(11,122,117,.08)}
.nb-stmt-add{display:inline-flex;align-items:center;justify-content:center;width:18px;height:16px;margin-left:8px;padding:0;border:1px solid #0b7a75;border-radius:4px;background:#e0f2f0;color:#0b7a75;font:12px/1 var(--bviz-mono,monospace);cursor:pointer}
.nb-stmt-add:focus-visible,.nb-stmt-tools:focus-visible{outline:2px solid #0b7a75;outline-offset:1px}
.nb-stmt-tools{display:inline-flex;align-items:center;justify-content:center;width:18px;height:16px;margin-left:8px;padding:0;border:1px solid #94a3b8;border-radius:4px;background:#f8fafc;color:#475569;font:12px/1 var(--bviz-sans,system-ui);cursor:pointer}
.nb-stmt-tools + .nb-stmt-add{margin-left:4px}
.nb-stmt-ctl.nb-typing,body.nb-code-typing .nb-helper{visibility:hidden}
.nb-stmt-palette .nb-nav-head{display:flex;align-items:center;gap:6px;cursor:move;user-select:none}
.nb-stmt-where{display:inline-flex;margin-left:auto;border:1px solid #c9d1d9;border-radius:5px;overflow:hidden}
.nb-stmt-where button{padding:1px 7px;border:0;background:#fff;color:#475569;font:11px var(--bviz-sans,system-ui);cursor:pointer}
.nb-stmt-where button[aria-pressed="true"]{background:#e0f2f0;color:#0b7a75;font-weight:600}
.nb-stmt-ai .nb-stmt-icon{font:14px/1 var(--bviz-sans,system-ui);color:#7c3aed}
.nb-stmt-note{margin:6px 10px;font:12px var(--bviz-sans,system-ui);color:#475569}
.nb-stmt-menu{position:absolute;width:250px;z-index:20}
.nb-stmt-menu .nb-nav-item{gap:8px;padding:4px 10px}
.nb-stmt-menu kbd{margin-left:auto;font:11px var(--bviz-sans,system-ui);color:#64748b}
.nb-stmt-menu .nb-danger .nb-nav-name{color:#b42318}
.nb-stmt-confirm ul{margin:0 0 8px;padding-left:18px}
.nb-stmt-confirm button[data-confirm="delete"]{border-color:#b42318;color:#b42318}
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
.nb-stmt-palette input.nb-bad{border-color:#b42318}
.nb-stmt-palette input{margin:6px 8px;padding:4px 6px;border:1px solid #c9d1d9;border-radius:4px;font:12px var(--bviz-sans,system-ui)}
.nb-stmt-palette .nb-nav-list{max-height:320px;overflow:auto}
.nb-stmt-palette .nb-nav-sec{padding:4px 8px 2px;font:600 10px var(--bviz-sans,system-ui);letter-spacing:.04em;color:#6b7280;text-transform:uppercase}
.nb-stmt-palette .nb-nav-type{margin-left:auto;color:#6b7280;overflow:hidden;text-overflow:ellipsis;white-space:nowrap;max-width:150px}
.nb-stmt-field{display:grid;grid-template-columns:44px minmax(0,1fr);align-items:start;gap:8px;padding:6px 10px 0}
.nb-stmt-label{padding-top:4px;font:600 11px var(--bviz-sans,system-ui);color:#475569}
.nb-stmt-field .nb-stmt-name{width:100%;box-sizing:border-box}
.nb-stmt-types{max-height:220px;border:1px solid #e2e8f0;border-radius:6px}
.nb-stmt-radio{flex:none;width:10px;height:10px;margin-right:6px;border:1.5px solid #94a3b8;border-radius:50%;box-sizing:border-box}
.nb-stmt-types .nb-sel .nb-stmt-radio{border:3px solid #0b7a75}
.nb-stmt-confirm{padding:8px 10px;max-width:420px;font:12px var(--bviz-sans,system-ui)}
.nb-stmt-confirm p{margin:0 0 8px}
.nb-stmt-confirm code{font:11.5px var(--bviz-mono,monospace)}
.nb-stmt-confirm button{margin-right:6px;padding:2px 10px;border:1px solid #c9d1d9;border-radius:4px;background:#fff;font:12px var(--bviz-sans,system-ui);cursor:pointer}
.nb-stmt-confirm button[data-confirm="move"]{border-color:#b45309;color:#b45309}
.nb-stmt-shadow{white-space:pre;color:#64748b;font-style:italic;background:rgba(11,122,117,.06);box-shadow:inset 2px 0 0 #0b7a75;opacity:.85;pointer-events:none}
.nb-recipe-why{margin:2px 8px;font:11.5px var(--bviz-sans,system-ui);color:#b42318}
.nb-recipe-why:empty{display:none}
`;
function S0() {
  if (document.getElementById(Md)) return;
  const e = document.createElement("style");
  e.id = Md, e.textContent = k0, document.head.appendChild(e);
}
class C0 {
  constructor(t, n, r, i, o) {
    this.editor = t, this.monaco = n, this.source = r, this.openHelper = i, this.rail = o, this.statement = null, this.add = null, this.palette = null, this.retries = 0, this.confirm = null, this.timer = null, this.generation = 0, this.dragging = null, this.pressed = null, this.disposables = [], this.shadowZone = null, this.shadowRoom = null, this.own = !1, this.menu = null, this.typing = null, this.addInside = null, this.aiPreview = null, S0(), this.handle = t.createDecorationsCollection(), this.drop = t.createDecorationsCollection();
    const s = n.KeyMod, l = n.KeyCode;
    jt = this, this.disposables.push(
      t.onDidFocusEditorText(() => jt = this),
      t.onDidChangeCursorPosition(() => this.schedule()),
      t.onDidChangeModelContent((a) => {
        var p, m, g, b;
        if (this.own) return;
        (p = this.confirm) == null || p.close(), (m = this.palette) == null || m.close(), (g = this.menu) == null || g.close(), this.typed(), this.schedule();
        const c = a.changes.length === 1 ? a.changes[0] : null, f = (c == null ? void 0 : c.range.startLineNumber) ?? 0;
        c && c.text === "/" && !a.isUndoing && !a.isRedoing && ((b = t.getModel()) == null ? void 0 : b.getLineContent(f).trim()) === "/" && setTimeout(() => void this.openRecipes(f), 0);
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
      t.addAction({
        id: "nb.stmt.delete",
        label: "Delete This Statement",
        keybindings: [s.CtrlCmd | s.Shift | l.Backspace],
        run: () => this.deleteStatement()
      }),
      t.onMouseDown((a) => this.dragStart(a)),
      t.onMouseMove((a) => this.dragOver(a)),
      t.onMouseUp(() => {
        this.pressed = null, this.dragEnd();
      })
    ), this.schedule(0);
  }
  dispose() {
    var t, n, r, i;
    (t = this.aiPreview) == null || t.discard(), jt === this && (jt = null), this.timer && clearTimeout(this.timer), this.typing && clearTimeout(this.typing), document.body.classList.remove("nb-code-typing"), this.generation++, this.clear(), (n = this.palette) == null || n.close(), (r = this.menu) == null || r.close(), (i = this.confirm) == null || i.close(), this.shadow(null), this.disposables.forEach((o) => o.dispose());
  }
  /** The code was typed in: the controls (and the helper chips) hide until typing pauses. */
  typed() {
    var t, n;
    this.typing && clearTimeout(this.typing), (t = this.add) == null || t.getDomNode().classList.add("nb-typing"), (n = this.addInside) == null || n.getDomNode().classList.add("nb-typing"), document.body.classList.add("nb-code-typing"), this.typing = setTimeout(() => {
      var r, i;
      this.typing = null, (r = this.add) == null || r.getDomNode().classList.remove("nb-typing"), (i = this.addInside) == null || i.getDomNode().classList.remove("nb-typing"), document.body.classList.remove("nb-code-typing");
    }, 800);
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
    const l = document.createElement("span");
    l.className = "nb-stmt-ctl" + (this.typing ? " nb-typing" : "");
    const a = document.createElement("button");
    a.type = "button", a.className = "nb-stmt-tools", a.dataset.stmt = "tools", a.dataset.line = String(s), a.textContent = "⋯", a.title = "Refactor this statement: delete it, move it", a.setAttribute("aria-label", "Refactor this statement"), a.onmousedown = (p) => p.preventDefault(), a.onclick = () => this.openMenu(), l.appendChild(a);
    const c = document.createElement("button");
    c.type = "button", c.className = "nb-stmt-add", c.dataset.stmt = "add", c.dataset.line = String(s), c.textContent = "+", c.title = "Add a statement after this one", c.setAttribute("aria-label", "Add a statement after this one"), c.onmousedown = (p) => p.preventDefault(), c.onclick = () => void this.openPalette(), l.appendChild(c), l.style.marginTop = `-${this.editor.getOption(this.monaco.editor.EditorOption.lineHeight)}px`;
    const f = i.lines.last + 1;
    this.add = {
      getId: () => "nb-stmt-add",
      getDomNode: () => l,
      allowEditorOverflow: !0,
      getPosition: () => ({ position: { lineNumber: f, column: t.getLineMaxColumn(f) }, preference: [this.monaco.editor.ContentWidgetPositionPreference.BELOW] })
    }, this.editor.addContentWidget(this.add), this.avoidChips(), this.addInsideButton(i);
  }
  /** [+] at the end of the line that opens the statement's block (an if's, a loop's): a statement inside it. */
  addInsideButton(t) {
    var a;
    const n = t.inside, r = this.editor.getModel();
    if (!n || !r || n.at.line >= t.lines.last) return;
    const i = n.at.line + 1, o = document.createElement("span");
    o.className = "nb-stmt-ctl nb-stmt-ctl-inside" + (this.typing ? " nb-typing" : "");
    const s = document.createElement("button");
    s.type = "button", s.className = "nb-stmt-add", s.dataset.stmt = "add-inside", s.dataset.line = String(i), s.textContent = "+", s.title = `Add a statement inside ${n.label}`, s.setAttribute("aria-label", s.title), s.onmousedown = (c) => c.preventDefault(), s.onclick = () => void this.openPalette("inside"), o.appendChild(s), o.style.marginTop = `-${this.editor.getOption(this.monaco.editor.EditorOption.lineHeight)}px`;
    const l = ((a = this.reserved) == null ? void 0 : a.call(this, i)) ?? 0;
    l && (o.style.marginLeft = `${Math.ceil(l * this.editor.getOption(this.monaco.editor.EditorOption.fontInfo).typicalHalfwidthCharacterWidth) + 6}px`), this.addInside = {
      getId: () => "nb-stmt-add-inside",
      getDomNode: () => o,
      allowEditorOverflow: !0,
      getPosition: () => ({ position: { lineNumber: i, column: r.getLineMaxColumn(i) }, preference: [this.monaco.editor.ContentWidgetPositionPreference.BELOW] })
    }, this.editor.addContentWidget(this.addInside);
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
    this.handle.clear(), this.add && this.editor.removeContentWidget(this.add), this.add = null, this.addInside && this.editor.removeContentWidget(this.addInside), this.addInside = null;
  }
  // ── The palette ──────────────────────────────────────────────────────────
  async openPalette(t = "after") {
    var S, T, W;
    (S = this.palette) == null || S.close(), (T = this.menu) == null || T.close();
    const n = this.statement ?? await this.locate();
    if (!n) return;
    const r = n.inside ?? null;
    r || (t = "after");
    const i = () => t === "inside" && r ? { ...n, insertAt: r.at, indent: r.indent, lines: { ...n.lines, last: r.at.line }, palette: n.palette.filter((P) => !P.after) } : n;
    let o = i();
    const s = document.createElement("div");
    s.className = "nb-nav nb-stmt-palette", s.setAttribute("role", "dialog"), s.setAttribute("aria-label", "Add a statement");
    const l = document.createElement("div");
    l.className = "nb-nav-head";
    const a = document.createElement("span");
    l.appendChild(a);
    let c = !1;
    l.onmousedown = (P) => {
      if (P.target.closest("button")) return;
      P.preventDefault();
      const D = P.clientX - s.offsetLeft, V = P.clientY - s.offsetTop, _ = (F) => {
        c = !0, s.style.left = `${F.clientX - D}px`, s.style.top = `${F.clientY - V}px`;
      }, I = () => {
        document.removeEventListener("mousemove", _), document.removeEventListener("mouseup", I), m.focus({ preventScroll: !0 });
      };
      document.addEventListener("mousemove", _), document.addEventListener("mouseup", I);
    };
    const f = [];
    if (r) {
      const P = document.createElement("span");
      P.className = "nb-stmt-where";
      for (const [D, V] of [["after", "After"], ["inside", `Inside ${r.label}`]]) {
        const _ = document.createElement("button");
        _.type = "button", _.dataset.where = D, _.textContent = V, _.onmousedown = (I) => I.preventDefault(), _.onclick = () => p(D), f.push(_), P.appendChild(_);
      }
      l.appendChild(P);
    }
    const p = (P) => {
      t = P, o = i(), a.textContent = t === "inside" ? "Add" : `Add after line ${n.lines.last + 1}`, f.forEach((D) => D.setAttribute("aria-pressed", String(D.dataset.where === t))), d = 0, h();
    }, m = document.createElement("input");
    m.type = "search", m.placeholder = "Search, or describe what to add", m.setAttribute("aria-label", "Search statements and functions, or describe what to add");
    const g = document.createElement("div");
    g.className = "nb-nav-list", g.setAttribute("role", "listbox");
    const b = document.createElement("span");
    b.className = "nb-nav-help", b.textContent = r ? "↑↓ move · Enter add · Tab after/inside · Esc close" : "↑↓ move · Enter add · Esc close", Cd(), s.append(l, m, g, b), s.addEventListener("wheel", (P) => P.stopPropagation(), { passive: !0 });
    const k = (P) => ({ section: "AI", label: P, insert: "", expected: null, detail: "Generate with AI", kind: "ai" });
    let C = [], d = 0;
    const h = () => {
      const P = m.value.trim(), D = P.toLowerCase(), V = (M) => {
        const L = M.label.toLowerCase();
        return D ? L.startsWith(D) ? 0 : L.includes(D) ? 1 : M.detail.toLowerCase().includes(D) ? 2 : 3 : 0;
      }, _ = [...new Set(o.palette.map((M) => M.section))];
      C = o.palette.filter((M) => V(M) < 3).sort((M, L) => _.indexOf(M.section) - _.indexOf(L.section) || V(M) - V(L)), P && C.push(k(P)), d = Math.min(d, Math.max(0, C.length - 1)), g.replaceChildren();
      let I = "", F = "";
      C.forEach((M, L) => {
        if (M.kind === "ai") {
          const ee = document.createElement("div");
          ee.className = "nb-nav-sec", ee.textContent = "AI";
          const ie = document.createElement("div");
          ie.className = "nb-nav-item nb-stmt-ai" + (L === d ? " nb-sel" : ""), ie.setAttribute("role", "option"), ie.dataset.entry = "ai", ie.style.setProperty("--nb-group", "#7c3aed");
          const fe = document.createElement("span");
          fe.className = "nb-stmt-icon", fe.textContent = "✦";
          const bt = document.createElement("span");
          bt.className = "nb-stmt-text";
          const br = document.createElement("span");
          br.className = "nb-nav-name", br.textContent = "Generate with AI";
          const Rt = document.createElement("span");
          Rt.className = "nb-stmt-hint", Rt.textContent = `“${M.label}”`, bt.append(br, Rt), ie.append(fe, bt), ie.onmousedown = (ji) => ji.preventDefault(), ie.onmouseenter = () => this.shadow(null), ie.onclick = () => E(M), g.append(ee, ie);
          return;
        }
        const { symbol: O, colour: R } = Sd(M.kind ?? "expression");
        if (M.section !== I) {
          I = M.section, F = "";
          const ee = document.createElement("div");
          ee.className = "nb-nav-sec", ee.textContent = I, g.appendChild(ee);
        }
        if (M.group && M.group !== F) {
          F = M.group;
          const ee = document.createElement("div");
          ee.className = "nb-stmt-group", ee.dataset.group = F, ee.style.setProperty("--nb-group", R), ee.textContent = F, g.appendChild(ee);
        }
        const B = document.createElement("div");
        B.className = "nb-nav-item" + (L === d ? " nb-sel" : ""), B.setAttribute("role", "option"), B.dataset.entry = M.label, M.kind && (B.dataset.kind = M.kind), B.style.setProperty("--nb-group", R);
        const Q = document.createElement("span");
        if (Q.className = "nb-stmt-icon", Q.innerHTML = `<svg aria-hidden="true"><use href="#nb-i-${O}" width="100%" height="100%"/></svg>`, M.fails) {
          const ee = document.createElement("span");
          ee.className = "nb-stmt-fails", ee.title = "may fail", Q.appendChild(ee);
        }
        const K = document.createElement("span");
        K.className = "nb-stmt-text";
        const J = document.createElement("span");
        J.className = "nb-nav-name", J.textContent = M.label;
        const je = document.createElement("span");
        je.className = "nb-stmt-hint", je.textContent = M.detail, K.append(J, je), B.append(Q, K), B.title = M.detail, B.onmousedown = (ee) => ee.preventDefault(), B.onmouseenter = () => this.shadow(o, M), B.onmouseleave = () => this.shadow(o, C[d]), B.onclick = () => E(M), g.appendChild(B);
      }), this.shadow(o, C[d]), jd(g);
    }, v = (W = t === "inside" ? this.addInside : this.add) == null ? void 0 : W.getDomNode();
    v && (v.style.visibility = "hidden");
    const z = this.editor.onDidScrollChange(() => N()), j = () => {
      z.dispose(), this.editor.removeOverlayWidget(w), this.palette = null, this.shadow(null), v && (v.style.visibility = "");
    }, E = (P) => {
      var D;
      if (P.kind === "ai") {
        this.startThread(o, P.label, t, s, j);
        return;
      }
      if (P.section === "Functions") {
        this.callStep(o, P, s, j);
        return;
      }
      if ((D = P.types) != null && D.length) {
        this.typeStep(o, P, s, j, N);
        return;
      }
      j(), this.insert(o, P);
    };
    m.onblur = () => setTimeout(() => {
      var P;
      return (P = this.palette) == null ? void 0 : P.close();
    }, 0), m.oninput = () => {
      d = 0, h();
    }, m.onkeydown = (P) => {
      P.key === "Tab" && r ? (P.preventDefault(), p(t === "inside" ? "after" : "inside")) : P.key === "ArrowDown" || P.key === "ArrowUp" ? (P.preventDefault(), d = Math.max(0, Math.min(C.length - 1, d + (P.key === "ArrowDown" ? 1 : -1))), h()) : P.key === "Enter" ? (P.preventDefault(), C[d] && E(C[d])) : P.key === "Escape" && (P.preventDefault(), j(), this.editor.focus());
    };
    const w = {
      getId: () => "nb-stmt-palette",
      getDomNode: () => s,
      getPosition: () => null
    }, N = () => {
      if (c) return;
      const P = this.editor.getModel(), D = this.editor.getDomNode();
      if (!P || !D) return;
      const V = o.lines.last + 1, _ = this.editor.getLayoutInfo(), I = this.editor.getScrolledVisiblePosition({ lineNumber: V, column: P.getLineMaxColumn(V) }), F = v == null ? void 0 : v.getBoundingClientRect(), M = F && F.width ? F.right - D.getBoundingClientRect().left + 8 : ((I == null ? void 0 : I.left) ?? _.contentLeft) + 32, L = _.width - _.verticalScrollbarWidth - s.offsetWidth - 8;
      s.style.left = `${Math.max(_.contentLeft, Math.min(M, L))}px`, s.style.top = `${Math.max(4, Math.min((I == null ? void 0 : I.top) ?? 4, _.height - s.offsetHeight - 4))}px`;
    };
    this.editor.addOverlayWidget(w), this.palette = { close: j }, p(t), N(), m.focus({ preventScroll: !0 });
  }
  /** A description, to the page's AI chat: a thread for it (the chat's panel shows it), the palette closed; a note without a chat. */
  startThread(t, n, r, i, o) {
    var m, g, b;
    const s = this.editor.getModel();
    if (!s) return;
    if (!Dn) {
      (m = i.querySelector(".nb-stmt-note")) == null || m.remove();
      const k = document.createElement("p");
      k.className = "nb-stmt-note", k.textContent = "AI generation is not connected in this editor yet.", (g = i.querySelector(".nb-nav-list")) == null || g.before(k);
      return;
    }
    const l = s.getValue(), a = s.uri.path.replace(/^\//, ""), c = (k) => ({ ...k, offset: s.getOffsetAt({ lineNumber: k.line + 1, column: k.column + 1 }) }), f = { file: a, text: l, mode: "insert", where: r, statement: { file: a, start: c(t.span.start), end: c(t.span.end) }, line: t.lines.last, indent: t.indent };
    o(), this.editor.focus();
    const p = Dn.chat.startThread(n, f);
    (b = Dn.opened) == null || b.call(Dn, p);
  }
  model() {
    return this.editor.getModel();
  }
  /** `previewEdits` in this editor: this file's edits, their code as the shadow where it goes. */
  previewEdits(t, n) {
    var g;
    (g = this.aiPreview) == null || g.discard();
    const r = this.editor.getModel(), i = r == null ? void 0 : r.uri.path.replace(/^\//, ""), o = t.flatMap((b) => b.op === "edit" && b.file === i ? b.edits : []);
    let s = !1;
    const l = [], a = (b) => {
      if (s = !0, l.forEach((k) => k.dispose()), this.aiPreview === c && (this.aiPreview = null), this.shadow(null), b === "added" && r) {
        this.editor.pushUndoStop(), this.editor.executeEdits(
          "nb.stmt.ai",
          o.map((d) => ({ range: new this.monaco.Range(d.range.start.line + 1, d.range.start.column + 1, d.range.end.line + 1, d.range.end.column + 1), text: d.newText }))
        ), this.editor.pushUndoStop();
        const k = o.reduce((d, h) => h.range.start.offset > d.range.start.offset ? h : d), C = r.getPositionAt(r.getOffsetAt({ lineNumber: k.range.start.line + 1, column: k.range.start.column + 1 }) + k.newText.replace(/\s+$/, "").length);
        this.editor.setPosition(C), this.editor.revealLineInCenterIfOutsideViewport(C.lineNumber), this.editor.focus();
      }
      n(b);
    }, c = {
      add: () => !s && a(o.length ? "added" : "discarded"),
      discard: () => !s && a("discarded")
    };
    if (!r || !o.length)
      return a("discarded"), c;
    this.aiPreview = c;
    const f = o.reduce((b, k) => k.newText.length > b.newText.length ? k : b), p = f.range.start.column === 0 ? f.range.start.line : f.range.start.line + 1;
    this.showShadow(p, f.newText.replace(/^\n+|\s+$/g, "").split(`
`), "ai"), this.editor.revealLineInCenterIfOutsideViewport(Math.max(1, p));
    const m = this.monaco.KeyCode;
    return l.push(
      this.editor.onKeyDown((b) => {
        b.keyCode !== m.Enter && b.keyCode !== m.Escape || (b.preventDefault(), b.stopPropagation(), b.keyCode === m.Enter ? c.add() : c.discard());
      }),
      // The code changed: the edits no longer fit it.
      this.editor.onDidChangeModelContent(() => c.discard())
    ), c;
  }
  /** A variable before it is written: its type (each with the value it starts with) and its name, in the palette's panel. */
  typeStep(t, n, r, i, o) {
    const s = n.types ?? [];
    r.querySelectorAll("input").forEach((C) => C.onblur = null);
    const l = document.createElement("div");
    l.className = "nb-nav-head", l.textContent = "New variable";
    const a = (C, d) => {
      const h = document.createElement("div");
      h.className = "nb-stmt-field";
      const v = document.createElement("span");
      return v.className = "nb-stmt-label", v.textContent = C, h.append(v, d), h;
    }, c = document.createElement("input");
    c.className = "nb-stmt-name", c.value = n.name ?? "value", c.spellcheck = !1, c.setAttribute("aria-label", "Name of the variable");
    const f = document.createElement("div");
    f.className = "nb-nav-list nb-stmt-types", f.setAttribute("role", "radiogroup"), f.setAttribute("aria-label", "Type of the variable");
    const p = document.createElement("span");
    p.className = "nb-nav-help", p.textContent = "Type the name · ↑↓ choose the type · Enter add · Esc back", r.replaceChildren(l, a("Name", c), a("Type", f), p);
    let m = 0;
    const g = (C) => {
      const d = s[C], h = d.value === '""' ? '"$0"' : `\${${d.value}}`;
      return { ...n, label: d.type, insert: `${d.type} ${c.value.trim() || n.name} = ${h};`, expected: d.value === '""' ? null : d.type };
    }, b = () => {
      f.replaceChildren(
        ...s.map((C, d) => {
          const h = document.createElement("div");
          h.className = "nb-nav-item" + (d === m ? " nb-sel" : ""), h.setAttribute("role", "radio"), h.setAttribute("aria-checked", String(d === m)), h.dataset.type = C.type;
          const v = document.createElement("span");
          v.className = "nb-stmt-radio";
          const z = document.createElement("span");
          z.className = "nb-nav-name", z.textContent = C.type;
          const j = document.createElement("span");
          return j.className = "nb-nav-type", j.textContent = `starts as ${C.value}`, h.append(v, z, j), h.onmousedown = (E) => E.preventDefault(), h.onmouseenter = () => this.shadow(t, g(d)), h.onmouseleave = () => this.shadow(t, g(m)), h.onclick = () => {
            m = d, k();
          }, h;
        })
      ), c.classList.toggle("nb-bad", !Nd(c.value.trim())), this.shadow(t, g(m)), jd(f);
    }, k = () => {
      if (!Nd(c.value.trim())) return c.focus();
      i(), this.insert(t, g(m));
    };
    c.oninput = b, c.onkeydown = (C) => {
      C.key === "ArrowDown" || C.key === "ArrowUp" ? (C.preventDefault(), m = Math.max(0, Math.min(s.length - 1, m + (C.key === "ArrowDown" ? 1 : -1))), b()) : C.key === "Enter" ? (C.preventDefault(), k()) : C.key === "Escape" && (C.preventDefault(), i(), this.openPalette());
    }, c.onblur = () => setTimeout(() => {
      var C;
      return (C = this.palette) == null ? void 0 : C.close();
    }, 0), b(), o(), c.focus({ preventScroll: !0 }), c.select();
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
    var k, C, d;
    const n = this.editor.getModel();
    if (!n || n.getLineContent(t).trim() !== "/") return;
    const r = n.getLineContent(t).replace(/\/\s*$/, ""), i = () => new this.monaco.Range(t, 1, t, n.getLineMaxColumn(t)), o = n.getVersionId();
    this.edit([{ range: i(), text: r }]);
    let s = null;
    try {
      await ((C = (k = this.source).settled) == null ? void 0 : C.call(k)), s = await this.source.query(n.getValue(), "editor.recipes", { position: { line: t - 1, column: r.length } });
    } catch {
      s = null;
    }
    const l = () => {
      n.getLineContent(t) === r && this.edit([{ range: i(), text: r + "/" }]), this.editor.setPosition({ lineNumber: t, column: r.length + 2 }), this.editor.focus();
    };
    if (n.getVersionId() !== o + 1 || !s || s.recipes.length === 0) return l();
    (d = this.palette) == null || d.close(), Mh(), Cd();
    const a = s, c = document.createElement("div");
    c.className = "nb-nav nb-stmt-palette nb-recipes", c.setAttribute("role", "dialog"), c.setAttribute("aria-label", "Recipes");
    const f = { getId: () => "nb-recipes", getDomNode: () => c, getPosition: () => null };
    let p = !0;
    const m = (h) => {
      p && (p = !1, this.editor.removeOverlayWidget(f), this.palette = null, h && l());
    }, g = () => {
      const h = document.createElement("div");
      h.className = "nb-nav-head", h.textContent = `Recipes for line ${t}`;
      const v = document.createElement("input");
      v.type = "search", v.placeholder = "Search recipes", v.setAttribute("aria-label", "Search recipes");
      const z = document.createElement("div");
      z.className = "nb-nav-list", z.setAttribute("role", "listbox");
      const j = document.createElement("span");
      j.className = "nb-nav-help", j.textContent = "↑↓ move · Enter use · / a comment · Esc close", c.replaceChildren(h, v, z, j);
      let E = [], w = 0;
      const { symbol: N, colour: S } = Sd("call"), T = () => {
        var P;
        const W = v.value.trim().toLowerCase();
        E = a.recipes.filter((D) => !W || D.name.toLowerCase().includes(W) || D.summary.toLowerCase().includes(W)), w = Math.min(w, Math.max(0, E.length - 1)), z.replaceChildren(), E.forEach((D, V) => {
          const _ = document.createElement("div");
          _.className = "nb-nav-item" + (V === w ? " nb-sel" : ""), _.setAttribute("role", "option"), _.dataset.recipe = D.name, _.style.setProperty("--nb-group", S);
          const I = document.createElement("span");
          I.className = "nb-stmt-icon", I.innerHTML = `<svg aria-hidden="true"><use href="#nb-i-${N}" width="100%" height="100%"/></svg>`;
          const F = document.createElement("span");
          F.className = "nb-stmt-text";
          const M = document.createElement("span");
          M.className = "nb-nav-name", M.textContent = D.name;
          const L = document.createElement("span");
          L.className = "nb-stmt-hint", L.textContent = D.summary || Object.keys(D.params.properties ?? {}).join(", "), F.append(M, L), _.append(I, F), _.onmousedown = (O) => O.preventDefault(), _.onclick = () => b(D), z.appendChild(_);
        }), (P = z.querySelector(".nb-sel")) == null || P.scrollIntoView({ block: "nearest" });
      };
      c.onkeydown = null, v.oninput = () => {
        if (v.value === "/") {
          m(!1), this.edit([{ range: i(), text: r + "//" }]), this.editor.setPosition({ lineNumber: t, column: r.length + 3 }), this.editor.focus();
          return;
        }
        w = 0, T();
      }, v.onkeydown = (W) => {
        W.key === "ArrowDown" || W.key === "ArrowUp" ? (W.preventDefault(), w = Math.max(0, Math.min(E.length - 1, w + (W.key === "ArrowDown" ? 1 : -1))), T()) : W.key === "Enter" ? (W.preventDefault(), E[w] && b(E[w])) : W.key === "Escape" && (W.preventDefault(), m(!0));
      }, T(), v.focus();
    }, b = (h) => {
      var D;
      const v = Object.entries(h.params.properties ?? {}), z = document.createElement("div");
      z.className = "nb-nav-head nb-call-head";
      const j = document.createElement("button");
      j.type = "button", j.textContent = "‹", j.setAttribute("aria-label", "Back to the recipes"), j.onclick = () => g();
      const E = document.createElement("code");
      E.textContent = h.name, z.append(j, E);
      const w = document.createElement("div");
      w.className = "nb-call-args";
      const N = v.map(([V, _]) => {
        const I = document.createElement("label"), F = document.createElement("span");
        F.textContent = `${V} `;
        const M = document.createElement("em");
        M.textContent = _.type ?? _.description ?? "", F.appendChild(M);
        const L = document.createElement("input");
        return L.dataset.param = V, L.spellcheck = !1, I.append(F, L), w.appendChild(I), { name: V, type: _.type, input: L };
      }), S = document.createElement("p");
      S.className = "nb-recipe-why";
      const T = document.createElement("button");
      T.type = "button", T.className = "nb-call-write", T.textContent = "Use the recipe";
      const W = document.createElement("span");
      W.className = "nb-nav-help", W.textContent = "Enter use · Esc back";
      const P = async () => {
        const V = { parent: a.parent, index: a.index };
        for (const F of N)
          F.input.value !== "" && (V[F.name] = F.type === "integer" || F.type === "number" ? Number(F.input.value) : F.input.value);
        let _;
        try {
          _ = await this.source.query(n.getValue(), "op.preview", { op: h.name, params: V });
        } catch (F) {
          S.textContent = F instanceof Error ? F.message : String(F);
          return;
        }
        if (_.verdict !== "ok") {
          S.textContent = _.reasons.join("; ");
          return;
        }
        m(!1);
        const I = _.edits.flatMap(
          (F) => (F.op === "edit" ? F.edits ?? [] : []).map((M) => ({
            range: new this.monaco.Range(M.range.start.line + 1, M.range.start.column + 1, M.range.end.line + 1, M.range.end.column + 1),
            text: M.newText
          }))
        );
        n.getLineContent(t) === r && t < n.getLineCount() && I.push({ range: new this.monaco.Range(t, 1, t + 1, 1), text: "" }), this.editor.pushUndoStop(), this.edit(I), this.editor.pushUndoStop(), this.editor.focus();
      };
      T.onclick = () => void P(), c.replaceChildren(z, ...N.length ? [w] : [], S, T, W), c.onkeydown = (V) => {
        V.key === "Enter" ? (V.preventDefault(), P()) : V.key === "Escape" && (V.preventDefault(), g());
      }, (((D = N[0]) == null ? void 0 : D.input) ?? c).focus();
    };
    c.tabIndex = -1, c.addEventListener("focusout", (h) => {
      c.contains(h.relatedTarget) || setTimeout(() => p && !c.contains(document.activeElement) && m(!0), 0);
    }), this.editor.addOverlayWidget(f), this.palette = { close: () => m(!0) }, g();
  }
  /** Shows `e`'s code, faded, below statement `s` (where it would be written); none without them. */
  shadow(t, n) {
    if (!t || !n) {
      const i = this.shadowZone;
      i && this.editor.changeViewZones((o) => o.removeZone(i)), this.shadowZone = null, this.shadowRoom = null;
      return;
    }
    const r = w0(n.insert).split(`
`).map((i, o) => t.indent + (o === 0 && n.after === "same line" ? "}" + i : i));
    this.showShadow(t.lines.last + 1, r, n.label);
  }
  /** `lines`, faded, after line `after` (1-based), in a zone that only grows while the palette is open. */
  showShadow(t, n, r) {
    const i = this.shadowRoom;
    if (i && i.after === t && n.length <= i.lines) {
      i.node.dataset.entry = r, i.node.textContent = n.join(`
`);
      return;
    }
    this.editor.changeViewZones((o) => {
      this.shadowZone && o.removeZone(this.shadowZone);
      const s = this.editor.getOption(this.monaco.editor.EditorOption.fontInfo), l = document.createElement("div");
      l.className = "nb-stmt-shadow", l.dataset.entry = r, l.setAttribute("aria-hidden", "true"), l.style.font = `${s.fontSize}px/${s.lineHeight}px ${s.fontFamily}`, l.textContent = n.join(`
`);
      const a = Math.max(n.length, i && i.after === t ? i.lines : 0);
      this.shadowZone = o.addZone({ afterLineNumber: t, heightInLines: a, domNode: l }), this.shadowRoom = { after: t, lines: a, node: l };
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
    if (dc()) return l(Nh(s));
    r.querySelectorAll("input").forEach((a) => a.onblur = null), Lh(r, s, {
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
    const i = (n.after === "same line" ? "" : `
` + t.indent) + n.insert.split(`
`).join(`
` + t.indent), o = n.literal ? null : _h(i), s = o ? o.text : i, l = r.getOffsetAt({ lineNumber: t.insertAt.line + 1, column: t.insertAt.column + 1 }), a = o || n.literal ? -1 : s.indexOf("$0"), c = n.literal ? s : s.replace("$0", ""), f = r.getPositionAt(l);
    if (this.editor.pushUndoStop(), this.editor.executeEdits("nb.stmt.add", [{ range: new this.monaco.Range(f.lineNumber, f.column, f.lineNumber, f.column), text: c }]), this.editor.pushUndoStop(), o) {
      const m = r.getPositionAt(l + o.start), g = r.getPositionAt(l + o.end);
      this.editor.setSelection(new this.monaco.Selection(m.lineNumber, m.column, g.lineNumber, g.column)), this.editor.focus(), this.openHelper(m, n.expected ?? "any", !0);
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
    const n = document.createElement("p");
    n.append(`Moving it adds ${t.errors.length === 1 ? "an error" : `${t.errors.length} errors`}: `);
    const r = document.createElement("code");
    r.textContent = t.errors[0], n.appendChild(r), this.confirmBelow([n], "move", "Move anyway", () => this.apply(t));
  }
  /** Under the cursor's statement: what would happen, the action, and Cancel (focused, so Enter does nothing by accident). */
  confirmBelow(t, n, r, i) {
    var g, b;
    (g = this.confirm) == null || g.close();
    const o = this.statement, s = ((o == null ? void 0 : o.lines.last) ?? (((b = this.editor.getPosition()) == null ? void 0 : b.lineNumber) ?? 1) - 1) + 1, l = document.createElement("div");
    l.className = "nb-nav nb-stmt-confirm", l.setAttribute("role", "alertdialog");
    const a = document.createElement("button");
    a.type = "button", a.dataset.confirm = n, a.textContent = r;
    const c = document.createElement("button");
    c.type = "button", c.dataset.confirm = "cancel", c.textContent = "Cancel", l.append(...t, a, c), l.onmousedown = (k) => k.stopPropagation();
    const f = {
      getId: () => "nb-stmt-confirm",
      getDomNode: () => l,
      allowEditorOverflow: !0,
      getPosition: () => ({ position: { lineNumber: s, column: 1 }, preference: [this.monaco.editor.ContentWidgetPositionPreference.BELOW, this.monaco.editor.ContentWidgetPositionPreference.ABOVE] })
    }, p = () => {
      this.editor.removeContentWidget(f), this.confirm = null;
    };
    a.onclick = () => {
      p(), i();
    }, c.onclick = () => {
      p(), this.editor.focus();
    }, l.onkeydown = (k) => {
      k.key === "Escape" && (k.preventDefault(), p(), this.editor.focus());
    }, this.editor.addContentWidget(f), this.confirm = { close: p };
    const m = (k = 10) => requestAnimationFrame(() => {
      c.focus(), document.activeElement !== c && k > 0 && m(k - 1);
    });
    m();
  }
  // ── Refactoring (⋯) ──────────────────────────────────────────────────────
  /** The refactor menu beside ⋯: delete the statement, move it up or down. */
  openMenu() {
    var v, z, j;
    (v = this.menu) == null || v.close(), (z = this.palette) == null || z.close();
    const t = this.statement, n = (j = this.add) == null ? void 0 : j.getDomNode().querySelector(".nb-stmt-tools"), r = this.editor.getDomNode();
    if (!t || !n || !r) return;
    const i = document.createElement("div");
    i.className = "nb-nav nb-stmt-menu", i.setAttribute("role", "menu"), i.setAttribute("aria-label", "Refactor this statement"), i.tabIndex = -1;
    const o = document.createElement("div");
    o.className = "nb-nav-head", o.textContent = t.lines.first === t.lines.last ? `Line ${t.lines.first + 1}` : `Lines ${t.lines.first + 1}–${t.lines.last + 1}`;
    const l = [
      { id: "delete", label: "Delete this statement", key: "⇧⌘⌫", run: () => void this.deleteStatement(), danger: !0 },
      { id: "up", label: "Move up", key: "⌥↑", run: () => void this.moveBy("up"), off: t.index === 0 },
      { id: "down", label: "Move down", key: "⌥↓", run: () => void this.moveBy("down"), off: t.index >= t.count - 1 }
    ].filter((E) => !E.off);
    let a = 0;
    const c = l.map((E, w) => {
      const N = document.createElement("div");
      N.className = "nb-nav-item" + (E.danger ? " nb-danger" : ""), N.setAttribute("role", "menuitem"), N.dataset.action = E.id;
      const S = document.createElement("span");
      S.className = "nb-nav-name", S.textContent = E.label;
      const T = document.createElement("kbd");
      return T.textContent = E.key, N.append(S, T), N.onmousedown = (W) => W.preventDefault(), N.onmouseenter = () => f(w), N.onclick = () => {
        k(), E.run();
      }, N;
    }), f = (E) => {
      a = E, c.forEach((w, N) => w.classList.toggle("nb-sel", N === E));
    }, p = document.createElement("div");
    p.className = "nb-nav-list", p.append(...c), i.append(o, p);
    const m = { getId: () => "nb-stmt-menu", getDomNode: () => i, getPosition: () => null }, g = (E) => {
      i.contains(E.target) || k();
    }, b = this.editor.onDidScrollChange(() => k()), k = () => {
      var E;
      document.removeEventListener("mousedown", g, !0), b.dispose(), this.editor.removeOverlayWidget(m), ((E = this.menu) == null ? void 0 : E.close) === k && (this.menu = null);
    };
    i.onkeydown = (E) => {
      var w;
      E.key === "ArrowDown" || E.key === "ArrowUp" ? (E.preventDefault(), f((a + (E.key === "ArrowDown" ? 1 : c.length - 1)) % c.length)) : E.key === "Enter" ? (E.preventDefault(), (w = c[a]) == null || w.click()) : E.key === "Escape" && (E.preventDefault(), k(), this.editor.focus());
    }, this.editor.addOverlayWidget(m), this.menu = { close: k };
    const C = n.getBoundingClientRect(), d = r.getBoundingClientRect(), h = this.editor.getLayoutInfo();
    i.style.left = `${Math.max(h.contentLeft, Math.min(C.left - d.left, h.width - h.verticalScrollbarWidth - 258))}px`, i.style.top = `${Math.min(C.bottom - d.top + 4, h.height - i.offsetHeight - 4)}px`, f(0), setTimeout(() => document.addEventListener("mousedown", g, !0), 0), i.focus({ preventScroll: !0 });
  }
  /** Deletes the cursor's statement; when something below used it (errors it would add), says which lines first. */
  async deleteStatement() {
    const t = this.editor.getModel(), n = this.editor.getPosition();
    if (!t || !n) return;
    let r;
    try {
      r = await this.source.query(t.getValue(), "editor.delete", { position: { line: n.lineNumber - 1, column: n.column - 1 } });
    } catch {
      return;
    }
    const i = () => this.apply(r);
    if (r.errors.length === 0) return i();
    const o = document.createElement("p");
    o.textContent = `Something below uses it: deleting it adds ${r.errors.length === 1 ? "an error" : `${r.errors.length} errors`}.`;
    const s = document.createElement("ul");
    for (const l of r.errors.slice(0, 4)) {
      const a = document.createElement("li"), c = document.createElement("code");
      c.textContent = l.message;
      const f = l.line >= r.lines.first ? l.line + (r.lines.last - r.lines.first + 1) : l.line;
      a.append(`line ${f + 1}: `, c), s.appendChild(a);
    }
    if (r.errors.length > 4) {
      const l = document.createElement("li");
      l.textContent = `and ${r.errors.length - 4} more`, s.appendChild(l);
    }
    this.confirmBelow([o, s], "delete", "Delete anyway", i);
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
const Ld = "nb-helper-style", E0 = `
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
function z0() {
  if (document.getElementById(Ld)) return;
  const e = document.createElement("style");
  e.id = Ld, e.textContent = E0 + r0, document.head.appendChild(e);
}
function Td(e) {
  return e.kind === "toggle" ? 4 : e.kind === "slot" ? Math.min(24, (e.name ?? "").length + 5) : e.kind === "fix" && e.message ? Math.min(26, e.label.length + 4) : Math.min(24, e.label.length + 4);
}
class j0 {
  constructor(t, n, r, i = 300) {
    this.editor = t, this.monaco = n, this.source = r, this.delay = i, this.placed = [], this.shown = "", this.version = -1, this.previewed = [], this.timer = null, this.generation = 0, this.disposables = [], this.menu = null, this.navigator = null, this.acting = 0, this.waiting = !1, this.fixLine = -1, this.applying = !1, this.grown = [], z0(), this.preview = t.createDecorationsCollection(), this.drafts = t.createDecorationsCollection(), t.updateOptions({ quickSuggestions: !1, suggestOnTriggerCharacters: !1, wordBasedSuggestions: "off" }), this.disposables.push(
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
    ), this.rail = new v0(t, n, r), this.statements = new C0(t, n, r, (o, s) => void this.openAt(o, s), this.rail), this.statements.reserved = (o) => this.reservedAtEnd(o), this.schedule(0);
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
    this.navigator = await Jr.open(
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
    (t = this.navigator) == null || t.close(), this.navigator = await Jr.open(this.editor, this.monaco, this.source, () => this.navigatorClosed(), void 0, (n) => this.again(n));
  }
  /** The helper at a place, for a value of `expected` (after an edit that left one to write, the cursor there): what is typed goes into the code. */
  async openAt(t, n) {
    var r;
    (r = this.navigator) == null || r.close(), this.navigator = await Jr.open(this.editor, this.monaco, this.source, () => this.navigatorClosed(), { position: t, expected: n, prefix: "", typing: !0 }, (i) => this.again(i));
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
    var b, k, C;
    const n = this.editor.getModel();
    if (!n) return;
    if (!t && this.busy()) {
      this.waiting = !0;
      return;
    }
    const r = ++this.generation, i = n.getVersionId();
    let o, s = [];
    try {
      const d = (((b = this.editor.getPosition()) == null ? void 0 : b.lineNumber) ?? 1) - 1;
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
    this.placed.some((d) => !p(d)) && ((C = this.menu) == null || C.close());
    for (const d of this.placed.filter((h) => !p(h)))
      this.editor.removeContentWidget(d.widget), d.decorations.clear();
    this.placed = this.placed.filter(p), this.previewed = this.previewed.filter(p);
    for (const d of this.placed) d.node.style.visibility = "";
    const m = new Set(this.placed.map((d) => d.helper.id));
    for (const d of l) m.has(d.id) || this.place(d);
    this.showCursorLine(), this.statements.avoidChips();
    const g = this.placed.find((d) => d.helper.id === c);
    g && !g.node.contains(document.activeElement) && ua(g.node);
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
    }).reduce((i, o) => i + Td(o.helper), 0);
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
    const o = i ? " ".repeat(Td(t)) : "";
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
    const r = this.placed.find((C) => C.helper === n), i = (r == null ? void 0 : r.decorations.getRange(0)) ?? this.range(n.anchor), o = document.createElement("div");
    o.className = "nb-nav nb-helper-menu", o.setAttribute("role", "listbox"), o.onmousedown = (C) => {
      C.preventDefault(), C.stopPropagation();
    };
    const s = n.options;
    let l = Math.max(0, s.findIndex((C) => C.selected));
    const a = () => {
      var v;
      if (o.replaceChildren(), n.message || n.type) {
        const z = document.createElement("div");
        z.className = "nb-nav-head", z.textContent = n.message ?? n.type ?? "", o.appendChild(z);
      }
      const C = document.createElement("div");
      C.className = "nb-nav-list", s.forEach((z, j) => {
        const E = document.createElement("div");
        E.className = "nb-nav-item" + (j === l ? " nb-sel" : ""), E.setAttribute("role", "option"), E.dataset.option = z.label;
        const w = document.createElement("span");
        if (w.className = "nb-nav-name", w.textContent = z.label, E.appendChild(w), z.selected) {
          const N = document.createElement("span");
          N.className = "nb-nav-type nb-fit", N.textContent = "✓", E.appendChild(N);
        }
        E.onmouseenter = () => {
          var N;
          l !== j && (l = j, C.querySelectorAll(".nb-nav-item").forEach((S, T) => S.classList.toggle("nb-sel", T === j)), (N = z.edits) != null && N.length ? this.showPreview(z) : this.clearPreview());
        }, E.onclick = () => c(z), C.appendChild(E);
      }), o.appendChild(C);
      const d = document.createElement("span");
      d.className = "nb-nav-help", d.textContent = "↑↓ move · Enter/Tab apply · Esc close", o.appendChild(d);
      const h = s[l];
      (v = h == null ? void 0 : h.edits) != null && v.length ? this.showPreview(h) : this.clearPreview(), this.editor.layoutContentWidget(f);
    }, c = (C) => {
      var d;
      (d = C.edits) != null && d.length ? this.apply(C) : b();
    }, f = {
      getId: () => `nb-helper-menu-${n.id}`,
      getDomNode: () => o,
      getPosition: () => ({
        position: { lineNumber: i.endLineNumber, column: i.endColumn },
        preference: [this.monaco.editor.ContentWidgetPositionPreference.BELOW, this.monaco.editor.ContentWidgetPositionPreference.ABOVE]
      }),
      allowEditorOverflow: !0
    }, p = [
      this.editor.onKeyDown((C) => {
        const d = C.browserEvent.key;
        if (d === "ArrowDown" || d === "ArrowUp")
          l = (l + (d === "ArrowDown" ? 1 : s.length - 1)) % s.length, a();
        else if (d === "Home" || d === "End")
          l = d === "Home" ? 0 : s.length - 1, a();
        else if (d === "Enter" || d === "Tab") {
          const h = s[l];
          h && c(h);
        } else if (d === "Escape")
          b();
        else
          return;
        C.preventDefault(), C.stopPropagation();
      }),
      this.editor.onDidChangeModelContent(() => b()),
      this.editor.onDidBlurEditorWidget(() => b())
    ], m = (C) => {
      o.contains(C.target) || b();
    };
    let g = !0;
    const b = () => {
      g && (g = !1, p.forEach((C) => C.dispose()), document.removeEventListener("mousedown", m, !0), this.editor.removeContentWidget(f), this.clearPreview(), this.menu = null, this.resume());
    };
    document.addEventListener("mousedown", m, !0), this.editor.addContentWidget(f), this.menu = { close: b }, a(), this.editor.focus();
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
    r && (this.onCursorLine(r.r) || this.editor.setPosition({ lineNumber: r.r.endLineNumber, column: r.r.endColumn }), ua(r.p.node));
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
function ua(e, t = 10) {
  requestAnimationFrame(() => {
    const n = e.querySelector("button");
    n == null || n.focus(), n && document.activeElement !== n && t > 0 && ua(e, t - 1);
  });
}
function N0(e, t) {
  if (e === t) return null;
  let n = 0;
  const r = Math.min(e.length, t.length);
  for (; n < r && e.charCodeAt(n) === t.charCodeAt(n); ) n++;
  let i = 0;
  for (; i < r - n && e.charCodeAt(e.length - 1 - i) === t.charCodeAt(t.length - 1 - i); ) i++;
  return { start: n, end: e.length - i, text: t.slice(n, t.length - i) };
}
let $d = !1;
function M0(e) {
  $d || ($d = !0, e.languages.register({ id: "ballerina", extensions: [".bal"] }), e.languages.setLanguageConfiguration("ballerina", {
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
const L0 = {
  position: "relative",
  flex: 1,
  minHeight: 200,
  background: "var(--bviz-surface)"
};
function T0({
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
  const p = x.useRef(null), m = x.useRef(null), [g, b] = x.useState(!1), k = x.useRef(null), [C, d] = x.useState(null), h = x.useRef(f);
  h.current = f;
  const v = x.useCallback((w, N) => {
    p.current = w, m.current = N, M0(N), b(!0), c == null || c(w, N);
  }, [c]);
  x.useEffect(() => {
    const w = p.current, N = m.current;
    if (!g || !w || !N || !a) return;
    const S = new j0(w, N, a);
    k.current = S, S.rail.openLowCode = h.current ? (P) => {
      var D;
      return (D = h.current) == null ? void 0 : D.call(h, P);
    } : void 0;
    const T = () => d({ ...S.rail.state }), W = S.rail.subscribe(T);
    return T(), () => {
      W(), k.current = null, d(null), S.dispose();
    };
  }, [g, a]);
  const z = x.useCallback(
    (w, N) => {
      const S = (N == null ? void 0 : N.changes.map((T) => T.rangeOffset)) ?? [];
      t(w ?? "", S.length ? Math.min(...S) : void 0);
    },
    [t]
  ), j = x.useRef(null), E = x.useCallback(() => {
    const w = p.current, N = m.current, S = j.current, T = w == null ? void 0 : w.getModel();
    if (!w || !N || !S || !T) return;
    const W = S.decos.getRanges();
    N.editor.setModelMarkers(
      T,
      "ballerina-diag",
      S.items.map((P, D) => {
        const V = W[D];
        return {
          severity: P.severity,
          startLineNumber: V.startLineNumber,
          startColumn: V.startColumn,
          endLineNumber: V.endLineNumber,
          endColumn: V.endColumn,
          message: P.d.hint ? `${P.d.message}
${P.d.hint}` : P.d.message,
          source: P.d.code
        };
      })
    );
  }, []);
  return x.useEffect(() => {
    var I;
    const w = p.current, N = m.current, S = w == null ? void 0 : w.getModel();
    if (!w || !N || !S) return;
    const T = S.getValue(), W = l ?? T, P = W === T ? null : N0(W, T), D = P ? P.text.length - (P.end - P.start) : 0, V = [], _ = [];
    for (const F of s ?? []) {
      let M = typeof F.start == "number" ? F.start : P0(W, (F.line ?? 1) - 1, F.col ?? 0), L = typeof F.end == "number" && F.end > M ? F.end : M;
      if (P && !(L <= P.start))
        if (M >= P.end)
          M += D, L += D;
        else
          continue;
      const O = S.getPositionAt(M);
      let R = S.getPositionAt(L);
      if (R.lineNumber === O.lineNumber && R.column <= O.column) {
        const Q = S.getLineLength(O.lineNumber);
        R = { lineNumber: O.lineNumber, column: Q > 0 ? Math.max(Q + 1, O.column + 1) : O.column + 1 };
      }
      const B = F.severity === "warning" ? N.MarkerSeverity.Warning : F.severity === "info" ? N.MarkerSeverity.Hint : N.MarkerSeverity.Error;
      V.push({ d: F, severity: B }), _.push({
        range: new N.Range(O.lineNumber, O.column, R.lineNumber, R.column),
        options: {
          stickiness: N.editor.TrackedRangeStickiness.NeverGrowsWhenTypingAtEdges,
          glyphMarginClassName: `mv2-glyph-${F.severity ?? "error"}`,
          glyphMarginHoverMessage: { value: F.hint ? `${F.message}

${F.hint}` : F.message }
        }
      });
    }
    return (I = j.current) == null || I.decos.clear(), j.current = { decos: w.createDecorationsCollection(_), items: V }, E(), () => {
      var M, L;
      (M = j.current) == null || M.decos.clear(), j.current = null;
      const F = (L = p.current) == null ? void 0 : L.getModel();
      m.current && F && m.current.editor.setModelMarkers(F, "ballerina-diag", []);
    };
  }, [s, l, g, E]), x.useEffect(() => {
    const w = p.current;
    if (!g || !w) return;
    const N = w.onDidChangeModelContent((S) => {
      const T = j.current, W = w.getModel();
      if (!T || !W || T.items.length === 0) return;
      const P = T.decos.getRanges(), D = /* @__PURE__ */ new Set();
      for (const M of S.changes) {
        const L = M.rangeOffset, O = M.rangeOffset + M.text.length;
        P.forEach((R, B) => {
          const Q = W.getOffsetAt({ lineNumber: R.startLineNumber, column: R.startColumn }), K = W.getOffsetAt({ lineNumber: R.endLineNumber, column: R.endColumn });
          L <= K && O >= Q && D.add(B);
        });
      }
      if (D.size === 0) return;
      const V = T.items.map((M, L) => L).filter((M) => !D.has(M)), _ = T.decos.getRanges(), I = V.map((M) => ({ range: _[M], options: {} })), F = V.map((M) => T.items[M]);
      T.decos.set(
        I.map((M, L) => ({
          range: M.range,
          options: {
            stickiness: 1,
            glyphMarginClassName: `mv2-glyph-${F[L].d.severity ?? "error"}`,
            glyphMarginHoverMessage: { value: F[L].d.message }
          }
        }))
      ), T.items = F, E();
    });
    return () => N.dispose();
  }, [g, E]), /* @__PURE__ */ u.jsx("div", { style: { ...L0, ...r, display: "flex" }, "aria-label": n, children: /* @__PURE__ */ u.jsx("div", { style: { flex: 1, minWidth: 0, height: "100%" }, children: /* @__PURE__ */ u.jsx(
    Xx,
    {
      height: "100%",
      path: i,
      language: "ballerina",
      theme: "vs",
      value: e,
      onChange: z,
      onMount: v,
      options: {
        fontFamily: "var(--bviz-mono)",
        fontSize: 13,
        // Room between the lines for the flow rail's steps, so the rail reads as a line through them.
        lineHeight: C ? 24 : 0,
        // With the flow rail, the rail draws the line numbers after itself (its own are off).
        lineNumbers: C ? "off" : "on",
        minimap: { enabled: !1 },
        scrollBeyondLastLine: !1,
        // The scroll bar's track always there: code growing past the editor (a statement's shadow) does not change the layout.
        scrollbar: { vertical: "visible" },
        smoothScrolling: !0,
        renderLineHighlight: "gutter",
        tabSize: 4,
        wordWrap: "off",
        automaticLayout: !0,
        readOnly: o,
        glyphMargin: !0,
        // Menus and chips live on the page, above the panes around the editor.
        fixedOverflowWidgets: !0,
        overflowWidgetsDomNode: $0()
      }
    }
  ) }) });
}
function $0() {
  let e = document.getElementById("nb-monaco-overflow");
  return e || (e = document.createElement("div"), e.id = "nb-monaco-overflow", e.className = "monaco-editor", e.style.cssText = "position:fixed;top:0;left:0;width:0;height:0;z-index:50", document.body.append(e)), e;
}
function P0(e, t, n) {
  let r = 0;
  for (let i = 0; i < t; i++) {
    const o = e.indexOf(`
`, r);
    if (o < 0) return e.length;
    r = o + 1;
  }
  return Math.min(r + n, e.length);
}
const R0 = {
  display: "flex",
  alignItems: "center",
  gap: 10,
  padding: "8px 12px",
  borderBottom: "1px solid var(--bviz-border)",
  background: "var(--bviz-surface-alt)",
  fontSize: 12,
  fontFamily: "var(--bviz-mono)"
}, _0 = {
  display: "inline-flex",
  border: "1px solid var(--bviz-border)",
  borderRadius: 6,
  overflow: "hidden"
}, I0 = (e) => ({
  padding: "4px 12px",
  fontSize: 12,
  border: 0,
  background: e ? "var(--bviz-accent)" : "var(--bviz-surface)",
  color: e ? "#fff" : "var(--bviz-ink)",
  cursor: "pointer",
  fontFamily: "inherit"
}), D0 = {
  display: "flex",
  gap: 0,
  padding: "0 12px",
  borderBottom: "1px solid var(--bviz-border)",
  background: "var(--bviz-surface-alt)",
  overflowX: "auto"
}, A0 = (e) => ({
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
}), O0 = {
  width: 6,
  height: 6,
  borderRadius: "50%",
  background: "var(--bviz-warn)"
}, W0 = (e) => ({
  padding: "6px 12px",
  borderTop: "1px solid var(--bviz-border)",
  fontSize: 12,
  background: e === "err" ? "#fdecea" : e === "ok" ? "#e8f5e9" : "var(--bviz-surface-alt)",
  color: e === "err" ? "var(--bviz-danger)" : e === "ok" ? "var(--bviz-ok)" : "var(--bviz-ink-muted)",
  display: "flex",
  justifyContent: "space-between",
  alignItems: "center"
}), _r = {
  padding: "4px 10px",
  fontSize: 12,
  borderRadius: 6,
  border: "1px solid var(--bviz-border)",
  background: "var(--bviz-surface)",
  color: "var(--bviz-ink)",
  cursor: "pointer",
  fontFamily: "inherit"
};
function B0({ mode: e, onChange: t }) {
  return /* @__PURE__ */ u.jsx("div", { style: _0, role: "tablist", "aria-label": "Editor mode", children: ["text", "lowcode", "graph"].map((n) => /* @__PURE__ */ u.jsx(
    "button",
    {
      type: "button",
      role: "tab",
      "aria-selected": e === n,
      style: I0(e === n),
      onClick: () => t(n),
      children: n === "text" ? "Text" : n === "lowcode" ? "Low-code" : "Graph"
    },
    n
  )) });
}
function F0({
  files: e,
  activePath: t,
  dirtyPaths: n,
  onSelect: r
}) {
  return e.length <= 1 ? null : /* @__PURE__ */ u.jsx("div", { style: D0, role: "tablist", "aria-label": "Files", children: e.map((i) => /* @__PURE__ */ u.jsxs(
    "div",
    {
      role: "tab",
      "aria-selected": i.path === t,
      tabIndex: 0,
      style: A0(i.path === t),
      onClick: () => r(i.path),
      onKeyDown: (o) => {
        (o.key === "Enter" || o.key === " ") && (o.preventDefault(), r(i.path));
      },
      children: [
        i.path,
        n.has(i.path) && /* @__PURE__ */ u.jsx("span", { style: O0 })
      ]
    },
    i.path
  )) });
}
function H0({
  state: e,
  statusText: t,
  charCount: n
}) {
  return /* @__PURE__ */ u.jsxs("div", { style: W0(e), children: [
    /* @__PURE__ */ u.jsx("span", { children: t }),
    /* @__PURE__ */ u.jsxs("span", { style: { fontFamily: "var(--bviz-mono)" }, children: [
      n,
      " chars · saved locally"
    ] })
  ] });
}
function U0({ result: e }) {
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
const V0 = "balc.editor", K0 = 400, Ih = (e) => `${V0}.${e}.v1`;
function dl(e) {
  var t;
  try {
    const n = window.localStorage.getItem(Ih(e));
    if (!n) return null;
    const r = JSON.parse(n);
    return (t = r == null ? void 0 : r.files) != null && t.length ? r : null;
  } catch {
    return null;
  }
}
function Q0(e, t) {
  try {
    window.localStorage.setItem(Ih(e), JSON.stringify(t));
  } catch {
  }
}
const Y0 = (e) => ({
  border: e ? "none" : "1px solid var(--bviz-border)",
  borderRadius: e ? 0 : 10,
  background: "var(--bviz-surface)",
  display: "flex",
  flexDirection: "column",
  ...e ? { flex: 1, minHeight: 0 } : { minHeight: 540 },
  overflow: "hidden"
});
function q0(e) {
  const t = [];
  return e.errorCount > 0 && t.push(`${e.errorCount} error${e.errorCount === 1 ? "" : "s"}`), e.warningCount > 0 && t.push(`${e.warningCount} warning${e.warningCount === 1 ? "" : "s"}`), t.length === 0 && t.push(`${e.errors.length} issue${e.errors.length === 1 ? "" : "s"}`), t.join(", ") + (e.semanticRan ? "" : " (parse only)");
}
function G0({ id: e, initial: t, host: n, hideTopBar: r, onEditorMount: i }) {
  var M;
  const o = x.useMemo(
    () => t.map((L) => ({ ...L })),
    [t]
  ), [s, l] = x.useState(() => {
    var O, R, B;
    const L = (O = n == null ? void 0 : n.load) == null ? void 0 : O.call(n);
    if ((R = L == null ? void 0 : L.files) != null && R.length) return L.files;
    if (!n) {
      const Q = dl(e);
      if ((B = Q == null ? void 0 : Q.files) != null && B.length) return Q.files;
    }
    return o.map((Q) => ({ ...Q }));
  }), [a, c] = x.useState(() => {
    var O, R;
    const L = (O = n == null ? void 0 : n.load) == null ? void 0 : O.call(n);
    if (L != null && L.active) return L.active;
    if (!n) {
      const B = dl(e);
      if (B != null && B.active) return B.active;
    }
    return ((R = o[0]) == null ? void 0 : R.path) ?? "";
  }), [f, p] = x.useState(() => {
    if (n) return "text";
    const L = dl(e);
    return (L == null ? void 0 : L.mode) ?? "text";
  }), [m, g] = x.useState(null), [b, k] = x.useState([]), [C, d] = x.useState(!1), [h, v] = x.useState(!1), [z, j] = x.useState(null), E = x.useRef(null);
  x.useEffect(() => {
    n || Q0(e, { files: s, active: a, mode: f });
  }, [n, e, s, a, f]);
  const w = x.useRef(n == null ? void 0 : n.onChange);
  w.current = n == null ? void 0 : n.onChange, x.useEffect(() => {
    var L;
    (L = w.current) == null || L.call(w, s);
  }, [s]), x.useEffect(() => {
    if (n != null && n.subscribe)
      return n.subscribe((L) => {
        l(L.map((O) => ({ ...O })));
      });
  }, [n]), x.useEffect(() => {
    if (n != null && n.disableValidation) {
      d(!1), g(null);
      return;
    }
    return d(!0), E.current != null && window.clearTimeout(E.current), E.current = window.setTimeout(async () => {
      const L = s.map((R) => `// === ${R.path} ===
${R.content}`).join(`
`), O = await yh(L);
      g(O), k(s.map((R) => ({ path: R.path, content: R.content }))), d(!1);
    }, K0), () => {
      E.current != null && window.clearTimeout(E.current);
    };
  }, [s, n]);
  const N = x.useMemo(
    () => s.find((L) => L.path === a) ?? s[0],
    [s, a]
  ), S = x.useMemo(() => {
    const L = /* @__PURE__ */ new Map();
    let O = 2, R = 0;
    for (const B of b) {
      const Q = `// === ${B.path} ===
`;
      R += Q.length;
      const K = B.content.split(`
`).length;
      L.set(B.path, { lineStart: O, byteStart: R, lineCount: K }), R += B.content.length + 1, O += K + 1;
    }
    return L;
  }, [b]), T = x.useMemo(() => {
    const L = m == null ? void 0 : m.errors;
    if (!(L != null && L.length)) return [];
    const O = S.get(a ?? "");
    if (!O) return L;
    const { lineStart: R, byteStart: B, lineCount: Q } = O;
    return L.filter((K) => {
      const J = K.line ?? R;
      return J >= R && J < R + Q;
    }).map((K) => ({
      ...K,
      line: (K.line ?? R) - R + 1,
      start: K.start != null ? K.start - B : void 0,
      end: K.end != null ? K.end - B : void 0
    }));
  }, [m, S, a]), W = x.useMemo(() => {
    const L = /* @__PURE__ */ new Map();
    for (const O of o) L.set(O.path, O.content);
    return L;
  }, [o]), P = x.useMemo(() => {
    const L = /* @__PURE__ */ new Set();
    for (const O of s)
      W.get(O.path) !== O.content && L.add(O.path);
    return L;
  }, [s, W]), D = x.useCallback(
    (L) => {
      l(
        (O) => O.map((R) => R.path === a ? { ...R, content: L } : R)
      );
    },
    [a]
  ), V = x.useCallback(() => {
    var O;
    if (!window.confirm("Discard local changes and restore the original program?"))
      return;
    const L = o.map((R) => ({ ...R }));
    l(L), c(((O = L[0]) == null ? void 0 : O.path) ?? "");
  }, [o]), _ = x.useCallback(
    (L, O) => {
      l(
        (R) => R.map((B) => {
          if (B.path !== L.file) return B;
          const Q = B.content.slice(0, L.bodySpan.start), K = B.content.slice(L.bodySpan.end);
          return { ...B, content: Q + O + K };
        })
      );
    },
    []
  ), I = z ? "err" : C ? "pending" : m == null ? "none" : m.loadError ? "err" : m.valid ? "ok" : "err", F = z ? `Save failed: ${z}` : C ? "Validating…" : m == null ? n != null && n.disableValidation ? "Ready (host-managed validation)" : "Ready" : m.loadError ? m.loadError : m.valid && m.warningCount === 0 ? m.semanticRan ? "Parse + semantic OK" : "Parse OK" : q0(m);
  return /* @__PURE__ */ u.jsx(
    "div",
    {
      className: "mv2-demo balc-editor-mount",
      style: r ? { padding: 0, flex: 1, minHeight: 0, display: "flex", flexDirection: "column" } : { padding: 0 },
      children: /* @__PURE__ */ u.jsxs("div", { style: Y0(!!r), children: [
        !r && /* @__PURE__ */ u.jsxs("div", { style: R0, children: [
          /* @__PURE__ */ u.jsx("strong", { style: { fontSize: 12 }, children: "Ballerina Live Editor" }),
          /* @__PURE__ */ u.jsx(B0, { mode: f, onChange: p }),
          /* @__PURE__ */ u.jsx("span", { style: { flex: 1 } }),
          /* @__PURE__ */ u.jsx("span", { style: { color: "var(--bviz-ink-muted)" }, children: P.size > 0 ? `${P.size} file${P.size === 1 ? "" : "s"} modified` : "unmodified" }),
          (n == null ? void 0 : n.save) && /* @__PURE__ */ u.jsx(
            "button",
            {
              type: "button",
              style: {
                ..._r,
                background: P.size > 0 ? "var(--bviz-accent)" : _r.background,
                color: P.size > 0 ? "#fff" : _r.color,
                borderColor: P.size > 0 ? "var(--bviz-accent)" : _r.borderColor
              },
              onClick: async () => {
                if (n.save) {
                  v(!0), j(null);
                  try {
                    await n.save(s);
                  } catch (L) {
                    j(L instanceof Error ? L.message : String(L));
                  } finally {
                    v(!1);
                  }
                }
              },
              disabled: h || P.size === 0,
              title: "Write the current contents back to disk",
              children: h ? "… Saving" : "💾 Save"
            }
          ),
          /* @__PURE__ */ u.jsx(
            "button",
            {
              type: "button",
              style: _r,
              onClick: V,
              title: "Restore the original program",
              children: "⟳ Reset"
            }
          )
        ] }),
        r || f === "text" ? /* @__PURE__ */ u.jsxs(u.Fragment, { children: [
          !r && /* @__PURE__ */ u.jsx(
            F0,
            {
              files: s,
              activePath: a,
              dirtyPaths: P,
              onSelect: c
            }
          ),
          /* @__PURE__ */ u.jsx(
            T0,
            {
              path: N == null ? void 0 : N.path,
              value: (N == null ? void 0 : N.content) ?? "",
              onChange: D,
              ariaLabel: `Source for ${(N == null ? void 0 : N.path) ?? ""}`,
              diagnostics: T,
              diagnosticsText: (M = b.find((L) => L.path === (N == null ? void 0 : N.path))) == null ? void 0 : M.content,
              helpers: N != null && N.path.endsWith(".bal") ? W1 : null,
              onEditorMount: i
            },
            N == null ? void 0 : N.path
          ),
          /* @__PURE__ */ u.jsx(
            H0,
            {
              state: I,
              statusText: F,
              charCount: (N == null ? void 0 : N.content.length) ?? 0
            }
          ),
          m && /* @__PURE__ */ u.jsx(U0, { result: m })
        ] }) : f === "lowcode" && !r ? /* @__PURE__ */ u.jsx("div", { style: { flex: 1, display: "flex", padding: 12 }, children: /* @__PURE__ */ u.jsx(Sy, { files: s, onPatchBody: _ }) }) : r ? null : /* @__PURE__ */ u.jsx("div", { style: { flex: 1, display: "flex", padding: 12 }, children: /* @__PURE__ */ u.jsx(
          _1,
          {
            files: s,
            onFilesChange: (L) => l(L)
          }
        ) })
      ] })
    }
  );
}
const X0 = 30;
function Z0(e = "nbalc.agent.threads.v1") {
  return {
    load() {
      try {
        const t = JSON.parse(localStorage.getItem(e) ?? "[]");
        return Array.isArray(t) ? t : [];
      } catch {
        return [];
      }
    },
    save(t) {
      let n = [...t].sort((r, i) => i.updated - r.updated).slice(0, X0);
      for (; n.length; )
        try {
          localStorage.setItem(e, JSON.stringify(n));
          return;
        } catch {
          n = n.slice(0, -1);
        }
      localStorage.removeItem(e);
    }
  };
}
class J0 {
  constructor(t) {
    var r;
    this.o = t, this.listeners = /* @__PURE__ */ new Set(), this.running = /* @__PURE__ */ new Map(), this.shown = null, this.snapshot = () => this.state, this.subscribe = (i) => (this.listeners.add(i), () => this.listeners.delete(i));
    const n = (r = this.o).storage ?? (r.storage = Z0());
    this.state = { threads: n.load().sort((i, o) => o.updated - i.updated), active: null, busy: {} };
  }
  /** The model and where it runs, as the host says. */
  get about() {
    return this.o.host.about;
  }
  /** A new thread for a request at a place; its id now, the agent's answer later. */
  startThread(t, n) {
    const r = Date.now(), i = `t${r.toString(36)}${Math.random().toString(36).slice(2, 6)}`, o = { id: i, title: t.length > 60 ? t.slice(0, 57) + "…" : t, created: r, updated: r, ctx: n, entries: [{ role: "user", text: t, at: r }] };
    return this.set({ threads: [o, ...this.state.threads], active: i }), this.turn(i), i;
  }
  /** The user's next message in a thread: a follow-up request, or the answer to its question. */
  send(t, n) {
    !n.trim() || this.state.busy[t] || (this.update(t, (r) => ({ ...r, entries: [...r.entries, { role: "user", text: n.trim(), at: Date.now() }] })), this.turn(t));
  }
  select(t) {
    this.set({ active: t });
  }
  remove(t) {
    this.cancel(t), this.set({ threads: this.state.threads.filter((n) => n.id !== t), active: this.state.active === t ? null : this.state.active });
  }
  cancel(t) {
    var n;
    (n = this.running.get(t)) == null || n.abort();
  }
  /** Shows an edits entry in the editor (its shadow); the card's Add / Discard, or Enter / Esc there, settle it. */
  preview(t, n) {
    var o;
    const r = this.entry(t, n);
    if ((r == null ? void 0 : r.role) !== "agent" || r.kind !== "edits" || r.outcome || !this.o.preview) return;
    (o = this.shown) == null || o.handle.discard();
    const i = this.o.preview(r.edits, (s) => {
      var l;
      ((l = this.shown) == null ? void 0 : l.thread) === t && this.shown.entry === n && (this.shown = null), this.settle(t, n, s);
    });
    this.shown = { thread: t, entry: n, handle: i };
  }
  add(t, n) {
    var r, i;
    (((r = this.shown) == null ? void 0 : r.thread) !== t || this.shown.entry !== n) && this.preview(t, n), ((i = this.shown) == null ? void 0 : i.thread) === t && this.shown.entry === n && this.shown.handle.add();
  }
  discard(t, n) {
    var r;
    ((r = this.shown) == null ? void 0 : r.thread) === t && this.shown.entry === n ? this.shown.handle.discard() : this.settle(t, n, "discarded");
  }
  async turn(t) {
    var r, i;
    const n = new AbortController();
    this.running.set(t, n), this.setBusy(t, "Thinking…");
    try {
      let o = this.thread(t);
      const s = (i = (r = this.o).currentText) == null ? void 0 : i.call(r, o.ctx.file);
      s !== void 0 && s !== o.ctx.text && (o = this.update(t, (p) => ({ ...p, ctx: { ...p.ctx, text: s } })));
      const l = await this.o.host.turn(o, (p) => {
        p.kind === "status" ? this.setBusy(t, p.text) : p.kind === "tool" ? this.setBusy(t, `Writing… (${p.name.replace(/_/g, " ")})`) : this.setBusy(t, `Checking: ${p.messages[0]}`);
      }, n.signal), a = Date.now(), c = l.kind === "question" ? { role: "agent", kind: "question", question: l.question, options: l.options, bindings: l.bindings, at: a } : l.kind === "reply" ? { role: "agent", kind: "reply", text: l.text, at: a } : { role: "agent", kind: "edits", summary: l.summary, edits: l.edits, at: a }, f = this.update(t, (p) => ({ ...p, entries: [...p.entries, c] }));
      c.kind === "edits" && this.preview(t, f.entries.length - 1);
    } catch (o) {
      const s = n.signal.aborted ? "Stopped." : o instanceof Error ? o.message : String(o);
      this.update(t, (l) => ({ ...l, entries: [...l.entries, { role: "agent", kind: "error", text: s, at: Date.now() }] }));
    } finally {
      this.running.delete(t), this.setBusy(t, null);
    }
  }
  /** Records what the user did with the code; added code moves the thread's place past it. */
  settle(t, n, r) {
    this.update(t, (i) => {
      const o = i.entries.map((a, c) => c === n && a.role === "agent" && a.kind === "edits" ? { ...a, outcome: r } : a), s = i.entries[n], l = r === "added" && s.role === "agent" && s.kind === "edits" ? qh(i.ctx, s.edits) : i.ctx;
      return { ...i, entries: o, ctx: l };
    });
  }
  thread(t) {
    return this.state.threads.find((n) => n.id === t);
  }
  entry(t, n) {
    var r;
    return (r = this.thread(t)) == null ? void 0 : r.entries[n];
  }
  update(t, n) {
    let r;
    const i = this.state.threads.map((o) => o.id === t ? r = { ...n(o), updated: Date.now() } : o).sort((o, s) => s.updated - o.updated);
    return this.set({ threads: i }), r;
  }
  setBusy(t, n) {
    const r = { ...this.state.busy };
    n === null ? delete r[t] : r[t] = n, this.set({ busy: r }, !1);
  }
  set(t, n = !0) {
    this.state = { ...this.state, ...t }, n && t.threads && this.o.storage.save(this.state.threads);
    for (const r of this.listeners) r();
  }
}
const Pd = "nb-agent-style", ew = `
.nb-agent{display:flex;flex-direction:column;height:100%;min-height:0;font:13px/1.45 var(--bviz-sans);color:var(--bviz-ink);background:var(--bviz-surface)}
.nb-agent-head{display:flex;align-items:center;gap:8px;padding:8px 10px;border-bottom:1px solid var(--bviz-border)}
.nb-agent-head h2{flex:1;margin:0;font-size:13px;font-weight:600;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}
.nb-agent button{font:inherit;cursor:pointer;border:1px solid var(--bviz-border);background:var(--bviz-surface);color:var(--bviz-ink);border-radius:6px;padding:3px 10px}
.nb-agent button:hover:not(:disabled){border-color:var(--bviz-border-strong)}
.nb-agent button:disabled{opacity:.5;cursor:default}
.nb-agent button.primary{background:var(--bviz-accent);border-color:var(--bviz-accent);color:#fff}
.nb-agent button.link{border:none;background:none;padding:2px 4px;color:var(--bviz-ink-muted)}
.nb-agent-list{flex:1;overflow:auto;margin:0;padding:4px 0;list-style:none}
.nb-agent-list li{display:flex;align-items:center;gap:4px;padding:0 6px}
.nb-agent-list li>button:first-child{flex:1;min-width:0;text-align:left;border:none;padding:6px 8px;border-radius:6px;background:none}
.nb-agent-list li>button:first-child:hover{background:var(--bviz-surface-alt)}
.nb-agent-list .title{display:block;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}
.nb-agent-list .meta{display:block;font-size:11px;color:var(--bviz-ink-muted)}
.nb-agent-empty{padding:16px 12px;color:var(--bviz-ink-muted)}
.nb-agent-log{flex:1;overflow:auto;padding:10px;display:flex;flex-direction:column;gap:8px}
.nb-agent-msg{padding:7px 10px;border-radius:8px;max-width:92%;white-space:pre-wrap;word-break:break-word}
.nb-agent-msg.user{align-self:flex-end;background:var(--bviz-accent-bg)}
.nb-agent-msg.agent{align-self:flex-start;background:var(--bviz-surface-alt)}
.nb-agent-msg.error{align-self:flex-start;color:var(--bviz-danger);background:none;padding:0 2px}
.nb-agent-card{border:1px solid var(--bviz-border);border-radius:8px;padding:8px 10px;display:flex;flex-direction:column;gap:6px}
.nb-agent-card p{margin:0}
.nb-agent-card pre{margin:0;padding:6px 8px;background:var(--bviz-surface-alt);border-radius:6px;font:12px/1.4 var(--bviz-mono);white-space:pre;overflow:auto}
.nb-agent-options{display:flex;flex-direction:column;gap:4px}
.nb-agent-options button{text-align:left}
.nb-agent-options button.chosen{border-color:var(--bviz-accent);background:var(--bviz-accent-bg)}
.nb-agent-other{display:flex;gap:4px}
.nb-agent-other input{flex:1;min-width:0;font:inherit;padding:3px 8px;border:1px solid var(--bviz-border);border-radius:6px}
.nb-agent-row{display:flex;gap:6px;align-items:center;flex-wrap:wrap}
.nb-agent-outcome{font-size:12px;color:var(--bviz-ink-muted)}
.nb-agent-busy{display:flex;align-items:center;gap:8px;padding:0 10px 6px;color:var(--bviz-ink-muted);font-size:12px}
.nb-agent-compose{display:flex;gap:6px;padding:8px 10px;border-top:1px solid var(--bviz-border)}
.nb-agent-about{padding:4px 10px 8px;font-size:11px;color:var(--bviz-ink-muted)}
.nb-agent-compose textarea{flex:1;min-width:0;resize:none;font:inherit;padding:5px 8px;border:1px solid var(--bviz-border);border-radius:6px}
`;
function tw() {
  if (document.getElementById(Pd)) return;
  const e = document.createElement("style");
  e.id = Pd, e.textContent = ew, document.head.append(e);
}
function Dh({ chat: e, long: t }) {
  const n = e.about;
  return n ? /* @__PURE__ */ u.jsxs("p", { className: "nb-agent-about", children: [
    n.model,
    ", running ",
    n.where,
    ".",
    t && n.note ? ` ${n.note}` : "",
    " It can be wrong: check its code before adding it."
  ] }) : null;
}
function nw({ chat: e, onClose: t }) {
  x.useEffect(tw, []);
  const n = x.useSyncExternalStore(e.subscribe, e.snapshot), r = n.threads.find((o) => o.id === n.active), i = t && /* @__PURE__ */ u.jsx("button", { className: "link", onClick: t, "aria-label": "Hide the AI panel", title: "Hide", children: "×" });
  return r ? /* @__PURE__ */ u.jsx(rw, { chat: e, thread: r, busy: n.busy[r.id], close: i }) : /* @__PURE__ */ u.jsxs("section", { className: "nb-agent", "aria-label": "AI threads", children: [
    /* @__PURE__ */ u.jsxs("div", { className: "nb-agent-head", children: [
      /* @__PURE__ */ u.jsx("h2", { children: "AI" }),
      i
    ] }),
    n.threads.length === 0 ? /* @__PURE__ */ u.jsx("p", { className: "nb-agent-empty", children: "No threads yet. In the code, press [+] on a statement, describe what to add, and choose Generate with AI." }) : /* @__PURE__ */ u.jsx("ul", { className: "nb-agent-list", children: n.threads.map((o) => /* @__PURE__ */ u.jsxs("li", { children: [
      /* @__PURE__ */ u.jsxs("button", { onClick: () => e.select(o.id), children: [
        /* @__PURE__ */ u.jsx("span", { className: "title", children: o.title }),
        /* @__PURE__ */ u.jsxs("span", { className: "meta", children: [
          o.ctx.file,
          " · ",
          n.busy[o.id] ?? ow(o.updated)
        ] })
      ] }),
      /* @__PURE__ */ u.jsx("button", { className: "link", onClick: () => e.remove(o.id), "aria-label": `Delete the thread ${o.title}`, title: "Delete", children: "×" })
    ] }, o.id)) }),
    /* @__PURE__ */ u.jsx(Dh, { chat: e, long: !0 })
  ] });
}
function rw({ chat: e, thread: t, busy: n, close: r }) {
  var f;
  const i = x.useRef(null), [o, s] = x.useState("");
  x.useEffect(() => {
    var p;
    (p = i.current) == null || p.scrollTo({ top: i.current.scrollHeight });
  }, [t.entries.length, n]);
  const l = t.entries.length - 1, a = ((f = t.entries[l]) == null ? void 0 : f.role) === "agent" && t.entries[l].kind === "question", c = () => {
    e.send(t.id, o), s("");
  };
  return /* @__PURE__ */ u.jsxs("section", { className: "nb-agent", "aria-label": `AI thread: ${t.title}`, children: [
    /* @__PURE__ */ u.jsxs("div", { className: "nb-agent-head", children: [
      /* @__PURE__ */ u.jsx("button", { className: "link", onClick: () => e.select(null), "aria-label": "All threads", title: "All threads", children: "←" }),
      /* @__PURE__ */ u.jsx("h2", { title: t.title, children: t.title }),
      r
    ] }),
    /* @__PURE__ */ u.jsx("div", { className: "nb-agent-log", ref: i, "aria-live": "polite", children: t.entries.map((p, m) => /* @__PURE__ */ u.jsx(iw, { entry: p, index: m, answer: t.entries[m + 1], latest: m === l && !n, chat: e, thread: t }, m)) }),
    n && /* @__PURE__ */ u.jsxs("div", { className: "nb-agent-busy", children: [
      /* @__PURE__ */ u.jsx("span", { children: n }),
      /* @__PURE__ */ u.jsx("button", { className: "link", onClick: () => e.cancel(t.id), children: "Stop" })
    ] }),
    /* @__PURE__ */ u.jsxs("div", { className: "nb-agent-compose", children: [
      /* @__PURE__ */ u.jsx(
        "textarea",
        {
          rows: 2,
          value: o,
          placeholder: a ? "Or answer in your own words…" : "Ask for more, or ask about the code…",
          "aria-label": "Message to the AI agent",
          disabled: !!n,
          onChange: (p) => s(p.target.value),
          onKeyDown: (p) => {
            p.key === "Enter" && !p.shiftKey && (p.preventDefault(), c());
          }
        }
      ),
      /* @__PURE__ */ u.jsx("button", { className: "primary", onClick: c, disabled: !!n || !o.trim(), children: "Send" })
    ] }),
    /* @__PURE__ */ u.jsx(Dh, { chat: e })
  ] });
}
function iw({ entry: e, index: t, answer: n, latest: r, chat: i, thread: o }) {
  const [s, l] = x.useState("");
  if (e.role === "user") return /* @__PURE__ */ u.jsx("div", { className: "nb-agent-msg user", children: e.text });
  switch (e.kind) {
    case "reply":
      return /* @__PURE__ */ u.jsx("div", { className: "nb-agent-msg agent", children: e.text });
    case "error":
      return /* @__PURE__ */ u.jsx("div", { className: "nb-agent-msg error", children: e.text });
    case "question": {
      const a = (n == null ? void 0 : n.role) === "user" ? n.text : void 0;
      return /* @__PURE__ */ u.jsxs("div", { className: "nb-agent-card", role: "group", "aria-label": e.question, children: [
        /* @__PURE__ */ u.jsx("p", { children: e.question }),
        /* @__PURE__ */ u.jsx("div", { className: "nb-agent-options", children: e.options.map((c) => /* @__PURE__ */ u.jsx("button", { className: a === c ? "chosen" : "", disabled: !r, onClick: () => i.send(o.id, c), children: c }, c)) }),
        r && /* @__PURE__ */ u.jsxs("form", { className: "nb-agent-other", onSubmit: (c) => {
          c.preventDefault(), i.send(o.id, s);
        }, children: [
          /* @__PURE__ */ u.jsx("input", { value: s, placeholder: "Something else…", "aria-label": "Your own answer", onChange: (c) => l(c.target.value) }),
          /* @__PURE__ */ u.jsx("button", { type: "submit", disabled: !s.trim(), children: "Answer" })
        ] })
      ] });
    }
    case "edits": {
      const a = e.edits.flatMap((f) => f.op === "edit" ? f.edits.map((p) => p.newText.replace(/^\n+|\s+$/g, "")) : []).join(`

`), c = e.edits.filter((f) => f.op !== "edit" || f.file !== o.ctx.file).map((f) => "file" in f ? f.file : f.op);
      return /* @__PURE__ */ u.jsxs("div", { className: "nb-agent-card", "aria-label": "Code to add", children: [
        /* @__PURE__ */ u.jsx("p", { children: e.summary }),
        /* @__PURE__ */ u.jsx("pre", { children: a }),
        c.length > 0 && /* @__PURE__ */ u.jsxs("p", { className: "nb-agent-outcome", children: [
          "It also changes ",
          c.join(", "),
          ", which the editor does not apply here."
        ] }),
        e.outcome ? /* @__PURE__ */ u.jsx("span", { className: "nb-agent-outcome", children: e.outcome === "added" ? "Added to the code." : "Discarded." }) : /* @__PURE__ */ u.jsxs("div", { className: "nb-agent-row", children: [
          /* @__PURE__ */ u.jsx("button", { className: "primary", onClick: () => i.add(o.id, t), children: "Add" }),
          /* @__PURE__ */ u.jsx("button", { onClick: () => i.discard(o.id, t), children: "Discard" }),
          /* @__PURE__ */ u.jsx("button", { className: "link", onClick: () => i.preview(o.id, t), children: "Show in the code" })
        ] })
      ] });
    }
  }
}
function ow(e) {
  const t = (Date.now() - e) / 1e3;
  return t < 60 ? "just now" : t < 3600 ? `${Math.round(t / 60)} min ago` : t < 86400 ? `${Math.round(t / 3600)} h ago` : new Date(e).toLocaleDateString();
}
const sw = { "Qwen3.5-2B-q4f16_1-MLC": "about 1.1 GB" };
function lw(e) {
  if ("baseUrl" in e) return { model: e.model ?? "the server's model", where: `on ${new URL(e.baseUrl).host}` };
  const t = e.webllm ?? "Qwen3.5-2B-q4f16_1-MLC", n = t.replace(/-q\d\w*-MLC$/, "").replace(/-MLC$/, "").replace(/-(?=\d)/g, " "), r = sw[t];
  return {
    model: n,
    where: "in your browser (WebGPU); your code is not sent anywhere",
    note: `Downloaded once${r ? `, ${r},` : ""} on the first request, then kept by the browser.`
  };
}
function fw(e) {
  const t = e.worker instanceof Worker ? e.worker : new Worker(e.worker, { type: "module" });
  t.postMessage({ type: "init", engineBase: e.engineBase, model: e.model });
  let n = 1;
  const r = /* @__PURE__ */ new Map();
  t.onmessage = (o) => {
    var a, c;
    const s = o.data, l = r.get(s.id);
    l && (s.type === "event" ? (a = l.onEvent) == null || a.call(l, s.event) : s.type === "evalResult" ? (c = l.onResult) == null || c.call(l, s.result, s.done, s.total) : s.type === "done" ? (r.delete(s.id), l.resolve(s.turn ?? s.summary)) : s.type === "error" && (r.delete(s.id), l.reject(new Error(s.message))));
  };
  const i = (o, s, l) => new Promise((a, c) => {
    if (l != null && l.aborted) return c(new Error("cancelled"));
    const f = n++;
    r.set(f, { resolve: a, reject: c, ...s }), l == null || l.addEventListener("abort", () => t.postMessage({ type: "cancel", id: f }), { once: !0 }), t.postMessage({ ...o, id: f });
  });
  return {
    about: lw(e.model),
    turn: (o, s, l) => i({ type: "turn", thread: o }, { onEvent: s }, l),
    runEval: (o = {}) => i({ type: "eval", only: o.only }, { onEvent: o.onEvent, onResult: o.onResult }, o.signal),
    dispose: () => t.terminate()
  };
}
function Rd(e) {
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
let aw = 0;
const _d = (e, t) => {
  var n;
  return t && e.some((r) => r.path === t) ? t : (n = e.find((r) => r.path.endsWith(".bal"))) == null ? void 0 : n.path;
};
function cw(e) {
  const [t, n] = x.useState(!1), r = x.useSyncExternalStore(e.chat.subscribe, e.chat.snapshot);
  return x.useEffect(() => e.open(() => n(!0)), [e]), /* @__PURE__ */ u.jsxs("div", { className: "nbalc-with-chat", style: { flex: 1, minHeight: 0, display: "flex" }, children: [
    t ? /* @__PURE__ */ u.jsx("aside", { className: "nbalc-agent", style: { width: 340, flex: "none", minHeight: 0, borderRight: "1px solid var(--bviz-border, #e2e8f0)" }, children: /* @__PURE__ */ u.jsx(nw, { chat: e.chat, onClose: () => n(!1) }) }) : r.threads.length ? /* @__PURE__ */ u.jsx(
      "button",
      {
        type: "button",
        className: "nbalc-agent-tab",
        title: "The AI panel: your threads with the agent",
        onClick: () => n(!0),
        style: { flex: "none", width: 26, border: 0, borderRight: "1px solid var(--bviz-border, #e2e8f0)", background: "var(--bviz-surface-2, #f8fafc)", color: "#7c3aed", cursor: "pointer", writingMode: "vertical-rl", font: "600 12px var(--bviz-sans, system-ui)", padding: "10px 0" },
        children: "✦ AI"
      }
    ) : null,
    /* @__PURE__ */ u.jsx("div", { style: { flex: 1, minWidth: 0, minHeight: 0, display: "flex", flexDirection: "column" }, children: e.children })
  ] });
}
function uw(e) {
  const [t, n] = x.useState({ files: e.initial, active: _d(e.initial, e.active) }), [r, i] = x.useState(0);
  x.useEffect(
    () => e.listen((l, a) => {
      n({ files: l, active: _d(l, a) }), i((c) => c + 1);
    }),
    [e]
  );
  const { files: o, active: s } = t;
  return /* @__PURE__ */ u.jsx(
    G0,
    {
      id: `${e.id}.${r}`,
      initial: o,
      hideTopBar: !0,
      host: { load: () => ({ files: o, active: s }), onChange: e.onChange },
      onEditorMount: (l) => e.onEditor(l)
    },
    r
  );
}
function pw(e, t) {
  var m;
  t.engineBase && ey(new URL(t.engineBase, document.baseURI).href);
  const n = t.agent ? new J0({ host: t.agent, currentText: x0, preview: b0 }) : null;
  let r = () => {
  };
  y0(n ?? void 0, () => r());
  let i = t.files, o = null, s = t.active ?? ((m = t.files.find((g) => g.path.endsWith(".bal"))) == null ? void 0 : m.path), l = null, a = null;
  const c = (g) => {
    var b;
    if (!l) return void (a = g);
    a = null, l.revealLineInCenter(g), l.setPosition({ lineNumber: g, column: ((b = l.getModel()) == null ? void 0 : b.getLineFirstNonWhitespaceColumn(g)) || 1 }), l.focus();
  }, f = Gp(e);
  e.classList.add("nbalc-editor");
  const p = /* @__PURE__ */ u.jsx(
    uw,
    {
      id: `embed${aw++}`,
      initial: t.files,
      active: t.active,
      listen: (g) => (o = g, () => o = null),
      onChange: (g) => {
        var b;
        i = g, (b = t.onChange) == null || b.call(t, g);
      },
      onEditor: (g) => {
        l = g, a !== null && setTimeout(() => a !== null && c(a), 0);
      }
    }
  );
  return f.render(n ? /* @__PURE__ */ u.jsx(cw, { chat: n, open: (g) => r = g, children: p }) : p), {
    setFiles(g, b) {
      var k;
      i = g, s = b ?? ((k = g.find((C) => C.path.endsWith(".bal"))) == null ? void 0 : k.path), l = null, o == null || o(g, b);
    },
    goTo(g, b) {
      g !== s ? (s = g, l = null, a = b, o == null || o(i, g)) : c(b);
    },
    files: () => i,
    run: () => B1(Rd(i)),
    async errors() {
      return (await yh(Rd(i))).errors.filter((b) => !b.severity || b.severity === "error").map((b) => ({ message: b.message, line: b.line }));
    },
    dispose: () => f.unmount()
  };
}
export {
  fw as createWorkerAgentHost,
  pw as mountEditor
};
