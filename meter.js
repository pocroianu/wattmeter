
  var bufferView;
function wasm2js_trap() { throw new Error('abort'); }

function asmFunc(imports) {
 var buffer = new ArrayBuffer(65536);
 var HEAP8 = new Int8Array(buffer);
 var HEAP16 = new Int16Array(buffer);
 var HEAP32 = new Int32Array(buffer);
 var HEAPU8 = new Uint8Array(buffer);
 var HEAPU16 = new Uint16Array(buffer);
 var HEAPU32 = new Uint32Array(buffer);
 var HEAPF32 = new Float32Array(buffer);
 var HEAPF64 = new Float64Array(buffer);
 var Math_imul = Math.imul;
 var Math_fround = Math.fround;
 var Math_abs = Math.abs;
 var Math_clz32 = Math.clz32;
 var Math_min = Math.min;
 var Math_max = Math.max;
 var Math_floor = Math.floor;
 var Math_ceil = Math.ceil;
 var Math_trunc = Math.trunc;
 var Math_sqrt = Math.sqrt;
 var global$0 = 65536;
 var i64toi32_i32$HIGH_BITS = 0;
 function $0($0_1, $1_1) {
  $0_1 = $0_1 | 0;
  $1_1 = $1_1 | 0;
  return Math_imul($0_1, $1_1) | 0;
 }
 
 function $1($0_1, $1_1, $2) {
  $0_1 = $0_1 | 0;
  $1_1 = $1_1 | 0;
  $2 = $2 | 0;
  var $3 = 0, $4 = 0, $5 = 0, $6 = 0, $7 = 0, $8 = 0, $9 = 0;
  $5 = global$0 - 16 | 0;
  global$0 = $5;
  $0_1 = _ZN17compiler_builtins3int3mul3Mul3mul17h070e9a1c69faec5bE($1_1, $0_1, 0);
  $1_1 = i64toi32_i32$HIGH_BITS;
  $3 = _ZN17compiler_builtins3int3mul3Mul3mul17h070e9a1c69faec5bE(0, $0_1, $1_1);
  $6 = i64toi32_i32$HIGH_BITS;
  $4 = _ZN17compiler_builtins3int3mul3Mul3mul17h070e9a1c69faec5bE(0, $2, 0);
  $3 = $3 + $4 | 0;
  $6 = i64toi32_i32$HIGH_BITS + $6 | 0;
  $8 = _ZN17compiler_builtins3int3mul3Mul3mul17h070e9a1c69faec5bE(0, $1_1, 0);
  $7 = $8 + $3 | 0;
  $3 = i64toi32_i32$HIGH_BITS + ($3 >>> 0 < $4 >>> 0 ? $6 + 1 | 0 : $6) | 0;
  $6 = _ZN17compiler_builtins3int3mul3Mul3mul17h070e9a1c69faec5bE($2, $0_1, 0);
  $4 = i64toi32_i32$HIGH_BITS;
  $2 = _ZN17compiler_builtins3int3mul3Mul3mul17h070e9a1c69faec5bE($2, $1_1, 0);
  $1_1 = $4 + $2 | 0;
  $4 = i64toi32_i32$HIGH_BITS;
  $4 = $1_1 >>> 0 < $2 >>> 0 ? $4 + 1 | 0 : $4;
  $2 = $4 + $7 | 0;
  $9 = _ZN17compiler_builtins3int3mul3Mul3mul17h070e9a1c69faec5bE(0, $0_1, 0);
  $0_1 = $1_1 + $9 | 0;
  $1_1 = i64toi32_i32$HIGH_BITS;
  $1_1 = $0_1 >>> 0 < $9 >>> 0 ? $1_1 + 1 | 0 : $1_1;
  $9 = $1_1 + $2 | 0;
  HEAP32[$5 + 8 >> 2] = $9;
  $3 = $7 >>> 0 < $8 >>> 0 ? $3 + 1 | 0 : $3;
  $2 = $2 >>> 0 < $4 >>> 0 ? $3 + 1 | 0 : $3;
  HEAP32[$5 + 12 >> 2] = $1_1 >>> 0 > $9 >>> 0 ? $2 + 1 | 0 : $2;
  HEAP32[$5 >> 2] = $6;
  HEAP32[$5 + 4 >> 2] = $0_1;
  block : {
   if (HEAP32[$5 + 8 >> 2] | HEAP32[$5 + 12 >> 2]) {
    break block
   }
   $2 = HEAP32[$5 + 4 >> 2];
   $3 = HEAP32[$5 >> 2];
   $0_1 = $3 + 5e3 | 0;
   $1_1 = $0_1 >>> 0 < 5e3 ? $2 + 1 | 0 : $2;
   if (($1_1 | 0) == ($2 | 0) & $0_1 >>> 0 < $3 >>> 0 | $1_1 >>> 0 < $2 >>> 0) {
    break block
   }
   global$0 = $5 + 16 | 0;
   $7 = 0;
   __inlined_func$_ZN17compiler_builtins3int4udiv10divmod_u6417h6026910b5ed08e40E$9 : {
    if (!$1_1) {
     i64toi32_i32$HIGH_BITS = 0;
     $0_1 = ($0_1 >>> 0) / 1e4 | 0;
     break __inlined_func$_ZN17compiler_builtins3int4udiv10divmod_u6417h6026910b5ed08e40E$9;
    }
    $5 = 51 - Math_clz32($1_1) | 0;
    $4 = 0 - $5 | 0;
    $3 = $5 & 63;
    $2 = $3 & 31;
    if ($3 >>> 0 >= 32) {
     $3 = 0;
     $6 = $1_1 >>> $2 | 0;
    } else {
     $3 = $1_1 >>> $2 | 0;
     $6 = ((1 << $2) - 1 & $1_1) << 32 - $2 | $0_1 >>> $2;
    }
    $4 = $4 & 63;
    $2 = $4 & 31;
    if ($4 >>> 0 >= 32) {
     $1_1 = $0_1 << $2;
     $0_1 = 0;
    } else {
     $1_1 = (1 << $2) - 1 & $0_1 >>> 32 - $2 | $1_1 << $2;
     $0_1 = $0_1 << $2;
    }
    if ($5) {
     while (1) {
      $3 = $3 << 1 | $6 >>> 31;
      $2 = $6 << 1 | $1_1 >>> 31;
      $4 = 0 - ($3 + ($2 >>> 0 > 9999) | 0) >> 31;
      $8 = $4 & 1e4;
      $6 = $2 - $8 | 0;
      $3 = $3 - ($2 >>> 0 < $8 >>> 0) | 0;
      $1_1 = $1_1 << 1 | $0_1 >>> 31;
      $0_1 = $7 | $0_1 << 1;
      $7 = $4 & 1;
      $5 = $5 - 1 | 0;
      if ($5) {
       continue
      }
      break;
     }
    }
    i64toi32_i32$HIGH_BITS = $1_1 << 1 | $0_1 >>> 31;
    $0_1 = $7 | $0_1 << 1;
   }
   return $0_1 | 0;
  }
  wasm2js_trap();
 }
 
 function _ZN17compiler_builtins3int3mul3Mul3mul17h070e9a1c69faec5bE($0_1, $1_1, $2) {
  var $3 = 0, $4 = 0, $5 = 0, $6 = 0, $7 = 0;
  $4 = $1_1 >>> 16 | 0;
  $3 = $0_1 >>> 16 | 0;
  $7 = Math_imul($4, $3);
  $1_1 = $1_1 & 65535;
  $5 = $0_1 & 65535;
  $6 = Math_imul($1_1, $5);
  $3 = ($6 >>> 16 | 0) + Math_imul($1_1, $3) | 0;
  $1_1 = ($3 & 65535) + Math_imul($4, $5) | 0;
  i64toi32_i32$HIGH_BITS = $7 + Math_imul($0_1, $2) + ($3 >>> 16) + ($1_1 >>> 16) | 0;
  return $6 & 65535 | $1_1 << 16;
 }
 
 bufferView = HEAPU8;
 function __wasm_memory_size() {
  return buffer.byteLength >> 16;
 }
 
 function __wasm_memory_grow(pagesToAdd) {
  pagesToAdd = pagesToAdd | 0;
  var oldPages = __wasm_memory_size() | 0;
  var newPages = oldPages + pagesToAdd | 0;
  if ((oldPages <= newPages) && (newPages < 65536)) {
   if (oldPages < newPages) {
    var newBuffer = new ArrayBuffer(newPages << 16);
    var newHEAP8 = new Int8Array(newBuffer);
    newHEAP8.set(HEAP8);
    HEAP8 = new Int8Array(newBuffer);
    HEAP16 = new Int16Array(newBuffer);
    HEAP32 = new Int32Array(newBuffer);
    HEAPU8 = new Uint8Array(newBuffer);
    HEAPU16 = new Uint16Array(newBuffer);
    HEAPU32 = new Uint32Array(newBuffer);
    HEAPF32 = new Float32Array(newBuffer);
    HEAPF64 = new Float64Array(newBuffer);
    buffer = newBuffer;
    bufferView = HEAPU8;
   }
   return oldPages;
  }
  return -1;
 }
 
 return {
  "memory": Object.create(Object.prototype, {
   "grow": {
    "value": __wasm_memory_grow
   }, 
   "buffer": {
    "get": function () {
     return buffer;
    }
    
   }
  }), 
  "energy": $0, 
  "cost": $1
 };
}

var retasmFunc = asmFunc({
});
export var memory = retasmFunc.memory;
export var energy = retasmFunc.energy;
export var cost = retasmFunc.cost;
