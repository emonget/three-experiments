
/* eslint-disable */
import {XG} from "./XG.mod";
console.log("XG init begin");
export {};
/**
 * Misc initialization
 */
XG.elementIndexUintAvailable = !1,
XG.CullFaceNone = 0,
XG.CullFaceBack = 1,
XG.CullFaceFront = 2,
XG.CullFaceFrontBack = 3,
XG.FrontFaceDirectionCW = 0,
XG.FrontFaceDirectionCCW = 1,
XG.BasicShadowMap = 0,
XG.PCFShadowMap = 1,
XG.PCFSoftShadowMap = 2,
XG.PCFSoftHQShadowMap = 3,
XG.FrontSide = 0,
XG.BackSide = 1,
XG.DoubleSide = 2,
XG.NoBlending = 0,
XG.NormalBlending = 1,
XG.AdditiveBlending = 2,
XG.SubtractiveBlending = 3,
XG.MultiplyBlending = 4,
XG.CustomBlending = 5,
XG.AddEquation = 32774,
XG.SubtractEquation = 32778,
XG.ReverseSubtractEquation = 32779,
XG.ZeroFactor = 0,
XG.OneFactor = 1,
XG.SrcColorFactor = 768,
XG.OneMinusSrcColorFactor = 769,
XG.SrcAlphaFactor = 770,
XG.OneMinusSrcAlphaFactor = 771,
XG.DstAlphaFactor = 772,
XG.OneMinusDstAlphaFactor = 773,
XG.DstColorFactor = 774,
XG.OneMinusDstColorFactor = 775,
XG.SrcAlphaSaturateFactor = 776,
XG.MultiplyOperation = 0,
XG.MixOperation = 1,
XG.AddOperation = 2,
XG.RepeatWrapping = 10497,
XG.ClampToEdgeWrapping = 33071,
XG.MirroredRepeatWrapping = 33648,
XG.NearestFilter = 9728,
XG.LinearFilter = 9729,
XG.NearestMipMapNearestFilter = 9984,
XG.LinearMipMapNearestFilter = 9985,
XG.NearestMipMapLinearFilter = 9986,
XG.LinearMipMapLinearFilter = 9987,
XG.ByteType = 5120,
XG.UnsignedByteType = 5121,
XG.ShortType = 5122,
XG.UnsignedShortType = 5123,
XG.IntType = 5124,
XG.UnsignedIntType = 5125,
XG.FloatType = 5126,
XG.HalfFloatType = 36193,
XG.UnsignedShort4444Type = 32819,
XG.UnsignedShort5551Type = 32820,
XG.UnsignedShort565Type = 33635,
XG.DepthComponentFormat = 6402,
XG.AlphaFormat = 6406,
XG.RGBFormat = 6407,
XG.RGBAFormat = 6408,
XG.LuminanceFormat = 6409,
XG.LuminanceAlphaFormat = 6410,
XG.RGB_S3TC_DXT1_Format = 33776,
XG.RGBA_S3TC_DXT1_Format = 33777,
XG.RGBA_S3TC_DXT3_Format = 33778,
XG.RGBA_S3TC_DXT5_Format = 33779,
XG.RGB_PVRTC_4BPPV1_Format = 35840,
XG.RGB_PVRTC_2BPPV1_Format = 35841,
XG.RGBA_PVRTC_4BPPV1_Format = 35842,
XG.RGBA_PVRTC_2BPPV1_Format = 35843,
XG.RGB_ETC1_Format = 36196,
XG.RGB_ATC_Format = 35986,
XG.RGBA_ATC_EXPLICIT_ALPHA_Format = 35987,
XG.RGBA_ATC_INTERPOLATED_ALPHA_Format = 34798,
XG.NoOperator = 0,
XG.SimpleOperator = 1,
XG.LinearOperator = 2,
XG.ReinhardOperator = 3,
XG.FilmicOperator = 4,
XG.Filmic2015Operator = 5,
XG.UnchartedOperator = 6,
XG.LumaReinhardOperator = 7,
XG.WhitePreservingReinhardOperator = 8,
XG.PhotographicOperator = 9,
XG.SimpleBRDF = 0,
XG.BlinnPhongBRDF = 1,
XG.GGXBRDF = 2,
XG.xyzOrder = 0,
XG.yxzOrder = 1,
XG.zxyOrder = 2,
XG.zyxOrder = 3,
XG.yzxOrder = 4,
XG.xzyOrder = 5;

