import './polyfills.server.mjs';
import {
  CarouselComponent,
  CarouselModule,
  CarouselSlideDirective,
  CommonModule,
  Component,
  DiscoverCardComponent,
  Input,
  PLATFORM_ID,
  ViewChild,
  inject,
  isPlatformBrowser,
  setClassMetadata,
  ɵsetClassDebugInfo,
  ɵɵadvance,
  ɵɵclassProp,
  ɵɵconditional,
  ɵɵdefineComponent,
  ɵɵelement,
  ɵɵelementEnd,
  ɵɵelementStart,
  ɵɵgetCurrentView,
  ɵɵlistener,
  ɵɵloadQuery,
  ɵɵnamespaceHTML,
  ɵɵnamespaceSVG,
  ɵɵnextContext,
  ɵɵproperty,
  ɵɵpureFunction0,
  ɵɵqueryRefresh,
  ɵɵrepeater,
  ɵɵrepeaterCreate,
  ɵɵrepeaterTrackByIdentity,
  ɵɵrepeaterTrackByIndex,
  ɵɵresetView,
  ɵɵrestoreView,
  ɵɵsanitizeUrl,
  ɵɵstyleProp,
  ɵɵtemplate,
  ɵɵtext,
  ɵɵtextInterpolate,
  ɵɵtextInterpolate1,
  ɵɵviewQuery
} from "./chunk-Z4OWALVI.mjs";
import "./chunk-5WKMABBB.mjs";

// node_modules/gsap/gsap-core.js
function _assertThisInitialized(self) {
  if (self === void 0) {
    throw new ReferenceError("this hasn't been initialised - super() hasn't been called");
  }
  return self;
}
function _inheritsLoose(subClass, superClass) {
  subClass.prototype = Object.create(superClass.prototype);
  subClass.prototype.constructor = subClass;
  subClass.__proto__ = superClass;
}
var _config = {
  autoSleep: 120,
  force3D: "auto",
  nullTargetWarn: 1,
  units: {
    lineHeight: ""
  }
};
var _defaults = {
  duration: 0.5,
  overwrite: false,
  delay: 0
};
var _suppressOverwrites;
var _reverting;
var _context;
var _bigNum = 1e8;
var _tinyNum = 1 / _bigNum;
var _2PI = Math.PI * 2;
var _HALF_PI = _2PI / 4;
var _gsID = 0;
var _sqrt = Math.sqrt;
var _cos = Math.cos;
var _sin = Math.sin;
var _isString = function _isString2(value) {
  return typeof value === "string";
};
var _isFunction = function _isFunction2(value) {
  return typeof value === "function";
};
var _isNumber = function _isNumber2(value) {
  return typeof value === "number";
};
var _isUndefined = function _isUndefined2(value) {
  return typeof value === "undefined";
};
var _isObject = function _isObject2(value) {
  return typeof value === "object";
};
var _isNotFalse = function _isNotFalse2(value) {
  return value !== false;
};
var _windowExists = function _windowExists2() {
  return typeof window !== "undefined";
};
var _isFuncOrString = function _isFuncOrString2(value) {
  return _isFunction(value) || _isString(value);
};
var _isTypedArray = typeof ArrayBuffer === "function" && ArrayBuffer.isView || function() {
};
var _isArray = Array.isArray;
var _randomExp = /random\([^)]+\)/g;
var _commaDelimExp = /,\s*/g;
var _strictNumExp = /(?:-?\.?\d|\.)+/gi;
var _numExp = /[-+=.]*\d+[.e\-+]*\d*[e\-+]*\d*/g;
var _numWithUnitExp = /[-+=.]*\d+[.e-]*\d*[a-z%]*/g;
var _complexStringNumExp = /[-+=.]*\d+\.?\d*(?:e-|e\+)?\d*/gi;
var _relExp = /[+-]=-?[.\d]+/;
var _delimitedValueExp = /[^,'"\[\]\s]+/gi;
var _unitExp = /^[+\-=e\s\d]*\d+[.\d]*([a-z]*|%)\s*$/i;
var _globalTimeline;
var _win;
var _coreInitted;
var _doc;
var _globals = {};
var _installScope = {};
var _coreReady;
var _install = function _install2(scope) {
  return (_installScope = _merge(scope, _globals)) && gsap;
};
var _missingPlugin = function _missingPlugin2(property, value) {
  return console.warn("Invalid property", property, "set to", value, "Missing plugin? gsap.registerPlugin()");
};
var _warn = function _warn2(message, suppress) {
  return !suppress && console.warn(message);
};
var _addGlobal = function _addGlobal2(name, obj) {
  return name && (_globals[name] = obj) && _installScope && (_installScope[name] = obj) || _globals;
};
var _emptyFunc = function _emptyFunc2() {
  return 0;
};
var _startAtRevertConfig = {
  suppressEvents: true,
  isStart: true,
  kill: false
};
var _revertConfigNoKill = {
  suppressEvents: true,
  kill: false
};
var _revertConfig = {
  suppressEvents: true
};
var _reservedProps = {};
var _lazyTweens = [];
var _lazyLookup = {};
var _lastRenderedFrame;
var _plugins = {};
var _effects = {};
var _nextGCFrame = 30;
var _harnessPlugins = [];
var _callbackNames = "";
var _harness = function _harness2(targets) {
  var target = targets[0], harnessPlugin, i;
  _isObject(target) || _isFunction(target) || (targets = [targets]);
  if (!(harnessPlugin = (target._gsap || {}).harness)) {
    i = _harnessPlugins.length;
    while (i-- && !_harnessPlugins[i].targetTest(target)) {
    }
    harnessPlugin = _harnessPlugins[i];
  }
  i = targets.length;
  while (i--) {
    targets[i] && (targets[i]._gsap || (targets[i]._gsap = new GSCache(targets[i], harnessPlugin))) || targets.splice(i, 1);
  }
  return targets;
};
var _getCache = function _getCache2(target) {
  return target._gsap || _harness(toArray(target))[0]._gsap;
};
var _getProperty = function _getProperty2(target, property, v) {
  return (v = target[property]) && _isFunction(v) ? target[property]() : _isUndefined(v) && target.getAttribute && target.getAttribute(property) || v;
};
var _forEachName = function _forEachName2(names, func) {
  return (names = names.split(",")).forEach(func) || names;
};
var _round = function _round2(value) {
  return Math.round(value * 1e5) / 1e5 || 0;
};
var _roundPrecise = function _roundPrecise2(value) {
  return Math.round(value * 1e7) / 1e7 || 0;
};
var _parseRelative = function _parseRelative2(start, value) {
  var operator = value.charAt(0), end = parseFloat(value.substr(2));
  start = parseFloat(start);
  return operator === "+" ? start + end : operator === "-" ? start - end : operator === "*" ? start * end : start / end;
};
var _arrayContainsAny = function _arrayContainsAny2(toSearch, toFind) {
  var l = toFind.length, i = 0;
  for (; toSearch.indexOf(toFind[i]) < 0 && ++i < l; ) {
  }
  return i < l;
};
var _lazyRender = function _lazyRender2() {
  var l = _lazyTweens.length, a = _lazyTweens.slice(0), i, tween;
  _lazyLookup = {};
  _lazyTweens.length = 0;
  for (i = 0; i < l; i++) {
    tween = a[i];
    tween && tween._lazy && (tween.render(tween._lazy[0], tween._lazy[1], true)._lazy = 0);
  }
};
var _isRevertWorthy = function _isRevertWorthy2(animation) {
  return !!(animation._initted || animation._startAt || animation.add);
};
var _lazySafeRender = function _lazySafeRender2(animation, time, suppressEvents, force) {
  _lazyTweens.length && !_reverting && _lazyRender();
  animation.render(time, suppressEvents, force || !!(_reverting && time < 0 && _isRevertWorthy(animation)));
  _lazyTweens.length && !_reverting && _lazyRender();
};
var _numericIfPossible = function _numericIfPossible2(value) {
  var n = parseFloat(value);
  return (n || n === 0) && (value + "").match(_delimitedValueExp).length < 2 ? n : _isString(value) ? value.trim() : value;
};
var _passThrough = function _passThrough2(p) {
  return p;
};
var _setDefaults = function _setDefaults2(obj, defaults2) {
  for (var p in defaults2) {
    p in obj || (obj[p] = defaults2[p]);
  }
  return obj;
};
var _setKeyframeDefaults = function _setKeyframeDefaults2(excludeDuration) {
  return function(obj, defaults2) {
    for (var p in defaults2) {
      p in obj || p === "duration" && excludeDuration || p === "ease" || (obj[p] = defaults2[p]);
    }
  };
};
var _merge = function _merge2(base, toMerge) {
  for (var p in toMerge) {
    base[p] = toMerge[p];
  }
  return base;
};
var _mergeDeep = function _mergeDeep2(base, toMerge) {
  for (var p in toMerge) {
    p !== "__proto__" && p !== "constructor" && p !== "prototype" && (base[p] = _isObject(toMerge[p]) ? _mergeDeep2(base[p] || (base[p] = {}), toMerge[p]) : toMerge[p]);
  }
  return base;
};
var _copyExcluding = function _copyExcluding2(obj, excluding) {
  var copy = {}, p;
  for (p in obj) {
    p in excluding || (copy[p] = obj[p]);
  }
  return copy;
};
var _inheritDefaults = function _inheritDefaults2(vars) {
  var parent = vars.parent || _globalTimeline, func = vars.keyframes ? _setKeyframeDefaults(_isArray(vars.keyframes)) : _setDefaults;
  if (_isNotFalse(vars.inherit)) {
    while (parent) {
      func(vars, parent.vars.defaults);
      parent = parent.parent || parent._dp;
    }
  }
  return vars;
};
var _arraysMatch = function _arraysMatch2(a1, a2) {
  var i = a1.length, match = i === a2.length;
  while (match && i-- && a1[i] === a2[i]) {
  }
  return i < 0;
};
var _addLinkedListItem = function _addLinkedListItem2(parent, child, firstProp, lastProp, sortBy) {
  if (firstProp === void 0) {
    firstProp = "_first";
  }
  if (lastProp === void 0) {
    lastProp = "_last";
  }
  var prev = parent[lastProp], t;
  if (sortBy) {
    t = child[sortBy];
    while (prev && prev[sortBy] > t) {
      prev = prev._prev;
    }
  }
  if (prev) {
    child._next = prev._next;
    prev._next = child;
  } else {
    child._next = parent[firstProp];
    parent[firstProp] = child;
  }
  if (child._next) {
    child._next._prev = child;
  } else {
    parent[lastProp] = child;
  }
  child._prev = prev;
  child.parent = child._dp = parent;
  return child;
};
var _removeLinkedListItem = function _removeLinkedListItem2(parent, child, firstProp, lastProp) {
  if (firstProp === void 0) {
    firstProp = "_first";
  }
  if (lastProp === void 0) {
    lastProp = "_last";
  }
  var prev = child._prev, next = child._next;
  if (prev) {
    prev._next = next;
  } else if (parent[firstProp] === child) {
    parent[firstProp] = next;
  }
  if (next) {
    next._prev = prev;
  } else if (parent[lastProp] === child) {
    parent[lastProp] = prev;
  }
  child._next = child._prev = child.parent = null;
};
var _removeFromParent = function _removeFromParent2(child, onlyIfParentHasAutoRemove) {
  child.parent && (!onlyIfParentHasAutoRemove || child.parent.autoRemoveChildren) && child.parent.remove && child.parent.remove(child);
  child._act = 0;
};
var _uncache = function _uncache2(animation, child) {
  if (animation && (!child || child._end > animation._dur || child._start < 0)) {
    var a = animation;
    while (a) {
      a._dirty = 1;
      a = a.parent;
    }
  }
  return animation;
};
var _recacheAncestors = function _recacheAncestors2(animation) {
  var parent = animation.parent;
  while (parent && parent.parent) {
    parent._dirty = 1;
    parent.totalDuration();
    parent = parent.parent;
  }
  return animation;
};
var _rewindStartAt = function _rewindStartAt2(tween, totalTime, suppressEvents, force) {
  return tween._startAt && (_reverting ? tween._startAt.revert(_revertConfigNoKill) : tween.vars.immediateRender && !tween.vars.autoRevert || tween._startAt.render(totalTime, true, force));
};
var _hasNoPausedAncestors = function _hasNoPausedAncestors2(animation) {
  return !animation || animation._ts && _hasNoPausedAncestors2(animation.parent);
};
var _elapsedCycleDuration = function _elapsedCycleDuration2(animation) {
  return animation._repeat ? _animationCycle(animation._tTime, animation = animation.duration() + animation._rDelay) * animation : 0;
};
var _animationCycle = function _animationCycle2(tTime, cycleDuration) {
  var whole = Math.floor(tTime = _roundPrecise(tTime / cycleDuration));
  return tTime && whole === tTime ? whole - 1 : whole;
};
var _parentToChildTotalTime = function _parentToChildTotalTime2(parentTime, child) {
  return (parentTime - child._start) * child._ts + (child._ts >= 0 ? 0 : child._dirty ? child.totalDuration() : child._tDur);
};
var _setEnd = function _setEnd2(animation) {
  return animation._end = _roundPrecise(animation._start + (animation._tDur / Math.abs(animation._ts || animation._rts || _tinyNum) || 0));
};
var _alignPlayhead = function _alignPlayhead2(animation, totalTime) {
  var parent = animation._dp;
  if (parent && parent.smoothChildTiming && animation._ts) {
    animation._start = _roundPrecise(parent._time - (animation._ts > 0 ? totalTime / animation._ts : ((animation._dirty ? animation.totalDuration() : animation._tDur) - totalTime) / -animation._ts));
    _setEnd(animation);
    parent._dirty || _uncache(parent, animation);
  }
  return animation;
};
var _postAddChecks = function _postAddChecks2(timeline2, child) {
  var t;
  if (child._time || !child._dur && child._initted || child._start < timeline2._time && (child._dur || !child.add)) {
    t = _parentToChildTotalTime(timeline2.rawTime(), child);
    if (!child._dur || _clamp(0, child.totalDuration(), t) - child._tTime > _tinyNum) {
      child.render(t, true);
    }
  }
  if (_uncache(timeline2, child)._dp && timeline2._initted && timeline2._time >= timeline2._dur && timeline2._ts) {
    if (timeline2._dur < timeline2.duration()) {
      t = timeline2;
      while (t._dp) {
        t.rawTime() >= 0 && t.totalTime(t._tTime);
        t = t._dp;
      }
    }
    timeline2._zTime = -_tinyNum;
  }
};
var _addToTimeline = function _addToTimeline2(timeline2, child, position, skipChecks) {
  child.parent && _removeFromParent(child);
  child._start = _roundPrecise((_isNumber(position) ? position : position || timeline2 !== _globalTimeline ? _parsePosition(timeline2, position, child) : timeline2._time) + child._delay);
  child._end = _roundPrecise(child._start + (child.totalDuration() / Math.abs(child.timeScale()) || 0));
  _addLinkedListItem(timeline2, child, "_first", "_last", timeline2._sort ? "_start" : 0);
  _isFromOrFromStart(child) || (timeline2._recent = child);
  skipChecks || _postAddChecks(timeline2, child);
  timeline2._ts < 0 && _alignPlayhead(timeline2, timeline2._tTime);
  return timeline2;
};
var _scrollTrigger = function _scrollTrigger2(animation, trigger) {
  return (_globals.ScrollTrigger || _missingPlugin("scrollTrigger", trigger)) && _globals.ScrollTrigger.create(trigger, animation);
};
var _attemptInitTween = function _attemptInitTween2(tween, time, force, suppressEvents, tTime) {
  _initTween(tween, time, tTime);
  if (!tween._initted) {
    return 1;
  }
  if (!force && tween._pt && !_reverting && (tween._dur && tween.vars.lazy !== false || !tween._dur && tween.vars.lazy) && _lastRenderedFrame !== _ticker.frame) {
    _lazyTweens.push(tween);
    tween._lazy = [tTime, suppressEvents];
    return 1;
  }
};
var _parentPlayheadIsBeforeStart = function _parentPlayheadIsBeforeStart2(_ref) {
  var parent = _ref.parent;
  return parent && parent._ts && parent._initted && !parent._lock && (parent.rawTime() < 0 || _parentPlayheadIsBeforeStart2(parent));
};
var _isFromOrFromStart = function _isFromOrFromStart2(_ref2) {
  var data = _ref2.data;
  return data === "isFromStart" || data === "isStart";
};
var _renderZeroDurationTween = function _renderZeroDurationTween2(tween, totalTime, suppressEvents, force) {
  var prevRatio = tween.ratio, ratio = totalTime < 0 || !totalTime && (!tween._start && _parentPlayheadIsBeforeStart(tween) && !(!tween._initted && _isFromOrFromStart(tween)) || (tween._ts < 0 || tween._dp._ts < 0) && !_isFromOrFromStart(tween)) ? 0 : 1, repeatDelay = tween._rDelay, tTime = 0, pt, iteration, prevIteration;
  if (repeatDelay && tween._repeat) {
    tTime = _clamp(0, tween._tDur, totalTime);
    iteration = _animationCycle(tTime, repeatDelay);
    tween._yoyo && iteration & 1 && (ratio = 1 - ratio);
    if (iteration !== _animationCycle(tween._tTime, repeatDelay)) {
      prevRatio = 1 - ratio;
      tween.vars.repeatRefresh && tween._initted && tween.invalidate();
    }
  }
  if (ratio !== prevRatio || _reverting || force || tween._zTime === _tinyNum || !totalTime && tween._zTime) {
    if (!tween._initted && _attemptInitTween(tween, totalTime, force, suppressEvents, tTime)) {
      return;
    }
    prevIteration = tween._zTime;
    tween._zTime = totalTime || (suppressEvents ? _tinyNum : 0);
    suppressEvents || (suppressEvents = totalTime && !prevIteration);
    tween.ratio = ratio;
    tween._from && (ratio = 1 - ratio);
    tween._time = 0;
    tween._tTime = tTime;
    pt = tween._pt;
    while (pt) {
      pt.r(ratio, pt.d);
      pt = pt._next;
    }
    totalTime < 0 && _rewindStartAt(tween, totalTime, suppressEvents, true);
    tween._onUpdate && !suppressEvents && _callback(tween, "onUpdate");
    tTime && tween._repeat && !suppressEvents && tween.parent && _callback(tween, "onRepeat");
    if ((totalTime >= tween._tDur || totalTime < 0) && tween.ratio === ratio) {
      ratio && _removeFromParent(tween, 1);
      if (!suppressEvents && !_reverting) {
        _callback(tween, ratio ? "onComplete" : "onReverseComplete", true);
        tween._prom && tween._prom();
      }
    }
  } else if (!tween._zTime) {
    tween._zTime = totalTime;
  }
};
var _findNextPauseTween = function _findNextPauseTween2(animation, prevTime, time) {
  var child;
  if (time > prevTime) {
    child = animation._first;
    while (child && child._start <= time) {
      if (child.data === "isPause" && child._start > prevTime) {
        return child;
      }
      child = child._next;
    }
  } else {
    child = animation._last;
    while (child && child._start >= time) {
      if (child.data === "isPause" && child._start < prevTime) {
        return child;
      }
      child = child._prev;
    }
  }
};
var _setDuration = function _setDuration2(animation, duration, skipUncache, leavePlayhead) {
  var repeat = animation._repeat, dur = _roundPrecise(duration) || 0, totalProgress = animation._tTime / animation._tDur;
  totalProgress && !leavePlayhead && (animation._time *= dur / animation._dur);
  animation._dur = dur;
  animation._tDur = !repeat ? dur : repeat < 0 ? 1e10 : _roundPrecise(dur * (repeat + 1) + animation._rDelay * repeat);
  totalProgress > 0 && !leavePlayhead && _alignPlayhead(animation, animation._tTime = animation._tDur * totalProgress);
  animation.parent && _setEnd(animation);
  skipUncache || _uncache(animation.parent, animation);
  return animation;
};
var _onUpdateTotalDuration = function _onUpdateTotalDuration2(animation) {
  return animation instanceof Timeline ? _uncache(animation) : _setDuration(animation, animation._dur);
};
var _zeroPosition = {
  _start: 0,
  endTime: _emptyFunc,
  totalDuration: _emptyFunc
};
var _parsePosition = function _parsePosition2(animation, position, percentAnimation) {
  var labels = animation.labels, recent = animation._recent || _zeroPosition, clippedDuration = animation.duration() >= _bigNum ? recent.endTime(false) : animation._dur, i, offset, isPercent;
  if (_isString(position) && (isNaN(position) || position in labels)) {
    offset = position.charAt(0);
    isPercent = position.substr(-1) === "%";
    i = position.indexOf("=");
    if (offset === "<" || offset === ">") {
      i >= 0 && (position = position.replace(/=/, ""));
      return (offset === "<" ? recent._start : recent.endTime(recent._repeat >= 0)) + (parseFloat(position.substr(1)) || 0) * (isPercent ? (i < 0 ? recent : percentAnimation).totalDuration() / 100 : 1);
    }
    if (i < 0) {
      position in labels || (labels[position] = clippedDuration);
      return labels[position];
    }
    offset = parseFloat(position.charAt(i - 1) + position.substr(i + 1));
    if (isPercent && percentAnimation) {
      offset = offset / 100 * (_isArray(percentAnimation) ? percentAnimation[0] : percentAnimation).totalDuration();
    }
    return i > 1 ? _parsePosition2(animation, position.substr(0, i - 1), percentAnimation) + offset : clippedDuration + offset;
  }
  return position == null ? clippedDuration : +position;
};
var _createTweenType = function _createTweenType2(type, params, timeline2) {
  var isLegacy = _isNumber(params[1]), varsIndex = (isLegacy ? 2 : 1) + (type < 2 ? 0 : 1), vars = params[varsIndex], irVars, parent;
  isLegacy && (vars.duration = params[1]);
  vars.parent = timeline2;
  if (type) {
    irVars = vars;
    parent = timeline2;
    while (parent && !("immediateRender" in irVars)) {
      irVars = parent.vars.defaults || {};
      parent = _isNotFalse(parent.vars.inherit) && parent.parent;
    }
    vars.immediateRender = _isNotFalse(irVars.immediateRender);
    type < 2 ? vars.runBackwards = 1 : vars.startAt = params[varsIndex - 1];
  }
  return new Tween(params[0], vars, params[varsIndex + 1]);
};
var _conditionalReturn = function _conditionalReturn2(value, func) {
  return value || value === 0 ? func(value) : func;
};
var _clamp = function _clamp2(min, max, value) {
  return value < min ? min : value > max ? max : value;
};
var getUnit = function getUnit2(value, v) {
  return !_isString(value) || !(v = _unitExp.exec(value)) ? "" : v[1];
};
var clamp = function clamp2(min, max, value) {
  return _conditionalReturn(value, function(v) {
    return _clamp(min, max, v);
  });
};
var _slice = [].slice;
var _isArrayLike = function _isArrayLike2(value, nonEmpty) {
  return value && _isObject(value) && "length" in value && (!nonEmpty && !value.length || value.length - 1 in value && _isObject(value[0])) && !value.nodeType && value !== _win;
};
var _flatten = function _flatten2(ar, leaveStrings, accumulator) {
  if (accumulator === void 0) {
    accumulator = [];
  }
  return ar.forEach(function(value) {
    var _accumulator;
    return _isString(value) && !leaveStrings || _isArrayLike(value, 1) ? (_accumulator = accumulator).push.apply(_accumulator, toArray(value)) : accumulator.push(value);
  }) || accumulator;
};
var toArray = function toArray2(value, scope, leaveStrings) {
  return _context && !scope && _context.selector ? _context.selector(value) : _isString(value) && !leaveStrings && (_coreInitted || !_wake()) ? _slice.call((scope || _doc).querySelectorAll(value), 0) : _isArray(value) ? _flatten(value, leaveStrings) : _isArrayLike(value) ? _slice.call(value, 0) : value ? [value] : [];
};
var selector = function selector2(value) {
  value = toArray(value)[0] || _warn("Invalid scope") || {};
  return function(v) {
    var el = value.current || value.nativeElement || value;
    return toArray(v, el.querySelectorAll ? el : el === value ? _warn("Invalid scope") || _doc.createElement("div") : value);
  };
};
var shuffle = function shuffle2(a) {
  return a.sort(function() {
    return 0.5 - Math.random();
  });
};
var distribute = function distribute2(v) {
  if (_isFunction(v)) {
    return v;
  }
  var vars = _isObject(v) ? v : {
    each: v
  }, ease = _parseEase(vars.ease), from = vars.from || 0, base = parseFloat(vars.base) || 0, cache = {}, isDecimal = from > 0 && from < 1, ratios = isNaN(from) || isDecimal, axis = vars.axis, ratioX = from, ratioY = from;
  if (_isString(from)) {
    ratioX = ratioY = {
      center: 0.5,
      edges: 0.5,
      end: 1
    }[from] || 0;
  } else if (!isDecimal && ratios) {
    ratioX = from[0];
    ratioY = from[1];
  }
  return function(i, target, a) {
    var l = (a || vars).length, distances = cache[l], originX, originY, x, y, d, j, max, min, wrapAt;
    if (!distances) {
      wrapAt = vars.grid === "auto" ? 0 : (vars.grid || [1, _bigNum])[1];
      if (!wrapAt) {
        max = -_bigNum;
        while (max < (max = a[wrapAt++].getBoundingClientRect().left) && wrapAt < l) {
        }
        wrapAt < l && wrapAt--;
      }
      distances = cache[l] = [];
      originX = ratios ? Math.min(wrapAt, l) * ratioX - 0.5 : from % wrapAt;
      originY = wrapAt === _bigNum ? 0 : ratios ? l * ratioY / wrapAt - 0.5 : from / wrapAt | 0;
      max = 0;
      min = _bigNum;
      for (j = 0; j < l; j++) {
        x = j % wrapAt - originX;
        y = originY - (j / wrapAt | 0);
        distances[j] = d = !axis ? _sqrt(x * x + y * y) : Math.abs(axis === "y" ? y : x);
        d > max && (max = d);
        d < min && (min = d);
      }
      from === "random" && shuffle(distances);
      distances.max = max - min;
      distances.min = min;
      distances.v = l = (parseFloat(vars.amount) || parseFloat(vars.each) * (wrapAt > l ? l - 1 : !axis ? Math.max(wrapAt, l / wrapAt) : axis === "y" ? l / wrapAt : wrapAt) || 0) * (from === "edges" ? -1 : 1);
      distances.b = l < 0 ? base - l : base;
      distances.u = getUnit(vars.amount || vars.each) || 0;
      ease = ease && l < 0 ? _invertEase(ease) : ease;
    }
    l = (distances[i] - distances.min) / distances.max || 0;
    return _roundPrecise(distances.b + (ease ? ease(l) : l) * distances.v) + distances.u;
  };
};
var _roundModifier = function _roundModifier2(v) {
  var p = Math.pow(10, ((v + "").split(".")[1] || "").length);
  return function(raw) {
    var n = _roundPrecise(Math.round(parseFloat(raw) / v) * v * p);
    return (n - n % 1) / p + (_isNumber(raw) ? 0 : getUnit(raw));
  };
};
var snap = function snap2(snapTo, value) {
  var isArray = _isArray(snapTo), radius, is2D;
  if (!isArray && _isObject(snapTo)) {
    radius = isArray = snapTo.radius || _bigNum;
    if (snapTo.values) {
      snapTo = toArray(snapTo.values);
      if (is2D = !_isNumber(snapTo[0])) {
        radius *= radius;
      }
    } else {
      snapTo = _roundModifier(snapTo.increment);
    }
  }
  return _conditionalReturn(value, !isArray ? _roundModifier(snapTo) : _isFunction(snapTo) ? function(raw) {
    is2D = snapTo(raw);
    return Math.abs(is2D - raw) <= radius ? is2D : raw;
  } : function(raw) {
    var x = parseFloat(is2D ? raw.x : raw), y = parseFloat(is2D ? raw.y : 0), min = _bigNum, closest = 0, i = snapTo.length, dx, dy;
    while (i--) {
      if (is2D) {
        dx = snapTo[i].x - x;
        dy = snapTo[i].y - y;
        dx = dx * dx + dy * dy;
      } else {
        dx = Math.abs(snapTo[i] - x);
      }
      if (dx < min) {
        min = dx;
        closest = i;
      }
    }
    closest = !radius || min <= radius ? snapTo[closest] : raw;
    return is2D || closest === raw || _isNumber(raw) ? closest : closest + getUnit(raw);
  });
};
var random = function random2(min, max, roundingIncrement, returnFunction) {
  return _conditionalReturn(_isArray(min) ? !max : roundingIncrement === true ? !!(roundingIncrement = 0) : !returnFunction, function() {
    return _isArray(min) ? min[~~(Math.random() * min.length)] : (roundingIncrement = roundingIncrement || 1e-5) && (returnFunction = roundingIncrement < 1 ? Math.pow(10, (roundingIncrement + "").length - 2) : 1) && Math.floor(Math.round((min - roundingIncrement / 2 + Math.random() * (max - min + roundingIncrement * 0.99)) / roundingIncrement) * roundingIncrement * returnFunction) / returnFunction;
  });
};
var pipe = function pipe2() {
  for (var _len = arguments.length, functions = new Array(_len), _key = 0; _key < _len; _key++) {
    functions[_key] = arguments[_key];
  }
  return function(value) {
    return functions.reduce(function(v, f) {
      return f(v);
    }, value);
  };
};
var unitize = function unitize2(func, unit) {
  return function(value) {
    return func(parseFloat(value)) + (unit || getUnit(value));
  };
};
var normalize = function normalize2(min, max, value) {
  return mapRange(min, max, 0, 1, value);
};
var _wrapArray = function _wrapArray2(a, wrapper, value) {
  return _conditionalReturn(value, function(index) {
    return a[~~wrapper(index)];
  });
};
var wrap = function wrap2(min, max, value) {
  var range = max - min;
  return _isArray(min) ? _wrapArray(min, wrap2(0, min.length), max) : _conditionalReturn(value, function(value2) {
    return (range + (value2 - min) % range) % range + min;
  });
};
var wrapYoyo = function wrapYoyo2(min, max, value) {
  var range = max - min, total = range * 2;
  return _isArray(min) ? _wrapArray(min, wrapYoyo2(0, min.length - 1), max) : _conditionalReturn(value, function(value2) {
    value2 = (total + (value2 - min) % total) % total || 0;
    return min + (value2 > range ? total - value2 : value2);
  });
};
var _replaceRandom = function _replaceRandom2(s) {
  return s.replace(_randomExp, function(match) {
    var arIndex = match.indexOf("[") + 1, values = match.substring(arIndex || 7, arIndex ? match.indexOf("]") : match.length - 1).split(_commaDelimExp);
    return random(arIndex ? values : +values[0], arIndex ? 0 : +values[1], +values[2] || 1e-5);
  });
};
var mapRange = function mapRange2(inMin, inMax, outMin, outMax, value) {
  var inRange = inMax - inMin, outRange = outMax - outMin;
  return _conditionalReturn(value, function(value2) {
    return outMin + ((value2 - inMin) / inRange * outRange || 0);
  });
};
var interpolate = function interpolate2(start, end, progress, mutate) {
  var func = isNaN(start + end) ? 0 : function(p2) {
    return (1 - p2) * start + p2 * end;
  };
  if (!func) {
    var isString = _isString(start), master = {}, p, i, interpolators, l, il;
    progress === true && (mutate = 1) && (progress = null);
    if (isString) {
      start = {
        p: start
      };
      end = {
        p: end
      };
    } else if (_isArray(start) && !_isArray(end)) {
      interpolators = [];
      l = start.length;
      il = l - 2;
      for (i = 1; i < l; i++) {
        interpolators.push(interpolate2(start[i - 1], start[i]));
      }
      l--;
      func = function func2(p2) {
        p2 *= l;
        var i2 = Math.min(il, ~~p2);
        return interpolators[i2](p2 - i2);
      };
      progress = end;
    } else if (!mutate) {
      start = _merge(_isArray(start) ? [] : {}, start);
    }
    if (!interpolators) {
      for (p in end) {
        _addPropTween.call(master, start, p, "get", end[p]);
      }
      func = function func2(p2) {
        return _renderPropTweens(p2, master) || (isString ? start.p : start);
      };
    }
  }
  return _conditionalReturn(progress, func);
};
var _getLabelInDirection = function _getLabelInDirection2(timeline2, fromTime, backward) {
  var labels = timeline2.labels, min = _bigNum, p, distance, label;
  for (p in labels) {
    distance = labels[p] - fromTime;
    if (distance < 0 === !!backward && distance && min > (distance = Math.abs(distance))) {
      label = p;
      min = distance;
    }
  }
  return label;
};
var _callback = function _callback2(animation, type, executeLazyFirst) {
  var v = animation.vars, callback = v[type], prevContext = _context, context3 = animation._ctx, params, scope, result;
  if (!callback) {
    return;
  }
  params = v[type + "Params"];
  scope = v.callbackScope || animation;
  executeLazyFirst && _lazyTweens.length && _lazyRender();
  context3 && (_context = context3);
  result = params ? callback.apply(scope, params) : callback.call(scope);
  _context = prevContext;
  return result;
};
var _interrupt = function _interrupt2(animation) {
  _removeFromParent(animation);
  animation.scrollTrigger && animation.scrollTrigger.kill(!!_reverting);
  animation.progress() < 1 && _callback(animation, "onInterrupt");
  return animation;
};
var _quickTween;
var _registerPluginQueue = [];
var _createPlugin = function _createPlugin2(config3) {
  if (!config3) return;
  config3 = !config3.name && config3["default"] || config3;
  if (_windowExists() || config3.headless) {
    var name = config3.name, isFunc = _isFunction(config3), Plugin = name && !isFunc && config3.init ? function() {
      this._props = [];
    } : config3, instanceDefaults = {
      init: _emptyFunc,
      render: _renderPropTweens,
      add: _addPropTween,
      kill: _killPropTweensOf,
      modifier: _addPluginModifier,
      rawVars: 0
    }, statics = {
      targetTest: 0,
      get: 0,
      getSetter: _getSetter,
      aliases: {},
      register: 0
    };
    _wake();
    if (config3 !== Plugin) {
      if (_plugins[name]) {
        return;
      }
      _setDefaults(Plugin, _setDefaults(_copyExcluding(config3, instanceDefaults), statics));
      _merge(Plugin.prototype, _merge(instanceDefaults, _copyExcluding(config3, statics)));
      _plugins[Plugin.prop = name] = Plugin;
      if (config3.targetTest) {
        _harnessPlugins.push(Plugin);
        _reservedProps[name] = 1;
      }
      name = (name === "css" ? "CSS" : name.charAt(0).toUpperCase() + name.substr(1)) + "Plugin";
    }
    _addGlobal(name, Plugin);
    config3.register && config3.register(gsap, Plugin, PropTween);
  } else {
    _registerPluginQueue.push(config3);
  }
};
var _255 = 255;
var _colorLookup = {
  aqua: [0, _255, _255],
  lime: [0, _255, 0],
  silver: [192, 192, 192],
  black: [0, 0, 0],
  maroon: [128, 0, 0],
  teal: [0, 128, 128],
  blue: [0, 0, _255],
  navy: [0, 0, 128],
  white: [_255, _255, _255],
  olive: [128, 128, 0],
  yellow: [_255, _255, 0],
  orange: [_255, 165, 0],
  gray: [128, 128, 128],
  purple: [128, 0, 128],
  green: [0, 128, 0],
  red: [_255, 0, 0],
  pink: [_255, 192, 203],
  cyan: [0, _255, _255],
  transparent: [_255, _255, _255, 0]
};
var _hue = function _hue2(h, m1, m2) {
  h += h < 0 ? 1 : h > 1 ? -1 : 0;
  return (h * 6 < 1 ? m1 + (m2 - m1) * h * 6 : h < 0.5 ? m2 : h * 3 < 2 ? m1 + (m2 - m1) * (2 / 3 - h) * 6 : m1) * _255 + 0.5 | 0;
};
var splitColor = function splitColor2(v, toHSL, forceAlpha) {
  var a = !v ? _colorLookup.black : _isNumber(v) ? [v >> 16, v >> 8 & _255, v & _255] : 0, r, g, b, h, s, l, max, min, d, wasHSL;
  if (!a) {
    if (v.substr(-1) === ",") {
      v = v.substr(0, v.length - 1);
    }
    if (_colorLookup[v]) {
      a = _colorLookup[v];
    } else if (v.charAt(0) === "#") {
      if (v.length < 6) {
        r = v.charAt(1);
        g = v.charAt(2);
        b = v.charAt(3);
        v = "#" + r + r + g + g + b + b + (v.length === 5 ? v.charAt(4) + v.charAt(4) : "");
      }
      if (v.length === 9) {
        a = parseInt(v.substr(1, 6), 16);
        return [a >> 16, a >> 8 & _255, a & _255, parseInt(v.substr(7), 16) / 255];
      }
      v = parseInt(v.substr(1), 16);
      a = [v >> 16, v >> 8 & _255, v & _255];
    } else if (v.substr(0, 3) === "hsl") {
      a = wasHSL = v.match(_strictNumExp);
      if (!toHSL) {
        h = +a[0] % 360 / 360;
        s = +a[1] / 100;
        l = +a[2] / 100;
        g = l <= 0.5 ? l * (s + 1) : l + s - l * s;
        r = l * 2 - g;
        a.length > 3 && (a[3] *= 1);
        a[0] = _hue(h + 1 / 3, r, g);
        a[1] = _hue(h, r, g);
        a[2] = _hue(h - 1 / 3, r, g);
      } else if (~v.indexOf("=")) {
        a = v.match(_numExp);
        forceAlpha && a.length < 4 && (a[3] = 1);
        return a;
      }
    } else {
      a = v.match(_strictNumExp) || _colorLookup.transparent;
    }
    a = a.map(Number);
  }
  if (toHSL && !wasHSL) {
    r = a[0] / _255;
    g = a[1] / _255;
    b = a[2] / _255;
    max = Math.max(r, g, b);
    min = Math.min(r, g, b);
    l = (max + min) / 2;
    if (max === min) {
      h = s = 0;
    } else {
      d = max - min;
      s = l > 0.5 ? d / (2 - max - min) : d / (max + min);
      h = max === r ? (g - b) / d + (g < b ? 6 : 0) : max === g ? (b - r) / d + 2 : (r - g) / d + 4;
      h *= 60;
    }
    a[0] = ~~(h + 0.5);
    a[1] = ~~(s * 100 + 0.5);
    a[2] = ~~(l * 100 + 0.5);
  }
  forceAlpha && a.length < 4 && (a[3] = 1);
  return a;
};
var _colorOrderData = function _colorOrderData2(v) {
  var values = [], c = [], i = -1;
  v.split(_colorExp).forEach(function(v2) {
    var a = v2.match(_numWithUnitExp) || [];
    values.push.apply(values, a);
    c.push(i += a.length + 1);
  });
  values.c = c;
  return values;
};
var _formatColors = function _formatColors2(s, toHSL, orderMatchData) {
  var result = "", colors = (s + result).match(_colorExp), type = toHSL ? "hsla(" : "rgba(", i = 0, c, shell, d, l;
  if (!colors) {
    return s;
  }
  colors = colors.map(function(color) {
    return (color = splitColor(color, toHSL, 1)) && type + (toHSL ? color[0] + "," + color[1] + "%," + color[2] + "%," + color[3] : color.join(",")) + ")";
  });
  if (orderMatchData) {
    d = _colorOrderData(s);
    c = orderMatchData.c;
    if (c.join(result) !== d.c.join(result)) {
      shell = s.replace(_colorExp, "1").split(_numWithUnitExp);
      l = shell.length - 1;
      for (; i < l; i++) {
        result += shell[i] + (~c.indexOf(i) ? colors.shift() || type + "0,0,0,0)" : (d.length ? d : colors.length ? colors : orderMatchData).shift());
      }
    }
  }
  if (!shell) {
    shell = s.split(_colorExp);
    l = shell.length - 1;
    for (; i < l; i++) {
      result += shell[i] + colors[i];
    }
  }
  return result + shell[l];
};
var _colorExp = function() {
  var s = "(?:\\b(?:(?:rgb|rgba|hsl|hsla)\\(.+?\\))|\\B#(?:[0-9a-f]{3,4}){1,2}\\b", p;
  for (p in _colorLookup) {
    s += "|" + p + "\\b";
  }
  return new RegExp(s + ")", "gi");
}();
var _hslExp = /hsl[a]?\(/;
var _colorStringFilter = function _colorStringFilter2(a) {
  var combined = a.join(" "), toHSL;
  _colorExp.lastIndex = 0;
  if (_colorExp.test(combined)) {
    toHSL = _hslExp.test(combined);
    a[1] = _formatColors(a[1], toHSL);
    a[0] = _formatColors(a[0], toHSL, _colorOrderData(a[1]));
    return true;
  }
};
var _tickerActive;
var _ticker = function() {
  var _getTime3 = Date.now, _lagThreshold = 500, _adjustedLag = 33, _startTime = _getTime3(), _lastUpdate = _startTime, _gap = 1e3 / 240, _nextTime = _gap, _listeners3 = [], _id, _req, _raf, _self, _delta, _i2, _tick = function _tick2(v) {
    var elapsed = _getTime3() - _lastUpdate, manual = v === true, overlap, dispatch, time, frame;
    (elapsed > _lagThreshold || elapsed < 0) && (_startTime += elapsed - _adjustedLag);
    _lastUpdate += elapsed;
    time = _lastUpdate - _startTime;
    overlap = time - _nextTime;
    if (overlap > 0 || manual) {
      frame = ++_self.frame;
      _delta = time - _self.time * 1e3;
      _self.time = time = time / 1e3;
      _nextTime += overlap + (overlap >= _gap ? 4 : _gap - overlap);
      dispatch = 1;
    }
    manual || (_id = _req(_tick2));
    if (dispatch) {
      for (_i2 = 0; _i2 < _listeners3.length; _i2++) {
        _listeners3[_i2](time, _delta, frame, v);
      }
    }
  };
  _self = {
    time: 0,
    frame: 0,
    tick: function tick() {
      _tick(true);
    },
    deltaRatio: function deltaRatio(fps) {
      return _delta / (1e3 / (fps || 60));
    },
    wake: function wake() {
      if (_coreReady) {
        if (!_coreInitted && _windowExists()) {
          _win = _coreInitted = window;
          _doc = _win.document || {};
          _globals.gsap = gsap;
          (_win.gsapVersions || (_win.gsapVersions = [])).push(gsap.version);
          _install(_installScope || _win.GreenSockGlobals || !_win.gsap && _win || {});
          _registerPluginQueue.forEach(_createPlugin);
        }
        _raf = typeof requestAnimationFrame !== "undefined" && requestAnimationFrame;
        _id && _self.sleep();
        _req = _raf || function(f) {
          return setTimeout(f, _nextTime - _self.time * 1e3 + 1 | 0);
        };
        _tickerActive = 1;
        _tick(2);
      }
    },
    sleep: function sleep() {
      (_raf ? cancelAnimationFrame : clearTimeout)(_id);
      _tickerActive = 0;
      _req = _emptyFunc;
    },
    lagSmoothing: function lagSmoothing(threshold, adjustedLag) {
      _lagThreshold = threshold || Infinity;
      _adjustedLag = Math.min(adjustedLag || 33, _lagThreshold);
    },
    fps: function fps(_fps) {
      _gap = 1e3 / (_fps || 240);
      _nextTime = _self.time * 1e3 + _gap;
    },
    add: function add(callback, once, prioritize) {
      var func = once ? function(t, d, f, v) {
        callback(t, d, f, v);
        _self.remove(func);
      } : callback;
      _self.remove(callback);
      _listeners3[prioritize ? "unshift" : "push"](func);
      _wake();
      return func;
    },
    remove: function remove(callback, i) {
      ~(i = _listeners3.indexOf(callback)) && _listeners3.splice(i, 1) && _i2 >= i && _i2--;
    },
    _listeners: _listeners3
  };
  return _self;
}();
var _wake = function _wake2() {
  return !_tickerActive && _ticker.wake();
};
var _easeMap = {};
var _customEaseExp = /^[\d.\-M][\d.\-,\s]/;
var _quotesExp = /["']/g;
var _parseObjectInString = function _parseObjectInString2(value) {
  var obj = {}, split = value.substr(1, value.length - 3).split(":"), key = split[0], i = 1, l = split.length, index, val, parsedVal;
  for (; i < l; i++) {
    val = split[i];
    index = i !== l - 1 ? val.lastIndexOf(",") : val.length;
    parsedVal = val.substr(0, index);
    obj[key] = isNaN(parsedVal) ? parsedVal.replace(_quotesExp, "").trim() : +parsedVal;
    key = val.substr(index + 1).trim();
  }
  return obj;
};
var _valueInParentheses = function _valueInParentheses2(value) {
  var open = value.indexOf("(") + 1, close = value.indexOf(")"), nested = value.indexOf("(", open);
  return value.substring(open, ~nested && nested < close ? value.indexOf(")", close + 1) : close);
};
var _configEaseFromString = function _configEaseFromString2(name) {
  var split = (name + "").split("("), ease = _easeMap[split[0]];
  return ease && split.length > 1 && ease.config ? ease.config.apply(null, ~name.indexOf("{") ? [_parseObjectInString(split[1])] : _valueInParentheses(name).split(",").map(_numericIfPossible)) : _easeMap._CE && _customEaseExp.test(name) ? _easeMap._CE("", name) : ease;
};
var _invertEase = function _invertEase2(ease) {
  return function(p) {
    return 1 - ease(1 - p);
  };
};
var _propagateYoyoEase = function _propagateYoyoEase2(timeline2, isYoyo) {
  var child = timeline2._first, ease;
  while (child) {
    if (child instanceof Timeline) {
      _propagateYoyoEase2(child, isYoyo);
    } else if (child.vars.yoyoEase && (!child._yoyo || !child._repeat) && child._yoyo !== isYoyo) {
      if (child.timeline) {
        _propagateYoyoEase2(child.timeline, isYoyo);
      } else {
        ease = child._ease;
        child._ease = child._yEase;
        child._yEase = ease;
        child._yoyo = isYoyo;
      }
    }
    child = child._next;
  }
};
var _parseEase = function _parseEase2(ease, defaultEase) {
  return !ease ? defaultEase : (_isFunction(ease) ? ease : _easeMap[ease] || _configEaseFromString(ease)) || defaultEase;
};
var _insertEase = function _insertEase2(names, easeIn, easeOut, easeInOut) {
  if (easeOut === void 0) {
    easeOut = function easeOut2(p) {
      return 1 - easeIn(1 - p);
    };
  }
  if (easeInOut === void 0) {
    easeInOut = function easeInOut2(p) {
      return p < 0.5 ? easeIn(p * 2) / 2 : 1 - easeIn((1 - p) * 2) / 2;
    };
  }
  var ease = {
    easeIn,
    easeOut,
    easeInOut
  }, lowercaseName;
  _forEachName(names, function(name) {
    _easeMap[name] = _globals[name] = ease;
    _easeMap[lowercaseName = name.toLowerCase()] = easeOut;
    for (var p in ease) {
      _easeMap[lowercaseName + (p === "easeIn" ? ".in" : p === "easeOut" ? ".out" : ".inOut")] = _easeMap[name + "." + p] = ease[p];
    }
  });
  return ease;
};
var _easeInOutFromOut = function _easeInOutFromOut2(easeOut) {
  return function(p) {
    return p < 0.5 ? (1 - easeOut(1 - p * 2)) / 2 : 0.5 + easeOut((p - 0.5) * 2) / 2;
  };
};
var _configElastic = function _configElastic2(type, amplitude, period) {
  var p1 = amplitude >= 1 ? amplitude : 1, p2 = (period || (type ? 0.3 : 0.45)) / (amplitude < 1 ? amplitude : 1), p3 = p2 / _2PI * (Math.asin(1 / p1) || 0), easeOut = function easeOut2(p) {
    return p === 1 ? 1 : p1 * Math.pow(2, -10 * p) * _sin((p - p3) * p2) + 1;
  }, ease = type === "out" ? easeOut : type === "in" ? function(p) {
    return 1 - easeOut(1 - p);
  } : _easeInOutFromOut(easeOut);
  p2 = _2PI / p2;
  ease.config = function(amplitude2, period2) {
    return _configElastic2(type, amplitude2, period2);
  };
  return ease;
};
var _configBack = function _configBack2(type, overshoot) {
  if (overshoot === void 0) {
    overshoot = 1.70158;
  }
  var easeOut = function easeOut2(p) {
    return p ? --p * p * ((overshoot + 1) * p + overshoot) + 1 : 0;
  }, ease = type === "out" ? easeOut : type === "in" ? function(p) {
    return 1 - easeOut(1 - p);
  } : _easeInOutFromOut(easeOut);
  ease.config = function(overshoot2) {
    return _configBack2(type, overshoot2);
  };
  return ease;
};
_forEachName("Linear,Quad,Cubic,Quart,Quint,Strong", function(name, i) {
  var power = i < 5 ? i + 1 : i;
  _insertEase(name + ",Power" + (power - 1), i ? function(p) {
    return Math.pow(p, power);
  } : function(p) {
    return p;
  }, function(p) {
    return 1 - Math.pow(1 - p, power);
  }, function(p) {
    return p < 0.5 ? Math.pow(p * 2, power) / 2 : 1 - Math.pow((1 - p) * 2, power) / 2;
  });
});
_easeMap.Linear.easeNone = _easeMap.none = _easeMap.Linear.easeIn;
_insertEase("Elastic", _configElastic("in"), _configElastic("out"), _configElastic());
(function(n, c) {
  var n1 = 1 / c, n2 = 2 * n1, n3 = 2.5 * n1, easeOut = function easeOut2(p) {
    return p < n1 ? n * p * p : p < n2 ? n * Math.pow(p - 1.5 / c, 2) + 0.75 : p < n3 ? n * (p -= 2.25 / c) * p + 0.9375 : n * Math.pow(p - 2.625 / c, 2) + 0.984375;
  };
  _insertEase("Bounce", function(p) {
    return 1 - easeOut(1 - p);
  }, easeOut);
})(7.5625, 2.75);
_insertEase("Expo", function(p) {
  return Math.pow(2, 10 * (p - 1)) * p + p * p * p * p * p * p * (1 - p);
});
_insertEase("Circ", function(p) {
  return -(_sqrt(1 - p * p) - 1);
});
_insertEase("Sine", function(p) {
  return p === 1 ? 1 : -_cos(p * _HALF_PI) + 1;
});
_insertEase("Back", _configBack("in"), _configBack("out"), _configBack());
_easeMap.SteppedEase = _easeMap.steps = _globals.SteppedEase = {
  config: function config(steps, immediateStart) {
    if (steps === void 0) {
      steps = 1;
    }
    var p1 = 1 / steps, p2 = steps + (immediateStart ? 0 : 1), p3 = immediateStart ? 1 : 0, max = 1 - _tinyNum;
    return function(p) {
      return ((p2 * _clamp(0, max, p) | 0) + p3) * p1;
    };
  }
};
_defaults.ease = _easeMap["quad.out"];
_forEachName("onComplete,onUpdate,onStart,onRepeat,onReverseComplete,onInterrupt", function(name) {
  return _callbackNames += name + "," + name + "Params,";
});
var GSCache = function GSCache2(target, harness) {
  this.id = _gsID++;
  target._gsap = this;
  this.target = target;
  this.harness = harness;
  this.get = harness ? harness.get : _getProperty;
  this.set = harness ? harness.getSetter : _getSetter;
};
var Animation = /* @__PURE__ */ function() {
  function Animation2(vars) {
    this.vars = vars;
    this._delay = +vars.delay || 0;
    if (this._repeat = vars.repeat === Infinity ? -2 : vars.repeat || 0) {
      this._rDelay = vars.repeatDelay || 0;
      this._yoyo = !!vars.yoyo || !!vars.yoyoEase;
    }
    this._ts = 1;
    _setDuration(this, +vars.duration, 1, 1);
    this.data = vars.data;
    if (_context) {
      this._ctx = _context;
      _context.data.push(this);
    }
    _tickerActive || _ticker.wake();
  }
  var _proto = Animation2.prototype;
  _proto.delay = function delay(value) {
    if (value || value === 0) {
      this.parent && this.parent.smoothChildTiming && this.startTime(this._start + value - this._delay);
      this._delay = value;
      return this;
    }
    return this._delay;
  };
  _proto.duration = function duration(value) {
    return arguments.length ? this.totalDuration(this._repeat > 0 ? value + (value + this._rDelay) * this._repeat : value) : this.totalDuration() && this._dur;
  };
  _proto.totalDuration = function totalDuration(value) {
    if (!arguments.length) {
      return this._tDur;
    }
    this._dirty = 0;
    return _setDuration(this, this._repeat < 0 ? value : (value - this._repeat * this._rDelay) / (this._repeat + 1));
  };
  _proto.totalTime = function totalTime(_totalTime, suppressEvents) {
    _wake();
    if (!arguments.length) {
      return this._tTime;
    }
    var parent = this._dp;
    if (parent && parent.smoothChildTiming && this._ts) {
      _alignPlayhead(this, _totalTime);
      !parent._dp || parent.parent || _postAddChecks(parent, this);
      while (parent && parent.parent) {
        if (parent.parent._time !== parent._start + (parent._ts >= 0 ? parent._tTime / parent._ts : (parent.totalDuration() - parent._tTime) / -parent._ts)) {
          parent.totalTime(parent._tTime, true);
        }
        parent = parent.parent;
      }
      if (!this.parent && this._dp.autoRemoveChildren && (this._ts > 0 && _totalTime < this._tDur || this._ts < 0 && _totalTime > 0 || !this._tDur && !_totalTime)) {
        _addToTimeline(this._dp, this, this._start - this._delay);
      }
    }
    if (this._tTime !== _totalTime || !this._dur && !suppressEvents || this._initted && Math.abs(this._zTime) === _tinyNum || !this._initted && this._dur && _totalTime || !_totalTime && !this._initted && (this.add || this._ptLookup)) {
      this._ts || (this._pTime = _totalTime);
      _lazySafeRender(this, _totalTime, suppressEvents);
    }
    return this;
  };
  _proto.time = function time(value, suppressEvents) {
    return arguments.length ? this.totalTime(Math.min(this.totalDuration(), value + _elapsedCycleDuration(this)) % (this._dur + this._rDelay) || (value ? this._dur : 0), suppressEvents) : this._time;
  };
  _proto.totalProgress = function totalProgress(value, suppressEvents) {
    return arguments.length ? this.totalTime(this.totalDuration() * value, suppressEvents) : this.totalDuration() ? Math.min(1, this._tTime / this._tDur) : this.rawTime() >= 0 && this._initted ? 1 : 0;
  };
  _proto.progress = function progress(value, suppressEvents) {
    return arguments.length ? this.totalTime(this.duration() * (this._yoyo && !(this.iteration() & 1) ? 1 - value : value) + _elapsedCycleDuration(this), suppressEvents) : this.duration() ? Math.min(1, this._time / this._dur) : this.rawTime() > 0 ? 1 : 0;
  };
  _proto.iteration = function iteration(value, suppressEvents) {
    var cycleDuration = this.duration() + this._rDelay;
    return arguments.length ? this.totalTime(this._time + (value - 1) * cycleDuration, suppressEvents) : this._repeat ? _animationCycle(this._tTime, cycleDuration) + 1 : 1;
  };
  _proto.timeScale = function timeScale(value, suppressEvents) {
    if (!arguments.length) {
      return this._rts === -_tinyNum ? 0 : this._rts;
    }
    if (this._rts === value) {
      return this;
    }
    var tTime = this.parent && this._ts ? _parentToChildTotalTime(this.parent._time, this) : this._tTime;
    this._rts = +value || 0;
    this._ts = this._ps || value === -_tinyNum ? 0 : this._rts;
    this.totalTime(_clamp(-Math.abs(this._delay), this.totalDuration(), tTime), suppressEvents !== false);
    _setEnd(this);
    return _recacheAncestors(this);
  };
  _proto.paused = function paused(value) {
    if (!arguments.length) {
      return this._ps;
    }
    if (this._ps !== value) {
      this._ps = value;
      if (value) {
        this._pTime = this._tTime || Math.max(-this._delay, this.rawTime());
        this._ts = this._act = 0;
      } else {
        _wake();
        this._ts = this._rts;
        this.totalTime(this.parent && !this.parent.smoothChildTiming ? this.rawTime() : this._tTime || this._pTime, this.progress() === 1 && Math.abs(this._zTime) !== _tinyNum && (this._tTime -= _tinyNum));
      }
    }
    return this;
  };
  _proto.startTime = function startTime(value) {
    if (arguments.length) {
      this._start = _roundPrecise(value);
      var parent = this.parent || this._dp;
      parent && (parent._sort || !this.parent) && _addToTimeline(parent, this, this._start - this._delay);
      return this;
    }
    return this._start;
  };
  _proto.endTime = function endTime(includeRepeats) {
    return this._start + (_isNotFalse(includeRepeats) ? this.totalDuration() : this.duration()) / Math.abs(this._ts || 1);
  };
  _proto.rawTime = function rawTime(wrapRepeats) {
    var parent = this.parent || this._dp;
    return !parent ? this._tTime : wrapRepeats && (!this._ts || this._repeat && this._time && this.totalProgress() < 1) ? this._tTime % (this._dur + this._rDelay) : !this._ts ? this._tTime : _parentToChildTotalTime(parent.rawTime(wrapRepeats), this);
  };
  _proto.revert = function revert(config3) {
    if (config3 === void 0) {
      config3 = _revertConfig;
    }
    var prevIsReverting = _reverting;
    _reverting = config3;
    if (_isRevertWorthy(this)) {
      this.timeline && this.timeline.revert(config3);
      this.totalTime(-0.01, config3.suppressEvents);
    }
    this.data !== "nested" && config3.kill !== false && this.kill();
    _reverting = prevIsReverting;
    return this;
  };
  _proto.globalTime = function globalTime(rawTime) {
    var animation = this, time = arguments.length ? rawTime : animation.rawTime();
    while (animation) {
      time = animation._start + time / (Math.abs(animation._ts) || 1);
      animation = animation._dp;
    }
    return !this.parent && this._sat ? this._sat.globalTime(rawTime) : time;
  };
  _proto.repeat = function repeat(value) {
    if (arguments.length) {
      this._repeat = value === Infinity ? -2 : value;
      return _onUpdateTotalDuration(this);
    }
    return this._repeat === -2 ? Infinity : this._repeat;
  };
  _proto.repeatDelay = function repeatDelay(value) {
    if (arguments.length) {
      var time = this._time;
      this._rDelay = value;
      _onUpdateTotalDuration(this);
      return time ? this.time(time) : this;
    }
    return this._rDelay;
  };
  _proto.yoyo = function yoyo(value) {
    if (arguments.length) {
      this._yoyo = value;
      return this;
    }
    return this._yoyo;
  };
  _proto.seek = function seek(position, suppressEvents) {
    return this.totalTime(_parsePosition(this, position), _isNotFalse(suppressEvents));
  };
  _proto.restart = function restart(includeDelay, suppressEvents) {
    this.play().totalTime(includeDelay ? -this._delay : 0, _isNotFalse(suppressEvents));
    this._dur || (this._zTime = -_tinyNum);
    return this;
  };
  _proto.play = function play(from, suppressEvents) {
    from != null && this.seek(from, suppressEvents);
    return this.reversed(false).paused(false);
  };
  _proto.reverse = function reverse(from, suppressEvents) {
    from != null && this.seek(from || this.totalDuration(), suppressEvents);
    return this.reversed(true).paused(false);
  };
  _proto.pause = function pause(atTime, suppressEvents) {
    atTime != null && this.seek(atTime, suppressEvents);
    return this.paused(true);
  };
  _proto.resume = function resume() {
    return this.paused(false);
  };
  _proto.reversed = function reversed(value) {
    if (arguments.length) {
      !!value !== this.reversed() && this.timeScale(-this._rts || (value ? -_tinyNum : 0));
      return this;
    }
    return this._rts < 0;
  };
  _proto.invalidate = function invalidate() {
    this._initted = this._act = 0;
    this._zTime = -_tinyNum;
    return this;
  };
  _proto.isActive = function isActive() {
    var parent = this.parent || this._dp, start = this._start, rawTime;
    return !!(!parent || this._ts && this._initted && parent.isActive() && (rawTime = parent.rawTime(true)) >= start && rawTime < this.endTime(true) - _tinyNum);
  };
  _proto.eventCallback = function eventCallback(type, callback, params) {
    var vars = this.vars;
    if (arguments.length > 1) {
      if (!callback) {
        delete vars[type];
      } else {
        vars[type] = callback;
        params && (vars[type + "Params"] = params);
        type === "onUpdate" && (this._onUpdate = callback);
      }
      return this;
    }
    return vars[type];
  };
  _proto.then = function then(onFulfilled) {
    var self = this, prevProm = self._prom;
    return new Promise(function(resolve) {
      var f = _isFunction(onFulfilled) ? onFulfilled : _passThrough, _resolve = function _resolve2() {
        var _then = self.then;
        self.then = null;
        prevProm && prevProm();
        _isFunction(f) && (f = f(self)) && (f.then || f === self) && (self.then = _then);
        resolve(f);
        self.then = _then;
      };
      if (self._initted && self.totalProgress() === 1 && self._ts >= 0 || !self._tTime && self._ts < 0) {
        _resolve();
      } else {
        self._prom = _resolve;
      }
    });
  };
  _proto.kill = function kill() {
    _interrupt(this);
  };
  return Animation2;
}();
_setDefaults(Animation.prototype, {
  _time: 0,
  _start: 0,
  _end: 0,
  _tTime: 0,
  _tDur: 0,
  _dirty: 0,
  _repeat: 0,
  _yoyo: false,
  parent: null,
  _initted: false,
  _rDelay: 0,
  _ts: 1,
  _dp: 0,
  ratio: 0,
  _zTime: -_tinyNum,
  _prom: 0,
  _ps: false,
  _rts: 1
});
var Timeline = /* @__PURE__ */ function(_Animation) {
  _inheritsLoose(Timeline2, _Animation);
  function Timeline2(vars, position) {
    var _this;
    if (vars === void 0) {
      vars = {};
    }
    _this = _Animation.call(this, vars) || this;
    _this.labels = {};
    _this.smoothChildTiming = !!vars.smoothChildTiming;
    _this.autoRemoveChildren = !!vars.autoRemoveChildren;
    _this._sort = _isNotFalse(vars.sortChildren);
    _globalTimeline && _addToTimeline(vars.parent || _globalTimeline, _assertThisInitialized(_this), position);
    vars.reversed && _this.reverse();
    vars.paused && _this.paused(true);
    vars.scrollTrigger && _scrollTrigger(_assertThisInitialized(_this), vars.scrollTrigger);
    return _this;
  }
  var _proto2 = Timeline2.prototype;
  _proto2.to = function to(targets, vars, position) {
    _createTweenType(0, arguments, this);
    return this;
  };
  _proto2.from = function from(targets, vars, position) {
    _createTweenType(1, arguments, this);
    return this;
  };
  _proto2.fromTo = function fromTo(targets, fromVars, toVars, position) {
    _createTweenType(2, arguments, this);
    return this;
  };
  _proto2.set = function set(targets, vars, position) {
    vars.duration = 0;
    vars.parent = this;
    _inheritDefaults(vars).repeatDelay || (vars.repeat = 0);
    vars.immediateRender = !!vars.immediateRender;
    new Tween(targets, vars, _parsePosition(this, position), 1);
    return this;
  };
  _proto2.call = function call(callback, params, position) {
    return _addToTimeline(this, Tween.delayedCall(0, callback, params), position);
  };
  _proto2.staggerTo = function staggerTo(targets, duration, vars, stagger, position, onCompleteAll, onCompleteAllParams) {
    vars.duration = duration;
    vars.stagger = vars.stagger || stagger;
    vars.onComplete = onCompleteAll;
    vars.onCompleteParams = onCompleteAllParams;
    vars.parent = this;
    new Tween(targets, vars, _parsePosition(this, position));
    return this;
  };
  _proto2.staggerFrom = function staggerFrom(targets, duration, vars, stagger, position, onCompleteAll, onCompleteAllParams) {
    vars.runBackwards = 1;
    _inheritDefaults(vars).immediateRender = _isNotFalse(vars.immediateRender);
    return this.staggerTo(targets, duration, vars, stagger, position, onCompleteAll, onCompleteAllParams);
  };
  _proto2.staggerFromTo = function staggerFromTo(targets, duration, fromVars, toVars, stagger, position, onCompleteAll, onCompleteAllParams) {
    toVars.startAt = fromVars;
    _inheritDefaults(toVars).immediateRender = _isNotFalse(toVars.immediateRender);
    return this.staggerTo(targets, duration, toVars, stagger, position, onCompleteAll, onCompleteAllParams);
  };
  _proto2.render = function render3(totalTime, suppressEvents, force) {
    var prevTime = this._time, tDur = this._dirty ? this.totalDuration() : this._tDur, dur = this._dur, tTime = totalTime <= 0 ? 0 : _roundPrecise(totalTime), crossingStart = this._zTime < 0 !== totalTime < 0 && (this._initted || !dur), time, child, next, iteration, cycleDuration, prevPaused, pauseTween, timeScale, prevStart, prevIteration, yoyo, isYoyo;
    this !== _globalTimeline && tTime > tDur && totalTime >= 0 && (tTime = tDur);
    if (tTime !== this._tTime || force || crossingStart) {
      if (prevTime !== this._time && dur) {
        tTime += this._time - prevTime;
        totalTime += this._time - prevTime;
      }
      time = tTime;
      prevStart = this._start;
      timeScale = this._ts;
      prevPaused = !timeScale;
      if (crossingStart) {
        dur || (prevTime = this._zTime);
        (totalTime || !suppressEvents) && (this._zTime = totalTime);
      }
      if (this._repeat) {
        yoyo = this._yoyo;
        cycleDuration = dur + this._rDelay;
        if (this._repeat < -1 && totalTime < 0) {
          return this.totalTime(cycleDuration * 100 + totalTime, suppressEvents, force);
        }
        time = _roundPrecise(tTime % cycleDuration);
        if (tTime === tDur) {
          iteration = this._repeat;
          time = dur;
        } else {
          prevIteration = _roundPrecise(tTime / cycleDuration);
          iteration = ~~prevIteration;
          if (iteration && iteration === prevIteration) {
            time = dur;
            iteration--;
          }
          time > dur && (time = dur);
        }
        prevIteration = _animationCycle(this._tTime, cycleDuration);
        !prevTime && this._tTime && prevIteration !== iteration && this._tTime - prevIteration * cycleDuration - this._dur <= 0 && (prevIteration = iteration);
        if (yoyo && iteration & 1) {
          time = dur - time;
          isYoyo = 1;
        }
        if (iteration !== prevIteration && !this._lock) {
          var rewinding = yoyo && prevIteration & 1, doesWrap = rewinding === (yoyo && iteration & 1);
          iteration < prevIteration && (rewinding = !rewinding);
          prevTime = rewinding ? 0 : tTime % dur ? dur : tTime;
          this._lock = 1;
          this.render(prevTime || (isYoyo ? 0 : _roundPrecise(iteration * cycleDuration)), suppressEvents, !dur)._lock = 0;
          this._tTime = tTime;
          !suppressEvents && this.parent && _callback(this, "onRepeat");
          if (this.vars.repeatRefresh && !isYoyo) {
            this.invalidate()._lock = 1;
            prevIteration = iteration;
          }
          if (prevTime && prevTime !== this._time || prevPaused !== !this._ts || this.vars.onRepeat && !this.parent && !this._act) {
            return this;
          }
          dur = this._dur;
          tDur = this._tDur;
          if (doesWrap) {
            this._lock = 2;
            prevTime = rewinding ? dur : -1e-4;
            this.render(prevTime, true);
            this.vars.repeatRefresh && !isYoyo && this.invalidate();
          }
          this._lock = 0;
          if (!this._ts && !prevPaused) {
            return this;
          }
          _propagateYoyoEase(this, isYoyo);
        }
      }
      if (this._hasPause && !this._forcing && this._lock < 2) {
        pauseTween = _findNextPauseTween(this, _roundPrecise(prevTime), _roundPrecise(time));
        if (pauseTween) {
          tTime -= time - (time = pauseTween._start);
        }
      }
      this._tTime = tTime;
      this._time = time;
      this._act = !timeScale;
      if (!this._initted) {
        this._onUpdate = this.vars.onUpdate;
        this._initted = 1;
        this._zTime = totalTime;
        prevTime = 0;
      }
      if (!prevTime && tTime && dur && !suppressEvents && !prevIteration) {
        _callback(this, "onStart");
        if (this._tTime !== tTime) {
          return this;
        }
      }
      if (time >= prevTime && totalTime >= 0) {
        child = this._first;
        while (child) {
          next = child._next;
          if ((child._act || time >= child._start) && child._ts && pauseTween !== child) {
            if (child.parent !== this) {
              return this.render(totalTime, suppressEvents, force);
            }
            child.render(child._ts > 0 ? (time - child._start) * child._ts : (child._dirty ? child.totalDuration() : child._tDur) + (time - child._start) * child._ts, suppressEvents, force);
            if (time !== this._time || !this._ts && !prevPaused) {
              pauseTween = 0;
              next && (tTime += this._zTime = -_tinyNum);
              break;
            }
          }
          child = next;
        }
      } else {
        child = this._last;
        var adjustedTime = totalTime < 0 ? totalTime : time;
        while (child) {
          next = child._prev;
          if ((child._act || adjustedTime <= child._end) && child._ts && pauseTween !== child) {
            if (child.parent !== this) {
              return this.render(totalTime, suppressEvents, force);
            }
            child.render(child._ts > 0 ? (adjustedTime - child._start) * child._ts : (child._dirty ? child.totalDuration() : child._tDur) + (adjustedTime - child._start) * child._ts, suppressEvents, force || _reverting && _isRevertWorthy(child));
            if (time !== this._time || !this._ts && !prevPaused) {
              pauseTween = 0;
              next && (tTime += this._zTime = adjustedTime ? -_tinyNum : _tinyNum);
              break;
            }
          }
          child = next;
        }
      }
      if (pauseTween && !suppressEvents) {
        this.pause();
        pauseTween.render(time >= prevTime ? 0 : -_tinyNum)._zTime = time >= prevTime ? 1 : -1;
        if (this._ts) {
          this._start = prevStart;
          _setEnd(this);
          return this.render(totalTime, suppressEvents, force);
        }
      }
      this._onUpdate && !suppressEvents && _callback(this, "onUpdate", true);
      if (tTime === tDur && this._tTime >= this.totalDuration() || !tTime && prevTime) {
        if (prevStart === this._start || Math.abs(timeScale) !== Math.abs(this._ts)) {
          if (!this._lock) {
            (totalTime || !dur) && (tTime === tDur && this._ts > 0 || !tTime && this._ts < 0) && _removeFromParent(this, 1);
            if (!suppressEvents && !(totalTime < 0 && !prevTime) && (tTime || prevTime || !tDur)) {
              _callback(this, tTime === tDur && totalTime >= 0 ? "onComplete" : "onReverseComplete", true);
              this._prom && !(tTime < tDur && this.timeScale() > 0) && this._prom();
            }
          }
        }
      }
    }
    return this;
  };
  _proto2.add = function add(child, position) {
    var _this2 = this;
    _isNumber(position) || (position = _parsePosition(this, position, child));
    if (!(child instanceof Animation)) {
      if (_isArray(child)) {
        child.forEach(function(obj) {
          return _this2.add(obj, position);
        });
        return this;
      }
      if (_isString(child)) {
        return this.addLabel(child, position);
      }
      if (_isFunction(child)) {
        child = Tween.delayedCall(0, child);
      } else {
        return this;
      }
    }
    return this !== child ? _addToTimeline(this, child, position) : this;
  };
  _proto2.getChildren = function getChildren(nested, tweens, timelines, ignoreBeforeTime) {
    if (nested === void 0) {
      nested = true;
    }
    if (tweens === void 0) {
      tweens = true;
    }
    if (timelines === void 0) {
      timelines = true;
    }
    if (ignoreBeforeTime === void 0) {
      ignoreBeforeTime = -_bigNum;
    }
    var a = [], child = this._first;
    while (child) {
      if (child._start >= ignoreBeforeTime) {
        if (child instanceof Tween) {
          tweens && a.push(child);
        } else {
          timelines && a.push(child);
          nested && a.push.apply(a, child.getChildren(true, tweens, timelines));
        }
      }
      child = child._next;
    }
    return a;
  };
  _proto2.getById = function getById2(id) {
    var animations = this.getChildren(1, 1, 1), i = animations.length;
    while (i--) {
      if (animations[i].vars.id === id) {
        return animations[i];
      }
    }
  };
  _proto2.remove = function remove(child) {
    if (_isString(child)) {
      return this.removeLabel(child);
    }
    if (_isFunction(child)) {
      return this.killTweensOf(child);
    }
    child.parent === this && _removeLinkedListItem(this, child);
    if (child === this._recent) {
      this._recent = this._last;
    }
    return _uncache(this);
  };
  _proto2.totalTime = function totalTime(_totalTime2, suppressEvents) {
    if (!arguments.length) {
      return this._tTime;
    }
    this._forcing = 1;
    if (!this._dp && this._ts) {
      this._start = _roundPrecise(_ticker.time - (this._ts > 0 ? _totalTime2 / this._ts : (this.totalDuration() - _totalTime2) / -this._ts));
    }
    _Animation.prototype.totalTime.call(this, _totalTime2, suppressEvents);
    this._forcing = 0;
    return this;
  };
  _proto2.addLabel = function addLabel(label, position) {
    this.labels[label] = _parsePosition(this, position);
    return this;
  };
  _proto2.removeLabel = function removeLabel(label) {
    delete this.labels[label];
    return this;
  };
  _proto2.addPause = function addPause(position, callback, params) {
    var t = Tween.delayedCall(0, callback || _emptyFunc, params);
    t.data = "isPause";
    this._hasPause = 1;
    return _addToTimeline(this, t, _parsePosition(this, position));
  };
  _proto2.removePause = function removePause(position) {
    var child = this._first;
    position = _parsePosition(this, position);
    while (child) {
      if (child._start === position && child.data === "isPause") {
        _removeFromParent(child);
      }
      child = child._next;
    }
  };
  _proto2.killTweensOf = function killTweensOf(targets, props, onlyActive) {
    var tweens = this.getTweensOf(targets, onlyActive), i = tweens.length;
    while (i--) {
      _overwritingTween !== tweens[i] && tweens[i].kill(targets, props);
    }
    return this;
  };
  _proto2.getTweensOf = function getTweensOf2(targets, onlyActive) {
    var a = [], parsedTargets = toArray(targets), child = this._first, isGlobalTime = _isNumber(onlyActive), children;
    while (child) {
      if (child instanceof Tween) {
        if (_arrayContainsAny(child._targets, parsedTargets) && (isGlobalTime ? (!_overwritingTween || child._initted && child._ts) && child.globalTime(0) <= onlyActive && child.globalTime(child.totalDuration()) > onlyActive : !onlyActive || child.isActive())) {
          a.push(child);
        }
      } else if ((children = child.getTweensOf(parsedTargets, onlyActive)).length) {
        a.push.apply(a, children);
      }
      child = child._next;
    }
    return a;
  };
  _proto2.tweenTo = function tweenTo(position, vars) {
    vars = vars || {};
    var tl = this, endTime = _parsePosition(tl, position), _vars = vars, startAt = _vars.startAt, _onStart = _vars.onStart, onStartParams = _vars.onStartParams, immediateRender = _vars.immediateRender, initted, tween = Tween.to(tl, _setDefaults({
      ease: vars.ease || "none",
      lazy: false,
      immediateRender: false,
      time: endTime,
      overwrite: "auto",
      duration: vars.duration || Math.abs((endTime - (startAt && "time" in startAt ? startAt.time : tl._time)) / tl.timeScale()) || _tinyNum,
      onStart: function onStart() {
        tl.pause();
        if (!initted) {
          var duration = vars.duration || Math.abs((endTime - (startAt && "time" in startAt ? startAt.time : tl._time)) / tl.timeScale());
          tween._dur !== duration && _setDuration(tween, duration, 0, 1).render(tween._time, true, true);
          initted = 1;
        }
        _onStart && _onStart.apply(tween, onStartParams || []);
      }
    }, vars));
    return immediateRender ? tween.render(0) : tween;
  };
  _proto2.tweenFromTo = function tweenFromTo(fromPosition, toPosition, vars) {
    return this.tweenTo(toPosition, _setDefaults({
      startAt: {
        time: _parsePosition(this, fromPosition)
      }
    }, vars));
  };
  _proto2.recent = function recent() {
    return this._recent;
  };
  _proto2.nextLabel = function nextLabel(afterTime) {
    if (afterTime === void 0) {
      afterTime = this._time;
    }
    return _getLabelInDirection(this, _parsePosition(this, afterTime));
  };
  _proto2.previousLabel = function previousLabel(beforeTime) {
    if (beforeTime === void 0) {
      beforeTime = this._time;
    }
    return _getLabelInDirection(this, _parsePosition(this, beforeTime), 1);
  };
  _proto2.currentLabel = function currentLabel(value) {
    return arguments.length ? this.seek(value, true) : this.previousLabel(this._time + _tinyNum);
  };
  _proto2.shiftChildren = function shiftChildren(amount, adjustLabels, ignoreBeforeTime) {
    if (ignoreBeforeTime === void 0) {
      ignoreBeforeTime = 0;
    }
    var child = this._first, labels = this.labels, p;
    amount = _roundPrecise(amount);
    while (child) {
      if (child._start >= ignoreBeforeTime) {
        child._start += amount;
        child._end += amount;
      }
      child = child._next;
    }
    if (adjustLabels) {
      for (p in labels) {
        if (labels[p] >= ignoreBeforeTime) {
          labels[p] += amount;
        }
      }
    }
    return _uncache(this);
  };
  _proto2.invalidate = function invalidate(soft) {
    var child = this._first;
    this._lock = 0;
    while (child) {
      child.invalidate(soft);
      child = child._next;
    }
    return _Animation.prototype.invalidate.call(this, soft);
  };
  _proto2.clear = function clear(includeLabels) {
    if (includeLabels === void 0) {
      includeLabels = true;
    }
    var child = this._first, next;
    while (child) {
      next = child._next;
      this.remove(child);
      child = next;
    }
    this._dp && (this._time = this._tTime = this._pTime = 0);
    includeLabels && (this.labels = {});
    return _uncache(this);
  };
  _proto2.totalDuration = function totalDuration(value) {
    var max = 0, self = this, child = self._last, prevStart = _bigNum, prev, start, parent;
    if (arguments.length) {
      return self.timeScale((self._repeat < 0 ? self.duration() : self.totalDuration()) / (self.reversed() ? -value : value));
    }
    if (self._dirty) {
      parent = self.parent;
      while (child) {
        prev = child._prev;
        child._dirty && child.totalDuration();
        start = child._start;
        if (start > prevStart && self._sort && child._ts && !self._lock) {
          self._lock = 1;
          _addToTimeline(self, child, start - child._delay, 1)._lock = 0;
        } else {
          prevStart = start;
        }
        if (start < 0 && child._ts) {
          max -= start;
          if (!parent && !self._dp || parent && parent.smoothChildTiming) {
            self._start += _roundPrecise(start / self._ts);
            self._time -= start;
            self._tTime -= start;
          }
          self.shiftChildren(-start, false, -Infinity);
          prevStart = 0;
        }
        child._end > max && child._ts && (max = child._end);
        child = prev;
      }
      _setDuration(self, self === _globalTimeline && self._time > max ? self._time : max, 1, 1);
      self._dirty = 0;
    }
    return self._tDur;
  };
  Timeline2.updateRoot = function updateRoot(time) {
    if (_globalTimeline._ts) {
      _lazySafeRender(_globalTimeline, _parentToChildTotalTime(time, _globalTimeline));
      _lastRenderedFrame = _ticker.frame;
    }
    if (_ticker.frame >= _nextGCFrame) {
      _nextGCFrame += _config.autoSleep || 120;
      var child = _globalTimeline._first;
      if (!child || !child._ts) {
        if (_config.autoSleep && _ticker._listeners.length < 2) {
          while (child && !child._ts) {
            child = child._next;
          }
          child || _ticker.sleep();
        }
      }
    }
  };
  return Timeline2;
}(Animation);
_setDefaults(Timeline.prototype, {
  _lock: 0,
  _hasPause: 0,
  _forcing: 0
});
var _addComplexStringPropTween = function _addComplexStringPropTween2(target, prop, start, end, setter, stringFilter, funcParam) {
  var pt = new PropTween(this._pt, target, prop, 0, 1, _renderComplexString, null, setter), index = 0, matchIndex = 0, result, startNums, color, endNum, chunk, startNum, hasRandom, a;
  pt.b = start;
  pt.e = end;
  start += "";
  end += "";
  if (hasRandom = ~end.indexOf("random(")) {
    end = _replaceRandom(end);
  }
  if (stringFilter) {
    a = [start, end];
    stringFilter(a, target, prop);
    start = a[0];
    end = a[1];
  }
  startNums = start.match(_complexStringNumExp) || [];
  while (result = _complexStringNumExp.exec(end)) {
    endNum = result[0];
    chunk = end.substring(index, result.index);
    if (color) {
      color = (color + 1) % 5;
    } else if (chunk.substr(-5) === "rgba(") {
      color = 1;
    }
    if (endNum !== startNums[matchIndex++]) {
      startNum = parseFloat(startNums[matchIndex - 1]) || 0;
      pt._pt = {
        _next: pt._pt,
        p: chunk || matchIndex === 1 ? chunk : ",",
        //note: SVG spec allows omission of comma/space when a negative sign is wedged between two numbers, like 2.5-5.3 instead of 2.5,-5.3 but when tweening, the negative value may switch to positive, so we insert the comma just in case.
        s: startNum,
        c: endNum.charAt(1) === "=" ? _parseRelative(startNum, endNum) - startNum : parseFloat(endNum) - startNum,
        m: color && color < 4 ? Math.round : 0
      };
      index = _complexStringNumExp.lastIndex;
    }
  }
  pt.c = index < end.length ? end.substring(index, end.length) : "";
  pt.fp = funcParam;
  if (_relExp.test(end) || hasRandom) {
    pt.e = 0;
  }
  this._pt = pt;
  return pt;
};
var _addPropTween = function _addPropTween2(target, prop, start, end, index, targets, modifier, stringFilter, funcParam, optional) {
  _isFunction(end) && (end = end(index || 0, target, targets));
  var currentValue = target[prop], parsedStart = start !== "get" ? start : !_isFunction(currentValue) ? currentValue : funcParam ? target[prop.indexOf("set") || !_isFunction(target["get" + prop.substr(3)]) ? prop : "get" + prop.substr(3)](funcParam) : target[prop](), setter = !_isFunction(currentValue) ? _setterPlain : funcParam ? _setterFuncWithParam : _setterFunc, pt;
  if (_isString(end)) {
    if (~end.indexOf("random(")) {
      end = _replaceRandom(end);
    }
    if (end.charAt(1) === "=") {
      pt = _parseRelative(parsedStart, end) + (getUnit(parsedStart) || 0);
      if (pt || pt === 0) {
        end = pt;
      }
    }
  }
  if (!optional || parsedStart !== end || _forceAllPropTweens) {
    if (!isNaN(parsedStart * end) && end !== "") {
      pt = new PropTween(this._pt, target, prop, +parsedStart || 0, end - (parsedStart || 0), typeof currentValue === "boolean" ? _renderBoolean : _renderPlain, 0, setter);
      funcParam && (pt.fp = funcParam);
      modifier && pt.modifier(modifier, this, target);
      return this._pt = pt;
    }
    !currentValue && !(prop in target) && _missingPlugin(prop, end);
    return _addComplexStringPropTween.call(this, target, prop, parsedStart, end, setter, stringFilter || _config.stringFilter, funcParam);
  }
};
var _processVars = function _processVars2(vars, index, target, targets, tween) {
  _isFunction(vars) && (vars = _parseFuncOrString(vars, tween, index, target, targets));
  if (!_isObject(vars) || vars.style && vars.nodeType || _isArray(vars) || _isTypedArray(vars)) {
    return _isString(vars) ? _parseFuncOrString(vars, tween, index, target, targets) : vars;
  }
  var copy = {}, p;
  for (p in vars) {
    copy[p] = _parseFuncOrString(vars[p], tween, index, target, targets);
  }
  return copy;
};
var _checkPlugin = function _checkPlugin2(property, vars, tween, index, target, targets) {
  var plugin, pt, ptLookup, i;
  if (_plugins[property] && (plugin = new _plugins[property]()).init(target, plugin.rawVars ? vars[property] : _processVars(vars[property], index, target, targets, tween), tween, index, targets) !== false) {
    tween._pt = pt = new PropTween(tween._pt, target, property, 0, 1, plugin.render, plugin, 0, plugin.priority);
    if (tween !== _quickTween) {
      ptLookup = tween._ptLookup[tween._targets.indexOf(target)];
      i = plugin._props.length;
      while (i--) {
        ptLookup[plugin._props[i]] = pt;
      }
    }
  }
  return plugin;
};
var _overwritingTween;
var _forceAllPropTweens;
var _initTween = function _initTween2(tween, time, tTime) {
  var vars = tween.vars, ease = vars.ease, startAt = vars.startAt, immediateRender = vars.immediateRender, lazy = vars.lazy, onUpdate = vars.onUpdate, runBackwards = vars.runBackwards, yoyoEase = vars.yoyoEase, keyframes = vars.keyframes, autoRevert = vars.autoRevert, dur = tween._dur, prevStartAt = tween._startAt, targets = tween._targets, parent = tween.parent, fullTargets = parent && parent.data === "nested" ? parent.vars.targets : targets, autoOverwrite = tween._overwrite === "auto" && !_suppressOverwrites, tl = tween.timeline, cleanVars, i, p, pt, target, hasPriority, gsData, harness, plugin, ptLookup, index, harnessVars, overwritten;
  tl && (!keyframes || !ease) && (ease = "none");
  tween._ease = _parseEase(ease, _defaults.ease);
  tween._yEase = yoyoEase ? _invertEase(_parseEase(yoyoEase === true ? ease : yoyoEase, _defaults.ease)) : 0;
  if (yoyoEase && tween._yoyo && !tween._repeat) {
    yoyoEase = tween._yEase;
    tween._yEase = tween._ease;
    tween._ease = yoyoEase;
  }
  tween._from = !tl && !!vars.runBackwards;
  if (!tl || keyframes && !vars.stagger) {
    harness = targets[0] ? _getCache(targets[0]).harness : 0;
    harnessVars = harness && vars[harness.prop];
    cleanVars = _copyExcluding(vars, _reservedProps);
    if (prevStartAt) {
      prevStartAt._zTime < 0 && prevStartAt.progress(1);
      time < 0 && runBackwards && immediateRender && !autoRevert ? prevStartAt.render(-1, true) : prevStartAt.revert(runBackwards && dur ? _revertConfigNoKill : _startAtRevertConfig);
      prevStartAt._lazy = 0;
    }
    if (startAt) {
      _removeFromParent(tween._startAt = Tween.set(targets, _setDefaults({
        data: "isStart",
        overwrite: false,
        parent,
        immediateRender: true,
        lazy: !prevStartAt && _isNotFalse(lazy),
        startAt: null,
        delay: 0,
        onUpdate: onUpdate && function() {
          return _callback(tween, "onUpdate");
        },
        stagger: 0
      }, startAt)));
      tween._startAt._dp = 0;
      tween._startAt._sat = tween;
      time < 0 && (_reverting || !immediateRender && !autoRevert) && tween._startAt.revert(_revertConfigNoKill);
      if (immediateRender) {
        if (dur && time <= 0 && tTime <= 0) {
          time && (tween._zTime = time);
          return;
        }
      }
    } else if (runBackwards && dur) {
      if (!prevStartAt) {
        time && (immediateRender = false);
        p = _setDefaults({
          overwrite: false,
          data: "isFromStart",
          //we tag the tween with as "isFromStart" so that if [inside a plugin] we need to only do something at the very END of a tween, we have a way of identifying this tween as merely the one that's setting the beginning values for a "from()" tween. For example, clearProps in CSSPlugin should only get applied at the very END of a tween and without this tag, from(...{height:100, clearProps:"height", delay:1}) would wipe the height at the beginning of the tween and after 1 second, it'd kick back in.
          lazy: immediateRender && !prevStartAt && _isNotFalse(lazy),
          immediateRender,
          //zero-duration tweens render immediately by default, but if we're not specifically instructed to render this tween immediately, we should skip this and merely _init() to record the starting values (rendering them immediately would push them to completion which is wasteful in that case - we'd have to render(-1) immediately after)
          stagger: 0,
          parent
          //ensures that nested tweens that had a stagger are handled properly, like gsap.from(".class", {y: gsap.utils.wrap([-100,100]), stagger: 0.5})
        }, cleanVars);
        harnessVars && (p[harness.prop] = harnessVars);
        _removeFromParent(tween._startAt = Tween.set(targets, p));
        tween._startAt._dp = 0;
        tween._startAt._sat = tween;
        time < 0 && (_reverting ? tween._startAt.revert(_revertConfigNoKill) : tween._startAt.render(-1, true));
        tween._zTime = time;
        if (!immediateRender) {
          _initTween2(tween._startAt, _tinyNum, _tinyNum);
        } else if (!time) {
          return;
        }
      }
    }
    tween._pt = tween._ptCache = 0;
    lazy = dur && _isNotFalse(lazy) || lazy && !dur;
    for (i = 0; i < targets.length; i++) {
      target = targets[i];
      gsData = target._gsap || _harness(targets)[i]._gsap;
      tween._ptLookup[i] = ptLookup = {};
      _lazyLookup[gsData.id] && _lazyTweens.length && _lazyRender();
      index = fullTargets === targets ? i : fullTargets.indexOf(target);
      if (harness && (plugin = new harness()).init(target, harnessVars || cleanVars, tween, index, fullTargets) !== false) {
        tween._pt = pt = new PropTween(tween._pt, target, plugin.name, 0, 1, plugin.render, plugin, 0, plugin.priority);
        plugin._props.forEach(function(name) {
          ptLookup[name] = pt;
        });
        plugin.priority && (hasPriority = 1);
      }
      if (!harness || harnessVars) {
        for (p in cleanVars) {
          if (_plugins[p] && (plugin = _checkPlugin(p, cleanVars, tween, index, target, fullTargets))) {
            plugin.priority && (hasPriority = 1);
          } else {
            ptLookup[p] = pt = _addPropTween.call(tween, target, p, "get", cleanVars[p], index, fullTargets, 0, vars.stringFilter);
          }
        }
      }
      tween._op && tween._op[i] && tween.kill(target, tween._op[i]);
      if (autoOverwrite && tween._pt) {
        _overwritingTween = tween;
        _globalTimeline.killTweensOf(target, ptLookup, tween.globalTime(time));
        overwritten = !tween.parent;
        _overwritingTween = 0;
      }
      tween._pt && lazy && (_lazyLookup[gsData.id] = 1);
    }
    hasPriority && _sortPropTweensByPriority(tween);
    tween._onInit && tween._onInit(tween);
  }
  tween._onUpdate = onUpdate;
  tween._initted = (!tween._op || tween._pt) && !overwritten;
  keyframes && time <= 0 && tl.render(_bigNum, true, true);
};
var _updatePropTweens = function _updatePropTweens2(tween, property, value, start, startIsRelative, ratio, time, skipRecursion) {
  var ptCache = (tween._pt && tween._ptCache || (tween._ptCache = {}))[property], pt, rootPT, lookup, i;
  if (!ptCache) {
    ptCache = tween._ptCache[property] = [];
    lookup = tween._ptLookup;
    i = tween._targets.length;
    while (i--) {
      pt = lookup[i][property];
      if (pt && pt.d && pt.d._pt) {
        pt = pt.d._pt;
        while (pt && pt.p !== property && pt.fp !== property) {
          pt = pt._next;
        }
      }
      if (!pt) {
        _forceAllPropTweens = 1;
        tween.vars[property] = "+=0";
        _initTween(tween, time);
        _forceAllPropTweens = 0;
        return skipRecursion ? _warn(property + " not eligible for reset") : 1;
      }
      ptCache.push(pt);
    }
  }
  i = ptCache.length;
  while (i--) {
    rootPT = ptCache[i];
    pt = rootPT._pt || rootPT;
    pt.s = (start || start === 0) && !startIsRelative ? start : pt.s + (start || 0) + ratio * pt.c;
    pt.c = value - pt.s;
    rootPT.e && (rootPT.e = _round(value) + getUnit(rootPT.e));
    rootPT.b && (rootPT.b = pt.s + getUnit(rootPT.b));
  }
};
var _addAliasesToVars = function _addAliasesToVars2(targets, vars) {
  var harness = targets[0] ? _getCache(targets[0]).harness : 0, propertyAliases = harness && harness.aliases, copy, p, i, aliases;
  if (!propertyAliases) {
    return vars;
  }
  copy = _merge({}, vars);
  for (p in propertyAliases) {
    if (p in copy) {
      aliases = propertyAliases[p].split(",");
      i = aliases.length;
      while (i--) {
        copy[aliases[i]] = copy[p];
      }
    }
  }
  return copy;
};
var _parseKeyframe = function _parseKeyframe2(prop, obj, allProps, easeEach) {
  var ease = obj.ease || easeEach || "power1.inOut", p, a;
  if (_isArray(obj)) {
    a = allProps[prop] || (allProps[prop] = []);
    obj.forEach(function(value, i) {
      return a.push({
        t: i / (obj.length - 1) * 100,
        v: value,
        e: ease
      });
    });
  } else {
    for (p in obj) {
      a = allProps[p] || (allProps[p] = []);
      p === "ease" || a.push({
        t: parseFloat(prop),
        v: obj[p],
        e: ease
      });
    }
  }
};
var _parseFuncOrString = function _parseFuncOrString2(value, tween, i, target, targets) {
  return _isFunction(value) ? value.call(tween, i, target, targets) : _isString(value) && ~value.indexOf("random(") ? _replaceRandom(value) : value;
};
var _staggerTweenProps = _callbackNames + "repeat,repeatDelay,yoyo,repeatRefresh,yoyoEase,autoRevert";
var _staggerPropsToSkip = {};
_forEachName(_staggerTweenProps + ",id,stagger,delay,duration,paused,scrollTrigger", function(name) {
  return _staggerPropsToSkip[name] = 1;
});
var Tween = /* @__PURE__ */ function(_Animation2) {
  _inheritsLoose(Tween2, _Animation2);
  function Tween2(targets, vars, position, skipInherit) {
    var _this3;
    if (typeof vars === "number") {
      position.duration = vars;
      vars = position;
      position = null;
    }
    _this3 = _Animation2.call(this, skipInherit ? vars : _inheritDefaults(vars)) || this;
    var _this3$vars = _this3.vars, duration = _this3$vars.duration, delay = _this3$vars.delay, immediateRender = _this3$vars.immediateRender, stagger = _this3$vars.stagger, overwrite = _this3$vars.overwrite, keyframes = _this3$vars.keyframes, defaults2 = _this3$vars.defaults, scrollTrigger = _this3$vars.scrollTrigger, yoyoEase = _this3$vars.yoyoEase, parent = vars.parent || _globalTimeline, parsedTargets = (_isArray(targets) || _isTypedArray(targets) ? _isNumber(targets[0]) : "length" in vars) ? [targets] : toArray(targets), tl, i, copy, l, p, curTarget, staggerFunc, staggerVarsToMerge;
    _this3._targets = parsedTargets.length ? _harness(parsedTargets) : _warn("GSAP target " + targets + " not found. https://gsap.com", !_config.nullTargetWarn) || [];
    _this3._ptLookup = [];
    _this3._overwrite = overwrite;
    if (keyframes || stagger || _isFuncOrString(duration) || _isFuncOrString(delay)) {
      vars = _this3.vars;
      tl = _this3.timeline = new Timeline({
        data: "nested",
        defaults: defaults2 || {},
        targets: parent && parent.data === "nested" ? parent.vars.targets : parsedTargets
      });
      tl.kill();
      tl.parent = tl._dp = _assertThisInitialized(_this3);
      tl._start = 0;
      if (stagger || _isFuncOrString(duration) || _isFuncOrString(delay)) {
        l = parsedTargets.length;
        staggerFunc = stagger && distribute(stagger);
        if (_isObject(stagger)) {
          for (p in stagger) {
            if (~_staggerTweenProps.indexOf(p)) {
              staggerVarsToMerge || (staggerVarsToMerge = {});
              staggerVarsToMerge[p] = stagger[p];
            }
          }
        }
        for (i = 0; i < l; i++) {
          copy = _copyExcluding(vars, _staggerPropsToSkip);
          copy.stagger = 0;
          yoyoEase && (copy.yoyoEase = yoyoEase);
          staggerVarsToMerge && _merge(copy, staggerVarsToMerge);
          curTarget = parsedTargets[i];
          copy.duration = +_parseFuncOrString(duration, _assertThisInitialized(_this3), i, curTarget, parsedTargets);
          copy.delay = (+_parseFuncOrString(delay, _assertThisInitialized(_this3), i, curTarget, parsedTargets) || 0) - _this3._delay;
          if (!stagger && l === 1 && copy.delay) {
            _this3._delay = delay = copy.delay;
            _this3._start += delay;
            copy.delay = 0;
          }
          tl.to(curTarget, copy, staggerFunc ? staggerFunc(i, curTarget, parsedTargets) : 0);
          tl._ease = _easeMap.none;
        }
        tl.duration() ? duration = delay = 0 : _this3.timeline = 0;
      } else if (keyframes) {
        _inheritDefaults(_setDefaults(tl.vars.defaults, {
          ease: "none"
        }));
        tl._ease = _parseEase(keyframes.ease || vars.ease || "none");
        var time = 0, a, kf, v;
        if (_isArray(keyframes)) {
          keyframes.forEach(function(frame) {
            return tl.to(parsedTargets, frame, ">");
          });
          tl.duration();
        } else {
          copy = {};
          for (p in keyframes) {
            p === "ease" || p === "easeEach" || _parseKeyframe(p, keyframes[p], copy, keyframes.easeEach);
          }
          for (p in copy) {
            a = copy[p].sort(function(a2, b) {
              return a2.t - b.t;
            });
            time = 0;
            for (i = 0; i < a.length; i++) {
              kf = a[i];
              v = {
                ease: kf.e,
                duration: (kf.t - (i ? a[i - 1].t : 0)) / 100 * duration
              };
              v[p] = kf.v;
              tl.to(parsedTargets, v, time);
              time += v.duration;
            }
          }
          tl.duration() < duration && tl.to({}, {
            duration: duration - tl.duration()
          });
        }
      }
      duration || _this3.duration(duration = tl.duration());
    } else {
      _this3.timeline = 0;
    }
    if (overwrite === true && !_suppressOverwrites) {
      _overwritingTween = _assertThisInitialized(_this3);
      _globalTimeline.killTweensOf(parsedTargets);
      _overwritingTween = 0;
    }
    _addToTimeline(parent, _assertThisInitialized(_this3), position);
    vars.reversed && _this3.reverse();
    vars.paused && _this3.paused(true);
    if (immediateRender || !duration && !keyframes && _this3._start === _roundPrecise(parent._time) && _isNotFalse(immediateRender) && _hasNoPausedAncestors(_assertThisInitialized(_this3)) && parent.data !== "nested") {
      _this3._tTime = -_tinyNum;
      _this3.render(Math.max(0, -delay) || 0);
    }
    scrollTrigger && _scrollTrigger(_assertThisInitialized(_this3), scrollTrigger);
    return _this3;
  }
  var _proto3 = Tween2.prototype;
  _proto3.render = function render3(totalTime, suppressEvents, force) {
    var prevTime = this._time, tDur = this._tDur, dur = this._dur, isNegative = totalTime < 0, tTime = totalTime > tDur - _tinyNum && !isNegative ? tDur : totalTime < _tinyNum ? 0 : totalTime, time, pt, iteration, cycleDuration, prevIteration, isYoyo, ratio, timeline2, yoyoEase;
    if (!dur) {
      _renderZeroDurationTween(this, totalTime, suppressEvents, force);
    } else if (tTime !== this._tTime || !totalTime || force || !this._initted && this._tTime || this._startAt && this._zTime < 0 !== isNegative || this._lazy) {
      time = tTime;
      timeline2 = this.timeline;
      if (this._repeat) {
        cycleDuration = dur + this._rDelay;
        if (this._repeat < -1 && isNegative) {
          return this.totalTime(cycleDuration * 100 + totalTime, suppressEvents, force);
        }
        time = _roundPrecise(tTime % cycleDuration);
        if (tTime === tDur) {
          iteration = this._repeat;
          time = dur;
        } else {
          prevIteration = _roundPrecise(tTime / cycleDuration);
          iteration = ~~prevIteration;
          if (iteration && iteration === prevIteration) {
            time = dur;
            iteration--;
          } else if (time > dur) {
            time = dur;
          }
        }
        isYoyo = this._yoyo && iteration & 1;
        if (isYoyo) {
          yoyoEase = this._yEase;
          time = dur - time;
        }
        prevIteration = _animationCycle(this._tTime, cycleDuration);
        if (time === prevTime && !force && this._initted && iteration === prevIteration) {
          this._tTime = tTime;
          return this;
        }
        if (iteration !== prevIteration) {
          timeline2 && this._yEase && _propagateYoyoEase(timeline2, isYoyo);
          if (this.vars.repeatRefresh && !isYoyo && !this._lock && time !== cycleDuration && this._initted) {
            this._lock = force = 1;
            this.render(_roundPrecise(cycleDuration * iteration), true).invalidate()._lock = 0;
          }
        }
      }
      if (!this._initted) {
        if (_attemptInitTween(this, isNegative ? totalTime : time, force, suppressEvents, tTime)) {
          this._tTime = 0;
          return this;
        }
        if (prevTime !== this._time && !(force && this.vars.repeatRefresh && iteration !== prevIteration)) {
          return this;
        }
        if (dur !== this._dur) {
          return this.render(totalTime, suppressEvents, force);
        }
      }
      this._tTime = tTime;
      this._time = time;
      if (!this._act && this._ts) {
        this._act = 1;
        this._lazy = 0;
      }
      this.ratio = ratio = (yoyoEase || this._ease)(time / dur);
      if (this._from) {
        this.ratio = ratio = 1 - ratio;
      }
      if (!prevTime && tTime && !suppressEvents && !prevIteration) {
        _callback(this, "onStart");
        if (this._tTime !== tTime) {
          return this;
        }
      }
      pt = this._pt;
      while (pt) {
        pt.r(ratio, pt.d);
        pt = pt._next;
      }
      timeline2 && timeline2.render(totalTime < 0 ? totalTime : timeline2._dur * timeline2._ease(time / this._dur), suppressEvents, force) || this._startAt && (this._zTime = totalTime);
      if (this._onUpdate && !suppressEvents) {
        isNegative && _rewindStartAt(this, totalTime, suppressEvents, force);
        _callback(this, "onUpdate");
      }
      this._repeat && iteration !== prevIteration && this.vars.onRepeat && !suppressEvents && this.parent && _callback(this, "onRepeat");
      if ((tTime === this._tDur || !tTime) && this._tTime === tTime) {
        isNegative && !this._onUpdate && _rewindStartAt(this, totalTime, true, true);
        (totalTime || !dur) && (tTime === this._tDur && this._ts > 0 || !tTime && this._ts < 0) && _removeFromParent(this, 1);
        if (!suppressEvents && !(isNegative && !prevTime) && (tTime || prevTime || isYoyo)) {
          _callback(this, tTime === tDur ? "onComplete" : "onReverseComplete", true);
          this._prom && !(tTime < tDur && this.timeScale() > 0) && this._prom();
        }
      }
    }
    return this;
  };
  _proto3.targets = function targets() {
    return this._targets;
  };
  _proto3.invalidate = function invalidate(soft) {
    (!soft || !this.vars.runBackwards) && (this._startAt = 0);
    this._pt = this._op = this._onUpdate = this._lazy = this.ratio = 0;
    this._ptLookup = [];
    this.timeline && this.timeline.invalidate(soft);
    return _Animation2.prototype.invalidate.call(this, soft);
  };
  _proto3.resetTo = function resetTo(property, value, start, startIsRelative, skipRecursion) {
    _tickerActive || _ticker.wake();
    this._ts || this.play();
    var time = Math.min(this._dur, (this._dp._time - this._start) * this._ts), ratio;
    this._initted || _initTween(this, time);
    ratio = this._ease(time / this._dur);
    if (_updatePropTweens(this, property, value, start, startIsRelative, ratio, time, skipRecursion)) {
      return this.resetTo(property, value, start, startIsRelative, 1);
    }
    _alignPlayhead(this, 0);
    this.parent || _addLinkedListItem(this._dp, this, "_first", "_last", this._dp._sort ? "_start" : 0);
    return this.render(0);
  };
  _proto3.kill = function kill(targets, vars) {
    if (vars === void 0) {
      vars = "all";
    }
    if (!targets && (!vars || vars === "all")) {
      this._lazy = this._pt = 0;
      this.parent ? _interrupt(this) : this.scrollTrigger && this.scrollTrigger.kill(!!_reverting);
      return this;
    }
    if (this.timeline) {
      var tDur = this.timeline.totalDuration();
      this.timeline.killTweensOf(targets, vars, _overwritingTween && _overwritingTween.vars.overwrite !== true)._first || _interrupt(this);
      this.parent && tDur !== this.timeline.totalDuration() && _setDuration(this, this._dur * this.timeline._tDur / tDur, 0, 1);
      return this;
    }
    var parsedTargets = this._targets, killingTargets = targets ? toArray(targets) : parsedTargets, propTweenLookup = this._ptLookup, firstPT = this._pt, overwrittenProps, curLookup, curOverwriteProps, props, p, pt, i;
    if ((!vars || vars === "all") && _arraysMatch(parsedTargets, killingTargets)) {
      vars === "all" && (this._pt = 0);
      return _interrupt(this);
    }
    overwrittenProps = this._op = this._op || [];
    if (vars !== "all") {
      if (_isString(vars)) {
        p = {};
        _forEachName(vars, function(name) {
          return p[name] = 1;
        });
        vars = p;
      }
      vars = _addAliasesToVars(parsedTargets, vars);
    }
    i = parsedTargets.length;
    while (i--) {
      if (~killingTargets.indexOf(parsedTargets[i])) {
        curLookup = propTweenLookup[i];
        if (vars === "all") {
          overwrittenProps[i] = vars;
          props = curLookup;
          curOverwriteProps = {};
        } else {
          curOverwriteProps = overwrittenProps[i] = overwrittenProps[i] || {};
          props = vars;
        }
        for (p in props) {
          pt = curLookup && curLookup[p];
          if (pt) {
            if (!("kill" in pt.d) || pt.d.kill(p) === true) {
              _removeLinkedListItem(this, pt, "_pt");
            }
            delete curLookup[p];
          }
          if (curOverwriteProps !== "all") {
            curOverwriteProps[p] = 1;
          }
        }
      }
    }
    this._initted && !this._pt && firstPT && _interrupt(this);
    return this;
  };
  Tween2.to = function to(targets, vars) {
    return new Tween2(targets, vars, arguments[2]);
  };
  Tween2.from = function from(targets, vars) {
    return _createTweenType(1, arguments);
  };
  Tween2.delayedCall = function delayedCall(delay, callback, params, scope) {
    return new Tween2(callback, 0, {
      immediateRender: false,
      lazy: false,
      overwrite: false,
      delay,
      onComplete: callback,
      onReverseComplete: callback,
      onCompleteParams: params,
      onReverseCompleteParams: params,
      callbackScope: scope
    });
  };
  Tween2.fromTo = function fromTo(targets, fromVars, toVars) {
    return _createTweenType(2, arguments);
  };
  Tween2.set = function set(targets, vars) {
    vars.duration = 0;
    vars.repeatDelay || (vars.repeat = 0);
    return new Tween2(targets, vars);
  };
  Tween2.killTweensOf = function killTweensOf(targets, props, onlyActive) {
    return _globalTimeline.killTweensOf(targets, props, onlyActive);
  };
  return Tween2;
}(Animation);
_setDefaults(Tween.prototype, {
  _targets: [],
  _lazy: 0,
  _startAt: 0,
  _op: 0,
  _onInit: 0
});
_forEachName("staggerTo,staggerFrom,staggerFromTo", function(name) {
  Tween[name] = function() {
    var tl = new Timeline(), params = _slice.call(arguments, 0);
    params.splice(name === "staggerFromTo" ? 5 : 4, 0, 0);
    return tl[name].apply(tl, params);
  };
});
var _setterPlain = function _setterPlain2(target, property, value) {
  return target[property] = value;
};
var _setterFunc = function _setterFunc2(target, property, value) {
  return target[property](value);
};
var _setterFuncWithParam = function _setterFuncWithParam2(target, property, value, data) {
  return target[property](data.fp, value);
};
var _setterAttribute = function _setterAttribute2(target, property, value) {
  return target.setAttribute(property, value);
};
var _getSetter = function _getSetter2(target, property) {
  return _isFunction(target[property]) ? _setterFunc : _isUndefined(target[property]) && target.setAttribute ? _setterAttribute : _setterPlain;
};
var _renderPlain = function _renderPlain2(ratio, data) {
  return data.set(data.t, data.p, Math.round((data.s + data.c * ratio) * 1e6) / 1e6, data);
};
var _renderBoolean = function _renderBoolean2(ratio, data) {
  return data.set(data.t, data.p, !!(data.s + data.c * ratio), data);
};
var _renderComplexString = function _renderComplexString2(ratio, data) {
  var pt = data._pt, s = "";
  if (!ratio && data.b) {
    s = data.b;
  } else if (ratio === 1 && data.e) {
    s = data.e;
  } else {
    while (pt) {
      s = pt.p + (pt.m ? pt.m(pt.s + pt.c * ratio) : Math.round((pt.s + pt.c * ratio) * 1e4) / 1e4) + s;
      pt = pt._next;
    }
    s += data.c;
  }
  data.set(data.t, data.p, s, data);
};
var _renderPropTweens = function _renderPropTweens2(ratio, data) {
  var pt = data._pt;
  while (pt) {
    pt.r(ratio, pt.d);
    pt = pt._next;
  }
};
var _addPluginModifier = function _addPluginModifier2(modifier, tween, target, property) {
  var pt = this._pt, next;
  while (pt) {
    next = pt._next;
    pt.p === property && pt.modifier(modifier, tween, target);
    pt = next;
  }
};
var _killPropTweensOf = function _killPropTweensOf2(property) {
  var pt = this._pt, hasNonDependentRemaining, next;
  while (pt) {
    next = pt._next;
    if (pt.p === property && !pt.op || pt.op === property) {
      _removeLinkedListItem(this, pt, "_pt");
    } else if (!pt.dep) {
      hasNonDependentRemaining = 1;
    }
    pt = next;
  }
  return !hasNonDependentRemaining;
};
var _setterWithModifier = function _setterWithModifier2(target, property, value, data) {
  data.mSet(target, property, data.m.call(data.tween, value, data.mt), data);
};
var _sortPropTweensByPriority = function _sortPropTweensByPriority2(parent) {
  var pt = parent._pt, next, pt2, first, last;
  while (pt) {
    next = pt._next;
    pt2 = first;
    while (pt2 && pt2.pr > pt.pr) {
      pt2 = pt2._next;
    }
    if (pt._prev = pt2 ? pt2._prev : last) {
      pt._prev._next = pt;
    } else {
      first = pt;
    }
    if (pt._next = pt2) {
      pt2._prev = pt;
    } else {
      last = pt;
    }
    pt = next;
  }
  parent._pt = first;
};
var PropTween = /* @__PURE__ */ function() {
  function PropTween2(next, target, prop, start, change, renderer, data, setter, priority) {
    this.t = target;
    this.s = start;
    this.c = change;
    this.p = prop;
    this.r = renderer || _renderPlain;
    this.d = data || this;
    this.set = setter || _setterPlain;
    this.pr = priority || 0;
    this._next = next;
    if (next) {
      next._prev = this;
    }
  }
  var _proto4 = PropTween2.prototype;
  _proto4.modifier = function modifier(func, tween, target) {
    this.mSet = this.mSet || this.set;
    this.set = _setterWithModifier;
    this.m = func;
    this.mt = target;
    this.tween = tween;
  };
  return PropTween2;
}();
_forEachName(_callbackNames + "parent,duration,ease,delay,overwrite,runBackwards,startAt,yoyo,immediateRender,repeat,repeatDelay,data,paused,reversed,lazy,callbackScope,stringFilter,id,yoyoEase,stagger,inherit,repeatRefresh,keyframes,autoRevert,scrollTrigger", function(name) {
  return _reservedProps[name] = 1;
});
_globals.TweenMax = _globals.TweenLite = Tween;
_globals.TimelineLite = _globals.TimelineMax = Timeline;
_globalTimeline = new Timeline({
  sortChildren: false,
  defaults: _defaults,
  autoRemoveChildren: true,
  id: "root",
  smoothChildTiming: true
});
_config.stringFilter = _colorStringFilter;
var _media = [];
var _listeners = {};
var _emptyArray = [];
var _lastMediaTime = 0;
var _contextID = 0;
var _dispatch = function _dispatch2(type) {
  return (_listeners[type] || _emptyArray).map(function(f) {
    return f();
  });
};
var _onMediaChange = function _onMediaChange2() {
  var time = Date.now(), matches = [];
  if (time - _lastMediaTime > 2) {
    _dispatch("matchMediaInit");
    _media.forEach(function(c) {
      var queries = c.queries, conditions = c.conditions, match, p, anyMatch, toggled;
      for (p in queries) {
        match = _win.matchMedia(queries[p]).matches;
        match && (anyMatch = 1);
        if (match !== conditions[p]) {
          conditions[p] = match;
          toggled = 1;
        }
      }
      if (toggled) {
        c.revert();
        anyMatch && matches.push(c);
      }
    });
    _dispatch("matchMediaRevert");
    matches.forEach(function(c) {
      return c.onMatch(c, function(func) {
        return c.add(null, func);
      });
    });
    _lastMediaTime = time;
    _dispatch("matchMedia");
  }
};
var Context = /* @__PURE__ */ function() {
  function Context2(func, scope) {
    this.selector = scope && selector(scope);
    this.data = [];
    this._r = [];
    this.isReverted = false;
    this.id = _contextID++;
    func && this.add(func);
  }
  var _proto5 = Context2.prototype;
  _proto5.add = function add(name, func, scope) {
    if (_isFunction(name)) {
      scope = func;
      func = name;
      name = _isFunction;
    }
    var self = this, f = function f2() {
      var prev = _context, prevSelector = self.selector, result;
      prev && prev !== self && prev.data.push(self);
      scope && (self.selector = selector(scope));
      _context = self;
      result = func.apply(self, arguments);
      _isFunction(result) && self._r.push(result);
      _context = prev;
      self.selector = prevSelector;
      self.isReverted = false;
      return result;
    };
    self.last = f;
    return name === _isFunction ? f(self, function(func2) {
      return self.add(null, func2);
    }) : name ? self[name] = f : f;
  };
  _proto5.ignore = function ignore(func) {
    var prev = _context;
    _context = null;
    func(this);
    _context = prev;
  };
  _proto5.getTweens = function getTweens() {
    var a = [];
    this.data.forEach(function(e) {
      return e instanceof Context2 ? a.push.apply(a, e.getTweens()) : e instanceof Tween && !(e.parent && e.parent.data === "nested") && a.push(e);
    });
    return a;
  };
  _proto5.clear = function clear() {
    this._r.length = this.data.length = 0;
  };
  _proto5.kill = function kill(revert, matchMedia2) {
    var _this4 = this;
    if (revert) {
      (function() {
        var tweens = _this4.getTweens(), i2 = _this4.data.length, t;
        while (i2--) {
          t = _this4.data[i2];
          if (t.data === "isFlip") {
            t.revert();
            t.getChildren(true, true, false).forEach(function(tween) {
              return tweens.splice(tweens.indexOf(tween), 1);
            });
          }
        }
        tweens.map(function(t2) {
          return {
            g: t2._dur || t2._delay || t2._sat && !t2._sat.vars.immediateRender ? t2.globalTime(0) : -Infinity,
            t: t2
          };
        }).sort(function(a, b) {
          return b.g - a.g || -Infinity;
        }).forEach(function(o) {
          return o.t.revert(revert);
        });
        i2 = _this4.data.length;
        while (i2--) {
          t = _this4.data[i2];
          if (t instanceof Timeline) {
            if (t.data !== "nested") {
              t.scrollTrigger && t.scrollTrigger.revert();
              t.kill();
            }
          } else {
            !(t instanceof Tween) && t.revert && t.revert(revert);
          }
        }
        _this4._r.forEach(function(f) {
          return f(revert, _this4);
        });
        _this4.isReverted = true;
      })();
    } else {
      this.data.forEach(function(e) {
        return e.kill && e.kill();
      });
    }
    this.clear();
    if (matchMedia2) {
      var i = _media.length;
      while (i--) {
        _media[i].id === this.id && _media.splice(i, 1);
      }
    }
  };
  _proto5.revert = function revert(config3) {
    this.kill(config3 || {});
  };
  return Context2;
}();
var MatchMedia = /* @__PURE__ */ function() {
  function MatchMedia2(scope) {
    this.contexts = [];
    this.scope = scope;
    _context && _context.data.push(this);
  }
  var _proto6 = MatchMedia2.prototype;
  _proto6.add = function add(conditions, func, scope) {
    _isObject(conditions) || (conditions = {
      matches: conditions
    });
    var context3 = new Context(0, scope || this.scope), cond = context3.conditions = {}, mq, p, active;
    _context && !context3.selector && (context3.selector = _context.selector);
    this.contexts.push(context3);
    func = context3.add("onMatch", func);
    context3.queries = conditions;
    for (p in conditions) {
      if (p === "all") {
        active = 1;
      } else {
        mq = _win.matchMedia(conditions[p]);
        if (mq) {
          _media.indexOf(context3) < 0 && _media.push(context3);
          (cond[p] = mq.matches) && (active = 1);
          mq.addListener ? mq.addListener(_onMediaChange) : mq.addEventListener("change", _onMediaChange);
        }
      }
    }
    active && func(context3, function(f) {
      return context3.add(null, f);
    });
    return this;
  };
  _proto6.revert = function revert(config3) {
    this.kill(config3 || {});
  };
  _proto6.kill = function kill(revert) {
    this.contexts.forEach(function(c) {
      return c.kill(revert, true);
    });
  };
  return MatchMedia2;
}();
var _gsap = {
  registerPlugin: function registerPlugin() {
    for (var _len2 = arguments.length, args = new Array(_len2), _key2 = 0; _key2 < _len2; _key2++) {
      args[_key2] = arguments[_key2];
    }
    args.forEach(function(config3) {
      return _createPlugin(config3);
    });
  },
  timeline: function timeline(vars) {
    return new Timeline(vars);
  },
  getTweensOf: function getTweensOf(targets, onlyActive) {
    return _globalTimeline.getTweensOf(targets, onlyActive);
  },
  getProperty: function getProperty(target, property, unit, uncache) {
    _isString(target) && (target = toArray(target)[0]);
    var getter = _getCache(target || {}).get, format = unit ? _passThrough : _numericIfPossible;
    unit === "native" && (unit = "");
    return !target ? target : !property ? function(property2, unit2, uncache2) {
      return format((_plugins[property2] && _plugins[property2].get || getter)(target, property2, unit2, uncache2));
    } : format((_plugins[property] && _plugins[property].get || getter)(target, property, unit, uncache));
  },
  quickSetter: function quickSetter(target, property, unit) {
    target = toArray(target);
    if (target.length > 1) {
      var setters = target.map(function(t) {
        return gsap.quickSetter(t, property, unit);
      }), l = setters.length;
      return function(value) {
        var i = l;
        while (i--) {
          setters[i](value);
        }
      };
    }
    target = target[0] || {};
    var Plugin = _plugins[property], cache = _getCache(target), p = cache.harness && (cache.harness.aliases || {})[property] || property, setter = Plugin ? function(value) {
      var p2 = new Plugin();
      _quickTween._pt = 0;
      p2.init(target, unit ? value + unit : value, _quickTween, 0, [target]);
      p2.render(1, p2);
      _quickTween._pt && _renderPropTweens(1, _quickTween);
    } : cache.set(target, p);
    return Plugin ? setter : function(value) {
      return setter(target, p, unit ? value + unit : value, cache, 1);
    };
  },
  quickTo: function quickTo(target, property, vars) {
    var _setDefaults22;
    var tween = gsap.to(target, _setDefaults((_setDefaults22 = {}, _setDefaults22[property] = "+=0.1", _setDefaults22.paused = true, _setDefaults22.stagger = 0, _setDefaults22), vars || {})), func = function func2(value, start, startIsRelative) {
      return tween.resetTo(property, value, start, startIsRelative);
    };
    func.tween = tween;
    return func;
  },
  isTweening: function isTweening(targets) {
    return _globalTimeline.getTweensOf(targets, true).length > 0;
  },
  defaults: function defaults(value) {
    value && value.ease && (value.ease = _parseEase(value.ease, _defaults.ease));
    return _mergeDeep(_defaults, value || {});
  },
  config: function config2(value) {
    return _mergeDeep(_config, value || {});
  },
  registerEffect: function registerEffect(_ref3) {
    var name = _ref3.name, effect = _ref3.effect, plugins = _ref3.plugins, defaults2 = _ref3.defaults, extendTimeline = _ref3.extendTimeline;
    (plugins || "").split(",").forEach(function(pluginName) {
      return pluginName && !_plugins[pluginName] && !_globals[pluginName] && _warn(name + " effect requires " + pluginName + " plugin.");
    });
    _effects[name] = function(targets, vars, tl) {
      return effect(toArray(targets), _setDefaults(vars || {}, defaults2), tl);
    };
    if (extendTimeline) {
      Timeline.prototype[name] = function(targets, vars, position) {
        return this.add(_effects[name](targets, _isObject(vars) ? vars : (position = vars) && {}, this), position);
      };
    }
  },
  registerEase: function registerEase(name, ease) {
    _easeMap[name] = _parseEase(ease);
  },
  parseEase: function parseEase(ease, defaultEase) {
    return arguments.length ? _parseEase(ease, defaultEase) : _easeMap;
  },
  getById: function getById(id) {
    return _globalTimeline.getById(id);
  },
  exportRoot: function exportRoot(vars, includeDelayedCalls) {
    if (vars === void 0) {
      vars = {};
    }
    var tl = new Timeline(vars), child, next;
    tl.smoothChildTiming = _isNotFalse(vars.smoothChildTiming);
    _globalTimeline.remove(tl);
    tl._dp = 0;
    tl._time = tl._tTime = _globalTimeline._time;
    child = _globalTimeline._first;
    while (child) {
      next = child._next;
      if (includeDelayedCalls || !(!child._dur && child instanceof Tween && child.vars.onComplete === child._targets[0])) {
        _addToTimeline(tl, child, child._start - child._delay);
      }
      child = next;
    }
    _addToTimeline(_globalTimeline, tl, 0);
    return tl;
  },
  context: function context(func, scope) {
    return func ? new Context(func, scope) : _context;
  },
  matchMedia: function matchMedia(scope) {
    return new MatchMedia(scope);
  },
  matchMediaRefresh: function matchMediaRefresh() {
    return _media.forEach(function(c) {
      var cond = c.conditions, found, p;
      for (p in cond) {
        if (cond[p]) {
          cond[p] = false;
          found = 1;
        }
      }
      found && c.revert();
    }) || _onMediaChange();
  },
  addEventListener: function addEventListener(type, callback) {
    var a = _listeners[type] || (_listeners[type] = []);
    ~a.indexOf(callback) || a.push(callback);
  },
  removeEventListener: function removeEventListener(type, callback) {
    var a = _listeners[type], i = a && a.indexOf(callback);
    i >= 0 && a.splice(i, 1);
  },
  utils: {
    wrap,
    wrapYoyo,
    distribute,
    random,
    snap,
    normalize,
    getUnit,
    clamp,
    splitColor,
    toArray,
    selector,
    mapRange,
    pipe,
    unitize,
    interpolate,
    shuffle
  },
  install: _install,
  effects: _effects,
  ticker: _ticker,
  updateRoot: Timeline.updateRoot,
  plugins: _plugins,
  globalTimeline: _globalTimeline,
  core: {
    PropTween,
    globals: _addGlobal,
    Tween,
    Timeline,
    Animation,
    getCache: _getCache,
    _removeLinkedListItem,
    reverting: function reverting() {
      return _reverting;
    },
    context: function context2(toAdd) {
      if (toAdd && _context) {
        _context.data.push(toAdd);
        toAdd._ctx = _context;
      }
      return _context;
    },
    suppressOverwrites: function suppressOverwrites(value) {
      return _suppressOverwrites = value;
    }
  }
};
_forEachName("to,from,fromTo,delayedCall,set,killTweensOf", function(name) {
  return _gsap[name] = Tween[name];
});
_ticker.add(Timeline.updateRoot);
_quickTween = _gsap.to({}, {
  duration: 0
});
var _getPluginPropTween = function _getPluginPropTween2(plugin, prop) {
  var pt = plugin._pt;
  while (pt && pt.p !== prop && pt.op !== prop && pt.fp !== prop) {
    pt = pt._next;
  }
  return pt;
};
var _addModifiers = function _addModifiers2(tween, modifiers) {
  var targets = tween._targets, p, i, pt;
  for (p in modifiers) {
    i = targets.length;
    while (i--) {
      pt = tween._ptLookup[i][p];
      if (pt && (pt = pt.d)) {
        if (pt._pt) {
          pt = _getPluginPropTween(pt, p);
        }
        pt && pt.modifier && pt.modifier(modifiers[p], tween, targets[i], p);
      }
    }
  }
};
var _buildModifierPlugin = function _buildModifierPlugin2(name, modifier) {
  return {
    name,
    headless: 1,
    rawVars: 1,
    //don't pre-process function-based values or "random()" strings.
    init: function init4(target, vars, tween) {
      tween._onInit = function(tween2) {
        var temp, p;
        if (_isString(vars)) {
          temp = {};
          _forEachName(vars, function(name2) {
            return temp[name2] = 1;
          });
          vars = temp;
        }
        if (modifier) {
          temp = {};
          for (p in vars) {
            temp[p] = modifier(vars[p]);
          }
          vars = temp;
        }
        _addModifiers(tween2, vars);
      };
    }
  };
};
var gsap = _gsap.registerPlugin({
  name: "attr",
  init: function init(target, vars, tween, index, targets) {
    var p, pt, v;
    this.tween = tween;
    for (p in vars) {
      v = target.getAttribute(p) || "";
      pt = this.add(target, "setAttribute", (v || 0) + "", vars[p], index, targets, 0, 0, p);
      pt.op = p;
      pt.b = v;
      this._props.push(p);
    }
  },
  render: function render(ratio, data) {
    var pt = data._pt;
    while (pt) {
      _reverting ? pt.set(pt.t, pt.p, pt.b, pt) : pt.r(ratio, pt.d);
      pt = pt._next;
    }
  }
}, {
  name: "endArray",
  headless: 1,
  init: function init2(target, value) {
    var i = value.length;
    while (i--) {
      this.add(target, i, target[i] || 0, value[i], 0, 0, 0, 0, 0, 1);
    }
  }
}, _buildModifierPlugin("roundProps", _roundModifier), _buildModifierPlugin("modifiers"), _buildModifierPlugin("snap", snap)) || _gsap;
Tween.version = Timeline.version = gsap.version = "3.14.2";
_coreReady = 1;
_windowExists() && _wake();
var Power0 = _easeMap.Power0;
var Power1 = _easeMap.Power1;
var Power2 = _easeMap.Power2;
var Power3 = _easeMap.Power3;
var Power4 = _easeMap.Power4;
var Linear = _easeMap.Linear;
var Quad = _easeMap.Quad;
var Cubic = _easeMap.Cubic;
var Quart = _easeMap.Quart;
var Quint = _easeMap.Quint;
var Strong = _easeMap.Strong;
var Elastic = _easeMap.Elastic;
var Back = _easeMap.Back;
var SteppedEase = _easeMap.SteppedEase;
var Bounce = _easeMap.Bounce;
var Sine = _easeMap.Sine;
var Expo = _easeMap.Expo;
var Circ = _easeMap.Circ;

// node_modules/gsap/CSSPlugin.js
var _win2;
var _doc2;
var _docElement;
var _pluginInitted;
var _tempDiv;
var _tempDivStyler;
var _recentSetterPlugin;
var _reverting2;
var _windowExists3 = function _windowExists4() {
  return typeof window !== "undefined";
};
var _transformProps = {};
var _RAD2DEG = 180 / Math.PI;
var _DEG2RAD = Math.PI / 180;
var _atan2 = Math.atan2;
var _bigNum2 = 1e8;
var _capsExp = /([A-Z])/g;
var _horizontalExp = /(left|right|width|margin|padding|x)/i;
var _complexExp = /[\s,\(]\S/;
var _propertyAliases = {
  autoAlpha: "opacity,visibility",
  scale: "scaleX,scaleY",
  alpha: "opacity"
};
var _renderCSSProp = function _renderCSSProp2(ratio, data) {
  return data.set(data.t, data.p, Math.round((data.s + data.c * ratio) * 1e4) / 1e4 + data.u, data);
};
var _renderPropWithEnd = function _renderPropWithEnd2(ratio, data) {
  return data.set(data.t, data.p, ratio === 1 ? data.e : Math.round((data.s + data.c * ratio) * 1e4) / 1e4 + data.u, data);
};
var _renderCSSPropWithBeginning = function _renderCSSPropWithBeginning2(ratio, data) {
  return data.set(data.t, data.p, ratio ? Math.round((data.s + data.c * ratio) * 1e4) / 1e4 + data.u : data.b, data);
};
var _renderCSSPropWithBeginningAndEnd = function _renderCSSPropWithBeginningAndEnd2(ratio, data) {
  return data.set(data.t, data.p, ratio === 1 ? data.e : ratio ? Math.round((data.s + data.c * ratio) * 1e4) / 1e4 + data.u : data.b, data);
};
var _renderRoundedCSSProp = function _renderRoundedCSSProp2(ratio, data) {
  var value = data.s + data.c * ratio;
  data.set(data.t, data.p, ~~(value + (value < 0 ? -0.5 : 0.5)) + data.u, data);
};
var _renderNonTweeningValue = function _renderNonTweeningValue2(ratio, data) {
  return data.set(data.t, data.p, ratio ? data.e : data.b, data);
};
var _renderNonTweeningValueOnlyAtEnd = function _renderNonTweeningValueOnlyAtEnd2(ratio, data) {
  return data.set(data.t, data.p, ratio !== 1 ? data.b : data.e, data);
};
var _setterCSSStyle = function _setterCSSStyle2(target, property, value) {
  return target.style[property] = value;
};
var _setterCSSProp = function _setterCSSProp2(target, property, value) {
  return target.style.setProperty(property, value);
};
var _setterTransform = function _setterTransform2(target, property, value) {
  return target._gsap[property] = value;
};
var _setterScale = function _setterScale2(target, property, value) {
  return target._gsap.scaleX = target._gsap.scaleY = value;
};
var _setterScaleWithRender = function _setterScaleWithRender2(target, property, value, data, ratio) {
  var cache = target._gsap;
  cache.scaleX = cache.scaleY = value;
  cache.renderTransform(ratio, cache);
};
var _setterTransformWithRender = function _setterTransformWithRender2(target, property, value, data, ratio) {
  var cache = target._gsap;
  cache[property] = value;
  cache.renderTransform(ratio, cache);
};
var _transformProp = "transform";
var _transformOriginProp = _transformProp + "Origin";
var _saveStyle = function _saveStyle2(property, isNotCSS) {
  var _this = this;
  var target = this.target, style = target.style, cache = target._gsap;
  if (property in _transformProps && style) {
    this.tfm = this.tfm || {};
    if (property !== "transform") {
      property = _propertyAliases[property] || property;
      ~property.indexOf(",") ? property.split(",").forEach(function(a) {
        return _this.tfm[a] = _get(target, a);
      }) : this.tfm[property] = cache.x ? cache[property] : _get(target, property);
      property === _transformOriginProp && (this.tfm.zOrigin = cache.zOrigin);
    } else {
      return _propertyAliases.transform.split(",").forEach(function(p) {
        return _saveStyle2.call(_this, p, isNotCSS);
      });
    }
    if (this.props.indexOf(_transformProp) >= 0) {
      return;
    }
    if (cache.svg) {
      this.svgo = target.getAttribute("data-svg-origin");
      this.props.push(_transformOriginProp, isNotCSS, "");
    }
    property = _transformProp;
  }
  (style || isNotCSS) && this.props.push(property, isNotCSS, style[property]);
};
var _removeIndependentTransforms = function _removeIndependentTransforms2(style) {
  if (style.translate) {
    style.removeProperty("translate");
    style.removeProperty("scale");
    style.removeProperty("rotate");
  }
};
var _revertStyle = function _revertStyle2() {
  var props = this.props, target = this.target, style = target.style, cache = target._gsap, i, p;
  for (i = 0; i < props.length; i += 3) {
    if (!props[i + 1]) {
      props[i + 2] ? style[props[i]] = props[i + 2] : style.removeProperty(props[i].substr(0, 2) === "--" ? props[i] : props[i].replace(_capsExp, "-$1").toLowerCase());
    } else if (props[i + 1] === 2) {
      target[props[i]](props[i + 2]);
    } else {
      target[props[i]] = props[i + 2];
    }
  }
  if (this.tfm) {
    for (p in this.tfm) {
      cache[p] = this.tfm[p];
    }
    if (cache.svg) {
      cache.renderTransform();
      target.setAttribute("data-svg-origin", this.svgo || "");
    }
    i = _reverting2();
    if ((!i || !i.isStart) && !style[_transformProp]) {
      _removeIndependentTransforms(style);
      if (cache.zOrigin && style[_transformOriginProp]) {
        style[_transformOriginProp] += " " + cache.zOrigin + "px";
        cache.zOrigin = 0;
        cache.renderTransform();
      }
      cache.uncache = 1;
    }
  }
};
var _getStyleSaver = function _getStyleSaver2(target, properties) {
  var saver = {
    target,
    props: [],
    revert: _revertStyle,
    save: _saveStyle
  };
  target._gsap || gsap.core.getCache(target);
  properties && target.style && target.nodeType && properties.split(",").forEach(function(p) {
    return saver.save(p);
  });
  return saver;
};
var _supports3D;
var _createElement = function _createElement2(type, ns) {
  var e = _doc2.createElementNS ? _doc2.createElementNS((ns || "http://www.w3.org/1999/xhtml").replace(/^https/, "http"), type) : _doc2.createElement(type);
  return e && e.style ? e : _doc2.createElement(type);
};
var _getComputedProperty = function _getComputedProperty2(target, property, skipPrefixFallback) {
  var cs = getComputedStyle(target);
  return cs[property] || cs.getPropertyValue(property.replace(_capsExp, "-$1").toLowerCase()) || cs.getPropertyValue(property) || !skipPrefixFallback && _getComputedProperty2(target, _checkPropPrefix(property) || property, 1) || "";
};
var _prefixes = "O,Moz,ms,Ms,Webkit".split(",");
var _checkPropPrefix = function _checkPropPrefix2(property, element, preferPrefix) {
  var e = element || _tempDiv, s = e.style, i = 5;
  if (property in s && !preferPrefix) {
    return property;
  }
  property = property.charAt(0).toUpperCase() + property.substr(1);
  while (i-- && !(_prefixes[i] + property in s)) {
  }
  return i < 0 ? null : (i === 3 ? "ms" : i >= 0 ? _prefixes[i] : "") + property;
};
var _initCore = function _initCore2() {
  if (_windowExists3() && window.document) {
    _win2 = window;
    _doc2 = _win2.document;
    _docElement = _doc2.documentElement;
    _tempDiv = _createElement("div") || {
      style: {}
    };
    _tempDivStyler = _createElement("div");
    _transformProp = _checkPropPrefix(_transformProp);
    _transformOriginProp = _transformProp + "Origin";
    _tempDiv.style.cssText = "border-width:0;line-height:0;position:absolute;padding:0";
    _supports3D = !!_checkPropPrefix("perspective");
    _reverting2 = gsap.core.reverting;
    _pluginInitted = 1;
  }
};
var _getReparentedCloneBBox = function _getReparentedCloneBBox2(target) {
  var owner = target.ownerSVGElement, svg = _createElement("svg", owner && owner.getAttribute("xmlns") || "http://www.w3.org/2000/svg"), clone = target.cloneNode(true), bbox;
  clone.style.display = "block";
  svg.appendChild(clone);
  _docElement.appendChild(svg);
  try {
    bbox = clone.getBBox();
  } catch (e) {
  }
  svg.removeChild(clone);
  _docElement.removeChild(svg);
  return bbox;
};
var _getAttributeFallbacks = function _getAttributeFallbacks2(target, attributesArray) {
  var i = attributesArray.length;
  while (i--) {
    if (target.hasAttribute(attributesArray[i])) {
      return target.getAttribute(attributesArray[i]);
    }
  }
};
var _getBBox = function _getBBox2(target) {
  var bounds, cloned;
  try {
    bounds = target.getBBox();
  } catch (error) {
    bounds = _getReparentedCloneBBox(target);
    cloned = 1;
  }
  bounds && (bounds.width || bounds.height) || cloned || (bounds = _getReparentedCloneBBox(target));
  return bounds && !bounds.width && !bounds.x && !bounds.y ? {
    x: +_getAttributeFallbacks(target, ["x", "cx", "x1"]) || 0,
    y: +_getAttributeFallbacks(target, ["y", "cy", "y1"]) || 0,
    width: 0,
    height: 0
  } : bounds;
};
var _isSVG = function _isSVG2(e) {
  return !!(e.getCTM && (!e.parentNode || e.ownerSVGElement) && _getBBox(e));
};
var _removeProperty = function _removeProperty2(target, property) {
  if (property) {
    var style = target.style, first2Chars;
    if (property in _transformProps && property !== _transformOriginProp) {
      property = _transformProp;
    }
    if (style.removeProperty) {
      first2Chars = property.substr(0, 2);
      if (first2Chars === "ms" || property.substr(0, 6) === "webkit") {
        property = "-" + property;
      }
      style.removeProperty(first2Chars === "--" ? property : property.replace(_capsExp, "-$1").toLowerCase());
    } else {
      style.removeAttribute(property);
    }
  }
};
var _addNonTweeningPT = function _addNonTweeningPT2(plugin, target, property, beginning, end, onlySetAtEnd) {
  var pt = new PropTween(plugin._pt, target, property, 0, 1, onlySetAtEnd ? _renderNonTweeningValueOnlyAtEnd : _renderNonTweeningValue);
  plugin._pt = pt;
  pt.b = beginning;
  pt.e = end;
  plugin._props.push(property);
  return pt;
};
var _nonConvertibleUnits = {
  deg: 1,
  rad: 1,
  turn: 1
};
var _nonStandardLayouts = {
  grid: 1,
  flex: 1
};
var _convertToUnit = function _convertToUnit2(target, property, value, unit) {
  var curValue = parseFloat(value) || 0, curUnit = (value + "").trim().substr((curValue + "").length) || "px", style = _tempDiv.style, horizontal = _horizontalExp.test(property), isRootSVG = target.tagName.toLowerCase() === "svg", measureProperty = (isRootSVG ? "client" : "offset") + (horizontal ? "Width" : "Height"), amount = 100, toPixels = unit === "px", toPercent = unit === "%", px, parent, cache, isSVG;
  if (unit === curUnit || !curValue || _nonConvertibleUnits[unit] || _nonConvertibleUnits[curUnit]) {
    return curValue;
  }
  curUnit !== "px" && !toPixels && (curValue = _convertToUnit2(target, property, value, "px"));
  isSVG = target.getCTM && _isSVG(target);
  if ((toPercent || curUnit === "%") && (_transformProps[property] || ~property.indexOf("adius"))) {
    px = isSVG ? target.getBBox()[horizontal ? "width" : "height"] : target[measureProperty];
    return _round(toPercent ? curValue / px * amount : curValue / 100 * px);
  }
  style[horizontal ? "width" : "height"] = amount + (toPixels ? curUnit : unit);
  parent = unit !== "rem" && ~property.indexOf("adius") || unit === "em" && target.appendChild && !isRootSVG ? target : target.parentNode;
  if (isSVG) {
    parent = (target.ownerSVGElement || {}).parentNode;
  }
  if (!parent || parent === _doc2 || !parent.appendChild) {
    parent = _doc2.body;
  }
  cache = parent._gsap;
  if (cache && toPercent && cache.width && horizontal && cache.time === _ticker.time && !cache.uncache) {
    return _round(curValue / cache.width * amount);
  } else {
    if (toPercent && (property === "height" || property === "width")) {
      var v = target.style[property];
      target.style[property] = amount + unit;
      px = target[measureProperty];
      v ? target.style[property] = v : _removeProperty(target, property);
    } else {
      (toPercent || curUnit === "%") && !_nonStandardLayouts[_getComputedProperty(parent, "display")] && (style.position = _getComputedProperty(target, "position"));
      parent === target && (style.position = "static");
      parent.appendChild(_tempDiv);
      px = _tempDiv[measureProperty];
      parent.removeChild(_tempDiv);
      style.position = "absolute";
    }
    if (horizontal && toPercent) {
      cache = _getCache(parent);
      cache.time = _ticker.time;
      cache.width = parent[measureProperty];
    }
  }
  return _round(toPixels ? px * curValue / amount : px && curValue ? amount / px * curValue : 0);
};
var _get = function _get2(target, property, unit, uncache) {
  var value;
  _pluginInitted || _initCore();
  if (property in _propertyAliases && property !== "transform") {
    property = _propertyAliases[property];
    if (~property.indexOf(",")) {
      property = property.split(",")[0];
    }
  }
  if (_transformProps[property] && property !== "transform") {
    value = _parseTransform(target, uncache);
    value = property !== "transformOrigin" ? value[property] : value.svg ? value.origin : _firstTwoOnly(_getComputedProperty(target, _transformOriginProp)) + " " + value.zOrigin + "px";
  } else {
    value = target.style[property];
    if (!value || value === "auto" || uncache || ~(value + "").indexOf("calc(")) {
      value = _specialProps[property] && _specialProps[property](target, property, unit) || _getComputedProperty(target, property) || _getProperty(target, property) || (property === "opacity" ? 1 : 0);
    }
  }
  return unit && !~(value + "").trim().indexOf(" ") ? _convertToUnit(target, property, value, unit) + unit : value;
};
var _tweenComplexCSSString = function _tweenComplexCSSString2(target, prop, start, end) {
  if (!start || start === "none") {
    var p = _checkPropPrefix(prop, target, 1), s = p && _getComputedProperty(target, p, 1);
    if (s && s !== start) {
      prop = p;
      start = s;
    } else if (prop === "borderColor") {
      start = _getComputedProperty(target, "borderTopColor");
    }
  }
  var pt = new PropTween(this._pt, target.style, prop, 0, 1, _renderComplexString), index = 0, matchIndex = 0, a, result, startValues, startNum, color, startValue, endValue, endNum, chunk, endUnit, startUnit, endValues;
  pt.b = start;
  pt.e = end;
  start += "";
  end += "";
  if (end.substring(0, 6) === "var(--") {
    end = _getComputedProperty(target, end.substring(4, end.indexOf(")")));
  }
  if (end === "auto") {
    startValue = target.style[prop];
    target.style[prop] = end;
    end = _getComputedProperty(target, prop) || end;
    startValue ? target.style[prop] = startValue : _removeProperty(target, prop);
  }
  a = [start, end];
  _colorStringFilter(a);
  start = a[0];
  end = a[1];
  startValues = start.match(_numWithUnitExp) || [];
  endValues = end.match(_numWithUnitExp) || [];
  if (endValues.length) {
    while (result = _numWithUnitExp.exec(end)) {
      endValue = result[0];
      chunk = end.substring(index, result.index);
      if (color) {
        color = (color + 1) % 5;
      } else if (chunk.substr(-5) === "rgba(" || chunk.substr(-5) === "hsla(") {
        color = 1;
      }
      if (endValue !== (startValue = startValues[matchIndex++] || "")) {
        startNum = parseFloat(startValue) || 0;
        startUnit = startValue.substr((startNum + "").length);
        endValue.charAt(1) === "=" && (endValue = _parseRelative(startNum, endValue) + startUnit);
        endNum = parseFloat(endValue);
        endUnit = endValue.substr((endNum + "").length);
        index = _numWithUnitExp.lastIndex - endUnit.length;
        if (!endUnit) {
          endUnit = endUnit || _config.units[prop] || startUnit;
          if (index === end.length) {
            end += endUnit;
            pt.e += endUnit;
          }
        }
        if (startUnit !== endUnit) {
          startNum = _convertToUnit(target, prop, startValue, endUnit) || 0;
        }
        pt._pt = {
          _next: pt._pt,
          p: chunk || matchIndex === 1 ? chunk : ",",
          //note: SVG spec allows omission of comma/space when a negative sign is wedged between two numbers, like 2.5-5.3 instead of 2.5,-5.3 but when tweening, the negative value may switch to positive, so we insert the comma just in case.
          s: startNum,
          c: endNum - startNum,
          m: color && color < 4 || prop === "zIndex" ? Math.round : 0
        };
      }
    }
    pt.c = index < end.length ? end.substring(index, end.length) : "";
  } else {
    pt.r = prop === "display" && end === "none" ? _renderNonTweeningValueOnlyAtEnd : _renderNonTweeningValue;
  }
  _relExp.test(end) && (pt.e = 0);
  this._pt = pt;
  return pt;
};
var _keywordToPercent = {
  top: "0%",
  bottom: "100%",
  left: "0%",
  right: "100%",
  center: "50%"
};
var _convertKeywordsToPercentages = function _convertKeywordsToPercentages2(value) {
  var split = value.split(" "), x = split[0], y = split[1] || "50%";
  if (x === "top" || x === "bottom" || y === "left" || y === "right") {
    value = x;
    x = y;
    y = value;
  }
  split[0] = _keywordToPercent[x] || x;
  split[1] = _keywordToPercent[y] || y;
  return split.join(" ");
};
var _renderClearProps = function _renderClearProps2(ratio, data) {
  if (data.tween && data.tween._time === data.tween._dur) {
    var target = data.t, style = target.style, props = data.u, cache = target._gsap, prop, clearTransforms, i;
    if (props === "all" || props === true) {
      style.cssText = "";
      clearTransforms = 1;
    } else {
      props = props.split(",");
      i = props.length;
      while (--i > -1) {
        prop = props[i];
        if (_transformProps[prop]) {
          clearTransforms = 1;
          prop = prop === "transformOrigin" ? _transformOriginProp : _transformProp;
        }
        _removeProperty(target, prop);
      }
    }
    if (clearTransforms) {
      _removeProperty(target, _transformProp);
      if (cache) {
        cache.svg && target.removeAttribute("transform");
        style.scale = style.rotate = style.translate = "none";
        _parseTransform(target, 1);
        cache.uncache = 1;
        _removeIndependentTransforms(style);
      }
    }
  }
};
var _specialProps = {
  clearProps: function clearProps(plugin, target, property, endValue, tween) {
    if (tween.data !== "isFromStart") {
      var pt = plugin._pt = new PropTween(plugin._pt, target, property, 0, 0, _renderClearProps);
      pt.u = endValue;
      pt.pr = -10;
      pt.tween = tween;
      plugin._props.push(property);
      return 1;
    }
  }
  /* className feature (about 0.4kb gzipped).
  , className(plugin, target, property, endValue, tween) {
  	let _renderClassName = (ratio, data) => {
  			data.css.render(ratio, data.css);
  			if (!ratio || ratio === 1) {
  				let inline = data.rmv,
  					target = data.t,
  					p;
  				target.setAttribute("class", ratio ? data.e : data.b);
  				for (p in inline) {
  					_removeProperty(target, p);
  				}
  			}
  		},
  		_getAllStyles = (target) => {
  			let styles = {},
  				computed = getComputedStyle(target),
  				p;
  			for (p in computed) {
  				if (isNaN(p) && p !== "cssText" && p !== "length") {
  					styles[p] = computed[p];
  				}
  			}
  			_setDefaults(styles, _parseTransform(target, 1));
  			return styles;
  		},
  		startClassList = target.getAttribute("class"),
  		style = target.style,
  		cssText = style.cssText,
  		cache = target._gsap,
  		classPT = cache.classPT,
  		inlineToRemoveAtEnd = {},
  		data = {t:target, plugin:plugin, rmv:inlineToRemoveAtEnd, b:startClassList, e:(endValue.charAt(1) !== "=") ? endValue : startClassList.replace(new RegExp("(?:\\s|^)" + endValue.substr(2) + "(?![\\w-])"), "") + ((endValue.charAt(0) === "+") ? " " + endValue.substr(2) : "")},
  		changingVars = {},
  		startVars = _getAllStyles(target),
  		transformRelated = /(transform|perspective)/i,
  		endVars, p;
  	if (classPT) {
  		classPT.r(1, classPT.d);
  		_removeLinkedListItem(classPT.d.plugin, classPT, "_pt");
  	}
  	target.setAttribute("class", data.e);
  	endVars = _getAllStyles(target, true);
  	target.setAttribute("class", startClassList);
  	for (p in endVars) {
  		if (endVars[p] !== startVars[p] && !transformRelated.test(p)) {
  			changingVars[p] = endVars[p];
  			if (!style[p] && style[p] !== "0") {
  				inlineToRemoveAtEnd[p] = 1;
  			}
  		}
  	}
  	cache.classPT = plugin._pt = new PropTween(plugin._pt, target, "className", 0, 0, _renderClassName, data, 0, -11);
  	if (style.cssText !== cssText) { //only apply if things change. Otherwise, in cases like a background-image that's pulled dynamically, it could cause a refresh. See https://gsap.com/forums/topic/20368-possible-gsap-bug-switching-classnames-in-chrome/.
  		style.cssText = cssText; //we recorded cssText before we swapped classes and ran _getAllStyles() because in cases when a className tween is overwritten, we remove all the related tweening properties from that class change (otherwise class-specific stuff can't override properties we've directly set on the target's style object due to specificity).
  	}
  	_parseTransform(target, true); //to clear the caching of transforms
  	data.css = new gsap.plugins.css();
  	data.css.init(target, changingVars, tween);
  	plugin._props.push(...data.css._props);
  	return 1;
  }
  */
};
var _identity2DMatrix = [1, 0, 0, 1, 0, 0];
var _rotationalProperties = {};
var _isNullTransform = function _isNullTransform2(value) {
  return value === "matrix(1, 0, 0, 1, 0, 0)" || value === "none" || !value;
};
var _getComputedTransformMatrixAsArray = function _getComputedTransformMatrixAsArray2(target) {
  var matrixString = _getComputedProperty(target, _transformProp);
  return _isNullTransform(matrixString) ? _identity2DMatrix : matrixString.substr(7).match(_numExp).map(_round);
};
var _getMatrix = function _getMatrix2(target, force2D) {
  var cache = target._gsap || _getCache(target), style = target.style, matrix = _getComputedTransformMatrixAsArray(target), parent, nextSibling, temp, addedToDOM;
  if (cache.svg && target.getAttribute("transform")) {
    temp = target.transform.baseVal.consolidate().matrix;
    matrix = [temp.a, temp.b, temp.c, temp.d, temp.e, temp.f];
    return matrix.join(",") === "1,0,0,1,0,0" ? _identity2DMatrix : matrix;
  } else if (matrix === _identity2DMatrix && !target.offsetParent && target !== _docElement && !cache.svg) {
    temp = style.display;
    style.display = "block";
    parent = target.parentNode;
    if (!parent || !target.offsetParent && !target.getBoundingClientRect().width) {
      addedToDOM = 1;
      nextSibling = target.nextElementSibling;
      _docElement.appendChild(target);
    }
    matrix = _getComputedTransformMatrixAsArray(target);
    temp ? style.display = temp : _removeProperty(target, "display");
    if (addedToDOM) {
      nextSibling ? parent.insertBefore(target, nextSibling) : parent ? parent.appendChild(target) : _docElement.removeChild(target);
    }
  }
  return force2D && matrix.length > 6 ? [matrix[0], matrix[1], matrix[4], matrix[5], matrix[12], matrix[13]] : matrix;
};
var _applySVGOrigin = function _applySVGOrigin2(target, origin, originIsAbsolute, smooth, matrixArray, pluginToAddPropTweensTo) {
  var cache = target._gsap, matrix = matrixArray || _getMatrix(target, true), xOriginOld = cache.xOrigin || 0, yOriginOld = cache.yOrigin || 0, xOffsetOld = cache.xOffset || 0, yOffsetOld = cache.yOffset || 0, a = matrix[0], b = matrix[1], c = matrix[2], d = matrix[3], tx = matrix[4], ty = matrix[5], originSplit = origin.split(" "), xOrigin = parseFloat(originSplit[0]) || 0, yOrigin = parseFloat(originSplit[1]) || 0, bounds, determinant, x, y;
  if (!originIsAbsolute) {
    bounds = _getBBox(target);
    xOrigin = bounds.x + (~originSplit[0].indexOf("%") ? xOrigin / 100 * bounds.width : xOrigin);
    yOrigin = bounds.y + (~(originSplit[1] || originSplit[0]).indexOf("%") ? yOrigin / 100 * bounds.height : yOrigin);
  } else if (matrix !== _identity2DMatrix && (determinant = a * d - b * c)) {
    x = xOrigin * (d / determinant) + yOrigin * (-c / determinant) + (c * ty - d * tx) / determinant;
    y = xOrigin * (-b / determinant) + yOrigin * (a / determinant) - (a * ty - b * tx) / determinant;
    xOrigin = x;
    yOrigin = y;
  }
  if (smooth || smooth !== false && cache.smooth) {
    tx = xOrigin - xOriginOld;
    ty = yOrigin - yOriginOld;
    cache.xOffset = xOffsetOld + (tx * a + ty * c) - tx;
    cache.yOffset = yOffsetOld + (tx * b + ty * d) - ty;
  } else {
    cache.xOffset = cache.yOffset = 0;
  }
  cache.xOrigin = xOrigin;
  cache.yOrigin = yOrigin;
  cache.smooth = !!smooth;
  cache.origin = origin;
  cache.originIsAbsolute = !!originIsAbsolute;
  target.style[_transformOriginProp] = "0px 0px";
  if (pluginToAddPropTweensTo) {
    _addNonTweeningPT(pluginToAddPropTweensTo, cache, "xOrigin", xOriginOld, xOrigin);
    _addNonTweeningPT(pluginToAddPropTweensTo, cache, "yOrigin", yOriginOld, yOrigin);
    _addNonTweeningPT(pluginToAddPropTweensTo, cache, "xOffset", xOffsetOld, cache.xOffset);
    _addNonTweeningPT(pluginToAddPropTweensTo, cache, "yOffset", yOffsetOld, cache.yOffset);
  }
  target.setAttribute("data-svg-origin", xOrigin + " " + yOrigin);
};
var _parseTransform = function _parseTransform2(target, uncache) {
  var cache = target._gsap || new GSCache(target);
  if ("x" in cache && !uncache && !cache.uncache) {
    return cache;
  }
  var style = target.style, invertedScaleX = cache.scaleX < 0, px = "px", deg = "deg", cs = getComputedStyle(target), origin = _getComputedProperty(target, _transformOriginProp) || "0", x, y, z, scaleX, scaleY, rotation, rotationX, rotationY, skewX, skewY, perspective, xOrigin, yOrigin, matrix, angle, cos, sin, a, b, c, d, a12, a22, t1, t2, t3, a13, a23, a33, a42, a43, a32;
  x = y = z = rotation = rotationX = rotationY = skewX = skewY = perspective = 0;
  scaleX = scaleY = 1;
  cache.svg = !!(target.getCTM && _isSVG(target));
  if (cs.translate) {
    if (cs.translate !== "none" || cs.scale !== "none" || cs.rotate !== "none") {
      style[_transformProp] = (cs.translate !== "none" ? "translate3d(" + (cs.translate + " 0 0").split(" ").slice(0, 3).join(", ") + ") " : "") + (cs.rotate !== "none" ? "rotate(" + cs.rotate + ") " : "") + (cs.scale !== "none" ? "scale(" + cs.scale.split(" ").join(",") + ") " : "") + (cs[_transformProp] !== "none" ? cs[_transformProp] : "");
    }
    style.scale = style.rotate = style.translate = "none";
  }
  matrix = _getMatrix(target, cache.svg);
  if (cache.svg) {
    if (cache.uncache) {
      t2 = target.getBBox();
      origin = cache.xOrigin - t2.x + "px " + (cache.yOrigin - t2.y) + "px";
      t1 = "";
    } else {
      t1 = !uncache && target.getAttribute("data-svg-origin");
    }
    _applySVGOrigin(target, t1 || origin, !!t1 || cache.originIsAbsolute, cache.smooth !== false, matrix);
  }
  xOrigin = cache.xOrigin || 0;
  yOrigin = cache.yOrigin || 0;
  if (matrix !== _identity2DMatrix) {
    a = matrix[0];
    b = matrix[1];
    c = matrix[2];
    d = matrix[3];
    x = a12 = matrix[4];
    y = a22 = matrix[5];
    if (matrix.length === 6) {
      scaleX = Math.sqrt(a * a + b * b);
      scaleY = Math.sqrt(d * d + c * c);
      rotation = a || b ? _atan2(b, a) * _RAD2DEG : 0;
      skewX = c || d ? _atan2(c, d) * _RAD2DEG + rotation : 0;
      skewX && (scaleY *= Math.abs(Math.cos(skewX * _DEG2RAD)));
      if (cache.svg) {
        x -= xOrigin - (xOrigin * a + yOrigin * c);
        y -= yOrigin - (xOrigin * b + yOrigin * d);
      }
    } else {
      a32 = matrix[6];
      a42 = matrix[7];
      a13 = matrix[8];
      a23 = matrix[9];
      a33 = matrix[10];
      a43 = matrix[11];
      x = matrix[12];
      y = matrix[13];
      z = matrix[14];
      angle = _atan2(a32, a33);
      rotationX = angle * _RAD2DEG;
      if (angle) {
        cos = Math.cos(-angle);
        sin = Math.sin(-angle);
        t1 = a12 * cos + a13 * sin;
        t2 = a22 * cos + a23 * sin;
        t3 = a32 * cos + a33 * sin;
        a13 = a12 * -sin + a13 * cos;
        a23 = a22 * -sin + a23 * cos;
        a33 = a32 * -sin + a33 * cos;
        a43 = a42 * -sin + a43 * cos;
        a12 = t1;
        a22 = t2;
        a32 = t3;
      }
      angle = _atan2(-c, a33);
      rotationY = angle * _RAD2DEG;
      if (angle) {
        cos = Math.cos(-angle);
        sin = Math.sin(-angle);
        t1 = a * cos - a13 * sin;
        t2 = b * cos - a23 * sin;
        t3 = c * cos - a33 * sin;
        a43 = d * sin + a43 * cos;
        a = t1;
        b = t2;
        c = t3;
      }
      angle = _atan2(b, a);
      rotation = angle * _RAD2DEG;
      if (angle) {
        cos = Math.cos(angle);
        sin = Math.sin(angle);
        t1 = a * cos + b * sin;
        t2 = a12 * cos + a22 * sin;
        b = b * cos - a * sin;
        a22 = a22 * cos - a12 * sin;
        a = t1;
        a12 = t2;
      }
      if (rotationX && Math.abs(rotationX) + Math.abs(rotation) > 359.9) {
        rotationX = rotation = 0;
        rotationY = 180 - rotationY;
      }
      scaleX = _round(Math.sqrt(a * a + b * b + c * c));
      scaleY = _round(Math.sqrt(a22 * a22 + a32 * a32));
      angle = _atan2(a12, a22);
      skewX = Math.abs(angle) > 2e-4 ? angle * _RAD2DEG : 0;
      perspective = a43 ? 1 / (a43 < 0 ? -a43 : a43) : 0;
    }
    if (cache.svg) {
      t1 = target.getAttribute("transform");
      cache.forceCSS = target.setAttribute("transform", "") || !_isNullTransform(_getComputedProperty(target, _transformProp));
      t1 && target.setAttribute("transform", t1);
    }
  }
  if (Math.abs(skewX) > 90 && Math.abs(skewX) < 270) {
    if (invertedScaleX) {
      scaleX *= -1;
      skewX += rotation <= 0 ? 180 : -180;
      rotation += rotation <= 0 ? 180 : -180;
    } else {
      scaleY *= -1;
      skewX += skewX <= 0 ? 180 : -180;
    }
  }
  uncache = uncache || cache.uncache;
  cache.x = x - ((cache.xPercent = x && (!uncache && cache.xPercent || (Math.round(target.offsetWidth / 2) === Math.round(-x) ? -50 : 0))) ? target.offsetWidth * cache.xPercent / 100 : 0) + px;
  cache.y = y - ((cache.yPercent = y && (!uncache && cache.yPercent || (Math.round(target.offsetHeight / 2) === Math.round(-y) ? -50 : 0))) ? target.offsetHeight * cache.yPercent / 100 : 0) + px;
  cache.z = z + px;
  cache.scaleX = _round(scaleX);
  cache.scaleY = _round(scaleY);
  cache.rotation = _round(rotation) + deg;
  cache.rotationX = _round(rotationX) + deg;
  cache.rotationY = _round(rotationY) + deg;
  cache.skewX = skewX + deg;
  cache.skewY = skewY + deg;
  cache.transformPerspective = perspective + px;
  if (cache.zOrigin = parseFloat(origin.split(" ")[2]) || !uncache && cache.zOrigin || 0) {
    style[_transformOriginProp] = _firstTwoOnly(origin);
  }
  cache.xOffset = cache.yOffset = 0;
  cache.force3D = _config.force3D;
  cache.renderTransform = cache.svg ? _renderSVGTransforms : _supports3D ? _renderCSSTransforms : _renderNon3DTransforms;
  cache.uncache = 0;
  return cache;
};
var _firstTwoOnly = function _firstTwoOnly2(value) {
  return (value = value.split(" "))[0] + " " + value[1];
};
var _addPxTranslate = function _addPxTranslate2(target, start, value) {
  var unit = getUnit(start);
  return _round(parseFloat(start) + parseFloat(_convertToUnit(target, "x", value + "px", unit))) + unit;
};
var _renderNon3DTransforms = function _renderNon3DTransforms2(ratio, cache) {
  cache.z = "0px";
  cache.rotationY = cache.rotationX = "0deg";
  cache.force3D = 0;
  _renderCSSTransforms(ratio, cache);
};
var _zeroDeg = "0deg";
var _zeroPx = "0px";
var _endParenthesis = ") ";
var _renderCSSTransforms = function _renderCSSTransforms2(ratio, cache) {
  var _ref = cache || this, xPercent = _ref.xPercent, yPercent = _ref.yPercent, x = _ref.x, y = _ref.y, z = _ref.z, rotation = _ref.rotation, rotationY = _ref.rotationY, rotationX = _ref.rotationX, skewX = _ref.skewX, skewY = _ref.skewY, scaleX = _ref.scaleX, scaleY = _ref.scaleY, transformPerspective = _ref.transformPerspective, force3D = _ref.force3D, target = _ref.target, zOrigin = _ref.zOrigin, transforms = "", use3D = force3D === "auto" && ratio && ratio !== 1 || force3D === true;
  if (zOrigin && (rotationX !== _zeroDeg || rotationY !== _zeroDeg)) {
    var angle = parseFloat(rotationY) * _DEG2RAD, a13 = Math.sin(angle), a33 = Math.cos(angle), cos;
    angle = parseFloat(rotationX) * _DEG2RAD;
    cos = Math.cos(angle);
    x = _addPxTranslate(target, x, a13 * cos * -zOrigin);
    y = _addPxTranslate(target, y, -Math.sin(angle) * -zOrigin);
    z = _addPxTranslate(target, z, a33 * cos * -zOrigin + zOrigin);
  }
  if (transformPerspective !== _zeroPx) {
    transforms += "perspective(" + transformPerspective + _endParenthesis;
  }
  if (xPercent || yPercent) {
    transforms += "translate(" + xPercent + "%, " + yPercent + "%) ";
  }
  if (use3D || x !== _zeroPx || y !== _zeroPx || z !== _zeroPx) {
    transforms += z !== _zeroPx || use3D ? "translate3d(" + x + ", " + y + ", " + z + ") " : "translate(" + x + ", " + y + _endParenthesis;
  }
  if (rotation !== _zeroDeg) {
    transforms += "rotate(" + rotation + _endParenthesis;
  }
  if (rotationY !== _zeroDeg) {
    transforms += "rotateY(" + rotationY + _endParenthesis;
  }
  if (rotationX !== _zeroDeg) {
    transforms += "rotateX(" + rotationX + _endParenthesis;
  }
  if (skewX !== _zeroDeg || skewY !== _zeroDeg) {
    transforms += "skew(" + skewX + ", " + skewY + _endParenthesis;
  }
  if (scaleX !== 1 || scaleY !== 1) {
    transforms += "scale(" + scaleX + ", " + scaleY + _endParenthesis;
  }
  target.style[_transformProp] = transforms || "translate(0, 0)";
};
var _renderSVGTransforms = function _renderSVGTransforms2(ratio, cache) {
  var _ref2 = cache || this, xPercent = _ref2.xPercent, yPercent = _ref2.yPercent, x = _ref2.x, y = _ref2.y, rotation = _ref2.rotation, skewX = _ref2.skewX, skewY = _ref2.skewY, scaleX = _ref2.scaleX, scaleY = _ref2.scaleY, target = _ref2.target, xOrigin = _ref2.xOrigin, yOrigin = _ref2.yOrigin, xOffset = _ref2.xOffset, yOffset = _ref2.yOffset, forceCSS = _ref2.forceCSS, tx = parseFloat(x), ty = parseFloat(y), a11, a21, a12, a22, temp;
  rotation = parseFloat(rotation);
  skewX = parseFloat(skewX);
  skewY = parseFloat(skewY);
  if (skewY) {
    skewY = parseFloat(skewY);
    skewX += skewY;
    rotation += skewY;
  }
  if (rotation || skewX) {
    rotation *= _DEG2RAD;
    skewX *= _DEG2RAD;
    a11 = Math.cos(rotation) * scaleX;
    a21 = Math.sin(rotation) * scaleX;
    a12 = Math.sin(rotation - skewX) * -scaleY;
    a22 = Math.cos(rotation - skewX) * scaleY;
    if (skewX) {
      skewY *= _DEG2RAD;
      temp = Math.tan(skewX - skewY);
      temp = Math.sqrt(1 + temp * temp);
      a12 *= temp;
      a22 *= temp;
      if (skewY) {
        temp = Math.tan(skewY);
        temp = Math.sqrt(1 + temp * temp);
        a11 *= temp;
        a21 *= temp;
      }
    }
    a11 = _round(a11);
    a21 = _round(a21);
    a12 = _round(a12);
    a22 = _round(a22);
  } else {
    a11 = scaleX;
    a22 = scaleY;
    a21 = a12 = 0;
  }
  if (tx && !~(x + "").indexOf("px") || ty && !~(y + "").indexOf("px")) {
    tx = _convertToUnit(target, "x", x, "px");
    ty = _convertToUnit(target, "y", y, "px");
  }
  if (xOrigin || yOrigin || xOffset || yOffset) {
    tx = _round(tx + xOrigin - (xOrigin * a11 + yOrigin * a12) + xOffset);
    ty = _round(ty + yOrigin - (xOrigin * a21 + yOrigin * a22) + yOffset);
  }
  if (xPercent || yPercent) {
    temp = target.getBBox();
    tx = _round(tx + xPercent / 100 * temp.width);
    ty = _round(ty + yPercent / 100 * temp.height);
  }
  temp = "matrix(" + a11 + "," + a21 + "," + a12 + "," + a22 + "," + tx + "," + ty + ")";
  target.setAttribute("transform", temp);
  forceCSS && (target.style[_transformProp] = temp);
};
var _addRotationalPropTween = function _addRotationalPropTween2(plugin, target, property, startNum, endValue) {
  var cap = 360, isString = _isString(endValue), endNum = parseFloat(endValue) * (isString && ~endValue.indexOf("rad") ? _RAD2DEG : 1), change = endNum - startNum, finalValue = startNum + change + "deg", direction, pt;
  if (isString) {
    direction = endValue.split("_")[1];
    if (direction === "short") {
      change %= cap;
      if (change !== change % (cap / 2)) {
        change += change < 0 ? cap : -cap;
      }
    }
    if (direction === "cw" && change < 0) {
      change = (change + cap * _bigNum2) % cap - ~~(change / cap) * cap;
    } else if (direction === "ccw" && change > 0) {
      change = (change - cap * _bigNum2) % cap - ~~(change / cap) * cap;
    }
  }
  plugin._pt = pt = new PropTween(plugin._pt, target, property, startNum, change, _renderPropWithEnd);
  pt.e = finalValue;
  pt.u = "deg";
  plugin._props.push(property);
  return pt;
};
var _assign = function _assign2(target, source) {
  for (var p in source) {
    target[p] = source[p];
  }
  return target;
};
var _addRawTransformPTs = function _addRawTransformPTs2(plugin, transforms, target) {
  var startCache = _assign({}, target._gsap), exclude = "perspective,force3D,transformOrigin,svgOrigin", style = target.style, endCache, p, startValue, endValue, startNum, endNum, startUnit, endUnit;
  if (startCache.svg) {
    startValue = target.getAttribute("transform");
    target.setAttribute("transform", "");
    style[_transformProp] = transforms;
    endCache = _parseTransform(target, 1);
    _removeProperty(target, _transformProp);
    target.setAttribute("transform", startValue);
  } else {
    startValue = getComputedStyle(target)[_transformProp];
    style[_transformProp] = transforms;
    endCache = _parseTransform(target, 1);
    style[_transformProp] = startValue;
  }
  for (p in _transformProps) {
    startValue = startCache[p];
    endValue = endCache[p];
    if (startValue !== endValue && exclude.indexOf(p) < 0) {
      startUnit = getUnit(startValue);
      endUnit = getUnit(endValue);
      startNum = startUnit !== endUnit ? _convertToUnit(target, p, startValue, endUnit) : parseFloat(startValue);
      endNum = parseFloat(endValue);
      plugin._pt = new PropTween(plugin._pt, endCache, p, startNum, endNum - startNum, _renderCSSProp);
      plugin._pt.u = endUnit || 0;
      plugin._props.push(p);
    }
  }
  _assign(endCache, startCache);
};
_forEachName("padding,margin,Width,Radius", function(name, index) {
  var t = "Top", r = "Right", b = "Bottom", l = "Left", props = (index < 3 ? [t, r, b, l] : [t + l, t + r, b + r, b + l]).map(function(side) {
    return index < 2 ? name + side : "border" + side + name;
  });
  _specialProps[index > 1 ? "border" + name : name] = function(plugin, target, property, endValue, tween) {
    var a, vars;
    if (arguments.length < 4) {
      a = props.map(function(prop) {
        return _get(plugin, prop, property);
      });
      vars = a.join(" ");
      return vars.split(a[0]).length === 5 ? a[0] : vars;
    }
    a = (endValue + "").split(" ");
    vars = {};
    props.forEach(function(prop, i) {
      return vars[prop] = a[i] = a[i] || a[(i - 1) / 2 | 0];
    });
    plugin.init(target, vars, tween);
  };
});
var CSSPlugin = {
  name: "css",
  register: _initCore,
  targetTest: function targetTest(target) {
    return target.style && target.nodeType;
  },
  init: function init3(target, vars, tween, index, targets) {
    var props = this._props, style = target.style, startAt = tween.vars.startAt, startValue, endValue, endNum, startNum, type, specialProp, p, startUnit, endUnit, relative, isTransformRelated, transformPropTween, cache, smooth, hasPriority, inlineProps, finalTransformValue;
    _pluginInitted || _initCore();
    this.styles = this.styles || _getStyleSaver(target);
    inlineProps = this.styles.props;
    this.tween = tween;
    for (p in vars) {
      if (p === "autoRound") {
        continue;
      }
      endValue = vars[p];
      if (_plugins[p] && _checkPlugin(p, vars, tween, index, target, targets)) {
        continue;
      }
      type = typeof endValue;
      specialProp = _specialProps[p];
      if (type === "function") {
        endValue = endValue.call(tween, index, target, targets);
        type = typeof endValue;
      }
      if (type === "string" && ~endValue.indexOf("random(")) {
        endValue = _replaceRandom(endValue);
      }
      if (specialProp) {
        specialProp(this, target, p, endValue, tween) && (hasPriority = 1);
      } else if (p.substr(0, 2) === "--") {
        startValue = (getComputedStyle(target).getPropertyValue(p) + "").trim();
        endValue += "";
        _colorExp.lastIndex = 0;
        if (!_colorExp.test(startValue)) {
          startUnit = getUnit(startValue);
          endUnit = getUnit(endValue);
          endUnit ? startUnit !== endUnit && (startValue = _convertToUnit(target, p, startValue, endUnit) + endUnit) : startUnit && (endValue += startUnit);
        }
        this.add(style, "setProperty", startValue, endValue, index, targets, 0, 0, p);
        props.push(p);
        inlineProps.push(p, 0, style[p]);
      } else if (type !== "undefined") {
        if (startAt && p in startAt) {
          startValue = typeof startAt[p] === "function" ? startAt[p].call(tween, index, target, targets) : startAt[p];
          _isString(startValue) && ~startValue.indexOf("random(") && (startValue = _replaceRandom(startValue));
          getUnit(startValue + "") || startValue === "auto" || (startValue += _config.units[p] || getUnit(_get(target, p)) || "");
          (startValue + "").charAt(1) === "=" && (startValue = _get(target, p));
        } else {
          startValue = _get(target, p);
        }
        startNum = parseFloat(startValue);
        relative = type === "string" && endValue.charAt(1) === "=" && endValue.substr(0, 2);
        relative && (endValue = endValue.substr(2));
        endNum = parseFloat(endValue);
        if (p in _propertyAliases) {
          if (p === "autoAlpha") {
            if (startNum === 1 && _get(target, "visibility") === "hidden" && endNum) {
              startNum = 0;
            }
            inlineProps.push("visibility", 0, style.visibility);
            _addNonTweeningPT(this, style, "visibility", startNum ? "inherit" : "hidden", endNum ? "inherit" : "hidden", !endNum);
          }
          if (p !== "scale" && p !== "transform") {
            p = _propertyAliases[p];
            ~p.indexOf(",") && (p = p.split(",")[0]);
          }
        }
        isTransformRelated = p in _transformProps;
        if (isTransformRelated) {
          this.styles.save(p);
          finalTransformValue = endValue;
          if (type === "string" && endValue.substring(0, 6) === "var(--") {
            endValue = _getComputedProperty(target, endValue.substring(4, endValue.indexOf(")")));
            if (endValue.substring(0, 5) === "calc(") {
              var origPerspective = target.style.perspective;
              target.style.perspective = endValue;
              endValue = _getComputedProperty(target, "perspective");
              origPerspective ? target.style.perspective = origPerspective : _removeProperty(target, "perspective");
            }
            endNum = parseFloat(endValue);
          }
          if (!transformPropTween) {
            cache = target._gsap;
            cache.renderTransform && !vars.parseTransform || _parseTransform(target, vars.parseTransform);
            smooth = vars.smoothOrigin !== false && cache.smooth;
            transformPropTween = this._pt = new PropTween(this._pt, style, _transformProp, 0, 1, cache.renderTransform, cache, 0, -1);
            transformPropTween.dep = 1;
          }
          if (p === "scale") {
            this._pt = new PropTween(this._pt, cache, "scaleY", cache.scaleY, (relative ? _parseRelative(cache.scaleY, relative + endNum) : endNum) - cache.scaleY || 0, _renderCSSProp);
            this._pt.u = 0;
            props.push("scaleY", p);
            p += "X";
          } else if (p === "transformOrigin") {
            inlineProps.push(_transformOriginProp, 0, style[_transformOriginProp]);
            endValue = _convertKeywordsToPercentages(endValue);
            if (cache.svg) {
              _applySVGOrigin(target, endValue, 0, smooth, 0, this);
            } else {
              endUnit = parseFloat(endValue.split(" ")[2]) || 0;
              endUnit !== cache.zOrigin && _addNonTweeningPT(this, cache, "zOrigin", cache.zOrigin, endUnit);
              _addNonTweeningPT(this, style, p, _firstTwoOnly(startValue), _firstTwoOnly(endValue));
            }
            continue;
          } else if (p === "svgOrigin") {
            _applySVGOrigin(target, endValue, 1, smooth, 0, this);
            continue;
          } else if (p in _rotationalProperties) {
            _addRotationalPropTween(this, cache, p, startNum, relative ? _parseRelative(startNum, relative + endValue) : endValue);
            continue;
          } else if (p === "smoothOrigin") {
            _addNonTweeningPT(this, cache, "smooth", cache.smooth, endValue);
            continue;
          } else if (p === "force3D") {
            cache[p] = endValue;
            continue;
          } else if (p === "transform") {
            _addRawTransformPTs(this, endValue, target);
            continue;
          }
        } else if (!(p in style)) {
          p = _checkPropPrefix(p) || p;
        }
        if (isTransformRelated || (endNum || endNum === 0) && (startNum || startNum === 0) && !_complexExp.test(endValue) && p in style) {
          startUnit = (startValue + "").substr((startNum + "").length);
          endNum || (endNum = 0);
          endUnit = getUnit(endValue) || (p in _config.units ? _config.units[p] : startUnit);
          startUnit !== endUnit && (startNum = _convertToUnit(target, p, startValue, endUnit));
          this._pt = new PropTween(this._pt, isTransformRelated ? cache : style, p, startNum, (relative ? _parseRelative(startNum, relative + endNum) : endNum) - startNum, !isTransformRelated && (endUnit === "px" || p === "zIndex") && vars.autoRound !== false ? _renderRoundedCSSProp : _renderCSSProp);
          this._pt.u = endUnit || 0;
          if (isTransformRelated && finalTransformValue !== endValue) {
            this._pt.b = startValue;
            this._pt.e = finalTransformValue;
            this._pt.r = _renderCSSPropWithBeginningAndEnd;
          } else if (startUnit !== endUnit && endUnit !== "%") {
            this._pt.b = startValue;
            this._pt.r = _renderCSSPropWithBeginning;
          }
        } else if (!(p in style)) {
          if (p in target) {
            this.add(target, p, startValue || target[p], relative ? relative + endValue : endValue, index, targets);
          } else if (p !== "parseTransform") {
            _missingPlugin(p, endValue);
            continue;
          }
        } else {
          _tweenComplexCSSString.call(this, target, p, startValue, relative ? relative + endValue : endValue);
        }
        isTransformRelated || (p in style ? inlineProps.push(p, 0, style[p]) : typeof target[p] === "function" ? inlineProps.push(p, 2, target[p]()) : inlineProps.push(p, 1, startValue || target[p]));
        props.push(p);
      }
    }
    hasPriority && _sortPropTweensByPriority(this);
  },
  render: function render2(ratio, data) {
    if (data.tween._time || !_reverting2()) {
      var pt = data._pt;
      while (pt) {
        pt.r(ratio, pt.d);
        pt = pt._next;
      }
    } else {
      data.styles.revert();
    }
  },
  get: _get,
  aliases: _propertyAliases,
  getSetter: function getSetter(target, property, plugin) {
    var p = _propertyAliases[property];
    p && p.indexOf(",") < 0 && (property = p);
    return property in _transformProps && property !== _transformOriginProp && (target._gsap.x || _get(target, "x")) ? plugin && _recentSetterPlugin === plugin ? property === "scale" ? _setterScale : _setterTransform : (_recentSetterPlugin = plugin || {}) && (property === "scale" ? _setterScaleWithRender : _setterTransformWithRender) : target.style && !_isUndefined(target.style[property]) ? _setterCSSStyle : ~property.indexOf("-") ? _setterCSSProp : _getSetter(target, property);
  },
  core: {
    _removeProperty,
    _getMatrix
  }
};
gsap.utils.checkPrefix = _checkPropPrefix;
gsap.core.getStyleSaver = _getStyleSaver;
(function(positionAndScale, rotation, others, aliases) {
  var all = _forEachName(positionAndScale + "," + rotation + "," + others, function(name) {
    _transformProps[name] = 1;
  });
  _forEachName(rotation, function(name) {
    _config.units[name] = "deg";
    _rotationalProperties[name] = 1;
  });
  _propertyAliases[all[13]] = positionAndScale + "," + rotation;
  _forEachName(aliases, function(name) {
    var split = name.split(":");
    _propertyAliases[split[1]] = all[split[0]];
  });
})("x,y,z,scale,scaleX,scaleY,xPercent,yPercent", "rotation,rotationX,rotationY,skewX,skewY", "transform,transformOrigin,svgOrigin,force3D,smoothOrigin,transformPerspective", "0:translateX,1:translateY,2:translateZ,8:rotate,8:rotationZ,8:rotateZ,9:rotateX,10:rotateY");
_forEachName("x,y,z,top,right,bottom,left,width,height,fontSize,padding,margin,perspective", function(name) {
  _config.units[name] = "px";
});
gsap.registerPlugin(CSSPlugin);

// node_modules/gsap/index.js
var gsapWithCSS = gsap.registerPlugin(CSSPlugin) || gsap;
var TweenMaxWithCSS = gsapWithCSS.core.Tween;

// node_modules/gsap/Observer.js
function _defineProperties(target, props) {
  for (var i = 0; i < props.length; i++) {
    var descriptor = props[i];
    descriptor.enumerable = descriptor.enumerable || false;
    descriptor.configurable = true;
    if ("value" in descriptor) descriptor.writable = true;
    Object.defineProperty(target, descriptor.key, descriptor);
  }
}
function _createClass(Constructor, protoProps, staticProps) {
  if (protoProps) _defineProperties(Constructor.prototype, protoProps);
  if (staticProps) _defineProperties(Constructor, staticProps);
  return Constructor;
}
var gsap2;
var _coreInitted2;
var _clamp3;
var _win3;
var _doc3;
var _docEl;
var _body;
var _isTouch;
var _pointerType;
var ScrollTrigger;
var _root;
var _normalizer;
var _eventTypes;
var _context2;
var _getGSAP = function _getGSAP2() {
  return gsap2 || typeof window !== "undefined" && (gsap2 = window.gsap) && gsap2.registerPlugin && gsap2;
};
var _startup = 1;
var _observers = [];
var _scrollers = [];
var _proxies = [];
var _getTime = Date.now;
var _bridge = function _bridge2(name, value) {
  return value;
};
var _integrate = function _integrate2() {
  var core = ScrollTrigger.core, data = core.bridge || {}, scrollers = core._scrollers, proxies = core._proxies;
  scrollers.push.apply(scrollers, _scrollers);
  proxies.push.apply(proxies, _proxies);
  _scrollers = scrollers;
  _proxies = proxies;
  _bridge = function _bridge3(name, value) {
    return data[name](value);
  };
};
var _getProxyProp = function _getProxyProp2(element, property) {
  return ~_proxies.indexOf(element) && _proxies[_proxies.indexOf(element) + 1][property];
};
var _isViewport = function _isViewport2(el) {
  return !!~_root.indexOf(el);
};
var _addListener = function _addListener2(element, type, func, passive, capture) {
  return element.addEventListener(type, func, {
    passive: passive !== false,
    capture: !!capture
  });
};
var _removeListener = function _removeListener2(element, type, func, capture) {
  return element.removeEventListener(type, func, !!capture);
};
var _scrollLeft = "scrollLeft";
var _scrollTop = "scrollTop";
var _onScroll = function _onScroll2() {
  return _normalizer && _normalizer.isPressed || _scrollers.cache++;
};
var _scrollCacheFunc = function _scrollCacheFunc2(f, doNotCache) {
  var cachingFunc = function cachingFunc2(value) {
    if (value || value === 0) {
      _startup && (_win3.history.scrollRestoration = "manual");
      var isNormalizing = _normalizer && _normalizer.isPressed;
      value = cachingFunc2.v = Math.round(value) || (_normalizer && _normalizer.iOS ? 1 : 0);
      f(value);
      cachingFunc2.cacheID = _scrollers.cache;
      isNormalizing && _bridge("ss", value);
    } else if (doNotCache || _scrollers.cache !== cachingFunc2.cacheID || _bridge("ref")) {
      cachingFunc2.cacheID = _scrollers.cache;
      cachingFunc2.v = f();
    }
    return cachingFunc2.v + cachingFunc2.offset;
  };
  cachingFunc.offset = 0;
  return f && cachingFunc;
};
var _horizontal = {
  s: _scrollLeft,
  p: "left",
  p2: "Left",
  os: "right",
  os2: "Right",
  d: "width",
  d2: "Width",
  a: "x",
  sc: _scrollCacheFunc(function(value) {
    return arguments.length ? _win3.scrollTo(value, _vertical.sc()) : _win3.pageXOffset || _doc3[_scrollLeft] || _docEl[_scrollLeft] || _body[_scrollLeft] || 0;
  })
};
var _vertical = {
  s: _scrollTop,
  p: "top",
  p2: "Top",
  os: "bottom",
  os2: "Bottom",
  d: "height",
  d2: "Height",
  a: "y",
  op: _horizontal,
  sc: _scrollCacheFunc(function(value) {
    return arguments.length ? _win3.scrollTo(_horizontal.sc(), value) : _win3.pageYOffset || _doc3[_scrollTop] || _docEl[_scrollTop] || _body[_scrollTop] || 0;
  })
};
var _getTarget = function _getTarget2(t, self) {
  return (self && self._ctx && self._ctx.selector || gsap2.utils.toArray)(t)[0] || (typeof t === "string" && gsap2.config().nullTargetWarn !== false ? console.warn("Element not found:", t) : null);
};
var _isWithin = function _isWithin2(element, list) {
  var i = list.length;
  while (i--) {
    if (list[i] === element || list[i].contains(element)) {
      return true;
    }
  }
  return false;
};
var _getScrollFunc = function _getScrollFunc2(element, _ref) {
  var s = _ref.s, sc = _ref.sc;
  _isViewport(element) && (element = _doc3.scrollingElement || _docEl);
  var i = _scrollers.indexOf(element), offset = sc === _vertical.sc ? 1 : 2;
  !~i && (i = _scrollers.push(element) - 1);
  _scrollers[i + offset] || _addListener(element, "scroll", _onScroll);
  var prev = _scrollers[i + offset], func = prev || (_scrollers[i + offset] = _scrollCacheFunc(_getProxyProp(element, s), true) || (_isViewport(element) ? sc : _scrollCacheFunc(function(value) {
    return arguments.length ? element[s] = value : element[s];
  })));
  func.target = element;
  prev || (func.smooth = gsap2.getProperty(element, "scrollBehavior") === "smooth");
  return func;
};
var _getVelocityProp = function _getVelocityProp2(value, minTimeRefresh, useDelta) {
  var v1 = value, v2 = value, t1 = _getTime(), t2 = t1, min = minTimeRefresh || 50, dropToZeroTime = Math.max(500, min * 3), update = function update2(value2, force) {
    var t = _getTime();
    if (force || t - t1 > min) {
      v2 = v1;
      v1 = value2;
      t2 = t1;
      t1 = t;
    } else if (useDelta) {
      v1 += value2;
    } else {
      v1 = v2 + (value2 - v2) / (t - t2) * (t1 - t2);
    }
  }, reset = function reset2() {
    v2 = v1 = useDelta ? 0 : v1;
    t2 = t1 = 0;
  }, getVelocity = function getVelocity2(latestValue) {
    var tOld = t2, vOld = v2, t = _getTime();
    (latestValue || latestValue === 0) && latestValue !== v1 && update(latestValue);
    return t1 === t2 || t - t2 > dropToZeroTime ? 0 : (v1 + (useDelta ? vOld : -vOld)) / ((useDelta ? t : t1) - tOld) * 1e3;
  };
  return {
    update,
    reset,
    getVelocity
  };
};
var _getEvent = function _getEvent2(e, preventDefault) {
  preventDefault && !e._gsapAllow && e.preventDefault();
  return e.changedTouches ? e.changedTouches[0] : e;
};
var _getAbsoluteMax = function _getAbsoluteMax2(a) {
  var max = Math.max.apply(Math, a), min = Math.min.apply(Math, a);
  return Math.abs(max) >= Math.abs(min) ? max : min;
};
var _setScrollTrigger = function _setScrollTrigger2() {
  ScrollTrigger = gsap2.core.globals().ScrollTrigger;
  ScrollTrigger && ScrollTrigger.core && _integrate();
};
var _initCore3 = function _initCore4(core) {
  gsap2 = core || _getGSAP();
  if (!_coreInitted2 && gsap2 && typeof document !== "undefined" && document.body) {
    _win3 = window;
    _doc3 = document;
    _docEl = _doc3.documentElement;
    _body = _doc3.body;
    _root = [_win3, _doc3, _docEl, _body];
    _clamp3 = gsap2.utils.clamp;
    _context2 = gsap2.core.context || function() {
    };
    _pointerType = "onpointerenter" in _body ? "pointer" : "mouse";
    _isTouch = Observer.isTouch = _win3.matchMedia && _win3.matchMedia("(hover: none), (pointer: coarse)").matches ? 1 : "ontouchstart" in _win3 || navigator.maxTouchPoints > 0 || navigator.msMaxTouchPoints > 0 ? 2 : 0;
    _eventTypes = Observer.eventTypes = ("ontouchstart" in _docEl ? "touchstart,touchmove,touchcancel,touchend" : !("onpointerdown" in _docEl) ? "mousedown,mousemove,mouseup,mouseup" : "pointerdown,pointermove,pointercancel,pointerup").split(",");
    setTimeout(function() {
      return _startup = 0;
    }, 500);
    _setScrollTrigger();
    _coreInitted2 = 1;
  }
  return _coreInitted2;
};
_horizontal.op = _vertical;
_scrollers.cache = 0;
var Observer = /* @__PURE__ */ function() {
  function Observer2(vars) {
    this.init(vars);
  }
  var _proto = Observer2.prototype;
  _proto.init = function init4(vars) {
    _coreInitted2 || _initCore3(gsap2) || console.warn("Please gsap.registerPlugin(Observer)");
    ScrollTrigger || _setScrollTrigger();
    var tolerance = vars.tolerance, dragMinimum = vars.dragMinimum, type = vars.type, target = vars.target, lineHeight = vars.lineHeight, debounce = vars.debounce, preventDefault = vars.preventDefault, onStop = vars.onStop, onStopDelay = vars.onStopDelay, ignore = vars.ignore, wheelSpeed = vars.wheelSpeed, event = vars.event, onDragStart = vars.onDragStart, onDragEnd = vars.onDragEnd, onDrag = vars.onDrag, onPress = vars.onPress, onRelease = vars.onRelease, onRight = vars.onRight, onLeft = vars.onLeft, onUp = vars.onUp, onDown = vars.onDown, onChangeX = vars.onChangeX, onChangeY = vars.onChangeY, onChange = vars.onChange, onToggleX = vars.onToggleX, onToggleY = vars.onToggleY, onHover = vars.onHover, onHoverEnd = vars.onHoverEnd, onMove = vars.onMove, ignoreCheck = vars.ignoreCheck, isNormalizer = vars.isNormalizer, onGestureStart = vars.onGestureStart, onGestureEnd = vars.onGestureEnd, onWheel = vars.onWheel, onEnable = vars.onEnable, onDisable = vars.onDisable, onClick = vars.onClick, scrollSpeed = vars.scrollSpeed, capture = vars.capture, allowClicks = vars.allowClicks, lockAxis = vars.lockAxis, onLockAxis = vars.onLockAxis;
    this.target = target = _getTarget(target) || _docEl;
    this.vars = vars;
    ignore && (ignore = gsap2.utils.toArray(ignore));
    tolerance = tolerance || 1e-9;
    dragMinimum = dragMinimum || 0;
    wheelSpeed = wheelSpeed || 1;
    scrollSpeed = scrollSpeed || 1;
    type = type || "wheel,touch,pointer";
    debounce = debounce !== false;
    lineHeight || (lineHeight = parseFloat(_win3.getComputedStyle(_body).lineHeight) || 22);
    var id, onStopDelayedCall, dragged, moved, wheeled, locked, axis, self = this, prevDeltaX = 0, prevDeltaY = 0, passive = vars.passive || !preventDefault && vars.passive !== false, scrollFuncX = _getScrollFunc(target, _horizontal), scrollFuncY = _getScrollFunc(target, _vertical), scrollX = scrollFuncX(), scrollY = scrollFuncY(), limitToTouch = ~type.indexOf("touch") && !~type.indexOf("pointer") && _eventTypes[0] === "pointerdown", isViewport = _isViewport(target), ownerDoc = target.ownerDocument || _doc3, deltaX = [0, 0, 0], deltaY = [0, 0, 0], onClickTime = 0, clickCapture = function clickCapture2() {
      return onClickTime = _getTime();
    }, _ignoreCheck = function _ignoreCheck2(e, isPointerOrTouch) {
      return (self.event = e) && ignore && _isWithin(e.target, ignore) || isPointerOrTouch && limitToTouch && e.pointerType !== "touch" || ignoreCheck && ignoreCheck(e, isPointerOrTouch);
    }, onStopFunc = function onStopFunc2() {
      self._vx.reset();
      self._vy.reset();
      onStopDelayedCall.pause();
      onStop && onStop(self);
    }, update = function update2() {
      var dx = self.deltaX = _getAbsoluteMax(deltaX), dy = self.deltaY = _getAbsoluteMax(deltaY), changedX = Math.abs(dx) >= tolerance, changedY = Math.abs(dy) >= tolerance;
      onChange && (changedX || changedY) && onChange(self, dx, dy, deltaX, deltaY);
      if (changedX) {
        onRight && self.deltaX > 0 && onRight(self);
        onLeft && self.deltaX < 0 && onLeft(self);
        onChangeX && onChangeX(self);
        onToggleX && self.deltaX < 0 !== prevDeltaX < 0 && onToggleX(self);
        prevDeltaX = self.deltaX;
        deltaX[0] = deltaX[1] = deltaX[2] = 0;
      }
      if (changedY) {
        onDown && self.deltaY > 0 && onDown(self);
        onUp && self.deltaY < 0 && onUp(self);
        onChangeY && onChangeY(self);
        onToggleY && self.deltaY < 0 !== prevDeltaY < 0 && onToggleY(self);
        prevDeltaY = self.deltaY;
        deltaY[0] = deltaY[1] = deltaY[2] = 0;
      }
      if (moved || dragged) {
        onMove && onMove(self);
        if (dragged) {
          onDragStart && dragged === 1 && onDragStart(self);
          onDrag && onDrag(self);
          dragged = 0;
        }
        moved = false;
      }
      locked && !(locked = false) && onLockAxis && onLockAxis(self);
      if (wheeled) {
        onWheel(self);
        wheeled = false;
      }
      id = 0;
    }, onDelta = function onDelta2(x, y, index) {
      deltaX[index] += x;
      deltaY[index] += y;
      self._vx.update(x);
      self._vy.update(y);
      debounce ? id || (id = requestAnimationFrame(update)) : update();
    }, onTouchOrPointerDelta = function onTouchOrPointerDelta2(x, y) {
      if (lockAxis && !axis) {
        self.axis = axis = Math.abs(x) > Math.abs(y) ? "x" : "y";
        locked = true;
      }
      if (axis !== "y") {
        deltaX[2] += x;
        self._vx.update(x, true);
      }
      if (axis !== "x") {
        deltaY[2] += y;
        self._vy.update(y, true);
      }
      debounce ? id || (id = requestAnimationFrame(update)) : update();
    }, _onDrag = function _onDrag2(e) {
      if (_ignoreCheck(e, 1)) {
        return;
      }
      e = _getEvent(e, preventDefault);
      var x = e.clientX, y = e.clientY, dx = x - self.x, dy = y - self.y, isDragging = self.isDragging;
      self.x = x;
      self.y = y;
      if (isDragging || (dx || dy) && (Math.abs(self.startX - x) >= dragMinimum || Math.abs(self.startY - y) >= dragMinimum)) {
        dragged || (dragged = isDragging ? 2 : 1);
        isDragging || (self.isDragging = true);
        onTouchOrPointerDelta(dx, dy);
      }
    }, _onPress = self.onPress = function(e) {
      if (_ignoreCheck(e, 1) || e && e.button) {
        return;
      }
      self.axis = axis = null;
      onStopDelayedCall.pause();
      self.isPressed = true;
      e = _getEvent(e);
      prevDeltaX = prevDeltaY = 0;
      self.startX = self.x = e.clientX;
      self.startY = self.y = e.clientY;
      self._vx.reset();
      self._vy.reset();
      _addListener(isNormalizer ? target : ownerDoc, _eventTypes[1], _onDrag, passive, true);
      self.deltaX = self.deltaY = 0;
      onPress && onPress(self);
    }, _onRelease = self.onRelease = function(e) {
      if (_ignoreCheck(e, 1)) {
        return;
      }
      _removeListener(isNormalizer ? target : ownerDoc, _eventTypes[1], _onDrag, true);
      var isTrackingDrag = !isNaN(self.y - self.startY), wasDragging = self.isDragging, isDragNotClick = wasDragging && (Math.abs(self.x - self.startX) > 3 || Math.abs(self.y - self.startY) > 3), eventData = _getEvent(e);
      if (!isDragNotClick && isTrackingDrag) {
        self._vx.reset();
        self._vy.reset();
        if (preventDefault && allowClicks) {
          gsap2.delayedCall(0.08, function() {
            if (_getTime() - onClickTime > 300 && !e.defaultPrevented) {
              if (e.target.click) {
                e.target.click();
              } else if (ownerDoc.createEvent) {
                var syntheticEvent = ownerDoc.createEvent("MouseEvents");
                syntheticEvent.initMouseEvent("click", true, true, _win3, 1, eventData.screenX, eventData.screenY, eventData.clientX, eventData.clientY, false, false, false, false, 0, null);
                e.target.dispatchEvent(syntheticEvent);
              }
            }
          });
        }
      }
      self.isDragging = self.isGesturing = self.isPressed = false;
      onStop && wasDragging && !isNormalizer && onStopDelayedCall.restart(true);
      dragged && update();
      onDragEnd && wasDragging && onDragEnd(self);
      onRelease && onRelease(self, isDragNotClick);
    }, _onGestureStart = function _onGestureStart2(e) {
      return e.touches && e.touches.length > 1 && (self.isGesturing = true) && onGestureStart(e, self.isDragging);
    }, _onGestureEnd = function _onGestureEnd2() {
      return (self.isGesturing = false) || onGestureEnd(self);
    }, onScroll = function onScroll2(e) {
      if (_ignoreCheck(e)) {
        return;
      }
      var x = scrollFuncX(), y = scrollFuncY();
      onDelta((x - scrollX) * scrollSpeed, (y - scrollY) * scrollSpeed, 1);
      scrollX = x;
      scrollY = y;
      onStop && onStopDelayedCall.restart(true);
    }, _onWheel = function _onWheel2(e) {
      if (_ignoreCheck(e)) {
        return;
      }
      e = _getEvent(e, preventDefault);
      onWheel && (wheeled = true);
      var multiplier = (e.deltaMode === 1 ? lineHeight : e.deltaMode === 2 ? _win3.innerHeight : 1) * wheelSpeed;
      onDelta(e.deltaX * multiplier, e.deltaY * multiplier, 0);
      onStop && !isNormalizer && onStopDelayedCall.restart(true);
    }, _onMove = function _onMove2(e) {
      if (_ignoreCheck(e)) {
        return;
      }
      var x = e.clientX, y = e.clientY, dx = x - self.x, dy = y - self.y;
      self.x = x;
      self.y = y;
      moved = true;
      onStop && onStopDelayedCall.restart(true);
      (dx || dy) && onTouchOrPointerDelta(dx, dy);
    }, _onHover = function _onHover2(e) {
      self.event = e;
      onHover(self);
    }, _onHoverEnd = function _onHoverEnd2(e) {
      self.event = e;
      onHoverEnd(self);
    }, _onClick = function _onClick2(e) {
      return _ignoreCheck(e) || _getEvent(e, preventDefault) && onClick(self);
    };
    onStopDelayedCall = self._dc = gsap2.delayedCall(onStopDelay || 0.25, onStopFunc).pause();
    self.deltaX = self.deltaY = 0;
    self._vx = _getVelocityProp(0, 50, true);
    self._vy = _getVelocityProp(0, 50, true);
    self.scrollX = scrollFuncX;
    self.scrollY = scrollFuncY;
    self.isDragging = self.isGesturing = self.isPressed = false;
    _context2(this);
    self.enable = function(e) {
      if (!self.isEnabled) {
        _addListener(isViewport ? ownerDoc : target, "scroll", _onScroll);
        type.indexOf("scroll") >= 0 && _addListener(isViewport ? ownerDoc : target, "scroll", onScroll, passive, capture);
        type.indexOf("wheel") >= 0 && _addListener(target, "wheel", _onWheel, passive, capture);
        if (type.indexOf("touch") >= 0 && _isTouch || type.indexOf("pointer") >= 0) {
          _addListener(target, _eventTypes[0], _onPress, passive, capture);
          _addListener(ownerDoc, _eventTypes[2], _onRelease);
          _addListener(ownerDoc, _eventTypes[3], _onRelease);
          allowClicks && _addListener(target, "click", clickCapture, true, true);
          onClick && _addListener(target, "click", _onClick);
          onGestureStart && _addListener(ownerDoc, "gesturestart", _onGestureStart);
          onGestureEnd && _addListener(ownerDoc, "gestureend", _onGestureEnd);
          onHover && _addListener(target, _pointerType + "enter", _onHover);
          onHoverEnd && _addListener(target, _pointerType + "leave", _onHoverEnd);
          onMove && _addListener(target, _pointerType + "move", _onMove);
        }
        self.isEnabled = true;
        self.isDragging = self.isGesturing = self.isPressed = moved = dragged = false;
        self._vx.reset();
        self._vy.reset();
        scrollX = scrollFuncX();
        scrollY = scrollFuncY();
        e && e.type && _onPress(e);
        onEnable && onEnable(self);
      }
      return self;
    };
    self.disable = function() {
      if (self.isEnabled) {
        _observers.filter(function(o) {
          return o !== self && _isViewport(o.target);
        }).length || _removeListener(isViewport ? ownerDoc : target, "scroll", _onScroll);
        if (self.isPressed) {
          self._vx.reset();
          self._vy.reset();
          _removeListener(isNormalizer ? target : ownerDoc, _eventTypes[1], _onDrag, true);
        }
        _removeListener(isViewport ? ownerDoc : target, "scroll", onScroll, capture);
        _removeListener(target, "wheel", _onWheel, capture);
        _removeListener(target, _eventTypes[0], _onPress, capture);
        _removeListener(ownerDoc, _eventTypes[2], _onRelease);
        _removeListener(ownerDoc, _eventTypes[3], _onRelease);
        _removeListener(target, "click", clickCapture, true);
        _removeListener(target, "click", _onClick);
        _removeListener(ownerDoc, "gesturestart", _onGestureStart);
        _removeListener(ownerDoc, "gestureend", _onGestureEnd);
        _removeListener(target, _pointerType + "enter", _onHover);
        _removeListener(target, _pointerType + "leave", _onHoverEnd);
        _removeListener(target, _pointerType + "move", _onMove);
        self.isEnabled = self.isPressed = self.isDragging = false;
        onDisable && onDisable(self);
      }
    };
    self.kill = self.revert = function() {
      self.disable();
      var i = _observers.indexOf(self);
      i >= 0 && _observers.splice(i, 1);
      _normalizer === self && (_normalizer = 0);
    };
    _observers.push(self);
    isNormalizer && _isViewport(target) && (_normalizer = self);
    self.enable(event);
  };
  _createClass(Observer2, [{
    key: "velocityX",
    get: function get() {
      return this._vx.getVelocity();
    }
  }, {
    key: "velocityY",
    get: function get() {
      return this._vy.getVelocity();
    }
  }]);
  return Observer2;
}();
Observer.version = "3.14.2";
Observer.create = function(vars) {
  return new Observer(vars);
};
Observer.register = _initCore3;
Observer.getAll = function() {
  return _observers.slice();
};
Observer.getById = function(id) {
  return _observers.filter(function(o) {
    return o.vars.id === id;
  })[0];
};
_getGSAP() && gsap2.registerPlugin(Observer);

// node_modules/gsap/ScrollTrigger.js
var gsap3;
var _coreInitted3;
var _win4;
var _doc4;
var _docEl2;
var _body2;
var _root2;
var _resizeDelay;
var _toArray;
var _clamp4;
var _time2;
var _syncInterval;
var _refreshing;
var _pointerIsDown;
var _transformProp2;
var _i;
var _prevWidth;
var _prevHeight;
var _autoRefresh;
var _sort;
var _suppressOverwrites2;
var _ignoreResize;
var _normalizer2;
var _ignoreMobileResize;
var _baseScreenHeight;
var _baseScreenWidth;
var _fixIOSBug;
var _context3;
var _scrollRestoration;
var _div100vh;
var _100vh;
var _isReverted;
var _clampingMax;
var _limitCallbacks;
var _startup2 = 1;
var _getTime2 = Date.now;
var _time1 = _getTime2();
var _lastScrollTime = 0;
var _enabled = 0;
var _parseClamp = function _parseClamp2(value, type, self) {
  var clamp3 = _isString3(value) && (value.substr(0, 6) === "clamp(" || value.indexOf("max") > -1);
  self["_" + type + "Clamp"] = clamp3;
  return clamp3 ? value.substr(6, value.length - 7) : value;
};
var _keepClamp = function _keepClamp2(value, clamp3) {
  return clamp3 && (!_isString3(value) || value.substr(0, 6) !== "clamp(") ? "clamp(" + value + ")" : value;
};
var _rafBugFix = function _rafBugFix2() {
  return _enabled && requestAnimationFrame(_rafBugFix2);
};
var _pointerDownHandler = function _pointerDownHandler2() {
  return _pointerIsDown = 1;
};
var _pointerUpHandler = function _pointerUpHandler2() {
  return _pointerIsDown = 0;
};
var _passThrough3 = function _passThrough4(v) {
  return v;
};
var _round3 = function _round4(value) {
  return Math.round(value * 1e5) / 1e5 || 0;
};
var _windowExists5 = function _windowExists6() {
  return typeof window !== "undefined";
};
var _getGSAP3 = function _getGSAP4() {
  return gsap3 || _windowExists5() && (gsap3 = window.gsap) && gsap3.registerPlugin && gsap3;
};
var _isViewport3 = function _isViewport4(e) {
  return !!~_root2.indexOf(e);
};
var _getViewportDimension = function _getViewportDimension2(dimensionProperty) {
  return (dimensionProperty === "Height" ? _100vh : _win4["inner" + dimensionProperty]) || _docEl2["client" + dimensionProperty] || _body2["client" + dimensionProperty];
};
var _getBoundsFunc = function _getBoundsFunc2(element) {
  return _getProxyProp(element, "getBoundingClientRect") || (_isViewport3(element) ? function() {
    _winOffsets.width = _win4.innerWidth;
    _winOffsets.height = _100vh;
    return _winOffsets;
  } : function() {
    return _getBounds(element);
  });
};
var _getSizeFunc = function _getSizeFunc2(scroller, isViewport, _ref) {
  var d = _ref.d, d2 = _ref.d2, a = _ref.a;
  return (a = _getProxyProp(scroller, "getBoundingClientRect")) ? function() {
    return a()[d];
  } : function() {
    return (isViewport ? _getViewportDimension(d2) : scroller["client" + d2]) || 0;
  };
};
var _getOffsetsFunc = function _getOffsetsFunc2(element, isViewport) {
  return !isViewport || ~_proxies.indexOf(element) ? _getBoundsFunc(element) : function() {
    return _winOffsets;
  };
};
var _maxScroll = function _maxScroll2(element, _ref2) {
  var s = _ref2.s, d2 = _ref2.d2, d = _ref2.d, a = _ref2.a;
  return Math.max(0, (s = "scroll" + d2) && (a = _getProxyProp(element, s)) ? a() - _getBoundsFunc(element)()[d] : _isViewport3(element) ? (_docEl2[s] || _body2[s]) - _getViewportDimension(d2) : element[s] - element["offset" + d2]);
};
var _iterateAutoRefresh = function _iterateAutoRefresh2(func, events) {
  for (var i = 0; i < _autoRefresh.length; i += 3) {
    (!events || ~events.indexOf(_autoRefresh[i + 1])) && func(_autoRefresh[i], _autoRefresh[i + 1], _autoRefresh[i + 2]);
  }
};
var _isString3 = function _isString4(value) {
  return typeof value === "string";
};
var _isFunction3 = function _isFunction4(value) {
  return typeof value === "function";
};
var _isNumber3 = function _isNumber4(value) {
  return typeof value === "number";
};
var _isObject3 = function _isObject4(value) {
  return typeof value === "object";
};
var _endAnimation = function _endAnimation2(animation, reversed, pause) {
  return animation && animation.progress(reversed ? 0 : 1) && pause && animation.pause();
};
var _callback3 = function _callback4(self, func) {
  if (self.enabled) {
    var result = self._ctx ? self._ctx.add(function() {
      return func(self);
    }) : func(self);
    result && result.totalTime && (self.callbackAnimation = result);
  }
};
var _abs = Math.abs;
var _left = "left";
var _top = "top";
var _right = "right";
var _bottom = "bottom";
var _width = "width";
var _height = "height";
var _Right = "Right";
var _Left = "Left";
var _Top = "Top";
var _Bottom = "Bottom";
var _padding = "padding";
var _margin = "margin";
var _Width = "Width";
var _Height = "Height";
var _px = "px";
var _getComputedStyle = function _getComputedStyle2(element) {
  return _win4.getComputedStyle(element);
};
var _makePositionable = function _makePositionable2(element) {
  var position = _getComputedStyle(element).position;
  element.style.position = position === "absolute" || position === "fixed" ? position : "relative";
};
var _setDefaults3 = function _setDefaults4(obj, defaults2) {
  for (var p in defaults2) {
    p in obj || (obj[p] = defaults2[p]);
  }
  return obj;
};
var _getBounds = function _getBounds2(element, withoutTransforms) {
  var tween = withoutTransforms && _getComputedStyle(element)[_transformProp2] !== "matrix(1, 0, 0, 1, 0, 0)" && gsap3.to(element, {
    x: 0,
    y: 0,
    xPercent: 0,
    yPercent: 0,
    rotation: 0,
    rotationX: 0,
    rotationY: 0,
    scale: 1,
    skewX: 0,
    skewY: 0
  }).progress(1), bounds = element.getBoundingClientRect();
  tween && tween.progress(0).kill();
  return bounds;
};
var _getSize = function _getSize2(element, _ref3) {
  var d2 = _ref3.d2;
  return element["offset" + d2] || element["client" + d2] || 0;
};
var _getLabelRatioArray = function _getLabelRatioArray2(timeline2) {
  var a = [], labels = timeline2.labels, duration = timeline2.duration(), p;
  for (p in labels) {
    a.push(labels[p] / duration);
  }
  return a;
};
var _getClosestLabel = function _getClosestLabel2(animation) {
  return function(value) {
    return gsap3.utils.snap(_getLabelRatioArray(animation), value);
  };
};
var _snapDirectional = function _snapDirectional2(snapIncrementOrArray) {
  var snap3 = gsap3.utils.snap(snapIncrementOrArray), a = Array.isArray(snapIncrementOrArray) && snapIncrementOrArray.slice(0).sort(function(a2, b) {
    return a2 - b;
  });
  return a ? function(value, direction, threshold) {
    if (threshold === void 0) {
      threshold = 1e-3;
    }
    var i;
    if (!direction) {
      return snap3(value);
    }
    if (direction > 0) {
      value -= threshold;
      for (i = 0; i < a.length; i++) {
        if (a[i] >= value) {
          return a[i];
        }
      }
      return a[i - 1];
    } else {
      i = a.length;
      value += threshold;
      while (i--) {
        if (a[i] <= value) {
          return a[i];
        }
      }
    }
    return a[0];
  } : function(value, direction, threshold) {
    if (threshold === void 0) {
      threshold = 1e-3;
    }
    var snapped = snap3(value);
    return !direction || Math.abs(snapped - value) < threshold || snapped - value < 0 === direction < 0 ? snapped : snap3(direction < 0 ? value - snapIncrementOrArray : value + snapIncrementOrArray);
  };
};
var _getLabelAtDirection = function _getLabelAtDirection2(timeline2) {
  return function(value, st) {
    return _snapDirectional(_getLabelRatioArray(timeline2))(value, st.direction);
  };
};
var _multiListener = function _multiListener2(func, element, types, callback) {
  return types.split(",").forEach(function(type) {
    return func(element, type, callback);
  });
};
var _addListener3 = function _addListener4(element, type, func, nonPassive, capture) {
  return element.addEventListener(type, func, {
    passive: !nonPassive,
    capture: !!capture
  });
};
var _removeListener3 = function _removeListener4(element, type, func, capture) {
  return element.removeEventListener(type, func, !!capture);
};
var _wheelListener = function _wheelListener2(func, el, scrollFunc) {
  scrollFunc = scrollFunc && scrollFunc.wheelHandler;
  if (scrollFunc) {
    func(el, "wheel", scrollFunc);
    func(el, "touchmove", scrollFunc);
  }
};
var _markerDefaults = {
  startColor: "green",
  endColor: "red",
  indent: 0,
  fontSize: "16px",
  fontWeight: "normal"
};
var _defaults2 = {
  toggleActions: "play",
  anticipatePin: 0
};
var _keywords = {
  top: 0,
  left: 0,
  center: 0.5,
  bottom: 1,
  right: 1
};
var _offsetToPx = function _offsetToPx2(value, size) {
  if (_isString3(value)) {
    var eqIndex = value.indexOf("="), relative = ~eqIndex ? +(value.charAt(eqIndex - 1) + 1) * parseFloat(value.substr(eqIndex + 1)) : 0;
    if (~eqIndex) {
      value.indexOf("%") > eqIndex && (relative *= size / 100);
      value = value.substr(0, eqIndex - 1);
    }
    value = relative + (value in _keywords ? _keywords[value] * size : ~value.indexOf("%") ? parseFloat(value) * size / 100 : parseFloat(value) || 0);
  }
  return value;
};
var _createMarker = function _createMarker2(type, name, container, direction, _ref4, offset, matchWidthEl, containerAnimation) {
  var startColor = _ref4.startColor, endColor = _ref4.endColor, fontSize = _ref4.fontSize, indent = _ref4.indent, fontWeight = _ref4.fontWeight;
  var e = _doc4.createElement("div"), useFixedPosition = _isViewport3(container) || _getProxyProp(container, "pinType") === "fixed", isScroller = type.indexOf("scroller") !== -1, parent = useFixedPosition ? _body2 : container, isStart = type.indexOf("start") !== -1, color = isStart ? startColor : endColor, css = "border-color:" + color + ";font-size:" + fontSize + ";color:" + color + ";font-weight:" + fontWeight + ";pointer-events:none;white-space:nowrap;font-family:sans-serif,Arial;z-index:1000;padding:4px 8px;border-width:0;border-style:solid;";
  css += "position:" + ((isScroller || containerAnimation) && useFixedPosition ? "fixed;" : "absolute;");
  (isScroller || containerAnimation || !useFixedPosition) && (css += (direction === _vertical ? _right : _bottom) + ":" + (offset + parseFloat(indent)) + "px;");
  matchWidthEl && (css += "box-sizing:border-box;text-align:left;width:" + matchWidthEl.offsetWidth + "px;");
  e._isStart = isStart;
  e.setAttribute("class", "gsap-marker-" + type + (name ? " marker-" + name : ""));
  e.style.cssText = css;
  e.innerText = name || name === 0 ? type + "-" + name : type;
  parent.children[0] ? parent.insertBefore(e, parent.children[0]) : parent.appendChild(e);
  e._offset = e["offset" + direction.op.d2];
  _positionMarker(e, 0, direction, isStart);
  return e;
};
var _positionMarker = function _positionMarker2(marker, start, direction, flipped) {
  var vars = {
    display: "block"
  }, side = direction[flipped ? "os2" : "p2"], oppositeSide = direction[flipped ? "p2" : "os2"];
  marker._isFlipped = flipped;
  vars[direction.a + "Percent"] = flipped ? -100 : 0;
  vars[direction.a] = flipped ? "1px" : 0;
  vars["border" + side + _Width] = 1;
  vars["border" + oppositeSide + _Width] = 0;
  vars[direction.p] = start + "px";
  gsap3.set(marker, vars);
};
var _triggers = [];
var _ids = {};
var _rafID;
var _sync = function _sync2() {
  return _getTime2() - _lastScrollTime > 34 && (_rafID || (_rafID = requestAnimationFrame(_updateAll)));
};
var _onScroll3 = function _onScroll4() {
  if (!_normalizer2 || !_normalizer2.isPressed || _normalizer2.startX > _body2.clientWidth) {
    _scrollers.cache++;
    if (_normalizer2) {
      _rafID || (_rafID = requestAnimationFrame(_updateAll));
    } else {
      _updateAll();
    }
    _lastScrollTime || _dispatch3("scrollStart");
    _lastScrollTime = _getTime2();
  }
};
var _setBaseDimensions = function _setBaseDimensions2() {
  _baseScreenWidth = _win4.innerWidth;
  _baseScreenHeight = _win4.innerHeight;
};
var _onResize = function _onResize2(force) {
  _scrollers.cache++;
  (force === true || !_refreshing && !_ignoreResize && !_doc4.fullscreenElement && !_doc4.webkitFullscreenElement && (!_ignoreMobileResize || _baseScreenWidth !== _win4.innerWidth || Math.abs(_win4.innerHeight - _baseScreenHeight) > _win4.innerHeight * 0.25)) && _resizeDelay.restart(true);
};
var _listeners2 = {};
var _emptyArray2 = [];
var _softRefresh = function _softRefresh2() {
  return _removeListener3(ScrollTrigger2, "scrollEnd", _softRefresh2) || _refreshAll(true);
};
var _dispatch3 = function _dispatch4(type) {
  return _listeners2[type] && _listeners2[type].map(function(f) {
    return f();
  }) || _emptyArray2;
};
var _savedStyles = [];
var _revertRecorded = function _revertRecorded2(media) {
  for (var i = 0; i < _savedStyles.length; i += 5) {
    if (!media || _savedStyles[i + 4] && _savedStyles[i + 4].query === media) {
      _savedStyles[i].style.cssText = _savedStyles[i + 1];
      _savedStyles[i].getBBox && _savedStyles[i].setAttribute("transform", _savedStyles[i + 2] || "");
      _savedStyles[i + 3].uncache = 1;
    }
  }
};
var _recordScrollPositions = function _recordScrollPositions2() {
  return _scrollers.forEach(function(obj) {
    return _isFunction3(obj) && ++obj.cacheID && (obj.rec = obj());
  });
};
var _revertAll = function _revertAll2(kill, media) {
  var trigger;
  for (_i = 0; _i < _triggers.length; _i++) {
    trigger = _triggers[_i];
    if (trigger && (!media || trigger._ctx === media)) {
      if (kill) {
        trigger.kill(1);
      } else {
        trigger.revert(true, true);
      }
    }
  }
  _isReverted = true;
  media && _revertRecorded(media);
  media || _dispatch3("revert");
};
var _clearScrollMemory = function _clearScrollMemory2(scrollRestoration, force) {
  _scrollers.cache++;
  (force || !_refreshingAll) && _scrollers.forEach(function(obj) {
    return _isFunction3(obj) && obj.cacheID++ && (obj.rec = 0);
  });
  _isString3(scrollRestoration) && (_win4.history.scrollRestoration = _scrollRestoration = scrollRestoration);
};
var _refreshingAll;
var _refreshID = 0;
var _queueRefreshID;
var _queueRefreshAll = function _queueRefreshAll2() {
  if (_queueRefreshID !== _refreshID) {
    var id = _queueRefreshID = _refreshID;
    requestAnimationFrame(function() {
      return id === _refreshID && _refreshAll(true);
    });
  }
};
var _refresh100vh = function _refresh100vh2() {
  _body2.appendChild(_div100vh);
  _100vh = !_normalizer2 && _div100vh.offsetHeight || _win4.innerHeight;
  _body2.removeChild(_div100vh);
};
var _hideAllMarkers = function _hideAllMarkers2(hide) {
  return _toArray(".gsap-marker-start, .gsap-marker-end, .gsap-marker-scroller-start, .gsap-marker-scroller-end").forEach(function(el) {
    return el.style.display = hide ? "none" : "block";
  });
};
var _refreshAll = function _refreshAll2(force, skipRevert) {
  _docEl2 = _doc4.documentElement;
  _body2 = _doc4.body;
  _root2 = [_win4, _doc4, _docEl2, _body2];
  if (_lastScrollTime && !force && !_isReverted) {
    _addListener3(ScrollTrigger2, "scrollEnd", _softRefresh);
    return;
  }
  _refresh100vh();
  _refreshingAll = ScrollTrigger2.isRefreshing = true;
  _isReverted || _recordScrollPositions();
  var refreshInits = _dispatch3("refreshInit");
  _sort && ScrollTrigger2.sort();
  skipRevert || _revertAll();
  _scrollers.forEach(function(obj) {
    if (_isFunction3(obj)) {
      obj.smooth && (obj.target.style.scrollBehavior = "auto");
      obj(0);
    }
  });
  _triggers.slice(0).forEach(function(t) {
    return t.refresh();
  });
  _isReverted = false;
  _triggers.forEach(function(t) {
    if (t._subPinOffset && t.pin) {
      var prop = t.vars.horizontal ? "offsetWidth" : "offsetHeight", original = t.pin[prop];
      t.revert(true, 1);
      t.adjustPinSpacing(t.pin[prop] - original);
      t.refresh();
    }
  });
  _clampingMax = 1;
  _hideAllMarkers(true);
  _triggers.forEach(function(t) {
    var max = _maxScroll(t.scroller, t._dir), endClamp = t.vars.end === "max" || t._endClamp && t.end > max, startClamp = t._startClamp && t.start >= max;
    (endClamp || startClamp) && t.setPositions(startClamp ? max - 1 : t.start, endClamp ? Math.max(startClamp ? max : t.start + 1, max) : t.end, true);
  });
  _hideAllMarkers(false);
  _clampingMax = 0;
  refreshInits.forEach(function(result) {
    return result && result.render && result.render(-1);
  });
  _scrollers.forEach(function(obj) {
    if (_isFunction3(obj)) {
      obj.smooth && requestAnimationFrame(function() {
        return obj.target.style.scrollBehavior = "smooth";
      });
      obj.rec && obj(obj.rec);
    }
  });
  _clearScrollMemory(_scrollRestoration, 1);
  _resizeDelay.pause();
  _refreshID++;
  _refreshingAll = 2;
  _updateAll(2);
  _triggers.forEach(function(t) {
    return _isFunction3(t.vars.onRefresh) && t.vars.onRefresh(t);
  });
  _refreshingAll = ScrollTrigger2.isRefreshing = false;
  _dispatch3("refresh");
};
var _lastScroll = 0;
var _direction = 1;
var _primary;
var _updateAll = function _updateAll2(force) {
  if (force === 2 || !_refreshingAll && !_isReverted) {
    ScrollTrigger2.isUpdating = true;
    _primary && _primary.update(0);
    var l = _triggers.length, time = _getTime2(), recordVelocity = time - _time1 >= 50, scroll = l && _triggers[0].scroll();
    _direction = _lastScroll > scroll ? -1 : 1;
    _refreshingAll || (_lastScroll = scroll);
    if (recordVelocity) {
      if (_lastScrollTime && !_pointerIsDown && time - _lastScrollTime > 200) {
        _lastScrollTime = 0;
        _dispatch3("scrollEnd");
      }
      _time2 = _time1;
      _time1 = time;
    }
    if (_direction < 0) {
      _i = l;
      while (_i-- > 0) {
        _triggers[_i] && _triggers[_i].update(0, recordVelocity);
      }
      _direction = 1;
    } else {
      for (_i = 0; _i < l; _i++) {
        _triggers[_i] && _triggers[_i].update(0, recordVelocity);
      }
    }
    ScrollTrigger2.isUpdating = false;
  }
  _rafID = 0;
};
var _propNamesToCopy = [_left, _top, _bottom, _right, _margin + _Bottom, _margin + _Right, _margin + _Top, _margin + _Left, "display", "flexShrink", "float", "zIndex", "gridColumnStart", "gridColumnEnd", "gridRowStart", "gridRowEnd", "gridArea", "justifySelf", "alignSelf", "placeSelf", "order"];
var _stateProps = _propNamesToCopy.concat([_width, _height, "boxSizing", "max" + _Width, "max" + _Height, "position", _margin, _padding, _padding + _Top, _padding + _Right, _padding + _Bottom, _padding + _Left]);
var _swapPinOut = function _swapPinOut2(pin, spacer, state) {
  _setState(state);
  var cache = pin._gsap;
  if (cache.spacerIsNative) {
    _setState(cache.spacerState);
  } else if (pin._gsap.swappedIn) {
    var parent = spacer.parentNode;
    if (parent) {
      parent.insertBefore(pin, spacer);
      parent.removeChild(spacer);
    }
  }
  pin._gsap.swappedIn = false;
};
var _swapPinIn = function _swapPinIn2(pin, spacer, cs, spacerState) {
  if (!pin._gsap.swappedIn) {
    var i = _propNamesToCopy.length, spacerStyle = spacer.style, pinStyle = pin.style, p;
    while (i--) {
      p = _propNamesToCopy[i];
      spacerStyle[p] = cs[p];
    }
    spacerStyle.position = cs.position === "absolute" ? "absolute" : "relative";
    cs.display === "inline" && (spacerStyle.display = "inline-block");
    pinStyle[_bottom] = pinStyle[_right] = "auto";
    spacerStyle.flexBasis = cs.flexBasis || "auto";
    spacerStyle.overflow = "visible";
    spacerStyle.boxSizing = "border-box";
    spacerStyle[_width] = _getSize(pin, _horizontal) + _px;
    spacerStyle[_height] = _getSize(pin, _vertical) + _px;
    spacerStyle[_padding] = pinStyle[_margin] = pinStyle[_top] = pinStyle[_left] = "0";
    _setState(spacerState);
    pinStyle[_width] = pinStyle["max" + _Width] = cs[_width];
    pinStyle[_height] = pinStyle["max" + _Height] = cs[_height];
    pinStyle[_padding] = cs[_padding];
    if (pin.parentNode !== spacer) {
      pin.parentNode.insertBefore(spacer, pin);
      spacer.appendChild(pin);
    }
    pin._gsap.swappedIn = true;
  }
};
var _capsExp2 = /([A-Z])/g;
var _setState = function _setState2(state) {
  if (state) {
    var style = state.t.style, l = state.length, i = 0, p, value;
    (state.t._gsap || gsap3.core.getCache(state.t)).uncache = 1;
    for (; i < l; i += 2) {
      value = state[i + 1];
      p = state[i];
      if (value) {
        style[p] = value;
      } else if (style[p]) {
        style.removeProperty(p.replace(_capsExp2, "-$1").toLowerCase());
      }
    }
  }
};
var _getState = function _getState2(element) {
  var l = _stateProps.length, style = element.style, state = [], i = 0;
  for (; i < l; i++) {
    state.push(_stateProps[i], style[_stateProps[i]]);
  }
  state.t = element;
  return state;
};
var _copyState = function _copyState2(state, override, omitOffsets) {
  var result = [], l = state.length, i = omitOffsets ? 8 : 0, p;
  for (; i < l; i += 2) {
    p = state[i];
    result.push(p, p in override ? override[p] : state[i + 1]);
  }
  result.t = state.t;
  return result;
};
var _winOffsets = {
  left: 0,
  top: 0
};
var _parsePosition3 = function _parsePosition4(value, trigger, scrollerSize, direction, scroll, marker, markerScroller, self, scrollerBounds, borderWidth, useFixedPosition, scrollerMax, containerAnimation, clampZeroProp) {
  _isFunction3(value) && (value = value(self));
  if (_isString3(value) && value.substr(0, 3) === "max") {
    value = scrollerMax + (value.charAt(4) === "=" ? _offsetToPx("0" + value.substr(3), scrollerSize) : 0);
  }
  var time = containerAnimation ? containerAnimation.time() : 0, p1, p2, element;
  containerAnimation && containerAnimation.seek(0);
  isNaN(value) || (value = +value);
  if (!_isNumber3(value)) {
    _isFunction3(trigger) && (trigger = trigger(self));
    var offsets = (value || "0").split(" "), bounds, localOffset, globalOffset, display;
    element = _getTarget(trigger, self) || _body2;
    bounds = _getBounds(element) || {};
    if ((!bounds || !bounds.left && !bounds.top) && _getComputedStyle(element).display === "none") {
      display = element.style.display;
      element.style.display = "block";
      bounds = _getBounds(element);
      display ? element.style.display = display : element.style.removeProperty("display");
    }
    localOffset = _offsetToPx(offsets[0], bounds[direction.d]);
    globalOffset = _offsetToPx(offsets[1] || "0", scrollerSize);
    value = bounds[direction.p] - scrollerBounds[direction.p] - borderWidth + localOffset + scroll - globalOffset;
    markerScroller && _positionMarker(markerScroller, globalOffset, direction, scrollerSize - globalOffset < 20 || markerScroller._isStart && globalOffset > 20);
    scrollerSize -= scrollerSize - globalOffset;
  } else {
    containerAnimation && (value = gsap3.utils.mapRange(containerAnimation.scrollTrigger.start, containerAnimation.scrollTrigger.end, 0, scrollerMax, value));
    markerScroller && _positionMarker(markerScroller, scrollerSize, direction, true);
  }
  if (clampZeroProp) {
    self[clampZeroProp] = value || -1e-3;
    value < 0 && (value = 0);
  }
  if (marker) {
    var position = value + scrollerSize, isStart = marker._isStart;
    p1 = "scroll" + direction.d2;
    _positionMarker(marker, position, direction, isStart && position > 20 || !isStart && (useFixedPosition ? Math.max(_body2[p1], _docEl2[p1]) : marker.parentNode[p1]) <= position + 1);
    if (useFixedPosition) {
      scrollerBounds = _getBounds(markerScroller);
      useFixedPosition && (marker.style[direction.op.p] = scrollerBounds[direction.op.p] - direction.op.m - marker._offset + _px);
    }
  }
  if (containerAnimation && element) {
    p1 = _getBounds(element);
    containerAnimation.seek(scrollerMax);
    p2 = _getBounds(element);
    containerAnimation._caScrollDist = p1[direction.p] - p2[direction.p];
    value = value / containerAnimation._caScrollDist * scrollerMax;
  }
  containerAnimation && containerAnimation.seek(time);
  return containerAnimation ? value : Math.round(value);
};
var _prefixExp = /(webkit|moz|length|cssText|inset)/i;
var _reparent = function _reparent2(element, parent, top, left) {
  if (element.parentNode !== parent) {
    var style = element.style, p, cs;
    if (parent === _body2) {
      element._stOrig = style.cssText;
      cs = _getComputedStyle(element);
      for (p in cs) {
        if (!+p && !_prefixExp.test(p) && cs[p] && typeof style[p] === "string" && p !== "0") {
          style[p] = cs[p];
        }
      }
      style.top = top;
      style.left = left;
    } else {
      style.cssText = element._stOrig;
    }
    gsap3.core.getCache(element).uncache = 1;
    parent.appendChild(element);
  }
};
var _interruptionTracker = function _interruptionTracker2(getValueFunc, initialValue, onInterrupt) {
  var last1 = initialValue, last2 = last1;
  return function(value) {
    var current = Math.round(getValueFunc());
    if (current !== last1 && current !== last2 && Math.abs(current - last1) > 3 && Math.abs(current - last2) > 3) {
      value = current;
      onInterrupt && onInterrupt();
    }
    last2 = last1;
    last1 = Math.round(value);
    return last1;
  };
};
var _shiftMarker = function _shiftMarker2(marker, direction, value) {
  var vars = {};
  vars[direction.p] = "+=" + value;
  gsap3.set(marker, vars);
};
var _getTweenCreator = function _getTweenCreator2(scroller, direction) {
  var getScroll = _getScrollFunc(scroller, direction), prop = "_scroll" + direction.p2, getTween = function getTween2(scrollTo, vars, initialValue, change1, change2) {
    var tween = getTween2.tween, onComplete = vars.onComplete, modifiers = {};
    initialValue = initialValue || getScroll();
    var checkForInterruption = _interruptionTracker(getScroll, initialValue, function() {
      tween.kill();
      getTween2.tween = 0;
    });
    change2 = change1 && change2 || 0;
    change1 = change1 || scrollTo - initialValue;
    tween && tween.kill();
    vars[prop] = scrollTo;
    vars.inherit = false;
    vars.modifiers = modifiers;
    modifiers[prop] = function() {
      return checkForInterruption(initialValue + change1 * tween.ratio + change2 * tween.ratio * tween.ratio);
    };
    vars.onUpdate = function() {
      _scrollers.cache++;
      getTween2.tween && _updateAll();
    };
    vars.onComplete = function() {
      getTween2.tween = 0;
      onComplete && onComplete.call(tween);
    };
    tween = getTween2.tween = gsap3.to(scroller, vars);
    return tween;
  };
  scroller[prop] = getScroll;
  getScroll.wheelHandler = function() {
    return getTween.tween && getTween.tween.kill() && (getTween.tween = 0);
  };
  _addListener3(scroller, "wheel", getScroll.wheelHandler);
  ScrollTrigger2.isTouch && _addListener3(scroller, "touchmove", getScroll.wheelHandler);
  return getTween;
};
var ScrollTrigger2 = /* @__PURE__ */ function() {
  function ScrollTrigger3(vars, animation) {
    _coreInitted3 || ScrollTrigger3.register(gsap3) || console.warn("Please gsap.registerPlugin(ScrollTrigger)");
    _context3(this);
    this.init(vars, animation);
  }
  var _proto = ScrollTrigger3.prototype;
  _proto.init = function init4(vars, animation) {
    this.progress = this.start = 0;
    this.vars && this.kill(true, true);
    if (!_enabled) {
      this.update = this.refresh = this.kill = _passThrough3;
      return;
    }
    vars = _setDefaults3(_isString3(vars) || _isNumber3(vars) || vars.nodeType ? {
      trigger: vars
    } : vars, _defaults2);
    var _vars = vars, onUpdate = _vars.onUpdate, toggleClass = _vars.toggleClass, id = _vars.id, onToggle = _vars.onToggle, onRefresh = _vars.onRefresh, scrub = _vars.scrub, trigger = _vars.trigger, pin = _vars.pin, pinSpacing = _vars.pinSpacing, invalidateOnRefresh = _vars.invalidateOnRefresh, anticipatePin = _vars.anticipatePin, onScrubComplete = _vars.onScrubComplete, onSnapComplete = _vars.onSnapComplete, once = _vars.once, snap3 = _vars.snap, pinReparent = _vars.pinReparent, pinSpacer = _vars.pinSpacer, containerAnimation = _vars.containerAnimation, fastScrollEnd = _vars.fastScrollEnd, preventOverlaps = _vars.preventOverlaps, direction = vars.horizontal || vars.containerAnimation && vars.horizontal !== false ? _horizontal : _vertical, isToggle = !scrub && scrub !== 0, scroller = _getTarget(vars.scroller || _win4), scrollerCache = gsap3.core.getCache(scroller), isViewport = _isViewport3(scroller), useFixedPosition = ("pinType" in vars ? vars.pinType : _getProxyProp(scroller, "pinType") || isViewport && "fixed") === "fixed", callbacks = [vars.onEnter, vars.onLeave, vars.onEnterBack, vars.onLeaveBack], toggleActions = isToggle && vars.toggleActions.split(" "), markers = "markers" in vars ? vars.markers : _defaults2.markers, borderWidth = isViewport ? 0 : parseFloat(_getComputedStyle(scroller)["border" + direction.p2 + _Width]) || 0, self = this, onRefreshInit = vars.onRefreshInit && function() {
      return vars.onRefreshInit(self);
    }, getScrollerSize = _getSizeFunc(scroller, isViewport, direction), getScrollerOffsets = _getOffsetsFunc(scroller, isViewport), lastSnap = 0, lastRefresh = 0, prevProgress = 0, scrollFunc = _getScrollFunc(scroller, direction), tweenTo, pinCache, snapFunc, scroll1, scroll2, start, end, markerStart, markerEnd, markerStartTrigger, markerEndTrigger, markerVars, executingOnRefresh, change, pinOriginalState, pinActiveState, pinState, spacer, offset, pinGetter, pinSetter, pinStart, pinChange, spacingStart, spacerState, markerStartSetter, pinMoves, markerEndSetter, cs, snap1, snap22, scrubTween, scrubSmooth, snapDurClamp, snapDelayedCall, prevScroll, prevAnimProgress, caMarkerSetter, customRevertReturn;
    self._startClamp = self._endClamp = false;
    self._dir = direction;
    anticipatePin *= 45;
    self.scroller = scroller;
    self.scroll = containerAnimation ? containerAnimation.time.bind(containerAnimation) : scrollFunc;
    scroll1 = scrollFunc();
    self.vars = vars;
    animation = animation || vars.animation;
    if ("refreshPriority" in vars) {
      _sort = 1;
      vars.refreshPriority === -9999 && (_primary = self);
    }
    scrollerCache.tweenScroll = scrollerCache.tweenScroll || {
      top: _getTweenCreator(scroller, _vertical),
      left: _getTweenCreator(scroller, _horizontal)
    };
    self.tweenTo = tweenTo = scrollerCache.tweenScroll[direction.p];
    self.scrubDuration = function(value) {
      scrubSmooth = _isNumber3(value) && value;
      if (!scrubSmooth) {
        scrubTween && scrubTween.progress(1).kill();
        scrubTween = 0;
      } else {
        scrubTween ? scrubTween.duration(value) : scrubTween = gsap3.to(animation, {
          ease: "expo",
          totalProgress: "+=0",
          inherit: false,
          duration: scrubSmooth,
          paused: true,
          onComplete: function onComplete() {
            return onScrubComplete && onScrubComplete(self);
          }
        });
      }
    };
    if (animation) {
      animation.vars.lazy = false;
      animation._initted && !self.isReverted || animation.vars.immediateRender !== false && vars.immediateRender !== false && animation.duration() && animation.render(0, true, true);
      self.animation = animation.pause();
      animation.scrollTrigger = self;
      self.scrubDuration(scrub);
      snap1 = 0;
      id || (id = animation.vars.id);
    }
    if (snap3) {
      if (!_isObject3(snap3) || snap3.push) {
        snap3 = {
          snapTo: snap3
        };
      }
      "scrollBehavior" in _body2.style && gsap3.set(isViewport ? [_body2, _docEl2] : scroller, {
        scrollBehavior: "auto"
      });
      _scrollers.forEach(function(o) {
        return _isFunction3(o) && o.target === (isViewport ? _doc4.scrollingElement || _docEl2 : scroller) && (o.smooth = false);
      });
      snapFunc = _isFunction3(snap3.snapTo) ? snap3.snapTo : snap3.snapTo === "labels" ? _getClosestLabel(animation) : snap3.snapTo === "labelsDirectional" ? _getLabelAtDirection(animation) : snap3.directional !== false ? function(value, st) {
        return _snapDirectional(snap3.snapTo)(value, _getTime2() - lastRefresh < 500 ? 0 : st.direction);
      } : gsap3.utils.snap(snap3.snapTo);
      snapDurClamp = snap3.duration || {
        min: 0.1,
        max: 2
      };
      snapDurClamp = _isObject3(snapDurClamp) ? _clamp4(snapDurClamp.min, snapDurClamp.max) : _clamp4(snapDurClamp, snapDurClamp);
      snapDelayedCall = gsap3.delayedCall(snap3.delay || scrubSmooth / 2 || 0.1, function() {
        var scroll = scrollFunc(), refreshedRecently = _getTime2() - lastRefresh < 500, tween = tweenTo.tween;
        if ((refreshedRecently || Math.abs(self.getVelocity()) < 10) && !tween && !_pointerIsDown && lastSnap !== scroll) {
          var progress = (scroll - start) / change, totalProgress = animation && !isToggle ? animation.totalProgress() : progress, velocity = refreshedRecently ? 0 : (totalProgress - snap22) / (_getTime2() - _time2) * 1e3 || 0, change1 = gsap3.utils.clamp(-progress, 1 - progress, _abs(velocity / 2) * velocity / 0.185), naturalEnd = progress + (snap3.inertia === false ? 0 : change1), endValue, endScroll, _snap = snap3, onStart = _snap.onStart, _onInterrupt = _snap.onInterrupt, _onComplete = _snap.onComplete;
          endValue = snapFunc(naturalEnd, self);
          _isNumber3(endValue) || (endValue = naturalEnd);
          endScroll = Math.max(0, Math.round(start + endValue * change));
          if (scroll <= end && scroll >= start && endScroll !== scroll) {
            if (tween && !tween._initted && tween.data <= _abs(endScroll - scroll)) {
              return;
            }
            if (snap3.inertia === false) {
              change1 = endValue - progress;
            }
            tweenTo(endScroll, {
              duration: snapDurClamp(_abs(Math.max(_abs(naturalEnd - totalProgress), _abs(endValue - totalProgress)) * 0.185 / velocity / 0.05 || 0)),
              ease: snap3.ease || "power3",
              data: _abs(endScroll - scroll),
              // record the distance so that if another snap tween occurs (conflict) we can prioritize the closest snap.
              onInterrupt: function onInterrupt() {
                return snapDelayedCall.restart(true) && _onInterrupt && _onInterrupt(self);
              },
              onComplete: function onComplete() {
                self.update();
                lastSnap = scrollFunc();
                if (animation && !isToggle) {
                  scrubTween ? scrubTween.resetTo("totalProgress", endValue, animation._tTime / animation._tDur) : animation.progress(endValue);
                }
                snap1 = snap22 = animation && !isToggle ? animation.totalProgress() : self.progress;
                onSnapComplete && onSnapComplete(self);
                _onComplete && _onComplete(self);
              }
            }, scroll, change1 * change, endScroll - scroll - change1 * change);
            onStart && onStart(self, tweenTo.tween);
          }
        } else if (self.isActive && lastSnap !== scroll) {
          snapDelayedCall.restart(true);
        }
      }).pause();
    }
    id && (_ids[id] = self);
    trigger = self.trigger = _getTarget(trigger || pin !== true && pin);
    customRevertReturn = trigger && trigger._gsap && trigger._gsap.stRevert;
    customRevertReturn && (customRevertReturn = customRevertReturn(self));
    pin = pin === true ? trigger : _getTarget(pin);
    _isString3(toggleClass) && (toggleClass = {
      targets: trigger,
      className: toggleClass
    });
    if (pin) {
      pinSpacing === false || pinSpacing === _margin || (pinSpacing = !pinSpacing && pin.parentNode && pin.parentNode.style && _getComputedStyle(pin.parentNode).display === "flex" ? false : _padding);
      self.pin = pin;
      pinCache = gsap3.core.getCache(pin);
      if (!pinCache.spacer) {
        if (pinSpacer) {
          pinSpacer = _getTarget(pinSpacer);
          pinSpacer && !pinSpacer.nodeType && (pinSpacer = pinSpacer.current || pinSpacer.nativeElement);
          pinCache.spacerIsNative = !!pinSpacer;
          pinSpacer && (pinCache.spacerState = _getState(pinSpacer));
        }
        pinCache.spacer = spacer = pinSpacer || _doc4.createElement("div");
        spacer.classList.add("pin-spacer");
        id && spacer.classList.add("pin-spacer-" + id);
        pinCache.pinState = pinOriginalState = _getState(pin);
      } else {
        pinOriginalState = pinCache.pinState;
      }
      vars.force3D !== false && gsap3.set(pin, {
        force3D: true
      });
      self.spacer = spacer = pinCache.spacer;
      cs = _getComputedStyle(pin);
      spacingStart = cs[pinSpacing + direction.os2];
      pinGetter = gsap3.getProperty(pin);
      pinSetter = gsap3.quickSetter(pin, direction.a, _px);
      _swapPinIn(pin, spacer, cs);
      pinState = _getState(pin);
    }
    if (markers) {
      markerVars = _isObject3(markers) ? _setDefaults3(markers, _markerDefaults) : _markerDefaults;
      markerStartTrigger = _createMarker("scroller-start", id, scroller, direction, markerVars, 0);
      markerEndTrigger = _createMarker("scroller-end", id, scroller, direction, markerVars, 0, markerStartTrigger);
      offset = markerStartTrigger["offset" + direction.op.d2];
      var content = _getTarget(_getProxyProp(scroller, "content") || scroller);
      markerStart = this.markerStart = _createMarker("start", id, content, direction, markerVars, offset, 0, containerAnimation);
      markerEnd = this.markerEnd = _createMarker("end", id, content, direction, markerVars, offset, 0, containerAnimation);
      containerAnimation && (caMarkerSetter = gsap3.quickSetter([markerStart, markerEnd], direction.a, _px));
      if (!useFixedPosition && !(_proxies.length && _getProxyProp(scroller, "fixedMarkers") === true)) {
        _makePositionable(isViewport ? _body2 : scroller);
        gsap3.set([markerStartTrigger, markerEndTrigger], {
          force3D: true
        });
        markerStartSetter = gsap3.quickSetter(markerStartTrigger, direction.a, _px);
        markerEndSetter = gsap3.quickSetter(markerEndTrigger, direction.a, _px);
      }
    }
    if (containerAnimation) {
      var oldOnUpdate = containerAnimation.vars.onUpdate, oldParams = containerAnimation.vars.onUpdateParams;
      containerAnimation.eventCallback("onUpdate", function() {
        self.update(0, 0, 1);
        oldOnUpdate && oldOnUpdate.apply(containerAnimation, oldParams || []);
      });
    }
    self.previous = function() {
      return _triggers[_triggers.indexOf(self) - 1];
    };
    self.next = function() {
      return _triggers[_triggers.indexOf(self) + 1];
    };
    self.revert = function(revert, temp) {
      if (!temp) {
        return self.kill(true);
      }
      var r = revert !== false || !self.enabled, prevRefreshing = _refreshing;
      if (r !== self.isReverted) {
        if (r) {
          prevScroll = Math.max(scrollFunc(), self.scroll.rec || 0);
          prevProgress = self.progress;
          prevAnimProgress = animation && animation.progress();
        }
        markerStart && [markerStart, markerEnd, markerStartTrigger, markerEndTrigger].forEach(function(m) {
          return m.style.display = r ? "none" : "block";
        });
        if (r) {
          _refreshing = self;
          self.update(r);
        }
        if (pin && (!pinReparent || !self.isActive)) {
          if (r) {
            _swapPinOut(pin, spacer, pinOriginalState);
          } else {
            _swapPinIn(pin, spacer, _getComputedStyle(pin), spacerState);
          }
        }
        r || self.update(r);
        _refreshing = prevRefreshing;
        self.isReverted = r;
      }
    };
    self.refresh = function(soft, force, position, pinOffset) {
      if ((_refreshing || !self.enabled) && !force) {
        return;
      }
      if (pin && soft && _lastScrollTime) {
        _addListener3(ScrollTrigger3, "scrollEnd", _softRefresh);
        return;
      }
      !_refreshingAll && onRefreshInit && onRefreshInit(self);
      _refreshing = self;
      if (tweenTo.tween && !position) {
        tweenTo.tween.kill();
        tweenTo.tween = 0;
      }
      scrubTween && scrubTween.pause();
      if (invalidateOnRefresh && animation) {
        animation.revert({
          kill: false
        }).invalidate();
        animation.getChildren ? animation.getChildren(true, true, false).forEach(function(t) {
          return t.vars.immediateRender && t.render(0, true, true);
        }) : animation.vars.immediateRender && animation.render(0, true, true);
      }
      self.isReverted || self.revert(true, true);
      self._subPinOffset = false;
      var size = getScrollerSize(), scrollerBounds = getScrollerOffsets(), max = containerAnimation ? containerAnimation.duration() : _maxScroll(scroller, direction), isFirstRefresh = change <= 0.01 || !change, offset2 = 0, otherPinOffset = pinOffset || 0, parsedEnd = _isObject3(position) ? position.end : vars.end, parsedEndTrigger = vars.endTrigger || trigger, parsedStart = _isObject3(position) ? position.start : vars.start || (vars.start === 0 || !trigger ? 0 : pin ? "0 0" : "0 100%"), pinnedContainer = self.pinnedContainer = vars.pinnedContainer && _getTarget(vars.pinnedContainer, self), triggerIndex = trigger && Math.max(0, _triggers.indexOf(self)) || 0, i = triggerIndex, cs2, bounds, scroll, isVertical, override, curTrigger, curPin, oppositeScroll, initted, revertedPins, forcedOverflow, markerStartOffset, markerEndOffset;
      if (markers && _isObject3(position)) {
        markerStartOffset = gsap3.getProperty(markerStartTrigger, direction.p);
        markerEndOffset = gsap3.getProperty(markerEndTrigger, direction.p);
      }
      while (i-- > 0) {
        curTrigger = _triggers[i];
        curTrigger.end || curTrigger.refresh(0, 1) || (_refreshing = self);
        curPin = curTrigger.pin;
        if (curPin && (curPin === trigger || curPin === pin || curPin === pinnedContainer) && !curTrigger.isReverted) {
          revertedPins || (revertedPins = []);
          revertedPins.unshift(curTrigger);
          curTrigger.revert(true, true);
        }
        if (curTrigger !== _triggers[i]) {
          triggerIndex--;
          i--;
        }
      }
      _isFunction3(parsedStart) && (parsedStart = parsedStart(self));
      parsedStart = _parseClamp(parsedStart, "start", self);
      start = _parsePosition3(parsedStart, trigger, size, direction, scrollFunc(), markerStart, markerStartTrigger, self, scrollerBounds, borderWidth, useFixedPosition, max, containerAnimation, self._startClamp && "_startClamp") || (pin ? -1e-3 : 0);
      _isFunction3(parsedEnd) && (parsedEnd = parsedEnd(self));
      if (_isString3(parsedEnd) && !parsedEnd.indexOf("+=")) {
        if (~parsedEnd.indexOf(" ")) {
          parsedEnd = (_isString3(parsedStart) ? parsedStart.split(" ")[0] : "") + parsedEnd;
        } else {
          offset2 = _offsetToPx(parsedEnd.substr(2), size);
          parsedEnd = _isString3(parsedStart) ? parsedStart : (containerAnimation ? gsap3.utils.mapRange(0, containerAnimation.duration(), containerAnimation.scrollTrigger.start, containerAnimation.scrollTrigger.end, start) : start) + offset2;
          parsedEndTrigger = trigger;
        }
      }
      parsedEnd = _parseClamp(parsedEnd, "end", self);
      end = Math.max(start, _parsePosition3(parsedEnd || (parsedEndTrigger ? "100% 0" : max), parsedEndTrigger, size, direction, scrollFunc() + offset2, markerEnd, markerEndTrigger, self, scrollerBounds, borderWidth, useFixedPosition, max, containerAnimation, self._endClamp && "_endClamp")) || -1e-3;
      offset2 = 0;
      i = triggerIndex;
      while (i--) {
        curTrigger = _triggers[i] || {};
        curPin = curTrigger.pin;
        if (curPin && curTrigger.start - curTrigger._pinPush <= start && !containerAnimation && curTrigger.end > 0) {
          cs2 = curTrigger.end - (self._startClamp ? Math.max(0, curTrigger.start) : curTrigger.start);
          if ((curPin === trigger && curTrigger.start - curTrigger._pinPush < start || curPin === pinnedContainer) && isNaN(parsedStart)) {
            offset2 += cs2 * (1 - curTrigger.progress);
          }
          curPin === pin && (otherPinOffset += cs2);
        }
      }
      start += offset2;
      end += offset2;
      self._startClamp && (self._startClamp += offset2);
      if (self._endClamp && !_refreshingAll) {
        self._endClamp = end || -1e-3;
        end = Math.min(end, _maxScroll(scroller, direction));
      }
      change = end - start || (start -= 0.01) && 1e-3;
      if (isFirstRefresh) {
        prevProgress = gsap3.utils.clamp(0, 1, gsap3.utils.normalize(start, end, prevScroll));
      }
      self._pinPush = otherPinOffset;
      if (markerStart && offset2) {
        cs2 = {};
        cs2[direction.a] = "+=" + offset2;
        pinnedContainer && (cs2[direction.p] = "-=" + scrollFunc());
        gsap3.set([markerStart, markerEnd], cs2);
      }
      if (pin && !(_clampingMax && self.end >= _maxScroll(scroller, direction))) {
        cs2 = _getComputedStyle(pin);
        isVertical = direction === _vertical;
        scroll = scrollFunc();
        pinStart = parseFloat(pinGetter(direction.a)) + otherPinOffset;
        if (!max && end > 1) {
          forcedOverflow = (isViewport ? _doc4.scrollingElement || _docEl2 : scroller).style;
          forcedOverflow = {
            style: forcedOverflow,
            value: forcedOverflow["overflow" + direction.a.toUpperCase()]
          };
          if (isViewport && _getComputedStyle(_body2)["overflow" + direction.a.toUpperCase()] !== "scroll") {
            forcedOverflow.style["overflow" + direction.a.toUpperCase()] = "scroll";
          }
        }
        _swapPinIn(pin, spacer, cs2);
        pinState = _getState(pin);
        bounds = _getBounds(pin, true);
        oppositeScroll = useFixedPosition && _getScrollFunc(scroller, isVertical ? _horizontal : _vertical)();
        if (pinSpacing) {
          spacerState = [pinSpacing + direction.os2, change + otherPinOffset + _px];
          spacerState.t = spacer;
          i = pinSpacing === _padding ? _getSize(pin, direction) + change + otherPinOffset : 0;
          if (i) {
            spacerState.push(direction.d, i + _px);
            spacer.style.flexBasis !== "auto" && (spacer.style.flexBasis = i + _px);
          }
          _setState(spacerState);
          if (pinnedContainer) {
            _triggers.forEach(function(t) {
              if (t.pin === pinnedContainer && t.vars.pinSpacing !== false) {
                t._subPinOffset = true;
              }
            });
          }
          useFixedPosition && scrollFunc(prevScroll);
        } else {
          i = _getSize(pin, direction);
          i && spacer.style.flexBasis !== "auto" && (spacer.style.flexBasis = i + _px);
        }
        if (useFixedPosition) {
          override = {
            top: bounds.top + (isVertical ? scroll - start : oppositeScroll) + _px,
            left: bounds.left + (isVertical ? oppositeScroll : scroll - start) + _px,
            boxSizing: "border-box",
            position: "fixed"
          };
          override[_width] = override["max" + _Width] = Math.ceil(bounds.width) + _px;
          override[_height] = override["max" + _Height] = Math.ceil(bounds.height) + _px;
          override[_margin] = override[_margin + _Top] = override[_margin + _Right] = override[_margin + _Bottom] = override[_margin + _Left] = "0";
          override[_padding] = cs2[_padding];
          override[_padding + _Top] = cs2[_padding + _Top];
          override[_padding + _Right] = cs2[_padding + _Right];
          override[_padding + _Bottom] = cs2[_padding + _Bottom];
          override[_padding + _Left] = cs2[_padding + _Left];
          pinActiveState = _copyState(pinOriginalState, override, pinReparent);
          _refreshingAll && scrollFunc(0);
        }
        if (animation) {
          initted = animation._initted;
          _suppressOverwrites2(1);
          animation.render(animation.duration(), true, true);
          pinChange = pinGetter(direction.a) - pinStart + change + otherPinOffset;
          pinMoves = Math.abs(change - pinChange) > 1;
          useFixedPosition && pinMoves && pinActiveState.splice(pinActiveState.length - 2, 2);
          animation.render(0, true, true);
          initted || animation.invalidate(true);
          animation.parent || animation.totalTime(animation.totalTime());
          _suppressOverwrites2(0);
        } else {
          pinChange = change;
        }
        forcedOverflow && (forcedOverflow.value ? forcedOverflow.style["overflow" + direction.a.toUpperCase()] = forcedOverflow.value : forcedOverflow.style.removeProperty("overflow-" + direction.a));
      } else if (trigger && scrollFunc() && !containerAnimation) {
        bounds = trigger.parentNode;
        while (bounds && bounds !== _body2) {
          if (bounds._pinOffset) {
            start -= bounds._pinOffset;
            end -= bounds._pinOffset;
          }
          bounds = bounds.parentNode;
        }
      }
      revertedPins && revertedPins.forEach(function(t) {
        return t.revert(false, true);
      });
      self.start = start;
      self.end = end;
      scroll1 = scroll2 = _refreshingAll ? prevScroll : scrollFunc();
      if (!containerAnimation && !_refreshingAll) {
        scroll1 < prevScroll && scrollFunc(prevScroll);
        self.scroll.rec = 0;
      }
      self.revert(false, true);
      lastRefresh = _getTime2();
      if (snapDelayedCall) {
        lastSnap = -1;
        snapDelayedCall.restart(true);
      }
      _refreshing = 0;
      animation && isToggle && (animation._initted || prevAnimProgress) && animation.progress() !== prevAnimProgress && animation.progress(prevAnimProgress || 0, true).render(animation.time(), true, true);
      if (isFirstRefresh || prevProgress !== self.progress || containerAnimation || invalidateOnRefresh || animation && !animation._initted) {
        animation && !isToggle && (animation._initted || prevProgress || animation.vars.immediateRender !== false) && animation.totalProgress(containerAnimation && start < -1e-3 && !prevProgress ? gsap3.utils.normalize(start, end, 0) : prevProgress, true);
        self.progress = isFirstRefresh || (scroll1 - start) / change === prevProgress ? 0 : prevProgress;
      }
      pin && pinSpacing && (spacer._pinOffset = Math.round(self.progress * pinChange));
      scrubTween && scrubTween.invalidate();
      if (!isNaN(markerStartOffset)) {
        markerStartOffset -= gsap3.getProperty(markerStartTrigger, direction.p);
        markerEndOffset -= gsap3.getProperty(markerEndTrigger, direction.p);
        _shiftMarker(markerStartTrigger, direction, markerStartOffset);
        _shiftMarker(markerStart, direction, markerStartOffset - (pinOffset || 0));
        _shiftMarker(markerEndTrigger, direction, markerEndOffset);
        _shiftMarker(markerEnd, direction, markerEndOffset - (pinOffset || 0));
      }
      isFirstRefresh && !_refreshingAll && self.update();
      if (onRefresh && !_refreshingAll && !executingOnRefresh) {
        executingOnRefresh = true;
        onRefresh(self);
        executingOnRefresh = false;
      }
    };
    self.getVelocity = function() {
      return (scrollFunc() - scroll2) / (_getTime2() - _time2) * 1e3 || 0;
    };
    self.endAnimation = function() {
      _endAnimation(self.callbackAnimation);
      if (animation) {
        scrubTween ? scrubTween.progress(1) : !animation.paused() ? _endAnimation(animation, animation.reversed()) : isToggle || _endAnimation(animation, self.direction < 0, 1);
      }
    };
    self.labelToScroll = function(label) {
      return animation && animation.labels && (start || self.refresh() || start) + animation.labels[label] / animation.duration() * change || 0;
    };
    self.getTrailing = function(name) {
      var i = _triggers.indexOf(self), a = self.direction > 0 ? _triggers.slice(0, i).reverse() : _triggers.slice(i + 1);
      return (_isString3(name) ? a.filter(function(t) {
        return t.vars.preventOverlaps === name;
      }) : a).filter(function(t) {
        return self.direction > 0 ? t.end <= start : t.start >= end;
      });
    };
    self.update = function(reset, recordVelocity, forceFake) {
      if (containerAnimation && !forceFake && !reset) {
        return;
      }
      var scroll = _refreshingAll === true ? prevScroll : self.scroll(), p = reset ? 0 : (scroll - start) / change, clipped = p < 0 ? 0 : p > 1 ? 1 : p || 0, prevProgress2 = self.progress, isActive, wasActive, toggleState, action, stateChanged, toggled, isAtMax, isTakingAction;
      if (recordVelocity) {
        scroll2 = scroll1;
        scroll1 = containerAnimation ? scrollFunc() : scroll;
        if (snap3) {
          snap22 = snap1;
          snap1 = animation && !isToggle ? animation.totalProgress() : clipped;
        }
      }
      if (anticipatePin && pin && !_refreshing && !_startup2 && _lastScrollTime) {
        if (!clipped && start < scroll + (scroll - scroll2) / (_getTime2() - _time2) * anticipatePin) {
          clipped = 1e-4;
        } else if (clipped === 1 && end > scroll + (scroll - scroll2) / (_getTime2() - _time2) * anticipatePin) {
          clipped = 0.9999;
        }
      }
      if (clipped !== prevProgress2 && self.enabled) {
        isActive = self.isActive = !!clipped && clipped < 1;
        wasActive = !!prevProgress2 && prevProgress2 < 1;
        toggled = isActive !== wasActive;
        stateChanged = toggled || !!clipped !== !!prevProgress2;
        self.direction = clipped > prevProgress2 ? 1 : -1;
        self.progress = clipped;
        if (stateChanged && !_refreshing) {
          toggleState = clipped && !prevProgress2 ? 0 : clipped === 1 ? 1 : prevProgress2 === 1 ? 2 : 3;
          if (isToggle) {
            action = !toggled && toggleActions[toggleState + 1] !== "none" && toggleActions[toggleState + 1] || toggleActions[toggleState];
            isTakingAction = animation && (action === "complete" || action === "reset" || action in animation);
          }
        }
        preventOverlaps && (toggled || isTakingAction) && (isTakingAction || scrub || !animation) && (_isFunction3(preventOverlaps) ? preventOverlaps(self) : self.getTrailing(preventOverlaps).forEach(function(t) {
          return t.endAnimation();
        }));
        if (!isToggle) {
          if (scrubTween && !_refreshing && !_startup2) {
            scrubTween._dp._time - scrubTween._start !== scrubTween._time && scrubTween.render(scrubTween._dp._time - scrubTween._start);
            if (scrubTween.resetTo) {
              scrubTween.resetTo("totalProgress", clipped, animation._tTime / animation._tDur);
            } else {
              scrubTween.vars.totalProgress = clipped;
              scrubTween.invalidate().restart();
            }
          } else if (animation) {
            animation.totalProgress(clipped, !!(_refreshing && (lastRefresh || reset)));
          }
        }
        if (pin) {
          reset && pinSpacing && (spacer.style[pinSpacing + direction.os2] = spacingStart);
          if (!useFixedPosition) {
            pinSetter(_round3(pinStart + pinChange * clipped));
          } else if (stateChanged) {
            isAtMax = !reset && clipped > prevProgress2 && end + 1 > scroll && scroll + 1 >= _maxScroll(scroller, direction);
            if (pinReparent) {
              if (!reset && (isActive || isAtMax)) {
                var bounds = _getBounds(pin, true), _offset = scroll - start;
                _reparent(pin, _body2, bounds.top + (direction === _vertical ? _offset : 0) + _px, bounds.left + (direction === _vertical ? 0 : _offset) + _px);
              } else {
                _reparent(pin, spacer);
              }
            }
            _setState(isActive || isAtMax ? pinActiveState : pinState);
            pinMoves && clipped < 1 && isActive || pinSetter(pinStart + (clipped === 1 && !isAtMax ? pinChange : 0));
          }
        }
        snap3 && !tweenTo.tween && !_refreshing && !_startup2 && snapDelayedCall.restart(true);
        toggleClass && (toggled || once && clipped && (clipped < 1 || !_limitCallbacks)) && _toArray(toggleClass.targets).forEach(function(el) {
          return el.classList[isActive || once ? "add" : "remove"](toggleClass.className);
        });
        onUpdate && !isToggle && !reset && onUpdate(self);
        if (stateChanged && !_refreshing) {
          if (isToggle) {
            if (isTakingAction) {
              if (action === "complete") {
                animation.pause().totalProgress(1);
              } else if (action === "reset") {
                animation.restart(true).pause();
              } else if (action === "restart") {
                animation.restart(true);
              } else {
                animation[action]();
              }
            }
            onUpdate && onUpdate(self);
          }
          if (toggled || !_limitCallbacks) {
            onToggle && toggled && _callback3(self, onToggle);
            callbacks[toggleState] && _callback3(self, callbacks[toggleState]);
            once && (clipped === 1 ? self.kill(false, 1) : callbacks[toggleState] = 0);
            if (!toggled) {
              toggleState = clipped === 1 ? 1 : 3;
              callbacks[toggleState] && _callback3(self, callbacks[toggleState]);
            }
          }
          if (fastScrollEnd && !isActive && Math.abs(self.getVelocity()) > (_isNumber3(fastScrollEnd) ? fastScrollEnd : 2500)) {
            _endAnimation(self.callbackAnimation);
            scrubTween ? scrubTween.progress(1) : _endAnimation(animation, action === "reverse" ? 1 : !clipped, 1);
          }
        } else if (isToggle && onUpdate && !_refreshing) {
          onUpdate(self);
        }
      }
      if (markerEndSetter) {
        var n = containerAnimation ? scroll / containerAnimation.duration() * (containerAnimation._caScrollDist || 0) : scroll;
        markerStartSetter(n + (markerStartTrigger._isFlipped ? 1 : 0));
        markerEndSetter(n);
      }
      caMarkerSetter && caMarkerSetter(-scroll / containerAnimation.duration() * (containerAnimation._caScrollDist || 0));
    };
    self.enable = function(reset, refresh) {
      if (!self.enabled) {
        self.enabled = true;
        _addListener3(scroller, "resize", _onResize);
        isViewport || _addListener3(scroller, "scroll", _onScroll3);
        onRefreshInit && _addListener3(ScrollTrigger3, "refreshInit", onRefreshInit);
        if (reset !== false) {
          self.progress = prevProgress = 0;
          scroll1 = scroll2 = lastSnap = scrollFunc();
        }
        refresh !== false && self.refresh();
      }
    };
    self.getTween = function(snap4) {
      return snap4 && tweenTo ? tweenTo.tween : scrubTween;
    };
    self.setPositions = function(newStart, newEnd, keepClamp, pinOffset) {
      if (containerAnimation) {
        var st = containerAnimation.scrollTrigger, duration = containerAnimation.duration(), _change = st.end - st.start;
        newStart = st.start + _change * newStart / duration;
        newEnd = st.start + _change * newEnd / duration;
      }
      self.refresh(false, false, {
        start: _keepClamp(newStart, keepClamp && !!self._startClamp),
        end: _keepClamp(newEnd, keepClamp && !!self._endClamp)
      }, pinOffset);
      self.update();
    };
    self.adjustPinSpacing = function(amount) {
      if (spacerState && amount) {
        var i = spacerState.indexOf(direction.d) + 1;
        spacerState[i] = parseFloat(spacerState[i]) + amount + _px;
        spacerState[1] = parseFloat(spacerState[1]) + amount + _px;
        _setState(spacerState);
      }
    };
    self.disable = function(reset, allowAnimation) {
      reset !== false && self.revert(true, true);
      if (self.enabled) {
        self.enabled = self.isActive = false;
        allowAnimation || scrubTween && scrubTween.pause();
        prevScroll = 0;
        pinCache && (pinCache.uncache = 1);
        onRefreshInit && _removeListener3(ScrollTrigger3, "refreshInit", onRefreshInit);
        if (snapDelayedCall) {
          snapDelayedCall.pause();
          tweenTo.tween && tweenTo.tween.kill() && (tweenTo.tween = 0);
        }
        if (!isViewport) {
          var i = _triggers.length;
          while (i--) {
            if (_triggers[i].scroller === scroller && _triggers[i] !== self) {
              return;
            }
          }
          _removeListener3(scroller, "resize", _onResize);
          isViewport || _removeListener3(scroller, "scroll", _onScroll3);
        }
      }
    };
    self.kill = function(revert, allowAnimation) {
      self.disable(revert, allowAnimation);
      scrubTween && !allowAnimation && scrubTween.kill();
      id && delete _ids[id];
      var i = _triggers.indexOf(self);
      i >= 0 && _triggers.splice(i, 1);
      i === _i && _direction > 0 && _i--;
      i = 0;
      _triggers.forEach(function(t) {
        return t.scroller === self.scroller && (i = 1);
      });
      i || _refreshingAll || (self.scroll.rec = 0);
      if (animation) {
        animation.scrollTrigger = null;
        revert && animation.revert({
          kill: false
        });
        allowAnimation || animation.kill();
      }
      markerStart && [markerStart, markerEnd, markerStartTrigger, markerEndTrigger].forEach(function(m) {
        return m.parentNode && m.parentNode.removeChild(m);
      });
      _primary === self && (_primary = 0);
      if (pin) {
        pinCache && (pinCache.uncache = 1);
        i = 0;
        _triggers.forEach(function(t) {
          return t.pin === pin && i++;
        });
        i || (pinCache.spacer = 0);
      }
      vars.onKill && vars.onKill(self);
    };
    _triggers.push(self);
    self.enable(false, false);
    customRevertReturn && customRevertReturn(self);
    if (animation && animation.add && !change) {
      var updateFunc = self.update;
      self.update = function() {
        self.update = updateFunc;
        _scrollers.cache++;
        start || end || self.refresh();
      };
      gsap3.delayedCall(0.01, self.update);
      change = 0.01;
      start = end = 0;
    } else {
      self.refresh();
    }
    pin && _queueRefreshAll();
  };
  ScrollTrigger3.register = function register(core) {
    if (!_coreInitted3) {
      gsap3 = core || _getGSAP3();
      _windowExists5() && window.document && ScrollTrigger3.enable();
      _coreInitted3 = _enabled;
    }
    return _coreInitted3;
  };
  ScrollTrigger3.defaults = function defaults2(config3) {
    if (config3) {
      for (var p in config3) {
        _defaults2[p] = config3[p];
      }
    }
    return _defaults2;
  };
  ScrollTrigger3.disable = function disable(reset, kill) {
    _enabled = 0;
    _triggers.forEach(function(trigger) {
      return trigger[kill ? "kill" : "disable"](reset);
    });
    _removeListener3(_win4, "wheel", _onScroll3);
    _removeListener3(_doc4, "scroll", _onScroll3);
    clearInterval(_syncInterval);
    _removeListener3(_doc4, "touchcancel", _passThrough3);
    _removeListener3(_body2, "touchstart", _passThrough3);
    _multiListener(_removeListener3, _doc4, "pointerdown,touchstart,mousedown", _pointerDownHandler);
    _multiListener(_removeListener3, _doc4, "pointerup,touchend,mouseup", _pointerUpHandler);
    _resizeDelay.kill();
    _iterateAutoRefresh(_removeListener3);
    for (var i = 0; i < _scrollers.length; i += 3) {
      _wheelListener(_removeListener3, _scrollers[i], _scrollers[i + 1]);
      _wheelListener(_removeListener3, _scrollers[i], _scrollers[i + 2]);
    }
  };
  ScrollTrigger3.enable = function enable() {
    _win4 = window;
    _doc4 = document;
    _docEl2 = _doc4.documentElement;
    _body2 = _doc4.body;
    if (gsap3) {
      _toArray = gsap3.utils.toArray;
      _clamp4 = gsap3.utils.clamp;
      _context3 = gsap3.core.context || _passThrough3;
      _suppressOverwrites2 = gsap3.core.suppressOverwrites || _passThrough3;
      _scrollRestoration = _win4.history.scrollRestoration || "auto";
      _lastScroll = _win4.pageYOffset || 0;
      gsap3.core.globals("ScrollTrigger", ScrollTrigger3);
      if (_body2) {
        _enabled = 1;
        _div100vh = document.createElement("div");
        _div100vh.style.height = "100vh";
        _div100vh.style.position = "absolute";
        _refresh100vh();
        _rafBugFix();
        Observer.register(gsap3);
        ScrollTrigger3.isTouch = Observer.isTouch;
        _fixIOSBug = Observer.isTouch && /(iPad|iPhone|iPod|Mac)/g.test(navigator.userAgent);
        _ignoreMobileResize = Observer.isTouch === 1;
        _addListener3(_win4, "wheel", _onScroll3);
        _root2 = [_win4, _doc4, _docEl2, _body2];
        if (gsap3.matchMedia) {
          ScrollTrigger3.matchMedia = function(vars) {
            var mm = gsap3.matchMedia(), p;
            for (p in vars) {
              mm.add(p, vars[p]);
            }
            return mm;
          };
          gsap3.addEventListener("matchMediaInit", function() {
            _recordScrollPositions();
            _revertAll();
          });
          gsap3.addEventListener("matchMediaRevert", function() {
            return _revertRecorded();
          });
          gsap3.addEventListener("matchMedia", function() {
            _refreshAll(0, 1);
            _dispatch3("matchMedia");
          });
          gsap3.matchMedia().add("(orientation: portrait)", function() {
            _setBaseDimensions();
            return _setBaseDimensions;
          });
        } else {
          console.warn("Requires GSAP 3.11.0 or later");
        }
        _setBaseDimensions();
        _addListener3(_doc4, "scroll", _onScroll3);
        var bodyHasStyle = _body2.hasAttribute("style"), bodyStyle = _body2.style, border = bodyStyle.borderTopStyle, AnimationProto = gsap3.core.Animation.prototype, bounds, i;
        AnimationProto.revert || Object.defineProperty(AnimationProto, "revert", {
          value: function value() {
            return this.time(-0.01, true);
          }
        });
        bodyStyle.borderTopStyle = "solid";
        bounds = _getBounds(_body2);
        _vertical.m = Math.round(bounds.top + _vertical.sc()) || 0;
        _horizontal.m = Math.round(bounds.left + _horizontal.sc()) || 0;
        border ? bodyStyle.borderTopStyle = border : bodyStyle.removeProperty("border-top-style");
        if (!bodyHasStyle) {
          _body2.setAttribute("style", "");
          _body2.removeAttribute("style");
        }
        _syncInterval = setInterval(_sync, 250);
        gsap3.delayedCall(0.5, function() {
          return _startup2 = 0;
        });
        _addListener3(_doc4, "touchcancel", _passThrough3);
        _addListener3(_body2, "touchstart", _passThrough3);
        _multiListener(_addListener3, _doc4, "pointerdown,touchstart,mousedown", _pointerDownHandler);
        _multiListener(_addListener3, _doc4, "pointerup,touchend,mouseup", _pointerUpHandler);
        _transformProp2 = gsap3.utils.checkPrefix("transform");
        _stateProps.push(_transformProp2);
        _coreInitted3 = _getTime2();
        _resizeDelay = gsap3.delayedCall(0.2, _refreshAll).pause();
        _autoRefresh = [_doc4, "visibilitychange", function() {
          var w = _win4.innerWidth, h = _win4.innerHeight;
          if (_doc4.hidden) {
            _prevWidth = w;
            _prevHeight = h;
          } else if (_prevWidth !== w || _prevHeight !== h) {
            _onResize();
          }
        }, _doc4, "DOMContentLoaded", _refreshAll, _win4, "load", _refreshAll, _win4, "resize", _onResize];
        _iterateAutoRefresh(_addListener3);
        _triggers.forEach(function(trigger) {
          return trigger.enable(0, 1);
        });
        for (i = 0; i < _scrollers.length; i += 3) {
          _wheelListener(_removeListener3, _scrollers[i], _scrollers[i + 1]);
          _wheelListener(_removeListener3, _scrollers[i], _scrollers[i + 2]);
        }
      }
    }
  };
  ScrollTrigger3.config = function config3(vars) {
    "limitCallbacks" in vars && (_limitCallbacks = !!vars.limitCallbacks);
    var ms = vars.syncInterval;
    ms && clearInterval(_syncInterval) || (_syncInterval = ms) && setInterval(_sync, ms);
    "ignoreMobileResize" in vars && (_ignoreMobileResize = ScrollTrigger3.isTouch === 1 && vars.ignoreMobileResize);
    if ("autoRefreshEvents" in vars) {
      _iterateAutoRefresh(_removeListener3) || _iterateAutoRefresh(_addListener3, vars.autoRefreshEvents || "none");
      _ignoreResize = (vars.autoRefreshEvents + "").indexOf("resize") === -1;
    }
  };
  ScrollTrigger3.scrollerProxy = function scrollerProxy(target, vars) {
    var t = _getTarget(target), i = _scrollers.indexOf(t), isViewport = _isViewport3(t);
    if (~i) {
      _scrollers.splice(i, isViewport ? 6 : 2);
    }
    if (vars) {
      isViewport ? _proxies.unshift(_win4, vars, _body2, vars, _docEl2, vars) : _proxies.unshift(t, vars);
    }
  };
  ScrollTrigger3.clearMatchMedia = function clearMatchMedia(query) {
    _triggers.forEach(function(t) {
      return t._ctx && t._ctx.query === query && t._ctx.kill(true, true);
    });
  };
  ScrollTrigger3.isInViewport = function isInViewport(element, ratio, horizontal) {
    var bounds = (_isString3(element) ? _getTarget(element) : element).getBoundingClientRect(), offset = bounds[horizontal ? _width : _height] * ratio || 0;
    return horizontal ? bounds.right - offset > 0 && bounds.left + offset < _win4.innerWidth : bounds.bottom - offset > 0 && bounds.top + offset < _win4.innerHeight;
  };
  ScrollTrigger3.positionInViewport = function positionInViewport(element, referencePoint, horizontal) {
    _isString3(element) && (element = _getTarget(element));
    var bounds = element.getBoundingClientRect(), size = bounds[horizontal ? _width : _height], offset = referencePoint == null ? size / 2 : referencePoint in _keywords ? _keywords[referencePoint] * size : ~referencePoint.indexOf("%") ? parseFloat(referencePoint) * size / 100 : parseFloat(referencePoint) || 0;
    return horizontal ? (bounds.left + offset) / _win4.innerWidth : (bounds.top + offset) / _win4.innerHeight;
  };
  ScrollTrigger3.killAll = function killAll(allowListeners) {
    _triggers.slice(0).forEach(function(t) {
      return t.vars.id !== "ScrollSmoother" && t.kill();
    });
    if (allowListeners !== true) {
      var listeners = _listeners2.killAll || [];
      _listeners2 = {};
      listeners.forEach(function(f) {
        return f();
      });
    }
  };
  return ScrollTrigger3;
}();
ScrollTrigger2.version = "3.14.2";
ScrollTrigger2.saveStyles = function(targets) {
  return targets ? _toArray(targets).forEach(function(target) {
    if (target && target.style) {
      var i = _savedStyles.indexOf(target);
      i >= 0 && _savedStyles.splice(i, 5);
      _savedStyles.push(target, target.style.cssText, target.getBBox && target.getAttribute("transform"), gsap3.core.getCache(target), _context3());
    }
  }) : _savedStyles;
};
ScrollTrigger2.revert = function(soft, media) {
  return _revertAll(!soft, media);
};
ScrollTrigger2.create = function(vars, animation) {
  return new ScrollTrigger2(vars, animation);
};
ScrollTrigger2.refresh = function(safe) {
  return safe ? _onResize(true) : (_coreInitted3 || ScrollTrigger2.register()) && _refreshAll(true);
};
ScrollTrigger2.update = function(force) {
  return ++_scrollers.cache && _updateAll(force === true ? 2 : 0);
};
ScrollTrigger2.clearScrollMemory = _clearScrollMemory;
ScrollTrigger2.maxScroll = function(element, horizontal) {
  return _maxScroll(element, horizontal ? _horizontal : _vertical);
};
ScrollTrigger2.getScrollFunc = function(element, horizontal) {
  return _getScrollFunc(_getTarget(element), horizontal ? _horizontal : _vertical);
};
ScrollTrigger2.getById = function(id) {
  return _ids[id];
};
ScrollTrigger2.getAll = function() {
  return _triggers.filter(function(t) {
    return t.vars.id !== "ScrollSmoother";
  });
};
ScrollTrigger2.isScrolling = function() {
  return !!_lastScrollTime;
};
ScrollTrigger2.snapDirectional = _snapDirectional;
ScrollTrigger2.addEventListener = function(type, callback) {
  var a = _listeners2[type] || (_listeners2[type] = []);
  ~a.indexOf(callback) || a.push(callback);
};
ScrollTrigger2.removeEventListener = function(type, callback) {
  var a = _listeners2[type], i = a && a.indexOf(callback);
  i >= 0 && a.splice(i, 1);
};
ScrollTrigger2.batch = function(targets, vars) {
  var result = [], varsCopy = {}, interval = vars.interval || 0.016, batchMax = vars.batchMax || 1e9, proxyCallback = function proxyCallback2(type, callback) {
    var elements = [], triggers = [], delay = gsap3.delayedCall(interval, function() {
      callback(elements, triggers);
      elements = [];
      triggers = [];
    }).pause();
    return function(self) {
      elements.length || delay.restart(true);
      elements.push(self.trigger);
      triggers.push(self);
      batchMax <= elements.length && delay.progress(1);
    };
  }, p;
  for (p in vars) {
    varsCopy[p] = p.substr(0, 2) === "on" && _isFunction3(vars[p]) && p !== "onRefreshInit" ? proxyCallback(p, vars[p]) : vars[p];
  }
  if (_isFunction3(batchMax)) {
    batchMax = batchMax();
    _addListener3(ScrollTrigger2, "refresh", function() {
      return batchMax = vars.batchMax();
    });
  }
  _toArray(targets).forEach(function(target) {
    var config3 = {};
    for (p in varsCopy) {
      config3[p] = varsCopy[p];
    }
    config3.trigger = target;
    result.push(ScrollTrigger2.create(config3));
  });
  return result;
};
var _clampScrollAndGetDurationMultiplier = function _clampScrollAndGetDurationMultiplier2(scrollFunc, current, end, max) {
  current > max ? scrollFunc(max) : current < 0 && scrollFunc(0);
  return end > max ? (max - current) / (end - current) : end < 0 ? current / (current - end) : 1;
};
var _allowNativePanning = function _allowNativePanning2(target, direction) {
  if (direction === true) {
    target.style.removeProperty("touch-action");
  } else {
    target.style.touchAction = direction === true ? "auto" : direction ? "pan-" + direction + (Observer.isTouch ? " pinch-zoom" : "") : "none";
  }
  target === _docEl2 && _allowNativePanning2(_body2, direction);
};
var _overflow = {
  auto: 1,
  scroll: 1
};
var _nestedScroll = function _nestedScroll2(_ref5) {
  var event = _ref5.event, target = _ref5.target, axis = _ref5.axis;
  var node = (event.changedTouches ? event.changedTouches[0] : event).target, cache = node._gsap || gsap3.core.getCache(node), time = _getTime2(), cs;
  if (!cache._isScrollT || time - cache._isScrollT > 2e3) {
    while (node && node !== _body2 && (node.scrollHeight <= node.clientHeight && node.scrollWidth <= node.clientWidth || !(_overflow[(cs = _getComputedStyle(node)).overflowY] || _overflow[cs.overflowX]))) {
      node = node.parentNode;
    }
    cache._isScroll = node && node !== target && !_isViewport3(node) && (_overflow[(cs = _getComputedStyle(node)).overflowY] || _overflow[cs.overflowX]);
    cache._isScrollT = time;
  }
  if (cache._isScroll || axis === "x") {
    event.stopPropagation();
    event._gsapAllow = true;
  }
};
var _inputObserver = function _inputObserver2(target, type, inputs, nested) {
  return Observer.create({
    target,
    capture: true,
    debounce: false,
    lockAxis: true,
    type,
    onWheel: nested = nested && _nestedScroll,
    onPress: nested,
    onDrag: nested,
    onScroll: nested,
    onEnable: function onEnable() {
      return inputs && _addListener3(_doc4, Observer.eventTypes[0], _captureInputs, false, true);
    },
    onDisable: function onDisable() {
      return _removeListener3(_doc4, Observer.eventTypes[0], _captureInputs, true);
    }
  });
};
var _inputExp = /(input|label|select|textarea)/i;
var _inputIsFocused;
var _captureInputs = function _captureInputs2(e) {
  var isInput = _inputExp.test(e.target.tagName);
  if (isInput || _inputIsFocused) {
    e._gsapAllow = true;
    _inputIsFocused = isInput;
  }
};
var _getScrollNormalizer = function _getScrollNormalizer2(vars) {
  _isObject3(vars) || (vars = {});
  vars.preventDefault = vars.isNormalizer = vars.allowClicks = true;
  vars.type || (vars.type = "wheel,touch");
  vars.debounce = !!vars.debounce;
  vars.id = vars.id || "normalizer";
  var _vars2 = vars, normalizeScrollX = _vars2.normalizeScrollX, momentum = _vars2.momentum, allowNestedScroll = _vars2.allowNestedScroll, onRelease = _vars2.onRelease, self, maxY, target = _getTarget(vars.target) || _docEl2, smoother = gsap3.core.globals().ScrollSmoother, smootherInstance = smoother && smoother.get(), content = _fixIOSBug && (vars.content && _getTarget(vars.content) || smootherInstance && vars.content !== false && !smootherInstance.smooth() && smootherInstance.content()), scrollFuncY = _getScrollFunc(target, _vertical), scrollFuncX = _getScrollFunc(target, _horizontal), scale = 1, initialScale = (Observer.isTouch && _win4.visualViewport ? _win4.visualViewport.scale * _win4.visualViewport.width : _win4.outerWidth) / _win4.innerWidth, wheelRefresh = 0, resolveMomentumDuration = _isFunction3(momentum) ? function() {
    return momentum(self);
  } : function() {
    return momentum || 2.8;
  }, lastRefreshID, skipTouchMove, inputObserver = _inputObserver(target, vars.type, true, allowNestedScroll), resumeTouchMove = function resumeTouchMove2() {
    return skipTouchMove = false;
  }, scrollClampX = _passThrough3, scrollClampY = _passThrough3, updateClamps = function updateClamps2() {
    maxY = _maxScroll(target, _vertical);
    scrollClampY = _clamp4(_fixIOSBug ? 1 : 0, maxY);
    normalizeScrollX && (scrollClampX = _clamp4(0, _maxScroll(target, _horizontal)));
    lastRefreshID = _refreshID;
  }, removeContentOffset = function removeContentOffset2() {
    content._gsap.y = _round3(parseFloat(content._gsap.y) + scrollFuncY.offset) + "px";
    content.style.transform = "matrix3d(1, 0, 0, 0, 0, 1, 0, 0, 0, 0, 1, 0, 0, " + parseFloat(content._gsap.y) + ", 0, 1)";
    scrollFuncY.offset = scrollFuncY.cacheID = 0;
  }, ignoreDrag = function ignoreDrag2() {
    if (skipTouchMove) {
      requestAnimationFrame(resumeTouchMove);
      var offset = _round3(self.deltaY / 2), scroll = scrollClampY(scrollFuncY.v - offset);
      if (content && scroll !== scrollFuncY.v + scrollFuncY.offset) {
        scrollFuncY.offset = scroll - scrollFuncY.v;
        var y = _round3((parseFloat(content && content._gsap.y) || 0) - scrollFuncY.offset);
        content.style.transform = "matrix3d(1, 0, 0, 0, 0, 1, 0, 0, 0, 0, 1, 0, 0, " + y + ", 0, 1)";
        content._gsap.y = y + "px";
        scrollFuncY.cacheID = _scrollers.cache;
        _updateAll();
      }
      return true;
    }
    scrollFuncY.offset && removeContentOffset();
    skipTouchMove = true;
  }, tween, startScrollX, startScrollY, onStopDelayedCall, onResize = function onResize2() {
    updateClamps();
    if (tween.isActive() && tween.vars.scrollY > maxY) {
      scrollFuncY() > maxY ? tween.progress(1) && scrollFuncY(maxY) : tween.resetTo("scrollY", maxY);
    }
  };
  content && gsap3.set(content, {
    y: "+=0"
  });
  vars.ignoreCheck = function(e) {
    return _fixIOSBug && e.type === "touchmove" && ignoreDrag(e) || scale > 1.05 && e.type !== "touchstart" || self.isGesturing || e.touches && e.touches.length > 1;
  };
  vars.onPress = function() {
    skipTouchMove = false;
    var prevScale = scale;
    scale = _round3((_win4.visualViewport && _win4.visualViewport.scale || 1) / initialScale);
    tween.pause();
    prevScale !== scale && _allowNativePanning(target, scale > 1.01 ? true : normalizeScrollX ? false : "x");
    startScrollX = scrollFuncX();
    startScrollY = scrollFuncY();
    updateClamps();
    lastRefreshID = _refreshID;
  };
  vars.onRelease = vars.onGestureStart = function(self2, wasDragging) {
    scrollFuncY.offset && removeContentOffset();
    if (!wasDragging) {
      onStopDelayedCall.restart(true);
    } else {
      _scrollers.cache++;
      var dur = resolveMomentumDuration(), currentScroll, endScroll;
      if (normalizeScrollX) {
        currentScroll = scrollFuncX();
        endScroll = currentScroll + dur * 0.05 * -self2.velocityX / 0.227;
        dur *= _clampScrollAndGetDurationMultiplier(scrollFuncX, currentScroll, endScroll, _maxScroll(target, _horizontal));
        tween.vars.scrollX = scrollClampX(endScroll);
      }
      currentScroll = scrollFuncY();
      endScroll = currentScroll + dur * 0.05 * -self2.velocityY / 0.227;
      dur *= _clampScrollAndGetDurationMultiplier(scrollFuncY, currentScroll, endScroll, _maxScroll(target, _vertical));
      tween.vars.scrollY = scrollClampY(endScroll);
      tween.invalidate().duration(dur).play(0.01);
      if (_fixIOSBug && tween.vars.scrollY >= maxY || currentScroll >= maxY - 1) {
        gsap3.to({}, {
          onUpdate: onResize,
          duration: dur
        });
      }
    }
    onRelease && onRelease(self2);
  };
  vars.onWheel = function() {
    tween._ts && tween.pause();
    if (_getTime2() - wheelRefresh > 1e3) {
      lastRefreshID = 0;
      wheelRefresh = _getTime2();
    }
  };
  vars.onChange = function(self2, dx, dy, xArray, yArray) {
    _refreshID !== lastRefreshID && updateClamps();
    dx && normalizeScrollX && scrollFuncX(scrollClampX(xArray[2] === dx ? startScrollX + (self2.startX - self2.x) : scrollFuncX() + dx - xArray[1]));
    if (dy) {
      scrollFuncY.offset && removeContentOffset();
      var isTouch = yArray[2] === dy, y = isTouch ? startScrollY + self2.startY - self2.y : scrollFuncY() + dy - yArray[1], yClamped = scrollClampY(y);
      isTouch && y !== yClamped && (startScrollY += yClamped - y);
      scrollFuncY(yClamped);
    }
    (dy || dx) && _updateAll();
  };
  vars.onEnable = function() {
    _allowNativePanning(target, normalizeScrollX ? false : "x");
    ScrollTrigger2.addEventListener("refresh", onResize);
    _addListener3(_win4, "resize", onResize);
    if (scrollFuncY.smooth) {
      scrollFuncY.target.style.scrollBehavior = "auto";
      scrollFuncY.smooth = scrollFuncX.smooth = false;
    }
    inputObserver.enable();
  };
  vars.onDisable = function() {
    _allowNativePanning(target, true);
    _removeListener3(_win4, "resize", onResize);
    ScrollTrigger2.removeEventListener("refresh", onResize);
    inputObserver.kill();
  };
  vars.lockAxis = vars.lockAxis !== false;
  self = new Observer(vars);
  self.iOS = _fixIOSBug;
  _fixIOSBug && !scrollFuncY() && scrollFuncY(1);
  _fixIOSBug && gsap3.ticker.add(_passThrough3);
  onStopDelayedCall = self._dc;
  tween = gsap3.to(self, {
    ease: "power4",
    paused: true,
    inherit: false,
    scrollX: normalizeScrollX ? "+=0.1" : "+=0",
    scrollY: "+=0.1",
    modifiers: {
      scrollY: _interruptionTracker(scrollFuncY, scrollFuncY(), function() {
        return tween.pause();
      })
    },
    onUpdate: _updateAll,
    onComplete: onStopDelayedCall.vars.onComplete
  });
  return self;
};
ScrollTrigger2.sort = function(func) {
  if (_isFunction3(func)) {
    return _triggers.sort(func);
  }
  var scroll = _win4.pageYOffset || 0;
  ScrollTrigger2.getAll().forEach(function(t) {
    return t._sortY = t.trigger ? scroll + t.trigger.getBoundingClientRect().top : t.start + _win4.innerHeight;
  });
  return _triggers.sort(func || function(a, b) {
    return (a.vars.refreshPriority || 0) * -1e6 + (a.vars.containerAnimation ? 1e6 : a._sortY) - ((b.vars.containerAnimation ? 1e6 : b._sortY) + (b.vars.refreshPriority || 0) * -1e6);
  });
};
ScrollTrigger2.observe = function(vars) {
  return new Observer(vars);
};
ScrollTrigger2.normalizeScroll = function(vars) {
  if (typeof vars === "undefined") {
    return _normalizer2;
  }
  if (vars === true && _normalizer2) {
    return _normalizer2.enable();
  }
  if (vars === false) {
    _normalizer2 && _normalizer2.kill();
    _normalizer2 = vars;
    return;
  }
  var normalizer = vars instanceof Observer ? vars : _getScrollNormalizer(vars);
  _normalizer2 && _normalizer2.target === normalizer.target && _normalizer2.kill();
  _isViewport3(normalizer.target) && (_normalizer2 = normalizer);
  return normalizer;
};
ScrollTrigger2.core = {
  // smaller file size way to leverage in ScrollSmoother and Observer
  _getVelocityProp,
  _inputObserver,
  _scrollers,
  _proxies,
  bridge: {
    // when normalizeScroll sets the scroll position (ss = setScroll)
    ss: function ss() {
      _lastScrollTime || _dispatch3("scrollStart");
      _lastScrollTime = _getTime2();
    },
    // a way to get the _refreshing value in Observer
    ref: function ref() {
      return _refreshing;
    }
  }
};
_getGSAP3() && gsap3.registerPlugin(ScrollTrigger2);

// src/app/component/shared/hero-section/hero-section.component.ts
var _c0 = ["destination"];
var _c1 = ["destinationSection"];
var _forTrack0 = ($index, $item) => $item.id;
function HeroSectionComponent_For_33_Template(rf, ctx) {
  if (rf & 1) {
    const _r1 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "div", 24);
    \u0275\u0275listener("click", function HeroSectionComponent_For_33_Template_div_click_0_listener() {
      const destination_r2 = \u0275\u0275restoreView(_r1).$implicit;
      const ctx_r2 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r2.changeSlide(destination_r2.id));
    });
    \u0275\u0275element(1, "img", 25);
    \u0275\u0275elementStart(2, "div", 26)(3, "div", 27);
    \u0275\u0275text(4);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(5, "div", 28);
    \u0275\u0275text(6);
    \u0275\u0275elementEnd()()();
  }
  if (rf & 2) {
    const destination_r2 = ctx.$implicit;
    \u0275\u0275advance();
    \u0275\u0275property("src", destination_r2.image, \u0275\u0275sanitizeUrl)("alt", destination_r2.name);
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate1(" ", destination_r2.name, " ");
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate1(" ", destination_r2.title, "");
  }
}
var HeroSectionComponent = class _HeroSectionComponent {
  destination;
  destinationSection;
  platformId = inject(PLATFORM_ID);
  isBrowser = isPlatformBrowser(this.platformId);
  destinations = [
    {
      id: 1,
      name: "Red Sea",
      title: "EXPLORE EGYPT\nLIKE NEVER BEFORE",
      image: "/Image/2987f8446577e8c82392a77974d02b442c6c2e01.jpg",
      backgroundImage: "/Image/2987f8446577e8c82392a77974d02b442c6c2e01.jpg"
    },
    {
      id: 2,
      name: "Tourism",
      title: "EXPLORE EGYPT\nLIKE NEVER BEFORE",
      image: "/Image/8867ce6942bad855a1e5091bd8b78815e35c3fb0.jpg",
      backgroundImage: "/Image/8867ce6942bad855a1e5091bd8b78815e35c3fb0.jpg"
    },
    {
      id: 3,
      name: "Pyramids",
      title: "EXPLORE EGYPT\nLIKE NEVER BEFORE",
      image: "/Image/9798832eeb7fcdd79e912145db4f0a7946680b21.jpg",
      backgroundImage: "/Image/9798832eeb7fcdd79e912145db4f0a7946680b21.jpg"
    },
    {
      id: 4,
      name: "Tourism",
      title: "EXPLORE EGYPT\nLIKE NEVER BEFORE",
      image: "/Image/8867ce6942bad855a1e5091bd8b78815e35c3fb0.jpg",
      backgroundImage: "/Image/8867ce6942bad855a1e5091bd8b78815e35c3fb0.jpg"
    }
  ];
  customOptions = {
    loop: true,
    mouseDrag: true,
    touchDrag: true,
    pullDrag: true,
    autoplay: true,
    autoplayTimeout: 2e3,
    autoplayHoverPause: true,
    autoplaySpeed: 3e3,
    margin: 40,
    dots: true,
    navSpeed: 700,
    navText: ["<", ">"],
    responsive: {
      0: {
        items: 1
      },
      400: {
        items: 2.5
      },
      740: {
        items: 3
      },
      940: {
        items: 3.5
      }
    },
    nav: false
  };
  activeSlideIndex = 0;
  autoPlayInterval;
  isSliding = false;
  slideDirection = "";
  ngOnInit() {
    if (this.isBrowser) {
      this.autoPlayInterval = setInterval(() => {
        this.nextSlide();
      }, 1e4);
    }
  }
  ngOnDestroy() {
    if (this.autoPlayInterval) {
      clearInterval(this.autoPlayInterval);
    }
  }
  changeSlide(index) {
    if (index === this.activeSlideIndex || this.isSliding)
      return;
    this.slideDirection = "left";
    this.isSliding = true;
    setTimeout(() => {
      const clickedDestination = this.destinations[index];
      this.destinations = [
        clickedDestination,
        ...this.destinations.filter((_, i) => i !== index)
      ];
      this.activeSlideIndex = 0;
      this.isSliding = false;
      this.slideDirection = "";
    }, 600);
  }
  nextSlide() {
    if (this.isSliding)
      return;
    this.slideDirection = "left";
    this.isSliding = true;
    setTimeout(() => {
      const firstItem = this.destinations[0];
      this.destinations = [...this.destinations.slice(1), firstItem];
      this.isSliding = false;
      this.slideDirection = "";
    }, 600);
  }
  prevSlide() {
    if (this.isSliding)
      return;
    this.slideDirection = "right";
    this.isSliding = true;
    setTimeout(() => {
      const lastItem = this.destinations[this.destinations.length - 1];
      this.destinations = [lastItem, ...this.destinations.slice(0, -1)];
      this.isSliding = false;
      this.slideDirection = "";
    }, 600);
  }
  getBackgroundImage() {
    return this.destinations[this.activeSlideIndex].backgroundImage;
  }
  ngAfterViewInit() {
    if (!this.isBrowser)
      return;
    gsapWithCSS.registerPlugin(ScrollTrigger2);
    const tl = gsapWithCSS.timeline({
      scrollTrigger: {
        trigger: this.destinationSection.nativeElement,
        start: "bottom bottom",
        end: "bottom top",
        scrub: true
      }
    });
    tl.to(this.destination.nativeElement, {
      x: 500,
      ease: "none",
      opacity: 0.3
    });
  }
  static \u0275fac = function HeroSectionComponent_Factory(__ngFactoryType__) {
    return new (__ngFactoryType__ || _HeroSectionComponent)();
  };
  static \u0275cmp = /* @__PURE__ */ \u0275\u0275defineComponent({ type: _HeroSectionComponent, selectors: [["app-hero-section"]], viewQuery: function HeroSectionComponent_Query(rf, ctx) {
    if (rf & 1) {
      \u0275\u0275viewQuery(_c0, 5);
      \u0275\u0275viewQuery(_c1, 5);
    }
    if (rf & 2) {
      let _t;
      \u0275\u0275queryRefresh(_t = \u0275\u0275loadQuery()) && (ctx.destination = _t.first);
      \u0275\u0275queryRefresh(_t = \u0275\u0275loadQuery()) && (ctx.destinationSection = _t.first);
    }
  }, decls: 35, vars: 2, consts: [["destinationSection", ""], ["destination", ""], [1, "test", "hero", "bg-cover", "bg-center", "min-h-screen", "relative", "flex", "items-center", "justify-center", "overflow-hidden"], [1, "overlay", "absolute", "top-0", "left-0", "w-full", "h-full", "bg-black", "opacity-50"], [1, "relative", "z-10", "w-full", "max-w-[80%]", "mx-auto", "flex", "flex-col", "lg:flex-row", "items-center", "lg:items-center", "gap-12", "lg:gap-16", "py-24"], [1, "max-w-[600px]", "text-center", "lg:text-left"], [1, "text-white", "text-xl", "md:text-2xl", "mb-5", "before:block", "before:w-[53px]", "before:h-[8px]", "before:bg-white", "before:rounded-full", "before:mb-4", "mx-auto", "lg:mx-0"], [1, "text-white", "font-extrabold", "uppercase", "leading-tight", "text-3xl", "md:text-4xl", "lg:text-[3.5rem]", "mb-6"], [1, "text-[#FFBD45]", "inline-block"], [1, "text-white/90", "text-base", "md:text-lg", "leading-relaxed", "max-w-[500px]", "mb-10", "mx-auto", "lg:mx-0"], [1, "bg-white", "rounded-full", "flex", "items-center", "gap-3", "px-6", "py-2", "mb-8", "shadow-lg"], ["width", "20", "height", "20", "viewBox", "0 0 24 24", "fill", "currentColor", 1, "text-[#666]"], ["d", "M15.5 14h-.79l-.28-.27C15.41 12.59 16 11.11 16 9.5\n               16 5.91 13.09 3 9.5 3S3 5.91 3 9.5\n               5.91 16 9.5 16c1.61 0 3.09-.59\n               4.23-1.57l.27.28v.79l5 4.99L20.49 19l-4.99-5z"], ["type", "text", "placeholder", "Search destinations, attractions, or experiences", 1, "flex-1", "bg-transparent", "outline-none", "text-sm", "md:text-base", "placeholder:text-[#999]"], [1, "bg-[#27AFCB]", "text-white", "px-6", "py-3", "text-sm", "font-semibold", "rounded-full", "whitespace-nowrap"], [1, "flex", "flex-wrap", "gap-4", "justify-center", "lg:justify-start"], [1, "bg-[#27AFCB]", "text-white", "px-6", "py-3", "rounded-xl", "font-semibold", "flex", "items-center", "gap-2"], ["viewBox", "0 0 24 24", "fill", "white", 1, "w-5", "h-5"], ["d", "M21 5H20.2C17.3 1.2 13.4-.4 9.4.1\n                 4.4.8.5 4.9 0 10c-.2 2.8.6 5.5\n                 2.3 7.7.5.6.7 1.4.7 2.3V21\n                 c0 1.7 1.3 3 3 3h7\n                 c1.7 0 3-1.3 3-3h.5\n                 c2.5 0 4.6-1.9 4.9-4.4"], [1, "bg-white/20", "border", "border-white/20", "backdrop-blur", "text-white", "px-6", "py-3", "rounded-xl", "font-semibold"], [1, "right-content", "relative", "w-[600px]", "overflow-visible", "py-[2rem]"], [1, "flex", "gap-[1rem]", "overflow-visible"], [1, "destinations", "relative"], [1, "hero-nav"], [1, "destinations", "relative", 3, "click"], [3, "src", "alt"], [1, "card-overlay", "absolute", "bottom-0", "left-0", "right-0", "py-[2rem]", "px-[1.5rem]"], [1, "text-white", "text-[16px]", "before:content-['']", "mb-[20px]", "before:block", "before:w-[30px]", "before:h-[5px]", "before:rounded-[10px]", "before:mb-[5px]", "before:bg-white"], [1, "text-[1.25rem]", "font-bold", "text-white", "font-extrabold", "mb-[1.5rem]", "uppercase", "tracking-[0%]"]], template: function HeroSectionComponent_Template(rf, ctx) {
    if (rf & 1) {
      \u0275\u0275elementStart(0, "section", 2, 0);
      \u0275\u0275element(2, "div", 3);
      \u0275\u0275elementStart(3, "div", 4)(4, "div", 5)(5, "p", 6);
      \u0275\u0275text(6, " Egyptian Zoo ");
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(7, "h1", 7);
      \u0275\u0275text(8, " Explore ");
      \u0275\u0275elementStart(9, "span", 8);
      \u0275\u0275text(10, "Egypt");
      \u0275\u0275elementEnd();
      \u0275\u0275element(11, "br");
      \u0275\u0275text(12, " Like Never Before ");
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(13, "p", 9);
      \u0275\u0275text(14, " Virtual Tours, Safety Tips & Smart Planning \u2013 Discover the land of pharaohs with confidence and wonder ");
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(15, "div", 10);
      \u0275\u0275namespaceSVG();
      \u0275\u0275elementStart(16, "svg", 11);
      \u0275\u0275element(17, "path", 12);
      \u0275\u0275elementEnd();
      \u0275\u0275namespaceHTML();
      \u0275\u0275element(18, "input", 13);
      \u0275\u0275elementStart(19, "button", 14);
      \u0275\u0275text(20, " Explore Now ");
      \u0275\u0275elementEnd()();
      \u0275\u0275elementStart(21, "div", 15)(22, "button", 16);
      \u0275\u0275namespaceSVG();
      \u0275\u0275elementStart(23, "svg", 17);
      \u0275\u0275element(24, "path", 18);
      \u0275\u0275elementEnd();
      \u0275\u0275text(25, " Watch Virtual Tour ");
      \u0275\u0275elementEnd();
      \u0275\u0275namespaceHTML();
      \u0275\u0275elementStart(26, "button", 19);
      \u0275\u0275text(27, " Get Started ");
      \u0275\u0275elementEnd()()();
      \u0275\u0275elementStart(28, "div", null, 1)(30, "div", 20)(31, "div", 21);
      \u0275\u0275repeaterCreate(32, HeroSectionComponent_For_33_Template, 7, 4, "div", 22, _forTrack0);
      \u0275\u0275elementEnd()()()();
      \u0275\u0275element(34, "div", 23);
      \u0275\u0275elementEnd();
    }
    if (rf & 2) {
      \u0275\u0275styleProp("background-image", "url(" + ctx.getBackgroundImage() + ")");
      \u0275\u0275advance(32);
      \u0275\u0275repeater(ctx.destinations);
    }
  }, dependencies: [CarouselModule, CommonModule], styles: ["\n\n.overlay[_ngcontent-%COMP%] {\n  background:\n    linear-gradient(\n      90deg,\n      rgba(0, 0, 0, 0.5) 0%,\n      rgba(0, 0, 0, 0.6) 50%,\n      rgba(0, 0, 0, 0.5) 100%);\n  z-index: 1;\n}\n.right-content[_ngcontent-%COMP%] {\n  flex: 0 0 auto;\n}\n.destinations[_ngcontent-%COMP%] {\n  flex: 0 0 280px;\n  height: 400px;\n  border-radius: 20px;\n  overflow: hidden;\n  cursor: pointer;\n  box-shadow: 0 20px 60px rgba(0, 0, 0, 0.5);\n}\n.destinations[_ngcontent-%COMP%]   img[_ngcontent-%COMP%] {\n  width: 100%;\n  height: 100%;\n  object-fit: cover;\n}\n.card-overlay[_ngcontent-%COMP%] {\n  background:\n    linear-gradient(\n      to top,\n      rgba(0, 0, 0, 0.9) 0%,\n      rgba(0, 0, 0, 0.6) 50%,\n      transparent 100%);\n}\n/*# sourceMappingURL=hero-section.component.css.map */"] });
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(HeroSectionComponent, [{
    type: Component,
    args: [{ selector: "app-hero-section", imports: [CarouselModule, CommonModule], template: `<section #destinationSection\r
    class="test hero bg-cover bg-center min-h-screen relative flex items-center justify-center overflow-hidden"\r
    [style.background-image]="'url(' + getBackgroundImage() + ')'">\r
    <div class="overlay absolute top-0 left-0 w-full h-full bg-black opacity-50"></div>\r
\r
    <!-- <div\r
        class="hero-content w-full mx-auto max-w-[1400px] px-[3rem] gap-[4rem] flex items-center justify-between relative z-[20]"> -->\r
\r
    <!-- Content -->\r
    <div class="relative z-10 w-full max-w-[80%] mx-auto \r
           flex flex-col lg:flex-row items-center lg:items-center\r
           gap-12 lg:gap-16 py-24">\r
\r
        <!-- ================= Left Content ================= -->\r
        <div class="max-w-[600px] text-center lg:text-left">\r
\r
            <p class="text-white text-xl md:text-2xl mb-5\r
               before:block before:w-[53px] before:h-[8px]\r
               before:bg-white before:rounded-full\r
               before:mb-4 mx-auto lg:mx-0">\r
                Egyptian Zoo\r
            </p>\r
\r
            <h1 class="text-white font-extrabold uppercase leading-tight\r
               text-3xl md:text-4xl lg:text-[3.5rem] mb-6">\r
                Explore\r
                <span class="text-[#FFBD45] inline-block">Egypt</span><br>\r
                Like Never Before\r
            </h1>\r
\r
            <p class="text-white/90 text-base md:text-lg leading-relaxed\r
               max-w-[500px] mb-10 mx-auto lg:mx-0">\r
                Virtual Tours, Safety Tips & Smart Planning \u2013\r
                Discover the land of pharaohs with confidence and wonder\r
            </p>\r
\r
            <!-- Search Bar -->\r
            <div class="bg-white rounded-full flex items-center gap-3\r
               px-6 py-2 mb-8 shadow-lg">\r
\r
                <svg class="text-[#666]" width="20" height="20" viewBox="0 0 24 24" fill="currentColor">\r
                    <path d="M15.5 14h-.79l-.28-.27C15.41 12.59 16 11.11 16 9.5\r
               16 5.91 13.09 3 9.5 3S3 5.91 3 9.5\r
               5.91 16 9.5 16c1.61 0 3.09-.59\r
               4.23-1.57l.27.28v.79l5 4.99L20.49 19l-4.99-5z" />\r
                </svg>\r
\r
                <input type="text" class="flex-1 bg-transparent outline-none text-sm md:text-base\r
                 placeholder:text-[#999]" placeholder="Search destinations, attractions, or experiences">\r
\r
                <button class="bg-[#27AFCB] text-white px-6 py-3\r
                 text-sm font-semibold rounded-full whitespace-nowrap">\r
                    Explore Now\r
                </button>\r
            </div>\r
\r
            <!-- Actions -->\r
            <div class="flex flex-wrap gap-4 justify-center lg:justify-start">\r
\r
                <button class="bg-[#27AFCB] text-white px-6 py-3\r
                 rounded-xl font-semibold flex items-center gap-2">\r
                    <svg class="w-5 h-5" viewBox="0 0 24 24" fill="white">\r
                        <path d="M21 5H20.2C17.3 1.2 13.4-.4 9.4.1\r
                 4.4.8.5 4.9 0 10c-.2 2.8.6 5.5\r
                 2.3 7.7.5.6.7 1.4.7 2.3V21\r
                 c0 1.7 1.3 3 3 3h7\r
                 c1.7 0 3-1.3 3-3h.5\r
                 c2.5 0 4.6-1.9 4.9-4.4" />\r
                    </svg>\r
                    Watch Virtual Tour\r
                </button>\r
\r
                <button class="bg-white/20 border border-white/20\r
                 backdrop-blur text-white px-6 py-3\r
                 rounded-xl font-semibold">\r
                    Get Started\r
                </button>\r
\r
            </div>\r
        </div>\r
\r
        <div #destination>\r
            <div class="right-content relative w-[600px] overflow-visible py-[2rem] ">\r
                <div class="flex gap-[1rem] overflow-visible  ">\r
                    @for(destination of destinations ; track destination.id){\r
                    <div class="destinations relative" (click)="changeSlide(destination.id)">\r
                        <img [src]="destination.image" [alt]="destination.name">\r
                        <div class="card-overlay absolute bottom-0 left-0 right-0 py-[2rem] px-[1.5rem]">\r
                            <div\r
                                class="text-white text-[16px] before:content-[''] mb-[20px] before:block before:w-[30px] before:h-[5px] before:rounded-[10px] before:mb-[5px] before:bg-white">\r
                                {{destination.name}} </div>\r
                            <div\r
                                class="text-[1.25rem] font-bold text-white  font-extrabold mb-[1.5rem] uppercase tracking-[0%]">\r
                                {{destination.title}}</div>\r
                        </div>\r
                    </div>\r
                    }\r
                </div>\r
            </div>\r
        </div>\r
\r
        <!-- <div class="w-100 right-content">\r
            <owl-carousel-o [options]="customOptions">\r
                @for(destination of destinations ; track destination.id){\r
                <ng-template carouselSlide [id]="$index.toString()">\r
                    <div class="destinations " (click)="changeSlide(destination.id)">\r
                        <img [src]="destination.image" [alt]="destination.name">\r
                        <div class="card-overlay absolute bottom-0 left-0 right-0 py-[2rem] px-[1.5rem]">\r
                            <div\r
                                class="text-white text-[16px] before:content-[''] mb-[20px] before:block before:w-[30px] before:h-[5px] before:rounded-[10px] before:mb-[5px] before:bg-white">\r
                                {{destination.name}} </div>\r
                            <div\r
                                class="text-[1.25rem] font-bold text-white  font-extrabold mb-[1.5rem] uppercase tracking-[0%]">\r
                                {{destination.title}}</div>\r
                        </div>\r
                    </div>\r
                </ng-template>\r
                }\r
\r
\r
            </owl-carousel-o>\r
        </div> -->\r
    </div>\r
    <!-- </div> -->\r
\r
    <div class="hero-nav"></div>\r
</section>`, styles: ["/* src/app/component/shared/hero-section/hero-section.component.scss */\n.overlay {\n  background:\n    linear-gradient(\n      90deg,\n      rgba(0, 0, 0, 0.5) 0%,\n      rgba(0, 0, 0, 0.6) 50%,\n      rgba(0, 0, 0, 0.5) 100%);\n  z-index: 1;\n}\n.right-content {\n  flex: 0 0 auto;\n}\n.destinations {\n  flex: 0 0 280px;\n  height: 400px;\n  border-radius: 20px;\n  overflow: hidden;\n  cursor: pointer;\n  box-shadow: 0 20px 60px rgba(0, 0, 0, 0.5);\n}\n.destinations img {\n  width: 100%;\n  height: 100%;\n  object-fit: cover;\n}\n.card-overlay {\n  background:\n    linear-gradient(\n      to top,\n      rgba(0, 0, 0, 0.9) 0%,\n      rgba(0, 0, 0, 0.6) 50%,\n      transparent 100%);\n}\n/*# sourceMappingURL=hero-section.component.css.map */\n"] }]
  }], null, { destination: [{
    type: ViewChild,
    args: ["destination"]
  }], destinationSection: [{
    type: ViewChild,
    args: ["destinationSection"]
  }] });
})();
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && \u0275setClassDebugInfo(HeroSectionComponent, { className: "HeroSectionComponent", filePath: "component/shared/hero-section/hero-section.component.ts", lineNumber: 13 });
})();

// src/app/component/shared/filter/filter.component.ts
function FilterComponent_For_2_Template(rf, ctx) {
  if (rf & 1) {
    const _r1 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "span", 2);
    \u0275\u0275listener("click", function FilterComponent_For_2_Template_span_click_0_listener() {
      const $index_r2 = \u0275\u0275restoreView(_r1).$index;
      const ctx_r2 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r2.clickFilter($index_r2));
    });
    \u0275\u0275text(1);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const filter_r4 = ctx.$implicit;
    const $index_r2 = ctx.$index;
    const ctx_r2 = \u0275\u0275nextContext();
    \u0275\u0275classProp("bg-[#FFBD45]", ctx_r2.index === $index_r2)("text-white", ctx_r2.index === $index_r2);
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1(" ", filter_r4, " ");
  }
}
var FilterComponent = class _FilterComponent {
  index = 0;
  filter = ["All", "Top Destinations", "Food", "Nature", "Culture", "Spiritual Sites"];
  clickFilter(filter) {
    this.index = filter;
  }
  static \u0275fac = function FilterComponent_Factory(__ngFactoryType__) {
    return new (__ngFactoryType__ || _FilterComponent)();
  };
  static \u0275cmp = /* @__PURE__ */ \u0275\u0275defineComponent({ type: _FilterComponent, selectors: [["app-filter"]], decls: 3, vars: 0, consts: [[1, "flex", "gap-3", "overflow-x-auto", "scrollbar-hide", "py-2"], [1, "whitespace-nowrap", "px-4", "py-2", "text-sm", "rounded-full", "border", "cursor-pointer", "transition", "bg-[#27AFCB14]", "border-[#D4D4D4]", "hover:bg-[#27AFCB30]", 3, "bg-[#FFBD45]", "text-white"], [1, "whitespace-nowrap", "px-4", "py-2", "text-sm", "rounded-full", "border", "cursor-pointer", "transition", "bg-[#27AFCB14]", "border-[#D4D4D4]", "hover:bg-[#27AFCB30]", 3, "click"]], template: function FilterComponent_Template(rf, ctx) {
    if (rf & 1) {
      \u0275\u0275elementStart(0, "div", 0);
      \u0275\u0275repeaterCreate(1, FilterComponent_For_2_Template, 2, 5, "span", 1, \u0275\u0275repeaterTrackByIndex);
      \u0275\u0275elementEnd();
    }
    if (rf & 2) {
      \u0275\u0275advance();
      \u0275\u0275repeater(ctx.filter);
    }
  }, encapsulation: 2 });
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(FilterComponent, [{
    type: Component,
    args: [{ selector: "app-filter", imports: [], template: '<div class="flex  gap-3 overflow-x-auto scrollbar-hide py-2">\r\n    @for (filter of filter; track $index) {\r\n    <span class="whitespace-nowrap px-4 py-2 text-sm rounded-full border cursor-pointer transition\r\n                             bg-[#27AFCB14] border-[#D4D4D4]\r\n                             hover:bg-[#27AFCB30]" [class.bg-[#FFBD45]]="index === $index"\r\n        [class.text-white]="index === $index" (click)="clickFilter($index)">\r\n        {{ filter }}\r\n    </span>\r\n    }\r\n</div>' }]
  }], null, null);
})();
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && \u0275setClassDebugInfo(FilterComponent, { className: "FilterComponent", filePath: "component/shared/filter/filter.component.ts", lineNumber: 9 });
})();

// src/app/component/shared/discover/discover.component.ts
var _c02 = ["discover"];
var _c12 = ["chair"];
var _c2 = ["cards"];
var _c3 = ["filters"];
var _c4 = ["titleImage"];
var _c5 = ["title"];
function DiscoverComponent_For_31_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 22)(1, "div", 23);
    \u0275\u0275element(2, "img", 24);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(3, "div", 25);
    \u0275\u0275namespaceSVG();
    \u0275\u0275elementStart(4, "svg", 26);
    \u0275\u0275element(5, "path", 27);
    \u0275\u0275elementEnd()()();
  }
  if (rf & 2) {
    const img_r1 = ctx.$implicit;
    \u0275\u0275advance(2);
    \u0275\u0275property("src", img_r1, \u0275\u0275sanitizeUrl);
  }
}
var DiscoverComponent = class _DiscoverComponent {
  discover;
  chair;
  cards;
  filters;
  titleImage;
  title;
  index = 0;
  filter = ["All", "Top Destinations", "Food", "Nature", "Culture", "Spiritual Sites"];
  platformId = inject(PLATFORM_ID);
  isBrowser = isPlatformBrowser(this.platformId);
  clickFilter(filter) {
    this.index = filter;
  }
  someImg = [
    "./Image/discover/a621c761d098c6179a614b11d0796eb70b39de90.jpg",
    "./Image/discover/99e4bc8fae70f669d4d022f9c8487eee5068cf9f.jpg",
    "./Image/discover/8867ce6942bad855a1e5091bd8b78815e35c3fb0.jpg",
    "./Image/discover/c86c01fea9303701dae0282d5e04bd0fe77ce724.jpg",
    "./Image/discover/a621c761d098c6179a614b11d0796eb70b39de90.jpg",
    "./Image/discover/99e4bc8fae70f669d4d022f9c8487eee5068cf9f.jpg"
  ];
  ngAfterViewInit() {
    if (!this.isBrowser)
      return;
    gsapWithCSS.registerPlugin(ScrollTrigger2);
    const tl = gsapWithCSS.timeline({
      scrollTrigger: {
        trigger: this.discover.nativeElement,
        start: "top bottom",
        end: "bottom top",
        scrub: true
      }
    });
    tl.fromTo(this.chair.nativeElement, {
      x: -150,
      // كان -150
      rotate: -90,
      // كان -90
      opacity: 0
    }, {
      x: 0,
      rotate: 0,
      opacity: 1,
      ease: "none"
    });
    tl.fromTo(this.title.nativeElement, { y: -100, opacity: 0 }, { y: 0, opacity: 1, ease: "none" }, 0);
    tl.fromTo(this.cards.nativeElement, { x: 300, opacity: 0.3 }, { x: 0, opacity: 1, ease: "none" }, 0);
    tl.fromTo(this.filters.nativeElement, {
      x: -300,
      // كان -300
      opacity: 0.3,
      ease: "none"
    }, { x: 0, opacity: 1, ease: "none" }, 0);
    tl.to(this.chair.nativeElement, {
      x: -150,
      rotate: -90,
      opacity: 0,
      ease: "none"
    });
    tl.to(this.cards.nativeElement, {
      x: 300,
      // كان +300
      opacity: 0.3,
      ease: "none"
    }, "<");
    tl.to(this.filters.nativeElement, {
      x: -300,
      // كان -300
      opacity: 0.3,
      ease: "none"
    }, "<");
    tl.to(this.title.nativeElement, {
      y: -100,
      // كان -100
      opacity: 0,
      ease: "none"
    }, "<");
  }
  static \u0275fac = function DiscoverComponent_Factory(__ngFactoryType__) {
    return new (__ngFactoryType__ || _DiscoverComponent)();
  };
  static \u0275cmp = /* @__PURE__ */ \u0275\u0275defineComponent({ type: _DiscoverComponent, selectors: [["app-discover"]], viewQuery: function DiscoverComponent_Query(rf, ctx) {
    if (rf & 1) {
      \u0275\u0275viewQuery(_c02, 5);
      \u0275\u0275viewQuery(_c12, 5);
      \u0275\u0275viewQuery(_c2, 5);
      \u0275\u0275viewQuery(_c3, 5);
      \u0275\u0275viewQuery(_c4, 5);
      \u0275\u0275viewQuery(_c5, 5);
    }
    if (rf & 2) {
      let _t;
      \u0275\u0275queryRefresh(_t = \u0275\u0275loadQuery()) && (ctx.discover = _t.first);
      \u0275\u0275queryRefresh(_t = \u0275\u0275loadQuery()) && (ctx.chair = _t.first);
      \u0275\u0275queryRefresh(_t = \u0275\u0275loadQuery()) && (ctx.cards = _t.first);
      \u0275\u0275queryRefresh(_t = \u0275\u0275loadQuery()) && (ctx.filters = _t.first);
      \u0275\u0275queryRefresh(_t = \u0275\u0275loadQuery()) && (ctx.titleImage = _t.first);
      \u0275\u0275queryRefresh(_t = \u0275\u0275loadQuery()) && (ctx.title = _t.first);
    }
  }, decls: 32, vars: 0, consts: [["discover", ""], ["title", ""], ["filters", ""], ["titleImage", ""], ["chair", ""], ["cards", ""], [1, "min-h-screen", "flex", "items-center", "bg-[#FFFAF2]", "z-[99999]"], [1, "overflow-hidden"], [1, "relative"], [1, "max-w-[1440px]", "mx-auto", "px-4"], [1, "flex", "flex-col", "lg:flex-row", "lg:items-center", "lg:justify-between", "gap-10"], [1, "max-w-[620px]"], [1, "w-[40px]", "h-[4px]", "bg-[#FFBD45]", "mb-3"], [1, "text-3xl", "md:text-4xl", "lg:text-[50px]", "font-medium", "leading-tight", "mb-3"], [1, "text-[#FFBD45]"], [1, "text-base", "md:text-lg", "leading-relaxed", "mb-6"], [1, "hidden", "lg:block", "absolute", "right-[-60px]", "top-1/2", "-translate-y-1/2", "rotate-[270deg]"], ["src", "./Image/8798644912f70ed03f6d9e83240fad3e4d939aa4.png", "alt", "Discover Egypt's Treasures"], [1, "overflow-hidden", "relative"], [1, "absolute", "top-1/2", "-translate-y-1/2", "left-0"], ["src", "./Image/6efaf930681b892c32678b6477a56f91dfeadf71.png", "alt", ""], [1, "flex", "gap-6", "overflow-visible", "mt-6", "py-6", "w-[1940px]", "mx-auto"], [1, "relative", "start-[200px]", "flex", "flex-col", "items-center", "min-w-[281px]"], [1, "w-[281px]", "h-[434px]", "rounded-full", "overflow-hidden"], ["alt", "", 1, "w-full", "h-full", "object-cover", 3, "src"], [1, "absolute", "bottom-[-50px]", "w-[116px]", "h-[116px]", "rounded-[50%]", "bg-white", "flex", "items-center", "justify-center", "overflow-hidden", "shadow-md"], ["width", "50", "height", "50", "viewBox", "0 0 50 50", "fill", "none", "xmlns", "http://www.w3.org/2000/svg"], ["d", "M50 9.375C50 4.20625 45.7937 0 40.625 0H9.375C4.20625 0 0 4.20625 0 9.375C0 14.1875 3.65833 18.1187 8.33333 18.6437V43.75H7.29167C5.56875 43.75 4.16667 45.1521 4.16667 46.875C4.16667 48.5979 5.56875 50 7.29167 50H42.7083C44.4312 50 45.8333 48.5979 45.8333 46.875C45.8333 45.1521 44.4312 43.75 42.7083 43.75H41.6667V18.6437C46.3417 18.1187 50 14.1875 50 9.375ZM2.08333 9.375C2.08333 5.35417 5.35417 2.08333 9.375 2.08333H40.625C44.6458 2.08333 47.9167 5.35417 47.9167 9.375C47.9167 13.3958 44.6458 16.6667 40.625 16.6667C36.6042 16.6667 33.3333 13.3958 33.3333 9.375C33.3333 8.75833 33.4104 8.14583 33.5625 7.55C33.7042 6.99375 33.3687 6.425 32.8125 6.28333C32.2625 6.14375 31.6896 6.47708 31.5458 7.03333C31.35 7.79583 31.25 8.58542 31.25 9.375C31.25 12.3354 32.6562 14.9479 34.8042 16.6667H15.1958C17.3458 14.9479 18.75 12.3354 18.75 9.375C18.75 8.58542 18.65 7.79583 18.4542 7.03333C18.3104 6.475 17.7396 6.13958 17.1875 6.28333C16.6292 6.42708 16.2937 6.99375 16.4375 7.55C16.5896 8.14583 16.6667 8.75833 16.6667 9.375C16.6667 13.3958 13.3958 16.6667 9.375 16.6667C5.35417 16.6667 2.08333 13.3958 2.08333 9.375ZM43.75 46.875C43.75 47.45 43.2833 47.9167 42.7083 47.9167H7.29167C6.71667 47.9167 6.25 47.45 6.25 46.875C6.25 46.3 6.71667 45.8333 7.29167 45.8333H42.7083C43.2833 45.8333 43.75 46.3 43.75 46.875ZM20.8333 43.75H18.75V26.0417C18.75 25.4667 19.2167 25 19.7917 25C20.3667 25 20.8333 25.4667 20.8333 26.0417V43.75ZM31.25 43.75H29.1667V26.0417C29.1667 25.4667 29.6333 25 30.2083 25C30.7833 25 31.25 25.4667 31.25 26.0417V43.75ZM33.3333 43.75V26.0417C33.3333 24.3187 31.9312 22.9167 30.2083 22.9167C28.4854 22.9167 27.0833 24.3187 27.0833 26.0417V43.75H22.9167V26.0417C22.9167 24.3187 21.5146 22.9167 19.7917 22.9167C18.0687 22.9167 16.6667 24.3187 16.6667 26.0417V43.75H10.4167V18.75H39.5833V43.75H33.3333ZM14.5833 9.375C14.5833 6.50417 12.2458 4.16667 9.375 4.16667C6.50417 4.16667 4.16667 6.50417 4.16667 9.375C4.16667 12.2458 6.50417 14.5833 9.375 14.5833C12.2458 14.5833 14.5833 12.2458 14.5833 9.375ZM6.25 9.375C6.25 7.65208 7.65208 6.25 9.375 6.25C11.0979 6.25 12.5 7.65208 12.5 9.375C12.5 11.0979 11.0979 12.5 9.375 12.5C7.65208 12.5 6.25 11.0979 6.25 9.375ZM40.625 14.5833C43.4958 14.5833 45.8333 12.2458 45.8333 9.375C45.8333 6.50417 43.4958 4.16667 40.625 4.16667C37.7542 4.16667 35.4167 6.50417 35.4167 9.375C35.4167 12.2458 37.7542 14.5833 40.625 14.5833ZM40.625 6.25C42.3479 6.25 43.75 7.65208 43.75 9.375C43.75 11.0979 42.3479 12.5 40.625 12.5C38.9021 12.5 37.5 11.0979 37.5 9.375C37.5 7.65208 38.9021 6.25 40.625 6.25Z", "fill", "#FFBD45"]], template: function DiscoverComponent_Template(rf, ctx) {
    if (rf & 1) {
      \u0275\u0275elementStart(0, "section", 6, 0)(2, "div", 7)(3, "div", 8)(4, "div", 9)(5, "div", 10)(6, "div", 11)(7, "div", null, 1);
      \u0275\u0275element(9, "div", 12);
      \u0275\u0275elementStart(10, "h2", 13);
      \u0275\u0275text(11, " Discover ");
      \u0275\u0275elementStart(12, "span", 14);
      \u0275\u0275text(13, "Egypt's");
      \u0275\u0275elementEnd();
      \u0275\u0275text(14, " Treasures ");
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(15, "p", 15);
      \u0275\u0275text(16, " Explore stunning visuals of Egypt's most captivating destinations ");
      \u0275\u0275elementEnd()();
      \u0275\u0275elementStart(17, "div", null, 2);
      \u0275\u0275element(19, "app-filter");
      \u0275\u0275elementEnd()();
      \u0275\u0275elementStart(20, "div", null, 3)(22, "div", 16);
      \u0275\u0275element(23, "img", 17);
      \u0275\u0275elementEnd()()()()();
      \u0275\u0275elementStart(24, "div", 18)(25, "div", 19, 4);
      \u0275\u0275element(27, "img", 20);
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(28, "div", 21, 5);
      \u0275\u0275repeaterCreate(30, DiscoverComponent_For_31_Template, 6, 1, "div", 22, \u0275\u0275repeaterTrackByIndex);
      \u0275\u0275elementEnd()()()();
    }
    if (rf & 2) {
      \u0275\u0275advance(30);
      \u0275\u0275repeater(ctx.someImg);
    }
  }, dependencies: [FilterComponent], styles: ["\n\n.active[_ngcontent-%COMP%] {\n  background-color: #27AFCB;\n  border-radius: 23px;\n  gap: 10px;\n  color: white;\n  width: fit-content;\n  transition: all 0.3s ease-in-out;\n}\n.card-discover[_ngcontent-%COMP%] {\n  flex: 0 0 280px;\n  height: 434px;\n  border-radius: 20px;\n  overflow: hidden;\n  cursor: pointer;\n  box-shadow: 0 20px 60px rgba(0, 0, 0, 0.5);\n}\n.card-discover[_ngcontent-%COMP%]   img[_ngcontent-%COMP%] {\n  width: 100%;\n  height: 100%;\n  object-fit: cover;\n}\n/*# sourceMappingURL=discover.component.css.map */"] });
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(DiscoverComponent, [{
    type: Component,
    args: [{ selector: "app-discover", imports: [FilterComponent], template: `<section #discover class="min-h-screen flex items-center  bg-[#FFFAF2] z-[99999] ">\r
    <div class="overflow-hidden ">\r
        <!-- ================= Header ================= -->\r
        <div class="relative">\r
            <div class="max-w-[1440px] mx-auto px-4">\r
                <div class="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-10">\r
\r
                    <!-- Right Title -->\r
                    <div class="max-w-[620px]">\r
                        <div #title>\r
                            <div class="w-[40px] h-[4px] bg-[#FFBD45] mb-3"></div>\r
\r
                            <h2 class="text-3xl md:text-4xl lg:text-[50px] font-medium leading-tight mb-3">\r
                                Discover <span class="text-[#FFBD45]">Egypt's</span> Treasures\r
                            </h2>\r
\r
                            <p class="text-base md:text-lg leading-relaxed mb-6">\r
                                Explore stunning visuals of Egypt's most captivating destinations\r
                            </p>\r
                        </div>\r
\r
                        <!-- Filters -->\r
                        <div #filters>\r
                            <app-filter></app-filter>\r
                        </div>\r
                    </div>\r
\r
                    <!-- Decorative Title Image -->\r
                    <div #titleImage>\r
                        <div class="hidden lg:block absolute right-[-60px] top-1/2 -translate-y-1/2 rotate-[270deg]">\r
                            <img src="./Image/8798644912f70ed03f6d9e83240fad3e4d939aa4.png"\r
                                alt="Discover Egypt's Treasures" />\r
                        </div>\r
                    </div>\r
\r
                </div>\r
            </div>\r
        </div>\r
        <div class="overflow-hidden relative">\r
            <div #chair class=" absolute top-1/2 -translate-y-1/2 left-0">\r
                <img src="./Image/6efaf930681b892c32678b6477a56f91dfeadf71.png" alt="">\r
            </div>\r
            <div #cards class="flex gap-6 overflow-visible mt-6 py-6 w-[1940px] mx-auto">\r
                <!-- Card -->\r
                @for(img of someImg ; track $index){\r
                <div class="relative start-[200px] flex flex-col items-center min-w-[281px]">\r
\r
                    <!-- Image -->\r
                    <div class="w-[281px] h-[434px] rounded-full overflow-hidden">\r
                        <img [src]="img" class="w-full h-full object-cover" alt="" />\r
                    </div>\r
\r
                    <!-- Icon -->\r
                    <div\r
                        class="absolute bottom-[-50px] w-[116px] h-[116px] rounded-[50%] bg-white flex items-center justify-center overflow-hidden shadow-md">\r
                        <svg width="50" height="50" viewBox="0 0 50 50" fill="none" xmlns="http://www.w3.org/2000/svg">\r
                            <path\r
                                d="M50 9.375C50 4.20625 45.7937 0 40.625 0H9.375C4.20625 0 0 4.20625 0 9.375C0 14.1875 3.65833 18.1187 8.33333 18.6437V43.75H7.29167C5.56875 43.75 4.16667 45.1521 4.16667 46.875C4.16667 48.5979 5.56875 50 7.29167 50H42.7083C44.4312 50 45.8333 48.5979 45.8333 46.875C45.8333 45.1521 44.4312 43.75 42.7083 43.75H41.6667V18.6437C46.3417 18.1187 50 14.1875 50 9.375ZM2.08333 9.375C2.08333 5.35417 5.35417 2.08333 9.375 2.08333H40.625C44.6458 2.08333 47.9167 5.35417 47.9167 9.375C47.9167 13.3958 44.6458 16.6667 40.625 16.6667C36.6042 16.6667 33.3333 13.3958 33.3333 9.375C33.3333 8.75833 33.4104 8.14583 33.5625 7.55C33.7042 6.99375 33.3687 6.425 32.8125 6.28333C32.2625 6.14375 31.6896 6.47708 31.5458 7.03333C31.35 7.79583 31.25 8.58542 31.25 9.375C31.25 12.3354 32.6562 14.9479 34.8042 16.6667H15.1958C17.3458 14.9479 18.75 12.3354 18.75 9.375C18.75 8.58542 18.65 7.79583 18.4542 7.03333C18.3104 6.475 17.7396 6.13958 17.1875 6.28333C16.6292 6.42708 16.2937 6.99375 16.4375 7.55C16.5896 8.14583 16.6667 8.75833 16.6667 9.375C16.6667 13.3958 13.3958 16.6667 9.375 16.6667C5.35417 16.6667 2.08333 13.3958 2.08333 9.375ZM43.75 46.875C43.75 47.45 43.2833 47.9167 42.7083 47.9167H7.29167C6.71667 47.9167 6.25 47.45 6.25 46.875C6.25 46.3 6.71667 45.8333 7.29167 45.8333H42.7083C43.2833 45.8333 43.75 46.3 43.75 46.875ZM20.8333 43.75H18.75V26.0417C18.75 25.4667 19.2167 25 19.7917 25C20.3667 25 20.8333 25.4667 20.8333 26.0417V43.75ZM31.25 43.75H29.1667V26.0417C29.1667 25.4667 29.6333 25 30.2083 25C30.7833 25 31.25 25.4667 31.25 26.0417V43.75ZM33.3333 43.75V26.0417C33.3333 24.3187 31.9312 22.9167 30.2083 22.9167C28.4854 22.9167 27.0833 24.3187 27.0833 26.0417V43.75H22.9167V26.0417C22.9167 24.3187 21.5146 22.9167 19.7917 22.9167C18.0687 22.9167 16.6667 24.3187 16.6667 26.0417V43.75H10.4167V18.75H39.5833V43.75H33.3333ZM14.5833 9.375C14.5833 6.50417 12.2458 4.16667 9.375 4.16667C6.50417 4.16667 4.16667 6.50417 4.16667 9.375C4.16667 12.2458 6.50417 14.5833 9.375 14.5833C12.2458 14.5833 14.5833 12.2458 14.5833 9.375ZM6.25 9.375C6.25 7.65208 7.65208 6.25 9.375 6.25C11.0979 6.25 12.5 7.65208 12.5 9.375C12.5 11.0979 11.0979 12.5 9.375 12.5C7.65208 12.5 6.25 11.0979 6.25 9.375ZM40.625 14.5833C43.4958 14.5833 45.8333 12.2458 45.8333 9.375C45.8333 6.50417 43.4958 4.16667 40.625 4.16667C37.7542 4.16667 35.4167 6.50417 35.4167 9.375C35.4167 12.2458 37.7542 14.5833 40.625 14.5833ZM40.625 6.25C42.3479 6.25 43.75 7.65208 43.75 9.375C43.75 11.0979 42.3479 12.5 40.625 12.5C38.9021 12.5 37.5 11.0979 37.5 9.375C37.5 7.65208 38.9021 6.25 40.625 6.25Z"\r
                                fill="#FFBD45" />\r
                        </svg>\r
\r
                    </div>\r
\r
                </div>\r
                }\r
            </div>\r
        </div>\r
    </div>\r
</section>`, styles: ["/* src/app/component/shared/discover/discover.component.scss */\n.active {\n  background-color: #27AFCB;\n  border-radius: 23px;\n  gap: 10px;\n  color: white;\n  width: fit-content;\n  transition: all 0.3s ease-in-out;\n}\n.card-discover {\n  flex: 0 0 280px;\n  height: 434px;\n  border-radius: 20px;\n  overflow: hidden;\n  cursor: pointer;\n  box-shadow: 0 20px 60px rgba(0, 0, 0, 0.5);\n}\n.card-discover img {\n  width: 100%;\n  height: 100%;\n  object-fit: cover;\n}\n/*# sourceMappingURL=discover.component.css.map */\n"] }]
  }], null, { discover: [{
    type: ViewChild,
    args: ["discover"]
  }], chair: [{
    type: ViewChild,
    args: ["chair"]
  }], cards: [{
    type: ViewChild,
    args: ["cards"]
  }], filters: [{
    type: ViewChild,
    args: ["filters"]
  }], titleImage: [{
    type: ViewChild,
    args: ["titleImage"]
  }], title: [{
    type: ViewChild,
    args: ["title"]
  }] });
})();
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && \u0275setClassDebugInfo(DiscoverComponent, { className: "DiscoverComponent", filePath: "component/shared/discover/discover.component.ts", lineNumber: 14 });
})();

// src/app/component/shared/secound-card/secound-card.component.ts
var SecoundCardComponent = class _SecoundCardComponent {
  destination = "";
  static \u0275fac = function SecoundCardComponent_Factory(__ngFactoryType__) {
    return new (__ngFactoryType__ || _SecoundCardComponent)();
  };
  static \u0275cmp = /* @__PURE__ */ \u0275\u0275defineComponent({ type: _SecoundCardComponent, selectors: [["app-secound-card"]], inputs: { destination: "destination" }, decls: 7, vars: 2, consts: [[1, "overflow-hidden", "rounded-[20px]", "relative", "max-h-[400px]", "flex", "flex-col"], [1, "w-full", "h-[400px]", "object-cover", 3, "src", "alt"], [1, "card-overlay", "absolute", "bottom-0", "left-0", "right-0", "p-6", "bg-black/50", "flex", "flex-col", "justify-end", "h-full"], [1, "text-white", "text-[16px]", "mb-5", "before:content-['']", "before:block", "before:w-[30px]", "before:h-[5px]", "before:rounded-[10px]", "before:mb-[5px]", "before:bg-white"], [1, "text-[12px]", "font-extrabold", "text-white"]], template: function SecoundCardComponent_Template(rf, ctx) {
    if (rf & 1) {
      \u0275\u0275elementStart(0, "div", 0);
      \u0275\u0275element(1, "img", 1);
      \u0275\u0275elementStart(2, "div", 2)(3, "div", 3);
      \u0275\u0275text(4, " Eco Tourism ");
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(5, "div", 4);
      \u0275\u0275text(6, " Explore ancient temples, tombs, and museums that tell the story of one of humanity's oldest civilizations. ");
      \u0275\u0275elementEnd()()();
    }
    if (rf & 2) {
      \u0275\u0275advance();
      \u0275\u0275property("src", ctx.destination, \u0275\u0275sanitizeUrl)("alt", ctx.destination);
    }
  }, encapsulation: 2 });
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(SecoundCardComponent, [{
    type: Component,
    args: [{ selector: "app-secound-card", imports: [], template: `<div class="overflow-hidden rounded-[20px] relative max-h-[400px] flex flex-col">\r
    <img [src]="destination" [alt]="destination" class="w-full h-[400px] object-cover">\r
\r
    <div class="card-overlay absolute bottom-0 left-0 right-0 p-6 bg-black/50 flex flex-col justify-end h-full">\r
\r
        <div\r
            class="text-white text-[16px] mb-5 before:content-[''] before:block before:w-[30px] before:h-[5px] before:rounded-[10px] before:mb-[5px] before:bg-white">\r
            Eco Tourism\r
        </div>\r
\r
        <div class="text-[12px] font-extrabold text-white">\r
            Explore ancient temples, tombs, and museums that tell the story of one of humanity's oldest civilizations.\r
        </div>\r
\r
    </div>\r
</div>` }]
  }], null, { destination: [{
    type: Input
  }] });
})();
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && \u0275setClassDebugInfo(SecoundCardComponent, { className: "SecoundCardComponent", filePath: "component/shared/secound-card/secound-card.component.ts", lineNumber: 9 });
})();

// src/app/component/shared/tourism/tourism.component.ts
var _c03 = ["title"];
var _c13 = ["tourism"];
var _c22 = ["imgTourism"];
function TourismComponent_For_21_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 15);
    \u0275\u0275element(1, "img", 16);
    \u0275\u0275elementStart(2, "div", 17)(3, "div", 18);
    \u0275\u0275text(4, " Eco Tourism ");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(5, "div", 19);
    \u0275\u0275text(6, " Explore ancient temples, tombs, and museums that tell the story of one of humanity's oldest civilizations.");
    \u0275\u0275elementEnd()()();
  }
  if (rf & 2) {
    const destination_r1 = ctx.$implicit;
    \u0275\u0275advance();
    \u0275\u0275property("src", destination_r1, \u0275\u0275sanitizeUrl)("alt", destination_r1);
  }
}
var TourismComponent = class _TourismComponent {
  title;
  tourism;
  imgTourism;
  platformId = inject(PLATFORM_ID);
  isBrowser = isPlatformBrowser(this.platformId);
  someImg = [
    "./Image/discover/a621c761d098c6179a614b11d0796eb70b39de90.jpg",
    "./Image/discover/99e4bc8fae70f669d4d022f9c8487eee5068cf9f.jpg",
    "./Image/discover/8867ce6942bad855a1e5091bd8b78815e35c3fb0.jpg",
    "./Image/discover/c86c01fea9303701dae0282d5e04bd0fe77ce724.jpg"
  ];
  ngAfterViewInit() {
    if (!this.isBrowser)
      return;
    gsapWithCSS.registerPlugin(ScrollTrigger2);
    const tl = gsapWithCSS.timeline({
      scrollTrigger: {
        trigger: this.tourism.nativeElement,
        start: "top bottom",
        end: "-50% top",
        scrub: true
      }
    });
    tl.fromTo(this.title.nativeElement, { y: -100, opacity: 0 }, { y: 0, opacity: 1, ease: "none" }, 0);
    tl.fromTo(this.imgTourism.nativeElement, {
      x: -150,
      // كان -150
      rotate: -90,
      // كان -90
      opacity: 0
    }, {
      x: 0,
      rotate: 0,
      opacity: 1,
      ease: "none"
    });
  }
  static \u0275fac = function TourismComponent_Factory(__ngFactoryType__) {
    return new (__ngFactoryType__ || _TourismComponent)();
  };
  static \u0275cmp = /* @__PURE__ */ \u0275\u0275defineComponent({ type: _TourismComponent, selectors: [["app-tourism"]], viewQuery: function TourismComponent_Query(rf, ctx) {
    if (rf & 1) {
      \u0275\u0275viewQuery(_c03, 5);
      \u0275\u0275viewQuery(_c13, 5);
      \u0275\u0275viewQuery(_c22, 5);
    }
    if (rf & 2) {
      let _t;
      \u0275\u0275queryRefresh(_t = \u0275\u0275loadQuery()) && (ctx.title = _t.first);
      \u0275\u0275queryRefresh(_t = \u0275\u0275loadQuery()) && (ctx.tourism = _t.first);
      \u0275\u0275queryRefresh(_t = \u0275\u0275loadQuery()) && (ctx.imgTourism = _t.first);
    }
  }, decls: 22, vars: 0, consts: [["tourism", ""], ["imgTourism", ""], ["title", ""], [1, "h-screen", "overflow-hidden"], [1, "relative"], [1, "absolute", "top-[10rem]", "-translate-y-1/2", "left-0"], ["src", "./Image/bdd58e8620249e1f20907c7fdbe7d2e8e0f40c52.png", "alt", "Discover Egypt's Treasures"], [1, "w-[1440px]", "mx-auto"], [1, "main-title", "flex", "justify-center"], [1, "right-title", "text-center"], [1, "w-[144px]", "m-auto", "h-[4px]", "bg-[#FFBD45]"], [1, "text-[50px]", "heading-[38px]", "font-medium", "mb-2"], [1, "text-[#FFBD45]"], [1, "discription", "font-medium", "fs-[18px]", "leading-[38px]", "mb-6", "max-w-[700px]"], [1, "flex", "gap-[2rem]", "overflow-visible", "my-[100px]"], [1, "w-[25%]", "overflow-hidden", "max-h-[400px]", "rounded-[20px]", "relative"], [1, "w-full", "h-full", "object-cover", 3, "src", "alt"], [1, "card-overlay", "absolute", "bottom-0", "left-0", "right-0", "py-[2rem]", "px-[1.5rem]"], [1, "text-white", "text-[16px]", "before:content-['']", "mb-[20px]", "before:block", "before:w-[30px]", "before:h-[5px]", "before:rounded-[10px]", "before:mb-[5px]", "before:bg-white"], [1, "text-[12px]", "font-bold", "text-white", "font-extrabold", "mb-[1.5rem]"]], template: function TourismComponent_Template(rf, ctx) {
    if (rf & 1) {
      \u0275\u0275elementStart(0, "section", 3, 0)(2, "div", 4)(3, "div", null, 1)(5, "div", 5);
      \u0275\u0275element(6, "img", 6);
      \u0275\u0275elementEnd()();
      \u0275\u0275elementStart(7, "div", 7)(8, "div", null, 2)(10, "div", 8)(11, "div", 9);
      \u0275\u0275element(12, "div", 10);
      \u0275\u0275elementStart(13, "h2", 11);
      \u0275\u0275text(14, "Types of Tourism\xA0in ");
      \u0275\u0275elementStart(15, "span", 12);
      \u0275\u0275text(16, "Egypt");
      \u0275\u0275elementEnd()();
      \u0275\u0275elementStart(17, "p", 13);
      \u0275\u0275text(18, " Whether you seek ancient mysteries, thrilling adventures, or peaceful retreats, Egypt offers something extraordinary for every travelers ");
      \u0275\u0275elementEnd()()()();
      \u0275\u0275elementStart(19, "div", 14);
      \u0275\u0275repeaterCreate(20, TourismComponent_For_21_Template, 7, 2, "div", 15, \u0275\u0275repeaterTrackByIdentity);
      \u0275\u0275elementEnd()()()();
    }
    if (rf & 2) {
      \u0275\u0275advance(20);
      \u0275\u0275repeater(ctx.someImg);
    }
  }, styles: ["\n\n.destinations[_ngcontent-%COMP%] {\n  height: 400px;\n  border-radius: 20px;\n  overflow: hidden;\n  cursor: pointer;\n  box-shadow: 0 20px 60px rgba(0, 0, 0, 0.5);\n}\n.destinations[_ngcontent-%COMP%]   img[_ngcontent-%COMP%] {\n  width: 100%;\n  height: 100%;\n  object-fit: cover;\n}\n/*# sourceMappingURL=tourism.component.css.map */"] });
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(TourismComponent, [{
    type: Component,
    args: [{ selector: "app-tourism", imports: [SecoundCardComponent], template: `<section #tourism class="h-screen overflow-hidden">\r
    <div class=" relative">\r
        <div #imgTourism>\r
            <div class="absolute top-[10rem] -translate-y-1/2 left-0">\r
                <img src="./Image/bdd58e8620249e1f20907c7fdbe7d2e8e0f40c52.png" alt="Discover Egypt's Treasures">\r
            </div>\r
        </div>\r
        <div class="w-[1440px] mx-auto">\r
            <div #title>\r
                <div class="main-title flex justify-center ">\r
                    <div class="right-title text-center">\r
                        <div class="w-[144px] m-auto h-[4px] bg-[#FFBD45]"></div>\r
                        <h2 class="text-[50px] heading-[38px] font-medium mb-2">Types of Tourism\xA0in <span\r
                                class="text-[#FFBD45]">Egypt</span>\r
                        </h2>\r
                        <p class="discription font-medium fs-[18px] leading-[38px] mb-6 max-w-[700px]">\r
                            Whether you seek ancient mysteries, thrilling adventures, or peaceful retreats, Egypt offers\r
                            something extraordinary for every travelers\r
                        </p>\r
                    </div>\r
                </div>\r
            </div>\r
\r
\r
            <div class="flex gap-[2rem] overflow-visible my-[100px] ">\r
                @for(destination of someImg ; track destination){\r
                <div class="w-[25%] overflow-hidden max-h-[400px] rounded-[20px] relative">\r
                    <img [src]="destination" [alt]="destination" class="w-full h-full object-cover">\r
                    <div class="card-overlay absolute bottom-0 left-0 right-0 py-[2rem] px-[1.5rem]">\r
                        <div\r
                            class="text-white text-[16px] before:content-[''] mb-[20px] before:block before:w-[30px] before:h-[5px] before:rounded-[10px] before:mb-[5px] before:bg-white">\r
                            Eco Tourism </div>\r
                        <div class="text-[12px] font-bold text-white  font-extrabold mb-[1.5rem] ">\r
                            Explore ancient temples, tombs, and museums that tell the story of one of humanity's oldest\r
                            civilizations.</div>\r
                    </div>\r
                </div>\r
                }\r
            </div>\r
        </div>\r
    </div>\r
</section>`, styles: ["/* src/app/component/shared/tourism/tourism.component.scss */\n.destinations {\n  height: 400px;\n  border-radius: 20px;\n  overflow: hidden;\n  cursor: pointer;\n  box-shadow: 0 20px 60px rgba(0, 0, 0, 0.5);\n}\n.destinations img {\n  width: 100%;\n  height: 100%;\n  object-fit: cover;\n}\n/*# sourceMappingURL=tourism.component.css.map */\n"] }]
  }], null, { title: [{
    type: ViewChild,
    args: ["title"]
  }], tourism: [{
    type: ViewChild,
    args: ["tourism"]
  }], imgTourism: [{
    type: ViewChild,
    args: ["imgTourism"]
  }] });
})();
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && \u0275setClassDebugInfo(TourismComponent, { className: "TourismComponent", filePath: "component/shared/tourism/tourism.component.ts", lineNumber: 13 });
})();

// src/app/component/shared/weather-section/weather-section.component.ts
function WeatherSectionComponent_For_27_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 21)(1, "div", 29);
    \u0275\u0275element(2, "img", 30);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(3, "div", 31);
    \u0275\u0275namespaceSVG();
    \u0275\u0275elementStart(4, "svg", 32);
    \u0275\u0275element(5, "path", 33);
    \u0275\u0275elementEnd();
    \u0275\u0275namespaceHTML();
    \u0275\u0275elementStart(6, "div")(7, "p", 34);
    \u0275\u0275text(8, "Giza Pyramids");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(9, "span", 35);
    \u0275\u0275text(10, "18\xB0C");
    \u0275\u0275elementEnd()()()();
  }
  if (rf & 2) {
    const img_r1 = ctx.$implicit;
    \u0275\u0275advance(2);
    \u0275\u0275property("src", img_r1, \u0275\u0275sanitizeUrl);
  }
}
var WeatherSectionComponent = class _WeatherSectionComponent {
  someImg = [
    "./Image/21d6e0df7e023704f2fd9a4eff2fe383e0db2fb5.jpg",
    "./Image/21d6e0df7e023704f2fd9a4eff2fe383e0db2fb5.jpg",
    "./Image/21d6e0df7e023704f2fd9a4eff2fe383e0db2fb5.jpg",
    "./Image/21d6e0df7e023704f2fd9a4eff2fe383e0db2fb5.jpg",
    "./Image/21d6e0df7e023704f2fd9a4eff2fe383e0db2fb5.jpg",
    "./Image/21d6e0df7e023704f2fd9a4eff2fe383e0db2fb5.jpg",
    "./Image/21d6e0df7e023704f2fd9a4eff2fe383e0db2fb5.jpg",
    "./Image/21d6e0df7e023704f2fd9a4eff2fe383e0db2fb5.jpg",
    "./Image/21d6e0df7e023704f2fd9a4eff2fe383e0db2fb5.jpg",
    "./Image/21d6e0df7e023704f2fd9a4eff2fe383e0db2fb5.jpg",
    "./Image/21d6e0df7e023704f2fd9a4eff2fe383e0db2fb5.jpg",
    "./Image/21d6e0df7e023704f2fd9a4eff2fe383e0db2fb5.jpg"
  ];
  static \u0275fac = function WeatherSectionComponent_Factory(__ngFactoryType__) {
    return new (__ngFactoryType__ || _WeatherSectionComponent)();
  };
  static \u0275cmp = /* @__PURE__ */ \u0275\u0275defineComponent({ type: _WeatherSectionComponent, selectors: [["app-weather-section"]], decls: 39, vars: 0, consts: [[1, "relative", "bg-[#FFFAF2]"], [1, "discover", "py-[100px]", "relative", "overflow-hidden", "bg-[#FFFAF2]"], [1, "w-[1440px]", "mx-auto"], [1, "main-title", "flex", "align-center"], [1, "right-title"], [1, "w-[40px]", "h-[4px]", "bg-[#FFBD45]"], [1, "text-[50px]", "heading-[38px]", "font-medium", "mb-2"], [1, "text-[#FFBD45]"], [1, "discription", "font-medium", "fs-[18px]", "leading-[38px]", "mb-6"], [1, "flex", "justify-between", "align-center", "gap-[10px]", "border-[1px]", "border-[#B6B6B699]", "bg-[#F4F4F4C7]", "py-[13px]", "px-[56px]", "rounded-[40px]"], ["width", "24", "height", "24", "viewBox", "0 0 24 24", "fill", "none", "xmlns", "http://www.w3.org/2000/svg"], ["d", "M17.2519 18.54C17.7319 18.086 18.0559 17.415 18.4309 16.637C18.8659 15.734 19.3599 14.709 20.1599 13.911C22.0719 12.003 23.0009 10.215 23.0009 8.44302C23.0009 7.01702 22.4139 5.66002 21.1679 4.22502L22.1199 3.27502C22.5109 2.88502 22.5119 2.25202 22.1209 1.86002C21.7309 1.46902 21.0979 1.46802 20.7059 1.85902L19.7479 2.81502C16.5729 0.109021 13.4789 0.446022 10.0769 3.84102C9.28494 4.63202 8.25694 5.12602 7.35094 5.56102C6.56794 5.93702 5.89294 6.26202 5.43694 6.74002C3.93894 8.31702 4.04294 10.589 5.62894 13.118C4.79894 13.969 4.39594 14.807 4.39594 15.677C4.39594 16.848 5.13994 17.726 5.69994 18.285C6.56994 19.153 7.44494 19.587 8.32094 19.587C9.17394 19.587 10.0269 19.175 10.8749 18.351C12.1979 19.177 13.4519 19.599 14.5719 19.599C15.5919 19.599 16.5009 19.25 17.2529 18.539L17.2519 18.54ZM6.88694 8.11902C7.08894 7.90602 7.66194 7.63102 8.21694 7.36502C9.21494 6.88502 10.4569 6.28802 11.4899 5.25702C13.0819 3.66802 14.3839 3.01402 15.5569 3.01402C16.8139 3.01402 17.9229 3.76602 19.0819 4.92302C20.3909 6.22902 20.9999 7.34802 20.9999 8.44402C20.9999 9.65602 20.2629 10.982 18.7459 12.496C17.7049 13.535 17.1079 14.773 16.6289 15.769C16.3639 16.318 16.0899 16.887 15.8779 17.087C13.8939 18.962 9.85094 15.039 9.39594 14.586C8.94094 14.132 5.00894 10.095 6.88694 8.11902ZM7.11194 16.871C6.62994 16.389 6.39494 15.999 6.39494 15.679C6.39494 15.379 6.59994 15.046 6.83794 14.761C7.18394 15.171 7.56494 15.585 7.98194 16.001C8.40094 16.419 8.81694 16.8 9.22894 17.147C8.37794 17.866 7.87794 17.636 7.11194 16.871Z", "fill", "#5D5C5C"], ["d", "M20.771 16.422C20.219 16.422 19.771 16.87 19.771 17.422C19.771 19.387 18.168 20.986 16.198 20.986C15.646 20.986 15.198 21.434 15.198 21.986C15.198 22.538 15.646 22.986 16.198 22.986C19.271 22.986 21.771 20.49 21.771 17.422C21.771 16.87 21.323 16.422 20.771 16.422Z", "fill", "#5D5C5C"], ["d", "M7.573 3.21301C7.573 2.66101 7.125 2.21301 6.573 2.21301C3.5 2.21301 1 4.70901 1 7.77701C1 8.32901 1.448 8.77701 2 8.77701C2.552 8.77701 3 8.32901 3 7.77701C3 5.81201 4.603 4.21301 6.573 4.21301C7.125 4.21301 7.573 3.76501 7.573 3.21301Z", "fill", "#5D5C5C"], [1, "fw-medium", "fs-[18px]", "leading-[28px]"], ["type", "checkbox", 1, "hidden"], ["for", ""], [1, "left-title", "absolute", "right-[-250px]", "top-0", "-translate-y-1/2", "rotate-[270deg]"], ["src", "./Image/ssea.png", "alt", "Discover Egypt's Treasures"], [1, "overflow-hidden"], [1, "flex", "gap-6", "overflow-visible", "mt-6", "py-6", "w-[1940px]", "mx-auto"], [1, "relative", "start-[200px]", "flex", "flex-col", "items-center", "min-w-[281px]"], [1, "flex", "justify-center", "py-[100px]"], [1, "inline-flex", "justify-center", "items-center", "gap-[10px]", "border-[1px]", "border-[#B6B6B699]", "bg-[#F4F4F4C7]", "py-[13px]", "px-[56px]", "rounded-[14px]"], ["clip-path", "url(#clip0_65_573)"], ["d", "M12 6C11.2089 6 10.4355 6.2346 9.77772 6.67412C9.11993 7.11365 8.60723 7.73836 8.30448 8.46927C8.00173 9.20017 7.92252 10.0044 8.07686 10.7804C8.2312 11.5563 8.61216 12.269 9.17157 12.8284C9.73098 13.3878 10.4437 13.7688 11.2196 13.9231C11.9956 14.0775 12.7998 13.9983 13.5307 13.6955C14.2616 13.3928 14.8864 12.8801 15.3259 12.2223C15.7654 11.5645 16 10.7911 16 10C16 8.93913 15.5786 7.92172 14.8284 7.17157C14.0783 6.42143 13.0609 6 12 6ZM12 12C11.6044 12 11.2178 11.8827 10.8889 11.6629C10.56 11.4432 10.3036 11.1308 10.1522 10.7654C10.0009 10.3999 9.96126 9.99778 10.0384 9.60982C10.1156 9.22186 10.3061 8.86549 10.5858 8.58579C10.8655 8.30608 11.2219 8.1156 11.6098 8.03843C11.9978 7.96126 12.3999 8.00087 12.7654 8.15224C13.1308 8.30362 13.4432 8.55996 13.6629 8.88886C13.8827 9.21776 14 9.60444 14 10C14 10.5304 13.7893 11.0391 13.4142 11.4142C13.0391 11.7893 12.5304 12 12 12Z", "fill", "#5D5C5C"], ["d", "M11.9999 24.0001C11.1579 24.0044 10.3271 23.8069 9.57701 23.4241C8.82697 23.0413 8.17954 22.4844 7.68895 21.8C3.87795 16.543 1.94495 12.591 1.94495 10.053C1.94495 7.3863 3.00431 4.82877 4.88999 2.94309C6.77567 1.05741 9.33319 -0.00195312 11.9999 -0.00195312C14.6667 -0.00195312 17.2242 1.05741 19.1099 2.94309C20.9956 4.82877 22.0549 7.3863 22.0549 10.053C22.0549 12.591 20.1219 16.543 16.3109 21.8C15.8204 22.4844 15.1729 23.0413 14.4229 23.4241C13.6728 23.8069 12.842 24.0044 11.9999 24.0001ZM11.9999 2.18105C9.91236 2.18343 7.91096 3.01377 6.43482 4.48992C4.95867 5.96606 4.12833 7.96746 4.12595 10.055C4.12595 12.065 6.01895 15.782 9.45495 20.521C9.74664 20.9228 10.1293 21.2498 10.5717 21.4753C11.014 21.7008 11.5034 21.8183 11.9999 21.8183C12.4964 21.8183 12.9859 21.7008 13.4282 21.4753C13.8706 21.2498 14.2533 20.9228 14.5449 20.521C17.9809 15.782 19.8739 12.065 19.8739 10.055C19.8716 7.96746 19.0412 5.96606 17.5651 4.48992C16.0889 3.01377 14.0875 2.18343 11.9999 2.18105Z", "fill", "#5D5C5C"], ["id", "clip0_65_573"], ["width", "24", "height", "24", "fill", "white"], [1, "w-[298px]", "h-[376px]", "rounded-[24px]", "gap-10", "overflow-hidden"], ["alt", "", 1, "w-full", "h-full", "object-cover", 3, "src"], [1, "absolute", "top-[0px]", "bottom-0", "p-[20px]", "left-0", "right-0"], ["width", "76", "height", "76", "viewBox", "0 0 76 76", "fill", "none", "xmlns", "http://www.w3.org/2000/svg", 1, "mb-[100px]"], ["d", "M56.3413 22.8381C54.9341 16.7875 51.3528 11.4648 46.2781 7.88187C41.2034 4.29891 34.9891 2.70542 28.8165 3.4043C22.6438 4.10318 16.9431 7.0457 12.7979 11.6726C8.65276 16.2994 6.35212 22.288 6.33331 28.5001C6.33058 32.5483 7.30846 36.537 9.18331 40.1249C5.76688 41.9557 3.06024 44.8757 1.49344 48.4209C-0.0733674 51.9662 -0.410471 55.9334 0.535688 59.6922C1.48185 63.451 3.65699 66.7858 6.71554 69.1667C9.77409 71.5477 13.5406 72.8383 17.4166 72.8334H50.6666C56.8704 72.8046 62.848 70.5004 67.4659 66.3577C72.0838 62.2149 75.0211 56.5217 75.7208 50.3574C76.4204 44.1932 74.8339 37.9865 71.2619 32.9142C67.6899 27.8418 62.3808 24.2565 56.3413 22.8381Z", "fill", "white"], [1, "font-bold", "fs-[18px]", "leading-[28px]", "text-[#fff]"], [1, "text-[90px]", "leading-[98px]", "text-white"]], template: function WeatherSectionComponent_Template(rf, ctx) {
    if (rf & 1) {
      \u0275\u0275elementStart(0, "section", 0)(1, "div", 1)(2, "div", 2)(3, "div", 3)(4, "div", 4);
      \u0275\u0275element(5, "div", 5);
      \u0275\u0275elementStart(6, "h2", 6);
      \u0275\u0275text(7, "Crowd & ");
      \u0275\u0275elementStart(8, "span", 7);
      \u0275\u0275text(9, "Weather");
      \u0275\u0275elementEnd();
      \u0275\u0275text(10, " Updates ");
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(11, "p", 8);
      \u0275\u0275text(12, " Plan smarter with real-time crowd levels and weather forecasts ");
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(13, "div", 9);
      \u0275\u0275namespaceSVG();
      \u0275\u0275elementStart(14, "svg", 10);
      \u0275\u0275element(15, "path", 11)(16, "path", 12)(17, "path", 13);
      \u0275\u0275elementEnd();
      \u0275\u0275namespaceHTML();
      \u0275\u0275elementStart(18, "span", 14);
      \u0275\u0275text(19, "Get alerts for weather changes");
      \u0275\u0275elementEnd();
      \u0275\u0275element(20, "input", 15)(21, "label", 16);
      \u0275\u0275elementEnd()();
      \u0275\u0275elementStart(22, "div", 17);
      \u0275\u0275element(23, "img", 18);
      \u0275\u0275elementEnd()()()();
      \u0275\u0275elementStart(24, "div", 19)(25, "div", 20);
      \u0275\u0275repeaterCreate(26, WeatherSectionComponent_For_27_Template, 11, 1, "div", 21, \u0275\u0275repeaterTrackByIndex);
      \u0275\u0275elementEnd()();
      \u0275\u0275elementStart(28, "div", 22)(29, "div", 23);
      \u0275\u0275namespaceSVG();
      \u0275\u0275elementStart(30, "svg", 10)(31, "g", 24);
      \u0275\u0275element(32, "path", 25)(33, "path", 26);
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(34, "defs")(35, "clipPath", 27);
      \u0275\u0275element(36, "rect", 28);
      \u0275\u0275elementEnd()()();
      \u0275\u0275namespaceHTML();
      \u0275\u0275elementStart(37, "span", 14);
      \u0275\u0275text(38, "View Interactive Map");
      \u0275\u0275elementEnd()()()();
    }
    if (rf & 2) {
      \u0275\u0275advance(26);
      \u0275\u0275repeater(ctx.someImg);
    }
  }, encapsulation: 2 });
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(WeatherSectionComponent, [{
    type: Component,
    args: [{ selector: "app-weather-section", imports: [], template: `<section class=" relative bg-[#FFFAF2]">\r
    <div class="  discover py-[100px]  relative overflow-hidden  bg-[#FFFAF2] ">\r
        <div class="w-[1440px] mx-auto">\r
            <div class="main-title flex align-center ">\r
                <div class="right-title ">\r
                    <div class="w-[40px] h-[4px] bg-[#FFBD45]"></div>\r
                    <h2 class="text-[50px] heading-[38px] font-medium mb-2">Crowd & <span\r
                            class="text-[#FFBD45]">Weather</span>\r
                        Updates\r
                    </h2>\r
                    <p class="discription font-medium fs-[18px] leading-[38px] mb-6">\r
                        Plan smarter with real-time crowd levels and weather forecasts\r
                    </p>\r
                    <div\r
                        class="flex justify-between align-center gap-[10px]  border-[1px] border-[#B6B6B699] bg-[#F4F4F4C7] py-[13px] px-[56px] rounded-[40px] ">\r
                        <svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">\r
                            <path\r
                                d="M17.2519 18.54C17.7319 18.086 18.0559 17.415 18.4309 16.637C18.8659 15.734 19.3599 14.709 20.1599 13.911C22.0719 12.003 23.0009 10.215 23.0009 8.44302C23.0009 7.01702 22.4139 5.66002 21.1679 4.22502L22.1199 3.27502C22.5109 2.88502 22.5119 2.25202 22.1209 1.86002C21.7309 1.46902 21.0979 1.46802 20.7059 1.85902L19.7479 2.81502C16.5729 0.109021 13.4789 0.446022 10.0769 3.84102C9.28494 4.63202 8.25694 5.12602 7.35094 5.56102C6.56794 5.93702 5.89294 6.26202 5.43694 6.74002C3.93894 8.31702 4.04294 10.589 5.62894 13.118C4.79894 13.969 4.39594 14.807 4.39594 15.677C4.39594 16.848 5.13994 17.726 5.69994 18.285C6.56994 19.153 7.44494 19.587 8.32094 19.587C9.17394 19.587 10.0269 19.175 10.8749 18.351C12.1979 19.177 13.4519 19.599 14.5719 19.599C15.5919 19.599 16.5009 19.25 17.2529 18.539L17.2519 18.54ZM6.88694 8.11902C7.08894 7.90602 7.66194 7.63102 8.21694 7.36502C9.21494 6.88502 10.4569 6.28802 11.4899 5.25702C13.0819 3.66802 14.3839 3.01402 15.5569 3.01402C16.8139 3.01402 17.9229 3.76602 19.0819 4.92302C20.3909 6.22902 20.9999 7.34802 20.9999 8.44402C20.9999 9.65602 20.2629 10.982 18.7459 12.496C17.7049 13.535 17.1079 14.773 16.6289 15.769C16.3639 16.318 16.0899 16.887 15.8779 17.087C13.8939 18.962 9.85094 15.039 9.39594 14.586C8.94094 14.132 5.00894 10.095 6.88694 8.11902ZM7.11194 16.871C6.62994 16.389 6.39494 15.999 6.39494 15.679C6.39494 15.379 6.59994 15.046 6.83794 14.761C7.18394 15.171 7.56494 15.585 7.98194 16.001C8.40094 16.419 8.81694 16.8 9.22894 17.147C8.37794 17.866 7.87794 17.636 7.11194 16.871Z"\r
                                fill="#5D5C5C" />\r
                            <path\r
                                d="M20.771 16.422C20.219 16.422 19.771 16.87 19.771 17.422C19.771 19.387 18.168 20.986 16.198 20.986C15.646 20.986 15.198 21.434 15.198 21.986C15.198 22.538 15.646 22.986 16.198 22.986C19.271 22.986 21.771 20.49 21.771 17.422C21.771 16.87 21.323 16.422 20.771 16.422Z"\r
                                fill="#5D5C5C" />\r
                            <path\r
                                d="M7.573 3.21301C7.573 2.66101 7.125 2.21301 6.573 2.21301C3.5 2.21301 1 4.70901 1 7.77701C1 8.32901 1.448 8.77701 2 8.77701C2.552 8.77701 3 8.32901 3 7.77701C3 5.81201 4.603 4.21301 6.573 4.21301C7.125 4.21301 7.573 3.76501 7.573 3.21301Z"\r
                                fill="#5D5C5C" />\r
                        </svg>\r
                        <span class="fw-medium fs-[18px] leading-[28px]">Get alerts for weather changes</span>\r
                        <input type="checkbox" class="hidden">\r
                        <label for=""></label>\r
                    </div>\r
                </div>\r
\r
                <div class="left-title absolute right-[-250px] top-0 -translate-y-1/2 rotate-[270deg]">\r
                    <img src="./Image/ssea.png" alt="Discover Egypt's Treasures">\r
                </div>\r
            </div>\r
        </div>\r
    </div>\r
    <div class="overflow-hidden ">\r
        <div class="flex gap-6 overflow-visible mt-6 py-6 w-[1940px] mx-auto">\r
            <!-- Card -->\r
            @for(img of someImg ; track $index){\r
            <div class="relative start-[200px] flex flex-col items-center min-w-[281px]">\r
\r
                <!-- Image -->\r
                <div class="w-[298px] h-[376px] rounded-[24px] gap-10 overflow-hidden">\r
                    <img [src]="img" class="w-full h-full object-cover" alt="" />\r
                </div>\r
\r
                <!-- Icon -->\r
                <div class="absolute top-[0px] bottom-0   p-[20px] left-0 right-0 ">\r
                    <svg class="mb-[100px]" width="76" height="76" viewBox="0 0 76 76" fill="none"\r
                        xmlns="http://www.w3.org/2000/svg">\r
                        <path\r
                            d="M56.3413 22.8381C54.9341 16.7875 51.3528 11.4648 46.2781 7.88187C41.2034 4.29891 34.9891 2.70542 28.8165 3.4043C22.6438 4.10318 16.9431 7.0457 12.7979 11.6726C8.65276 16.2994 6.35212 22.288 6.33331 28.5001C6.33058 32.5483 7.30846 36.537 9.18331 40.1249C5.76688 41.9557 3.06024 44.8757 1.49344 48.4209C-0.0733674 51.9662 -0.410471 55.9334 0.535688 59.6922C1.48185 63.451 3.65699 66.7858 6.71554 69.1667C9.77409 71.5477 13.5406 72.8383 17.4166 72.8334H50.6666C56.8704 72.8046 62.848 70.5004 67.4659 66.3577C72.0838 62.2149 75.0211 56.5217 75.7208 50.3574C76.4204 44.1932 74.8339 37.9865 71.2619 32.9142C67.6899 27.8418 62.3808 24.2565 56.3413 22.8381Z"\r
                            fill="white" />\r
                    </svg>\r
                    <div>\r
                        <p class="font-bold fs-[18px] leading-[28px] text-[#fff]">Giza Pyramids</p>\r
                        <span class="text-[90px] leading-[98px] text-white">18\xB0C</span>\r
                    </div>\r
                </div>\r
\r
            </div>\r
            }\r
        </div>\r
    </div>\r
    <div class="flex justify-center py-[100px]">\r
        <div\r
            class="inline-flex   justify-center items-center gap-[10px]  border-[1px] border-[#B6B6B699] bg-[#F4F4F4C7] py-[13px] px-[56px] rounded-[14px] ">\r
            <svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">\r
                <g clip-path="url(#clip0_65_573)">\r
                    <path\r
                        d="M12 6C11.2089 6 10.4355 6.2346 9.77772 6.67412C9.11993 7.11365 8.60723 7.73836 8.30448 8.46927C8.00173 9.20017 7.92252 10.0044 8.07686 10.7804C8.2312 11.5563 8.61216 12.269 9.17157 12.8284C9.73098 13.3878 10.4437 13.7688 11.2196 13.9231C11.9956 14.0775 12.7998 13.9983 13.5307 13.6955C14.2616 13.3928 14.8864 12.8801 15.3259 12.2223C15.7654 11.5645 16 10.7911 16 10C16 8.93913 15.5786 7.92172 14.8284 7.17157C14.0783 6.42143 13.0609 6 12 6ZM12 12C11.6044 12 11.2178 11.8827 10.8889 11.6629C10.56 11.4432 10.3036 11.1308 10.1522 10.7654C10.0009 10.3999 9.96126 9.99778 10.0384 9.60982C10.1156 9.22186 10.3061 8.86549 10.5858 8.58579C10.8655 8.30608 11.2219 8.1156 11.6098 8.03843C11.9978 7.96126 12.3999 8.00087 12.7654 8.15224C13.1308 8.30362 13.4432 8.55996 13.6629 8.88886C13.8827 9.21776 14 9.60444 14 10C14 10.5304 13.7893 11.0391 13.4142 11.4142C13.0391 11.7893 12.5304 12 12 12Z"\r
                        fill="#5D5C5C" />\r
                    <path\r
                        d="M11.9999 24.0001C11.1579 24.0044 10.3271 23.8069 9.57701 23.4241C8.82697 23.0413 8.17954 22.4844 7.68895 21.8C3.87795 16.543 1.94495 12.591 1.94495 10.053C1.94495 7.3863 3.00431 4.82877 4.88999 2.94309C6.77567 1.05741 9.33319 -0.00195312 11.9999 -0.00195312C14.6667 -0.00195312 17.2242 1.05741 19.1099 2.94309C20.9956 4.82877 22.0549 7.3863 22.0549 10.053C22.0549 12.591 20.1219 16.543 16.3109 21.8C15.8204 22.4844 15.1729 23.0413 14.4229 23.4241C13.6728 23.8069 12.842 24.0044 11.9999 24.0001ZM11.9999 2.18105C9.91236 2.18343 7.91096 3.01377 6.43482 4.48992C4.95867 5.96606 4.12833 7.96746 4.12595 10.055C4.12595 12.065 6.01895 15.782 9.45495 20.521C9.74664 20.9228 10.1293 21.2498 10.5717 21.4753C11.014 21.7008 11.5034 21.8183 11.9999 21.8183C12.4964 21.8183 12.9859 21.7008 13.4282 21.4753C13.8706 21.2498 14.2533 20.9228 14.5449 20.521C17.9809 15.782 19.8739 12.065 19.8739 10.055C19.8716 7.96746 19.0412 5.96606 17.5651 4.48992C16.0889 3.01377 14.0875 2.18343 11.9999 2.18105Z"\r
                        fill="#5D5C5C" />\r
                </g>\r
                <defs>\r
                    <clipPath id="clip0_65_573">\r
                        <rect width="24" height="24" fill="white" />\r
                    </clipPath>\r
                </defs>\r
            </svg>\r
\r
            <span class="fw-medium fs-[18px] leading-[28px]">View Interactive Map</span>\r
        </div>\r
    </div>\r
\r
    <!-- <div class="absolute bottom-0">\r
        <img src="./Image/f0bf76b8c10cab82dd2c9a4f071acae051f5770a.png" alt="" class="w-full h-full">\r
    </div> -->\r
</section>` }]
  }], null, null);
})();
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && \u0275setClassDebugInfo(WeatherSectionComponent, { className: "WeatherSectionComponent", filePath: "component/shared/weather-section/weather-section.component.ts", lineNumber: 9 });
})();

// src/app/component/shared/safety-emrg/safety-emrg.component.ts
var SafetyEmrgComponent = class _SafetyEmrgComponent {
  static \u0275fac = function SafetyEmrgComponent_Factory(__ngFactoryType__) {
    return new (__ngFactoryType__ || _SafetyEmrgComponent)();
  };
  static \u0275cmp = /* @__PURE__ */ \u0275\u0275defineComponent({ type: _SafetyEmrgComponent, selectors: [["app-safety-emrg"]], decls: 75, vars: 0, consts: [[1, "bg-[#FFFAF2]", "py-20"], [1, "max-w-[1440px]", "mx-auto", "px-6"], [1, "grid", "grid-cols-1", "lg:grid-cols-2", "gap-16", "items-center"], [1, "flex", "justify-center"], ["src", "./Image/f470960bf2db0bfed21459306eca789eaf8b7de4.png", "alt", "", 1, "w-full", "h-auto"], [1, "space-y-8"], [1, "w-28", "h-[9px]", "bg-[#FFBD45]", "rounded-[26px]"], [1, "text-4xl", "font-bold", "leading-tight"], [1, "text-[#FFBD45]"], [1, "text-gray-600", "max-w-md"], [1, "flex", "items-center", "justify-between", "p-6", "border", "border-[#FFBD45]", "rounded-xl"], [1, "flex", "items-center", "gap-4"], [1, "w-12", "h-12", "rounded-full", "flex", "items-center", "justify-center", "bg-[#FFBD451A]"], ["width", "25", "height", "25", "viewBox", "0 0 36 36", "fill", "none", "xmlns", "http://www.w3.org/2000/svg"], ["d", "M2.74496 2.72625L4.31996 1.36125C6.13496 -0.45375 9.07496 -0.45375 10.89 1.36125C10.935 1.40625 13.71 5.02125 13.71 5.02125C15.42 6.82125 15.42 9.65625 13.71 11.4413L11.97 13.6313C14.16 18.5963 17.565 22.0163 22.365 24.0563L24.555 22.3013C26.34 20.5763 29.19 20.5763 30.975 22.3013C30.975 22.3013 34.59 25.0763 34.635 25.1213C36.45 26.9363 36.45 29.8763 34.71 31.6163L33.21 33.3413C31.485 35.0662 29.16 36.0113 26.64 36.0113C15.18 36.0113 -3.8147e-05 20.8163 -3.8147e-05 9.37125C-3.8147e-05 6.86625 0.944962 4.52625 2.74496 2.74125V2.72625ZM26.64 32.9963C28.35 32.9963 29.925 32.3663 31.005 31.2713L32.505 29.5463C33.12 28.9313 33.15 27.9263 32.565 27.2813C32.565 27.2813 28.98 24.5212 28.935 24.4763C28.32 23.8612 27.24 23.8612 26.61 24.4763C26.565 24.5212 23.55 26.9363 23.55 26.9363C23.13 27.2663 22.575 27.3563 22.08 27.1613C15.87 24.7913 11.415 20.3513 8.84996 13.9463C8.65496 13.4513 8.72996 12.8813 9.07496 12.4463C9.07496 12.4463 11.49 9.41625 11.52 9.38625C12.165 8.74125 12.165 7.70625 11.52 7.06125C11.475 7.01625 8.71496 3.43125 8.71496 3.43125C8.06996 2.84625 7.06496 2.86125 6.37496 3.55125L4.79996 4.91625C3.64496 6.07125 2.99996 7.64625 2.99996 9.35625C2.99996 19.7963 17.655 32.9963 26.64 32.9963Z", "fill", "#FFBD45"], [1, "font-semibold"], [1, "text-[#9A9A9AC7]", "text-[14px]"], [1, "font-bold", "text-[#FFBD45]"], [1, "flex", "items-center", "justify-between", "p-6", "border", "border-[#CB272A]", "rounded-xl"], [1, "w-12", "h-12", "rounded-full", "flex", "items-center", "justify-center", "bg-[#CB272A1A]"], ["clip-path", "url(#clip0_60_1778)"], ["d", "M35.3145 18.6045C35.2995 18.546 31.518 10.008 31.518 10.008C30.435 7.5735 28.014 6 25.35 6H20.835L19.8405 2.0235C19.542 0.8325 18.477 0 17.2485 0C16.02 0 14.955 0.8325 14.6565 2.0235L13.662 6H6.747C3.0285 6 0 9.0285 0 12.75V24.75C0 27.2265 2.157 29.166 4.5 29.778V31.5C4.5 33.981 6.519 36 9 36C11.481 36 13.5 33.981 13.5 31.5V30H22.5V31.5C22.5 33.981 24.519 36 27 36C29.481 36 31.5 33.981 31.5 31.5V29.9235C34.038 29.556 36 27.387 36 24.75V22.1595C36 20.9325 35.7615 19.74 35.3145 18.6045ZM25.35 7.5C27.423 7.5 29.3055 8.7225 30.147 10.617L33.4455 18.0405L26.2395 18.012C25.0035 18.0075 23.9985 16.998 23.9985 15.762V7.5H25.35ZM16.113 2.3865C16.2435 1.8645 16.7115 1.5 17.25 1.5C17.7885 1.5 18.255 1.8645 18.387 2.3865L19.29 6H15.21L16.113 2.3865ZM12 31.5C12 33.1545 10.6545 34.5 9 34.5C7.3455 34.5 6 33.1545 6 31.5V30H12V31.5ZM27 34.5C25.3455 34.5 24 33.1545 24 31.5V30H30V31.5C30 33.1545 28.6545 34.5 27 34.5ZM34.5 24.75C34.5 26.8185 32.817 28.5 30.75 28.5H6C3.9615 28.5 1.5 26.8275 1.5 24.75V12.75C1.5 9.855 3.855 7.5 6.75 7.5H22.5V15.762C22.5 17.823 24.1755 19.5045 26.235 19.512L34.0695 19.5435C34.353 20.385 34.4985 21.2625 34.4985 22.161V24.7515L34.5 24.75ZM16.5 17.25C16.5 17.664 16.164 18 15.75 18H12V21.75C12 22.164 11.664 22.5 11.25 22.5C10.836 22.5 10.5 22.164 10.5 21.75V18H6.75C6.336 18 6 17.664 6 17.25C6 16.836 6.336 16.5 6.75 16.5H10.5V12.75C10.5 12.336 10.836 12 11.25 12C11.664 12 12 12.336 12 12.75V16.5H15.75C16.164 16.5 16.5 16.836 16.5 17.25Z", "fill", "#CB272A"], ["id", "clip0_60_1778"], ["width", "36", "height", "36", "fill", "white"], [1, "font-bold", "text-[#CB272A]"], [1, "flex", "items-center", "justify-between", "p-6", "border", "border-[#40E0D0]", "rounded-xl"], [1, "w-12", "h-12", "rounded-full", "flex", "items-center", "justify-center", "bg-[#40E0D01A]"], ["clip-path", "url(#clip0_60_1781)"], ["d", "M15 34.5C15 35.328 14.328 36 13.5 36H7.5C3.3645 36 0 32.6355 0 28.5V7.5C0 3.3645 3.3645 0 7.5 0H19.5C23.6355 0 27 3.3645 27 7.5V10.5C27 11.328 26.328 12 25.5 12C24.672 12 24 11.328 24 10.5V7.5C24 5.019 21.981 3 19.5 3H7.5C5.019 3 3 5.019 3 7.5V28.5C3 30.981 5.019 33 7.5 33H13.5C14.328 33 15 33.672 15 34.5ZM21 9C21 8.172 20.328 7.5 19.5 7.5H7.5C6.672 7.5 6 8.172 6 9C6 9.828 6.672 10.5 7.5 10.5H19.5C20.328 10.5 21 9.828 21 9ZM7.5 22.5C6.672 22.5 6 23.172 6 24C6 24.828 6.672 25.5 7.5 25.5H10.5C11.328 25.5 12 24.828 12 24C12 23.172 11.328 22.5 10.5 22.5H7.5ZM36 25.5C36 31.29 31.29 36 25.5 36C19.71 36 15 31.29 15 25.5C15 19.71 19.71 15 25.5 15C31.29 15 36 19.71 36 25.5ZM33 25.5C33 21.3645 29.6355 18 25.5 18C21.3645 18 18 21.3645 18 25.5C18 29.6355 21.3645 33 25.5 33C29.6355 33 33 29.6355 33 25.5ZM25.5 19.5C24.258 19.5 23.25 20.508 23.25 21.75C23.25 22.992 24.258 24 25.5 24C26.742 24 27.75 22.992 27.75 21.75C27.75 20.508 26.742 19.5 25.5 19.5ZM25.5 25.5C24.672 25.5 24 26.172 24 27V30C24 30.828 24.672 31.5 25.5 31.5C26.328 31.5 27 30.828 27 30V27C27 26.172 26.328 25.5 25.5 25.5ZM15 16.5C15 15.672 14.328 15 13.5 15H7.5C6.672 15 6 15.672 6 16.5C6 17.328 6.672 18 7.5 18H13.5C14.328 18 15 17.328 15 16.5Z", "fill", "#40E0D0"], ["id", "clip0_60_1781"], [1, "font-bold", "text-[#40E0D0]"], [1, "flex", "items-center", "justify-between", "p-6", "border", "border-[#27AFCB]", "rounded-xl"], [1, "w-12", "h-12", "rounded-full", "flex", "items-center", "justify-center", "bg-[#27AFCB14]"], ["clip-path", "url(#clip0_60_1784)"], ["d", "M31.5 27.1889V19.4999C31.5 12.0554 25.4445 5.99985 18 5.99985C10.5555 5.99985 4.50004 12.0554 4.50004 19.4999V27.1889C1.91403 27.8564 3.46901e-05 30.2084 3.46901e-05 32.9999C3.46901e-05 34.6544 1.34553 35.9999 3.00004 35.9999H33C34.6545 35.9999 36 34.6544 36 32.9999C36 30.2084 34.086 27.8564 31.5 27.1889ZM18 8.99986C23.7885 8.99986 28.5 13.7114 28.5 19.4999V26.9999H7.50004V19.4999C7.50004 13.7114 12.2115 8.99986 18 8.99986ZM3.00004 32.9999C3.00004 31.3454 4.34554 29.9999 6.00004 29.9999H30C31.6545 29.9999 33 31.3454 33 32.9999H3.00004ZM31.1955 9.31635C30.606 8.73285 30.6015 7.78485 31.1835 7.19535L33.4335 4.91986C34.0155 4.33035 34.965 4.32586 35.5545 4.90786C36.144 5.49135 36.1485 6.43935 35.5665 7.02885L33.3165 9.30435C33.024 9.60135 32.637 9.74986 32.25 9.74986C31.869 9.74986 31.488 9.60435 31.1955 9.31635ZM24.918 3.05985L26.0835 0.809855C26.4645 0.0718548 27.372 -0.213145 28.1055 0.167855C28.8405 0.548855 29.1285 1.45335 28.7475 2.18986L27.582 4.43986C27.315 4.95585 26.7915 5.24986 26.2485 5.24986C26.016 5.24986 25.7805 5.19586 25.56 5.08185C24.825 4.70085 24.537 3.79635 24.918 3.05985ZM0.433535 7.03035C-0.149965 6.44085 -0.143965 5.49286 0.445535 4.90936C1.03353 4.32585 1.98603 4.33185 2.56653 4.92135L4.81653 7.19685C5.40003 7.78635 5.39404 8.73435 4.80454 9.31785C4.51354 9.60585 4.13103 9.75135 3.75004 9.75135C3.36303 9.75135 2.97603 9.60285 2.68353 9.30585L0.433535 7.03035ZM7.25254 2.18986C6.87154 1.45485 7.15954 0.548855 7.89454 0.167855C8.62504 -0.213145 9.53404 0.0718548 9.91654 0.809855L11.082 3.05985C11.463 3.79485 11.175 4.70085 10.44 5.08185C10.221 5.19586 9.98404 5.24986 9.75154 5.24986C9.21004 5.24986 8.68504 4.95585 8.41804 4.43986L7.25254 2.18986ZM12 19.4999C12 16.1909 14.691 13.4999 18 13.4999C18.8295 13.4999 19.5 14.1704 19.5 14.9999C19.5 15.8294 18.8295 16.4999 18 16.4999C16.3455 16.4999 15 17.8454 15 19.4999C15 20.3294 14.3295 20.9999 13.5 20.9999C12.6705 20.9999 12 20.3294 12 19.4999Z", "fill", "#27AFCB"], ["id", "clip0_60_1784"], [1, "font-bold", "text-[#27AFCB]"]], template: function SafetyEmrgComponent_Template(rf, ctx) {
    if (rf & 1) {
      \u0275\u0275elementStart(0, "section", 0)(1, "div", 1)(2, "div", 2)(3, "div", 3);
      \u0275\u0275element(4, "img", 4);
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(5, "div", 5);
      \u0275\u0275element(6, "div", 6);
      \u0275\u0275elementStart(7, "h2", 7)(8, "span", 8);
      \u0275\u0275text(9, "Safety");
      \u0275\u0275elementEnd();
      \u0275\u0275text(10, " Safety & Emergency");
      \u0275\u0275element(11, "br");
      \u0275\u0275text(12, " Information ");
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(13, "p", 9);
      \u0275\u0275text(14, " Stay informed and travel with confidence across Egypt ");
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(15, "div", 10)(16, "div", 11)(17, "div", 12);
      \u0275\u0275namespaceSVG();
      \u0275\u0275elementStart(18, "svg", 13);
      \u0275\u0275element(19, "path", 14);
      \u0275\u0275elementEnd()();
      \u0275\u0275namespaceHTML();
      \u0275\u0275elementStart(20, "div")(21, "h4", 15);
      \u0275\u0275text(22, "Tourism Police");
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(23, "p", 16);
      \u0275\u0275text(24, " For tourist-related incidents and assistance ");
      \u0275\u0275elementEnd()()();
      \u0275\u0275elementStart(25, "span", 17);
      \u0275\u0275text(26, "126");
      \u0275\u0275elementEnd()();
      \u0275\u0275elementStart(27, "div", 18)(28, "div", 11)(29, "div", 19);
      \u0275\u0275namespaceSVG();
      \u0275\u0275elementStart(30, "svg", 13)(31, "g", 20);
      \u0275\u0275element(32, "path", 21);
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(33, "defs")(34, "clipPath", 22);
      \u0275\u0275element(35, "rect", 23);
      \u0275\u0275elementEnd()()()();
      \u0275\u0275namespaceHTML();
      \u0275\u0275elementStart(36, "div")(37, "h4", 15);
      \u0275\u0275text(38, "Emergency Ambulance");
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(39, "p", 16);
      \u0275\u0275text(40, " Medical emergencies 24/7 ");
      \u0275\u0275elementEnd()()();
      \u0275\u0275elementStart(41, "span", 24);
      \u0275\u0275text(42, "126");
      \u0275\u0275elementEnd()();
      \u0275\u0275elementStart(43, "div", 25)(44, "div", 11)(45, "div", 26);
      \u0275\u0275namespaceSVG();
      \u0275\u0275elementStart(46, "svg", 13)(47, "g", 27);
      \u0275\u0275element(48, "path", 28);
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(49, "defs")(50, "clipPath", 29);
      \u0275\u0275element(51, "rect", 23);
      \u0275\u0275elementEnd()()()();
      \u0275\u0275namespaceHTML();
      \u0275\u0275elementStart(52, "div")(53, "h4", 15);
      \u0275\u0275text(54, "Tourist Information");
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(55, "p", 16);
      \u0275\u0275text(56, " Ministry of Tourism hotline ");
      \u0275\u0275elementEnd()()();
      \u0275\u0275elementStart(57, "span", 30);
      \u0275\u0275text(58, "+20 2 2391 3454");
      \u0275\u0275elementEnd()();
      \u0275\u0275elementStart(59, "div", 31)(60, "div", 11)(61, "div", 32);
      \u0275\u0275namespaceSVG();
      \u0275\u0275elementStart(62, "svg", 13)(63, "g", 33);
      \u0275\u0275element(64, "path", 34);
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(65, "defs")(66, "clipPath", 35);
      \u0275\u0275element(67, "rect", 23);
      \u0275\u0275elementEnd()()()();
      \u0275\u0275namespaceHTML();
      \u0275\u0275elementStart(68, "div")(69, "h4", 15);
      \u0275\u0275text(70, "Police Emergency");
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(71, "p", 16);
      \u0275\u0275text(72, " General police assistance ");
      \u0275\u0275elementEnd()()();
      \u0275\u0275elementStart(73, "span", 36);
      \u0275\u0275text(74, "122");
      \u0275\u0275elementEnd()()()()()();
    }
  }, encapsulation: 2 });
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(SafetyEmrgComponent, [{
    type: Component,
    args: [{ selector: "app-safety-emrg", imports: [], template: '<section class="bg-[#FFFAF2] py-20">\r\n    <div class="max-w-[1440px] mx-auto px-6">\r\n        <div class="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">\r\n            <!-- Left -->\r\n            <div class="flex justify-center">\r\n                <img src="./Image/f470960bf2db0bfed21459306eca789eaf8b7de4.png" alt="" class="w-full h-auto" />\r\n            </div>\r\n            <!-- Right -->\r\n            <div class="space-y-8">\r\n                <div class="w-28 h-[9px] bg-[#FFBD45] rounded-[26px]"></div>\r\n                <h2 class="text-4xl font-bold leading-tight">\r\n                    <span class="text-[#FFBD45]">Safety</span> Safety & Emergency<br />\r\n                    Information\r\n                </h2>\r\n                <p class="text-gray-600 max-w-md">\r\n                    Stay informed and travel with confidence across Egypt\r\n                </p>\r\n                <div class="flex items-center justify-between p-6 border border-[#FFBD45] rounded-xl">\r\n                    <div class="flex items-center gap-4">\r\n                        <div class="w-12 h-12 rounded-full  flex items-center justify-center bg-[#FFBD451A]">\r\n                            <svg width="25" height="25" viewBox="0 0 36 36" fill="none"\r\n                                xmlns="http://www.w3.org/2000/svg">\r\n                                <path\r\n                                    d="M2.74496 2.72625L4.31996 1.36125C6.13496 -0.45375 9.07496 -0.45375 10.89 1.36125C10.935 1.40625 13.71 5.02125 13.71 5.02125C15.42 6.82125 15.42 9.65625 13.71 11.4413L11.97 13.6313C14.16 18.5963 17.565 22.0163 22.365 24.0563L24.555 22.3013C26.34 20.5763 29.19 20.5763 30.975 22.3013C30.975 22.3013 34.59 25.0763 34.635 25.1213C36.45 26.9363 36.45 29.8763 34.71 31.6163L33.21 33.3413C31.485 35.0662 29.16 36.0113 26.64 36.0113C15.18 36.0113 -3.8147e-05 20.8163 -3.8147e-05 9.37125C-3.8147e-05 6.86625 0.944962 4.52625 2.74496 2.74125V2.72625ZM26.64 32.9963C28.35 32.9963 29.925 32.3663 31.005 31.2713L32.505 29.5463C33.12 28.9313 33.15 27.9263 32.565 27.2813C32.565 27.2813 28.98 24.5212 28.935 24.4763C28.32 23.8612 27.24 23.8612 26.61 24.4763C26.565 24.5212 23.55 26.9363 23.55 26.9363C23.13 27.2663 22.575 27.3563 22.08 27.1613C15.87 24.7913 11.415 20.3513 8.84996 13.9463C8.65496 13.4513 8.72996 12.8813 9.07496 12.4463C9.07496 12.4463 11.49 9.41625 11.52 9.38625C12.165 8.74125 12.165 7.70625 11.52 7.06125C11.475 7.01625 8.71496 3.43125 8.71496 3.43125C8.06996 2.84625 7.06496 2.86125 6.37496 3.55125L4.79996 4.91625C3.64496 6.07125 2.99996 7.64625 2.99996 9.35625C2.99996 19.7963 17.655 32.9963 26.64 32.9963Z"\r\n                                    fill="#FFBD45" />\r\n                            </svg>\r\n                        </div>\r\n\r\n                        <div>\r\n                            <h4 class="font-semibold">Tourism Police</h4>\r\n                            <p class="text-[#9A9A9AC7] text-[14px] ">\r\n                                For tourist-related incidents and assistance\r\n                            </p>\r\n                        </div>\r\n                    </div>\r\n\r\n                    <span class="font-bold text-[#FFBD45]">126</span>\r\n                </div>\r\n                <div class="flex items-center justify-between p-6 border border-[#CB272A] rounded-xl">\r\n                    <div class="flex items-center gap-4">\r\n                        <div class="w-12 h-12 rounded-full  flex items-center justify-center bg-[#CB272A1A]">\r\n                            <svg width="25" height="25" viewBox="0 0 36 36" fill="none"\r\n                                xmlns="http://www.w3.org/2000/svg">\r\n                                <g clip-path="url(#clip0_60_1778)">\r\n                                    <path\r\n                                        d="M35.3145 18.6045C35.2995 18.546 31.518 10.008 31.518 10.008C30.435 7.5735 28.014 6 25.35 6H20.835L19.8405 2.0235C19.542 0.8325 18.477 0 17.2485 0C16.02 0 14.955 0.8325 14.6565 2.0235L13.662 6H6.747C3.0285 6 0 9.0285 0 12.75V24.75C0 27.2265 2.157 29.166 4.5 29.778V31.5C4.5 33.981 6.519 36 9 36C11.481 36 13.5 33.981 13.5 31.5V30H22.5V31.5C22.5 33.981 24.519 36 27 36C29.481 36 31.5 33.981 31.5 31.5V29.9235C34.038 29.556 36 27.387 36 24.75V22.1595C36 20.9325 35.7615 19.74 35.3145 18.6045ZM25.35 7.5C27.423 7.5 29.3055 8.7225 30.147 10.617L33.4455 18.0405L26.2395 18.012C25.0035 18.0075 23.9985 16.998 23.9985 15.762V7.5H25.35ZM16.113 2.3865C16.2435 1.8645 16.7115 1.5 17.25 1.5C17.7885 1.5 18.255 1.8645 18.387 2.3865L19.29 6H15.21L16.113 2.3865ZM12 31.5C12 33.1545 10.6545 34.5 9 34.5C7.3455 34.5 6 33.1545 6 31.5V30H12V31.5ZM27 34.5C25.3455 34.5 24 33.1545 24 31.5V30H30V31.5C30 33.1545 28.6545 34.5 27 34.5ZM34.5 24.75C34.5 26.8185 32.817 28.5 30.75 28.5H6C3.9615 28.5 1.5 26.8275 1.5 24.75V12.75C1.5 9.855 3.855 7.5 6.75 7.5H22.5V15.762C22.5 17.823 24.1755 19.5045 26.235 19.512L34.0695 19.5435C34.353 20.385 34.4985 21.2625 34.4985 22.161V24.7515L34.5 24.75ZM16.5 17.25C16.5 17.664 16.164 18 15.75 18H12V21.75C12 22.164 11.664 22.5 11.25 22.5C10.836 22.5 10.5 22.164 10.5 21.75V18H6.75C6.336 18 6 17.664 6 17.25C6 16.836 6.336 16.5 6.75 16.5H10.5V12.75C10.5 12.336 10.836 12 11.25 12C11.664 12 12 12.336 12 12.75V16.5H15.75C16.164 16.5 16.5 16.836 16.5 17.25Z"\r\n                                        fill="#CB272A" />\r\n                                </g>\r\n                                <defs>\r\n                                    <clipPath id="clip0_60_1778">\r\n                                        <rect width="36" height="36" fill="white" />\r\n                                    </clipPath>\r\n                                </defs>\r\n                            </svg>\r\n\r\n                        </div>\r\n\r\n                        <div>\r\n                            <h4 class="font-semibold">Emergency Ambulance</h4>\r\n                            <p class="text-[#9A9A9AC7] text-[14px] ">\r\n                                Medical emergencies 24/7\r\n                            </p>\r\n                        </div>\r\n                    </div>\r\n\r\n                    <span class="font-bold text-[#CB272A]">126</span>\r\n                </div>\r\n                <div class="flex items-center justify-between p-6 border border-[#40E0D0] rounded-xl">\r\n                    <div class="flex items-center gap-4">\r\n                        <div class="w-12 h-12 rounded-full  flex items-center justify-center bg-[#40E0D01A]">\r\n                            <svg width="25" height="25" viewBox="0 0 36 36" fill="none"\r\n                                xmlns="http://www.w3.org/2000/svg">\r\n                                <g clip-path="url(#clip0_60_1781)">\r\n                                    <path\r\n                                        d="M15 34.5C15 35.328 14.328 36 13.5 36H7.5C3.3645 36 0 32.6355 0 28.5V7.5C0 3.3645 3.3645 0 7.5 0H19.5C23.6355 0 27 3.3645 27 7.5V10.5C27 11.328 26.328 12 25.5 12C24.672 12 24 11.328 24 10.5V7.5C24 5.019 21.981 3 19.5 3H7.5C5.019 3 3 5.019 3 7.5V28.5C3 30.981 5.019 33 7.5 33H13.5C14.328 33 15 33.672 15 34.5ZM21 9C21 8.172 20.328 7.5 19.5 7.5H7.5C6.672 7.5 6 8.172 6 9C6 9.828 6.672 10.5 7.5 10.5H19.5C20.328 10.5 21 9.828 21 9ZM7.5 22.5C6.672 22.5 6 23.172 6 24C6 24.828 6.672 25.5 7.5 25.5H10.5C11.328 25.5 12 24.828 12 24C12 23.172 11.328 22.5 10.5 22.5H7.5ZM36 25.5C36 31.29 31.29 36 25.5 36C19.71 36 15 31.29 15 25.5C15 19.71 19.71 15 25.5 15C31.29 15 36 19.71 36 25.5ZM33 25.5C33 21.3645 29.6355 18 25.5 18C21.3645 18 18 21.3645 18 25.5C18 29.6355 21.3645 33 25.5 33C29.6355 33 33 29.6355 33 25.5ZM25.5 19.5C24.258 19.5 23.25 20.508 23.25 21.75C23.25 22.992 24.258 24 25.5 24C26.742 24 27.75 22.992 27.75 21.75C27.75 20.508 26.742 19.5 25.5 19.5ZM25.5 25.5C24.672 25.5 24 26.172 24 27V30C24 30.828 24.672 31.5 25.5 31.5C26.328 31.5 27 30.828 27 30V27C27 26.172 26.328 25.5 25.5 25.5ZM15 16.5C15 15.672 14.328 15 13.5 15H7.5C6.672 15 6 15.672 6 16.5C6 17.328 6.672 18 7.5 18H13.5C14.328 18 15 17.328 15 16.5Z"\r\n                                        fill="#40E0D0" />\r\n                                </g>\r\n                                <defs>\r\n                                    <clipPath id="clip0_60_1781">\r\n                                        <rect width="36" height="36" fill="white" />\r\n                                    </clipPath>\r\n                                </defs>\r\n                            </svg>\r\n\r\n                        </div>\r\n\r\n                        <div>\r\n                            <h4 class="font-semibold">Tourist Information</h4>\r\n                            <p class="text-[#9A9A9AC7] text-[14px] ">\r\n                                Ministry of Tourism hotline\r\n                            </p>\r\n                        </div>\r\n                    </div>\r\n\r\n                    <span class="font-bold text-[#40E0D0]">+20 2 2391 3454</span>\r\n                </div>\r\n                <div class="flex items-center justify-between p-6 border border-[#27AFCB] rounded-xl">\r\n                    <div class="flex items-center gap-4">\r\n                        <div class="w-12 h-12 rounded-full  flex items-center justify-center bg-[#27AFCB14]">\r\n                            <svg width="25" height="25" viewBox="0 0 36 36" fill="none"\r\n                                xmlns="http://www.w3.org/2000/svg">\r\n                                <g clip-path="url(#clip0_60_1784)">\r\n                                    <path\r\n                                        d="M31.5 27.1889V19.4999C31.5 12.0554 25.4445 5.99985 18 5.99985C10.5555 5.99985 4.50004 12.0554 4.50004 19.4999V27.1889C1.91403 27.8564 3.46901e-05 30.2084 3.46901e-05 32.9999C3.46901e-05 34.6544 1.34553 35.9999 3.00004 35.9999H33C34.6545 35.9999 36 34.6544 36 32.9999C36 30.2084 34.086 27.8564 31.5 27.1889ZM18 8.99986C23.7885 8.99986 28.5 13.7114 28.5 19.4999V26.9999H7.50004V19.4999C7.50004 13.7114 12.2115 8.99986 18 8.99986ZM3.00004 32.9999C3.00004 31.3454 4.34554 29.9999 6.00004 29.9999H30C31.6545 29.9999 33 31.3454 33 32.9999H3.00004ZM31.1955 9.31635C30.606 8.73285 30.6015 7.78485 31.1835 7.19535L33.4335 4.91986C34.0155 4.33035 34.965 4.32586 35.5545 4.90786C36.144 5.49135 36.1485 6.43935 35.5665 7.02885L33.3165 9.30435C33.024 9.60135 32.637 9.74986 32.25 9.74986C31.869 9.74986 31.488 9.60435 31.1955 9.31635ZM24.918 3.05985L26.0835 0.809855C26.4645 0.0718548 27.372 -0.213145 28.1055 0.167855C28.8405 0.548855 29.1285 1.45335 28.7475 2.18986L27.582 4.43986C27.315 4.95585 26.7915 5.24986 26.2485 5.24986C26.016 5.24986 25.7805 5.19586 25.56 5.08185C24.825 4.70085 24.537 3.79635 24.918 3.05985ZM0.433535 7.03035C-0.149965 6.44085 -0.143965 5.49286 0.445535 4.90936C1.03353 4.32585 1.98603 4.33185 2.56653 4.92135L4.81653 7.19685C5.40003 7.78635 5.39404 8.73435 4.80454 9.31785C4.51354 9.60585 4.13103 9.75135 3.75004 9.75135C3.36303 9.75135 2.97603 9.60285 2.68353 9.30585L0.433535 7.03035ZM7.25254 2.18986C6.87154 1.45485 7.15954 0.548855 7.89454 0.167855C8.62504 -0.213145 9.53404 0.0718548 9.91654 0.809855L11.082 3.05985C11.463 3.79485 11.175 4.70085 10.44 5.08185C10.221 5.19586 9.98404 5.24986 9.75154 5.24986C9.21004 5.24986 8.68504 4.95585 8.41804 4.43986L7.25254 2.18986ZM12 19.4999C12 16.1909 14.691 13.4999 18 13.4999C18.8295 13.4999 19.5 14.1704 19.5 14.9999C19.5 15.8294 18.8295 16.4999 18 16.4999C16.3455 16.4999 15 17.8454 15 19.4999C15 20.3294 14.3295 20.9999 13.5 20.9999C12.6705 20.9999 12 20.3294 12 19.4999Z"\r\n                                        fill="#27AFCB" />\r\n                                </g>\r\n                                <defs>\r\n                                    <clipPath id="clip0_60_1784">\r\n                                        <rect width="36" height="36" fill="white" />\r\n                                    </clipPath>\r\n                                </defs>\r\n                            </svg>\r\n\r\n                        </div>\r\n\r\n                        <div>\r\n                            <h4 class="font-semibold">Police Emergency</h4>\r\n                            <p class="text-[#9A9A9AC7] text-[14px] ">\r\n                                General police assistance\r\n                            </p>\r\n                        </div>\r\n                    </div>\r\n\r\n                    <span class="font-bold text-[#27AFCB]">122</span>\r\n                </div>\r\n\r\n            </div>\r\n        </div>\r\n    </div>\r\n</section>' }]
  }], null, null);
})();
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && \u0275setClassDebugInfo(SafetyEmrgComponent, { className: "SafetyEmrgComponent", filePath: "component/shared/safety-emrg/safety-emrg.component.ts", lineNumber: 9 });
})();

// src/app/component/shared/travel-easy/travel-easy.component.ts
var TravelEasyComponent = class _TravelEasyComponent {
  static \u0275fac = function TravelEasyComponent_Factory(__ngFactoryType__) {
    return new (__ngFactoryType__ || _TravelEasyComponent)();
  };
  static \u0275cmp = /* @__PURE__ */ \u0275\u0275defineComponent({ type: _TravelEasyComponent, selectors: [["app-travel-easy"]], decls: 63, vars: 0, consts: [[1, "py-20"], [1, "max-w-[1440px]", "mx-auto", "bg-[#FFFAF2]", "rounded-[55px]"], [1, "grid", "grid-cols-1", "lg:grid-cols-2", "gap-16", "items-center", "relative"], [1, "space-y-8", "p-20"], [1, "text-4xl", "font-bold", "leading-tight"], [1, "text-gray-600", "max-w-md", "leading-[40px]"], [1, "flex", "items-center"], [1, "flex", "items-center", "gap-4"], ["width", "30", "height", "30", "viewBox", "0 0 36 36", "fill", "none", "xmlns", "http://www.w3.org/2000/svg"], ["clip-path", "url(#clip0_88_3796)"], ["d", "M27.321 13.647C27.9015 14.238 27.8925 15.1875 27.3 15.768L20.661 22.2855C19.4865 23.4375 17.9745 24.012 16.461 24.012C14.964 24.012 13.467 23.448 12.297 22.3185L9.4485 19.518C8.8575 18.9375 8.85 17.988 9.4305 17.397C10.0095 16.8045 10.962 16.797 11.5515 17.379L14.391 20.1705C15.555 21.2955 17.3925 21.2895 18.5625 20.1435L25.2 13.6275C25.7895 13.0455 26.736 13.056 27.321 13.647ZM36 18C36 27.9255 27.9255 36 18 36C8.0745 36 0 27.9255 0 18C0 8.0745 8.0745 0 18 0C27.9255 0 36 8.0745 36 18ZM33 18C33 9.729 26.271 3 18 3C9.729 3 3 9.729 3 18C3 26.271 9.729 33 18 33C26.271 33 33 26.271 33 18Z", "fill", "#27AFCB"], ["id", "clip0_88_3796"], ["width", "36", "height", "36", "fill", "white"], [1, "font-semibold"], [1, "bg-[#27AFCB]", "text-white", "px-6", "py-3", "rounded-xl", "font-semibold", "flex", "items-center", "gap-2"], ["width", "34", "height", "18", "viewBox", "0 0 34 18", "fill", "none", "xmlns", "http://www.w3.org/2000/svg"], ["d", "M32.7533 11.8799L27.2708 17.419C27.1391 17.5518 26.9824 17.6572 26.8098 17.7291C26.6371 17.8011 26.452 17.8381 26.265 17.8381C26.0779 17.8381 25.8928 17.8011 25.7201 17.7291C25.5475 17.6572 25.3908 17.5518 25.2591 17.419C25.1263 17.2873 25.0209 17.1307 24.949 16.958C24.8771 16.7854 24.8401 16.6002 24.8401 16.4132C24.8401 16.2262 24.8771 16.041 24.949 15.8684C25.0209 15.6958 25.1263 15.5391 25.2591 15.4074L30.3025 10.3357H1.41662C1.0409 10.3357 0.680561 10.1865 0.414886 9.92078C0.149208 9.65511 -4.57764e-05 9.29477 -4.57764e-05 8.91905C-4.57764e-05 8.54332 0.149208 8.18299 0.414886 7.91731C0.680561 7.65164 1.0409 7.50238 1.41662 7.50238H30.3875L25.2591 2.37405C25.008 2.11058 24.8679 1.76055 24.8679 1.39655C24.8679 1.03255 25.008 0.682514 25.2591 0.419048C25.3908 0.286266 25.5475 0.180873 25.7201 0.108951C25.8928 0.0370288 26.0779 0 26.265 0C26.452 0 26.6371 0.0370288 26.8098 0.108951C26.9824 0.180873 27.1391 0.286266 27.2708 0.419048L32.7533 5.87321C33.5492 6.67009 33.9962 7.75029 33.9962 8.87655C33.9962 10.0028 33.5492 11.083 32.7533 11.8799Z", "fill", "white"], [1, ""], [1, "absolute", "top-0", "right-0", "rounded-t-[55px]", "hidden", "lg:block"], ["src", "./Image/b40da919867b6b6db42e08a5e250fce5e8faedde.png", "alt", "", 1, "w-full", "h-auto"], [1, "absolute", "top-0", "right-[-30px]", "rounded-t-[55px]", "hidden", "lg:block"], ["src", "./Image/75b57103fd007b97d3bd7370588b6d4d361825e9.png", "alt", "", 1, "w-full", "h-auto"]], template: function TravelEasyComponent_Template(rf, ctx) {
    if (rf & 1) {
      \u0275\u0275elementStart(0, "section", 0)(1, "div", 1)(2, "div", 2)(3, "div", 3)(4, "h2", 4);
      \u0275\u0275text(5, " We make world ");
      \u0275\u0275element(6, "br");
      \u0275\u0275text(7, "travel easy ");
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(8, "p", 5);
      \u0275\u0275text(9, " Traveling under your own power and at your own pace, you\u2019ll connect more meaningfully with your destination and have more fun! ");
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(10, "div", 6)(11, "div", 7);
      \u0275\u0275namespaceSVG();
      \u0275\u0275elementStart(12, "svg", 8)(13, "g", 9);
      \u0275\u0275element(14, "path", 10);
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(15, "defs")(16, "clipPath", 11);
      \u0275\u0275element(17, "rect", 12);
      \u0275\u0275elementEnd()()();
      \u0275\u0275namespaceHTML();
      \u0275\u0275elementStart(18, "div")(19, "h4", 13);
      \u0275\u0275text(20, "Giving you a Best Price Guarantee.");
      \u0275\u0275elementEnd()()()();
      \u0275\u0275elementStart(21, "div", 6)(22, "div", 7);
      \u0275\u0275namespaceSVG();
      \u0275\u0275elementStart(23, "svg", 8)(24, "g", 9);
      \u0275\u0275element(25, "path", 10);
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(26, "defs")(27, "clipPath", 11);
      \u0275\u0275element(28, "rect", 12);
      \u0275\u0275elementEnd()()();
      \u0275\u0275namespaceHTML();
      \u0275\u0275elementStart(29, "div")(30, "h4", 13);
      \u0275\u0275text(31, "Tours delivered by qualified and licensed operators..");
      \u0275\u0275elementEnd()()()();
      \u0275\u0275elementStart(32, "div", 6)(33, "div", 7);
      \u0275\u0275namespaceSVG();
      \u0275\u0275elementStart(34, "svg", 8)(35, "g", 9);
      \u0275\u0275element(36, "path", 10);
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(37, "defs")(38, "clipPath", 11);
      \u0275\u0275element(39, "rect", 12);
      \u0275\u0275elementEnd()()();
      \u0275\u0275namespaceHTML();
      \u0275\u0275elementStart(40, "div")(41, "h4", 13);
      \u0275\u0275text(42, "Supported by genuine customer reviews.");
      \u0275\u0275elementEnd()()()();
      \u0275\u0275elementStart(43, "div", 6)(44, "div", 7);
      \u0275\u0275namespaceSVG();
      \u0275\u0275elementStart(45, "svg", 8)(46, "g", 9);
      \u0275\u0275element(47, "path", 10);
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(48, "defs")(49, "clipPath", 11);
      \u0275\u0275element(50, "rect", 12);
      \u0275\u0275elementEnd()()();
      \u0275\u0275namespaceHTML();
      \u0275\u0275elementStart(51, "div")(52, "h4", 13);
      \u0275\u0275text(53, "Connecting you directly with a local travel expert");
      \u0275\u0275elementEnd()()()();
      \u0275\u0275elementStart(54, "button", 14);
      \u0275\u0275text(55, "Explore our tours");
      \u0275\u0275namespaceSVG();
      \u0275\u0275elementStart(56, "svg", 15);
      \u0275\u0275element(57, "path", 16);
      \u0275\u0275elementEnd()()();
      \u0275\u0275namespaceHTML();
      \u0275\u0275elementStart(58, "div", 17)(59, "div", 18);
      \u0275\u0275element(60, "img", 19);
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(61, "div", 20);
      \u0275\u0275element(62, "img", 21);
      \u0275\u0275elementEnd()()()()();
    }
  }, encapsulation: 2 });
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(TravelEasyComponent, [{
    type: Component,
    args: [{ selector: "app-travel-easy", imports: [], template: '<section class=" py-20">\r\n    <div class="max-w-[1440px] mx-auto  bg-[#FFFAF2] rounded-[55px]">\r\n        <div class="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center relative">\r\n            <!-- Right -->\r\n            <div class="space-y-8 p-20">\r\n                <h2 class="text-4xl font-bold leading-tight">\r\n                    We make world <br>travel easy\r\n                </h2>\r\n                <p class="text-gray-600 max-w-md leading-[40px]">\r\n                    Traveling under your own power and at your own pace, you\u2019ll connect more meaningfully with your\r\n                    destination and have more fun! </p>\r\n                <div class="flex items-center ">\r\n                    <div class="flex items-center gap-4">\r\n                        <svg width="30" height="30" viewBox="0 0 36 36" fill="none" xmlns="http://www.w3.org/2000/svg">\r\n                            <g clip-path="url(#clip0_88_3796)">\r\n                                <path\r\n                                    d="M27.321 13.647C27.9015 14.238 27.8925 15.1875 27.3 15.768L20.661 22.2855C19.4865 23.4375 17.9745 24.012 16.461 24.012C14.964 24.012 13.467 23.448 12.297 22.3185L9.4485 19.518C8.8575 18.9375 8.85 17.988 9.4305 17.397C10.0095 16.8045 10.962 16.797 11.5515 17.379L14.391 20.1705C15.555 21.2955 17.3925 21.2895 18.5625 20.1435L25.2 13.6275C25.7895 13.0455 26.736 13.056 27.321 13.647ZM36 18C36 27.9255 27.9255 36 18 36C8.0745 36 0 27.9255 0 18C0 8.0745 8.0745 0 18 0C27.9255 0 36 8.0745 36 18ZM33 18C33 9.729 26.271 3 18 3C9.729 3 3 9.729 3 18C3 26.271 9.729 33 18 33C26.271 33 33 26.271 33 18Z"\r\n                                    fill="#27AFCB" />\r\n                            </g>\r\n                            <defs>\r\n                                <clipPath id="clip0_88_3796">\r\n                                    <rect width="36" height="36" fill="white" />\r\n                                </clipPath>\r\n                            </defs>\r\n                        </svg>\r\n                        <div>\r\n                            <h4 class="font-semibold">Giving you a Best Price Guarantee.</h4>\r\n                        </div>\r\n                    </div>\r\n                </div>\r\n                <div class="flex items-center ">\r\n                    <div class="flex items-center gap-4">\r\n                        <svg width="30" height="30" viewBox="0 0 36 36" fill="none" xmlns="http://www.w3.org/2000/svg">\r\n                            <g clip-path="url(#clip0_88_3796)">\r\n                                <path\r\n                                    d="M27.321 13.647C27.9015 14.238 27.8925 15.1875 27.3 15.768L20.661 22.2855C19.4865 23.4375 17.9745 24.012 16.461 24.012C14.964 24.012 13.467 23.448 12.297 22.3185L9.4485 19.518C8.8575 18.9375 8.85 17.988 9.4305 17.397C10.0095 16.8045 10.962 16.797 11.5515 17.379L14.391 20.1705C15.555 21.2955 17.3925 21.2895 18.5625 20.1435L25.2 13.6275C25.7895 13.0455 26.736 13.056 27.321 13.647ZM36 18C36 27.9255 27.9255 36 18 36C8.0745 36 0 27.9255 0 18C0 8.0745 8.0745 0 18 0C27.9255 0 36 8.0745 36 18ZM33 18C33 9.729 26.271 3 18 3C9.729 3 3 9.729 3 18C3 26.271 9.729 33 18 33C26.271 33 33 26.271 33 18Z"\r\n                                    fill="#27AFCB" />\r\n                            </g>\r\n                            <defs>\r\n                                <clipPath id="clip0_88_3796">\r\n                                    <rect width="36" height="36" fill="white" />\r\n                                </clipPath>\r\n                            </defs>\r\n                        </svg>\r\n                        <div>\r\n                            <h4 class="font-semibold">Tours delivered by qualified and licensed \u2028operators..</h4>\r\n                        </div>\r\n                    </div>\r\n                </div>\r\n                <div class="flex items-center ">\r\n                    <div class="flex items-center gap-4">\r\n                        <svg width="30" height="30" viewBox="0 0 36 36" fill="none" xmlns="http://www.w3.org/2000/svg">\r\n                            <g clip-path="url(#clip0_88_3796)">\r\n                                <path\r\n                                    d="M27.321 13.647C27.9015 14.238 27.8925 15.1875 27.3 15.768L20.661 22.2855C19.4865 23.4375 17.9745 24.012 16.461 24.012C14.964 24.012 13.467 23.448 12.297 22.3185L9.4485 19.518C8.8575 18.9375 8.85 17.988 9.4305 17.397C10.0095 16.8045 10.962 16.797 11.5515 17.379L14.391 20.1705C15.555 21.2955 17.3925 21.2895 18.5625 20.1435L25.2 13.6275C25.7895 13.0455 26.736 13.056 27.321 13.647ZM36 18C36 27.9255 27.9255 36 18 36C8.0745 36 0 27.9255 0 18C0 8.0745 8.0745 0 18 0C27.9255 0 36 8.0745 36 18ZM33 18C33 9.729 26.271 3 18 3C9.729 3 3 9.729 3 18C3 26.271 9.729 33 18 33C26.271 33 33 26.271 33 18Z"\r\n                                    fill="#27AFCB" />\r\n                            </g>\r\n                            <defs>\r\n                                <clipPath id="clip0_88_3796">\r\n                                    <rect width="36" height="36" fill="white" />\r\n                                </clipPath>\r\n                            </defs>\r\n                        </svg>\r\n                        <div>\r\n                            <h4 class="font-semibold">Supported by genuine customer reviews.</h4>\r\n                        </div>\r\n                    </div>\r\n                </div>\r\n                <div class="flex items-center ">\r\n                    <div class="flex items-center gap-4">\r\n                        <svg width="30" height="30" viewBox="0 0 36 36" fill="none" xmlns="http://www.w3.org/2000/svg">\r\n                            <g clip-path="url(#clip0_88_3796)">\r\n                                <path\r\n                                    d="M27.321 13.647C27.9015 14.238 27.8925 15.1875 27.3 15.768L20.661 22.2855C19.4865 23.4375 17.9745 24.012 16.461 24.012C14.964 24.012 13.467 23.448 12.297 22.3185L9.4485 19.518C8.8575 18.9375 8.85 17.988 9.4305 17.397C10.0095 16.8045 10.962 16.797 11.5515 17.379L14.391 20.1705C15.555 21.2955 17.3925 21.2895 18.5625 20.1435L25.2 13.6275C25.7895 13.0455 26.736 13.056 27.321 13.647ZM36 18C36 27.9255 27.9255 36 18 36C8.0745 36 0 27.9255 0 18C0 8.0745 8.0745 0 18 0C27.9255 0 36 8.0745 36 18ZM33 18C33 9.729 26.271 3 18 3C9.729 3 3 9.729 3 18C3 26.271 9.729 33 18 33C26.271 33 33 26.271 33 18Z"\r\n                                    fill="#27AFCB" />\r\n                            </g>\r\n                            <defs>\r\n                                <clipPath id="clip0_88_3796">\r\n                                    <rect width="36" height="36" fill="white" />\r\n                                </clipPath>\r\n                            </defs>\r\n                        </svg>\r\n                        <div>\r\n                            <h4 class="font-semibold">Connecting you directly with a local travel expert</h4>\r\n                        </div>\r\n                    </div>\r\n                </div>\r\n\r\n                <button class="bg-[#27AFCB] text-white px-6 py-3\r\n                 rounded-xl font-semibold flex items-center gap-2">Explore our tours<svg width="34" height="18"\r\n                        viewBox="0 0 34 18" fill="none" xmlns="http://www.w3.org/2000/svg">\r\n                        <path\r\n                            d="M32.7533 11.8799L27.2708 17.419C27.1391 17.5518 26.9824 17.6572 26.8098 17.7291C26.6371 17.8011 26.452 17.8381 26.265 17.8381C26.0779 17.8381 25.8928 17.8011 25.7201 17.7291C25.5475 17.6572 25.3908 17.5518 25.2591 17.419C25.1263 17.2873 25.0209 17.1307 24.949 16.958C24.8771 16.7854 24.8401 16.6002 24.8401 16.4132C24.8401 16.2262 24.8771 16.041 24.949 15.8684C25.0209 15.6958 25.1263 15.5391 25.2591 15.4074L30.3025 10.3357H1.41662C1.0409 10.3357 0.680561 10.1865 0.414886 9.92078C0.149208 9.65511 -4.57764e-05 9.29477 -4.57764e-05 8.91905C-4.57764e-05 8.54332 0.149208 8.18299 0.414886 7.91731C0.680561 7.65164 1.0409 7.50238 1.41662 7.50238H30.3875L25.2591 2.37405C25.008 2.11058 24.8679 1.76055 24.8679 1.39655C24.8679 1.03255 25.008 0.682514 25.2591 0.419048C25.3908 0.286266 25.5475 0.180873 25.7201 0.108951C25.8928 0.0370288 26.0779 0 26.265 0C26.452 0 26.6371 0.0370288 26.8098 0.108951C26.9824 0.180873 27.1391 0.286266 27.2708 0.419048L32.7533 5.87321C33.5492 6.67009 33.9962 7.75029 33.9962 8.87655C33.9962 10.0028 33.5492 11.083 32.7533 11.8799Z"\r\n                            fill="white" />\r\n                    </svg>\r\n                </button>\r\n\r\n            </div>\r\n            <!-- Left -->\r\n            <div class="  ">\r\n                <div class="absolute top-0 right-0 rounded-t-[55px] hidden lg:block">\r\n                    <img src="./Image/b40da919867b6b6db42e08a5e250fce5e8faedde.png" alt="" class="w-full h-auto" />\r\n                </div>\r\n                <div class="absolute top-0 right-[-30px] rounded-t-[55px] hidden lg:block">\r\n                    <img src="./Image/75b57103fd007b97d3bd7370588b6d4d361825e9.png" alt="" class="w-full h-auto" />\r\n                </div>\r\n            </div>\r\n\r\n        </div>\r\n    </div>\r\n</section>' }]
  }], null, null);
})();
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && \u0275setClassDebugInfo(TravelEasyComponent, { className: "TravelEasyComponent", filePath: "component/shared/travel-easy/travel-easy.component.ts", lineNumber: 9 });
})();

// src/app/component/shared/card/card.component.ts
function CardComponent_Conditional_92_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 64)(1, "span", 67);
    \u0275\u0275text(2, "20% OFF");
    \u0275\u0275elementEnd()();
  }
}
function CardComponent_Conditional_93_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 65)(1, "span", 67);
    \u0275\u0275text(2, "Adventure");
    \u0275\u0275elementEnd()();
  }
}
function CardComponent_Conditional_94_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 66)(1, "span", 67);
    \u0275\u0275text(2, "6 spots left");
    \u0275\u0275elementEnd()();
  }
}
var CardComponent = class _CardComponent {
  isSale = false;
  Adventure = false;
  spot = false;
  static \u0275fac = function CardComponent_Factory(__ngFactoryType__) {
    return new (__ngFactoryType__ || _CardComponent)();
  };
  static \u0275cmp = /* @__PURE__ */ \u0275\u0275defineComponent({ type: _CardComponent, selectors: [["app-card"]], inputs: { isSale: "isSale", Adventure: "Adventure", spot: "spot" }, decls: 95, vars: 3, consts: [[1, "main-card", "rounded-[14px]", "overflow-hidden", "main-shadow", "bg-white", "relative", "my-10", "cursor-pointer", "group"], [1, "card-image", "w-full", "secound-shadow", "relative", "overflow-hidden"], ["src", "./Image/cda6279fc058472f3997d1d0a20170597314b07b.jpg", "alt", "card-img w-full h-full object-cover  transition-all duration-500 "], [1, "card-img-overlay", "bg-[#00000040]", "absolute", "top-0", "left-0", "w-full", "h-full"], [1, "card-fly", "bg-white", "rounded-[12px]", "w-[80%]", "m-auto", "main-shadow", "p-[20px]", "flex", "justify-between", "align-center", "translate-y-[-50%]"], [1, "flex", "align-center", "gap-2"], ["width", "18", "height", "18", "viewBox", "0 0 18 18", "fill", "none", "xmlns", "http://www.w3.org/2000/svg"], ["clip-path", "url(#clip0_725_185)"], ["d", "M6 9H4.5C3.67275 9 3 9.67275 3 10.5V12C3 12.8273 3.67275 13.5 4.5 13.5H6C6.82725 13.5 7.5 12.8273 7.5 12V10.5C7.5 9.67275 6.82725 9 6 9ZM4.5 12V10.5H6V12H4.5ZM14.25 1.5H13.5V0.75C13.5 0.336 13.1648 0 12.75 0C12.3352 0 12 0.336 12 0.75V1.5H6V0.75C6 0.336 5.66475 0 5.25 0C4.83525 0 4.5 0.336 4.5 0.75V1.5H3.75C1.68225 1.5 0 3.18225 0 5.25V14.25C0 16.3177 1.68225 18 3.75 18H14.25C16.3177 18 18 16.3177 18 14.25V5.25C18 3.18225 16.3177 1.5 14.25 1.5ZM3.75 3H14.25C15.4905 3 16.5 4.0095 16.5 5.25V6H1.5V5.25C1.5 4.0095 2.5095 3 3.75 3ZM14.25 16.5H3.75C2.5095 16.5 1.5 15.4905 1.5 14.25V7.5H16.5V14.25C16.5 15.4905 15.4905 16.5 14.25 16.5Z", "fill", "#FFBD45"], ["id", "clip0_725_185"], ["width", "18", "height", "18", "fill", "white"], [1, "text-[18px]"], ["clip-path", "url(#clip0_725_189)"], ["d", "M9 9C9.89002 9 10.76 8.73608 11.5001 8.24162C12.2401 7.74715 12.8169 7.04434 13.1575 6.22208C13.4981 5.39981 13.5872 4.49501 13.4135 3.6221C13.2399 2.74918 12.8113 1.94736 12.182 1.31802C11.5526 0.688685 10.7508 0.260102 9.87791 0.0864683C9.00499 -0.0871652 8.10019 0.00194979 7.27792 0.342544C6.45566 0.683138 5.75285 1.25991 5.25839 1.99994C4.76392 2.73996 4.5 3.60999 4.5 4.5C4.50119 5.69311 4.97568 6.83701 5.81934 7.68067C6.66299 8.52432 7.80689 8.99881 9 9ZM9 1.5C9.59334 1.5 10.1734 1.67595 10.6667 2.00559C11.1601 2.33524 11.5446 2.80377 11.7716 3.35195C11.9987 3.90013 12.0581 4.50333 11.9424 5.08527C11.8266 5.66722 11.5409 6.20177 11.1213 6.62132C10.7018 7.04088 10.1672 7.3266 9.58527 7.44236C9.00333 7.55811 8.40013 7.4987 7.85195 7.27164C7.30377 7.04458 6.83524 6.66006 6.50559 6.16671C6.17595 5.67337 6 5.09335 6 4.5C6 3.70435 6.31607 2.94129 6.87868 2.37868C7.44129 1.81607 8.20435 1.5 9 1.5Z", "fill", "#FFBD45"], ["d", "M9 10.5C7.2104 10.502 5.49466 11.2138 4.22922 12.4792C2.96378 13.7447 2.25199 15.4604 2.25 17.25C2.25 17.4489 2.32902 17.6397 2.46967 17.7803C2.61032 17.921 2.80109 18 3 18C3.19891 18 3.38968 17.921 3.53033 17.7803C3.67098 17.6397 3.75 17.4489 3.75 17.25C3.75 15.8576 4.30312 14.5223 5.28769 13.5377C6.27226 12.5531 7.60761 12 9 12C10.3924 12 11.7277 12.5531 12.7123 13.5377C13.6969 14.5223 14.25 15.8576 14.25 17.25C14.25 17.4489 14.329 17.6397 14.4697 17.7803C14.6103 17.921 14.8011 18 15 18C15.1989 18 15.3897 17.921 15.5303 17.7803C15.671 17.6397 15.75 17.4489 15.75 17.25C15.748 15.4604 15.0362 13.7447 13.7708 12.4792C12.5053 11.2138 10.7896 10.502 9 10.5Z", "fill", "#FFBD45"], ["id", "clip0_725_189"], [1, "stars"], ["width", "100", "height", "16", "viewBox", "0 0 100 16", "fill", "none", "xmlns", "http://www.w3.org/2000/svg"], ["clip-path", "url(#clip0_725_193)"], ["d", "M0.884673 8.26647L3.25801 9.99981L2.35667 12.7911C2.21101 13.2241 2.20917 13.6925 2.35141 14.1265C2.49366 14.5606 2.77237 14.9371 3.14601 15.1998C3.51324 15.471 3.95827 15.6163 4.41478 15.614C4.87128 15.6117 5.31484 15.462 5.67934 15.1871L8.00001 13.4791L10.3213 15.1851C10.6879 15.4548 11.1305 15.6012 11.5856 15.6034C12.0406 15.6057 12.4847 15.4635 12.8539 15.1975C13.223 14.9314 13.4983 14.5552 13.6402 14.1228C13.7821 13.6904 13.7832 13.2242 13.6433 12.7911L12.742 9.99981L15.1153 8.26647C15.4814 7.99881 15.7536 7.62231 15.8929 7.19073C16.0322 6.75916 16.0316 6.2946 15.8911 5.8634C15.7506 5.4322 15.4775 5.05642 15.1107 4.78974C14.7439 4.52306 14.3022 4.37912 13.8487 4.37847H10.9333L10.0487 1.62114C9.90955 1.18711 9.63619 0.808483 9.26799 0.53985C8.89979 0.271218 8.45578 0.126465 8.00001 0.126465C7.54423 0.126465 7.10023 0.271218 6.73203 0.53985C6.36383 0.808483 6.09046 1.18711 5.95134 1.62114L5.06667 4.37847H2.15401C1.7005 4.37912 1.2588 4.52306 0.891993 4.78974C0.525185 5.05642 0.252034 5.4322 0.111554 5.8634C-0.0289254 6.2946 -0.0295472 6.75916 0.109778 7.19073C0.249102 7.62231 0.521247 7.99881 0.88734 8.26647H0.884673Z", "fill", "#FFBD45"], ["clip-path", "url(#clip1_725_193)"], ["d", "M21.8847 8.26647L24.258 9.99981L23.3567 12.7911C23.211 13.2241 23.2092 13.6925 23.3514 14.1265C23.4937 14.5606 23.7724 14.9371 24.146 15.1998C24.5132 15.471 24.9583 15.6163 25.4148 15.614C25.8713 15.6117 26.3148 15.462 26.6793 15.1871L29 13.4791L31.3213 15.1851C31.6879 15.4548 32.1305 15.6012 32.5856 15.6034C33.0406 15.6057 33.4847 15.4635 33.8539 15.1975C34.223 14.9314 34.4983 14.5552 34.6402 14.1228C34.7821 13.6904 34.7832 13.2242 34.6433 12.7911L33.742 9.99981L36.1153 8.26647C36.4814 7.99881 36.7536 7.62231 36.8929 7.19073C37.0322 6.75916 37.0316 6.2946 36.8911 5.8634C36.7506 5.4322 36.4775 5.05642 36.1107 4.78974C35.7439 4.52306 35.3022 4.37912 34.8487 4.37847H31.9333L31.0487 1.62114C30.9096 1.18711 30.6362 0.808483 30.268 0.53985C29.8998 0.271218 29.4558 0.126465 29 0.126465C28.5442 0.126465 28.1002 0.271218 27.732 0.53985C27.3638 0.808483 27.0905 1.18711 26.9513 1.62114L26.0667 4.37847H23.154C22.7005 4.37912 22.2588 4.52306 21.892 4.78974C21.5252 5.05642 21.252 5.4322 21.1116 5.8634C20.9711 6.2946 20.9705 6.75916 21.1098 7.19073C21.2491 7.62231 21.5212 7.99881 21.8873 8.26647H21.8847Z", "fill", "#FFBD45"], ["clip-path", "url(#clip2_725_193)"], ["d", "M42.8847 8.26647L45.258 9.99981L44.3567 12.7911C44.211 13.2241 44.2092 13.6925 44.3514 14.1265C44.4937 14.5606 44.7724 14.9371 45.146 15.1998C45.5132 15.471 45.9583 15.6163 46.4148 15.614C46.8713 15.6117 47.3148 15.462 47.6793 15.1871L50 13.4791L52.3213 15.1851C52.6879 15.4548 53.1305 15.6012 53.5856 15.6034C54.0406 15.6057 54.4847 15.4635 54.8539 15.1975C55.223 14.9314 55.4983 14.5552 55.6402 14.1228C55.7821 13.6904 55.7832 13.2242 55.6433 12.7911L54.742 9.99981L57.1153 8.26647C57.4814 7.99881 57.7536 7.62231 57.8929 7.19073C58.0322 6.75916 58.0316 6.2946 57.8911 5.8634C57.7506 5.4322 57.4775 5.05642 57.1107 4.78974C56.7439 4.52306 56.3022 4.37912 55.8487 4.37847H52.9333L52.0487 1.62114C51.9096 1.18711 51.6362 0.808483 51.268 0.53985C50.8998 0.271218 50.4558 0.126465 50 0.126465C49.5442 0.126465 49.1002 0.271218 48.732 0.53985C48.3638 0.808483 48.0905 1.18711 47.9513 1.62114L47.0667 4.37847H44.154C43.7005 4.37912 43.2588 4.52306 42.892 4.78974C42.5252 5.05642 42.252 5.4322 42.1116 5.8634C41.9711 6.2946 41.9705 6.75916 42.1098 7.19073C42.2491 7.62231 42.5212 7.99881 42.8873 8.26647H42.8847Z", "fill", "#FFBD45"], ["clip-path", "url(#clip3_725_193)"], ["d", "M63.8847 8.26647L66.258 9.99981L65.3567 12.7911C65.211 13.2241 65.2092 13.6925 65.3514 14.1265C65.4937 14.5606 65.7724 14.9371 66.146 15.1998C66.5132 15.471 66.9583 15.6163 67.4148 15.614C67.8713 15.6117 68.3148 15.462 68.6793 15.1871L71 13.4791L73.3213 15.1851C73.6879 15.4548 74.1305 15.6012 74.5856 15.6034C75.0406 15.6057 75.4847 15.4635 75.8539 15.1975C76.223 14.9314 76.4983 14.5552 76.6402 14.1228C76.7821 13.6904 76.7832 13.2242 76.6433 12.7911L75.742 9.99981L78.1153 8.26647C78.4814 7.99881 78.7536 7.62231 78.8929 7.19073C79.0322 6.75916 79.0316 6.2946 78.8911 5.8634C78.7506 5.4322 78.4775 5.05642 78.1107 4.78974C77.7439 4.52306 77.3022 4.37912 76.8487 4.37847H73.9333L73.0487 1.62114C72.9096 1.18711 72.6362 0.808483 72.268 0.53985C71.8998 0.271218 71.4558 0.126465 71 0.126465C70.5442 0.126465 70.1002 0.271218 69.732 0.53985C69.3638 0.808483 69.0905 1.18711 68.9513 1.62114L68.0667 4.37847H65.154C64.7005 4.37912 64.2588 4.52306 63.892 4.78974C63.5252 5.05642 63.252 5.4322 63.1116 5.8634C62.9711 6.2946 62.9705 6.75916 63.1098 7.19073C63.2491 7.62231 63.5212 7.99881 63.8873 8.26647H63.8847Z", "fill", "#FFBD45"], ["clip-path", "url(#clip4_725_193)"], ["d", "M84.8847 8.26647L87.258 9.99981L86.3567 12.7911C86.211 13.2241 86.2092 13.6925 86.3514 14.1265C86.4937 14.5606 86.7724 14.9371 87.146 15.1998C87.5132 15.471 87.9583 15.6163 88.4148 15.614C88.8713 15.6117 89.3148 15.462 89.6793 15.1871L92 13.4791L94.3213 15.1851C94.6879 15.4548 95.1305 15.6012 95.5856 15.6034C96.0406 15.6057 96.4847 15.4635 96.8539 15.1975C97.223 14.9314 97.4983 14.5552 97.6402 14.1228C97.7821 13.6904 97.7832 13.2242 97.6433 12.7911L96.742 9.99981L99.1153 8.26647C99.4814 7.99881 99.7536 7.62231 99.8929 7.19073C100.032 6.75916 100.032 6.2946 99.8911 5.8634C99.7506 5.4322 99.4775 5.05642 99.1107 4.78974C98.7439 4.52306 98.3022 4.37912 97.8487 4.37847H94.9333L94.0487 1.62114C93.9096 1.18711 93.6362 0.808483 93.268 0.53985C92.8998 0.271218 92.4558 0.126465 92 0.126465C91.5442 0.126465 91.1002 0.271218 90.732 0.53985C90.3638 0.808483 90.0905 1.18711 89.9513 1.62114L89.0667 4.37847H86.154C85.7005 4.37912 85.2588 4.52306 84.892 4.78974C84.5252 5.05642 84.252 5.4322 84.1116 5.8634C83.9711 6.2946 83.9705 6.75916 84.1098 7.19073C84.2491 7.62231 84.5212 7.99881 84.8873 8.26647H84.8847Z", "fill", "#C9C9C9"], ["id", "clip0_725_193"], ["width", "16", "height", "16", "fill", "white"], ["id", "clip1_725_193"], ["width", "16", "height", "16", "fill", "white", "transform", "translate(21)"], ["id", "clip2_725_193"], ["width", "16", "height", "16", "fill", "white", "transform", "translate(42)"], ["id", "clip3_725_193"], ["width", "16", "height", "16", "fill", "white", "transform", "translate(63)"], ["id", "clip4_725_193"], ["width", "16", "height", "16", "fill", "white", "transform", "translate(84)"], [1, "when-cover-stars", "flex", "align-center", "gap-2"], [1, "text-[#68D968]", "flex", "items-center", "gap-2"], ["width", "16", "height", "16", "viewBox", "0 0 16 16", "fill", "none", "xmlns", "http://www.w3.org/2000/svg"], ["clip-path", "url(#clip0_88_3951)"], ["d", "M12.6667 0H3.33333C2.4496 0.00105857 1.60237 0.352588 0.97748 0.97748C0.352588 1.60237 0.00105857 2.4496 0 3.33333L0 12.6667C0.00105857 13.5504 0.352588 14.3976 0.97748 15.0225C1.60237 15.6474 2.4496 15.9989 3.33333 16H12.6667C13.5504 15.9989 14.3976 15.6474 15.0225 15.0225C15.6474 14.3976 15.9989 13.5504 16 12.6667V3.33333C15.9989 2.4496 15.6474 1.60237 15.0225 0.97748C14.3976 0.352588 13.5504 0.00105857 12.6667 0ZM3.33333 1.33333H12.6667C13.1971 1.33333 13.7058 1.54405 14.0809 1.91912C14.456 2.29419 14.6667 2.8029 14.6667 3.33333V12.6667C14.6655 12.9637 14.5971 13.2565 14.4667 13.5233L8.358 7.41467C8.04846 7.10504 7.68096 6.85944 7.27648 6.69186C6.87201 6.52429 6.43848 6.43805 6.00067 6.43805C5.56285 6.43805 5.12933 6.52429 4.72485 6.69186C4.32038 6.85944 3.95287 7.10504 3.64333 7.41467L1.33333 9.724V3.33333C1.33333 2.8029 1.54405 2.29419 1.91912 1.91912C2.29419 1.54405 2.8029 1.33333 3.33333 1.33333ZM3.33333 14.6667C2.8029 14.6667 2.29419 14.456 1.91912 14.0809C1.54405 13.7058 1.33333 13.1971 1.33333 12.6667V11.6093L4.58533 8.35733C4.77107 8.17148 4.9916 8.02405 5.23434 7.92346C5.47707 7.82287 5.73725 7.77109 6 7.77109C6.26275 7.77109 6.52293 7.82287 6.76566 7.92346C7.0084 8.02405 7.22893 8.17148 7.41467 8.35733L13.5233 14.4667C13.2565 14.5971 12.9637 14.6655 12.6667 14.6667H3.33333Z", "fill", "#68D968"], ["d", "M10.6666 6.99992C11.1281 6.99992 11.5792 6.86307 11.9629 6.60668C12.3466 6.35029 12.6457 5.98588 12.8223 5.55951C12.9989 5.13315 13.0451 4.664 12.9551 4.21138C12.8651 3.75875 12.6428 3.34299 12.3165 3.01667C11.9902 2.69035 11.5744 2.46812 11.1218 2.37809C10.6692 2.28806 10.2 2.33426 9.77366 2.51087C9.3473 2.68747 8.98288 2.98654 8.72649 3.37026C8.4701 3.75397 8.33325 4.2051 8.33325 4.66659C8.33325 5.28542 8.57908 5.87892 9.01667 6.3165C9.45425 6.75409 10.0477 6.99992 10.6666 6.99992ZM10.6666 3.66659C10.8644 3.66659 11.0577 3.72524 11.2222 3.83512C11.3866 3.945 11.5148 4.10118 11.5905 4.2839C11.6662 4.46663 11.686 4.6677 11.6474 4.86168C11.6088 5.05566 11.5135 5.23384 11.3737 5.37369C11.2338 5.51355 11.0557 5.60879 10.8617 5.64737C10.6677 5.68596 10.4666 5.66615 10.2839 5.59047C10.1012 5.51478 9.945 5.38661 9.83512 5.22216C9.72523 5.05771 9.66659 4.86437 9.66659 4.66659C9.66659 4.40137 9.77194 4.14702 9.95948 3.95948C10.147 3.77194 10.4014 3.66659 10.6666 3.66659Z", "fill", "#68D968"], ["id", "clip0_88_3951"], ["d", "M15.2687 4.35857C14.818 4.13324 14.2867 4.18057 13.884 4.4839C13.858 4.50324 13.8333 4.52524 13.8107 4.5479L12.6393 5.7299C12.4987 4.0199 11.0787 2.66724 9.33333 2.66724H3.33333C1.49533 2.66657 0 4.1619 0 5.9999V9.9999C0 11.8379 1.49533 13.3332 3.33333 13.3332H9.33333C11.086 13.3332 12.512 11.9686 12.6413 10.2486L13.812 11.4179C13.8347 11.4399 13.858 11.4599 13.8833 11.4792C14.118 11.6552 14.3953 11.7446 14.6753 11.7446C14.8773 11.7446 15.0793 11.6986 15.2687 11.6039C15.72 11.3786 16 10.9246 16 10.4212V5.54257C16 5.0379 15.72 4.5839 15.2687 4.35857ZM9.33333 11.9999H3.33333C2.23067 11.9999 1.33333 11.1026 1.33333 9.9999V5.9999C1.33333 4.89724 2.23067 3.9999 3.33333 3.9999H9.33333C10.436 3.9999 11.3333 4.89724 11.3333 5.9999V9.9999C11.3333 11.1026 10.436 11.9999 9.33333 11.9999ZM12.6667 8.38857V7.5959L14.6667 5.57724L14.6833 10.4026L12.6667 8.3879V8.38857Z", "fill", "#68D968"], [1, "card-content", "p-[20px]"], [1, "text-[24px]", "font-bold", "mb-2"], [1, "text-[18px]", "text-[#9A9A9A]", "flex", "items-center", "gap-2", "mb-3"], ["clip-path", "url(#clip0_725_208)"], ["d", "M7.99992 4C7.4725 4 6.95693 4.1564 6.5184 4.44941C6.07987 4.74243 5.73807 5.15891 5.53624 5.64618C5.33441 6.13345 5.2816 6.66962 5.38449 7.18691C5.48739 7.70419 5.74136 8.17935 6.1143 8.55229C6.48724 8.92523 6.9624 9.1792 7.47968 9.28209C7.99696 9.38499 8.53314 9.33218 9.02041 9.13035C9.50768 8.92851 9.92416 8.58672 10.2172 8.14819C10.5102 7.70966 10.6666 7.19408 10.6666 6.66667C10.6666 5.95942 10.3856 5.28115 9.88554 4.78105C9.38544 4.28095 8.70716 4 7.99992 4ZM7.99992 8C7.73621 8 7.47843 7.9218 7.25916 7.77529C7.03989 7.62878 6.869 7.42055 6.76808 7.17691C6.66716 6.93328 6.64076 6.66519 6.69221 6.40655C6.74365 6.14791 6.87064 5.91033 7.05711 5.72386C7.24358 5.53739 7.48116 5.4104 7.7398 5.35895C7.99844 5.30751 8.26653 5.33391 8.51016 5.43483C8.7538 5.53574 8.96204 5.70664 9.10855 5.92591C9.25505 6.14517 9.33325 6.40296 9.33325 6.66667C9.33325 7.02029 9.19278 7.35943 8.94273 7.60948C8.69268 7.85952 8.35354 8 7.99992 8Z", "fill", "#9A9A9A"], ["d", "M7.99996 15.9999C7.43859 16.0027 6.8847 15.8711 6.38467 15.6159C5.88464 15.3607 5.45303 14.9895 5.12596 14.5332C2.5853 11.0285 1.29663 8.39387 1.29663 6.70187C1.29663 4.92403 2.00287 3.21902 3.25999 1.9619C4.51711 0.704777 6.22213 -0.00146484 7.99996 -0.00146484C9.7778 -0.00146484 11.4828 0.704777 12.7399 1.9619C13.9971 3.21902 14.7033 4.92403 14.7033 6.70187C14.7033 8.39387 13.4146 11.0285 10.874 14.5332C10.5469 14.9895 10.1153 15.3607 9.61525 15.6159C9.11522 15.8711 8.56134 16.0027 7.99996 15.9999ZM7.99996 1.45387C6.60824 1.45546 5.27398 2.00902 4.28988 2.99312C3.30578 3.97721 2.75222 5.31148 2.75063 6.7032C2.75063 8.0432 4.01263 10.5212 6.3033 13.6805C6.49776 13.9484 6.75288 14.1664 7.04777 14.3167C7.34267 14.467 7.66897 14.5454 7.99996 14.5454C8.33096 14.5454 8.65726 14.467 8.95216 14.3167C9.24705 14.1664 9.50217 13.9484 9.69663 13.6805C11.9873 10.5212 13.2493 8.0432 13.2493 6.7032C13.2477 5.31148 12.6941 3.97721 11.7101 2.99312C10.726 2.00902 9.39169 1.45546 7.99996 1.45387Z", "fill", "#9A9A9A"], ["id", "clip0_725_208"], [1, "text-[#B6B6B6C7]", "mb-2"], [1, "flex", "justify-between", "align-center"], [1, "flex", "flex-col", "gap-2"], [1, "text-[#9A9A9A]", "text-[18px]"], [1, "text-[#FFBD45]", "text-[18px]", "font-medium"], [1, "flex", "items-center", "gap-4"], ["width", "27", "height", "27", "viewBox", "0 0 27 27", "fill", "none", "xmlns", "http://www.w3.org/2000/svg"], ["clip-path", "url(#clip0_725_220)"], ["d", "M26.01 15.851L21.6563 20.2498C21.5517 20.3552 21.4273 20.4389 21.2902 20.496C21.1531 20.5531 21.0061 20.5825 20.8575 20.5825C20.709 20.5825 20.562 20.5531 20.4249 20.496C20.2878 20.4389 20.1634 20.3552 20.0588 20.2498C19.9533 20.1452 19.8697 20.0208 19.8125 19.8837C19.7554 19.7466 19.726 19.5995 19.726 19.451C19.726 19.3025 19.7554 19.1555 19.8125 19.0184C19.8697 18.8813 19.9533 18.7568 20.0588 18.6523L24.0638 14.6248H1.12504C0.826668 14.6248 0.54052 14.5062 0.329542 14.2953C0.118563 14.0843 3.8147e-05 13.7981 3.8147e-05 13.4998C3.8147e-05 13.2014 0.118563 12.9152 0.329542 12.7043C0.54052 12.4933 0.826668 12.3748 1.12504 12.3748H24.1313L20.0588 8.30227C19.8593 8.09304 19.7481 7.81507 19.7481 7.52602C19.7481 7.23696 19.8593 6.95899 20.0588 6.74977C20.1634 6.64432 20.2878 6.56063 20.4249 6.50351C20.562 6.4464 20.709 6.41699 20.8575 6.41699C21.0061 6.41699 21.1531 6.4464 21.2902 6.50351C21.4273 6.56063 21.5517 6.64432 21.6563 6.74977L26.01 11.081C26.6421 11.7138 26.9971 12.5716 26.9971 13.466C26.9971 14.3604 26.6421 15.2182 26.01 15.851Z", "fill", "#FFBD45"], ["id", "clip0_725_220"], ["width", "27", "height", "27", "fill", "white", "transform", "matrix(-1 0 0 1 27 0)"], [1, "card-sale", "bg-[#CB272A]", "text-white", "py-[14px]", "px-[40px]", "flex", "justify-center", "rounded-[8px]", "w-[120px]", "absolute", "top-[20px]", "left-[20px]"], [1, "card-sale", "bg-[#68D968]", "text-white", "py-[14px]", "px-[40px]", "flex", "justify-center", "rounded-[8px]", "w-[120px]", "absolute", "top-[20px]", "left-[20px]"], [1, "card-sale", "bg-[#FFBD45]", "text-white", "py-[14px]", "px-[40px]", "flex", "justify-center", "rounded-[8px]", "w-[120px]", "absolute", "top-[20px]", "right-[20px]"], [1, "font-semibold", "whitespace-nowrap"]], template: function CardComponent_Template(rf, ctx) {
    if (rf & 1) {
      \u0275\u0275elementStart(0, "div", 0)(1, "div", 1);
      \u0275\u0275element(2, "img", 2)(3, "div", 3);
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(4, "div", 4)(5, "div", 5)(6, "div", 5);
      \u0275\u0275namespaceSVG();
      \u0275\u0275elementStart(7, "svg", 6)(8, "g", 7);
      \u0275\u0275element(9, "path", 8);
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(10, "defs")(11, "clipPath", 9);
      \u0275\u0275element(12, "rect", 10);
      \u0275\u0275elementEnd()()();
      \u0275\u0275namespaceHTML();
      \u0275\u0275elementStart(13, "span", 11);
      \u0275\u0275text(14, " 7 Days ");
      \u0275\u0275elementEnd()();
      \u0275\u0275elementStart(15, "div", 5);
      \u0275\u0275namespaceSVG();
      \u0275\u0275elementStart(16, "svg", 6)(17, "g", 12);
      \u0275\u0275element(18, "path", 13)(19, "path", 14);
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(20, "defs")(21, "clipPath", 15);
      \u0275\u0275element(22, "rect", 10);
      \u0275\u0275elementEnd()()();
      \u0275\u0275namespaceHTML();
      \u0275\u0275elementStart(23, "span", 11);
      \u0275\u0275text(24, "60");
      \u0275\u0275elementEnd()()();
      \u0275\u0275elementStart(25, "div", 16);
      \u0275\u0275namespaceSVG();
      \u0275\u0275elementStart(26, "svg", 17)(27, "g", 18);
      \u0275\u0275element(28, "path", 19);
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(29, "g", 20);
      \u0275\u0275element(30, "path", 21);
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(31, "g", 22);
      \u0275\u0275element(32, "path", 23);
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(33, "g", 24);
      \u0275\u0275element(34, "path", 25);
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(35, "g", 26);
      \u0275\u0275element(36, "path", 27);
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(37, "defs")(38, "clipPath", 28);
      \u0275\u0275element(39, "rect", 29);
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(40, "clipPath", 30);
      \u0275\u0275element(41, "rect", 31);
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(42, "clipPath", 32);
      \u0275\u0275element(43, "rect", 33);
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(44, "clipPath", 34);
      \u0275\u0275element(45, "rect", 35);
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(46, "clipPath", 36);
      \u0275\u0275element(47, "rect", 37);
      \u0275\u0275elementEnd()()()();
      \u0275\u0275namespaceHTML();
      \u0275\u0275elementStart(48, "div", 38)(49, "div", 39);
      \u0275\u0275namespaceSVG();
      \u0275\u0275elementStart(50, "svg", 40)(51, "g", 41);
      \u0275\u0275element(52, "path", 42)(53, "path", 43);
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(54, "defs")(55, "clipPath", 44);
      \u0275\u0275element(56, "rect", 29);
      \u0275\u0275elementEnd()()();
      \u0275\u0275namespaceHTML();
      \u0275\u0275elementStart(57, "span");
      \u0275\u0275text(58, "4");
      \u0275\u0275elementEnd()();
      \u0275\u0275elementStart(59, "div", 39);
      \u0275\u0275namespaceSVG();
      \u0275\u0275elementStart(60, "svg", 40);
      \u0275\u0275element(61, "path", 45);
      \u0275\u0275elementEnd();
      \u0275\u0275namespaceHTML();
      \u0275\u0275elementStart(62, "span");
      \u0275\u0275text(63, "4");
      \u0275\u0275elementEnd()()()();
      \u0275\u0275elementStart(64, "div", 46)(65, "h3", 47);
      \u0275\u0275text(66, "Pyramids");
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(67, "p", 48);
      \u0275\u0275namespaceSVG();
      \u0275\u0275elementStart(68, "svg", 40)(69, "g", 49);
      \u0275\u0275element(70, "path", 50)(71, "path", 51);
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(72, "defs")(73, "clipPath", 52);
      \u0275\u0275element(74, "rect", 29);
      \u0275\u0275elementEnd()()();
      \u0275\u0275text(75, " Giza Pyramids. ");
      \u0275\u0275elementEnd();
      \u0275\u0275namespaceHTML();
      \u0275\u0275element(76, "hr", 53);
      \u0275\u0275elementStart(77, "div", 54)(78, "div", 55)(79, "span", 56);
      \u0275\u0275text(80, "From");
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(81, "span", 57);
      \u0275\u0275text(82, "$1.500");
      \u0275\u0275elementEnd()();
      \u0275\u0275elementStart(83, "div", 58)(84, "span", 11);
      \u0275\u0275text(85, "Explore");
      \u0275\u0275elementEnd();
      \u0275\u0275namespaceSVG();
      \u0275\u0275elementStart(86, "svg", 59)(87, "g", 60);
      \u0275\u0275element(88, "path", 61);
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(89, "defs")(90, "clipPath", 62);
      \u0275\u0275element(91, "rect", 63);
      \u0275\u0275elementEnd()()()()()();
      \u0275\u0275template(92, CardComponent_Conditional_92_Template, 3, 0, "div", 64)(93, CardComponent_Conditional_93_Template, 3, 0, "div", 65)(94, CardComponent_Conditional_94_Template, 3, 0, "div", 66);
      \u0275\u0275elementEnd();
    }
    if (rf & 2) {
      \u0275\u0275advance(92);
      \u0275\u0275conditional(ctx.isSale ? 92 : -1);
      \u0275\u0275advance();
      \u0275\u0275conditional(ctx.Adventure ? 93 : -1);
      \u0275\u0275advance();
      \u0275\u0275conditional(ctx.spot ? 94 : -1);
    }
  }, styles: ["\n\n.main-shadow[_ngcontent-%COMP%] {\n  box-shadow: 0px 22px 38.7px -15px rgba(0, 0, 0, 0.1490196078);\n}\n.secound-shadow[_ngcontent-%COMP%] {\n  box-shadow: 0px 4px 4px 0px rgba(0, 0, 0, 0.2509803922);\n}\n.card-image[_ngcontent-%COMP%]   img[_ngcontent-%COMP%] {\n  transition: transform 0.5s ease;\n}\n.main-card[_ngcontent-%COMP%]:hover   .card-image[_ngcontent-%COMP%]   img[_ngcontent-%COMP%] {\n  transform: scale(1.2);\n}\n.card-img-overlay[_ngcontent-%COMP%] {\n  display: none;\n  transition: display 0.5s ease;\n}\n.main-card[_ngcontent-%COMP%]:hover   .card-img-overlay[_ngcontent-%COMP%] {\n  display: block;\n}\n.when-cover-stars[_ngcontent-%COMP%] {\n  display: none;\n}\n.main-card[_ngcontent-%COMP%]:hover   .stars[_ngcontent-%COMP%] {\n  display: none;\n}\n.main-card[_ngcontent-%COMP%]:hover   .when-cover-stars[_ngcontent-%COMP%] {\n  display: flex;\n}\n/*# sourceMappingURL=card.component.css.map */"] });
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(CardComponent, [{
    type: Component,
    args: [{ selector: "app-card", imports: [], template: '<div class="main-card rounded-[14px] overflow-hidden main-shadow bg-white relative my-10 cursor-pointer group ">\r\n    <div class="card-image  w-full secound-shadow relative overflow-hidden  ">\r\n        <img src="./Image/cda6279fc058472f3997d1d0a20170597314b07b.jpg"\r\n            alt="card-img w-full h-full object-cover  transition-all duration-500 ">\r\n        <div class="card-img-overlay bg-[#00000040] absolute top-0 left-0 w-full h-full"></div>\r\n    </div>\r\n    <div\r\n        class="card-fly bg-white rounded-[12px] w-[80%] m-auto main-shadow p-[20px] flex justify-between align-center translate-y-[-50%]">\r\n        <div class="flex align-center gap-2">\r\n            <div class="flex align-center gap-2">\r\n                <svg width="18" height="18" viewBox="0 0 18 18" fill="none" xmlns="http://www.w3.org/2000/svg">\r\n                    <g clip-path="url(#clip0_725_185)">\r\n                        <path\r\n                            d="M6 9H4.5C3.67275 9 3 9.67275 3 10.5V12C3 12.8273 3.67275 13.5 4.5 13.5H6C6.82725 13.5 7.5 12.8273 7.5 12V10.5C7.5 9.67275 6.82725 9 6 9ZM4.5 12V10.5H6V12H4.5ZM14.25 1.5H13.5V0.75C13.5 0.336 13.1648 0 12.75 0C12.3352 0 12 0.336 12 0.75V1.5H6V0.75C6 0.336 5.66475 0 5.25 0C4.83525 0 4.5 0.336 4.5 0.75V1.5H3.75C1.68225 1.5 0 3.18225 0 5.25V14.25C0 16.3177 1.68225 18 3.75 18H14.25C16.3177 18 18 16.3177 18 14.25V5.25C18 3.18225 16.3177 1.5 14.25 1.5ZM3.75 3H14.25C15.4905 3 16.5 4.0095 16.5 5.25V6H1.5V5.25C1.5 4.0095 2.5095 3 3.75 3ZM14.25 16.5H3.75C2.5095 16.5 1.5 15.4905 1.5 14.25V7.5H16.5V14.25C16.5 15.4905 15.4905 16.5 14.25 16.5Z"\r\n                            fill="#FFBD45" />\r\n                    </g>\r\n                    <defs>\r\n                        <clipPath id="clip0_725_185">\r\n                            <rect width="18" height="18" fill="white" />\r\n                        </clipPath>\r\n                    </defs>\r\n                </svg>\r\n                <span class="text-[18px]">\r\n                    7 Days\r\n                </span>\r\n            </div>\r\n            <div class="flex align-center gap-2">\r\n                <svg width="18" height="18" viewBox="0 0 18 18" fill="none" xmlns="http://www.w3.org/2000/svg">\r\n                    <g clip-path="url(#clip0_725_189)">\r\n                        <path\r\n                            d="M9 9C9.89002 9 10.76 8.73608 11.5001 8.24162C12.2401 7.74715 12.8169 7.04434 13.1575 6.22208C13.4981 5.39981 13.5872 4.49501 13.4135 3.6221C13.2399 2.74918 12.8113 1.94736 12.182 1.31802C11.5526 0.688685 10.7508 0.260102 9.87791 0.0864683C9.00499 -0.0871652 8.10019 0.00194979 7.27792 0.342544C6.45566 0.683138 5.75285 1.25991 5.25839 1.99994C4.76392 2.73996 4.5 3.60999 4.5 4.5C4.50119 5.69311 4.97568 6.83701 5.81934 7.68067C6.66299 8.52432 7.80689 8.99881 9 9ZM9 1.5C9.59334 1.5 10.1734 1.67595 10.6667 2.00559C11.1601 2.33524 11.5446 2.80377 11.7716 3.35195C11.9987 3.90013 12.0581 4.50333 11.9424 5.08527C11.8266 5.66722 11.5409 6.20177 11.1213 6.62132C10.7018 7.04088 10.1672 7.3266 9.58527 7.44236C9.00333 7.55811 8.40013 7.4987 7.85195 7.27164C7.30377 7.04458 6.83524 6.66006 6.50559 6.16671C6.17595 5.67337 6 5.09335 6 4.5C6 3.70435 6.31607 2.94129 6.87868 2.37868C7.44129 1.81607 8.20435 1.5 9 1.5Z"\r\n                            fill="#FFBD45" />\r\n                        <path\r\n                            d="M9 10.5C7.2104 10.502 5.49466 11.2138 4.22922 12.4792C2.96378 13.7447 2.25199 15.4604 2.25 17.25C2.25 17.4489 2.32902 17.6397 2.46967 17.7803C2.61032 17.921 2.80109 18 3 18C3.19891 18 3.38968 17.921 3.53033 17.7803C3.67098 17.6397 3.75 17.4489 3.75 17.25C3.75 15.8576 4.30312 14.5223 5.28769 13.5377C6.27226 12.5531 7.60761 12 9 12C10.3924 12 11.7277 12.5531 12.7123 13.5377C13.6969 14.5223 14.25 15.8576 14.25 17.25C14.25 17.4489 14.329 17.6397 14.4697 17.7803C14.6103 17.921 14.8011 18 15 18C15.1989 18 15.3897 17.921 15.5303 17.7803C15.671 17.6397 15.75 17.4489 15.75 17.25C15.748 15.4604 15.0362 13.7447 13.7708 12.4792C12.5053 11.2138 10.7896 10.502 9 10.5Z"\r\n                            fill="#FFBD45" />\r\n                    </g>\r\n                    <defs>\r\n                        <clipPath id="clip0_725_189">\r\n                            <rect width="18" height="18" fill="white" />\r\n                        </clipPath>\r\n                    </defs>\r\n                </svg>\r\n                <span class="text-[18px]">60</span>\r\n            </div>\r\n        </div>\r\n        <div class="stars">\r\n            <svg width="100" height="16" viewBox="0 0 100 16" fill="none" xmlns="http://www.w3.org/2000/svg">\r\n                <g clip-path="url(#clip0_725_193)">\r\n                    <path\r\n                        d="M0.884673 8.26647L3.25801 9.99981L2.35667 12.7911C2.21101 13.2241 2.20917 13.6925 2.35141 14.1265C2.49366 14.5606 2.77237 14.9371 3.14601 15.1998C3.51324 15.471 3.95827 15.6163 4.41478 15.614C4.87128 15.6117 5.31484 15.462 5.67934 15.1871L8.00001 13.4791L10.3213 15.1851C10.6879 15.4548 11.1305 15.6012 11.5856 15.6034C12.0406 15.6057 12.4847 15.4635 12.8539 15.1975C13.223 14.9314 13.4983 14.5552 13.6402 14.1228C13.7821 13.6904 13.7832 13.2242 13.6433 12.7911L12.742 9.99981L15.1153 8.26647C15.4814 7.99881 15.7536 7.62231 15.8929 7.19073C16.0322 6.75916 16.0316 6.2946 15.8911 5.8634C15.7506 5.4322 15.4775 5.05642 15.1107 4.78974C14.7439 4.52306 14.3022 4.37912 13.8487 4.37847H10.9333L10.0487 1.62114C9.90955 1.18711 9.63619 0.808483 9.26799 0.53985C8.89979 0.271218 8.45578 0.126465 8.00001 0.126465C7.54423 0.126465 7.10023 0.271218 6.73203 0.53985C6.36383 0.808483 6.09046 1.18711 5.95134 1.62114L5.06667 4.37847H2.15401C1.7005 4.37912 1.2588 4.52306 0.891993 4.78974C0.525185 5.05642 0.252034 5.4322 0.111554 5.8634C-0.0289254 6.2946 -0.0295472 6.75916 0.109778 7.19073C0.249102 7.62231 0.521247 7.99881 0.88734 8.26647H0.884673Z"\r\n                        fill="#FFBD45" />\r\n                </g>\r\n                <g clip-path="url(#clip1_725_193)">\r\n                    <path\r\n                        d="M21.8847 8.26647L24.258 9.99981L23.3567 12.7911C23.211 13.2241 23.2092 13.6925 23.3514 14.1265C23.4937 14.5606 23.7724 14.9371 24.146 15.1998C24.5132 15.471 24.9583 15.6163 25.4148 15.614C25.8713 15.6117 26.3148 15.462 26.6793 15.1871L29 13.4791L31.3213 15.1851C31.6879 15.4548 32.1305 15.6012 32.5856 15.6034C33.0406 15.6057 33.4847 15.4635 33.8539 15.1975C34.223 14.9314 34.4983 14.5552 34.6402 14.1228C34.7821 13.6904 34.7832 13.2242 34.6433 12.7911L33.742 9.99981L36.1153 8.26647C36.4814 7.99881 36.7536 7.62231 36.8929 7.19073C37.0322 6.75916 37.0316 6.2946 36.8911 5.8634C36.7506 5.4322 36.4775 5.05642 36.1107 4.78974C35.7439 4.52306 35.3022 4.37912 34.8487 4.37847H31.9333L31.0487 1.62114C30.9096 1.18711 30.6362 0.808483 30.268 0.53985C29.8998 0.271218 29.4558 0.126465 29 0.126465C28.5442 0.126465 28.1002 0.271218 27.732 0.53985C27.3638 0.808483 27.0905 1.18711 26.9513 1.62114L26.0667 4.37847H23.154C22.7005 4.37912 22.2588 4.52306 21.892 4.78974C21.5252 5.05642 21.252 5.4322 21.1116 5.8634C20.9711 6.2946 20.9705 6.75916 21.1098 7.19073C21.2491 7.62231 21.5212 7.99881 21.8873 8.26647H21.8847Z"\r\n                        fill="#FFBD45" />\r\n                </g>\r\n                <g clip-path="url(#clip2_725_193)">\r\n                    <path\r\n                        d="M42.8847 8.26647L45.258 9.99981L44.3567 12.7911C44.211 13.2241 44.2092 13.6925 44.3514 14.1265C44.4937 14.5606 44.7724 14.9371 45.146 15.1998C45.5132 15.471 45.9583 15.6163 46.4148 15.614C46.8713 15.6117 47.3148 15.462 47.6793 15.1871L50 13.4791L52.3213 15.1851C52.6879 15.4548 53.1305 15.6012 53.5856 15.6034C54.0406 15.6057 54.4847 15.4635 54.8539 15.1975C55.223 14.9314 55.4983 14.5552 55.6402 14.1228C55.7821 13.6904 55.7832 13.2242 55.6433 12.7911L54.742 9.99981L57.1153 8.26647C57.4814 7.99881 57.7536 7.62231 57.8929 7.19073C58.0322 6.75916 58.0316 6.2946 57.8911 5.8634C57.7506 5.4322 57.4775 5.05642 57.1107 4.78974C56.7439 4.52306 56.3022 4.37912 55.8487 4.37847H52.9333L52.0487 1.62114C51.9096 1.18711 51.6362 0.808483 51.268 0.53985C50.8998 0.271218 50.4558 0.126465 50 0.126465C49.5442 0.126465 49.1002 0.271218 48.732 0.53985C48.3638 0.808483 48.0905 1.18711 47.9513 1.62114L47.0667 4.37847H44.154C43.7005 4.37912 43.2588 4.52306 42.892 4.78974C42.5252 5.05642 42.252 5.4322 42.1116 5.8634C41.9711 6.2946 41.9705 6.75916 42.1098 7.19073C42.2491 7.62231 42.5212 7.99881 42.8873 8.26647H42.8847Z"\r\n                        fill="#FFBD45" />\r\n                </g>\r\n                <g clip-path="url(#clip3_725_193)">\r\n                    <path\r\n                        d="M63.8847 8.26647L66.258 9.99981L65.3567 12.7911C65.211 13.2241 65.2092 13.6925 65.3514 14.1265C65.4937 14.5606 65.7724 14.9371 66.146 15.1998C66.5132 15.471 66.9583 15.6163 67.4148 15.614C67.8713 15.6117 68.3148 15.462 68.6793 15.1871L71 13.4791L73.3213 15.1851C73.6879 15.4548 74.1305 15.6012 74.5856 15.6034C75.0406 15.6057 75.4847 15.4635 75.8539 15.1975C76.223 14.9314 76.4983 14.5552 76.6402 14.1228C76.7821 13.6904 76.7832 13.2242 76.6433 12.7911L75.742 9.99981L78.1153 8.26647C78.4814 7.99881 78.7536 7.62231 78.8929 7.19073C79.0322 6.75916 79.0316 6.2946 78.8911 5.8634C78.7506 5.4322 78.4775 5.05642 78.1107 4.78974C77.7439 4.52306 77.3022 4.37912 76.8487 4.37847H73.9333L73.0487 1.62114C72.9096 1.18711 72.6362 0.808483 72.268 0.53985C71.8998 0.271218 71.4558 0.126465 71 0.126465C70.5442 0.126465 70.1002 0.271218 69.732 0.53985C69.3638 0.808483 69.0905 1.18711 68.9513 1.62114L68.0667 4.37847H65.154C64.7005 4.37912 64.2588 4.52306 63.892 4.78974C63.5252 5.05642 63.252 5.4322 63.1116 5.8634C62.9711 6.2946 62.9705 6.75916 63.1098 7.19073C63.2491 7.62231 63.5212 7.99881 63.8873 8.26647H63.8847Z"\r\n                        fill="#FFBD45" />\r\n                </g>\r\n                <g clip-path="url(#clip4_725_193)">\r\n                    <path\r\n                        d="M84.8847 8.26647L87.258 9.99981L86.3567 12.7911C86.211 13.2241 86.2092 13.6925 86.3514 14.1265C86.4937 14.5606 86.7724 14.9371 87.146 15.1998C87.5132 15.471 87.9583 15.6163 88.4148 15.614C88.8713 15.6117 89.3148 15.462 89.6793 15.1871L92 13.4791L94.3213 15.1851C94.6879 15.4548 95.1305 15.6012 95.5856 15.6034C96.0406 15.6057 96.4847 15.4635 96.8539 15.1975C97.223 14.9314 97.4983 14.5552 97.6402 14.1228C97.7821 13.6904 97.7832 13.2242 97.6433 12.7911L96.742 9.99981L99.1153 8.26647C99.4814 7.99881 99.7536 7.62231 99.8929 7.19073C100.032 6.75916 100.032 6.2946 99.8911 5.8634C99.7506 5.4322 99.4775 5.05642 99.1107 4.78974C98.7439 4.52306 98.3022 4.37912 97.8487 4.37847H94.9333L94.0487 1.62114C93.9096 1.18711 93.6362 0.808483 93.268 0.53985C92.8998 0.271218 92.4558 0.126465 92 0.126465C91.5442 0.126465 91.1002 0.271218 90.732 0.53985C90.3638 0.808483 90.0905 1.18711 89.9513 1.62114L89.0667 4.37847H86.154C85.7005 4.37912 85.2588 4.52306 84.892 4.78974C84.5252 5.05642 84.252 5.4322 84.1116 5.8634C83.9711 6.2946 83.9705 6.75916 84.1098 7.19073C84.2491 7.62231 84.5212 7.99881 84.8873 8.26647H84.8847Z"\r\n                        fill="#C9C9C9" />\r\n                </g>\r\n                <defs>\r\n                    <clipPath id="clip0_725_193">\r\n                        <rect width="16" height="16" fill="white" />\r\n                    </clipPath>\r\n                    <clipPath id="clip1_725_193">\r\n                        <rect width="16" height="16" fill="white" transform="translate(21)" />\r\n                    </clipPath>\r\n                    <clipPath id="clip2_725_193">\r\n                        <rect width="16" height="16" fill="white" transform="translate(42)" />\r\n                    </clipPath>\r\n                    <clipPath id="clip3_725_193">\r\n                        <rect width="16" height="16" fill="white" transform="translate(63)" />\r\n                    </clipPath>\r\n                    <clipPath id="clip4_725_193">\r\n                        <rect width="16" height="16" fill="white" transform="translate(84)" />\r\n                    </clipPath>\r\n                </defs>\r\n            </svg>\r\n        </div>\r\n        <div class="when-cover-stars flex align-center gap-2">\r\n            <div class="text-[#68D968] flex items-center gap-2">\r\n                <svg width="16" height="16" viewBox="0 0 16 16" fill="none" xmlns="http://www.w3.org/2000/svg">\r\n                    <g clip-path="url(#clip0_88_3951)">\r\n                        <path\r\n                            d="M12.6667 0H3.33333C2.4496 0.00105857 1.60237 0.352588 0.97748 0.97748C0.352588 1.60237 0.00105857 2.4496 0 3.33333L0 12.6667C0.00105857 13.5504 0.352588 14.3976 0.97748 15.0225C1.60237 15.6474 2.4496 15.9989 3.33333 16H12.6667C13.5504 15.9989 14.3976 15.6474 15.0225 15.0225C15.6474 14.3976 15.9989 13.5504 16 12.6667V3.33333C15.9989 2.4496 15.6474 1.60237 15.0225 0.97748C14.3976 0.352588 13.5504 0.00105857 12.6667 0ZM3.33333 1.33333H12.6667C13.1971 1.33333 13.7058 1.54405 14.0809 1.91912C14.456 2.29419 14.6667 2.8029 14.6667 3.33333V12.6667C14.6655 12.9637 14.5971 13.2565 14.4667 13.5233L8.358 7.41467C8.04846 7.10504 7.68096 6.85944 7.27648 6.69186C6.87201 6.52429 6.43848 6.43805 6.00067 6.43805C5.56285 6.43805 5.12933 6.52429 4.72485 6.69186C4.32038 6.85944 3.95287 7.10504 3.64333 7.41467L1.33333 9.724V3.33333C1.33333 2.8029 1.54405 2.29419 1.91912 1.91912C2.29419 1.54405 2.8029 1.33333 3.33333 1.33333ZM3.33333 14.6667C2.8029 14.6667 2.29419 14.456 1.91912 14.0809C1.54405 13.7058 1.33333 13.1971 1.33333 12.6667V11.6093L4.58533 8.35733C4.77107 8.17148 4.9916 8.02405 5.23434 7.92346C5.47707 7.82287 5.73725 7.77109 6 7.77109C6.26275 7.77109 6.52293 7.82287 6.76566 7.92346C7.0084 8.02405 7.22893 8.17148 7.41467 8.35733L13.5233 14.4667C13.2565 14.5971 12.9637 14.6655 12.6667 14.6667H3.33333Z"\r\n                            fill="#68D968" />\r\n                        <path\r\n                            d="M10.6666 6.99992C11.1281 6.99992 11.5792 6.86307 11.9629 6.60668C12.3466 6.35029 12.6457 5.98588 12.8223 5.55951C12.9989 5.13315 13.0451 4.664 12.9551 4.21138C12.8651 3.75875 12.6428 3.34299 12.3165 3.01667C11.9902 2.69035 11.5744 2.46812 11.1218 2.37809C10.6692 2.28806 10.2 2.33426 9.77366 2.51087C9.3473 2.68747 8.98288 2.98654 8.72649 3.37026C8.4701 3.75397 8.33325 4.2051 8.33325 4.66659C8.33325 5.28542 8.57908 5.87892 9.01667 6.3165C9.45425 6.75409 10.0477 6.99992 10.6666 6.99992ZM10.6666 3.66659C10.8644 3.66659 11.0577 3.72524 11.2222 3.83512C11.3866 3.945 11.5148 4.10118 11.5905 4.2839C11.6662 4.46663 11.686 4.6677 11.6474 4.86168C11.6088 5.05566 11.5135 5.23384 11.3737 5.37369C11.2338 5.51355 11.0557 5.60879 10.8617 5.64737C10.6677 5.68596 10.4666 5.66615 10.2839 5.59047C10.1012 5.51478 9.945 5.38661 9.83512 5.22216C9.72523 5.05771 9.66659 4.86437 9.66659 4.66659C9.66659 4.40137 9.77194 4.14702 9.95948 3.95948C10.147 3.77194 10.4014 3.66659 10.6666 3.66659Z"\r\n                            fill="#68D968" />\r\n                    </g>\r\n                    <defs>\r\n                        <clipPath id="clip0_88_3951">\r\n                            <rect width="16" height="16" fill="white" />\r\n                        </clipPath>\r\n                    </defs>\r\n                </svg>\r\n                <span>4</span>\r\n            </div>\r\n            <div class="text-[#68D968] flex items-center gap-2">\r\n                <svg width="16" height="16" viewBox="0 0 16 16" fill="none" xmlns="http://www.w3.org/2000/svg">\r\n                    <path\r\n                        d="M15.2687 4.35857C14.818 4.13324 14.2867 4.18057 13.884 4.4839C13.858 4.50324 13.8333 4.52524 13.8107 4.5479L12.6393 5.7299C12.4987 4.0199 11.0787 2.66724 9.33333 2.66724H3.33333C1.49533 2.66657 0 4.1619 0 5.9999V9.9999C0 11.8379 1.49533 13.3332 3.33333 13.3332H9.33333C11.086 13.3332 12.512 11.9686 12.6413 10.2486L13.812 11.4179C13.8347 11.4399 13.858 11.4599 13.8833 11.4792C14.118 11.6552 14.3953 11.7446 14.6753 11.7446C14.8773 11.7446 15.0793 11.6986 15.2687 11.6039C15.72 11.3786 16 10.9246 16 10.4212V5.54257C16 5.0379 15.72 4.5839 15.2687 4.35857ZM9.33333 11.9999H3.33333C2.23067 11.9999 1.33333 11.1026 1.33333 9.9999V5.9999C1.33333 4.89724 2.23067 3.9999 3.33333 3.9999H9.33333C10.436 3.9999 11.3333 4.89724 11.3333 5.9999V9.9999C11.3333 11.1026 10.436 11.9999 9.33333 11.9999ZM12.6667 8.38857V7.5959L14.6667 5.57724L14.6833 10.4026L12.6667 8.3879V8.38857Z"\r\n                        fill="#68D968" />\r\n                </svg>\r\n                <span>4</span>\r\n            </div>\r\n        </div>\r\n    </div>\r\n    <div class=" card-content p-[20px] ">\r\n        <h3 class="text-[24px] font-bold mb-2 ">Pyramids</h3>\r\n        <p class="text-[18px] text-[#9A9A9A] flex items-center gap-2 mb-3">\r\n            <svg width="16" height="16" viewBox="0 0 16 16" fill="none" xmlns="http://www.w3.org/2000/svg">\r\n                <g clip-path="url(#clip0_725_208)">\r\n                    <path\r\n                        d="M7.99992 4C7.4725 4 6.95693 4.1564 6.5184 4.44941C6.07987 4.74243 5.73807 5.15891 5.53624 5.64618C5.33441 6.13345 5.2816 6.66962 5.38449 7.18691C5.48739 7.70419 5.74136 8.17935 6.1143 8.55229C6.48724 8.92523 6.9624 9.1792 7.47968 9.28209C7.99696 9.38499 8.53314 9.33218 9.02041 9.13035C9.50768 8.92851 9.92416 8.58672 10.2172 8.14819C10.5102 7.70966 10.6666 7.19408 10.6666 6.66667C10.6666 5.95942 10.3856 5.28115 9.88554 4.78105C9.38544 4.28095 8.70716 4 7.99992 4ZM7.99992 8C7.73621 8 7.47843 7.9218 7.25916 7.77529C7.03989 7.62878 6.869 7.42055 6.76808 7.17691C6.66716 6.93328 6.64076 6.66519 6.69221 6.40655C6.74365 6.14791 6.87064 5.91033 7.05711 5.72386C7.24358 5.53739 7.48116 5.4104 7.7398 5.35895C7.99844 5.30751 8.26653 5.33391 8.51016 5.43483C8.7538 5.53574 8.96204 5.70664 9.10855 5.92591C9.25505 6.14517 9.33325 6.40296 9.33325 6.66667C9.33325 7.02029 9.19278 7.35943 8.94273 7.60948C8.69268 7.85952 8.35354 8 7.99992 8Z"\r\n                        fill="#9A9A9A" />\r\n                    <path\r\n                        d="M7.99996 15.9999C7.43859 16.0027 6.8847 15.8711 6.38467 15.6159C5.88464 15.3607 5.45303 14.9895 5.12596 14.5332C2.5853 11.0285 1.29663 8.39387 1.29663 6.70187C1.29663 4.92403 2.00287 3.21902 3.25999 1.9619C4.51711 0.704777 6.22213 -0.00146484 7.99996 -0.00146484C9.7778 -0.00146484 11.4828 0.704777 12.7399 1.9619C13.9971 3.21902 14.7033 4.92403 14.7033 6.70187C14.7033 8.39387 13.4146 11.0285 10.874 14.5332C10.5469 14.9895 10.1153 15.3607 9.61525 15.6159C9.11522 15.8711 8.56134 16.0027 7.99996 15.9999ZM7.99996 1.45387C6.60824 1.45546 5.27398 2.00902 4.28988 2.99312C3.30578 3.97721 2.75222 5.31148 2.75063 6.7032C2.75063 8.0432 4.01263 10.5212 6.3033 13.6805C6.49776 13.9484 6.75288 14.1664 7.04777 14.3167C7.34267 14.467 7.66897 14.5454 7.99996 14.5454C8.33096 14.5454 8.65726 14.467 8.95216 14.3167C9.24705 14.1664 9.50217 13.9484 9.69663 13.6805C11.9873 10.5212 13.2493 8.0432 13.2493 6.7032C13.2477 5.31148 12.6941 3.97721 11.7101 2.99312C10.726 2.00902 9.39169 1.45546 7.99996 1.45387Z"\r\n                        fill="#9A9A9A" />\r\n                </g>\r\n                <defs>\r\n                    <clipPath id="clip0_725_208">\r\n                        <rect width="16" height="16" fill="white" />\r\n                    </clipPath>\r\n                </defs>\r\n            </svg>\r\n            Giza Pyramids.\r\n        </p>\r\n        <hr class="text-[#B6B6B6C7] mb-2">\r\n        <div class="flex justify-between align-center">\r\n            <div class="flex flex-col gap-2">\r\n                <span class="text-[#9A9A9A] text-[18px] ">From</span>\r\n                <span class="text-[#FFBD45] text-[18px] font-medium">$1.500</span>\r\n            </div>\r\n            <div class="flex items-center gap-4">\r\n                <span class="text-[18px]">Explore</span>\r\n                <svg width="27" height="27" viewBox="0 0 27 27" fill="none" xmlns="http://www.w3.org/2000/svg">\r\n                    <g clip-path="url(#clip0_725_220)">\r\n                        <path\r\n                            d="M26.01 15.851L21.6563 20.2498C21.5517 20.3552 21.4273 20.4389 21.2902 20.496C21.1531 20.5531 21.0061 20.5825 20.8575 20.5825C20.709 20.5825 20.562 20.5531 20.4249 20.496C20.2878 20.4389 20.1634 20.3552 20.0588 20.2498C19.9533 20.1452 19.8697 20.0208 19.8125 19.8837C19.7554 19.7466 19.726 19.5995 19.726 19.451C19.726 19.3025 19.7554 19.1555 19.8125 19.0184C19.8697 18.8813 19.9533 18.7568 20.0588 18.6523L24.0638 14.6248H1.12504C0.826668 14.6248 0.54052 14.5062 0.329542 14.2953C0.118563 14.0843 3.8147e-05 13.7981 3.8147e-05 13.4998C3.8147e-05 13.2014 0.118563 12.9152 0.329542 12.7043C0.54052 12.4933 0.826668 12.3748 1.12504 12.3748H24.1313L20.0588 8.30227C19.8593 8.09304 19.7481 7.81507 19.7481 7.52602C19.7481 7.23696 19.8593 6.95899 20.0588 6.74977C20.1634 6.64432 20.2878 6.56063 20.4249 6.50351C20.562 6.4464 20.709 6.41699 20.8575 6.41699C21.0061 6.41699 21.1531 6.4464 21.2902 6.50351C21.4273 6.56063 21.5517 6.64432 21.6563 6.74977L26.01 11.081C26.6421 11.7138 26.9971 12.5716 26.9971 13.466C26.9971 14.3604 26.6421 15.2182 26.01 15.851Z"\r\n                            fill="#FFBD45" />\r\n                    </g>\r\n                    <defs>\r\n                        <clipPath id="clip0_725_220">\r\n                            <rect width="27" height="27" fill="white" transform="matrix(-1 0 0 1 27 0)" />\r\n                        </clipPath>\r\n                    </defs>\r\n                </svg>\r\n\r\n            </div>\r\n        </div>\r\n    </div>\r\n    @if(isSale){\r\n    <div\r\n        class="card-sale bg-[#CB272A] text-white py-[14px] px-[40px] flex justify-center rounded-[8px] w-[120px] absolute top-[20px] left-[20px]">\r\n        <span class="font-semibold whitespace-nowrap">20% OFF</span>\r\n    </div>\r\n    }\r\n    @if(Adventure){\r\n    <div\r\n        class="card-sale bg-[#68D968] text-white py-[14px] px-[40px] flex justify-center rounded-[8px] w-[120px] absolute top-[20px] left-[20px]">\r\n        <span class="font-semibold whitespace-nowrap">Adventure</span>\r\n    </div>\r\n    }\r\n    @if(spot){\r\n    <div\r\n        class="card-sale bg-[#FFBD45] text-white py-[14px] px-[40px] flex justify-center rounded-[8px] w-[120px] absolute top-[20px] right-[20px]">\r\n        <span class="font-semibold whitespace-nowrap">6 spots left</span>\r\n    </div>\r\n    }\r\n</div>', styles: ["/* src/app/component/shared/card/card.component.scss */\n.main-shadow {\n  box-shadow: 0px 22px 38.7px -15px rgba(0, 0, 0, 0.1490196078);\n}\n.secound-shadow {\n  box-shadow: 0px 4px 4px 0px rgba(0, 0, 0, 0.2509803922);\n}\n.card-image img {\n  transition: transform 0.5s ease;\n}\n.main-card:hover .card-image img {\n  transform: scale(1.2);\n}\n.card-img-overlay {\n  display: none;\n  transition: display 0.5s ease;\n}\n.main-card:hover .card-img-overlay {\n  display: block;\n}\n.when-cover-stars {\n  display: none;\n}\n.main-card:hover .stars {\n  display: none;\n}\n.main-card:hover .when-cover-stars {\n  display: flex;\n}\n/*# sourceMappingURL=card.component.css.map */\n"] }]
  }], null, { isSale: [{
    type: Input
  }], Adventure: [{
    type: Input
  }], spot: [{
    type: Input
  }] });
})();
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && \u0275setClassDebugInfo(CardComponent, { className: "CardComponent", filePath: "component/shared/card/card.component.ts", lineNumber: 9 });
})();

// src/app/features/home/home.component.ts
var _c04 = () => [1, 2, 3, 4, 4];
function HomeComponent_For_15_ng_template_0_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275element(0, "app-card");
  }
}
function HomeComponent_For_15_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275template(0, HomeComponent_For_15_ng_template_0_Template, 1, 0, "ng-template", 8);
  }
  if (rf & 2) {
    const $index_r1 = ctx.$index;
    \u0275\u0275property("id", $index_r1.toString());
  }
}
var HomeComponent = class _HomeComponent {
  customOptions = {
    loop: true,
    mouseDrag: true,
    touchDrag: true,
    pullDrag: false,
    autoplay: true,
    autoplaySpeed: 3e3,
    autoplayHoverPause: true,
    margin: 30,
    dots: true,
    navSpeed: 700,
    responsive: {
      0: {
        items: 2
      },
      400: {
        items: 1
      },
      740: {
        items: 2
      },
      940: {
        items: 3.5,
        center: true
      }
    },
    nav: false
  };
  static \u0275fac = function HomeComponent_Factory(__ngFactoryType__) {
    return new (__ngFactoryType__ || _HomeComponent)();
  };
  static \u0275cmp = /* @__PURE__ */ \u0275\u0275defineComponent({ type: _HomeComponent, selectors: [["app-home"]], decls: 18, vars: 2, consts: [["title", ""], [1, "feature-trip", "pb-5"], [1, "max-w-[80%]", "mx-auto", "px-4", "mt-5"], [1, "text-center", "mb-3"], [1, "w-[150px]", "mx-auto", "h-[4px]", "bg-[#FFBD45]", "mb-3", "block"], [1, "text-3xl", "md:text-4xl", "lg:text-[50px]", "font-medium", "leading-tight", "mb-3"], [1, "text-[#FFBD45]"], [3, "options"], ["carouselSlide", "", 3, "id"]], template: function HomeComponent_Template(rf, ctx) {
    if (rf & 1) {
      \u0275\u0275element(0, "app-hero-section")(1, "app-discover")(2, "app-tourism")(3, "app-weather-section");
      \u0275\u0275elementStart(4, "div", 1)(5, "div", 2)(6, "div", 3, 0);
      \u0275\u0275element(8, "div", 4);
      \u0275\u0275elementStart(9, "h2", 5)(10, "span", 6);
      \u0275\u0275text(11, "Featured ");
      \u0275\u0275elementEnd();
      \u0275\u0275text(12, " Trips ");
      \u0275\u0275elementEnd()()();
      \u0275\u0275elementStart(13, "owl-carousel-o", 7);
      \u0275\u0275repeaterCreate(14, HomeComponent_For_15_Template, 1, 1, null, 8, \u0275\u0275repeaterTrackByIndex);
      \u0275\u0275elementEnd()();
      \u0275\u0275element(16, "app-travel-easy")(17, "app-safety-emrg");
    }
    if (rf & 2) {
      \u0275\u0275advance(13);
      \u0275\u0275property("options", ctx.customOptions);
      \u0275\u0275advance();
      \u0275\u0275repeater(\u0275\u0275pureFunction0(1, _c04));
    }
  }, dependencies: [HeroSectionComponent, DiscoverComponent, TourismComponent, WeatherSectionComponent, SafetyEmrgComponent, TravelEasyComponent, CardComponent, CarouselModule, CarouselComponent, CarouselSlideDirective], encapsulation: 2 });
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(HomeComponent, [{
    type: Component,
    args: [{ selector: "app-home", imports: [HeroSectionComponent, DiscoverComponent, TourismComponent, WeatherSectionComponent, SafetyEmrgComponent, TravelEasyComponent, CardComponent, CarouselModule], template: '<app-hero-section></app-hero-section>\r\n<app-discover></app-discover>\r\n<app-tourism></app-tourism>\r\n<app-weather-section></app-weather-section>\r\n<div class="feature-trip pb-5 ">\r\n    <div class="max-w-[80%] mx-auto px-4 mt-5">\r\n\r\n        <!-- Right Title -->\r\n        <div #title class="text-center mb-3">\r\n            <div class="w-[150px] mx-auto h-[4px] bg-[#FFBD45] mb-3 block"></div>\r\n\r\n            <h2 class="text-3xl md:text-4xl lg:text-[50px] font-medium leading-tight mb-3">\r\n                <span class="text-[#FFBD45]">Featured </span> Trips\r\n            </h2>\r\n\r\n\r\n        </div>\r\n\r\n    </div>\r\n    <owl-carousel-o [options]="customOptions">\r\n\r\n        @for (slide of [1,2,3,4,4]; track $index) {\r\n        <ng-template carouselSlide [id]="$index.toString()">\r\n            <app-card></app-card>\r\n        </ng-template>\r\n        }\r\n\r\n    </owl-carousel-o>\r\n</div>\r\n<app-travel-easy></app-travel-easy>\r\n<app-safety-emrg></app-safety-emrg>' }]
  }], null, null);
})();
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && \u0275setClassDebugInfo(HomeComponent, { className: "HomeComponent", filePath: "features/home/home.component.ts", lineNumber: 17 });
})();

// src/app/component/shared/main-title/main-title.component.ts
var MainTitleComponent = class _MainTitleComponent {
  isBlack = false;
  center = false;
  text = { firstText: "", span: "", secondText: "" };
  discription = "";
  static \u0275fac = function MainTitleComponent_Factory(__ngFactoryType__) {
    return new (__ngFactoryType__ || _MainTitleComponent)();
  };
  static \u0275cmp = /* @__PURE__ */ \u0275\u0275defineComponent({ type: _MainTitleComponent, selectors: [["app-main-title"]], inputs: { isBlack: "isBlack", center: "center", text: "text", discription: "discription" }, decls: 12, vars: 14, consts: [["title", ""], [1, "max-w-[620px]"], [1, "w-[100px]", "h-[4px]", "bg-[#FFBD45]", "mb-3"], [1, "text-3xl", "md:text-4xl", "lg:text-[50px]", "font-medium", "leading-tight", "mb-3"], [1, "text-[#FFBD45]"], [1, "text-base", "md:text-lg", "leading-relaxed", "mb-6"]], template: function MainTitleComponent_Template(rf, ctx) {
    if (rf & 1) {
      \u0275\u0275elementStart(0, "div", 1)(1, "div", null, 0);
      \u0275\u0275element(3, "div", 2);
      \u0275\u0275elementStart(4, "h2", 3);
      \u0275\u0275text(5);
      \u0275\u0275elementStart(6, "span", 4);
      \u0275\u0275text(7);
      \u0275\u0275elementEnd();
      \u0275\u0275element(8, "br");
      \u0275\u0275text(9);
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(10, "p", 5);
      \u0275\u0275text(11);
      \u0275\u0275elementEnd()()();
    }
    if (rf & 2) {
      \u0275\u0275classProp("text-center", ctx.center)("m-auto", ctx.center);
      \u0275\u0275advance(3);
      \u0275\u0275classProp("m-auto", ctx.center);
      \u0275\u0275advance();
      \u0275\u0275classProp("text-white", ctx.isBlack);
      \u0275\u0275advance();
      \u0275\u0275textInterpolate1(" ", ctx.text.firstText, " ");
      \u0275\u0275advance(2);
      \u0275\u0275textInterpolate(ctx.text.span);
      \u0275\u0275advance(2);
      \u0275\u0275textInterpolate1(" ", ctx.text.secondText, " ");
      \u0275\u0275advance();
      \u0275\u0275classProp("text-white", ctx.isBlack);
      \u0275\u0275advance();
      \u0275\u0275textInterpolate1(" ", ctx.discription, " ");
    }
  }, encapsulation: 2 });
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(MainTitleComponent, [{
    type: Component,
    args: [{ selector: "app-main-title", imports: [], template: '<div class="max-w-[620px] " [class.text-center]="center" [class.m-auto]="center">\r\n    <div #title>\r\n        <div class="w-[100px] h-[4px] bg-[#FFBD45] mb-3" [class.m-auto]="center"></div>\r\n\r\n        <h2 class="text-3xl md:text-4xl lg:text-[50px] font-medium leading-tight mb-3" [class.text-white]="isBlack">\r\n            {{ text.firstText }} <span class="text-[#FFBD45]">{{ text.span }}</span>\r\n            <br> {{ text.secondText }}\r\n        </h2>\r\n\r\n        <p class="text-base md:text-lg leading-relaxed mb-6" [class.text-white]="isBlack">\r\n            {{discription}} </p>\r\n    </div>\r\n</div>' }]
  }], null, { isBlack: [{
    type: Input
  }], center: [{
    type: Input
  }], text: [{
    type: Input
  }], discription: [{
    type: Input
  }] });
})();
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && \u0275setClassDebugInfo(MainTitleComponent, { className: "MainTitleComponent", filePath: "component/shared/main-title/main-title.component.ts", lineNumber: 9 });
})();

// src/app/features/media-galary/media-galary.component.ts
var _c05 = () => ({ firstText: "Discover ", span: "Egypt's", secondText: "treasures" });
function MediaGalaryComponent_For_7_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275element(0, "app-discover-card", 4);
  }
  if (rf & 2) {
    const Img_r1 = ctx.$implicit;
    \u0275\u0275property("Img", Img_r1);
  }
}
var MediaGalaryComponent = class _MediaGalaryComponent {
  someImg = [
    "./Image/discover/a621c761d098c6179a614b11d0796eb70b39de90.jpg",
    "./Image/discover/99e4bc8fae70f669d4d022f9c8487eee5068cf9f.jpg",
    "./Image/discover/8867ce6942bad855a1e5091bd8b78815e35c3fb0.jpg",
    "./Image/discover/c86c01fea9303701dae0282d5e04bd0fe77ce724.jpg",
    "./Image/discover/a621c761d098c6179a614b11d0796eb70b39de90.jpg",
    "./Image/discover/99e4bc8fae70f669d4d022f9c8487eee5068cf9f.jpg",
    "./Image/discover/8867ce6942bad855a1e5091bd8b78815e35c3fb0.jpg",
    "./Image/discover/c86c01fea9303701dae0282d5e04bd0fe77ce724.jpg",
    "./Image/discover/a621c761d098c6179a614b11d0796eb70b39de90.jpg",
    "./Image/discover/99e4bc8fae70f669d4d022f9c8487eee5068cf9f.jpg"
  ];
  static \u0275fac = function MediaGalaryComponent_Factory(__ngFactoryType__) {
    return new (__ngFactoryType__ || _MediaGalaryComponent)();
  };
  static \u0275cmp = /* @__PURE__ */ \u0275\u0275defineComponent({ type: _MediaGalaryComponent, selectors: [["app-media-galary"]], decls: 9, vars: 2, consts: [[1, "my-10", "w-[80%]", "mx-auto"], [1, "main-title", "my-10", "relative"], ["discription", "Explore stunning visuals of Egypt's most captivating destinations", 3, "text"], [1, "cards", "grid", "grid-cols-1", "gap-5", "md:grid-cols-5", "lg:grid-cols-5", "my-5"], [3, "Img"]], template: function MediaGalaryComponent_Template(rf, ctx) {
    if (rf & 1) {
      \u0275\u0275elementStart(0, "div", 0)(1, "div", 1)(2, "div");
      \u0275\u0275element(3, "app-main-title", 2)(4, "app-filter");
      \u0275\u0275elementEnd()();
      \u0275\u0275elementStart(5, "div", 3);
      \u0275\u0275repeaterCreate(6, MediaGalaryComponent_For_7_Template, 1, 1, "app-discover-card", 4, \u0275\u0275repeaterTrackByIndex);
      \u0275\u0275elementEnd()();
      \u0275\u0275element(8, "app-safety-emrg");
    }
    if (rf & 2) {
      \u0275\u0275advance(3);
      \u0275\u0275property("text", \u0275\u0275pureFunction0(1, _c05));
      \u0275\u0275advance(3);
      \u0275\u0275repeater(ctx.someImg);
    }
  }, dependencies: [SafetyEmrgComponent, DiscoverCardComponent, MainTitleComponent, FilterComponent], styles: ["\n\n.img-fly[_ngcontent-%COMP%]   img[_ngcontent-%COMP%] {\n  transform: rotate(-90deg);\n}\n.img-fly[_ngcontent-%COMP%]   svg[_ngcontent-%COMP%] {\n  fill: black;\n}\n/*# sourceMappingURL=media-galary.component.css.map */"] });
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(MediaGalaryComponent, [{
    type: Component,
    args: [{ selector: "app-media-galary", imports: [SafetyEmrgComponent, DiscoverCardComponent, MainTitleComponent, FilterComponent], template: `<!-- Card -->\r
<!-- \u0643\u0631\u0631 \u0627\u0644\u0643\u0627\u0631\u062F \u0647\u0646\u0627 -->\r
\r
<div class=" my-10 w-[80%] mx-auto">\r
    <div class="main-title my-10 relative ">\r
        <div>\r
            <app-main-title discription="Explore stunning visuals of Egypt's most captivating destinations"\r
                [text]="{ firstText: 'Discover ', span: 'Egypt\\'s', secondText: 'treasures' }"></app-main-title>\r
\r
            <!-- Filters -->\r
            <app-filter></app-filter>\r
        </div>\r
\r
        <!-- <div class="absolute top-0 right-[-20px] w-[20%]  img-fly">\r
            <img src="./Image/3769c978906284104e49b4d3f8f1a0024d7e7768-removebg-preview.png" alt="tot" class="w-full">\r
        </div> -->\r
    </div>\r
\r
    <div class="cards grid grid-cols-1 gap-5 md:grid-cols-5 lg:grid-cols-5 my-5">\r
        @for(Img of someImg; track $index){\r
        <app-discover-card [Img]="Img"></app-discover-card>\r
        }\r
    </div>\r
</div>\r
<app-safety-emrg></app-safety-emrg>`, styles: ["/* src/app/features/media-galary/media-galary.component.scss */\n.img-fly img {\n  transform: rotate(-90deg);\n}\n.img-fly svg {\n  fill: black;\n}\n/*# sourceMappingURL=media-galary.component.css.map */\n"] }]
  }], null, null);
})();
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && \u0275setClassDebugInfo(MediaGalaryComponent, { className: "MediaGalaryComponent", filePath: "features/media-galary/media-galary.component.ts", lineNumber: 14 });
})();

// src/app/component/shared/third-card/third-card.component.ts
var ThirdCardComponent = class _ThirdCardComponent {
  img;
  static \u0275fac = function ThirdCardComponent_Factory(__ngFactoryType__) {
    return new (__ngFactoryType__ || _ThirdCardComponent)();
  };
  static \u0275cmp = /* @__PURE__ */ \u0275\u0275defineComponent({ type: _ThirdCardComponent, selectors: [["app-third-card"]], inputs: { img: "img" }, decls: 11, vars: 1, consts: [[1, "relative", "flex", "flex-col", "items-center", "min-w-[281px]"], [1, "w-full", "h-[376px]", "rounded-[24px]", "gap-10", "overflow-hidden"], ["alt", "", 1, "w-full", "h-full", "object-cover", 3, "src"], [1, "absolute", "top-[0px]", "bottom-0", "p-[20px]", "left-0", "right-0"], ["width", "76", "height", "76", "viewBox", "0 0 76 76", "fill", "none", "xmlns", "http://www.w3.org/2000/svg", 1, "mb-[100px]"], ["d", "M56.3413 22.8381C54.9341 16.7875 51.3528 11.4648 46.2781 7.88187C41.2034 4.29891 34.9891 2.70542 28.8165 3.4043C22.6438 4.10318 16.9431 7.0457 12.7979 11.6726C8.65276 16.2994 6.35212 22.288 6.33331 28.5001C6.33058 32.5483 7.30846 36.537 9.18331 40.1249C5.76688 41.9557 3.06024 44.8757 1.49344 48.4209C-0.0733674 51.9662 -0.410471 55.9334 0.535688 59.6922C1.48185 63.451 3.65699 66.7858 6.71554 69.1667C9.77409 71.5477 13.5406 72.8383 17.4166 72.8334H50.6666C56.8704 72.8046 62.848 70.5004 67.4659 66.3577C72.0838 62.2149 75.0211 56.5217 75.7208 50.3574C76.4204 44.1932 74.8339 37.9865 71.2619 32.9142C67.6899 27.8418 62.3808 24.2565 56.3413 22.8381Z", "fill", "white"], [1, "font-bold", "fs-[18px]", "leading-[28px]", "text-[#fff]"], [1, "text-[90px]", "leading-[98px]", "text-white"]], template: function ThirdCardComponent_Template(rf, ctx) {
    if (rf & 1) {
      \u0275\u0275elementStart(0, "div", 0)(1, "div", 1);
      \u0275\u0275element(2, "img", 2);
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(3, "div", 3);
      \u0275\u0275namespaceSVG();
      \u0275\u0275elementStart(4, "svg", 4);
      \u0275\u0275element(5, "path", 5);
      \u0275\u0275elementEnd();
      \u0275\u0275namespaceHTML();
      \u0275\u0275elementStart(6, "div")(7, "p", 6);
      \u0275\u0275text(8, "Giza Pyramids");
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(9, "span", 7);
      \u0275\u0275text(10, "18\xB0C");
      \u0275\u0275elementEnd()()()();
    }
    if (rf & 2) {
      \u0275\u0275advance(2);
      \u0275\u0275property("src", ctx.img, \u0275\u0275sanitizeUrl);
    }
  }, encapsulation: 2 });
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(ThirdCardComponent, [{
    type: Component,
    args: [{ selector: "app-third-card", imports: [], template: '<div class="relative flex flex-col items-center min-w-[281px]">\r\n\r\n    <!-- Image -->\r\n    <div class="w-full h-[376px] rounded-[24px] gap-10 overflow-hidden">\r\n        <img [src]="img" class="w-full h-full object-cover" alt="" />\r\n    </div>\r\n\r\n    <!-- Icon -->\r\n    <div class="absolute top-[0px] bottom-0   p-[20px] left-0 right-0 ">\r\n        <svg class="mb-[100px]" width="76" height="76" viewBox="0 0 76 76" fill="none"\r\n            xmlns="http://www.w3.org/2000/svg">\r\n            <path\r\n                d="M56.3413 22.8381C54.9341 16.7875 51.3528 11.4648 46.2781 7.88187C41.2034 4.29891 34.9891 2.70542 28.8165 3.4043C22.6438 4.10318 16.9431 7.0457 12.7979 11.6726C8.65276 16.2994 6.35212 22.288 6.33331 28.5001C6.33058 32.5483 7.30846 36.537 9.18331 40.1249C5.76688 41.9557 3.06024 44.8757 1.49344 48.4209C-0.0733674 51.9662 -0.410471 55.9334 0.535688 59.6922C1.48185 63.451 3.65699 66.7858 6.71554 69.1667C9.77409 71.5477 13.5406 72.8383 17.4166 72.8334H50.6666C56.8704 72.8046 62.848 70.5004 67.4659 66.3577C72.0838 62.2149 75.0211 56.5217 75.7208 50.3574C76.4204 44.1932 74.8339 37.9865 71.2619 32.9142C67.6899 27.8418 62.3808 24.2565 56.3413 22.8381Z"\r\n                fill="white" />\r\n        </svg>\r\n        <div>\r\n            <p class="font-bold fs-[18px] leading-[28px] text-[#fff]">Giza Pyramids</p>\r\n            <span class="text-[90px] leading-[98px] text-white">18\xB0C</span>\r\n        </div>\r\n    </div>\r\n\r\n</div>' }]
  }], null, { img: [{
    type: Input
  }] });
})();
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && \u0275setClassDebugInfo(ThirdCardComponent, { className: "ThirdCardComponent", filePath: "component/shared/third-card/third-card.component.ts", lineNumber: 9 });
})();

// src/app/features/weather/weather.component.ts
function WeatherComponent_For_6_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275element(0, "app-third-card", 4);
  }
  if (rf & 2) {
    const img_r1 = ctx.$implicit;
    \u0275\u0275property("img", img_r1);
  }
}
var WeatherComponent = class _WeatherComponent {
  text = { firstText: "Crowd &", span: "Weather", secondText: "Updates" };
  someImg = [
    "./Image/21d6e0df7e023704f2fd9a4eff2fe383e0db2fb5.jpg",
    "./Image/21d6e0df7e023704f2fd9a4eff2fe383e0db2fb5.jpg",
    "./Image/21d6e0df7e023704f2fd9a4eff2fe383e0db2fb5.jpg",
    "./Image/21d6e0df7e023704f2fd9a4eff2fe383e0db2fb5.jpg",
    "./Image/21d6e0df7e023704f2fd9a4eff2fe383e0db2fb5.jpg",
    "./Image/21d6e0df7e023704f2fd9a4eff2fe383e0db2fb5.jpg",
    "./Image/21d6e0df7e023704f2fd9a4eff2fe383e0db2fb5.jpg",
    "./Image/21d6e0df7e023704f2fd9a4eff2fe383e0db2fb5.jpg",
    "./Image/21d6e0df7e023704f2fd9a4eff2fe383e0db2fb5.jpg"
  ];
  static \u0275fac = function WeatherComponent_Factory(__ngFactoryType__) {
    return new (__ngFactoryType__ || _WeatherComponent)();
  };
  static \u0275cmp = /* @__PURE__ */ \u0275\u0275defineComponent({ type: _WeatherComponent, selectors: [["app-weather"]], decls: 10, vars: 2, consts: [[1, "weather", "bg-black", "py-10", "relative", "overflow-hidden"], [1, "w-[80%]", "mx-auto", "my-10"], ["discription", "Plan smarter with real-time crowd levels and weather forecasts", 3, "text", "isBlack"], [1, "grid", "grid-cols-5", "gap-10", "my-20"], [3, "img"], [1, "absolute", "top-[-10%]", "right-[-10%]"], ["src", "./Image/e82e68a0e5cc91b5fccf52daf8ee4bc5787cf62b.png", "alt", "moon"]], template: function WeatherComponent_Template(rf, ctx) {
    if (rf & 1) {
      \u0275\u0275elementStart(0, "section", 0)(1, "div", 1)(2, "div");
      \u0275\u0275element(3, "app-main-title", 2);
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(4, "div", 3);
      \u0275\u0275repeaterCreate(5, WeatherComponent_For_6_Template, 1, 1, "app-third-card", 4, \u0275\u0275repeaterTrackByIndex);
      \u0275\u0275elementEnd()();
      \u0275\u0275elementStart(7, "div", 5);
      \u0275\u0275element(8, "img", 6);
      \u0275\u0275elementEnd()();
      \u0275\u0275element(9, "app-safety-emrg");
    }
    if (rf & 2) {
      \u0275\u0275advance(3);
      \u0275\u0275property("text", ctx.text)("isBlack", true);
      \u0275\u0275advance(2);
      \u0275\u0275repeater(ctx.someImg);
    }
  }, dependencies: [MainTitleComponent, ThirdCardComponent, SafetyEmrgComponent], encapsulation: 2 });
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(WeatherComponent, [{
    type: Component,
    args: [{ selector: "app-weather", imports: [MainTitleComponent, ThirdCardComponent, SafetyEmrgComponent], template: '<section class="weather bg-black py-10 relative overflow-hidden">\r\n    <div class="w-[80%] mx-auto my-10">\r\n        <div>\r\n            <app-main-title [text]="text" [isBlack]="true"\r\n                discription="Plan smarter with real-time crowd levels and weather forecasts"></app-main-title>\r\n        </div>\r\n\r\n        <div class="grid grid-cols-5 gap-10 my-20">\r\n            @for(img of someImg ; track $index){\r\n            <app-third-card [img]="img"></app-third-card>\r\n            }\r\n        </div>\r\n    </div>\r\n    <!-- \r\n    <div class="absolute top-0 ">\r\n        <img src="./Image/3d52f09a845c4681c5a4a5e7937ab30e675dcc58 (1).gif" alt="rain">\r\n    </div> -->\r\n    <div class="absolute top-[-10%] right-[-10%]">\r\n        <img src="./Image/e82e68a0e5cc91b5fccf52daf8ee4bc5787cf62b.png" alt="moon">\r\n    </div>\r\n</section>\r\n\r\n<app-safety-emrg></app-safety-emrg>' }]
  }], null, null);
})();
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && \u0275setClassDebugInfo(WeatherComponent, { className: "WeatherComponent", filePath: "features/weather/weather.component.ts", lineNumber: 12 });
})();

// src/app/features/ourtrip/ourtrip.component.ts
var _c06 = () => [1, 1, 1, 1, 1];
function OurtripComponent_For_66_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275element(0, "app-card", 18);
  }
  if (rf & 2) {
    \u0275\u0275property("isSale", true);
  }
}
var OurtripComponent = class _OurtripComponent {
  static \u0275fac = function OurtripComponent_Factory(__ngFactoryType__) {
    return new (__ngFactoryType__ || _OurtripComponent)();
  };
  static \u0275cmp = /* @__PURE__ */ \u0275\u0275defineComponent({ type: _OurtripComponent, selectors: [["app-ourtrip"]], decls: 68, vars: 1, consts: [[1, "my-10", "w-full", "h-[400px]"], ["src", "./Image/cda6279fc058472f3997d1d0a20170597314b07b.jpg", "alt", "pyramdis", 1, "w-full", "max-h-full", "object-cover", "flex", "items-center", "justify-center"], [1, "filter-fly", "w-[80%]", "mx-auto", "shadow-[0px_22px_38.7px_-15px_rgba(0,0,0,0.15)]"], [1, "rounded-[18px]", "bg-white", "flex", "overflow-hidden"], [1, "flex", "items-center", "gap-6", "p-3", "w-[20%]"], ["viewBox", "0 0 36 36", "fill", "none", 1, "w-[30px]", "h-[30px]"], ["clip-path", "url(#clip0_110_4734)"], ["d", "M18 9C16.8133 9 15.6533 9.35189 14.6666 10.0112C13.6799 10.6705 12.9109 11.6075 12.4567 12.7039C12.0026 13.8003 11.8838 15.0067 12.1153 16.1705C12.3468 17.3344 12.9182 18.4035 13.7574 19.2426C14.5965 20.0818 15.6656 20.6532 16.8295 20.8847C17.9933 21.1162 19.1997 20.9974 20.2961 20.5433C21.3925 20.0892 22.3295 19.3201 22.9888 18.3334C23.6481 17.3467 24 16.1867 24 15C24 13.4087 23.3679 11.8826 22.2426 10.7574C21.1174 9.63214 19.5913 9 18 9ZM18 18C17.4067 18 16.8266 17.8241 16.3333 17.4944C15.8399 17.1648 15.4554 16.6962 15.2284 16.148C15.0013 15.5999 14.9419 14.9967 15.0576 14.4147C15.1734 13.8328 15.4591 13.2982 15.8787 12.8787C16.2982 12.4591 16.8328 12.1734 17.4147 12.0576C17.9967 11.9419 18.5999 12.0013 19.1481 12.2284C19.6962 12.4554 20.1648 12.8399 20.4944 13.3333C20.8241 13.8266 21 14.4067 21 15C21 15.7956 20.6839 16.5587 20.1213 17.1213C19.5587 17.6839 18.7957 18 18 18Z", "fill", "#FFBD45"], ["d", "M18 36C16.7369 36.0065 15.4907 35.7102 14.3656 35.1361C13.2405 34.5619 12.2694 33.7266 11.5335 32.7C5.817 24.8145 2.9175 18.8865 2.9175 15.0795C2.9175 11.0794 4.50654 7.24309 7.33506 4.41457C10.1636 1.58605 13.9999 -0.00299072 18 -0.00299072C22.0001 -0.00299072 25.8364 1.58605 28.6649 4.41457C31.4935 7.24309 33.0825 11.0794 33.0825 15.0795C33.0825 18.8865 30.183 24.8145 24.4665 32.7C23.7306 33.7266 22.7595 34.5619 21.6344 35.1361C20.5093 35.7102 19.2631 36.0065 18 36ZM18 3.27151C14.8686 3.27508 11.8665 4.5206 9.6523 6.73482C7.43809 8.94903 6.19257 11.9511 6.189 15.0825C6.189 18.0975 9.0285 23.673 14.1825 30.7815C14.62 31.3842 15.1941 31.8747 15.8576 32.2129C16.5211 32.5511 17.2552 32.7275 18 32.7275C18.7447 32.7275 19.4789 32.5511 20.1424 32.2129C20.8059 31.8747 21.38 31.3842 21.8175 30.7815C26.9715 23.673 29.811 18.0975 29.811 15.0825C29.8074 11.9511 28.5619 8.94903 26.3477 6.73482C24.1335 4.5206 21.1314 3.27508 18 3.27151Z", "fill", "#FFBD45"], ["id", "clip0_110_4734"], ["width", "36", "height", "36", "fill", "white"], [1, "flex", "flex-col", "gap-2"], [1, "text-[20px]", "font-bold"], [1, "text-[16px]", "font-medium", "text-[#9A9A9A]"], [1, "border-e", "border-[#9A9A9A]", "my-3"], [1, "flex-1", "flex", "items-center", "justify-center", "bg-[#27AFCB]", "text-white", "font-semibold", "cursor-pointer"], [1, "w-[80%]", "mx-auto"], [1, "grid", "grid-cols-1", "md:grid-cols-3", "gap-10"], [3, "isSale"]], template: function OurtripComponent_Template(rf, ctx) {
    if (rf & 1) {
      \u0275\u0275elementStart(0, "div", 0);
      \u0275\u0275element(1, "img", 1);
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(2, "div", 2)(3, "div", 3)(4, "div", 4);
      \u0275\u0275namespaceSVG();
      \u0275\u0275elementStart(5, "svg", 5)(6, "g", 6);
      \u0275\u0275element(7, "path", 7)(8, "path", 8);
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(9, "defs")(10, "clipPath", 9);
      \u0275\u0275element(11, "rect", 10);
      \u0275\u0275elementEnd()()();
      \u0275\u0275namespaceHTML();
      \u0275\u0275elementStart(12, "div", 11)(13, "h2", 12);
      \u0275\u0275text(14, "Destinations");
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(15, "p", 13);
      \u0275\u0275text(16, " Where are you going? ");
      \u0275\u0275elementEnd()()();
      \u0275\u0275element(17, "div", 14);
      \u0275\u0275elementStart(18, "div", 4);
      \u0275\u0275namespaceSVG();
      \u0275\u0275elementStart(19, "svg", 5)(20, "g", 6);
      \u0275\u0275element(21, "path", 7)(22, "path", 8);
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(23, "defs")(24, "clipPath", 9);
      \u0275\u0275element(25, "rect", 10);
      \u0275\u0275elementEnd()()();
      \u0275\u0275namespaceHTML();
      \u0275\u0275elementStart(26, "div", 11)(27, "h2", 12);
      \u0275\u0275text(28, "Destinations");
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(29, "p", 13);
      \u0275\u0275text(30, " Where are you going? ");
      \u0275\u0275elementEnd()()();
      \u0275\u0275element(31, "div", 14);
      \u0275\u0275elementStart(32, "div", 4);
      \u0275\u0275namespaceSVG();
      \u0275\u0275elementStart(33, "svg", 5)(34, "g", 6);
      \u0275\u0275element(35, "path", 7)(36, "path", 8);
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(37, "defs")(38, "clipPath", 9);
      \u0275\u0275element(39, "rect", 10);
      \u0275\u0275elementEnd()()();
      \u0275\u0275namespaceHTML();
      \u0275\u0275elementStart(40, "div", 11)(41, "h2", 12);
      \u0275\u0275text(42, "Destinations");
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(43, "p", 13);
      \u0275\u0275text(44, " Where are you going? ");
      \u0275\u0275elementEnd()()();
      \u0275\u0275element(45, "div", 14);
      \u0275\u0275elementStart(46, "div", 4);
      \u0275\u0275namespaceSVG();
      \u0275\u0275elementStart(47, "svg", 5)(48, "g", 6);
      \u0275\u0275element(49, "path", 7)(50, "path", 8);
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(51, "defs")(52, "clipPath", 9);
      \u0275\u0275element(53, "rect", 10);
      \u0275\u0275elementEnd()()();
      \u0275\u0275namespaceHTML();
      \u0275\u0275elementStart(54, "div", 11)(55, "h2", 12);
      \u0275\u0275text(56, "Destinations");
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(57, "p", 13);
      \u0275\u0275text(58, " Where are you going? ");
      \u0275\u0275elementEnd()()();
      \u0275\u0275elementStart(59, "div", 15);
      \u0275\u0275text(60, " Search ");
      \u0275\u0275elementEnd()()();
      \u0275\u0275elementStart(61, "section", 16)(62, "div");
      \u0275\u0275element(63, "app-filter");
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(64, "div", 17);
      \u0275\u0275repeaterCreate(65, OurtripComponent_For_66_Template, 1, 1, "app-card", 18, \u0275\u0275repeaterTrackByIndex);
      \u0275\u0275elementEnd()();
      \u0275\u0275element(67, "app-safety-emrg");
    }
    if (rf & 2) {
      \u0275\u0275advance(65);
      \u0275\u0275repeater(\u0275\u0275pureFunction0(0, _c06));
    }
  }, dependencies: [FilterComponent, CardComponent, SafetyEmrgComponent], styles: ["\n\n.filter-fly[_ngcontent-%COMP%] {\n  transform: translateY(-100%);\n}\n/*# sourceMappingURL=ourtrip.component.css.map */"] });
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(OurtripComponent, [{
    type: Component,
    args: [{ selector: "app-ourtrip", imports: [FilterComponent, CardComponent, SafetyEmrgComponent], template: '<div class="my-10 w-full h-[400px] ">\r\n    <img src="./Image/cda6279fc058472f3997d1d0a20170597314b07b.jpg" alt="pyramdis"\r\n        class="w-full max-h-full object-cover flex items-center justify-center ">\r\n</div>\r\n\r\n<div class="filter-fly w-[80%] mx-auto shadow-[0px_22px_38.7px_-15px_rgba(0,0,0,0.15)]  ">\r\n    <div class="rounded-[18px] bg-white flex overflow-hidden">\r\n\r\n        <!-- Item -->\r\n        <div class="flex items-center gap-6 p-3 w-[20%]">\r\n            <!-- icon -->\r\n            <svg class="w-[30px] h-[30px]" viewBox="0 0 36 36" fill="none">\r\n                <g clip-path="url(#clip0_110_4734)">\r\n                    <path\r\n                        d="M18 9C16.8133 9 15.6533 9.35189 14.6666 10.0112C13.6799 10.6705 12.9109 11.6075 12.4567 12.7039C12.0026 13.8003 11.8838 15.0067 12.1153 16.1705C12.3468 17.3344 12.9182 18.4035 13.7574 19.2426C14.5965 20.0818 15.6656 20.6532 16.8295 20.8847C17.9933 21.1162 19.1997 20.9974 20.2961 20.5433C21.3925 20.0892 22.3295 19.3201 22.9888 18.3334C23.6481 17.3467 24 16.1867 24 15C24 13.4087 23.3679 11.8826 22.2426 10.7574C21.1174 9.63214 19.5913 9 18 9ZM18 18C17.4067 18 16.8266 17.8241 16.3333 17.4944C15.8399 17.1648 15.4554 16.6962 15.2284 16.148C15.0013 15.5999 14.9419 14.9967 15.0576 14.4147C15.1734 13.8328 15.4591 13.2982 15.8787 12.8787C16.2982 12.4591 16.8328 12.1734 17.4147 12.0576C17.9967 11.9419 18.5999 12.0013 19.1481 12.2284C19.6962 12.4554 20.1648 12.8399 20.4944 13.3333C20.8241 13.8266 21 14.4067 21 15C21 15.7956 20.6839 16.5587 20.1213 17.1213C19.5587 17.6839 18.7957 18 18 18Z"\r\n                        fill="#FFBD45" />\r\n                    <path\r\n                        d="M18 36C16.7369 36.0065 15.4907 35.7102 14.3656 35.1361C13.2405 34.5619 12.2694 33.7266 11.5335 32.7C5.817 24.8145 2.9175 18.8865 2.9175 15.0795C2.9175 11.0794 4.50654 7.24309 7.33506 4.41457C10.1636 1.58605 13.9999 -0.00299072 18 -0.00299072C22.0001 -0.00299072 25.8364 1.58605 28.6649 4.41457C31.4935 7.24309 33.0825 11.0794 33.0825 15.0795C33.0825 18.8865 30.183 24.8145 24.4665 32.7C23.7306 33.7266 22.7595 34.5619 21.6344 35.1361C20.5093 35.7102 19.2631 36.0065 18 36ZM18 3.27151C14.8686 3.27508 11.8665 4.5206 9.6523 6.73482C7.43809 8.94903 6.19257 11.9511 6.189 15.0825C6.189 18.0975 9.0285 23.673 14.1825 30.7815C14.62 31.3842 15.1941 31.8747 15.8576 32.2129C16.5211 32.5511 17.2552 32.7275 18 32.7275C18.7447 32.7275 19.4789 32.5511 20.1424 32.2129C20.8059 31.8747 21.38 31.3842 21.8175 30.7815C26.9715 23.673 29.811 18.0975 29.811 15.0825C29.8074 11.9511 28.5619 8.94903 26.3477 6.73482C24.1335 4.5206 21.1314 3.27508 18 3.27151Z"\r\n                        fill="#FFBD45" />\r\n                </g>\r\n                <defs>\r\n                    <clipPath id="clip0_110_4734">\r\n                        <rect width="36" height="36" fill="white" />\r\n                    </clipPath>\r\n                </defs>\r\n            </svg>\r\n\r\n            <!-- text -->\r\n            <div class="flex flex-col gap-2">\r\n                <h2 class="text-[20px] font-bold">Destinations</h2>\r\n                <p class="text-[16px] font-medium text-[#9A9A9A]">\r\n                    Where are you going?\r\n                </p>\r\n            </div>\r\n        </div>\r\n\r\n        <!-- Divider -->\r\n        <div class="border-e border-[#9A9A9A] my-3"></div>\r\n        <!-- Item -->\r\n        <div class="flex items-center gap-6 p-3 w-[20%]">\r\n            <!-- icon -->\r\n            <svg class="w-[30px] h-[30px]" viewBox="0 0 36 36" fill="none">\r\n                <g clip-path="url(#clip0_110_4734)">\r\n                    <path\r\n                        d="M18 9C16.8133 9 15.6533 9.35189 14.6666 10.0112C13.6799 10.6705 12.9109 11.6075 12.4567 12.7039C12.0026 13.8003 11.8838 15.0067 12.1153 16.1705C12.3468 17.3344 12.9182 18.4035 13.7574 19.2426C14.5965 20.0818 15.6656 20.6532 16.8295 20.8847C17.9933 21.1162 19.1997 20.9974 20.2961 20.5433C21.3925 20.0892 22.3295 19.3201 22.9888 18.3334C23.6481 17.3467 24 16.1867 24 15C24 13.4087 23.3679 11.8826 22.2426 10.7574C21.1174 9.63214 19.5913 9 18 9ZM18 18C17.4067 18 16.8266 17.8241 16.3333 17.4944C15.8399 17.1648 15.4554 16.6962 15.2284 16.148C15.0013 15.5999 14.9419 14.9967 15.0576 14.4147C15.1734 13.8328 15.4591 13.2982 15.8787 12.8787C16.2982 12.4591 16.8328 12.1734 17.4147 12.0576C17.9967 11.9419 18.5999 12.0013 19.1481 12.2284C19.6962 12.4554 20.1648 12.8399 20.4944 13.3333C20.8241 13.8266 21 14.4067 21 15C21 15.7956 20.6839 16.5587 20.1213 17.1213C19.5587 17.6839 18.7957 18 18 18Z"\r\n                        fill="#FFBD45" />\r\n                    <path\r\n                        d="M18 36C16.7369 36.0065 15.4907 35.7102 14.3656 35.1361C13.2405 34.5619 12.2694 33.7266 11.5335 32.7C5.817 24.8145 2.9175 18.8865 2.9175 15.0795C2.9175 11.0794 4.50654 7.24309 7.33506 4.41457C10.1636 1.58605 13.9999 -0.00299072 18 -0.00299072C22.0001 -0.00299072 25.8364 1.58605 28.6649 4.41457C31.4935 7.24309 33.0825 11.0794 33.0825 15.0795C33.0825 18.8865 30.183 24.8145 24.4665 32.7C23.7306 33.7266 22.7595 34.5619 21.6344 35.1361C20.5093 35.7102 19.2631 36.0065 18 36ZM18 3.27151C14.8686 3.27508 11.8665 4.5206 9.6523 6.73482C7.43809 8.94903 6.19257 11.9511 6.189 15.0825C6.189 18.0975 9.0285 23.673 14.1825 30.7815C14.62 31.3842 15.1941 31.8747 15.8576 32.2129C16.5211 32.5511 17.2552 32.7275 18 32.7275C18.7447 32.7275 19.4789 32.5511 20.1424 32.2129C20.8059 31.8747 21.38 31.3842 21.8175 30.7815C26.9715 23.673 29.811 18.0975 29.811 15.0825C29.8074 11.9511 28.5619 8.94903 26.3477 6.73482C24.1335 4.5206 21.1314 3.27508 18 3.27151Z"\r\n                        fill="#FFBD45" />\r\n                </g>\r\n                <defs>\r\n                    <clipPath id="clip0_110_4734">\r\n                        <rect width="36" height="36" fill="white" />\r\n                    </clipPath>\r\n                </defs>\r\n            </svg>\r\n\r\n            <!-- text -->\r\n            <div class="flex flex-col gap-2">\r\n                <h2 class="text-[20px] font-bold">Destinations</h2>\r\n                <p class="text-[16px] font-medium text-[#9A9A9A]">\r\n                    Where are you going?\r\n                </p>\r\n            </div>\r\n        </div>\r\n\r\n        <!-- Divider -->\r\n        <div class="border-e border-[#9A9A9A] my-3"></div>\r\n        <!-- Item -->\r\n        <div class="flex items-center gap-6 p-3 w-[20%]">\r\n            <!-- icon -->\r\n            <svg class="w-[30px] h-[30px]" viewBox="0 0 36 36" fill="none">\r\n                <g clip-path="url(#clip0_110_4734)">\r\n                    <path\r\n                        d="M18 9C16.8133 9 15.6533 9.35189 14.6666 10.0112C13.6799 10.6705 12.9109 11.6075 12.4567 12.7039C12.0026 13.8003 11.8838 15.0067 12.1153 16.1705C12.3468 17.3344 12.9182 18.4035 13.7574 19.2426C14.5965 20.0818 15.6656 20.6532 16.8295 20.8847C17.9933 21.1162 19.1997 20.9974 20.2961 20.5433C21.3925 20.0892 22.3295 19.3201 22.9888 18.3334C23.6481 17.3467 24 16.1867 24 15C24 13.4087 23.3679 11.8826 22.2426 10.7574C21.1174 9.63214 19.5913 9 18 9ZM18 18C17.4067 18 16.8266 17.8241 16.3333 17.4944C15.8399 17.1648 15.4554 16.6962 15.2284 16.148C15.0013 15.5999 14.9419 14.9967 15.0576 14.4147C15.1734 13.8328 15.4591 13.2982 15.8787 12.8787C16.2982 12.4591 16.8328 12.1734 17.4147 12.0576C17.9967 11.9419 18.5999 12.0013 19.1481 12.2284C19.6962 12.4554 20.1648 12.8399 20.4944 13.3333C20.8241 13.8266 21 14.4067 21 15C21 15.7956 20.6839 16.5587 20.1213 17.1213C19.5587 17.6839 18.7957 18 18 18Z"\r\n                        fill="#FFBD45" />\r\n                    <path\r\n                        d="M18 36C16.7369 36.0065 15.4907 35.7102 14.3656 35.1361C13.2405 34.5619 12.2694 33.7266 11.5335 32.7C5.817 24.8145 2.9175 18.8865 2.9175 15.0795C2.9175 11.0794 4.50654 7.24309 7.33506 4.41457C10.1636 1.58605 13.9999 -0.00299072 18 -0.00299072C22.0001 -0.00299072 25.8364 1.58605 28.6649 4.41457C31.4935 7.24309 33.0825 11.0794 33.0825 15.0795C33.0825 18.8865 30.183 24.8145 24.4665 32.7C23.7306 33.7266 22.7595 34.5619 21.6344 35.1361C20.5093 35.7102 19.2631 36.0065 18 36ZM18 3.27151C14.8686 3.27508 11.8665 4.5206 9.6523 6.73482C7.43809 8.94903 6.19257 11.9511 6.189 15.0825C6.189 18.0975 9.0285 23.673 14.1825 30.7815C14.62 31.3842 15.1941 31.8747 15.8576 32.2129C16.5211 32.5511 17.2552 32.7275 18 32.7275C18.7447 32.7275 19.4789 32.5511 20.1424 32.2129C20.8059 31.8747 21.38 31.3842 21.8175 30.7815C26.9715 23.673 29.811 18.0975 29.811 15.0825C29.8074 11.9511 28.5619 8.94903 26.3477 6.73482C24.1335 4.5206 21.1314 3.27508 18 3.27151Z"\r\n                        fill="#FFBD45" />\r\n                </g>\r\n                <defs>\r\n                    <clipPath id="clip0_110_4734">\r\n                        <rect width="36" height="36" fill="white" />\r\n                    </clipPath>\r\n                </defs>\r\n            </svg>\r\n\r\n            <!-- text -->\r\n            <div class="flex flex-col gap-2">\r\n                <h2 class="text-[20px] font-bold">Destinations</h2>\r\n                <p class="text-[16px] font-medium text-[#9A9A9A]">\r\n                    Where are you going?\r\n                </p>\r\n            </div>\r\n        </div>\r\n\r\n        <!-- Divider -->\r\n        <div class="border-e border-[#9A9A9A] my-3 "></div>\r\n        <!-- Item -->\r\n        <div class="flex items-center gap-6 p-3 w-[20%]">\r\n            <!-- icon -->\r\n            <svg class="w-[30px] h-[30px]" viewBox="0 0 36 36" fill="none">\r\n                <g clip-path="url(#clip0_110_4734)">\r\n                    <path\r\n                        d="M18 9C16.8133 9 15.6533 9.35189 14.6666 10.0112C13.6799 10.6705 12.9109 11.6075 12.4567 12.7039C12.0026 13.8003 11.8838 15.0067 12.1153 16.1705C12.3468 17.3344 12.9182 18.4035 13.7574 19.2426C14.5965 20.0818 15.6656 20.6532 16.8295 20.8847C17.9933 21.1162 19.1997 20.9974 20.2961 20.5433C21.3925 20.0892 22.3295 19.3201 22.9888 18.3334C23.6481 17.3467 24 16.1867 24 15C24 13.4087 23.3679 11.8826 22.2426 10.7574C21.1174 9.63214 19.5913 9 18 9ZM18 18C17.4067 18 16.8266 17.8241 16.3333 17.4944C15.8399 17.1648 15.4554 16.6962 15.2284 16.148C15.0013 15.5999 14.9419 14.9967 15.0576 14.4147C15.1734 13.8328 15.4591 13.2982 15.8787 12.8787C16.2982 12.4591 16.8328 12.1734 17.4147 12.0576C17.9967 11.9419 18.5999 12.0013 19.1481 12.2284C19.6962 12.4554 20.1648 12.8399 20.4944 13.3333C20.8241 13.8266 21 14.4067 21 15C21 15.7956 20.6839 16.5587 20.1213 17.1213C19.5587 17.6839 18.7957 18 18 18Z"\r\n                        fill="#FFBD45" />\r\n                    <path\r\n                        d="M18 36C16.7369 36.0065 15.4907 35.7102 14.3656 35.1361C13.2405 34.5619 12.2694 33.7266 11.5335 32.7C5.817 24.8145 2.9175 18.8865 2.9175 15.0795C2.9175 11.0794 4.50654 7.24309 7.33506 4.41457C10.1636 1.58605 13.9999 -0.00299072 18 -0.00299072C22.0001 -0.00299072 25.8364 1.58605 28.6649 4.41457C31.4935 7.24309 33.0825 11.0794 33.0825 15.0795C33.0825 18.8865 30.183 24.8145 24.4665 32.7C23.7306 33.7266 22.7595 34.5619 21.6344 35.1361C20.5093 35.7102 19.2631 36.0065 18 36ZM18 3.27151C14.8686 3.27508 11.8665 4.5206 9.6523 6.73482C7.43809 8.94903 6.19257 11.9511 6.189 15.0825C6.189 18.0975 9.0285 23.673 14.1825 30.7815C14.62 31.3842 15.1941 31.8747 15.8576 32.2129C16.5211 32.5511 17.2552 32.7275 18 32.7275C18.7447 32.7275 19.4789 32.5511 20.1424 32.2129C20.8059 31.8747 21.38 31.3842 21.8175 30.7815C26.9715 23.673 29.811 18.0975 29.811 15.0825C29.8074 11.9511 28.5619 8.94903 26.3477 6.73482C24.1335 4.5206 21.1314 3.27508 18 3.27151Z"\r\n                        fill="#FFBD45" />\r\n                </g>\r\n                <defs>\r\n                    <clipPath id="clip0_110_4734">\r\n                        <rect width="36" height="36" fill="white" />\r\n                    </clipPath>\r\n                </defs>\r\n            </svg>\r\n\r\n            <!-- text -->\r\n            <div class="flex flex-col gap-2">\r\n                <h2 class="text-[20px] font-bold">Destinations</h2>\r\n                <p class="text-[16px] font-medium text-[#9A9A9A]">\r\n                    Where are you going?\r\n                </p>\r\n            </div>\r\n        </div>\r\n\r\n        <!-- \u0643\u0631\u0631 \u0627\u0644\u0628\u0644\u0648\u0643 \u0627\u0644\u0644\u064A \u0641\u0648\u0642 \u062D\u0633\u0628 \u0627\u0644\u062D\u0627\u062C\u0629 -->\r\n        <!-- ... -->\r\n\r\n        <!-- Search button -->\r\n        <div class="flex-1 flex items-center justify-center bg-[#27AFCB] text-white font-semibold cursor-pointer">\r\n            Search\r\n        </div>\r\n\r\n    </div>\r\n\r\n</div>\r\n\r\n\r\n<section class="w-[80%] mx-auto">\r\n    <div>\r\n        <app-filter></app-filter>\r\n    </div>\r\n    <div class="grid grid-cols-1 md:grid-cols-3 gap-10">\r\n        @for(i of [1,1,1,1,1] ; track $index){\r\n        <app-card [isSale]="true"></app-card>\r\n        }\r\n    </div>\r\n</section>\r\n\r\n<app-safety-emrg></app-safety-emrg>', styles: ["/* src/app/features/ourtrip/ourtrip.component.scss */\n.filter-fly {\n  transform: translateY(-100%);\n}\n/*# sourceMappingURL=ourtrip.component.css.map */\n"] }]
  }], null, null);
})();
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && \u0275setClassDebugInfo(OurtripComponent, { className: "OurtripComponent", filePath: "features/ourtrip/ourtrip.component.ts", lineNumber: 12 });
})();

// src/app/features/upcoming-event/upcoming-event.component.ts
var _c07 = () => ({ firstText: "Upcoming", span: "Events", secondText: "" });
function UpcomingEventComponent_For_5_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275element(0, "app-card", 4);
  }
  if (rf & 2) {
    \u0275\u0275property("Adventure", true)("spot", true);
  }
}
var UpcomingEventComponent = class _UpcomingEventComponent {
  someImg = [
    "./Image/21d6e0df7e023704f2fd9a4eff2fe383e0db2fb5.jpg",
    "./Image/21d6e0df7e023704f2fd9a4eff2fe383e0db2fb5.jpg",
    "./Image/21d6e0df7e023704f2fd9a4eff2fe383e0db2fb5.jpg",
    "./Image/21d6e0df7e023704f2fd9a4eff2fe383e0db2fb5.jpg"
  ];
  static \u0275fac = function UpcomingEventComponent_Factory(__ngFactoryType__) {
    return new (__ngFactoryType__ || _UpcomingEventComponent)();
  };
  static \u0275cmp = /* @__PURE__ */ \u0275\u0275defineComponent({ type: _UpcomingEventComponent, selectors: [["app-upcoming-event"]], decls: 7, vars: 3, consts: [[1, "py-10", "bg-[#FFFAF2]"], [1, "w-[80%]", "mx-auto", "my-10"], ["discription", "Join our exclusive events and create unforgettable memories with fellow travelers", 3, "center", "text"], [1, "grid", "grid-cols-1", "md:grid-cols-2", "lg:grid-cols-3", "gap-10", "my-20"], [3, "Adventure", "spot"]], template: function UpcomingEventComponent_Template(rf, ctx) {
    if (rf & 1) {
      \u0275\u0275elementStart(0, "section", 0)(1, "div", 1);
      \u0275\u0275element(2, "app-main-title", 2);
      \u0275\u0275elementStart(3, "div", 3);
      \u0275\u0275repeaterCreate(4, UpcomingEventComponent_For_5_Template, 1, 2, "app-card", 4, \u0275\u0275repeaterTrackByIndex);
      \u0275\u0275elementEnd()()();
      \u0275\u0275element(6, "app-safety-emrg");
    }
    if (rf & 2) {
      \u0275\u0275advance(2);
      \u0275\u0275property("center", true)("text", \u0275\u0275pureFunction0(2, _c07));
      \u0275\u0275advance(2);
      \u0275\u0275repeater(ctx.someImg);
    }
  }, dependencies: [MainTitleComponent, CardComponent, SafetyEmrgComponent], encapsulation: 2 });
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(UpcomingEventComponent, [{
    type: Component,
    args: [{ selector: "app-upcoming-event", imports: [MainTitleComponent, ThirdCardComponent, CardComponent, SafetyEmrgComponent], template: `<section class="py-10 bg-[#FFFAF2]">\r
    <div class="w-[80%] mx-auto my-10">\r
        <app-main-title [center]="true"\r
            discription="Join our exclusive events and create unforgettable memories with fellow travelers"\r
            [text]="{ firstText: 'Upcoming', span: 'Events', secondText: '' }"></app-main-title>\r
\r
\r
        <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-10 my-20">\r
            @for(img of someImg ; track $index){\r
            <app-card [Adventure]="true" [spot]="true"></app-card>\r
\r
            }\r
        </div>\r
\r
    </div>\r
\r
\r
</section>\r
\r
<app-safety-emrg></app-safety-emrg>` }]
  }], null, null);
})();
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && \u0275setClassDebugInfo(UpcomingEventComponent, { className: "UpcomingEventComponent", filePath: "features/upcoming-event/upcoming-event.component.ts", lineNumber: 13 });
})();

// src/app/features/make-ur-trip/make-ur-trip.component.ts
var _c08 = () => ({ firstText: "Where do", span: "you want", secondText: "to go?" });
var MakeUrTripComponent = class _MakeUrTripComponent {
  static \u0275fac = function MakeUrTripComponent_Factory(__ngFactoryType__) {
    return new (__ngFactoryType__ || _MakeUrTripComponent)();
  };
  static \u0275cmp = /* @__PURE__ */ \u0275\u0275defineComponent({ type: _MakeUrTripComponent, selectors: [["app-make-ur-trip"]], decls: 341, vars: 3, consts: [[1, "bg-[#FFFAF2]", "py-10"], [1, "w-[95%]", "md:w-[90%]", "lg:w-[70%]", "mx-auto"], [1, "plannerSteps", "rounded-[24px]", "p-10", "flex", "gap-10"], [1, "hidden", "lg:block"], ["width", "40", "height", "99", "viewBox", "0 0 59 99", "fill", "none", "xmlns", "http://www.w3.org/2000/svg"], ["d", "M23.0522 7.62017C24.0903 7.07402 25.1882 6.65 26.3239 6.35659L26.4857 6.06385L29.504 5.95184L29.6561 6.26482C29.6561 6.26482 31.7761 6.11211 34.2442 7.98692C36.7123 9.86172 37.232 14.5186 37.5132 16.4092C37.7944 18.2997 38.5621 24.4006 38.2299 26.2929C37.8978 28.1853 36.5832 28.5088 36.5832 28.5088C43.0243 32.3503 42.9267 43.4029 42.9267 43.4029C42.5825 46.2022 39.7338 47.2381 39.7338 47.2381C39.195 54.6862 35.3932 59.123 35.3932 59.123L32.2097 88.5683C35.3034 90.6523 35.528 95.3177 35.528 95.3177L21.5324 95.4213C21.5324 95.4213 21.5016 91.063 24.7261 88.6336L21.0418 59.2141C21.0418 59.2141 17.2223 55.0541 16.5655 48.0888C16.5655 48.0888 13.5407 46.9136 13.3022 44.3075C13.3022 44.3075 13.1035 32.5606 19.7834 29.038L19.5796 28.2721C19.2385 28.1417 18.9404 27.9192 18.7185 27.6293C18.4966 27.3394 18.3596 26.9936 18.3228 26.6304C18.3228 26.6304 17.3069 23.5263 20.1677 11.3754C20.1745 11.3759 21.3564 8.56849 23.0522 7.62017Z", "stroke", "#FFDF00", "stroke-width", "4", "stroke-miterlimit", "10"], ["d", "M39.8692 44.6578C39.8189 38.6255 40.3657 32.6835 37.4496 29.3673C35.4788 27.1249 30.5899 26.4083 27.972 26.429C25.4247 26.4491 21.127 27.569 19.2202 29.7319C16.2672 33.0797 16.3217 38.7005 16.3715 44.8481C16.4196 50.7544 18.2539 55.9939 21.0626 59.3204C22.1145 68.2801 23.8366 82.6609 24.735 88.7375C24.735 88.7375 21.8495 90.5031 21.5316 95.5418L28.5277 95.4761L35.5232 95.4207C35.1242 90.3874 32.209 88.6612 32.209 88.6612C33.0151 82.5705 34.4985 68.1914 35.4057 59.2237C38.1664 55.867 39.9172 50.5658 39.8692 44.6578Z", "fill", "#DEA026"], ["opacity", "0.1", 2, "mix-blend-mode", "multiply"], ["id", "mask0_343_15123", "maskUnits", "userSpaceOnUse", "x", "16", "y", "26", "width", "24", "height", "70", 2, "mask-type", "luminance"], ["d", "M39.8692 44.6578C39.8189 38.6255 40.3657 32.6835 37.4496 29.3673C35.4788 27.1249 30.5899 26.4083 27.972 26.429C25.4247 26.4491 21.127 27.569 19.2202 29.7319C16.2672 33.0797 16.3217 38.7005 16.3715 44.8481C16.4196 50.7544 18.2539 55.9939 21.0626 59.3204C22.1145 68.2801 23.8366 82.6609 24.735 88.7375C24.735 88.7375 21.8495 90.5031 21.5316 95.5418L28.5277 95.4761L35.5232 95.4207C35.1242 90.3874 32.209 88.6612 32.209 88.6612C33.0151 82.5705 34.4985 68.1914 35.4057 59.2237C38.1664 55.867 39.9172 50.5658 39.8692 44.6578Z", "fill", "white"], ["mask", "url(#mask0_343_15123)"], ["d", "M48.7213 93.7932L7.78296 94.1226L7.79705 95.8742L48.7354 95.5448L48.7213 93.7932Z", "fill", "#FDB521"], ["d", "M48.6693 87.2255L7.73096 87.5549L7.74856 89.7431L48.6869 89.4137L48.6693 87.2255Z", "fill", "#FDB521"], ["d", "M48.4584 67.6041L7.41919 67.8298L7.43005 69.8046L48.4693 69.5788L48.4584 67.6041Z", "fill", "#FDB521"], ["d", "M48.651 84.8161L7.71265 85.1455L7.71969 86.0204L48.658 85.691L48.651 84.8161Z", "fill", "#FDB521"], ["d", "M48.6393 83.5017L7.70093 83.8311L7.70621 84.4877L48.6445 84.1583L48.6393 83.5017Z", "fill", "#FDB521"], ["d", "M48.5419 82.3109L7.50269 82.5366L7.50631 83.1949L48.5455 82.9691L48.5419 82.3109Z", "fill", "#FDB521"], ["d", "M48.6175 80.6564L7.6792 80.9858L7.68448 81.6425L48.6228 81.3131L48.6175 80.6564Z", "fill", "#FDB521"], ["d", "M48.6041 79.1242L7.66577 79.4536L7.67105 80.1102L48.6094 79.7808L48.6041 79.1242Z", "fill", "#FDB521"], ["d", "M48.5904 77.5915L7.6521 77.9209L7.65914 78.7958L48.5975 78.4664L48.5904 77.5915Z", "fill", "#FDB521"], ["d", "M48.5804 76.277L7.64209 76.6064L7.64737 77.2631L48.5857 76.9337L48.5804 76.277Z", "fill", "#FDB521"], ["d", "M48.5704 74.9638L7.63208 75.2932L7.63736 75.9498L48.5757 75.6204L48.5704 74.9638Z", "fill", "#FDB521"], ["d", "M48.6629 86.3471L7.72461 86.6765L7.72989 87.3332L48.6682 87.0038L48.6629 86.3471Z", "fill", "#FDB521"], ["d", "M19.2897 91.7318C19.291 91.9356 19.2318 92.1352 19.1197 92.3054C19.0076 92.4757 18.8476 92.6089 18.6598 92.6882C18.4721 92.7676 18.265 92.7895 18.0648 92.7513C17.8646 92.713 17.6802 92.6163 17.5349 92.4734C17.3896 92.3304 17.2899 92.1476 17.2485 91.948C17.207 91.7484 17.2256 91.541 17.3019 91.352C17.3782 91.163 17.5089 91.0009 17.6773 90.886C17.8457 90.7712 18.0443 90.7089 18.2482 90.7069C18.3839 90.7055 18.5186 90.731 18.6445 90.7818C18.7704 90.8326 18.885 90.9078 18.9817 91.003C19.0785 91.0983 19.1555 91.2117 19.2084 91.3367C19.2612 91.4617 19.2888 91.596 19.2897 91.7318Z", "fill", "#FDB521"], ["d", "M22.9091 91.7015C22.9103 91.9053 22.8512 92.1049 22.7391 92.2752C22.627 92.4454 22.467 92.5786 22.2792 92.658C22.0914 92.7373 21.8844 92.7593 21.6842 92.721C21.484 92.6828 21.2996 92.586 21.1543 92.4431C21.009 92.3001 20.9093 92.1173 20.8679 91.9177C20.8264 91.7182 20.845 91.5108 20.9213 91.3218C20.9976 91.1328 21.1282 90.9706 21.2967 90.8558C21.4651 90.7409 21.6637 90.6786 21.8675 90.6766C22.0033 90.6752 22.138 90.7007 22.2639 90.7515C22.3897 90.8024 22.5043 90.8776 22.6011 90.9728C22.6979 91.068 22.7749 91.1814 22.8277 91.3064C22.8806 91.4315 22.9082 91.5657 22.9091 91.7015Z", "fill", "#FDB521"], ["d", "M26.5282 91.6729C26.5295 91.8767 26.4703 92.0764 26.3582 92.2466C26.2461 92.4168 26.0861 92.5501 25.8983 92.6294C25.7106 92.7088 25.5035 92.7307 25.3033 92.6924C25.1031 92.6542 24.9187 92.5575 24.7734 92.4145C24.6281 92.2716 24.5285 92.0887 24.487 91.8892C24.4455 91.6896 24.4641 91.4822 24.5405 91.2932C24.6168 91.1042 24.7474 90.942 24.9158 90.8272C25.0842 90.7124 25.2829 90.65 25.4867 90.648C25.6224 90.6467 25.7571 90.6722 25.883 90.723C26.0089 90.7738 26.1235 90.849 26.2203 90.9442C26.317 91.0394 26.394 91.1528 26.4469 91.2779C26.4997 91.4029 26.5274 91.5372 26.5282 91.6729Z", "fill", "#FDB521"], ["d", "M30.1356 91.6437C30.1369 91.8476 30.0778 92.0474 29.9656 92.2176C29.8534 92.3879 29.6933 92.5212 29.5055 92.6005C29.3176 92.6798 29.1105 92.7017 28.9102 92.6633C28.7099 92.6249 28.5255 92.528 28.3803 92.3849C28.235 92.2418 28.1355 92.0588 28.0942 91.8591C28.0529 91.6594 28.0718 91.452 28.1483 91.263C28.2249 91.074 28.3558 90.912 28.5244 90.7973C28.6931 90.6827 28.8919 90.6206 29.0958 90.6189C29.2314 90.6178 29.3659 90.6435 29.4916 90.6944C29.6173 90.7453 29.7317 90.8205 29.8282 90.9157C29.9248 91.0109 30.0017 91.1242 30.0544 91.2491C30.1072 91.374 30.1348 91.5081 30.1356 91.6437Z", "fill", "#FDB521"], ["d", "M33.7513 91.6133C33.753 91.8172 33.6941 92.017 33.5822 92.1875C33.4703 92.3579 33.3104 92.4914 33.1227 92.571C32.935 92.6506 32.7279 92.6728 32.5276 92.6348C32.3272 92.5968 32.1427 92.5002 31.9972 92.3573C31.8518 92.2144 31.7519 92.0316 31.7103 91.832C31.6687 91.6324 31.6872 91.4249 31.7634 91.2358C31.8396 91.0467 31.9702 90.8845 32.1387 90.7695C32.3071 90.6546 32.5058 90.5922 32.7097 90.5902C32.8453 90.5888 32.9799 90.6142 33.1057 90.6649C33.2314 90.7156 33.346 90.7907 33.4427 90.8857C33.5395 90.9807 33.6166 91.0939 33.6695 91.2188C33.7225 91.3436 33.7503 91.4777 33.7513 91.6133Z", "fill", "#FDB521"], ["d", "M37.3673 91.5845C37.3686 91.7884 37.3095 91.988 37.1973 92.1582C37.0852 92.3285 36.9252 92.4617 36.7375 92.541C36.5497 92.6204 36.3426 92.6423 36.1424 92.6041C35.9422 92.5658 35.7578 92.4691 35.6125 92.3261C35.4672 92.1832 35.3676 92.0004 35.3261 91.8008C35.2847 91.6012 35.3033 91.3938 35.3796 91.2048C35.4559 91.0158 35.5865 90.8537 35.7549 90.7388C35.9233 90.624 36.122 90.5616 36.3258 90.5596C36.4615 90.5583 36.5962 90.5838 36.7221 90.6346C36.848 90.6854 36.9626 90.7606 37.0594 90.8558C37.1561 90.951 37.2331 91.0644 37.286 91.1895C37.3388 91.3145 37.3665 91.4488 37.3673 91.5845Z", "fill", "#FDB521"], ["d", "M40.983 91.556C40.9843 91.7598 40.9252 91.9594 40.8131 92.1297C40.701 92.2999 40.5409 92.4331 40.3532 92.5125C40.1654 92.5918 39.9584 92.6137 39.7581 92.5755C39.5579 92.5373 39.3735 92.4405 39.2283 92.2976C39.083 92.1546 38.9833 91.9718 38.9418 91.7722C38.9004 91.5726 38.919 91.3653 38.9953 91.1763C39.0716 90.9873 39.2022 90.8251 39.3706 90.7103C39.539 90.5954 39.7377 90.5331 39.9415 90.5311C40.0773 90.5297 40.2119 90.5552 40.3378 90.606C40.4637 90.6569 40.5783 90.732 40.6751 90.8273C40.7719 90.9225 40.8489 91.0359 40.9017 91.1609C40.9546 91.286 40.9822 91.4202 40.983 91.556Z", "fill", "#FDB521"], ["d", "M16.478 74.3455C16.478 74.3455 16.487 74.2048 16.4885 74.1825C16.487 73.835 16.35 73.5018 16.1068 73.2535C15.8636 73.0053 15.5332 72.8617 15.1858 72.8531C14.474 72.8589 13.8994 73.516 13.9068 74.2296L13.9099 74.3677L16.478 74.3455Z", "fill", "#FDB521"], ["d", "M19.7058 74.3261C19.7058 74.3261 19.7149 74.1854 19.7076 74.1643C19.7066 73.8165 19.5699 73.4828 19.3266 73.2343C19.0834 72.9857 18.7528 72.8418 18.4051 72.8332C17.6916 72.8389 17.1186 73.4961 17.1244 74.2079C17.123 74.2302 17.1292 74.3477 17.1292 74.3477L19.7058 74.3261Z", "fill", "#FDB521"], ["d", "M22.9341 74.2931C22.9341 74.2931 22.9432 74.1524 22.9445 74.1318C22.9434 73.784 22.8067 73.4504 22.5635 73.2018C22.3202 72.9532 21.9896 72.8093 21.6419 72.8007C20.9284 72.8064 20.3572 73.4637 20.3613 74.1754C20.3598 74.1977 20.366 74.3152 20.366 74.3152L22.9341 74.2931Z", "fill", "#FDB521"], ["d", "M26.1621 74.267C26.1621 74.267 26.1712 74.1263 26.164 74.1052C26.1629 73.7574 26.0262 73.4238 25.7829 73.1752C25.5397 72.9266 25.2091 72.7827 24.8614 72.7741C24.1496 72.7799 23.5767 73.4371 23.5807 74.1488C23.5793 74.1711 23.5855 74.2886 23.5855 74.2886L26.1621 74.267Z", "fill", "#FDB521"], ["d", "M29.3904 74.2408C29.3904 74.2408 29.3995 74.1001 29.3922 74.079C29.3911 73.7318 29.2549 73.3987 29.0123 73.1503C28.7698 72.9018 28.4401 72.7576 28.0931 72.7481C27.3796 72.7538 26.8066 73.411 26.8124 74.1228C26.811 74.1451 26.8155 74.2625 26.8172 74.2626L29.3904 74.2408Z", "fill", "#FDB521"], ["d", "M32.6184 74.2147C32.6184 74.2147 32.6275 74.074 32.6288 74.0535C32.6277 73.7057 32.491 73.372 32.2478 73.1234C32.0045 72.8748 31.6739 72.731 31.3262 72.7223C30.6127 72.728 30.0398 73.3853 30.0455 74.0988C30.0441 74.1194 30.0503 74.2369 30.0503 74.2369L32.6184 74.2147Z", "fill", "#FDB521"], ["d", "M35.8464 74.1886C35.8464 74.1886 35.8555 74.048 35.8483 74.0268C35.8472 73.6791 35.7105 73.3454 35.4672 73.0968C35.224 72.8482 34.8934 72.7043 34.5457 72.6957C33.8322 72.7014 33.2593 73.3587 33.265 74.0704C33.2636 74.0927 33.2681 74.2102 33.2698 74.2103L35.8464 74.1886Z", "fill", "#FDB521"], ["d", "M39.0745 74.1625C39.0745 74.1625 39.0835 74.0219 39.0763 74.0007C39.0752 73.6529 38.9385 73.3193 38.6953 73.0707C38.452 72.8221 38.1214 72.6782 37.7737 72.6696C37.0602 72.6753 36.4873 73.3325 36.493 74.046C36.4916 74.0666 36.4978 74.1842 36.4978 74.1842L39.0745 74.1625Z", "fill", "#FDB521"], ["d", "M42.3008 74.1361C42.3008 74.1361 42.3098 73.9954 42.3112 73.9748C42.3101 73.627 42.1734 73.2934 41.9301 73.0448C41.6869 72.7962 41.3563 72.6523 41.0086 72.6437C40.2951 72.6494 39.7222 73.3067 39.7279 74.0184C39.7265 74.0407 39.7327 74.1583 39.7327 74.1583L42.3008 74.1361Z", "fill", "#FDB521"], ["d", "M16.4462 70.4056C16.4462 70.4188 16.4454 70.4319 16.4436 70.445C16.4514 71.2603 15.8773 71.9089 15.1656 71.9129C14.4539 71.917 13.8691 71.2885 13.8631 70.4733C13.8648 70.4476 13.8663 70.4235 13.8663 70.4235L16.4462 70.4056Z", "fill", "#FDB521"], ["d", "M19.6742 70.3794C19.6743 70.3931 19.6734 70.4069 19.6716 70.4205C19.6794 71.2341 19.1052 71.8844 18.3935 71.8884C17.6819 71.8925 17.0971 71.264 17.0894 70.4487C17.0894 70.4321 17.0905 70.4154 17.0926 70.3989L19.6742 70.3794Z", "fill", "#FDB521"], ["d", "M22.9074 70.3537C22.9074 70.3675 22.9066 70.3812 22.9047 70.3949C22.9126 71.2084 22.3385 71.857 21.6267 71.8628C20.9149 71.8686 20.3302 71.2383 20.3225 70.4231C20.3226 70.4064 20.3236 70.3898 20.3257 70.3733L22.9074 70.3537Z", "fill", "#FDB521"], ["d", "M26.1303 70.3271C26.1303 70.3409 26.1295 70.3546 26.1276 70.3683C26.1355 71.1818 25.5614 71.8304 24.8496 71.8362C24.1378 71.842 23.5533 71.21 23.5455 70.3947C23.5456 70.3781 23.5467 70.3615 23.5487 70.345L26.1303 70.3271Z", "fill", "#FDB521"], ["d", "M29.3586 70.2975C29.3586 70.2975 29.3576 70.3129 29.356 70.3369C29.3621 71.1521 28.7879 71.8024 28.0763 71.8047C27.3647 71.8071 26.7799 71.1785 26.7722 70.3633C26.7713 70.3466 26.7724 70.3299 26.7754 70.3135L29.3586 70.2975Z", "fill", "#FDB521"], ["d", "M32.5864 70.2749C32.5864 70.2881 32.5855 70.3012 32.5838 70.3143C32.5915 71.1296 32.0173 71.7799 31.3058 71.7822C30.5942 71.7846 30.0094 71.156 30.0017 70.3408C30.0018 70.3241 30.0028 70.3075 30.0049 70.291L32.5864 70.2749Z", "fill", "#FDB521"], ["d", "M35.8144 70.2488C35.8144 70.262 35.8136 70.2752 35.8119 70.2882C35.8179 71.1034 35.2454 71.7538 34.5338 71.7562C33.8222 71.7585 33.2375 71.13 33.2297 70.3147C33.2288 70.298 33.2299 70.2813 33.2329 70.2649L35.8144 70.2488Z", "fill", "#FDB521"], ["d", "M39.0409 70.2224C39.0425 70.2356 39.0417 70.2489 39.0384 70.2618C39.0461 71.0771 38.4719 71.7274 37.7603 71.7297C37.0488 71.7321 36.464 71.1035 36.4563 70.2883C36.4563 70.2716 36.4574 70.255 36.4595 70.2385L39.0409 70.2224Z", "fill", "#FDB521"], ["d", "M42.269 70.1963C42.2706 70.2095 42.2697 70.2229 42.2664 70.2358C42.2742 71.051 41.7 71.7013 40.9867 71.7036C40.2734 71.7058 39.6921 71.0775 39.6843 70.2622C39.6834 70.2455 39.6845 70.2288 39.6875 70.2125L42.269 70.1963Z", "fill", "#FDB521"], ["d", "M15.9101 67.7389C15.6746 67.979 15.3941 68.1703 15.0846 68.3017C14.7751 68.4331 14.4427 68.5021 14.1064 68.5048C13.7701 68.5074 13.4367 68.4436 13.1251 68.3171C12.8136 68.1906 12.5301 68.0038 12.2909 67.7674C12.0993 67.5793 11.9468 67.3553 11.8419 67.1082C11.737 66.861 11.6819 66.5957 11.6797 66.3272C11.6775 66.0588 11.7282 65.7925 11.829 65.5437C11.9298 65.2949 12.0787 65.0684 12.2671 64.8771C12.5708 64.5675 12.9851 64.3912 13.4189 64.3868C13.8526 64.3825 14.2703 64.5505 14.5802 64.854C14.827 65.0978 14.9672 65.4295 14.97 65.7764C14.9728 66.1233 14.8381 66.4572 14.5953 66.705C14.4004 66.9029 14.135 67.0152 13.8574 67.0173C13.5798 67.0194 13.3127 66.9112 13.1148 66.7164C13.0364 66.6393 12.974 66.5475 12.9311 66.4463C12.8881 66.345 12.8656 66.2364 12.8647 66.1264C12.8638 66.0164 12.8845 65.9074 12.9258 65.8055C12.967 65.7035 13.0279 65.6107 13.105 65.5324C13.1667 65.4698 13.2402 65.42 13.3211 65.3858C13.4021 65.3517 13.4889 65.3338 13.5768 65.3332C13.6647 65.3326 13.7518 65.3494 13.8332 65.3825C13.9146 65.4156 13.9886 65.4644 14.0511 65.5262C14.1015 65.5753 14.1416 65.6339 14.1692 65.6986C14.1968 65.7633 14.2113 65.8328 14.2119 65.9032C14.2125 65.9735 14.1991 66.0433 14.1726 66.1084C14.1461 66.1736 14.107 66.2328 14.0575 66.2828C13.978 66.3637 13.8696 66.4098 13.7562 66.4109C13.6427 66.412 13.5335 66.368 13.4525 66.2886C13.3874 66.2247 13.3503 66.1377 13.3494 66.0465C13.3485 65.9554 13.3839 65.8676 13.4476 65.8025", "stroke", "#FDB521", "stroke-miterlimit", "10"], ["d", "M19.3966 67.7105C19.1611 67.9504 18.8805 68.1414 18.571 68.2727C18.2615 68.404 17.9291 68.4729 17.5929 68.4756C17.2568 68.4782 16.9233 68.4145 16.6118 68.2881C16.3003 68.1617 16.0167 67.9751 15.7774 67.739C15.3913 67.3586 15.172 66.8405 15.1679 66.2985C15.1637 65.7565 15.375 65.235 15.7553 64.8488C15.9056 64.6953 16.0847 64.5729 16.2824 64.4886C16.48 64.4044 16.6923 64.3599 16.9071 64.3578C17.122 64.3556 17.3351 64.3958 17.5344 64.4761C17.7337 64.5564 17.9152 64.6752 18.0685 64.8257C18.3154 65.0692 18.4554 65.4007 18.458 65.7475C18.4605 66.0942 18.3252 66.4278 18.0819 66.6749C17.9857 66.7729 17.8711 66.851 17.7447 66.9047C17.6183 66.9584 17.4826 66.9867 17.3452 66.988C17.2079 66.9892 17.0717 66.9633 16.9443 66.9119C16.817 66.8604 16.701 66.7843 16.6031 66.688C16.4447 66.532 16.3547 66.3195 16.3529 66.0972C16.351 65.8748 16.4376 65.6609 16.5934 65.5023C16.6551 65.4397 16.7285 65.3899 16.8095 65.3558C16.8904 65.3216 16.9773 65.3037 17.0652 65.3031C17.1531 65.3025 17.2402 65.3193 17.3216 65.3524C17.4029 65.3855 17.477 65.4343 17.5395 65.4961C17.5899 65.5452 17.63 65.6038 17.6576 65.6685C17.6852 65.7332 17.6997 65.8028 17.7003 65.8731C17.7009 65.9434 17.6875 66.0132 17.661 66.0783C17.6345 66.1435 17.5954 66.2028 17.5459 66.2527C17.5065 66.293 17.4595 66.3252 17.4076 66.3473C17.3558 66.3694 17.3001 66.3811 17.2437 66.3816C17.1873 66.3821 17.1314 66.3715 17.0791 66.3504C17.0269 66.3292 16.9793 66.298 16.9391 66.2584C16.8743 66.1943 16.8376 66.1072 16.837 66.016C16.8364 65.9249 16.872 65.8373 16.936 65.7724", "stroke", "#FDB521", "stroke-miterlimit", "10"], ["d", "M22.8832 67.6822C22.6476 67.922 22.3671 68.113 22.0577 68.2444C21.7482 68.3757 21.4159 68.4447 21.0798 68.4475C20.7436 68.4503 20.4102 68.3868 20.0986 68.2607C19.7871 68.1346 19.5034 67.9483 19.2638 67.7124C18.8791 67.3312 18.661 66.813 18.6576 66.2713C18.6541 65.7296 18.8654 65.2087 19.2452 64.8225C19.549 64.5128 19.9632 64.3365 20.397 64.3321C20.8307 64.3278 21.2485 64.4958 21.5584 64.7993C21.6809 64.9197 21.7786 65.063 21.8457 65.2212C21.9128 65.3793 21.948 65.5491 21.9494 65.7209C21.9509 65.8926 21.9184 66.063 21.8539 66.2222C21.7894 66.3814 21.6941 66.5263 21.5735 66.6486C21.4773 66.7469 21.3626 66.8252 21.236 66.8791C21.1094 66.933 20.9735 66.9613 20.8359 66.9625C20.6984 66.9638 20.562 66.9378 20.4345 66.8862C20.307 66.8346 20.1909 66.7583 20.093 66.6617C19.935 66.5058 19.8453 66.2936 19.8435 66.0717C19.8417 65.8498 19.9279 65.6362 20.0832 65.4777C20.2079 65.351 20.3778 65.279 20.5555 65.2775C20.7333 65.276 20.9043 65.3452 21.0311 65.4699C21.0812 65.5191 21.1212 65.5778 21.1486 65.6424C21.1761 65.7071 21.1905 65.7766 21.1911 65.8469C21.1917 65.9172 21.1785 65.9868 21.1521 66.052C21.1257 66.1171 21.0867 66.1764 21.0374 66.2265C20.998 66.2668 20.9511 66.299 20.8992 66.3211C20.8473 66.3432 20.7916 66.3549 20.7353 66.3554C20.6789 66.3559 20.623 66.3453 20.5707 66.3242C20.5184 66.303 20.4709 66.2717 20.4307 66.2322C20.3664 66.1682 20.33 66.0814 20.3294 65.9907C20.3288 65.9 20.364 65.8127 20.4275 65.7479", "stroke", "#FDB521", "stroke-miterlimit", "10"], ["d", "M26.37 67.6537C26.1345 67.8937 25.8541 68.0849 25.5446 68.2164C25.2351 68.3478 24.9028 68.4169 24.5666 68.4197C24.2304 68.4225 23.8969 68.359 23.5853 68.2327C23.2737 68.1064 22.9901 67.9199 22.7506 67.6839C22.3641 67.3035 22.1445 66.7851 22.1401 66.2428C22.1357 65.7005 22.3467 65.1786 22.727 64.7919C23.0307 64.4823 23.445 64.3059 23.8788 64.3016C24.3125 64.2972 24.7302 64.4653 25.0401 64.7688C25.1627 64.8891 25.2603 65.0325 25.3274 65.1906C25.3945 65.3487 25.4298 65.5185 25.4312 65.6903C25.4326 65.8621 25.4001 66.0324 25.3356 66.1916C25.2711 66.3508 25.1758 66.4957 25.0553 66.6181C24.959 66.7164 24.8443 66.7947 24.7178 66.8485C24.5912 66.9024 24.4553 66.9308 24.3177 66.932C24.1802 66.9332 24.0437 66.9072 23.9162 66.8556C23.7887 66.804 23.6727 66.7277 23.5747 66.6311C23.4963 66.5538 23.434 66.4617 23.3912 66.3602C23.3485 66.2587 23.3262 66.1498 23.3256 66.0397C23.325 65.9295 23.3462 65.8204 23.3879 65.7184C23.4295 65.6165 23.4909 65.5238 23.5685 65.4456C23.6932 65.3189 23.8631 65.2469 24.0408 65.2454C24.2186 65.244 24.3897 65.3132 24.5164 65.4378C24.6178 65.5376 24.6754 65.6735 24.6765 65.8157C24.6777 65.9579 24.6223 66.0948 24.5226 66.1962C24.4426 66.2769 24.3338 66.3227 24.2201 66.3234C24.1065 66.3242 23.9971 66.2798 23.916 66.2001C23.8517 66.1361 23.8153 66.0494 23.8147 65.9587C23.8141 65.868 23.8493 65.7807 23.9128 65.7159", "stroke", "#FDB521", "stroke-miterlimit", "10"], ["d", "M29.8547 67.6269C29.6193 67.867 29.3387 68.0582 29.0292 68.1896C28.7197 68.3211 28.3873 68.3901 28.051 68.3927C27.7148 68.3954 27.3813 68.3316 27.0697 68.2051C26.7582 68.0785 26.4747 67.8917 26.2355 67.6554C26.0439 67.4671 25.8913 67.2429 25.7864 66.9957C25.6815 66.7484 25.6264 66.4829 25.6242 66.2143C25.622 65.9457 25.6728 65.6793 25.7736 65.4304C25.8744 65.1814 26.0233 64.9548 26.2118 64.7634C26.5156 64.4538 26.9298 64.2774 27.3636 64.2731C27.7973 64.2687 28.2151 64.4368 28.525 64.7403C28.6475 64.8606 28.7452 65.004 28.8123 65.1621C28.8794 65.3202 28.9146 65.49 28.916 65.6618C28.9174 65.8335 28.885 66.0039 28.8205 66.1631C28.7559 66.3223 28.6607 66.4672 28.5401 66.5896C28.4437 66.6876 28.329 66.7658 28.2025 66.8195C28.0759 66.8732 27.94 66.9015 27.8025 66.9027C27.6651 66.904 27.5287 66.8781 27.4012 66.8266C27.2737 66.7751 27.1576 66.699 27.0596 66.6026C26.9812 66.5255 26.9187 66.4337 26.8758 66.3325C26.8329 66.2313 26.8103 66.1226 26.8094 66.0126C26.8085 65.9027 26.8293 65.7936 26.8705 65.6917C26.9117 65.5898 26.9727 65.497 27.0498 65.4186C27.1745 65.2919 27.3444 65.2199 27.5221 65.2184C27.6999 65.217 27.8709 65.2862 27.9977 65.4108C28.0986 65.5108 28.1559 65.6466 28.1571 65.7887C28.1583 65.9308 28.1032 66.0675 28.0039 66.1691C27.9239 66.2499 27.8151 66.2957 27.7014 66.2964C27.5877 66.2971 27.4784 66.2528 27.3973 66.1731C27.333 66.1091 27.2966 66.0223 27.296 65.9316C27.2954 65.8409 27.3306 65.7537 27.3941 65.6888", "stroke", "#FDB521", "stroke-miterlimit", "10"], ["d", "M33.3412 67.5983C33.1058 67.8384 32.8253 68.0296 32.5158 68.1611C32.2062 68.2925 31.8738 68.3615 31.5375 68.3641C31.2013 68.3668 30.8678 68.303 30.5563 68.1765C30.2447 68.0499 29.9612 67.8631 29.722 67.6268C29.5305 67.4387 29.3779 67.2147 29.273 66.9675C29.1682 66.7204 29.1131 66.455 29.1108 66.1866C29.1086 65.9182 29.1594 65.6519 29.2602 65.4031C29.3609 65.1543 29.5098 64.9278 29.6982 64.7365C30.002 64.4269 30.4163 64.2505 30.85 64.2462C31.2838 64.2419 31.7015 64.4099 32.0114 64.7134C32.2586 64.957 32.399 65.2887 32.4019 65.6358C32.4047 65.9828 32.2696 66.3168 32.0264 66.5644C31.8333 66.76 31.571 66.8718 31.2962 66.8757C31.0213 66.8796 30.756 66.7752 30.5574 66.5851C30.479 66.508 30.4166 66.4162 30.3737 66.315C30.3308 66.2138 30.3082 66.1051 30.3073 65.9951C30.3064 65.8852 30.3271 65.7761 30.3684 65.6742C30.4096 65.5723 30.4705 65.4795 30.5477 65.4011C30.6723 65.2744 30.8422 65.2024 31.02 65.2009C31.1978 65.1994 31.3688 65.2687 31.4956 65.3933C31.5965 65.4933 31.6538 65.6291 31.655 65.7712C31.6562 65.9132 31.6011 66.05 31.5018 66.1516C31.4218 66.2324 31.313 66.2782 31.1993 66.2789C31.0856 66.2796 30.9763 66.2353 30.8952 66.1556C30.8306 66.0918 30.7939 66.0051 30.7929 65.9144C30.792 65.8237 30.827 65.7363 30.8903 65.6712", "stroke", "#FDB521", "stroke-miterlimit", "10"], ["d", "M36.8278 67.57C36.5922 67.8098 36.3117 68.0009 36.0022 68.1322C35.6927 68.2635 35.3603 68.3324 35.0241 68.3351C34.6879 68.3377 34.3545 68.274 34.043 68.1476C33.7314 68.0212 33.4479 67.8346 33.2086 67.5984C32.8224 67.2181 32.6032 66.6999 32.599 66.1579C32.5949 65.6159 32.8062 65.0945 33.1865 64.7083C33.3366 64.5548 33.5156 64.4324 33.7131 64.3482C33.9105 64.264 34.1227 64.2195 34.3374 64.2173C34.5521 64.2152 34.7651 64.2554 34.9643 64.3356C35.1634 64.4159 35.3448 64.5346 35.498 64.685C35.7452 64.9286 35.8856 65.2604 35.8884 65.6074C35.8912 65.9545 35.7562 66.2885 35.513 66.536C35.4167 66.6339 35.302 66.7119 35.1755 66.7655C35.0491 66.819 34.9133 66.8472 34.776 66.8482C34.6387 66.8493 34.5025 66.8233 34.3752 66.7717C34.2479 66.7201 34.1321 66.6439 34.0343 66.5475C33.9559 66.4704 33.8934 66.3786 33.8505 66.2774C33.8076 66.1762 33.785 66.0675 33.7841 65.9575C33.7832 65.8476 33.804 65.7385 33.8452 65.6366C33.8864 65.5347 33.9474 65.4419 34.0245 65.3635C34.1492 65.2368 34.3191 65.1648 34.4968 65.1633C34.6746 65.1618 34.8456 65.231 34.9724 65.3557C35.0735 65.4557 35.1308 65.5917 35.1316 65.7339C35.1325 65.876 35.0768 66.0127 34.9769 66.1139C34.9376 66.1541 34.8906 66.186 34.8389 66.208C34.7871 66.2299 34.7315 66.2414 34.6753 66.2418C34.6191 66.2422 34.5633 66.2314 34.5113 66.2102C34.4592 66.1889 34.4119 66.1576 34.372 66.118C34.3075 66.0542 34.2707 65.9675 34.2698 65.8768C34.2688 65.7861 34.3038 65.6987 34.3671 65.6336", "stroke", "#FDB521", "stroke-miterlimit", "10"], ["d", "M40.3145 67.5416C40.0789 67.7815 39.7984 67.9726 39.4889 68.1038C39.1794 68.2351 38.847 68.3041 38.5108 68.3067C38.1746 68.3094 37.8412 68.2457 37.5297 68.1193C37.2181 67.9929 36.9346 67.8062 36.6953 67.5701C36.3093 67.1897 36.09 66.6718 36.0855 66.1299C36.0811 65.588 36.2918 65.0665 36.6715 64.6798C36.9755 64.3706 37.3897 64.1945 37.8233 64.1902C38.2569 64.1859 38.6745 64.3536 38.9846 64.6567C39.2319 64.9003 39.3723 65.232 39.3751 65.5791C39.3779 65.9261 39.2429 66.2601 38.9997 66.5077C38.8052 66.7053 38.5402 66.8176 38.263 66.8201C37.9857 66.8226 37.7188 66.715 37.5208 66.5209C37.3624 66.3649 37.2724 66.1524 37.2706 65.93C37.2688 65.7077 37.3553 65.4937 37.5112 65.3351C37.5727 65.2724 37.6461 65.2225 37.727 65.1882C37.8079 65.1538 37.8948 65.1358 37.9826 65.1351C38.0705 65.1343 38.1577 65.1509 38.2391 65.1839C38.3206 65.2169 38.3947 65.2656 38.4574 65.3272C38.5587 65.427 38.6163 65.5629 38.6175 65.7051C38.6187 65.8473 38.5633 65.9842 38.4636 66.0856C38.3838 66.1666 38.2751 66.2127 38.1614 66.2138C38.0477 66.2148 37.9382 66.1708 37.8569 66.0912C37.7921 66.0272 37.7553 65.94 37.7547 65.8489C37.7542 65.7578 37.7898 65.6701 37.8538 65.6053", "stroke", "#FDB521", "stroke-miterlimit", "10"], ["d", "M43.801 67.5132C43.5655 67.753 43.2849 67.9441 42.9754 68.0754C42.6659 68.2067 42.3335 68.2756 41.9973 68.2783C41.6611 68.2809 41.3277 68.2172 41.0162 68.0908C40.7047 67.9644 40.4211 67.7778 40.1818 67.5416C39.9904 67.3535 39.8378 67.1296 39.7329 66.8825C39.628 66.6354 39.5728 66.3701 39.5704 66.1017C39.5681 65.8333 39.6186 65.5671 39.7191 65.3182C39.8196 65.0694 39.9682 64.8427 40.1563 64.6513C40.4603 64.342 40.8745 64.166 41.3081 64.1616C41.7417 64.1573 42.1593 64.3251 42.4695 64.6281C42.7167 64.8717 42.8571 65.2035 42.8599 65.5505C42.8627 65.8976 42.7277 66.2316 42.4845 66.4791C42.29 66.6767 42.025 66.7891 41.7478 66.7915C41.4706 66.794 41.2037 66.6864 41.0057 66.4923C40.9271 66.4153 40.8646 66.3236 40.8215 66.2225C40.7784 66.1213 40.7557 66.0126 40.7546 65.9026C40.7535 65.7927 40.7741 65.6836 40.8152 65.5816C40.8563 65.4796 40.9172 65.3867 40.9942 65.3082C41.1189 65.1815 41.2888 65.1095 41.4665 65.108C41.6443 65.1065 41.8153 65.1757 41.9421 65.3004C41.9922 65.3496 42.0322 65.4083 42.0596 65.473C42.0871 65.5376 42.1015 65.6071 42.1021 65.6774C42.1027 65.7477 42.0894 65.8174 42.0631 65.8825C42.0367 65.9476 41.9977 66.0069 41.9484 66.057C41.909 66.0973 41.8621 66.1295 41.8102 66.1516C41.7583 66.1737 41.7026 66.1854 41.6462 66.1859C41.5899 66.1864 41.534 66.1758 41.4817 66.1547C41.4294 66.1335 41.3819 66.1023 41.3417 66.0627C41.2774 65.9987 41.241 65.9119 41.2404 65.8212C41.2398 65.7305 41.275 65.6432 41.3385 65.5784", "stroke", "#FDB521", "stroke-miterlimit", "10"], ["d", "M49.8404 59.8051L7.26416 60.0393L7.28348 63.5511L49.8598 63.3169L49.8404 59.8051Z", "stroke", "#FDB521", "stroke-width", "3.00734", "stroke-miterlimit", "10"], ["d", "M48.4588 60.9524L9.70874 61.2642L9.71402 61.9208L48.4641 61.609L48.4588 60.9524Z", "fill", "#FDB521"], ["d", "M18.4994 58.7849L17.4012 56.8227L18.4676 54.8433L20.6339 54.8263L21.7339 56.7886L20.6658 58.7678L18.4994 58.7849Z", "fill", "#FDB521"], ["d", "M29.4746 58.6951L28.3763 56.7346L29.4427 54.7552L31.609 54.7381L32.7091 56.6987L31.6409 58.6797L29.4746 58.6951Z", "fill", "#FDB521"], ["d", "M40.4495 58.6067L39.3511 56.6462L40.4175 54.6668L42.5839 54.6497L43.684 56.6103L42.6158 58.5896L40.4495 58.6067Z", "fill", "#FDB521"], ["d", "M25.1483 54.9675L25.2442 55.8315L25.5061 55.0026L25.421 55.8687L25.8488 55.1108L25.5852 55.9396L26.1629 55.2879L25.7317 56.0455L26.4317 55.5274L25.8541 56.1775L26.6456 55.8168L25.944 56.3331L26.7951 56.1434L26.0018 56.5039L26.8722 56.4963L26.0213 56.6826L26.875 56.8548L26.0047 56.8607L26.8039 57.2085L25.9505 57.0329L26.6586 57.5385L25.8612 57.1891L26.4503 57.8299L25.7422 57.3244L26.1849 58.0729L25.5975 57.4322L25.8751 58.2562L25.4342 57.506L25.5336 58.3703L25.2578 57.5446L25.1761 58.411L25.0785 57.5468L24.8166 58.3757L24.9035 57.5097L24.4739 58.2675L24.7375 57.4387L24.1615 58.0906L24.5909 57.3345L23.891 57.851L24.4686 57.2009L23.6771 57.5616L24.3787 57.0452L23.5293 57.2351L24.3208 56.8744L23.4504 56.8838L24.3014 56.6957L23.4477 56.5236L24.318 56.5177L23.5204 56.1717L24.3722 56.3455L23.6641 55.8399L24.4615 56.1893L23.8725 55.5467L24.5805 56.054L24.1379 55.3037L24.7251 55.9479L24.4493 55.1222L24.8883 55.874L24.7909 55.0082L25.0649 55.8337L25.1483 54.9675Z", "fill", "#FDB521"], ["d", "M36.2526 54.8772L36.3483 55.7429L36.6103 54.9123L36.5252 55.7784L36.953 55.0205L36.691 55.8511L37.2671 55.1992L36.8376 55.9553L37.536 55.4371L36.9583 56.0871L37.7499 55.7265L37.0499 56.2429L37.8992 56.0548L37.1061 56.4136L37.9765 56.406L37.1256 56.5923L37.9791 56.7662L37.1088 56.7721L37.9082 57.1182L37.0548 56.9426L37.7629 57.4481L36.9672 57.0988L37.5545 57.7413L36.8465 57.234L37.289 57.9843L36.7017 57.3418L36.9793 58.1659L36.5385 57.4157L36.6378 58.28L36.362 57.4543L36.2803 58.3206L36.1827 57.4565L35.9209 58.2854L36.006 57.4193L35.5782 58.1772L35.8418 57.3484L35.2657 58.0003L35.6952 57.2442L34.9951 57.7623L35.5729 57.1106L34.7812 57.4729L35.4829 56.9566L34.6336 57.1448L35.425 56.7858L34.5546 56.7934L35.4056 56.6054L34.552 56.4332L35.4223 56.4273L34.6246 56.0814L35.4764 56.2551L34.7682 55.7513L35.5657 56.099L34.9766 55.4581L35.6847 55.9637L35.242 55.2151L35.8293 55.8576L35.5536 55.0319L35.9926 55.7837L35.8951 54.9178L36.1692 55.7434L36.2526 54.8772Z", "fill", "#FDB521"], ["d", "M5.46069 52.8885C5.46069 52.8885 8.46353 51.5731 11.9053 51.5453C15.3471 51.5174 18.8056 53.1253 22.035 53.1854C25.2644 53.2455 30.4965 50.9645 33.1227 51.0287C35.7489 51.093 41.6217 53.5422 45.1082 53.5154C48.5947 53.4887 51.1892 51.3995 51.5197 51.4828", "stroke", "#FDB521", "stroke-width", "7", "stroke-miterlimit", "10"], ["d", "M49.2128 45.8417L8.05444 46.1729L8.06854 47.9245L49.2269 47.5933L49.2128 45.8417Z", "fill", "#FDB521"], ["d", "M49.1642 39.7101L8.00586 40.0413L8.0182 41.5746L49.1765 41.2434L49.1642 39.7101Z", "fill", "#FDB521"], ["d", "M49.1425 37.0846L7.98413 37.4158L7.98766 37.8541L49.146 37.5229L49.1425 37.0846Z", "fill", "#FDB521"], ["d", "M49.1308 35.5502L7.97241 35.8813L7.9777 36.538L49.136 36.2068L49.1308 35.5502Z", "fill", "#FDB521"], ["d", "M49.1188 34.2374L7.96045 34.5686L7.96398 35.0069L49.1223 34.6758L49.1188 34.2374Z", "fill", "#FDB521"], ["d", "M49.1073 32.7037L7.94897 33.0349L7.9525 33.4732L49.1108 33.1421L49.1073 32.7037Z", "fill", "#FDB521"], ["d", "M49.1323 31.6002L7.87256 31.8271L7.87498 32.2666L49.1347 32.0396L49.1323 31.6002Z", "fill", "#FDB521"], ["d", "M49.0836 29.8593L7.92529 30.1904L7.93058 30.8471L49.0889 30.5159L49.0836 29.8593Z", "fill", "#FDB521"], ["d", "M49.0734 28.5443L7.91504 28.8755L7.92032 29.5321L49.0787 29.201L49.0734 28.5443Z", "fill", "#FDB521"], ["d", "M49.0617 27.0123L7.90332 27.3435L7.9086 28.0001L49.067 27.669L49.0617 27.0123Z", "fill", "#FDB521"], ["d", "M49.1502 38.1779L8.21191 38.5073L8.21895 39.3823L49.1573 39.0529L49.1502 38.1779Z", "fill", "#FDB521"], ["d", "M16.3205 43.8475C16.3217 44.0513 16.2626 44.2509 16.1505 44.4212C16.0384 44.5914 15.8783 44.7246 15.6906 44.804C15.5028 44.8833 15.2958 44.9052 15.0955 44.867C14.8953 44.8288 14.7109 44.732 14.5657 44.5891C14.4204 44.4461 14.3207 44.2633 14.2792 44.0637C14.2378 43.8642 14.2564 43.6568 14.3327 43.4678C14.409 43.2788 14.5396 43.1166 14.708 43.0018C14.8764 42.8869 15.0751 42.8246 15.2789 42.8226C15.4147 42.8212 15.5493 42.8467 15.6752 42.8975C15.8011 42.9484 15.9157 43.0236 16.0125 43.1188C16.1093 43.214 16.1863 43.3274 16.2391 43.4524C16.292 43.5775 16.3196 43.7117 16.3205 43.8475Z", "fill", "#FDB521"], ["d", "M19.9362 43.8189C19.9374 44.0227 19.8783 44.2224 19.7662 44.3926C19.6541 44.5628 19.4941 44.696 19.3063 44.7754C19.1185 44.8547 18.9115 44.8767 18.7113 44.8384C18.5111 44.8002 18.3267 44.7035 18.1814 44.5605C18.0361 44.4175 17.9364 44.2347 17.895 44.0352C17.8535 43.8356 17.8721 43.6282 17.9484 43.4392C18.0247 43.2502 18.1553 43.088 18.3237 42.9732C18.4922 42.8584 18.6908 42.796 18.8946 42.794C19.0304 42.7927 19.1651 42.8181 19.291 42.869C19.4168 42.9198 19.5314 42.995 19.6282 43.0902C19.725 43.1854 19.802 43.2988 19.8548 43.4239C19.9077 43.5489 19.9353 43.6832 19.9362 43.8189Z", "fill", "#FDB521"], ["d", "M23.5504 43.79C23.5517 43.9939 23.4926 44.1936 23.3804 44.3639C23.2682 44.5342 23.1081 44.6674 22.9202 44.7467C22.7324 44.826 22.5252 44.8479 22.325 44.8095C22.1247 44.7712 21.9403 44.6743 21.7951 44.5311C21.6498 44.388 21.5503 44.205 21.509 44.0053C21.4677 43.8057 21.4866 43.5982 21.5631 43.4092C21.6397 43.2202 21.7706 43.0582 21.9392 42.9436C22.1079 42.8289 22.3067 42.7669 22.5106 42.7652C22.6462 42.7641 22.7807 42.7897 22.9064 42.8406C23.0321 42.8916 23.1465 42.9668 23.243 43.062C23.3396 43.1571 23.4165 43.2704 23.4692 43.3954C23.522 43.5203 23.5496 43.6544 23.5504 43.79Z", "fill", "#FDB521"], ["d", "M27.1664 43.7596C27.168 43.9635 27.1091 44.1633 26.9973 44.3337C26.8854 44.5042 26.7255 44.6377 26.5377 44.7173C26.35 44.7969 26.1429 44.8191 25.9426 44.781C25.7423 44.743 25.5577 44.6464 25.4123 44.5035C25.2668 44.3607 25.1669 44.1779 25.1253 43.9782C25.0837 43.7786 25.1022 43.5712 25.1784 43.3821C25.2547 43.193 25.3853 43.0307 25.5537 42.9158C25.7221 42.8008 25.9209 42.7384 26.1247 42.7364C26.2604 42.735 26.3949 42.7605 26.5207 42.8112C26.6465 42.8619 26.761 42.9369 26.8578 43.0319C26.9545 43.127 27.0316 43.2402 27.0845 43.365C27.1375 43.4899 27.1653 43.624 27.1664 43.7596Z", "fill", "#FDB521"], ["d", "M30.7821 43.731C30.7834 43.9348 30.7242 44.1345 30.6121 44.3047C30.5 44.475 30.34 44.6082 30.1522 44.6875C29.9645 44.7669 29.7574 44.7888 29.5572 44.7505C29.357 44.7123 29.1726 44.6156 29.0273 44.4726C28.882 44.3297 28.7824 44.1468 28.7409 43.9473C28.6994 43.7477 28.718 43.5403 28.7944 43.3513C28.8707 43.1623 29.0013 43.0001 29.1697 42.8853C29.3381 42.7705 29.5368 42.7081 29.7406 42.7061C29.8763 42.7048 30.011 42.7303 30.1369 42.7811C30.2628 42.8319 30.3774 42.9071 30.4742 43.0023C30.5709 43.0975 30.6479 43.2109 30.7008 43.336C30.7536 43.461 30.7813 43.5953 30.7821 43.731Z", "fill", "#FDB521"], ["d", "M34.3978 43.7022C34.3991 43.906 34.34 44.1057 34.2279 44.2759C34.1158 44.4461 33.9557 44.5794 33.768 44.6587C33.5802 44.738 33.3732 44.76 33.1729 44.7217C32.9727 44.6835 32.7883 44.5868 32.6431 44.4438C32.4978 44.3008 32.3981 44.118 32.3566 43.9185C32.3152 43.7189 32.3338 43.5115 32.4101 43.3225C32.4864 43.1335 32.617 42.9713 32.7854 42.8565C32.9538 42.7417 33.1525 42.6793 33.3563 42.6773C33.4921 42.676 33.6267 42.7014 33.7526 42.7523C33.8785 42.8031 33.9931 42.8783 34.0899 42.9735C34.1866 43.0687 34.2637 43.1821 34.3165 43.3072C34.3694 43.4322 34.397 43.5665 34.3978 43.7022Z", "fill", "#FDB521"], ["d", "M38.0119 43.6734C38.0131 43.8772 37.954 44.0769 37.8419 44.2471C37.7298 44.4173 37.5697 44.5505 37.382 44.6299C37.1942 44.7092 36.9872 44.7312 36.787 44.6929C36.5867 44.6547 36.4024 44.558 36.2571 44.415C36.1118 44.272 36.0121 44.0892 35.9706 43.8897C35.9292 43.6901 35.9478 43.4827 36.0241 43.2937C36.1004 43.1047 36.231 42.9425 36.3994 42.8277C36.5678 42.7129 36.7665 42.6505 36.9703 42.6485C37.1061 42.6472 37.2408 42.6726 37.3666 42.7235C37.4925 42.7743 37.6071 42.8495 37.7039 42.9447C37.8007 43.0399 37.8777 43.1533 37.9305 43.2783C37.9834 43.4034 38.011 43.5376 38.0119 43.6734Z", "fill", "#FDB521"], ["d", "M41.6278 43.6429C41.6291 43.8467 41.5699 44.0464 41.4578 44.2166C41.3457 44.3868 41.1857 44.52 40.9979 44.5994C40.8102 44.6787 40.6031 44.7007 40.4029 44.6624C40.2027 44.6242 40.0183 44.5275 39.873 44.3845C39.7277 44.2415 39.6281 44.0587 39.5866 43.8591C39.5451 43.6596 39.5637 43.4522 39.6401 43.2632C39.7164 43.0742 39.847 42.912 40.0154 42.7972C40.1838 42.6823 40.3825 42.62 40.5863 42.618C40.722 42.6166 40.8567 42.6421 40.9826 42.693C41.1085 42.7438 41.2231 42.819 41.3199 42.9142C41.4166 43.0094 41.4936 43.1228 41.5465 43.2478C41.5993 43.3729 41.627 43.5071 41.6278 43.6429Z", "fill", "#FDB521"], ["d", "M22.0423 49.0104L22.0991 49.5187L22.2528 49.0325L22.2029 49.5392L22.4537 49.0955L22.3001 49.5816L22.6383 49.1986L22.3856 49.644L22.7962 49.3397L22.4582 49.721L22.9214 49.5097L22.5108 49.8123L23.0089 49.7014L22.544 49.9126L23.0542 49.9076L22.5562 50.0167L23.056 50.1196L22.5459 50.1229L23.0135 50.3253L22.5136 50.2241L22.9303 50.5197L22.4612 50.3155L22.8073 50.691L22.3924 50.3938L22.6517 50.8342L22.3073 50.4572L22.4691 50.9413L22.2115 50.501L22.2684 51.0076L22.1084 50.5236L22.0584 51.032L22.0016 50.5236L21.8497 51.0099L21.8996 50.5032L21.6487 50.947L21.8024 50.4608L21.4642 50.8438L21.7167 50.4002L21.3062 50.7027L21.6443 50.3214L21.181 50.5344L21.5916 50.2302L21.0935 50.341L21.5585 50.1298L21.0465 50.1347L21.5462 50.0257L21.0463 49.9246L21.5564 49.9213L21.0873 49.717L21.5871 49.8199L21.1721 49.5227L21.6395 49.7285L21.2951 49.3515L21.7101 49.6487L21.4508 49.2082L21.795 49.587L21.6333 49.1028L21.891 49.5415L21.8323 49.0347L21.994 49.5189L22.0423 49.0104Z", "fill", "#FDB521"], ["opacity", "0.4", 2, "mix-blend-mode", "multiply"], ["d", "M39.8632 41.5982C39.9374 46.3797 30.0846 45.8133 30.0846 45.8133L30.0675 45.8915C29.5066 45.4539 28.7622 44.977 28.3907 45.1822L28.2138 45.548L30.8445 40.0125C32.2149 40.3988 33.9088 39.5331 34.6383 37.9971C35.4912 36.2037 35.1119 34.3654 33.7548 33.7198C32.3525 33.0541 30.5428 33.9244 29.7177 35.661C29.3283 36.4243 29.1956 37.2929 29.3392 38.1377C29.1525 38.3198 28.9052 38.4265 28.6447 38.4375L28.5845 39.2105C29.385 39.2724 29.994 38.5899 30.061 38.5116L30.1973 38.3481L30.1396 38.148C29.9582 37.5145 30.0575 36.7491 30.4165 35.9902C31.0464 34.6631 32.4225 33.9457 33.4203 34.42C34.378 34.8745 34.5977 36.2753 33.9343 37.6692C33.2708 39.063 31.7303 39.6321 30.8028 39.1898L30.4535 39.0226L27.8947 44.406L25.5099 34.7988L25.4893 34.7183L23.6134 32.6887L23.204 33.1326L23.5076 33.3933L23.5045 33.4414L20.8408 45.3672L21.6598 45.4889L23.3814 33.6143L22.6278 45.6237L23.4895 45.6172L23.3908 33.4685L24.4553 45.4659L25.3046 45.3311L23.4079 33.4179L24.9056 35.0355L27.4505 45.311C27.2922 45.3611 25.9301 45.809 25.3895 46.5252C23.011 46.5734 16.3844 46.358 16.3807 42.4338C16.3807 42.4338 14.0204 36.2957 17.4487 32.8425C16.2966 36.0979 16.3338 40.3292 16.3698 44.8481C16.3824 46.5918 16.5587 48.3304 16.8962 50.0411C18.6189 50.7069 21.1757 51.0474 24.9725 50.5618L24.2471 52.0878L24.9457 52.4205L25.8884 50.4366C26.2867 50.3761 26.6961 50.3061 27.1197 50.2283L27.0764 50.0446C27.1575 50.0821 27.2458 50.1013 27.3352 50.1008C27.4245 50.1003 27.5127 50.0802 27.5933 50.0418C27.684 49.9977 27.7852 49.9508 27.8899 49.9042C28.139 49.9943 28.4099 50.0944 28.665 50.1987L29.0479 51.741L28.6979 51.8252L28.8784 52.5793L28.5022 52.6705L28.6214 53.1725L30.882 52.6292L30.7626 52.1289L29.3386 52.4677L30.3882 52.2185L30.2095 51.4645L29.6846 51.5909L29.4124 50.4691C29.7561 50.481 30.1077 50.185 30.4392 49.7447C34.8456 50.3578 37.7035 49.9547 39.5565 49.187C39.7873 47.6883 39.8965 46.1734 39.8831 44.657C39.8471 40.2725 40.1246 35.9409 39.1617 32.6284", "fill", "#FDB521"], [2, "mix-blend-mode", "soft-light"], ["d", "M29.5573 94.5985L22.5561 94.6639C22.8808 89.6274 25.8366 89.2013 25.8366 89.2013C24.9331 83.1244 23.1364 67.4951 22.0835 58.5508C19.275 55.2226 17.4407 49.9832 17.3927 44.0751C17.343 37.9258 17.2902 32.3051 20.2398 28.9571C20.3624 28.8186 20.4951 28.6842 20.6362 28.5537C20.1094 28.8812 19.6308 29.2805 19.2144 29.7402C16.2613 33.088 16.3159 38.7071 16.3657 44.8547C16.4138 50.761 18.2482 56.0005 21.0568 59.327C22.1143 68.2801 23.8364 82.6609 24.7348 88.7375C24.7348 88.7375 21.8494 90.5031 21.5314 95.5418L28.5275 95.4761L35.523 95.4207C35.511 95.1274 35.4821 94.8351 35.4365 94.5452L29.5573 94.5985Z", "fill", "#FBCF74"], ["d", "M37.7366 17.9945C37.0195 11.778 36.209 6.26176 28.2951 6.32169C20.5255 6.38747 19.7236 11.798 18.8951 18.0234C17.5508 28.186 17.3958 29.3077 25.1739 28.6826C25.0261 28.1329 24.9497 27.5664 24.9467 26.9971C24.9449 26.7834 24.9535 26.5703 24.972 26.3631C23.0482 25.5311 22.1798 23.8249 21.7906 21.6311C21.5373 22.0867 21.1498 22.3804 20.7085 22.3847L20.5644 22.3754C20.531 22.3705 20.4981 22.3626 20.466 22.3518L20.4454 22.3505C20.4211 22.3419 20.3976 22.3311 20.3752 22.3184L20.3586 22.3087C20.3354 22.295 20.3139 22.2786 20.2945 22.2598L20.2768 22.2414C20.259 22.2241 20.2435 22.2045 20.2306 22.1833C20.0462 21.8907 20.2326 21.3498 20.6978 20.9215C19.3617 19.4694 19.418 18.3826 20.6761 18.3725C20.8324 18.3757 20.9865 18.411 21.1286 18.4762C21.2708 18.5414 21.3981 18.635 21.5026 18.7513C20.6018 16.1576 22.0607 12.7669 22.3579 12.1109C22.3336 12.0991 22.3135 12.08 22.3007 12.0562C22.2878 12.0324 22.2827 12.0052 22.2861 11.9783C22.2896 11.9515 22.3014 11.9264 22.3198 11.9067C22.3383 11.8869 22.3625 11.8735 22.3891 11.8683C24.2132 11.5326 26.0632 11.3574 27.9178 11.3445C29.9526 11.3209 31.9847 11.4958 33.9855 11.8666C34.0022 11.8698 34.018 11.8763 34.0322 11.8856C34.0463 11.8949 34.0585 11.907 34.068 11.921C34.0775 11.9351 34.0841 11.9509 34.0875 11.9675C34.0909 11.9841 34.091 12.0012 34.0877 12.0179C34.0836 12.0404 34.0734 12.0613 34.0584 12.0786C34.0433 12.0958 34.0239 12.1086 34.0022 12.1157C34.2693 12.7014 35.6772 15.9789 34.925 18.5883C35.1282 18.3751 35.4074 18.2507 35.7018 18.2422C36.96 18.2321 37.0329 19.3185 35.7218 20.7912C36.1942 21.2127 36.3886 21.7506 36.2094 22.0457C36.1962 22.0672 36.1805 22.087 36.1625 22.1047L36.1457 22.1242L36.084 22.1737L36.0662 22.1828C36.0441 22.1961 36.0209 22.2073 35.9968 22.2163L35.9774 22.2236C35.9451 22.2358 35.9116 22.2446 35.8775 22.2499L35.8535 22.2484C35.8139 22.2537 35.774 22.2569 35.734 22.2579C35.2756 22.2611 34.8703 21.949 34.6103 21.4654C34.202 23.818 33.2306 25.6329 31.0749 26.4465C31.0885 26.6093 31.095 26.7751 31.098 26.9424C31.1027 27.5028 31.0378 28.0616 30.9046 28.606C39.2324 29.341 38.9611 28.4984 37.7366 17.9945Z", "fill", "#005286"], ["id", "mask1_343_15123", "maskUnits", "userSpaceOnUse", "x", "18", "y", "6", "width", "21", "height", "23", 2, "mask-type", "luminance"], ["d", "M37.7366 17.9945C37.0195 11.778 36.209 6.26176 28.2951 6.32169C20.5255 6.38747 19.7236 11.798 18.8951 18.0234C17.5508 28.186 17.3958 29.3077 25.1739 28.6826C25.0261 28.1329 24.9497 27.5664 24.9467 26.9971C24.9449 26.7834 24.9535 26.5703 24.972 26.3631C23.0482 25.5311 22.1798 23.8249 21.7906 21.6311C21.5373 22.0867 21.1498 22.3804 20.7085 22.3847L20.5644 22.3754C20.531 22.3705 20.4981 22.3626 20.466 22.3518L20.4454 22.3505C20.4211 22.3419 20.3976 22.3311 20.3752 22.3184L20.3586 22.3087C20.3354 22.295 20.3139 22.2786 20.2945 22.2598L20.2768 22.2414C20.259 22.2241 20.2435 22.2045 20.2306 22.1833C20.0462 21.8907 20.2326 21.3498 20.6978 20.9215C19.3617 19.4694 19.418 18.3826 20.6761 18.3725C20.8324 18.3757 20.9865 18.411 21.1286 18.4762C21.2708 18.5414 21.3981 18.635 21.5026 18.7513C20.6018 16.1576 22.0607 12.7669 22.3579 12.1109C22.3336 12.0991 22.3135 12.08 22.3007 12.0562C22.2878 12.0324 22.2827 12.0052 22.2861 11.9783C22.2896 11.9515 22.3014 11.9264 22.3198 11.9067C22.3383 11.8869 22.3625 11.8735 22.3891 11.8683C24.2132 11.5326 26.0632 11.3574 27.9178 11.3445C29.9526 11.3209 31.9847 11.4958 33.9855 11.8666C34.0022 11.8698 34.018 11.8763 34.0322 11.8856C34.0463 11.8949 34.0585 11.907 34.068 11.921C34.0775 11.9351 34.0841 11.9509 34.0875 11.9675C34.0909 11.9841 34.091 12.0012 34.0877 12.0179C34.0836 12.0404 34.0734 12.0613 34.0584 12.0786C34.0433 12.0958 34.0239 12.1086 34.0022 12.1157C34.2693 12.7014 35.6772 15.9789 34.925 18.5883C35.1282 18.3751 35.4074 18.2507 35.7018 18.2422C36.96 18.2321 37.0329 19.3185 35.7218 20.7912C36.1942 21.2127 36.3886 21.7506 36.2094 22.0457C36.1962 22.0672 36.1805 22.087 36.1625 22.1047L36.1457 22.1242L36.084 22.1737L36.0662 22.1828C36.0441 22.1961 36.0209 22.2073 35.9968 22.2163L35.9774 22.2236C35.9451 22.2358 35.9116 22.2446 35.8775 22.2499L35.8535 22.2484C35.8139 22.2537 35.774 22.2569 35.734 22.2579C35.2756 22.2611 34.8703 21.949 34.6103 21.4654C34.202 23.818 33.2306 25.6329 31.0749 26.4465C31.0885 26.6093 31.095 26.7751 31.098 26.9424C31.1027 27.5028 31.0378 28.0616 30.9046 28.606C39.2324 29.341 38.9611 28.4984 37.7366 17.9945Z", "fill", "white"], ["mask", "url(#mask1_343_15123)"], ["d", "M36.0188 10.3887C35.84 10.0326 35.6352 9.69005 35.4062 9.36392C33.5102 9.38121 33.181 11.8164 33.181 11.8164L33.9376 11.81C34.2256 10.7089 35.3268 10.4612 36.0188 10.3887Z", "fill", "#0B3659"], ["d", "M31.0993 11.4532C31.0993 11.4532 31.3992 8.43215 33.5212 7.44586L33.3666 6.55738L31.8155 6.56934C30.7757 7.95895 30.1516 9.61514 30.0159 11.3454L31.0993 11.4532Z", "fill", "#0B3659"], ["d", "M27.5472 11.1913L27.0324 5.95076L29.0988 5.93412L28.6231 11.0677L27.5472 11.1913Z", "fill", "#0B3659"], ["d", "M34.1497 13.3275C34.1497 13.3275 36.6854 12.6056 37.5636 12.7707L37.5731 13.9324C37.5731 13.9324 35.3844 13.8412 34.3056 14.1162L34.1497 13.3275Z", "fill", "#0B3659"], ["d", "M39.169 16.0686L31.9265 16.1084L31.9301 16.7667L39.1727 16.7268L39.169 16.0686Z", "fill", "#0B3659"], ["d", "M39.182 18.4831L31.9395 18.5229L31.9455 19.6206L39.188 19.5808L39.182 18.4831Z", "fill", "#0B3659"], ["d", "M39.1625 21.1797L31.9377 21.2378L31.9466 22.3328L39.1713 22.2746L39.1625 21.1797Z", "fill", "#0B3659"], ["d", "M39.1842 24.0259L31.9595 24.084L31.9665 24.9589L39.1912 24.9008L39.1842 24.0259Z", "fill", "#0B3659"], ["d", "M39.2039 26.4341L30.2275 26.5063L30.2363 27.6013L39.2127 27.5291L39.2039 26.4341Z", "fill", "#0B3659"], ["d", "M20.1852 10.5169C20.3588 10.1568 20.5584 9.80982 20.7826 9.47881C22.6784 9.46495 23.0385 11.8946 23.0385 11.8946L22.2819 11.9009C21.9837 10.8086 20.8788 10.5788 20.1852 10.5169Z", "fill", "#0B3659"], ["d", "M25.1206 11.5016C25.1206 11.5016 24.7742 8.48549 22.6359 7.53285L22.776 6.6427L24.3272 6.62902C25.3888 8.00245 26.0394 9.64867 26.2035 11.3768L25.1206 11.5016Z", "fill", "#0B3659"], ["d", "M28.6674 11.1825L29.0988 5.93412L27.0324 5.95076L27.5908 11.0752L28.6674 11.1825Z", "fill", "#0B3659"], ["d", "M22.1302 13.426C22.1302 13.426 19.8281 12.7419 18.7347 12.9228L18.7442 14.0845C18.7442 14.0845 20.9173 13.9628 22.0082 14.2226L22.1302 13.426Z", "fill", "#0B3659"], ["d", "M24.4515 16.0454L17.4451 16.1018L17.4504 16.7584L24.4568 16.7021L24.4515 16.0454Z", "fill", "#0B3659"], ["d", "M24.4717 18.4519L17.4653 18.5083L17.4741 19.6033L24.4805 19.5469L24.4717 18.4519Z", "fill", "#0B3659"], ["d", "M24.4912 21.4211L17.4692 21.4597L17.4753 22.5574L24.4972 22.5188L24.4912 21.4211Z", "fill", "#0B3659"], ["d", "M24.5169 24.145L17.5105 24.2014L17.5175 25.0764L24.5239 25.02L24.5169 24.145Z", "fill", "#0B3659"], ["d", "M26.0683 26.5402L17.5303 26.6089L17.5391 27.7039L26.0771 27.6352L26.0683 26.5402Z", "fill", "#0B3659"], ["opacity", "0.8", 2, "mix-blend-mode", "multiply"], ["d", "M36.5115 19.6571C36.3072 20.0715 36.0435 20.4537 35.7286 20.7917C36.201 21.2132 36.3954 21.7511 36.2162 22.0462C36.203 22.0677 36.1873 22.0875 36.1693 22.1052L36.1525 22.1248L36.0908 22.1742L36.073 22.1834C36.0509 22.1966 36.0277 22.2078 36.0036 22.2168L35.9842 22.2242C35.9519 22.2363 35.9184 22.2451 35.8843 22.2505L35.8603 22.2489C35.8207 22.2543 35.7808 22.2575 35.7408 22.2584C35.2824 22.2616 34.8771 21.9495 34.6171 21.466C34.2088 23.8185 33.2374 25.6335 31.0817 26.447C31.0953 26.6098 31.1018 26.7756 31.1048 26.9429C31.1096 27.5033 31.0446 28.0621 30.9114 28.6065C31.254 28.6372 31.5727 28.6629 31.8847 28.6865C31.8917 28.5784 31.8988 28.4686 31.8904 28.3578C31.8894 28.1855 31.8809 28.0248 31.8672 27.862C34.0231 27.0467 34.9944 25.2334 35.4028 22.8792C35.6628 23.3627 36.0697 23.6766 36.5265 23.6716C36.5671 23.6714 36.6076 23.6683 36.6477 23.6622L36.6717 23.6638C36.7049 23.6579 36.7377 23.6497 36.7698 23.6391L36.7892 23.6317C36.8134 23.6221 36.8366 23.6104 36.8586 23.5966L36.8765 23.5874C36.8985 23.5729 36.9192 23.5563 36.9382 23.538L36.9567 23.5185C36.9736 23.5003 36.9887 23.4805 37.0018 23.4594C37.1811 23.1643 36.9866 22.6264 36.5159 22.2068C37.8198 20.7388 37.7449 19.6557 36.5115 19.6571Z", "fill", "#538FA8"], ["d", "M20.6982 20.9133C20.6336 20.8454 20.5743 20.7778 20.5183 20.7104C20.5353 20.8124 20.5629 20.9124 20.6007 21.0086C20.6314 20.9865 20.6634 20.9455 20.6982 20.9133Z", "fill", "#538FA8"], ["d", "M24.9607 27.3411C24.9543 27.227 24.9477 27.1146 24.9468 26.9957C24.9451 26.782 24.9536 26.5689 24.9722 26.3617C24.2258 26.0469 23.5743 25.543 23.082 24.8997C23.4397 25.8887 24.0963 26.7419 24.9607 27.3411Z", "fill", "#538FA8"], ["d", "M21.7905 21.6313C21.6791 21.8389 21.5247 22.0204 21.3376 22.1636C21.3842 22.2166 21.4322 22.2731 21.4838 22.3281C21.0187 22.7546 20.8322 23.2972 21.0167 23.5882C21.0306 23.6092 21.046 23.6292 21.0628 23.648L21.0823 23.6665C21.102 23.6841 21.1228 23.7004 21.1446 23.7153L21.1617 23.7164C21.1847 23.7297 21.2087 23.741 21.2336 23.7503L21.2525 23.7515C21.2846 23.7621 21.3175 23.77 21.3509 23.7751L21.3749 23.7766C21.4153 23.7818 21.456 23.7845 21.4967 23.7845C21.6444 23.7798 21.7898 23.746 21.9244 23.6849C22.059 23.6238 22.1802 23.5367 22.281 23.4285C22.0597 22.8467 21.8955 22.2448 21.7905 21.6313Z", "fill", "#538FA8"], ["d", "M34.7457 13.4074L34.4885 13.3616C34.9382 14.6963 35.4382 16.799 34.9232 18.5883C35.1264 18.3751 35.4056 18.2507 35.7 18.2422C35.7758 18.242 35.8514 18.2468 35.9265 18.2568C35.9023 15.8264 34.7419 13.4399 34.7419 13.4399L34.755 13.5303C34.74 13.4949 34.7248 13.4647 34.7126 13.4398L34.7457 13.4074Z", "fill", "#538FA8"], ["d", "M37.5279 33.2827C37.5595 37.1208 33.4601 40.2672 28.3639 40.3073C23.2677 40.3473 19.1098 37.2698 19.0869 33.4304C19.064 29.591 19.8954 26.4734 28.2508 26.4058C36.753 26.3321 37.4895 29.4423 37.5279 33.2827Z", "fill", "#C68A2B"], ["d", "M37.5187 33.077C37.5489 36.8032 33.4435 39.8561 28.351 39.893C23.2584 39.9298 19.1064 36.9474 19.0762 33.2212C19.046 29.4951 19.8871 26.4677 28.2422 26.4052C36.7529 26.332 37.4885 29.3509 37.5187 33.077Z", "fill", "#F8B518"], ["d", "M36.9875 32.9515C37.016 36.4639 33.1475 39.3427 28.3477 39.3812C23.5479 39.4197 19.6336 36.5973 19.6046 33.0934C19.5755 29.5896 20.3682 26.7261 28.2444 26.6637C36.2671 26.5987 36.9586 29.4459 36.9875 32.9515Z", "stroke", "#DEA026", "stroke-width", "2", "stroke-miterlimit", "10"], ["d", "M36.5731 32.5682C36.6003 35.9134 32.9078 38.6554 28.3422 38.6935C23.7767 38.7316 20.0412 36.0482 20.0123 32.7028C19.9834 29.3574 20.7478 26.6385 28.2432 26.5775C35.8868 26.5156 36.5459 29.2229 36.5731 32.5682Z", "fill", "#B27E2B"], ["d", "M35.5669 31.9298C35.5908 34.8718 32.3519 37.283 28.3291 37.3199C24.3062 37.3568 21.0291 34.9923 21.0067 32.0522C20.9844 29.1121 21.6468 26.7208 28.2445 26.6621C34.9642 26.6096 35.5446 28.9897 35.5669 31.9298Z", "fill", "#F8B518"], ["d", "M35.106 31.676C35.1281 34.4335 32.0921 36.6907 28.3245 36.7217C24.557 36.7527 21.487 34.5411 21.4648 31.787C21.4425 29.0329 22.0659 26.7907 28.2445 26.7412C34.5403 26.6906 35.0839 28.9202 35.106 31.676Z", "stroke", "#DEA026", "stroke-width", "2", "stroke-miterlimit", "10"], ["d", "M34.6401 31.4221C34.6605 33.99 31.8324 36.0952 28.32 36.1237C24.8076 36.1522 21.9482 34.0937 21.9278 31.524C21.9075 28.9544 22.4863 26.8695 28.2462 26.8223C34.1128 26.775 34.6197 28.8524 34.6401 31.4221Z", "fill", "#B27E2B"], ["d", "M33.7738 30.9115C33.7925 33.1331 31.3463 34.9529 28.3112 34.9777C25.2762 35.0025 22.802 33.222 22.7831 31.0038C22.7642 28.7857 23.2665 26.9784 28.2456 26.9394C33.3197 26.8945 33.7568 28.6917 33.7738 30.9115Z", "fill", "#F8B518"], ["d", "M32.6571 30.9205C32.6721 32.6906 30.727 34.1396 28.3055 34.1591C25.884 34.1787 23.9169 32.7617 23.9018 30.9916C23.8868 29.2216 24.2809 27.7846 28.2534 27.753C32.2949 27.7207 32.6436 29.1523 32.6571 30.9205Z", "stroke", "#DEA026", "stroke-width", "2", "stroke-miterlimit", "10"], ["d", "M32.4723 30.0181C32.4869 31.7157 30.6177 33.1076 28.2962 33.1268C25.9747 33.1459 24.085 31.7838 24.0704 30.0861C24.0558 28.3885 24.441 27.0094 28.2464 26.9792C32.1242 26.9484 32.4595 28.3205 32.4723 30.0181Z", "fill", "#B27E2B"], ["d", "M31.5027 29.5094C31.5132 30.8692 30.0167 31.9837 28.1589 31.9983C26.301 32.0129 24.7833 30.9194 24.7759 29.5649C24.7685 28.2105 25.0708 27.1017 28.1179 27.076C31.2235 27.0523 31.4852 28.1509 31.5027 29.5094Z", "fill", "#F8B518"], ["d", "M33.9544 11.8939L33.9675 11.9843C33.9553 11.9533 33.9412 11.923 33.9251 11.8937L33.958 11.8649C31.9661 11.4968 29.9432 11.3225 27.9177 11.3445C26.072 11.3537 24.2306 11.5231 22.4142 11.851C22.4054 11.8666 22.3975 11.8828 22.3904 11.8994C22.177 12.3507 20.5481 15.9475 21.5194 18.6491L22.0998 14.2423C24.0244 13.8695 25.9797 13.6778 27.9401 13.6697C30.0664 13.6456 32.1896 13.8403 34.2761 14.2505L34.852 18.6767C35.8442 15.7658 33.9544 11.8939 33.9544 11.8939Z", "fill", "#FFC841"], ["d", "M33.9601 11.9942L33.9343 11.9926C31.9477 11.6239 29.9299 11.45 27.9096 11.4732C26.0712 11.4821 24.2371 11.6521 22.4283 11.9811C22.3948 11.9873 22.3602 11.98 22.3321 11.9607C22.3039 11.9415 22.2846 11.9119 22.2782 11.8784C22.272 11.8444 22.2796 11.8094 22.2992 11.781C22.3187 11.7525 22.3488 11.733 22.3827 11.7267C24.2063 11.3965 26.0554 11.2276 27.9085 11.2217C29.9427 11.1966 31.9744 11.3709 33.9746 11.7419C34.0087 11.7441 34.0406 11.7598 34.0632 11.7855C34.0857 11.8112 34.0972 11.8448 34.095 11.8789C34.0928 11.913 34.0771 11.9449 34.0514 11.9674C34.0257 11.99 33.9921 12.0015 33.958 11.9993L33.9601 11.9942Z", "fill", "#E89524"], ["d", "M22.0927 20.2328C22.1021 21.3428 21.4839 22.2486 20.7083 22.2554C19.9327 22.2623 20.0242 21.4035 20.6964 20.7836C19.362 19.3316 19.4166 18.2447 20.6764 18.2346C21.4451 18.2274 22.0764 19.1225 22.0927 20.2328Z", "fill", "#EFA41F"], [2, "mix-blend-mode", "multiply"], ["d", "M21.4152 18.5304C21.7798 18.9734 21.9741 19.532 21.9631 20.1057C21.9707 21.2155 21.3525 22.1213 20.5787 22.1265C20.4569 22.1322 20.336 22.1042 20.2291 22.0454C20.2845 22.118 20.3579 22.1749 20.442 22.2105C20.5261 22.2462 20.618 22.2593 20.7087 22.2486C21.4843 22.2418 22.1025 21.3359 22.0931 20.226C22.0875 19.5108 21.8163 18.8818 21.4152 18.5304Z", "fill", "#E6D5C0"], ["d", "M21.663 19.9228C21.6242 19.8587 21.5797 19.7981 21.53 19.742C21.4803 19.6843 21.4262 19.6307 21.3681 19.5817C21.3344 19.554 21.2993 19.5281 21.2628 19.5043C21.2265 19.4795 21.1865 19.4597 21.1483 19.4366C21.1073 19.4181 21.0652 19.4022 21.0222 19.3888C20.9808 19.3754 20.938 19.3668 20.8947 19.3634L20.8329 19.3594L20.7746 19.3557C20.7372 19.3548 20.6999 19.3587 20.6636 19.3674C20.6303 19.3756 20.599 19.3805 20.5726 19.3891L20.5064 19.4279L20.5723 19.3943C20.5989 19.3822 20.6303 19.3756 20.6638 19.364C20.6998 19.3509 20.7374 19.3429 20.7756 19.3402L20.8381 19.3322L20.9033 19.3364C20.9492 19.3342 20.9953 19.3372 21.0405 19.3452C21.0871 19.3551 21.1329 19.3684 21.1775 19.3851C21.221 19.4051 21.2664 19.4218 21.308 19.4452C21.3484 19.4675 21.3876 19.4919 21.4256 19.5182C21.4928 19.5648 21.5563 19.6167 21.6154 19.6734C21.6732 19.7303 21.7269 19.7913 21.7759 19.856L21.663 19.9228Z", "fill", "#C8812A"], ["d", "M21.5707 19.7256L21.5276 19.7538C21.4903 19.7806 21.4546 19.8094 21.4204 19.8399C21.3968 19.8591 21.3763 19.8819 21.3525 19.9045C21.3291 19.9288 21.3078 19.9551 21.2889 19.983L21.2584 20.0276L21.2364 20.0761C21.2281 20.092 21.2223 20.1091 21.2193 20.1267C21.2147 20.144 21.2135 20.1621 21.2159 20.1799C21.2146 20.2152 21.2212 20.2503 21.2351 20.2827C21.2531 20.3138 21.2743 20.3429 21.2984 20.3695C21.3262 20.392 21.3504 20.4176 21.3785 20.4367L21.4615 20.4851C21.4848 20.4993 21.5094 20.5112 21.535 20.5208L21.5937 20.5453L21.6439 20.5675L21.5916 20.5503L21.5308 20.5326C21.5041 20.5256 21.4781 20.5158 21.4534 20.5035L21.3631 20.4615C21.3309 20.4427 21.3 20.4217 21.2707 20.3987C21.2402 20.3712 21.2128 20.3406 21.1887 20.3073C21.1669 20.2684 21.1538 20.2253 21.1504 20.1808C21.1484 20.159 21.1498 20.137 21.1546 20.1156C21.1566 20.0936 21.1615 20.0719 21.1691 20.0511L21.1902 19.9905L21.2195 19.9372C21.2378 19.9036 21.2589 19.8715 21.2825 19.8414C21.305 19.8135 21.3257 19.7856 21.3478 19.7629C21.37 19.7402 21.4306 19.6821 21.4562 19.6579L21.5018 19.6195L21.5707 19.7256Z", "fill", "#C8812A"], ["d", "M21.0188 21.6056C20.9843 21.6405 20.9407 21.6651 20.8929 21.6767C20.8451 21.6883 20.7951 21.6863 20.7484 21.671C20.7017 21.6557 20.6601 21.6278 20.6284 21.5902C20.5967 21.5527 20.5761 21.5071 20.5688 21.4585C20.5616 21.4099 20.568 21.3602 20.5874 21.315C20.6067 21.2699 20.6383 21.231 20.6785 21.2027C20.7187 21.1745 20.766 21.158 20.8151 21.1551C20.8641 21.1522 20.913 21.1631 20.9563 21.1864C21.0192 21.2344 21.0609 21.305 21.0726 21.3833C21.0842 21.4615 21.065 21.5413 21.0188 21.6056Z", "fill", "#7B5020"], ["d", "M34.3136 20.1337C34.3229 21.2454 34.956 22.1389 35.735 22.134C36.5139 22.1291 36.4056 21.2711 35.723 20.6639C37.0336 19.1981 36.9612 18.103 35.7014 18.1131C34.9242 18.1181 34.3128 19.0244 34.3136 20.1337Z", "fill", "#EFA41F"], ["d", "M34.9652 18.4204C34.6078 18.8692 34.4226 19.4309 34.4428 20.0042C34.4504 21.114 35.0852 22.0093 35.8642 22.0027C35.9866 22.0075 36.108 21.9777 36.2143 21.9168C36.1607 21.9928 36.0876 22.053 36.0027 22.0908C35.9178 22.1287 35.8242 22.1429 35.7318 22.132C34.9564 22.1371 34.3232 21.2436 34.3105 20.1317C34.3087 19.4116 34.5679 18.7841 34.9652 18.4204Z", "fill", "#E6D5C0"], ["d", "M34.6299 19.746C34.6775 19.6808 34.7304 19.6196 34.7881 19.5633C34.8451 19.5055 34.9061 19.4518 34.9707 19.4028C35.0069 19.3758 35.048 19.3526 35.0876 19.3276C35.1271 19.3026 35.173 19.2849 35.2173 19.2654C35.2616 19.2475 35.3075 19.2338 35.3543 19.2242C35.3987 19.213 35.4442 19.2067 35.4899 19.2054L35.5551 19.2096L35.6186 19.2137C35.6562 19.2153 35.6935 19.2223 35.7292 19.2346C35.7635 19.2368 35.7952 19.2527 35.8204 19.2629L35.8872 19.2948L35.9457 19.3227L35.8852 19.2998L35.8162 19.2747C35.7904 19.273 35.7584 19.2623 35.7245 19.2533C35.6888 19.2474 35.6526 19.2451 35.6165 19.2463L35.5564 19.2424L35.4939 19.2505C35.4505 19.2561 35.4077 19.266 35.3662 19.2801C35.3242 19.2942 35.2829 19.3105 35.2425 19.329C35.2031 19.3523 35.1639 19.3722 35.1278 19.3974C35.0918 19.4226 35.0573 19.4497 35.0262 19.477C34.9676 19.5261 34.9134 19.5802 34.8642 19.6388C34.8159 19.6952 34.7717 19.7552 34.7321 19.818L34.6299 19.746Z", "fill", "#C8812A"], ["d", "M34.8999 19.5117L34.9459 19.5474C34.9844 19.58 35.0213 19.6146 35.0563 19.651C35.079 19.6731 35.0997 19.7003 35.1237 19.7277C35.1471 19.7582 35.1686 19.7901 35.1882 19.8231L35.2175 19.8767L35.2412 19.9368C35.2482 19.9571 35.2526 19.9782 35.2543 19.9996C35.258 20.022 35.2565 20.0449 35.25 20.0665C35.2469 20.1108 35.2347 20.154 35.2143 20.1934C35.1906 20.2274 35.1632 20.2586 35.1325 20.2863C35.1036 20.3096 35.0734 20.3312 35.0422 20.3512L34.9533 20.3937C34.9283 20.4057 34.9023 20.4156 34.8756 20.4231L34.8158 20.4434L34.763 20.4606L34.8144 20.4381L34.8711 20.4125C34.8967 20.403 34.9212 20.3907 34.9441 20.3758L35.0266 20.326C35.0536 20.3071 35.0778 20.2794 35.1051 20.257C35.129 20.2306 35.1495 20.2013 35.1659 20.1696C35.1803 20.137 35.1867 20.1014 35.1846 20.0658C35.1868 20.0481 35.1844 20.0301 35.1776 20.0136C35.1743 19.9961 35.169 19.9791 35.162 19.9627L35.1375 19.9146L35.1076 19.8713C35.0876 19.8437 35.0657 19.8176 35.042 19.793C35.0176 19.7708 34.9966 19.7488 34.9737 19.7301C34.9388 19.6996 34.9021 19.6714 34.8638 19.6455L34.8208 19.6168L34.8999 19.5117Z", "fill", "#C8812A"], ["d", "M35.4096 21.4894C35.4448 21.5235 35.4888 21.5472 35.5366 21.5578C35.5845 21.5684 35.6344 21.5655 35.6807 21.5495C35.727 21.5334 35.7679 21.5048 35.7989 21.4668C35.83 21.4289 35.8498 21.3831 35.8563 21.3345C35.8628 21.2859 35.8557 21.2365 35.8358 21.1917C35.8158 21.1469 35.7839 21.1085 35.7434 21.0809C35.703 21.0532 35.6556 21.0373 35.6066 21.0349C35.5577 21.0326 35.509 21.0439 35.4661 21.0675C35.4042 21.117 35.3637 21.1885 35.3532 21.2671C35.3427 21.3457 35.3629 21.4253 35.4096 21.4894Z", "fill", "#7B5020"], ["d", "M31.0953 26.9854C31.1164 29.624 29.753 31.7737 28.0607 31.7852C26.3684 31.7967 24.9689 29.6721 24.9478 27.0335C24.9267 24.3949 26.2899 22.2469 27.9823 22.2337C29.6747 22.2205 31.0742 24.3468 31.0953 26.9854Z", "fill", "#B27E2B"], ["d", "M31.094 26.8182C31.1141 29.3655 29.7625 31.4401 28.0579 31.4543C26.3534 31.4684 24.9665 29.4152 24.9464 26.868C24.9263 24.3207 26.2778 22.2478 27.9819 22.2405C29.686 22.2332 31.0738 24.2727 31.094 26.8182Z", "fill", "#FFC841"], ["d", "M30.8651 26.8136C30.8855 29.1697 29.6266 31.0884 28.0542 31.1111C26.4817 31.1337 25.194 29.2248 25.1754 26.8688C25.1567 24.5129 26.414 22.5923 27.9858 22.58C29.5576 22.5676 30.846 24.4645 30.8651 26.8136Z", "fill", "#032F4D"], ["d", "M30.606 26.8228C30.6229 28.9651 29.4785 30.712 28.0516 30.7217C26.6246 30.7313 25.451 29.0037 25.4339 26.8649C25.4167 24.7261 26.5597 22.9756 27.9883 22.966C29.4169 22.9565 30.5891 24.6806 30.606 26.8228Z", "fill", "#FFC841"], ["d", "M30.2909 26.825C30.3057 28.7053 29.3008 30.2391 28.0479 30.2479C26.795 30.2567 25.7626 28.7431 25.7495 26.863C25.7363 24.9828 26.738 23.4471 27.9993 23.4406C29.2606 23.4341 30.276 24.9448 30.2909 26.825Z", "fill", "#EFA41F"], ["d", "M27.9991 23.4406C26.7445 23.4493 25.7413 24.9832 25.7561 26.8634C25.771 28.7437 26.7999 30.2587 28.0546 30.2483C28.3074 30.2456 28.556 30.1825 28.7796 30.0643C26.5583 30.2656 26.4206 27.2439 26.4206 27.2439C29.0239 27.584 30.279 26.9001 30.2959 26.8771C30.3129 26.8541 30.2982 26.8428 30.2993 26.8256C30.2758 24.9448 29.2465 23.4366 27.9991 23.4406Z", "fill", "#E6D5C0"], ["d", "M22.0281 14.2601C21.6369 15.1912 21.4516 16.1958 21.4851 17.2052C21.5282 22.5479 22.166 26.842 28.2188 26.793C34.132 26.7454 34.914 22.4446 34.873 17.0968C34.888 16.1183 34.692 15.148 34.2985 14.252C32.2036 13.8389 30.0717 13.6437 27.9367 13.6696C25.9529 13.6797 23.9746 13.8774 22.0281 14.2601Z", "fill", "#FDB521"], ["d", "M28.214 26.1467C22.3697 26.1937 21.5783 22.1979 21.4867 17.1001C21.4846 17.1327 21.4826 17.1636 21.4804 17.1979C21.5235 22.5406 22.1613 26.8348 28.2141 26.7858C34.1273 26.7381 34.9093 22.4373 34.8683 17.0896C34.8707 17.0518 34.8645 17.0135 34.8635 16.9756C34.8517 22.0753 33.929 26.1 28.214 26.1467Z", "fill", "#E59C25"], ["d", "M26.0006 22.3798L30.0025 22.3467C30.0025 22.3467 28.7683 21.4506 27.9965 21.7471C27.2837 21.7589 26.59 21.9788 26.0006 22.3798Z", "fill", "#E09A26"], ["d", "M26.0005 22.3797C26.0005 22.3797 26.0815 23.2083 28.0148 23.1986C29.9482 23.1889 30.0089 22.3539 30.0089 22.3539L26.0005 22.3797Z", "fill", "#ECA027"], ["d", "M28.0128 23.2313C26.7201 23.2427 26.2235 22.9041 26.0342 22.661C26.1351 22.8863 26.5251 23.3817 28.0061 23.3618C29.385 23.3491 29.8158 22.9186 29.9451 22.6772C29.7401 22.9172 29.233 23.2221 28.0128 23.2313Z", "fill", "#DA8B28"], ["d", "M26.0004 22.3797L29.7766 22.3751C29.6498 22.2084 29.4856 22.0739 29.2972 21.9825C29.2972 21.9825 29.7897 22.3588 30.0023 22.3466L26.0004 22.3797Z", "fill", "#DA8B28"], ["opacity", "0.6", 2, "mix-blend-mode", "soft-light"], ["d", "M25.0377 20.1058C25.0414 20.4505 24.5607 20.7451 23.9627 20.7496C23.3647 20.7541 22.8832 20.4733 22.8817 20.1235C22.8801 19.7737 23.3569 19.4858 23.9566 19.4814C24.5564 19.477 25.0362 19.756 25.0377 20.1058Z", "fill", "#E6D5C0"], ["d", "M33.3017 20.0392C33.3053 20.384 32.8247 20.6786 32.2266 20.6831C31.6286 20.6876 31.1472 20.4068 31.1439 20.0569C31.1406 19.707 31.6209 19.4175 32.2189 19.413C32.817 19.4085 33.2984 19.6893 33.3017 20.0392Z", "fill", "#E6D5C0"], ["d", "M26.7975 24.8463C26.8258 24.8229 26.856 24.8018 26.8877 24.7832C26.968 24.7303 27.0528 24.6845 27.1411 24.6462C27.267 24.5903 27.3979 24.5463 27.532 24.5146C27.6051 24.5021 27.6806 24.4812 27.7602 24.4742L27.8799 24.4613L28.0008 24.457C28.0811 24.4579 28.1612 24.4631 28.2409 24.4725C28.3184 24.4797 28.3953 24.4921 28.4711 24.5097C28.5423 24.5237 28.6125 24.5426 28.681 24.5663C28.7432 24.5852 28.8039 24.6087 28.8626 24.6366C28.9129 24.6577 28.9619 24.6815 29.0095 24.7081L29.1156 24.7735L29.2083 24.8312C29.2083 24.8312 29.1694 24.82 29.1055 24.7953L28.9895 24.7516C28.9459 24.7333 28.8913 24.7246 28.8357 24.7055C28.7762 24.6868 28.7156 24.6714 28.6544 24.6594C28.5892 24.6552 28.522 24.6284 28.4502 24.6204C28.3784 24.6123 28.3051 24.599 28.2306 24.6062C28.1561 24.6135 28.0779 24.5964 28.0025 24.5915L27.8869 24.5944L27.7725 24.6042C27.6988 24.5995 27.6249 24.6223 27.5537 24.6315C27.4825 24.6407 27.4126 24.6568 27.3478 24.6733C27.283 24.6898 27.2235 24.7032 27.1725 24.7206C27.0601 24.7529 26.9668 24.7848 26.9031 24.81L26.7975 24.8463Z", "fill", "#CB842A"], ["d", "M26.7623 20.3979L26.869 20.4254C26.9369 20.4419 27.0387 20.4657 27.1458 20.4881C27.2018 20.5003 27.265 20.5095 27.328 20.5205C27.391 20.5314 27.4613 20.5377 27.5311 20.5491C27.601 20.5605 27.6752 20.5584 27.7473 20.563L27.8588 20.5702L27.9708 20.5688C28.0463 20.5737 28.1193 20.5646 28.1935 20.5625C28.2677 20.5604 28.3374 20.5477 28.4084 20.5419C28.4794 20.5362 28.5443 20.5179 28.6085 20.51C28.6728 20.5021 28.7343 20.4837 28.7833 20.4713C28.8323 20.459 28.8932 20.4491 28.939 20.4349C28.9847 20.4206 29.025 20.4094 29.0583 20.4012C29.1249 20.3831 29.1667 20.3755 29.1667 20.3755L29.0812 20.4458L28.9796 20.5253C28.9339 20.5566 28.886 20.5846 28.8364 20.6091C28.78 20.6431 28.7205 20.6715 28.6587 20.6941C28.5901 20.723 28.5195 20.7467 28.4474 20.7649C28.37 20.7854 28.2913 20.8011 28.2118 20.8117C28.1305 20.823 28.0484 20.828 27.9663 20.8269L27.841 20.8188L27.7192 20.811C27.6407 20.8007 27.5629 20.7859 27.4861 20.7667C27.3498 20.7336 27.2177 20.6852 27.0923 20.6224C27.0038 20.5793 26.92 20.5271 26.8423 20.4668C26.8141 20.4456 26.7874 20.4225 26.7623 20.3979Z", "fill", "#CB842A"], ["d", "M27.9797 24.8932C28.0108 25.0244 27.7744 24.9781 27.4821 25.0489C27.1899 25.1196 26.9506 25.2782 26.9246 25.1473C26.8986 25.0164 27.1037 24.8539 27.3942 24.7831C27.6847 24.7123 27.9468 24.7619 27.9797 24.8932Z", "fill", "#E6D5C0"], ["d", "M26.8071 20.2905C27.1925 20.4004 27.592 20.4523 27.9926 20.4445L27.9625 16.851C27.9625 16.851 26.8151 19.7657 26.8071 20.2905Z", "fill", "#E6D5C0"], ["d", "M23.1345 17.725C23.1345 17.725 24.4029 18.7042 26.3236 17.6361C26.3236 17.6361 25.8994 16.8146 24.6872 16.6469C24.0424 16.4141 23.5438 17.1209 23.3056 17.5035C23.256 17.5828 23.1987 17.657 23.1345 17.725Z", "fill", "#FEC25B"], ["d", "M26.2795 17.6795L26.2527 17.6399C26.2338 17.6128 26.2052 17.5748 26.1653 17.5257C26.0544 17.3902 25.9296 17.2667 25.7929 17.1572C25.7493 17.1218 25.7037 17.0889 25.6563 17.0588C25.607 17.0241 25.5555 16.9926 25.5022 16.9645C25.3893 16.8997 25.2705 16.8459 25.1473 16.8038C25.0155 16.7567 24.8791 16.7237 24.7403 16.7052C24.6691 16.6963 24.5975 16.6917 24.5259 16.6914L24.4727 16.688L24.4161 16.6843L24.3037 16.6908C24.2679 16.6906 24.2322 16.6952 24.1977 16.7047L24.0964 16.7257L23.9975 16.7641L23.948 16.7833L23.905 16.8098C23.7859 16.8817 23.6839 16.9786 23.6059 17.0937C23.5229 17.2055 23.4566 17.3253 23.3848 17.424C23.3212 17.5298 23.243 17.6262 23.1527 17.7105C23.0778 17.7837 22.9899 17.8423 22.8935 17.8832C22.8552 17.9029 22.8143 17.9171 22.772 17.9254L22.665 17.9546L22.4586 17.9758L22.6639 17.9442L22.7661 17.9095C22.807 17.8991 22.8463 17.883 22.8828 17.8619C22.9735 17.8169 23.0556 17.7563 23.1252 17.6829C23.2069 17.5954 23.2774 17.4981 23.3351 17.3932C23.3991 17.2819 23.4587 17.16 23.5302 17.0389C23.6085 16.9092 23.7145 16.7984 23.8405 16.7144L23.8893 16.6796L23.9425 16.6555C23.9797 16.6389 24.0137 16.6205 24.0524 16.6075C24.1285 16.5839 24.2062 16.5659 24.285 16.5536L24.3977 16.5419L24.4526 16.5454L24.516 16.5495C24.5932 16.5545 24.6695 16.5473 24.7459 16.5643C24.8958 16.5767 25.0441 16.6041 25.1885 16.6463C25.3239 16.6853 25.4555 16.7364 25.5817 16.7991C25.6435 16.8289 25.7001 16.8601 25.748 16.8925C25.7958 16.9249 25.8539 16.9596 25.9018 16.992C26.0585 17.1 26.2029 17.2248 26.3325 17.3643C26.3792 17.4155 26.4144 17.4574 26.4383 17.4865L26.4748 17.5353L26.2795 17.6795Z", "fill", "#46311C"], ["d", "M26.4847 17.5429L26.3585 17.6295L26.2112 17.7234C26.1483 17.766 26.082 17.8032 26.0128 17.8346C25.9365 17.8693 25.8561 17.9141 25.7676 17.9515C25.6791 17.9888 25.5822 18.0222 25.4836 18.0554C25.3849 18.0887 25.275 18.1109 25.1684 18.135C25.0617 18.1592 24.9444 18.2153 24.8317 18.227C24.719 18.2387 24.604 18.2847 24.4925 18.2775L24.321 18.2664C24.2678 18.263 24.2182 18.2047 24.1652 18.1978C24.0647 18.1747 23.966 18.1447 23.8696 18.1081C23.7785 18.0782 23.6913 18.0415 23.6141 18.009C23.4901 17.9519 23.37 17.8866 23.2546 17.8136C23.2113 17.7864 23.1701 17.7561 23.1313 17.7229C23.1313 17.7229 23.1796 17.7484 23.2666 17.7885C23.3101 17.8085 23.3638 17.8309 23.4346 17.8544C23.5054 17.878 23.5677 17.9009 23.6471 17.925C23.7265 17.9491 23.8165 17.9686 23.9012 17.9913C23.9859 18.014 24.0901 18.0276 24.1912 18.0359C24.2426 18.0392 24.2924 18.0424 24.3456 18.0458L24.5034 18.056C24.6109 18.0597 24.7186 18.0574 24.8259 18.0492C24.9334 18.0389 25.0395 18.0234 25.1454 18.0095L25.4529 17.9432C25.5497 17.9116 25.6444 17.885 25.7339 17.8597C25.8234 17.8345 25.9103 17.7953 25.9811 17.7654C26.052 17.7355 26.1276 17.7111 26.1883 17.6789L26.3465 17.6029L26.4847 17.5429Z", "fill", "#46311C"], ["opacity", "0.6", "d", "M26.2326 17.8454L26.1231 17.9142L25.9975 17.9922C25.9405 18.0262 25.881 18.0557 25.8195 18.0806C25.7538 18.1109 25.686 18.1478 25.6101 18.1757L25.3686 18.2617L25.1025 18.3273C25.0104 18.3403 24.9164 18.3549 24.8211 18.3642C24.7257 18.3736 24.6308 18.3761 24.5383 18.3684C24.4465 18.3686 24.3548 18.3627 24.2638 18.3507C24.1791 18.3386 24.095 18.3216 24.0122 18.3C23.9363 18.2745 23.86 18.2558 23.7946 18.2274C23.6461 18.1743 23.5059 18.1003 23.3782 18.0076C23.5135 18.086 23.6575 18.1484 23.8071 18.1938C23.8728 18.217 23.9475 18.2338 24.0237 18.2543C24.0999 18.2747 24.1853 18.2871 24.2725 18.2961C24.3613 18.3071 24.4507 18.3128 24.5401 18.3134C24.6322 18.3158 24.7244 18.3131 24.8163 18.3054C24.9081 18.2975 25.0002 18.2845 25.0922 18.2732L25.3544 18.2143L25.5936 18.1384C25.6693 18.1123 25.7385 18.0806 25.804 18.0538C25.8647 18.0316 25.9239 18.0054 25.9813 17.9757L26.1131 17.9084L26.2326 17.8454Z", "fill", "#46311C"], ["d", "M25.2923 17.3335C25.3054 17.4445 25.2852 17.5569 25.2345 17.6565C25.1837 17.7561 25.1046 17.8384 25.007 17.893C24.9095 17.9476 24.798 17.9721 24.6866 17.9634C24.5751 17.9547 24.4688 17.9132 24.3809 17.8441C24.2931 17.7749 24.2277 17.6813 24.193 17.5751C24.1583 17.4688 24.1559 17.3546 24.1861 17.247C24.2162 17.1394 24.2776 17.0431 24.3624 16.9703C24.4473 16.8975 24.5518 16.8515 24.6628 16.8381C24.7367 16.8292 24.8116 16.8349 24.8832 16.855C24.9549 16.8751 25.0219 16.9091 25.0803 16.9551C25.1388 17.0012 25.1877 17.0583 25.224 17.1232C25.2604 17.1881 25.2836 17.2596 25.2923 17.3335Z", "fill", "#46311C"], ["opacity", "0.8", 2, "mix-blend-mode", "soft-light"], ["d", "M24.362 17.2804C24.3561 17.3172 24.3382 17.3511 24.3113 17.3769C24.2844 17.4027 24.2498 17.419 24.2127 17.4235C24.1757 17.4279 24.1382 17.4201 24.106 17.4014C24.0737 17.3826 24.0484 17.3539 24.034 17.3195C24.0399 17.2827 24.0577 17.2488 24.0847 17.223C24.1116 17.1972 24.1462 17.1808 24.1833 17.1764C24.2203 17.172 24.2578 17.1797 24.29 17.1985C24.3223 17.2173 24.3476 17.246 24.362 17.2804Z", "fill", "#E6D5C0"], ["d", "M24.4077 17.6967C24.4136 17.7183 24.4128 17.7413 24.4054 17.7625C24.3979 17.7837 24.3841 17.8021 24.3659 17.8152C24.3476 17.8284 24.3258 17.8356 24.3033 17.8359C24.2809 17.8363 24.2588 17.8297 24.2402 17.8172C24.2215 17.8046 24.2072 17.7867 24.199 17.7657C24.1909 17.7448 24.1894 17.7218 24.1947 17.7C24.2 17.6782 24.2118 17.6585 24.2287 17.6436C24.2455 17.6287 24.2665 17.6193 24.2888 17.6167C24.3151 17.612 24.3422 17.6177 24.3644 17.6327C24.3866 17.6476 24.4021 17.6705 24.4077 17.6967Z", "fill", "#E6D5C0"], ["opacity", "0.6", "d", "M23.2367 17.1544C23.2556 17.1059 23.2782 17.059 23.3043 17.014C23.3697 16.8928 23.4529 16.782 23.5512 16.6854C23.6176 16.6213 23.6899 16.5637 23.7673 16.5133C23.8069 16.4866 23.853 16.4655 23.8978 16.4391C23.9426 16.4127 23.995 16.4006 24.0446 16.3796C24.0942 16.3587 24.1497 16.352 24.2023 16.3381C24.2549 16.3243 24.3135 16.3229 24.3761 16.3149C24.4907 16.3059 24.606 16.3093 24.7199 16.325C24.8318 16.34 24.9425 16.3621 25.0516 16.3912L25.2112 16.4273C25.2637 16.441 25.314 16.4615 25.3647 16.4768C25.4629 16.5052 25.559 16.5402 25.6525 16.5815C25.7372 16.6164 25.8197 16.6563 25.8998 16.7008C25.968 16.7371 26.0333 16.7788 26.095 16.8253C26.1439 16.8582 26.19 16.8951 26.2326 16.9358C26.2613 16.9616 26.2882 16.9893 26.3134 17.0186C26.3229 17.028 26.3314 17.0384 26.3389 17.0495C26.3056 17.0103 26.2681 16.9749 26.2269 16.9441C26.1808 16.9074 26.1323 16.8738 26.0818 16.8434C26.0174 16.8031 25.9507 16.7666 25.8821 16.7341C25.8017 16.6929 25.7189 16.6565 25.6342 16.6251C25.5411 16.5883 25.4459 16.5569 25.3492 16.5309C25.3002 16.5157 25.2514 16.4971 25.1988 16.4851L25.0374 16.4505C24.9305 16.4231 24.8219 16.4023 24.7124 16.3882C24.6042 16.37 24.4944 16.3629 24.3848 16.3671C24.3309 16.374 24.2773 16.3774 24.2251 16.3861L24.0727 16.4245C24.025 16.4438 23.9757 16.4596 23.9314 16.4791C23.8871 16.4987 23.8425 16.5216 23.8014 16.5448C23.7254 16.5916 23.6534 16.6445 23.5862 16.7032C23.4868 16.794 23.3986 16.8965 23.3237 17.0084C23.2906 17.0545 23.2616 17.1034 23.2367 17.1544Z", "fill", "#46311C"], ["d", "M33.1686 17.6431C33.1686 17.6431 31.9155 18.6441 29.9772 17.6096C29.9772 17.6096 30.3893 16.7749 31.5929 16.5941C32.2356 16.3513 32.7436 17.049 32.9878 17.4282C33.0406 17.5058 33.1012 17.5778 33.1686 17.6431Z", "fill", "#FEC25B"], ["d", "M29.8063 17.5074L29.8421 17.4598C29.8648 17.4285 29.8985 17.3859 29.945 17.3338C30.0724 17.1927 30.2146 17.0656 30.369 16.9546C30.4178 16.9198 30.4665 16.8851 30.522 16.8525C30.5792 16.8166 30.6388 16.7847 30.7004 16.7572C30.8252 16.691 30.9562 16.6371 31.0915 16.5964C31.2355 16.5527 31.3833 16.523 31.533 16.5077C31.6079 16.4953 31.6868 16.5004 31.7629 16.495L31.8247 16.499L31.9962 16.51C32.0751 16.5201 32.1529 16.5366 32.229 16.5595C32.2678 16.5723 32.3029 16.5901 32.3397 16.6062L32.3933 16.6304L32.4429 16.6628C32.5699 16.7461 32.6774 16.8559 32.758 16.9846C32.8399 17.1036 32.901 17.2247 32.9675 17.3426C33.0269 17.4468 33.0988 17.5434 33.1815 17.6303C33.2522 17.7026 33.3353 17.7617 33.4269 17.8046C33.4642 17.8246 33.5037 17.8404 33.5444 17.8518L33.6475 17.8826L33.8523 17.913L33.6447 17.8996L33.527 17.8558C33.4844 17.8475 33.443 17.8339 33.4038 17.8152C33.3069 17.7756 33.2178 17.7191 33.1407 17.6484C33.0506 17.5636 32.9711 17.4683 32.9041 17.3644C32.8317 17.2581 32.7619 17.1382 32.6776 17.0294C32.5984 16.9152 32.4952 16.8198 32.3753 16.7498C32.3598 16.7488 32.3455 16.7306 32.3304 16.7245L32.2816 16.7058C32.248 16.6933 32.2162 16.6792 32.1824 16.6684L32.0802 16.6498C32.0452 16.6431 32.0095 16.6408 31.9739 16.6429L31.8607 16.6356L31.8041 16.632L31.756 16.6289C31.684 16.6327 31.6122 16.6401 31.541 16.6512C31.4031 16.6734 31.2676 16.7085 31.1363 16.756C31.0131 16.8007 30.8942 16.8565 30.7811 16.9226C30.7286 16.9515 30.6781 16.9839 30.6301 17.0197C30.5831 17.0511 30.5378 17.085 30.4944 17.1212C30.3586 17.2291 30.2352 17.3517 30.1263 17.4867C30.087 17.5359 30.0586 17.5754 30.0396 17.6017L30.013 17.6413L29.8063 17.5074Z", "fill", "#46311C"], ["d", "M29.8177 17.5167L29.9585 17.5774L30.1158 17.6496C30.1843 17.6811 30.2543 17.7092 30.3257 17.7338C30.4031 17.7611 30.4835 17.7973 30.5731 17.8238L30.8574 17.9024L31.1653 17.9636C31.2699 17.9703 31.3789 17.9894 31.4852 17.998C31.5914 18.0066 31.7013 18.0119 31.8088 18.0016L31.9661 17.9928C32.0175 17.9961 32.0685 17.9805 32.1188 17.9751C32.2211 17.9645 32.3156 17.9413 32.4097 17.925C32.5038 17.9086 32.5847 17.8828 32.6623 17.8551C32.7398 17.8274 32.8118 17.8062 32.8738 17.7809C32.9357 17.7556 32.9888 17.7332 33.0332 17.712C33.1203 17.6711 33.1686 17.6432 33.1686 17.6432C33.1293 17.6761 33.0882 17.7068 33.0455 17.7351C33.0043 17.76 32.9539 17.793 32.895 17.8253C32.8277 17.8623 32.7583 17.8952 32.6871 17.9239C32.6108 17.9586 32.5248 17.9841 32.4331 18.0161C32.3362 18.046 32.2375 18.0696 32.1375 18.0866C32.0852 18.0953 32.0329 18.1057 31.979 18.1125L31.8059 18.1255C31.6949 18.1373 31.5821 18.1248 31.47 18.1262C31.3579 18.1276 31.2459 18.1014 31.1281 18.0852C31.0103 18.069 30.9142 18.037 30.8125 18.0115C30.7108 17.986 30.617 17.9437 30.5262 17.9103C30.4353 17.8769 30.3589 17.8324 30.2802 17.798C30.2097 17.7687 30.1422 17.7326 30.0787 17.6903C30.0224 17.6556 29.971 17.6248 29.9313 17.5981L29.8177 17.5167Z", "fill", "#46311C"], ["opacity", "0.6", "d", "M30.0706 17.8155L30.1876 17.8712L30.3211 17.9367C30.3784 17.9648 30.4372 17.9899 30.4972 18.0118C30.5627 18.0367 30.6313 18.0687 30.7074 18.0908L30.9491 18.1632L31.2125 18.2181C31.3034 18.224 31.3954 18.2402 31.4879 18.2479C31.5804 18.2556 31.6732 18.2599 31.7651 18.2503C31.8545 18.2472 31.9437 18.2385 32.032 18.2244C32.1188 18.2145 32.2062 18.1943 32.2779 18.1783C32.3496 18.1622 32.4302 18.1399 32.4956 18.1148C32.644 18.0679 32.7863 18.0036 32.9196 17.9234C32.7935 18.018 32.6546 18.0943 32.5071 18.15C32.4362 18.1783 32.3639 18.203 32.2905 18.2239C32.2085 18.248 32.125 18.2668 32.0405 18.2801C31.9504 18.296 31.8595 18.3062 31.7681 18.3108C31.6745 18.3202 31.5786 18.3106 31.4838 18.3114C31.389 18.3122 31.2951 18.2992 31.2018 18.2777L30.9352 18.2175L30.6924 18.1363C30.615 18.1072 30.5467 18.0718 30.4813 18.0435C30.4234 18.0196 30.3676 17.9906 30.3147 17.957L30.1869 17.8815L30.0706 17.8155Z", "fill", "#46311C"], ["d", "M31.0094 17.3092C31.0022 17.4199 31.0281 17.5302 31.0837 17.6262C31.1393 17.7222 31.2221 17.7995 31.3217 17.8483C31.4212 17.8972 31.533 17.9154 31.643 17.9007C31.7529 17.886 31.856 17.839 31.9392 17.7657C32.0224 17.6923 32.0819 17.5959 32.1103 17.4887C32.1387 17.3815 32.1346 17.2683 32.0986 17.1634C32.0626 17.0585 31.9963 16.9666 31.9081 16.8994C31.8198 16.8322 31.7136 16.7927 31.6029 16.7859C31.455 16.7773 31.3096 16.8275 31.1985 16.9255C31.0873 17.0235 31.0193 17.1614 31.0094 17.3092Z", "fill", "#46311C"], ["d", "M31.9187 17.2042C31.9175 17.2262 31.9207 17.2481 31.9283 17.2688C31.9358 17.2894 31.9475 17.3083 31.9626 17.3243C31.9777 17.3402 31.9959 17.3529 32.0161 17.3616C32.0362 17.3703 32.058 17.3748 32.08 17.3748C32.111 17.3745 32.1414 17.3651 32.1672 17.3478C32.193 17.3305 32.2132 17.306 32.2254 17.2774C32.2375 17.2488 32.241 17.2173 32.2355 17.1867C32.23 17.1561 32.2157 17.1278 32.1944 17.1052C32.173 17.0826 32.1456 17.0667 32.1153 17.0595C32.0851 17.0523 32.0534 17.054 32.0241 17.0645C31.9949 17.0751 31.9693 17.0939 31.9506 17.1187C31.9319 17.1435 31.9208 17.1732 31.9187 17.2042Z", "fill", "#E6D5C0"], ["d", "M31.8937 17.6195C31.8942 17.6462 31.9052 17.6717 31.9243 17.6903C31.9434 17.709 31.9691 17.7193 31.9958 17.7191C32.0224 17.7228 32.0495 17.7159 32.0711 17.6999C32.0927 17.6839 32.1072 17.6601 32.1116 17.6336C32.1099 17.6068 32.0986 17.5816 32.0797 17.5626C32.0608 17.5436 32.0356 17.5322 32.0088 17.5305C31.9821 17.5287 31.9556 17.5368 31.9344 17.5532C31.9132 17.5696 31.8988 17.5932 31.8937 17.6195Z", "fill", "#E6D5C0"], ["opacity", "0.6", "d", "M33.0604 17.0746C33.0381 17.0279 33.0122 16.983 32.983 16.9404C32.907 16.8292 32.8167 16.7284 32.7146 16.6406C32.6474 16.5819 32.5746 16.5299 32.4973 16.4853C32.4557 16.462 32.4104 16.4435 32.367 16.4218C32.3236 16.4 32.2728 16.3864 32.224 16.3695C32.1751 16.3526 32.1238 16.3458 32.0712 16.3338C32.0186 16.3218 31.9649 16.327 31.9117 16.3235C31.8018 16.3177 31.6917 16.3239 31.5832 16.342C31.4737 16.3575 31.3652 16.3799 31.2585 16.4089L31.0994 16.4451C31.0468 16.459 30.9974 16.4782 30.9481 16.4939C30.8494 16.5289 30.7515 16.5519 30.6644 16.5928C30.5807 16.6253 30.4989 16.6626 30.4195 16.7045C30.3462 16.7463 30.2768 16.7797 30.2209 16.8191C30.1707 16.8496 30.123 16.884 30.0782 16.9219C30.0373 16.9529 30.0003 16.9887 29.968 17.0285C29.9755 17.0177 29.9837 17.0073 29.9924 16.9973C30.0167 16.9678 30.0433 16.9402 30.0718 16.9146C30.1142 16.8727 30.1599 16.8341 30.2084 16.7994C30.2689 16.7523 30.3333 16.7104 30.4008 16.674C30.4802 16.628 30.5622 16.5867 30.6465 16.5503C30.7387 16.507 30.8338 16.47 30.931 16.4394C30.9819 16.4238 31.0332 16.403 31.0858 16.3891L31.2451 16.3495C31.3536 16.3188 31.4639 16.2948 31.5753 16.2777C31.6896 16.2608 31.8054 16.2561 31.9207 16.2638C31.9756 16.2674 32.0322 16.271 32.0917 16.2835C32.1512 16.2959 32.2004 16.3077 32.2511 16.323C32.3018 16.3383 32.3521 16.3588 32.3989 16.3808C32.4457 16.4027 32.489 16.4262 32.5304 16.453C32.7273 16.5728 32.8897 16.7418 33.0017 16.9433C33.0246 16.9855 33.0442 17.0294 33.0604 17.0746Z", "fill", "#46311C"], ["d", "M22.4025 16.2289C22.4025 16.2289 23.7652 14.9697 26.343 15.3581L26.1044 14.5435C26.1044 14.5435 23.4849 14.2419 22.4025 16.2289Z", "fill", "#46311C"], ["d", "M34.0695 16.492C34.0695 16.492 32.847 15.0954 30.2436 15.2117L30.5664 14.4264C30.5664 14.4264 33.2036 14.4001 34.0695 16.492Z", "fill", "#46311C"], ["d", "M34.2679 14.3775C34.2588 14.3786 34.2494 14.378 34.2405 14.3757C32.1639 13.965 30.0503 13.771 27.9336 13.7968C25.9821 13.8068 24.0359 14.0003 22.1206 14.3746C22.0868 14.3808 22.052 14.3736 22.0236 14.3543C21.9952 14.3351 21.9755 14.3054 21.9687 14.2718C21.9654 14.2553 21.9653 14.2383 21.9686 14.2218C21.9719 14.2052 21.9784 14.1895 21.9878 14.1756C21.9972 14.1616 22.0093 14.1496 22.0233 14.1403C22.0374 14.1311 22.0532 14.1247 22.0697 14.1216C24.0015 13.7419 25.9647 13.5449 27.9334 13.5332C30.0678 13.5077 32.1991 13.7029 34.2934 14.1156C34.3245 14.1212 34.3525 14.1381 34.372 14.163C34.3914 14.1879 34.4011 14.2191 34.399 14.2507C34.397 14.2823 34.3834 14.312 34.3609 14.3342C34.3384 14.3564 34.3085 14.3695 34.2769 14.3712L34.2679 14.3775Z", "fill", "#E89524"], ["d", "M21.5572 10.0214C21.5572 10.0214 24.1287 7.08657 28.1352 7.0641C32.1416 7.04163 34.9313 9.91386 34.9313 9.91386C34.9313 9.91386 31.3723 7.77924 28.1028 7.80616C24.8334 7.83308 21.5572 10.0214 21.5572 10.0214Z", "fill", "#B1D3E6"], ["d", "M27.1952 12.0801C27.1958 12.2 27.221 12.3186 27.2692 12.4285C27.3174 12.5383 27.3876 12.6371 27.4755 12.7188C27.5634 12.8005 27.667 12.8633 27.7801 12.9034C27.8932 12.9435 28.0132 12.96 28.1329 12.9519C28.9498 12.946 28.9945 12.0652 28.9945 12.0652L27.1952 12.0801Z", "fill", "#E89524"], ["d", "M27.3985 12.2929C27.3985 12.2929 27.4041 12.8737 28.1263 12.8669C28.2922 12.8762 28.4551 12.8201 28.5801 12.7106C28.7051 12.6011 28.7821 12.4469 28.7945 12.2812L27.3985 12.2929Z", "fill", "#FDB521"], ["d", "M29.624 6.25233L28.0743 6.2437L26.4976 6.27813C26.4976 6.27813 25.919 7.02459 25.9481 8.84378C25.9772 10.663 27.5327 10.9837 27.3997 12.2981L28.1236 12.2914L28.7957 12.2865C28.5927 10.9746 30.2084 10.6274 30.2086 8.80841C30.2087 6.98938 29.624 6.25233 29.624 6.25233Z", "fill", "#FDB521"], ["d", "M29.5784 6.34767L28.0734 6.33849L26.5468 6.3727C26.5468 6.3727 25.9879 7.02569 26.0151 8.7948C26.0423 10.5639 27.5018 10.9836 27.4691 12.0787L28.0775 12.0732L28.1187 12.0758L28.7323 12.0689C28.6807 10.9735 30.1447 10.5218 30.1514 8.76176C30.158 7.00172 29.5784 6.34767 29.5784 6.34767Z", "fill", "#AA7029"], ["id", "mask2_343_15123", "maskUnits", "userSpaceOnUse", "x", "26", "y", "6", "width", "5", "height", "7", 2, "mask-type", "luminance"], ["d", "M29.5784 6.34767L28.0734 6.33849L26.5468 6.3727C26.5468 6.3727 25.9879 7.02569 26.0151 8.7948C26.0423 10.5639 27.5018 10.9836 27.4691 12.0787L28.0775 12.0732L28.1187 12.0758L28.7323 12.0689C28.6807 10.9735 30.1447 10.5218 30.1514 8.76176C30.158 7.00172 29.5784 6.34767 29.5784 6.34767Z", "fill", "white"], ["mask", "url(#mask2_343_15123)"], ["d", "M30.7637 11.6139L25.0723 11.6597L25.074 11.878L30.7654 11.8322L30.7637 11.6139Z", "fill", "#774F1F"], ["d", "M30.7603 11.1778L25.0688 11.2236L25.0706 11.4419L30.762 11.3961L30.7603 11.1778Z", "fill", "#774F1F"], ["d", "M30.7586 10.9588L25.0671 11.0046L25.0689 11.2229L30.7603 11.1771L30.7586 10.9588Z", "fill", "#774F1F"], ["d", "M30.7571 10.7384L25.0657 10.7842L25.0674 11.0025L30.7588 10.9567L30.7571 10.7384Z", "fill", "#774F1F"], ["d", "M30.795 10.6278L25.0896 10.6592L25.0908 10.878L30.7962 10.8466L30.795 10.6278Z", "fill", "#774F1F"], ["d", "M30.7468 9.42686L25.0554 9.47266L25.0572 9.69096L30.7486 9.64517L30.7468 9.42686Z", "fill", "#774F1F"], ["d", "M30.7437 8.98741L25.0522 9.0332L25.054 9.25151L30.7454 9.20571L30.7437 8.98741Z", "fill", "#774F1F"], ["d", "M30.742 8.76841L25.0505 8.81421L25.0523 9.03251L30.7437 8.98672L30.742 8.76841Z", "fill", "#774F1F"], ["d", "M30.7368 8.11363L25.0454 8.15942L25.0472 8.37773L30.7386 8.33194L30.7368 8.11363Z", "fill", "#774F1F"], ["d", "M30.7283 7.01915L25.0369 7.06494L25.0386 7.28325L30.73 7.23745L30.7283 7.01915Z", "fill", "#774F1F"], ["d", "M30.7268 6.80015L25.0354 6.84595L25.0372 7.06425L30.7286 7.01846L30.7268 6.80015Z", "fill", "#774F1F"], ["d", "M30.7234 6.57969L25.032 6.62549L25.0337 6.84379L30.7252 6.798L30.7234 6.57969Z", "fill", "#774F1F"], ["d", "M30.7217 6.3607L25.0303 6.40649L25.032 6.6248L30.7234 6.57901L30.7217 6.3607Z", "fill", "#774F1F"], ["d", "M28.329 8.78722L27.7741 8.79106L26.5441 6.17442L29.5981 6.14911L28.329 8.78722Z", "fill", "#FDB521"], ["d", "M26.9012 6.64542L27.2622 7.37839C27.2622 7.37839 27.582 6.63936 26.9012 6.64542Z", "fill", "#423D35"], ["d", "M29.2004 6.62636L28.853 7.36534C28.853 7.36534 28.5213 6.63253 29.2004 6.62636Z", "fill", "#423D35"], ["d", "M27.7729 8.75813L27.8143 8.51619L27.8782 8.59438L28.2462 8.57677L28.2882 8.5123L28.3296 8.75268", "fill", "#C5872B"], ["d", "M19.6715 29.2788C19.6715 29.2788 13.6849 31.8815 13.3336 44.4095C13.3336 44.4095 13.693 50.9922 27.1109 48.4948L26.2184 44.7579C26.2184 44.7579 16.3771 45.4825 16.3793 40.6939C16.3793 40.6939 16.2556 32.7259 19.6771 29.2723", "fill", "#DEA026"], ["id", "mask3_343_15123", "maskUnits", "userSpaceOnUse", "x", "13", "y", "29", "width", "15", "height", "21", 2, "mask-type", "luminance"], ["d", "M19.6715 29.2788C19.6715 29.2788 13.6849 31.8815 13.3336 44.4095C13.3336 44.4095 13.693 50.9922 27.1109 48.4948L26.2184 44.7579C26.2184 44.7579 16.3771 45.4825 16.3793 40.6939C16.3793 40.6939 16.2556 32.7259 19.6771 29.2723", "fill", "white"], ["mask", "url(#mask3_343_15123)"], ["d", "M5.46094 52.8885C5.46094 52.8885 8.46377 51.5731 11.9055 51.5453C15.3473 51.5174 18.8059 53.1253 22.0353 53.1854C25.2647 53.2455 30.4967 50.9645 33.123 51.0287C35.7492 51.093 41.622 53.5422 45.1085 53.5154C48.5949 53.4887 51.1895 51.3995 51.52 51.4828", "stroke", "#FDB521", "stroke-width", "7", "stroke-miterlimit", "10"], ["d", "M49.213 45.8417L8.05469 46.1729L8.06878 47.9245L49.2271 47.5933L49.213 45.8417Z", "fill", "#FDB521"], ["d", "M49.1644 39.7101L8.0061 40.0413L8.01844 41.5746L49.1768 41.2434L49.1644 39.7101Z", "fill", "#FDB521"], ["d", "M49.1427 37.0846L7.98438 37.4158L7.9879 37.8541L49.1462 37.5229L49.1427 37.0846Z", "fill", "#FDB521"], ["d", "M49.131 35.5502L7.97266 35.8813L7.97794 36.538L49.1363 36.2068L49.131 35.5502Z", "fill", "#FDB521"], ["d", "M49.119 34.2374L7.96069 34.5686L7.96422 35.0069L49.1226 34.6758L49.119 34.2374Z", "fill", "#FDB521"], ["d", "M49.1076 32.7037L7.94922 33.0349L7.95275 33.4732L49.1111 33.1421L49.1076 32.7037Z", "fill", "#FDB521"], ["d", "M49.1326 31.6002L7.8728 31.8271L7.87522 32.2666L49.135 32.0396L49.1326 31.6002Z", "fill", "#FDB521"], ["d", "M49.0839 29.8593L7.92554 30.1904L7.93082 30.8471L49.0892 30.5159L49.0839 29.8593Z", "fill", "#FDB521"], ["d", "M49.0736 28.5443L7.91528 28.8755L7.92057 29.5321L49.0789 29.201L49.0736 28.5443Z", "fill", "#FDB521"], ["d", "M49.1505 38.1779L8.21216 38.5073L8.2192 39.3823L49.1575 39.0529L49.1505 38.1779Z", "fill", "#FDB521"], ["d", "M16.3207 43.8475C16.322 44.0513 16.2628 44.2509 16.1507 44.4212C16.0386 44.5914 15.8786 44.7246 15.6908 44.804C15.5031 44.8833 15.296 44.9052 15.0958 44.867C14.8956 44.8288 14.7112 44.732 14.5659 44.5891C14.4206 44.4461 14.3209 44.2633 14.2795 44.0637C14.238 43.8642 14.2566 43.6568 14.3329 43.4678C14.4093 43.2788 14.5399 43.1166 14.7083 43.0018C14.8767 42.8869 15.0753 42.8246 15.2792 42.8226C15.4149 42.8212 15.5496 42.8467 15.6755 42.8975C15.8014 42.9484 15.916 43.0236 16.0127 43.1188C16.1095 43.214 16.1865 43.3274 16.2394 43.4524C16.2922 43.5775 16.3198 43.7117 16.3207 43.8475Z", "fill", "#FDB521"], ["d", "M19.9364 43.8189C19.9377 44.0227 19.8785 44.2224 19.7664 44.3926C19.6543 44.5628 19.4943 44.696 19.3065 44.7754C19.1188 44.8547 18.9117 44.8767 18.7115 44.8384C18.5113 44.8002 18.3269 44.7035 18.1816 44.5605C18.0363 44.4175 17.9367 44.2347 17.8952 44.0352C17.8537 43.8356 17.8723 43.6282 17.9487 43.4392C18.025 43.2502 18.1556 43.088 18.324 42.9732C18.4924 42.8584 18.6911 42.796 18.8949 42.794C19.0306 42.7927 19.1653 42.8181 19.2912 42.869C19.4171 42.9198 19.5317 42.995 19.6285 43.0902C19.7252 43.1854 19.8022 43.2988 19.8551 43.4239C19.9079 43.5489 19.9356 43.6832 19.9364 43.8189Z", "fill", "#FDB521"], ["d", "M23.5507 43.79C23.552 43.9939 23.4928 44.1936 23.3806 44.3639C23.2685 44.5342 23.1083 44.6674 22.9205 44.7467C22.7326 44.826 22.5255 44.8479 22.3252 44.8095C22.125 44.7712 21.9405 44.6743 21.7953 44.5311C21.6501 44.388 21.5505 44.205 21.5093 44.0053C21.468 43.8057 21.4868 43.5982 21.5634 43.4092C21.64 43.2202 21.7708 43.0582 21.9395 42.9436C22.1081 42.8289 22.307 42.7669 22.5109 42.7652C22.6465 42.7641 22.7809 42.7897 22.9066 42.8406C23.0323 42.8916 23.1467 42.9668 23.2433 43.062C23.3399 43.1571 23.4167 43.2704 23.4695 43.3954C23.5222 43.5203 23.5498 43.6544 23.5507 43.79Z", "fill", "#FDB521"], ["d", "M27.1666 43.7596C27.1682 43.9635 27.1094 44.1633 26.9975 44.3337C26.8856 44.5042 26.7257 44.6377 26.538 44.7173C26.3503 44.7969 26.1432 44.8191 25.9428 44.781C25.7425 44.743 25.558 44.6464 25.4125 44.5035C25.267 44.3607 25.1672 44.1779 25.1256 43.9782C25.084 43.7786 25.1024 43.5712 25.1787 43.3821C25.2549 43.193 25.3855 43.0307 25.554 42.9158C25.7224 42.8008 25.9211 42.7384 26.125 42.7364C26.2606 42.735 26.3952 42.7605 26.5209 42.8112C26.6467 42.8619 26.7613 42.9369 26.858 43.0319C26.9548 43.127 27.0318 43.2402 27.0848 43.365C27.1377 43.4899 27.1656 43.624 27.1666 43.7596Z", "fill", "#FDB521"], ["d", "M22.0426 49.0104L22.0994 49.5187L22.253 49.0325L22.2031 49.5392L22.4539 49.0955L22.3003 49.5816L22.6385 49.1986L22.3859 49.644L22.7965 49.3397L22.4584 49.721L22.9216 49.5097L22.5111 49.8123L23.0092 49.7014L22.5442 49.9126L23.0544 49.9076L22.5565 50.0167L23.0563 50.1196L22.5462 50.1229L23.0137 50.3253L22.5138 50.2241L22.9306 50.5197L22.4614 50.3155L22.8076 50.691L22.3926 50.3938L22.6519 50.8342L22.3076 50.4572L22.4693 50.9413L22.2117 50.501L22.2687 51.0076L22.1087 50.5236L22.0586 51.032L22.0019 50.5236L21.8499 51.0099L21.8998 50.5032L21.649 50.947L21.8026 50.4608L21.4644 50.8438L21.717 50.4002L21.3064 50.7027L21.6445 50.3214L21.1812 50.5344L21.5919 50.2302L21.0938 50.341L21.5587 50.1298L21.0468 50.1347L21.5465 50.0257L21.0466 49.9246L21.5566 49.9213L21.0875 49.717L21.5873 49.8199L21.1724 49.5227L21.6397 49.7285L21.2954 49.3515L21.7103 49.6487L21.451 49.2082L21.7952 49.587L21.6335 49.1028L21.8912 49.5415L21.8326 49.0347L21.9943 49.5189L22.0426 49.0104Z", "fill", "#FDB521"], ["d", "M13.9732 43.7582C14.1836 36.2476 16.4204 32.3059 18.1776 30.3521C16.3789 32.0138 13.5708 35.9463 13.3335 44.4095C13.3335 44.4095 13.6928 50.9922 27.1107 48.4948L26.9873 47.9787C14.3213 50.0887 13.9732 43.7582 13.9732 43.7582Z", "fill", "#FBCF74"], ["d", "M36.3721 28.4985C36.3721 28.4985 42.3998 31.0042 42.9533 43.525C42.9533 43.525 42.7009 50.1114 29.2396 47.8327L30.0706 44.0811C30.0706 44.0811 39.9217 44.6456 39.8476 39.8642C39.8476 39.8642 39.8446 31.8954 36.367 28.4982", "fill", "#DEA026"], ["id", "mask4_343_15123", "maskUnits", "userSpaceOnUse", "x", "29", "y", "28", "width", "14", "height", "21", 2, "mask-type", "luminance"], ["d", "M36.3721 28.4985C36.3721 28.4985 42.3998 31.0042 42.9533 43.525C42.9533 43.525 42.7009 50.1114 29.2396 47.8327L30.0706 44.0811C30.0706 44.0811 39.9217 44.6456 39.8476 39.8642C39.8476 39.8642 39.8446 31.8954 36.367 28.4982", "fill", "white"], ["mask", "url(#mask4_343_15123)"], ["d", "M37.4919 29.2169C37.1495 28.9325 36.7734 28.6913 36.3721 28.4988C37.7121 29.8099 38.5363 31.8009 39.0444 33.7526C38.7356 32.2358 38.2517 30.6044 37.4919 29.2169Z", "fill", "#FBCF74"], ["d", "M42.0758 37.2311C42.4137 38.9234 42.6175 40.6397 42.6854 42.364C42.6854 42.364 42.4436 48.7857 29.483 46.7546L29.2413 47.8328C42.7026 50.1115 42.955 43.5252 42.955 43.5252C42.8781 41.4026 42.5835 39.2935 42.0758 37.2311Z", "fill", "#FBCF74"], ["d", "M24.9348 50.692L24.2345 50.3592L30.4444 37.2942L30.7937 37.4597C31.7212 37.9019 33.2597 37.3379 33.9252 35.9391C34.5907 34.5402 34.3671 33.146 33.4095 32.6898C32.4065 32.2151 31.0372 32.9347 30.4057 34.26C30.0467 35.0189 29.9476 35.7808 30.1287 36.4195L30.1864 36.6196L30.0518 36.7832C29.9848 36.8615 29.3757 37.5457 28.5736 37.482L28.6337 36.7107C28.8948 36.7001 29.1428 36.5934 29.33 36.4111C29.1857 35.5658 29.3179 34.6966 29.7068 33.9325C30.5318 32.1976 32.3432 31.3274 33.7438 31.993C35.101 32.6369 35.4786 34.4751 34.6291 36.2687C33.8979 37.8046 32.2039 38.6703 30.8336 38.284L24.9348 50.692Z", "fill", "#C77C29"], ["id", "mask5_343_15123", "maskUnits", "userSpaceOnUse", "x", "24", "y", "31", "width", "12", "height", "20", 2, "mask-type", "luminance"], ["d", "M24.9348 50.692L24.2345 50.3592L30.4444 37.2942L30.7937 37.4597C31.7212 37.9019 33.2597 37.3379 33.9252 35.9391C34.5907 34.5402 34.3671 33.146 33.4095 32.6898C32.4065 32.2151 31.0372 32.9347 30.4057 34.26C30.0467 35.0189 29.9476 35.7808 30.1287 36.4195L30.1864 36.6196L30.0518 36.7832C29.9848 36.8615 29.3757 37.5457 28.5736 37.482L28.6337 36.7107C28.8948 36.7001 29.1428 36.5934 29.33 36.4111C29.1857 35.5658 29.3179 34.6966 29.7068 33.9325C30.5318 32.1976 32.3432 31.3274 33.7438 31.993C35.101 32.6369 35.4786 34.4751 34.6291 36.2687C33.8979 37.8046 32.2039 38.6703 30.8336 38.284L24.9348 50.692Z", "fill", "white"], ["mask", "url(#mask5_343_15123)"], ["d", "M24.1405 48.45L23.697 49.3831L26.147 50.5474L26.5905 49.6143L24.1405 48.45Z", "fill", "#204285"], ["d", "M25.0794 46.4729L24.636 47.406L27.0844 48.5696L27.5279 47.6365L25.0794 46.4729Z", "fill", "#204285"], ["d", "M26.023 44.4863L25.5796 45.4194L28.028 46.583L28.4715 45.6499L26.023 44.4863Z", "fill", "#204285"], ["d", "M26.9658 42.5108L26.5222 43.4438L28.9704 44.6079L29.4141 43.6748L26.9658 42.5108Z", "fill", "#204285"], ["d", "M27.9487 40.484L27.5054 41.4182L29.9567 42.5814L30.4 41.6471L27.9487 40.484Z", "fill", "#204285"], ["d", "M28.8509 38.5435L28.4075 39.4766L30.8559 40.6402L31.2993 39.7071L28.8509 38.5435Z", "fill", "#204285"], ["d", "M30.6476 36.7134L29.791 37.291L31.3075 39.5401L32.1641 38.9625L30.6476 36.7134Z", "fill", "#204285"], ["d", "M32.5414 36.0425L31.6848 36.6201L33.2004 38.8678L34.0569 38.2902L32.5414 36.0425Z", "fill", "#204285"], ["d", "M33.1123 34.9347L32.72 35.8904L35.2277 36.9199L35.6201 35.9641L33.1123 34.9347Z", "fill", "#204285"], ["d", "M35.9449 33.0686L33.2461 33.3413L33.35 34.3692L36.0488 34.0964L35.9449 33.0686Z", "fill", "#204285"], ["d", "M33.4872 30.8039L32.281 33.2317L33.2062 33.6914L34.4124 31.2636L33.4872 30.8039Z", "fill", "#204285"], ["d", "M30.7877 31.2544L29.8821 31.7515L31.1864 34.1279L32.0921 33.6308L30.7877 31.2544Z", "fill", "#204285"], ["d", "M28.8132 33.3622L28.2695 34.2407L30.5747 35.6672L31.1184 34.7886L28.8132 33.3622Z", "fill", "#204285"], ["d", "M27.715 35.8962L27.5671 36.9187L30.2518 37.307L30.3997 36.2845L27.715 35.8962Z", "fill", "#204285"], ["d", "M29.0767 50.1685L24.893 33.3035L23.1247 31.3946L23.5991 30.9566L25.4784 32.9864L25.4991 33.067L29.7034 50.0125L29.0767 50.1685Z", "fill", "#C77C29"], ["d", "M30.1908 49.7333L28.6843 50.093L28.8644 50.8471L30.3709 50.4873L30.1908 49.7333Z", "fill", "#8A5221"], ["d", "M30.7476 50.3991L28.4871 50.939L28.6068 51.4406L30.8674 50.9007L30.7476 50.3991Z", "fill", "#6D3D18"], ["d", "M23.377 31.6794L22.6066 44.0822L23.4666 44.0756L23.377 31.6794Z", "fill", "#7A5526"], ["d", "M23.4064 31.4886L20.7631 43.6311L21.6147 43.7549L23.4064 31.4886Z", "fill", "#7A5526"], ["d", "M23.3425 31.3569L24.4411 43.7338L25.2921 43.5992L23.3425 31.3569Z", "fill", "#7A5526"], ["d", "M25.916 45.1982C25.916 45.1982 28.0273 43.5239 28.6736 43.8653L28.7133 44.2124C28.7133 44.2124 29.3797 44.562 29.6412 44.3549L29.7824 44.0884C29.7824 44.0884 32.0136 44.749 31.4694 46.0558C30.9252 47.3626 29.9837 49.0606 29.1644 48.6771C28.3451 48.2935 26.9288 47.8439 26.9288 47.8439L26.1768 47.885L25.916 45.1982Z", "fill", "#F4A525"], ["d", "M30.7736 44.7707C30.7736 44.7707 29.0228 43.0971 28.3801 43.4484L28.201 43.821C28.201 43.821 27.5267 44.1806 27.2676 43.9779L27.4659 43.5738C27.4659 43.5738 24.6737 44.4273 25.2411 45.7266C25.8084 47.0258 26.7716 48.7054 27.5877 48.3101C28.4039 47.9149 29.8093 47.437 29.8093 47.437L30.5619 47.4666L30.7736 44.7707Z", "fill", "#FDB521"], ["d", "M31.4521 48.1407C30.7576 48.0649 30.0251 47.9643 29.2451 47.8262L30.0761 44.0746C30.0761 44.0746 31.063 44.1296 32.4082 44.0527L31.4521 48.1407Z", "fill", "#F8B518"], ["d", "M24.906 48.8401C25.6005 48.7539 26.3331 48.6393 27.1107 48.4947L26.2182 44.7578C25.4417 44.8045 24.6634 44.8118 23.8862 44.7797L24.906 48.8401Z", "fill", "#F8B518"], [1, "text-white", "w-full"], [1, "text-[24px]", "lg:text-[36px]", "leading-[36px]", "font-bold", "mb-5", "`", "font-bold"], [1, "font-medium", "text-[16px]", "lg:text-[24px]", "leading-[38px]", "mb-5"], [1, "flex", "items-center", "gap-5"], [1, "progress-bar"], [1, "progress-bar-fill"], [1, "my-10"], ["discription", "Select all destinations you'd like to visit", 3, "text", "center"], [1, "grid", "grid-cols-1", "md:grid-cols-2", "lg:grid-cols-3", "gap-5"], [1, "w-full", "rounded-[16px]", "text-center", "py-[32px]", "flex", "items-center", "justify-center", "gap-2", "bg-white", "shadow-[0px_0px_63.3px_-26px_rgba(0,0,0,0.15)]"], ["width", "36", "height", "36", "viewBox", "0 0 36 36", "fill", "none", "xmlns", "http://www.w3.org/2000/svg"], ["d", "M24.3599 11.6401L21.6539 19.7566C21.5066 20.1985 21.2585 20.6 20.9291 20.9294C20.5998 21.2587 20.1983 21.5069 19.7564 21.6541L11.6399 24.3601L14.3459 16.2436C14.4932 15.8018 14.7413 15.4002 15.0707 15.0709C15.4 14.7415 15.8015 14.4934 16.2434 14.3461L24.3599 11.6401Z", "stroke", "black", "stroke-width", "2", "stroke-linecap", "round", "stroke-linejoin", "round"], ["d", "M18 33C26.2843 33 33 26.2843 33 18C33 9.71573 26.2843 3 18 3C9.71573 3 3 9.71573 3 18C3 26.2843 9.71573 33 18 33Z", "stroke", "black", "stroke-width", "2", "stroke-linecap", "round", "stroke-linejoin", "round"], [1, "w-full", "rounded-[12px]", "text-center", "py-[12px]", "flex", "items-center", "justify-center", "gap-2", "bg-[#27AFCB]"], [1, "text-white"]], template: function MakeUrTripComponent_Template(rf, ctx) {
    if (rf & 1) {
      \u0275\u0275elementStart(0, "section", 0)(1, "div", 1)(2, "div", 2)(3, "div", 3);
      \u0275\u0275namespaceSVG();
      \u0275\u0275elementStart(4, "svg", 4);
      \u0275\u0275element(5, "path", 5)(6, "path", 6);
      \u0275\u0275elementStart(7, "g", 7)(8, "mask", 8);
      \u0275\u0275element(9, "path", 9);
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(10, "g", 10);
      \u0275\u0275element(11, "path", 11)(12, "path", 12)(13, "path", 13)(14, "path", 14)(15, "path", 15)(16, "path", 16)(17, "path", 17)(18, "path", 18)(19, "path", 19)(20, "path", 20)(21, "path", 21)(22, "path", 22)(23, "path", 23)(24, "path", 24)(25, "path", 25)(26, "path", 26)(27, "path", 27)(28, "path", 28)(29, "path", 29)(30, "path", 30)(31, "path", 31)(32, "path", 32)(33, "path", 33)(34, "path", 34)(35, "path", 35)(36, "path", 36)(37, "path", 37)(38, "path", 38)(39, "path", 39)(40, "path", 40)(41, "path", 41)(42, "path", 42)(43, "path", 43)(44, "path", 44)(45, "path", 45)(46, "path", 46)(47, "path", 47)(48, "path", 48)(49, "path", 49)(50, "path", 50)(51, "path", 51)(52, "path", 52)(53, "path", 53)(54, "path", 54)(55, "path", 55)(56, "path", 56)(57, "path", 57)(58, "path", 58)(59, "path", 59)(60, "path", 60)(61, "path", 61)(62, "path", 62)(63, "path", 63)(64, "path", 64)(65, "path", 65)(66, "path", 66)(67, "path", 67)(68, "path", 68)(69, "path", 69)(70, "path", 70)(71, "path", 71)(72, "path", 72)(73, "path", 73)(74, "path", 74)(75, "path", 75)(76, "path", 76)(77, "path", 77)(78, "path", 78)(79, "path", 79)(80, "path", 80)(81, "path", 81)(82, "path", 82)(83, "path", 83)(84, "path", 84);
      \u0275\u0275elementEnd()();
      \u0275\u0275elementStart(85, "g", 85);
      \u0275\u0275element(86, "path", 86);
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(87, "g", 87);
      \u0275\u0275element(88, "path", 88);
      \u0275\u0275elementEnd();
      \u0275\u0275element(89, "path", 89);
      \u0275\u0275elementStart(90, "mask", 90);
      \u0275\u0275element(91, "path", 91);
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(92, "g", 92);
      \u0275\u0275element(93, "path", 93)(94, "path", 94)(95, "path", 95)(96, "path", 96)(97, "path", 97)(98, "path", 98)(99, "path", 99)(100, "path", 100)(101, "path", 101)(102, "path", 102)(103, "path", 103)(104, "path", 104)(105, "path", 105)(106, "path", 106)(107, "path", 107)(108, "path", 108)(109, "path", 109)(110, "path", 110);
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(111, "g", 111);
      \u0275\u0275element(112, "path", 112)(113, "path", 113)(114, "path", 114)(115, "path", 115)(116, "path", 116);
      \u0275\u0275elementEnd();
      \u0275\u0275element(117, "path", 117)(118, "path", 118)(119, "path", 119)(120, "path", 120)(121, "path", 121)(122, "path", 122)(123, "path", 123)(124, "path", 124)(125, "path", 125)(126, "path", 126)(127, "path", 127)(128, "path", 128)(129, "path", 129)(130, "path", 130);
      \u0275\u0275elementStart(131, "g", 131);
      \u0275\u0275element(132, "path", 132);
      \u0275\u0275elementEnd();
      \u0275\u0275element(133, "path", 133)(134, "path", 134)(135, "path", 135)(136, "path", 136);
      \u0275\u0275elementStart(137, "g", 131);
      \u0275\u0275element(138, "path", 137);
      \u0275\u0275elementEnd();
      \u0275\u0275element(139, "path", 138)(140, "path", 139)(141, "path", 140)(142, "path", 141)(143, "path", 142)(144, "path", 143)(145, "path", 144)(146, "path", 145);
      \u0275\u0275elementStart(147, "g", 131);
      \u0275\u0275element(148, "path", 146);
      \u0275\u0275elementEnd();
      \u0275\u0275element(149, "path", 147)(150, "path", 148)(151, "path", 149)(152, "path", 150)(153, "path", 151)(154, "path", 152);
      \u0275\u0275elementStart(155, "g", 153);
      \u0275\u0275element(156, "path", 154);
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(157, "g", 153);
      \u0275\u0275element(158, "path", 155);
      \u0275\u0275elementEnd();
      \u0275\u0275element(159, "path", 156)(160, "path", 157);
      \u0275\u0275elementStart(161, "g", 153);
      \u0275\u0275element(162, "path", 158);
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(163, "g", 153);
      \u0275\u0275element(164, "path", 159);
      \u0275\u0275elementEnd();
      \u0275\u0275element(165, "path", 160)(166, "path", 161)(167, "path", 162)(168, "path", 163)(169, "path", 164);
      \u0275\u0275elementStart(170, "g", 165);
      \u0275\u0275element(171, "path", 166);
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(172, "g", 165);
      \u0275\u0275element(173, "path", 167);
      \u0275\u0275elementEnd();
      \u0275\u0275element(174, "path", 168)(175, "path", 169)(176, "path", 170)(177, "path", 171)(178, "path", 172)(179, "path", 173);
      \u0275\u0275elementStart(180, "g", 165);
      \u0275\u0275element(181, "path", 174);
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(182, "g", 165);
      \u0275\u0275element(183, "path", 175);
      \u0275\u0275elementEnd();
      \u0275\u0275element(184, "path", 176)(185, "path", 177)(186, "path", 178)(187, "path", 179);
      \u0275\u0275elementStart(188, "g", 87);
      \u0275\u0275element(189, "path", 180);
      \u0275\u0275elementEnd();
      \u0275\u0275element(190, "path", 181)(191, "path", 182)(192, "path", 183)(193, "path", 184);
      \u0275\u0275elementStart(194, "mask", 185);
      \u0275\u0275element(195, "path", 186);
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(196, "g", 187);
      \u0275\u0275element(197, "path", 188)(198, "path", 189)(199, "path", 190)(200, "path", 191)(201, "path", 192)(202, "path", 193)(203, "path", 194)(204, "path", 195)(205, "path", 196)(206, "path", 197)(207, "path", 198)(208, "path", 199)(209, "path", 200);
      \u0275\u0275elementEnd();
      \u0275\u0275element(210, "path", 201)(211, "path", 202)(212, "path", 203)(213, "path", 204)(214, "path", 205);
      \u0275\u0275elementStart(215, "g", 7)(216, "mask", 206);
      \u0275\u0275element(217, "path", 207);
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(218, "g", 208);
      \u0275\u0275element(219, "path", 209)(220, "path", 210)(221, "path", 211)(222, "path", 212)(223, "path", 213)(224, "path", 214)(225, "path", 215)(226, "path", 216)(227, "path", 217)(228, "path", 218)(229, "path", 219)(230, "path", 220)(231, "path", 221)(232, "path", 222)(233, "path", 223)(234, "path", 224);
      \u0275\u0275elementEnd()();
      \u0275\u0275elementStart(235, "g", 87);
      \u0275\u0275element(236, "path", 225);
      \u0275\u0275elementEnd();
      \u0275\u0275element(237, "path", 226);
      \u0275\u0275elementStart(238, "g", 7)(239, "mask", 227);
      \u0275\u0275element(240, "path", 228);
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(241, "g", 229);
      \u0275\u0275element(242, "path", 64)(243, "path", 65)(244, "path", 66)(245, "path", 67)(246, "path", 68)(247, "path", 69)(248, "path", 70)(249, "path", 71)(250, "path", 72)(251, "path", 73)(252, "path", 75)(253, "path", 80)(254, "path", 81)(255, "path", 82)(256, "path", 83);
      \u0275\u0275elementEnd()();
      \u0275\u0275elementStart(257, "g", 87);
      \u0275\u0275element(258, "path", 230)(259, "path", 231);
      \u0275\u0275elementEnd();
      \u0275\u0275element(260, "path", 232);
      \u0275\u0275elementStart(261, "mask", 233);
      \u0275\u0275element(262, "path", 234);
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(263, "g", 235);
      \u0275\u0275element(264, "path", 236)(265, "path", 237)(266, "path", 238)(267, "path", 239)(268, "path", 240)(269, "path", 241)(270, "path", 242)(271, "path", 243)(272, "path", 244)(273, "path", 245)(274, "path", 246)(275, "path", 247)(276, "path", 248)(277, "path", 249);
      \u0275\u0275elementEnd();
      \u0275\u0275element(278, "path", 250)(279, "path", 251)(280, "path", 252)(281, "path", 253)(282, "path", 254)(283, "path", 255)(284, "path", 256)(285, "path", 257)(286, "path", 258)(287, "path", 259);
      \u0275\u0275elementEnd()();
      \u0275\u0275namespaceHTML();
      \u0275\u0275elementStart(288, "div", 260)(289, "h2", 261);
      \u0275\u0275text(290, " AI Trip Planner");
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(291, "p", 262);
      \u0275\u0275text(292, "Tell us about your dream Egypt journey and we'll create a personalized itinerary just for you");
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(293, "div", 263)(294, "div", 264);
      \u0275\u0275element(295, "div", 265);
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(296, "div");
      \u0275\u0275text(297, "Step\xA01\xA0of\xA09");
      \u0275\u0275elementEnd()()()();
      \u0275\u0275elementStart(298, "div", 266);
      \u0275\u0275element(299, "app-main-title", 267);
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(300, "div", 268)(301, "div", 269)(302, "span");
      \u0275\u0275namespaceSVG();
      \u0275\u0275elementStart(303, "svg", 270);
      \u0275\u0275element(304, "path", 271)(305, "path", 272);
      \u0275\u0275elementEnd()();
      \u0275\u0275namespaceHTML();
      \u0275\u0275elementStart(306, "span");
      \u0275\u0275text(307, "Cairo");
      \u0275\u0275elementEnd()();
      \u0275\u0275elementStart(308, "div", 269)(309, "span");
      \u0275\u0275namespaceSVG();
      \u0275\u0275elementStart(310, "svg", 270);
      \u0275\u0275element(311, "path", 271)(312, "path", 272);
      \u0275\u0275elementEnd()();
      \u0275\u0275namespaceHTML();
      \u0275\u0275elementStart(313, "span");
      \u0275\u0275text(314, "Cairo");
      \u0275\u0275elementEnd()();
      \u0275\u0275elementStart(315, "div", 269)(316, "span");
      \u0275\u0275namespaceSVG();
      \u0275\u0275elementStart(317, "svg", 270);
      \u0275\u0275element(318, "path", 271)(319, "path", 272);
      \u0275\u0275elementEnd()();
      \u0275\u0275namespaceHTML();
      \u0275\u0275elementStart(320, "span");
      \u0275\u0275text(321, "Cairo");
      \u0275\u0275elementEnd()();
      \u0275\u0275elementStart(322, "div", 269)(323, "span");
      \u0275\u0275namespaceSVG();
      \u0275\u0275elementStart(324, "svg", 270);
      \u0275\u0275element(325, "path", 271)(326, "path", 272);
      \u0275\u0275elementEnd()();
      \u0275\u0275namespaceHTML();
      \u0275\u0275elementStart(327, "span");
      \u0275\u0275text(328, "Cairo");
      \u0275\u0275elementEnd()();
      \u0275\u0275elementStart(329, "div", 269)(330, "span");
      \u0275\u0275namespaceSVG();
      \u0275\u0275elementStart(331, "svg", 270);
      \u0275\u0275element(332, "path", 271)(333, "path", 272);
      \u0275\u0275elementEnd()();
      \u0275\u0275namespaceHTML();
      \u0275\u0275elementStart(334, "span");
      \u0275\u0275text(335, "Cairo");
      \u0275\u0275elementEnd()()();
      \u0275\u0275elementStart(336, "div", 266)(337, "button", 273)(338, "span", 274);
      \u0275\u0275text(339, "Continue");
      \u0275\u0275elementEnd()()()()();
      \u0275\u0275element(340, "app-safety-emrg");
    }
    if (rf & 2) {
      \u0275\u0275advance(299);
      \u0275\u0275property("text", \u0275\u0275pureFunction0(2, _c08))("center", true);
    }
  }, dependencies: [SafetyEmrgComponent, MainTitleComponent], styles: ["\n\n.plannerSteps[_ngcontent-%COMP%] {\n  background:\n    linear-gradient(\n      90deg,\n      #FFBD45 71.23%,\n      #FFFFFF 174.3%);\n}\n.progress-bar[_ngcontent-%COMP%] {\n  width: 100%;\n  height: 20px;\n  background-color: rgba(255, 255, 255, 0.4156862745);\n  border-radius: 10px;\n  overflow: hidden;\n}\n.progress-bar-fill[_ngcontent-%COMP%] {\n  height: 100%;\n  background-color: white;\n  border-radius: 10px;\n  width: 20%;\n  transition: width 0.5s ease-in-out;\n}\n/*# sourceMappingURL=make-ur-trip.component.css.map */"] });
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(MakeUrTripComponent, [{
    type: Component,
    args: [{ selector: "app-make-ur-trip", imports: [SafetyEmrgComponent, MainTitleComponent], template: `<section class="bg-[#FFFAF2] py-10">\r
    <div class="w-[95%] md:w-[90%] lg:w-[70%] mx-auto ">\r
\r
        <div class="plannerSteps rounded-[24px] p-10 flex gap-10">\r
            <div class="hidden lg:block">\r
                <svg width="40" height="99" viewBox="0 0 59 99" fill="none" xmlns="http://www.w3.org/2000/svg">\r
                    <path\r
                        d="M23.0522 7.62017C24.0903 7.07402 25.1882 6.65 26.3239 6.35659L26.4857 6.06385L29.504 5.95184L29.6561 6.26482C29.6561 6.26482 31.7761 6.11211 34.2442 7.98692C36.7123 9.86172 37.232 14.5186 37.5132 16.4092C37.7944 18.2997 38.5621 24.4006 38.2299 26.2929C37.8978 28.1853 36.5832 28.5088 36.5832 28.5088C43.0243 32.3503 42.9267 43.4029 42.9267 43.4029C42.5825 46.2022 39.7338 47.2381 39.7338 47.2381C39.195 54.6862 35.3932 59.123 35.3932 59.123L32.2097 88.5683C35.3034 90.6523 35.528 95.3177 35.528 95.3177L21.5324 95.4213C21.5324 95.4213 21.5016 91.063 24.7261 88.6336L21.0418 59.2141C21.0418 59.2141 17.2223 55.0541 16.5655 48.0888C16.5655 48.0888 13.5407 46.9136 13.3022 44.3075C13.3022 44.3075 13.1035 32.5606 19.7834 29.038L19.5796 28.2721C19.2385 28.1417 18.9404 27.9192 18.7185 27.6293C18.4966 27.3394 18.3596 26.9936 18.3228 26.6304C18.3228 26.6304 17.3069 23.5263 20.1677 11.3754C20.1745 11.3759 21.3564 8.56849 23.0522 7.62017Z"\r
                        stroke="#FFDF00" stroke-width="4" stroke-miterlimit="10" />\r
                    <path\r
                        d="M39.8692 44.6578C39.8189 38.6255 40.3657 32.6835 37.4496 29.3673C35.4788 27.1249 30.5899 26.4083 27.972 26.429C25.4247 26.4491 21.127 27.569 19.2202 29.7319C16.2672 33.0797 16.3217 38.7005 16.3715 44.8481C16.4196 50.7544 18.2539 55.9939 21.0626 59.3204C22.1145 68.2801 23.8366 82.6609 24.735 88.7375C24.735 88.7375 21.8495 90.5031 21.5316 95.5418L28.5277 95.4761L35.5232 95.4207C35.1242 90.3874 32.209 88.6612 32.209 88.6612C33.0151 82.5705 34.4985 68.1914 35.4057 59.2237C38.1664 55.867 39.9172 50.5658 39.8692 44.6578Z"\r
                        fill="#DEA026" />\r
                    <g style="mix-blend-mode:multiply" opacity="0.1">\r
                        <mask id="mask0_343_15123" style="mask-type:luminance" maskUnits="userSpaceOnUse" x="16" y="26"\r
                            width="24" height="70">\r
                            <path\r
                                d="M39.8692 44.6578C39.8189 38.6255 40.3657 32.6835 37.4496 29.3673C35.4788 27.1249 30.5899 26.4083 27.972 26.429C25.4247 26.4491 21.127 27.569 19.2202 29.7319C16.2672 33.0797 16.3217 38.7005 16.3715 44.8481C16.4196 50.7544 18.2539 55.9939 21.0626 59.3204C22.1145 68.2801 23.8366 82.6609 24.735 88.7375C24.735 88.7375 21.8495 90.5031 21.5316 95.5418L28.5277 95.4761L35.5232 95.4207C35.1242 90.3874 32.209 88.6612 32.209 88.6612C33.0151 82.5705 34.4985 68.1914 35.4057 59.2237C38.1664 55.867 39.9172 50.5658 39.8692 44.6578Z"\r
                                fill="white" />\r
                        </mask>\r
                        <g mask="url(#mask0_343_15123)">\r
                            <path d="M48.7213 93.7932L7.78296 94.1226L7.79705 95.8742L48.7354 95.5448L48.7213 93.7932Z"\r
                                fill="#FDB521" />\r
                            <path d="M48.6693 87.2255L7.73096 87.5549L7.74856 89.7431L48.6869 89.4137L48.6693 87.2255Z"\r
                                fill="#FDB521" />\r
                            <path d="M48.4584 67.6041L7.41919 67.8298L7.43005 69.8046L48.4693 69.5788L48.4584 67.6041Z"\r
                                fill="#FDB521" />\r
                            <path d="M48.651 84.8161L7.71265 85.1455L7.71969 86.0204L48.658 85.691L48.651 84.8161Z"\r
                                fill="#FDB521" />\r
                            <path d="M48.6393 83.5017L7.70093 83.8311L7.70621 84.4877L48.6445 84.1583L48.6393 83.5017Z"\r
                                fill="#FDB521" />\r
                            <path d="M48.5419 82.3109L7.50269 82.5366L7.50631 83.1949L48.5455 82.9691L48.5419 82.3109Z"\r
                                fill="#FDB521" />\r
                            <path d="M48.6175 80.6564L7.6792 80.9858L7.68448 81.6425L48.6228 81.3131L48.6175 80.6564Z"\r
                                fill="#FDB521" />\r
                            <path d="M48.6041 79.1242L7.66577 79.4536L7.67105 80.1102L48.6094 79.7808L48.6041 79.1242Z"\r
                                fill="#FDB521" />\r
                            <path d="M48.5904 77.5915L7.6521 77.9209L7.65914 78.7958L48.5975 78.4664L48.5904 77.5915Z"\r
                                fill="#FDB521" />\r
                            <path d="M48.5804 76.277L7.64209 76.6064L7.64737 77.2631L48.5857 76.9337L48.5804 76.277Z"\r
                                fill="#FDB521" />\r
                            <path d="M48.5704 74.9638L7.63208 75.2932L7.63736 75.9498L48.5757 75.6204L48.5704 74.9638Z"\r
                                fill="#FDB521" />\r
                            <path d="M48.6629 86.3471L7.72461 86.6765L7.72989 87.3332L48.6682 87.0038L48.6629 86.3471Z"\r
                                fill="#FDB521" />\r
                            <path\r
                                d="M19.2897 91.7318C19.291 91.9356 19.2318 92.1352 19.1197 92.3054C19.0076 92.4757 18.8476 92.6089 18.6598 92.6882C18.4721 92.7676 18.265 92.7895 18.0648 92.7513C17.8646 92.713 17.6802 92.6163 17.5349 92.4734C17.3896 92.3304 17.2899 92.1476 17.2485 91.948C17.207 91.7484 17.2256 91.541 17.3019 91.352C17.3782 91.163 17.5089 91.0009 17.6773 90.886C17.8457 90.7712 18.0443 90.7089 18.2482 90.7069C18.3839 90.7055 18.5186 90.731 18.6445 90.7818C18.7704 90.8326 18.885 90.9078 18.9817 91.003C19.0785 91.0983 19.1555 91.2117 19.2084 91.3367C19.2612 91.4617 19.2888 91.596 19.2897 91.7318Z"\r
                                fill="#FDB521" />\r
                            <path\r
                                d="M22.9091 91.7015C22.9103 91.9053 22.8512 92.1049 22.7391 92.2752C22.627 92.4454 22.467 92.5786 22.2792 92.658C22.0914 92.7373 21.8844 92.7593 21.6842 92.721C21.484 92.6828 21.2996 92.586 21.1543 92.4431C21.009 92.3001 20.9093 92.1173 20.8679 91.9177C20.8264 91.7182 20.845 91.5108 20.9213 91.3218C20.9976 91.1328 21.1282 90.9706 21.2967 90.8558C21.4651 90.7409 21.6637 90.6786 21.8675 90.6766C22.0033 90.6752 22.138 90.7007 22.2639 90.7515C22.3897 90.8024 22.5043 90.8776 22.6011 90.9728C22.6979 91.068 22.7749 91.1814 22.8277 91.3064C22.8806 91.4315 22.9082 91.5657 22.9091 91.7015Z"\r
                                fill="#FDB521" />\r
                            <path\r
                                d="M26.5282 91.6729C26.5295 91.8767 26.4703 92.0764 26.3582 92.2466C26.2461 92.4168 26.0861 92.5501 25.8983 92.6294C25.7106 92.7088 25.5035 92.7307 25.3033 92.6924C25.1031 92.6542 24.9187 92.5575 24.7734 92.4145C24.6281 92.2716 24.5285 92.0887 24.487 91.8892C24.4455 91.6896 24.4641 91.4822 24.5405 91.2932C24.6168 91.1042 24.7474 90.942 24.9158 90.8272C25.0842 90.7124 25.2829 90.65 25.4867 90.648C25.6224 90.6467 25.7571 90.6722 25.883 90.723C26.0089 90.7738 26.1235 90.849 26.2203 90.9442C26.317 91.0394 26.394 91.1528 26.4469 91.2779C26.4997 91.4029 26.5274 91.5372 26.5282 91.6729Z"\r
                                fill="#FDB521" />\r
                            <path\r
                                d="M30.1356 91.6437C30.1369 91.8476 30.0778 92.0474 29.9656 92.2176C29.8534 92.3879 29.6933 92.5212 29.5055 92.6005C29.3176 92.6798 29.1105 92.7017 28.9102 92.6633C28.7099 92.6249 28.5255 92.528 28.3803 92.3849C28.235 92.2418 28.1355 92.0588 28.0942 91.8591C28.0529 91.6594 28.0718 91.452 28.1483 91.263C28.2249 91.074 28.3558 90.912 28.5244 90.7973C28.6931 90.6827 28.8919 90.6206 29.0958 90.6189C29.2314 90.6178 29.3659 90.6435 29.4916 90.6944C29.6173 90.7453 29.7317 90.8205 29.8282 90.9157C29.9248 91.0109 30.0017 91.1242 30.0544 91.2491C30.1072 91.374 30.1348 91.5081 30.1356 91.6437Z"\r
                                fill="#FDB521" />\r
                            <path\r
                                d="M33.7513 91.6133C33.753 91.8172 33.6941 92.017 33.5822 92.1875C33.4703 92.3579 33.3104 92.4914 33.1227 92.571C32.935 92.6506 32.7279 92.6728 32.5276 92.6348C32.3272 92.5968 32.1427 92.5002 31.9972 92.3573C31.8518 92.2144 31.7519 92.0316 31.7103 91.832C31.6687 91.6324 31.6872 91.4249 31.7634 91.2358C31.8396 91.0467 31.9702 90.8845 32.1387 90.7695C32.3071 90.6546 32.5058 90.5922 32.7097 90.5902C32.8453 90.5888 32.9799 90.6142 33.1057 90.6649C33.2314 90.7156 33.346 90.7907 33.4427 90.8857C33.5395 90.9807 33.6166 91.0939 33.6695 91.2188C33.7225 91.3436 33.7503 91.4777 33.7513 91.6133Z"\r
                                fill="#FDB521" />\r
                            <path\r
                                d="M37.3673 91.5845C37.3686 91.7884 37.3095 91.988 37.1973 92.1582C37.0852 92.3285 36.9252 92.4617 36.7375 92.541C36.5497 92.6204 36.3426 92.6423 36.1424 92.6041C35.9422 92.5658 35.7578 92.4691 35.6125 92.3261C35.4672 92.1832 35.3676 92.0004 35.3261 91.8008C35.2847 91.6012 35.3033 91.3938 35.3796 91.2048C35.4559 91.0158 35.5865 90.8537 35.7549 90.7388C35.9233 90.624 36.122 90.5616 36.3258 90.5596C36.4615 90.5583 36.5962 90.5838 36.7221 90.6346C36.848 90.6854 36.9626 90.7606 37.0594 90.8558C37.1561 90.951 37.2331 91.0644 37.286 91.1895C37.3388 91.3145 37.3665 91.4488 37.3673 91.5845Z"\r
                                fill="#FDB521" />\r
                            <path\r
                                d="M40.983 91.556C40.9843 91.7598 40.9252 91.9594 40.8131 92.1297C40.701 92.2999 40.5409 92.4331 40.3532 92.5125C40.1654 92.5918 39.9584 92.6137 39.7581 92.5755C39.5579 92.5373 39.3735 92.4405 39.2283 92.2976C39.083 92.1546 38.9833 91.9718 38.9418 91.7722C38.9004 91.5726 38.919 91.3653 38.9953 91.1763C39.0716 90.9873 39.2022 90.8251 39.3706 90.7103C39.539 90.5954 39.7377 90.5331 39.9415 90.5311C40.0773 90.5297 40.2119 90.5552 40.3378 90.606C40.4637 90.6569 40.5783 90.732 40.6751 90.8273C40.7719 90.9225 40.8489 91.0359 40.9017 91.1609C40.9546 91.286 40.9822 91.4202 40.983 91.556Z"\r
                                fill="#FDB521" />\r
                            <path\r
                                d="M16.478 74.3455C16.478 74.3455 16.487 74.2048 16.4885 74.1825C16.487 73.835 16.35 73.5018 16.1068 73.2535C15.8636 73.0053 15.5332 72.8617 15.1858 72.8531C14.474 72.8589 13.8994 73.516 13.9068 74.2296L13.9099 74.3677L16.478 74.3455Z"\r
                                fill="#FDB521" />\r
                            <path\r
                                d="M19.7058 74.3261C19.7058 74.3261 19.7149 74.1854 19.7076 74.1643C19.7066 73.8165 19.5699 73.4828 19.3266 73.2343C19.0834 72.9857 18.7528 72.8418 18.4051 72.8332C17.6916 72.8389 17.1186 73.4961 17.1244 74.2079C17.123 74.2302 17.1292 74.3477 17.1292 74.3477L19.7058 74.3261Z"\r
                                fill="#FDB521" />\r
                            <path\r
                                d="M22.9341 74.2931C22.9341 74.2931 22.9432 74.1524 22.9445 74.1318C22.9434 73.784 22.8067 73.4504 22.5635 73.2018C22.3202 72.9532 21.9896 72.8093 21.6419 72.8007C20.9284 72.8064 20.3572 73.4637 20.3613 74.1754C20.3598 74.1977 20.366 74.3152 20.366 74.3152L22.9341 74.2931Z"\r
                                fill="#FDB521" />\r
                            <path\r
                                d="M26.1621 74.267C26.1621 74.267 26.1712 74.1263 26.164 74.1052C26.1629 73.7574 26.0262 73.4238 25.7829 73.1752C25.5397 72.9266 25.2091 72.7827 24.8614 72.7741C24.1496 72.7799 23.5767 73.4371 23.5807 74.1488C23.5793 74.1711 23.5855 74.2886 23.5855 74.2886L26.1621 74.267Z"\r
                                fill="#FDB521" />\r
                            <path\r
                                d="M29.3904 74.2408C29.3904 74.2408 29.3995 74.1001 29.3922 74.079C29.3911 73.7318 29.2549 73.3987 29.0123 73.1503C28.7698 72.9018 28.4401 72.7576 28.0931 72.7481C27.3796 72.7538 26.8066 73.411 26.8124 74.1228C26.811 74.1451 26.8155 74.2625 26.8172 74.2626L29.3904 74.2408Z"\r
                                fill="#FDB521" />\r
                            <path\r
                                d="M32.6184 74.2147C32.6184 74.2147 32.6275 74.074 32.6288 74.0535C32.6277 73.7057 32.491 73.372 32.2478 73.1234C32.0045 72.8748 31.6739 72.731 31.3262 72.7223C30.6127 72.728 30.0398 73.3853 30.0455 74.0988C30.0441 74.1194 30.0503 74.2369 30.0503 74.2369L32.6184 74.2147Z"\r
                                fill="#FDB521" />\r
                            <path\r
                                d="M35.8464 74.1886C35.8464 74.1886 35.8555 74.048 35.8483 74.0268C35.8472 73.6791 35.7105 73.3454 35.4672 73.0968C35.224 72.8482 34.8934 72.7043 34.5457 72.6957C33.8322 72.7014 33.2593 73.3587 33.265 74.0704C33.2636 74.0927 33.2681 74.2102 33.2698 74.2103L35.8464 74.1886Z"\r
                                fill="#FDB521" />\r
                            <path\r
                                d="M39.0745 74.1625C39.0745 74.1625 39.0835 74.0219 39.0763 74.0007C39.0752 73.6529 38.9385 73.3193 38.6953 73.0707C38.452 72.8221 38.1214 72.6782 37.7737 72.6696C37.0602 72.6753 36.4873 73.3325 36.493 74.046C36.4916 74.0666 36.4978 74.1842 36.4978 74.1842L39.0745 74.1625Z"\r
                                fill="#FDB521" />\r
                            <path\r
                                d="M42.3008 74.1361C42.3008 74.1361 42.3098 73.9954 42.3112 73.9748C42.3101 73.627 42.1734 73.2934 41.9301 73.0448C41.6869 72.7962 41.3563 72.6523 41.0086 72.6437C40.2951 72.6494 39.7222 73.3067 39.7279 74.0184C39.7265 74.0407 39.7327 74.1583 39.7327 74.1583L42.3008 74.1361Z"\r
                                fill="#FDB521" />\r
                            <path\r
                                d="M16.4462 70.4056C16.4462 70.4188 16.4454 70.4319 16.4436 70.445C16.4514 71.2603 15.8773 71.9089 15.1656 71.9129C14.4539 71.917 13.8691 71.2885 13.8631 70.4733C13.8648 70.4476 13.8663 70.4235 13.8663 70.4235L16.4462 70.4056Z"\r
                                fill="#FDB521" />\r
                            <path\r
                                d="M19.6742 70.3794C19.6743 70.3931 19.6734 70.4069 19.6716 70.4205C19.6794 71.2341 19.1052 71.8844 18.3935 71.8884C17.6819 71.8925 17.0971 71.264 17.0894 70.4487C17.0894 70.4321 17.0905 70.4154 17.0926 70.3989L19.6742 70.3794Z"\r
                                fill="#FDB521" />\r
                            <path\r
                                d="M22.9074 70.3537C22.9074 70.3675 22.9066 70.3812 22.9047 70.3949C22.9126 71.2084 22.3385 71.857 21.6267 71.8628C20.9149 71.8686 20.3302 71.2383 20.3225 70.4231C20.3226 70.4064 20.3236 70.3898 20.3257 70.3733L22.9074 70.3537Z"\r
                                fill="#FDB521" />\r
                            <path\r
                                d="M26.1303 70.3271C26.1303 70.3409 26.1295 70.3546 26.1276 70.3683C26.1355 71.1818 25.5614 71.8304 24.8496 71.8362C24.1378 71.842 23.5533 71.21 23.5455 70.3947C23.5456 70.3781 23.5467 70.3615 23.5487 70.345L26.1303 70.3271Z"\r
                                fill="#FDB521" />\r
                            <path\r
                                d="M29.3586 70.2975C29.3586 70.2975 29.3576 70.3129 29.356 70.3369C29.3621 71.1521 28.7879 71.8024 28.0763 71.8047C27.3647 71.8071 26.7799 71.1785 26.7722 70.3633C26.7713 70.3466 26.7724 70.3299 26.7754 70.3135L29.3586 70.2975Z"\r
                                fill="#FDB521" />\r
                            <path\r
                                d="M32.5864 70.2749C32.5864 70.2881 32.5855 70.3012 32.5838 70.3143C32.5915 71.1296 32.0173 71.7799 31.3058 71.7822C30.5942 71.7846 30.0094 71.156 30.0017 70.3408C30.0018 70.3241 30.0028 70.3075 30.0049 70.291L32.5864 70.2749Z"\r
                                fill="#FDB521" />\r
                            <path\r
                                d="M35.8144 70.2488C35.8144 70.262 35.8136 70.2752 35.8119 70.2882C35.8179 71.1034 35.2454 71.7538 34.5338 71.7562C33.8222 71.7585 33.2375 71.13 33.2297 70.3147C33.2288 70.298 33.2299 70.2813 33.2329 70.2649L35.8144 70.2488Z"\r
                                fill="#FDB521" />\r
                            <path\r
                                d="M39.0409 70.2224C39.0425 70.2356 39.0417 70.2489 39.0384 70.2618C39.0461 71.0771 38.4719 71.7274 37.7603 71.7297C37.0488 71.7321 36.464 71.1035 36.4563 70.2883C36.4563 70.2716 36.4574 70.255 36.4595 70.2385L39.0409 70.2224Z"\r
                                fill="#FDB521" />\r
                            <path\r
                                d="M42.269 70.1963C42.2706 70.2095 42.2697 70.2229 42.2664 70.2358C42.2742 71.051 41.7 71.7013 40.9867 71.7036C40.2734 71.7058 39.6921 71.0775 39.6843 70.2622C39.6834 70.2455 39.6845 70.2288 39.6875 70.2125L42.269 70.1963Z"\r
                                fill="#FDB521" />\r
                            <path\r
                                d="M15.9101 67.7389C15.6746 67.979 15.3941 68.1703 15.0846 68.3017C14.7751 68.4331 14.4427 68.5021 14.1064 68.5048C13.7701 68.5074 13.4367 68.4436 13.1251 68.3171C12.8136 68.1906 12.5301 68.0038 12.2909 67.7674C12.0993 67.5793 11.9468 67.3553 11.8419 67.1082C11.737 66.861 11.6819 66.5957 11.6797 66.3272C11.6775 66.0588 11.7282 65.7925 11.829 65.5437C11.9298 65.2949 12.0787 65.0684 12.2671 64.8771C12.5708 64.5675 12.9851 64.3912 13.4189 64.3868C13.8526 64.3825 14.2703 64.5505 14.5802 64.854C14.827 65.0978 14.9672 65.4295 14.97 65.7764C14.9728 66.1233 14.8381 66.4572 14.5953 66.705C14.4004 66.9029 14.135 67.0152 13.8574 67.0173C13.5798 67.0194 13.3127 66.9112 13.1148 66.7164C13.0364 66.6393 12.974 66.5475 12.9311 66.4463C12.8881 66.345 12.8656 66.2364 12.8647 66.1264C12.8638 66.0164 12.8845 65.9074 12.9258 65.8055C12.967 65.7035 13.0279 65.6107 13.105 65.5324C13.1667 65.4698 13.2402 65.42 13.3211 65.3858C13.4021 65.3517 13.4889 65.3338 13.5768 65.3332C13.6647 65.3326 13.7518 65.3494 13.8332 65.3825C13.9146 65.4156 13.9886 65.4644 14.0511 65.5262C14.1015 65.5753 14.1416 65.6339 14.1692 65.6986C14.1968 65.7633 14.2113 65.8328 14.2119 65.9032C14.2125 65.9735 14.1991 66.0433 14.1726 66.1084C14.1461 66.1736 14.107 66.2328 14.0575 66.2828C13.978 66.3637 13.8696 66.4098 13.7562 66.4109C13.6427 66.412 13.5335 66.368 13.4525 66.2886C13.3874 66.2247 13.3503 66.1377 13.3494 66.0465C13.3485 65.9554 13.3839 65.8676 13.4476 65.8025"\r
                                stroke="#FDB521" stroke-miterlimit="10" />\r
                            <path\r
                                d="M19.3966 67.7105C19.1611 67.9504 18.8805 68.1414 18.571 68.2727C18.2615 68.404 17.9291 68.4729 17.5929 68.4756C17.2568 68.4782 16.9233 68.4145 16.6118 68.2881C16.3003 68.1617 16.0167 67.9751 15.7774 67.739C15.3913 67.3586 15.172 66.8405 15.1679 66.2985C15.1637 65.7565 15.375 65.235 15.7553 64.8488C15.9056 64.6953 16.0847 64.5729 16.2824 64.4886C16.48 64.4044 16.6923 64.3599 16.9071 64.3578C17.122 64.3556 17.3351 64.3958 17.5344 64.4761C17.7337 64.5564 17.9152 64.6752 18.0685 64.8257C18.3154 65.0692 18.4554 65.4007 18.458 65.7475C18.4605 66.0942 18.3252 66.4278 18.0819 66.6749C17.9857 66.7729 17.8711 66.851 17.7447 66.9047C17.6183 66.9584 17.4826 66.9867 17.3452 66.988C17.2079 66.9892 17.0717 66.9633 16.9443 66.9119C16.817 66.8604 16.701 66.7843 16.6031 66.688C16.4447 66.532 16.3547 66.3195 16.3529 66.0972C16.351 65.8748 16.4376 65.6609 16.5934 65.5023C16.6551 65.4397 16.7285 65.3899 16.8095 65.3558C16.8904 65.3216 16.9773 65.3037 17.0652 65.3031C17.1531 65.3025 17.2402 65.3193 17.3216 65.3524C17.4029 65.3855 17.477 65.4343 17.5395 65.4961C17.5899 65.5452 17.63 65.6038 17.6576 65.6685C17.6852 65.7332 17.6997 65.8028 17.7003 65.8731C17.7009 65.9434 17.6875 66.0132 17.661 66.0783C17.6345 66.1435 17.5954 66.2028 17.5459 66.2527C17.5065 66.293 17.4595 66.3252 17.4076 66.3473C17.3558 66.3694 17.3001 66.3811 17.2437 66.3816C17.1873 66.3821 17.1314 66.3715 17.0791 66.3504C17.0269 66.3292 16.9793 66.298 16.9391 66.2584C16.8743 66.1943 16.8376 66.1072 16.837 66.016C16.8364 65.9249 16.872 65.8373 16.936 65.7724"\r
                                stroke="#FDB521" stroke-miterlimit="10" />\r
                            <path\r
                                d="M22.8832 67.6822C22.6476 67.922 22.3671 68.113 22.0577 68.2444C21.7482 68.3757 21.4159 68.4447 21.0798 68.4475C20.7436 68.4503 20.4102 68.3868 20.0986 68.2607C19.7871 68.1346 19.5034 67.9483 19.2638 67.7124C18.8791 67.3312 18.661 66.813 18.6576 66.2713C18.6541 65.7296 18.8654 65.2087 19.2452 64.8225C19.549 64.5128 19.9632 64.3365 20.397 64.3321C20.8307 64.3278 21.2485 64.4958 21.5584 64.7993C21.6809 64.9197 21.7786 65.063 21.8457 65.2212C21.9128 65.3793 21.948 65.5491 21.9494 65.7209C21.9509 65.8926 21.9184 66.063 21.8539 66.2222C21.7894 66.3814 21.6941 66.5263 21.5735 66.6486C21.4773 66.7469 21.3626 66.8252 21.236 66.8791C21.1094 66.933 20.9735 66.9613 20.8359 66.9625C20.6984 66.9638 20.562 66.9378 20.4345 66.8862C20.307 66.8346 20.1909 66.7583 20.093 66.6617C19.935 66.5058 19.8453 66.2936 19.8435 66.0717C19.8417 65.8498 19.9279 65.6362 20.0832 65.4777C20.2079 65.351 20.3778 65.279 20.5555 65.2775C20.7333 65.276 20.9043 65.3452 21.0311 65.4699C21.0812 65.5191 21.1212 65.5778 21.1486 65.6424C21.1761 65.7071 21.1905 65.7766 21.1911 65.8469C21.1917 65.9172 21.1785 65.9868 21.1521 66.052C21.1257 66.1171 21.0867 66.1764 21.0374 66.2265C20.998 66.2668 20.9511 66.299 20.8992 66.3211C20.8473 66.3432 20.7916 66.3549 20.7353 66.3554C20.6789 66.3559 20.623 66.3453 20.5707 66.3242C20.5184 66.303 20.4709 66.2717 20.4307 66.2322C20.3664 66.1682 20.33 66.0814 20.3294 65.9907C20.3288 65.9 20.364 65.8127 20.4275 65.7479"\r
                                stroke="#FDB521" stroke-miterlimit="10" />\r
                            <path\r
                                d="M26.37 67.6537C26.1345 67.8937 25.8541 68.0849 25.5446 68.2164C25.2351 68.3478 24.9028 68.4169 24.5666 68.4197C24.2304 68.4225 23.8969 68.359 23.5853 68.2327C23.2737 68.1064 22.9901 67.9199 22.7506 67.6839C22.3641 67.3035 22.1445 66.7851 22.1401 66.2428C22.1357 65.7005 22.3467 65.1786 22.727 64.7919C23.0307 64.4823 23.445 64.3059 23.8788 64.3016C24.3125 64.2972 24.7302 64.4653 25.0401 64.7688C25.1627 64.8891 25.2603 65.0325 25.3274 65.1906C25.3945 65.3487 25.4298 65.5185 25.4312 65.6903C25.4326 65.8621 25.4001 66.0324 25.3356 66.1916C25.2711 66.3508 25.1758 66.4957 25.0553 66.6181C24.959 66.7164 24.8443 66.7947 24.7178 66.8485C24.5912 66.9024 24.4553 66.9308 24.3177 66.932C24.1802 66.9332 24.0437 66.9072 23.9162 66.8556C23.7887 66.804 23.6727 66.7277 23.5747 66.6311C23.4963 66.5538 23.434 66.4617 23.3912 66.3602C23.3485 66.2587 23.3262 66.1498 23.3256 66.0397C23.325 65.9295 23.3462 65.8204 23.3879 65.7184C23.4295 65.6165 23.4909 65.5238 23.5685 65.4456C23.6932 65.3189 23.8631 65.2469 24.0408 65.2454C24.2186 65.244 24.3897 65.3132 24.5164 65.4378C24.6178 65.5376 24.6754 65.6735 24.6765 65.8157C24.6777 65.9579 24.6223 66.0948 24.5226 66.1962C24.4426 66.2769 24.3338 66.3227 24.2201 66.3234C24.1065 66.3242 23.9971 66.2798 23.916 66.2001C23.8517 66.1361 23.8153 66.0494 23.8147 65.9587C23.8141 65.868 23.8493 65.7807 23.9128 65.7159"\r
                                stroke="#FDB521" stroke-miterlimit="10" />\r
                            <path\r
                                d="M29.8547 67.6269C29.6193 67.867 29.3387 68.0582 29.0292 68.1896C28.7197 68.3211 28.3873 68.3901 28.051 68.3927C27.7148 68.3954 27.3813 68.3316 27.0697 68.2051C26.7582 68.0785 26.4747 67.8917 26.2355 67.6554C26.0439 67.4671 25.8913 67.2429 25.7864 66.9957C25.6815 66.7484 25.6264 66.4829 25.6242 66.2143C25.622 65.9457 25.6728 65.6793 25.7736 65.4304C25.8744 65.1814 26.0233 64.9548 26.2118 64.7634C26.5156 64.4538 26.9298 64.2774 27.3636 64.2731C27.7973 64.2687 28.2151 64.4368 28.525 64.7403C28.6475 64.8606 28.7452 65.004 28.8123 65.1621C28.8794 65.3202 28.9146 65.49 28.916 65.6618C28.9174 65.8335 28.885 66.0039 28.8205 66.1631C28.7559 66.3223 28.6607 66.4672 28.5401 66.5896C28.4437 66.6876 28.329 66.7658 28.2025 66.8195C28.0759 66.8732 27.94 66.9015 27.8025 66.9027C27.6651 66.904 27.5287 66.8781 27.4012 66.8266C27.2737 66.7751 27.1576 66.699 27.0596 66.6026C26.9812 66.5255 26.9187 66.4337 26.8758 66.3325C26.8329 66.2313 26.8103 66.1226 26.8094 66.0126C26.8085 65.9027 26.8293 65.7936 26.8705 65.6917C26.9117 65.5898 26.9727 65.497 27.0498 65.4186C27.1745 65.2919 27.3444 65.2199 27.5221 65.2184C27.6999 65.217 27.8709 65.2862 27.9977 65.4108C28.0986 65.5108 28.1559 65.6466 28.1571 65.7887C28.1583 65.9308 28.1032 66.0675 28.0039 66.1691C27.9239 66.2499 27.8151 66.2957 27.7014 66.2964C27.5877 66.2971 27.4784 66.2528 27.3973 66.1731C27.333 66.1091 27.2966 66.0223 27.296 65.9316C27.2954 65.8409 27.3306 65.7537 27.3941 65.6888"\r
                                stroke="#FDB521" stroke-miterlimit="10" />\r
                            <path\r
                                d="M33.3412 67.5983C33.1058 67.8384 32.8253 68.0296 32.5158 68.1611C32.2062 68.2925 31.8738 68.3615 31.5375 68.3641C31.2013 68.3668 30.8678 68.303 30.5563 68.1765C30.2447 68.0499 29.9612 67.8631 29.722 67.6268C29.5305 67.4387 29.3779 67.2147 29.273 66.9675C29.1682 66.7204 29.1131 66.455 29.1108 66.1866C29.1086 65.9182 29.1594 65.6519 29.2602 65.4031C29.3609 65.1543 29.5098 64.9278 29.6982 64.7365C30.002 64.4269 30.4163 64.2505 30.85 64.2462C31.2838 64.2419 31.7015 64.4099 32.0114 64.7134C32.2586 64.957 32.399 65.2887 32.4019 65.6358C32.4047 65.9828 32.2696 66.3168 32.0264 66.5644C31.8333 66.76 31.571 66.8718 31.2962 66.8757C31.0213 66.8796 30.756 66.7752 30.5574 66.5851C30.479 66.508 30.4166 66.4162 30.3737 66.315C30.3308 66.2138 30.3082 66.1051 30.3073 65.9951C30.3064 65.8852 30.3271 65.7761 30.3684 65.6742C30.4096 65.5723 30.4705 65.4795 30.5477 65.4011C30.6723 65.2744 30.8422 65.2024 31.02 65.2009C31.1978 65.1994 31.3688 65.2687 31.4956 65.3933C31.5965 65.4933 31.6538 65.6291 31.655 65.7712C31.6562 65.9132 31.6011 66.05 31.5018 66.1516C31.4218 66.2324 31.313 66.2782 31.1993 66.2789C31.0856 66.2796 30.9763 66.2353 30.8952 66.1556C30.8306 66.0918 30.7939 66.0051 30.7929 65.9144C30.792 65.8237 30.827 65.7363 30.8903 65.6712"\r
                                stroke="#FDB521" stroke-miterlimit="10" />\r
                            <path\r
                                d="M36.8278 67.57C36.5922 67.8098 36.3117 68.0009 36.0022 68.1322C35.6927 68.2635 35.3603 68.3324 35.0241 68.3351C34.6879 68.3377 34.3545 68.274 34.043 68.1476C33.7314 68.0212 33.4479 67.8346 33.2086 67.5984C32.8224 67.2181 32.6032 66.6999 32.599 66.1579C32.5949 65.6159 32.8062 65.0945 33.1865 64.7083C33.3366 64.5548 33.5156 64.4324 33.7131 64.3482C33.9105 64.264 34.1227 64.2195 34.3374 64.2173C34.5521 64.2152 34.7651 64.2554 34.9643 64.3356C35.1634 64.4159 35.3448 64.5346 35.498 64.685C35.7452 64.9286 35.8856 65.2604 35.8884 65.6074C35.8912 65.9545 35.7562 66.2885 35.513 66.536C35.4167 66.6339 35.302 66.7119 35.1755 66.7655C35.0491 66.819 34.9133 66.8472 34.776 66.8482C34.6387 66.8493 34.5025 66.8233 34.3752 66.7717C34.2479 66.7201 34.1321 66.6439 34.0343 66.5475C33.9559 66.4704 33.8934 66.3786 33.8505 66.2774C33.8076 66.1762 33.785 66.0675 33.7841 65.9575C33.7832 65.8476 33.804 65.7385 33.8452 65.6366C33.8864 65.5347 33.9474 65.4419 34.0245 65.3635C34.1492 65.2368 34.3191 65.1648 34.4968 65.1633C34.6746 65.1618 34.8456 65.231 34.9724 65.3557C35.0735 65.4557 35.1308 65.5917 35.1316 65.7339C35.1325 65.876 35.0768 66.0127 34.9769 66.1139C34.9376 66.1541 34.8906 66.186 34.8389 66.208C34.7871 66.2299 34.7315 66.2414 34.6753 66.2418C34.6191 66.2422 34.5633 66.2314 34.5113 66.2102C34.4592 66.1889 34.4119 66.1576 34.372 66.118C34.3075 66.0542 34.2707 65.9675 34.2698 65.8768C34.2688 65.7861 34.3038 65.6987 34.3671 65.6336"\r
                                stroke="#FDB521" stroke-miterlimit="10" />\r
                            <path\r
                                d="M40.3145 67.5416C40.0789 67.7815 39.7984 67.9726 39.4889 68.1038C39.1794 68.2351 38.847 68.3041 38.5108 68.3067C38.1746 68.3094 37.8412 68.2457 37.5297 68.1193C37.2181 67.9929 36.9346 67.8062 36.6953 67.5701C36.3093 67.1897 36.09 66.6718 36.0855 66.1299C36.0811 65.588 36.2918 65.0665 36.6715 64.6798C36.9755 64.3706 37.3897 64.1945 37.8233 64.1902C38.2569 64.1859 38.6745 64.3536 38.9846 64.6567C39.2319 64.9003 39.3723 65.232 39.3751 65.5791C39.3779 65.9261 39.2429 66.2601 38.9997 66.5077C38.8052 66.7053 38.5402 66.8176 38.263 66.8201C37.9857 66.8226 37.7188 66.715 37.5208 66.5209C37.3624 66.3649 37.2724 66.1524 37.2706 65.93C37.2688 65.7077 37.3553 65.4937 37.5112 65.3351C37.5727 65.2724 37.6461 65.2225 37.727 65.1882C37.8079 65.1538 37.8948 65.1358 37.9826 65.1351C38.0705 65.1343 38.1577 65.1509 38.2391 65.1839C38.3206 65.2169 38.3947 65.2656 38.4574 65.3272C38.5587 65.427 38.6163 65.5629 38.6175 65.7051C38.6187 65.8473 38.5633 65.9842 38.4636 66.0856C38.3838 66.1666 38.2751 66.2127 38.1614 66.2138C38.0477 66.2148 37.9382 66.1708 37.8569 66.0912C37.7921 66.0272 37.7553 65.94 37.7547 65.8489C37.7542 65.7578 37.7898 65.6701 37.8538 65.6053"\r
                                stroke="#FDB521" stroke-miterlimit="10" />\r
                            <path\r
                                d="M43.801 67.5132C43.5655 67.753 43.2849 67.9441 42.9754 68.0754C42.6659 68.2067 42.3335 68.2756 41.9973 68.2783C41.6611 68.2809 41.3277 68.2172 41.0162 68.0908C40.7047 67.9644 40.4211 67.7778 40.1818 67.5416C39.9904 67.3535 39.8378 67.1296 39.7329 66.8825C39.628 66.6354 39.5728 66.3701 39.5704 66.1017C39.5681 65.8333 39.6186 65.5671 39.7191 65.3182C39.8196 65.0694 39.9682 64.8427 40.1563 64.6513C40.4603 64.342 40.8745 64.166 41.3081 64.1616C41.7417 64.1573 42.1593 64.3251 42.4695 64.6281C42.7167 64.8717 42.8571 65.2035 42.8599 65.5505C42.8627 65.8976 42.7277 66.2316 42.4845 66.4791C42.29 66.6767 42.025 66.7891 41.7478 66.7915C41.4706 66.794 41.2037 66.6864 41.0057 66.4923C40.9271 66.4153 40.8646 66.3236 40.8215 66.2225C40.7784 66.1213 40.7557 66.0126 40.7546 65.9026C40.7535 65.7927 40.7741 65.6836 40.8152 65.5816C40.8563 65.4796 40.9172 65.3867 40.9942 65.3082C41.1189 65.1815 41.2888 65.1095 41.4665 65.108C41.6443 65.1065 41.8153 65.1757 41.9421 65.3004C41.9922 65.3496 42.0322 65.4083 42.0596 65.473C42.0871 65.5376 42.1015 65.6071 42.1021 65.6774C42.1027 65.7477 42.0894 65.8174 42.0631 65.8825C42.0367 65.9476 41.9977 66.0069 41.9484 66.057C41.909 66.0973 41.8621 66.1295 41.8102 66.1516C41.7583 66.1737 41.7026 66.1854 41.6462 66.1859C41.5899 66.1864 41.534 66.1758 41.4817 66.1547C41.4294 66.1335 41.3819 66.1023 41.3417 66.0627C41.2774 65.9987 41.241 65.9119 41.2404 65.8212C41.2398 65.7305 41.275 65.6432 41.3385 65.5784"\r
                                stroke="#FDB521" stroke-miterlimit="10" />\r
                            <path d="M49.8404 59.8051L7.26416 60.0393L7.28348 63.5511L49.8598 63.3169L49.8404 59.8051Z"\r
                                stroke="#FDB521" stroke-width="3.00734" stroke-miterlimit="10" />\r
                            <path d="M48.4588 60.9524L9.70874 61.2642L9.71402 61.9208L48.4641 61.609L48.4588 60.9524Z"\r
                                fill="#FDB521" />\r
                            <path\r
                                d="M18.4994 58.7849L17.4012 56.8227L18.4676 54.8433L20.6339 54.8263L21.7339 56.7886L20.6658 58.7678L18.4994 58.7849Z"\r
                                fill="#FDB521" />\r
                            <path\r
                                d="M29.4746 58.6951L28.3763 56.7346L29.4427 54.7552L31.609 54.7381L32.7091 56.6987L31.6409 58.6797L29.4746 58.6951Z"\r
                                fill="#FDB521" />\r
                            <path\r
                                d="M40.4495 58.6067L39.3511 56.6462L40.4175 54.6668L42.5839 54.6497L43.684 56.6103L42.6158 58.5896L40.4495 58.6067Z"\r
                                fill="#FDB521" />\r
                            <path\r
                                d="M25.1483 54.9675L25.2442 55.8315L25.5061 55.0026L25.421 55.8687L25.8488 55.1108L25.5852 55.9396L26.1629 55.2879L25.7317 56.0455L26.4317 55.5274L25.8541 56.1775L26.6456 55.8168L25.944 56.3331L26.7951 56.1434L26.0018 56.5039L26.8722 56.4963L26.0213 56.6826L26.875 56.8548L26.0047 56.8607L26.8039 57.2085L25.9505 57.0329L26.6586 57.5385L25.8612 57.1891L26.4503 57.8299L25.7422 57.3244L26.1849 58.0729L25.5975 57.4322L25.8751 58.2562L25.4342 57.506L25.5336 58.3703L25.2578 57.5446L25.1761 58.411L25.0785 57.5468L24.8166 58.3757L24.9035 57.5097L24.4739 58.2675L24.7375 57.4387L24.1615 58.0906L24.5909 57.3345L23.891 57.851L24.4686 57.2009L23.6771 57.5616L24.3787 57.0452L23.5293 57.2351L24.3208 56.8744L23.4504 56.8838L24.3014 56.6957L23.4477 56.5236L24.318 56.5177L23.5204 56.1717L24.3722 56.3455L23.6641 55.8399L24.4615 56.1893L23.8725 55.5467L24.5805 56.054L24.1379 55.3037L24.7251 55.9479L24.4493 55.1222L24.8883 55.874L24.7909 55.0082L25.0649 55.8337L25.1483 54.9675Z"\r
                                fill="#FDB521" />\r
                            <path\r
                                d="M36.2526 54.8772L36.3483 55.7429L36.6103 54.9123L36.5252 55.7784L36.953 55.0205L36.691 55.8511L37.2671 55.1992L36.8376 55.9553L37.536 55.4371L36.9583 56.0871L37.7499 55.7265L37.0499 56.2429L37.8992 56.0548L37.1061 56.4136L37.9765 56.406L37.1256 56.5923L37.9791 56.7662L37.1088 56.7721L37.9082 57.1182L37.0548 56.9426L37.7629 57.4481L36.9672 57.0988L37.5545 57.7413L36.8465 57.234L37.289 57.9843L36.7017 57.3418L36.9793 58.1659L36.5385 57.4157L36.6378 58.28L36.362 57.4543L36.2803 58.3206L36.1827 57.4565L35.9209 58.2854L36.006 57.4193L35.5782 58.1772L35.8418 57.3484L35.2657 58.0003L35.6952 57.2442L34.9951 57.7623L35.5729 57.1106L34.7812 57.4729L35.4829 56.9566L34.6336 57.1448L35.425 56.7858L34.5546 56.7934L35.4056 56.6054L34.552 56.4332L35.4223 56.4273L34.6246 56.0814L35.4764 56.2551L34.7682 55.7513L35.5657 56.099L34.9766 55.4581L35.6847 55.9637L35.242 55.2151L35.8293 55.8576L35.5536 55.0319L35.9926 55.7837L35.8951 54.9178L36.1692 55.7434L36.2526 54.8772Z"\r
                                fill="#FDB521" />\r
                            <path\r
                                d="M5.46069 52.8885C5.46069 52.8885 8.46353 51.5731 11.9053 51.5453C15.3471 51.5174 18.8056 53.1253 22.035 53.1854C25.2644 53.2455 30.4965 50.9645 33.1227 51.0287C35.7489 51.093 41.6217 53.5422 45.1082 53.5154C48.5947 53.4887 51.1892 51.3995 51.5197 51.4828"\r
                                stroke="#FDB521" stroke-width="7" stroke-miterlimit="10" />\r
                            <path d="M49.2128 45.8417L8.05444 46.1729L8.06854 47.9245L49.2269 47.5933L49.2128 45.8417Z"\r
                                fill="#FDB521" />\r
                            <path d="M49.1642 39.7101L8.00586 40.0413L8.0182 41.5746L49.1765 41.2434L49.1642 39.7101Z"\r
                                fill="#FDB521" />\r
                            <path d="M49.1425 37.0846L7.98413 37.4158L7.98766 37.8541L49.146 37.5229L49.1425 37.0846Z"\r
                                fill="#FDB521" />\r
                            <path d="M49.1308 35.5502L7.97241 35.8813L7.9777 36.538L49.136 36.2068L49.1308 35.5502Z"\r
                                fill="#FDB521" />\r
                            <path d="M49.1188 34.2374L7.96045 34.5686L7.96398 35.0069L49.1223 34.6758L49.1188 34.2374Z"\r
                                fill="#FDB521" />\r
                            <path d="M49.1073 32.7037L7.94897 33.0349L7.9525 33.4732L49.1108 33.1421L49.1073 32.7037Z"\r
                                fill="#FDB521" />\r
                            <path d="M49.1323 31.6002L7.87256 31.8271L7.87498 32.2666L49.1347 32.0396L49.1323 31.6002Z"\r
                                fill="#FDB521" />\r
                            <path d="M49.0836 29.8593L7.92529 30.1904L7.93058 30.8471L49.0889 30.5159L49.0836 29.8593Z"\r
                                fill="#FDB521" />\r
                            <path d="M49.0734 28.5443L7.91504 28.8755L7.92032 29.5321L49.0787 29.201L49.0734 28.5443Z"\r
                                fill="#FDB521" />\r
                            <path d="M49.0617 27.0123L7.90332 27.3435L7.9086 28.0001L49.067 27.669L49.0617 27.0123Z"\r
                                fill="#FDB521" />\r
                            <path d="M49.1502 38.1779L8.21191 38.5073L8.21895 39.3823L49.1573 39.0529L49.1502 38.1779Z"\r
                                fill="#FDB521" />\r
                            <path\r
                                d="M16.3205 43.8475C16.3217 44.0513 16.2626 44.2509 16.1505 44.4212C16.0384 44.5914 15.8783 44.7246 15.6906 44.804C15.5028 44.8833 15.2958 44.9052 15.0955 44.867C14.8953 44.8288 14.7109 44.732 14.5657 44.5891C14.4204 44.4461 14.3207 44.2633 14.2792 44.0637C14.2378 43.8642 14.2564 43.6568 14.3327 43.4678C14.409 43.2788 14.5396 43.1166 14.708 43.0018C14.8764 42.8869 15.0751 42.8246 15.2789 42.8226C15.4147 42.8212 15.5493 42.8467 15.6752 42.8975C15.8011 42.9484 15.9157 43.0236 16.0125 43.1188C16.1093 43.214 16.1863 43.3274 16.2391 43.4524C16.292 43.5775 16.3196 43.7117 16.3205 43.8475Z"\r
                                fill="#FDB521" />\r
                            <path\r
                                d="M19.9362 43.8189C19.9374 44.0227 19.8783 44.2224 19.7662 44.3926C19.6541 44.5628 19.4941 44.696 19.3063 44.7754C19.1185 44.8547 18.9115 44.8767 18.7113 44.8384C18.5111 44.8002 18.3267 44.7035 18.1814 44.5605C18.0361 44.4175 17.9364 44.2347 17.895 44.0352C17.8535 43.8356 17.8721 43.6282 17.9484 43.4392C18.0247 43.2502 18.1553 43.088 18.3237 42.9732C18.4922 42.8584 18.6908 42.796 18.8946 42.794C19.0304 42.7927 19.1651 42.8181 19.291 42.869C19.4168 42.9198 19.5314 42.995 19.6282 43.0902C19.725 43.1854 19.802 43.2988 19.8548 43.4239C19.9077 43.5489 19.9353 43.6832 19.9362 43.8189Z"\r
                                fill="#FDB521" />\r
                            <path\r
                                d="M23.5504 43.79C23.5517 43.9939 23.4926 44.1936 23.3804 44.3639C23.2682 44.5342 23.1081 44.6674 22.9202 44.7467C22.7324 44.826 22.5252 44.8479 22.325 44.8095C22.1247 44.7712 21.9403 44.6743 21.7951 44.5311C21.6498 44.388 21.5503 44.205 21.509 44.0053C21.4677 43.8057 21.4866 43.5982 21.5631 43.4092C21.6397 43.2202 21.7706 43.0582 21.9392 42.9436C22.1079 42.8289 22.3067 42.7669 22.5106 42.7652C22.6462 42.7641 22.7807 42.7897 22.9064 42.8406C23.0321 42.8916 23.1465 42.9668 23.243 43.062C23.3396 43.1571 23.4165 43.2704 23.4692 43.3954C23.522 43.5203 23.5496 43.6544 23.5504 43.79Z"\r
                                fill="#FDB521" />\r
                            <path\r
                                d="M27.1664 43.7596C27.168 43.9635 27.1091 44.1633 26.9973 44.3337C26.8854 44.5042 26.7255 44.6377 26.5377 44.7173C26.35 44.7969 26.1429 44.8191 25.9426 44.781C25.7423 44.743 25.5577 44.6464 25.4123 44.5035C25.2668 44.3607 25.1669 44.1779 25.1253 43.9782C25.0837 43.7786 25.1022 43.5712 25.1784 43.3821C25.2547 43.193 25.3853 43.0307 25.5537 42.9158C25.7221 42.8008 25.9209 42.7384 26.1247 42.7364C26.2604 42.735 26.3949 42.7605 26.5207 42.8112C26.6465 42.8619 26.761 42.9369 26.8578 43.0319C26.9545 43.127 27.0316 43.2402 27.0845 43.365C27.1375 43.4899 27.1653 43.624 27.1664 43.7596Z"\r
                                fill="#FDB521" />\r
                            <path\r
                                d="M30.7821 43.731C30.7834 43.9348 30.7242 44.1345 30.6121 44.3047C30.5 44.475 30.34 44.6082 30.1522 44.6875C29.9645 44.7669 29.7574 44.7888 29.5572 44.7505C29.357 44.7123 29.1726 44.6156 29.0273 44.4726C28.882 44.3297 28.7824 44.1468 28.7409 43.9473C28.6994 43.7477 28.718 43.5403 28.7944 43.3513C28.8707 43.1623 29.0013 43.0001 29.1697 42.8853C29.3381 42.7705 29.5368 42.7081 29.7406 42.7061C29.8763 42.7048 30.011 42.7303 30.1369 42.7811C30.2628 42.8319 30.3774 42.9071 30.4742 43.0023C30.5709 43.0975 30.6479 43.2109 30.7008 43.336C30.7536 43.461 30.7813 43.5953 30.7821 43.731Z"\r
                                fill="#FDB521" />\r
                            <path\r
                                d="M34.3978 43.7022C34.3991 43.906 34.34 44.1057 34.2279 44.2759C34.1158 44.4461 33.9557 44.5794 33.768 44.6587C33.5802 44.738 33.3732 44.76 33.1729 44.7217C32.9727 44.6835 32.7883 44.5868 32.6431 44.4438C32.4978 44.3008 32.3981 44.118 32.3566 43.9185C32.3152 43.7189 32.3338 43.5115 32.4101 43.3225C32.4864 43.1335 32.617 42.9713 32.7854 42.8565C32.9538 42.7417 33.1525 42.6793 33.3563 42.6773C33.4921 42.676 33.6267 42.7014 33.7526 42.7523C33.8785 42.8031 33.9931 42.8783 34.0899 42.9735C34.1866 43.0687 34.2637 43.1821 34.3165 43.3072C34.3694 43.4322 34.397 43.5665 34.3978 43.7022Z"\r
                                fill="#FDB521" />\r
                            <path\r
                                d="M38.0119 43.6734C38.0131 43.8772 37.954 44.0769 37.8419 44.2471C37.7298 44.4173 37.5697 44.5505 37.382 44.6299C37.1942 44.7092 36.9872 44.7312 36.787 44.6929C36.5867 44.6547 36.4024 44.558 36.2571 44.415C36.1118 44.272 36.0121 44.0892 35.9706 43.8897C35.9292 43.6901 35.9478 43.4827 36.0241 43.2937C36.1004 43.1047 36.231 42.9425 36.3994 42.8277C36.5678 42.7129 36.7665 42.6505 36.9703 42.6485C37.1061 42.6472 37.2408 42.6726 37.3666 42.7235C37.4925 42.7743 37.6071 42.8495 37.7039 42.9447C37.8007 43.0399 37.8777 43.1533 37.9305 43.2783C37.9834 43.4034 38.011 43.5376 38.0119 43.6734Z"\r
                                fill="#FDB521" />\r
                            <path\r
                                d="M41.6278 43.6429C41.6291 43.8467 41.5699 44.0464 41.4578 44.2166C41.3457 44.3868 41.1857 44.52 40.9979 44.5994C40.8102 44.6787 40.6031 44.7007 40.4029 44.6624C40.2027 44.6242 40.0183 44.5275 39.873 44.3845C39.7277 44.2415 39.6281 44.0587 39.5866 43.8591C39.5451 43.6596 39.5637 43.4522 39.6401 43.2632C39.7164 43.0742 39.847 42.912 40.0154 42.7972C40.1838 42.6823 40.3825 42.62 40.5863 42.618C40.722 42.6166 40.8567 42.6421 40.9826 42.693C41.1085 42.7438 41.2231 42.819 41.3199 42.9142C41.4166 43.0094 41.4936 43.1228 41.5465 43.2478C41.5993 43.3729 41.627 43.5071 41.6278 43.6429Z"\r
                                fill="#FDB521" />\r
                            <path\r
                                d="M22.0423 49.0104L22.0991 49.5187L22.2528 49.0325L22.2029 49.5392L22.4537 49.0955L22.3001 49.5816L22.6383 49.1986L22.3856 49.644L22.7962 49.3397L22.4582 49.721L22.9214 49.5097L22.5108 49.8123L23.0089 49.7014L22.544 49.9126L23.0542 49.9076L22.5562 50.0167L23.056 50.1196L22.5459 50.1229L23.0135 50.3253L22.5136 50.2241L22.9303 50.5197L22.4612 50.3155L22.8073 50.691L22.3924 50.3938L22.6517 50.8342L22.3073 50.4572L22.4691 50.9413L22.2115 50.501L22.2684 51.0076L22.1084 50.5236L22.0584 51.032L22.0016 50.5236L21.8497 51.0099L21.8996 50.5032L21.6487 50.947L21.8024 50.4608L21.4642 50.8438L21.7167 50.4002L21.3062 50.7027L21.6443 50.3214L21.181 50.5344L21.5916 50.2302L21.0935 50.341L21.5585 50.1298L21.0465 50.1347L21.5462 50.0257L21.0463 49.9246L21.5564 49.9213L21.0873 49.717L21.5871 49.8199L21.1721 49.5227L21.6395 49.7285L21.2951 49.3515L21.7101 49.6487L21.4508 49.2082L21.795 49.587L21.6333 49.1028L21.891 49.5415L21.8323 49.0347L21.994 49.5189L22.0423 49.0104Z"\r
                                fill="#FDB521" />\r
                        </g>\r
                    </g>\r
                    <g style="mix-blend-mode:multiply" opacity="0.4">\r
                        <path\r
                            d="M39.8632 41.5982C39.9374 46.3797 30.0846 45.8133 30.0846 45.8133L30.0675 45.8915C29.5066 45.4539 28.7622 44.977 28.3907 45.1822L28.2138 45.548L30.8445 40.0125C32.2149 40.3988 33.9088 39.5331 34.6383 37.9971C35.4912 36.2037 35.1119 34.3654 33.7548 33.7198C32.3525 33.0541 30.5428 33.9244 29.7177 35.661C29.3283 36.4243 29.1956 37.2929 29.3392 38.1377C29.1525 38.3198 28.9052 38.4265 28.6447 38.4375L28.5845 39.2105C29.385 39.2724 29.994 38.5899 30.061 38.5116L30.1973 38.3481L30.1396 38.148C29.9582 37.5145 30.0575 36.7491 30.4165 35.9902C31.0464 34.6631 32.4225 33.9457 33.4203 34.42C34.378 34.8745 34.5977 36.2753 33.9343 37.6692C33.2708 39.063 31.7303 39.6321 30.8028 39.1898L30.4535 39.0226L27.8947 44.406L25.5099 34.7988L25.4893 34.7183L23.6134 32.6887L23.204 33.1326L23.5076 33.3933L23.5045 33.4414L20.8408 45.3672L21.6598 45.4889L23.3814 33.6143L22.6278 45.6237L23.4895 45.6172L23.3908 33.4685L24.4553 45.4659L25.3046 45.3311L23.4079 33.4179L24.9056 35.0355L27.4505 45.311C27.2922 45.3611 25.9301 45.809 25.3895 46.5252C23.011 46.5734 16.3844 46.358 16.3807 42.4338C16.3807 42.4338 14.0204 36.2957 17.4487 32.8425C16.2966 36.0979 16.3338 40.3292 16.3698 44.8481C16.3824 46.5918 16.5587 48.3304 16.8962 50.0411C18.6189 50.7069 21.1757 51.0474 24.9725 50.5618L24.2471 52.0878L24.9457 52.4205L25.8884 50.4366C26.2867 50.3761 26.6961 50.3061 27.1197 50.2283L27.0764 50.0446C27.1575 50.0821 27.2458 50.1013 27.3352 50.1008C27.4245 50.1003 27.5127 50.0802 27.5933 50.0418C27.684 49.9977 27.7852 49.9508 27.8899 49.9042C28.139 49.9943 28.4099 50.0944 28.665 50.1987L29.0479 51.741L28.6979 51.8252L28.8784 52.5793L28.5022 52.6705L28.6214 53.1725L30.882 52.6292L30.7626 52.1289L29.3386 52.4677L30.3882 52.2185L30.2095 51.4645L29.6846 51.5909L29.4124 50.4691C29.7561 50.481 30.1077 50.185 30.4392 49.7447C34.8456 50.3578 37.7035 49.9547 39.5565 49.187C39.7873 47.6883 39.8965 46.1734 39.8831 44.657C39.8471 40.2725 40.1246 35.9409 39.1617 32.6284"\r
                            fill="#FDB521" />\r
                    </g>\r
                    <g style="mix-blend-mode:soft-light">\r
                        <path\r
                            d="M29.5573 94.5985L22.5561 94.6639C22.8808 89.6274 25.8366 89.2013 25.8366 89.2013C24.9331 83.1244 23.1364 67.4951 22.0835 58.5508C19.275 55.2226 17.4407 49.9832 17.3927 44.0751C17.343 37.9258 17.2902 32.3051 20.2398 28.9571C20.3624 28.8186 20.4951 28.6842 20.6362 28.5537C20.1094 28.8812 19.6308 29.2805 19.2144 29.7402C16.2613 33.088 16.3159 38.7071 16.3657 44.8547C16.4138 50.761 18.2482 56.0005 21.0568 59.327C22.1143 68.2801 23.8364 82.6609 24.7348 88.7375C24.7348 88.7375 21.8494 90.5031 21.5314 95.5418L28.5275 95.4761L35.523 95.4207C35.511 95.1274 35.4821 94.8351 35.4365 94.5452L29.5573 94.5985Z"\r
                            fill="#FBCF74" />\r
                    </g>\r
                    <path\r
                        d="M37.7366 17.9945C37.0195 11.778 36.209 6.26176 28.2951 6.32169C20.5255 6.38747 19.7236 11.798 18.8951 18.0234C17.5508 28.186 17.3958 29.3077 25.1739 28.6826C25.0261 28.1329 24.9497 27.5664 24.9467 26.9971C24.9449 26.7834 24.9535 26.5703 24.972 26.3631C23.0482 25.5311 22.1798 23.8249 21.7906 21.6311C21.5373 22.0867 21.1498 22.3804 20.7085 22.3847L20.5644 22.3754C20.531 22.3705 20.4981 22.3626 20.466 22.3518L20.4454 22.3505C20.4211 22.3419 20.3976 22.3311 20.3752 22.3184L20.3586 22.3087C20.3354 22.295 20.3139 22.2786 20.2945 22.2598L20.2768 22.2414C20.259 22.2241 20.2435 22.2045 20.2306 22.1833C20.0462 21.8907 20.2326 21.3498 20.6978 20.9215C19.3617 19.4694 19.418 18.3826 20.6761 18.3725C20.8324 18.3757 20.9865 18.411 21.1286 18.4762C21.2708 18.5414 21.3981 18.635 21.5026 18.7513C20.6018 16.1576 22.0607 12.7669 22.3579 12.1109C22.3336 12.0991 22.3135 12.08 22.3007 12.0562C22.2878 12.0324 22.2827 12.0052 22.2861 11.9783C22.2896 11.9515 22.3014 11.9264 22.3198 11.9067C22.3383 11.8869 22.3625 11.8735 22.3891 11.8683C24.2132 11.5326 26.0632 11.3574 27.9178 11.3445C29.9526 11.3209 31.9847 11.4958 33.9855 11.8666C34.0022 11.8698 34.018 11.8763 34.0322 11.8856C34.0463 11.8949 34.0585 11.907 34.068 11.921C34.0775 11.9351 34.0841 11.9509 34.0875 11.9675C34.0909 11.9841 34.091 12.0012 34.0877 12.0179C34.0836 12.0404 34.0734 12.0613 34.0584 12.0786C34.0433 12.0958 34.0239 12.1086 34.0022 12.1157C34.2693 12.7014 35.6772 15.9789 34.925 18.5883C35.1282 18.3751 35.4074 18.2507 35.7018 18.2422C36.96 18.2321 37.0329 19.3185 35.7218 20.7912C36.1942 21.2127 36.3886 21.7506 36.2094 22.0457C36.1962 22.0672 36.1805 22.087 36.1625 22.1047L36.1457 22.1242L36.084 22.1737L36.0662 22.1828C36.0441 22.1961 36.0209 22.2073 35.9968 22.2163L35.9774 22.2236C35.9451 22.2358 35.9116 22.2446 35.8775 22.2499L35.8535 22.2484C35.8139 22.2537 35.774 22.2569 35.734 22.2579C35.2756 22.2611 34.8703 21.949 34.6103 21.4654C34.202 23.818 33.2306 25.6329 31.0749 26.4465C31.0885 26.6093 31.095 26.7751 31.098 26.9424C31.1027 27.5028 31.0378 28.0616 30.9046 28.606C39.2324 29.341 38.9611 28.4984 37.7366 17.9945Z"\r
                        fill="#005286" />\r
                    <mask id="mask1_343_15123" style="mask-type:luminance" maskUnits="userSpaceOnUse" x="18" y="6"\r
                        width="21" height="23">\r
                        <path\r
                            d="M37.7366 17.9945C37.0195 11.778 36.209 6.26176 28.2951 6.32169C20.5255 6.38747 19.7236 11.798 18.8951 18.0234C17.5508 28.186 17.3958 29.3077 25.1739 28.6826C25.0261 28.1329 24.9497 27.5664 24.9467 26.9971C24.9449 26.7834 24.9535 26.5703 24.972 26.3631C23.0482 25.5311 22.1798 23.8249 21.7906 21.6311C21.5373 22.0867 21.1498 22.3804 20.7085 22.3847L20.5644 22.3754C20.531 22.3705 20.4981 22.3626 20.466 22.3518L20.4454 22.3505C20.4211 22.3419 20.3976 22.3311 20.3752 22.3184L20.3586 22.3087C20.3354 22.295 20.3139 22.2786 20.2945 22.2598L20.2768 22.2414C20.259 22.2241 20.2435 22.2045 20.2306 22.1833C20.0462 21.8907 20.2326 21.3498 20.6978 20.9215C19.3617 19.4694 19.418 18.3826 20.6761 18.3725C20.8324 18.3757 20.9865 18.411 21.1286 18.4762C21.2708 18.5414 21.3981 18.635 21.5026 18.7513C20.6018 16.1576 22.0607 12.7669 22.3579 12.1109C22.3336 12.0991 22.3135 12.08 22.3007 12.0562C22.2878 12.0324 22.2827 12.0052 22.2861 11.9783C22.2896 11.9515 22.3014 11.9264 22.3198 11.9067C22.3383 11.8869 22.3625 11.8735 22.3891 11.8683C24.2132 11.5326 26.0632 11.3574 27.9178 11.3445C29.9526 11.3209 31.9847 11.4958 33.9855 11.8666C34.0022 11.8698 34.018 11.8763 34.0322 11.8856C34.0463 11.8949 34.0585 11.907 34.068 11.921C34.0775 11.9351 34.0841 11.9509 34.0875 11.9675C34.0909 11.9841 34.091 12.0012 34.0877 12.0179C34.0836 12.0404 34.0734 12.0613 34.0584 12.0786C34.0433 12.0958 34.0239 12.1086 34.0022 12.1157C34.2693 12.7014 35.6772 15.9789 34.925 18.5883C35.1282 18.3751 35.4074 18.2507 35.7018 18.2422C36.96 18.2321 37.0329 19.3185 35.7218 20.7912C36.1942 21.2127 36.3886 21.7506 36.2094 22.0457C36.1962 22.0672 36.1805 22.087 36.1625 22.1047L36.1457 22.1242L36.084 22.1737L36.0662 22.1828C36.0441 22.1961 36.0209 22.2073 35.9968 22.2163L35.9774 22.2236C35.9451 22.2358 35.9116 22.2446 35.8775 22.2499L35.8535 22.2484C35.8139 22.2537 35.774 22.2569 35.734 22.2579C35.2756 22.2611 34.8703 21.949 34.6103 21.4654C34.202 23.818 33.2306 25.6329 31.0749 26.4465C31.0885 26.6093 31.095 26.7751 31.098 26.9424C31.1027 27.5028 31.0378 28.0616 30.9046 28.606C39.2324 29.341 38.9611 28.4984 37.7366 17.9945Z"\r
                            fill="white" />\r
                    </mask>\r
                    <g mask="url(#mask1_343_15123)">\r
                        <path\r
                            d="M36.0188 10.3887C35.84 10.0326 35.6352 9.69005 35.4062 9.36392C33.5102 9.38121 33.181 11.8164 33.181 11.8164L33.9376 11.81C34.2256 10.7089 35.3268 10.4612 36.0188 10.3887Z"\r
                            fill="#0B3659" />\r
                        <path\r
                            d="M31.0993 11.4532C31.0993 11.4532 31.3992 8.43215 33.5212 7.44586L33.3666 6.55738L31.8155 6.56934C30.7757 7.95895 30.1516 9.61514 30.0159 11.3454L31.0993 11.4532Z"\r
                            fill="#0B3659" />\r
                        <path d="M27.5472 11.1913L27.0324 5.95076L29.0988 5.93412L28.6231 11.0677L27.5472 11.1913Z"\r
                            fill="#0B3659" />\r
                        <path\r
                            d="M34.1497 13.3275C34.1497 13.3275 36.6854 12.6056 37.5636 12.7707L37.5731 13.9324C37.5731 13.9324 35.3844 13.8412 34.3056 14.1162L34.1497 13.3275Z"\r
                            fill="#0B3659" />\r
                        <path d="M39.169 16.0686L31.9265 16.1084L31.9301 16.7667L39.1727 16.7268L39.169 16.0686Z"\r
                            fill="#0B3659" />\r
                        <path d="M39.182 18.4831L31.9395 18.5229L31.9455 19.6206L39.188 19.5808L39.182 18.4831Z"\r
                            fill="#0B3659" />\r
                        <path d="M39.1625 21.1797L31.9377 21.2378L31.9466 22.3328L39.1713 22.2746L39.1625 21.1797Z"\r
                            fill="#0B3659" />\r
                        <path d="M39.1842 24.0259L31.9595 24.084L31.9665 24.9589L39.1912 24.9008L39.1842 24.0259Z"\r
                            fill="#0B3659" />\r
                        <path d="M39.2039 26.4341L30.2275 26.5063L30.2363 27.6013L39.2127 27.5291L39.2039 26.4341Z"\r
                            fill="#0B3659" />\r
                        <path\r
                            d="M20.1852 10.5169C20.3588 10.1568 20.5584 9.80982 20.7826 9.47881C22.6784 9.46495 23.0385 11.8946 23.0385 11.8946L22.2819 11.9009C21.9837 10.8086 20.8788 10.5788 20.1852 10.5169Z"\r
                            fill="#0B3659" />\r
                        <path\r
                            d="M25.1206 11.5016C25.1206 11.5016 24.7742 8.48549 22.6359 7.53285L22.776 6.6427L24.3272 6.62902C25.3888 8.00245 26.0394 9.64867 26.2035 11.3768L25.1206 11.5016Z"\r
                            fill="#0B3659" />\r
                        <path d="M28.6674 11.1825L29.0988 5.93412L27.0324 5.95076L27.5908 11.0752L28.6674 11.1825Z"\r
                            fill="#0B3659" />\r
                        <path\r
                            d="M22.1302 13.426C22.1302 13.426 19.8281 12.7419 18.7347 12.9228L18.7442 14.0845C18.7442 14.0845 20.9173 13.9628 22.0082 14.2226L22.1302 13.426Z"\r
                            fill="#0B3659" />\r
                        <path d="M24.4515 16.0454L17.4451 16.1018L17.4504 16.7584L24.4568 16.7021L24.4515 16.0454Z"\r
                            fill="#0B3659" />\r
                        <path d="M24.4717 18.4519L17.4653 18.5083L17.4741 19.6033L24.4805 19.5469L24.4717 18.4519Z"\r
                            fill="#0B3659" />\r
                        <path d="M24.4912 21.4211L17.4692 21.4597L17.4753 22.5574L24.4972 22.5188L24.4912 21.4211Z"\r
                            fill="#0B3659" />\r
                        <path d="M24.5169 24.145L17.5105 24.2014L17.5175 25.0764L24.5239 25.02L24.5169 24.145Z"\r
                            fill="#0B3659" />\r
                        <path d="M26.0683 26.5402L17.5303 26.6089L17.5391 27.7039L26.0771 27.6352L26.0683 26.5402Z"\r
                            fill="#0B3659" />\r
                    </g>\r
                    <g style="mix-blend-mode:multiply" opacity="0.8">\r
                        <path\r
                            d="M36.5115 19.6571C36.3072 20.0715 36.0435 20.4537 35.7286 20.7917C36.201 21.2132 36.3954 21.7511 36.2162 22.0462C36.203 22.0677 36.1873 22.0875 36.1693 22.1052L36.1525 22.1248L36.0908 22.1742L36.073 22.1834C36.0509 22.1966 36.0277 22.2078 36.0036 22.2168L35.9842 22.2242C35.9519 22.2363 35.9184 22.2451 35.8843 22.2505L35.8603 22.2489C35.8207 22.2543 35.7808 22.2575 35.7408 22.2584C35.2824 22.2616 34.8771 21.9495 34.6171 21.466C34.2088 23.8185 33.2374 25.6335 31.0817 26.447C31.0953 26.6098 31.1018 26.7756 31.1048 26.9429C31.1096 27.5033 31.0446 28.0621 30.9114 28.6065C31.254 28.6372 31.5727 28.6629 31.8847 28.6865C31.8917 28.5784 31.8988 28.4686 31.8904 28.3578C31.8894 28.1855 31.8809 28.0248 31.8672 27.862C34.0231 27.0467 34.9944 25.2334 35.4028 22.8792C35.6628 23.3627 36.0697 23.6766 36.5265 23.6716C36.5671 23.6714 36.6076 23.6683 36.6477 23.6622L36.6717 23.6638C36.7049 23.6579 36.7377 23.6497 36.7698 23.6391L36.7892 23.6317C36.8134 23.6221 36.8366 23.6104 36.8586 23.5966L36.8765 23.5874C36.8985 23.5729 36.9192 23.5563 36.9382 23.538L36.9567 23.5185C36.9736 23.5003 36.9887 23.4805 37.0018 23.4594C37.1811 23.1643 36.9866 22.6264 36.5159 22.2068C37.8198 20.7388 37.7449 19.6557 36.5115 19.6571Z"\r
                            fill="#538FA8" />\r
                        <path\r
                            d="M20.6982 20.9133C20.6336 20.8454 20.5743 20.7778 20.5183 20.7104C20.5353 20.8124 20.5629 20.9124 20.6007 21.0086C20.6314 20.9865 20.6634 20.9455 20.6982 20.9133Z"\r
                            fill="#538FA8" />\r
                        <path\r
                            d="M24.9607 27.3411C24.9543 27.227 24.9477 27.1146 24.9468 26.9957C24.9451 26.782 24.9536 26.5689 24.9722 26.3617C24.2258 26.0469 23.5743 25.543 23.082 24.8997C23.4397 25.8887 24.0963 26.7419 24.9607 27.3411Z"\r
                            fill="#538FA8" />\r
                        <path\r
                            d="M21.7905 21.6313C21.6791 21.8389 21.5247 22.0204 21.3376 22.1636C21.3842 22.2166 21.4322 22.2731 21.4838 22.3281C21.0187 22.7546 20.8322 23.2972 21.0167 23.5882C21.0306 23.6092 21.046 23.6292 21.0628 23.648L21.0823 23.6665C21.102 23.6841 21.1228 23.7004 21.1446 23.7153L21.1617 23.7164C21.1847 23.7297 21.2087 23.741 21.2336 23.7503L21.2525 23.7515C21.2846 23.7621 21.3175 23.77 21.3509 23.7751L21.3749 23.7766C21.4153 23.7818 21.456 23.7845 21.4967 23.7845C21.6444 23.7798 21.7898 23.746 21.9244 23.6849C22.059 23.6238 22.1802 23.5367 22.281 23.4285C22.0597 22.8467 21.8955 22.2448 21.7905 21.6313Z"\r
                            fill="#538FA8" />\r
                        <path\r
                            d="M34.7457 13.4074L34.4885 13.3616C34.9382 14.6963 35.4382 16.799 34.9232 18.5883C35.1264 18.3751 35.4056 18.2507 35.7 18.2422C35.7758 18.242 35.8514 18.2468 35.9265 18.2568C35.9023 15.8264 34.7419 13.4399 34.7419 13.4399L34.755 13.5303C34.74 13.4949 34.7248 13.4647 34.7126 13.4398L34.7457 13.4074Z"\r
                            fill="#538FA8" />\r
                    </g>\r
                    <path\r
                        d="M37.5279 33.2827C37.5595 37.1208 33.4601 40.2672 28.3639 40.3073C23.2677 40.3473 19.1098 37.2698 19.0869 33.4304C19.064 29.591 19.8954 26.4734 28.2508 26.4058C36.753 26.3321 37.4895 29.4423 37.5279 33.2827Z"\r
                        fill="#C68A2B" />\r
                    <path\r
                        d="M37.5187 33.077C37.5489 36.8032 33.4435 39.8561 28.351 39.893C23.2584 39.9298 19.1064 36.9474 19.0762 33.2212C19.046 29.4951 19.8871 26.4677 28.2422 26.4052C36.7529 26.332 37.4885 29.3509 37.5187 33.077Z"\r
                        fill="#F8B518" />\r
                    <path\r
                        d="M36.9875 32.9515C37.016 36.4639 33.1475 39.3427 28.3477 39.3812C23.5479 39.4197 19.6336 36.5973 19.6046 33.0934C19.5755 29.5896 20.3682 26.7261 28.2444 26.6637C36.2671 26.5987 36.9586 29.4459 36.9875 32.9515Z"\r
                        stroke="#DEA026" stroke-width="2" stroke-miterlimit="10" />\r
                    <path\r
                        d="M36.5731 32.5682C36.6003 35.9134 32.9078 38.6554 28.3422 38.6935C23.7767 38.7316 20.0412 36.0482 20.0123 32.7028C19.9834 29.3574 20.7478 26.6385 28.2432 26.5775C35.8868 26.5156 36.5459 29.2229 36.5731 32.5682Z"\r
                        fill="#B27E2B" />\r
                    <path\r
                        d="M35.5669 31.9298C35.5908 34.8718 32.3519 37.283 28.3291 37.3199C24.3062 37.3568 21.0291 34.9923 21.0067 32.0522C20.9844 29.1121 21.6468 26.7208 28.2445 26.6621C34.9642 26.6096 35.5446 28.9897 35.5669 31.9298Z"\r
                        fill="#F8B518" />\r
                    <path\r
                        d="M35.106 31.676C35.1281 34.4335 32.0921 36.6907 28.3245 36.7217C24.557 36.7527 21.487 34.5411 21.4648 31.787C21.4425 29.0329 22.0659 26.7907 28.2445 26.7412C34.5403 26.6906 35.0839 28.9202 35.106 31.676Z"\r
                        stroke="#DEA026" stroke-width="2" stroke-miterlimit="10" />\r
                    <path\r
                        d="M34.6401 31.4221C34.6605 33.99 31.8324 36.0952 28.32 36.1237C24.8076 36.1522 21.9482 34.0937 21.9278 31.524C21.9075 28.9544 22.4863 26.8695 28.2462 26.8223C34.1128 26.775 34.6197 28.8524 34.6401 31.4221Z"\r
                        fill="#B27E2B" />\r
                    <path\r
                        d="M33.7738 30.9115C33.7925 33.1331 31.3463 34.9529 28.3112 34.9777C25.2762 35.0025 22.802 33.222 22.7831 31.0038C22.7642 28.7857 23.2665 26.9784 28.2456 26.9394C33.3197 26.8945 33.7568 28.6917 33.7738 30.9115Z"\r
                        fill="#F8B518" />\r
                    <path\r
                        d="M32.6571 30.9205C32.6721 32.6906 30.727 34.1396 28.3055 34.1591C25.884 34.1787 23.9169 32.7617 23.9018 30.9916C23.8868 29.2216 24.2809 27.7846 28.2534 27.753C32.2949 27.7207 32.6436 29.1523 32.6571 30.9205Z"\r
                        stroke="#DEA026" stroke-width="2" stroke-miterlimit="10" />\r
                    <path\r
                        d="M32.4723 30.0181C32.4869 31.7157 30.6177 33.1076 28.2962 33.1268C25.9747 33.1459 24.085 31.7838 24.0704 30.0861C24.0558 28.3885 24.441 27.0094 28.2464 26.9792C32.1242 26.9484 32.4595 28.3205 32.4723 30.0181Z"\r
                        fill="#B27E2B" />\r
                    <path\r
                        d="M31.5027 29.5094C31.5132 30.8692 30.0167 31.9837 28.1589 31.9983C26.301 32.0129 24.7833 30.9194 24.7759 29.5649C24.7685 28.2105 25.0708 27.1017 28.1179 27.076C31.2235 27.0523 31.4852 28.1509 31.5027 29.5094Z"\r
                        fill="#F8B518" />\r
                    <path\r
                        d="M33.9544 11.8939L33.9675 11.9843C33.9553 11.9533 33.9412 11.923 33.9251 11.8937L33.958 11.8649C31.9661 11.4968 29.9432 11.3225 27.9177 11.3445C26.072 11.3537 24.2306 11.5231 22.4142 11.851C22.4054 11.8666 22.3975 11.8828 22.3904 11.8994C22.177 12.3507 20.5481 15.9475 21.5194 18.6491L22.0998 14.2423C24.0244 13.8695 25.9797 13.6778 27.9401 13.6697C30.0664 13.6456 32.1896 13.8403 34.2761 14.2505L34.852 18.6767C35.8442 15.7658 33.9544 11.8939 33.9544 11.8939Z"\r
                        fill="#FFC841" />\r
                    <path\r
                        d="M33.9601 11.9942L33.9343 11.9926C31.9477 11.6239 29.9299 11.45 27.9096 11.4732C26.0712 11.4821 24.2371 11.6521 22.4283 11.9811C22.3948 11.9873 22.3602 11.98 22.3321 11.9607C22.3039 11.9415 22.2846 11.9119 22.2782 11.8784C22.272 11.8444 22.2796 11.8094 22.2992 11.781C22.3187 11.7525 22.3488 11.733 22.3827 11.7267C24.2063 11.3965 26.0554 11.2276 27.9085 11.2217C29.9427 11.1966 31.9744 11.3709 33.9746 11.7419C34.0087 11.7441 34.0406 11.7598 34.0632 11.7855C34.0857 11.8112 34.0972 11.8448 34.095 11.8789C34.0928 11.913 34.0771 11.9449 34.0514 11.9674C34.0257 11.99 33.9921 12.0015 33.958 11.9993L33.9601 11.9942Z"\r
                        fill="#E89524" />\r
                    <path\r
                        d="M22.0927 20.2328C22.1021 21.3428 21.4839 22.2486 20.7083 22.2554C19.9327 22.2623 20.0242 21.4035 20.6964 20.7836C19.362 19.3316 19.4166 18.2447 20.6764 18.2346C21.4451 18.2274 22.0764 19.1225 22.0927 20.2328Z"\r
                        fill="#EFA41F" />\r
                    <g style="mix-blend-mode:multiply">\r
                        <path\r
                            d="M21.4152 18.5304C21.7798 18.9734 21.9741 19.532 21.9631 20.1057C21.9707 21.2155 21.3525 22.1213 20.5787 22.1265C20.4569 22.1322 20.336 22.1042 20.2291 22.0454C20.2845 22.118 20.3579 22.1749 20.442 22.2105C20.5261 22.2462 20.618 22.2593 20.7087 22.2486C21.4843 22.2418 22.1025 21.3359 22.0931 20.226C22.0875 19.5108 21.8163 18.8818 21.4152 18.5304Z"\r
                            fill="#E6D5C0" />\r
                    </g>\r
                    <path\r
                        d="M21.663 19.9228C21.6242 19.8587 21.5797 19.7981 21.53 19.742C21.4803 19.6843 21.4262 19.6307 21.3681 19.5817C21.3344 19.554 21.2993 19.5281 21.2628 19.5043C21.2265 19.4795 21.1865 19.4597 21.1483 19.4366C21.1073 19.4181 21.0652 19.4022 21.0222 19.3888C20.9808 19.3754 20.938 19.3668 20.8947 19.3634L20.8329 19.3594L20.7746 19.3557C20.7372 19.3548 20.6999 19.3587 20.6636 19.3674C20.6303 19.3756 20.599 19.3805 20.5726 19.3891L20.5064 19.4279L20.5723 19.3943C20.5989 19.3822 20.6303 19.3756 20.6638 19.364C20.6998 19.3509 20.7374 19.3429 20.7756 19.3402L20.8381 19.3322L20.9033 19.3364C20.9492 19.3342 20.9953 19.3372 21.0405 19.3452C21.0871 19.3551 21.1329 19.3684 21.1775 19.3851C21.221 19.4051 21.2664 19.4218 21.308 19.4452C21.3484 19.4675 21.3876 19.4919 21.4256 19.5182C21.4928 19.5648 21.5563 19.6167 21.6154 19.6734C21.6732 19.7303 21.7269 19.7913 21.7759 19.856L21.663 19.9228Z"\r
                        fill="#C8812A" />\r
                    <path\r
                        d="M21.5707 19.7256L21.5276 19.7538C21.4903 19.7806 21.4546 19.8094 21.4204 19.8399C21.3968 19.8591 21.3763 19.8819 21.3525 19.9045C21.3291 19.9288 21.3078 19.9551 21.2889 19.983L21.2584 20.0276L21.2364 20.0761C21.2281 20.092 21.2223 20.1091 21.2193 20.1267C21.2147 20.144 21.2135 20.1621 21.2159 20.1799C21.2146 20.2152 21.2212 20.2503 21.2351 20.2827C21.2531 20.3138 21.2743 20.3429 21.2984 20.3695C21.3262 20.392 21.3504 20.4176 21.3785 20.4367L21.4615 20.4851C21.4848 20.4993 21.5094 20.5112 21.535 20.5208L21.5937 20.5453L21.6439 20.5675L21.5916 20.5503L21.5308 20.5326C21.5041 20.5256 21.4781 20.5158 21.4534 20.5035L21.3631 20.4615C21.3309 20.4427 21.3 20.4217 21.2707 20.3987C21.2402 20.3712 21.2128 20.3406 21.1887 20.3073C21.1669 20.2684 21.1538 20.2253 21.1504 20.1808C21.1484 20.159 21.1498 20.137 21.1546 20.1156C21.1566 20.0936 21.1615 20.0719 21.1691 20.0511L21.1902 19.9905L21.2195 19.9372C21.2378 19.9036 21.2589 19.8715 21.2825 19.8414C21.305 19.8135 21.3257 19.7856 21.3478 19.7629C21.37 19.7402 21.4306 19.6821 21.4562 19.6579L21.5018 19.6195L21.5707 19.7256Z"\r
                        fill="#C8812A" />\r
                    <path\r
                        d="M21.0188 21.6056C20.9843 21.6405 20.9407 21.6651 20.8929 21.6767C20.8451 21.6883 20.7951 21.6863 20.7484 21.671C20.7017 21.6557 20.6601 21.6278 20.6284 21.5902C20.5967 21.5527 20.5761 21.5071 20.5688 21.4585C20.5616 21.4099 20.568 21.3602 20.5874 21.315C20.6067 21.2699 20.6383 21.231 20.6785 21.2027C20.7187 21.1745 20.766 21.158 20.8151 21.1551C20.8641 21.1522 20.913 21.1631 20.9563 21.1864C21.0192 21.2344 21.0609 21.305 21.0726 21.3833C21.0842 21.4615 21.065 21.5413 21.0188 21.6056Z"\r
                        fill="#7B5020" />\r
                    <path\r
                        d="M34.3136 20.1337C34.3229 21.2454 34.956 22.1389 35.735 22.134C36.5139 22.1291 36.4056 21.2711 35.723 20.6639C37.0336 19.1981 36.9612 18.103 35.7014 18.1131C34.9242 18.1181 34.3128 19.0244 34.3136 20.1337Z"\r
                        fill="#EFA41F" />\r
                    <g style="mix-blend-mode:multiply">\r
                        <path\r
                            d="M34.9652 18.4204C34.6078 18.8692 34.4226 19.4309 34.4428 20.0042C34.4504 21.114 35.0852 22.0093 35.8642 22.0027C35.9866 22.0075 36.108 21.9777 36.2143 21.9168C36.1607 21.9928 36.0876 22.053 36.0027 22.0908C35.9178 22.1287 35.8242 22.1429 35.7318 22.132C34.9564 22.1371 34.3232 21.2436 34.3105 20.1317C34.3087 19.4116 34.5679 18.7841 34.9652 18.4204Z"\r
                            fill="#E6D5C0" />\r
                    </g>\r
                    <path\r
                        d="M34.6299 19.746C34.6775 19.6808 34.7304 19.6196 34.7881 19.5633C34.8451 19.5055 34.9061 19.4518 34.9707 19.4028C35.0069 19.3758 35.048 19.3526 35.0876 19.3276C35.1271 19.3026 35.173 19.2849 35.2173 19.2654C35.2616 19.2475 35.3075 19.2338 35.3543 19.2242C35.3987 19.213 35.4442 19.2067 35.4899 19.2054L35.5551 19.2096L35.6186 19.2137C35.6562 19.2153 35.6935 19.2223 35.7292 19.2346C35.7635 19.2368 35.7952 19.2527 35.8204 19.2629L35.8872 19.2948L35.9457 19.3227L35.8852 19.2998L35.8162 19.2747C35.7904 19.273 35.7584 19.2623 35.7245 19.2533C35.6888 19.2474 35.6526 19.2451 35.6165 19.2463L35.5564 19.2424L35.4939 19.2505C35.4505 19.2561 35.4077 19.266 35.3662 19.2801C35.3242 19.2942 35.2829 19.3105 35.2425 19.329C35.2031 19.3523 35.1639 19.3722 35.1278 19.3974C35.0918 19.4226 35.0573 19.4497 35.0262 19.477C34.9676 19.5261 34.9134 19.5802 34.8642 19.6388C34.8159 19.6952 34.7717 19.7552 34.7321 19.818L34.6299 19.746Z"\r
                        fill="#C8812A" />\r
                    <path\r
                        d="M34.8999 19.5117L34.9459 19.5474C34.9844 19.58 35.0213 19.6146 35.0563 19.651C35.079 19.6731 35.0997 19.7003 35.1237 19.7277C35.1471 19.7582 35.1686 19.7901 35.1882 19.8231L35.2175 19.8767L35.2412 19.9368C35.2482 19.9571 35.2526 19.9782 35.2543 19.9996C35.258 20.022 35.2565 20.0449 35.25 20.0665C35.2469 20.1108 35.2347 20.154 35.2143 20.1934C35.1906 20.2274 35.1632 20.2586 35.1325 20.2863C35.1036 20.3096 35.0734 20.3312 35.0422 20.3512L34.9533 20.3937C34.9283 20.4057 34.9023 20.4156 34.8756 20.4231L34.8158 20.4434L34.763 20.4606L34.8144 20.4381L34.8711 20.4125C34.8967 20.403 34.9212 20.3907 34.9441 20.3758L35.0266 20.326C35.0536 20.3071 35.0778 20.2794 35.1051 20.257C35.129 20.2306 35.1495 20.2013 35.1659 20.1696C35.1803 20.137 35.1867 20.1014 35.1846 20.0658C35.1868 20.0481 35.1844 20.0301 35.1776 20.0136C35.1743 19.9961 35.169 19.9791 35.162 19.9627L35.1375 19.9146L35.1076 19.8713C35.0876 19.8437 35.0657 19.8176 35.042 19.793C35.0176 19.7708 34.9966 19.7488 34.9737 19.7301C34.9388 19.6996 34.9021 19.6714 34.8638 19.6455L34.8208 19.6168L34.8999 19.5117Z"\r
                        fill="#C8812A" />\r
                    <path\r
                        d="M35.4096 21.4894C35.4448 21.5235 35.4888 21.5472 35.5366 21.5578C35.5845 21.5684 35.6344 21.5655 35.6807 21.5495C35.727 21.5334 35.7679 21.5048 35.7989 21.4668C35.83 21.4289 35.8498 21.3831 35.8563 21.3345C35.8628 21.2859 35.8557 21.2365 35.8358 21.1917C35.8158 21.1469 35.7839 21.1085 35.7434 21.0809C35.703 21.0532 35.6556 21.0373 35.6066 21.0349C35.5577 21.0326 35.509 21.0439 35.4661 21.0675C35.4042 21.117 35.3637 21.1885 35.3532 21.2671C35.3427 21.3457 35.3629 21.4253 35.4096 21.4894Z"\r
                        fill="#7B5020" />\r
                    <path\r
                        d="M31.0953 26.9854C31.1164 29.624 29.753 31.7737 28.0607 31.7852C26.3684 31.7967 24.9689 29.6721 24.9478 27.0335C24.9267 24.3949 26.2899 22.2469 27.9823 22.2337C29.6747 22.2205 31.0742 24.3468 31.0953 26.9854Z"\r
                        fill="#B27E2B" />\r
                    <path\r
                        d="M31.094 26.8182C31.1141 29.3655 29.7625 31.4401 28.0579 31.4543C26.3534 31.4684 24.9665 29.4152 24.9464 26.868C24.9263 24.3207 26.2778 22.2478 27.9819 22.2405C29.686 22.2332 31.0738 24.2727 31.094 26.8182Z"\r
                        fill="#FFC841" />\r
                    <path\r
                        d="M30.8651 26.8136C30.8855 29.1697 29.6266 31.0884 28.0542 31.1111C26.4817 31.1337 25.194 29.2248 25.1754 26.8688C25.1567 24.5129 26.414 22.5923 27.9858 22.58C29.5576 22.5676 30.846 24.4645 30.8651 26.8136Z"\r
                        fill="#032F4D" />\r
                    <path\r
                        d="M30.606 26.8228C30.6229 28.9651 29.4785 30.712 28.0516 30.7217C26.6246 30.7313 25.451 29.0037 25.4339 26.8649C25.4167 24.7261 26.5597 22.9756 27.9883 22.966C29.4169 22.9565 30.5891 24.6806 30.606 26.8228Z"\r
                        fill="#FFC841" />\r
                    <path\r
                        d="M30.2909 26.825C30.3057 28.7053 29.3008 30.2391 28.0479 30.2479C26.795 30.2567 25.7626 28.7431 25.7495 26.863C25.7363 24.9828 26.738 23.4471 27.9993 23.4406C29.2606 23.4341 30.276 24.9448 30.2909 26.825Z"\r
                        fill="#EFA41F" />\r
                    <g style="mix-blend-mode:multiply">\r
                        <path\r
                            d="M27.9991 23.4406C26.7445 23.4493 25.7413 24.9832 25.7561 26.8634C25.771 28.7437 26.7999 30.2587 28.0546 30.2483C28.3074 30.2456 28.556 30.1825 28.7796 30.0643C26.5583 30.2656 26.4206 27.2439 26.4206 27.2439C29.0239 27.584 30.279 26.9001 30.2959 26.8771C30.3129 26.8541 30.2982 26.8428 30.2993 26.8256C30.2758 24.9448 29.2465 23.4366 27.9991 23.4406Z"\r
                            fill="#E6D5C0" />\r
                    </g>\r
                    <path\r
                        d="M22.0281 14.2601C21.6369 15.1912 21.4516 16.1958 21.4851 17.2052C21.5282 22.5479 22.166 26.842 28.2188 26.793C34.132 26.7454 34.914 22.4446 34.873 17.0968C34.888 16.1183 34.692 15.148 34.2985 14.252C32.2036 13.8389 30.0717 13.6437 27.9367 13.6696C25.9529 13.6797 23.9746 13.8774 22.0281 14.2601Z"\r
                        fill="#FDB521" />\r
                    <path\r
                        d="M28.214 26.1467C22.3697 26.1937 21.5783 22.1979 21.4867 17.1001C21.4846 17.1327 21.4826 17.1636 21.4804 17.1979C21.5235 22.5406 22.1613 26.8348 28.2141 26.7858C34.1273 26.7381 34.9093 22.4373 34.8683 17.0896C34.8707 17.0518 34.8645 17.0135 34.8635 16.9756C34.8517 22.0753 33.929 26.1 28.214 26.1467Z"\r
                        fill="#E59C25" />\r
                    <path\r
                        d="M26.0006 22.3798L30.0025 22.3467C30.0025 22.3467 28.7683 21.4506 27.9965 21.7471C27.2837 21.7589 26.59 21.9788 26.0006 22.3798Z"\r
                        fill="#E09A26" />\r
                    <path\r
                        d="M26.0005 22.3797C26.0005 22.3797 26.0815 23.2083 28.0148 23.1986C29.9482 23.1889 30.0089 22.3539 30.0089 22.3539L26.0005 22.3797Z"\r
                        fill="#ECA027" />\r
                    <path\r
                        d="M28.0128 23.2313C26.7201 23.2427 26.2235 22.9041 26.0342 22.661C26.1351 22.8863 26.5251 23.3817 28.0061 23.3618C29.385 23.3491 29.8158 22.9186 29.9451 22.6772C29.7401 22.9172 29.233 23.2221 28.0128 23.2313Z"\r
                        fill="#DA8B28" />\r
                    <path\r
                        d="M26.0004 22.3797L29.7766 22.3751C29.6498 22.2084 29.4856 22.0739 29.2972 21.9825C29.2972 21.9825 29.7897 22.3588 30.0023 22.3466L26.0004 22.3797Z"\r
                        fill="#DA8B28" />\r
                    <g style="mix-blend-mode:soft-light" opacity="0.6">\r
                        <path\r
                            d="M25.0377 20.1058C25.0414 20.4505 24.5607 20.7451 23.9627 20.7496C23.3647 20.7541 22.8832 20.4733 22.8817 20.1235C22.8801 19.7737 23.3569 19.4858 23.9566 19.4814C24.5564 19.477 25.0362 19.756 25.0377 20.1058Z"\r
                            fill="#E6D5C0" />\r
                    </g>\r
                    <g style="mix-blend-mode:soft-light" opacity="0.6">\r
                        <path\r
                            d="M33.3017 20.0392C33.3053 20.384 32.8247 20.6786 32.2266 20.6831C31.6286 20.6876 31.1472 20.4068 31.1439 20.0569C31.1406 19.707 31.6209 19.4175 32.2189 19.413C32.817 19.4085 33.2984 19.6893 33.3017 20.0392Z"\r
                            fill="#E6D5C0" />\r
                    </g>\r
                    <path\r
                        d="M26.7975 24.8463C26.8258 24.8229 26.856 24.8018 26.8877 24.7832C26.968 24.7303 27.0528 24.6845 27.1411 24.6462C27.267 24.5903 27.3979 24.5463 27.532 24.5146C27.6051 24.5021 27.6806 24.4812 27.7602 24.4742L27.8799 24.4613L28.0008 24.457C28.0811 24.4579 28.1612 24.4631 28.2409 24.4725C28.3184 24.4797 28.3953 24.4921 28.4711 24.5097C28.5423 24.5237 28.6125 24.5426 28.681 24.5663C28.7432 24.5852 28.8039 24.6087 28.8626 24.6366C28.9129 24.6577 28.9619 24.6815 29.0095 24.7081L29.1156 24.7735L29.2083 24.8312C29.2083 24.8312 29.1694 24.82 29.1055 24.7953L28.9895 24.7516C28.9459 24.7333 28.8913 24.7246 28.8357 24.7055C28.7762 24.6868 28.7156 24.6714 28.6544 24.6594C28.5892 24.6552 28.522 24.6284 28.4502 24.6204C28.3784 24.6123 28.3051 24.599 28.2306 24.6062C28.1561 24.6135 28.0779 24.5964 28.0025 24.5915L27.8869 24.5944L27.7725 24.6042C27.6988 24.5995 27.6249 24.6223 27.5537 24.6315C27.4825 24.6407 27.4126 24.6568 27.3478 24.6733C27.283 24.6898 27.2235 24.7032 27.1725 24.7206C27.0601 24.7529 26.9668 24.7848 26.9031 24.81L26.7975 24.8463Z"\r
                        fill="#CB842A" />\r
                    <path\r
                        d="M26.7623 20.3979L26.869 20.4254C26.9369 20.4419 27.0387 20.4657 27.1458 20.4881C27.2018 20.5003 27.265 20.5095 27.328 20.5205C27.391 20.5314 27.4613 20.5377 27.5311 20.5491C27.601 20.5605 27.6752 20.5584 27.7473 20.563L27.8588 20.5702L27.9708 20.5688C28.0463 20.5737 28.1193 20.5646 28.1935 20.5625C28.2677 20.5604 28.3374 20.5477 28.4084 20.5419C28.4794 20.5362 28.5443 20.5179 28.6085 20.51C28.6728 20.5021 28.7343 20.4837 28.7833 20.4713C28.8323 20.459 28.8932 20.4491 28.939 20.4349C28.9847 20.4206 29.025 20.4094 29.0583 20.4012C29.1249 20.3831 29.1667 20.3755 29.1667 20.3755L29.0812 20.4458L28.9796 20.5253C28.9339 20.5566 28.886 20.5846 28.8364 20.6091C28.78 20.6431 28.7205 20.6715 28.6587 20.6941C28.5901 20.723 28.5195 20.7467 28.4474 20.7649C28.37 20.7854 28.2913 20.8011 28.2118 20.8117C28.1305 20.823 28.0484 20.828 27.9663 20.8269L27.841 20.8188L27.7192 20.811C27.6407 20.8007 27.5629 20.7859 27.4861 20.7667C27.3498 20.7336 27.2177 20.6852 27.0923 20.6224C27.0038 20.5793 26.92 20.5271 26.8423 20.4668C26.8141 20.4456 26.7874 20.4225 26.7623 20.3979Z"\r
                        fill="#CB842A" />\r
                    <g style="mix-blend-mode:soft-light" opacity="0.6">\r
                        <path\r
                            d="M27.9797 24.8932C28.0108 25.0244 27.7744 24.9781 27.4821 25.0489C27.1899 25.1196 26.9506 25.2782 26.9246 25.1473C26.8986 25.0164 27.1037 24.8539 27.3942 24.7831C27.6847 24.7123 27.9468 24.7619 27.9797 24.8932Z"\r
                            fill="#E6D5C0" />\r
                    </g>\r
                    <g style="mix-blend-mode:soft-light" opacity="0.6">\r
                        <path\r
                            d="M26.8071 20.2905C27.1925 20.4004 27.592 20.4523 27.9926 20.4445L27.9625 16.851C27.9625 16.851 26.8151 19.7657 26.8071 20.2905Z"\r
                            fill="#E6D5C0" />\r
                    </g>\r
                    <path\r
                        d="M23.1345 17.725C23.1345 17.725 24.4029 18.7042 26.3236 17.6361C26.3236 17.6361 25.8994 16.8146 24.6872 16.6469C24.0424 16.4141 23.5438 17.1209 23.3056 17.5035C23.256 17.5828 23.1987 17.657 23.1345 17.725Z"\r
                        fill="#FEC25B" />\r
                    <path\r
                        d="M26.2795 17.6795L26.2527 17.6399C26.2338 17.6128 26.2052 17.5748 26.1653 17.5257C26.0544 17.3902 25.9296 17.2667 25.7929 17.1572C25.7493 17.1218 25.7037 17.0889 25.6563 17.0588C25.607 17.0241 25.5555 16.9926 25.5022 16.9645C25.3893 16.8997 25.2705 16.8459 25.1473 16.8038C25.0155 16.7567 24.8791 16.7237 24.7403 16.7052C24.6691 16.6963 24.5975 16.6917 24.5259 16.6914L24.4727 16.688L24.4161 16.6843L24.3037 16.6908C24.2679 16.6906 24.2322 16.6952 24.1977 16.7047L24.0964 16.7257L23.9975 16.7641L23.948 16.7833L23.905 16.8098C23.7859 16.8817 23.6839 16.9786 23.6059 17.0937C23.5229 17.2055 23.4566 17.3253 23.3848 17.424C23.3212 17.5298 23.243 17.6262 23.1527 17.7105C23.0778 17.7837 22.9899 17.8423 22.8935 17.8832C22.8552 17.9029 22.8143 17.9171 22.772 17.9254L22.665 17.9546L22.4586 17.9758L22.6639 17.9442L22.7661 17.9095C22.807 17.8991 22.8463 17.883 22.8828 17.8619C22.9735 17.8169 23.0556 17.7563 23.1252 17.6829C23.2069 17.5954 23.2774 17.4981 23.3351 17.3932C23.3991 17.2819 23.4587 17.16 23.5302 17.0389C23.6085 16.9092 23.7145 16.7984 23.8405 16.7144L23.8893 16.6796L23.9425 16.6555C23.9797 16.6389 24.0137 16.6205 24.0524 16.6075C24.1285 16.5839 24.2062 16.5659 24.285 16.5536L24.3977 16.5419L24.4526 16.5454L24.516 16.5495C24.5932 16.5545 24.6695 16.5473 24.7459 16.5643C24.8958 16.5767 25.0441 16.6041 25.1885 16.6463C25.3239 16.6853 25.4555 16.7364 25.5817 16.7991C25.6435 16.8289 25.7001 16.8601 25.748 16.8925C25.7958 16.9249 25.8539 16.9596 25.9018 16.992C26.0585 17.1 26.2029 17.2248 26.3325 17.3643C26.3792 17.4155 26.4144 17.4574 26.4383 17.4865L26.4748 17.5353L26.2795 17.6795Z"\r
                        fill="#46311C" />\r
                    <path\r
                        d="M26.4847 17.5429L26.3585 17.6295L26.2112 17.7234C26.1483 17.766 26.082 17.8032 26.0128 17.8346C25.9365 17.8693 25.8561 17.9141 25.7676 17.9515C25.6791 17.9888 25.5822 18.0222 25.4836 18.0554C25.3849 18.0887 25.275 18.1109 25.1684 18.135C25.0617 18.1592 24.9444 18.2153 24.8317 18.227C24.719 18.2387 24.604 18.2847 24.4925 18.2775L24.321 18.2664C24.2678 18.263 24.2182 18.2047 24.1652 18.1978C24.0647 18.1747 23.966 18.1447 23.8696 18.1081C23.7785 18.0782 23.6913 18.0415 23.6141 18.009C23.4901 17.9519 23.37 17.8866 23.2546 17.8136C23.2113 17.7864 23.1701 17.7561 23.1313 17.7229C23.1313 17.7229 23.1796 17.7484 23.2666 17.7885C23.3101 17.8085 23.3638 17.8309 23.4346 17.8544C23.5054 17.878 23.5677 17.9009 23.6471 17.925C23.7265 17.9491 23.8165 17.9686 23.9012 17.9913C23.9859 18.014 24.0901 18.0276 24.1912 18.0359C24.2426 18.0392 24.2924 18.0424 24.3456 18.0458L24.5034 18.056C24.6109 18.0597 24.7186 18.0574 24.8259 18.0492C24.9334 18.0389 25.0395 18.0234 25.1454 18.0095L25.4529 17.9432C25.5497 17.9116 25.6444 17.885 25.7339 17.8597C25.8234 17.8345 25.9103 17.7953 25.9811 17.7654C26.052 17.7355 26.1276 17.7111 26.1883 17.6789L26.3465 17.6029L26.4847 17.5429Z"\r
                        fill="#46311C" />\r
                    <path opacity="0.6"\r
                        d="M26.2326 17.8454L26.1231 17.9142L25.9975 17.9922C25.9405 18.0262 25.881 18.0557 25.8195 18.0806C25.7538 18.1109 25.686 18.1478 25.6101 18.1757L25.3686 18.2617L25.1025 18.3273C25.0104 18.3403 24.9164 18.3549 24.8211 18.3642C24.7257 18.3736 24.6308 18.3761 24.5383 18.3684C24.4465 18.3686 24.3548 18.3627 24.2638 18.3507C24.1791 18.3386 24.095 18.3216 24.0122 18.3C23.9363 18.2745 23.86 18.2558 23.7946 18.2274C23.6461 18.1743 23.5059 18.1003 23.3782 18.0076C23.5135 18.086 23.6575 18.1484 23.8071 18.1938C23.8728 18.217 23.9475 18.2338 24.0237 18.2543C24.0999 18.2747 24.1853 18.2871 24.2725 18.2961C24.3613 18.3071 24.4507 18.3128 24.5401 18.3134C24.6322 18.3158 24.7244 18.3131 24.8163 18.3054C24.9081 18.2975 25.0002 18.2845 25.0922 18.2732L25.3544 18.2143L25.5936 18.1384C25.6693 18.1123 25.7385 18.0806 25.804 18.0538C25.8647 18.0316 25.9239 18.0054 25.9813 17.9757L26.1131 17.9084L26.2326 17.8454Z"\r
                        fill="#46311C" />\r
                    <path\r
                        d="M25.2923 17.3335C25.3054 17.4445 25.2852 17.5569 25.2345 17.6565C25.1837 17.7561 25.1046 17.8384 25.007 17.893C24.9095 17.9476 24.798 17.9721 24.6866 17.9634C24.5751 17.9547 24.4688 17.9132 24.3809 17.8441C24.2931 17.7749 24.2277 17.6813 24.193 17.5751C24.1583 17.4688 24.1559 17.3546 24.1861 17.247C24.2162 17.1394 24.2776 17.0431 24.3624 16.9703C24.4473 16.8975 24.5518 16.8515 24.6628 16.8381C24.7367 16.8292 24.8116 16.8349 24.8832 16.855C24.9549 16.8751 25.0219 16.9091 25.0803 16.9551C25.1388 17.0012 25.1877 17.0583 25.224 17.1232C25.2604 17.1881 25.2836 17.2596 25.2923 17.3335Z"\r
                        fill="#46311C" />\r
                    <g style="mix-blend-mode:soft-light" opacity="0.8">\r
                        <path\r
                            d="M24.362 17.2804C24.3561 17.3172 24.3382 17.3511 24.3113 17.3769C24.2844 17.4027 24.2498 17.419 24.2127 17.4235C24.1757 17.4279 24.1382 17.4201 24.106 17.4014C24.0737 17.3826 24.0484 17.3539 24.034 17.3195C24.0399 17.2827 24.0577 17.2488 24.0847 17.223C24.1116 17.1972 24.1462 17.1808 24.1833 17.1764C24.2203 17.172 24.2578 17.1797 24.29 17.1985C24.3223 17.2173 24.3476 17.246 24.362 17.2804Z"\r
                            fill="#E6D5C0" />\r
                    </g>\r
                    <g style="mix-blend-mode:soft-light" opacity="0.8">\r
                        <path\r
                            d="M24.4077 17.6967C24.4136 17.7183 24.4128 17.7413 24.4054 17.7625C24.3979 17.7837 24.3841 17.8021 24.3659 17.8152C24.3476 17.8284 24.3258 17.8356 24.3033 17.8359C24.2809 17.8363 24.2588 17.8297 24.2402 17.8172C24.2215 17.8046 24.2072 17.7867 24.199 17.7657C24.1909 17.7448 24.1894 17.7218 24.1947 17.7C24.2 17.6782 24.2118 17.6585 24.2287 17.6436C24.2455 17.6287 24.2665 17.6193 24.2888 17.6167C24.3151 17.612 24.3422 17.6177 24.3644 17.6327C24.3866 17.6476 24.4021 17.6705 24.4077 17.6967Z"\r
                            fill="#E6D5C0" />\r
                    </g>\r
                    <path opacity="0.6"\r
                        d="M23.2367 17.1544C23.2556 17.1059 23.2782 17.059 23.3043 17.014C23.3697 16.8928 23.4529 16.782 23.5512 16.6854C23.6176 16.6213 23.6899 16.5637 23.7673 16.5133C23.8069 16.4866 23.853 16.4655 23.8978 16.4391C23.9426 16.4127 23.995 16.4006 24.0446 16.3796C24.0942 16.3587 24.1497 16.352 24.2023 16.3381C24.2549 16.3243 24.3135 16.3229 24.3761 16.3149C24.4907 16.3059 24.606 16.3093 24.7199 16.325C24.8318 16.34 24.9425 16.3621 25.0516 16.3912L25.2112 16.4273C25.2637 16.441 25.314 16.4615 25.3647 16.4768C25.4629 16.5052 25.559 16.5402 25.6525 16.5815C25.7372 16.6164 25.8197 16.6563 25.8998 16.7008C25.968 16.7371 26.0333 16.7788 26.095 16.8253C26.1439 16.8582 26.19 16.8951 26.2326 16.9358C26.2613 16.9616 26.2882 16.9893 26.3134 17.0186C26.3229 17.028 26.3314 17.0384 26.3389 17.0495C26.3056 17.0103 26.2681 16.9749 26.2269 16.9441C26.1808 16.9074 26.1323 16.8738 26.0818 16.8434C26.0174 16.8031 25.9507 16.7666 25.8821 16.7341C25.8017 16.6929 25.7189 16.6565 25.6342 16.6251C25.5411 16.5883 25.4459 16.5569 25.3492 16.5309C25.3002 16.5157 25.2514 16.4971 25.1988 16.4851L25.0374 16.4505C24.9305 16.4231 24.8219 16.4023 24.7124 16.3882C24.6042 16.37 24.4944 16.3629 24.3848 16.3671C24.3309 16.374 24.2773 16.3774 24.2251 16.3861L24.0727 16.4245C24.025 16.4438 23.9757 16.4596 23.9314 16.4791C23.8871 16.4987 23.8425 16.5216 23.8014 16.5448C23.7254 16.5916 23.6534 16.6445 23.5862 16.7032C23.4868 16.794 23.3986 16.8965 23.3237 17.0084C23.2906 17.0545 23.2616 17.1034 23.2367 17.1544Z"\r
                        fill="#46311C" />\r
                    <path\r
                        d="M33.1686 17.6431C33.1686 17.6431 31.9155 18.6441 29.9772 17.6096C29.9772 17.6096 30.3893 16.7749 31.5929 16.5941C32.2356 16.3513 32.7436 17.049 32.9878 17.4282C33.0406 17.5058 33.1012 17.5778 33.1686 17.6431Z"\r
                        fill="#FEC25B" />\r
                    <path\r
                        d="M29.8063 17.5074L29.8421 17.4598C29.8648 17.4285 29.8985 17.3859 29.945 17.3338C30.0724 17.1927 30.2146 17.0656 30.369 16.9546C30.4178 16.9198 30.4665 16.8851 30.522 16.8525C30.5792 16.8166 30.6388 16.7847 30.7004 16.7572C30.8252 16.691 30.9562 16.6371 31.0915 16.5964C31.2355 16.5527 31.3833 16.523 31.533 16.5077C31.6079 16.4953 31.6868 16.5004 31.7629 16.495L31.8247 16.499L31.9962 16.51C32.0751 16.5201 32.1529 16.5366 32.229 16.5595C32.2678 16.5723 32.3029 16.5901 32.3397 16.6062L32.3933 16.6304L32.4429 16.6628C32.5699 16.7461 32.6774 16.8559 32.758 16.9846C32.8399 17.1036 32.901 17.2247 32.9675 17.3426C33.0269 17.4468 33.0988 17.5434 33.1815 17.6303C33.2522 17.7026 33.3353 17.7617 33.4269 17.8046C33.4642 17.8246 33.5037 17.8404 33.5444 17.8518L33.6475 17.8826L33.8523 17.913L33.6447 17.8996L33.527 17.8558C33.4844 17.8475 33.443 17.8339 33.4038 17.8152C33.3069 17.7756 33.2178 17.7191 33.1407 17.6484C33.0506 17.5636 32.9711 17.4683 32.9041 17.3644C32.8317 17.2581 32.7619 17.1382 32.6776 17.0294C32.5984 16.9152 32.4952 16.8198 32.3753 16.7498C32.3598 16.7488 32.3455 16.7306 32.3304 16.7245L32.2816 16.7058C32.248 16.6933 32.2162 16.6792 32.1824 16.6684L32.0802 16.6498C32.0452 16.6431 32.0095 16.6408 31.9739 16.6429L31.8607 16.6356L31.8041 16.632L31.756 16.6289C31.684 16.6327 31.6122 16.6401 31.541 16.6512C31.4031 16.6734 31.2676 16.7085 31.1363 16.756C31.0131 16.8007 30.8942 16.8565 30.7811 16.9226C30.7286 16.9515 30.6781 16.9839 30.6301 17.0197C30.5831 17.0511 30.5378 17.085 30.4944 17.1212C30.3586 17.2291 30.2352 17.3517 30.1263 17.4867C30.087 17.5359 30.0586 17.5754 30.0396 17.6017L30.013 17.6413L29.8063 17.5074Z"\r
                        fill="#46311C" />\r
                    <path\r
                        d="M29.8177 17.5167L29.9585 17.5774L30.1158 17.6496C30.1843 17.6811 30.2543 17.7092 30.3257 17.7338C30.4031 17.7611 30.4835 17.7973 30.5731 17.8238L30.8574 17.9024L31.1653 17.9636C31.2699 17.9703 31.3789 17.9894 31.4852 17.998C31.5914 18.0066 31.7013 18.0119 31.8088 18.0016L31.9661 17.9928C32.0175 17.9961 32.0685 17.9805 32.1188 17.9751C32.2211 17.9645 32.3156 17.9413 32.4097 17.925C32.5038 17.9086 32.5847 17.8828 32.6623 17.8551C32.7398 17.8274 32.8118 17.8062 32.8738 17.7809C32.9357 17.7556 32.9888 17.7332 33.0332 17.712C33.1203 17.6711 33.1686 17.6432 33.1686 17.6432C33.1293 17.6761 33.0882 17.7068 33.0455 17.7351C33.0043 17.76 32.9539 17.793 32.895 17.8253C32.8277 17.8623 32.7583 17.8952 32.6871 17.9239C32.6108 17.9586 32.5248 17.9841 32.4331 18.0161C32.3362 18.046 32.2375 18.0696 32.1375 18.0866C32.0852 18.0953 32.0329 18.1057 31.979 18.1125L31.8059 18.1255C31.6949 18.1373 31.5821 18.1248 31.47 18.1262C31.3579 18.1276 31.2459 18.1014 31.1281 18.0852C31.0103 18.069 30.9142 18.037 30.8125 18.0115C30.7108 17.986 30.617 17.9437 30.5262 17.9103C30.4353 17.8769 30.3589 17.8324 30.2802 17.798C30.2097 17.7687 30.1422 17.7326 30.0787 17.6903C30.0224 17.6556 29.971 17.6248 29.9313 17.5981L29.8177 17.5167Z"\r
                        fill="#46311C" />\r
                    <path opacity="0.6"\r
                        d="M30.0706 17.8155L30.1876 17.8712L30.3211 17.9367C30.3784 17.9648 30.4372 17.9899 30.4972 18.0118C30.5627 18.0367 30.6313 18.0687 30.7074 18.0908L30.9491 18.1632L31.2125 18.2181C31.3034 18.224 31.3954 18.2402 31.4879 18.2479C31.5804 18.2556 31.6732 18.2599 31.7651 18.2503C31.8545 18.2472 31.9437 18.2385 32.032 18.2244C32.1188 18.2145 32.2062 18.1943 32.2779 18.1783C32.3496 18.1622 32.4302 18.1399 32.4956 18.1148C32.644 18.0679 32.7863 18.0036 32.9196 17.9234C32.7935 18.018 32.6546 18.0943 32.5071 18.15C32.4362 18.1783 32.3639 18.203 32.2905 18.2239C32.2085 18.248 32.125 18.2668 32.0405 18.2801C31.9504 18.296 31.8595 18.3062 31.7681 18.3108C31.6745 18.3202 31.5786 18.3106 31.4838 18.3114C31.389 18.3122 31.2951 18.2992 31.2018 18.2777L30.9352 18.2175L30.6924 18.1363C30.615 18.1072 30.5467 18.0718 30.4813 18.0435C30.4234 18.0196 30.3676 17.9906 30.3147 17.957L30.1869 17.8815L30.0706 17.8155Z"\r
                        fill="#46311C" />\r
                    <path\r
                        d="M31.0094 17.3092C31.0022 17.4199 31.0281 17.5302 31.0837 17.6262C31.1393 17.7222 31.2221 17.7995 31.3217 17.8483C31.4212 17.8972 31.533 17.9154 31.643 17.9007C31.7529 17.886 31.856 17.839 31.9392 17.7657C32.0224 17.6923 32.0819 17.5959 32.1103 17.4887C32.1387 17.3815 32.1346 17.2683 32.0986 17.1634C32.0626 17.0585 31.9963 16.9666 31.9081 16.8994C31.8198 16.8322 31.7136 16.7927 31.6029 16.7859C31.455 16.7773 31.3096 16.8275 31.1985 16.9255C31.0873 17.0235 31.0193 17.1614 31.0094 17.3092Z"\r
                        fill="#46311C" />\r
                    <g style="mix-blend-mode:soft-light" opacity="0.8">\r
                        <path\r
                            d="M31.9187 17.2042C31.9175 17.2262 31.9207 17.2481 31.9283 17.2688C31.9358 17.2894 31.9475 17.3083 31.9626 17.3243C31.9777 17.3402 31.9959 17.3529 32.0161 17.3616C32.0362 17.3703 32.058 17.3748 32.08 17.3748C32.111 17.3745 32.1414 17.3651 32.1672 17.3478C32.193 17.3305 32.2132 17.306 32.2254 17.2774C32.2375 17.2488 32.241 17.2173 32.2355 17.1867C32.23 17.1561 32.2157 17.1278 32.1944 17.1052C32.173 17.0826 32.1456 17.0667 32.1153 17.0595C32.0851 17.0523 32.0534 17.054 32.0241 17.0645C31.9949 17.0751 31.9693 17.0939 31.9506 17.1187C31.9319 17.1435 31.9208 17.1732 31.9187 17.2042Z"\r
                            fill="#E6D5C0" />\r
                    </g>\r
                    <g style="mix-blend-mode:soft-light" opacity="0.8">\r
                        <path\r
                            d="M31.8937 17.6195C31.8942 17.6462 31.9052 17.6717 31.9243 17.6903C31.9434 17.709 31.9691 17.7193 31.9958 17.7191C32.0224 17.7228 32.0495 17.7159 32.0711 17.6999C32.0927 17.6839 32.1072 17.6601 32.1116 17.6336C32.1099 17.6068 32.0986 17.5816 32.0797 17.5626C32.0608 17.5436 32.0356 17.5322 32.0088 17.5305C31.9821 17.5287 31.9556 17.5368 31.9344 17.5532C31.9132 17.5696 31.8988 17.5932 31.8937 17.6195Z"\r
                            fill="#E6D5C0" />\r
                    </g>\r
                    <path opacity="0.6"\r
                        d="M33.0604 17.0746C33.0381 17.0279 33.0122 16.983 32.983 16.9404C32.907 16.8292 32.8167 16.7284 32.7146 16.6406C32.6474 16.5819 32.5746 16.5299 32.4973 16.4853C32.4557 16.462 32.4104 16.4435 32.367 16.4218C32.3236 16.4 32.2728 16.3864 32.224 16.3695C32.1751 16.3526 32.1238 16.3458 32.0712 16.3338C32.0186 16.3218 31.9649 16.327 31.9117 16.3235C31.8018 16.3177 31.6917 16.3239 31.5832 16.342C31.4737 16.3575 31.3652 16.3799 31.2585 16.4089L31.0994 16.4451C31.0468 16.459 30.9974 16.4782 30.9481 16.4939C30.8494 16.5289 30.7515 16.5519 30.6644 16.5928C30.5807 16.6253 30.4989 16.6626 30.4195 16.7045C30.3462 16.7463 30.2768 16.7797 30.2209 16.8191C30.1707 16.8496 30.123 16.884 30.0782 16.9219C30.0373 16.9529 30.0003 16.9887 29.968 17.0285C29.9755 17.0177 29.9837 17.0073 29.9924 16.9973C30.0167 16.9678 30.0433 16.9402 30.0718 16.9146C30.1142 16.8727 30.1599 16.8341 30.2084 16.7994C30.2689 16.7523 30.3333 16.7104 30.4008 16.674C30.4802 16.628 30.5622 16.5867 30.6465 16.5503C30.7387 16.507 30.8338 16.47 30.931 16.4394C30.9819 16.4238 31.0332 16.403 31.0858 16.3891L31.2451 16.3495C31.3536 16.3188 31.4639 16.2948 31.5753 16.2777C31.6896 16.2608 31.8054 16.2561 31.9207 16.2638C31.9756 16.2674 32.0322 16.271 32.0917 16.2835C32.1512 16.2959 32.2004 16.3077 32.2511 16.323C32.3018 16.3383 32.3521 16.3588 32.3989 16.3808C32.4457 16.4027 32.489 16.4262 32.5304 16.453C32.7273 16.5728 32.8897 16.7418 33.0017 16.9433C33.0246 16.9855 33.0442 17.0294 33.0604 17.0746Z"\r
                        fill="#46311C" />\r
                    <path\r
                        d="M22.4025 16.2289C22.4025 16.2289 23.7652 14.9697 26.343 15.3581L26.1044 14.5435C26.1044 14.5435 23.4849 14.2419 22.4025 16.2289Z"\r
                        fill="#46311C" />\r
                    <path\r
                        d="M34.0695 16.492C34.0695 16.492 32.847 15.0954 30.2436 15.2117L30.5664 14.4264C30.5664 14.4264 33.2036 14.4001 34.0695 16.492Z"\r
                        fill="#46311C" />\r
                    <path\r
                        d="M34.2679 14.3775C34.2588 14.3786 34.2494 14.378 34.2405 14.3757C32.1639 13.965 30.0503 13.771 27.9336 13.7968C25.9821 13.8068 24.0359 14.0003 22.1206 14.3746C22.0868 14.3808 22.052 14.3736 22.0236 14.3543C21.9952 14.3351 21.9755 14.3054 21.9687 14.2718C21.9654 14.2553 21.9653 14.2383 21.9686 14.2218C21.9719 14.2052 21.9784 14.1895 21.9878 14.1756C21.9972 14.1616 22.0093 14.1496 22.0233 14.1403C22.0374 14.1311 22.0532 14.1247 22.0697 14.1216C24.0015 13.7419 25.9647 13.5449 27.9334 13.5332C30.0678 13.5077 32.1991 13.7029 34.2934 14.1156C34.3245 14.1212 34.3525 14.1381 34.372 14.163C34.3914 14.1879 34.4011 14.2191 34.399 14.2507C34.397 14.2823 34.3834 14.312 34.3609 14.3342C34.3384 14.3564 34.3085 14.3695 34.2769 14.3712L34.2679 14.3775Z"\r
                        fill="#E89524" />\r
                    <g style="mix-blend-mode:soft-light">\r
                        <path\r
                            d="M21.5572 10.0214C21.5572 10.0214 24.1287 7.08657 28.1352 7.0641C32.1416 7.04163 34.9313 9.91386 34.9313 9.91386C34.9313 9.91386 31.3723 7.77924 28.1028 7.80616C24.8334 7.83308 21.5572 10.0214 21.5572 10.0214Z"\r
                            fill="#B1D3E6" />\r
                    </g>\r
                    <path\r
                        d="M27.1952 12.0801C27.1958 12.2 27.221 12.3186 27.2692 12.4285C27.3174 12.5383 27.3876 12.6371 27.4755 12.7188C27.5634 12.8005 27.667 12.8633 27.7801 12.9034C27.8932 12.9435 28.0132 12.96 28.1329 12.9519C28.9498 12.946 28.9945 12.0652 28.9945 12.0652L27.1952 12.0801Z"\r
                        fill="#E89524" />\r
                    <path\r
                        d="M27.3985 12.2929C27.3985 12.2929 27.4041 12.8737 28.1263 12.8669C28.2922 12.8762 28.4551 12.8201 28.5801 12.7106C28.7051 12.6011 28.7821 12.4469 28.7945 12.2812L27.3985 12.2929Z"\r
                        fill="#FDB521" />\r
                    <path\r
                        d="M29.624 6.25233L28.0743 6.2437L26.4976 6.27813C26.4976 6.27813 25.919 7.02459 25.9481 8.84378C25.9772 10.663 27.5327 10.9837 27.3997 12.2981L28.1236 12.2914L28.7957 12.2865C28.5927 10.9746 30.2084 10.6274 30.2086 8.80841C30.2087 6.98938 29.624 6.25233 29.624 6.25233Z"\r
                        fill="#FDB521" />\r
                    <path\r
                        d="M29.5784 6.34767L28.0734 6.33849L26.5468 6.3727C26.5468 6.3727 25.9879 7.02569 26.0151 8.7948C26.0423 10.5639 27.5018 10.9836 27.4691 12.0787L28.0775 12.0732L28.1187 12.0758L28.7323 12.0689C28.6807 10.9735 30.1447 10.5218 30.1514 8.76176C30.158 7.00172 29.5784 6.34767 29.5784 6.34767Z"\r
                        fill="#AA7029" />\r
                    <mask id="mask2_343_15123" style="mask-type:luminance" maskUnits="userSpaceOnUse" x="26" y="6"\r
                        width="5" height="7">\r
                        <path\r
                            d="M29.5784 6.34767L28.0734 6.33849L26.5468 6.3727C26.5468 6.3727 25.9879 7.02569 26.0151 8.7948C26.0423 10.5639 27.5018 10.9836 27.4691 12.0787L28.0775 12.0732L28.1187 12.0758L28.7323 12.0689C28.6807 10.9735 30.1447 10.5218 30.1514 8.76176C30.158 7.00172 29.5784 6.34767 29.5784 6.34767Z"\r
                            fill="white" />\r
                    </mask>\r
                    <g mask="url(#mask2_343_15123)">\r
                        <path d="M30.7637 11.6139L25.0723 11.6597L25.074 11.878L30.7654 11.8322L30.7637 11.6139Z"\r
                            fill="#774F1F" />\r
                        <path d="M30.7603 11.1778L25.0688 11.2236L25.0706 11.4419L30.762 11.3961L30.7603 11.1778Z"\r
                            fill="#774F1F" />\r
                        <path d="M30.7586 10.9588L25.0671 11.0046L25.0689 11.2229L30.7603 11.1771L30.7586 10.9588Z"\r
                            fill="#774F1F" />\r
                        <path d="M30.7571 10.7384L25.0657 10.7842L25.0674 11.0025L30.7588 10.9567L30.7571 10.7384Z"\r
                            fill="#774F1F" />\r
                        <path d="M30.795 10.6278L25.0896 10.6592L25.0908 10.878L30.7962 10.8466L30.795 10.6278Z"\r
                            fill="#774F1F" />\r
                        <path d="M30.7468 9.42686L25.0554 9.47266L25.0572 9.69096L30.7486 9.64517L30.7468 9.42686Z"\r
                            fill="#774F1F" />\r
                        <path d="M30.7437 8.98741L25.0522 9.0332L25.054 9.25151L30.7454 9.20571L30.7437 8.98741Z"\r
                            fill="#774F1F" />\r
                        <path d="M30.742 8.76841L25.0505 8.81421L25.0523 9.03251L30.7437 8.98672L30.742 8.76841Z"\r
                            fill="#774F1F" />\r
                        <path d="M30.7368 8.11363L25.0454 8.15942L25.0472 8.37773L30.7386 8.33194L30.7368 8.11363Z"\r
                            fill="#774F1F" />\r
                        <path d="M30.7283 7.01915L25.0369 7.06494L25.0386 7.28325L30.73 7.23745L30.7283 7.01915Z"\r
                            fill="#774F1F" />\r
                        <path d="M30.7268 6.80015L25.0354 6.84595L25.0372 7.06425L30.7286 7.01846L30.7268 6.80015Z"\r
                            fill="#774F1F" />\r
                        <path d="M30.7234 6.57969L25.032 6.62549L25.0337 6.84379L30.7252 6.798L30.7234 6.57969Z"\r
                            fill="#774F1F" />\r
                        <path d="M30.7217 6.3607L25.0303 6.40649L25.032 6.6248L30.7234 6.57901L30.7217 6.3607Z"\r
                            fill="#774F1F" />\r
                    </g>\r
                    <path d="M28.329 8.78722L27.7741 8.79106L26.5441 6.17442L29.5981 6.14911L28.329 8.78722Z"\r
                        fill="#FDB521" />\r
                    <path d="M26.9012 6.64542L27.2622 7.37839C27.2622 7.37839 27.582 6.63936 26.9012 6.64542Z"\r
                        fill="#423D35" />\r
                    <path d="M29.2004 6.62636L28.853 7.36534C28.853 7.36534 28.5213 6.63253 29.2004 6.62636Z"\r
                        fill="#423D35" />\r
                    <path\r
                        d="M27.7729 8.75813L27.8143 8.51619L27.8782 8.59438L28.2462 8.57677L28.2882 8.5123L28.3296 8.75268"\r
                        fill="#C5872B" />\r
                    <path\r
                        d="M19.6715 29.2788C19.6715 29.2788 13.6849 31.8815 13.3336 44.4095C13.3336 44.4095 13.693 50.9922 27.1109 48.4948L26.2184 44.7579C26.2184 44.7579 16.3771 45.4825 16.3793 40.6939C16.3793 40.6939 16.2556 32.7259 19.6771 29.2723"\r
                        fill="#DEA026" />\r
                    <g style="mix-blend-mode:multiply" opacity="0.1">\r
                        <mask id="mask3_343_15123" style="mask-type:luminance" maskUnits="userSpaceOnUse" x="13" y="29"\r
                            width="15" height="21">\r
                            <path\r
                                d="M19.6715 29.2788C19.6715 29.2788 13.6849 31.8815 13.3336 44.4095C13.3336 44.4095 13.693 50.9922 27.1109 48.4948L26.2184 44.7579C26.2184 44.7579 16.3771 45.4825 16.3793 40.6939C16.3793 40.6939 16.2556 32.7259 19.6771 29.2723"\r
                                fill="white" />\r
                        </mask>\r
                        <g mask="url(#mask3_343_15123)">\r
                            <path\r
                                d="M5.46094 52.8885C5.46094 52.8885 8.46377 51.5731 11.9055 51.5453C15.3473 51.5174 18.8059 53.1253 22.0353 53.1854C25.2647 53.2455 30.4967 50.9645 33.123 51.0287C35.7492 51.093 41.622 53.5422 45.1085 53.5154C48.5949 53.4887 51.1895 51.3995 51.52 51.4828"\r
                                stroke="#FDB521" stroke-width="7" stroke-miterlimit="10" />\r
                            <path d="M49.213 45.8417L8.05469 46.1729L8.06878 47.9245L49.2271 47.5933L49.213 45.8417Z"\r
                                fill="#FDB521" />\r
                            <path d="M49.1644 39.7101L8.0061 40.0413L8.01844 41.5746L49.1768 41.2434L49.1644 39.7101Z"\r
                                fill="#FDB521" />\r
                            <path d="M49.1427 37.0846L7.98438 37.4158L7.9879 37.8541L49.1462 37.5229L49.1427 37.0846Z"\r
                                fill="#FDB521" />\r
                            <path d="M49.131 35.5502L7.97266 35.8813L7.97794 36.538L49.1363 36.2068L49.131 35.5502Z"\r
                                fill="#FDB521" />\r
                            <path d="M49.119 34.2374L7.96069 34.5686L7.96422 35.0069L49.1226 34.6758L49.119 34.2374Z"\r
                                fill="#FDB521" />\r
                            <path d="M49.1076 32.7037L7.94922 33.0349L7.95275 33.4732L49.1111 33.1421L49.1076 32.7037Z"\r
                                fill="#FDB521" />\r
                            <path d="M49.1326 31.6002L7.8728 31.8271L7.87522 32.2666L49.135 32.0396L49.1326 31.6002Z"\r
                                fill="#FDB521" />\r
                            <path d="M49.0839 29.8593L7.92554 30.1904L7.93082 30.8471L49.0892 30.5159L49.0839 29.8593Z"\r
                                fill="#FDB521" />\r
                            <path d="M49.0736 28.5443L7.91528 28.8755L7.92057 29.5321L49.0789 29.201L49.0736 28.5443Z"\r
                                fill="#FDB521" />\r
                            <path d="M49.1505 38.1779L8.21216 38.5073L8.2192 39.3823L49.1575 39.0529L49.1505 38.1779Z"\r
                                fill="#FDB521" />\r
                            <path\r
                                d="M16.3207 43.8475C16.322 44.0513 16.2628 44.2509 16.1507 44.4212C16.0386 44.5914 15.8786 44.7246 15.6908 44.804C15.5031 44.8833 15.296 44.9052 15.0958 44.867C14.8956 44.8288 14.7112 44.732 14.5659 44.5891C14.4206 44.4461 14.3209 44.2633 14.2795 44.0637C14.238 43.8642 14.2566 43.6568 14.3329 43.4678C14.4093 43.2788 14.5399 43.1166 14.7083 43.0018C14.8767 42.8869 15.0753 42.8246 15.2792 42.8226C15.4149 42.8212 15.5496 42.8467 15.6755 42.8975C15.8014 42.9484 15.916 43.0236 16.0127 43.1188C16.1095 43.214 16.1865 43.3274 16.2394 43.4524C16.2922 43.5775 16.3198 43.7117 16.3207 43.8475Z"\r
                                fill="#FDB521" />\r
                            <path\r
                                d="M19.9364 43.8189C19.9377 44.0227 19.8785 44.2224 19.7664 44.3926C19.6543 44.5628 19.4943 44.696 19.3065 44.7754C19.1188 44.8547 18.9117 44.8767 18.7115 44.8384C18.5113 44.8002 18.3269 44.7035 18.1816 44.5605C18.0363 44.4175 17.9367 44.2347 17.8952 44.0352C17.8537 43.8356 17.8723 43.6282 17.9487 43.4392C18.025 43.2502 18.1556 43.088 18.324 42.9732C18.4924 42.8584 18.6911 42.796 18.8949 42.794C19.0306 42.7927 19.1653 42.8181 19.2912 42.869C19.4171 42.9198 19.5317 42.995 19.6285 43.0902C19.7252 43.1854 19.8022 43.2988 19.8551 43.4239C19.9079 43.5489 19.9356 43.6832 19.9364 43.8189Z"\r
                                fill="#FDB521" />\r
                            <path\r
                                d="M23.5507 43.79C23.552 43.9939 23.4928 44.1936 23.3806 44.3639C23.2685 44.5342 23.1083 44.6674 22.9205 44.7467C22.7326 44.826 22.5255 44.8479 22.3252 44.8095C22.125 44.7712 21.9405 44.6743 21.7953 44.5311C21.6501 44.388 21.5505 44.205 21.5093 44.0053C21.468 43.8057 21.4868 43.5982 21.5634 43.4092C21.64 43.2202 21.7708 43.0582 21.9395 42.9436C22.1081 42.8289 22.307 42.7669 22.5109 42.7652C22.6465 42.7641 22.7809 42.7897 22.9066 42.8406C23.0323 42.8916 23.1467 42.9668 23.2433 43.062C23.3399 43.1571 23.4167 43.2704 23.4695 43.3954C23.5222 43.5203 23.5498 43.6544 23.5507 43.79Z"\r
                                fill="#FDB521" />\r
                            <path\r
                                d="M27.1666 43.7596C27.1682 43.9635 27.1094 44.1633 26.9975 44.3337C26.8856 44.5042 26.7257 44.6377 26.538 44.7173C26.3503 44.7969 26.1432 44.8191 25.9428 44.781C25.7425 44.743 25.558 44.6464 25.4125 44.5035C25.267 44.3607 25.1672 44.1779 25.1256 43.9782C25.084 43.7786 25.1024 43.5712 25.1787 43.3821C25.2549 43.193 25.3855 43.0307 25.554 42.9158C25.7224 42.8008 25.9211 42.7384 26.125 42.7364C26.2606 42.735 26.3952 42.7605 26.5209 42.8112C26.6467 42.8619 26.7613 42.9369 26.858 43.0319C26.9548 43.127 27.0318 43.2402 27.0848 43.365C27.1377 43.4899 27.1656 43.624 27.1666 43.7596Z"\r
                                fill="#FDB521" />\r
                            <path\r
                                d="M22.0426 49.0104L22.0994 49.5187L22.253 49.0325L22.2031 49.5392L22.4539 49.0955L22.3003 49.5816L22.6385 49.1986L22.3859 49.644L22.7965 49.3397L22.4584 49.721L22.9216 49.5097L22.5111 49.8123L23.0092 49.7014L22.5442 49.9126L23.0544 49.9076L22.5565 50.0167L23.0563 50.1196L22.5462 50.1229L23.0137 50.3253L22.5138 50.2241L22.9306 50.5197L22.4614 50.3155L22.8076 50.691L22.3926 50.3938L22.6519 50.8342L22.3076 50.4572L22.4693 50.9413L22.2117 50.501L22.2687 51.0076L22.1087 50.5236L22.0586 51.032L22.0019 50.5236L21.8499 51.0099L21.8998 50.5032L21.649 50.947L21.8026 50.4608L21.4644 50.8438L21.717 50.4002L21.3064 50.7027L21.6445 50.3214L21.1812 50.5344L21.5919 50.2302L21.0938 50.341L21.5587 50.1298L21.0468 50.1347L21.5465 50.0257L21.0466 49.9246L21.5566 49.9213L21.0875 49.717L21.5873 49.8199L21.1724 49.5227L21.6397 49.7285L21.2954 49.3515L21.7103 49.6487L21.451 49.2082L21.7952 49.587L21.6335 49.1028L21.8912 49.5415L21.8326 49.0347L21.9943 49.5189L22.0426 49.0104Z"\r
                                fill="#FDB521" />\r
                        </g>\r
                    </g>\r
                    <g style="mix-blend-mode:soft-light">\r
                        <path\r
                            d="M13.9732 43.7582C14.1836 36.2476 16.4204 32.3059 18.1776 30.3521C16.3789 32.0138 13.5708 35.9463 13.3335 44.4095C13.3335 44.4095 13.6928 50.9922 27.1107 48.4948L26.9873 47.9787C14.3213 50.0887 13.9732 43.7582 13.9732 43.7582Z"\r
                            fill="#FBCF74" />\r
                    </g>\r
                    <path\r
                        d="M36.3721 28.4985C36.3721 28.4985 42.3998 31.0042 42.9533 43.525C42.9533 43.525 42.7009 50.1114 29.2396 47.8327L30.0706 44.0811C30.0706 44.0811 39.9217 44.6456 39.8476 39.8642C39.8476 39.8642 39.8446 31.8954 36.367 28.4982"\r
                        fill="#DEA026" />\r
                    <g style="mix-blend-mode:multiply" opacity="0.1">\r
                        <mask id="mask4_343_15123" style="mask-type:luminance" maskUnits="userSpaceOnUse" x="29" y="28"\r
                            width="14" height="21">\r
                            <path\r
                                d="M36.3721 28.4985C36.3721 28.4985 42.3998 31.0042 42.9533 43.525C42.9533 43.525 42.7009 50.1114 29.2396 47.8327L30.0706 44.0811C30.0706 44.0811 39.9217 44.6456 39.8476 39.8642C39.8476 39.8642 39.8446 31.8954 36.367 28.4982"\r
                                fill="white" />\r
                        </mask>\r
                        <g mask="url(#mask4_343_15123)">\r
                            <path\r
                                d="M5.46069 52.8885C5.46069 52.8885 8.46353 51.5731 11.9053 51.5453C15.3471 51.5174 18.8056 53.1253 22.035 53.1854C25.2644 53.2455 30.4965 50.9645 33.1227 51.0287C35.7489 51.093 41.6217 53.5422 45.1082 53.5154C48.5947 53.4887 51.1892 51.3995 51.5197 51.4828"\r
                                stroke="#FDB521" stroke-width="7" stroke-miterlimit="10" />\r
                            <path d="M49.2128 45.8417L8.05444 46.1729L8.06854 47.9245L49.2269 47.5933L49.2128 45.8417Z"\r
                                fill="#FDB521" />\r
                            <path d="M49.1642 39.7101L8.00586 40.0413L8.0182 41.5746L49.1765 41.2434L49.1642 39.7101Z"\r
                                fill="#FDB521" />\r
                            <path d="M49.1425 37.0846L7.98413 37.4158L7.98766 37.8541L49.146 37.5229L49.1425 37.0846Z"\r
                                fill="#FDB521" />\r
                            <path d="M49.1308 35.5502L7.97241 35.8813L7.9777 36.538L49.136 36.2068L49.1308 35.5502Z"\r
                                fill="#FDB521" />\r
                            <path d="M49.1188 34.2374L7.96045 34.5686L7.96398 35.0069L49.1223 34.6758L49.1188 34.2374Z"\r
                                fill="#FDB521" />\r
                            <path d="M49.1073 32.7037L7.94897 33.0349L7.9525 33.4732L49.1108 33.1421L49.1073 32.7037Z"\r
                                fill="#FDB521" />\r
                            <path d="M49.1323 31.6002L7.87256 31.8271L7.87498 32.2666L49.1347 32.0396L49.1323 31.6002Z"\r
                                fill="#FDB521" />\r
                            <path d="M49.0836 29.8593L7.92529 30.1904L7.93058 30.8471L49.0889 30.5159L49.0836 29.8593Z"\r
                                fill="#FDB521" />\r
                            <path d="M49.0734 28.5443L7.91504 28.8755L7.92032 29.5321L49.0787 29.201L49.0734 28.5443Z"\r
                                fill="#FDB521" />\r
                            <path d="M49.1502 38.1779L8.21191 38.5073L8.21895 39.3823L49.1573 39.0529L49.1502 38.1779Z"\r
                                fill="#FDB521" />\r
                            <path\r
                                d="M30.7821 43.731C30.7834 43.9348 30.7242 44.1345 30.6121 44.3047C30.5 44.475 30.34 44.6082 30.1522 44.6875C29.9645 44.7669 29.7574 44.7888 29.5572 44.7505C29.357 44.7123 29.1726 44.6156 29.0273 44.4726C28.882 44.3297 28.7824 44.1468 28.7409 43.9473C28.6994 43.7477 28.718 43.5403 28.7944 43.3513C28.8707 43.1623 29.0013 43.0001 29.1697 42.8853C29.3381 42.7705 29.5368 42.7081 29.7406 42.7061C29.8763 42.7048 30.011 42.7303 30.1369 42.7811C30.2628 42.8319 30.3774 42.9071 30.4742 43.0023C30.5709 43.0975 30.6479 43.2109 30.7008 43.336C30.7536 43.461 30.7813 43.5953 30.7821 43.731Z"\r
                                fill="#FDB521" />\r
                            <path\r
                                d="M34.3978 43.7022C34.3991 43.906 34.34 44.1057 34.2279 44.2759C34.1158 44.4461 33.9557 44.5794 33.768 44.6587C33.5802 44.738 33.3732 44.76 33.1729 44.7217C32.9727 44.6835 32.7883 44.5868 32.6431 44.4438C32.4978 44.3008 32.3981 44.118 32.3566 43.9185C32.3152 43.7189 32.3338 43.5115 32.4101 43.3225C32.4864 43.1335 32.617 42.9713 32.7854 42.8565C32.9538 42.7417 33.1525 42.6793 33.3563 42.6773C33.4921 42.676 33.6267 42.7014 33.7526 42.7523C33.8785 42.8031 33.9931 42.8783 34.0899 42.9735C34.1866 43.0687 34.2637 43.1821 34.3165 43.3072C34.3694 43.4322 34.397 43.5665 34.3978 43.7022Z"\r
                                fill="#FDB521" />\r
                            <path\r
                                d="M38.0119 43.6734C38.0131 43.8772 37.954 44.0769 37.8419 44.2471C37.7298 44.4173 37.5697 44.5505 37.382 44.6299C37.1942 44.7092 36.9872 44.7312 36.787 44.6929C36.5867 44.6547 36.4024 44.558 36.2571 44.415C36.1118 44.272 36.0121 44.0892 35.9706 43.8897C35.9292 43.6901 35.9478 43.4827 36.0241 43.2937C36.1004 43.1047 36.231 42.9425 36.3994 42.8277C36.5678 42.7129 36.7665 42.6505 36.9703 42.6485C37.1061 42.6472 37.2408 42.6726 37.3666 42.7235C37.4925 42.7743 37.6071 42.8495 37.7039 42.9447C37.8007 43.0399 37.8777 43.1533 37.9305 43.2783C37.9834 43.4034 38.011 43.5376 38.0119 43.6734Z"\r
                                fill="#FDB521" />\r
                            <path\r
                                d="M41.6278 43.6429C41.6291 43.8467 41.5699 44.0464 41.4578 44.2166C41.3457 44.3868 41.1857 44.52 40.9979 44.5994C40.8102 44.6787 40.6031 44.7007 40.4029 44.6624C40.2027 44.6242 40.0183 44.5275 39.873 44.3845C39.7277 44.2415 39.6281 44.0587 39.5866 43.8591C39.5451 43.6596 39.5637 43.4522 39.6401 43.2632C39.7164 43.0742 39.847 42.912 40.0154 42.7972C40.1838 42.6823 40.3825 42.62 40.5863 42.618C40.722 42.6166 40.8567 42.6421 40.9826 42.693C41.1085 42.7438 41.2231 42.819 41.3199 42.9142C41.4166 43.0094 41.4936 43.1228 41.5465 43.2478C41.5993 43.3729 41.627 43.5071 41.6278 43.6429Z"\r
                                fill="#FDB521" />\r
                        </g>\r
                    </g>\r
                    <g style="mix-blend-mode:soft-light">\r
                        <path\r
                            d="M37.4919 29.2169C37.1495 28.9325 36.7734 28.6913 36.3721 28.4988C37.7121 29.8099 38.5363 31.8009 39.0444 33.7526C38.7356 32.2358 38.2517 30.6044 37.4919 29.2169Z"\r
                            fill="#FBCF74" />\r
                        <path\r
                            d="M42.0758 37.2311C42.4137 38.9234 42.6175 40.6397 42.6854 42.364C42.6854 42.364 42.4436 48.7857 29.483 46.7546L29.2413 47.8328C42.7026 50.1115 42.955 43.5252 42.955 43.5252C42.8781 41.4026 42.5835 39.2935 42.0758 37.2311Z"\r
                            fill="#FBCF74" />\r
                    </g>\r
                    <path\r
                        d="M24.9348 50.692L24.2345 50.3592L30.4444 37.2942L30.7937 37.4597C31.7212 37.9019 33.2597 37.3379 33.9252 35.9391C34.5907 34.5402 34.3671 33.146 33.4095 32.6898C32.4065 32.2151 31.0372 32.9347 30.4057 34.26C30.0467 35.0189 29.9476 35.7808 30.1287 36.4195L30.1864 36.6196L30.0518 36.7832C29.9848 36.8615 29.3757 37.5457 28.5736 37.482L28.6337 36.7107C28.8948 36.7001 29.1428 36.5934 29.33 36.4111C29.1857 35.5658 29.3179 34.6966 29.7068 33.9325C30.5318 32.1976 32.3432 31.3274 33.7438 31.993C35.101 32.6369 35.4786 34.4751 34.6291 36.2687C33.8979 37.8046 32.2039 38.6703 30.8336 38.284L24.9348 50.692Z"\r
                        fill="#C77C29" />\r
                    <mask id="mask5_343_15123" style="mask-type:luminance" maskUnits="userSpaceOnUse" x="24" y="31"\r
                        width="12" height="20">\r
                        <path\r
                            d="M24.9348 50.692L24.2345 50.3592L30.4444 37.2942L30.7937 37.4597C31.7212 37.9019 33.2597 37.3379 33.9252 35.9391C34.5907 34.5402 34.3671 33.146 33.4095 32.6898C32.4065 32.2151 31.0372 32.9347 30.4057 34.26C30.0467 35.0189 29.9476 35.7808 30.1287 36.4195L30.1864 36.6196L30.0518 36.7832C29.9848 36.8615 29.3757 37.5457 28.5736 37.482L28.6337 36.7107C28.8948 36.7001 29.1428 36.5934 29.33 36.4111C29.1857 35.5658 29.3179 34.6966 29.7068 33.9325C30.5318 32.1976 32.3432 31.3274 33.7438 31.993C35.101 32.6369 35.4786 34.4751 34.6291 36.2687C33.8979 37.8046 32.2039 38.6703 30.8336 38.284L24.9348 50.692Z"\r
                            fill="white" />\r
                    </mask>\r
                    <g mask="url(#mask5_343_15123)">\r
                        <path d="M24.1405 48.45L23.697 49.3831L26.147 50.5474L26.5905 49.6143L24.1405 48.45Z"\r
                            fill="#204285" />\r
                        <path d="M25.0794 46.4729L24.636 47.406L27.0844 48.5696L27.5279 47.6365L25.0794 46.4729Z"\r
                            fill="#204285" />\r
                        <path d="M26.023 44.4863L25.5796 45.4194L28.028 46.583L28.4715 45.6499L26.023 44.4863Z"\r
                            fill="#204285" />\r
                        <path d="M26.9658 42.5108L26.5222 43.4438L28.9704 44.6079L29.4141 43.6748L26.9658 42.5108Z"\r
                            fill="#204285" />\r
                        <path d="M27.9487 40.484L27.5054 41.4182L29.9567 42.5814L30.4 41.6471L27.9487 40.484Z"\r
                            fill="#204285" />\r
                        <path d="M28.8509 38.5435L28.4075 39.4766L30.8559 40.6402L31.2993 39.7071L28.8509 38.5435Z"\r
                            fill="#204285" />\r
                        <path d="M30.6476 36.7134L29.791 37.291L31.3075 39.5401L32.1641 38.9625L30.6476 36.7134Z"\r
                            fill="#204285" />\r
                        <path d="M32.5414 36.0425L31.6848 36.6201L33.2004 38.8678L34.0569 38.2902L32.5414 36.0425Z"\r
                            fill="#204285" />\r
                        <path d="M33.1123 34.9347L32.72 35.8904L35.2277 36.9199L35.6201 35.9641L33.1123 34.9347Z"\r
                            fill="#204285" />\r
                        <path d="M35.9449 33.0686L33.2461 33.3413L33.35 34.3692L36.0488 34.0964L35.9449 33.0686Z"\r
                            fill="#204285" />\r
                        <path d="M33.4872 30.8039L32.281 33.2317L33.2062 33.6914L34.4124 31.2636L33.4872 30.8039Z"\r
                            fill="#204285" />\r
                        <path d="M30.7877 31.2544L29.8821 31.7515L31.1864 34.1279L32.0921 33.6308L30.7877 31.2544Z"\r
                            fill="#204285" />\r
                        <path d="M28.8132 33.3622L28.2695 34.2407L30.5747 35.6672L31.1184 34.7886L28.8132 33.3622Z"\r
                            fill="#204285" />\r
                        <path d="M27.715 35.8962L27.5671 36.9187L30.2518 37.307L30.3997 36.2845L27.715 35.8962Z"\r
                            fill="#204285" />\r
                    </g>\r
                    <path\r
                        d="M29.0767 50.1685L24.893 33.3035L23.1247 31.3946L23.5991 30.9566L25.4784 32.9864L25.4991 33.067L29.7034 50.0125L29.0767 50.1685Z"\r
                        fill="#C77C29" />\r
                    <path d="M30.1908 49.7333L28.6843 50.093L28.8644 50.8471L30.3709 50.4873L30.1908 49.7333Z"\r
                        fill="#8A5221" />\r
                    <path d="M30.7476 50.3991L28.4871 50.939L28.6068 51.4406L30.8674 50.9007L30.7476 50.3991Z"\r
                        fill="#6D3D18" />\r
                    <path d="M23.377 31.6794L22.6066 44.0822L23.4666 44.0756L23.377 31.6794Z" fill="#7A5526" />\r
                    <path d="M23.4064 31.4886L20.7631 43.6311L21.6147 43.7549L23.4064 31.4886Z" fill="#7A5526" />\r
                    <path d="M23.3425 31.3569L24.4411 43.7338L25.2921 43.5992L23.3425 31.3569Z" fill="#7A5526" />\r
                    <path\r
                        d="M25.916 45.1982C25.916 45.1982 28.0273 43.5239 28.6736 43.8653L28.7133 44.2124C28.7133 44.2124 29.3797 44.562 29.6412 44.3549L29.7824 44.0884C29.7824 44.0884 32.0136 44.749 31.4694 46.0558C30.9252 47.3626 29.9837 49.0606 29.1644 48.6771C28.3451 48.2935 26.9288 47.8439 26.9288 47.8439L26.1768 47.885L25.916 45.1982Z"\r
                        fill="#F4A525" />\r
                    <path\r
                        d="M30.7736 44.7707C30.7736 44.7707 29.0228 43.0971 28.3801 43.4484L28.201 43.821C28.201 43.821 27.5267 44.1806 27.2676 43.9779L27.4659 43.5738C27.4659 43.5738 24.6737 44.4273 25.2411 45.7266C25.8084 47.0258 26.7716 48.7054 27.5877 48.3101C28.4039 47.9149 29.8093 47.437 29.8093 47.437L30.5619 47.4666L30.7736 44.7707Z"\r
                        fill="#FDB521" />\r
                    <path\r
                        d="M31.4521 48.1407C30.7576 48.0649 30.0251 47.9643 29.2451 47.8262L30.0761 44.0746C30.0761 44.0746 31.063 44.1296 32.4082 44.0527L31.4521 48.1407Z"\r
                        fill="#F8B518" />\r
                    <path\r
                        d="M24.906 48.8401C25.6005 48.7539 26.3331 48.6393 27.1107 48.4947L26.2182 44.7578C25.4417 44.8045 24.6634 44.8118 23.8862 44.7797L24.906 48.8401Z"\r
                        fill="#F8B518" />\r
                </svg>\r
\r
            </div>\r
\r
            <div class="text-white w-full">\r
                <h2\r
                    class="text-[24px] lg:text-[36px] leading-[36px] font-bold mb-5                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                       \` font-bold">\r
                    AI Trip Planner</h2>\r
                <p class="font-medium text-[16px] lg:text-[24px] leading-[38px] mb-5 ">Tell us about your dream Egypt\r
                    journey and\r
                    we'll\r
                    create a\r
                    personalized itinerary just\r
                    for you</p>\r
                <div class="flex items-center gap-5">\r
                    <div class="progress-bar">\r
                        <div class="progress-bar-fill"></div>\r
                    </div>\r
                    <div>Step\xA01\xA0of\xA09</div>\r
                </div>\r
            </div>\r
\r
        </div>\r
\r
        <div class=" my-10">\r
            <app-main-title [text]="{firstText: 'Where do' , span: 'you want' , secondText:'to go?'}" [center]="true"\r
                discription="Select all destinations you'd like to visit"></app-main-title>\r
        </div>\r
        <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5 ">\r
            <div\r
                class="w-full rounded-[16px] text-center py-[32px] flex items-center justify-center gap-2 bg-white shadow-[0px_0px_63.3px_-26px_rgba(0,0,0,0.15)]">\r
                <span>\r
                    <svg width="36" height="36" viewBox="0 0 36 36" fill="none" xmlns="http://www.w3.org/2000/svg">\r
                        <path\r
                            d="M24.3599 11.6401L21.6539 19.7566C21.5066 20.1985 21.2585 20.6 20.9291 20.9294C20.5998 21.2587 20.1983 21.5069 19.7564 21.6541L11.6399 24.3601L14.3459 16.2436C14.4932 15.8018 14.7413 15.4002 15.0707 15.0709C15.4 14.7415 15.8015 14.4934 16.2434 14.3461L24.3599 11.6401Z"\r
                            stroke="black" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" />\r
                        <path\r
                            d="M18 33C26.2843 33 33 26.2843 33 18C33 9.71573 26.2843 3 18 3C9.71573 3 3 9.71573 3 18C3 26.2843 9.71573 33 18 33Z"\r
                            stroke="black" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" />\r
                    </svg>\r
\r
                </span>\r
                <span>Cairo</span>\r
            </div>\r
            <div\r
                class="w-full rounded-[16px] text-center py-[32px] flex items-center justify-center gap-2 bg-white shadow-[0px_0px_63.3px_-26px_rgba(0,0,0,0.15)]">\r
                <span>\r
                    <svg width="36" height="36" viewBox="0 0 36 36" fill="none" xmlns="http://www.w3.org/2000/svg">\r
                        <path\r
                            d="M24.3599 11.6401L21.6539 19.7566C21.5066 20.1985 21.2585 20.6 20.9291 20.9294C20.5998 21.2587 20.1983 21.5069 19.7564 21.6541L11.6399 24.3601L14.3459 16.2436C14.4932 15.8018 14.7413 15.4002 15.0707 15.0709C15.4 14.7415 15.8015 14.4934 16.2434 14.3461L24.3599 11.6401Z"\r
                            stroke="black" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" />\r
                        <path\r
                            d="M18 33C26.2843 33 33 26.2843 33 18C33 9.71573 26.2843 3 18 3C9.71573 3 3 9.71573 3 18C3 26.2843 9.71573 33 18 33Z"\r
                            stroke="black" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" />\r
                    </svg>\r
\r
                </span>\r
                <span>Cairo</span>\r
            </div>\r
            <div\r
                class="w-full rounded-[16px] text-center py-[32px] flex items-center justify-center gap-2 bg-white shadow-[0px_0px_63.3px_-26px_rgba(0,0,0,0.15)]">\r
                <span>\r
                    <svg width="36" height="36" viewBox="0 0 36 36" fill="none" xmlns="http://www.w3.org/2000/svg">\r
                        <path\r
                            d="M24.3599 11.6401L21.6539 19.7566C21.5066 20.1985 21.2585 20.6 20.9291 20.9294C20.5998 21.2587 20.1983 21.5069 19.7564 21.6541L11.6399 24.3601L14.3459 16.2436C14.4932 15.8018 14.7413 15.4002 15.0707 15.0709C15.4 14.7415 15.8015 14.4934 16.2434 14.3461L24.3599 11.6401Z"\r
                            stroke="black" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" />\r
                        <path\r
                            d="M18 33C26.2843 33 33 26.2843 33 18C33 9.71573 26.2843 3 18 3C9.71573 3 3 9.71573 3 18C3 26.2843 9.71573 33 18 33Z"\r
                            stroke="black" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" />\r
                    </svg>\r
\r
                </span>\r
                <span>Cairo</span>\r
            </div>\r
            <div\r
                class="w-full rounded-[16px] text-center py-[32px] flex items-center justify-center gap-2 bg-white shadow-[0px_0px_63.3px_-26px_rgba(0,0,0,0.15)]">\r
                <span>\r
                    <svg width="36" height="36" viewBox="0 0 36 36" fill="none" xmlns="http://www.w3.org/2000/svg">\r
                        <path\r
                            d="M24.3599 11.6401L21.6539 19.7566C21.5066 20.1985 21.2585 20.6 20.9291 20.9294C20.5998 21.2587 20.1983 21.5069 19.7564 21.6541L11.6399 24.3601L14.3459 16.2436C14.4932 15.8018 14.7413 15.4002 15.0707 15.0709C15.4 14.7415 15.8015 14.4934 16.2434 14.3461L24.3599 11.6401Z"\r
                            stroke="black" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" />\r
                        <path\r
                            d="M18 33C26.2843 33 33 26.2843 33 18C33 9.71573 26.2843 3 18 3C9.71573 3 3 9.71573 3 18C3 26.2843 9.71573 33 18 33Z"\r
                            stroke="black" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" />\r
                    </svg>\r
\r
                </span>\r
                <span>Cairo</span>\r
            </div>\r
            <div\r
                class="w-full rounded-[16px] text-center py-[32px] flex items-center justify-center gap-2 bg-white shadow-[0px_0px_63.3px_-26px_rgba(0,0,0,0.15)]">\r
                <span>\r
                    <svg width="36" height="36" viewBox="0 0 36 36" fill="none" xmlns="http://www.w3.org/2000/svg">\r
                        <path\r
                            d="M24.3599 11.6401L21.6539 19.7566C21.5066 20.1985 21.2585 20.6 20.9291 20.9294C20.5998 21.2587 20.1983 21.5069 19.7564 21.6541L11.6399 24.3601L14.3459 16.2436C14.4932 15.8018 14.7413 15.4002 15.0707 15.0709C15.4 14.7415 15.8015 14.4934 16.2434 14.3461L24.3599 11.6401Z"\r
                            stroke="black" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" />\r
                        <path\r
                            d="M18 33C26.2843 33 33 26.2843 33 18C33 9.71573 26.2843 3 18 3C9.71573 3 3 9.71573 3 18C3 26.2843 9.71573 33 18 33Z"\r
                            stroke="black" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" />\r
                    </svg>\r
\r
                </span>\r
                <span>Cairo</span>\r
            </div>\r
\r
        </div>\r
        <div class="my-10">\r
            <button\r
                class="w-full rounded-[12px] text-center py-[12px] flex items-center justify-center gap-2 bg-[#27AFCB]">\r
                <span class="text-white">Continue</span>\r
            </button>\r
        </div>\r
\r
    </div>\r
</section>\r
\r
\r
<app-safety-emrg></app-safety-emrg>`, styles: ["/* src/app/features/make-ur-trip/make-ur-trip.component.scss */\n.plannerSteps {\n  background:\n    linear-gradient(\n      90deg,\n      #FFBD45 71.23%,\n      #FFFFFF 174.3%);\n}\n.progress-bar {\n  width: 100%;\n  height: 20px;\n  background-color: rgba(255, 255, 255, 0.4156862745);\n  border-radius: 10px;\n  overflow: hidden;\n}\n.progress-bar-fill {\n  height: 100%;\n  background-color: white;\n  border-radius: 10px;\n  width: 20%;\n  transition: width 0.5s ease-in-out;\n}\n/*# sourceMappingURL=make-ur-trip.component.css.map */\n"] }]
  }], null, null);
})();
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && \u0275setClassDebugInfo(MakeUrTripComponent, { className: "MakeUrTripComponent", filePath: "features/make-ur-trip/make-ur-trip.component.ts", lineNumber: 11 });
})();

// src/app/features/features.route.ts
var featuresRoutes = [
  {
    path: "",
    redirectTo: "home",
    pathMatch: "full"
  },
  {
    path: "home",
    component: HomeComponent
  },
  {
    path: "media-gallery",
    component: MediaGalaryComponent
  },
  {
    path: "crowd-weather",
    component: WeatherComponent
  },
  {
    path: "our-trip",
    component: OurtripComponent
  },
  {
    path: "events",
    component: UpcomingEventComponent
  },
  {
    path: "make-trip",
    component: MakeUrTripComponent
  }
];
export {
  featuresRoutes
};
/*! Bundled license information:

gsap/gsap-core.js:
  (*!
   * GSAP 3.14.2
   * https://gsap.com
   *
   * @license Copyright 2008-2025, GreenSock. All rights reserved.
   * Subject to the terms at https://gsap.com/standard-license
   * @author: Jack Doyle, jack@greensock.com
  *)

gsap/CSSPlugin.js:
  (*!
   * CSSPlugin 3.14.2
   * https://gsap.com
   *
   * Copyright 2008-2025, GreenSock. All rights reserved.
   * Subject to the terms at https://gsap.com/standard-license
   * @author: Jack Doyle, jack@greensock.com
  *)

gsap/Observer.js:
  (*!
   * Observer 3.14.2
   * https://gsap.com
   *
   * @license Copyright 2008-2025, GreenSock. All rights reserved.
   * Subject to the terms at https://gsap.com/standard-license
   * @author: Jack Doyle, jack@greensock.com
  *)

gsap/ScrollTrigger.js:
  (*!
   * ScrollTrigger 3.14.2
   * https://gsap.com
   *
   * @license Copyright 2008-2025, GreenSock. All rights reserved.
   * Subject to the terms at https://gsap.com/standard-license
   * @author: Jack Doyle, jack@greensock.com
  *)
*/
//# sourceMappingURL=chunk-H6US73IV.mjs.map
