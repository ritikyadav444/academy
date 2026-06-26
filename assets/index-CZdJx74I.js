(function () {
  const r = document.createElement("link").relList;
  if (r && r.supports && r.supports("modulepreload")) return;
  for (const m of document.querySelectorAll('link[rel="modulepreload"]')) o(m);
  new MutationObserver((m) => {
    for (const p of m)
      if (p.type === "childList")
        for (const b of p.addedNodes)
          b.tagName === "LINK" && b.rel === "modulepreload" && o(b);
  }).observe(document, { childList: !0, subtree: !0 });
  function d(m) {
    const p = {};
    return (
      m.integrity && (p.integrity = m.integrity),
      m.referrerPolicy && (p.referrerPolicy = m.referrerPolicy),
      m.crossOrigin === "use-credentials"
        ? (p.credentials = "include")
        : m.crossOrigin === "anonymous"
          ? (p.credentials = "omit")
          : (p.credentials = "same-origin"),
      p
    );
  }
  function o(m) {
    if (m.ep) return;
    m.ep = !0;
    const p = d(m);
    fetch(m.href, p);
  }
})();
var Bc = { exports: {} },
  Un = {};
var uo;
function B3() {
  if (uo) return Un;
  uo = 1;
  var c = Symbol.for("react.transitional.element"),
    r = Symbol.for("react.fragment");
  function d(o, m, p) {
    var b = null;
    if (
      (p !== void 0 && (b = "" + p),
        m.key !== void 0 && (b = "" + m.key),
        "key" in m)
    ) {
      p = {};
      for (var T in m) T !== "key" && (p[T] = m[T]);
    } else p = m;
    return (
      (m = p.ref),
      { $$typeof: c, type: o, key: b, ref: m !== void 0 ? m : null, props: p }
    );
  }
  return ((Un.Fragment = r), (Un.jsx = d), (Un.jsxs = d), Un);
}
var co;
function L3() {
  return (co || ((co = 1), (Bc.exports = B3())), Bc.exports);
}
var u = L3(),
  Lc = { exports: {} },
  I = {};
var so;
function V3() {
  if (so) return I;
  so = 1;
  var c = Symbol.for("react.transitional.element"),
    r = Symbol.for("react.portal"),
    d = Symbol.for("react.fragment"),
    o = Symbol.for("react.strict_mode"),
    m = Symbol.for("react.profiler"),
    p = Symbol.for("react.consumer"),
    b = Symbol.for("react.context"),
    T = Symbol.for("react.forward_ref"),
    j = Symbol.for("react.suspense"),
    g = Symbol.for("react.memo"),
    C = Symbol.for("react.lazy"),
    w = Symbol.for("react.activity"),
    U = Symbol.iterator;
  function Q(y) {
    return y === null || typeof y != "object"
      ? null
      : ((y = (U && y[U]) || y["@@iterator"]),
        typeof y == "function" ? y : null);
  }
  var W = {
    isMounted: function () {
      return !1;
    },
    enqueueForceUpdate: function () { },
    enqueueReplaceState: function () { },
    enqueueSetState: function () { },
  },
    G = Object.assign,
    V = {};
  function Z(y, D, B) {
    ((this.props = y),
      (this.context = D),
      (this.refs = V),
      (this.updater = B || W));
  }
  ((Z.prototype.isReactComponent = {}),
    (Z.prototype.setState = function (y, D) {
      if (typeof y != "object" && typeof y != "function" && y != null)
        throw Error(
          "takes an object of state variables to update or a function which returns an object of state variables.",
        );
      this.updater.enqueueSetState(this, y, D, "setState");
    }),
    (Z.prototype.forceUpdate = function (y) {
      this.updater.enqueueForceUpdate(this, y, "forceUpdate");
    }));
  function Y() { }
  Y.prototype = Z.prototype;
  function J(y, D, B) {
    ((this.props = y),
      (this.context = D),
      (this.refs = V),
      (this.updater = B || W));
  }
  var xe = (J.prototype = new Y());
  ((xe.constructor = J), G(xe, Z.prototype), (xe.isPureReactComponent = !0));
  var ge = Array.isArray;
  function Te() { }
  var P = { H: null, A: null, T: null, S: null },
    Ce = Object.prototype.hasOwnProperty;
  function ke(y, D, B) {
    var k = B.ref;
    return {
      $$typeof: c,
      type: y,
      key: D,
      ref: k !== void 0 ? k : null,
      props: B,
    };
  }
  function yt(y, D) {
    return ke(y.type, D, y.props);
  }
  function Dt(y) {
    return typeof y == "object" && y !== null && y.$$typeof === c;
  }
  function Pe(y) {
    var D = { "=": "=0", ":": "=2" };
    return (
      "$" +
      y.replace(/[=:]/g, function (B) {
        return D[B];
      })
    );
  }
  var Hl = /\/+/g;
  function Vt(y, D) {
    return typeof y == "object" && y !== null && y.key != null
      ? Pe("" + y.key)
      : D.toString(36);
  }
  function _t(y) {
    switch (y.status) {
      case "fulfilled":
        return y.value;
      case "rejected":
        throw y.reason;
      default:
        switch (
        (typeof y.status == "string"
          ? y.then(Te, Te)
          : ((y.status = "pending"),
            y.then(
              function (D) {
                y.status === "pending" &&
                  ((y.status = "fulfilled"), (y.value = D));
              },
              function (D) {
                y.status === "pending" &&
                  ((y.status = "rejected"), (y.reason = D));
              },
            )),
          y.status)
        ) {
          case "fulfilled":
            return y.value;
          case "rejected":
            throw y.reason;
        }
    }
    throw y;
  }
  function _(y, D, B, k, ee) {
    var ne = typeof y;
    (ne === "undefined" || ne === "boolean") && (y = null);
    var me = !1;
    if (y === null) me = !0;
    else
      switch (ne) {
        case "bigint":
        case "string":
        case "number":
          me = !0;
          break;
        case "object":
          switch (y.$$typeof) {
            case c:
            case r:
              me = !0;
              break;
            case C:
              return ((me = y._init), _(me(y._payload), D, B, k, ee));
          }
      }
    if (me)
      return (
        (ee = ee(y)),
        (me = k === "" ? "." + Vt(y, 0) : k),
        ge(ee)
          ? ((B = ""),
            me != null && (B = me.replace(Hl, "$&/") + "/"),
            _(ee, D, B, "", function (ka) {
              return ka;
            }))
          : ee != null &&
          (Dt(ee) &&
            (ee = yt(
              ee,
              B +
              (ee.key == null || (y && y.key === ee.key)
                ? ""
                : ("" + ee.key).replace(Hl, "$&/") + "/") +
              me,
            )),
            D.push(ee)),
        1
      );
    me = 0;
    var Fe = k === "" ? "." : k + ":";
    if (ge(y))
      for (var Re = 0; Re < y.length; Re++)
        ((k = y[Re]), (ne = Fe + Vt(k, Re)), (me += _(k, D, B, ne, ee)));
    else if (((Re = Q(y)), typeof Re == "function"))
      for (y = Re.call(y), Re = 0; !(k = y.next()).done;)
        ((k = k.value), (ne = Fe + Vt(k, Re++)), (me += _(k, D, B, ne, ee)));
    else if (ne === "object") {
      if (typeof y.then == "function") return _(_t(y), D, B, k, ee);
      throw (
        (D = String(y)),
        Error(
          "Objects are not valid as a React child (found: " +
          (D === "[object Object]"
            ? "object with keys {" + Object.keys(y).join(", ") + "}"
            : D) +
          "). If you meant to render a collection of children, use an array instead.",
        )
      );
    }
    return me;
  }
  function q(y, D, B) {
    if (y == null) return y;
    var k = [],
      ee = 0;
    return (
      _(y, k, "", "", function (ne) {
        return D.call(B, ne, ee++);
      }),
      k
    );
  }
  function F(y) {
    if (y._status === -1) {
      var D = y._result;
      ((D = D()),
        D.then(
          function (B) {
            (y._status === 0 || y._status === -1) &&
              ((y._status = 1), (y._result = B));
          },
          function (B) {
            (y._status === 0 || y._status === -1) &&
              ((y._status = 2), (y._result = B));
          },
        ),
        y._status === -1 && ((y._status = 0), (y._result = D)));
    }
    if (y._status === 1) return y._result.default;
    throw y._result;
  }
  var ye =
    typeof reportError == "function"
      ? reportError
      : function (y) {
        if (
          typeof window == "object" &&
          typeof window.ErrorEvent == "function"
        ) {
          var D = new window.ErrorEvent("error", {
            bubbles: !0,
            cancelable: !0,
            message:
              typeof y == "object" &&
                y !== null &&
                typeof y.message == "string"
                ? String(y.message)
                : String(y),
            error: y,
          });
          if (!window.dispatchEvent(D)) return;
        } else if (
          typeof process == "object" &&
          typeof process.emit == "function"
        ) {
          process.emit("uncaughtException", y);
          return;
        }
        console.error(y);
      },
    Se = {
      map: q,
      forEach: function (y, D, B) {
        q(
          y,
          function () {
            D.apply(this, arguments);
          },
          B,
        );
      },
      count: function (y) {
        var D = 0;
        return (
          q(y, function () {
            D++;
          }),
          D
        );
      },
      toArray: function (y) {
        return (
          q(y, function (D) {
            return D;
          }) || []
        );
      },
      only: function (y) {
        if (!Dt(y))
          throw Error(
            "React.Children.only expected to receive a single React element child.",
          );
        return y;
      },
    };
  return (
    (I.Activity = w),
    (I.Children = Se),
    (I.Component = Z),
    (I.Fragment = d),
    (I.Profiler = m),
    (I.PureComponent = J),
    (I.StrictMode = o),
    (I.Suspense = j),
    (I.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE = P),
    (I.__COMPILER_RUNTIME = {
      __proto__: null,
      c: function (y) {
        return P.H.useMemoCache(y);
      },
    }),
    (I.cache = function (y) {
      return function () {
        return y.apply(null, arguments);
      };
    }),
    (I.cacheSignal = function () {
      return null;
    }),
    (I.cloneElement = function (y, D, B) {
      if (y == null)
        throw Error(
          "The argument must be a React element, but you passed " + y + ".",
        );
      var k = G({}, y.props),
        ee = y.key;
      if (D != null)
        for (ne in (D.key !== void 0 && (ee = "" + D.key), D))
          !Ce.call(D, ne) ||
            ne === "key" ||
            ne === "__self" ||
            ne === "__source" ||
            (ne === "ref" && D.ref === void 0) ||
            (k[ne] = D[ne]);
      var ne = arguments.length - 2;
      if (ne === 1) k.children = B;
      else if (1 < ne) {
        for (var me = Array(ne), Fe = 0; Fe < ne; Fe++)
          me[Fe] = arguments[Fe + 2];
        k.children = me;
      }
      return ke(y.type, ee, k);
    }),
    (I.createContext = function (y) {
      return (
        (y = {
          $$typeof: b,
          _currentValue: y,
          _currentValue2: y,
          _threadCount: 0,
          Provider: null,
          Consumer: null,
        }),
        (y.Provider = y),
        (y.Consumer = { $$typeof: p, _context: y }),
        y
      );
    }),
    (I.createElement = function (y, D, B) {
      var k,
        ee = {},
        ne = null;
      if (D != null)
        for (k in (D.key !== void 0 && (ne = "" + D.key), D))
          Ce.call(D, k) &&
            k !== "key" &&
            k !== "__self" &&
            k !== "__source" &&
            (ee[k] = D[k]);
      var me = arguments.length - 2;
      if (me === 1) ee.children = B;
      else if (1 < me) {
        for (var Fe = Array(me), Re = 0; Re < me; Re++)
          Fe[Re] = arguments[Re + 2];
        ee.children = Fe;
      }
      if (y && y.defaultProps)
        for (k in ((me = y.defaultProps), me))
          ee[k] === void 0 && (ee[k] = me[k]);
      return ke(y, ne, ee);
    }),
    (I.createRef = function () {
      return { current: null };
    }),
    (I.forwardRef = function (y) {
      return { $$typeof: T, render: y };
    }),
    (I.isValidElement = Dt),
    (I.lazy = function (y) {
      return { $$typeof: C, _payload: { _status: -1, _result: y }, _init: F };
    }),
    (I.memo = function (y, D) {
      return { $$typeof: g, type: y, compare: D === void 0 ? null : D };
    }),
    (I.startTransition = function (y) {
      var D = P.T,
        B = {};
      P.T = B;
      try {
        var k = y(),
          ee = P.S;
        (ee !== null && ee(B, k),
          typeof k == "object" &&
          k !== null &&
          typeof k.then == "function" &&
          k.then(Te, ye));
      } catch (ne) {
        ye(ne);
      } finally {
        (D !== null && B.types !== null && (D.types = B.types), (P.T = D));
      }
    }),
    (I.unstable_useCacheRefresh = function () {
      return P.H.useCacheRefresh();
    }),
    (I.use = function (y) {
      return P.H.use(y);
    }),
    (I.useActionState = function (y, D, B) {
      return P.H.useActionState(y, D, B);
    }),
    (I.useCallback = function (y, D) {
      return P.H.useCallback(y, D);
    }),
    (I.useContext = function (y) {
      return P.H.useContext(y);
    }),
    (I.useDebugValue = function () { }),
    (I.useDeferredValue = function (y, D) {
      return P.H.useDeferredValue(y, D);
    }),
    (I.useEffect = function (y, D) {
      return P.H.useEffect(y, D);
    }),
    (I.useEffectEvent = function (y) {
      return P.H.useEffectEvent(y);
    }),
    (I.useId = function () {
      return P.H.useId();
    }),
    (I.useImperativeHandle = function (y, D, B) {
      return P.H.useImperativeHandle(y, D, B);
    }),
    (I.useInsertionEffect = function (y, D) {
      return P.H.useInsertionEffect(y, D);
    }),
    (I.useLayoutEffect = function (y, D) {
      return P.H.useLayoutEffect(y, D);
    }),
    (I.useMemo = function (y, D) {
      return P.H.useMemo(y, D);
    }),
    (I.useOptimistic = function (y, D) {
      return P.H.useOptimistic(y, D);
    }),
    (I.useReducer = function (y, D, B) {
      return P.H.useReducer(y, D, B);
    }),
    (I.useRef = function (y) {
      return P.H.useRef(y);
    }),
    (I.useState = function (y) {
      return P.H.useState(y);
    }),
    (I.useSyncExternalStore = function (y, D, B) {
      return P.H.useSyncExternalStore(y, D, B);
    }),
    (I.useTransition = function () {
      return P.H.useTransition();
    }),
    (I.version = "19.2.3"),
    I
  );
}
var ro;
function $c() {
  return (ro || ((ro = 1), (Lc.exports = V3())), Lc.exports);
}
var M = $c(),
  Vc = { exports: {} },
  qn = {},
  Yc = { exports: {} },
  kc = {};
var oo;
function Y3() {
  return (
    oo ||
    ((oo = 1),
      (function (c) {
        function r(_, q) {
          var F = _.length;
          _.push(q);
          e: for (; 0 < F;) {
            var ye = (F - 1) >>> 1,
              Se = _[ye];
            if (0 < m(Se, q)) ((_[ye] = q), (_[F] = Se), (F = ye));
            else break e;
          }
        }
        function d(_) {
          return _.length === 0 ? null : _[0];
        }
        function o(_) {
          if (_.length === 0) return null;
          var q = _[0],
            F = _.pop();
          if (F !== q) {
            _[0] = F;
            e: for (var ye = 0, Se = _.length, y = Se >>> 1; ye < y;) {
              var D = 2 * (ye + 1) - 1,
                B = _[D],
                k = D + 1,
                ee = _[k];
              if (0 > m(B, F))
                k < Se && 0 > m(ee, B)
                  ? ((_[ye] = ee), (_[k] = F), (ye = k))
                  : ((_[ye] = B), (_[D] = F), (ye = D));
              else if (k < Se && 0 > m(ee, F))
                ((_[ye] = ee), (_[k] = F), (ye = k));
              else break e;
            }
          }
          return q;
        }
        function m(_, q) {
          var F = _.sortIndex - q.sortIndex;
          return F !== 0 ? F : _.id - q.id;
        }
        if (
          ((c.unstable_now = void 0),
            typeof performance == "object" &&
            typeof performance.now == "function")
        ) {
          var p = performance;
          c.unstable_now = function () {
            return p.now();
          };
        } else {
          var b = Date,
            T = b.now();
          c.unstable_now = function () {
            return b.now() - T;
          };
        }
        var j = [],
          g = [],
          C = 1,
          w = null,
          U = 3,
          Q = !1,
          W = !1,
          G = !1,
          V = !1,
          Z = typeof setTimeout == "function" ? setTimeout : null,
          Y = typeof clearTimeout == "function" ? clearTimeout : null,
          J = typeof setImmediate < "u" ? setImmediate : null;
        function xe(_) {
          for (var q = d(g); q !== null;) {
            if (q.callback === null) o(g);
            else if (q.startTime <= _)
              (o(g), (q.sortIndex = q.expirationTime), r(j, q));
            else break;
            q = d(g);
          }
        }
        function ge(_) {
          if (((G = !1), xe(_), !W))
            if (d(j) !== null) ((W = !0), Te || ((Te = !0), Pe()));
            else {
              var q = d(g);
              q !== null && _t(ge, q.startTime - _);
            }
        }
        var Te = !1,
          P = -1,
          Ce = 5,
          ke = -1;
        function yt() {
          return V ? !0 : !(c.unstable_now() - ke < Ce);
        }
        function Dt() {
          if (((V = !1), Te)) {
            var _ = c.unstable_now();
            ke = _;
            var q = !0;
            try {
              e: {
                ((W = !1), G && ((G = !1), Y(P), (P = -1)), (Q = !0));
                var F = U;
                try {
                  t: {
                    for (
                      xe(_), w = d(j);
                      w !== null && !(w.expirationTime > _ && yt());
                    ) {
                      var ye = w.callback;
                      if (typeof ye == "function") {
                        ((w.callback = null), (U = w.priorityLevel));
                        var Se = ye(w.expirationTime <= _);
                        if (((_ = c.unstable_now()), typeof Se == "function")) {
                          ((w.callback = Se), xe(_), (q = !0));
                          break t;
                        }
                        (w === d(j) && o(j), xe(_));
                      } else o(j);
                      w = d(j);
                    }
                    if (w !== null) q = !0;
                    else {
                      var y = d(g);
                      (y !== null && _t(ge, y.startTime - _), (q = !1));
                    }
                  }
                  break e;
                } finally {
                  ((w = null), (U = F), (Q = !1));
                }
                q = void 0;
              }
            } finally {
              q ? Pe() : (Te = !1);
            }
          }
        }
        var Pe;
        if (typeof J == "function")
          Pe = function () {
            J(Dt);
          };
        else if (typeof MessageChannel < "u") {
          var Hl = new MessageChannel(),
            Vt = Hl.port2;
          ((Hl.port1.onmessage = Dt),
            (Pe = function () {
              Vt.postMessage(null);
            }));
        } else
          Pe = function () {
            Z(Dt, 0);
          };
        function _t(_, q) {
          P = Z(function () {
            _(c.unstable_now());
          }, q);
        }
        ((c.unstable_IdlePriority = 5),
          (c.unstable_ImmediatePriority = 1),
          (c.unstable_LowPriority = 4),
          (c.unstable_NormalPriority = 3),
          (c.unstable_Profiling = null),
          (c.unstable_UserBlockingPriority = 2),
          (c.unstable_cancelCallback = function (_) {
            _.callback = null;
          }),
          (c.unstable_forceFrameRate = function (_) {
            0 > _ || 125 < _
              ? console.error(
                "forceFrameRate takes a positive int between 0 and 125, forcing frame rates higher than 125 fps is not supported",
              )
              : (Ce = 0 < _ ? Math.floor(1e3 / _) : 5);
          }),
          (c.unstable_getCurrentPriorityLevel = function () {
            return U;
          }),
          (c.unstable_next = function (_) {
            switch (U) {
              case 1:
              case 2:
              case 3:
                var q = 3;
                break;
              default:
                q = U;
            }
            var F = U;
            U = q;
            try {
              return _();
            } finally {
              U = F;
            }
          }),
          (c.unstable_requestPaint = function () {
            V = !0;
          }),
          (c.unstable_runWithPriority = function (_, q) {
            switch (_) {
              case 1:
              case 2:
              case 3:
              case 4:
              case 5:
                break;
              default:
                _ = 3;
            }
            var F = U;
            U = _;
            try {
              return q();
            } finally {
              U = F;
            }
          }),
          (c.unstable_scheduleCallback = function (_, q, F) {
            var ye = c.unstable_now();
            switch (
            (typeof F == "object" && F !== null
              ? ((F = F.delay),
                (F = typeof F == "number" && 0 < F ? ye + F : ye))
              : (F = ye),
              _)
            ) {
              case 1:
                var Se = -1;
                break;
              case 2:
                Se = 250;
                break;
              case 5:
                Se = 1073741823;
                break;
              case 4:
                Se = 1e4;
                break;
              default:
                Se = 5e3;
            }
            return (
              (Se = F + Se),
              (_ = {
                id: C++,
                callback: q,
                priorityLevel: _,
                startTime: F,
                expirationTime: Se,
                sortIndex: -1,
              }),
              F > ye
                ? ((_.sortIndex = F),
                  r(g, _),
                  d(j) === null &&
                  _ === d(g) &&
                  (G ? (Y(P), (P = -1)) : (G = !0), _t(ge, F - ye)))
                : ((_.sortIndex = Se),
                  r(j, _),
                  W || Q || ((W = !0), Te || ((Te = !0), Pe()))),
              _
            );
          }),
          (c.unstable_shouldYield = yt),
          (c.unstable_wrapCallback = function (_) {
            var q = U;
            return function () {
              var F = U;
              U = q;
              try {
                return _.apply(this, arguments);
              } finally {
                U = F;
              }
            };
          }));
      })(kc)),
    kc
  );
}
var fo;
function k3() {
  return (fo || ((fo = 1), (Yc.exports = Y3())), Yc.exports);
}
var Gc = { exports: {} },
  $e = {};
var mo;
function G3() {
  if (mo) return $e;
  mo = 1;
  var c = $c();
  function r(j) {
    var g = "https://react.dev/errors/" + j;
    if (1 < arguments.length) {
      g += "?args[]=" + encodeURIComponent(arguments[1]);
      for (var C = 2; C < arguments.length; C++)
        g += "&args[]=" + encodeURIComponent(arguments[C]);
    }
    return (
      "Minified React error #" +
      j +
      "; visit " +
      g +
      " for the full message or use the non-minified dev environment for full errors and additional helpful warnings."
    );
  }
  function d() { }
  var o = {
    d: {
      f: d,
      r: function () {
        throw Error(r(522));
      },
      D: d,
      C: d,
      L: d,
      m: d,
      X: d,
      S: d,
      M: d,
    },
    p: 0,
    findDOMNode: null,
  },
    m = Symbol.for("react.portal");
  function p(j, g, C) {
    var w =
      3 < arguments.length && arguments[3] !== void 0 ? arguments[3] : null;
    return {
      $$typeof: m,
      key: w == null ? null : "" + w,
      children: j,
      containerInfo: g,
      implementation: C,
    };
  }
  var b = c.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE;
  function T(j, g) {
    if (j === "font") return "";
    if (typeof g == "string") return g === "use-credentials" ? g : "";
  }
  return (
    ($e.__DOM_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE = o),
    ($e.createPortal = function (j, g) {
      var C =
        2 < arguments.length && arguments[2] !== void 0 ? arguments[2] : null;
      if (!g || (g.nodeType !== 1 && g.nodeType !== 9 && g.nodeType !== 11))
        throw Error(r(299));
      return p(j, g, null, C);
    }),
    ($e.flushSync = function (j) {
      var g = b.T,
        C = o.p;
      try {
        if (((b.T = null), (o.p = 2), j)) return j();
      } finally {
        ((b.T = g), (o.p = C), o.d.f());
      }
    }),
    ($e.preconnect = function (j, g) {
      typeof j == "string" &&
        (g
          ? ((g = g.crossOrigin),
            (g =
              typeof g == "string"
                ? g === "use-credentials"
                  ? g
                  : ""
                : void 0))
          : (g = null),
          o.d.C(j, g));
    }),
    ($e.prefetchDNS = function (j) {
      typeof j == "string" && o.d.D(j);
    }),
    ($e.preinit = function (j, g) {
      if (typeof j == "string" && g && typeof g.as == "string") {
        var C = g.as,
          w = T(C, g.crossOrigin),
          U = typeof g.integrity == "string" ? g.integrity : void 0,
          Q = typeof g.fetchPriority == "string" ? g.fetchPriority : void 0;
        C === "style"
          ? o.d.S(j, typeof g.precedence == "string" ? g.precedence : void 0, {
            crossOrigin: w,
            integrity: U,
            fetchPriority: Q,
          })
          : C === "script" &&
          o.d.X(j, {
            crossOrigin: w,
            integrity: U,
            fetchPriority: Q,
            nonce: typeof g.nonce == "string" ? g.nonce : void 0,
          });
      }
    }),
    ($e.preinitModule = function (j, g) {
      if (typeof j == "string")
        if (typeof g == "object" && g !== null) {
          if (g.as == null || g.as === "script") {
            var C = T(g.as, g.crossOrigin);
            o.d.M(j, {
              crossOrigin: C,
              integrity: typeof g.integrity == "string" ? g.integrity : void 0,
              nonce: typeof g.nonce == "string" ? g.nonce : void 0,
            });
          }
        } else g == null && o.d.M(j);
    }),
    ($e.preload = function (j, g) {
      if (
        typeof j == "string" &&
        typeof g == "object" &&
        g !== null &&
        typeof g.as == "string"
      ) {
        var C = g.as,
          w = T(C, g.crossOrigin);
        o.d.L(j, C, {
          crossOrigin: w,
          integrity: typeof g.integrity == "string" ? g.integrity : void 0,
          nonce: typeof g.nonce == "string" ? g.nonce : void 0,
          type: typeof g.type == "string" ? g.type : void 0,
          fetchPriority:
            typeof g.fetchPriority == "string" ? g.fetchPriority : void 0,
          referrerPolicy:
            typeof g.referrerPolicy == "string" ? g.referrerPolicy : void 0,
          imageSrcSet:
            typeof g.imageSrcSet == "string" ? g.imageSrcSet : void 0,
          imageSizes: typeof g.imageSizes == "string" ? g.imageSizes : void 0,
          media: typeof g.media == "string" ? g.media : void 0,
        });
      }
    }),
    ($e.preloadModule = function (j, g) {
      if (typeof j == "string")
        if (g) {
          var C = T(g.as, g.crossOrigin);
          o.d.m(j, {
            as: typeof g.as == "string" && g.as !== "script" ? g.as : void 0,
            crossOrigin: C,
            integrity: typeof g.integrity == "string" ? g.integrity : void 0,
          });
        } else o.d.m(j);
    }),
    ($e.requestFormReset = function (j) {
      o.d.r(j);
    }),
    ($e.unstable_batchedUpdates = function (j, g) {
      return j(g);
    }),
    ($e.useFormState = function (j, g, C) {
      return b.H.useFormState(j, g, C);
    }),
    ($e.useFormStatus = function () {
      return b.H.useHostTransitionStatus();
    }),
    ($e.version = "19.2.3"),
    $e
  );
}
var ho;
function X3() {
  if (ho) return Gc.exports;
  ho = 1;
  function c() {
    if (
      !(
        typeof __REACT_DEVTOOLS_GLOBAL_HOOK__ > "u" ||
        typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE != "function"
      )
    )
      try {
        __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE(c);
      } catch (r) {
        console.error(r);
      }
  }
  return (c(), (Gc.exports = G3()), Gc.exports);
}
var po;
function Q3() {
  if (po) return qn;
  po = 1;
  var c = k3(),
    r = $c(),
    d = X3();
  function o(e) {
    var t = "https://react.dev/errors/" + e;
    if (1 < arguments.length) {
      t += "?args[]=" + encodeURIComponent(arguments[1]);
      for (var l = 2; l < arguments.length; l++)
        t += "&args[]=" + encodeURIComponent(arguments[l]);
    }
    return (
      "Minified React error #" +
      e +
      "; visit " +
      t +
      " for the full message or use the non-minified dev environment for full errors and additional helpful warnings."
    );
  }
  function m(e) {
    return !(!e || (e.nodeType !== 1 && e.nodeType !== 9 && e.nodeType !== 11));
  }
  function p(e) {
    var t = e,
      l = e;
    if (e.alternate) for (; t.return;) t = t.return;
    else {
      e = t;
      do ((t = e), (t.flags & 4098) !== 0 && (l = t.return), (e = t.return));
      while (e);
    }
    return t.tag === 3 ? l : null;
  }
  function b(e) {
    if (e.tag === 13) {
      var t = e.memoizedState;
      if (
        (t === null && ((e = e.alternate), e !== null && (t = e.memoizedState)),
          t !== null)
      )
        return t.dehydrated;
    }
    return null;
  }
  function T(e) {
    if (e.tag === 31) {
      var t = e.memoizedState;
      if (
        (t === null && ((e = e.alternate), e !== null && (t = e.memoizedState)),
          t !== null)
      )
        return t.dehydrated;
    }
    return null;
  }
  function j(e) {
    if (p(e) !== e) throw Error(o(188));
  }
  function g(e) {
    var t = e.alternate;
    if (!t) {
      if (((t = p(e)), t === null)) throw Error(o(188));
      return t !== e ? null : e;
    }
    for (var l = e, a = t; ;) {
      var n = l.return;
      if (n === null) break;
      var i = n.alternate;
      if (i === null) {
        if (((a = n.return), a !== null)) {
          l = a;
          continue;
        }
        break;
      }
      if (n.child === i.child) {
        for (i = n.child; i;) {
          if (i === l) return (j(n), e);
          if (i === a) return (j(n), t);
          i = i.sibling;
        }
        throw Error(o(188));
      }
      if (l.return !== a.return) ((l = n), (a = i));
      else {
        for (var s = !1, f = n.child; f;) {
          if (f === l) {
            ((s = !0), (l = n), (a = i));
            break;
          }
          if (f === a) {
            ((s = !0), (a = n), (l = i));
            break;
          }
          f = f.sibling;
        }
        if (!s) {
          for (f = i.child; f;) {
            if (f === l) {
              ((s = !0), (l = i), (a = n));
              break;
            }
            if (f === a) {
              ((s = !0), (a = i), (l = n));
              break;
            }
            f = f.sibling;
          }
          if (!s) throw Error(o(189));
        }
      }
      if (l.alternate !== a) throw Error(o(190));
    }
    if (l.tag !== 3) throw Error(o(188));
    return l.stateNode.current === l ? e : t;
  }
  function C(e) {
    var t = e.tag;
    if (t === 5 || t === 26 || t === 27 || t === 6) return e;
    for (e = e.child; e !== null;) {
      if (((t = C(e)), t !== null)) return t;
      e = e.sibling;
    }
    return null;
  }
  var w = Object.assign,
    U = Symbol.for("react.element"),
    Q = Symbol.for("react.transitional.element"),
    W = Symbol.for("react.portal"),
    G = Symbol.for("react.fragment"),
    V = Symbol.for("react.strict_mode"),
    Z = Symbol.for("react.profiler"),
    Y = Symbol.for("react.consumer"),
    J = Symbol.for("react.context"),
    xe = Symbol.for("react.forward_ref"),
    ge = Symbol.for("react.suspense"),
    Te = Symbol.for("react.suspense_list"),
    P = Symbol.for("react.memo"),
    Ce = Symbol.for("react.lazy"),
    ke = Symbol.for("react.activity"),
    yt = Symbol.for("react.memo_cache_sentinel"),
    Dt = Symbol.iterator;
  function Pe(e) {
    return e === null || typeof e != "object"
      ? null
      : ((e = (Dt && e[Dt]) || e["@@iterator"]),
        typeof e == "function" ? e : null);
  }
  var Hl = Symbol.for("react.client.reference");
  function Vt(e) {
    if (e == null) return null;
    if (typeof e == "function")
      return e.$$typeof === Hl ? null : e.displayName || e.name || null;
    if (typeof e == "string") return e;
    switch (e) {
      case G:
        return "Fragment";
      case Z:
        return "Profiler";
      case V:
        return "StrictMode";
      case ge:
        return "Suspense";
      case Te:
        return "SuspenseList";
      case ke:
        return "Activity";
    }
    if (typeof e == "object")
      switch (e.$$typeof) {
        case W:
          return "Portal";
        case J:
          return e.displayName || "Context";
        case Y:
          return (e._context.displayName || "Context") + ".Consumer";
        case xe:
          var t = e.render;
          return (
            (e = e.displayName),
            e ||
            ((e = t.displayName || t.name || ""),
              (e = e !== "" ? "ForwardRef(" + e + ")" : "ForwardRef")),
            e
          );
        case P:
          return (
            (t = e.displayName || null),
            t !== null ? t : Vt(e.type) || "Memo"
          );
        case Ce:
          ((t = e._payload), (e = e._init));
          try {
            return Vt(e(t));
          } catch { }
      }
    return null;
  }
  var _t = Array.isArray,
    _ = r.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE,
    q = d.__DOM_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE,
    F = { pending: !1, data: null, method: null, action: null },
    ye = [],
    Se = -1;
  function y(e) {
    return { current: e };
  }
  function D(e) {
    0 > Se || ((e.current = ye[Se]), (ye[Se] = null), Se--);
  }
  function B(e, t) {
    (Se++, (ye[Se] = e.current), (e.current = t));
  }
  var k = y(null),
    ee = y(null),
    ne = y(null),
    me = y(null);
  function Fe(e, t) {
    switch ((B(ne, t), B(ee, e), B(k, null), t.nodeType)) {
      case 9:
      case 11:
        e = (e = t.documentElement) && (e = e.namespaceURI) ? Ar(e) : 0;
        break;
      default:
        if (((e = t.tagName), (t = t.namespaceURI)))
          ((t = Ar(t)), (e = _r(t, e)));
        else
          switch (e) {
            case "svg":
              e = 1;
              break;
            case "math":
              e = 2;
              break;
            default:
              e = 0;
          }
    }
    (D(k), B(k, e));
  }
  function Re() {
    (D(k), D(ee), D(ne));
  }
  function ka(e) {
    e.memoizedState !== null && B(me, e);
    var t = k.current,
      l = _r(t, e.type);
    t !== l && (B(ee, e), B(k, l));
  }
  function Zn(e) {
    (ee.current === e && (D(k), D(ee)),
      me.current === e && (D(me), (Rn._currentValue = F)));
  }
  var bi, i0;
  function Ul(e) {
    if (bi === void 0)
      try {
        throw Error();
      } catch (l) {
        var t = l.stack.trim().match(/\n( *(at )?)/);
        ((bi = (t && t[1]) || ""),
          (i0 =
            -1 <
              l.stack.indexOf(`
    at`)
              ? " (<anonymous>)"
              : -1 < l.stack.indexOf("@")
                ? "@unknown:0:0"
                : ""));
      }
    return (
      `
` +
      bi +
      e +
      i0
    );
  }
  var ji = !1;
  function Si(e, t) {
    if (!e || ji) return "";
    ji = !0;
    var l = Error.prepareStackTrace;
    Error.prepareStackTrace = void 0;
    try {
      var a = {
        DetermineComponentFrameRoot: function () {
          try {
            if (t) {
              var O = function () {
                throw Error();
              };
              if (
                (Object.defineProperty(O.prototype, "props", {
                  set: function () {
                    throw Error();
                  },
                }),
                  typeof Reflect == "object" && Reflect.construct)
              ) {
                try {
                  Reflect.construct(O, []);
                } catch (E) {
                  var z = E;
                }
                Reflect.construct(e, [], O);
              } else {
                try {
                  O.call();
                } catch (E) {
                  z = E;
                }
                e.call(O.prototype);
              }
            } else {
              try {
                throw Error();
              } catch (E) {
                z = E;
              }
              (O = e()) &&
                typeof O.catch == "function" &&
                O.catch(function () { });
            }
          } catch (E) {
            if (E && z && typeof E.stack == "string") return [E.stack, z.stack];
          }
          return [null, null];
        },
      };
      a.DetermineComponentFrameRoot.displayName = "DetermineComponentFrameRoot";
      var n = Object.getOwnPropertyDescriptor(
        a.DetermineComponentFrameRoot,
        "name",
      );
      n &&
        n.configurable &&
        Object.defineProperty(a.DetermineComponentFrameRoot, "name", {
          value: "DetermineComponentFrameRoot",
        });
      var i = a.DetermineComponentFrameRoot(),
        s = i[0],
        f = i[1];
      if (s && f) {
        var h = s.split(`
`),
          N = f.split(`
`);
        for (
          n = a = 0;
          a < h.length && !h[a].includes("DetermineComponentFrameRoot");
        )
          a++;
        for (; n < N.length && !N[n].includes("DetermineComponentFrameRoot");)
          n++;
        if (a === h.length || n === N.length)
          for (
            a = h.length - 1, n = N.length - 1;
            1 <= a && 0 <= n && h[a] !== N[n];
          )
            n--;
        for (; 1 <= a && 0 <= n; a--, n--)
          if (h[a] !== N[n]) {
            if (a !== 1 || n !== 1)
              do
                if ((a--, n--, 0 > n || h[a] !== N[n])) {
                  var A =
                    `
` + h[a].replace(" at new ", " at ");
                  return (
                    e.displayName &&
                    A.includes("<anonymous>") &&
                    (A = A.replace("<anonymous>", e.displayName)),
                    A
                  );
                }
              while (1 <= a && 0 <= n);
            break;
          }
      }
    } finally {
      ((ji = !1), (Error.prepareStackTrace = l));
    }
    return (l = e ? e.displayName || e.name : "") ? Ul(l) : "";
  }
  function pf(e, t) {
    switch (e.tag) {
      case 26:
      case 27:
      case 5:
        return Ul(e.type);
      case 16:
        return Ul("Lazy");
      case 13:
        return e.child !== t && t !== null
          ? Ul("Suspense Fallback")
          : Ul("Suspense");
      case 19:
        return Ul("SuspenseList");
      case 0:
      case 15:
        return Si(e.type, !1);
      case 11:
        return Si(e.type.render, !1);
      case 1:
        return Si(e.type, !0);
      case 31:
        return Ul("Activity");
      default:
        return "";
    }
  }
  function u0(e) {
    try {
      var t = "",
        l = null;
      do ((t += pf(e, l)), (l = e), (e = e.return));
      while (e);
      return t;
    } catch (a) {
      return (
        `
Error generating stack: ` +
        a.message +
        `
` +
        a.stack
      );
    }
  }
  var Ni = Object.prototype.hasOwnProperty,
    zi = c.unstable_scheduleCallback,
    wi = c.unstable_cancelCallback,
    xf = c.unstable_shouldYield,
    gf = c.unstable_requestPaint,
    st = c.unstable_now,
    yf = c.unstable_getCurrentPriorityLevel,
    c0 = c.unstable_ImmediatePriority,
    s0 = c.unstable_UserBlockingPriority,
    Kn = c.unstable_NormalPriority,
    vf = c.unstable_LowPriority,
    r0 = c.unstable_IdlePriority,
    bf = c.log,
    jf = c.unstable_setDisableYieldValue,
    Ga = null,
    rt = null;
  function rl(e) {
    if (
      (typeof bf == "function" && jf(e),
        rt && typeof rt.setStrictMode == "function")
    )
      try {
        rt.setStrictMode(Ga, e);
      } catch { }
  }
  var ot = Math.clz32 ? Math.clz32 : zf,
    Sf = Math.log,
    Nf = Math.LN2;
  function zf(e) {
    return ((e >>>= 0), e === 0 ? 32 : (31 - ((Sf(e) / Nf) | 0)) | 0);
  }
  var Jn = 256,
    $n = 262144,
    Wn = 4194304;
  function ql(e) {
    var t = e & 42;
    if (t !== 0) return t;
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
        return 64;
      case 128:
        return 128;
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
        return e & 261888;
      case 262144:
      case 524288:
      case 1048576:
      case 2097152:
        return e & 3932160;
      case 4194304:
      case 8388608:
      case 16777216:
      case 33554432:
        return e & 62914560;
      case 67108864:
        return 67108864;
      case 134217728:
        return 134217728;
      case 268435456:
        return 268435456;
      case 536870912:
        return 536870912;
      case 1073741824:
        return 0;
      default:
        return e;
    }
  }
  function Fn(e, t, l) {
    var a = e.pendingLanes;
    if (a === 0) return 0;
    var n = 0,
      i = e.suspendedLanes,
      s = e.pingedLanes;
    e = e.warmLanes;
    var f = a & 134217727;
    return (
      f !== 0
        ? ((a = f & ~i),
          a !== 0
            ? (n = ql(a))
            : ((s &= f),
              s !== 0
                ? (n = ql(s))
                : l || ((l = f & ~e), l !== 0 && (n = ql(l)))))
        : ((f = a & ~i),
          f !== 0
            ? (n = ql(f))
            : s !== 0
              ? (n = ql(s))
              : l || ((l = a & ~e), l !== 0 && (n = ql(l)))),
      n === 0
        ? 0
        : t !== 0 &&
          t !== n &&
          (t & i) === 0 &&
          ((i = n & -n),
            (l = t & -t),
            i >= l || (i === 32 && (l & 4194048) !== 0))
          ? t
          : n
    );
  }
  function Xa(e, t) {
    return (e.pendingLanes & ~(e.suspendedLanes & ~e.pingedLanes) & t) === 0;
  }
  function wf(e, t) {
    switch (e) {
      case 1:
      case 2:
      case 4:
      case 8:
      case 64:
        return t + 250;
      case 16:
      case 32:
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
        return -1;
      case 67108864:
      case 134217728:
      case 268435456:
      case 536870912:
      case 1073741824:
        return -1;
      default:
        return -1;
    }
  }
  function o0() {
    var e = Wn;
    return ((Wn <<= 1), (Wn & 62914560) === 0 && (Wn = 4194304), e);
  }
  function Ei(e) {
    for (var t = [], l = 0; 31 > l; l++) t.push(e);
    return t;
  }
  function Qa(e, t) {
    ((e.pendingLanes |= t),
      t !== 268435456 &&
      ((e.suspendedLanes = 0), (e.pingedLanes = 0), (e.warmLanes = 0)));
  }
  function Ef(e, t, l, a, n, i) {
    var s = e.pendingLanes;
    ((e.pendingLanes = l),
      (e.suspendedLanes = 0),
      (e.pingedLanes = 0),
      (e.warmLanes = 0),
      (e.expiredLanes &= l),
      (e.entangledLanes &= l),
      (e.errorRecoveryDisabledLanes &= l),
      (e.shellSuspendCounter = 0));
    var f = e.entanglements,
      h = e.expirationTimes,
      N = e.hiddenUpdates;
    for (l = s & ~l; 0 < l;) {
      var A = 31 - ot(l),
        O = 1 << A;
      ((f[A] = 0), (h[A] = -1));
      var z = N[A];
      if (z !== null)
        for (N[A] = null, A = 0; A < z.length; A++) {
          var E = z[A];
          E !== null && (E.lane &= -536870913);
        }
      l &= ~O;
    }
    (a !== 0 && f0(e, a, 0),
      i !== 0 && n === 0 && e.tag !== 0 && (e.suspendedLanes |= i & ~(s & ~t)));
  }
  function f0(e, t, l) {
    ((e.pendingLanes |= t), (e.suspendedLanes &= ~t));
    var a = 31 - ot(t);
    ((e.entangledLanes |= t),
      (e.entanglements[a] = e.entanglements[a] | 1073741824 | (l & 261930)));
  }
  function d0(e, t) {
    var l = (e.entangledLanes |= t);
    for (e = e.entanglements; l;) {
      var a = 31 - ot(l),
        n = 1 << a;
      ((n & t) | (e[a] & t) && (e[a] |= t), (l &= ~n));
    }
  }
  function m0(e, t) {
    var l = t & -t;
    return (
      (l = (l & 42) !== 0 ? 1 : Mi(l)),
      (l & (e.suspendedLanes | t)) !== 0 ? 0 : l
    );
  }
  function Mi(e) {
    switch (e) {
      case 2:
        e = 1;
        break;
      case 8:
        e = 4;
        break;
      case 32:
        e = 16;
        break;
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
        e = 128;
        break;
      case 268435456:
        e = 134217728;
        break;
      default:
        e = 0;
    }
    return e;
  }
  function Ti(e) {
    return (
      (e &= -e),
      2 < e ? (8 < e ? ((e & 134217727) !== 0 ? 32 : 268435456) : 8) : 2
    );
  }
  function h0() {
    var e = q.p;
    return e !== 0 ? e : ((e = window.event), e === void 0 ? 32 : Pr(e.type));
  }
  function p0(e, t) {
    var l = q.p;
    try {
      return ((q.p = e), t());
    } finally {
      q.p = l;
    }
  }
  var ol = Math.random().toString(36).slice(2),
    Ge = "__reactFiber$" + ol,
    et = "__reactProps$" + ol,
    la = "__reactContainer$" + ol,
    Ai = "__reactEvents$" + ol,
    Mf = "__reactListeners$" + ol,
    Tf = "__reactHandles$" + ol,
    x0 = "__reactResources$" + ol,
    Za = "__reactMarker$" + ol;
  function _i(e) {
    (delete e[Ge], delete e[et], delete e[Ai], delete e[Mf], delete e[Tf]);
  }
  function aa(e) {
    var t = e[Ge];
    if (t) return t;
    for (var l = e.parentNode; l;) {
      if ((t = l[la] || l[Ge])) {
        if (
          ((l = t.alternate),
            t.child !== null || (l !== null && l.child !== null))
        )
          for (e = qr(e); e !== null;) {
            if ((l = e[Ge])) return l;
            e = qr(e);
          }
        return t;
      }
      ((e = l), (l = e.parentNode));
    }
    return null;
  }
  function na(e) {
    if ((e = e[Ge] || e[la])) {
      var t = e.tag;
      if (
        t === 5 ||
        t === 6 ||
        t === 13 ||
        t === 31 ||
        t === 26 ||
        t === 27 ||
        t === 3
      )
        return e;
    }
    return null;
  }
  function Ka(e) {
    var t = e.tag;
    if (t === 5 || t === 26 || t === 27 || t === 6) return e.stateNode;
    throw Error(o(33));
  }
  function ia(e) {
    var t = e[x0];
    return (
      t ||
      (t = e[x0] =
        { hoistableStyles: new Map(), hoistableScripts: new Map() }),
      t
    );
  }
  function Ve(e) {
    e[Za] = !0;
  }
  var g0 = new Set(),
    y0 = {};
  function Bl(e, t) {
    (ua(e, t), ua(e + "Capture", t));
  }
  function ua(e, t) {
    for (y0[e] = t, e = 0; e < t.length; e++) g0.add(t[e]);
  }
  var Af = RegExp(
    "^[:A-Z_a-z\\u00C0-\\u00D6\\u00D8-\\u00F6\\u00F8-\\u02FF\\u0370-\\u037D\\u037F-\\u1FFF\\u200C-\\u200D\\u2070-\\u218F\\u2C00-\\u2FEF\\u3001-\\uD7FF\\uF900-\\uFDCF\\uFDF0-\\uFFFD][:A-Z_a-z\\u00C0-\\u00D6\\u00D8-\\u00F6\\u00F8-\\u02FF\\u0370-\\u037D\\u037F-\\u1FFF\\u200C-\\u200D\\u2070-\\u218F\\u2C00-\\u2FEF\\u3001-\\uD7FF\\uF900-\\uFDCF\\uFDF0-\\uFFFD\\-.0-9\\u00B7\\u0300-\\u036F\\u203F-\\u2040]*$",
  ),
    v0 = {},
    b0 = {};
  function _f(e) {
    return Ni.call(b0, e)
      ? !0
      : Ni.call(v0, e)
        ? !1
        : Af.test(e)
          ? (b0[e] = !0)
          : ((v0[e] = !0), !1);
  }
  function In(e, t, l) {
    if (_f(t))
      if (l === null) e.removeAttribute(t);
      else {
        switch (typeof l) {
          case "undefined":
          case "function":
          case "symbol":
            e.removeAttribute(t);
            return;
          case "boolean":
            var a = t.toLowerCase().slice(0, 5);
            if (a !== "data-" && a !== "aria-") {
              e.removeAttribute(t);
              return;
            }
        }
        e.setAttribute(t, "" + l);
      }
  }
  function Pn(e, t, l) {
    if (l === null) e.removeAttribute(t);
    else {
      switch (typeof l) {
        case "undefined":
        case "function":
        case "symbol":
        case "boolean":
          e.removeAttribute(t);
          return;
      }
      e.setAttribute(t, "" + l);
    }
  }
  function Yt(e, t, l, a) {
    if (a === null) e.removeAttribute(l);
    else {
      switch (typeof a) {
        case "undefined":
        case "function":
        case "symbol":
        case "boolean":
          e.removeAttribute(l);
          return;
      }
      e.setAttributeNS(t, l, "" + a);
    }
  }
  function vt(e) {
    switch (typeof e) {
      case "bigint":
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
  function j0(e) {
    var t = e.type;
    return (
      (e = e.nodeName) &&
      e.toLowerCase() === "input" &&
      (t === "checkbox" || t === "radio")
    );
  }
  function Cf(e, t, l) {
    var a = Object.getOwnPropertyDescriptor(e.constructor.prototype, t);
    if (
      !e.hasOwnProperty(t) &&
      typeof a < "u" &&
      typeof a.get == "function" &&
      typeof a.set == "function"
    ) {
      var n = a.get,
        i = a.set;
      return (
        Object.defineProperty(e, t, {
          configurable: !0,
          get: function () {
            return n.call(this);
          },
          set: function (s) {
            ((l = "" + s), i.call(this, s));
          },
        }),
        Object.defineProperty(e, t, { enumerable: a.enumerable }),
        {
          getValue: function () {
            return l;
          },
          setValue: function (s) {
            l = "" + s;
          },
          stopTracking: function () {
            ((e._valueTracker = null), delete e[t]);
          },
        }
      );
    }
  }
  function Ci(e) {
    if (!e._valueTracker) {
      var t = j0(e) ? "checked" : "value";
      e._valueTracker = Cf(e, t, "" + e[t]);
    }
  }
  function S0(e) {
    if (!e) return !1;
    var t = e._valueTracker;
    if (!t) return !0;
    var l = t.getValue(),
      a = "";
    return (
      e && (a = j0(e) ? (e.checked ? "true" : "false") : e.value),
      (e = a),
      e !== l ? (t.setValue(e), !0) : !1
    );
  }
  function e1(e) {
    if (
      ((e = e || (typeof document < "u" ? document : void 0)), typeof e > "u")
    )
      return null;
    try {
      return e.activeElement || e.body;
    } catch {
      return e.body;
    }
  }
  var Rf = /[\n"\\]/g;
  function bt(e) {
    return e.replace(Rf, function (t) {
      return "\\" + t.charCodeAt(0).toString(16) + " ";
    });
  }
  function Ri(e, t, l, a, n, i, s, f) {
    ((e.name = ""),
      s != null &&
        typeof s != "function" &&
        typeof s != "symbol" &&
        typeof s != "boolean"
        ? (e.type = s)
        : e.removeAttribute("type"),
      t != null
        ? s === "number"
          ? ((t === 0 && e.value === "") || e.value != t) &&
          (e.value = "" + vt(t))
          : e.value !== "" + vt(t) && (e.value = "" + vt(t))
        : (s !== "submit" && s !== "reset") || e.removeAttribute("value"),
      t != null
        ? Oi(e, s, vt(t))
        : l != null
          ? Oi(e, s, vt(l))
          : a != null && e.removeAttribute("value"),
      n == null && i != null && (e.defaultChecked = !!i),
      n != null &&
      (e.checked = n && typeof n != "function" && typeof n != "symbol"),
      f != null &&
        typeof f != "function" &&
        typeof f != "symbol" &&
        typeof f != "boolean"
        ? (e.name = "" + vt(f))
        : e.removeAttribute("name"));
  }
  function N0(e, t, l, a, n, i, s, f) {
    if (
      (i != null &&
        typeof i != "function" &&
        typeof i != "symbol" &&
        typeof i != "boolean" &&
        (e.type = i),
        t != null || l != null)
    ) {
      if (!((i !== "submit" && i !== "reset") || t != null)) {
        Ci(e);
        return;
      }
      ((l = l != null ? "" + vt(l) : ""),
        (t = t != null ? "" + vt(t) : l),
        f || t === e.value || (e.value = t),
        (e.defaultValue = t));
    }
    ((a = a ?? n),
      (a = typeof a != "function" && typeof a != "symbol" && !!a),
      (e.checked = f ? e.checked : !!a),
      (e.defaultChecked = !!a),
      s != null &&
      typeof s != "function" &&
      typeof s != "symbol" &&
      typeof s != "boolean" &&
      (e.name = s),
      Ci(e));
  }
  function Oi(e, t, l) {
    (t === "number" && e1(e.ownerDocument) === e) ||
      e.defaultValue === "" + l ||
      (e.defaultValue = "" + l);
  }
  function ca(e, t, l, a) {
    if (((e = e.options), t)) {
      t = {};
      for (var n = 0; n < l.length; n++) t["$" + l[n]] = !0;
      for (l = 0; l < e.length; l++)
        ((n = t.hasOwnProperty("$" + e[l].value)),
          e[l].selected !== n && (e[l].selected = n),
          n && a && (e[l].defaultSelected = !0));
    } else {
      for (l = "" + vt(l), t = null, n = 0; n < e.length; n++) {
        if (e[n].value === l) {
          ((e[n].selected = !0), a && (e[n].defaultSelected = !0));
          return;
        }
        t !== null || e[n].disabled || (t = e[n]);
      }
      t !== null && (t.selected = !0);
    }
  }
  function z0(e, t, l) {
    if (
      t != null &&
      ((t = "" + vt(t)), t !== e.value && (e.value = t), l == null)
    ) {
      e.defaultValue !== t && (e.defaultValue = t);
      return;
    }
    e.defaultValue = l != null ? "" + vt(l) : "";
  }
  function w0(e, t, l, a) {
    if (t == null) {
      if (a != null) {
        if (l != null) throw Error(o(92));
        if (_t(a)) {
          if (1 < a.length) throw Error(o(93));
          a = a[0];
        }
        l = a;
      }
      (l == null && (l = ""), (t = l));
    }
    ((l = vt(t)),
      (e.defaultValue = l),
      (a = e.textContent),
      a === l && a !== "" && a !== null && (e.value = a),
      Ci(e));
  }
  function sa(e, t) {
    if (t) {
      var l = e.firstChild;
      if (l && l === e.lastChild && l.nodeType === 3) {
        l.nodeValue = t;
        return;
      }
    }
    e.textContent = t;
  }
  var Of = new Set(
    "animationIterationCount aspectRatio borderImageOutset borderImageSlice borderImageWidth boxFlex boxFlexGroup boxOrdinalGroup columnCount columns flex flexGrow flexPositive flexShrink flexNegative flexOrder gridArea gridRow gridRowEnd gridRowSpan gridRowStart gridColumn gridColumnEnd gridColumnSpan gridColumnStart fontWeight lineClamp lineHeight opacity order orphans scale tabSize widows zIndex zoom fillOpacity floodOpacity stopOpacity strokeDasharray strokeDashoffset strokeMiterlimit strokeOpacity strokeWidth MozAnimationIterationCount MozBoxFlex MozBoxFlexGroup MozLineClamp msAnimationIterationCount msFlex msZoom msFlexGrow msFlexNegative msFlexOrder msFlexPositive msFlexShrink msGridColumn msGridColumnSpan msGridRow msGridRowSpan WebkitAnimationIterationCount WebkitBoxFlex WebKitBoxFlexGroup WebkitBoxOrdinalGroup WebkitColumnCount WebkitColumns WebkitFlex WebkitFlexGrow WebkitFlexPositive WebkitFlexShrink WebkitLineClamp".split(
      " ",
    ),
  );
  function E0(e, t, l) {
    var a = t.indexOf("--") === 0;
    l == null || typeof l == "boolean" || l === ""
      ? a
        ? e.setProperty(t, "")
        : t === "float"
          ? (e.cssFloat = "")
          : (e[t] = "")
      : a
        ? e.setProperty(t, l)
        : typeof l != "number" || l === 0 || Of.has(t)
          ? t === "float"
            ? (e.cssFloat = l)
            : (e[t] = ("" + l).trim())
          : (e[t] = l + "px");
  }
  function M0(e, t, l) {
    if (t != null && typeof t != "object") throw Error(o(62));
    if (((e = e.style), l != null)) {
      for (var a in l)
        !l.hasOwnProperty(a) ||
          (t != null && t.hasOwnProperty(a)) ||
          (a.indexOf("--") === 0
            ? e.setProperty(a, "")
            : a === "float"
              ? (e.cssFloat = "")
              : (e[a] = ""));
      for (var n in t)
        ((a = t[n]), t.hasOwnProperty(n) && l[n] !== a && E0(e, n, a));
    } else for (var i in t) t.hasOwnProperty(i) && E0(e, i, t[i]);
  }
  function Di(e) {
    if (e.indexOf("-") === -1) return !1;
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
  var Df = new Map([
    ["acceptCharset", "accept-charset"],
    ["htmlFor", "for"],
    ["httpEquiv", "http-equiv"],
    ["crossOrigin", "crossorigin"],
    ["accentHeight", "accent-height"],
    ["alignmentBaseline", "alignment-baseline"],
    ["arabicForm", "arabic-form"],
    ["baselineShift", "baseline-shift"],
    ["capHeight", "cap-height"],
    ["clipPath", "clip-path"],
    ["clipRule", "clip-rule"],
    ["colorInterpolation", "color-interpolation"],
    ["colorInterpolationFilters", "color-interpolation-filters"],
    ["colorProfile", "color-profile"],
    ["colorRendering", "color-rendering"],
    ["dominantBaseline", "dominant-baseline"],
    ["enableBackground", "enable-background"],
    ["fillOpacity", "fill-opacity"],
    ["fillRule", "fill-rule"],
    ["floodColor", "flood-color"],
    ["floodOpacity", "flood-opacity"],
    ["fontFamily", "font-family"],
    ["fontSize", "font-size"],
    ["fontSizeAdjust", "font-size-adjust"],
    ["fontStretch", "font-stretch"],
    ["fontStyle", "font-style"],
    ["fontVariant", "font-variant"],
    ["fontWeight", "font-weight"],
    ["glyphName", "glyph-name"],
    ["glyphOrientationHorizontal", "glyph-orientation-horizontal"],
    ["glyphOrientationVertical", "glyph-orientation-vertical"],
    ["horizAdvX", "horiz-adv-x"],
    ["horizOriginX", "horiz-origin-x"],
    ["imageRendering", "image-rendering"],
    ["letterSpacing", "letter-spacing"],
    ["lightingColor", "lighting-color"],
    ["markerEnd", "marker-end"],
    ["markerMid", "marker-mid"],
    ["markerStart", "marker-start"],
    ["overlinePosition", "overline-position"],
    ["overlineThickness", "overline-thickness"],
    ["paintOrder", "paint-order"],
    ["panose-1", "panose-1"],
    ["pointerEvents", "pointer-events"],
    ["renderingIntent", "rendering-intent"],
    ["shapeRendering", "shape-rendering"],
    ["stopColor", "stop-color"],
    ["stopOpacity", "stop-opacity"],
    ["strikethroughPosition", "strikethrough-position"],
    ["strikethroughThickness", "strikethrough-thickness"],
    ["strokeDasharray", "stroke-dasharray"],
    ["strokeDashoffset", "stroke-dashoffset"],
    ["strokeLinecap", "stroke-linecap"],
    ["strokeLinejoin", "stroke-linejoin"],
    ["strokeMiterlimit", "stroke-miterlimit"],
    ["strokeOpacity", "stroke-opacity"],
    ["strokeWidth", "stroke-width"],
    ["textAnchor", "text-anchor"],
    ["textDecoration", "text-decoration"],
    ["textRendering", "text-rendering"],
    ["transformOrigin", "transform-origin"],
    ["underlinePosition", "underline-position"],
    ["underlineThickness", "underline-thickness"],
    ["unicodeBidi", "unicode-bidi"],
    ["unicodeRange", "unicode-range"],
    ["unitsPerEm", "units-per-em"],
    ["vAlphabetic", "v-alphabetic"],
    ["vHanging", "v-hanging"],
    ["vIdeographic", "v-ideographic"],
    ["vMathematical", "v-mathematical"],
    ["vectorEffect", "vector-effect"],
    ["vertAdvY", "vert-adv-y"],
    ["vertOriginX", "vert-origin-x"],
    ["vertOriginY", "vert-origin-y"],
    ["wordSpacing", "word-spacing"],
    ["writingMode", "writing-mode"],
    ["xmlnsXlink", "xmlns:xlink"],
    ["xHeight", "x-height"],
  ]),
    Hf =
      /^[\u0000-\u001F ]*j[\r\n\t]*a[\r\n\t]*v[\r\n\t]*a[\r\n\t]*s[\r\n\t]*c[\r\n\t]*r[\r\n\t]*i[\r\n\t]*p[\r\n\t]*t[\r\n\t]*:/i;
  function t1(e) {
    return Hf.test("" + e)
      ? "javascript:throw new Error('React has blocked a javascript: URL as a security precaution.')"
      : e;
  }
  function kt() { }
  var Hi = null;
  function Ui(e) {
    return (
      (e = e.target || e.srcElement || window),
      e.correspondingUseElement && (e = e.correspondingUseElement),
      e.nodeType === 3 ? e.parentNode : e
    );
  }
  var ra = null,
    oa = null;
  function T0(e) {
    var t = na(e);
    if (t && (e = t.stateNode)) {
      var l = e[et] || null;
      e: switch (((e = t.stateNode), t.type)) {
        case "input":
          if (
            (Ri(
              e,
              l.value,
              l.defaultValue,
              l.defaultValue,
              l.checked,
              l.defaultChecked,
              l.type,
              l.name,
            ),
              (t = l.name),
              l.type === "radio" && t != null)
          ) {
            for (l = e; l.parentNode;) l = l.parentNode;
            for (
              l = l.querySelectorAll(
                'input[name="' + bt("" + t) + '"][type="radio"]',
              ),
              t = 0;
              t < l.length;
              t++
            ) {
              var a = l[t];
              if (a !== e && a.form === e.form) {
                var n = a[et] || null;
                if (!n) throw Error(o(90));
                Ri(
                  a,
                  n.value,
                  n.defaultValue,
                  n.defaultValue,
                  n.checked,
                  n.defaultChecked,
                  n.type,
                  n.name,
                );
              }
            }
            for (t = 0; t < l.length; t++)
              ((a = l[t]), a.form === e.form && S0(a));
          }
          break e;
        case "textarea":
          z0(e, l.value, l.defaultValue);
          break e;
        case "select":
          ((t = l.value), t != null && ca(e, !!l.multiple, t, !1));
      }
    }
  }
  var qi = !1;
  function A0(e, t, l) {
    if (qi) return e(t, l);
    qi = !0;
    try {
      var a = e(t);
      return a;
    } finally {
      if (
        ((qi = !1),
          (ra !== null || oa !== null) &&
          (k1(), ra && ((t = ra), (e = oa), (oa = ra = null), T0(t), e)))
      )
        for (t = 0; t < e.length; t++) T0(e[t]);
    }
  }
  function Ja(e, t) {
    var l = e.stateNode;
    if (l === null) return null;
    var a = l[et] || null;
    if (a === null) return null;
    l = a[t];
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
        ((a = !a.disabled) ||
          ((e = e.type),
            (a = !(
              e === "button" ||
              e === "input" ||
              e === "select" ||
              e === "textarea"
            ))),
          (e = !a));
        break e;
      default:
        e = !1;
    }
    if (e) return null;
    if (l && typeof l != "function") throw Error(o(231, t, typeof l));
    return l;
  }
  var Gt = !(
    typeof window > "u" ||
    typeof window.document > "u" ||
    typeof window.document.createElement > "u"
  ),
    Bi = !1;
  if (Gt)
    try {
      var $a = {};
      (Object.defineProperty($a, "passive", {
        get: function () {
          Bi = !0;
        },
      }),
        window.addEventListener("test", $a, $a),
        window.removeEventListener("test", $a, $a));
    } catch {
      Bi = !1;
    }
  var fl = null,
    Li = null,
    l1 = null;
  function _0() {
    if (l1) return l1;
    var e,
      t = Li,
      l = t.length,
      a,
      n = "value" in fl ? fl.value : fl.textContent,
      i = n.length;
    for (e = 0; e < l && t[e] === n[e]; e++);
    var s = l - e;
    for (a = 1; a <= s && t[l - a] === n[i - a]; a++);
    return (l1 = n.slice(e, 1 < a ? 1 - a : void 0));
  }
  function a1(e) {
    var t = e.keyCode;
    return (
      "charCode" in e
        ? ((e = e.charCode), e === 0 && t === 13 && (e = 13))
        : (e = t),
      e === 10 && (e = 13),
      32 <= e || e === 13 ? e : 0
    );
  }
  function n1() {
    return !0;
  }
  function C0() {
    return !1;
  }
  function tt(e) {
    function t(l, a, n, i, s) {
      ((this._reactName = l),
        (this._targetInst = n),
        (this.type = a),
        (this.nativeEvent = i),
        (this.target = s),
        (this.currentTarget = null));
      for (var f in e)
        e.hasOwnProperty(f) && ((l = e[f]), (this[f] = l ? l(i) : i[f]));
      return (
        (this.isDefaultPrevented = (
          i.defaultPrevented != null ? i.defaultPrevented : i.returnValue === !1
        )
          ? n1
          : C0),
        (this.isPropagationStopped = C0),
        this
      );
    }
    return (
      w(t.prototype, {
        preventDefault: function () {
          this.defaultPrevented = !0;
          var l = this.nativeEvent;
          l &&
            (l.preventDefault
              ? l.preventDefault()
              : typeof l.returnValue != "unknown" && (l.returnValue = !1),
              (this.isDefaultPrevented = n1));
        },
        stopPropagation: function () {
          var l = this.nativeEvent;
          l &&
            (l.stopPropagation
              ? l.stopPropagation()
              : typeof l.cancelBubble != "unknown" && (l.cancelBubble = !0),
              (this.isPropagationStopped = n1));
        },
        persist: function () { },
        isPersistent: n1,
      }),
      t
    );
  }
  var Ll = {
    eventPhase: 0,
    bubbles: 0,
    cancelable: 0,
    timeStamp: function (e) {
      return e.timeStamp || Date.now();
    },
    defaultPrevented: 0,
    isTrusted: 0,
  },
    i1 = tt(Ll),
    Wa = w({}, Ll, { view: 0, detail: 0 }),
    Uf = tt(Wa),
    Vi,
    Yi,
    Fa,
    u1 = w({}, Wa, {
      screenX: 0,
      screenY: 0,
      clientX: 0,
      clientY: 0,
      pageX: 0,
      pageY: 0,
      ctrlKey: 0,
      shiftKey: 0,
      altKey: 0,
      metaKey: 0,
      getModifierState: Gi,
      button: 0,
      buttons: 0,
      relatedTarget: function (e) {
        return e.relatedTarget === void 0
          ? e.fromElement === e.srcElement
            ? e.toElement
            : e.fromElement
          : e.relatedTarget;
      },
      movementX: function (e) {
        return "movementX" in e
          ? e.movementX
          : (e !== Fa &&
            (Fa && e.type === "mousemove"
              ? ((Vi = e.screenX - Fa.screenX), (Yi = e.screenY - Fa.screenY))
              : (Yi = Vi = 0),
              (Fa = e)),
            Vi);
      },
      movementY: function (e) {
        return "movementY" in e ? e.movementY : Yi;
      },
    }),
    R0 = tt(u1),
    qf = w({}, u1, { dataTransfer: 0 }),
    Bf = tt(qf),
    Lf = w({}, Wa, { relatedTarget: 0 }),
    ki = tt(Lf),
    Vf = w({}, Ll, { animationName: 0, elapsedTime: 0, pseudoElement: 0 }),
    Yf = tt(Vf),
    kf = w({}, Ll, {
      clipboardData: function (e) {
        return "clipboardData" in e ? e.clipboardData : window.clipboardData;
      },
    }),
    Gf = tt(kf),
    Xf = w({}, Ll, { data: 0 }),
    O0 = tt(Xf),
    Qf = {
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
      MozPrintableKey: "Unidentified",
    },
    Zf = {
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
      224: "Meta",
    },
    Kf = {
      Alt: "altKey",
      Control: "ctrlKey",
      Meta: "metaKey",
      Shift: "shiftKey",
    };
  function Jf(e) {
    var t = this.nativeEvent;
    return t.getModifierState
      ? t.getModifierState(e)
      : (e = Kf[e])
        ? !!t[e]
        : !1;
  }
  function Gi() {
    return Jf;
  }
  var $f = w({}, Wa, {
    key: function (e) {
      if (e.key) {
        var t = Qf[e.key] || e.key;
        if (t !== "Unidentified") return t;
      }
      return e.type === "keypress"
        ? ((e = a1(e)), e === 13 ? "Enter" : String.fromCharCode(e))
        : e.type === "keydown" || e.type === "keyup"
          ? Zf[e.keyCode] || "Unidentified"
          : "";
    },
    code: 0,
    location: 0,
    ctrlKey: 0,
    shiftKey: 0,
    altKey: 0,
    metaKey: 0,
    repeat: 0,
    locale: 0,
    getModifierState: Gi,
    charCode: function (e) {
      return e.type === "keypress" ? a1(e) : 0;
    },
    keyCode: function (e) {
      return e.type === "keydown" || e.type === "keyup" ? e.keyCode : 0;
    },
    which: function (e) {
      return e.type === "keypress"
        ? a1(e)
        : e.type === "keydown" || e.type === "keyup"
          ? e.keyCode
          : 0;
    },
  }),
    Wf = tt($f),
    Ff = w({}, u1, {
      pointerId: 0,
      width: 0,
      height: 0,
      pressure: 0,
      tangentialPressure: 0,
      tiltX: 0,
      tiltY: 0,
      twist: 0,
      pointerType: 0,
      isPrimary: 0,
    }),
    D0 = tt(Ff),
    If = w({}, Wa, {
      touches: 0,
      targetTouches: 0,
      changedTouches: 0,
      altKey: 0,
      metaKey: 0,
      ctrlKey: 0,
      shiftKey: 0,
      getModifierState: Gi,
    }),
    Pf = tt(If),
    e4 = w({}, Ll, { propertyName: 0, elapsedTime: 0, pseudoElement: 0 }),
    t4 = tt(e4),
    l4 = w({}, u1, {
      deltaX: function (e) {
        return "deltaX" in e
          ? e.deltaX
          : "wheelDeltaX" in e
            ? -e.wheelDeltaX
            : 0;
      },
      deltaY: function (e) {
        return "deltaY" in e
          ? e.deltaY
          : "wheelDeltaY" in e
            ? -e.wheelDeltaY
            : "wheelDelta" in e
              ? -e.wheelDelta
              : 0;
      },
      deltaZ: 0,
      deltaMode: 0,
    }),
    a4 = tt(l4),
    n4 = w({}, Ll, { newState: 0, oldState: 0 }),
    i4 = tt(n4),
    u4 = [9, 13, 27, 32],
    Xi = Gt && "CompositionEvent" in window,
    Ia = null;
  Gt && "documentMode" in document && (Ia = document.documentMode);
  var c4 = Gt && "TextEvent" in window && !Ia,
    H0 = Gt && (!Xi || (Ia && 8 < Ia && 11 >= Ia)),
    U0 = " ",
    q0 = !1;
  function B0(e, t) {
    switch (e) {
      case "keyup":
        return u4.indexOf(t.keyCode) !== -1;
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
  function L0(e) {
    return (
      (e = e.detail),
      typeof e == "object" && "data" in e ? e.data : null
    );
  }
  var fa = !1;
  function s4(e, t) {
    switch (e) {
      case "compositionend":
        return L0(t);
      case "keypress":
        return t.which !== 32 ? null : ((q0 = !0), U0);
      case "textInput":
        return ((e = t.data), e === U0 && q0 ? null : e);
      default:
        return null;
    }
  }
  function r4(e, t) {
    if (fa)
      return e === "compositionend" || (!Xi && B0(e, t))
        ? ((e = _0()), (l1 = Li = fl = null), (fa = !1), e)
        : null;
    switch (e) {
      case "paste":
        return null;
      case "keypress":
        if (!(t.ctrlKey || t.altKey || t.metaKey) || (t.ctrlKey && t.altKey)) {
          if (t.char && 1 < t.char.length) return t.char;
          if (t.which) return String.fromCharCode(t.which);
        }
        return null;
      case "compositionend":
        return H0 && t.locale !== "ko" ? null : t.data;
      default:
        return null;
    }
  }
  var o4 = {
    color: !0,
    date: !0,
    datetime: !0,
    "datetime-local": !0,
    email: !0,
    month: !0,
    number: !0,
    password: !0,
    range: !0,
    search: !0,
    tel: !0,
    text: !0,
    time: !0,
    url: !0,
    week: !0,
  };
  function V0(e) {
    var t = e && e.nodeName && e.nodeName.toLowerCase();
    return t === "input" ? !!o4[e.type] : t === "textarea";
  }
  function Y0(e, t, l, a) {
    (ra ? (oa ? oa.push(a) : (oa = [a])) : (ra = a),
      (t = $1(t, "onChange")),
      0 < t.length &&
      ((l = new i1("onChange", "change", null, l, a)),
        e.push({ event: l, listeners: t })));
  }
  var Pa = null,
    en = null;
  function f4(e) {
    Nr(e, 0);
  }
  function c1(e) {
    var t = Ka(e);
    if (S0(t)) return e;
  }
  function k0(e, t) {
    if (e === "change") return t;
  }
  var G0 = !1;
  if (Gt) {
    var Qi;
    if (Gt) {
      var Zi = "oninput" in document;
      if (!Zi) {
        var X0 = document.createElement("div");
        (X0.setAttribute("oninput", "return;"),
          (Zi = typeof X0.oninput == "function"));
      }
      Qi = Zi;
    } else Qi = !1;
    G0 = Qi && (!document.documentMode || 9 < document.documentMode);
  }
  function Q0() {
    Pa && (Pa.detachEvent("onpropertychange", Z0), (en = Pa = null));
  }
  function Z0(e) {
    if (e.propertyName === "value" && c1(en)) {
      var t = [];
      (Y0(t, en, e, Ui(e)), A0(f4, t));
    }
  }
  function d4(e, t, l) {
    e === "focusin"
      ? (Q0(), (Pa = t), (en = l), Pa.attachEvent("onpropertychange", Z0))
      : e === "focusout" && Q0();
  }
  function m4(e) {
    if (e === "selectionchange" || e === "keyup" || e === "keydown")
      return c1(en);
  }
  function h4(e, t) {
    if (e === "click") return c1(t);
  }
  function p4(e, t) {
    if (e === "input" || e === "change") return c1(t);
  }
  function x4(e, t) {
    return (e === t && (e !== 0 || 1 / e === 1 / t)) || (e !== e && t !== t);
  }
  var ft = typeof Object.is == "function" ? Object.is : x4;
  function tn(e, t) {
    if (ft(e, t)) return !0;
    if (
      typeof e != "object" ||
      e === null ||
      typeof t != "object" ||
      t === null
    )
      return !1;
    var l = Object.keys(e),
      a = Object.keys(t);
    if (l.length !== a.length) return !1;
    for (a = 0; a < l.length; a++) {
      var n = l[a];
      if (!Ni.call(t, n) || !ft(e[n], t[n])) return !1;
    }
    return !0;
  }
  function K0(e) {
    for (; e && e.firstChild;) e = e.firstChild;
    return e;
  }
  function J0(e, t) {
    var l = K0(e);
    e = 0;
    for (var a; l;) {
      if (l.nodeType === 3) {
        if (((a = e + l.textContent.length), e <= t && a >= t))
          return { node: l, offset: t - e };
        e = a;
      }
      e: {
        for (; l;) {
          if (l.nextSibling) {
            l = l.nextSibling;
            break e;
          }
          l = l.parentNode;
        }
        l = void 0;
      }
      l = K0(l);
    }
  }
  function $0(e, t) {
    return e && t
      ? e === t
        ? !0
        : e && e.nodeType === 3
          ? !1
          : t && t.nodeType === 3
            ? $0(e, t.parentNode)
            : "contains" in e
              ? e.contains(t)
              : e.compareDocumentPosition
                ? !!(e.compareDocumentPosition(t) & 16)
                : !1
      : !1;
  }
  function W0(e) {
    e =
      e != null &&
        e.ownerDocument != null &&
        e.ownerDocument.defaultView != null
        ? e.ownerDocument.defaultView
        : window;
    for (var t = e1(e.document); t instanceof e.HTMLIFrameElement;) {
      try {
        var l = typeof t.contentWindow.location.href == "string";
      } catch {
        l = !1;
      }
      if (l) e = t.contentWindow;
      else break;
      t = e1(e.document);
    }
    return t;
  }
  function Ki(e) {
    var t = e && e.nodeName && e.nodeName.toLowerCase();
    return (
      t &&
      ((t === "input" &&
        (e.type === "text" ||
          e.type === "search" ||
          e.type === "tel" ||
          e.type === "url" ||
          e.type === "password")) ||
        t === "textarea" ||
        e.contentEditable === "true")
    );
  }
  var g4 = Gt && "documentMode" in document && 11 >= document.documentMode,
    da = null,
    Ji = null,
    ln = null,
    $i = !1;
  function F0(e, t, l) {
    var a =
      l.window === l ? l.document : l.nodeType === 9 ? l : l.ownerDocument;
    $i ||
      da == null ||
      da !== e1(a) ||
      ((a = da),
        "selectionStart" in a && Ki(a)
          ? (a = { start: a.selectionStart, end: a.selectionEnd })
          : ((a = (
            (a.ownerDocument && a.ownerDocument.defaultView) ||
            window
          ).getSelection()),
            (a = {
              anchorNode: a.anchorNode,
              anchorOffset: a.anchorOffset,
              focusNode: a.focusNode,
              focusOffset: a.focusOffset,
            })),
        (ln && tn(ln, a)) ||
        ((ln = a),
          (a = $1(Ji, "onSelect")),
          0 < a.length &&
          ((t = new i1("onSelect", "select", null, t, l)),
            e.push({ event: t, listeners: a }),
            (t.target = da))));
  }
  function Vl(e, t) {
    var l = {};
    return (
      (l[e.toLowerCase()] = t.toLowerCase()),
      (l["Webkit" + e] = "webkit" + t),
      (l["Moz" + e] = "moz" + t),
      l
    );
  }
  var ma = {
    animationend: Vl("Animation", "AnimationEnd"),
    animationiteration: Vl("Animation", "AnimationIteration"),
    animationstart: Vl("Animation", "AnimationStart"),
    transitionrun: Vl("Transition", "TransitionRun"),
    transitionstart: Vl("Transition", "TransitionStart"),
    transitioncancel: Vl("Transition", "TransitionCancel"),
    transitionend: Vl("Transition", "TransitionEnd"),
  },
    Wi = {},
    I0 = {};
  Gt &&
    ((I0 = document.createElement("div").style),
      "AnimationEvent" in window ||
      (delete ma.animationend.animation,
        delete ma.animationiteration.animation,
        delete ma.animationstart.animation),
      "TransitionEvent" in window || delete ma.transitionend.transition);
  function Yl(e) {
    if (Wi[e]) return Wi[e];
    if (!ma[e]) return e;
    var t = ma[e],
      l;
    for (l in t) if (t.hasOwnProperty(l) && l in I0) return (Wi[e] = t[l]);
    return e;
  }
  var P0 = Yl("animationend"),
    es = Yl("animationiteration"),
    ts = Yl("animationstart"),
    y4 = Yl("transitionrun"),
    v4 = Yl("transitionstart"),
    b4 = Yl("transitioncancel"),
    ls = Yl("transitionend"),
    as = new Map(),
    Fi =
      "abort auxClick beforeToggle cancel canPlay canPlayThrough click close contextMenu copy cut drag dragEnd dragEnter dragExit dragLeave dragOver dragStart drop durationChange emptied encrypted ended error gotPointerCapture input invalid keyDown keyPress keyUp load loadedData loadedMetadata loadStart lostPointerCapture mouseDown mouseMove mouseOut mouseOver mouseUp paste pause play playing pointerCancel pointerDown pointerMove pointerOut pointerOver pointerUp progress rateChange reset resize seeked seeking stalled submit suspend timeUpdate touchCancel touchEnd touchStart volumeChange scroll toggle touchMove waiting wheel".split(
        " ",
      );
  Fi.push("scrollEnd");
  function Ct(e, t) {
    (as.set(e, t), Bl(t, [e]));
  }
  var s1 =
    typeof reportError == "function"
      ? reportError
      : function (e) {
        if (
          typeof window == "object" &&
          typeof window.ErrorEvent == "function"
        ) {
          var t = new window.ErrorEvent("error", {
            bubbles: !0,
            cancelable: !0,
            message:
              typeof e == "object" &&
                e !== null &&
                typeof e.message == "string"
                ? String(e.message)
                : String(e),
            error: e,
          });
          if (!window.dispatchEvent(t)) return;
        } else if (
          typeof process == "object" &&
          typeof process.emit == "function"
        ) {
          process.emit("uncaughtException", e);
          return;
        }
        console.error(e);
      },
    jt = [],
    ha = 0,
    Ii = 0;
  function r1() {
    for (var e = ha, t = (Ii = ha = 0); t < e;) {
      var l = jt[t];
      jt[t++] = null;
      var a = jt[t];
      jt[t++] = null;
      var n = jt[t];
      jt[t++] = null;
      var i = jt[t];
      if (((jt[t++] = null), a !== null && n !== null)) {
        var s = a.pending;
        (s === null ? (n.next = n) : ((n.next = s.next), (s.next = n)),
          (a.pending = n));
      }
      i !== 0 && ns(l, n, i);
    }
  }
  function o1(e, t, l, a) {
    ((jt[ha++] = e),
      (jt[ha++] = t),
      (jt[ha++] = l),
      (jt[ha++] = a),
      (Ii |= a),
      (e.lanes |= a),
      (e = e.alternate),
      e !== null && (e.lanes |= a));
  }
  function Pi(e, t, l, a) {
    return (o1(e, t, l, a), f1(e));
  }
  function kl(e, t) {
    return (o1(e, null, null, t), f1(e));
  }
  function ns(e, t, l) {
    e.lanes |= l;
    var a = e.alternate;
    a !== null && (a.lanes |= l);
    for (var n = !1, i = e.return; i !== null;)
      ((i.childLanes |= l),
        (a = i.alternate),
        a !== null && (a.childLanes |= l),
        i.tag === 22 &&
        ((e = i.stateNode), e === null || e._visibility & 1 || (n = !0)),
        (e = i),
        (i = i.return));
    return e.tag === 3
      ? ((i = e.stateNode),
        n &&
        t !== null &&
        ((n = 31 - ot(l)),
          (e = i.hiddenUpdates),
          (a = e[n]),
          a === null ? (e[n] = [t]) : a.push(t),
          (t.lane = l | 536870912)),
        i)
      : null;
  }
  function f1(e) {
    if (50 < wn) throw ((wn = 0), (sc = null), Error(o(185)));
    for (var t = e.return; t !== null;) ((e = t), (t = e.return));
    return e.tag === 3 ? e.stateNode : null;
  }
  var pa = {};
  function j4(e, t, l, a) {
    ((this.tag = e),
      (this.key = l),
      (this.sibling =
        this.child =
        this.return =
        this.stateNode =
        this.type =
        this.elementType =
        null),
      (this.index = 0),
      (this.refCleanup = this.ref = null),
      (this.pendingProps = t),
      (this.dependencies =
        this.memoizedState =
        this.updateQueue =
        this.memoizedProps =
        null),
      (this.mode = a),
      (this.subtreeFlags = this.flags = 0),
      (this.deletions = null),
      (this.childLanes = this.lanes = 0),
      (this.alternate = null));
  }
  function dt(e, t, l, a) {
    return new j4(e, t, l, a);
  }
  function eu(e) {
    return ((e = e.prototype), !(!e || !e.isReactComponent));
  }
  function Xt(e, t) {
    var l = e.alternate;
    return (
      l === null
        ? ((l = dt(e.tag, t, e.key, e.mode)),
          (l.elementType = e.elementType),
          (l.type = e.type),
          (l.stateNode = e.stateNode),
          (l.alternate = e),
          (e.alternate = l))
        : ((l.pendingProps = t),
          (l.type = e.type),
          (l.flags = 0),
          (l.subtreeFlags = 0),
          (l.deletions = null)),
      (l.flags = e.flags & 65011712),
      (l.childLanes = e.childLanes),
      (l.lanes = e.lanes),
      (l.child = e.child),
      (l.memoizedProps = e.memoizedProps),
      (l.memoizedState = e.memoizedState),
      (l.updateQueue = e.updateQueue),
      (t = e.dependencies),
      (l.dependencies =
        t === null ? null : { lanes: t.lanes, firstContext: t.firstContext }),
      (l.sibling = e.sibling),
      (l.index = e.index),
      (l.ref = e.ref),
      (l.refCleanup = e.refCleanup),
      l
    );
  }
  function is(e, t) {
    e.flags &= 65011714;
    var l = e.alternate;
    return (
      l === null
        ? ((e.childLanes = 0),
          (e.lanes = t),
          (e.child = null),
          (e.subtreeFlags = 0),
          (e.memoizedProps = null),
          (e.memoizedState = null),
          (e.updateQueue = null),
          (e.dependencies = null),
          (e.stateNode = null))
        : ((e.childLanes = l.childLanes),
          (e.lanes = l.lanes),
          (e.child = l.child),
          (e.subtreeFlags = 0),
          (e.deletions = null),
          (e.memoizedProps = l.memoizedProps),
          (e.memoizedState = l.memoizedState),
          (e.updateQueue = l.updateQueue),
          (e.type = l.type),
          (t = l.dependencies),
          (e.dependencies =
            t === null
              ? null
              : { lanes: t.lanes, firstContext: t.firstContext })),
      e
    );
  }
  function d1(e, t, l, a, n, i) {
    var s = 0;
    if (((a = e), typeof e == "function")) eu(e) && (s = 1);
    else if (typeof e == "string")
      s = E3(e, l, k.current)
        ? 26
        : e === "html" || e === "head" || e === "body"
          ? 27
          : 5;
    else
      e: switch (e) {
        case ke:
          return (
            (e = dt(31, l, t, n)),
            (e.elementType = ke),
            (e.lanes = i),
            e
          );
        case G:
          return Gl(l.children, n, i, t);
        case V:
          ((s = 8), (n |= 24));
          break;
        case Z:
          return (
            (e = dt(12, l, t, n | 2)),
            (e.elementType = Z),
            (e.lanes = i),
            e
          );
        case ge:
          return (
            (e = dt(13, l, t, n)),
            (e.elementType = ge),
            (e.lanes = i),
            e
          );
        case Te:
          return (
            (e = dt(19, l, t, n)),
            (e.elementType = Te),
            (e.lanes = i),
            e
          );
        default:
          if (typeof e == "object" && e !== null)
            switch (e.$$typeof) {
              case J:
                s = 10;
                break e;
              case Y:
                s = 9;
                break e;
              case xe:
                s = 11;
                break e;
              case P:
                s = 14;
                break e;
              case Ce:
                ((s = 16), (a = null));
                break e;
            }
          ((s = 29),
            (l = Error(o(130, e === null ? "null" : typeof e, ""))),
            (a = null));
      }
    return (
      (t = dt(s, l, t, n)),
      (t.elementType = e),
      (t.type = a),
      (t.lanes = i),
      t
    );
  }
  function Gl(e, t, l, a) {
    return ((e = dt(7, e, a, t)), (e.lanes = l), e);
  }
  function tu(e, t, l) {
    return ((e = dt(6, e, null, t)), (e.lanes = l), e);
  }
  function us(e) {
    var t = dt(18, null, null, 0);
    return ((t.stateNode = e), t);
  }
  function lu(e, t, l) {
    return (
      (t = dt(4, e.children !== null ? e.children : [], e.key, t)),
      (t.lanes = l),
      (t.stateNode = {
        containerInfo: e.containerInfo,
        pendingChildren: null,
        implementation: e.implementation,
      }),
      t
    );
  }
  var cs = new WeakMap();
  function St(e, t) {
    if (typeof e == "object" && e !== null) {
      var l = cs.get(e);
      return l !== void 0
        ? l
        : ((t = { value: e, source: t, stack: u0(t) }), cs.set(e, t), t);
    }
    return { value: e, source: t, stack: u0(t) };
  }
  var xa = [],
    ga = 0,
    m1 = null,
    an = 0,
    Nt = [],
    zt = 0,
    dl = null,
    Ht = 1,
    Ut = "";
  function Qt(e, t) {
    ((xa[ga++] = an), (xa[ga++] = m1), (m1 = e), (an = t));
  }
  function ss(e, t, l) {
    ((Nt[zt++] = Ht), (Nt[zt++] = Ut), (Nt[zt++] = dl), (dl = e));
    var a = Ht;
    e = Ut;
    var n = 32 - ot(a) - 1;
    ((a &= ~(1 << n)), (l += 1));
    var i = 32 - ot(t) + n;
    if (30 < i) {
      var s = n - (n % 5);
      ((i = (a & ((1 << s) - 1)).toString(32)),
        (a >>= s),
        (n -= s),
        (Ht = (1 << (32 - ot(t) + n)) | (l << n) | a),
        (Ut = i + e));
    } else ((Ht = (1 << i) | (l << n) | a), (Ut = e));
  }
  function au(e) {
    e.return !== null && (Qt(e, 1), ss(e, 1, 0));
  }
  function nu(e) {
    for (; e === m1;)
      ((m1 = xa[--ga]), (xa[ga] = null), (an = xa[--ga]), (xa[ga] = null));
    for (; e === dl;)
      ((dl = Nt[--zt]),
        (Nt[zt] = null),
        (Ut = Nt[--zt]),
        (Nt[zt] = null),
        (Ht = Nt[--zt]),
        (Nt[zt] = null));
  }
  function rs(e, t) {
    ((Nt[zt++] = Ht),
      (Nt[zt++] = Ut),
      (Nt[zt++] = dl),
      (Ht = t.id),
      (Ut = t.overflow),
      (dl = e));
  }
  var Xe = null,
    ze = null,
    re = !1,
    ml = null,
    wt = !1,
    iu = Error(o(519));
  function hl(e) {
    var t = Error(
      o(
        418,
        1 < arguments.length && arguments[1] !== void 0 && arguments[1]
          ? "text"
          : "HTML",
        "",
      ),
    );
    throw (nn(St(t, e)), iu);
  }
  function os(e) {
    var t = e.stateNode,
      l = e.type,
      a = e.memoizedProps;
    switch (((t[Ge] = e), (t[et] = a), l)) {
      case "dialog":
        (ue("cancel", t), ue("close", t));
        break;
      case "iframe":
      case "object":
      case "embed":
        ue("load", t);
        break;
      case "video":
      case "audio":
        for (l = 0; l < Mn.length; l++) ue(Mn[l], t);
        break;
      case "source":
        ue("error", t);
        break;
      case "img":
      case "image":
      case "link":
        (ue("error", t), ue("load", t));
        break;
      case "details":
        ue("toggle", t);
        break;
      case "input":
        (ue("invalid", t),
          N0(
            t,
            a.value,
            a.defaultValue,
            a.checked,
            a.defaultChecked,
            a.type,
            a.name,
            !0,
          ));
        break;
      case "select":
        ue("invalid", t);
        break;
      case "textarea":
        (ue("invalid", t), w0(t, a.value, a.defaultValue, a.children));
    }
    ((l = a.children),
      (typeof l != "string" && typeof l != "number" && typeof l != "bigint") ||
        t.textContent === "" + l ||
        a.suppressHydrationWarning === !0 ||
        Mr(t.textContent, l)
        ? (a.popover != null && (ue("beforetoggle", t), ue("toggle", t)),
          a.onScroll != null && ue("scroll", t),
          a.onScrollEnd != null && ue("scrollend", t),
          a.onClick != null && (t.onclick = kt),
          (t = !0))
        : (t = !1),
      t || hl(e, !0));
  }
  function fs(e) {
    for (Xe = e.return; Xe;)
      switch (Xe.tag) {
        case 5:
        case 31:
        case 13:
          wt = !1;
          return;
        case 27:
        case 3:
          wt = !0;
          return;
        default:
          Xe = Xe.return;
      }
  }
  function ya(e) {
    if (e !== Xe) return !1;
    if (!re) return (fs(e), (re = !0), !1);
    var t = e.tag,
      l;
    if (
      ((l = t !== 3 && t !== 27) &&
        ((l = t === 5) &&
          ((l = e.type),
            (l =
              !(l !== "form" && l !== "button") || Nc(e.type, e.memoizedProps))),
          (l = !l)),
        l && ze && hl(e),
        fs(e),
        t === 13)
    ) {
      if (((e = e.memoizedState), (e = e !== null ? e.dehydrated : null), !e))
        throw Error(o(317));
      ze = Ur(e);
    } else if (t === 31) {
      if (((e = e.memoizedState), (e = e !== null ? e.dehydrated : null), !e))
        throw Error(o(317));
      ze = Ur(e);
    } else
      t === 27
        ? ((t = ze), Tl(e.type) ? ((e = Tc), (Tc = null), (ze = e)) : (ze = t))
        : (ze = Xe ? Mt(e.stateNode.nextSibling) : null);
    return !0;
  }
  function Xl() {
    ((ze = Xe = null), (re = !1));
  }
  function uu() {
    var e = ml;
    return (
      e !== null &&
      (it === null ? (it = e) : it.push.apply(it, e), (ml = null)),
      e
    );
  }
  function nn(e) {
    ml === null ? (ml = [e]) : ml.push(e);
  }
  var cu = y(null),
    Ql = null,
    Zt = null;
  function pl(e, t, l) {
    (B(cu, t._currentValue), (t._currentValue = l));
  }
  function Kt(e) {
    ((e._currentValue = cu.current), D(cu));
  }
  function su(e, t, l) {
    for (; e !== null;) {
      var a = e.alternate;
      if (
        ((e.childLanes & t) !== t
          ? ((e.childLanes |= t), a !== null && (a.childLanes |= t))
          : a !== null && (a.childLanes & t) !== t && (a.childLanes |= t),
          e === l)
      )
        break;
      e = e.return;
    }
  }
  function ru(e, t, l, a) {
    var n = e.child;
    for (n !== null && (n.return = e); n !== null;) {
      var i = n.dependencies;
      if (i !== null) {
        var s = n.child;
        i = i.firstContext;
        e: for (; i !== null;) {
          var f = i;
          i = n;
          for (var h = 0; h < t.length; h++)
            if (f.context === t[h]) {
              ((i.lanes |= l),
                (f = i.alternate),
                f !== null && (f.lanes |= l),
                su(i.return, l, e),
                a || (s = null));
              break e;
            }
          i = f.next;
        }
      } else if (n.tag === 18) {
        if (((s = n.return), s === null)) throw Error(o(341));
        ((s.lanes |= l),
          (i = s.alternate),
          i !== null && (i.lanes |= l),
          su(s, l, e),
          (s = null));
      } else s = n.child;
      if (s !== null) s.return = n;
      else
        for (s = n; s !== null;) {
          if (s === e) {
            s = null;
            break;
          }
          if (((n = s.sibling), n !== null)) {
            ((n.return = s.return), (s = n));
            break;
          }
          s = s.return;
        }
      n = s;
    }
  }
  function va(e, t, l, a) {
    e = null;
    for (var n = t, i = !1; n !== null;) {
      if (!i) {
        if ((n.flags & 524288) !== 0) i = !0;
        else if ((n.flags & 262144) !== 0) break;
      }
      if (n.tag === 10) {
        var s = n.alternate;
        if (s === null) throw Error(o(387));
        if (((s = s.memoizedProps), s !== null)) {
          var f = n.type;
          ft(n.pendingProps.value, s.value) ||
            (e !== null ? e.push(f) : (e = [f]));
        }
      } else if (n === me.current) {
        if (((s = n.alternate), s === null)) throw Error(o(387));
        s.memoizedState.memoizedState !== n.memoizedState.memoizedState &&
          (e !== null ? e.push(Rn) : (e = [Rn]));
      }
      n = n.return;
    }
    (e !== null && ru(t, e, l, a), (t.flags |= 262144));
  }
  function h1(e) {
    for (e = e.firstContext; e !== null;) {
      if (!ft(e.context._currentValue, e.memoizedValue)) return !0;
      e = e.next;
    }
    return !1;
  }
  function Zl(e) {
    ((Ql = e),
      (Zt = null),
      (e = e.dependencies),
      e !== null && (e.firstContext = null));
  }
  function Qe(e) {
    return ds(Ql, e);
  }
  function p1(e, t) {
    return (Ql === null && Zl(e), ds(e, t));
  }
  function ds(e, t) {
    var l = t._currentValue;
    if (((t = { context: t, memoizedValue: l, next: null }), Zt === null)) {
      if (e === null) throw Error(o(308));
      ((Zt = t),
        (e.dependencies = { lanes: 0, firstContext: t }),
        (e.flags |= 524288));
    } else Zt = Zt.next = t;
    return l;
  }
  var S4 =
    typeof AbortController < "u"
      ? AbortController
      : function () {
        var e = [],
          t = (this.signal = {
            aborted: !1,
            addEventListener: function (l, a) {
              e.push(a);
            },
          });
        this.abort = function () {
          ((t.aborted = !0),
            e.forEach(function (l) {
              return l();
            }));
        };
      },
    N4 = c.unstable_scheduleCallback,
    z4 = c.unstable_NormalPriority,
    He = {
      $$typeof: J,
      Consumer: null,
      Provider: null,
      _currentValue: null,
      _currentValue2: null,
      _threadCount: 0,
    };
  function ou() {
    return { controller: new S4(), data: new Map(), refCount: 0 };
  }
  function un(e) {
    (e.refCount--,
      e.refCount === 0 &&
      N4(z4, function () {
        e.controller.abort();
      }));
  }
  var cn = null,
    fu = 0,
    ba = 0,
    ja = null;
  function w4(e, t) {
    if (cn === null) {
      var l = (cn = []);
      ((fu = 0),
        (ba = hc()),
        (ja = {
          status: "pending",
          value: void 0,
          then: function (a) {
            l.push(a);
          },
        }));
    }
    return (fu++, t.then(ms, ms), t);
  }
  function ms() {
    if (--fu === 0 && cn !== null) {
      ja !== null && (ja.status = "fulfilled");
      var e = cn;
      ((cn = null), (ba = 0), (ja = null));
      for (var t = 0; t < e.length; t++) (0, e[t])();
    }
  }
  function E4(e, t) {
    var l = [],
      a = {
        status: "pending",
        value: null,
        reason: null,
        then: function (n) {
          l.push(n);
        },
      };
    return (
      e.then(
        function () {
          ((a.status = "fulfilled"), (a.value = t));
          for (var n = 0; n < l.length; n++) (0, l[n])(t);
        },
        function (n) {
          for (a.status = "rejected", a.reason = n, n = 0; n < l.length; n++)
            (0, l[n])(void 0);
        },
      ),
      a
    );
  }
  var hs = _.S;
  _.S = function (e, t) {
    ((F2 = st()),
      typeof t == "object" &&
      t !== null &&
      typeof t.then == "function" &&
      w4(e, t),
      hs !== null && hs(e, t));
  };
  var Kl = y(null);
  function du() {
    var e = Kl.current;
    return e !== null ? e : Ne.pooledCache;
  }
  function x1(e, t) {
    t === null ? B(Kl, Kl.current) : B(Kl, t.pool);
  }
  function ps() {
    var e = du();
    return e === null ? null : { parent: He._currentValue, pool: e };
  }
  var Sa = Error(o(460)),
    mu = Error(o(474)),
    g1 = Error(o(542)),
    y1 = { then: function () { } };
  function xs(e) {
    return ((e = e.status), e === "fulfilled" || e === "rejected");
  }
  function gs(e, t, l) {
    switch (
    ((l = e[l]),
      l === void 0 ? e.push(t) : l !== t && (t.then(kt, kt), (t = l)),
      t.status)
    ) {
      case "fulfilled":
        return t.value;
      case "rejected":
        throw ((e = t.reason), vs(e), e);
      default:
        if (typeof t.status == "string") t.then(kt, kt);
        else {
          if (((e = Ne), e !== null && 100 < e.shellSuspendCounter))
            throw Error(o(482));
          ((e = t),
            (e.status = "pending"),
            e.then(
              function (a) {
                if (t.status === "pending") {
                  var n = t;
                  ((n.status = "fulfilled"), (n.value = a));
                }
              },
              function (a) {
                if (t.status === "pending") {
                  var n = t;
                  ((n.status = "rejected"), (n.reason = a));
                }
              },
            ));
        }
        switch (t.status) {
          case "fulfilled":
            return t.value;
          case "rejected":
            throw ((e = t.reason), vs(e), e);
        }
        throw (($l = t), Sa);
    }
  }
  function Jl(e) {
    try {
      var t = e._init;
      return t(e._payload);
    } catch (l) {
      throw l !== null && typeof l == "object" && typeof l.then == "function"
        ? (($l = l), Sa)
        : l;
    }
  }
  var $l = null;
  function ys() {
    if ($l === null) throw Error(o(459));
    var e = $l;
    return (($l = null), e);
  }
  function vs(e) {
    if (e === Sa || e === g1) throw Error(o(483));
  }
  var Na = null,
    sn = 0;
  function v1(e) {
    var t = sn;
    return ((sn += 1), Na === null && (Na = []), gs(Na, e, t));
  }
  function rn(e, t) {
    ((t = t.props.ref), (e.ref = t !== void 0 ? t : null));
  }
  function b1(e, t) {
    throw t.$$typeof === U
      ? Error(o(525))
      : ((e = Object.prototype.toString.call(t)),
        Error(
          o(
            31,
            e === "[object Object]"
              ? "object with keys {" + Object.keys(t).join(", ") + "}"
              : e,
          ),
        ));
  }
  function bs(e) {
    function t(v, x) {
      if (e) {
        var S = v.deletions;
        S === null ? ((v.deletions = [x]), (v.flags |= 16)) : S.push(x);
      }
    }
    function l(v, x) {
      if (!e) return null;
      for (; x !== null;) (t(v, x), (x = x.sibling));
      return null;
    }
    function a(v) {
      for (var x = new Map(); v !== null;)
        (v.key !== null ? x.set(v.key, v) : x.set(v.index, v), (v = v.sibling));
      return x;
    }
    function n(v, x) {
      return ((v = Xt(v, x)), (v.index = 0), (v.sibling = null), v);
    }
    function i(v, x, S) {
      return (
        (v.index = S),
        e
          ? ((S = v.alternate),
            S !== null
              ? ((S = S.index), S < x ? ((v.flags |= 67108866), x) : S)
              : ((v.flags |= 67108866), x))
          : ((v.flags |= 1048576), x)
      );
    }
    function s(v) {
      return (e && v.alternate === null && (v.flags |= 67108866), v);
    }
    function f(v, x, S, R) {
      return x === null || x.tag !== 6
        ? ((x = tu(S, v.mode, R)), (x.return = v), x)
        : ((x = n(x, S)), (x.return = v), x);
    }
    function h(v, x, S, R) {
      var K = S.type;
      return K === G
        ? A(v, x, S.props.children, R, S.key)
        : x !== null &&
          (x.elementType === K ||
            (typeof K == "object" &&
              K !== null &&
              K.$$typeof === Ce &&
              Jl(K) === x.type))
          ? ((x = n(x, S.props)), rn(x, S), (x.return = v), x)
          : ((x = d1(S.type, S.key, S.props, null, v.mode, R)),
            rn(x, S),
            (x.return = v),
            x);
    }
    function N(v, x, S, R) {
      return x === null ||
        x.tag !== 4 ||
        x.stateNode.containerInfo !== S.containerInfo ||
        x.stateNode.implementation !== S.implementation
        ? ((x = lu(S, v.mode, R)), (x.return = v), x)
        : ((x = n(x, S.children || [])), (x.return = v), x);
    }
    function A(v, x, S, R, K) {
      return x === null || x.tag !== 7
        ? ((x = Gl(S, v.mode, R, K)), (x.return = v), x)
        : ((x = n(x, S)), (x.return = v), x);
    }
    function O(v, x, S) {
      if (
        (typeof x == "string" && x !== "") ||
        typeof x == "number" ||
        typeof x == "bigint"
      )
        return ((x = tu("" + x, v.mode, S)), (x.return = v), x);
      if (typeof x == "object" && x !== null) {
        switch (x.$$typeof) {
          case Q:
            return (
              (S = d1(x.type, x.key, x.props, null, v.mode, S)),
              rn(S, x),
              (S.return = v),
              S
            );
          case W:
            return ((x = lu(x, v.mode, S)), (x.return = v), x);
          case Ce:
            return ((x = Jl(x)), O(v, x, S));
        }
        if (_t(x) || Pe(x))
          return ((x = Gl(x, v.mode, S, null)), (x.return = v), x);
        if (typeof x.then == "function") return O(v, v1(x), S);
        if (x.$$typeof === J) return O(v, p1(v, x), S);
        b1(v, x);
      }
      return null;
    }
    function z(v, x, S, R) {
      var K = x !== null ? x.key : null;
      if (
        (typeof S == "string" && S !== "") ||
        typeof S == "number" ||
        typeof S == "bigint"
      )
        return K !== null ? null : f(v, x, "" + S, R);
      if (typeof S == "object" && S !== null) {
        switch (S.$$typeof) {
          case Q:
            return S.key === K ? h(v, x, S, R) : null;
          case W:
            return S.key === K ? N(v, x, S, R) : null;
          case Ce:
            return ((S = Jl(S)), z(v, x, S, R));
        }
        if (_t(S) || Pe(S)) return K !== null ? null : A(v, x, S, R, null);
        if (typeof S.then == "function") return z(v, x, v1(S), R);
        if (S.$$typeof === J) return z(v, x, p1(v, S), R);
        b1(v, S);
      }
      return null;
    }
    function E(v, x, S, R, K) {
      if (
        (typeof R == "string" && R !== "") ||
        typeof R == "number" ||
        typeof R == "bigint"
      )
        return ((v = v.get(S) || null), f(x, v, "" + R, K));
      if (typeof R == "object" && R !== null) {
        switch (R.$$typeof) {
          case Q:
            return (
              (v = v.get(R.key === null ? S : R.key) || null),
              h(x, v, R, K)
            );
          case W:
            return (
              (v = v.get(R.key === null ? S : R.key) || null),
              N(x, v, R, K)
            );
          case Ce:
            return ((R = Jl(R)), E(v, x, S, R, K));
        }
        if (_t(R) || Pe(R))
          return ((v = v.get(S) || null), A(x, v, R, K, null));
        if (typeof R.then == "function") return E(v, x, S, v1(R), K);
        if (R.$$typeof === J) return E(v, x, S, p1(x, R), K);
        b1(x, R);
      }
      return null;
    }
    function L(v, x, S, R) {
      for (
        var K = null, oe = null, X = x, le = (x = 0), se = null;
        X !== null && le < S.length;
        le++
      ) {
        X.index > le ? ((se = X), (X = null)) : (se = X.sibling);
        var fe = z(v, X, S[le], R);
        if (fe === null) {
          X === null && (X = se);
          break;
        }
        (e && X && fe.alternate === null && t(v, X),
          (x = i(fe, x, le)),
          oe === null ? (K = fe) : (oe.sibling = fe),
          (oe = fe),
          (X = se));
      }
      if (le === S.length) return (l(v, X), re && Qt(v, le), K);
      if (X === null) {
        for (; le < S.length; le++)
          ((X = O(v, S[le], R)),
            X !== null &&
            ((x = i(X, x, le)),
              oe === null ? (K = X) : (oe.sibling = X),
              (oe = X)));
        return (re && Qt(v, le), K);
      }
      for (X = a(X); le < S.length; le++)
        ((se = E(X, v, le, S[le], R)),
          se !== null &&
          (e &&
            se.alternate !== null &&
            X.delete(se.key === null ? le : se.key),
            (x = i(se, x, le)),
            oe === null ? (K = se) : (oe.sibling = se),
            (oe = se)));
      return (
        e &&
        X.forEach(function (Ol) {
          return t(v, Ol);
        }),
        re && Qt(v, le),
        K
      );
    }
    function $(v, x, S, R) {
      if (S == null) throw Error(o(151));
      for (
        var K = null, oe = null, X = x, le = (x = 0), se = null, fe = S.next();
        X !== null && !fe.done;
        le++, fe = S.next()
      ) {
        X.index > le ? ((se = X), (X = null)) : (se = X.sibling);
        var Ol = z(v, X, fe.value, R);
        if (Ol === null) {
          X === null && (X = se);
          break;
        }
        (e && X && Ol.alternate === null && t(v, X),
          (x = i(Ol, x, le)),
          oe === null ? (K = Ol) : (oe.sibling = Ol),
          (oe = Ol),
          (X = se));
      }
      if (fe.done) return (l(v, X), re && Qt(v, le), K);
      if (X === null) {
        for (; !fe.done; le++, fe = S.next())
          ((fe = O(v, fe.value, R)),
            fe !== null &&
            ((x = i(fe, x, le)),
              oe === null ? (K = fe) : (oe.sibling = fe),
              (oe = fe)));
        return (re && Qt(v, le), K);
      }
      for (X = a(X); !fe.done; le++, fe = S.next())
        ((fe = E(X, v, le, fe.value, R)),
          fe !== null &&
          (e &&
            fe.alternate !== null &&
            X.delete(fe.key === null ? le : fe.key),
            (x = i(fe, x, le)),
            oe === null ? (K = fe) : (oe.sibling = fe),
            (oe = fe)));
      return (
        e &&
        X.forEach(function (q3) {
          return t(v, q3);
        }),
        re && Qt(v, le),
        K
      );
    }
    function je(v, x, S, R) {
      if (
        (typeof S == "object" &&
          S !== null &&
          S.type === G &&
          S.key === null &&
          (S = S.props.children),
          typeof S == "object" && S !== null)
      ) {
        switch (S.$$typeof) {
          case Q:
            e: {
              for (var K = S.key; x !== null;) {
                if (x.key === K) {
                  if (((K = S.type), K === G)) {
                    if (x.tag === 7) {
                      (l(v, x.sibling),
                        (R = n(x, S.props.children)),
                        (R.return = v),
                        (v = R));
                      break e;
                    }
                  } else if (
                    x.elementType === K ||
                    (typeof K == "object" &&
                      K !== null &&
                      K.$$typeof === Ce &&
                      Jl(K) === x.type)
                  ) {
                    (l(v, x.sibling),
                      (R = n(x, S.props)),
                      rn(R, S),
                      (R.return = v),
                      (v = R));
                    break e;
                  }
                  l(v, x);
                  break;
                } else t(v, x);
                x = x.sibling;
              }
              S.type === G
                ? ((R = Gl(S.props.children, v.mode, R, S.key)),
                  (R.return = v),
                  (v = R))
                : ((R = d1(S.type, S.key, S.props, null, v.mode, R)),
                  rn(R, S),
                  (R.return = v),
                  (v = R));
            }
            return s(v);
          case W:
            e: {
              for (K = S.key; x !== null;) {
                if (x.key === K)
                  if (
                    x.tag === 4 &&
                    x.stateNode.containerInfo === S.containerInfo &&
                    x.stateNode.implementation === S.implementation
                  ) {
                    (l(v, x.sibling),
                      (R = n(x, S.children || [])),
                      (R.return = v),
                      (v = R));
                    break e;
                  } else {
                    l(v, x);
                    break;
                  }
                else t(v, x);
                x = x.sibling;
              }
              ((R = lu(S, v.mode, R)), (R.return = v), (v = R));
            }
            return s(v);
          case Ce:
            return ((S = Jl(S)), je(v, x, S, R));
        }
        if (_t(S)) return L(v, x, S, R);
        if (Pe(S)) {
          if (((K = Pe(S)), typeof K != "function")) throw Error(o(150));
          return ((S = K.call(S)), $(v, x, S, R));
        }
        if (typeof S.then == "function") return je(v, x, v1(S), R);
        if (S.$$typeof === J) return je(v, x, p1(v, S), R);
        b1(v, S);
      }
      return (typeof S == "string" && S !== "") ||
        typeof S == "number" ||
        typeof S == "bigint"
        ? ((S = "" + S),
          x !== null && x.tag === 6
            ? (l(v, x.sibling), (R = n(x, S)), (R.return = v), (v = R))
            : (l(v, x), (R = tu(S, v.mode, R)), (R.return = v), (v = R)),
          s(v))
        : l(v, x);
    }
    return function (v, x, S, R) {
      try {
        sn = 0;
        var K = je(v, x, S, R);
        return ((Na = null), K);
      } catch (X) {
        if (X === Sa || X === g1) throw X;
        var oe = dt(29, X, null, v.mode);
        return ((oe.lanes = R), (oe.return = v), oe);
      }
    };
  }
  var Wl = bs(!0),
    js = bs(!1),
    xl = !1;
  function hu(e) {
    e.updateQueue = {
      baseState: e.memoizedState,
      firstBaseUpdate: null,
      lastBaseUpdate: null,
      shared: { pending: null, lanes: 0, hiddenCallbacks: null },
      callbacks: null,
    };
  }
  function pu(e, t) {
    ((e = e.updateQueue),
      t.updateQueue === e &&
      (t.updateQueue = {
        baseState: e.baseState,
        firstBaseUpdate: e.firstBaseUpdate,
        lastBaseUpdate: e.lastBaseUpdate,
        shared: e.shared,
        callbacks: null,
      }));
  }
  function gl(e) {
    return { lane: e, tag: 0, payload: null, callback: null, next: null };
  }
  function yl(e, t, l) {
    var a = e.updateQueue;
    if (a === null) return null;
    if (((a = a.shared), (de & 2) !== 0)) {
      var n = a.pending;
      return (
        n === null ? (t.next = t) : ((t.next = n.next), (n.next = t)),
        (a.pending = t),
        (t = f1(e)),
        ns(e, null, l),
        t
      );
    }
    return (o1(e, a, t, l), f1(e));
  }
  function on(e, t, l) {
    if (
      ((t = t.updateQueue), t !== null && ((t = t.shared), (l & 4194048) !== 0))
    ) {
      var a = t.lanes;
      ((a &= e.pendingLanes), (l |= a), (t.lanes = l), d0(e, l));
    }
  }
  function xu(e, t) {
    var l = e.updateQueue,
      a = e.alternate;
    if (a !== null && ((a = a.updateQueue), l === a)) {
      var n = null,
        i = null;
      if (((l = l.firstBaseUpdate), l !== null)) {
        do {
          var s = {
            lane: l.lane,
            tag: l.tag,
            payload: l.payload,
            callback: null,
            next: null,
          };
          (i === null ? (n = i = s) : (i = i.next = s), (l = l.next));
        } while (l !== null);
        i === null ? (n = i = t) : (i = i.next = t);
      } else n = i = t;
      ((l = {
        baseState: a.baseState,
        firstBaseUpdate: n,
        lastBaseUpdate: i,
        shared: a.shared,
        callbacks: a.callbacks,
      }),
        (e.updateQueue = l));
      return;
    }
    ((e = l.lastBaseUpdate),
      e === null ? (l.firstBaseUpdate = t) : (e.next = t),
      (l.lastBaseUpdate = t));
  }
  var gu = !1;
  function fn() {
    if (gu) {
      var e = ja;
      if (e !== null) throw e;
    }
  }
  function dn(e, t, l, a) {
    gu = !1;
    var n = e.updateQueue;
    xl = !1;
    var i = n.firstBaseUpdate,
      s = n.lastBaseUpdate,
      f = n.shared.pending;
    if (f !== null) {
      n.shared.pending = null;
      var h = f,
        N = h.next;
      ((h.next = null), s === null ? (i = N) : (s.next = N), (s = h));
      var A = e.alternate;
      A !== null &&
        ((A = A.updateQueue),
          (f = A.lastBaseUpdate),
          f !== s &&
          (f === null ? (A.firstBaseUpdate = N) : (f.next = N),
            (A.lastBaseUpdate = h)));
    }
    if (i !== null) {
      var O = n.baseState;
      ((s = 0), (A = N = h = null), (f = i));
      do {
        var z = f.lane & -536870913,
          E = z !== f.lane;
        if (E ? (ce & z) === z : (a & z) === z) {
          (z !== 0 && z === ba && (gu = !0),
            A !== null &&
            (A = A.next =
            {
              lane: 0,
              tag: f.tag,
              payload: f.payload,
              callback: null,
              next: null,
            }));
          e: {
            var L = e,
              $ = f;
            z = t;
            var je = l;
            switch ($.tag) {
              case 1:
                if (((L = $.payload), typeof L == "function")) {
                  O = L.call(je, O, z);
                  break e;
                }
                O = L;
                break e;
              case 3:
                L.flags = (L.flags & -65537) | 128;
              case 0:
                if (
                  ((L = $.payload),
                    (z = typeof L == "function" ? L.call(je, O, z) : L),
                    z == null)
                )
                  break e;
                O = w({}, O, z);
                break e;
              case 2:
                xl = !0;
            }
          }
          ((z = f.callback),
            z !== null &&
            ((e.flags |= 64),
              E && (e.flags |= 8192),
              (E = n.callbacks),
              E === null ? (n.callbacks = [z]) : E.push(z)));
        } else
          ((E = {
            lane: z,
            tag: f.tag,
            payload: f.payload,
            callback: f.callback,
            next: null,
          }),
            A === null ? ((N = A = E), (h = O)) : (A = A.next = E),
            (s |= z));
        if (((f = f.next), f === null)) {
          if (((f = n.shared.pending), f === null)) break;
          ((E = f),
            (f = E.next),
            (E.next = null),
            (n.lastBaseUpdate = E),
            (n.shared.pending = null));
        }
      } while (!0);
      (A === null && (h = O),
        (n.baseState = h),
        (n.firstBaseUpdate = N),
        (n.lastBaseUpdate = A),
        i === null && (n.shared.lanes = 0),
        (Nl |= s),
        (e.lanes = s),
        (e.memoizedState = O));
    }
  }
  function Ss(e, t) {
    if (typeof e != "function") throw Error(o(191, e));
    e.call(t);
  }
  function Ns(e, t) {
    var l = e.callbacks;
    if (l !== null)
      for (e.callbacks = null, e = 0; e < l.length; e++) Ss(l[e], t);
  }
  var za = y(null),
    j1 = y(0);
  function zs(e, t) {
    ((e = ll), B(j1, e), B(za, t), (ll = e | t.baseLanes));
  }
  function yu() {
    (B(j1, ll), B(za, za.current));
  }
  function vu() {
    ((ll = j1.current), D(za), D(j1));
  }
  var mt = y(null),
    Et = null;
  function vl(e) {
    var t = e.alternate;
    (B(Oe, Oe.current & 1),
      B(mt, e),
      Et === null &&
      (t === null || za.current !== null || t.memoizedState !== null) &&
      (Et = e));
  }
  function bu(e) {
    (B(Oe, Oe.current), B(mt, e), Et === null && (Et = e));
  }
  function ws(e) {
    e.tag === 22
      ? (B(Oe, Oe.current), B(mt, e), Et === null && (Et = e))
      : bl();
  }
  function bl() {
    (B(Oe, Oe.current), B(mt, mt.current));
  }
  function ht(e) {
    (D(mt), Et === e && (Et = null), D(Oe));
  }
  var Oe = y(0);
  function S1(e) {
    for (var t = e; t !== null;) {
      if (t.tag === 13) {
        var l = t.memoizedState;
        if (l !== null && ((l = l.dehydrated), l === null || Ec(l) || Mc(l)))
          return t;
      } else if (
        t.tag === 19 &&
        (t.memoizedProps.revealOrder === "forwards" ||
          t.memoizedProps.revealOrder === "backwards" ||
          t.memoizedProps.revealOrder === "unstable_legacy-backwards" ||
          t.memoizedProps.revealOrder === "together")
      ) {
        if ((t.flags & 128) !== 0) return t;
      } else if (t.child !== null) {
        ((t.child.return = t), (t = t.child));
        continue;
      }
      if (t === e) break;
      for (; t.sibling === null;) {
        if (t.return === null || t.return === e) return null;
        t = t.return;
      }
      ((t.sibling.return = t.return), (t = t.sibling));
    }
    return null;
  }
  var Jt = 0,
    te = null,
    ve = null,
    Ue = null,
    N1 = !1,
    wa = !1,
    Fl = !1,
    z1 = 0,
    mn = 0,
    Ea = null,
    M4 = 0;
  function Ae() {
    throw Error(o(321));
  }
  function ju(e, t) {
    if (t === null) return !1;
    for (var l = 0; l < t.length && l < e.length; l++)
      if (!ft(e[l], t[l])) return !1;
    return !0;
  }
  function Su(e, t, l, a, n, i) {
    return (
      (Jt = i),
      (te = t),
      (t.memoizedState = null),
      (t.updateQueue = null),
      (t.lanes = 0),
      (_.H = e === null || e.memoizedState === null ? s2 : qu),
      (Fl = !1),
      (i = l(a, n)),
      (Fl = !1),
      wa && (i = Ms(t, l, a, n)),
      Es(e),
      i
    );
  }
  function Es(e) {
    _.H = xn;
    var t = ve !== null && ve.next !== null;
    if (((Jt = 0), (Ue = ve = te = null), (N1 = !1), (mn = 0), (Ea = null), t))
      throw Error(o(300));
    e === null ||
      qe ||
      ((e = e.dependencies), e !== null && h1(e) && (qe = !0));
  }
  function Ms(e, t, l, a) {
    te = e;
    var n = 0;
    do {
      if ((wa && (Ea = null), (mn = 0), (wa = !1), 25 <= n))
        throw Error(o(301));
      if (((n += 1), (Ue = ve = null), e.updateQueue != null)) {
        var i = e.updateQueue;
        ((i.lastEffect = null),
          (i.events = null),
          (i.stores = null),
          i.memoCache != null && (i.memoCache.index = 0));
      }
      ((_.H = r2), (i = t(l, a)));
    } while (wa);
    return i;
  }
  function T4() {
    var e = _.H,
      t = e.useState()[0];
    return (
      (t = typeof t.then == "function" ? hn(t) : t),
      (e = e.useState()[0]),
      (ve !== null ? ve.memoizedState : null) !== e && (te.flags |= 1024),
      t
    );
  }
  function Nu() {
    var e = z1 !== 0;
    return ((z1 = 0), e);
  }
  function zu(e, t, l) {
    ((t.updateQueue = e.updateQueue), (t.flags &= -2053), (e.lanes &= ~l));
  }
  function wu(e) {
    if (N1) {
      for (e = e.memoizedState; e !== null;) {
        var t = e.queue;
        (t !== null && (t.pending = null), (e = e.next));
      }
      N1 = !1;
    }
    ((Jt = 0), (Ue = ve = te = null), (wa = !1), (mn = z1 = 0), (Ea = null));
  }
  function Ie() {
    var e = {
      memoizedState: null,
      baseState: null,
      baseQueue: null,
      queue: null,
      next: null,
    };
    return (Ue === null ? (te.memoizedState = Ue = e) : (Ue = Ue.next = e), Ue);
  }
  function De() {
    if (ve === null) {
      var e = te.alternate;
      e = e !== null ? e.memoizedState : null;
    } else e = ve.next;
    var t = Ue === null ? te.memoizedState : Ue.next;
    if (t !== null) ((Ue = t), (ve = e));
    else {
      if (e === null)
        throw te.alternate === null ? Error(o(467)) : Error(o(310));
      ((ve = e),
        (e = {
          memoizedState: ve.memoizedState,
          baseState: ve.baseState,
          baseQueue: ve.baseQueue,
          queue: ve.queue,
          next: null,
        }),
        Ue === null ? (te.memoizedState = Ue = e) : (Ue = Ue.next = e));
    }
    return Ue;
  }
  function w1() {
    return { lastEffect: null, events: null, stores: null, memoCache: null };
  }
  function hn(e) {
    var t = mn;
    return (
      (mn += 1),
      Ea === null && (Ea = []),
      (e = gs(Ea, e, t)),
      (t = te),
      (Ue === null ? t.memoizedState : Ue.next) === null &&
      ((t = t.alternate),
        (_.H = t === null || t.memoizedState === null ? s2 : qu)),
      e
    );
  }
  function E1(e) {
    if (e !== null && typeof e == "object") {
      if (typeof e.then == "function") return hn(e);
      if (e.$$typeof === J) return Qe(e);
    }
    throw Error(o(438, String(e)));
  }
  function Eu(e) {
    var t = null,
      l = te.updateQueue;
    if ((l !== null && (t = l.memoCache), t == null)) {
      var a = te.alternate;
      a !== null &&
        ((a = a.updateQueue),
          a !== null &&
          ((a = a.memoCache),
            a != null &&
            (t = {
              data: a.data.map(function (n) {
                return n.slice();
              }),
              index: 0,
            })));
    }
    if (
      (t == null && (t = { data: [], index: 0 }),
        l === null && ((l = w1()), (te.updateQueue = l)),
        (l.memoCache = t),
        (l = t.data[t.index]),
        l === void 0)
    )
      for (l = t.data[t.index] = Array(e), a = 0; a < e; a++) l[a] = yt;
    return (t.index++, l);
  }
  function $t(e, t) {
    return typeof t == "function" ? t(e) : t;
  }
  function M1(e) {
    var t = De();
    return Mu(t, ve, e);
  }
  function Mu(e, t, l) {
    var a = e.queue;
    if (a === null) throw Error(o(311));
    a.lastRenderedReducer = l;
    var n = e.baseQueue,
      i = a.pending;
    if (i !== null) {
      if (n !== null) {
        var s = n.next;
        ((n.next = i.next), (i.next = s));
      }
      ((t.baseQueue = n = i), (a.pending = null));
    }
    if (((i = e.baseState), n === null)) e.memoizedState = i;
    else {
      t = n.next;
      var f = (s = null),
        h = null,
        N = t,
        A = !1;
      do {
        var O = N.lane & -536870913;
        if (O !== N.lane ? (ce & O) === O : (Jt & O) === O) {
          var z = N.revertLane;
          if (z === 0)
            (h !== null &&
              (h = h.next =
              {
                lane: 0,
                revertLane: 0,
                gesture: null,
                action: N.action,
                hasEagerState: N.hasEagerState,
                eagerState: N.eagerState,
                next: null,
              }),
              O === ba && (A = !0));
          else if ((Jt & z) === z) {
            ((N = N.next), z === ba && (A = !0));
            continue;
          } else
            ((O = {
              lane: 0,
              revertLane: N.revertLane,
              gesture: null,
              action: N.action,
              hasEagerState: N.hasEagerState,
              eagerState: N.eagerState,
              next: null,
            }),
              h === null ? ((f = h = O), (s = i)) : (h = h.next = O),
              (te.lanes |= z),
              (Nl |= z));
          ((O = N.action),
            Fl && l(i, O),
            (i = N.hasEagerState ? N.eagerState : l(i, O)));
        } else
          ((z = {
            lane: O,
            revertLane: N.revertLane,
            gesture: N.gesture,
            action: N.action,
            hasEagerState: N.hasEagerState,
            eagerState: N.eagerState,
            next: null,
          }),
            h === null ? ((f = h = z), (s = i)) : (h = h.next = z),
            (te.lanes |= O),
            (Nl |= O));
        N = N.next;
      } while (N !== null && N !== t);
      if (
        (h === null ? (s = i) : (h.next = f),
          !ft(i, e.memoizedState) && ((qe = !0), A && ((l = ja), l !== null)))
      )
        throw l;
      ((e.memoizedState = i),
        (e.baseState = s),
        (e.baseQueue = h),
        (a.lastRenderedState = i));
    }
    return (n === null && (a.lanes = 0), [e.memoizedState, a.dispatch]);
  }
  function Tu(e) {
    var t = De(),
      l = t.queue;
    if (l === null) throw Error(o(311));
    l.lastRenderedReducer = e;
    var a = l.dispatch,
      n = l.pending,
      i = t.memoizedState;
    if (n !== null) {
      l.pending = null;
      var s = (n = n.next);
      do ((i = e(i, s.action)), (s = s.next));
      while (s !== n);
      (ft(i, t.memoizedState) || (qe = !0),
        (t.memoizedState = i),
        t.baseQueue === null && (t.baseState = i),
        (l.lastRenderedState = i));
    }
    return [i, a];
  }
  function Ts(e, t, l) {
    var a = te,
      n = De(),
      i = re;
    if (i) {
      if (l === void 0) throw Error(o(407));
      l = l();
    } else l = t();
    var s = !ft((ve || n).memoizedState, l);
    if (
      (s && ((n.memoizedState = l), (qe = !0)),
        (n = n.queue),
        Cu(Cs.bind(null, a, n, e), [e]),
        n.getSnapshot !== t || s || (Ue !== null && Ue.memoizedState.tag & 1))
    ) {
      if (
        ((a.flags |= 2048),
          Ma(9, { destroy: void 0 }, _s.bind(null, a, n, l, t), null),
          Ne === null)
      )
        throw Error(o(349));
      i || (Jt & 127) !== 0 || As(a, t, l);
    }
    return l;
  }
  function As(e, t, l) {
    ((e.flags |= 16384),
      (e = { getSnapshot: t, value: l }),
      (t = te.updateQueue),
      t === null
        ? ((t = w1()), (te.updateQueue = t), (t.stores = [e]))
        : ((l = t.stores), l === null ? (t.stores = [e]) : l.push(e)));
  }
  function _s(e, t, l, a) {
    ((t.value = l), (t.getSnapshot = a), Rs(t) && Os(e));
  }
  function Cs(e, t, l) {
    return l(function () {
      Rs(t) && Os(e);
    });
  }
  function Rs(e) {
    var t = e.getSnapshot;
    e = e.value;
    try {
      var l = t();
      return !ft(e, l);
    } catch {
      return !0;
    }
  }
  function Os(e) {
    var t = kl(e, 2);
    t !== null && ut(t, e, 2);
  }
  function Au(e) {
    var t = Ie();
    if (typeof e == "function") {
      var l = e;
      if (((e = l()), Fl)) {
        rl(!0);
        try {
          l();
        } finally {
          rl(!1);
        }
      }
    }
    return (
      (t.memoizedState = t.baseState = e),
      (t.queue = {
        pending: null,
        lanes: 0,
        dispatch: null,
        lastRenderedReducer: $t,
        lastRenderedState: e,
      }),
      t
    );
  }
  function Ds(e, t, l, a) {
    return ((e.baseState = l), Mu(e, ve, typeof a == "function" ? a : $t));
  }
  function A4(e, t, l, a, n) {
    if (_1(e)) throw Error(o(485));
    if (((e = t.action), e !== null)) {
      var i = {
        payload: n,
        action: e,
        next: null,
        isTransition: !0,
        status: "pending",
        value: null,
        reason: null,
        listeners: [],
        then: function (s) {
          i.listeners.push(s);
        },
      };
      (_.T !== null ? l(!0) : (i.isTransition = !1),
        a(i),
        (l = t.pending),
        l === null
          ? ((i.next = t.pending = i), Hs(t, i))
          : ((i.next = l.next), (t.pending = l.next = i)));
    }
  }
  function Hs(e, t) {
    var l = t.action,
      a = t.payload,
      n = e.state;
    if (t.isTransition) {
      var i = _.T,
        s = {};
      _.T = s;
      try {
        var f = l(n, a),
          h = _.S;
        (h !== null && h(s, f), Us(e, t, f));
      } catch (N) {
        _u(e, t, N);
      } finally {
        (i !== null && s.types !== null && (i.types = s.types), (_.T = i));
      }
    } else
      try {
        ((i = l(n, a)), Us(e, t, i));
      } catch (N) {
        _u(e, t, N);
      }
  }
  function Us(e, t, l) {
    l !== null && typeof l == "object" && typeof l.then == "function"
      ? l.then(
        function (a) {
          qs(e, t, a);
        },
        function (a) {
          return _u(e, t, a);
        },
      )
      : qs(e, t, l);
  }
  function qs(e, t, l) {
    ((t.status = "fulfilled"),
      (t.value = l),
      Bs(t),
      (e.state = l),
      (t = e.pending),
      t !== null &&
      ((l = t.next),
        l === t ? (e.pending = null) : ((l = l.next), (t.next = l), Hs(e, l))));
  }
  function _u(e, t, l) {
    var a = e.pending;
    if (((e.pending = null), a !== null)) {
      a = a.next;
      do ((t.status = "rejected"), (t.reason = l), Bs(t), (t = t.next));
      while (t !== a);
    }
    e.action = null;
  }
  function Bs(e) {
    e = e.listeners;
    for (var t = 0; t < e.length; t++) (0, e[t])();
  }
  function Ls(e, t) {
    return t;
  }
  function Vs(e, t) {
    if (re) {
      var l = Ne.formState;
      if (l !== null) {
        e: {
          var a = te;
          if (re) {
            if (ze) {
              t: {
                for (var n = ze, i = wt; n.nodeType !== 8;) {
                  if (!i) {
                    n = null;
                    break t;
                  }
                  if (((n = Mt(n.nextSibling)), n === null)) {
                    n = null;
                    break t;
                  }
                }
                ((i = n.data), (n = i === "F!" || i === "F" ? n : null));
              }
              if (n) {
                ((ze = Mt(n.nextSibling)), (a = n.data === "F!"));
                break e;
              }
            }
            hl(a);
          }
          a = !1;
        }
        a && (t = l[0]);
      }
    }
    return (
      (l = Ie()),
      (l.memoizedState = l.baseState = t),
      (a = {
        pending: null,
        lanes: 0,
        dispatch: null,
        lastRenderedReducer: Ls,
        lastRenderedState: t,
      }),
      (l.queue = a),
      (l = i2.bind(null, te, a)),
      (a.dispatch = l),
      (a = Au(!1)),
      (i = Uu.bind(null, te, !1, a.queue)),
      (a = Ie()),
      (n = { state: t, dispatch: null, action: e, pending: null }),
      (a.queue = n),
      (l = A4.bind(null, te, n, i, l)),
      (n.dispatch = l),
      (a.memoizedState = e),
      [t, l, !1]
    );
  }
  function Ys(e) {
    var t = De();
    return ks(t, ve, e);
  }
  function ks(e, t, l) {
    if (
      ((t = Mu(e, t, Ls)[0]),
        (e = M1($t)[0]),
        typeof t == "object" && t !== null && typeof t.then == "function")
    )
      try {
        var a = hn(t);
      } catch (s) {
        throw s === Sa ? g1 : s;
      }
    else a = t;
    t = De();
    var n = t.queue,
      i = n.dispatch;
    return (
      l !== t.memoizedState &&
      ((te.flags |= 2048),
        Ma(9, { destroy: void 0 }, _4.bind(null, n, l), null)),
      [a, i, e]
    );
  }
  function _4(e, t) {
    e.action = t;
  }
  function Gs(e) {
    var t = De(),
      l = ve;
    if (l !== null) return ks(t, l, e);
    (De(), (t = t.memoizedState), (l = De()));
    var a = l.queue.dispatch;
    return ((l.memoizedState = e), [t, a, !1]);
  }
  function Ma(e, t, l, a) {
    return (
      (e = { tag: e, create: l, deps: a, inst: t, next: null }),
      (t = te.updateQueue),
      t === null && ((t = w1()), (te.updateQueue = t)),
      (l = t.lastEffect),
      l === null
        ? (t.lastEffect = e.next = e)
        : ((a = l.next), (l.next = e), (e.next = a), (t.lastEffect = e)),
      e
    );
  }
  function Xs() {
    return De().memoizedState;
  }
  function T1(e, t, l, a) {
    var n = Ie();
    ((te.flags |= e),
      (n.memoizedState = Ma(
        1 | t,
        { destroy: void 0 },
        l,
        a === void 0 ? null : a,
      )));
  }
  function A1(e, t, l, a) {
    var n = De();
    a = a === void 0 ? null : a;
    var i = n.memoizedState.inst;
    ve !== null && a !== null && ju(a, ve.memoizedState.deps)
      ? (n.memoizedState = Ma(t, i, l, a))
      : ((te.flags |= e), (n.memoizedState = Ma(1 | t, i, l, a)));
  }
  function Qs(e, t) {
    T1(8390656, 8, e, t);
  }
  function Cu(e, t) {
    A1(2048, 8, e, t);
  }
  function C4(e) {
    te.flags |= 4;
    var t = te.updateQueue;
    if (t === null) ((t = w1()), (te.updateQueue = t), (t.events = [e]));
    else {
      var l = t.events;
      l === null ? (t.events = [e]) : l.push(e);
    }
  }
  function Zs(e) {
    var t = De().memoizedState;
    return (
      C4({ ref: t, nextImpl: e }),
      function () {
        if ((de & 2) !== 0) throw Error(o(440));
        return t.impl.apply(void 0, arguments);
      }
    );
  }
  function Ks(e, t) {
    return A1(4, 2, e, t);
  }
  function Js(e, t) {
    return A1(4, 4, e, t);
  }
  function $s(e, t) {
    if (typeof t == "function") {
      e = e();
      var l = t(e);
      return function () {
        typeof l == "function" ? l() : t(null);
      };
    }
    if (t != null)
      return (
        (e = e()),
        (t.current = e),
        function () {
          t.current = null;
        }
      );
  }
  function Ws(e, t, l) {
    ((l = l != null ? l.concat([e]) : null), A1(4, 4, $s.bind(null, t, e), l));
  }
  function Ru() { }
  function Fs(e, t) {
    var l = De();
    t = t === void 0 ? null : t;
    var a = l.memoizedState;
    return t !== null && ju(t, a[1]) ? a[0] : ((l.memoizedState = [e, t]), e);
  }
  function Is(e, t) {
    var l = De();
    t = t === void 0 ? null : t;
    var a = l.memoizedState;
    if (t !== null && ju(t, a[1])) return a[0];
    if (((a = e()), Fl)) {
      rl(!0);
      try {
        e();
      } finally {
        rl(!1);
      }
    }
    return ((l.memoizedState = [a, t]), a);
  }
  function Ou(e, t, l) {
    return l === void 0 || ((Jt & 1073741824) !== 0 && (ce & 261930) === 0)
      ? (e.memoizedState = t)
      : ((e.memoizedState = l), (e = P2()), (te.lanes |= e), (Nl |= e), l);
  }
  function Ps(e, t, l, a) {
    return ft(l, t)
      ? l
      : za.current !== null
        ? ((e = Ou(e, l, a)), ft(e, t) || (qe = !0), e)
        : (Jt & 42) === 0 || ((Jt & 1073741824) !== 0 && (ce & 261930) === 0)
          ? ((qe = !0), (e.memoizedState = l))
          : ((e = P2()), (te.lanes |= e), (Nl |= e), t);
  }
  function e2(e, t, l, a, n) {
    var i = q.p;
    q.p = i !== 0 && 8 > i ? i : 8;
    var s = _.T,
      f = {};
    ((_.T = f), Uu(e, !1, t, l));
    try {
      var h = n(),
        N = _.S;
      if (
        (N !== null && N(f, h),
          h !== null && typeof h == "object" && typeof h.then == "function")
      ) {
        var A = E4(h, a);
        pn(e, t, A, gt(e));
      } else pn(e, t, a, gt(e));
    } catch (O) {
      pn(e, t, { then: function () { }, status: "rejected", reason: O }, gt());
    } finally {
      ((q.p = i),
        s !== null && f.types !== null && (s.types = f.types),
        (_.T = s));
    }
  }
  function R4() { }
  function Du(e, t, l, a) {
    if (e.tag !== 5) throw Error(o(476));
    var n = t2(e).queue;
    e2(
      e,
      n,
      t,
      F,
      l === null
        ? R4
        : function () {
          return (l2(e), l(a));
        },
    );
  }
  function t2(e) {
    var t = e.memoizedState;
    if (t !== null) return t;
    t = {
      memoizedState: F,
      baseState: F,
      baseQueue: null,
      queue: {
        pending: null,
        lanes: 0,
        dispatch: null,
        lastRenderedReducer: $t,
        lastRenderedState: F,
      },
      next: null,
    };
    var l = {};
    return (
      (t.next = {
        memoizedState: l,
        baseState: l,
        baseQueue: null,
        queue: {
          pending: null,
          lanes: 0,
          dispatch: null,
          lastRenderedReducer: $t,
          lastRenderedState: l,
        },
        next: null,
      }),
      (e.memoizedState = t),
      (e = e.alternate),
      e !== null && (e.memoizedState = t),
      t
    );
  }
  function l2(e) {
    var t = t2(e);
    (t.next === null && (t = e.alternate.memoizedState),
      pn(e, t.next.queue, {}, gt()));
  }
  function Hu() {
    return Qe(Rn);
  }
  function a2() {
    return De().memoizedState;
  }
  function n2() {
    return De().memoizedState;
  }
  function O4(e) {
    for (var t = e.return; t !== null;) {
      switch (t.tag) {
        case 24:
        case 3:
          var l = gt();
          e = gl(l);
          var a = yl(t, e, l);
          (a !== null && (ut(a, t, l), on(a, t, l)),
            (t = { cache: ou() }),
            (e.payload = t));
          return;
      }
      t = t.return;
    }
  }
  function D4(e, t, l) {
    var a = gt();
    ((l = {
      lane: a,
      revertLane: 0,
      gesture: null,
      action: l,
      hasEagerState: !1,
      eagerState: null,
      next: null,
    }),
      _1(e)
        ? u2(t, l)
        : ((l = Pi(e, t, l, a)), l !== null && (ut(l, e, a), c2(l, t, a))));
  }
  function i2(e, t, l) {
    var a = gt();
    pn(e, t, l, a);
  }
  function pn(e, t, l, a) {
    var n = {
      lane: a,
      revertLane: 0,
      gesture: null,
      action: l,
      hasEagerState: !1,
      eagerState: null,
      next: null,
    };
    if (_1(e)) u2(t, n);
    else {
      var i = e.alternate;
      if (
        e.lanes === 0 &&
        (i === null || i.lanes === 0) &&
        ((i = t.lastRenderedReducer), i !== null)
      )
        try {
          var s = t.lastRenderedState,
            f = i(s, l);
          if (((n.hasEagerState = !0), (n.eagerState = f), ft(f, s)))
            return (o1(e, t, n, 0), Ne === null && r1(), !1);
        } catch { }
      if (((l = Pi(e, t, n, a)), l !== null))
        return (ut(l, e, a), c2(l, t, a), !0);
    }
    return !1;
  }
  function Uu(e, t, l, a) {
    if (
      ((a = {
        lane: 2,
        revertLane: hc(),
        gesture: null,
        action: a,
        hasEagerState: !1,
        eagerState: null,
        next: null,
      }),
        _1(e))
    ) {
      if (t) throw Error(o(479));
    } else ((t = Pi(e, l, a, 2)), t !== null && ut(t, e, 2));
  }
  function _1(e) {
    var t = e.alternate;
    return e === te || (t !== null && t === te);
  }
  function u2(e, t) {
    wa = N1 = !0;
    var l = e.pending;
    (l === null ? (t.next = t) : ((t.next = l.next), (l.next = t)),
      (e.pending = t));
  }
  function c2(e, t, l) {
    if ((l & 4194048) !== 0) {
      var a = t.lanes;
      ((a &= e.pendingLanes), (l |= a), (t.lanes = l), d0(e, l));
    }
  }
  var xn = {
    readContext: Qe,
    use: E1,
    useCallback: Ae,
    useContext: Ae,
    useEffect: Ae,
    useImperativeHandle: Ae,
    useLayoutEffect: Ae,
    useInsertionEffect: Ae,
    useMemo: Ae,
    useReducer: Ae,
    useRef: Ae,
    useState: Ae,
    useDebugValue: Ae,
    useDeferredValue: Ae,
    useTransition: Ae,
    useSyncExternalStore: Ae,
    useId: Ae,
    useHostTransitionStatus: Ae,
    useFormState: Ae,
    useActionState: Ae,
    useOptimistic: Ae,
    useMemoCache: Ae,
    useCacheRefresh: Ae,
  };
  xn.useEffectEvent = Ae;
  var s2 = {
    readContext: Qe,
    use: E1,
    useCallback: function (e, t) {
      return ((Ie().memoizedState = [e, t === void 0 ? null : t]), e);
    },
    useContext: Qe,
    useEffect: Qs,
    useImperativeHandle: function (e, t, l) {
      ((l = l != null ? l.concat([e]) : null),
        T1(4194308, 4, $s.bind(null, t, e), l));
    },
    useLayoutEffect: function (e, t) {
      return T1(4194308, 4, e, t);
    },
    useInsertionEffect: function (e, t) {
      T1(4, 2, e, t);
    },
    useMemo: function (e, t) {
      var l = Ie();
      t = t === void 0 ? null : t;
      var a = e();
      if (Fl) {
        rl(!0);
        try {
          e();
        } finally {
          rl(!1);
        }
      }
      return ((l.memoizedState = [a, t]), a);
    },
    useReducer: function (e, t, l) {
      var a = Ie();
      if (l !== void 0) {
        var n = l(t);
        if (Fl) {
          rl(!0);
          try {
            l(t);
          } finally {
            rl(!1);
          }
        }
      } else n = t;
      return (
        (a.memoizedState = a.baseState = n),
        (e = {
          pending: null,
          lanes: 0,
          dispatch: null,
          lastRenderedReducer: e,
          lastRenderedState: n,
        }),
        (a.queue = e),
        (e = e.dispatch = D4.bind(null, te, e)),
        [a.memoizedState, e]
      );
    },
    useRef: function (e) {
      var t = Ie();
      return ((e = { current: e }), (t.memoizedState = e));
    },
    useState: function (e) {
      e = Au(e);
      var t = e.queue,
        l = i2.bind(null, te, t);
      return ((t.dispatch = l), [e.memoizedState, l]);
    },
    useDebugValue: Ru,
    useDeferredValue: function (e, t) {
      var l = Ie();
      return Ou(l, e, t);
    },
    useTransition: function () {
      var e = Au(!1);
      return (
        (e = e2.bind(null, te, e.queue, !0, !1)),
        (Ie().memoizedState = e),
        [!1, e]
      );
    },
    useSyncExternalStore: function (e, t, l) {
      var a = te,
        n = Ie();
      if (re) {
        if (l === void 0) throw Error(o(407));
        l = l();
      } else {
        if (((l = t()), Ne === null)) throw Error(o(349));
        (ce & 127) !== 0 || As(a, t, l);
      }
      n.memoizedState = l;
      var i = { value: l, getSnapshot: t };
      return (
        (n.queue = i),
        Qs(Cs.bind(null, a, i, e), [e]),
        (a.flags |= 2048),
        Ma(9, { destroy: void 0 }, _s.bind(null, a, i, l, t), null),
        l
      );
    },
    useId: function () {
      var e = Ie(),
        t = Ne.identifierPrefix;
      if (re) {
        var l = Ut,
          a = Ht;
        ((l = (a & ~(1 << (32 - ot(a) - 1))).toString(32) + l),
          (t = "_" + t + "R_" + l),
          (l = z1++),
          0 < l && (t += "H" + l.toString(32)),
          (t += "_"));
      } else ((l = M4++), (t = "_" + t + "r_" + l.toString(32) + "_"));
      return (e.memoizedState = t);
    },
    useHostTransitionStatus: Hu,
    useFormState: Vs,
    useActionState: Vs,
    useOptimistic: function (e) {
      var t = Ie();
      t.memoizedState = t.baseState = e;
      var l = {
        pending: null,
        lanes: 0,
        dispatch: null,
        lastRenderedReducer: null,
        lastRenderedState: null,
      };
      return (
        (t.queue = l),
        (t = Uu.bind(null, te, !0, l)),
        (l.dispatch = t),
        [e, t]
      );
    },
    useMemoCache: Eu,
    useCacheRefresh: function () {
      return (Ie().memoizedState = O4.bind(null, te));
    },
    useEffectEvent: function (e) {
      var t = Ie(),
        l = { impl: e };
      return (
        (t.memoizedState = l),
        function () {
          if ((de & 2) !== 0) throw Error(o(440));
          return l.impl.apply(void 0, arguments);
        }
      );
    },
  },
    qu = {
      readContext: Qe,
      use: E1,
      useCallback: Fs,
      useContext: Qe,
      useEffect: Cu,
      useImperativeHandle: Ws,
      useInsertionEffect: Ks,
      useLayoutEffect: Js,
      useMemo: Is,
      useReducer: M1,
      useRef: Xs,
      useState: function () {
        return M1($t);
      },
      useDebugValue: Ru,
      useDeferredValue: function (e, t) {
        var l = De();
        return Ps(l, ve.memoizedState, e, t);
      },
      useTransition: function () {
        var e = M1($t)[0],
          t = De().memoizedState;
        return [typeof e == "boolean" ? e : hn(e), t];
      },
      useSyncExternalStore: Ts,
      useId: a2,
      useHostTransitionStatus: Hu,
      useFormState: Ys,
      useActionState: Ys,
      useOptimistic: function (e, t) {
        var l = De();
        return Ds(l, ve, e, t);
      },
      useMemoCache: Eu,
      useCacheRefresh: n2,
    };
  qu.useEffectEvent = Zs;
  var r2 = {
    readContext: Qe,
    use: E1,
    useCallback: Fs,
    useContext: Qe,
    useEffect: Cu,
    useImperativeHandle: Ws,
    useInsertionEffect: Ks,
    useLayoutEffect: Js,
    useMemo: Is,
    useReducer: Tu,
    useRef: Xs,
    useState: function () {
      return Tu($t);
    },
    useDebugValue: Ru,
    useDeferredValue: function (e, t) {
      var l = De();
      return ve === null ? Ou(l, e, t) : Ps(l, ve.memoizedState, e, t);
    },
    useTransition: function () {
      var e = Tu($t)[0],
        t = De().memoizedState;
      return [typeof e == "boolean" ? e : hn(e), t];
    },
    useSyncExternalStore: Ts,
    useId: a2,
    useHostTransitionStatus: Hu,
    useFormState: Gs,
    useActionState: Gs,
    useOptimistic: function (e, t) {
      var l = De();
      return ve !== null
        ? Ds(l, ve, e, t)
        : ((l.baseState = e), [e, l.queue.dispatch]);
    },
    useMemoCache: Eu,
    useCacheRefresh: n2,
  };
  r2.useEffectEvent = Zs;
  function Bu(e, t, l, a) {
    ((t = e.memoizedState),
      (l = l(a, t)),
      (l = l == null ? t : w({}, t, l)),
      (e.memoizedState = l),
      e.lanes === 0 && (e.updateQueue.baseState = l));
  }
  var Lu = {
    enqueueSetState: function (e, t, l) {
      e = e._reactInternals;
      var a = gt(),
        n = gl(a);
      ((n.payload = t),
        l != null && (n.callback = l),
        (t = yl(e, n, a)),
        t !== null && (ut(t, e, a), on(t, e, a)));
    },
    enqueueReplaceState: function (e, t, l) {
      e = e._reactInternals;
      var a = gt(),
        n = gl(a);
      ((n.tag = 1),
        (n.payload = t),
        l != null && (n.callback = l),
        (t = yl(e, n, a)),
        t !== null && (ut(t, e, a), on(t, e, a)));
    },
    enqueueForceUpdate: function (e, t) {
      e = e._reactInternals;
      var l = gt(),
        a = gl(l);
      ((a.tag = 2),
        t != null && (a.callback = t),
        (t = yl(e, a, l)),
        t !== null && (ut(t, e, l), on(t, e, l)));
    },
  };
  function o2(e, t, l, a, n, i, s) {
    return (
      (e = e.stateNode),
      typeof e.shouldComponentUpdate == "function"
        ? e.shouldComponentUpdate(a, i, s)
        : t.prototype && t.prototype.isPureReactComponent
          ? !tn(l, a) || !tn(n, i)
          : !0
    );
  }
  function f2(e, t, l, a) {
    ((e = t.state),
      typeof t.componentWillReceiveProps == "function" &&
      t.componentWillReceiveProps(l, a),
      typeof t.UNSAFE_componentWillReceiveProps == "function" &&
      t.UNSAFE_componentWillReceiveProps(l, a),
      t.state !== e && Lu.enqueueReplaceState(t, t.state, null));
  }
  function Il(e, t) {
    var l = t;
    if ("ref" in t) {
      l = {};
      for (var a in t) a !== "ref" && (l[a] = t[a]);
    }
    if ((e = e.defaultProps)) {
      l === t && (l = w({}, l));
      for (var n in e) l[n] === void 0 && (l[n] = e[n]);
    }
    return l;
  }
  function d2(e) {
    s1(e);
  }
  function m2(e) {
    console.error(e);
  }
  function h2(e) {
    s1(e);
  }
  function C1(e, t) {
    try {
      var l = e.onUncaughtError;
      l(t.value, { componentStack: t.stack });
    } catch (a) {
      setTimeout(function () {
        throw a;
      });
    }
  }
  function p2(e, t, l) {
    try {
      var a = e.onCaughtError;
      a(l.value, {
        componentStack: l.stack,
        errorBoundary: t.tag === 1 ? t.stateNode : null,
      });
    } catch (n) {
      setTimeout(function () {
        throw n;
      });
    }
  }
  function Vu(e, t, l) {
    return (
      (l = gl(l)),
      (l.tag = 3),
      (l.payload = { element: null }),
      (l.callback = function () {
        C1(e, t);
      }),
      l
    );
  }
  function x2(e) {
    return ((e = gl(e)), (e.tag = 3), e);
  }
  function g2(e, t, l, a) {
    var n = l.type.getDerivedStateFromError;
    if (typeof n == "function") {
      var i = a.value;
      ((e.payload = function () {
        return n(i);
      }),
        (e.callback = function () {
          p2(t, l, a);
        }));
    }
    var s = l.stateNode;
    s !== null &&
      typeof s.componentDidCatch == "function" &&
      (e.callback = function () {
        (p2(t, l, a),
          typeof n != "function" &&
          (zl === null ? (zl = new Set([this])) : zl.add(this)));
        var f = a.stack;
        this.componentDidCatch(a.value, {
          componentStack: f !== null ? f : "",
        });
      });
  }
  function H4(e, t, l, a, n) {
    if (
      ((l.flags |= 32768),
        a !== null && typeof a == "object" && typeof a.then == "function")
    ) {
      if (
        ((t = l.alternate),
          t !== null && va(t, l, n, !0),
          (l = mt.current),
          l !== null)
      ) {
        switch (l.tag) {
          case 31:
          case 13:
            return (
              Et === null ? G1() : l.alternate === null && _e === 0 && (_e = 3),
              (l.flags &= -257),
              (l.flags |= 65536),
              (l.lanes = n),
              a === y1
                ? (l.flags |= 16384)
                : ((t = l.updateQueue),
                  t === null ? (l.updateQueue = new Set([a])) : t.add(a),
                  fc(e, a, n)),
              !1
            );
          case 22:
            return (
              (l.flags |= 65536),
              a === y1
                ? (l.flags |= 16384)
                : ((t = l.updateQueue),
                  t === null
                    ? ((t = {
                      transitions: null,
                      markerInstances: null,
                      retryQueue: new Set([a]),
                    }),
                      (l.updateQueue = t))
                    : ((l = t.retryQueue),
                      l === null ? (t.retryQueue = new Set([a])) : l.add(a)),
                  fc(e, a, n)),
              !1
            );
        }
        throw Error(o(435, l.tag));
      }
      return (fc(e, a, n), G1(), !1);
    }
    if (re)
      return (
        (t = mt.current),
        t !== null
          ? ((t.flags & 65536) === 0 && (t.flags |= 256),
            (t.flags |= 65536),
            (t.lanes = n),
            a !== iu && ((e = Error(o(422), { cause: a })), nn(St(e, l))))
          : (a !== iu && ((t = Error(o(423), { cause: a })), nn(St(t, l))),
            (e = e.current.alternate),
            (e.flags |= 65536),
            (n &= -n),
            (e.lanes |= n),
            (a = St(a, l)),
            (n = Vu(e.stateNode, a, n)),
            xu(e, n),
            _e !== 4 && (_e = 2)),
        !1
      );
    var i = Error(o(520), { cause: a });
    if (
      ((i = St(i, l)),
        zn === null ? (zn = [i]) : zn.push(i),
        _e !== 4 && (_e = 2),
        t === null)
    )
      return !0;
    ((a = St(a, l)), (l = t));
    do {
      switch (l.tag) {
        case 3:
          return (
            (l.flags |= 65536),
            (e = n & -n),
            (l.lanes |= e),
            (e = Vu(l.stateNode, a, e)),
            xu(l, e),
            !1
          );
        case 1:
          if (
            ((t = l.type),
              (i = l.stateNode),
              (l.flags & 128) === 0 &&
              (typeof t.getDerivedStateFromError == "function" ||
                (i !== null &&
                  typeof i.componentDidCatch == "function" &&
                  (zl === null || !zl.has(i)))))
          )
            return (
              (l.flags |= 65536),
              (n &= -n),
              (l.lanes |= n),
              (n = x2(n)),
              g2(n, e, l, a),
              xu(l, n),
              !1
            );
      }
      l = l.return;
    } while (l !== null);
    return !1;
  }
  var Yu = Error(o(461)),
    qe = !1;
  function Ze(e, t, l, a) {
    t.child = e === null ? js(t, null, l, a) : Wl(t, e.child, l, a);
  }
  function y2(e, t, l, a, n) {
    l = l.render;
    var i = t.ref;
    if ("ref" in a) {
      var s = {};
      for (var f in a) f !== "ref" && (s[f] = a[f]);
    } else s = a;
    return (
      Zl(t),
      (a = Su(e, t, l, s, i, n)),
      (f = Nu()),
      e !== null && !qe
        ? (zu(e, t, n), Wt(e, t, n))
        : (re && f && au(t), (t.flags |= 1), Ze(e, t, a, n), t.child)
    );
  }
  function v2(e, t, l, a, n) {
    if (e === null) {
      var i = l.type;
      return typeof i == "function" &&
        !eu(i) &&
        i.defaultProps === void 0 &&
        l.compare === null
        ? ((t.tag = 15), (t.type = i), b2(e, t, i, a, n))
        : ((e = d1(l.type, null, a, t, t.mode, n)),
          (e.ref = t.ref),
          (e.return = t),
          (t.child = e));
    }
    if (((i = e.child), !$u(e, n))) {
      var s = i.memoizedProps;
      if (
        ((l = l.compare), (l = l !== null ? l : tn), l(s, a) && e.ref === t.ref)
      )
        return Wt(e, t, n);
    }
    return (
      (t.flags |= 1),
      (e = Xt(i, a)),
      (e.ref = t.ref),
      (e.return = t),
      (t.child = e)
    );
  }
  function b2(e, t, l, a, n) {
    if (e !== null) {
      var i = e.memoizedProps;
      if (tn(i, a) && e.ref === t.ref)
        if (((qe = !1), (t.pendingProps = a = i), $u(e, n)))
          (e.flags & 131072) !== 0 && (qe = !0);
        else return ((t.lanes = e.lanes), Wt(e, t, n));
    }
    return ku(e, t, l, a, n);
  }
  function j2(e, t, l, a) {
    var n = a.children,
      i = e !== null ? e.memoizedState : null;
    if (
      (e === null &&
        t.stateNode === null &&
        (t.stateNode = {
          _visibility: 1,
          _pendingMarkers: null,
          _retryCache: null,
          _transitions: null,
        }),
        a.mode === "hidden")
    ) {
      if ((t.flags & 128) !== 0) {
        if (((i = i !== null ? i.baseLanes | l : l), e !== null)) {
          for (a = t.child = e.child, n = 0; a !== null;)
            ((n = n | a.lanes | a.childLanes), (a = a.sibling));
          a = n & ~i;
        } else ((a = 0), (t.child = null));
        return S2(e, t, i, l, a);
      }
      if ((l & 536870912) !== 0)
        ((t.memoizedState = { baseLanes: 0, cachePool: null }),
          e !== null && x1(t, i !== null ? i.cachePool : null),
          i !== null ? zs(t, i) : yu(),
          ws(t));
      else
        return (
          (a = t.lanes = 536870912),
          S2(e, t, i !== null ? i.baseLanes | l : l, l, a)
        );
    } else
      i !== null
        ? (x1(t, i.cachePool), zs(t, i), bl(), (t.memoizedState = null))
        : (e !== null && x1(t, null), yu(), bl());
    return (Ze(e, t, n, l), t.child);
  }
  function gn(e, t) {
    return (
      (e !== null && e.tag === 22) ||
      t.stateNode !== null ||
      (t.stateNode = {
        _visibility: 1,
        _pendingMarkers: null,
        _retryCache: null,
        _transitions: null,
      }),
      t.sibling
    );
  }
  function S2(e, t, l, a, n) {
    var i = du();
    return (
      (i = i === null ? null : { parent: He._currentValue, pool: i }),
      (t.memoizedState = { baseLanes: l, cachePool: i }),
      e !== null && x1(t, null),
      yu(),
      ws(t),
      e !== null && va(e, t, a, !0),
      (t.childLanes = n),
      null
    );
  }
  function R1(e, t) {
    return (
      (t = D1({ mode: t.mode, children: t.children }, e.mode)),
      (t.ref = e.ref),
      (e.child = t),
      (t.return = e),
      t
    );
  }
  function N2(e, t, l) {
    return (
      Wl(t, e.child, null, l),
      (e = R1(t, t.pendingProps)),
      (e.flags |= 2),
      ht(t),
      (t.memoizedState = null),
      e
    );
  }
  function U4(e, t, l) {
    var a = t.pendingProps,
      n = (t.flags & 128) !== 0;
    if (((t.flags &= -129), e === null)) {
      if (re) {
        if (a.mode === "hidden")
          return ((e = R1(t, a)), (t.lanes = 536870912), gn(null, e));
        if (
          (bu(t),
            (e = ze)
              ? ((e = Hr(e, wt)),
                (e = e !== null && e.data === "&" ? e : null),
                e !== null &&
                ((t.memoizedState = {
                  dehydrated: e,
                  treeContext: dl !== null ? { id: Ht, overflow: Ut } : null,
                  retryLane: 536870912,
                  hydrationErrors: null,
                }),
                  (l = us(e)),
                  (l.return = t),
                  (t.child = l),
                  (Xe = t),
                  (ze = null)))
              : (e = null),
            e === null)
        )
          throw hl(t);
        return ((t.lanes = 536870912), null);
      }
      return R1(t, a);
    }
    var i = e.memoizedState;
    if (i !== null) {
      var s = i.dehydrated;
      if ((bu(t), n))
        if (t.flags & 256) ((t.flags &= -257), (t = N2(e, t, l)));
        else if (t.memoizedState !== null)
          ((t.child = e.child), (t.flags |= 128), (t = null));
        else throw Error(o(558));
      else if (
        (qe || va(e, t, l, !1), (n = (l & e.childLanes) !== 0), qe || n)
      ) {
        if (
          ((a = Ne),
            a !== null && ((s = m0(a, l)), s !== 0 && s !== i.retryLane))
        )
          throw ((i.retryLane = s), kl(e, s), ut(a, e, s), Yu);
        (G1(), (t = N2(e, t, l)));
      } else
        ((e = i.treeContext),
          (ze = Mt(s.nextSibling)),
          (Xe = t),
          (re = !0),
          (ml = null),
          (wt = !1),
          e !== null && rs(t, e),
          (t = R1(t, a)),
          (t.flags |= 4096));
      return t;
    }
    return (
      (e = Xt(e.child, { mode: a.mode, children: a.children })),
      (e.ref = t.ref),
      (t.child = e),
      (e.return = t),
      e
    );
  }
  function O1(e, t) {
    var l = t.ref;
    if (l === null) e !== null && e.ref !== null && (t.flags |= 4194816);
    else {
      if (typeof l != "function" && typeof l != "object") throw Error(o(284));
      (e === null || e.ref !== l) && (t.flags |= 4194816);
    }
  }
  function ku(e, t, l, a, n) {
    return (
      Zl(t),
      (l = Su(e, t, l, a, void 0, n)),
      (a = Nu()),
      e !== null && !qe
        ? (zu(e, t, n), Wt(e, t, n))
        : (re && a && au(t), (t.flags |= 1), Ze(e, t, l, n), t.child)
    );
  }
  function z2(e, t, l, a, n, i) {
    return (
      Zl(t),
      (t.updateQueue = null),
      (l = Ms(t, a, l, n)),
      Es(e),
      (a = Nu()),
      e !== null && !qe
        ? (zu(e, t, i), Wt(e, t, i))
        : (re && a && au(t), (t.flags |= 1), Ze(e, t, l, i), t.child)
    );
  }
  function w2(e, t, l, a, n) {
    if ((Zl(t), t.stateNode === null)) {
      var i = pa,
        s = l.contextType;
      (typeof s == "object" && s !== null && (i = Qe(s)),
        (i = new l(a, i)),
        (t.memoizedState =
          i.state !== null && i.state !== void 0 ? i.state : null),
        (i.updater = Lu),
        (t.stateNode = i),
        (i._reactInternals = t),
        (i = t.stateNode),
        (i.props = a),
        (i.state = t.memoizedState),
        (i.refs = {}),
        hu(t),
        (s = l.contextType),
        (i.context = typeof s == "object" && s !== null ? Qe(s) : pa),
        (i.state = t.memoizedState),
        (s = l.getDerivedStateFromProps),
        typeof s == "function" && (Bu(t, l, s, a), (i.state = t.memoizedState)),
        typeof l.getDerivedStateFromProps == "function" ||
        typeof i.getSnapshotBeforeUpdate == "function" ||
        (typeof i.UNSAFE_componentWillMount != "function" &&
          typeof i.componentWillMount != "function") ||
        ((s = i.state),
          typeof i.componentWillMount == "function" && i.componentWillMount(),
          typeof i.UNSAFE_componentWillMount == "function" &&
          i.UNSAFE_componentWillMount(),
          s !== i.state && Lu.enqueueReplaceState(i, i.state, null),
          dn(t, a, i, n),
          fn(),
          (i.state = t.memoizedState)),
        typeof i.componentDidMount == "function" && (t.flags |= 4194308),
        (a = !0));
    } else if (e === null) {
      i = t.stateNode;
      var f = t.memoizedProps,
        h = Il(l, f);
      i.props = h;
      var N = i.context,
        A = l.contextType;
      ((s = pa), typeof A == "object" && A !== null && (s = Qe(A)));
      var O = l.getDerivedStateFromProps;
      ((A =
        typeof O == "function" ||
        typeof i.getSnapshotBeforeUpdate == "function"),
        (f = t.pendingProps !== f),
        A ||
        (typeof i.UNSAFE_componentWillReceiveProps != "function" &&
          typeof i.componentWillReceiveProps != "function") ||
        ((f || N !== s) && f2(t, i, a, s)),
        (xl = !1));
      var z = t.memoizedState;
      ((i.state = z),
        dn(t, a, i, n),
        fn(),
        (N = t.memoizedState),
        f || z !== N || xl
          ? (typeof O == "function" && (Bu(t, l, O, a), (N = t.memoizedState)),
            (h = xl || o2(t, l, h, a, z, N, s))
              ? (A ||
                (typeof i.UNSAFE_componentWillMount != "function" &&
                  typeof i.componentWillMount != "function") ||
                (typeof i.componentWillMount == "function" &&
                  i.componentWillMount(),
                  typeof i.UNSAFE_componentWillMount == "function" &&
                  i.UNSAFE_componentWillMount()),
                typeof i.componentDidMount == "function" &&
                (t.flags |= 4194308))
              : (typeof i.componentDidMount == "function" &&
                (t.flags |= 4194308),
                (t.memoizedProps = a),
                (t.memoizedState = N)),
            (i.props = a),
            (i.state = N),
            (i.context = s),
            (a = h))
          : (typeof i.componentDidMount == "function" && (t.flags |= 4194308),
            (a = !1)));
    } else {
      ((i = t.stateNode),
        pu(e, t),
        (s = t.memoizedProps),
        (A = Il(l, s)),
        (i.props = A),
        (O = t.pendingProps),
        (z = i.context),
        (N = l.contextType),
        (h = pa),
        typeof N == "object" && N !== null && (h = Qe(N)),
        (f = l.getDerivedStateFromProps),
        (N =
          typeof f == "function" ||
          typeof i.getSnapshotBeforeUpdate == "function") ||
        (typeof i.UNSAFE_componentWillReceiveProps != "function" &&
          typeof i.componentWillReceiveProps != "function") ||
        ((s !== O || z !== h) && f2(t, i, a, h)),
        (xl = !1),
        (z = t.memoizedState),
        (i.state = z),
        dn(t, a, i, n),
        fn());
      var E = t.memoizedState;
      s !== O ||
        z !== E ||
        xl ||
        (e !== null && e.dependencies !== null && h1(e.dependencies))
        ? (typeof f == "function" && (Bu(t, l, f, a), (E = t.memoizedState)),
          (A =
            xl ||
            o2(t, l, A, a, z, E, h) ||
            (e !== null && e.dependencies !== null && h1(e.dependencies)))
            ? (N ||
              (typeof i.UNSAFE_componentWillUpdate != "function" &&
                typeof i.componentWillUpdate != "function") ||
              (typeof i.componentWillUpdate == "function" &&
                i.componentWillUpdate(a, E, h),
                typeof i.UNSAFE_componentWillUpdate == "function" &&
                i.UNSAFE_componentWillUpdate(a, E, h)),
              typeof i.componentDidUpdate == "function" && (t.flags |= 4),
              typeof i.getSnapshotBeforeUpdate == "function" &&
              (t.flags |= 1024))
            : (typeof i.componentDidUpdate != "function" ||
              (s === e.memoizedProps && z === e.memoizedState) ||
              (t.flags |= 4),
              typeof i.getSnapshotBeforeUpdate != "function" ||
              (s === e.memoizedProps && z === e.memoizedState) ||
              (t.flags |= 1024),
              (t.memoizedProps = a),
              (t.memoizedState = E)),
          (i.props = a),
          (i.state = E),
          (i.context = h),
          (a = A))
        : (typeof i.componentDidUpdate != "function" ||
          (s === e.memoizedProps && z === e.memoizedState) ||
          (t.flags |= 4),
          typeof i.getSnapshotBeforeUpdate != "function" ||
          (s === e.memoizedProps && z === e.memoizedState) ||
          (t.flags |= 1024),
          (a = !1));
    }
    return (
      (i = a),
      O1(e, t),
      (a = (t.flags & 128) !== 0),
      i || a
        ? ((i = t.stateNode),
          (l =
            a && typeof l.getDerivedStateFromError != "function"
              ? null
              : i.render()),
          (t.flags |= 1),
          e !== null && a
            ? ((t.child = Wl(t, e.child, null, n)),
              (t.child = Wl(t, null, l, n)))
            : Ze(e, t, l, n),
          (t.memoizedState = i.state),
          (e = t.child))
        : (e = Wt(e, t, n)),
      e
    );
  }
  function E2(e, t, l, a) {
    return (Xl(), (t.flags |= 256), Ze(e, t, l, a), t.child);
  }
  var Gu = {
    dehydrated: null,
    treeContext: null,
    retryLane: 0,
    hydrationErrors: null,
  };
  function Xu(e) {
    return { baseLanes: e, cachePool: ps() };
  }
  function Qu(e, t, l) {
    return ((e = e !== null ? e.childLanes & ~l : 0), t && (e |= xt), e);
  }
  function M2(e, t, l) {
    var a = t.pendingProps,
      n = !1,
      i = (t.flags & 128) !== 0,
      s;
    if (
      ((s = i) ||
        (s =
          e !== null && e.memoizedState === null ? !1 : (Oe.current & 2) !== 0),
        s && ((n = !0), (t.flags &= -129)),
        (s = (t.flags & 32) !== 0),
        (t.flags &= -33),
        e === null)
    ) {
      if (re) {
        if (
          (n ? vl(t) : bl(),
            (e = ze)
              ? ((e = Hr(e, wt)),
                (e = e !== null && e.data !== "&" ? e : null),
                e !== null &&
                ((t.memoizedState = {
                  dehydrated: e,
                  treeContext: dl !== null ? { id: Ht, overflow: Ut } : null,
                  retryLane: 536870912,
                  hydrationErrors: null,
                }),
                  (l = us(e)),
                  (l.return = t),
                  (t.child = l),
                  (Xe = t),
                  (ze = null)))
              : (e = null),
            e === null)
        )
          throw hl(t);
        return (Mc(e) ? (t.lanes = 32) : (t.lanes = 536870912), null);
      }
      var f = a.children;
      return (
        (a = a.fallback),
        n
          ? (bl(),
            (n = t.mode),
            (f = D1({ mode: "hidden", children: f }, n)),
            (a = Gl(a, n, l, null)),
            (f.return = t),
            (a.return = t),
            (f.sibling = a),
            (t.child = f),
            (a = t.child),
            (a.memoizedState = Xu(l)),
            (a.childLanes = Qu(e, s, l)),
            (t.memoizedState = Gu),
            gn(null, a))
          : (vl(t), Zu(t, f))
      );
    }
    var h = e.memoizedState;
    if (h !== null && ((f = h.dehydrated), f !== null)) {
      if (i)
        t.flags & 256
          ? (vl(t), (t.flags &= -257), (t = Ku(e, t, l)))
          : t.memoizedState !== null
            ? (bl(), (t.child = e.child), (t.flags |= 128), (t = null))
            : (bl(),
              (f = a.fallback),
              (n = t.mode),
              (a = D1({ mode: "visible", children: a.children }, n)),
              (f = Gl(f, n, l, null)),
              (f.flags |= 2),
              (a.return = t),
              (f.return = t),
              (a.sibling = f),
              (t.child = a),
              Wl(t, e.child, null, l),
              (a = t.child),
              (a.memoizedState = Xu(l)),
              (a.childLanes = Qu(e, s, l)),
              (t.memoizedState = Gu),
              (t = gn(null, a)));
      else if ((vl(t), Mc(f))) {
        if (((s = f.nextSibling && f.nextSibling.dataset), s)) var N = s.dgst;
        ((s = N),
          (a = Error(o(419))),
          (a.stack = ""),
          (a.digest = s),
          nn({ value: a, source: null, stack: null }),
          (t = Ku(e, t, l)));
      } else if (
        (qe || va(e, t, l, !1), (s = (l & e.childLanes) !== 0), qe || s)
      ) {
        if (
          ((s = Ne),
            s !== null && ((a = m0(s, l)), a !== 0 && a !== h.retryLane))
        )
          throw ((h.retryLane = a), kl(e, a), ut(s, e, a), Yu);
        (Ec(f) || G1(), (t = Ku(e, t, l)));
      } else
        Ec(f)
          ? ((t.flags |= 192), (t.child = e.child), (t = null))
          : ((e = h.treeContext),
            (ze = Mt(f.nextSibling)),
            (Xe = t),
            (re = !0),
            (ml = null),
            (wt = !1),
            e !== null && rs(t, e),
            (t = Zu(t, a.children)),
            (t.flags |= 4096));
      return t;
    }
    return n
      ? (bl(),
        (f = a.fallback),
        (n = t.mode),
        (h = e.child),
        (N = h.sibling),
        (a = Xt(h, { mode: "hidden", children: a.children })),
        (a.subtreeFlags = h.subtreeFlags & 65011712),
        N !== null ? (f = Xt(N, f)) : ((f = Gl(f, n, l, null)), (f.flags |= 2)),
        (f.return = t),
        (a.return = t),
        (a.sibling = f),
        (t.child = a),
        gn(null, a),
        (a = t.child),
        (f = e.child.memoizedState),
        f === null
          ? (f = Xu(l))
          : ((n = f.cachePool),
            n !== null
              ? ((h = He._currentValue),
                (n = n.parent !== h ? { parent: h, pool: h } : n))
              : (n = ps()),
            (f = { baseLanes: f.baseLanes | l, cachePool: n })),
        (a.memoizedState = f),
        (a.childLanes = Qu(e, s, l)),
        (t.memoizedState = Gu),
        gn(e.child, a))
      : (vl(t),
        (l = e.child),
        (e = l.sibling),
        (l = Xt(l, { mode: "visible", children: a.children })),
        (l.return = t),
        (l.sibling = null),
        e !== null &&
        ((s = t.deletions),
          s === null ? ((t.deletions = [e]), (t.flags |= 16)) : s.push(e)),
        (t.child = l),
        (t.memoizedState = null),
        l);
  }
  function Zu(e, t) {
    return (
      (t = D1({ mode: "visible", children: t }, e.mode)),
      (t.return = e),
      (e.child = t)
    );
  }
  function D1(e, t) {
    return ((e = dt(22, e, null, t)), (e.lanes = 0), e);
  }
  function Ku(e, t, l) {
    return (
      Wl(t, e.child, null, l),
      (e = Zu(t, t.pendingProps.children)),
      (e.flags |= 2),
      (t.memoizedState = null),
      e
    );
  }
  function T2(e, t, l) {
    e.lanes |= t;
    var a = e.alternate;
    (a !== null && (a.lanes |= t), su(e.return, t, l));
  }
  function Ju(e, t, l, a, n, i) {
    var s = e.memoizedState;
    s === null
      ? (e.memoizedState = {
        isBackwards: t,
        rendering: null,
        renderingStartTime: 0,
        last: a,
        tail: l,
        tailMode: n,
        treeForkCount: i,
      })
      : ((s.isBackwards = t),
        (s.rendering = null),
        (s.renderingStartTime = 0),
        (s.last = a),
        (s.tail = l),
        (s.tailMode = n),
        (s.treeForkCount = i));
  }
  function A2(e, t, l) {
    var a = t.pendingProps,
      n = a.revealOrder,
      i = a.tail;
    a = a.children;
    var s = Oe.current,
      f = (s & 2) !== 0;
    if (
      (f ? ((s = (s & 1) | 2), (t.flags |= 128)) : (s &= 1),
        B(Oe, s),
        Ze(e, t, a, l),
        (a = re ? an : 0),
        !f && e !== null && (e.flags & 128) !== 0)
    )
      e: for (e = t.child; e !== null;) {
        if (e.tag === 13) e.memoizedState !== null && T2(e, l, t);
        else if (e.tag === 19) T2(e, l, t);
        else if (e.child !== null) {
          ((e.child.return = e), (e = e.child));
          continue;
        }
        if (e === t) break e;
        for (; e.sibling === null;) {
          if (e.return === null || e.return === t) break e;
          e = e.return;
        }
        ((e.sibling.return = e.return), (e = e.sibling));
      }
    switch (n) {
      case "forwards":
        for (l = t.child, n = null; l !== null;)
          ((e = l.alternate),
            e !== null && S1(e) === null && (n = l),
            (l = l.sibling));
        ((l = n),
          l === null
            ? ((n = t.child), (t.child = null))
            : ((n = l.sibling), (l.sibling = null)),
          Ju(t, !1, n, l, i, a));
        break;
      case "backwards":
      case "unstable_legacy-backwards":
        for (l = null, n = t.child, t.child = null; n !== null;) {
          if (((e = n.alternate), e !== null && S1(e) === null)) {
            t.child = n;
            break;
          }
          ((e = n.sibling), (n.sibling = l), (l = n), (n = e));
        }
        Ju(t, !0, l, null, i, a);
        break;
      case "together":
        Ju(t, !1, null, null, void 0, a);
        break;
      default:
        t.memoizedState = null;
    }
    return t.child;
  }
  function Wt(e, t, l) {
    if (
      (e !== null && (t.dependencies = e.dependencies),
        (Nl |= t.lanes),
        (l & t.childLanes) === 0)
    )
      if (e !== null) {
        if ((va(e, t, l, !1), (l & t.childLanes) === 0)) return null;
      } else return null;
    if (e !== null && t.child !== e.child) throw Error(o(153));
    if (t.child !== null) {
      for (
        e = t.child, l = Xt(e, e.pendingProps), t.child = l, l.return = t;
        e.sibling !== null;
      )
        ((e = e.sibling),
          (l = l.sibling = Xt(e, e.pendingProps)),
          (l.return = t));
      l.sibling = null;
    }
    return t.child;
  }
  function $u(e, t) {
    return (e.lanes & t) !== 0
      ? !0
      : ((e = e.dependencies), !!(e !== null && h1(e)));
  }
  function q4(e, t, l) {
    switch (t.tag) {
      case 3:
        (Fe(t, t.stateNode.containerInfo),
          pl(t, He, e.memoizedState.cache),
          Xl());
        break;
      case 27:
      case 5:
        ka(t);
        break;
      case 4:
        Fe(t, t.stateNode.containerInfo);
        break;
      case 10:
        pl(t, t.type, t.memoizedProps.value);
        break;
      case 31:
        if (t.memoizedState !== null) return ((t.flags |= 128), bu(t), null);
        break;
      case 13:
        var a = t.memoizedState;
        if (a !== null)
          return a.dehydrated !== null
            ? (vl(t), (t.flags |= 128), null)
            : (l & t.child.childLanes) !== 0
              ? M2(e, t, l)
              : (vl(t), (e = Wt(e, t, l)), e !== null ? e.sibling : null);
        vl(t);
        break;
      case 19:
        var n = (e.flags & 128) !== 0;
        if (
          ((a = (l & t.childLanes) !== 0),
            a || (va(e, t, l, !1), (a = (l & t.childLanes) !== 0)),
            n)
        ) {
          if (a) return A2(e, t, l);
          t.flags |= 128;
        }
        if (
          ((n = t.memoizedState),
            n !== null &&
            ((n.rendering = null), (n.tail = null), (n.lastEffect = null)),
            B(Oe, Oe.current),
            a)
        )
          break;
        return null;
      case 22:
        return ((t.lanes = 0), j2(e, t, l, t.pendingProps));
      case 24:
        pl(t, He, e.memoizedState.cache);
    }
    return Wt(e, t, l);
  }
  function _2(e, t, l) {
    if (e !== null)
      if (e.memoizedProps !== t.pendingProps) qe = !0;
      else {
        if (!$u(e, l) && (t.flags & 128) === 0) return ((qe = !1), q4(e, t, l));
        qe = (e.flags & 131072) !== 0;
      }
    else ((qe = !1), re && (t.flags & 1048576) !== 0 && ss(t, an, t.index));
    switch (((t.lanes = 0), t.tag)) {
      case 16:
        e: {
          var a = t.pendingProps;
          if (((e = Jl(t.elementType)), (t.type = e), typeof e == "function"))
            eu(e)
              ? ((a = Il(e, a)), (t.tag = 1), (t = w2(null, t, e, a, l)))
              : ((t.tag = 0), (t = ku(null, t, e, a, l)));
          else {
            if (e != null) {
              var n = e.$$typeof;
              if (n === xe) {
                ((t.tag = 11), (t = y2(null, t, e, a, l)));
                break e;
              } else if (n === P) {
                ((t.tag = 14), (t = v2(null, t, e, a, l)));
                break e;
              }
            }
            throw ((t = Vt(e) || e), Error(o(306, t, "")));
          }
        }
        return t;
      case 0:
        return ku(e, t, t.type, t.pendingProps, l);
      case 1:
        return ((a = t.type), (n = Il(a, t.pendingProps)), w2(e, t, a, n, l));
      case 3:
        e: {
          if ((Fe(t, t.stateNode.containerInfo), e === null))
            throw Error(o(387));
          a = t.pendingProps;
          var i = t.memoizedState;
          ((n = i.element), pu(e, t), dn(t, a, null, l));
          var s = t.memoizedState;
          if (
            ((a = s.cache),
              pl(t, He, a),
              a !== i.cache && ru(t, [He], l, !0),
              fn(),
              (a = s.element),
              i.isDehydrated)
          )
            if (
              ((i = { element: a, isDehydrated: !1, cache: s.cache }),
                (t.updateQueue.baseState = i),
                (t.memoizedState = i),
                t.flags & 256)
            ) {
              t = E2(e, t, a, l);
              break e;
            } else if (a !== n) {
              ((n = St(Error(o(424)), t)), nn(n), (t = E2(e, t, a, l)));
              break e;
            } else
              for (
                e = t.stateNode.containerInfo,
                e.nodeType === 9
                  ? (e = e.body)
                  : (e = e.nodeName === "HTML" ? e.ownerDocument.body : e),
                ze = Mt(e.firstChild),
                Xe = t,
                re = !0,
                ml = null,
                wt = !0,
                l = js(t, null, a, l),
                t.child = l;
                l;
              )
                ((l.flags = (l.flags & -3) | 4096), (l = l.sibling));
          else {
            if ((Xl(), a === n)) {
              t = Wt(e, t, l);
              break e;
            }
            Ze(e, t, a, l);
          }
          t = t.child;
        }
        return t;
      case 26:
        return (
          O1(e, t),
          e === null
            ? (l = Yr(t.type, null, t.pendingProps, null))
              ? (t.memoizedState = l)
              : re ||
              ((l = t.type),
                (e = t.pendingProps),
                (a = W1(ne.current).createElement(l)),
                (a[Ge] = t),
                (a[et] = e),
                Ke(a, l, e),
                Ve(a),
                (t.stateNode = a))
            : (t.memoizedState = Yr(
              t.type,
              e.memoizedProps,
              t.pendingProps,
              e.memoizedState,
            )),
          null
        );
      case 27:
        return (
          ka(t),
          e === null &&
          re &&
          ((a = t.stateNode = Br(t.type, t.pendingProps, ne.current)),
            (Xe = t),
            (wt = !0),
            (n = ze),
            Tl(t.type) ? ((Tc = n), (ze = Mt(a.firstChild))) : (ze = n)),
          Ze(e, t, t.pendingProps.children, l),
          O1(e, t),
          e === null && (t.flags |= 4194304),
          t.child
        );
      case 5:
        return (
          e === null &&
          re &&
          ((n = a = ze) &&
            ((a = m3(a, t.type, t.pendingProps, wt)),
              a !== null
                ? ((t.stateNode = a),
                  (Xe = t),
                  (ze = Mt(a.firstChild)),
                  (wt = !1),
                  (n = !0))
                : (n = !1)),
            n || hl(t)),
          ka(t),
          (n = t.type),
          (i = t.pendingProps),
          (s = e !== null ? e.memoizedProps : null),
          (a = i.children),
          Nc(n, i) ? (a = null) : s !== null && Nc(n, s) && (t.flags |= 32),
          t.memoizedState !== null &&
          ((n = Su(e, t, T4, null, null, l)), (Rn._currentValue = n)),
          O1(e, t),
          Ze(e, t, a, l),
          t.child
        );
      case 6:
        return (
          e === null &&
          re &&
          ((e = l = ze) &&
            ((l = h3(l, t.pendingProps, wt)),
              l !== null
                ? ((t.stateNode = l), (Xe = t), (ze = null), (e = !0))
                : (e = !1)),
            e || hl(t)),
          null
        );
      case 13:
        return M2(e, t, l);
      case 4:
        return (
          Fe(t, t.stateNode.containerInfo),
          (a = t.pendingProps),
          e === null ? (t.child = Wl(t, null, a, l)) : Ze(e, t, a, l),
          t.child
        );
      case 11:
        return y2(e, t, t.type, t.pendingProps, l);
      case 7:
        return (Ze(e, t, t.pendingProps, l), t.child);
      case 8:
        return (Ze(e, t, t.pendingProps.children, l), t.child);
      case 12:
        return (Ze(e, t, t.pendingProps.children, l), t.child);
      case 10:
        return (
          (a = t.pendingProps),
          pl(t, t.type, a.value),
          Ze(e, t, a.children, l),
          t.child
        );
      case 9:
        return (
          (n = t.type._context),
          (a = t.pendingProps.children),
          Zl(t),
          (n = Qe(n)),
          (a = a(n)),
          (t.flags |= 1),
          Ze(e, t, a, l),
          t.child
        );
      case 14:
        return v2(e, t, t.type, t.pendingProps, l);
      case 15:
        return b2(e, t, t.type, t.pendingProps, l);
      case 19:
        return A2(e, t, l);
      case 31:
        return U4(e, t, l);
      case 22:
        return j2(e, t, l, t.pendingProps);
      case 24:
        return (
          Zl(t),
          (a = Qe(He)),
          e === null
            ? ((n = du()),
              n === null &&
              ((n = Ne),
                (i = ou()),
                (n.pooledCache = i),
                i.refCount++,
                i !== null && (n.pooledCacheLanes |= l),
                (n = i)),
              (t.memoizedState = { parent: a, cache: n }),
              hu(t),
              pl(t, He, n))
            : ((e.lanes & l) !== 0 && (pu(e, t), dn(t, null, null, l), fn()),
              (n = e.memoizedState),
              (i = t.memoizedState),
              n.parent !== a
                ? ((n = { parent: a, cache: a }),
                  (t.memoizedState = n),
                  t.lanes === 0 &&
                  (t.memoizedState = t.updateQueue.baseState = n),
                  pl(t, He, a))
                : ((a = i.cache),
                  pl(t, He, a),
                  a !== n.cache && ru(t, [He], l, !0))),
          Ze(e, t, t.pendingProps.children, l),
          t.child
        );
      case 29:
        throw t.pendingProps;
    }
    throw Error(o(156, t.tag));
  }
  function Ft(e) {
    e.flags |= 4;
  }
  function Wu(e, t, l, a, n) {
    if (((t = (e.mode & 32) !== 0) && (t = !1), t)) {
      if (((e.flags |= 16777216), (n & 335544128) === n))
        if (e.stateNode.complete) e.flags |= 8192;
        else if (ar()) e.flags |= 8192;
        else throw (($l = y1), mu);
    } else e.flags &= -16777217;
  }
  function C2(e, t) {
    if (t.type !== "stylesheet" || (t.state.loading & 4) !== 0)
      e.flags &= -16777217;
    else if (((e.flags |= 16777216), !Zr(t)))
      if (ar()) e.flags |= 8192;
      else throw (($l = y1), mu);
  }
  function H1(e, t) {
    (t !== null && (e.flags |= 4),
      e.flags & 16384 &&
      ((t = e.tag !== 22 ? o0() : 536870912), (e.lanes |= t), (Ca |= t)));
  }
  function yn(e, t) {
    if (!re)
      switch (e.tailMode) {
        case "hidden":
          t = e.tail;
          for (var l = null; t !== null;)
            (t.alternate !== null && (l = t), (t = t.sibling));
          l === null ? (e.tail = null) : (l.sibling = null);
          break;
        case "collapsed":
          l = e.tail;
          for (var a = null; l !== null;)
            (l.alternate !== null && (a = l), (l = l.sibling));
          a === null
            ? t || e.tail === null
              ? (e.tail = null)
              : (e.tail.sibling = null)
            : (a.sibling = null);
      }
  }
  function we(e) {
    var t = e.alternate !== null && e.alternate.child === e.child,
      l = 0,
      a = 0;
    if (t)
      for (var n = e.child; n !== null;)
        ((l |= n.lanes | n.childLanes),
          (a |= n.subtreeFlags & 65011712),
          (a |= n.flags & 65011712),
          (n.return = e),
          (n = n.sibling));
    else
      for (n = e.child; n !== null;)
        ((l |= n.lanes | n.childLanes),
          (a |= n.subtreeFlags),
          (a |= n.flags),
          (n.return = e),
          (n = n.sibling));
    return ((e.subtreeFlags |= a), (e.childLanes = l), t);
  }
  function B4(e, t, l) {
    var a = t.pendingProps;
    switch ((nu(t), t.tag)) {
      case 16:
      case 15:
      case 0:
      case 11:
      case 7:
      case 8:
      case 12:
      case 9:
      case 14:
        return (we(t), null);
      case 1:
        return (we(t), null);
      case 3:
        return (
          (l = t.stateNode),
          (a = null),
          e !== null && (a = e.memoizedState.cache),
          t.memoizedState.cache !== a && (t.flags |= 2048),
          Kt(He),
          Re(),
          l.pendingContext &&
          ((l.context = l.pendingContext), (l.pendingContext = null)),
          (e === null || e.child === null) &&
          (ya(t)
            ? Ft(t)
            : e === null ||
            (e.memoizedState.isDehydrated && (t.flags & 256) === 0) ||
            ((t.flags |= 1024), uu())),
          we(t),
          null
        );
      case 26:
        var n = t.type,
          i = t.memoizedState;
        return (
          e === null
            ? (Ft(t),
              i !== null ? (we(t), C2(t, i)) : (we(t), Wu(t, n, null, a, l)))
            : i
              ? i !== e.memoizedState
                ? (Ft(t), we(t), C2(t, i))
                : (we(t), (t.flags &= -16777217))
              : ((e = e.memoizedProps),
                e !== a && Ft(t),
                we(t),
                Wu(t, n, e, a, l)),
          null
        );
      case 27:
        if (
          (Zn(t),
            (l = ne.current),
            (n = t.type),
            e !== null && t.stateNode != null)
        )
          e.memoizedProps !== a && Ft(t);
        else {
          if (!a) {
            if (t.stateNode === null) throw Error(o(166));
            return (we(t), null);
          }
          ((e = k.current),
            ya(t) ? os(t) : ((e = Br(n, a, l)), (t.stateNode = e), Ft(t)));
        }
        return (we(t), null);
      case 5:
        if ((Zn(t), (n = t.type), e !== null && t.stateNode != null))
          e.memoizedProps !== a && Ft(t);
        else {
          if (!a) {
            if (t.stateNode === null) throw Error(o(166));
            return (we(t), null);
          }
          if (((i = k.current), ya(t))) os(t);
          else {
            var s = W1(ne.current);
            switch (i) {
              case 1:
                i = s.createElementNS("http://www.w3.org/2000/svg", n);
                break;
              case 2:
                i = s.createElementNS("http://www.w3.org/1998/Math/MathML", n);
                break;
              default:
                switch (n) {
                  case "svg":
                    i = s.createElementNS("http://www.w3.org/2000/svg", n);
                    break;
                  case "math":
                    i = s.createElementNS(
                      "http://www.w3.org/1998/Math/MathML",
                      n,
                    );
                    break;
                  case "script":
                    ((i = s.createElement("div")),
                      (i.innerHTML = "<script><\/script>"),
                      (i = i.removeChild(i.firstChild)));
                    break;
                  case "select":
                    ((i =
                      typeof a.is == "string"
                        ? s.createElement("select", { is: a.is })
                        : s.createElement("select")),
                      a.multiple
                        ? (i.multiple = !0)
                        : a.size && (i.size = a.size));
                    break;
                  default:
                    i =
                      typeof a.is == "string"
                        ? s.createElement(n, { is: a.is })
                        : s.createElement(n);
                }
            }
            ((i[Ge] = t), (i[et] = a));
            e: for (s = t.child; s !== null;) {
              if (s.tag === 5 || s.tag === 6) i.appendChild(s.stateNode);
              else if (s.tag !== 4 && s.tag !== 27 && s.child !== null) {
                ((s.child.return = s), (s = s.child));
                continue;
              }
              if (s === t) break e;
              for (; s.sibling === null;) {
                if (s.return === null || s.return === t) break e;
                s = s.return;
              }
              ((s.sibling.return = s.return), (s = s.sibling));
            }
            t.stateNode = i;
            e: switch ((Ke(i, n, a), n)) {
              case "button":
              case "input":
              case "select":
              case "textarea":
                a = !!a.autoFocus;
                break e;
              case "img":
                a = !0;
                break e;
              default:
                a = !1;
            }
            a && Ft(t);
          }
        }
        return (
          we(t),
          Wu(t, t.type, e === null ? null : e.memoizedProps, t.pendingProps, l),
          null
        );
      case 6:
        if (e && t.stateNode != null) e.memoizedProps !== a && Ft(t);
        else {
          if (typeof a != "string" && t.stateNode === null) throw Error(o(166));
          if (((e = ne.current), ya(t))) {
            if (
              ((e = t.stateNode),
                (l = t.memoizedProps),
                (a = null),
                (n = Xe),
                n !== null)
            )
              switch (n.tag) {
                case 27:
                case 5:
                  a = n.memoizedProps;
              }
            ((e[Ge] = t),
              (e = !!(
                e.nodeValue === l ||
                (a !== null && a.suppressHydrationWarning === !0) ||
                Mr(e.nodeValue, l)
              )),
              e || hl(t, !0));
          } else
            ((e = W1(e).createTextNode(a)), (e[Ge] = t), (t.stateNode = e));
        }
        return (we(t), null);
      case 31:
        if (((l = t.memoizedState), e === null || e.memoizedState !== null)) {
          if (((a = ya(t)), l !== null)) {
            if (e === null) {
              if (!a) throw Error(o(318));
              if (
                ((e = t.memoizedState),
                  (e = e !== null ? e.dehydrated : null),
                  !e)
              )
                throw Error(o(557));
              e[Ge] = t;
            } else
              (Xl(),
                (t.flags & 128) === 0 && (t.memoizedState = null),
                (t.flags |= 4));
            (we(t), (e = !1));
          } else
            ((l = uu()),
              e !== null &&
              e.memoizedState !== null &&
              (e.memoizedState.hydrationErrors = l),
              (e = !0));
          if (!e) return t.flags & 256 ? (ht(t), t) : (ht(t), null);
          if ((t.flags & 128) !== 0) throw Error(o(558));
        }
        return (we(t), null);
      case 13:
        if (
          ((a = t.memoizedState),
            e === null ||
            (e.memoizedState !== null && e.memoizedState.dehydrated !== null))
        ) {
          if (((n = ya(t)), a !== null && a.dehydrated !== null)) {
            if (e === null) {
              if (!n) throw Error(o(318));
              if (
                ((n = t.memoizedState),
                  (n = n !== null ? n.dehydrated : null),
                  !n)
              )
                throw Error(o(317));
              n[Ge] = t;
            } else
              (Xl(),
                (t.flags & 128) === 0 && (t.memoizedState = null),
                (t.flags |= 4));
            (we(t), (n = !1));
          } else
            ((n = uu()),
              e !== null &&
              e.memoizedState !== null &&
              (e.memoizedState.hydrationErrors = n),
              (n = !0));
          if (!n) return t.flags & 256 ? (ht(t), t) : (ht(t), null);
        }
        return (
          ht(t),
          (t.flags & 128) !== 0
            ? ((t.lanes = l), t)
            : ((l = a !== null),
              (e = e !== null && e.memoizedState !== null),
              l &&
              ((a = t.child),
                (n = null),
                a.alternate !== null &&
                a.alternate.memoizedState !== null &&
                a.alternate.memoizedState.cachePool !== null &&
                (n = a.alternate.memoizedState.cachePool.pool),
                (i = null),
                a.memoizedState !== null &&
                a.memoizedState.cachePool !== null &&
                (i = a.memoizedState.cachePool.pool),
                i !== n && (a.flags |= 2048)),
              l !== e && l && (t.child.flags |= 8192),
              H1(t, t.updateQueue),
              we(t),
              null)
        );
      case 4:
        return (Re(), e === null && yc(t.stateNode.containerInfo), we(t), null);
      case 10:
        return (Kt(t.type), we(t), null);
      case 19:
        if ((D(Oe), (a = t.memoizedState), a === null)) return (we(t), null);
        if (((n = (t.flags & 128) !== 0), (i = a.rendering), i === null))
          if (n) yn(a, !1);
          else {
            if (_e !== 0 || (e !== null && (e.flags & 128) !== 0))
              for (e = t.child; e !== null;) {
                if (((i = S1(e)), i !== null)) {
                  for (
                    t.flags |= 128,
                    yn(a, !1),
                    e = i.updateQueue,
                    t.updateQueue = e,
                    H1(t, e),
                    t.subtreeFlags = 0,
                    e = l,
                    l = t.child;
                    l !== null;
                  )
                    (is(l, e), (l = l.sibling));
                  return (
                    B(Oe, (Oe.current & 1) | 2),
                    re && Qt(t, a.treeForkCount),
                    t.child
                  );
                }
                e = e.sibling;
              }
            a.tail !== null &&
              st() > V1 &&
              ((t.flags |= 128), (n = !0), yn(a, !1), (t.lanes = 4194304));
          }
        else {
          if (!n)
            if (((e = S1(i)), e !== null)) {
              if (
                ((t.flags |= 128),
                  (n = !0),
                  (e = e.updateQueue),
                  (t.updateQueue = e),
                  H1(t, e),
                  yn(a, !0),
                  a.tail === null &&
                  a.tailMode === "hidden" &&
                  !i.alternate &&
                  !re)
              )
                return (we(t), null);
            } else
              2 * st() - a.renderingStartTime > V1 &&
                l !== 536870912 &&
                ((t.flags |= 128), (n = !0), yn(a, !1), (t.lanes = 4194304));
          a.isBackwards
            ? ((i.sibling = t.child), (t.child = i))
            : ((e = a.last),
              e !== null ? (e.sibling = i) : (t.child = i),
              (a.last = i));
        }
        return a.tail !== null
          ? ((e = a.tail),
            (a.rendering = e),
            (a.tail = e.sibling),
            (a.renderingStartTime = st()),
            (e.sibling = null),
            (l = Oe.current),
            B(Oe, n ? (l & 1) | 2 : l & 1),
            re && Qt(t, a.treeForkCount),
            e)
          : (we(t), null);
      case 22:
      case 23:
        return (
          ht(t),
          vu(),
          (a = t.memoizedState !== null),
          e !== null
            ? (e.memoizedState !== null) !== a && (t.flags |= 8192)
            : a && (t.flags |= 8192),
          a
            ? (l & 536870912) !== 0 &&
            (t.flags & 128) === 0 &&
            (we(t), t.subtreeFlags & 6 && (t.flags |= 8192))
            : we(t),
          (l = t.updateQueue),
          l !== null && H1(t, l.retryQueue),
          (l = null),
          e !== null &&
          e.memoizedState !== null &&
          e.memoizedState.cachePool !== null &&
          (l = e.memoizedState.cachePool.pool),
          (a = null),
          t.memoizedState !== null &&
          t.memoizedState.cachePool !== null &&
          (a = t.memoizedState.cachePool.pool),
          a !== l && (t.flags |= 2048),
          e !== null && D(Kl),
          null
        );
      case 24:
        return (
          (l = null),
          e !== null && (l = e.memoizedState.cache),
          t.memoizedState.cache !== l && (t.flags |= 2048),
          Kt(He),
          we(t),
          null
        );
      case 25:
        return null;
      case 30:
        return null;
    }
    throw Error(o(156, t.tag));
  }
  function L4(e, t) {
    switch ((nu(t), t.tag)) {
      case 1:
        return (
          (e = t.flags),
          e & 65536 ? ((t.flags = (e & -65537) | 128), t) : null
        );
      case 3:
        return (
          Kt(He),
          Re(),
          (e = t.flags),
          (e & 65536) !== 0 && (e & 128) === 0
            ? ((t.flags = (e & -65537) | 128), t)
            : null
        );
      case 26:
      case 27:
      case 5:
        return (Zn(t), null);
      case 31:
        if (t.memoizedState !== null) {
          if ((ht(t), t.alternate === null)) throw Error(o(340));
          Xl();
        }
        return (
          (e = t.flags),
          e & 65536 ? ((t.flags = (e & -65537) | 128), t) : null
        );
      case 13:
        if (
          (ht(t), (e = t.memoizedState), e !== null && e.dehydrated !== null)
        ) {
          if (t.alternate === null) throw Error(o(340));
          Xl();
        }
        return (
          (e = t.flags),
          e & 65536 ? ((t.flags = (e & -65537) | 128), t) : null
        );
      case 19:
        return (D(Oe), null);
      case 4:
        return (Re(), null);
      case 10:
        return (Kt(t.type), null);
      case 22:
      case 23:
        return (
          ht(t),
          vu(),
          e !== null && D(Kl),
          (e = t.flags),
          e & 65536 ? ((t.flags = (e & -65537) | 128), t) : null
        );
      case 24:
        return (Kt(He), null);
      case 25:
        return null;
      default:
        return null;
    }
  }
  function R2(e, t) {
    switch ((nu(t), t.tag)) {
      case 3:
        (Kt(He), Re());
        break;
      case 26:
      case 27:
      case 5:
        Zn(t);
        break;
      case 4:
        Re();
        break;
      case 31:
        t.memoizedState !== null && ht(t);
        break;
      case 13:
        ht(t);
        break;
      case 19:
        D(Oe);
        break;
      case 10:
        Kt(t.type);
        break;
      case 22:
      case 23:
        (ht(t), vu(), e !== null && D(Kl));
        break;
      case 24:
        Kt(He);
    }
  }
  function vn(e, t) {
    try {
      var l = t.updateQueue,
        a = l !== null ? l.lastEffect : null;
      if (a !== null) {
        var n = a.next;
        l = n;
        do {
          if ((l.tag & e) === e) {
            a = void 0;
            var i = l.create,
              s = l.inst;
            ((a = i()), (s.destroy = a));
          }
          l = l.next;
        } while (l !== n);
      }
    } catch (f) {
      pe(t, t.return, f);
    }
  }
  function jl(e, t, l) {
    try {
      var a = t.updateQueue,
        n = a !== null ? a.lastEffect : null;
      if (n !== null) {
        var i = n.next;
        a = i;
        do {
          if ((a.tag & e) === e) {
            var s = a.inst,
              f = s.destroy;
            if (f !== void 0) {
              ((s.destroy = void 0), (n = t));
              var h = l,
                N = f;
              try {
                N();
              } catch (A) {
                pe(n, h, A);
              }
            }
          }
          a = a.next;
        } while (a !== i);
      }
    } catch (A) {
      pe(t, t.return, A);
    }
  }
  function O2(e) {
    var t = e.updateQueue;
    if (t !== null) {
      var l = e.stateNode;
      try {
        Ns(t, l);
      } catch (a) {
        pe(e, e.return, a);
      }
    }
  }
  function D2(e, t, l) {
    ((l.props = Il(e.type, e.memoizedProps)), (l.state = e.memoizedState));
    try {
      l.componentWillUnmount();
    } catch (a) {
      pe(e, t, a);
    }
  }
  function bn(e, t) {
    try {
      var l = e.ref;
      if (l !== null) {
        switch (e.tag) {
          case 26:
          case 27:
          case 5:
            var a = e.stateNode;
            break;
          case 30:
            a = e.stateNode;
            break;
          default:
            a = e.stateNode;
        }
        typeof l == "function" ? (e.refCleanup = l(a)) : (l.current = a);
      }
    } catch (n) {
      pe(e, t, n);
    }
  }
  function qt(e, t) {
    var l = e.ref,
      a = e.refCleanup;
    if (l !== null)
      if (typeof a == "function")
        try {
          a();
        } catch (n) {
          pe(e, t, n);
        } finally {
          ((e.refCleanup = null),
            (e = e.alternate),
            e != null && (e.refCleanup = null));
        }
      else if (typeof l == "function")
        try {
          l(null);
        } catch (n) {
          pe(e, t, n);
        }
      else l.current = null;
  }
  function H2(e) {
    var t = e.type,
      l = e.memoizedProps,
      a = e.stateNode;
    try {
      e: switch (t) {
        case "button":
        case "input":
        case "select":
        case "textarea":
          l.autoFocus && a.focus();
          break e;
        case "img":
          l.src ? (a.src = l.src) : l.srcSet && (a.srcset = l.srcSet);
      }
    } catch (n) {
      pe(e, e.return, n);
    }
  }
  function Fu(e, t, l) {
    try {
      var a = e.stateNode;
      (c3(a, e.type, l, t), (a[et] = t));
    } catch (n) {
      pe(e, e.return, n);
    }
  }
  function U2(e) {
    return (
      e.tag === 5 ||
      e.tag === 3 ||
      e.tag === 26 ||
      (e.tag === 27 && Tl(e.type)) ||
      e.tag === 4
    );
  }
  function Iu(e) {
    e: for (; ;) {
      for (; e.sibling === null;) {
        if (e.return === null || U2(e.return)) return null;
        e = e.return;
      }
      for (
        e.sibling.return = e.return, e = e.sibling;
        e.tag !== 5 && e.tag !== 6 && e.tag !== 18;
      ) {
        if (
          (e.tag === 27 && Tl(e.type)) ||
          e.flags & 2 ||
          e.child === null ||
          e.tag === 4
        )
          continue e;
        ((e.child.return = e), (e = e.child));
      }
      if (!(e.flags & 2)) return e.stateNode;
    }
  }
  function Pu(e, t, l) {
    var a = e.tag;
    if (a === 5 || a === 6)
      ((e = e.stateNode),
        t
          ? (l.nodeType === 9
            ? l.body
            : l.nodeName === "HTML"
              ? l.ownerDocument.body
              : l
          ).insertBefore(e, t)
          : ((t =
            l.nodeType === 9
              ? l.body
              : l.nodeName === "HTML"
                ? l.ownerDocument.body
                : l),
            t.appendChild(e),
            (l = l._reactRootContainer),
            l != null || t.onclick !== null || (t.onclick = kt)));
    else if (
      a !== 4 &&
      (a === 27 && Tl(e.type) && ((l = e.stateNode), (t = null)),
        (e = e.child),
        e !== null)
    )
      for (Pu(e, t, l), e = e.sibling; e !== null;)
        (Pu(e, t, l), (e = e.sibling));
  }
  function U1(e, t, l) {
    var a = e.tag;
    if (a === 5 || a === 6)
      ((e = e.stateNode), t ? l.insertBefore(e, t) : l.appendChild(e));
    else if (
      a !== 4 &&
      (a === 27 && Tl(e.type) && (l = e.stateNode), (e = e.child), e !== null)
    )
      for (U1(e, t, l), e = e.sibling; e !== null;)
        (U1(e, t, l), (e = e.sibling));
  }
  function q2(e) {
    var t = e.stateNode,
      l = e.memoizedProps;
    try {
      for (var a = e.type, n = t.attributes; n.length;)
        t.removeAttributeNode(n[0]);
      (Ke(t, a, l), (t[Ge] = e), (t[et] = l));
    } catch (i) {
      pe(e, e.return, i);
    }
  }
  var It = !1,
    Be = !1,
    ec = !1,
    B2 = typeof WeakSet == "function" ? WeakSet : Set,
    Ye = null;
  function V4(e, t) {
    if (((e = e.containerInfo), (jc = ai), (e = W0(e)), Ki(e))) {
      if ("selectionStart" in e)
        var l = { start: e.selectionStart, end: e.selectionEnd };
      else
        e: {
          l = ((l = e.ownerDocument) && l.defaultView) || window;
          var a = l.getSelection && l.getSelection();
          if (a && a.rangeCount !== 0) {
            l = a.anchorNode;
            var n = a.anchorOffset,
              i = a.focusNode;
            a = a.focusOffset;
            try {
              (l.nodeType, i.nodeType);
            } catch {
              l = null;
              break e;
            }
            var s = 0,
              f = -1,
              h = -1,
              N = 0,
              A = 0,
              O = e,
              z = null;
            t: for (; ;) {
              for (
                var E;
                O !== l || (n !== 0 && O.nodeType !== 3) || (f = s + n),
                O !== i || (a !== 0 && O.nodeType !== 3) || (h = s + a),
                O.nodeType === 3 && (s += O.nodeValue.length),
                (E = O.firstChild) !== null;
              )
                ((z = O), (O = E));
              for (; ;) {
                if (O === e) break t;
                if (
                  (z === l && ++N === n && (f = s),
                    z === i && ++A === a && (h = s),
                    (E = O.nextSibling) !== null)
                )
                  break;
                ((O = z), (z = O.parentNode));
              }
              O = E;
            }
            l = f === -1 || h === -1 ? null : { start: f, end: h };
          } else l = null;
        }
      l = l || { start: 0, end: 0 };
    } else l = null;
    for (
      Sc = { focusedElem: e, selectionRange: l }, ai = !1, Ye = t;
      Ye !== null;
    )
      if (
        ((t = Ye), (e = t.child), (t.subtreeFlags & 1028) !== 0 && e !== null)
      )
        ((e.return = t), (Ye = e));
      else
        for (; Ye !== null;) {
          switch (((t = Ye), (i = t.alternate), (e = t.flags), t.tag)) {
            case 0:
              if (
                (e & 4) !== 0 &&
                ((e = t.updateQueue),
                  (e = e !== null ? e.events : null),
                  e !== null)
              )
                for (l = 0; l < e.length; l++)
                  ((n = e[l]), (n.ref.impl = n.nextImpl));
              break;
            case 11:
            case 15:
              break;
            case 1:
              if ((e & 1024) !== 0 && i !== null) {
                ((e = void 0),
                  (l = t),
                  (n = i.memoizedProps),
                  (i = i.memoizedState),
                  (a = l.stateNode));
                try {
                  var L = Il(l.type, n);
                  ((e = a.getSnapshotBeforeUpdate(L, i)),
                    (a.__reactInternalSnapshotBeforeUpdate = e));
                } catch ($) {
                  pe(l, l.return, $);
                }
              }
              break;
            case 3:
              if ((e & 1024) !== 0) {
                if (
                  ((e = t.stateNode.containerInfo), (l = e.nodeType), l === 9)
                )
                  wc(e);
                else if (l === 1)
                  switch (e.nodeName) {
                    case "HEAD":
                    case "HTML":
                    case "BODY":
                      wc(e);
                      break;
                    default:
                      e.textContent = "";
                  }
              }
              break;
            case 5:
            case 26:
            case 27:
            case 6:
            case 4:
            case 17:
              break;
            default:
              if ((e & 1024) !== 0) throw Error(o(163));
          }
          if (((e = t.sibling), e !== null)) {
            ((e.return = t.return), (Ye = e));
            break;
          }
          Ye = t.return;
        }
  }
  function L2(e, t, l) {
    var a = l.flags;
    switch (l.tag) {
      case 0:
      case 11:
      case 15:
        (el(e, l), a & 4 && vn(5, l));
        break;
      case 1:
        if ((el(e, l), a & 4))
          if (((e = l.stateNode), t === null))
            try {
              e.componentDidMount();
            } catch (s) {
              pe(l, l.return, s);
            }
          else {
            var n = Il(l.type, t.memoizedProps);
            t = t.memoizedState;
            try {
              e.componentDidUpdate(n, t, e.__reactInternalSnapshotBeforeUpdate);
            } catch (s) {
              pe(l, l.return, s);
            }
          }
        (a & 64 && O2(l), a & 512 && bn(l, l.return));
        break;
      case 3:
        if ((el(e, l), a & 64 && ((e = l.updateQueue), e !== null))) {
          if (((t = null), l.child !== null))
            switch (l.child.tag) {
              case 27:
              case 5:
                t = l.child.stateNode;
                break;
              case 1:
                t = l.child.stateNode;
            }
          try {
            Ns(e, t);
          } catch (s) {
            pe(l, l.return, s);
          }
        }
        break;
      case 27:
        t === null && a & 4 && q2(l);
      case 26:
      case 5:
        (el(e, l), t === null && a & 4 && H2(l), a & 512 && bn(l, l.return));
        break;
      case 12:
        el(e, l);
        break;
      case 31:
        (el(e, l), a & 4 && k2(e, l));
        break;
      case 13:
        (el(e, l),
          a & 4 && G2(e, l),
          a & 64 &&
          ((e = l.memoizedState),
            e !== null &&
            ((e = e.dehydrated),
              e !== null && ((l = $4.bind(null, l)), p3(e, l)))));
        break;
      case 22:
        if (((a = l.memoizedState !== null || It), !a)) {
          ((t = (t !== null && t.memoizedState !== null) || Be), (n = It));
          var i = Be;
          ((It = a),
            (Be = t) && !i ? tl(e, l, (l.subtreeFlags & 8772) !== 0) : el(e, l),
            (It = n),
            (Be = i));
        }
        break;
      case 30:
        break;
      default:
        el(e, l);
    }
  }
  function V2(e) {
    var t = e.alternate;
    (t !== null && ((e.alternate = null), V2(t)),
      (e.child = null),
      (e.deletions = null),
      (e.sibling = null),
      e.tag === 5 && ((t = e.stateNode), t !== null && _i(t)),
      (e.stateNode = null),
      (e.return = null),
      (e.dependencies = null),
      (e.memoizedProps = null),
      (e.memoizedState = null),
      (e.pendingProps = null),
      (e.stateNode = null),
      (e.updateQueue = null));
  }
  var Ee = null,
    lt = !1;
  function Pt(e, t, l) {
    for (l = l.child; l !== null;) (Y2(e, t, l), (l = l.sibling));
  }
  function Y2(e, t, l) {
    if (rt && typeof rt.onCommitFiberUnmount == "function")
      try {
        rt.onCommitFiberUnmount(Ga, l);
      } catch { }
    switch (l.tag) {
      case 26:
        (Be || qt(l, t),
          Pt(e, t, l),
          l.memoizedState
            ? l.memoizedState.count--
            : l.stateNode && ((l = l.stateNode), l.parentNode.removeChild(l)));
        break;
      case 27:
        Be || qt(l, t);
        var a = Ee,
          n = lt;
        (Tl(l.type) && ((Ee = l.stateNode), (lt = !1)),
          Pt(e, t, l),
          An(l.stateNode),
          (Ee = a),
          (lt = n));
        break;
      case 5:
        Be || qt(l, t);
      case 6:
        if (
          ((a = Ee),
            (n = lt),
            (Ee = null),
            Pt(e, t, l),
            (Ee = a),
            (lt = n),
            Ee !== null)
        )
          if (lt)
            try {
              (Ee.nodeType === 9
                ? Ee.body
                : Ee.nodeName === "HTML"
                  ? Ee.ownerDocument.body
                  : Ee
              ).removeChild(l.stateNode);
            } catch (i) {
              pe(l, t, i);
            }
          else
            try {
              Ee.removeChild(l.stateNode);
            } catch (i) {
              pe(l, t, i);
            }
        break;
      case 18:
        Ee !== null &&
          (lt
            ? ((e = Ee),
              Or(
                e.nodeType === 9
                  ? e.body
                  : e.nodeName === "HTML"
                    ? e.ownerDocument.body
                    : e,
                l.stateNode,
              ),
              La(e))
            : Or(Ee, l.stateNode));
        break;
      case 4:
        ((a = Ee),
          (n = lt),
          (Ee = l.stateNode.containerInfo),
          (lt = !0),
          Pt(e, t, l),
          (Ee = a),
          (lt = n));
        break;
      case 0:
      case 11:
      case 14:
      case 15:
        (jl(2, l, t), Be || jl(4, l, t), Pt(e, t, l));
        break;
      case 1:
        (Be ||
          (qt(l, t),
            (a = l.stateNode),
            typeof a.componentWillUnmount == "function" && D2(l, t, a)),
          Pt(e, t, l));
        break;
      case 21:
        Pt(e, t, l);
        break;
      case 22:
        ((Be = (a = Be) || l.memoizedState !== null), Pt(e, t, l), (Be = a));
        break;
      default:
        Pt(e, t, l);
    }
  }
  function k2(e, t) {
    if (
      t.memoizedState === null &&
      ((e = t.alternate), e !== null && ((e = e.memoizedState), e !== null))
    ) {
      e = e.dehydrated;
      try {
        La(e);
      } catch (l) {
        pe(t, t.return, l);
      }
    }
  }
  function G2(e, t) {
    if (
      t.memoizedState === null &&
      ((e = t.alternate),
        e !== null &&
        ((e = e.memoizedState), e !== null && ((e = e.dehydrated), e !== null)))
    )
      try {
        La(e);
      } catch (l) {
        pe(t, t.return, l);
      }
  }
  function Y4(e) {
    switch (e.tag) {
      case 31:
      case 13:
      case 19:
        var t = e.stateNode;
        return (t === null && (t = e.stateNode = new B2()), t);
      case 22:
        return (
          (e = e.stateNode),
          (t = e._retryCache),
          t === null && (t = e._retryCache = new B2()),
          t
        );
      default:
        throw Error(o(435, e.tag));
    }
  }
  function q1(e, t) {
    var l = Y4(e);
    t.forEach(function (a) {
      if (!l.has(a)) {
        l.add(a);
        var n = W4.bind(null, e, a);
        a.then(n, n);
      }
    });
  }
  function at(e, t) {
    var l = t.deletions;
    if (l !== null)
      for (var a = 0; a < l.length; a++) {
        var n = l[a],
          i = e,
          s = t,
          f = s;
        e: for (; f !== null;) {
          switch (f.tag) {
            case 27:
              if (Tl(f.type)) {
                ((Ee = f.stateNode), (lt = !1));
                break e;
              }
              break;
            case 5:
              ((Ee = f.stateNode), (lt = !1));
              break e;
            case 3:
            case 4:
              ((Ee = f.stateNode.containerInfo), (lt = !0));
              break e;
          }
          f = f.return;
        }
        if (Ee === null) throw Error(o(160));
        (Y2(i, s, n),
          (Ee = null),
          (lt = !1),
          (i = n.alternate),
          i !== null && (i.return = null),
          (n.return = null));
      }
    if (t.subtreeFlags & 13886)
      for (t = t.child; t !== null;) (X2(t, e), (t = t.sibling));
  }
  var Rt = null;
  function X2(e, t) {
    var l = e.alternate,
      a = e.flags;
    switch (e.tag) {
      case 0:
      case 11:
      case 14:
      case 15:
        (at(t, e),
          nt(e),
          a & 4 && (jl(3, e, e.return), vn(3, e), jl(5, e, e.return)));
        break;
      case 1:
        (at(t, e),
          nt(e),
          a & 512 && (Be || l === null || qt(l, l.return)),
          a & 64 &&
          It &&
          ((e = e.updateQueue),
            e !== null &&
            ((a = e.callbacks),
              a !== null &&
              ((l = e.shared.hiddenCallbacks),
                (e.shared.hiddenCallbacks = l === null ? a : l.concat(a))))));
        break;
      case 26:
        var n = Rt;
        if (
          (at(t, e),
            nt(e),
            a & 512 && (Be || l === null || qt(l, l.return)),
            a & 4)
        ) {
          var i = l !== null ? l.memoizedState : null;
          if (((a = e.memoizedState), l === null))
            if (a === null)
              if (e.stateNode === null) {
                e: {
                  ((a = e.type),
                    (l = e.memoizedProps),
                    (n = n.ownerDocument || n));
                  t: switch (a) {
                    case "title":
                      ((i = n.getElementsByTagName("title")[0]),
                        (!i ||
                          i[Za] ||
                          i[Ge] ||
                          i.namespaceURI === "http://www.w3.org/2000/svg" ||
                          i.hasAttribute("itemprop")) &&
                        ((i = n.createElement(a)),
                          n.head.insertBefore(
                            i,
                            n.querySelector("head > title"),
                          )),
                        Ke(i, a, l),
                        (i[Ge] = e),
                        Ve(i),
                        (a = i));
                      break e;
                    case "link":
                      var s = Xr("link", "href", n).get(a + (l.href || ""));
                      if (s) {
                        for (var f = 0; f < s.length; f++)
                          if (
                            ((i = s[f]),
                              i.getAttribute("href") ===
                              (l.href == null || l.href === ""
                                ? null
                                : l.href) &&
                              i.getAttribute("rel") ===
                              (l.rel == null ? null : l.rel) &&
                              i.getAttribute("title") ===
                              (l.title == null ? null : l.title) &&
                              i.getAttribute("crossorigin") ===
                              (l.crossOrigin == null ? null : l.crossOrigin))
                          ) {
                            s.splice(f, 1);
                            break t;
                          }
                      }
                      ((i = n.createElement(a)),
                        Ke(i, a, l),
                        n.head.appendChild(i));
                      break;
                    case "meta":
                      if (
                        (s = Xr("meta", "content", n).get(
                          a + (l.content || ""),
                        ))
                      ) {
                        for (f = 0; f < s.length; f++)
                          if (
                            ((i = s[f]),
                              i.getAttribute("content") ===
                              (l.content == null ? null : "" + l.content) &&
                              i.getAttribute("name") ===
                              (l.name == null ? null : l.name) &&
                              i.getAttribute("property") ===
                              (l.property == null ? null : l.property) &&
                              i.getAttribute("http-equiv") ===
                              (l.httpEquiv == null ? null : l.httpEquiv) &&
                              i.getAttribute("charset") ===
                              (l.charSet == null ? null : l.charSet))
                          ) {
                            s.splice(f, 1);
                            break t;
                          }
                      }
                      ((i = n.createElement(a)),
                        Ke(i, a, l),
                        n.head.appendChild(i));
                      break;
                    default:
                      throw Error(o(468, a));
                  }
                  ((i[Ge] = e), Ve(i), (a = i));
                }
                e.stateNode = a;
              } else Qr(n, e.type, e.stateNode);
            else e.stateNode = Gr(n, a, e.memoizedProps);
          else
            i !== a
              ? (i === null
                ? l.stateNode !== null &&
                ((l = l.stateNode), l.parentNode.removeChild(l))
                : i.count--,
                a === null
                  ? Qr(n, e.type, e.stateNode)
                  : Gr(n, a, e.memoizedProps))
              : a === null &&
              e.stateNode !== null &&
              Fu(e, e.memoizedProps, l.memoizedProps);
        }
        break;
      case 27:
        (at(t, e),
          nt(e),
          a & 512 && (Be || l === null || qt(l, l.return)),
          l !== null && a & 4 && Fu(e, e.memoizedProps, l.memoizedProps));
        break;
      case 5:
        if (
          (at(t, e),
            nt(e),
            a & 512 && (Be || l === null || qt(l, l.return)),
            e.flags & 32)
        ) {
          n = e.stateNode;
          try {
            sa(n, "");
          } catch (L) {
            pe(e, e.return, L);
          }
        }
        (a & 4 &&
          e.stateNode != null &&
          ((n = e.memoizedProps), Fu(e, n, l !== null ? l.memoizedProps : n)),
          a & 1024 && (ec = !0));
        break;
      case 6:
        if ((at(t, e), nt(e), a & 4)) {
          if (e.stateNode === null) throw Error(o(162));
          ((a = e.memoizedProps), (l = e.stateNode));
          try {
            l.nodeValue = a;
          } catch (L) {
            pe(e, e.return, L);
          }
        }
        break;
      case 3:
        if (
          ((P1 = null),
            (n = Rt),
            (Rt = F1(t.containerInfo)),
            at(t, e),
            (Rt = n),
            nt(e),
            a & 4 && l !== null && l.memoizedState.isDehydrated)
        )
          try {
            La(t.containerInfo);
          } catch (L) {
            pe(e, e.return, L);
          }
        ec && ((ec = !1), Q2(e));
        break;
      case 4:
        ((a = Rt),
          (Rt = F1(e.stateNode.containerInfo)),
          at(t, e),
          nt(e),
          (Rt = a));
        break;
      case 12:
        (at(t, e), nt(e));
        break;
      case 31:
        (at(t, e),
          nt(e),
          a & 4 &&
          ((a = e.updateQueue),
            a !== null && ((e.updateQueue = null), q1(e, a))));
        break;
      case 13:
        (at(t, e),
          nt(e),
          e.child.flags & 8192 &&
          (e.memoizedState !== null) !=
          (l !== null && l.memoizedState !== null) &&
          (L1 = st()),
          a & 4 &&
          ((a = e.updateQueue),
            a !== null && ((e.updateQueue = null), q1(e, a))));
        break;
      case 22:
        n = e.memoizedState !== null;
        var h = l !== null && l.memoizedState !== null,
          N = It,
          A = Be;
        if (
          ((It = N || n),
            (Be = A || h),
            at(t, e),
            (Be = A),
            (It = N),
            nt(e),
            a & 8192)
        )
          e: for (
            t = e.stateNode,
            t._visibility = n ? t._visibility & -2 : t._visibility | 1,
            n && (l === null || h || It || Be || Pl(e)),
            l = null,
            t = e;
            ;
          ) {
            if (t.tag === 5 || t.tag === 26) {
              if (l === null) {
                h = l = t;
                try {
                  if (((i = h.stateNode), n))
                    ((s = i.style),
                      typeof s.setProperty == "function"
                        ? s.setProperty("display", "none", "important")
                        : (s.display = "none"));
                  else {
                    f = h.stateNode;
                    var O = h.memoizedProps.style,
                      z =
                        O != null && O.hasOwnProperty("display")
                          ? O.display
                          : null;
                    f.style.display =
                      z == null || typeof z == "boolean" ? "" : ("" + z).trim();
                  }
                } catch (L) {
                  pe(h, h.return, L);
                }
              }
            } else if (t.tag === 6) {
              if (l === null) {
                h = t;
                try {
                  h.stateNode.nodeValue = n ? "" : h.memoizedProps;
                } catch (L) {
                  pe(h, h.return, L);
                }
              }
            } else if (t.tag === 18) {
              if (l === null) {
                h = t;
                try {
                  var E = h.stateNode;
                  n ? Dr(E, !0) : Dr(h.stateNode, !1);
                } catch (L) {
                  pe(h, h.return, L);
                }
              }
            } else if (
              ((t.tag !== 22 && t.tag !== 23) ||
                t.memoizedState === null ||
                t === e) &&
              t.child !== null
            ) {
              ((t.child.return = t), (t = t.child));
              continue;
            }
            if (t === e) break e;
            for (; t.sibling === null;) {
              if (t.return === null || t.return === e) break e;
              (l === t && (l = null), (t = t.return));
            }
            (l === t && (l = null),
              (t.sibling.return = t.return),
              (t = t.sibling));
          }
        a & 4 &&
          ((a = e.updateQueue),
            a !== null &&
            ((l = a.retryQueue),
              l !== null && ((a.retryQueue = null), q1(e, l))));
        break;
      case 19:
        (at(t, e),
          nt(e),
          a & 4 &&
          ((a = e.updateQueue),
            a !== null && ((e.updateQueue = null), q1(e, a))));
        break;
      case 30:
        break;
      case 21:
        break;
      default:
        (at(t, e), nt(e));
    }
  }
  function nt(e) {
    var t = e.flags;
    if (t & 2) {
      try {
        for (var l, a = e.return; a !== null;) {
          if (U2(a)) {
            l = a;
            break;
          }
          a = a.return;
        }
        if (l == null) throw Error(o(160));
        switch (l.tag) {
          case 27:
            var n = l.stateNode,
              i = Iu(e);
            U1(e, i, n);
            break;
          case 5:
            var s = l.stateNode;
            l.flags & 32 && (sa(s, ""), (l.flags &= -33));
            var f = Iu(e);
            U1(e, f, s);
            break;
          case 3:
          case 4:
            var h = l.stateNode.containerInfo,
              N = Iu(e);
            Pu(e, N, h);
            break;
          default:
            throw Error(o(161));
        }
      } catch (A) {
        pe(e, e.return, A);
      }
      e.flags &= -3;
    }
    t & 4096 && (e.flags &= -4097);
  }
  function Q2(e) {
    if (e.subtreeFlags & 1024)
      for (e = e.child; e !== null;) {
        var t = e;
        (Q2(t),
          t.tag === 5 && t.flags & 1024 && t.stateNode.reset(),
          (e = e.sibling));
      }
  }
  function el(e, t) {
    if (t.subtreeFlags & 8772)
      for (t = t.child; t !== null;) (L2(e, t.alternate, t), (t = t.sibling));
  }
  function Pl(e) {
    for (e = e.child; e !== null;) {
      var t = e;
      switch (t.tag) {
        case 0:
        case 11:
        case 14:
        case 15:
          (jl(4, t, t.return), Pl(t));
          break;
        case 1:
          qt(t, t.return);
          var l = t.stateNode;
          (typeof l.componentWillUnmount == "function" && D2(t, t.return, l),
            Pl(t));
          break;
        case 27:
          An(t.stateNode);
        case 26:
        case 5:
          (qt(t, t.return), Pl(t));
          break;
        case 22:
          t.memoizedState === null && Pl(t);
          break;
        case 30:
          Pl(t);
          break;
        default:
          Pl(t);
      }
      e = e.sibling;
    }
  }
  function tl(e, t, l) {
    for (l = l && (t.subtreeFlags & 8772) !== 0, t = t.child; t !== null;) {
      var a = t.alternate,
        n = e,
        i = t,
        s = i.flags;
      switch (i.tag) {
        case 0:
        case 11:
        case 15:
          (tl(n, i, l), vn(4, i));
          break;
        case 1:
          if (
            (tl(n, i, l),
              (a = i),
              (n = a.stateNode),
              typeof n.componentDidMount == "function")
          )
            try {
              n.componentDidMount();
            } catch (N) {
              pe(a, a.return, N);
            }
          if (((a = i), (n = a.updateQueue), n !== null)) {
            var f = a.stateNode;
            try {
              var h = n.shared.hiddenCallbacks;
              if (h !== null)
                for (n.shared.hiddenCallbacks = null, n = 0; n < h.length; n++)
                  Ss(h[n], f);
            } catch (N) {
              pe(a, a.return, N);
            }
          }
          (l && s & 64 && O2(i), bn(i, i.return));
          break;
        case 27:
          q2(i);
        case 26:
        case 5:
          (tl(n, i, l), l && a === null && s & 4 && H2(i), bn(i, i.return));
          break;
        case 12:
          tl(n, i, l);
          break;
        case 31:
          (tl(n, i, l), l && s & 4 && k2(n, i));
          break;
        case 13:
          (tl(n, i, l), l && s & 4 && G2(n, i));
          break;
        case 22:
          (i.memoizedState === null && tl(n, i, l), bn(i, i.return));
          break;
        case 30:
          break;
        default:
          tl(n, i, l);
      }
      t = t.sibling;
    }
  }
  function tc(e, t) {
    var l = null;
    (e !== null &&
      e.memoizedState !== null &&
      e.memoizedState.cachePool !== null &&
      (l = e.memoizedState.cachePool.pool),
      (e = null),
      t.memoizedState !== null &&
      t.memoizedState.cachePool !== null &&
      (e = t.memoizedState.cachePool.pool),
      e !== l && (e != null && e.refCount++, l != null && un(l)));
  }
  function lc(e, t) {
    ((e = null),
      t.alternate !== null && (e = t.alternate.memoizedState.cache),
      (t = t.memoizedState.cache),
      t !== e && (t.refCount++, e != null && un(e)));
  }
  function Ot(e, t, l, a) {
    if (t.subtreeFlags & 10256)
      for (t = t.child; t !== null;) (Z2(e, t, l, a), (t = t.sibling));
  }
  function Z2(e, t, l, a) {
    var n = t.flags;
    switch (t.tag) {
      case 0:
      case 11:
      case 15:
        (Ot(e, t, l, a), n & 2048 && vn(9, t));
        break;
      case 1:
        Ot(e, t, l, a);
        break;
      case 3:
        (Ot(e, t, l, a),
          n & 2048 &&
          ((e = null),
            t.alternate !== null && (e = t.alternate.memoizedState.cache),
            (t = t.memoizedState.cache),
            t !== e && (t.refCount++, e != null && un(e))));
        break;
      case 12:
        if (n & 2048) {
          (Ot(e, t, l, a), (e = t.stateNode));
          try {
            var i = t.memoizedProps,
              s = i.id,
              f = i.onPostCommit;
            typeof f == "function" &&
              f(
                s,
                t.alternate === null ? "mount" : "update",
                e.passiveEffectDuration,
                -0,
              );
          } catch (h) {
            pe(t, t.return, h);
          }
        } else Ot(e, t, l, a);
        break;
      case 31:
        Ot(e, t, l, a);
        break;
      case 13:
        Ot(e, t, l, a);
        break;
      case 23:
        break;
      case 22:
        ((i = t.stateNode),
          (s = t.alternate),
          t.memoizedState !== null
            ? i._visibility & 2
              ? Ot(e, t, l, a)
              : jn(e, t)
            : i._visibility & 2
              ? Ot(e, t, l, a)
              : ((i._visibility |= 2),
                Ta(e, t, l, a, (t.subtreeFlags & 10256) !== 0 || !1)),
          n & 2048 && tc(s, t));
        break;
      case 24:
        (Ot(e, t, l, a), n & 2048 && lc(t.alternate, t));
        break;
      default:
        Ot(e, t, l, a);
    }
  }
  function Ta(e, t, l, a, n) {
    for (
      n = n && ((t.subtreeFlags & 10256) !== 0 || !1), t = t.child;
      t !== null;
    ) {
      var i = e,
        s = t,
        f = l,
        h = a,
        N = s.flags;
      switch (s.tag) {
        case 0:
        case 11:
        case 15:
          (Ta(i, s, f, h, n), vn(8, s));
          break;
        case 23:
          break;
        case 22:
          var A = s.stateNode;
          (s.memoizedState !== null
            ? A._visibility & 2
              ? Ta(i, s, f, h, n)
              : jn(i, s)
            : ((A._visibility |= 2), Ta(i, s, f, h, n)),
            n && N & 2048 && tc(s.alternate, s));
          break;
        case 24:
          (Ta(i, s, f, h, n), n && N & 2048 && lc(s.alternate, s));
          break;
        default:
          Ta(i, s, f, h, n);
      }
      t = t.sibling;
    }
  }
  function jn(e, t) {
    if (t.subtreeFlags & 10256)
      for (t = t.child; t !== null;) {
        var l = e,
          a = t,
          n = a.flags;
        switch (a.tag) {
          case 22:
            (jn(l, a), n & 2048 && tc(a.alternate, a));
            break;
          case 24:
            (jn(l, a), n & 2048 && lc(a.alternate, a));
            break;
          default:
            jn(l, a);
        }
        t = t.sibling;
      }
  }
  var Sn = 8192;
  function Aa(e, t, l) {
    if (e.subtreeFlags & Sn)
      for (e = e.child; e !== null;) (K2(e, t, l), (e = e.sibling));
  }
  function K2(e, t, l) {
    switch (e.tag) {
      case 26:
        (Aa(e, t, l),
          e.flags & Sn &&
          e.memoizedState !== null &&
          M3(l, Rt, e.memoizedState, e.memoizedProps));
        break;
      case 5:
        Aa(e, t, l);
        break;
      case 3:
      case 4:
        var a = Rt;
        ((Rt = F1(e.stateNode.containerInfo)), Aa(e, t, l), (Rt = a));
        break;
      case 22:
        e.memoizedState === null &&
          ((a = e.alternate),
            a !== null && a.memoizedState !== null
              ? ((a = Sn), (Sn = 16777216), Aa(e, t, l), (Sn = a))
              : Aa(e, t, l));
        break;
      default:
        Aa(e, t, l);
    }
  }
  function J2(e) {
    var t = e.alternate;
    if (t !== null && ((e = t.child), e !== null)) {
      t.child = null;
      do ((t = e.sibling), (e.sibling = null), (e = t));
      while (e !== null);
    }
  }
  function Nn(e) {
    var t = e.deletions;
    if ((e.flags & 16) !== 0) {
      if (t !== null)
        for (var l = 0; l < t.length; l++) {
          var a = t[l];
          ((Ye = a), W2(a, e));
        }
      J2(e);
    }
    if (e.subtreeFlags & 10256)
      for (e = e.child; e !== null;) ($2(e), (e = e.sibling));
  }
  function $2(e) {
    switch (e.tag) {
      case 0:
      case 11:
      case 15:
        (Nn(e), e.flags & 2048 && jl(9, e, e.return));
        break;
      case 3:
        Nn(e);
        break;
      case 12:
        Nn(e);
        break;
      case 22:
        var t = e.stateNode;
        e.memoizedState !== null &&
          t._visibility & 2 &&
          (e.return === null || e.return.tag !== 13)
          ? ((t._visibility &= -3), B1(e))
          : Nn(e);
        break;
      default:
        Nn(e);
    }
  }
  function B1(e) {
    var t = e.deletions;
    if ((e.flags & 16) !== 0) {
      if (t !== null)
        for (var l = 0; l < t.length; l++) {
          var a = t[l];
          ((Ye = a), W2(a, e));
        }
      J2(e);
    }
    for (e = e.child; e !== null;) {
      switch (((t = e), t.tag)) {
        case 0:
        case 11:
        case 15:
          (jl(8, t, t.return), B1(t));
          break;
        case 22:
          ((l = t.stateNode),
            l._visibility & 2 && ((l._visibility &= -3), B1(t)));
          break;
        default:
          B1(t);
      }
      e = e.sibling;
    }
  }
  function W2(e, t) {
    for (; Ye !== null;) {
      var l = Ye;
      switch (l.tag) {
        case 0:
        case 11:
        case 15:
          jl(8, l, t);
          break;
        case 23:
        case 22:
          if (l.memoizedState !== null && l.memoizedState.cachePool !== null) {
            var a = l.memoizedState.cachePool.pool;
            a != null && a.refCount++;
          }
          break;
        case 24:
          un(l.memoizedState.cache);
      }
      if (((a = l.child), a !== null)) ((a.return = l), (Ye = a));
      else
        e: for (l = e; Ye !== null;) {
          a = Ye;
          var n = a.sibling,
            i = a.return;
          if ((V2(a), a === l)) {
            Ye = null;
            break e;
          }
          if (n !== null) {
            ((n.return = i), (Ye = n));
            break e;
          }
          Ye = i;
        }
    }
  }
  var k4 = {
    getCacheForType: function (e) {
      var t = Qe(He),
        l = t.data.get(e);
      return (l === void 0 && ((l = e()), t.data.set(e, l)), l);
    },
    cacheSignal: function () {
      return Qe(He).controller.signal;
    },
  },
    G4 = typeof WeakMap == "function" ? WeakMap : Map,
    de = 0,
    Ne = null,
    ie = null,
    ce = 0,
    he = 0,
    pt = null,
    Sl = !1,
    _a = !1,
    ac = !1,
    ll = 0,
    _e = 0,
    Nl = 0,
    ea = 0,
    nc = 0,
    xt = 0,
    Ca = 0,
    zn = null,
    it = null,
    ic = !1,
    L1 = 0,
    F2 = 0,
    V1 = 1 / 0,
    Y1 = null,
    zl = null,
    Le = 0,
    wl = null,
    Ra = null,
    al = 0,
    uc = 0,
    cc = null,
    I2 = null,
    wn = 0,
    sc = null;
  function gt() {
    return (de & 2) !== 0 && ce !== 0 ? ce & -ce : _.T !== null ? hc() : h0();
  }
  function P2() {
    if (xt === 0)
      if ((ce & 536870912) === 0 || re) {
        var e = $n;
        (($n <<= 1), ($n & 3932160) === 0 && ($n = 262144), (xt = e));
      } else xt = 536870912;
    return ((e = mt.current), e !== null && (e.flags |= 32), xt);
  }
  function ut(e, t, l) {
    (((e === Ne && (he === 2 || he === 9)) || e.cancelPendingCommit !== null) &&
      (Oa(e, 0), El(e, ce, xt, !1)),
      Qa(e, l),
      ((de & 2) === 0 || e !== Ne) &&
      (e === Ne &&
        ((de & 2) === 0 && (ea |= l), _e === 4 && El(e, ce, xt, !1)),
        Bt(e)));
  }
  function er(e, t, l) {
    if ((de & 6) !== 0) throw Error(o(327));
    var a = (!l && (t & 127) === 0 && (t & e.expiredLanes) === 0) || Xa(e, t),
      n = a ? Z4(e, t) : oc(e, t, !0),
      i = a;
    do {
      if (n === 0) {
        _a && !a && El(e, t, 0, !1);
        break;
      } else {
        if (((l = e.current.alternate), i && !X4(l))) {
          ((n = oc(e, t, !1)), (i = !1));
          continue;
        }
        if (n === 2) {
          if (((i = t), e.errorRecoveryDisabledLanes & i)) var s = 0;
          else
            ((s = e.pendingLanes & -536870913),
              (s = s !== 0 ? s : s & 536870912 ? 536870912 : 0));
          if (s !== 0) {
            t = s;
            e: {
              var f = e;
              n = zn;
              var h = f.current.memoizedState.isDehydrated;
              if ((h && (Oa(f, s).flags |= 256), (s = oc(f, s, !1)), s !== 2)) {
                if (ac && !h) {
                  ((f.errorRecoveryDisabledLanes |= i), (ea |= i), (n = 4));
                  break e;
                }
                ((i = it),
                  (it = n),
                  i !== null &&
                  (it === null ? (it = i) : it.push.apply(it, i)));
              }
              n = s;
            }
            if (((i = !1), n !== 2)) continue;
          }
        }
        if (n === 1) {
          (Oa(e, 0), El(e, t, 0, !0));
          break;
        }
        e: {
          switch (((a = e), (i = n), i)) {
            case 0:
            case 1:
              throw Error(o(345));
            case 4:
              if ((t & 4194048) !== t) break;
            case 6:
              El(a, t, xt, !Sl);
              break e;
            case 2:
              it = null;
              break;
            case 3:
            case 5:
              break;
            default:
              throw Error(o(329));
          }
          if ((t & 62914560) === t && ((n = L1 + 300 - st()), 10 < n)) {
            if ((El(a, t, xt, !Sl), Fn(a, 0, !0) !== 0)) break e;
            ((al = t),
              (a.timeoutHandle = Cr(
                tr.bind(
                  null,
                  a,
                  l,
                  it,
                  Y1,
                  ic,
                  t,
                  xt,
                  ea,
                  Ca,
                  Sl,
                  i,
                  "Throttled",
                  -0,
                  0,
                ),
                n,
              )));
            break e;
          }
          tr(a, l, it, Y1, ic, t, xt, ea, Ca, Sl, i, null, -0, 0);
        }
      }
      break;
    } while (!0);
    Bt(e);
  }
  function tr(e, t, l, a, n, i, s, f, h, N, A, O, z, E) {
    if (
      ((e.timeoutHandle = -1),
        (O = t.subtreeFlags),
        O & 8192 || (O & 16785408) === 16785408)
    ) {
      ((O = {
        stylesheets: null,
        count: 0,
        imgCount: 0,
        imgBytes: 0,
        suspenseyImages: [],
        waitingForImages: !0,
        waitingForViewTransition: !1,
        unsuspend: kt,
      }),
        K2(t, i, O));
      var L =
        (i & 62914560) === i ? L1 - st() : (i & 4194048) === i ? F2 - st() : 0;
      if (((L = T3(O, L)), L !== null)) {
        ((al = i),
          (e.cancelPendingCommit = L(
            rr.bind(null, e, t, i, l, a, n, s, f, h, A, O, null, z, E),
          )),
          El(e, i, s, !N));
        return;
      }
    }
    rr(e, t, i, l, a, n, s, f, h);
  }
  function X4(e) {
    for (var t = e; ;) {
      var l = t.tag;
      if (
        (l === 0 || l === 11 || l === 15) &&
        t.flags & 16384 &&
        ((l = t.updateQueue), l !== null && ((l = l.stores), l !== null))
      )
        for (var a = 0; a < l.length; a++) {
          var n = l[a],
            i = n.getSnapshot;
          n = n.value;
          try {
            if (!ft(i(), n)) return !1;
          } catch {
            return !1;
          }
        }
      if (((l = t.child), t.subtreeFlags & 16384 && l !== null))
        ((l.return = t), (t = l));
      else {
        if (t === e) break;
        for (; t.sibling === null;) {
          if (t.return === null || t.return === e) return !0;
          t = t.return;
        }
        ((t.sibling.return = t.return), (t = t.sibling));
      }
    }
    return !0;
  }
  function El(e, t, l, a) {
    ((t &= ~nc),
      (t &= ~ea),
      (e.suspendedLanes |= t),
      (e.pingedLanes &= ~t),
      a && (e.warmLanes |= t),
      (a = e.expirationTimes));
    for (var n = t; 0 < n;) {
      var i = 31 - ot(n),
        s = 1 << i;
      ((a[i] = -1), (n &= ~s));
    }
    l !== 0 && f0(e, l, t);
  }
  function k1() {
    return (de & 6) === 0 ? (En(0), !1) : !0;
  }
  function rc() {
    if (ie !== null) {
      if (he === 0) var e = ie.return;
      else ((e = ie), (Zt = Ql = null), wu(e), (Na = null), (sn = 0), (e = ie));
      for (; e !== null;) (R2(e.alternate, e), (e = e.return));
      ie = null;
    }
  }
  function Oa(e, t) {
    var l = e.timeoutHandle;
    (l !== -1 && ((e.timeoutHandle = -1), o3(l)),
      (l = e.cancelPendingCommit),
      l !== null && ((e.cancelPendingCommit = null), l()),
      (al = 0),
      rc(),
      (Ne = e),
      (ie = l = Xt(e.current, null)),
      (ce = t),
      (he = 0),
      (pt = null),
      (Sl = !1),
      (_a = Xa(e, t)),
      (ac = !1),
      (Ca = xt = nc = ea = Nl = _e = 0),
      (it = zn = null),
      (ic = !1),
      (t & 8) !== 0 && (t |= t & 32));
    var a = e.entangledLanes;
    if (a !== 0)
      for (e = e.entanglements, a &= t; 0 < a;) {
        var n = 31 - ot(a),
          i = 1 << n;
        ((t |= e[n]), (a &= ~i));
      }
    return ((ll = t), r1(), l);
  }
  function lr(e, t) {
    ((te = null),
      (_.H = xn),
      t === Sa || t === g1
        ? ((t = ys()), (he = 3))
        : t === mu
          ? ((t = ys()), (he = 4))
          : (he =
            t === Yu
              ? 8
              : t !== null &&
                typeof t == "object" &&
                typeof t.then == "function"
                ? 6
                : 1),
      (pt = t),
      ie === null && ((_e = 1), C1(e, St(t, e.current))));
  }
  function ar() {
    var e = mt.current;
    return e === null
      ? !0
      : (ce & 4194048) === ce
        ? Et === null
        : (ce & 62914560) === ce || (ce & 536870912) !== 0
          ? e === Et
          : !1;
  }
  function nr() {
    var e = _.H;
    return ((_.H = xn), e === null ? xn : e);
  }
  function ir() {
    var e = _.A;
    return ((_.A = k4), e);
  }
  function G1() {
    ((_e = 4),
      Sl || ((ce & 4194048) !== ce && mt.current !== null) || (_a = !0),
      ((Nl & 134217727) === 0 && (ea & 134217727) === 0) ||
      Ne === null ||
      El(Ne, ce, xt, !1));
  }
  function oc(e, t, l) {
    var a = de;
    de |= 2;
    var n = nr(),
      i = ir();
    ((Ne !== e || ce !== t) && ((Y1 = null), Oa(e, t)), (t = !1));
    var s = _e;
    e: do
      try {
        if (he !== 0 && ie !== null) {
          var f = ie,
            h = pt;
          switch (he) {
            case 8:
              (rc(), (s = 6));
              break e;
            case 3:
            case 2:
            case 9:
            case 6:
              mt.current === null && (t = !0);
              var N = he;
              if (((he = 0), (pt = null), Da(e, f, h, N), l && _a)) {
                s = 0;
                break e;
              }
              break;
            default:
              ((N = he), (he = 0), (pt = null), Da(e, f, h, N));
          }
        }
        (Q4(), (s = _e));
        break;
      } catch (A) {
        lr(e, A);
      }
    while (!0);
    return (
      t && e.shellSuspendCounter++,
      (Zt = Ql = null),
      (de = a),
      (_.H = n),
      (_.A = i),
      ie === null && ((Ne = null), (ce = 0), r1()),
      s
    );
  }
  function Q4() {
    for (; ie !== null;) ur(ie);
  }
  function Z4(e, t) {
    var l = de;
    de |= 2;
    var a = nr(),
      n = ir();
    Ne !== e || ce !== t
      ? ((Y1 = null), (V1 = st() + 500), Oa(e, t))
      : (_a = Xa(e, t));
    e: do
      try {
        if (he !== 0 && ie !== null) {
          t = ie;
          var i = pt;
          t: switch (he) {
            case 1:
              ((he = 0), (pt = null), Da(e, t, i, 1));
              break;
            case 2:
            case 9:
              if (xs(i)) {
                ((he = 0), (pt = null), cr(t));
                break;
              }
              ((t = function () {
                ((he !== 2 && he !== 9) || Ne !== e || (he = 7), Bt(e));
              }),
                i.then(t, t));
              break e;
            case 3:
              he = 7;
              break e;
            case 4:
              he = 5;
              break e;
            case 7:
              xs(i)
                ? ((he = 0), (pt = null), cr(t))
                : ((he = 0), (pt = null), Da(e, t, i, 7));
              break;
            case 5:
              var s = null;
              switch (ie.tag) {
                case 26:
                  s = ie.memoizedState;
                case 5:
                case 27:
                  var f = ie;
                  if (s ? Zr(s) : f.stateNode.complete) {
                    ((he = 0), (pt = null));
                    var h = f.sibling;
                    if (h !== null) ie = h;
                    else {
                      var N = f.return;
                      N !== null ? ((ie = N), X1(N)) : (ie = null);
                    }
                    break t;
                  }
              }
              ((he = 0), (pt = null), Da(e, t, i, 5));
              break;
            case 6:
              ((he = 0), (pt = null), Da(e, t, i, 6));
              break;
            case 8:
              (rc(), (_e = 6));
              break e;
            default:
              throw Error(o(462));
          }
        }
        K4();
        break;
      } catch (A) {
        lr(e, A);
      }
    while (!0);
    return (
      (Zt = Ql = null),
      (_.H = a),
      (_.A = n),
      (de = l),
      ie !== null ? 0 : ((Ne = null), (ce = 0), r1(), _e)
    );
  }
  function K4() {
    for (; ie !== null && !xf();) ur(ie);
  }
  function ur(e) {
    var t = _2(e.alternate, e, ll);
    ((e.memoizedProps = e.pendingProps), t === null ? X1(e) : (ie = t));
  }
  function cr(e) {
    var t = e,
      l = t.alternate;
    switch (t.tag) {
      case 15:
      case 0:
        t = z2(l, t, t.pendingProps, t.type, void 0, ce);
        break;
      case 11:
        t = z2(l, t, t.pendingProps, t.type.render, t.ref, ce);
        break;
      case 5:
        wu(t);
      default:
        (R2(l, t), (t = ie = is(t, ll)), (t = _2(l, t, ll)));
    }
    ((e.memoizedProps = e.pendingProps), t === null ? X1(e) : (ie = t));
  }
  function Da(e, t, l, a) {
    ((Zt = Ql = null), wu(t), (Na = null), (sn = 0));
    var n = t.return;
    try {
      if (H4(e, n, t, l, ce)) {
        ((_e = 1), C1(e, St(l, e.current)), (ie = null));
        return;
      }
    } catch (i) {
      if (n !== null) throw ((ie = n), i);
      ((_e = 1), C1(e, St(l, e.current)), (ie = null));
      return;
    }
    t.flags & 32768
      ? (re || a === 1
        ? (e = !0)
        : _a || (ce & 536870912) !== 0
          ? (e = !1)
          : ((Sl = e = !0),
            (a === 2 || a === 9 || a === 3 || a === 6) &&
            ((a = mt.current),
              a !== null && a.tag === 13 && (a.flags |= 16384))),
        sr(t, e))
      : X1(t);
  }
  function X1(e) {
    var t = e;
    do {
      if ((t.flags & 32768) !== 0) {
        sr(t, Sl);
        return;
      }
      e = t.return;
      var l = B4(t.alternate, t, ll);
      if (l !== null) {
        ie = l;
        return;
      }
      if (((t = t.sibling), t !== null)) {
        ie = t;
        return;
      }
      ie = t = e;
    } while (t !== null);
    _e === 0 && (_e = 5);
  }
  function sr(e, t) {
    do {
      var l = L4(e.alternate, e);
      if (l !== null) {
        ((l.flags &= 32767), (ie = l));
        return;
      }
      if (
        ((l = e.return),
          l !== null &&
          ((l.flags |= 32768), (l.subtreeFlags = 0), (l.deletions = null)),
          !t && ((e = e.sibling), e !== null))
      ) {
        ie = e;
        return;
      }
      ie = e = l;
    } while (e !== null);
    ((_e = 6), (ie = null));
  }
  function rr(e, t, l, a, n, i, s, f, h) {
    e.cancelPendingCommit = null;
    do Q1();
    while (Le !== 0);
    if ((de & 6) !== 0) throw Error(o(327));
    if (t !== null) {
      if (t === e.current) throw Error(o(177));
      if (
        ((i = t.lanes | t.childLanes),
          (i |= Ii),
          Ef(e, l, i, s, f, h),
          e === Ne && ((ie = Ne = null), (ce = 0)),
          (Ra = t),
          (wl = e),
          (al = l),
          (uc = i),
          (cc = n),
          (I2 = a),
          (t.subtreeFlags & 10256) !== 0 || (t.flags & 10256) !== 0
            ? ((e.callbackNode = null),
              (e.callbackPriority = 0),
              F4(Kn, function () {
                return (hr(), null);
              }))
            : ((e.callbackNode = null), (e.callbackPriority = 0)),
          (a = (t.flags & 13878) !== 0),
          (t.subtreeFlags & 13878) !== 0 || a)
      ) {
        ((a = _.T), (_.T = null), (n = q.p), (q.p = 2), (s = de), (de |= 4));
        try {
          V4(e, t, l);
        } finally {
          ((de = s), (q.p = n), (_.T = a));
        }
      }
      ((Le = 1), or(), fr(), dr());
    }
  }
  function or() {
    if (Le === 1) {
      Le = 0;
      var e = wl,
        t = Ra,
        l = (t.flags & 13878) !== 0;
      if ((t.subtreeFlags & 13878) !== 0 || l) {
        ((l = _.T), (_.T = null));
        var a = q.p;
        q.p = 2;
        var n = de;
        de |= 4;
        try {
          X2(t, e);
          var i = Sc,
            s = W0(e.containerInfo),
            f = i.focusedElem,
            h = i.selectionRange;
          if (
            s !== f &&
            f &&
            f.ownerDocument &&
            $0(f.ownerDocument.documentElement, f)
          ) {
            if (h !== null && Ki(f)) {
              var N = h.start,
                A = h.end;
              if ((A === void 0 && (A = N), "selectionStart" in f))
                ((f.selectionStart = N),
                  (f.selectionEnd = Math.min(A, f.value.length)));
              else {
                var O = f.ownerDocument || document,
                  z = (O && O.defaultView) || window;
                if (z.getSelection) {
                  var E = z.getSelection(),
                    L = f.textContent.length,
                    $ = Math.min(h.start, L),
                    je = h.end === void 0 ? $ : Math.min(h.end, L);
                  !E.extend && $ > je && ((s = je), (je = $), ($ = s));
                  var v = J0(f, $),
                    x = J0(f, je);
                  if (
                    v &&
                    x &&
                    (E.rangeCount !== 1 ||
                      E.anchorNode !== v.node ||
                      E.anchorOffset !== v.offset ||
                      E.focusNode !== x.node ||
                      E.focusOffset !== x.offset)
                  ) {
                    var S = O.createRange();
                    (S.setStart(v.node, v.offset),
                      E.removeAllRanges(),
                      $ > je
                        ? (E.addRange(S), E.extend(x.node, x.offset))
                        : (S.setEnd(x.node, x.offset), E.addRange(S)));
                  }
                }
              }
            }
            for (O = [], E = f; (E = E.parentNode);)
              E.nodeType === 1 &&
                O.push({ element: E, left: E.scrollLeft, top: E.scrollTop });
            for (
              typeof f.focus == "function" && f.focus(), f = 0;
              f < O.length;
              f++
            ) {
              var R = O[f];
              ((R.element.scrollLeft = R.left), (R.element.scrollTop = R.top));
            }
          }
          ((ai = !!jc), (Sc = jc = null));
        } finally {
          ((de = n), (q.p = a), (_.T = l));
        }
      }
      ((e.current = t), (Le = 2));
    }
  }
  function fr() {
    if (Le === 2) {
      Le = 0;
      var e = wl,
        t = Ra,
        l = (t.flags & 8772) !== 0;
      if ((t.subtreeFlags & 8772) !== 0 || l) {
        ((l = _.T), (_.T = null));
        var a = q.p;
        q.p = 2;
        var n = de;
        de |= 4;
        try {
          L2(e, t.alternate, t);
        } finally {
          ((de = n), (q.p = a), (_.T = l));
        }
      }
      Le = 3;
    }
  }
  function dr() {
    if (Le === 4 || Le === 3) {
      ((Le = 0), gf());
      var e = wl,
        t = Ra,
        l = al,
        a = I2;
      (t.subtreeFlags & 10256) !== 0 || (t.flags & 10256) !== 0
        ? (Le = 5)
        : ((Le = 0), (Ra = wl = null), mr(e, e.pendingLanes));
      var n = e.pendingLanes;
      if (
        (n === 0 && (zl = null),
          Ti(l),
          (t = t.stateNode),
          rt && typeof rt.onCommitFiberRoot == "function")
      )
        try {
          rt.onCommitFiberRoot(Ga, t, void 0, (t.current.flags & 128) === 128);
        } catch { }
      if (a !== null) {
        ((t = _.T), (n = q.p), (q.p = 2), (_.T = null));
        try {
          for (var i = e.onRecoverableError, s = 0; s < a.length; s++) {
            var f = a[s];
            i(f.value, { componentStack: f.stack });
          }
        } finally {
          ((_.T = t), (q.p = n));
        }
      }
      ((al & 3) !== 0 && Q1(),
        Bt(e),
        (n = e.pendingLanes),
        (l & 261930) !== 0 && (n & 42) !== 0
          ? e === sc
            ? wn++
            : ((wn = 0), (sc = e))
          : (wn = 0),
        En(0));
    }
  }
  function mr(e, t) {
    (e.pooledCacheLanes &= t) === 0 &&
      ((t = e.pooledCache), t != null && ((e.pooledCache = null), un(t)));
  }
  function Q1() {
    return (or(), fr(), dr(), hr());
  }
  function hr() {
    if (Le !== 5) return !1;
    var e = wl,
      t = uc;
    uc = 0;
    var l = Ti(al),
      a = _.T,
      n = q.p;
    try {
      ((q.p = 32 > l ? 32 : l), (_.T = null), (l = cc), (cc = null));
      var i = wl,
        s = al;
      if (((Le = 0), (Ra = wl = null), (al = 0), (de & 6) !== 0))
        throw Error(o(331));
      var f = de;
      if (
        ((de |= 4),
          $2(i.current),
          Z2(i, i.current, s, l),
          (de = f),
          En(0, !1),
          rt && typeof rt.onPostCommitFiberRoot == "function")
      )
        try {
          rt.onPostCommitFiberRoot(Ga, i);
        } catch { }
      return !0;
    } finally {
      ((q.p = n), (_.T = a), mr(e, t));
    }
  }
  function pr(e, t, l) {
    ((t = St(l, t)),
      (t = Vu(e.stateNode, t, 2)),
      (e = yl(e, t, 2)),
      e !== null && (Qa(e, 2), Bt(e)));
  }
  function pe(e, t, l) {
    if (e.tag === 3) pr(e, e, l);
    else
      for (; t !== null;) {
        if (t.tag === 3) {
          pr(t, e, l);
          break;
        } else if (t.tag === 1) {
          var a = t.stateNode;
          if (
            typeof t.type.getDerivedStateFromError == "function" ||
            (typeof a.componentDidCatch == "function" &&
              (zl === null || !zl.has(a)))
          ) {
            ((e = St(l, e)),
              (l = x2(2)),
              (a = yl(t, l, 2)),
              a !== null && (g2(l, a, t, e), Qa(a, 2), Bt(a)));
            break;
          }
        }
        t = t.return;
      }
  }
  function fc(e, t, l) {
    var a = e.pingCache;
    if (a === null) {
      a = e.pingCache = new G4();
      var n = new Set();
      a.set(t, n);
    } else ((n = a.get(t)), n === void 0 && ((n = new Set()), a.set(t, n)));
    n.has(l) ||
      ((ac = !0), n.add(l), (e = J4.bind(null, e, t, l)), t.then(e, e));
  }
  function J4(e, t, l) {
    var a = e.pingCache;
    (a !== null && a.delete(t),
      (e.pingedLanes |= e.suspendedLanes & l),
      (e.warmLanes &= ~l),
      Ne === e &&
      (ce & l) === l &&
      (_e === 4 || (_e === 3 && (ce & 62914560) === ce && 300 > st() - L1)
        ? (de & 2) === 0 && Oa(e, 0)
        : (nc |= l),
        Ca === ce && (Ca = 0)),
      Bt(e));
  }
  function xr(e, t) {
    (t === 0 && (t = o0()), (e = kl(e, t)), e !== null && (Qa(e, t), Bt(e)));
  }
  function $4(e) {
    var t = e.memoizedState,
      l = 0;
    (t !== null && (l = t.retryLane), xr(e, l));
  }
  function W4(e, t) {
    var l = 0;
    switch (e.tag) {
      case 31:
      case 13:
        var a = e.stateNode,
          n = e.memoizedState;
        n !== null && (l = n.retryLane);
        break;
      case 19:
        a = e.stateNode;
        break;
      case 22:
        a = e.stateNode._retryCache;
        break;
      default:
        throw Error(o(314));
    }
    (a !== null && a.delete(t), xr(e, l));
  }
  function F4(e, t) {
    return zi(e, t);
  }
  var Z1 = null,
    Ha = null,
    dc = !1,
    K1 = !1,
    mc = !1,
    Ml = 0;
  function Bt(e) {
    (e !== Ha &&
      e.next === null &&
      (Ha === null ? (Z1 = Ha = e) : (Ha = Ha.next = e)),
      (K1 = !0),
      dc || ((dc = !0), P4()));
  }
  function En(e, t) {
    if (!mc && K1) {
      mc = !0;
      do
        for (var l = !1, a = Z1; a !== null;) {
          if (e !== 0) {
            var n = a.pendingLanes;
            if (n === 0) var i = 0;
            else {
              var s = a.suspendedLanes,
                f = a.pingedLanes;
              ((i = (1 << (31 - ot(42 | e) + 1)) - 1),
                (i &= n & ~(s & ~f)),
                (i = i & 201326741 ? (i & 201326741) | 1 : i ? i | 2 : 0));
            }
            i !== 0 && ((l = !0), br(a, i));
          } else
            ((i = ce),
              (i = Fn(
                a,
                a === Ne ? i : 0,
                a.cancelPendingCommit !== null || a.timeoutHandle !== -1,
              )),
              (i & 3) === 0 || Xa(a, i) || ((l = !0), br(a, i)));
          a = a.next;
        }
      while (l);
      mc = !1;
    }
  }
  function I4() {
    gr();
  }
  function gr() {
    K1 = dc = !1;
    var e = 0;
    Ml !== 0 && r3() && (e = Ml);
    for (var t = st(), l = null, a = Z1; a !== null;) {
      var n = a.next,
        i = yr(a, t);
      (i === 0
        ? ((a.next = null),
          l === null ? (Z1 = n) : (l.next = n),
          n === null && (Ha = l))
        : ((l = a), (e !== 0 || (i & 3) !== 0) && (K1 = !0)),
        (a = n));
    }
    ((Le !== 0 && Le !== 5) || En(e), Ml !== 0 && (Ml = 0));
  }
  function yr(e, t) {
    for (
      var l = e.suspendedLanes,
      a = e.pingedLanes,
      n = e.expirationTimes,
      i = e.pendingLanes & -62914561;
      0 < i;
    ) {
      var s = 31 - ot(i),
        f = 1 << s,
        h = n[s];
      (h === -1
        ? ((f & l) === 0 || (f & a) !== 0) && (n[s] = wf(f, t))
        : h <= t && (e.expiredLanes |= f),
        (i &= ~f));
    }
    if (
      ((t = Ne),
        (l = ce),
        (l = Fn(
          e,
          e === t ? l : 0,
          e.cancelPendingCommit !== null || e.timeoutHandle !== -1,
        )),
        (a = e.callbackNode),
        l === 0 ||
        (e === t && (he === 2 || he === 9)) ||
        e.cancelPendingCommit !== null)
    )
      return (
        a !== null && a !== null && wi(a),
        (e.callbackNode = null),
        (e.callbackPriority = 0)
      );
    if ((l & 3) === 0 || Xa(e, l)) {
      if (((t = l & -l), t === e.callbackPriority)) return t;
      switch ((a !== null && wi(a), Ti(l))) {
        case 2:
        case 8:
          l = s0;
          break;
        case 32:
          l = Kn;
          break;
        case 268435456:
          l = r0;
          break;
        default:
          l = Kn;
      }
      return (
        (a = vr.bind(null, e)),
        (l = zi(l, a)),
        (e.callbackPriority = t),
        (e.callbackNode = l),
        t
      );
    }
    return (
      a !== null && a !== null && wi(a),
      (e.callbackPriority = 2),
      (e.callbackNode = null),
      2
    );
  }
  function vr(e, t) {
    if (Le !== 0 && Le !== 5)
      return ((e.callbackNode = null), (e.callbackPriority = 0), null);
    var l = e.callbackNode;
    if (Q1() && e.callbackNode !== l) return null;
    var a = ce;
    return (
      (a = Fn(
        e,
        e === Ne ? a : 0,
        e.cancelPendingCommit !== null || e.timeoutHandle !== -1,
      )),
      a === 0
        ? null
        : (er(e, a, t),
          yr(e, st()),
          e.callbackNode != null && e.callbackNode === l
            ? vr.bind(null, e)
            : null)
    );
  }
  function br(e, t) {
    if (Q1()) return null;
    er(e, t, !0);
  }
  function P4() {
    f3(function () {
      (de & 6) !== 0 ? zi(c0, I4) : gr();
    });
  }
  function hc() {
    if (Ml === 0) {
      var e = ba;
      (e === 0 && ((e = Jn), (Jn <<= 1), (Jn & 261888) === 0 && (Jn = 256)),
        (Ml = e));
    }
    return Ml;
  }
  function jr(e) {
    return e == null || typeof e == "symbol" || typeof e == "boolean"
      ? null
      : typeof e == "function"
        ? e
        : t1("" + e);
  }
  function Sr(e, t) {
    var l = t.ownerDocument.createElement("input");
    return (
      (l.name = t.name),
      (l.value = t.value),
      e.id && l.setAttribute("form", e.id),
      t.parentNode.insertBefore(l, t),
      (e = new FormData(e)),
      l.parentNode.removeChild(l),
      e
    );
  }
  function e3(e, t, l, a, n) {
    if (t === "submit" && l && l.stateNode === n) {
      var i = jr((n[et] || null).action),
        s = a.submitter;
      s &&
        ((t = (t = s[et] || null)
          ? jr(t.formAction)
          : s.getAttribute("formAction")),
          t !== null && ((i = t), (s = null)));
      var f = new i1("action", "action", null, a, n);
      e.push({
        event: f,
        listeners: [
          {
            instance: null,
            listener: function () {
              if (a.defaultPrevented) {
                if (Ml !== 0) {
                  var h = s ? Sr(n, s) : new FormData(n);
                  Du(
                    l,
                    { pending: !0, data: h, method: n.method, action: i },
                    null,
                    h,
                  );
                }
              } else
                typeof i == "function" &&
                  (f.preventDefault(),
                    (h = s ? Sr(n, s) : new FormData(n)),
                    Du(
                      l,
                      { pending: !0, data: h, method: n.method, action: i },
                      i,
                      h,
                    ));
            },
            currentTarget: n,
          },
        ],
      });
    }
  }
  for (var pc = 0; pc < Fi.length; pc++) {
    var xc = Fi[pc],
      t3 = xc.toLowerCase(),
      l3 = xc[0].toUpperCase() + xc.slice(1);
    Ct(t3, "on" + l3);
  }
  (Ct(P0, "onAnimationEnd"),
    Ct(es, "onAnimationIteration"),
    Ct(ts, "onAnimationStart"),
    Ct("dblclick", "onDoubleClick"),
    Ct("focusin", "onFocus"),
    Ct("focusout", "onBlur"),
    Ct(y4, "onTransitionRun"),
    Ct(v4, "onTransitionStart"),
    Ct(b4, "onTransitionCancel"),
    Ct(ls, "onTransitionEnd"),
    ua("onMouseEnter", ["mouseout", "mouseover"]),
    ua("onMouseLeave", ["mouseout", "mouseover"]),
    ua("onPointerEnter", ["pointerout", "pointerover"]),
    ua("onPointerLeave", ["pointerout", "pointerover"]),
    Bl(
      "onChange",
      "change click focusin focusout input keydown keyup selectionchange".split(
        " ",
      ),
    ),
    Bl(
      "onSelect",
      "focusout contextmenu dragend focusin keydown keyup mousedown mouseup selectionchange".split(
        " ",
      ),
    ),
    Bl("onBeforeInput", ["compositionend", "keypress", "textInput", "paste"]),
    Bl(
      "onCompositionEnd",
      "compositionend focusout keydown keypress keyup mousedown".split(" "),
    ),
    Bl(
      "onCompositionStart",
      "compositionstart focusout keydown keypress keyup mousedown".split(" "),
    ),
    Bl(
      "onCompositionUpdate",
      "compositionupdate focusout keydown keypress keyup mousedown".split(" "),
    ));
  var Mn =
    "abort canplay canplaythrough durationchange emptied encrypted ended error loadeddata loadedmetadata loadstart pause play playing progress ratechange resize seeked seeking stalled suspend timeupdate volumechange waiting".split(
      " ",
    ),
    a3 = new Set(
      "beforetoggle cancel close invalid load scroll scrollend toggle"
        .split(" ")
        .concat(Mn),
    );
  function Nr(e, t) {
    t = (t & 4) !== 0;
    for (var l = 0; l < e.length; l++) {
      var a = e[l],
        n = a.event;
      a = a.listeners;
      e: {
        var i = void 0;
        if (t)
          for (var s = a.length - 1; 0 <= s; s--) {
            var f = a[s],
              h = f.instance,
              N = f.currentTarget;
            if (((f = f.listener), h !== i && n.isPropagationStopped()))
              break e;
            ((i = f), (n.currentTarget = N));
            try {
              i(n);
            } catch (A) {
              s1(A);
            }
            ((n.currentTarget = null), (i = h));
          }
        else
          for (s = 0; s < a.length; s++) {
            if (
              ((f = a[s]),
                (h = f.instance),
                (N = f.currentTarget),
                (f = f.listener),
                h !== i && n.isPropagationStopped())
            )
              break e;
            ((i = f), (n.currentTarget = N));
            try {
              i(n);
            } catch (A) {
              s1(A);
            }
            ((n.currentTarget = null), (i = h));
          }
      }
    }
  }
  function ue(e, t) {
    var l = t[Ai];
    l === void 0 && (l = t[Ai] = new Set());
    var a = e + "__bubble";
    l.has(a) || (zr(t, e, 2, !1), l.add(a));
  }
  function gc(e, t, l) {
    var a = 0;
    (t && (a |= 4), zr(l, e, a, t));
  }
  var J1 = "_reactListening" + Math.random().toString(36).slice(2);
  function yc(e) {
    if (!e[J1]) {
      ((e[J1] = !0),
        g0.forEach(function (l) {
          l !== "selectionchange" && (a3.has(l) || gc(l, !1, e), gc(l, !0, e));
        }));
      var t = e.nodeType === 9 ? e : e.ownerDocument;
      t === null || t[J1] || ((t[J1] = !0), gc("selectionchange", !1, t));
    }
  }
  function zr(e, t, l, a) {
    switch (Pr(t)) {
      case 2:
        var n = C3;
        break;
      case 8:
        n = R3;
        break;
      default:
        n = Oc;
    }
    ((l = n.bind(null, t, l, e)),
      (n = void 0),
      !Bi ||
      (t !== "touchstart" && t !== "touchmove" && t !== "wheel") ||
      (n = !0),
      a
        ? n !== void 0
          ? e.addEventListener(t, l, { capture: !0, passive: n })
          : e.addEventListener(t, l, !0)
        : n !== void 0
          ? e.addEventListener(t, l, { passive: n })
          : e.addEventListener(t, l, !1));
  }
  function vc(e, t, l, a, n) {
    var i = a;
    if ((t & 1) === 0 && (t & 2) === 0 && a !== null)
      e: for (; ;) {
        if (a === null) return;
        var s = a.tag;
        if (s === 3 || s === 4) {
          var f = a.stateNode.containerInfo;
          if (f === n) break;
          if (s === 4)
            for (s = a.return; s !== null;) {
              var h = s.tag;
              if ((h === 3 || h === 4) && s.stateNode.containerInfo === n)
                return;
              s = s.return;
            }
          for (; f !== null;) {
            if (((s = aa(f)), s === null)) return;
            if (((h = s.tag), h === 5 || h === 6 || h === 26 || h === 27)) {
              a = i = s;
              continue e;
            }
            f = f.parentNode;
          }
        }
        a = a.return;
      }
    A0(function () {
      var N = i,
        A = Ui(l),
        O = [];
      e: {
        var z = as.get(e);
        if (z !== void 0) {
          var E = i1,
            L = e;
          switch (e) {
            case "keypress":
              if (a1(l) === 0) break e;
            case "keydown":
            case "keyup":
              E = Wf;
              break;
            case "focusin":
              ((L = "focus"), (E = ki));
              break;
            case "focusout":
              ((L = "blur"), (E = ki));
              break;
            case "beforeblur":
            case "afterblur":
              E = ki;
              break;
            case "click":
              if (l.button === 2) break e;
            case "auxclick":
            case "dblclick":
            case "mousedown":
            case "mousemove":
            case "mouseup":
            case "mouseout":
            case "mouseover":
            case "contextmenu":
              E = R0;
              break;
            case "drag":
            case "dragend":
            case "dragenter":
            case "dragexit":
            case "dragleave":
            case "dragover":
            case "dragstart":
            case "drop":
              E = Bf;
              break;
            case "touchcancel":
            case "touchend":
            case "touchmove":
            case "touchstart":
              E = Pf;
              break;
            case P0:
            case es:
            case ts:
              E = Yf;
              break;
            case ls:
              E = t4;
              break;
            case "scroll":
            case "scrollend":
              E = Uf;
              break;
            case "wheel":
              E = a4;
              break;
            case "copy":
            case "cut":
            case "paste":
              E = Gf;
              break;
            case "gotpointercapture":
            case "lostpointercapture":
            case "pointercancel":
            case "pointerdown":
            case "pointermove":
            case "pointerout":
            case "pointerover":
            case "pointerup":
              E = D0;
              break;
            case "toggle":
            case "beforetoggle":
              E = i4;
          }
          var $ = (t & 4) !== 0,
            je = !$ && (e === "scroll" || e === "scrollend"),
            v = $ ? (z !== null ? z + "Capture" : null) : z;
          $ = [];
          for (var x = N, S; x !== null;) {
            var R = x;
            if (
              ((S = R.stateNode),
                (R = R.tag),
                (R !== 5 && R !== 26 && R !== 27) ||
                S === null ||
                v === null ||
                ((R = Ja(x, v)), R != null && $.push(Tn(x, R, S))),
                je)
            )
              break;
            x = x.return;
          }
          0 < $.length &&
            ((z = new E(z, L, null, l, A)), O.push({ event: z, listeners: $ }));
        }
      }
      if ((t & 7) === 0) {
        e: {
          if (
            ((z = e === "mouseover" || e === "pointerover"),
              (E = e === "mouseout" || e === "pointerout"),
              z &&
              l !== Hi &&
              (L = l.relatedTarget || l.fromElement) &&
              (aa(L) || L[la]))
          )
            break e;
          if (
            (E || z) &&
            ((z =
              A.window === A
                ? A
                : (z = A.ownerDocument)
                  ? z.defaultView || z.parentWindow
                  : window),
              E
                ? ((L = l.relatedTarget || l.toElement),
                  (E = N),
                  (L = L ? aa(L) : null),
                  L !== null &&
                  ((je = p(L)),
                    ($ = L.tag),
                    L !== je || ($ !== 5 && $ !== 27 && $ !== 6)) &&
                  (L = null))
                : ((E = null), (L = N)),
              E !== L)
          ) {
            if (
              (($ = R0),
                (R = "onMouseLeave"),
                (v = "onMouseEnter"),
                (x = "mouse"),
                (e === "pointerout" || e === "pointerover") &&
                (($ = D0),
                  (R = "onPointerLeave"),
                  (v = "onPointerEnter"),
                  (x = "pointer")),
                (je = E == null ? z : Ka(E)),
                (S = L == null ? z : Ka(L)),
                (z = new $(R, x + "leave", E, l, A)),
                (z.target = je),
                (z.relatedTarget = S),
                (R = null),
                aa(A) === N &&
                (($ = new $(v, x + "enter", L, l, A)),
                  ($.target = S),
                  ($.relatedTarget = je),
                  (R = $)),
                (je = R),
                E && L)
            )
              t: {
                for ($ = n3, v = E, x = L, S = 0, R = v; R; R = $(R)) S++;
                R = 0;
                for (var K = x; K; K = $(K)) R++;
                for (; 0 < S - R;) ((v = $(v)), S--);
                for (; 0 < R - S;) ((x = $(x)), R--);
                for (; S--;) {
                  if (v === x || (x !== null && v === x.alternate)) {
                    $ = v;
                    break t;
                  }
                  ((v = $(v)), (x = $(x)));
                }
                $ = null;
              }
            else $ = null;
            (E !== null && wr(O, z, E, $, !1),
              L !== null && je !== null && wr(O, je, L, $, !0));
          }
        }
        e: {
          if (
            ((z = N ? Ka(N) : window),
              (E = z.nodeName && z.nodeName.toLowerCase()),
              E === "select" || (E === "input" && z.type === "file"))
          )
            var oe = k0;
          else if (V0(z))
            if (G0) oe = p4;
            else {
              oe = m4;
              var X = d4;
            }
          else
            ((E = z.nodeName),
              !E ||
                E.toLowerCase() !== "input" ||
                (z.type !== "checkbox" && z.type !== "radio")
                ? N && Di(N.elementType) && (oe = k0)
                : (oe = h4));
          if (oe && (oe = oe(e, N))) {
            Y0(O, oe, l, A);
            break e;
          }
          (X && X(e, z, N),
            e === "focusout" &&
            N &&
            z.type === "number" &&
            N.memoizedProps.value != null &&
            Oi(z, "number", z.value));
        }
        switch (((X = N ? Ka(N) : window), e)) {
          case "focusin":
            (V0(X) || X.contentEditable === "true") &&
              ((da = X), (Ji = N), (ln = null));
            break;
          case "focusout":
            ln = Ji = da = null;
            break;
          case "mousedown":
            $i = !0;
            break;
          case "contextmenu":
          case "mouseup":
          case "dragend":
            (($i = !1), F0(O, l, A));
            break;
          case "selectionchange":
            if (g4) break;
          case "keydown":
          case "keyup":
            F0(O, l, A);
        }
        var le;
        if (Xi)
          e: {
            switch (e) {
              case "compositionstart":
                var se = "onCompositionStart";
                break e;
              case "compositionend":
                se = "onCompositionEnd";
                break e;
              case "compositionupdate":
                se = "onCompositionUpdate";
                break e;
            }
            se = void 0;
          }
        else
          fa
            ? B0(e, l) && (se = "onCompositionEnd")
            : e === "keydown" &&
            l.keyCode === 229 &&
            (se = "onCompositionStart");
        (se &&
          (H0 &&
            l.locale !== "ko" &&
            (fa || se !== "onCompositionStart"
              ? se === "onCompositionEnd" && fa && (le = _0())
              : ((fl = A),
                (Li = "value" in fl ? fl.value : fl.textContent),
                (fa = !0))),
            (X = $1(N, se)),
            0 < X.length &&
            ((se = new O0(se, e, null, l, A)),
              O.push({ event: se, listeners: X }),
              le
                ? (se.data = le)
                : ((le = L0(l)), le !== null && (se.data = le)))),
          (le = c4 ? s4(e, l) : r4(e, l)) &&
          ((se = $1(N, "onBeforeInput")),
            0 < se.length &&
            ((X = new O0("onBeforeInput", "beforeinput", null, l, A)),
              O.push({ event: X, listeners: se }),
              (X.data = le))),
          e3(O, e, N, l, A));
      }
      Nr(O, t);
    });
  }
  function Tn(e, t, l) {
    return { instance: e, listener: t, currentTarget: l };
  }
  function $1(e, t) {
    for (var l = t + "Capture", a = []; e !== null;) {
      var n = e,
        i = n.stateNode;
      if (
        ((n = n.tag),
          (n !== 5 && n !== 26 && n !== 27) ||
          i === null ||
          ((n = Ja(e, l)),
            n != null && a.unshift(Tn(e, n, i)),
            (n = Ja(e, t)),
            n != null && a.push(Tn(e, n, i))),
          e.tag === 3)
      )
        return a;
      e = e.return;
    }
    return [];
  }
  function n3(e) {
    if (e === null) return null;
    do e = e.return;
    while (e && e.tag !== 5 && e.tag !== 27);
    return e || null;
  }
  function wr(e, t, l, a, n) {
    for (var i = t._reactName, s = []; l !== null && l !== a;) {
      var f = l,
        h = f.alternate,
        N = f.stateNode;
      if (((f = f.tag), h !== null && h === a)) break;
      ((f !== 5 && f !== 26 && f !== 27) ||
        N === null ||
        ((h = N),
          n
            ? ((N = Ja(l, i)), N != null && s.unshift(Tn(l, N, h)))
            : n || ((N = Ja(l, i)), N != null && s.push(Tn(l, N, h)))),
        (l = l.return));
    }
    s.length !== 0 && e.push({ event: t, listeners: s });
  }
  var i3 = /\r\n?/g,
    u3 = /\u0000|\uFFFD/g;
  function Er(e) {
    return (typeof e == "string" ? e : "" + e)
      .replace(
        i3,
        `
`,
      )
      .replace(u3, "");
  }
  function Mr(e, t) {
    return ((t = Er(t)), Er(e) === t);
  }
  function be(e, t, l, a, n, i) {
    switch (l) {
      case "children":
        typeof a == "string"
          ? t === "body" || (t === "textarea" && a === "") || sa(e, a)
          : (typeof a == "number" || typeof a == "bigint") &&
          t !== "body" &&
          sa(e, "" + a);
        break;
      case "className":
        Pn(e, "class", a);
        break;
      case "tabIndex":
        Pn(e, "tabindex", a);
        break;
      case "dir":
      case "role":
      case "viewBox":
      case "width":
      case "height":
        Pn(e, l, a);
        break;
      case "style":
        M0(e, a, i);
        break;
      case "data":
        if (t !== "object") {
          Pn(e, "data", a);
          break;
        }
      case "src":
      case "href":
        if (a === "" && (t !== "a" || l !== "href")) {
          e.removeAttribute(l);
          break;
        }
        if (
          a == null ||
          typeof a == "function" ||
          typeof a == "symbol" ||
          typeof a == "boolean"
        ) {
          e.removeAttribute(l);
          break;
        }
        ((a = t1("" + a)), e.setAttribute(l, a));
        break;
      case "action":
      case "formAction":
        if (typeof a == "function") {
          e.setAttribute(
            l,
            "javascript:throw new Error('A React form was unexpectedly submitted. If you called form.submit() manually, consider using form.requestSubmit() instead. If you\\'re trying to use event.stopPropagation() in a submit event handler, consider also calling event.preventDefault().')",
          );
          break;
        } else
          typeof i == "function" &&
            (l === "formAction"
              ? (t !== "input" && be(e, t, "name", n.name, n, null),
                be(e, t, "formEncType", n.formEncType, n, null),
                be(e, t, "formMethod", n.formMethod, n, null),
                be(e, t, "formTarget", n.formTarget, n, null))
              : (be(e, t, "encType", n.encType, n, null),
                be(e, t, "method", n.method, n, null),
                be(e, t, "target", n.target, n, null)));
        if (a == null || typeof a == "symbol" || typeof a == "boolean") {
          e.removeAttribute(l);
          break;
        }
        ((a = t1("" + a)), e.setAttribute(l, a));
        break;
      case "onClick":
        a != null && (e.onclick = kt);
        break;
      case "onScroll":
        a != null && ue("scroll", e);
        break;
      case "onScrollEnd":
        a != null && ue("scrollend", e);
        break;
      case "dangerouslySetInnerHTML":
        if (a != null) {
          if (typeof a != "object" || !("__html" in a)) throw Error(o(61));
          if (((l = a.__html), l != null)) {
            if (n.children != null) throw Error(o(60));
            e.innerHTML = l;
          }
        }
        break;
      case "multiple":
        e.multiple = a && typeof a != "function" && typeof a != "symbol";
        break;
      case "muted":
        e.muted = a && typeof a != "function" && typeof a != "symbol";
        break;
      case "suppressContentEditableWarning":
      case "suppressHydrationWarning":
      case "defaultValue":
      case "defaultChecked":
      case "innerHTML":
      case "ref":
        break;
      case "autoFocus":
        break;
      case "xlinkHref":
        if (
          a == null ||
          typeof a == "function" ||
          typeof a == "boolean" ||
          typeof a == "symbol"
        ) {
          e.removeAttribute("xlink:href");
          break;
        }
        ((l = t1("" + a)),
          e.setAttributeNS("http://www.w3.org/1999/xlink", "xlink:href", l));
        break;
      case "contentEditable":
      case "spellCheck":
      case "draggable":
      case "value":
      case "autoReverse":
      case "externalResourcesRequired":
      case "focusable":
      case "preserveAlpha":
        a != null && typeof a != "function" && typeof a != "symbol"
          ? e.setAttribute(l, "" + a)
          : e.removeAttribute(l);
        break;
      case "inert":
      case "allowFullScreen":
      case "async":
      case "autoPlay":
      case "controls":
      case "default":
      case "defer":
      case "disabled":
      case "disablePictureInPicture":
      case "disableRemotePlayback":
      case "formNoValidate":
      case "hidden":
      case "loop":
      case "noModule":
      case "noValidate":
      case "open":
      case "playsInline":
      case "readOnly":
      case "required":
      case "reversed":
      case "scoped":
      case "seamless":
      case "itemScope":
        a && typeof a != "function" && typeof a != "symbol"
          ? e.setAttribute(l, "")
          : e.removeAttribute(l);
        break;
      case "capture":
      case "download":
        a === !0
          ? e.setAttribute(l, "")
          : a !== !1 &&
            a != null &&
            typeof a != "function" &&
            typeof a != "symbol"
            ? e.setAttribute(l, a)
            : e.removeAttribute(l);
        break;
      case "cols":
      case "rows":
      case "size":
      case "span":
        a != null &&
          typeof a != "function" &&
          typeof a != "symbol" &&
          !isNaN(a) &&
          1 <= a
          ? e.setAttribute(l, a)
          : e.removeAttribute(l);
        break;
      case "rowSpan":
      case "start":
        a == null || typeof a == "function" || typeof a == "symbol" || isNaN(a)
          ? e.removeAttribute(l)
          : e.setAttribute(l, a);
        break;
      case "popover":
        (ue("beforetoggle", e), ue("toggle", e), In(e, "popover", a));
        break;
      case "xlinkActuate":
        Yt(e, "http://www.w3.org/1999/xlink", "xlink:actuate", a);
        break;
      case "xlinkArcrole":
        Yt(e, "http://www.w3.org/1999/xlink", "xlink:arcrole", a);
        break;
      case "xlinkRole":
        Yt(e, "http://www.w3.org/1999/xlink", "xlink:role", a);
        break;
      case "xlinkShow":
        Yt(e, "http://www.w3.org/1999/xlink", "xlink:show", a);
        break;
      case "xlinkTitle":
        Yt(e, "http://www.w3.org/1999/xlink", "xlink:title", a);
        break;
      case "xlinkType":
        Yt(e, "http://www.w3.org/1999/xlink", "xlink:type", a);
        break;
      case "xmlBase":
        Yt(e, "http://www.w3.org/XML/1998/namespace", "xml:base", a);
        break;
      case "xmlLang":
        Yt(e, "http://www.w3.org/XML/1998/namespace", "xml:lang", a);
        break;
      case "xmlSpace":
        Yt(e, "http://www.w3.org/XML/1998/namespace", "xml:space", a);
        break;
      case "is":
        In(e, "is", a);
        break;
      case "innerText":
      case "textContent":
        break;
      default:
        (!(2 < l.length) ||
          (l[0] !== "o" && l[0] !== "O") ||
          (l[1] !== "n" && l[1] !== "N")) &&
          ((l = Df.get(l) || l), In(e, l, a));
    }
  }
  function bc(e, t, l, a, n, i) {
    switch (l) {
      case "style":
        M0(e, a, i);
        break;
      case "dangerouslySetInnerHTML":
        if (a != null) {
          if (typeof a != "object" || !("__html" in a)) throw Error(o(61));
          if (((l = a.__html), l != null)) {
            if (n.children != null) throw Error(o(60));
            e.innerHTML = l;
          }
        }
        break;
      case "children":
        typeof a == "string"
          ? sa(e, a)
          : (typeof a == "number" || typeof a == "bigint") && sa(e, "" + a);
        break;
      case "onScroll":
        a != null && ue("scroll", e);
        break;
      case "onScrollEnd":
        a != null && ue("scrollend", e);
        break;
      case "onClick":
        a != null && (e.onclick = kt);
        break;
      case "suppressContentEditableWarning":
      case "suppressHydrationWarning":
      case "innerHTML":
      case "ref":
        break;
      case "innerText":
      case "textContent":
        break;
      default:
        if (!y0.hasOwnProperty(l))
          e: {
            if (
              l[0] === "o" &&
              l[1] === "n" &&
              ((n = l.endsWith("Capture")),
                (t = l.slice(2, n ? l.length - 7 : void 0)),
                (i = e[et] || null),
                (i = i != null ? i[l] : null),
                typeof i == "function" && e.removeEventListener(t, i, n),
                typeof a == "function")
            ) {
              (typeof i != "function" &&
                i !== null &&
                (l in e
                  ? (e[l] = null)
                  : e.hasAttribute(l) && e.removeAttribute(l)),
                e.addEventListener(t, a, n));
              break e;
            }
            l in e
              ? (e[l] = a)
              : a === !0
                ? e.setAttribute(l, "")
                : In(e, l, a);
          }
    }
  }
  function Ke(e, t, l) {
    switch (t) {
      case "div":
      case "span":
      case "svg":
      case "path":
      case "a":
      case "g":
      case "p":
      case "li":
        break;
      case "img":
        (ue("error", e), ue("load", e));
        var a = !1,
          n = !1,
          i;
        for (i in l)
          if (l.hasOwnProperty(i)) {
            var s = l[i];
            if (s != null)
              switch (i) {
                case "src":
                  a = !0;
                  break;
                case "srcSet":
                  n = !0;
                  break;
                case "children":
                case "dangerouslySetInnerHTML":
                  throw Error(o(137, t));
                default:
                  be(e, t, i, s, l, null);
              }
          }
        (n && be(e, t, "srcSet", l.srcSet, l, null),
          a && be(e, t, "src", l.src, l, null));
        return;
      case "input":
        ue("invalid", e);
        var f = (i = s = n = null),
          h = null,
          N = null;
        for (a in l)
          if (l.hasOwnProperty(a)) {
            var A = l[a];
            if (A != null)
              switch (a) {
                case "name":
                  n = A;
                  break;
                case "type":
                  s = A;
                  break;
                case "checked":
                  h = A;
                  break;
                case "defaultChecked":
                  N = A;
                  break;
                case "value":
                  i = A;
                  break;
                case "defaultValue":
                  f = A;
                  break;
                case "children":
                case "dangerouslySetInnerHTML":
                  if (A != null) throw Error(o(137, t));
                  break;
                default:
                  be(e, t, a, A, l, null);
              }
          }
        N0(e, i, f, h, N, s, n, !1);
        return;
      case "select":
        (ue("invalid", e), (a = s = i = null));
        for (n in l)
          if (l.hasOwnProperty(n) && ((f = l[n]), f != null))
            switch (n) {
              case "value":
                i = f;
                break;
              case "defaultValue":
                s = f;
                break;
              case "multiple":
                a = f;
              default:
                be(e, t, n, f, l, null);
            }
        ((t = i),
          (l = s),
          (e.multiple = !!a),
          t != null ? ca(e, !!a, t, !1) : l != null && ca(e, !!a, l, !0));
        return;
      case "textarea":
        (ue("invalid", e), (i = n = a = null));
        for (s in l)
          if (l.hasOwnProperty(s) && ((f = l[s]), f != null))
            switch (s) {
              case "value":
                a = f;
                break;
              case "defaultValue":
                n = f;
                break;
              case "children":
                i = f;
                break;
              case "dangerouslySetInnerHTML":
                if (f != null) throw Error(o(91));
                break;
              default:
                be(e, t, s, f, l, null);
            }
        w0(e, a, n, i);
        return;
      case "option":
        for (h in l)
          l.hasOwnProperty(h) &&
            ((a = l[h]), a != null) &&
            (h === "selected"
              ? (e.selected =
                a && typeof a != "function" && typeof a != "symbol")
              : be(e, t, h, a, l, null));
        return;
      case "dialog":
        (ue("beforetoggle", e),
          ue("toggle", e),
          ue("cancel", e),
          ue("close", e));
        break;
      case "iframe":
      case "object":
        ue("load", e);
        break;
      case "video":
      case "audio":
        for (a = 0; a < Mn.length; a++) ue(Mn[a], e);
        break;
      case "image":
        (ue("error", e), ue("load", e));
        break;
      case "details":
        ue("toggle", e);
        break;
      case "embed":
      case "source":
      case "link":
        (ue("error", e), ue("load", e));
      case "area":
      case "base":
      case "br":
      case "col":
      case "hr":
      case "keygen":
      case "meta":
      case "param":
      case "track":
      case "wbr":
      case "menuitem":
        for (N in l)
          if (l.hasOwnProperty(N) && ((a = l[N]), a != null))
            switch (N) {
              case "children":
              case "dangerouslySetInnerHTML":
                throw Error(o(137, t));
              default:
                be(e, t, N, a, l, null);
            }
        return;
      default:
        if (Di(t)) {
          for (A in l)
            l.hasOwnProperty(A) &&
              ((a = l[A]), a !== void 0 && bc(e, t, A, a, l, void 0));
          return;
        }
    }
    for (f in l)
      l.hasOwnProperty(f) && ((a = l[f]), a != null && be(e, t, f, a, l, null));
  }
  function c3(e, t, l, a) {
    switch (t) {
      case "div":
      case "span":
      case "svg":
      case "path":
      case "a":
      case "g":
      case "p":
      case "li":
        break;
      case "input":
        var n = null,
          i = null,
          s = null,
          f = null,
          h = null,
          N = null,
          A = null;
        for (E in l) {
          var O = l[E];
          if (l.hasOwnProperty(E) && O != null)
            switch (E) {
              case "checked":
                break;
              case "value":
                break;
              case "defaultValue":
                h = O;
              default:
                a.hasOwnProperty(E) || be(e, t, E, null, a, O);
            }
        }
        for (var z in a) {
          var E = a[z];
          if (((O = l[z]), a.hasOwnProperty(z) && (E != null || O != null)))
            switch (z) {
              case "type":
                i = E;
                break;
              case "name":
                n = E;
                break;
              case "checked":
                N = E;
                break;
              case "defaultChecked":
                A = E;
                break;
              case "value":
                s = E;
                break;
              case "defaultValue":
                f = E;
                break;
              case "children":
              case "dangerouslySetInnerHTML":
                if (E != null) throw Error(o(137, t));
                break;
              default:
                E !== O && be(e, t, z, E, a, O);
            }
        }
        Ri(e, s, f, h, N, A, i, n);
        return;
      case "select":
        E = s = f = z = null;
        for (i in l)
          if (((h = l[i]), l.hasOwnProperty(i) && h != null))
            switch (i) {
              case "value":
                break;
              case "multiple":
                E = h;
              default:
                a.hasOwnProperty(i) || be(e, t, i, null, a, h);
            }
        for (n in a)
          if (
            ((i = a[n]),
              (h = l[n]),
              a.hasOwnProperty(n) && (i != null || h != null))
          )
            switch (n) {
              case "value":
                z = i;
                break;
              case "defaultValue":
                f = i;
                break;
              case "multiple":
                s = i;
              default:
                i !== h && be(e, t, n, i, a, h);
            }
        ((t = f),
          (l = s),
          (a = E),
          z != null
            ? ca(e, !!l, z, !1)
            : !!a != !!l &&
            (t != null ? ca(e, !!l, t, !0) : ca(e, !!l, l ? [] : "", !1)));
        return;
      case "textarea":
        E = z = null;
        for (f in l)
          if (
            ((n = l[f]),
              l.hasOwnProperty(f) && n != null && !a.hasOwnProperty(f))
          )
            switch (f) {
              case "value":
                break;
              case "children":
                break;
              default:
                be(e, t, f, null, a, n);
            }
        for (s in a)
          if (
            ((n = a[s]),
              (i = l[s]),
              a.hasOwnProperty(s) && (n != null || i != null))
          )
            switch (s) {
              case "value":
                z = n;
                break;
              case "defaultValue":
                E = n;
                break;
              case "children":
                break;
              case "dangerouslySetInnerHTML":
                if (n != null) throw Error(o(91));
                break;
              default:
                n !== i && be(e, t, s, n, a, i);
            }
        z0(e, z, E);
        return;
      case "option":
        for (var L in l)
          ((z = l[L]),
            l.hasOwnProperty(L) &&
            z != null &&
            !a.hasOwnProperty(L) &&
            (L === "selected" ? (e.selected = !1) : be(e, t, L, null, a, z)));
        for (h in a)
          ((z = a[h]),
            (E = l[h]),
            a.hasOwnProperty(h) &&
            z !== E &&
            (z != null || E != null) &&
            (h === "selected"
              ? (e.selected =
                z && typeof z != "function" && typeof z != "symbol")
              : be(e, t, h, z, a, E)));
        return;
      case "img":
      case "link":
      case "area":
      case "base":
      case "br":
      case "col":
      case "embed":
      case "hr":
      case "keygen":
      case "meta":
      case "param":
      case "source":
      case "track":
      case "wbr":
      case "menuitem":
        for (var $ in l)
          ((z = l[$]),
            l.hasOwnProperty($) &&
            z != null &&
            !a.hasOwnProperty($) &&
            be(e, t, $, null, a, z));
        for (N in a)
          if (
            ((z = a[N]),
              (E = l[N]),
              a.hasOwnProperty(N) && z !== E && (z != null || E != null))
          )
            switch (N) {
              case "children":
              case "dangerouslySetInnerHTML":
                if (z != null) throw Error(o(137, t));
                break;
              default:
                be(e, t, N, z, a, E);
            }
        return;
      default:
        if (Di(t)) {
          for (var je in l)
            ((z = l[je]),
              l.hasOwnProperty(je) &&
              z !== void 0 &&
              !a.hasOwnProperty(je) &&
              bc(e, t, je, void 0, a, z));
          for (A in a)
            ((z = a[A]),
              (E = l[A]),
              !a.hasOwnProperty(A) ||
              z === E ||
              (z === void 0 && E === void 0) ||
              bc(e, t, A, z, a, E));
          return;
        }
    }
    for (var v in l)
      ((z = l[v]),
        l.hasOwnProperty(v) &&
        z != null &&
        !a.hasOwnProperty(v) &&
        be(e, t, v, null, a, z));
    for (O in a)
      ((z = a[O]),
        (E = l[O]),
        !a.hasOwnProperty(O) ||
        z === E ||
        (z == null && E == null) ||
        be(e, t, O, z, a, E));
  }
  function Tr(e) {
    switch (e) {
      case "css":
      case "script":
      case "font":
      case "img":
      case "image":
      case "input":
      case "link":
        return !0;
      default:
        return !1;
    }
  }
  function s3() {
    if (typeof performance.getEntriesByType == "function") {
      for (
        var e = 0, t = 0, l = performance.getEntriesByType("resource"), a = 0;
        a < l.length;
        a++
      ) {
        var n = l[a],
          i = n.transferSize,
          s = n.initiatorType,
          f = n.duration;
        if (i && f && Tr(s)) {
          for (s = 0, f = n.responseEnd, a += 1; a < l.length; a++) {
            var h = l[a],
              N = h.startTime;
            if (N > f) break;
            var A = h.transferSize,
              O = h.initiatorType;
            A &&
              Tr(O) &&
              ((h = h.responseEnd), (s += A * (h < f ? 1 : (f - N) / (h - N))));
          }
          if ((--a, (t += (8 * (i + s)) / (n.duration / 1e3)), e++, 10 < e))
            break;
        }
      }
      if (0 < e) return t / e / 1e6;
    }
    return navigator.connection &&
      ((e = navigator.connection.downlink), typeof e == "number")
      ? e
      : 5;
  }
  var jc = null,
    Sc = null;
  function W1(e) {
    return e.nodeType === 9 ? e : e.ownerDocument;
  }
  function Ar(e) {
    switch (e) {
      case "http://www.w3.org/2000/svg":
        return 1;
      case "http://www.w3.org/1998/Math/MathML":
        return 2;
      default:
        return 0;
    }
  }
  function _r(e, t) {
    if (e === 0)
      switch (t) {
        case "svg":
          return 1;
        case "math":
          return 2;
        default:
          return 0;
      }
    return e === 1 && t === "foreignObject" ? 0 : e;
  }
  function Nc(e, t) {
    return (
      e === "textarea" ||
      e === "noscript" ||
      typeof t.children == "string" ||
      typeof t.children == "number" ||
      typeof t.children == "bigint" ||
      (typeof t.dangerouslySetInnerHTML == "object" &&
        t.dangerouslySetInnerHTML !== null &&
        t.dangerouslySetInnerHTML.__html != null)
    );
  }
  var zc = null;
  function r3() {
    var e = window.event;
    return e && e.type === "popstate"
      ? e === zc
        ? !1
        : ((zc = e), !0)
      : ((zc = null), !1);
  }
  var Cr = typeof setTimeout == "function" ? setTimeout : void 0,
    o3 = typeof clearTimeout == "function" ? clearTimeout : void 0,
    Rr = typeof Promise == "function" ? Promise : void 0,
    f3 =
      typeof queueMicrotask == "function"
        ? queueMicrotask
        : typeof Rr < "u"
          ? function (e) {
            return Rr.resolve(null).then(e).catch(d3);
          }
          : Cr;
  function d3(e) {
    setTimeout(function () {
      throw e;
    });
  }
  function Tl(e) {
    return e === "head";
  }
  function Or(e, t) {
    var l = t,
      a = 0;
    do {
      var n = l.nextSibling;
      if ((e.removeChild(l), n && n.nodeType === 8))
        if (((l = n.data), l === "/$" || l === "/&")) {
          if (a === 0) {
            (e.removeChild(n), La(t));
            return;
          }
          a--;
        } else if (
          l === "$" ||
          l === "$?" ||
          l === "$~" ||
          l === "$!" ||
          l === "&"
        )
          a++;
        else if (l === "html") An(e.ownerDocument.documentElement);
        else if (l === "head") {
          ((l = e.ownerDocument.head), An(l));
          for (var i = l.firstChild; i;) {
            var s = i.nextSibling,
              f = i.nodeName;
            (i[Za] ||
              f === "SCRIPT" ||
              f === "STYLE" ||
              (f === "LINK" && i.rel.toLowerCase() === "stylesheet") ||
              l.removeChild(i),
              (i = s));
          }
        } else l === "body" && An(e.ownerDocument.body);
      l = n;
    } while (l);
    La(t);
  }
  function Dr(e, t) {
    var l = e;
    e = 0;
    do {
      var a = l.nextSibling;
      if (
        (l.nodeType === 1
          ? t
            ? ((l._stashedDisplay = l.style.display),
              (l.style.display = "none"))
            : ((l.style.display = l._stashedDisplay || ""),
              l.getAttribute("style") === "" && l.removeAttribute("style"))
          : l.nodeType === 3 &&
          (t
            ? ((l._stashedText = l.nodeValue), (l.nodeValue = ""))
            : (l.nodeValue = l._stashedText || "")),
          a && a.nodeType === 8)
      )
        if (((l = a.data), l === "/$")) {
          if (e === 0) break;
          e--;
        } else (l !== "$" && l !== "$?" && l !== "$~" && l !== "$!") || e++;
      l = a;
    } while (l);
  }
  function wc(e) {
    var t = e.firstChild;
    for (t && t.nodeType === 10 && (t = t.nextSibling); t;) {
      var l = t;
      switch (((t = t.nextSibling), l.nodeName)) {
        case "HTML":
        case "HEAD":
        case "BODY":
          (wc(l), _i(l));
          continue;
        case "SCRIPT":
        case "STYLE":
          continue;
        case "LINK":
          if (l.rel.toLowerCase() === "stylesheet") continue;
      }
      e.removeChild(l);
    }
  }
  function m3(e, t, l, a) {
    for (; e.nodeType === 1;) {
      var n = l;
      if (e.nodeName.toLowerCase() !== t.toLowerCase()) {
        if (!a && (e.nodeName !== "INPUT" || e.type !== "hidden")) break;
      } else if (a) {
        if (!e[Za])
          switch (t) {
            case "meta":
              if (!e.hasAttribute("itemprop")) break;
              return e;
            case "link":
              if (
                ((i = e.getAttribute("rel")),
                  i === "stylesheet" && e.hasAttribute("data-precedence"))
              )
                break;
              if (
                i !== n.rel ||
                e.getAttribute("href") !==
                (n.href == null || n.href === "" ? null : n.href) ||
                e.getAttribute("crossorigin") !==
                (n.crossOrigin == null ? null : n.crossOrigin) ||
                e.getAttribute("title") !== (n.title == null ? null : n.title)
              )
                break;
              return e;
            case "style":
              if (e.hasAttribute("data-precedence")) break;
              return e;
            case "script":
              if (
                ((i = e.getAttribute("src")),
                  (i !== (n.src == null ? null : n.src) ||
                    e.getAttribute("type") !== (n.type == null ? null : n.type) ||
                    e.getAttribute("crossorigin") !==
                    (n.crossOrigin == null ? null : n.crossOrigin)) &&
                  i &&
                  e.hasAttribute("async") &&
                  !e.hasAttribute("itemprop"))
              )
                break;
              return e;
            default:
              return e;
          }
      } else if (t === "input" && e.type === "hidden") {
        var i = n.name == null ? null : "" + n.name;
        if (n.type === "hidden" && e.getAttribute("name") === i) return e;
      } else return e;
      if (((e = Mt(e.nextSibling)), e === null)) break;
    }
    return null;
  }
  function h3(e, t, l) {
    if (t === "") return null;
    for (; e.nodeType !== 3;)
      if (
        ((e.nodeType !== 1 || e.nodeName !== "INPUT" || e.type !== "hidden") &&
          !l) ||
        ((e = Mt(e.nextSibling)), e === null)
      )
        return null;
    return e;
  }
  function Hr(e, t) {
    for (; e.nodeType !== 8;)
      if (
        ((e.nodeType !== 1 || e.nodeName !== "INPUT" || e.type !== "hidden") &&
          !t) ||
        ((e = Mt(e.nextSibling)), e === null)
      )
        return null;
    return e;
  }
  function Ec(e) {
    return e.data === "$?" || e.data === "$~";
  }
  function Mc(e) {
    return (
      e.data === "$!" ||
      (e.data === "$?" && e.ownerDocument.readyState !== "loading")
    );
  }
  function p3(e, t) {
    var l = e.ownerDocument;
    if (e.data === "$~") e._reactRetry = t;
    else if (e.data !== "$?" || l.readyState !== "loading") t();
    else {
      var a = function () {
        (t(), l.removeEventListener("DOMContentLoaded", a));
      };
      (l.addEventListener("DOMContentLoaded", a), (e._reactRetry = a));
    }
  }
  function Mt(e) {
    for (; e != null; e = e.nextSibling) {
      var t = e.nodeType;
      if (t === 1 || t === 3) break;
      if (t === 8) {
        if (
          ((t = e.data),
            t === "$" ||
            t === "$!" ||
            t === "$?" ||
            t === "$~" ||
            t === "&" ||
            t === "F!" ||
            t === "F")
        )
          break;
        if (t === "/$" || t === "/&") return null;
      }
    }
    return e;
  }
  var Tc = null;
  function Ur(e) {
    e = e.nextSibling;
    for (var t = 0; e;) {
      if (e.nodeType === 8) {
        var l = e.data;
        if (l === "/$" || l === "/&") {
          if (t === 0) return Mt(e.nextSibling);
          t--;
        } else
          (l !== "$" && l !== "$!" && l !== "$?" && l !== "$~" && l !== "&") ||
            t++;
      }
      e = e.nextSibling;
    }
    return null;
  }
  function qr(e) {
    e = e.previousSibling;
    for (var t = 0; e;) {
      if (e.nodeType === 8) {
        var l = e.data;
        if (l === "$" || l === "$!" || l === "$?" || l === "$~" || l === "&") {
          if (t === 0) return e;
          t--;
        } else (l !== "/$" && l !== "/&") || t++;
      }
      e = e.previousSibling;
    }
    return null;
  }
  function Br(e, t, l) {
    switch (((t = W1(l)), e)) {
      case "html":
        if (((e = t.documentElement), !e)) throw Error(o(452));
        return e;
      case "head":
        if (((e = t.head), !e)) throw Error(o(453));
        return e;
      case "body":
        if (((e = t.body), !e)) throw Error(o(454));
        return e;
      default:
        throw Error(o(451));
    }
  }
  function An(e) {
    for (var t = e.attributes; t.length;) e.removeAttributeNode(t[0]);
    _i(e);
  }
  var Tt = new Map(),
    Lr = new Set();
  function F1(e) {
    return typeof e.getRootNode == "function"
      ? e.getRootNode()
      : e.nodeType === 9
        ? e
        : e.ownerDocument;
  }
  var nl = q.d;
  q.d = { f: x3, r: g3, D: y3, C: v3, L: b3, m: j3, X: N3, S: S3, M: z3 };
  function x3() {
    var e = nl.f(),
      t = k1();
    return e || t;
  }
  function g3(e) {
    var t = na(e);
    t !== null && t.tag === 5 && t.type === "form" ? l2(t) : nl.r(e);
  }
  var Ua = typeof document > "u" ? null : document;
  function Vr(e, t, l) {
    var a = Ua;
    if (a && typeof t == "string" && t) {
      var n = bt(t);
      ((n = 'link[rel="' + e + '"][href="' + n + '"]'),
        typeof l == "string" && (n += '[crossorigin="' + l + '"]'),
        Lr.has(n) ||
        (Lr.add(n),
          (e = { rel: e, crossOrigin: l, href: t }),
          a.querySelector(n) === null &&
          ((t = a.createElement("link")),
            Ke(t, "link", e),
            Ve(t),
            a.head.appendChild(t))));
    }
  }
  function y3(e) {
    (nl.D(e), Vr("dns-prefetch", e, null));
  }
  function v3(e, t) {
    (nl.C(e, t), Vr("preconnect", e, t));
  }
  function b3(e, t, l) {
    nl.L(e, t, l);
    var a = Ua;
    if (a && e && t) {
      var n = 'link[rel="preload"][as="' + bt(t) + '"]';
      t === "image" && l && l.imageSrcSet
        ? ((n += '[imagesrcset="' + bt(l.imageSrcSet) + '"]'),
          typeof l.imageSizes == "string" &&
          (n += '[imagesizes="' + bt(l.imageSizes) + '"]'))
        : (n += '[href="' + bt(e) + '"]');
      var i = n;
      switch (t) {
        case "style":
          i = qa(e);
          break;
        case "script":
          i = Ba(e);
      }
      Tt.has(i) ||
        ((e = w(
          {
            rel: "preload",
            href: t === "image" && l && l.imageSrcSet ? void 0 : e,
            as: t,
          },
          l,
        )),
          Tt.set(i, e),
          a.querySelector(n) !== null ||
          (t === "style" && a.querySelector(_n(i))) ||
          (t === "script" && a.querySelector(Cn(i))) ||
          ((t = a.createElement("link")),
            Ke(t, "link", e),
            Ve(t),
            a.head.appendChild(t)));
    }
  }
  function j3(e, t) {
    nl.m(e, t);
    var l = Ua;
    if (l && e) {
      var a = t && typeof t.as == "string" ? t.as : "script",
        n =
          'link[rel="modulepreload"][as="' + bt(a) + '"][href="' + bt(e) + '"]',
        i = n;
      switch (a) {
        case "audioworklet":
        case "paintworklet":
        case "serviceworker":
        case "sharedworker":
        case "worker":
        case "script":
          i = Ba(e);
      }
      if (
        !Tt.has(i) &&
        ((e = w({ rel: "modulepreload", href: e }, t)),
          Tt.set(i, e),
          l.querySelector(n) === null)
      ) {
        switch (a) {
          case "audioworklet":
          case "paintworklet":
          case "serviceworker":
          case "sharedworker":
          case "worker":
          case "script":
            if (l.querySelector(Cn(i))) return;
        }
        ((a = l.createElement("link")),
          Ke(a, "link", e),
          Ve(a),
          l.head.appendChild(a));
      }
    }
  }
  function S3(e, t, l) {
    nl.S(e, t, l);
    var a = Ua;
    if (a && e) {
      var n = ia(a).hoistableStyles,
        i = qa(e);
      t = t || "default";
      var s = n.get(i);
      if (!s) {
        var f = { loading: 0, preload: null };
        if ((s = a.querySelector(_n(i)))) f.loading = 5;
        else {
          ((e = w({ rel: "stylesheet", href: e, "data-precedence": t }, l)),
            (l = Tt.get(i)) && Ac(e, l));
          var h = (s = a.createElement("link"));
          (Ve(h),
            Ke(h, "link", e),
            (h._p = new Promise(function (N, A) {
              ((h.onload = N), (h.onerror = A));
            })),
            h.addEventListener("load", function () {
              f.loading |= 1;
            }),
            h.addEventListener("error", function () {
              f.loading |= 2;
            }),
            (f.loading |= 4),
            I1(s, t, a));
        }
        ((s = { type: "stylesheet", instance: s, count: 1, state: f }),
          n.set(i, s));
      }
    }
  }
  function N3(e, t) {
    nl.X(e, t);
    var l = Ua;
    if (l && e) {
      var a = ia(l).hoistableScripts,
        n = Ba(e),
        i = a.get(n);
      i ||
        ((i = l.querySelector(Cn(n))),
          i ||
          ((e = w({ src: e, async: !0 }, t)),
            (t = Tt.get(n)) && _c(e, t),
            (i = l.createElement("script")),
            Ve(i),
            Ke(i, "link", e),
            l.head.appendChild(i)),
          (i = { type: "script", instance: i, count: 1, state: null }),
          a.set(n, i));
    }
  }
  function z3(e, t) {
    nl.M(e, t);
    var l = Ua;
    if (l && e) {
      var a = ia(l).hoistableScripts,
        n = Ba(e),
        i = a.get(n);
      i ||
        ((i = l.querySelector(Cn(n))),
          i ||
          ((e = w({ src: e, async: !0, type: "module" }, t)),
            (t = Tt.get(n)) && _c(e, t),
            (i = l.createElement("script")),
            Ve(i),
            Ke(i, "link", e),
            l.head.appendChild(i)),
          (i = { type: "script", instance: i, count: 1, state: null }),
          a.set(n, i));
    }
  }
  function Yr(e, t, l, a) {
    var n = (n = ne.current) ? F1(n) : null;
    if (!n) throw Error(o(446));
    switch (e) {
      case "meta":
      case "title":
        return null;
      case "style":
        return typeof l.precedence == "string" && typeof l.href == "string"
          ? ((t = qa(l.href)),
            (l = ia(n).hoistableStyles),
            (a = l.get(t)),
            a ||
            ((a = { type: "style", instance: null, count: 0, state: null }),
              l.set(t, a)),
            a)
          : { type: "void", instance: null, count: 0, state: null };
      case "link":
        if (
          l.rel === "stylesheet" &&
          typeof l.href == "string" &&
          typeof l.precedence == "string"
        ) {
          e = qa(l.href);
          var i = ia(n).hoistableStyles,
            s = i.get(e);
          if (
            (s ||
              ((n = n.ownerDocument || n),
                (s = {
                  type: "stylesheet",
                  instance: null,
                  count: 0,
                  state: { loading: 0, preload: null },
                }),
                i.set(e, s),
                (i = n.querySelector(_n(e))) &&
                !i._p &&
                ((s.instance = i), (s.state.loading = 5)),
                Tt.has(e) ||
                ((l = {
                  rel: "preload",
                  as: "style",
                  href: l.href,
                  crossOrigin: l.crossOrigin,
                  integrity: l.integrity,
                  media: l.media,
                  hrefLang: l.hrefLang,
                  referrerPolicy: l.referrerPolicy,
                }),
                  Tt.set(e, l),
                  i || w3(n, e, l, s.state))),
              t && a === null)
          )
            throw Error(o(528, ""));
          return s;
        }
        if (t && a !== null) throw Error(o(529, ""));
        return null;
      case "script":
        return (
          (t = l.async),
          (l = l.src),
          typeof l == "string" &&
            t &&
            typeof t != "function" &&
            typeof t != "symbol"
            ? ((t = Ba(l)),
              (l = ia(n).hoistableScripts),
              (a = l.get(t)),
              a ||
              ((a = {
                type: "script",
                instance: null,
                count: 0,
                state: null,
              }),
                l.set(t, a)),
              a)
            : { type: "void", instance: null, count: 0, state: null }
        );
      default:
        throw Error(o(444, e));
    }
  }
  function qa(e) {
    return 'href="' + bt(e) + '"';
  }
  function _n(e) {
    return 'link[rel="stylesheet"][' + e + "]";
  }
  function kr(e) {
    return w({}, e, { "data-precedence": e.precedence, precedence: null });
  }
  function w3(e, t, l, a) {
    e.querySelector('link[rel="preload"][as="style"][' + t + "]")
      ? (a.loading = 1)
      : ((t = e.createElement("link")),
        (a.preload = t),
        t.addEventListener("load", function () {
          return (a.loading |= 1);
        }),
        t.addEventListener("error", function () {
          return (a.loading |= 2);
        }),
        Ke(t, "link", l),
        Ve(t),
        e.head.appendChild(t));
  }
  function Ba(e) {
    return '[src="' + bt(e) + '"]';
  }
  function Cn(e) {
    return "script[async]" + e;
  }
  function Gr(e, t, l) {
    if ((t.count++, t.instance === null))
      switch (t.type) {
        case "style":
          var a = e.querySelector('style[data-href~="' + bt(l.href) + '"]');
          if (a) return ((t.instance = a), Ve(a), a);
          var n = w({}, l, {
            "data-href": l.href,
            "data-precedence": l.precedence,
            href: null,
            precedence: null,
          });
          return (
            (a = (e.ownerDocument || e).createElement("style")),
            Ve(a),
            Ke(a, "style", n),
            I1(a, l.precedence, e),
            (t.instance = a)
          );
        case "stylesheet":
          n = qa(l.href);
          var i = e.querySelector(_n(n));
          if (i) return ((t.state.loading |= 4), (t.instance = i), Ve(i), i);
          ((a = kr(l)),
            (n = Tt.get(n)) && Ac(a, n),
            (i = (e.ownerDocument || e).createElement("link")),
            Ve(i));
          var s = i;
          return (
            (s._p = new Promise(function (f, h) {
              ((s.onload = f), (s.onerror = h));
            })),
            Ke(i, "link", a),
            (t.state.loading |= 4),
            I1(i, l.precedence, e),
            (t.instance = i)
          );
        case "script":
          return (
            (i = Ba(l.src)),
            (n = e.querySelector(Cn(i)))
              ? ((t.instance = n), Ve(n), n)
              : ((a = l),
                (n = Tt.get(i)) && ((a = w({}, l)), _c(a, n)),
                (e = e.ownerDocument || e),
                (n = e.createElement("script")),
                Ve(n),
                Ke(n, "link", a),
                e.head.appendChild(n),
                (t.instance = n))
          );
        case "void":
          return null;
        default:
          throw Error(o(443, t.type));
      }
    else
      t.type === "stylesheet" &&
        (t.state.loading & 4) === 0 &&
        ((a = t.instance), (t.state.loading |= 4), I1(a, l.precedence, e));
    return t.instance;
  }
  function I1(e, t, l) {
    for (
      var a = l.querySelectorAll(
        'link[rel="stylesheet"][data-precedence],style[data-precedence]',
      ),
      n = a.length ? a[a.length - 1] : null,
      i = n,
      s = 0;
      s < a.length;
      s++
    ) {
      var f = a[s];
      if (f.dataset.precedence === t) i = f;
      else if (i !== n) break;
    }
    i
      ? i.parentNode.insertBefore(e, i.nextSibling)
      : ((t = l.nodeType === 9 ? l.head : l), t.insertBefore(e, t.firstChild));
  }
  function Ac(e, t) {
    (e.crossOrigin == null && (e.crossOrigin = t.crossOrigin),
      e.referrerPolicy == null && (e.referrerPolicy = t.referrerPolicy),
      e.title == null && (e.title = t.title));
  }
  function _c(e, t) {
    (e.crossOrigin == null && (e.crossOrigin = t.crossOrigin),
      e.referrerPolicy == null && (e.referrerPolicy = t.referrerPolicy),
      e.integrity == null && (e.integrity = t.integrity));
  }
  var P1 = null;
  function Xr(e, t, l) {
    if (P1 === null) {
      var a = new Map(),
        n = (P1 = new Map());
      n.set(l, a);
    } else ((n = P1), (a = n.get(l)), a || ((a = new Map()), n.set(l, a)));
    if (a.has(e)) return a;
    for (
      a.set(e, null), l = l.getElementsByTagName(e), n = 0;
      n < l.length;
      n++
    ) {
      var i = l[n];
      if (
        !(
          i[Za] ||
          i[Ge] ||
          (e === "link" && i.getAttribute("rel") === "stylesheet")
        ) &&
        i.namespaceURI !== "http://www.w3.org/2000/svg"
      ) {
        var s = i.getAttribute(t) || "";
        s = e + s;
        var f = a.get(s);
        f ? f.push(i) : a.set(s, [i]);
      }
    }
    return a;
  }
  function Qr(e, t, l) {
    ((e = e.ownerDocument || e),
      e.head.insertBefore(
        l,
        t === "title" ? e.querySelector("head > title") : null,
      ));
  }
  function E3(e, t, l) {
    if (l === 1 || t.itemProp != null) return !1;
    switch (e) {
      case "meta":
      case "title":
        return !0;
      case "style":
        if (
          typeof t.precedence != "string" ||
          typeof t.href != "string" ||
          t.href === ""
        )
          break;
        return !0;
      case "link":
        if (
          typeof t.rel != "string" ||
          typeof t.href != "string" ||
          t.href === "" ||
          t.onLoad ||
          t.onError
        )
          break;
        return t.rel === "stylesheet"
          ? ((e = t.disabled), typeof t.precedence == "string" && e == null)
          : !0;
      case "script":
        if (
          t.async &&
          typeof t.async != "function" &&
          typeof t.async != "symbol" &&
          !t.onLoad &&
          !t.onError &&
          t.src &&
          typeof t.src == "string"
        )
          return !0;
    }
    return !1;
  }
  function Zr(e) {
    return !(e.type === "stylesheet" && (e.state.loading & 3) === 0);
  }
  function M3(e, t, l, a) {
    if (
      l.type === "stylesheet" &&
      (typeof a.media != "string" || matchMedia(a.media).matches !== !1) &&
      (l.state.loading & 4) === 0
    ) {
      if (l.instance === null) {
        var n = qa(a.href),
          i = t.querySelector(_n(n));
        if (i) {
          ((t = i._p),
            t !== null &&
            typeof t == "object" &&
            typeof t.then == "function" &&
            (e.count++, (e = ei.bind(e)), t.then(e, e)),
            (l.state.loading |= 4),
            (l.instance = i),
            Ve(i));
          return;
        }
        ((i = t.ownerDocument || t),
          (a = kr(a)),
          (n = Tt.get(n)) && Ac(a, n),
          (i = i.createElement("link")),
          Ve(i));
        var s = i;
        ((s._p = new Promise(function (f, h) {
          ((s.onload = f), (s.onerror = h));
        })),
          Ke(i, "link", a),
          (l.instance = i));
      }
      (e.stylesheets === null && (e.stylesheets = new Map()),
        e.stylesheets.set(l, t),
        (t = l.state.preload) &&
        (l.state.loading & 3) === 0 &&
        (e.count++,
          (l = ei.bind(e)),
          t.addEventListener("load", l),
          t.addEventListener("error", l)));
    }
  }
  var Cc = 0;
  function T3(e, t) {
    return (
      e.stylesheets && e.count === 0 && li(e, e.stylesheets),
      0 < e.count || 0 < e.imgCount
        ? function (l) {
          var a = setTimeout(function () {
            if ((e.stylesheets && li(e, e.stylesheets), e.unsuspend)) {
              var i = e.unsuspend;
              ((e.unsuspend = null), i());
            }
          }, 6e4 + t);
          0 < e.imgBytes && Cc === 0 && (Cc = 62500 * s3());
          var n = setTimeout(
            function () {
              if (
                ((e.waitingForImages = !1),
                  e.count === 0 &&
                  (e.stylesheets && li(e, e.stylesheets), e.unsuspend))
              ) {
                var i = e.unsuspend;
                ((e.unsuspend = null), i());
              }
            },
            (e.imgBytes > Cc ? 50 : 800) + t,
          );
          return (
            (e.unsuspend = l),
            function () {
              ((e.unsuspend = null), clearTimeout(a), clearTimeout(n));
            }
          );
        }
        : null
    );
  }
  function ei() {
    if (
      (this.count--,
        this.count === 0 && (this.imgCount === 0 || !this.waitingForImages))
    ) {
      if (this.stylesheets) li(this, this.stylesheets);
      else if (this.unsuspend) {
        var e = this.unsuspend;
        ((this.unsuspend = null), e());
      }
    }
  }
  var ti = null;
  function li(e, t) {
    ((e.stylesheets = null),
      e.unsuspend !== null &&
      (e.count++,
        (ti = new Map()),
        t.forEach(A3, e),
        (ti = null),
        ei.call(e)));
  }
  function A3(e, t) {
    if (!(t.state.loading & 4)) {
      var l = ti.get(e);
      if (l) var a = l.get(null);
      else {
        ((l = new Map()), ti.set(e, l));
        for (
          var n = e.querySelectorAll(
            "link[data-precedence],style[data-precedence]",
          ),
          i = 0;
          i < n.length;
          i++
        ) {
          var s = n[i];
          (s.nodeName === "LINK" || s.getAttribute("media") !== "not all") &&
            (l.set(s.dataset.precedence, s), (a = s));
        }
        a && l.set(null, a);
      }
      ((n = t.instance),
        (s = n.getAttribute("data-precedence")),
        (i = l.get(s) || a),
        i === a && l.set(null, n),
        l.set(s, n),
        this.count++,
        (a = ei.bind(this)),
        n.addEventListener("load", a),
        n.addEventListener("error", a),
        i
          ? i.parentNode.insertBefore(n, i.nextSibling)
          : ((e = e.nodeType === 9 ? e.head : e),
            e.insertBefore(n, e.firstChild)),
        (t.state.loading |= 4));
    }
  }
  var Rn = {
    $$typeof: J,
    Provider: null,
    Consumer: null,
    _currentValue: F,
    _currentValue2: F,
    _threadCount: 0,
  };
  function _3(e, t, l, a, n, i, s, f, h) {
    ((this.tag = 1),
      (this.containerInfo = e),
      (this.pingCache = this.current = this.pendingChildren = null),
      (this.timeoutHandle = -1),
      (this.callbackNode =
        this.next =
        this.pendingContext =
        this.context =
        this.cancelPendingCommit =
        null),
      (this.callbackPriority = 0),
      (this.expirationTimes = Ei(-1)),
      (this.entangledLanes =
        this.shellSuspendCounter =
        this.errorRecoveryDisabledLanes =
        this.expiredLanes =
        this.warmLanes =
        this.pingedLanes =
        this.suspendedLanes =
        this.pendingLanes =
        0),
      (this.entanglements = Ei(0)),
      (this.hiddenUpdates = Ei(null)),
      (this.identifierPrefix = a),
      (this.onUncaughtError = n),
      (this.onCaughtError = i),
      (this.onRecoverableError = s),
      (this.pooledCache = null),
      (this.pooledCacheLanes = 0),
      (this.formState = h),
      (this.incompleteTransitions = new Map()));
  }
  function Kr(e, t, l, a, n, i, s, f, h, N, A, O) {
    return (
      (e = new _3(e, t, l, s, h, N, A, O, f)),
      (t = 1),
      i === !0 && (t |= 24),
      (i = dt(3, null, null, t)),
      (e.current = i),
      (i.stateNode = e),
      (t = ou()),
      t.refCount++,
      (e.pooledCache = t),
      t.refCount++,
      (i.memoizedState = { element: a, isDehydrated: l, cache: t }),
      hu(i),
      e
    );
  }
  function Jr(e) {
    return e ? ((e = pa), e) : pa;
  }
  function $r(e, t, l, a, n, i) {
    ((n = Jr(n)),
      a.context === null ? (a.context = n) : (a.pendingContext = n),
      (a = gl(t)),
      (a.payload = { element: l }),
      (i = i === void 0 ? null : i),
      i !== null && (a.callback = i),
      (l = yl(e, a, t)),
      l !== null && (ut(l, e, t), on(l, e, t)));
  }
  function Wr(e, t) {
    if (((e = e.memoizedState), e !== null && e.dehydrated !== null)) {
      var l = e.retryLane;
      e.retryLane = l !== 0 && l < t ? l : t;
    }
  }
  function Rc(e, t) {
    (Wr(e, t), (e = e.alternate) && Wr(e, t));
  }
  function Fr(e) {
    if (e.tag === 13 || e.tag === 31) {
      var t = kl(e, 67108864);
      (t !== null && ut(t, e, 67108864), Rc(e, 67108864));
    }
  }
  function Ir(e) {
    if (e.tag === 13 || e.tag === 31) {
      var t = gt();
      t = Mi(t);
      var l = kl(e, t);
      (l !== null && ut(l, e, t), Rc(e, t));
    }
  }
  var ai = !0;
  function C3(e, t, l, a) {
    var n = _.T;
    _.T = null;
    var i = q.p;
    try {
      ((q.p = 2), Oc(e, t, l, a));
    } finally {
      ((q.p = i), (_.T = n));
    }
  }
  function R3(e, t, l, a) {
    var n = _.T;
    _.T = null;
    var i = q.p;
    try {
      ((q.p = 8), Oc(e, t, l, a));
    } finally {
      ((q.p = i), (_.T = n));
    }
  }
  function Oc(e, t, l, a) {
    if (ai) {
      var n = Dc(a);
      if (n === null) (vc(e, t, a, ni, l), eo(e, a));
      else if (D3(n, e, t, l, a)) a.stopPropagation();
      else if ((eo(e, a), t & 4 && -1 < O3.indexOf(e))) {
        for (; n !== null;) {
          var i = na(n);
          if (i !== null)
            switch (i.tag) {
              case 3:
                if (((i = i.stateNode), i.current.memoizedState.isDehydrated)) {
                  var s = ql(i.pendingLanes);
                  if (s !== 0) {
                    var f = i;
                    for (f.pendingLanes |= 2, f.entangledLanes |= 2; s;) {
                      var h = 1 << (31 - ot(s));
                      ((f.entanglements[1] |= h), (s &= ~h));
                    }
                    (Bt(i), (de & 6) === 0 && ((V1 = st() + 500), En(0)));
                  }
                }
                break;
              case 31:
              case 13:
                ((f = kl(i, 2)), f !== null && ut(f, i, 2), k1(), Rc(i, 2));
            }
          if (((i = Dc(a)), i === null && vc(e, t, a, ni, l), i === n)) break;
          n = i;
        }
        n !== null && a.stopPropagation();
      } else vc(e, t, a, null, l);
    }
  }
  function Dc(e) {
    return ((e = Ui(e)), Hc(e));
  }
  var ni = null;
  function Hc(e) {
    if (((ni = null), (e = aa(e)), e !== null)) {
      var t = p(e);
      if (t === null) e = null;
      else {
        var l = t.tag;
        if (l === 13) {
          if (((e = b(t)), e !== null)) return e;
          e = null;
        } else if (l === 31) {
          if (((e = T(t)), e !== null)) return e;
          e = null;
        } else if (l === 3) {
          if (t.stateNode.current.memoizedState.isDehydrated)
            return t.tag === 3 ? t.stateNode.containerInfo : null;
          e = null;
        } else t !== e && (e = null);
      }
    }
    return ((ni = e), null);
  }
  function Pr(e) {
    switch (e) {
      case "beforetoggle":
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
      case "toggle":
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
        return 2;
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
      case "touchmove":
      case "wheel":
      case "mouseenter":
      case "mouseleave":
      case "pointerenter":
      case "pointerleave":
        return 8;
      case "message":
        switch (yf()) {
          case c0:
            return 2;
          case s0:
            return 8;
          case Kn:
          case vf:
            return 32;
          case r0:
            return 268435456;
          default:
            return 32;
        }
      default:
        return 32;
    }
  }
  var Uc = !1,
    Al = null,
    _l = null,
    Cl = null,
    On = new Map(),
    Dn = new Map(),
    Rl = [],
    O3 =
      "mousedown mouseup touchcancel touchend touchstart auxclick dblclick pointercancel pointerdown pointerup dragend dragstart drop compositionend compositionstart keydown keypress keyup input textInput copy cut paste click change contextmenu reset".split(
        " ",
      );
  function eo(e, t) {
    switch (e) {
      case "focusin":
      case "focusout":
        Al = null;
        break;
      case "dragenter":
      case "dragleave":
        _l = null;
        break;
      case "mouseover":
      case "mouseout":
        Cl = null;
        break;
      case "pointerover":
      case "pointerout":
        On.delete(t.pointerId);
        break;
      case "gotpointercapture":
      case "lostpointercapture":
        Dn.delete(t.pointerId);
    }
  }
  function Hn(e, t, l, a, n, i) {
    return e === null || e.nativeEvent !== i
      ? ((e = {
        blockedOn: t,
        domEventName: l,
        eventSystemFlags: a,
        nativeEvent: i,
        targetContainers: [n],
      }),
        t !== null && ((t = na(t)), t !== null && Fr(t)),
        e)
      : ((e.eventSystemFlags |= a),
        (t = e.targetContainers),
        n !== null && t.indexOf(n) === -1 && t.push(n),
        e);
  }
  function D3(e, t, l, a, n) {
    switch (t) {
      case "focusin":
        return ((Al = Hn(Al, e, t, l, a, n)), !0);
      case "dragenter":
        return ((_l = Hn(_l, e, t, l, a, n)), !0);
      case "mouseover":
        return ((Cl = Hn(Cl, e, t, l, a, n)), !0);
      case "pointerover":
        var i = n.pointerId;
        return (On.set(i, Hn(On.get(i) || null, e, t, l, a, n)), !0);
      case "gotpointercapture":
        return (
          (i = n.pointerId),
          Dn.set(i, Hn(Dn.get(i) || null, e, t, l, a, n)),
          !0
        );
    }
    return !1;
  }
  function to(e) {
    var t = aa(e.target);
    if (t !== null) {
      var l = p(t);
      if (l !== null) {
        if (((t = l.tag), t === 13)) {
          if (((t = b(l)), t !== null)) {
            ((e.blockedOn = t),
              p0(e.priority, function () {
                Ir(l);
              }));
            return;
          }
        } else if (t === 31) {
          if (((t = T(l)), t !== null)) {
            ((e.blockedOn = t),
              p0(e.priority, function () {
                Ir(l);
              }));
            return;
          }
        } else if (t === 3 && l.stateNode.current.memoizedState.isDehydrated) {
          e.blockedOn = l.tag === 3 ? l.stateNode.containerInfo : null;
          return;
        }
      }
    }
    e.blockedOn = null;
  }
  function ii(e) {
    if (e.blockedOn !== null) return !1;
    for (var t = e.targetContainers; 0 < t.length;) {
      var l = Dc(e.nativeEvent);
      if (l === null) {
        l = e.nativeEvent;
        var a = new l.constructor(l.type, l);
        ((Hi = a), l.target.dispatchEvent(a), (Hi = null));
      } else return ((t = na(l)), t !== null && Fr(t), (e.blockedOn = l), !1);
      t.shift();
    }
    return !0;
  }
  function lo(e, t, l) {
    ii(e) && l.delete(t);
  }
  function H3() {
    ((Uc = !1),
      Al !== null && ii(Al) && (Al = null),
      _l !== null && ii(_l) && (_l = null),
      Cl !== null && ii(Cl) && (Cl = null),
      On.forEach(lo),
      Dn.forEach(lo));
  }
  function ui(e, t) {
    e.blockedOn === t &&
      ((e.blockedOn = null),
        Uc ||
        ((Uc = !0),
          c.unstable_scheduleCallback(c.unstable_NormalPriority, H3)));
  }
  var ci = null;
  function ao(e) {
    ci !== e &&
      ((ci = e),
        c.unstable_scheduleCallback(c.unstable_NormalPriority, function () {
          ci === e && (ci = null);
          for (var t = 0; t < e.length; t += 3) {
            var l = e[t],
              a = e[t + 1],
              n = e[t + 2];
            if (typeof a != "function") {
              if (Hc(a || l) === null) continue;
              break;
            }
            var i = na(l);
            i !== null &&
              (e.splice(t, 3),
                (t -= 3),
                Du(i, { pending: !0, data: n, method: l.method, action: a }, a, n));
          }
        }));
  }
  function La(e) {
    function t(h) {
      return ui(h, e);
    }
    (Al !== null && ui(Al, e),
      _l !== null && ui(_l, e),
      Cl !== null && ui(Cl, e),
      On.forEach(t),
      Dn.forEach(t));
    for (var l = 0; l < Rl.length; l++) {
      var a = Rl[l];
      a.blockedOn === e && (a.blockedOn = null);
    }
    for (; 0 < Rl.length && ((l = Rl[0]), l.blockedOn === null);)
      (to(l), l.blockedOn === null && Rl.shift());
    if (((l = (e.ownerDocument || e).$$reactFormReplay), l != null))
      for (a = 0; a < l.length; a += 3) {
        var n = l[a],
          i = l[a + 1],
          s = n[et] || null;
        if (typeof i == "function") s || ao(l);
        else if (s) {
          var f = null;
          if (i && i.hasAttribute("formAction")) {
            if (((n = i), (s = i[et] || null))) f = s.formAction;
            else if (Hc(n) !== null) continue;
          } else f = s.action;
          (typeof f == "function" ? (l[a + 1] = f) : (l.splice(a, 3), (a -= 3)),
            ao(l));
        }
      }
  }
  function no() {
    function e(i) {
      i.canIntercept &&
        i.info === "react-transition" &&
        i.intercept({
          handler: function () {
            return new Promise(function (s) {
              return (n = s);
            });
          },
          focusReset: "manual",
          scroll: "manual",
        });
    }
    function t() {
      (n !== null && (n(), (n = null)), a || setTimeout(l, 20));
    }
    function l() {
      if (!a && !navigation.transition) {
        var i = navigation.currentEntry;
        i &&
          i.url != null &&
          navigation.navigate(i.url, {
            state: i.getState(),
            info: "react-transition",
            history: "replace",
          });
      }
    }
    if (typeof navigation == "object") {
      var a = !1,
        n = null;
      return (
        navigation.addEventListener("navigate", e),
        navigation.addEventListener("navigatesuccess", t),
        navigation.addEventListener("navigateerror", t),
        setTimeout(l, 100),
        function () {
          ((a = !0),
            navigation.removeEventListener("navigate", e),
            navigation.removeEventListener("navigatesuccess", t),
            navigation.removeEventListener("navigateerror", t),
            n !== null && (n(), (n = null)));
        }
      );
    }
  }
  function qc(e) {
    this._internalRoot = e;
  }
  ((si.prototype.render = qc.prototype.render =
    function (e) {
      var t = this._internalRoot;
      if (t === null) throw Error(o(409));
      var l = t.current,
        a = gt();
      $r(l, a, e, t, null, null);
    }),
    (si.prototype.unmount = qc.prototype.unmount =
      function () {
        var e = this._internalRoot;
        if (e !== null) {
          this._internalRoot = null;
          var t = e.containerInfo;
          ($r(e.current, 2, null, e, null, null), k1(), (t[la] = null));
        }
      }));
  function si(e) {
    this._internalRoot = e;
  }
  si.prototype.unstable_scheduleHydration = function (e) {
    if (e) {
      var t = h0();
      e = { blockedOn: null, target: e, priority: t };
      for (var l = 0; l < Rl.length && t !== 0 && t < Rl[l].priority; l++);
      (Rl.splice(l, 0, e), l === 0 && to(e));
    }
  };
  var io = r.version;
  if (io !== "19.2.3") throw Error(o(527, io, "19.2.3"));
  q.findDOMNode = function (e) {
    var t = e._reactInternals;
    if (t === void 0)
      throw typeof e.render == "function"
        ? Error(o(188))
        : ((e = Object.keys(e).join(",")), Error(o(268, e)));
    return (
      (e = g(t)),
      (e = e !== null ? C(e) : null),
      (e = e === null ? null : e.stateNode),
      e
    );
  };
  var U3 = {
    bundleType: 0,
    version: "19.2.3",
    rendererPackageName: "react-dom",
    currentDispatcherRef: _,
    reconcilerVersion: "19.2.3",
  };
  if (typeof __REACT_DEVTOOLS_GLOBAL_HOOK__ < "u") {
    var ri = __REACT_DEVTOOLS_GLOBAL_HOOK__;
    if (!ri.isDisabled && ri.supportsFiber)
      try {
        ((Ga = ri.inject(U3)), (rt = ri));
      } catch { }
  }
  return (
    (qn.createRoot = function (e, t) {
      if (!m(e)) throw Error(o(299));
      var l = !1,
        a = "",
        n = d2,
        i = m2,
        s = h2;
      return (
        t != null &&
        (t.unstable_strictMode === !0 && (l = !0),
          t.identifierPrefix !== void 0 && (a = t.identifierPrefix),
          t.onUncaughtError !== void 0 && (n = t.onUncaughtError),
          t.onCaughtError !== void 0 && (i = t.onCaughtError),
          t.onRecoverableError !== void 0 && (s = t.onRecoverableError)),
        (t = Kr(e, 1, !1, null, null, l, a, null, n, i, s, no)),
        (e[la] = t.current),
        yc(e),
        new qc(t)
      );
    }),
    (qn.hydrateRoot = function (e, t, l) {
      if (!m(e)) throw Error(o(299));
      var a = !1,
        n = "",
        i = d2,
        s = m2,
        f = h2,
        h = null;
      return (
        l != null &&
        (l.unstable_strictMode === !0 && (a = !0),
          l.identifierPrefix !== void 0 && (n = l.identifierPrefix),
          l.onUncaughtError !== void 0 && (i = l.onUncaughtError),
          l.onCaughtError !== void 0 && (s = l.onCaughtError),
          l.onRecoverableError !== void 0 && (f = l.onRecoverableError),
          l.formState !== void 0 && (h = l.formState)),
        (t = Kr(e, 1, !0, t, l ?? null, a, n, h, i, s, f, no)),
        (t.context = Jr(null)),
        (l = t.current),
        (a = gt()),
        (a = Mi(a)),
        (n = gl(a)),
        (n.callback = null),
        yl(l, n, a),
        (l = a),
        (t.current.lanes = l),
        Qa(t, l),
        Bt(t),
        (e[la] = t.current),
        yc(e),
        new si(t)
      );
    }),
    (qn.version = "19.2.3"),
    qn
  );
}
var xo;
function Z3() {
  if (xo) return Vc.exports;
  xo = 1;
  function c() {
    if (
      !(
        typeof __REACT_DEVTOOLS_GLOBAL_HOOK__ > "u" ||
        typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE != "function"
      )
    )
      try {
        __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE(c);
      } catch (r) {
        console.error(r);
      }
  }
  return (c(), (Vc.exports = Q3()), Vc.exports);
}
var K3 = Z3();
const Mo = (...c) =>
  c
    .filter((r, d, o) => !!r && r.trim() !== "" && o.indexOf(r) === d)
    .join(" ")
    .trim();
const J3 = (c) => c.replace(/([a-z0-9])([A-Z])/g, "$1-$2").toLowerCase();
const $3 = (c) =>
  c.replace(/^([A-Z])|[\s-_]+(\w)/g, (r, d, o) =>
    o ? o.toUpperCase() : d.toLowerCase(),
  );
const go = (c) => {
  const r = $3(c);
  return r.charAt(0).toUpperCase() + r.slice(1);
};
var W3 = {
  xmlns: "http://www.w3.org/2000/svg",
  width: 24,
  height: 24,
  viewBox: "0 0 24 24",
  fill: "none",
  stroke: "currentColor",
  strokeWidth: 2,
  strokeLinecap: "round",
  strokeLinejoin: "round",
};
const F3 = (c) => {
  for (const r in c)
    if (r.startsWith("aria-") || r === "role" || r === "title") return !0;
  return !1;
};
const I3 = M.forwardRef(
  (
    {
      color: c = "currentColor",
      size: r = 24,
      strokeWidth: d = 2,
      absoluteStrokeWidth: o,
      className: m = "",
      children: p,
      iconNode: b,
      ...T
    },
    j,
  ) =>
    M.createElement(
      "svg",
      {
        ref: j,
        ...W3,
        width: r,
        height: r,
        stroke: c,
        strokeWidth: o ? (Number(d) * 24) / Number(r) : d,
        className: Mo("lucide", m),
        ...(!p && !F3(T) && { "aria-hidden": "true" }),
        ...T,
      },
      [
        ...b.map(([g, C]) => M.createElement(g, C)),
        ...(Array.isArray(p) ? p : [p]),
      ],
    ),
);
const ae = (c, r) => {
  const d = M.forwardRef(({ className: o, ...m }, p) =>
    M.createElement(I3, {
      ref: p,
      iconNode: r,
      className: Mo(`lucide-${J3(go(c))}`, `lucide-${c}`, o),
      ...m,
    }),
  );
  return ((d.displayName = go(c)), d);
};
const P3 = [
  [
    "path",
    {
      d: "M22 12h-2.48a2 2 0 0 0-1.93 1.46l-2.35 8.36a.25.25 0 0 1-.48 0L9.24 2.18a.25.25 0 0 0-.48 0l-2.35 8.36A2 2 0 0 1 4.49 12H2",
      key: "169zse",
    },
  ],
],
  e5 = ae("activity", P3);
const t5 = [
  ["path", { d: "M5 12h14", key: "1ays0h" }],
  ["path", { d: "m12 5 7 7-7 7", key: "xquz4c" }],
],
  Ln = ae("arrow-right", t5);
const l5 = [
  [
    "path",
    {
      d: "m15.477 12.89 1.515 8.526a.5.5 0 0 1-.81.47l-3.58-2.687a1 1 0 0 0-1.197 0l-3.586 2.686a.5.5 0 0 1-.81-.469l1.514-8.526",
      key: "1yiouv",
    },
  ],
  ["circle", { cx: "12", cy: "8", r: "6", key: "1vp47v" }],
],
  Wc = ae("award", l5);
const a5 = [
  ["path", { d: "M12 7v14", key: "1akyts" }],
  [
    "path",
    {
      d: "M3 18a1 1 0 0 1-1-1V4a1 1 0 0 1 1-1h5a4 4 0 0 1 4 4 4 4 0 0 1 4-4h5a1 1 0 0 1 1 1v13a1 1 0 0 1-1 1h-6a3 3 0 0 0-3 3 3 3 0 0 0-3-3z",
      key: "ruj8y",
    },
  ],
],
  Fc = ae("book-open", a5);
const n5 = [
  [
    "path",
    {
      d: "M17 3a2 2 0 0 1 2 2v15a1 1 0 0 1-1.496.868l-4.512-2.578a2 2 0 0 0-1.984 0l-4.512 2.578A1 1 0 0 1 5 20V5a2 2 0 0 1 2-2z",
      key: "oz39mx",
    },
  ],
  ["path", { d: "m9 10 2 2 4-4", key: "1gnqz4" }],
],
  i5 = ae("bookmark-check", n5);
const u5 = [
  ["path", { d: "M12 18V5", key: "adv99a" }],
  [
    "path",
    { d: "M15 13a4.17 4.17 0 0 1-3-4 4.17 4.17 0 0 1-3 4", key: "1e3is1" },
  ],
  [
    "path",
    { d: "M17.598 6.5A3 3 0 1 0 12 5a3 3 0 1 0-5.598 1.5", key: "1gqd8o" },
  ],
  ["path", { d: "M17.997 5.125a4 4 0 0 1 2.526 5.77", key: "iwvgf7" }],
  ["path", { d: "M18 18a4 4 0 0 0 2-7.464", key: "efp6ie" }],
  [
    "path",
    {
      d: "M19.967 17.483A4 4 0 1 1 12 18a4 4 0 1 1-7.967-.517",
      key: "1gq6am",
    },
  ],
  ["path", { d: "M6 18a4 4 0 0 1-2-7.464", key: "k1g0md" }],
  ["path", { d: "M6.003 5.125a4 4 0 0 0-2.526 5.77", key: "q97ue3" }],
],
  c5 = ae("brain", u5);
const s5 = [
  ["path", { d: "M12 12h.01", key: "1mp3jc" }],
  ["path", { d: "M16 6V4a2 2 0 0 0-2-2h-4a2 2 0 0 0-2 2v2", key: "1ksdt3" }],
  ["path", { d: "M22 13a18.15 18.15 0 0 1-20 0", key: "12hx5q" }],
  [
    "rect",
    { width: "20", height: "14", x: "2", y: "6", rx: "2", key: "i6l2r4" },
  ],
],
  r5 = ae("briefcase-business", s5);
const o5 = [
  ["path", { d: "M16 20V4a2 2 0 0 0-2-2h-4a2 2 0 0 0-2 2v16", key: "jecpp" }],
  [
    "rect",
    { width: "20", height: "14", x: "2", y: "6", rx: "2", key: "i6l2r4" },
  ],
],
  f5 = ae("briefcase", o5);
const d5 = [
  ["path", { d: "M12 20v-9", key: "1qisl0" }],
  [
    "path",
    {
      d: "M14 7a4 4 0 0 1 4 4v3a6 6 0 0 1-12 0v-3a4 4 0 0 1 4-4z",
      key: "uouzyp",
    },
  ],
  ["path", { d: "M14.12 3.88 16 2", key: "qol33r" }],
  ["path", { d: "M21 21a4 4 0 0 0-3.81-4", key: "1b0z45" }],
  ["path", { d: "M21 5a4 4 0 0 1-3.55 3.97", key: "5cxbf6" }],
  ["path", { d: "M22 13h-4", key: "1jl80f" }],
  ["path", { d: "M3 21a4 4 0 0 1 3.81-4", key: "1fjd4g" }],
  ["path", { d: "M3 5a4 4 0 0 0 3.55 3.97", key: "1d7oge" }],
  ["path", { d: "M6 13H2", key: "82j7cp" }],
  ["path", { d: "m8 2 1.88 1.88", key: "fmnt4t" }],
  ["path", { d: "M9 7.13V6a3 3 0 1 1 6 0v1.13", key: "1vgav8" }],
],
  m5 = ae("bug", d5);
const h5 = [
  ["path", { d: "M12 10h.01", key: "1nrarc" }],
  ["path", { d: "M12 14h.01", key: "1etili" }],
  ["path", { d: "M12 6h.01", key: "1vi96p" }],
  ["path", { d: "M16 10h.01", key: "1m94wz" }],
  ["path", { d: "M16 14h.01", key: "1gbofw" }],
  ["path", { d: "M16 6h.01", key: "1x0f13" }],
  ["path", { d: "M8 10h.01", key: "19clt8" }],
  ["path", { d: "M8 14h.01", key: "6423bh" }],
  ["path", { d: "M8 6h.01", key: "1dz90k" }],
  ["path", { d: "M9 22v-3a1 1 0 0 1 1-1h4a1 1 0 0 1 1 1v3", key: "cabbwy" }],
  [
    "rect",
    { x: "4", y: "2", width: "16", height: "20", rx: "2", key: "1uxh74" },
  ],
],
  p5 = ae("building", h5);
const x5 = [
  ["path", { d: "M5 21v-6", key: "1hz6c0" }],
  ["path", { d: "M12 21V9", key: "uvy0l4" }],
  ["path", { d: "M19 21V3", key: "11j9sm" }],
],
  g5 = ae("chart-no-axes-column-increasing", x5);
const y5 = [
  ["circle", { cx: "12", cy: "12", r: "10", key: "1mglay" }],
  ["line", { x1: "12", x2: "12", y1: "8", y2: "12", key: "1pkeuh" }],
  ["line", { x1: "12", x2: "12.01", y1: "16", y2: "16", key: "4dfq90" }],
],
  v5 = ae("circle-alert", y5);
const b5 = [
  ["path", { d: "M21.801 10A10 10 0 1 1 17 3.335", key: "yps3ct" }],
  ["path", { d: "m9 11 3 3L22 4", key: "1pflzl" }],
],
  ta = ae("circle-check-big", b5);
const j5 = [
  ["path", { d: "M12 6v6l4 2", key: "mmk7yg" }],
  ["circle", { cx: "12", cy: "12", r: "10", key: "1mglay" }],
],
  To = ae("clock", j5);
const S5 = [
  ["path", { d: "m16 18 6-6-6-6", key: "eg8j8" }],
  ["path", { d: "m8 6-6 6 6 6", key: "ppft3o" }],
],
  Ao = ae("code", S5);
const N5 = [
  [
    "path",
    {
      d: "M21.42 10.922a1 1 0 0 0-.019-1.838L12.83 5.18a2 2 0 0 0-1.66 0L2.6 9.08a1 1 0 0 0 0 1.832l8.57 3.908a2 2 0 0 0 1.66 0z",
      key: "j76jl0",
    },
  ],
  ["path", { d: "M22 10v6", key: "1lu8f3" }],
  ["path", { d: "M6 12.5V16a6 3 0 0 0 12 0v-3.5", key: "1r8lef" }],
],
  z5 = ae("graduation-cap", N5);
const w5 = [
  ["path", { d: "m11 17 2 2a1 1 0 1 0 3-3", key: "efffak" }],
  [
    "path",
    {
      d: "m14 14 2.5 2.5a1 1 0 1 0 3-3l-3.88-3.88a3 3 0 0 0-4.24 0l-.88.88a1 1 0 1 1-3-3l2.81-2.81a5.79 5.79 0 0 1 7.06-.87l.47.28a2 2 0 0 0 1.42.25L21 4",
      key: "9pr0kb",
    },
  ],
  ["path", { d: "m21 3 1 11h-2", key: "1tisrp" }],
  ["path", { d: "M3 3 2 14l6.5 6.5a1 1 0 1 0 3-3", key: "1uvwmv" }],
  ["path", { d: "M3 4h8", key: "1ep09j" }],
],
  E5 = ae("handshake", w5);
const M5 = [
  [
    "path",
    {
      d: "M3 11h3a2 2 0 0 1 2 2v3a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-5Zm0 0a9 9 0 1 1 18 0m0 0v5a2 2 0 0 1-2 2h-1a2 2 0 0 1-2-2v-3a2 2 0 0 1 2-2h3Z",
      key: "12oyoe",
    },
  ],
  ["path", { d: "M21 16v2a4 4 0 0 1-4 4h-5", key: "1x7m43" }],
],
  T5 = ae("headset", M5);
const A5 = [
  ["path", { d: "m22 7-8.991 5.727a2 2 0 0 1-2.009 0L2 7", key: "132q7q" }],
  [
    "rect",
    { x: "2", y: "4", width: "20", height: "16", rx: "2", key: "izxlao" },
  ],
],
  Ic = ae("mail", A5);
const _5 = [
  [
    "path",
    {
      d: "M20 10c0 4.993-5.539 10.193-7.399 11.799a1 1 0 0 1-1.202 0C9.539 20.193 4 14.993 4 10a8 8 0 0 1 16 0",
      key: "1r0f0z",
    },
  ],
  ["circle", { cx: "12", cy: "10", r: "3", key: "ilqhr7" }],
],
  _o = ae("map-pin", _5);
const C5 = [
  [
    "path",
    {
      d: "M11 6a13 13 0 0 0 8.4-2.8A1 1 0 0 1 21 4v12a1 1 0 0 1-1.6.8A13 13 0 0 0 11 14H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2z",
      key: "q8bfy3",
    },
  ],
  [
    "path",
    {
      d: "M6 14a12 12 0 0 0 2.4 7.2 2 2 0 0 0 3.2-2.4A8 8 0 0 1 10 14",
      key: "1853fq",
    },
  ],
  ["path", { d: "M8 6v8", key: "15ugcq" }],
],
  R5 = ae("megaphone", C5);
const O5 = [
  ["path", { d: "M4 5h16", key: "1tepv9" }],
  ["path", { d: "M4 12h16", key: "1lakjw" }],
  ["path", { d: "M4 19h16", key: "1djgab" }],
],
  D5 = ae("menu", O5);
const H5 = [
  [
    "path",
    {
      d: "M2.992 16.342a2 2 0 0 1 .094 1.167l-1.065 3.29a1 1 0 0 0 1.236 1.168l3.413-.998a2 2 0 0 1 1.099.092 10 10 0 1 0-4.777-4.719",
      key: "1sd12s",
    },
  ],
],
  U5 = ae("message-circle", H5);
const q5 = [
  [
    "rect",
    { x: "16", y: "16", width: "6", height: "6", rx: "1", key: "4q2zg0" },
  ],
  [
    "rect",
    { x: "2", y: "16", width: "6", height: "6", rx: "1", key: "8cvhb9" },
  ],
  [
    "rect",
    { x: "9", y: "2", width: "6", height: "6", rx: "1", key: "1egb70" },
  ],
  ["path", { d: "M5 16v-3a1 1 0 0 1 1-1h12a1 1 0 0 1 1 1v3", key: "1jsf9p" }],
  ["path", { d: "M12 12V8", key: "2874zd" }],
],
  B5 = ae("network", q5);
const L5 = [
  [
    "path",
    {
      d: "M13.832 16.568a1 1 0 0 0 1.213-.303l.355-.465A2 2 0 0 1 17 15h3a2 2 0 0 1 2 2v3a2 2 0 0 1-2 2A18 18 0 0 1 2 4a2 2 0 0 1 2-2h3a2 2 0 0 1 2 2v3a2 2 0 0 1-.8 1.6l-.468.351a1 1 0 0 0-.292 1.233 14 14 0 0 0 6.392 6.384",
      key: "9njp5v",
    },
  ],
],
  Vn = ae("phone", L5);
const V5 = [
  [
    "path",
    {
      d: "M21 12a9 9 0 0 0-9-9 9.75 9.75 0 0 0-6.74 2.74L3 8",
      key: "14sxne",
    },
  ],
  ["path", { d: "M3 3v5h5", key: "1xhq8a" }],
  [
    "path",
    {
      d: "M3 12a9 9 0 0 0 9 9 9.75 9.75 0 0 0 6.74-2.74L21 16",
      key: "1hlbsb",
    },
  ],
  ["path", { d: "M16 16h5v5", key: "ccwih5" }],
],
  Co = ae("refresh-ccw", V5);
const Y5 = [
  [
    "path",
    {
      d: "M14.536 21.686a.5.5 0 0 0 .937-.024l6.5-19a.496.496 0 0 0-.635-.635l-19 6.5a.5.5 0 0 0-.024.937l7.93 3.18a2 2 0 0 1 1.112 1.11z",
      key: "1ffxy3",
    },
  ],
  ["path", { d: "m21.854 2.147-10.94 10.939", key: "12cjpa" }],
],
  Ro = ae("send", Y5);
const k5 = [
  [
    "path",
    {
      d: "M20 13c0 5-3.5 7.5-7.66 8.95a1 1 0 0 1-.67-.01C7.5 20.5 4 18 4 13V6a1 1 0 0 1 1-1c2 0 4.5-1.2 6.24-2.72a1.17 1.17 0 0 1 1.52 0C14.51 3.81 17 5 19 5a1 1 0 0 1 1 1z",
      key: "oel41y",
    },
  ],
  ["path", { d: "m9 12 2 2 4-4", key: "dzmm74" }],
],
  G5 = ae("shield-check", k5);
const X5 = [
  [
    "path",
    {
      d: "M20 13c0 5-3.5 7.5-7.66 8.95a1 1 0 0 1-.67-.01C7.5 20.5 4 18 4 13V6a1 1 0 0 1 1-1c2 0 4.5-1.2 6.24-2.72a1.17 1.17 0 0 1 1.52 0C14.51 3.81 17 5 19 5a1 1 0 0 1 1 1z",
      key: "oel41y",
    },
  ],
],
  Q5 = ae("shield", X5);
const Z5 = [
  [
    "path",
    {
      d: "M11.525 2.295a.53.53 0 0 1 .95 0l2.31 4.679a2.123 2.123 0 0 0 1.595 1.16l5.166.756a.53.53 0 0 1 .294.904l-3.736 3.638a2.123 2.123 0 0 0-.611 1.878l.882 5.14a.53.53 0 0 1-.771.56l-4.618-2.428a2.122 2.122 0 0 0-1.973 0L6.396 21.01a.53.53 0 0 1-.77-.56l.881-5.139a2.122 2.122 0 0 0-.611-1.879L2.16 9.795a.53.53 0 0 1 .294-.906l5.165-.755a2.122 2.122 0 0 0 1.597-1.16z",
      key: "r04s7s",
    },
  ],
],
  Oo = ae("star", Z5);
const K5 = [
  ["circle", { cx: "12", cy: "12", r: "10", key: "1mglay" }],
  ["circle", { cx: "12", cy: "12", r: "6", key: "1vlfrh" }],
  ["circle", { cx: "12", cy: "12", r: "2", key: "1c9p78" }],
],
  J5 = ae("target", K5);
const $5 = [
  [
    "path",
    {
      d: "m10.065 12.493-6.18 1.318a.934.934 0 0 1-1.108-.702l-.537-2.15a1.07 1.07 0 0 1 .691-1.265l13.504-4.44",
      key: "k4qptu",
    },
  ],
  ["path", { d: "m13.56 11.747 4.332-.924", key: "19l80z" }],
  ["path", { d: "m16 21-3.105-6.21", key: "7oh9d" }],
  [
    "path",
    {
      d: "M16.485 5.94a2 2 0 0 1 1.455-2.425l1.09-.272a1 1 0 0 1 1.212.727l1.515 6.06a1 1 0 0 1-.727 1.213l-1.09.272a2 2 0 0 1-2.425-1.455z",
      key: "m7xp4m",
    },
  ],
  ["path", { d: "m6.158 8.633 1.114 4.456", key: "74o979" }],
  ["path", { d: "m8 21 3.105-6.21", key: "1fvxut" }],
  ["circle", { cx: "12", cy: "13", r: "2", key: "1c1ljs" }],
],
  W5 = ae("telescope", $5);
const F5 = [
  [
    "path",
    {
      d: "M21 7 6.82 21.18a2.83 2.83 0 0 1-3.99-.01a2.83 2.83 0 0 1 0-4L17 3",
      key: "1ub6xw",
    },
  ],
  ["path", { d: "m16 2 6 6", key: "1gw87d" }],
  ["path", { d: "M12 16H4", key: "1cjfip" }],
],
  I5 = ae("test-tube-diagonal", F5);
const P5 = [
  ["path", { d: "M16 12v4", key: "vf1vip" }],
  [
    "path",
    {
      d: "M16 6a2 2 0 0 1 1.414.586l4 4A2 2 0 0 1 22 12v7a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2v-7a2 2 0 0 1 .586-1.414l4-4A2 2 0 0 1 8 6z",
      key: "1h1rvn",
    },
  ],
  ["path", { d: "M16 6V4a2 2 0 0 0-2-2h-4a2 2 0 0 0-2 2v2", key: "1ksdt3" }],
  ["path", { d: "M2 14h20", key: "myj16y" }],
  ["path", { d: "M8 12v4", key: "1w4uao" }],
],
  e6 = ae("toolbox", P5);
const t6 = [
  ["path", { d: "M16 7h6v6", key: "box55l" }],
  ["path", { d: "m22 7-8.5 8.5-5-5L2 17", key: "1t1m79" }],
],
  l6 = ae("trending-up", t6);
const a6 = [
  [
    "path",
    {
      d: "m21.73 18-8-14a2 2 0 0 0-3.48 0l-8 14A2 2 0 0 0 4 21h16a2 2 0 0 0 1.73-3",
      key: "wmoenq",
    },
  ],
  ["path", { d: "M12 9v4", key: "juzpu7" }],
  ["path", { d: "M12 17h.01", key: "p32p05" }],
],
  n6 = ae("triangle-alert", a6);
const i6 = [
  ["path", { d: "M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2", key: "1yyitq" }],
  ["circle", { cx: "9", cy: "7", r: "4", key: "nufk8" }],
  ["line", { x1: "19", x2: "19", y1: "8", y2: "14", key: "1bvyxn" }],
  ["line", { x1: "22", x2: "16", y1: "11", y2: "11", key: "1shjgl" }],
],
  u6 = ae("user-plus", i6);
const c6 = [
  ["path", { d: "M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2", key: "1yyitq" }],
  ["path", { d: "M16 3.128a4 4 0 0 1 0 7.744", key: "16gr8j" }],
  ["path", { d: "M22 21v-2a4 4 0 0 0-3-3.87", key: "kshegd" }],
  ["circle", { cx: "9", cy: "7", r: "4", key: "nufk8" }],
],
  Do = ae("users", c6);
const s6 = [
  ["path", { d: "M18 6 6 18", key: "1bl5f8" }],
  ["path", { d: "m6 6 12 12", key: "d8bk6v" }],
],
  r6 = ae("x", s6);
var yo = "popstate";
function o6(c = {}) {
  function r(o, m) {
    let { pathname: p, search: b, hash: T } = o.location;
    return Kc(
      "",
      { pathname: p, search: b, hash: T },
      (m.state && m.state.usr) || null,
      (m.state && m.state.key) || "default",
    );
  }
  function d(o, m) {
    return typeof m == "string" ? m : Yn(m);
  }
  return d6(r, d, null, c);
}
function Me(c, r) {
  if (c === !1 || c === null || typeof c > "u") throw new Error(r);
}
function Lt(c, r) {
  if (!c) {
    typeof console < "u" && console.warn(r);
    try {
      throw new Error(r);
    } catch { }
  }
}
function f6() {
  return Math.random().toString(36).substring(2, 10);
}
function vo(c, r) {
  return { usr: c.state, key: c.key, idx: r };
}
function Kc(c, r, d = null, o) {
  return {
    pathname: typeof c == "string" ? c : c.pathname,
    search: "",
    hash: "",
    ...(typeof r == "string" ? Va(r) : r),
    state: d,
    key: (r && r.key) || o || f6(),
  };
}
function Yn({ pathname: c = "/", search: r = "", hash: d = "" }) {
  return (
    r && r !== "?" && (c += r.charAt(0) === "?" ? r : "?" + r),
    d && d !== "#" && (c += d.charAt(0) === "#" ? d : "#" + d),
    c
  );
}
function Va(c) {
  let r = {};
  if (c) {
    let d = c.indexOf("#");
    d >= 0 && ((r.hash = c.substring(d)), (c = c.substring(0, d)));
    let o = c.indexOf("?");
    (o >= 0 && ((r.search = c.substring(o)), (c = c.substring(0, o))),
      c && (r.pathname = c));
  }
  return r;
}
function d6(c, r, d, o = {}) {
  let { window: m = document.defaultView, v5Compat: p = !1 } = o,
    b = m.history,
    T = "POP",
    j = null,
    g = C();
  g == null && ((g = 0), b.replaceState({ ...b.state, idx: g }, ""));
  function C() {
    return (b.state || { idx: null }).idx;
  }
  function w() {
    T = "POP";
    let V = C(),
      Z = V == null ? null : V - g;
    ((g = V), j && j({ action: T, location: G.location, delta: Z }));
  }
  function U(V, Z) {
    T = "PUSH";
    let Y = Kc(G.location, V, Z);
    g = C() + 1;
    let J = vo(Y, g),
      xe = G.createHref(Y);
    try {
      b.pushState(J, "", xe);
    } catch (ge) {
      if (ge instanceof DOMException && ge.name === "DataCloneError") throw ge;
      m.location.assign(xe);
    }
    p && j && j({ action: T, location: G.location, delta: 1 });
  }
  function Q(V, Z) {
    T = "REPLACE";
    let Y = Kc(G.location, V, Z);
    g = C();
    let J = vo(Y, g),
      xe = G.createHref(Y);
    (b.replaceState(J, "", xe),
      p && j && j({ action: T, location: G.location, delta: 0 }));
  }
  function W(V) {
    return m6(V);
  }
  let G = {
    get action() {
      return T;
    },
    get location() {
      return c(m, b);
    },
    listen(V) {
      if (j) throw new Error("A history only accepts one active listener");
      return (
        m.addEventListener(yo, w),
        (j = V),
        () => {
          (m.removeEventListener(yo, w), (j = null));
        }
      );
    },
    createHref(V) {
      return r(m, V);
    },
    createURL: W,
    encodeLocation(V) {
      let Z = W(V);
      return { pathname: Z.pathname, search: Z.search, hash: Z.hash };
    },
    push: U,
    replace: Q,
    go(V) {
      return b.go(V);
    },
  };
  return G;
}
function m6(c, r = !1) {
  let d = "http://localhost";
  (typeof window < "u" &&
    (d =
      window.location.origin !== "null"
        ? window.location.origin
        : window.location.href),
    Me(d, "No window.location.(origin|href) available to create URL"));
  let o = typeof c == "string" ? c : Yn(c);
  return (
    (o = o.replace(/ $/, "%20")),
    !r && o.startsWith("//") && (o = d + o),
    new URL(o, d)
  );
}
function Ho(c, r, d = "/") {
  return h6(c, r, d, !1);
}
function h6(c, r, d, o) {
  let m = typeof r == "string" ? Va(r) : r,
    p = ul(m.pathname || "/", d);
  if (p == null) return null;
  let b = Uo(c);
  p6(b);
  let T = null;
  for (let j = 0; T == null && j < b.length; ++j) {
    let g = E6(p);
    T = z6(b[j], g, o);
  }
  return T;
}
function Uo(c, r = [], d = [], o = "", m = !1) {
  let p = (b, T, j = m, g) => {
    let C = {
      relativePath: g === void 0 ? b.path || "" : g,
      caseSensitive: b.caseSensitive === !0,
      childrenIndex: T,
      route: b,
    };
    if (C.relativePath.startsWith("/")) {
      if (!C.relativePath.startsWith(o) && j) return;
      (Me(
        C.relativePath.startsWith(o),
        `Absolute route path "${C.relativePath}" nested under path "${o}" is not valid. An absolute child route path must start with the combined path of all its parent routes.`,
      ),
        (C.relativePath = C.relativePath.slice(o.length)));
    }
    let w = il([o, C.relativePath]),
      U = d.concat(C);
    (b.children &&
      b.children.length > 0 &&
      (Me(
        b.index !== !0,
        `Index routes must not have child routes. Please remove all child routes from route path "${w}".`,
      ),
        Uo(b.children, r, U, w, j)),
      !(b.path == null && !b.index) &&
      r.push({ path: w, score: S6(w, b.index), routesMeta: U }));
  };
  return (
    c.forEach((b, T) => {
      if (b.path === "" || !b.path?.includes("?")) p(b, T);
      else for (let j of qo(b.path)) p(b, T, !0, j);
    }),
    r
  );
}
function qo(c) {
  let r = c.split("/");
  if (r.length === 0) return [];
  let [d, ...o] = r,
    m = d.endsWith("?"),
    p = d.replace(/\?$/, "");
  if (o.length === 0) return m ? [p, ""] : [p];
  let b = qo(o.join("/")),
    T = [];
  return (
    T.push(...b.map((j) => (j === "" ? p : [p, j].join("/")))),
    m && T.push(...b),
    T.map((j) => (c.startsWith("/") && j === "" ? "/" : j))
  );
}
function p6(c) {
  c.sort((r, d) =>
    r.score !== d.score
      ? d.score - r.score
      : N6(
        r.routesMeta.map((o) => o.childrenIndex),
        d.routesMeta.map((o) => o.childrenIndex),
      ),
  );
}
var x6 = /^:[\w-]+$/,
  g6 = 3,
  y6 = 2,
  v6 = 1,
  b6 = 10,
  j6 = -2,
  bo = (c) => c === "*";
function S6(c, r) {
  let d = c.split("/"),
    o = d.length;
  return (
    d.some(bo) && (o += j6),
    r && (o += y6),
    d
      .filter((m) => !bo(m))
      .reduce((m, p) => m + (x6.test(p) ? g6 : p === "" ? v6 : b6), o)
  );
}
function N6(c, r) {
  return c.length === r.length && c.slice(0, -1).every((o, m) => o === r[m])
    ? c[c.length - 1] - r[r.length - 1]
    : 0;
}
function z6(c, r, d = !1) {
  let { routesMeta: o } = c,
    m = {},
    p = "/",
    b = [];
  for (let T = 0; T < o.length; ++T) {
    let j = o[T],
      g = T === o.length - 1,
      C = p === "/" ? r : r.slice(p.length) || "/",
      w = xi(
        { path: j.relativePath, caseSensitive: j.caseSensitive, end: g },
        C,
      ),
      U = j.route;
    if (
      (!w &&
        g &&
        d &&
        !o[o.length - 1].route.index &&
        (w = xi(
          { path: j.relativePath, caseSensitive: j.caseSensitive, end: !1 },
          C,
        )),
        !w)
    )
      return null;
    (Object.assign(m, w.params),
      b.push({
        params: m,
        pathname: il([p, w.pathname]),
        pathnameBase: _6(il([p, w.pathnameBase])),
        route: U,
      }),
      w.pathnameBase !== "/" && (p = il([p, w.pathnameBase])));
  }
  return b;
}
function xi(c, r) {
  typeof c == "string" && (c = { path: c, caseSensitive: !1, end: !0 });
  let [d, o] = w6(c.path, c.caseSensitive, c.end),
    m = r.match(d);
  if (!m) return null;
  let p = m[0],
    b = p.replace(/(.)\/+$/, "$1"),
    T = m.slice(1);
  return {
    params: o.reduce((g, { paramName: C, isOptional: w }, U) => {
      if (C === "*") {
        let W = T[U] || "";
        b = p.slice(0, p.length - W.length).replace(/(.)\/+$/, "$1");
      }
      const Q = T[U];
      return (
        w && !Q ? (g[C] = void 0) : (g[C] = (Q || "").replace(/%2F/g, "/")),
        g
      );
    }, {}),
    pathname: p,
    pathnameBase: b,
    pattern: c,
  };
}
function w6(c, r = !1, d = !0) {
  Lt(
    c === "*" || !c.endsWith("*") || c.endsWith("/*"),
    `Route path "${c}" will be treated as if it were "${c.replace(/\*$/, "/*")}" because the \`*\` character must always follow a \`/\` in the pattern. To get rid of this warning, please change the route path to "${c.replace(/\*$/, "/*")}".`,
  );
  let o = [],
    m =
      "^" +
      c
        .replace(/\/*\*?$/, "")
        .replace(/^\/*/, "/")
        .replace(/[\\.*+^${}|()[\]]/g, "\\$&")
        .replace(
          /\/:([\w-]+)(\?)?/g,
          (b, T, j) => (
            o.push({ paramName: T, isOptional: j != null }),
            j ? "/?([^\\/]+)?" : "/([^\\/]+)"
          ),
        )
        .replace(/\/([\w-]+)\?(\/|$)/g, "(/$1)?$2");
  return (
    c.endsWith("*")
      ? (o.push({ paramName: "*" }),
        (m += c === "*" || c === "/*" ? "(.*)$" : "(?:\\/(.+)|\\/*)$"))
      : d
        ? (m += "\\/*$")
        : c !== "" && c !== "/" && (m += "(?:(?=\\/|$))"),
    [new RegExp(m, r ? void 0 : "i"), o]
  );
}
function E6(c) {
  try {
    return c
      .split("/")
      .map((r) => decodeURIComponent(r).replace(/\//g, "%2F"))
      .join("/");
  } catch (r) {
    return (
      Lt(
        !1,
        `The URL path "${c}" could not be decoded because it is a malformed URL segment. This is probably due to a bad percent encoding (${r}).`,
      ),
      c
    );
  }
}
function ul(c, r) {
  if (r === "/") return c;
  if (!c.toLowerCase().startsWith(r.toLowerCase())) return null;
  let d = r.endsWith("/") ? r.length - 1 : r.length,
    o = c.charAt(d);
  return o && o !== "/" ? null : c.slice(d) || "/";
}
var M6 = /^(?:[a-z][a-z0-9+.-]*:|\/\/)/i;
function T6(c, r = "/") {
  let {
    pathname: d,
    search: o = "",
    hash: m = "",
  } = typeof c == "string" ? Va(c) : c,
    p;
  return (
    d
      ? ((d = d.replace(/\/\/+/g, "/")),
        d.startsWith("/") ? (p = jo(d.substring(1), "/")) : (p = jo(d, r)))
      : (p = r),
    { pathname: p, search: C6(o), hash: R6(m) }
  );
}
function jo(c, r) {
  let d = r.replace(/\/+$/, "").split("/");
  return (
    c.split("/").forEach((m) => {
      m === ".." ? d.length > 1 && d.pop() : m !== "." && d.push(m);
    }),
    d.length > 1 ? d.join("/") : "/"
  );
}
function Xc(c, r, d, o) {
  return `Cannot include a '${c}' character in a manually specified \`to.${r}\` field [${JSON.stringify(o)}].  Please separate it out to the \`to.${d}\` field. Alternatively you may provide the full path as a string in <Link to="..."> and the router will parse it for you.`;
}
function A6(c) {
  return c.filter(
    (r, d) => d === 0 || (r.route.path && r.route.path.length > 0),
  );
}
function Bo(c) {
  let r = A6(c);
  return r.map((d, o) => (o === r.length - 1 ? d.pathname : d.pathnameBase));
}
function Lo(c, r, d, o = !1) {
  let m;
  typeof c == "string"
    ? (m = Va(c))
    : ((m = { ...c }),
      Me(
        !m.pathname || !m.pathname.includes("?"),
        Xc("?", "pathname", "search", m),
      ),
      Me(
        !m.pathname || !m.pathname.includes("#"),
        Xc("#", "pathname", "hash", m),
      ),
      Me(!m.search || !m.search.includes("#"), Xc("#", "search", "hash", m)));
  let p = c === "" || m.pathname === "",
    b = p ? "/" : m.pathname,
    T;
  if (b == null) T = d;
  else {
    let w = r.length - 1;
    if (!o && b.startsWith("..")) {
      let U = b.split("/");
      for (; U[0] === "..";) (U.shift(), (w -= 1));
      m.pathname = U.join("/");
    }
    T = w >= 0 ? r[w] : "/";
  }
  let j = T6(m, T),
    g = b && b !== "/" && b.endsWith("/"),
    C = (p || b === ".") && d.endsWith("/");
  return (!j.pathname.endsWith("/") && (g || C) && (j.pathname += "/"), j);
}
var il = (c) => c.join("/").replace(/\/\/+/g, "/"),
  _6 = (c) => c.replace(/\/+$/, "").replace(/^\/*/, "/"),
  C6 = (c) => (!c || c === "?" ? "" : c.startsWith("?") ? c : "?" + c),
  R6 = (c) => (!c || c === "#" ? "" : c.startsWith("#") ? c : "#" + c),
  O6 = class {
    constructor(c, r, d, o = !1) {
      ((this.status = c),
        (this.statusText = r || ""),
        (this.internal = o),
        d instanceof Error
          ? ((this.data = d.toString()), (this.error = d))
          : (this.data = d));
    }
  };
function D6(c) {
  return (
    c != null &&
    typeof c.status == "number" &&
    typeof c.statusText == "string" &&
    typeof c.internal == "boolean" &&
    "data" in c
  );
}
function H6(c) {
  return (
    c
      .map((r) => r.route.path)
      .filter(Boolean)
      .join("/")
      .replace(/\/\/*/g, "/") || "/"
  );
}
var Vo =
  typeof window < "u" &&
  typeof window.document < "u" &&
  typeof window.document.createElement < "u";
function Yo(c, r) {
  let d = c;
  if (typeof d != "string" || !M6.test(d))
    return { absoluteURL: void 0, isExternal: !1, to: d };
  let o = d,
    m = !1;
  if (Vo)
    try {
      let p = new URL(window.location.href),
        b = d.startsWith("//") ? new URL(p.protocol + d) : new URL(d),
        T = ul(b.pathname, r);
      b.origin === p.origin && T != null
        ? (d = T + b.search + b.hash)
        : (m = !0);
    } catch {
      Lt(
        !1,
        `<Link to="${d}"> contains an invalid URL which will probably break when clicked - please update to a valid URL path.`,
      );
    }
  return { absoluteURL: o, isExternal: m, to: d };
}
Object.getOwnPropertyNames(Object.prototype).sort().join("\0");
var ko = ["POST", "PUT", "PATCH", "DELETE"];
new Set(ko);
var U6 = ["GET", ...ko];
new Set(U6);
var Ya = M.createContext(null);
Ya.displayName = "DataRouter";
var yi = M.createContext(null);
yi.displayName = "DataRouterState";
var q6 = M.createContext(!1),
  Go = M.createContext({ isTransitioning: !1 });
Go.displayName = "ViewTransition";
var B6 = M.createContext(new Map());
B6.displayName = "Fetchers";
var L6 = M.createContext(null);
L6.displayName = "Await";
var At = M.createContext(null);
At.displayName = "Navigation";
var kn = M.createContext(null);
kn.displayName = "Location";
var cl = M.createContext({ outlet: null, matches: [], isDataRoute: !1 });
cl.displayName = "Route";
var Pc = M.createContext(null);
Pc.displayName = "RouteError";
var Xo = "REACT_ROUTER_ERROR",
  V6 = "REDIRECT",
  Y6 = "ROUTE_ERROR_RESPONSE";
function k6(c) {
  if (c.startsWith(`${Xo}:${V6}:{`))
    try {
      let r = JSON.parse(c.slice(28));
      if (
        typeof r == "object" &&
        r &&
        typeof r.status == "number" &&
        typeof r.statusText == "string" &&
        typeof r.location == "string" &&
        typeof r.reloadDocument == "boolean" &&
        typeof r.replace == "boolean"
      )
        return r;
    } catch { }
}
function G6(c) {
  if (c.startsWith(`${Xo}:${Y6}:{`))
    try {
      let r = JSON.parse(c.slice(40));
      if (
        typeof r == "object" &&
        r &&
        typeof r.status == "number" &&
        typeof r.statusText == "string"
      )
        return new O6(r.status, r.statusText, r.data);
    } catch { }
}
function X6(c, { relative: r } = {}) {
  Me(
    Gn(),
    "useHref() may be used only in the context of a <Router> component.",
  );
  let { basename: d, navigator: o } = M.useContext(At),
    { hash: m, pathname: p, search: b } = Xn(c, { relative: r }),
    T = p;
  return (
    d !== "/" && (T = p === "/" ? d : il([d, p])),
    o.createHref({ pathname: T, search: b, hash: m })
  );
}
function Gn() {
  return M.useContext(kn) != null;
}
function sl() {
  return (
    Me(
      Gn(),
      "useLocation() may be used only in the context of a <Router> component.",
    ),
    M.useContext(kn).location
  );
}
var Qo =
  "You should call navigate() in a React.useEffect(), not when your component is first rendered.";
function Zo(c) {
  M.useContext(At).static || M.useLayoutEffect(c);
}
function Q6() {
  let { isDataRoute: c } = M.useContext(cl);
  return c ? nd() : Z6();
}
function Z6() {
  Me(
    Gn(),
    "useNavigate() may be used only in the context of a <Router> component.",
  );
  let c = M.useContext(Ya),
    { basename: r, navigator: d } = M.useContext(At),
    { matches: o } = M.useContext(cl),
    { pathname: m } = sl(),
    p = JSON.stringify(Bo(o)),
    b = M.useRef(!1);
  return (
    Zo(() => {
      b.current = !0;
    }),
    M.useCallback(
      (j, g = {}) => {
        if ((Lt(b.current, Qo), !b.current)) return;
        if (typeof j == "number") {
          d.go(j);
          return;
        }
        let C = Lo(j, JSON.parse(p), m, g.relative === "path");
        (c == null &&
          r !== "/" &&
          (C.pathname = C.pathname === "/" ? r : il([r, C.pathname])),
          (g.replace ? d.replace : d.push)(C, g.state, g));
      },
      [r, d, p, m, c],
    )
  );
}
M.createContext(null);
function Xn(c, { relative: r } = {}) {
  let { matches: d } = M.useContext(cl),
    { pathname: o } = sl(),
    m = JSON.stringify(Bo(d));
  return M.useMemo(() => Lo(c, JSON.parse(m), o, r === "path"), [c, m, o, r]);
}
function K6(c, r) {
  return Ko(c, r);
}
function Ko(c, r, d, o, m) {
  Me(
    Gn(),
    "useRoutes() may be used only in the context of a <Router> component.",
  );
  let { navigator: p } = M.useContext(At),
    { matches: b } = M.useContext(cl),
    T = b[b.length - 1],
    j = T ? T.params : {},
    g = T ? T.pathname : "/",
    C = T ? T.pathnameBase : "/",
    w = T && T.route;
  {
    let Y = (w && w.path) || "";
    $o(
      g,
      !w || Y.endsWith("*") || Y.endsWith("*?"),
      `You rendered descendant <Routes> (or called \`useRoutes()\`) at "${g}" (under <Route path="${Y}">) but the parent route path has no trailing "*". This means if you navigate deeper, the parent won't match anymore and therefore the child routes will never render.

Please change the parent <Route path="${Y}"> to <Route path="${Y === "/" ? "*" : `${Y}/*`}">.`,
    );
  }
  let U = sl(),
    Q;
  if (r) {
    let Y = typeof r == "string" ? Va(r) : r;
    (Me(
      C === "/" || Y.pathname?.startsWith(C),
      `When overriding the location using \`<Routes location>\` or \`useRoutes(routes, location)\`, the location pathname must begin with the portion of the URL pathname that was matched by all parent routes. The current pathname base is "${C}" but pathname "${Y.pathname}" was given in the \`location\` prop.`,
    ),
      (Q = Y));
  } else Q = U;
  let W = Q.pathname || "/",
    G = W;
  if (C !== "/") {
    let Y = C.replace(/^\//, "").split("/");
    G = "/" + W.replace(/^\//, "").split("/").slice(Y.length).join("/");
  }
  let V = Ho(c, { pathname: G });
  (Lt(
    w || V != null,
    `No routes matched location "${Q.pathname}${Q.search}${Q.hash}" `,
  ),
    Lt(
      V == null ||
      V[V.length - 1].route.element !== void 0 ||
      V[V.length - 1].route.Component !== void 0 ||
      V[V.length - 1].route.lazy !== void 0,
      `Matched leaf route at location "${Q.pathname}${Q.search}${Q.hash}" does not have an element or Component. This means it will render an <Outlet /> with a null value by default resulting in an "empty" page.`,
    ));
  let Z = I6(
    V &&
    V.map((Y) =>
      Object.assign({}, Y, {
        params: Object.assign({}, j, Y.params),
        pathname: il([
          C,
          p.encodeLocation
            ? p.encodeLocation(
              Y.pathname.replace(/\?/g, "%3F").replace(/#/g, "%23"),
            ).pathname
            : Y.pathname,
        ]),
        pathnameBase:
          Y.pathnameBase === "/"
            ? C
            : il([
              C,
              p.encodeLocation
                ? p.encodeLocation(
                  Y.pathnameBase
                    .replace(/\?/g, "%3F")
                    .replace(/#/g, "%23"),
                ).pathname
                : Y.pathnameBase,
            ]),
      }),
    ),
    b,
    d,
    o,
    m,
  );
  return r && Z
    ? M.createElement(
      kn.Provider,
      {
        value: {
          location: {
            pathname: "/",
            search: "",
            hash: "",
            state: null,
            key: "default",
            ...Q,
          },
          navigationType: "POP",
        },
      },
      Z,
    )
    : Z;
}
function J6() {
  let c = ad(),
    r = D6(c)
      ? `${c.status} ${c.statusText}`
      : c instanceof Error
        ? c.message
        : JSON.stringify(c),
    d = c instanceof Error ? c.stack : null,
    o = "rgba(200,200,200, 0.5)",
    m = { padding: "0.5rem", backgroundColor: o },
    p = { padding: "2px 4px", backgroundColor: o },
    b = null;
  return (
    console.error("Error handled by React Router default ErrorBoundary:", c),
    (b = M.createElement(
      M.Fragment,
      null,
      M.createElement("p", null, "💿 Hey developer 👋"),
      M.createElement(
        "p",
        null,
        "You can provide a way better UX than this when your app throws errors by providing your own ",
        M.createElement("code", { style: p }, "ErrorBoundary"),
        " or",
        " ",
        M.createElement("code", { style: p }, "errorElement"),
        " prop on your route.",
      ),
    )),
    M.createElement(
      M.Fragment,
      null,
      M.createElement("h2", null, "Unexpected Application Error!"),
      M.createElement("h3", { style: { fontStyle: "italic" } }, r),
      d ? M.createElement("pre", { style: m }, d) : null,
      b,
    )
  );
}
var $6 = M.createElement(J6, null),
  Jo = class extends M.Component {
    constructor(c) {
      (super(c),
        (this.state = {
          location: c.location,
          revalidation: c.revalidation,
          error: c.error,
        }));
    }
    static getDerivedStateFromError(c) {
      return { error: c };
    }
    static getDerivedStateFromProps(c, r) {
      return r.location !== c.location ||
        (r.revalidation !== "idle" && c.revalidation === "idle")
        ? { error: c.error, location: c.location, revalidation: c.revalidation }
        : {
          error: c.error !== void 0 ? c.error : r.error,
          location: r.location,
          revalidation: c.revalidation || r.revalidation,
        };
    }
    componentDidCatch(c, r) {
      this.props.onError
        ? this.props.onError(c, r)
        : console.error(
          "React Router caught the following error during render",
          c,
        );
    }
    render() {
      let c = this.state.error;
      if (
        this.context &&
        typeof c == "object" &&
        c &&
        "digest" in c &&
        typeof c.digest == "string"
      ) {
        const d = G6(c.digest);
        d && (c = d);
      }
      let r =
        c !== void 0
          ? M.createElement(
            cl.Provider,
            { value: this.props.routeContext },
            M.createElement(Pc.Provider, {
              value: c,
              children: this.props.component,
            }),
          )
          : this.props.children;
      return this.context ? M.createElement(W6, { error: c }, r) : r;
    }
  };
Jo.contextType = q6;
var Qc = new WeakMap();
function W6({ children: c, error: r }) {
  let { basename: d } = M.useContext(At);
  if (
    typeof r == "object" &&
    r &&
    "digest" in r &&
    typeof r.digest == "string"
  ) {
    let o = k6(r.digest);
    if (o) {
      let m = Qc.get(r);
      if (m) throw m;
      let p = Yo(o.location, d);
      if (Vo && !Qc.get(r))
        if (p.isExternal || o.reloadDocument)
          window.location.href = p.absoluteURL || p.to;
        else {
          const b = Promise.resolve().then(() =>
            window.__reactRouterDataRouter.navigate(p.to, {
              replace: o.replace,
            }),
          );
          throw (Qc.set(r, b), b);
        }
      return M.createElement("meta", {
        httpEquiv: "refresh",
        content: `0;url=${p.absoluteURL || p.to}`,
      });
    }
  }
  return c;
}
function F6({ routeContext: c, match: r, children: d }) {
  let o = M.useContext(Ya);
  return (
    o &&
    o.static &&
    o.staticContext &&
    (r.route.errorElement || r.route.ErrorBoundary) &&
    (o.staticContext._deepestRenderedBoundaryId = r.route.id),
    M.createElement(cl.Provider, { value: c }, d)
  );
}
function I6(c, r = [], d = null, o = null, m = null) {
  if (c == null) {
    if (!d) return null;
    if (d.errors) c = d.matches;
    else if (r.length === 0 && !d.initialized && d.matches.length > 0)
      c = d.matches;
    else return null;
  }
  let p = c,
    b = d?.errors;
  if (b != null) {
    let C = p.findIndex((w) => w.route.id && b?.[w.route.id] !== void 0);
    (Me(
      C >= 0,
      `Could not find a matching route for errors on route IDs: ${Object.keys(b).join(",")}`,
    ),
      (p = p.slice(0, Math.min(p.length, C + 1))));
  }
  let T = !1,
    j = -1;
  if (d)
    for (let C = 0; C < p.length; C++) {
      let w = p[C];
      if (
        ((w.route.HydrateFallback || w.route.hydrateFallbackElement) && (j = C),
          w.route.id)
      ) {
        let { loaderData: U, errors: Q } = d,
          W =
            w.route.loader &&
            !U.hasOwnProperty(w.route.id) &&
            (!Q || Q[w.route.id] === void 0);
        if (w.route.lazy || W) {
          ((T = !0), j >= 0 ? (p = p.slice(0, j + 1)) : (p = [p[0]]));
          break;
        }
      }
    }
  let g =
    d && o
      ? (C, w) => {
        o(C, {
          location: d.location,
          params: d.matches?.[0]?.params ?? {},
          unstable_pattern: H6(d.matches),
          errorInfo: w,
        });
      }
      : void 0;
  return p.reduceRight((C, w, U) => {
    let Q,
      W = !1,
      G = null,
      V = null;
    d &&
      ((Q = b && w.route.id ? b[w.route.id] : void 0),
        (G = w.route.errorElement || $6),
        T &&
        (j < 0 && U === 0
          ? ($o(
            "route-fallback",
            !1,
            "No `HydrateFallback` element provided to render during initial hydration",
          ),
            (W = !0),
            (V = null))
          : j === U &&
          ((W = !0), (V = w.route.hydrateFallbackElement || null))));
    let Z = r.concat(p.slice(0, U + 1)),
      Y = () => {
        let J;
        return (
          Q
            ? (J = G)
            : W
              ? (J = V)
              : w.route.Component
                ? (J = M.createElement(w.route.Component, null))
                : w.route.element
                  ? (J = w.route.element)
                  : (J = C),
          M.createElement(F6, {
            match: w,
            routeContext: { outlet: C, matches: Z, isDataRoute: d != null },
            children: J,
          })
        );
      };
    return d && (w.route.ErrorBoundary || w.route.errorElement || U === 0)
      ? M.createElement(Jo, {
        location: d.location,
        revalidation: d.revalidation,
        component: G,
        error: Q,
        children: Y(),
        routeContext: { outlet: null, matches: Z, isDataRoute: !0 },
        onError: g,
      })
      : Y();
  }, null);
}
function e0(c) {
  return `${c} must be used within a data router.  See https://reactrouter.com/en/main/routers/picking-a-router.`;
}
function P6(c) {
  let r = M.useContext(Ya);
  return (Me(r, e0(c)), r);
}
function ed(c) {
  let r = M.useContext(yi);
  return (Me(r, e0(c)), r);
}
function td(c) {
  let r = M.useContext(cl);
  return (Me(r, e0(c)), r);
}
function t0(c) {
  let r = td(c),
    d = r.matches[r.matches.length - 1];
  return (
    Me(
      d.route.id,
      `${c} can only be used on routes that contain a unique "id"`,
    ),
    d.route.id
  );
}
function ld() {
  return t0("useRouteId");
}
function ad() {
  let c = M.useContext(Pc),
    r = ed("useRouteError"),
    d = t0("useRouteError");
  return c !== void 0 ? c : r.errors?.[d];
}
function nd() {
  let { router: c } = P6("useNavigate"),
    r = t0("useNavigate"),
    d = M.useRef(!1);
  return (
    Zo(() => {
      d.current = !0;
    }),
    M.useCallback(
      async (m, p = {}) => {
        (Lt(d.current, Qo),
          d.current &&
          (typeof m == "number"
            ? await c.navigate(m)
            : await c.navigate(m, { fromRouteId: r, ...p })));
      },
      [c, r],
    )
  );
}
var So = {};
function $o(c, r, d) {
  !r && !So[c] && ((So[c] = !0), Lt(!1, d));
}
M.memo(id);
function id({ routes: c, future: r, state: d, onError: o }) {
  return Ko(c, void 0, d, o, r);
}
function Dl(c) {
  Me(
    !1,
    "A <Route> is only ever to be used as the child of <Routes> element, never rendered directly. Please wrap your <Route> in a <Routes>.",
  );
}
function ud({
  basename: c = "/",
  children: r = null,
  location: d,
  navigationType: o = "POP",
  navigator: m,
  static: p = !1,
  unstable_useTransitions: b,
}) {
  Me(
    !Gn(),
    "You cannot render a <Router> inside another <Router>. You should never have more than one in your app.",
  );
  let T = c.replace(/^\/*/, "/"),
    j = M.useMemo(
      () => ({
        basename: T,
        navigator: m,
        static: p,
        unstable_useTransitions: b,
        future: {},
      }),
      [T, m, p, b],
    );
  typeof d == "string" && (d = Va(d));
  let {
    pathname: g = "/",
    search: C = "",
    hash: w = "",
    state: U = null,
    key: Q = "default",
  } = d,
    W = M.useMemo(() => {
      let G = ul(g, T);
      return G == null
        ? null
        : {
          location: { pathname: G, search: C, hash: w, state: U, key: Q },
          navigationType: o,
        };
    }, [T, g, C, w, U, Q, o]);
  return (
    Lt(
      W != null,
      `<Router basename="${T}"> is not able to match the URL "${g}${C}${w}" because it does not start with the basename, so the <Router> won't render anything.`,
    ),
    W == null
      ? null
      : M.createElement(
        At.Provider,
        { value: j },
        M.createElement(kn.Provider, { children: r, value: W }),
      )
  );
}
function cd({ children: c, location: r }) {
  return K6(Jc(c), r);
}
function Jc(c, r = []) {
  let d = [];
  return (
    M.Children.forEach(c, (o, m) => {
      if (!M.isValidElement(o)) return;
      let p = [...r, m];
      if (o.type === M.Fragment) {
        d.push.apply(d, Jc(o.props.children, p));
        return;
      }
      (Me(
        o.type === Dl,
        `[${typeof o.type == "string" ? o.type : o.type.name}] is not a <Route> component. All component children of <Routes> must be a <Route> or <React.Fragment>`,
      ),
        Me(
          !o.props.index || !o.props.children,
          "An index route cannot have child routes.",
        ));
      let b = {
        id: o.props.id || p.join("-"),
        caseSensitive: o.props.caseSensitive,
        element: o.props.element,
        Component: o.props.Component,
        index: o.props.index,
        path: o.props.path,
        middleware: o.props.middleware,
        loader: o.props.loader,
        action: o.props.action,
        hydrateFallbackElement: o.props.hydrateFallbackElement,
        HydrateFallback: o.props.HydrateFallback,
        errorElement: o.props.errorElement,
        ErrorBoundary: o.props.ErrorBoundary,
        hasErrorBoundary:
          o.props.hasErrorBoundary === !0 ||
          o.props.ErrorBoundary != null ||
          o.props.errorElement != null,
        shouldRevalidate: o.props.shouldRevalidate,
        handle: o.props.handle,
        lazy: o.props.lazy,
      };
      (o.props.children && (b.children = Jc(o.props.children, p)), d.push(b));
    }),
    d
  );
}
var mi = "get",
  hi = "application/x-www-form-urlencoded";
function vi(c) {
  return typeof HTMLElement < "u" && c instanceof HTMLElement;
}
function sd(c) {
  return vi(c) && c.tagName.toLowerCase() === "button";
}
function rd(c) {
  return vi(c) && c.tagName.toLowerCase() === "form";
}
function od(c) {
  return vi(c) && c.tagName.toLowerCase() === "input";
}
function fd(c) {
  return !!(c.metaKey || c.altKey || c.ctrlKey || c.shiftKey);
}
function dd(c, r) {
  return c.button === 0 && (!r || r === "_self") && !fd(c);
}
var oi = null;
function md() {
  if (oi === null)
    try {
      (new FormData(document.createElement("form"), 0), (oi = !1));
    } catch {
      oi = !0;
    }
  return oi;
}
var hd = new Set([
  "application/x-www-form-urlencoded",
  "multipart/form-data",
  "text/plain",
]);
function Zc(c) {
  return c != null && !hd.has(c)
    ? (Lt(
      !1,
      `"${c}" is not a valid \`encType\` for \`<Form>\`/\`<fetcher.Form>\` and will default to "${hi}"`,
    ),
      null)
    : c;
}
function pd(c, r) {
  let d, o, m, p, b;
  if (rd(c)) {
    let T = c.getAttribute("action");
    ((o = T ? ul(T, r) : null),
      (d = c.getAttribute("method") || mi),
      (m = Zc(c.getAttribute("enctype")) || hi),
      (p = new FormData(c)));
  } else if (sd(c) || (od(c) && (c.type === "submit" || c.type === "image"))) {
    let T = c.form;
    if (T == null)
      throw new Error(
        'Cannot submit a <button> or <input type="submit"> without a <form>',
      );
    let j = c.getAttribute("formaction") || T.getAttribute("action");
    if (
      ((o = j ? ul(j, r) : null),
        (d = c.getAttribute("formmethod") || T.getAttribute("method") || mi),
        (m =
          Zc(c.getAttribute("formenctype")) ||
          Zc(T.getAttribute("enctype")) ||
          hi),
        (p = new FormData(T, c)),
        !md())
    ) {
      let { name: g, type: C, value: w } = c;
      if (C === "image") {
        let U = g ? `${g}.` : "";
        (p.append(`${U}x`, "0"), p.append(`${U}y`, "0"));
      } else g && p.append(g, w);
    }
  } else {
    if (vi(c))
      throw new Error(
        'Cannot submit element that is not <form>, <button>, or <input type="submit|image">',
      );
    ((d = mi), (o = null), (m = hi), (b = c));
  }
  return (
    p && m === "text/plain" && ((b = p), (p = void 0)),
    { action: o, method: d.toLowerCase(), encType: m, formData: p, body: b }
  );
}
Object.getOwnPropertyNames(Object.prototype).sort().join("\0");
function l0(c, r) {
  if (c === !1 || c === null || typeof c > "u") throw new Error(r);
}
function xd(c, r, d, o) {
  let m =
    typeof c == "string"
      ? new URL(
        c,
        typeof window > "u"
          ? "server://singlefetch/"
          : window.location.origin,
      )
      : c;
  return (
    d
      ? m.pathname.endsWith("/")
        ? (m.pathname = `${m.pathname}_.${o}`)
        : (m.pathname = `${m.pathname}.${o}`)
      : m.pathname === "/"
        ? (m.pathname = `_root.${o}`)
        : r && ul(m.pathname, r) === "/"
          ? (m.pathname = `${r.replace(/\/$/, "")}/_root.${o}`)
          : (m.pathname = `${m.pathname.replace(/\/$/, "")}.${o}`),
    m
  );
}
async function gd(c, r) {
  if (c.id in r) return r[c.id];
  try {
    let d = await import(c.module);
    return ((r[c.id] = d), d);
  } catch (d) {
    return (
      console.error(
        `Error loading route module \`${c.module}\`, reloading page...`,
      ),
      console.error(d),
      window.__reactRouterContext && window.__reactRouterContext.isSpaMode,
      window.location.reload(),
      new Promise(() => { })
    );
  }
}
function yd(c) {
  return c == null
    ? !1
    : c.href == null
      ? c.rel === "preload" &&
      typeof c.imageSrcSet == "string" &&
      typeof c.imageSizes == "string"
      : typeof c.rel == "string" && typeof c.href == "string";
}
async function vd(c, r, d) {
  let o = await Promise.all(
    c.map(async (m) => {
      let p = r.routes[m.route.id];
      if (p) {
        let b = await gd(p, d);
        return b.links ? b.links() : [];
      }
      return [];
    }),
  );
  return Nd(
    o
      .flat(1)
      .filter(yd)
      .filter((m) => m.rel === "stylesheet" || m.rel === "preload")
      .map((m) =>
        m.rel === "stylesheet"
          ? { ...m, rel: "prefetch", as: "style" }
          : { ...m, rel: "prefetch" },
      ),
  );
}
function No(c, r, d, o, m, p) {
  let b = (j, g) => (d[g] ? j.route.id !== d[g].route.id : !0),
    T = (j, g) =>
      d[g].pathname !== j.pathname ||
      (d[g].route.path?.endsWith("*") && d[g].params["*"] !== j.params["*"]);
  return p === "assets"
    ? r.filter((j, g) => b(j, g) || T(j, g))
    : p === "data"
      ? r.filter((j, g) => {
        let C = o.routes[j.route.id];
        if (!C || !C.hasLoader) return !1;
        if (b(j, g) || T(j, g)) return !0;
        if (j.route.shouldRevalidate) {
          let w = j.route.shouldRevalidate({
            currentUrl: new URL(
              m.pathname + m.search + m.hash,
              window.origin,
            ),
            currentParams: d[0]?.params || {},
            nextUrl: new URL(c, window.origin),
            nextParams: j.params,
            defaultShouldRevalidate: !0,
          });
          if (typeof w == "boolean") return w;
        }
        return !0;
      })
      : [];
}
function bd(c, r, { includeHydrateFallback: d } = {}) {
  return jd(
    c
      .map((o) => {
        let m = r.routes[o.route.id];
        if (!m) return [];
        let p = [m.module];
        return (
          m.clientActionModule && (p = p.concat(m.clientActionModule)),
          m.clientLoaderModule && (p = p.concat(m.clientLoaderModule)),
          d &&
          m.hydrateFallbackModule &&
          (p = p.concat(m.hydrateFallbackModule)),
          m.imports && (p = p.concat(m.imports)),
          p
        );
      })
      .flat(1),
  );
}
function jd(c) {
  return [...new Set(c)];
}
function Sd(c) {
  let r = {},
    d = Object.keys(c).sort();
  for (let o of d) r[o] = c[o];
  return r;
}
function Nd(c, r) {
  let d = new Set();
  return (
    new Set(r),
    c.reduce((o, m) => {
      let p = JSON.stringify(Sd(m));
      return (d.has(p) || (d.add(p), o.push({ key: p, link: m })), o);
    }, [])
  );
}
function Wo() {
  let c = M.useContext(Ya);
  return (
    l0(
      c,
      "You must render this element inside a <DataRouterContext.Provider> element",
    ),
    c
  );
}
function zd() {
  let c = M.useContext(yi);
  return (
    l0(
      c,
      "You must render this element inside a <DataRouterStateContext.Provider> element",
    ),
    c
  );
}
var a0 = M.createContext(void 0);
a0.displayName = "FrameworkContext";
function Fo() {
  let c = M.useContext(a0);
  return (
    l0(c, "You must render this element inside a <HydratedRouter> element"),
    c
  );
}
function wd(c, r) {
  let d = M.useContext(a0),
    [o, m] = M.useState(!1),
    [p, b] = M.useState(!1),
    {
      onFocus: T,
      onBlur: j,
      onMouseEnter: g,
      onMouseLeave: C,
      onTouchStart: w,
    } = r,
    U = M.useRef(null);
  (M.useEffect(() => {
    if ((c === "render" && b(!0), c === "viewport")) {
      let G = (Z) => {
        Z.forEach((Y) => {
          b(Y.isIntersecting);
        });
      },
        V = new IntersectionObserver(G, { threshold: 0.5 });
      return (
        U.current && V.observe(U.current),
        () => {
          V.disconnect();
        }
      );
    }
  }, [c]),
    M.useEffect(() => {
      if (o) {
        let G = setTimeout(() => {
          b(!0);
        }, 100);
        return () => {
          clearTimeout(G);
        };
      }
    }, [o]));
  let Q = () => {
    m(!0);
  },
    W = () => {
      (m(!1), b(!1));
    };
  return d
    ? c !== "intent"
      ? [p, U, {}]
      : [
        p,
        U,
        {
          onFocus: Bn(T, Q),
          onBlur: Bn(j, W),
          onMouseEnter: Bn(g, Q),
          onMouseLeave: Bn(C, W),
          onTouchStart: Bn(w, Q),
        },
      ]
    : [!1, U, {}];
}
function Bn(c, r) {
  return (d) => {
    (c && c(d), d.defaultPrevented || r(d));
  };
}
function Ed({ page: c, ...r }) {
  let { router: d } = Wo(),
    o = M.useMemo(() => Ho(d.routes, c, d.basename), [d.routes, c, d.basename]);
  return o ? M.createElement(Td, { page: c, matches: o, ...r }) : null;
}
function Md(c) {
  let { manifest: r, routeModules: d } = Fo(),
    [o, m] = M.useState([]);
  return (
    M.useEffect(() => {
      let p = !1;
      return (
        vd(c, r, d).then((b) => {
          p || m(b);
        }),
        () => {
          p = !0;
        }
      );
    }, [c, r, d]),
    o
  );
}
function Td({ page: c, matches: r, ...d }) {
  let o = sl(),
    { future: m, manifest: p, routeModules: b } = Fo(),
    { basename: T } = Wo(),
    { loaderData: j, matches: g } = zd(),
    C = M.useMemo(() => No(c, r, g, p, o, "data"), [c, r, g, p, o]),
    w = M.useMemo(() => No(c, r, g, p, o, "assets"), [c, r, g, p, o]),
    U = M.useMemo(() => {
      if (c === o.pathname + o.search + o.hash) return [];
      let G = new Set(),
        V = !1;
      if (
        (r.forEach((Y) => {
          let J = p.routes[Y.route.id];
          !J ||
            !J.hasLoader ||
            ((!C.some((xe) => xe.route.id === Y.route.id) &&
              Y.route.id in j &&
              b[Y.route.id]?.shouldRevalidate) ||
              J.hasClientLoader
              ? (V = !0)
              : G.add(Y.route.id));
        }),
          G.size === 0)
      )
        return [];
      let Z = xd(c, T, m.unstable_trailingSlashAwareDataRequests, "data");
      return (
        V &&
        G.size > 0 &&
        Z.searchParams.set(
          "_routes",
          r
            .filter((Y) => G.has(Y.route.id))
            .map((Y) => Y.route.id)
            .join(","),
        ),
        [Z.pathname + Z.search]
      );
    }, [T, m.unstable_trailingSlashAwareDataRequests, j, o, p, C, r, c, b]),
    Q = M.useMemo(() => bd(w, p), [w, p]),
    W = Md(w);
  return M.createElement(
    M.Fragment,
    null,
    U.map((G) =>
      M.createElement("link", {
        key: G,
        rel: "prefetch",
        as: "fetch",
        href: G,
        ...d,
      }),
    ),
    Q.map((G) =>
      M.createElement("link", { key: G, rel: "modulepreload", href: G, ...d }),
    ),
    W.map(({ key: G, link: V }) =>
      M.createElement("link", {
        key: G,
        nonce: d.nonce,
        ...V,
        crossOrigin: V.crossOrigin ?? d.crossOrigin,
      }),
    ),
  );
}
function Ad(...c) {
  return (r) => {
    c.forEach((d) => {
      typeof d == "function" ? d(r) : d != null && (d.current = r);
    });
  };
}
var _d =
  typeof window < "u" &&
  typeof window.document < "u" &&
  typeof window.document.createElement < "u";
try {
  _d && (window.__reactRouterVersion = "7.13.0");
} catch { }
function Cd({
  basename: c,
  children: r,
  unstable_useTransitions: d,
  window: o,
}) {
  let m = M.useRef();
  m.current == null && (m.current = o6({ window: o, v5Compat: !0 }));
  let p = m.current,
    [b, T] = M.useState({ action: p.action, location: p.location }),
    j = M.useCallback(
      (g) => {
        d === !1 ? T(g) : M.startTransition(() => T(g));
      },
      [d],
    );
  return (
    M.useLayoutEffect(() => p.listen(j), [p, j]),
    M.createElement(ud, {
      basename: c,
      children: r,
      location: b.location,
      navigationType: b.action,
      navigator: p,
      unstable_useTransitions: d,
    })
  );
}
var Io = /^(?:[a-z][a-z0-9+.-]*:|\/\/)/i,
  We = M.forwardRef(function (
    {
      onClick: r,
      discover: d = "render",
      prefetch: o = "none",
      relative: m,
      reloadDocument: p,
      replace: b,
      state: T,
      target: j,
      to: g,
      preventScrollReset: C,
      viewTransition: w,
      unstable_defaultShouldRevalidate: U,
      ...Q
    },
    W,
  ) {
    let { basename: G, unstable_useTransitions: V } = M.useContext(At),
      Z = typeof g == "string" && Io.test(g),
      Y = Yo(g, G);
    g = Y.to;
    let J = X6(g, { relative: m }),
      [xe, ge, Te] = wd(o, Q),
      P = Hd(g, {
        replace: b,
        state: T,
        target: j,
        preventScrollReset: C,
        relative: m,
        viewTransition: w,
        unstable_defaultShouldRevalidate: U,
        unstable_useTransitions: V,
      });
    function Ce(yt) {
      (r && r(yt), yt.defaultPrevented || P(yt));
    }
    let ke = M.createElement("a", {
      ...Q,
      ...Te,
      href: Y.absoluteURL || J,
      onClick: Y.isExternal || p ? r : Ce,
      ref: Ad(W, ge),
      target: j,
      "data-discover": !Z && d === "render" ? "true" : void 0,
    });
    return xe && !Z
      ? M.createElement(M.Fragment, null, ke, M.createElement(Ed, { page: J }))
      : ke;
  });
We.displayName = "Link";
var Rd = M.forwardRef(function (
  {
    "aria-current": r = "page",
    caseSensitive: d = !1,
    className: o = "",
    end: m = !1,
    style: p,
    to: b,
    viewTransition: T,
    children: j,
    ...g
  },
  C,
) {
  let w = Xn(b, { relative: g.relative }),
    U = sl(),
    Q = M.useContext(yi),
    { navigator: W, basename: G } = M.useContext(At),
    V = Q != null && Vd(w) && T === !0,
    Z = W.encodeLocation ? W.encodeLocation(w).pathname : w.pathname,
    Y = U.pathname,
    J =
      Q && Q.navigation && Q.navigation.location
        ? Q.navigation.location.pathname
        : null;
  (d ||
    ((Y = Y.toLowerCase()),
      (J = J ? J.toLowerCase() : null),
      (Z = Z.toLowerCase())),
    J && G && (J = ul(J, G) || J));
  const xe = Z !== "/" && Z.endsWith("/") ? Z.length - 1 : Z.length;
  let ge = Y === Z || (!m && Y.startsWith(Z) && Y.charAt(xe) === "/"),
    Te =
      J != null &&
      (J === Z || (!m && J.startsWith(Z) && J.charAt(Z.length) === "/")),
    P = { isActive: ge, isPending: Te, isTransitioning: V },
    Ce = ge ? r : void 0,
    ke;
  typeof o == "function"
    ? (ke = o(P))
    : (ke = [
      o,
      ge ? "active" : null,
      Te ? "pending" : null,
      V ? "transitioning" : null,
    ]
      .filter(Boolean)
      .join(" "));
  let yt = typeof p == "function" ? p(P) : p;
  return M.createElement(
    We,
    {
      ...g,
      "aria-current": Ce,
      className: ke,
      ref: C,
      style: yt,
      to: b,
      viewTransition: T,
    },
    typeof j == "function" ? j(P) : j,
  );
});
Rd.displayName = "NavLink";
var Od = M.forwardRef(
  (
    {
      discover: c = "render",
      fetcherKey: r,
      navigate: d,
      reloadDocument: o,
      replace: m,
      state: p,
      method: b = mi,
      action: T,
      onSubmit: j,
      relative: g,
      preventScrollReset: C,
      viewTransition: w,
      unstable_defaultShouldRevalidate: U,
      ...Q
    },
    W,
  ) => {
    let { unstable_useTransitions: G } = M.useContext(At),
      V = Bd(),
      Z = Ld(T, { relative: g }),
      Y = b.toLowerCase() === "get" ? "get" : "post",
      J = typeof T == "string" && Io.test(T),
      xe = (ge) => {
        if ((j && j(ge), ge.defaultPrevented)) return;
        ge.preventDefault();
        let Te = ge.nativeEvent.submitter,
          P = Te?.getAttribute("formmethod") || b,
          Ce = () =>
            V(Te || ge.currentTarget, {
              fetcherKey: r,
              method: P,
              navigate: d,
              replace: m,
              state: p,
              relative: g,
              preventScrollReset: C,
              viewTransition: w,
              unstable_defaultShouldRevalidate: U,
            });
        G && d !== !1 ? M.startTransition(() => Ce()) : Ce();
      };
    return M.createElement("form", {
      ref: W,
      method: Y,
      action: Z,
      onSubmit: o ? j : xe,
      ...Q,
      "data-discover": !J && c === "render" ? "true" : void 0,
    });
  },
);
Od.displayName = "Form";
function Dd(c) {
  return `${c} must be used within a data router.  See https://reactrouter.com/en/main/routers/picking-a-router.`;
}
function Po(c) {
  let r = M.useContext(Ya);
  return (Me(r, Dd(c)), r);
}
function Hd(
  c,
  {
    target: r,
    replace: d,
    state: o,
    preventScrollReset: m,
    relative: p,
    viewTransition: b,
    unstable_defaultShouldRevalidate: T,
    unstable_useTransitions: j,
  } = {},
) {
  let g = Q6(),
    C = sl(),
    w = Xn(c, { relative: p });
  return M.useCallback(
    (U) => {
      if (dd(U, r)) {
        U.preventDefault();
        let Q = d !== void 0 ? d : Yn(C) === Yn(w),
          W = () =>
            g(c, {
              replace: Q,
              state: o,
              preventScrollReset: m,
              relative: p,
              viewTransition: b,
              unstable_defaultShouldRevalidate: T,
            });
        j ? M.startTransition(() => W()) : W();
      }
    },
    [C, g, w, d, o, r, c, m, p, b, T, j],
  );
}
var Ud = 0,
  qd = () => `__${String(++Ud)}__`;
function Bd() {
  let { router: c } = Po("useSubmit"),
    { basename: r } = M.useContext(At),
    d = ld(),
    o = c.fetch,
    m = c.navigate;
  return M.useCallback(
    async (p, b = {}) => {
      let { action: T, method: j, encType: g, formData: C, body: w } = pd(p, r);
      if (b.navigate === !1) {
        let U = b.fetcherKey || qd();
        await o(U, d, b.action || T, {
          unstable_defaultShouldRevalidate: b.unstable_defaultShouldRevalidate,
          preventScrollReset: b.preventScrollReset,
          formData: C,
          body: w,
          formMethod: b.method || j,
          formEncType: b.encType || g,
          flushSync: b.flushSync,
        });
      } else
        await m(b.action || T, {
          unstable_defaultShouldRevalidate: b.unstable_defaultShouldRevalidate,
          preventScrollReset: b.preventScrollReset,
          formData: C,
          body: w,
          formMethod: b.method || j,
          formEncType: b.encType || g,
          replace: b.replace,
          state: b.state,
          fromRouteId: d,
          flushSync: b.flushSync,
          viewTransition: b.viewTransition,
        });
    },
    [o, m, r, d],
  );
}
function Ld(c, { relative: r } = {}) {
  let { basename: d } = M.useContext(At),
    o = M.useContext(cl);
  Me(o, "useFormAction must be used inside a RouteContext");
  let [m] = o.matches.slice(-1),
    p = { ...Xn(c || ".", { relative: r }) },
    b = sl();
  if (c == null) {
    p.search = b.search;
    let T = new URLSearchParams(p.search),
      j = T.getAll("index");
    if (j.some((C) => C === "")) {
      (T.delete("index"),
        j.filter((w) => w).forEach((w) => T.append("index", w)));
      let C = T.toString();
      p.search = C ? `?${C}` : "";
    }
  }
  return (
    (!c || c === ".") &&
    m.route.index &&
    (p.search = p.search ? p.search.replace(/^\?/, "?index&") : "?index"),
    d !== "/" && (p.pathname = p.pathname === "/" ? d : il([d, p.pathname])),
    Yn(p)
  );
}
function Vd(c, { relative: r } = {}) {
  let d = M.useContext(Go);
  Me(
    d != null,
    "`useViewTransitionState` must be used within `react-router-dom`'s `RouterProvider`.  Did you accidentally import `RouterProvider` from `react-router`?",
  );
  let { basename: o } = Po("useViewTransitionState"),
    m = Xn(c, { relative: r });
  if (!d.isTransitioning) return !1;
  let p = ul(d.currentLocation.pathname, o) || d.currentLocation.pathname,
    b = ul(d.nextLocation.pathname, o) || d.nextLocation.pathname;
  return xi(m.pathname, b) != null || xi(m.pathname, p) != null;
}
const zo = [
  { link: "/", Name: "Home" },
  { link: "/about", Name: "About Us" },
  { link: "/courses", Name: "Courses" },
  { link: "/internships", Name: "Internships" },
  { link: "/career", Name: "Career" },
  { link: "/contact", Name: "Contact Us" },
],
  Yd = () => {
    const [c, r] = M.useState(!1),
      o = sl().pathname;
    return u.jsxs(u.Fragment, {
      children: [
        u.jsx("nav", {
          className:
            "w-[95%] left-2 bg-white/10 text-white backdrop-blur-lg shadow h-[7vh] fixed md:max-w-[70%] rounded-full top-5 md:left-[15%] z-50 ",
          children: u.jsxs("div", {
            className:
              "md:max-w-3xl lg:max-w-4xl xl:max-w-7xl mx-auto flex items-center justify-between h-full px-5",
            children: [
              u.jsx(We, {
                to: "/",
                className: "h-[70%] flex items-center",
                children: u.jsx("img", {
                  src: "/Techyvibez.webp",
                  alt: "Logo",
                  className: "h-full object-contain",
                }),
              }),
              u.jsx("ul", {
                className:
                  "hidden lg:flex gap-8 items-center font-medium text-lg lg:text-md",
                children: zo.map((m, p) => {
                  const b = o === m.link;
                  return u.jsx(
                    We,
                    {
                      to: m.link,
                      children: u.jsx("li", {
                        className: `transition ${b ? "text-blue-500 font-semibold" : "hover:text-blue-500"}`,
                        children: m.Name,
                      }),
                    },
                    p,
                  );
                }),
              }),
              u.jsxs("div", {
                className: "flex items-center gap-5",
                children: [
                  u.jsx("a", {
                    href: "tel:+919187337635",
                    className:
                      "flex items-center py-1 gap-1 w-20 justify-center md:p-1 rounded-lg font-semibold text-white bg-blue-500 transition shadow-lg hover:shadow-blue-500/40",
                    children: u.jsx(Vn, { className: "h-4 w-4" }),
                  }),
                  u.jsx(D5, {
                    className: "block lg:hidden cursor-pointer",
                    onClick: () => r(!0),
                  }),
                ],
              }),
            ],
          }),
        }),
        c &&
        u.jsx("div", {
          className: "fixed inset-0 z-50 bg-black/50 backdrop-blur-sm",
          onClick: () => r(!1),
          children: u.jsxs("div", {
            className: "h-full w-[80%] max-w-xl bg-white shadow-xl",
            onClick: (m) => m.stopPropagation(),
            children: [
              u.jsxs("div", {
                className:
                  "h-20 flex items-center justify-between px-4 border-b",
                children: [
                  u.jsx("img", {
                    src: "/Techyvibez.webp",
                    alt: "Logo",
                    className: "h-12 object-contain",
                  }),
                  u.jsx(r6, {
                    className:
                      "cursor-pointer text-gray-600 hover:text-blue-500",
                    onClick: () => r(!1),
                  }),
                ],
              }),
              u.jsx("ul", {
                className:
                  "flex flex-col gap-6 mt-8 px-8 font-medium text-sm",
                children: zo.map((m, p) => {
                  const b = o === m.link;
                  return u.jsx(
                    We,
                    {
                      to: m.link,
                      onClick: () => r(!1),
                      className: "group",
                      children: u.jsxs("li", {
                        className: `flex items-center gap-3 transition ${b ? "text-blue-600 font-semibold" : "text-gray-700 group-hover:text-blue-500"}`,
                        children: [
                          u.jsx("span", {
                            className: `h-2 w-2 rounded-full bg-blue-500 transition ${b ? "opacity-100" : "opacity-0 group-hover:opacity-100"}`,
                          }),
                          m.Name,
                        ],
                      }),
                    },
                    p,
                  );
                }),
              }),
              u.jsxs("div", {
                className: "mt-10 px-6 space-y-3",
                children: [
                  u.jsxs("a", {
                    href: "tel:+919187337635",
                    className:
                      "flex items-center justify-center gap-2 w-full py-2 rounded-full text-white bg-linear-to-r from-blue-500 to-cyan-500 shadow hover:shadow-blue-500/40 transition",
                    children: [
                      u.jsx(Vn, { className: "h-4 w-4" }),
                      "Call Now",
                    ],
                  }),
                  u.jsxs("a", {
                    href: "https://wa.me/919187337635",
                    target: "_blank",
                    rel: "noopener noreferrer",
                    className:
                      "flex items-center justify-center gap-2 w-full py-2 rounded-full bg-green-500 text-white hover:bg-green-600 transition",
                    children: [
                      u.jsx(U5, { className: "w-4 h-4" }),
                      "WhatsApp",
                    ],
                  }),
                  u.jsxs("a", {
                    href: "mailto:Support@techyvibezacademy.com",
                    className:
                      "flex items-center justify-center gap-2 w-full py-2 rounded-full border border-gray-300 text-gray-700 hover:bg-gray-100 transition",
                    children: [
                      u.jsx(Ic, { className: "h-4 w-4" }),
                      "Email Us",
                    ],
                  }),
                ],
              }),
              u.jsx("div", {
                className: "absolute bottom-6 left-5 w-[70%]",
                children: u.jsxs(We, {
                  to: "/enroll-now",
                  onClick: () => r(!1),
                  className:
                    " text-center bg-blue-600 text-white py-3 rounded-lg font-semibold hover:bg-blue-700 transition flex items-center justify-center gap-2",
                  children: [
                    "Enroll Now",
                    u.jsx(Ln, { className: "w-5 h-5 -rotate-45" }),
                  ],
                }),
              }),
            ],
          }),
        }),
      ],
    });
  },
  kd = () =>
    u.jsxs("section", {
      className: "relative w-full h-screen overflow-hidden",
      children: [
        u.jsx("video", {
          className: "absolute top-0 left-0 w-full h-full object-cover",
          src: "/Hero-Video.mp4",
          autoPlay: !0,
          muted: !0,
          loop: !0,
          playsInline: !0,
        }),
        "v",
        u.jsx("div", { className: "absolute inset-0 bg-black/80" }),
        u.jsx("div", {
          className: "relative z-10 h-full flex items-center",
          children: u.jsxs("div", {
            className:
              "mx-auto sm:max-w-xl md:max-w-4xl lg:max-w-7xl px-4 text-white flex flex-col gap-3",
            children: [
              u.jsxs("h1", {
                className:
                  "text-2xl md:text-4xl lg:text-7xl text-center md:tracking-wider lg:leading-19 font-red_rose",
                children: [
                  "Build Your Tech Career with ",
                  u.jsx("br", {}),
                  "  Techyvibez ",
                  u.jsx("span", {
                    className: "",
                    children: " Academy",
                  }),
                ],
              }),
              u.jsx("p", {
                className:
                  "text-sm font-light font-poppins mb-6 text-center max-w-sm mx-auto text-white/70",
                children:
                  "Transform your career with comprehensive IT training programs designed by industry experts.",
              }),
              u.jsxs("div", {
                className:
                  "flex items-center w-[80%] lg:max-w-sm mx-auto gap-2",
                children: [
                  u.jsx(We, {
                    to: "/enroll-now",
                    className: "w-full",
                    children: u.jsxs("button", {
                      className:
                        "cursor-pointer flex items-center gap-1 justify-center text-sm bg-blue-500 text-white tracking-wide  py-2 rounded-md  hover:bg-blue-700 transition w-full",
                      children: [
                        "Enroll Now",
                        u.jsx(Ln, { className: "w-4 h-4" }),
                      ],
                    }),
                  }),
                  u.jsx(We, {
                    to: "/courses",
                    className: "w-full",
                    children: u.jsxs("button", {
                      className:
                        "cursor-pointer flex items-center gap-2 justify-center text-sm border border-white/50 text-white py-2 rounded-md  transition w-full",
                      children: [
                        "View Courses",
                        u.jsx(Ln, { className: "w-4 h-4 -rotate-45" }),
                      ],
                    }),
                  }),
                ],
              }),
              u.jsx("div", {
                className:
                  "bg-white/5 rounded-full border border-white/10 w-max mx-auto px-3 py-1 mt-5 text-sm md:text-lg",
                children: "Build Your Career with Us",
              }),
            ],
          }),
        }),
      ],
    }),
  ef = ({ title: c, subtext: r }) =>
    u.jsxs("div", {
      className: "flex items-center flex-col gap-5 my-5",
      children: [
        u.jsxs("h1", {
          className:
            "text-2xl md:text-4xl lg:text-6xl text-center md:tracking-wider font-red_rose",
          children: [
            c.substring(0, 12),
            " ",
            u.jsx("span", {
              className: "text-blue-500",
              children: c.substring(12),
            }),
            " ",
          ],
        }),
        u.jsx("p", {
          className: "text-sm md:text-lg text-center  text-gray-500 ",
          children: r,
        }),
      ],
    }),
  fi = ({ icon: c, title: r, description: d, duration: o, level: m }) =>
    u.jsxs("div", {
      className:
        "bg-white rounded-2xl shadow-md hover:shadow-xl transition-all duration-300 p-6  ",
      children: [
        u.jsx("div", {
          className:
            "w-12 h-12 flex items-center justify-center rounded-full bg-blue-100 mb-4",
          children: u.jsx("span", {
            className: "text-blue-500 text-xl",
            children: c,
          }),
        }),
        u.jsx("h1", {
          className: "text-lg font-semibold mb-3 text-gray-900",
          children: r,
        }),
        u.jsx("p", {
          className: "text-gray-600 text-sm mb-5 leading-relaxed",
          children: d,
        }),
        u.jsxs("div", {
          className: "space-y-2 text-sm text-gray-700",
          children: [
            u.jsxs("div", {
              className: "flex items-center gap-2",
              children: [
                u.jsx("span", {
                  className: "text-blue-500",
                  children: u.jsx(To, { className: "w-4 h-4" }),
                }),
                u.jsxs("span", { children: ["Duration: ", o] }),
              ],
            }),
            u.jsxs("div", {
              className: "flex items-center gap-2",
              children: [
                u.jsx("span", {
                  className: "text-blue-500",
                  children: u.jsx(Oo, { className: "w-4 h-4" }),
                }),
                u.jsxs("span", { children: ["Level: ", m] }),
              ],
            }),
          ],
        }),
      ],
    }),
  Gd = () =>
    u.jsxs("div", {
      className:
        "sm:max-w-xl text-blue-500 md:max-w-2xl lg:max-w-4xl xl:max-w-7xl mx-auto p-6",
      children: [
        u.jsx(ef, {
          title: "Our Training Program",
          subtext:
            "Comprehensive IT training programs designed to meet industry demands and accelerate your career growth.",
        }),
        u.jsxs("div", {
          className: "grid gap-6 sm:grid-cols-2 lg:grid-cols-4 my-15",
          children: [
            u.jsx(fi, {
              icon: "</>",
              title: "Full Stack Development",
              description:
                "Complete web development training covering front-end and back-end technologies.",
              duration: "12 weeks",
              level: "Beginner to Advanced",
            }),
            u.jsx(fi, {
              icon: u.jsx(Fc, {}),
              title: "Data Science & Analytics",
              description:
                "Comprehensive training in data analysis, machine learning, and business intelligence.",
              duration: "16 weeks",
              level: "Intermediate to Advanced",
            }),
            u.jsx(fi, {
              icon: u.jsx(Wc, {}),
              title: "Cloud Computing",
              description:
                "Master AWS, Azure, and Google Cloud platforms with hands-on experience.",
              duration: "10 weeks",
              level: "Beginner to Advanced",
            }),
            u.jsx(fi, {
              icon: u.jsx(Do, {}),
              title: "Corporate Training",
              description:
                "Customized IT training programs designed for your organization's needs.",
              duration: "Flexible",
              level: "All Levels",
            }),
          ],
        }),
      ],
    }),
  Xd = [
    "Industry-experienced instructors",
    "Hands-on practical projects",
    "Job placement assistance",
    "Flexible learning schedules",
    "Modern curriculum updates",
    "Small class sizes",
    "Career mentorship",
    "Certification support",
  ],
  Qd = () =>
    u.jsx("section", {
      className: " bg-white",
      children: u.jsx("div", {
        className: "mx-auto max-w-7xl p-6",
        children: u.jsxs("div", {
          className: "grid lg:grid-cols-2 gap-12 items-center",
          children: [
            u.jsxs("div", {
              children: [
                u.jsx("span", {
                  className:
                    "inline-block mb-3 text-sm font-semibold text-blue-500 text-center uppercase tracking-wide",
                  children: "Why Techyvibez Academy",
                }),
                u.jsx("h1", {
                  className:
                    "text-2xl md:text-4xl font-bold font-red_rose text-gray-900 mb-4 leading-tight",
                  children: "Why Choose Our IT Training?",
                }),
                u.jsx("p", {
                  className: "text-gray-600 mb-8 text-sm md:text-lg max-w-xl",
                  children:
                    "Our comprehensive training approach combines theoretical knowledge with practical application to ensure you're job-ready upon completion.",
                }),
                u.jsx("div", {
                  className: "grid sm:grid-cols-2 gap-y-4 gap-x-6",
                  children: Xd.map((c, r) =>
                    u.jsxs(
                      "div",
                      {
                        className: "flex items-start gap-3",
                        children: [
                          u.jsx("span", {
                            className:
                              "mt-1 flex h-6 w-6 items-center justify-center rounded-full bg-green-100 text-green-600 text-sm font-bold",
                            children: "✓",
                          }),
                          u.jsx("p", {
                            className: "text-gray-700 text-sm leading-relaxed",
                            children: c,
                          }),
                        ],
                      },
                      r,
                    ),
                  ),
                }),
              ],
            }),
            u.jsx("div", {
              className: "",
              children: u.jsx("img", {
                src: "/images/Team-meeting.webp",
                alt: "IT Training",
                className:
                  "relative z-10 rounded-2xl shadow-lg object-cover w-full h-96",
              }),
            }),
          ],
        }),
      }),
    }),
  Zd = [
    {
      step: "01",
      title: "Training",
      desc: "Comprehensive curriculum covering industry-relevant technologies with hands-on projects and expert mentorship.",
      points: [
        "Online virtual classes",
        "Hands-on coding exercises",
        "Real-world projects",
        "Regular assessments",
      ],
    },
    {
      step: "02",
      title: "Internship",
      desc: "Gain practical experience working on real projects with industry guidance and build your professional portfolio.",
      points: [
        "Real-time projects",
        "Industry mentorship",
        "Portfolio development",
        "Performance evaluation",
        "HR Internship program",
      ],
    },
    {
      step: "03",
      title: "Placement",
      desc: "Get connected with top employers and receive career guidance to secure your dream job in the tech industry.",
      points: [
        "Resume building",
        "Interview preparation",
        "Job referrals",
        "Career counseling",
      ],
    },
  ],
  Kd = () =>
    u.jsx("section", {
      className: "py-10  bg-linear-to-b from-white to-gray-50",
      children: u.jsxs("div", {
        className: "mx-auto max-w-7xl p-6",
        children: [
          u.jsxs("div", {
            className: "text-center max-w-3xl mx-auto mb-16",
            children: [
              u.jsx("span", {
                className:
                  "text-blue-500 font-semibold uppercase  tracking-wider text-sm",
                children: "Career Roadmap",
              }),
              u.jsxs("h1", {
                className:
                  "text-2xl md:text-4xl text-blue-500 lg:text-6xl font-bold text-gray-900 mt-3 mb-4 font-red_rose",
                children: [
                  "",
                  u.jsx("span", {
                    className: "text-blue-500",
                    children: "Our Learning Pathway",
                  }),
                ],
              }),
              u.jsx("p", {
                className: "text-gray-600 text-sm lg:text-lg",
                children:
                  "A structured journey that transforms beginners into job-ready professionals through practical training and real-world experience.",
              }),
            ],
          }),
          u.jsx("div", {
            className: "grid gap-8 md:grid-cols-3 relative",
            children: Zd.map((c, r) =>
              u.jsxs(
                "div",
                {
                  className:
                    "relative bg-white rounded-2xl p-8 shadow-md  transition-all duration-200 group hover:border-b-5 hover:border-blue-500",
                  children: [
                    u.jsx("div", {
                      className:
                        "absolute -top-6 left-8 w-12 h-12 rounded-full bg-blue-500 text-white flex items-center justify-center font-bold text-lg shadow-lg",
                      children: c.step,
                    }),
                    u.jsx("h3", {
                      className:
                        "text-xl font-semibold mt-6 mb-3 text-gray-900",
                      children: c.title,
                    }),
                    u.jsx("p", {
                      className: "text-gray-600 text-sm mb-6 leading-relaxed",
                      children: c.desc,
                    }),
                    u.jsx("ul", {
                      className: "space-y-2 text-sm ",
                      children: c.points.map((d, o) =>
                        u.jsxs(
                          "li",
                          {
                            className: "flex gap-2 items-center ",
                            children: [
                              u.jsx("span", {
                                className: "text-blue-500",
                                children: "●",
                              }),
                              u.jsx("span", {
                                className: "text-gray-700",
                                children: d,
                              }),
                            ],
                          },
                          o,
                        ),
                      ),
                    }),
                  ],
                },
                r,
              ),
            ),
          }),
        ],
      }),
    }),
  Jd = () =>
    u.jsxs("div", {
      className: "text-blue-500 p-6",
      children: [
        u.jsx(ef, {
          title: "Our Learning Approach",
          subtext:
            "A proven methodology that combines theory, practice, and real-world application for maximum learning effectiveness.",
        }),
        u.jsxs("div", {
          className:
            "my-4 flex items-center md:flex-row flex-col max-w-7xl mx-auto gap-10",
          children: [
            u.jsxs("div", {
              className:
                "flex items-center justify-center gap-4 flex-col mt-10",
              children: [
                u.jsx("div", {
                  className:
                    "w-15 h-15 bg-blue-100 flex items-center justify-center rounded-full",
                  children: u.jsx(Fc, {
                    className: "text-blue-500 font-medium",
                  }),
                }),
                u.jsx("h1", { children: "Theory & Concepts" }),
                u.jsx("p", {
                  className: "text-gray-600 text-center",
                  children:
                    "Comprehensive coverage of fundamental concepts and theoretical foundations of each technology.",
                }),
              ],
            }),
            u.jsxs("div", {
              className:
                "flex items-center justify-center gap-4 flex-col mt-10",
              children: [
                u.jsx("div", {
                  className:
                    "w-15 h-15 bg-green-100 flex items-center justify-center rounded-full",
                  children: u.jsx(Ao, {
                    className: "text-green-500 font-medium",
                  }),
                }),
                u.jsx("h1", { children: "Hands-on Practice" }),
                u.jsx("p", {
                  className: "text-gray-600 text-center",
                  children:
                    "Extensive practical exercises, coding sessions, and lab work to reinforce learning through application..",
                }),
              ],
            }),
            u.jsxs("div", {
              className:
                "flex items-center justify-center gap-4 flex-col mt-10",
              children: [
                u.jsx("div", {
                  className:
                    "w-15 h-15 bg-purple-100 flex items-center justify-center rounded-full",
                  children: u.jsx(Wc, {
                    className: "text-purple-500 font-medium",
                  }),
                }),
                u.jsx("h1", { children: "Real Projects" }),
                u.jsx("p", {
                  className: "text-gray-600 text-center",
                  children:
                    "Build portfolio-worthy projects that demonstrate your skills to potential employers.",
                }),
              ],
            }),
          ],
        }),
      ],
    });
function $d() {
  return u.jsx("section", {
    className: "bg-gray-50 py-10",
    children: u.jsxs("div", {
      className: "max-w-7xl mx-auto p-6",
      children: [
        u.jsxs("div", {
          className: "text-center mb-16",
          children: [
            u.jsxs("h1", {
              className:
                "text-2xl text-blue-500 md:text-4xl lg:text-6xl font-bold text-gray-900 mb-4 font-red_rose",
              children: [
                " ",
                u.jsx("span", {
                  className: "text-blue-500",
                  children: "Flexible Training Options",
                }),
              ],
            }),
            u.jsx("p", {
              className: "text-gray-600 max-w-2xl mx-auto text-sm lg:text-lg",
              children:
                "Choose the training format that best fits your schedule and learning preferences.",
            }),
          ],
        }),
        u.jsxs("div", {
          className: "grid gap-8 md:grid-cols-3",
          children: [
            u.jsxs("div", {
              className:
                "bg-white rounded-2xl shadow-md p-10 hover:-translate-y-1 transition",
              children: [
                u.jsx("h3", {
                  className:
                    "text-xl font-semibold text-gray-900 mb-4 font-red_rose",
                  children: "In-Person Training",
                }),
                u.jsx("p", {
                  className: "text-gray-600 mb-6",
                  children:
                    "Traditional classroom experience with direct instructor interaction.",
                }),
                u.jsxs("ul", {
                  className: "space-y-3 text-gray-700",
                  children: [
                    u.jsx("li", { children: "• Face-to-face instruction" }),
                    u.jsx("li", { children: "• Interactive sessions" }),
                    u.jsx("li", { children: "• Networking opportunities" }),
                    u.jsx("li", { children: "• Immediate feedback" }),
                  ],
                }),
              ],
            }),
            u.jsxs("div", {
              className: `
            relative rounded-2xl p-10
            text-black shadow-xl scale-105 border border-blue-500
          `,
              children: [
                u.jsx("span", {
                  className: `
              absolute -top-4 left-1/2 -translate-x-1/2
              bg-white text-blue-600
              text-sm font-semibold
              px-5 py-1 rounded-full shadow
            `,
                  children: "Most Popular",
                }),
                u.jsx("h3", {
                  className: "text-xl font-semibold mb-4 font-red_rose",
                  children: "Online Live Training",
                }),
                u.jsx("p", {
                  className: "text-black mb-6",
                  children:
                    "Interactive online sessions with real-time instructor guidance.",
                }),
                u.jsxs("ul", {
                  className: "space-y-3 text-black",
                  children: [
                    u.jsx("li", { children: "• Live instructor sessions" }),
                    u.jsx("li", { children: "• Virtual labs & exercises" }),
                    u.jsx("li", { children: "• Recorded sessions" }),
                    u.jsx("li", { children: "• Flexible scheduling" }),
                  ],
                }),
              ],
            }),
            u.jsxs("div", {
              className:
                "bg-white rounded-2xl shadow-md p-10 hover:-translate-y-1 transition",
              children: [
                u.jsx("h3", {
                  className:
                    "text-xl font-semibold text-gray-900 mb-4 font-red_rose",
                  children: "Corporate Training",
                }),
                u.jsx("p", {
                  className: "text-gray-600 mb-6",
                  children:
                    "Customized training programs for teams and organizations.",
                }),
                u.jsxs("ul", {
                  className: "space-y-3 text-gray-700",
                  children: [
                    u.jsx("li", { children: "• Customized curriculum" }),
                    u.jsx("li", { children: "• On-site or remote delivery" }),
                    u.jsx("li", { children: "• Group discussions" }),
                    u.jsx("li", { children: "• Progress tracking" }),
                  ],
                }),
              ],
            }),
          ],
        }),
      ],
    }),
  });
}
const Wd = () =>
  u.jsxs("div", {
    children: [
      u.jsx(kd, {}),
      u.jsx(Gd, {}),
      u.jsx(Qd, {}),
      u.jsx(Kd, {}),
      u.jsx(Jd, {}),
      u.jsx($d, {}),
    ],
  }),
  gi = "sharethis",
  Fd = {
    display: "inline-block",
    width: "50px",
    height: "50px",
    position: "relative",
    overflow: "hidden",
    verticalAlign: "middle",
  },
  tf = {
    position: "absolute",
    top: "0",
    left: "0",
    width: "100%",
    height: "100%",
  },
  Id = { ...tf, fillRule: "evenodd" },
  wo = { transition: "fill 170ms ease-in-out", fill: "transparent" },
  lf = (c = []) =>
    new RegExp(
      "(?:[/.]|^)($SOCIALS)([.]|$|/)".replace(
        "$SOCIALS",
        c.join("|").replace(/\./gu, "\\."),
      ),
      "u",
    ),
  pi = new Map(),
  Eo = new Set();
let af = lf();
function H(c, r) {
  return (
    pi.set(c, r),
    Eo.add(c),
    (af = lf([...Eo].sort((d, o) => o.length - d.length))),
    r
  );
}
function Pd(c) {
  return c ? (c.startsWith("mailto:") ? "mailto" : c.match(af)?.[1] || gi) : gi;
}
const di = M.forwardRef(function (r, d) {
  const {
    as: o = "a",
    href: m,
    url: p,
    network: b,
    bgColor: T,
    fgColor: j,
    className: g,
    label: C,
    children: w,
    fallback: U,
    defaultSVG: Q,
    borderRadius: W = "50%",
    ...G
  } = r,
    V = b || Pd(p),
    Z = C || r["aria-label"] || V,
    Y = (typeof U == "string" ? pi.get(U) : U || Q) || pi.get(gi),
    { color: J, path: xe } = V === gi ? Y : pi.get(V) || {},
    ge = typeof W != "string" ? "50%" : W;
  return M.createElement(
    o,
    {
      href: m || p,
      className: `social-icon${g ? ` ${g}` : ""}`,
      ...G,
      style: { ...Fd, ...G.style },
      "aria-label": Z,
      ref: d,
    },
    u.jsx("span", {
      className: "social-container",
      style: tf,
      children: u.jsxs("svg", {
        role: "img",
        "aria-label": `${Z} social icon`,
        className: "social-svg",
        viewBox: "0 0 64 64",
        style: { ...Id, borderRadius: ge },
        children: [
          u.jsx("g", {
            className: "social-svg-icon",
            style: { ...wo, fill: j || "white" },
            children: u.jsx("path", { d: `M0,0H64V64H0Z${xe}` }),
          }),
          u.jsx("g", {
            className: "social-svg-mask",
            style: { ...wo, fill: T || J },
            children: u.jsx("path", { d: xe }),
          }),
        ],
      }),
    }),
    w,
  );
});
H("auth0", {
  color: "#191919",
  path: "M0 0v64h64V0Zm34.088 16.287c3.965.307 7.705 1.604 9.787 2.45a2.73 2.73 0 0 1 1.707 2.523v8.164a.79.79 0 0 1-.92.776l-.77-.124c-5.246-.858-9.356-5.162-10.22-10.37l-.004-.003-.29-2.504c-.06-.393.202-.95.71-.912m-3.363.006c.507-.038.777.515.707.913l-.291 2.503c-.865 5.205-4.974 9.51-10.221 10.369v.004l-.77.124a.79.79 0 0 1-.92-.776v-8.164c0-1.107.676-2.104 1.707-2.522 2.086-.845 5.823-2.145 9.788-2.45m-10.82 15.92c.346 0 .762.12 1.019.149 7.168 1.403 10.496 6.133 10.496 15.089 0 .45-.45.758-.826.51-3.297-2.207-10.55-7.967-11.3-15.175-.014-.454.264-.574.61-.574m25.001 0c.347-.001.626.119.612.573-.75 7.208-8.005 12.968-11.301 15.175-.376.248-.826-.06-.826-.51 0-8.956 3.33-13.686 10.498-15.09.257-.028.67-.148 1.017-.149",
});
H("bandsintown", {
  color: "#1B8793",
  path: "M0 0v64h64V0zm32.6 24.7h5.6v7.8h-5.6zm-6.8 0h5.6v7.8h-5.6zM44.9 46H19.1V18h5.6v22.4h14.6v-1.1H25.8v-5.6h19V46zm0-13.4h-5.6V18h5.6z",
});
H("behance", {
  color: "#007CFF",
  path: "M40.4 30.1q-.9 0-1.5.3c-.4.2-.7.4-.9.7s-.4.6-.5.9-.2.6-.2.9h6c-.1-.9-.4-1.6-.8-2.1-.5-.5-1.2-.7-2.1-.7m-14.9 2.7h-4.4v5.1h4.3c.4 0 .8 0 1.1-.1.4-.1.7-.2 1-.4s.5-.4.7-.7.2-.7.2-1.2c0-1-.3-1.6-.8-2-.5-.5-1.2-.7-2.1-.7m1.5-3.3c.5-.3.7-.9.7-1.7 0-.4-.1-.8-.2-1.1q-.3-.45-.6-.6-.45-.3-.9-.3c-.3-.1-.7-.1-1-.1h-3.8V30h4.1c.6.1 1.2-.1 1.7-.5M0 0v64h64V0zm36.6 23.8h7.5v1.8h-7.5zm-4.7 14.3c-.4.7-.9 1.2-1.5 1.7-.6.4-1.3.8-2.1 1q-1.2.3-2.4.3H17V22.6h8.7c.9 0 1.7.1 2.4.2.7.2 1.3.4 1.9.8.5.4.9.8 1.2 1.4s.4 1.3.4 2.2-.2 1.7-.6 2.3-1 1.1-1.9 1.5c1.1.3 2 .9 2.5 1.7.6.8.8 1.8.8 3 .1.9-.1 1.7-.5 2.4M47 35.3h-9.6c0 1.1.4 2.1.9 2.6s1.3.8 2.4.8c.7 0 1.4-.2 1.9-.6s.9-.8 1-1.2h3.2c-.5 1.6-1.3 2.8-2.4 3.4-1.1.7-2.4 1-3.9 1-1.1 0-2-.2-2.9-.5-.8-.3-1.6-.8-2.2-1.4s-1-1.4-1.4-2.2c-.3-.9-.5-1.8-.5-2.8s.2-1.9.5-2.8.8-1.6 1.4-2.2 1.3-1.1 2.2-1.5c.8-.4 1.8-.5 2.8-.5 1.1 0 2.1.2 3 .7q1.2.6 2.1 1.8c.5.7.9 1.6 1.2 2.5.3.8.3 1.8.3 2.9",
});
H("bsky.app", {
  color: "#1185fe",
  path: "M0 0v64h64V0Zm45.498 17.766a2.84 2.84 0 0 1 1.354.312c.578.296.932.915 1.103 1.92.085.513.046 2.326-.086 3.666-.013.125-.038.494-.064.822-.02.322-.054.696-.067.82-.013.125-.039.434-.058.69-.027.25-.06.585-.073.736-.02.158-.046.408-.066.559-.099.92-.118 1.07-.13 1.104-.014.02-.041.244-.067.494-.171 1.662-1.354 3.376-2.938 4.263-1.261.703-2.667 1.045-4.336 1.051-.801.007-.927.041-.447.133.94.17 2.005.518 2.86.945 2.247 1.11 3.041 2.747 2.331 4.778-.118.322-.25.636-.302.695-.053.052-.092.131-.092.164 0 .066-.617 1.025-.8 1.242-.06.072-.219.264-.35.428-.355.434-1.004 1.097-1.346 1.373-.164.131-.31.25-.33.27-.184.203-1.333.946-1.938 1.261-.808.42-1.425.591-2.135.598-.722.006-.953-.033-1.439-.256-1.386-.63-2.418-2.34-3.39-5.586-.421-1.426-.54-1.826-.598-2.082-.066-.276-.131-.218-.256.223-.381 1.38-1.117 3.344-1.623 4.363-.92 1.853-1.927 2.937-3.11 3.357-.499.178-1.45.166-2.029-.025-1.452-.486-2.899-1.623-4.357-3.443-1.426-1.774-2.116-3.292-2.037-4.475.046-.69.118-.933.447-1.426.302-.453.841-.914 1.44-1.236.426-.23 1.28-.584 1.609-.676.111-.026.375-.099.592-.158.216-.066.453-.126.525-.139.867-.17 1.255-.255 1.295-.281.026-.02-.302-.04-.723-.047-.42 0-.947-.026-1.164-.053-.453-.059-1.445-.276-1.642-.36a6 6 0 0 0-.46-.17c-1.241-.441-2.378-1.33-3.087-2.427-.316-.486-.659-1.221-.73-1.576a10 10 0 0 1-.19-1.123c-.027-.217-.054-.466-.067-.558a33 33 0 0 1-.197-1.873c-.026-.29-.053-.632-.066-.756a72 72 0 0 1-.073-.756c-.02-.29-.05-.631-.064-.756-.164-1.938-.172-3.68-.008-4.238.302-1.019.73-1.466 1.623-1.715.29-.08 1.157-.078 1.531.008 1.183.25 3.576 1.655 5.008 2.93.072.065.237.21.361.322.927.828 2.543 2.522 3.358 3.521.23.29.447.553.486.592.033.04.139.17.23.289.093.118.196.25.23.29.098.104 1.065 1.43 1.486 2.042.492.71 1.201 1.847 1.378 2.229.138.282.256.387.256.236 0-.105.836-1.485 1.434-2.365 1.866-2.76 4.257-5.488 6.353-7.262.566-.473.769-.63 1.63-1.22 1.648-1.126 2.937-1.676 4.015-1.688",
});
H("clubhouse", {
  color: "#1F1F1A",
  path: "M0 0v64.271h64.203V0zm32.694 15.453c1.277 0 2.24.566 2.804 1.842.824-.538 1.956-.738 2.92-.483 1.305.34 2.1 1.249 2.581 4.03.17.882.423 1.96.735 2.895.396 1.194.85 2.128 1.643 3.518.255.425.566.908.878 1.361l.256-.51c.764-1.562 2.268-3.093 4.45-3.093.937 0 1.956.34 2.522 1.305a3.04 3.04 0 0 1 .51 1.7c0 .737-.311 1.475-.566 2.042-.057.114-.084.17-.084.198-.652 1.36-1.53 3.066-1.53 5.05 0 5.76-2.127 8.71-3.77 10.242-1.674 1.562-4.28 2.893-7.313 2.893-2.152 0-4.393-.623-6.234-1.843-2.52-1.672-4.052-4.255-5.44-6.524-1.136-1.9-1.958-3.43-3.176-6.324-.708-1.617-1.36-3.293-1.897-5.079-.482-1.562-.228-2.696.393-3.433.625-.766 1.505-1.135 2.468-1.192.17 0 .34.001.51.03a6 6 0 0 1-.2-1.475c0-1.846 1.448-3.207 3.403-3.207.255 0 .51.028.736.085-.028-.312-.056-.567-.056-.822 0-2.016 1.644-3.206 3.457-3.206m0 1.704c-.822 0-1.812.424-1.812 1.502 0 .709.197 1.758.395 2.606.34.825.398 1.336.823 3.122.255 1.052.565 1.958.877 2.752.368.967.793 1.79 1.388 2.896.283.538.426.539 1.106.17.538-.284 1.33-.625 1.924-.824-1.02-2.211-1.869-4.057-2.294-5.616-.113-.454-.51-2.272-.623-3.066-.085-.794-.17-1.473-.368-2.21-.226-.908-.538-1.332-1.416-1.332m4.87 1.252c-.445-.004-.919.14-1.216.395-.312.283-.425.509-.34 1.132.142 1.364.368 2.414.623 3.406.595 2.325 1.585 4.142 2.095 5.22.17.368.313.511.596.483.397-.029.623-.058.878-.03.34.029.596.228.596.568 0 .283-.143.397-.653.51-1.048.227-2.38.595-3.684 1.333-1.107.626-2.07 1.392-2.948 2.498-.085.113-.172.17-.313.17-.198 0-.368-.227-.538-.454s-.283-.397-.283-.567c0-.199.085-.37.283-.624.312-.426.68-.737.68-.935 0-.142-.254-.482-.48-.879-.368-.68-.992-2.044-1.417-3.065-.651-1.56-1.105-3.546-1.36-4.766-.312-1.332-.794-1.702-1.53-1.702-1.02 0-1.698.595-1.698 1.503 0 .598.197 1.391.594 2.696.255.85.51 1.7.736 2.296a53 53 0 0 0 1.218 3.066c.368.822.906 1.787 1.16 2.269.142.255.397.68.397.935 0 .454-.338.708-.791.708-.255 0-.482-.113-.737-.51-.311-.457-.992-1.788-1.473-2.78-.369-.823-.992-2.3-1.304-3.32-.51-1.616-.85-2.24-1.727-2.213-.51.029-.936.2-1.247.568-.312.397-.339 1.02-.084 1.843.538 1.73 1.163 3.317 1.835 4.943 1.192 2.807 1.957 4.257 3.062 6.1 1.388 2.268 2.75 4.538 4.93 5.984 1.558 1.02 3.46 1.561 5.3 1.561 2.578 0 4.762-1.137 6.15-2.441 1.419-1.305 3.23-3.859 3.23-8.993 0-2.354 1.02-4.4 1.644-5.732.17-.34.537-1.049.537-1.56 0-.226-.055-.537-.197-.764-.255-.397-.652-.54-1.133-.54-1.504 0-2.468 1.136-3.006 2.128a7 7 0 0 0-.537 1.36c-.312 1.049-.624 1.475-1.53 2.212-.482.426-1.076.964-1.415 1.39-.567.767-.738 1.42-.88 2.44-.028.256-.51.369-1.104.369-.34 0-.453-.113-.453-.652 0-.567.198-1.418.623-2.183.595-1.05 1.246-1.617 1.898-2.156s.85-.765.963-1.105c-.595-.797-1.16-1.618-1.614-2.412-.822-1.446-1.36-2.526-1.784-3.83a25 25 0 0 1-.794-3.152c-.34-1.988-.679-2.497-1.33-2.667a1.8 1.8 0 0 0-.428-.054m-23.056.313c.206-.014.437.052.698.187.806.42 3.65 2.637 4.193 3.076.526.422.454.641.178 1.185-.275.544-.533.683-1.022.528-.978-.309-3.882-2.07-4.64-2.523-.684-.413-.773-.784-.296-1.689.264-.499.545-.742.889-.764m-1.79 9.45c.139-.014.296-.005.469.012.803.077 4.524.682 5.116.865.613.19.698.47.623 1.005-.095.696-.409.829-.81.841-.855.024-4.407-.129-5.218-.209-.706-.07-.992-.381-.915-1.404.062-.824.319-1.068.735-1.11m7.768 7.597c.308.018.54.218.713.653.255.637.08.89-.463 1.228-.6.372-3.78 2.04-4.499 2.305-.512.19-1.068.146-1.395-.824-.402-1.198.162-1.482.965-1.794.711-.275 3.66-1.344 4.345-1.53a1 1 0 0 1 .334-.038",
});
H("codepen", {
  color: "#151515",
  path: "M0 0v64h64V0zm32 48c-8.8 0-16-7.2-16-16s7.2-16 16-16 16 7.2 16 16-7.2 16-16 16m.5-25.7q-.45-.3-.9 0l-9.1 5.9c-.2.2-.4.4-.4.7v6.2c0 .3.1.6.4.7l9.1 5.9q.45.3.9 0l9.1-5.9c.2-.2.4-.4.4-.7v-6.2c0-.3-.1-.6-.4-.7zm.3 2.2 6.8 4.5-3 2-3.7-2.5v-4zm-1.6 0v4L27.4 31l-3-2zm-7.4 6.1 2.1 1.4-2.1 1.4zm7.4 8.9L24.4 35l3-2 3.7 2.5v4zM32 34l-3-2 3-2 3 2zm.8 5.5v-4l3.7-2.5 3 2zm7.4-6.1L38.1 32l2.1-1.4z",
});
H("developer.mozilla", {
  color: "#236ab4",
  path: "M0 0v64h64V0zm32 48.35h-3.69v-32.7l-10.15 32.7h-4.15l10.11-32.7H32zm18 0h-3.69v-32.7l-10.12 32.7h-4.15l10.11-32.7H50z",
});
H("discord", {
  color: "#5865F2",
  path: "M0 0v64h64V0zm36.903 18.5a29.6 29.6 0 0 1 7.374 2.269c4.045 5.914 6.055 12.585 5.313 20.283a29.6 29.6 0 0 1-9.05 4.537 21.7 21.7 0 0 1-1.936-3.12 19.3 19.3 0 0 0 3.055-1.46 11 11 0 0 1-.747-.562 21.25 21.25 0 0 1-18.082 0c-.242.186-.492.377-.748.562a19 19 0 0 0 3.05 1.457 22 22 0 0 1-1.937 3.123 29.7 29.7 0 0 1-9.043-4.54c-.633-6.638.632-13.37 5.299-20.275a29.8 29.8 0 0 1 7.38-2.274q.522.935.944 1.92a27.5 27.5 0 0 1 8.183 0q.422-.985.945-1.92m-10.97 18.467c-1.762 0-3.218-1.6-3.218-3.568s1.405-3.581 3.213-3.581c1.807 0 3.252 1.614 3.222 3.581-.031 1.968-1.42 3.568-3.216 3.568m11.875 0c-1.765 0-3.216-1.6-3.216-3.568s1.406-3.581 3.216-3.581 3.244 1.614 3.213 3.581c-.03 1.968-1.417 3.568-3.213 3.568",
});
H("dev.to", {
  color: "#000000",
  path: "M0 0h64v64H0Zm10.29 20.228v23.636h6.535c5.18.008 6.816-4.062 6.816-6.75V26.982c-.003-2.688-1.683-6.754-6.675-6.754zm18.637.004c-1.57.039-2.817 1.363-2.778 2.957v17.87c.04 1.595 1.348 2.856 2.918 2.813h8.762V39.65h-7.508v-5.49h4.59v-4.22h-4.59v-5.49h7.508v-4.218zm11.39 0 5.43 20.687c1.492 3.52 4.828 4.39 6.687 0l5.418-20.687h-4.59l-4.167 16.246-4.188-16.246zM14.74 24.65h2.457q.823 0 1.645.62.814.624.82 1.868v9.95c0 .827-.273 1.452-.82 1.866q-.82.621-1.641.621h-2.46z",
});
H("dribbble", {
  color: "#ea4c89",
  path: "M34.3 34.3c-7.7 2.7-10.5 8-10.7 8.5 2.3 1.8 5.2 2.9 8.4 2.9 1.9 0 3.7-.4 5.3-1.1-.2-1.2-1-5.4-3-10.3.1-.1.1 0 0 0m-3-6.7c-2.3-4-4.7-7.4-5.1-7.9-3.8 1.8-6.7 5.3-7.6 9.6.6-.1 6.3 0 12.7-1.7m1.7 4.5c.2-.1.4-.1.5-.2-.3-.8-.7-1.6-1.1-2.3-6.8 2-13.4 2-14 1.9v.4c0 3.5 1.3 6.7 3.5 9.1.3-.4 4-6.6 11.1-8.9m8.1-10.3c-2.4-2.1-5.6-3.4-9.1-3.4-1.1 0-2.2.1-3.2.4.4.5 2.9 3.9 5.1 8 4.9-1.9 6.9-4.7 7.2-5m-6.2 7c.3.7.6 1.3.9 2 .1.2.2.5.3.7 4.5-.6 9.1.3 9.5.4 0-3.2-1.2-6.2-3.1-8.5-.2.4-2.5 3.3-7.6 5.4m2.1 4.8c1.8 4.9 2.5 8.9 2.7 9.7 3.1-2.1 5.2-5.4 5.9-9.2-.6-.1-4.3-1.2-8.6-.5M0 0v64h64V0zm32 48c-8.8 0-16-7.2-16-16s7.2-16 16-16 16 7.2 16 16-7.2 16-16 16",
});
H("dropbox", {
  color: "#1081DE",
  path: "M0 0v64h64V0zm41.5 41.2L32 46.9l-9.4-5.7v-2.1l2.8 1.8 6.6-5.5 6.6 5.5 2.8-1.8v2.1zm6.5-7.5-9.4 6.1-6.6-5.5-6.6 5.5-9.4-6.1 6.5-5.2-6.5-5.2 9.4-6.1 6.6 5.5 6.6-5.5 9.4 6.1-6.5 5.2zm-25.5-5.2 9.5 5.9 9.5-5.9-9.5-5.9z",
});
H("email", {
  color: "#7f7f7f",
  path: "M41.1 25H22.9l9.1 7.1zm2.9 1.6-12 9.3-12-9.3V39h24zM0 0v64h64V0zm47 42H17V22h30z",
});
H("facebook", {
  color: "#3b5998",
  path: "M0 0v64h64V0zm39.6 22h-2.8c-2.2 0-2.6 1.1-2.6 2.6V28h5.3l-.7 5.3h-4.6V47h-5.5V33.3H24V28h4.6v-4c0-4.6 2.8-7 6.9-7 2 0 3.6.1 4.1.2z",
});
H("fivehundredpix", {
  color: "#222222",
  path: "M33.3 31.3c-.4-.2-.7-.4-1.1-.6-.3-.1-.8-.1-.9-.1-1.1 0-1.9.6-2.2 2.1v.9c0 .1.1.4.2.7.3.9 1.4 1.3 2.1 1.3s1.2-.2 1.9-.6c.5-.3 1-.7 1.4-1.1.2-.2.5-.5.5-.6.1-.5-1.5-1.7-1.9-2m9.5-.7c-1.3 0-2.4 1-3.8 2.6 1.3 1.5 2.6 2.3 3.9 2.3 1.5 0 2.2-1.1 2.2-2.4.1-1.4-.8-2.5-2.3-2.5M0 0v64h64V0zm42.9 38.5c-2 0-3.8-1-5.7-3.3-2.2 2.4-3.7 3.3-5.7 3.3-1.8 0-3.7-.7-4.8-3.1-1.2 2.5-3.3 3.2-5.1 3.2-1.6 0-3.8-.4-5-2.5-.1-.1-.6-1.3-.6-1.6v-.7h3c.1 1.6 1.3 2.2 2.4 2.2 1.3 0 2.4-.9 2.6-2.6v-.7c-.2-1.8-1.3-2.4-2.6-2.4-.8 0-1.6.2-2.3 1.2h-2.7v-.2l1.5-8h8.4v2.5h-6.2l-.6 3.3c1-.9 2-1.1 2.9-1.1 1.4 0 3.2.6 4.1 2.6 1-2.4 3-3.2 4.7-3.2 2 0 3.9 1 5.8 3.5 2.1-2.6 3.7-3.5 5.8-3.5 3.3 0 5.1 2.4 5.1 5.4.1 3.1-1.7 5.7-5 5.7",
});
H("flickr", {
  color: "#0063db",
  path: "M38 27c-2.8 0-5 2.2-5 5s2.2 5 5 5 5-2.2 5-5-2.2-5-5-5M0 0v64h64V0zm32 48c-8.8 0-16-7.2-16-16s7.2-16 16-16 16 7.2 16 16-7.2 16-16 16m-6-21c-2.8 0-5 2.2-5 5s2.2 5 5 5 5-2.2 5-5-2.2-5-5-5",
});
H("foursquare", {
  color: "#0072b1",
  path: "M39.7 20.4H26.4c-.6 0-1 .5-1 1v20.5c0 .1 0 .1.1 0 0 0 4.9-5.9 5.4-6.5.5-.7.8-.8 1.6-.8H37c.6 0 1-.5 1-.8.1-.3.6-3 .7-3.6.1-.5-.4-1.1-.9-1.1h-5.5c-.7 0-1.2-.5-1.2-1.2v-.8c0-.7.5-1.2 1.2-1.2h6.4c.5 0 .9-.4 1-.8l.7-3.6c.2-.6-.2-1.1-.7-1.1M0 0v64h64V0zm44 20.9-1 5.2c-.8 4.2-1.8 9-1.9 9.5-.2.9-.6 2.4-2.7 2.4h-5.1c-.2 0-.2 0-.4.2-.1.1-7.9 9.2-7.9 9.2-.6.7-1.6.6-2 .4-.4-.1-1-.6-1-1.8V19.7c0-1.1.7-2.8 3-2.8h16.5c2.4.1 3.1 1.5 2.5 4",
});
H("github", {
  color: "#24292e",
  path: "M0 0v64h64V0zm37.1 47.2c-.8.2-1.1-.3-1.1-.8V42c0-1.5-.5-2.5-1.1-3 3.6-.4 7.3-1.7 7.3-7.9 0-1.7-.6-3.2-1.6-4.3.2-.4.7-2-.2-4.2 0 0-1.3-.4-4.4 1.6-1.3-.4-2.6-.5-4-.5s-2.7.2-4 .5c-3.1-2.1-4.4-1.6-4.4-1.6-.9 2.2-.3 3.8-.2 4.2-1 1.1-1.6 2.5-1.6 4.3 0 6.1 3.7 7.5 7.3 7.9-.5.4-.9 1.1-1 2.1-.9.4-3.2 1.1-4.7-1.3 0 0-.8-1.5-2.5-1.6 0 0-1.6 0-.1 1 0 0 1 .5 1.8 2.3 0 0 .9 3.1 5.4 2.1v2.7c0 .4-.3.9-1.1.8-6.3-2-10.9-8-10.9-15.1 0-8.8 7.2-16 16-16s16 7.2 16 16c0 7.1-4.6 13.1-10.9 15.2",
});
H("gitlab", {
  color: "#f96424",
  path: "M0 0v64h64V0zm50.402 32.559-1.969-6.066v.007-.011L44.52 14.454a1.54 1.54 0 0 0-1.476-1.055c-.68.004-1.25.422-1.461 1.062l-3.715 11.426h-11.72l-3.722-11.426a1.52 1.52 0 0 0-1.46-1.062h-.009c-.664 0-1.257.422-1.472 1.062L15.58 26.488v.004s0 .004-.004.008q.005-.007.004-.008l-1.98 6.067c-.297.914.027 1.91.805 2.476l17.082 12.402q.006-.001.007.004c.008.004.016.012.024.016-.008-.004-.012-.012-.02-.016l.004.004h.004q.035.028.082.051l.008.008h.004l.004.004h.008q0 .005.003.004c.004 0 .004.004.008.004q.024.009.047.02.022.006.043.015v.004h.008q.006.004.012.003h.004c0 .004.007.004.011.004h.004q.03.011.063.016.012.007.023.008h.004l.008.004h.015q.004-.001.008.004h.004q.061.006.121.007h.004q.061 0 .121-.007h.004q.006-.005.012-.004h.012q.007-.002.007-.004h.004l.028-.008.062-.016h.004q.006.001.012-.004h.004s.004 0 .008-.003h.007v-.004c.016-.004.032-.012.047-.016l.043-.02.008-.003h.004q.004-.005.008-.004l.008-.004.011-.008q.042-.023.082-.05.002.001.004-.005h.004q.004-.005.008-.004L49.6 35.035a2.21 2.21 0 0 0 .8-2.476zm-7.352-16.98 3.352 10.309h-6.7zm2.766 12.051-1.367 1.75-10.086 12.91 4.77-14.66zM31.171 47.001q.005.004.004.008.001-.004-.004-.008m-1.527-4.707L18.199 27.63h6.68zm-8.688-26.715 3.356 10.309h-6.703zm-5.523 18.047a.47.47 0 0 1-.172-.527l1.473-4.512 10.773 13.805zM31.46 47.415q-.006-.007-.012-.008v-.004q-.013-.008-.02-.015-.022-.018-.039-.036c.004 0 .004.004.004.004s.004 0 .004.004c.028.024.051.047.078.067h.004s0 .004.004.004c-.008-.004-.015-.012-.023-.016m.543-3.504-2.805-8.625-2.484-7.656H37.3zm.574 3.477q-.013.008-.02.015-.004-.001-.003.004a.01.01 0 0 0-.008.008c-.008.004-.016.012-.024.016 0 0 0-.004.004-.004a1 1 0 0 0 .078-.067l.004-.004s.004 0 .004-.003zm15.996-13.762-12.074 8.761L47.28 28.59l1.465 4.508a.47.47 0 0 1-.172.528",
});
H("google", {
  color: "#dd4b39",
  path: "M0 0v64h64V0zm31.3 19.1q.45.45.9 1.2c.3.4.5.9.7 1.5q.3.9.3 2.1c0 1.4-.3 2.6-.9 3.4l-.9 1.2c-.4.4-.8.7-1.2 1.1-.2.2-.5.5-.7.8s-.4.7-.4 1.1.1.8.4 1c.2.3.4.5.6.7l1.4 1.1c.8.7 1.6 1.5 2.2 2.3s.9 2 .9 3.3c0 1.9-.9 3.7-2.6 5.2-1.8 1.6-4.3 2.4-7.7 2.4q-4.2 0-6.3-1.8-2.1-1.65-2.1-3.9c0-.7.2-1.6.7-2.5q.6-1.35 2.4-2.4c1.3-.7 2.7-1.2 4.1-1.5 1.4-.2 2.6-.3 3.5-.4-.3-.4-.5-.8-.8-1.2s-.4-.9-.4-1.5c0-.4 0-.6.2-.9.1-.2.2-.5.2-.7-.5.1-.9.1-1.3.1-2.1 0-3.8-.7-4.9-2-1.2-1.2-1.8-2.7-1.8-4.3 0-2 .8-3.8 2.5-5.4 1.1-.9 2.3-1.6 3.5-1.8s2.3-.4 3.4-.4h8L33 18.4h-2.5c.2.2.5.4.8.7M48 32h-4.3v4.2h-2.5V32H37v-2.5h4.2v-4.3h2.5v4.3H48zM27.1 19.1c-.6-.5-1.4-.7-2.2-.7-1.1 0-2 .5-2.7 1.3q-.9 1.35-.9 3c0 1.5.4 3 1.3 4.5.4.7.9 1.4 1.6 1.9.6.5 1.4.8 2.2.8 1.1 0 1.9-.4 2.6-1.1.3-.5.6-1 .7-1.6.1-.5.1-1 .1-1.4q0-2.4-1.2-4.8c-.4-.8-.9-1.5-1.5-1.9m-.2 17.1c-.2 0-.7 0-1.6.1-.8.1-1.7.3-2.5.6-.2.1-.5.2-.9.4s-.7.4-1.1.7q-.6.45-.9 1.2c-.3.5-.4 1.1-.4 1.8 0 1.4.6 2.6 1.9 3.5 1.2.9 2.9 1.4 5 1.4 1.9 0 3.3-.4 4.3-1.3 1-.8 1.5-1.8 1.5-3.1 0-1-.3-1.9-1-2.7-.7-.7-1.8-1.6-3.3-2.6z",
});
H("google_play", {
  color: "#40BBC1",
  path: "M0 0v64h64V0zm40.4 27.1-3.6 3.6-12.3-12.3zM22 44.5V19.4c0-.4.1-.7.2-.9L35.6 32 22.2 45.4c-.1-.2-.2-.5-.2-.9m2.4 1.1 12.4-12.4 3.6 3.6zm22.7-12.4-5 2.8-4-4 3.9-3.9 5.1 2.8c1.2.5 1.2 1.6 0 2.3",
});
H("goodreads", {
  color: "#1E1915",
  path: "M0 0v64h64V0zm39.55 16.002c.422.017.83.179 1.15.467.46.378.733.94.743 1.537a2.06 2.06 0 0 1-.816 1.54l-2.91 2.331a.8.8 0 0 0-.34.574.69.69 0 0 0 .146.565 7.85 7.85 0 0 1 1.11 8.773c-1.859 3.72-6.002 5.32-10 3.902a1.06 1.06 0 0 0-.666-.013c-.298.094-.404.24-.604.511l-.02.026-1.253 1.674s-1.056 1.313.61 1.246c4.035-.159 5.089-.16 7.251-.014 3.522.24 5.074 2.538 5.074 4.367 0 2.164-1.38 4.51-5.078 4.51a157 157 0 0 0-7.357-.041c-.412.007-.796.018-1.113.027-.304.01-.546.016-.694.016-.948 0-2.195-.248-2.21-1.424-.012-.971.83-1.494 1.478-1.562.572-.061 1.087.007 1.652.084.337.045.692.095 1.088.119.247.015.487.03.734.049.708.05 1.47.107 2.569.117.57.007 1.012.014 1.367.02.927.015 1.255.021 1.707-.02 1.663-.15 2.441-.815 2.441-1.836 0-1.073-.778-1.684-2.263-1.885-2.086-.283-3.107-.217-4.96-.098-.623.04-1.34.086-2.224.127-.81.039-3.266.035-3.578-1.99-.07-.554-.096-1.488 1.078-3.1l.998-1.337c.48-.654.778-1.197.072-2.078 0 0-.52-.625-.695-.852-1.62-2.116-2.014-5.44-.596-8.152 2.103-4.015 7.201-5.68 11.16-3.442.339.191.585.273.874.219.268-.044.361-.222.484-.459q.041-.08.09-.168l1.691-3.25c.278-.544.79-.93 1.389-1.049v.002q.21-.04.422-.033m-7.48 5.879c-2.505-.05-4.522 2.29-5.38 3.998-1.807 3.598-.957 6.515 1.529 7.758l.039.021c2.472 1.205 5.214.277 7.004-3.295 1.803-3.598 1.104-6.813-1.387-8.029a4.3 4.3 0 0 0-1.805-.453",
});
H("groupme", {
  color: "#00aff0",
  path: "M0 0v64h64V0zm40.321 39.434a10.4 9.517 0 0 1-16.64 0 2.6 2.38 0 1 0-4.161 2.856 15.6 14.276 0 0 0 24.961 0 2.6 2.38 0 0 0-4.16-2.856m-17.42-12.848a2.6 2.38 0 0 0 0 4.759h1.3v1.19a2.6 2.38 0 0 0 5.2 0v-1.19h5.2v1.19a2.6 2.38 0 0 0 5.2 0v-1.19h1.3a2.6 2.38 0 0 0 0-4.759h-1.3v-4.758h1.3a2.6 2.38 0 0 0 0-4.759h-1.3v-1.19a2.6 2.38 0 0 0-5.2 0v1.19h-5.2v-1.19a2.6 2.38 0 0 0-5.2 0v1.19h-1.3a2.6 2.38 0 0 0 0 4.759h1.3v4.758zm6.5-4.758h5.2v4.758h-5.2z",
});
H("hashnode", {
  color: "#2962FF",
  path: "M0 0v64h64V0zm15 24c-4.4 4.4-4.4 11.5 0 15.9l9.7 9.7c4.4 4.4 11.5 4.4 15.9 0l9.7-9.7c4.4-4.4 4.4-11.5 0-15.9l-9.7-9.7c-4.4-4.4-11.5-4.4-15.9 0zm22.3 13.5c3.1-3.1 3.1-8.1 0-11.1-3.1-3.1-8.1-3.1-11.1 0-3.1 3.1-3.1 8.1 0 11.1 3.1 3.1 8.1 3.1 11.1 0",
});
H("itch.io", {
  color: "#fa5c5c",
  path: "M0 0v64h64V0zm32 16c4.482 0 7.49.028 11.828.197 1.396.921 4.146 4.435 4.172 5.356v1.523c0 1.933-1.624 3.631-3.1 3.631-1.771 0-3.248-1.631-3.248-3.568 0 1.937-1.425 3.568-3.197 3.568-1.771 0-3.152-1.631-3.152-3.568 0 1.937-1.516 3.568-3.287 3.568h-.032c-1.771 0-3.287-1.631-3.287-3.568 0 1.937-1.38 3.568-3.152 3.568s-3.197-1.631-3.197-3.568c0 1.937-1.477 3.568-3.248 3.568-1.476 0-3.1-1.698-3.1-3.63v-1.524c.026-.921 2.776-4.434 4.172-5.356C21.407 16.077 27.518 16 32 16m-3.326 9.797a3.65 4.058 0 0 0 .619.892 3.716 4.13 0 0 0 2.602 1.178q.053 0 .105-.002l.107.002a3.716 4.13 0 0 0 2.602-1.178 3.65 4.058 0 0 0 .617-.892 3.655 4.063 0 0 0 .623.892c.669.727 1.585 1.178 2.596 1.178a3.714 4.129 0 0 0 2.601-1.178c.243-.263.427-.546.596-.875.169.33.404.611.647.875a3.717 4.132 0 0 0 2.601 1.178c.122 0 .25-.037.352-.076a66 66 0 0 1 .222 4.373l.002.006.008 1.73c-.027 3.46.307 11.21-1.373 13.116-2.603.674-7.395.982-12.201.984-4.806-.002-9.598-.31-12.201-.984-1.68-1.905-1.344-9.657-1.371-13.116.002-.666.005-1.147.008-1.73v-.006c.02-1.149.08-2.724.222-4.373.103.04.23.076.352.076a3.717 4.132 0 0 0 2.601-1.178c.243-.264.478-.545.647-.875.168.329.353.612.596.875a3.714 4.129 0 0 0 2.601 1.178c1.01 0 1.927-.45 2.596-1.178a3.655 4.063 0 0 0 .623-.892m9.324 3.84v.002h-.002c-1.058.002-1.997 0-3.162 1.414a24 24 0 0 0-2.834-.16 24 24 0 0 0-2.834.16c-1.165-1.413-2.104-1.412-3.162-1.414h-.002c-.5 0-2.5 0-3.893 4.35l-1.496 5.966c-1.109 4.44.354 4.549 2.18 4.553 2.708-.112 4.209-2.298 4.209-4.485 1.5.274 3.249.41 4.998.41s3.499-.136 4.998-.41c0 2.187 1.499 4.373 4.207 4.485 1.826-.004 3.29-.113 2.182-4.553l-1.496-5.967c-1.394-4.35-3.393-4.351-3.893-4.351M32 33.057s2.851 2.91 3.363 3.945l-1.865-.082v1.809c0 .084-.749.05-1.498.011-.75.039-1.498.073-1.498-.011v-1.81l-1.865.083c.512-1.034 3.36-3.943 3.363-3.945",
});
H("itunes", {
  color: "#E049D1",
  path: "M0 0v64h64V0zm42.5 40c0 2.2-1.8 4-4 4h-2c-1.9 0-3.4-1.5-3.4-3.4s1.5-3.4 3.4-3.4h2.8c.8 0 1.4-.6 1.4-1.4v-11c0-.5-.4-.9-.9-.9h-.2l-12.1 2.4c-.4.1-.7.4-.7.9V43c0 2.2-1.8 4-4 4h-2c-1.9 0-3.4-1.5-3.4-3.4s1.5-3.4 3.4-3.4h2.8c.8 0 1.4-.6 1.4-1.4V21.3c0-.7.5-1.2 1.1-1.4l14.7-3h.3c.8 0 1.4.6 1.4 1.4z",
});
H("instagram", {
  color: "#e94475",
  path: "M0 0v64h64V0zm39.88 25.89c.98 0 1.77-.79 1.77-1.77s-.79-1.77-1.77-1.77-1.77.79-1.77 1.77.79 1.77 1.77 1.77M32 24.42c-4.18 0-7.58 3.39-7.58 7.58s3.4 7.58 7.58 7.58 7.58-3.4 7.58-7.58-3.4-7.58-7.58-7.58m0 12.5c-2.72 0-4.92-2.2-4.92-4.92s2.2-4.92 4.92-4.92 4.92 2.2 4.92 4.92-2.2 4.92-4.92 4.92m0-17.02c3.94 0 4.41.02 5.96.09 1.45.06 2.23.3 2.75.51.69.27 1.18.58 1.7 1.1.51.52.83 1.01 1.1 1.7.2.52.44 1.3.51 2.74.07 1.56.09 2.02.09 5.97 0 3.94-.02 4.4-.09 5.96-.07 1.44-.31 2.22-.51 2.74-.27.69-.59 1.19-1.1 1.7-.52.52-1.01.84-1.7 1.1-.52.2-1.3.45-2.75.51-1.55.07-2.02.09-5.96.09s-4.41-.02-5.96-.09c-1.45-.06-2.23-.3-2.75-.51-.69-.27-1.18-.58-1.7-1.1-.51-.51-.83-1.01-1.1-1.7-.2-.52-.44-1.3-.51-2.74-.07-1.56-.09-2.02-.09-5.96 0-3.95.02-4.41.09-5.97.07-1.44.31-2.22.51-2.74.27-.69.59-1.18 1.1-1.7.52-.52 1.01-.84 1.7-1.1.52-.2 1.3-.45 2.75-.51 1.55-.08 2.02-.09 5.96-.09m0-2.66c-4.01 0-4.51.02-6.09.09-1.57.07-2.64.32-3.58.68-.97.38-1.79.89-2.61 1.71s-1.33 1.65-1.71 2.61c-.36.94-.61 2.01-.68 3.59-.07 1.57-.09 2.07-.09 6.08s.02 4.51.09 6.09c.07 1.57.32 2.64.68 3.58.38.98.89 1.8 1.71 2.62s1.65 1.32 2.61 1.7c.94.37 2.01.62 3.59.69 1.57.07 2.07.09 6.09.09 4.01 0 4.51-.02 6.08-.09s2.65-.32 3.59-.69c.97-.37 1.79-.88 2.61-1.7s1.33-1.65 1.71-2.62c.36-.93.61-2.01.68-3.58.07-1.58.09-2.08.09-6.09s-.02-4.51-.09-6.09c-.07-1.57-.32-2.64-.68-3.58-.38-.98-.89-1.8-1.71-2.62a7.3 7.3 0 0 0-2.61-1.7c-.94-.37-2.01-.62-3.59-.69-1.58-.06-2.08-.08-6.09-.08",
});
H("leetcode", {
  color: "#E7A41F",
  path: "M0 0h64v64H0zm42.05 42.07a2.12 2.12 0 0 0-3.069-.005l-3.77 3.885a4.65 4.65 0 0 1-6.616.06l-6.758-6.84c-1.824-1.846-2.143-4.74-.56-6.49l6.21-6.625c1.664-1.84 5.04-2.061 6.97-.45l5.508 4.596c.932.779 2.299.628 3.052-.336s.607-2.377-.326-3.156l-5.507-4.596c-1.204-1.005-2.649-1.641-4.161-1.917L36.5 16.5c.85-.91.947-2.264.04-3.116a2.245 2.245 0 0 0-3.181.107l-9.043 9.499-6.063 6.7c-3.252 3.594-2.908 9.19.548 12.688l6.79 6.871a8.887 8.887 0 0 0 12.685-.12l3.77-3.886a2.3 2.3 0 0 0 .005-3.173m-14.396-6.016c0 1.24.971 2.244 2.17 2.244H45.83c1.198 0 2.17-1.005 2.17-2.244s-.972-2.244-2.17-2.244H29.824c-1.199 0-2.17 1.005-2.17 2.244",
});
H("letterboxd", {
  color: "#202830",
  path: "M0 0v64h64V0zm16.777 23.04a8.97 8.96 0 0 1 7.602 4.23l.01-.014.01.014A8.97 8.96 0 0 1 32 23.04a8.97 8.96 0 0 1 7.602 4.23l.01-.014.01.014a8.97 8.96 0 0 1 7.6-4.23 8.97 8.96 0 0 1 8.97 8.96 8.97 8.96 0 0 1-8.97 8.96 8.97 8.96 0 0 1-7.6-4.23l-.01.014-.01-.014A8.97 8.96 0 0 1 32 40.96a8.97 8.96 0 0 1-7.602-4.23l-.01.014q-.003-.007-.01-.014a8.97 8.96 0 0 1-7.6 4.23A8.97 8.96 0 0 1 7.807 32a8.97 8.96 0 0 1 8.97-8.96m7.602 13.69a8.97 8.96 0 0 0 .01-.015 8.97 8.96 0 0 0 .01.015A8.9 8.9 0 0 0 25.747 32a8.9 8.9 0 0 0-1.35-4.73 8.97 8.96 0 0 0-.01.015 8.97 8.96 0 0 0-.01-.015A8.9 8.9 0 0 0 23.03 32c0 1.736.494 3.358 1.35 4.73m15.223 0a8.97 8.96 0 0 0 .01-.015 8.97 8.96 0 0 0 .01.015A8.9 8.9 0 0 0 40.97 32a8.9 8.9 0 0 0-1.35-4.73 8.97 8.96 0 0 0-.01.015 8.97 8.96 0 0 0-.01-.015A8.9 8.9 0 0 0 38.253 32c0 1.736.494 3.358 1.35 4.73",
});
H("line.me", {
  color: "#4cc764",
  path: "M0 0h64v64H0Zm27.54 13.171a26 26 0 0 1 6.17-.319c3.058.196 5.992.9 8.776 2.19 3.394 1.572 6.257 3.797 8.336 6.945 1.942 2.94 2.79 6.171 2.425 9.69-.286 2.758-1.398 5.185-3.046 7.382s-3.614 4.082-5.734 5.811c-3.558 2.901-7.32 5.505-11.32 7.758-.463.26-.954.469-1.437.69a2.4 2.4 0 0 1-.457.14c-.9.212-1.32-.166-1.184-1.077.099-.663.247-1.32.322-1.986.062-.558.074-1.124.062-1.686-.01-.494-.3-.862-.747-1.026-.574-.211-1.166-.405-1.767-.504-4.812-.789-9.1-2.66-12.59-6.137-2.247-2.238-3.792-4.89-4.423-8.028-.762-3.794-.064-7.333 1.949-10.61 1.868-3.044 4.503-5.257 7.642-6.896 2.205-1.15 4.545-1.912 7.023-2.337m4.31 18.669v-2.078c.126.159.192.239.254.323 1.294 1.747 2.59 3.492 3.875 5.244.176.24.369.352.67.335.392-.022.787-.004 1.181-.006.414-.002.54-.12.541-.529q.003-4.543 0-9.085c0-.4-.133-.531-.542-.538-.394-.006-.788-.002-1.182-.001-.512.002-.618.107-.618.621v5.291c-.149-.192-.234-.299-.316-.409-1.28-1.73-2.563-3.458-3.837-5.193-.153-.209-.324-.318-.585-.313-.426.01-.852-.004-1.278.004-.369.008-.503.14-.504.51q-.006 4.575 0 9.15c.001.362.143.488.516.491q.639.005 1.279 0c.428-.002.545-.118.546-.555.002-1.066 0-2.132 0-3.263m12.106 1.473h-1.79v-1.558h.366q1.79.001 3.58-.001c.39 0 .52-.125.527-.514.008-.405.004-.81.001-1.216-.002-.507-.11-.614-.627-.614l-3.484-.002c-.123 0-.245-.012-.355-.018v-1.54h.38q1.773.001 3.546-.001c.409 0 .533-.124.539-.535q.01-.656-.001-1.312c-.006-.35-.137-.493-.486-.494q-2.925-.009-5.849 0c-.353 0-.48.14-.48.489q-.003 4.59 0 9.18c0 .356.125.479.484.48q2.907.003 5.816 0c.383 0 .51-.13.516-.525q.007-.624 0-1.248c-.003-.447-.122-.568-.574-.57-.681-.005-1.363-.002-2.109-.002m-26.32 1.893c.006.32.178.454.488.454 1.949-.002 3.898 0 5.847-.002.35 0 .476-.13.482-.486.006-.395.002-.79.002-1.184 0-.585-.087-.674-.66-.674l-3.451-.001c-.113 0-.226-.01-.365-.018v-7.159c0-.519-.106-.627-.612-.63q-.56-.003-1.118 0c-.515.001-.613.101-.613.622zm10.432-1.51v-7.606c0-.465-.117-.581-.589-.585q-.543-.002-1.085 0c-.58 0-.68.103-.681.693v8.756c0 .086-.004.171.002.256.024.286.163.451.468.45.468-.003.936.003 1.405-.002.34-.004.475-.144.478-.492.004-.468.001-.937.001-1.47z",
});
H("linkedin", {
  color: "#007fb1",
  path: "M0 0v64h64V0zm25.8 44h-5.4V26.6h5.4zm-2.7-19.7c-1.7 0-3.1-1.4-3.1-3.1s1.4-3.1 3.1-3.1 3.1 1.4 3.1 3.1-1.4 3.1-3.1 3.1M46 44h-5.4v-8.4c0-2 0-4.6-2.8-4.6s-3.2 2.2-3.2 4.5V44h-5.4V26.6h5.2V29h.1c.7-1.4 2.5-2.8 5.1-2.8 5.5 0 6.5 3.6 6.5 8.3V44z",
});
H("linktree", {
  color: "#43e660",
  path: "M.053.053v64h64v-64zM29.688 16h4.626v7.8l5.338-5.474 3.096 3.174-5.596 5.324h7.873v4.405h-7.918l5.633 5.474-3.088 3.11-7.65-7.688-7.652 7.688-3.098-3.098 5.635-5.475h-7.912v-4.404h7.875L21.252 21.5l3.098-3.186 5.337 5.487zm-.014 21.549h4.629V48h-4.63z",
});
H("mailto", {
  color: "#7f7f7f",
  path: "M41.1 25H22.9l9.1 7.1zm2.9 1.6-12 9.3-12-9.3V39h24zM0 0v64h64V0zm47 42H17V22h30z",
});
H("mastodon", {
  color: "#17063B",
  path: "M-.135-.135v64.541h64.678V-.134ZM31.91 16c4.394-.016 8.82.462 11.213 1.488 0 0 4.875 2.042 4.875 8.992 0 0 .064 5.126-.684 8.688-.477 2.26-4.218 4.734-8.515 5.213-1.54.17-7.13 1.013-13.686-.48q-.002.5.069.995c.507 3.546 3.767 3.76 6.861 3.86 3.123.093 5.646-.723 5.646-.723l.13 2.639s-1.924 1.093-5.815 1.295c-2.144.113-4.811-.05-7.912-.815C15.994 45.143 16 34.754 16 26.48c0-6.95 4.883-8.992 4.883-8.992 2.27-.96 6.633-1.472 11.027-1.488m-4.703 5.3c-1.505-.036-3.027.51-4.016 1.532-1.802 1.918-1.406 3.174-1.406 11.816h3.569v-7.513c0-3.518 4.882-3.651 4.882.49v4.354h3.537v-4.354c0-4.141 4.887-4.006 4.887-.488v7.515h3.56v-.004c0-8.636.404-9.883-1.406-11.816-1.962-2.032-6.087-2.196-7.927.43l-.883 1.383-.887-1.383c-.916-1.306-2.405-1.924-3.91-1.961",
});
H("matrix", {
  color: "#000000",
  path: "M0 0v64h64V0zm16 16h3.04v.732h-2.198v30.536h2.197V48H16zm28.96 0H48v32h-3.04v-.732h2.198V16.732h-2.197zM29.769 26.104c.72 0 1.377.143 1.974.42.598.277 1.046.775 1.36 1.476q.509-.749 1.378-1.322.87-.574 2.061-.574.904 0 1.68.222c.517.147.955.382 1.324.707.368.327.652.745.861 1.268q.306.783.307 1.89v7.637h-3.131V31.36q0-.573-.043-1.082a2.3 2.3 0 0 0-.24-.88 1.5 1.5 0 0 0-.584-.596q-.39-.222-1.047-.223-.665 0-1.07.252a1.84 1.84 0 0 0-.641.666 2.6 2.6 0 0 0-.309.928 7.4 7.4 0 0 0-.08 1.047v6.357h-3.132v-6.4c0-.339-.005-.67-.024-1.002a2.8 2.8 0 0 0-.191-.918 1.4 1.4 0 0 0-.553-.67c-.259-.167-.635-.254-1.139-.254q-.224 0-.586.1a2 2 0 0 0-.705.375q-.344.277-.586.793-.24.519-.24 1.36v6.622H23.28v-11.42h2.953v1.541h.045a4.4 4.4 0 0 1 1.49-1.365c.578-.327 1.249-.486 2-.486",
});
H("meetup", {
  color: "#E51937",
  path: "M0 0v64h64V0zm47.8 44.3c-.4.2-2.5.9-3.9 1-.6.1-1.1-.6-1.4-1.5C41 39.2 39 32 37.3 27.2c0 3.7-.3 10.8-.4 12-.1 1.7-.4 3.7-1.8 3.9-1.1.2-2.4.4-4 .4-1.3 0-1.8-.9-2.4-1.8-1-1.4-3.1-4.8-4.1-6.9.3 2.3.7 4.7.9 5.8.1.8 0 1.5-.6 1.9-1 .7-3.2 1.4-4.1 1.4-.8 0-1.5-.8-1.6-1.6-.7-3.4-1.2-8-1.1-11.1 0-2.8 0-5.9.2-8.3 0-.7.3-1.1.9-1.4 1.2-.5 3-.6 4.7-.3.8.1 1 .8 1.4 1.4 1.7 2.8 3.8 6.7 5.7 10.6 0-6.3 1.9-11.9 3.5-15.3.5-1.1.9-1.4 1.9-1.4 1.3 0 2.9.2 4.1.4 1.1.2 1.5 1.6 1.7 2.5 1.2 4.5 4.7 18.7 5.5 22.4.1 1 .6 2.2.1 2.5",
});
H("medium", {
  color: "#000000",
  path: "M0 0v64h64V0zm25.025 22.914c4.985 0 9.026 4.068 9.026 9.086s-4.041 9.086-9.026 9.086S16 37.018 16 32s4.041-9.086 9.025-9.086m14.413.531c2.492 0 4.511 3.83 4.511 8.555h.002c0 4.724-2.021 8.555-4.514 8.555-2.492 0-4.511-3.831-4.511-8.555s2.02-8.555 4.511-8.555m6.974.89C47.288 24.336 48 27.768 48 32c0 4.231-.711 7.664-1.588 7.664S44.826 36.232 44.826 32s.71-7.664 1.586-7.664",
});
H("misskey", {
  color: "#86b300",
  path: "M0 0h64v64H0Zm16.97 18.07c-.57 0-1.13.1-1.66.29-.94.33-1.72.93-2.32 1.78-.58.83-.87 1.75-.87 2.78v18.16c0 1.33.47 2.47 1.41 3.44.97.94 2.12 1.41 3.44 1.41 1.36 0 2.5-.47 3.44-1.41.97-.97 1.45-2.12 1.45-3.44v-3.3c.01-.72.75-.53 1.12 0 .7 1.21 2.33 2.24 3.9 2.24s3.15-.86 3.9-2.24c.28-.33 1.08-.9 1.16 0v3.3c0 1.33.47 2.47 1.41 3.44.97.94 2.12 1.41 3.44 1.41 1.35 0 2.5-.47 3.44-1.41.97-.97 1.45-2.12 1.45-3.44V22.92c0-1.02-.3-1.95-.91-2.78-.58-.86-1.34-1.45-2.28-1.78-.55-.19-1.11-.29-1.66-.29-1.49 0-2.75.58-3.77 1.74l-4.92 5.76c-.11.08-.48.72-1.26.72s-1.1-.63-1.21-.72l-4.96-5.76c-1-1.16-2.24-1.74-3.74-1.74m30.68 0c-1.16 0-2.16.41-2.98 1.24q-1.2 1.2-1.2 2.94c0 1.16.4 2.16 1.2 2.98.83.8 1.82 1.2 2.98 1.2s2.16-.4 2.99-1.2c.83-.83 1.24-1.82 1.24-2.98s-.41-2.14-1.24-2.94c-.84-.83-1.83-1.24-2.99-1.24m.04 9.2c-1.16 0-2.16.41-2.99 1.24s-1.24 1.82-1.24 2.99v10.24c0 1.16.41 2.16 1.24 2.98.83.8 1.82 1.2 2.99 1.2q1.74 0 2.94-1.2c.83-.83 1.24-1.82 1.24-2.98V31.5c0-1.16-.41-2.16-1.24-2.99-.8-.82-1.78-1.24-2.94-1.24",
});
H("opensea", {
  color: "#2081E2",
  path: "M0 0h64v64H0Zm33 12.8c.5 0 .956.204 1.281.536.326.332.528.787.528 1.293v3.101l.375.106q.046.014.086.043c.092.069.222.172.39.297.132.105.275.232.445.363.34.273.744.627 1.188 1.031.118.102.235.208.34.313a27 27 0 0 1 1.824 1.847c.171.194.337.391.508.598.17.21.354.418.512.625.207.276.427.56.62.86.093.14.2.288.29.43.25.377.469.768.68 1.16.088.18.178.376.257.57a8.5 8.5 0 0 1 .54 1.59c.035.115.06.24.074.351v.027c.039.158.053.326.066.496a5.3 5.3 0 0 1-.094 1.641c-.05.234-.112.454-.191.688-.08.223-.16.455-.262.675-.197.457-.43.913-.707 1.34a8 8 0 0 1-.297.485c-.115.167-.234.326-.34.48a10 10 0 0 1-.457.59 6 6 0 0 1-.445.559c-.22.26-.428.505-.648.742a7 7 0 0 1-.418.453c-.142.158-.287.298-.418.43-.22.22-.404.393-.559.535l-.363.332a.3.3 0 0 1-.196.07h-2.8v3.594h3.527c.789 0 1.536-.28 2.14-.793.208-.181 1.112-.96 2.18-2.14a.3.3 0 0 1 .137-.083l9.734-2.816a.287.287 0 0 1 .364.277v2.059c0 .118-.07.223-.176.27-.644.275-2.852 1.29-3.77 2.566-2.34 3.258-4.127 7.918-8.125 7.918H24.14c-5.91 0-10.699-4.808-10.699-10.739v-.191c0-.158.128-.285.286-.285h9.296c.184 0 .318.17.301.351a3.17 3.17 0 0 0 .332 1.785 3.27 3.27 0 0 0 2.934 1.82h4.605v-3.593h-4.55a.294.294 0 0 1-.239-.46c.05-.077.105-.154.164-.243a33 33 0 0 0 1.657-2.645c.417-.73.822-1.506 1.148-2.289a5 5 0 0 0 .172-.43c.089-.25.18-.48.246-.714.066-.198.12-.404.172-.598a9.3 9.3 0 0 0 .219-2.098 10 10 0 0 0-.04-.87c-.013-.313-.05-.626-.09-.938a10 10 0 0 0-.128-.836 14 14 0 0 0-.266-1.25l-.035-.156c-.079-.286-.146-.562-.238-.848a32 32 0 0 0-.871-2.59c-.115-.325-.248-.637-.38-.949-.193-.47-.393-.896-.574-1.3a18 18 0 0 1-.25-.524 17 17 0 0 0-.269-.574c-.066-.142-.143-.271-.195-.403l-.563-1.039a.183.183 0 0 1 .207-.265l3.52.953h.008l.011.004.465.128.512.145.187.05v-2.09c0-1.008.805-1.827 1.805-1.827m-8.488 6.903a.28.28 0 0 1 .238.168c1.39 3.117 2.59 6.993 2.027 9.406-.24.993-.897 2.34-1.636 3.582q-.145.272-.313.528a.28.28 0 0 1-.234.125H16.03a.284.284 0 0 1-.242-.438l.137-.215 8.324-13.023a.28.28 0 0 1 .262-.133",
});
H("onlyfans", {
  color: "#00aeef",
  path: "M0-.006v64.012h64V-.006zm25.348 18.014a14 14 0 0 1 9.148 3.41c2.534-3.084 5.779-3.41 11.82-3.41h7.032c-1.176 5.179-5.229 9.138-12.264 10.5 3.557 1.024 7.756 0 7.756 0-1.22 5.32-5.083 8.65-10.654 9.056l-.063.12a14 14 0 0 1-.623 1.199 14 14 0 0 1-.357.63 14 14 0 0 1-.713.987 14 14 0 0 1-.526.674 14 14 0 0 1-.771.797 14 14 0 0 1-.696.66 14 14 0 0 1-.83.637 14 14 0 0 1-.822.578 14 14 0 0 1-.877.49 14 14 0 0 1-.943.475 14 14 0 0 1-.904.343 14 14 0 0 1-1.024.338 14 14 0 0 1-.935.207 14 14 0 0 1-1.077.188 14 14 0 0 1-.953.068 14 14 0 0 1-.724.053l.011-.035a14 14 0 1 1-.011-27.965m0 9.8a4.2 4.2 0 0 0 0 8.399 4.194 4.194 0 0 0 4.199-4.2 4.2 4.2 0 0 0-4.2-4.198",
});
H("patreon", {
  color: "#000000",
  path: "M0 0h64v64H0Zm52.853 23.459c-.008-5.72-4.462-10.41-9.69-12.1-6.492-2.1-15.053-1.796-21.252 1.127-7.511 3.546-9.871 11.312-9.959 19.055-.07 6.369.564 23.139 10.022 23.259 7.03.088 8.077-8.969 11.328-13.33 2.314-3.104 5.294-3.979 8.96-4.886 6.303-1.562 10.6-6.536 10.591-13.125m0 0",
});
H("pinterest", {
  color: "#cb2128",
  path: "M0 0v64h64V0zm32 48c-1.6 0-3.1-.2-4.5-.7.6-1 1.3-2.2 1.6-3.4.2-.7 1.1-4.4 1.1-4.4.6 1.1 2.2 2 3.9 2 5.1 0 8.6-4.7 8.6-11 0-4.7-4-9.2-10.1-9.2-7.6 0-11.4 5.5-11.4 10 0 2.8 1 5.2 3.3 6.1.4.1.7 0 .8-.4.1-.3.2-1 .3-1.3.1-.4.1-.5-.2-.9-.6-.8-1.1-1.7-1.1-3.1 0-4 3-7.7 7.9-7.7 4.3 0 6.7 2.6 6.7 6.1 0 4.6-2 8.5-5.1 8.5-1.7 0-2.9-1.4-2.5-3.1.5-2 1.4-4.2 1.4-5.7 0-1.3-.7-2.4-2.2-2.4-1.7 0-3.1 1.8-3.1 4.1 0 1.5.5 2.5.5 2.5s-1.8 7.4-2.1 8.7c-.3 1.2-.3 2.6-.3 3.7C19.9 44.2 16 38.6 16 32c0-8.8 7.2-16 16-16s16 7.2 16 16-7.2 16-16 16",
});
H("ravelry", {
  color: "#EE6E62",
  path: "M0 0h64v64H0Zm42.692 28.943s-2.184-.397-3.752-.397c-3.584 0-4.424 1.987-4.424 4.939v12.488H24.83V20.542h9.687v4.257c1.176-3.576 3.528-4.825 8.176-4.825z",
});
H("rdio", {
  color: "#0475C5",
  path: "M0 0v64h64V0zm43.9 30.5c.1.5.1 1 .1 1.5 0 6.4-5.1 11.6-12 11.6s-12-5.1-12-11.5V32c0-6.4 5.1-11.6 12-11.6 1.2 0 2.3.2 3.4.5v6.8l-.6-.3c-3-1-6.2.4-7.7 2.9v.1c-1.5 2.5-.8 5.3 2.1 6.3 3 1 6.2-.4 7.7-2.9v-.1c.5-.8.8-1.7.8-2.6v-9.3c.2.1.3.2.5.3.1.1.3.2.4.2 1.5 1 5.4 3.5 8.7 3.4 1.7.1.2 3.8-3.4 4.8",
});
H("pixiv", {
  color: "#0097fa",
  path: "M0 0v64h64V0zm33.553 16.469c-11.844 0-19.903 9.146-19.903 9.146l2.27 3.606s1.26.106.592-2.018c.573-1.086 1.698-2.545 3.892-4.232v24.008c-.946.268-2.194.768-1.34 1.623h6.518c.86-.861-.493-1.38-1.32-1.623v-5.663s4.469 1.756 9.29 1.756c4.234 0 8.088-1.26 10.954-3.537 2.869-2.264 4.712-5.642 4.703-9.506a12.75 12.75 0 0 0-4.41-9.709c-2.793-2.438-6.705-3.847-11.246-3.847zm-.397 2.027c3.601.003 6.425 1.36 8.338 3.43 1.907 2.075 2.948 4.83 2.957 8.04-.012 3.126-1.124 5.698-3.107 7.673-1.98 1.959-4.864 3.195-8.188 3.195h-.021c-3.699 0-6.816-.72-8.873-1.732V21.088c2.261-1.605 5.928-2.598 8.894-2.592",
});
H("reddit", {
  color: "#FF4500",
  path: "M0 0v64h64V0zm53.344 32a4.67 4.67 0 0 0-7.903-3.2 22.77 22.77 0 0 0-12.32-3.937L35.2 14.88l6.848 1.441a3.2 3.2 0 0 0 3.02 2.852 3.2 3.2 0 1 0-2.602-4.805l-7.84-1.566a1 1 0 0 0-.754.136.98.98 0 0 0-.43.63l-2.37 11.105a22.8 22.8 0 0 0-12.477 3.937 4.672 4.672 0 1 0-5.152 7.648q-.06.704 0 1.407c0 7.168 8.351 12.992 18.656 12.992 10.3 0 18.656-5.824 18.656-12.992a9.4 9.4 0 0 0 0-1.406A4.68 4.68 0 0 0 53.344 32m-32 3.2a3.198 3.198 0 1 1 6.398 0 3.195 3.195 0 0 1-3.199 3.198c-1.766 0-3.2-1.43-3.2-3.199M39.938 44a12.3 12.3 0 0 1-7.907 2.465A12.3 12.3 0 0 1 24.13 44a.87.87 0 0 1 .055-1.16.87.87 0 0 1 1.16-.055A10.48 10.48 0 0 0 32 44.801a10.5 10.5 0 0 0 6.688-1.953.9.9 0 0 1 1.265.015.9.9 0 0 1-.016 1.266Zm-.579-5.473a3.2 3.2 0 0 1-3.199-3.199 3.198 3.198 0 1 1 6.398 0 3.2 3.2 0 0 1-3.23 3.328Zm0 0",
});
H("rss", {
  color: "#EF8733",
  path: "M0 0v64h64V0zm24 44c-2.2 0-4-1.8-4-4s1.8-4 4-4 4 1.8 4 4-1.8 4-4 4m11-1c-1.1 0-2-.9-2-2 0-5.5-4.5-10-10-10-1.1 0-2-.9-2-2s.9-2 2-2c7.7 0 14 6.3 14 14 0 1.1-.9 2-2 2m9 0c-1.1 0-2-.9-2-2 0-10.5-8.5-19-19-19-1.1 0-2-.9-2-2s.9-2 2-2c12.7 0 23 10.3 23 23 0 1.1-.9 2-2 2",
});
H("slack", {
  color: "#4A164A",
  path: "M0 0v64h64V0Zm12.636 37.56c0 5.066 8 5.066 8 0v-3.8h-4c-2.209 0-4 1.7-4 3.8m25.28-6.346c2.21 0 4-1.702 4-3.8V17.287c0-5.066-8-5.066-8 0v10.127c0 2.113 1.815 3.82 4.04 3.8zm14.64-3.8c0-5.067-8-5.067-8 0v3.8h4c2.24.042 4.08-1.672 4.08-3.8zm-25.24 6.345c-2.209 0-4 1.702-4 3.8v10.127c0 5.067 8 5.067 8 0V37.559c0-2.098-1.79-3.8-4-3.8m10.64 10.127h-4v3.8c0 3.386 4.309 5.08 6.829 2.687s.735-6.487-2.829-6.487m10.68-10.127h-10.68c-5.324.009-5.324 7.592 0 7.6h10.68c5.325-.008 5.325-7.591 0-7.6m-21.32-10.145h-10.68c-5.342-.008-5.342 7.608 0 7.6h10.68c5.325-.009 5.325-7.592 0-7.6m0-10.127c-5.324.008-5.324 7.592 0 7.6h4v-3.8c0-2.126-1.804-3.8-4-3.8",
});
H("sharethis", {
  color: "#00BF00",
  path: "M0 0h64v64H0zm28.388 32c0 .084-.02.163-.025.247l8.802 4.4a4.3 4.3 0 0 1 2.782-1.037 4.335 4.335 0 0 1 4.335 4.335 4.335 4.335 0 1 1-8.67 0c0-.086.02-.163.025-.247l-8.802-4.4a4.3 4.3 0 0 1-2.782 1.034 4.335 4.335 0 0 1 0-8.67c1.065 0 2.027.402 2.782 1.037l8.802-4.4c-.005-.083-.024-.162-.024-.249a4.333 4.333 0 0 1 4.334-4.332 4.335 4.335 0 0 1 0 8.67 4.28 4.28 0 0 1-2.782-1.04l-8.802 4.403c.005.084.024.163.024.25",
});
H("smugmug", {
  color: "#8cca1e",
  path: "M0 0v64h64V0zm36.1 19.8c.2-1.3 1.3-2.6 3.2-2.8 2.4-.2 3.8 1.3 3.8 2.8 0 1.3-1.2 2.6-3.8 2.8-2.4.1-3.4-1.3-3.2-2.8m-13.6.4c.2-1.4 1.4-2.8 3.3-2.8 2.3 0 3.5 1.1 3.6 2.4.2 1.5-1.1 3.1-3.9 3.1-2.4.1-3.2-1.3-3-2.7M28.8 47c-10.9 0-12-17.5-6.9-17.5 12.1-.3 12.5-.3 19-1C51.7 27.4 39.2 47 28.8 47m11.5-15.4c-3.9 0-6.8.5-17.8.9-1.6.1-2.9 11.4 6.6 11.4 7.5 0 15.2-12.3 11.2-12.3",
});
H("snapchat", {
  color: "#FFC91B",
  path: "M0 0v64h64V0zm47.927 39.545c-.326.76-1.702 1.318-4.21 1.707-.083.113-.17.511-.223.754a11 11 0 0 1-.183.743c-.104.357-.367.554-.74.554h-.037a4 4 0 0 1-.723-.089 8.5 8.5 0 0 0-1.706-.181c-.397 0-.809.034-1.222.103-.809.135-1.496.62-2.293 1.184-1.139.805-2.43 1.718-4.392 1.718-.088 0-.171-.003-.234-.006a2 2 0 0 1-.162.006c-1.962 0-3.253-.912-4.393-1.718-.796-.562-1.483-1.048-2.292-1.183a7.5 7.5 0 0 0-1.223-.103c-.716 0-1.288.112-1.706.193-.278.055-.519.102-.723.102-.505 0-.701-.308-.776-.565-.077-.262-.131-.51-.183-.751-.053-.244-.14-.644-.224-.758-2.507-.389-3.884-.948-4.21-1.711a.9.9 0 0 1-.071-.298.664.664 0 0 1 .555-.692c4.349-.716 6.308-5.181 6.389-5.371l.015-.032c.232-.471.284-.866.154-1.172-.251-.592-1.177-.885-1.789-1.08-.17-.054-.331-.105-.464-.157-1.482-.585-1.688-1.258-1.601-1.719.122-.64.903-1.07 1.555-1.07q.284 0 .507.104c.557.261 1.053.394 1.472.394.314 0 .513-.075.622-.136l-.048-.779c-.136-2.173-.307-4.877.403-6.469 2.111-4.732 6.585-5.1 7.905-5.1l.554-.005.078-.001h.001c1.324 0 5.807.368 7.919 5.103.711 1.593.54 4.299.403 6.474l-.006.092-.042.685c.099.055.272.121.537.134.4-.018.863-.149 1.379-.391.219-.103.454-.124.613-.124.232 0 .468.045.667.128l.002.001c.592.212.965.638.974 1.117.011.609-.533 1.135-1.617 1.564-.132.052-.293.103-.465.158-.612.194-1.538.488-1.788 1.079-.13.306-.079.701.154 1.172l.015.032c.081.189 2.038 4.654 6.389 5.371a.664.664 0 0 1 .555.691.9.9 0 0 1-.071.298",
});
H("soundcloud", {
  color: "#FF5700",
  path: "M0 0v64h64V0zm18.5 36.3c0 .7-.6 1.2-1.2 1.2-.7 0-1.2-.6-1.2-1.2v-4.9c0-.6.6-1.1 1.2-1.1.7 0 1.2.5 1.2 1.1zm4.9 1.2c0 .7-.6 1.2-1.2 1.2s-1.2-.5-1.2-1.2V29c0-.6.6-1.1 1.2-1.1s1.2.5 1.2 1.1zm5 0c0 .7-.6 1.2-1.2 1.2-.7 0-1.2-.6-1.2-1.2V26.2c0-.6.6-1.1 1.2-1.1.7 0 1.2.5 1.2 1.1zm15.2 1.2H31.4c-.3 0-.5-.2-.5-.5V24.3c0-.3.1-.4.4-.5.9-.3 1.8-.5 2.8-.5 4 0 7.4 3.1 7.7 7.1.5-.2 1.1-.3 1.7-.3 2.4 0 4.4 2 4.4 4.4.1 2.3-1.9 4.2-4.3 4.2",
});
H("spotify", {
  color: "#2EBD59",
  path: "M39 37.7c-4.2-2.6-9.4-3.2-15.5-1.8-.5.1-.9.7-.8 1.2s.7.9 1.2.7q8.4-1.95 14.1 1.5c.5.3 1.1.1 1.4-.3.2-.4.1-1-.4-1.3m1.9-4.7c-4.9-3-12.2-3.9-18-2.1-.7.2-1 .9-.8 1.6s.9 1 1.6.8c5.1-1.5 11.6-.8 15.9 1.9.6.4 1.4.2 1.7-.4.4-.7.2-1.4-.4-1.8M0 0v64h64V0zm32 48c-8.8 0-16-7.2-16-16s7.2-16 16-16 16 7.2 16 16-7.2 16-16 16m11-20.4c-5.9-3.5-15.3-3.9-21-2.1-.8.2-1.2 1.1-1 1.9s1.1 1.2 1.9 1c4.9-1.5 13.4-1.2 18.6 1.9.7.4 1.6.2 2.1-.5.3-.8.1-1.8-.6-2.2",
});
H("squarespace", {
  color: "#1C1C1C",
  path: "M0 0v64h64V0zm39.6 21.1c.6.6.6 1.6 0 2.2s-1.6.6-2.2 0c-1.2-1.2-3.2-1.2-4.4 0l-9.8 9.8c-.6.6-1.6.6-2.2 0s-.6-1.6 0-2.2l9.8-9.8c2.5-2.4 6.4-2.4 8.8 0M17.8 36.4c-2.4-2.4-2.4-6.3 0-8.7l7.5-7.5c1.2-1.2 3.2-1.2 4.4 0L20 29.8c-1.2 1.2-1.2 3.2 0 4.4s3.2 1.2 4.4 0l9.8-9.8c.6-.6 1.6-.6 2.2 0s.6 1.6 0 2.2l-9.8 9.8c-2.5 2.4-6.4 2.4-8.8 0m6.6 6.5c-.6-.6-.6-1.6 0-2.2s1.6-.6 2.2 0c1.2 1.2 3.2 1.2 4.4 0l9.8-9.8c.6-.6 1.6-.6 2.2 0s.6 1.6 0 2.2l-9.8 9.8c-2.5 2.4-6.4 2.4-8.8 0m21.8-6.5-7.5 7.5c-1.2 1.2-3.2 1.2-4.4 0l9.6-9.6c1.2-1.2 1.2-3.2 0-4.4s-3.2-1.2-4.4 0l-9.8 9.8c-.6.6-1.6.6-2.2 0s-.6-1.6 0-2.2l9.8-9.8c2.4-2.4 6.3-2.4 8.7 0 2.6 2.3 2.6 6.3.2 8.7",
});
H("stackoverflow", {
  color: "#ed803d",
  path: "M64 0v64H0V0zM46.145 37.265H42.8v10.038H19.376V37.265H16.03V50.65h30.115zm-6.688 2.46L23.023 36.27l.69-3.287 16.435 3.456zm.964-4.234-15.224-7.09 1.418-3.045 15.224 7.09zm1.895-3.811L29.41 20.932l2.15-2.58 12.906 10.747zm-7.27-16.688 2.695-2.004 10.022 13.476-2.695 2.004zm4.407 28.965H22.722v-3.346h16.73z",
});
H("t.me", {
  color: "#49a9e9",
  path: "M0 0v64h64V0zm11.887 33.477c3.73-2.055 7.894-3.77 11.785-5.497 6.695-2.824 13.414-5.597 20.203-8.18 1.324-.44 3.695-.87 3.93 1.087-.13 2.773-.653 5.527-1.012 8.281-.914 6.055-1.969 12.094-2.996 18.133-.356 2.008-2.875 3.05-4.488 1.761-3.871-2.613-7.778-5.207-11.598-7.882-1.254-1.274-.094-3.102 1.027-4.012 3.188-3.145 6.575-5.816 9.598-9.121.816-1.973-1.594-.313-2.39.2-4.368 3.007-8.63 6.202-13.235 8.847-2.352 1.297-5.094.187-7.445-.535-2.11-.871-5.2-1.75-3.38-3.082m0 0",
});
H("substack", {
  color: "#ff6719",
  path: "M0 0h64v64H0Zm20.098 18.477v3.195h23.805v-3.195zm0 6.075v3.24h23.805v-3.24zm0 6.075v14.895c.972-.28 1.95-1.042 2.835-1.536l5.94-3.317c.735-.411 1.472-.818 2.205-1.234.239-.136.644-.475.925-.47.278.005.681.346.919.482q1.03.588 2.07 1.157c2.094 1.149 4.162 2.343 6.256 3.492.809.445 1.754 1.221 2.655 1.426V30.627z",
});
H("telegram", {
  color: "#49a9e9",
  path: "M0 0v64h64V0zm11.887 33.477c3.73-2.055 7.894-3.77 11.785-5.497 6.695-2.824 13.414-5.597 20.203-8.18 1.324-.44 3.695-.87 3.93 1.087-.13 2.773-.653 5.527-1.012 8.281-.914 6.055-1.969 12.094-2.996 18.133-.356 2.008-2.875 3.05-4.488 1.761-3.871-2.613-7.778-5.207-11.598-7.882-1.254-1.274-.094-3.102 1.027-4.012 3.188-3.145 6.575-5.816 9.598-9.121.816-1.973-1.594-.313-2.39.2-4.368 3.007-8.63 6.202-13.235 8.847-2.352 1.297-5.094.187-7.445-.535-2.11-.871-5.2-1.75-3.38-3.082m0 0",
});
H("threads", {
  color: "#000000",
  path: "M0 0v64h64V0zm32.28 15.75h.02c3.718.026 6.827.982 9.241 2.84 2.272 1.75 3.872 4.238 4.753 7.404l-2.763.771c-1.495-5.362-5.278-8.102-11.245-8.145-3.94.03-6.918 1.267-8.855 3.678-1.81 2.259-2.747 5.523-2.783 9.702.036 4.18.971 7.443 2.785 9.702 1.937 2.415 4.918 3.652 8.857 3.678 3.552-.026 5.902-.855 7.855-2.77 2.23-2.184 2.19-4.864 1.476-6.496-.42-.962-1.184-1.76-2.214-2.368-.26 1.83-.843 3.311-1.74 4.43-1.199 1.49-2.898 2.306-5.05 2.423-1.628.088-3.198-.295-4.414-1.085-1.44-.933-2.28-2.355-2.372-4.013-.088-1.612.553-3.094 1.801-4.173 1.193-1.03 2.87-1.636 4.852-1.75 1.46-.081 2.827-.016 4.088.192-.169-1.004-.506-1.803-1.013-2.378-.696-.793-1.77-1.196-3.194-1.206h-.04c-1.144 0-2.697.315-3.685 1.787l-2.379-1.595c1.326-1.97 3.477-3.056 6.064-3.056h.058c4.326.026 6.904 2.676 7.16 7.297q.22.093.435.19c2.018.95 3.494 2.387 4.271 4.159 1.079 2.466 1.18 6.486-2.097 9.694-2.505 2.45-5.543 3.559-9.852 3.588h-.02c-4.85-.033-8.577-1.63-11.083-4.75-2.226-2.78-3.377-6.644-3.416-11.486v-.024c.04-4.846 1.19-8.706 3.42-11.485 2.502-3.123 6.233-4.722 11.079-4.755m1.368 16.669q-.49 0-1.001.03c-2.487.14-4.038 1.28-3.95 2.901.091 1.7 1.967 2.49 3.771 2.393 1.658-.088 3.816-.735 4.18-5.025-.917-.198-1.92-.3-3-.3",
});
H("tiktok", {
  color: "#000000",
  path: "M0 0v64h64V0zm32.781 16h5.494c-.008 0-.064.526.075 1.34h-.008c.166.98.617 2.381 1.824 3.762a8.857 8.858 0 0 0 1.617 1.375 7 7 0 0 0 .631.367c1.405.7 2.777.913 3.453.84v5.457s-1.93-.081-3.361-.461c-1.996-.534-3.276-1.354-3.276-1.354s-.888-.587-.955-.627v11.274c0 .626-.164 2.194-.662 3.502a10.6 10.6 0 0 1-1.843 3.062s-1.227 1.52-3.381 2.541c-1.943.92-3.652.9-4.162.92 0 0-2.951.119-5.612-1.69l-.013-.013v.014a11.2 11.2 0 0 1-2.381-2.246c-.842-1.074-1.36-2.348-1.492-2.721v-.014c-.212-.634-.657-2.168-.59-3.648.106-2.609.983-4.216 1.215-4.616a10.8 10.8 0 0 1 2.351-2.902 10.2 10.2 0 0 1 7.867-2.3l-.006 5.595a4.6 4.6 0 0 0-1.427-.227c-2.56 0-4.637 2.09-4.637 4.668s2.076 4.666 4.637 4.666a4.6 4.6 0 0 0 2.273-.6 4.67 4.67 0 0 0 2.348-3.704v-.012a.2.2 0 0 0 .004-.047q.005-.054.006-.103c.012-.279.011-.563.011-.848z",
});
H("tumblr", {
  color: "#2c4762",
  path: "M0 0v64h64V0zm35.4 47c-6.5.1-9-4.7-9-8v-9.8h-3v-3.9c4.6-1.6 5.6-5.7 5.9-8.1 0-.2.1-.2.2-.2h4.4v7.6h6v4.5h-6v9.3c0 1.3.5 3 2.9 3 .8 0 1.9-.3 2.4-.5l1.4 4.3c-.5.8-3 1.8-5.2 1.8",
});
H("twitch", {
  color: "#6441A5",
  path: "M0 0v64h64V0zm47 35.8-7.6 7.6h-5.7l-3.8 3.8H26v-3.8h-7V23.1l1.9-5.1H47zm-17.8 7L33 39h7l4.5-4.5v-14h-21V39h5.7zm8.3-17.2H40v7.6h-2.5zm-7 0H33v7.6h-2.5z",
});
H("twitter", {
  color: "#00aced",
  path: "M0 0v64h64V0zm44.7 25.5v.8C44.7 35 38.1 45 26.1 45c-3.7 0-7.2-1.1-10.1-2.9.5.1 1 .1 1.6.1 3.1 0 5.9-1 8.2-2.8-2.9-.1-5.3-2-6.1-4.6.4.1.8.1 1.2.1.6 0 1.2-.1 1.7-.2-3-.6-5.3-3.3-5.3-6.4v-.1c.9.5 1.9.8 3 .8-1.8-1.2-2.9-3.2-2.9-5.5q0-1.8.9-3.3c3.2 4 8.1 6.6 13.5 6.9-.1-.5-.2-1-.2-1.5 0-3.6 2.9-6.6 6.6-6.6 1.9 0 3.6.8 4.8 2.1 1.5-.3 2.9-.8 4.2-1.6-.5 1.5-1.5 2.8-2.9 3.6 1.3-.2 2.6-.5 3.8-1-1 1.3-2.1 2.4-3.4 3.4",
});
H("upwork", {
  color: "#3da800",
  path: "M0 0h64v64H0Zm24.938 17.111h5.6c1.1 3.8 3.099 8.2 5.599 12.1 1.6-5.5 5.6-9 10.9-9 6.1 0 11.1 5.002 11.1 11.102 0 6.4-5 11.398-11.1 11.398-3 0-5.5-.8-7.7-2.2l-2.4 11.901h-5.7l3.5-16.3c-1.5-2.1-2.9-4.5-4-6.7v2.5c0 6.1-4.9 11-10.9 11s-10.9-4.9-10.9-11V17.211h5.4v14.602c0 2.9 2.4 5.298 5.3 5.298s5.3-2.398 5.3-5.298zm22.199 8.801c-4.1 0-5.4 4-5.8 6.4v.1l-.6 2.2c1.8 1.5 4.1 2.5 6.3 2.5 2.9 0 5.6-2.5 5.7-5.6 0-3.1-2.5-5.6-5.6-5.6",
});
H("vevo", {
  color: "#ED1A3B",
  path: "M0 0v64h64V0zm34.2 41.9c-1.4 2.1-2.9 3.1-5 3.1 0 0-3 .2-4.1-3.4L20 21h8.1l3 12.3c1.4-2.1 5.1-7.7 5.1-7.7 1.4-1.9 2.2-4.6 6.8-4.6h5z",
});
H("vimeo", {
  color: "#1ab7ea",
  path: "M0 0v64h64V0zm40.9 37c-4.1 5.3-7.5 8-10.4 8-1.7 0-3.2-1.6-4.4-4.8-.8-3-1.6-5.9-2.4-8.9-.9-3.2-1.9-4.8-2.9-4.8-.2 0-1 .5-2.4 1.4L17 26c1.5-1.3 2.9-2.6 4.4-3.9 2-1.7 3.5-2.6 4.4-2.7 2.3-.2 3.8 1.4 4.3 4.8q.9 5.55 1.2 6.9c.7 3.1 1.4 4.6 2.2 4.6.6 0 1.6-1 2.8-3 1.3-2 1.9-3.5 2-4.5.2-1.7-.5-2.6-2-2.6-.7 0-1.5.2-2.2.5 1.5-4.8 4.3-7.2 8.4-7 3.1.1 4.5 2.1 4.4 6 0 2.8-2.1 6.8-6 11.9",
});
H("vine", {
  color: "#00BF8F",
  path: "M0 0v64h64V0zm38.4 21.5c-1.2 0-2.1 1.2-2.1 3.4 0 4.6 2.9 7.2 6.7 7.2.7 0 1.4-.1 2.2-.3v3.6c-1.3.3-2.5.4-3.6.4-2.5 5.3-7 9.8-8.6 10.7-1 .5-1.9.6-2.9-.1-1.9-1.1-8.9-6.9-11.2-25H24c1.3 10.9 4.4 16.5 7.9 20.7 1.9-1.9 3.7-4.4 5.2-7.3-3.4-1.7-5.5-5.5-5.5-10s2.6-7.9 7-7.9c4.3 0 6.6 2.7 6.6 7.3 0 1.7-.4 3.7-1 5.2-3.2.6-4.4-1.4-4.4-1.4.2-.8.6-2.1.6-3.3-.1-2.1-.9-3.2-2-3.2",
});
H("vk", {
  color: "#45668e",
  path: "M0 0v64h64V0zm44.94 44.84h-.2c-2.17-.36-3.66-1.92-4.92-3.37-.72-.81-1.82-2.66-3.12-2.47-1.85.3-.93 3.52-1.71 4.9-.62 1.11-3.29.91-5.12.71-5.79-.62-8.75-3.77-11.35-7.14A64 64 0 0 1 11.6 26a10.6 10.6 0 0 1-1.51-4.49c.91-.81 2.47-.51 4.02-.51 1.31 0 3.36-.29 4.32.2.57.26 1.14 1.8 1.57 2.8a37 37 0 0 0 3.31 5.82c.56.81 1.41 2.35 2.41 2.14s1.06-2.63 1.1-4.18c0-1.77 0-4-.5-4.9S25 22 24.15 21.47c.73-1.49 2.72-1.63 5.12-1.63 2 0 4.84-.23 5.62 1.12s.25 3.85.2 5.71c-.06 2.09-.41 4.25 1 5.21 1.09-.12 1.68-1.2 2.31-2A28 28 0 0 0 41.72 24c.44-1 .91-2.65 1.71-3 1.21-.47 3.15-.1 4.92-.1 1.46 0 4.05-.41 4.52.61.39.85-.75 3-1.1 3.57a62 62 0 0 1-4.12 5.61c-.58.78-1.78 2-1.71 3.27.05.94 1 1.67 1.71 2.35a33 33 0 0 1 3.92 4.18c.47.62 1.5 2 1.4 2.76-.31 2.56-6.09.99-8.03 1.59",
});
H("vsco", {
  color: "#83878A",
  path: "M0 0v64h64V0zm18.5 34.5c-1.4 0-2.5-1.1-2.5-2.5s1.1-2.5 2.5-2.5S21 30.6 21 32c-.1 1.4-1.2 2.5-2.5 2.5m6.6 6.6c-1.4 0-2.5-1.1-2.5-2.5s1.1-2.5 2.5-2.5 2.5 1.1 2.5 2.5-1.1 2.5-2.5 2.5m.1-13.4c-1.4 0-2.5-1.1-2.5-2.5s1.1-2.5 2.5-2.5 2.5 1.1 2.5 2.5-1.1 2.5-2.5 2.5M32 48c-1.4 0-2.5-1.1-2.5-2.5S30.6 43 32 43s2.5 1.1 2.5 2.5S33.4 48 32 48m-2.5-16.1c0-1.4 1.1-2.5 2.5-2.5s2.5 1.1 2.5 2.5-1.1 2.5-2.5 2.5-2.5-1.1-2.5-2.5m2.5-11c-1.4 0-2.5-1.1-2.5-2.5s1.1-2.5 2.5-2.5 2.5 1.1 2.5 2.5-1.1 2.5-2.5 2.5m6.7 1.8c1.4 0 2.5 1.1 2.5 2.5s-1.1 2.5-2.5 2.5-2.5-1.1-2.5-2.5 1.1-2.5 2.5-2.5m.1 18.5c-1.4 0-2.5-1.1-2.5-2.5s1.1-2.5 2.5-2.5 2.5 1.1 2.5 2.5c-.1 1.4-1.2 2.5-2.5 2.5m6.7-6.7c-1.4 0-2.5-1.1-2.5-2.5s1.1-2.5 2.5-2.5S48 30.6 48 32s-1.1 2.5-2.5 2.5",
});
H("wa.me", {
  color: "#25D366",
  path: "M0 0v64h64V0zm48 31.59c0 8.605-7.031 15.586-15.71 15.586-2.755 0-5.34-.703-7.595-1.942L16 48l2.836-8.363a15.43 15.43 0 0 1-2.254-8.047c0-8.61 7.031-15.59 15.707-15.59C40.97 16 48 22.98 48 31.59M32.29 18.484c-7.282 0-13.208 5.88-13.208 13.106 0 2.867.938 5.52 2.516 7.68l-1.649 4.867 5.074-1.61a13.2 13.2 0 0 0 7.27 2.164c7.281 0 13.207-5.875 13.207-13.101s-5.926-13.106-13.21-13.106m7.933 16.696c-.098-.16-.352-.258-.739-.45-.382-.187-2.277-1.113-2.629-1.242-.355-.125-.613-.191-.867.192-.258.383-.996 1.242-1.218 1.5-.227.254-.45.285-.836.093-.387-.191-1.625-.593-3.098-1.894-1.145-1.012-1.918-2.262-2.14-2.645-.223-.382-.024-.59.167-.78.176-.173.387-.446.578-.669.196-.223.258-.383.387-.637.129-.257.063-.48-.035-.671-.094-.192-.867-2.07-1.188-2.836s-.64-.637-.863-.637c-.226 0-.484-.031-.738-.031a1.4 1.4 0 0 0-1.027.476c-.356.383-1.348 1.309-1.348 3.188s1.379 3.695 1.57 3.949c.196.258 2.664 4.238 6.578 5.77 3.914 1.53 3.914 1.019 4.621.956.707-.066 2.278-.925 2.602-1.816.32-.894.32-1.66.223-1.816m0 0",
});
H("wechat", {
  color: "#00c80f",
  path: "M65.6 65.6H-1.6V-1.6h67.2zM49.738 46.043c2.846-2.061 4.662-5.107 4.662-8.498 0-6.207-6.043-11.244-13.492-11.244-7.453 0-13.494 5.037-13.494 11.244 0 6.213 6.041 11.246 13.494 11.246 1.537 0 3.025-.221 4.402-.615l.395-.059c.262 0 .498.078.717.207l2.955 1.707.26.082a.45.45 0 0 0 .451-.449l-.074-.328-.605-2.271-.047-.287a.9.9 0 0 1 .376-.735M25.793 13.887C16.85 13.887 9.6 19.93 9.6 27.383c0 4.066 2.182 7.723 5.596 10.197.275.195.453.518.453.879l-.055.344-.732 2.725-.086.393c0 .301.24.541.539.541l.311-.1 3.545-2.049c.27-.152.551-.248.861-.248l.475.068a19 19 0 0 0 5.287.742l.891-.021a10.3 10.3 0 0 1-.543-3.309c0-6.793 6.611-12.305 14.768-12.305l.879.021c-1.225-6.443-7.918-11.374-15.996-11.374m10.615 21.859a1.798 1.798 0 1 1-.001-3.6 1.798 1.798 0 0 1 .001 3.6m8.996 0a1.798 1.798 0 1 1-.001-3.6 1.798 1.798 0 0 1 .001 3.6M20.395 25.221a2.16 2.16 0 1 1 .002-4.318 2.16 2.16 0 0 1-.002 4.318m10.796 0c-1.193 0-2.158-.965-2.158-2.158s.965-2.158 2.158-2.158 2.158.965 2.158 2.158-.964 2.158-2.158 2.158",
});
H("whatsapp", {
  color: "#25D366",
  path: "M0 0v64h64V0zm48 31.59c0 8.605-7.031 15.586-15.71 15.586-2.755 0-5.34-.703-7.595-1.942L16 48l2.836-8.363a15.43 15.43 0 0 1-2.254-8.047c0-8.61 7.031-15.59 15.707-15.59C40.97 16 48 22.98 48 31.59M32.29 18.484c-7.282 0-13.208 5.88-13.208 13.106 0 2.867.938 5.52 2.516 7.68l-1.649 4.867 5.074-1.61a13.2 13.2 0 0 0 7.27 2.164c7.281 0 13.207-5.875 13.207-13.101s-5.926-13.106-13.21-13.106m7.933 16.696c-.098-.16-.352-.258-.739-.45-.382-.187-2.277-1.113-2.629-1.242-.355-.125-.613-.191-.867.192-.258.383-.996 1.242-1.218 1.5-.227.254-.45.285-.836.093-.387-.191-1.625-.593-3.098-1.894-1.145-1.012-1.918-2.262-2.14-2.645-.223-.382-.024-.59.167-.78.176-.173.387-.446.578-.669.196-.223.258-.383.387-.637.129-.257.063-.48-.035-.671-.094-.192-.867-2.07-1.188-2.836s-.64-.637-.863-.637c-.226 0-.484-.031-.738-.031a1.4 1.4 0 0 0-1.027.476c-.356.383-1.348 1.309-1.348 3.188s1.379 3.695 1.57 3.949c.196.258 2.664 4.238 6.578 5.77 3.914 1.53 3.914 1.019 4.621.956.707-.066 2.278-.925 2.602-1.816.32-.894.32-1.66.223-1.816m0 0",
});
H("xiaohongshu", {
  color: "#ff2741",
  path: "M8.494-.006h47.784c4.552 0 8.596 3.953 8.715 8.5V56.28a8.91 8.91 90 0 1-8.717 8.702H8.509A8.92 8.92 90 0 1 .004 56.26V8.514C.114 4.038 4.018.12 8.494-.006m4.247 23.213c-.033 5.045-.016 10.092-.041 15.138a.533.533 90 0 1-.54.66c-.607.036-1.217.015-1.826.02a61 61 0 0 0 1.307 2.978c1.148-.038 2.458.201 3.438-.55.88-.656 1.162-1.82 1.145-2.87 0-5.125 0-10.253-.023-15.378a263 263 0 0 0-3.46.002m14.236-.228q-1.29 2.963-2.63 5.9c-.254.586-.56 1.363-.028 1.893.683.62 1.686.381 2.524.437-.581 1.467-1.346 2.861-1.836 4.364-.271.741.407 1.495 1.148 1.503 1.343.091 2.69 0 4.036.035.44-.982.881-1.962 1.313-2.95-.785 0-1.577.056-2.348-.099.835-2.096 1.825-4.125 2.71-6.196-1.083-.127-2.31.226-3.3-.196.483-1.625 1.361-3.115 1.98-4.696-1.192-.005-2.38-.013-3.568.005zm18.469.013v1.322h-2.33v3.536c.779 0 1.556 0 2.332.016q.03 1.523 0 3.066c-1.167.023-2.338 0-3.506.018a149 149 0 0 0 0 3.529c1.17.013 2.344 0 3.514 0v7.512h3.516v-7.507c1.711 0 3.42-.025 5.13 0 .602-.05 1.29.37 1.27 1.033a28 28 90 0 1 0 2.813.574.574 90 0 1-.538.607c-.978.07-1.958 0-2.938.033.432 1.015.85 2.03 1.34 3.033 1.613-.083 3.583.323 4.812-1.015 1.167-1.082.817-2.793.865-4.204-.073-1.485.29-3.163-.632-4.463-.784-1.102-2.198-1.401-3.473-1.424-.076-1.777.348-3.856-.96-5.3-1.218-1.367-3.18-1.372-4.866-1.306v-1.32c-1.193.013-2.366.015-3.536.02zM32.9 24.317v3.534h2.206v10.596c-1.053.018-2.11 0-3.163.013a315 315 0 0 0-1.61 3.528c3.93.016 7.87 0 11.79 0V38.46c-1.13 0-2.262 0-3.392-.013V27.843h2.214v-3.536c-2.676.005-5.36 0-8.045.01m23.19.325c-.985.746-.662 2.112-.705 3.175.657 0 1.317.036 1.975-.022 1.056-.097 1.85-1.328 1.426-2.323-.332-1.092-1.807-1.567-2.696-.83M6.86 27.848c-.178 2.315-.358 4.628-.526 6.943a5.6 5.6 90 0 1-.335 1.539 156 156 0 0 0 1.823 4.061c1.421-1.901 1.95-4.298 2.097-6.625.124-1.98.345-3.958.416-5.94-1.165.04-2.323.012-3.476.022m11.71 0 .508 6.44c.185 2.153.741 4.347 2.056 6.093a172 172 0 0 0 1.82-4.062 5.5 5.5 90 0 1-.355-1.546c-.167-2.307-.35-4.615-.528-6.923q-1.757-.01-3.508-.002zm4.357 13.884c1.797.53 3.7.167 5.546.266a295 295 0 0 0 1.612-3.536c-1.845-.071-3.724.193-5.534-.272q-.83 1.765-1.632 3.542zM48.94 27.86c.762.109 1.777-.31 2.359.304.096.927.025 1.859.035 2.793h-2.37q-.024-1.549-.024-3.097",
});
H("x", {
  color: "#000000",
  path: "M0 0v64h64V0zm16 17.537h10.125l6.992 9.242 8.084-9.242h4.908L35.39 29.79 48 46.463h-9.875l-7.734-10.111-8.85 10.11h-4.908l11.465-13.105zm5.73 2.783 17.75 23.205h2.72L24.647 20.32z",
});
H("xing", {
  color: "#0698A0",
  path: "M1.008 0C.45 0 0 .45 0 1.01v62.11c0 .56.45 1.01 1.008 1.01h62.02c.56 0 1.009-.45 1.009-1.01V1.01c0-.56-.45-1.01-1.009-1.01ZM41.72 16.032h5.482c.327 0 .585.106.723.296.143.197.139.459-.012.714L35.898 35.145a.025.025 0 0 0 0 .032l7.65 11.91c.152.257.156.517.012.715-.138.19-.394.295-.721.295h-5.42c-.83 0-1.247-.47-1.516-.88l-7.71-12.056c.386-.58 12.074-18.248 12.074-18.248.291-.446.642-.88 1.452-.88m-22.794 6.334h5.425c.832 0 1.24.456 1.51.867l3.731 5.544-5.857 8.828c-.277.427-.668.893-1.48.893h-5.426c-.326 0-.571-.125-.71-.315-.142-.198-.15-.453 0-.709l5.766-8.672c.006-.01.006-.015 0-.025l-3.668-5.413c-.152-.258-.175-.513-.032-.71.138-.192.414-.288.74-.288",
});
H("yelp", {
  color: "#B90C04",
  path: "M0 0v64h64V0zm22.4 37.9q-.6 0-.9-.6c-.1-.3-.2-.7-.3-1.3-.2-1.7 0-4.2.5-5 .2-.4.6-.6 1-.6.3 0 .5.1 5.5 2.1l1.5.6c.5.2.9.7.8 1.4 0 .6-.4 1.1-.9 1.2l-2.1.7c-4.7 1.5-4.8 1.5-5.1 1.5M33 41c0 4.9 0 5-.1 5.3-.1.4-.4.6-.9.7-1.2.2-5.1-1.2-6-2.2q-.3-.3-.3-.6c0-.2 0-.3.1-.4.1-.2.2-.4 3.7-4.5l1-1.2c.3-.4 1-.6 1.5-.4.6.2.9.7.9 1.2.1-.1.1 2.1.1 2.1m-.8-10.2c-.3.1-1 .3-2-1.2 0 0-6.4-10.1-6.5-10.4s0-.7.3-1.1c1-1 6.1-2.4 7.5-2.1.4.1.7.4.9.8.1.4.7 9.8.8 11.9 0 1.8-.8 2-1 2.1m3.2.5 1.3-1.8c2.8-3.9 3-4.1 3.2-4.2.3-.2.7-.2 1.1 0 1.1.5 3.4 3.9 3.5 5.2 0 .4-.1.8-.5 1-.2.1-.4.2-5.7 1.5-.8.2-1.3.3-1.6.4-.5.1-1.1-.1-1.4-.6-.2-.5-.2-1.1.1-1.5m9.3 8.3c-.2 1.3-2.7 4.5-3.9 5-.4.2-.8.1-1.1-.1-.2-.2-.4-.5-3.2-5l-.8-1.3c-.3-.5-.3-1.1.1-1.6s.9-.6 1.4-.5l2.1.7c4.6 1.5 4.8 1.6 5 1.7.4.3.5.7.4 1.1",
});
H("yandex", {
  color: "#fc3f1d",
  path: "M0 0v64h64V0Zm18.656 16h5.91l7.248 15.793c2.124 4.604 3.05 6.998 3.05 12.293V48H29.46v-3.223c0-4.374-.507-6.539-2.262-10.314zm21.008 0h5.68L38.51 31.47h-5.586z",
});
H("youtube", {
  color: "#ff3333",
  path: "M0 0v64h64V0zm47 33.1c0 2.4-.3 4.9-.3 4.9s-.3 2.1-1.2 3c-1.1 1.2-2.4 1.2-3 1.3-4.2.2-10.5.3-10.5.3s-7.8-.1-10.2-.3c-.7-.1-2.2-.1-3.3-1.3-.9-.9-1.2-3-1.2-3s-.3-2.4-.3-4.9v-2.3c0-2.4.3-4.9.3-4.9s.3-2.1 1.2-3c1.1-1.2 2.4-1.2 3-1.3 4.2-.3 10.5-.3 10.5-.3s6.3 0 10.5.3c.6.1 1.9.1 3 1.3.9.9 1.2 3 1.2 3s.3 2.4.3 4.9zm-18.1 2.8 8.1-4.2-8.1-4.2z",
});
const em = () =>
  u.jsxs("footer", {
    className:
      "relative w-full bg-linear-to-br from-[#050B1F] via-black to-[#020617] text-white/70",
    children: [
      u.jsx("div", {
        className:
          "absolute top-0 left-0 w-full h-px bg-linear-to-r from-transparent via-blue-600 to-transparent",
      }),
      u.jsxs("div", {
        className:
          "max-w-7xl mx-auto px-6 py-16 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-12",
        children: [
          u.jsxs("div", {
            className: "flex flex-col gap-4 text-sm",
            children: [
              u.jsx("img", {
                src: "images/Techyvibez_Academy_Logo.webp",
                className: "h-18 w-fit",
              }),
              u.jsx("p", {
                className: "leading-relaxed",
                children:
                  "Empowering students by providing expert-led technology training and career placement services since 2026",
              }),
              u.jsxs("div", {
                className: "flex flex-col gap-2",
                children: [
                  u.jsxs("p", {
                    className: "flex items-center gap-2",
                    children: [
                      u.jsx(Vn, { className: "w-4 h-4 text-blue-400" }),
                      "+91 ",
                      u.jsx("span", {
                        className: "tracking-wider",
                        children: "9187337635",
                      }),
                    ],
                  }),
                  u.jsxs("p", {
                    className: "flex items-center gap-2",
                    children: [
                      u.jsx(Ic, { className: "w-4 h-4 text-blue-400" }),
                      "Support@techyvibezacademy.com",
                    ],
                  }),
                  u.jsxs("p", {
                    className: "flex items-center gap-2",
                    children: [
                      u.jsx(_o, { className: "w-4 h-4 text-blue-400" }),
                      "Govinda Chetty Colony, Vasanth Nagar, Bengaluru, Karnataka -  560051",
                    ],
                  }),
                ],
              }),
            ],
          }),
          u.jsxs("div", {
            className: "flex flex-col gap-3 text-sm",
            children: [
              u.jsx("p", {
                className: "text-lg font-semibold text-white",
                children: "Quick Links",
              }),
              u.jsx(We, {
                to: "/",
                className: "hover:text-blue-400 transition w-fit",
                children: "Home",
              }),
              u.jsx(We, {
                to: "/about",
                className: "hover:text-blue-400 transition w-fit",
                children: "About Us",
              }),
              u.jsx(We, {
                to: "/courses",
                className: "hover:text-blue-400 transition w-fit",
                children: "Courses",
              }),
              u.jsx(We, {
                to: "/internships",
                className: "hover:text-blue-400 transition w-fit",
                children: "Internships",
              }),
              u.jsx(We, {
                to: "/career",
                className: "hover:text-blue-400 transition w-fit",
                children: "Career",
              }),
              u.jsx(We, {
                to: "/contact",
                className: "hover:text-blue-400 transition w-fit",
                children: "Contact Us",
              }),
            ],
          }),
          u.jsxs("div", {
            className: "flex flex-col gap-5 text-sm",
            children: [
              u.jsx("p", {
                className: "text-lg font-semibold text-white",
                children: "Connect With Us",
              }),
              u.jsx("p", {
                children:
                  "Follow us on social media for the latest updates and career insights.",
              }),
              u.jsxs("div", {
                className: "flex gap-4",
                children: [
                  u.jsx("div", {
                    className:
                      "w-11 h-11 rounded-full bg-white/5 border border-white/10 flex items-center justify-center hover:bg-blue-600 hover:text-whitehover:shadow-[0_0_20px_rgba(37,99,235,0.6)]transition cursor-pointer",
                    children: u.jsx("a", {
                      href: "https://www.instagram.com/techyvibez.official",
                      children: u.jsx(di, { url: "https://instagram.com" }),
                    }),
                  }),
                  u.jsx("div", {
                    className:
                      "w-11 h-11 rounded-full bg-white/5 border border-white/10 flex items-center justify-center hover:bg-blue-600 hover:text-whitehover:shadow-[0_0_20px_rgba(37,99,235,0.6)]transition cursor-pointer",
                    children: u.jsx("a", {
                      href: "https://www.linkedin.com/company/techyvibez/",
                      children: u.jsx(di, { url: "https://linkedin.com" }),
                    }),
                  }),
                  u.jsx("div", {
                    className:
                      "w-11 h-11 rounded-full bg-white/5 border border-white/10 flex items-center justify-center hover:bg-blue-600 hover:text-whitehover:shadow-[0_0_20px_rgba(37,99,235,0.6)]transition cursor-pointer",
                    children: u.jsx("a", {
                      href: "",
                      children: u.jsx(di, { url: "https://facebook.com" }),
                    }),
                  }),
                  u.jsx("div", {
                    className:
                      "w-11 h-11 rounded-full bg-white/5 border border-white/10 flex items-center justify-center hover:bg-blue-600 hover:text-whitehover:shadow-[0_0_20px_rgba(37,99,235,0.6)]transition cursor-pointer",
                    children: u.jsx("a", {
                      href: "https://wa.me/919187337635",
                      children: u.jsx(di, { url: "https://whatsapp.com" }),
                    }),
                  }),
                ],
              }),
              u.jsxs("div", {
                className: "bg-white/5 border border-white/10 rounded-xl p-4",
                children: [
                  u.jsx("p", {
                    className: "text-white font-medium mb-1",
                    children: "Business Hours",
                  }),
                  u.jsx("p", {
                    className: "text-xs",
                    children: "Monday – Saturday",
                  }),
                  u.jsx("p", {
                    className: "text-xs",
                    children: "9:00 AM – 6:00 PM IST",
                  }),
                ],
              }),
            ],
          }),
        ],
      }),
      u.jsx("div", {
        className: "border-t border-white/10",
        children: u.jsx("div", {
          className:
            "max-w-7xl mx-auto px-6 py-6 flex flex-col md:flex-row items-center justify-center gap-3 text-xs",
          children: u.jsx("p", {
            children: "© 2026 Techyvibez Academy. All Rights Reserved.",
          }),
        }),
      }),
    ],
  }),
  tm = () =>
    u.jsxs("div", {
      className: "",
      children: [
        u.jsx("div", {
          className: "w-full min-h-[50vh] flex items-center bg-blue-500",
          children: u.jsx("div", {
            className:
              "mx-auto sm:max-w-xl md:max-w-4xl lg:max-w-7xl flex items-center justify-center h-full",
            children: u.jsx("h1", {
              className:
                "font-red_rose text-2xl text-blue-500 md:text-4xl lg:text-6xl text-white",
              children: "About Techyvibez Academy",
            }),
          }),
        }),
        u.jsxs("div", {
          className:
            "w-full h-full max-w-7xl mx-auto flex flex-col md:flex-row items-center justify-between gap-10 p-6",
          children: [
            u.jsxs("div", {
              className: "flex flex-col gap-4 text-black/60 text-justify",
              children: [
                u.jsx("h1", {
                  className:
                    "font-red_rose text-blue-500 text-xl md:text-2xl lg:text-4xl",
                  children: "Our Story !    ",
                }),
                u.jsx("p", {
                  className: "text-gray-600 text-sm md:text-lg lg:text-xl",
                  children:
                    "Techyvibez Academy is a job-oriented training and internship institute dedicated to shaping skilled, confident, and industry-ready professionals. We focus on bridging the gap between academic learning and real-world industry requirements through practical training, real-time projects, and career-focused guidance.",
                }),
                u.jsx("p", {
                  className: "text-gray-600 text-sm md:text-lg lg:text-xl",
                  children:
                    "Our programs are designed to provide hands-on experience across multiple IT, digital, analytics, enterprise, and corporate domains, ensuring students gain the skills employers actually look for.",
                }),
                u.jsx("p", {
                  className: "text-gray-600 text-sm md:text-lg lg:text-xl",
                  children:
                    "What truly sets us apart is our Lifetime Career Assistance. Students who get placed through Techyvibez Academy can return to us anytime in the future for job support—completely free of cost—whether they are seeking better opportunities or facing career challenges.",
                }),
                u.jsx("p", {
                  className: "text-gray-600 text-sm md:text-lg lg:text-xl",
                  children:
                    "At Techyvibez Academy, we don’t just train students—we support their careers for life.",
                }),
              ],
            }),
            u.jsx("div", {
              className: "max-w-md h-full",
              children: u.jsx("img", {
                src: "/images/About.webp",
                className: "h-full w-full",
              }),
            }),
          ],
        }),
      ],
    }),
  lm = () =>
    u.jsx("section", {
      className: "py-10 bg-white",
      children: u.jsxs("div", {
        className: "max-w-6xl mx-auto p-6 text-center",
        children: [
          u.jsxs("h1", {
            className:
              "text-2xl md:text-4xl lg:text-6xl font-bold font-red_rose text-gray-900 mb-6",
            children: [
              " ",
              u.jsx("span", { className: "text-blue-500", children: "What We Do" }),
            ],
          }),
          u.jsx("div", {
            className:
              "w-full h-full p-5 bg-linear-to-r from-[#5CCC9F] to-[#00BFD4] rounded-tr-[100px] rounded-bl-[100px] text-white",
            children: u.jsx("p", {
              className: "text-xs md:text-lg max-w-3xl mx-auto leading-relaxed",
              children:
                "At Techyvibez Academy we deliver industry-aligned training and internship programs that focus on real job roles and practical skills.",
            }),
          }),
        ],
      }),
    }),
  ct = [
    { icon: u.jsx(r5, {}), name: "Job-oriented training programs" },
    { icon: u.jsx(e5, {}), name: "4-month structured internship programs" },
    { icon: u.jsx(I5, {}), name: "Hands-on practical learning" },
    { icon: u.jsx(i5, {}), name: "Real-time projects & case studies" },
    { icon: u.jsx(G5, {}), name: "Internship certification" },
    { icon: u.jsx(c5, {}), name: "Interview preparation & assessments" },
    { icon: u.jsx(E5, {}), name: "Job placement assistance" },
  ],
  am = () =>
    u.jsx("section", {
      className: "py-10 bg-gray-50",
      children: u.jsxs("div", {
        className: "max-w-7xl mx-auto p-6",
        children: [
          u.jsxs("h1", {
            className:
              "text-2xl md:text-4xl lg:text-6xl font-red_rose text-center mb-12",
            children: [
              " ",
              u.jsx("span", {
                className: "text-blue-500",
                children: "What We Provide",
              }),
            ],
          }),
          u.jsxs("div", {
            className:
              "md:max-w-5xl flex md:flex-row flex-col md:flex-wrap items-center justify-center mx-auto gap-10",
            children: [
              u.jsxs("div", {
                className:
                  "bg-white w-full md:w-max  rounded-xl p-6 shadow-sm hover:shadow-lg hover:-translate-y-1 transition-all duration-300",
                children: [
                  u.jsx("div", {
                    className:
                      "h-10 w-10 rounded-full bg-blue-100 text-blue-600 flex items-center justify-center font-bold mb-4",
                    children: ct[0].icon,
                  }),
                  u.jsx("p", {
                    className: "font-semibold text-gray-800",
                    children: ct[0].name,
                  }),
                ],
              }),
              u.jsxs("div", {
                className:
                  "bg-white w-full md:w-max rounded-xl p-6 shadow-sm hover:shadow-lg hover:-translate-y-1 transition-all duration-300",
                children: [
                  u.jsx("div", {
                    className:
                      "h-10 w-10 rounded-full bg-blue-100 text-blue-600 flex items-center justify-center font-bold mb-4",
                    children: ct[1].icon,
                  }),
                  u.jsx("p", {
                    className: "font-semibold text-gray-800",
                    children: ct[1].name,
                  }),
                ],
              }),
              u.jsxs("div", {
                className:
                  "bg-white w-full md:w-max rounded-xl p-6 shadow-sm hover:shadow-lg hover:-translate-y-1 transition-all duration-300",
                children: [
                  u.jsx("div", {
                    className:
                      "h-10 w-10 rounded-full bg-blue-100 text-blue-600 flex items-center justify-center font-bold mb-4",
                    children: ct[2].icon,
                  }),
                  u.jsx("p", {
                    className: "font-semibold text-gray-800",
                    children: ct[2].name,
                  }),
                ],
              }),
              u.jsxs("div", {
                className:
                  "bg-white w-full md:w-max rounded-xl p-6 shadow-sm hover:shadow-lg hover:-translate-y-1 transition-all duration-300",
                children: [
                  u.jsx("div", {
                    className:
                      "h-10 w-10 rounded-full bg-blue-100 text-blue-600 flex items-center justify-center font-bold mb-4",
                    children: ct[3].icon,
                  }),
                  u.jsx("p", {
                    className: "font-semibold text-gray-800",
                    children: ct[3].name,
                  }),
                ],
              }),
              u.jsxs("div", {
                className:
                  "bg-white w-full md:w-max rounded-xl p-6 shadow-sm hover:shadow-lg hover:-translate-y-1 transition-all duration-300",
                children: [
                  u.jsx("div", {
                    className:
                      "h-10 w-10 rounded-full bg-blue-100 text-blue-600 flex items-center justify-center font-bold mb-4",
                    children: ct[4].icon,
                  }),
                  u.jsx("p", {
                    className: "font-semibold text-gray-800",
                    children: ct[4].name,
                  }),
                ],
              }),
              u.jsxs("div", {
                className:
                  "bg-white w-full md:w-max rounded-xl p-6 shadow-sm hover:shadow-lg hover:-translate-y-1 transition-all duration-300",
                children: [
                  u.jsx("div", {
                    className:
                      "h-10 w-10 rounded-full bg-blue-100 text-blue-600 flex items-center justify-center font-bold mb-4",
                    children: ct[5].icon,
                  }),
                  u.jsx("p", {
                    className: "font-semibold text-gray-800",
                    children: ct[5].name,
                  }),
                ],
              }),
              u.jsxs("div", {
                className:
                  "bg-white w-full md:w-max rounded-xl p-6 shadow-sm hover:shadow-lg hover:-translate-y-1 transition-all duration-300",
                children: [
                  u.jsx("div", {
                    className:
                      "h-10 w-10 rounded-full bg-blue-100 text-blue-600 flex items-center justify-center font-bold mb-4",
                    children: ct[6].icon,
                  }),
                  u.jsx("p", {
                    className: "font-semibold text-gray-800",
                    children: ct[6].name,
                  }),
                ],
              }),
            ],
          }),
        ],
      }),
    }),
  nm = [
    "Job-Oriented Curriculum",
    "Real-Time Practical Training",
    "Industry-Experienced Trainers",
    "Live Projects & Hands-On Exposure",
    "Internship Certification",
    "Placement Assistance",
    "Lifetime Career Assistance",
    "Continuous Career Guidance",
  ],
  im = () =>
    u.jsx("section", {
      className: "py-10 bg-white",
      children: u.jsxs("div", {
        className: "max-w-6xl mx-auto p-6",
        children: [
          u.jsxs("h1", {
            className:
              "text-2xl md:text-4xl lg:text-6xl font-red_rose text-center mb-10 font-red_rose",
            children: [
              " ",
              u.jsx("span", {
                className: "text-blue-500",
                children: "Why Choose Techyvibez Academy",
              }),
            ],
          }),
          u.jsx("div", {
            className: "grid gap-6 sm:grid-cols-2",
            children: nm.map((c, r) =>
              u.jsxs(
                "div",
                {
                  className:
                    "flex items-center gap-4 bg-gray-50 rounded-xl p-6 hover:bg-blue-50 transition ",
                  children: [
                    u.jsx("span", {
                      className: "text-blue-600 text-xl",
                      children: "✔",
                    }),
                    u.jsx("p", {
                      className: "font-medium text-gray-800",
                      children: c,
                    }),
                  ],
                },
                r,
              ),
            ),
          }),
          u.jsxs("p", {
            className:
              "text-center text-black/70 mt-12 max-w-3xl mx-auto bg-green-300 py-2 text-sm rounded-full",
            children: [
              "We focus not just on learning — but on ",
              u.jsx("strong", { children: "long-term career success." }),
              ".",
            ],
          }),
        ],
      }),
    }),
  um = () =>
    u.jsxs("section", {
      className: " py-5 bg-gray-50 p-6",
      children: [
        u.jsxs("h1", {
          className:
            "text-center text-2xl md:text-4xl lg:text-6xl font-red_rose my-5",
          children: [
            " ",
            u.jsx("span", { className: "text-blue-500", children: "Our Vision & Mission" }),
          ],
        }),
        u.jsxs("div", {
          className: "max-w-6xl mx-auto grid gap-8 md:grid-cols-2",
          children: [
            u.jsxs("div", {
              className:
                "bg-white rounded-2xl p-10 shadow-md hover:scale-105 transition duration-200",
              children: [
                u.jsx("div", {
                  className:
                    "w-15 h-15 flex items-center justify-center bg-blue-100 rounded-full mb-2",
                  children: u.jsx(B5, { className: "text-blue-500" }),
                }),
                u.jsx("h3", {
                  className: "text-lg font-bold mb-4 text-blue-600",
                  children: "Our Mission",
                }),
                u.jsx("p", {
                  className: "text-gray-700 leading-relaxed text-sm md:text-lg",
                  children:
                    "To empower students and professionals with industry-relevant skills, practical experience, and continuous career support, enabling them to achieve sustainable and successful careers.",
                }),
              ],
            }),
            u.jsxs("div", {
              className:
                "bg-white rounded-2xl p-10 shadow-md hover:scale-105 transition duration-200",
              children: [
                u.jsx("div", {
                  className:
                    "w-15 h-15 flex items-center justify-center bg-blue-100 rounded-full mb-2",
                  children: u.jsx(W5, { className: "text-blue-500" }),
                }),
                u.jsx("h3", {
                  className: "text-lg font-bold mb-4 text-blue-600 ",
                  children: "Our Vision",
                }),
                u.jsx("p", {
                  className: "text-gray-700 leading-relaxed text-sm md:text-lg",
                  children:
                    "To become a trusted and recognized career development platform that bridges the gap between education and employment by providing job-ready training and lifetime career support.",
                }),
              ],
            }),
          ],
        }),
      ],
    }),
  cm = [
    {
      title: "Quality Education",
      desc: "Structured, industry-aligned curriculum designed for real job roles.",
    },
    {
      title: "Practical Skill Development",
      desc: "Hands-on training with real-time tools, projects, and case studies.",
    },
    {
      title: "Career-Focused Training",
      desc: "Every program is mapped to industry expectations and hiring needs.",
    },
    {
      title: "Ethical Guidance",
      desc: "Transparent learning, honest mentoring, and student-first approach.",
    },
    {
      title: "Long-Term Student Success",
      desc: "We support your career growth even after course completion.",
    },
  ],
  sm = () =>
    u.jsx("section", {
      className:
        "py-10 text-white p-6",
      children: u.jsxs("div", {
        className: "max-w-7xl mx-auto  grid gap-16 lg:grid-cols-2 items-center",
        children: [
          u.jsxs("div", {
            children: [
              u.jsxs("h1", {
                className:
                  "text-2xl md:text-4xl lg:text-6xl mb-6 font-red_rose",
                children: [
                  "",
                  u.jsx("span", {
                    className: "text-blue-500",
                    children: "Our Commitment",
                  }),
                ],
              }),
              u.jsxs("p", {
                className:
                  "text-sm md:text-lg text-black leading-relaxed mb-5",
                children: [
                  "At ",
                  u.jsx("span", {
                    className: "font-semibold",
                    children: "Techyvibez Academy",
                  }),
                  ", our commitment goes beyond training. We are dedicated to shaping confident professionals by providing continuous guidance, real-world exposure, and long-term career support.",
                ],
              }),
              u.jsxs("p", {
                className: "text-black text-sm md:text-lg",
                children: [
                  "When you join us, you don’t just enroll in a course —",
                  u.jsx("strong", {
                    className: "text-blue-500",
                    children:
                      " you become part of a career-driven learning ecosystem.",
                  }),
                ],
              }),
            ],
          }),
          u.jsx("div", {
            className: "grid gap-6 sm:grid-cols-2",
            children: cm.map((c, r) =>
              u.jsxs(
                "div",
                {
                  className: `
                 bg-white/10 backdrop-blur
                border border-blue/10
                rounded-xl p-6
                hover:bg-white/15 hover:-translate-y-1
                transition-all duration-300
              `,
                  children: [
                    u.jsx("h4", {
                      className: "text-lg font-semibold mb-2 text-blue-300",
                      children: c.title,
                    }),
                    u.jsx("p", {
                      className: "text-sm text-black leading-relaxed",
                      children: c.desc,
                    }),
                  ],
                },
                r,
              ),
            ),
          }),
        ],
      }),
    }),
  rm = () =>
    u.jsxs("div", {
      className: "",
      children: [
        u.jsx(tm, {}),
        u.jsx(lm, {}),
        u.jsx(am, {}),
        u.jsx(im, {}),
        u.jsx(um, {}),
        u.jsx(sm, {}),
      ],
    }),
  om = () =>
    u.jsx("section", {
      className:
        "min-h-[50vh] flex items-center text-white",
      children: u.jsxs("div", {
        className: "max-w-7xl mx-auto p-6 text-center",
        children: [
          u.jsxs("h1", {
            className:
              "text-2xl md:text-4xl lg:text-7xl font-bold mb-6 font-red_rose",
            children: [
              "",
              u.jsx("span", {
                className: "text-blue-400",
                children: "Industry-Ready Career Courses",
              }),
            ],
          }),
          u.jsx("p", {
            className: "text-sm md:text-lg text-gray-500",
            children:
              "Learn job-oriented skills with hands-on training, real-time projects, and placement assistance designed for today’s industry needs.",
          }),
        ],
      }),
    }),
  fm = ({ title: c, desc: r, image: d }) =>
    u.jsxs("div", {
      className: `bg-white/10 backdrop-blur border border-white/10 rounded-2xl overflow-hidden hover:-translate-y-2 hover:shadow-xl transition-all duration-300
    `,
      children: [
        u.jsx("img", {
          src: d,
          alt: c,
          className: "h-44 w-full object-cover",
          loading: "lazy",
        }),
        u.jsxs("div", {
          className: "p-6",
          children: [
            u.jsx("h1", {
              className: "text-xl font-semibold text-blue-300 mb-2",
              children: c,
            }),
            u.jsx("p", {
              className: "text-sm text-gray-300 mb-4",
              children: r,
            }),
            u.jsx(We, {
              to: "/enroll-now",
              children: u.jsxs("button", {
                className:
                  "w-full py-2 rounded-lg bg-blue-600 hover:bg-blue-700 text-white font-medium cursor-pointer flex items-center justify-center gap-2",
                children: [
                  "Enroll Now ",
                  u.jsx(Ln, { className: "-rotate-45 w-5 h-5" }),
                ],
              }),
            }),
          ],
        }),
      ],
    }),
  nf = [
    {
      title: "Full Stack Development",
      desc: "Build complete web applications using modern frontend & backend technologies.",
      image: "/images/fullstack-development.webp",
    },
    {
      title: "Frontend Development",
      desc: "Master UI development with React, Tailwind, and modern design practices.",
      image: "/images/frontend-development.webp",
    },
    {
      title: "Backend Development",
      desc: "Learn APIs, databases, authentication, and scalable backend systems.",
      image: "/images/backend-development.webp",
    },
    {
      title: "Mobile App Development",
      desc: "Create Android & iOS apps using modern frameworks and real projects.",
      image: "/images/mobile-development.webp",
    },
    {
      title: "Software Testing & QA",
      desc: "Manual & automation testing with industry tools and live projects.",
      image: "/images/testing.webp",
    },
    {
      title: "Data Science & AI",
      desc: "AI, ML, and data science training with real-world use cases.",
      image: "/images/data.webp",
    },
    {
      title: "Cybersecurity",
      desc: "Ethical hacking, SOC analysis, and network security fundamentals.",
      image: "/images/cyber-security.webp",
    },
    {
      title: "Cloud & DevOps",
      desc: "AWS, CI/CD pipelines, containerization, and DevOps practices.",
      image: "/images/devops.webp",
    },
    {
      title: "UI / UX Design",
      desc: "Design user-centric interfaces with real product workflows.",
      image: "/images/ui.webp",
    },
    {
      title: "Digital Marketing",
      desc: "SEO, social media, and performance marketing with analytics.",
      image: "/images/digital-marketing.webp",
    },
    {
      title: "Manual Testing",
      desc: "Software testing fundamentals, test cases, SDLC, STLC, and defect tracking.",
      image: "/images/manual-testing.webp",
    },
    {
      title: "Automation Testing",
      desc: "Selenium, test automation frameworks, scripting, and CI/CD integration.",
      image: "/images/automation-testing.webp",
    },
    {
      title: "Data Analytics",
      desc: "Data analysis using Excel, SQL, Python, and visualization tools.",
      image: "/images/data-analytics.webp",
    },
    {
      title: "Business Analytics",
      desc: "Business-driven data insights, decision-making models, and analytics tools.",
      image: "/images/business-analytics.webp",
    },
    {
      title: "Business Intelligence (BI)",
      desc: "Dashboards, reporting, Power BI, Tableau, and data warehousing concepts.",
      image: "/images/business-intelligence.webp",
    },
    {
      title: "Artificial Intelligence (AI)",
      desc: "AI concepts, algorithms, real-world applications, and intelligent systems.",
      image: "/images/AI.jpg",
    },
    {
      title: "Machine Learning (ML)",
      desc: "Supervised & unsupervised learning, model building, and predictions.",
      image: "/images/machine-learning.webp",
    },
    {
      title: "Ethical Hacking",
      desc: "Cybersecurity fundamentals, penetration testing, and vulnerability analysis.",
      image: "/images/ethical-hacking.webp",
    },
    {
      title: "Network Security",
      desc: "Network protection, firewalls, protocols, and security best practices.",
      image: "/images/network-security.webp",
    },
    {
      title: "SOC Analyst",
      desc: "Security monitoring, incident response, SIEM tools, and threat analysis.",
      image: "/images/soc-analyst.webp",
    },
    {
      title: "Cloud Computing",
      desc: "AWS, Azure, cloud architecture, deployment, and scalability concepts.",
      image: "/images/cloud-computing.webp",
    },
    {
      title: "Social Media Marketing",
      desc: "Content strategy, platform optimization, and audience engagement.",
      image: "/images/social-media-marketing.webp",
    },
    {
      title: "Performance Marketing",
      desc: "Paid ads, conversions, ROI tracking, and growth-focused campaigns.",
      image: "/images/performance-marketing.webp",
    },
    {
      title: "Graphic Designing",
      desc: "Visual design, branding, Photoshop, Illustrator, and creative tools.",
      image: "/images/graphic-designing.webp",
    },
    {
      title: "ERP & SAP Technologies",
      desc: "Enterprise resource planning, SAP modules, and business process integration.",
      image: "/images/erp-sap.webp",
    },
    {
      title: "HR & Talent Management",
      desc: "Recruitment strategies, HR operations, and employee lifecycle management.",
      image: "/images/hr-talent-management.webp",
    },
    {
      title: "HR Analytics",
      desc: "People analytics, workforce data insights, and HR decision-making.",
      image: "/images/hr-analytics.webp",
    },
    {
      title: "Finance & Accounting Technologies",
      desc: "Accounting software, financial analysis, and compliance tools.",
      image: "/images/finance-accounting.webp",
    },
    {
      title: "Project Management",
      desc: "Planning, execution, monitoring, and project delivery methodologies.",
      image: "/images/project-management.webp",
    },
    {
      title: "Agile & Scrum",
      desc: "Agile principles, Scrum framework, sprints, and team collaboration.",
      image: "/images/agile-scrum.webp",
    },
    {
      title: "Database Administration",
      desc: "Database management, optimization, backup, and security techniques.",
      image: "/images/database-administration.webp",
    },
    {
      title: "IT Support & System Administration",
      desc: "System setup, troubleshooting, networking, and IT infrastructure support.",
      image: "/images/it-support.webp",
    },
    {
      title: "Career Readiness & Placement Training",
      desc: "Interview prep, resume building, soft skills, and placement assistance.",
      image: "/images/career-readiness.webp",
    },
  ],
  dm = () =>
    u.jsx("section", {
      className: "py-10 text-white",
      children: u.jsxs("div", {
        className: "max-w-7xl mx-auto p-6",
        children: [
          u.jsxs("h1", {
            className:
              "text-2xl md:text-4xl lg:text-6xl  text-center mb-10 lg:mb-14 font-red_rose",
            children: [
              u.jsx("span", {
                className: "text-blue-400",
                children: "Explore Our Courses",
              }),
            ],
          }),
          u.jsx("div", {
            className: "grid gap-10 sm:grid-cols-2 lg:grid-cols-3",
            children: nf.map((c, r) => u.jsx(fm, { ...c }, r)),
          }),
        ],
      }),
    }),
  mm = () =>
    u.jsxs("div", { className: "", children: [u.jsx(om, {}), u.jsx(dm, {})] }),
  hm = () =>
    u.jsx("section", {
      className:
        "min-h-[50vh] flex items-center text-white text-xl",
      children: u.jsxs("div", {
        className: "max-w-7xl mx-auto p-6 text-center",
        children: [
          u.jsxs("h1", {
            className: "text-2xl md:text-4xl lg:text-6xl mb-6 font-red_rose",
            children: [
              " ",
              u.jsx("span", {
                className: "text-blue-400",
                children: "Job Oriented Internship Program",
              }),
            ],
          }),
          u.jsxs("div", {
            className: "flex items-center text-gray-500 justify-center gap-2  md:gap-10 my-3",
            children: [
              u.jsx("p", {
                className:
                  "px-2 md:px-4 py-1 bg-white/10 border border-white/10 rounded-full text-xs md:text-sm",
                children: "Get Placed",
              }),
              u.jsx("p", {
                className:
                  "px-2 md:px-4 py-1 bg-white/10 border border-white/10 rounded-full text-xs md:text-sm",
                children: "Build Skills",
              }),
              u.jsx("p", {
                className:
                  "px-2 md:px-4 py-1 bg-white/10 border border-white/10 rounded-full text-xs md:text-sm",
                children: "Gain Experience",
              }),
            ],
          }),
          u.jsx("p", {
            className: "text-gray-400 mg:mt-5 text-sm md:text-lg",
            children:
              "A 4-month industry-focused internship designed to make you job-ready with real-time projects, certification, and lifetime career support.",
          }),
        ],
      }),
    }),
  pm = () => {
    const c = [
      {
        icon: To,
        title: "4 Months Duration",
        desc: "Structured, job-oriented internship program",
      },
      {
        icon: Fc,
        title: "Practical Projects",
        desc: "Hands-on learning with real use cases",
      },
      {
        icon: Wc,
        title: "Internship Certificate",
        desc: "Industry-recognized completion certificate",
      },
      {
        icon: J5,
        title: "Placement Focused",
        desc: "Job-ready skills with placement assistance",
      },
    ];
    return u.jsx("section", {
      className: "py-10 text-white",
      children: u.jsxs("div", {
        className: "max-w-7xl mx-auto p-6",
        children: [
          u.jsxs("h1", {
            className:
              "text-center font-red_rose mb-10 text-2xl md:text-4xl lg:text-6xl",
            children: [
              "",
              u.jsx("span", {
                className: "text-blue-500",
                children: "Internship Program Highlights",
              }),
            ],
          }),
          u.jsx("div", {
            className: " grid md:grid-cols-4 gap-8",
            children: c.map((r, d) =>
              u.jsxs(
                "div",
                {
                  className:
                    " relative p-6 rounded-2xl border border-white/10 group/feature shadow-sm hover:shadow-lg transition cursor-pointer",
                  children: [
                    u.jsx("div", {
                      className:
                        "opacity-0 group-hover/feature:opacity-100 transition duration-200 absolute inset-0 h-full w-full bg-linear-to-t from-blue-900 dark:from-neutral-800 to-transparent pointer-events-none rounded-bl-2xl rounded-br-2xl",
                    }),
                    u.jsx("div", {
                      className:
                        "w-12 h-12 flex items-center justify-center bg-white/10 rounded-full mb-4",
                      children: u.jsx(r.icon, {
                        className: "text-blue-600 ",
                        size: 28,
                      }),
                    }),
                    u.jsx("h3", {
                      className: "font-semibold text-lg text-blue-300 md:text-xl mb-2",
                      children: r.title,
                    }),
                    u.jsx("p", {
                      className: "text-gray-500 text-sm md:text-lg",
                      children: r.desc,
                    }),
                  ],
                },
                d,
              ),
            ),
          }),
        ],
      }),
    });
  },
  xm = () => {
    const c = [
      {
        icon: Ao,
        title: "Software & Development",
        list: ["Java", "Python", "Web", "App Development"],
      },
      {
        icon: m5,
        title: "Testing & QA",
        list: ["Manual Testing", "Automation Testing"],
      },
      {
        icon: g5,
        title: "Data & Analytics",
        list: ["Data Analyst", "Power BI"],
      },
      {
        icon: Q5,
        title: "Emerging Tech",
        list: ["AI Internship", "Cybersecurity"],
      },
      {
        icon: R5,
        title: "Marketing",
        list: ["Digital Marketing", "Social Media Marketing"],
      },
      {
        icon: p5,
        title: "Enterprise Domains",
        list: ["SAP (All Modules)", "HR Internship"],
      },
    ];
    return u.jsx("section", {
      className: "bg text-white",
      children: u.jsxs("div", {
        className: "max-w-7xl mx-auto p-6",
        children: [
          u.jsxs("h1", {
            className:
              "text-2xl md:text-4xl lg:text-6xl text-center mb-14 font-red_rose",
            children: [
              "Internship ",
              u.jsx("span", {
                className: "text-blue-400",
                children: "Internship Domains Offered",
              }),
            ],
          }),
          u.jsx("div", {
            className: "grid md:grid-cols-3 gap-10",
            children: c.map((r, d) =>
              u.jsxs(
                "div",
                {
                  className:
                    "p-6 rounded-2xl  border border-white/10 group/feature shadow-sm hover:shadow-lg ",
                  children: [
                    u.jsx(r.icon, {
                      className: "text-blue-400 mb-4",
                      size: 30,
                    }),
                    u.jsx("h3", {
                      className: "text-lg md:text-xl text-blue-500 font-semibold mb-4",
                      children: r.title,
                    }),
                    u.jsx("ul", {
                      className: "space-y-2 text-gray-300",
                      children: r.list.map((o, m) =>
                        u.jsxs(
                          "li",
                          {
                            className: "text-sm md:text-lg",
                            children: ["• ", o],
                          },
                          m,
                        ),
                      ),
                    }),
                  ],
                },
                d,
              ),
            ),
          }),
        ],
      }),
    });
  },
  gm = () => {
    const c = [
      "Core technical concepts",
      "Hands-on practical training",
      "Live tools & technologies",
      "Real-time industry projects",
      "Case studies & assignments",
      "Professional work exposure",
    ];
    return u.jsx("section", {
      className: "py-10 bg-white",
      children: u.jsxs("div", {
        className: "max-w-7xl mx-auto p-6",
        children: [
          u.jsxs("h1", {
            className:
              "text-2xl md:text-4xl lg:text-6xl mb-10 text-center font-red_rose",
            children: [
              "What You Will ",
              u.jsx("span", { className: "text-blue-600", children: "Learn" }),
            ],
          }),
          u.jsxs("div", {
            className:
              "flex flex-col md:flex-row gap-6 max-w-5xl mx-auto justify-between md:items-center text-sm md:text-lg",
            children: [
              u.jsxs("div", {
                className: "flex flex-col gap-6",
                children: [
                  u.jsxs("div", {
                    className: "flex items-center justify-start gap-4",
                    children: [
                      u.jsx(ta, { className: "text-blue-600" }),
                      u.jsx("p", {
                        className: "text-gray-700",
                        children: c[0],
                      }),
                    ],
                  }),
                  u.jsxs("div", {
                    className: "flex items-center justify-start gap-4",
                    children: [
                      u.jsx(ta, { className: "text-blue-600" }),
                      u.jsx("p", {
                        className: "text-gray-700",
                        children: c[1],
                      }),
                    ],
                  }),
                  u.jsxs("div", {
                    className: "flex items-center justify-start gap-4",
                    children: [
                      u.jsx(ta, { className: "text-blue-600" }),
                      u.jsx("p", {
                        className: "text-gray-700",
                        children: c[2],
                      }),
                    ],
                  }),
                ],
              }),
              u.jsxs("div", {
                className: "flex flex-col gap-6",
                children: [
                  u.jsxs("div", {
                    className: "flex items-center justify-start gap-4",
                    children: [
                      u.jsx(ta, { className: "text-blue-600" }),
                      u.jsx("p", {
                        className: "text-gray-700",
                        children: c[3],
                      }),
                    ],
                  }),
                  u.jsxs("div", {
                    className: "flex items-center justify-start gap-4",
                    children: [
                      u.jsx(ta, { className: "text-blue-600" }),
                      u.jsx("p", {
                        className: "text-gray-700",
                        children: c[4],
                      }),
                    ],
                  }),
                  u.jsxs("div", {
                    className: "flex items-center justify-start gap-4",
                    children: [
                      u.jsx(ta, { className: "text-blue-600" }),
                      u.jsx("p", {
                        className: "text-gray-700",
                        children: c[5],
                      }),
                    ],
                  }),
                ],
              }),
            ],
          }),
        ],
      }),
    });
  },
  ym = () =>
    u.jsx("section", {
      className: "py-10 text-white",
      children: u.jsxs("div", {
        className: "max-w-7xl mx-auto p-6",
        children: [
          u.jsxs("h1", {
            className:
              " text-2xl md:text-4xl lg:text-6xl font-bold mb-6 text-center font-red_rose",
            children: [
              u.jsx("span", {
                className: "text-blue-500",
                children: "Career & Placement Support",
              }),
            ],
          }),
          u.jsx("p", {
            className:
              "text-gray-500 text-center md:w-max px-2 py-1 mx-auto mb-10 bg-white/10 text-xs  md:text-sm rounded-full",
            children: "Our goal is not just training — our goal is employment",
          }),
          u.jsxs("div", {
            className:
              "flex flex-col md:flex-row gap-6 max-w-5xl mx-auto justify-between md:items-center list-none",
            children: [
              u.jsxs("div", {
                className: "flex flex-col text-gray-700 gap-6 text-sm md:text-lg",
                children: [
                  u.jsx("li", { children: "✔ Interview preparation sessions" }),
                  u.jsx("li", { children: "✔ Resume & profile building" }),
                  u.jsx("li", { children: "✔ Mock HR & technical interviews" }),
                ],
              }),
              u.jsxs("div", {
                className: "flex flex-col text-gray-700 gap-6 text-sm md:text-lg",
                children: [
                  u.jsx("li", { children: "✔ Aptitude & assessment training" }),
                  u.jsx("li", {
                    children: "✔ Company referrals & job updates",
                  }),
                  u.jsx("li", {
                    children: "✔ Career counseling & lifetime guidance",
                  }),
                ],
              }),
            ],
          }),
        ],
      }),
    }),
  vm = () => {
    const c = [
      { icon: z5, label: "Students (Any Graduation / Final Year)" },
      { icon: u6, label: "Freshers" },
      { icon: f5, label: "Job Seekers" },
      { icon: Co, label: "Career Switchers" },
      { icon: Do, label: "Working Professionals" },
      { icon: e6, label: "Non IT Students" },
    ];
    return u.jsx("section", {
      className: "py-10 bg-white",
      children: u.jsxs("div", {
        className: "max-w-6xl mx-auto p-6",
        children: [
          u.jsxs("div", {
            className: "text-center flex flex-col items-center mb-10",
            children: [
              u.jsxs("h1", {
                className:
                  "text-2xl md:text-4xl lg:text-6xl mb-4 font-red_rose",
                children: [
                  "Who Can ",
                  u.jsx("span", {
                    className: "text-blue-600",
                    children: "Join?",
                  }),
                ],
              }),
              u.jsx("p", {
                className:
                  "text-gray-600 bg-black/10 w-full md:w-max px-2 py-1 text-xs md:text-sm rounded-full",
                children:
                  "No prior experience required — we train from basics to advanced",
              }),
            ],
          }),
          u.jsx("div", {
            className: "grid gap-8 sm:grid-cols-2 lg:grid-cols-3",
            children: c.map((r, d) =>
              u.jsxs(
                "div",
                {
                  className:
                    "flex items-center gap-4 p-4 rounded-xl border border-black/10 bg-gray-50hover:bg-blue-50 hover:border-blue-500 transition-all duration-300",
                  children: [
                    u.jsx("div", {
                      className:
                        "h-12 w-12 rounded-full bg-blue-100 text-blue-600 flex items-center justify-center",
                      children: u.jsx(r.icon, { size: 24 }),
                    }),
                    u.jsx("p", {
                      className: "text-sm md:text-lg text-gray-800",
                      children: r.label,
                    }),
                  ],
                },
                d,
              ),
            ),
          }),
        ],
      }),
    });
  },
  bm = () =>
    u.jsxs("section", {
      className:
        "py-10 text-white flex flex-col p-6",
      children: [
        u.jsxs("h1", {
          className:
            "text-2xl md:text-4xl lg:text-6xl mb-6 font-red_rose text-center",
          children: [
            "",
            u.jsx("span", {
              className: "text-blue-600",
              children: "Start Your Career with Confidence",
            }),
          ],
        }),
        u.jsx("p", {
          className: "text-gray-400 mb-8 text-center text-sm md:text-lg",
          children:
            "Join Techyvibez Academy & build a future-ready career with lifetime support.",
        }),
        u.jsxs("div", {
          className:
            "flex flex-col md:flex-row justify-center items-center gap-6 flex-wrap text-sm md:text-lg",
          children: [
            u.jsx(We, {
              to: "/enroll-now",
              children: u.jsxs("button", {
                className:
                  "px-3 py-1 bg-blue-600 border-white/10 backdrop-blur cursor-pointer rounded-lg group/btn  flex items-center justify-center gap-3",
                children: [
                  "Enquire Now",
                  u.jsx(Ln, {
                    className:
                      "w-4 h-4 -rotate-45 group-hover/btn:scale-110 cursor-pointer",
                  }),
                ],
              }),
            }),
            u.jsx("button", {
              className:
                "px-5 py-1 border bg-blue-500 border-white/10 rounded-lg cursor-pointer flex items-center justify-center gap-3",
              children: u.jsx("a", {
                href: "tel:+919187337635",
                className: "tracking-wider",
                children: u.jsx(Vn, { className: "w-5 h-5" }),
              }),
            }),
          ],
        }),
      ],
    }),
  jm = () =>
    u.jsxs("div", {
      children: [
        u.jsx(hm, {}),
        u.jsx(pm, {}),
        u.jsx(xm, {}),
        u.jsx(gm, {}),
        u.jsx(ym, {}),
        u.jsx(vm, {}),
        u.jsx(bm, {}),
      ],
    }),
  Sm = () =>
    u.jsx("section", {
      className:
        "min-h-[60vh] flex items-center text-white",
      children: u.jsxs("div", {
        className:
          "max-w-7xl mx-auto p-6 text-center flex flex-col items-center justify-center",
        children: [
          u.jsxs("h1", {
            className:
              " text-2xl md:text-4xl lg:text-6xl font-bold mb-6 font-red_rose",
            children: [
              "",
              u.jsx("span", {
                className: "text-blue-400",
                children: "Lifetime Career Assistance",
              }),
            ],
          }),
          u.jsx("p", {
            className:
              " text-gray-400 mb-4 text-sm md:text-lg bg-white/10 rounded-full md:w-max px-2 py-1 text-center",
            children: "Career Support That Never Ends",
          }),
          u.jsx("p", {
            className: "text-gray-500 max-w-3xl mx-auto text-sm md:text-lg",
            children:
              "A unique benefit from Techyvibez Academy that ensures you are never alone in your professional journey — today, tomorrow, and always.",
          }),
        ],
      }),
    }),
  Nm = () =>
    u.jsx("section", {
      className: "py-10 bg-white",
      children: u.jsxs("div", {
        className:
          "max-w-6xl mx-auto p-6 grid md:grid-cols-2 gap-12 items-center",
        children: [
          u.jsxs("div", {
            children: [
              u.jsxs("h1", {
                className: "text-2xl md:text-4xl font-bold mb-6 font-red_rose",
                children: [
                  "What is ",
                  u.jsx("span", {
                    className: "text-blue-600",
                    children: "100% Free Lifetime Career Assistance?",
                  }),
                ],
              }),
              u.jsx("p", {
                className: "text-gray-700 leading-relaxed text-justify",
                children:
                  "100% Free Lifetime Career Assistance is a special benefit provided by Techyvibez Academy to all students who get placed through us.",
              }),
              u.jsx("p", {
                className: "text-gray-600 mt-4 text-justify",
                children:
                  "Our responsibility doesn’t end with your first job. We stay with you throughout your career.",
              }),
            ],
          }),
          u.jsx("div", {
            className: "p-5 rounded-2xl border border-black/50 bg-blue-50",
            children: u.jsx("p", {
              className: "text-gray-800 font-medium text-justify",
              children:
                "Once placed through Techyvibez Academy, you become part of our lifelong career support ecosystem.",
            }),
          }),
        ],
      }),
    }),
  zm = () => {
    const c = [
      {
        icon: l6,
        title: "Looking for a Better Opportunity",
        desc: "Want to grow faster or move to a better role or company.",
      },
      {
        icon: Co,
        title: "Planning a Career Switch",
        desc: "Thinking of changing domain or upgrading your career path.",
      },
      {
        icon: n6,
        title: "Unexpected Job Loss",
        desc: "If you unfortunately lose your job, we support you again.",
      },
    ];
    return u.jsx("section", {
      className: "py-10 bg-gray-50",
      children: u.jsxs("div", {
        className: "max-w-7xl mx-auto p-6",
        children: [
          u.jsxs("h1", {
            className:
              "text-2xl md:text-4xl lg:text-6xl font-bold text-center mb-10 font-red_rose",
            children: [
              "When Can You ",
              u.jsx("span", {
                className: "text-blue-600 ",
                children: "Re-Apply?",
              }),
            ],
          }),
          u.jsx("div", {
            className: "grid md:grid-cols-3 gap-8",
            children: c.map((r, d) =>
              u.jsxs(
                "div",
                {
                  className:
                    "p-8 rounded-2xl bg-white shadow-sm hover:shadow-lg transition",
                  children: [
                    u.jsx(r.icon, {
                      className: "text-blue-600 mb-4",
                      size: 32,
                    }),
                    u.jsx("h3", {
                      className: "text-lg font-medium mb-2",
                      children: r.title,
                    }),
                    u.jsx("p", {
                      className: "text-gray-600 text-sm",
                      children: r.desc,
                    }),
                  ],
                },
                d,
              ),
            ),
          }),
          u.jsxs("div", {
            className:
              "flex flex-col md:flex-row p-2 items-center my-10 gap-4 justify-center h-full bg-green-100 rounded-lg border border-green-500",
            children: [
              u.jsx(v5, { className: "text-green-500" }),
              u.jsxs("p", {
                className: "text-sm md:text-[16px] text-justify",
                children: [
                  "Note - If the students Enroll the course in ",
                  u.jsx("span", {
                    className: "font-bold",
                    children: "Techyvibez Academy",
                  }),
                  " Only the Students can get the 100% free life time career Assistance Completely free of cost",
                ],
              }),
            ],
          }),
        ],
      }),
    });
  },
  wm = () => {
    const c = [
      "Get placed through Techyvibez Academy",
      "Continue your career journey",
      "Need support again at any stage",
      "Re-apply for job assistance",
      "Get FREE placement support again",
    ];
    return u.jsx("section", {
      className: "py-15 text-white text-lg",
      children: u.jsxs("div", {
        className: "max-w-6xl mx-auto p-6",
        children: [
          u.jsxs("h1", {
            className:
              "text-2xl md:text-4xl lg:text-6xl font-bold text-center mb-12 font-red_rose",
            children: [
              "",
              u.jsx("span", { className: "text-blue-500", children: "How Lifetime Career Assistance Works" }),
            ],
          }),
          u.jsx("div", {
            className: "space-y-6",
            children: c.map((r, d) =>
              u.jsxs(
                "div",
                {
                  className:
                    "flex items-center gap-4  border border-white/10 group/feature shadow-sm hover:shadow-lg  p-6 rounded-xl",
                  children: [
                    u.jsx(ta, { className: "text-blue-400" }),
                    u.jsx("p", {
                      className: "text-gray-300 text-sm md:text-lg",
                      children: r,
                    }),
                  ],
                },
                d,
              ),
            ),
          }),
        ],
      }),
    });
  },
  Em = () => {
    const c = [
      "No extra fees at any stage",
      "No time limit or expiry",
      "No restrictions on number of times",
      "Career support even after years",
      "Rare benefit not offered by most institutes",
    ];
    return u.jsx("section", {
      className: "py-10 bg-white ",
      children: u.jsxs("div", {
        className: "max-w-5xl mx-auto px-6 text-center",
        children: [
          u.jsxs("h1", {
            className: "text-2xl md:text-4xl lg:text-6xl font-bold mb-10",
            children: [
              "Why This Benefit is ",
              u.jsx("span", { className: "text-blue-600", children: "Unique" }),
            ],
          }),
          u.jsx("div", {
            className: "grid sm:grid-cols-2 gap-6 max-w-4xl mx-auto ",
            children: c.map((r, d) =>
              u.jsxs(
                "div",
                {
                  className: "flex items-center gap-5",
                  children: [
                    u.jsx(Oo, { className: "text-blue-600" }),
                    u.jsx("p", {
                      className: "text-gray-700 text-sm md:text-xl",
                      children: r,
                    }),
                  ],
                },
                d,
              ),
            ),
          }),
        ],
      }),
    });
  },
  Mm = () =>
    u.jsxs("section", {
      className:
        "py-10 text-white text-center p-6",
      children: [
        u.jsxs("h1", {
          className: "text-2xl md:text-4xl lg:text-6xl  font-bold mb-6",
          children: [
            "",
            u.jsx("span", { className: "text-blue-500", children: "You Are Never Alone in Your Career" }),
          ],
        }),
        u.jsx("p", {
          className: "text-gray-400 max-w-3xl mx-auto mb-8 text-sm md:text-lg",
          children:
            "When you join Techyvibez Academy, you gain more than skills — you gain lifetime career support.",
        }),
        u.jsx("button", {
          className:
            " bg-blue-500 border border-white/10 backdrop-blur-md rounded-lg hover:bg-gray-900 cursor-pointer text-sm md:text-lg px-2 py-1",
          children: u.jsx("a", {
            href: "tel:+919187337635",
            children: "Talk to Our Career Experts",
          }),
        }),
      ],
    }),
  Tm = () => {
    const c = [
      "/images/tcs.webp",
      "/images/infosys.webp",
      "/images/wipro.webp",
      "/images/hcl.webp",
      "/images/accenture.webp",
      "/images/cognizant.webp",
      "/images/capgemini.webp",
      "/images/microsoft.webp",
      "/images/amazon.webp",
      "/images/apple.webp",
      "/images/meta.webp",
      "/images/oracle.webp",
      "/images/visa.webp",
      "/images/uber.webp",
      "/images/ola.webp",
      "/images/mynthra.webp",
      "/images/teleperformance.webp",
      "/images/ibm.webp",
      "/images/blinkit.webp",
      "/images/jio.png",
    ];
    return u.jsxs("section", {
      className: "py-10 bg-white p-6",
      children: [
        u.jsxs("h1", {
          className:
            "text-center text-2xl md:text-4xl lg:text-6xl font-semibold mb-10 font-red_rose",
          children: [
            "Building Success with leading ",
            u.jsx("span", { className: "text-blue-500", children: "Brands" }),
          ],
        }),
        u.jsxs("div", {
          className: "relative overflow-hidden max-w-7xl mx-auto",
          children: [
            u.jsx("div", {
              className:
                "absolute left-0 top-0 h-full w-24 bg-linear-to-r from-white to-transparent z-10",
            }),
            u.jsx("div", {
              className:
                "absolute right-0 top-0 h-full w-24 bg-linear-to-l from-white to-transparent z-10",
            }),
            u.jsx("div", {
              className: "flex w-max gap-6 logo-track",
              children: c
                .concat(c)
                .map((r, d) =>
                  u.jsx(
                    "div",
                    {
                      className:
                        "min-w-45 h-22.5 flex items-center justify-center",
                      children: u.jsx("img", {
                        src: r,
                        alt: "brand",
                        className: "max-h-20 object-cover",
                      }),
                    },
                    d,
                  ),
                ),
            }),
          ],
        }),
      ],
    });
  },
  Am = () =>
    u.jsxs("div", {
      children: [
        u.jsx(Sm, {}),
        u.jsx(Nm, {}),
        u.jsx(zm, {}),
        u.jsx(wm, {}),
        u.jsx(Em, {}),
        u.jsx(Tm, {}),
        u.jsx(Mm, {}),
      ],
    });
class Qn {
  constructor(r = 0, d = "Network Error") {
    ((this.status = r), (this.text = d));
  }
}
const _m = () => {
  if (!(typeof localStorage > "u"))
    return {
      get: (c) => Promise.resolve(localStorage.getItem(c)),
      set: (c, r) => Promise.resolve(localStorage.setItem(c, r)),
      remove: (c) => Promise.resolve(localStorage.removeItem(c)),
    };
},
  Je = {
    origin: "https://api.emailjs.com",
    blockHeadless: !1,
    storageProvider: _m(),
  },
  n0 = (c) =>
    c
      ? typeof c == "string"
        ? { publicKey: c }
        : c.toString() === "[object Object]"
          ? c
          : {}
      : {},
  Cm = (c, r = "https://api.emailjs.com") => {
    if (!c) return;
    const d = n0(c);
    ((Je.publicKey = d.publicKey),
      (Je.blockHeadless = d.blockHeadless),
      (Je.storageProvider = d.storageProvider),
      (Je.blockList = d.blockList),
      (Je.limitRate = d.limitRate),
      (Je.origin = d.origin || r));
  },
  uf = async (c, r, d = {}) => {
    const o = await fetch(Je.origin + c, {
      method: "POST",
      headers: d,
      body: r,
    }),
      m = await o.text(),
      p = new Qn(o.status, m);
    if (o.ok) return p;
    throw p;
  },
  cf = (c, r, d) => {
    if (!c || typeof c != "string")
      throw "The public key is required. Visit https://dashboard.emailjs.com/admin/account";
    if (!r || typeof r != "string")
      throw "The service ID is required. Visit https://dashboard.emailjs.com/admin";
    if (!d || typeof d != "string")
      throw "The template ID is required. Visit https://dashboard.emailjs.com/admin/templates";
  },
  Rm = (c) => {
    if (c && c.toString() !== "[object Object]")
      throw "The template params have to be the object. Visit https://www.emailjs.com/docs/sdk/send/";
  },
  sf = (c) => c.webdriver || !c.languages || c.languages.length === 0,
  rf = () => new Qn(451, "Unavailable For Headless Browser"),
  Om = (c, r) => {
    if (!Array.isArray(c)) throw "The BlockList list has to be an array";
    if (typeof r != "string")
      throw "The BlockList watchVariable has to be a string";
  },
  Dm = (c) => !c.list?.length || !c.watchVariable,
  Hm = (c, r) => (c instanceof FormData ? c.get(r) : c[r]),
  of = (c, r) => {
    if (Dm(c)) return !1;
    Om(c.list, c.watchVariable);
    const d = Hm(r, c.watchVariable);
    return typeof d != "string" ? !1 : c.list.includes(d);
  },
  ff = () => new Qn(403, "Forbidden"),
  Um = (c, r) => {
    if (typeof c != "number" || c < 0)
      throw "The LimitRate throttle has to be a positive number";
    if (r && typeof r != "string")
      throw "The LimitRate ID has to be a non-empty string";
  },
  qm = async (c, r, d) => {
    const o = Number((await d.get(c)) || 0);
    return r - Date.now() + o;
  },
  df = async (c, r, d) => {
    if (!r.throttle || !d) return !1;
    Um(r.throttle, r.id);
    const o = r.id || c;
    return (await qm(o, r.throttle, d)) > 0
      ? !0
      : (await d.set(o, Date.now().toString()), !1);
  },
  mf = () => new Qn(429, "Too Many Requests"),
  Bm = async (c, r, d, o) => {
    const m = n0(o),
      p = m.publicKey || Je.publicKey,
      b = m.blockHeadless || Je.blockHeadless,
      T = m.storageProvider || Je.storageProvider,
      j = { ...Je.blockList, ...m.blockList },
      g = { ...Je.limitRate, ...m.limitRate };
    return b && sf(navigator)
      ? Promise.reject(rf())
      : (cf(p, c, r),
        Rm(d),
        d && of(j, d)
          ? Promise.reject(ff())
          : (await df(location.pathname, g, T))
            ? Promise.reject(mf())
            : uf(
              "/api/v1.0/email/send",
              JSON.stringify({
                lib_version: "4.4.1",
                user_id: p,
                service_id: c,
                template_id: r,
                template_params: d,
              }),
              { "Content-type": "application/json" },
            ));
  },
  Lm = (c) => {
    if (!c || c.nodeName !== "FORM")
      throw "The 3rd parameter is expected to be the HTML form element or the style selector of the form";
  },
  Vm = (c) => (typeof c == "string" ? document.querySelector(c) : c),
  Ym = async (c, r, d, o) => {
    const m = n0(o),
      p = m.publicKey || Je.publicKey,
      b = m.blockHeadless || Je.blockHeadless,
      T = Je.storageProvider || m.storageProvider,
      j = { ...Je.blockList, ...m.blockList },
      g = { ...Je.limitRate, ...m.limitRate };
    if (b && sf(navigator)) return Promise.reject(rf());
    const C = Vm(d);
    (cf(p, c, r), Lm(C));
    const w = new FormData(C);
    return of(j, w)
      ? Promise.reject(ff())
      : (await df(location.pathname, g, T))
        ? Promise.reject(mf())
        : (w.append("lib_version", "4.4.1"),
          w.append("service_id", c),
          w.append("template_id", r),
          w.append("user_id", p),
          uf("/api/v1.0/email/send-form", w));
  },
  hf = { init: Cm, send: Bm, sendForm: Ym, EmailJSResponseStatus: Qn },
  km = () => {
    const c = M.useRef(),
      r = (d) => {
        (d.preventDefault(),
          hf
            .sendForm(
              "service_cnp7jg9",
              "template_98t9ng9",
              c.current,
              "iiuxOZLUxTCOpdxHP",
            )
            .then(() => {
              (alert("Message sent successfully 🚀"), d.target.reset());
            })
            .catch(() => {
              alert("Something went wrong ❌");
            }));
      };
    return u.jsx("section", {
      className:
        "min-h-screen text-white py-24 p-6",
      children: u.jsxs("div", {
        className: "max-w-7xl mx-auto",
        children: [
          u.jsxs("div", {
            className: "text-center mb-10 flex items-center flex-col",
            children: [
              u.jsxs("h1", {
                className:
                  "text-2xl md:text-4xl lg:text-6xl font-bold mb-4 font-red_rose",
                children: [
                  "",
                  u.jsx("span", {
                    className: "text-blue-500",
                    children: "Let’s Connect",
                  }),
                ],
              }),
              u.jsx("p", {
                className: "text-lg text-gray-400 md:text-xl mb-3 font-medium font-poppins",
                children: "We look forward to hearing from you",
              }),
              u.jsx("p", {
                className:
                  "bg-blue-500 border border-white/10 px-2 text-center py-1 w-fit rounded-full text-sm md:text-lg",
                children: "Our academy branches and teams operate worldwide.",
              }),
            ],
          }),
          u.jsx("div", {
            children: u.jsx("img", {
              src: "/images/map.webp",
              alt: "World Map",
              className:
                "mx-auto bg-blue-100 mt-10 opacity-90 md:max-w-2xl w-full object-contain",
            }),
          }),
          u.jsxs("div", {
            className:
              "bg-blue-500 py-1 px-2 flex items-center justify-center md:gap-5 gap-2 rounded-2xl max-w-5xl mx-auto my-10",
            children: [
              u.jsx(T5, { className: "h-15 w-15 text-blue-500" }),
              u.jsx("p", {
                className: "text-white/70 text-sm md:text-lg",
                children:
                  "Have questions about courses, internships, or career support? Our team is here to help you.",
              }),
            ],
          }),
          u.jsxs("div", {
            className: "grid grid-cols-1 lg:grid-cols-2 gap-14",
            children: [
              u.jsxs("div", {
                className: "space-y-6",
                children: [
                  u.jsxs("div", {
                    className:
                      "bg-white border border-white-600 rounded-2xl shadow-md p-8 hover:bg-white/80 transition duration-300 space-y-3",
                    children: [
                      u.jsx(Vn, { className: "text-blue-500" }),
                      u.jsxs("div", {
                        children: [
                          u.jsx("p", { className: "text-blue-500 font-bold", children: "Phone" }),
                          u.jsxs("p", {
                            className: "text-gray-400",
                            children: [
                              "+91 ",
                              u.jsx("span", {
                                className: "tracking-wider",
                                children: "9187337635",
                              }),
                              " ",
                            ],
                          }),
                        ],
                      }),
                    ],
                  }),
                  u.jsxs("div", {
                    className:
                      "bg-white border border-white-600 rounded-2xl shadow-md p-8 hover:bg-white/80 transition duration-300 space-y-3",
                    children: [
                      u.jsx(Ic, {
                        className: "text-blue-500 h-10 w-10 hidden md:block",
                      }),
                      u.jsx("div", {
                        children: u.jsxs("ul", {
                          children: [
                            u.jsx("p", {
                              className: "text-blue-500 font-bold",
                              children: "Email",
                            }),
                            u.jsx("p", {
                              className: "text-gray-400",
                              children: "info@techyvibezacademy.com",
                            }),
                            u.jsx("p", {
                              className: "text-gray-400",
                              children: "Support@techyvibezacademy.com",
                            }),
                            u.jsx("p", {
                              className: "text-gray-400",
                              children:
                                "Helpdeskstudents@techyvibezacademy.com",
                            }),
                            u.jsx("p", {
                              className: "text-gray-400",
                              children: "Career@techyvibezacademy.com",
                            }),
                          ],
                        }),
                      }),
                    ],
                  }),
                  u.jsxs("div", {
                    className:
                      "bg-white border border-white-600 rounded-2xl shadow-md p-8 hover:bg-white/80 transition duration-300 space-y-3",
                    children: [
                      u.jsx(_o, { className: "text-blue-500 hidden md:block" }),
                      u.jsxs("div", {
                        children: [
                          u.jsx("p", {
                            className: "text-blue-500 font-bold",
                            children: "Location",
                          }),
                          u.jsx("p", {
                            className: "text-gray-400",
                            children:
                              "Govinda Chetty Colony, Vasanth Nagar, Bengaluru, Karnataka-560051.",
                          }),
                        ],
                      }),
                    ],
                  }),
                  u.jsx("p", {
                    className: "text-sm text-center text-gray-400",
                    children: "⏱ We usually respond within 24 hours",
                  }),
                ],
              }),
              u.jsxs("form", {
                ref: c,
                onSubmit: r,
                className:
                  "bg-white border border-white-600 rounded-2xl shadow-md p-8 hover:bg-white/80 transition duration-300 space-y-3 ",
                children: [
                  u.jsx("h2", {
                    className: "text-2xl text-center text-blue-500 font-bold mb-4",
                    children: "Send us a Message",
                  }),
                  u.jsx("input", {
                    type: "text",
                    name: "fullName",
                    placeholder: "Full Name",
                    required: !0,
                    className:
                      "w-full bg-blue/40 border border-white/10 rounded-lg px-4 py-3 outline-none focus:border-blue-500",
                  }),
                  u.jsx("input", {
                    type: "text",
                    name: "lastName",
                    placeholder: "Last Name",
                    required: !0,
                    className:
                      "w-full bg-blue/40 border border-white/10 rounded-lg px-4 py-3 outline-none focus:border-blue-500",
                  }),
                  u.jsx("input", {
                    type: "email",
                    name: "email",
                    placeholder: "Your Email Id",
                    required: !0,
                    className:
                      "w-full bg-blue/40 border border-white/10 rounded-lg px-4 py-3 outline-none focus:border-blue-500",
                  }),
                  u.jsx("input", {
                    type: "text",
                    name: "phone",
                    placeholder: "Phone Number",
                    className:
                      "w-full bg-blue/40 border border-white/10 rounded-lg px-4 py-3 outline-none focus:border-blue-500",
                  }),
                  u.jsx("textarea", {
                    name: "message",
                    rows: "4",
                    placeholder: "Your Message",
                    required: !0,
                    className:
                      "w-full bg-blue/40 border border-white/10 rounded-lg px-4 py-3 outline-none focus:border-blue-500",
                  }),
                  u.jsxs("button", {
                    type: "submit",
                    className:
                      "w-full flex items-center justify-center gap-2 bg-blue-600 hover:bg-blue-700 transition py-3 rounded-lg font-semibold",
                    children: ["Send Message ", u.jsx(Ro, { size: 18 })],
                  }),
                ],
              }),
            ],
          }),
        ],
      }),
    });
  },
  Gm = () => {
    const c = M.useRef(),
      r = (d) => {
        (d.preventDefault(),
          hf
            .sendForm(
              "service_cnp7jg9",
              "template_neijdxl",
              c.current,
              "iiuxOZLUxTCOpdxHP",
            )
            .then(() => {
              (alert("Enrollment request submitted 🚀"), d.target.reset());
            })
            .catch(() => {
              alert("Something went wrong ❌");
            }));
      };
    return u.jsx("section", {
      className:
        "min-h-screen bg-linear-to-br from-black via-[#050B1F] to-black text-white py-24 px-6",
      children: u.jsxs("div", {
        className: "max-w-5xl mx-auto",
        children: [
          u.jsxs("div", {
            className: "text-center mb-14",
            children: [
              u.jsxs("h1", {
                className:
                  "text-4xl md:text-5xl font-bold mb-4 font-red_rose  ",
                children: [
                  "Enroll ",
                  u.jsx("span", {
                    className: "text-blue-500",
                    children: "Now",
                  }),
                ],
              }),
              u.jsx("p", {
                className: "text-white/70 max-w-xl mx-auto",
                children:
                  "Take the first step toward a job-ready career with Techyvibez Academy",
              }),
            ],
          }),
          u.jsxs("form", {
            ref: c,
            onSubmit: r,
            className:
              "bg-white/5 border border-white/10 rounded-2xl p-5 space-y-6",
            children: [
              u.jsxs("div", {
                className: "grid md:grid-cols-2 gap-6",
                children: [
                  u.jsx("input", {
                    type: "text",
                    name: "name",
                    placeholder: "Full Name",
                    required: !0,
                    className:
                      "border border-white/10 px-2 py-1 outline-none rounded-md max-w-72 md:max-w-full",
                  }),
                  u.jsx("input", {
                    type: "email",
                    name: "email",
                    placeholder: "Email Address",
                    required: !0,
                    className:
                      "border border-white/10 px-2 py-1 outline-none rounded-md max-w-72 md:max-w-full",
                  }),
                  u.jsx("input", {
                    type: "text",
                    name: "phone",
                    placeholder: "Phone Number",
                    required: !0,
                    className:
                      "border border-white/10 px-2 py-1 outline-none rounded-md max-w-72 md:max-w-full",
                  }),
                  u.jsxs("select", {
                    name: "programType",
                    required: !0,
                    className:
                      "border border-white/10 px-2 py-1 outline-none rounded-md max-w-72 md:max-w-full",
                    children: [
                      u.jsx("option", {
                        value: "",
                        className: "text-black",
                        children: "Select Program Type",
                      }),
                      u.jsx("option", {
                        value: "Course",
                        className: "text-black",
                        children: "Course",
                      }),
                      u.jsx("option", {
                        value: "Internship",
                        className: "text-black",
                        children: "Internship",
                      }),
                    ],
                  }),
                  u.jsxs("select", {
                    name: "course",
                    required: !0,
                    className:
                      "border border-white/10 px-2 py-1 outline-none rounded-md max-w-72 md:max-w-full",
                    children: [
                      u.jsx("option", {
                        value: "",
                        className: "text-black",
                        children: "Select Course",
                      }),
                      nf.map((d, o) =>
                        u.jsx(
                          "option",
                          {
                            value: d.title,
                            className: "text-black",
                            children: d.title,
                          },
                          o,
                        ),
                      ),
                    ],
                  }),
                  u.jsxs("select", {
                    name: "mode",
                    required: !0,
                    className:
                      "border border-white/10 px-2 py-1 outline-none rounded-md max-w-72 md:max-w-full",
                    children: [
                      u.jsx("option", {
                        value: "",
                        className: "text-black",
                        children: "Preferred Mode",
                      }),
                      u.jsx("option", {
                        value: "Online",
                        className: "text-black",
                        children: "Online",
                      }),
                      u.jsx("option", {
                        value: "Offline",
                        className: "text-black",
                        children: "Offline",
                      }),
                    ],
                  }),
                ],
              }),
              u.jsx("textarea", {
                name: "message",
                rows: "4",
                placeholder: "Any specific requirement or question?",
                className:
                  "border border-white/10 px-2 py-1 outline-none rounded-md w-full",
              }),
              u.jsxs("button", {
                type: "submit",
                className:
                  "w-full flex items-center justify-center gap-2 bg-blue-600 hover:bg-blue-700 transition py-3 rounded-lg font-semibold",
                children: ["Submit Enrollment ", u.jsx(Ro, { size: 18 })],
              }),
              u.jsx("p", {
                className: "text-xs text-center text-white/60",
                children: "📞 Our counsellor will contact you within 24 hours",
              }),
            ],
          }),
        ],
      }),
    });
  },
  Xm = () => {
    const { pathname: c } = sl();
    return (
      M.useEffect(() => {
        window.scrollTo({ top: 0, left: 0, behavior: "smooth" });
      }, [c]),
      null
    );
  },
  Qm = () =>
    u.jsxs(u.Fragment, {
      children: [
        u.jsx(Yd, {}),
        u.jsxs("div", {
          className: "",
          children: [
            u.jsx(Xm, {}),
            u.jsxs(cd, {
              children: [
                u.jsx(Dl, { path: "/", element: u.jsx(Wd, {}) }),
                u.jsx(Dl, { path: "/about", element: u.jsx(rm, {}) }),
                u.jsx(Dl, { path: "/courses", element: u.jsx(mm, {}) }),
                u.jsx(Dl, { path: "/internships", element: u.jsx(jm, {}) }),
                u.jsx(Dl, { path: "/career", element: u.jsx(Am, {}) }),
                u.jsx(Dl, { path: "/contact", element: u.jsx(km, {}) }),
                u.jsx(Dl, { path: "/enroll-now", element: u.jsx(Gm, {}) }),
              ],
            }),
          ],
        }),
        u.jsx(em, {}),
      ],
    });
K3.createRoot(document.getElementById("root")).render(
  u.jsx(M.StrictMode, { children: u.jsx(Cd, { children: u.jsx(Qm, {}) }) }),
);
