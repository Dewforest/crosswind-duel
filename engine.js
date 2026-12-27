//region block: polyfills
if (typeof Math.imul === 'undefined') {
  Math.imul = function imul(a, b) {
    return (a & 4.29490176E9) * (b & 65535) + (a & 65535) * (b | 0) | 0;
  };
}
if (typeof Array.prototype.fill === 'undefined') {
  // Polyfill from https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Array/fill#Polyfill
  Object.defineProperty(Array.prototype, 'fill', {value: function (value) {
    // Steps 1-2.
    if (this == null) {
      throw new TypeError('this is null or not defined');
    }
    var O = Object(this); // Steps 3-5.
    var len = O.length >>> 0; // Steps 6-7.
    var start = arguments[1];
    var relativeStart = start >> 0; // Step 8.
    var k = relativeStart < 0 ? Math.max(len + relativeStart, 0) : Math.min(relativeStart, len); // Steps 9-10.
    var end = arguments[2];
    var relativeEnd = end === undefined ? len : end >> 0; // Step 11.
    var finalValue = relativeEnd < 0 ? Math.max(len + relativeEnd, 0) : Math.min(relativeEnd, len); // Step 12.
    while (k < finalValue) {
      O[k] = value;
      k++;
    }
    ; // Step 13.
    return O;
  }});
}
[Int8Array, Int16Array, Uint16Array, Int32Array, Float32Array, Float64Array].forEach(function (TypedArray) {
  if (typeof TypedArray.prototype.fill === 'undefined') {
    Object.defineProperty(TypedArray.prototype, 'fill', {value: Array.prototype.fill});
  }
});
//endregion
var wind = function (_) {
  'use strict';
  //region block: imports
  var imul = Math.imul;
  //endregion
  //region block: pre-declaration
  initMetadataForObject(Unit, 'Unit');
  initMetadataForClass(Exception, 'Exception', Exception_init_$Create$, Error);
  initMetadataForClass(RuntimeException, 'RuntimeException', RuntimeException_init_$Create$, Exception);
  initMetadataForClass(IllegalArgumentException, 'IllegalArgumentException', IllegalArgumentException_init_$Create$, RuntimeException);
  initMetadataForClass(IndexOutOfBoundsException, 'IndexOutOfBoundsException', IndexOutOfBoundsException_init_$Create$, RuntimeException);
  initMetadataForCompanion(Companion);
  initMetadataForClass(Court, 'Court');
  //endregion
  function implement(interfaces) {
    var maxSize = 1;
    var masks = [];
    var inductionVariable = 0;
    var last = interfaces.length;
    while (inductionVariable < last) {
      var i = interfaces[inductionVariable];
      inductionVariable = inductionVariable + 1 | 0;
      var currentSize = maxSize;
      var tmp0_elvis_lhs = i.prototype.$imask$;
      var imask = tmp0_elvis_lhs == null ? i.$imask$ : tmp0_elvis_lhs;
      if (!(imask == null)) {
        masks.push(imask);
        currentSize = imask.length;
      }
      var iid = i.$metadata$.iid;
      var tmp;
      if (iid == null) {
        tmp = null;
      } else {
        // Inline function 'kotlin.let' call
        tmp = bitMaskWith(iid);
      }
      var iidImask = tmp;
      if (!(iidImask == null)) {
        masks.push(iidImask);
        currentSize = Math.max(currentSize, iidImask.length);
      }
      if (currentSize > maxSize) {
        maxSize = currentSize;
      }
    }
    return compositeBitMask(maxSize, masks);
  }
  function bitMaskWith(activeBit) {
    var numberIndex = activeBit >> 5;
    var intArray = new Int32Array(numberIndex + 1 | 0);
    var positionInNumber = activeBit & 31;
    var numberWithSettledBit = 1 << positionInNumber;
    intArray[numberIndex] = intArray[numberIndex] | numberWithSettledBit;
    return intArray;
  }
  function compositeBitMask(capacity, masks) {
    var tmp = 0;
    var tmp_0 = new Int32Array(capacity);
    while (tmp < capacity) {
      var tmp_1 = tmp;
      var result = 0;
      var inductionVariable = 0;
      var last = masks.length;
      while (inductionVariable < last) {
        var mask = masks[inductionVariable];
        inductionVariable = inductionVariable + 1 | 0;
        if (tmp_1 < mask.length) {
          result = result | mask[tmp_1];
        }
      }
      tmp_0[tmp_1] = result;
      tmp = tmp + 1 | 0;
    }
    return tmp_0;
  }
  function objectCreate(proto) {
    proto = proto === VOID ? null : proto;
    return Object.create(proto);
  }
  function defineProp(obj, name, getter, setter, enumerable) {
    return Object.defineProperty(obj, name, {configurable: true, get: getter, set: setter, enumerable: enumerable});
  }
  function equals(obj1, obj2) {
    if (obj1 == null) {
      return obj2 == null;
    }
    if (obj2 == null) {
      return false;
    }
    if (typeof obj1 === 'object' && typeof obj1.equals === 'function') {
      return obj1.equals(obj2);
    }
    if (obj1 !== obj1) {
      return obj2 !== obj2;
    }
    if (typeof obj1 === 'number' && typeof obj2 === 'number') {
      var tmp;
      if (obj1 === obj2) {
        var tmp_0;
        if (obj1 !== 0) {
          tmp_0 = true;
        } else {
          // Inline function 'kotlin.js.asDynamic' call
          var tmp_1 = 1 / obj1;
          // Inline function 'kotlin.js.asDynamic' call
          tmp_0 = tmp_1 === 1 / obj2;
        }
        tmp = tmp_0;
      } else {
        tmp = false;
      }
      return tmp;
    }
    return obj1 === obj2;
  }
  function captureStack(instance, constructorFunction) {
    if (Error.captureStackTrace != null) {
      Error.captureStackTrace(instance, constructorFunction);
    } else {
      // Inline function 'kotlin.js.asDynamic' call
      instance.stack = (new Error()).stack;
    }
  }
  function protoOf(constructor) {
    return constructor.prototype;
  }
  function defineMessage(message, cause) {
    var tmp;
    if (isUndefined(message)) {
      var tmp_0;
      if (isUndefined(cause)) {
        tmp_0 = message;
      } else {
        var tmp1_elvis_lhs = cause == null ? null : cause.toString();
        tmp_0 = tmp1_elvis_lhs == null ? VOID : tmp1_elvis_lhs;
      }
      tmp = tmp_0;
    } else {
      tmp = message == null ? VOID : message;
    }
    return tmp;
  }
  function isUndefined(value) {
    return value === VOID;
  }
  function extendThrowable(this_, message, cause) {
    defineFieldOnInstance(this_, 'message', defineMessage(message, cause));
    defineFieldOnInstance(this_, 'cause', cause);
    defineFieldOnInstance(this_, 'name', Object.getPrototypeOf(this_).constructor.name);
  }
  function defineFieldOnInstance(this_, name, value) {
    Object.defineProperty(this_, name, {configurable: true, writable: true, value: value});
  }
  function createMetadata(kind, name, defaultConstructor, associatedObjectKey, associatedObjects, suspendArity) {
    var undef = VOID;
    var iid = kind === 'interface' ? generateInterfaceId() : VOID;
    return {kind: kind, simpleName: name, associatedObjectKey: associatedObjectKey, associatedObjects: associatedObjects, suspendArity: suspendArity, $kClass$: undef, defaultConstructor: defaultConstructor, iid: iid};
  }
  function generateInterfaceId() {
    if (globalInterfaceId === VOID) {
      globalInterfaceId = 0;
    }
    // Inline function 'kotlin.js.unsafeCast' call
    globalInterfaceId = globalInterfaceId + 1 | 0;
    // Inline function 'kotlin.js.unsafeCast' call
    return globalInterfaceId;
  }
  var globalInterfaceId;
  function initMetadataForClass(ctor, name, defaultConstructor, parent, interfaces, suspendArity, associatedObjectKey, associatedObjects) {
    var kind = 'class';
    initMetadataFor(kind, ctor, name, defaultConstructor, parent, interfaces, suspendArity, associatedObjectKey, associatedObjects);
  }
  function initMetadataFor(kind, ctor, name, defaultConstructor, parent, interfaces, suspendArity, associatedObjectKey, associatedObjects) {
    if (!(parent == null)) {
      ctor.prototype = Object.create(parent.prototype);
      ctor.prototype.constructor = ctor;
    }
    var metadata = createMetadata(kind, name, defaultConstructor, associatedObjectKey, associatedObjects, suspendArity);
    ctor.$metadata$ = metadata;
    if (!(interfaces == null)) {
      var receiver = !equals(metadata.iid, VOID) ? ctor : ctor.prototype;
      receiver.$imask$ = implement(interfaces);
    }
  }
  function initMetadataForObject(ctor, name, defaultConstructor, parent, interfaces, suspendArity, associatedObjectKey, associatedObjects) {
    var kind = 'object';
    initMetadataFor(kind, ctor, name, defaultConstructor, parent, interfaces, suspendArity, associatedObjectKey, associatedObjects);
  }
  function initMetadataForLambda(ctor, parent, interfaces, suspendArity) {
    initMetadataForClass(ctor, 'Lambda', VOID, parent, interfaces, suspendArity, VOID, VOID);
  }
  function initMetadataForCoroutine(ctor, parent, interfaces, suspendArity) {
    initMetadataForClass(ctor, 'Coroutine', VOID, parent, interfaces, suspendArity, VOID, VOID);
  }
  function initMetadataForFunctionReference(ctor, parent, interfaces, suspendArity) {
    initMetadataForClass(ctor, 'FunctionReference', VOID, parent, interfaces, suspendArity, VOID, VOID);
  }
  function initMetadataForCompanion(ctor, parent, interfaces, suspendArity) {
    initMetadataForObject(ctor, 'Companion', VOID, parent, interfaces, suspendArity, VOID, VOID);
  }
  function get_VOID() {
    _init_properties_void_kt__3zg9as();
    return VOID;
  }
  var VOID;
  var properties_initialized_void_kt_e4ret2;
  function _init_properties_void_kt__3zg9as() {
    if (!properties_initialized_void_kt_e4ret2) {
      properties_initialized_void_kt_e4ret2 = true;
      VOID = void 0;
    }
  }
  function fill(_this__u8e3s4, element, fromIndex, toIndex) {
    fromIndex = fromIndex === VOID ? 0 : fromIndex;
    toIndex = toIndex === VOID ? _this__u8e3s4.length : toIndex;
    Companion_instance.checkRangeIndexes_mmy49x_k$(fromIndex, toIndex, _this__u8e3s4.length);
    // Inline function 'kotlin.js.nativeFill' call
    // Inline function 'kotlin.js.asDynamic' call
    _this__u8e3s4.fill(element, fromIndex, toIndex);
  }
  function Unit() {
  }
  protoOf(Unit).toString = function () {
    return 'kotlin.Unit';
  };
  var Unit_instance;
  function Unit_getInstance() {
    return Unit_instance;
  }
  function Exception_init_$Init$($this) {
    extendThrowable($this);
    Exception.call($this);
    return $this;
  }
  function Exception_init_$Create$() {
    var tmp = Exception_init_$Init$(objectCreate(protoOf(Exception)));
    captureStack(tmp, Exception_init_$Create$);
    return tmp;
  }
  function Exception_init_$Init$_0(message, $this) {
    extendThrowable($this, message);
    Exception.call($this);
    return $this;
  }
  function Exception() {
    captureStack(this, Exception);
  }
  function IllegalArgumentException_init_$Init$($this) {
    RuntimeException_init_$Init$($this);
    IllegalArgumentException.call($this);
    return $this;
  }
  function IllegalArgumentException_init_$Create$() {
    var tmp = IllegalArgumentException_init_$Init$(objectCreate(protoOf(IllegalArgumentException)));
    captureStack(tmp, IllegalArgumentException_init_$Create$);
    return tmp;
  }
  function IllegalArgumentException_init_$Init$_0(message, $this) {
    RuntimeException_init_$Init$_0(message, $this);
    IllegalArgumentException.call($this);
    return $this;
  }
  function IllegalArgumentException_init_$Create$_0(message) {
    var tmp = IllegalArgumentException_init_$Init$_0(message, objectCreate(protoOf(IllegalArgumentException)));
    captureStack(tmp, IllegalArgumentException_init_$Create$_0);
    return tmp;
  }
  function IllegalArgumentException() {
    captureStack(this, IllegalArgumentException);
  }
  function RuntimeException_init_$Init$($this) {
    Exception_init_$Init$($this);
    RuntimeException.call($this);
    return $this;
  }
  function RuntimeException_init_$Create$() {
    var tmp = RuntimeException_init_$Init$(objectCreate(protoOf(RuntimeException)));
    captureStack(tmp, RuntimeException_init_$Create$);
    return tmp;
  }
  function RuntimeException_init_$Init$_0(message, $this) {
    Exception_init_$Init$_0(message, $this);
    RuntimeException.call($this);
    return $this;
  }
  function RuntimeException() {
    captureStack(this, RuntimeException);
  }
  function IndexOutOfBoundsException_init_$Init$($this) {
    RuntimeException_init_$Init$($this);
    IndexOutOfBoundsException.call($this);
    return $this;
  }
  function IndexOutOfBoundsException_init_$Create$() {
    var tmp = IndexOutOfBoundsException_init_$Init$(objectCreate(protoOf(IndexOutOfBoundsException)));
    captureStack(tmp, IndexOutOfBoundsException_init_$Create$);
    return tmp;
  }
  function IndexOutOfBoundsException_init_$Init$_0(message, $this) {
    RuntimeException_init_$Init$_0(message, $this);
    IndexOutOfBoundsException.call($this);
    return $this;
  }
  function IndexOutOfBoundsException_init_$Create$_0(message) {
    var tmp = IndexOutOfBoundsException_init_$Init$_0(message, objectCreate(protoOf(IndexOutOfBoundsException)));
    captureStack(tmp, IndexOutOfBoundsException_init_$Create$_0);
    return tmp;
  }
  function IndexOutOfBoundsException() {
    captureStack(this, IndexOutOfBoundsException);
  }
  function Companion() {
    this.maxArraySize_1 = 2147483639;
  }
  protoOf(Companion).checkRangeIndexes_mmy49x_k$ = function (fromIndex, toIndex, size) {
    if (fromIndex < 0 || toIndex > size) {
      throw IndexOutOfBoundsException_init_$Create$_0('fromIndex: ' + fromIndex + ', toIndex: ' + toIndex + ', size: ' + size);
    }
    if (fromIndex > toIndex) {
      throw IllegalArgumentException_init_$Create$_0('fromIndex: ' + fromIndex + ' > toIndex: ' + toIndex);
    }
  };
  var Companion_instance;
  function Companion_getInstance() {
    return Companion_instance;
  }
  function random($this) {
    $this.state_1 = imul($this.state_1, 1664525) + 1013904223 | 0;
    return $this.state_1 >>> 1 | 0;
  }
  function planFlight($this) {
    $this.origin_1 = $this.x;
    $this.startY_1 = $this.y;
    $this.lift_1 = ((random($this) % 2 | 0) === 0 ? -1 : 1) * (36.0 + (random($this) % 104 | 0));
    $this.botWindow_1 = 146.0 - $this.speed * (0.045 + (random($this) % 191 | 0) / 1000.0);
  }
  function announce($this, action, side) {
    $this.event = action;
    $this.actor = side;
    $this.eventTick = $this.tick;
  }
  function tap($this, side) {
    if ($this.over || $this.countdown > 0 || !($this.receiver === side) || !($this.delay(side) === 0))
      return Unit_instance;
    if (!$this.inZone) {
      $this.locks_1[side] = $this.tick + 38 | 0;
      var _array__4zh2yp = $this.early_1;
      _array__4zh2yp[side] = _array__4zh2yp[side] + 1 | 0;
      announce($this, 'early', side);
      return Unit_instance;
    }
    var strike = $this.perfectZone;
    if (strike) {
      var _array__4zh2yp_0 = $this.perfects_1;
      _array__4zh2yp_0[side] = _array__4zh2yp_0[side] + 1 | 0;
    }
    var _array__4zh2yp_1 = $this.hits_1;
    _array__4zh2yp_1[side] = _array__4zh2yp_1[side] + 1 | 0;
    $this.rally = $this.rally + 1 | 0;
    if ($this.rally > $this.best) {
      $this.best = $this.rally;
      $this.bestTick = $this.tick;
      $this.bestStart = $this.serveTick_1;
    }
    var tmp = $this;
    // Inline function 'kotlin.math.min' call
    var b = 690.0 + imul($this.rally, 54) + (strike ? 210 : 0);
    tmp.speed = Math.min(1510.0, b);
    $this.receiver = 1 - side | 0;
    announce($this, strike ? 'perfect' : 'save', side);
    planFlight($this);
  }
  function goal($this) {
    $this.scorer = 1 - $this.receiver | 0;
    if ($this.scorer === 0) {
      $this.left = $this.left + 1 | 0;
    } else {
      $this.right = $this.right + 1 | 0;
    }
    announce($this, 'point', $this.scorer);
    if ($this.timeLeft === 0) {
      $this.over = true;
      return Unit_instance;
    }
    $this.rally = 0;
    $this.speed = 690.0;
    $this.countdown = 87;
    $this.serveTick_1 = $this.tick + $this.countdown | 0;
    $this.receiver = $this.scorer;
    $this.x = 600.0;
    $this.y = 260.0;
    fill($this.locks_1, 0);
    planFlight($this);
  }
  function Court(solo, seed) {
    this.solo = solo;
    this.seed = seed;
    this.tick = 0;
    this.timeLeft = 3600;
    this.countdown = 240;
    this.over = false;
    this.left = 0;
    this.right = 0;
    this.receiver = (this.seed % 2 | 0) === 0 ? 0 : 1;
    this.x = 600.0;
    this.y = 260.0;
    this.speed = 690.0;
    this.rally = 0;
    this.best = 0;
    this.bestTick = 0;
    this.serveTick_1 = 240;
    this.bestStart = 240;
    this.event = 'ready';
    this.eventTick = 0;
    this.actor = -1;
    this.scorer = -1;
    this.origin_1 = 600.0;
    this.lift_1 = 118.0;
    this.startY_1 = 260.0;
    this.state_1 = this.seed;
    this.botWindow_1 = 0.0;
    this.locks_1 = new Int32Array(2);
    this.hits_1 = new Int32Array(2);
    this.perfects_1 = new Int32Array(2);
    this.early_1 = new Int32Array(2);
    planFlight(this);
  }
  protoOf(Court).get_solo_woufxk_k$ = function () {
    return this.solo;
  };
  protoOf(Court).get_seed_wou8ca_k$ = function () {
    return this.seed;
  };
  protoOf(Court).get_tick_wouy92_k$ = function () {
    return this.tick;
  };
  protoOf(Court).get_timeLeft_4v7yv1_k$ = function () {
    return this.timeLeft;
  };
  protoOf(Court).get_countdown_uvlpqg_k$ = function () {
    return this.countdown;
  };
  protoOf(Court).get_over_wos10d_k$ = function () {
    return this.over;
  };
  protoOf(Court).get_left_woprgw_k$ = function () {
    return this.left;
  };
  protoOf(Court).get_right_ixz7xv_k$ = function () {
    return this.right;
  };
  protoOf(Court).get_receiver_puon20_k$ = function () {
    return this.receiver;
  };
  protoOf(Court).get_x_1mhr67_k$ = function () {
    return this.x;
  };
  protoOf(Court).get_y_1mhr68_k$ = function () {
    return this.y;
  };
  protoOf(Court).get_speed_iynfvi_k$ = function () {
    return this.speed;
  };
  protoOf(Court).get_rally_ixu7up_k$ = function () {
    return this.rally;
  };
  protoOf(Court).get_best_wojdwt_k$ = function () {
    return this.best;
  };
  protoOf(Court).get_bestTick_1c1f9y_k$ = function () {
    return this.bestTick;
  };
  protoOf(Court).get_bestStart_tnj3g5_k$ = function () {
    return this.bestStart;
  };
  protoOf(Court).get_event_ir25pt_k$ = function () {
    return this.event;
  };
  protoOf(Court).get_eventTick_91859q_k$ = function () {
    return this.eventTick;
  };
  protoOf(Court).get_actor_ioj5qk_k$ = function () {
    return this.actor;
  };
  protoOf(Court).get_scorer_jebk89_k$ = function () {
    return this.scorer;
  };
  protoOf(Court).get_instantDeath_3phno_k$ = function () {
    return this.timeLeft === 0 && !this.over;
  };
  protoOf(Court).get_distance_r171oi_k$ = function () {
    return this.receiver === 0 ? this.x - 146.0 : 1200.0 - 146.0 - this.x;
  };
  protoOf(Court).get_inZone_etjm2i_k$ = function () {
    return this.countdown === 0 && !this.over && this.distance <= 146.0;
  };
  protoOf(Court).get_perfectZone_mavk7k_k$ = function () {
    return this.inZone && this.distance <= 40.0;
  };
  protoOf(Court).delay = function (side) {
    // Inline function 'kotlin.math.max' call
    var b = this.locks_1[side] - this.tick | 0;
    return Math.max(0, b);
  };
  protoOf(Court).saves = function (side) {
    return this.hits_1[side];
  };
  protoOf(Court).perfect = function (side) {
    return this.perfects_1[side];
  };
  protoOf(Court).faults = function (side) {
    return this.early_1[side];
  };
  protoOf(Court).advance = function (mask) {
    if (this.over)
      return Unit_instance;
    if (!((mask & 1) === 0)) {
      tap(this, 0);
    }
    if (this.solo) {
      if (this.receiver === 1 && this.inZone && this.distance <= this.botWindow_1) {
        tap(this, 1);
      }
    } else if (!((mask & 2) === 0)) {
      tap(this, 1);
    }
    this.tick = this.tick + 1 | 0;
    if (this.countdown > 0) {
      this.countdown = this.countdown - 1 | 0;
      if (this.countdown === 0) {
        announce(this, 'serve', this.receiver);
      }
    } else {
      this.x = this.x + (this.receiver === 0 ? -this.speed : this.speed) / 120;
      // Inline function 'kotlin.math.abs' call
      var x = this.x - this.origin_1;
      var tmp = Math.abs(x);
      // Inline function 'kotlin.math.abs' call
      var x_0 = (this.receiver === 0 ? 146.0 : 1200.0 - 146.0) - this.origin_1;
      var progress = tmp / Math.abs(x_0);
      var tmp_0 = this;
      var tmp_1 = 260.0 + (this.startY_1 - 260.0) * (1.0 - progress);
      var tmp_2 = this.lift_1;
      // Inline function 'kotlin.math.min' call
      // Inline function 'kotlin.math.sin' call
      var x_1 = Math.min(1.0, progress) * 3.141592653589793;
      tmp_0.y = tmp_1 + tmp_2 * Math.sin(x_1);
      if (this.distance < 0.0) {
        goal(this);
      }
    }
    if (this.tick > 240 && this.timeLeft > 0) {
      this.timeLeft = this.timeLeft - 1 | 0;
      if (this.timeLeft === 0 && !(this.left === this.right))
        this.over = true;
    }
  };
  //region block: post-declaration
  defineProp(protoOf(Court), 'instantDeath', protoOf(Court).get_instantDeath_3phno_k$);
  defineProp(protoOf(Court), 'distance', protoOf(Court).get_distance_r171oi_k$);
  defineProp(protoOf(Court), 'inZone', protoOf(Court).get_inZone_etjm2i_k$);
  defineProp(protoOf(Court), 'perfectZone', protoOf(Court).get_perfectZone_mavk7k_k$);
  //endregion
  //region block: init
  Unit_instance = new Unit();
  Companion_instance = new Companion();
  //endregion
  //region block: exports
  function $jsExportAll$(_) {
    _.Court = Court;
  }
  $jsExportAll$(_);
  //endregion
  return _;
}(typeof wind === 'undefined' ? {} : wind);
