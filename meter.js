var bufferView;
  var base64ReverseLookup = new Uint8Array(123/*'z'+1*/);
  for (var i = 25; i >= 0; --i) {
    base64ReverseLookup[48+i] = 52+i; // '0-9'
    base64ReverseLookup[65+i] = i; // 'A-Z'
    base64ReverseLookup[97+i] = 26+i; // 'a-z'
  }
  base64ReverseLookup[43] = 62; // '+'
  base64ReverseLookup[47] = 63; // '/'
  /** @noinline Inlining this function would mean expanding the base64 string 4x times in the source code, which Closure seems to be happy to do. */
  function base64DecodeToExistingUint8Array(uint8Array, offset, b64) {
    var b1, b2, i = 0, j = offset, bLength = b64.length, end = offset + (bLength*3>>2) - (b64[bLength-2] == '=') - (b64[bLength-1] == '=');
    for (; i < bLength; i += 4) {
      b1 = base64ReverseLookup[b64.charCodeAt(i+1)];
      b2 = base64ReverseLookup[b64.charCodeAt(i+2)];
      uint8Array[j++] = base64ReverseLookup[b64.charCodeAt(i)] << 2 | b1 >> 4;
      if (j < end) uint8Array[j++] = b1 << 4 | b2 >> 2;
      if (j < end) uint8Array[j++] = b2 << 6 | base64ReverseLookup[b64.charCodeAt(i+3)];
    }
  }
function initActiveSegments(imports) {
  base64DecodeToExistingUint8Array(bufferView, 1048576, "PHN0ZC5ydD4AAAAA9P///w==");
}
function wasm2js_trap() { throw new Error('abort'); }

