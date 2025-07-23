/* eslint-disable */
import {XG} from "./XG.mod";
console.log("XG.split.core");
export {};

XG.Color = function(e) {
    return void 0 !== e && this.set(e),
    this
},
XG.Color.prototype = {
    constructor: XG.Color,
    r: 1,
    g: 1,
    b: 1,
    copy: function(e) {
        return this.r = e.r,
        this.g = e.g,
        this.b = e.b,
        this
    },
    copyGammaToLinear: function(e) {
        return this.r = e.r * e.r,
        this.g = e.g * e.g,
        this.b = e.b * e.b,
        this
    },
    copyLinearToGamma: function(e) {
        return this.r = Math.sqrt(e.r),
        this.g = Math.sqrt(e.g),
        this.b = Math.sqrt(e.b),
        this
    },
    copyTonemapped: function(e, t, r, a) {
        function i(e) {
            return (e * (o * e + s * n) + l * h) / (e * (o * e + n) + l * d) - h / d
        }
        var o = .15
          , n = .5
          , s = .1
          , l = .2
          , h = .02
          , d = .3
          , u = 11.2
          , c = 1 / 2.2;
        switch (this.r = e.r * r,
        this.g = e.g * r,
        this.b = e.b * r,
        t) {
        case XG.SimpleOperator:
            this.r = Math.sqrt(this.r),
            this.g = Math.sqrt(this.g),
            this.b = Math.sqrt(this.b);
            break;
        case XG.LinearOperator:
            this.r = Math.pow(this.r, c),
            this.g = Math.pow(this.g, c),
            this.b = Math.pow(this.b, c);
            break;
        case XG.ReinhardOperator:
            this.r = this.r / (1 + this.r),
            this.g = this.g / (1 + this.g),
            this.b = this.b / (1 + this.b),
            this.r = Math.pow(this.r, c),
            this.g = Math.pow(this.g, c),
            this.b = Math.pow(this.b, c);
            break;
        case XG.FilmicOperator:
            var f = Math.max(0, this.r - .004)
              , p = Math.max(0, this.g - .004)
              , m = Math.max(0, this.b - .004);
            this.r = f * (6.2 * f + .5) / (f * (6.2 * f + 1.7) + .06),
            this.g = p * (6.2 * p + .5) / (p * (6.2 * p + 1.7) + .06),
            this.b = m * (6.2 * m + .5) / (m * (6.2 * m + 1.7) + .06);
            break;
        case XG.Filmic2015Operator:
            var v = this.r
              , g = this.g
              , S = this.b
              , x = a
              , G = 1.425 * v + .05
              , M = 1.425 * g + .05
              , y = 1.425 * S + .05
              , w = 1.425 * x + .05
              , D = (v * G + .004) / (v * (G + .55) + .0491) - .0821
              , X = (g * M + .004) / (g * (M + .55) + .0491) - .0821
              , C = (S * y + .004) / (S * (y + .55) + .0491) - .0821
              , A = (x * w + .004) / (x * (w + .55) + .0491) - .0821;
            this.r = D / A,
            this.g = X / A,
            this.b = C / A,
            this.r = Math.pow(this.r, c),
            this.g = Math.pow(this.g, c),
            this.b = Math.pow(this.b, c);
            break;
        case XG.UnchartedOperator:
            var _ = 2
              , T = i(_ * this.r)
              , b = i(_ * this.g)
              , P = i(_ * this.b)
              , L = 1 / i(u * a);
            this.r = T * L,
            this.g = b * L,
            this.b = P * L,
            this.r = Math.pow(this.r, c),
            this.g = Math.pow(this.g, c),
            this.b = Math.pow(this.b, c)
        }
        return this
    },
    convertGammaToLinear: function() {
        var e = this.r
          , t = this.g
          , r = this.b;
        return this.r = e * e,
        this.g = t * t,
        this.b = r * r,
        this
    },
    convertLinearToGamma: function() {
        return this.r = Math.sqrt(this.r),
        this.g = Math.sqrt(this.g),
        this.b = Math.sqrt(this.b),
        this
    },
    set: function(e) {
        switch (typeof e) {
        case "number":
            this.setHex(e);
            break;
        case "string":
            this.setStyle(e)
        }
    },
    setRGB: function(e, t, r) {
        return this.r = e,
        this.g = t,
        this.b = r,
        this
    },
    setHSV: function(e, t, r) {
        var a, i, o, n, s;
        return 0 === r ? this.r = this.g = this.b = 0 : (a = Math.floor(6 * e),
        i = 6 * e - a,
        o = r * (1 - t),
        n = r * (1 - t * i),
        s = r * (1 - t * (1 - i)),
        0 === a ? (this.r = r,
        this.g = s,
        this.b = o) : 1 === a ? (this.r = n,
        this.g = r,
        this.b = o) : 2 === a ? (this.r = o,
        this.g = r,
        this.b = s) : 3 === a ? (this.r = o,
        this.g = n,
        this.b = r) : 4 === a ? (this.r = s,
        this.g = o,
        this.b = r) : 5 === a && (this.r = r,
        this.g = o,
        this.b = n)),
        this
    },
    adjustHSV: function(e, t, r) {
        var a = XG.__hsv;
        this.getHSV(a),
        a.h = XG.Math.clamp(a.h + e, 0, 1),
        a.s = XG.Math.clamp(a.s + t, 0, 1),
        a.v = XG.Math.clamp(a.v + r, 0, 1),
        this.setHSV(a.h, a.s, a.v)
    },
    getHex: function() {
        return 255 * this.r << 16 ^ 255 * this.g << 8 ^ 255 * this.b << 0
    },
    setHex: function(e) {
        return e = Math.floor(e),
        this.r = (e >> 16 & 255) / 255,
        this.g = (e >> 8 & 255) / 255,
        this.b = (255 & e) / 255,
        this
    },
    getHexString: function() {
        return ("000000" + this.getHex().toString(16)).slice(-6)
    },
    getStyle: function() {
        return "rgb(" + (255 * this.r | 0) + "," + (255 * this.g | 0) + "," + (255 * this.b | 0) + ")"
    },
    setStyle: function(e) {
        if (/^rgb\((\d+),(\d+),(\d+)\)$/i.test(e)) {
            var t = /^rgb\((\d+),(\d+),(\d+)\)$/i.exec(e);
            return this.r = Math.min(255, parseInt(t[1], 10)) / 255,
            this.g = Math.min(255, parseInt(t[2], 10)) / 255,
            this.b = Math.min(255, parseInt(t[3], 10)) / 255,
            this
        }
        if (/^rgb\((\d+)\%,(\d+)\%,(\d+)\%\)$/i.test(e)) {
            var t = /^rgb\((\d+)\%,(\d+)\%,(\d+)\%\)$/i.exec(e);
            return this.r = Math.min(100, parseInt(t[1], 10)) / 100,
            this.g = Math.min(100, parseInt(t[2], 10)) / 100,
            this.b = Math.min(100, parseInt(t[3], 10)) / 100,
            this
        }
        if (/^\#([0-9a-f]{6})$/i.test(e)) {
            var t = /^\#([0-9a-f]{6})$/i.exec(e);
            return this.setHex(parseInt(t[1], 16)),
            this
        }
        if (/^\#([0-9a-f])([0-9a-f])([0-9a-f])$/i.test(e)) {
            var t = /^\#([0-9a-f])([0-9a-f])([0-9a-f])$/i.exec(e);
            return this.setHex(parseInt(t[1] + t[1] + t[2] + t[2] + t[3] + t[3], 16)),
            this
        }
        return /^(\w+)$/i.test(e) ? (this.setHex(XG.ColorKeywords[e]),
        this) : void 0
    },
    getHSV: function(e) {
        var t, r, a = this.r, i = this.g, o = this.b, n = Math.max(Math.max(a, i), o), s = Math.min(Math.min(a, i), o), l = n;
        if (s === n)
            t = 0,
            r = 0;
        else {
            var h = n - s;
            r = h / n,
            t = a === n ? (i - o) / h : i === n ? 2 + (o - a) / h : 4 + (a - i) / h,
            t /= 6,
            0 > t && (t += 1),
            t > 1 && (t -= 1)
        }
        return void 0 === e && (e = {
            h: 0,
            s: 0,
            v: 0
        }),
        e.h = t,
        e.s = r,
        e.v = l,
        e
    },
    copyIntoArray: function(e, t) {
        void 0 === t && (t = 0),
        e[t] = this.r,
        e[t + 1] = this.g,
        e[t + 2] = this.b
    },
    lerpSelf: function(e, t) {
        return this.r += (e.r - this.r) * t,
        this.g += (e.g - this.g) * t,
        this.b += (e.b - this.b) * t,
        this
    },
    clone: function() {
        return (new XG.Color).setRGB(this.r, this.g, this.b)
    }
},
XG.ColorKeywords = {
    aliceblue: 15792383,
    antiquewhite: 16444375,
    aqua: 65535,
    aquamarine: 8388564,
    azure: 15794175,
    beige: 16119260,
    bisque: 16770244,
    black: 0,
    blanchedalmond: 16772045,
    blue: 255,
    blueviolet: 9055202,
    brown: 10824234,
    burlywood: 14596231,
    cadetblue: 6266528,
    chartreuse: 8388352,
    chocolate: 13789470,
    coral: 16744272,
    cornflowerblue: 6591981,
    cornsilk: 16775388,
    crimson: 14423100,
    cyan: 65535,
    darkblue: 139,
    darkcyan: 35723,
    darkgoldenrod: 12092939,
    darkgray: 11119017,
    darkgreen: 25600,
    darkgrey: 11119017,
    darkkhaki: 12433259,
    darkmagenta: 9109643,
    darkolivegreen: 5597999,
    darkorange: 16747520,
    darkorchid: 10040012,
    darkred: 9109504,
    darksalmon: 15308410,
    darkseagreen: 9419919,
    darkslateblue: 4734347,
    darkslategray: 3100495,
    darkslategrey: 3100495,
    darkturquoise: 52945,
    darkviolet: 9699539,
    deeppink: 16716947,
    deepskyblue: 49151,
    dimgray: 6908265,
    dimgrey: 6908265,
    dodgerblue: 2003199,
    firebrick: 11674146,
    floralwhite: 16775920,
    forestgreen: 2263842,
    fuchsia: 16711935,
    gainsboro: 14474460,
    ghostwhite: 16316671,
    gold: 16766720,
    goldenrod: 14329120,
    gray: 8421504,
    green: 32768,
    greenyellow: 11403055,
    grey: 8421504,
    honeydew: 15794160,
    hotpink: 16738740,
    indianred: 13458524,
    indigo: 4915330,
    ivory: 16777200,
    khaki: 15787660,
    lavender: 15132410,
    lavenderblush: 16773365,
    lawngreen: 8190976,
    lemonchiffon: 16775885,
    lightblue: 11393254,
    lightcoral: 15761536,
    lightcyan: 14745599,
    lightgoldenrodyellow: 16448210,
    lightgray: 13882323,
    lightgreen: 9498256,
    lightgrey: 13882323,
    lightpink: 16758465,
    lightsalmon: 16752762,
    lightseagreen: 2142890,
    lightskyblue: 8900346,
    lightslategray: 7833753,
    lightslategrey: 7833753,
    lightsteelblue: 11584734,
    lightyellow: 16777184,
    lime: 65280,
    limegreen: 3329330,
    linen: 16445670,
    magenta: 16711935,
    maroon: 8388608,
    mediumaquamarine: 6737322,
    mediumblue: 205,
    mediumorchid: 12211667,
    mediumpurple: 9662683,
    mediumseagreen: 3978097,
    mediumslateblue: 8087790,
    mediumspringgreen: 64154,
    mediumturquoise: 4772300,
    mediumvioletred: 13047173,
    midnightblue: 1644912,
    mintcream: 16121850,
    mistyrose: 16770273,
    moccasin: 16770229,
    navajowhite: 16768685,
    navy: 128,
    oldlace: 16643558,
    olive: 8421376,
    olivedrab: 7048739,
    orange: 16753920,
    orangered: 16729344,
    orchid: 14315734,
    palegoldenrod: 15657130,
    palegreen: 10025880,
    paleturquoise: 11529966,
    palevioletred: 14381203,
    papayawhip: 16773077,
    peachpuff: 16767673,
    peru: 13468991,
    pink: 16761035,
    plum: 14524637,
    powderblue: 11591910,
    purple: 8388736,
    red: 16711680,
    rosybrown: 12357519,
    royalblue: 4286945,
    saddlebrown: 9127187,
    salmon: 16416882,
    sandybrown: 16032864,
    seagreen: 3050327,
    seashell: 16774638,
    sienna: 10506797,
    silver: 12632256,
    skyblue: 8900331,
    slateblue: 6970061,
    slategray: 7372944,
    slategrey: 7372944,
    snow: 16775930,
    springgreen: 65407,
    steelblue: 4620980,
    tan: 13808780,
    teal: 32896,
    thistle: 14204888,
    tomato: 16737095,
    turquoise: 4251856,
    violet: 15631086,
    wheat: 16113331,
    white: 16777215,
    whitesmoke: 16119285,
    yellow: 16776960,
    yellowgreen: 10145074
},
XG.__hsv = {
    h: 0,
    s: 0,
    v: 0
},
XG.Math = {
    clamp: function(e, t, r) {
        return t > e ? t : e > r ? r : e
    },
    clampBottom: function(e, t) {
        return t > e ? t : e
    },
    mapLinear: function(e, t, r, a, i) {
        return a + (e - t) * (i - a) / (r - t)
    },
    randomFloat16: function() {
        return (65280 * Math.random() + 255 * Math.random()) / 65535
    },
    randomInt: function(e, t) {
        return e + Math.floor(Math.random() * (t - e + 1))
    },
    randomFloat: function(e, t) {
        return e + Math.random() * (t - e)
    },
    randomFloatSpread: function(e) {
        return e * (.5 - Math.random())
    },
    sign: function(e) {
        return 0 > e ? -1 : e > 0 ? 1 : 0
    },
    degToRad: function(e) {
        return e * XG.Math.__d2r
    },
    radToDeg: function(e) {
        return e * XG.Math.__r2d
    },
    focalLengthToFov: function(e, t) {
        return 2 * Math.atan(.5 * t / e)
    },
    fovToFocalLength: function(e, t) {
        return .5 * t / Math.tan(.5 * e)
    },
    stopToFstop: function(e) {
        return Math.pow(Math.SQRT2, e)
    },
    mapSquareToDisk: function(e, t, r, a, i) {
        var o, n, s = XG.Math.__pi4;
        e > -t ? e > t ? (o = e,
        n = s * (t / e)) : (o = t,
        n = s * (2 - e / t)) : t > e ? (o = -e,
        n = s * (4 + t / e)) : (o = -t,
        n = 0 !== t ? s * (6 - e / t) : 0),
        void 0 !== i && (o *= Math.cos(Math.PI / i) / Math.cos(n - 2 * Math.PI / i * Math.floor((i * n + Math.PI) / (2 * Math.PI))));
        var l = o * Math.cos(n)
          , h = o * Math.sin(n);
        return void 0 === r && (r = []),
        void 0 === a && (a = 0),
        r[a] = l,
        r[a + 1] = h,
        r
    },
    generateConcentricCircleSamples: function(e, t) {
        for (var r = new Array(e * e * 2), a = .5 * (e - 1), i = 0, o = -a; a >= o; o++)
            for (var n = -a; a >= n; n++) {
                var s = o / a
                  , l = n / a;
                XG.Math.mapSquareToDisk(s, l, r, i, t),
                i += 2
            }
        return r
    },
    generatePoissonDiscSamples: function(e) {
        for (var t = new Array(2 * e), r = 1 / e, a = 1 - r / 2, i = 2.399963229728653, o = 0, n = 0, s = 0; e > s; s++) {
            var l = Math.sqrt(1 - a)
              , h = Math.cos(o) * l
              , d = Math.sin(o) * l;
            t[n] = h,
            t[n + 1] = d,
            a -= r,
            o += i,
            n += 2
        }
        return t
    },
    isPowerOfTwo: function(e) {
        return 0 !== e && 0 === (e & e - 1)
    }
},
XG.Math.__d2r = Math.PI / 180,
XG.Math.__r2d = 180 / Math.PI,
XG.Math.__pi4 = .25 * Math.PI,
XG.Quaternion = function(e, t, r, a) {
    this.data = new Float32Array(4),
    this.data[0] = void 0 !== e ? e : 0,
    this.data[1] = void 0 !== t ? t : 0,
    this.data[2] = void 0 !== r ? r : 0,
    this.data[3] = void 0 !== a ? a : 1
},
XG.Quaternion.prototype = {
    constructor: XG.Quaternion,
    set: function(e, t, r, a) {
        var i = this.data;
        return i[0] = e,
        i[1] = t,
        i[2] = r,
        i[3] = a,
        this
    },
    setX: function(e) {
        return this.data[0] = e,
        this
    },
    setY: function(e) {
        return this.data[1] = e,
        this
    },
    setZ: function(e) {
        return this.data[2] = e,
        this
    },
    setW: function(e) {
        return this.data[3] = e,
        this
    },
    set x(e) {
        this.data[0] = e
    },
    set y(e) {
        this.data[1] = e
    },
    set z(e) {
        this.data[2] = e
    },
    set w(e) {
        this.data[3] = e
    },
    get x() {
        return this.data[0]
    },
    get y() {
        return this.data[1]
    },
    get z() {
        return this.data[2]
    },
    get w() {
        return this.data[3]
    },
    copy: function(e) {
        return this.data.set(e.data),
        this
    },
    copyIntoArray: function(e, t) {
        void 0 === t && (t = 0),
        e.set(this.data, t)
    },
    setFromEuler: function(e, t) {
        var r = this.data
          , a = e.data
          , i = Math.cos(a[0] / 2)
          , o = Math.cos(a[1] / 2)
          , n = Math.cos(a[2] / 2)
          , s = Math.sin(a[0] / 2)
          , l = Math.sin(a[1] / 2)
          , h = Math.sin(a[2] / 2);
        return 0 === t || void 0 === t ? (r[0] = s * o * n + i * l * h,
        r[1] = i * l * n - s * o * h,
        r[2] = i * o * h + s * l * n,
        r[3] = i * o * n - s * l * h) : 1 === t ? (r[0] = s * o * n + i * l * h,
        r[1] = i * l * n - s * o * h,
        r[2] = i * o * h - s * l * n,
        r[3] = i * o * n + s * l * h) : 2 === t ? (r[0] = s * o * n - i * l * h,
        r[1] = i * l * n + s * o * h,
        r[2] = i * o * h + s * l * n,
        r[3] = i * o * n - s * l * h) : 3 === t ? (r[0] = s * o * n - i * l * h,
        r[1] = i * l * n + s * o * h,
        r[2] = i * o * h - s * l * n,
        r[3] = i * o * n + s * l * h) : 4 === t ? (r[0] = s * o * n + i * l * h,
        r[1] = i * l * n + s * o * h,
        r[2] = i * o * h - s * l * n,
        r[3] = i * o * n - s * l * h) : 5 === t && (r[0] = s * o * n - i * l * h,
        r[1] = i * l * n - s * o * h,
        r[2] = i * o * h + s * l * n,
        r[3] = i * o * n + s * l * h),
        this
    },
    setFromAxisAngle: function(e, t) {
        var r = this.data
          , a = e.data
          , i = t / 2
          , o = Math.sin(i);
        return r[0] = a[0] * o,
        r[1] = a[1] * o,
        r[2] = a[2] * o,
        r[3] = Math.cos(i),
        this
    },
    setFromRotationMatrix: function(e) {
        var t, r = this.data, a = e.elements, i = a[0], o = a[4], n = a[8], s = a[1], l = a[5], h = a[9], d = a[2], u = a[6], c = a[10], f = i + l + c;
        return f > 0 ? (t = .5 / Math.sqrt(f + 1),
        r[0] = (u - h) * t,
        r[1] = (n - d) * t,
        r[2] = (s - o) * t,
        r[3] = .25 / t) : i > l && i > c ? (t = 2 * Math.sqrt(1 + i - l - c),
        r[0] = .25 * t,
        r[1] = (o + s) / t,
        r[2] = (n + d) / t,
        r[3] = (u - h) / t) : l > c ? (t = 2 * Math.sqrt(1 + l - i - c),
        r[0] = (o + s) / t,
        r[1] = .25 * t,
        r[2] = (h + u) / t,
        r[3] = (n - d) / t) : (t = 2 * Math.sqrt(1 + c - i - l),
        r[0] = (n + d) / t,
        r[1] = (h + u) / t,
        r[2] = .25 * t,
        r[3] = (s - o) / t),
        this
    },
    inverse: function() {
        return this.conjugate().normalize(),
        this
    },
    conjugate: function() {
        var e = this.data;
        return e[0] *= -1,
        e[1] *= -1,
        e[2] *= -1,
        this
    },
    lengthSq: function() {
        var e = this.data;
        return e[0] * e[0] + e[1] * e[1] + e[2] * e[2] + e[3] * e[3]
    },
    length: function() {
        var e = this.data;
        return Math.sqrt(e[0] * e[0] + e[1] * e[1] + e[2] * e[2] + e[3] * e[3])
    },
    normalize: function() {
        var e = this.data
          , t = this.length();
        return 0 === t ? (e[0] = 0,
        e[1] = 0,
        e[2] = 0,
        e[3] = 1) : (t = 1 / t,
        e[0] = e[0] * t,
        e[1] = e[1] * t,
        e[2] = e[2] * t,
        e[3] = e[3] * t),
        this
    },
    multiply: function(e, t) {
        return this.copy(e),
        this.multiplySelf(t)
    },
    multiplySelf: function(e) {
        var t = this.data
          , r = e.data
          , a = t[0]
          , i = t[1]
          , o = t[2]
          , n = t[3]
          , s = r[0]
          , l = r[1]
          , h = r[2]
          , d = r[3];
        return t[0] = a * d + n * s + i * h - o * l,
        t[1] = i * d + n * l + o * s - a * h,
        t[2] = o * d + n * h + a * l - i * s,
        t[3] = n * d - a * s - i * l - o * h,
        this
    },
    multiplyVector3: function(e, t) {
        t || (t = e);
        var r = this.data
          , a = e.data
          , i = t.data
          , o = a[0]
          , n = a[1]
          , s = a[2]
          , l = r[0]
          , h = r[1]
          , d = r[2]
          , u = r[3]
          , c = u * o + h * s - d * n
          , f = u * n + d * o - l * s
          , p = u * s + l * n - h * o
          , m = -l * o - h * n - d * s;
        return i[0] = c * u + m * -l + f * -d - p * -h,
        i[1] = f * u + m * -h + p * -l - c * -d,
        i[2] = p * u + m * -d + c * -h - f * -l,
        t
    },
    slerpSelf: function(e, t) {
        var r = this.data
          , a = e.data
          , i = r[0]
          , o = r[1]
          , n = r[2]
          , s = r[3]
          , l = a[0]
          , h = a[1]
          , d = a[2]
          , u = a[3]
          , c = s * u + i * l + o * h + n * d;
        if (0 > c ? (r[0] = -l,
        r[1] = -h,
        r[2] = -d,
        r[3] = -u,
        c = -c) : this.copy(e),
        c >= 1)
            return r[0] = i,
            r[1] = o,
            r[2] = n,
            r[3] = s,
            this;
        var f = Math.acos(c)
          , p = Math.sqrt(1 - c * c);
        if (Math.abs(p) < .001)
            return r[0] = .5 * (i + r[0]),
            r[1] = .5 * (o + r[1]),
            r[2] = .5 * (n + r[2]),
            r[3] = .5 * (s + r[3]),
            this;
        var m = Math.sin((1 - t) * f) / p
          , v = Math.sin(t * f) / p;
        return r[0] = i * m + r[0] * v,
        r[1] = o * m + r[1] * v,
        r[2] = n * m + r[2] * v,
        r[3] = s * m + r[3] * v,
        this
    },
    equals: function(e) {
        var t = this.data
          , r = e.data;
        return r[0] === t[0] && r[1] === t[1] && r[2] === t[2] && r[3] === t[3]
    },
    clone: function() {
        return (new XG.Quaternion).copy(this)
    }
},
XG.Quaternion.slerp = function(e, t, r, a) {
    return r.copy(e).slerpSelf(t, a)
},
XG.Vector2 = function(e, t) {
    this.data = new Float32Array(2),
    this.data[0] = void 0 !== e ? e : 0,
    this.data[1] = void 0 !== t ? t : 0
},
XG.Vector2.prototype = {
    constructor: XG.Vector2,
    set: function(e, t) {
        var r = this.data;
        return r[0] = e,
        r[1] = t,
        this
    },
    setX: function(e) {
        return this.data[0] = e,
        this
    },
    setY: function(e) {
        return this.data[1] = e,
        this
    },
    set x(e) {
        this.data[0] = e
    },
    set y(e) {
        this.data[1] = e
    },
    get x() {
        return this.data[0]
    },
    get y() {
        return this.data[1]
    },
    copy: function(e) {
        return this.data.set(e.data),
        this
    },
    copyIntoArray: function(e, t) {
        void 0 === t && (t = 0),
        e.set(this.data, t)
    },
    addScalar: function(e) {
        var t = this.data;
        return t[0] += e,
        t[1] += e,
        this
    },
    add: function(e, t) {
        var r = this.data
          , a = e.data
          , i = t.data;
        return r[0] = a[0] + i[0],
        r[1] = a[1] + i[1],
        this
    },
    addSelf: function(e) {
        var t = this.data
          , r = e.data;
        return t[0] += r[0],
        t[1] += r[1],
        this
    },
    sub: function(e, t) {
        var r = this.data
          , a = e.data
          , i = t.data;
        return r[0] = a[0] - i[0],
        r[1] = a[1] - i[1],
        this
    },
    subSelf: function(e) {
        var t = this.data
          , r = e.data;
        return t[0] -= r[0],
        t[1] -= r[1],
        this
    },
    multiplyScalar: function(e) {
        var t = this.data;
        return t[0] *= e,
        t[1] *= e,
        this
    },
    divideScalar: function(e) {
        var t = this.data;
        return 0 !== e ? (t[0] /= e,
        t[1] /= e) : (t[0] = 0,
        t[1] = 0),
        this
    },
    negate: function() {
        return this.multiplyScalar(-1)
    },
    dot: function(e) {
        var t = this.data
          , r = e.data;
        return t[0] * r[0] + t[1] * r[1]
    },
    lengthSq: function() {
        var e = this.data;
        return e[0] * e[0] + e[1] * e[1]
    },
    length: function() {
        var e = this.data;
        return Math.sqrt(e[0] * e[0] + e[1] * e[1])
    },
    normalize: function() {
        return this.divideScalar(this.length())
    },
    distanceTo: function(e) {
        return Math.sqrt(this.distanceToSquared(e))
    },
    distanceToSquared: function(e) {
        var t = this.data
          , r = e.data
          , a = t[0] - r[0]
          , i = t[1] - r[1];
        return a * a + i * i
    },
    setLength: function(e) {
        var t = this.length();
        return 0 !== t && e !== t && this.multiplyScalar(e / t),
        this
    },
    lerpSelf: function(e, t) {
        var r = this.data
          , a = e.data;
        return r[0] += (a[0] - r[0]) * t,
        r[1] += (a[1] - r[1]) * t,
        this
    },
    equals: function(e) {
        var t = this.data
          , r = e.data;
        return r[0] === t[0] && r[1] === t[1]
    },
    clone: function() {
        return (new XG.Vector2).copy(this)
    }
},
XG.Vector3 = function(e, t, r) {
    this.data = new Float32Array(3),
    this.data[0] = void 0 !== e ? e : 0,
    this.data[1] = void 0 !== t ? t : 0,
    this.data[2] = void 0 !== r ? r : 0
},
XG.Vector3.prototype = {
    constructor: XG.Vector3,
    set: function(e, t, r) {
        var a = this.data;
        return a[0] = e,
        a[1] = t,
        a[2] = r,
        this
    },
    setX: function(e) {
        return this.data[0] = e,
        this
    },
    setY: function(e) {
        return this.data[1] = e,
        this
    },
    setZ: function(e) {
        return this.data[2] = e,
        this
    },
    set x(e) {
        this.data[0] = e
    },
    set y(e) {
        this.data[1] = e
    },
    set z(e) {
        this.data[2] = e
    },
    get x() {
        return this.data[0]
    },
    get y() {
        return this.data[1]
    },
    get z() {
        return this.data[2]
    },
    copy: function(e) {
        return this.data.set(e.data),
        this
    },
    copyIntoArray: function(e, t) {
        void 0 === t && (t = 0),
        e.set(this.data, t)
    },
    add: function(e, t) {
        var r = this.data
          , a = e.data
          , i = t.data;
        return r[0] = a[0] + i[0],
        r[1] = a[1] + i[1],
        r[2] = a[2] + i[2],
        this
    },
    addSelf: function(e) {
        var t = this.data
          , r = e.data;
        return t[0] += r[0],
        t[1] += r[1],
        t[2] += r[2],
        this
    },
    addScalar: function(e) {
        var t = this.data;
        return t[0] += e,
        t[1] += e,
        t[2] += e,
        this
    },
    sub: function(e, t) {
        var r = this.data
          , a = e.data
          , i = t.data;
        return r[0] = a[0] - i[0],
        r[1] = a[1] - i[1],
        r[2] = a[2] - i[2],
        this
    },
    subSelf: function(e) {
        var t = this.data
          , r = e.data;
        return t[0] -= r[0],
        t[1] -= r[1],
        t[2] -= r[2],
        this
    },
    multiply: function(e, t) {
        var r = this.data
          , a = e.data
          , i = t.data;
        return r[0] = a[0] * i[0],
        r[1] = a[1] * i[1],
        r[2] = a[2] * i[2],
        this
    },
    multiplySelf: function(e) {
        var t = this.data
          , r = e.data;
        return t[0] *= r[0],
        t[1] *= r[1],
        t[2] *= r[2],
        this
    },
    multiplyScalar: function(e) {
        var t = this.data;
        return t[0] *= e,
        t[1] *= e,
        t[2] *= e,
        this
    },
    divideSelf: function(e) {
        var t = this.data
          , r = e.data;
        return t[0] /= r[0],
        t[1] /= r[1],
        t[2] /= r[2],
        this
    },
    divideScalar: function(e) {
        var t = this.data;
        return 0 !== e ? (t[0] /= e,
        t[1] /= e,
        t[2] /= e) : (t[0] = 0,
        t[1] = 0,
        t[2] = 0),
        this
    },
    negate: function() {
        return this.multiplyScalar(-1)
    },
    dot: function(e) {
        var t = this.data
          , r = e.data;
        return t[0] * r[0] + t[1] * r[1] + t[2] * r[2]
    },
    lengthSq: function() {
        var e = this.data;
        return e[0] * e[0] + e[1] * e[1] + e[2] * e[2]
    },
    length: function() {
        var e = this.data;
        return Math.sqrt(e[0] * e[0] + e[1] * e[1] + e[2] * e[2])
    },
    lengthManhattan: function() {
        var e = this.data;
        return Math.abs(e[0]) + Math.abs(e[1]) + Math.abs(e[2])
    },
    normalize: function() {
        return this.divideScalar(this.length())
    },
    setLength: function(e) {
        var t = this.length();
        return 0 !== t && e !== t && this.multiplyScalar(e / t),
        this
    },
    cross: function(e, t) {
        var r = this.data
          , a = e.data
          , i = t.data;
        return r[0] = a[1] * i[2] - a[2] * i[1],
        r[1] = a[2] * i[0] - a[0] * i[2],
        r[2] = a[0] * i[1] - a[1] * i[0],
        this
    },
    crossSelf: function(e) {
        var t = this.data
          , r = e.data
          , a = t[0]
          , i = t[1]
          , o = t[2];
        return t[0] = i * r[2] - o * r[1],
        t[1] = o * r[0] - a * r[2],
        t[2] = a * r[1] - i * r[0],
        this
    },
    minSelf: function(e) {
        var t = this.data
          , r = e.data;
        return t[0] = Math.min(t[0], r[0]),
        t[1] = Math.min(t[1], r[1]),
        t[2] = Math.min(t[2], r[2]),
        this
    },
    maxSelf: function(e) {
        var t = this.data
          , r = e.data;
        return t[0] = Math.max(t[0], r[0]),
        t[1] = Math.max(t[1], r[1]),
        t[2] = Math.max(t[2], r[2]),
        this
    },
    angleTo: function(e) {
        return Math.acos(this.dot(e) / this.length() / e.length())
    },
    distanceTo: function(e) {
        return Math.sqrt(this.distanceToSquared(e))
    },
    distanceToSquared: function(e) {
        var t = this.data
          , r = e.data
          , a = t[0] - r[0]
          , i = t[1] - r[1]
          , o = t[2] - r[2];
        return a * a + i * i + o * o
    },
    getPositionFromMatrix: function(e) {
        var t = this.data;
        return t[0] = e.elements[12],
        t[1] = e.elements[13],
        t[2] = e.elements[14],
        this
    },
    setEulerFromRotationMatrix: function(e, t) {
        var r = this.data
          , a = XG.Math.clamp
          , i = e.elements
          , o = i[0]
          , n = i[4]
          , s = i[8]
          , l = i[1]
          , h = i[5]
          , d = i[9]
          , u = i[2]
          , c = i[6]
          , f = i[10];
        return 0 === t || void 0 === t ? (r[1] = Math.asin(a(s, -1, 1)),
        Math.abs(s) < .99999 ? (r[0] = Math.atan2(-d, f),
        r[2] = Math.atan2(-n, o)) : (r[0] = Math.atan2(c, h),
        r[2] = 0)) : 1 === t ? (r[0] = Math.asin(-a(d, -1, 1)),
        Math.abs(d) < .99999 ? (r[1] = Math.atan2(s, f),
        r[2] = Math.atan2(l, h)) : (r[1] = Math.atan2(-u, o),
        r[2] = 0)) : 2 === t ? (r[0] = Math.asin(a(c, -1, 1)),
        Math.abs(c) < .99999 ? (r[1] = Math.atan2(-u, f),
        r[2] = Math.atan2(-n, h)) : (r[1] = 0,
        r[2] = Math.atan2(l, o))) : 3 === t ? (r[1] = Math.asin(-a(u, -1, 1)),
        Math.abs(u) < .99999 ? (r[0] = Math.atan2(c, f),
        r[2] = Math.atan2(l, o)) : (r[0] = 0,
        r[2] = Math.atan2(-n, h))) : 4 === t ? (r[2] = Math.asin(a(l, -1, 1)),
        Math.abs(l) < .99999 ? (r[0] = Math.atan2(-d, h),
        r[1] = Math.atan2(-u, o)) : (r[0] = 0,
        r[1] = Math.atan2(s, f))) : 5 === t && (r[2] = Math.asin(-a(n, -1, 1)),
        Math.abs(n) < .99999 ? (r[0] = Math.atan2(c, h),
        r[1] = Math.atan2(s, o)) : (r[0] = Math.atan2(-d, f),
        r[1] = 0)),
        this
    },
    setEulerFromQuaternion: function(e, t) {
        var r = XG.Math.clamp
          , a = this.data
          , i = e.data[0]
          , o = e.data[1]
          , n = e.data[2]
          , s = e.data[3]
          , l = i * i
          , h = o * o
          , d = n * n
          , u = s * s;
        return 0 === t || void 0 === t ? (a[0] = Math.atan2(2 * (i * s - o * n), u - l - h + d),
        a[1] = Math.asin(r(2 * (i * n + o * s), -1, 1)),
        a[2] = Math.atan2(2 * (n * s - i * o), u + l - h - d)) : 1 === t ? (a[0] = Math.asin(r(2 * (i * s - o * n), -1, 1)),
        a[1] = Math.atan2(2 * (i * n + o * s), u - l - h + d),
        a[2] = Math.atan2(2 * (i * o + n * s), u - l + h - d)) : 2 === t ? (a[0] = Math.asin(r(2 * (i * s + o * n), -1, 1)),
        a[1] = Math.atan2(2 * (o * s - n * i), u - l - h + d),
        a[2] = Math.atan2(2 * (n * s - i * o), u - l + h - d)) : 3 === t ? (a[0] = Math.atan2(2 * (i * s + n * o), u - l - h + d),
        a[1] = Math.asin(r(2 * (o * s - i * n), -1, 1)),
        a[2] = Math.atan2(2 * (i * o + n * s), u + l - h - d)) : 4 === t ? (a[0] = Math.atan2(2 * (i * s - n * o), u - l + h - d),
        a[1] = Math.atan2(2 * (o * s - i * n), u + l - h - d),
        a[2] = Math.asin(r(2 * (i * o + n * s), -1, 1))) : 5 === t && (a[0] = Math.atan2(2 * (i * s + o * n), u - l + h - d),
        a[1] = Math.atan2(2 * (i * n + o * s), u + l - h - d),
        a[2] = Math.asin(r(2 * (n * s - i * o), -1, 1))),
        this
    },
    getScaleFromMatrix: function(e) {
        var t = this.data
          , r = this.set(e.elements[0], e.elements[1], e.elements[2]).length()
          , a = this.set(e.elements[4], e.elements[5], e.elements[6]).length()
          , i = this.set(e.elements[8], e.elements[9], e.elements[10]).length();
        return t[0] = r,
        t[1] = a,
        t[2] = i,
        this
    },
    projectOnVector: function(e) {
        var t = XG.Vector3.__v1;
        t.copy(e),
        t.normalize();
        var r = this.dot(t);
        return this.copy(t),
        this.multiplyScalar(r),
        this
    },
    reflect: function(e) {
        var t = XG.Vector3.__v2;
        return t.copy(this),
        t.projectOnVector(e),
        t.multiplyScalar(2),
        this.sub(t, this),
        this
    },
    equals: function(e) {
        var t = this.data
          , r = e.data;
        return r[0] === t[0] && r[1] === t[1] && r[2] === t[2]
    },
    clone: function() {
        return (new XG.Vector3).copy(this)
    }
},
XG.Vector3.xAxis = new XG.Vector3(1,0,0),
XG.Vector3.yAxis = new XG.Vector3(0,1,0),
XG.Vector3.zAxis = new XG.Vector3(0,0,1),
XG.Vector3.__v1 = new XG.Vector3,
XG.Vector3.__v2 = new XG.Vector3,
XG.Vector4 = function(e, t, r, a) {
    this.data = new Float32Array(4),
    this.data[0] = void 0 !== e ? e : 0,
    this.data[1] = void 0 !== t ? t : 0,
    this.data[2] = void 0 !== r ? r : 0,
    this.data[3] = void 0 !== a ? a : 1
},
XG.Vector4.prototype = {
    constructor: XG.Vector4,
    set: function(e, t, r, a) {
        var i = this.data;
        return i[0] = e,
        i[1] = t,
        i[2] = r,
        i[3] = a,
        this
    },
    setRGBA: function(e, t) {
        var r = this.data;
        return r[0] = e.r,
        r[1] = e.g,
        r[2] = e.b,
        r[3] = t,
        this
    },
    setRGBAGamma: function(e, t) {
        var r = this.data
          , a = e.r
          , i = e.g
          , o = e.b;
        return r[0] = a * a,
        r[1] = i * i,
        r[2] = o * o,
        r[3] = t,
        this
    },
    setX: function(e) {
        return this.data[0] = e,
        this
    },
    setY: function(e) {
        return this.data[1] = e,
        this
    },
    setZ: function(e) {
        return this.data[2] = e,
        this
    },
    setW: function(e) {
        return this.data[3] = e,
        this
    },
    set x(e) {
        this.data[0] = e
    },
    set y(e) {
        this.data[1] = e
    },
    set z(e) {
        this.data[2] = e
    },
    set w(e) {
        this.data[3] = e
    },
    get x() {
        return this.data[0]
    },
    get y() {
        return this.data[1]
    },
    get z() {
        return this.data[2]
    },
    get w() {
        return this.data[3]
    },
    copy: function(e) {
        return this.data.set(e.data),
        this
    },
    copyIntoArray: function(e, t) {
        void 0 === t && (t = 0),
        e.set(this.data, t)
    },
    addScalar: function(e) {
        var t = this.data;
        return t[0] += e,
        t[1] += e,
        t[2] += e,
        t[3] += e,
        this
    },
    add: function(e, t) {
        var r = this.data
          , a = e.data
          , i = t.data;
        return r[0] = a[0] + i[0],
        r[1] = a[1] + i[1],
        r[2] = a[2] + i[2],
        r[3] = a[3] + i[3],
        this
    },
    addSelf: function(e) {
        var t = this.data
          , r = e.data;
        return t[0] += r[0],
        t[1] += r[1],
        t[2] += r[2],
        t[3] += r[3],
        this
    },
    sub: function(e, t) {
        var r = this.data
          , a = e.data
          , i = t.data;
        return r[0] = a[0] - i[0],
        r[1] = a[1] - i[1],
        r[2] = a[2] - i[2],
        r[3] = a[3] - i[3],
        this
    },
    subSelf: function(e) {
        var t = this.data
          , r = e.data;
        return t[0] -= r[0],
        t[1] -= r[1],
        t[2] -= r[2],
        t[3] -= r[3],
        this
    },
    multiplyScalar: function(e) {
        var t = this.data;
        return t[0] *= e,
        t[1] *= e,
        t[2] *= e,
        t[3] *= e,
        this
    },
    divideScalar: function(e) {
        var t = this.data;
        return 0 !== e ? (t[0] /= e,
        t[1] /= e,
        t[2] /= e,
        t[3] /= e) : (t[0] = 0,
        t[1] = 0,
        t[2] = 0,
        t[3] = 0),
        this
    },
    negate: function() {
        return this.multiplyScalar(-1)
    },
    dot: function(e) {
        var t = this.data
          , r = e.data;
        return t[0] * r[0] + t[1] * r[1] + t[2] * r[2] + t[3] * r[3]
    },
    lengthSq: function() {
        var e = this.data;
        return e[0] * e[0] + e[1] * e[1] + e[2] * e[2] + e[3] * e[3]
    },
    length: function() {
        var e = this.data;
        return Math.sqrt(e[0] * e[0] + e[1] * e[1] + e[2] * e[2] + e[3] * e[3])
    },
    lengthManhattan: function() {
        var e = this.data;
        return Math.abs(e[0]) + Math.abs(e[1]) + Math.abs(e[2]) + Math.abs(e[3])
    },
    normalize: function() {
        return this.divideScalar(this.length())
    },
    setLength: function(e) {
        var t = this.length();
        return 0 !== t && e !== t && this.multiplyScalar(e / t),
        this
    },
    lerpSelf: function(e, t) {
        var r = this.data
          , a = e.data;
        return r[0] += (a[0] - r[0]) * t,
        r[1] += (a[1] - r[1]) * t,
        r[2] += (a[2] - r[2]) * t,
        r[3] += (a[3] - r[3]) * t,
        this
    },
    equals: function(e) {
        var t = this.data
          , r = e.data;
        return r[0] === t[0] && r[1] === t[1] && r[2] === t[2] && r[3] === t[3]
    },
    clone: function() {
        return (new XG.Vector4).copy(this)
    },
    setAxisAngleFromQuaternion: function(e) {
        var t = e.data[0]
          , r = e.data[1]
          , a = e.data[2]
          , i = e.data[3];
        this.data[3] = 2 * Math.acos(i);
        var o = Math.sqrt(1 - i * i);
        return 1e-4 > o ? (this.data[0] = 1,
        this.data[1] = 0,
        this.data[2] = 0) : (this.data[0] = t / o,
        this.data[1] = r / o,
        this.data[2] = a / o),
        this
    },
    setAxisAngleFromRotationMatrix: function(e) {
        var t, r, a, i, o = .01, n = .1, s = e.elements, l = s[0], h = s[4], d = s[8], u = s[1], c = s[5], f = s[9], p = s[2], m = s[6], v = s[10];
        if (Math.abs(h - u) < o && Math.abs(d - p) < o && Math.abs(f - m) < o) {
            if (Math.abs(h + u) < n && Math.abs(d + p) < n && Math.abs(f + m) < n && Math.abs(l + c + v - 3) < n)
                return this.set(1, 0, 0, 0),
                this;
            t = Math.PI;
            var g = (l + 1) / 2
              , S = (c + 1) / 2
              , x = (v + 1) / 2
              , G = (h + u) / 4
              , M = (d + p) / 4
              , y = (f + m) / 4;
            return g > S && g > x ? o > g ? (r = 0,
            a = .707106781,
            i = .707106781) : (r = Math.sqrt(g),
            a = G / r,
            i = M / r) : S > x ? o > S ? (r = .707106781,
            a = 0,
            i = .707106781) : (a = Math.sqrt(S),
            r = G / a,
            i = y / a) : o > x ? (r = .707106781,
            a = .707106781,
            i = 0) : (i = Math.sqrt(x),
            r = M / i,
            a = y / i),
            this.set(r, a, i, t),
            this
        }
        var w = Math.sqrt((m - f) * (m - f) + (d - p) * (d - p) + (u - h) * (u - h));
        return Math.abs(w) < .001 && (w = 1),
        this.data[0] = (m - f) / w,
        this.data[1] = (d - p) / w,
        this.data[2] = (u - h) / w,
        this.data[3] = Math.acos((l + c + v - 1) / 2),
        this
    }
},
XG.Matrix3 = function(e, t, r, a, i, o, n, s, l) {
    this.elements = new Float32Array(9),
    this.set(void 0 !== e ? e : 1, t || 0, r || 0, a || 0, void 0 !== i ? i : 1, o || 0, n || 0, s || 0, void 0 !== l ? l : 1)
},
XG.Matrix3.prototype = {
    constructor: XG.Matrix3,
    set: function(e, t, r, a, i, o, n, s, l) {
        var h = this.elements;
        return h[0] = e,
        h[3] = t,
        h[6] = r,
        h[1] = a,
        h[4] = i,
        h[7] = o,
        h[2] = n,
        h[5] = s,
        h[8] = l,
        this
    },
    identity: function() {
        return this.set(1, 0, 0, 0, 1, 0, 0, 0, 1),
        this
    },
    copy: function(e) {
        return this.elements.set(e.elements),
        this
    },
    multiplyVector3: function(e) {
        var t = this.elements
          , r = e.data
          , a = r[0]
          , i = r[1]
          , o = r[2];
        return r[0] = t[0] * a + t[3] * i + t[6] * o,
        r[1] = t[1] * a + t[4] * i + t[7] * o,
        r[2] = t[2] * a + t[5] * i + t[8] * o,
        e
    },
    multiplyVector3Array: function(e, t, r) {
        var a = XG.Matrix3.__v1
          , i = a.data;
        void 0 === t && (t = 0),
        void 0 === r && (r = e.length);
        for (var o = t; r > o; o += 3)
            i[0] = e[o],
            i[1] = e[o + 1],
            i[2] = e[o + 2],
            this.multiplyVector3(a),
            e.set(i, o);
        return e
    },
    multiplyScalar: function(e) {
        var t = this.elements;
        return t[0] *= e,
        t[3] *= e,
        t[6] *= e,
        t[1] *= e,
        t[4] *= e,
        t[7] *= e,
        t[2] *= e,
        t[5] *= e,
        t[8] *= e,
        this
    },
    getInverse: function(e) {
        var t = e.elements
          , r = this.elements;
        r[0] = t[10] * t[5] - t[6] * t[9],
        r[1] = -t[10] * t[1] + t[2] * t[9],
        r[2] = t[6] * t[1] - t[2] * t[5],
        r[3] = -t[10] * t[4] + t[6] * t[8],
        r[4] = t[10] * t[0] - t[2] * t[8],
        r[5] = -t[6] * t[0] + t[2] * t[4],
        r[6] = t[9] * t[4] - t[5] * t[8],
        r[7] = -t[9] * t[0] + t[1] * t[8],
        r[8] = t[5] * t[0] - t[1] * t[4];
        var a = t[0] * r[0] + t[1] * r[3] + t[2] * r[6];
        return 0 === a ? (console.warn("Matrix3.getInverse(): can't invert matrix, determinant is 0"),
        this.identity(),
        this) : (this.multiplyScalar(1 / a),
        this)
    },
    transpose: function() {
        var e, t = this.elements;
        return e = t[1],
        t[1] = t[3],
        t[3] = e,
        e = t[2],
        t[2] = t[6],
        t[6] = e,
        e = t[5],
        t[5] = t[7],
        t[7] = e,
        this
    },
    transposeIntoArray: function(e) {
        var t = this.elements;
        return e[0] = t[0],
        e[1] = t[3],
        e[2] = t[6],
        e[3] = t[1],
        e[4] = t[4],
        e[5] = t[7],
        e[6] = t[2],
        e[7] = t[5],
        e[8] = t[8],
        this
    },
    getNormalMatrix: function(e) {
        return this.getInverse(e).transpose(),
        this
    },
    clone: function() {
        return (new XG.Matrix3).copy(this)
    }
},
XG.Matrix3.__v1 = new XG.Vector3,
XG.Matrix4 = function(e, t, r, a, i, o, n, s, l, h, d, u, c, f, p, m) {
    this.elements = new Float32Array(16),
    this.set(void 0 !== e ? e : 1, t || 0, r || 0, a || 0, i || 0, void 0 !== o ? o : 1, n || 0, s || 0, l || 0, h || 0, void 0 !== d ? d : 1, u || 0, c || 0, f || 0, p || 0, void 0 !== m ? m : 1)
},
XG.Matrix4.prototype = {
    constructor: XG.Matrix4,
    set: function(e, t, r, a, i, o, n, s, l, h, d, u, c, f, p, m) {
        var v = this.elements;
        return v[0] = e,
        v[4] = t,
        v[8] = r,
        v[12] = a,
        v[1] = i,
        v[5] = o,
        v[9] = n,
        v[13] = s,
        v[2] = l,
        v[6] = h,
        v[10] = d,
        v[14] = u,
        v[3] = c,
        v[7] = f,
        v[11] = p,
        v[15] = m,
        this
    },
    identity: function() {
        return this.set(1, 0, 0, 0, 0, 1, 0, 0, 0, 0, 1, 0, 0, 0, 0, 1),
        this
    },
    copy: function(e) {
        return this.elements.set(e.elements),
        this
    },
    setRotationFromEuler: function(e, t) {
        var r = this.elements
          , a = e.data
          , i = a[0]
          , o = a[1]
          , n = a[2]
          , s = Math.cos(i)
          , l = Math.sin(i)
          , h = Math.cos(o)
          , d = Math.sin(o)
          , u = Math.cos(n)
          , c = Math.sin(n);
        if (0 === t || void 0 === t) {
            var f = s * u
              , p = s * c
              , m = l * u
              , v = l * c;
            r[0] = h * u,
            r[4] = -h * c,
            r[8] = d,
            r[1] = p + m * d,
            r[5] = f - v * d,
            r[9] = -l * h,
            r[2] = v - f * d,
            r[6] = m + p * d,
            r[10] = s * h
        } else if (1 === t) {
            var g = h * u
              , S = h * c
              , x = d * u
              , G = d * c;
            r[0] = g + G * l,
            r[4] = x * l - S,
            r[8] = s * d,
            r[1] = s * c,
            r[5] = s * u,
            r[9] = -l,
            r[2] = S * l - x,
            r[6] = G + g * l,
            r[10] = s * h
        } else if (2 === t) {
            var g = h * u
              , S = h * c
              , x = d * u
              , G = d * c;
            r[0] = g - G * l,
            r[4] = -s * c,
            r[8] = x + S * l,
            r[1] = S + x * l,
            r[5] = s * u,
            r[9] = G - g * l,
            r[2] = -s * d,
            r[6] = l,
            r[10] = s * h
        } else if (3 === t) {
            var f = s * u
              , p = s * c
              , m = l * u
              , v = l * c;
            r[0] = h * u,
            r[4] = m * d - p,
            r[8] = f * d + v,
            r[1] = h * c,
            r[5] = v * d + f,
            r[9] = p * d - m,
            r[2] = -d,
            r[6] = l * h,
            r[10] = s * h
        } else if (4 === t) {
            var M = s * h
              , y = s * d
              , w = l * h
              , D = l * d;
            r[0] = h * u,
            r[4] = D - M * c,
            r[8] = w * c + y,
            r[1] = c,
            r[5] = s * u,
            r[9] = -l * u,
            r[2] = -d * u,
            r[6] = y * c + w,
            r[10] = M - D * c
        } else if (5 === t) {
            var M = s * h
              , y = s * d
              , w = l * h
              , D = l * d;
            r[0] = h * u,
            r[4] = -c,
            r[8] = d * u,
            r[1] = M * c + D,
            r[5] = s * u,
            r[9] = y * c - w,
            r[2] = w * c - y,
            r[6] = l * u,
            r[10] = D * c + M
        }
        return this
    },
    setRotationFromQuaternion: function(e) {
        var t = this.elements
          , r = e.data
          , a = r[0]
          , i = r[1]
          , o = r[2]
          , n = r[3]
          , s = a + a
          , l = i + i
          , h = o + o
          , d = a * s
          , u = a * l
          , c = a * h
          , f = i * l
          , p = i * h
          , m = o * h
          , v = n * s
          , g = n * l
          , S = n * h;
        return t[0] = 1 - (f + m),
        t[4] = u - S,
        t[8] = c + g,
        t[1] = u + S,
        t[5] = 1 - (d + m),
        t[9] = p - v,
        t[2] = c - g,
        t[6] = p + v,
        t[10] = 1 - (d + f),
        this
    },
    lookAt: function(e, t, r) {
        var a = this.elements
          , i = XG.Matrix4.__v1
          , o = XG.Matrix4.__v2
          , n = XG.Matrix4.__v3;
        n.sub(e, t).normalize(),
        0 === n.length() && (n.data[2] = 1),
        i.cross(r, n).normalize(),
        0 === i.length() && (n.data[0] += 1e-4,
        i.cross(r, n).normalize()),
        o.cross(n, i);
        var s = i.data
          , l = o.data
          , h = n.data;
        return a[0] = s[0],
        a[4] = l[0],
        a[8] = h[0],
        a[1] = s[1],
        a[5] = l[1],
        a[9] = h[1],
        a[2] = s[2],
        a[6] = l[2],
        a[10] = h[2],
        this
    },
    addSelf: function(e) {
        var t = this.elements
          , r = e.elements;
        return t[0] += r[0],
        t[4] += r[4],
        t[8] += r[8],
        t[12] += r[12],
        t[1] += r[1],
        t[5] += r[5],
        t[9] += r[9],
        t[13] += r[13],
        t[2] += r[2],
        t[6] += r[6],
        t[10] += r[10],
        t[14] += r[14],
        t[3] += r[3],
        t[7] += r[7],
        t[11] += r[11],
        t[15] += r[15],
        this
    },
    multiply: function(e, t) {
        var r = e.elements
          , a = t.elements
          , i = this.elements
          , o = r[0]
          , n = r[4]
          , s = r[8]
          , l = r[12]
          , h = r[1]
          , d = r[5]
          , u = r[9]
          , c = r[13]
          , f = r[2]
          , p = r[6]
          , m = r[10]
          , v = r[14]
          , g = r[3]
          , S = r[7]
          , x = r[11]
          , G = r[15]
          , M = a[0]
          , y = a[4]
          , w = a[8]
          , D = a[12]
          , X = a[1]
          , C = a[5]
          , A = a[9]
          , _ = a[13]
          , T = a[2]
          , b = a[6]
          , P = a[10]
          , L = a[14]
          , E = a[3]
          , F = a[7]
          , R = a[11]
          , U = a[15];
        return i[0] = o * M + n * X + s * T + l * E,
        i[4] = o * y + n * C + s * b + l * F,
        i[8] = o * w + n * A + s * P + l * R,
        i[12] = o * D + n * _ + s * L + l * U,
        i[1] = h * M + d * X + u * T + c * E,
        i[5] = h * y + d * C + u * b + c * F,
        i[9] = h * w + d * A + u * P + c * R,
        i[13] = h * D + d * _ + u * L + c * U,
        i[2] = f * M + p * X + m * T + v * E,
        i[6] = f * y + p * C + m * b + v * F,
        i[10] = f * w + p * A + m * P + v * R,
        i[14] = f * D + p * _ + m * L + v * U,
        i[3] = g * M + S * X + x * T + G * E,
        i[7] = g * y + S * C + x * b + G * F,
        i[11] = g * w + S * A + x * P + G * R,
        i[15] = g * D + S * _ + x * L + G * U,
        this
    },
    multiplySelf: function(e) {
        return this.multiply(this, e)
    },
    multiplyToArray: function(e, t, r) {
        return this.multiply(e, t),
        r.set(this.elements),
        this
    },
    multiplyScalar: function(e) {
        var t = this.elements;
        return t[0] *= e,
        t[4] *= e,
        t[8] *= e,
        t[12] *= e,
        t[1] *= e,
        t[5] *= e,
        t[9] *= e,
        t[13] *= e,
        t[2] *= e,
        t[6] *= e,
        t[10] *= e,
        t[14] *= e,
        t[3] *= e,
        t[7] *= e,
        t[11] *= e,
        t[15] *= e,
        this
    },
    multiplyVector3: function(e) {
        var t = this.elements
          , r = e.data
          , a = r[0]
          , i = r[1]
          , o = r[2]
          , n = 1 / (t[3] * a + t[7] * i + t[11] * o + t[15]);
        return r[0] = (t[0] * a + t[4] * i + t[8] * o + t[12]) * n,
        r[1] = (t[1] * a + t[5] * i + t[9] * o + t[13]) * n,
        r[2] = (t[2] * a + t[6] * i + t[10] * o + t[14]) * n,
        e
    },
    multiplyVector3Array: function(e, t, r) {
        var a = XG.Matrix4.__v1
          , i = a.data;
        void 0 === t && (t = 0),
        void 0 === r && (r = e.length);
        for (var o = t; r > o; o += 3)
            i[0] = e[o],
            i[1] = e[o + 1],
            i[2] = e[o + 2],
            this.multiplyVector3(a),
            e.set(i, o);
        return e
    },
    rotateAxis: function(e) {
        var t = this.elements
          , r = e.data
          , a = r[0]
          , i = r[1]
          , o = r[2];
        return r[0] = a * t[0] + i * t[4] + o * t[8],
        r[1] = a * t[1] + i * t[5] + o * t[9],
        r[2] = a * t[2] + i * t[6] + o * t[10],
        e.normalize(),
        e
    },
    determinant: function() {
        var e = this.elements
          , t = e[0]
          , r = e[4]
          , a = e[8]
          , i = e[12]
          , o = e[1]
          , n = e[5]
          , s = e[9]
          , l = e[13]
          , h = e[2]
          , d = e[6]
          , u = e[10]
          , c = e[14]
          , f = e[3]
          , p = e[7]
          , m = e[11]
          , v = e[15];
        return f * (+i * s * d - a * l * d - i * n * u + r * l * u + a * n * c - r * s * c) + p * (+t * s * c - t * l * u + i * o * u - a * o * c + a * l * h - i * s * h) + m * (+t * l * d - t * n * c - i * o * d + r * o * c + i * n * h - r * l * h) + v * (-a * n * h - t * s * d + t * n * u + a * o * d - r * o * u + r * s * h)
    },
    transpose: function() {
        var e, t = this.elements;
        return e = t[1],
        t[1] = t[4],
        t[4] = e,
        e = t[2],
        t[2] = t[8],
        t[8] = e,
        e = t[6],
        t[6] = t[9],
        t[9] = e,
        e = t[3],
        t[3] = t[12],
        t[12] = e,
        e = t[7],
        t[7] = t[13],
        t[13] = e,
        e = t[11],
        t[11] = t[14],
        t[14] = e,
        this
    },
    flattenToArray: function(e) {
        return e.set(this.elements),
        e
    },
    flattenToArrayOffset: function(e, t) {
        return e.set(this.elements, t),
        e
    },
    getPosition: function() {
        var e = this.elements;
        return XG.Matrix4.__v1.set(e[12], e[13], e[14])
    },
    setPosition: function(e) {
        return this.elements.set(e.data, 12),
        this
    },
    setPositionXYZ: function(e, t, r) {
        var a = this.elements;
        return a[12] = e,
        a[13] = t,
        a[14] = r,
        this
    },
    getColumnX: function() {
        var e = this.elements;
        return XG.Matrix4.__v1.set(e[0], e[1], e[2])
    },
    getColumnY: function() {
        var e = this.elements;
        return XG.Matrix4.__v1.set(e[4], e[5], e[6])
    },
    getColumnZ: function() {
        var e = this.elements;
        return XG.Matrix4.__v1.set(e[8], e[9], e[10])
    },
    getInverse: function(e) {
        var t = this.elements
          , r = e.elements
          , a = r[0]
          , i = r[4]
          , o = r[8]
          , n = r[12]
          , s = r[1]
          , l = r[5]
          , h = r[9]
          , d = r[13]
          , u = r[2]
          , c = r[6]
          , f = r[10]
          , p = r[14]
          , m = r[3]
          , v = r[7]
          , g = r[11]
          , S = r[15];
        t[0] = h * p * v - d * f * v + d * c * g - l * p * g - h * c * S + l * f * S,
        t[4] = n * f * v - o * p * v - n * c * g + i * p * g + o * c * S - i * f * S,
        t[8] = o * d * v - n * h * v + n * l * g - i * d * g - o * l * S + i * h * S,
        t[12] = n * h * c - o * d * c - n * l * f + i * d * f + o * l * p - i * h * p,
        t[1] = d * f * m - h * p * m - d * u * g + s * p * g + h * u * S - s * f * S,
        t[5] = o * p * m - n * f * m + n * u * g - a * p * g - o * u * S + a * f * S,
        t[9] = n * h * m - o * d * m - n * s * g + a * d * g + o * s * S - a * h * S,
        t[13] = o * d * u - n * h * u + n * s * f - a * d * f - o * s * p + a * h * p,
        t[2] = l * p * m - d * c * m + d * u * v - s * p * v - l * u * S + s * c * S,
        t[6] = n * c * m - i * p * m - n * u * v + a * p * v + i * u * S - a * c * S,
        t[10] = i * d * m - n * l * m + n * s * v - a * d * v - i * s * S + a * l * S,
        t[14] = n * l * u - i * d * u - n * s * c + a * d * c + i * s * p - a * l * p,
        t[3] = h * c * m - l * f * m - h * u * v + s * f * v + l * u * g - s * c * g,
        t[7] = i * f * m - o * c * m + o * u * v - a * f * v - i * u * g + a * c * g,
        t[11] = o * l * m - i * h * m - o * s * v + a * h * v + i * s * g - a * l * g,
        t[15] = i * h * u - o * l * u + o * s * c - a * h * c - i * s * f + a * l * f;
        var x = r[0] * t[0] + r[1] * t[4] + r[2] * t[8] + r[3] * t[12];
        if (0 === x) {
            var G = "Matrix4.getInverse(): can't invert matrix, determinant is 0";
            return console.warn(G),
            this.identity(),
            this
        }
        return this.multiplyScalar(1 / x),
        this
    },
    compose: function(e, t, r) {
        var a = this.elements;
        a[3] = 0,
        a[7] = 0,
        a[11] = 0,
        a[15] = 1,
        this.setRotationFromQuaternion(t);
        var i = r.data
          , o = i[0]
          , n = i[1]
          , s = i[2];
        return a[0] *= o,
        a[1] *= o,
        a[2] *= o,
        a[4] *= n,
        a[5] *= n,
        a[6] *= n,
        a[8] *= s,
        a[9] *= s,
        a[10] *= s,
        a.set(e.data, 12),
        this
    },
    decompose: function(e, t, r) {
        var a = this.elements
          , i = XG.Matrix4.__v1
          , o = XG.Matrix4.__v2
          , n = XG.Matrix4.__v3;
        i.set(a[0], a[1], a[2]),
        o.set(a[4], a[5], a[6]),
        n.set(a[8], a[9], a[10]),
        e = e instanceof XG.Vector3 ? e : new XG.Vector3,
        t = t instanceof XG.Quaternion ? t : new XG.Quaternion,
        r = r instanceof XG.Vector3 ? r : new XG.Vector3;
        var s = r.data
          , l = e.data;
        s[0] = i.length(),
        s[1] = o.length(),
        s[2] = n.length(),
        l[0] = a[12],
        l[1] = a[13],
        l[2] = a[14];
        var h = XG.Matrix4.__m1;
        return h.copy(this),
        h.elements[0] /= s[0],
        h.elements[1] /= s[0],
        h.elements[2] /= s[0],
        h.elements[4] /= s[1],
        h.elements[5] /= s[1],
        h.elements[6] /= s[1],
        h.elements[8] /= s[2],
        h.elements[9] /= s[2],
        h.elements[10] /= s[2],
        t.setFromRotationMatrix(h),
        [e, t, r]
    },
    extractPosition: function(e) {
        var t = this.elements
          , r = e.elements;
        return t[12] = r[12],
        t[13] = r[13],
        t[14] = r[14],
        this
    },
    extractRotation: function(e) {
        var t = this.elements
          , r = e.elements
          , a = XG.Matrix4.__v1
          , i = 1 / a.set(r[0], r[1], r[2]).length()
          , o = 1 / a.set(r[4], r[5], r[6]).length()
          , n = 1 / a.set(r[8], r[9], r[10]).length();
        return t[0] = r[0] * i,
        t[1] = r[1] * i,
        t[2] = r[2] * i,
        t[4] = r[4] * o,
        t[5] = r[5] * o,
        t[6] = r[6] * o,
        t[8] = r[8] * n,
        t[9] = r[9] * n,
        t[10] = r[10] * n,
        this
    },
    translate: function(e) {
        var t = this.elements
          , r = e.data
          , a = r[0]
          , i = r[1]
          , o = r[2];
        return t[12] = t[0] * a + t[4] * i + t[8] * o + t[12],
        t[13] = t[1] * a + t[5] * i + t[9] * o + t[13],
        t[14] = t[2] * a + t[6] * i + t[10] * o + t[14],
        t[15] = t[3] * a + t[7] * i + t[11] * o + t[15],
        this
    },
    rotateX: function(e) {
        var t = this.elements
          , r = t[4]
          , a = t[5]
          , i = t[6]
          , o = t[7]
          , n = t[8]
          , s = t[9]
          , l = t[10]
          , h = t[11]
          , d = Math.cos(e)
          , u = Math.sin(e);
        return t[4] = d * r + u * n,
        t[5] = d * a + u * s,
        t[6] = d * i + u * l,
        t[7] = d * o + u * h,
        t[8] = d * n - u * r,
        t[9] = d * s - u * a,
        t[10] = d * l - u * i,
        t[11] = d * h - u * o,
        this
    },
    rotateY: function(e) {
        var t = this.elements
          , r = t[0]
          , a = t[1]
          , i = t[2]
          , o = t[3]
          , n = t[8]
          , s = t[9]
          , l = t[10]
          , h = t[11]
          , d = Math.cos(e)
          , u = Math.sin(e);
        return t[0] = d * r - u * n,
        t[1] = d * a - u * s,
        t[2] = d * i - u * l,
        t[3] = d * o - u * h,
        t[8] = d * n + u * r,
        t[9] = d * s + u * a,
        t[10] = d * l + u * i,
        t[11] = d * h + u * o,
        this
    },
    rotateZ: function(e) {
        var t = this.elements
          , r = t[0]
          , a = t[1]
          , i = t[2]
          , o = t[3]
          , n = t[4]
          , s = t[5]
          , l = t[6]
          , h = t[7]
          , d = Math.cos(e)
          , u = Math.sin(e);
        return t[0] = d * r + u * n,
        t[1] = d * a + u * s,
        t[2] = d * i + u * l,
        t[3] = d * o + u * h,
        t[4] = d * n - u * r,
        t[5] = d * s - u * a,
        t[6] = d * l - u * i,
        t[7] = d * h - u * o,
        this
    },
    rotateByAxis: function(e, t) {
        var r = this.elements
          , a = e.data
          , i = a[0]
          , o = a[1]
          , n = a[2];
        if (1 === i && 0 === o && 0 === n)
            return this.rotateX(t);
        if (0 === i && 1 === o && 0 === n)
            return this.rotateY(t);
        if (0 === i && 0 === o && 1 === n)
            return this.rotateZ(t);
        var s = Math.sqrt(i * i + o * o + n * n);
        i /= s,
        o /= s,
        n /= s;
        var l = i * i
          , h = o * o
          , d = n * n
          , u = Math.cos(t)
          , c = Math.sin(t)
          , f = 1 - u
          , p = i * o * f
          , m = i * n * f
          , v = o * n * f
          , g = i * c
          , S = o * c
          , x = n * c
          , G = l + (1 - l) * u
          , M = p + x
          , y = m - S
          , w = p - x
          , D = h + (1 - h) * u
          , X = v + g
          , C = m + S
          , A = v - g
          , _ = d + (1 - d) * u
          , T = r[0]
          , b = r[1]
          , P = r[2]
          , L = r[3]
          , E = r[4]
          , F = r[5]
          , R = r[6]
          , U = r[7]
          , N = r[8]
          , I = r[9]
          , B = r[10]
          , O = r[11];
        return r[0] = G * T + M * E + y * N,
        r[1] = G * b + M * F + y * I,
        r[2] = G * P + M * R + y * B,
        r[3] = G * L + M * U + y * O,
        r[4] = w * T + D * E + X * N,
        r[5] = w * b + D * F + X * I,
        r[6] = w * P + D * R + X * B,
        r[7] = w * L + D * U + X * O,
        r[8] = C * T + A * E + _ * N,
        r[9] = C * b + A * F + _ * I,
        r[10] = C * P + A * R + _ * B,
        r[11] = C * L + A * U + _ * O,
        this
    },
    scale: function(e) {
        var t = this.elements
          , r = e.data
          , a = r[0]
          , i = r[1]
          , o = r[2];
        return t[0] *= a,
        t[4] *= i,
        t[8] *= o,
        t[1] *= a,
        t[5] *= i,
        t[9] *= o,
        t[2] *= a,
        t[6] *= i,
        t[10] *= o,
        t[3] *= a,
        t[7] *= i,
        t[11] *= o,
        this
    },
    getMaxScaleOnAxis: function() {
        var e = this.elements
          , t = e[0] * e[0] + e[1] * e[1] + e[2] * e[2]
          , r = e[4] * e[4] + e[5] * e[5] + e[6] * e[6]
          , a = e[8] * e[8] + e[9] * e[9] + e[10] * e[10];
        return Math.sqrt(Math.max(t, Math.max(r, a)))
    },
    makeTranslation: function(e) {
        return this.set(1, 0, 0, e.data[0], 0, 1, 0, e.data[1], 0, 0, 1, e.data[2], 0, 0, 0, 1),
        this
    },
    makeRotationX: function(e) {
        var t = Math.cos(e)
          , r = Math.sin(e);
        return this.set(1, 0, 0, 0, 0, t, -r, 0, 0, r, t, 0, 0, 0, 0, 1),
        this
    },
    makeRotationY: function(e) {
        var t = Math.cos(e)
          , r = Math.sin(e);
        return this.set(t, 0, r, 0, 0, 1, 0, 0, -r, 0, t, 0, 0, 0, 0, 1),
        this
    },
    makeRotationZ: function(e) {
        var t = Math.cos(e)
          , r = Math.sin(e);
        return this.set(t, -r, 0, 0, r, t, 0, 0, 0, 0, 1, 0, 0, 0, 0, 1),
        this
    },
    makeRotationAxis: function(e, t) {
        var r = e.data
          , a = Math.cos(t)
          , i = Math.sin(t)
          , o = 1 - a
          , n = r[0]
          , s = r[1]
          , l = r[2]
          , h = o * n
          , d = o * s;
        return this.set(h * n + a, h * s - i * l, h * l + i * s, 0, h * s + i * l, d * s + a, d * l - i * n, 0, h * l - i * s, d * l + i * n, o * l * l + a, 0, 0, 0, 0, 1),
        this
    },
    makeScale: function(e) {
        var t = e.data;
        return this.set(t[0], 0, 0, 0, 0, t[1], 0, 0, 0, 0, t[2], 0, 0, 0, 0, 1),
        this
    },
    makeFrustum: function(e, t, r, a, i, o) {
        var n = this.elements
          , s = 2 * i / (t - e)
          , l = 2 * i / (a - r)
          , h = (t + e) / (t - e)
          , d = (a + r) / (a - r)
          , u = -(o + i) / (o - i)
          , c = -2 * o * i / (o - i);
        return n[0] = s,
        n[4] = 0,
        n[8] = h,
        n[12] = 0,
        n[1] = 0,
        n[5] = l,
        n[9] = d,
        n[13] = 0,
        n[2] = 0,
        n[6] = 0,
        n[10] = u,
        n[14] = c,
        n[3] = 0,
        n[7] = 0,
        n[11] = -1,
        n[15] = 0,
        this
    },
    makePerspective: function(e, t, r, a) {
        var i = r * Math.tan(XG.Math.degToRad(.5 * e))
          , o = -i
          , n = o * t
          , s = i * t;
        return this.makeFrustum(n, s, o, i, r, a)
    },
    makeOrthographic: function(e, t, r, a, i, o) {
        var n = this.elements
          , s = t - e
          , l = r - a
          , h = o - i
          , d = (t + e) / s
          , u = (r + a) / l
          , c = (o + i) / h;
        return n[0] = 2 / s,
        n[4] = 0,
        n[8] = 0,
        n[12] = -d,
        n[1] = 0,
        n[5] = 2 / l,
        n[9] = 0,
        n[13] = -u,
        n[2] = 0,
        n[6] = 0,
        n[10] = -2 / h,
        n[14] = -c,
        n[3] = 0,
        n[7] = 0,
        n[11] = 0,
        n[15] = 1,
        this
    },
    clone: function() {
        return (new XG.Matrix4).copy(this)
    }
},
XG.Matrix4.__v1 = new XG.Vector3,
XG.Matrix4.__v2 = new XG.Vector3,
XG.Matrix4.__v3 = new XG.Vector3,
XG.Matrix4.__m1 = new XG.Matrix4,
XG.Matrix4.__m2 = new XG.Matrix4