console.log("XG init end");

!function() {
    for (var e = 0, t = ["ms", "moz", "webkit", "o"], r = 0; r < t.length && !window.requestAnimationFrame; ++r)
        window.requestAnimationFrame = window[t[r] + "RequestAnimationFrame"],
        window.cancelAnimationFrame = window[t[r] + "CancelAnimationFrame"] || window[t[r] + "CancelRequestAnimationFrame"];
    void 0 === window.requestAnimationFrame && (window.requestAnimationFrame = function(t) {
        var r = Date.now()
          , a = Math.max(0, 16 - (r - e))
          , i = window.setTimeout(function() {
            t(r + a)
        }, a);
        return e = r + a,
        i
    }
    ),
    window.cancelAnimationFrame = window.cancelAnimationFrame || function(e) {
        window.clearTimeout(e)
    }
}(),
self.console = self.console || {
    info: function() {},
    log: function() {},
    debug: function() {},
    warn: function() {},
    error: function() {}
},
self.Int32Array = self.Int32Array || Array,
self.Float32Array = self.Float32Array || Array,
String.prototype.startsWith = String.prototype.startsWith || function(e) {
    return this.slice(0, e.length) === e
},
String.prototype.endsWith = String.prototype.endsWith || function(e) {
    var t = String(e)
      , r = this.lastIndexOf(t);
    return (r > -1 && r) === this.length - t.length
},
String.prototype.trim = String.prototype.trim || function() {
    return this.replace(/^\s+|\s+$/g, "")
},
function(e, t, r, a, i, o) {
    function n(e) {
        var t, r = e.length, i = this, o = 0, n = i.i = i.j = 0, s = i.S = [];
        for (r || (e = [r++]); a > o; )
            s[o] = o++;
        for (o = 0; a > o; o++)
            s[o] = s[n = p & n + e[o % r] + (t = s[o])],
            s[n] = t;
        (i.g = function(e) {
            for (var t, r = 0, o = i.i, n = i.j, s = i.S; e--; )
                t = s[o = p & o + 1],
                r = r * a + s[p & (s[o] = s[n = p & n + t]) + (s[n] = t)];
            return i.i = o,
            i.j = n,
            r
        }
        )(a)
    }
    function s(e, t) {
        var r, a = [], i = (typeof e)[0];
        if (t && "o" == i)
            for (r in e)
                try {
                    a.push(s(e[r], t - 1))
                } catch (o) {}
        return a.length ? a : "s" == i ? e : e + "\x00"
    }
    function l(e, t) {
        for (var r, a = e + "", i = 0; i < a.length; )
            t[p & i] = p & (r ^= 19 * t[p & i]) + a.charCodeAt(i++);
        return d(t)
    }
    function h(r) {
        try {
            return e.crypto.getRandomValues(r = new Uint8Array(a)),
            d(r)
        } catch (i) {
            return [+new Date, e, e.navigator.plugins, e.screen, d(t)]
        }
    }
    function d(e) {
        return String.fromCharCode.apply(0, e)
    }
    var u = r.pow(a, i)
      , c = r.pow(2, o)
      , f = 2 * c
      , p = a - 1;
    r.seedrandom = function(e, o) {
        var p = []
          , m = l(s(o ? [e, d(t)] : 0 in arguments ? e : h(), 3), p)
          , v = new n(p);
        return l(d(v.S), t),
        r.srandom = function() {
            for (var e = v.g(i), t = u, r = 0; c > e; )
                e = (e + r) * a,
                t *= a,
                r = v.g(1);
            for (; e >= f; )
                e /= 2,
                t /= 2,
                r >>>= 1;
            return (e + r) / t
        }
        ,
        m
    }
    ,
    l(r.random(), t)
}(this, [], Math, 256, 6, 52);

// footer
XG.BUILD_NUMBER = 505;
XG.BUILD_DATE = '2015-12-02';