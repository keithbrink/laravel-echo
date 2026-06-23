var Echo = (function () {
  'use strict';

  function _assertThisInitialized(e) {
    if (void 0 === e) throw new ReferenceError("this hasn't been initialised - super() hasn't been called");
    return e;
  }
  function asyncGeneratorStep(n, t, e, r, o, a, c) {
    try {
      var i = n[a](c),
        u = i.value;
    } catch (n) {
      return void e(n);
    }
    i.done ? t(u) : Promise.resolve(u).then(r, o);
  }
  function _asyncToGenerator(n) {
    return function () {
      var t = this,
        e = arguments;
      return new Promise(function (r, o) {
        var a = n.apply(t, e);
        function _next(n) {
          asyncGeneratorStep(a, r, o, _next, _throw, "next", n);
        }
        function _throw(n) {
          asyncGeneratorStep(a, r, o, _next, _throw, "throw", n);
        }
        _next(void 0);
      });
    };
  }
  function _callSuper(t, o, e) {
    return o = _getPrototypeOf(o), _possibleConstructorReturn(t, _isNativeReflectConstruct() ? Reflect.construct(o, e || [], _getPrototypeOf(t).constructor) : o.apply(t, e));
  }
  function _classCallCheck(a, n) {
    if (!(a instanceof n)) throw new TypeError("Cannot call a class as a function");
  }
  function _defineProperties(e, r) {
    for (var t = 0; t < r.length; t++) {
      var o = r[t];
      o.enumerable = o.enumerable || !1, o.configurable = !0, "value" in o && (o.writable = !0), Object.defineProperty(e, _toPropertyKey(o.key), o);
    }
  }
  function _createClass(e, r, t) {
    return r && _defineProperties(e.prototype, r), t && _defineProperties(e, t), Object.defineProperty(e, "prototype", {
      writable: !1
    }), e;
  }
  function _defineProperty(e, r, t) {
    return (r = _toPropertyKey(r)) in e ? Object.defineProperty(e, r, {
      value: t,
      enumerable: !0,
      configurable: !0,
      writable: !0
    }) : e[r] = t, e;
  }
  function _extends() {
    return _extends = Object.assign ? Object.assign.bind() : function (n) {
      for (var e = 1; e < arguments.length; e++) {
        var t = arguments[e];
        for (var r in t) ({}).hasOwnProperty.call(t, r) && (n[r] = t[r]);
      }
      return n;
    }, _extends.apply(null, arguments);
  }
  function _get() {
    return _get = "undefined" != typeof Reflect && Reflect.get ? Reflect.get.bind() : function (e, t, r) {
      var p = _superPropBase(e, t);
      if (p) {
        var n = Object.getOwnPropertyDescriptor(p, t);
        return n.get ? n.get.call(arguments.length < 3 ? e : r) : n.value;
      }
    }, _get.apply(null, arguments);
  }
  function _getPrototypeOf(t) {
    return _getPrototypeOf = Object.setPrototypeOf ? Object.getPrototypeOf.bind() : function (t) {
      return t.__proto__ || Object.getPrototypeOf(t);
    }, _getPrototypeOf(t);
  }
  function _inherits(t, e) {
    if ("function" != typeof e && null !== e) throw new TypeError("Super expression must either be null or a function");
    t.prototype = Object.create(e && e.prototype, {
      constructor: {
        value: t,
        writable: !0,
        configurable: !0
      }
    }), Object.defineProperty(t, "prototype", {
      writable: !1
    }), e && _setPrototypeOf(t, e);
  }
  function _isNativeReflectConstruct() {
    try {
      var t = !Boolean.prototype.valueOf.call(Reflect.construct(Boolean, [], function () {}));
    } catch (t) {}
    return (_isNativeReflectConstruct = function () {
      return !!t;
    })();
  }
  function ownKeys(e, r) {
    var t = Object.keys(e);
    if (Object.getOwnPropertySymbols) {
      var o = Object.getOwnPropertySymbols(e);
      r && (o = o.filter(function (r) {
        return Object.getOwnPropertyDescriptor(e, r).enumerable;
      })), t.push.apply(t, o);
    }
    return t;
  }
  function _objectSpread2(e) {
    for (var r = 1; r < arguments.length; r++) {
      var t = null != arguments[r] ? arguments[r] : {};
      r % 2 ? ownKeys(Object(t), !0).forEach(function (r) {
        _defineProperty(e, r, t[r]);
      }) : Object.getOwnPropertyDescriptors ? Object.defineProperties(e, Object.getOwnPropertyDescriptors(t)) : ownKeys(Object(t)).forEach(function (r) {
        Object.defineProperty(e, r, Object.getOwnPropertyDescriptor(t, r));
      });
    }
    return e;
  }
  function _objectWithoutProperties(e, t) {
    if (null == e) return {};
    var o,
      r,
      i = _objectWithoutPropertiesLoose(e, t);
    if (Object.getOwnPropertySymbols) {
      var n = Object.getOwnPropertySymbols(e);
      for (r = 0; r < n.length; r++) o = n[r], -1 === t.indexOf(o) && {}.propertyIsEnumerable.call(e, o) && (i[o] = e[o]);
    }
    return i;
  }
  function _objectWithoutPropertiesLoose(r, e) {
    if (null == r) return {};
    var t = {};
    for (var n in r) if ({}.hasOwnProperty.call(r, n)) {
      if (-1 !== e.indexOf(n)) continue;
      t[n] = r[n];
    }
    return t;
  }
  function _possibleConstructorReturn(t, e) {
    if (e && ("object" == typeof e || "function" == typeof e)) return e;
    if (void 0 !== e) throw new TypeError("Derived constructors may only return object or undefined");
    return _assertThisInitialized(t);
  }
  function _regenerator() {
    /*! regenerator-runtime -- Copyright (c) 2014-present, Facebook, Inc. -- license (MIT): https://github.com/babel/babel/blob/main/packages/babel-helpers/LICENSE */
    var e,
      t,
      r = "function" == typeof Symbol ? Symbol : {},
      n = r.iterator || "@@iterator",
      o = r.toStringTag || "@@toStringTag";
    function i(r, n, o, i) {
      var c = n && n.prototype instanceof Generator ? n : Generator,
        u = Object.create(c.prototype);
      return _regeneratorDefine(u, "_invoke", function (r, n, o) {
        var i,
          c,
          u,
          f = 0,
          p = o || [],
          y = !1,
          G = {
            p: 0,
            n: 0,
            v: e,
            a: d,
            f: d.bind(e, 4),
            d: function (t, r) {
              return i = t, c = 0, u = e, G.n = r, a;
            }
          };
        function d(r, n) {
          for (c = r, u = n, t = 0; !y && f && !o && t < p.length; t++) {
            var o,
              i = p[t],
              d = G.p,
              l = i[2];
            r > 3 ? (o = l === n) && (u = i[(c = i[4]) ? 5 : (c = 3, 3)], i[4] = i[5] = e) : i[0] <= d && ((o = r < 2 && d < i[1]) ? (c = 0, G.v = n, G.n = i[1]) : d < l && (o = r < 3 || i[0] > n || n > l) && (i[4] = r, i[5] = n, G.n = l, c = 0));
          }
          if (o || r > 1) return a;
          throw y = !0, n;
        }
        return function (o, p, l) {
          if (f > 1) throw TypeError("Generator is already running");
          for (y && 1 === p && d(p, l), c = p, u = l; (t = c < 2 ? e : u) || !y;) {
            i || (c ? c < 3 ? (c > 1 && (G.n = -1), d(c, u)) : G.n = u : G.v = u);
            try {
              if (f = 2, i) {
                if (c || (o = "next"), t = i[o]) {
                  if (!(t = t.call(i, u))) throw TypeError("iterator result is not an object");
                  if (!t.done) return t;
                  u = t.value, c < 2 && (c = 0);
                } else 1 === c && (t = i.return) && t.call(i), c < 2 && (u = TypeError("The iterator does not provide a '" + o + "' method"), c = 1);
                i = e;
              } else if ((t = (y = G.n < 0) ? u : r.call(n, G)) !== a) break;
            } catch (t) {
              i = e, c = 1, u = t;
            } finally {
              f = 1;
            }
          }
          return {
            value: t,
            done: y
          };
        };
      }(r, o, i), !0), u;
    }
    var a = {};
    function Generator() {}
    function GeneratorFunction() {}
    function GeneratorFunctionPrototype() {}
    t = Object.getPrototypeOf;
    var c = [][n] ? t(t([][n]())) : (_regeneratorDefine(t = {}, n, function () {
        return this;
      }), t),
      u = GeneratorFunctionPrototype.prototype = Generator.prototype = Object.create(c);
    function f(e) {
      return Object.setPrototypeOf ? Object.setPrototypeOf(e, GeneratorFunctionPrototype) : (e.__proto__ = GeneratorFunctionPrototype, _regeneratorDefine(e, o, "GeneratorFunction")), e.prototype = Object.create(u), e;
    }
    return GeneratorFunction.prototype = GeneratorFunctionPrototype, _regeneratorDefine(u, "constructor", GeneratorFunctionPrototype), _regeneratorDefine(GeneratorFunctionPrototype, "constructor", GeneratorFunction), GeneratorFunction.displayName = "GeneratorFunction", _regeneratorDefine(GeneratorFunctionPrototype, o, "GeneratorFunction"), _regeneratorDefine(u), _regeneratorDefine(u, o, "Generator"), _regeneratorDefine(u, n, function () {
      return this;
    }), _regeneratorDefine(u, "toString", function () {
      return "[object Generator]";
    }), (_regenerator = function () {
      return {
        w: i,
        m: f
      };
    })();
  }
  function _regeneratorDefine(e, r, n, t) {
    var i = Object.defineProperty;
    try {
      i({}, "", {});
    } catch (e) {
      i = 0;
    }
    _regeneratorDefine = function (e, r, n, t) {
      function o(r, n) {
        _regeneratorDefine(e, r, function (e) {
          return this._invoke(r, n, e);
        });
      }
      r ? i ? i(e, r, {
        value: n,
        enumerable: !t,
        configurable: !t,
        writable: !t
      }) : e[r] = n : (o("next", 0), o("throw", 1), o("return", 2));
    }, _regeneratorDefine(e, r, n, t);
  }
  function _setPrototypeOf(t, e) {
    return _setPrototypeOf = Object.setPrototypeOf ? Object.setPrototypeOf.bind() : function (t, e) {
      return t.__proto__ = e, t;
    }, _setPrototypeOf(t, e);
  }
  function _superPropBase(t, o) {
    for (; !{}.hasOwnProperty.call(t, o) && null !== (t = _getPrototypeOf(t)););
    return t;
  }
  function _superPropGet(t, o, e, r) {
    var p = _get(_getPrototypeOf(1 & r ? t.prototype : t), o, e);
    return 2 & r && "function" == typeof p ? function (t) {
      return p.apply(e, t);
    } : p;
  }
  function _toPrimitive(t, r) {
    if ("object" != typeof t || !t) return t;
    var e = t[Symbol.toPrimitive];
    if (void 0 !== e) {
      var i = e.call(t, r || "default");
      if ("object" != typeof i) return i;
      throw new TypeError("@@toPrimitive must return a primitive value.");
    }
    return ("string" === r ? String : Number)(t);
  }
  function _toPropertyKey(t) {
    var i = _toPrimitive(t, "string");
    return "symbol" == typeof i ? i : i + "";
  }
  function _typeof(o) {
    "@babel/helpers - typeof";

    return _typeof = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function (o) {
      return typeof o;
    } : function (o) {
      return o && "function" == typeof Symbol && o.constructor === Symbol && o !== Symbol.prototype ? "symbol" : typeof o;
    }, _typeof(o);
  }

  var Connector = /*#__PURE__*/function () {
    /**
     * Connector options.
     */

    /**
     * Create a new class instance.
     */
    function Connector(options) {
      _classCallCheck(this, Connector);
      /**
       * Default connector options.
       */
      _defineProperty(this, "_defaultOptions", {
        auth: {
          headers: {}
        },
        authEndpoint: '/broadcasting/auth',
        userAuthentication: {
          endpoint: '/broadcasting/user-auth',
          headers: {}
        },
        broadcaster: 'pusher',
        csrfToken: null,
        bearerToken: null,
        host: null,
        key: null,
        namespace: 'App.Events'
      });
      this.setOptions(options);
      this.connect();
    }

    /**
     * Merge the custom options with the defaults.
     */
    return _createClass(Connector, [{
      key: "setOptions",
      value: function setOptions(options) {
        this.options = _extends(this._defaultOptions, options);
        var token = this.csrfToken();
        if (token) {
          this.options.auth.headers['X-CSRF-TOKEN'] = token;
          this.options.userAuthentication.headers['X-CSRF-TOKEN'] = token;
        }
        token = this.options.bearerToken;
        if (token) {
          this.options.auth.headers['Authorization'] = 'Bearer ' + token;
          this.options.userAuthentication.headers['Authorization'] = 'Bearer ' + token;
        }
        return options;
      }

      /**
       * Extract the CSRF token from the page.
       */
    }, {
      key: "csrfToken",
      value: function csrfToken() {
        var selector;
        if (typeof window !== 'undefined' && window['Laravel'] && window['Laravel'].csrfToken) {
          return window['Laravel'].csrfToken;
        } else if (this.options.csrfToken) {
          return this.options.csrfToken;
        } else if (typeof document !== 'undefined' && typeof document.querySelector === 'function' && (selector = document.querySelector('meta[name="csrf-token"]'))) {
          return selector.getAttribute('content');
        }
        return null;
      }

      /**
       * Create a fresh connection.
       */
    }]);
  }();

  /**
   * This class represents a basic channel.
   */
  var Channel = /*#__PURE__*/function () {
    function Channel() {
      _classCallCheck(this, Channel);
    }
    return _createClass(Channel, [{
      key: "listenForWhisper",
      value:
      /**
       * Listen for a whisper event on the channel instance.
       */
      function listenForWhisper(event, callback) {
        return this.listen('.client-' + event, callback);
      }

      /**
       * Listen for an event on the channel instance.
       */
    }, {
      key: "notification",
      value: function notification(callback) {
        return this.listen('.Illuminate\\Notifications\\Events\\BroadcastNotificationCreated', callback);
      }

      /**
       * Stop listening to an event on the channel instance.
       */
    }, {
      key: "stopListeningForWhisper",
      value:
      /**
       * Stop listening for a whisper event on the channel instance.
       */
      function stopListeningForWhisper(event, callback) {
        return this.stopListening('.client-' + event, callback);
      }

      /**
       * Register a callback to be called anytime a subscription succeeds.
       */
    }]);
  }();

  /**
   * Event name formatter
   */
  var EventFormatter = /*#__PURE__*/function () {
    /**
     * Create a new class instance.
     */
    function EventFormatter(namespace) {
      _classCallCheck(this, EventFormatter);
      this.namespace = namespace;
    } //

    /**
     * Format the given event name.
     */
    return _createClass(EventFormatter, [{
      key: "format",
      value: function format(event) {
        if (['.', '\\'].includes(event.charAt(0))) {
          return event.substring(1);
        } else if (this.namespace) {
          event = this.namespace + '.' + event;
        }
        return event.replace(/\./g, '\\');
      }

      /**
       * Set the event namespace.
       */
    }, {
      key: "setNamespace",
      value: function setNamespace(value) {
        this.namespace = value;
      }
    }]);
  }();

  var _excluded$1 = ["data"],
    _excluded2$1 = ["name", "data"];

  /**
   * This class represents an Ably channel.
   */
  var AblyChannel = /*#__PURE__*/function (_Channel) {
    /**
     * The Ably client instance.
     */

    /**
     * The name of the channel.
     */

    /**
     * Channel options.
     */

    /**
     * The event formatter.
     */

    /**
     * The subscription of the channel.
     */

    /**
     * An array containing all registered subscribed listeners.
     */

    /**
     * An array containing all registered error listeners.
     */

    /**
     * Channel event subscribe callbacks, maps callback to modified implementation.
     */

    /**
     * Create a new class instance.
     */
    function AblyChannel(ably, name, options) {
      var _this;
      var autoSubscribe = arguments.length > 3 && arguments[3] !== undefined ? arguments[3] : true;
      _classCallCheck(this, AblyChannel);
      _this = _callSuper(this, AblyChannel);
      _defineProperty(_this, "_alertErrorListeners", function (err) {
        if (err) {
          _this.errorListeners.forEach(function (listener) {
            return listener(err);
          });
        }
      });
      _this.name = name;
      _this.ably = ably;
      _this.options = options;
      _this.eventFormatter = new EventFormatter(_this.options.namespace);
      _this.subscribedListeners = [];
      _this.errorListeners = [];
      _this.channel = ably.channels.get(name);
      _this.callbacks = new Map();
      if (autoSubscribe) {
        _this.subscribe();
      }
      return _this;
    }

    /**
     * Subscribe to an Ably channel.
     */
    _inherits(AblyChannel, _Channel);
    return _createClass(AblyChannel, [{
      key: "subscribe",
      value: function subscribe() {
        var _this2 = this;
        this.channel.on(function (stateChange) {
          var previous = stateChange.previous,
            current = stateChange.current,
            reason = stateChange.reason;
          if (previous !== 'attached' && current == 'attached') {
            _this2.subscribedListeners.forEach(function (listener) {
              return listener();
            });
          } else if (reason) {
            _this2._alertErrorListeners(stateChange);
          }
        });
        this.channel.attach()["catch"](this._alertErrorListeners);
      }

      /**
       * Unsubscribe from an Ably channel, unregister all callbacks and finally detach the channel
       */
    }, {
      key: "unsubscribe",
      value: function unsubscribe() {
        this.channel.unsubscribe();
        this.callbacks.clear();
        this.unregisterError();
        this.unregisterSubscribed();
        this.channel.off();
        this.channel.detach()["catch"](this._alertErrorListeners);
      }

      /**
       * Listen for an event on the channel instance.
       */
    }, {
      key: "listen",
      value: function listen(event, callback) {
        this.callbacks.set(callback, function (_ref) {
          var data = _ref.data,
            metaData = _objectWithoutProperties(_ref, _excluded$1);
          return callback(data, metaData);
        });
        this.channel.subscribe(this.eventFormatter.format(event), this.callbacks.get(callback))["catch"](this._alertErrorListeners);
        return this;
      }

      /**
       * Listen for all events on the channel instance.
       */
    }, {
      key: "listenToAll",
      value: function listenToAll(callback) {
        var _this3 = this;
        this.callbacks.set(callback, function (_ref2) {
          var name = _ref2.name,
            data = _ref2.data,
            metaData = _objectWithoutProperties(_ref2, _excluded2$1);
          var namespace = _this3.options.namespace.replace(/\./g, '\\');
          var formattedEvent = name.startsWith(namespace) ? name.substring(namespace.length + 1) : '.' + name;
          callback(formattedEvent, data, metaData);
        });
        this.channel.subscribe(this.callbacks.get(callback))["catch"](this._alertErrorListeners);
        return this;
      }

      /**
       * Stop listening for an event on the channel instance.
       */
    }, {
      key: "stopListening",
      value: function stopListening(event, callback) {
        if (callback) {
          this.channel.unsubscribe(this.eventFormatter.format(event), this.callbacks.get(callback));
          this.callbacks["delete"](callback);
        } else {
          this.channel.unsubscribe(this.eventFormatter.format(event));
        }
        return this;
      }

      /**
       * Stop listening for all events on the channel instance.
       */
    }, {
      key: "stopListeningToAll",
      value: function stopListeningToAll(callback) {
        if (callback) {
          this.channel.unsubscribe(this.callbacks.get(callback));
          this.callbacks["delete"](callback);
        } else {
          this.channel.unsubscribe();
        }
        return this;
      }

      /**
       * Register a callback to be called anytime a subscription succeeds.
       */
    }, {
      key: "subscribed",
      value: function subscribed(callback) {
        this.subscribedListeners.push(callback);
        return this;
      }

      /**
       * Register a callback to be called anytime a subscription error occurs.
       */
    }, {
      key: "error",
      value: function error(callback) {
        this.errorListeners.push(callback);
        return this;
      }

      /**
       * Unregisters given error callback from the listeners.
       * @param callback
       * @returns AblyChannel
       */
    }, {
      key: "unregisterSubscribed",
      value: function unregisterSubscribed(callback) {
        if (callback) {
          this.subscribedListeners = this.subscribedListeners.filter(function (s) {
            return s != callback;
          });
        } else {
          this.subscribedListeners = [];
        }
        return this;
      }

      /**
       * Unregisters given error callback from the listeners.
       * @param callback
       * @returns AblyChannel
       */
    }, {
      key: "unregisterError",
      value: function unregisterError(callback) {
        if (callback) {
          this.errorListeners = this.errorListeners.filter(function (e) {
            return e != callback;
          });
        } else {
          this.errorListeners = [];
        }
        return this;
      }
    }]);
  }(Channel);

  var AblyPrivateChannel = /*#__PURE__*/function (_AblyChannel) {
    function AblyPrivateChannel(ably, name, options, auth) {
      var _this;
      _classCallCheck(this, AblyPrivateChannel);
      _this = _callSuper(this, AblyPrivateChannel, [ably, name, options, false]);
      _this.channel.on('failed', auth.onChannelFailed(_this));
      _this.subscribe();
      return _this;
    }
    /**
     * Send a whisper event to other clients in the channel.
     */
    _inherits(AblyPrivateChannel, _AblyChannel);
    return _createClass(AblyPrivateChannel, [{
      key: "whisper",
      value: function whisper(eventName, data, callback) {
        var _this2 = this;
        this.channel.publish("client-".concat(eventName), data).then(function () {
          return callback === null || callback === void 0 ? void 0 : callback(null);
        })["catch"](function (err) {
          return callback ? callback(err) : _this2._alertErrorListeners(err);
        });
        return this;
      }
    }]);
  }(AblyChannel);

  var _excluded = ["data"],
    _excluded2 = ["data"];
  /**
   * This class represents an Ably presence channel.
   */
  var AblyPresenceChannel = /*#__PURE__*/function (_AblyChannel) {
    function AblyPresenceChannel(ably, name, options, auth) {
      var _this;
      _classCallCheck(this, AblyPresenceChannel);
      _this = _callSuper(this, AblyPresenceChannel, [ably, name, options, false]);
      _this.channel.on('failed', auth.onChannelFailed(_this));
      _this.channel.on('attached', function () {
        return _this.enter(_this.presenceData, _this._alertErrorListeners);
      });
      _this.subscribe();
      return _this;
    }
    _inherits(AblyPresenceChannel, _AblyChannel);
    return _createClass(AblyPresenceChannel, [{
      key: "unsubscribe",
      value: function unsubscribe() {
        this.leave(this.presenceData, this._alertErrorListeners);
        this.channel.presence.unsubscribe();
        _superPropGet(AblyPresenceChannel, "unsubscribe", this, 3)([]);
      }

      /**
       * Register a callback to be called anytime the member list changes.
       */
    }, {
      key: "here",
      value: function here(callback) {
        var _this2 = this;
        this.channel.presence.subscribe(['enter', 'update', 'leave'], function () {
          return _this2.channel.presence.get().then(function (members) {
            return callback(members.map(function (_ref) {
              var data = _ref.data;
              return data;
            }), null);
          })["catch"](function (err) {
            return callback([], err);
          });
        })["catch"](this._alertErrorListeners);
        return this;
      }

      /**
       * Listen for someone joining the channel.
       */
    }, {
      key: "joining",
      value: function joining(callback) {
        this.channel.presence.subscribe(['enter', 'update'], function (_ref2) {
          var data = _ref2.data,
            metaData = _objectWithoutProperties(_ref2, _excluded);
          callback(data, metaData);
        })["catch"](this._alertErrorListeners);
        return this;
      }

      /**
       * Listen for someone leaving the channel.
       */
    }, {
      key: "leaving",
      value: function leaving(callback) {
        this.channel.presence.subscribe('leave', function (_ref3) {
          var data = _ref3.data,
            metaData = _objectWithoutProperties(_ref3, _excluded2);
          callback(data, metaData);
        })["catch"](this._alertErrorListeners);
        return this;
      }

      /**
       * Enter presence
       * @param data - Data to be published while entering the channel
       * @param callback - success/error callback (err) => {}
       * @returns AblyPresenceChannel
       */
    }, {
      key: "enter",
      value: function enter(data, callback) {
        var _this3 = this;
        this.channel.presence.enter(data).then(function () {
          return callback === null || callback === void 0 ? void 0 : callback(null);
        })["catch"](function (err) {
          return callback ? callback(err) : _this3._alertErrorListeners(err);
        });
        return this;
      }

      /**
       * Leave presence
       * @param data - Data to be published while leaving the channel
       * @param callback - success/error callback (err) => {}
       * @returns AblyPresenceChannel
       */
    }, {
      key: "leave",
      value: function leave(data, callback) {
        var _this4 = this;
        this.channel.presence.leave(data).then(function () {
          return callback === null || callback === void 0 ? void 0 : callback(null);
        })["catch"](function (err) {
          return callback ? callback(err) : _this4._alertErrorListeners(err);
        });
        return this;
      }

      /**
       * Update presence
       * @param data - Update presence with data
       * @param callback - success/error callback (err) => {}
       * @returns AblyPresenceChannel
       */
    }, {
      key: "update",
      value: function update(data, callback) {
        var _this5 = this;
        this.channel.presence.update(data).then(function () {
          return callback === null || callback === void 0 ? void 0 : callback(null);
        })["catch"](function (err) {
          return callback ? callback(err) : _this5._alertErrorListeners(err);
        });
        return this;
      }

      /**
       * Send a whisper event to other clients in the channel.
       */
    }, {
      key: "whisper",
      value: function whisper(eventName, data, callback) {
        var _this6 = this;
        this.channel.publish("client-".concat(eventName), data).then(function () {
          return callback === null || callback === void 0 ? void 0 : callback(null);
        })["catch"](function (err) {
          return callback ? callback(err) : _this6._alertErrorListeners(err);
        });
        return this;
      }
    }]);
  }(AblyChannel);

  var isNullOrUndefined = function isNullOrUndefined(obj) {
    return obj == null || obj === undefined;
  };

  /**
   * @throws Exception if parsing error
   */
  var parseJwt = function parseJwt(jwtToken) {
    // Get Token Header
    var base64HeaderUrl = jwtToken.split('.')[0];
    var base64Header = base64HeaderUrl.replace('-', '+').replace('_', '/');
    var header = JSON.parse(fromBase64UrlEncoded(base64Header));
    // Get Token payload
    var base64Url = jwtToken.split('.')[1];
    var base64 = base64Url.replace('-', '+').replace('_', '/');
    var payload = JSON.parse(fromBase64UrlEncoded(base64));
    return {
      header: header,
      payload: payload
    };
  };

  // RSA4f - omitted `capability` property
  var toTokenDetails = function toTokenDetails(jwtToken) {
    var _parseJwt = parseJwt(jwtToken),
      payload = _parseJwt.payload;
    return {
      clientId: payload['x-ably-clientId'],
      expires: payload.exp * 1000,
      // Convert Seconds to ms
      issued: payload.iat * 1000,
      token: jwtToken
    };
  };
  var isBrowser = (typeof window === "undefined" ? "undefined" : _typeof(window)) === 'object';

  /**
   * Helper method to decode base64 url encoded string
   * https://stackoverflow.com/a/78178053
   * @param base64 base64 url encoded string
   * @returns decoded text string
   */
  var fromBase64UrlEncoded = function fromBase64UrlEncoded(base64) {
    var base64Encoded = base64.replace(/-/g, '+').replace(/_/g, '/');
    var padding = base64.length % 4 === 0 ? '' : '='.repeat(4 - base64.length % 4);
    var base64WithPadding = base64Encoded + padding;
    if (isBrowser) {
      return atob(base64WithPadding);
    }
    return Buffer.from(base64WithPadding, 'base64').toString();
  };

  /**
   * Helper method to encode text into base64 url encoded string
   * https://stackoverflow.com/a/78178053
   * @param base64 text
   * @returns base64 url encoded string
   */
  var toBase64UrlEncoded = function toBase64UrlEncoded(text) {
    var encoded = '';
    if (isBrowser) {
      encoded = btoa(text);
    } else {
      encoded = Buffer.from(text).toString('base64');
    }
    return encoded.replace(/\+/g, '-').replace(/\//g, '_').replace(/=+$/, '');
  };
  var isAbsoluteUrl = function isAbsoluteUrl(url) {
    return url && url.indexOf('http://') === 0 || url.indexOf('https://') === 0;
  };
  var fullUrl = function fullUrl(url) {
    if (!isAbsoluteUrl(url) && typeof window != 'undefined') {
      var _window, _window2, _window3;
      var host = (_window = window) === null || _window === void 0 || (_window = _window.location) === null || _window === void 0 ? void 0 : _window.hostname;
      var port = (_window2 = window) === null || _window2 === void 0 || (_window2 = _window2.location) === null || _window2 === void 0 ? void 0 : _window2.port;
      var protocol = (_window3 = window) === null || _window3 === void 0 || (_window3 = _window3.location) === null || _window3 === void 0 ? void 0 : _window3.protocol.replace(':', '');
      if (host && port && protocol) {
        return protocol + '://' + host + ':' + port + url;
      }
    }
    return url;
  };
  var httpClient;
  function httpRequest(options, callback) {
    if (!httpClient) {
      httpClient = new Ably.Rest.Platform.Http();
    }
    // Automatically set by browser
    options.method = options.method.toLowerCase();
    if (isBrowser) {
      delete options.headers['Content-Length']; // XHR warning - Refused to set unsafe header "Content-Length"
    }
    httpClient.doUri(options.method, options.uri, options.headers, options.body, options.paramsIfNoHeaders || {}).then(function (result) {
      return callback(result.error, result.body);
    })["catch"](callback);
  }
  var httpRequestAsync = function httpRequestAsync(options) {
    return new Promise(function (resolve, reject) {
      httpRequest(options, function (err, res) {
        if (err) {
          reject(err);
        } else {
          if (typeof res === 'string') {
            resolve(JSON.parse(res));
          } else if (!isBrowser && Buffer.isBuffer(res)) {
            try {
              resolve(JSON.parse(res.toString()));
            } catch (e) {
              resolve(res);
            }
          } else {
            resolve(res);
          }
        }
      });
    });
  };

  var channelAttachAuthorized = false;

  /**
   * Modifies existing channel attach with custom authz implementation
   */
  var beforeChannelAttach = function beforeChannelAttach(ablyClient, authorize) {
    var dummyRealtimeChannel = ablyClient.channels.get('dummy');
    dummyRealtimeChannel.__proto__.authorizeChannel = authorize;
    if (channelAttachAuthorized) {
      return;
    }
    var internalAttach = dummyRealtimeChannel.__proto__._attach;
    if (isNullOrUndefined(internalAttach)) {
      console.warn('Failed to enable authorize for pre-attach, please check for right library version');
      return;
    }
    function customInternalAttach(forceReattach, attachReason, errCallback) {
      var _this = this;
      if (this.authorizing) {
        return;
      }
      this.authorizing = true;
      var bindedInternalAttach = internalAttach.bind(this);
      this.authorizeChannel(this, function (error) {
        _this.authorizing = false;
        if (error) {
          if (errCallback) {
            errCallback(error);
          } else {
            console.error("channel ".concat(_this.name, " auth error => ").concat(error));
          }
          return;
        } else {
          bindedInternalAttach(forceReattach, attachReason, errCallback);
        }
      });
    }
    dummyRealtimeChannel.__proto__._attach = customInternalAttach;
    channelAttachAuthorized = true;
  };

  var SequentialAuthTokenRequestExecuter = /*#__PURE__*/_createClass(function SequentialAuthTokenRequestExecuter() {
    var _this = this;
    var _token = arguments.length > 0 && arguments[0] !== undefined ? arguments[0] : null;
    var requestTokenFn = arguments.length > 1 ? arguments[1] : undefined;
    _classCallCheck(this, SequentialAuthTokenRequestExecuter);
    _defineProperty(this, "execute", function (tokenRequestFn) {
      return new Promise(function (resolve, reject) {
        _this.queue.run(/*#__PURE__*/_asyncToGenerator(/*#__PURE__*/_regenerator().m(function _callee() {
          var _yield$tokenRequestFn, token, info, _t;
          return _regenerator().w(function (_context) {
            while (1) switch (_context.p = _context.n) {
              case 0:
                _context.p = 0;
                _context.n = 1;
                return tokenRequestFn(_this.cachedToken);
              case 1:
                _yield$tokenRequestFn = _context.v;
                token = _yield$tokenRequestFn.token;
                info = _yield$tokenRequestFn.info;
                _this.cachedToken = token;
                resolve({
                  token: token,
                  info: info
                });
                _context.n = 3;
                break;
              case 2:
                _context.p = 2;
                _t = _context.v;
                reject(_t);
              case 3:
                return _context.a(2);
            }
          }, _callee, null, [[0, 2]]);
        })));
      });
    });
    _defineProperty(this, "request", function (channelName) {
      return _this.execute(function (token) {
        return _this.requestTokenFn(channelName, token);
      });
    });
    this.cachedToken = _token;
    this.requestTokenFn = requestTokenFn;
    this.queue = new TaskQueue();
  });
  var TaskQueue = /*#__PURE__*/_createClass(function TaskQueue() {
    var _this2 = this;
    var tasks = arguments.length > 0 && arguments[0] !== undefined ? arguments[0] : [];
    var concurrentCount = arguments.length > 1 && arguments[1] !== undefined ? arguments[1] : 1;
    _classCallCheck(this, TaskQueue);
    _defineProperty(this, "canRunNext", function () {
      return _this2.running.length < _this2.count && _this2.todo.length;
    });
    _defineProperty(this, "run", /*#__PURE__*/function () {
      var _ref2 = _asyncToGenerator(/*#__PURE__*/_regenerator().m(function _callee2(task) {
        var currentTask;
        return _regenerator().w(function (_context2) {
          while (1) switch (_context2.n) {
            case 0:
              if (task) {
                _this2.todo.push(task);
              }
            case 1:
              if (!_this2.canRunNext()) {
                _context2.n = 3;
                break;
              }
              currentTask = _this2.todo.shift();
              _this2.running.push(currentTask);
              _context2.n = 2;
              return currentTask();
            case 2:
              _this2.running.shift();
              _context2.n = 1;
              break;
            case 3:
              return _context2.a(2);
          }
        }, _callee2);
      }));
      return function (_x) {
        return _ref2.apply(this, arguments);
      };
    }());
    this.total = tasks.length;
    this.todo = tasks;
    this.running = [];
    this.count = concurrentCount;
  });

  var AblyAuth = /*#__PURE__*/_createClass(function AblyAuth(ablyConnector, options) {
    var _this = this;
    _classCallCheck(this, AblyAuth);
    _defineProperty(this, "expiredAuthChannels", new Set());
    _defineProperty(this, "setExpired", function (channelName) {
      return _this.expiredAuthChannels.add(channelName);
    });
    _defineProperty(this, "isExpired", function (channelName) {
      return _this.expiredAuthChannels.has(channelName);
    });
    _defineProperty(this, "removeExpired", function (channelName) {
      return _this.expiredAuthChannels["delete"](channelName);
    });
    _defineProperty(this, "options", {
      queryTime: true,
      useTokenAuth: true,
      authCallback: function () {
        var _authCallback = _asyncToGenerator(/*#__PURE__*/_regenerator().m(function _callee(_, callback) {
          var _yield$_this$authRequ, token, tokenDetails, _t;
          return _regenerator().w(function (_context) {
            while (1) switch (_context.p = _context.n) {
              case 0:
                _context.p = 0;
                _context.n = 1;
                return _this.authRequestExecuter.request(null);
              case 1:
                _yield$_this$authRequ = _context.v;
                token = _yield$_this$authRequ.token;
                tokenDetails = toTokenDetails(token);
                callback(null, tokenDetails);
                _context.n = 3;
                break;
              case 2:
                _context.p = 2;
                _t = _context.v;
                callback(_t, null);
              case 3:
                return _context.a(2);
            }
          }, _callee, null, [[0, 2]]);
        }));
        function authCallback(_x, _x2) {
          return _authCallback.apply(this, arguments);
        }
        return authCallback;
      }(),
      echoMessages: false // https://docs.ably.io/client-lib-development-guide/features/#TO3h
    });
    _defineProperty(this, "requestToken", /*#__PURE__*/function () {
      var _ref = _asyncToGenerator(/*#__PURE__*/_regenerator().m(function _callee2(channelName, existingToken) {
        var postData, postOptions;
        return _regenerator().w(function (_context2) {
          while (1) switch (_context2.n) {
            case 0:
              postData = JSON.stringify({
                channel_name: channelName,
                token: existingToken
              });
              postOptions = {
                uri: _this.authEndpoint,
                method: 'POST',
                headers: _objectSpread2({
                  Accept: 'application/json',
                  'Content-Type': 'application/json',
                  'Content-Length': postData.length
                }, _this.authHeaders),
                body: postData
              };
              _context2.n = 1;
              return httpRequestAsync(postOptions);
            case 1:
              return _context2.a(2, _context2.v);
          }
        }, _callee2);
      }));
      return function (_x3, _x4) {
        return _ref.apply(this, arguments);
      };
    }());
    _defineProperty(this, "ablyClient", function () {
      return _this.ablyConnector.ably;
    });
    _defineProperty(this, "existingToken", function () {
      return _this.ablyClient().auth.tokenDetails;
    });
    _defineProperty(this, "getChannel", function (name) {
      return _this.ablyConnector.channels[name];
    });
    _defineProperty(this, "enableAuthorizeBeforeChannelAttach", function () {
      var ablyClient = _this.ablyClient();
      ablyClient.getTimestamp(_this.options.queryTime)["catch"](function () {
        return void 0;
      }); // generates serverTimeOffset in the background

      beforeChannelAttach(ablyClient, function (realtimeChannel, errorCallback) {
        var channelName = realtimeChannel.name;
        if (channelName.startsWith('public:')) {
          errorCallback(null);
          return;
        }

        // Use cached token if has channel capability and is not expired
        var tokenDetails = _this.existingToken();
        if (tokenDetails && !_this.isExpired(channelName)) {
          var capability = parseJwt(tokenDetails.token).payload['x-ably-capability'];
          var tokenHasChannelCapability = capability.includes("".concat(channelName, "\""));
          // checks with server time using offset, otherwise local time
          if (tokenHasChannelCapability && tokenDetails.expires > ablyClient.getTimestampUsingOffset()) {
            errorCallback(null);
            return;
          }
        }

        // explicitly request token for given channel name
        _this.authRequestExecuter.request(channelName).then(function (_ref2) {
          var jwtToken = _ref2.token,
            info = _ref2.info;
          // get upgraded token with channel access
          var echoChannel = _this.getChannel(channelName);
          _this.setPresenceInfo(echoChannel, info);
          _this.tryAuthorizeOnSameConnection(_objectSpread2(_objectSpread2({}, _this.options), {}, {
            token: toTokenDetails(jwtToken)
          }), function (err, _tokenDetails) {
            if (err) {
              errorCallback(err);
            } else {
              _this.removeExpired(channelName);
              errorCallback(null);
            }
          });
        })["catch"](function (err) {
          return errorCallback(err);
        });
      });
    });
    _defineProperty(this, "allowReconnectOnUserLogin", function () {
      var ablyConnection = _this.ablyClient().connection;
      var _connectionFailedCallback = function connectionFailedCallback(stateChange) {
        if (stateChange.reason.code == 40102) {
          // 40102 denotes mismatched clientId
          ablyConnection.off(_connectionFailedCallback);
          _this.onClientIdChanged();
        }
      };
      ablyConnection.on('failed', _connectionFailedCallback);
    });
    /**
     * This will be called when (guest)user logs in and new clientId is returned in the jwt token.
     * If client tries to authenticate with new clientId on same connection, ably server returns
     * error and connection goes into failed state.
     * See https://github.com/ably/laravel-broadcaster/issues/45 for more details.
     * There's a separate test case added for user login flow => ably-user-login.test.ts.
     */
    _defineProperty(this, "onClientIdChanged", function () {
      _this.ablyClient().connect();
      setTimeout(function () {
        for (var _i = 0, _Object$values = Object.values(_this.ablyConnector.channels); _i < _Object$values.length; _i++) {
          var ablyChannel = _Object$values[_i];
          ablyChannel.channel.attach()["catch"](ablyChannel._alertErrorListeners);
        }
      }, 0);
    });
    _defineProperty(this, "tryAuthorizeOnSameConnection", function (authOptions, callback) {
      _this.ablyClient().auth.authorize(null, authOptions).then(function (tokenDetails) {
        return callback === null || callback === void 0 ? void 0 : callback(null, tokenDetails);
      })["catch"](function (err) {
        return callback === null || callback === void 0 ? void 0 : callback(err, null);
      });
    });
    _defineProperty(this, "onChannelFailed", function (echoAblyChannel) {
      return function (stateChange) {
        var _stateChange$reason;
        // channel capability rejected https://help.ably.io/error/40160
        if (((_stateChange$reason = stateChange.reason) === null || _stateChange$reason === void 0 ? void 0 : _stateChange$reason.code) == 40160) {
          _this.handleChannelAuthError(echoAblyChannel);
        }
      };
    });
    _defineProperty(this, "handleChannelAuthError", function (echoAblyChannel) {
      if (echoAblyChannel.skipAuth) {
        return;
      }
      var channelName = echoAblyChannel.name;
      // get upgraded token with channel access
      _this.authRequestExecuter.request(channelName).then(function (_ref3) {
        var jwtToken = _ref3.token,
          info = _ref3.info;
        _this.setPresenceInfo(echoAblyChannel, info);
        _this.tryAuthorizeOnSameConnection(_objectSpread2(_objectSpread2({}, _this.options), {}, {
          token: toTokenDetails(jwtToken)
        }), function (err, _tokenDetails) {
          if (err) {
            echoAblyChannel._alertErrorListeners(err);
          } else {
            echoAblyChannel.skipAuth = true;
            echoAblyChannel.channel.once('attached', function () {
              echoAblyChannel.skipAuth = false;
            });
            echoAblyChannel.channel.attach()["catch"](echoAblyChannel._alertErrorListeners);
          }
        });
      })["catch"](function (err) {
        return echoAblyChannel._alertErrorListeners(err);
      });
    });
    _defineProperty(this, "setPresenceInfo", function (echoAblyChannel, info) {
      if (echoAblyChannel instanceof AblyPresenceChannel) {
        echoAblyChannel.presenceData = info;
      }
    });
    this.ablyConnector = ablyConnector;
    var authEndpoint = options.authEndpoint,
      headers = options.auth.headers,
      _token = options.token,
      requestTokenFn = options.requestTokenFn;
    this.authEndpoint = fullUrl(authEndpoint);
    this.authHeaders = headers;
    this.authRequestExecuter = new SequentialAuthTokenRequestExecuter(_token, requestTokenFn !== null && requestTokenFn !== void 0 ? requestTokenFn : this.requestToken);
  });

  /**
   * This class represents a Pusher channel.
   */
  var PusherChannel = /*#__PURE__*/function (_Channel) {
    /**
     * The Pusher client instance.
     */

    /**
     * The name of the channel.
     */

    /**
     * Channel options.
     */

    /**
     * The event formatter.
     */

    /**
     * The subscription of the channel.
     */

    /**
     * Create a new class instance.
     */
    function PusherChannel(pusher, name, options) {
      var _this;
      _classCallCheck(this, PusherChannel);
      _this = _callSuper(this, PusherChannel);
      _this.name = name;
      _this.pusher = pusher;
      _this.options = options;
      _this.eventFormatter = new EventFormatter(_this.options.namespace);
      _this.subscribe();
      return _this;
    }

    /**
     * Subscribe to a Pusher channel.
     */
    _inherits(PusherChannel, _Channel);
    return _createClass(PusherChannel, [{
      key: "subscribe",
      value: function subscribe() {
        this.subscription = this.pusher.subscribe(this.name);
      }

      /**
       * Unsubscribe from a Pusher channel.
       */
    }, {
      key: "unsubscribe",
      value: function unsubscribe() {
        this.pusher.unsubscribe(this.name);
      }

      /**
       * Listen for an event on the channel instance.
       */
    }, {
      key: "listen",
      value: function listen(event, callback) {
        this.on(this.eventFormatter.format(event), callback);
        return this;
      }

      /**
       * Listen for all events on the channel instance.
       */
    }, {
      key: "listenToAll",
      value: function listenToAll(callback) {
        var _this2 = this;
        this.subscription.bind_global(function (event, data) {
          if (event.startsWith('pusher:')) {
            return;
          }
          var namespace = _this2.options.namespace.replace(/\./g, '\\');
          var formattedEvent = event.startsWith(namespace) ? event.substring(namespace.length + 1) : '.' + event;
          callback(formattedEvent, data);
        });
        return this;
      }

      /**
       * Stop listening for an event on the channel instance.
       */
    }, {
      key: "stopListening",
      value: function stopListening(event, callback) {
        if (callback) {
          this.subscription.unbind(this.eventFormatter.format(event), callback);
        } else {
          this.subscription.unbind(this.eventFormatter.format(event));
        }
        return this;
      }

      /**
       * Stop listening for all events on the channel instance.
       */
    }, {
      key: "stopListeningToAll",
      value: function stopListeningToAll(callback) {
        if (callback) {
          this.subscription.unbind_global(callback);
        } else {
          this.subscription.unbind_global();
        }
        return this;
      }

      /**
       * Register a callback to be called anytime a subscription succeeds.
       */
    }, {
      key: "subscribed",
      value: function subscribed(callback) {
        this.on('pusher:subscription_succeeded', function () {
          callback();
        });
        return this;
      }

      /**
       * Register a callback to be called anytime a subscription error occurs.
       */
    }, {
      key: "error",
      value: function error(callback) {
        this.on('pusher:subscription_error', function (status) {
          callback(status);
        });
        return this;
      }

      /**
       * Bind a channel to an event.
       */
    }, {
      key: "on",
      value: function on(event, callback) {
        this.subscription.bind(event, callback);
        return this;
      }
    }]);
  }(Channel);

  /**
   * This class represents a Pusher private channel.
   */
  var PusherPrivateChannel = /*#__PURE__*/function (_PusherChannel) {
    function PusherPrivateChannel() {
      _classCallCheck(this, PusherPrivateChannel);
      return _callSuper(this, PusherPrivateChannel, arguments);
    }
    _inherits(PusherPrivateChannel, _PusherChannel);
    return _createClass(PusherPrivateChannel, [{
      key: "whisper",
      value:
      /**
       * Send a whisper event to other clients in the channel.
       */
      function whisper(eventName, data) {
        this.pusher.channels.channels[this.name].trigger("client-".concat(eventName), data);
        return this;
      }
    }]);
  }(PusherChannel);

  /**
   * This class represents a Pusher private channel.
   */
  var PusherEncryptedPrivateChannel = /*#__PURE__*/function (_PusherChannel) {
    function PusherEncryptedPrivateChannel() {
      _classCallCheck(this, PusherEncryptedPrivateChannel);
      return _callSuper(this, PusherEncryptedPrivateChannel, arguments);
    }
    _inherits(PusherEncryptedPrivateChannel, _PusherChannel);
    return _createClass(PusherEncryptedPrivateChannel, [{
      key: "whisper",
      value:
      /**
       * Send a whisper event to other clients in the channel.
       */
      function whisper(eventName, data) {
        this.pusher.channels.channels[this.name].trigger("client-".concat(eventName), data);
        return this;
      }
    }]);
  }(PusherChannel);

  /**
   * This class represents a Pusher presence channel.
   */
  var PusherPresenceChannel = /*#__PURE__*/function (_PusherChannel) {
    function PusherPresenceChannel() {
      _classCallCheck(this, PusherPresenceChannel);
      return _callSuper(this, PusherPresenceChannel, arguments);
    }
    _inherits(PusherPresenceChannel, _PusherChannel);
    return _createClass(PusherPresenceChannel, [{
      key: "here",
      value:
      /**
       * Register a callback to be called anytime the member list changes.
       */
      function here(callback) {
        this.on('pusher:subscription_succeeded', function (data) {
          callback(Object.keys(data.members).map(function (k) {
            return data.members[k];
          }));
        });
        return this;
      }

      /**
       * Listen for someone joining the channel.
       */
    }, {
      key: "joining",
      value: function joining(callback) {
        this.on('pusher:member_added', function (member) {
          callback(member.info);
        });
        return this;
      }

      /**
       * Send a whisper event to other clients in the channel.
       */
    }, {
      key: "whisper",
      value: function whisper(eventName, data) {
        this.pusher.channels.channels[this.name].trigger("client-".concat(eventName), data);
        return this;
      }

      /**
       * Listen for someone leaving the channel.
       */
    }, {
      key: "leaving",
      value: function leaving(callback) {
        this.on('pusher:member_removed', function (member) {
          callback(member.info);
        });
        return this;
      }
    }]);
  }(PusherChannel);

  /**
   * This class represents a Socket.io channel.
   */
  var SocketIoChannel = /*#__PURE__*/function (_Channel) {
    /**
     * Create a new class instance.
     */
    function SocketIoChannel(socket, name, options) {
      var _this;
      _classCallCheck(this, SocketIoChannel);
      _this = _callSuper(this, SocketIoChannel);
      /**
       * The Socket.io client instance.
       */
      /**
       * The name of the channel.
       */
      /**
       * Channel options.
       */
      /**
       * The event formatter.
       */
      /**
       * The event callbacks applied to the socket.
       */
      _defineProperty(_this, "events", {});
      /**
       * User supplied callbacks for events on this channel.
       */
      _defineProperty(_this, "listeners", {});
      _this.name = name;
      _this.socket = socket;
      _this.options = options;
      _this.eventFormatter = new EventFormatter(_this.options.namespace);
      _this.subscribe();
      return _this;
    }

    /**
     * Subscribe to a Socket.io channel.
     */
    _inherits(SocketIoChannel, _Channel);
    return _createClass(SocketIoChannel, [{
      key: "subscribe",
      value: function subscribe() {
        this.socket.emit('subscribe', {
          channel: this.name,
          auth: this.options.auth || {}
        });
      }

      /**
       * Unsubscribe from channel and ubind event callbacks.
       */
    }, {
      key: "unsubscribe",
      value: function unsubscribe() {
        this.unbind();
        this.socket.emit('unsubscribe', {
          channel: this.name,
          auth: this.options.auth || {}
        });
      }

      /**
       * Listen for an event on the channel instance.
       */
    }, {
      key: "listen",
      value: function listen(event, callback) {
        this.on(this.eventFormatter.format(event), callback);
        return this;
      }

      /**
       * Stop listening for an event on the channel instance.
       */
    }, {
      key: "stopListening",
      value: function stopListening(event, callback) {
        this.unbindEvent(this.eventFormatter.format(event), callback);
        return this;
      }

      /**
       * Register a callback to be called anytime a subscription succeeds.
       */
    }, {
      key: "subscribed",
      value: function subscribed(callback) {
        this.on('connect', function (socket) {
          callback(socket);
        });
        return this;
      }

      /**
       * Register a callback to be called anytime an error occurs.
       */
    }, {
      key: "error",
      value: function error(callback) {
        return this;
      }

      /**
       * Bind the channel's socket to an event and store the callback.
       */
    }, {
      key: "on",
      value: function on(event, callback) {
        var _this2 = this;
        this.listeners[event] = this.listeners[event] || [];
        if (!this.events[event]) {
          this.events[event] = function (channel, data) {
            if (_this2.name === channel && _this2.listeners[event]) {
              _this2.listeners[event].forEach(function (cb) {
                return cb(data);
              });
            }
          };
          this.socket.on(event, this.events[event]);
        }
        this.listeners[event].push(callback);
        return this;
      }

      /**
       * Unbind the channel's socket from all stored event callbacks.
       */
    }, {
      key: "unbind",
      value: function unbind() {
        var _this3 = this;
        Object.keys(this.events).forEach(function (event) {
          _this3.unbindEvent(event);
        });
      }

      /**
       * Unbind the listeners for the given event.
       */
    }, {
      key: "unbindEvent",
      value: function unbindEvent(event, callback) {
        this.listeners[event] = this.listeners[event] || [];
        if (callback) {
          this.listeners[event] = this.listeners[event].filter(function (cb) {
            return cb !== callback;
          });
        }
        if (!callback || this.listeners[event].length === 0) {
          if (this.events[event]) {
            this.socket.removeListener(event, this.events[event]);
            delete this.events[event];
          }
          delete this.listeners[event];
        }
      }
    }]);
  }(Channel);

  /**
   * This class represents a Socket.io private channel.
   */
  var SocketIoPrivateChannel = /*#__PURE__*/function (_SocketIoChannel) {
    function SocketIoPrivateChannel() {
      _classCallCheck(this, SocketIoPrivateChannel);
      return _callSuper(this, SocketIoPrivateChannel, arguments);
    }
    _inherits(SocketIoPrivateChannel, _SocketIoChannel);
    return _createClass(SocketIoPrivateChannel, [{
      key: "whisper",
      value:
      /**
       * Send a whisper event to other clients in the channel.
       */
      function whisper(eventName, data) {
        this.socket.emit('client event', {
          channel: this.name,
          event: "client-".concat(eventName),
          data: data
        });
        return this;
      }
    }]);
  }(SocketIoChannel);

  /**
   * This class represents a Socket.io presence channel.
   */
  var SocketIoPresenceChannel = /*#__PURE__*/function (_SocketIoPrivateChann) {
    function SocketIoPresenceChannel() {
      _classCallCheck(this, SocketIoPresenceChannel);
      return _callSuper(this, SocketIoPresenceChannel, arguments);
    }
    _inherits(SocketIoPresenceChannel, _SocketIoPrivateChann);
    return _createClass(SocketIoPresenceChannel, [{
      key: "here",
      value:
      /**
       * Register a callback to be called anytime the member list changes.
       */
      function here(callback) {
        this.on('presence:subscribed', function (members) {
          callback(members.map(function (m) {
            return m.user_info;
          }));
        });
        return this;
      }

      /**
       * Listen for someone joining the channel.
       */
    }, {
      key: "joining",
      value: function joining(callback) {
        this.on('presence:joining', function (member) {
          return callback(member.user_info);
        });
        return this;
      }

      /**
       * Send a whisper event to other clients in the channel.
       */
    }, {
      key: "whisper",
      value: function whisper(eventName, data) {
        this.socket.emit('client event', {
          channel: this.name,
          event: "client-".concat(eventName),
          data: data
        });
        return this;
      }

      /**
       * Listen for someone leaving the channel.
       */
    }, {
      key: "leaving",
      value: function leaving(callback) {
        this.on('presence:leaving', function (member) {
          return callback(member.user_info);
        });
        return this;
      }
    }]);
  }(SocketIoPrivateChannel);

  /**
   * This class represents a null channel.
   */
  var NullChannel = /*#__PURE__*/function (_Channel) {
    function NullChannel() {
      _classCallCheck(this, NullChannel);
      return _callSuper(this, NullChannel, arguments);
    }
    _inherits(NullChannel, _Channel);
    return _createClass(NullChannel, [{
      key: "subscribe",
      value:
      /**
       * Subscribe to a channel.
       */
      function subscribe() {
        //
      }

      /**
       * Unsubscribe from a channel.
       */
    }, {
      key: "unsubscribe",
      value: function unsubscribe() {
        //
      }

      /**
       * Listen for an event on the channel instance.
       */
    }, {
      key: "listen",
      value: function listen(event, callback) {
        return this;
      }

      /**
       * Listen for all events on the channel instance.
       */
    }, {
      key: "listenToAll",
      value: function listenToAll(callback) {
        return this;
      }

      /**
       * Stop listening for an event on the channel instance.
       */
    }, {
      key: "stopListening",
      value: function stopListening(event, callback) {
        return this;
      }

      /**
       * Register a callback to be called anytime a subscription succeeds.
       */
    }, {
      key: "subscribed",
      value: function subscribed(callback) {
        return this;
      }

      /**
       * Register a callback to be called anytime an error occurs.
       */
    }, {
      key: "error",
      value: function error(callback) {
        return this;
      }

      /**
       * Bind a channel to an event.
       */
    }, {
      key: "on",
      value: function on(event, callback) {
        return this;
      }
    }]);
  }(Channel);

  /**
   * This class represents a null private channel.
   */
  var NullPrivateChannel = /*#__PURE__*/function (_NullChannel) {
    function NullPrivateChannel() {
      _classCallCheck(this, NullPrivateChannel);
      return _callSuper(this, NullPrivateChannel, arguments);
    }
    _inherits(NullPrivateChannel, _NullChannel);
    return _createClass(NullPrivateChannel, [{
      key: "whisper",
      value:
      /**
       * Send a whisper event to other clients in the channel.
       */
      function whisper(eventName, data) {
        return this;
      }
    }]);
  }(NullChannel);

  /**
   * This class represents a null presence channel.
   */
  var NullPresenceChannel = /*#__PURE__*/function (_NullChannel) {
    function NullPresenceChannel() {
      _classCallCheck(this, NullPresenceChannel);
      return _callSuper(this, NullPresenceChannel, arguments);
    }
    _inherits(NullPresenceChannel, _NullChannel);
    return _createClass(NullPresenceChannel, [{
      key: "here",
      value:
      /**
       * Register a callback to be called anytime the member list changes.
       */
      function here(callback) {
        return this;
      }

      /**
       * Listen for someone joining the channel.
       */
    }, {
      key: "joining",
      value: function joining(callback) {
        return this;
      }

      /**
       * Send a whisper event to other clients in the channel.
       */
    }, {
      key: "whisper",
      value: function whisper(eventName, data) {
        return this;
      }

      /**
       * Listen for someone leaving the channel.
       */
    }, {
      key: "leaving",
      value: function leaving(callback) {
        return this;
      }
    }]);
  }(NullChannel);

  /**
   * This class creates a connector to Pusher.
   */
  var PusherConnector = /*#__PURE__*/function (_Connector) {
    function PusherConnector() {
      var _this;
      _classCallCheck(this, PusherConnector);
      for (var _len = arguments.length, args = new Array(_len), _key = 0; _key < _len; _key++) {
        args[_key] = arguments[_key];
      }
      _this = _callSuper(this, PusherConnector, [].concat(args));
      /**
       * The Pusher instance.
       */
      /**
       * All of the subscribed channel names.
       */
      _defineProperty(_this, "channels", {});
      return _this;
    }
    _inherits(PusherConnector, _Connector);
    return _createClass(PusherConnector, [{
      key: "connect",
      value:
      /**
       * Create a fresh Pusher connection.
       */
      function connect() {
        if (typeof this.options.client !== 'undefined') {
          this.pusher = this.options.client;
        } else if (this.options.Pusher) {
          this.pusher = new this.options.Pusher(this.options.key, this.options);
        } else {
          this.pusher = new Pusher(this.options.key, this.options);
        }
      }

      /**
       * Sign in the user via Pusher user authentication (https://pusher.com/docs/channels/using_channels/user-authentication/).
       */
    }, {
      key: "signin",
      value: function signin() {
        this.pusher.signin();
      }

      /**
       * Listen for an event on a channel instance.
       */
    }, {
      key: "listen",
      value: function listen(name, event, callback) {
        return this.channel(name).listen(event, callback);
      }

      /**
       * Get a channel instance by name.
       */
    }, {
      key: "channel",
      value: function channel(name) {
        if (!this.channels[name]) {
          this.channels[name] = new PusherChannel(this.pusher, name, this.options);
        }
        return this.channels[name];
      }

      /**
       * Get a private channel instance by name.
       */
    }, {
      key: "privateChannel",
      value: function privateChannel(name) {
        if (!this.channels['private-' + name]) {
          this.channels['private-' + name] = new PusherPrivateChannel(this.pusher, 'private-' + name, this.options);
        }
        return this.channels['private-' + name];
      }

      /**
       * Get a private encrypted channel instance by name.
       */
    }, {
      key: "encryptedPrivateChannel",
      value: function encryptedPrivateChannel(name) {
        if (!this.channels['private-encrypted-' + name]) {
          this.channels['private-encrypted-' + name] = new PusherEncryptedPrivateChannel(this.pusher, 'private-encrypted-' + name, this.options);
        }
        return this.channels['private-encrypted-' + name];
      }

      /**
       * Get a presence channel instance by name.
       */
    }, {
      key: "presenceChannel",
      value: function presenceChannel(name) {
        if (!this.channels['presence-' + name]) {
          this.channels['presence-' + name] = new PusherPresenceChannel(this.pusher, 'presence-' + name, this.options);
        }
        return this.channels['presence-' + name];
      }

      /**
       * Leave the given channel, as well as its private and presence variants.
       */
    }, {
      key: "leave",
      value: function leave(name) {
        var _this2 = this;
        var channels = [name, 'private-' + name, 'private-encrypted-' + name, 'presence-' + name];
        channels.forEach(function (name, index) {
          _this2.leaveChannel(name);
        });
      }

      /**
       * Leave the given channel.
       */
    }, {
      key: "leaveChannel",
      value: function leaveChannel(name) {
        if (this.channels[name]) {
          this.channels[name].unsubscribe();
          delete this.channels[name];
        }
      }

      /**
       * Get the socket ID for the connection.
       */
    }, {
      key: "socketId",
      value: function socketId() {
        return this.pusher.connection.socket_id;
      }

      /**
       * Disconnect Pusher connection.
       */
    }, {
      key: "disconnect",
      value: function disconnect() {
        this.pusher.disconnect();
      }
    }]);
  }(Connector);

  /**
   * This class creates a connnector to a Socket.io server.
   */
  var SocketIoConnector = /*#__PURE__*/function (_Connector) {
    function SocketIoConnector() {
      var _this;
      _classCallCheck(this, SocketIoConnector);
      for (var _len = arguments.length, args = new Array(_len), _key = 0; _key < _len; _key++) {
        args[_key] = arguments[_key];
      }
      _this = _callSuper(this, SocketIoConnector, [].concat(args));
      /**
       * The Socket.io connection instance.
       */
      /**
       * All of the subscribed channel names.
       */
      _defineProperty(_this, "channels", {});
      return _this;
    }
    _inherits(SocketIoConnector, _Connector);
    return _createClass(SocketIoConnector, [{
      key: "connect",
      value:
      /**
       * Create a fresh Socket.io connection.
       */
      function connect() {
        var _this2 = this;
        var io = this.getSocketIO();
        this.socket = io(this.options.host, this.options);
        this.socket.on('reconnect', function () {
          Object.values(_this2.channels).forEach(function (channel) {
            channel.subscribe();
          });
        });
        return this.socket;
      }

      /**
       * Get socket.io module from global scope or options.
       */
    }, {
      key: "getSocketIO",
      value: function getSocketIO() {
        if (typeof this.options.client !== 'undefined') {
          return this.options.client;
        }
        if (typeof io !== 'undefined') {
          return io;
        }
        throw new Error('Socket.io client not found. Should be globally available or passed via options.client');
      }

      /**
       * Listen for an event on a channel instance.
       */
    }, {
      key: "listen",
      value: function listen(name, event, callback) {
        return this.channel(name).listen(event, callback);
      }

      /**
       * Get a channel instance by name.
       */
    }, {
      key: "channel",
      value: function channel(name) {
        if (!this.channels[name]) {
          this.channels[name] = new SocketIoChannel(this.socket, name, this.options);
        }
        return this.channels[name];
      }

      /**
       * Get a private channel instance by name.
       */
    }, {
      key: "privateChannel",
      value: function privateChannel(name) {
        if (!this.channels['private-' + name]) {
          this.channels['private-' + name] = new SocketIoPrivateChannel(this.socket, 'private-' + name, this.options);
        }
        return this.channels['private-' + name];
      }

      /**
       * Get a presence channel instance by name.
       */
    }, {
      key: "presenceChannel",
      value: function presenceChannel(name) {
        if (!this.channels['presence-' + name]) {
          this.channels['presence-' + name] = new SocketIoPresenceChannel(this.socket, 'presence-' + name, this.options);
        }
        return this.channels['presence-' + name];
      }

      /**
       * Leave the given channel, as well as its private and presence variants.
       */
    }, {
      key: "leave",
      value: function leave(name) {
        var _this3 = this;
        var channels = [name, 'private-' + name, 'presence-' + name];
        channels.forEach(function (name) {
          _this3.leaveChannel(name);
        });
      }

      /**
       * Leave the given channel.
       */
    }, {
      key: "leaveChannel",
      value: function leaveChannel(name) {
        if (this.channels[name]) {
          this.channels[name].unsubscribe();
          delete this.channels[name];
        }
      }

      /**
       * Get the socket ID for the connection.
       */
    }, {
      key: "socketId",
      value: function socketId() {
        return this.socket.id;
      }

      /**
       * Disconnect Socketio connection.
       */
    }, {
      key: "disconnect",
      value: function disconnect() {
        this.socket.disconnect();
      }
    }]);
  }(Connector);

  /**
   * This class creates a null connector.
   */
  var NullConnector = /*#__PURE__*/function (_Connector) {
    function NullConnector() {
      var _this;
      _classCallCheck(this, NullConnector);
      for (var _len = arguments.length, args = new Array(_len), _key = 0; _key < _len; _key++) {
        args[_key] = arguments[_key];
      }
      _this = _callSuper(this, NullConnector, [].concat(args));
      /**
       * All of the subscribed channel names.
       */
      _defineProperty(_this, "channels", {});
      return _this;
    }
    _inherits(NullConnector, _Connector);
    return _createClass(NullConnector, [{
      key: "connect",
      value:
      /**
       * Create a fresh connection.
       */
      function connect() {
        //
      }

      /**
       * Listen for an event on a channel instance.
       */
    }, {
      key: "listen",
      value: function listen(name, event, callback) {
        return new NullChannel();
      }

      /**
       * Get a channel instance by name.
       */
    }, {
      key: "channel",
      value: function channel(name) {
        return new NullChannel();
      }

      /**
       * Get a private channel instance by name.
       */
    }, {
      key: "privateChannel",
      value: function privateChannel(name) {
        return new NullPrivateChannel();
      }

      /**
       * Get a private encrypted channel instance by name.
       */
    }, {
      key: "encryptedPrivateChannel",
      value: function encryptedPrivateChannel(name) {
        return new NullPrivateChannel();
      }

      /**
       * Get a presence channel instance by name.
       */
    }, {
      key: "presenceChannel",
      value: function presenceChannel(name) {
        return new NullPresenceChannel();
      }

      /**
       * Leave the given channel, as well as its private and presence variants.
       */
    }, {
      key: "leave",
      value: function leave(name) {
        //
      }

      /**
       * Leave the given channel.
       */
    }, {
      key: "leaveChannel",
      value: function leaveChannel(name) {
        //
      }

      /**
       * Get the socket ID for the connection.
       */
    }, {
      key: "socketId",
      value: function socketId() {
        return 'fake-socket-id';
      }

      /**
       * Disconnect the connection.
       */
    }, {
      key: "disconnect",
      value: function disconnect() {
        //
      }
    }]);
  }(Connector);

  /**
   * This class creates a connector to Ably.
   */
  var AblyConnector = /*#__PURE__*/function (_Connector) {
    function AblyConnector() {
      var _this;
      _classCallCheck(this, AblyConnector);
      for (var _len = arguments.length, args = new Array(_len), _key = 0; _key < _len; _key++) {
        args[_key] = arguments[_key];
      }
      _this = _callSuper(this, AblyConnector, [].concat(args));
      /**
       * All of the subscribed channel names.
       */
      _defineProperty(_this, "channels", {});
      return _this;
    }
    _inherits(AblyConnector, _Connector);
    return _createClass(AblyConnector, [{
      key: "connect",
      value:
      /**
       * Auth instance containing all explicit channel authz ops.
       */

      /**
       * Create a fresh Ably connection.
       */
      function connect() {
        if (typeof this.options.client !== 'undefined') {
          this.ably = this.options.client;
        } else {
          this.ablyAuth = new AblyAuth(this, this.options);
          if (!this.options.agents) {
            this.options.agents = {};
          }
          this.options.agents['laravel-echo'] = AblyConnector.LIB_VERSION;
          this.ably = new Ably.Realtime(_objectSpread2(_objectSpread2({}, this.ablyAuth.options), this.options));
          this.ablyAuth.enableAuthorizeBeforeChannelAttach();
          this.ablyAuth.allowReconnectOnUserLogin();
        }
      }

      /**
       * Listen for an event on a channel instance.
       */
    }, {
      key: "listen",
      value: function listen(name, event, callback) {
        return this.channel(name).listen(event, callback);
      }

      /**
       * Get a channel instance by name.
       */
    }, {
      key: "channel",
      value: function channel(name) {
        var prefixedName = "public:".concat(name); // adding public as a ably namespace prefix
        if (!this.channels[prefixedName]) {
          this.channels[prefixedName] = new AblyChannel(this.ably, prefixedName, this.options);
        }
        return this.channels[prefixedName];
      }

      /**
       * Get a private channel instance by name.
       */
    }, {
      key: "privateChannel",
      value: function privateChannel(name) {
        var prefixedName = "private:".concat(name); // adding private as a ably namespace prefix
        if (!this.channels[prefixedName]) {
          this.channels[prefixedName] = new AblyPrivateChannel(this.ably, prefixedName, this.options, this.ablyAuth);
        }
        return this.channels[prefixedName];
      }

      /**
       * Get a presence channel instance by name.
       */
    }, {
      key: "presenceChannel",
      value: function presenceChannel(name) {
        var prefixedName = "presence:".concat(name); // adding presence as a ably namespace prefix
        if (!this.channels[prefixedName]) {
          this.channels[prefixedName] = new AblyPresenceChannel(this.ably, prefixedName, this.options, this.ablyAuth);
        }
        return this.channels[prefixedName];
      }

      /**
       * Leave the given channel, as well as its private and presence variants.
       */
    }, {
      key: "leave",
      value: function leave(name) {
        var _this2 = this;
        var channels = ["public:".concat(name), "private:".concat(name), "presence:".concat(name)];
        channels.forEach(function (name, index) {
          _this2.leaveChannel(name);
        });
      }

      /**
       * Leave the given channel.
       */
    }, {
      key: "leaveChannel",
      value: function leaveChannel(name) {
        if (name.indexOf('public:') !== 0 && name.indexOf('private:') !== 0 && name.indexOf('presence:') !== 0) {
          throw new Error("Error leaving ".concat(name, ", name should be prefixed with either \"public:\", \"private:\" or \"presence:\""));
        }
        if (this.channels[name]) {
          this.channels[name].unsubscribe();
          this.ablyAuth.setExpired(name);
          delete this.channels[name];
        }
      }

      /**
       * Get the socket ID for the connection.
       * For ably, returns base64 url encoded json with keys {connectionKey, clientId}
       */
    }, {
      key: "socketId",
      value: function socketId() {
        var _this$ably$auth$clien;
        var socketIdObject = {
          connectionKey: this.ably.connection.key,
          clientId: (_this$ably$auth$clien = this.ably.auth.clientId) !== null && _this$ably$auth$clien !== void 0 ? _this$ably$auth$clien : null
        };
        return toBase64UrlEncoded(JSON.stringify(socketIdObject));
      }

      /**
       * Disconnect Ably connection.
       */
    }, {
      key: "disconnect",
      value: function disconnect() {
        this.ably.close();
      }
    }]);
  }(Connector);
  /**
   * The laravel-echo library version.
   */
  _defineProperty(AblyConnector, "LIB_VERSION", '1.0.6');

  /**
   * This class is the primary API for interacting with broadcasting.
   */
  var Echo = /*#__PURE__*/function () {
    /**
     * The broadcasting connector.
     */

    /**
     * The Echo options.
     */

    /**
     * Create a new class instance.
     */
    function Echo(options) {
      _classCallCheck(this, Echo);
      this.options = options;
      this.connect();
      if (!this.options.withoutInterceptors) {
        this.registerInterceptors();
      }
    }

    /**
     * Get a channel instance by name.
     */
    return _createClass(Echo, [{
      key: "channel",
      value: function channel(_channel) {
        return this.connector.channel(_channel);
      }

      /**
       * Create a new connection.
       */
    }, {
      key: "connect",
      value: function connect() {
        if (this.options.broadcaster == 'ably') {
          this.connector = new AblyConnector(this.options);
        } else if (this.options.broadcaster == 'reverb') {
          this.connector = new PusherConnector(_objectSpread2(_objectSpread2({}, this.options), {}, {
            cluster: ''
          }));
        } else if (this.options.broadcaster == 'pusher') {
          this.connector = new PusherConnector(this.options);
        } else if (this.options.broadcaster == 'socket.io') {
          this.connector = new SocketIoConnector(this.options);
        } else if (this.options.broadcaster == 'null') {
          this.connector = new NullConnector(this.options);
        } else if (typeof this.options.broadcaster == 'function') {
          this.connector = new this.options.broadcaster(this.options);
        } else {
          throw new Error("Broadcaster ".concat(_typeof(this.options.broadcaster), " ").concat(this.options.broadcaster, " is not supported."));
        }
      }

      /**
       * Disconnect from the Echo server.
       */
    }, {
      key: "disconnect",
      value: function disconnect() {
        this.connector.disconnect();
      }

      /**
       * Get a presence channel instance by name.
       */
    }, {
      key: "join",
      value: function join(channel) {
        return this.connector.presenceChannel(channel);
      }

      /**
       * Leave the given channel, as well as its private and presence variants.
       */
    }, {
      key: "leave",
      value: function leave(channel) {
        this.connector.leave(channel);
      }

      /**
       * Leave the given channel.
       */
    }, {
      key: "leaveChannel",
      value: function leaveChannel(channel) {
        this.connector.leaveChannel(channel);
      }

      /**
       * Leave all channels.
       */
    }, {
      key: "leaveAllChannels",
      value: function leaveAllChannels() {
        for (var channel in this.connector.channels) {
          this.leaveChannel(channel);
        }
      }

      /**
       * Listen for an event on a channel instance.
       */
    }, {
      key: "listen",
      value: function listen(channel, event, callback) {
        return this.connector.listen(channel, event, callback);
      }

      /**
       * Get a private channel instance by name.
       */
    }, {
      key: "private",
      value: function _private(channel) {
        return this.connector.privateChannel(channel);
      }

      /**
       * Get a private encrypted channel instance by name.
       */
    }, {
      key: "encryptedPrivate",
      value: function encryptedPrivate(channel) {
        return this.connector.encryptedPrivateChannel(channel);
      }

      /**
       * Get the Socket ID for the connection.
       * For ably, returns base64 url encoded json with keys {connectionKey, clientId}
       */
    }, {
      key: "socketId",
      value: function socketId() {
        return this.connector.socketId();
      }

      /**
       * Register 3rd party request interceptiors. These are used to automatically
       * send a connections socket id to a Laravel app with a X-Socket-Id header.
       */
    }, {
      key: "registerInterceptors",
      value: function registerInterceptors() {
        if (typeof Vue === 'function' && Vue.http) {
          this.registerVueRequestInterceptor();
        }
        if (typeof axios === 'function') {
          this.registerAxiosRequestInterceptor();
        }
        if (typeof jQuery === 'function') {
          this.registerjQueryAjaxSetup();
        }
        if ((typeof Turbo === "undefined" ? "undefined" : _typeof(Turbo)) === 'object') {
          this.registerTurboRequestInterceptor();
        }
      }

      /**
       * Register a Vue HTTP interceptor to add the X-Socket-ID header.
       */
    }, {
      key: "registerVueRequestInterceptor",
      value: function registerVueRequestInterceptor() {
        var _this = this;
        Vue.http.interceptors.push(function (request, next) {
          if (_this.socketId()) {
            request.headers.set('X-Socket-ID', _this.socketId());
          }
          next();
        });
      }

      /**
       * Register an Axios HTTP interceptor to add the X-Socket-ID header.
       */
    }, {
      key: "registerAxiosRequestInterceptor",
      value: function registerAxiosRequestInterceptor() {
        var _this2 = this;
        axios.interceptors.request.use(function (config) {
          if (_this2.socketId()) {
            config.headers['X-Socket-Id'] = _this2.socketId();
          }
          return config;
        });
      }

      /**
       * Register jQuery AjaxPrefilter to add the X-Socket-ID header.
       */
    }, {
      key: "registerjQueryAjaxSetup",
      value: function registerjQueryAjaxSetup() {
        var _this3 = this;
        if (typeof jQuery.ajax != 'undefined') {
          jQuery.ajaxPrefilter(function (options, originalOptions, xhr) {
            if (_this3.socketId()) {
              xhr.setRequestHeader('X-Socket-Id', _this3.socketId());
            }
          });
        }
      }

      /**
       * Register the Turbo Request interceptor to add the X-Socket-ID header.
       */
    }, {
      key: "registerTurboRequestInterceptor",
      value: function registerTurboRequestInterceptor() {
        var _this4 = this;
        document.addEventListener('turbo:before-fetch-request', function (event) {
          event.detail.fetchOptions.headers['X-Socket-Id'] = _this4.socketId();
        });
      }
    }]);
  }();

  return Echo;

})();