function asmFunc(imports) {
 var buffer = new ArrayBuffer(1114112);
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
 var global$0 = 1048576;
 var i64toi32_i32$HIGH_BITS = 0;
 function $1($0, $1_1, $2_1, $3_1) {
  var $4_1 = 0, $5_1 = 0, $6 = 0, $7 = 0, $8 = 0;
  $4_1 = global$0 - 16 | 0;
  global$0 = $4_1;
  $1_1 = _ZN17compiler_builtins3int3mul3Mul3mul17h070e9a1c69faec5bE($0, $1_1, $2_1);
  $0 = i64toi32_i32$HIGH_BITS;
  $6 = _ZN17compiler_builtins3int3mul3Mul3mul17h070e9a1c69faec5bE(0, 0, $0);
  $2_1 = i64toi32_i32$HIGH_BITS;
  $7 = _ZN17compiler_builtins3int3mul3Mul3mul17h070e9a1c69faec5bE($3_1, 0, $1_1);
  $5_1 = i64toi32_i32$HIGH_BITS;
  $3_1 = _ZN17compiler_builtins3int3mul3Mul3mul17h070e9a1c69faec5bE($0, 0, $3_1);
  $0 = $5_1 + $3_1 | 0;
  $5_1 = i64toi32_i32$HIGH_BITS;
  $5_1 = $0 >>> 0 < $3_1 >>> 0 ? $5_1 + 1 | 0 : $5_1;
  $3_1 = $6 + $5_1 | 0;
  $1_1 = _ZN17compiler_builtins3int3mul3Mul3mul17h070e9a1c69faec5bE($1_1, 0, 0) + $0 | 0;
  $6 = i64toi32_i32$HIGH_BITS;
  $0 = $0 >>> 0 > $1_1 >>> 0 ? $6 + 1 | 0 : $6;
  $6 = $3_1 + $0 | 0;
  HEAP32[$4_1 + 8 >> 2] = $6;
  $2_1 = $3_1 >>> 0 < $5_1 >>> 0 ? $2_1 + 1 | 0 : $2_1;
  HEAP32[$4_1 + 12 >> 2] = $0 >>> 0 > $6 >>> 0 ? $2_1 + 1 | 0 : $2_1;
  HEAP32[$4_1 >> 2] = $7;
  HEAP32[$4_1 + 4 >> 2] = $1_1;
  folding_inner0 : {
   block : {
    if (!(HEAP32[$4_1 + 8 >> 2] | HEAP32[$4_1 + 12 >> 2])) {
     $2_1 = HEAP32[$4_1 + 4 >> 2];
     $3_1 = HEAP32[$4_1 >> 2];
     $0 = $3_1 + 5e3 | 0;
     $1_1 = $0 >>> 0 < 5e3 ? $2_1 + 1 | 0 : $2_1;
     if (($1_1 | 0) == ($2_1 | 0) & $0 >>> 0 < $3_1 >>> 0 | $1_1 >>> 0 < $2_1 >>> 0) {
      break block
     }
     global$0 = $4_1 + 16 | 0;
     $7 = 0;
     __inlined_func$_ZN17compiler_builtins3int4udiv10divmod_u6417h6026910b5ed08e40E$9 : {
      if (!$1_1) {
       i64toi32_i32$HIGH_BITS = 0;
       $0 = ($0 >>> 0) / 1e4 | 0;
       break __inlined_func$_ZN17compiler_builtins3int4udiv10divmod_u6417h6026910b5ed08e40E$9;
      }
      $3_1 = 51 - Math_clz32($1_1) | 0;
      $5_1 = 0 - $3_1 | 0;
      $4_1 = $3_1 & 63;
      $2_1 = $4_1 & 31;
      if ($4_1 >>> 0 >= 32) {
       $4_1 = 0;
       $6 = $1_1 >>> $2_1 | 0;
      } else {
       $4_1 = $1_1 >>> $2_1 | 0;
       $6 = ((1 << $2_1) - 1 & $1_1) << 32 - $2_1 | $0 >>> $2_1;
      }
      $5_1 = $5_1 & 63;
      $2_1 = $5_1 & 31;
      if ($5_1 >>> 0 >= 32) {
       $1_1 = $0 << $2_1;
       $0 = 0;
      } else {
       $1_1 = (1 << $2_1) - 1 & $0 >>> 32 - $2_1 | $1_1 << $2_1;
       $0 = $0 << $2_1;
      }
      if ($3_1) {
       while (1) {
        $4_1 = $4_1 << 1 | $6 >>> 31;
        $2_1 = $6 << 1 | $1_1 >>> 31;
        $5_1 = 0 - ($4_1 + ($2_1 >>> 0 > 9999) | 0) >> 31;
        $8 = $5_1 & 1e4;
        $6 = $2_1 - $8 | 0;
        $4_1 = $4_1 - ($2_1 >>> 0 < $8 >>> 0) | 0;
        $1_1 = $1_1 << 1 | $0 >>> 31;
        $0 = $7 | $0 << 1;
        $7 = $5_1 & 1;
        $3_1 = $3_1 - 1 | 0;
        if ($3_1) {
         continue
        }
        break;
       }
      }
      i64toi32_i32$HIGH_BITS = $1_1 << 1 | $0 >>> 31;
      $0 = $7 | $0 << 1;
     }
     return $0;
    }
    HEAP32[262210] = 1;
    HEAP32[262211] = 2;
    break folding_inner0;
   }
   HEAP32[262210] = 1;
   HEAP32[262211] = 1;
  }
  HEAP32[262212] = 869508556;
  HEAP32[262213] = 0;
  wasm2js_trap();
 }

 function $2($0, $1_1, $2_1) {
  $0 = $0 | 0;
  $1_1 = $1_1 | 0;
  $2_1 = $2_1 | 0;
  return $1($0, 0, $1_1, $2_1) | 0;
 }

 function $3($0, $1_1) {
  $0 = $0 | 0;
  $1_1 = $1_1 | 0;
  return Math_imul($0, $1_1) | 0;
 }

 function $4($0, $1_1, $2_1, $3_1, $4_1, $5_1, $6, $7) {
  $0 = $0 | 0;
  $1_1 = $1_1 | 0;
  $2_1 = $2_1 | 0;
  $3_1 = $3_1 | 0;
  $4_1 = $4_1 | 0;
  $5_1 = $5_1 | 0;
  $6 = $6 | 0;
  $7 = $7 | 0;
  var $8 = 0, $9 = 0;
  block1 : {
   block : {
    if (!$1_1) {
     break block
    }
    if (!(($1_1 | 0) == 6 & $2_1 - 1 >>> 0 < 3)) {
     $9 = $2_1 >>> 0 >= 2e3 ? 2e3 : $2_1;
     $8 = ($1_1 | 0) == 3 ? $9 : $5_1;
     $4_1 = ($1_1 | 0) == 2 ? ($2_1 >>> 0 >= 24 ? 24 : $2_1) : $4_1;
     $5_1 = ($1_1 | 0) == 1 ? $9 : $3_1;
     break block1;
    }
    $5_1 = 45;
    $4_1 = 8;
    $8 = 5;
    block2 : {
     switch ($2_1 - 1 | 0) {
     case 0:
      break block1;
     case 1:
      break block2;
     default:
      break block;
     };
    }
    $5_1 = 110;
    $8 = 25;
    break block1;
   }
   $8 = 45;
   $4_1 = 4;
   $5_1 = 350;
  }
  block3 : {
   switch ($0 - 1 | 0) {
   case 1:
    return $4_1 | 0;
   case 2:
    return $8 | 0;
   case 3:
    if (!$1_1) {
     return 1300
    }
    return (($1_1 | 0) == 4 ? ($2_1 >>> 0 >= 1e4 ? 1e4 : $2_1) : $6) | 0;
   default:
    if (!$1_1) {
     return 0
    }
    $5_1 = ((($1_1 | 0) == 5 ? $2_1 : $7) | 0) != 0;
    break;
   case 0:
    break block3;
   };
  }
  return $5_1 | 0;
 }

 function $5($0, $1_1, $2_1, $3_1, $4_1, $5_1, $6) {
  $0 = $0 | 0;
  $1_1 = $1_1 | 0;
  $2_1 = $2_1 | 0;
  $3_1 = $3_1 | 0;
  $4_1 = $4_1 | 0;
  $5_1 = $5_1 | 0;
  $6 = $6 | 0;
  var $7 = 0, $8 = 0;
  block7 : {
   block13 : {
    block : {
     if ($2_1 >>> 0 > 2e3 | $3_1 >>> 0 > 24 | ($4_1 >>> 0 > 2e3 | $5_1 >>> 0 > 1e4)) {
      break block
     }
     $8 = $6 ? 0 : $4_1;
     $7 = 24 - $3_1 | 0;
     block5 : {
      switch ($0 - 1 | 0) {
      case 0:
       block6 : {
        if (($2_1 | 0) != 110) {
         if (($2_1 | 0) != 45) {
          break block6
         }
         if (($3_1 | 0) != 8) {
          break block7
         }
         $7 = 1;
         if (($4_1 | 0) == 5) {
          break block
         }
         break block7;
        }
        if (($3_1 | 0) != 8) {
         break block7
        }
        return (($4_1 | 0) == 25 ? 2 : 0) | 0;
       }
       if (($2_1 | 0) != 350) {
        break block7
       }
       $7 = 0;
       if (($3_1 | 0) != 4) {
        break block
       }
       return (($4_1 | 0) == 45 ? 3 : 0) | 0;
      case 2:
       return $8 | 0;
      case 3:
       $7 = 0;
       if ($1_1 >>> 0 > 23) {
        break block
       }
       return ($1_1 >>> 0 < $3_1 >>> 0 ? $2_1 : $8) | 0;
      case 4:
       return $1_1 >>> 0 >= $3_1 >>> 0 | 0;
      case 1:
       break block;
      default:
       break block5;
      };
     }
     $4_1 = Math_imul($4_1, $7);
     $1_1 = $6 ? 0 : $4_1;
     $7 = Math_imul($2_1, $3_1);
     block12 : {
      switch ($0 - 6 | 0) {
      case 1:
       return $1_1 | 0;
      case 2:
       return $1_1 + $7 | 0;
      case 3:
       $0 = $1_1 + $7 | 0;
       $1_1 = $7 >>> 0 > $0 >>> 0;
       return $1($0, $1_1, $5_1, 30) | 0;
      case 4:
       $0 = $1_1 + $7 | 0;
       $1_1 = $7 >>> 0 > $0 >>> 0;
       return $1($0, $1_1, $5_1, 365) | 0;
      case 0:
       break block;
      default:
       break block12;
      };
     }
     $1_1 = $4_1 + $7 | 0;
     $2_1 = $4_1 >>> 0 > $1_1 >>> 0;
     $1_1 = $1($1_1, $2_1, $5_1, 30);
     $2_1 = i64toi32_i32$HIGH_BITS;
     $4_1 = $1($7, 0, $5_1, 30);
     $3_1 = $1_1 - $4_1 | 0;
     $4_1 = $2_1 - (i64toi32_i32$HIGH_BITS + ($1_1 >>> 0 < $4_1 >>> 0) | 0) | 0;
     if (($2_1 | 0) == ($4_1 | 0) & $1_1 >>> 0 < $3_1 >>> 0 | $2_1 >>> 0 < $4_1 >>> 0) {
      break block13
     }
     if (($0 | 0) == 11) {
      return $3_1 | 0
     }
     $7 = $3_1 | $4_1 ? ($6 ? 2 : 1) : 0;
    }
    return $7 | 0;
   }
   HEAP32[262210] = 1;
   HEAP32[262211] = 157;
   HEAP32[262212] = 174521275;
   HEAP32[262213] = 0;
   wasm2js_trap();
  }
  return 0;
 }

 function _ZN17compiler_builtins3int3mul3Mul3mul17h070e9a1c69faec5bE($0, $1_1, $2_1) {
  var $3_1 = 0, $4_1 = 0, $5_1 = 0, $6 = 0, $7 = 0;
  $4_1 = $2_1 >>> 16 | 0;
  $3_1 = $0 >>> 16 | 0;
  $7 = Math_imul($4_1, $3_1);
  $5_1 = $2_1 & 65535;
  $0 = $0 & 65535;
  $6 = Math_imul($5_1, $0);
  $3_1 = ($6 >>> 16 | 0) + Math_imul($3_1, $5_1) | 0;
  $0 = ($3_1 & 65535) + Math_imul($0, $4_1) | 0;
  i64toi32_i32$HIGH_BITS = $7 + Math_imul($1_1, $2_1) + ($3_1 >>> 16) + ($0 >>> 16) | 0;
  return $6 & 65535 | $0 << 16;
 }

 bufferView = HEAPU8;
 initActiveSegments(imports);
 function __wasm_memory_size() {
  return buffer.byteLength >> 16;
 }

 return {
  "cost": $2,
  "energy": $3,
  "update": $4,
  "view_value": $5
 };
}

var retasmFunc = asmFunc({
});
export var cost = retasmFunc.cost;
export var energy = retasmFunc.energy;
export var update = retasmFunc.update;
export var view_value = retasmFunc.view_value;
