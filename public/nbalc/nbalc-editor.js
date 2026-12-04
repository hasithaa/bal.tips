function Hh(e) {
  return e && e.__esModule && Object.prototype.hasOwnProperty.call(e, "default") ? e.default : e;
}
var Td = { exports: {} }, Yo = {}, $d = { exports: {} }, q = {};
/**
 * @license React
 * react.production.min.js
 *
 * Copyright (c) Facebook, Inc. and its affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */
var yi = Symbol.for("react.element"), Uh = Symbol.for("react.portal"), Vh = Symbol.for("react.fragment"), Kh = Symbol.for("react.strict_mode"), Qh = Symbol.for("react.profiler"), Yh = Symbol.for("react.provider"), qh = Symbol.for("react.context"), Gh = Symbol.for("react.forward_ref"), Zh = Symbol.for("react.suspense"), Xh = Symbol.for("react.memo"), Jh = Symbol.for("react.lazy"), wc = Symbol.iterator;
function em(e) {
  return e === null || typeof e != "object" ? null : (e = wc && e[wc] || e["@@iterator"], typeof e == "function" ? e : null);
}
var Pd = { isMounted: function() {
  return !1;
}, enqueueForceUpdate: function() {
}, enqueueReplaceState: function() {
}, enqueueSetState: function() {
} }, Rd = Object.assign, _d = {};
function pr(e, t, n) {
  this.props = e, this.context = t, this.refs = _d, this.updater = n || Pd;
}
pr.prototype.isReactComponent = {};
pr.prototype.setState = function(e, t) {
  if (typeof e != "object" && typeof e != "function" && e != null) throw Error("setState(...): takes an object of state variables to update or a function which returns an object of state variables.");
  this.updater.enqueueSetState(this, e, t, "setState");
};
pr.prototype.forceUpdate = function(e) {
  this.updater.enqueueForceUpdate(this, e, "forceUpdate");
};
function Ad() {
}
Ad.prototype = pr.prototype;
function aa(e, t, n) {
  this.props = e, this.context = t, this.refs = _d, this.updater = n || Pd;
}
var ca = aa.prototype = new Ad();
ca.constructor = aa;
Rd(ca, pr.prototype);
ca.isPureReactComponent = !0;
var kc = Array.isArray, Id = Object.prototype.hasOwnProperty, ua = { current: null }, Dd = { key: !0, ref: !0, __self: !0, __source: !0 };
function Od(e, t, n) {
  var r, i = {}, o = null, s = null;
  if (t != null) for (r in t.ref !== void 0 && (s = t.ref), t.key !== void 0 && (o = "" + t.key), t) Id.call(t, r) && !Dd.hasOwnProperty(r) && (i[r] = t[r]);
  var l = arguments.length - 2;
  if (l === 1) i.children = n;
  else if (1 < l) {
    for (var a = Array(l), c = 0; c < l; c++) a[c] = arguments[c + 2];
    i.children = a;
  }
  if (e && e.defaultProps) for (r in l = e.defaultProps, l) i[r] === void 0 && (i[r] = l[r]);
  return { $$typeof: yi, type: e, key: o, ref: s, props: i, _owner: ua.current };
}
function tm(e, t) {
  return { $$typeof: yi, type: e.type, key: t, ref: e.ref, props: e.props, _owner: e._owner };
}
function da(e) {
  return typeof e == "object" && e !== null && e.$$typeof === yi;
}
function nm(e) {
  var t = { "=": "=0", ":": "=2" };
  return "$" + e.replace(/[=:]/g, function(n) {
    return t[n];
  });
}
var Sc = /\/+/g;
function xs(e, t) {
  return typeof e == "object" && e !== null && e.key != null ? nm("" + e.key) : t.toString(36);
}
function no(e, t, n, r, i) {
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
        case yi:
        case Uh:
          s = !0;
      }
  }
  if (s) return s = e, i = i(s), e = r === "" ? "." + xs(s, 0) : r, kc(i) ? (n = "", e != null && (n = e.replace(Sc, "$&/") + "/"), no(i, t, n, "", function(c) {
    return c;
  })) : i != null && (da(i) && (i = tm(i, n + (!i.key || s && s.key === i.key ? "" : ("" + i.key).replace(Sc, "$&/") + "/") + e)), t.push(i)), 1;
  if (s = 0, r = r === "" ? "." : r + ":", kc(e)) for (var l = 0; l < e.length; l++) {
    o = e[l];
    var a = r + xs(o, l);
    s += no(o, t, n, a, i);
  }
  else if (a = em(e), typeof a == "function") for (e = a.call(e), l = 0; !(o = e.next()).done; ) o = o.value, a = r + xs(o, l++), s += no(o, t, n, a, i);
  else if (o === "object") throw t = String(e), Error("Objects are not valid as a React child (found: " + (t === "[object Object]" ? "object with keys {" + Object.keys(e).join(", ") + "}" : t) + "). If you meant to render a collection of children, use an array instead.");
  return s;
}
function Mi(e, t, n) {
  if (e == null) return e;
  var r = [], i = 0;
  return no(e, r, "", "", function(o) {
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
var Le = { current: null }, ro = { transition: null }, im = { ReactCurrentDispatcher: Le, ReactCurrentBatchConfig: ro, ReactCurrentOwner: ua };
function Fd() {
  throw Error("act(...) is not supported in production builds of React.");
}
q.Children = { map: Mi, forEach: function(e, t, n) {
  Mi(e, function() {
    t.apply(this, arguments);
  }, n);
}, count: function(e) {
  var t = 0;
  return Mi(e, function() {
    t++;
  }), t;
}, toArray: function(e) {
  return Mi(e, function(t) {
    return t;
  }) || [];
}, only: function(e) {
  if (!da(e)) throw Error("React.Children.only expected to receive a single React element child.");
  return e;
} };
q.Component = pr;
q.Fragment = Vh;
q.Profiler = Qh;
q.PureComponent = aa;
q.StrictMode = Kh;
q.Suspense = Zh;
q.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED = im;
q.act = Fd;
q.cloneElement = function(e, t, n) {
  if (e == null) throw Error("React.cloneElement(...): The argument must be a React element, but you passed " + e + ".");
  var r = Rd({}, e.props), i = e.key, o = e.ref, s = e._owner;
  if (t != null) {
    if (t.ref !== void 0 && (o = t.ref, s = ua.current), t.key !== void 0 && (i = "" + t.key), e.type && e.type.defaultProps) var l = e.type.defaultProps;
    for (a in t) Id.call(t, a) && !Dd.hasOwnProperty(a) && (r[a] = t[a] === void 0 && l !== void 0 ? l[a] : t[a]);
  }
  var a = arguments.length - 2;
  if (a === 1) r.children = n;
  else if (1 < a) {
    l = Array(a);
    for (var c = 0; c < a; c++) l[c] = arguments[c + 2];
    r.children = l;
  }
  return { $$typeof: yi, type: e.type, key: i, ref: o, props: r, _owner: s };
};
q.createContext = function(e) {
  return e = { $$typeof: qh, _currentValue: e, _currentValue2: e, _threadCount: 0, Provider: null, Consumer: null, _defaultValue: null, _globalName: null }, e.Provider = { $$typeof: Yh, _context: e }, e.Consumer = e;
};
q.createElement = Od;
q.createFactory = function(e) {
  var t = Od.bind(null, e);
  return t.type = e, t;
};
q.createRef = function() {
  return { current: null };
};
q.forwardRef = function(e) {
  return { $$typeof: Gh, render: e };
};
q.isValidElement = da;
q.lazy = function(e) {
  return { $$typeof: Jh, _payload: { _status: -1, _result: e }, _init: rm };
};
q.memo = function(e, t) {
  return { $$typeof: Xh, type: e, compare: t === void 0 ? null : t };
};
q.startTransition = function(e) {
  var t = ro.transition;
  ro.transition = {};
  try {
    e();
  } finally {
    ro.transition = t;
  }
};
q.unstable_act = Fd;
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
$d.exports = q;
var S = $d.exports;
const qn = /* @__PURE__ */ Hh(S);
/**
 * @license React
 * react-jsx-runtime.production.min.js
 *
 * Copyright (c) Facebook, Inc. and its affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */
var om = S, sm = Symbol.for("react.element"), lm = Symbol.for("react.fragment"), am = Object.prototype.hasOwnProperty, cm = om.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED.ReactCurrentOwner, um = { key: !0, ref: !0, __self: !0, __source: !0 };
function Wd(e, t, n) {
  var r, i = {}, o = null, s = null;
  n !== void 0 && (o = "" + n), t.key !== void 0 && (o = "" + t.key), t.ref !== void 0 && (s = t.ref);
  for (r in t) am.call(t, r) && !um.hasOwnProperty(r) && (i[r] = t[r]);
  if (e && e.defaultProps) for (r in t = e.defaultProps, t) i[r] === void 0 && (i[r] = t[r]);
  return { $$typeof: sm, type: e, key: o, ref: s, props: i, _owner: cm.current };
}
Yo.Fragment = lm;
Yo.jsx = Wd;
Yo.jsxs = Wd;
Td.exports = Yo;
var u = Td.exports, Bd = { exports: {} }, Ke = {}, Hd = { exports: {} }, Ud = {};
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
  function t(j, M) {
    var D = j.length;
    j.push(M);
    e: for (; 0 < D; ) {
      var _ = D - 1 >>> 1, O = j[_];
      if (0 < i(O, M)) j[_] = M, j[D] = O, D = _;
      else break e;
    }
  }
  function n(j) {
    return j.length === 0 ? null : j[0];
  }
  function r(j) {
    if (j.length === 0) return null;
    var M = j[0], D = j.pop();
    if (D !== M) {
      j[0] = D;
      e: for (var _ = 0, O = j.length, Q = O >>> 1; _ < Q; ) {
        var K = 2 * (_ + 1) - 1, J = j[K], je = K + 1, ee = j[je];
        if (0 > i(J, D)) je < O && 0 > i(ee, J) ? (j[_] = ee, j[je] = D, _ = je) : (j[_] = J, j[K] = D, _ = K);
        else if (je < O && 0 > i(ee, D)) j[_] = ee, j[je] = D, _ = je;
        else break e;
      }
    }
    return M;
  }
  function i(j, M) {
    var D = j.sortIndex - M.sortIndex;
    return D !== 0 ? D : j.id - M.id;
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
  var a = [], c = [], f = 1, p = null, m = 3, v = !1, C = !1, k = !1, N = typeof setTimeout == "function" ? setTimeout : null, d = typeof clearTimeout == "function" ? clearTimeout : null, h = typeof setImmediate < "u" ? setImmediate : null;
  typeof navigator < "u" && navigator.scheduling !== void 0 && navigator.scheduling.isInputPending !== void 0 && navigator.scheduling.isInputPending.bind(navigator.scheduling);
  function y(j) {
    for (var M = n(c); M !== null; ) {
      if (M.callback === null) r(c);
      else if (M.startTime <= j) r(c), M.sortIndex = M.expirationTime, t(a, M);
      else break;
      M = n(c);
    }
  }
  function E(j) {
    if (k = !1, y(j), !C) if (n(a) !== null) C = !0, A(w);
    else {
      var M = n(c);
      M !== null && B(E, M.startTime - j);
    }
  }
  function w(j, M) {
    C = !1, k && (k = !1, d(z), z = -1), v = !0;
    var D = m;
    try {
      for (y(M), p = n(a); p !== null && (!(p.expirationTime > M) || j && !F()); ) {
        var _ = p.callback;
        if (typeof _ == "function") {
          p.callback = null, m = p.priorityLevel;
          var O = _(p.expirationTime <= M);
          M = e.unstable_now(), typeof O == "function" ? p.callback = O : p === n(a) && r(a), y(M);
        } else r(a);
        p = n(a);
      }
      if (p !== null) var Q = !0;
      else {
        var K = n(c);
        K !== null && B(E, K.startTime - M), Q = !1;
      }
      return Q;
    } finally {
      p = null, m = D, v = !1;
    }
  }
  var x = !1, b = null, z = -1, $ = 5, T = -1;
  function F() {
    return !(e.unstable_now() - T < $);
  }
  function L() {
    if (b !== null) {
      var j = e.unstable_now();
      T = j;
      var M = !0;
      try {
        M = b(!0, j);
      } finally {
        M ? W() : (x = !1, b = null);
      }
    } else x = !1;
  }
  var W;
  if (typeof h == "function") W = function() {
    h(L);
  };
  else if (typeof MessageChannel < "u") {
    var U = new MessageChannel(), R = U.port2;
    U.port1.onmessage = L, W = function() {
      R.postMessage(null);
    };
  } else W = function() {
    N(L, 0);
  };
  function A(j) {
    b = j, x || (x = !0, W());
  }
  function B(j, M) {
    z = N(function() {
      j(e.unstable_now());
    }, M);
  }
  e.unstable_IdlePriority = 5, e.unstable_ImmediatePriority = 1, e.unstable_LowPriority = 4, e.unstable_NormalPriority = 3, e.unstable_Profiling = null, e.unstable_UserBlockingPriority = 2, e.unstable_cancelCallback = function(j) {
    j.callback = null;
  }, e.unstable_continueExecution = function() {
    C || v || (C = !0, A(w));
  }, e.unstable_forceFrameRate = function(j) {
    0 > j || 125 < j ? console.error("forceFrameRate takes a positive int between 0 and 125, forcing frame rates higher than 125 fps is not supported") : $ = 0 < j ? Math.floor(1e3 / j) : 5;
  }, e.unstable_getCurrentPriorityLevel = function() {
    return m;
  }, e.unstable_getFirstCallbackNode = function() {
    return n(a);
  }, e.unstable_next = function(j) {
    switch (m) {
      case 1:
      case 2:
      case 3:
        var M = 3;
        break;
      default:
        M = m;
    }
    var D = m;
    m = M;
    try {
      return j();
    } finally {
      m = D;
    }
  }, e.unstable_pauseExecution = function() {
  }, e.unstable_requestPaint = function() {
  }, e.unstable_runWithPriority = function(j, M) {
    switch (j) {
      case 1:
      case 2:
      case 3:
      case 4:
      case 5:
        break;
      default:
        j = 3;
    }
    var D = m;
    m = j;
    try {
      return M();
    } finally {
      m = D;
    }
  }, e.unstable_scheduleCallback = function(j, M, D) {
    var _ = e.unstable_now();
    switch (typeof D == "object" && D !== null ? (D = D.delay, D = typeof D == "number" && 0 < D ? _ + D : _) : D = _, j) {
      case 1:
        var O = -1;
        break;
      case 2:
        O = 250;
        break;
      case 5:
        O = 1073741823;
        break;
      case 4:
        O = 1e4;
        break;
      default:
        O = 5e3;
    }
    return O = D + O, j = { id: f++, callback: M, priorityLevel: j, startTime: D, expirationTime: O, sortIndex: -1 }, D > _ ? (j.sortIndex = D, t(c, j), n(a) === null && j === n(c) && (k ? (d(z), z = -1) : k = !0, B(E, D - _))) : (j.sortIndex = O, t(a, j), C || v || (C = !0, A(w))), j;
  }, e.unstable_shouldYield = F, e.unstable_wrapCallback = function(j) {
    var M = m;
    return function() {
      var D = m;
      m = M;
      try {
        return j.apply(this, arguments);
      } finally {
        m = D;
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
var fm = S, Ve = dm;
function I(e) {
  for (var t = "https://reactjs.org/docs/error-decoder.html?invariant=" + e, n = 1; n < arguments.length; n++) t += "&args[]=" + encodeURIComponent(arguments[n]);
  return "Minified React error #" + e + "; visit " + t + " for the full message or use the non-minified dev environment for full errors and additional helpful warnings.";
}
var Vd = /* @__PURE__ */ new Set(), Xr = {};
function Mn(e, t) {
  ir(e, t), ir(e + "Capture", t);
}
function ir(e, t) {
  for (Xr[e] = t, e = 0; e < t.length; e++) Vd.add(t[e]);
}
var Nt = !(typeof window > "u" || typeof window.document > "u" || typeof window.document.createElement > "u"), cl = Object.prototype.hasOwnProperty, pm = /^[:A-Z_a-z\u00C0-\u00D6\u00D8-\u00F6\u00F8-\u02FF\u0370-\u037D\u037F-\u1FFF\u200C-\u200D\u2070-\u218F\u2C00-\u2FEF\u3001-\uD7FF\uF900-\uFDCF\uFDF0-\uFFFD][:A-Z_a-z\u00C0-\u00D6\u00D8-\u00F6\u00F8-\u02FF\u0370-\u037D\u037F-\u1FFF\u200C-\u200D\u2070-\u218F\u2C00-\u2FEF\u3001-\uD7FF\uF900-\uFDCF\uFDF0-\uFFFD\-.0-9\u00B7\u0300-\u036F\u203F-\u2040]*$/, Cc = {}, Ec = {};
function hm(e) {
  return cl.call(Ec, e) ? !0 : cl.call(Cc, e) ? !1 : pm.test(e) ? Ec[e] = !0 : (Cc[e] = !0, !1);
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
var fa = /[\-:]([a-z])/g;
function pa(e) {
  return e[1].toUpperCase();
}
"accent-height alignment-baseline arabic-form baseline-shift cap-height clip-path clip-rule color-interpolation color-interpolation-filters color-profile color-rendering dominant-baseline enable-background fill-opacity fill-rule flood-color flood-opacity font-family font-size font-size-adjust font-stretch font-style font-variant font-weight glyph-name glyph-orientation-horizontal glyph-orientation-vertical horiz-adv-x horiz-origin-x image-rendering letter-spacing lighting-color marker-end marker-mid marker-start overline-position overline-thickness paint-order panose-1 pointer-events rendering-intent shape-rendering stop-color stop-opacity strikethrough-position strikethrough-thickness stroke-dasharray stroke-dashoffset stroke-linecap stroke-linejoin stroke-miterlimit stroke-opacity stroke-width text-anchor text-decoration text-rendering underline-position underline-thickness unicode-bidi unicode-range units-per-em v-alphabetic v-hanging v-ideographic v-mathematical vector-effect vert-adv-y vert-origin-x vert-origin-y word-spacing writing-mode xmlns:xlink x-height".split(" ").forEach(function(e) {
  var t = e.replace(
    fa,
    pa
  );
  ke[t] = new Te(t, 1, !1, e, null, !1, !1);
});
"xlink:actuate xlink:arcrole xlink:role xlink:show xlink:title xlink:type".split(" ").forEach(function(e) {
  var t = e.replace(fa, pa);
  ke[t] = new Te(t, 1, !1, e, "http://www.w3.org/1999/xlink", !1, !1);
});
["xml:base", "xml:lang", "xml:space"].forEach(function(e) {
  var t = e.replace(fa, pa);
  ke[t] = new Te(t, 1, !1, e, "http://www.w3.org/XML/1998/namespace", !1, !1);
});
["tabIndex", "crossOrigin"].forEach(function(e) {
  ke[e] = new Te(e, 1, !1, e.toLowerCase(), null, !1, !1);
});
ke.xlinkHref = new Te("xlinkHref", 1, !1, "xlink:href", "http://www.w3.org/1999/xlink", !0, !1);
["src", "href", "action", "formAction"].forEach(function(e) {
  ke[e] = new Te(e, 1, !1, e.toLowerCase(), null, !0, !0);
});
function ha(e, t, n, r) {
  var i = ke.hasOwnProperty(t) ? ke[t] : null;
  (i !== null ? i.type !== 0 : r || !(2 < t.length) || t[0] !== "o" && t[0] !== "O" || t[1] !== "n" && t[1] !== "N") && (gm(t, n, i, r) && (n = null), r || i === null ? hm(t) && (n === null ? e.removeAttribute(t) : e.setAttribute(t, "" + n)) : i.mustUseProperty ? e[i.propertyName] = n === null ? i.type === 3 ? !1 : "" : n : (t = i.attributeName, r = i.attributeNamespace, n === null ? e.removeAttribute(t) : (i = i.type, n = i === 3 || i === 4 && n === !0 ? "" : "" + n, r ? e.setAttributeNS(r, t, n) : e.setAttribute(t, n))));
}
var $t = fm.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED, Li = Symbol.for("react.element"), An = Symbol.for("react.portal"), In = Symbol.for("react.fragment"), ma = Symbol.for("react.strict_mode"), ul = Symbol.for("react.profiler"), Kd = Symbol.for("react.provider"), Qd = Symbol.for("react.context"), ga = Symbol.for("react.forward_ref"), dl = Symbol.for("react.suspense"), fl = Symbol.for("react.suspense_list"), va = Symbol.for("react.memo"), It = Symbol.for("react.lazy"), Yd = Symbol.for("react.offscreen"), zc = Symbol.iterator;
function br(e) {
  return e === null || typeof e != "object" ? null : (e = zc && e[zc] || e["@@iterator"], typeof e == "function" ? e : null);
}
var ue = Object.assign, ws;
function Rr(e) {
  if (ws === void 0) try {
    throw Error();
  } catch (n) {
    var t = n.stack.trim().match(/\n( *(at )?)/);
    ws = t && t[1] || "";
  }
  return `
` + ws + e;
}
var ks = !1;
function Ss(e, t) {
  if (!e || ks) return "";
  ks = !0;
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
    ks = !1, Error.prepareStackTrace = n;
  }
  return (e = e ? e.displayName || e.name : "") ? Rr(e) : "";
}
function vm(e) {
  switch (e.tag) {
    case 5:
      return Rr(e.type);
    case 16:
      return Rr("Lazy");
    case 13:
      return Rr("Suspense");
    case 19:
      return Rr("SuspenseList");
    case 0:
    case 2:
    case 15:
      return e = Ss(e.type, !1), e;
    case 11:
      return e = Ss(e.type.render, !1), e;
    case 1:
      return e = Ss(e.type, !0), e;
    default:
      return "";
  }
}
function pl(e) {
  if (e == null) return null;
  if (typeof e == "function") return e.displayName || e.name || null;
  if (typeof e == "string") return e;
  switch (e) {
    case In:
      return "Fragment";
    case An:
      return "Portal";
    case ul:
      return "Profiler";
    case ma:
      return "StrictMode";
    case dl:
      return "Suspense";
    case fl:
      return "SuspenseList";
  }
  if (typeof e == "object") switch (e.$$typeof) {
    case Qd:
      return (e.displayName || "Context") + ".Consumer";
    case Kd:
      return (e._context.displayName || "Context") + ".Provider";
    case ga:
      var t = e.render;
      return e = e.displayName, e || (e = t.displayName || t.name || "", e = e !== "" ? "ForwardRef(" + e + ")" : "ForwardRef"), e;
    case va:
      return t = e.displayName || null, t !== null ? t : pl(e.type) || "Memo";
    case It:
      t = e._payload, e = e._init;
      try {
        return pl(e(t));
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
      return pl(t);
    case 8:
      return t === ma ? "StrictMode" : "Mode";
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
function Xt(e) {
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
function bm(e) {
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
function Ti(e) {
  e._valueTracker || (e._valueTracker = bm(e));
}
function Gd(e) {
  if (!e) return !1;
  var t = e._valueTracker;
  if (!t) return !0;
  var n = t.getValue(), r = "";
  return e && (r = qd(e) ? e.checked ? "true" : "false" : e.value), e = r, e !== n ? (t.setValue(e), !0) : !1;
}
function vo(e) {
  if (e = e || (typeof document < "u" ? document : void 0), typeof e > "u") return null;
  try {
    return e.activeElement || e.body;
  } catch {
    return e.body;
  }
}
function hl(e, t) {
  var n = t.checked;
  return ue({}, t, { defaultChecked: void 0, defaultValue: void 0, value: void 0, checked: n ?? e._wrapperState.initialChecked });
}
function jc(e, t) {
  var n = t.defaultValue == null ? "" : t.defaultValue, r = t.checked != null ? t.checked : t.defaultChecked;
  n = Xt(t.value != null ? t.value : n), e._wrapperState = { initialChecked: r, initialValue: n, controlled: t.type === "checkbox" || t.type === "radio" ? t.checked != null : t.value != null };
}
function Zd(e, t) {
  t = t.checked, t != null && ha(e, "checked", t, !1);
}
function ml(e, t) {
  Zd(e, t);
  var n = Xt(t.value), r = t.type;
  if (n != null) r === "number" ? (n === 0 && e.value === "" || e.value != n) && (e.value = "" + n) : e.value !== "" + n && (e.value = "" + n);
  else if (r === "submit" || r === "reset") {
    e.removeAttribute("value");
    return;
  }
  t.hasOwnProperty("value") ? gl(e, t.type, n) : t.hasOwnProperty("defaultValue") && gl(e, t.type, Xt(t.defaultValue)), t.checked == null && t.defaultChecked != null && (e.defaultChecked = !!t.defaultChecked);
}
function Nc(e, t, n) {
  if (t.hasOwnProperty("value") || t.hasOwnProperty("defaultValue")) {
    var r = t.type;
    if (!(r !== "submit" && r !== "reset" || t.value !== void 0 && t.value !== null)) return;
    t = "" + e._wrapperState.initialValue, n || t === e.value || (e.value = t), e.defaultValue = t;
  }
  n = e.name, n !== "" && (e.name = ""), e.defaultChecked = !!e._wrapperState.initialChecked, n !== "" && (e.name = n);
}
function gl(e, t, n) {
  (t !== "number" || vo(e.ownerDocument) !== e) && (n == null ? e.defaultValue = "" + e._wrapperState.initialValue : e.defaultValue !== "" + n && (e.defaultValue = "" + n));
}
var _r = Array.isArray;
function Gn(e, t, n, r) {
  if (e = e.options, t) {
    t = {};
    for (var i = 0; i < n.length; i++) t["$" + n[i]] = !0;
    for (n = 0; n < e.length; n++) i = t.hasOwnProperty("$" + e[n].value), e[n].selected !== i && (e[n].selected = i), i && r && (e[n].defaultSelected = !0);
  } else {
    for (n = "" + Xt(n), t = null, i = 0; i < e.length; i++) {
      if (e[i].value === n) {
        e[i].selected = !0, r && (e[i].defaultSelected = !0);
        return;
      }
      t !== null || e[i].disabled || (t = e[i]);
    }
    t !== null && (t.selected = !0);
  }
}
function vl(e, t) {
  if (t.dangerouslySetInnerHTML != null) throw Error(I(91));
  return ue({}, t, { value: void 0, defaultValue: void 0, children: "" + e._wrapperState.initialValue });
}
function Mc(e, t) {
  var n = t.value;
  if (n == null) {
    if (n = t.children, t = t.defaultValue, n != null) {
      if (t != null) throw Error(I(92));
      if (_r(n)) {
        if (1 < n.length) throw Error(I(93));
        n = n[0];
      }
      t = n;
    }
    t == null && (t = ""), n = t;
  }
  e._wrapperState = { initialValue: Xt(n) };
}
function Xd(e, t) {
  var n = Xt(t.value), r = Xt(t.defaultValue);
  n != null && (n = "" + n, n !== e.value && (e.value = n), t.defaultValue == null && e.defaultValue !== n && (e.defaultValue = n)), r != null && (e.defaultValue = "" + r);
}
function Lc(e) {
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
function yl(e, t) {
  return e == null || e === "http://www.w3.org/1999/xhtml" ? Jd(t) : e === "http://www.w3.org/2000/svg" && t === "foreignObject" ? "http://www.w3.org/1999/xhtml" : e;
}
var $i, ef = function(e) {
  return typeof MSApp < "u" && MSApp.execUnsafeLocalFunction ? function(t, n, r, i) {
    MSApp.execUnsafeLocalFunction(function() {
      return e(t, n, r, i);
    });
  } : e;
}(function(e, t) {
  if (e.namespaceURI !== "http://www.w3.org/2000/svg" || "innerHTML" in e) e.innerHTML = t;
  else {
    for ($i = $i || document.createElement("div"), $i.innerHTML = "<svg>" + t.valueOf().toString() + "</svg>", t = $i.firstChild; e.firstChild; ) e.removeChild(e.firstChild);
    for (; t.firstChild; ) e.appendChild(t.firstChild);
  }
});
function Jr(e, t) {
  if (t) {
    var n = e.firstChild;
    if (n && n === e.lastChild && n.nodeType === 3) {
      n.nodeValue = t;
      return;
    }
  }
  e.textContent = t;
}
var Fr = {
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
}, xm = ["Webkit", "ms", "Moz", "O"];
Object.keys(Fr).forEach(function(e) {
  xm.forEach(function(t) {
    t = t + e.charAt(0).toUpperCase() + e.substring(1), Fr[t] = Fr[e];
  });
});
function tf(e, t, n) {
  return t == null || typeof t == "boolean" || t === "" ? "" : n || typeof t != "number" || t === 0 || Fr.hasOwnProperty(e) && Fr[e] ? ("" + t).trim() : t + "px";
}
function nf(e, t) {
  e = e.style;
  for (var n in t) if (t.hasOwnProperty(n)) {
    var r = n.indexOf("--") === 0, i = tf(n, t[n], r);
    n === "float" && (n = "cssFloat"), r ? e.setProperty(n, i) : e[n] = i;
  }
}
var wm = ue({ menuitem: !0 }, { area: !0, base: !0, br: !0, col: !0, embed: !0, hr: !0, img: !0, input: !0, keygen: !0, link: !0, meta: !0, param: !0, source: !0, track: !0, wbr: !0 });
function bl(e, t) {
  if (t) {
    if (wm[e] && (t.children != null || t.dangerouslySetInnerHTML != null)) throw Error(I(137, e));
    if (t.dangerouslySetInnerHTML != null) {
      if (t.children != null) throw Error(I(60));
      if (typeof t.dangerouslySetInnerHTML != "object" || !("__html" in t.dangerouslySetInnerHTML)) throw Error(I(61));
    }
    if (t.style != null && typeof t.style != "object") throw Error(I(62));
  }
}
function xl(e, t) {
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
var wl = null;
function ya(e) {
  return e = e.target || e.srcElement || window, e.correspondingUseElement && (e = e.correspondingUseElement), e.nodeType === 3 ? e.parentNode : e;
}
var kl = null, Zn = null, Xn = null;
function Tc(e) {
  if (e = wi(e)) {
    if (typeof kl != "function") throw Error(I(280));
    var t = e.stateNode;
    t && (t = Jo(t), kl(e.stateNode, e.type, t));
  }
}
function rf(e) {
  Zn ? Xn ? Xn.push(e) : Xn = [e] : Zn = e;
}
function of() {
  if (Zn) {
    var e = Zn, t = Xn;
    if (Xn = Zn = null, Tc(e), t) for (e = 0; e < t.length; e++) Tc(t[e]);
  }
}
function sf(e, t) {
  return e(t);
}
function lf() {
}
var Cs = !1;
function af(e, t, n) {
  if (Cs) return e(t, n);
  Cs = !0;
  try {
    return sf(e, t, n);
  } finally {
    Cs = !1, (Zn !== null || Xn !== null) && (lf(), of());
  }
}
function ei(e, t) {
  var n = e.stateNode;
  if (n === null) return null;
  var r = Jo(n);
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
  if (n && typeof n != "function") throw Error(I(231, t, typeof n));
  return n;
}
var Sl = !1;
if (Nt) try {
  var xr = {};
  Object.defineProperty(xr, "passive", { get: function() {
    Sl = !0;
  } }), window.addEventListener("test", xr, xr), window.removeEventListener("test", xr, xr);
} catch {
  Sl = !1;
}
function km(e, t, n, r, i, o, s, l, a) {
  var c = Array.prototype.slice.call(arguments, 3);
  try {
    t.apply(n, c);
  } catch (f) {
    this.onError(f);
  }
}
var Wr = !1, yo = null, bo = !1, Cl = null, Sm = { onError: function(e) {
  Wr = !0, yo = e;
} };
function Cm(e, t, n, r, i, o, s, l, a) {
  Wr = !1, yo = null, km.apply(Sm, arguments);
}
function Em(e, t, n, r, i, o, s, l, a) {
  if (Cm.apply(this, arguments), Wr) {
    if (Wr) {
      var c = yo;
      Wr = !1, yo = null;
    } else throw Error(I(198));
    bo || (bo = !0, Cl = c);
  }
}
function Ln(e) {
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
function $c(e) {
  if (Ln(e) !== e) throw Error(I(188));
}
function zm(e) {
  var t = e.alternate;
  if (!t) {
    if (t = Ln(e), t === null) throw Error(I(188));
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
        if (o === n) return $c(i), e;
        if (o === r) return $c(i), t;
        o = o.sibling;
      }
      throw Error(I(188));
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
        if (!s) throw Error(I(189));
      }
    }
    if (n.alternate !== r) throw Error(I(190));
  }
  if (n.tag !== 3) throw Error(I(188));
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
var ff = Ve.unstable_scheduleCallback, Pc = Ve.unstable_cancelCallback, jm = Ve.unstable_shouldYield, Nm = Ve.unstable_requestPaint, he = Ve.unstable_now, Mm = Ve.unstable_getCurrentPriorityLevel, ba = Ve.unstable_ImmediatePriority, pf = Ve.unstable_UserBlockingPriority, xo = Ve.unstable_NormalPriority, Lm = Ve.unstable_LowPriority, hf = Ve.unstable_IdlePriority, qo = null, gt = null;
function Tm(e) {
  if (gt && typeof gt.onCommitFiberRoot == "function") try {
    gt.onCommitFiberRoot(qo, e, void 0, (e.current.flags & 128) === 128);
  } catch {
  }
}
var st = Math.clz32 ? Math.clz32 : Rm, $m = Math.log, Pm = Math.LN2;
function Rm(e) {
  return e >>>= 0, e === 0 ? 32 : 31 - ($m(e) / Pm | 0) | 0;
}
var Pi = 64, Ri = 4194304;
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
function wo(e, t) {
  var n = e.pendingLanes;
  if (n === 0) return 0;
  var r = 0, i = e.suspendedLanes, o = e.pingedLanes, s = n & 268435455;
  if (s !== 0) {
    var l = s & ~i;
    l !== 0 ? r = Ar(l) : (o &= s, o !== 0 && (r = Ar(o)));
  } else s = n & ~i, s !== 0 ? r = Ar(s) : o !== 0 && (r = Ar(o));
  if (r === 0) return 0;
  if (t !== 0 && t !== r && !(t & i) && (i = r & -r, o = t & -t, i >= o || i === 16 && (o & 4194240) !== 0)) return t;
  if (r & 4 && (r |= n & 16), t = e.entangledLanes, t !== 0) for (e = e.entanglements, t &= r; 0 < t; ) n = 31 - st(t), i = 1 << n, r |= e[n], t &= ~i;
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
function Am(e, t) {
  for (var n = e.suspendedLanes, r = e.pingedLanes, i = e.expirationTimes, o = e.pendingLanes; 0 < o; ) {
    var s = 31 - st(o), l = 1 << s, a = i[s];
    a === -1 ? (!(l & n) || l & r) && (i[s] = _m(l, t)) : a <= t && (e.expiredLanes |= l), o &= ~l;
  }
}
function El(e) {
  return e = e.pendingLanes & -1073741825, e !== 0 ? e : e & 1073741824 ? 1073741824 : 0;
}
function mf() {
  var e = Pi;
  return Pi <<= 1, !(Pi & 4194240) && (Pi = 64), e;
}
function Es(e) {
  for (var t = [], n = 0; 31 > n; n++) t.push(e);
  return t;
}
function bi(e, t, n) {
  e.pendingLanes |= t, t !== 536870912 && (e.suspendedLanes = 0, e.pingedLanes = 0), e = e.eventTimes, t = 31 - st(t), e[t] = n;
}
function Im(e, t) {
  var n = e.pendingLanes & ~t;
  e.pendingLanes = t, e.suspendedLanes = 0, e.pingedLanes = 0, e.expiredLanes &= t, e.mutableReadLanes &= t, e.entangledLanes &= t, t = e.entanglements;
  var r = e.eventTimes;
  for (e = e.expirationTimes; 0 < n; ) {
    var i = 31 - st(n), o = 1 << i;
    t[i] = 0, r[i] = -1, e[i] = -1, n &= ~o;
  }
}
function xa(e, t) {
  var n = e.entangledLanes |= t;
  for (e = e.entanglements; n; ) {
    var r = 31 - st(n), i = 1 << r;
    i & t | e[r] & t && (e[r] |= t), n &= ~i;
  }
}
var X = 0;
function gf(e) {
  return e &= -e, 1 < e ? 4 < e ? e & 268435455 ? 16 : 536870912 : 4 : 1;
}
var vf, wa, yf, bf, xf, zl = !1, _i = [], Ht = null, Ut = null, Vt = null, ti = /* @__PURE__ */ new Map(), ni = /* @__PURE__ */ new Map(), Ot = [], Dm = "mousedown mouseup touchcancel touchend touchstart auxclick dblclick pointercancel pointerdown pointerup dragend dragstart drop compositionend compositionstart keydown keypress keyup input textInput copy cut paste click change contextmenu reset submit".split(" ");
function Rc(e, t) {
  switch (e) {
    case "focusin":
    case "focusout":
      Ht = null;
      break;
    case "dragenter":
    case "dragleave":
      Ut = null;
      break;
    case "mouseover":
    case "mouseout":
      Vt = null;
      break;
    case "pointerover":
    case "pointerout":
      ti.delete(t.pointerId);
      break;
    case "gotpointercapture":
    case "lostpointercapture":
      ni.delete(t.pointerId);
  }
}
function wr(e, t, n, r, i, o) {
  return e === null || e.nativeEvent !== o ? (e = { blockedOn: t, domEventName: n, eventSystemFlags: r, nativeEvent: o, targetContainers: [i] }, t !== null && (t = wi(t), t !== null && wa(t)), e) : (e.eventSystemFlags |= r, t = e.targetContainers, i !== null && t.indexOf(i) === -1 && t.push(i), e);
}
function Om(e, t, n, r, i) {
  switch (t) {
    case "focusin":
      return Ht = wr(Ht, e, t, n, r, i), !0;
    case "dragenter":
      return Ut = wr(Ut, e, t, n, r, i), !0;
    case "mouseover":
      return Vt = wr(Vt, e, t, n, r, i), !0;
    case "pointerover":
      var o = i.pointerId;
      return ti.set(o, wr(ti.get(o) || null, e, t, n, r, i)), !0;
    case "gotpointercapture":
      return o = i.pointerId, ni.set(o, wr(ni.get(o) || null, e, t, n, r, i)), !0;
  }
  return !1;
}
function wf(e) {
  var t = vn(e.target);
  if (t !== null) {
    var n = Ln(t);
    if (n !== null) {
      if (t = n.tag, t === 13) {
        if (t = cf(n), t !== null) {
          e.blockedOn = t, xf(e.priority, function() {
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
function io(e) {
  if (e.blockedOn !== null) return !1;
  for (var t = e.targetContainers; 0 < t.length; ) {
    var n = jl(e.domEventName, e.eventSystemFlags, t[0], e.nativeEvent);
    if (n === null) {
      n = e.nativeEvent;
      var r = new n.constructor(n.type, n);
      wl = r, n.target.dispatchEvent(r), wl = null;
    } else return t = wi(n), t !== null && wa(t), e.blockedOn = n, !1;
    t.shift();
  }
  return !0;
}
function _c(e, t, n) {
  io(e) && n.delete(t);
}
function Fm() {
  zl = !1, Ht !== null && io(Ht) && (Ht = null), Ut !== null && io(Ut) && (Ut = null), Vt !== null && io(Vt) && (Vt = null), ti.forEach(_c), ni.forEach(_c);
}
function kr(e, t) {
  e.blockedOn === t && (e.blockedOn = null, zl || (zl = !0, Ve.unstable_scheduleCallback(Ve.unstable_NormalPriority, Fm)));
}
function ri(e) {
  function t(i) {
    return kr(i, e);
  }
  if (0 < _i.length) {
    kr(_i[0], e);
    for (var n = 1; n < _i.length; n++) {
      var r = _i[n];
      r.blockedOn === e && (r.blockedOn = null);
    }
  }
  for (Ht !== null && kr(Ht, e), Ut !== null && kr(Ut, e), Vt !== null && kr(Vt, e), ti.forEach(t), ni.forEach(t), n = 0; n < Ot.length; n++) r = Ot[n], r.blockedOn === e && (r.blockedOn = null);
  for (; 0 < Ot.length && (n = Ot[0], n.blockedOn === null); ) wf(n), n.blockedOn === null && Ot.shift();
}
var Jn = $t.ReactCurrentBatchConfig, ko = !0;
function Wm(e, t, n, r) {
  var i = X, o = Jn.transition;
  Jn.transition = null;
  try {
    X = 1, ka(e, t, n, r);
  } finally {
    X = i, Jn.transition = o;
  }
}
function Bm(e, t, n, r) {
  var i = X, o = Jn.transition;
  Jn.transition = null;
  try {
    X = 4, ka(e, t, n, r);
  } finally {
    X = i, Jn.transition = o;
  }
}
function ka(e, t, n, r) {
  if (ko) {
    var i = jl(e, t, n, r);
    if (i === null) _s(e, t, r, So, n), Rc(e, r);
    else if (Om(i, e, t, n, r)) r.stopPropagation();
    else if (Rc(e, r), t & 4 && -1 < Dm.indexOf(e)) {
      for (; i !== null; ) {
        var o = wi(i);
        if (o !== null && vf(o), o = jl(e, t, n, r), o === null && _s(e, t, r, So, n), o === i) break;
        i = o;
      }
      i !== null && r.stopPropagation();
    } else _s(e, t, r, null, n);
  }
}
var So = null;
function jl(e, t, n, r) {
  if (So = null, e = ya(r), e = vn(e), e !== null) if (t = Ln(e), t === null) e = null;
  else if (n = t.tag, n === 13) {
    if (e = cf(t), e !== null) return e;
    e = null;
  } else if (n === 3) {
    if (t.stateNode.current.memoizedState.isDehydrated) return t.tag === 3 ? t.stateNode.containerInfo : null;
    e = null;
  } else t !== e && (e = null);
  return So = e, null;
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
        case ba:
          return 1;
        case pf:
          return 4;
        case xo:
        case Lm:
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
var Wt = null, Sa = null, oo = null;
function Sf() {
  if (oo) return oo;
  var e, t = Sa, n = t.length, r, i = "value" in Wt ? Wt.value : Wt.textContent, o = i.length;
  for (e = 0; e < n && t[e] === i[e]; e++) ;
  var s = n - e;
  for (r = 1; r <= s && t[n - r] === i[o - r]; r++) ;
  return oo = i.slice(e, 1 < r ? 1 - r : void 0);
}
function so(e) {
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
var hr = { eventPhase: 0, bubbles: 0, cancelable: 0, timeStamp: function(e) {
  return e.timeStamp || Date.now();
}, defaultPrevented: 0, isTrusted: 0 }, Ca = Qe(hr), xi = ue({}, hr, { view: 0, detail: 0 }), Hm = Qe(xi), zs, js, Sr, Go = ue({}, xi, { screenX: 0, screenY: 0, clientX: 0, clientY: 0, pageX: 0, pageY: 0, ctrlKey: 0, shiftKey: 0, altKey: 0, metaKey: 0, getModifierState: Ea, button: 0, buttons: 0, relatedTarget: function(e) {
  return e.relatedTarget === void 0 ? e.fromElement === e.srcElement ? e.toElement : e.fromElement : e.relatedTarget;
}, movementX: function(e) {
  return "movementX" in e ? e.movementX : (e !== Sr && (Sr && e.type === "mousemove" ? (zs = e.screenX - Sr.screenX, js = e.screenY - Sr.screenY) : js = zs = 0, Sr = e), zs);
}, movementY: function(e) {
  return "movementY" in e ? e.movementY : js;
} }), Ic = Qe(Go), Um = ue({}, Go, { dataTransfer: 0 }), Vm = Qe(Um), Km = ue({}, xi, { relatedTarget: 0 }), Ns = Qe(Km), Qm = ue({}, hr, { animationName: 0, elapsedTime: 0, pseudoElement: 0 }), Ym = Qe(Qm), qm = ue({}, hr, { clipboardData: function(e) {
  return "clipboardData" in e ? e.clipboardData : window.clipboardData;
} }), Gm = Qe(qm), Zm = ue({}, hr, { data: 0 }), Dc = Qe(Zm), Xm = {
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
function Ea() {
  return tg;
}
var ng = ue({}, xi, { key: function(e) {
  if (e.key) {
    var t = Xm[e.key] || e.key;
    if (t !== "Unidentified") return t;
  }
  return e.type === "keypress" ? (e = so(e), e === 13 ? "Enter" : String.fromCharCode(e)) : e.type === "keydown" || e.type === "keyup" ? Jm[e.keyCode] || "Unidentified" : "";
}, code: 0, location: 0, ctrlKey: 0, shiftKey: 0, altKey: 0, metaKey: 0, repeat: 0, locale: 0, getModifierState: Ea, charCode: function(e) {
  return e.type === "keypress" ? so(e) : 0;
}, keyCode: function(e) {
  return e.type === "keydown" || e.type === "keyup" ? e.keyCode : 0;
}, which: function(e) {
  return e.type === "keypress" ? so(e) : e.type === "keydown" || e.type === "keyup" ? e.keyCode : 0;
} }), rg = Qe(ng), ig = ue({}, Go, { pointerId: 0, width: 0, height: 0, pressure: 0, tangentialPressure: 0, tiltX: 0, tiltY: 0, twist: 0, pointerType: 0, isPrimary: 0 }), Oc = Qe(ig), og = ue({}, xi, { touches: 0, targetTouches: 0, changedTouches: 0, altKey: 0, metaKey: 0, ctrlKey: 0, shiftKey: 0, getModifierState: Ea }), sg = Qe(og), lg = ue({}, hr, { propertyName: 0, elapsedTime: 0, pseudoElement: 0 }), ag = Qe(lg), cg = ue({}, Go, {
  deltaX: function(e) {
    return "deltaX" in e ? e.deltaX : "wheelDeltaX" in e ? -e.wheelDeltaX : 0;
  },
  deltaY: function(e) {
    return "deltaY" in e ? e.deltaY : "wheelDeltaY" in e ? -e.wheelDeltaY : "wheelDelta" in e ? -e.wheelDelta : 0;
  },
  deltaZ: 0,
  deltaMode: 0
}), ug = Qe(cg), dg = [9, 13, 27, 32], za = Nt && "CompositionEvent" in window, Br = null;
Nt && "documentMode" in document && (Br = document.documentMode);
var fg = Nt && "TextEvent" in window && !Br, Cf = Nt && (!za || Br && 8 < Br && 11 >= Br), Fc = " ", Wc = !1;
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
var Dn = !1;
function pg(e, t) {
  switch (e) {
    case "compositionend":
      return zf(t);
    case "keypress":
      return t.which !== 32 ? null : (Wc = !0, Fc);
    case "textInput":
      return e = t.data, e === Fc && Wc ? null : e;
    default:
      return null;
  }
}
function hg(e, t) {
  if (Dn) return e === "compositionend" || !za && Ef(e, t) ? (e = Sf(), oo = Sa = Wt = null, Dn = !1, e) : null;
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
function Bc(e) {
  var t = e && e.nodeName && e.nodeName.toLowerCase();
  return t === "input" ? !!mg[e.type] : t === "textarea";
}
function jf(e, t, n, r) {
  rf(r), t = Co(t, "onChange"), 0 < t.length && (n = new Ca("onChange", "change", null, n, r), e.push({ event: n, listeners: t }));
}
var Hr = null, ii = null;
function gg(e) {
  Df(e, 0);
}
function Zo(e) {
  var t = Wn(e);
  if (Gd(t)) return e;
}
function vg(e, t) {
  if (e === "change") return t;
}
var Nf = !1;
if (Nt) {
  var Ms;
  if (Nt) {
    var Ls = "oninput" in document;
    if (!Ls) {
      var Hc = document.createElement("div");
      Hc.setAttribute("oninput", "return;"), Ls = typeof Hc.oninput == "function";
    }
    Ms = Ls;
  } else Ms = !1;
  Nf = Ms && (!document.documentMode || 9 < document.documentMode);
}
function Uc() {
  Hr && (Hr.detachEvent("onpropertychange", Mf), ii = Hr = null);
}
function Mf(e) {
  if (e.propertyName === "value" && Zo(ii)) {
    var t = [];
    jf(t, ii, e, ya(e)), af(gg, t);
  }
}
function yg(e, t, n) {
  e === "focusin" ? (Uc(), Hr = t, ii = n, Hr.attachEvent("onpropertychange", Mf)) : e === "focusout" && Uc();
}
function bg(e) {
  if (e === "selectionchange" || e === "keyup" || e === "keydown") return Zo(ii);
}
function xg(e, t) {
  if (e === "click") return Zo(t);
}
function wg(e, t) {
  if (e === "input" || e === "change") return Zo(t);
}
function kg(e, t) {
  return e === t && (e !== 0 || 1 / e === 1 / t) || e !== e && t !== t;
}
var at = typeof Object.is == "function" ? Object.is : kg;
function oi(e, t) {
  if (at(e, t)) return !0;
  if (typeof e != "object" || e === null || typeof t != "object" || t === null) return !1;
  var n = Object.keys(e), r = Object.keys(t);
  if (n.length !== r.length) return !1;
  for (r = 0; r < n.length; r++) {
    var i = n[r];
    if (!cl.call(t, i) || !at(e[i], t[i])) return !1;
  }
  return !0;
}
function Vc(e) {
  for (; e && e.firstChild; ) e = e.firstChild;
  return e;
}
function Kc(e, t) {
  var n = Vc(e);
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
    n = Vc(n);
  }
}
function Lf(e, t) {
  return e && t ? e === t ? !0 : e && e.nodeType === 3 ? !1 : t && t.nodeType === 3 ? Lf(e, t.parentNode) : "contains" in e ? e.contains(t) : e.compareDocumentPosition ? !!(e.compareDocumentPosition(t) & 16) : !1 : !1;
}
function Tf() {
  for (var e = window, t = vo(); t instanceof e.HTMLIFrameElement; ) {
    try {
      var n = typeof t.contentWindow.location.href == "string";
    } catch {
      n = !1;
    }
    if (n) e = t.contentWindow;
    else break;
    t = vo(e.document);
  }
  return t;
}
function ja(e) {
  var t = e && e.nodeName && e.nodeName.toLowerCase();
  return t && (t === "input" && (e.type === "text" || e.type === "search" || e.type === "tel" || e.type === "url" || e.type === "password") || t === "textarea" || e.contentEditable === "true");
}
function Sg(e) {
  var t = Tf(), n = e.focusedElem, r = e.selectionRange;
  if (t !== n && n && n.ownerDocument && Lf(n.ownerDocument.documentElement, n)) {
    if (r !== null && ja(n)) {
      if (t = r.start, e = r.end, e === void 0 && (e = t), "selectionStart" in n) n.selectionStart = t, n.selectionEnd = Math.min(e, n.value.length);
      else if (e = (t = n.ownerDocument || document) && t.defaultView || window, e.getSelection) {
        e = e.getSelection();
        var i = n.textContent.length, o = Math.min(r.start, i);
        r = r.end === void 0 ? o : Math.min(r.end, i), !e.extend && o > r && (i = r, r = o, o = i), i = Kc(n, o);
        var s = Kc(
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
var Cg = Nt && "documentMode" in document && 11 >= document.documentMode, On = null, Nl = null, Ur = null, Ml = !1;
function Qc(e, t, n) {
  var r = n.window === n ? n.document : n.nodeType === 9 ? n : n.ownerDocument;
  Ml || On == null || On !== vo(r) || (r = On, "selectionStart" in r && ja(r) ? r = { start: r.selectionStart, end: r.selectionEnd } : (r = (r.ownerDocument && r.ownerDocument.defaultView || window).getSelection(), r = { anchorNode: r.anchorNode, anchorOffset: r.anchorOffset, focusNode: r.focusNode, focusOffset: r.focusOffset }), Ur && oi(Ur, r) || (Ur = r, r = Co(Nl, "onSelect"), 0 < r.length && (t = new Ca("onSelect", "select", null, t, n), e.push({ event: t, listeners: r }), t.target = On)));
}
function Ii(e, t) {
  var n = {};
  return n[e.toLowerCase()] = t.toLowerCase(), n["Webkit" + e] = "webkit" + t, n["Moz" + e] = "moz" + t, n;
}
var Fn = { animationend: Ii("Animation", "AnimationEnd"), animationiteration: Ii("Animation", "AnimationIteration"), animationstart: Ii("Animation", "AnimationStart"), transitionend: Ii("Transition", "TransitionEnd") }, Ts = {}, $f = {};
Nt && ($f = document.createElement("div").style, "AnimationEvent" in window || (delete Fn.animationend.animation, delete Fn.animationiteration.animation, delete Fn.animationstart.animation), "TransitionEvent" in window || delete Fn.transitionend.transition);
function Xo(e) {
  if (Ts[e]) return Ts[e];
  if (!Fn[e]) return e;
  var t = Fn[e], n;
  for (n in t) if (t.hasOwnProperty(n) && n in $f) return Ts[e] = t[n];
  return e;
}
var Pf = Xo("animationend"), Rf = Xo("animationiteration"), _f = Xo("animationstart"), Af = Xo("transitionend"), If = /* @__PURE__ */ new Map(), Yc = "abort auxClick cancel canPlay canPlayThrough click close contextMenu copy cut drag dragEnd dragEnter dragExit dragLeave dragOver dragStart drop durationChange emptied encrypted ended error gotPointerCapture input invalid keyDown keyPress keyUp load loadedData loadedMetadata loadStart lostPointerCapture mouseDown mouseMove mouseOut mouseOver mouseUp paste pause play playing pointerCancel pointerDown pointerMove pointerOut pointerOver pointerUp progress rateChange reset resize seeked seeking stalled submit suspend timeUpdate touchCancel touchEnd touchStart volumeChange scroll toggle touchMove waiting wheel".split(" ");
function tn(e, t) {
  If.set(e, t), Mn(t, [e]);
}
for (var $s = 0; $s < Yc.length; $s++) {
  var Ps = Yc[$s], Eg = Ps.toLowerCase(), zg = Ps[0].toUpperCase() + Ps.slice(1);
  tn(Eg, "on" + zg);
}
tn(Pf, "onAnimationEnd");
tn(Rf, "onAnimationIteration");
tn(_f, "onAnimationStart");
tn("dblclick", "onDoubleClick");
tn("focusin", "onFocus");
tn("focusout", "onBlur");
tn(Af, "onTransitionEnd");
ir("onMouseEnter", ["mouseout", "mouseover"]);
ir("onMouseLeave", ["mouseout", "mouseover"]);
ir("onPointerEnter", ["pointerout", "pointerover"]);
ir("onPointerLeave", ["pointerout", "pointerover"]);
Mn("onChange", "change click focusin focusout input keydown keyup selectionchange".split(" "));
Mn("onSelect", "focusout contextmenu dragend focusin keydown keyup mousedown mouseup selectionchange".split(" "));
Mn("onBeforeInput", ["compositionend", "keypress", "textInput", "paste"]);
Mn("onCompositionEnd", "compositionend focusout keydown keypress keyup mousedown".split(" "));
Mn("onCompositionStart", "compositionstart focusout keydown keypress keyup mousedown".split(" "));
Mn("onCompositionUpdate", "compositionupdate focusout keydown keypress keyup mousedown".split(" "));
var Ir = "abort canplay canplaythrough durationchange emptied encrypted ended error loadeddata loadedmetadata loadstart pause play playing progress ratechange resize seeked seeking stalled suspend timeupdate volumechange waiting".split(" "), jg = new Set("cancel close invalid load scroll toggle".split(" ").concat(Ir));
function qc(e, t, n) {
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
        qc(i, l, c), o = a;
      }
      else for (s = 0; s < r.length; s++) {
        if (l = r[s], a = l.instance, c = l.currentTarget, l = l.listener, a !== o && i.isPropagationStopped()) break e;
        qc(i, l, c), o = a;
      }
    }
  }
  if (bo) throw e = Cl, bo = !1, Cl = null, e;
}
function ne(e, t) {
  var n = t[Rl];
  n === void 0 && (n = t[Rl] = /* @__PURE__ */ new Set());
  var r = e + "__bubble";
  n.has(r) || (Of(t, e, 2, !1), n.add(r));
}
function Rs(e, t, n) {
  var r = 0;
  t && (r |= 4), Of(n, e, r, t);
}
var Di = "_reactListening" + Math.random().toString(36).slice(2);
function si(e) {
  if (!e[Di]) {
    e[Di] = !0, Vd.forEach(function(n) {
      n !== "selectionchange" && (jg.has(n) || Rs(n, !1, e), Rs(n, !0, e));
    });
    var t = e.nodeType === 9 ? e : e.ownerDocument;
    t === null || t[Di] || (t[Di] = !0, Rs("selectionchange", !1, t));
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
      i = ka;
  }
  n = i.bind(null, t, n, e), i = void 0, !Sl || t !== "touchstart" && t !== "touchmove" && t !== "wheel" || (i = !0), r ? i !== void 0 ? e.addEventListener(t, n, { capture: !0, passive: i }) : e.addEventListener(t, n, !0) : i !== void 0 ? e.addEventListener(t, n, { passive: i }) : e.addEventListener(t, n, !1);
}
function _s(e, t, n, r, i) {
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
  af(function() {
    var c = o, f = ya(n), p = [];
    e: {
      var m = If.get(e);
      if (m !== void 0) {
        var v = Ca, C = e;
        switch (e) {
          case "keypress":
            if (so(n) === 0) break e;
          case "keydown":
          case "keyup":
            v = rg;
            break;
          case "focusin":
            C = "focus", v = Ns;
            break;
          case "focusout":
            C = "blur", v = Ns;
            break;
          case "beforeblur":
          case "afterblur":
            v = Ns;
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
            v = Ic;
            break;
          case "drag":
          case "dragend":
          case "dragenter":
          case "dragexit":
          case "dragleave":
          case "dragover":
          case "dragstart":
          case "drop":
            v = Vm;
            break;
          case "touchcancel":
          case "touchend":
          case "touchmove":
          case "touchstart":
            v = sg;
            break;
          case Pf:
          case Rf:
          case _f:
            v = Ym;
            break;
          case Af:
            v = ag;
            break;
          case "scroll":
            v = Hm;
            break;
          case "wheel":
            v = ug;
            break;
          case "copy":
          case "cut":
          case "paste":
            v = Gm;
            break;
          case "gotpointercapture":
          case "lostpointercapture":
          case "pointercancel":
          case "pointerdown":
          case "pointermove":
          case "pointerout":
          case "pointerover":
          case "pointerup":
            v = Oc;
        }
        var k = (t & 4) !== 0, N = !k && e === "scroll", d = k ? m !== null ? m + "Capture" : null : m;
        k = [];
        for (var h = c, y; h !== null; ) {
          y = h;
          var E = y.stateNode;
          if (y.tag === 5 && E !== null && (y = E, d !== null && (E = ei(h, d), E != null && k.push(li(h, E, y)))), N) break;
          h = h.return;
        }
        0 < k.length && (m = new v(m, C, null, n, f), p.push({ event: m, listeners: k }));
      }
    }
    if (!(t & 7)) {
      e: {
        if (m = e === "mouseover" || e === "pointerover", v = e === "mouseout" || e === "pointerout", m && n !== wl && (C = n.relatedTarget || n.fromElement) && (vn(C) || C[Mt])) break e;
        if ((v || m) && (m = f.window === f ? f : (m = f.ownerDocument) ? m.defaultView || m.parentWindow : window, v ? (C = n.relatedTarget || n.toElement, v = c, C = C ? vn(C) : null, C !== null && (N = Ln(C), C !== N || C.tag !== 5 && C.tag !== 6) && (C = null)) : (v = null, C = c), v !== C)) {
          if (k = Ic, E = "onMouseLeave", d = "onMouseEnter", h = "mouse", (e === "pointerout" || e === "pointerover") && (k = Oc, E = "onPointerLeave", d = "onPointerEnter", h = "pointer"), N = v == null ? m : Wn(v), y = C == null ? m : Wn(C), m = new k(E, h + "leave", v, n, f), m.target = N, m.relatedTarget = y, E = null, vn(f) === c && (k = new k(d, h + "enter", C, n, f), k.target = y, k.relatedTarget = N, E = k), N = E, v && C) t: {
            for (k = v, d = C, h = 0, y = k; y; y = $n(y)) h++;
            for (y = 0, E = d; E; E = $n(E)) y++;
            for (; 0 < h - y; ) k = $n(k), h--;
            for (; 0 < y - h; ) d = $n(d), y--;
            for (; h--; ) {
              if (k === d || d !== null && k === d.alternate) break t;
              k = $n(k), d = $n(d);
            }
            k = null;
          }
          else k = null;
          v !== null && Gc(p, m, v, k, !1), C !== null && N !== null && Gc(p, N, C, k, !0);
        }
      }
      e: {
        if (m = c ? Wn(c) : window, v = m.nodeName && m.nodeName.toLowerCase(), v === "select" || v === "input" && m.type === "file") var w = vg;
        else if (Bc(m)) if (Nf) w = wg;
        else {
          w = bg;
          var x = yg;
        }
        else (v = m.nodeName) && v.toLowerCase() === "input" && (m.type === "checkbox" || m.type === "radio") && (w = xg);
        if (w && (w = w(e, c))) {
          jf(p, w, n, f);
          break e;
        }
        x && x(e, m, c), e === "focusout" && (x = m._wrapperState) && x.controlled && m.type === "number" && gl(m, "number", m.value);
      }
      switch (x = c ? Wn(c) : window, e) {
        case "focusin":
          (Bc(x) || x.contentEditable === "true") && (On = x, Nl = c, Ur = null);
          break;
        case "focusout":
          Ur = Nl = On = null;
          break;
        case "mousedown":
          Ml = !0;
          break;
        case "contextmenu":
        case "mouseup":
        case "dragend":
          Ml = !1, Qc(p, n, f);
          break;
        case "selectionchange":
          if (Cg) break;
        case "keydown":
        case "keyup":
          Qc(p, n, f);
      }
      var b;
      if (za) e: {
        switch (e) {
          case "compositionstart":
            var z = "onCompositionStart";
            break e;
          case "compositionend":
            z = "onCompositionEnd";
            break e;
          case "compositionupdate":
            z = "onCompositionUpdate";
            break e;
        }
        z = void 0;
      }
      else Dn ? Ef(e, n) && (z = "onCompositionEnd") : e === "keydown" && n.keyCode === 229 && (z = "onCompositionStart");
      z && (Cf && n.locale !== "ko" && (Dn || z !== "onCompositionStart" ? z === "onCompositionEnd" && Dn && (b = Sf()) : (Wt = f, Sa = "value" in Wt ? Wt.value : Wt.textContent, Dn = !0)), x = Co(c, z), 0 < x.length && (z = new Dc(z, e, null, n, f), p.push({ event: z, listeners: x }), b ? z.data = b : (b = zf(n), b !== null && (z.data = b)))), (b = fg ? pg(e, n) : hg(e, n)) && (c = Co(c, "onBeforeInput"), 0 < c.length && (f = new Dc("onBeforeInput", "beforeinput", null, n, f), p.push({ event: f, listeners: c }), f.data = b));
    }
    Df(p, t);
  });
}
function li(e, t, n) {
  return { instance: e, listener: t, currentTarget: n };
}
function Co(e, t) {
  for (var n = t + "Capture", r = []; e !== null; ) {
    var i = e, o = i.stateNode;
    i.tag === 5 && o !== null && (i = o, o = ei(e, n), o != null && r.unshift(li(e, o, i)), o = ei(e, t), o != null && r.push(li(e, o, i))), e = e.return;
  }
  return r;
}
function $n(e) {
  if (e === null) return null;
  do
    e = e.return;
  while (e && e.tag !== 5);
  return e || null;
}
function Gc(e, t, n, r, i) {
  for (var o = t._reactName, s = []; n !== null && n !== r; ) {
    var l = n, a = l.alternate, c = l.stateNode;
    if (a !== null && a === r) break;
    l.tag === 5 && c !== null && (l = c, i ? (a = ei(n, o), a != null && s.unshift(li(n, a, l))) : i || (a = ei(n, o), a != null && s.push(li(n, a, l)))), n = n.return;
  }
  s.length !== 0 && e.push({ event: t, listeners: s });
}
var Ng = /\r\n?/g, Mg = /\u0000|\uFFFD/g;
function Zc(e) {
  return (typeof e == "string" ? e : "" + e).replace(Ng, `
`).replace(Mg, "");
}
function Oi(e, t, n) {
  if (t = Zc(t), Zc(e) !== t && n) throw Error(I(425));
}
function Eo() {
}
var Ll = null, Tl = null;
function $l(e, t) {
  return e === "textarea" || e === "noscript" || typeof t.children == "string" || typeof t.children == "number" || typeof t.dangerouslySetInnerHTML == "object" && t.dangerouslySetInnerHTML !== null && t.dangerouslySetInnerHTML.__html != null;
}
var Pl = typeof setTimeout == "function" ? setTimeout : void 0, Lg = typeof clearTimeout == "function" ? clearTimeout : void 0, Xc = typeof Promise == "function" ? Promise : void 0, Tg = typeof queueMicrotask == "function" ? queueMicrotask : typeof Xc < "u" ? function(e) {
  return Xc.resolve(null).then(e).catch($g);
} : Pl;
function $g(e) {
  setTimeout(function() {
    throw e;
  });
}
function As(e, t) {
  var n = t, r = 0;
  do {
    var i = n.nextSibling;
    if (e.removeChild(n), i && i.nodeType === 8) if (n = i.data, n === "/$") {
      if (r === 0) {
        e.removeChild(i), ri(t);
        return;
      }
      r--;
    } else n !== "$" && n !== "$?" && n !== "$!" || r++;
    n = i;
  } while (n);
  ri(t);
}
function Kt(e) {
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
function Jc(e) {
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
var mr = Math.random().toString(36).slice(2), mt = "__reactFiber$" + mr, ai = "__reactProps$" + mr, Mt = "__reactContainer$" + mr, Rl = "__reactEvents$" + mr, Pg = "__reactListeners$" + mr, Rg = "__reactHandles$" + mr;
function vn(e) {
  var t = e[mt];
  if (t) return t;
  for (var n = e.parentNode; n; ) {
    if (t = n[Mt] || n[mt]) {
      if (n = t.alternate, t.child !== null || n !== null && n.child !== null) for (e = Jc(e); e !== null; ) {
        if (n = e[mt]) return n;
        e = Jc(e);
      }
      return t;
    }
    e = n, n = e.parentNode;
  }
  return null;
}
function wi(e) {
  return e = e[mt] || e[Mt], !e || e.tag !== 5 && e.tag !== 6 && e.tag !== 13 && e.tag !== 3 ? null : e;
}
function Wn(e) {
  if (e.tag === 5 || e.tag === 6) return e.stateNode;
  throw Error(I(33));
}
function Jo(e) {
  return e[ai] || null;
}
var _l = [], Bn = -1;
function nn(e) {
  return { current: e };
}
function re(e) {
  0 > Bn || (e.current = _l[Bn], _l[Bn] = null, Bn--);
}
function te(e, t) {
  Bn++, _l[Bn] = e.current, e.current = t;
}
var Jt = {}, ze = nn(Jt), _e = nn(!1), kn = Jt;
function or(e, t) {
  var n = e.type.contextTypes;
  if (!n) return Jt;
  var r = e.stateNode;
  if (r && r.__reactInternalMemoizedUnmaskedChildContext === t) return r.__reactInternalMemoizedMaskedChildContext;
  var i = {}, o;
  for (o in n) i[o] = t[o];
  return r && (e = e.stateNode, e.__reactInternalMemoizedUnmaskedChildContext = t, e.__reactInternalMemoizedMaskedChildContext = i), i;
}
function Ae(e) {
  return e = e.childContextTypes, e != null;
}
function zo() {
  re(_e), re(ze);
}
function eu(e, t, n) {
  if (ze.current !== Jt) throw Error(I(168));
  te(ze, t), te(_e, n);
}
function Ff(e, t, n) {
  var r = e.stateNode;
  if (t = t.childContextTypes, typeof r.getChildContext != "function") return n;
  r = r.getChildContext();
  for (var i in r) if (!(i in t)) throw Error(I(108, ym(e) || "Unknown", i));
  return ue({}, n, r);
}
function jo(e) {
  return e = (e = e.stateNode) && e.__reactInternalMemoizedMergedChildContext || Jt, kn = ze.current, te(ze, e), te(_e, _e.current), !0;
}
function tu(e, t, n) {
  var r = e.stateNode;
  if (!r) throw Error(I(169));
  n ? (e = Ff(e, t, kn), r.__reactInternalMemoizedMergedChildContext = e, re(_e), re(ze), te(ze, e)) : re(_e), te(_e, n);
}
var Ct = null, es = !1, Is = !1;
function Wf(e) {
  Ct === null ? Ct = [e] : Ct.push(e);
}
function _g(e) {
  es = !0, Wf(e);
}
function rn() {
  if (!Is && Ct !== null) {
    Is = !0;
    var e = 0, t = X;
    try {
      var n = Ct;
      for (X = 1; e < n.length; e++) {
        var r = n[e];
        do
          r = r(!0);
        while (r !== null);
      }
      Ct = null, es = !1;
    } catch (i) {
      throw Ct !== null && (Ct = Ct.slice(e + 1)), ff(ba, rn), i;
    } finally {
      X = t, Is = !1;
    }
  }
  return null;
}
var Hn = [], Un = 0, No = null, Mo = 0, qe = [], Ge = 0, Sn = null, Et = 1, zt = "";
function pn(e, t) {
  Hn[Un++] = Mo, Hn[Un++] = No, No = e, Mo = t;
}
function Bf(e, t, n) {
  qe[Ge++] = Et, qe[Ge++] = zt, qe[Ge++] = Sn, Sn = e;
  var r = Et;
  e = zt;
  var i = 32 - st(r) - 1;
  r &= ~(1 << i), n += 1;
  var o = 32 - st(t) + i;
  if (30 < o) {
    var s = i - i % 5;
    o = (r & (1 << s) - 1).toString(32), r >>= s, i -= s, Et = 1 << 32 - st(t) + i | n << i | r, zt = o + e;
  } else Et = 1 << o | n << i | r, zt = e;
}
function Na(e) {
  e.return !== null && (pn(e, 1), Bf(e, 1, 0));
}
function Ma(e) {
  for (; e === No; ) No = Hn[--Un], Hn[Un] = null, Mo = Hn[--Un], Hn[Un] = null;
  for (; e === Sn; ) Sn = qe[--Ge], qe[Ge] = null, zt = qe[--Ge], qe[Ge] = null, Et = qe[--Ge], qe[Ge] = null;
}
var Ue = null, He = null, se = !1, ot = null;
function Hf(e, t) {
  var n = Ze(5, null, null, 0);
  n.elementType = "DELETED", n.stateNode = t, n.return = e, t = e.deletions, t === null ? (e.deletions = [n], e.flags |= 16) : t.push(n);
}
function nu(e, t) {
  switch (e.tag) {
    case 5:
      var n = e.type;
      return t = t.nodeType !== 1 || n.toLowerCase() !== t.nodeName.toLowerCase() ? null : t, t !== null ? (e.stateNode = t, Ue = e, He = Kt(t.firstChild), !0) : !1;
    case 6:
      return t = e.pendingProps === "" || t.nodeType !== 3 ? null : t, t !== null ? (e.stateNode = t, Ue = e, He = null, !0) : !1;
    case 13:
      return t = t.nodeType !== 8 ? null : t, t !== null ? (n = Sn !== null ? { id: Et, overflow: zt } : null, e.memoizedState = { dehydrated: t, treeContext: n, retryLane: 1073741824 }, n = Ze(18, null, null, 0), n.stateNode = t, n.return = e, e.child = n, Ue = e, He = null, !0) : !1;
    default:
      return !1;
  }
}
function Al(e) {
  return (e.mode & 1) !== 0 && (e.flags & 128) === 0;
}
function Il(e) {
  if (se) {
    var t = He;
    if (t) {
      var n = t;
      if (!nu(e, t)) {
        if (Al(e)) throw Error(I(418));
        t = Kt(n.nextSibling);
        var r = Ue;
        t && nu(e, t) ? Hf(r, n) : (e.flags = e.flags & -4097 | 2, se = !1, Ue = e);
      }
    } else {
      if (Al(e)) throw Error(I(418));
      e.flags = e.flags & -4097 | 2, se = !1, Ue = e;
    }
  }
}
function ru(e) {
  for (e = e.return; e !== null && e.tag !== 5 && e.tag !== 3 && e.tag !== 13; ) e = e.return;
  Ue = e;
}
function Fi(e) {
  if (e !== Ue) return !1;
  if (!se) return ru(e), se = !0, !1;
  var t;
  if ((t = e.tag !== 3) && !(t = e.tag !== 5) && (t = e.type, t = t !== "head" && t !== "body" && !$l(e.type, e.memoizedProps)), t && (t = He)) {
    if (Al(e)) throw Uf(), Error(I(418));
    for (; t; ) Hf(e, t), t = Kt(t.nextSibling);
  }
  if (ru(e), e.tag === 13) {
    if (e = e.memoizedState, e = e !== null ? e.dehydrated : null, !e) throw Error(I(317));
    e: {
      for (e = e.nextSibling, t = 0; e; ) {
        if (e.nodeType === 8) {
          var n = e.data;
          if (n === "/$") {
            if (t === 0) {
              He = Kt(e.nextSibling);
              break e;
            }
            t--;
          } else n !== "$" && n !== "$!" && n !== "$?" || t++;
        }
        e = e.nextSibling;
      }
      He = null;
    }
  } else He = Ue ? Kt(e.stateNode.nextSibling) : null;
  return !0;
}
function Uf() {
  for (var e = He; e; ) e = Kt(e.nextSibling);
}
function sr() {
  He = Ue = null, se = !1;
}
function La(e) {
  ot === null ? ot = [e] : ot.push(e);
}
var Ag = $t.ReactCurrentBatchConfig;
function Cr(e, t, n) {
  if (e = n.ref, e !== null && typeof e != "function" && typeof e != "object") {
    if (n._owner) {
      if (n = n._owner, n) {
        if (n.tag !== 1) throw Error(I(309));
        var r = n.stateNode;
      }
      if (!r) throw Error(I(147, e));
      var i = r, o = "" + e;
      return t !== null && t.ref !== null && typeof t.ref == "function" && t.ref._stringRef === o ? t.ref : (t = function(s) {
        var l = i.refs;
        s === null ? delete l[o] : l[o] = s;
      }, t._stringRef = o, t);
    }
    if (typeof e != "string") throw Error(I(284));
    if (!n._owner) throw Error(I(290, e));
  }
  return e;
}
function Wi(e, t) {
  throw e = Object.prototype.toString.call(t), Error(I(31, e === "[object Object]" ? "object with keys {" + Object.keys(t).join(", ") + "}" : e));
}
function iu(e) {
  var t = e._init;
  return t(e._payload);
}
function Vf(e) {
  function t(d, h) {
    if (e) {
      var y = d.deletions;
      y === null ? (d.deletions = [h], d.flags |= 16) : y.push(h);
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
    return d = Gt(d, h), d.index = 0, d.sibling = null, d;
  }
  function o(d, h, y) {
    return d.index = y, e ? (y = d.alternate, y !== null ? (y = y.index, y < h ? (d.flags |= 2, h) : y) : (d.flags |= 2, h)) : (d.flags |= 1048576, h);
  }
  function s(d) {
    return e && d.alternate === null && (d.flags |= 2), d;
  }
  function l(d, h, y, E) {
    return h === null || h.tag !== 6 ? (h = Us(y, d.mode, E), h.return = d, h) : (h = i(h, y), h.return = d, h);
  }
  function a(d, h, y, E) {
    var w = y.type;
    return w === In ? f(d, h, y.props.children, E, y.key) : h !== null && (h.elementType === w || typeof w == "object" && w !== null && w.$$typeof === It && iu(w) === h.type) ? (E = i(h, y.props), E.ref = Cr(d, h, y), E.return = d, E) : (E = ho(y.type, y.key, y.props, null, d.mode, E), E.ref = Cr(d, h, y), E.return = d, E);
  }
  function c(d, h, y, E) {
    return h === null || h.tag !== 4 || h.stateNode.containerInfo !== y.containerInfo || h.stateNode.implementation !== y.implementation ? (h = Vs(y, d.mode, E), h.return = d, h) : (h = i(h, y.children || []), h.return = d, h);
  }
  function f(d, h, y, E, w) {
    return h === null || h.tag !== 7 ? (h = wn(y, d.mode, E, w), h.return = d, h) : (h = i(h, y), h.return = d, h);
  }
  function p(d, h, y) {
    if (typeof h == "string" && h !== "" || typeof h == "number") return h = Us("" + h, d.mode, y), h.return = d, h;
    if (typeof h == "object" && h !== null) {
      switch (h.$$typeof) {
        case Li:
          return y = ho(h.type, h.key, h.props, null, d.mode, y), y.ref = Cr(d, null, h), y.return = d, y;
        case An:
          return h = Vs(h, d.mode, y), h.return = d, h;
        case It:
          var E = h._init;
          return p(d, E(h._payload), y);
      }
      if (_r(h) || br(h)) return h = wn(h, d.mode, y, null), h.return = d, h;
      Wi(d, h);
    }
    return null;
  }
  function m(d, h, y, E) {
    var w = h !== null ? h.key : null;
    if (typeof y == "string" && y !== "" || typeof y == "number") return w !== null ? null : l(d, h, "" + y, E);
    if (typeof y == "object" && y !== null) {
      switch (y.$$typeof) {
        case Li:
          return y.key === w ? a(d, h, y, E) : null;
        case An:
          return y.key === w ? c(d, h, y, E) : null;
        case It:
          return w = y._init, m(
            d,
            h,
            w(y._payload),
            E
          );
      }
      if (_r(y) || br(y)) return w !== null ? null : f(d, h, y, E, null);
      Wi(d, y);
    }
    return null;
  }
  function v(d, h, y, E, w) {
    if (typeof E == "string" && E !== "" || typeof E == "number") return d = d.get(y) || null, l(h, d, "" + E, w);
    if (typeof E == "object" && E !== null) {
      switch (E.$$typeof) {
        case Li:
          return d = d.get(E.key === null ? y : E.key) || null, a(h, d, E, w);
        case An:
          return d = d.get(E.key === null ? y : E.key) || null, c(h, d, E, w);
        case It:
          var x = E._init;
          return v(d, h, y, x(E._payload), w);
      }
      if (_r(E) || br(E)) return d = d.get(y) || null, f(h, d, E, w, null);
      Wi(h, E);
    }
    return null;
  }
  function C(d, h, y, E) {
    for (var w = null, x = null, b = h, z = h = 0, $ = null; b !== null && z < y.length; z++) {
      b.index > z ? ($ = b, b = null) : $ = b.sibling;
      var T = m(d, b, y[z], E);
      if (T === null) {
        b === null && (b = $);
        break;
      }
      e && b && T.alternate === null && t(d, b), h = o(T, h, z), x === null ? w = T : x.sibling = T, x = T, b = $;
    }
    if (z === y.length) return n(d, b), se && pn(d, z), w;
    if (b === null) {
      for (; z < y.length; z++) b = p(d, y[z], E), b !== null && (h = o(b, h, z), x === null ? w = b : x.sibling = b, x = b);
      return se && pn(d, z), w;
    }
    for (b = r(d, b); z < y.length; z++) $ = v(b, d, z, y[z], E), $ !== null && (e && $.alternate !== null && b.delete($.key === null ? z : $.key), h = o($, h, z), x === null ? w = $ : x.sibling = $, x = $);
    return e && b.forEach(function(F) {
      return t(d, F);
    }), se && pn(d, z), w;
  }
  function k(d, h, y, E) {
    var w = br(y);
    if (typeof w != "function") throw Error(I(150));
    if (y = w.call(y), y == null) throw Error(I(151));
    for (var x = w = null, b = h, z = h = 0, $ = null, T = y.next(); b !== null && !T.done; z++, T = y.next()) {
      b.index > z ? ($ = b, b = null) : $ = b.sibling;
      var F = m(d, b, T.value, E);
      if (F === null) {
        b === null && (b = $);
        break;
      }
      e && b && F.alternate === null && t(d, b), h = o(F, h, z), x === null ? w = F : x.sibling = F, x = F, b = $;
    }
    if (T.done) return n(
      d,
      b
    ), se && pn(d, z), w;
    if (b === null) {
      for (; !T.done; z++, T = y.next()) T = p(d, T.value, E), T !== null && (h = o(T, h, z), x === null ? w = T : x.sibling = T, x = T);
      return se && pn(d, z), w;
    }
    for (b = r(d, b); !T.done; z++, T = y.next()) T = v(b, d, z, T.value, E), T !== null && (e && T.alternate !== null && b.delete(T.key === null ? z : T.key), h = o(T, h, z), x === null ? w = T : x.sibling = T, x = T);
    return e && b.forEach(function(L) {
      return t(d, L);
    }), se && pn(d, z), w;
  }
  function N(d, h, y, E) {
    if (typeof y == "object" && y !== null && y.type === In && y.key === null && (y = y.props.children), typeof y == "object" && y !== null) {
      switch (y.$$typeof) {
        case Li:
          e: {
            for (var w = y.key, x = h; x !== null; ) {
              if (x.key === w) {
                if (w = y.type, w === In) {
                  if (x.tag === 7) {
                    n(d, x.sibling), h = i(x, y.props.children), h.return = d, d = h;
                    break e;
                  }
                } else if (x.elementType === w || typeof w == "object" && w !== null && w.$$typeof === It && iu(w) === x.type) {
                  n(d, x.sibling), h = i(x, y.props), h.ref = Cr(d, x, y), h.return = d, d = h;
                  break e;
                }
                n(d, x);
                break;
              } else t(d, x);
              x = x.sibling;
            }
            y.type === In ? (h = wn(y.props.children, d.mode, E, y.key), h.return = d, d = h) : (E = ho(y.type, y.key, y.props, null, d.mode, E), E.ref = Cr(d, h, y), E.return = d, d = E);
          }
          return s(d);
        case An:
          e: {
            for (x = y.key; h !== null; ) {
              if (h.key === x) if (h.tag === 4 && h.stateNode.containerInfo === y.containerInfo && h.stateNode.implementation === y.implementation) {
                n(d, h.sibling), h = i(h, y.children || []), h.return = d, d = h;
                break e;
              } else {
                n(d, h);
                break;
              }
              else t(d, h);
              h = h.sibling;
            }
            h = Vs(y, d.mode, E), h.return = d, d = h;
          }
          return s(d);
        case It:
          return x = y._init, N(d, h, x(y._payload), E);
      }
      if (_r(y)) return C(d, h, y, E);
      if (br(y)) return k(d, h, y, E);
      Wi(d, y);
    }
    return typeof y == "string" && y !== "" || typeof y == "number" ? (y = "" + y, h !== null && h.tag === 6 ? (n(d, h.sibling), h = i(h, y), h.return = d, d = h) : (n(d, h), h = Us(y, d.mode, E), h.return = d, d = h), s(d)) : n(d, h);
  }
  return N;
}
var lr = Vf(!0), Kf = Vf(!1), Lo = nn(null), To = null, Vn = null, Ta = null;
function $a() {
  Ta = Vn = To = null;
}
function Pa(e) {
  var t = Lo.current;
  re(Lo), e._currentValue = t;
}
function Dl(e, t, n) {
  for (; e !== null; ) {
    var r = e.alternate;
    if ((e.childLanes & t) !== t ? (e.childLanes |= t, r !== null && (r.childLanes |= t)) : r !== null && (r.childLanes & t) !== t && (r.childLanes |= t), e === n) break;
    e = e.return;
  }
}
function er(e, t) {
  To = e, Ta = Vn = null, e = e.dependencies, e !== null && e.firstContext !== null && (e.lanes & t && (Re = !0), e.firstContext = null);
}
function Je(e) {
  var t = e._currentValue;
  if (Ta !== e) if (e = { context: e, memoizedValue: t, next: null }, Vn === null) {
    if (To === null) throw Error(I(308));
    Vn = e, To.dependencies = { lanes: 0, firstContext: e };
  } else Vn = Vn.next = e;
  return t;
}
var yn = null;
function Ra(e) {
  yn === null ? yn = [e] : yn.push(e);
}
function Qf(e, t, n, r) {
  var i = t.interleaved;
  return i === null ? (n.next = n, Ra(t)) : (n.next = i.next, i.next = n), t.interleaved = n, Lt(e, r);
}
function Lt(e, t) {
  e.lanes |= t;
  var n = e.alternate;
  for (n !== null && (n.lanes |= t), n = e, e = e.return; e !== null; ) e.childLanes |= t, n = e.alternate, n !== null && (n.childLanes |= t), n = e, e = e.return;
  return n.tag === 3 ? n.stateNode : null;
}
var Dt = !1;
function _a(e) {
  e.updateQueue = { baseState: e.memoizedState, firstBaseUpdate: null, lastBaseUpdate: null, shared: { pending: null, interleaved: null, lanes: 0 }, effects: null };
}
function Yf(e, t) {
  e = e.updateQueue, t.updateQueue === e && (t.updateQueue = { baseState: e.baseState, firstBaseUpdate: e.firstBaseUpdate, lastBaseUpdate: e.lastBaseUpdate, shared: e.shared, effects: e.effects });
}
function jt(e, t) {
  return { eventTime: e, lane: t, tag: 0, payload: null, callback: null, next: null };
}
function Qt(e, t, n) {
  var r = e.updateQueue;
  if (r === null) return null;
  if (r = r.shared, G & 2) {
    var i = r.pending;
    return i === null ? t.next = t : (t.next = i.next, i.next = t), r.pending = t, Lt(e, n);
  }
  return i = r.interleaved, i === null ? (t.next = t, Ra(r)) : (t.next = i.next, i.next = t), r.interleaved = t, Lt(e, n);
}
function lo(e, t, n) {
  if (t = t.updateQueue, t !== null && (t = t.shared, (n & 4194240) !== 0)) {
    var r = t.lanes;
    r &= e.pendingLanes, n |= r, t.lanes = n, xa(e, n);
  }
}
function ou(e, t) {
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
function $o(e, t, n, r) {
  var i = e.updateQueue;
  Dt = !1;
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
      var m = l.lane, v = l.eventTime;
      if ((r & m) === m) {
        f !== null && (f = f.next = {
          eventTime: v,
          lane: 0,
          tag: l.tag,
          payload: l.payload,
          callback: l.callback,
          next: null
        });
        e: {
          var C = e, k = l;
          switch (m = t, v = n, k.tag) {
            case 1:
              if (C = k.payload, typeof C == "function") {
                p = C.call(v, p, m);
                break e;
              }
              p = C;
              break e;
            case 3:
              C.flags = C.flags & -65537 | 128;
            case 0:
              if (C = k.payload, m = typeof C == "function" ? C.call(v, p, m) : C, m == null) break e;
              p = ue({}, p, m);
              break e;
            case 2:
              Dt = !0;
          }
        }
        l.callback !== null && l.lane !== 0 && (e.flags |= 64, m = i.effects, m === null ? i.effects = [l] : m.push(l));
      } else v = { eventTime: v, lane: m, tag: l.tag, payload: l.payload, callback: l.callback, next: null }, f === null ? (c = f = v, a = p) : f = f.next = v, s |= m;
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
    En |= s, e.lanes = s, e.memoizedState = p;
  }
}
function su(e, t, n) {
  if (e = t.effects, t.effects = null, e !== null) for (t = 0; t < e.length; t++) {
    var r = e[t], i = r.callback;
    if (i !== null) {
      if (r.callback = null, r = n, typeof i != "function") throw Error(I(191, i));
      i.call(r);
    }
  }
}
var ki = {}, vt = nn(ki), ci = nn(ki), ui = nn(ki);
function bn(e) {
  if (e === ki) throw Error(I(174));
  return e;
}
function Aa(e, t) {
  switch (te(ui, t), te(ci, e), te(vt, ki), e = t.nodeType, e) {
    case 9:
    case 11:
      t = (t = t.documentElement) ? t.namespaceURI : yl(null, "");
      break;
    default:
      e = e === 8 ? t.parentNode : t, t = e.namespaceURI || null, e = e.tagName, t = yl(t, e);
  }
  re(vt), te(vt, t);
}
function ar() {
  re(vt), re(ci), re(ui);
}
function qf(e) {
  bn(ui.current);
  var t = bn(vt.current), n = yl(t, e.type);
  t !== n && (te(ci, e), te(vt, n));
}
function Ia(e) {
  ci.current === e && (re(vt), re(ci));
}
var ae = nn(0);
function Po(e) {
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
var Ds = [];
function Da() {
  for (var e = 0; e < Ds.length; e++) Ds[e]._workInProgressVersionPrimary = null;
  Ds.length = 0;
}
var ao = $t.ReactCurrentDispatcher, Os = $t.ReactCurrentBatchConfig, Cn = 0, ce = null, ge = null, ye = null, Ro = !1, Vr = !1, di = 0, Ig = 0;
function Se() {
  throw Error(I(321));
}
function Oa(e, t) {
  if (t === null) return !1;
  for (var n = 0; n < t.length && n < e.length; n++) if (!at(e[n], t[n])) return !1;
  return !0;
}
function Fa(e, t, n, r, i, o) {
  if (Cn = o, ce = t, t.memoizedState = null, t.updateQueue = null, t.lanes = 0, ao.current = e === null || e.memoizedState === null ? Wg : Bg, e = n(r, i), Vr) {
    o = 0;
    do {
      if (Vr = !1, di = 0, 25 <= o) throw Error(I(301));
      o += 1, ye = ge = null, t.updateQueue = null, ao.current = Hg, e = n(r, i);
    } while (Vr);
  }
  if (ao.current = _o, t = ge !== null && ge.next !== null, Cn = 0, ye = ge = ce = null, Ro = !1, t) throw Error(I(300));
  return e;
}
function Wa() {
  var e = di !== 0;
  return di = 0, e;
}
function ht() {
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
    if (e === null) throw Error(I(310));
    ge = e, e = { memoizedState: ge.memoizedState, baseState: ge.baseState, baseQueue: ge.baseQueue, queue: ge.queue, next: null }, ye === null ? ce.memoizedState = ye = e : ye = ye.next = e;
  }
  return ye;
}
function fi(e, t) {
  return typeof t == "function" ? t(e) : t;
}
function Fs(e) {
  var t = et(), n = t.queue;
  if (n === null) throw Error(I(311));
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
      if ((Cn & f) === f) a !== null && (a = a.next = { lane: 0, action: c.action, hasEagerState: c.hasEagerState, eagerState: c.eagerState, next: null }), r = c.hasEagerState ? c.eagerState : e(r, c.action);
      else {
        var p = {
          lane: f,
          action: c.action,
          hasEagerState: c.hasEagerState,
          eagerState: c.eagerState,
          next: null
        };
        a === null ? (l = a = p, s = r) : a = a.next = p, ce.lanes |= f, En |= f;
      }
      c = c.next;
    } while (c !== null && c !== o);
    a === null ? s = r : a.next = l, at(r, t.memoizedState) || (Re = !0), t.memoizedState = r, t.baseState = s, t.baseQueue = a, n.lastRenderedState = r;
  }
  if (e = n.interleaved, e !== null) {
    i = e;
    do
      o = i.lane, ce.lanes |= o, En |= o, i = i.next;
    while (i !== e);
  } else i === null && (n.lanes = 0);
  return [t.memoizedState, n.dispatch];
}
function Ws(e) {
  var t = et(), n = t.queue;
  if (n === null) throw Error(I(311));
  n.lastRenderedReducer = e;
  var r = n.dispatch, i = n.pending, o = t.memoizedState;
  if (i !== null) {
    n.pending = null;
    var s = i = i.next;
    do
      o = e(o, s.action), s = s.next;
    while (s !== i);
    at(o, t.memoizedState) || (Re = !0), t.memoizedState = o, t.baseQueue === null && (t.baseState = o), n.lastRenderedState = o;
  }
  return [o, r];
}
function Gf() {
}
function Zf(e, t) {
  var n = ce, r = et(), i = t(), o = !at(r.memoizedState, i);
  if (o && (r.memoizedState = i, Re = !0), r = r.queue, Ba(ep.bind(null, n, r, e), [e]), r.getSnapshot !== t || o || ye !== null && ye.memoizedState.tag & 1) {
    if (n.flags |= 2048, pi(9, Jf.bind(null, n, r, i, t), void 0, null), be === null) throw Error(I(349));
    Cn & 30 || Xf(n, t, i);
  }
  return i;
}
function Xf(e, t, n) {
  e.flags |= 16384, e = { getSnapshot: t, value: n }, t = ce.updateQueue, t === null ? (t = { lastEffect: null, stores: null }, ce.updateQueue = t, t.stores = [e]) : (n = t.stores, n === null ? t.stores = [e] : n.push(e));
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
    return !at(e, n);
  } catch {
    return !0;
  }
}
function np(e) {
  var t = Lt(e, 1);
  t !== null && lt(t, e, 1, -1);
}
function lu(e) {
  var t = ht();
  return typeof e == "function" && (e = e()), t.memoizedState = t.baseState = e, e = { pending: null, interleaved: null, lanes: 0, dispatch: null, lastRenderedReducer: fi, lastRenderedState: e }, t.queue = e, e = e.dispatch = Fg.bind(null, ce, e), [t.memoizedState, e];
}
function pi(e, t, n, r) {
  return e = { tag: e, create: t, destroy: n, deps: r, next: null }, t = ce.updateQueue, t === null ? (t = { lastEffect: null, stores: null }, ce.updateQueue = t, t.lastEffect = e.next = e) : (n = t.lastEffect, n === null ? t.lastEffect = e.next = e : (r = n.next, n.next = e, e.next = r, t.lastEffect = e)), e;
}
function rp() {
  return et().memoizedState;
}
function co(e, t, n, r) {
  var i = ht();
  ce.flags |= e, i.memoizedState = pi(1 | t, n, void 0, r === void 0 ? null : r);
}
function ts(e, t, n, r) {
  var i = et();
  r = r === void 0 ? null : r;
  var o = void 0;
  if (ge !== null) {
    var s = ge.memoizedState;
    if (o = s.destroy, r !== null && Oa(r, s.deps)) {
      i.memoizedState = pi(t, n, o, r);
      return;
    }
  }
  ce.flags |= e, i.memoizedState = pi(1 | t, n, o, r);
}
function au(e, t) {
  return co(8390656, 8, e, t);
}
function Ba(e, t) {
  return ts(2048, 8, e, t);
}
function ip(e, t) {
  return ts(4, 2, e, t);
}
function op(e, t) {
  return ts(4, 4, e, t);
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
  return n = n != null ? n.concat([e]) : null, ts(4, 4, sp.bind(null, t, e), n);
}
function Ha() {
}
function ap(e, t) {
  var n = et();
  t = t === void 0 ? null : t;
  var r = n.memoizedState;
  return r !== null && t !== null && Oa(t, r[1]) ? r[0] : (n.memoizedState = [e, t], e);
}
function cp(e, t) {
  var n = et();
  t = t === void 0 ? null : t;
  var r = n.memoizedState;
  return r !== null && t !== null && Oa(t, r[1]) ? r[0] : (e = e(), n.memoizedState = [e, t], e);
}
function up(e, t, n) {
  return Cn & 21 ? (at(n, t) || (n = mf(), ce.lanes |= n, En |= n, e.baseState = !0), t) : (e.baseState && (e.baseState = !1, Re = !0), e.memoizedState = n);
}
function Dg(e, t) {
  var n = X;
  X = n !== 0 && 4 > n ? n : 4, e(!0);
  var r = Os.transition;
  Os.transition = {};
  try {
    e(!1), t();
  } finally {
    X = n, Os.transition = r;
  }
}
function dp() {
  return et().memoizedState;
}
function Og(e, t, n) {
  var r = qt(e);
  if (n = { lane: r, action: n, hasEagerState: !1, eagerState: null, next: null }, fp(e)) pp(t, n);
  else if (n = Qf(e, t, n, r), n !== null) {
    var i = Me();
    lt(n, e, r, i), hp(n, t, r);
  }
}
function Fg(e, t, n) {
  var r = qt(e), i = { lane: r, action: n, hasEagerState: !1, eagerState: null, next: null };
  if (fp(e)) pp(t, i);
  else {
    var o = e.alternate;
    if (e.lanes === 0 && (o === null || o.lanes === 0) && (o = t.lastRenderedReducer, o !== null)) try {
      var s = t.lastRenderedState, l = o(s, n);
      if (i.hasEagerState = !0, i.eagerState = l, at(l, s)) {
        var a = t.interleaved;
        a === null ? (i.next = i, Ra(t)) : (i.next = a.next, a.next = i), t.interleaved = i;
        return;
      }
    } catch {
    } finally {
    }
    n = Qf(e, t, i, r), n !== null && (i = Me(), lt(n, e, r, i), hp(n, t, r));
  }
}
function fp(e) {
  var t = e.alternate;
  return e === ce || t !== null && t === ce;
}
function pp(e, t) {
  Vr = Ro = !0;
  var n = e.pending;
  n === null ? t.next = t : (t.next = n.next, n.next = t), e.pending = t;
}
function hp(e, t, n) {
  if (n & 4194240) {
    var r = t.lanes;
    r &= e.pendingLanes, n |= r, t.lanes = n, xa(e, n);
  }
}
var _o = { readContext: Je, useCallback: Se, useContext: Se, useEffect: Se, useImperativeHandle: Se, useInsertionEffect: Se, useLayoutEffect: Se, useMemo: Se, useReducer: Se, useRef: Se, useState: Se, useDebugValue: Se, useDeferredValue: Se, useTransition: Se, useMutableSource: Se, useSyncExternalStore: Se, useId: Se, unstable_isNewReconciler: !1 }, Wg = { readContext: Je, useCallback: function(e, t) {
  return ht().memoizedState = [e, t === void 0 ? null : t], e;
}, useContext: Je, useEffect: au, useImperativeHandle: function(e, t, n) {
  return n = n != null ? n.concat([e]) : null, co(
    4194308,
    4,
    sp.bind(null, t, e),
    n
  );
}, useLayoutEffect: function(e, t) {
  return co(4194308, 4, e, t);
}, useInsertionEffect: function(e, t) {
  return co(4, 2, e, t);
}, useMemo: function(e, t) {
  var n = ht();
  return t = t === void 0 ? null : t, e = e(), n.memoizedState = [e, t], e;
}, useReducer: function(e, t, n) {
  var r = ht();
  return t = n !== void 0 ? n(t) : t, r.memoizedState = r.baseState = t, e = { pending: null, interleaved: null, lanes: 0, dispatch: null, lastRenderedReducer: e, lastRenderedState: t }, r.queue = e, e = e.dispatch = Og.bind(null, ce, e), [r.memoizedState, e];
}, useRef: function(e) {
  var t = ht();
  return e = { current: e }, t.memoizedState = e;
}, useState: lu, useDebugValue: Ha, useDeferredValue: function(e) {
  return ht().memoizedState = e;
}, useTransition: function() {
  var e = lu(!1), t = e[0];
  return e = Dg.bind(null, e[1]), ht().memoizedState = e, [t, e];
}, useMutableSource: function() {
}, useSyncExternalStore: function(e, t, n) {
  var r = ce, i = ht();
  if (se) {
    if (n === void 0) throw Error(I(407));
    n = n();
  } else {
    if (n = t(), be === null) throw Error(I(349));
    Cn & 30 || Xf(r, t, n);
  }
  i.memoizedState = n;
  var o = { value: n, getSnapshot: t };
  return i.queue = o, au(ep.bind(
    null,
    r,
    o,
    e
  ), [e]), r.flags |= 2048, pi(9, Jf.bind(null, r, o, n, t), void 0, null), n;
}, useId: function() {
  var e = ht(), t = be.identifierPrefix;
  if (se) {
    var n = zt, r = Et;
    n = (r & ~(1 << 32 - st(r) - 1)).toString(32) + n, t = ":" + t + "R" + n, n = di++, 0 < n && (t += "H" + n.toString(32)), t += ":";
  } else n = Ig++, t = ":" + t + "r" + n.toString(32) + ":";
  return e.memoizedState = t;
}, unstable_isNewReconciler: !1 }, Bg = {
  readContext: Je,
  useCallback: ap,
  useContext: Je,
  useEffect: Ba,
  useImperativeHandle: lp,
  useInsertionEffect: ip,
  useLayoutEffect: op,
  useMemo: cp,
  useReducer: Fs,
  useRef: rp,
  useState: function() {
    return Fs(fi);
  },
  useDebugValue: Ha,
  useDeferredValue: function(e) {
    var t = et();
    return up(t, ge.memoizedState, e);
  },
  useTransition: function() {
    var e = Fs(fi)[0], t = et().memoizedState;
    return [e, t];
  },
  useMutableSource: Gf,
  useSyncExternalStore: Zf,
  useId: dp,
  unstable_isNewReconciler: !1
}, Hg = { readContext: Je, useCallback: ap, useContext: Je, useEffect: Ba, useImperativeHandle: lp, useInsertionEffect: ip, useLayoutEffect: op, useMemo: cp, useReducer: Ws, useRef: rp, useState: function() {
  return Ws(fi);
}, useDebugValue: Ha, useDeferredValue: function(e) {
  var t = et();
  return ge === null ? t.memoizedState = e : up(t, ge.memoizedState, e);
}, useTransition: function() {
  var e = Ws(fi)[0], t = et().memoizedState;
  return [e, t];
}, useMutableSource: Gf, useSyncExternalStore: Zf, useId: dp, unstable_isNewReconciler: !1 };
function rt(e, t) {
  if (e && e.defaultProps) {
    t = ue({}, t), e = e.defaultProps;
    for (var n in e) t[n] === void 0 && (t[n] = e[n]);
    return t;
  }
  return t;
}
function Ol(e, t, n, r) {
  t = e.memoizedState, n = n(r, t), n = n == null ? t : ue({}, t, n), e.memoizedState = n, e.lanes === 0 && (e.updateQueue.baseState = n);
}
var ns = { isMounted: function(e) {
  return (e = e._reactInternals) ? Ln(e) === e : !1;
}, enqueueSetState: function(e, t, n) {
  e = e._reactInternals;
  var r = Me(), i = qt(e), o = jt(r, i);
  o.payload = t, n != null && (o.callback = n), t = Qt(e, o, i), t !== null && (lt(t, e, i, r), lo(t, e, i));
}, enqueueReplaceState: function(e, t, n) {
  e = e._reactInternals;
  var r = Me(), i = qt(e), o = jt(r, i);
  o.tag = 1, o.payload = t, n != null && (o.callback = n), t = Qt(e, o, i), t !== null && (lt(t, e, i, r), lo(t, e, i));
}, enqueueForceUpdate: function(e, t) {
  e = e._reactInternals;
  var n = Me(), r = qt(e), i = jt(n, r);
  i.tag = 2, t != null && (i.callback = t), t = Qt(e, i, r), t !== null && (lt(t, e, r, n), lo(t, e, r));
} };
function cu(e, t, n, r, i, o, s) {
  return e = e.stateNode, typeof e.shouldComponentUpdate == "function" ? e.shouldComponentUpdate(r, o, s) : t.prototype && t.prototype.isPureReactComponent ? !oi(n, r) || !oi(i, o) : !0;
}
function mp(e, t, n) {
  var r = !1, i = Jt, o = t.contextType;
  return typeof o == "object" && o !== null ? o = Je(o) : (i = Ae(t) ? kn : ze.current, r = t.contextTypes, o = (r = r != null) ? or(e, i) : Jt), t = new t(n, o), e.memoizedState = t.state !== null && t.state !== void 0 ? t.state : null, t.updater = ns, e.stateNode = t, t._reactInternals = e, r && (e = e.stateNode, e.__reactInternalMemoizedUnmaskedChildContext = i, e.__reactInternalMemoizedMaskedChildContext = o), t;
}
function uu(e, t, n, r) {
  e = t.state, typeof t.componentWillReceiveProps == "function" && t.componentWillReceiveProps(n, r), typeof t.UNSAFE_componentWillReceiveProps == "function" && t.UNSAFE_componentWillReceiveProps(n, r), t.state !== e && ns.enqueueReplaceState(t, t.state, null);
}
function Fl(e, t, n, r) {
  var i = e.stateNode;
  i.props = n, i.state = e.memoizedState, i.refs = {}, _a(e);
  var o = t.contextType;
  typeof o == "object" && o !== null ? i.context = Je(o) : (o = Ae(t) ? kn : ze.current, i.context = or(e, o)), i.state = e.memoizedState, o = t.getDerivedStateFromProps, typeof o == "function" && (Ol(e, t, o, n), i.state = e.memoizedState), typeof t.getDerivedStateFromProps == "function" || typeof i.getSnapshotBeforeUpdate == "function" || typeof i.UNSAFE_componentWillMount != "function" && typeof i.componentWillMount != "function" || (t = i.state, typeof i.componentWillMount == "function" && i.componentWillMount(), typeof i.UNSAFE_componentWillMount == "function" && i.UNSAFE_componentWillMount(), t !== i.state && ns.enqueueReplaceState(i, i.state, null), $o(e, n, i, r), i.state = e.memoizedState), typeof i.componentDidMount == "function" && (e.flags |= 4194308);
}
function cr(e, t) {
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
function Bs(e, t, n) {
  return { value: e, source: null, stack: n ?? null, digest: t ?? null };
}
function Wl(e, t) {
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
  n = jt(-1, n), n.tag = 3, n.payload = { element: null };
  var r = t.value;
  return n.callback = function() {
    Io || (Io = !0, Zl = r), Wl(e, t);
  }, n;
}
function vp(e, t, n) {
  n = jt(-1, n), n.tag = 3;
  var r = e.type.getDerivedStateFromError;
  if (typeof r == "function") {
    var i = t.value;
    n.payload = function() {
      return r(i);
    }, n.callback = function() {
      Wl(e, t);
    };
  }
  var o = e.stateNode;
  return o !== null && typeof o.componentDidCatch == "function" && (n.callback = function() {
    Wl(e, t), typeof r != "function" && (Yt === null ? Yt = /* @__PURE__ */ new Set([this]) : Yt.add(this));
    var s = t.stack;
    this.componentDidCatch(t.value, { componentStack: s !== null ? s : "" });
  }), n;
}
function du(e, t, n) {
  var r = e.pingCache;
  if (r === null) {
    r = e.pingCache = new Ug();
    var i = /* @__PURE__ */ new Set();
    r.set(t, i);
  } else i = r.get(t), i === void 0 && (i = /* @__PURE__ */ new Set(), r.set(t, i));
  i.has(n) || (i.add(n), e = iv.bind(null, e, t, n), t.then(e, e));
}
function fu(e) {
  do {
    var t;
    if ((t = e.tag === 13) && (t = e.memoizedState, t = t !== null ? t.dehydrated !== null : !0), t) return e;
    e = e.return;
  } while (e !== null);
  return null;
}
function pu(e, t, n, r, i) {
  return e.mode & 1 ? (e.flags |= 65536, e.lanes = i, e) : (e === t ? e.flags |= 65536 : (e.flags |= 128, n.flags |= 131072, n.flags &= -52805, n.tag === 1 && (n.alternate === null ? n.tag = 17 : (t = jt(-1, 1), t.tag = 2, Qt(n, t, 1))), n.lanes |= 1), e);
}
var Vg = $t.ReactCurrentOwner, Re = !1;
function Ne(e, t, n, r) {
  t.child = e === null ? Kf(t, null, n, r) : lr(t, e.child, n, r);
}
function hu(e, t, n, r, i) {
  n = n.render;
  var o = t.ref;
  return er(t, i), r = Fa(e, t, n, r, o, i), n = Wa(), e !== null && !Re ? (t.updateQueue = e.updateQueue, t.flags &= -2053, e.lanes &= ~i, Tt(e, t, i)) : (se && n && Na(t), t.flags |= 1, Ne(e, t, r, i), t.child);
}
function mu(e, t, n, r, i) {
  if (e === null) {
    var o = n.type;
    return typeof o == "function" && !Za(o) && o.defaultProps === void 0 && n.compare === null && n.defaultProps === void 0 ? (t.tag = 15, t.type = o, yp(e, t, o, r, i)) : (e = ho(n.type, null, r, t, t.mode, i), e.ref = t.ref, e.return = t, t.child = e);
  }
  if (o = e.child, !(e.lanes & i)) {
    var s = o.memoizedProps;
    if (n = n.compare, n = n !== null ? n : oi, n(s, r) && e.ref === t.ref) return Tt(e, t, i);
  }
  return t.flags |= 1, e = Gt(o, r), e.ref = t.ref, e.return = t, t.child = e;
}
function yp(e, t, n, r, i) {
  if (e !== null) {
    var o = e.memoizedProps;
    if (oi(o, r) && e.ref === t.ref) if (Re = !1, t.pendingProps = r = o, (e.lanes & i) !== 0) e.flags & 131072 && (Re = !0);
    else return t.lanes = e.lanes, Tt(e, t, i);
  }
  return Bl(e, t, n, r, i);
}
function bp(e, t, n) {
  var r = t.pendingProps, i = r.children, o = e !== null ? e.memoizedState : null;
  if (r.mode === "hidden") if (!(t.mode & 1)) t.memoizedState = { baseLanes: 0, cachePool: null, transitions: null }, te(Qn, We), We |= n;
  else {
    if (!(n & 1073741824)) return e = o !== null ? o.baseLanes | n : n, t.lanes = t.childLanes = 1073741824, t.memoizedState = { baseLanes: e, cachePool: null, transitions: null }, t.updateQueue = null, te(Qn, We), We |= e, null;
    t.memoizedState = { baseLanes: 0, cachePool: null, transitions: null }, r = o !== null ? o.baseLanes : n, te(Qn, We), We |= r;
  }
  else o !== null ? (r = o.baseLanes | n, t.memoizedState = null) : r = n, te(Qn, We), We |= r;
  return Ne(e, t, i, n), t.child;
}
function xp(e, t) {
  var n = t.ref;
  (e === null && n !== null || e !== null && e.ref !== n) && (t.flags |= 512, t.flags |= 2097152);
}
function Bl(e, t, n, r, i) {
  var o = Ae(n) ? kn : ze.current;
  return o = or(t, o), er(t, i), n = Fa(e, t, n, r, o, i), r = Wa(), e !== null && !Re ? (t.updateQueue = e.updateQueue, t.flags &= -2053, e.lanes &= ~i, Tt(e, t, i)) : (se && r && Na(t), t.flags |= 1, Ne(e, t, n, i), t.child);
}
function gu(e, t, n, r, i) {
  if (Ae(n)) {
    var o = !0;
    jo(t);
  } else o = !1;
  if (er(t, i), t.stateNode === null) uo(e, t), mp(t, n, r), Fl(t, n, r, i), r = !0;
  else if (e === null) {
    var s = t.stateNode, l = t.memoizedProps;
    s.props = l;
    var a = s.context, c = n.contextType;
    typeof c == "object" && c !== null ? c = Je(c) : (c = Ae(n) ? kn : ze.current, c = or(t, c));
    var f = n.getDerivedStateFromProps, p = typeof f == "function" || typeof s.getSnapshotBeforeUpdate == "function";
    p || typeof s.UNSAFE_componentWillReceiveProps != "function" && typeof s.componentWillReceiveProps != "function" || (l !== r || a !== c) && uu(t, s, r, c), Dt = !1;
    var m = t.memoizedState;
    s.state = m, $o(t, r, s, i), a = t.memoizedState, l !== r || m !== a || _e.current || Dt ? (typeof f == "function" && (Ol(t, n, f, r), a = t.memoizedState), (l = Dt || cu(t, n, l, r, m, a, c)) ? (p || typeof s.UNSAFE_componentWillMount != "function" && typeof s.componentWillMount != "function" || (typeof s.componentWillMount == "function" && s.componentWillMount(), typeof s.UNSAFE_componentWillMount == "function" && s.UNSAFE_componentWillMount()), typeof s.componentDidMount == "function" && (t.flags |= 4194308)) : (typeof s.componentDidMount == "function" && (t.flags |= 4194308), t.memoizedProps = r, t.memoizedState = a), s.props = r, s.state = a, s.context = c, r = l) : (typeof s.componentDidMount == "function" && (t.flags |= 4194308), r = !1);
  } else {
    s = t.stateNode, Yf(e, t), l = t.memoizedProps, c = t.type === t.elementType ? l : rt(t.type, l), s.props = c, p = t.pendingProps, m = s.context, a = n.contextType, typeof a == "object" && a !== null ? a = Je(a) : (a = Ae(n) ? kn : ze.current, a = or(t, a));
    var v = n.getDerivedStateFromProps;
    (f = typeof v == "function" || typeof s.getSnapshotBeforeUpdate == "function") || typeof s.UNSAFE_componentWillReceiveProps != "function" && typeof s.componentWillReceiveProps != "function" || (l !== p || m !== a) && uu(t, s, r, a), Dt = !1, m = t.memoizedState, s.state = m, $o(t, r, s, i);
    var C = t.memoizedState;
    l !== p || m !== C || _e.current || Dt ? (typeof v == "function" && (Ol(t, n, v, r), C = t.memoizedState), (c = Dt || cu(t, n, c, r, m, C, a) || !1) ? (f || typeof s.UNSAFE_componentWillUpdate != "function" && typeof s.componentWillUpdate != "function" || (typeof s.componentWillUpdate == "function" && s.componentWillUpdate(r, C, a), typeof s.UNSAFE_componentWillUpdate == "function" && s.UNSAFE_componentWillUpdate(r, C, a)), typeof s.componentDidUpdate == "function" && (t.flags |= 4), typeof s.getSnapshotBeforeUpdate == "function" && (t.flags |= 1024)) : (typeof s.componentDidUpdate != "function" || l === e.memoizedProps && m === e.memoizedState || (t.flags |= 4), typeof s.getSnapshotBeforeUpdate != "function" || l === e.memoizedProps && m === e.memoizedState || (t.flags |= 1024), t.memoizedProps = r, t.memoizedState = C), s.props = r, s.state = C, s.context = a, r = c) : (typeof s.componentDidUpdate != "function" || l === e.memoizedProps && m === e.memoizedState || (t.flags |= 4), typeof s.getSnapshotBeforeUpdate != "function" || l === e.memoizedProps && m === e.memoizedState || (t.flags |= 1024), r = !1);
  }
  return Hl(e, t, n, r, o, i);
}
function Hl(e, t, n, r, i, o) {
  xp(e, t);
  var s = (t.flags & 128) !== 0;
  if (!r && !s) return i && tu(t, n, !1), Tt(e, t, o);
  r = t.stateNode, Vg.current = t;
  var l = s && typeof n.getDerivedStateFromError != "function" ? null : r.render();
  return t.flags |= 1, e !== null && s ? (t.child = lr(t, e.child, null, o), t.child = lr(t, null, l, o)) : Ne(e, t, l, o), t.memoizedState = r.state, i && tu(t, n, !0), t.child;
}
function wp(e) {
  var t = e.stateNode;
  t.pendingContext ? eu(e, t.pendingContext, t.pendingContext !== t.context) : t.context && eu(e, t.context, !1), Aa(e, t.containerInfo);
}
function vu(e, t, n, r, i) {
  return sr(), La(i), t.flags |= 256, Ne(e, t, n, r), t.child;
}
var Ul = { dehydrated: null, treeContext: null, retryLane: 0 };
function Vl(e) {
  return { baseLanes: e, cachePool: null, transitions: null };
}
function kp(e, t, n) {
  var r = t.pendingProps, i = ae.current, o = !1, s = (t.flags & 128) !== 0, l;
  if ((l = s) || (l = e !== null && e.memoizedState === null ? !1 : (i & 2) !== 0), l ? (o = !0, t.flags &= -129) : (e === null || e.memoizedState !== null) && (i |= 1), te(ae, i & 1), e === null)
    return Il(t), e = t.memoizedState, e !== null && (e = e.dehydrated, e !== null) ? (t.mode & 1 ? e.data === "$!" ? t.lanes = 8 : t.lanes = 1073741824 : t.lanes = 1, null) : (s = r.children, e = r.fallback, o ? (r = t.mode, o = t.child, s = { mode: "hidden", children: s }, !(r & 1) && o !== null ? (o.childLanes = 0, o.pendingProps = s) : o = os(s, r, 0, null), e = wn(e, r, n, null), o.return = t, e.return = t, o.sibling = e, t.child = o, t.child.memoizedState = Vl(n), t.memoizedState = Ul, e) : Ua(t, s));
  if (i = e.memoizedState, i !== null && (l = i.dehydrated, l !== null)) return Kg(e, t, s, r, l, i, n);
  if (o) {
    o = r.fallback, s = t.mode, i = e.child, l = i.sibling;
    var a = { mode: "hidden", children: r.children };
    return !(s & 1) && t.child !== i ? (r = t.child, r.childLanes = 0, r.pendingProps = a, t.deletions = null) : (r = Gt(i, a), r.subtreeFlags = i.subtreeFlags & 14680064), l !== null ? o = Gt(l, o) : (o = wn(o, s, n, null), o.flags |= 2), o.return = t, r.return = t, r.sibling = o, t.child = r, r = o, o = t.child, s = e.child.memoizedState, s = s === null ? Vl(n) : { baseLanes: s.baseLanes | n, cachePool: null, transitions: s.transitions }, o.memoizedState = s, o.childLanes = e.childLanes & ~n, t.memoizedState = Ul, r;
  }
  return o = e.child, e = o.sibling, r = Gt(o, { mode: "visible", children: r.children }), !(t.mode & 1) && (r.lanes = n), r.return = t, r.sibling = null, e !== null && (n = t.deletions, n === null ? (t.deletions = [e], t.flags |= 16) : n.push(e)), t.child = r, t.memoizedState = null, r;
}
function Ua(e, t) {
  return t = os({ mode: "visible", children: t }, e.mode, 0, null), t.return = e, e.child = t;
}
function Bi(e, t, n, r) {
  return r !== null && La(r), lr(t, e.child, null, n), e = Ua(t, t.pendingProps.children), e.flags |= 2, t.memoizedState = null, e;
}
function Kg(e, t, n, r, i, o, s) {
  if (n)
    return t.flags & 256 ? (t.flags &= -257, r = Bs(Error(I(422))), Bi(e, t, s, r)) : t.memoizedState !== null ? (t.child = e.child, t.flags |= 128, null) : (o = r.fallback, i = t.mode, r = os({ mode: "visible", children: r.children }, i, 0, null), o = wn(o, i, s, null), o.flags |= 2, r.return = t, o.return = t, r.sibling = o, t.child = r, t.mode & 1 && lr(t, e.child, null, s), t.child.memoizedState = Vl(s), t.memoizedState = Ul, o);
  if (!(t.mode & 1)) return Bi(e, t, s, null);
  if (i.data === "$!") {
    if (r = i.nextSibling && i.nextSibling.dataset, r) var l = r.dgst;
    return r = l, o = Error(I(419)), r = Bs(o, r, void 0), Bi(e, t, s, r);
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
      i = i & (r.suspendedLanes | s) ? 0 : i, i !== 0 && i !== o.retryLane && (o.retryLane = i, Lt(e, i), lt(r, e, i, -1));
    }
    return Ga(), r = Bs(Error(I(421))), Bi(e, t, s, r);
  }
  return i.data === "$?" ? (t.flags |= 128, t.child = e.child, t = ov.bind(null, e), i._reactRetry = t, null) : (e = o.treeContext, He = Kt(i.nextSibling), Ue = t, se = !0, ot = null, e !== null && (qe[Ge++] = Et, qe[Ge++] = zt, qe[Ge++] = Sn, Et = e.id, zt = e.overflow, Sn = t), t = Ua(t, r.children), t.flags |= 4096, t);
}
function yu(e, t, n) {
  e.lanes |= t;
  var r = e.alternate;
  r !== null && (r.lanes |= t), Dl(e.return, t, n);
}
function Hs(e, t, n, r, i) {
  var o = e.memoizedState;
  o === null ? e.memoizedState = { isBackwards: t, rendering: null, renderingStartTime: 0, last: r, tail: n, tailMode: i } : (o.isBackwards = t, o.rendering = null, o.renderingStartTime = 0, o.last = r, o.tail = n, o.tailMode = i);
}
function Sp(e, t, n) {
  var r = t.pendingProps, i = r.revealOrder, o = r.tail;
  if (Ne(e, t, r.children, n), r = ae.current, r & 2) r = r & 1 | 2, t.flags |= 128;
  else {
    if (e !== null && e.flags & 128) e: for (e = t.child; e !== null; ) {
      if (e.tag === 13) e.memoizedState !== null && yu(e, n, t);
      else if (e.tag === 19) yu(e, n, t);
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
      for (n = t.child, i = null; n !== null; ) e = n.alternate, e !== null && Po(e) === null && (i = n), n = n.sibling;
      n = i, n === null ? (i = t.child, t.child = null) : (i = n.sibling, n.sibling = null), Hs(t, !1, i, n, o);
      break;
    case "backwards":
      for (n = null, i = t.child, t.child = null; i !== null; ) {
        if (e = i.alternate, e !== null && Po(e) === null) {
          t.child = i;
          break;
        }
        e = i.sibling, i.sibling = n, n = i, i = e;
      }
      Hs(t, !0, n, null, o);
      break;
    case "together":
      Hs(t, !1, null, null, void 0);
      break;
    default:
      t.memoizedState = null;
  }
  return t.child;
}
function uo(e, t) {
  !(t.mode & 1) && e !== null && (e.alternate = null, t.alternate = null, t.flags |= 2);
}
function Tt(e, t, n) {
  if (e !== null && (t.dependencies = e.dependencies), En |= t.lanes, !(n & t.childLanes)) return null;
  if (e !== null && t.child !== e.child) throw Error(I(153));
  if (t.child !== null) {
    for (e = t.child, n = Gt(e, e.pendingProps), t.child = n, n.return = t; e.sibling !== null; ) e = e.sibling, n = n.sibling = Gt(e, e.pendingProps), n.return = t;
    n.sibling = null;
  }
  return t.child;
}
function Qg(e, t, n) {
  switch (t.tag) {
    case 3:
      wp(t), sr();
      break;
    case 5:
      qf(t);
      break;
    case 1:
      Ae(t.type) && jo(t);
      break;
    case 4:
      Aa(t, t.stateNode.containerInfo);
      break;
    case 10:
      var r = t.type._context, i = t.memoizedProps.value;
      te(Lo, r._currentValue), r._currentValue = i;
      break;
    case 13:
      if (r = t.memoizedState, r !== null)
        return r.dehydrated !== null ? (te(ae, ae.current & 1), t.flags |= 128, null) : n & t.child.childLanes ? kp(e, t, n) : (te(ae, ae.current & 1), e = Tt(e, t, n), e !== null ? e.sibling : null);
      te(ae, ae.current & 1);
      break;
    case 19:
      if (r = (n & t.childLanes) !== 0, e.flags & 128) {
        if (r) return Sp(e, t, n);
        t.flags |= 128;
      }
      if (i = t.memoizedState, i !== null && (i.rendering = null, i.tail = null, i.lastEffect = null), te(ae, ae.current), r) break;
      return null;
    case 22:
    case 23:
      return t.lanes = 0, bp(e, t, n);
  }
  return Tt(e, t, n);
}
var Cp, Kl, Ep, zp;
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
Kl = function() {
};
Ep = function(e, t, n, r) {
  var i = e.memoizedProps;
  if (i !== r) {
    e = t.stateNode, bn(vt.current);
    var o = null;
    switch (n) {
      case "input":
        i = hl(e, i), r = hl(e, r), o = [];
        break;
      case "select":
        i = ue({}, i, { value: void 0 }), r = ue({}, r, { value: void 0 }), o = [];
        break;
      case "textarea":
        i = vl(e, i), r = vl(e, r), o = [];
        break;
      default:
        typeof i.onClick != "function" && typeof r.onClick == "function" && (e.onclick = Eo);
    }
    bl(n, r);
    var s;
    n = null;
    for (c in i) if (!r.hasOwnProperty(c) && i.hasOwnProperty(c) && i[c] != null) if (c === "style") {
      var l = i[c];
      for (s in l) l.hasOwnProperty(s) && (n || (n = {}), n[s] = "");
    } else c !== "dangerouslySetInnerHTML" && c !== "children" && c !== "suppressContentEditableWarning" && c !== "suppressHydrationWarning" && c !== "autoFocus" && (Xr.hasOwnProperty(c) ? o || (o = []) : (o = o || []).push(c, null));
    for (c in r) {
      var a = r[c];
      if (l = i != null ? i[c] : void 0, r.hasOwnProperty(c) && a !== l && (a != null || l != null)) if (c === "style") if (l) {
        for (s in l) !l.hasOwnProperty(s) || a && a.hasOwnProperty(s) || (n || (n = {}), n[s] = "");
        for (s in a) a.hasOwnProperty(s) && l[s] !== a[s] && (n || (n = {}), n[s] = a[s]);
      } else n || (o || (o = []), o.push(
        c,
        n
      )), n = a;
      else c === "dangerouslySetInnerHTML" ? (a = a ? a.__html : void 0, l = l ? l.__html : void 0, a != null && l !== a && (o = o || []).push(c, a)) : c === "children" ? typeof a != "string" && typeof a != "number" || (o = o || []).push(c, "" + a) : c !== "suppressContentEditableWarning" && c !== "suppressHydrationWarning" && (Xr.hasOwnProperty(c) ? (a != null && c === "onScroll" && ne("scroll", e), o || l === a || (o = [])) : (o = o || []).push(c, a));
    }
    n && (o = o || []).push("style", n);
    var c = o;
    (t.updateQueue = c) && (t.flags |= 4);
  }
};
zp = function(e, t, n, r) {
  n !== r && (t.flags |= 4);
};
function Er(e, t) {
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
function Yg(e, t, n) {
  var r = t.pendingProps;
  switch (Ma(t), t.tag) {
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
      return Ae(t.type) && zo(), Ce(t), null;
    case 3:
      return r = t.stateNode, ar(), re(_e), re(ze), Da(), r.pendingContext && (r.context = r.pendingContext, r.pendingContext = null), (e === null || e.child === null) && (Fi(t) ? t.flags |= 4 : e === null || e.memoizedState.isDehydrated && !(t.flags & 256) || (t.flags |= 1024, ot !== null && (ea(ot), ot = null))), Kl(e, t), Ce(t), null;
    case 5:
      Ia(t);
      var i = bn(ui.current);
      if (n = t.type, e !== null && t.stateNode != null) Ep(e, t, n, r, i), e.ref !== t.ref && (t.flags |= 512, t.flags |= 2097152);
      else {
        if (!r) {
          if (t.stateNode === null) throw Error(I(166));
          return Ce(t), null;
        }
        if (e = bn(vt.current), Fi(t)) {
          r = t.stateNode, n = t.type;
          var o = t.memoizedProps;
          switch (r[mt] = t, r[ai] = o, e = (t.mode & 1) !== 0, n) {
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
              for (i = 0; i < Ir.length; i++) ne(Ir[i], r);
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
              jc(r, o), ne("invalid", r);
              break;
            case "select":
              r._wrapperState = { wasMultiple: !!o.multiple }, ne("invalid", r);
              break;
            case "textarea":
              Mc(r, o), ne("invalid", r);
          }
          bl(n, o), i = null;
          for (var s in o) if (o.hasOwnProperty(s)) {
            var l = o[s];
            s === "children" ? typeof l == "string" ? r.textContent !== l && (o.suppressHydrationWarning !== !0 && Oi(r.textContent, l, e), i = ["children", l]) : typeof l == "number" && r.textContent !== "" + l && (o.suppressHydrationWarning !== !0 && Oi(
              r.textContent,
              l,
              e
            ), i = ["children", "" + l]) : Xr.hasOwnProperty(s) && l != null && s === "onScroll" && ne("scroll", r);
          }
          switch (n) {
            case "input":
              Ti(r), Nc(r, o, !0);
              break;
            case "textarea":
              Ti(r), Lc(r);
              break;
            case "select":
            case "option":
              break;
            default:
              typeof o.onClick == "function" && (r.onclick = Eo);
          }
          r = i, t.updateQueue = r, r !== null && (t.flags |= 4);
        } else {
          s = i.nodeType === 9 ? i : i.ownerDocument, e === "http://www.w3.org/1999/xhtml" && (e = Jd(n)), e === "http://www.w3.org/1999/xhtml" ? n === "script" ? (e = s.createElement("div"), e.innerHTML = "<script><\/script>", e = e.removeChild(e.firstChild)) : typeof r.is == "string" ? e = s.createElement(n, { is: r.is }) : (e = s.createElement(n), n === "select" && (s = e, r.multiple ? s.multiple = !0 : r.size && (s.size = r.size))) : e = s.createElementNS(e, n), e[mt] = t, e[ai] = r, Cp(e, t, !1, !1), t.stateNode = e;
          e: {
            switch (s = xl(n, r), n) {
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
                for (i = 0; i < Ir.length; i++) ne(Ir[i], e);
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
                jc(e, r), i = hl(e, r), ne("invalid", e);
                break;
              case "option":
                i = r;
                break;
              case "select":
                e._wrapperState = { wasMultiple: !!r.multiple }, i = ue({}, r, { value: void 0 }), ne("invalid", e);
                break;
              case "textarea":
                Mc(e, r), i = vl(e, r), ne("invalid", e);
                break;
              default:
                i = r;
            }
            bl(n, i), l = i;
            for (o in l) if (l.hasOwnProperty(o)) {
              var a = l[o];
              o === "style" ? nf(e, a) : o === "dangerouslySetInnerHTML" ? (a = a ? a.__html : void 0, a != null && ef(e, a)) : o === "children" ? typeof a == "string" ? (n !== "textarea" || a !== "") && Jr(e, a) : typeof a == "number" && Jr(e, "" + a) : o !== "suppressContentEditableWarning" && o !== "suppressHydrationWarning" && o !== "autoFocus" && (Xr.hasOwnProperty(o) ? a != null && o === "onScroll" && ne("scroll", e) : a != null && ha(e, o, a, s));
            }
            switch (n) {
              case "input":
                Ti(e), Nc(e, r, !1);
                break;
              case "textarea":
                Ti(e), Lc(e);
                break;
              case "option":
                r.value != null && e.setAttribute("value", "" + Xt(r.value));
                break;
              case "select":
                e.multiple = !!r.multiple, o = r.value, o != null ? Gn(e, !!r.multiple, o, !1) : r.defaultValue != null && Gn(
                  e,
                  !!r.multiple,
                  r.defaultValue,
                  !0
                );
                break;
              default:
                typeof i.onClick == "function" && (e.onclick = Eo);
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
      if (e && t.stateNode != null) zp(e, t, e.memoizedProps, r);
      else {
        if (typeof r != "string" && t.stateNode === null) throw Error(I(166));
        if (n = bn(ui.current), bn(vt.current), Fi(t)) {
          if (r = t.stateNode, n = t.memoizedProps, r[mt] = t, (o = r.nodeValue !== n) && (e = Ue, e !== null)) switch (e.tag) {
            case 3:
              Oi(r.nodeValue, n, (e.mode & 1) !== 0);
              break;
            case 5:
              e.memoizedProps.suppressHydrationWarning !== !0 && Oi(r.nodeValue, n, (e.mode & 1) !== 0);
          }
          o && (t.flags |= 4);
        } else r = (n.nodeType === 9 ? n : n.ownerDocument).createTextNode(r), r[mt] = t, t.stateNode = r;
      }
      return Ce(t), null;
    case 13:
      if (re(ae), r = t.memoizedState, e === null || e.memoizedState !== null && e.memoizedState.dehydrated !== null) {
        if (se && He !== null && t.mode & 1 && !(t.flags & 128)) Uf(), sr(), t.flags |= 98560, o = !1;
        else if (o = Fi(t), r !== null && r.dehydrated !== null) {
          if (e === null) {
            if (!o) throw Error(I(318));
            if (o = t.memoizedState, o = o !== null ? o.dehydrated : null, !o) throw Error(I(317));
            o[mt] = t;
          } else sr(), !(t.flags & 128) && (t.memoizedState = null), t.flags |= 4;
          Ce(t), o = !1;
        } else ot !== null && (ea(ot), ot = null), o = !0;
        if (!o) return t.flags & 65536 ? t : null;
      }
      return t.flags & 128 ? (t.lanes = n, t) : (r = r !== null, r !== (e !== null && e.memoizedState !== null) && r && (t.child.flags |= 8192, t.mode & 1 && (e === null || ae.current & 1 ? ve === 0 && (ve = 3) : Ga())), t.updateQueue !== null && (t.flags |= 4), Ce(t), null);
    case 4:
      return ar(), Kl(e, t), e === null && si(t.stateNode.containerInfo), Ce(t), null;
    case 10:
      return Pa(t.type._context), Ce(t), null;
    case 17:
      return Ae(t.type) && zo(), Ce(t), null;
    case 19:
      if (re(ae), o = t.memoizedState, o === null) return Ce(t), null;
      if (r = (t.flags & 128) !== 0, s = o.rendering, s === null) if (r) Er(o, !1);
      else {
        if (ve !== 0 || e !== null && e.flags & 128) for (e = t.child; e !== null; ) {
          if (s = Po(e), s !== null) {
            for (t.flags |= 128, Er(o, !1), r = s.updateQueue, r !== null && (t.updateQueue = r, t.flags |= 4), t.subtreeFlags = 0, r = n, n = t.child; n !== null; ) o = n, e = r, o.flags &= 14680066, s = o.alternate, s === null ? (o.childLanes = 0, o.lanes = e, o.child = null, o.subtreeFlags = 0, o.memoizedProps = null, o.memoizedState = null, o.updateQueue = null, o.dependencies = null, o.stateNode = null) : (o.childLanes = s.childLanes, o.lanes = s.lanes, o.child = s.child, o.subtreeFlags = 0, o.deletions = null, o.memoizedProps = s.memoizedProps, o.memoizedState = s.memoizedState, o.updateQueue = s.updateQueue, o.type = s.type, e = s.dependencies, o.dependencies = e === null ? null : { lanes: e.lanes, firstContext: e.firstContext }), n = n.sibling;
            return te(ae, ae.current & 1 | 2), t.child;
          }
          e = e.sibling;
        }
        o.tail !== null && he() > ur && (t.flags |= 128, r = !0, Er(o, !1), t.lanes = 4194304);
      }
      else {
        if (!r) if (e = Po(s), e !== null) {
          if (t.flags |= 128, r = !0, n = e.updateQueue, n !== null && (t.updateQueue = n, t.flags |= 4), Er(o, !0), o.tail === null && o.tailMode === "hidden" && !s.alternate && !se) return Ce(t), null;
        } else 2 * he() - o.renderingStartTime > ur && n !== 1073741824 && (t.flags |= 128, r = !0, Er(o, !1), t.lanes = 4194304);
        o.isBackwards ? (s.sibling = t.child, t.child = s) : (n = o.last, n !== null ? n.sibling = s : t.child = s, o.last = s);
      }
      return o.tail !== null ? (t = o.tail, o.rendering = t, o.tail = t.sibling, o.renderingStartTime = he(), t.sibling = null, n = ae.current, te(ae, r ? n & 1 | 2 : n & 1), t) : (Ce(t), null);
    case 22:
    case 23:
      return qa(), r = t.memoizedState !== null, e !== null && e.memoizedState !== null !== r && (t.flags |= 8192), r && t.mode & 1 ? We & 1073741824 && (Ce(t), t.subtreeFlags & 6 && (t.flags |= 8192)) : Ce(t), null;
    case 24:
      return null;
    case 25:
      return null;
  }
  throw Error(I(156, t.tag));
}
function qg(e, t) {
  switch (Ma(t), t.tag) {
    case 1:
      return Ae(t.type) && zo(), e = t.flags, e & 65536 ? (t.flags = e & -65537 | 128, t) : null;
    case 3:
      return ar(), re(_e), re(ze), Da(), e = t.flags, e & 65536 && !(e & 128) ? (t.flags = e & -65537 | 128, t) : null;
    case 5:
      return Ia(t), null;
    case 13:
      if (re(ae), e = t.memoizedState, e !== null && e.dehydrated !== null) {
        if (t.alternate === null) throw Error(I(340));
        sr();
      }
      return e = t.flags, e & 65536 ? (t.flags = e & -65537 | 128, t) : null;
    case 19:
      return re(ae), null;
    case 4:
      return ar(), null;
    case 10:
      return Pa(t.type._context), null;
    case 22:
    case 23:
      return qa(), null;
    case 24:
      return null;
    default:
      return null;
  }
}
var Hi = !1, Ee = !1, Gg = typeof WeakSet == "function" ? WeakSet : Set, V = null;
function Kn(e, t) {
  var n = e.ref;
  if (n !== null) if (typeof n == "function") try {
    n(null);
  } catch (r) {
    de(e, t, r);
  }
  else n.current = null;
}
function Ql(e, t, n) {
  try {
    n();
  } catch (r) {
    de(e, t, r);
  }
}
var bu = !1;
function Zg(e, t) {
  if (Ll = ko, e = Tf(), ja(e)) {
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
          for (var v; p !== n || i !== 0 && p.nodeType !== 3 || (l = s + i), p !== o || r !== 0 && p.nodeType !== 3 || (a = s + r), p.nodeType === 3 && (s += p.nodeValue.length), (v = p.firstChild) !== null; )
            m = p, p = v;
          for (; ; ) {
            if (p === e) break t;
            if (m === n && ++c === i && (l = s), m === o && ++f === r && (a = s), (v = p.nextSibling) !== null) break;
            p = m, m = p.parentNode;
          }
          p = v;
        }
        n = l === -1 || a === -1 ? null : { start: l, end: a };
      } else n = null;
    }
    n = n || { start: 0, end: 0 };
  } else n = null;
  for (Tl = { focusedElem: e, selectionRange: n }, ko = !1, V = t; V !== null; ) if (t = V, e = t.child, (t.subtreeFlags & 1028) !== 0 && e !== null) e.return = t, V = e;
  else for (; V !== null; ) {
    t = V;
    try {
      var C = t.alternate;
      if (t.flags & 1024) switch (t.tag) {
        case 0:
        case 11:
        case 15:
          break;
        case 1:
          if (C !== null) {
            var k = C.memoizedProps, N = C.memoizedState, d = t.stateNode, h = d.getSnapshotBeforeUpdate(t.elementType === t.type ? k : rt(t.type, k), N);
            d.__reactInternalSnapshotBeforeUpdate = h;
          }
          break;
        case 3:
          var y = t.stateNode.containerInfo;
          y.nodeType === 1 ? y.textContent = "" : y.nodeType === 9 && y.documentElement && y.removeChild(y.documentElement);
          break;
        case 5:
        case 6:
        case 4:
        case 17:
          break;
        default:
          throw Error(I(163));
      }
    } catch (E) {
      de(t, t.return, E);
    }
    if (e = t.sibling, e !== null) {
      e.return = t.return, V = e;
      break;
    }
    V = t.return;
  }
  return C = bu, bu = !1, C;
}
function Kr(e, t, n) {
  var r = t.updateQueue;
  if (r = r !== null ? r.lastEffect : null, r !== null) {
    var i = r = r.next;
    do {
      if ((i.tag & e) === e) {
        var o = i.destroy;
        i.destroy = void 0, o !== void 0 && Ql(t, n, o);
      }
      i = i.next;
    } while (i !== r);
  }
}
function rs(e, t) {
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
function Yl(e) {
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
  t !== null && (e.alternate = null, jp(t)), e.child = null, e.deletions = null, e.sibling = null, e.tag === 5 && (t = e.stateNode, t !== null && (delete t[mt], delete t[ai], delete t[Rl], delete t[Pg], delete t[Rg])), e.stateNode = null, e.return = null, e.dependencies = null, e.memoizedProps = null, e.memoizedState = null, e.pendingProps = null, e.stateNode = null, e.updateQueue = null;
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
function ql(e, t, n) {
  var r = e.tag;
  if (r === 5 || r === 6) e = e.stateNode, t ? n.nodeType === 8 ? n.parentNode.insertBefore(e, t) : n.insertBefore(e, t) : (n.nodeType === 8 ? (t = n.parentNode, t.insertBefore(e, n)) : (t = n, t.appendChild(e)), n = n._reactRootContainer, n != null || t.onclick !== null || (t.onclick = Eo));
  else if (r !== 4 && (e = e.child, e !== null)) for (ql(e, t, n), e = e.sibling; e !== null; ) ql(e, t, n), e = e.sibling;
}
function Gl(e, t, n) {
  var r = e.tag;
  if (r === 5 || r === 6) e = e.stateNode, t ? n.insertBefore(e, t) : n.appendChild(e);
  else if (r !== 4 && (e = e.child, e !== null)) for (Gl(e, t, n), e = e.sibling; e !== null; ) Gl(e, t, n), e = e.sibling;
}
var xe = null, it = !1;
function At(e, t, n) {
  for (n = n.child; n !== null; ) Mp(e, t, n), n = n.sibling;
}
function Mp(e, t, n) {
  if (gt && typeof gt.onCommitFiberUnmount == "function") try {
    gt.onCommitFiberUnmount(qo, n);
  } catch {
  }
  switch (n.tag) {
    case 5:
      Ee || Kn(n, t);
    case 6:
      var r = xe, i = it;
      xe = null, At(e, t, n), xe = r, it = i, xe !== null && (it ? (e = xe, n = n.stateNode, e.nodeType === 8 ? e.parentNode.removeChild(n) : e.removeChild(n)) : xe.removeChild(n.stateNode));
      break;
    case 18:
      xe !== null && (it ? (e = xe, n = n.stateNode, e.nodeType === 8 ? As(e.parentNode, n) : e.nodeType === 1 && As(e, n), ri(e)) : As(xe, n.stateNode));
      break;
    case 4:
      r = xe, i = it, xe = n.stateNode.containerInfo, it = !0, At(e, t, n), xe = r, it = i;
      break;
    case 0:
    case 11:
    case 14:
    case 15:
      if (!Ee && (r = n.updateQueue, r !== null && (r = r.lastEffect, r !== null))) {
        i = r = r.next;
        do {
          var o = i, s = o.destroy;
          o = o.tag, s !== void 0 && (o & 2 || o & 4) && Ql(n, t, s), i = i.next;
        } while (i !== r);
      }
      At(e, t, n);
      break;
    case 1:
      if (!Ee && (Kn(n, t), r = n.stateNode, typeof r.componentWillUnmount == "function")) try {
        r.props = n.memoizedProps, r.state = n.memoizedState, r.componentWillUnmount();
      } catch (l) {
        de(n, t, l);
      }
      At(e, t, n);
      break;
    case 21:
      At(e, t, n);
      break;
    case 22:
      n.mode & 1 ? (Ee = (r = Ee) || n.memoizedState !== null, At(e, t, n), Ee = r) : At(e, t, n);
      break;
    default:
      At(e, t, n);
  }
}
function wu(e) {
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
function tt(e, t) {
  var n = t.deletions;
  if (n !== null) for (var r = 0; r < n.length; r++) {
    var i = n[r];
    try {
      var o = e, s = t, l = s;
      e: for (; l !== null; ) {
        switch (l.tag) {
          case 5:
            xe = l.stateNode, it = !1;
            break e;
          case 3:
            xe = l.stateNode.containerInfo, it = !0;
            break e;
          case 4:
            xe = l.stateNode.containerInfo, it = !0;
            break e;
        }
        l = l.return;
      }
      if (xe === null) throw Error(I(160));
      Mp(o, s, i), xe = null, it = !1;
      var a = i.alternate;
      a !== null && (a.return = null), i.return = null;
    } catch (c) {
      de(i, t, c);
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
      if (tt(t, e), dt(e), r & 4) {
        try {
          Kr(3, e, e.return), rs(3, e);
        } catch (k) {
          de(e, e.return, k);
        }
        try {
          Kr(5, e, e.return);
        } catch (k) {
          de(e, e.return, k);
        }
      }
      break;
    case 1:
      tt(t, e), dt(e), r & 512 && n !== null && Kn(n, n.return);
      break;
    case 5:
      if (tt(t, e), dt(e), r & 512 && n !== null && Kn(n, n.return), e.flags & 32) {
        var i = e.stateNode;
        try {
          Jr(i, "");
        } catch (k) {
          de(e, e.return, k);
        }
      }
      if (r & 4 && (i = e.stateNode, i != null)) {
        var o = e.memoizedProps, s = n !== null ? n.memoizedProps : o, l = e.type, a = e.updateQueue;
        if (e.updateQueue = null, a !== null) try {
          l === "input" && o.type === "radio" && o.name != null && Zd(i, o), xl(l, s);
          var c = xl(l, o);
          for (s = 0; s < a.length; s += 2) {
            var f = a[s], p = a[s + 1];
            f === "style" ? nf(i, p) : f === "dangerouslySetInnerHTML" ? ef(i, p) : f === "children" ? Jr(i, p) : ha(i, f, p, c);
          }
          switch (l) {
            case "input":
              ml(i, o);
              break;
            case "textarea":
              Xd(i, o);
              break;
            case "select":
              var m = i._wrapperState.wasMultiple;
              i._wrapperState.wasMultiple = !!o.multiple;
              var v = o.value;
              v != null ? Gn(i, !!o.multiple, v, !1) : m !== !!o.multiple && (o.defaultValue != null ? Gn(
                i,
                !!o.multiple,
                o.defaultValue,
                !0
              ) : Gn(i, !!o.multiple, o.multiple ? [] : "", !1));
          }
          i[ai] = o;
        } catch (k) {
          de(e, e.return, k);
        }
      }
      break;
    case 6:
      if (tt(t, e), dt(e), r & 4) {
        if (e.stateNode === null) throw Error(I(162));
        i = e.stateNode, o = e.memoizedProps;
        try {
          i.nodeValue = o;
        } catch (k) {
          de(e, e.return, k);
        }
      }
      break;
    case 3:
      if (tt(t, e), dt(e), r & 4 && n !== null && n.memoizedState.isDehydrated) try {
        ri(t.containerInfo);
      } catch (k) {
        de(e, e.return, k);
      }
      break;
    case 4:
      tt(t, e), dt(e);
      break;
    case 13:
      tt(t, e), dt(e), i = e.child, i.flags & 8192 && (o = i.memoizedState !== null, i.stateNode.isHidden = o, !o || i.alternate !== null && i.alternate.memoizedState !== null || (Qa = he())), r & 4 && wu(e);
      break;
    case 22:
      if (f = n !== null && n.memoizedState !== null, e.mode & 1 ? (Ee = (c = Ee) || f, tt(t, e), Ee = c) : tt(t, e), dt(e), r & 8192) {
        if (c = e.memoizedState !== null, (e.stateNode.isHidden = c) && !f && e.mode & 1) for (V = e, f = e.child; f !== null; ) {
          for (p = V = f; V !== null; ) {
            switch (m = V, v = m.child, m.tag) {
              case 0:
              case 11:
              case 14:
              case 15:
                Kr(4, m, m.return);
                break;
              case 1:
                Kn(m, m.return);
                var C = m.stateNode;
                if (typeof C.componentWillUnmount == "function") {
                  r = m, n = m.return;
                  try {
                    t = r, C.props = t.memoizedProps, C.state = t.memoizedState, C.componentWillUnmount();
                  } catch (k) {
                    de(r, n, k);
                  }
                }
                break;
              case 5:
                Kn(m, m.return);
                break;
              case 22:
                if (m.memoizedState !== null) {
                  Su(p);
                  continue;
                }
            }
            v !== null ? (v.return = m, V = v) : Su(p);
          }
          f = f.sibling;
        }
        e: for (f = null, p = e; ; ) {
          if (p.tag === 5) {
            if (f === null) {
              f = p;
              try {
                i = p.stateNode, c ? (o = i.style, typeof o.setProperty == "function" ? o.setProperty("display", "none", "important") : o.display = "none") : (l = p.stateNode, a = p.memoizedProps.style, s = a != null && a.hasOwnProperty("display") ? a.display : null, l.style.display = tf("display", s));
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
      tt(t, e), dt(e), r & 4 && wu(e);
      break;
    case 21:
      break;
    default:
      tt(
        t,
        e
      ), dt(e);
  }
}
function dt(e) {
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
        throw Error(I(160));
      }
      switch (r.tag) {
        case 5:
          var i = r.stateNode;
          r.flags & 32 && (Jr(i, ""), r.flags &= -33);
          var o = xu(e);
          Gl(e, o, i);
          break;
        case 3:
        case 4:
          var s = r.stateNode.containerInfo, l = xu(e);
          ql(e, l, s);
          break;
        default:
          throw Error(I(161));
      }
    } catch (a) {
      de(e, e.return, a);
    }
    e.flags &= -3;
  }
  t & 4096 && (e.flags &= -4097);
}
function Xg(e, t, n) {
  V = e, Tp(e);
}
function Tp(e, t, n) {
  for (var r = (e.mode & 1) !== 0; V !== null; ) {
    var i = V, o = i.child;
    if (i.tag === 22 && r) {
      var s = i.memoizedState !== null || Hi;
      if (!s) {
        var l = i.alternate, a = l !== null && l.memoizedState !== null || Ee;
        l = Hi;
        var c = Ee;
        if (Hi = s, (Ee = a) && !c) for (V = i; V !== null; ) s = V, a = s.child, s.tag === 22 && s.memoizedState !== null ? Cu(i) : a !== null ? (a.return = s, V = a) : Cu(i);
        for (; o !== null; ) V = o, Tp(o), o = o.sibling;
        V = i, Hi = l, Ee = c;
      }
      ku(e);
    } else i.subtreeFlags & 8772 && o !== null ? (o.return = i, V = o) : ku(e);
  }
}
function ku(e) {
  for (; V !== null; ) {
    var t = V;
    if (t.flags & 8772) {
      var n = t.alternate;
      try {
        if (t.flags & 8772) switch (t.tag) {
          case 0:
          case 11:
          case 15:
            Ee || rs(5, t);
            break;
          case 1:
            var r = t.stateNode;
            if (t.flags & 4 && !Ee) if (n === null) r.componentDidMount();
            else {
              var i = t.elementType === t.type ? n.memoizedProps : rt(t.type, n.memoizedProps);
              r.componentDidUpdate(i, n.memoizedState, r.__reactInternalSnapshotBeforeUpdate);
            }
            var o = t.updateQueue;
            o !== null && su(t, o, r);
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
              su(t, s, n);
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
                  p !== null && ri(p);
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
            throw Error(I(163));
        }
        Ee || t.flags & 512 && Yl(t);
      } catch (m) {
        de(t, t.return, m);
      }
    }
    if (t === e) {
      V = null;
      break;
    }
    if (n = t.sibling, n !== null) {
      n.return = t.return, V = n;
      break;
    }
    V = t.return;
  }
}
function Su(e) {
  for (; V !== null; ) {
    var t = V;
    if (t === e) {
      V = null;
      break;
    }
    var n = t.sibling;
    if (n !== null) {
      n.return = t.return, V = n;
      break;
    }
    V = t.return;
  }
}
function Cu(e) {
  for (; V !== null; ) {
    var t = V;
    try {
      switch (t.tag) {
        case 0:
        case 11:
        case 15:
          var n = t.return;
          try {
            rs(4, t);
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
            Yl(t);
          } catch (a) {
            de(t, o, a);
          }
          break;
        case 5:
          var s = t.return;
          try {
            Yl(t);
          } catch (a) {
            de(t, s, a);
          }
      }
    } catch (a) {
      de(t, t.return, a);
    }
    if (t === e) {
      V = null;
      break;
    }
    var l = t.sibling;
    if (l !== null) {
      l.return = t.return, V = l;
      break;
    }
    V = t.return;
  }
}
var Jg = Math.ceil, Ao = $t.ReactCurrentDispatcher, Va = $t.ReactCurrentOwner, Xe = $t.ReactCurrentBatchConfig, G = 0, be = null, me = null, we = 0, We = 0, Qn = nn(0), ve = 0, hi = null, En = 0, is = 0, Ka = 0, Qr = null, Pe = null, Qa = 0, ur = 1 / 0, St = null, Io = !1, Zl = null, Yt = null, Ui = !1, Bt = null, Do = 0, Yr = 0, Xl = null, fo = -1, po = 0;
function Me() {
  return G & 6 ? he() : fo !== -1 ? fo : fo = he();
}
function qt(e) {
  return e.mode & 1 ? G & 2 && we !== 0 ? we & -we : Ag.transition !== null ? (po === 0 && (po = mf()), po) : (e = X, e !== 0 || (e = window.event, e = e === void 0 ? 16 : kf(e.type)), e) : 1;
}
function lt(e, t, n, r) {
  if (50 < Yr) throw Yr = 0, Xl = null, Error(I(185));
  bi(e, n, r), (!(G & 2) || e !== be) && (e === be && (!(G & 2) && (is |= n), ve === 4 && Ft(e, we)), Ie(e, r), n === 1 && G === 0 && !(t.mode & 1) && (ur = he() + 500, es && rn()));
}
function Ie(e, t) {
  var n = e.callbackNode;
  Am(e, t);
  var r = wo(e, e === be ? we : 0);
  if (r === 0) n !== null && Pc(n), e.callbackNode = null, e.callbackPriority = 0;
  else if (t = r & -r, e.callbackPriority !== t) {
    if (n != null && Pc(n), t === 1) e.tag === 0 ? _g(Eu.bind(null, e)) : Wf(Eu.bind(null, e)), Tg(function() {
      !(G & 6) && rn();
    }), n = null;
    else {
      switch (gf(r)) {
        case 1:
          n = ba;
          break;
        case 4:
          n = pf;
          break;
        case 16:
          n = xo;
          break;
        case 536870912:
          n = hf;
          break;
        default:
          n = xo;
      }
      n = Op(n, $p.bind(null, e));
    }
    e.callbackPriority = t, e.callbackNode = n;
  }
}
function $p(e, t) {
  if (fo = -1, po = 0, G & 6) throw Error(I(327));
  var n = e.callbackNode;
  if (tr() && e.callbackNode !== n) return null;
  var r = wo(e, e === be ? we : 0);
  if (r === 0) return null;
  if (r & 30 || r & e.expiredLanes || t) t = Oo(e, r);
  else {
    t = r;
    var i = G;
    G |= 2;
    var o = Rp();
    (be !== e || we !== t) && (St = null, ur = he() + 500, xn(e, t));
    do
      try {
        nv();
        break;
      } catch (l) {
        Pp(e, l);
      }
    while (!0);
    $a(), Ao.current = o, G = i, me !== null ? t = 0 : (be = null, we = 0, t = ve);
  }
  if (t !== 0) {
    if (t === 2 && (i = El(e), i !== 0 && (r = i, t = Jl(e, i))), t === 1) throw n = hi, xn(e, 0), Ft(e, r), Ie(e, he()), n;
    if (t === 6) Ft(e, r);
    else {
      if (i = e.current.alternate, !(r & 30) && !ev(i) && (t = Oo(e, r), t === 2 && (o = El(e), o !== 0 && (r = o, t = Jl(e, o))), t === 1)) throw n = hi, xn(e, 0), Ft(e, r), Ie(e, he()), n;
      switch (e.finishedWork = i, e.finishedLanes = r, t) {
        case 0:
        case 1:
          throw Error(I(345));
        case 2:
          hn(e, Pe, St);
          break;
        case 3:
          if (Ft(e, r), (r & 130023424) === r && (t = Qa + 500 - he(), 10 < t)) {
            if (wo(e, 0) !== 0) break;
            if (i = e.suspendedLanes, (i & r) !== r) {
              Me(), e.pingedLanes |= e.suspendedLanes & i;
              break;
            }
            e.timeoutHandle = Pl(hn.bind(null, e, Pe, St), t);
            break;
          }
          hn(e, Pe, St);
          break;
        case 4:
          if (Ft(e, r), (r & 4194240) === r) break;
          for (t = e.eventTimes, i = -1; 0 < r; ) {
            var s = 31 - st(r);
            o = 1 << s, s = t[s], s > i && (i = s), r &= ~o;
          }
          if (r = i, r = he() - r, r = (120 > r ? 120 : 480 > r ? 480 : 1080 > r ? 1080 : 1920 > r ? 1920 : 3e3 > r ? 3e3 : 4320 > r ? 4320 : 1960 * Jg(r / 1960)) - r, 10 < r) {
            e.timeoutHandle = Pl(hn.bind(null, e, Pe, St), r);
            break;
          }
          hn(e, Pe, St);
          break;
        case 5:
          hn(e, Pe, St);
          break;
        default:
          throw Error(I(329));
      }
    }
  }
  return Ie(e, he()), e.callbackNode === n ? $p.bind(null, e) : null;
}
function Jl(e, t) {
  var n = Qr;
  return e.current.memoizedState.isDehydrated && (xn(e, t).flags |= 256), e = Oo(e, t), e !== 2 && (t = Pe, Pe = n, t !== null && ea(t)), e;
}
function ea(e) {
  Pe === null ? Pe = e : Pe.push.apply(Pe, e);
}
function ev(e) {
  for (var t = e; ; ) {
    if (t.flags & 16384) {
      var n = t.updateQueue;
      if (n !== null && (n = n.stores, n !== null)) for (var r = 0; r < n.length; r++) {
        var i = n[r], o = i.getSnapshot;
        i = i.value;
        try {
          if (!at(o(), i)) return !1;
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
function Ft(e, t) {
  for (t &= ~Ka, t &= ~is, e.suspendedLanes |= t, e.pingedLanes &= ~t, e = e.expirationTimes; 0 < t; ) {
    var n = 31 - st(t), r = 1 << n;
    e[n] = -1, t &= ~r;
  }
}
function Eu(e) {
  if (G & 6) throw Error(I(327));
  tr();
  var t = wo(e, 0);
  if (!(t & 1)) return Ie(e, he()), null;
  var n = Oo(e, t);
  if (e.tag !== 0 && n === 2) {
    var r = El(e);
    r !== 0 && (t = r, n = Jl(e, r));
  }
  if (n === 1) throw n = hi, xn(e, 0), Ft(e, t), Ie(e, he()), n;
  if (n === 6) throw Error(I(345));
  return e.finishedWork = e.current.alternate, e.finishedLanes = t, hn(e, Pe, St), Ie(e, he()), null;
}
function Ya(e, t) {
  var n = G;
  G |= 1;
  try {
    return e(t);
  } finally {
    G = n, G === 0 && (ur = he() + 500, es && rn());
  }
}
function zn(e) {
  Bt !== null && Bt.tag === 0 && !(G & 6) && tr();
  var t = G;
  G |= 1;
  var n = Xe.transition, r = X;
  try {
    if (Xe.transition = null, X = 1, e) return e();
  } finally {
    X = r, Xe.transition = n, G = t, !(G & 6) && rn();
  }
}
function qa() {
  We = Qn.current, re(Qn);
}
function xn(e, t) {
  e.finishedWork = null, e.finishedLanes = 0;
  var n = e.timeoutHandle;
  if (n !== -1 && (e.timeoutHandle = -1, Lg(n)), me !== null) for (n = me.return; n !== null; ) {
    var r = n;
    switch (Ma(r), r.tag) {
      case 1:
        r = r.type.childContextTypes, r != null && zo();
        break;
      case 3:
        ar(), re(_e), re(ze), Da();
        break;
      case 5:
        Ia(r);
        break;
      case 4:
        ar();
        break;
      case 13:
        re(ae);
        break;
      case 19:
        re(ae);
        break;
      case 10:
        Pa(r.type._context);
        break;
      case 22:
      case 23:
        qa();
    }
    n = n.return;
  }
  if (be = e, me = e = Gt(e.current, null), we = We = t, ve = 0, hi = null, Ka = is = En = 0, Pe = Qr = null, yn !== null) {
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
function Pp(e, t) {
  do {
    var n = me;
    try {
      if ($a(), ao.current = _o, Ro) {
        for (var r = ce.memoizedState; r !== null; ) {
          var i = r.queue;
          i !== null && (i.pending = null), r = r.next;
        }
        Ro = !1;
      }
      if (Cn = 0, ye = ge = ce = null, Vr = !1, di = 0, Va.current = null, n === null || n.return === null) {
        ve = 1, hi = t, me = null;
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
          var v = fu(s);
          if (v !== null) {
            v.flags &= -257, pu(v, s, l, o, t), v.mode & 1 && du(o, c, t), t = v, a = c;
            var C = t.updateQueue;
            if (C === null) {
              var k = /* @__PURE__ */ new Set();
              k.add(a), t.updateQueue = k;
            } else C.add(a);
            break e;
          } else {
            if (!(t & 1)) {
              du(o, c, t), Ga();
              break e;
            }
            a = Error(I(426));
          }
        } else if (se && l.mode & 1) {
          var N = fu(s);
          if (N !== null) {
            !(N.flags & 65536) && (N.flags |= 256), pu(N, s, l, o, t), La(cr(a, l));
            break e;
          }
        }
        o = a = cr(a, l), ve !== 4 && (ve = 2), Qr === null ? Qr = [o] : Qr.push(o), o = s;
        do {
          switch (o.tag) {
            case 3:
              o.flags |= 65536, t &= -t, o.lanes |= t;
              var d = gp(o, a, t);
              ou(o, d);
              break e;
            case 1:
              l = a;
              var h = o.type, y = o.stateNode;
              if (!(o.flags & 128) && (typeof h.getDerivedStateFromError == "function" || y !== null && typeof y.componentDidCatch == "function" && (Yt === null || !Yt.has(y)))) {
                o.flags |= 65536, t &= -t, o.lanes |= t;
                var E = vp(o, l, t);
                ou(o, E);
                break e;
              }
          }
          o = o.return;
        } while (o !== null);
      }
      Ap(n);
    } catch (w) {
      t = w, me === n && n !== null && (me = n = n.return);
      continue;
    }
    break;
  } while (!0);
}
function Rp() {
  var e = Ao.current;
  return Ao.current = _o, e === null ? _o : e;
}
function Ga() {
  (ve === 0 || ve === 3 || ve === 2) && (ve = 4), be === null || !(En & 268435455) && !(is & 268435455) || Ft(be, we);
}
function Oo(e, t) {
  var n = G;
  G |= 2;
  var r = Rp();
  (be !== e || we !== t) && (St = null, xn(e, t));
  do
    try {
      tv();
      break;
    } catch (i) {
      Pp(e, i);
    }
  while (!0);
  if ($a(), G = n, Ao.current = r, me !== null) throw Error(I(261));
  return be = null, we = 0, ve;
}
function tv() {
  for (; me !== null; ) _p(me);
}
function nv() {
  for (; me !== null && !jm(); ) _p(me);
}
function _p(e) {
  var t = Dp(e.alternate, e, We);
  e.memoizedProps = e.pendingProps, t === null ? Ap(e) : me = t, Va.current = null;
}
function Ap(e) {
  var t = e;
  do {
    var n = t.alternate;
    if (e = t.return, t.flags & 32768) {
      if (n = qg(n, t), n !== null) {
        n.flags &= 32767, me = n;
        return;
      }
      if (e !== null) e.flags |= 32768, e.subtreeFlags = 0, e.deletions = null;
      else {
        ve = 6, me = null;
        return;
      }
    } else if (n = Yg(n, t, We), n !== null) {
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
function hn(e, t, n) {
  var r = X, i = Xe.transition;
  try {
    Xe.transition = null, X = 1, rv(e, t, n, r);
  } finally {
    Xe.transition = i, X = r;
  }
  return null;
}
function rv(e, t, n, r) {
  do
    tr();
  while (Bt !== null);
  if (G & 6) throw Error(I(327));
  n = e.finishedWork;
  var i = e.finishedLanes;
  if (n === null) return null;
  if (e.finishedWork = null, e.finishedLanes = 0, n === e.current) throw Error(I(177));
  e.callbackNode = null, e.callbackPriority = 0;
  var o = n.lanes | n.childLanes;
  if (Im(e, o), e === be && (me = be = null, we = 0), !(n.subtreeFlags & 2064) && !(n.flags & 2064) || Ui || (Ui = !0, Op(xo, function() {
    return tr(), null;
  })), o = (n.flags & 15990) !== 0, n.subtreeFlags & 15990 || o) {
    o = Xe.transition, Xe.transition = null;
    var s = X;
    X = 1;
    var l = G;
    G |= 4, Va.current = null, Zg(e, n), Lp(n, e), Sg(Tl), ko = !!Ll, Tl = Ll = null, e.current = n, Xg(n), Nm(), G = l, X = s, Xe.transition = o;
  } else e.current = n;
  if (Ui && (Ui = !1, Bt = e, Do = i), o = e.pendingLanes, o === 0 && (Yt = null), Tm(n.stateNode), Ie(e, he()), t !== null) for (r = e.onRecoverableError, n = 0; n < t.length; n++) i = t[n], r(i.value, { componentStack: i.stack, digest: i.digest });
  if (Io) throw Io = !1, e = Zl, Zl = null, e;
  return Do & 1 && e.tag !== 0 && tr(), o = e.pendingLanes, o & 1 ? e === Xl ? Yr++ : (Yr = 0, Xl = e) : Yr = 0, rn(), null;
}
function tr() {
  if (Bt !== null) {
    var e = gf(Do), t = Xe.transition, n = X;
    try {
      if (Xe.transition = null, X = 16 > e ? 16 : e, Bt === null) var r = !1;
      else {
        if (e = Bt, Bt = null, Do = 0, G & 6) throw Error(I(331));
        var i = G;
        for (G |= 4, V = e.current; V !== null; ) {
          var o = V, s = o.child;
          if (V.flags & 16) {
            var l = o.deletions;
            if (l !== null) {
              for (var a = 0; a < l.length; a++) {
                var c = l[a];
                for (V = c; V !== null; ) {
                  var f = V;
                  switch (f.tag) {
                    case 0:
                    case 11:
                    case 15:
                      Kr(8, f, o);
                  }
                  var p = f.child;
                  if (p !== null) p.return = f, V = p;
                  else for (; V !== null; ) {
                    f = V;
                    var m = f.sibling, v = f.return;
                    if (jp(f), f === c) {
                      V = null;
                      break;
                    }
                    if (m !== null) {
                      m.return = v, V = m;
                      break;
                    }
                    V = v;
                  }
                }
              }
              var C = o.alternate;
              if (C !== null) {
                var k = C.child;
                if (k !== null) {
                  C.child = null;
                  do {
                    var N = k.sibling;
                    k.sibling = null, k = N;
                  } while (k !== null);
                }
              }
              V = o;
            }
          }
          if (o.subtreeFlags & 2064 && s !== null) s.return = o, V = s;
          else e: for (; V !== null; ) {
            if (o = V, o.flags & 2048) switch (o.tag) {
              case 0:
              case 11:
              case 15:
                Kr(9, o, o.return);
            }
            var d = o.sibling;
            if (d !== null) {
              d.return = o.return, V = d;
              break e;
            }
            V = o.return;
          }
        }
        var h = e.current;
        for (V = h; V !== null; ) {
          s = V;
          var y = s.child;
          if (s.subtreeFlags & 2064 && y !== null) y.return = s, V = y;
          else e: for (s = h; V !== null; ) {
            if (l = V, l.flags & 2048) try {
              switch (l.tag) {
                case 0:
                case 11:
                case 15:
                  rs(9, l);
              }
            } catch (w) {
              de(l, l.return, w);
            }
            if (l === s) {
              V = null;
              break e;
            }
            var E = l.sibling;
            if (E !== null) {
              E.return = l.return, V = E;
              break e;
            }
            V = l.return;
          }
        }
        if (G = i, rn(), gt && typeof gt.onPostCommitFiberRoot == "function") try {
          gt.onPostCommitFiberRoot(qo, e);
        } catch {
        }
        r = !0;
      }
      return r;
    } finally {
      X = n, Xe.transition = t;
    }
  }
  return !1;
}
function zu(e, t, n) {
  t = cr(n, t), t = gp(e, t, 1), e = Qt(e, t, 1), t = Me(), e !== null && (bi(e, 1, t), Ie(e, t));
}
function de(e, t, n) {
  if (e.tag === 3) zu(e, e, n);
  else for (; t !== null; ) {
    if (t.tag === 3) {
      zu(t, e, n);
      break;
    } else if (t.tag === 1) {
      var r = t.stateNode;
      if (typeof t.type.getDerivedStateFromError == "function" || typeof r.componentDidCatch == "function" && (Yt === null || !Yt.has(r))) {
        e = cr(n, e), e = vp(t, e, 1), t = Qt(t, e, 1), e = Me(), t !== null && (bi(t, 1, e), Ie(t, e));
        break;
      }
    }
    t = t.return;
  }
}
function iv(e, t, n) {
  var r = e.pingCache;
  r !== null && r.delete(t), t = Me(), e.pingedLanes |= e.suspendedLanes & n, be === e && (we & n) === n && (ve === 4 || ve === 3 && (we & 130023424) === we && 500 > he() - Qa ? xn(e, 0) : Ka |= n), Ie(e, t);
}
function Ip(e, t) {
  t === 0 && (e.mode & 1 ? (t = Ri, Ri <<= 1, !(Ri & 130023424) && (Ri = 4194304)) : t = 1);
  var n = Me();
  e = Lt(e, t), e !== null && (bi(e, t, n), Ie(e, n));
}
function ov(e) {
  var t = e.memoizedState, n = 0;
  t !== null && (n = t.retryLane), Ip(e, n);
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
      throw Error(I(314));
  }
  r !== null && r.delete(t), Ip(e, n);
}
var Dp;
Dp = function(e, t, n) {
  if (e !== null) if (e.memoizedProps !== t.pendingProps || _e.current) Re = !0;
  else {
    if (!(e.lanes & n) && !(t.flags & 128)) return Re = !1, Qg(e, t, n);
    Re = !!(e.flags & 131072);
  }
  else Re = !1, se && t.flags & 1048576 && Bf(t, Mo, t.index);
  switch (t.lanes = 0, t.tag) {
    case 2:
      var r = t.type;
      uo(e, t), e = t.pendingProps;
      var i = or(t, ze.current);
      er(t, n), i = Fa(null, t, r, e, i, n);
      var o = Wa();
      return t.flags |= 1, typeof i == "object" && i !== null && typeof i.render == "function" && i.$$typeof === void 0 ? (t.tag = 1, t.memoizedState = null, t.updateQueue = null, Ae(r) ? (o = !0, jo(t)) : o = !1, t.memoizedState = i.state !== null && i.state !== void 0 ? i.state : null, _a(t), i.updater = ns, t.stateNode = i, i._reactInternals = t, Fl(t, r, e, n), t = Hl(null, t, r, !0, o, n)) : (t.tag = 0, se && o && Na(t), Ne(null, t, i, n), t = t.child), t;
    case 16:
      r = t.elementType;
      e: {
        switch (uo(e, t), e = t.pendingProps, i = r._init, r = i(r._payload), t.type = r, i = t.tag = av(r), e = rt(r, e), i) {
          case 0:
            t = Bl(null, t, r, e, n);
            break e;
          case 1:
            t = gu(null, t, r, e, n);
            break e;
          case 11:
            t = hu(null, t, r, e, n);
            break e;
          case 14:
            t = mu(null, t, r, rt(r.type, e), n);
            break e;
        }
        throw Error(I(
          306,
          r,
          ""
        ));
      }
      return t;
    case 0:
      return r = t.type, i = t.pendingProps, i = t.elementType === r ? i : rt(r, i), Bl(e, t, r, i, n);
    case 1:
      return r = t.type, i = t.pendingProps, i = t.elementType === r ? i : rt(r, i), gu(e, t, r, i, n);
    case 3:
      e: {
        if (wp(t), e === null) throw Error(I(387));
        r = t.pendingProps, o = t.memoizedState, i = o.element, Yf(e, t), $o(t, r, null, n);
        var s = t.memoizedState;
        if (r = s.element, o.isDehydrated) if (o = { element: r, isDehydrated: !1, cache: s.cache, pendingSuspenseBoundaries: s.pendingSuspenseBoundaries, transitions: s.transitions }, t.updateQueue.baseState = o, t.memoizedState = o, t.flags & 256) {
          i = cr(Error(I(423)), t), t = vu(e, t, r, n, i);
          break e;
        } else if (r !== i) {
          i = cr(Error(I(424)), t), t = vu(e, t, r, n, i);
          break e;
        } else for (He = Kt(t.stateNode.containerInfo.firstChild), Ue = t, se = !0, ot = null, n = Kf(t, null, r, n), t.child = n; n; ) n.flags = n.flags & -3 | 4096, n = n.sibling;
        else {
          if (sr(), r === i) {
            t = Tt(e, t, n);
            break e;
          }
          Ne(e, t, r, n);
        }
        t = t.child;
      }
      return t;
    case 5:
      return qf(t), e === null && Il(t), r = t.type, i = t.pendingProps, o = e !== null ? e.memoizedProps : null, s = i.children, $l(r, i) ? s = null : o !== null && $l(r, o) && (t.flags |= 32), xp(e, t), Ne(e, t, s, n), t.child;
    case 6:
      return e === null && Il(t), null;
    case 13:
      return kp(e, t, n);
    case 4:
      return Aa(t, t.stateNode.containerInfo), r = t.pendingProps, e === null ? t.child = lr(t, null, r, n) : Ne(e, t, r, n), t.child;
    case 11:
      return r = t.type, i = t.pendingProps, i = t.elementType === r ? i : rt(r, i), hu(e, t, r, i, n);
    case 7:
      return Ne(e, t, t.pendingProps, n), t.child;
    case 8:
      return Ne(e, t, t.pendingProps.children, n), t.child;
    case 12:
      return Ne(e, t, t.pendingProps.children, n), t.child;
    case 10:
      e: {
        if (r = t.type._context, i = t.pendingProps, o = t.memoizedProps, s = i.value, te(Lo, r._currentValue), r._currentValue = s, o !== null) if (at(o.value, s)) {
          if (o.children === i.children && !_e.current) {
            t = Tt(e, t, n);
            break e;
          }
        } else for (o = t.child, o !== null && (o.return = t); o !== null; ) {
          var l = o.dependencies;
          if (l !== null) {
            s = o.child;
            for (var a = l.firstContext; a !== null; ) {
              if (a.context === r) {
                if (o.tag === 1) {
                  a = jt(-1, n & -n), a.tag = 2;
                  var c = o.updateQueue;
                  if (c !== null) {
                    c = c.shared;
                    var f = c.pending;
                    f === null ? a.next = a : (a.next = f.next, f.next = a), c.pending = a;
                  }
                }
                o.lanes |= n, a = o.alternate, a !== null && (a.lanes |= n), Dl(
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
            if (s = o.return, s === null) throw Error(I(341));
            s.lanes |= n, l = s.alternate, l !== null && (l.lanes |= n), Dl(s, n, t), s = o.sibling;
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
      return i = t.type, r = t.pendingProps.children, er(t, n), i = Je(i), r = r(i), t.flags |= 1, Ne(e, t, r, n), t.child;
    case 14:
      return r = t.type, i = rt(r, t.pendingProps), i = rt(r.type, i), mu(e, t, r, i, n);
    case 15:
      return yp(e, t, t.type, t.pendingProps, n);
    case 17:
      return r = t.type, i = t.pendingProps, i = t.elementType === r ? i : rt(r, i), uo(e, t), t.tag = 1, Ae(r) ? (e = !0, jo(t)) : e = !1, er(t, n), mp(t, r, i), Fl(t, r, i, n), Hl(null, t, r, !0, e, n);
    case 19:
      return Sp(e, t, n);
    case 22:
      return bp(e, t, n);
  }
  throw Error(I(156, t.tag));
};
function Op(e, t) {
  return ff(e, t);
}
function lv(e, t, n, r) {
  this.tag = e, this.key = n, this.sibling = this.child = this.return = this.stateNode = this.type = this.elementType = null, this.index = 0, this.ref = null, this.pendingProps = t, this.dependencies = this.memoizedState = this.updateQueue = this.memoizedProps = null, this.mode = r, this.subtreeFlags = this.flags = 0, this.deletions = null, this.childLanes = this.lanes = 0, this.alternate = null;
}
function Ze(e, t, n, r) {
  return new lv(e, t, n, r);
}
function Za(e) {
  return e = e.prototype, !(!e || !e.isReactComponent);
}
function av(e) {
  if (typeof e == "function") return Za(e) ? 1 : 0;
  if (e != null) {
    if (e = e.$$typeof, e === ga) return 11;
    if (e === va) return 14;
  }
  return 2;
}
function Gt(e, t) {
  var n = e.alternate;
  return n === null ? (n = Ze(e.tag, t, e.key, e.mode), n.elementType = e.elementType, n.type = e.type, n.stateNode = e.stateNode, n.alternate = e, e.alternate = n) : (n.pendingProps = t, n.type = e.type, n.flags = 0, n.subtreeFlags = 0, n.deletions = null), n.flags = e.flags & 14680064, n.childLanes = e.childLanes, n.lanes = e.lanes, n.child = e.child, n.memoizedProps = e.memoizedProps, n.memoizedState = e.memoizedState, n.updateQueue = e.updateQueue, t = e.dependencies, n.dependencies = t === null ? null : { lanes: t.lanes, firstContext: t.firstContext }, n.sibling = e.sibling, n.index = e.index, n.ref = e.ref, n;
}
function ho(e, t, n, r, i, o) {
  var s = 2;
  if (r = e, typeof e == "function") Za(e) && (s = 1);
  else if (typeof e == "string") s = 5;
  else e: switch (e) {
    case In:
      return wn(n.children, i, o, t);
    case ma:
      s = 8, i |= 8;
      break;
    case ul:
      return e = Ze(12, n, t, i | 2), e.elementType = ul, e.lanes = o, e;
    case dl:
      return e = Ze(13, n, t, i), e.elementType = dl, e.lanes = o, e;
    case fl:
      return e = Ze(19, n, t, i), e.elementType = fl, e.lanes = o, e;
    case Yd:
      return os(n, i, o, t);
    default:
      if (typeof e == "object" && e !== null) switch (e.$$typeof) {
        case Kd:
          s = 10;
          break e;
        case Qd:
          s = 9;
          break e;
        case ga:
          s = 11;
          break e;
        case va:
          s = 14;
          break e;
        case It:
          s = 16, r = null;
          break e;
      }
      throw Error(I(130, e == null ? e : typeof e, ""));
  }
  return t = Ze(s, n, t, i), t.elementType = e, t.type = r, t.lanes = o, t;
}
function wn(e, t, n, r) {
  return e = Ze(7, e, r, t), e.lanes = n, e;
}
function os(e, t, n, r) {
  return e = Ze(22, e, r, t), e.elementType = Yd, e.lanes = n, e.stateNode = { isHidden: !1 }, e;
}
function Us(e, t, n) {
  return e = Ze(6, e, null, t), e.lanes = n, e;
}
function Vs(e, t, n) {
  return t = Ze(4, e.children !== null ? e.children : [], e.key, t), t.lanes = n, t.stateNode = { containerInfo: e.containerInfo, pendingChildren: null, implementation: e.implementation }, t;
}
function cv(e, t, n, r, i) {
  this.tag = t, this.containerInfo = e, this.finishedWork = this.pingCache = this.current = this.pendingChildren = null, this.timeoutHandle = -1, this.callbackNode = this.pendingContext = this.context = null, this.callbackPriority = 0, this.eventTimes = Es(0), this.expirationTimes = Es(-1), this.entangledLanes = this.finishedLanes = this.mutableReadLanes = this.expiredLanes = this.pingedLanes = this.suspendedLanes = this.pendingLanes = 0, this.entanglements = Es(0), this.identifierPrefix = r, this.onRecoverableError = i, this.mutableSourceEagerHydrationData = null;
}
function Xa(e, t, n, r, i, o, s, l, a) {
  return e = new cv(e, t, n, l, a), t === 1 ? (t = 1, o === !0 && (t |= 8)) : t = 0, o = Ze(3, null, null, t), e.current = o, o.stateNode = e, o.memoizedState = { element: r, isDehydrated: n, cache: null, transitions: null, pendingSuspenseBoundaries: null }, _a(o), e;
}
function uv(e, t, n) {
  var r = 3 < arguments.length && arguments[3] !== void 0 ? arguments[3] : null;
  return { $$typeof: An, key: r == null ? null : "" + r, children: e, containerInfo: t, implementation: n };
}
function Fp(e) {
  if (!e) return Jt;
  e = e._reactInternals;
  e: {
    if (Ln(e) !== e || e.tag !== 1) throw Error(I(170));
    var t = e;
    do {
      switch (t.tag) {
        case 3:
          t = t.stateNode.context;
          break e;
        case 1:
          if (Ae(t.type)) {
            t = t.stateNode.__reactInternalMemoizedMergedChildContext;
            break e;
          }
      }
      t = t.return;
    } while (t !== null);
    throw Error(I(171));
  }
  if (e.tag === 1) {
    var n = e.type;
    if (Ae(n)) return Ff(e, n, t);
  }
  return t;
}
function Wp(e, t, n, r, i, o, s, l, a) {
  return e = Xa(n, r, !0, e, i, o, s, l, a), e.context = Fp(null), n = e.current, r = Me(), i = qt(n), o = jt(r, i), o.callback = t ?? null, Qt(n, o, i), e.current.lanes = i, bi(e, i, r), Ie(e, r), e;
}
function ss(e, t, n, r) {
  var i = t.current, o = Me(), s = qt(i);
  return n = Fp(n), t.context === null ? t.context = n : t.pendingContext = n, t = jt(o, s), t.payload = { element: e }, r = r === void 0 ? null : r, r !== null && (t.callback = r), e = Qt(i, t, s), e !== null && (lt(e, i, s, o), lo(e, i, s)), s;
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
function ju(e, t) {
  if (e = e.memoizedState, e !== null && e.dehydrated !== null) {
    var n = e.retryLane;
    e.retryLane = n !== 0 && n < t ? n : t;
  }
}
function Ja(e, t) {
  ju(e, t), (e = e.alternate) && ju(e, t);
}
function dv() {
  return null;
}
var Bp = typeof reportError == "function" ? reportError : function(e) {
  console.error(e);
};
function ec(e) {
  this._internalRoot = e;
}
ls.prototype.render = ec.prototype.render = function(e) {
  var t = this._internalRoot;
  if (t === null) throw Error(I(409));
  ss(e, t, null, null);
};
ls.prototype.unmount = ec.prototype.unmount = function() {
  var e = this._internalRoot;
  if (e !== null) {
    this._internalRoot = null;
    var t = e.containerInfo;
    zn(function() {
      ss(null, e, null, null);
    }), t[Mt] = null;
  }
};
function ls(e) {
  this._internalRoot = e;
}
ls.prototype.unstable_scheduleHydration = function(e) {
  if (e) {
    var t = bf();
    e = { blockedOn: null, target: e, priority: t };
    for (var n = 0; n < Ot.length && t !== 0 && t < Ot[n].priority; n++) ;
    Ot.splice(n, 0, e), n === 0 && wf(e);
  }
};
function tc(e) {
  return !(!e || e.nodeType !== 1 && e.nodeType !== 9 && e.nodeType !== 11);
}
function as(e) {
  return !(!e || e.nodeType !== 1 && e.nodeType !== 9 && e.nodeType !== 11 && (e.nodeType !== 8 || e.nodeValue !== " react-mount-point-unstable "));
}
function Nu() {
}
function fv(e, t, n, r, i) {
  if (i) {
    if (typeof r == "function") {
      var o = r;
      r = function() {
        var c = Fo(s);
        o.call(c);
      };
    }
    var s = Wp(t, r, e, 0, null, !1, !1, "", Nu);
    return e._reactRootContainer = s, e[Mt] = s.current, si(e.nodeType === 8 ? e.parentNode : e), zn(), s;
  }
  for (; i = e.lastChild; ) e.removeChild(i);
  if (typeof r == "function") {
    var l = r;
    r = function() {
      var c = Fo(a);
      l.call(c);
    };
  }
  var a = Xa(e, 0, !1, null, null, !1, !1, "", Nu);
  return e._reactRootContainer = a, e[Mt] = a.current, si(e.nodeType === 8 ? e.parentNode : e), zn(function() {
    ss(t, a, n, r);
  }), a;
}
function cs(e, t, n, r, i) {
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
    ss(t, s, e, i);
  } else s = fv(n, t, e, i, r);
  return Fo(s);
}
vf = function(e) {
  switch (e.tag) {
    case 3:
      var t = e.stateNode;
      if (t.current.memoizedState.isDehydrated) {
        var n = Ar(t.pendingLanes);
        n !== 0 && (xa(t, n | 1), Ie(t, he()), !(G & 6) && (ur = he() + 500, rn()));
      }
      break;
    case 13:
      zn(function() {
        var r = Lt(e, 1);
        if (r !== null) {
          var i = Me();
          lt(r, e, 1, i);
        }
      }), Ja(e, 1);
  }
};
wa = function(e) {
  if (e.tag === 13) {
    var t = Lt(e, 134217728);
    if (t !== null) {
      var n = Me();
      lt(t, e, 134217728, n);
    }
    Ja(e, 134217728);
  }
};
yf = function(e) {
  if (e.tag === 13) {
    var t = qt(e), n = Lt(e, t);
    if (n !== null) {
      var r = Me();
      lt(n, e, t, r);
    }
    Ja(e, t);
  }
};
bf = function() {
  return X;
};
xf = function(e, t) {
  var n = X;
  try {
    return X = e, t();
  } finally {
    X = n;
  }
};
kl = function(e, t, n) {
  switch (t) {
    case "input":
      if (ml(e, n), t = n.name, n.type === "radio" && t != null) {
        for (n = e; n.parentNode; ) n = n.parentNode;
        for (n = n.querySelectorAll("input[name=" + JSON.stringify("" + t) + '][type="radio"]'), t = 0; t < n.length; t++) {
          var r = n[t];
          if (r !== e && r.form === e.form) {
            var i = Jo(r);
            if (!i) throw Error(I(90));
            Gd(r), ml(r, i);
          }
        }
      }
      break;
    case "textarea":
      Xd(e, n);
      break;
    case "select":
      t = n.value, t != null && Gn(e, !!n.multiple, t, !1);
  }
};
sf = Ya;
lf = zn;
var pv = { usingClientEntryPoint: !1, Events: [wi, Wn, Jo, rf, of, Ya] }, zr = { findFiberByHostInstance: vn, bundleType: 0, version: "18.3.1", rendererPackageName: "react-dom" }, hv = { bundleType: zr.bundleType, version: zr.version, rendererPackageName: zr.rendererPackageName, rendererConfig: zr.rendererConfig, overrideHookState: null, overrideHookStateDeletePath: null, overrideHookStateRenamePath: null, overrideProps: null, overridePropsDeletePath: null, overridePropsRenamePath: null, setErrorHandler: null, setSuspenseHandler: null, scheduleUpdate: null, currentDispatcherRef: $t.ReactCurrentDispatcher, findHostInstanceByFiber: function(e) {
  return e = uf(e), e === null ? null : e.stateNode;
}, findFiberByHostInstance: zr.findFiberByHostInstance || dv, findHostInstancesForRefresh: null, scheduleRefresh: null, scheduleRoot: null, setRefreshHandler: null, getCurrentFiber: null, reconcilerVersion: "18.3.1-next-f1338f8080-20240426" };
if (typeof __REACT_DEVTOOLS_GLOBAL_HOOK__ < "u") {
  var Vi = __REACT_DEVTOOLS_GLOBAL_HOOK__;
  if (!Vi.isDisabled && Vi.supportsFiber) try {
    qo = Vi.inject(hv), gt = Vi;
  } catch {
  }
}
Ke.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED = pv;
Ke.createPortal = function(e, t) {
  var n = 2 < arguments.length && arguments[2] !== void 0 ? arguments[2] : null;
  if (!tc(t)) throw Error(I(200));
  return uv(e, t, null, n);
};
Ke.createRoot = function(e, t) {
  if (!tc(e)) throw Error(I(299));
  var n = !1, r = "", i = Bp;
  return t != null && (t.unstable_strictMode === !0 && (n = !0), t.identifierPrefix !== void 0 && (r = t.identifierPrefix), t.onRecoverableError !== void 0 && (i = t.onRecoverableError)), t = Xa(e, 1, !1, null, null, n, !1, r, i), e[Mt] = t.current, si(e.nodeType === 8 ? e.parentNode : e), new ec(t);
};
Ke.findDOMNode = function(e) {
  if (e == null) return null;
  if (e.nodeType === 1) return e;
  var t = e._reactInternals;
  if (t === void 0)
    throw typeof e.render == "function" ? Error(I(188)) : (e = Object.keys(e).join(","), Error(I(268, e)));
  return e = uf(t), e = e === null ? null : e.stateNode, e;
};
Ke.flushSync = function(e) {
  return zn(e);
};
Ke.hydrate = function(e, t, n) {
  if (!as(t)) throw Error(I(200));
  return cs(null, e, t, !0, n);
};
Ke.hydrateRoot = function(e, t, n) {
  if (!tc(e)) throw Error(I(405));
  var r = n != null && n.hydratedSources || null, i = !1, o = "", s = Bp;
  if (n != null && (n.unstable_strictMode === !0 && (i = !0), n.identifierPrefix !== void 0 && (o = n.identifierPrefix), n.onRecoverableError !== void 0 && (s = n.onRecoverableError)), t = Wp(t, null, e, 1, n ?? null, i, !1, o, s), e[Mt] = t.current, si(e), r) for (e = 0; e < r.length; e++) n = r[e], i = n._getVersion, i = i(n._source), t.mutableSourceEagerHydrationData == null ? t.mutableSourceEagerHydrationData = [n, i] : t.mutableSourceEagerHydrationData.push(
    n,
    i
  );
  return new ls(t);
};
Ke.render = function(e, t, n) {
  if (!as(t)) throw Error(I(200));
  return cs(null, e, t, !1, n);
};
Ke.unmountComponentAtNode = function(e) {
  if (!as(e)) throw Error(I(40));
  return e._reactRootContainer ? (zn(function() {
    cs(null, null, e, !1, function() {
      e._reactRootContainer = null, e[Mt] = null;
    });
  }), !0) : !1;
};
Ke.unstable_batchedUpdates = Ya;
Ke.unstable_renderSubtreeIntoContainer = function(e, t, n, r) {
  if (!as(n)) throw Error(I(200));
  if (e == null || e._reactInternals === void 0) throw Error(I(38));
  return cs(e, t, n, !1, r);
};
Ke.version = "18.3.1-next-f1338f8080-20240426";
function Hp() {
  if (!(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__ > "u" || typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE != "function"))
    try {
      __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE(Hp);
    } catch (e) {
      console.error(e);
    }
}
Hp(), Bd.exports = Ke;
var Up = Bd.exports, Vp, Mu = Up;
Vp = Mu.createRoot, Mu.hydrateRoot;
const Lu = /(^|\n)((?:public\s+|private\s+|isolated\s+|transactional\s+|remote\s+|resource\s+)*)function\s+([A-Za-z_][\w]*)\s*\(([^)]*)\)\s*(returns\s+[^=\{]+?)?\s*\{/g, Tu = /(^|\n)((?:public\s+|private\s+|isolated\s+|transactional\s+|remote\s+|resource\s+)*)function\s+([A-Za-z_][\w]*)\s*\(([^)]*)\)\s*(returns\s+[^=;]+?)?\s*=\s*@runtime:bindFunction\s*\{\s*name\s*:\s*"([^"]+)"\s*\}\s*external\s*;/g;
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
  Lu.lastIndex = 0;
  let i;
  for (; (i = Lu.exec(t)) !== null; ) {
    const o = i.index + i[1].length;
    if (n.some((C) => C.span.start === o)) continue;
    const s = (i[2] ?? "").trim(), l = i[3], a = (i[4] ?? "").trim(), c = (i[5] ?? "").trim(), f = i.index + i[0].length - 1, p = mv(t, f);
    if (p < 0) continue;
    const m = t.slice(f + 1, p).trim(), v = [
      "function",
      l + "(" + a + ")",
      c || ""
    ].filter(Boolean).join(" ");
    n.push({
      name: l,
      signature: v,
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
function mi(e) {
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
}, bv = (e) => {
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
}, xv = (e) => ({
  whiteSpace: "pre-wrap",
  wordBreak: "break-word",
  color: e === "comment" ? "var(--bviz-ink-muted)" : "var(--bviz-ink)",
  fontStyle: e === "comment" ? "italic" : "normal"
});
function wv({ body: e, compact: t }) {
  const n = S.useMemo(() => mi(e), [e]);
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
        const o = bv(r.kind);
        return /* @__PURE__ */ u.jsxs("li", { style: vv, children: [
          /* @__PURE__ */ u.jsx("span", { style: yv, children: String(i + 1).padStart(2, "0") }),
          /* @__PURE__ */ u.jsxs("span", { children: [
            /* @__PURE__ */ u.jsx("span", { style: o, children: kv(r.kind) }),
            " ",
            /* @__PURE__ */ u.jsx("span", { style: xv(r.kind), children: r.text })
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
const yt = {
  display: "flex",
  alignItems: "center",
  gap: 6,
  flexWrap: "wrap"
}, en = {
  fontFamily: "var(--bviz-mono)",
  fontWeight: 600,
  color: "var(--bviz-accent)",
  fontSize: 12,
  padding: "2px 6px",
  background: "var(--bviz-accent-bg)",
  borderRadius: 4
}, jn = {
  fontFamily: "var(--bviz-mono)",
  color: "var(--bviz-ink-muted)",
  fontSize: 12
}, Nn = (e) => ({
  fontFamily: "var(--bviz-mono)",
  fontSize: 12,
  padding: "4px 8px",
  border: "1px solid var(--bviz-border)",
  borderRadius: 6,
  background: "var(--bviz-surface)",
  color: "var(--bviz-ink)",
  minWidth: 80,
  ...e
}), ta = {
  fontSize: 10,
  textTransform: "uppercase",
  letterSpacing: 0.5,
  color: "var(--bviz-ink-muted)",
  fontFamily: "var(--bviz-mono)",
  marginRight: 4
}, Wo = {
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
}, $u = {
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
function Bo(e) {
  e && (e.style.height = "auto", e.style.height = e.scrollHeight + "px");
}
function gr(e) {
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
function nc(e, t) {
  const n = e.trim(), r = n.match(t);
  if (!r) return null;
  const i = n.slice(r[0].length), o = i.indexOf("{");
  if (o < 0)
    return { header: i.trim(), body: "", tail: "" };
  const s = i.slice(0, o).trim();
  let l = 1, a = null, c = !1, f = -1;
  for (let v = o + 1; v < i.length; v++) {
    const C = i[v];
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
      f = v;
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
function nr(e, t, n, r) {
  const i = e === "foreach" ? `foreach ${t}` : `${e} (${t})`, o = n.trim().length === 0 ? "" : `
` + zv(n) + `
`, s = r.trim() ? " " + r.trim() : "";
  return `${i} {${o}}${s}`;
}
function dr({ text: e, onChange: t }) {
  const n = S.useRef(null);
  return S.useEffect(() => {
    Bo(n.current);
  }, [e]), /* @__PURE__ */ u.jsx(
    "textarea",
    {
      ref: n,
      style: Sv,
      value: e,
      onChange: (r) => {
        t(r.target.value), Bo(r.currentTarget);
      },
      placeholder: "// new statement",
      spellCheck: !1,
      rows: 1
    }
  );
}
function on({
  value: e,
  onChange: t,
  placeholder: n,
  expectedType: r,
  multiline: i,
  ariaLabel: o
}) {
  const s = S.useRef(null);
  return S.useEffect(() => {
    i && Bo(s.current);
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
            style: { ...Nn({ flex: 1 }), resize: "vertical", minHeight: 32 },
            value: e,
            onChange: (l) => {
              t(l.target.value), Bo(l.currentTarget);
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
            style: Nn({ flex: 1 }),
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
  const n = S.useMemo(() => {
    const i = Cv(gr(e));
    if (!i) return null;
    const { type: o, name: s } = Yp(i.lhs);
    return { type: o, name: s, expr: i.rhs };
  }, [e]);
  if (!n) return /* @__PURE__ */ u.jsx(dr, { text: e, onChange: t });
  const r = (i) => {
    const o = i.type ? `${i.type} ${i.name}` : i.name;
    t(`${o} = ${i.expr}`);
  };
  return /* @__PURE__ */ u.jsxs("div", { style: yt, children: [
    /* @__PURE__ */ u.jsx("span", { style: ta, children: "type" }),
    /* @__PURE__ */ u.jsx(
      "input",
      {
        type: "text",
        style: Nn({ width: 90 }),
        value: n.type,
        onChange: (i) => r({ ...n, type: i.target.value.trimStart() }),
        placeholder: "(infer)",
        "aria-label": "declared type",
        spellCheck: !1
      }
    ),
    /* @__PURE__ */ u.jsx("span", { style: ta, children: "name" }),
    /* @__PURE__ */ u.jsx(
      "input",
      {
        type: "text",
        style: Nn({ width: 110 }),
        value: n.name,
        onChange: (i) => r({ ...n, name: i.target.value }),
        placeholder: "name",
        "aria-label": "variable name",
        spellCheck: !1
      }
    ),
    /* @__PURE__ */ u.jsx("span", { style: jn, children: "=" }),
    /* @__PURE__ */ u.jsx(
      on,
      {
        value: n.expr,
        onChange: (i) => r({ ...n, expr: i }),
        placeholder: "expression"
      }
    )
  ] });
}
function Nv({ text: e, onChange: t }) {
  const n = S.useMemo(() => gr(e).trim().replace(/^return\b\s*/, ""), [e]);
  return /* @__PURE__ */ u.jsxs("div", { style: yt, children: [
    /* @__PURE__ */ u.jsx("span", { style: en, children: "return" }),
    /* @__PURE__ */ u.jsx(
      on,
      {
        value: n,
        onChange: (r) => t(r ? `return ${r}` : "return"),
        placeholder: "(no value)"
      }
    )
  ] });
}
function Mv({ text: e, onChange: t }) {
  const n = S.useMemo(() => gr(e).trim(), [e]);
  return /* @__PURE__ */ u.jsxs("div", { style: yt, children: [
    /* @__PURE__ */ u.jsx("span", { style: ta, children: "call" }),
    /* @__PURE__ */ u.jsx(
      on,
      {
        value: n,
        onChange: (r) => t(r),
        placeholder: "callee(args)"
      }
    )
  ] });
}
function Lv({ text: e, onChange: t }) {
  const n = S.useMemo(
    () => gr(e).replace(/^fail\b\s*/, "").trim(),
    [e]
  );
  return /* @__PURE__ */ u.jsxs("div", { style: yt, children: [
    /* @__PURE__ */ u.jsx("span", { style: en, children: "fail" }),
    /* @__PURE__ */ u.jsx(
      on,
      {
        value: n,
        onChange: (r) => t(`fail ${r}`),
        placeholder: "error(...)"
      }
    )
  ] });
}
function Tv({ text: e, onChange: t }) {
  const n = S.useMemo(
    () => gr(e).replace(/^panic\b\s*/, "").trim(),
    [e]
  );
  return /* @__PURE__ */ u.jsxs("div", { style: yt, children: [
    /* @__PURE__ */ u.jsx("span", { style: { ...en, color: "var(--bviz-danger)", background: "#ffebee" }, children: "panic" }),
    /* @__PURE__ */ u.jsx(
      on,
      {
        value: n,
        onChange: (r) => t(`panic ${r}`),
        placeholder: "error(...)"
      }
    )
  ] });
}
function $v({ text: e }) {
  const t = gr(e).trim();
  return /* @__PURE__ */ u.jsxs("div", { style: yt, children: [
    /* @__PURE__ */ u.jsx("span", { style: en, children: t || "—" }),
    /* @__PURE__ */ u.jsx("span", { style: { ...jn, fontStyle: "italic" }, children: "no fields — use ▼/× to remove or reorder" })
  ] });
}
function Pv({ text: e, onChange: t }) {
  const n = S.useMemo(() => e.replace(/^\s*\/\/\s?/, ""), [e]);
  return /* @__PURE__ */ u.jsxs("div", { style: yt, children: [
    /* @__PURE__ */ u.jsx("span", { style: { ...jn, color: "#388e3c" }, children: "//" }),
    /* @__PURE__ */ u.jsx(
      "input",
      {
        type: "text",
        style: Nn({ flex: 1, color: "#2e7d32" }),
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
  const n = S.useMemo(() => nc(e, /^if\b/), [e]);
  if (!n) return /* @__PURE__ */ u.jsx(dr, { text: e, onChange: t });
  const r = qp(n.header);
  return /* @__PURE__ */ u.jsxs("div", { children: [
    /* @__PURE__ */ u.jsxs("div", { style: yt, children: [
      /* @__PURE__ */ u.jsx("span", { style: en, children: "if" }),
      /* @__PURE__ */ u.jsx("span", { style: jn, children: "(" }),
      /* @__PURE__ */ u.jsx(
        on,
        {
          value: r,
          onChange: (i) => t(nr("if", i, n.body, n.tail)),
          placeholder: "condition"
        }
      ),
      /* @__PURE__ */ u.jsx("span", { style: jn, children: ")" })
    ] }),
    /* @__PURE__ */ u.jsx(
      "textarea",
      {
        style: Wo,
        value: n.body,
        onChange: (i) => t(nr("if", r, i.target.value, n.tail)),
        placeholder: "// body",
        spellCheck: !1
      }
    ),
    n.tail && /* @__PURE__ */ u.jsx(
      "textarea",
      {
        style: { ...Wo, marginTop: 4 },
        value: n.tail,
        onChange: (i) => t(nr("if", r, n.body, i.target.value)),
        "aria-label": "else / else-if branches",
        spellCheck: !1
      }
    )
  ] });
}
function _v({ text: e, onChange: t }) {
  const n = S.useMemo(() => nc(e, /^while\b/), [e]);
  if (!n) return /* @__PURE__ */ u.jsx(dr, { text: e, onChange: t });
  const r = qp(n.header);
  return /* @__PURE__ */ u.jsxs("div", { children: [
    /* @__PURE__ */ u.jsxs("div", { style: yt, children: [
      /* @__PURE__ */ u.jsx("span", { style: en, children: "while" }),
      /* @__PURE__ */ u.jsx("span", { style: jn, children: "(" }),
      /* @__PURE__ */ u.jsx(
        on,
        {
          value: r,
          onChange: (i) => t(nr("while", i, n.body, n.tail)),
          placeholder: "condition"
        }
      ),
      /* @__PURE__ */ u.jsx("span", { style: jn, children: ")" })
    ] }),
    /* @__PURE__ */ u.jsx(
      "textarea",
      {
        style: Wo,
        value: n.body,
        onChange: (i) => t(
          nr("while", r, i.target.value, n.tail)
        ),
        placeholder: "// body",
        spellCheck: !1
      }
    )
  ] });
}
function Av({ text: e, onChange: t }) {
  const n = S.useMemo(() => nc(e, /^foreach\b/), [e]);
  if (!n) return /* @__PURE__ */ u.jsx(dr, { text: e, onChange: t });
  const r = n.header, i = r.search(/\bin\b/);
  let o = r, s = "";
  i >= 0 && (o = r.slice(0, i).trim(), s = r.slice(i + 2).trim());
  const { type: l, name: a } = Yp(o), c = (f) => {
    const p = f.type ? `${f.type} ${f.name}` : f.name;
    t(
      nr("foreach", `${p} in ${f.iter}`, f.body, f.tail)
    );
  };
  return /* @__PURE__ */ u.jsxs("div", { children: [
    /* @__PURE__ */ u.jsxs("div", { style: yt, children: [
      /* @__PURE__ */ u.jsx("span", { style: en, children: "foreach" }),
      /* @__PURE__ */ u.jsx(
        "input",
        {
          type: "text",
          style: Nn({ width: 90 }),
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
          style: Nn({ width: 90 }),
          value: a,
          onChange: (f) => c({ type: l, name: f.target.value, iter: s, body: n.body, tail: n.tail }),
          placeholder: "var",
          "aria-label": "iteration variable name",
          spellCheck: !1
        }
      ),
      /* @__PURE__ */ u.jsx("span", { style: en, children: "in" }),
      /* @__PURE__ */ u.jsx(
        on,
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
        style: Wo,
        value: n.body,
        onChange: (f) => c({ type: l, name: a, iter: s, body: f.target.value, tail: n.tail }),
        placeholder: "// body",
        spellCheck: !1
      }
    )
  ] });
}
function ft(e, t) {
  return /* @__PURE__ */ u.jsxs("div", { children: [
    e,
    /* @__PURE__ */ u.jsx("div", { style: { display: "flex", justifyContent: "flex-end" }, children: t })
  ] });
}
function Iv({
  kind: e,
  text: t,
  onChange: n
}) {
  const [r, i] = S.useState(!1);
  if (r)
    return /* @__PURE__ */ u.jsxs("div", { children: [
      /* @__PURE__ */ u.jsx(dr, { text: t, onChange: n }),
      /* @__PURE__ */ u.jsx("button", { type: "button", onClick: () => i(!1), style: $u, children: "⟲ structured" })
    ] });
  const o = /* @__PURE__ */ u.jsx(
    "button",
    {
      type: "button",
      onClick: () => i(!0),
      style: $u,
      title: "Edit as raw text",
      children: "raw"
    }
  );
  switch (e) {
    case "assign":
      return ft(/* @__PURE__ */ u.jsx(jv, { text: t, onChange: n }), o);
    case "return":
      return ft(/* @__PURE__ */ u.jsx(Nv, { text: t, onChange: n }), o);
    case "call":
      return ft(/* @__PURE__ */ u.jsx(Mv, { text: t, onChange: n }), o);
    case "fail":
      return ft(/* @__PURE__ */ u.jsx(Lv, { text: t, onChange: n }), o);
    case "panic":
      return ft(/* @__PURE__ */ u.jsx(Tv, { text: t, onChange: n }), o);
    case "break":
    case "continue":
      return ft(/* @__PURE__ */ u.jsx($v, { text: t, onChange: n }), o);
    case "comment":
      return ft(/* @__PURE__ */ u.jsx(Pv, { text: t, onChange: n }), o);
    case "if":
    case "else-if":
      return ft(/* @__PURE__ */ u.jsx(Rv, { text: t, onChange: n }), o);
    case "while":
      return ft(/* @__PURE__ */ u.jsx(_v, { text: t, onChange: n }), o);
    case "foreach":
      return ft(/* @__PURE__ */ u.jsx(Av, { text: t, onChange: n }), o);
    default:
      return /* @__PURE__ */ u.jsx(dr, { text: t, onChange: n });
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
}, Ki = {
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
          Iv,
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
              style: Ki,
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
              style: Ki,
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
              style: { ...Ki, color: "var(--bviz-danger)" },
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
              style: Ki,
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
let Qi = null, na = null;
function Qv(e) {
  na = e.endsWith("/") ? e : e + "/";
}
function Yv() {
  if (na) return na;
  const e = document.querySelectorAll(
    'script[src*="assets/demos/bundle.js"]'
  );
  return e.length > 0 ? new URL("../nb-engine/", e[e.length - 1].src).href : new URL("assets/nb-engine/", document.baseURI).href;
}
function qv() {
  return Qi || (Qi = (async () => {
    try {
      const e = Yv(), n = await new Function("u", "return import(u)")(e + "nb_engine_wasm.js");
      return await n.default(e + "nb_engine_wasm_bg.wasm"), n;
    } catch (e) {
      return console.warn("[nbEngine] failed to load the engine", e), null;
    }
  })(), Qi);
}
async function Zp() {
  const e = await qv();
  return e ? new e.WasmEngine() : null;
}
function Ho(e) {
  const t = JSON.parse(e);
  return t.error ? { error: t.error } : { result: t.result };
}
const Gv = "demo/app";
class Yi extends Error {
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
      throw new Yi({ code: "NO_WASM", message: "the engine wasm failed to load" });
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
    if (r.error) throw new Yi(r.error);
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
      throw new Yi({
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
      throw new Yi({
        code: "STALE_REVISION",
        message: "projectOpen has not been called"
      });
    return this.projectId;
  }
}
let Xv = null, qi = null;
function Jv() {
  return qi || (qi = (async () => {
    const e = new Zv();
    if (!await e.ready()) return null;
    try {
      return await e.initialize(), await e.openFiles({}), Xv = e, e;
    } catch (t) {
      return console.warn("[WasmKbClient] handshake failed", t), null;
    }
  })(), qi);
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
const Ru = {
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
}, Ks = {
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
}, _u = {
  marginLeft: "auto",
  display: "flex",
  gap: 6
}, jr = {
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
}, Au = (e) => `${e.file}::${e.name}`;
function gy({ files: e, onPatchBody: t }) {
  const n = S.useMemo(() => {
    const w = [];
    for (const x of e)
      w.push(...Kp(x.path, x.content));
    return w;
  }, [e]), [r, i] = S.useState(null), [o, s] = S.useState("regex"), [l, a] = S.useState(null);
  S.useEffect(() => {
    let w = !1;
    return (async () => {
      try {
        const x = await Jv();
        if (!x) {
          w || (i(null), s("regex"), a(
            "engine wasm failed to load"
          ));
          return;
        }
        const b = await ey(x, e);
        if (w) return;
        i(b), s("kb"), a(null);
      } catch (x) {
        if (w) return;
        i(null), s("regex"), a(
          x instanceof Error ? x.message : String(x)
        );
      }
    })(), () => {
      w = !0;
    };
  }, [e]);
  const c = r ?? n, [f, p] = S.useState(null), [m, v] = S.useState(null), [C, k] = S.useState([]), [N, d] = S.useState(!1), h = S.useMemo(
    () => c.find((w) => Au(w) === m) ?? null,
    [c, m]
  );
  S.useEffect(() => {
    h && (N || k(Pu(mi(h.body))));
  }, [h, N]), S.useEffect(() => {
    if (!m) return;
    const w = (x) => {
      x.key === "Escape" && (N && !window.confirm("Discard your unsaved low-code edits?") || (v(null), d(!1)));
    };
    return window.addEventListener("keydown", w), () => window.removeEventListener("keydown", w);
  }, [m, N]);
  const y = S.useMemo(() => {
    const w = /* @__PURE__ */ new Map();
    for (const x of c) {
      const b = w.get(x.file) ?? [];
      b.push(x), w.set(x.file, b);
    }
    return w;
  }, [c]);
  if (c.length === 0)
    return /* @__PURE__ */ u.jsx("div", { style: Ru, children: /* @__PURE__ */ u.jsx(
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
  const E = (w, x) => {
    x ? (p(w), v(w)) : (p((b) => b === w ? null : w), v(null));
  };
  return /* @__PURE__ */ u.jsxs("div", { style: Ru, children: [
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
    [...y.entries()].map(([w, x]) => /* @__PURE__ */ u.jsxs("div", { style: iy, children: [
      /* @__PURE__ */ u.jsxs("div", { style: oy, children: [
        /* @__PURE__ */ u.jsxs("span", { children: [
          "📄 ",
          w
        ] }),
        /* @__PURE__ */ u.jsxs("span", { style: { fontWeight: 400 }, children: [
          "· ",
          x.length,
          " functions"
        ] })
      ] }),
      /* @__PURE__ */ u.jsx("div", { style: sy, children: x.map((b) => {
        const z = Au(b), $ = f === z;
        return /* @__PURE__ */ u.jsxs(
          "div",
          {
            style: { display: "flex", flexWrap: "wrap", flex: $ ? "1 0 100%" : "0 0 auto", gap: 10 },
            children: [
              /* @__PURE__ */ u.jsxs(
                "button",
                {
                  type: "button",
                  style: ly($),
                  onClick: () => E(z, !1),
                  onDoubleClick: () => E(z, !0),
                  title: b.signature,
                  "aria-expanded": $,
                  children: [
                    /* @__PURE__ */ u.jsxs("span", { style: ay, children: [
                      b.modifiers.includes("public") && /* @__PURE__ */ u.jsx("span", { style: { color: "var(--bviz-accent)" }, children: "pub " }),
                      b.name,
                      "()"
                    ] }),
                    /* @__PURE__ */ u.jsx("span", { style: Ks, children: b.signature.replace(/^function\s+/, "") })
                  ]
                }
              ),
              $ && /* @__PURE__ */ u.jsxs("div", { style: cy, children: [
                /* @__PURE__ */ u.jsxs("header", { style: uy, children: [
                  /* @__PURE__ */ u.jsxs("span", { children: [
                    /* @__PURE__ */ u.jsx("span", { style: { color: "var(--bviz-ink-muted)" }, children: "function " }),
                    /* @__PURE__ */ u.jsx("strong", { children: b.name })
                  ] }),
                  /* @__PURE__ */ u.jsx("span", { style: Ks, children: b.signature.replace(/^function\s+/, "").replace(b.name, "").trim() }),
                  /* @__PURE__ */ u.jsxs("div", { style: _u, children: [
                    /* @__PURE__ */ u.jsx(
                      "button",
                      {
                        type: "button",
                        style: jr,
                        onClick: () => v(z),
                        title: "Open the in-canvas editor for this function",
                        children: "✎ Edit"
                      }
                    ),
                    /* @__PURE__ */ u.jsx(
                      "button",
                      {
                        type: "button",
                        style: jr,
                        onClick: () => p(null),
                        children: "Collapse"
                      }
                    )
                  ] })
                ] }),
                /* @__PURE__ */ u.jsx(wv, { body: b.body })
              ] })
            ]
          },
          z
        );
      }) })
    ] }, w)),
    h && /* @__PURE__ */ u.jsxs(u.Fragment, { children: [
      /* @__PURE__ */ u.jsx(
        "div",
        {
          style: dy,
          onClick: () => {
            N && !window.confirm("Discard your unsaved low-code edits?") || (v(null), d(!1));
          },
          "aria-hidden": !0
        }
      ),
      /* @__PURE__ */ u.jsxs("section", { style: fy, role: "dialog", "aria-label": `Edit ${h.name}`, children: [
        /* @__PURE__ */ u.jsxs("header", { style: py, children: [
          /* @__PURE__ */ u.jsxs("span", { children: [
            /* @__PURE__ */ u.jsx("span", { style: { color: "var(--bviz-ink-muted)" }, children: "editing " }),
            /* @__PURE__ */ u.jsx("strong", { children: h.name }),
            /* @__PURE__ */ u.jsxs("span", { style: Ks, children: [
              " · ",
              h.file
            ] }),
            N && /* @__PURE__ */ u.jsx(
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
          /* @__PURE__ */ u.jsxs("div", { style: _u, children: [
            /* @__PURE__ */ u.jsx(
              "button",
              {
                type: "button",
                style: jr,
                onClick: () => {
                  h && (k(Pu(mi(h.body))), d(!1));
                },
                disabled: !N,
                title: "Discard unsaved low-code edits and reload from source",
                children: "Revert"
              }
            ),
            /* @__PURE__ */ u.jsx(
              "button",
              {
                type: "button",
                style: {
                  ...jr,
                  background: N ? "var(--bviz-accent)" : "var(--bviz-surface)",
                  color: N ? "#fff" : "var(--bviz-ink-muted)",
                  borderColor: N ? "var(--bviz-accent)" : "var(--bviz-border)"
                },
                onClick: () => {
                  !h || !t || (t(h, Ov(C)), d(!1));
                },
                disabled: !N || !t,
                title: "Splice the rebuilt body back into the source",
                children: "✓ Save"
              }
            ),
            /* @__PURE__ */ u.jsx(
              "button",
              {
                type: "button",
                style: jr,
                onClick: () => {
                  N && !window.confirm("Discard your unsaved low-code edits?") || (v(null), d(!1));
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
              onChange: (w) => {
                k(w), d(!0);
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
function by(e, t, n, r = "web") {
  return {
    getNativeBindingCapabilities: () => yy(r),
    createNativeBinding(i) {
      const o = xy(e(), i);
      return o.files && t(o.files), o;
    },
    openNativeBindingSource: n
  };
}
function xy(e, t) {
  const n = th(t.functionName, "nativeFunction"), r = t.params.trim(), i = t.returnType.trim() || "int", o = Jp(e), s = wy(o, n), l = t.targetFile || Ay(e), a = ky(t.language, n), c = t.language !== "ts" ? t.language : void 0, f = Cy(n, r, i, s, c);
  let p = Rn(e, l, (m, v) => {
    const C = Ey(m), k = v && C.trim().length > 0 ? C.endsWith(`
`) ? `
` : `

` : "";
    return C + k + f;
  });
  return t.language === "rust" ? (p = Qs(p, "rust"), p = eh(p, "rustbind/Cargo.toml", zy(o)), p = Rn(p, a, (m, v) => Gi(m, jy(s, r, i), v))) : t.language === "c" ? (p = Qs(p, "c"), p = Rn(p, a, (m, v) => Gi(m, Ny(s, r, i, !v), v))) : t.language === "js" ? (p = Qs(p, "js"), p = Rn(p, a, (m, v) => Gi(m, My(n, s, r), v))) : p = Rn(p, a, (m, v) => Gi(m, Ty(n, s, r, i), v)), { files: p, ballerinaFile: l, nativeSourcePath: a, symbol: s };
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
function Gi(e, t, n) {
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
  const r = Xp(t, "rust").join(", "), i = $y(n), o = Py(n);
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
  const r = rc(n).join(", ");
  return `export function ${e}(${r}) {
  // Native binding symbol: ${t}
  return 0;
}
`;
}
function Ly(e) {
  const t = e.replace(/\./g, "-");
  return JSON.stringify({ name: `${t}-jsbind`, version: "0.1.0", type: "module", main: "dist/index.js", scripts: { build: 'node --input-type=module -e "" || npx esbuild src/index.js --bundle --outdir=dist --platform=node' } }, null, 2) + `
`;
}
function Ty(e, t, n, r) {
  const i = rc(n).map((o) => `${o}: unknown`).join(", ");
  return `export function ${e}(${i}): ${Du(r)} {
  // Native binding symbol: ${t}
  return 0 as ${Du(r)};
}
`;
}
function Xp(e, t) {
  return rc(e).map((n) => `${t === "rust" ? `${n}: i64` : `int64_t ${n}`}`);
}
function rc(e) {
  return e.trim() ? e.split(",").map((t, n) => {
    const i = t.trim().replace(/=.*/, "").trim().split(/\s+/);
    return th(i[i.length - 1] || `arg${n + 1}`, `arg${n + 1}`);
  }) : [];
}
function $y(e) {
  return e === "()" ? "" : " -> i64";
}
function Py(e) {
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
function Du(e) {
  return e === "()" ? "void" : e === "int" || e === "float" || e === "decimal" ? "number" : e === "boolean" ? "boolean" : e === "string" ? "string" : "unknown";
}
function Jp(e) {
  var r, i;
  const t = (r = e.find((o) => /(^|\/)Ballerina\.toml$/i.test(o.path))) == null ? void 0 : r.content, n = (i = t == null ? void 0 : t.match(/^\s*name\s*=\s*"([^"]+)"/m)) == null ? void 0 : i[1];
  return Dy(n || "main");
}
function Ay(e) {
  var t;
  return e.some((n) => n.path === "functions.bal") ? "functions.bal" : e.some((n) => n.path === "main.bal") ? "main.bal" : ((t = e.find((n) => /\.bal$/i.test(n.path))) == null ? void 0 : t.path) || "main.bal";
}
function eh(e, t, n) {
  return e.some((r) => r.path === t) ? e : [...e, { path: t, content: n }];
}
function Rn(e, t, n) {
  const r = e.findIndex((i) => i.path === t);
  return r < 0 ? [...e, { path: t, content: n("", !1) }] : e.map((i, o) => o === r ? { ...i, content: n(i.content, !0) } : i);
}
function Qs(e, t) {
  var i;
  const n = ((i = e.find((o) => /(^|\/)Ballerina\.toml$/i.test(o.path))) == null ? void 0 : i.path) || "Ballerina.toml";
  let r = Rn(e, n, (o) => Iy(o, t));
  return t === "js" && (r = eh(r, "jsbind/package.json", Ly(Jp(e)))), r;
}
function Iy(e, t) {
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
const Ou = /(^|\n)\s*((?:public\s+|isolated\s+|transactional\s+)*)service\s+(?:([A-Za-z_][\w]*)\s*\/)?\s*(\/(?:[\w\-./]*)?)\s*on\s+([^{]+)\{/g, Fu = /(^|\n)\s*(?:public\s+)?listener\s+([A-Za-z_][\w]*(?::[A-Za-z_][\w]*)?)\s+([A-Za-z_][\w]*)\s*=\s*([^;]+);/g, rh = /new\s+([A-Za-z_][\w]*(?::[A-Za-z_][\w]*)?)\s*\(([^)]*)\)/, Oy = /^#\s+(.+)$/m;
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
function rr(e, ...t) {
  return [e, ...t].join(":");
}
function Hy(e, t) {
  for (const n of t)
    if (n.span.file === e.file && n.span.start < e.bodySpan.start && e.bodySpan.start < n.span.end)
      return n;
}
function Uy(e, t, n, r) {
  Fu.lastIndex = 0;
  let i;
  for (; (i = Fu.exec(t)) !== null; ) {
    const o = i[2], s = i[3], a = i[4].trim().match(rh), c = a ? ih(a[2] ?? "") : "", f = a ? Fy(a[2] ?? "") : [], p = i.index + i[1].length, m = i.index + i[0].length, v = {
      id: rr("listener", e, s),
      kind: "listener",
      name: s,
      typeLabel: o,
      bind: c,
      configChips: f,
      span: { file: e, start: p, end: m }
    };
    n.push(v), r.set(s, v);
  }
}
function Vy(e, t, n, r, i) {
  Ou.lastIndex = 0;
  let o;
  for (; (o = Ou.exec(t)) !== null; ) {
    const s = (o[2] ?? "").trim().split(/\s+/).filter(Boolean), l = o[3] || void 0, a = o[4] || "/", c = o[5].trim(), f = o.index + o[1].length, p = o.index + o[0].length - 1;
    let m = 1, v = p + 1;
    for (; v < t.length && m > 0; v++) {
      const N = t[v];
      N === "{" ? m++ : N === "}" && m--;
    }
    const C = v, k = By(c, n);
    for (let N = 0; N < k.length; N++) {
      const d = k[N];
      if (d.source !== "inline") continue;
      const h = {
        id: rr("listener", e, `anon-${f}-${N}`),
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
      id: rr("service", e, l ?? a ?? `svc-${f}`),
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
function Zi(e) {
  return /\.md$/i.test(e);
}
function Ky(e, t) {
  const n = t.match(Oy);
  return n ? n[1].trim() : e.replace(/^.*\//, "");
}
function Qy(e) {
  const t = [], n = /* @__PURE__ */ new Map(), r = [], i = [], o = [], s = [];
  for (const m of e)
    Zi(m.path) || Uy(m.path, m.content, r, n);
  for (const m of e)
    Zi(m.path) || Vy(
      m.path,
      m.content,
      n,
      t,
      i
    );
  for (const m of e)
    if (!Zi(m.path))
      for (const v of Kp(m.path, m.content)) {
        const C = Hy(v, t), k = {
          id: rr("fn", v.file, v.name, String(v.span.start)),
          kind: "function",
          name: v.name,
          signature: v.signature,
          qualifiers: v.modifiers,
          ownerService: C == null ? void 0 : C.id,
          body: v.body,
          span: { file: v.file, start: v.span.start, end: v.span.end },
          bodySpan: v.bodySpan,
          external: v.external,
          nativeSymbol: v.nativeSymbol,
          nativeLanguage: v.external ? Iu(e, v.nativeSymbol) : void 0,
          nativeSourcePath: v.external ? Sy(e, Iu(e, v.nativeSymbol), v.nativeSymbol) : void 0
        };
        o.push(k), C && C.methods.push(k.id);
      }
  for (const m of e)
    Zi(m.path) && s.push({
      id: rr("doc", m.path),
      kind: "doc",
      path: m.path,
      title: Ky(m.path, m.content),
      markdown: m.content,
      renderMode: "card"
    });
  const l = [], a = [...r, ...i];
  for (const m of t)
    for (const v of m.attached) {
      const C = v.source === "inline" ? v.name : rr("listener", m.span.file, v.name ?? ""), k = a.find((N) => N.id === C);
      k && l.push({ kind: "listener-attach", from: k.id, to: m.id });
    }
  const c = /* @__PURE__ */ new Map();
  for (const m of o) c.set(m.name, m);
  const f = /\b([A-Za-z_][\w]*)\s*\(/g;
  for (const m of o) {
    const v = mi(m.body);
    f.lastIndex = 0;
    let C;
    const k = /* @__PURE__ */ new Set();
    for (; (C = f.exec(m.body)) !== null; ) {
      const N = C[1];
      if (N === m.name || k.has(N)) continue;
      const d = c.get(N);
      if (!d) continue;
      k.add(N);
      const h = new RegExp(`\\b${N}\\s*\\(`), y = v.findIndex((E) => h.test(E.text));
      l.push({
        kind: "call",
        from: m.id,
        to: d.id,
        symbol: N,
        statementIndex: y >= 0 ? y : void 0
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
const Wu = (e) => {
  const t = qy(e);
  return t.charAt(0).toUpperCase() + t.slice(1);
};
/**
 * @license lucide-react v1.14.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
var Ys = {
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
}, Zy = S.createContext({}), Xy = () => S.useContext(Zy), Jy = S.forwardRef(
  ({ color: e, size: t, strokeWidth: n, absoluteStrokeWidth: r, className: i = "", children: o, iconNode: s, ...l }, a) => {
    const {
      size: c = 24,
      strokeWidth: f = 2,
      absoluteStrokeWidth: p = !1,
      color: m = "currentColor",
      className: v = ""
    } = Xy() ?? {}, C = r ?? p ? Number(n ?? f) * 24 / Number(t ?? c) : n ?? f;
    return S.createElement(
      "svg",
      {
        ref: a,
        ...Ys,
        width: t ?? c ?? Ys.width,
        height: t ?? c ?? Ys.height,
        stroke: e ?? m,
        strokeWidth: C,
        className: oh("lucide", v, i),
        ...!o && !Gy(l) && { "aria-hidden": "true" },
        ...l
      },
      [
        ...s.map(([k, N]) => S.createElement(k, N)),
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
const bt = (e, t) => {
  const n = S.forwardRef(
    ({ className: r, ...i }, o) => S.createElement(Jy, {
      ref: o,
      iconNode: t,
      className: oh(
        `lucide-${Yy(Wu(e))}`,
        `lucide-${e}`,
        r
      ),
      ...i
    })
  );
  return n.displayName = Wu(e), n;
};
/**
 * @license lucide-react v1.14.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const e1 = [["path", { d: "m6 9 6 6 6-6", key: "qrunsl" }]], Bu = bt("chevron-down", e1);
/**
 * @license lucide-react v1.14.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const t1 = [["path", { d: "m9 18 6-6-6-6", key: "mthhwq" }]], n1 = bt("chevron-right", t1);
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
], sh = bt("eye-off", r1);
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
], lh = bt("eye", i1);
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
], s1 = bt("info", o1);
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
], a1 = bt("maximize-2", l1);
/**
 * @license lucide-react v1.14.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const c1 = [["path", { d: "M5 12h14", key: "1ays0h" }]], u1 = bt("minus", c1);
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
], f1 = bt("pencil", d1);
/**
 * @license lucide-react v1.14.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const p1 = [
  ["path", { d: "M5 12h14", key: "1ays0h" }],
  ["path", { d: "M12 5v14", key: "s699le" }]
], h1 = bt("plus", p1);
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
], g1 = bt("trash-2", m1), gi = {
  icons: {
    collapse: /* @__PURE__ */ u.jsx(Bu, { size: 12 }),
    expand: /* @__PURE__ */ u.jsx(n1, { size: 12 }),
    hide: /* @__PURE__ */ u.jsx(sh, { size: 12 }),
    show: /* @__PURE__ */ u.jsx(lh, { size: 12 }),
    edit: /* @__PURE__ */ u.jsx(f1, { size: 12 }),
    delete: /* @__PURE__ */ u.jsx(g1, { size: 12 }),
    info: /* @__PURE__ */ u.jsx(s1, { size: 14 }),
    navChevron: /* @__PURE__ */ u.jsx(Bu, { size: 11 }),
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
}, ah = S.createContext(gi);
function sn() {
  return S.useContext(ah);
}
const ic = /* @__PURE__ */ new Map();
function un(e) {
  ic.set(e.kind, e);
}
function dn(e) {
  return ic.get(e);
}
function v1() {
  return Array.from(ic.values());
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
function b1(e, t, n) {
  return y1(e, `public function ${t}() returns error? {

}
`, n);
}
function x1(e, t) {
  const n = t.replace(/[^a-zA-Z0-9_-]/g, "_").toLowerCase();
  let r = `docs/${n}.md`;
  return e.some((i) => i.path === r) && (r = `docs/${n}_${Date.now()}.md`), [...e, { path: r, content: `# ${t}

Add your documentation here.
` }];
}
let Hu = !1;
function w1() {
  Hu || (Hu = !0, un({
    kind: "project-toml",
    navCategory: "Project",
    navLabel: (e) => "⚙️ Project Configuration",
    accentColor: "#1976d2",
    canDelete: !1
  }), un({
    kind: "listener",
    navCategory: "Listeners",
    navLabel: (e) => `🔊 ${e.name ?? "listener"}`,
    accentColor: "var(--bviz-accent)"
  }), un({
    kind: "service",
    navCategory: "Services",
    navLabel: (e) => `🔌 /${e.basePath}`,
    accentColor: "var(--bviz-accent)"
  }), un({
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
      stubGenerator: b1
    }
  }), un({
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
      stubGenerator: x1
    }
  }), un({
    kind: "readme",
    navCategory: "Docs",
    navLabel: (e) => `📖 ${e.path.replace(/^.*\//, "")}`,
    accentColor: "#c8a000"
  }), un({
    kind: "whats-next",
    navCategory: "Meta",
    navLabel: (e) => "💡 Whats Next",
    accentColor: "#43a047",
    canDelete: !1
  }));
}
const qs = /* @__PURE__ */ new Set([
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
]), Uu = /* @__PURE__ */ new Set([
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
  const r = /[^a-zA-Z0-9\s_]/.test(t), i = /^[a-zA-Z_][a-zA-Z0-9_]*$/.test(t), o = qs.has(t);
  if (i && !o)
    return { displayName: t, sourceRef: t, isQuoted: !1, isKeyword: !1, isContextDependentKeyword: !1, hadSpecialChars: !1, isEmpty: !1 };
  if (r) {
    const k = t.split(/\s+/).filter(Boolean);
    let N = "", d = !1;
    for (const z of k) {
      let $ = z.replace(/[^a-zA-Z0-9_]/g, (T) => `\\${T}`);
      if (d) {
        const T = $.search(/[a-zA-Z]/);
        T >= 0 ? N += $.slice(0, T) + $[T].toUpperCase() + $.slice(T + 1) : N += $;
      } else {
        if ($ = $.replace(/^\d+/, ""), !$) continue;
        const T = $.search(/[a-zA-Z]/);
        T >= 0 ? N += $.slice(0, T) + $[T].toLowerCase() + $.slice(T + 1) : N += $, d = !0;
      }
    }
    if (!N) return n;
    const h = N.replace(/\\(.)/g, "$1"), y = /^\d/.test(N), E = qs.has(h), w = Uu.has(h), x = y || E, b = x ? `'${N}` : N;
    return {
      displayName: h,
      sourceRef: b,
      isQuoted: x,
      isKeyword: E,
      isContextDependentKeyword: w,
      hadSpecialChars: !0,
      isEmpty: !1
    };
  }
  const s = [];
  for (const k of t.split(/\s+/)) {
    if (!k) continue;
    const N = k.split(/[^a-zA-Z0-9]+/).filter(Boolean);
    for (const d of N) s.push(d);
  }
  if (!s.length) return n;
  let l = "", a = !1;
  for (const k of s)
    /^\d+$/.test(k) ? a && (l += k) : a ? l += k.charAt(0).toUpperCase() + k.slice(1).toLowerCase() : (l += k.charAt(0).toLowerCase() + k.slice(1).toLowerCase(), a = !0);
  if (!l) return n;
  const c = qs.has(l), f = Uu.has(l), p = /^\d/.test(l), m = c || p, v = m ? `'${l}` : l;
  return {
    displayName: l,
    sourceRef: v,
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
  const n = S.useMemo(() => k1(e), [e]), r = S.useMemo(
    () => !n.isEmpty && t.some((i) => i === n.sourceRef || i === n.displayName),
    [n, t]
  );
  return { resolved: n, isConflict: r };
}
const _n = {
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
function Vu({ text: e, scheme: t }) {
  const n = _n.badge[t];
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
      e.hadSpecialChars && /* @__PURE__ */ u.jsx(Vu, { text: "has special chars", scheme: "special" })
    ] }),
    (e.isQuoted || e.hadSpecialChars) && e.sourceRef !== e.displayName && /* @__PURE__ */ u.jsxs("div", { style: r, children: [
      /* @__PURE__ */ u.jsx("span", { style: i, children: "Source code ref" }),
      /* @__PURE__ */ u.jsx("code", { style: { ...o, color: _n.kwWarn }, children: e.sourceRef }),
      e.isQuoted && /* @__PURE__ */ u.jsx(Vu, { text: "quoted identifier", scheme: "keyword" })
    ] }),
    e.isKeyword && !e.isContextDependentKeyword && /* @__PURE__ */ u.jsxs("div", { style: s(_n.kwWarn), children: [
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
    e.isContextDependentKeyword && /* @__PURE__ */ u.jsxs("div", { style: s(_n.kwWarn), children: [
      "ℹ ",
      /* @__PURE__ */ u.jsx("strong", { children: e.displayName }),
      " is a context-dependent keyword. Using it as ",
      /* @__PURE__ */ u.jsx("code", { style: { fontFamily: n }, children: e.sourceRef }),
      " (quoted identifier) avoids ambiguity.",
      l
    ] }),
    e.hadSpecialChars && /* @__PURE__ */ u.jsxs("div", { style: s(_n.kwWarn), children: [
      "⚠ Special characters are escaped with",
      " ",
      /* @__PURE__ */ u.jsx("code", { style: { fontFamily: n }, children: "\\" }),
      " in the source code reference. Your function will be declared as",
      " ",
      /* @__PURE__ */ u.jsx("code", { style: { fontFamily: n }, children: e.sourceRef }),
      ".",
      l
    ] }),
    t && /* @__PURE__ */ u.jsxs("div", { style: s(_n.warn), children: [
      "⚠ ",
      /* @__PURE__ */ u.jsx("code", { style: { fontFamily: n }, children: e.sourceRef }),
      " is already defined in this project. Choose a different name."
    ] })
  ] });
}
const Pn = {
  warn: "#e53935",
  // conflicts only
  info: "#0277bd"
};
function Ku({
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
  onCancel: v
}) {
  const { labels: C } = sn(), [k, N] = S.useState(r), [d, h] = S.useState(!1), [y, E] = S.useState(!1), [w, x] = S.useState(f ?? c[0] ?? ""), b = S.useRef(null);
  S.useEffect(() => {
    var A;
    (A = b.current) == null || A.select();
  }, []), S.useEffect(() => {
    const A = (B) => {
      B.key === "Escape" && v();
    };
    return document.addEventListener("keydown", A), () => document.removeEventListener("keydown", A);
  }, [v]);
  const z = o === "describe" ? k : k.trim(), { resolved: $, isConflict: T } = E1(
    o === "describe" ? z : "",
    s
  ), F = o === "name" ? {
    displayName: k.trim(),
    sourceRef: k.trim(),
    isQuoted: !1,
    isKeyword: !1,
    isContextDependentKeyword: !1,
    hadSpecialChars: !1,
    isEmpty: !k.trim()
  } : $, L = o === "name" ? !F.isEmpty && s.includes(F.sourceRef) : T, W = !F.isEmpty, U = () => {
    W && m(F.sourceRef, w || void 0);
  }, R = o === "describe" && !F.isEmpty;
  return Up.createPortal(
    /* @__PURE__ */ u.jsx(
      "div",
      {
        style: { position: "absolute", inset: 0, background: "rgba(0,0,0,0.38)", display: "flex", alignItems: "center", justifyContent: "center", pointerEvents: "auto" },
        onMouseDown: (A) => {
          A.target === A.currentTarget && v();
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
                d && l && /* @__PURE__ */ u.jsxs("div", { style: { marginBottom: 10, padding: "10px 13px", background: "#f0f7ff", borderRadius: 8, border: "1px solid #bbdefb", fontSize: 12, color: Pn.info, lineHeight: 1.6 }, children: [
                  /* @__PURE__ */ u.jsx("strong", { style: { display: "block", marginBottom: 4, fontSize: 12 }, children: a ?? "Naming best practices" }),
                  l
                ] }),
                /* @__PURE__ */ u.jsx(
                  "input",
                  {
                    ref: b,
                    type: "text",
                    value: k,
                    placeholder: i,
                    onChange: (A) => N(A.target.value),
                    style: { display: "block", width: "100%", boxSizing: "border-box", padding: "10px 13px", borderRadius: 8, border: `1.5px solid ${L ? Pn.warn : "var(--bviz-border)"}`, background: "#fff", color: "var(--bviz-ink)", fontSize: 14, fontFamily: "var(--bviz-mono)", outline: "none" },
                    autoFocus: !0,
                    spellCheck: !1,
                    autoComplete: "off"
                  }
                )
              ] }),
              R && /* @__PURE__ */ u.jsx("div", { style: { background: "var(--bviz-surface-alt, #f5f5f5)", borderRadius: 8, padding: "10px 13px" }, children: /* @__PURE__ */ u.jsx(z1, { resolved: F, isConflict: L }) }),
              !R && L && /* @__PURE__ */ u.jsxs("div", { style: { fontSize: 12, color: Pn.warn, fontWeight: 500, marginTop: -8 }, children: [
                "⚠ '",
                F.sourceRef,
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
                      onClick: () => E((A) => !A),
                      style: { fontSize: 11, fontWeight: 700, width: 18, height: 18, borderRadius: "50%", border: `1.5px solid ${y ? "var(--bviz-accent)" : "var(--bviz-border)"}`, background: y ? "var(--bviz-accent)" : "transparent", color: y ? "#fff" : "var(--bviz-ink-muted)", cursor: "pointer", lineHeight: 1, display: "flex", alignItems: "center", justifyContent: "center", flexShrink: 0 },
                      children: "i"
                    }
                  )
                ] }),
                y && p && /* @__PURE__ */ u.jsx("div", { style: { marginBottom: 8, padding: "9px 12px", background: "#f0f7ff", borderRadius: 8, border: "1px solid #bbdefb", fontSize: 12, color: Pn.info, lineHeight: 1.6 }, children: p }),
                /* @__PURE__ */ u.jsx(
                  "select",
                  {
                    value: w,
                    onChange: (A) => x(A.target.value),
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
                    onClick: v,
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
                    style: { padding: "8px 22px", fontSize: 13, fontWeight: 600, borderRadius: 8, cursor: W ? "pointer" : "not-allowed", fontFamily: "inherit", border: `1.5px solid ${L ? Pn.warn : "var(--bviz-accent)"}`, background: L ? Pn.warn : "var(--bviz-accent)", color: "#fff", lineHeight: 1.4, opacity: W ? 1 : 0.5 },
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
}), Nr = {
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
function fn({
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
  onShow: v,
  children: C
}) {
  const { icons: k, labels: N } = sn(), d = S.useRef(null), [h, y] = S.useState(t), [E, w] = S.useState(n), [x, b] = S.useState(i), z = S.useRef(t), $ = S.useRef(n);
  (z.current !== t || $.current !== n) && (z.current = t, $.current = n, y(t), w(n));
  const T = S.useRef(i);
  T.current !== i && (T.current = i, b(i));
  const F = S.useCallback((j) => {
    let M = j.target;
    for (; M && M !== j.currentTarget; ) {
      if (M.tagName === "BUTTON" || M.tagName === "INPUT" || M.tagName === "SELECT" || M.tagName === "A") return;
      M = M.parentElement;
    }
    j.currentTarget.setPointerCapture(j.pointerId), d.current = { startPx: j.clientX, startPy: j.clientY, origX: h, origY: E }, j.preventDefault();
  }, [h, E]), L = S.useCallback((j) => {
    if (!d.current) return;
    const M = j.clientX - d.current.startPx, D = j.clientY - d.current.startPy, _ = d.current.origX + M, O = d.current.origY + D;
    y(_), w(O), c == null || c(e, _, O);
  }, [e, c]), W = S.useCallback((j) => {
    if (!d.current) return;
    const M = j.clientX - d.current.startPx, D = j.clientY - d.current.startPy, _ = d.current.origX + M, O = d.current.origY + D;
    d.current = null, y(_), w(O), a(e, _, O);
  }, [e, a]), U = (j) => j.stopPropagation(), R = (j) => {
    j.stopPropagation();
    const M = !x;
    b(M), f(e, M);
  }, A = (j) => {
    j.stopPropagation(), p == null || p(e, s === "ttb" ? "ltr" : "ttb");
  }, B = j1(o, x, o ? void 0 : l);
  return /* @__PURE__ */ u.jsxs(
    "div",
    {
      className: "mv2-no-drag",
      style: { position: "absolute", left: h, top: E, touchAction: "none", userSelect: "none", WebkitUserSelect: "none", paddingBottom: x ? 2 : 0 },
      onPointerDown: F,
      onPointerMove: L,
      onPointerUp: W,
      onPointerCancel: W,
      onDragStart: (j) => {
        j.preventDefault(), j.stopPropagation();
      },
      children: [
        /* @__PURE__ */ u.jsxs("div", { style: B, children: [
          /* @__PURE__ */ u.jsx("span", { style: { flex: 1, overflow: "hidden", textOverflow: "ellipsis", whiteSpace: "nowrap", paddingRight: 4 }, children: r }),
          /* @__PURE__ */ u.jsx(
            "button",
            {
              type: "button",
              style: Nr,
              onPointerDown: U,
              onClick: R,
              title: x ? N.expand : N.collapse,
              children: x ? k.expand : k.collapse
            }
          ),
          s && p && /* @__PURE__ */ u.jsx(
            "button",
            {
              type: "button",
              style: Nr,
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
              style: { ...Nr, color: "#f9a825", opacity: 1 },
              onPointerDown: U,
              onClick: (j) => {
                j.stopPropagation(), v == null || v(e);
              },
              title: N.permanentlyShow,
              children: k.show
            }
          ) : /* @__PURE__ */ u.jsx(
            "button",
            {
              type: "button",
              style: Nr,
              onPointerDown: U,
              onClick: (j) => {
                j.stopPropagation(), m(e);
              },
              title: N.hideNode,
              children: k.hide
            }
          ),
          /* @__PURE__ */ u.jsx(
            "button",
            {
              type: "button",
              style: { ...Nr, cursor: "not-allowed", opacity: 0.3 },
              onPointerDown: U,
              onClick: (j) => j.stopPropagation(),
              title: N.editComingSoon,
              children: k.edit
            }
          )
        ] }),
        !x && C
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
function L1({
  items: e,
  onNavigate: t
}) {
  const { icons: n, labels: r } = sn(), [i, o] = S.useState(!1), s = S.useRef(null);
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
const T1 = `BViz — Ballerina Visual Editor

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
function Qu() {
  const { icons: e, labels: t } = sn(), [n, r] = S.useState(!1);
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
      T1
    ] })
  ] });
}
const Si = {
  background: "var(--bviz-surface)",
  border: "1.5px solid var(--bviz-border)",
  borderRadius: 12,
  boxShadow: "0 2px 6px rgba(0,0,0,0.05)",
  fontFamily: "var(--bviz-mono)",
  fontSize: 12,
  color: "var(--bviz-ink)",
  overflow: "hidden"
}, us = {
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
}, ds = {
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
}, oc = {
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
}, sc = {
  padding: "8px 14px",
  borderBottom: "1px solid var(--bviz-border)",
  background: "var(--bviz-surface-alt)",
  display: "flex",
  alignItems: "center",
  gap: 8,
  fontSize: 11,
  color: "var(--bviz-ink-muted)"
}, lc = {
  padding: "12px 14px",
  display: "flex",
  flexDirection: "column",
  gap: 8
};
function $1(e) {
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
function Yu({ file: e, compact: t }) {
  const n = S.useMemo(() => $1(e.content), [e.content]);
  return /* @__PURE__ */ u.jsxs(
    "div",
    {
      style: {
        ...oc,
        borderColor: "#1976d2",
        background: "linear-gradient(180deg,#f0f7ff 0%,var(--bviz-surface-alt) 100%)",
        borderRadius: t ? "0 0 10px 10px" : 12,
        borderTop: t ? "none" : void 0
      },
      children: [
        !t && /* @__PURE__ */ u.jsxs("div", { style: sc, children: [
          /* @__PURE__ */ u.jsx("span", { children: "📦" }),
          /* @__PURE__ */ u.jsx("span", { children: "Ballerina.toml" })
        ] }),
        /* @__PURE__ */ u.jsx("div", { style: lc, children: ["name", "org", "version"].map(
          (r) => n[r] && /* @__PURE__ */ u.jsxs("div", { style: { display: "flex", gap: 8, fontSize: 12, alignItems: "baseline" }, children: [
            /* @__PURE__ */ u.jsx("span", { style: { color: "var(--bviz-ink-muted)", minWidth: 54 }, children: r }),
            /* @__PURE__ */ u.jsx("strong", { children: n[r] })
          ] }, r)
        ) })
      ]
    }
  );
}
function qu({ file: e, compact: t }) {
  var o;
  const n = ((o = e.content.match(/^#\s+(.+)$/m)) == null ? void 0 : o[1]) ?? e.path.replace(/^.*\//, ""), r = e.content.replace(/^#.+$/m, "").trim(), i = r.slice(0, 180) + (r.length > 180 ? "…" : "");
  return /* @__PURE__ */ u.jsxs(
    "div",
    {
      style: {
        ...oc,
        borderColor: "#c8a000",
        background: "linear-gradient(180deg,#fffdf3 0%,var(--bviz-surface-alt) 100%)",
        borderRadius: t ? "0 0 10px 10px" : 12,
        borderTop: t ? "none" : void 0
      },
      children: [
        !t && /* @__PURE__ */ u.jsxs("div", { style: sc, children: [
          /* @__PURE__ */ u.jsx("span", { children: "📄" }),
          /* @__PURE__ */ u.jsx("span", { children: e.path.replace(/^.*\//, "") })
        ] }),
        /* @__PURE__ */ u.jsxs("div", { style: lc, children: [
          /* @__PURE__ */ u.jsx("strong", { style: { fontSize: 13, fontFamily: "system-ui, sans-serif" }, children: n }),
          i && /* @__PURE__ */ u.jsx("div", { style: { fontSize: 11, color: "var(--bviz-ink-muted)", fontFamily: "system-ui, sans-serif", lineHeight: 1.5, whiteSpace: "pre-wrap" }, children: i })
        ] })
      ]
    }
  );
}
const P1 = {
  ...oc,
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
}, Gs = {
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
function Gu({
  wizards: e = [],
  nativeCapabilities: t = [],
  onAddNativeBinding: n,
  compact: r
}) {
  const { whatsNext: i } = sn(), [o, s] = S.useState(null), l = (a, c) => ({
    ...R1,
    background: c && o === a ? "#e8f5e9" : "var(--bviz-surface)",
    opacity: c ? 1 : 0.45,
    cursor: c ? "pointer" : "not-allowed",
    color: c ? "var(--bviz-ink)" : "var(--bviz-ink-muted)",
    transition: "background 0.12s"
  });
  return /* @__PURE__ */ u.jsxs("div", { style: { ...P1, borderRadius: r ? "0 0 10px 10px" : 12, borderTop: r ? "none" : void 0 }, children: [
    !r && /* @__PURE__ */ u.jsxs(
      "div",
      {
        style: {
          ...sc,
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
    /* @__PURE__ */ u.jsxs("div", { style: { ...lc, gap: 6, fontFamily: "system-ui, sans-serif" }, children: [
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
            /* @__PURE__ */ u.jsx("span", { style: Gs, children: i.comingSoon })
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
            /* @__PURE__ */ u.jsx("span", { style: Gs, children: i.comingSoon })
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
            /* @__PURE__ */ u.jsx("span", { style: Gs, children: i.comingSoon })
          ]
        }
      )
    ] })
  ] });
}
const _1 = {
  ...Si,
  border: "1.5px dashed var(--bviz-accent)",
  minWidth: 320
}, A1 = {
  display: "flex",
  alignItems: "center",
  gap: 8,
  padding: "6px 8px",
  borderRadius: 8,
  background: "var(--bviz-surface-alt)",
  border: "1px solid var(--bviz-border)"
};
function Zu(e) {
  const { labels: t } = sn(), { node: n, methods: r, compact: i } = e;
  return /* @__PURE__ */ u.jsxs("div", { style: { ..._1, borderRadius: i ? "0 0 10px 10px" : 12, borderTop: i ? "none" : void 0 }, "data-node-id": n.id, children: [
    !i && /* @__PURE__ */ u.jsxs("div", { style: us, children: [
      /* @__PURE__ */ u.jsx("span", { children: "service" }),
      /* @__PURE__ */ u.jsx("span", { style: { color: "var(--bviz-accent)", textTransform: "none" }, children: n.basePath }),
      /* @__PURE__ */ u.jsx("span", { style: { flex: 1 } }),
      n.qualifiers.map((o) => /* @__PURE__ */ u.jsx("span", { style: ch, children: o }, o))
    ] }),
    /* @__PURE__ */ u.jsx("div", { style: ds, children: r.length === 0 ? /* @__PURE__ */ u.jsx("span", { style: { color: "var(--bviz-ink-muted)", fontStyle: "italic" }, children: t.noMethods }) : r.map((o) => /* @__PURE__ */ u.jsxs("div", { style: A1, children: [
      /* @__PURE__ */ u.jsx("strong", { style: { color: "var(--bviz-accent)" }, children: o.name }),
      /* @__PURE__ */ u.jsx("span", { style: { color: "var(--bviz-ink-muted)", fontSize: 11 }, children: o.signature.replace(/^function\s+/, "") })
    ] }, o.id)) })
  ] });
}
const I1 = {
  ...Si,
  minWidth: 200
};
function D1({ node: e, compact: t }) {
  return /* @__PURE__ */ u.jsxs("div", { style: { ...I1, borderRadius: t ? "0 0 10px 10px" : 12, borderTop: t ? "none" : void 0 }, "data-node-id": e.id, children: [
    !t && /* @__PURE__ */ u.jsxs("div", { style: us, children: [
      /* @__PURE__ */ u.jsx("span", { children: "listener" }),
      e.name && /* @__PURE__ */ u.jsx("span", { style: { color: "var(--bviz-ink)", textTransform: "none" }, children: e.name })
    ] }),
    /* @__PURE__ */ u.jsxs("div", { style: ds, children: [
      /* @__PURE__ */ u.jsxs("div", { style: { display: "flex", gap: 6, alignItems: "baseline" }, children: [
        /* @__PURE__ */ u.jsx("strong", { children: e.typeLabel }),
        e.bind && /* @__PURE__ */ u.jsx("span", { style: { color: "var(--bviz-ink-muted)" }, children: e.bind })
      ] }),
      e.configChips.length > 0 && /* @__PURE__ */ u.jsx("div", { style: { display: "flex", gap: 4, flexWrap: "wrap" }, children: e.configChips.map((n) => /* @__PURE__ */ u.jsx("span", { style: ch, children: n }, n)) })
    ] })
  ] });
}
const O1 = { ...Si, minWidth: 320 }, F1 = { ...Si, minWidth: 190, width: "100%" }, W1 = {
  ...us,
  background: "linear-gradient(180deg, var(--bviz-surface) 0%, var(--bviz-surface-alt) 100%)"
}, Zs = {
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
}, H1 = { width: 14, height: 14, borderRadius: "50%", background: "#43a047", flex: "0 0 auto" }, U1 = { width: 14, height: 14, borderRadius: "50%", background: "#1e88e5", flex: "0 0 auto" }, Xs = { color: "var(--bviz-ink-muted)", fontFamily: "var(--bviz-mono)" }, Mr = {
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
      return { ...Mr, background: "#f46623", color: "#fff", borderColor: "#d44010" };
    case "c":
      return { ...Mr, background: "#4895ef", color: "#fff", borderColor: "#2277cc" };
    case "js":
      return { ...Mr, background: "#f7df1e", color: "#222", borderColor: "#c9b200" };
    case "ts":
      return { ...Mr, background: "#3178c6", color: "#fff", borderColor: "#1a5a9c" };
    default:
      return Mr;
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
  const { node: t, statements: n, compact: r, orientation: i = "ltr", onOpenNativeSource: o } = e, s = n.slice(0, 6), l = n.length - s.length, a = s.some((C) => C.kind === "return"), c = t.nativeLanguage ? G1(t.nativeLanguage) : "N", f = X1(t.signature, t.name), p = t.external ? F1 : O1, m = i === "ttb", v = m ? "↓" : "→";
  return /* @__PURE__ */ u.jsxs("div", { style: { ...p, borderRadius: r ? "0 0 10px 10px" : 12, borderTop: r ? "none" : void 0 }, "data-node-id": t.id, children: [
    !r && /* @__PURE__ */ u.jsxs("div", { style: W1, children: [
      /* @__PURE__ */ u.jsx("span", { children: "𝒇" }),
      /* @__PURE__ */ u.jsx("span", { style: { color: "var(--bviz-accent)", textTransform: "none" }, children: t.name }),
      /* @__PURE__ */ u.jsx("span", { style: { flex: 1 } }),
      t.qualifiers.map((C) => {
        const k = q1(C);
        return /* @__PURE__ */ u.jsx("span", { style: Q1, title: k.title, children: k.icon }, C);
      })
    ] }),
    /* @__PURE__ */ u.jsxs("div", { style: ds, children: [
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
        s.map((C, k) => /* @__PURE__ */ u.jsxs(S.Fragment, { children: [
          /* @__PURE__ */ u.jsx("span", { style: Xs, children: v }),
          /* @__PURE__ */ u.jsx("span", { style: Zs, title: C.text, children: C.text })
        ] }, k)),
        l > 0 && /* @__PURE__ */ u.jsxs(S.Fragment, { children: [
          /* @__PURE__ */ u.jsx("span", { style: Xs, children: v }),
          /* @__PURE__ */ u.jsxs("span", { style: { ...Zs, fontStyle: "italic", color: "var(--bviz-ink-muted)" }, children: [
            "+",
            l,
            " more"
          ] })
        ] }),
        /* @__PURE__ */ u.jsx("span", { style: Xs, children: v }),
        a ? /* @__PURE__ */ u.jsx("span", { style: { ...Zs, fontWeight: 700 }, children: "Return" }) : /* @__PURE__ */ u.jsx("span", { style: U1, title: "End" })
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
  ...Si,
  background: "linear-gradient(180deg, #fffdf3 0%, var(--bviz-surface-alt) 100%)",
  minWidth: 240,
  maxWidth: 320
};
function e0({ node: e, compact: t }) {
  const { labels: n } = sn(), r = e.markdown.replace(/^#.+$/m, "").trim().slice(0, 160) + (e.markdown.length > 160 ? "…" : "");
  return /* @__PURE__ */ u.jsxs("div", { style: { ...J1, borderRadius: t ? "0 0 10px 10px" : 12, borderTop: t ? "none" : void 0 }, "data-node-id": e.id, children: [
    !t && /* @__PURE__ */ u.jsxs("div", { style: us, children: [
      /* @__PURE__ */ u.jsx("span", { children: "doc" }),
      /* @__PURE__ */ u.jsx("span", { style: { color: "var(--bviz-ink)", textTransform: "none" }, children: e.path.replace(/^.*\//, "") })
    ] }),
    /* @__PURE__ */ u.jsxs("div", { style: ds, children: [
      /* @__PURE__ */ u.jsx("strong", { children: e.title }),
      /* @__PURE__ */ u.jsx("div", { style: { fontSize: 11, color: "var(--bviz-ink-muted)", whiteSpace: "pre-wrap", fontFamily: "system-ui, sans-serif", lineHeight: 1.5 }, children: r || /* @__PURE__ */ u.jsx("span", { style: { fontStyle: "italic" }, children: n.emptyDocument }) })
    ] })
  ] });
}
const t0 = {
  ...gi,
  labels: {
    ...gi.labels,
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
}, dh = S.createContext(null);
function n0() {
  const e = S.useContext(dh);
  if (!e) throw new Error("useBVizThemeControl must be used inside BVizThemeProvider");
  return e;
}
function r0({
  children: e,
  initialTheme: t = gi
}) {
  const [n, r] = S.useState(t);
  return /* @__PURE__ */ u.jsx(dh.Provider, { value: { theme: n, setTheme: r }, children: /* @__PURE__ */ u.jsx(ah.Provider, { value: n, children: e }) });
}
const i0 = [
  { code: "en", label: "English", theme: gi },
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
const Xu = {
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
}, Xi = {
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
}, fh = 340, h0 = 64, Ju = 25, m0 = 105, g0 = 39, ed = 12, v0 = 14, td = 6, nd = 8, y0 = 16, b0 = 7.2, x0 = 220, ra = 116, ia = 190, w0 = 118, k0 = 10;
function Lr(e) {
  const t = e % 3, n = Math.floor(e / 3);
  return { x: 24 + t * fh, y: 24 + n * 240 };
}
function rd(e, t) {
  const n = Math.hypot(t.x - e.x, t.y - e.y), r = Math.max(72, Math.min(w0, n * 0.36)), i = e.x + e.dx * r, o = e.y + e.dy * r, s = t.x + t.dx * r, l = t.y + t.dy * r;
  return `M ${e.x} ${e.y} C ${i} ${o}, ${s} ${l}, ${t.x} ${t.y}`;
}
function S0(e, t, n) {
  return [
    { ...e, x: e.x + n },
    { ...t, x: t.x + n }
  ];
}
function Js(e, t) {
  return e.get(t) ?? "ltr";
}
function C0(e, t, n, r, i) {
  var c, f;
  const o = Math.max(0, Math.min(n ?? 0, Math.max(0, t.length - 1)));
  let s = e.x + ed + v0 + td * 2 + nd;
  for (let p = 0; p < o; p++)
    s += id(((c = t[p]) == null ? void 0 : c.text) ?? "") + nd + td * 2;
  const l = id(((f = t[o]) == null ? void 0 : f.text) ?? "");
  if (i === "ttb") {
    const p = r.x >= e.x;
    return {
      x: e.x + ed + (p ? l : 0),
      y: e.y + m0 + o * g0 + Ju / 2,
      dx: p ? 1 : -1,
      dy: 0
    };
  }
  const a = r.y >= e.y;
  return {
    x: s + l / 2,
    y: e.y + h0 + (a ? Ju : 0),
    dx: 0,
    dy: a ? 1 : -1
  };
}
function E0(e, t, n) {
  return n === "ttb" ? {
    x: e.x + ia / 2,
    y: e.y,
    dx: 0,
    dy: -1
  } : {
    x: e.x,
    y: e.y + ra / 2,
    dx: -1,
    dy: 0
  };
}
function z0(e, t) {
  return t === "ttb" ? {
    x: e.x + ia / 2,
    y: e.y + ra,
    dx: 0,
    dy: 1
  } : {
    x: e.x + ia,
    y: e.y + ra / 2,
    dx: 1,
    dy: 0
  };
}
function id(e) {
  return Math.min(x0, Math.max(34, e.length * b0 + y0));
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
function od({
  capabilities: e,
  destinationFiles: t,
  onConfirm: n,
  onCancel: r
}) {
  const i = e.find((d) => d.enabled), [o, s] = S.useState((i == null ? void 0 : i.language) ?? "js"), [l, a] = S.useState("nativeFunction"), [c, f] = S.useState("int n"), [p, m] = S.useState("int"), [v, C] = S.useState(t[0] ?? "main.bal"), k = e.find((d) => d.language === o), N = !!(k != null && k.enabled) && /^[A-Za-z_][A-Za-z0-9_]*$/.test(l.trim());
  return /* @__PURE__ */ u.jsx(
    "div",
    {
      style: { position: "fixed", inset: 0, background: "rgba(0,0,0,0.38)", zIndex: 1e3, display: "flex", alignItems: "center", justifyContent: "center" },
      onMouseDown: (d) => {
        d.target === d.currentTarget && r();
      },
      children: /* @__PURE__ */ u.jsxs("div", { style: { width: 420, maxWidth: "92vw", background: "var(--bviz-surface)", color: "var(--bviz-ink)", border: "1px solid var(--bviz-border)", borderRadius: 10, padding: 18, boxShadow: "0 12px 40px rgba(0,0,0,0.24)", fontFamily: "system-ui, sans-serif", display: "flex", flexDirection: "column", gap: 12 }, children: [
        /* @__PURE__ */ u.jsx("div", { style: { fontWeight: 700, fontSize: 15 }, children: "Add Native Binding" }),
        /* @__PURE__ */ u.jsx("label", { style: Tr, children: "Language" }),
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
        /* @__PURE__ */ u.jsx("label", { style: Tr, children: "Function name" }),
        /* @__PURE__ */ u.jsx("input", { style: Ji, value: l, onChange: (d) => a(d.target.value) }),
        /* @__PURE__ */ u.jsx("label", { style: Tr, children: "Parameters" }),
        /* @__PURE__ */ u.jsx("input", { style: Ji, value: c, onChange: (d) => f(d.target.value), placeholder: "int n" }),
        /* @__PURE__ */ u.jsx("label", { style: Tr, children: "Return type" }),
        /* @__PURE__ */ u.jsx("input", { style: Ji, value: p, onChange: (d) => m(d.target.value), placeholder: "int or ()" }),
        /* @__PURE__ */ u.jsx("label", { style: Tr, children: "Ballerina file" }),
        /* @__PURE__ */ u.jsx("select", { style: Ji, value: v, onChange: (d) => C(d.target.value), children: t.map((d) => /* @__PURE__ */ u.jsx("option", { value: d, children: d }, d)) }),
        k && !k.enabled && /* @__PURE__ */ u.jsx("div", { style: { fontSize: 12, color: "var(--bviz-ink-muted)" }, children: k.reason }),
        /* @__PURE__ */ u.jsxs("div", { style: { display: "flex", justifyContent: "flex-end", gap: 8, marginTop: 4 }, children: [
          /* @__PURE__ */ u.jsx("button", { type: "button", style: sd, onClick: r, children: "Cancel" }),
          /* @__PURE__ */ u.jsx(
            "button",
            {
              type: "button",
              style: { ...sd, background: N ? "var(--bviz-accent)" : "var(--bviz-surface-alt)", color: N ? "#fff" : "var(--bviz-ink-muted)" },
              disabled: !N,
              onClick: () => n({ language: o, functionName: l.trim(), params: c.trim(), returnType: p.trim(), targetFile: v }),
              children: "Create"
            }
          )
        ] })
      ] })
    }
  );
}
const Tr = {
  fontSize: 11,
  fontWeight: 700,
  color: "var(--bviz-ink-muted)"
}, Ji = {
  width: "100%",
  boxSizing: "border-box",
  border: "1px solid var(--bviz-border)",
  borderRadius: 7,
  padding: "8px 10px",
  fontSize: 13,
  color: "var(--bviz-ink)",
  background: "var(--bviz-surface)",
  fontFamily: "var(--bviz-mono)"
}, sd = {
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
  const { icons: a, labels: c } = sn(), [f, p] = S.useState(i), m = S.useRef(i);
  m.current !== i && (m.current = i, p(i));
  const v = S.useCallback((g) => {
    const P = Math.min(3, Math.max(0.2, parseFloat(g.toFixed(2))));
    p(P), o == null || o(P);
  }, [o]), C = () => v(f + 0.1), k = () => v(f - 0.1), [N, d] = S.useState(!1), h = S.useRef(null);
  S.useEffect(() => {
    if (!N) return;
    const g = (P) => {
      h.current && !h.current.contains(P.target) && d(!1);
    };
    return document.addEventListener("mousedown", g), () => document.removeEventListener("mousedown", g);
  }, [N]);
  const y = [0.5, 0.75, 1, 1.25, 1.5, 2], E = S.useRef(null), [w, x] = S.useState(!1), b = S.useCallback((g) => {
    var Y, Z;
    const P = g.target;
    if ((Y = P.closest) != null && Y.call(P, ".mv2-no-drag") || (Z = P.closest) != null && Z.call(P, "button")) return;
    const H = an.current;
    H && (H.setPointerCapture(g.pointerId), E.current = { startX: g.clientX, startY: g.clientY, origScrollX: H.scrollLeft, origScrollY: H.scrollTop }, x(!0), g.preventDefault());
  }, []), z = S.useCallback((g) => {
    if (!E.current) return;
    const P = an.current;
    P && (P.scrollLeft = E.current.origScrollX - (g.clientX - E.current.startX), P.scrollTop = E.current.origScrollY - (g.clientY - E.current.startY));
  }, []), $ = S.useCallback(() => {
    E.current = null, x(!1);
  }, []), T = S.useCallback((g) => {
    if (!g.ctrlKey && !g.metaKey) return;
    g.preventDefault();
    const P = g.deltaY > 0 ? -0.1 : 0.1;
    p((H) => {
      const Y = Math.min(3, Math.max(0.2, parseFloat((H + P).toFixed(2))));
      return o == null || o(Y), Y;
    });
  }, [o]), F = S.useMemo(() => Qy(e), [e]), L = S.useRef(e);
  L.current = e;
  const W = S.useMemo(() => {
    if (l) return l;
    if (t)
      return by(
        () => L.current,
        t,
        () => {
        },
        "web"
      );
  }, [l, t]), U = F.nodes.filter((g) => g.kind === "service"), R = F.nodes.filter((g) => g.kind === "listener"), A = F.nodes.filter((g) => g.kind === "function"), B = F.nodes.filter((g) => g.kind === "doc"), j = S.useMemo(() => {
    const g = /* @__PURE__ */ new Map();
    for (const P of A) {
      if (!P.ownerService) continue;
      const H = g.get(P.ownerService) ?? [];
      H.push(P), g.set(P.ownerService, H);
    }
    return g;
  }, [A]), M = A.filter((g) => !g.ownerService), D = S.useMemo(() => {
    const g = /* @__PURE__ */ new Map();
    for (const P of A) g.set(P.id, mi(P.body));
    return g;
  }, [A]), _ = S.useMemo(() => {
    const g = /* @__PURE__ */ new Map();
    for (const P of U)
      for (const H of P.attached)
        if (H.source === "named" && H.name) {
          const Y = R.find((Z) => Z.name === H.name);
          if (Y) {
            const Z = g.get(Y.id) ?? [];
            Z.push(P), g.set(Y.id, Z);
          }
        }
    return g;
  }, [U, R]), O = S.useMemo(() => {
    const g = /* @__PURE__ */ new Set();
    for (const P of _.values()) for (const H of P) g.add(H.id);
    return g;
  }, [_]), Q = U.filter((g) => !O.has(g.id)), K = e.find((g) => /^readme\.md$/i.test(g.path.replace(/^.*\//, ""))), J = e.find((g) => /^ballerina\.toml$/i.test(g.path.replace(/^.*\//, ""))), je = K ? B.filter((g) => g.path !== K.path) : B, ee = U.length === 0 && R.length === 0 && A.length === 0 && B.length === 0, ie = S.useRef(new Set(n.filter((g) => g.collapsed).map((g) => g.id))), fe = S.useRef(new Set(n.filter((g) => g.hidden).map((g) => g.id))), xt = S.useRef(new Map(n.filter((g) => g.orientation).map((g) => [g.id, g.orientation]))), [vr, Pt] = S.useState(0), Ei = n.map((g) => `${g.id}:${g.collapsed ?? 0}:${g.hidden ?? 0}:${g.orientation ?? ""}`).join("|"), uc = S.useRef("");
  uc.current !== Ei && (uc.current = Ei, ie.current = new Set(n.filter((g) => g.collapsed).map((g) => g.id)), fe.current = new Set(n.filter((g) => g.hidden).map((g) => g.id)), xt.current = new Map(n.filter((g) => g.orientation).map((g) => [g.id, g.orientation])));
  const [Rt, zi] = S.useState(null), ln = S.useRef(null), dc = S.useCallback((g) => {
    ln.current && clearTimeout(ln.current), zi(g), ln.current = setTimeout(() => {
      zi(null), ln.current = null;
    }, 5e3);
  }, []), an = S.useRef(null), _t = S.useMemo(() => {
    const g = [];
    J && g.push("project:Ballerina.toml");
    for (const P of R) g.push(P.id);
    for (const P of Q) g.push(P.id);
    for (const P of M) g.push(P.id);
    for (const P of B) g.push(P.id);
    return g.push("meta:whats-next"), g;
  }, [J, R, Q, M, B]), Ye = S.useMemo(() => {
    const g = new Map(n.map((H) => [H.id, { x: H.x, y: H.y }])), P = /* @__PURE__ */ new Map();
    return _t.forEach((H, Y) => {
      P.set(H, g.get(H) ?? Lr(Y));
    }), P;
  }, [_t, n]), [ps, fc] = S.useState(/* @__PURE__ */ new Map()), hs = S.useMemo(() => {
    if (ps.size === 0) return Ye;
    const g = new Map(Ye);
    for (const [P, H] of ps) g.set(P, H);
    return g;
  }, [Ye, ps]), ct = S.useCallback((g, P, H) => {
    if (!r) return;
    const Y = H ?? Ye, Z = _t.map((oe, $e) => {
      const De = Y.get(oe) ?? Lr($e);
      return {
        id: oe,
        x: De.x,
        y: De.y,
        collapsed: g.has(oe) || void 0,
        hidden: P.has(oe) || void 0,
        orientation: xt.current.get(oe)
      };
    });
    r(Z);
  }, [r, _t, Ye]), $h = S.useCallback((g, P, H) => {
    fc((Z) => {
      if (!Z.has(g)) return Z;
      const oe = new Map(Z);
      return oe.delete(g), oe;
    });
    const Y = new Map(Ye);
    Y.set(g, { x: P, y: H }), ct(ie.current, fe.current, Y);
  }, [ct, Ye]), Ph = S.useCallback((g, P, H) => {
    fc((Y) => {
      const Z = Y.get(g);
      if (Z && Z.x === P && Z.y === H) return Y;
      const oe = new Map(Y);
      return oe.set(g, { x: P, y: H }), oe;
    });
  }, []), Rh = S.useCallback((g, P) => {
    const H = new Set(ie.current);
    P ? H.add(g) : H.delete(g), ie.current = H, Pt((Y) => Y + 1), ct(H, fe.current);
  }, [ct]), _h = S.useCallback((g) => {
    const P = new Set(fe.current);
    P.add(g), fe.current = P, Pt((H) => H + 1), zi((H) => H === g ? null : H), ct(ie.current, P);
  }, [ct]), Ah = S.useCallback((g) => {
    const P = new Set(fe.current);
    P.delete(g), fe.current = P, Pt((H) => H + 1), zi(null), ln.current && (clearTimeout(ln.current), ln.current = null), ct(ie.current, P);
  }, [ct]), Ih = S.useCallback((g, P) => {
    const H = new Map(xt.current);
    P === "ltr" ? H.delete(g) : H.set(g, P), xt.current = H, Pt((Y) => Y + 1), ct(ie.current, fe.current);
  }, [ct]), pc = S.useCallback((g) => {
    const P = Ye.get(g);
    !P || !an.current || an.current.scrollTo({ left: Math.max(0, P.x * f - 80), top: Math.max(0, P.y * f - 80), behavior: "smooth" });
  }, [Ye, f]), Dh = S.useCallback(() => {
    if (!an.current || Ye.size === 0) return;
    const g = _t.filter((Oe) => !fe.current.has(Oe));
    if (g.length === 0) return;
    const P = g.map((Oe, Bh) => Ye.get(Oe) ?? Lr(Bh)), H = Math.min(...P.map((Oe) => Oe.x)), Y = Math.min(...P.map((Oe) => Oe.y)), Z = Math.max(...P.map((Oe) => Oe.x + 320)), oe = Math.max(...P.map((Oe) => Oe.y + 220)), $e = an.current, De = $e.clientWidth - 32, le = $e.clientHeight - 36 - 32, bs = Math.min(3, Math.max(0.2, Math.min(De / (Z - H), le / (oe - Y)))), Tn = parseFloat(bs.toFixed(2));
    p(Tn), o == null || o(Tn), setTimeout(() => {
      $e.scrollTo({ left: Math.max(0, H * Tn - 16), top: Math.max(0, Y * Tn - 16), behavior: "smooth" });
    }, 50);
  }, [Ye, _t, o]), Oh = S.useCallback((g, P) => {
    P && dc(g), pc(g);
  }, [dc, pc]), Fh = S.useMemo(() => {
    const g = [], P = dn("project-toml");
    J && g.push({ id: "project:Ballerina.toml", label: (P == null ? void 0 : P.navLabel(J)) ?? "⚙️ Project Configuration", category: (P == null ? void 0 : P.navCategory) ?? "Project", hidden: fe.current.has("project:Ballerina.toml") });
    const H = dn("listener");
    for (const le of R) g.push({ id: le.id, label: (H == null ? void 0 : H.navLabel(le)) ?? `🔊 ${le.name ?? "listener"}`, category: (H == null ? void 0 : H.navCategory) ?? "Listeners", hidden: fe.current.has(le.id) });
    const Y = dn("service");
    for (const le of Q) g.push({ id: le.id, label: (Y == null ? void 0 : Y.navLabel(le)) ?? `🔌 /${le.basePath}`, category: (Y == null ? void 0 : Y.navCategory) ?? "Services", hidden: fe.current.has(le.id) });
    const Z = dn("function");
    for (const le of M) g.push({ id: le.id, label: (Z == null ? void 0 : Z.navLabel(le)) ?? `⚙️ ${le.name}`, category: (Z == null ? void 0 : Z.navCategory) ?? "Business Logic", hidden: fe.current.has(le.id) });
    const oe = dn("doc");
    for (const le of je) g.push({ id: le.id, label: (oe == null ? void 0 : oe.navLabel(le)) ?? `📄 ${le.title}`, category: (oe == null ? void 0 : oe.navCategory) ?? "Docs", hidden: fe.current.has(le.id) });
    const $e = dn("readme");
    K && g.push({ id: `doc:${K.path}`, label: ($e == null ? void 0 : $e.navLabel(K)) ?? `📖 ${K.path.replace(/^.*\//, "")}`, category: ($e == null ? void 0 : $e.navCategory) ?? "Docs", hidden: fe.current.has(`doc:${K.path}`) });
    const De = dn("whats-next");
    return g.push({ id: "meta:whats-next", label: (De == null ? void 0 : De.navLabel(null)) ?? "💡 Whats Next", category: (De == null ? void 0 : De.navCategory) ?? "Meta", hidden: fe.current.has("meta:whats-next") }), g;
  }, [J, R, Q, M, je, K, vr]), [ut, ms] = S.useState(null), [hc, yr] = S.useState(!1), ji = S.useMemo(
    () => (W == null ? void 0 : W.getNativeBindingCapabilities()) ?? [],
    [W]
  ), Wh = (g, P) => {
    !t || !(ut != null && ut.desc.addWizard) || (t(ut.desc.addWizard.stubGenerator(e, g, P)), ms(null));
  }, mc = S.useMemo(
    () => v1().filter((g) => g.addWizard).map((g) => ({
      kind: g.kind,
      buttonLabel: g.addWizard.buttonLabel,
      buttonTooltip: g.addWizard.buttonTooltip,
      onAdd: t ? () => ms({ desc: g }) : void 0
    })),
    // Registry is stable at runtime — only re-build when onFilesChange identity changes.
    // eslint-disable-next-line react-hooks/exhaustive-deps
    [t]
  ), pe = ut == null ? void 0 : ut.desc.addWizard, gc = S.useMemo(() => {
    if (!(pe != null && pe.showDestination)) return [];
    const g = e.filter((H) => /\.bal$/i.test(H.path)).map((H) => H.path), P = "function.bal";
    return g.includes(P) ? [P, ...g.filter((H) => H !== P)] : [P, ...g];
  }, [pe == null ? void 0 : pe.showDestination, e]), vc = S.useMemo(() => {
    const g = e.filter((H) => /\.bal$/i.test(H.path)).map((H) => H.path), P = g.includes("functions.bal") ? "functions.bal" : g.includes("main.bal") ? "main.bal" : g[0];
    return P ? [P, ...g.filter((H) => H !== P)] : ["main.bal"];
  }, [e]), yc = S.useCallback(async (g) => {
    if (!W) return;
    const P = await W.createNativeBinding(g);
    yr(!1), W.openNativeBindingSource(P.nativeSourcePath);
  }, [W]), Ni = pe ? {
    title: pe.dialogTitle,
    label: pe.inputLabel,
    labelExample: pe.inputMode === "describe" && pe.placeholder ? `e.g. ${pe.placeholder}` : void 0,
    defaultValue: pe.computeDefault && pe.computeDefault(e) || pe.defaultValue,
    placeholder: pe.placeholder,
    inputMode: pe.inputMode,
    existingNames: (ut == null ? void 0 : ut.desc.kind) === "function" ? S1(e) : [],
    namingHelp: pe.inputMode === "describe" ? `Keep it short and descriptive. Use lowercase words separated by spaces — they'll become camelCase automatically. Avoid abbreviations. Numbers are OK at the end (e.g. "step 2"). Special characters will be escaped.` : void 0,
    namingHelpTitle: pe.inputMode === "describe" ? "Naming best practices" : void 0,
    destinationFiles: gc,
    defaultDestination: gc[0],
    destinationHelp: pe.showDestination ? "Select the file to which this function will be added. By default, it will be added to function.bal. If you want to organize your code, you can do so from the Source View." : void 0,
    onConfirm: Wh,
    onCancel: () => ms(null)
  } : null, cn = { onDragEnd: $h, onDrag: Ph, onCollapse: Rh, onOrientationChange: Ih, onHide: _h, onShow: Ah };
  if (ee)
    return /* @__PURE__ */ u.jsxs("div", { style: { ...Xu, position: "relative" }, children: [
      /* @__PURE__ */ u.jsxs("div", { style: { ...l0, justifyContent: "center", paddingTop: 16, padding: 24 }, children: [
        J && /* @__PURE__ */ u.jsx(Yu, { file: J }),
        K && /* @__PURE__ */ u.jsx(qu, { file: K }),
        /* @__PURE__ */ u.jsx(
          Gu,
          {
            wizards: mc,
            nativeCapabilities: ji,
            onAddNativeBinding: W ? () => yr(!0) : void 0
          }
        )
      ] }),
      /* @__PURE__ */ u.jsx(Qu, {}),
      Ni && /* @__PURE__ */ u.jsx(Ku, { ...Ni }),
      hc && W && /* @__PURE__ */ u.jsx(
        od,
        {
          capabilities: ji,
          destinationFiles: vc,
          onConfirm: yc,
          onCancel: () => yr(!1)
        }
      )
    ] });
  const gs = Math.max(
    ..._t.map((g, P) => (hs.get(g) ?? Lr(P)).y + 240),
    700
  ), vs = Math.max(
    ..._t.map((g, P) => (hs.get(g) ?? Lr(P)).x + fh),
    1e3
  ), wt = (g) => hs.get(g) ?? { x: 0, y: 0 }, kt = (g) => !fe.current.has(g) || Rt === g, ys = xt.current, bc = new Map(A.map((g) => [g.id, g.ownerService ?? g.id])), xc = F.edges.filter((g) => g.kind === "call").map((g) => ({
    id: `${g.from}->${g.to}`,
    fromFunction: g.from,
    statementIndex: g.statementIndex,
    from: bc.get(g.from),
    to: bc.get(g.to)
  })).filter(
    (g) => !!(g.from && g.to && g.from !== g.to && kt(g.from) && kt(g.to))
  );
  return /* @__PURE__ */ u.jsxs("div", { style: { ...Xu, padding: 0, overflow: "hidden", display: "flex", flexDirection: "column" }, children: [
    /* @__PURE__ */ u.jsxs("div", { style: p0, children: [
      /* @__PURE__ */ u.jsx(L1, { items: Fh, onNavigate: Oh }),
      /* @__PURE__ */ u.jsx("div", { style: { flex: 1 } }),
      /* @__PURE__ */ u.jsx("button", { type: "button", style: Xi, onClick: k, title: c.zoomOut, children: a.zoomOut }),
      /* @__PURE__ */ u.jsxs("div", { ref: h, style: { position: "relative" }, children: [
        /* @__PURE__ */ u.jsxs(
          "button",
          {
            type: "button",
            style: { ...Xi, minWidth: 44, textAlign: "center", fontVariantNumeric: "tabular-nums", cursor: "pointer" },
            onClick: () => d((g) => !g),
            title: "Choose zoom level",
            children: [
              Math.round(f * 100),
              "%"
            ]
          }
        ),
        N && /* @__PURE__ */ u.jsx("div", { style: {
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
        }, children: y.map((g) => /* @__PURE__ */ u.jsxs(
          "button",
          {
            type: "button",
            style: { display: "block", width: "100%", padding: "5px 14px", background: f === g ? "var(--bviz-surface-alt)" : "transparent", border: "none", textAlign: "left", cursor: "pointer", color: "var(--bviz-ink)", fontFamily: "inherit", fontSize: 12, fontWeight: f === g ? 700 : 400 },
            onClick: () => {
              v(g), d(!1);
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
      /* @__PURE__ */ u.jsx("button", { type: "button", style: Xi, onClick: C, title: c.zoomIn, children: a.zoomIn }),
      /* @__PURE__ */ u.jsx("button", { type: "button", style: Xi, onClick: Dh, title: c.fitToScreen, children: a.fitToScreen }),
      s && /* @__PURE__ */ u.jsx(s0, { style: { marginLeft: 8 } })
    ] }),
    /* @__PURE__ */ u.jsx(
      "div",
      {
        ref: an,
        style: { flex: 1, overflow: "auto", position: "relative", padding: 24, cursor: w ? "grabbing" : "grab" },
        onPointerDown: b,
        onPointerMove: z,
        onPointerUp: $,
        onPointerCancel: $,
        onWheel: T,
        children: /* @__PURE__ */ u.jsxs("div", { style: {
          position: "relative",
          minHeight: gs * f,
          minWidth: vs * f,
          transform: `scale(${f})`,
          transformOrigin: "top left"
        }, children: [
          J && kt("project:Ballerina.toml") && (() => {
            const g = "project:Ballerina.toml", P = wt(g);
            return /* @__PURE__ */ u.jsx(
              fn,
              {
                nodeId: g,
                x: P.x,
                y: P.y,
                label: "⚙️ Project Configuration",
                initialCollapsed: ie.current.has(g),
                isPeeking: Rt === g,
                canDelete: !1,
                accentColor: "#1976d2",
                ...cn,
                children: /* @__PURE__ */ u.jsx(Yu, { file: J, compact: !0 })
              },
              g
            );
          })(),
          R.map((g) => {
            if (!kt(g.id)) return null;
            const P = wt(g.id), H = _.get(g.id) ?? [];
            return /* @__PURE__ */ u.jsx(
              fn,
              {
                nodeId: g.id,
                x: P.x,
                y: P.y,
                label: `🔊 ${g.name ?? "listener"}`,
                initialCollapsed: ie.current.has(g.id),
                isPeeking: Rt === g.id,
                accentColor: "var(--bviz-accent)",
                ...cn,
                children: /* @__PURE__ */ u.jsxs("div", { style: a0, children: [
                  /* @__PURE__ */ u.jsx(D1, { node: g, compact: !0 }),
                  H.length > 0 && /* @__PURE__ */ u.jsxs(u.Fragment, { children: [
                    /* @__PURE__ */ u.jsx("div", { style: c0, children: /* @__PURE__ */ u.jsxs("div", { style: u0, children: [
                      /* @__PURE__ */ u.jsx("div", { style: d0 }),
                      /* @__PURE__ */ u.jsx("div", { style: f0 })
                    ] }) }),
                    /* @__PURE__ */ u.jsx("div", { style: { display: "flex", flexDirection: "column", gap: 16 }, children: H.map((Y) => /* @__PURE__ */ u.jsx(Zu, { node: Y, methods: j.get(Y.id) ?? [], compact: !0 }, Y.id)) })
                  ] })
                ] })
              },
              g.id
            );
          }),
          Q.map((g) => {
            if (!kt(g.id)) return null;
            const P = wt(g.id);
            return /* @__PURE__ */ u.jsx(
              fn,
              {
                nodeId: g.id,
                x: P.x,
                y: P.y,
                label: `🔌 /${g.basePath}`,
                initialCollapsed: ie.current.has(g.id),
                isPeeking: Rt === g.id,
                accentColor: "var(--bviz-accent)",
                ...cn,
                children: /* @__PURE__ */ u.jsx(Zu, { node: g, methods: j.get(g.id) ?? [], compact: !0 })
              },
              g.id
            );
          }),
          M.map((g) => {
            if (!kt(g.id)) return null;
            const P = wt(g.id), H = Js(ys, g.id);
            return /* @__PURE__ */ u.jsx(
              fn,
              {
                nodeId: g.id,
                x: P.x,
                y: P.y,
                label: j0(g),
                initialCollapsed: ie.current.has(g.id),
                isPeeking: Rt === g.id,
                orientation: g.external ? void 0 : H,
                ...cn,
                children: /* @__PURE__ */ u.jsx(
                  Y1,
                  {
                    node: g,
                    statements: D.get(g.id) ?? [],
                    compact: !0,
                    orientation: H,
                    onOpenNativeSource: W ? (Y) => W.openNativeBindingSource(Y) : void 0
                  }
                )
              },
              g.id
            );
          }),
          je.map((g) => {
            if (!kt(g.id)) return null;
            const P = wt(g.id);
            return /* @__PURE__ */ u.jsx(
              fn,
              {
                nodeId: g.id,
                x: P.x,
                y: P.y,
                label: `📄 ${g.title}`,
                initialCollapsed: ie.current.has(g.id),
                isPeeking: Rt === g.id,
                accentColor: "#c8a000",
                ...cn,
                children: /* @__PURE__ */ u.jsx(e0, { node: g, compact: !0 })
              },
              g.id
            );
          }),
          K && (() => {
            const g = `doc:${K.path}`;
            if (!kt(g)) return null;
            const P = wt(g);
            return /* @__PURE__ */ u.jsx(
              fn,
              {
                nodeId: g,
                x: P.x,
                y: P.y,
                label: `📖 ${K.path.replace(/^.*\//, "")}`,
                initialCollapsed: ie.current.has(g),
                isPeeking: Rt === g,
                accentColor: "#c8a000",
                ...cn,
                children: /* @__PURE__ */ u.jsx(qu, { file: K, compact: !0 })
              },
              g
            );
          })(),
          (() => {
            const g = "meta:whats-next";
            if (!kt(g)) return null;
            const P = wt(g);
            return /* @__PURE__ */ u.jsx(
              fn,
              {
                nodeId: g,
                x: P.x,
                y: P.y,
                label: "💡 Whats Next",
                initialCollapsed: ie.current.has(g),
                isPeeking: Rt === g,
                canDelete: !1,
                accentColor: "#43a047",
                ...cn,
                children: /* @__PURE__ */ u.jsx(
                  Gu,
                  {
                    wizards: mc,
                    nativeCapabilities: ji,
                    onAddNativeBinding: W ? () => yr(!0) : void 0,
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
              width: vs,
              height: gs,
              viewBox: `0 0 ${vs} ${gs}`,
              style: { position: "absolute", inset: 0, overflow: "visible", pointerEvents: "none", zIndex: 20 },
              "aria-hidden": "true",
              children: [
                /* @__PURE__ */ u.jsxs("defs", { children: [
                  /* @__PURE__ */ u.jsx("marker", { id: "bviz-call-arrow", viewBox: "0 0 8 8", refX: "7", refY: "4", markerWidth: "7", markerHeight: "7", orient: "auto", children: /* @__PURE__ */ u.jsx("path", { d: "M 0 0 L 8 4 L 0 8 z", fill: "#7c8aa5" }) }),
                  /* @__PURE__ */ u.jsx("marker", { id: "bviz-call-return-arrow", viewBox: "0 0 8 8", refX: "7", refY: "4", markerWidth: "6", markerHeight: "6", orient: "auto", children: /* @__PURE__ */ u.jsx("path", { d: "M 0 0 L 8 4 L 0 8 z", fill: "#c1cad8" }) })
                ] }),
                xc.map((g) => {
                  const P = wt(g.from), H = wt(g.to), Y = Js(ys, g.fromFunction), Z = Js(ys, g.to), oe = C0(P, D.get(g.fromFunction) ?? [], g.statementIndex, H, Y), $e = E0(H, oe, Z), De = rd(oe, $e), le = z0(H, Z), [bs, Tn] = S0(le, oe, k0), Oe = rd(bs, Tn);
                  return /* @__PURE__ */ u.jsxs("g", { children: [
                    /* @__PURE__ */ u.jsx(
                      "path",
                      {
                        d: De,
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
                  ] }, g.id);
                })
              ]
            }
          )
        ] })
      }
    ),
    /* @__PURE__ */ u.jsx(Qu, {}),
    Ni && /* @__PURE__ */ u.jsx(Ku, { ...Ni }),
    hc && W && /* @__PURE__ */ u.jsx(
      od,
      {
        capabilities: ji,
        destinationFiles: vc,
        onConfirm: yc,
        onCancel: () => yr(!1)
      }
    )
  ] });
}
const L0 = "demo/app", Uo = "main.bal";
let el = null;
function Vo() {
  return el || (el = Zp()), el;
}
function Ko(e, t) {
  const n = Ho(e.open(L0, JSON.stringify({ [Uo]: t })));
  if ("error" in n) return n.error;
  const i = JSON.parse(e.notifications()).filter((o) => o.method === "diagnostics" && o.params.file === Uo);
  return i.length ? i[i.length - 1].params.diagnostics : [];
}
const T0 = [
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
function $0(e, t) {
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
  for (const a of T0)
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
const P0 = {
  async helpers(e, t, n) {
    const r = await Vo();
    if (!r) return { helpers: [] };
    const i = Ko(r, e);
    if (!Array.isArray(i)) throw new Error(i.message);
    const o = Ho(r.handle("editor.helpers", JSON.stringify({ file: Uo, lines: t, fixes: n })));
    if ("error" in o) throw new Error(o.error.message);
    return o.result;
  },
  async query(e, t, n) {
    const r = await Vo();
    if (!r) throw new Error("the engine wasm failed to load");
    const i = Ko(r, e);
    if (!Array.isArray(i)) throw new Error(i.message);
    const o = Ho(r.handle(t, JSON.stringify({ ...n, file: Uo })));
    if ("error" in o) throw new Error(o.error.message);
    return o.result;
  }
};
async function ph(e) {
  const t = await Vo();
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
    const n = Ko(t, e);
    if (!Array.isArray(n))
      return { valid: !1, errors: [], errorCount: 0, warningCount: 0, semanticRan: !1, loadError: n.message };
    const r = n.map(_0), i = $0(e, r), o = i.filter((l) => l.severity === "error").length, s = i.filter((l) => l.severity === "warning").length;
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
  const t = await Vo();
  if (!t)
    return { output: "", error: null, loadError: "Interpreter not available (engine WASM failed to load)." };
  try {
    const n = Ko(t, e);
    if (!Array.isArray(n)) return { output: "", error: n.message };
    const r = Ho(t.handle("program.run", JSON.stringify({ timeoutMs: 1e4 })));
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
function ld(e, t) {
  (t == null || t > e.length) && (t = e.length);
  for (var n = 0, r = Array(t); n < t; n++) r[n] = e[n];
  return r;
}
function A0(e) {
  if (Array.isArray(e)) return e;
}
function I0(e, t, n) {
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
      I0(e, r, n[r]);
    }) : Object.getOwnPropertyDescriptors ? Object.defineProperties(e, Object.getOwnPropertyDescriptors(n)) : ad(Object(n)).forEach(function(r) {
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
  return A0(e) || D0(e, t) || V0(e, t) || O0();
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
    if (typeof e == "string") return ld(e, t);
    var n = {}.toString.call(e).slice(8, -1);
    return n === "Object" && e.constructor && (n = e.constructor.name), n === "Map" || n === "Set" ? Array.from(e) : n === "Arguments" || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(n) ? ld(e, t) : void 0;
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
      K0(e, r, n[r]);
    }) : Object.getOwnPropertyDescriptors ? Object.defineProperties(e, Object.getOwnPropertyDescriptors(n)) : ud(Object(n)).forEach(function(r) {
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
function Dr(e) {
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
function Qo(e) {
  return {}.toString.call(e).includes("Object");
}
function Y0(e) {
  return !Object.keys(e).length;
}
function vi(e) {
  return typeof e == "function";
}
function q0(e, t) {
  return Object.prototype.hasOwnProperty.call(e, t);
}
function G0(e, t) {
  return Qo(t) || Zt("changeType"), Object.keys(t).some(function(n) {
    return !q0(e, n);
  }) && Zt("changeField"), t;
}
function Z0(e) {
  vi(e) || Zt("selectorType");
}
function X0(e) {
  vi(e) || Qo(e) || Zt("handlerType"), Qo(e) && Object.values(e).some(function(t) {
    return !vi(t);
  }) && Zt("handlersType");
}
function J0(e) {
  e || Zt("initialIsRequired"), Qo(e) || Zt("initialType"), Y0(e) && Zt("initialContent");
}
function eb(e, t) {
  throw new Error(e[t] || e.default);
}
var tb = {
  initialIsRequired: "initial state is required",
  initialType: "initial state should be an object",
  initialContent: "initial state shouldn't be an empty object",
  handlerType: "handler should be an object or a function",
  handlersType: "all handlers should be a functions",
  selectorType: "selector should be a function",
  changeType: "provided value of changes should be an object",
  changeField: 'it seams you want to change a field in the state which is not specified in the "initial" state',
  default: "an unknown error accured in `state-local` package"
}, Zt = Dr(eb)(tb), eo = {
  changes: G0,
  selector: Z0,
  handler: X0,
  initial: J0
};
function nb(e) {
  var t = arguments.length > 1 && arguments[1] !== void 0 ? arguments[1] : {};
  eo.initial(e), eo.handler(t);
  var n = {
    current: e
  }, r = Dr(ob)(n, t), i = Dr(ib)(n), o = Dr(eo.changes)(e), s = Dr(rb)(n);
  function l() {
    var c = arguments.length > 0 && arguments[0] !== void 0 ? arguments[0] : function(f) {
      return f;
    };
    return eo.selector(c), c(n.current);
  }
  function a(c) {
    Q0(r, i, o, s)(c);
  }
  return [l, a];
}
function rb(e, t) {
  return vi(t) ? t(e.current) : t;
}
function ib(e, t) {
  return e.current = dd(dd({}, e.current), t), t;
}
function ob(e, t, n) {
  return vi(t) ? t(e.current) : Object.keys(n).forEach(function(r) {
    var i;
    return (i = t[r]) === null || i === void 0 ? void 0 : i.call(t, e.current[r]);
  }), n;
}
var sb = {
  create: nb
}, lb = {
  paths: {
    vs: "https://cdn.jsdelivr.net/npm/monaco-editor@0.55.1/min/vs"
  }
};
function ab(e) {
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
function cb(e) {
  return {}.toString.call(e).includes("Object");
}
function ub(e) {
  return e || fd("configIsRequired"), cb(e) || fd("configType"), e.urls ? (db(), {
    paths: {
      vs: e.urls.monacoBase
    }
  }) : e;
}
function db() {
  console.warn(hh.deprecation);
}
function fb(e, t) {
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
}, fd = ab(fb)(hh), pb = {
  config: ub
}, hb = function() {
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
  }), cd(cd({}, e), t);
}
var mb = {
  type: "cancelation",
  msg: "operation is manually canceled"
};
function tl(e) {
  var t = !1, n = new Promise(function(r, i) {
    e.then(function(o) {
      return t ? i(mb) : r(o);
    }), e.catch(i);
  });
  return n.cancel = function() {
    return t = !0;
  }, n;
}
var gb = ["monaco"], vb = sb.create({
  config: lb,
  isInitialized: !1,
  resolve: null,
  reject: null,
  monaco: null
}), gh = B0(vb, 2), Ci = gh[0], fs = gh[1];
function yb(e) {
  var t = pb.config(e), n = t.monaco, r = F0(t, gb);
  fs(function(i) {
    return {
      config: mh(i.config, r),
      monaco: n
    };
  });
}
function bb() {
  var e = Ci(function(t) {
    var n = t.monaco, r = t.isInitialized, i = t.resolve;
    return {
      monaco: n,
      isInitialized: r,
      resolve: i
    };
  });
  if (!e.isInitialized) {
    if (fs({
      isInitialized: !0
    }), e.monaco)
      return e.resolve(e.monaco), tl(nl);
    if (window.monaco && window.monaco.editor)
      return vh(window.monaco), e.resolve(window.monaco), tl(nl);
    hb(xb, kb)(Sb);
  }
  return tl(nl);
}
function xb(e) {
  return document.body.appendChild(e);
}
function wb(e) {
  var t = document.createElement("script");
  return e && (t.src = e), t;
}
function kb(e) {
  var t = Ci(function(r) {
    var i = r.config, o = r.reject;
    return {
      config: i,
      reject: o
    };
  }), n = wb("".concat(t.config.paths.vs, "/loader.js"));
  return n.onload = function() {
    return e();
  }, n.onerror = t.reject, n;
}
function Sb() {
  var e = Ci(function(n) {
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
  Ci().monaco || fs({
    monaco: e
  });
}
function Cb() {
  return Ci(function(e) {
    var t = e.monaco;
    return t;
  });
}
var nl = new Promise(function(e, t) {
  return fs({
    resolve: e,
    reject: t
  });
}), yh = {
  config: yb,
  init: bb,
  __getMonacoInstance: Cb
}, Eb = { wrapper: { display: "flex", position: "relative", textAlign: "initial" }, fullWidth: { width: "100%" }, hide: { display: "none" } }, rl = Eb, zb = { container: { display: "flex", height: "100%", width: "100%", justifyContent: "center", alignItems: "center" } }, jb = zb;
function Nb({ children: e }) {
  return qn.createElement("div", { style: jb.container }, e);
}
var Mb = Nb, Lb = Mb;
function Tb({ width: e, height: t, isEditorReady: n, loading: r, _ref: i, className: o, wrapperProps: s }) {
  return qn.createElement("section", { style: { ...rl.wrapper, width: e, height: t }, ...s }, !n && qn.createElement(Lb, null, r), qn.createElement("div", { ref: i, style: { ...rl.fullWidth, ...!n && rl.hide }, className: o }));
}
var $b = Tb, bh = S.memo($b);
function Pb(e) {
  S.useEffect(e, []);
}
var xh = Pb;
function Rb(e, t, n = !0) {
  let r = S.useRef(!0);
  S.useEffect(r.current || !n ? () => {
    r.current = !1;
  } : e, t);
}
var Be = Rb;
function qr() {
}
function Yn(e, t, n, r) {
  return _b(e, r) || Ab(e, t, n, r);
}
function _b(e, t) {
  return e.editor.getModel(wh(e, t));
}
function Ab(e, t, n, r) {
  return e.editor.createModel(t, n, r ? wh(e, r) : void 0);
}
function wh(e, t) {
  return e.Uri.parse(t);
}
function Ib({ original: e, modified: t, language: n, originalLanguage: r, modifiedLanguage: i, originalModelPath: o, modifiedModelPath: s, keepCurrentOriginalModel: l = !1, keepCurrentModifiedModel: a = !1, theme: c = "light", loading: f = "Loading...", options: p = {}, height: m = "100%", width: v = "100%", className: C, wrapperProps: k = {}, beforeMount: N = qr, onMount: d = qr }) {
  let [h, y] = S.useState(!1), [E, w] = S.useState(!0), x = S.useRef(null), b = S.useRef(null), z = S.useRef(null), $ = S.useRef(d), T = S.useRef(N), F = S.useRef(!1);
  xh(() => {
    let R = yh.init();
    return R.then((A) => (b.current = A) && w(!1)).catch((A) => (A == null ? void 0 : A.type) !== "cancelation" && console.error("Monaco initialization: error:", A)), () => x.current ? U() : R.cancel();
  }), Be(() => {
    if (x.current && b.current) {
      let R = x.current.getOriginalEditor(), A = Yn(b.current, e || "", r || n || "text", o || "");
      A !== R.getModel() && R.setModel(A);
    }
  }, [o], h), Be(() => {
    if (x.current && b.current) {
      let R = x.current.getModifiedEditor(), A = Yn(b.current, t || "", i || n || "text", s || "");
      A !== R.getModel() && R.setModel(A);
    }
  }, [s], h), Be(() => {
    let R = x.current.getModifiedEditor();
    R.getOption(b.current.editor.EditorOption.readOnly) ? R.setValue(t || "") : t !== R.getValue() && (R.executeEdits("", [{ range: R.getModel().getFullModelRange(), text: t || "", forceMoveMarkers: !0 }]), R.pushUndoStop());
  }, [t], h), Be(() => {
    var R, A;
    (A = (R = x.current) == null ? void 0 : R.getModel()) == null || A.original.setValue(e || "");
  }, [e], h), Be(() => {
    let { original: R, modified: A } = x.current.getModel();
    b.current.editor.setModelLanguage(R, r || n || "text"), b.current.editor.setModelLanguage(A, i || n || "text");
  }, [n, r, i], h), Be(() => {
    var R;
    (R = b.current) == null || R.editor.setTheme(c);
  }, [c], h), Be(() => {
    var R;
    (R = x.current) == null || R.updateOptions(p);
  }, [p], h);
  let L = S.useCallback(() => {
    var B;
    if (!b.current) return;
    T.current(b.current);
    let R = Yn(b.current, e || "", r || n || "text", o || ""), A = Yn(b.current, t || "", i || n || "text", s || "");
    (B = x.current) == null || B.setModel({ original: R, modified: A });
  }, [n, t, i, e, r, o, s]), W = S.useCallback(() => {
    var R;
    !F.current && z.current && (x.current = b.current.editor.createDiffEditor(z.current, { automaticLayout: !0, ...p }), L(), (R = b.current) == null || R.editor.setTheme(c), y(!0), F.current = !0);
  }, [p, c, L]);
  S.useEffect(() => {
    h && $.current(x.current, b.current);
  }, [h]), S.useEffect(() => {
    !E && !h && W();
  }, [E, h, W]);
  function U() {
    var A, B, j, M;
    let R = (A = x.current) == null ? void 0 : A.getModel();
    l || ((B = R == null ? void 0 : R.original) == null || B.dispose()), a || ((j = R == null ? void 0 : R.modified) == null || j.dispose()), (M = x.current) == null || M.dispose();
  }
  return qn.createElement(bh, { width: v, height: m, isEditorReady: h, loading: f, _ref: z, className: C, wrapperProps: k });
}
var Db = Ib;
S.memo(Db);
function Ob(e) {
  let t = S.useRef();
  return S.useEffect(() => {
    t.current = e;
  }, [e]), t.current;
}
var Fb = Ob, to = /* @__PURE__ */ new Map();
function Wb({ defaultValue: e, defaultLanguage: t, defaultPath: n, value: r, language: i, path: o, theme: s = "light", line: l, loading: a = "Loading...", options: c = {}, overrideServices: f = {}, saveViewState: p = !0, keepCurrentModel: m = !1, width: v = "100%", height: C = "100%", className: k, wrapperProps: N = {}, beforeMount: d = qr, onMount: h = qr, onChange: y, onValidate: E = qr }) {
  let [w, x] = S.useState(!1), [b, z] = S.useState(!0), $ = S.useRef(null), T = S.useRef(null), F = S.useRef(null), L = S.useRef(h), W = S.useRef(d), U = S.useRef(), R = S.useRef(r), A = Fb(o), B = S.useRef(!1), j = S.useRef(!1);
  xh(() => {
    let _ = yh.init();
    return _.then((O) => ($.current = O) && z(!1)).catch((O) => (O == null ? void 0 : O.type) !== "cancelation" && console.error("Monaco initialization: error:", O)), () => T.current ? D() : _.cancel();
  }), Be(() => {
    var O, Q, K, J;
    let _ = Yn($.current, e || r || "", t || i || "", o || n || "");
    _ !== ((O = T.current) == null ? void 0 : O.getModel()) && (p && to.set(A, (Q = T.current) == null ? void 0 : Q.saveViewState()), (K = T.current) == null || K.setModel(_), p && ((J = T.current) == null || J.restoreViewState(to.get(o))));
  }, [o], w), Be(() => {
    var _;
    (_ = T.current) == null || _.updateOptions(c);
  }, [c], w), Be(() => {
    !T.current || r === void 0 || (T.current.getOption($.current.editor.EditorOption.readOnly) ? T.current.setValue(r) : r !== T.current.getValue() && (j.current = !0, T.current.executeEdits("", [{ range: T.current.getModel().getFullModelRange(), text: r, forceMoveMarkers: !0 }]), T.current.pushUndoStop(), j.current = !1));
  }, [r], w), Be(() => {
    var O, Q;
    let _ = (O = T.current) == null ? void 0 : O.getModel();
    _ && i && ((Q = $.current) == null || Q.editor.setModelLanguage(_, i));
  }, [i], w), Be(() => {
    var _;
    l !== void 0 && ((_ = T.current) == null || _.revealLine(l));
  }, [l], w), Be(() => {
    var _;
    (_ = $.current) == null || _.editor.setTheme(s);
  }, [s], w);
  let M = S.useCallback(() => {
    var _;
    if (!(!F.current || !$.current) && !B.current) {
      W.current($.current);
      let O = o || n, Q = Yn($.current, r || e || "", t || i || "", O || "");
      T.current = (_ = $.current) == null ? void 0 : _.editor.create(F.current, { model: Q, automaticLayout: !0, ...c }, f), p && T.current.restoreViewState(to.get(O)), $.current.editor.setTheme(s), l !== void 0 && T.current.revealLine(l), x(!0), B.current = !0;
    }
  }, [e, t, n, r, i, o, c, f, p, s, l]);
  S.useEffect(() => {
    w && L.current(T.current, $.current);
  }, [w]), S.useEffect(() => {
    !b && !w && M();
  }, [b, w, M]), R.current = r, S.useEffect(() => {
    var _, O;
    w && y && ((_ = U.current) == null || _.dispose(), U.current = (O = T.current) == null ? void 0 : O.onDidChangeModelContent((Q) => {
      j.current || y(T.current.getValue(), Q);
    }));
  }, [w, y]), S.useEffect(() => {
    if (w) {
      let _ = $.current.editor.onDidChangeMarkers((O) => {
        var K;
        let Q = (K = T.current.getModel()) == null ? void 0 : K.uri;
        if (Q && O.find((J) => J.path === Q.path)) {
          let J = $.current.editor.getModelMarkers({ resource: Q });
          E == null || E(J);
        }
      });
      return () => {
        _ == null || _.dispose();
      };
    }
    return () => {
    };
  }, [w, E]);
  function D() {
    var _, O;
    (_ = U.current) == null || _.dispose(), m ? p && to.set(o, T.current.saveViewState()) : (O = T.current.getModel()) == null || O.dispose(), T.current.dispose();
  }
  return qn.createElement(bh, { width: v, height: C, isEditorReady: w, loading: a, _ref: F, className: k, wrapperProps: N });
}
var Bb = Wb, Hb = S.memo(Bb), Ub = Hb;
const kh = "nb.calls.quick";
function ac() {
  try {
    return localStorage.getItem(kh) === "1";
  } catch {
    return !1;
  }
}
function Vb(e) {
  try {
    localStorage.setItem(kh, e ? "1" : "0");
  } catch {
  }
}
function Sh(e) {
  return e.choices[0].template.replace("{args}", e.params.map((t) => t.value).join(", "));
}
const pd = "nb-call-style", Kb = `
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
  if (document.getElementById(pd)) return;
  const e = document.createElement("style");
  e.id = pd, e.textContent = Kb, document.head.appendChild(e);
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
  const c = t.params.map((y) => {
    const E = document.createElement("label"), w = document.createElement("span");
    w.textContent = `${y.name} `;
    const x = document.createElement("em");
    x.textContent = y.type, w.appendChild(x);
    const b = document.createElement("input");
    return b.value = y.value, b.dataset.param = y.name, b.spellcheck = !1, E.append(w, b), a.appendChild(E), b;
  }), f = () => t.choices[r].template.replace("{args}", c.map((y) => y.value).join(", ")), p = document.createElement("code");
  p.className = "nb-call-preview";
  const m = () => p.textContent = f(), v = () => {
    l.replaceChildren();
    const y = document.createElement("div");
    y.className = "nb-nav-sec nb-call-sec", y.textContent = "Use the result", l.appendChild(y), t.choices.forEach((E, w) => {
      const x = document.createElement("div");
      x.className = "nb-nav-item" + (w === r ? " nb-sel" : ""), x.setAttribute("role", "option"), x.setAttribute("aria-selected", String(w === r)), x.dataset.choice = E.id;
      const b = document.createElement("span");
      b.className = "nb-nav-name", b.textContent = E.label, x.appendChild(b), x.onmousedown = (z) => z.preventDefault(), x.onclick = () => {
        r = w, v(), m();
      }, l.appendChild(x);
    });
  }, C = document.createElement("label");
  C.className = "nb-call-quick";
  const k = document.createElement("input");
  k.type = "checkbox", k.checked = ac(), k.onchange = () => Vb(k.checked), C.append(k, " Write calls at once next time");
  const N = document.createElement("span");
  N.className = "nb-nav-help", N.textContent = "↑↓ use · Enter write · Esc back";
  const d = document.createElement("button");
  d.type = "button", d.className = "nb-call-write", d.textContent = "Write the call", d.onclick = () => n.onWrite(f()), e.replaceChildren(i, l, ...c.length ? [a] : [], p, d, C, N), v(), m(), a.oninput = m, e.tabIndex = -1, e.onkeydown = (y) => {
    y.key === "ArrowDown" || y.key === "ArrowUp" ? (y.preventDefault(), r = (r + (y.key === "ArrowDown" ? 1 : t.choices.length - 1)) % t.choices.length, v(), m()) : y.key === "Enter" ? (y.preventDefault(), n.onWrite(f())) : y.key === "Escape" && (y.preventDefault(), n.onBack());
  };
  const h = (y) => {
    e.contains(y.relatedTarget) || setTimeout(() => e.isConnected && e.dataset.step === "call" && !e.contains(document.activeElement) && n.onLeave(), 0);
  };
  oa.set(e, h), e.addEventListener("focusout", h), e.dataset.step = "call", (c[0] ?? e).focus();
}
function zh(e) {
  e.onkeydown = null;
  const t = oa.get(e);
  t && e.removeEventListener("focusout", t), oa.delete(e), delete e.dataset.step;
}
const oa = /* @__PURE__ */ new WeakMap(), hd = {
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
}, md = /[A-Za-z0-9_.?\[\]()']/, gd = { ArrowDown: 1, ArrowUp: -1, PageDown: 8, PageUp: -8, Home: -1 / 0, End: 1 / 0 };
function Qb(e, t, n) {
  return n === 0 ? 0 : t === 1 / 0 ? n - 1 : t === -1 / 0 ? 0 : Math.abs(t) === 1 ? (e + t + n) % n : Math.max(0, Math.min(n - 1, e + t));
}
function vd(e, t) {
  return t.map((n) => ({ kind: jh[e] ?? "local", section: e, label: n.name, detail: n.type, insert: n.path, fit: !!n.fit, value: n }));
}
function il(e, t) {
  return t.map((n) => ({ kind: jh[e] ?? "new", section: e, label: n.label, detail: n.detail, insert: n.insert, fit: !0, expected: n.expected, function: n.function }));
}
function Yb(e) {
  const t = e.detail.lastIndexOf(" returns ");
  return e.kind === "function" && t >= 0 ? e.detail.slice(t + 9) : e.detail;
}
function $r(e) {
  for (const t of [(n) => !!n.value && n.fit, (n) => {
    var r;
    return !!((r = n.value) != null && r.deeper);
  }, (n) => n.fit]) {
    const n = e.findIndex(t);
    if (n >= 0) return n;
  }
  return 0;
}
class Gr {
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
      for (; f > 0 && md.test(c[f - 1]); ) f--;
      this.position = { lineNumber: a.lineNumber, column: f + 1 }, this.replace = new n.Range(a.lineNumber, f + 1, a.lineNumber, a.column);
    }
    this.node = document.createElement("div"), this.node.className = "nb-nav", this.node.setAttribute("role", "listbox"), this.node.setAttribute("aria-label", "Expression helper"), this.node.onmousedown = (a) => {
      a.preventDefault(), a.stopPropagation();
    };
    const l = `nb-navigator-${++qb}`;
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
    const l = new Gr(t, n, r, i, o);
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
      ...f.groups.flatMap((C) => vd(C.name, C.entries)),
      ...il("New value", f.newValues ?? []),
      ...il("Literals", f.literals ?? []),
      ...il("Functions", f.functions ?? [])
    ], v = m.findIndex((C) => C.section === "Operators" && C.fit);
    return l.levels = [{ title: "", rows: m, selected: v >= 0 ? v : $r(m) }], t.addContentWidget(l.widget), l.typing ? await l.sync() : l.render(), l.closed ? null : (l.listen(), t.focus(), l);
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
    if ([...o].some((v) => !md.test(v))) return this.close();
    this.replace = { startLineNumber: n.lineNumber, startColumn: this.position.column, endLineNumber: n.lineNumber, endColumn: n.column };
    const s = o.lastIndexOf("."), l = s < 0 ? "" : o.slice(0, s).replace(/\?$/, ""), a = s < 0 ? o : o.slice(s + 1), c = (v) => v.replace(/\?\./g, ".").replace(/\?$/, ""), f = c(l);
    for (; this.levels.length > 1 && !(f === c(this.level().title) || f.startsWith(c(this.level().title) + ".")); ) this.levels.pop();
    for (; f && c(this.level().title) !== f; ) {
      const v = c(this.level().title), C = f.split(".").slice(0, v ? v.split(".").length + 1 : 1).join("."), k = this.level().rows.find((N) => N.value && c(N.value.path) === C);
      if (!((m = k == null ? void 0 : k.value) != null && m.expandable)) return this.close();
      if (await this.down(k), this.closed || c(this.level().title) !== C) return this.close();
    }
    this.filter = a;
    const p = this.level();
    if (p.selected = $r(this.visible()), this.visible().length === 0) return this.close();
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
      }), s = vd("", o.entries);
      this.levels.push({ title: n.path, rows: s, selected: $r(s) }), this.filter = "", this.render();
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
      if (ac()) return this.accept({ ...n, insert: Sh(o) });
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
    else if (gd[t.key] !== void 0 && !t.altKey)
      r.selected = Qb(r.selected, gd[t.key], n.length), this.render();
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
        this.filter = this.filter.slice(0, -1), r.selected = $r(this.visible()), this.render();
      else if (t.key.length === 1 && /[A-Za-z0-9_]/.test(t.key) && !t.metaKey && !t.ctrlKey && !t.altKey)
        this.filter += t.key, r.selected = $r(this.visible()), this.render();
      else
        return !1;
    }
    return !0;
  }
  /** The details pane: the selected row in full. */
  details(t) {
    var i, o;
    const n = Or("nb-nav-details");
    if (!t) return n;
    const r = hd[t.kind];
    return n.append(Fe("nb-nav-dkind", r.name)), n.append(yd(t.insert || t.label)), t.kind === "operator" ? n.append(pt("gives", t.detail)) : t.kind === "function" ? n.append(pt("signature", t.detail)) : t.detail && n.append(pt("type", t.detail)), t.fit ? n.append(pt("fits", `✓ a value of ${this.expected}`, "nb-fit")) : (i = t.value) != null && i.deeper ? n.append(pt("holds", `values that fit ${this.expected}: → to see them`)) : n.append(pt("fits", `no: ${this.expected} is expected here`, "nb-no-fit")), (o = t.value) != null && o.expandable && !t.value.deeper && n.append(pt("members", "→ to see them")), t.expected && n.append(pt("next", `the helper opens for a ${t.expected}`)), t.function && n.append(pt("next", "Enter: how to use its result, and its arguments")), t.operand && n.append(pt("next", "the cursor goes to the operand still to write")), n;
  }
  render() {
    const t = this.node;
    t.replaceChildren();
    const n = Or("nb-nav-head");
    n.append(Fe("", "Expected "), yd(this.expected)), this.levels.length > 1 && n.append(Fe("nb-nav-path", `  ${this.level().title} ›`)), this.filter && n.append(Fe("nb-nav-filter", `  “${this.filter}”`)), t.append(n);
    const r = Or("nb-nav-body"), i = Or("nb-nav-list"), o = this.visible(), s = this.level();
    let l = null;
    o.forEach((c, f) => {
      var C, k;
      c.section && c.section !== l && i.append(Fe("nb-nav-group", c.section)), l = c.section;
      const p = document.createElement("div");
      p.className = "nb-nav-item" + (f === s.selected ? " nb-sel" : "") + (!c.fit && !((C = c.value) != null && C.deeper) ? " nb-no" : ""), p.setAttribute("role", "option"), p.setAttribute("aria-selected", String(f === s.selected)), p.dataset.insert = c.insert, c.value && (p.dataset.path = c.value.path), c.function && (p.dataset.function = c.function);
      const m = hd[c.kind], v = Fe("nb-nav-icon", m.badge);
      if (v.style.background = m.color, v.title = m.name, p.dataset.kind = c.kind, p.append(v, Fe("nb-nav-name", c.label), Fe("nb-nav-type" + (c.fit ? " nb-fit" : ""), Yb(c) + (c.fit ? " ✓" : ""))), (k = c.value) != null && k.expandable) {
        const N = Fe("nb-nav-more", "›");
        N.title = "Members (→)", N.onclick = (d) => {
          d.stopPropagation(), s.selected = f, this.down(c);
        }, p.append(N);
      }
      p.onclick = () => this.accept(c), i.append(p);
    }), o.length || i.append(Fe("nb-nav-empty", "nothing fits here")), r.append(i, this.details(o[s.selected])), t.append(r), t.append(Fe("nb-nav-help", "↑↓ move · → members · ← back · Enter/Tab insert · Esc close")), this.editor.layoutContentWidget(this.widget);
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
let qb = 0;
function pt(e, t, n = "") {
  const r = Or("nb-nav-dline" + (n ? " " + n : ""));
  return r.append(Fe("nb-nav-dlabel", e), Fe("nb-nav-dvalue", t)), r;
}
function Or(e) {
  const t = document.createElement("div");
  return t.className = e, t;
}
function Fe(e, t) {
  const n = document.createElement("span");
  return n.className = e, n.textContent = t, n;
}
function yd(e) {
  const t = document.createElement("code");
  return t.textContent = e, t;
}
const Gb = `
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
`, mo = `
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
`, bd = 176, Zb = 18, sa = 2, nt = (e) => 18 + Zb * Math.min(e, sa), Zr = /* @__PURE__ */ new Set(["declare", "assign", "expr", "call", "check"]), Xb = [
  [/^(http|graphql|websocket|grpc|websub|soap|salesforce|github|stripe|twilio|slack)$/, "web"],
  [/^(sql|mysql|postgresql|mssql|oracledb|java\.jdbc|mongodb|redis|persist|aws\.dynamodb|cassandra|snowflake)$/, "db"],
  [/^(kafka|rabbitmq|nats|java\.jms|ibm\.ibmmq|asb|aws\.sqs|mqtt|googleapis\.pubsub)$/, "queue"],
  [/^(email|smtp|googleapis\.gmail)$/, "mail"],
  [/^(ai|openai|anthropic|mistral|azure\.openai|ollama)$/, "ai"]
];
function cc(e) {
  var n;
  const t = (e ?? "").split(":")[0].toLowerCase();
  return ((n = Xb.find(([r]) => r.test(t))) == null ? void 0 : n[1]) ?? "plug";
}
const mn = {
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
}, go = {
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
}, ol = {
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
}, fr = {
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
}, sl = /* @__PURE__ */ new Set(["while", "foreach"]), Jb = {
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
function ex(e) {
  var t;
  return e.connector && e.operation ? e.operation : e.kind === "connection" ? ((t = e.connector) == null ? void 0 : t.name) ?? "" : ["variable", "assign", "call", "expression"].includes(e.kind) ? (e.label ?? "").replace(/\(\)$/, "").replace(/^\./, "") : Jb[e.kind] ?? e.kind;
}
const tx = (e) => e.startsWith("else if") ? "else if" : e.startsWith("on fail") ? "on fail" : e, nx = (e) => e.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;"), rx = /* @__PURE__ */ new Set(["call", "resource", "remote", "activity", "human", "subflow", "start", "wait", "commit"]);
function xd(e) {
  return { symbol: fr[e] ?? "expr", colour: mn[go[e] ?? "data"] };
}
function wd() {
  if (document.getElementById("nb-rail-symbols")) return;
  const e = document.createElementNS("http://www.w3.org/2000/svg", "svg");
  e.id = "nb-rail-symbols", e.setAttribute("aria-hidden", "true"), e.style.cssText = "position:absolute;width:0;height:0;overflow:hidden", e.innerHTML = `<defs>${mo}</defs>`, document.body.appendChild(e);
}
function ix(e) {
  return e.connector && (e.kind === "resource" || e.kind === "remote" || e.kind === "connection") ? cc(e.connector.type) : fr[e.kind] ?? "expr";
}
const Nh = "nb.rail.mode", ll = 16;
function ox() {
  try {
    const e = localStorage.getItem(Nh);
    return e === "collapsed" ? e : "rail";
  } catch {
    return "rail";
  }
}
const gn = (e, t, n, r = 20, i = r) => `<use href="#nb-i-${e}" x="${t - i / 2}" y="${n - r / 2}" width="${i}" height="${r}"/>`;
function sx(e, t, n) {
  var i;
  const r = [];
  if (e.kind === "resource" || e.kind === "remote" || e.kind === "connection")
    r.push(gn(cc((i = e.connector) == null ? void 0 : i.type), t, n)), e.kind === "connection" ? r.push(`<circle cx="${t + 7}" cy="${n - 7}" r="4.4" fill="#15803d"/><path d="M${t + 7} ${n - 9.2}v4.4M${t + 4.8} ${n - 7}h4.4" stroke="#fff" stroke-width="1.6" stroke-linecap="round"/>`) : r.push(gn("arrow-r", t + 15, n, 18, 11), gn(e.kind === "resource" ? "res" : "op", t + 28, n, 18));
  else {
    const o = fr[e.kind] ?? "expr";
    r.push(Zr.has(o) ? gn(o, t, n, 20, 32) : gn(o, t, n));
  }
  if (e.checked && rx.has(e.kind)) {
    const o = t + (Zr.has(fr[e.kind] ?? "") ? 12 : 7);
    r.push(`<circle cx="${o}" cy="${n + 6}" r="4" fill="#b42318" stroke="#fff" stroke-width="1"/><path d="M${o} ${n + 3.9}v2.4M${o - 1.2} ${n + 6.3}l1.2 1.4 1.2-1.4" stroke="#fff" stroke-width="1.2" fill="none" stroke-linecap="round"/>`);
  }
  return r.join("");
}
const kd = "nb-rail-style", lx = `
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
function ax() {
  if (document.getElementById(kd)) return;
  const e = document.createElement("style");
  e.id = kd, e.textContent = lx, document.head.appendChild(e);
}
class cx {
  constructor(t, n, r) {
    this.editor = t, this.monaco = n, this.source = r, this.functions = [], this.starts = /* @__PURE__ */ new Map(), this.timer = null, this.frame = 0, this.generation = 0, this.disposables = [], this.mode = ox(), this.width = this.mode === "collapsed" ? ll : bd, this.listeners = /* @__PURE__ */ new Set(), this.card = null, this.pressed = null, this.selecting = null, ax(), this.resize(), this.decorations = t.createDecorationsCollection(), this.svg = document.createElementNS("http://www.w3.org/2000/svg", "svg"), this.svg.classList.add("nb-rail-svg"), this.svg.setAttribute("aria-hidden", "true");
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
      this.width = t === "collapsed" ? ll : bd, this.resize(), this.renderTools(), this.redraw(), this.listeners.forEach((n) => n());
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
    const n = (i, o) => t.push({ range: new this.monaco.Range(i + 1, 1, i + 1, 1), options: { linesDecorationsClassName: ["nb-rail", ...o].join(" ") } }), r = (i, o) => ["nb-rail-i", `nb-rail-k-${i}`, `nb-rail-x${Math.min(o, sa)}`];
    for (const i of this.functions)
      if (!(i.last <= i.first)) {
        n(i.first, ["nb-rail-start"]);
        for (let o = i.first + 1; o < i.last; o++) {
          const s = Math.min(sa, Math.max(0, ...i.steps.filter((p) => p.first < o && o < p.last).map((p) => p.depth + 1))), l = i.steps.find((p) => p.first === o), a = i.branches.find((p) => p.line === o), c = i.steps.find((p) => p.last === o && sl.has(p.kind)), f = [`nb-rail-l${s}`];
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
    var h, y, E;
    const t = this.editor, n = t.getLayoutInfo(), r = t.getOption(this.monaco.editor.EditorOption.lineHeight), i = this.svg.parentElement, o = this.width + this.numbersWidth();
    this.resize(), i.style.left = `${n.decorationsLeft}px`, i.style.width = `${o}px`, i.style.height = `${n.height}px`, this.svg.setAttribute("width", String(o)), this.svg.dataset.railWidth = String(this.width), this.svg.setAttribute("height", String(n.height));
    const s = t.getScrollTop(), l = (w) => t.getTopForLineNumber(w + 1) - s + r / 2, a = (w) => {
      var x;
      return w > 0 && t.getTopForLineNumber(w + 2) - t.getTopForLineNumber(w + 1) < 1 && w + 1 < (((x = t.getModel()) == null ? void 0 : x.getLineCount()) ?? 0);
    }, c = t.getVisibleRanges(), f = (((h = c[0]) == null ? void 0 : h.startLineNumber) ?? 1) - 2, p = (((y = c[c.length - 1]) == null ? void 0 : y.endLineNumber) ?? 0) + 1, m = (((E = t.getPosition()) == null ? void 0 : E.lineNumber) ?? 0) - 1, v = [], C = t.getOption(this.monaco.editor.EditorOption.fontInfo), k = o - 6;
    for (const w of c)
      for (let x = w.startLineNumber; x <= w.endLineNumber; x++)
        v.push(`<text class="nb-rail-num" data-num="${x}" x="${k}" y="${l(x - 1)}" text-anchor="end" dominant-baseline="central" font-family="${C.fontFamily.replace(/"/g, "'")}" font-size="${C.fontSize}" fill="${x - 1 === m ? "#0b216f" : "#237893"}">${x}</text>`);
    const N = (w, x, b, z, $ = "#475569") => {
      const T = Math.floor((this.width - w - 4) / 6.2);
      if (!b || T < 2) return;
      const F = b.length > T ? b.slice(0, T - 1) + "…" : b;
      v.push(`<text class="nb-rail-label" data-line="${z}" x="${w}" y="${x}" dominant-baseline="central" font-family="system-ui, -apple-system, sans-serif" font-size="11" fill="${$}">${nx(F)}</text>`);
    }, d = (w, x, b, z, $, T = !1) => {
      const F = Math.min(r / 2, (z - b) / 2);
      v.push(
        `<path d="M${w} ${b}C${w} ${b + F} ${x} ${b + F * 0.4} ${x} ${b + F}V${z - F}C${x} ${z - F * 0.4} ${w} ${z - F} ${w} ${z}" fill="none" stroke="${$}" stroke-width="1.6"${T ? ' stroke-dasharray="3 2"' : ""}/>`
      );
    };
    if (this.mode === "collapsed") {
      for (const w of this.functions)
        for (const x of w.steps)
          x.first < f || x.first > p || a(x.first) || v.push(`<circle data-line="${x.first}" data-kind="${x.kind}" cx="${ll / 2}" cy="${l(x.first)}" r="2.6" fill="${mn[go[x.kind] ?? "data"]}"/>`);
      this.svg.innerHTML = `<defs>${mo}</defs>` + v.join("");
      return;
    }
    for (const w of this.functions) {
      if (w.last <= w.first || w.last < f || w.first > p) continue;
      v.push(`<path d="M${nt(0)} ${l(w.first)}V${l(w.last)}" stroke="${mn.rail}" stroke-width="2"/>`);
      for (const b of w.steps) {
        if (b.last <= b.first || b.last < f || b.first > p || !w.steps.some(($) => $.depth === b.depth + 1 && $.first > b.first && $.last < b.last)) continue;
        const z = mn[go[b.kind] ?? "data"];
        if (d(nt(b.depth), nt(b.depth + 1), l(b.first), l(b.last), z, sl.has(b.kind)), sl.has(b.kind) && l(b.last) - l(b.first) >= 2 * r) {
          const $ = nt(b.depth + 1), T = l(b.last) - r * 0.55;
          v.push(`<path d="M${$ - 4.5} ${T + 3}l4.5 -5.5 4.5 5.5" fill="none" stroke="${z}" stroke-width="2" stroke-linejoin="round" stroke-linecap="round"/>`);
        }
      }
      for (const b of w.branches) {
        if (b.line < f || b.line > p || a(b.line)) continue;
        const z = w.steps.find((L) => L.depth === b.depth && L.first < b.line && b.line < L.last), $ = mn[go[(z == null ? void 0 : z.kind) ?? "if"] ?? "decide"], T = nt(b.depth + 1), F = l(b.line);
        v.push(`<path d="M${nt(b.depth)} ${F}H${T}" stroke="${$}" stroke-width="1.2" stroke-dasharray="2 2"/>`), v.push(`<path d="M${T} ${F - 3.5}l3.5 3.5-3.5 3.5-3.5-3.5z" fill="#fff" stroke="${$}" stroke-width="1.4"/>`), N(T + 7, F, tx(b.label), b.line, $);
      }
      v.push(gn(w.workflow ? "wstart" : "start", nt(0), l(w.first), w.workflow ? 18 : 16)), v.push(gn(w.workflow ? "wend" : "end", nt(0), l(w.last), w.workflow ? 18 : 16));
      const x = w.steps.filter((b) => b.first <= m && m <= b.last).sort((b, z) => z.depth - b.depth)[0];
      for (const b of w.steps) {
        if (b.first < f || b.first > p || a(b.first)) continue;
        if (b === x) {
          const $ = nt(b.depth), T = l(b.first);
          v.push(
            Zr.has(fr[b.kind] ?? "") && !b.connector ? `<rect x="${$ - 18.5}" y="${T - 12}" width="37" height="24" rx="12" fill="#fff" stroke="${mn.guard}" stroke-width="1.8" stroke-opacity=".9"/>` : `<circle cx="${$}" cy="${T}" r="12.5" fill="#fff" stroke="${mn.guard}" stroke-width="1.8" stroke-opacity=".9"/>`
          );
        }
        v.push(`<g data-line="${b.first}" data-kind="${b.kind}"${b.connector ? ` data-connector="${cc(b.connector.type)}"` : ""}>${sx(b, nt(b.depth), l(b.first))}</g>`);
        const z = b.connector && (b.kind === "resource" || b.kind === "remote") ? 38 : Zr.has(fr[b.kind] ?? "") && !b.connector ? 17 : 11;
        N(nt(b.depth) + z + 4, l(b.first), ex(b), b.first);
      }
    }
    this.svg.innerHTML = `<defs>${mo}</defs>` + v.join("");
  }
  /** The card of the step on a line (1-based): what it is, its code, a client call's connector and operation, and the low-code view. */
  openCard(t) {
    var N;
    const n = this.stepAt(t);
    if ((N = this.card) == null || N.close(), !n) return;
    this.tip.style.display = "none";
    const r = document.createElement("div");
    r.className = "nb-nav nb-rail-card", r.setAttribute("role", "dialog"), r.setAttribute("aria-label", `Step: ${ol[n.kind] ?? n.kind}`);
    const i = document.createElement("div");
    i.className = "nb-rail-card-head";
    const o = document.createElementNS("http://www.w3.org/2000/svg", "svg"), s = ix(n), l = Zr.has(s) ? 32 : 20;
    o.setAttribute("width", String(l)), o.setAttribute("height", "20"), o.setAttribute("aria-hidden", "true"), o.innerHTML = `<defs>${mo}</defs><use href="#nb-i-${s}" width="${l}" height="20"/>`;
    const a = document.createElement("span");
    a.textContent = ol[n.kind] ?? n.kind, i.append(o, a);
    const c = document.createElement("code");
    c.textContent = n.text, r.append(i, c);
    const f = [];
    if (n.connector && f.push(["Connection", `${n.connector.name}${n.connector.type ? ` (${n.connector.type})` : ""}`]), n.operation && f.push([n.kind === "resource" ? "Resource" : "Operation", n.operation]), n.checked && f.push(["May fail", "`check` ends the function with its error"]), n.last > n.first && f.push(["Lines", `${n.first + 1}–${n.last + 1}`]), f.length) {
      const d = document.createElement("dl");
      for (const [h, y] of f) {
        const E = document.createElement("dt");
        E.textContent = h;
        const w = document.createElement("dd");
        w.textContent = y, d.append(E, w);
      }
      r.appendChild(d);
    }
    const p = document.createElement("div");
    p.className = "nb-rail-card-actions";
    const m = () => {
      var d;
      this.editor.removeContentWidget(k), document.removeEventListener("mousedown", C, !0), ((d = this.card) == null ? void 0 : d.close) === m && (this.card = null);
    }, v = (d, h, y) => {
      const E = document.createElement("button");
      return E.type = "button", E.dataset.card = d, E.textContent = h, E.onclick = () => {
        m(), y();
      }, p.appendChild(E), E;
    };
    this.openLowCode && v("lowcode", "Open in the low-code view", () => {
      var d;
      return (d = this.openLowCode) == null ? void 0 : d.call(this, t);
    }), v("close", "Close", () => this.editor.focus()), r.appendChild(p), r.onkeydown = (d) => {
      d.key === "Escape" && (d.preventDefault(), m(), this.editor.focus());
    };
    const C = (d) => {
      r.contains(d.target) || m();
    }, k = {
      getId: () => "nb-rail-card",
      getDomNode: () => r,
      allowEditorOverflow: !0,
      getPosition: () => ({ position: { lineNumber: t, column: 1 }, preference: [this.monaco.editor.ContentWidgetPositionPreference.BELOW, this.monaco.editor.ContentWidgetPositionPreference.ABOVE] })
    };
    this.editor.addContentWidget(k), this.card = { line: t, close: m }, setTimeout(() => document.addEventListener("mousedown", C, !0), 0), requestAnimationFrame(() => {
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
    o.textContent = ol[r.kind] ?? r.kind;
    const s = document.createElement("code");
    s.textContent = r.text;
    const l = r.connector ? ` · ${r.connector.name}${r.connector.type ? ` (${r.connector.type})` : ""} → ${r.operation ?? ""}` : "";
    this.tip.replaceChildren(o, l + " · ", s), this.tip.style.display = "block", this.tip.style.left = `${this.width + 4}px`, this.tip.style.top = `${this.editor.getTopForLineNumber(n) - this.editor.getScrollTop() + i + 2}px`;
  }
}
let Mh;
function ux(e) {
  Mh = e;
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
const dx = (e, t = "") => {
  var n;
  return (((n = Lh(e)) == null ? void 0 : n.text) ?? e).replace("$0", t);
};
function Sd(e) {
  const t = e.querySelector(".nb-sel");
  if (!t) return;
  const n = t.offsetTop - e.offsetTop;
  n < e.scrollTop ? e.scrollTop = n : n + t.offsetHeight > e.scrollTop + e.clientHeight && (e.scrollTop = n + t.offsetHeight - e.clientHeight);
}
const Cd = (e) => /^[A-Za-z_][A-Za-z0-9_]*$/.test(e), Ed = "nb-stmt-style", fx = `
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
.nb-stmt-confirm{padding:8px 10px;max-width:420px;font:12px var(--bviz-sans,system-ui)}
.nb-stmt-confirm p{margin:0 0 8px}
.nb-stmt-confirm code{font:11.5px var(--bviz-mono,monospace)}
.nb-stmt-confirm button{margin-right:6px;padding:2px 10px;border:1px solid #c9d1d9;border-radius:4px;background:#fff;font:12px var(--bviz-sans,system-ui);cursor:pointer}
.nb-stmt-confirm button[data-confirm="move"]{border-color:#b45309;color:#b45309}
.nb-stmt-actions{margin:0 10px 8px}
.nb-stmt-btn{margin-right:6px;padding:2px 10px;border:1px solid #c9d1d9;border-radius:4px;background:#fff;font:12px var(--bviz-sans,system-ui);cursor:pointer}
.nb-stmt-btn.nb-stmt-primary{border-color:#0b7a75;background:#0b7a75;color:#fff}
.nb-stmt-btn:focus-visible{outline:2px solid #0b7a75;outline-offset:1px}
.nb-stmt-shadow{white-space:pre;color:#64748b;font-style:italic;background:rgba(11,122,117,.06);box-shadow:inset 2px 0 0 #0b7a75;opacity:.85;pointer-events:none}
.nb-recipe-why{margin:2px 8px;font:11.5px var(--bviz-sans,system-ui);color:#b42318}
.nb-recipe-why:empty{display:none}
`;
function px() {
  if (document.getElementById(Ed)) return;
  const e = document.createElement("style");
  e.id = Ed, e.textContent = fx, document.head.appendChild(e);
}
class hx {
  constructor(t, n, r, i, o) {
    this.editor = t, this.monaco = n, this.source = r, this.openHelper = i, this.rail = o, this.statement = null, this.add = null, this.palette = null, this.retries = 0, this.confirm = null, this.timer = null, this.generation = 0, this.dragging = null, this.pressed = null, this.disposables = [], this.shadowZone = null, this.shadowRoom = null, this.own = !1, this.menu = null, this.typing = null, this.aiRun = null, px(), this.handle = t.createDecorationsCollection(), this.drop = t.createDecorationsCollection();
    const s = n.KeyMod, l = n.KeyCode;
    this.disposables.push(
      t.onDidChangeCursorPosition(() => this.schedule()),
      t.onDidChangeModelContent((a) => {
        var p, m, v, C;
        if (this.own) return;
        (p = this.confirm) == null || p.close(), (m = this.palette) == null || m.close(), (v = this.menu) == null || v.close(), this.typed(), this.schedule();
        const c = a.changes.length === 1 ? a.changes[0] : null, f = (c == null ? void 0 : c.range.startLineNumber) ?? 0;
        c && c.text === "/" && !a.isUndoing && !a.isRedoing && ((C = t.getModel()) == null ? void 0 : C.getLineContent(f).trim()) === "/" && setTimeout(() => void this.openRecipes(f), 0);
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
    var t, n, r;
    this.timer && clearTimeout(this.timer), this.typing && clearTimeout(this.typing), document.body.classList.remove("nb-code-typing"), this.generation++, this.clear(), (t = this.palette) == null || t.close(), (n = this.menu) == null || n.close(), (r = this.confirm) == null || r.close(), this.shadow(null), this.disposables.forEach((i) => i.dispose());
  }
  /** The code was typed in: the controls (and the helper chips) hide until typing pauses. */
  typed() {
    var t;
    this.typing && clearTimeout(this.typing), (t = this.add) == null || t.getDomNode().classList.add("nb-typing"), document.body.classList.add("nb-code-typing"), this.typing = setTimeout(() => {
      var n;
      this.typing = null, (n = this.add) == null || n.getDomNode().classList.remove("nb-typing"), document.body.classList.remove("nb-code-typing");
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
  async openPalette(t = "after") {
    var $, T, F;
    ($ = this.palette) == null || $.close(), (T = this.menu) == null || T.close();
    const n = this.statement ?? await this.locate();
    if (!n) return;
    const r = n.inside ?? null;
    r || (t = "after");
    const i = () => t === "inside" && r ? { ...n, insertAt: r.at, indent: r.indent, lines: { ...n.lines, last: r.at.line }, palette: n.palette.filter((L) => !L.after) } : n;
    let o = i();
    const s = document.createElement("div");
    s.className = "nb-nav nb-stmt-palette", s.setAttribute("role", "dialog"), s.setAttribute("aria-label", "Add a statement");
    const l = document.createElement("div");
    l.className = "nb-nav-head";
    const a = document.createElement("span");
    l.appendChild(a);
    let c = !1;
    l.onmousedown = (L) => {
      if (L.target.closest("button")) return;
      L.preventDefault();
      const W = L.clientX - s.offsetLeft, U = L.clientY - s.offsetTop, R = (B) => {
        c = !0, s.style.left = `${B.clientX - W}px`, s.style.top = `${B.clientY - U}px`;
      }, A = () => {
        document.removeEventListener("mousemove", R), document.removeEventListener("mouseup", A), m.focus({ preventScroll: !0 });
      };
      document.addEventListener("mousemove", R), document.addEventListener("mouseup", A);
    };
    const f = [];
    if (r) {
      const L = document.createElement("span");
      L.className = "nb-stmt-where";
      for (const [W, U] of [["after", "After"], ["inside", `Inside ${r.label}`]]) {
        const R = document.createElement("button");
        R.type = "button", R.dataset.where = W, R.textContent = U, R.onmousedown = (A) => A.preventDefault(), R.onclick = () => p(W), f.push(R), L.appendChild(R);
      }
      l.appendChild(L);
    }
    const p = (L) => {
      t = L, o = i(), a.textContent = t === "inside" ? "Add" : `Add after line ${n.lines.last + 1}`, f.forEach((W) => W.setAttribute("aria-pressed", String(W.dataset.where === t))), d = 0, h();
    }, m = document.createElement("input");
    m.type = "search", m.placeholder = "Search, or describe what to add", m.setAttribute("aria-label", "Search statements and functions, or describe what to add");
    const v = document.createElement("div");
    v.className = "nb-nav-list", v.setAttribute("role", "listbox");
    const C = document.createElement("span");
    C.className = "nb-nav-help", C.textContent = r ? "↑↓ move · Enter add · Tab after/inside · Esc close" : "↑↓ move · Enter add · Esc close", wd(), s.append(l, m, v, C), s.addEventListener("wheel", (L) => L.stopPropagation(), { passive: !0 });
    const k = (L) => ({ section: "AI", label: L, insert: "", expected: null, detail: "Generate with AI", kind: "ai" });
    let N = [], d = 0;
    const h = () => {
      const L = m.value.trim(), W = L.toLowerCase(), U = (j) => {
        const M = j.label.toLowerCase();
        return W ? M.startsWith(W) ? 0 : M.includes(W) ? 1 : j.detail.toLowerCase().includes(W) ? 2 : 3 : 0;
      }, R = [...new Set(o.palette.map((j) => j.section))];
      N = o.palette.filter((j) => U(j) < 3).sort((j, M) => R.indexOf(j.section) - R.indexOf(M.section) || U(j) - U(M)), L && N.push(k(L)), d = Math.min(d, Math.max(0, N.length - 1)), v.replaceChildren();
      let A = "", B = "";
      N.forEach((j, M) => {
        if (j.kind === "ai") {
          const ee = document.createElement("div");
          ee.className = "nb-nav-sec", ee.textContent = "AI";
          const ie = document.createElement("div");
          ie.className = "nb-nav-item nb-stmt-ai" + (M === d ? " nb-sel" : ""), ie.setAttribute("role", "option"), ie.dataset.entry = "ai", ie.style.setProperty("--nb-group", "#7c3aed");
          const fe = document.createElement("span");
          fe.className = "nb-stmt-icon", fe.textContent = "✦";
          const xt = document.createElement("span");
          xt.className = "nb-stmt-text";
          const vr = document.createElement("span");
          vr.className = "nb-nav-name", vr.textContent = "Generate with AI";
          const Pt = document.createElement("span");
          Pt.className = "nb-stmt-hint", Pt.textContent = `“${j.label}”`, xt.append(vr, Pt), ie.append(fe, xt), ie.onmousedown = (Ei) => Ei.preventDefault(), ie.onmouseenter = () => this.shadow(null), ie.onclick = () => x(j), v.append(ee, ie);
          return;
        }
        const { symbol: D, colour: _ } = xd(j.kind ?? "expression");
        if (j.section !== A) {
          A = j.section, B = "";
          const ee = document.createElement("div");
          ee.className = "nb-nav-sec", ee.textContent = A, v.appendChild(ee);
        }
        if (j.group && j.group !== B) {
          B = j.group;
          const ee = document.createElement("div");
          ee.className = "nb-stmt-group", ee.dataset.group = B, ee.style.setProperty("--nb-group", _), ee.textContent = B, v.appendChild(ee);
        }
        const O = document.createElement("div");
        O.className = "nb-nav-item" + (M === d ? " nb-sel" : ""), O.setAttribute("role", "option"), O.dataset.entry = j.label, j.kind && (O.dataset.kind = j.kind), O.style.setProperty("--nb-group", _);
        const Q = document.createElement("span");
        if (Q.className = "nb-stmt-icon", Q.innerHTML = `<svg aria-hidden="true"><use href="#nb-i-${D}" width="100%" height="100%"/></svg>`, j.fails) {
          const ee = document.createElement("span");
          ee.className = "nb-stmt-fails", ee.title = "may fail", Q.appendChild(ee);
        }
        const K = document.createElement("span");
        K.className = "nb-stmt-text";
        const J = document.createElement("span");
        J.className = "nb-nav-name", J.textContent = j.label;
        const je = document.createElement("span");
        je.className = "nb-stmt-hint", je.textContent = j.detail, K.append(J, je), O.append(Q, K), O.title = j.detail, O.onmousedown = (ee) => ee.preventDefault(), O.onmouseenter = () => this.shadow(o, j), O.onmouseleave = () => this.shadow(o, N[d]), O.onclick = () => x(j), v.appendChild(O);
      }), this.shadow(o, N[d]), Sd(v);
    }, y = (F = this.add) == null ? void 0 : F.getDomNode();
    y && (y.style.visibility = "hidden");
    const E = this.editor.onDidScrollChange(() => z()), w = () => {
      var L;
      (L = this.aiRun) == null || L.abort(), this.aiRun = null, E.dispose(), this.editor.removeOverlayWidget(b), this.palette = null, this.shadow(null), y && (y.style.visibility = "");
    }, x = (L) => {
      var W;
      if (L.kind === "ai") {
        this.generateStep(o, L.label, t, s, w);
        return;
      }
      if (L.section === "Functions") {
        this.callStep(o, L, s, w);
        return;
      }
      if ((W = L.types) != null && W.length) {
        this.typeStep(o, L, s, w, z);
        return;
      }
      w(), this.insert(o, L);
    };
    m.onblur = () => setTimeout(() => {
      var L;
      return (L = this.palette) == null ? void 0 : L.close();
    }, 0), m.oninput = () => {
      d = 0, h();
    }, m.onkeydown = (L) => {
      L.key === "Tab" && r ? (L.preventDefault(), p(t === "inside" ? "after" : "inside")) : L.key === "ArrowDown" || L.key === "ArrowUp" ? (L.preventDefault(), d = Math.max(0, Math.min(N.length - 1, d + (L.key === "ArrowDown" ? 1 : -1))), h()) : L.key === "Enter" ? (L.preventDefault(), N[d] && x(N[d])) : L.key === "Escape" && (L.preventDefault(), w(), this.editor.focus());
    };
    const b = {
      getId: () => "nb-stmt-palette",
      getDomNode: () => s,
      getPosition: () => null
    }, z = () => {
      if (c) return;
      const L = this.editor.getModel(), W = this.editor.getDomNode();
      if (!L || !W) return;
      const U = n.lines.last + 1, R = this.editor.getLayoutInfo(), A = this.editor.getScrolledVisiblePosition({ lineNumber: U, column: L.getLineMaxColumn(U) }), B = y == null ? void 0 : y.getBoundingClientRect(), j = B && B.width ? B.right - W.getBoundingClientRect().left + 8 : ((A == null ? void 0 : A.left) ?? R.contentLeft) + 32, M = R.width - R.verticalScrollbarWidth - s.offsetWidth - 8;
      s.style.left = `${Math.max(R.contentLeft, Math.min(j, M))}px`, s.style.top = `${Math.max(4, Math.min((A == null ? void 0 : A.top) ?? 4, R.height - s.offsetHeight - 4))}px`;
    };
    this.editor.addOverlayWidget(b), this.palette = { close: w }, p(t), z(), m.focus({ preventScroll: !0 });
  }
  /** What a description asks for, from the AI agent: its edits previewed as the shadow, then added (Enter) or
   *  discarded (Esc); a note when there is no agent or no answer. Closing the palette stops the run. */
  async generateStep(t, n, r, i, o) {
    var $, T, F;
    const s = this.editor.getModel();
    if (!s) return;
    const l = (L) => {
      var U, R;
      (U = i.querySelector(".nb-stmt-note")) == null || U.remove();
      const W = document.createElement("p");
      return W.className = "nb-stmt-note", W.textContent = L, (R = i.querySelector(".nb-nav-list")) == null || R.before(W), W;
    }, a = this.agent ?? Mh;
    if (!a) return void l("AI generation is not connected in this editor yet.");
    const c = s.getValue(), f = s.uri.path.replace(/^\//, ""), p = (L) => ({ ...L, offset: s.getOffsetAt({ lineNumber: L.line + 1, column: L.column + 1 }) }), m = { file: f, text: c, mode: "insert", where: r, statement: { file: f, start: p(t.span.start), end: p(t.span.end) }, line: t.lines.last, indent: t.indent };
    ($ = this.aiRun) == null || $.abort();
    const v = new AbortController();
    this.aiRun = v, l("Generating…");
    const C = (L) => {
      v.signal.aborted || (L.kind === "status" ? l(L.text) : L.kind === "tool" ? l(`Generating… (${L.name})`) : L.messages.length && l(`Checking: ${L.messages[0]}`));
    };
    let k;
    try {
      k = await a.run(n, m, C, v.signal);
    } catch (L) {
      return v.signal.aborted ? void 0 : (this.aiRun = null, void l(`The AI agent failed: ${L instanceof Error ? L.message : String(L)}`));
    }
    if (v.signal.aborted) return;
    this.aiRun = null;
    const N = k.flatMap((L) => L.op === "edit" && L.file === f ? L.edits : []), d = [...new Set(k.filter((L) => !(L.op === "edit" && L.file === f)).map((L) => "file" in L ? L.file : L.to))];
    if (!N.length) return void l(d.length ? `The AI agent only changed other files (${d.join(", ")}), which this editor can't apply.` : "The AI agent had nothing for that.");
    if (s.getValue() !== c) return void l("The code changed while the AI agent worked; describe it again.");
    const h = N.map((L) => L.newText).join(`
`).replace(/^\n+|\s+$/g, "");
    this.showShadow(t.lines.last + 1, h.split(`
`), n), i.querySelectorAll("input").forEach((L) => L.onblur = null), (T = i.querySelector(".nb-nav-list")) == null || T.setAttribute("hidden", ""), (F = i.querySelector(".nb-stmt-where")) == null || F.setAttribute("hidden", "");
    const y = l(d.length ? `Generated. It also changes ${d.join(", ")}, which isn't applied here.` : "Generated: the shadow shows it."), E = document.createElement("div");
    E.className = "nb-stmt-actions";
    const w = document.createElement("button");
    w.type = "button", w.className = "nb-stmt-btn nb-stmt-primary", w.dataset.ai = "accept", w.textContent = "Add";
    const x = document.createElement("button");
    x.type = "button", x.className = "nb-stmt-btn", x.dataset.ai = "reject", x.textContent = "Discard", E.append(w, x), y.after(E);
    const b = i.querySelector(".nb-nav-help");
    b && (b.textContent = "Enter add · Esc discard");
    const z = (L) => {
      if (o(), L) {
        this.editor.pushUndoStop(), this.editor.executeEdits(
          "nb.stmt.ai",
          N.map((R) => ({ range: new this.monaco.Range(R.range.start.line + 1, R.range.start.column + 1, R.range.end.line + 1, R.range.end.column + 1), text: R.newText }))
        ), this.editor.pushUndoStop();
        const W = N.reduce((R, A) => A.range.start.offset > R.range.start.offset ? A : R), U = s.getPositionAt(s.getOffsetAt({ lineNumber: W.range.start.line + 1, column: W.range.start.column + 1 }) + W.newText.replace(/\s+$/, "").length);
        this.editor.setPosition(U), this.editor.revealLineInCenterIfOutsideViewport(U.lineNumber);
      }
      this.editor.focus();
    };
    w.onclick = () => z(!0), x.onclick = () => z(!1), i.onkeydown = (L) => {
      (L.key === "Escape" || L.key === "Enter") && (L.preventDefault(), L.stopPropagation(), z(L.key === "Enter" ? L.target !== x : !1));
    }, w.focus({ preventScroll: !0 });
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
      const N = s[k], d = N.value === '""' ? '"$0"' : `\${${N.value}}`;
      return { ...n, label: N.type, insert: `${N.type} ${a.value.trim() || n.name} = ${d};`, expected: N.value === '""' ? null : N.type };
    }, v = () => {
      c.replaceChildren(
        ...s.map((k, N) => {
          const d = document.createElement("div");
          d.className = "nb-nav-item" + (N === p ? " nb-sel" : ""), d.setAttribute("role", "option"), d.dataset.type = k.type;
          const h = document.createElement("span");
          h.className = "nb-nav-name", h.textContent = k.type;
          const y = document.createElement("span");
          return y.className = "nb-nav-type", y.textContent = `= ${k.value}`, d.append(h, y), d.onmousedown = (E) => E.preventDefault(), d.onmouseenter = () => this.shadow(t, m(N)), d.onmouseleave = () => this.shadow(t, m(p)), d.onclick = () => {
            p = N, C();
          }, d;
        })
      ), a.classList.toggle("nb-bad", !Cd(a.value.trim())), this.shadow(t, m(p)), Sd(c);
    }, C = () => {
      if (!Cd(a.value.trim())) return a.focus();
      i(), this.insert(t, m(p));
    };
    a.oninput = v, a.onkeydown = (k) => {
      k.key === "ArrowDown" || k.key === "ArrowUp" ? (k.preventDefault(), p = Math.max(0, Math.min(s.length - 1, p + (k.key === "ArrowDown" ? 1 : -1))), v()) : k.key === "Enter" ? (k.preventDefault(), C()) : k.key === "Escape" && (k.preventDefault(), i(), this.openPalette());
    }, a.onblur = () => setTimeout(() => {
      var k;
      return (k = this.palette) == null ? void 0 : k.close();
    }, 0), v(), o(), a.focus({ preventScroll: !0 }), a.select();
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
    var k, N, d;
    const n = this.editor.getModel();
    if (!n || n.getLineContent(t).trim() !== "/") return;
    const r = n.getLineContent(t).replace(/\/\s*$/, ""), i = () => new this.monaco.Range(t, 1, t, n.getLineMaxColumn(t)), o = n.getVersionId();
    this.edit([{ range: i(), text: r }]);
    let s = null;
    try {
      await ((N = (k = this.source).settled) == null ? void 0 : N.call(k)), s = await this.source.query(n.getValue(), "editor.recipes", { position: { line: t - 1, column: r.length } });
    } catch {
      s = null;
    }
    const l = () => {
      n.getLineContent(t) === r && this.edit([{ range: i(), text: r + "/" }]), this.editor.setPosition({ lineNumber: t, column: r.length + 2 }), this.editor.focus();
    };
    if (n.getVersionId() !== o + 1 || !s || s.recipes.length === 0) return l();
    (d = this.palette) == null || d.close(), Ch(), wd();
    const a = s, c = document.createElement("div");
    c.className = "nb-nav nb-stmt-palette nb-recipes", c.setAttribute("role", "dialog"), c.setAttribute("aria-label", "Recipes");
    const f = { getId: () => "nb-recipes", getDomNode: () => c, getPosition: () => null };
    let p = !0;
    const m = (h) => {
      p && (p = !1, this.editor.removeOverlayWidget(f), this.palette = null, h && l());
    }, v = () => {
      const h = document.createElement("div");
      h.className = "nb-nav-head", h.textContent = `Recipes for line ${t}`;
      const y = document.createElement("input");
      y.type = "search", y.placeholder = "Search recipes", y.setAttribute("aria-label", "Search recipes");
      const E = document.createElement("div");
      E.className = "nb-nav-list", E.setAttribute("role", "listbox");
      const w = document.createElement("span");
      w.className = "nb-nav-help", w.textContent = "↑↓ move · Enter use · / a comment · Esc close", c.replaceChildren(h, y, E, w);
      let x = [], b = 0;
      const { symbol: z, colour: $ } = xd("call"), T = () => {
        var L;
        const F = y.value.trim().toLowerCase();
        x = a.recipes.filter((W) => !F || W.name.toLowerCase().includes(F) || W.summary.toLowerCase().includes(F)), b = Math.min(b, Math.max(0, x.length - 1)), E.replaceChildren(), x.forEach((W, U) => {
          const R = document.createElement("div");
          R.className = "nb-nav-item" + (U === b ? " nb-sel" : ""), R.setAttribute("role", "option"), R.dataset.recipe = W.name, R.style.setProperty("--nb-group", $);
          const A = document.createElement("span");
          A.className = "nb-stmt-icon", A.innerHTML = `<svg aria-hidden="true"><use href="#nb-i-${z}" width="100%" height="100%"/></svg>`;
          const B = document.createElement("span");
          B.className = "nb-stmt-text";
          const j = document.createElement("span");
          j.className = "nb-nav-name", j.textContent = W.name;
          const M = document.createElement("span");
          M.className = "nb-stmt-hint", M.textContent = W.summary || Object.keys(W.params.properties ?? {}).join(", "), B.append(j, M), R.append(A, B), R.onmousedown = (D) => D.preventDefault(), R.onclick = () => C(W), E.appendChild(R);
        }), (L = E.querySelector(".nb-sel")) == null || L.scrollIntoView({ block: "nearest" });
      };
      c.onkeydown = null, y.oninput = () => {
        if (y.value === "/") {
          m(!1), this.edit([{ range: i(), text: r + "//" }]), this.editor.setPosition({ lineNumber: t, column: r.length + 3 }), this.editor.focus();
          return;
        }
        b = 0, T();
      }, y.onkeydown = (F) => {
        F.key === "ArrowDown" || F.key === "ArrowUp" ? (F.preventDefault(), b = Math.max(0, Math.min(x.length - 1, b + (F.key === "ArrowDown" ? 1 : -1))), T()) : F.key === "Enter" ? (F.preventDefault(), x[b] && C(x[b])) : F.key === "Escape" && (F.preventDefault(), m(!0));
      }, T(), y.focus();
    }, C = (h) => {
      var W;
      const y = Object.entries(h.params.properties ?? {}), E = document.createElement("div");
      E.className = "nb-nav-head nb-call-head";
      const w = document.createElement("button");
      w.type = "button", w.textContent = "‹", w.setAttribute("aria-label", "Back to the recipes"), w.onclick = () => v();
      const x = document.createElement("code");
      x.textContent = h.name, E.append(w, x);
      const b = document.createElement("div");
      b.className = "nb-call-args";
      const z = y.map(([U, R]) => {
        const A = document.createElement("label"), B = document.createElement("span");
        B.textContent = `${U} `;
        const j = document.createElement("em");
        j.textContent = R.type ?? R.description ?? "", B.appendChild(j);
        const M = document.createElement("input");
        return M.dataset.param = U, M.spellcheck = !1, A.append(B, M), b.appendChild(A), { name: U, type: R.type, input: M };
      }), $ = document.createElement("p");
      $.className = "nb-recipe-why";
      const T = document.createElement("button");
      T.type = "button", T.className = "nb-call-write", T.textContent = "Use the recipe";
      const F = document.createElement("span");
      F.className = "nb-nav-help", F.textContent = "Enter use · Esc back";
      const L = async () => {
        const U = { parent: a.parent, index: a.index };
        for (const B of z)
          B.input.value !== "" && (U[B.name] = B.type === "integer" || B.type === "number" ? Number(B.input.value) : B.input.value);
        let R;
        try {
          R = await this.source.query(n.getValue(), "op.preview", { op: h.name, params: U });
        } catch (B) {
          $.textContent = B instanceof Error ? B.message : String(B);
          return;
        }
        if (R.verdict !== "ok") {
          $.textContent = R.reasons.join("; ");
          return;
        }
        m(!1);
        const A = R.edits.flatMap(
          (B) => (B.op === "edit" ? B.edits ?? [] : []).map((j) => ({
            range: new this.monaco.Range(j.range.start.line + 1, j.range.start.column + 1, j.range.end.line + 1, j.range.end.column + 1),
            text: j.newText
          }))
        );
        n.getLineContent(t) === r && t < n.getLineCount() && A.push({ range: new this.monaco.Range(t, 1, t + 1, 1), text: "" }), this.editor.pushUndoStop(), this.edit(A), this.editor.pushUndoStop(), this.editor.focus();
      };
      T.onclick = () => void L(), c.replaceChildren(E, ...z.length ? [b] : [], $, T, F), c.onkeydown = (U) => {
        U.key === "Enter" ? (U.preventDefault(), L()) : U.key === "Escape" && (U.preventDefault(), v());
      }, (((W = z[0]) == null ? void 0 : W.input) ?? c).focus();
    };
    c.tabIndex = -1, c.addEventListener("focusout", (h) => {
      c.contains(h.relatedTarget) || setTimeout(() => p && !c.contains(document.activeElement) && m(!0), 0);
    }), this.editor.addOverlayWidget(f), this.palette = { close: () => m(!0) }, v();
  }
  /** Shows `e`'s code, faded, below statement `s` (where it would be written); none without them. */
  shadow(t, n) {
    if (!t || !n) {
      const i = this.shadowZone;
      i && this.editor.changeViewZones((o) => o.removeZone(i)), this.shadowZone = null, this.shadowRoom = null;
      return;
    }
    const r = dx(n.insert).split(`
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
    if (ac()) return l(Sh(s));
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
    const i = (n.after === "same line" ? "" : `
` + t.indent) + n.insert.split(`
`).join(`
` + t.indent), o = n.literal ? null : Lh(i), s = o ? o.text : i, l = r.getOffsetAt({ lineNumber: t.insertAt.line + 1, column: t.insertAt.column + 1 }), a = o || n.literal ? -1 : s.indexOf("$0"), c = n.literal ? s : s.replace("$0", ""), f = r.getPositionAt(l);
    if (this.editor.pushUndoStop(), this.editor.executeEdits("nb.stmt.add", [{ range: new this.monaco.Range(f.lineNumber, f.column, f.lineNumber, f.column), text: c }]), this.editor.pushUndoStop(), o) {
      const m = r.getPositionAt(l + o.start), v = r.getPositionAt(l + o.end);
      this.editor.setSelection(new this.monaco.Selection(m.lineNumber, m.column, v.lineNumber, v.column)), this.editor.focus(), this.openHelper(m, n.expected ?? "any", !0);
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
    var v, C;
    (v = this.confirm) == null || v.close();
    const o = this.statement, s = ((o == null ? void 0 : o.lines.last) ?? (((C = this.editor.getPosition()) == null ? void 0 : C.lineNumber) ?? 1) - 1) + 1, l = document.createElement("div");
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
    var y, E, w;
    (y = this.menu) == null || y.close(), (E = this.palette) == null || E.close();
    const t = this.statement, n = (w = this.add) == null ? void 0 : w.getDomNode().querySelector(".nb-stmt-tools"), r = this.editor.getDomNode();
    if (!t || !n || !r) return;
    const i = document.createElement("div");
    i.className = "nb-nav nb-stmt-menu", i.setAttribute("role", "menu"), i.setAttribute("aria-label", "Refactor this statement"), i.tabIndex = -1;
    const o = document.createElement("div");
    o.className = "nb-nav-head", o.textContent = t.lines.first === t.lines.last ? `Line ${t.lines.first + 1}` : `Lines ${t.lines.first + 1}–${t.lines.last + 1}`;
    const l = [
      { id: "delete", label: "Delete this statement", key: "⇧⌘⌫", run: () => void this.deleteStatement(), danger: !0 },
      { id: "up", label: "Move up", key: "⌥↑", run: () => void this.moveBy("up"), off: t.index === 0 },
      { id: "down", label: "Move down", key: "⌥↓", run: () => void this.moveBy("down"), off: t.index >= t.count - 1 }
    ].filter((x) => !x.off);
    let a = 0;
    const c = l.map((x, b) => {
      const z = document.createElement("div");
      z.className = "nb-nav-item" + (x.danger ? " nb-danger" : ""), z.setAttribute("role", "menuitem"), z.dataset.action = x.id;
      const $ = document.createElement("span");
      $.className = "nb-nav-name", $.textContent = x.label;
      const T = document.createElement("kbd");
      return T.textContent = x.key, z.append($, T), z.onmousedown = (F) => F.preventDefault(), z.onmouseenter = () => f(b), z.onclick = () => {
        k(), x.run();
      }, z;
    }), f = (x) => {
      a = x, c.forEach((b, z) => b.classList.toggle("nb-sel", z === x));
    }, p = document.createElement("div");
    p.className = "nb-nav-list", p.append(...c), i.append(o, p);
    const m = { getId: () => "nb-stmt-menu", getDomNode: () => i, getPosition: () => null }, v = (x) => {
      i.contains(x.target) || k();
    }, C = this.editor.onDidScrollChange(() => k()), k = () => {
      var x;
      document.removeEventListener("mousedown", v, !0), C.dispose(), this.editor.removeOverlayWidget(m), ((x = this.menu) == null ? void 0 : x.close) === k && (this.menu = null);
    };
    i.onkeydown = (x) => {
      var b;
      x.key === "ArrowDown" || x.key === "ArrowUp" ? (x.preventDefault(), f((a + (x.key === "ArrowDown" ? 1 : c.length - 1)) % c.length)) : x.key === "Enter" ? (x.preventDefault(), (b = c[a]) == null || b.click()) : x.key === "Escape" && (x.preventDefault(), k(), this.editor.focus());
    }, this.editor.addOverlayWidget(m), this.menu = { close: k };
    const N = n.getBoundingClientRect(), d = r.getBoundingClientRect(), h = this.editor.getLayoutInfo();
    i.style.left = `${Math.max(h.contentLeft, Math.min(N.left - d.left, h.width - h.verticalScrollbarWidth - 258))}px`, i.style.top = `${Math.min(N.bottom - d.top + 4, h.height - i.offsetHeight - 4)}px`, f(0), setTimeout(() => document.addEventListener("mousedown", v, !0), 0), i.focus({ preventScroll: !0 });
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
const zd = "nb-helper-style", mx = `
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
function gx() {
  if (document.getElementById(zd)) return;
  const e = document.createElement("style");
  e.id = zd, e.textContent = mx + Gb, document.head.appendChild(e);
}
function jd(e) {
  return e.kind === "toggle" ? 4 : e.kind === "slot" ? Math.min(24, (e.name ?? "").length + 5) : e.kind === "fix" && e.message ? Math.min(26, e.label.length + 4) : Math.min(24, e.label.length + 4);
}
class vx {
  constructor(t, n, r, i = 300) {
    this.editor = t, this.monaco = n, this.source = r, this.delay = i, this.placed = [], this.shown = "", this.version = -1, this.previewed = [], this.timer = null, this.generation = 0, this.disposables = [], this.menu = null, this.navigator = null, this.acting = 0, this.waiting = !1, this.fixLine = -1, this.applying = !1, this.grown = [], gx(), this.preview = t.createDecorationsCollection(), this.drafts = t.createDecorationsCollection(), t.updateOptions({ quickSuggestions: !1, suggestOnTriggerCharacters: !1, wordBasedSuggestions: "off" }), this.disposables.push(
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
    ), this.rail = new cx(t, n, r), this.statements = new hx(t, n, r, (o, s) => void this.openAt(o, s), this.rail), this.statements.reserved = (o) => this.reservedAtEnd(o), this.schedule(0);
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
    this.navigator = await Gr.open(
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
    (t = this.navigator) == null || t.close(), this.navigator = await Gr.open(this.editor, this.monaco, this.source, () => this.navigatorClosed(), void 0, (n) => this.again(n));
  }
  /** The helper at a place, for a value of `expected` (after an edit that left one to write, the cursor there): what is typed goes into the code. */
  async openAt(t, n) {
    var r;
    (r = this.navigator) == null || r.close(), this.navigator = await Gr.open(this.editor, this.monaco, this.source, () => this.navigatorClosed(), { position: t, expected: n, prefix: "", typing: !0 }, (i) => this.again(i));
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
    var C, k, N;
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
    this.placed.some((d) => !p(d)) && ((N = this.menu) == null || N.close());
    for (const d of this.placed.filter((h) => !p(h)))
      this.editor.removeContentWidget(d.widget), d.decorations.clear();
    this.placed = this.placed.filter(p), this.previewed = this.previewed.filter(p);
    for (const d of this.placed) d.node.style.visibility = "";
    const m = new Set(this.placed.map((d) => d.helper.id));
    for (const d of l) m.has(d.id) || this.place(d);
    this.showCursorLine(), this.statements.avoidChips();
    const v = this.placed.find((d) => d.helper.id === c);
    v && !v.node.contains(document.activeElement) && la(v.node);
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
    var k;
    (k = this.menu) == null || k.close();
    const r = this.placed.find((N) => N.helper === n), i = (r == null ? void 0 : r.decorations.getRange(0)) ?? this.range(n.anchor), o = document.createElement("div");
    o.className = "nb-nav nb-helper-menu", o.setAttribute("role", "listbox"), o.onmousedown = (N) => {
      N.preventDefault(), N.stopPropagation();
    };
    const s = n.options;
    let l = Math.max(0, s.findIndex((N) => N.selected));
    const a = () => {
      var y;
      if (o.replaceChildren(), n.message || n.type) {
        const E = document.createElement("div");
        E.className = "nb-nav-head", E.textContent = n.message ?? n.type ?? "", o.appendChild(E);
      }
      const N = document.createElement("div");
      N.className = "nb-nav-list", s.forEach((E, w) => {
        const x = document.createElement("div");
        x.className = "nb-nav-item" + (w === l ? " nb-sel" : ""), x.setAttribute("role", "option"), x.dataset.option = E.label;
        const b = document.createElement("span");
        if (b.className = "nb-nav-name", b.textContent = E.label, x.appendChild(b), E.selected) {
          const z = document.createElement("span");
          z.className = "nb-nav-type nb-fit", z.textContent = "✓", x.appendChild(z);
        }
        x.onmouseenter = () => {
          var z;
          l !== w && (l = w, N.querySelectorAll(".nb-nav-item").forEach(($, T) => $.classList.toggle("nb-sel", T === w)), (z = E.edits) != null && z.length ? this.showPreview(E) : this.clearPreview());
        }, x.onclick = () => c(E), N.appendChild(x);
      }), o.appendChild(N);
      const d = document.createElement("span");
      d.className = "nb-nav-help", d.textContent = "↑↓ move · Enter/Tab apply · Esc close", o.appendChild(d);
      const h = s[l];
      (y = h == null ? void 0 : h.edits) != null && y.length ? this.showPreview(h) : this.clearPreview(), this.editor.layoutContentWidget(f);
    }, c = (N) => {
      var d;
      (d = N.edits) != null && d.length ? this.apply(N) : C();
    }, f = {
      getId: () => `nb-helper-menu-${n.id}`,
      getDomNode: () => o,
      getPosition: () => ({
        position: { lineNumber: i.endLineNumber, column: i.endColumn },
        preference: [this.monaco.editor.ContentWidgetPositionPreference.BELOW, this.monaco.editor.ContentWidgetPositionPreference.ABOVE]
      }),
      allowEditorOverflow: !0
    }, p = [
      this.editor.onKeyDown((N) => {
        const d = N.browserEvent.key;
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
        N.preventDefault(), N.stopPropagation();
      }),
      this.editor.onDidChangeModelContent(() => C()),
      this.editor.onDidBlurEditorWidget(() => C())
    ], m = (N) => {
      o.contains(N.target) || C();
    };
    let v = !0;
    const C = () => {
      v && (v = !1, p.forEach((N) => N.dispose()), document.removeEventListener("mousedown", m, !0), this.editor.removeContentWidget(f), this.clearPreview(), this.menu = null, this.resume());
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
    r && (this.onCursorLine(r.r) || this.editor.setPosition({ lineNumber: r.r.endLineNumber, column: r.r.endColumn }), la(r.p.node));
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
function la(e, t = 10) {
  requestAnimationFrame(() => {
    const n = e.querySelector("button");
    n == null || n.focus(), n && document.activeElement !== n && t > 0 && la(e, t - 1);
  });
}
function yx(e, t) {
  if (e === t) return null;
  let n = 0;
  const r = Math.min(e.length, t.length);
  for (; n < r && e.charCodeAt(n) === t.charCodeAt(n); ) n++;
  let i = 0;
  for (; i < r - n && e.charCodeAt(e.length - 1 - i) === t.charCodeAt(t.length - 1 - i); ) i++;
  return { start: n, end: e.length - i, text: t.slice(n, t.length - i) };
}
let Nd = !1;
function bx(e) {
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
const xx = {
  position: "relative",
  flex: 1,
  minHeight: 200,
  background: "var(--bviz-surface)"
};
function wx({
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
  const p = S.useRef(null), m = S.useRef(null), [v, C] = S.useState(!1), k = S.useRef(null), [N, d] = S.useState(null), h = S.useRef(f);
  h.current = f;
  const y = S.useCallback((b, z) => {
    p.current = b, m.current = z, bx(z), C(!0), c == null || c(b, z);
  }, [c]);
  S.useEffect(() => {
    const b = p.current, z = m.current;
    if (!v || !b || !z || !a) return;
    const $ = new vx(b, z, a);
    k.current = $, $.rail.openLowCode = h.current ? (L) => {
      var W;
      return (W = h.current) == null ? void 0 : W.call(h, L);
    } : void 0;
    const T = () => d({ ...$.rail.state }), F = $.rail.subscribe(T);
    return T(), () => {
      F(), k.current = null, d(null), $.dispose();
    };
  }, [v, a]);
  const E = S.useCallback(
    (b, z) => {
      const $ = (z == null ? void 0 : z.changes.map((T) => T.rangeOffset)) ?? [];
      t(b ?? "", $.length ? Math.min(...$) : void 0);
    },
    [t]
  ), w = S.useRef(null), x = S.useCallback(() => {
    const b = p.current, z = m.current, $ = w.current, T = b == null ? void 0 : b.getModel();
    if (!b || !z || !$ || !T) return;
    const F = $.decos.getRanges();
    z.editor.setModelMarkers(
      T,
      "ballerina-diag",
      $.items.map((L, W) => {
        const U = F[W];
        return {
          severity: L.severity,
          startLineNumber: U.startLineNumber,
          startColumn: U.startColumn,
          endLineNumber: U.endLineNumber,
          endColumn: U.endColumn,
          message: L.d.hint ? `${L.d.message}
${L.d.hint}` : L.d.message,
          source: L.d.code
        };
      })
    );
  }, []);
  return S.useEffect(() => {
    var A;
    const b = p.current, z = m.current, $ = b == null ? void 0 : b.getModel();
    if (!b || !z || !$) return;
    const T = $.getValue(), F = l ?? T, L = F === T ? null : yx(F, T), W = L ? L.text.length - (L.end - L.start) : 0, U = [], R = [];
    for (const B of s ?? []) {
      let j = typeof B.start == "number" ? B.start : Sx(F, (B.line ?? 1) - 1, B.col ?? 0), M = typeof B.end == "number" && B.end > j ? B.end : j;
      if (L && !(M <= L.start))
        if (j >= L.end)
          j += W, M += W;
        else
          continue;
      const D = $.getPositionAt(j);
      let _ = $.getPositionAt(M);
      if (_.lineNumber === D.lineNumber && _.column <= D.column) {
        const Q = $.getLineLength(D.lineNumber);
        _ = { lineNumber: D.lineNumber, column: Q > 0 ? Math.max(Q + 1, D.column + 1) : D.column + 1 };
      }
      const O = B.severity === "warning" ? z.MarkerSeverity.Warning : B.severity === "info" ? z.MarkerSeverity.Hint : z.MarkerSeverity.Error;
      U.push({ d: B, severity: O }), R.push({
        range: new z.Range(D.lineNumber, D.column, _.lineNumber, _.column),
        options: {
          stickiness: z.editor.TrackedRangeStickiness.NeverGrowsWhenTypingAtEdges,
          glyphMarginClassName: `mv2-glyph-${B.severity ?? "error"}`,
          glyphMarginHoverMessage: { value: B.hint ? `${B.message}

${B.hint}` : B.message }
        }
      });
    }
    return (A = w.current) == null || A.decos.clear(), w.current = { decos: b.createDecorationsCollection(R), items: U }, x(), () => {
      var j, M;
      (j = w.current) == null || j.decos.clear(), w.current = null;
      const B = (M = p.current) == null ? void 0 : M.getModel();
      m.current && B && m.current.editor.setModelMarkers(B, "ballerina-diag", []);
    };
  }, [s, l, v, x]), S.useEffect(() => {
    const b = p.current;
    if (!v || !b) return;
    const z = b.onDidChangeModelContent(($) => {
      const T = w.current, F = b.getModel();
      if (!T || !F || T.items.length === 0) return;
      const L = T.decos.getRanges(), W = /* @__PURE__ */ new Set();
      for (const j of $.changes) {
        const M = j.rangeOffset, D = j.rangeOffset + j.text.length;
        L.forEach((_, O) => {
          const Q = F.getOffsetAt({ lineNumber: _.startLineNumber, column: _.startColumn }), K = F.getOffsetAt({ lineNumber: _.endLineNumber, column: _.endColumn });
          M <= K && D >= Q && W.add(O);
        });
      }
      if (W.size === 0) return;
      const U = T.items.map((j, M) => M).filter((j) => !W.has(j)), R = T.decos.getRanges(), A = U.map((j) => ({ range: R[j], options: {} })), B = U.map((j) => T.items[j]);
      T.decos.set(
        A.map((j, M) => ({
          range: j.range,
          options: {
            stickiness: 1,
            glyphMarginClassName: `mv2-glyph-${B[M].d.severity ?? "error"}`,
            glyphMarginHoverMessage: { value: B[M].d.message }
          }
        }))
      ), T.items = B, x();
    });
    return () => z.dispose();
  }, [v, x]), /* @__PURE__ */ u.jsx("div", { style: { ...xx, ...r, display: "flex" }, "aria-label": n, children: /* @__PURE__ */ u.jsx("div", { style: { flex: 1, minWidth: 0, height: "100%" }, children: /* @__PURE__ */ u.jsx(
    Ub,
    {
      height: "100%",
      path: i,
      language: "ballerina",
      theme: "vs",
      value: e,
      onChange: E,
      onMount: y,
      options: {
        fontFamily: "var(--bviz-mono)",
        fontSize: 13,
        // Room between the lines for the flow rail's steps, so the rail reads as a line through them.
        lineHeight: N ? 24 : 0,
        // With the flow rail, the rail draws the line numbers after itself (its own are off).
        lineNumbers: N ? "off" : "on",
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
        overflowWidgetsDomNode: kx()
      }
    }
  ) }) });
}
function kx() {
  let e = document.getElementById("nb-monaco-overflow");
  return e || (e = document.createElement("div"), e.id = "nb-monaco-overflow", e.className = "monaco-editor", e.style.cssText = "position:fixed;top:0;left:0;width:0;height:0;z-index:50", document.body.append(e)), e;
}
function Sx(e, t, n) {
  let r = 0;
  for (let i = 0; i < t; i++) {
    const o = e.indexOf(`
`, r);
    if (o < 0) return e.length;
    r = o + 1;
  }
  return Math.min(r + n, e.length);
}
const Cx = {
  display: "flex",
  alignItems: "center",
  gap: 10,
  padding: "8px 12px",
  borderBottom: "1px solid var(--bviz-border)",
  background: "var(--bviz-surface-alt)",
  fontSize: 12,
  fontFamily: "var(--bviz-mono)"
}, Ex = {
  display: "inline-flex",
  border: "1px solid var(--bviz-border)",
  borderRadius: 6,
  overflow: "hidden"
}, zx = (e) => ({
  padding: "4px 12px",
  fontSize: 12,
  border: 0,
  background: e ? "var(--bviz-accent)" : "var(--bviz-surface)",
  color: e ? "#fff" : "var(--bviz-ink)",
  cursor: "pointer",
  fontFamily: "inherit"
}), jx = {
  display: "flex",
  gap: 0,
  padding: "0 12px",
  borderBottom: "1px solid var(--bviz-border)",
  background: "var(--bviz-surface-alt)",
  overflowX: "auto"
}, Nx = (e) => ({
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
}), Mx = {
  width: 6,
  height: 6,
  borderRadius: "50%",
  background: "var(--bviz-warn)"
}, Lx = (e) => ({
  padding: "6px 12px",
  borderTop: "1px solid var(--bviz-border)",
  fontSize: 12,
  background: e === "err" ? "#fdecea" : e === "ok" ? "#e8f5e9" : "var(--bviz-surface-alt)",
  color: e === "err" ? "var(--bviz-danger)" : e === "ok" ? "var(--bviz-ok)" : "var(--bviz-ink-muted)",
  display: "flex",
  justifyContent: "space-between",
  alignItems: "center"
}), Pr = {
  padding: "4px 10px",
  fontSize: 12,
  borderRadius: 6,
  border: "1px solid var(--bviz-border)",
  background: "var(--bviz-surface)",
  color: "var(--bviz-ink)",
  cursor: "pointer",
  fontFamily: "inherit"
};
function Tx({ mode: e, onChange: t }) {
  return /* @__PURE__ */ u.jsx("div", { style: Ex, role: "tablist", "aria-label": "Editor mode", children: ["text", "lowcode", "graph"].map((n) => /* @__PURE__ */ u.jsx(
    "button",
    {
      type: "button",
      role: "tab",
      "aria-selected": e === n,
      style: zx(e === n),
      onClick: () => t(n),
      children: n === "text" ? "Text" : n === "lowcode" ? "Low-code" : "Graph"
    },
    n
  )) });
}
function $x({
  files: e,
  activePath: t,
  dirtyPaths: n,
  onSelect: r
}) {
  return e.length <= 1 ? null : /* @__PURE__ */ u.jsx("div", { style: jx, role: "tablist", "aria-label": "Files", children: e.map((i) => /* @__PURE__ */ u.jsxs(
    "div",
    {
      role: "tab",
      "aria-selected": i.path === t,
      tabIndex: 0,
      style: Nx(i.path === t),
      onClick: () => r(i.path),
      onKeyDown: (o) => {
        (o.key === "Enter" || o.key === " ") && (o.preventDefault(), r(i.path));
      },
      children: [
        i.path,
        n.has(i.path) && /* @__PURE__ */ u.jsx("span", { style: Mx })
      ]
    },
    i.path
  )) });
}
function Px({
  state: e,
  statusText: t,
  charCount: n
}) {
  return /* @__PURE__ */ u.jsxs("div", { style: Lx(e), children: [
    /* @__PURE__ */ u.jsx("span", { children: t }),
    /* @__PURE__ */ u.jsxs("span", { style: { fontFamily: "var(--bviz-mono)" }, children: [
      n,
      " chars · saved locally"
    ] })
  ] });
}
function Rx({ result: e }) {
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
const _x = "balc.editor", Ax = 400, Th = (e) => `${_x}.${e}.v1`;
function al(e) {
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
function Ix(e, t) {
  try {
    window.localStorage.setItem(Th(e), JSON.stringify(t));
  } catch {
  }
}
const Dx = (e) => ({
  border: e ? "none" : "1px solid var(--bviz-border)",
  borderRadius: e ? 0 : 10,
  background: "var(--bviz-surface)",
  display: "flex",
  flexDirection: "column",
  ...e ? { flex: 1, minHeight: 0 } : { minHeight: 540 },
  overflow: "hidden"
});
function Ox(e) {
  const t = [];
  return e.errorCount > 0 && t.push(`${e.errorCount} error${e.errorCount === 1 ? "" : "s"}`), e.warningCount > 0 && t.push(`${e.warningCount} warning${e.warningCount === 1 ? "" : "s"}`), t.length === 0 && t.push(`${e.errors.length} issue${e.errors.length === 1 ? "" : "s"}`), t.join(", ") + (e.semanticRan ? "" : " (parse only)");
}
function Fx({ id: e, initial: t, host: n, hideTopBar: r, onEditorMount: i }) {
  var j;
  const o = S.useMemo(
    () => t.map((M) => ({ ...M })),
    [t]
  ), [s, l] = S.useState(() => {
    var D, _, O;
    const M = (D = n == null ? void 0 : n.load) == null ? void 0 : D.call(n);
    if ((_ = M == null ? void 0 : M.files) != null && _.length) return M.files;
    if (!n) {
      const Q = al(e);
      if ((O = Q == null ? void 0 : Q.files) != null && O.length) return Q.files;
    }
    return o.map((Q) => ({ ...Q }));
  }), [a, c] = S.useState(() => {
    var D, _;
    const M = (D = n == null ? void 0 : n.load) == null ? void 0 : D.call(n);
    if (M != null && M.active) return M.active;
    if (!n) {
      const O = al(e);
      if (O != null && O.active) return O.active;
    }
    return ((_ = o[0]) == null ? void 0 : _.path) ?? "";
  }), [f, p] = S.useState(() => {
    if (n) return "text";
    const M = al(e);
    return (M == null ? void 0 : M.mode) ?? "text";
  }), [m, v] = S.useState(null), [C, k] = S.useState([]), [N, d] = S.useState(!1), [h, y] = S.useState(!1), [E, w] = S.useState(null), x = S.useRef(null);
  S.useEffect(() => {
    n || Ix(e, { files: s, active: a, mode: f });
  }, [n, e, s, a, f]);
  const b = S.useRef(n == null ? void 0 : n.onChange);
  b.current = n == null ? void 0 : n.onChange, S.useEffect(() => {
    var M;
    (M = b.current) == null || M.call(b, s);
  }, [s]), S.useEffect(() => {
    if (n != null && n.subscribe)
      return n.subscribe((M) => {
        l(M.map((D) => ({ ...D })));
      });
  }, [n]), S.useEffect(() => {
    if (n != null && n.disableValidation) {
      d(!1), v(null);
      return;
    }
    return d(!0), x.current != null && window.clearTimeout(x.current), x.current = window.setTimeout(async () => {
      const M = s.map((_) => `// === ${_.path} ===
${_.content}`).join(`
`), D = await ph(M);
      v(D), k(s.map((_) => ({ path: _.path, content: _.content }))), d(!1);
    }, Ax), () => {
      x.current != null && window.clearTimeout(x.current);
    };
  }, [s, n]);
  const z = S.useMemo(
    () => s.find((M) => M.path === a) ?? s[0],
    [s, a]
  ), $ = S.useMemo(() => {
    const M = /* @__PURE__ */ new Map();
    let D = 2, _ = 0;
    for (const O of C) {
      const Q = `// === ${O.path} ===
`;
      _ += Q.length;
      const K = O.content.split(`
`).length;
      M.set(O.path, { lineStart: D, byteStart: _, lineCount: K }), _ += O.content.length + 1, D += K + 1;
    }
    return M;
  }, [C]), T = S.useMemo(() => {
    const M = m == null ? void 0 : m.errors;
    if (!(M != null && M.length)) return [];
    const D = $.get(a ?? "");
    if (!D) return M;
    const { lineStart: _, byteStart: O, lineCount: Q } = D;
    return M.filter((K) => {
      const J = K.line ?? _;
      return J >= _ && J < _ + Q;
    }).map((K) => ({
      ...K,
      line: (K.line ?? _) - _ + 1,
      start: K.start != null ? K.start - O : void 0,
      end: K.end != null ? K.end - O : void 0
    }));
  }, [m, $, a]), F = S.useMemo(() => {
    const M = /* @__PURE__ */ new Map();
    for (const D of o) M.set(D.path, D.content);
    return M;
  }, [o]), L = S.useMemo(() => {
    const M = /* @__PURE__ */ new Set();
    for (const D of s)
      F.get(D.path) !== D.content && M.add(D.path);
    return M;
  }, [s, F]), W = S.useCallback(
    (M) => {
      l(
        (D) => D.map((_) => _.path === a ? { ..._, content: M } : _)
      );
    },
    [a]
  ), U = S.useCallback(() => {
    var D;
    if (!window.confirm("Discard local changes and restore the original program?"))
      return;
    const M = o.map((_) => ({ ..._ }));
    l(M), c(((D = M[0]) == null ? void 0 : D.path) ?? "");
  }, [o]), R = S.useCallback(
    (M, D) => {
      l(
        (_) => _.map((O) => {
          if (O.path !== M.file) return O;
          const Q = O.content.slice(0, M.bodySpan.start), K = O.content.slice(M.bodySpan.end);
          return { ...O, content: Q + D + K };
        })
      );
    },
    []
  ), A = E ? "err" : N ? "pending" : m == null ? "none" : m.loadError ? "err" : m.valid ? "ok" : "err", B = E ? `Save failed: ${E}` : N ? "Validating…" : m == null ? n != null && n.disableValidation ? "Ready (host-managed validation)" : "Ready" : m.loadError ? m.loadError : m.valid && m.warningCount === 0 ? m.semanticRan ? "Parse + semantic OK" : "Parse OK" : Ox(m);
  return /* @__PURE__ */ u.jsx(
    "div",
    {
      className: "mv2-demo balc-editor-mount",
      style: r ? { padding: 0, flex: 1, minHeight: 0, display: "flex", flexDirection: "column" } : { padding: 0 },
      children: /* @__PURE__ */ u.jsxs("div", { style: Dx(!!r), children: [
        !r && /* @__PURE__ */ u.jsxs("div", { style: Cx, children: [
          /* @__PURE__ */ u.jsx("strong", { style: { fontSize: 12 }, children: "Ballerina Live Editor" }),
          /* @__PURE__ */ u.jsx(Tx, { mode: f, onChange: p }),
          /* @__PURE__ */ u.jsx("span", { style: { flex: 1 } }),
          /* @__PURE__ */ u.jsx("span", { style: { color: "var(--bviz-ink-muted)" }, children: L.size > 0 ? `${L.size} file${L.size === 1 ? "" : "s"} modified` : "unmodified" }),
          (n == null ? void 0 : n.save) && /* @__PURE__ */ u.jsx(
            "button",
            {
              type: "button",
              style: {
                ...Pr,
                background: L.size > 0 ? "var(--bviz-accent)" : Pr.background,
                color: L.size > 0 ? "#fff" : Pr.color,
                borderColor: L.size > 0 ? "var(--bviz-accent)" : Pr.borderColor
              },
              onClick: async () => {
                if (n.save) {
                  y(!0), w(null);
                  try {
                    await n.save(s);
                  } catch (M) {
                    w(M instanceof Error ? M.message : String(M));
                  } finally {
                    y(!1);
                  }
                }
              },
              disabled: h || L.size === 0,
              title: "Write the current contents back to disk",
              children: h ? "… Saving" : "💾 Save"
            }
          ),
          /* @__PURE__ */ u.jsx(
            "button",
            {
              type: "button",
              style: Pr,
              onClick: U,
              title: "Restore the original program",
              children: "⟳ Reset"
            }
          )
        ] }),
        r || f === "text" ? /* @__PURE__ */ u.jsxs(u.Fragment, { children: [
          !r && /* @__PURE__ */ u.jsx(
            $x,
            {
              files: s,
              activePath: a,
              dirtyPaths: L,
              onSelect: c
            }
          ),
          /* @__PURE__ */ u.jsx(
            wx,
            {
              path: z == null ? void 0 : z.path,
              value: (z == null ? void 0 : z.content) ?? "",
              onChange: W,
              ariaLabel: `Source for ${(z == null ? void 0 : z.path) ?? ""}`,
              diagnostics: T,
              diagnosticsText: (j = C.find((M) => M.path === (z == null ? void 0 : z.path))) == null ? void 0 : j.content,
              helpers: z != null && z.path.endsWith(".bal") ? P0 : null,
              onEditorMount: i
            },
            z == null ? void 0 : z.path
          ),
          /* @__PURE__ */ u.jsx(
            Px,
            {
              state: A,
              statusText: B,
              charCount: (z == null ? void 0 : z.content.length) ?? 0
            }
          ),
          m && /* @__PURE__ */ u.jsx(Rx, { result: m })
        ] }) : f === "lowcode" && !r ? /* @__PURE__ */ u.jsx("div", { style: { flex: 1, display: "flex", padding: 12 }, children: /* @__PURE__ */ u.jsx(gy, { files: s, onPatchBody: R }) }) : r ? null : /* @__PURE__ */ u.jsx("div", { style: { flex: 1, display: "flex", padding: 12 }, children: /* @__PURE__ */ u.jsx(
          N0,
          {
            files: s,
            onFilesChange: (M) => l(M)
          }
        ) })
      ] })
    }
  );
}
function Hx(e) {
  const t = e.worker instanceof Worker ? e.worker : new Worker(e.worker, { type: "module" });
  t.postMessage({ type: "init", engineBase: e.engineBase, model: e.model });
  let n = 1;
  const r = /* @__PURE__ */ new Map();
  t.onmessage = (o) => {
    var a, c;
    const s = o.data, l = r.get(s.id);
    l && (s.type === "event" ? (a = l.onEvent) == null || a.call(l, s.event) : s.type === "evalResult" ? (c = l.onResult) == null || c.call(l, s.result, s.done, s.total) : s.type === "done" ? (r.delete(s.id), l.resolve(s.edits ?? s.summary)) : s.type === "error" && (r.delete(s.id), l.reject(new Error(s.message))));
  };
  const i = (o, s, l) => new Promise((a, c) => {
    if (l != null && l.aborted) return c(new Error("cancelled"));
    const f = n++;
    r.set(f, { resolve: a, reject: c, ...s }), l == null || l.addEventListener("abort", () => t.postMessage({ type: "cancel", id: f }), { once: !0 }), t.postMessage({ ...o, id: f });
  });
  return {
    run: (o, s, l, a) => i({ type: "run", prompt: o, ctx: s }, { onEvent: l }, a),
    runEval: (o = {}) => i({ type: "eval", only: o.only }, { onEvent: o.onEvent, onResult: o.onResult }, o.signal),
    dispose: () => t.terminate()
  };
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
let Wx = 0;
const Ld = (e, t) => {
  var n;
  return t && e.some((r) => r.path === t) ? t : (n = e.find((r) => r.path.endsWith(".bal"))) == null ? void 0 : n.path;
};
function Bx(e) {
  const [t, n] = S.useState({ files: e.initial, active: Ld(e.initial, e.active) }), [r, i] = S.useState(0);
  S.useEffect(
    () => e.listen((l, a) => {
      n({ files: l, active: Ld(l, a) }), i((c) => c + 1);
    }),
    [e]
  );
  const { files: o, active: s } = t;
  return /* @__PURE__ */ u.jsx(
    Fx,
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
function Ux(e, t) {
  var c;
  t.engineBase && Qv(new URL(t.engineBase, document.baseURI).href), ux(t.agent);
  let n = t.files, r = null, i = t.active ?? ((c = t.files.find((f) => f.path.endsWith(".bal"))) == null ? void 0 : c.path), o = null, s = null;
  const l = (f) => {
    var p;
    if (!o) return void (s = f);
    s = null, o.revealLineInCenter(f), o.setPosition({ lineNumber: f, column: ((p = o.getModel()) == null ? void 0 : p.getLineFirstNonWhitespaceColumn(f)) || 1 }), o.focus();
  }, a = Vp(e);
  return e.classList.add("nbalc-editor"), a.render(
    /* @__PURE__ */ u.jsx(
      Bx,
      {
        id: `embed${Wx++}`,
        initial: t.files,
        active: t.active,
        listen: (f) => (r = f, () => r = null),
        onChange: (f) => {
          var p;
          n = f, (p = t.onChange) == null || p.call(t, f);
        },
        onEditor: (f) => {
          o = f, s !== null && setTimeout(() => s !== null && l(s), 0);
        }
      }
    )
  ), {
    setFiles(f, p) {
      var m;
      n = f, i = p ?? ((m = f.find((v) => v.path.endsWith(".bal"))) == null ? void 0 : m.path), o = null, r == null || r(f, p);
    },
    goTo(f, p) {
      f !== i ? (i = f, o = null, s = p, r == null || r(n, f)) : l(p);
    },
    files: () => n,
    run: () => R0(Md(n)),
    async errors() {
      return (await ph(Md(n))).errors.filter((p) => !p.severity || p.severity === "error").map((p) => ({ message: p.message, line: p.line }));
    },
    dispose: () => a.unmount()
  };
}
export {
  Hx as createWorkerAgentHost,
  Ux as mountEditor
};
